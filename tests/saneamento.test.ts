import { test } from "node:test";
import assert from "node:assert/strict";
import {
  analisar, riscoContaminacao, riscoVazamento, riscoAlagamento,
  riscoGeral, faixaDe, ErroSaneamento,
} from "../src/saneamento.ts";
import { executarDemo, AREAS_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const base = {
  id: "X", name: "X", population: 10000, waterCoveragePct: 99,
  sewageCoveragePct: 97, wasteCollectionPct: 98, drainageCoveragePct: 95,
  turbidityNtu: 0.5, chlorineMgL: 0.8, openSewageReports: 0,
  waterLossPct: 10, leaksPerKm: 0.2, pipeAgeYears: 10, breaks30d: 0,
  rainfallMm24h: 15, blockedDrainsPct: 3, lowLyingPct: 5, floodEvents5y: 0,
};

test("healthy area scores low on all three risks; degraded area scores high", () => {
  assert.ok(riscoContaminacao(base) < 5);
  assert.ok(riscoVazamento(base) < 15);
  assert.ok(riscoAlagamento(base) < 12);
  const bad = { ...base, waterCoveragePct: 50, sewageCoveragePct: 25,
    wasteCollectionPct: 55, drainageCoveragePct: 20, turbidityNtu: 9,
    chlorineMgL: 0.02, coliformDetected: true, openSewageReports: 20,
    waterLossPct: 48, leaksPerKm: 4.8, pipeAgeYears: 58, breaks30d: 9,
    rainfallMm24h: 100, blockedDrainsPct: 90, lowLyingPct: 90, floodEvents5y: 5 };
  assert.ok(riscoContaminacao(bad) >= 80);
  assert.ok(riscoVazamento(bad) >= 85);
  assert.ok(riscoAlagamento(bad) >= 85);
  assert.equal(faixaDe(riscoGeral(
    riscoContaminacao(bad), riscoVazamento(bad), riscoAlagamento(bad))), "critical");
  assert.equal(faixaDe(10), "safe");
  assert.equal(faixaDe(30), "watch");
  assert.equal(faixaDe(50), "high");
});

test("chlorine out of band and coliform flag raise contamination", () => {
  const low = { ...base, chlorineMgL: 0 };
  const high = { ...base, chlorineMgL: 4 };
  assert.ok(riscoContaminacao(low) > riscoContaminacao(base));
  assert.ok(riscoContaminacao(high) > riscoContaminacao(base));
  assert.ok(riscoContaminacao({ ...base, coliformDetected: true })
    >= riscoContaminacao(base) + 20);
});

test("overall risk is the 45/25/30 weighted mean", () => {
  assert.equal(riscoGeral(100, 0, 0), 45);
  assert.equal(riscoGeral(0, 100, 0), 25);
  assert.equal(riscoGeral(0, 0, 100), 30);
  assert.equal(riscoGeral(70.2, 56.27, 52.45), 61.39);
});

test("demo: 8 areas, summary consistent, alerts sorted by severity", () => {
  const a = executarDemo();
  assert.equal(a.summary.areaCount, 8);
  assert.equal(a.summary.referenceDate, "2026-12-17");
  const bands = Object.values(a.summary.bands).reduce((s, v) => s + v, 0);
  assert.equal(bands, 8);
  assert.equal(a.summary.totalPopulation,
    AREAS_DEMO.reduce((s, x) => s + x.population, 0));
  assert.ok(a.summary.populationWeightedRisk > 0
    && a.summary.populationWeightedRisk <= 100);
  assert.equal(a.alerts[0].severity, "critical");
  assert.equal(a.summary.highestRiskAreaId, "B2"); // coliform + coverage gaps
  assert.equal(a.summary.safestAreaId, "D1");
});

test("alert rules: contamination, leakage and flooding fire on demo areas", () => {
  const a = executarDemo();
  const byArea = (id: string) => a.areas.find((x) => x.id === id)!.alerts.map((x) => x.type);
  assert.ok(byArea("B2").includes("contamination"));
  assert.ok(byArea("B1").includes("leakage"));
  assert.ok(byArea("A2").includes("flooding"));
  assert.deepEqual(byArea("D1"), []);
  const b2 = a.areas.find((x) => x.id === "B2")!;
  assert.equal(b2.dominantRisk, "contamination");
  assert.ok(b2.actions.includes("official-water-testing"));
  assert.ok(b2.actions.includes("follow-official-water-guidance"));
  assert.ok(a.summary.priorityActions.includes("clear-drains-and-low-points"));
  assert.ok(a.summary.priorityActions.includes("locate-and-repair-leaks"));
});

test("trend from previous overall risk", () => {
  const a = executarDemo();
  assert.equal(a.areas.find((x) => x.id === "B2")!.trend, "worsening");
  assert.equal(a.areas.find((x) => x.id === "D1")!.trend, "improving");
  assert.equal(a.areas.find((x) => x.id === "C1")!.trend, "unknown");
  const noHistory = analisar([{ ...base }]);
  assert.equal(noHistory.areas[0].trend, "unknown");
  assert.deepEqual(noHistory.areas[0].actions, ["routine-inspection"]);
});

test("validation rejects bad input with clear errors", () => {
  assert.throws(() => analisar([]), ErroSaneamento);
  assert.throws(() => analisar([{ ...base, sewageCoveragePct: 140 }]), /sewageCoveragePct/);
  assert.throws(() => analisar([{ ...base, population: 0 }]), /population/);
  assert.throws(() => analisar([{ ...base, rainfallMm24h: -5 }]), /rainfallMm24h/);
  assert.throws(() => analisar([base, base]), /duplicate/);
  assert.throws(() => analisar([{ id: "Y" }]), ErroSaneamento);
  assert.throws(() => analisar("nope"), ErroSaneamento);
});

test("accepts {areas:[...]} wrapper and is deterministic", () => {
  const a = analisar({ areas: AREAS_DEMO });
  const b = analisar({ areas: AREAS_DEMO });
  assert.deepEqual(a, b);
});

test("grafico is deterministic SVG with the risk matrix", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.startsWith("<svg"));
  for (const x of AREAS_DEMO) assert.ok(svg.includes(x.id));
  for (const col of ["Contamination", "Leakage", "Flooding", "Overall risk"]) {
    assert.ok(svg.includes(col), col);
  }
});
