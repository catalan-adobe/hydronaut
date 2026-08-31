# 0012 — 2026 refresh of the beginner guide

| Field | Value |
| --- | --- |
| Type | `content` |
| Status | proposed |
| Effort | S |
| Impact | High (accuracy) |
| Depends on | — |
| Enables | 0006 (supplier/kit data) |
| Tags | maintenance, accuracy |

## Problem

The guide gives specific product/buying advice that has **already gone stale**, and bad
buying advice is the most costly kind for a beginner:

- It recommends **AeroGarden** (e.g. "AeroGarden Harvest", praised for its adjustable
  light arm). But Scotts Miracle-Gro **wound the AeroGarden brand down in late 2024**;
  official "Grow Anything" pods have been out of stock since early 2025. Recommending a
  discontinued system is an active trap.
- It flags its own unverified figure ("le prix exact du kit Véritable (~299 €) n'est pas
  confirmé"). Several prices/suppliers deserve a re-check.

Meanwhile new options exist (LG's smart indoor garden shown at CES 2025; Gardyn; Rise
Gardens) that a 2026 guide should at least mention.

## Proposal

A focused fact-check-and-refresh pass on the guide's equipment, pricing, and supplier
sections — everything time-sensitive — leaving the horticultural fundamentals intact.

## Why it fits Hydronaut

Cheapest high-value idea in the backlog: a few hours of sourcing keeps the whole
knowledge base trustworthy, and it directly de-risks David's actual purchases.

## MVP scope

- Replace AeroGarden recommendations with current alternatives; add a dated "smart
  garden landscape 2026" note (post-AeroGarden).
- Re-verify the named suppliers (FR/CH) still operate and the price ranges still hold.
- Add a `last verified: <date>` line to time-sensitive sections + a `Historique` entry.

## Out of scope

- Rewriting the science (pH/EC/light) — those cite 2025 university sources and are fine.

## Technical sketch

- Prefer primary sources (retailer pages, manufacturer sites) over listicles.
- Keep the guide's honest "caveats" style; mark anything still uncertain.

## Open questions

- Keep smart-garden kits in scope at all, or steer David firmly to the DWC build (0006)
  and mention kits only for completeness?

## References

- AeroGarden wind-down: <https://indoorfoodgrower.com/best-smart-garden-2026/>
- Market/LG CES 2025 context: <https://www.emergenresearch.com/industry-report/smart-indoor-garden-market>
- In-repo: guide §2, §11, §12; `Historique` sheet
