import type { ReactNode } from "react";

export type TomSelo = "produto" | "creme" | "neutro" | "sucesso" | "atencao" | "erro";

const TONS: Record<TomSelo, string> = {
  produto: "border-produto/40 bg-produto/10 text-produto-2",
  creme: "border-rr-creme/40 bg-rr-creme/10 text-rr-creme",
  neutro: "border-linha bg-white/5 text-texto-suave",
  sucesso: "border-sucesso/40 bg-sucesso/10 text-sucesso",
  atencao: "border-atencao/40 bg-atencao/10 text-atencao",
  erro: "border-erro/40 bg-erro/10 text-erro",
};

/** Etiqueta curta: recurso, categoria, situação ("Em desenvolvimento"). */
export function Selo({ tom = "neutro", children }: { tom?: TomSelo; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${TONS[tom]}`}>
      {children}
    </span>
  );
}
