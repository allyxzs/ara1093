// demo.ts — deterministic offline demo: 8 fictional areas, fixed date.
import { analisar } from "./saneamento.ts";
import type { Analise, AreaEntrada } from "./saneamento.ts";

export const DATA_REFERENCIA = "2026-12-17";

export const AREAS_DEMO: AreaEntrada[] = [
  { id: "A1", name: "Hillcrest", population: 12400, waterCoveragePct: 98, sewageCoveragePct: 95, wasteCollectionPct: 97, drainageCoveragePct: 90, turbidityNtu: 0.8, chlorineMgL: 0.7, openSewageReports: 0, waterLossPct: 14, leaksPerKm: 0.4, pipeAgeYears: 18, breaks30d: 0, rainfallMm24h: 22, blockedDrainsPct: 6, lowLyingPct: 8, floodEvents5y: 0, previousOverallRisk: 16 },
  { id: "A2", name: "Riverside", population: 18900, waterCoveragePct: 92, sewageCoveragePct: 78, wasteCollectionPct: 88, drainageCoveragePct: 52, turbidityNtu: 2.4, chlorineMgL: 0.4, openSewageReports: 3, waterLossPct: 24, leaksPerKm: 1.1, pipeAgeYears: 32, breaks30d: 2, rainfallMm24h: 86, blockedDrainsPct: 44, lowLyingPct: 68, floodEvents5y: 4, previousOverallRisk: 38 },
  { id: "B1", name: "Old Town", population: 15200, waterCoveragePct: 96, sewageCoveragePct: 88, wasteCollectionPct: 93, drainageCoveragePct: 74, turbidityNtu: 1.6, chlorineMgL: 0.5, openSewageReports: 2, waterLossPct: 46, leaksPerKm: 4.2, pipeAgeYears: 58, breaks30d: 8, rainfallMm24h: 30, blockedDrainsPct: 18, lowLyingPct: 22, floodEvents5y: 1, previousOverallRisk: 34 },
  { id: "B2", name: "Low Market", population: 21300, waterCoveragePct: 71, sewageCoveragePct: 44, wasteCollectionPct: 63, drainageCoveragePct: 48, turbidityNtu: 7.8, chlorineMgL: 0.05, coliformDetected: true, openSewageReports: 17, waterLossPct: 33, leaksPerKm: 2.3, pipeAgeYears: 41, breaks30d: 4, rainfallMm24h: 54, blockedDrainsPct: 51, lowLyingPct: 47, floodEvents5y: 3, previousOverallRisk: 55 },
  { id: "C1", name: "North Heights", population: 9800, waterCoveragePct: 94, sewageCoveragePct: 86, wasteCollectionPct: 91, drainageCoveragePct: 79, turbidityNtu: 1.9, chlorineMgL: 0.3, openSewageReports: 1, waterLossPct: 27, leaksPerKm: 1.4, pipeAgeYears: 36, breaks30d: 2, rainfallMm24h: 41, blockedDrainsPct: 22, lowLyingPct: 18, floodEvents5y: 1 },
  { id: "C2", name: "Canal District", population: 16750, waterCoveragePct: 84, sewageCoveragePct: 61, wasteCollectionPct: 76, drainageCoveragePct: 41, turbidityNtu: 4.6, chlorineMgL: 0.12, openSewageReports: 9, waterLossPct: 29, leaksPerKm: 1.8, pipeAgeYears: 39, breaks30d: 3, rainfallMm24h: 73, blockedDrainsPct: 58, lowLyingPct: 61, floodEvents5y: 5, previousOverallRisk: 47 },
  { id: "D1", name: "Garden Suburb", population: 8600, waterCoveragePct: 99, sewageCoveragePct: 97, wasteCollectionPct: 98, drainageCoveragePct: 93, turbidityNtu: 0.5, chlorineMgL: 0.8, openSewageReports: 0, waterLossPct: 11, leaksPerKm: 0.2, pipeAgeYears: 12, breaks30d: 0, rainfallMm24h: 18, blockedDrainsPct: 4, lowLyingPct: 5, floodEvents5y: 0, previousOverallRisk: 11 },
  { id: "D2", name: "Industrial Edge", population: 6400, waterCoveragePct: 89, sewageCoveragePct: 72, wasteCollectionPct: 81, drainageCoveragePct: 66, turbidityNtu: 3.8, chlorineMgL: 2.6, openSewageReports: 5, waterLossPct: 38, leaksPerKm: 3.1, pipeAgeYears: 49, breaks30d: 6, rainfallMm24h: 36, blockedDrainsPct: 29, lowLyingPct: 31, floodEvents5y: 2, previousOverallRisk: 40 },
];

export function executarDemo(): Analise {
  return analisar(AREAS_DEMO, DATA_REFERENCIA);
}

export function relatorioDemo(a: Analise = executarDemo(), titulo = "demo (fictional areas)"): string {
  const s = a.summary;
  const lines = [
    `ARA 1093 Sanitation Guardian — ${titulo} (${s.referenceDate})`,
    `Areas: ${s.areaCount} · Population: ${s.totalPopulation} · Population-weighted risk: ${s.populationWeightedRisk}/100`,
    `Bands: safe ${s.bands.safe} · watch ${s.bands.watch} · high ${s.bands.high} · critical ${s.bands.critical}`,
    "",
    "Risk matrix (contamination / leakage / flooding → overall):",
    ...a.areas.map((x) =>
      `  ${x.id.padEnd(3)} ${x.name.padEnd(16)} contam ${String(x.contaminationRisk).padStart(6)}  leak ${String(x.leakageRisk).padStart(6)}  flood ${String(x.floodingRisk).padStart(6)}  overall ${String(x.overallRisk).padStart(6)}  ${x.band.padEnd(8)} ${x.trend}`),
    "",
    `Alerts: ${a.alerts.length} (critical ${s.alertCounts.critical}, high ${s.alertCounts.high}, medium ${s.alertCounts.medium}, low ${s.alertCounts.low})`,
    ...a.alerts.map((al) => `  [${al.severity}] ${al.areaId} ${al.type} score=${al.score} ${al.detail}`),
    "",
    `Highest risk: ${s.highestRiskAreaId} · Safest: ${s.safestAreaId}`,
    `Priority actions: ${s.priorityActions.join(", ")}`,
    "Note: indicators supplied by you (fictional in the demo) — this",
    "does not replace the sanitation utility, public-health authorities,",
    "civil defense or qualified professionals. In an emergency, use",
    "official channels.",
  ];
  return lines.join("\n") + "\n";
}
