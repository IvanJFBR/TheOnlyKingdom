# Regiões e Mapas — Fundação (Overworld de Aethelis)

> **Documento permanente (Blueprint + As-Built)** seguindo `story-pack-templates.md` §2.
> **Parte A** permite recriar `Map001` do zero com qualquer tileset futuro (ex.: migração Winlu). **Parte B** registra a implementação atual e é descartável na migração.

---

## Mapa: Aethelis (Overworld) (`Map001`)

### Parte A — Blueprint Agnóstico (fonte para recriar)
- **Propósito narrativo:** Mapa-múndi macro de todo o continente de Aethelis, unindo os 5 reinos ao redor das ruínas centrais de Eldorath. Serve como hub de navegação linear da campanha (Prólogo ao Epílogo), sendo inicialmente populado apenas em Regalia (Ato I).
- **Fonte no texto:** `docs/story/aethelis-base.md` — Seção 6 (6.1 a 6.4) · **Itens inferidos:** marcados `[inferido]`.
- **Dimensões:** `120×90` tiles `[inferido]` · **Tipo:** Mapa do Mundo (`world`).
- **Clima / atmosfera / iluminação / BGM sugerida:** Mapa-múndi clássico de JRPG com leitura imediata por paleta de bioma; dia claro, sem parallax, música pastoral/aventura de overworld (`Field1` provisória `[inferido]`).

#### Regras Gerais do Continente
- **Continente único cercado por mar** em todos os 4 lados (borda de mar ≥ 4 tiles, com transição mar raso → mar profundo `[inferido]`).
- **Locomoção 100% a pé** entre todos os 6 reinos (sem barcos/veículos navegáveis); rios e lagos que cruzam rotas possuem pontes ou passagens a pé.
- **Contorno orgânico** de costas e fronteiras entre biomas (evitar formas retangulares duras) `[inferido]`.

#### Zonas (sentido horário ao redor do centro — coordenadas aproximadas em tiles)
| Zona / Reino | Área `(x1–x2, y1–y2)` | Terreno / vegetação | Elementos marcantes |
| :--- | :---: | :--- | :--- |
| **Regalia (SO)** | `(8–45, 55–85)` `[inferido]` | Planície aberta verde (estilo Gondor), prados, pequena floresta, colinas suaves, pequenos lagos e litoral sul | Rio Divisor vertical, 2 vilarejos, Capital murada com porto (píer, barcos, farol `[inferido]`) e 2 cavernas de ambientação |
| **Feralis (O/NO)** | `(5–40, 15–55)` `[inferido]` | Savana amarelo-alaranjada com vegetação rasteira (**não** é deserto), acácias, baobás, montanhas de arenito e riachos/oásis | Tendas nômades em 3 tamanhos (pequena, média, grande) e cavernas |
| **Sylvanel (N)** | `(35–85, 3–30)` `[inferido]` | Floresta grande e densa de verde vivo/esmeralda, vários lagos e poucas montanhas | Árvore-Mundo central e santuários élficos `[inferido]` como ambientação |
| **Celestia (L)** | `(80–115, 20–55)` `[inferido]` | Grande lago azul interno ao continente com ilha verde suspensa entre nuvens | Ilha flutuante ligada à margem por ponte de nuvens `[inferido]`, santuário celeste e templo jardim `[inferido]` |
| **Eldorath (Centro)** | `(48–72, 35–58)` `[inferido]` | Solo degradado/rachado escuro, árvores mortas, pântano venenoso pontual `[inferido]` | Grande castelo em ruínas no centro (entrada passável), monolitos e fissuras `[inferido]` |
| **Terras Oni (SE)** | `(75–112, 58–85)` `[inferido]` | Terreno carmesim árido com vegetação baixa, predominância rochosa/montanhas carmesim e bolsões de lava | Cidadela em ruínas, portão Oni, santuário em ruínas, rochedos e fendas de lava |

#### Pontos de Interesse & Conexões (Regalia — únicos marcadores ativos na Fundação)
| Ponto | Coordenada aprox. | Descrição semântica | Função / Destino |
| :--- | :---: | :--- | :--- |
| **Início do Jogo** | `(12, 63)` `[inferido]` | Estrada de terra imediatamente ao sul do Vilarejo 1 | Posição inicial do Novo Jogo |
| **Vilarejo 1** | `(12, 62)` | Ícone de pequeno vilarejo cercado por planície verde | Ponto inicial (Prólogo / Ato I); futuramente transfer para mapa interno da Vila 1 |
| **Rio Divisor & Ponte** | `x≈22`, ponte em `(22–23, 64)` | Rio vertical descendo até a costa sul, cruzado por ponte de pedra horizontal | Passagem obrigatória do lado oeste para o leste de Regalia |
| **Vilarejo 2** | `(30, 66)` | Ícone de vilarejo ligado por estrada após a ponte | Missão da Carta de Acesso à Capital (Ato I); futuramente transfer para Vila 2 |
| **Capital de Regalia + Porto** | `(35–36, 75–78)` + porto `(33–40, 77–81)` | Castelo murado com praça pavimentada, píer de madeira, barcos e farol na costa sul | Capital do Ato I; futuramente transfer para mapa da Capital |

#### Passabilidade & Regras
- **Caminhos obrigatórios 100% passáveis a pé:** Início → Vilarejo 1 → Estrada → Ponte do Rio Divisor → Vilarejo 2 → Estrada pavimentada → Capital de Regalia + Píer; e conectividade completa entre os 6 reinos (incluindo travessia pela ponte de nuvens de Celestia e entrada das ruínas de Eldorath).
- **Áreas bloqueadas:** mar, rios (exceto pontes), montanhas altas, barcos/farol e estruturas sólidas; copas altas/topo de castelos acima do jogador.
- **Regiões (camada 5):** `1` Regalia · `2` Feralis · `3` Sylvanel · `4` Celestia · `5` Eldorath · `6` Terras Oni (0 tiles terrestres sem região).
- **Não colocar na Fundação:** marcadores jogáveis, NPCs, encontros aleatórios ou travas definitivas nos reinos fora de Regalia (Feralis, Sylvanel, Celestia, Eldorath e Terras Oni ficam apenas com bioma/ambientação até seus respectivos Atos).

---

### Parte B — As-Built (implementação atual; descartável na migração)
- **Tileset:** `1` (`Mapa do Mundo`: `World_A1`, `Aethelis_World_A2`, `World_B`, `World_C`, `Aethelis_World_D`) — catálogo semântico de IDs em `docs/assets-credits.md` §3.2.
- **Construído em:** Issue `#6` (commit `10339d5`) e eventos/áudio na Issue `#7` (commit `4d34585`).
- **Metadados atuais:** `displayName: "Aethelis"`, `bgm: "Field1"` (`autoplayBgm: true`, vol 90), `encounterList: []`, `parallaxName: ""`, borda de mar `6–7` tiles nos 4 lados, `5406` tiles transitáveis conectados via BFS.
- **Coordenadas reais dos POIs:**
  - Início (`System.json`): `(12, 63)`
  - Vilarejo 1: `(12, 62)`–`(13, 62)`
  - Rio Divisor: `y=56..78` (`x≈21..23`), Ponte: `(22, 64)`–`(23, 64)`
  - Vilarejo 2: `(30, 66)`–`(31, 66)`
  - Capital: castelo `(35, 75)`–`(36, 76)`, praça `(34..37, 77..78)`, píer `(35..37, 79..81)`, navio `(38..39, 80..81)`, farol `(40, 77..78)`
  - Marcos de ambientação: Árvore-Mundo `(58, 16)`, Ponte de Nuvens `(84..92, 36)`, Castelo em Ruínas Eldorath `(59..61, 44..45)` entrada `(60, 45)`, Cidadela Oni `(91, 66)`.
- **Desvios em relação à Parte A:** nenhum.
- **Eventos (Wave 3 — `#7`, ajustados pós-teste para `Player Touch`, todos sem sprite, `priorityType: 0`):**
  - `EV001` `Vilarejo 1` `(12, 62)` — aviso + `CE #5` (`UTIL_AVISO_EM_CONSTRUCAO`)
  - `EV002` `Ponte do Rio Divisor` `(21, 64)` — aviso informativo (sem `CE #5`)
  - `EV003` `Vilarejo 2` `(30, 66)` — aviso + `CE #5`
  - `EV004` `Capital de Regalia` `(35, 76)` — aviso + `CE #5`
- **Evidências:** renders `render_map` (`816×624` cobrindo todos os 6 biomas e Regalia) inspecionados e aprovados em `#6` e `#7`; `run_playtest` validado em `#7` e `#8`.
