# Thought Notes Android release recovery plan

Prepared 1 January 2027 for GPT Luna 6 · Phase 11 · Slice 1 · Execution in progress, release on hold

## Instructions for the lead agent

When asked to implement, act as integrator. Dispatch the assignments below to multiple sub-agents in parallel, with one writer per file. Own the final diff, shared integration, evidence and release decision. Work through verification and candidate preparation. Keep Play submission separate from this plan. Never mark a blocked check passed.

Start in ContextEngine. Read AGENTS.md, project-architecture.md, plan.md, implementation/status.json, the matching entry in implementation/phases.json, implementation/README.md, implementation/index.md and each relevant info.md. Use app-behaviour.md for expected behavior. Check the current phase and slice before editing. Reconcile newer fixes against this plan and retain evidence for issues already closed. Consult Graphify first, compare HEAD and local changes with graph freshness, then inspect actual callers, native entry points, fixtures and tests. Kotlin and Gradle graph coverage is incomplete.

The audit reviewed a dirty tree based on 7cefd5f8. The old signed 1.0.12 (13) artifacts had fingerprint 9a34ba… and the reviewed source f07a0c…. Preflight passed 13/14 groups. Root typecheck included generated iOS dependencies. Filtered typecheck was clean. Lint had 26 warnings. Earlier 561 passing tests and an earlier 14/14 preflight apply to older states. The findings below came from source review. Device observations about queue progress, recognition and Stop remain inconclusive.

## Wave 0 — establish the baseline and contracts

1. Record branch, HEAD, tracked and untracked paths, staged edits, local diff and artifact fingerprints privately. Protect existing work, including native LiteRT, shared UI, audio and tests. Do not stash, reset, clean, overwrite or commit unrelated changes. Prefer one shared workspace with disjoint writers. If using isolated worktrees, reproduce the same reviewed source including relevant pending changes in each and verify parity before dispatch. Never copy credentials, user recordings or build caches into source control.
2. Record the initial results of the commands under Verification. Run failing suites independently if typecheck stops the combined script. Identify existing failures. Use an isolated test package or dedicated test device. Preserve the Play install and user data. Capture a baseline for two successive recordings, Waiting edits across restart, widget Stop and model readiness transitions when hardware is available.
3. Trace app and widget start → stop → retained file → Inbox → transcription → Waiting → organization → topic or explicit fallback. Trace share receipt → persistence → acknowledgement. Agree how existing stable IDs, revisions, active recording paths and stop results travel across these boundaries. Use existing APIs where sufficient. Record decisions in the task handoff before consumers edit.
4. Keep existing behavior intact. Every non-empty capture survives processing failure. Recording requires explicit action. Respect disabled capture settings, model choices and resource limits. Preserve local processing, retained-audio playback, clarification, manual import review, search, reminder opt-in, accessible Home status and iOS behavior. Keep deferred features gated. Never clear a queue, reset user storage or weaken a check to obtain a pass.

## Dispatch and merge order

With three worker slots, run A, B and C together. Start D, E and F as slots free up, respecting the prerequisites below. With fewer slots, queue assignments in the same order. All tasks belong to the same tracker slice. The lead can prepare shared tests and the release inventory during worker runs.

| Owner | Exclusive write scope, including adjacent unit tests | Handoff |
|---|---|---|
| A — audio | src/modules/AudioEngine, shared audio recovery helpers | Context lifetime, per-path recovery guard and retained-file behavior to lead and B |
| B — Android capture | Android main manifest, MainActivity, EventEmitter, capture services, widget actions, related native tests | Trusted entry paths, recording ownership, stop results and bridge compatibility to lead and A |
| C — storage | src/modules/ContextManager, src/modules/AutomaticReminders, their tests | Stable update, move, revision and backup constraints to lead, D and E |
| D — queue | ProcessingQueueManager, runBackgroundSynthesisTask and their tests | Queue edit and recovery contracts to lead after A/B/C agree interfaces |
| E — import | ImportScreen, useIncomingSharedContent, IncomingShareOutbox and their tests | Share ordering, retries and validation to lead after C sets limits. Route activity changes through B |
| F — build and listing | tsconfig.json, relevant release checks and listing drafts only | Independent of product fixes. Report configuration and store differences to lead |
| Lead — integration | src/core/store.ts, AppShell.tsx, shared bridge declarations, selectors, shared tests, e2e, tracker, docs, graph updates and signed artifacts | Integrate C before D/E, B before A recovery wiring, then connect shared callers. Review F separately |

Each worker receives this instruction. “You share this codebase. Preserve other edits. Check every caller before changing a contract. Write only within your assignment. Request ownership transfer for any other file. Reproduce first, fix the smallest demonstrated defect, add a focused regression, and report changed files, evidence, unresolved risks and exact integration steps. Do not publish, change release scope, or update shared trackers.”

Keep the build, attached device and evidence directory under one operator. Workers may run independent focused checks. Serialize Gradle, device sessions, generated outputs and full regression runs. Review each diff against its starting state. If a contract changes, pause dependent writers, tell all consumers, then rerun affected checks. Use separate reversible commits per coherent fix when committing is authorized.

## Execution update — 2027-01-01

- Reconciled the existing implementation against the findings below. Closed or fixed source-level items have focused regression coverage; current status and limits are in the completion record. No unrelated changes were reset or overwritten.
- Built signed Android `com.meharaj.contextengine` **1.0.13 / code 14** APK+AAB. Fingerprint `29d61d944d3a0b1e1dc29056406d1ca11c613e6d51ea63cae9588244067ad96e`; APK SHA-256 `3993bff70c71bb203144044c7dd664e7898f59d28567b4dc6932a69c71ccccbe`; AAB SHA-256 `ebf6f7e5d55896f5701642201c07381565525db123c765861d5ff53a93540d4b`. Android preflight **14/14**, release-gate self-check and `git diff --check` pass.
- Shared regression: TypeScript passed; Jest **53 suites / 595 tests** pass with `--forceExit`. The unforced Jest run prints the same passing summary but does not exit, and `--detectOpenHandles` produced no actionable handle report. Track this as a validation-runner issue, not a proven app failure.
- iOS Simulator E2E passes **7/7 applicable journeys** on iPhone 16 Pro / iOS 18.6; seven Android-only cases are skipped. A first attempt without Metro showed the expected React Native red screen and was discarded; the valid rerun started Metro and passed. Android current-source E2E evidence from the preceding run covers the speech sample, typed capture, process-death recovery, real Gemma topic filing, and durable Inbox fallback; share-to-Inbox passed 1/1 in isolation after a Detox attach failure.
- Graphify `src`, `scripts`, and `android` AST indexes were refreshed. The parser only partially extracts `android/app/build.gradle`; community labels fell back to placeholders after Gemini quota exhaustion. Generated graph outputs remain excluded from release provenance.
- Harness² r10 audited Android capture, lifecycle, transcription, Inbox recovery, delayed model synthesis and Waiting behavior against `app-behaviour.md`. Aggregate report: `/Users/meharaj/.local/share/google-research-harness2-runs/contextengine-android-behaviour-20270101-r10/local-52517079/results/cx/local-52517079-cx-agg1/android/capture-recovery/agg1/workspace/behavior-gap-report.md`. Configured report check and judge scored **1/1**; this is structural completeness only, not semantic or app-quality validation. No current-source mismatch was confirmed. Physical Android behavior remains inconclusive because code 14 was not installed on a phone.
- Manual review corrected three r10 test-coverage undercounts: empty speech/no queue is covered by `AudioStore.test.ts` and retained-empty retry by `store.test.ts`; the Waiting resource reason is asserted by `QueueScreen.test.tsx`; startup silent requeue and successful model-install requeue are asserted in `store.test.ts`. These are source/test evidence only. Whisper on real speech, native Stop/lifecycle behavior and real Gemma inference still need current-candidate device evidence.
- Release recheck: `adb devices -l` is empty, CoreDevice lists the iPhone 14 as unavailable, and no simulator is booted. Codesigning inventory contains one Apple Development identity and no Apple Distribution identity. No current-device run or store submission occurred.
- No Android ADB phone or paired iPhone is available now. The code 14 candidate has not been installed on physical hardware. Combined release preflight is **19/20**, with only the missing Apple Distribution identity failing. Play production is code 12 and its unsubmitted draft is code 13; the corrected en-US listing draft is saved but the public listing remains stale. Play also reports incomplete trader status; Data Safety needs owner review. Do not submit or publish until these store and device gates are resolved.

## Wave 1 — implementation tickets

### A1 — repeated recording and speech accuracy · high

- Inspect AudioEngineImpl.startRecording, stopRecording around lines 654–713, ensureWhisperContext and the retained-file transcription path. Check store.startCapture around line 2086. Reproduce a stale ready flag with a released context after clip one. Check whether existing retry paths already recover clip two.
- Make actual context availability authoritative at transcription time. Reuse existing initialization and serialization. Avoid double initialization, releasing a context still in use, and keeping Whisper resident unnecessarily alongside Gemma. Persist the WAV before inference. On failure retain one replayable entry and an actionable retry reason.
- Verify three consecutive distinct phrases in one session and again after restart, rapid stop/start, silence, denied permission, model initialization failure and later retry. Check clip-to-transcript identity, duration, time to first result, memory pressure and that the previous clip is never reused. Compare real speech against known phrases before changing model settings.

### B1 — recording intent privacy · high

- Review exported components, merged release manifest, MainActivity.onCreate/onNewIntent and handleQuickRecord around line 75. Inventory all legitimate quick-record senders including shortcuts, pending intents and debug integrations. Keep launcher and normal text sharing functional.
- Remove the public recording command if unused. Otherwise route trusted actions through a private component or require explicit in-app confirmation for external requests. Intent strings, extras and caller-supplied package names cannot establish trust. Preserve valid widget recording without opening the app.
- Cover cold and warm launches, repeated delivery, permission already granted, denied permission, Push to Record disabled and genuine widget actions. An untrusted request must produce no microphone use, recording notification or queued recording event. Confirm debug-only features stay out of release.

### B2 and A2 — active recording recovery and competing starts · high risk to verify

- Coordinate ActiveRecordingService, WidgetVoiceCaptureService, EventEmitter, AudioEngineImpl.recoverInterruptedRecordings, recordingRecovery.ts and runBackgroundSynthesisTask around line 69. Force recovery while the native writer holds only a 44-byte header and again after PCM arrives. Try app → widget and widget → app starts. Confirm current guards before adding new ones.
- Establish one authoritative native owner per active session. Guard file selection and destructive recovery against active writers, including startup and finalization. A snapshot checked only at worker launch can race a new recording. Keep unrelated completed files recoverable. Recover abandoned descriptors after process death without relying on a permanent busy flag. Acknowledge only after durable handoff.
- Verify no deleted live WAV, partial note, duplicate, concurrent recorder or wrong-session Stop. Exercise interruption before header completion, mid-recording and after close before acknowledgement. Confirm real process death permits eventual recovery and valid audio remains playable.

### B3 — notification Stop and false success · high

- Trace WidgetVoiceCaptureService.finalizeCapture around lines 201–232, pending stop promises in EventEmitter and store.stopCapture around line 2173. Distinguish successful finalization, durable Inbox save, no audio, write failure, interrupted handoff and already stopped. Reuse the existing note ID to correlate completion. Do not infer failure solely from zero newly recovered files when another worker already saved the note.
- Resolve or reject each pending request once. Clear timers and foreground notifications on terminal paths. Show “saved” only for a confirmed save. Preserve recoverable audio on errors. Verify zero PCM, simulated disk failure, double Stop, late callbacks, notification Stop with screen locked and app in background, and immediate restart. Repeat the intermittent path ten times and report successes out of attempts.

### C1 and D1 — durable Waiting edits · high

- Hold processing, save a changed Waiting note, terminate and relaunch. Trace AppShell.handleSaveEditor, ProcessingQueueManager.updateQueuedThought around line 325 and startup requeue. Reuse ContextManager.updateThoughtAndResolveSection when appropriate. Confirm current section and stable ID under serialized storage access.
- Persist edited text before reporting success. Keep the original note ID, capture time, source metadata and audio. Update the queue and visible state from persisted data. Prevent older in-flight inference from overwriting the edit or recreating deleted content. Check the current revision at commit, including background completion. If the note moved, reconcile its actual location. On write failure preserve the draft and expose retry.
- Verify restart between disk and queue updates, concurrent filing, edit twice, cancel, deleted note, identical text with distinct IDs, failed write and retry. Exactly one latest version must survive restart and reach the intended topic.

### C2 — original capture dates and reminders · medium

Inspect ContextManager.commitSynthesisResult around line 397 and AutomaticReminders eligibility. Preserve the original createdAt during filing, movement and retry. Keep updatedAt separate. Do not fabricate a new capture time for legacy notes to make them eligible. Test an errand captured before opt-in, one after, repeated moves, disabled reminders, already scheduled reminders and restore. Old items must stay ineligible and eligible new items must schedule at most once.

### C3 and E1 — backup compatibility · medium

Compare all save paths with parse/restore constraints, including 120-character topic names, 100,000-character note and metadata fields, archive size, topic and note counts. Check Unicode size accounting. Round-trip a pre-existing library containing an over-limit topic and long note before choosing a remedy.

Use consistent bounded validation. Give editable fields actionable feedback without dropping a draft. Preserve long existing content and automatic captures. Provide a lossless, bounded export/restore path for accepted legacy entries, using compatible limits where safe. If splitting archives is necessary, document ordering and retry behavior before implementation. Never silently truncate, skip entries, erase originals or remove malformed-input defenses. Test boundary minus one, exact and plus one, Unicode, repeated restore, cancellation, interrupted writes, maliciously oversized inputs and older backups. Compare restored IDs, text, dates and supported metadata. Restore must remain additive and must not trigger synthesis.

### E2 — incoming Android shares · medium

Trace MainActivity, IncomingShareOutbox, useIncomingSharedContent, ImportScreen around line 156 and store.autoFileSharedContent around line 1586. Follow app-behaviour.md section on shared Android text. Persist each valid share by stable receipt ID before acknowledgement, even with Gemma missing, disabled, downloading or failing. Schedule work only when allowed. Keep manual pasted import under review and approval.

Exercise two rapid shares, identical text from two independent shares, cold launch, write failure, crash between save and acknowledgement, redelivery, invalid input and model recovery. Verify no duplicates from retries, no permanent blockage behind a saved item, and no dropped unsaved receipt. Confirm the existing shared-text scenario in e2e/starter.test.js against actual release capabilities.

### D2 and lead — queue progress and delayed Gemma · high verification priority

Instrument only if existing diagnostics cannot distinguish held, processing, filed, needs clarification, retryable failure and durable fallback. Use synthetic IDs and elapsed times. Avoid logging note text or audio. Track each item across startup, foreground, model-ready events and worker completion. Queue count fluctuations or CPU usage alone cannot establish a stall.

Start with Whisper ready and Gemma still downloading. Capture voice, typed, widget and shared notes. Interrupt and resume download, background the app, then restore resources and finish setup. Verify the correct wake-up path, no duplicate submissions, no retry spin and no stranded eligible item after foreground reconciliation. Respect explicit model disablement and OS deferral. If a stall reproduces, fix the missing readiness transition or queue handoff at its owner. Keep per-note fallback reasons visible and distinguish successful real topic filing from raw Inbox survival.

### F1 and F2 — validation tooling and store accuracy

Reproduce root typecheck including ios/build/SourcePackages. Narrowly exclude generated output if confirmed, preserving existing exclusions and all first-party inputs. Verify the input list and run the normal command. Investigate new lint warnings separately from the previous 26. Keep fingerprint, signing, permissions and native alignment checks intact.

Compare the public listing, available Play Console drafts, screenshots, privacy disclosures and release build. Check Meeting mode, Meeting widget and audio retention settings explicitly. If unsupported, draft corrected copy aligned with the actual Record/Write widget and retention behavior. Do not expand product scope to match outdated copy. Confirm the highest uploaded code across tracks, package and signing identity before choosing a version. Treat 1.0.12 (13) as provisional. Record inaccessible Console evidence as blocked.

## Verification and release sequence

### Wave 2 — integrate and review

1. Integrate storage and native contracts first, then audio, queue and import consumers. Finish shared store, UI and bridge wiring. Verify all mocks, platform guards, fixtures and native registrations. Have a worker who did not author each high-risk fix review its diff for data loss, concurrency and permission regressions.
2. Repeat focused tests on the integrated tree. Run the following from ContextEngine, recording exit status and actionable failures independently. The regression script already includes typecheck and Jest. If it stops early, run the remaining command separately.

```sh
git diff --check
npm run validate:current-phase
npm run validate:regression
npm run lint
npm run test:e2e:build:android
npm run test:e2e:android
```

3. Run the project's Android native instrumented suites for widget voice, quick text, capture preferences, worker handoff, model downloads and reminders on an isolated target. Confirm the selected Gradle variant and runner before executing. Detox android.emu.debug covers emulator behavior only. For shared changes run iOS build and E2E via npm run test:e2e:build:ios and npm run test:e2e:ios where available. Record independent platform blockers. Verify shared editing, transcription lifetime, manual import, restores and reminder eligibility.
4. Refresh affected Graphify indexes after integration. Update relevant info.md, project-architecture.md and tracker evidence as required. Keep status partial while work remains. Leave the behavior oracle unchanged unless a product decision explicitly changes it.

### Wave 3 — real-user Harness² rounds

Run the build and preflight commands in Wave 4 before starting these rounds. Return to Wave 4 for the final decision.

Use the google-harness2 and qa skills. Read the existing harness configuration and preserve its history. Use a fresh run directory per candidate and round. A report-completeness score cannot establish functional success. Use a real Android phone, preferably the original Redmi. Record build fingerprint, OS, permissions, model versions, device storage and capture settings. Check ADB connection before claiming physical coverage. Keep personal content out of screenshots and logs.

| Round | User journey | Required evidence |
|---|---|---|
| 1 — first use and upgrade | Fresh isolated install, onboarding, denied then granted permissions, typed capture disabled then enabled, existing install upgrade with seeded notes, restart offline | Existing notes and settings survive, controls reflect preferences, no surprise microphone start |
| 2 — voice | Three known phrases, silence, rapid stop, Home, background, lock, notification, return, interruption and retry | One playable recording per valid capture, accurate phrase identity, transcription timing, truthful failures and no lingering notification |
| 3 — closed app | Widget Record and Write with app foreground, background, swiped away and process absent. Exercise widget Stop and notification Stop, overlapping starts, concurrent worker, reboot and reopen | No unwanted app launch, no lost or duplicated notes, correct timer and eventual recovery. Record force-stop separately because OS behavior differs |
| 4 — delayed AI | Whisper first, five tagged items before Gemma completes, network interruption, low resources, model disabled then enabled, relaunch and clarification | Ledger for every ID, actual model-backed topic filing on a clear sample, meaningful hold reasons, eventual reconciliation and no duplicate filing |
| 5 — library | Edit Waiting while held, restart, share twice, manual import, topic move, search, reminder opt-in, backup and repeated restore | Exact latest text, dates, IDs, reminder counts, export and restore integrity, existing Home fallback and Waiting links intact |
| 6 — final regression | Repeat failed journeys and adjacent flows, then a full clean pass against the frozen candidate, including the intermittent Stop series | No unexplained missing item, unauthorized capture, false success, unresolved high-risk failure or new regression |

For each round record expected behavior, exact steps, observed outcome, artifact reference, severity, proposed fix, owner, retest and remaining uncertainty. Use pass, fail, blocked or inapplicable with reason. When a failure occurs, minimize it, add a focused regression, fix at the owning layer, rebuild and repeat the affected and adjacent journeys. Repeat the final pass after any candidate change. If no phone is connected, continue independent work and keep physical verification open.

### Wave 4 — build, freeze and decide

Build a candidate before physical validation and repeat after any release-input change. Use the repository signing wrapper from ContextEngine. Confirm the current build tasks and metadata first. Never print secrets.

```sh
scripts/with-release-env.sh sh -c 'cd android && ./gradlew app:assembleRelease app:bundleRelease'
npm run release:preflight:android
```

- Record package, version name/code, source fingerprint, SHA-256 of both artifacts, upload certificate identity, target API, permissions, native 16 KB checks and preflight output. Require every applicable group to pass, previously 14/14. Rebuild both artifacts on mismatch. Do not patch embedded fingerprints.
- A deviceTest package protects existing Play data. Record differences from production. Verify the actual release build on an isolated compatible target and the Play-signed upgrade through an authorized testing track when available. Never uninstall a user's Play copy to bypass a signature mismatch.
- Confirm listing corrections, Console version availability and required declarations. Record which evidence applies to the final candidate. A newer build invalidates affected earlier results.
- If a regression appears, stop promotion. Isolate the responsible change and revert only its owned diff when safe. Preserve data written by the newer version and verify backward readability before considering rollback. For an already distributed build, halt rollout where available and prepare a corrected higher version code.
- Report ready only after the product findings are fixed or disproven with evidence, required checks pass, the physical journeys are verified, and the signed artifacts and store materials match. Otherwise report hold with the exact open items. No upload or rollout is part of creating this plan.

## Completion record for the implementing agent

Keep one row per ticket and one per device round. Link evidence without sensitive data.

| ID | Owner | Baseline reproduction | Change or reason disproven | Focused and regression results | Candidate and device | Remaining risk |
|---|---|---|---|---|---|---|
| A1 | Audio / lead | Redmi 3S previously took >7 minutes and produced inaccurate text; model sample works on emulator | Audio context/timeout paths hardened; durable recording survives inference failure | AudioEngine 40/40; Android Whisper sample E2E passed | Android emulator; not code14 on Redmi | Real speech timing/accuracy still needs current physical rerun |
| A2 | Audio / Android | Competing capture/recovery can race a native WAV writer | Recovery now checks durable active/finalized state and protects live work | Process-death E2E and background voice instrumentation passed | API 34/36 emulator | App↔widget concurrency, reboot and physical resource pressure open |
| B1 | Android | Public quick-record intent concern reviewed against actual exported routes | Disproven: public entry navigates to Home; actual recording entry points are app-owned | Source/manifest review; no microphone path from untrusted public intent | Release manifest/source | No confirmed issue; retain gate review if entry points change |
| B2 | Android / audio | Recovery must not consume a file owned by an active recorder | Active recording ownership and durable finalization guards added | Widget background/finalization and process-death recovery passed | Android emulator | Physical lock/reboot race matrix not rerun |
| B3 | Android | Historical notification Stop failed once, then passed on a later attempt | Stop result now follows nonempty, durable WAV finalization | Instrumented Stop/finalization test passed 1/1 | Android emulator | Physical repeated notification/widget Stop run still open |
| C1 | Storage | Waiting text edits could race persistence and lose latest revision | Durable write precedes queue replacement; failed writes leave retryable state | 5 suites / 160 tests across C1/D1 | Shared JS tests | Real-device restart/edit loop not rerun |
| C2 | Storage / reminders | Created dates and reminder scheduling could drift or duplicate | Preserve `createdAt`; make reminder creation idempotent | 3 suites / 87 tests | Shared JS tests | Physical notification delivery not rechecked |
| C3 | Storage | Large UTF-8 fields risk truncation during backup/restore | Per-field limits and UTF-8 round-trip coverage aligned | ContextManager 62/62, including 100,001-character fields | Shared JS tests | Whole-library backup stays capped at 10 MiB; multipart export is not implemented |
| D1 | Queue | Waiting edits need latest revision across active inference/readiness changes | Queue supersedes stale revisions only after durable edit succeeds | Included in 5 suites / 160 tests | Shared JS tests | Physical model-transition edit/restart case open |
| D2 | Queue / lead | Notes entered Inbox while Gemma downloaded; delayed model readiness could strand work | Readiness/queue handoff and route-response normalization fixed; preserve raw Inbox fallback | Queue/service suites pass; real Gemma route+topic filing passed on emulator | Android emulator with model; code14 not on phone | Physical Whisper-first/Gemma-later journey still required |
| E1 | Storage / import | Backup content compatibility and size limits needed proof | Field-size contract aligned; originals retained | ContextManager 62/62 | Shared JS tests | 10 MiB whole-backup limit remains by design |
| E2 | Import | Share receipt could be acknowledged before durable persistence or duplicate on retry | Stable receipt identity persists before acknowledgement | Isolated Android share E2E 1/1; relevant suites pass | Android emulator | Full-suite Detox attach flake was tooling; physical repeated share still open |
| F1 | Build / lead | Generated iOS dependencies polluted root typecheck; preflight had stale version expectation | Typecheck excludes generated output; release checker now validates code14; provenance ignores generated Graphify output | TypeScript, gate self-check, Android preflight 14/14 pass | Android 1.0.13/code14 artifacts | Plain Jest process does not exit after 595 passes |
| F2 | Listing | Public Play page has unsupported meeting/live-transcript/action-item/retention claims | Source-aligned en-US copy saved as draft; meeting screenshots removed from draft | Public page and authenticated Console rechecked | Play draft saved, not submitted | Public page still stale; trader status incomplete; Data Safety owner review pending |

### Device round record

| Round | Result | Evidence and remaining limit |
|---|---|---|
| 1 — first use and upgrade | Partial | Android emulator covers first launch, typed capture and relaunch. Current code14 physical upgrade was not run; Play signature keeps the production package separate. |
| 2 — voice | Partial | Android speech sample and iOS simulator voice capture pass. Historical Redmi real speech was slow/inaccurate; no physical phone is attached for retest. |
| 3 — closed app | Partial | Android process-death and background recording E2E/instrumentation pass. Current physical widget, reboot and repeated notification Stop are unverified. |
| 4 — delayed AI | Partial | Emulator real Gemma filing and readiness tests pass. The exact physical Whisper-first/Gemma-download-completes queue transition remains unverified. |
| 5 — library | Partial | Waiting edits, backup limits, share durability, Inbox fallback and reminder logic have regression coverage; physical restart/restore loop remains open. |
| 6 — final regression | Partial | Jest 53/595, iOS simulator 7/7 applicable, Android preflight 14/14. Harness² r10 found no source-confirmed mismatch; its 1/1 score is structural only. Plain Jest hangs after summary; Android/iOS current-candidate physical rounds and store declarations remain open. |

## Release decision — HOLD

The source-level fixes are integrated and automated checks support them, but the user-visible release gates are not complete. No new source fix is justified by r10; the unresolved high-impact items require current-candidate physical evidence. Do not publish this candidate yet. Required next actions: reconnect Redmi and iPhone for the physical scenarios above; resolve the Jest process-exit hang; have the owner complete Play trader status and recheck Data Safety; obtain an Apple Distribution identity/profile for iOS. Then rebuild as needed, rerun affected tests and preflights, and only then submit. Code14 is local and not uploaded, so no rollback is needed. The previous public Android version remains code12; Console code13 is still a pending draft.

Close with a concise release decision, changes grouped by user impact, evidence for each previous failure, outstanding blockers, artifact locations and rollback notes. Do not count an untested path as fixed.
