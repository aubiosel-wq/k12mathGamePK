import agents from '../data/agents.json' with { type: 'json' };
import { readDeployments, readHead, readPullRequests } from '../lib/github.mjs';
import { readJson, writeJson } from '../lib/local-state.mjs';
import { readExternalProof, readProduction } from '../lib/production.mjs';
import { readVercelAlias } from '../lib/vercel.mjs';
import { observeAgents } from '../lib/watch.mjs';

const token = process.env.PK_GITHUB_TOKEN;
const outputPath = process.argv[2];
const baseline = await readJson(new URL('../data/watch.json', import.meta.url), { agents: [] });
const scopes = { 1: 'rock-jp', ...JSON.parse(process.env.PK_VERCEL_READ_SCOPES || '{}') };
const observation = await observeAgents(agents, baseline.agents, {
  head: (agent) => readHead(agent.repo, token),
  pulls: (agent) => readPullRequests(agent.repo, token),
  deployments: async (agent, sha) => (await readDeployments(agent.repo, sha, token)).sort(),
  production: (agent) => readProduction(agent.live),
  alias: (agent) => scopes[agent.id] ? readVercelAlias(agent.live, scopes[agent.id],
    agent.id === 1 ? undefined : process.env.PK_VERCEL_READ_CONFIG) : undefined,
  proof: readExternalProof,
}, outputPath ? (partial) => writeJson(outputPath, partial) : undefined);
if (outputPath) {
  await writeJson(outputPath, observation);
  const { agents: rows, changes, unavailable } = observation;
  console.log(JSON.stringify({ checked: rows.filter((row) => Object.keys(row).length > 1).length, changes, unavailable }));
} else {
  process.stdout.write(JSON.stringify(observation, null, 2) + '\n');
}
if (observation.unavailable.length) process.exitCode = 1;
