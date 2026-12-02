import assert from 'node:assert/strict';
import { parseArgs } from 'node:util';
import { journal } from '../lib/run-journal.mjs';

const { positionals: [command, job, id], values } = parseArgs({
  allowPositionals: true,
  options: {
    trigger: { type: 'string' }, stage: { type: 'string' }, status: { type: 'string' }, at: { type: 'string' },
    retry: { type: 'boolean' }, 'retry-of': { type: 'string' }, 'turn-id': { type: 'string' },
    'agent-id': { type: 'string' }, 'prompt-version': { type: 'string' }, 'prompt-digest': { type: 'string' },
    'baseline-sha': { type: 'string' }, 'source-sha': { type: 'string' }, 'deployment-id': { type: 'string' },
    blocker: { type: 'string' }, service: { type: 'string' },
  },
});
assert.ok(job && ['start', 'show', 'update', 'recovered'].includes(command),
  'Usage: npm run run-log -- start|show|update|recovered <job> [run-id] [options]');

const log = journal(job);
const context = {
  agentId: values['agent-id'] === undefined ? undefined : Number(values['agent-id']),
  promptVersion: values['prompt-version'] === undefined ? undefined : Number(values['prompt-version']),
  promptDigest: values['prompt-digest'],
  baselineSha: values['baseline-sha'],
  sourceSha: values['source-sha'],
  deploymentId: values['deployment-id'],
};
if (command === 'start') {
  console.log(await log.start({ trigger: values.trigger, stage: values.stage ?? 'start',
    retry: values.retry, retryOf: values['retry-of'], id: values['turn-id'], at: values.at, ...context }));
} else if (command === 'show') {
  console.log(JSON.stringify(await log.show(id), null, 2));
} else if (command === 'recovered') {
  await log.recovered(values.service, values.blocker);
} else {
  assert.ok(id && values.stage, 'Updating a run requires its ID and stage');
  console.log(JSON.stringify(await log.update(id, { stage: values.stage, status: values.status,
    service: values.service, blocker: values.blocker, at: values.at, ...context })));
}
