// pagina.ts — trilingual guardian page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.
// Hero: the risk matrix — contamination / leakage / flooding heat cells
// per area, with preventive actions beside it.

export const DICIONARIOS = {
  en: {
    title: "Sanitation Guardian",
    subtitle: "Protects and prevents sanitation risks: contamination, leakage and flooding, area by area.",
    shield: "Guardian shield · local only",
    matrix: "Risk matrix",
    matrixHint: "Each cell is a 0–100 risk score from the indicators you provide. Overall = 45% contamination + 25% leakage + 30% flooding.",
    area: "Area",
    contamination: "Contamination",
    leakage: "Leakage",
    flooding: "Flooding",
    overall: "Overall",
    population: "Population",
    weightedRisk: "Population-weighted risk",
    areasWatched: "Areas watched",
    activeAlerts: "Active alerts",
    highestRisk: "Highest risk",
    safest: "Safest area",
    alerts: "Alerts",
    noAlerts: "No alerts for these areas.",
    actions: "Preventive actions",
    priorityActions: "Priority actions",
    loadDemo: "Reload demo areas",
    assessTitle: "Assess your own area",
    assessHint: "Type indicators you measured or received; nothing leaves this machine.",
    fName: "Name", fPopulation: "Population",
    fWater: "Water coverage (%)", fSewage: "Sewage coverage (%)",
    fWaste: "Waste collection (%)", fDrainage: "Drainage coverage (%)",
    fTurbidity: "Turbidity (NTU)", fChlorine: "Chlorine (mg/L)",
    fColiform: "Coliform detected",
    fLoss: "Water loss (%)", fLeaks: "Leaks per km",
    fRain: "Rainfall 24h (mm)", fBlocked: "Blocked drains (%)",
    assess: "Assess area",
    result: "Result",
    error: "Could not assess. Check the values and try again.",
    loading: "Loading demo areas…",
    band_safe: "Safe", band_watch: "Watch", band_high: "High", band_critical: "Critical",
    trend_improving: "Improving", trend_stable: "Stable", trend_worsening: "Worsening", trend_unknown: "No history",
    alert_contamination: "Contamination", alert_leakage: "Leakage", alert_flooding: "Flooding",
    sev_critical: "Critical", sev_high: "High", sev_medium: "Medium", sev_low: "Low",
    act_official_water_testing: "Request official water testing for this area.",
    act_follow_official_water_guidance: "Follow official water guidance until cleared by the authority.",
    act_inspect_sewage: "Inspect sewage connections and possible cross-connections.",
    act_report_open_sewage: "Report open sewage to the sanitation utility.",
    act_repair_leaks: "Locate and repair the leaks; check pressure zones.",
    act_pipe_renewal: "Plan renewal of the oldest pipe stretches.",
    act_clear_drains: "Clear drains and check the low points before the next rain.",
    act_flood_alerts: "Follow official flood alerts and civil-defense guidance.",
    act_waste: "Improve waste collection coverage in this area.",
    act_routine: "Keep routine inspection.",
    limits: "Honest limits: this guardian only reasons over indicators you provide. It does not test water, inspect pipes or forecast floods, and it does not replace the sanitation utility, public-health authorities, civil defense or qualified professionals. In an emergency, use official channels. The demo areas are fictional.",
    footer: "ARA 1093 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
    score: "score",
    trend: "Trend",
  },
  pt: {
    title: "Guardião de Saneamento",
    subtitle: "Protege e previne riscos de saneamento: contaminação, vazamento e alagamento, área por área.",
    shield: "Escudo do guardião · só local",
    matrix: "Matriz de risco",
    matrixHint: "Cada célula é uma pontuação de risco de 0–100 a partir dos indicadores que você fornece. Geral = 45% contaminação + 25% vazamento + 30% alagamento.",
    area: "Área",
    contamination: "Contaminação",
    leakage: "Vazamento",
    flooding: "Alagamento",
    overall: "Geral",
    population: "População",
    weightedRisk: "Risco ponderado pela população",
    areasWatched: "Áreas vigiadas",
    activeAlerts: "Alertas ativos",
    highestRisk: "Maior risco",
    safest: "Área mais segura",
    alerts: "Alertas",
    noAlerts: "Nenhum alerta para estas áreas.",
    actions: "Ações preventivas",
    priorityActions: "Ações prioritárias",
    loadDemo: "Recarregar áreas da demo",
    assessTitle: "Avalie sua própria área",
    assessHint: "Digite indicadores que você mediu ou recebeu; nada sai desta máquina.",
    fName: "Nome", fPopulation: "População",
    fWater: "Cobertura de água (%)", fSewage: "Cobertura de esgoto (%)",
    fWaste: "Coleta de lixo (%)", fDrainage: "Cobertura de drenagem (%)",
    fTurbidity: "Turbidez (NTU)", fChlorine: "Cloro (mg/L)",
    fColiform: "Coliformes detectados",
    fLoss: "Perda de água (%)", fLeaks: "Vazamentos por km",
    fRain: "Chuva em 24h (mm)", fBlocked: "Bueiros entupidos (%)",
    assess: "Avaliar área",
    result: "Resultado",
    error: "Não foi possível avaliar. Confira os valores e tente de novo.",
    loading: "Carregando áreas da demo…",
    band_safe: "Segura", band_watch: "Atenção", band_high: "Alto", band_critical: "Crítico",
    trend_improving: "Melhorando", trend_stable: "Estável", trend_worsening: "Piorando", trend_unknown: "Sem histórico",
    alert_contamination: "Contaminação", alert_leakage: "Vazamento", alert_flooding: "Alagamento",
    sev_critical: "Crítico", sev_high: "Alto", sev_medium: "Médio", sev_low: "Baixo",
    act_official_water_testing: "Solicite análise oficial da água desta área.",
    act_follow_official_water_guidance: "Siga a orientação oficial sobre a água até a liberação pela autoridade.",
    act_inspect_sewage: "Inspecione ligações de esgoto e possíveis ligações cruzadas.",
    act_report_open_sewage: "Comunique o esgoto a céu aberto à concessionária de saneamento.",
    act_repair_leaks: "Localize e repare os vazamentos; confira as zonas de pressão.",
    act_pipe_renewal: "Planeje a renovação dos trechos de tubulação mais antigos.",
    act_clear_drains: "Limpe os bueiros e confira os pontos baixos antes da próxima chuva.",
    act_flood_alerts: "Acompanhe os alertas oficiais de alagamento e a defesa civil.",
    act_waste: "Melhore a cobertura da coleta de lixo nesta área.",
    act_routine: "Mantenha a inspeção de rotina.",
    limits: "Limites honestos: este guardião só raciocina sobre os indicadores que você fornece. Ele não analisa a água, não inspeciona tubulações nem prevê alagamentos, e não substitui a concessionária de saneamento, órgãos de saúde pública, defesa civil nem profissionais qualificados. Em emergência, use os canais oficiais. As áreas da demo são fictícias.",
    footer: "ARA 1093 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
    score: "pontos",
    trend: "Tendência",
  },
  es: {
    title: "Guardián de Saneamiento",
    subtitle: "Protege y previene riesgos de saneamiento: contaminación, fugas e inundación, área por área.",
    shield: "Escudo del guardián · solo local",
    matrix: "Matriz de riesgo",
    matrixHint: "Cada celda es una puntuación de riesgo de 0–100 a partir de los indicadores que proporcionas. General = 45% contaminación + 25% fugas + 30% inundación.",
    area: "Área",
    contamination: "Contaminación",
    leakage: "Fugas",
    flooding: "Inundación",
    overall: "General",
    population: "Población",
    weightedRisk: "Riesgo ponderado por población",
    areasWatched: "Áreas vigiladas",
    activeAlerts: "Alertas activas",
    highestRisk: "Mayor riesgo",
    safest: "Área más segura",
    alerts: "Alertas",
    noAlerts: "Sin alertas para estas áreas.",
    actions: "Acciones preventivas",
    priorityActions: "Acciones prioritarias",
    loadDemo: "Recargar áreas de la demo",
    assessTitle: "Evalúa tu propia área",
    assessHint: "Escribe indicadores que mediste o recibiste; nada sale de esta máquina.",
    fName: "Nombre", fPopulation: "Población",
    fWater: "Cobertura de agua (%)", fSewage: "Cobertura de alcantarillado (%)",
    fWaste: "Recolección de residuos (%)", fDrainage: "Cobertura de drenaje (%)",
    fTurbidity: "Turbidez (NTU)", fChlorine: "Cloro (mg/L)",
    fColiform: "Coliformes detectados",
    fLoss: "Pérdida de agua (%)", fLeaks: "Fugas por km",
    fRain: "Lluvia en 24h (mm)", fBlocked: "Desagües obstruidos (%)",
    assess: "Evaluar área",
    result: "Resultado",
    error: "No se pudo evaluar. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando áreas de la demo…",
    band_safe: "Segura", band_watch: "Atención", band_high: "Alto", band_critical: "Crítico",
    trend_improving: "Mejorando", trend_stable: "Estable", trend_worsening: "Empeorando", trend_unknown: "Sin historial",
    alert_contamination: "Contaminación", alert_leakage: "Fugas", alert_flooding: "Inundación",
    sev_critical: "Crítico", sev_high: "Alto", sev_medium: "Medio", sev_low: "Bajo",
    act_official_water_testing: "Solicita un análisis oficial del agua de esta área.",
    act_follow_official_water_guidance: "Sigue la orientación oficial sobre el agua hasta la autorización de la autoridad.",
    act_inspect_sewage: "Inspecciona las conexiones de alcantarillado y posibles conexiones cruzadas.",
    act_report_open_sewage: "Reporta el alcantarillado a cielo abierto a la empresa de saneamiento.",
    act_repair_leaks: "Localiza y repara las fugas; revisa las zonas de presión.",
    act_pipe_renewal: "Planifica la renovación de los tramos de tubería más antiguos.",
    act_clear_drains: "Limpia los desagües y revisa los puntos bajos antes de la próxima lluvia.",
    act_flood_alerts: "Sigue las alertas oficiales de inundación y a la defensa civil.",
    act_waste: "Mejora la cobertura de recolección de residuos en esta área.",
    act_routine: "Mantén la inspección de rutina.",
    limits: "Límites honestos: este guardián solo razona sobre los indicadores que tú proporcionas. No analiza el agua, no inspecciona tuberías ni predice inundaciones, y no reemplaza a la empresa de saneamiento, las autoridades de salud pública, la defensa civil ni a profesionales calificados. En una emergencia, usa los canales oficiales. Las áreas de la demo son ficticias.",
    footer: "ARA 1093 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
    score: "puntos",
    trend: "Tendencia",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1093 · Sanitation Guardian</title>
<style>
:root{--bg:#120608;--panel:rgba(43,18,22,.72);--panel2:rgba(56,22,27,.6);--line:#5a2730;--red:#ff5a5a;--red2:#c92a2a;--text:#fff1f1;--muted:#c99a9a;--amber:#facc15;--orange:#ff8a5c;--teal:#2dd4bf}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 88% -10%,#4a141c 0,transparent 60%),radial-gradient(700px 420px at -10% 34%,#2b1016 0,transparent 55%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{display:flex;gap:16px;align-items:center;min-width:min(100%,340px);flex:1}
.shield{flex:0 0 62px;height:72px;position:relative}
.shield:before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,90,90,.4),rgba(255,90,90,.06));border:2px solid var(--red);border-radius:14px 14px 34px 34px/14px 14px 52px 52px;box-shadow:0 0 26px rgba(255,90,90,.45)}
.shield:after{content:"";position:absolute;left:50%;top:16px;width:14px;height:34px;transform:translateX(-50%);background:var(--red);clip-path:polygon(50% 0,100% 32%,72% 100%,28% 100%,0 32%)}
h1{margin:0;font-size:clamp(28px,5vw,44px);letter-spacing:-.02em}h1 .n{color:var(--red)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--red);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:var(--red);color:#2b0608}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px;margin:24px 0}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:38px;font-weight:800;color:var(--red);line-height:1;overflow-wrap:anywhere}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
h2{font-size:20px;margin:26px 0 6px}.hint{color:var(--muted);margin:0 0 12px;line-height:1.45;max-width:820px}
.matrix-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:20px;background:var(--panel);backdrop-filter:blur(8px)}
table.matrix{border-collapse:separate;border-spacing:8px;min-width:760px;width:100%}
table.matrix th{color:#ffb3b3;font-size:13.5px;text-align:center;padding:6px 4px}
table.matrix th:first-child{text-align:left;padding-left:14px}
table.matrix td.area{padding:6px 4px 6px 14px;min-width:170px}
td.area .id{color:var(--red);font-weight:800;font-size:11.5px;letter-spacing:.12em}
td.area .name{font-weight:750;font-size:16.5px;overflow-wrap:anywhere}
td.area .meta{color:var(--muted);font-size:12.5px}
td.cell{text-align:center;border-radius:12px;padding:12px 6px;font-size:21px;font-weight:850;border:1.5px solid}
td.cell small{display:block;font-size:11px;font-weight:700;opacity:.85}
.c-safe{color:var(--teal);border-color:var(--teal);background:rgba(45,212,191,.12)}
.c-watch{color:var(--amber);border-color:var(--amber);background:rgba(250,204,21,.12)}
.c-high{color:var(--orange);border-color:var(--orange);background:rgba(255,138,92,.14)}
.c-critical{color:var(--red);border-color:var(--red);background:rgba(255,90,90,.18)}
td.overall{min-width:150px;padding:6px 14px 6px 4px}
.meter{height:10px;border-radius:99px;background:#2a1215;overflow:hidden;margin-bottom:5px}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--teal),var(--amber),var(--orange),var(--red))}
td.overall .ov{font-size:19px;font-weight:850}
.badge{display:inline-block;padding:2px 10px;border-radius:999px;font-size:11.5px;font-weight:700;border:1px solid var(--line);margin-left:7px;vertical-align:middle}
.b-safe{color:var(--teal)}.b-watch{color:var(--amber)}.b-high{color:var(--orange)}.b-critical{color:var(--red)}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:14px;align-items:start}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px}
.alerts{display:flex;flex-direction:column;gap:9px}
.alert{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;background:var(--panel);border:1px solid var(--line);border-left:5px solid var(--amber);border-radius:14px;padding:11px 15px}
.alert.critical{border-left-color:var(--red)}.alert.high{border-left-color:var(--orange)}
.alert .sev{font-weight:800}.alert .det{color:var(--muted);font-size:12.5px;overflow-wrap:anywhere}
ul.act{margin:8px 0;padding-left:20px;line-height:1.65}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input{background:#1c0a0d;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
.check{flex-direction:row;align-items:center;gap:9px;padding-top:22px}.check input{width:auto}
.btn{background:var(--red);color:#2b0608;border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--red);border:1px solid var(--red2)}
#result{margin-top:14px;white-space:pre-wrap;line-height:1.55}
.muted{color:var(--muted)}footer{margin-top:30px;color:var(--muted);font-size:13px;line-height:1.6}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="shield" aria-hidden="true"></div>
    <div><h1><span class="n">ARA 1093</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="shield"></span></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="stats" id="stats"></section>

<h2 data-i18n="matrix"></h2>
<p class="hint" data-i18n="matrixHint"></p>
<div class="matrix-wrap"><div id="matrix"><p class="muted" style="padding:16px" data-i18n="loading"></p></div></div>
<p><button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button></p>

<div class="cols">
  <section>
    <h2 data-i18n="alerts"></h2>
    <div class="alerts" id="alerts"></div>
  </section>
  <section>
    <h2 data-i18n="priorityActions"></h2>
    <div class="panel" id="actions"></div>
  </section>
</div>

<h2 data-i18n="assessTitle"></h2>
<div class="panel">
  <p class="muted" data-i18n="assessHint"></p>
  <form id="form">
    <label><span data-i18n="fName"></span><input id="f-name" value="My area"></label>
    <label><span data-i18n="fPopulation"></span><input id="f-population" type="number" step="any" value="10000"></label>
    <label><span data-i18n="fWater"></span><input id="f-water" type="number" step="any" value="88"></label>
    <label><span data-i18n="fSewage"></span><input id="f-sewage" type="number" step="any" value="64"></label>
    <label><span data-i18n="fWaste"></span><input id="f-waste" type="number" step="any" value="82"></label>
    <label><span data-i18n="fDrainage"></span><input id="f-drainage" type="number" step="any" value="58"></label>
    <label><span data-i18n="fTurbidity"></span><input id="f-turbidity" type="number" step="any" value="3.4"></label>
    <label><span data-i18n="fChlorine"></span><input id="f-chlorine" type="number" step="any" value="0.15"></label>
    <label class="check"><input id="f-coliform" type="checkbox"><span data-i18n="fColiform"></span></label>
    <label><span data-i18n="fLoss"></span><input id="f-loss" type="number" step="any" value="31"></label>
    <label><span data-i18n="fLeaks"></span><input id="f-leaks" type="number" step="any" value="1.9"></label>
    <label><span data-i18n="fRain"></span><input id="f-rain" type="number" step="any" value="62"></label>
    <label><span data-i18n="fBlocked"></span><input id="f-blocked" type="number" step="any" value="38"></label>
    <label><span>&nbsp;</span><button class="btn" type="submit" data-i18n="assess"></button></label>
  </form>
  <div id="result" aria-live="polite"></div>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1093-lang") || "en";
if (!I18N[lang]) lang = "en";
var demo = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
var ACT = {"official-water-testing":"act_official_water_testing","follow-official-water-guidance":"act_follow_official_water_guidance","inspect-sewage-connections":"act_inspect_sewage","report-open-sewage-to-utility":"act_report_open_sewage","locate-and-repair-leaks":"act_repair_leaks","plan-pipe-renewal":"act_pipe_renewal","clear-drains-and-low-points":"act_clear_drains","follow-official-flood-alerts":"act_flood_alerts","improve-waste-collection":"act_waste","routine-inspection":"act_routine"};
function cellClass(v){ return v >= 65 ? "c-critical" : v >= 45 ? "c-high" : v >= 25 ? "c-watch" : "c-safe"; }
function cell(v, label){ return '<td class="cell ' + cellClass(v) + '">' + v + '<small>' + label + '</small></td>'; }
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1093 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (!demo) return;
  var s = demo.summary;
  document.getElementById("stats").innerHTML =
    stat(s.populationWeightedRisk + "/100", t("weightedRisk")) +
    stat(s.totalPopulation, t("population")) +
    stat(s.areaCount, t("areasWatched")) +
    stat(demo.alerts.length, t("activeAlerts"));
  var head = '<tr><th>' + t("area") + '</th><th>' + t("contamination") + '</th><th>' + t("leakage") + '</th><th>' + t("flooding") + '</th><th>' + t("overall") + '</th></tr>';
  var rows = demo.areas.map(function(a){
    return '<tr><td class="area"><div class="id">' + esc(a.id) + '</div><div class="name">' + esc(a.name) + '</div>' +
      '<div class="meta">' + t("population") + ' ' + a.population + ' · ' + t("trend") + ': ' + t("trend_" + a.trend) + '</div></td>' +
      cell(a.contaminationRisk, t("contamination")) +
      cell(a.leakageRisk, t("leakage")) +
      cell(a.floodingRisk, t("flooding")) +
      '<td class="overall"><div class="meter"><i style="width:' + a.overallRisk + '%"></i></div>' +
      '<span class="ov">' + a.overallRisk + '</span><span class="badge b-' + a.band + '">' + t("band_" + a.band) + '</span></td></tr>';
  }).join("");
  document.getElementById("matrix").innerHTML = '<table class="matrix">' + head + rows + '</table>';
  document.getElementById("alerts").innerHTML = demo.alerts.length ? demo.alerts.map(function(a){
    return '<div class="alert ' + a.severity + '"><span class="sev">' + t("sev_" + a.severity) + '</span><b>' + esc(a.areaId) + ' · ' + t("alert_" + a.type) + '</b><span>' + a.score + ' ' + t("score") + '</span><span class="det">' + esc(a.detail) + '</span></div>';
  }).join("") : '<p class="muted">' + t("noAlerts") + '</p>';
  document.getElementById("actions").innerHTML =
    '<div class="muted">' + t("highestRisk") + ': <b style="color:var(--text)">' + esc(s.highestRiskAreaId) + '</b> · ' +
    t("safest") + ': <b style="color:var(--text)">' + esc(s.safestAreaId) + '</b></div>' +
    '<ul class="act">' + s.priorityActions.map(function(code){ return '<li>' + t(ACT[code] || code) + '</li>'; }).join("") + '</ul>';
}
function stat(v, k){ return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>'; }
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){ demo = d; render(); })
    .catch(function(){ document.getElementById("matrix").innerHTML = '<p class="muted" style="padding:16px">' + t("error") + '</p>'; });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1093-lang", lang); render(); });
});
document.getElementById("reload").addEventListener("click", loadDemo);
document.getElementById("form").addEventListener("submit", function(ev){
  ev.preventDefault();
  var num = function(id){ return parseFloat(document.getElementById(id).value); };
  var area = { id: "X1", name: document.getElementById("f-name").value,
    population: num("f-population"), waterCoveragePct: num("f-water"),
    sewageCoveragePct: num("f-sewage"), wasteCollectionPct: num("f-waste"),
    drainageCoveragePct: num("f-drainage"), turbidityNtu: num("f-turbidity"),
    chlorineMgL: num("f-chlorine"), coliformDetected: document.getElementById("f-coliform").checked,
    openSewageReports: 2, waterLossPct: num("f-loss"), leaksPerKm: num("f-leaks"),
    pipeAgeYears: 30, breaks30d: 2, rainfallMm24h: num("f-rain"),
    blockedDrainsPct: num("f-blocked"), lowLyingPct: 20, floodEvents5y: 1 };
  fetch("/api/assess", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ areas: [area] }) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){
      var a = d.areas[0];
      var lines = [t("result") + ": " + a.name,
        t("contamination") + ": " + a.contaminationRisk + "/100 · " + t("leakage") + ": " + a.leakageRisk + "/100 · " + t("flooding") + ": " + a.floodingRisk + "/100",
        t("overall") + ": " + a.overallRisk + "/100 (" + t("band_" + a.band) + ")",
        t("actions") + ":"];
      a.actions.forEach(function(code){ lines.push("• " + t(ACT[code] || code)); });
      document.getElementById("result").textContent = lines.join("\\n");
    })
    .catch(function(){ document.getElementById("result").textContent = t("error"); });
});
render(); loadDemo();
</script>
</body>
</html>
`;
}
