# STATUS.md — Reconstrução do site RR Automotive

## 2026-12-05 — Fase 0 concluída, aguardando aprovação

**Feito**
- Branch `reconstrucao` criada; `main` (site no ar) intocada.
- `docs/INVENTARIO.md`: tudo o que o site atual tem, os produtos da RR e os problemas encontrados.
- `docs/ARQUITETURA.md`: proposta (Next.js estático no GitHub Pages, Central com endereços congelados, `MARCA-RR.md` como manual do padrão).
- `PLANO.md`: fases 0 a 6 e decisões pendentes.

**Verificado**
- O App RR Automotive lê `rrautomotive.com.br/atualizacoes/app/atualizacao.json` (`UpdateLogic.kt` e testes).
- O script `publicar_atualizacao.py` grava na raiz do site passada em `--raiz`.
- O Chrome do kit bloqueia tudo fora de uma lista; Google Fonts está fora dela.
- Nenhum arquivo do site foi alterado.

**Próximo passo**
- Dono responde às decisões pendentes do PLANO.md e aprova a Fase 0.
- Depois: Fase 1, Padrão RR (`docs/MARCA-RR.md` e página `/padrao`).
