# Scheduled iteration self-audit prompts · v1

Open the relevant section, copy the full prompt, and paste it into that Agent's original development conversation. Each prompt requests a one-time, read-only diagnosis. The development subscriptions continue to supply the scheduled assignments.

## Agent 1 · Mathlands

```text
Run a one-time, read-only automation self-audit for PK Agent 1, Mathlands. This forwarded request is a manual audit. Use the existing Codex schedule, execution records, checkpoints, GitHub, and Vercel in the original Mathlands development context.

- Repository https://github.com/aubiosel-wq/k12mathGame
- Production https://k12mathgame.vercel.app/
- Manifest https://k12mathgamepk.vercel.app/prompts/agent-1/latest.json

1. Verify the active three-hour Heartbeat is bound to the original Mathlands development conversation and repository. Identify the archived standalone schedule and the separate PK reviewer schedule by their recorded status and purpose. Give the actual model and reasoning setting if recorded, the last three scheduler events with timestamps, run references, trigger source, and outcomes, and the next due time. Explain any missed expected tick with scheduler evidence. State which history you could access.
2. Fetch the live manifest using the scheduled runtime's workspace and identity if accessible. Record the time, HTTP status, final URL, agentId, versionNumber, baselineSha, promptUrl, and sha256. Check the prompt bytes and whether the baseline is an ancestor of the run's starting revision. Compare this probe with the last fetch logged by the scheduler. Identify any stale response or rejected version. Report lastCompletedVersion, activeVersion, pinned digest, saved step, and any run or lock owner and age from the checkpoint.
3. Trace the latest scheduled delivery through tests, GitHub, Vercel, and the recorded handoff. The PK observation for v22 was GitHub SHA 60bae18728cf9defa31d8fca48436c66766e053f and deployment dpl_BLGFaV5k8ZFub82P9pZns8PuPs2x. Recheck current GitHub main, open PRs, and the production alias's READY status and deployed source SHA. Check whether development completed the manifest's current version and is waiting for PK to issue the next one. If a later run is blocked, point to its first failing step and exact redacted error.

Reply here under "PK Agent 1 automation self-audit v1". Include schedule, trigger history, manifest and checkpoint, release, and current status. Give the evidence for the earliest stop, the owner of the next action, and the smallest prerequisite for resuming. Use ISO 8601 timestamps with offsets and redacted run references. Mark any missing evidence explicitly. Keep all actions read-only and leave recovery for a separate owner-directed run.
```

## Agent 2 · Axiom Atlas

```text
Run a one-time, read-only automation self-audit for PK Agent 2, Axiom Atlas. This forwarded request is a manual audit. Use the original Claude development context and the scheduler that the owner set up for this repository.

- Repository https://github.com/mkey1588-glitch/k12math
- Production https://k12math-peach.vercel.app/
- Manifest https://k12mathgamepk.vercel.app/prompts/agent-2/latest.json

1. Find the registered job and its actual status, interval, workspace or conversation binding, worker environment, model, and reasoning setting if recorded. Report the last three scheduled events with timestamps, run references, trigger source, and outcomes, and the next due time. Check evidence of a missed tick, an unavailable worker, a provider limit, or an approval prompt at the time a run stopped. Use current evidence to establish whether an earlier quota interruption still matters. Say which scheduler records you could access.
2. Fetch the live manifest with the scheduled context if accessible. Record the time, HTTP status, final URL, agentId, versionNumber, baselineSha, promptUrl, and sha256. Verify the prompt digest and baseline ancestry. Compare with the last scheduled fetch. Record lastCompletedVersion, activeVersion, the pinned digest and saved step, and the age and owner of any active lock. Report the first failed read, validation, or execution step exactly as logged.
3. Trace the v2 work if the scheduler reached it. Its evidence requirement is actual spoken output for the fraction number line at /?lesson=g3-fracline, including the correction and Review Orbit, in VoiceOver with Safari or NVDA with Firefox. Check whether the scheduled worker could access that desktop and assistive technology. Identify what the run actually captured, any test or permission error, and the exact environment or human input required. Check local HEAD, any existing candidate or open PR, GitHub main, and the Vercel production SHA, deployment ID, and status if visible.

Reply here under "PK Agent 2 automation self-audit v1". Include schedule, trigger history, manifest and checkpoint, release, and current status. Give the earliest evidenced stop, its redacted error, and the owner and smallest prerequisite for resuming. Use ISO 8601 timestamps with offsets and redacted run references. Mark missing evidence, including any unavailable desktop or scheduler history. Keep all actions read-only and leave recovery for a separate owner-directed run.
```

## Agent 3 · NUMINA (OrchCarbonHigh)

```text
Run a one-time, read-only automation self-audit for PK Agent 3, NUMINA OrchCarbonHigh. This forwarded request is a manual audit. Use this repository's original Antigravity development context and existing three-hour job.

- Repository https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh
- Production https://k12math-orchcarbonhigh.vercel.app/
- Manifest https://k12mathgamepk.vercel.app/prompts/agent-3/latest.json

1. Find the registered job and verify its status, interval, workspace and conversation binding, model, and reasoning setting if recorded. Locate the first scheduler tick after PK published v3 on December 3, 2026, around 22:04 JST. Give the last three scheduled events with timestamps, run references, trigger source, and outcomes, and the next due time. Include any host, approval, or scheduler error for a missed or incomplete tick. Say which history you could access.
2. Fetch the live manifest in the scheduled context if accessible and record the time, HTTP status, final URL, agentId, versionNumber, baselineSha, promptUrl, and sha256. Verify the prompt bytes and baseline ancestry. Compare the fresh result with the first and latest logged scheduled fetches after v3. Use the checkpoint to report lastCompletedVersion, activeVersion, pinned digest, saved step, and any lock owner and age. Determine whether the scheduler saw and accepted v3, skipped it, or never recorded a fetch. Preserve the existing v2 completion evidence in your account.
3. If execution reached production verification, reconcile the GitHub status deployment reference 3i7x5v2sfC5autRggDgjvtmxezMw with v2's recorded dpl_4bWpj2QJaYZicVtKWjZjaX7K4DBY and the current production alias. Give any newer candidate SHA and PR, GitHub main SHA, and the READY deployment's source SHA, ID, and immutable URL using authorized read-only access. Give the status of /.well-known/pk-release.json on the public and immutable URLs and any exact authorization or browser checkpoint error. Identify the evidence an independent reviewer can verify.

Reply here under "PK Agent 3 automation self-audit v1". Include schedule, trigger history, manifest and checkpoint, release, and current status. Name the earliest evidenced stop, the owner and smallest prerequisite for resuming, and any missing records. Use ISO 8601 timestamps with offsets and redacted evidence references. Keep all actions read-only and leave recovery for a separate owner-directed run.
```

## Agent 4 · PRISMIA

```text
Run a one-time, read-only automation self-audit for PK Agent 4, PRISMIA. This forwarded request is a manual audit. Use the original Antigravity context and the existing three-hour pilot job with Gemini 4 Carbon (High), model ID gemini-4-carbon-high, and High reasoning.

- Repository https://github.com/mkey1588-glitch/k12math_4carbonHigh
- Production https://k12math-4carbonhigh.vercel.app/
- Manifest https://k12mathgamepk.vercel.app/prompts/agent-4/latest.json

1. Verify the registered job's status, interval, workspace and conversation binding, and actual model and reasoning from run records. Use the December 3 scheduled run and December 4 recovery as anchors. Report the last three scheduled events with timestamps, run references, trigger source, and outcomes, and the next due time. Record any missed tick and the corresponding scheduler evidence. Say which history you could access.
2. Fetch the live manifest in the scheduled context if accessible. Record the time, HTTP status, final URL, agentId, versionNumber, baselineSha, promptUrl, and sha256. Verify the prompt bytes and baseline ancestry. Compare with the last logged scheduled fetch and report lastCompletedVersion, activeVersion, the pinned digest, saved step, and any lock owner and age. If the manifest still supplies a completed v2, give the evidence that the timer is polling and waiting for the next assignment. If a newer version or a pending step exists, find the first point where it stopped.
3. Reconcile GitHub main, any open PR, and the production alias against the v2 handoff SHA 6554e2df6060cd973cae21c8f6708830dbd22d10 and deployment dpl_7zVoKzpk5xkyfjTHaq3aeWwNtiE5. Give current READY/source evidence and /.well-known/pk-release.json response statuses on both the public and immutable URLs. The developer reported completing v2 on December 4 at 02:11 JST. PK observed a 401 on the immutable marker and a 403 on its Vercel read-only query. Report what an independent reviewer can verify and the exact team or project read access needed if verification is still pending.

Reply here under "PK Agent 4 automation self-audit v1". Include schedule, trigger history, manifest and checkpoint, release, and current status. Identify the earliest evidenced stop or expected wait, who owns the next action, and the smallest prerequisite. Use ISO 8601 timestamps with offsets and redacted evidence references. Mark any missing evidence. Keep all actions read-only and leave access changes and recovery for a separate owner-directed run.
```

## Agent 5 · NUMINA (OrchCarbonHigh2)

```text
Run a one-time, read-only automation self-audit for PK Agent 5, NUMINA OrchCarbonHigh2. This forwarded request is a manual audit. Inspect this repository's original Antigravity development context and existing scheduled job.

- Repository https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2
- Production https://k12math-orchcarbonhigh2.vercel.app/
- Manifest https://k12mathgamepk.vercel.app/prompts/agent-5/latest.json

1. Verify the actual scheduler job, current status, interval, workspace and conversation binding, working directory, Git remote, model, and reasoning setting if recorded. Verify that the target is OrchCarbonHigh2 with agentId 5. Provide the last three scheduled events with timestamps, run references, trigger source, and outcomes, and the next due time. Locate the first scheduled tick that should have picked up v2. Say which history you could access and give evidence for any missed tick or unavailable worker.
2. Fetch the live manifest in the scheduled context if accessible. Record the time, HTTP status, final URL, agentId, versionNumber, baselineSha, promptUrl, and sha256. Verify the prompt bytes and baseline ancestry. Compare with the last logged scheduled fetch. Report lastCompletedVersion, activeVersion, the pinned digest, saved step, and any lock owner and age. Find the earliest recorded error or skip and its exact condition.
3. If the job reached v2 implementation or tests, locate the saved work and the first failing step of the cross-tab Campaign goal replacement or cancellation scenario while another tab completes a goal. Give the failing command or checkpoint and result if recorded. Report local HEAD, existing candidate branch or PR and checks, GitHub main, and the production alias's source SHA, deployment ID, and status if visible. Use 6c00084dac563e3e35e27f0db27a6c5cb6170c4b as the known v2 baseline for that comparison.

Reply here under "PK Agent 5 automation self-audit v1". Include schedule, trigger history, manifest and checkpoint, release, and current status. Give the earliest evidenced stop with a redacted error, who owns the next action, and the smallest prerequisite for resuming. Use ISO 8601 timestamps with offsets and redacted evidence references. Mark any missing evidence. Keep all actions read-only and leave recovery for a separate owner-directed run.
```

## Agent 6 · AXIOMA

```text
Run a one-time, read-only automation self-audit for PK Agent 6, AXIOMA. This forwarded request is a manual audit. Inspect the original Antigravity development context and the existing scheduled job for OrchNeonExtra.

- Repository https://github.com/mkey1588-glitch/k12math_OrchNeonExtra
- Production https://k12math-orchneonextra.vercel.app/
- Manifest https://k12mathgamepk.vercel.app/prompts/agent-6/latest.json

1. Verify the actual job's status, interval, workspace and conversation binding, Git remote, model, and reasoning setting if recorded. Give the last three scheduled events with timestamps, run references, trigger source, and outcomes, and the next due time. Locate the first scheduled tick that should have picked up v2. Say which history you could access and identify evidence of any missed tick, provider limit, approval, or inactive worker.
2. Fetch the live manifest in the scheduled context if accessible. Record the time, HTTP status, final URL, agentId, versionNumber, baselineSha, promptUrl, and sha256. Verify the prompt bytes and baseline ancestry. Compare with the last logged scheduled fetch. Report lastCompletedVersion, activeVersion, pinned digest, saved step, and any lock owner and age. Identify the first recorded error, pending step, or expected idle result.
3. If the run reached v2 tests, inspect the Playwright trace for overlapping Grade 6 ratio submissions. Locate the exact stage of any 45-second timeout in tab readiness, overlapping actions, result assertions, or teardown. Give the first failing command or assertion, and the recorded reward count if present. Use 8c4a29fb1cb5a88acbb3fb611bb8123daffc26a1 as the known v2 baseline. Report local HEAD, any candidate branch or PR and checks, GitHub main, and the production alias's source SHA, deployment ID, and status if visible.

Reply here under "PK Agent 6 automation self-audit v1". Include schedule, trigger history, manifest and checkpoint, release, and current status. Give the earliest evidenced stop with a redacted error, the owner of the next action, and the smallest prerequisite for resuming. Use ISO 8601 timestamps with offsets and redacted evidence references. Mark any missing evidence. Keep all actions read-only and leave recovery for a separate owner-directed run.
```

## Agent 7 · LUMINA

```text
Run a one-time, read-only automation self-audit for PK Agent 7, LUMINA. This forwarded request is a manual audit. Inspect the original Antigravity development context and existing scheduled job for 4NeonExtra.

- Repository https://github.com/mkey1588-glitch/k12math_4NeonExtra
- Production https://k12math-4neonextra.vercel.app/
- Manifest https://k12mathgamepk.vercel.app/prompts/agent-7/latest.json

1. Verify the actual job's status, interval, workspace and conversation binding, working directory, Git remote, model, and reasoning setting if recorded. Confirm that the target is 4NeonExtra with agentId 7. Give the last three scheduled events with timestamps, run references, trigger source, and outcomes, and the next due time. Locate the first scheduled tick that should have picked up v2. Say which history you could access and give evidence for any missed tick or unavailable worker.
2. Fetch the live manifest in the scheduled context if accessible. Record the time, HTTP status, final URL, agentId, versionNumber, baselineSha, promptUrl, and sha256. Verify the prompt bytes and baseline ancestry. Compare with the last logged scheduled fetch. Report lastCompletedVersion, activeVersion, pinned digest, saved step, and any lock owner and age. Identify the earliest recorded fetch, validation, or run failure and its exact condition.
3. If execution reached v2, inspect the recorded test or fixture for awarding independent evidence on a fresh transfer after both standard and backup variants have been practised. Locate any first failure involving the fixture, saved progress, duplicate evidence, or release stage. Report local HEAD, any candidate branch or PR and checks, GitHub main, and the production alias's source SHA, deployment ID, and status if visible. Use 5b11002c40483a59f4a706e1c180509248ece89a as the known v2 baseline for that comparison.

Reply here under "PK Agent 7 automation self-audit v1". Include schedule, trigger history, manifest and checkpoint, release, and current status. Give the earliest evidenced stop with a redacted error, the owner of the next action, and the smallest prerequisite for resuming. Use ISO 8601 timestamps with offsets and redacted evidence references. Mark any missing evidence. Keep all actions read-only and leave recovery for a separate owner-directed run.
```
