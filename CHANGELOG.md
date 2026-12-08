# Changelog

## 2.2.0 — 2026-12-08
- Removed the Progress Analytics and Revision Centre pages. The dashboard keeps its revision suggestions and weak-topic lists.
- Subjects are shown by name instead of course code in the sidebar, top bar, subject cards, workspace and PYQ Library.

## 2.1.0 — 2026-12-08
- Added DBMS (PCC-251-CSC): 5 units, 31 topics and lessons with notes, quizzes and expected questions (`src/data/content-dbms.ts`).
- Added 34 DBMS university PYQs from four SPPU 310241 DBMS (2019 pattern) papers, with source links.
- Added a site footer with an Instagram link. The owner details live in `src/components/Brand.tsx` (OWNER).

## 2.0.2 — 2026-12-08
- New $tudyHub brand: an animated gradient "$" logo, a "$tudy" + "Hub" wordmark and a matching browser-tab icon.
- Added a launch splash screen. It plays once per browser session; click it or press any key to skip.

## 2.0.1 — 2026-12-08
- Renamed the app from My Classroom to $tudyHub. Only the display name changed: saved progress and content packs still work.

## 2.0.0 — 2026-12-08
- Redesigned the whole app. It has a sidebar on desktop and a top bar, bottom tabs and slide-out menu on mobile. Light, dark and system themes are included.
- Added hash routing: every page has a URL, and refreshing or sharing a link keeps you on the same page.
- Split the views out of `App.tsx` into `src/components/`: Dashboard, Subjects, Workspace, PYQ Library, Practice, Revision, Analytics and Settings.
- Added a central content schema (`src/data/types.ts`) and a repository (`src/data/repository.ts`) that merges built-in content with content you import or edit.
- Added the lesson renderer: every lesson shows as an 8-part chapter. Older markdown lessons are split into that structure automatically.
- Rewrote six ADS topics in the full structure: u1-t1, u1-t3, u1-t5, u2-t1, u2-t2 and u2-t4.
- Added an SVG diagram library (`src/components/diagrams.tsx`) of 20 diagrams. Each has a notebook style and an exam style, and opens in a zoom view.
- Added a PYQ bank (`src/data/pyqs.ts`) of 81 questions from six SPPU 210252 DSA (2019 pattern) papers, with source links. No PCC-252-CSC paper was found online.
- Upgraded progress to v2: four statuses per topic, quiz history, activity log and weak-topic detection. Progress saved by the old version is migrated automatically.
- Quizzes now support MCQ, true/false, fill-in-the-blank, short-answer and diagram questions. Added unit tests and a full subject test.
- Settings now has content-pack import and export, adding a subject from its syllabus text, a JSON lesson editor, a diagram library and progress backup.
- Added Netlify and Vercel config.
