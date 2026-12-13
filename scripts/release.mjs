import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { fullSha } from '../lib/github.mjs';
import { readJson, runtimeDir, writeJson } from '../lib/local-state.mjs';
import { digest } from '../lib/production.mjs';
import { reconcileRelease } from '../lib/release.mjs';
import { journal } from '../lib/run-journal.mjs';
import { checkPublishQuota, deploymentId, readVercelAlias, vercel, vercelApi } from '../lib/vercel.mjs';

const execute = promisify(execFile);
const root = fileURLToPath(new URL('../', import.meta.url));
const remote = 'https://github.com/aubiosel-wq/k12mathGamePK.git';
const project = 'k12mathgamepk';
const scope = 'rock-jp';
const origin = 'https://k12mathgamepk.vercel.app';
const receipt = join(runtimeDir, 'release.json');
const [command, publishSha] = process.argv.slice(2);
assert.ok((command === 'reconcile' && !publishSha) || (command === 'publish' && fullSha.test(publishSha)),
  'Usage: npm run release -- reconcile | publish <full reviewed commit SHA>');
const runId = process.env.PK_RUN_ID;
const log = journal('pk');

function auditedService(service, operation) {
  return async (...args) => {
    let result;
    try {
      result = await operation(...args);
    } catch (error) {
      error.service = service;
      throw error;
    }
    if (runId) {
      for (const blocker of ['authorization', 'quota']) await log.recovered(service, blocker);
    }
    return result;
  };
}

async function git(...args) {
  try {
    const { stdout } = await execute('git', args, { cwd: root, timeout: 30_000, maxBuffer: 4 * 1024 * 1024 });
    return stdout;
  } catch (error) {
    const diagnostic = [error.stderr, error.message].join('\n');
    const code = /rate limit|out of credits|quota/i.test(diagnostic) ? 'quota'
      : /authentication|authorization|access denied|could not read username|\b40[13]\b/i.test(diagnostic) ? 'authorization'
        : 'git-unavailable';
    throw Object.assign(new Error(`Git ${args.find((arg) => !arg.startsWith('-'))} did not complete`), { code, service: 'github' });
  }
}

async function githubMain() {
  const sha = (await git('ls-remote', '--exit-code', remote, 'refs/heads/main')).split(/\s+/)[0];
  assert.match(sha, fullSha);
  return sha;
}

function productionAlias() {
  return readVercelAlias(origin, scope);
}

async function checkCandidate(sha, main) {
  assert.equal((await git('remote', 'get-url', '--push', 'origin')).trim(), remote, 'Expected the PK GitHub repository');
  assert.equal((await git('rev-parse', 'HEAD')).trim(), sha, 'Review and commit the PK work before preparing its release');
  await git('merge-base', '--is-ancestor', main, sha);
}

async function findDeployment(pending) {
  const linked = await readJson(join(root, '.vercel', 'project.json'));
  assert.equal(linked?.projectName, project, 'Expected the existing PK Vercel project');
  assert.match(linked.projectId, /^prj_[a-z0-9]+$/i);
  const since = String(Date.parse(pending.createdAt) - 1000);
  const query = new URLSearchParams({ projectId: linked.projectId, target: 'production', since, limit: '30' });
  const { deployments } = await vercelApi(`/v7/deployments?${query}`, scope);
  const result = deployments.find((item) => item.name === project && item.target === 'production'
    && item.meta?.sourceCommit === pending.sha && deploymentId.test(item.uid));
  return result && { id: result.uid, state: result.readyState };
}

async function deploy(sha, { retryQuota }) {
  if (retryQuota) {
    const linked = await readJson(join(root, '.vercel', 'project.json'));
    if (/^team_[a-z0-9]+$/i.test(linked?.orgId)) {
      await checkPublishQuota(() => vercelApi(`/v2/teams/${linked.orgId}`, scope));
    }
  }
  const staging = await mkdtemp(join(tmpdir(), 'pk-release-'));
  const checkout = join(staging, 'source');
  try {
    await mkdir(join(checkout, '.vercel'), { recursive: true });
    const archive = join(staging, 'source.tar');
    await git('archive', '--format=tar', `--output=${archive}`, sha);
    await execute('tar', ['-xf', archive, '-C', checkout]);
    await copyFile(join(root, '.vercel', 'project.json'), join(checkout, '.vercel', 'project.json'));
    await vercel(['deploy', checkout, '--prod', '--yes', '--archive=tgz', '--meta', `sourceCommit=${sha}`],
      { scope, timeout: 420_000 });
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
}

async function verifyPublic(sha) {
  const readCommit = (path) => git('show', `${sha}:${path}`);
  async function readLive(route) {
    const response = await fetch(`${origin}${route}`, { redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(15_000) });
    assert.equal(response.status, 200, `Public PK route ${route}`);
    return Buffer.from(await response.arrayBuffer());
  }
  const [agents, prompts, reports] = await Promise.all(
    ['agents', 'prompts', 'reports'].map(async (file) => JSON.parse(await readCommit(`data/${file}.json`))));
  await Promise.all(agents.map(async (agent) => {
    const path = `/prompts/agent-${agent.id}`;
    const expected = prompts[agent.id].at(-1);
    const fixed = `${path}/v${expected.versionNumber}.txt`;
    const [manifest, current, version] = await Promise.all([
      readLive(`${path}/latest.json`).then((body) => JSON.parse(body)), readLive(`${path}/latest.txt`), readLive(fixed),
    ]);
    for (const field of ['versionNumber', 'baselineSha', 'sha256']) assert.equal(manifest[field], expected[field], `${path} ${field}`);
    assert.equal(manifest.agentId, agent.id);
    assert.equal(manifest.promptUrl, origin + fixed);
    assert.equal(digest(version), expected.sha256);
    assert.ok(current.equals(version), `${path} latest text differs from the fixed version`);
  }));
  await Promise.all(reports.map(async ({ id }) => {
    assert.match(id, /^[a-z\d-]+$/);
    const route = `/reports/${id}`;
    const [html, body] = await Promise.all([readLive(route), readLive(`${route}.md`)]);
    assert.ok(html.includes(`${route}.md`), `Unexpected report page at ${route}`);
    if (id === 'next-iteration-briefs') {
      for (const [agentId, records] of Object.entries(prompts)) {
        assert.ok(body.includes(`/prompts/agent-${agentId}/v${records.at(-1).versionNumber}.txt`));
      }
    } else {
      assert.equal(digest(body), digest(await readCommit(`reports/${id}.md`)), `Public report differs at ${route}`);
    }
  }));
  return { prompts: agents.length, reports: reports.length };
}

try {
  const result = await reconcileRelease({
    load: () => readJson(receipt), save: (state) => writeJson(receipt, state),
    githubMain: auditedService('github-main', githubMain),
    productionAlias: auditedService('vercel-alias', productionAlias),
    checkCandidate,
    push: auditedService('github-push', (sha) => git('-c', 'credential.helper=',
      '-c', 'credential.helper=!gh auth git-credential', 'push', 'origin', `${sha}:refs/heads/main`)),
    findDeployment: auditedService('vercel-deployments', findDeployment),
    deploy: auditedService('vercel-publish', deploy),
    promote: auditedService('vercel-publish', (id) => vercel(['promote', id, '--yes'], { scope, timeout: 90_000 })),
    verifyPublic: auditedService('pk-public', verifyPublic),
    log: runId ? (event) => log.update(runId, event) : undefined,
  }, { publishSha });
  if (runId && result.status !== 'waiting') {
    await log.update(runId, { stage: result.status === 'published' ? 'published' : 'reconciled',
      sourceSha: result.sourceSha, deploymentId: result.deploymentId });
  }
  console.log(JSON.stringify(result));
} catch (error) {
  const blocker = error.code === 'authorization' || error.code === 'quota' ? error.code : 'operation';
  const stage = error.stage || 'reconcile';
  const service = error.service || 'pk-release';
  const notification = runId ? await log.update(runId, { stage, status: 'blocked', blocker, service,
    sourceSha: error.sourceSha, deploymentId: error.deploymentId }) : { notify: true };
  console.log(JSON.stringify({ status: 'blocked', stage, service, blocker, message: error.message, ...notification }));
  process.exitCode = 1;
}
