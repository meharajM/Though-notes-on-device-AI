# Graph Report - src  (2027-01-01)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 916 nodes · 2795 edges · 61 communities (30 shown, 31 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 40 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7cefd5f8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Synthesis Pipeline
- Navigation and Preferences
- Context and Backups
- Automatic Reminders
- src/modules/ContextManager Architecture
- Model Installation
- Thread and Search Views
- AudioEngineImpl.ts
- ref_react_native
- Synthesis Processing Queue
- Icon
- store.ts
- ref_react
- Device Readiness and Models
- QueueJobCard.tsx
- ImportScreen.tsx
- AppBootstrap.ts
- AppBootstrap.test.tsx
- ReflectionsScreen.tsx
- appPreferences.ts
- Button.tsx
- Voice Import Processing
- Background Synthesis Scheduling
- Background Synthesis Tests
- Release Scope Tests
- Permission Requests
- HeadsetTrigger/index.ts
- Voice File Selection
- info.md
- sampleAudio.ts
- useIncomingSharedContent.ts
- AppShell
- Feature Architecture Docs
- qaFeatureGateWiring.test.ts
- QA Feature Gate Tests
- Background Synthesis Module
- iOS Background Synthesis
- Background Ear Service
- Text Normalization
- App Architecture
- Navigation Architecture
- App Icon
- BrandMark Component
- Component Architecture
- Core Architecture
- Capture Feature Architecture
- Readiness Feature Architecture
- Source Architecture
- Automatic Reminder Architecture
- Device Readiness Architecture
- Headset Trigger Architecture
- Module Architecture
- Synthesis Runtime Architecture
- Audio Architecture
- Shared Component Architecture
- Design System Architecture
- Hook Architecture
- Shared Architecture
- Notes Architecture

## God Nodes (most connected - your core abstractions)
1. `useAppStore` - 91 edges
2. `ContextManager` - 56 edges
3. `colors` - 37 edges
4. `AudioEngineImpl` - 36 edges
5. `SynthesisService` - 34 edges
6. `AppShell()` - 32 edges
7. `Icon()` - 32 edges
8. `typography` - 30 edges
9. `ProcessingQueueManager` - 29 edges
10. `spacing` - 28 edges

## Surprising Connections (you probably didn't know these)
- `QueueThoughtUpdates` --references--> `NoteSourceMetadata`  [EXTRACTED]
  modules/SynthesisEngine/ProcessingQueueManager.ts → shared/notes/noteTypes.ts
- `SourceContextReference` --references--> `NoteSourceMetadata`  [EXTRACTED]
  modules/SynthesisEngine/ProcessingQueueManager.ts → shared/notes/noteTypes.ts
- `toggle()` --indirect_call--> `SwitchRow()`  [INFERRED]
  features/settings/__tests__/AutomaticRemindersSection.test.tsx → shared/components/SwitchRow.tsx
- `ImportPreview` --references--> `SynthesizedThought`  [EXTRACTED]
  core/importTypes.ts → modules/SynthesisEngine/runtimes/types.ts
- `BackupNote` --references--> `NoteSourceMetadata`  [EXTRACTED]
  modules/ContextManager/index.ts → shared/notes/noteTypes.ts

## Import Cycles
- 2-file cycle: `modules/SynthesisEngine/SynthesisService.ts -> modules/SynthesisEngine/index.ts -> modules/SynthesisEngine/SynthesisService.ts`
- 3-file cycle: `modules/SynthesisEngine/SynthesisService.ts -> modules/SynthesisEngine/runtimes/LiteRtSynthesisRuntime.ts -> modules/SynthesisEngine/index.ts -> modules/SynthesisEngine/SynthesisService.ts`

## Hyperedges (group relationships)
- **Background Processing Pattern** — src_modules_backgroundsynthesis_info, src_shared_hooks_info, core_store [EXTRACTED 0.85]
- **App Bootstrap Sequence** — src_app_appbootstrap, src_modules_devicereadiness_info, src_modules_audioengine_info, src_modules_synthesisengine_info [EXTRACTED 0.90]
- **Core Orchestration Flow** — core_store, src_modules_synthesisengine_info, src_modules_audioengine_info, src_modules_contextmanager_info [EXTRACTED 1.00]

## Communities (61 total, 31 thin omitted)

### Community 0 - "Synthesis Pipeline"
Cohesion: 0.06
Nodes (36): syncModelConfig(), audioEngine, MAX_PROMPT_BYTES, MAX_SUMMARY_BYTES, prefix(), splitUtf8(), suffix(), SynthesisEngine (+28 more)

### Community 1 - "Navigation and Preferences"
Cohesion: 0.11
Nodes (16): AppendThoughtOptions, BackupNote, BackupTopic, ContextManager, hashBackupNote(), isRecord(), LibraryBackup, optionalBackupString() (+8 more)

### Community 2 - "Context and Backups"
Cohesion: 0.09
Nodes (40): AppShell(), NoteEditorState, styles, AppRoute, getSharedContentRouteAction(), NavigationItem, primaryNavigationItems, PrimaryRoute (+32 more)

### Community 3 - "Automatic Reminders"
Cohesion: 0.09
Nodes (22): styles, DEBUG_QA_CAPABILITIES, PRODUCTION_RELEASE_CAPABILITIES, RELEASE_CAPABILITIES, CaptureComposerContainer(), CaptureComposerView(), refocusInputForQuickCapture(), styles (+14 more)

### Community 4 - "src/modules/ContextManager Architecture"
Cohesion: 0.09
Nodes (45): mockHeadset, mockInitializeModels, mockPermission, mockRecoverInterruptedRecordings, mockStartRecording, mockStopRecording, mockTranscribeFile, mockWakeWord (+37 more)

### Community 5 - "Model Installation"
Cohesion: 0.10
Nodes (35): AutomaticRemindersSection(), mount(), state(), toggle(), cancelDeletedNotes(), decodeState(), getReminderState(), isAutomaticReminderSupported() (+27 more)

### Community 6 - "Thread and Search Views"
Cohesion: 0.13
Nodes (25): styles, styles, styles, styles, SourceCaptureTimeline(), styles, styles, SummaryCard() (+17 more)

### Community 7 - "AudioEngineImpl.ts"
Cohesion: 0.07
Nodes (32): mockConfigure, mockDeleteRetainedAudioFile, mockDrainQuickTextOutbox, mockGetCaptureInputLabel, mockInitialize, mockInitializeModels, mockLoadAppPreferences, mockRecoverInterruptedRecordings (+24 more)

### Community 8 - "ref_react_native"
Cohesion: 0.10
Nodes (26): buildThreadId(), formatUpdatedAtLabel(), sameDay(), selectNoteSearchResults(), selectRecentThreads(), THREAD_ICONS, NoteSearchResult, RecentThreadIcon (+18 more)

### Community 9 - "Synthesis Processing Queue"
Cohesion: 0.15
Nodes (15): { initWhisper }, files, getWhisperModelPath(), acknowledgeRecording(), describeRecording(), RECORDING_PCM_FORMAT, recordingNoteId(), recoverRecordings() (+7 more)

### Community 10 - "Icon"
Cohesion: 0.14
Nodes (23): RecordingState, AssistantShortcutsSection(), styles, CaptureModesSectionProps, DiagnosticsSection(), DiagnosticsSectionProps, styles, Model (+15 more)

### Community 11 - "store.ts"
Cohesion: 0.11
Nodes (21): ImportDraft, ImportPreview, ImportSourceKind, ACTIVE_RECORDING_STATES, AppState, capturesByNoteId, EMPTY_AUDIO_READINESS, getSemanticTopicContexts() (+13 more)

### Community 12 - "ref_react"
Cohesion: 0.16
Nodes (5): ensureQueueSubscription(), scheduleQueuedSynthesisOnce(), syncQueueStateToStore(), syncStoreToQueueState(), ProcessingQueueManager

### Community 13 - "Device Readiness and Models"
Cohesion: 0.15
Nodes (19): getTopicFileName(), ImportScreen(), SourceMode, styles, topicMatches(), QueueJobCard(), styles, QueueList() (+11 more)

### Community 14 - "QueueJobCard.tsx"
Cohesion: 0.10
Nodes (21): closestModelId(), ModelOption, recommendModelId(), models, assessDeviceReadiness(), DeviceReadinessNativeModule, finiteNumber(), formatBytesAsGiB() (+13 more)

### Community 15 - "ImportScreen.tsx"
Cohesion: 0.13
Nodes (19): buildImportSourceMetadata(), getModelBlockedReason(), getSelectedModel(), getSelectedModelResourceBlockReason(), isRecordingActive(), isRetainedVoiceFailure(), mergeTransientModelState(), recordingStatePatch() (+11 more)

### Community 16 - "AppBootstrap.ts"
Cohesion: 0.12
Nodes (17): cleanupImportedVoiceFile(), preview, deleteImportedVoiceFile(), exportLibraryBackupFile(), pickLibraryBackupFile(), pickVoiceFile(), VOICE_FILE_PICKER_CANCELLED, { VoiceFilePickerModule } (+9 more)

### Community 17 - "AppBootstrap.test.tsx"
Cohesion: 0.12
Nodes (4): selectSettingsViewModel(), AudioEngine, TranscriptionResult, WhisperModelDownloadProgress

### Community 19 - "ReflectionsScreen.tsx"
Cohesion: 0.19
Nodes (9): CONTEXT_PATH, LEGACY_CONTEXT_PATH, useAppBootstrap(), drain(), drainQuickTextOutbox(), QuickTextEntry, QuickTextNativeModule, entry (+1 more)

### Community 21 - "Button.tsx"
Cohesion: 0.25
Nodes (13): canResume(), downloadRanges(), downloadWhisperModel(), fileSize(), installWhisperModel(), isWhisperModelInstalled(), removePath(), Verification (+5 more)

### Community 22 - "Voice Import Processing"
Cohesion: 0.32
Nodes (9): iosNativeModule, nativeModule, reportQueuedSynthesisResult(), scheduleModelDownloads(), scheduleQueuedSynthesis(), scheduleUserInitiatedModelDownload(), takePendingBackgroundSynthesisRequest(), runBackgroundSynthesisTask() (+1 more)

### Community 23 - "Background Synthesis Scheduling"
Cohesion: 0.15
Nodes (12): mockAudioReadiness, mockDownloadModel, mockDownloadWhisperModel, mockHydratePreferences, mockInitializeEngine, mockLoadContext, mockModels, mockQueueInboxForSynthesis (+4 more)

### Community 24 - "Background Synthesis Tests"
Cohesion: 0.29
Nodes (10): describeReadiness(), DeviceReadinessNotice(), RecentThreadList(), styles, getCaptureStatus(), getModelDownloadState(), ReflectionsScreen(), styles (+2 more)

### Community 25 - "Release Scope Tests"
Cohesion: 0.31
Nodes (8): Harness(), getNativeModule(), HeadsetTriggerNativeModule, setHeadsetTriggerEnabled(), setLockScreenHeadsetCaptureEnabled(), announceGuidance(), createHeadsetEventEmitter(), useHeadsetTripleTapCapture()

### Community 26 - "Permission Requests"
Cohesion: 0.35
Nodes (6): EMPTY_AUDIO_READINESS, requestAudioPermissions(), requestBackgroundNotificationPermission(), requestLockScreenCapturePermissions(), requestModelDownloadNotificationPermission(), requestRecordingNotificationPermission()

### Community 27 - "HeadsetTrigger/index.ts"
Cohesion: 0.20
Nodes (8): mockHydratePreferences, mockInitializeEngine, mockLoadContext, mockSetCaptureSetting, mockSetPath, mockStartCapture, mockStopCapture, {
  useAppBootstrap,
  CONTEXT_PATH,
  LEGACY_CONTEXT_PATH,
}

### Community 28 - "Voice File Selection"
Cohesion: 0.36
Nodes (7): AppPreferences, loadAppPreferences(), paths, readLatest(), saveAppPreferences(), StoredPreferences, writes

### Community 31 - "useIncomingSharedContent.ts"
Cohesion: 0.36
Nodes (4): Harness(), IncomingSharedContent, IncomingShareNativeModule, useIncomingSharedContent()

### Community 32 - "AppShell"
Cohesion: 0.25
Nodes (8): AppShell, src/features/import Architecture, src/features/noteEditor Architecture, src/features/queue Architecture, src/features/reflections Architecture, src/features/settings Architecture, src/features/threads Architecture, src/shared/utils Architecture

### Community 33 - "Feature Architecture Docs"
Cohesion: 0.33
Nodes (6): AppBootstrap, src/features Architecture, src/modules/AudioEngine Architecture, src/modules/BackgroundSynthesis Architecture, src/modules/ContextManager Architecture, src/modules/SynthesisEngine Architecture

## Knowledge Gaps
- **30 isolated node(s):** `App`, `src/features/import Architecture`, `src/features/noteEditor Architecture`, `src/features/queue Architecture`, `src/features/reflections Architecture` (+25 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 288 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ContextManager` connect `Navigation and Preferences` to `Synthesis Pipeline`, `Context and Backups`, `Automatic Reminders`, `Model Installation`, `AudioEngineImpl.ts`, `ref_react_native`, `store.ts`, `ReflectionsScreen.tsx`, `Voice Import Processing`, `Background Synthesis Scheduling`, `Permission Requests`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **What connects `App`, `src/features/import Architecture`, `src/features/noteEditor Architecture` to the rest of the system?**
  _30 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Synthesis Pipeline` be split into smaller, more focused modules?**
  _Cohesion score 0.05787545787545788 - nodes in this community are weakly interconnected._
- **Why does `useAppStore` connect `ImportScreen.tsx` to `Synthesis Pipeline`, `Navigation and Preferences`, `Context and Backups`, `Automatic Reminders`, `src/modules/ContextManager Architecture`, `Model Installation`, `Synthesis Processing Queue`, `store.ts`, `ref_react`, `Device Readiness and Models`, `QueueJobCard.tsx`, `AppBootstrap.ts`, `ReflectionsScreen.tsx`, `Voice Import Processing`, `Release Scope Tests`, `Permission Requests`, `Voice File Selection`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `Navigation and Preferences` be split into smaller, more focused modules?**
  _Cohesion score 0.11152882205513784 - nodes in this community are weakly interconnected._
- **Why does `AudioEngineImpl` connect `appPreferences.ts` to `Synthesis Processing Queue`, `Store Tests`, `Permission Requests`, `AppBootstrap.test.tsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `Context and Backups` be split into smaller, more focused modules?**
  _Cohesion score 0.08549019607843138 - nodes in this community are weakly interconnected._