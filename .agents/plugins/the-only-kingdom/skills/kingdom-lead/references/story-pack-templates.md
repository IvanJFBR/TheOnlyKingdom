# Templates de Story Pack (Fase 0 — Antes do GitHub)

Salve cada arco em `docs/story/<slug-arco>/` com 3 arquivos enxutos e objetivos.
Mantenha `docs/story/lore-index.md` com **no máximo 3–5 linhas por arco** para consulta barata em sessões futuras.

---

## 1. `docs/story/<slug-arco>/narrative.md`

```markdown
# Arco: <Nome do Arco>
- **Slug:** `<slug-arco>`
- **Reinos / Facções envolvidas:** <lista curta>
- **Pré-requisitos narrativos:** <switches/eventos anteriores ou "Início">

## Resumo Executivo (≤ 10 linhas)
<Objetivo dramático do arco, conflito central e desfecho.>

## Personagens-Chave
| Nome | Papel | Visual/Sprite (se definido) | Motivação / Notas |
| :--- | :--- | :--- | :--- |
| ... | ... | ... | ... |

## Estados Globais do Arco (Switches & Variáveis)
- `SW_<ARCO>_INICIADO` (ID reservado: `#?`) — ativada quando...
- `SW_<ARCO>_CONCLUIDO` (ID reservado: `#?`) — ativada quando...
- `VAR_<ARCO>_PROGRESSO` (ID reservado: `#?`) — `0=não iniciado, 1=..., 2=...`

## Decisões & Consequências
- **Escolha A:** ... → efeito em switch/item/diálogo.
```

---

## 2. `docs/story/<slug-arco>/regions.md` — Blueprint de Mapas (documento permanente)

> Este arquivo alimenta diretamente as **Issues da Wave 2 (Mapas)** e é o **registro permanente** de cada mapa.
> **Objetivo duplo:** (1) servir de especificação suficiente para construir o mapa no RMMZ; (2) permitir **recriar o mapa do zero com outro tileset** (migração futura de assets, ex.: Winlu) sem depender dos tileIds atuais.

### Regras do Blueprint
- **Extrair + enriquecer:** partir da descrição do texto narrativo e completar o que faltar para ser construível (dimensões, zonas com coordenadas, terreno por zona, marcos, conexões, caminhos obrigatórios, clima). Marcar como `[inferido]` o que não veio do texto do usuário.
- **Parte A é agnóstica de assets:** descrever em termos semânticos ("planície verde", "rio de 2–3 tiles", "ponte de pedra", "castelo murado"), nunca por tileId ou nome de folha.
- **Parte B (As-Built) é descartável na migração:** tileset, tileIds e desvios ficam isolados nela.
- **Atualização obrigatória:** após o QA aprovar o mapa, o Especialista atualiza a Parte B com coordenadas reais, desvios do plano e evidências (renders). Na Wave 3, registra os eventos criados.

```markdown
# Regiões e Mapas — <Nome do Arco>

## Mapa: <Nome do Mapa> (`MapXXX`)

### Parte A — Blueprint Agnóstico (fonte para recriar)
- **Propósito narrativo:** <o que acontece aqui, em qual ato, por que o jogador vem>
- **Fonte no texto:** <trecho/seção da narrativa de origem> · **Itens inferidos:** marcados `[inferido]`
- **Dimensões:** `<L>x<A>` tiles · **Tipo:** <mundo | exterior | interior | calabouço>
- **Clima / atmosfera / iluminação / BGM sugerida:** <ex.: vila medieval tranquila, manhã, música pastoral>

#### Zonas (coordenadas aproximadas em tiles)
| Zona | Área `(x1–x2, y1–y2)` | Terreno / vegetação | Elementos marcantes |
| :--- | :---: | :--- | :--- |
| Norte | `(0–40, 0–12)` | floresta densa | lago pequeno a NE |

#### Pontos de Interesse & Conexões
| Ponto | Coordenada | Descrição semântica | Função / Destino |
| :--- | :---: | :--- | :--- |
| Entrada Sul | `(x, y)` | estrada de terra, 2 tiles | Transfer ↔ `MapYYY (x2, y2)` |

#### Passabilidade & Regras
- Caminhos obrigatórios: <A → B → C>, todos a pé, sem bloqueio.
- Áreas bloqueadas: <água, muros, penhascos>; copas/telhados acima do jogador.
- Regiões (camada 5): <IDs e significado>.
- **Não colocar:** <o que deve ficar vazio/genérico até atos futuros>.

### Parte B — As-Built (implementação atual; descartável na migração)
- **Tileset:** `<id/nome>` · **Construído em:** Issue `#N` · commit `<hash>`
- **Coordenadas reais dos POIs:** <lista>
- **Desvios em relação à Parte A:** <lista ou "nenhum">
- **Eventos (Wave 3):** <EVxxx nome (x,y) — função>
- **Evidências:** <caminhos dos renders inspecionados>
```

---

## 3. `docs/story/<slug-arco>/scenes.md`

> Este arquivo alimenta diretamente as **Issues da Wave 3 (Cenas & Eventos)**.

```markdown
# Cenas e Diálogos — <Nome do Arco>

## Cena 01: <Título da Cena>
- **Mapa:** `MapXXX` | **Posição/Trigger:** `(x, y)` — `Action Button` / `Player Touch` / `Autorun`
- **Condição de ativação:** <ex.: `SW_ARCO_INICIADO == OFF`>
- **Participantes / NPCs:** <Nome + sprite/face se aplicável>

### Fluxo da Cena
1. **Fala — <Personagem> (Face: `Actor1[0]`):**
   > "Texto exato da fala, já revisado para caber bem na caixa do RMMZ (ou usar `wrap: true`)."
2. **Escolha:**
   - **Opção 1:** "..." → ativa `SW_...`, entrega item `<Nome>`.
   - **Opção 2:** "..." → resposta alternativa.
3. **Pós-cena:** ativa Self-Switch `A` (ou `VAR_ARCO_PROGRESSO = 1`) para evitar loop de autorun.
```
