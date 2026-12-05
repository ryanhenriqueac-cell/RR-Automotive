# STATUS.md — Reconstrução do site RR Automotive

## 2026-12-05 — Fase 1 (base do projeto) concluída, aguardando "pode seguir"

**Feito**
- Projeto Next.js 16.4.6 + React 19.3 + TypeScript + Tailwind 4, com exportação estática (`out/`, `trailingSlash`).
- `AGENTS.md` e `CLAUDE.md` no padrão dos projetos irmãos, com a regra dos endereços da Central de atualizações.
- Fontes Exo 2, Bebas Neue e Share Tech Mono por `next/font`; logos RR em `public/marca/` (copiados do InfoTech).
- `globals.css` com os tokens do Padrão RR e a cor do produto em variável (`--produto`, `--produto-2`, `--produto-tinta`), trocada por `data-produto` (RR creme, OBD PRO ciano, Manager dourado).
- Página inicial provisória com `noindex` (`src/dados/site.ts`, `SITE_PUBLICO = false`).
- Ordem das fases trocada no PLANO.md: base (Fase 1) antes do Padrão RR (Fase 2).
- Arquivos do site antigo continuam na raiz, intactos; `atualizacoes/` ainda não foi movida (de propósito, ver PLANO.md).

**Testado**
- `npm run lint`: sem erros.
- `npm run build`: 3 páginas estáticas geradas, `out/` com 1,1 MB.
- `out/index.html`: título correto, `noindex, nofollow`, nenhuma referência a fonts.googleapis/gstatic; 8 arquivos de fonte em `out/_next/static/media/`.

**Próximo passo**
- Fase 2: `docs/MARCA-RR.md` (Padrão RR v1) e página `/padrao` com cores, fontes e peças para o dono aprovar.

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
