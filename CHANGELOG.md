# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1093 Sanitation Guardian (Guardião de Saneamento),
  family 10xx Mundo Físico & Ambiente.
- Risk matrix per area: contamination, leakage and flooding scores
  (0–100) from coverage, water-quality, network and drainage indicators,
  overall risk (45/25/30), band, dominant risk, trend, alerts with
  severity and preventive actions, population-weighted summary.
- CLI: `demo`, `assess <areas.json>`, `grafico`, `serve`, `--version`.
- Local API on 127.0.0.1:10930 (`/api/health`, `/api/demo`,
  `POST /api/assess`) and a trilingual guardian page (EN default,
  PT, ES) with a saved language preference.
- Deterministic demo (8 fictional areas, 2026-12-17) and chart.
