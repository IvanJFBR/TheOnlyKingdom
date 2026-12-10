# Cenas e Diálogos — Prólogo (Cenas 0 a 10)

> **Convenções Obrigatórias para a Wave 3:**
> - **Nome do Protagonista:** usar sempre `\N[1]` em todos os diálogos (inclusive Mundo Real), preenchido na Cena 0 (`Name Input Processing`, padrão `Klegor`).
> - **Word-wrap:** sempre usar `wrap: true` (compatível com `McKathlin_MessageControl.js` + `DarkPlasma_TextLog.js`).
> - **CGs / Imagens Estáticas:** exibir via `Show Picture` (ID `1`, origem Top-Left `(0, 0)`, escala `100%`, opacidade `255`), usando os arquivos exatos `816×624` em `img/pictures/` listados em [cg-pictures-guide.md](../../guides/cg-pictures-guide.md).
> - **Anti-softlock:** todo evento `Autorun` avança `VAR #11 PROLOGO_ETAPA` (ou ativa Switch de conclusão) antes de encerrar ou transferir.

---

## PARTE A — MUNDO REAL & CHAMADO DE ELARIA (Épico A: `Map002` & `Map003`)

### Cena 0: Escolha do Nome (Início do Novo Jogo)
- **Mapa:** `Map002` (`Prólogo — Palco CG`) | **Trigger:** `EV001` Página 1 (`Autorun`, condição `VAR #11 == 0`)
- **Fluxo:**
  1. `Change Transparency: ON` (oculta sprite do jogador no palco escuro), `Fadeout Screen`, `Stop BGM`.
  2. `Fadein Screen` (tela preta limpa).
  3. **Sistema (sem caixa de nome):**
     > "Antes de começar sua jornada, escolha o nome do protagonista."
  4. `Name Input Processing`: Ator `#1` (`Klegor` como padrão, máx. `12` caracteres).
  5. Segue imediatamente para a **Cena 1** dentro da mesma sequência.

---

### Cena 1: A Despedida de Manhã `[IMAGEM ESTÁTICA]`
- **Mapa:** `Map002` | **CG:** `PRO_01_despedida.png` | **Áudio:** `BGS City` suave (vol `35`) + `BGM Scene5` (ou melancólica baixa, vol `50`).
- **Fluxo:**
  1. `Fadeout Screen` → `Show Picture 1: PRO_01_despedida` `(0,0)` → `Fadein Screen`.
  2. **Esposa:**
     > "Vai chegar tarde de novo hoje? Mais horas extras?"
  3. **`\N[1]`:**
     > "Infelizmente, sim. Entregamos o projeto ontem à noite, mas hoje preciso ficar até mais tarde para apagar os incêndios iniciais pós-entrega. Você sabe como o pessoal do escritório é… se eu não ficar em cima, tudo desanda."
  4. **`\N[1]` *(pensamento)*:**
     > *"Estranho… por que ela está perguntando isso agora? Faz meses que ela mal olha na minha cara quando eu chego, nem se importa com a hora em que eu entro pela porta."*
  5. **`\N[1]`:**
     > "Mas aguenta só mais um pouco, tá? Eu te amo. Agora que esse projeto finalmente saiu do papel, eu prometo que vou tirar um tempo e me dedicar muito mais a você. A gente precisa disso."
  6. **Narração:**
     > *(Silêncio. Ela não responde — apenas se vira e volta para dentro da casa. \N[1] suspira, ajeita a gravata e sai).*
  7. **Transição:** `Fadeout Screen` → `Call Common Event #6 (UTIL_CLEAR_CG)` → `VAR #11 = 1` → `Transfer Player` para `Map003 (7, 9)` voltado para baixo.

---

### Cena 2: Caminho para o Escritório `[CENA RPG MAKER - AUTOMÁTICA]`
- **Mapas:** `Map003` (`Mundo Real — Bairro Residencial`) → `Map006` (`Mundo Real — Distrito Corporativo`) | **Trigger:** `EV001` Página 1 (`Autorun`, condição `VAR #11 == 1`)
- **Clima/Iluminação:** Manhã cinzenta (`Tint Screen (-18, -12, 0, 25)` instantâneo antes do `Fadein`), `BGS City (35)`.
- **Participantes:** Jogador com gráfico `Aethelis_Prologo_Moderno[0]` (terno) + `EV002` Carro (`SF_Vehicle[0]`).
- **Fluxo:**
  1. **`Map003` (Saída de casa):** `Play SE: Door1`. Protagonista caminha da porta `(7, 9)` → calçada `(7, 11)` → entra no carro em `(11, 12)` (`Transparency ON`) → `Play SE: Aethelis_CarEngine` → carro + câmera dirigem até a borda leste `(35, 12)` → `Fadeout Screen` → `Transfer Player` para `Map006 (0, 12)` (mantendo `VAR #11 == 1`).
  2. **`Map006` (Chegada à empresa):** `Fadein Screen` → `Play SE: Aethelis_CarEngine` → carro entra pela borda oeste `(0, 12)` e estaciona em frente ao prédio da empresa `(21, 12)` → protagonista sai do carro (`Transparency OFF`), caminha até a entrada `(21, 9)`, `Play SE: Door5` e entra.
  3. **Transição:** `Fadeout Screen` → `Change Transparency: ON` → `VAR #11 = 2` → `Transfer Player` para `Map002 (8, 6)`.

---

### Cena 3: A Demissão `[IMAGEM ESTÁTICA]`
- **Mapa:** `Map002` | **Trigger:** `EV001` Página 2 (`Autorun`, condição `VAR #11 == 2`)
- **CG:** `PRO_02_demissao.png` | **Áudio:** `BGM` tensa/fria (`Scene3` ou `Dungeon1` baixa, vol `55`), `Stop BGS`.
- **Fluxo:**
  1. `Show Picture 1: PRO_02_demissao` `(0,0)` → `Fadein Screen`.
  2. **Chefe:**
     > "Sente-se, \N[1]. Vou ser direto porque não gosto de perder tempo: infelizmente, você está demitido."
  3. **`\N[1]`:**
     > "O quê?! Espera… isso só pode ser brincadeira! Eu dei o meu sangue por essa empresa! Virei noites, dormi nesse escritório, fiz o trabalho de três pessoas para entregar esse projeto no prazo! Até a própria dona da empresa me elogiou na semana passada!"
  4. **Chefe *(tom frio e malicioso)*:**
     > "E é exatamente por isso que você está fora, \N[1]."
  5. **`\N[1]`:**
     > "Como assim?!"
  6. **Chefe:**
     > "Você é eficiente demais… e ingênuo demais. Eu só te mantive aqui porque precisava de alguém desesperado o bastante para terminar aquela entrega sem reclamar. Agora que o projeto está pronto, você virou um risco direto para o meu cargo. A vida é injusta, garoto."
  7. **`\N[1]`:**
     > "A dona nunca vai aceitar isso! Eu vou falar com ela agora mesmo!"
  8. **Chefe *(rindo baixo)*:**
     > "Boa sorte. Ela está em viagem para o exterior e só volta no mês que vem. Até lá, qualquer desculpa bem escrita no relatório de desligamento vai bastar para ela esquecer o seu nome."
  9. *(Som de interfone: `Play SE: Switch2` / `Transceiver`).* **Chefe:**
     > "Segurança, venham retirar \N[1] do prédio. Agora."
  10. Segue para a **Cena 4**.

---

### Cena 4: Na Rua e no Carro `[IMAGEM ESTÁTICA × 2]`
- **Mapa:** `Map002` (continuação de `VAR #11 == 2`)
- **Fluxo:**
  1. **Corte 1 — Expulsão:** `Fadeout Screen` → `Show Picture 1: PRO_03_expulso_predio` → `Play SE: Blow2` / `Earth1` (impacto da caixa) → `Fadein Screen` → `Wait 90 frames` (ou breve pausa narrativa: *"Os seguranças o jogam para fora do prédio, espalhando seus pertences na calçada."*).
  2. **Corte seco (`Fadeout Screen`):** `Show Picture 1: PRO_04_carro_flores` → `Fadein Screen` (`BGM` calma/triste baixa).
  3. **`\N[1]` *(respirando fundo, tentando manter a calma)*:**
     > "Que se dane aquele lugar… Não tem problema. Eu tenho economias, arrumo outra coisa depois. Pelo menos agora… eu finalmente vou poder me dedicar à minha esposa."
  4. **Transição:** `Fadeout Screen` → `Call Common Event #6 (UTIL_CLEAR_CG)` → `VAR #11 = 3` → `Transfer Player` para `Map006 (21, 12)`.

---

### Cena 5: A Volta para Casa `[CENA RPG MAKER - AUTOMÁTICA]`
- **Mapas:** `Map006` (`Mundo Real — Distrito Corporativo`) → `Map003` (`Mundo Real — Bairro Residencial`) | **Trigger:** `EV001` Página 2 (`Autorun`, condição `VAR #11 == 3`)
- **Clima/Iluminação:** Entardecer / pôr do sol (`Tint Screen (42, -12, -42, 0)` antes do `Fadein`), `BGS City (30)`.
- **Fluxo:**
  1. **`Map006` (Saída da empresa):** `EV002` Carro posicionado em `(21, 12)` voltado à esquerda, protagonista oculto no carro → `Fadein Screen` → `Play SE: Aethelis_CarEngine` → carro dirige até sair pela borda oeste `(0, 12)` → `Fadeout Screen` → `Transfer Player` para `Map003 (35, 12)` (mantendo `VAR #11 == 3`).
  2. **`Map003` (Chegada em casa):** `Fadein Screen` → `Play SE: Aethelis_CarEngine` → carro entra vindo da borda leste `(35, 12)` até estacionar em frente à casa `(11, 12)` → protagonista desce (`Transparency OFF`), caminha até a porta `(7, 9)`, `Play SE: Door1` e entra.
  3. **Transição:** `Fadeout Screen` → `Change Transparency: ON` → `VAR #11 = 4` → `Transfer Player` para `Map002 (8, 6)`.

---

### Cena 6: A Traição (`[IMAGEM ESTÁTICA]` + `[ESCOLHA DO JOGADOR]` + `6A` + `6B`)
- **Mapa:** `Map002` | **Trigger:** `EV001` Página 3 (`Autorun`, condição `VAR #11 == 4`)
- **Fluxo:**
  1. `Tint Screen (0, 0, 0, 0)` instantâneo, `Stop BGM`, `Show Picture 1: PRO_05_hall_roupas` → `Fadein Screen`.
  2. **`\N[1]` *(pensamento)*:**
     > *"Por que as luzes estão todas apagadas? E… de quem são essas roupas jogadas no chão?"*
  3. **Narração:**
     > *(Sons abafados vêm do quarto. \N[1] larga o buquê devagar e abre a porta…)* (`Play SE: Door2` suave).
  4. **Escolha do Jogador (`Show Choices`):**
     - Mensagem do Sistema: *"Deseja visualizar a cena NTR (+18)?"*
     - **Opção A — Sim:** `SW #22 PROLOGO_VIU_CENA_NTR = ON` → `Call Common Event #8 (PROLOGO_CENA_6A_NTR_MANUAL)` → segue para Cena 6B.
     - **Opção B — Não:** `SW #22 PROLOGO_VIU_CENA_NTR = OFF` → pula direto para Cena 6B.

#### Cena 6A (Opcional — `CE #8 PROLOGO_CENA_6A_NTR_MANUAL`)
- `[ESPAÇO RESERVADO +18 — PREENCHIMENTO MANUAL]`
- Exibe `PRO_06A_ntr_01.png` (placeholder `816×624`), texto reservado informando onde inserir manualmente imagens/diálogos +18 (ver [cg-pictures-guide.md](../../guides/cg-pictures-guide.md)), e retorna automaticamente para a **Cena 6B**.

#### Cena 6B: O Flagra `[IMAGEM ESTÁTICA]`
- **CG:** `PRO_06B_flagra.png` | **Áudio:** `BGM` tensa/pesada (`Scene4` ou `Dungeon3`, vol `55`).
- **Fluxo:**
  1. `Fadeout Screen` → `Show Picture 1: PRO_06B_flagra` → `Fadein Screen`.
  2. **`\N[1]` *(voz trêmula de choque e raiva)*:**
     > "Você?! Você me demitiu hoje de propósito… só para vir para a minha casa?! E você… depois de tudo o que eu fiz por nós?! Por quê?!"
  3. **Chefe *(desdenhoso, ajeitando a camisa)*:**
     > "Não se dê tanta importância, \N[1]. A gente já se encontrava faz tempo. Eu só precisava garantir que você não atrapalhasse mais."
  4. **Esposa *(fria, sem sequer tentar se cobrir)*:**
     > "Para de fazer escândalo, \N[1]. Você olha para si mesmo? Agora você é só um desempregado patético. Acorda: eu nunca te amei de verdade. Casei com você porque era conveniente, porque você trabalhava feito um cachorro e pagava todas as contas sem fazer perguntas."
  5. **`\N[1]`:**
     > "Eu passei anos me matando por você…"
  6. **Esposa *(com desprezo)*:**
     > "E mesmo assim era um tédio estar do seu lado. Você sempre foi um capacho — no escritório e dentro desta casa. Pelo menos o seu chefe sabe como tratar uma mulher de verdade… e tem futuro. Pega as suas coisas e some daqui. Você não serve mais para nada."
  7. **Narração:**
     > *(O chefe ri baixo enquanto ela vira o rosto, ignorando \N[1] completamente. Sem dizer mais uma palavra, ele dá as costas e sai).*
  8. **Transição:** `Fadeout Screen` → `Call Common Event #6 (UTIL_CLEAR_CG)` → `VAR #11 = 5` → `Transfer Player` para `Map003 (7, 9)`.

---

### Cena 7: O Fundo do Poço e a Faixa de Pedestres
#### Parte 7a — Fuga da Casa `[CENA RPG MAKER - AUTOMÁTICA]`
- **Mapa:** `Map003` | **Trigger:** `EV001` Página 3 (`Autorun`, condição `VAR #11 == 5`)
- **Clima:** Anoitecer sombrio (`Tint Screen (-55, -55, -20, 45)`).
- **Fluxo:**
  1. Protagonista sai bruscamente da casa `(7, 9)` (`Speed 5`), corre até o carro `(11, 11)`, entra e o carro arranca em velocidade alta (`Speed 5`) saindo pela borda leste do mapa `(35, 13)`.
  2. `Fadeout Screen` → `Change Transparency: ON` → `VAR #11 = 6` → `Transfer Player` para `Map002 (8, 6)`.

#### Partes 7b, 7c e 7d — Bar, Faixa de Pedestres e Monólogo Final `[IMAGEM ESTÁTICA × 4]`
- **Mapa:** `Map002` | **Trigger:** `EV001` Página 4 (`Autorun`, condição `VAR #11 == 6`)
- **Fluxo:**
  1. **Bar (`PRO_07_bar_bebado.png`):** `Tint Screen (0,0,0,0)` → `BGS Night` suave + `BGM` melancólica → `Show Picture 1: PRO_07_bar_bebado` → `Fadein Screen`.
  2. **`\N[1]` *(bêbado, voz quebrada)*:**
     > "Uma vida inteira engolindo sapo… sorrindo para gente podre… me matando por uma mulher que tinha nojo de mim. Para quê? Para terminar sem emprego, sem casa, sem nada. Que piada de vida… Se é para continuar existindo desse jeito, é melhor acabar com tudo hoje mesmo."
  3. **Faixa de Pedestres (`PRO_08A_faixa_pedestres.png` → `PRO_08B_faixa_farois.png`):**
     - `Fadeout Screen` → `Stop BGM` → `Show Picture 1: PRO_08A_faixa_pedestres` → `Fadein Screen` → `Wait 75 frames`.
     - Troca súbita para `Show Picture 1: PRO_08B_faixa_farois` + `Play SE: Horn` (buzina alta) → `Wait 30` → `Play SE: Wind7` / freada + `Shake Screen (7, 7, 25)` → `Play SE: Explosion2` (impacto seco **BAM!**) → `Flash Screen (255, 255, 255, 255)` `45 frames` → `Fadeout Screen` + `Stop BGS` + `Call Common Event #6` → `Wait 60 frames` (breu absoluto).
  4. **Monólogo Final (`PRO_09_rosto_lagrimas.png`):**
     - `Show Picture 1: PRO_09_rosto_lagrimas` → `Fadein Screen` (lento).
     - **`\N[1]` *(monólogo final)*:**
       > "Eu sempre vivi pelos outros… pelo chefe, pela empresa, por ela… e nunca fiz nada do que eu realmente queria. Se existir algum Deus aí fora… qualquer um… me dê uma segunda chance. Eu quero viver de verdade. Quero experimentar várias mulheres, viver uma aventura real, ficar longe de escritórios e fazer exatamente o que for da minha vontade…"
  5. Segue direto para a **Cena 8**.

---

### Cena 8: O Espaço Branco e o Chamado de Elaria `[IMAGEM ESTÁTICA]`
- **Mapa:** `Map002` (continuação de `VAR #11 == 6`) | **CG:** `PRO_10_elaria_holograma.png`
- **Fluxo:**
  1. `Flash Screen (255, 255, 255, 255)` `45 frames` → `Show Picture 1: PRO_10_elaria_holograma` → `BGM` etérea/mística (`Scene1` ou `Theme2`, vol `55`).
  2. **Elaria *(voz ecoando, fraca e entrecortada)*:**
     > "Eu estava procurando… alguém com uma vontade forte o suficiente para atravessar os planos… E no meio da escuridão, eu ouvi a sua voz."
  3. **`\N[1]`:**
     > "Quem é você…? Eu morri?"
  4. **Elaria:**
     > "Os seus desejos alcançaram o último vestígio da minha magia. Eu posso conceder a você o potencial para conquistar tudo o que pediu… liberdade, poder, mulheres, uma vida que seja verdadeiramente sua. Em troca… preciso que ajude o meu mundo."
  5. **`\N[1]` *(sem hesitar, interrompendo-a)*:**
     > "Eu aceito! Não importa o que seja, eu aceito!"
  6. *(Efeito de holograma falhando: `Move Picture 1` opacidade `90` → `230` → `60` → `200`, `Play SE: Noise` baixo).* **Elaria:**
     > "Não tenho muito tempo… minhas forças estão no fim. Escute bem: procure a verdade… comece por **Regalia**…"
  7. *(A voz começa a falhar e distorcer — `Play SE: Static`/`Noise` baixo).* **Elaria:**
     > "…não acredite… na mentira…"
  8. **Clarão branco total:** `Flash Screen (255, 255, 255, 255)` `60 frames` → `Play SE: Saint5` → `Fadeout Screen` → `Stop BGM` → `Call Common Event #6 (UTIL_CLEAR_CG)`.
  9. `SW #21 PROLOGO_MUNDO_REAL_CONCLUIDO = ON` → `VAR #11 = 7`.
  10. **Transição para Parte B:** `Transfer Player` para `Map004` (`Floresta de Regalia`, `(15, 10)`). *(Nota: enquanto apenas o Épico A estiver implementado e antes de `Map004` existir, encerra com aviso provisório de fim da Parte 1; no Épico B é ligado direto ao `Map004`.)*

---

## PARTE B — REENCARNAÇÃO, FLORESTA & VILAREJO 1 (Épico B: `Map004` & `Map005`)

### Cena 9: A Reencarnação em Klegor `[CENA RPG MAKER - AUTOMÁTICA]`
- **Mapa:** `Map004` (`Floresta de Regalia`) | **Trigger:** `EV001` (`Autorun`, condição `VAR #11 == 7`)
- **Participantes:** Protagonista restaurado para `Aethelis_Protagonist[0]` em `(15, 10)` + `EV002` Pai (`Aethelis_Prologo_Vila[0]`) em `(13, 10)` + `EV003`/`EV004` eventos visuais de árvore/rochas caídas.
- **Fluxo:**
  1. Restaura gráfico do Ator `#1` para `Aethelis_Protagonist[0]`, `Change Transparency: OFF`, `Tint Screen (0,0,0,0)`, `BGS Wind` / mata suave → `Fadein Screen`.
  2. Pai e `\N[1]` trabalham cortando lenha na encosta (pequena animação de movimento + `Play SE: Slash1` / madeira).
  3. **Acidente súbito:** `Play SE: Earth3` + `Shake Screen (8, 8, 45)` + `Play SE: Explosion1` → árvore gigante apodrecida e rochas desabam sobre a clareira (`Switch`/Self-Switch troca sprites de troncos/rochas e deita ambos os corpos imóveis no chão, `Damage` pose ou direção caída). `Stop BGS`.
  4. **Silêncio:** `Wait 120 frames` (2 segundos de silêncio absoluto).
  5. **Virada (Reencarnação):** `Play SE: Saint2` + `Show Animation` (luz sagrada no jogador) + `Flash Screen (255, 255, 210, 180)` `45 frames`. `\N[1]` levanta ofegante (`Balloon: !`).
  6. **Narração:**
     > *(Um brilho sutil envolve o corpo do jovem. Ele puxa o ar com força e desperta… As memórias da vida passada se fundem às do jovem lenhador: \N[1] agora está vivo em Aethelis).*
  7. **Transição:** `Fadeout Screen` → `SW #23 PROLOGO_REENCARNACAO_CONCLUIDA = ON` → `VAR #11 = 8` → `Transfer Player` para `Map005` (`Vilarejo 1`, `(34, 8)` voltado para cima diante da lápide).

---

### Cena 10: O Funeral e o Início da Jornada `[CENA RPG MAKER - AUTOMÁTICA]` → `[INÍCIO DA JOGABILIDADE]`
- **Mapa:** `Map005` (`Vilarejo 1 — Regalia`) | **Trigger:** `EV001` (`Autorun`, condição `VAR #11 == 8`)
- **Posições no Cemitério:** Lápide recém-fechada `(34, 6)` · Padre `(34, 5)` · `\N[1]` `(34, 8)` · Mãe `(33, 8)` · Irmã `(35, 8)` · 4–5 aldeões atrás (`y 9–10`).
- **Áudio:** `BGM` solene/triste (`Scene6` ou `Theme4`, vol `55`).
- **Fluxo:**
  1. `Change Transparency: OFF`, `Fadein Screen`.
  2. **Padre:**
     > "Que a luz guie a alma deste homem bom. Ele trabalhou duro todos os dias pela nossa vila e pelo sustento de sua família. Seu sacrifício e sua bondade jamais serão esquecidos por aqueles que ficam. Descanse em paz."
  3. **Mãe *(chorando)*:**
     > "Meu amor… como é que a gente vai seguir sem você…? Ainda bem que pelo menos \N[1] sobreviveu… eu não aguentaria perder vocês dois…"
  4. **Irmã *(enxugando as lágrimas)*:**
     > "Pai… eu vou sentir tanto a sua falta… \N[1], o que a gente vai fazer agora?"
  5. **`\N[1]` *(olhando para a lápide e depois para as duas, firme)*:**
     > "Não se preocupem. Eu estou aqui agora. Eu vou cuidar desta família… e vou viver esta vida como nunca vivi antes."
  6. **Encerramento & Entrega de Controle (`[INÍCIO DA JOGABILIDADE]`):**
     - `Fadeout Screen` → aldeões do funeral se dispersam (`SW #24 PROLOGO_FUNERAL_CONCLUIDO = ON` oculta a página de funeral e ativa a página cotidiana da vila — Mãe/Irmã perto de casa, Padre na igreja, alguns aldeões na praça).
     - `SW #1 PROLOGO_CONCLUIDO = ON` · `SW #2 ATO1_REGALIA_INICIADO = ON` · `VAR #1 ATO_ATUAL = 1` · `VAR #11 = 9`.
     - Atualiza Diário (`Aethelis_QuestLog`: inicia missão principal provisória *"Uma Nova Vida em Regalia — Explore o Vilarejo 1 e prepare-se para iniciar sua jornada."*).
     - `Play BGM: Town1` → `Fadein Screen` → controle 100% entregue ao jogador no Vilarejo 1!
  7. **Conexões livres após o Funeral:**
     - Saída Norte `(18–19, 0)` ↔ `Map004` Floresta de Regalia `(13, 20)`.
     - Saída Sul `(19–20, 31)` ↔ `Map001` Overworld `(12, 63)` (e `Map001` EV1 em `(12, 62)` transfere de volta para `Map005 (19, 30)`!).
