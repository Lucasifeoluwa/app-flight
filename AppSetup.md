# ✈️ NaijaFlight — UI/UX Design System & Product Structure

> **This document is law.** Every screen, component, and pixel in NaijaFlight follows this spec.
> It is modeled directly on the design system of [Jack & Jill](https://app.jackandjill.ai) — a calm,
> flat, warm-neutral, chat-first interface — with design tokens extracted from their live app.
> If a design decision is not covered here, default to: **flatter, quieter, fewer colors, more whitespace.**

---

## Table of Contents

1. [Design Philosophy](#1-design-philosophy)
2. [The Non-Negotiable Rules](#2-the-non-negotiable-rules)
3. [Color System](#3-color-system)
4. [Typography](#4-typography)
5. [Spacing, Radius, Borders & Elevation](#5-spacing-radius-borders--elevation)
6. [The App Shell (Global Layout)](#6-the-app-shell-global-layout)
7. [Pages, Sub-pages & Sections](#7-pages-sub-pages--sections)
8. [Component Library](#8-component-library)
9. [Interaction & Motion Rules](#9-interaction--motion-rules)
10. [Content & Microcopy Rules](#10-content--microcopy-rules)
11. [States: Empty, Loading, Error](#11-states-empty-loading-error)
12. [Accessibility Requirements](#12-accessibility-requirements)
13. [Responsive Behavior](#13-responsive-behavior)
14. [Implementation: CSS Tokens & Tailwind Config](#14-implementation-css-tokens--tailwind-config)

---

## 1. Design Philosophy

NaijaFlight replaces flight search forms with a conversation. The UI's job is to make that
conversation feel **calm, competent, and premium** — like a travel agent's quiet office,
not an airline booking site shouting promos.

The reference product (Jack & Jill) achieves this with five principles. We adopt all five:

**1. Chat is the spine, not a feature.**
The AI conversation is permanently on screen in the center panel. Navigation changes the
_right_ panel; the conversation never disappears. Users never lose their thread.

**2. Structured data lives in cards, not in chat bubbles.**
The AI talks in short text; flights, prices, and itineraries are rendered as rich inline
**cards** with consistent formatting — the same card whether the user typed
"cheap flight to Abuja" or "I need LOS→ABV Friday under ₦150k".

**3. Warm neutral, near-monochrome, one accent.**
The interface is warm off-white and warm grey with near-black ink. Color is **information,
never decoration**: blue = interactive/brand, green = positive, red = destructive/error,
amber = caution. Nothing else.

**4. Flat surfaces, hairline borders, no shadows, no gradients.**
Depth comes from background-vs-card contrast and 1px borders — never from drop shadows,
glows, or gradients. Jack & Jill's cards measure `box-shadow: none` on their live app.
So do ours.

**5. The AI is proactive.**
The Inbox pushes matches to the user (price drops, new options on watched routes) —
the user doesn't only pull. Every proactive item has one clear CTA.

---

## 2. The Non-Negotiable Rules

These rules exist because AI-generated UIs drift toward gradients, neon, glassmorphism,
and visual noise. **We do not drift.** Any PR/screen that violates a rule below is rejected —
no exceptions, no "but it looks cool".

### ❌ Never

1. **No gradients.** Not on buttons, backgrounds, cards, text, icons, charts, or hero sections. Zero. If a design "needs" a gradient, it's the wrong design.
2. **No drop shadows on cards or buttons.** The only permitted shadows are on floating overlays (dropdowns, modals, toasts) — see §5.
3. **No glassmorphism / blur / frosted glass.**
4. **No pure black (`#000000`) and no pure grey-scale greys.** All neutrals are _warm_ (see §3). Pure black is harsh; our ink is `#100F0F`.
5. **No colored backgrounds for whole sections/pages.** Page background is always `--background`. Color appears only in small doses: badges, icons, text links, primary buttons.
6. **No more than ONE primary button visible per view region.** Everything else is secondary/ghost.
7. **No new colors.** If it's not in the token table (§3), it doesn't exist. No "just this once" purples, teals, oranges.
8. **No border radius other than the approved scale** (§5). No fully-round cards, no sharp-cornered cards.
9. **No emojis in the product UI.** (Docs like this one may use them; the app may not.)
10. **No ALL-CAPS text** except tiny 11px overline labels (e.g., kanban column headers).
11. **No font other than the system stack defined in §4.** One family, weights 400/500/600 only. No 700+, no thin weights, no italics for emphasis.
12. **No decorative illustrations, stock photos, or hero images** inside the dashboard. Airline logos and user avatars are the only imagery.
13. **No dense data tables where cards will do.** Flights are cards, always.
14. **No animation longer than 200ms**, no bouncing, no parallax, no confetti.
15. **No dark mode in MVP.** One theme, done perfectly.

### ✅ Always

1. **Whitespace is the default filler.** When unsure, add space, not elements.
2. **Hairline borders (`1px solid var(--border)`) separate surfaces.** Borders, not shadows, define edges.
3. **White cards on warm off-white page background.** That 2% contrast _is_ the elevation system.
4. **One accent (primary blue) for interaction; semantic colors only for meaning.**
5. **Every list item has exactly one visible CTA** ("Review deal →", "Begin →").
6. **Skeleton loaders** (warm grey pulsing bars) for all async content — never spinners inside layouts (spinner allowed only for full-page boot).
7. **Text hierarchy through weight and grey shade, not size explosions.** Body 15–16px; the biggest text in the app (page titles) is 24px.
8. **Icons: one library (Lucide), 1.5px stroke, 16–20px, `--muted-foreground` color by default.**
9. **Numbers right-aligned, prices formatted with currency symbol and thousands separators** (₦1,250,000 / $450).
10. **All interactive elements have visible hover + focus states** (see §9).

---

## 3. Color System

### 3.1 Foundation (extracted from Jack & Jill's live CSS variables)

The neutral system is **warm** — greys carry a slight yellow/beige cast (hue 40–60), which is
what makes the product feel calm and paper-like instead of clinical. These values are taken
directly from the reference app and adopted verbatim.

| Token                    | HSL                 | Hex       | Usage                                            |
| :----------------------- | :------------------ | :-------- | :----------------------------------------------- |
| `--background`           | `60 20% 98%`        | `#FBFBF9` | Page background, sidebar background. The canvas. |
| `--foreground`           | `0 3% 6%`           | `#100F0F` | Primary text ("ink"). Never pure black.          |
| `--card`                 | `0 0% 100%`         | `#FFFFFF` | Card & panel surfaces. Sits on `--background`.   |
| `--card-foreground`      | `24 10% 20%`        | `#38332E` | Text inside cards (slightly softer than ink).    |
| `--muted`                | `40 15% 94%`        | `#F2F1ED` | Skeleton bars, subtle fills, hover fills.        |
| `--muted-foreground`     | `0 1% 44%`          | `#716F6F` | Secondary text: metadata, timestamps, captions.  |
| `--secondary`            | `40 20% 96%`        | `#F7F6F2` | Secondary button fill, selected nav item fill.   |
| `--secondary-foreground` | `24 10% 15%`        | `#2A2622` | Text on secondary surfaces.                      |
| `--border`               | `40 15% 88%`        | `#E4E1DA` | All hairline borders, dividers, input outlines.  |
| `--input`                | `40 15% 88%`        | `#E4E1DA` | Input field borders.                             |
| `--ring`                 | matches `--primary` | —         | Focus ring color.                                |

### 3.2 Brand & Semantic Colors

**Primary = Trust Blue.** A muted, deep blue — banking-grade, not neon. It is the ONLY
brand color. It appears on: primary buttons, text links, active states, focus rings,
selection highlights, and the "Best Value" badge.

| Token                       | HSL           | Hex       | Usage                                                                |
| :-------------------------- | :------------ | :-------- | :------------------------------------------------------------------- |
| `--primary`                 | `221 65% 42%` | `#2557B1` | Primary buttons, links, active nav icon, focus ring.                 |
| `--primary-hover`           | `221 65% 36%` | `#1F4A98` | Hover on primary surfaces.                                           |
| `--primary-active`          | `221 65% 30%` | `#1A3D7E` | Pressed state.                                                       |
| `--primary-foreground`      | `0 0% 100%`   | `#FFFFFF` | Text/icons on primary fills.                                         |
| `--primary-soft`            | `221 60% 96%` | `#EDF2FB` | Tinted fill for selected items, info banners, "Best Value" badge bg. |
| `--primary-soft-foreground` | `221 65% 34%` | `#1D468F` | Text on `--primary-soft`.                                            |

**Semantic colors** — used _only_ for their meaning, never decoratively:

| Token                | HSL           | Hex       | Meaning & usage                                                                                |
| :------------------- | :------------ | :-------- | :--------------------------------------------------------------------------------------------- |
| `--success`          | `162 78% 32%` | `#12925F` | Price drops, "Watching" active, confirmations, "Cheapest" badge, positive deltas.              |
| `--success-soft`     | `162 60% 95%` | `#E7F7F1` | Success badge background.                                                                      |
| `--destructive`      | `0 84% 60%`   | `#EF4444` | Errors, destructive actions, price increases, failed validation.                               |
| `--destructive-soft` | `0 86% 97%`   | `#FEF1F1` | Error banner/badge background.                                                                 |
| `--warning`          | `38 92% 40%`  | `#C27508` | Caution: "2 seats left", tight layovers, expiring fares, "Fastest" badge uses ink not warning. |
| `--warning-soft`     | `38 90% 95%`  | `#FDF4E7` | Warning badge background.                                                                      |

### 3.3 Extended Grey Ramp (for edge cases)

When a component genuinely needs an intermediate grey, use ONLY these:

| Token        | Hex       | Usage                                 |
| :----------- | :-------- | :------------------------------------ |
| `--grey-50`  | `#FBFBF9` | = background                          |
| `--grey-100` | `#F7F6F2` | = secondary                           |
| `--grey-200` | `#F2F1ED` | = muted                               |
| `--grey-300` | `#E4E1DA` | = border                              |
| `--grey-400` | `#C9C5BC` | Disabled text/icons, placeholder text |
| `--grey-500` | `#8E8B85` | Tertiary text                         |
| `--grey-600` | `#716F6F` | = muted-foreground                    |
| `--grey-800` | `#38332E` | = card-foreground                     |
| `--grey-950` | `#100F0F` | = foreground/ink                      |

### 3.4 Color Application Rules

1. **90/8/2 rule:** ~90% of any screen is neutral (background/card/ink/greys), ~8% is
   structural grey (borders, muted fills), **≤2% is color** (primary + semantic).
2. Primary blue never fills large areas. Max: a button, a badge, a 2px indicator bar.
3. Semantic colors appear as: badge text on soft background, small icon, or 13px text —
   never as full card backgrounds or large fills.
4. **Price deltas:** drop = `--success` with `↓`, rise = `--destructive` with `↑`. Neutral price = ink.
5. Text links are `--primary`, no underline at rest, underline on hover.
6. Disabled anything: `--grey-400` text on `--muted` fill, `--border` border. Never opacity tricks on colored buttons.

---

## 4. Typography

Jack & Jill uses a custom sans ("jjSans") at 16px base, weight 400 dominant, tight and
quiet. We replicate the _feel_ with **Inter** (free, excellent Latin coverage, similar
metrics). Load via variable font; enable `cv02`, `cv03`, `cv04`, `cv11` stylistic sets
and `tnum` (tabular numerals) for prices and times.

**Font stack:**

```css
font-family:
  'Inter',
  -apple-system,
  BlinkMacSystemFont,
  'Segoe UI',
  Roboto,
  sans-serif;
```

### Type Scale (complete — there are no other sizes)

| Style         | Size / Line height | Weight                      | Color            | Usage                                                       |
| :------------ | :----------------- | :-------------------------- | :--------------- | :---------------------------------------------------------- |
| `display`     | 24px / 32px        | 600                         | ink              | Page title on auth/empty screens only                       |
| `h1`          | 20px / 28px        | 600                         | ink              | Panel titles ("Inbox", "Profile")                           |
| `h2`          | 17px / 24px        | 600                         | ink              | Card titles, section headers ("Bio", "What Tolu looks for") |
| `h3`          | 15px / 22px        | 600                         | ink              | Flight card title (route), list item titles                 |
| `body`        | 15px / 22px        | 400                         | card-foreground  | Chat messages, descriptions, default text                   |
| `body-medium` | 15px / 22px        | 500                         | ink              | Emphasized inline text, button labels                       |
| `small`       | 13px / 18px        | 400                         | muted-foreground | Metadata: airline · duration · stops, timestamps            |
| `caption`     | 12px / 16px        | 400                         | muted-foreground | Card footers ("Updated 2h ago"), helper text                |
| `overline`    | 11px / 14px        | 500, +0.04em tracking, CAPS | muted-foreground | Kanban column labels, tiny group headers                    |
| `price-lg`    | 20px / 24px        | 600, `tnum`                 | ink              | Price on flight cards                                       |
| `price-sm`    | 15px / 20px        | 600, `tnum`                 | ink              | Price in compact rows                                       |

### Typography Rules

1. **Weights: 400, 500, 600 only.** Bold (700) is banned; 600 is our "bold".
2. Emphasis inside body text = weight 500/600 in ink, never color, never italics.
3. Line length in chat and prose: max ~65 characters (`max-width: 42rem`).
4. All times/prices/numbers use tabular numerals so columns align.
5. Truncate long titles with ellipsis at one line inside cards; two lines max in lists.
6. Sentence case everywhere: buttons ("Review deal", not "Review Deal"), titles, labels.

---

## 5. Spacing, Radius, Borders & Elevation

### 5.1 Spacing — 4px base grid

Allowed values only: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64`.

| Context                         | Value                       |
| :------------------------------ | :-------------------------- |
| Inside badges/chips (y/x)       | 4 / 10                      |
| Between icon and label          | 8                           |
| Inside buttons (y/x)            | 8 / 14                      |
| Inside inputs (y/x)             | 10 / 14                     |
| Card padding                    | 16 (compact) / 20 (default) |
| Between cards in a list         | 12                          |
| Between sections inside a panel | 32                          |
| Panel padding (outer)           | 24                          |
| Sidebar item padding (y/x)      | 8 / 12                      |

### 5.2 Border Radius (reference app: `--radius: 0.5rem`)

| Token           | Value  | Usage                                                   |
| :-------------- | :----- | :------------------------------------------------------ |
| `--radius-sm`   | 5px    | Buttons, inputs, badges (rect), small controls          |
| `--radius`      | 8px    | Cards, panels, dropdowns, modals                        |
| `--radius-lg`   | 12px   | Large feature cards (profile hero card), chat input bar |
| `--radius-full` | 9999px | Chips, pills, avatars, count badges, icon buttons       |

### 5.3 Borders

- Standard: `1px solid var(--border)` — this is 95% of all borders.
- Subtle (on white cards over white areas): `0.8px solid rgba(16, 15, 15, 0.10)` (measured on reference chips).
- Active/selected: `1px solid var(--primary)` + `--primary-soft` fill where appropriate.
- Dividers between list rows: `1px solid var(--border)` full-bleed inside the card.

### 5.4 Elevation — there are only 3 levels

| Level       | Surfaces                        | Treatment                                                                              |
| :---------- | :------------------------------ | :------------------------------------------------------------------------------------- |
| 0 — Canvas  | Page, sidebar                   | `--background`, no border                                                              |
| 1 — Card    | Cards, panels, inputs           | `--card` (white) + 1px `--border`. **No shadow.**                                      |
| 2 — Overlay | Dropdown, popover, modal, toast | White + 1px border + `0 4px 16px rgba(16,15,15,0.08)` — the ONLY shadow in the product |

---

## 6. The App Shell (Global Layout)

The entire authenticated product lives in ONE persistent three-panel shell,
exactly like the reference app. Users never "navigate away" from the AI.

```
┌────────────┬─────────────────────────────┬──────────────────────────────────┐
│  SIDEBAR   │       CHAT (the spine)      │      CONTEXT PANEL               │
│  260px     │       flexible, ~520px      │      flexible, fills rest        │
│  fixed     │                             │      (changes with nav)          │
│            │  ┌────────────────────┐     │  ┌────────────────────────────┐  │
│ ● Inbox 16 │  │  AI + user messages│     │  │ Panel title        [action]│  │
│   Chats    │  │  inline flight     │     │  │                            │  │
│   Trips    │  │  cards w/ actions  │     │  │  Content per section:      │  │
│   Profile  │  │                    │     │  │  Inbox feed / Kanban /     │  │
│   Documents│  └────────────────────┘     │  │  Profile / Files / Guides  │  │
│   Guides   │  [chip][chip][chip][chip]   │  │                            │  │
│ ──────────	│  ┌──────────────────────┐   │  └────────────────────────────┘  │
│ Recent     │  │ + Ask anything… 🎙 📞 │   │                                  │
│ searches   │  └──────────────────────┘   │                                  │
│ ──────────	│                             │                                  │
│ ⊙ Account  │                             │                                  │
└────────────┴─────────────────────────────┴──────────────────────────────────┘
```

### 6.1 Sidebar (left, 260px, `--background`, right border `--border`)

| Zone                   | Contents                                                                                                                                               | Spec                                                                                                                                                                                                                                           |
| :--------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header                 | Product wordmark "NaijaFlight" (17px/600 ink) + collapse toggle icon button                                                                            | 56px tall, 16px x-padding                                                                                                                                                                                                                      |
| Primary nav            | Inbox, Trips, Profile, Documents, Guides                                                                                                               | Rows 36px tall; icon 18px + label 15px/400; 8px gap. Active row: `--secondary` fill, `--radius-sm`, label 500, ink icon. Inactive icon: `--muted-foreground`. Unread count pill on Inbox: `--primary` bg, white 12px/500 text, `--radius-full` |
| Divider                | —                                                                                                                                                      | 1px `--border`, 12px y-margin                                                                                                                                                                                                                  |
| Recent searches        | Last 3 searched routes as shortcut rows: "LOS → LHR · Dec 14"                                                                                          | 13px, `--muted-foreground`, icon 16px; click re-opens that thread                                                                                                                                                                              |
| Footer (pinned bottom) | Avatar (28px circle) + name (13px/500 ink) + email (12px `--muted-foreground`, truncated) + presence dot (`--success`) + expand chevron → account menu | Account menu = Level-2 overlay: Settings, Billing, NDPR & privacy, Log out                                                                                                                                                                     |

Collapsed state: 64px wide, icons only, tooltips on hover.

### 6.2 Chat Panel (center — the product's spine)

Always mounted. Never unmounts on navigation.

| Element                | Spec                                                                                                                                                                                                                                                      |
| :--------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Message area           | Max-width 42rem, centered. AI messages: plain body text on canvas, no bubble. User messages: `--secondary` fill bubble, `--radius` corners, right-aligned                                                                                                 |
| Inline flight cards    | See §8.4 — rendered inside AI turns                                                                                                                                                                                                                       |
| Quick-action chips row | Sits above the input. Pills (`--radius-full`, white bg, 0.8px subtle border, 13px/400): **Find flights · Update preferences · Track prices · Visa help · Baggage rules**                                                                                  |
| Input bar              | White, `--radius-lg`, 1px `--border`, 52px tall. Left: `+` attach icon button (round, ghost). Placeholder: "Ask NaijaFlight anything…" 15px `--grey-400`. Right: mic icon button (ghost, round) + call button (round, `--primary` fill, white phone icon) |
| Scroll behavior        | Autoscroll on new message unless user has scrolled up; "↓ New message" pill appears (Level-2 overlay)                                                                                                                                                     |

### 6.3 Context Panel (right — changes with nav)

- Header: 56px tall; panel title 20px/600 + info icon (tooltip explains the section);
  right side holds the panel-level action (search input, "Add file", filter tabs).
- Bottom border 1px `--border` separates header from content.
- Content area: 24px padding, scrolls independently of chat.

---

## 7. Pages, Sub-pages & Sections

Complete information architecture. Routes are indicative (Next.js style).

### 7.0 Route Map

```
/                         → redirect: authed → /dashboard/inbox, else → /sign-in
/sign-in                  → Auth (login + signup in one screen)
/onboarding               → 3-step first-run wizard
/dashboard/inbox          → Inbox (default landing)
/dashboard/trips          → Trips kanban
/dashboard/trips/:id      → Flight/booking detail (opens in context panel)
/dashboard/profile        → Travel profile
/dashboard/documents      → Documents
/dashboard/guides         → Guides (assisted sessions)
/dashboard/guides/:slug   → A guided session (runs in chat)
/settings                 → Settings (modal-route over shell)
```

---

### 7.1 Auth — `/sign-in`

Single centered column on `--background`. No hero image, no gradient panel, no split screen.

| Section                         | Contents                                                                                                                                                                                                                        |
| :------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Top bar                         | Logo left, "Sign up" ghost button right                                                                                                                                                                                         |
| Card (Level 1, 400px, centered) | Title "Log in" (24px/600) → **Continue with Google** (secondary button, full-width, Google glyph) → **Log in with email** (secondary, full-width) → divider "or" → switch link "New here? Create an account" (`--primary` link) |
| Email step (same card, swaps)   | Email input → "Continue" (primary, full-width) → OTP 6-digit input step                                                                                                                                                         |
| Social proof strip (below card) | Muted row of airline/partner logos, greyscale, 24px tall — the only place external logos appear outside cards                                                                                                                   |
| Footer                          | 12px caption: Terms · Privacy · NDPR compliance                                                                                                                                                                                 |

### 7.2 Onboarding — `/onboarding` (first run only)

Three steps, one card, progress dots (8px, `--border` → `--primary` when done). Skippable.

1. **Home base** — "Where do you usually fly from?" Airport autocomplete (LOS default suggestions: LOS, ABV, PHC, KAN).
2. **Preferences** — chips (multi-select): Cheapest possible · Fewest stops · Specific airlines · Flexible dates · Usually travel for work.
3. **First trip** — "Tell me about a trip you're planning" free-text → submits straight into chat and lands on `/dashboard/inbox` with the AI already responding.

### 7.3 Inbox — `/dashboard/inbox` (default landing)

The proactive feed. AI-pushed items grouped by date, newest first. Mirrors the reference
app's inbox exactly in structure.

| Section                                                | Contents & spec                                                                                                                                                                                                                                  |
| :----------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header                                                 | "Inbox" + info tooltip ("Deals and updates NaijaFlight found for you"). Unread count syncs with sidebar badge                                                                                                                                    |
| Date group header                                      | "Tuesday, Jul 14 · 5 items" — 13px/500 date in ink, count in `--muted-foreground`                                                                                                                                                                |
| Item rows (white card list, rows divided by hairlines) | Airline logo 32px (rounded 6px) · Title 15px/500 ink ("Lagos → London from ₦680,000") · Subtitle 13px muted ("British Airways · Dec 14 · 1 stop · price dropped ₦45,000 ↓" — delta in `--success`) · Right: **"Review deal →"** secondary button |
| Item types                                             | ① New match for a watched route ② Price drop ③ Price rise warning ④ Fare expiring ⑤ Trip reminder (check-in opens, visa deadline) ⑥ AI suggestion ("Dates 2 days later save ₦60k")                                                               |
| Row click                                              | Opens the flight detail in the context panel AND posts a context line into chat ("Looking at the BA option to London…") so the user can immediately ask questions                                                                                |
| Empty state                                            | See §11                                                                                                                                                                                                                                          |

### 7.4 Trips — `/dashboard/trips` (kanban)

Pipeline tracker for the user's flight journey — the reference app's Jobs kanban, translated.

| Element        | Spec                                                                                                                                                                                                                 |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Columns        | **Watching** (star icon) → **Ready to book** (paper-plane) → **Booked** (handshake) → **Completed** (check). Column header: icon + overline label + count badge (`--muted` pill) + collapse chevron                  |
| Column body    | 12px gap card stack; empty column shows dashed 1px `--border` drop zone with "Drop flights here" 13px muted                                                                                                          |
| Trip card      | White, `--radius`, 1px border, 16px padding: airline logo 28px · route "LOS → LHR" (15px/600) · airline + date (13px muted) · price (price-sm) with delta arrow · footer caption "Updated 2d ago" with calendar icon |
| Drag & drop    | Card lifts with 1px `--primary` border while dragging (no shadow); column highlights `--primary-soft`                                                                                                                |
| Automation     | Price changes update Watching cards automatically; "Booked" cards created after booking redirect confirmation; "Completed" auto-moves after travel date                                                              |
| Header actions | Search input ("Search trips") right-aligned in panel header                                                                                                                                                          |
| Card click     | Opens Flight detail (7.5)                                                                                                                                                                                            |

### 7.5 Flight Detail — `/dashboard/trips/:id` (context panel view)

| Section                          | Contents                                                                                                                                                                                                                         |
| :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Summary card                     | Airline logo · "Lagos (LOS) → London Heathrow (LHR)" h2 · badges row (Cheapest/Fastest/Best Value if applicable) · price-lg + "per passenger" caption · "Web-sourced" / provider tag with globe icon                             |
| Itinerary timeline               | Vertical timeline, 2px `--border` line, dots `--foreground`: depart time/airport → layover block (duration; `--warning` text if < 90min: "Tight connection") → arrive. Each leg: flight number, aircraft, duration in 13px muted |
| Fare breakdown                   | Hairline-divided rows, tabular numerals right-aligned: Base fare / Taxes & fees / Baggage / **Total** (15px/600). Currency toggle ₦/$ (see settings)                                                                             |
| Baggage & conditions             | Icon rows: cabin bag, checked bag, changes, refunds — value in ink, 13px                                                                                                                                                         |
| Price history                    | Sparkline chart, single `--primary` 1.5px line on white, no fill, no gradient; caption "Lowest in 3 weeks" in `--success` if true                                                                                                |
| Actions (sticky footer of panel) | **"Book on [Provider]"** primary button (external arrow icon; opens booking redirect with data preserved) · "Watch" secondary · "Not for me" ghost                                                                               |
| AI hook                          | "Ask about this flight" chip inserts flight context into chat                                                                                                                                                                    |

### 7.6 Profile — `/dashboard/profile`

The AI-maintained travel profile — built from conversations and corrections, mirroring
the reference app's narrative profile. Header right: **"Profile strength: Strong"** pill
(white, 1px border, 2px `--primary` underline accent, 13px/500).

| Section                                          | Contents                                                                                                                                                                                                            |
| :----------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Hero card (Level 1, `--radius-lg`, 24px padding) | Name (24px/600) · one-line traveler headline ("Frequent LOS–ABV business traveler") · location + timezone (13px muted) · **"Open to deals"** badge (`--success-soft` bg, `--success` text, dot) · avatar 64px right |
| About                                            | h2 "About" + AI-written paragraph summarizing the traveler (editable via "Edit" ghost button → inline textarea, or by just telling the AI in chat)                                                                  |
| Airlines you fly                                 | h2 + horizontal logo carousel (48px white tiles, 1px border) + "See all" link                                                                                                                                       |
| What you look for                                | h2 "What [Name] looks for in a flight" + AI-written narrative of preferences: cabin class, budget bands, stop tolerance, seat preference, meal, preferred departure windows. Every fact is chat-correctable         |
| Travel preferences (structured)                  | Key-value hairline rows: Home airport · Cabin class · Seat · Currency · Passport country (label muted 13px left, value ink 15px right)                                                                              |
| Links and docs                                   | Icon rows: Passport info (masked, "•••• 1234") · Frequent flyer numbers · linked loyalty accounts                                                                                                                   |
| Privacy note                                     | Caption: "Your data is protected under NDPR. Manage in Settings → Privacy."                                                                                                                                         |

### 7.7 Documents — `/dashboard/documents`

| Element           | Spec                                                                                                                                                                                                                                                               |
| :---------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header            | "Documents" + search input ("Search files") + grid/list view toggle (icon buttons) + **"Add file"** secondary button with upload icon                                                                                                                              |
| Filter chips row  | All · Tickets · Receipts · Visas & passports · Itineraries · Notes — pills, active = ink text + `--secondary` fill                                                                                                                                                 |
| File cards (grid) | White card: file-type icon 32px · filename 13px/500 truncated · type badge (rect, `--muted` bg, 11px) · visibility badge if shared ("Private" default; `--success-soft` "Shared" ) · footer caption "Updated 3mo ago" · ⋮ overflow menu (Rename, Download, Delete) |
| List view         | Same data as hairline table rows: name / type / updated / ⋮                                                                                                                                                                                                        |
| Sources           | Files uploaded by user + files the AI generates (itineraries, comparison summaries) auto-filed with a small sparkle icon                                                                                                                                           |

### 7.8 Guides — `/dashboard/guides`

Guided AI sessions (the reference app's Coaching, translated to travel). Serves Blessing
(first-time flyer) directly.

| Element                    | Spec                                                                                                                                                                                                                                                                                                                                             |
| :------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tabs (underline style)     | **General · First-time flyer · Visas & documents · Budget travel · Business travel · Custom** — active tab: ink text + 2px ink underline; inactive: muted                                                                                                                                                                                        |
| Session cards (grid, 3-up) | White card: topic icon (20px, muted) · title 15px/600 ("Prepare for your first international flight") · 13px muted teaser ("Documents, airport steps, and what to expect — no jargon.") · footer right: **"Begin →"** ghost button                                                                                                               |
| Example sessions           | General: "Plan a trip on a budget", "Decide between two destinations". First-time flyer: "Your first flight, step by step", "Airport day walkthrough", "Understand baggage rules". Visas: "UK visa checklist", "Schengen basics". Budget: "Find the cheapest month to fly", "Fare alerts that work". Business: "Set up your work travel profile" |
| Begin behavior             | Starts a structured conversation in the chat panel with a session progress pill at top of thread                                                                                                                                                                                                                                                 |
| Custom tab                 | Input: "What do you want help with?" → creates a custom guided session                                                                                                                                                                                                                                                                           |

### 7.9 Settings — `/settings` (modal over shell, 640px, Level 2)

Left mini-nav (Account · Notifications · Privacy & data · Preferences · Billing), right content.

| Sub-page       | Contents                                                                                                                                    |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------------------ |
| Account        | Name, email, phone, avatar upload, password/passkey, delete account (destructive ghost at bottom, confirmation modal types the word DELETE) |
| Notifications  | Toggle rows: Price drops · New matches · Trip reminders · Weekly digest — each with channel selector (Email / Push / WhatsApp)              |
| Privacy & data | NDPR/GDPR section: export my data (secondary btn), consent toggles, data retention info, delete history                                     |
| Preferences    | Currency (₦ default, $ / £ / €), language, home airport, distance units                                                                     |
| Billing        | Plan card, payment methods (masked), invoices table                                                                                         |

---

## 8. Component Library

Build on **shadcn/ui + Tailwind + Lucide icons** (the reference app's stack family).
Every component below is the ONLY approved version of itself.

### 8.1 Buttons

All buttons: `--radius-sm` (5px), 15px/500 label, 8px/14px padding, 150ms ease color transition.
Height 36px (default) / 32px (compact, inside cards).

| Variant         | Rest                                           | Hover                    | Active             | Notes                                                     |
| :-------------- | :--------------------------------------------- | :----------------------- | :----------------- | :-------------------------------------------------------- |
| **Primary**     | `--primary` bg, white text                     | `--primary-hover`        | `--primary-active` | Max ONE per view region. Booking CTAs, form submits       |
| **Secondary**   | white bg, ink text, 1px `--border`             | `--secondary` bg         | `--muted` bg       | The workhorse: "Review deal", "Watch", "Add file"         |
| **Ghost**       | transparent, ink text                          | `rgba(16,15,15,0.05)` bg | `--muted`          | Tertiary actions: "Not for me", "Edit", nav actions       |
| **Destructive** | white bg, `--destructive` text, 1px `--border` | `--destructive-soft` bg  | —                  | Delete actions. Solid red fill ONLY inside confirm modals |
| **Icon button** | 32px round ghost                               | same as ghost            | —                  | Mic, attach, collapse, overflow ⋮                         |
| **Call button** | 36px circle, `--primary` fill, white icon      | `--primary-hover`        | —                  | The single always-visible colored button (chat input)     |

Disabled (all variants): `--muted` bg, `--grey-400` text, no border, `cursor: not-allowed`.

### 8.2 Chips (quick actions)

Pill (`--radius-full`), white bg, `0.8px solid rgba(16,15,15,0.1)`, 13px/400 ink,
6px/12px padding. Hover: `--secondary` fill. These are suggestions, not toggles — clicking
sends the action to chat.

### 8.3 Badges

Rect badges: `--radius-sm`, 11px/500, 2px/8px padding.
Status badges (pill): dot 6px + 12px/500 text, 4px/10px padding.

| Badge                             | Style                                                      |
| :-------------------------------- | :--------------------------------------------------------- |
| **Cheapest**                      | `--success-soft` bg, `--success` text                      |
| **Fastest**                       | `--secondary` bg, ink text                                 |
| **Best Value**                    | `--primary-soft` bg, `--primary-soft-foreground` text      |
| Count (unread)                    | `--primary` bg, white text, pill                           |
| "Open to deals" / positive status | `--success-soft` bg + `--success` dot + text               |
| Warning ("2 seats left")          | `--warning-soft` bg, `--warning` text                      |
| File type / neutral meta          | `--muted` bg, `--muted-foreground` text                    |
| "Web-sourced" / provider tag      | no bg, globe icon 14px + 13px muted text, dotted underline |

### 8.4 Flight Card (the flagship component — inline in chat AND in panels)

```
┌──────────────────────────────────────────────────┐
│ [logo]  Lagos → London Heathrow            h3    │
│ 32px    Air Peace · Non-stop · 6h 40m     small  │
│                                                  │
│ 08:45 LOS ────────●──────── 14:25 LHR    body    │
│                                                  │
│ ₦682,500  ·  Dec 14  ·  Economy       price-sm   │
│ [Cheapest] [Best Value]                badges    │
│ ─────────────────────────────────────── hairline │
│ Show details                              ⌄      │
│ ─────────────────────────────────────── hairline │
│ [    Not for me    ] [       Watch       ]       │
└──────────────────────────────────────────────────┘
```

- White, `--radius`, 1px `--border`, 16px padding, max-width matches chat column.
- Route line: departure/arrival times 15px/600 tabular; route bar is a 1.5px `--border`
  line with a dot per stop (dots `--muted-foreground`; non-stop = no middle dot).
- "Show details" expands in place (150ms height ease): full itinerary + fare rows.
- Action row: two equal-width buttons — ghost "Not for me" + secondary "Watch".
  When shown in Ready-to-book contexts, right button becomes primary "Book on [Provider]".
- AI insight line (optional, above badges): 13px, sparkle icon, e.g.
  "₦45,000 cheaper than yesterday" — `--success` if positive, muted if neutral.

### 8.5 Inbox Row

56–64px tall, white bg, hairline row dividers, hover `--secondary`.
Logo (32px, `--radius-sm`) · two-line text block · right-aligned secondary button.
Unread indicator: 6px `--primary` dot left of the logo.

### 8.6 Inputs & Forms

- Text input: white, 1px `--input` border, `--radius-sm`, 40px tall, 15px text,
  placeholder `--grey-400`. Focus: `--primary` border + 3px `--primary-soft` ring. Error:
  `--destructive` border + 13px `--destructive` helper below with 14px alert icon.
- Labels: 13px/500 ink, 6px above input. Optional fields marked "(optional)" muted — required is default and unmarked.
- Search inputs: leading 16px search icon, muted.
- Toggles: 36×20px track — off `--border`, on `--primary`; 16px white thumb.
- Select/dropdown: input-styled trigger + Level-2 overlay menu; items 36px, hover `--secondary`, selected: 500 weight + check icon (no blue fill).
- Airport autocomplete: dropdown rows = code (15px/600) + city/airport name (13px muted).

### 8.7 Tabs (underline style — Guides, Settings)

Text 15px: active ink/500 + 2px ink underline; inactive muted/400. 24px gap. No pill tabs, no boxed tabs.

### 8.8 Tooltips

Ink (`--foreground`) bg, white 12px text, `--radius-sm`, 6px/10px padding, 300ms hover delay. Attached to every info (ⓘ) icon.

### 8.9 Modals

Level-2 overlay, 480px default, `--radius`, 24px padding, scrim `rgba(16,15,15,0.4)`.
Title h1, body text, footer right-aligned: ghost "Cancel" + primary/destructive confirm.
No nested modals, ever.

### 8.10 Toasts

Bottom-right, Level-2, white, 1px border, `--radius`, icon (semantic color) + 15px text +
optional action link. Auto-dismiss 5s. Never stack more than 2 — collapse into "+n more".

### 8.11 Skeletons

`--muted` bars, `--radius-sm`, pulse animation (opacity 0.6→1, 1.2s ease loop). Mirror the
final layout's shapes (the reference app skeletons its sidebar rows, profile card, and
inbox rows — we do the same). Never show a spinner where a skeleton fits.

### 8.12 Avatars & Logos

- User avatar: circle, `--radius-full`; fallback = initials on a per-user warm pastel
  (only exception to the palette; generated from the userId, muted tones only).
- Airline logos: fetched (e.g. logo.dev / airline CDN), rendered in 28–48px white tiles,
  `--radius-sm`, 1px border, `object-fit: contain`, 4px inner padding. Never stretched, never colorized.

### 8.13 Charts (price history only)

Single 1.5px `--primary` line on white; dotted `--border` gridlines (max 3 horizontal);
no area fill, no gradient fill, no legend, no second series. Axis labels 11px muted, tabular.
Current-price dot 5px `--primary`. Min/low marker allowed in `--success`.

---

## 9. Interaction & Motion Rules

1. **Transitions: 150ms ease** for color/background/border; **200ms ease** for
   height/expand (card "Show details", panel swaps). Nothing longer. No spring physics.
2. **Hover:** every clickable surface changes background (`--secondary` or 5% ink) or
   border. Cursor `pointer` on all of them.
3. **Focus:** visible 2px `--primary` ring, 2px offset, on EVERY interactive element,
   keyboard-triggered only (`:focus-visible`).
4. **Panel swaps** (nav clicks): context panel content crossfades 150ms. Chat never re-renders.
5. **Chat streaming:** AI text streams token-by-token; flight cards appear as complete
   blocks after their data resolves (skeleton card in the interim).
6. **Optimistic UI:** Watch/Not-for-me act instantly, reconcile in background, toast on failure with Undo.
7. **Drag & drop** (Trips): card gets 1px `--primary` border + 2° tilt max. Drop animates 150ms into place.
8. **Keyboard:** `/` focuses chat input from anywhere · `⌘K` command palette (nav + actions) · `Esc` closes overlays · arrows navigate lists.
9. **No scroll-jacking**, no auto-playing anything, no hover-triggered navigation.
10. **Voice:** mic button pulses a 1px `--primary` ring while recording (opacity pulse, not scale).

---

## 10. Content & Microcopy Rules

1. **The AI has a name and a lowercase-calm voice.** Short sentences. It says "I found 12
   options — here are the 3 worth your time", not "Great news!!! 🎉".
2. **Buttons are verbs:** "Review deal", "Watch", "Book on Wakanow", "Begin". Never "Click here", "Go", "Submit".
3. **Prices always formatted:** `₦682,500` — symbol, thousands separators, no decimals for NGN; `$450` style for USD.
4. **Dates:** "Dec 14" in cards, "Sunday, Jul 12" as group headers, relative time ("2d ago") in card footers only.
5. **Routes:** always "City → City" in titles, "LOS → LHR" codes in compact contexts. The arrow is `→` (U+2192), never `->` or `>`.
6. Jargon is translated on sight: "1 stop (2h in Cairo)" not "1xLAY CAI 120m". Blessing must never meet an unexplained fare class letter.
7. Empty states teach, errors apologize once and give a next step, confirmations confirm the _object_ ("BA option to London saved to Watching").
8. Sentence case everywhere. No exclamation marks in system text. No emojis in UI.

---

## 11. States: Empty, Loading, Error

Every panel MUST implement all three. No blank white rectangles, ever.

| State                      | Pattern                                                                                                                                                  |
| :------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Loading (boot)**         | Full-shell skeleton: sidebar rows, chat column, panel — as the reference app does. Center chat may show a single quiet line: "NaijaFlight is waking up." |
| **Loading (panel)**        | Skeleton mirroring final layout (rows for inbox, columns+cards for trips, hero card for profile)                                                         |
| **Empty — Inbox**          | Icon (20px inbox, muted) + h3 "Nothing yet" + body "Tell me where you want to go and I'll start hunting deals." + chip "Find flights"                    |
| **Empty — Trips**          | Dashed drop zones + "Flights you watch will live here."                                                                                                  |
| **Empty — Documents**      | "Add your first file — tickets, visas, receipts." + secondary "Add file"                                                                                 |
| **Empty — search results** | "No flights match that. Want me to try nearby dates or airports?" — with 2 chips: "±3 days" · "Nearby airports"                                          |
| **Error (panel fetch)**    | 20px alert icon muted, "Couldn't load this. It's on us." + secondary "Retry"                                                                             |
| **Error (form field)**     | Inline, below the field, 13px `--destructive` + icon. Never toast for field errors                                                                       |
| **Error (AI failure)**     | AI message in chat: "I hit a snag searching just now — retrying usually works." + "Retry search" chip                                                    |
| **Offline**                | Slim top banner, `--warning-soft` bg, 13px: "You're offline — showing last known prices."                                                                |
| **Stale prices**           | Caption on affected cards: "Prices as of 14:02 · Refresh" (link) — honors the 98% accuracy requirement honestly                                          |

---

## 12. Accessibility Requirements

1. **Contrast:** all text ≥ 4.5:1 against its background (our ink/muted-on-white pairs pass; never place `--grey-400` text on `--muted`).
2. Full keyboard navigability; logical tab order: sidebar → chat → panel.
3. `:focus-visible` rings everywhere (§9.3).
4. All icons that convey meaning get `aria-label`; decorative icons `aria-hidden`.
5. Chat is an ARIA live region (`aria-live="polite"`); flight cards announce as
   "Flight option: Lagos to London, Air Peace, non-stop, ₦682,500".
6. Kanban drag-and-drop has a keyboard/menu alternative ("Move to → Ready to book").
7. Hit targets ≥ 40×40px on touch, ≥ 24px pointer.
8. Semantic color is never the only signal: price deltas pair arrow glyphs with color; errors pair icon + text.
9. Respect `prefers-reduced-motion`: kill pulses and crossfades, keep instant state changes.
10. Voice features always have text equivalents.

---

## 13. Responsive Behavior

| Breakpoint       | Layout                                                                                                                                                                                                                            |
| :--------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ≥ 1280px         | Full 3-panel shell (sidebar 260 / chat ~520 / panel flexible)                                                                                                                                                                     |
| 1024–1279px      | Sidebar collapses to 64px icon rail; chat + panel share remaining space                                                                                                                                                           |
| 768–1023px       | Chat OR panel visible, toggle via segmented control in top bar; sidebar = icon rail                                                                                                                                               |
| < 768px (mobile) | Single column. Bottom tab bar (Inbox · Chat · Trips · Profile), chat is the home tab. Panels open as full-screen pushes. Kanban becomes swipeable single-column with a segmented column switcher. Input bar sticks above keyboard |

Rules: no horizontal scroll except the kanban board and logo carousels; flight card is
identical at all sizes (it's already column-shaped); touch targets grow to 44px on mobile.

---

## 14. Implementation: CSS Tokens & Tailwind Config

### 14.1 `globals.css`

```css
:root {
  /* Neutrals — extracted from reference app */
  --background: 60 20% 98%; /* #FBFBF9 */
  --foreground: 0 3% 6%; /* #100F0F */
  --card: 0 0% 100%;
  --card-foreground: 24 10% 20%;
  --muted: 40 15% 94%;
  --muted-foreground: 0 1% 44%;
  --secondary: 40 20% 96%;
  --secondary-foreground: 24 10% 15%;
  --border: 40 15% 88%;
  --input: 40 15% 88%;

  /* Brand */
  --primary: 221 65% 42%; /* #2557B1 trust blue */
  --primary-hover: 221 65% 36%;
  --primary-active: 221 65% 30%;
  --primary-foreground: 0 0% 100%;
  --primary-soft: 221 60% 96%;
  --primary-soft-foreground: 221 65% 34%;
  --ring: 221 65% 42%;

  /* Semantic */
  --success: 162 78% 32%;
  --success-soft: 162 60% 95%;
  --destructive: 0 84% 60%;
  --destructive-soft: 0 86% 97%;
  --warning: 38 92% 40%;
  --warning-soft: 38 90% 95%;

  /* Shape */
  --radius: 0.5rem; /* 8px — same as reference app */
  --radius-sm: 0.3125rem; /* 5px */
  --radius-lg: 0.75rem; /* 12px */
}

html {
  font-family:
    'Inter',
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    sans-serif;
}
body {
  background: hsl(var(--background));
  color: hsl(var(--foreground));
  font-size: 15px;
}
.tnum {
  font-variant-numeric: tabular-nums;
}
```

### 14.2 Tailwind mapping (shadcn/ui convention)

```js
// tailwind.config.js — colors map straight to the CSS variables
colors: {
  background: "hsl(var(--background))",
  foreground: "hsl(var(--foreground))",
  card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
  muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
  secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
  primary: {
    DEFAULT: "hsl(var(--primary))",
    hover: "hsl(var(--primary-hover))",
    active: "hsl(var(--primary-active))",
    foreground: "hsl(var(--primary-foreground))",
    soft: "hsl(var(--primary-soft))",
  },
  success: { DEFAULT: "hsl(var(--success))", soft: "hsl(var(--success-soft))" },
  destructive: { DEFAULT: "hsl(var(--destructive))", soft: "hsl(var(--destructive-soft))" },
  warning: { DEFAULT: "hsl(var(--warning))", soft: "hsl(var(--warning-soft))" },
  border: "hsl(var(--border))",
  input: "hsl(var(--input))",
  ring: "hsl(var(--ring))",
},
borderRadius: { DEFAULT: "var(--radius)", sm: "var(--radius-sm)", lg: "var(--radius-lg)", full: "9999px" },
boxShadow: { overlay: "0 4px 16px rgba(16,15,15,0.08)" }, // the only shadow
```

### 14.3 Stack

- **Framework:** Next.js (App Router) — same family as the reference app.
- **UI:** shadcn/ui components restyled with the tokens above + Tailwind.
- **Icons:** Lucide, 1.5px stroke.
- **Font:** Inter variable (`next/font`), features `cv02 cv03 cv04 cv11`, `tnum` opt-in class.
- **Charts:** single-purpose sparkline (recharts `LineChart`, styled per §8.13).
- **Never install:** any component kit with its own theme (MUI, Ant, Chakra), any
  gradient/particle/animation library. The design system above is the whole theme.

---

## Appendix A — Page-by-Page Checklist (pre-merge review)

Before any page ships, verify:

- [ ] Zero gradients, zero card shadows, zero new colors (grep for `linear-gradient`, `box-shadow`, raw hex values)
- [ ] Page background is `--background`; cards are white with 1px `--border`
- [ ] At most one primary button visible per region
- [ ] All text sizes/weights exist in the §4 scale
- [ ] Spacing values ∈ {4,8,12,16,20,24,32,40,48,64}
- [ ] Empty + loading (skeleton) + error states implemented
- [ ] Hover + focus-visible on every interactive element
- [ ] Prices/times use tabular numerals and correct formatting
- [ ] Works at 1024px and 375px widths
- [ ] Screen reader pass on new components

## Appendix B — Reference App Fidelity Map

| Jack & Jill                                              | NaijaFlight                                             | Notes                                            |
| :------------------------------------------------------- | :------------------------------------------------------ | :----------------------------------------------- |
| Jack (job-seeker agent)                                  | NaijaFlight AI assistant                                | Named agent, persistent center chat              |
| Inbox (job matches, "Review job →")                      | Inbox (deals/alerts, "Review deal →")                   | Same date-grouped row anatomy                    |
| Job card (Not for me / Track)                            | Flight card (Not for me / Watch)                        | Same two-action pattern                          |
| Jobs kanban (Saved/Applied/In Process)                   | Trips kanban (Watching/Ready to book/Booked/Completed)  | Same drag-drop board                             |
| Profile ("What Lucas is looking for", strength badge)    | Travel profile ("What [Name] looks for in a flight")    | Same AI-narrative profile                        |
| Documents (CVs, Call notes filters)                      | Documents (Tickets, Visas filters)                      | Same grid/list + filter chips                    |
| Coaching (General/Salary/Mock interview tabs, "Begin →") | Guides (General/First-time flyer/Visas tabs, "Begin →") | Same session-card grid                           |
| Quick chips (Search for roles, CV help…)                 | Quick chips (Find flights, Visa help…)                  | Same pill row above input                        |
| Voice mic + call button                                  | Voice mic + call button                                 | Same placement, call = only colored circle       |
| Warm off-white + ink + green-only accents                | Same neutrals + trust-blue primary                      | Only deliberate divergence: blue as brand accent |

---

_Version 1.0 · July 2026 · Owner: LucasFikayo · Derived from live analysis of app.jackandjill.ai_
