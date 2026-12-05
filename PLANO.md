# PLANO.md — Reconstrução do site RR Automotive

Trabalho na branch `reconstrucao`. O site atual (branch `main`, GitHub Pages, rrautomotive.com.br) fica no ar, sem mudanças, até a Fase 5. Uma fase por vez; ao fim de cada uma: testar, atualizar este plano e o STATUS.md, commit em português e esperar o "pode seguir" do dono.

## Fase 0 — Diagnóstico e inventário (sem mudar o site)

- [x] Ler o site atual, a Central de atualizações e os projetos irmãos (InfoTech, OBD PRO Site, Manager App, App RR Automotive)
- [x] `docs/INVENTARIO.md`: conteúdo, preços, links, imagens, SEO, produtos, problemas
- [x] Mapear quem depende da Central de atualizações (app, script de publicação, Chrome do kit)
- [x] `docs/ARQUITETURA.md`: proposta de tecnologia, hospedagem e organização
- [ ] Aprovação do dono e respostas às decisões abaixo

## Fase 1 — Padrão RR (manual da marca)

- [ ] Unir as `IDENTIDADE.md` do InfoTech, OBD PRO Site e Manager em `docs/MARCA-RR.md` (versão 1)
- [ ] Base comum: Azul RR, Creme RR, tema escuro, superfícies, estados, fontes, espaçamentos, cantos, sombras
- [ ] Cor de destaque de cada produto (OBD PRO ciano, Manager dourado, InfoTech creme, Compressor a definir, TPMS e App a definir)
- [ ] Kit de peças: botão, cartão, selo, aviso, campo; regras (um destaque por tela, ícones SVG, contraste AA, reduzir movimento)
- [ ] Página `/padrao` ao vivo para o dono ver e aprovar

## Fase 2 — Base do projeto

- [ ] Next.js 16 + React 19 + TypeScript + Tailwind 4, exportação estática
- [ ] `AGENTS.md`, `CLAUDE.md`, `STATUS.md`; `.gitignore`
- [ ] Fontes por `next/font`, logos em `public/marca/`, script de otimização de imagens
- [ ] Central de atualizações movida para `public/atualizacoes/` sem mudar nenhum endereço
- [ ] `dados/produtos.ts` e `dados/contato.ts`
- [ ] Teste: build gera `out/` e os arquivos da Central saem idênticos aos atuais

## Fase 3 — Páginas

- [ ] Início: o que é a RR, ecossistema, produtos
- [ ] Página de cada produto (resumo, para quem, situação, botão para o site dele)
- [ ] Nossa história: linha do tempo InfoTech → OBD PRO → Manager → Compressor
- [ ] Central de atualizações no visual novo (lendo os JSON no build)
- [ ] Contato, Privacidade
- [ ] Reaproveitar o que funciona hoje: demonstração do OBD PRO e calculadora do Manager (decidir com o dono)

## Fase 4 — Qualidade

- [ ] Imagens WebP/AVIF em tamanhos certos
- [ ] SEO: títulos, descrição, Open Graph, sitemap, robots, canônica, dados estruturados (Organization)
- [ ] Teste no celular, no computador e no Chrome do kit (sem domínios bloqueados)
- [ ] Lighthouse (meta: 90+ em desempenho, acessibilidade, boas práticas e SEO)

## Fase 5 — Publicação (só com autorização do dono)

- [ ] GitHub Actions que gera e publica o site
- [ ] Ensaio: conferir os endereços da Central byte a byte e a atualização no emulador do kit
- [ ] Troca da fonte do GitHub Pages; plano de volta se algo falhar
- [ ] Conferir rrautomotive.com.br, Central e tablets depois da troca

## Fase 6 — Levar o padrão aos outros

- [ ] Site do Compressor nasce no Padrão RR
- [ ] Ajustar OBD PRO Site, Manager App e InfoTech ao `MARCA-RR.md`, um de cada vez, cada um no seu projeto e com aprovação

## Decisões pendentes do dono

1. **Hospedagem:** GitHub Pages com build automático (recomendado) ou Firebase Hosting.
2. **Repositório:** mesmo repositório, branch `reconstrucao` (em uso nesta fase) ou pasta/repositório novos.
3. **Produtos no site:** InfoTech, OBD PRO, Manager, Compressor e App com certeza? TPMS como "em desenvolvimento" ou fora? Campanhas, Stick e Chaves ficam fora (recomendado).
4. **Nome oficial:** "RR Compression Pro" (usado na Central e no app) ou "RR Compressor"?
5. **Preços no site institucional:** mostrar (como hoje) ou só levar ao site de cada produto (recomendado, evita preço desatualizado)?
6. **Endereço do Manager:** usar rrmanager.com.br como principal?
