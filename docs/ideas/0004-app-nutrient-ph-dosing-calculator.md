# 0004 — Nutrient & pH dosing calculator (per reservoir)

| Field | Value |
| --- | --- |
| Type | `app` |
| Status | proposed |
| Effort | M |
| Impact | High |
| Depends on | 0001 |
| Enables | — |
| Tags | calculator, README-roadmap |

## Problem

Mixing nutrients is the daily chore most likely to go wrong for a beginner, and the
guide is explicit about the order (set EC first, then pH) and the danger of overdosing
("commencer bas, augmenter"). But turning "Bac A needs EC 1.2–1.6 in 18 L" into
"how many mL of each bottle do I pour" is manual arithmetic every refill — exactly the
kind of thing the README roadmap ("nutrient calculator") wants to automate.

## Proposal

A calculator that, for a chosen reservoir, outputs a concrete dosing recipe:

- **Inputs:** reservoir (prefilled volume + target EC/pH from `reservoirs.json`),
  nutrient product line, growth stage (seedling vs growth), and measured tap-water EC.
- **Outputs:** mL of each bottle (e.g. Terra Aquatica TriPart Gro/Micro/Bloom), target
  EC to hit, and a pH-Down starting estimate — plus the guide's safety reminders
  ("measure EC *after* mixing and pH *last*; start low").

## Why it fits Hydronaut

The data already encodes per-reservoir target EC and volumes (Bac A–F). This is the
highest-leverage calculator: it's used every 1–2 weeks per reservoir, forever.

## MVP scope

- Terra Aquatica TriPart + one A/B line (Plagron/Canna) — the brands the guide names.
- Seedling (EC 0.6–0.8) and growth (EC 1.0–1.6) presets per the guide.
- Scale the manufacturer feed-chart ratio to the reservoir volume and target EC.
- Be honest: show the computed starting dose, then "measure and adjust" — never imply
  the number is exact (tap-water EC and product batch vary).

## Out of scope

- Auto-dosing hardware (that's the automation roadmap 0015).
- pH chemistry modelling — pH-Down is inherently "add a little, wait, re-measure."

## Technical sketch

- Ratios from published feed charts (Terra Aquatica / General Hydroponics Flora).
- Pure function `dose(volumeL, targetEC, tapEC, product, stage)` → `{ml per bottle}`;
  unit-tested against a couple of known chart rows.
- Let the user save "what I actually poured + resulting EC" to feed the tracker (0007).

## Open questions

- Which nutrient line will David actually buy? (Drives which feed chart to encode first.)
- Do we model EC-from-tap-water subtraction, or just display it as a caveat?

## References

- Terra Aquatica TriPart: <https://www.terraaquatica.com/mineral-fertiliser-solutions/tripart/>
- GH Flora feed charts: <https://generalhydroponics.com/pages/feedcharts/feed-charts-hub>
- Example existing calculator: <https://floraseriescalc.com/>
- In-repo: `data/herbes_hydroponie.xlsx` sheet `Reservoirs_DWC`; guide §6
