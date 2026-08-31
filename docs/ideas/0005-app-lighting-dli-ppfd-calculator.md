# 0005 — Lighting calculator (DLI / PPFD / photoperiod)

| Field | Value |
| --- | --- |
| Type | `app` |
| Status | proposed |
| Effort | S–M |
| Impact | Medium |
| Depends on | 0001 (nice-to-have) |
| Enables | 0006 (lamp sizing) |
| Tags | calculator |

## Problem

The guide calls light "le poste n°1 de réussite" and gives targets (PPFD 200–400
µmol/m²/s, 14–16 h/day, lamp 15–30 cm above the canopy) — but a beginner buying a
"45 W LED" has no idea whether that actually delivers enough light over their reservoir
footprint, or what photoperiod hits the right daily dose.

## Proposal

A small calculator that connects the three numbers that matter: PPFD, photoperiod, and
**DLI** (daily light integral), checked against per-crop targets.

- **Inputs:** PPFD at canopy (from the lamp spec or a meter), photoperiod hours, and
  optionally lamp wattage + coverage area to *estimate* PPFD when unknown.
- **Outputs:** DLI = `PPFD × hours × 3600 / 1e6`, a red/amber/green verdict vs the herb
  target (leafy herbs ≈ 12–17 mol/m²/day), and "raise/lower photoperiod or lamp" advice.

## Why it fits Hydronaut

Turns the guide's lighting section into a decision. Also feeds the build planner (0006):
"for a 60×60 cm reservoir you need roughly this many real watts."

## MVP scope

- The core PPFD↔DLI↔photoperiod solver (any two → the third).
- Crop presets: herbs, seedlings (the two David grows), using the guide's targets.
- Coriander exception baked in (≤ 12 h) since it's on the "future" list.

## Out of scope

- Per-fixture spectral modelling or a PPFD heat-map grid (overkill for one shelf).

## Technical sketch

- Pure functions, fully unit-tested (it's just arithmetic with clear formulas).
- Wattage→PPFD estimate is rough; label it an estimate and prefer a measured value.

## Open questions

- Does David have (or want) a PAR/PPFD meter, or should we lean on lamp datasheets?
- Include a lux→PPFD rough conversion for phone light-meter apps? (Approximate, caveat.)

## References

- DLI/PPFD formula + crop targets: <https://www.hydrogreenspace.com/grow-light-dli-calculator/>
- PAR→DLI with canopy/loss factors: <https://farmergrows.com/par-to-dli-calculator/>
- In-repo: guide §5 "L'éclairage artificiel"; `Parametres_Culture` sheet
