import { archiveRows, formatTime, scoreTable } from '/lib/render.mjs';

const model = await fetch('/catalog.json').then((response) => {
  if (!response.ok) throw new Error('Catalog unavailable');
  return response.json();
});
const params = new URLSearchParams(location.search);
const scores = document.querySelector('#scores');
const scoreStatus = document.querySelector('#score-status');
const selection = document.querySelector('#agent-filter');
const search = document.querySelector('#archive-query');
const historyList = document.querySelector('#archive-list');
const count = document.querySelector('#archive-count');
const more = document.querySelector('#archive-more');
const check = document.querySelector('#refresh');
const status = document.querySelector('#sync-status');
const initialLimit = 9;
let limit = location.hash.startsWith('#v-') ? Infinity : initialLimit;
let checking = false;
let checkedAt = 0;

function setParam(key, value) {
  if (value) params.set(key, value);
  else params.delete(key);
  const query = params.toString();
  history.replaceState(null, '', location.pathname + (query ? '?' + query : '') + location.hash);
}

const setBatch = (batchId) => {
  const batch = model.batches.find((entry) => entry.id === batchId);
  if (!batch) return;
  document.querySelector(`[name="batch"][value="${batch.id}"]`).checked = true;
  scores.innerHTML = scoreTable(model, batch.id);
  scoreStatus.textContent = `${batch.label}评分已显示。`;
};

const filteredHistory = () => {
  const result = archiveRows(model, { agentId: selection.value, query: search.value, limit });
  historyList.innerHTML = result.rows;
  count.textContent = result.count ? `显示 ${result.shown} / ${result.count} 条源码快照` : '没有符合条件的版本。';
  more.hidden = result.shown >= result.count;
};

document.querySelectorAll('[name="batch"]').forEach((input) => {
  input.addEventListener('change', () => {
    setBatch(input.value);
    setParam('batch', input.value);
  });
});
setBatch(params.get('batch'));
selection.value = params.get('agent') ?? '';
if (selection.selectedIndex === -1) selection.value = '';
search.value = params.get('q') ?? '';
filteredHistory();
selection.addEventListener('change', () => {
  limit = initialLimit;
  setParam('agent', selection.value);
  filteredHistory();
});
search.addEventListener('input', () => {
  limit = initialLimit;
  setParam('q', search.value);
  filteredHistory();
});
more.addEventListener('click', () => {
  const previousCount = historyList.children.length;
  limit += 12;
  filteredHistory();
  const newEntry = historyList.children[previousCount]?.querySelector('a');
  if (newEntry) newEntry.focus();
});

document.querySelectorAll('[data-agent-filter]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selection.value = link.dataset.agentFilter;
    search.value = '';
    limit = initialLimit;
    setParam('agent', selection.value);
    setParam('q', '');
    filteredHistory();
    location.hash = 'archive';
    selection.focus({ preventScroll: true });
  });
});

async function checkForUpdates() {
  if (checking) return;
  checking = true;
  check.disabled = true;
  status.textContent = '正在读取七个公开仓库的最新提交…';
  try {
    const response = await fetch('/api/releases');
    const result = await response.json();
    if (!response.ok) throw new Error('Update lookup unavailable');
    const before = Object.values(model.archive.versions).flat().length;
    for (const { id, commits } of result.updates) {
      const known = new Set(model.archive.versions[id].map(({ sha }) => sha));
      model.archive.versions[id].unshift(...commits.filter(({ sha }) => !known.has(sha))
        .map((commit) => ({ ...commit, pending: true })));
    }
    const records = Object.values(model.archive.versions).flat();
    document.querySelector('#archive-total').textContent = records.length;
    if (before !== records.length) filteredHistory();
    const pending = records.filter(({ pending }) => pending).length;
    status.textContent = `GitHub 检查 ${formatTime(result.checkedAt)} JST · ${pending ? `${pending} 条新提交待复核` : '未发现比档案更新的提交'}`
      + (result.unavailable.length ? ` · Agent ${result.unavailable.join('、')} 暂无法查询` : '');
  } catch {
    status.textContent = `更新查询暂不可用。现有档案截至 ${formatTime(model.archive.capturedAt)} JST。`;
  } finally {
    checkedAt = Date.now();
    checking = false;
    check.disabled = false;
  }
}
check.addEventListener('click', checkForUpdates);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && Date.now() - checkedAt > 600_000) checkForUpdates();
});
setInterval(() => {
  if (document.visibilityState === 'visible') checkForUpdates();
}, 600_000);
void checkForUpdates();
