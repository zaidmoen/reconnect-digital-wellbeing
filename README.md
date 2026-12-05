# RECONNECT

**Less Scrolling. More Living.** A private, frontend-only digital wellbeing and student productivity platform, in English and Arabic.

## Run locally

Requires Node.js 22.12+ (Node 24 recommended).

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. No environment variables, API keys, database, or accounts are needed.

```sh
npm test          # Timer arithmetic, completion, tasks, challenge and calculator
npm run build    # Strict TypeScript check + optimized static production build
npm run preview  # Serve the production build locally
npm run test:e2e # Browser workflows, axe accessibility and responsive checks
```

Install the default Playwright browser once with `npx playwright install chromium`. To use an existing Google Chrome installation instead, set `PLAYWRIGHT_CHANNEL=chrome`. A system Chromium can also be selected with `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/path/to/chromium`. For cross-browser coverage, install Firefox with `npx playwright install firefox` and set `PLAYWRIGHT_FIREFOX=1` before running the suite.

Desktop and mobile screenshots from the Chromium project are saved under `.impeccable/review/`; generated test artifacts are git-ignored.

## Included experiences

- Cinematic homepage built from live HTML/CSS and a separate original hero photograph.
- Study Together, Language Hub and Learning Hub: 16 curated resources, search, categories, access filters, recommended starting points and browser-local bookmarks.
- Focus Room: timestamp-based Pomodoro, short and long breaks, custom durations, pause/resume/reset, six local ambient environments, optional sound, fullscreen Zen mode and real focus statistics.
- Tasks: creation, editing, completion, priorities, duration estimates, native drag-and-drop, keyboard/touch reorder buttons, filters and active-session assignment.
- Digital Balance: daily, weekly, 30-day and annual time estimates, full-day equivalents, percentage of a day, capped 30/60/90 minute reduction scenarios and official guides for checking usage on iPhone and Android.
- Seven-day challenge: independent completion, undo, restart and a gentle completion message, with no streak pressure.
- Offline Life: seven categories of practical suggestions, keyboard-accessible tabs and an optional random activity.
- About: purpose, privacy commitments, locally generated progress download and an editable, deliberately empty real-team configuration.

## Architecture

```text
src/
  components/       Shared controls, branding, page introductions, app layout
  data/             Curated resources, learning paths, challenge copy, real team
  features/
    digital-balance/ Calculator and pure time arithmetic
    focus-room/      Timer, global completion bridge and activity charts
    task-manager/    Task editor, filtering and ordering
  locales/          i18next English/Arabic interface and bilingual helper
  pages/            Route-level screens (lazy loaded except homepage)
  stores/           Typed Zustand state, persistence schema and validation
  styles/           Shared tokens, responsive layouts, RTL and reduced motion
  utils/            Safe storage, local dates and IDs
public/
  images/           Local WebP photography and provenance sidecars
  fonts/            Self-hosted variable fonts and OFL licenses
  audio/            Six original synthesized ambient loops
  icons/            Original leaf favicon
```

React + TypeScript + Vite; Tailwind CSS v4; React Router; Zustand; i18next; GSAP/ScrollTrigger; Motion; Lenis; Recharts; Lucide. No server-side application logic or third-party runtime requests. Resource links open external platforms only when clicked.

## Persistence and timer behavior

All state uses one versioned localStorage key, `reconnect-local-v1`. Malformed JSON or invalid stored fields fall back to safe defaults. Storage exceptions keep the app usable in memory. Data belongs to this browser profile and origin; it does not sync between devices, and clearing browser data removes it.

The timer saves an absolute end timestamp and calculates remaining seconds from the clock. Hidden tabs and refreshes do not accumulate interval drift. On return after an expired session, exactly one completed focus session is recorded at the original completion date. The next break is prepared but never started automatically. Every fourth completed focus session prepares a long break. Breaks are not counted as focused time. Resetting, changing mode or applying settings cancels an in-progress session. If the deadline has already passed, its completion is recorded first, including when the assigned task changes. System clock changes can affect a wall-clock timer.

Completion sounds must first be enabled through a user interaction; browser policies may suppress sound after closing or suspending the page. Ambient audio starts only after pressing play, stops on leaving the Focus Room, and never autoplays on refresh. The audio is synthesized atmosphere, not field recordings. Zen mode uses the browser Fullscreen API when available and an immersive page overlay otherwise.

About can export a versioned JSON snapshot of tasks, completed focus sessions, saved resource IDs and completed challenge days. It omits preferences and the live timer, does not upload anything, and is not an import or sync feature. Handle downloads privately if your task titles contain personal information.

Task completion totals reflect current tasks; deleting a completed task removes it from the task total. Focus-session history remains recorded separately. Weekly charts show only locally completed sessions with no fabricated history.

## Content and customization

See [research and tooling](docs/research-and-tooling.md) for official device guides, test references, and proposed next improvements.

- Resources: `src/data/resources.ts`. Official URLs and broad access labels were reviewed on 2026-12-01. Services can change pricing or availability; verify periodically. Study Together now belongs to StudyStream, which is explicitly explained in the directory.
- Team: add actual names and responsibilities in `src/data/team.ts`; no contributor information is invented.
- Languages: shared interface strings live in `src/locales/i18n.ts`; bilingual page and resource copy lives with each feature/dataset. The language preference persists and switches document `lang`/`dir`.
- Brand and layout: `src/styles/index.css`. Visual decisions are recorded in `DESIGN.md`.
- Asset origins, exact hero prompt, audio method, licenses: `ASSETS.md` and adjacent image provenance files.

## Static deployment on Vercel

Import this GitHub repository in Vercel and select the Vite framework preset:

| Setting               | Value           |
| --------------------- | --------------- |
| Install               | `npm ci`        |
| Build                 | `npm run build` |
| Output                | `dist`          |
| Environment variables | None            |

The included `vercel.json` rewrites application routes to `index.html` for direct-link refreshes. Assets stay on their own paths. Configure your final public domain and use an absolute Open Graph image URL in `index.html` when the deployment address is known. This repository delivery does not create a Vercel project automatically.

For another static host, serve `dist/` and add an SPA fallback to `index.html` for application routes.

## Accessibility and motion

Semantic landmarks, visible focus indicators, a skip link, named controls, keyboard-operable directory filters and activity tabs, explicit task-reorder controls, RTL support, and reduced-motion fallbacks. GSAP animation contexts and Lenis instances are cleaned up on route changes. Motion handles component interactions and page entrances; GSAP owns homepage storytelling. No scrolling lock or audio autoplay is used outside explicitly selected Zen mode.

Automated checks do not replace every assistive-technology or device test. The repository includes browser tests to keep primary workflows and WCAG A/AA machine-checkable rules reviewable.
