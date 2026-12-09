# Arco: Prólogo — Do Mundo Real a Aethelis

- **Slug:** `prologo`
- **Reinos / Facções envolvidas:** Mundo Real (Terra) · Plano Branco (Elaria) · Regalia (Floresta de Regalia & Vilarejo 1)
- **Pré-requisitos narrativos:** Início do jogo (`Novo Jogo` em `Map002`).
- **Regra de Nome do Protagonista:** Logo ao iniciar `Novo Jogo`, abre `Name Input Processing` para o Ator `#1` (padrão **`Klegor`**, máx. 12 caracteres). O nome escolhido é usado em **todo o jogo** via `\N[1]`, inclusive nas falas do Mundo Real.

---

## Resumo Executivo
Após anos dedicando sua vida a uma empresa ingrata e a um casamento frio, `\N[1]` é demitido por inveja de seu chefe no dia seguinte a uma grande entrega e, ao voltar para casa com flores tentando salvar o relacionamento, flagra a esposa traindo-o com o próprio chefe. Destruído, embriaga-se e é atropelado por um caminhão em uma faixa de pedestres à noite. No limiar da morte, seu desejo genuíno de viver para si mesmo, experimentar várias mulheres e ter uma aventura real alcança a enfraquecida deusa **Elaria** em um espaço branco. Ele aceita seu chamado para buscar a verdade a partir de **Regalia**, desperta no corpo do jovem lenhador morto em um desmoronamento na floresta e, após o funeral do pai no **Vilarejo 1**, assume o controle total para iniciar sua nova vida em Aethelis.

---

## Personagens-Chave
| Papel | Nome em Cena | Wrapper Visual (`systemPatterns.md` §3.1) | Motivação / Notas |
| :--- | :--- | :--- | :--- |
| **Protagonista (Mundo Real)** | `\N[1]` (padrão `Klegor`) | `Aethelis_Prologo_Moderno` (idx `0`, terno) | Trabalhador explorado; seu desejo de viver livremente, com várias mulheres e aventura, é genuíno e permanente até o fim da campanha. |
| **Esposa** | Esposa | Apenas CGs (rosto oculto/silhueta) | Interesseira e fria; trai `\N[1]` com o chefe e o expulsa de casa. |
| **Chefe** | Chefe | Apenas CGs (rosto oculto/silhueta) | Demite `\N[1]` por medo de perder o cargo enquanto mantém caso com a esposa. |
| **Elaria (Holograma)** | Elaria | CG `PRO_10_elaria_holograma.png` | Deusa da Luz exausta, translúcida e falhando; envia `\N[1]` a Regalia (*"procure a verdade… não acredite na mentira"*). |
| **Protagonista (Aethelis)** | `\N[1]` (padrão `Klegor`) | `Aethelis_Protagonist` (idx `0`) | Jovem lenhador cujo corpo acolhe a alma reencarnada após o desmoronamento. |
| **Pai** | Pai | `Aethelis_Prologo_Vila` (idx `0`) | Lenhador trabalhador; morre no desmoronamento da encosta na Cena 9. |
| **Mãe** | Mãe *(nome provisório)* | `Aethelis_Prologo_Vila` (idx `1`) | Devastada no funeral (Cena 10); aliviada por `\N[1]` ter sobrevivido. |
| **Irmã** | Irmã *(nome provisório)* | `Aethelis_Prologo_Vila` (idx `2`) | Jovem em luto no funeral (Cena 10); pergunta o que farão agora. |
| **Padre** | Padre *(nome provisório)* | `Aethelis_Prologo_Vila` (idx `3`) | Conduz a cerimônia no cemitério da igreja do Vilarejo 1. |

---

## Estados Globais do Arco (Switches, Variáveis & Eventos Comuns)

### Switches (Faixa Reservada `#21–#30` + Globais `#1–#2`)
- `#1 PROLOGO_CONCLUIDO` *(já alocada)* — ativada ao final da Cena 10 (`[INÍCIO DA JOGABILIDADE]`).
- `#2 ATO1_REGALIA_INICIADO` *(já alocada)* — ativada junto com `#1` ao liberar o jogador no Vilarejo 1.
- `#21 PROLOGO_MUNDO_REAL_CONCLUIDO` — ativada ao concluir a Cena 8 (clarão branco de Elaria).
- `#22 PROLOGO_VIU_CENA_NTR` — `ON` se o jogador escolheu **Sim** na Cena 6 (`Deseja visualizar a cena NTR (+18)?`), `OFF` se pulou.
- `#23 PROLOGO_REENCARNACAO_CONCLUIDA` — ativada ao final da Cena 9 (despertar na Floresta de Regalia).
- `#24 PROLOGO_FUNERAL_CONCLUIDO` — ativada ao final da Cena 10 (dispersão dos aldeões e controle liberado).
- `#25–#30` — reservadas para ajustes futuros do Prólogo / Vilarejo 1.

### Variáveis (Faixa Reservada `#11–#15` + Global `#1`)
- `#1 ATO_ATUAL` *(já alocada)* — inicia em `0` (Prólogo); muda para `1` (Ato I: Regalia) no fim da Cena 10.
- `#11 PROLOGO_ETAPA` — máquina de estados anti-softlock que coordena a transição entre `Map002`, `Map003`, `Map004` e `Map005`:
  - `0` = Name Input + Cena 1 (`Map002`)
  - `1` = Cena 2: Ida ao escritório (`Map003`)
  - `2` = Cenas 3 & 4: Demissão, expulsão e carro com flores (`Map002`)
  - `3` = Cena 5: Volta para casa ao pôr do sol (`Map003`)
  - `4` = Cenas 6, 6A (opcional) & 6B: Traição e flagra (`Map002`)
  - `5` = Cena 7a: Fuga de carro da casa (`Map003`)
  - `6` = Cenas 7b/c/d & 8: Bar, atropelamento, monólogo final e Elaria (`Map002`)
  - `7` = Cena 9: Desmoronamento e reencarnação na Floresta (`Map004`)
  - `8` = Cena 10: Funeral no Cemitério do Vilarejo 1 (`Map005`)
  - `9` = Prólogo encerrado / controle livre do jogador (`Map005` e `Map001`)

### Eventos Comuns Utilitários (Faixa `#6–#8`)
- `CE #6 UTIL_CLEAR_CG` — limpa Pictures `1` e `2`.
- `CE #7 UTIL_TRANSICAO_ESCURA` — `Fadeout` → `CE #6` → espera breve → `Fadein`.
- `CE #8 PROLOGO_CENA_6A_NTR_MANUAL` — **Espaço reservado +18 da Cena 6A**, isolado para edição manual limpa pelo autor (`docs/guides/cg-pictures-guide.md`).

---

## Decisões & Consequências
- **Nome do Protagonista (Cena 0 — Novo Jogo):** define `\N[1]` (padrão `Klegor`), usado desde a Cena 1 até o fim da campanha.
- **Cena 6 — Escolha NTR (+18):** *"Deseja visualizar a cena NTR (+18)?"*
  - **Sim:** ativa `SW #22 = ON`, executa `CE #8 PROLOGO_CENA_6A_NTR_MANUAL` e segue automaticamente para a Cena 6B.
  - **Não:** mantém `SW #22 = OFF` e pula direto para a Cena 6B.

---

## Fatiamento em Épicos (Vertical Slicing)
1. **Épico A — Prólogo Parte 1: Mundo Real & Chamado de Elaria (Cenas 0–8):** DB/CEs + 12 CGs/placeholders + `Map002` (Palco CG) + `Map003` (Avenida/Empresa) + todas as cutscenes até o clarão branco de Elaria.
2. **Épico B — Prólogo Parte 2: Reencarnação, Floresta & Vilarejo 1 (Cenas 9–10):** `Map004` (Floresta de Regalia) + `Map005` (Vilarejo 1 mediano provisório) + cutscene do desmoronamento + Funeral + entrega de controle + conexão bidirecional com Overworld `Map001`.
