# AGENTS.md — Site RR Automotive

Fonte principal de instruções compartilhada por Claude e Codex. Leia também PLANO.md, STATUS.md, docs/ARQUITETURA.md e docs/INVENTARIO.md antes de trabalhar. Instruções diretas do dono prevalecem; registre aqui as mudanças de decisão para a próxima IA.

Projetos irmãos e referência de padrão (ler sem alterar): **RR InfoTech** (`../RR InfoTech`), **RR OBD PRO Site** (`../RR OBD PRO Site`), **RR Manager App** (`../RR Manager App`) e **App RR Automotive** (`../App RR Automotive`).

## Produto e escopo

Site institucional da RR Automotive (rrautomotive.com.br), com três papéis:

1. Vitrine da empresa: o que é a RR, sua história e todos os produtos, cada um levando ao seu próprio site.
2. Casa do **Padrão RR**: `docs/MARCA-RR.md` e a página `/padrao` são a fonte oficial de cores, fontes e peças visuais de todos os sites e apps RR.
3. **Central de atualizações** (`/atualizacoes/`), lida pelos tablets do kit e pelos clientes.

Sem login, venda ou banco de dados: venda e cadastro ficam no site de cada produto.

## Decisões confirmadas

- 2026-12-05: Fase 0 aprovada pelo dono. Reconstrução na branch `reconstrucao` deste mesmo repositório (`ryanhenriqueac-cell/RR-Automotive`); a `main` continua sendo o site no ar até a troca.
- 2026-12-07: nome oficial do compressor é **RR Compression** (sem "Pro"). A Central (`catalogo.json`) já usa o nome novo nesta branch (2026-12-10); o App RR Automotive ainda usa "RR Compression Pro" e é outro projeto (avisar o dono). A pasta `/atualizacoes/compression/` não muda.
- Tecnologia: Next.js 16 (App Router), React 19, TypeScript, Tailwind 4, **exportação estática** (`out/`). Fontes por `next/font`, servidas do próprio domínio.

## Decisões em aberto (seguindo a recomendação até o dono decidir; ver PLANO.md)

- Hospedagem: GitHub Pages com build por GitHub Actions.
- Padrão RR v1 (`docs/MARCA-RR.md`, `/padrao`): proposta, aguardando aprovação.
- Produtos no site, preços no site institucional, endereço principal do Manager.

## Central de atualizações (regra crítica)

Os endereços abaixo são lidos por aparelhos que já estão com clientes. **Não mudar caminho, nome de arquivo nem formato do JSON:**

- `/atualizacoes/app/atualizacao.json` e `/atualizacoes/app/rr-automotive-<versão>.apk` (App RR Automotive, `UpdateLogic.kt`)
- `/atualizacoes/obd-pro/versao.json`, `/atualizacoes/compression/versao.json`, `/atualizacoes/catalogo.json`
- A página `/atualizacoes/`

A pasta oficial é `atualizacoes/` (raiz), onde o script do app grava. `public/atualizacoes/` é cópia gerada por `scripts/preparar-central.mjs`: não editar nem versionar.

Antes da troca do site: comparar esses arquivos byte a byte com os atuais e testar a atualização no emulador do kit. O site não pode depender de domínios fora da lista liberada no Chrome do kit (`App RR Automotive/app/src/main/java/br/com/rrautomotive/app/kit/ChromePolicy.kt`).

## Segurança e privacidade

1. O repositório é **público** (GitHub Pages). Nada de senha, chave, token, CPF, endereço ou dado de cliente em código, docs ou commits.
2. Nunca ler, copiar ou enviar `.env.local`, `senhas*.txt` ou a pasta `Chaves RR`.
3. Contatos públicos da empresa (WhatsApp comercial, Instagram) ficam em um único arquivo em `src/dados/`.

## Forma de trabalhar

- Uma fase por vez, em etapas pequenas. Ao fim de cada etapa: testar (`npm run lint` e `npm run build`), marcar [x] no PLANO.md, atualizar STATUS.md (feito, testado, próximo passo), commit em português e **esperar o "pode seguir" do dono**.
- Commits pequenos, um por melhoria, só com arquivos pertinentes. Verificar o diff antes.
- **Não fazer push, publicar, mudar DNS ou configuração do GitHub Pages nem apagar nada sem pedido expresso do dono.**
- Não alterar outros projetos da pasta RR Automotive; quando uma mudança aqui afetar outro projeto, registrar e avisar o dono.
- Linguagem simples e direta, em português do Brasil, na interface e com o dono.
- Prometer no site só o que o produto faz de verdade; produto em desenvolvimento aparece como tal.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
