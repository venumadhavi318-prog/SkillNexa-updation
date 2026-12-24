# SkillNexa — cleaned editable source export

This copy preserves the supplied SkillNexa UI, styles, assets, routing, course catalog, practice quiz, and page structure. Firebase, Supabase, their authentication/database/server integrations, database schema and migrations, and Google Programmable Search Engine integration have been removed. No replacement database or search provider has been added.

## Current behavior

- The sign-up/sign-in screen creates a temporary in-memory demo profile so the front-end screens can be explored. It does not authenticate a real user and does not save account data.
- Course, practice, and profile screens remain available. Points and activity are temporary and reset when the page is refreshed.
- The NEXA study panel and its layout remain, but external search is disconnected and displays a placeholder until you add your chosen service.
- The leaderboard has no shared student data until you connect a database.

## Run locally

Requirements: Node.js 20.19+ and npm 10+ (or Bun).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To check the production build:

```bash
npm run build
npm run preview
```

## Next integration points

You can add your own database/authentication and your preferred study-search service later. No Firebase, Supabase, Google PSE CX, or database credentials are required in this cleaned export.
