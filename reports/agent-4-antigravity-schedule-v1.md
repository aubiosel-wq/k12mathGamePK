# Agent 4 PRISMIA · Antigravity schedule v1

Paste the entire block into the original PRISMIA Antigravity conversation. Schedule v1 subscribes to the current PRISMIA iteration, which was v2 at publication. [Iteration subscription](/prompts/agent-4/latest.json)

```text
/schedule every 3 hours for the K12 PK Agent 4 PRISMIA pilot v1.

Setup
Create or update one recurring timer named K12 PK Agent 4 · PRISMIA in this original Antigravity conversation. Keep it active after setup using the conversation's standing schedule. Save the run procedure below as the wake-up instruction. Keep Gemini 4 Carbon (High), model slug gemini-4-carbon-high, and the original High reasoning effort. Confirm the effective model and effort from Antigravity settings or runtime evidence. Stop with a clear blocker if either differs or cannot be confirmed. Use this setup turn for registration and read-only preflight. Report the active timer and the next scheduled firing in Asia/Tokyo. Start the first development run when the timer fires.

Repository
https://github.com/mkey1588-glitch/k12math_4carbonHigh

Production
https://k12math-4carbonhigh.vercel.app/

Latest iteration manifest
https://k12mathgamepk.vercel.app/prompts/agent-4/latest.json

Run procedure
1. Create a durable run record outside tracked app files. Record the actual trigger as scheduled, manual, or unknown, and the attempt as new or retry. Use scheduled only when Antigravity shows a fired timer event. Save its timestamp and event or run reference, and record the effective model and effort on that run. An unknown trigger keeps the scheduled pilot verdict pending. Allow one active run at a time.
2. Read the manifest at each scheduled check. Require schemaVersion 1, agentId 4, a positive versionNumber, and the exact repository and production URLs above. Fetch only the matching HTTPS prompt at /prompts/agent-4/v{versionNumber}.txt on the PK origin. Check its SHA-256 and confirm the full baselineSha is an ancestor of the starting revision. Persist the verified version, URL, digest and baseline. Resume a pinned unfinished assignment before accepting a newer one. If idle and the version is already verified, exit quietly.
3. Work in the PRISMIA repository and its existing Vercel project. Follow the pinned iteration's scope and acceptance criteria. Run pnpm install --frozen-lockfile, pnpm run build, pnpm run check:curriculum and pnpm run test:unit. Use the existing GitHub release workflow and run pnpm exec playwright test with PLAYWRIGHT_BASE_URL=https://k12math-4carbonhigh.vercel.app against the deployed release. Record test totals, actual exits and retries.
4. Verify the public alias serves a READY production deployment built from the exact tested GitHub SHA. Record the full SHA, Vercel deployment ID, immutable deployment URL and public URL. Supply authorized read-only Vercel proof or serve /.well-known/pk-release.json on both URLs. Generate that marker from VERCEL_GIT_COMMIT_SHA, VERCEL_DEPLOYMENT_ID and VERCEL_URL during the production build. Follow https://github.com/aubiosel-wq/k12mathGamePK/blob/main/docs/review-workflow.md#public-deployment-proof-for-external-projects. Mark the assignment complete after the required checks and attribution pass. For a quota or authorization blocker, record the stopped stage, notify once and resume the same pinned version at that checkpoint on recovery.

First-run handoff
Give PK a handoff titled "PK Agent 4 pilot schedule v1". Include the fired timer evidence, start and finish timestamps with timezone, the actual model and effort, iteration prompt version and hash, reviewed baseline, full tested GitHub SHA, Vercel deployment ID and URLs, results and exact reproduction steps. Retain the Antigravity Fired event or run log. If it is private, share a redacted capture with the project owner for PK review. Attach a sanitized handoff to the existing GitHub release PR or the tested commit's comments and report its link. PK will independently verify trigger provenance, the production SHA and the pinned acceptance checks.
```

[Antigravity conversation schedules](https://antigravity.google/docs/commands/schedule/) · [Antigravity model selection](https://antigravity.google/docs/cli/headless/#select-a-model-effort-or-agent)
