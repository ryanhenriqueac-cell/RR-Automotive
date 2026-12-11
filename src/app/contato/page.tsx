import type { Metadata } from "next";
import Link from "next/link";
import { IconeInstagram, IconeSetaExterna, IconeWhatsApp } from "@/componentes/icones";
import { classesBotao } from "@/componentes/ui/botao";
import { INSTAGRAM, linkWhatsApp } from "@/dados/contato";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a RR Automotive pelo WhatsApp ou Instagram: produtos, suporte e atualizações.",
};

// Cada assunto abre o WhatsApp com a mensagem já começada.
const ASSUNTOS = [
  { titulo: "Conhecer os produtos", texto: "Tire dúvidas e descubra o que faz sentido para a sua oficina.", mensagem: "Olá! Quero conhecer os produtos da RR Automotive" },
  { titulo: "Suporte", texto: "Já tem um produto RR e precisa de ajuda? Informe qual é o produto.", mensagem: "Olá! Preciso de suporte com um produto RR. O produto é: " },
  { titulo: "Atualizações", texto: "Informe o produto e a versão que aparece no equipamento ou no app.", mensagem: "Olá! Preciso de ajuda com uma atualização RR" },
];

export default function Contato() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pt-16 pb-8 sm:px-8 sm:pt-20">
      <p className="font-mono text-sm uppercase tracking-[0.2em] text-rr-creme/80">Contato</p>
      <h1 className="mt-4 font-titulo text-6xl leading-none tracking-wide sm:text-7xl">
        Fale com a <span className="text-rr-creme">RR</span>
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-texto-suave">Escolha o assunto e a conversa já abre no WhatsApp com a mensagem pronta.</p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {ASSUNTOS.map((a) => (
          <article key={a.titulo} className="flex flex-col rounded-2xl border border-linha bg-superficie p-6">
            <h2 className="font-titulo text-3xl tracking-wide text-rr-creme">{a.titulo}</h2>
            <p className="mt-2 mb-6 text-texto-suave">{a.texto}</p>
            <a
              href={linkWhatsApp(a.mensagem)}
              target="_blank"
              rel="noopener"
              aria-label={`${a.titulo}: falar no WhatsApp (abre em outra aba)`}
              className={`mt-auto ${classesBotao({ variante: "whatsapp", largo: true })}`}
            >
              <IconeWhatsApp className="h-5 w-5" />
              Falar no WhatsApp
            </a>
          </article>
        ))}
      </div>

      <section className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-linha bg-superficie p-6">
        <div>
          <h2 className="font-titulo text-3xl tracking-wide text-rr-creme">Instagram</h2>
          <p className="mt-1 text-texto-suave">Novidades e o dia a dia da RR.</p>
        </div>
        <a href={INSTAGRAM.url} target="_blank" rel="noopener" className={classesBotao({ variante: "secundario" })}>
          <IconeInstagram className="h-5 w-5" />
          {INSTAGRAM.usuario}
          <IconeSetaExterna className="h-4 w-4" />
          <span className="sr-only">(abre em outra aba)</span>
        </a>
      </section>

      <p className="mt-6 text-sm text-texto-suave">
        Veja também a{" "}
        <Link href="/atualizacoes/" className="text-rr-creme underline underline-offset-4">
          Central de atualizações
        </Link>{" "}
        e a{" "}
        <Link href="/privacidade/" className="text-rr-creme underline underline-offset-4">
          Política de privacidade
        </Link>
        .
      </p>
    </main>
  );
}
