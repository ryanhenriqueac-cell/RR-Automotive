# PLANO.md — Reconstrução do site RR Automotive

Trabalho na branch `reconstrucao`. O site atual (branch `main`, GitHub Pages, rrautomotive.com.br) fica no ar, sem mudanças, até a Fase 5. Uma fase por vez; ao fim de cada uma: testar, atualizar este plano e o STATUS.md, commit em português e esperar o "pode seguir" do dono.

## Fase 0 — Diagnóstico e inventário (sem mudar o site)

- [x] Ler o site atual, a Central de atualizações e os projetos irmãos (InfoTech, OBD PRO Site, Manager App, App RR Automotive)
- [x] `docs/INVENTARIO.md`: conteúdo, preços, links, imagens, SEO, produtos, problemas
- [x] Mapear quem depende da Central de atualizações (app, script de publicação, Chrome do kit)
- [x] `docs/ARQUITETURA.md`: proposta de tecnologia, hospedagem e organização
- [x] Aprovação do dono (2026-12-05: "pode seguir passo a passo"); decisões abaixo seguem a recomendação até resposta

## Fase 1 — Base do projeto

Ordem trocada com o Padrão RR em 2026-12-05: a página `/padrao` precisa do projeto Next.js para existir.

- [x] Next.js 16 + React 19 + TypeScript + Tailwind 4, exportação estática
- [x] `AGENTS.md`, `CLAUDE.md`, `.gitignore`
- [x] Fontes por `next/font`, logos em `public/marca/`
- [x] Tokens de cor com a cor do produto em variável (`--produto`), base do Padrão RR
- [x] Página inicial provisória com "noindex" (`dados/site.ts`)
- [x] ~~Script de otimização de imagens~~ dispensado na Fase 4: o site só tem 2 logos
- [x] Central de atualizações sem mudar endereço (2026-12-10): a pasta oficial continua `atualizacoes/`; `scripts/preparar-central.mjs` copia para `public/atualizacoes/` antes do dev e do build
- [x] `dados/produtos.ts` e `dados/contato.ts` (feito na Fase 3)

## Fase 2 — Padrão RR (manual da marca)

- [x] Unir as `IDENTIDADE.md` do InfoTech, OBD PRO Site, Manager e as cores do app em `docs/MARCA-RR.md` (versão 1)
- [x] Base comum: Azul RR, Creme RR, tema escuro, superfícies, estados, fontes, cantos
- [x] Cor de cada produto: RR/InfoTech/App creme, OBD PRO ciano, Manager dourado (em uso); Compression laranja e TPMS violeta (propostas); contraste AA conferido
- [x] Kit de peças em `src/componentes/ui/` (botão, cartão, selo, aviso) usando a cor `produto`; regras de uso
- [x] Página `/padrao` ao vivo
- [x] Aprovação do dono (2026-12-07: "aprovado, segue"; logos em vetor continuam pendentes)

## Fase 3 — Páginas

- [x] `dados/produtos.ts` e `dados/contato.ts` (um só lugar para produtos e contatos)
- [x] Cabeçalho (menu do celular sem JavaScript) e rodapé
- [x] Início: topo, produtos (cartão na cor de cada um), ecossistema, a empresa, contato
- [ ] Página de cada produto (decidir com o dono se vale a pena: hoje cada cartão leva direto ao site do produto)
- [ ] Nossa história: linha do tempo InfoTech → OBD PRO → Manager → Compressor
- [x] Central de atualizações no visual novo (lendo os JSON no build)
- [x] Contato, Privacidade (2026-12-11; falta o dono dizer se quer CNPJ e e-mail na política)
- [ ] Reaproveitar o que funciona hoje: demonstração do OBD PRO e calculadora do Manager (decidir com o dono)

## Fase 4 — Qualidade

- [x] Imagens WebP em tamanhos certos (só há 2 logos: convertidos à mão, sem script)
- [x] SEO: títulos, descrição, Open Graph, sitemap, robots, canônica, dados estruturados (Organization)
- [x] Teste no computador e em tela de celular; site sem recursos de fora
- [ ] Teste no Chrome do kit e em celular de verdade; decidir a liberação do Instagram, rrobdpro.com.br e rrinfotech.com.br no kit (projeto do app)
- [x] Lighthouse (2026-12-11: desempenho 93 a 97, acessibilidade 100, boas práticas 100; SEO 69 só pelo "noindex"; medir de novo na publicação) (meta: 90+ em desempenho, acessibilidade, boas práticas e SEO)

## Fase 5 — Publicação (só com autorização do dono)

- [ ] Antes da troca: trazer da `main` as versões do app publicadas depois da 0.3.0; o site antigo fica na raiz como plano de volta
- [x] GitHub Actions que gera e publica o site (`.github/workflows/publicar.yml`; ainda não rodou: só roda na `main`)
- [x] Roteiro da troca e da volta: `docs/PUBLICACAO.md`
- [x] Ensaio: site gerado do zero numa cópia limpa e Central conferida byte a byte
- [ ] Atualização no emulador do kit
- [ ] Troca da fonte do GitHub Pages; plano de volta se algo falhar
- [ ] Conferir rrautomotive.com.br, Central e tablets depois da troca

## Fase 6 — Levar o padrão aos outros

- [ ] Site do RR Compression nasce no Padrão RR
- [ ] Ajustar OBD PRO Site, Manager App e InfoTech ao `MARCA-RR.md`, um de cada vez, cada um no seu projeto e com aprovação

## Decisões pendentes do dono

1. **Hospedagem:** GitHub Pages com build automático (recomendado) ou Firebase Hosting.
2. **Repositório:** mesmo repositório, branch `reconstrucao` (em uso nesta fase) ou pasta/repositório novos.
3. **Produtos no site:** InfoTech, OBD PRO, Manager, Compressor e App com certeza? TPMS como "em desenvolvimento" ou fora? Campanhas, Stick e Chaves ficam fora (recomendado).
4. ~~Nome oficial~~ decidido em 2026-12-07: **RR Compression**.
5. **Preços no site institucional** (seguindo a recomendação: sem preços): mostrar (como hoje) ou só levar ao site de cada produto (recomendado, evita preço desatualizado)?
6. ~~Endereço do Manager~~: rrmanager.com.br (é o domínio do sistema novo, conforme STATUS do Manager App).
