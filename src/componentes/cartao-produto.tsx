import Link from "next/link";
import { IconeProduto, IconeSetaExterna } from "@/componentes/icones";
import { classesBotao } from "@/componentes/ui/botao";
import { Selo } from "@/componentes/ui/selo";
import { ROTULO_SITUACAO, type Produto } from "@/dados/produtos";

/** Cartão de um produto, na cor dele (data-produto). */
export function CartaoProduto({ produto }: { produto: Produto }) {
  const { nome, tipo, resumo, pontos, situacao, link } = produto;
  return (
    <article
      data-produto={produto.cor}
      className="flex h-full flex-col rounded-2xl border border-linha bg-superficie p-6 transition hover:border-produto/50"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-produto/12 text-produto-2">
          <IconeProduto id={produto.id} className="h-7 w-7" />
        </span>
        <Selo tom={situacao === "disponivel" ? "sucesso" : situacao === "em-breve" ? "produto" : "atencao"}>{ROTULO_SITUACAO[situacao]}</Selo>
      </div>

      <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-texto-suave">{tipo}</p>
      <h3 className="mt-1 font-titulo text-3xl tracking-wide text-produto-2">{nome}</h3>
      <p className="mt-3 text-texto">{resumo}</p>

      {pontos.length > 0 && (
        <ul className="mt-4 space-y-1.5 text-sm text-texto-suave">
          {pontos.map((ponto) => (
            <li key={ponto} className="flex gap-2">
              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-produto" />
              {ponto}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-6">
        {link ? (
          link.externo ? (
            <a href={link.href} target="_blank" rel="noopener" className={classesBotao({ variante: "secundario", largo: true })}>
              {link.rotulo}
              <IconeSetaExterna className="h-4 w-4" />
              <span className="sr-only">(abre em outra aba)</span>
            </a>
          ) : (
            <Link href={link.href} className={classesBotao({ variante: "secundario", largo: true })}>
              {link.rotulo}
            </Link>
          )
        ) : (
          <p className="text-sm text-texto-suave">Novidades pelo nosso Instagram e WhatsApp.</p>
        )}
      </div>
    </article>
  );
}
