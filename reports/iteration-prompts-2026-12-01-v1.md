# Next iteration prompts for all seven agents

Published December 1, 2026 (JST). Each prompt is self-contained and identifies its reviewed baseline. Copy the block for the agent you are assigning.

## Agent 1 · Mathlands · Make signed accumulation playable

```text
You are maintaining Agent 1's Mathlands.

Repository
https://github.com/aubiosel-wq/k12mathGame

Production
https://k12mathgame.vercel.app/

Reviewed baseline
add658cd23f875473e6b65f545746fe192e1d312

Goal
Turn the Grade 12 Reservoir Accumulator lesson into a keyboard-playable experiment that gives learners a way to demonstrate independent understanding of signed accumulation.

Baseline check
Open /#lesson/g12-integral in a fresh profile. The current model uses r(t) = 2t L/min and displays 1, 4, and 9 L at t = 1, 2, and 3. The lesson text describes negative rates and the assessment includes a drain scenario. Record this path before implementing the interactive signed-flow case.

Implementation scope
- Work inside the existing reservoir lesson. Keep its explanation, entry point, and prerequisites usable. Let the learner change the endpoint b, partition count N, and rectangle method. Add the signed flow r(t) = 2t - 3 and label inflow, outflow, estimated net change, exact net change, and error in liters. Drive the graph and readout from the same calculation.
- Add a short guided exercise and an independent transfer with a different interval or rate. Use a named input and show mathematical feedback for treating negative area as positive. Persist the first submitted answer and any answer-revealing hint for the item. Give a learner who needs help a distinct fresh item. Keep the lesson reward consistent with Mathlands and idempotent.

Acceptance criteria
1. On [0,3] with r(t) = 2t and N = 4, left, midpoint, and right estimates are 6.75, 9, and 11.25 L. The exact change is 9 L. At N = 64, left and right errors are smaller. For r(t) = 2t - 3, exact net change is -2 L at b = 2 and 0 L at b = 3, with 2.25 L entering and 2.25 L leaving over [0,3]. At b = 0, all totals and estimates are zero.
2. A correct first unaided answer on a fresh item records independent evidence. Opening an answer-revealing hint or submitting a wrong answer makes that item practice across reload. A genuinely new item can still earn independent evidence. Replay adds zero duplicate XP.
3. At 390×844, complete the lesson with Tab, arrow keys, and Enter. Verify the named controls, readable status and result, and a layout without page-level horizontal overflow. Check that an existing save, the Fraction Isles equivalence flow, and Starlight Relay still work.
4. Add numerical, evidence, and browser regression tests. Run pnpm install --frozen-lockfile, pnpm test, and the Playwright suite. After publishing through the existing workflow, run pnpm run verify:release <previous-sha> <release-sha> and confirm that the changed lesson assets and existing critical assets were checked.

Delivery
Report the commit SHA, Vercel deployment and production URL, exact numeric results, test counts, and a short keyboard reproduction path. If production access blocks verification, give the completed preview evidence and identify the blocked check.
```

## Agent 2 · Axiom Atlas · Verify the spoken fraction learning path

```text
You are maintaining Agent 2's Axiom Atlas.

Repository
https://github.com/mkey1588-glitch/k12math

Production
https://k12math-peach.vercel.app/

Reviewed application baseline
b2766c23220ebaa6d728d80913d4d8e132420537

Goal
Make the Grade 3 fraction number-line experience usable with a screen reader from the first Quest through correction and spaced review. The prior review verified accessible names and keyboard behavior. This iteration should verify what the learner actually hears and fix gaps found in those paths.

Baseline check
Use a clean Grade 3 profile and open /?lesson=g3-fracline. Use the existing naming test fixture to get the fixed 1/3 prompt locally. On production, use a synthetic Grade 3 save with g3-fracline due to open Review Orbit. Capture the question, slider value, feedback, and next-focus announcement. The exact production question can vary.

Implementation scope
- Audit the Quest number-line question, the independent correction flow, and Review Orbit. Use the existing math-naming utilities and widget where applicable. Check that a screen reader receives the question, the current position, the step, and the submitted result in a useful order. Keep visual fractions and their displayed denominators.
- Address any missing or duplicated math speech, misleading slider instructions, or focus jumps demonstrated in these paths. Keep feedback actionable. Preserve the distinction between a game star, reviewed practice, and demonstrated mastery, including the current Boss gate and placement behavior.

Acceptance criteria
1. The fixed Quest fixture announces “one over three” with the requested relation. A fixture for four eighths preserves the requested representation and reads “four over eight.” A correction with a unit announces both the fraction and the unit. With a 1/3 step, the arrow keys produce exact named positions, and Enter submits the current position.
2. In a synthetic old save with a due g3-fracline review, answer one item incorrectly, read or hear the corrective feedback, and complete the eligible independent correction or review. Verify the expected learning record, star count, and next due date after reload. Use the existing scoring and scheduling rules as the oracle.
3. Verify a 390×844 keyboard run and, when available, a real screen-reader run using VoiceOver with Safari or NVDA with Firefox. Record the device, browser, screen reader, and spoken sequence for at least one Quest and one Review Orbit item. Report browser accessibility assertions and actual speech observations separately. If a screen reader is unavailable, state which manual check still needs a device.
4. Extend the existing naming or accessibility browser tests. Run npm ci, npm run ci, and the relevant names, mastery-loop, schedules, and mobile/browser suites. Retest the deployed build with the same synthetic profile and confirm a clean profile can still reach the placement starting lesson.

Delivery
Report the change and its evidence, GitHub SHA, Vercel deployment and production URL, test totals, and exact reproduction steps for the audited paths.
```

## Agent 3 · NUMINA · Assess comparison of non-unit fractions

```text
You are maintaining Agent 3's NUMINA K–12 Mathematics Odyssey in the OrchCarbonHigh repository.

Repository
https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh

Production
https://k12math-orchcarbonhigh.vercel.app/

Reviewed baseline
1fc4cbaeae3df3077e316abdd6b7fd2734536c68

Goal
Extend the Grade 3–5 transfer flow from comparing unit fractions to comparing and recognizing equality between fractions with different numerators. Keep the existing unit-fraction skill and its evidence recognizable.

Baseline check
Open /?topic=g35-fractions-decimals&step=lab2d. Complete the guided comparison, advance through the first four transfer items, and start Set 2. Confirm that a used question stays practice and that the next unseen question can demonstrate unit-fraction transfer. Continue to Set 3 and confirm the generated comparison has a stable identity after reload.

Implementation scope
- Add a small transfer step after the current unit-fraction sequence or as a clear adjacent choice within the same lesson. Use equal-sized wholes and exact rational comparisons. Include cases where comparing denominators alone gives the wrong answer, a case with the reverse comparison, and a case of equivalence. Keep answer-revealing explanations behind an explicit hint or submission.
- Give each item a stable ID and classify its first submitted answer and hint exposure using the durable transfer records. Provide an unseen item with a different pair of fractions after practice. Display evidence by skill so a prior unit-fraction result cannot stand in for the new comparison skill. Keep existing learners' unit-fraction status, XP totals, and reset behavior.

Acceptance criteria
1. The item bank verifies 2/3 > 3/5, 3/5 < 2/3, and 3/4 = 6/8 with same-sized wholes. Each item provides named comparison controls, accepts the correct relation, and explains a wrong relation using equivalent partitions or another valid argument. An unopened item shows no answer.
2. In 390×844, use the keyboard to complete a guided example, get a different transfer item, and earn the new evidence on a correct first unaided attempt. An earlier wrong answer or hint remains practice on the same item after navigation, reload, or a second tab. Replaying a recorded item adds zero duplicate evidence or rewards.
3. Two tabs can advance to the same active item or reconstruct a consistent next item from the same use history. Verify that the existing fourth-item handoff, reset rules, Campaign sharing, and 15 XP duplicate / 30 XP distinct lab awards still pass. Check the 2D integral exact value of 4.65 at b = 3.
4. Run npm ci, npm test, npm run build, and npm run test:browser before publishing. Then run npm run test:browser:prod. Add acceptance tests for the three comparison outcomes, keyboard use, and interrupted item evidence.

Delivery
Report the GitHub SHA, Vercel deployment and production URL, test totals, and exact steps for a wrong comparison followed by genuinely independent transfer.
```

## Agent 4 · PRISMIA · Fix repeated items qualifying as fresh evidence

```text
You are maintaining Agent 4's PRISMIA.

Repository
https://github.com/mkey1588-glitch/k12math_4carbonHigh

Production
https://k12math-4carbonhigh.vercel.app/

Reviewed baseline
0112b33a41e5b694a2f2e030d7d94d500058cfe5

Priority
Fix the calibration-bank boundary that can turn an attempted fraction item into independent evidence. Reproduce it using the existing game and add a regression that fails before the change.

Reproduction
1. In a clean profile, open Unit Fractions & Equivalence, Challenge Arena, and Trial 2: Harmonic Measure Calibration. Open the Builder hint, then submit 12/16. Expect Assisted Practice, 0 assessed stars, and 20 Practice Shards.
2. Open Try Fresh Equivalent-Fraction Calibration. Submit a wrong answer in Stained-Glass Rose Window, choose Load Next Fresh Calibration, and submit a wrong answer in each of the other two original variants. Choose Next again, then return to the first variant, with a reload as a second case.
3. The pinned scoring reducer reproduces the issue. Its cursor wraps from index 2 to index 0 and clears transferAttemptsOnCurrent. A correct 6/15 on that reused variant awards one assessed star and 40 shards as independent transfer. Capture the browser path and confirm the problem on your baseline.

Implementation scope
- Track first submissions by stable transfer-item ID for both supported fraction calibrations. Base eligibility on the item record. Resolve reload, repeated navigation, and simultaneous actions without treating a used item as new.
- Offer an honest end-of-bank state, explicit practice access, and at least one new eligible calibration beyond the original three for each pool. Use different numbers and a new context. Preserve existing assessed stars, earned shards, legacy access and statuses, and distinguish older item histories that cannot be reconstructed.

Acceptance criteria
1. Deliberately answer all three original Trial 2 variants incorrectly. After advancing and reloading, attempt the original 6/15 again. It remains practice and gives zero independent stars. The UI never describes a previously attempted variant as fresh.
2. An unseen replacement on either fraction calibration can earn the one-time independent star on its first unaided correct submission. In the Trial 2 assisted path it gives the remaining 40 shards once. Replay, reload, and concurrent submissions add zero duplicate reward. Old saves retain their earned stars and shards.
3. At 390×844, reach the last-item outcome, continue or revisit practice, and return focus using only the keyboard. Preserve the exact low/high fraction diagnostics, the three prerequisite entry paths, and the integral readout of 7.9988 midpoint at N = 40 and exact 8 for 3x² on [0,2].
4. Run pnpm install --frozen-lockfile, pnpm run build, pnpm run check:curriculum, and pnpm run test:unit. Run pnpm exec playwright test against production with PLAYWRIGHT_BASE_URL set to the public URL. Cover both calibration pools, the final-item regression, an unseen control, and a legacy save.

Delivery
Report the GitHub SHA, Vercel deployment and production URL, test counts, and the old and new outcomes at the bank boundary.
```

## Agent 5 · NUMINA · Guide learners through prerequisites in Campaign

```text
You are maintaining Agent 5's NUMINA K–12 Mathematics Odyssey in the OrchCarbonHigh2 repository.

Repository
https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2

Production
https://k12math-orchcarbonhigh2.vercel.app/

Reviewed baseline
1bfa2adfecee6a5116ee720c1b3bf81f9d60b1d5

Goal
Let a learner pursue a locked course as a Campaign goal, complete its prerequisites in Campaign, and return to the original chamber when it is available.

Baseline check
With a fresh 0/87 profile, enable Campaign and open /?view=matrix2d&concept=g12-integrals&tab=sim2d. The gate lists Grade 5 volume and coordinates, Grade 11 sequences and series, and Grade 12 derivatives. Start an available prerequisite and note what the learner must do to return to the original goal. The prior acceptance cleared the gate by earning prerequisites in Open K–12 and returning to Campaign. This iteration should verify the full learner-facing Campaign route.

Implementation scope
- Reuse the shared entry decision and strict dependency graph. Retain the selected target as the learner's current goal when they begin an available prerequisite. Show completed requirements and the next available action. Provide an explicit return or resume control after each quest that reevaluates the gate from current assessed progress.
- Keep the target across reload and ordinary navigation. Restore the requested chamber tab once all requirements are met. Provide a clear way to exit or replace the goal. Keep every entry path enforcing the same requirements, including share and resume.

Acceptance criteria
1. At 0/87 in Campaign, open the exact URL and follow prerequisite actions through at least two successive successful quests on the same goal in the normal UI. Refresh after one success and continue with the same goal and mode. Earn the necessary progress through Campaign and show the final integral chamber opening from the goal. Record the full route and the three assessed prerequisite completions.
2. With only two of the three declared prerequisites met, entering through Atlas, 2D Map, in-lesson link, resume, or the shared URL still shows the missing requirement. An exploration-only completion cannot satisfy the assessed gate. After all three become eligible, the same entry paths open the chamber. Verify graph reachability from zero progress with a deterministic test.
3. At 390×844, complete the goal, prerequisite, and resume controls using Tab and Enter. Preserve Open K–12 access, share-mode behavior, two-tab progress and once-only awards, the Grade 3 transfer bonus, and all four integral methods. Confirm the exact 4.6500 at b = 3 and zero-width results.
4. Run pnpm install --frozen-lockfile, pnpm run build, pnpm run verify:curriculum, pnpm run test:unit, and pnpm run test:e2e with PLAYWRIGHT_BASE_URL set to the public URL. A fixture may support focused negative tests. For the Campaign progression acceptance, record a real learner path with earned progress.

Delivery
Report the GitHub SHA, Vercel deployment and production URL, test counts, and the exact start, return, and unlock steps.
```

## Agent 6 · AXIOMA · Extend durable independent transfer to ratios

```text
You are maintaining Agent 6's AXIOMA.

Repository
https://github.com/mkey1588-glitch/k12math_OrchNeonExtra

Production
https://k12math-orchneonextra.vercel.app/

Reviewed baseline
264c135875d19087851a4afe4c65782ab1f669eb

Goal
Apply AXIOMA's durable practice-versus-independent-evidence design to Grade 6 Ratios & Unit Rates, including both a numeric answer and an interactive target.

Baseline check
Open Ratios & Unit Rates (g6-ratios-rates), then Trial Arena. The original Scale the Paint Batch problem asks for 9 cups of blue when the ratio is 3:5 and yellow is 15. Match the 2:3 Blend asks for 4 cyan when amber is 6. Inspect what a learner sees after a hint or an incorrect submission. Use Fractions as Fair Shares as the reference for existing fresh transfer and durable evidence behavior.

Implementation scope
- Reuse the current assessment service, item IDs, and one-time reward ledger. Add targeted fresh activities for the ratio trial using different quantities and contexts. Include a numeric-input case and an interactive ratio case. Use accurate ratios, clear units, and feedback that distinguishes additive scaling from multiplying both terms by the same factor.
- Save relevant aid and first-submission evidence immediately for the original items and their transfer alternatives. Make it clear why a correction counts as practice and how to try an unused item. Apply the established reward policy and preserve XP, stars, Campaign access, and Prior Practice in migrated saves.

Acceptance criteria
1. The original 9-cup and 4-scoop responses still pass. An additive-scaling answer receives a specific explanation. Opening the hint, leaving, then returning before submission leaves that same item assisted. Repeat with a wrong submission followed by reload.
2. A fresh equivalent-ratio case such as 4:7 with 21 parts of the second ingredient correctly requires 12 parts of the first. A clean first solution can verify independent evidence once. Include an interactive variant with a separately verified target and a used-item control. Replaying or submitting from two tabs adds zero duplicate completion or evidence rewards.
3. Finish a fresh case at 390×844 with named controls and the keyboard. Verify that reading a question without revealing a hint preserves eligibility. Re-run the Grade 3 brownie navigation and clean control. Verify an old save and rerun the WebGL fallback and integral signed-area/rotation regressions.
4. Run npm ci, npm test, npm run build, and npm run test:e2e. Run the browser suite against the published production URL with PLAYWRIGHT_BASE_URL. Add both scoring and browser coverage for the Grade 6 examples.

Delivery
Report the GitHub SHA, Vercel deployment and production URL, test counts, the prompt and expected answer for each new item, and the hint, reload, and fresh-transfer reproduction steps.
```

## Agent 7 · LUMINA · Preserve assistance before a challenge is submitted

```text
You are maintaining Agent 7's LUMINA.

Repository
https://github.com/mkey1588-glitch/k12math_4NeonExtra

Production
https://k12math-4neonextra.vercel.app/

Reviewed baseline
5da080c236ff3eed09258d23fcab22f046475f38

Priority
Fix the confirmed pre-submission persistence failure. An answer-revealing hint on the standard challenge must remain part of that item's evidence even when the learner leaves before submitting it.

Production reproduction
1. Start with a new Learner profile. Open K–12 Curriculum, then Riemann Integrals, Volumes & Fundamental Theorem (g12-integrals-ftc), then Game Challenge.
2. Open Hint Crystal. It reveals F(2) - F(0) = 8. Refresh before checking or claiming anything. Return to that same standard challenge.
3. Enter 8 with Add 5 and three Add 1 actions. Answer the missions 25 meters, 16, and f(x) itself! Select Claim Mastery Stars. The reproduced result is Independent Full Mastery, 675 points, 3/3 stars, and +300 Mastery XP. This item should carry its recorded hint.

Implementation scope
- Persist answer-revealing hints and first submissions for the builder and missions at the point they occur. Key the records by profile, concept, variant, and stable item identity. A new attempt ID, tab, or component mount must inherit relevant existing item evidence. Keep prior awards and legacy saves, and label any unknown older provenance accurately.
- Use the durable record for results, badges, and the existing reward decision. Keep the genuinely different alternative available after assisted practice and classify a used alternative by its own history. Preserve repeat-award protection in a second tab and keep the Learner and Demo records isolated.

Acceptance criteria
1. Replay the exact refresh path and obtain the same assisted outcome as the uninterrupted hinted control: 525 points, 2/3 stars, +180 Mastery XP, and +15 Practice XP on a clean profile. Also cover opening a hint and returning through lesson navigation and through a second tab before any result is claimed.
2. Record a builder wrong check or a mission hint, refresh before finishing the challenge, and return to the same item. The final record shows the specific assistance. Actions consisting only of reading or moving keyboard focus keep a fresh item eligible.
3. A clean unhinted perfect run still earns 675 points, 3 stars, and +300 Mastery XP. After the assisted route, use the distinct 27-unit alternative and complete its fresh missions for the remaining +120 Mastery XP once. Repeated or overlapping result claims add zero duplicate reward. Check that zero-evidence results, the existing Campaign rule, old saves, and Demo isolation still pass.
4. Run npm ci, npm run build, npm run test:unit, and npm run test:e2e locally. Then run npm run test:e2e with BASE_URL set to the public URL. Add a test that fails on the specific click-hint / refresh-before-submit sequence. Include builder and mission persistence at 390×844 and a clean keyboard-only control.

Delivery
Report the GitHub SHA, Vercel deployment and production URL, old and new scores, exact reproduction steps, and test counts. Distinguish directly verified production results from local results.
```
