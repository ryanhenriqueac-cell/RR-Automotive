import { CartaoProduto } from "@/componentes/cartao-produto";
import { IconeInstagram, IconeWhatsApp } from "@/componentes/icones";
import { classesBotao } from "@/componentes/ui/botao";
import { INSTAGRAM, WHATSAPP_NUMERO, linkWhatsApp } from "@/dados/contato";
import { PRODUTOS } from "@/dados/produtos";
import { SITE_URL } from "@/dados/site";

// Textos do hero, da empresa e do contato vêm do site atual (docs/INVENTARIO.md, item 2), aprovados pelo dono.

const FLUXO = [
  { passo: "01", titulo: "Diagnostique", texto: "Falhas, dados ao vivo e compressão dos cilindros com o RR OBD PRO e o RR Compression." },
  { passo: "02", titulo: "Consulte", texto: "Esquemas, pinagens e procedimentos do veículo no RR InfoTech." },
  { passo: "03", titulo: "Organize", texto: "Orçamento, aprovação pelo WhatsApp e resultado financeiro no RR Manager." },
];

const PILARES = [
  { titulo: "Engenharia própria", texto: "Hardware e software desenvolvidos dentro do mesmo ecossistema." },
  { titulo: "Aplicação real", texto: "Soluções que partem da rotina e dos desafios de uma oficina." },
  { titulo: "Suporte próximo", texto: "Atendimento direto de quem conhece o produto e sua aplicação." },
];

// Apresenta a empresa ao Google (schema.org).
const DADOS_EMPRESA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "RR Automotive",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/marca/rr-automotive-logo-completo.png`,
  sameAs: [INSTAGRAM.url],
  contactPoint: { "@type": "ContactPoint", contactType: "customer service", telephone: `+${WHATSAPP_NUMERO}`, availableLanguage: "pt-BR" },
};

function Rotulo({ children }: { children: string }) {
  return <p className="font-mono text-sm uppercase tracking-[0.2em] text-rr-creme/80">{children}</p>;
}

export default function Inicio() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DADOS_EMPRESA) }} />
      {/* Topo */}
      <section className="mx-auto w-full max-w-6xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24">
        <Rotulo>Engenharia brasileira · Hardware + Software</Rotulo>
        <h1 className="mt-4 max-w-4xl font-titulo text-6xl leading-[0.95] tracking-wide sm:text-8xl">
          A oficina do futuro começa <span className="text-rr-creme">agora.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-texto-suave sm:text-xl">
          Tecnologia criada para quem vive a rotina da reparação: diagnóstico preciso, informação técnica, gestão simples e mais controle para crescer.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#produtos" className={classesBotao({ tamanho: "grande" })}>
            Conhecer os produtos
          </a>
          <a href="#sobre" className={classesBotao({ variante: "secundario", tamanho: "grande" })}>
            Conhecer a RR
          </a>
        </div>
      </section>

      {/* Produtos */}
      <section id="produtos" className="scroll-mt-20 border-t border-linha py-16 sm:py-20">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Rotulo>Produtos RR</Rotulo>
          <h2 className="mt-3 font-titulo text-5xl tracking-wide text-rr-creme">Do diagnóstico à decisão.</h2>
          <p className="mt-3 max-w-2xl text-texto-suave">
            Ferramentas especializadas que funcionam sozinhas e fazem ainda mais sentido juntas. Cada produto tem a sua cor e o seu site.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PRODUTOS.map((p) => (
              <CartaoProduto key={p.id} produto={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Ecossistema */}
      <section className="border-t border-linha py-16 sm:py-20">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Rotulo>Ecossistema RR</Rotulo>
          <h2 className="mt-3 font-titulo text-5xl tracking-wide text-rr-creme">Informação que vira resultado.</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {FLUXO.map((f) => (
              <li key={f.passo} className="rounded-2xl border border-linha bg-superficie p-6">
                <span className="font-mono text-3xl text-rr-creme">{f.passo}</span>
                <h3 className="mt-3 text-xl font-semibold">{f.titulo}</h3>
                <p className="mt-2 text-texto-suave">{f.texto}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl text-sm text-texto-suave">
            Os produtos funcionam de forma independente. O fluxo conecta o trabalho da oficina, sem sincronização automática de dados entre eles.
          </p>
        </div>
      </section>

      {/* A empresa */}
      <section id="sobre" className="scroll-mt-20 border-t border-linha py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <Rotulo>Sobre a RR Automotive</Rotulo>
            <h2 className="mt-3 font-titulo text-5xl leading-none tracking-wide">
              Nascemos da oficina.
              <br />
              <span className="text-rr-creme">Evoluímos com tecnologia.</span>
            </h2>
            <p className="mt-5 text-lg text-texto-suave">
              Somos uma empresa brasileira que desenvolve equipamentos e sistemas para tornar a reparação automotiva mais inteligente, profissional e
              rentável.
            </p>
          </div>
          <ul className="grid gap-4">
            {PILARES.map((p) => (
              <li key={p.titulo} className="rounded-2xl border border-linha bg-superficie p-5">
                <h3 className="font-semibold text-rr-creme">{p.titulo}</h3>
                <p className="mt-1 text-texto-suave">{p.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="scroll-mt-20 border-t border-linha py-16 sm:py-20">
        <div className="mx-auto w-full max-w-3xl px-5 text-center sm:px-8">
          <Rotulo>Tecnologia que trabalha com você</Rotulo>
          <h2 className="mt-3 font-titulo text-5xl tracking-wide text-rr-creme">Qual é o próximo passo da sua oficina?</h2>
          <p className="mt-4 text-lg text-texto-suave">Fale com a RR Automotive e encontre a solução ideal para o seu momento.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={linkWhatsApp("Olá! Quero conhecer as soluções da RR Automotive")}
              target="_blank"
              rel="noopener"
              className={classesBotao({ variante: "whatsapp", tamanho: "grande" })}
            >
              <IconeWhatsApp className="h-5 w-5" />
              Falar no WhatsApp
            </a>
            <a href={INSTAGRAM.url} target="_blank" rel="noopener" className={classesBotao({ variante: "secundario", tamanho: "grande" })}>
              <IconeInstagram className="h-5 w-5" />
              {INSTAGRAM.usuario}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
