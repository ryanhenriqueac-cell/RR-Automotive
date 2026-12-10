import type { Metadata } from "next";
import { IconeProduto, IconeWhatsApp } from "@/componentes/icones";
import { classesBotao } from "@/componentes/ui/botao";
import { lerCentral, type ItemCentral } from "@/dados/central";
import { linkWhatsApp } from "@/dados/contato";

export const metadata: Metadata = {
  title: "Central de atualizações",
  description: "Versão mais nova de cada produto RR Automotive e como atualizar: App RR, RR OBD PRO e RR Compression.",
};

function Rotulo({ children }: { children: string }) {
  return <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-texto-suave">{children}</h3>;
}

function CartaoAtualizacao({ item }: { item: ItemCentral }) {
  return (
    <article id={item.id} data-produto={item.cor} className="flex min-w-0 scroll-mt-24 flex-col gap-5 rounded-2xl border border-linha bg-superficie p-6">
      <div className="flex items-center gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-produto/12 text-produto-2">
          <IconeProduto id={item.id} className="h-7 w-7" />
        </span>
        <div>
          <h2 className="font-titulo text-3xl leading-none tracking-wide text-produto-2">{item.nome}</h2>
          <p className="mt-1 text-sm text-texto-suave">{item.resumo}</p>
        </div>
      </div>

      <div>
        <Rotulo>Versão mais nova</Rotulo>
        <p className="mt-1">
          <strong className="font-mono text-3xl font-normal text-produto-2">{item.versao}</strong>
          {item.data && <span className="ml-3 text-sm text-texto-suave">de {item.data}</span>}
        </p>
      </div>

      {item.notas && (
        <div>
          <Rotulo>O que mudou</Rotulo>
          <p className="mt-1 whitespace-pre-line">{item.notas}</p>
        </div>
      )}

      <div>
        <Rotulo>Como atualizar</Rotulo>
        <ul className="mt-2 space-y-2">
          {item.como.map((passo) => (
            <li key={passo} className="flex gap-2">
              <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-produto" />
              {passo}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-1">
        {item.arquivo ? (
          <>
            <a href={item.arquivo.href} download className={classesBotao({ largo: true })}>
              {item.arquivo.rotulo}
            </a>
            {item.arquivo.sha256 && <p className="mt-3 break-all font-mono text-xs text-texto-suave">SHA-256: {item.arquivo.sha256}</p>}
          </>
        ) : (
          <p className="text-sm text-atencao">Arquivo de atualização ainda não disponível nesta página.</p>
        )}
      </div>
    </article>
  );
}

export default function Atualizacoes() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pt-16 pb-8 sm:px-8 sm:pt-20">
      <p className="font-mono text-sm uppercase tracking-[0.2em] text-rr-creme/80">Central de atualizações</p>
      <h1 className="mt-4 font-titulo text-6xl leading-none tracking-wide sm:text-7xl">
        Atualizações <span className="text-rr-creme">RR</span>
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-texto-suave">A versão mais nova de cada produto RR e como atualizar o seu.</p>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {lerCentral().map((item) => (
          <CartaoAtualizacao key={item.id} item={item} />
        ))}
      </div>

      <section className="mt-12 rounded-2xl border border-linha bg-superficie p-6 sm:p-8">
        <h2 className="font-titulo text-3xl tracking-wide text-rr-creme">Dúvidas para atualizar?</h2>
        <p className="mt-2 max-w-2xl text-texto-suave">
          Fale com a RR pelo WhatsApp e informe o produto e a versão que aparece no seu equipamento ou no app.
        </p>
        <a
          href={linkWhatsApp("Olá! Preciso de ajuda com uma atualização RR")}
          target="_blank"
          rel="noopener"
          className={`mt-5 ${classesBotao({ variante: "whatsapp" })}`}
        >
          <IconeWhatsApp className="h-5 w-5" />
          Falar com a RR
        </a>
      </section>
    </main>
  );
}
