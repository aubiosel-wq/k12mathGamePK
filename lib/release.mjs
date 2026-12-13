import assert from 'node:assert/strict';
import { fullSha } from './github.mjs';

const building = new Set(['BUILDING', 'INITIALIZING', 'QUEUED']);

export async function reconcileRelease(services, { publishSha } = {}) {
  let stage = 'reconcile';
  let state = await services.load() || {};
  let pending = state.pending;
  const retryQuota = pending?.blockedAt?.stage === 'deploy' && pending.blockedAt.type === 'quota';
  let deployment;
  async function checkpoint(next, evidence = {}) {
    stage = next;
    if (pending) {
      Object.assign(pending, { stage, ...evidence });
      delete pending.blockedAt;
      await services.save(state);
    }
    await services.log?.({ stage, sourceSha: pending?.sha, deploymentId: deployment?.id });
  }

  try {
    let [main, alias] = await Promise.all([services.githubMain(), services.productionAlias()]);
    if (publishSha) {
      assert.match(publishSha, fullSha);
      assert.ok(!pending || pending.sha === publishSha, 'Complete the pending PK release first');
      if (!pending) {
        assert.ok(main === alias.sha || main === publishSha, 'The previous PK GitHub and Vercel releases must be reconciled');
        await services.checkCandidate(publishSha, main);
        pending = { sha: publishSha, previousSha: main, previousProductionSha: alias.sha, createdAt: new Date().toISOString() };
        state.pending = pending;
        await checkpoint('prepared');
      }
    }

    if (!pending) {
      assert.equal(main, alias.sha, 'GitHub and Vercel differ without a recorded reviewed release');
      return { status: 'current', sourceSha: main, deploymentId: alias.id };
    }
    if (main !== pending.sha) {
      assert.equal(main, pending.previousSha, 'GitHub main advanced beyond the recorded release');
      assert.equal(alias.sha, pending.previousProductionSha, 'Production changed since this release was prepared');
      await checkpoint('push');
      await services.push(pending.sha);
      main = await services.githubMain();
      assert.equal(main, pending.sha, 'GitHub main does not identify the reviewed release');
      await checkpoint('pushed');
    }

    if (alias.sha !== pending.sha) {
      assert.equal(alias.sha, pending.previousProductionSha, 'Production advanced beyond the recorded release');
      await checkpoint('find-deployment');
      deployment = await services.findDeployment(pending);
      if (deployment && building.has(deployment.state)) {
        await checkpoint('await-deployment', { deploymentId: deployment.id });
        return { status: 'waiting', sourceSha: pending.sha, deploymentId: deployment.id };
      }
      assert.equal(await services.githubMain(), pending.sha, 'GitHub main changed before deploying');
      if (deployment?.state === 'READY') {
        await checkpoint('promote', { deploymentId: deployment.id });
        await services.promote(deployment.id);
      } else {
        await checkpoint('deploy');
        await services.deploy(pending.sha, { retryQuota });
      }
      alias = await services.productionAlias();
    }

    assert.equal(alias.sha, pending.sha, 'The production alias must identify the reviewed GitHub commit');
    deployment = alias;
    await checkpoint('verify-public', { deploymentId: alias.id });
    const checked = await services.verifyPublic(pending.sha);
    const [afterMain, afterAlias] = await Promise.all([services.githubMain(), services.productionAlias()]);
    assert.equal(afterMain, pending.sha, 'GitHub main changed during public verification');
    assert.equal(afterAlias.id, alias.id, 'The production deployment changed during public verification');
    assert.equal(afterAlias.sha, pending.sha, 'Production no longer identifies the reviewed commit');
    state = { lastCompleted: { sha: pending.sha, deploymentId: alias.id, deploymentUrl: alias.url,
      verifiedAt: new Date().toISOString(), checked } };
    await services.save(state);
    return { status: 'published', sourceSha: main, deploymentId: alias.id, deploymentUrl: alias.url, checked };
  } catch (error) {
    if (pending) {
      pending.blockedAt = { stage, type: error.code === 'authorization' || error.code === 'quota' ? error.code : 'operation' };
      await services.save(state);
    }
    error.stage = stage;
    error.sourceSha = pending?.sha;
    error.deploymentId = deployment?.id ?? pending?.deploymentId;
    throw error;
  }
}
