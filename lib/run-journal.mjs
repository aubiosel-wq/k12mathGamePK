import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fullSha } from './github.mjs';
import { readJson, runtimeDir, writeJson } from './local-state.mjs';
import { deploymentId } from './vercel.mjs';

const key = /^[a-z0-9][a-z0-9-]{0,63}$/;
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const incidentTypes = ['authorization', 'quota'];
const contextualFields = ['agentId', 'promptVersion', 'promptDigest', 'baselineSha', 'sourceSha', 'deploymentId'];

function timestamp(at) {
  return (at ? new Date(at) : new Date()).toISOString();
}

function checkContext(context) {
  for (const field of ['agentId', 'promptVersion']) {
    if (context[field] !== undefined) assert.ok(Number.isSafeInteger(context[field]) && context[field] > 0, field);
  }
  for (const field of ['baselineSha', 'sourceSha']) {
    if (context[field] !== undefined) assert.match(context[field], fullSha);
  }
  if (context.promptDigest !== undefined) assert.match(context.promptDigest, /^[a-f0-9]{64}$/);
  if (context.deploymentId !== undefined) assert.match(context.deploymentId, deploymentId);
  return Object.fromEntries(contextualFields.filter((field) => context[field] !== undefined).map((field) => [field, context[field]]));
}

export function journal(job, root = runtimeDir) {
  assert.match(job, key);
  const directory = join(root, 'runs', job);
  const runPath = (id) => {
    assert.match(id, uuid);
    return join(directory, `${id}.json`);
  };
  const eventsDirectory = (id) => `${runPath(id)}.events`;
  const incidentDirectory = (service) => join(root, 'incidents', service === 'workspace' ? 'shared' : job);
  const incidentPath = (service, type) => {
    assert.match(service, key);
    return join(incidentDirectory(service), `${service}-${type}.json`);
  };
  return {
    async start({ trigger, stage, retry = false, retryOf, id = randomUUID(), at: startedAt, ...context }) {
      assert.ok(['scheduled', 'manual', 'unknown'].includes(trigger), 'Use the observed trigger source');
      assert.match(stage, key);
      if (retryOf) assert.match(retryOf, uuid);
      const at = timestamp(startedAt);
      const file = runPath(id);
      const record = { id, job, trigger, attempt: retry || retryOf ? 'retry' : 'new',
        ...(retryOf && { retryOf }), startedAt: at, events: [{ at, stage, status: 'in-progress', ...checkContext(context) }] };
      try {
        await writeJson(file, record, { exclusive: true });
      } catch (error) {
        if (error.code !== 'EEXIST') throw error;
      }
      return id;
    },
    async show(id) {
      const record = await readJson(runPath(id));
      assert.ok(record, 'Run was not found');
      const directory = eventsDirectory(id);
      const files = await readdir(directory).catch((error) => {
        if (error.code !== 'ENOENT') throw error;
        return [];
      });
      const updates = await Promise.all(files.filter((name) => /^\d+-[a-f0-9-]+\.json$/.test(name))
        .sort().map((file) => readJson(join(directory, file))));
      return { ...record, events: [...record.events, ...updates].sort((a, b) => a.at.localeCompare(b.at)) };
    },
    async update(id, { stage, status = 'in-progress', service, blocker, at, ...context }) {
      assert.match(stage, key);
      assert.ok(['in-progress', 'blocked', 'complete', 'no-change', 'busy'].includes(status), 'Invalid run status');
      if (blocker !== undefined) assert.match(blocker, key);
      if (service !== undefined) assert.match(service, key);
      if (status === 'blocked') assert.ok(blocker && service, 'Record the blocker type and service');
      const record = await readJson(runPath(id));
      assert.ok(record, 'Run must be recorded before updating its checkpoint');
      const event = { at: timestamp(at), stage, status, ...checkContext(context),
        ...(service && { service }), ...(blocker && { blocker }) };
      const eventId = at ? createHash('sha256').update(JSON.stringify(event)).digest('hex') : randomUUID();
      const file = join(eventsDirectory(id), `${Date.parse(event.at)}-${eventId}.json`);
      try {
        await writeJson(file, event, { exclusive: true });
      } catch (error) {
        if (error.code !== 'EEXIST') throw error;
        return { notify: false };
      }
      if (status !== 'blocked' || !incidentTypes.includes(blocker)) return { notify: status === 'blocked' };
      try {
        await writeJson(incidentPath(service, blocker), { id, ...event }, { exclusive: true });
        return { notify: true };
      } catch (error) {
        if (error.code !== 'EEXIST') throw error;
        return { notify: false };
      }
    },
    async recovered(service, type) {
      assert.ok(incidentTypes.includes(type), 'Pick the incident type that recovered');
      await rm(incidentPath(service, type), { force: true });
    },
  };
}
