# Regiões e Mapas — Prólogo (Mundo Real & Regalia Inicial)

> **Blueprint Permanente (`regions.md`):**
> - **Parte A** é 100% agnóstica de assets (permite recriar qualquer mapa com outro tileset na migração futura, ex.: Winlu).
> - **Parte B (As-Built)** é preenchida pelo Especialista após o QA de cada mapa.
> - Acréscimos criados pelo Especialista para tornar os mapas construíveis estão marcados com **`[inferido]`**.

---

## Mapa 1: Prólogo — Palco CG (`Map002`)

### Parte A — Blueprint Agnóstico (fonte para recriar)
- **Propósito narrativo:** Palco neutro onde rodam a escolha de nome (Cena 0) e todas as cenas de `[IMAGEM ESTÁTICA]` (Cenas 1, 3, 4, 6, 6A, 6B, 7b/c/d e 8), garantindo fundo escuro limpo (`816×624`) sem interferência visual de cenários atrás das CGs.
- **Fonte no texto:** Cenas 1, 3, 4, 6, 6A, 6B, 7 e 8 (`[IMAGEM ESTÁTICA]`). · **Itens inferidos:** estrutura técnica de mapa-palco `[inferido]`.
- **Dimensões:** `17×13` tiles (exatamente 1 tela `816×624`) · **Tipo:** interior/palco escuro (`mode: 1`).
- **Clima / atmosfera / iluminação / BGM:** Escuro neutro (chão preto sólido; sem parallax; sem encontros); BGM controlada pelos eventos de cada cena.

#### Zonas (coordenadas em tiles)
| Zona | Área `(x1–x2, y1–y2)` | Terreno | Elementos marcantes |
| :--- | :---: | :--- | :--- |
| Palco inteiro | `(0–16, 0–12)` | Chão escuro/preto uniforme (não-transparente) | Nenhum objeto visível; jogador inicia em `(8, 6)` com transparência `ON` |

#### Pontos de Interesse & Conexões
| Ponto | Coordenada | Descrição semântica | Função / Destino |
| :--- | :---: | :--- | :--- |
| Spawn Inicial (`New Game`) | `(8, 6)` | Centro do palco | Ponto de início configurado em `System.json` (`startMapId: 2`) |
| Controlador de Cenas (`EV001`) | `(0, 0)` | Evento `Autorun` multi-página por `VAR #11` | Alterna transferências para `Map003` (Cenas 2, 5, 7a) e ao fim transfere para `Map004` (Cena 9) |

#### Passabilidade & Regras
- Chão 100% sólido/não-transparente (evitar "void" na camada 0). Jogador nunca caminha livremente aqui.
- Regiões (camada 5): nenhuma obrigatória.

### Parte B — As-Built
- **Tileset:** `3` (`Interior`, tile `1536` `Darkness` na camada 0 — zero void) · **Construído em:** Issues `#13`, `#17`
- **Coordenadas reais dos POIs:** Spawn inicial `(8, 6)` (`startMapId: 2`); `EV001` Controlador `(0, 0)` (Wave 3 `#27`).
- **Desvios em relação à Parte A:** nenhum.
- **Evidências:** `render_map` (`816×624`, fundo preto sólido uniforme), `validate_project` `ok: true`.

---

## Mapa 2: Mundo Real — Bairro Residencial (`Map003`)

### Parte A — Blueprint Agnóstico (fonte para recriar)
- **Propósito narrativo:** Bairro residencial do protagonista, palco de saída/chegada das 3 cutscenes automáticas do Mundo Real: **Cena 2 (saída)** (manhã cinzenta — protagonista sai da casa, entra no carro e dirige saindo pela borda leste rumo ao `Map006`), **Cena 5 (chegada)** (entardecer alaranjado — carro entra pela borda leste vindo do `Map006`, estaciona em frente à casa e o protagonista entra com flores/chocolates) e **Cena 7a** (noite — sai abalado, entra no carro e arranca para fora da borda leste).
- **Fonte no texto:** Cenas 2, 5 e 7 (`[CENA RPG MAKER - AUTOMÁTICA]`) + ajuste pós-playtest `#32` (separação Casa vs. Empresa em mapas distintos). · **Itens inferidos:** layout residencial completo, parque central, casa vizinha, calçadas, faixa de pedestres e postes `[inferido]`.
- **Dimensões:** `36×22` tiles · **Tipo:** exterior urbano residencial moderno.
- **Clima / atmosfera / iluminação / BGM:**
  - Cena 2: manhã cinzenta/fria (`Tint (-18, -12, 0, 25)`), `BGS City (35)`.
  - Cena 5: entardecer/pôr do sol (`Tint (42, -12, -42, 0)`), `BGS City (30)`.
  - Cena 7a: anoitecer sombrio (`Tint (-55, -55, -20, 45)`), `BGS Night (40)`.

#### Zonas (coordenadas em tiles)
| Zona | Área `(x1–x2, y1–y2)` | Terreno / vegetação | Elementos marcantes |
| :--- | :---: | :--- | :--- |
| Casa do Protagonista (Oeste) | `(2–12, 3–10)` | Gramado urbano + cerca baixa `[inferido]` | **Casa do Protagonista** (`x 4–10, y 4–9`), porta em `(7, 9)`, caminho até a calçada `(7, 11)` |
| Parque Central | `(14–23, 4–9)` | Piso pavimentado com fonte central e jardins `[inferido]` | Fonte `(18–19, 4–5)`, bancos, floreiras e faixa de pedestres `x 18–19` |
| Casa Residencial Vizinha (Leste) | `(24–34, 3–10)` | Gramado cercado + jardim lateral `[inferido]` | **Casa Vizinha** (`x 26–32, y 4–9`), porta `(29, 9)`, caixa de correio e telhado residencial sul |
| Avenida Principal (2 faixas) | `(0–35, 12–15)` | Asfalto escuro com faixa central tracejada `[inferido]` | Tráfego 100% livre de `x 0` até `x 35` para entrada/saída pela borda leste |
| Calçada Sul & Fundos | `(0–35, 16–21)` | Calçada sul, bancos, canteiros e fachadas residenciais `[inferido]` | Enquadramento residencial contínuo |

#### Pontos de Interesse & Conexões
| Ponto | Coordenada | Descrição semântica | Função / Destino |
| :--- | :---: | :--- | :--- |
| Porta da Casa | `(7, 9)` | Entrada residencial | Saída na Cena 2 e 7a; entrada na Cena 5 |
| Ponto do Carro (Casa) | `(11, 12)` | Faixa superior da avenida em frente à casa | Embarque (Cena 2/7a) e desembarque (Cena 5) |
| Borda Leste da Avenida | `(35, 12)` | Saída/entrada leste do bairro | Cena 2 → transfere `Map006 (0, 12)`; Cena 5 ← chega de `Map006`; Cena 7a → fuga `Map002` |

### Parte B — As-Built
- **Tileset:** `5` (`Ficção Científica Exterior`) · **Construído/Atualizado em:** Issues `#13`, `#18`, `#29`, `#32`
- **Coordenadas reais dos POIs:** Porta da Casa `(7, 9)` · Carro na casa `(11, 12)` · Faixa de Pedestres `x 18–19, y 12–15` · Casa Vizinha `x 26–32, y 4–9` · Borda leste `(35, 12)`.
- **Áudio:** `SE: Aethelis_CarEngine` (CC0) nas Cenas 2, 5 e 7a (`#29`).
- **Evidências:** `render_map` (`1728×1056`, inspecionado visualmente — zero void, prédio corporativo removido), `check_passability`, `validate_project` e `run_playtest` 100% verdes.

---

## Mapa 2B: Mundo Real — Distrito Corporativo (`Map006`)

### Parte A — Blueprint Agnóstico (fonte para recriar)
- **Propósito narrativo:** Centro comercial/corporativo separado do bairro residencial (`#32`), justificando o deslocamento de carro nas Cenas 2 e 5: na **Cena 2 (chegada)** o carro entra pela borda oeste, estaciona diante do prédio da empresa e o protagonista entra; na **Cena 5 (saída)** o carro parte da frente da empresa ao entardecer saindo pela borda oeste rumo ao `Map003`.
- **Fonte no texto:** Cenas 2 e 5 (`[CENA RPG MAKER - AUTOMÁTICA]`) + ajuste `#32`. · **Itens inferidos:** layout do distrito corporativo, torres vizinhas e praças `[inferido]`.
- **Dimensões:** `36×22` tiles · **Tipo:** exterior urbano corporativo moderno.

#### Zonas & POIs
| Zona / Ponto | Coordenadas | Descrição semântica | Função / Destino |
| :--- | :---: | :--- | :--- |
| Prédio Principal da Empresa | `x 17–25, y 2–9` (porta `(21, 9)`) | Prédio moderno branco e vidro azul | Destino da Cena 2 → `Map002 (8, 6)` (`VAR #11 = 2`) |
| Ponto do Carro (Empresa) | `(21, 12)` | Faixa em frente à empresa | Desembarque Cena 2 / partida Cena 5 (`Map002` transfere para cá) |
| Borda Oeste da Avenida | `(0, 12)` | Entrada/saída oeste do distrito | Cena 2 ← chega de `Map003`; Cena 5 → transfere `Map003 (35, 12)` |
| Torres Secundárias & Praças | Oeste `x 2–16`, Leste `x 26–34`, Sul `y 16–21` | Torres de vidro/pedra, fonte globo, máquina de vendas, faixa `x 14–15` | Ambientação comercial distinta do bairro residencial |

### Parte B — As-Built
- **Tileset:** `5` (`Ficção Científica Exterior`) · **Construído em:** Issue `#32` (PR `#35`)
- **Eventos:** `EV001 CTRL_DISTRITO_CORPORATIVO` (`Autorun`: Pág. 1 `VAR #11 == 1`, Pág. 2 `VAR #11 == 3`, Pág. 3 saída `>= 4`) + `EV002 CARRO_PROTAGONISTA` (`SF_Vehicle[0]`), usando `SE: Aethelis_CarEngine`.
- **Evidências:** `render_map` (`1728×1056`, inspecionado visualmente — zero void), `check_passability` (porta `(21,9)` e avenida `x 0–35` 100% passáveis), `validate_project` e `run_playtest` 100% verdes.

---

## Mapa 3: Floresta de Regalia — Encosta dos Lenhadores (`Map004`)

### Parte A — Blueprint Agnóstico (fonte para recriar)
- **Propósito narrativo:** Palco da **Cena 9 (Reencarnação em Klegor)**. Um jovem lenhador e seu pai trabalham cortando lenha na encosta da mata próxima ao Vilarejo 1 quando uma árvore gigante apodrecida na base cede (provocando queda de troncos e pedras) e mata ambos. Segundos depois, a luz de Elaria envolve o jovem, que desperta com as memórias fundidas. Também fica acessível depois como área explorável conectada ao norte do Vilarejo 1 `[inferido]`.
- **Fonte no texto:** Cena 9 (*"Floresta próxima ao Vilarejo 1 de Regalia… encosta da mata… árvore gigante apodrecida na base cede subitamente (ou provoca um desmoronamento de pedras e troncos)"*). · **Itens inferidos:** dimensões, trilha sinuosa, pilha de lenha, riacho lateral e conexão de retorno ao Vilarejo 1 `[inferido]`.
- **Dimensões:** `28×22` tiles · **Tipo:** exterior medieval (floresta/encosta).
- **Clima / atmosfera / iluminação / BGM:** Mata temperada verde de Regalia, luz natural filtrada por copas; som ambiente de floresta (`BGS` suave) interrompido pelo estrondo do desmoronamento (`Earth`/`Explosion`) e seguido de silêncio + brilho (`Saint`/`Flash`).

#### Zonas (coordenadas aproximadas em tiles)
| Zona | Área `(x1–x2, y1–y2)` | Terreno / vegetação | Elementos marcantes |
| :--- | :---: | :--- | :--- |
| Encosta Rochosa (Norte) | `(4–24, 0–6)` | Barranco/penhasco de terra e rocha com pinheiros no topo `[inferido]` | Base da **árvore gigante apodrecida** e pedregulhos soltos em `(14–16, 6–8)` prontos para o evento do desmoronamento |
| Clareira dos Lenhadores (Centro) | `(9–19, 8–14)` | Grama batida e terra; tocos de árvores cortadas e pilhas de lenha `[inferido]` | Área da Cena 9: Pai em `(13, 10)`, Klegor em `(15, 10)`, machados/lenha ao redor |
| Mata Fechada (Oeste e Leste) | `(0–8, 5–21)` e `(20–27, 5–21)` | Floresta densa de carvalhos/pinheiros, arbustos e flores `[inferido]` | Cercamento natural impedindo sair pelas laterais |
| Trilha Sul (Ligação à Vila) | `(11–16, 15–21)` | Estrada de terra estreita (2–3 tiles) entre árvores `[inferido]` | Conecta diretamente à saída norte do Vilarejo 1 (`Map005`) |

#### Pontos de Interesse & Conexões
| Ponto | Coordenada | Descrição semântica | Função / Destino |
| :--- | :---: | :--- | :--- |
| Local do Acidente | `(14, 10)` | Clareira sob a encosta com tocos e lenha | Palco da Cena 9 (Pai + Klegor + queda da árvore/pedras + despertar) |
| Saída Sul (Trilha) | `(13–14, 21)` | Trilha de terra na borda sul | Transfer ↔ `Map005` Vilarejo 1 (Saída Norte `(18, 1)`) |

#### Passabilidade & Regras
- Caminho obrigatório: Saída Sul `(13–14, 21)` → Clareira `(14, 10)` 100% passável a pé.
- Encosta norte (`y 0–6`) e mata densa lateral bloqueadas; copas de árvores com flag `star` sobre o jogador.
- Regiões (camada 5): `10` = clareira dos lenhadores; `20` = borda fechada de mata.
- **Não colocar:** inimigos aleatórios ainda (combate entra no Ato I após o documento do Vilarejo 1).

### Parte B — As-Built
- **Tileset:** `2` (`Exterior` + `Aethelis_Outside_D`) · **Construído em:** Issues `#21`, `#28`
- **Coordenadas reais dos POIs:** Encosta rochosa norte `y 0–5` com árvore morta `(15, 2–3)` e pedras na base `(13–17, 6–7)` · Clareira dos Lenhadores `(13–15, 10)` livres com tocos/lenha ao redor · Saída Sul `(13–14, 21)`.
- **Desvios em relação à Parte A:** nenhum (evitados tiles `544–545` de `Aethelis_Outside_D` por artefato na folha; usadas árvores padrão + cipreste `546/554`).
- **Evidências:** `render_map` (`1344×1056`, inspecionado visualmente pelo Especialista — encosta, clareira e mata limpas), `check_passability` verde em toda a rota, `validate_project` `ok: true`.

---

## Mapa 4: Vilarejo 1 — Regalia (`Map005`)

### Parte A — Blueprint Agnóstico (fonte para recriar)
- **Propósito narrativo:** Vila natal do jovem lenhador em Regalia. Abriga a **Cena 10 (O Funeral e o Início da Jornada)** no cemitério anexo à igreja e entrega o controle livre ao jogador (`[INÍCIO DA JOGABILIDADE]`). **Layout provisório mediano** projetado pelo Especialista para atender ao Prólogo e permitir livre exploração básica; será refinado/detalhado quando o usuário enviar o documento específico do Vilarejo 1 no Ato I.
- **Fonte no texto:** Cena 10 (*"Cemitério do Vilarejo 1… Padre… mãe… irmã… NPCs da vila"*), instrução do usuário (*"uma vila mediana, com igreja, inn, algumas casas"*). · **Itens inferidos:** toda a planta urbana, distribuição de bairros, praça central, casa da família de Klegor e cercas `[inferido]`.
- **Dimensões:** `40×32` tiles · **Tipo:** exterior medieval (vila de planície verde de Regalia).
- **Clima / atmosfera / iluminação / BGM:** Planície verde tranquila estilo medieval clássico; na Cena 10 (Funeral) usa `BGM` solene/triste (`Scene*`) e, após a dispersão dos aldeões (`[INÍCIO DA JOGABILIDADE]`), transita suavemente para `Town1` (vila calma).

#### Zonas (coordenadas aproximadas em tiles) `[inferido]`
| Zona | Área `(x1–x2, y1–y2)` | Terreno / vegetação | Elementos marcantes |
| :--- | :---: | :--- | :--- |
| Igreja & Cemitério (Nordeste) | `(23–37, 2–13)` | Grama mais calma cercada por mureta de pedra/grade baixa | **Igreja** de pedra (`x 24–30, y 2–8`, porta `(27, 8)`) + **Cemitério** ao lado direito (`x 31–36, y 4–11`) com lápides enfileiradas e **lápide recém-fechada do pai** em `(34, 6)` — palco da **Cena 10** |
| Estalagem / Inn (Noroeste) | `(3–13, 4–12)` | Grama aparada + estrada de terra + placa de pousada | **Estalagem (Inn)** média (`x 4–11, y 4–10`, porta `(7, 10)`), lanterna e banco externo |
| Trilha Norte (Para a Floresta) | `(16–21, 0–5)` | Estrada de terra (3 tiles) ladeada por carvalhos | Saída aberta na borda norte → `Map004` Floresta de Regalia |
| Praça Central | `(14–25, 12–20)` | Piso de terra batida / paralelepípedo leve com poço central | Poço/chafariz em `(19, 15)`, mural de avisos (`Village Notice Board`), bancos e encruzilhada conectando todos os setores |
| Casa da Família de Klegor (Oeste/SO) | `(3–12, 16–24)` | Grama + pequena cerca de madeira + pilhas de lenha | **Casa de madeira dos lenhadores** (`x 4–10, y 17–22`, porta `(7, 22)`), toco e lenha empilhada ao lado |
| Casas de Aldeões (Leste/SE) | `(26–37, 16–27)` | Grama, pequenas hortas, flores e cercas | **3 casas medianas de aldeões** (`Casa A` `x 27–31, y 17–21`; `Casa B` `x 33–37, y 17–21`; `Casa C` `x 28–33, y 23–27`) |
| Portão / Estrada Sul (Overworld) | `(17–22, 26–31)` | Estrada de terra larga (3 tiles) com cercas laterais e placa | Saída aberta na borda sul → `Map001` Overworld em `(12, 63)` |

#### Pontos de Interesse & Conexões
| Ponto | Coordenada | Descrição semântica | Função / Destino |
| :--- | :---: | :--- | :--- |
| Cemitério — Lápide do Pai | `(34, 6)` | Lápide nova com terra fresca e flores | Palco da Cena 10 (Padre em `(34, 5)`, Klegor `(34, 8)`, Mãe `(33, 8)`, Irmã `(35, 8)`, aldeões ao redor) |
| Saída Norte (Floresta) | `(18–19, 0)` | Trilha arborizada | Transfer ↔ `Map004` Floresta de Regalia `(13, 20)` |
| Saída Sul (Overworld) | `(19–20, 31)` | Estrada principal da vila | Transfer ↔ `Map001` Overworld `(12, 63)` (e atualizar EV1 do `Map001` `(12, 62)` para entrar em `Map005 (19, 30)`!) |
| Portas de Edifícios (Igreja, Inn, Casas) | `(27,8)`, `(7,10)`, `(7,22)`, casas | Portas fechadas provisórias | Evento placeholder curto (`CE #5` ou fala contextual) até a criação dos interiores no Ato I |

#### Passabilidade & Regras
- **Caminhos obrigatórios:** estrada contínua ligando Saída Sul `(19, 31)` ↔ Praça Central `(19, 16)` ↔ Saída Norte `(19, 0)`, ramificando livremente para: Igreja/Cemitério `(31, 9)`, Estalagem `(7, 11)`, Casa de Klegor `(7, 23)` e Casas Leste.
- **Áreas bloqueadas:** perímetro arborizado/cercado nas bordas exceto as duas saídas (Norte e Sul); muros da igreja/cemitério com abertura clara de 2 tiles voltada à praça/estrada.
- **Regiões (camada 5):** `11` = Cemitério/Igreja; `12` = Praça Central; `20` = bordas bloqueadas.
- **Não colocar:** lojas funcionais, quests complexas ou interiores detalhados ainda (chegam no próximo documento do Ato I).

### Parte B — As-Built
- **Tileset:** `2` (`Exterior` + `Aethelis_Outside_D`) · **Construído em:** Issues `#21`, `#23`
- **Coordenadas reais dos POIs:**
  - Saída Norte (`Map004`): `(18–19, 0)` · Saída Sul (`Map001`): `(19–20, 31)`
  - Estalagem (Inn): porta `(7, 10)`, frente `(7, 11)` · Igreja: porta `(27, 8)`, frente `(27, 9)`
  - Cemitério: portão `(33–34, 11)`, lápide do pai `(34, 6)`, posições Cena 10 livres em `(34, 5)`, `(33–35, 8)` e `(32–36, 9–10)`
  - Praça Central: poço `(19, 15)`, mural `(17, 13)`, centro `(19, 16)`
  - Casa da Família de Klegor: porta `(7, 22)`, frente `(7, 23)`
  - Casas Aldeões: Casa A porta `(28, 20)` / frente `(28, 21)` · Casa B porta `(34, 20)` / frente `(34, 21)` · Casa C porta `(30, 27)` / frente `(30, 28)` + horta cercada `x 34–37, y 23–27`
- **Desvios em relação à Parte A:** usados troncos (`164`) como assentos externos (tileset `Exterior` não possui banco dedicado); evitado `545` de `Aethelis_Outside_D` por artefato.
- **Evidências:** `render_map` (`1920×1536`, inspecionado visualmente pelo Especialista — vila limpa, simétrica e acolhedora), `check_passability` verde em todos os setores, `validate_project` `ok: true`.
