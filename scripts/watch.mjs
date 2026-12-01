import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import agents from '../data/agents.json' with { type: 'json' };
import { fullSha, readDeployments, readHead, readPullRequests } from '../lib/github.mjs';

const exec = promisify(execFile);
const token = process.env.PK_GITHUB_TOKEN;
const outputPath = process.argv[2];
const recordPath = new URL('../data/watch.json', import.meta.url);
let previous;
try {
  previous = JSON.parse(await readFile(recordPath, 'utf8')).agents;
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  previous = [];
}
const digest = (body) => createHash('sha256').update(body).digest('hex');

async function readPublic(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(12_000) });
  if (!response.ok) throw new Error(`Public asset HTTP ${response.status} at ${new URL(url).pathname}`);
  return Buffer.from(await response.arrayBuffer());
}

async function readProduction(live) {
  const index = await readPublic(live);
  const origin = new URL(live).origin;
  const files = new Set();
  for (const match of index.toString('utf8').matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)=["']([^"']+)["']/giu)) {
    const url = new URL(match[1], live);
    if (url.origin === origin && /\.(js|mjs|css)$/i.test(url.pathname)) {
      files.add(url.pathname + url.search);
    }
  }
  if (!files.size) throw new Error('Public app shell has no same-origin JS or CSS request');
  const assets = await Promise.all([...files].sort().map(async (path) => [path, digest(await readPublic(new URL(path, live)))]));
  return { fingerprint: digest(JSON.stringify([['/', digest(index)], ...assets])), entryAssets: assets.length };
}

async function readOwnedAlias(live) {
  const cli = process.env.PK_VERCEL_CLI || 'vercel';
  const config = process.env.PK_VERCEL_CONFIG;
  const args = ['api', `/v13/deployments/${new URL(live).hostname}`, '--scope', 'rock-jp', '--non-interactive'];
  if (config) args.push('--global-config', config);
  const { stdout } = await exec(cli, args, { timeout: 12_000 });
  const result = JSON.parse(stdout);
  if (!result.alias?.includes(new URL(live).hostname) || result.readyState !== 'READY' || result.target !== 'production') {
    throw new Error('Vercel alias is not a READY production deployment');
  }
  const sha = result.gitSource?.sha ?? result.meta?.sourceCommit ?? result.meta?.githubCommitSha;
  if (!fullSha.test(sha)) throw new Error('Vercel did not return a source SHA');
  return { id: result.id, sha, url: `https://${result.url}` };
}

const interests = [
  ['headSha', 'GitHub default branch'],
  ['pullRequests', 'GitHub pull requests'],
  ['deploymentRecords', 'GitHub Vercel deployment status'],
  ['production', 'Public app assets'],
  ['vercelAlias', 'Vercel production alias'],
];

const settled = await Promise.allSettled(agents.map(async (agent) => {
  const [headSha, pullRequests, production] = await Promise.all([
    readHead(agent.repo, token),
    readPullRequests(agent.repo, token),
    readProduction(agent.live),
  ]);
  const deploymentRecords = (await readDeployments(agent.repo, headSha, token)).sort();
  const row = { agentId: agent.id, headSha, pullRequests, deploymentRecords, production };
  if (agent.id === 1) {
    try {
      row.vercelAlias = await readOwnedAlias(agent.live);
    } catch {
      row.aliasLookupUnavailable = true;
    }
  }
  return row;
}));

const rows = [];
const unavailable = [];
const changes = [];
for (const [index, result] of settled.entries()) {
  const id = agents[index].id;
  if (result.status === 'rejected') {
    unavailable.push({ agentId: id, reason: result.reason.message });
    continue;
  }
  const update = result.value;
  rows.push(update);
  const last = previous.find(({ agentId }) => agentId === id);
  const signals = interests
    .filter(([field]) => field in update && JSON.stringify(update[field]) !== JSON.stringify(last?.[field]))
    .map(([, label]) => label);
  if (signals.length) changes.push({ agentId: id, signals });
}

const observation = { observedAt: new Date().toISOString(), agents: rows, changes, unavailable };
const json = JSON.stringify(observation, null, 2) + '\n';
if (outputPath) {
  await writeFile(outputPath, json);
  console.log(JSON.stringify({ checked: rows.length, changes, unavailable }));
} else {
  process.stdout.write(json);
}
if (unavailable.length) process.exitCode = 1;
