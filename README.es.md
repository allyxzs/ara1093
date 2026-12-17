# ARA 1093 · Guardián de Saneamiento

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demostración del ARA 1093 Guardián de Saneamiento](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo del ARA 1093" width="96" align="left">

**Un escudo guardián del saneamiento — riesgo de contaminación, fugas
e inundación, área por área, calculado localmente a partir de
indicadores que tú proporcionas.**

El ARA 1093 protege y previene riesgos de saneamiento: le das áreas
con cobertura de agua/alcantarillado/residuos/drenaje, turbidez, cloro,
una señal opcional de coliformes, reportes de alcantarillado a cielo
abierto, pérdida de agua, fugas, edad de las tuberías, roturas, lluvia,
desagües obstruidos, proporción de terreno bajo e historial de
inundaciones, y devuelve una matriz de riesgo — puntuaciones de
contaminación, fugas e inundación (0–100) por área, riesgo general,
alertas con severidad y acciones preventivas. Todo funciona en tu
máquina: sin cuenta, sin telemetría, sin red externa, cero dependencias
(solo la biblioteca estándar de Node 22+).

<br clear="left">

![Página del guardián con la matriz de riesgo](assets/print.png)

## Qué hace

- **Matriz de riesgo por área** — contaminación (brechas de cobertura,
  turbidez, cloro fuera del rango habitual de 0,2–2 mg/L, señal de
  coliformes, alcantarillado a cielo abierto, brecha de recolección),
  fugas (pérdidas en la distribución, fugas conocidas, edad de las
  tuberías, roturas) e inundación (lluvia, brecha de drenaje, desagües
  obstruidos, terreno bajo, historial), cada una de 0–100.
- **Riesgo general** — 45% contaminación + 25% fugas + 30% inundación,
  clasificado como segura / atención / alto / crítico, con el riesgo
  dominante y la tendencia frente a una lectura anterior, cuando la
  proporcionas.
- **Alertas con severidad** — cualquier riesgo en 40+ genera una
  alerta; la señal de coliformes fuerza una alerta crítica de
  contaminación. Ordenadas de la más grave a la menos grave.
- **Acciones preventivas** — por área y priorizadas entre áreas:
  análisis oficial del agua, inspección del alcantarillado, reparación
  de fugas, limpieza de desagües, alertas oficiales de inundación y
  más.
- **Resumen poblacional** — población total, riesgo ponderado por
  población, conteo de bandas y alertas, área de mayor riesgo y la
  más segura.
- **Página trilingüe del guardián** — interfaz completa en inglés (por
  defecto), portugués y español, con selector EN/PT/ES visible y
  preferencia guardada en `localStorage`. El héroe es la matriz de
  riesgo con celdas de calor; también puedes evaluar tu propia área en
  el formulario.

![Matriz de riesgo por área, generada por el propio agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

```console
$ ./bin/ara1093 demo
ARA 1093 Sanitation Guardian — demo (fictional areas) (2026-12-17)
Areas: 8 · Population: 109350 · Population-weighted risk: 35.05/100
Bands: safe 3 · watch 3 · high 2 · critical 0

Risk matrix (contamination / leakage / flooding → overall):
  A1  Hillcrest        contam    2.8  leak   17.8  flood   11.5  overall   9.16  safe     improving
  A2  Riverside        contam     12  leak  36.97  flood   64.8  overall  34.08  watch    improving
  B1  Old Town         contam   7.15  leak  88.53  flood   24.4  overall  32.67  watch    stable
  B2  Low Market       contam   70.2  leak  56.27  flood  52.45  overall  61.39  high     worsening
  ...
Alerts: 9 (critical 2, high 3, medium 4, low 0)
  [critical] B1 leakage score=88.53 leakageRisk=88.53 waterLossPct=46 leaksPerKm=4.2 pipeAgeYears=58 breaks30d=8
  [critical] B2 contamination score=85 contaminationRisk=70.2 turbidityNtu=7.8 chlorineMgL=0.05 coliform=true sewageCoveragePct=44
  ...
Highest risk: B2 · Safest: D1
```

Evalúa tus propias áreas desde un archivo JSON (mira
`exemplo/areas.json`):

```console
$ ./bin/ara1093 assess exemplo/areas.json
$ ./bin/ara1093 assess exemplo/areas.json --json
```

La entrada es un array de áreas o `{"areas":[...]}`. Cada área
necesita `id`, `name`, `population`, `waterCoveragePct`,
`sewageCoveragePct`, `wasteCollectionPct`, `drainageCoveragePct`
(0–100), `turbidityNtu`, `chlorineMgL`, `waterLossPct` (0–100),
`leaksPerKm`, `pipeAgeYears`, `rainfallMm24h`, `blockedDrainsPct` y
`lowLyingPct` (0–100); `coliformDetected`, `openSewageReports`,
`breaks30d`, `floodEvents5y` y `previousOverallRisk` son opcionales.

## Cómo ejecutar

Requiere Node.js 22.18+ (type stripping nativo de TypeScript). Sin paso
de instalación, sin dependencias.

```console
./bin/ara1093 demo          # demo offline con áreas ficticias
./bin/ara1093 serve         # página del guardián en http://127.0.0.1:10930/
./bin/ara1093 grafico       # imprime el gráfico SVG determinístico
./bin/ara1093 --version
make test                   # node --test tests/*.test.ts
make check                  # tests + diff del gráfico + demo + ejemplo
```

## API local

El servidor escucha **solo** en `127.0.0.1:10930`.

| Ruta | Descripción |
|---|---|
| `GET /` | Página trilingüe del guardián (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1093","porta":10930}` |
| `GET /api/demo` | Evaluación completa de las 8 áreas ficticias de la demo |
| `POST /api/assess` | Cuerpo: `{"areas":[...]}` → áreas, alertas, resumen |

La entrada inválida devuelve HTTP 400 con un mensaje de `error` claro.

## Tests

```console
make test
```

17 tests cubren las tres puntuaciones de riesgo y su ponderación,
reglas de alerta y acción, tendencia, validación de entrada,
determinismo de la demo y del gráfico, el contrato HTTP y la regla
trilingüe (diccionarios EN/PT/ES con conjuntos de claves idénticos,
selector + preferencia guardada + inglés por defecto en el HTML
servido, y los tres README enlazándose entre sí).

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1`,
no hay CDN, telemetría, cuenta ni solicitud externa. Los datos de tus
áreas nunca salen de la máquina; la única preferencia guardada es el
idioma de la interfaz en el `localStorage` del navegador.

## Límites honestos

Este guardián **no prueba nada por sí solo**: no analiza el agua, no
inspecciona tuberías ni predice inundaciones — solo razona sobre los
indicadores que escribes o pegas, con reglas simples y transparentes.
**No** reemplaza a la empresa de saneamiento, las autoridades de salud
pública, la defensa civil ni a profesionales calificados. **En una
emergencia — inundación, sospecha de contaminación, una fuga grande —
usa los canales oficiales** y sigue la orientación de las autoridades
responsables. Las áreas de la demo son ficticias, con fecha de
referencia fija (2026-12-17).

## Licencia

MIT © 2026 allyxzs — mira [LICENSE](LICENSE).
