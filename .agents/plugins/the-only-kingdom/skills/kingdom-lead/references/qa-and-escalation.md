# Protocolo de QA, Escalonamento e Anti-Loop

## 1. Checklists de Revisão do Especialista (Antes de Aprovar uma Issue)

### Checklist — Mapas (Tiled / Wave 2 — PROIBIDO pintar no RMMZ)
- [ ] Mapa criado/editado **exclusivamente no Tiled** em `maps/Map<ID>.tmj` (nenhum tile pintado diretamente no RMMZ).
- [ ] Escala `48×48 px` e dimensões batem com `regions.md`.
- [ ] 4 Group Layers corretos (`Below` zIndex 1, `Same` zIndex 3, `Above` zIndex 4, `System` com metadados padrão).
- [ ] `tiled_validate` e `tiled_check_connectivity` passaram sem erros.
- [ ] `tiled_render_map` / `tiled_render_preview` inspecionado visualmente (sem bordas quebradas, sem portas bloqueadas).
- [ ] Script oficial rodou com `ok: true`: `powershell -ExecutionPolicy Bypass -File Tiled\tools\export_to_rmmz.ps1 -MapId <ID>` (gerou `maps/Map<ID>.json`, tilesets `maps/*.json` com `"../img/tilesets/..."` ≤ 1024×1024 e `img/parallaxes/!map<ID>.png` com `(L*48) × (A*48)`).
- [ ] Container `data/MapXXX.json` sincronizado no RMMZ (`width`, `height`, `parallaxName: "!map<ID>"`, `parallaxShow: true`).

### Checklist — Banco de Dados & Cenas (RMMZ / Waves 1 e 3)
- [ ] IDs de switches, variáveis, mapas e itens batem com as faixas reservadas no Épico.
- [ ] Eventos criados com builders estruturados (`create_npc`, `create_chest`, `create_transfer`, `build_*`), sem comandos corrompidos.
- [ ] Todos os `Autorun` têm condição de saída (Self-Switch / Switch) para impedir soft-lock.
- [ ] Diálogos fiéis ao `scenes.md` e dentro da largura da janela (`wrap: true`).
- [ ] `validate_project` e `validate_references` passaram sem erros estruturais (0 referências quebradas).
- [ ] Transferências conferidas nos dois sentidos (origem e destino em tiles passáveis).

### Checklist — Escopo, Plugins/Assets & Higiene
- [ ] Varredura de plugins e assets respeitada: nenhum plugin ou asset inexistente foi referenciado (se faltou algum recurso, foi aberta issue bloqueante `[W1-PLUGIN]`/`[W1-ASSET]`).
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
