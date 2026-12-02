export const fullSha = /^[a-f0-9]{40}$/;

const requestOptions = (token) => ({
  headers: {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'K12MathGamePK',
    'X-GitHub-Api-Version': '2022-11-28',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  },
  signal: AbortSignal.timeout(8_000),
});

async function github(path, token) {
  const response = await fetch(`https://api.github.com/repos/${path}`, requestOptions(token));
  if (!response.ok) {
    const error = new Error(`GitHub returned ${response.status}`);
    if (response.status === 429 || response.headers.get('x-ratelimit-remaining') === '0') error.code = 'quota';
    else if (response.status === 401 || response.status === 403) error.code = 'authorization';
    throw error;
  }
  return { data: await response.json(), next: /rel="next"/.test(response.headers.get('link') ?? '') };
}

export async function readHistory(repo, token, stopAt) {
  const commits = [];
  let page = 1;
  let next = true;
  while (next) {
    const result = await github(`${repo}/commits?per_page=100&page=${page}`, token);
    const records = result.data.map(({ sha, commit, parents }) => ({
      sha,
      date: commit.committer.date,
      title: commit.message.split('\n', 1)[0],
      parents: parents.map((parent) => parent.sha),
    }));
    commits.push(...records);
    if (stopAt && records.some(({ sha }) => sha === stopAt)) break;
    next = result.next;
    page += 1;
  }
  return commits;
}

export async function readDeployments(repo, sha, token) {
  const { data } = await github(`${repo}/commits/${sha}/status`, token);
  return data.statuses
    .filter(({ state, target_url }) => state === 'success' && target_url?.startsWith('https://vercel.com/'))
    .map(({ target_url }) => target_url);
}

export async function readHead(repo, token) {
  const { data } = await github(`${repo}/commits?per_page=1`, token);
  if (!fullSha.test(data[0]?.sha)) throw new Error('GitHub did not return a default-branch SHA');
  return data[0].sha;
}

export async function readPullRequests(repo, token) {
  const pullRequests = [];
  for (let page = 1, next = true; next; page += 1) {
    const result = await github(`${repo}/pulls?state=all&sort=updated&direction=desc&per_page=100&page=${page}`, token);
    for (const pull of result.data) {
      pullRequests.push({
        number: pull.number,
        headSha: pull.head.sha,
        state: pull.merged_at ? 'merged' : pull.state,
        mergeSha: pull.merged_at ? pull.merge_commit_sha : null,
        draft: pull.draft,
        url: pull.html_url,
        updatedAt: pull.updated_at,
      });
    }
    next = result.next;
  }
  return pullRequests.sort((a, b) => a.number - b.number);
}
