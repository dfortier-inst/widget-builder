# NGC widget builder

A six-step internal wizard for defining a new Canvas data-and-insights widget, built from the
`NGC Widget Builder` Claude Design handoff (see `../README.md`, `../chats/`, and `../project/` at
the repo root for the original prototype and design history).

React + TypeScript + Vite, using real `@instructure/ui-*` (InstUI) components themed via a single
root-level override (`src/theme/appTheme.ts`) to match the brief's "rebrandLight (AA)" token table.

## Running locally

```sh
npm install
npm run dev
```

## Notable structure

- `src/theme/` — the one place InstUI's theme is customized (`appTheme.ts`), plus raw design
  tokens (`tokens.ts`) used by the handful of bespoke elements InstUI doesn't have a component for
  (progress track badges, purpose cards, chart glyphs).
- `src/data/` — the data source/category/sub-category/metric catalog and static option lists
  (roles, filters, take-actions, chart-recommendation rules), ported from the design's spec.
- `src/state/useWidgetBuilder.ts` — all wizard state and derived selectors/handlers.
- `src/export/` — turns wizard state into a `WidgetDefinition`, plus JSON download, Markdown copy,
  and a **stubbed** `submitWidget()` (see below).
- `src/components/steps/` — one component per wizard step.

## Widget submission is not wired up yet

There's no backend to POST a finished widget definition to yet. `src/export/submitWidget.ts` is a
stub: `Create widget` calls it, and it either no-ops (logging the definition to the console) or, if
a `VITE_WIDGET_SUBMIT_URL` environment variable is set, POSTs the JSON definition there. Until a
real destination exists, **Download JSON** and **Copy Markdown** on the review step and live
preview panel are the working hand-off mechanisms.
