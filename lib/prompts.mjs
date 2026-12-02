import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { escape, layout } from './render.mjs';

const site = 'https://k12mathgamepk.vercel.app';
const library = '/reports/next-iteration-briefs';

export const promptHash = (body) => createHash('sha256').update(body).digest('hex');
export const promptRoot = (id) => `/prompts/agent-${id}`;

export function validatePrompt(body, agent, baselineSha) {
  assert.match(baselineSha, /^[a-f0-9]{40}$/);
  assert.ok(body.trim().length > 0 && body.endsWith('\n'), 'The prompt must contain text and end with a newline');
  assert.ok(body.includes(`https://github.com/${agent.repo}`), 'Include the agent repository');
  assert.ok(body.includes(baselineSha), 'Include the full reviewed baseline SHA');
  assert.doesNotMatch(body, /[\u3400-\u9fff]|\/(?:Users\/|private\/tmp\/)|^```/mu, 'Use English text without local paths or code fences');
}

export function requireReviewedBaseline(agent, baselineSha, archive) {
  const source = archive.versions[agent.id].find(({ sha }) => sha === baselineSha);
  assert.ok(source, 'Add the reviewed source to the archive first');
  assert.ok(agent.verified === baselineSha && !source.pending,
    'Advance the prompt only from the confirmed production baseline');
}

export async function buildPrompts(source, output, agents, records, archive) {
  const latest = [];
  for (const agent of agents) {
    const releases = records[agent.id];
    assert.ok(releases?.length > 0, `Missing prompt history for Agent ${agent.id}`);
    const root = promptRoot(agent.id);
    const releasesWithBody = [];
    await mkdir(output(`prompts/agent-${agent.id}/`), { recursive: true });
    for (const [index, record] of releases.entries()) {
      assert.equal(record.versionNumber, index + 1);
      assert.match(record.publishedDate, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(record.title.trim() && !record.title.includes('\n'));
      assert.ok(archive.versions[agent.id].some(({ sha }) => sha === record.baselineSha),
        `Agent ${agent.id} prompt baseline is missing from the archive`);
      if (record === releases.at(-1)) {
        assert.ok(!archive.versions[agent.id].find(({ sha }) => sha === record.baselineSha).pending,
          `Agent ${agent.id} active prompt points to a pending source`);
      }
      const version = `v${record.versionNumber}`;
      const path = `${root}/${version}.txt`;
      const body = await readFile(new URL(path.slice(1), source), 'utf8');
      validatePrompt(body, agent, record.baselineSha);
      assert.equal(promptHash(body), record.sha256, `Published Agent ${agent.id} ${version} is immutable`);
      const metadata = {
        version,
        ...record,
        promptUrl: site + path,
      };
      releasesWithBody.push({ ...metadata, body });
      await writeFile(output(path.slice(1)), body);
    }
    const { body, ...current } = releasesWithBody.at(-1);
    latest.push({ ...current, agent, body });
    const manifest = {
      schemaVersion: 1,
      agentId: agent.id,
      agentName: agent.name,
      repositoryUrl: `https://github.com/${agent.repo}`,
      productionUrl: agent.live,
      pageUrl: site + root,
      latestTextUrl: `${site}${root}/latest.txt`,
      ...current,
    };
    const versions = releasesWithBody.map(({ body: _body, ...metadata }) => metadata);
    await writeFile(output(`${root.slice(1)}/latest.json`), JSON.stringify(manifest, null, 2) + '\n');
    await writeFile(output(`${root.slice(1)}/versions.json`),
      JSON.stringify({ schemaVersion: 1, agentId: agent.id, versions }, null, 2) + '\n');
    await writeFile(output(`${root.slice(1)}/latest.txt`), body);
    const heading = `Agent ${agent.id} · ${agent.name} · ${current.version}`;
    const history = versions.slice().reverse().map(({ version, promptUrl, publishedDate, title }) =>
      `<li><a href="${escape(promptUrl)}">${version}</a> · <time datetime="${publishedDate}">${publishedDate}</time> · ${escape(title)}</li>`).join('');
    await writeFile(output(`${root.slice(1)}.html`), layout(`${heading} · K12 Game PK`, `<main id="main" class="shell report-page">
      <div class="back-row"><a href="${library}">← 全部提示词</a></div>
      <article class="prose prompt-library" lang="en">
        <h1>${escape(heading)}</h1>
        <p>Published ${current.publishedDate} JST · <a href="${root}/latest.json">Automation manifest</a> · <a href="${root}/latest.txt">Latest text</a> · <a href="${escape(current.promptUrl)}">Fixed version ${current.version}</a></p>
        <p><a href="/reports/agent-automation-setup-v1#agent-${agent.id}">Recurring task setup</a></p>
        <h2 id="agent-${agent.id}">${escape(current.title)}</h2>
        <pre><code class="language-text">${escape(body)}</code></pre>
        <h2>Version history</h2>
        <ol>${history}</ol>
      </article>
    </main>`, 'report.mjs'));
  }
  return latest;
}

export function latestPromptMarkdown(prompts) {
  const sections = prompts.map(({ agent, body, title, version, publishedDate, promptUrl }) => {
    const root = promptRoot(agent.id);
    return [
      `## Agent ${agent.id} · ${agent.name} · ${title} · ${version}`,
      '',
      '```text',
      body.trimEnd(),
      '```',
      '',
      `${publishedDate} JST · [Agent page](${root}) · [Latest JSON](${root}/latest.json) · [Fixed ${version} text](${promptUrl})`,
    ].join('\n');
  });
  return '# Next iteration prompts for all seven agents\n\n'
    + 'Each English prompt identifies its reviewed baseline. The version shown for each agent is the current version.\n\n'
    + sections.join('\n\n') + '\n';
}
