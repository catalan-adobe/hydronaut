# 0011 — "Ask my garden" grounded assistant (FR)

| Field | Value |
| --- | --- |
| Type | `app` |
| Status | proposed |
| Effort | M |
| Impact | Medium |
| Depends on | 0001 |
| Enables | — |
| Tags | ai, assistant, french |

## Problem

The knowledge is all here — a 264-line guide plus structured per-herb and per-reservoir
data — but answering a specific question ("quel EC pour la menthe ?", "mes feuilles de
basilic jaunissent, quoi faire ?", "quand renouveler le Bac A ?") means hunting through
files. The origin chat *was* exactly this Q&A loop with Claude, until David hit usage
limits and moved local.

## Proposal

A small assistant grounded **only** in this repo's guide + data, answering in French
with citations to the relevant guide section — a local continuation of the conversation
that started the project.

## Why it fits Hydronaut

Recreates the project's original value (ask an expert, get grounded answers) but
self-contained, consistent with the committed knowledge, and not subject to a chat
service's limits. Pure agent-native.

## MVP scope

- Load guide + `herbs.json` + `reservoirs.json` + `params.json` as grounded context.
- Answer in French, cite the guide section, refuse/flag when the repo doesn't cover it.
- CLI first (cheapest), or a chat panel in the app shell (0014).

## Out of scope

- General web browsing / open-ended chat — it's deliberately scoped to *this* garden.

## Technical sketch

- The corpus is small enough to stuff directly into context — no vector DB needed to
  start (skip RAG infra until it's actually necessary; YAGNI).
- Optionally read the grow log (0007) so it can answer "is my Bac A due for a change?"
  from real data, not just the guide.

## Open questions

- Provider/model + key handling for a personal tool (online-only, degrade offline).
- Answer strictly from the repo, or allow "the guide doesn't say, but generally…" with a
  clear label separating grounded vs general knowledge?

## References

- In-repo corpus: `docs/guides/hydroponie-debutant.md`, `data/*.json` (after 0001)
- Origin: `resources/screenshots/…(4).png` (the original grounded Q&A loop)
