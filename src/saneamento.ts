// saneamento.ts — core of ARA 1093 Sanitation Guardian
// (Guardião de Saneamento). Pure, deterministic, offline.
//
// Turns sanitation indicators supplied by the user for each area
// (water/sewage/waste/drainage coverage, turbidity, chlorine, a
// coliform flag, open-sewage reports, water loss, leaks, pipe age,
// breaks, rainfall, blocked drains, low-lying share, flood history)
// into three 0–100 risk scores — contamination, leakage and flooding —
// an overall risk, alerts with severity and preventive actions.
//
// It does NOT test water, inspect pipes or forecast floods, and it does
// not replace the sanitation utility, public-health authorities, civil
// defense or qualified professionals. In an emergency, use official
// channels. It only reasons over the numbers it is given.

export type Severidade = "critical" | "high" | "medium" | "low";
export type TipoRisco = "contamination" | "leakage" | "flooding";
export type Faixa = "safe" | "watch" | "high" | "critical";
export type Tendencia = "improving" | "stable" | "worsening" | "unknown";

export interface AreaEntrada {
  id: string;
  name: string;
  population: number;
  waterCoveragePct: number; // 0..100 households connected to treated water
  sewageCoveragePct: number; // 0..100 connected to sewage network
  wasteCollectionPct: number; // 0..100 regular waste collection
  drainageCoveragePct: number; // 0..100 storm drainage coverage
  turbidityNtu: number; // >=0, user-measured/reported
  chlorineMgL: number; // >=0 free residual chlorine
  coliformDetected?: boolean; // user-reported lab/field flag
  openSewageReports?: number; // >=0 recent reports in the area
  waterLossPct: number; // 0..100 distribution losses
  leaksPerKm: number; // >=0 known leaks per km of network
  pipeAgeYears: number; // >=0 average pipe age
  breaks30d?: number; // >=0 pipe breaks in the last 30 days
  rainfallMm24h: number; // >=0 recent/forecast rain you supply
  blockedDrainsPct: number; // 0..100 drains blocked or silted
  lowLyingPct: number; // 0..100 share of low-lying/flood-prone ground
  floodEvents5y?: number; // >=0 flood events in the last 5 years
  previousOverallRisk?: number; // 0..100 previous reading, for trend
}

export interface Alerta {
  areaId: string;
  type: TipoRisco;
  severity: Severidade;
  score: number; // 0..100 risk score driving the severity
  detail: string; // stable machine-readable detail code + numbers
}

export interface AreaAnalisada {
  id: string;
  name: string;
  population: number;
  contaminationRisk: number;
  leakageRisk: number;
  floodingRisk: number;
  overallRisk: number; // weighted 45/25/30
  band: Faixa;
  dominantRisk: TipoRisco;
  trend: Tendencia;
  riskDelta: number | null;
  actions: string[]; // preventive action codes, most urgent first
  alerts: Alerta[];
}

export interface Resumo {
  referenceDate: string;
  areaCount: number;
  totalPopulation: number;
  populationWeightedRisk: number;
  meanRisk: number;
  bands: Record<Faixa, number>;
  alertCounts: Record<Severidade, number>;
  alertsByType: Record<TipoRisco, number>;
  highestRiskAreaId: string | null;
  safestAreaId: string | null;
  priorityActions: string[];
}

export interface Analise {
  areas: AreaAnalisada[];
  alerts: Alerta[]; // all alerts, most severe first
  summary: Resumo;
}

export class ErroSaneamento extends Error {}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const round2 = (v: number) => Math.round(v * 100) / 100;

function numero(v: unknown, campo: string, id: string): number {
  if (typeof v !== "number" || !Number.isFinite(v)) {
    throw new ErroSaneamento(`area ${id}: field "${campo}" must be a finite number`);
  }
  return v;
}

export function validarArea(raw: unknown, indice = 0): AreaEntrada {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
    throw new ErroSaneamento(`area at index ${indice} must be an object`);
  }
  const p = raw as Record<string, unknown>;
  const id = typeof p.id === "string" && p.id.trim() ? p.id.trim() : `A${indice + 1}`;
  const name = typeof p.name === "string" && p.name.trim() ? p.name.trim() : id;
  const req = (campo: string) => numero(p[campo], campo, id);
  const opt = (campo: string): number | undefined =>
    p[campo] === undefined ? undefined : numero(p[campo], campo, id);
  const area: AreaEntrada = {
    id, name,
    population: req("population"),
    waterCoveragePct: req("waterCoveragePct"),
    sewageCoveragePct: req("sewageCoveragePct"),
    wasteCollectionPct: req("wasteCollectionPct"),
    drainageCoveragePct: req("drainageCoveragePct"),
    turbidityNtu: req("turbidityNtu"),
    chlorineMgL: req("chlorineMgL"),
    coliformDetected: p.coliformDetected === true,
    openSewageReports: opt("openSewageReports"),
    waterLossPct: req("waterLossPct"),
    leaksPerKm: req("leaksPerKm"),
    pipeAgeYears: req("pipeAgeYears"),
    breaks30d: opt("breaks30d"),
    rainfallMm24h: req("rainfallMm24h"),
    blockedDrainsPct: req("blockedDrainsPct"),
    lowLyingPct: req("lowLyingPct"),
    floodEvents5y: opt("floodEvents5y"),
    previousOverallRisk: opt("previousOverallRisk"),
  };
  if (area.population <= 0) throw new ErroSaneamento(`area ${id}: population must be > 0`);
  const pct: [string, number][] = [
    ["waterCoveragePct", area.waterCoveragePct],
    ["sewageCoveragePct", area.sewageCoveragePct],
    ["wasteCollectionPct", area.wasteCollectionPct],
    ["drainageCoveragePct", area.drainageCoveragePct],
    ["waterLossPct", area.waterLossPct],
    ["blockedDrainsPct", area.blockedDrainsPct],
    ["lowLyingPct", area.lowLyingPct],
  ];
  for (const [campo, v] of pct) {
    if (v < 0 || v > 100) throw new ErroSaneamento(`area ${id}: ${campo} must be 0..100`);
  }
  const nonNeg: [string, number | undefined][] = [
    ["turbidityNtu", area.turbidityNtu], ["chlorineMgL", area.chlorineMgL],
    ["openSewageReports", area.openSewageReports], ["leaksPerKm", area.leaksPerKm],
    ["pipeAgeYears", area.pipeAgeYears], ["breaks30d", area.breaks30d],
    ["rainfallMm24h", area.rainfallMm24h], ["floodEvents5y", area.floodEvents5y],
  ];
  for (const [campo, v] of nonNeg) {
    if (v !== undefined && v < 0) throw new ErroSaneamento(`area ${id}: ${campo} must be >= 0`);
  }
  if (area.previousOverallRisk !== undefined &&
      (area.previousOverallRisk < 0 || area.previousOverallRisk > 100)) {
    throw new ErroSaneamento(`area ${id}: previousOverallRisk must be 0..100`);
  }
  return area;
}

/** Contamination risk 0..100: coverage gaps, turbidity, chlorine out of
 *  the usual 0.2–2 mg/L band, coliform flag, open sewage, waste gap. */
export function riscoContaminacao(a: AreaEntrada): number {
  const sewageGap = ((100 - a.sewageCoveragePct) / 100) * 25;
  const waterGap = ((100 - a.waterCoveragePct) / 100) * 10;
  const turbidity = clamp(a.turbidityNtu / 10, 0, 1) * 15; // 10 NTU saturates
  const chlorine = a.chlorineMgL < 0.2
    ? clamp((0.2 - a.chlorineMgL) / 0.2, 0, 1) * 15
    : a.chlorineMgL > 2 ? clamp((a.chlorineMgL - 2) / 3, 0, 1) * 8 : 0;
  const coliform = a.coliformDetected ? 20 : 0;
  const openSewage = clamp((a.openSewageReports ?? 0) / 20, 0, 1) * 10;
  const wasteGap = ((100 - a.wasteCollectionPct) / 100) * 5;
  return round2(clamp(
    sewageGap + waterGap + turbidity + chlorine + coliform + openSewage + wasteGap, 0, 100));
}

/** Leakage risk 0..100: distribution losses, known leaks, pipe age, breaks. */
export function riscoVazamento(a: AreaEntrada): number {
  const loss = clamp(a.waterLossPct / 50, 0, 1) * 35; // 50% loss saturates
  const leaks = clamp(a.leaksPerKm / 5, 0, 1) * 25;
  const age = clamp(a.pipeAgeYears / 60, 0, 1) * 20;
  const breaks = clamp((a.breaks30d ?? 0) / 10, 0, 1) * 20;
  return round2(clamp(loss + leaks + age + breaks, 0, 100));
}

/** Flooding risk 0..100: rain, drainage gap, blocked drains,
 *  low-lying share and flood history. */
export function riscoAlagamento(a: AreaEntrada): number {
  const rain = clamp(a.rainfallMm24h / 100, 0, 1) * 30; // 100 mm/24h saturates
  const drainageGap = ((100 - a.drainageCoveragePct) / 100) * 25;
  const blocked = (a.blockedDrainsPct / 100) * 20;
  const lowLying = (a.lowLyingPct / 100) * 15;
  const history = clamp((a.floodEvents5y ?? 0) / 5, 0, 1) * 10;
  return round2(clamp(rain + drainageGap + blocked + lowLying + history, 0, 100));
}

export function riscoGeral(contamination: number, leakage: number, flooding: number): number {
  return round2(clamp(contamination * 0.45 + leakage * 0.25 + flooding * 0.3, 0, 100));
}

export function faixaDe(risco: number): Faixa {
  if (risco < 25) return "safe";
  if (risco < 45) return "watch";
  if (risco < 65) return "high";
  return "critical";
}

function severidade(score: number): Severidade {
  if (score >= 80) return "critical";
  if (score >= 60) return "high";
  if (score >= 40) return "medium";
  return "low";
}

export function alertasDaArea(
  a: AreaEntrada, contamination: number, leakage: number, flooding: number,
): Alerta[] {
  const out: Alerta[] = [];
  if (a.coliformDetected || contamination >= 40) {
    const score = a.coliformDetected ? Math.max(contamination, 85) : contamination;
    out.push({ areaId: a.id, type: "contamination", severity: severidade(score), score,
      detail: `contaminationRisk=${contamination} turbidityNtu=${a.turbidityNtu} chlorineMgL=${a.chlorineMgL} coliform=${a.coliformDetected === true} sewageCoveragePct=${a.sewageCoveragePct}` });
  }
  if (leakage >= 40) {
    out.push({ areaId: a.id, type: "leakage", severity: severidade(leakage), score: leakage,
      detail: `leakageRisk=${leakage} waterLossPct=${a.waterLossPct} leaksPerKm=${a.leaksPerKm} pipeAgeYears=${a.pipeAgeYears} breaks30d=${a.breaks30d ?? 0}` });
  }
  if (flooding >= 40) {
    out.push({ areaId: a.id, type: "flooding", severity: severidade(flooding), score: flooding,
      detail: `floodingRisk=${flooding} rainfallMm24h=${a.rainfallMm24h} drainageCoveragePct=${a.drainageCoveragePct} blockedDrainsPct=${a.blockedDrainsPct}` });
  }
  return out.sort((x, y) => y.score - x.score);
}

/** Preventive action codes for one area, most urgent first. */
export function acoesDaArea(
  a: AreaEntrada, contamination: number, leakage: number, flooding: number,
): string[] {
  const actions: string[] = [];
  if (a.coliformDetected || contamination >= 65) actions.push("official-water-testing");
  if (a.coliformDetected) actions.push("follow-official-water-guidance");
  if (contamination >= 40) actions.push("inspect-sewage-connections");
  if ((a.openSewageReports ?? 0) >= 5) actions.push("report-open-sewage-to-utility");
  if (leakage >= 40) actions.push("locate-and-repair-leaks");
  if (a.pipeAgeYears >= 45 && leakage >= 30) actions.push("plan-pipe-renewal");
  if (flooding >= 40) actions.push("clear-drains-and-low-points");
  if (a.rainfallMm24h >= 60) actions.push("follow-official-flood-alerts");
  if (a.wasteCollectionPct < 80) actions.push("improve-waste-collection");
  if (actions.length === 0) actions.push("routine-inspection");
  return actions;
}

const ORDEM_SEV: Record<Severidade, number> = { critical: 0, high: 1, medium: 2, low: 3 };

export function analisar(entradas: unknown, referenceDate = "2026-12-17"): Analise {
  const lista = Array.isArray(entradas)
    ? entradas
    : (entradas as { areas?: unknown })?.areas;
  if (!Array.isArray(lista) || lista.length === 0) {
    throw new ErroSaneamento('expected a non-empty array of areas or {"areas":[...]}');
  }
  if (lista.length > 500) throw new ErroSaneamento("at most 500 areas per assessment");
  const areas = lista.map((r, i) => validarArea(r, i));
  const ids = new Set<string>();
  for (const a of areas) {
    if (ids.has(a.id)) throw new ErroSaneamento(`duplicate area id: ${a.id}`);
    ids.add(a.id);
  }
  const analisadas: AreaAnalisada[] = areas.map((a) => {
    const contaminationRisk = riscoContaminacao(a);
    const leakageRisk = riscoVazamento(a);
    const floodingRisk = riscoAlagamento(a);
    const overallRisk = riscoGeral(contaminationRisk, leakageRisk, floodingRisk);
    const risks: [TipoRisco, number][] = [
      ["contamination", contaminationRisk],
      ["leakage", leakageRisk],
      ["flooding", floodingRisk],
    ];
    const dominantRisk = [...risks].sort((x, y) => y[1] - x[1])[0][0];
    const riskDelta = a.previousOverallRisk === undefined
      ? null : round2(overallRisk - a.previousOverallRisk);
    const trend: Tendencia = riskDelta === null ? "unknown"
      : riskDelta <= -3 ? "improving" : riskDelta >= 3 ? "worsening" : "stable";
    return {
      id: a.id, name: a.name, population: a.population,
      contaminationRisk, leakageRisk, floodingRisk, overallRisk,
      band: faixaDe(overallRisk), dominantRisk, trend, riskDelta,
      actions: acoesDaArea(a, contaminationRisk, leakageRisk, floodingRisk),
      alerts: alertasDaArea(a, contaminationRisk, leakageRisk, floodingRisk),
    };
  });
  const alerts = analisadas.flatMap((a) => a.alerts)
    .sort((x, y) => ORDEM_SEV[x.severity] - ORDEM_SEV[y.severity]
      || y.score - x.score || x.areaId.localeCompare(y.areaId));
  const totalPopulation = analisadas.reduce((s, a) => s + a.population, 0);
  const populationWeightedRisk = round2(
    analisadas.reduce((s, a) => s + a.overallRisk * a.population, 0) / totalPopulation);
  const meanRisk = round2(
    analisadas.reduce((s, a) => s + a.overallRisk, 0) / analisadas.length);
  const bands: Record<Faixa, number> = { safe: 0, watch: 0, high: 0, critical: 0 };
  for (const a of analisadas) bands[a.band]++;
  const alertCounts: Record<Severidade, number> = { critical: 0, high: 0, medium: 0, low: 0 };
  const alertsByType: Record<TipoRisco, number> = { contamination: 0, leakage: 0, flooding: 0 };
  for (const al of alerts) { alertCounts[al.severity]++; alertsByType[al.type]++; }
  const riskiest = [...analisadas].sort((x, y) => y.overallRisk - x.overallRisk)[0];
  const safest = [...analisadas].sort((x, y) => x.overallRisk - y.overallRisk)[0];
  // Priority actions: walk areas from riskiest to safest, keep first sight.
  const priorityActions: string[] = [];
  for (const a of [...analisadas].sort((x, y) => y.overallRisk - x.overallRisk)) {
    for (const code of a.actions) {
      if (code !== "routine-inspection" && !priorityActions.includes(code)) {
        priorityActions.push(code);
      }
    }
  }
  if (priorityActions.length === 0) priorityActions.push("routine-inspection");
  return {
    areas: analisadas, alerts,
    summary: {
      referenceDate, areaCount: analisadas.length, totalPopulation,
      populationWeightedRisk, meanRisk, bands, alertCounts, alertsByType,
      highestRiskAreaId: riskiest?.id ?? null,
      safestAreaId: safest?.id ?? null,
      priorityActions,
    },
  };
}
