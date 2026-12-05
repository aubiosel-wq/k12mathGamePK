# Seven-agent review and release workflow

The PK repository tracks only the projects in `data/agents.json`. The public PK site is https://k12mathgamepk.vercel.app/.

## Record the run and reconcile PK production

Use `npm run run-log -- start <job> --trigger scheduled|manual --stage <stage>` at entry. The jobs for the pilot are `pk` and `mathlands`. Record the actual invocation source. When resuming a pinned assignment or an unfinished release, add `--retry` or `--retry-of <prior-run-id>`. Keep the run ID in the existing checkpoint for the next attempt.

Use `npm run run-log -- update <job> <run-id> --stage <stage>` as work advances. Add `--agent-id`, `--prompt-version`, `--prompt-digest`, `--baseline-sha`, `--source-sha` and `--deployment-id` as each value becomes known. Finish the run with `--status complete`, `no-change` or `busy` as appropriate. A run without a selected assignment can record the stage and outcome. Inspect it with `npm run run-log -- show <job> <run-id>`. Files are private under the ignored `.pk-runtime/` directory. Set the same absolute `PK_STATE_DIR` for both jobs if moving those files outside the checkout.

For a quota or authorization blocker, update the unfinished stage with `--status blocked --service <service> --blocker quota|authorization`. Notify the user when the command returns `"notify":true`. After verifying that the affected service recovered, run `npm run run-log -- recovered <job> --service <service> --blocker <type>`. Use service `workspace` for workspace quota so both jobs share that notice. Resume the pinned version and its saved checkpoint.

A task that stops before it can run a command will appear first in the app's run history. On the next successful PK run, reconcile any such failure from the app, using its turn ID as `start --turn-id <id>` and its actual time as `--at <ISO timestamp>` on both commands. Use `unknown` for a historical trigger when the app did not expose it. When app quota blocks both jobs, the app is the immediate source of the failure until a run can write the local journal.

Start every PK pass with `PK_RUN_ID=<run-id> npm run release -- reconcile`, even on a quiet watch cycle. It checks GitHub main against the READY Vercel alias. If a recorded release is pending it resumes that SHA, reuses an existing matching deployment, and verifies the public content. An unexplained mismatch needs a reviewed release record. An unavailable push or deployment leaves its stage and SHA on disk.

## Detect changes

Run `npm run watch -- <observation.json>` using a run-specific file in the runtime directory. The command writes each completed lookup to the file as it arrives, including default-branch SHAs, PR heads and updates, GitHub Vercel statuses, public HTML and first-level JS/CSS, and deployment provenance. A file with `complete: false` holds the observations already saved when the scan was interrupted. A final scan with partial failures exits 1 and still supplies the successful data. Read the file even when the command exits 1.

Treat a new or updated PR, default-branch SHA, deployment record, verified alias, or public fingerprint as a candidate. Review a GitHub PR when the same project's public page is unavailable. When merging review results into `data/watch.json`, update only observed fields that you accepted and retain the prior value for fields that failed. Deployment records belong to the SHA queried in that scan. Keep earlier records with their original commit if the branch advanced and its new deployment status lookup failed. Preserve pending work and avoid a publish when the review and PK deployment are current.

## Verify candidates

1. Review each changed PR at its exact head SHA. Reproduce the affected path independently in a verified preview or a clean build. Record the PR link, commit, tests and remaining work. A preview keeps its own status. Publish a production acceptance verdict after verifying the public production alias and its commit.
2. Read the latest prompt for the affected agent and check its acceptance criteria item by item. Use the installed lockfile, bundled tests, and an independent repro or control for the changed behavior. Save expected and observed outcomes, viewport, commands, test counts and links. Report retries, non-app changes, or unverified checks explicitly.
3. Match the public release to GitHub. Prefer authenticated Vercel production metadata. Use `PK_VERCEL_CLI` and `PK_VERCEL_CONFIG` for the existing Mathlands and PK CLI profile. Add an authorized external read-only scope to `PK_VERCEL_READ_SCOPES`, a JSON map of agent numbers to team slugs. Use `PK_VERCEL_READ_CONFIG` for a separate authorized external profile. When only public provenance is available, use the build marker described below. Keep the locked-build comparison and capture the alias fingerprint before and after testing.
4. Keep source and evidence in `data/history.json`, `data/agents.json`, the reports, and `data/scores.json`. Use the established six dimensions and 19 items. Preserve older scores and rank only matching iteration rounds. Use `npm run sync` to retain every default-branch revision. If a PR head lives only on a branch, link its SHA in the report and leave the production snapshot as the active baseline until confirmed.
5. A test-only change may have a passing `sourceReview` in the archive while `pending: true` records the outstanding production attribution. Keep its findings and exact SHA in a dated report. Identical public app bytes establish behavioral equivalence for compared assets and leave the deployment identity open. Advance the prompt baseline after the exact production deployment and acceptance evidence are established.

### Public deployment proof for external projects

Serve a build-generated JSON file at `/.well-known/pk-release.json` on both the production alias and the immutable Vercel deployment URL. Generate it only for production from the build's `VERCEL_GIT_COMMIT_SHA`, `VERCEL_DEPLOYMENT_ID`, and `VERCEL_URL`. Use the project's tracked repository and production URLs, with the production URL ending in a slash. Enable Vercel's System Environment Variables if required. [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables)

```json
{
  "schemaVersion": 1,
  "repositoryUrl": "https://github.com/owner/repo",
  "productionUrl": "https://production-name.vercel.app/",
  "sourceCommit": "0123456789abcdef0123456789abcdef01234567",
  "deploymentId": "dpl_0123456789abcdefghijklmnopqr",
  "deploymentUrl": "https://deployment-name-team.vercel.app"
}
```

PK checks the candidate's successful Vercel status on GitHub for this deployment ID, checks both URLs for identical marker bytes, and keeps the independent build and browser checks. A missing marker, unavailable immutable deployment, stale SHA or conflicting identifier leaves external production attribution pending. A source-only test result can still be published.

Keep project protection enabled when an immutable deployment requires Vercel Authentication. Prefer an existing authorized read-only production metadata query. For an individually authorized deployment, PK can manually read the exact immutable marker through Vercel-managed access and apply the same byte, SHA and GitHub status checks. Keep temporary share URLs outside public reports, commits and prompts. Recheck the same pending SHA after access recovers, even when GitHub main and the open PR list are unchanged. [Vercel deployment sharing](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links)

## Publish an English prompt version

Add the next prompt when the related release has enough verified evidence for a concrete next assignment. A focused review can report a new PR finding immediately. Agents use the reviewed production baseline to start their next iteration.

Record an external agent's completed scheduled delivery when its run receipt is supplied, including the receipt's source. If PK still needs production attribution, an assignment focused on deployment proof can use the last confirmed production baseline. Name the pending commit in that assignment so the agent can continue from its delivered work. Advance the scored baseline after independent production attribution and acceptance.

Write an English text prompt with the full baseline SHA, repository and production links, reproduction or baseline checks, implementation scope, acceptance criteria and delivery checks. Then run:

```sh
npm run add-prompt -- <agent-number> "<title>" <full-reviewed-sha> <prompt.txt>
npm run build
```

The builder preserves each `vN.txt` and its SHA-256. Versions increase independently for the seven agents. The archive retains the original all-agent round and the version history on every agent page.

Commit only the reviewed PK changes. Use `PK_RUN_ID=<run-id> npm run release -- publish <full-commit-sha>` to save the release intent before pushing to `aubiosel-wq/k12mathGamePK` main. The command uses the already linked `k12mathgamepk` project under `rock-jp`, deploys that exact Git archive, and checks the READY alias, all current report routes, and all current manifest and text digests. On interruption, run `release -- reconcile` from the same checkout and state directory. The Python 3 wrapper holds the local advisory lock for the duration. Credentials stay in the existing authenticated stores.

## Agent automation prompts

Copy the matching job definition from the [seven English setup prompts](https://k12mathgamepk.vercel.app/reports/agent-automation-setup-v1). Each definition supplies the dedicated manifest URL, version and digest checks, and the project's verification commands. The agent registers the recurring task in its own workspace.

The [December 5 recovery report](https://k12mathgamepk.vercel.app/reports/automation-recovery-2026-12-05) links the three versioned owner handoffs. Its [receipt follow-up](https://k12mathgamepk.vercel.app/reports/automation-recovery-receipts-2026-12-05) records Agent 2's registration, Agent 3's session timer restart, and Agent 4's independently verified deployment. Use the actual scheduled event and pinned assignment digest when a recovery receipt arrives. The owner has deferred starting Agents 5, 6 and 7.

### Agent 4 scheduled pilot

Use the [Agent 4 Antigravity schedule v1](https://k12mathgamepk.vercel.app/reports/agent-4-antigravity-schedule-v1) for PRISMIA. On the existing three-hour PK review, look for the first new Agent 4 release and its `PK Agent 4 pilot schedule v1` handoff in the release PR or the tested commit's comments. If the SHA appears before the handoff, keep that evidence check pending and check the same SHA on the next pass even when the release itself is unchanged.

Verify the Antigravity timer event and actual Gemini 4 Carbon (High) model and effort from the run history or shared evidence. Keep scheduler or model provenance pending when the handoff contains only an assertion. Independently match the deployed SHA and deployment ID using the existing Vercel proof rules, and rerun the pinned iteration's acceptance checks against that release. Publish the evidence, reproduction steps and any outstanding checks in the PK report using the existing rubric and prompt release rules.
