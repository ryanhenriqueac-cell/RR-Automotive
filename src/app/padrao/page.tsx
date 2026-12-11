import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { Aviso } from "@/componentes/ui/aviso";
import { Botao, classesBotao } from "@/componentes/ui/botao";
import { Cartao } from "@/componentes/ui/cartao";
import { Selo } from "@/componentes/ui/selo";

export const metadata: Metadata = {
  title: "Padrão RR",
  description: "Manual vivo da marca RR Automotive: cores, fontes e peças visuais de todos os produtos.",
  // Manual interno: fica acessível pelo endereço, mas fora do Google.
  robots: { index: false, follow: false },
};

// Manual vivo do Padrão RR v1 (docs/MARCA-RR.md), aprovado pelo dono em 2026-12-07.

const OFICIAIS = [
  { nome: "Azul RR", hex: "#002449", uso: "Marca, faixas, cabeçalhos", classe: "bg-rr-azul" },
  { nome: "Creme RR", hex: "#F4E8B5", uso: "Marca, destaque padrão, títulos", classe: "bg-rr-creme" },
];

const TEMA = [
  { nome: "Fundo", hex: "#07111F", classe: "bg-fundo" },
  { nome: "Superfície", hex: "#0D1B2F", classe: "bg-superficie" },
  { nome: "Superfície 2", hex: "#12243C", classe: "bg-superficie-2" },
  { nome: "Superfície 3", hex: "#182F4D", classe: "bg-superficie-3" },
  { nome: "Texto", hex: "#EDF3FB", classe: "bg-texto" },
  { nome: "Texto suave", hex: "#91A3BA", classe: "bg-texto-suave" },
];

const ESTADOS = [
  { nome: "Sucesso", hex: "#4FD1A1", classe: "bg-sucesso" },
  { nome: "Atenção", hex: "#F5B14C", classe: "bg-atencao" },
  { nome: "Erro", hex: "#EF6262", classe: "bg-erro" },
  { nome: "WhatsApp", hex: "#25D366", classe: "bg-whatsapp" },
];

type Produto = { id?: string; nome: string; cor: string; hex: string; situacao: "em uso" | "proposta" };

const PRODUTOS: Produto[] = [
  { nome: "RR Automotive", cor: "Creme RR", hex: "#F4E8B5", situacao: "em uso" },
  { nome: "RR InfoTech", cor: "Creme RR", hex: "#F4E8B5", situacao: "em uso" },
  { nome: "App RR Automotive", cor: "Creme RR", hex: "#F4E8B5", situacao: "em uso" },
  { id: "obd-pro", nome: "RR OBD PRO", cor: "Ciano", hex: "#1E9FE0", situacao: "em uso" },
  { id: "manager", nome: "RR Manager", cor: "Dourado", hex: "#D7A63A", situacao: "em uso" },
  { id: "compression", nome: "RR Compression", cor: "Laranja", hex: "#F0913A", situacao: "proposta" },
  { id: "tpms", nome: "RR TPMS", cor: "Violeta", hex: "#8B7CF6", situacao: "proposta" },
];

function Secao({ id, titulo, texto, children }: { id: string; titulo: string; texto?: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-linha py-12">
      <h2 className="font-titulo text-4xl tracking-wide text-rr-creme">{titulo}</h2>
      {texto && <p className="mt-2 max-w-2xl text-texto-suave">{texto}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Amostra({ nome, hex, uso, classe }: { nome: string; hex: string; uso?: string; classe: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-linha bg-superficie">
      <div className={`h-20 ${classe}`} />
      <div className="p-3">
        <p className="font-semibold">{nome}</p>
        <p className="font-mono text-sm text-texto-suave">{hex}</p>
        {uso && <p className="mt-1 text-sm text-texto-suave">{uso}</p>}
      </div>
    </div>
  );
}

export default function Padrao() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
      <header className="flex flex-wrap items-center gap-5">
        <Image src="/marca/rr-logo-curto.webp" alt="RR" width={255} height={178} className="h-14 w-auto" priority />
        <div>
          <h1 className="font-titulo text-5xl tracking-wide text-rr-creme sm:text-6xl">Padrão RR</h1>
          <p className="text-texto-suave">Versão 1 · aprovada em dezembro de 2026</p>
        </div>
      </header>
      <p className="mt-6 max-w-3xl text-lg">
        Uma base visual para todos os sites e apps da RR Automotive. Tudo é igual entre os produtos, menos uma coisa:{" "}
        <strong className="text-rr-creme">a cor do produto</strong>, que aparece no botão principal e nos destaques.
      </p>

      <Secao id="marca" titulo="Marca" texto="Logo curto no cabeçalho, no ícone do site e em espaços pequenos. Logo completo no rodapé e em materiais institucionais.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Cartao className="flex flex-col items-center gap-3">
            <Image src="/marca/rr-logo-curto.webp" alt="Logo curto RR" width={255} height={178} className="h-24 w-auto" />
            <p className="text-sm text-texto-suave">Logo curto · rr-logo-curto.png</p>
          </Cartao>
          <Cartao className="flex flex-col items-center gap-3">
            <Image src="/marca/rr-automotive-logo-recortado.webp" alt="Logo completo RR Automotive" width={372} height={289} className="h-24 w-auto" />
            <p className="text-sm text-texto-suave">Logo completo · rr-automotive-logo-recortado.png</p>
          </Cartao>
        </div>
        <div className="mt-4">
          <Aviso tipo="atencao" titulo="Pendente">
            Os dois logos são PNG com fundo azul. Para usar sobre outras cores e em tamanho grande, faltam versões em vetor (SVG) ou PNG
            com fundo transparente.
          </Aviso>
        </div>
      </Secao>

      <Secao id="cores" titulo="Cores" texto="Cores oficiais medidas no logo, tema escuro comum a todos os produtos e cores de situação.">
        <h3 className="mb-3 font-semibold text-texto-suave">Oficiais</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {OFICIAIS.map((c) => (
            <Amostra key={c.nome} {...c} />
          ))}
        </div>
        <h3 className="mt-8 mb-3 font-semibold text-texto-suave">Tema escuro</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {TEMA.map((c) => (
            <Amostra key={c.nome} {...c} />
          ))}
        </div>
        <h3 className="mt-8 mb-3 font-semibold text-texto-suave">Situação</h3>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {ESTADOS.map((c) => (
            <Amostra key={c.nome} {...c} />
          ))}
        </div>
      </Secao>

      <Secao id="produtos" titulo="Cor de cada produto" texto="As mesmas peças, trocando só a cor do produto. Todas as combinações passam no contraste mínimo AA (4,5:1).">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PRODUTOS.map((p) => (
            <div key={p.nome} data-produto={p.id}>
              <Cartao destaque className="flex h-full flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-titulo text-3xl tracking-wide text-produto-2">{p.nome}</p>
                    <p className="font-mono text-sm text-texto-suave">
                      {p.cor} · {p.hex}
                    </p>
                  </div>
                  <Selo tom={p.situacao === "proposta" ? "atencao" : "sucesso"}>{p.situacao}</Selo>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Selo tom="produto">Recurso</Selo>
                  <Selo>Categoria</Selo>
                </div>
                <Aviso tipo="info">Aviso informativo na cor do produto.</Aviso>
                <div className="mt-auto flex flex-wrap gap-2">
                  <Botao>Ação principal</Botao>
                  <Botao variante="secundario">Secundária</Botao>
                </div>
              </Cartao>
            </div>
          ))}
        </div>
      </Secao>

      <Secao id="fontes" titulo="Fontes" texto="Três fontes, cada uma com um papel. Todas servidas pelo próprio site.">
        <div className="grid gap-4 lg:grid-cols-3">
          <Cartao>
            <p className="text-sm text-texto-suave">Títulos de impacto · Bebas Neue</p>
            <p className="mt-2 font-titulo text-5xl tracking-wide text-rr-creme">Oficina do futuro</p>
          </Cartao>
          <Cartao>
            <p className="text-sm text-texto-suave">Texto e interface · Exo 2</p>
            <p className="mt-2 text-lg">Tecnologia criada para quem vive a rotina da reparação.</p>
            <p className="mt-1 font-semibold">Seminegrito para ênfase.</p>
          </Cartao>
          <Cartao>
            <p className="text-sm text-texto-suave">Números e códigos · Share Tech Mono</p>
            <p className="mt-2 font-mono text-2xl text-rr-creme">P0302 · 13,8 V · V2.4</p>
          </Cartao>
        </div>
      </Secao>

      <Secao id="botoes" titulo="Botões" texto="Altura mínima de 44 px no tamanho normal, boa para o dedo. Uma única ação principal por tela.">
        <Cartao className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <Botao>Principal</Botao>
            <Botao variante="secundario">Secundário</Botao>
            <Botao variante="whatsapp">Falar no WhatsApp</Botao>
            <Botao variante="discreto">Discreto</Botao>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Botao tamanho="pequeno">Pequeno</Botao>
            <Botao>Normal</Botao>
            <Botao tamanho="grande">Grande</Botao>
            <a href="#botoes" className={classesBotao({ variante: "secundario" })}>
              Link com cara de botão
            </a>
          </div>
        </Cartao>
      </Secao>

      <Secao id="avisos" titulo="Avisos e selos">
        <div className="grid gap-3 md:grid-cols-2">
          <Aviso tipo="info" titulo="Informação">Recursos variam conforme o veículo.</Aviso>
          <Aviso tipo="sucesso" titulo="Sucesso">Versão mais nova instalada.</Aviso>
          <Aviso tipo="atencao" titulo="Atenção">Produto em desenvolvimento.</Aviso>
          <Aviso tipo="erro" titulo="Erro">Não foi possível carregar as versões.</Aviso>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Selo tom="produto">Produto</Selo>
          <Selo tom="creme">Creme</Selo>
          <Selo>Neutro</Selo>
          <Selo tom="sucesso">Disponível</Selo>
          <Selo tom="atencao">Em desenvolvimento</Selo>
          <Selo tom="erro">Esgotado</Selo>
        </div>
      </Secao>

      <Secao id="regras" titulo="Regras de uso">
        <ul className="grid gap-3 md:grid-cols-2">
          {[
            "Uma única ação principal (cor do produto) por tela.",
            "Ícones em SVG, nunca emoji: emoji muda de celular para celular.",
            "Contraste mínimo AA (4,5:1) em todo texto.",
            "Respeitar “reduzir movimento” do sistema: animações desligam sozinhas.",
            "Fontes servidas pelo próprio site, nunca de outro domínio (o Chrome do kit bloqueia).",
            "Ilustração ou render nunca aparece como se fosse foto do produto.",
            "Prometer só o que o produto faz de verdade; o que está em desenvolvimento leva o selo.",
            "Linguagem simples, em português do Brasil.",
          ].map((regra) => (
            <li key={regra} className="flex gap-3 rounded-xl border border-linha bg-superficie p-4">
              <span aria-hidden className="mt-1 h-2 w-2 shrink-0 rounded-full bg-rr-creme" />
              <span>{regra}</span>
            </li>
          ))}
        </ul>
      </Secao>
    </main>
  );
}
