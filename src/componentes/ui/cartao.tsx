import type { ReactNode } from "react";

/** Bloco com fundo de superfície, borda e cantos do Padrão RR. `destaque` usa a cor do produto. */
export function Cartao({ destaque = false, className = "", children }: { destaque?: boolean; className?: string; children: ReactNode }) {
  return (
    <div
      className={`rounded-2xl border p-5 sm:p-6 ${
        destaque ? "border-produto/50 bg-superficie-2 shadow-xl shadow-black/30" : "border-linha bg-superficie"
      } ${className}`}
    >
      {children}
    </div>
  );
}
