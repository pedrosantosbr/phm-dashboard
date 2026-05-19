# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Next.js dev server on port 3000
- `npm run build` — production build
- `npm run start` — serve production build on port 3000
- `npm run lint` — `next lint`
- `npm run typecheck` — `tsc --noEmit` (strict mode)

Node version is pinned in `.nvmrc` (22.17.0). There is no test runner configured.

## Architecture

PHM Care Dashboard is a Next.js 15 App Router project (React 19, TypeScript strict, Tailwind 3) presenting four clinical surfaces in Portuguese, deployed only in Portugal:

- **MediGuard** (`/alerts`) — pre-administration medication safety alerts
- **CodiCare** (`/codes`, `/codes/[id]`) — ICD coding review for clinical episodes
- **MediCall** (`/calls`) — voice triage with Manchester priority
- **Utentes** (`/patients`) — patient registry (Portuguese clinical conventions: Nº Utente SNS, NIF, distrito, USF, subsistema)

All data is currently mock data served from `lib/mock/{alerts,episodes,calls,patients}.ts`. There is no backend, database, or API layer — pages import mock arrays directly. The shared domain model lives in `lib/types.ts` and is the single source of truth for what the UI is shaped to render; new features should extend types there rather than inlining shapes in components.

### Locale and clinical conventions (PT-only)

This product ships only in Portugal. Use Portuguese (pt-PT) for all user-facing copy and SNS terminology — patients are _"utentes"_, médico de família, USF / Centro de Saúde, subsistemas (SNS, ADSE, SAMS, Multicare, Médis, AdvanceCare). Identifiers follow Portuguese formats: Nº Utente do SNS (9 digits), NIF (9 digits), código postal `XXXX-XXX`, telemóvel `+351 9XX XXX XXX`. Dates render via `formatRelative` / `formatTime` in `lib/utils.ts` (already pt-PT).

### PII / RGPD handling

Patient identifiers, contacts, addresses, and full names are PII under RGPD. Treat them as sensitive by default:

- **Render through `lib/pii.ts` helpers** — never inline raw NIF / Utente / phone / postal code in JSX. The helpers expose `format*` (full value, formatted) and `mask*` (display-safe) variants for each identifier type.
- **Mask in list views, reveal explicitly** — see `components/patients/patient-table.tsx` for the canonical pattern: a `RevealToggle` flips a single client-state boolean that switches every cell between `mask*` and `format*`. Pseudonymised display names (e.g. `"R. Almeida, Sra."`) live on `Patient.name`; the unredacted form lives on `Patient.fullName` and is only shown when the toggle is on.
- **Mock data must be clearly synthetic** — `lib/mock/patients.ts` uses NIF/Utente in the 29x range and `+351 92x` test phones. Do not seed mock data with realistic-looking PII that could collide with real Portuguese citizens.

### Layout shell

`app/layout.tsx` wraps every route in a persistent shell: `Sidebar` (left, fixed) + `Topbar` + page content, all inside a single `TooltipProvider`. Three Google fonts are loaded as CSS variables (`--font-display` Fraunces, `--font-body` Manrope, `--font-mono` JetBrains Mono) and consumed via the `display` / `body` / `mono` Tailwind families and the `.display`, `.display-italic`, `.label`, `.num` utility classes defined in `app/globals.css`. The `lang` attribute is `pt`.

### Coding workspace state

The episode coding view (`app/codes/[id]`) is the only screen with non-trivial client state. It uses a React Context + reducer (`components/coding/coding-context.tsx`) to coordinate accept/reject of code suggestions, removal of selected codes, and cross-panel evidence-span highlighting between the document viewer and the suggestion/review panels. When adding interactions in this area, dispatch through `useCoding()` rather than lifting local state — sibling panels rely on the shared `highlightedEvidence` and `selectedCodes` slices.

### Design system

The visual language is intentional and consistent across modules:

- Editorial palette in `tailwind.config.ts`: `bone` (background), `ink` (text), `clay` (accent/CTA), `sage` (success), `mist`, plus a `line` hairline color. Use these named tokens; do not introduce raw hex values.
- Typographic primitives defined as CSS classes in `app/globals.css`: `.display` (serif headlines), `.display-italic` (italic flourish — used as the second clause in `<PageHeader title italic />`), `.label` (uppercase mono small caps), `.num` (tabular figures for stats and timestamps).
- Reusable primitives live in `components/ui/` (`PageHeader`, `Card`, `Pill`, `Stat`, `SectionEyebrow`, `Badge`, `Button`, `Tabs`, `Tooltip`, `ScrollArea`). Compose these instead of styling new wrappers from scratch — the page layouts (`app/*/page.tsx`) all follow the same `PageHeader` → `SectionEyebrow` → `Card` rhythm.

### Path aliases

`@/*` resolves to the repo root (`tsconfig.json`). Imports use `@/components/...`, `@/lib/...`, etc. — keep this convention.

### Date formatting

Use the helpers in `lib/utils.ts`: `cn()` for class merging (clsx + tailwind-merge), `formatRelative()` and `formatTime()` for pt-PT locale dates. `formatRelative` is time-of-render dependent — when rendering it inside server components, add `suppressHydrationWarning` on the element (see `app/page.tsx`) to avoid hydration mismatch warnings.
