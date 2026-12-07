# MARCA-RR.md — Padrão RR v1

**PROPOSTA de 2026-12-07, aguardando aprovação do dono.** Manual vivo em `/padrao` (`src/app/padrao/page.tsx`).

Fonte oficial da identidade visual de todos os sites e apps da RR Automotive. Reúne o que já estava em `RR InfoTech/docs/IDENTIDADE.md`, `RR OBD PRO Site/docs/IDENTIDADE.md`, `RR Manager App/src/app/globals.css` e `App RR Automotive/.../ui/theme/Color.kt`.

## Ideia central

Todo produto RR usa **a mesma base** (cores, tema escuro, fontes, peças, regras). Só muda **uma coisa: a cor do produto**, que aparece no botão principal e nos destaques. Assim os sites ficam claramente "da mesma família", e cada produto continua reconhecível.

## 1. Marca

| Arquivo | Tamanho | Uso |
|---|---|---|
| `rr-logo-curto.png` | 255×178 | Cabeçalho, ícone do site, espaços pequenos (preferencial) |
| `rr-automotive-logo-recortado.png` | 1312×1020 | Rodapé, página "Sobre" |
| `rr-automotive-logo-completo.png` | 2000×2000 | Materiais institucionais |

Pendente: versões em vetor (SVG) ou PNG com fundo transparente.

## 2. Cores

**Oficiais (medidas no logo)**

| Nome | Hex | Uso |
|---|---|---|
| Azul RR | `#002449` | Marca, faixas, cabeçalhos, `theme-color` |
| Creme RR | `#F4E8B5` | Marca, títulos de seção, botão secundário, cor padrão de produto |

**Tema escuro (padrão de todos os produtos)**

| Nome | Hex |
|---|---|
| Fundo | `#07111F` |
| Superfície / 2 / 3 | `#0D1B2F` / `#12243C` / `#182F4D` |
| Linha | branco 10% |
| Texto / Texto suave | `#EDF3FB` / `#91A3BA` |

**Situação**: Sucesso `#4FD1A1` · Atenção `#F5B14C` · Erro `#EF6262` · WhatsApp `#25D366` (só no botão de WhatsApp).

Páginas técnicas para leitura fiel (esquemas do InfoTech) usam fundo branco; a regra é do InfoTech (`docs/PADRAO-RR.md` dele, que trata de esquemas elétricos e não da marca).

## 3. Cor de cada produto

Três tons por produto: **produto** (botão principal, bordas de destaque), **produto-2** (texto e ícone sobre fundo escuro, foco do teclado) e **tinta** (texto escrito sobre a cor do produto).

| Produto | Produto | Produto-2 | Tinta | Situação |
|---|---|---|---|---|
| RR Automotive, RR InfoTech, App RR Automotive | `#F4E8B5` creme | `#FBF3D2` | `#002449` | em uso |
| RR OBD PRO | `#1E9FE0` ciano | `#5CC4F2` | `#04263D` | em uso (rótulo do aparelho; conferir com o arquivo da gráfica) |
| RR Manager | `#D7A63A` dourado | `#F1C75B` | `#2A1D00` | em uso |
| RR Compression | `#F0913A` laranja | `#F7B36E` | `#3A1A00` | **proposta** (laranja já usado no firmware V2.3 e no app) |
| RR TPMS | `#8B7CF6` violeta | `#B3A8FA` | `#16103F` | **proposta** (o app usa verde provisório, igual à cor de sucesso) |

Contraste conferido (WCAG, mínimo AA = 4,5:1):

| Produto | Tinta sobre produto | Produto-2 sobre fundo |
|---|---|---|
| Creme | 12,65 | 17,00 |
| OBD PRO | 5,25 | 9,59 |
| Manager | 7,38 | 11,78 |
| Compression | 6,64 | 10,49 |
| TPMS | 5,35 | 8,93 |

Texto suave sobre fundo: 7,35; sobre superfície 2: 6,07.

## 4. Fontes

| Fonte | Papel |
|---|---|
| Bebas Neue | Títulos de impacto (sempre com espaçamento entre letras) |
| Exo 2 | Texto e interface |
| Share Tech Mono | Números, códigos de falha, versões, valores técnicos |

Sempre carregadas pelo próprio site (`next/font` nos sites Next.js), nunca do Google Fonts: o Chrome do kit RR bloqueia outros domínios.

## 5. Peças (kit)

Implementação de referência em `src/componentes/ui/` deste site.

- **Botão**: principal (cor do produto), secundário (contorno creme), WhatsApp (verde), discreto. Tamanhos pequeno (36 px), normal (44 px), grande (56 px). Cantos `rounded-xl`.
- **Cartão**: superfície com borda de linha, cantos `rounded-2xl`; variante destaque com borda na cor do produto.
- **Selo**: etiqueta arredondada em maiúsculas; tons produto, creme, neutro, sucesso, atenção, erro.
- **Aviso**: info (cor do produto), sucesso, atenção, erro; erro é anunciado pelo leitor de tela.
- **Campo** (sites com formulário): rótulo sempre visível, ajuda e erro ligados ao campo. Referência em `RR OBD PRO Site/src/components/ui/campo.tsx`.

## 6. Regras de uso

1. Uma única ação principal (cor do produto) por tela.
2. Ícones em SVG, nunca emoji.
3. Contraste mínimo AA em todo texto.
4. Respeitar "reduzir movimento" do sistema.
5. Fontes e recursos servidos pelo próprio domínio.
6. Render ou ilustração nunca aparece como foto do produto.
7. Prometer só o que o produto faz; o que está em desenvolvimento leva o selo "Em desenvolvimento".
8. Linguagem simples, em português do Brasil.

## 7. Como um projeto segue o padrão

Nos sites com Tailwind 4 (Next.js):

1. Copiar o bloco `:root`, os seletores `[data-produto]` e o `@theme inline` de `src/app/globals.css` deste site, mantendo o comentário "Padrão RR v1" no topo.
2. Copiar as peças de `src/componentes/ui/`.
3. Colocar `data-produto="<id>"` no `<html>` do site do produto (ids: `obd-pro`, `manager`, `compression`, `tpms`; sem atributo = creme).
4. No `docs/IDENTIDADE.md` do projeto, escrever "Segue o Padrão RR v1" e registrar só o que é próprio dele (logo do produto, fotos).

No app Android (Compose), as mesmas cores ficam em `ui/theme/Color.kt`.

Mudança no padrão: primeiro aqui (este arquivo + `/padrao`), com nova versão (v2...), depois em cada projeto.

## Diferenças em relação ao que existe hoje

- O OBD PRO Site usa nomes fixos (`obd-ciano`, `bg-obd-ciano`) e a variante de botão `comprar`; no padrão v1 viram `produto` e `principal`. Na Fase 6, renomear lá.
- O InfoTech usa o dourado como destaque secundário (`IDENTIDADE.md` dele); no padrão, o dourado é a cor do Manager. Revisar na Fase 6.
- O app usa verde para o TPMS e duas cores (azul e laranja) para o Compression; atualizar `Color.kt` se a proposta for aprovada.
