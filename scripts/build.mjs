import assert from 'node:assert/strict';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import agents from '../data/agents.json' with { type: 'json' };
import archive from '../data/history.json' with { type: 'json' };
import reports from '../data/reports.json' with { type: 'json' };
import promptReleases from '../data/prompts.json' with { type: 'json' };
import watch from '../data/watch.json' with { type: 'json' };
import scores from '../data/scores.json' with { type: 'json' };
import { fullSha } from '../lib/github.mjs';
import { escape, home, layout } from '../lib/render.mjs';
import { buildPrompts, latestPromptMarkdown } from '../lib/prompts.mjs';

const promptVersions = Object.fromEntries(agents.map(({ id }) => [id, promptReleases[id].at(-1).versionNumber]));
const model = { agents, archive, reports, promptVersions, ...scores };
const maximums = [[10, 8, 7], [8, 8, 4], [6, 5, 5, 4], [6, 5, 4], [3, 4, 3], [3, 3, 4]];
const allSums = (values) => values.reduce((sum, value) => sum + value, 0);
assert.equal(allSums(scores.rubric.map(({ max }) => max)), 100);
assert.equal(agents.length, 7);
for (const agent of agents) {
  assert.match(agent.repo, /^[a-zA-Z0-9_-]+\/[a-zA-Z0-9_.-]+$/);
  assert.match(agent.color, /^#[a-f0-9]{6}$/i);
  assert.equal(new URL(agent.live).hostname.endsWith('.vercel.app'), true);
  const versions = archive.versions[agent.id];
  const hashes = new Set();
  for (const version of versions) {
    assert.match(version.sha, fullSha);
    assert.equal(hashes.has(version.sha), false);
    hashes.add(version.sha);
    assert.ok(Number.isFinite(Date.parse(version.date)));
    for (const url of version.deployments ?? []) {
      const checked = new URL(url);
      assert.equal(checked.protocol, 'https:');
      assert.ok(checked.hostname === 'vercel.com' || checked.hostname.endsWith('.vercel.app'));
    }
    if (version.report) assert.ok(reports.some(({ id }) => id === version.report));
  }
  const current = scores.current.find(({ id }) => id === agent.id);
  assert.equal(current.sha, agent.verified);
  for (const { rows } of [...scores.batches, { rows: scores.current }]) {
    const row = rows.find(({ id }) => id === agent.id);
    assert.ok(row);
    if (row.sha === null) {
      assert.equal(row.total, null);
      continue;
    }
    assert.ok(hashes.has(row.sha), `Missing scored version ${row.sha}`);
    assert.equal(row.items.length, 19);
    assert.equal(row.dims.length, maximums.length);
    let index = 0;
    for (let group = 0; group < maximums.length; group += 1) {
      const values = maximums[group].map((max) => {
        const score = row.items[index++];
        assert.ok(Number.isInteger(score) && score >= 0 && score <= max);
        return score;
      });
      assert.equal(row.dims[group], allSums(values));
    }
    assert.equal(row.total, allSums(row.dims));
  }
}

const source = new URL('../', import.meta.url);
const dist = new URL('dist/', source);
const output = (file) => new URL(file, dist);
await rm(dist, { recursive: true, force: true });
await mkdir(output('reports/'), { recursive: true });
await mkdir(output('lib/'), { recursive: true });
await cp(new URL('site/', source), fileURLToPath(dist), { recursive: true });
await cp(new URL('lib/render.mjs', source), output('lib/render.mjs'));
await cp(new URL('evidence/', source), output('evidence/'), { recursive: true });

const md = new MarkdownIt({ html: false, linkify: false });
const latestPrompts = await buildPrompts(source, output, agents, promptReleases, archive);
let table = 0;
md.renderer.rules.table_open = () => `<div class="table-scroll" role="region" tabindex="0" aria-label="报告表格 ${++table}"><table>`;
md.renderer.rules.table_close = () => '</table></div>';
for (const report of reports) {
  assert.match(report.id, /^[a-z\d-]+$/);
  const content = report.id === 'next-iteration-briefs'
    ? latestPromptMarkdown(latestPrompts)
    : await readFile(new URL(`reports/${report.id}.md`, source), 'utf8');
  assert.doesNotMatch(content, /\/(?:Users\/|private\/tmp\/)/, `Local path in ${report.id}`);
  table = 0;
  const isPromptLibrary = report.type === 'iteration-prompts';
  const articleAttributes = isPromptLibrary ? 'class="prose prompt-library" lang="en"' : 'class="prose"';
  const env = {};
  const tokens = md.parse(content, env);
  let promptIndex = '';
  if (isPromptLibrary) {
    const promptIds = [];
    for (let index = 0; index < tokens.length; index += 1) {
      const heading = tokens[index];
      if (heading.type !== 'heading_open' || heading.tag !== 'h2') continue;
      const match = tokens[index + 1].content.match(/^Agent ([1-7])\b/);
      assert.ok(match, 'Each prompt section must name its Agent');
      const id = Number(match[1]);
      const fence = tokens[index + 3];
      assert.ok(fence?.type === 'fence' && fence.info.trim() === 'text',
        `Agent ${id} needs a copyable prompt block`);
      heading.attrSet('id', `agent-${id}`);
      promptIds.push(id);
    }
    assert.deepEqual(promptIds, agents.map(({ id }) => id), 'All seven agents need prompts in order');
    assert.equal(tokens.filter(({ type, info }) => type === 'fence' && info.trim() === 'text').length, agents.length);
    promptIndex = `<nav class="prompt-index" aria-label="Choose an agent" lang="en">
      ${agents.map(({ id, name }) => `<a href="#agent-${id}">Agent ${id} · ${escape(name)}</a>`).join('')}
    </nav>`;
  }
  const page = layout(`${report.title} · K12 Game PK`, `<main class="shell report-page" id="main">
    <div class="back-row"><a href="/#reports">← 返回报告列表</a><a href="/reports/${report.id}.md" download>下载 Markdown</a></div>
    ${promptIndex}
    <article ${articleAttributes} aria-label="${escape(report.title)}">${md.renderer.render(tokens, md.options, env)}</article>
  </main>`, 'report.mjs');
  await writeFile(output(`reports/${report.id}.html`), page);
  await writeFile(output(`reports/${report.id}.md`), content);
}
await writeFile(output('catalog.json'), JSON.stringify(model));
await writeFile(output('watch.json'), JSON.stringify(watch, null, 2) + '\n');
await writeFile(output('index.html'), home(model));
console.log(`Built ${agents.length} agents, ${Object.values(archive.versions).flat().length} source snapshots, and ${reports.length} reports.`);
