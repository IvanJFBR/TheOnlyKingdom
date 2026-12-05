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

## 2. `docs/story/<slug-arco>/regions.md`

> Este arquivo alimenta diretamente as **Issues da Wave 2 (Mapas)**. Seja geométrico e inequívoco.

```markdown
# Regiões e Mapas — <Nome do Arco>

## Mapa: <Nome do Mapa> (`MapXXX` / `data/MapXXX.json`)
- **Dimensões:** `<L>x<A>` tiles (48×48 px → `<L*48>x<A*48>` px)
- **Folhas/objetos necessários:** <ex.: `Outside_A2` (grama/terra), `Outside_B` (casas), pack extra de `docs/assets-credits.md`>
- **Clima / Atmosfera / BGM:** <ex.: vila medieval tranquila, BGM `Town1`>
- **Tileset RMMZ (`tilesetId`):** <1 Mapa do Mundo | 2 Exterior | 3 Interior | 4 Calabouço | novo tileset da issue de assets>
- **Camadas (RMMZ nativo):** `0` chão · `1` sobreposição · `2` objetos B–E · `3` extras · `4` sombras · `5` Region IDs (listar regiões usadas).

### Layout Macro (Zonas)
- **Norte:** ...
- **Centro:** ...
- **Sul:** ...

### Pontos de Interesse & Conexões
| Ponto | Coordenada aprox. | Função / Destino |
| :--- | :---: | :--- |
| Entrada Sul | `(x, y)` | Transfer de/para `MapYYY (x2, y2)` |
| Taverna | `(x, y)` | Porta → `MapZZZ` |
| Praça Central | `(x, y)` | NPCs da Cena 1 |

### Regras de Passabilidade / Colisão
- Caminho livre obrigatório entre todas as entradas e pontos de interesse.
- <Áreas bloqueadas, água, muros, copas em `Above`.>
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
