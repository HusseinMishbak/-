# UR – Our French: AppDeploy source snapshot

This directory contains a source-code snapshot extracted from the existing AppDeploy application.

- AppDeploy app ID: `ur-french-test-preview-tdx9ma`
- Source snapshot identifier: `1797110282169`
- Extracted from the stored source snapshot; the live AppDeploy app was not modified.
- Imported into the isolated Git branch: `cloudflare-migration`

## Contents

- `src/`: React/TypeScript application source and learning modules.
- `backend/index.ts`: existing AppDeploy backend/API implementation.
- `package.json`, `index.html`, `postcss.config.js`: project configuration and entry point.
- `docs/`: curriculum and reference documentation.
- `appdeploy.auth-login.json`: login configuration (no secret values).

## Intentionally not included

- Student accounts, profiles, learning progress, teacher rosters, and other live database records.
- API keys, tokens, passwords, and secret values.
- Binary MP3/audio assets under `public/resources/`. These need a separate verified binary export and should be transferred to Cloudflare R2 or another approved asset store; they are not recreated here.
- Any newly generated audio or assessment questions.

## Migration safety

Do not deploy this snapshot as a replacement for the live application without reviewing the AppDeploy-specific backend APIs, authentication, and persistence layer. Preserve the existing `merge()` behavior in `src/ur/tracker.ts` when migrating progress. Keep the original AppDeploy application and its data intact until a tested migration and rollback plan is approved.

The GitHub repository is public. Never add personal student data, database exports, credentials, or secret values to this directory.
