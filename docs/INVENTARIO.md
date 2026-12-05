# INVENTARIO.md — Site RR Automotive (versão atual)

Levantamento da Fase 0, feito em 2026-12-05 na branch `reconstrucao`, sem alterar o site. Objetivo: nada do que existe hoje se perder na reconstrução.

## 1. Onde o site está

- Domínio: **rrautomotive.com.br** (arquivo `CNAME`).
- Hospedagem: GitHub Pages, repositório `ryanhenriqueac-cell/RR-Automotive`, branch `main` (push na `main` = site no ar).
- Histórico: 24 commits, de 2026-06-23 ("Create RR Automotive institutional site") a 2026-12-04 (app 0.3.0 na Central).
- Tecnologia: HTML, CSS e JavaScript escritos à mão, sem etapa de build.

| Arquivo | Tamanho | Uso |
|---|---|---|
| `index.html` | 16 KB | Página única do site |
| `style.css` | 42 KB (2.055 linhas) | Estilo do site e da Central |
| `script.js` | 3 KB | Menu, animação de entrada, demos |
| `logo-rr-automotive.png` | 2000×2000, 86 KB | Logo (mostrado com 44 px) e favicon |
| `produto-rr-obd-pro.png` | 1920×1080, 608 KB | Foto/render do OBD PRO |
| `rr-manager-dashboard.png` | 1254×1254, **1,48 MB** | Tela do RR Manager |
| `logo-rr-manager.png` | 2000×2000, 91 KB | **Não usado** em nenhuma página |
| `atualizacoes/` | — | Central de atualizações (ver item 4) |

## 2. Página inicial: seções e conteúdo

**Cabeçalho fixo:** logo + "RR Automotive · Tecnologia automotiva". Menu: A empresa, Soluções, Ecossistema, Contato, Atualizações, @rrautomotivebr (Instagram), botão "Falar com a RR" (WhatsApp). Menu sanduíche no celular.

**Início (hero)**
- Faixa: "Engenharia brasileira · Hardware + Software".
- Título: "A oficina do futuro começa agora."
- Texto: "Tecnologia criada para quem vive a rotina da reparação: diagnóstico preciso, gestão simples e mais controle para crescer."
- Botões: "Conhecer soluções", "Conhecer a RR ↓".
- Números: 100% Engenharia nacional · **2** Soluções especializadas · 1 Ecossistema RR.
- Dois cartões: RR Manager ("Gestão que mostra o lucro · Orçamentos · Clientes · Financeiro") e RR OBD PRO ("Diagnóstico em tempo real · OBD-II · CAN · Sem app").

**A empresa (#empresa)**
- "Nascemos da oficina. Evoluímos com tecnologia."
- "Somos uma empresa brasileira que desenvolve equipamentos e sistemas para tornar a reparação automotiva mais inteligente, profissional e rentável."
- Três pontos: Engenharia própria · Aplicação real · Suporte próximo.

**Soluções (#produtos)**: "Do diagnóstico à decisão. Ferramentas especializadas que funcionam sozinhas e fazem ainda mais sentido juntas."

*Cartão RR OBD PRO®* (01 · Diagnóstico automotivo · Hardware nacional)
- "Wi-Fi próprio · sem app · sem internet".
- Recursos: falhas completas (DTCs armazenados, pendentes, permanentes; leitura e limpeza); identificação técnica (VIN, ECU, freeze frame, readiness, Mode 06); dados ao vivo (motor, temperatura, combustível, O₂, emissões, turbo, elétrica); ferramentas (pré-scan, relatório, gráficos, CSV, CAN Raw, atualização OTA).
- Aviso: "Recursos variam conforme os módulos, protocolos e PIDs disponibilizados pelo veículo."
- **Preço:** R$ 579,90 · 12x de R$ 48,32 · frete grátis (preço de lançamento).
- Link: https://rrobdpro.com.br/

*Cartão RR Manager®* (02 · Gestão para oficinas · Software na nuvem)
- Recursos: venda pelo WhatsApp (link público do orçamento); preço com margem (peças, horas, taxas, descontos, lucro); documento da oficina (logo, PDF, QR Code Pix); financeiro integrado.
- Aviso: "Acesso individual pelo navegador, com dados separados e sincronizados por oficina."
- **Preços:** lançamento R$ 59,90/mês nos primeiros 12 meses · mensal R$ 79,90 sem fidelidade · anual R$ 799 à vista ("economize 2 meses").
- Link: https://rrreparacaomanager.com.br/

**Veja funcionando (#demonstracao)**: "Menos promessa. Mais ferramenta real."
- Demo OBD PRO (simulada): abas Dados ao vivo (RPM que varia, 87 °C, 13,8 V, STFT +2,3%, gráfico de barras), Falhas (P0302, P0133), Pré-scan (Honda Civic 2018, VIN fictício, 4 módulos, readiness 7/8). Aviso "Simulação visual".
- Calculadora do Manager: custo das peças, margem, horas, valor da hora → peças com margem, mão de obra, total, resultado bruto. Aviso "antes de outras despesas, impostos e custos".

**Ecossistema (#ecossistema)**: "Informação que vira resultado." Fluxo 01 Diagnostique → 02 Organize → 03 Evolua. Aviso honesto: "As soluções funcionam de forma independente… sem sincronização automática de dados entre os produtos."

**Por que RR**: Engenharia nacional · Prática de oficina · Suporte próximo · Evolução constante.

**Contato (#contato)**: "Qual é o próximo passo da sua oficina?" Botões WhatsApp e Instagram.

**Rodapé:** links internos, "© 2026 RR Automotive. Todos os direitos reservados." Botão flutuante de WhatsApp.

**Contatos usados:** WhatsApp `wa.me/5531997851561` (com mensagens prontas diferentes por botão) e Instagram `@rrautomotivebr`.

## 3. SEO e metadados

- Título: "RR Automotive | Tecnologia para oficinas que querem evoluir".
- Descrição: "Hardware e software brasileiros para diagnóstico e gestão automotiva. Conheça o RR OBD PRO e o RR Manager."
- `theme-color` #050912, `lang="pt-BR"`, favicon = logo 2000×2000.
- **Não tem:** Open Graph (prévia no WhatsApp/Instagram), sitemap, robots.txt, dados estruturados (Organization), página de privacidade, URL canônica.

## 4. Central de atualizações (`/atualizacoes/`) — CRÍTICO

Página que lista a versão mais nova de cada produto, montada no navegador a partir de arquivos JSON.

| Arquivo | Conteúdo hoje | Quem lê |
|---|---|---|
| `atualizacoes/catalogo.json` | Lista de produtos da Central (nome, resumo, imagem, passos) | A página da Central |
| `atualizacoes/app/atualizacao.json` | App 0.3.0, versionCode 3, 2026-12-04, sha256 | **Tablets do kit RR** (atualização automática) e a Central |
| `atualizacoes/app/rr-automotive-0.3.0.apk` | APK, 10,3 MB | Tablets e download manual |
| `atualizacoes/obd-pro/versao.json` | V15 | A Central |
| `atualizacoes/compression/versao.json` | V2.4 ("Versão final…") | A Central |

Dependências externas confirmadas no código:
- **App RR Automotive** (`app/kit/update/UpdateLogic.kt`): lê `https://rrautomotive.com.br/atualizacoes/app/atualizacao.json` e resolve a `url` do APK relativa a esse arquivo. Testes do app usam esse endereço.
- **Script de publicação** (`App RR Automotive/ferramentas/atualizacao/publicar_atualizacao.py`): grava `atualizacoes/app/atualizacao.json` e o APK dentro da raiz passada em `--raiz` (hoje `D:/RR Automotive/Site RR Automotive`) e apaga APKs antigos.
- **Chrome do kit** (`app/kit/ChromePolicy.kt`): bloqueia todos os sites menos uma lista; `rrautomotive.com.br` está liberado, **Google Fonts não está**. No tablet, o site atual abre sem as fontes da marca.

Regra para a reconstrução: esses endereços e formatos não podem mudar, e o site novo não pode depender de domínios fora da lista para funcionar no kit.

## 5. Produtos e projetos da RR (pastas em `D:/RR Automotive`)

| Produto | Situação encontrada | Site / endereço | No site atual? |
|---|---|---|---|
| RR OBD PRO | Hardware à venda; loja nova em construção (`RR OBD PRO Site`), site antigo no ar | rrobdpro.com.br | Sim |
| RR Manager | Sistema no ar (versão antiga); 2.0 em construção (`RR Manager App`) | rrreparacaomanager.com.br → rrmanager.com.br | Sim |
| RR InfoTech | Esquemas e informações técnicas; em construção | rrinfotech.com.br | **Não** |
| RR Compression Pro / "RR Compressor" | Firmware V1 a V2.4, testes de bancada 26/11; versão final na Central | Site próprio planejado | Só na Central |
| App RR Automotive | App Android (Kotlin), versão 0.3.0; central do reparador e kit tablet | Central de atualizações | Só na Central |
| RR TPMS | Firmware inicial; resultados ainda **simulados** | — | Não |
| RR Campanhas | Plataforma de campanhas com Pix (simulado) | — | Não (fora do escopo de produtos para oficina?) |
| RR Stick | Fábrica de vídeos animados (marketing) | — | Não (uso interno) |
| Chaves RR | Chave de assinatura do app Android | — | Não (interno, sigiloso) |
| Ultra car | Pasta vazia | — | — |

Divergência de nome: o catálogo da Central e o app usam **"RR Compression Pro"**; o AGENTS.md do InfoTech e a conversa com o dono usam **"RR Compressor"**. Definir o nome oficial.

## 6. Problemas do site atual

**Identidade**
- Não usa as cores oficiais (Azul RR `#002449`, Creme RR `#F4E8B5`, registradas em `RR InfoTech/docs/IDENTIDADE.md`). Usa paleta própria (#050912, verde #25d366 como botão principal, azul #2f7cf6, ciano #00c8ff).
- Efeito de "linhas de monitor" por cima de toda a página (`body::after`).
- Logo do cabeçalho é o completo recortado a 44 px; o padrão novo usa o logo curto "RR".

**Conteúdo desatualizado**
- Fala em "2 soluções"; a RR já tem InfoTech, Compression, App e TPMS em andamento.
- Não conta a história da empresa (InfoTech → OBD PRO → Manager → Compressor).
- Preços escritos no HTML; podem divergir dos sites de cada produto quando mudarem.
- Link do Manager aponta para o endereço antigo (rrreparacaomanager.com.br); o kit já trata rrmanager.com.br como principal.

**Velocidade**
- Fontes do Google Fonts bloqueiam a primeira pintura e são carregadas de outro domínio.
- Imagens grandes em PNG: 1,48 MB e 608 KB, sem versões WebP/AVIF nem tamanhos para celular. Logo de 2000 px para mostrar 44 px.
- CSS de 42 KB para uma página; parte é da Central, parte sobra de versões anteriores.

**SEO e compartilhamento**: sem Open Graph, sitemap, robots, canônica e dados estruturados.

**Acessibilidade e celular**
- Animação de RPM e barras a cada 1,4 s (respeita "reduzir movimento", ok).
- Botões e contrastes não foram verificados com ferramenta; a revisão fica para a Fase 4.

**Manutenção**
- HTML com indentação quebrada (gerado/colado), CSS formatado de modo irregular.
- Telefone e mensagens do WhatsApp repetidos em vários lugares.
- Sem `AGENTS.md`, `PLANO.md`, `STATUS.md` como os outros projetos.
