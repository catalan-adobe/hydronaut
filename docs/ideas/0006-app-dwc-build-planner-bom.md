# 0006 — DWC build planner & bill-of-materials

| Field | Value |
| --- | --- |
| Type | `app` |
| Status | proposed |
| Effort | M |
| Impact | High |
| Depends on | 0001, 0005 (lamp sizing) |
| Enables | — |
| Tags | planner, shopping, onboarding |

## Problem

The origin chat ended on: *"la prochaine étape naturelle serait de travailler sur le
choix du matériel et du setup concret."* That step never got built. David has a plan
for **7 grow containers** (Bac A–F + a pot) but no consolidated "here's exactly what to
buy, and what it costs" — the single biggest blocker between planning and a first grow.

## Proposal

A planner that turns the reservoir plan into a concrete, costed shopping list.

- Reads `reservoirs.json` (volumes, herbs) and computes required components: opaque
  bins, air pump + air stones (sized to total volume), net pots, clay pebbles, rockwool,
  LED(s) sized via 0005, pH/EC meters + calibration + pH-Down, seeds.
- Outputs a checkable BOM with quantities, an estimated total (guide says ~120–250 € for
  one DWC setup — scale for six reservoirs), and EU/CH supplier links.

## Why it fits Hydronaut

It's the literal "next step" the project paused on, and it's the thing that converts a
knowledge base into an actual garden. High motivation payoff.

## MVP scope

- Component rules per reservoir (e.g. air-pump L/h per bin volume, net pots per bin).
- Difficulty/priority tiers: "must-buy to start" vs "nice later" (e.g. water chiller).
- Supplier presets from the guide: Hydrozone, Growstore, Culture Indoor (FR); Kayashop,
  Ethnic World (CH). Export the list as Markdown/printable.

## Out of scope

- Live price scraping / affiliate integration — prices are estimates, verify at checkout.
- Non-DWC systems beyond the one pot (Kratky/NFT can be a later variant).

## Technical sketch

- Deterministic rules engine over the reservoir data; output a table + total range.
- Could ship as a page in the dashboard/app shell (0014) or a standalone generator.

## Open questions

- Budget ceiling? (Drives "one big shared air pump + manifold" vs several small pumps.)
- Buy all six reservoirs at once, or phase it (start with Bac A + mint, expand)?

## References

- Guide §11 "Budget de démarrage" + §2 system comparison
- In-repo: `Reservoirs_DWC` sheet (volumes + groupings)
- Origin chat screenshot: `resources/screenshots/…(1).png` ("matériel et setup concret")
