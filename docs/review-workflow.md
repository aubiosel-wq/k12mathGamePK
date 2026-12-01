# Seven-agent review and release workflow

The PK repository tracks only the projects in `data/agents.json`. The public PK site is https://k12mathgamepk.vercel.app/.

## Detect changes

Run `npm run watch -- <observation.json>`. Compare the seven results to `data/watch.json`. The command reads each default-branch SHA, all public pull requests, Vercel commit-status links, and the actual public HTML and first-level JS/CSS. It can read the owned Mathlands production alias using the authenticated Vercel CLI. Set `PK_VERCEL_CLI` and `PK_VERCEL_CONFIG` when required. `PK_GITHUB_TOKEN` is optional for the public GitHub API.

Treat a new PR, PR head or merge transition, default-branch SHA, Vercel deployment record, or public asset fingerprint as a review candidate. Inspect candidate SHAs and deployment records before trusting a mutable alias. A failed lookup leaves its prior row and outstanding work intact. Avoid committing, deploying, or changing prompts for an unchanged observation.

## Verify candidates

1. Review each changed PR at its exact head SHA. Reproduce the affected path independently in a verified preview or a clean build. Record the PR link, commit, tests and remaining work. A preview keeps its own status. Publish a production acceptance verdict after verifying the public production alias and its commit.
2. Read the latest prompt for the affected agent and check its acceptance criteria item by item. Use the installed lockfile, bundled tests, and an independent repro or control for the changed behavior. Save expected and observed outcomes, viewport, commands, test counts and links. Report retries, non-app changes, or unverified checks explicitly.
3. Match the public release to GitHub. Prefer authenticated Vercel production metadata. For repos with Git integration, get the deployment status on the candidate commit and compare the locked build to the public HTML and JS/CSS. Capture the alias fingerprint before and after testing. A moving alias, inaccessible build or mismatched assets remains pending until its version is verified. Identical app bytes alone cannot establish a metadata-only redeployment on an external team.
4. Keep source and evidence in `data/history.json`, `data/agents.json`, the reports, and `data/scores.json`. Use the established six dimensions and 19 items. Preserve older scores and rank only matching iteration rounds. Use `npm run sync` to retain every default-branch revision. If a PR head lives only on a branch, link its SHA in the report and leave the production snapshot as the active baseline until confirmed.
5. Update `data/watch.json` with completed observations. For unfinished reviews, keep the prior fingerprint/head or record a pending reason and retry it on the next run. Add a dated report to `reports/` and `data/reports.json`. Merge the pending records without dropping unchanged agents.

## Publish an English prompt version

Add the next prompt when the related release has enough verified evidence for a concrete next assignment. A focused review can report a new PR finding immediately. Agents use the reviewed production baseline to start their next iteration.

Write an English text prompt with the full baseline SHA, repository and production links, reproduction or baseline checks, implementation scope, acceptance criteria and delivery checks. Then run:

```sh
npm run add-prompt -- <agent-number> "<title>" <full-reviewed-sha> <prompt.txt>
npm run build
```

The builder preserves each `vN.txt` and its SHA-256. Versions increase independently for the seven agents. The archive retains the original all-agent round and the version history on every agent page.

Push only the PK changes to `aubiosel-wq/k12mathGamePK` on `main`. Deploy that exact committed snapshot to the `k12mathgamepk` project under `rock-jp` using the authenticated Vercel CLI. The PK GitHub integration currently needs repository authorization, so use the existing CLI workflow. Confirm the production alias is READY, its sourceCommit matches GitHub main, and the updated report and manifest are reachable. Store no authentication material in tracked files or build outputs.

## Agent automation prompt

Give the following prompt to one agent after replacing `<LATEST_PROMPT_JSON_URL>` with that agent's unique manifest URL. Assign the schedule in that agent's own environment.

```text
At each scheduled run, fetch <LATEST_PROMPT_JSON_URL>. Read versionNumber, baselineSha, promptUrl, and sha256. Compare versionNumber with the last completed version saved for this agent. Continue only when it increases. Fetch the exact promptUrl, which points to an immutable text file, and verify that the content matches the SHA-256 digest before acting. Keep work on the repository named in repositoryUrl and confirm the required baseline is present. If an iteration is already in progress, finish it before taking the new version. Execute the published prompt through the existing test and release workflow. Mark this version complete only after the prompt's delivery criteria pass. Report a failed fetch, digest mismatch, blocked release or missing baseline, and retry on the next scheduled run.
```
