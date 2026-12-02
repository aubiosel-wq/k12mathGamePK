export const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export const short = (sha) => sha.slice(0, 7);

const japaneseDate = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Tokyo',
});
const japaneseTime = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit',
  minute: '2-digit', hour12: false, timeZone: 'Asia/Tokyo',
});
export const formatDate = (date) => japaneseDate.format(new Date(date));
export const formatTime = (date) => japaneseTime.format(new Date(date));

export function githubUrl(agent, path = '') {
  return `https://github.com/${agent.repo}${path}`;
}

const outgoing = (url, label, css = '') =>
  `<a class="${css}" href="${escape(url)}">${escape(label)} <span aria-hidden="true">↗</span></a>`;

const shaLink = (agent, sha) =>
  `<a class="hash" href="${githubUrl(agent, `/commit/${sha}`)}">${short(sha)}</a>`;

const deltaLabel = (value) => value == null ? '—' : value > 0 ? `+${value}` : String(value);
const latestPrompts = '/reports/next-iteration-briefs';

export function layout(title, body, script) {
  return `<!doctype html>
<html lang="zh-Hans">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="七个 K–12 数学游戏的同轮评测、逐项验收与版本演进档案。">
  <title>${escape(title)}</title>
  <link rel="stylesheet" href="/styles.css">
  <link rel="icon" type="image/png" href="/favicon.png">
  ${script ? `<script type="module" src="/${script}"></script>` : ''}
</head>
<body>
  <a class="skip" href="#main">跳到正文</a>
  <header class="site-header">
    <div class="shell header-row">
      <a class="brand" href="/" aria-label="K12 Game PK 首页"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>K12 GAME PK</a>
      <nav aria-label="主导航"><a href="/#compare">横评</a><a href="/#works">作品</a><a href="/#archive">版本</a><a href="/#reports">报告</a></nav>
    </div>
  </header>
  ${body}
  <footer class="site-footer"><div class="shell"><span>K12 GAME PK</span>${outgoing('https://github.com/aubiosel-wq/k12mathGamePK', '展示站仓库')}</div></footer>
</body>
</html>`;
}

export function scoreTable(model, batchId) {
  const { agents, batches, rubric } = model;
  const batch = batches.find((entry) => entry.id === batchId);
  const previous = batches[batches.indexOf(batch) - 1];
  const rows = batch.rows
    .map((row) => ({ ...row, agent: agents.find((agent) => agent.id === row.id) }))
    .sort((one, two) => (two.total ?? -1) - (one.total ?? -1) || one.id - two.id);
  const lines = rows.map((row, index) => {
    const rank = row.total == null ? '—' : rows.findIndex((entry) => entry.total === row.total) + 1;
    const old = previous?.rows.find((entry) => entry.id === row.id)?.total;
    const difference = old != null && row.total != null ? row.total - old : null;
    return `<tr>
      <td class="rank">${rank}${row.total != null && rank <= index ? '<span class="sr-only">并列</span>' : ''}</td>
      <th scope="row"><a class="project-name" href="#agent-${row.id}">${escape(row.agent.name)}</a>
        <span class="project-id">Agent ${row.id}${row.sha ? ` · ${shaLink(row.agent, row.sha)}` : ' · 首发原件缺失'}</span></th>
      ${rubric.map(({ max }, i) => `<td class="dimension">${row.dims?.[i] ?? '—'}<span class="sr-only"> / ${max}</span></td>`).join('')}
      <td class="result-cell">${row.total == null ? '—' : `<div class="score-value"><strong>${row.total}</strong><div class="track" aria-hidden="true"><i style="--portion:${row.total}%;--accent:${row.agent.color}"></i></div></div>`}</td>
      ${previous ? `<td class="delta">${deltaLabel(difference)}</td>` : ''}
    </tr>`;
  }).join('');
  const sum = rows.filter((row) => row.total != null).length;
  return `<p class="batch-explanation">${escape(batch.description)} <strong>${sum}/${agents.length} 个版本可评分。</strong></p>
  <div class="table-scroll" role="region" tabindex="0" aria-label="${escape(batch.label)}评分表">
  <table class="score-table">
    <caption class="sr-only">${escape(batch.label)}同轮评分，满分 100</caption>
    <thead><tr><th scope="col">名次</th><th scope="col">作品与提交</th>
      ${rubric.map(({ label, max }) => `<th class="dimension" scope="col">${escape(label)} <small>/${max}</small></th>`).join('')}
      <th scope="col">总分 <small>/100</small></th>${previous ? '<th scope="col">较上轮</th>' : ''}</tr></thead>
    <tbody>${lines}</tbody>
  </table></div>
  <div class="section-link"><a href="/reports/matched-batches">完整评分、19 项明细和版本选择依据 <span aria-hidden="true">→</span></a></div>`;
}

export function currentCards(model) {
  return model.agents.map((agent) => {
    const audit = model.current.find((entry) => entry.id === agent.id);
    const record = model.archive.versions[agent.id].find((entry) => entry.sha === agent.verified);
    return `<article class="work-card" id="agent-${agent.id}" style="--accent:${escape(agent.color)}">
      <a class="work-image" href="${agent.live}" aria-label="打开 Agent ${agent.id} ${escape(agent.name)} 线上作品">
        <img src="/captures/a${agent.id}.jpg" alt="" width="1024" height="640" loading="lazy" decoding="async">
      </a>
      <div class="work-body">
        <p class="work-meta"><span>Agent ${agent.id}</span><span>${escape(agent.platform)}</span></p>
        <div class="work-name"><h3>${escape(agent.name)}</h3><span class="current-score" aria-label="最新复核 ${audit.total} 分">${audit.total}<small>/100</small></span></div>
        <p>${escape(agent.summary)}</p>
        <dl class="work-release">
          <div><dt>最新复核</dt><dd>${shaLink(agent, agent.verified)} <span>${escape(audit.stage)}</span></dd></div>
          <div><dt>验收</dt><dd><span class="status ${audit.status === '部分通过' ? 'status-partial' : 'status-ok'}">${escape(audit.status)}</span></dd></div>
        </dl>
        ${agent.missing ? `<p class="missing-note">${escape(agent.missing)}</p>` : ''}
        <div class="work-links">${outgoing(agent.live, '试玩', 'primary-link')}${outgoing(githubUrl(agent), '仓库')}
          <a href="?agent=${agent.id}#archive" data-agent-filter="${agent.id}">演进 <span aria-hidden="true">→</span></a>
          <a href="/prompts/agent-${agent.id}">提示词 v${model.promptVersions[agent.id]} <span aria-hidden="true">→</span></a>
          ${record?.deployments?.length ? outgoing(record.deployments[0], '部署记录') : ''}
          ${agent.original ? outgoing(agent.original, '原 Sites 入口') : ''}
        </div>
      </div>
    </article>`;
  }).join('');
}

export function archiveRows(model, { agentId = '', query = '', limit = Infinity } = {}) {
  const needle = query.trim().toLowerCase();
  const all = model.agents.filter((agent) => !agentId || agent.id === Number(agentId))
    .flatMap((agent) => model.archive.versions[agent.id].map((record) => ({ agent, record })))
    .filter(({ agent, record }) => !needle || `${agent.name} ${record.sha} ${record.title} ${record.note ?? ''} ${record.stage ?? ''}`.toLowerCase().includes(needle))
    .sort((a, b) => b.record.date.localeCompare(a.record.date));
  const rows = all.slice(0, limit).map(({ agent, record }) => {
    const report = model.reports.find(({ id }) => id === record.report);
    return `<li class="history-item" id="v-${record.sha}">
      <div class="history-date"><time datetime="${record.date}">${formatDate(record.date)}</time>
        <span>Agent ${agent.id} · ${escape(agent.name)}</span></div>
      <div class="history-main">
        <div class="history-title"><strong>${escape(record.note || record.title)}</strong>
          ${record.stage ? `<span class="status status-stage">${escape(record.stage)}</span>` : ''}
          ${record.pending ? `<span class="status status-partial">${record.sourceReview?.status === 'passed' ? '生产待核验' : '待复核'}</span>` : ''}</div>
        ${record.note ? `<p>${escape(record.title)}</p>` : ''}
        <div class="history-links">
          ${shaLink(agent, record.sha)}
          ${outgoing(githubUrl(agent, `/tree/${record.sha}`), '源码')}
          ${outgoing(githubUrl(agent, `/archive/${record.sha}.tar.gz`), '下载快照')}
          ${(record.deployments ?? []).map((url, index) => outgoing(url, record.deployments.length > 1 ? `部署 ${index + 1}` : '部署记录')).join('')}
          ${report ? `<a href="/reports/${report.id}">${escape(report.category)} <span aria-hidden="true">→</span></a>` : ''}
        </div>
      </div>
    </li>`;
  }).join('');
  return { rows, count: all.length, shown: Math.min(all.length, limit) };
}

function reportCards(model) {
  return model.reports.map((report) => `<article class="report-card">
    <p>${escape(report.category)}</p>
    <a href="/reports/${report.id}"><h3>${escape(report.title)}</h3><span aria-hidden="true">↗</span></a>
    <p>${escape(report.summary)}</p>
    <time datetime="${report.date}">${report.date}</time>
  </article>`).join('');
}

export function home(model) {
  const { agents, archive, batches, current } = model;
  const latest = batches.at(-1);
  const archivedTotal = Object.values(archive.versions).flat().length;
  const audited = current.filter((entry) => entry.thisReview).length;
  const auditReport = model.reports.find((report) => report.type === 'production-review')?.id ?? 'antigravity-current';
  const registry = archiveRows(model);
  return layout('K12 Game PK · 七个数学游戏的版本档案', `<main id="main">
  <section class="hero">
    <div class="shell hero-grid">
      <div>
        <p class="hero-kicker">K–12 数学学习 · 项目档案</p>
        <h1>七个数学世界的<br>演进记录</h1>
        <p class="hero-description">从首发到每轮修复，按相同迭代次数比较。每个分数都能回到固定提交、验收步骤和原始报告。</p>
        <div class="hero-actions"><a class="button button-primary" href="#compare">查看同轮横评 <span aria-hidden="true">↓</span></a><a class="button button-quiet" href="${latestPrompts}">取用迭代提示词 <span aria-hidden="true">↗</span></a></div>
      </div>
      <div class="hero-numbers" aria-label="档案概况">
        <div><strong>${agents.length}</strong><span>独立作品</span></div>
        <div><strong id="archive-total">${archivedTotal}</strong><span>固定源码快照</span></div>
        <div><strong>${batches.length}</strong><span>同轮比较批次</span></div>
      </div>
    </div>
  </section>

  <div class="shell">
    <section class="section" id="compare" aria-labelledby="compare-title">
      <div class="section-head"><div><h2 id="compare-title">同轮横评</h2><p>六个维度，满分 100。只有功能交付轮次相同的版本参与同一排名。</p></div></div>
      <div class="score-card">
        <fieldset class="batch-switch" aria-label="评分批次">
          <legend class="sr-only">评分批次</legend>
          ${batches.map(({ id, label }) => `<label><input name="batch" type="radio" value="${id}" ${id === latest.id ? 'checked' : ''}><span>${escape(label)}</span></label>`).join('')}
        </fieldset>
        <label class="dimension-toggle"><input type="checkbox" id="dimensions-toggle"> 显示六维分项（可横向滚动）</label>
        <div id="scores">${scoreTable(model, latest.id)}</div>
        <p id="score-status" class="sr-only" role="status"></p>
      </div>
    </section>

    <section class="section" id="works" aria-labelledby="works-title">
      <div class="section-head"><div><h2 id="works-title">作品与最新复核</h2><p>各卡片提供最近一次固定提交的分数、验收状态和下一轮提示词。</p></div>
      <a href="/reports/${auditReport}" class="section-action">本轮 ${audited} 份验收 <span aria-hidden="true">↗</span></a></div>
      <div class="work-grid">${currentCards(model)}</div>
    </section>

    <section class="section" id="archive" aria-labelledby="archive-title">
      <div class="section-head"><div><h2 id="archive-title">版本演进</h2><p>默认分支可追溯的提交均有固定源码快照。可试玩的生产别名在作品卡中，历史部署记录可能需要 Vercel 权限。</p></div></div>
      <div class="archive-panel">
        <div class="archive-tools">
          <div class="archive-filter"><label for="agent-filter">作品</label><select id="agent-filter"><option value="">全部作品</option>${agents.map((agent) => `<option value="${agent.id}">Agent ${agent.id} · ${escape(agent.name)}</option>`).join('')}</select></div>
          <label class="archive-query">搜索版本<input id="archive-query" type="search" placeholder="提交 SHA、版本或变更内容" autocomplete="off"></label>
          <button type="button" class="button check-button" id="refresh">检查仓库更新</button>
        </div>
        <p class="archive-sync" id="sync-status" role="status">归档于 ${formatTime(archive.capturedAt)} JST</p>
        <p id="archive-count" class="archive-count" role="status">${archivedTotal} 条源码快照</p>
        <ol id="archive-list" class="history-list">${registry.rows}</ol>
        <button class="button check-button more-button" id="archive-more" type="button" hidden>加载更多版本</button>
      </div>
    </section>

    <section class="section" id="reports" aria-labelledby="reports-title">
      <div class="section-head"><div><h2 id="reports-title">报告与迭代提示词</h2><p>阅读复核、评分依据和历史迭代说明。英文提示词可在对应报告中复制。</p></div></div>
      <div class="report-grid">${reportCards(model)}</div>
    </section>
  </div>
  </main>
  <script id="catalog-data" type="application/json">${JSON.stringify(model).replaceAll('<', '\\u003c')}</script>`, 'site.mjs');
}
