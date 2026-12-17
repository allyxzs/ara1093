// main.ts — CLI of ARA 1093 Sanitation Guardian (Guardião de Saneamento).
//
//   bin/ara1093 demo [--json]
//   bin/ara1093 assess exemplo/areas.json [--json]
//   bin/ara1093 grafico [file.svg]
//   bin/ara1093 serve [--porta 10930]
//   bin/ara1093 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analisar, ErroSaneamento } from "./saneamento.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1093 · Sanitation Guardian ${VERSAO}
Protects and prevents sanitation risks — local and private.

Give it areas with sanitation indicators you measured or received
(water/sewage/waste/drainage coverage, turbidity, chlorine, coliform
flag, open-sewage reports, water loss, leaks, pipe age, breaks,
rainfall, blocked drains, low-lying share, flood history) and it
returns a risk matrix: contamination, leakage and flooding scores
(0–100) per area, overall risk, alerts with severity and preventive
actions. It tests nothing by itself and does not replace the
sanitation utility, public-health authorities, civil defense or
qualified professionals. In an emergency, use official channels.

Usage:
  ./bin/ara1093 demo                          offline demo (fictional areas)
  ./bin/ara1093 demo --json                   the same demo as JSON
  ./bin/ara1093 assess exemplo/areas.json     assess areas from a JSON file
  ./bin/ara1093 assess file.json --json       full assessment as JSON
  ./bin/ara1093 grafico                       print assets/grafico.svg
  ./bin/ara1093 grafico out.svg               write the chart to out.svg
  ./bin/ara1093 serve                         guardian page at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1093 --version                     version
  ./bin/ara1093 help                          this help

Input JSON: an array of areas, or {"areas":[...]}. Each area:
  id, name, population, waterCoveragePct, sewageCoveragePct,
  wasteCollectionPct, drainageCoveragePct (all 0–100), turbidityNtu,
  chlorineMgL, waterLossPct (0–100), leaksPerKm, pipeAgeYears,
  rainfallMm24h, blockedDrainsPct, lowLyingPct (0–100), and optionally
  coliformDetected, openSewageReports, breaks30d, floodEvents5y,
  previousOverallRisk.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1093 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "assess" || cmd === "avaliar") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroSaneamento("usage: ara1093 assess <areas.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroSaneamento(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analisar(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(analise, null, 2) : relatorioDemo(analise, `assessment of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535) {
        throw new ErroSaneamento("--porta must be an integer 1..65535");
      }
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
