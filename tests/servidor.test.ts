import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1093", porta: 10930 });
});

test("GET /api/demo returns the fictional assessment", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.areaCount, 8);
  assert.ok(d.alerts.length > 0);
});

test("POST /api/assess assesses user areas", async () => {
  const r = await fetch(`${baseUrl}/api/assess`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ areas: [{ id: "Z1", name: "Wet Lowland", population: 9000,
      waterCoveragePct: 80, sewageCoveragePct: 55, wasteCollectionPct: 70,
      drainageCoveragePct: 40, turbidityNtu: 5, chlorineMgL: 0.1,
      waterLossPct: 35, leaksPerKm: 2.5, pipeAgeYears: 44,
      rainfallMm24h: 80, blockedDrainsPct: 55, lowLyingPct: 60 }] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.areas[0].id, "Z1");
  assert.ok(d.alerts.some((a: { type: string }) =>
    a.type === "flooding" || a.type === "contamination"));
});

test("POST /api/assess rejects invalid JSON and invalid areas", async () => {
  const bad = await fetch(`${baseUrl}/api/assess`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/assess`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ areas: [{ id: "Z", population: -1 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1093"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
