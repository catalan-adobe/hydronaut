# 0001 — Single source of truth for herb & reservoir data

| Field | Value |
| --- | --- |
| Type | `data` |
| Status | proposed |
| Effort | S–M |
| Impact | High (foundational) |
| Depends on | — |
| Enables | 0002, 0004, 0005, 0007, 0008, 0009, 0011 |

## Problem

The same herb data lives in **four** places that can drift apart:

- `apps/dashboard/herbes_dashboard.jsx` — `DEFAULT_HERBS` hardcoded (11 herbs, with
  `bac` + `tags` fields).
- `data/herbes_hydroponie.xlsx` — 5 sheets, **richer** than the app: `Herbes_1er_Cycle`,
  `Herbes_Futures`, `Reservoirs_DWC`, `Parametres_Culture`, `Historique`.
- `data/herbes_hydroponie.docx` — prose version of the same reference.
- `docs/guides/hydroponie-debutant.md` — per-herb pH/EC tables.

The dashboard's XLSX importer only reads one sheet and **drops data**: it sets
`bac: "—"` and re-guesses `tags` heuristically, so uploading the real file is worse
than the built-in defaults. Every future tool (calculators, tracker, scheduler) would
otherwise re-invent its own copy of this data.

## Proposal

Make **one canonical, version-controlled dataset** the source of truth and have every
app read it:

- `data/herbs.json` — array of herb records (name, latin, emoji, cuisine, difficulty,
  pH range, EC range, temp, light hours, propagation, notes, tags, reservoir id).
- `data/reservoirs.json` — the Bac A–F + Pot groupings (herbs, target pH, target EC,
  water temp, min volume, notes).
- `data/params.json` — the universal culture parameters (pH/EC/light/substrate targets).

Keep the human-friendly `.xlsx` as an *editing surface* if David likes editing in a
spreadsheet, but add a small `xlsx → json` export script so JSON stays the committed
truth. The guide's tables can be generated from the same JSON later.

## Why it fits Hydronaut

The whole project's premise (from the origin chat) was "a spreadsheet as source of
truth + apps that display it." This idea finishes that thought properly and unblocks
almost every other idea in this backlog.

## MVP scope

- Define a documented JSON schema (a short `data/README.md` or JSON Schema file).
- One-time convert the current XLSX into `herbs.json` / `reservoirs.json` / `params.json`.
- A `scripts/xlsx-to-json` converter (Node, uses the `xlsx` dep already present).

## Out of scope

- Rewriting the dashboard to consume it (that's 0002).
- A database/API — flat files are the right fit for a personal repo.

## Technical sketch

- Validate with a tiny schema (e.g. `zod` in the converter, or a JSON Schema + `ajv`).
- Preserve every field the XLSX has today (crucially `bac`/reservoir and real tags).
- Make cuisine tags explicit data, not regex-guessed at load time.

## Open questions

- JSON vs YAML for the committed truth? (JSON = zero deps to read in-browser.)
- Keep editing in XLSX, or switch to editing JSON directly and drop the spreadsheet?

## References

- Current importer that drops fields: `apps/dashboard/herbes_dashboard.jsx` (`handleFile`)
- Source data: `data/herbes_hydroponie.xlsx` (5 sheets)
