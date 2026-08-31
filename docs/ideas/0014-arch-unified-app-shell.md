# 0014 — Unified Hydronaut app shell

| Field | Value |
| --- | --- |
| Type | `arch` |
| Status | proposed |
| Effort | L |
| Impact | Medium |
| Depends on | 0001, 0002 |
| Enables | 0003, and every app idea |
| Tags | architecture, decision |

## Problem

Several ideas here are separate "apps" (nutrient calc 0004, lighting calc 0005, build
planner 0006, tracker 0007, cuisine 0009). If each becomes its own Parcel project with
its own copy of data, styles, and setup, the repo fragments into N mini-apps that drift
apart — the exact problem 0001 fixes for *data*, now recurring for *apps*.

## Proposal

Decide the app architecture **once, early**: a single Hydronaut web app (the current
dashboard, grown up) with navigation between "Herbes / Réservoirs / Nutriments /
Lumière / Journal / Cuisine" tabs, all sharing one data layer, design tokens, and build.

## Why it fits Hydronaut

This is a genuine fork in the road, not a feature — worth a deliberate call before the
second app exists. One shell means one place to install as a PWA (0003), one design
language, one data import, and far less maintenance for a solo project.

## MVP scope (the decision + skeleton)

- Pick: single-app shell (recommended) vs monorepo of apps vs separate apps.
- If single-app: add routing/tabs to the dashboard, a shared `data/` loader, and a
  shared tokens/layout module; land the first extra tab (e.g. Réservoirs) as proof.
- Document the structure so future ideas slot in as "a new tab," not "a new project."

## Out of scope

- Building all the tools now — this idea just sets the container they live in.

## Technical sketch

- Lightweight client routing (hash routes are fine for a static PWA — no server).
- One design-token module extracted from the dashboard's inline styles (ties to 0002).
- Keep each tool as an isolated module/component with a clear interface (per the repo's
  "design for isolation" principle) so tabs stay independently testable.

## Open questions

- Is a single app the right call, or does David prefer tiny focused tools he can share
  individually? (Recommend single shell; revisit if a tool needs to stand alone.)
- Parcel vs Vite for the shell (settle alongside 0002).

## References

- In-repo: `apps/dashboard/` (the seed of the shell), `README.md` structure section
- Repo philosophy: "design for isolation and clarity" in `~/.pi/agent/AGENTS.md`
