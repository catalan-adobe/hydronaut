# 0013 — Grow-journal / crop-log templates

| Field | Value |
| --- | --- |
| Type | `content` |
| Status | proposed |
| Effort | S |
| Impact | Medium |
| Depends on | — |
| Enables | 0007 (numeric log complements the narrative) |
| Tags | journaling, learning |

## Problem

The README explicitly plans "crop logs, troubleshooting journals," and the whole project
frames itself as "a living project… as I learn more, I'll add." But there's no place to
capture the *narrative* of a grow — what was tried, what went wrong, what the fix was —
so hard-won lessons (why did the mint bac crash? what fixed the yellowing?) evaporate.

## Proposal

A small set of Markdown templates + a `docs/journal/` home for them:

- **Cycle log** — one file per grow cycle: setup, herbs + reservoirs, weekly notes,
  harvests, and end-of-cycle lessons.
- **Incident report** — a short template for a problem: symptom, suspected cause (linked
  to guide §10), action taken, outcome.

## Why it fits Hydronaut

Turns the repo into a genuine lab notebook. It's the human, story-shaped counterpart to
the numeric tracker (0007), and it's the corpus that later makes the assistant (0011)
and diagnosis (0010) smarter about *this* garden specifically.

## MVP scope

- `docs/journal/TEMPLATE-cycle.md` and `docs/journal/TEMPLATE-incident.md`.
- YAML frontmatter (cycle id, start date, system, herbs) so entries stay queryable.
- Seed the first entry: "Cycle 1 — août 2026" from the existing data.

## Out of scope

- Tooling to render/aggregate journals — plain Markdown first; automate only if it earns it.

## Technical sketch

- Pure docs; frontmatter keys should match `herbs.json` / `reservoirs.json` ids so a
  future tool can cross-link readings, incidents, and herbs.

## Open questions

- French or English body text? (Guide is French; frontmatter keys stay English.)
- Fold incidents into the cycle log, or keep them as separate greppable files?

## References

- In-repo: README "Philosophy" roadmap; `Historique` sheet as a mini-precedent
- Guide §10 (incident categories to standardize the template around)
