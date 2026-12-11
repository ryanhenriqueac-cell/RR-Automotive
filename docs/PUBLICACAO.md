# PUBLICACAO.md — Troca do site no ar

Nada aqui é feito sem autorização expressa do dono. Preparado em 2026-12-11.

## Como vai funcionar

Push na `main` → o GitHub gera o site (`.github/workflows/publicar.yml`) → publica `out/`. Leva alguns minutos.
Se a geração falhar (inclusive por APK com defeito), o site que está no ar continua como estava.

Publicar um APK novo continua igual: rodar o `publicar_atualizacao.py` com a mesma `--raiz`, com a `main` aberta, commit e push.

O site antigo continua na raiz do repositório (`index.html`, `style.css`, `script.js`, imagens) como plano de volta. Ele não é publicado. O `.nojekyll` garante que, na volta, o GitHub sirva os arquivos como estão.

## Passo a passo da troca

1. `git fetch` e conferir `git log HEAD..origin/main`. Se o app publicou versão nova, trazer para a `reconstrucao` antes.
2. `SITE_PUBLICO = true` em `src/dados/site.ts` (libera o Google). Testar com `npm run lint`, `npm run build` e `npm run conferir-central`. Commit.
3. Enviar a branch: `git push -u origin reconstrucao` (não muda o site no ar).
4. GitHub → Settings → Pages → Source: **GitHub Actions**. O site atual continua no ar até a primeira publicação. Conferir que o domínio segue `rrautomotive.com.br` com HTTPS.
5. Levar para a `main`: `git switch main`, `git merge --ff-only reconstrucao`, `git push`.
6. Acompanhar em Actions até ficar verde.

## Conferir depois

- `npm run conferir-central -- https://rrautomotive.com.br`: tudo "igual" (o site pode levar até 10 minutos para atualizar por causa do cache).
- Início, Atualizações, Contato e Privacidade no computador e no celular; baixar o APK pela página.
- Num tablet do kit: a página da Central abre e a busca de atualização não dá erro.
- Lighthouse: SEO deve subir sem o "noindex".

## Voltar atrás

GitHub → Settings → Pages → Source: **Deploy from a branch** → `main` → `/ (root)` → Save. O site antigo volta em alguns minutos, com a mesma Central.

Depois de algumas semanas sem problema, o dono decide se os arquivos do site antigo podem sair da raiz.
