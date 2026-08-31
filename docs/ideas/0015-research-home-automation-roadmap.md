# 0015 — Home-automation roadmap (ESP32 → dosing)

| Field | Value |
| --- | --- |
| Type | `research` |
| Status | proposed |
| Effort | S (as a doc); XL (if built) |
| Impact | Medium (aspirational) |
| Depends on | 0007 (a log to feed) |
| Enables | — |
| Tags | iot, future, spike |

## Problem

The guide's #1 failure mode is unattended pH/temperature drift — pH creeps for 23 hours
between manual checks, water warms and invites Pythium. The manual tracker (0007) helps,
but the endgame for a serious hobbyist is **sensors that log themselves and eventually
correct themselves**. That's a big, hardware-shaped commitment that deserves a written
plan before any spending, not an impulse buy.

## Proposal

A phased roadmap document (not an immediate build) so David has a north star and can
stop/start at any phase:

- **Phase 0 — Manual (today):** meters + tracker (0007).
- **Phase 1 — Monitoring:** ESP32 + ESPHome + Home Assistant with pH/EC/temp/water-level
  probes; auto-log readings into the tracker; alerts on out-of-range. No actuation.
- **Phase 2 — Dosing:** peristaltic pumps for pH (and maybe nutrients), DIY
  (ESPHome dosing controller) or commercial (Growee, Bluelab) — closing the loop.

## Why it fits Hydronaut

Gives the ambitious end-state a home without derailing the near-term, low-cost path.
Documents the DIY-vs-buy tradeoff honestly (a Growee is money; an ESP32 rig is time +
learning) so the choice is deliberate.

## MVP scope

- Just the roadmap doc: parts lists, rough costs, and a clear "worth it when…" for each
  phase; explicit "don't start here as a beginner" framing (guide says avoid complexity).

## Out of scope

- Actually building hardware — that's a separate, much larger project per phase.

## Technical sketch (for the doc to cover)

- Sensor reliability/calibration reality (probes drift; calibration still manual-ish).
- How auto-logged readings would flow into 0007's file-based log (MQTT → file/DB).
- Safety: dosing pumps can overshoot — interlocks, volume caps, fail-safe defaults.

## Open questions

- Is this even a goal for David, or does manual + good tooling cover it? (Confirm before
  investing research depth.)
- DIY (learning project, fits the repo's builder spirit) vs off-the-shelf (Growee)?

## References

- DIY dosing (ESPHome + ESP32): <https://github.com/diymoica/DmDose>
- ESP + Home Assistant hydro: <https://github.com/jjensn/esponics>
- Commercial auto-dosing 2026: <https://www.hydrogreenspace.com/growee-hydroponics/>
- Best dosing controllers 2026: <https://gardenplanbyai.com/knowledge/what_is_the_best_hydroponic_dosing_controller_for_home_growers_in_2026.php>
