# 0007 — Grow log & pH/EC/temp tracker (+ reminders)

| Field | Value |
| --- | --- |
| Type | `app` |
| Status | proposed |
| Effort | M–L |
| Impact | High |
| Depends on | 0001 |
| Enables | 0010 (photos), 0014 |
| Tags | tracking, README-roadmap |

## Problem

The guide's whole thesis is "pilotez par les chiffres" — measure pH/EC 2–3×/week,
renew solution every 1–2 weeks, calibrate meters every ~15 days. A beginner who doesn't
log this drifts blind: pH creeps to 7, nutrients lock out, and the first sign is yellow
leaves a week too late. The README explicitly wants a "pH/EC tracker."

## Proposal

A local-first grow log: per reservoir, record date, pH, EC, water temp, and notes;
chart the drift over time; and surface **reminders** derived from the guide's cadence
(daily pump/light check, 2–3×/week readings, 1–2 week solution renewal, quarterly deep
clean, meter calibration).

## Why it fits Hydronaut

Existing apps (Hydrofy, HydroMate, GrowVPD) are mostly mobile, subscription, and
cannabis/VPD-oriented. Hydronaut can be the **free, local-first, French, herb-and-cook
focused** version, integrated with the herb/reservoir data — with readings stored as
plain files (transparent, portable, agent-friendly per the repo's philosophy).

## MVP scope

- Add a reading (reservoir, pH, EC, temp, note) → appended to `data/log/<reservoir>.csv`
  or a `readings.json`.
- Per-reservoir trend chart with the target band shaded (from `reservoirs.json`).
- "What's due today" panel computed from last-action dates + guide cadence.
- Out-of-range flag (e.g. pH > 6.5 or water > 22 °C → Pythium warning from the guide).

## Out of scope

- Cloud sync / multi-user. IoT auto-logging is the automation roadmap (0015).

## Technical sketch

- File-based state (CSV/JSON in the repo) so entries are diffable and greppable.
- A tiny chart lib or hand-rolled SVG; keep deps minimal.
- Reminder logic is pure date math over the last-event log; unit-test it.

## Open questions

- Web app, or a CLI + Markdown journal (or both sharing the same files)?
- Do reminders need real notifications (needs PWA push / a daemon) or is an in-app
  "due" list enough to start?

## References

- Guide §4 (parameters), §9 (maintenance cadence), §10 (troubleshooting thresholds)
- Category scan: <https://hydromate.app/> · <https://www.hydrofygarden.com/>
