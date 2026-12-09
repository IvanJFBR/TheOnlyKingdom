# Guia de Imagens Estáticas (CGs) & Substituição *Drop-in*

> **Manual permanente para o autor** — explica exatamente onde salvar, como nomear e como substituir qualquer imagem estática (`[IMAGEM ESTÁTICA]`) ou preencher o espaço reservado `+18` (Cena 6A) **sem quebrar eventos do RPG Maker MZ**.

---

## 1. Regra de Ouro (Substituição *Drop-in* em 1 Passo)
1. **Pasta única no projeto:** `img/pictures/`
2. **Formato e Resolução oficial:** **`.png`** em **`816 × 624 px`** (resolução exata da tela do jogo).
   - *Por quê?* Todos os eventos exibem cada CG em `(0, 0)` com escala `100%`. Mantendo `816 × 624 px`, sua imagem encaixa na tela inteira automaticamente sem distorção e sem precisar editar nenhum evento!
3. **Como trocar qualquer imagem no futuro:**
   - Salve a nova imagem dentro de `img/pictures/` **com o mesmíssimo nome listado na tabela abaixo** (sobrescrevendo o arquivo anterior).
   - **Pronto!** O jogo carrega a nova imagem imediatamente na ordem correta — **zero edição de eventos necessária**.

---

## 2. Lista Ordenada de Imagens — Prólogo (12 Slots)

> *Todos os 12 slots do Prólogo (`816×624 px`) foram gerados e validados na sub-issue `[W1-CG]` do Épico A.*

| Ordem | Arquivo exato em `img/pictures/` | Cena | Descrição da Cena (Resumo) | Status |
| :---: | :--- | :---: | :--- | :---: |
| **01** | `PRO_01_despedida.png` | Cena 1 | Entrada da casa, manhã cinzenta; protagonista de terno com pasta, esposa desfocada/de costas ao fundo (rostos ocultos). | Gerada (Anime VN 816×624) |
| **02** | `PRO_02_demissao.png` | Cena 3 | Escritório corporativo escuro; protagonista sentado diante da mesa; chefe virando cadeira executiva (rostos sombreados). | Gerada (Anime VN 816×624) |
| **03** | `PRO_03_expulso_predio.png` | Cena 4a | Protagonista jogado para fora da entrada do prédio pelos seguranças, caixa de pertences caída no chão. | Gerada (Anime VN 816×624) |
| **04** | `PRO_04_carro_flores.png` | Cena 4b | Interior do carro; foco no banco do passageiro com buquê de flores e caixa de chocolates. | Gerada (Anime VN 816×624) |
| **05** | `PRO_05_hall_roupas.png` | Cena 6 | Hall de entrada da casa em penumbra; peças de roupa masculina e feminina espalhadas levando ao quarto. | Gerada (Anime VN 816×624) |
| **06** | **`PRO_06A_ntr_01.png`** | **Cena 6A (+18)** | **`[ESPAÇO RESERVADO +18 — PREENCHIMENTO MANUAL]`** — Cena opcional NTR (se o jogador escolheu *Sim*). | **Placeholder limpo (816×624)** |
| **07** | `PRO_06B_flagra.png` | Cena 6B | Visão pelas costas do protagonista na porta; à frente apenas silhuetas/formatos sem rostos da esposa e do chefe. | Gerada (Anime VN 816×624) |
| **08** | `PRO_07_bar_bebado.png` | Cena 7b | Homem sentado sozinho em mesa de bar escura, cercado de garrafas e copos vazios. | Gerada (Anime VN 816×624) |
| **09** | `PRO_08A_faixa_pedestres.png` | Cena 7c-1 | Noite escura; protagonista cambaleando no meio de uma faixa de pedestres vazia. | Gerada (Anime VN 816×624) |
| **10** | `PRO_08B_faixa_farois.png` | Cena 7c-2 | Mesma faixa à noite, agora tomada por dois faróis fortíssimos de caminhão vindo em alta velocidade. | Gerada (Anime VN 816×624) |
| **11** | `PRO_09_rosto_lagrimas.png` | Cena 7d | Fundo escuro; esboço sombreado do rosto do protagonista de olhos fechados, com lágrimas escorrendo. | Gerada (Anime VN 816×624) |
| **12** | `PRO_10_elaria_holograma.png` | Cena 8 | Espaço completamente branco; Deusa **Elaria** (cabelos dourados, vestido-armadura branco/dourado/carmesim, espada e escudo) translúcida/falhando como holograma. | Gerada (Anime VN 816×624) |

---

## 3. Como Preencher Manualmente a Cena 6A (`+18` NTR) no RPG Maker MZ

A Cena 6A foi **isolada de propósito em um Evento Comum próprio** para você editar com total liberdade sem tocar na cutscene principal:

1. **Troca simples (1 imagem estática):**
   - Salve sua imagem `+18` (`816 × 624 px`) em `img/pictures/PRO_06A_ntr_01.png` (substituindo o placeholder).
2. **Múltiplas imagens ou diálogos extras (sequência +18 completa):**
   - Salve as imagens adicionais em `img/pictures/` seguindo a mesma ordem:
     - `PRO_06A_ntr_01.png`
     - `PRO_06A_ntr_02.png`
     - `PRO_06A_ntr_03.png` *(quantas quiser)*
   - Abra o **RPG Maker MZ** → pressione **`F9` (Banco de Dados)** → aba **Eventos Comuns** → selecione **`008: PROLOGO_CENA_6A_NTR_MANUAL`**.
   - Substitua o aviso de espaço reservado pelos seus comandos **`Exibir Imagem` (ID `1`, origem Superior Esquerdo `0,0`)** e **`Exibir Texto`** — ou use o plugin **`PictureAnimation`** já instalado para sequências animadas!
   - Ao final do Evento Comum `008`, o jogo retorna **automaticamente** para a **Cena 6B (O Flagra)**.

---

## 4. Convenção para Próximos Arcos (Ato I em diante)
Para manter a pasta `img/pictures/` organizada ao longo de toda a campanha, cada novo arco usará seu prefixo ordenado:
- `PRO_01..10_*.png` — Prólogo
- `REG_01..NN_*.png` — Ato I (Regalia)
- `FER_01..NN_*.png` — Ato II (Feralis)
- `SYL_01..NN_*.png` — Ato III (Sylvanel)
- `CEL_01..NN_*.png` — Ato IV (Celestia)
- `ELD_01..NN_*.png` / `ONI_01..NN_*.png` — Eldorath & Terras Oni
