import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { readJson, writeJson } from '../lib/local-state.mjs';
import { reconcileRelease } from '../lib/release.mjs';
import { journal } from '../lib/run-journal.mjs';
import { checkPublishQuota, isQuotaDiagnostic, VercelError } from '../lib/vercel.mjs';

const previous = 'a'.repeat(40);
const reviewed = 'b'.repeat(40);
const olderAlias = { sha: previous, id: 'dpl_0000000000000000000000000000' };
const newAlias = { sha: reviewed, id: 'dpl_1111111111111111111111111111', url: 'https://pk-new.vercel.app' };

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'pk-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const path = join(root, 'release.json');
  let main = previous;
  let alias = olderAlias;
  const calls = [];
  const services = {
    load: () => readJson(path), save: (state) => writeJson(path, state),
    githubMain: async () => main, productionAlias: async () => alias,
    checkCandidate: async (sha, base) => { assert.equal(sha, reviewed); assert.equal(base, previous); },
    push: async (sha) => { calls.push(['push', sha]); main = sha; },
    findDeployment: async () => undefined,
    promote: async (id) => { calls.push(['promote', id]); alias = newAlias; },
    deploy: async (sha) => { calls.push(['deploy', sha]); alias = newAlias; },
    verifyPublic: async (sha) => { calls.push(['verify', sha]); return { prompts: 7, reports: 11 }; },
  };
  return { root, services, calls, setMain(sha) { main = sha; } };
}

test('a deploy interruption after GitHub push resumes the same reviewed SHA with no new candidate', async (t) => {
  const { services, calls } = await fixture(t);
  await assert.rejects(reconcileRelease({ ...services, deploy: async () => { throw new Error('instance interrupted'); } },
    { publishSha: reviewed }), /interrupted/);
  assert.equal((await services.load()).pending.stage, 'deploy');
  assert.equal((await services.load()).pending.sha, reviewed);
  assert.equal(await services.githubMain(), reviewed);
  assert.equal((await services.productionAlias()).sha, previous);
  const resumed = await reconcileRelease(services);
  assert.equal(resumed.status, 'published');
  assert.deepEqual(calls, [['push', reviewed], ['deploy', reviewed], ['verify', reviewed]]);
  assert.equal((await services.load()).pending, undefined);
  assert.equal((await services.load()).lastCompleted.deploymentId, newAlias.id);
  assert.equal((await reconcileRelease(services)).status, 'current');
  assert.equal(calls.length, 3);
});

test('a team quota stops repeat uploads and the same SHA resumes on early recovery', async (t) => {
  assert.ok(isQuotaDiagnostic('Your Team exceeded our fair use limits and has been blocked.'));
  assert.ok(isQuotaDiagnostic('FAIR_USE_LIMITS_EXCEEDED'));
  assert.equal(isQuotaDiagnostic('Forbidden: invalid token'), false);
  const { services, calls } = await fixture(t);
  let block = { reason: 'FAIR_USE_LIMITS_EXCEEDED', unpauseAt: 200 };
  let uploads = 0;
  const service = { ...services, deploy: async (sha, { retryQuota }) => {
    if (retryQuota) await checkPublishQuota(async () => ({ softBlock: block }), 100);
    uploads++;
    if (block) throw new VercelError('fair use', 'quota');
    await services.deploy(sha);
  } };
  await assert.rejects(reconcileRelease(service, { publishSha: reviewed }), { code: 'quota' });
  await assert.rejects(reconcileRelease(service), { code: 'quota' });
  assert.equal(uploads, 1);
  const { pending } = await services.load();
  assert.deepEqual(pending.blockedAt, { stage: 'deploy', type: 'quota' });
  assert.equal(pending.sha, reviewed);
  block = null;
  assert.equal((await reconcileRelease(service)).status, 'published');
  assert.equal(uploads, 2);
  assert.deepEqual(calls, [['push', reviewed], ['deploy', reviewed], ['verify', reviewed]]);
});

test('missing, unrelated or expired team status leaves normal release retries available', async () => {
  await checkPublishQuota(async () => { throw new Error('team lookup unavailable'); });
  await checkPublishQuota(async () => ({ softBlock: { reason: 'unrelated' } }));
  await checkPublishQuota(async () => ({ softBlock: { reason: 'FAIR_USE_LIMITS_EXCEEDED', unpauseAt: 99 } }), 100);
});

test('a public digest failure keeps the release pending and rechecks without redeploying', async (t) => {
  const { services, calls } = await fixture(t);
  await assert.rejects(reconcileRelease({ ...services, verifyPublic: async () => { throw new Error('invalid digest'); } },
    { publishSha: reviewed }), /invalid digest/);
  assert.equal((await services.load()).pending.deploymentId, newAlias.id);
  assert.equal((await reconcileRelease(services)).status, 'published');
  assert.deepEqual(calls, [['push', reviewed], ['deploy', reviewed], ['verify', reviewed]]);
});

test('a matching in-progress Vercel deployment is reused after readiness', async (t) => {
  const { services, calls } = await fixture(t);
  const info = { id: newAlias.id, state: 'BUILDING' };
  const running = { ...services, findDeployment: async () => info };
  assert.equal((await reconcileRelease(running, { publishSha: reviewed })).status, 'waiting');
  info.state = 'READY';
  assert.equal((await reconcileRelease(running)).status, 'published');
  assert.deepEqual(calls, [['push', reviewed], ['promote', newAlias.id], ['verify', reviewed]]);
});

test('unrecorded or advanced main is never automatically deployed', async (t) => {
  const { services, calls, setMain } = await fixture(t);
  setMain(reviewed);
  await assert.rejects(reconcileRelease(services), /without a recorded reviewed release/);
  assert.deepEqual(calls, []);
  setMain(previous);
  const fail = { ...services, deploy: async () => { throw new Error('interrupted'); } };
  await assert.rejects(reconcileRelease(fail, { publishSha: reviewed }), /interrupted/);
  setMain('c'.repeat(40));
  await assert.rejects(reconcileRelease(services), /advanced beyond/);
  assert.deepEqual(calls, [['push', reviewed]]);
});

test('the journal records actual triggers and warns once per incident until verified recovery', async (t) => {
  const { root } = await fixture(t);
  const runLog = journal('mathlands', root);
  const first = await runLog.start({ trigger: 'scheduled', stage: 'pinned', agentId: 1, promptVersion: 4, baselineSha: previous });
  const blocker = { stage: 'deploy', status: 'blocked', service: 'workspace', blocker: 'quota',
    promptVersion: 4, sourceSha: reviewed };
  assert.deepEqual(await runLog.update(first, blocker), { notify: true });
  const retry = await runLog.start({ trigger: 'manual', stage: 'deploy', retryOf: first, promptVersion: 4, sourceSha: reviewed });
  assert.deepEqual(await runLog.update(retry, blocker), { notify: false });
  const pkLog = journal('pk', root);
  const reviewer = await pkLog.start({ trigger: 'scheduled', stage: 'start' });
  assert.deepEqual(await pkLog.update(reviewer, blocker), { notify: false });
  await runLog.recovered('workspace', 'quota');
  await runLog.update(retry, { stage: 'verified', status: 'complete', promptVersion: 4, sourceSha: reviewed, deploymentId: newAlias.id });
  const log = await runLog.show(retry);
  assert.equal(log.trigger, 'manual');
  assert.equal(log.attempt, 'retry');
  assert.equal(log.retryOf, first);
  assert.equal(log.events.at(-1).deploymentId, newAlias.id);
  assert.equal(log.events.at(-1).sourceSha, reviewed);
  assert.deepEqual(await runLog.update(await runLog.start({ trigger: 'scheduled', stage: 'start' }), blocker), { notify: true });
});

test('concurrent journal updates stay separate and a historical app event is imported once', async (t) => {
  const { root } = await fixture(t);
  const runLog = journal('pk', root);
  const run = await runLog.start({ trigger: 'scheduled', stage: 'start' });
  await Promise.all(['github', 'vercel'].map((stage) => runLog.update(run, { stage })));
  assert.deepEqual((await runLog.show(run)).events.map(({ stage }) => stage).sort(), ['github', 'start', 'vercel']);
  const failure = { stage: 'start', status: 'blocked', blocker: 'quota', service: 'workspace', at: '2026-12-02T03:00:00Z' };
  assert.deepEqual(await runLog.update(run, failure), { notify: true });
  await runLog.recovered('workspace', 'quota');
  assert.deepEqual(await runLog.update(run, failure), { notify: false });
  assert.equal((await runLog.show(run)).events.length, 4);
});
