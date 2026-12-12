# Cloudflare migration notes – UR / Our French

Status: source snapshot imported; Cloudflare migration not yet deployed.

## Source snapshot
- Original AppDeploy application: `ur-french-test-preview-tdx9ma`
- Snapshot identifier: `1797110282169`
- Location in this repository: `appdeploy-source/`
- Imported files: 83 (source, backend, package/configuration, documentation, and migration notes).
- Git branch: `cloudflare-migration`

## Findings that affect the migration
1. The frontend is a React 19 + Vite + TypeScript application.
2. The current backend imports `@appdeploy/sdk` and uses AppDeploy router, database, auth, secrets, and AI helpers. This backend cannot simply be deployed unchanged to Cloudflare Workers.
3. The current login configuration uses email-based Magic Link. Existing AppDeploy sessions will not be portable; users will need to authenticate again after a controlled cutover.
4. The tracker stores a local fallback under `ur-tracker-v1` and synchronizes through `/api/ur-state` and `/api/ur-state/link`. Preserve the existing merge semantics in `src/ur/tracker.ts`; do not replace them with last-write-wins.
5. The backend contains profile, learning-state, UR-state, teacher-code, roster, and AI-usage workflows. The exact live database schema and all records still need a separate, authorized export and mapping.
6. The public snapshot intentionally redacts the real admin email. Configure the admin allowlist through a secure secret/configuration mechanism during backend migration.
7. Binary audio resources in `public/resources/` are not in this source snapshot. They require a separate verified binary export and upload to Cloudflare R2. No new audio files were generated.

## Proposed Cloudflare target (subject to schema validation)
- Workers + Vite integration: serve the React application and API routes from a Worker.
- D1: relational application data, auth-related tables (using the selected auth adapter), profiles, learning state, UR state, teacher codes, normalized roster entries, AI usage, and migration audit records.
- R2: existing MP3/audio assets and other binary resources.
- Worker secrets: Gemini API key and admin configuration. Never commit secret values to Git.
- Email Magic Link: select and configure an email delivery provider before production cutover.

## Data migration safeguards
- Do not export student data into this public GitHub repository.
- Preserve source user IDs in a legacy-ID mapping and associate accounts only after verified email ownership.
- Preserve teacher/student relationships, role approvals, roster membership, and all learning/progress fields.
- Import into a restricted staging database first; reconcile counts and representative records before any production cutover.
- Run a final delta export after a planned write freeze; retain AppDeploy and its database unchanged as the rollback target.
- Do not switch DNS or disable AppDeploy until the user approves after acceptance testing.

## Remaining work
1. Obtain a secure Cloudflare connection and confirm the target account/workspace.
2. Complete a verified export of the AppDeploy database schema and records through an authorized data-export route.
3. Export and checksum every existing audio asset; upload them to R2.
4. Implement the Worker API and authentication adapter; replace AppDeploy SDK calls.
5. Create and validate D1 migrations and import scripts.
6. Build and test the Vite app, including login, student progress, teacher roster, admin controls, and AI teacher.
7. Conduct a staged migration rehearsal and obtain explicit approval before cutover.

## Current safety boundary
No Cloudflare resources have been created, no student/account/progress data has been moved, no secrets have been copied, and the live AppDeploy application has not been modified.
