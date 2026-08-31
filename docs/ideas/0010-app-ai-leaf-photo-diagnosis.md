# 0010 — AI leaf-photo health diagnosis

| Field | Value |
| --- | --- |
| Type | `app` |
| Status | proposed |
| Effort | M |
| Impact | Medium |
| Depends on | 0001 |
| Enables | — |
| Tags | ai, vision, troubleshooting |

## Problem

The guide's §10 is a rich troubleshooting reference (Pythium root rot, algae, N/Fe/S
deficiencies, bolting, pests, basil downy mildew) — but a panicking beginner staring at
a yellowing leaf has to *read* all of it and self-diagnose. The guide even warns that
most "deficiencies" are actually pH lockout, which is easy to misjudge by eye.

## Proposal

Upload/drag a photo of a leaf or reservoir → an LLM with vision returns a diagnosis
**grounded in the repo's own guide**: the likely issue, the guide's recommended action,
and the "check pH first" caveat where relevant.

## Why it fits Hydronaut

Fits the repo's agent-native philosophy (an outcome an agent can deliver), reuses the
guide as the knowledge base so answers stay consistent with everything else, and turns
§10 from a wall of text into a two-tap answer.

## MVP scope

- A single "diagnose this photo" flow (drag image → structured result).
- Prompt grounded in guide §10 + the herb's known targets from `herbs.json`.
- Always return the guide's first-line action + a "when to worry" threshold, in French.

## Out of scope

- Training a custom CV model (YOLOv8-style). LLM vision is the pragmatic MVP; a trained
  model is a much larger, later research effort.
- Auto-actions — it advises, the human acts.

## Technical sketch

- Thin wrapper: image + a system prompt built from the guide's troubleshooting section.
- Return structured JSON (issue, confidence, action, guide-section link) so the UI can
  render consistently and log the diagnosis into the grow journal (0013).
- Be explicit about uncertainty; never assert a diagnosis as fact.

## Open questions

- Which model/provider, and is an API key acceptable for a personal tool? (Or run only
  when online, degrade gracefully offline.)
- Store diagnosed photos in the repo (grow-journal evidence) or keep them local-only?

## References

- In-repo: guide §10 "Problèmes courants et solutions"
- State of the art (custom models): <https://www.sciencedirect.com/science/article/abs/pii/S0168945226000014>
