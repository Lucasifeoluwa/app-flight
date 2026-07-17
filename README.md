# ✈️ NaijaFlight

AI-powered travel assistant for the Nigerian market. Describe your trip in plain
language — NaijaFlight searches, compares, and recommends the best flights.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4,
Redux Toolkit, and NextAuth.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). You'll be redirected to
`/sign-in` — the current auth flow is mocked: any valid email plus a password of
8+ characters signs you in.

### Environment

Duplicate `.env.example` to `.env.local` and fill in the values. `AUTH_SECRET`
is required for NextAuth.

## Design system

The UI follows a strict design spec (see the internal design README): warm
neutral palette, trust-blue primary (`#2557B1`), flat surfaces with hairline
borders, no gradients, no card shadows. Tokens live in
`src/styles/globals.css` — do not introduce colors outside that file.

## Project structure

```
src/
  actions/        RTK Query base APIs + server actions
  app/
    sign-in/      Auth (mock credentials flow)
    dashboard/    App shell: sidebar + persistent AI chat + context panel
      inbox/      Proactive deals feed
      trips/      Flight pipeline kanban
  components/
    dashboard/    Shell components (sidebar, chat, flight card, …)
    gen-input/    Form inputs (react-hook-form + zod)
    ui/           Base primitives
  constant/       Site config + mock data
  store/          Redux Toolkit store (persisted)
  styles/         globals.css — design tokens live here
```

## Scripts

| Command          | What it does         |
| ---------------- | -------------------- |
| `pnpm dev`       | Start the dev server |
| `pnpm build`     | Production build     |
| `pnpm lint:fix`  | ESLint + Prettier    |
| `pnpm typecheck` | TypeScript check     |

Commits follow [Conventional Commits](https://www.conventionalcommits.org/)
(enforced by commitlint + husky).
