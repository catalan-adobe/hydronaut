# 💡 Hydronaut — Ideas Backlog

A menu of things we *could* build or improve for this project. Each idea lives in
its own file so it can be discussed, refined, or promoted to a spec independently.
Nothing here is committed work — it's a curated set of options.

## Naming convention

```text
docs/ideas/{NNNN}-{TYPE}-{short-description}.md
```

- **NNNN** — zero-padded sequence number (just an index, not a priority)
- **TYPE** — one of: `data`, `infra`, `app`, `feature`, `content`, `research`, `arch`

## Status legend

`proposed` → `accepted` → `in-progress` → `done` (or `parked`).
All ideas start as `proposed`. Promote one by brainstorming it into a spec under
`docs/superpowers/specs/` before implementing.

## The backlog

### Foundation (do these first — everything else leans on them)

| ID | Idea | Type | Effort | Impact |
| --- | --- | --- | --- | --- |
| 0001 | Single source of truth for herb/reservoir data | `data` | S–M | High (foundational) |
| 0002 | Dashboard tech baseline (TS, lint, tests, real data) | `infra` | M | High |
| 0003 | Ship the dashboard as an installable offline PWA | `infra` | S–M | Medium |

### Calculators (the README's roadmap)

| ID | Idea | Type | Effort | Impact |
| --- | --- | --- | --- | --- |
| 0004 | Nutrient & pH dosing calculator (per reservoir) | `app` | M | High |
| 0005 | Lighting calculator (DLI / PPFD / photoperiod) | `app` | S–M | Medium |
| 0006 | DWC build planner & bill-of-materials | `app` | M | High |

### Operations & tracking

| ID | Idea | Type | Effort | Impact |
| --- | --- | --- | --- | --- |
| 0007 | Grow log & pH/EC/temp tracker (+ reminders) | `app` | M–L | High |
| 0008 | Succession planting & harvest scheduler | `app` | M | Medium |

### Cooking — the differentiator

| ID | Idea | Type | Effort | Impact |
| --- | --- | --- | --- | --- |
| 0009 | Cuisine explorer & harvest-to-recipe | `feature` | M | High (unique) |

### AI / agent-native

| ID | Idea | Type | Effort | Impact |
| --- | --- | --- | --- | --- |
| 0010 | AI leaf-photo health diagnosis | `app` | M | Medium |
| 0011 | "Ask my garden" grounded assistant (FR) | `app` | M | Medium |

### Content & knowledge

| ID | Idea | Type | Effort | Impact |
| --- | --- | --- | --- | --- |
| 0012 | 2026 refresh of the beginner guide | `content` | S | High (accuracy) |
| 0013 | Grow-journal / crop-log templates | `content` | S | Medium |

### Strategy & future

| ID | Idea | Type | Effort | Impact |
| --- | --- | --- | --- | --- |
| 0014 | Unified Hydronaut app shell | `arch` | L | Medium |
| 0015 | Home-automation roadmap (ESP32 → dosing) | `research` | S (doc) | Medium |

## Suggested first moves

If starting today: **0001** (data foundation) → **0012** (quick, high-accuracy
content fix) → **0004** or **0009** (first genuinely useful new tool). See each
file's "Why it fits Hydronaut" section for the reasoning.
