# ARA 1093 · Guardião de Saneamento

[English](README.md) · **Português** · [Español](README.es.md)

![Demonstração do ARA 1093 Guardião de Saneamento](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1093" width="96" align="left">

**Um escudo guardião do saneamento — risco de contaminação, vazamento
e alagamento, área por área, calculado localmente a partir de
indicadores que você fornece.**

O ARA 1093 protege e previne riscos de saneamento: você informa áreas
com cobertura de água/esgoto/lixo/drenagem, turbidez, cloro, um sinal
opcional de coliformes, relatos de esgoto a céu aberto, perda de água,
vazamentos, idade da tubulação, rompimentos, chuva, bueiros entupidos,
parcela de terreno baixo e histórico de alagamentos, e ele devolve uma
matriz de risco — pontuações de contaminação, vazamento e alagamento
(0–100) por área, risco geral, alertas com severidade e ações
preventivas. Tudo roda na sua máquina: sem conta, sem telemetria, sem
rede externa, zero dependências (só a biblioteca padrão do Node 22+).

<br clear="left">

![Página do guardião com a matriz de risco](assets/print.png)

## O que ele faz

- **Matriz de risco por área** — contaminação (lacunas de cobertura,
  turbidez, cloro fora da faixa usual de 0,2–2 mg/L, sinal de
  coliformes, esgoto a céu aberto, lacuna de coleta), vazamento (perdas
  na distribuição, vazamentos conhecidos, idade da tubulação,
  rompimentos) e alagamento (chuva, lacuna de drenagem, bueiros
  entupidos, terreno baixo, histórico), cada um de 0–100.
- **Risco geral** — 45% contaminação + 25% vazamento + 30% alagamento,
  classificado como segura / atenção / alto / crítico, com o risco
  dominante e a tendência em relação a uma leitura anterior, quando
  você a informa.
- **Alertas com severidade** — qualquer risco em 40+ gera alerta; o
  sinal de coliformes força um alerta crítico de contaminação.
  Ordenados do mais grave ao menos grave.
- **Ações preventivas** — por área e priorizadas entre áreas: análise
  oficial da água, inspeção de esgoto, reparo de vazamentos, limpeza de
  bueiros, alertas oficiais de alagamento e mais.
- **Resumo populacional** — população total, risco ponderado pela
  população, contagem de faixas e alertas, área de maior risco e a
  mais segura.
- **Página trilíngue do guardião** — interface completa em inglês
  (padrão), português e espanhol, com seletor EN/PT/ES visível e
  preferência salva em `localStorage`. O herói é a matriz de risco com
  células de calor; você também pode avaliar sua própria área no
  formulário.

![Matriz de risco por área, gerada pelo próprio agente](assets/grafico.svg)

## Exemplo real (demo determinística)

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

Avalie suas próprias áreas a partir de um arquivo JSON (veja
`exemplo/areas.json`):

```console
$ ./bin/ara1093 assess exemplo/areas.json
$ ./bin/ara1093 assess exemplo/areas.json --json
```

A entrada é um array de áreas ou `{"areas":[...]}`. Cada área precisa
de `id`, `name`, `population`, `waterCoveragePct`, `sewageCoveragePct`,
`wasteCollectionPct`, `drainageCoveragePct` (0–100), `turbidityNtu`,
`chlorineMgL`, `waterLossPct` (0–100), `leaksPerKm`, `pipeAgeYears`,
`rainfallMm24h`, `blockedDrainsPct` e `lowLyingPct` (0–100);
`coliformDetected`, `openSewageReports`, `breaks30d`, `floodEvents5y`
e `previousOverallRisk` são opcionais.

## Como rodar

Requer Node.js 22.18+ (type stripping nativo de TypeScript). Sem etapa
de instalação, sem dependências.

```console
./bin/ara1093 demo          # demo offline com áreas fictícias
./bin/ara1093 serve         # página do guardião em http://127.0.0.1:10930/
./bin/ara1093 grafico       # imprime o gráfico SVG determinístico
./bin/ara1093 --version
make test                   # node --test tests/*.test.ts
make check                  # testes + diff do gráfico + demo + exemplo
```

## API local

O servidor escuta **só** em `127.0.0.1:10930`.

| Rota | Descrição |
|---|---|
| `GET /` | Página trilíngue do guardião (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1093","porta":10930}` |
| `GET /api/demo` | Avaliação completa das 8 áreas fictícias da demo |
| `POST /api/assess` | Corpo: `{"areas":[...]}` → áreas, alertas, resumo |

Entrada inválida retorna HTTP 400 com uma mensagem de `error` clara.

## Testes

```console
make test
```

17 testes cobrem as três pontuações de risco e sua ponderação, regras
de alerta e ação, tendência, validação de entrada, determinismo da
demo e do gráfico, o contrato HTTP e a regra trilíngue (dicionários
EN/PT/ES com conjuntos de chaves idênticos, seletor + preferência
salva + inglês padrão no HTML servido, e os três READMEs linkando
entre si).

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1`, não
há CDN, telemetria, conta nem requisição externa. Os dados das suas
áreas nunca saem da máquina; a única preferência guardada é o idioma da
interface no `localStorage` do navegador.

## Limites honestos

Este guardião **não testa nada por si só**: ele não analisa a água, não
inspeciona tubulações nem prevê alagamentos — só raciocina sobre os
indicadores que você digita ou cola, com regras simples e
transparentes. Ele **não** substitui a concessionária de saneamento,
órgãos de saúde pública, defesa civil nem profissionais qualificados.
**Em emergência — alagamento, suspeita de contaminação, vazamento
grande — use os canais oficiais** e siga a orientação das autoridades
responsáveis. As áreas da demo são fictícias, com data de referência
fixa (2026-12-17).

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
