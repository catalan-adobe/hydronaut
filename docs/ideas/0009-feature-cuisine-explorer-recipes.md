# 0009 — Cuisine explorer & harvest-to-recipe

| Field | Value |
| --- | --- |
| Type | `feature` |
| Status | proposed |
| Effort | M |
| Impact | High (unique differentiator) |
| Depends on | 0001 |
| Enables | — |
| Tags | cooking, differentiator |

## Problem

David's whole reason for growing is **cooking** — the very first message in the origin
chat was "je suis fan de cuisine." The herb data is already organized by cuisine
(Asie / Inde / Universel / Moyen-Orient) and every herb lists concrete dishes
(ciboulette → gyoza, omelettes japonaises, raïta; basilic thaï → curry vert, pho, pad
thaï). Yet the dashboard only filters — it never answers the actual question: *"my
Thai basil and mint are ready — what do I cook tonight?"*

## Proposal

Flip the data around to serve the kitchen:

- **Browse by cuisine/dish:** pick "Thaï" → see which of your herbs feed it and the
  dishes they unlock; a reverse index dish → herbs built from the existing `cuisine`
  field (near-zero new data).
- **Harvest-to-recipe:** select what's ready (or pull "ready" from the scheduler 0008)
  → suggested dishes, and optionally a full recipe.

## Why it fits Hydronaut

This is the project's **unique angle** — garden→recipe apps are a hot category, but none
are wired to *your own* cuisine-tagged herb garden. It's the feature that makes Hydronaut
personal rather than a generic hydro tool, and it's built on data that already exists.

## MVP scope

- Reverse index (dish/cuisine → herbs) generated from `herbs.json`.
- A "cuisine" view: pick a cuisine → herbs + dishes; pick herbs you have → matching dishes.
- Keep it French, matching the existing UI voice.

## Out of scope (for MVP)

- Full recipe database. Start with the dish names already in the data; recipes can be a
  stretch goal.

## Technical sketch

- MVP is pure data transformation over the existing `cuisine` strings.
- Stretch: an LLM step that writes a real recipe grounded in "herbs you have + a chosen
  dish" (fits the repo's agent-native philosophy) — with the herb list as hard context.

## Open questions

- Curated dish list (deterministic, offline) vs LLM-generated recipes (richer, needs a
  key/online)? Could offer both: browse offline, "generate recipe" online.
- Structure dishes as first-class data now (idea 0001 schema), or keep parsing the free-
  text `cuisine` field for the MVP?

## References

- In-repo: `herbs.json` `cuisine` field; dashboard `TAG_META` (Asie/Inde/Universel/M-O)
- Category examples: <https://thehomegrown.app/> · <https://growmorecookmore.com/>
