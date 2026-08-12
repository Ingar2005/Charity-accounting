# Charity Accounts — Riverside Community Trust

A treasury dashboard for tracking campaigns, donors, donations and expenses. Built with Next.js 14 (App Router) + TypeScript, ported from the [Claude Design](https://claude.ai/design) prototype `Charity Accounts.dc.html`.

Campaigns, donors, donations, expenses and the activity log are stored in **Postgres** (Neon, via Vercel's native integration) — everyone with access to the site sees the same live data. The only thing that stays in the browser's `localStorage` is the Appearance preference (accent color / density / layout), since that's a per-person UI setting, not shared data.

## Features

- **Campaigns** — cards or table layout (toggle in Appearance), target/raised/expenses/balance tracking, archive/unarchive.
- **Donors** — search, soft-delete/restore, per-donor donation history + activity log drawer.
- **Donations** — add/edit/delete, mark paid/pending, fuzzy donor & campaign autocomplete.
- **Expenses** — add/edit/delete, file-based proof of payment (stored as a data URL) with image/PDF preview.
- **Appearance** — accent color, density (comfortable/compact) and campaign layout (cards/table), per-browser.

## Getting started

1. Provision a Postgres database (e.g. Vercel dashboard → your project → Storage → Create Database → Neon) and connect it to the project.
2. Copy the connection string it gives you into a local `.env.local` file as `DATABASE_URL=...` (see `.env.local` example in the DB's Quickstart tab).
3. Install deps, create the schema, and seed starter data:

   ```bash
   npm install
   npm run db:generate   # generate a migration from db/schema.ts
   npm run db:migrate    # apply it to the database
   npm run db:seed       # load starter donors/campaigns/donations/expenses
   ```

4. Run the app:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Deploying to Vercel

1. Push this project to a GitHub/GitLab/Bitbucket repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo — Vercel auto-detects Next.js, no config needed.
3. In the project's **Storage** tab, create/connect the Postgres database — this sets `DATABASE_URL` (and aliases) as a project env var automatically.
4. Deploy. Every push to the connected branch redeploys automatically.

## Project structure

```
app/                 Next.js App Router entry (layout, page, global styles)
app/actions.ts        Server Actions — the only place that writes to the database
db/schema.ts           Drizzle ORM table definitions
db/index.ts             Drizzle client (reads DATABASE_URL)
db/queries.ts            Server-only read helpers (used by app/page.tsx)
db/seed.ts                One-off script to (re)load starter data
db/migrations/              Generated SQL migrations (drizzle-kit)
components/           UI components (views, modals, sidebar)
components/ui/         Small shared primitives (Pill, StatCard, shared style objects)
hooks/useCharityStore.ts   Client state: optimistic UI updates + calls into app/actions.ts
lib/                  Types, formatting helpers, derived-totals helpers, seed data, localStorage helpers (Appearance only)
```

## How data flows

- `app/page.tsx` is a Server Component (`export const dynamic = 'force-dynamic'`, so it's never frozen at build time) that reads everything from Postgres via `db/queries.ts` and passes it to `<CharityApp>` as `initialData`.
- Every mutation (add/edit/delete/toggle) in `hooks/useCharityStore.ts` updates local React state immediately (so the UI never waits on a network round trip), then fires the matching Server Action in `app/actions.ts` to persist it. If the write fails, you'll get an alert telling you to refresh.
- This is optimistic-only, single-shot — there's no live sync between open tabs/users. A different visitor (or your own reload) always sees the true DB state; you just won't see someone else's edit appear live without a refresh.

## Notes

- Proof-of-payment files are stored inline as base64 data URLs in a `text` column. Fine for small receipts; for real-world file sizes, swap in [Vercel Blob](https://vercel.com/docs/storage/vercel-blob) and store just the URL instead.
- `npm run db:studio` opens Drizzle Studio, a quick web UI for browsing/editing the database directly.
