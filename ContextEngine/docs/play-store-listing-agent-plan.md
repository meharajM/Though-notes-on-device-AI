# Thought Notes Play Store listing update plan

**Purpose:** hand off a precise, reviewable Play Console listing update to an AI agent.
**Last public-page check:** 2027-01-01.
**Status:** the live public listing materially disagreed with the current app. On 2027-01-01 the authenticated Console check confirmed production `1.0.11` (code 12), an existing unsubmitted production release `1.0.12` (code 13), and four unsubmitted language listings. The en-US draft has now been corrected and saved: source-aligned short/full copy and four reviewed, non-meeting screenshots. It remains unsubmitted. Console also reports an incomplete app-level trader status declaration that blocks sending changes for review. Current Data Safety draft and AI-asset declarations still need owner review.
**Authority:** this file contains a source-aligned correction draft and the recheck procedure. It is not evidence that the current Console draft or assets match. Older listing snippets in `store-listing-refresh-draft.md` and the historical section of `store-submission-package.md` are superseded.

## Public listing mismatch found 2027-01-01

The public Google Play page was checked at [Thought Notes on Google Play](https://play.google.com/store/apps/details?id=com.meharaj.contextengine). It was marked updated Nov 19, 2026 and currently advertises Meeting mode and a Meeting widget, live timestamped transcript chunks, generated action items, speaker labels, and selectable audio-retention periods. Current source supports user-started Record/Write capture, local English transcription after recording stops, and retaining audio when transcription fails; it has no Meeting mode/widget, live transcript chunks, speaker labels, action-item workflow, or configurable audio-retention setting. The saved en-US draft removes those claims. It also removes the two unsupported Meeting screenshots; four source-aligned phone images remain in the draft. The public page still has six screenshots because the corrected draft has not been sent for review. Production code 12 and the unsubmitted code 13 draft are verified in Console; no higher active release was found in open/internal testing.

The local [privacy policy](privacy-policy.md) matches the current capture and retention behavior and was checked against its public Gist on 2027-01-01. The Play page currently says “No data collected” and “No data shared”; recheck the Data Safety declaration against model-download connection data and the current policy in Console. Do not infer Console state from the public badge.

## Last authenticated Play Console snapshot — historical, 2026-10-31

- App: Thought Notes, package `com.meharaj.contextengine`.
- Default store listing language: English (United States), `en-US`.
- Production: version **1.0.4**, version code **5**, marked Available on Google Play at **100% rollout** in **50/50 countries and regions**. It was released Oct 30 at 10:20 PM. The production track summary reports 0 installs.
- The en-US draft then contained the metadata and phone screenshot order below. Console showed “Changes ready to send for review”; this old status does not establish the current draft state.
- The app icon, feature graphic, and four phone screenshots are attached. All six assets are labeled as created or edited using AI. The store-listing promotional video field is blank; tablet, desktop, and Android XR assets are also blank.
- The separate foreground-service demonstration video belongs to App content; do not confuse it with the optional store-listing video field or change it as part of this listing update.
- No new AAB is needed to submit listing metadata and assets. The three illustrated first-use Home cards are a later source change and are not in the live 1.0.4 app; Android's first card explains adding the Record/Write widget. The cards need a future build and release before users see them.

## Positioning

Thought Notes helps people capture ideas from work, study, and daily life, then find them again as related topic threads. Its main differentiator is on-device AI that connects related captures and creates short summaries. Voice capture and ordinary note features support that organizing workflow.

Priority search themes, used naturally:

1. AI voice notes
2. On-device AI notes
3. Topic-based note organization
4. Private notes

The wording is based on product fit and qualitative competitor language, not search-volume or ranking data. Do not add repeated keyword variants, claims about search rank, ratings, meeting transcription, lecture recording, audio-file import, multilingual transcription, always-listening, or guaranteed offline behavior.

## Source-aligned metadata correction draft

**App name — 29/30 characters**

```text
Thought Notes: AI Voice Notes
```

This changes the Play Store title only. Keep the app’s Android launcher name and package ID unchanged.

**Short description — 57/80 characters**

```text
Capture notes by text or voice. Organize ideas on-device.
```

**Full description — source-aligned draft**

```text
Catch ideas while they’re fresh. Thought Notes keeps quick notes organized into searchable topic collections on your device.

Capture by text or voice
Write a note or tap Record in Thought Notes or on the Android home-screen widget. Recording starts only after you choose it. It can continue while you switch apps; stop it in the app, from the widget, or from its notification when available. English speech transcription runs on-device after recording stops.

On-device AI, organized by topic
When the optional on-device writing model is installed and device resources allow, Thought Notes groups related captures into topics and can create short summaries. Your original notes stay available. If transcription fails, the saved recording stays in app-private storage for review or retry. If organization fails, the original note stays in Inbox.

Share selected notes
Share a topic or note through Android’s system share sheet. Text shared back to Thought Notes is saved locally and may be organized when the on-device writing model is ready.

Private by default
Your notes, recordings, and transcription stay on your device unless you choose to share or export them. No account, ads, or publisher analytics. Android needs an internet connection to download its English transcription model and the optional writing model.

For quick ideas, personal reminders, plans, and research threads worth building on.
```

This copy describes only source-supported behavior. Keep the readiness qualifier for topic organization. Transcription is English-only and starts after recording stops. Successful working audio is normally deleted after the transcript is saved; failed or interrupted transcription may retain the recording for user review or retry. Do not add live transcription, meeting-specific capture, speaker identification, action items, or configurable retention unless those features are implemented and verified in a later build.

## Candidate phone screenshots — current Console assets unverified

The following four local 1080 × 1920 JPEGs are candidate assets only. The public page currently shows six screenshots, and no current authenticated Console view or final-build screenshot review is available. Re-capture or verify every asset against the release candidate before using it:

1. `android/store-assets/proposed-daily-notes/03-on-device-topic-organization.jpg` — related notes, on-device AI, and summary in a topic.
2. `android/store-assets/proposed-daily-notes/01-widget-voice-capture.jpg` — quick Record and Write from the home-screen widget.
3. `android/store-assets/proposed-daily-notes/02-background-recording.jpg` — user-started recording with a visible Stop action and local English transcription.
4. `android/store-assets/proposed-daily-notes/04-daily-notes-privacy.jpg` — everyday notes, topic preview, local storage, and sharing by choice.

These files were previously prepared as ready-to-use scenes, but their current-build accuracy and the current Console icon/feature graphic attachments have not been verified. Do not upload or retain them without reviewing them against the release candidate and current Console requirements.

The October Console snapshot recorded AI-created/edited declarations for its icon, feature graphic, and four screenshots. Recheck provenance and declarations for the current assets; do not copy these old selections blindly.

## Console recheck and correction procedure

1. Open the [Thought Notes default store listing](https://play.google.com/console/u/0/developers/5767661347278295715/app/4973607399581591268/store-listings/default/edit). Confirm the app ID and `Default – English (United States) – en-US` language. The corrected listing draft is saved; do not resubmit its old meeting screenshots.
2. Compare the live listing and current draft with the source-aligned metadata above. Remove unsupported Meeting mode/widget, live transcript, action-item, speaker-label, and retention-period claims. Verify all character counts in Console.
3. Review every screenshot against the release candidate. Replace images that show unsupported controls or imply unverified behavior; update asset count/order only after owner review.
4. Recheck the AI-created/edited declaration, Data Safety answers, app-content declarations, privacy URL, track, package, signing certificate, and highest uploaded version code. Console currently blocks review on an incomplete app-level trader status declaration; the owner must complete it. Production is code 12 with code 13 already in the pending release, so the next candidate must use a higher code. The 2026-10-31 snapshot is historical and cannot establish any other current values.
5. Save only as a draft, then verify Console confirms the saved state. Leave listing and app changes unsubmitted until the owner reviews the exact content and assets.

After owner approval, submit the listing change through Publishing overview, then monitor automated checks and Google review. Do not upload a new AAB, change rollout or region settings, or treat saving the draft as submission. If Google requests changes, capture the exact request and update only the affected field or asset.

## First-run guidance recommendation

The best fit is the implemented compact Home guide: **Capture and add the Android widget → AI connects related notes → Share a topic and bring the reply back.** Small native illustrations make each card concrete without blocking the composer. The Android widget card explains **long-press Home → Widgets → Thought Notes → drag into place**. Active model notices show approximate size/progress and disclose possible mobile-data use; typing remains available while AI prepares. A full-screen carousel would add friction; a spotlight tour would require more maintenance and accessibility handling than this workflow needs. Consider persistent replayable help only if user feedback shows the cards are not enough.

This guide is currently source-only. Do not add it to store screenshots or claim it is available on the live build until a future Android release includes it.

## Measurement and references

The Play Console listing report showed **2 visitors and 0 unique install clicks** for 2026-09-29 through 2026-10-26; the public page showed `0+ downloads`. That sample is too small to identify a cause or support an experiment. Recheck acquisition data after the listing has enough traffic, then test one listing asset or text variant at a time and compare conversion rather than claiming ranking improvement.

Sources: [Google Play listing setup and metadata limits](https://support.google.com/googleplay/android-developer/answer/9859152), [metadata policy](https://support.google.com/googleplay/android-developer/answer/9898842), [store listing experiments](https://support.google.com/googleplay/android-developer/answer/12053285). Competitor phrase examples and their limitations are recorded in [the discoverability review](play-store-discoverability-2026-10-31.md).
