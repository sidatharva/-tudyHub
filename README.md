# $tudyHub

$tudyHub is a personal study platform. It has structured notes, notebook-style diagrams, university PYQs, quizzes and progress tracking. Advanced Data Structures (PCC-252-CSC, SPPU 2024 course) is loaded first. Other subjects are added as data.

**This folder is the only project folder.** Updates are made here, in place. You don't need a new ZIP or a fresh `npm install` unless `package.json` changes. See CHANGELOG.md for what changed.

## Run

```
npm install      # once
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
```

## Where things live

```
src/
├─ data/                     ← CONTENT: edit these to add or update study material
│  ├─ types.ts               schema for subjects, lessons, quizzes and PYQs
│  ├─ syllabus.ts            subjects → units → topics
│  ├─ content.ts             lessons, keyed by topic id
│  ├─ pyqs.ts                university PYQ bank, with source links
│  └─ repository.ts          merges built-in content with content imported in Settings
├─ store/
│  ├─ progress.ts            progress model (localStorage), backup and migration
│  └─ AppState.tsx           app state and the hash router
├─ components/               ← UI: appearance only, no subject content
│  ├─ Dashboard.tsx          dashboard and My Subjects
│  ├─ Workspace.tsx          study workspace (topic navigator, chapter, contents panel)
│  ├─ LessonRenderer.tsx     draws any lesson as an 8-part chapter
│  ├─ diagrams.tsx           SVG diagram library (notebook and exam styles)
│  ├─ Quiz.tsx, Practice.tsx, PyqLibrary.tsx, Analytics.tsx, Settings.tsx
│  └─ ui.tsx                 markdown renderer, diagram figure, badges
├─ App.tsx                   page frame and navigation
└─ styles.css                design system (light and dark themes)
```

## Adding content

- **A lesson:** add or edit an entry in `src/data/content.ts`. All fields are optional except `quiz` and `pyqs`. The renderer leaves out any section that has no data. Plain `notesMarkdown` still works.
- **A diagram in a lesson:** add `diagrams: [{ id: "bfs-dfs", caption: "…" }]`, or put a markdown line `[[diagram:bfs-dfs]]` in the notes. Settings → Diagram library lists every id.
- **A subject:** paste its syllabus in Settings → Content, or add it to `syllabus.ts`. Import and export of content packs (JSON) are also in Settings → Content.
- **A PYQ:** add it to `src/data/pyqs.ts`. Use `VERIFIED PYQ` only if you opened the paper. Always include the session and the source URL.

## PYQ status (as of 8 Dec 2026)

No PCC-252-CSC question paper was available online. The 81 university questions in the library come from six SPPU papers for **210252 Data Structures and Algorithms (2019 pattern)**, which is the predecessor subject:
- End-sem papers: May 2024, Nov 2024, May 2025 and Nov 2025.
- In-sem papers: 2025 and 2026.

Every question links to its paper and carries a note about the related course. Heap and heap sort have no university questions, because 210252 doesn't cover them.

## Progress and devices

Progress is stored in **this browser's localStorage only**. It does **not** sync between your PC and phone. To move it, use Settings → Backup & restore to export and then import.

Optional automatic sync would need a backend. The recommended setup is a free Supabase project with email login and one `progress` table protected by row-level security. Its URL and anon key go in `.env` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, which are not committed to git. It is not set up yet; ask for it when you want it.

## Deploy

- **Netlify:** connect the GitHub repository. `netlify.toml` sets the build command (`npm run build`) and publish folder (`dist`).
- **Vercel:** import the repository. `vercel.json` is included.

The app uses hash URLs (`#/learn/ads-u1-t1`), so refresh and direct links work on any static host.
