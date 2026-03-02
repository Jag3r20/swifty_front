# Podlahy Swifty — Claude Code Instructions

## Stack

- **Nuxt 4** + **Vue 3** + **TypeScript** (`<script setup lang="ts">` everywhere)
- **Vuetify 3** — UI components; prefer `v-btn`, `v-card`, `v-col`, etc. over raw HTML
- **GSAP** + ScrollTrigger — animations; loaded via `const { $gsap } = useNuxtApp()`
- **THREE.js** — 3D scene only in `app/composables/useThreeJsScene.ts` (dynamic import)
- **SCSS** — barrel import via `app/assets/css/global.scss`

---

## Key Files

| Path | Purpose |
|------|---------|
| `nuxt.config.ts` | Project config, CSS entry, head meta |
| `app/assets/css/global.scss` | Barrel `@use` entry — do not add styles here directly |
| `app/assets/css/_tokens.scss` | All CSS custom properties (easings, shadows, spacing) |
| `app/assets/css/_utilities.scss` | Reusable utility classes |
| `app/assets/css/_components.scss` | All component styles organized by section |
| `app/assets/css/_vuetify.scss` | Vuetify overrides — only file where `!important` is allowed |
| `app/constants/colors.ts` | Single source of truth for all colors |
| `app/constants/animations.ts` | ANIM constants (durations, easings, scroll starts) |
| `app/composables/useGsapAnimation.ts` | Reusable helpers: `animateIn`, `staggerIn`, `slideFrom`, `staggerUp` |
| `app/composables/useNavigation.ts` | Nav items, drawer state, active section, scroll logic |
| `app/data/projects.ts` | Project gallery content (typed `Project` interface) |

---

## Styling System Rules

**All styles live in the SCSS partials — never in `.vue` files.**

1. **Zero `<style scoped>`** — no scoped style blocks in any `.vue` component
2. **Token-first** — no magic numbers; all values reference `--vars` from `_tokens.scss`
3. **Utility-first** — check `_utilities.scss` before writing new component rules
4. **Component prefix** — CSS classes must be prefixed (e.g. `hero-*`, `contact-*`, `footer-*`)
5. **Colors** — use `rgb(var(--v-theme-primary))` etc.; no hardcoded hex except in `_tokens.scss`
6. **`!important`** — banned everywhere except `_vuetify.scss`

---

## Brand Positioning

Podlahy Swifty = **jednoduchost + rychlost**. Veškerý obsah na webu by měl odrážet tyto hodnoty:

- **Texty**: stručné, jasné, bez zbytečného balastu. Technické pojmy ano, ale srozumitelně.
- **UI/UX**: čistý layout, žádné přehlcené sekce. Uživatel musí rychle najít co hledá.
- **Projekty**: prezentovány jako anonymní case studies (ne jména firem, ale typ objektu + řešení).
  - Klíčový selling point = **úspora času** (kolik dní se ušetřilo).
  - Data v `app/data/projects.ts` pocházejí z reálných realizací.

---

## Coding Conventions

- **TypeScript**: all `.vue` files use `<script setup lang="ts">`; composables are `.ts`
- **Reactive data**: `ref()` / `computed()` for reactive state; plain `const` for static data
- **Colors in TS/Vue**: import from `app/constants/colors.ts`, never inline hex strings
- **Animations**: use helpers from `useGsapAnimation.ts`; avoid duplicating GSAP logic
- **Navigation**: use `useNavigation()` composable for scroll targets
- **New components**: `<template>` → `<script setup lang="ts">`; no `<style scoped>`

---

## Running the App (Docker)

The app runs via Docker. There are two profiles — **dev** and **prod**.

```bash
# ── Development (hot reload, source volume-mounted) ──
docker compose --profile dev up          # Start dev server at localhost:3000
docker compose --profile dev up --build  # Rebuild image first, then start
docker compose --profile dev down        # Stop

# ── Production (pre-built Nuxt output) ──
docker compose --profile prod up --build # Build image, then start at localhost:3000
docker compose --profile prod down       # Stop

# ── Logs ──
docker compose logs -f                   # Follow logs for running containers
```

> **Note:** Do NOT run `npm run dev` or `npm run build` directly on the host —
> always use `docker compose` so the environment matches production.

**After any CSS/styling change:** verify in browser at `localhost:3000` — both light and dark mode,
mobile (320px) and desktop (1440px), hover states and GSAP animations.

---

## Hard Rules — NEVER Without Explicit User Request

- **Never `git commit`** — always ask the user before committing
- **Never `git push`** — always ask the user before pushing
- **Never `npm install <pkg>`** — ask before adding any dependency
- **Never add `<style scoped>`** to any `.vue` file
- **Never hardcode hex colors** outside of `_tokens.scss`
- **Never use `!important`** outside of `_vuetify.scss`
- **Do not modify `useThreeJsScene.ts`** unless explicitly asked
