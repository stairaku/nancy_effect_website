# The Nancy Effect™ website

A React, TypeScript, Vite, and React Router migration of the Nurse Nancy Medical Aesthetics website.

## Local development

Use Node 22.12+ in the Node 22 release line. Phase 2 was checked on Node 22.17.1.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Open the URL printed by Vite. The build writes to `dist/`. On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm.ps1`. Run the preview command after building to inspect the production bundle locally.

## Project structure

- `src/App.tsx` defines the routes. `src/layouts/SiteLayout.tsx` provides the shared header, main landmark and footer.
- `src/index.css` defines global tokens and typography. `src/pages/ContentPages.css` provides shared sections, cards, links and grids.
- `src/data/clinicContact.ts` holds source-transcribed clinic contact information. Confirm it with Nancy before publication.
- `src/data/treatments.ts` contains the eight existing treatment records and typed categories. Clinical descriptions, pricing, duration and downtime remain draft data for review.
- [LEARNING_TASKS.md](LEARNING_TASKS.md) tracks the five developer-owned React exercises.
- [LAUNCH_AUDIT.md](LAUNCH_AUDIT.md) tracks publication blockers and host requirements. [CONTENT_MIGRATION_AUDIT.md](CONTENT_MIGRATION_AUDIT.md) records the Squarespace gaps.

## Stakeholder review

Run `npm run dev:stakeholder` and open the loopback URL Vite prints. This is the review surface for Nancy. It shows migrated copy with an unapproved-content notice and the existing noindex directive. Use a local walkthrough or a screen share for remote review. Keep the dev server on loopback, with no public host, tunnel, or port forwarding.

Regular development and every built artifact use the public-safe content path. Even a build requested in stakeholder mode excludes the review copy. A robots directive controls indexing and provides no access control. See [publication safeguards](LAUNCH_AUDIT.md#publication-safeguards) before sharing or publishing.

## Preview and hosting

All builds currently emit a `noindex, nofollow` robots meta tag. Keep it in previews. Search indexing directives are public crawler instructions, so use host access control for any private preview. For production, configure the host to serve the SPA on direct visits to known routes and verify the agreed 404 behavior and legacy redirects. The production domain, indexing settings, and redirects need publication approval.
