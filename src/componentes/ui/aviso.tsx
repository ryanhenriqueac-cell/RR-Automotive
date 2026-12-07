import type { ReactNode } from "react";

export type TipoAviso = "info" | "sucesso" | "atencao" | "erro";

const CAIXA: Record<TipoAviso, string> = {
  info: "border-produto/40 bg-produto/10",
  sucesso: "border-sucesso/40 bg-sucesso/10",
  atencao: "border-atencao/40 bg-atencao/10",
  erro: "border-erro/50 bg-erro/10",
};

const ICONE: Record<TipoAviso, { cor: string; simbolo: string }> = {
  info: { cor: "bg-produto text-produto-tinta", simbolo: "i" },
  sucesso: { cor: "bg-sucesso text-[#06281c]", simbolo: "✓" },
  atencao: { cor: "bg-atencao text-[#3a2400]", simbolo: "!" },
  erro: { cor: "bg-erro text-white", simbolo: "×" },
};

/** Caixa de aviso. Erros são anunciados na hora pelo leitor de tela. */
export function Aviso({ tipo = "info", titulo, children }: { tipo?: TipoAviso; titulo?: string; children?: ReactNode }) {
  return (
    <div role={tipo === "erro" ? "alert" : "status"} className={`flex gap-3 rounded-xl border p-4 ${CAIXA[tipo]}`}>
      <span aria-hidden className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-sm font-bold ${ICONE[tipo].cor}`}>
        {ICONE[tipo].simbolo}
      </span>
      <div className="text-sm text-texto">
        {titulo && <p className="font-semibold">{titulo}</p>}
        {children && <div className={titulo ? "mt-1 text-texto-suave" : ""}>{children}</div>}
      </div>
    </div>
  );
}
