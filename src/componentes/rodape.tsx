import Image from "next/image";
import Link from "next/link";
import { IconeInstagram, IconeWhatsApp } from "@/componentes/icones";
import { INSTAGRAM, linkWhatsApp } from "@/dados/contato";
import { PRODUTOS } from "@/dados/produtos";

export function Rodape() {
  return (
    <footer className="mt-16 border-t border-linha bg-superficie/60">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Image src="/marca/rr-automotive-logo-recortado.png" alt="RR Automotive" width={1312} height={1020} className="h-24 w-auto rounded-lg" />
          <p className="mt-4 max-w-xs text-sm text-texto-suave">Tecnologia brasileira para a reparação automotiva.</p>
        </div>

        <nav aria-label="Produtos">
          <h2 className="font-semibold text-rr-creme">Produtos</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {PRODUTOS.map((p) => (
              <li key={p.id}>
                {p.link?.externo ? (
                  <a href={p.link.href} target="_blank" rel="noopener" className="text-texto-suave hover:text-texto">
                    {p.nome}
                  </a>
                ) : (
                  <span className="text-texto-suave">{p.nome}</span>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-semibold text-rr-creme">RR Automotive</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/#sobre" className="text-texto-suave hover:text-texto">
                A empresa
              </Link>
            </li>
            <li>
              <Link href="/atualizacoes/" className="text-texto-suave hover:text-texto">
                Central de atualizações
              </Link>
            </li>
            <li>
              <Link href="/contato/" className="text-texto-suave hover:text-texto">
                Contato
              </Link>
            </li>
            <li>
              <Link href="/privacidade/" className="text-texto-suave hover:text-texto">
                Política de privacidade
              </Link>
            </li>
            <li>
              <a href={linkWhatsApp()} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-texto-suave hover:text-texto">
                <IconeWhatsApp className="h-4 w-4" /> WhatsApp
              </a>
            </li>
            <li>
              <a href={INSTAGRAM.url} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-texto-suave hover:text-texto">
                <IconeInstagram className="h-4 w-4" /> {INSTAGRAM.usuario}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-linha py-5 text-center text-xs text-texto-suave">
        © {new Date().getFullYear()} RR Automotive. Todos os direitos reservados.
      </p>
    </footer>
  );
}
