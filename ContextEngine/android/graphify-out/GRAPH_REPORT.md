# Graph Report - android  (2027-01-01)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 790 nodes · 1713 edges · 37 communities (14 shown, 23 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7cefd5f8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- WidgetVoiceCaptureService.kt
- QuickTextCaptureReceiver.kt
- EventEmitter
- WidgetVoiceCaptureService
- QuickTextCaptureInstrumentedTest.kt
- LiteRtModule.kt
- WidgetVoiceCaptureInstrumentedTest.kt
- VoiceFilePickerModule
- QuickCaptureActivity.kt
- BackgroundSynthesisWorker
- HeadsetMediaButtonController
- MainActivity.kt
- AudioPlayerModule
- WakeWordSpotterModule.kt
- CapturePreferencesInstrumentedTest.kt
- UserInitiatedModelDownloadJobServiceInstrumentedTest.kt
- AutomaticReminderScheduler.kt
- LockScreenCaptureService
- HeadsetTriplePressGate
- AutomaticReminderModule
- .evaluate
- AutomaticReminderInstrumentedTest.kt
- ReleaseProvenanceTask
- Thought Notes Application
- .onCreate
- Widget Voice Capture UI Diagram
- Android App Module
- Android Assets Architecture
- Android Runtime Source Documentation
- App Launcher Icon
- Gradle Architecture
- Gradle Wrapper Architecture
- Android Architecture Overview
- Background Recording UI Diagram
- Topic Organization UI Diagram
- Privacy UI Diagram

## God Nodes (most connected - your core abstractions)
1. `EventEmitter` - 53 edges
2. `WidgetVoiceCaptureService` - 27 edges
3. `VoiceFilePickerModule` - 24 edges
4. `HeadsetMediaButtonController` - 23 edges
5. `LiteRtModule` - 19 edges
6. `BackgroundSynthesisWorker` - 18 edges
7. `WakeWordSpotterModule` - 16 edges
8. `QuickTextCaptureInstrumentedTest` - 16 edges
9. `BroadcastReceiver` - 15 edges
10. `AndroidCaptureOwner` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Widget Voice Capture UI Diagram` --references--> `Android Resources Architecture`  [EXTRACTED]
  store-assets/proposed-daily-notes/01-widget-voice-capture.svg → app/src/main/res/info.md
- `Android Host Code Architecture` --references--> `react-native-sherpa-onnx`  [INFERRED]
  app/src/main/java/com/meharaj/contextengine/info.md → build_log.txt
- `Android Host Code Architecture` --references--> `whisper.rn`  [INFERRED]
  app/src/main/java/com/meharaj/contextengine/info.md → build_log.txt
- `EventEmitter` --calls--> `AudioInputRouter`  [INFERRED]
  app/src/main/java/com/meharaj/contextengine/EventEmitter.kt → app/src/main/java/com/meharaj/contextengine/AudioInputRouter.kt
- `EventEmitter` --calls--> `HeadsetMediaButtonController`  [INFERRED]
  app/src/main/java/com/meharaj/contextengine/EventEmitter.kt → app/src/main/java/com/meharaj/contextengine/HeadsetMediaButtonController.kt

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Android Build Failure (No Space Left)** — build_log_txt, whisper_rn, app_module [EXTRACTED 1.00]
- **On-Device AI Stack** — litert_lm, whisper_rn, react_native_sherpa_onnx [INFERRED 0.85]
- **Thought Notes UI Flow** — store_assets_screenshots_phone_01_organized_topic_home_jpg, store_assets_screenshots_phone_02_topic_details_jpg, store_assets_proposed_daily_notes_widget_home_screen_jpg [INFERRED 0.85]

## Communities (37 total, 23 thin omitted)

### Community 1 - "QuickTextCaptureReceiver.kt"
Cohesion: 0.06
Nodes (9): AudioInputRouter, BroadcastReceiver, AutomaticReminderReceiver, AutomaticReminderRestoreReceiver, BackgroundSynthesisTaskRunner, HeadlessJsTaskEventListener, HeadsetMediaButtonReceiver, QuickCaptureWidgetActionReceiver (+1 more)

### Community 3 - "WidgetVoiceCaptureService"
Cohesion: 0.08
Nodes (6): QuickCaptureWidgetProvider, AndroidCaptureOwner, APP, WIDGET, WidgetCaptureRecoveryGate, WidgetVoiceCaptureService

### Community 4 - "QuickTextCaptureInstrumentedTest.kt"
Cohesion: 0.07
Nodes (9): QuickTextCaptureInstrumentedTest, ContextWrapper, ContextWrapper, ContextWrapper, ContextWrapper, IncomingSharedContentEntry, IncomingShareOutbox, QuickTextEntry (+1 more)

### Community 5 - "LiteRtModule.kt"
Cohesion: 0.08
Nodes (8): collectLiteRtResponse(), isValidClarificationFlag(), isValidSynthesisPayload(), LiteRtModule, normalizedRouteChoice(), synthesisFallbackReason(), synthesisRefinedText(), LiteRtResponseTest

### Community 6 - "WidgetVoiceCaptureInstrumentedTest.kt"
Cohesion: 0.07
Nodes (11): App Module Architecture, BackgroundSynthesisWorkerInstrumentedTest, WidgetVoiceCaptureInstrumentedTest, Android Host Code Architecture, widgetCaptureWasSaved(), WidgetCaptureFinalizationTest, Build Log, LiteRT-LM (+3 more)

### Community 8 - "QuickCaptureActivity.kt"
Cohesion: 0.09
Nodes (3): BackgroundSynthesisTaskSession, QuickCaptureActivity, BackgroundSynthesisTaskSessionTest

### Community 9 - "BackgroundSynthesisWorker"
Cohesion: 0.11
Nodes (3): BackgroundSynthesisModule, BackgroundSynthesisTaskCoordinator, BackgroundSynthesisWorker

### Community 11 - "MainActivity.kt"
Cohesion: 0.11
Nodes (3): DetoxTest, AssistantCaptureHandler, MainActivity

### Community 12 - "AudioPlayerModule"
Cohesion: 0.10
Nodes (3): AudioPlayerModule, ContextEnginePackage, MainApplication

### Community 14 - "CapturePreferencesInstrumentedTest.kt"
Cohesion: 0.23
Nodes (4): CapturePreferencesInstrumentedTest, CapturePreferences, CaptureSettings, StoredCaptureSettings

### Community 16 - "AutomaticReminderScheduler.kt"
Cohesion: 0.30
Nodes (12): cancel(), find(), generation(), getState(), pending(), read(), records(), schedule() (+4 more)

### Community 20 - ".evaluate"
Cohesion: 0.26
Nodes (5): BackgroundSynthesisReadiness, Decision, READY, WAIT, BackgroundSynthesisReadinessTest

### Community 23 - "Thought Notes Application"
Cohesion: 0.40
Nodes (6): Recording Stop Notification Card UI, Recording Stop Notification System UI, Home Screen Widget UI, Organized Topic Home Screen UI, Topic Details Screen UI, Thought Notes Application

### Community 26 - "Widget Voice Capture UI Diagram"
Cohesion: 0.67
Nodes (3): Android Resources Architecture, Play Store Icon, Widget Voice Capture UI Diagram

## Knowledge Gaps
- **20 isolated node(s):** `READY`, `WAIT`, `APP`, `WIDGET`, `Recording Stop Notification Card UI` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 139 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `EventEmitter` connect `EventEmitter` to `WidgetVoiceCaptureService.kt`, `QuickTextCaptureReceiver.kt`, `HeadsetMediaButtonController`, `MainActivity.kt`, `AudioPlayerModule`, `LockScreenCaptureService`?**
  _High betweenness centrality (0.183) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `EventEmitter` (e.g. with `.createNativeModules()` and `AudioInputRouter`) actually correct?**
  _`EventEmitter` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `READY`, `WAIT`, `APP` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WidgetVoiceCaptureService.kt` be split into smaller, more focused modules?**
  _Cohesion score 0.0505175983436853 - nodes in this community are weakly interconnected._
- **Why does `HeadsetMediaButtonController` connect `HeadsetMediaButtonController` to `EventEmitter`, `HeadsetTriplePressGate`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `HeadsetMediaButtonController` (e.g. with `.disarmedControllerDoesNotConsumeMediaKeys()` and `.foregroundActivityIsBoundToTheArmedMediaSession()`) actually correct?**
  _`HeadsetMediaButtonController` has 9 INFERRED edges - model-reasoned connections that need verification._
- **Should `QuickTextCaptureReceiver.kt` be split into smaller, more focused modules?**
  _Cohesion score 0.06448412698412699 - nodes in this community are weakly interconnected._