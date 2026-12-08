# Reserved React learning exercises

Search for `REACT_LEARNING` in the source to find the integration points. The current static links, inline cards, and native FAQ disclosures provide working starting points.

## 1. Typed TreatmentCard

- Files — `src/pages/TreatmentsPage.tsx`, `src/data/treatments.ts`, and the future `src/components/TreatmentCard.tsx`.
- Available data — `Treatment` provides `slug`, `title`, `category`, and an optional stakeholder-only `review` of type `TreatmentReview` with description, duration, downtime and pricing. `treatmentCategoryLabels` maps category keys to display labels.
- Acceptance — The catalog uses a reusable typed card that preserves its accessible headings, descriptive links to the correct detail routes, and responsive layout. Clinical details stay gated on approval.

## 2. Treatment category filter

- Files — `src/pages/TreatmentsPage.tsx` and `src/data/treatments.ts`.
- Available data — `TreatmentCategory` is the union of `injectables`, `laser`, and `microneedling`. Each catalog entry has one category.
- Acceptance — A labelled filter uses `useState`, defaults to showing all entries, and can return to that state. Selected state is available to keyboard and assistive-technology users. The list matches the selected category and handles an empty result.

## 3. Controlled FAQ accordion

- Files — `src/pages/FAQPage.tsx` and `src/pages/ContentPages.css`.
- Available data — Current questions and answers are inline native disclosures, including links to booking, treatments and contact.
- Acceptance — React controls which answers are open, with keyboard-operable controls and reliable expanded state and panel associations. The chosen single- or multi-open behavior is consistent, and links in open answers remain focusable.

## 4. Accessible mega menu and mobile navigation

- Files — `src/components/Header.tsx`, `src/components/Header.css`, `src/data/treatments.ts`, and `src/App.tsx`.
- Available data — The header uses static `NavLink` entries. The catalog records provide treatment titles, categories, and slugs.
- Acceptance — Desktop and mobile controls work by keyboard, touch, and pointer. Expanded state is announced, Escape dismisses the open navigation with sensible focus recovery, route changes close open panels, and all links stay available from 320 px upward.

## 5. Supporting custom hooks

- Files — Future hook modules under `src/hooks/` and the components that consume them.
- Available data — The types above and the state/contracts defined by the developer’s reserved components.
- Acceptance — Hooks have typed inputs and return values and preserve the component behavior. Any listeners are cleaned up, and hook boundaries have a clear purpose.
