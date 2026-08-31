# 0002 — Dashboard tech baseline (types, lint, tests, real data)

| Field | Value |
| --- | --- |
| Type | `infra` |
| Status | proposed |
| Effort | M |
| Impact | High |
| Depends on | 0001 |
| Enables | 0003, 0014 |

## Problem

The dashboard is a single 450-line `.jsx` file with:

- No TypeScript, no linter, no formatter, no tests (repo-wide standards in
  `~/.pi/agent/AGENTS.md` call for `tsc --noEmit`, `oxlint`, `oxfmt`, `vitest`).
- All styling as inline `style={}` objects (hard to theme, no responsive breakpoints).
- Data hardcoded **and** a lossy XLSX importer (see 0001).
- Two of the five data sheets (`Reservoirs_DWC`, `Parametres_Culture`) are never shown.

It works, but it's not a foundation the other app ideas can safely build on.

## Proposal

Bring the dashboard up to the project's own stated engineering baseline, and surface
the data that's already been researched but isn't visible.

## Why it fits Hydronaut

This is the "improve the code you're working in" move — before adding 3–4 more apps,
make the first one a clean, typed, tested template the others can copy.

## MVP scope

- Convert `herbes_dashboard.jsx` → TypeScript (`.tsx`), add `tsconfig.json` with the
  strict flags from the global standards.
- Add `oxlint` + `oxfmt` + a `vitest` smoke test (render, filter, tag toggle).
- Read `data/herbs.json` (0001) instead of `DEFAULT_HERBS`; delete the hardcoded copy.
- Add a **Reservoirs (Bac A–F)** view and a **Parameters** reference view from the data.
- Fix the importer to preserve reservoir + tags (or drop upload in favour of the
  committed JSON).

## Out of scope

- A full design system / CSS framework migration (only extract tokens if it helps).
- New calculators — those are their own ideas.

## Technical sketch

- Keep Parcel (already set up) or note a Vite alternative; don't rewrite the toolchain
  unless it buys something.
- Extract inline styles into a small tokens object or CSS modules so themes/responsive
  work becomes possible later.
- Colocated `*.test.tsx`.

## Open questions

- Parcel vs Vite for this repo's other apps? Pick one and standardize.
- Is French UI copy staying inline, or moving to a strings module for future i18n?

## References

- Global standards: Node/TypeScript section of `~/.pi/agent/AGENTS.md`
- Current app: `apps/dashboard/herbes_dashboard.jsx`, `apps/dashboard/package.json`
