# Hydronaut 🌱

My personal knowledge base and tooling for indoor hydroponics — from research to running applications.

## Structure

```
hydronaut/
├── docs/              # Documentation & research
│   ├── guides/        # How-to guides, tutorials, reference material
│   └── research/      # Raw research data, links, source material
├── apps/              # Applications & tools
│   └── dashboard/     # Herb reference dashboard (React + Parcel)
├── data/              # Source/reference files (spreadsheets, documents)
└── resources/         # Screenshots, images, exports, bookmarks
```

## Getting Started

### Run the dashboard

```bash
cd apps/dashboard
npm install
npm run dev
```

Opens at `http://localhost:1235` — a searchable, filterable reference for hydroponic herbs with pH/EC parameters, difficulty ratings, and culinary pairings.

## What's Inside

- **`docs/guides/hydroponie-debutant.md`** — Complete beginner's guide to indoor hydroponic herbs (DWC, Kratky, lighting, nutrients, troubleshooting)
- **`apps/dashboard/`** — Interactive herb reference app with XLSX import, grid/table views, tag filtering
- **`data/`** — Original spreadsheets and documents the dashboard is built from

## Philosophy

This is a living project. As I learn more about hydroponics, I'll add:

- More guides (system builds, crop logs, troubleshooting journals)
- More apps (nutrient calculator, pH/EC tracker, planting schedule)
- More data (herb databases, supplier comparisons, equipment reviews)
