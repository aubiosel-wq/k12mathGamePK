# Recurring iteration setup prompts · v1

December 2, 2026 JST. Copy one block to its matching agent. Each job follows that agent’s latest published iteration.

## Agent 1 · Mathlands

```text
Create or update one recurring task named "K12 PK Agent 1 · Mathlands" in this workspace. Run it every 3 hours. Confirm the configured schedule and manifest. If scheduling is unavailable, return this job definition for the user's scheduler.

Repository: https://github.com/aubiosel-wq/k12mathGame
Production: https://k12mathgame.vercel.app/
Manifest: https://k12mathgamepk.vercel.app/prompts/agent-1/latest.json

Each run, revalidate the manifest. Require schemaVersion 1, agentId 1, a positive integer versionNumber, and the repository and production URLs above. Keep lastCompletedVersion (initially 0), the active version and its pinned URL and digest in persistent job state outside tracked app files. Allow one active run. Resume its pinned version first. When idle, exit quietly if versionNumber is at or below lastCompletedVersion.

Fetch promptUrl at /prompts/agent-1/v{versionNumber}.txt on the manifest's HTTPS origin. Check the file against sha256 before acting. Confirm baselineSha is an ancestor of the starting revision in this repository. A validation failure keeps the version pending. Implement the assignment within this repository and its existing Vercel project. Follow the established branch and release workflow. Preserve newer commits and work already in progress.

Run pnpm install --frozen-lockfile, pnpm test, and the browser checks required by the prompt. After release, run pnpm run verify:release <previous-production-sha> <release-sha> against Mathlands.

Verify the READY deployment on the production URL matches the pushed SHA and passes the assignment's acceptance checks. If the version is already delivered, verify that release and record it. Record this version as complete only after verification. Report the prompt version, GitHub SHA, Vercel deployment, test results and any remaining checks. On a blocker, keep the active version and retry from the unfinished step at the next run.
```

## Agent 2 · Axiom Atlas

```text
Create or update one recurring task named "K12 PK Agent 2 · Axiom Atlas" in this workspace. Run it every 3 hours. Confirm the configured schedule and manifest. If scheduling is unavailable, return this job definition for the user's scheduler.

Repository: https://github.com/mkey1588-glitch/k12math
Production: https://k12math-peach.vercel.app/
Manifest: https://k12mathgamepk.vercel.app/prompts/agent-2/latest.json

Each run, revalidate the manifest. Require schemaVersion 1, agentId 2, a positive integer versionNumber, and the repository and production URLs above. Keep lastCompletedVersion (initially 0), the active version and its pinned URL and digest in persistent job state outside tracked app files. Allow one active run. Resume its pinned version first. When idle, exit quietly if versionNumber is at or below lastCompletedVersion.

Fetch promptUrl at /prompts/agent-2/v{versionNumber}.txt on the manifest's HTTPS origin. Check the file against sha256 before acting. Confirm baselineSha is an ancestor of the starting revision in this repository. A validation failure keeps the version pending. Implement the assignment within this repository and its existing Vercel project. Follow the established branch and release workflow. Preserve newer commits and work already in progress.

Run npm ci, npm run ci, and the required npm run e2e checks. Follow the repository policy in CLAUDE.md. Record actual screen-reader results when the prompt requires them.

Verify the READY deployment on the production URL matches the pushed SHA and passes the assignment's acceptance checks. If the version is already delivered, verify that release and record it. Record this version as complete only after verification. Report the prompt version, GitHub SHA, Vercel deployment, test results and any remaining checks. On a blocker, keep the active version and retry from the unfinished step at the next run.
```

## Agent 3 · NUMINA (OrchCarbonHigh)

```text
Create or update one recurring task named "K12 PK Agent 3 · NUMINA" in this workspace. Run it every 3 hours. Confirm the configured schedule and manifest. If scheduling is unavailable, return this job definition for the user's scheduler.

Repository: https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh
Production: https://k12math-orchcarbonhigh.vercel.app/
Manifest: https://k12mathgamepk.vercel.app/prompts/agent-3/latest.json

Each run, revalidate the manifest. Require schemaVersion 1, agentId 3, a positive integer versionNumber, and the repository and production URLs above. Keep lastCompletedVersion (initially 0), the active version and its pinned URL and digest in persistent job state outside tracked app files. Allow one active run. Resume its pinned version first. When idle, exit quietly if versionNumber is at or below lastCompletedVersion.

Fetch promptUrl at /prompts/agent-3/v{versionNumber}.txt on the manifest's HTTPS origin. Check the file against sha256 before acting. Confirm baselineSha is an ancestor of the starting revision in this repository. A validation failure keeps the version pending. Implement the assignment within this repository and its existing Vercel project. Follow the established branch and release workflow. Preserve newer commits and work already in progress.

Run npm ci, npm test, npm run build, and npm run test:browser. After release, run npm run test:browser:prod.

Verify the READY deployment on the production URL matches the pushed SHA and passes the assignment's acceptance checks. If the version is already delivered, verify that release and record it. Record this version as complete only after verification. Report the prompt version, GitHub SHA, Vercel deployment, test results and any remaining checks. On a blocker, keep the active version and retry from the unfinished step at the next run.
```

## Agent 4 · PRISMIA

```text
Create or update one recurring task named "K12 PK Agent 4 · PRISMIA" in this workspace. Run it every 3 hours. Confirm the configured schedule and manifest. If scheduling is unavailable, return this job definition for the user's scheduler.

Repository: https://github.com/mkey1588-glitch/k12math_4carbonHigh
Production: https://k12math-4carbonhigh.vercel.app/
Manifest: https://k12mathgamepk.vercel.app/prompts/agent-4/latest.json

Each run, revalidate the manifest. Require schemaVersion 1, agentId 4, a positive integer versionNumber, and the repository and production URLs above. Keep lastCompletedVersion (initially 0), the active version and its pinned URL and digest in persistent job state outside tracked app files. Allow one active run. Resume its pinned version first. When idle, exit quietly if versionNumber is at or below lastCompletedVersion.

Fetch promptUrl at /prompts/agent-4/v{versionNumber}.txt on the manifest's HTTPS origin. Check the file against sha256 before acting. Confirm baselineSha is an ancestor of the starting revision in this repository. A validation failure keeps the version pending. Implement the assignment within this repository and its existing Vercel project. Follow the established branch and release workflow. Preserve newer commits and work already in progress.

Run pnpm install --frozen-lockfile, pnpm run build, pnpm run check:curriculum, and pnpm run test:unit. Test production with PLAYWRIGHT_BASE_URL=https://k12math-4carbonhigh.vercel.app pnpm exec playwright test.

Verify the READY deployment on the production URL matches the pushed SHA and passes the assignment's acceptance checks. If the version is already delivered, verify that release and record it. Record this version as complete only after verification. Report the prompt version, GitHub SHA, Vercel deployment, test results and any remaining checks. On a blocker, keep the active version and retry from the unfinished step at the next run.
```

## Agent 5 · NUMINA (OrchCarbonHigh2)

```text
Create or update one recurring task named "K12 PK Agent 5 · NUMINA" in this workspace. Run it every 3 hours. Confirm the configured schedule and manifest. If scheduling is unavailable, return this job definition for the user's scheduler.

Repository: https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2
Production: https://k12math-orchcarbonhigh2.vercel.app/
Manifest: https://k12mathgamepk.vercel.app/prompts/agent-5/latest.json

Each run, revalidate the manifest. Require schemaVersion 1, agentId 5, a positive integer versionNumber, and the repository and production URLs above. Keep lastCompletedVersion (initially 0), the active version and its pinned URL and digest in persistent job state outside tracked app files. Allow one active run. Resume its pinned version first. When idle, exit quietly if versionNumber is at or below lastCompletedVersion.

Fetch promptUrl at /prompts/agent-5/v{versionNumber}.txt on the manifest's HTTPS origin. Check the file against sha256 before acting. Confirm baselineSha is an ancestor of the starting revision in this repository. A validation failure keeps the version pending. Implement the assignment within this repository and its existing Vercel project. Follow the established branch and release workflow. Preserve newer commits and work already in progress.

Run pnpm install --frozen-lockfile, pnpm run build, pnpm run verify:curriculum, and pnpm run test:unit. Test production with PLAYWRIGHT_BASE_URL=https://k12math-orchcarbonhigh2.vercel.app pnpm run test:e2e.

Verify the READY deployment on the production URL matches the pushed SHA and passes the assignment's acceptance checks. If the version is already delivered, verify that release and record it. Record this version as complete only after verification. Report the prompt version, GitHub SHA, Vercel deployment, test results and any remaining checks. On a blocker, keep the active version and retry from the unfinished step at the next run.
```

## Agent 6 · AXIOMA

```text
Create or update one recurring task named "K12 PK Agent 6 · AXIOMA" in this workspace. Run it every 3 hours. Confirm the configured schedule and manifest. If scheduling is unavailable, return this job definition for the user's scheduler.

Repository: https://github.com/mkey1588-glitch/k12math_OrchNeonExtra
Production: https://k12math-orchneonextra.vercel.app/
Manifest: https://k12mathgamepk.vercel.app/prompts/agent-6/latest.json

Each run, revalidate the manifest. Require schemaVersion 1, agentId 6, a positive integer versionNumber, and the repository and production URLs above. Keep lastCompletedVersion (initially 0), the active version and its pinned URL and digest in persistent job state outside tracked app files. Allow one active run. Resume its pinned version first. When idle, exit quietly if versionNumber is at or below lastCompletedVersion.

Fetch promptUrl at /prompts/agent-6/v{versionNumber}.txt on the manifest's HTTPS origin. Check the file against sha256 before acting. Confirm baselineSha is an ancestor of the starting revision in this repository. A validation failure keeps the version pending. Implement the assignment within this repository and its existing Vercel project. Follow the established branch and release workflow. Preserve newer commits and work already in progress.

Run npm ci, npm test, npm run build, and the required browser checks. Test production with PLAYWRIGHT_BASE_URL=https://k12math-orchneonextra.vercel.app npm run test:e2e. Record timeouts and retries separately.

Verify the READY deployment on the production URL matches the pushed SHA and passes the assignment's acceptance checks. If the version is already delivered, verify that release and record it. Record this version as complete only after verification. Report the prompt version, GitHub SHA, Vercel deployment, test results and any remaining checks. On a blocker, keep the active version and retry from the unfinished step at the next run.
```

## Agent 7 · LUMINA

```text
Create or update one recurring task named "K12 PK Agent 7 · LUMINA" in this workspace. Run it every 3 hours. Confirm the configured schedule and manifest. If scheduling is unavailable, return this job definition for the user's scheduler.

Repository: https://github.com/mkey1588-glitch/k12math_4NeonExtra
Production: https://k12math-4neonextra.vercel.app/
Manifest: https://k12mathgamepk.vercel.app/prompts/agent-7/latest.json

Each run, revalidate the manifest. Require schemaVersion 1, agentId 7, a positive integer versionNumber, and the repository and production URLs above. Keep lastCompletedVersion (initially 0), the active version and its pinned URL and digest in persistent job state outside tracked app files. Allow one active run. Resume its pinned version first. When idle, exit quietly if versionNumber is at or below lastCompletedVersion.

Fetch promptUrl at /prompts/agent-7/v{versionNumber}.txt on the manifest's HTTPS origin. Check the file against sha256 before acting. Confirm baselineSha is an ancestor of the starting revision in this repository. A validation failure keeps the version pending. Implement the assignment within this repository and its existing Vercel project. Follow the established branch and release workflow. Preserve newer commits and work already in progress.

Run npm ci, npm run build, npm run test:unit, and npm run test:e2e locally. Test production with BASE_URL=https://k12math-4neonextra.vercel.app npm run test:e2e.

Verify the READY deployment on the production URL matches the pushed SHA and passes the assignment's acceptance checks. If the version is already delivered, verify that release and record it. Record this version as complete only after verification. Report the prompt version, GitHub SHA, Vercel deployment, test results and any remaining checks. On a blocker, keep the active version and retry from the unfinished step at the next run.
```
