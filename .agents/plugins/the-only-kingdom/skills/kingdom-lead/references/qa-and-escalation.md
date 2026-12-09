# Protocolo de QA, Escalonamento e Anti-Loop

## 1. Checklists de Revisão do Especialista (Antes de Aprovar uma Issue)

### Checklist — Mapas (RMMZ Nativo / Wave 2)
- [ ] Mapa criado/pintado nativamente em `data/MapXXX.json` (nenhum uso do MCP `tiled` / plugin TiledMZ).
- [ ] Escala `48×48 px`, `tilesetId` e dimensões batem com `regions.md` / Issue.
- [ ] Autotiles com bordas corretas (costas, rios, penhascos) e nenhum "void" (tile transparente sem base na camada 0).
- [ ] Objetos B–E nas camadas 2–3 com colisão coerente (`place_object` → `collision` revisado); copas/telhados não bloqueiam caminhos indevidamente.
- [ ] Region IDs pintados na camada 5 conforme convenção (`systemPatterns.md`).
- [ ] `check_passability` confirmou entradas, pontes, portas e caminhos críticos.
- [ ] `render_map` gerado e inspecionado visualmente (PNG anexado como evidência) + `validate_project` sem erros.
- [ ] **Blueprint atualizado:** após aprovar, o Especialista preenche a Parte B (As-Built) do mapa em `regions.md` (coordenadas reais, desvios, renders); na Wave 3, registra os eventos criados.

### Checklist — Banco de Dados & Cenas (RMMZ / Waves 1 e 3)
- [ ] IDs de switches, variáveis, mapas e itens batem com as faixas reservadas no Épico.
- [ ] Eventos criados com builders estruturados (`create_npc`, `create_chest`, `create_transfer`, `build_*`), sem comandos corrompidos.
- [ ] Todos os `Autorun` têm condição de saída (Self-Switch / Switch) para impedir soft-lock.
- [ ] Diálogos fiéis ao `scenes.md` e dentro da largura da janela (`wrap: true`).
- [ ] `validate_project` e `validate_references` passaram sem erros estruturais (0 referências quebradas).
- [ ] Transferências conferidas nos dois sentidos (origem e destino em tiles passáveis).

### Checklist — Pesquisa, Curadoria de Assets & PDFs/Relatórios (Anti-Carimbo)
- [ ] **Modelo adequado:** pesquisa curada e geração de PDFs/relatórios executados com `pro` ou `inherit` (nunca `flash` ou `flash_lite`).
- [ ] **Aderência estética & técnica rigorosa:** todas as opções recomendadas combinam visualmente com a referência do projeto (JRPG 2D top-down pixel art detalhado estilo Winlu, nativo RMMZ `48×48`). **ZERO** opções 2.5D/3D pré-renderizadas, isométricas ou dependentes de parallax.
- [ ] **Anti-Cota / Anti-Enchimento de Linguiça:** nenhuma opção fraca/fora do escopo foi incluída só para "fazer número"; se só 1–2 produtores têm nível equivalente, isso está explícito e honesto.
- [ ] **Preços reais e comparáveis:** preços verificados sem estimativas vagas, com comparação limpa em USD e BRL (quando aplicável) e filtro estrito de packs que realmente servem aos biomas de Aethelis.
- [ ] **Inspeção visual direta do PDF pelo Especialista:** páginas do PDF abertas e verificadas visualmente (layout legível em tela de celular — formato vertical/mobile-friendly de verdade, sem texto minúsculo nem tabelas apertadas de 9 colunas esmagadas em A4!).

### Checklist — Escopo, Plugins/Assets, CGs & Higiene
- [ ] Varredura de plugins e assets respeitada: nenhum plugin ou asset inexistente foi referenciado (se faltou algum recurso, foi aberta issue bloqueante `[W1-PLUGIN]`/`[W1-ASSET]`/`[W1-CG]`).
- [ ] **CGs / Imagens Estáticas:** arquivos em `img/pictures/` com resolução `816×624` e nomenclatura ordenada (`<ARCO>_<ORDEM>_<slug>.png`); cenas `+18` manuais ou não geráveis com placeholder limpo; `docs/guides/cg-pictures-guide.md` atualizado para troca *drop-in*.
- [ ] **Prontidão para troca de assets:** papéis fixos usam sprites/faces `Aethelis_*` (nunca `Actor*`/`People*` direto); skills usam animações documentadas; efeitos repetidos passam por Evento Comum utilitário (`#5–#10`); issue com asset provisório tem label `placeholder`.
- [ ] Apenas arquivos declarados no **File-Ownership** da issue foram alterados.
- [ ] Nenhum arquivo temporário ou lixo foi deixado na raiz do repositório.

---

## 2. Política de Retornos, Escalonamento e Circuit Breaker

```text
Tentativa 1 (Worker padrão: modelo médio+, nunca low/lite)
   │
   ├─► Passou QA? ──► APROVADO (fecha issue + atualiza Memory Bank)
   │
   ▼ Reprovado → Retorno #1 (feedback cirúrgico com lista exata de correções)
Tentativa 2 (mesmo Worker)
   │
   ├─► Mesmo erro repetido sem progresso? ──► ESCALONAMENTO PRECOCE!
   ├─► Passou QA? ──► APROVADO
   │
   ▼ Reprovado → Retorno #2 (feedback cirúrgico)
Tentativa 3 (mesmo Worker)
   │
   ├─► Passou QA? ──► APROVADO
   │
   ▼ Reprovado → Retorno #3 (LIMITE DO MODELO PADRÃO ATINGIDO)
   │
   ═══════════ ESCALONAMENTO DE MODELO ═══════════
   Encerra Worker padrão. Abre NOVO Worker em modelo superior (`pro` / `inherit` / Opus).
   Envia: Prompt da Issue + resumo compacto (≤ 15 linhas) das falhas anteriores.
   │
Tentativa 4 (Worker escalonado — tentativa 1/2)
   ├─► Passou QA? ──► APROVADO
   ▼ Reprovado → Feedback cirúrgico final
Tentativa 5 (Worker escalonado — tentativa 2/2)
   ├─► Passou QA? ──► APROVADO
   │
   ═══════════ CIRCUIT BREAKER (TRAVA ABSOLUTA) ═══════════
   PARE IMEDIATAMENTE.
   1. Comente na Issue no GitHub: o que foi tentado, causa-raiz do bloqueio e opções.
   2. Aplique label `needs-human` (se existir) ou marque `[BLOQUEADO - HUMANO]` no comentário.
   3. Atualize `.agents/memory/activeContext.md`.
   4. Reporte ao usuário pedindo decisão antes de gastar mais tokens.
```

---

## 3. Regras de Feedback Cirúrgico (Como Devolver ao Worker)

Ao reprovar uma entrega, **nunca** responda "não ficou bom, refaça". Use sempre este formato curto:
1. **O que passou:** liste em 1 linha o que já está certo (para o Worker não desfazer trabalho válido).
2. **Falhas objetivas (numeradas):**
   - `[Arquivo / Coordenada / Event ID]` — O que está errado vs. o que deve ser.
3. **Verificação exigida:** qual validação rodar novamente antes de devolver.

---

## 4. Relatório Final Sucinto & Casos de Teste Manuais (Obrigatório)

Ao encerrar entregas, Waves ou Épicos, o Especialista responde ao usuário **sem floreio** neste formato enxuto:

```markdown
### Resumo das Entregas
| Issue | Entrega | Commit | Status |
| :---: | :--- | :---: | :---: |
| `#N` | <1 frase objetiva do que foi entregue> | `<hash>` | Concluída |

### Casos de Teste (Verificação Manual no Jogo)
1. **[CT-01] <Nome curto>:** <Ação exata no jogo> → **Esperado:** <Comportamento verificável>.
2. **[CT-02] <Nome curto>:** <Ação exata no jogo> → **Esperado:** <Comportamento verificável>.

### Próximo Passo
- <1 linha com a próxima issue desbloqueada>
```

- **Regras de estilo:** direto ao ponto, sem introduções longas, sem repetir o mesmo fato em vários parágrafos.
- **Cobertura e clareza dos casos de teste:** cada caso de teste DEVE trazer o **passo a passo exato de como executar** (ex.: menu/atalho no RPG Maker MZ, aba do Banco de Dados, qual Tropa/Skill selecionar, qual tecla apertar) + **Resultado Esperado** verificável. Nunca escrever apenas "testar X em Battle Test" sem dizer exatamente onde clicar e o que configurar.
- **Fechamento do Épico:** ao concluir a Wave 4 (`[W4-QA]`), manter o Épico pai **aberto** (`In Progress` no Project `#1`) até o usuário executar os casos de teste e autorizar o fechamento.
