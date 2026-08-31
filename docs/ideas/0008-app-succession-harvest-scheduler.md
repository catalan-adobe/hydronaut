# 0008 — Succession planting & harvest scheduler

| Field | Value |
| --- | --- |
| Type | `app` |
| Status | proposed |
| Effort | M |
| Impact | Medium |
| Depends on | 0001 |
| Enables | 0009 (what's ready feeds recipes) |
| Tags | calendar, README-roadmap |

## Problem

Herbs mature at wildly different rates (basil first cut ~3–4 weeks; thyme 5–6 weeks;
lemongrass months) and some bolt or need staggered re-sowing to avoid a glut then a
gap. The README wants a "planting schedule," and without one a beginner sows everything
at once and then has three weeks of nothing followed by a wall of basil.

## Proposal

A scheduler that turns start dates + the per-herb germination and first-harvest data
(already in the guide/data) into a timeline: when to sow, transplant, and expect first
harvest per reservoir, with **succession intervals** so supply is continuous.

- **Inputs:** planned/actual start date per herb, propagation method (seed vs cutting).
- **Outputs:** a calendar/Gantt of milestones, `sow again on <date>` nudges for fast
  crops, and an exportable `.ics` so it lands in David's real calendar.

## Why it fits Hydronaut

The guide already lists germination windows and first-harvest times for every herb —
this idea just operationalizes data that's otherwise trapped in a table.

## MVP scope

- Milestone model per herb (germination range, transplant, first harvest) from the data.
- Timeline view + `.ics` export of the key dates.
- Succession suggestion for the fast, gap-prone crops (basil, chives, and later cilantro).

## Out of scope

- Yield prediction in grams; weather/season (it's indoor, year-round).

## Technical sketch

- Dates are estimates — show ranges, not false precision (guide flags this caveat).
- Pure date-math core, unit-tested; render as a simple horizontal timeline.

## Open questions

- Anchor on a single "cycle start" date, or per-herb actual start dates from the log (0007)?
- Should bolting-risk herbs (cilantro) surface a "harvest before it flowers" alert?

## References

- Guide §3 (per-herb germination + first harvest), §8 (seed vs cutting)
- Succession intervals for herbs: <https://www.johnnyseeds.com/growers-library/methods-tools-supplies/succession-planting/succession-planting-interval-chart-herbs.html>
- Seed-to-harvest countdown pattern: <https://urbanhydrospace.com/hydroponic-seed-to-harvest-calculator/>
