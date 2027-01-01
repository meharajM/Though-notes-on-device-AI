# Graph Report - scripts  (2027-01-01)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 175 nodes · 260 edges · 17 communities (11 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.84)
- Token cost: 685 input · 38 output

## Graph Freshness
- Built from commit: `7cefd5f8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- release-preflight.js
- ref_fs
- apply-release-metadata.js
- release-gates.selfcheck.js
- validate-current-phase.js
- check-android-16k.js
- patch-rn-audio-pcm-stream.js
- update-status.js
- patch-rnfs-android-durability.js
- real-device-qa.js
- recognize-screenshot-text.swift
- prepare-wake-word-model.sh
- build-ios-release.sh
- import-apple-distribution.sh
- with-release-env.sh
- e2e/starter.test.js
- Keywords

## God Nodes (most connected - your core abstractions)
1. `add()` - 19 edges
2. `read()` - 11 edges
3. `exists()` - 8 edges
4. `run()` - 8 edges
5. `checkAndroidReleaseArtifacts()` - 8 edges
6. `checkAndroidPermissionSurface()` - 5 edges
7. `checkAndroidVoiceCapabilityScope()` - 5 edges
8. `updateFile()` - 5 edges
9. `main()` - 5 edges
10. `checkIosMetadataAndCapabilities()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `checkAndroidReleaseArtifacts()` --calls--> `metadataMatches()`  [EXTRACTED]
  release-preflight.js → release-artifact-checks.js
- `checkAndroidReleaseArtifacts()` --calls--> `parseManifest()`  [EXTRACTED]
  release-preflight.js → release-artifact-checks.js
- `checkAndroidReleaseArtifacts()` --calls--> `matchesProvenance()`  [EXTRACTED]
  release-preflight.js → release-provenance.js
- `checkAndroidReleaseArtifacts()` --calls--> `sourceFingerprint()`  [EXTRACTED]
  release-preflight.js → release-provenance.js

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Release Preflight and Validation Flow** — release_preflight, release_artifact_checks, recognize_screenshot_text, check_android_16k, release_provenance [EXTRACTED 0.95]
- **Post-Install Dependency Patches** — patch_rn_audio_pcm_stream, fix_whisper_rn_codegen, strip_unused_rnfs_disk_api, patch_rnfs_android_download_timeouts [EXTRACTED 1.00]

## Communities (17 total, 6 thin omitted)

### Community 0 - "release-preflight.js"
Cohesion: 0.16
Nodes (28): add(), ANDROID_RELEASE_VERSION, checkAndroidApiAndVersion(), checkAndroidBackupBoundary(), checkAndroidPermissionSurface(), checkAndroidSigning(), checkAndroidVoiceCapabilityScope(), checkAppleDistributionIdentity() (+20 more)

### Community 1 - "ref_fs"
Cohesion: 0.09
Nodes (17): packageJson, root, whisperPackagePath, modulePath, source, downloaderPath, original, replacement (+9 more)

### Community 2 - "apply-release-metadata.js"
Cohesion: 0.12
Nodes (19): availabilityRegions, env(), exists(), marketingUrl, optional(), policy, privacyPolicyUrl, publisherName (+11 more)

### Community 3 - "release-gates.selfcheck.js"
Cohesion: 0.13
Nodes (9): metadataMatches(), parseManifest(), REQUIRED_PERMISSIONS, root, checkAndroidReleaseArtifacts(), INPUTS, matchesProvenance(), sourceFingerprint() (+1 more)

### Community 4 - "validate-current-phase.js"
Cohesion: 0.12
Nodes (12): e2e/store-screenshots.test.js, existing, runtimes, targets, udid, implementation/phases.json, implementation/status.json, phases (+4 more)

### Community 5 - "check-android-16k.js"
Cohesion: 0.17
Nodes (10): apkPath, auditDirectory, buildTools, defaultCandidates, failures, isBundle, listing, nativeEntries (+2 more)

### Community 6 - "patch-rn-audio-pcm-stream.js"
Cohesion: 0.27
Nodes (9): applyIosAudioQueuePatch(), applyPreferredInputPatch(), endIndex, iosModulePath, modulePath, persistPatch(), replaceExactly(), source (+1 more)

### Community 7 - "update-status.js"
Cohesion: 0.20
Nodes (7): args, params, phasesData, phasesPath, root, statusData, statusPath

### Community 8 - "patch-rnfs-android-durability.js"
Cohesion: 0.32
Nodes (6): javaPath, patchJava(), patchTypes(), replaceOnce(), root, typesPath

### Community 9 - "real-device-qa.js"
Cohesion: 0.60
Nodes (5): getArg(), httpJson(), main(), notesCount(), nowStamp()

### Community 10 - "recognize-screenshot-text.swift"
Cohesion: 0.50
Nodes (3): Darwin, Foundation, Vision

## Knowledge Gaps
- **8 isolated node(s):** `Darwin`, `Foundation`, `Vision`, `e2e/starter.test.js`, `Keywords` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 97 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `checkAndroidReleaseArtifacts()` connect `release-gates.selfcheck.js` to `release-preflight.js`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `exists()` (e.g. with `checkAndroidPermissionSurface()` and `checkAndroidVoiceCapabilityScope()`) actually correct?**
  _`exists()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Darwin`, `Foundation`, `Vision` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ref_fs` be split into smaller, more focused modules?**
  _Cohesion score 0.09 - nodes in this community are weakly interconnected._
- **Why does `add()` connect `release-preflight.js` to `release-gates.selfcheck.js`?**
  _High betweenness centrality (0.006) - this node is a cross-community bridge._
- **Should `apply-release-metadata.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12380952380952381 - nodes in this community are weakly interconnected._
- **Should `release-gates.selfcheck.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12631578947368421 - nodes in this community are weakly interconnected._