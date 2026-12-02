import { createHash } from 'node:crypto';
import { fullSha } from './github.mjs';
import { deploymentId } from './vercel.mjs';

export const digest = (body) => createHash('sha256').update(body).digest('hex');
export const proofPath = '/.well-known/pk-release.json';

export async function readProduction(live, fetchImpl = fetch) {
  const origin = new URL(live).origin;
  async function load(url) {
    const response = await fetchImpl(new URL(url, origin), { signal: AbortSignal.timeout(12_000) });
    if (!response.ok) throw new Error(`Public asset HTTP ${response.status} at ${new URL(url, origin).pathname}`);
    if (response.url && new URL(response.url).origin !== origin) throw new Error('Public response left the production origin');
    return Buffer.from(await response.arrayBuffer());
  }
  const index = await load(live);
  const files = new Set();
  for (const match of index.toString('utf8').matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)=["']([^"']+)["']/giu)) {
    const url = new URL(match[1], live);
    if (url.origin === origin && /\.(js|mjs|css)$/i.test(url.pathname)) files.add(url.pathname + url.search);
  }
  if (!files.size) throw new Error('Public app shell has no same-origin JS or CSS request');
  const assets = await Promise.all([...files].sort().map(async (path) => [path, digest(await load(path))]));
  return { fingerprint: digest(JSON.stringify([['/', digest(index)], ...assets])), entryAssets: assets.length };
}

async function readMarker(origin, fetchImpl) {
  const response = await fetchImpl(new URL(proofPath, origin), {
    redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(12_000),
    headers: { Accept: 'application/json' },
  });
  if (response.status === 404 || (response.ok && !/^application\/json\b/i.test(response.headers.get('content-type') || ''))) return;
  if (!response.ok) throw new Error(`Release marker HTTP ${response.status}`);
  return response.text();
}

function isRecordedDeployment(records, id) {
  return records.some((record) => {
    const url = new URL(record);
    const parts = url.pathname.split('/').filter(Boolean);
    return url.origin === 'https://vercel.com' && parts.length === 3
      && parts[2].replace(/^dpl_/, '') === id.slice(4);
  });
}

export async function readExternalProof(agent, sha, records, fetchImpl = fetch) {
  const live = new URL(agent.live);
  const bytes = await readMarker(live.origin, fetchImpl);
  if (bytes === undefined) return;
  const proof = JSON.parse(bytes);
  const url = new URL(proof.deploymentUrl);
  if (proof.schemaVersion !== 1 || proof.repositoryUrl !== `https://github.com/${agent.repo}`
      || proof.productionUrl !== live.href || !fullSha.test(sha) || proof.sourceCommit !== sha
      || !deploymentId.test(proof.deploymentId) || !isRecordedDeployment(records, proof.deploymentId)
      || url.protocol !== 'https:' || !/^[a-z0-9-]+\.vercel\.app$/i.test(url.host)
      || url.username || url.password || url.pathname !== '/' || url.search || url.hash || url.origin === live.origin) {
    throw new Error('Release marker does not match the GitHub SHA, Vercel record and expected production origin');
  }
  if (await readMarker(url.origin, fetchImpl) !== bytes) {
    throw new Error('Production marker does not match the immutable deployment marker');
  }
  return { id: proof.deploymentId, sha, url: url.origin, method: 'deployment-artifact' };
}
