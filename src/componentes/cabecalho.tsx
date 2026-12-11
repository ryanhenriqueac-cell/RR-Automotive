import Image from "next/image";
import Link from "next/link";
import { classesBotao } from "@/componentes/ui/botao";
import { IconeMenu, IconeWhatsApp } from "@/componentes/icones";
import { linkWhatsApp } from "@/dados/contato";

const LINKS = [
  { href: "/#produtos", rotulo: "Produtos" },
  { href: "/#sobre", rotulo: "A RR" },
  { href: "/atualizacoes/", rotulo: "Atualizações" },
  { href: "/contato/", rotulo: "Contato" },
];

export function Cabecalho() {
  return (
    <header className="sticky top-0 z-40 border-b border-linha bg-fundo/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="RR Automotive, página inicial">
          <Image src="/marca/rr-logo-curto.webp" alt="" width={255} height={178} className="h-9 w-auto rounded" priority />
          <span className="font-titulo text-2xl tracking-[0.12em] text-rr-creme">RR Automotive</span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={classesBotao({ variante: "discreto", tamanho: "pequeno" })}>
              {l.rotulo}
            </Link>
          ))}
          <a href={linkWhatsApp()} target="_blank" rel="noopener" className={`ml-2 ${classesBotao({ variante: "whatsapp", tamanho: "pequeno" })}`}>
            <IconeWhatsApp className="h-4 w-4" />
            Falar com a RR
          </a>
        </nav>

        {/* Menu do celular sem JavaScript: <details> abre e fecha sozinho. */}
        <details className="group relative md:hidden">
          <summary className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-xl border border-linha text-texto [&::-webkit-details-marker]:hidden">
            <IconeMenu className="h-6 w-6" />
            <span className="sr-only">Abrir menu</span>
          </summary>
          <nav aria-label="Principal" className="absolute right-0 mt-2 flex w-64 flex-col gap-1 rounded-2xl border border-linha bg-superficie p-3 shadow-2xl">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={`justify-start ${classesBotao({ variante: "discreto" })}`}>
                {l.rotulo}
              </Link>
            ))}
            <a href={linkWhatsApp()} target="_blank" rel="noopener" className={`mt-1 ${classesBotao({ variante: "whatsapp" })}`}>
              <IconeWhatsApp className="h-5 w-5" />
              Falar com a RR
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
