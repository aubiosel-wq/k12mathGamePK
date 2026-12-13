import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fullSha } from './github.mjs';

const execute = promisify(execFile);
export const deploymentId = /^dpl_[A-Za-z0-9]{10,}$/;

export class VercelError extends Error {
  constructor(message, code) {
    super(message);
    this.code = code;
  }
}

export function isQuotaDiagnostic(text) {
  return /out of credits|insufficient credits|quota exceeded|usage limit|payment required|fair_use_limits_exceeded|exceeded (?:our |the )?fair use limits/i.test(text);
}

// Only a current provider block should suppress another upload. Missing team
// metadata must not prevent a retry through the existing deployment CLI.
export async function checkPublishQuota(readTeam, now = Date.now()) {
  const team = await readTeam().catch(() => undefined);
  const block = team?.softBlock;
  if (block?.reason !== 'FAIR_USE_LIMITS_EXCEEDED') return;
  if (Number.isFinite(block.unpauseAt) && block.unpauseAt <= now) return;
  throw new VercelError('Vercel still reports a team fair use limit', 'quota');
}

export async function vercel(args, { scope, config = process.env.PK_VERCEL_CONFIG, timeout = 20_000 } = {}) {
  const options = ['--scope', scope, '--non-interactive'];
  if (config) options.push('--global-config', config);
  try {
    const { stdout } = await execute(process.env.PK_VERCEL_CLI || 'vercel', [...args, ...options], {
      timeout, maxBuffer: 4 * 1024 * 1024,
    });
    return stdout;
  } catch (error) {
    const diagnostic = [error.stderr, error.stdout, error.message].join('\n');
    if (isQuotaDiagnostic(diagnostic)) {
      throw new VercelError('Vercel quota or credits prevented the operation', 'quota');
    }
    if (/unauthori[sz]ed|forbidden|invalid token|no existing credentials|not logged in|scope (?:does not exist|not found)|access denied|\b40[13]\b/i.test(diagnostic)) {
      throw new VercelError('Vercel authorization is unavailable for the selected scope', 'authorization');
    }
    throw new VercelError(`Vercel ${args[0]} did not complete`, 'vercel-unavailable');
  }
}

export async function vercelApi(route, scope, config) {
  return JSON.parse(await vercel(['api', route], { scope, config }));
}

export async function readVercelAlias(live, scope, config) {
  const host = new URL(live).hostname;
  const result = await vercelApi(`/v13/deployments/${host}`, scope, config);
  if (!result.alias?.includes(host) || result.readyState !== 'READY' || result.target !== 'production') {
    throw new VercelError('Vercel alias is not a READY production deployment', 'alias-not-ready');
  }
  const revisions = [result.gitSource?.sha, result.meta?.sourceCommit, result.meta?.githubCommitSha].filter(Boolean);
  const sha = revisions[0];
  if (!fullSha.test(sha) || revisions.some((revision) => revision !== sha) || !deploymentId.test(result.id)) {
    throw new VercelError('Vercel production metadata does not identify one source SHA and deployment', 'alias-identity');
  }
  return { id: result.id, sha, url: `https://${result.url}` };
}
