import type { Metadata } from "next";
import Link from "next/link";
import { classesBotao } from "@/componentes/ui/botao";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NaoEncontrada() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-24 text-center sm:px-8">
      <p className="font-mono text-sm uppercase tracking-[0.2em] text-rr-creme/80">Erro 404</p>
      <h1 className="mt-4 font-titulo text-6xl leading-none tracking-wide">Página não encontrada</h1>
      <p className="mt-4 text-lg text-texto-suave">O endereço mudou ou foi digitado errado.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className={classesBotao()}>
          Ir para o início
        </Link>
        <Link href="/atualizacoes/" className={classesBotao({ variante: "secundario" })}>
          Central de atualizações
        </Link>
      </div>
    </main>
  );
}
