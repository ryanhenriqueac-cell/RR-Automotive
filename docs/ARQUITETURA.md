# ARQUITETURA.md — Site RR Automotive (proposta)

Proposta da Fase 0 (2026-12-05), **aguardando aprovação do dono**. Nada aqui está implementado.

## Papel do site

1. **Vitrine institucional:** o que é a RR Automotive, sua história e todos os produtos, cada um levando ao seu próprio site.
2. **Casa do Padrão RR:** o manual da marca (`docs/MARCA-RR.md` + página `/padrao`) que todos os sites e apps RR seguem.
3. **Central de atualizações:** onde aparelhos e o app buscam a versão mais nova. Endereços congelados (ver abaixo).

O site não tem login, venda nem banco de dados. Venda e cadastro ficam nos sites de cada produto.

## Tecnologia (mesmo padrão do RR InfoTech, OBD PRO Site e Manager App)

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4.
- **Exportação estática** (`output: "export"`): o build gera a pasta `out/` só com HTML, CSS, JS e imagens. Sem servidor, sem Firebase, sem custo.
- Fontes Exo 2, Bebas Neue e Share Tech Mono por `next/font`, **servidas do próprio domínio** (não bloqueiam a página e funcionam no Chrome do kit, que bloqueia o Google Fonts).
- Imagens convertidas para WebP/AVIF em tamanhos para celular e computador por um script do projeto (a exportação estática não otimiza imagens sozinha). Logo curto "RR" no cabeçalho, não o logo de 2000 px.
- JavaScript mínimo: a maior parte das páginas funciona sem JS.
- Documentos de controle: `AGENTS.md`, `CLAUDE.md`, `PLANO.md`, `STATUS.md`, `docs/`.

## Hospedagem (proposta: continuar no GitHub Pages)

- Hoje: GitHub Pages publica a branch `main` como está.
- Proposta: GitHub Pages com **GitHub Actions**: a cada push numa branch de publicação, o GitHub roda o build e publica `out/`. Grátis, mesmo domínio, mesmo repositório e histórico.
- Alternativa: Firebase Hosting (plano grátis), como o InfoTech na fase estática. Não vejo ganho aqui que justifique mudar.
- A troca do site antigo pelo novo é a última fase: muda a fonte de publicação do Pages de "branch main" para "GitHub Actions". É reversível em minutos.

## Organização das pastas (proposta)

```
src/
  app/
    page.tsx              início
    produtos/[produto]/   uma página por produto
    historia/             linha do tempo da RR
    atualizacoes/         página da Central (visual novo)
    padrao/               manual vivo da marca
    privacidade/
    sitemap.ts, robots.ts, opengraph-image
  componentes/
    ui/                   botão, cartão, selo, aviso (kit Padrão RR)
    cabecalho.tsx, rodape.tsx, ...
  dados/
    produtos.ts           nome, cor, resumo, situação, link e preço de cada produto (um só lugar)
    contato.ts            WhatsApp e Instagram (um só lugar)
public/
  marca/                  logos
  atualizacoes/           cópia gerada dos arquivos da Central (não editar)
atualizacoes/             arquivos oficiais da Central (JSON, APK)
scripts/                  preparar-central.mjs
docs/
  MARCA-RR.md             manual do Padrão RR
  INVENTARIO.md, ARQUITETURA.md
```

## Central de atualizações: o que não pode mudar

Estes endereços continuam **idênticos**, com o mesmo formato de JSON:

- `https://rrautomotive.com.br/atualizacoes/app/atualizacao.json` (lido pelos tablets do kit)
- `https://rrautomotive.com.br/atualizacoes/app/rr-automotive-<versão>.apk`
- `https://rrautomotive.com.br/atualizacoes/obd-pro/versao.json`
- `https://rrautomotive.com.br/atualizacoes/compression/versao.json`
- `https://rrautomotive.com.br/atualizacoes/catalogo.json`
- A página `https://rrautomotive.com.br/atualizacoes/`

Como (implementado em 2026-12-10): os arquivos continuam em `atualizacoes/`, na raiz; `scripts/preparar-central.mjs` confere versões e sha256 e copia para `public/atualizacoes/` (gerada, fora do Git) antes do `dev` e do `build`. A página da Central lê os JSON **no build** (já chega pronta, sem "Carregando…"); como todo push gera um build novo, publicar um APK continua sendo "rodar o script + commit + push".

Impacto fora deste repositório: nenhum. O `publicar_atualizacao.py` do App RR Automotive continua com a mesma `--raiz`.

Teste obrigatório antes da troca: baixar os cinco endereços acima da versão nova (local e publicada) e comparar com os atuais byte a byte; rodar no emulador do kit a busca de atualização.

## Padrão RR para os outros sites

- `docs/MARCA-RR.md` é a fonte oficial: cores, fontes, tamanhos, botões, cartões, regras de uso, cor de cada produto. Cada projeto tem uma `IDENTIDADE.md` curta que diz "segue o Padrão RR vX" e só registra o que é dele (cor do produto, logos próprios).
- Os tokens (variáveis de cor e fonte em `globals.css`) e as peças do kit são copiados para cada projeto com o número da versão do padrão no topo do arquivo. Um pacote compartilhado (npm) seria mais "automático", mas complica cada projeto; só vale a pena se a cópia começar a dar trabalho.

## Riscos

| Risco | Cuidado |
|---|---|
| Quebrar a atualização automática dos tablets | Endereços congelados + teste byte a byte + emulador antes da troca |
| Preços divergirem dos sites dos produtos | Preço em `dados/produtos.ts` só se o dono quiser; recomendação: mostrar "a partir de" ou levar ao site do produto |
| Prometer produto que ainda não existe (TPMS simulado) | Selo "em desenvolvimento" e nenhuma promessa técnica sem confirmação |
| Repositório público expor algo | Nada de senha, chave, CPF ou endereço no código; `.gitignore` para `.env*` |
