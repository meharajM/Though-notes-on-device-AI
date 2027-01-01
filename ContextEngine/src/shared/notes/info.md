# `src/shared/notes` Architecture

Shared note contracts live here so queue, persistence, and editor flows can agree on identity and source metadata.

## Files

- `noteTypes.ts`: stable note identity, source metadata, and newest-first preview ordering helpers.

## Invariants

- `noteId` is the durable identifier for a note across queue and persisted context.
- Source metadata should preserve the original capture kind, transcript, and upstream note reference when notes are edited and re-synthesized.
- A queued editor's optional `selectedTopic` is durable source metadata so startup queue recovery retains the user's chosen destination. It is single-line and omitted when cleared.

- `summary` is optional local-model output stored separately from the full note and original transcript; absence remains compatible with older notes.
