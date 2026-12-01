import agents from '../data/agents.json' with { type: 'json' };
import archive from '../data/history.json' with { type: 'json' };
import { readHistory } from '../lib/github.mjs';

export async function GET() {
  const token = process.env.PK_GITHUB_TOKEN;
  const results = await Promise.allSettled(agents.map(async ({ id, repo }) => {
    const known = new Set(archive.versions[id].map(({ sha }) => sha));
    const history = await readHistory(repo, token, archive.versions[id][0].sha);
    return { id, head: history[0]?.sha, commits: history.filter(({ sha }) => !known.has(sha)) };
  }));
  const updates = results.flatMap((result) => result.status === 'fulfilled' ? [result.value] : []);
  const unavailable = agents.filter(({ id }) => !updates.some((entry) => entry.id === id)).map(({ id }) => id);
  if (unavailable.length) console.warn('GitHub history unavailable', unavailable);
  return Response.json({ checkedAt: new Date().toISOString(), updates, unavailable }, {
    status: updates.length ? 200 : 503,
    headers: {
      'Cache-Control': 'public, max-age=30, s-maxage=30',
      'Vercel-CDN-Cache-Control': unavailable.length
        ? 's-maxage=60, stale-while-revalidate=300'
        : 's-maxage=600, stale-while-revalidate=3600',
    },
  });
}
