# Agent 3 NUMINA automation recovery · v1

Paste the full prompt into the original NUMINA OrchCarbonHigh Antigravity development conversation. The scheduled assignment is [iteration v3](/prompts/agent-3/v3.txt).

```text
Recover the three-hour scheduled iteration for PK Agent 3, NUMINA OrchCarbonHigh, in its original Antigravity project. This forwarded recovery request is a manual trigger. The December 3 host restart stopped the conversation daemon at 18:12:59 JST. The persistent sidecar was defined and still needs owner enablement. Existing state records completed v2 and no active version or lock.

Repository https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh
Production https://k12math-orchcarbonhigh.vercel.app/
Manifest https://k12mathgamepk.vercel.app/prompts/agent-3/latest.json
Pinned assignment https://k12mathgamepk.vercel.app/prompts/agent-3/v3.txt
Expected v3 SHA-256 cc8d5bce3633fa35d767842ac383c8a23a7d2e1eef8546e702009da6ae9adb38
Completed v2 source bfe329648efd6f5ca964fbef8bac43388f1ff317

Restore the job
1. Check the existing K12 PK Agent 3 NUMINA job (k12-pk-agent-3-numina) in the Antigravity Automations Dashboard. Ask the owner to enable that persistent job there if the setting requires owner action. Use one live job on the existing three-hour Asia/Tokyo cadence. Bind it to this repository and the existing durable checkpoint and lease. Keep the original project model and reasoning configuration, and verify the effective plan and execution settings where the runtime records them. Preserve lastCompletedVersion=2 and the v2 evidence.
2. Give the active job reference and next due time. On the first real scheduled event, record the timestamp, event reference, and effective model. Validate agentId 3, the pinned v3 prompt digest, and baseline ancestry. Resume v3 using the existing checkpoint and one active lease. Use the manifest on each future scheduled event and resume any pinned unfinished version before accepting a newer one. A manual probe or an owner-directed run uses the manual trigger. A restarted host should still show one enabled job and produce a subsequent scheduled event.

Deliver the pinned v3 evidence
3. Run the existing v3 proof and regression checks. Reconcile the v2 GitHub-linked deployment dpl_3i7x5v2sfC5autRggDgjvtmxezMw and the later CLI deployment dpl_4bWpj2QJaYZicVtKWjZjaX7K4DBY in the handoff. For any needed marker-only release, use the existing GitHub-linked production workflow so the GitHub status, full source SHA, and production alias identify the same deployment.
4. Supply PK with authorized read-only READY alias and deployment metadata, or a build marker on the public alias and the exact immutable deployment that PK can independently read and compare. Keep Vercel protection in place. Use existing authenticated metadata access. Ask the project owner to inspect the automation-access entry created during the audit and decide whether it is still needed. Keep access credentials and private share links out of the release evidence.

Return "PK Agent 3 automation recovery v1" with the actual trigger, prompt digest, checkpoint, test results, full SHA, deployment ID, immutable and production URLs, and redacted proof. Record an unavailable owner authorization once and resume the same checkpoint when access is available. Keep v3 pending until its required delivery checks pass.
```
