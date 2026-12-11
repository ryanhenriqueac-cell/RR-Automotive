# STATUS.md — Reconstrução do site RR Automotive

## 2026-12-11 — Fase 5 preparada, aguardando a autorização do dono para publicar

**Feito**
- `.github/workflows/publicar.yml`: a cada push na `main`, gera e publica o site. Nada foi enviado ao GitHub.
- `npm run conferir-central`: compara a Central gerada (ou a publicada) com os arquivos oficiais, byte a byte.
- `docs/PUBLICACAO.md`: passo a passo da troca, conferência e volta. Site antigo mantido na raiz e `.nojekyll` para a volta funcionar.

**Testado**
- Cópia limpa do repositório: `npm ci`, lint, build e conferência da Central ok (no Windows; o GitHub usa Linux).
- Comparação com o site no ar: só o `catalogo.json` difere (nome do RR Compression).
- Consulta ao GitHub: Pages hoje em "branch main", domínio e HTTPS ligados.
- Não testado: a publicação no GitHub e o emulador do kit.

**Próximo passo**
- Dono autoriza a troca (`docs/PUBLICACAO.md`). Sem resposta, valem as recomendações: só cartões por produto, situações como estão, privacidade só com WhatsApp, "Nossa história" depois.

## 2026-12-11 — Fase 4 (qualidade), falta só o teste em aparelho real

**Feito**
- Logos em WebP (cabeçalho de 10 KB para 3 KB, rodapé de 76 KB para 12 KB); ícones quadrados do site (`favicon.ico`, `icon.png`, `apple-icon.png`).
- SEO: endereço canônico, Open Graph com imagem própria (`public/marca/compartilhar.jpg`), `sitemap.xml`, `robots.txt`, dados da empresa (schema.org). `/padrao/` fora do Google sempre; o resto segue com "noindex" até a publicação.
- Página 404 em português. Textos "aguardando aprovação" do Padrão RR corrigidos.

**Testado**
- `npm run lint` e `npm run build` ok. Nenhum recurso carregado de outro domínio.
- Lighthouse de celular no site gerado (servidor local): desempenho 93 a 97 (uma primeira medição do início deu 77 e não se repetiu em três novas), acessibilidade 100, boas práticas 100, SEO 69 só por causa do "noindex".
- Não testado: Chrome do kit e celular de verdade.

**Observação para o dono (projeto do app)**
- O Chrome do kit (`ChromePolicy.kt`) não libera instagram.com, rrobdpro.com.br nem rrinfotech.com.br: no tablet, esses links do site abrem bloqueados.

**Próximo passo**
- Respostas do dono (história, situação dos produtos, página por produto, CNPJ/e-mail). Depois: preparar a Fase 5, que só publica com autorização.

## 2026-12-11 — Fase 3, etapa 3 (contato e privacidade) pronta para o dono ver

**Feito**
- `/contato/`: três assuntos que abrem o WhatsApp com mensagem pronta, mais Instagram. Link no menu e no rodapé.
- `/privacidade/`: descreve só o que o site faz (sem cadastro, cookies ou contagem de visitas; GitHub Pages, WhatsApp e Instagram) e leva às políticas dos produtos. Link no rodapé.

**Testado**
- `npm run lint` e `npm run build` ok; as duas páginas conferidas no computador e no celular. As três políticas dos produtos estão no ar (200).

**Próximo passo**
- Com o dono: CNPJ/e-mail na política, "Nossa história", situação dos produtos, página por produto. Depois: Fase 4 (qualidade).

## 2026-12-10 — Fase 3, etapa 2 (Central de atualizações) pronta para o dono ver

**Feito**
- Página `/atualizacoes/` no Padrão RR, lendo os JSON no build (sem JavaScript para montar a lista). Âncoras `#app`, `#obd-pro` e `#compression` mantidas.
- Os arquivos continuam em `atualizacoes/`; `scripts/preparar-central.mjs` copia para `public/atualizacoes/` antes do dev e do build. O script de publicação do app não muda.
- Trava: o build para se um JSON estiver inválido, se o APK não existir ou se o sha256 não conferir.
- Nome "RR Compression" no `catalogo.json`; `.gitattributes` fixa os JSON em LF e o APK como binário.

**Testado**
- `npm run lint` e `npm run build` ok; trava testada com sha256 errado (build barrado).
- Comparação com o site no ar: `atualizacao.json`, APK 0.3.0 e os dois `versao.json` idênticos byte a byte; `catalogo.json` só muda o nome do Compression.
- Capturas em 1300 px e 390 px sem problemas.
- Não testado: emulador do kit (fica para a Fase 5).

**Próximo passo**
- Página de privacidade e contato. Com o dono: datas e marcos da "Nossa história", página por produto, situação dos produtos.

## 2026-12-07 — Fase 3, etapa 1 (início, cabeçalho, rodapé) pronta para o dono ver

**Feito**
- Padrão RR v1 aprovado pelo dono ("aprovado, segue").
- `src/dados/produtos.ts`: 6 produtos com tipo, resumo, pontos, situação e link; `src/dados/contato.ts`: WhatsApp e Instagram.
- Situação conferida em 2026-12-07: rrobdpro.com.br, rrmanager.com.br e rrinfotech.com.br no ar (200) = Disponível. RR Compression = Em breve (firmware final V2.4, sem canal de venda). App = Em breve (no plano do app, OBD e Compression ainda em simulação; falta bancada com aparelho real). TPMS = Em desenvolvimento (resultados ainda simulados), sem promessas de recurso.
- Ícones SVG próprios (`componentes/icones.tsx`); sem fotos de produto (não há fotos reais; o render antigo do OBD tem selos CE/RoHS e o site do OBD deixou de usá-lo).
- Cabeçalho fixo com menu do celular em `<details>` (sem JS) e rodapé com logo completo, produtos, links e contatos.
- Página inicial: topo, produtos, ecossistema (com o aviso de que não há sincronização automática), a empresa, contato. Textos do site atual; no topo foi acrescentado "informação técnica".

**Testado**
- `npm run lint` sem erros; `npm run build` ok.
- Capturas em 1300 px e 390 px: layout certo, fontes da marca carregando (servidas de /_next/static/media, 200).

**Observação**
- O link "Atualizações" ainda dá 404 no site novo: a Central entra numa próxima etapa (pasta `atualizacoes/` para `public/`).

**Próximo passo**
- Dono olha a página inicial e decide: página própria por produto ou só os cartões; página "Nossa história" (precisa das datas e marcos com o dono).
- Depois: Central de atualizações no site novo.

## 2026-12-07 — Fase 2 (Padrão RR v1) pronta para aprovação

**Feito**
- Decisão do dono: nome oficial **RR Compression** (registrado no AGENTS.md).
- `docs/MARCA-RR.md`: manual do Padrão RR v1 (marca, cores, cor de cada produto, fontes, peças, regras, como cada projeto segue o padrão, diferenças em relação ao que existe hoje).
- `globals.css`: cores de Compression (laranja `#F0913A`) e TPMS (violeta `#8B7CF6`) como **proposta**.
- Kit em `src/componentes/ui/`: botão, cartão, selo, aviso, sem cor fixa de produto (usam `--produto`).
- Página `/padrao` com marca, cores, cor de cada produto lado a lado, fontes, botões, avisos, selos e regras.

**Testado**
- `npm run lint` sem erros; `npm run build` gera `/`, `/padrao` e `/_not-found`.
- Contraste das cinco cores de produto calculado (todas acima de 4,5:1; tabela no MARCA-RR.md).
- Captura de tela no Chrome em 1300 px e em 390 px (celular): sem estouro de largura, cores e fontes certas.

**Observação para o dono**
- Dourado do Manager, laranja do Compression e o amarelo de "Atenção" são tons próximos; lado a lado se distinguem, mas vale olhar em `/padrao`.

**Próximo passo**
- Dono aprova ou ajusta as cores propostas (Compression, TPMS) e o padrão.
- Depois: Fase 3, páginas (início, produtos, história, Central, contato, privacidade).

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
