import { readFile, writeFile } from 'node:fs/promises';
import agents from '../data/agents.json' with { type: 'json' };
import { readHistory, readDeployments } from '../lib/github.mjs';

const path = new URL('../data/history.json', import.meta.url);
const old = JSON.parse(await readFile(path, 'utf8'));
const token = process.env.PK_GITHUB_TOKEN;
const versions = {};
for (const { id, repo } of agents) {
  const previous = new Map(old.versions[id].map((commit) => [commit.sha, commit]));
  const commits = await readHistory(repo, token);
  for (const commit of commits) {
    const existing = previous.get(commit.sha);
    if (existing) {
      Object.assign(commit, existing);
    } else {
      commit.deployments = await readDeployments(repo, commit.sha, token);
      commit.pending = true;
    }
    previous.delete(commit.sha);
  }
  versions[id] = [...commits, ...previous.values()];
  console.log(`${repo} · ${versions[id].length} archived revisions`);
}
if (JSON.stringify(old.versions) !== JSON.stringify(versions)) {
  await writeFile(path, JSON.stringify({ capturedAt: new Date().toISOString(), versions }, null, 2) + '\n');
}
