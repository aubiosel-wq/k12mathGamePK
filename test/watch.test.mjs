import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { readJson, writeJson } from '../lib/local-state.mjs';
import { readExternalProof, readProduction } from '../lib/production.mjs';
import { requireReviewedBaseline } from '../lib/prompts.mjs';
import { observeAgents } from '../lib/watch.mjs';

const agent = { id: 3, repo: 'mkey1588-glitch/k12math_OrchCarbonHigh', live: 'https://numina.vercel.app/' };
const last = 'a'.repeat(40);
const head = 'b'.repeat(40);
const deployment = 'dpl_0000000000000000000000000000';
const record = `https://vercel.com/team/numina/${deployment.slice(4)}`;
const fixed = 'https://numina-abc-team.vercel.app';
const oldPull = { number: 12, headSha: last, state: 'open' };
const newPull = { ...oldPull, headSha: head };
const readers = {
  head: async () => head, pulls: async () => [newPull], deployments: async () => [record],
  production: async () => ({ fingerprint: 'same', entryAssets: 2 }), alias: async () => undefined,
  proof: async () => undefined,
};

test('a public 403 preserves the new PR already written to disk during the same scan', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'pk-watch-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const path = join(root, 'observation.json');
  const production = Promise.withResolvers();
  const hasPull = Promise.withResolvers();
  const previous = [{ agentId: agent.id, headSha: last, pullRequests: [oldPull] }];
  const scan = observeAgents([agent], previous, {
    ...readers, production: () => readProduction(agent.live, () => production.promise),
  }, async (observation) => {
    await writeJson(path, observation);
    if (observation.agents[0].pullRequests) hasPull.resolve();
  });
  await hasPull.promise;
  const partial = await readJson(path);
  assert.equal(partial.complete, false);
  assert.deepEqual(partial.agents[0].pullRequests, [newPull]);
  production.resolve(new Response('checkpoint', { status: 403 }));
  const result = await scan;
  await writeJson(path, result);
  assert.equal((await readJson(path)).complete, true);
  assert.deepEqual(result.agents, [{ agentId: agent.id, headSha: head, pullRequests: [newPull], deploymentRecords: [record] }]);
  assert.deepEqual(result.changes[0].signals, ['GitHub default branch', 'GitHub pull requests', 'GitHub Vercel deployment status']);
  assert.deepEqual(result.unavailable, [{ agentId: agent.id, field: 'production', reason: 'Public asset HTTP 403 at /' }]);
  assert.equal(previous[0].pullRequests[0].headSha, last);
});

test('independent PR and production reads remain available when the default branch fails', async () => {
  const result = await observeAgents([agent], [], {
    ...readers, head: async () => { throw new Error('GitHub unavailable'); },
    deployments: async () => assert.fail('no status request without a known SHA'),
  });
  assert.deepEqual(result.agents[0].pullRequests, [newPull]);
  assert.deepEqual(result.agents[0].production, { fingerprint: 'same', entryAssets: 2 });
  assert.deepEqual(result.unavailable.map(({ field }) => field), ['headSha']);
});

test('authenticated deployment metadata takes priority over the public marker', async () => {
  const alias = { id: deployment, sha: head, url: fixed };
  const result = await observeAgents([agent], [], {
    ...readers, alias: async () => alias, proof: async () => assert.fail('fallback not needed'),
  });
  assert.deepEqual(result.agents[0].vercelAlias, alias);
  assert.equal(result.unavailable.length, 0);
});

test('an unauthorized external scope preserves the verified public fallback', async () => {
  const checked = { id: deployment, sha: head, url: fixed, method: 'deployment-artifact' };
  const result = await observeAgents([agent], [], {
    ...readers,
    alias: async () => { throw Object.assign(new Error('Read-only scope unavailable'), { code: 'authorization' }); },
    proof: async (_agent, sha, records) => {
      assert.equal(sha, head);
      assert.deepEqual(records, [record]);
      return checked;
    },
  });
  assert.deepEqual(result.agents[0].productionProof, checked);
  assert.equal(result.unavailable[0].code, 'authorization');
});

test('public marker must match the GitHub deployment and the immutable Vercel deployment', async () => {
  const marker = { schemaVersion: 1, repositoryUrl: `https://github.com/${agent.repo}`, productionUrl: agent.live,
    sourceCommit: head, deploymentId: deployment, deploymentUrl: fixed };
  const markerResponse = (body) => Response.json(body);
  const expected = { id: deployment, sha: head, url: fixed, method: 'deployment-artifact' };
  const requested = [];
  assert.deepEqual(await readExternalProof(agent, head, [record], async (url, options) => {
    requested.push(url.href);
    assert.equal(options.redirect, 'error');
    return markerResponse(marker);
  }), expected);
  assert.deepEqual(requested, [agent.live + '.well-known/pk-release.json', fixed + '/.well-known/pk-release.json']);
  await assert.rejects(readExternalProof(agent, last, [record], async () => markerResponse(marker)), /does not match/);
  await assert.rejects(readExternalProof(agent, head, ['https://vercel.com/team/numina/different'], async () => markerResponse(marker)), /does not match/);
  await assert.rejects(readExternalProof(agent, head, [record], async (url) => markerResponse(
    url.origin === fixed ? { ...marker, sourceCommit: last } : marker)), /immutable deployment/);
  assert.equal(await readExternalProof(agent, head, [record], async () =>
    new Response('<html>SPA shell</html>', { headers: { 'Content-Type': 'text/html' } })), undefined);
});

test('a passing source review alone cannot advance an English prompt', () => {
  const versions = { [agent.id]: [{ sha: last }, { sha: head, pending: true, sourceReview: { status: 'passed' } }] };
  const archive = { versions };
  assert.doesNotThrow(() => requireReviewedBaseline({ ...agent, verified: last }, last, archive));
  assert.throws(() => requireReviewedBaseline({ ...agent, verified: last }, head, archive), /confirmed production/);
  assert.throws(() => requireReviewedBaseline({ ...agent, verified: head }, head, archive), /confirmed production/);
});
