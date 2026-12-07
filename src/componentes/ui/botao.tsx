import type { ButtonHTMLAttributes } from "react";

/*
 * Botões do Padrão RR (docs/MARCA-RR.md, /padrao). Use `classesBotao` em <Link> e <a>, e `Botao` em <button>.
 * A cor de "principal" vem de --produto: muda sozinha dentro de [data-produto="..."].
 */

export type VarianteBotao = "principal" | "secundario" | "whatsapp" | "discreto";
export type TamanhoBotao = "pequeno" | "normal" | "grande";

const VARIANTES: Record<VarianteBotao, string> = {
  // Ação principal da tela (uma só por tela): cor do produto.
  principal: "bg-produto text-produto-tinta shadow-lg shadow-black/25 hover:bg-produto-2",
  // Ação secundária: contorno creme RR.
  secundario: "border border-rr-creme/50 text-rr-creme hover:border-rr-creme hover:bg-white/5",
  // Atendimento no WhatsApp.
  whatsapp: "bg-whatsapp text-[#063b1e] hover:brightness-95",
  // Ações de apoio (Voltar, Ver mais).
  discreto: "text-texto-suave hover:bg-white/5 hover:text-texto",
};

const TAMANHOS: Record<TamanhoBotao, string> = {
  pequeno: "min-h-9 px-3 text-sm",
  normal: "min-h-11 px-5 text-base",
  grande: "min-h-14 px-7 text-lg",
};

export function classesBotao({
  variante = "principal",
  tamanho = "normal",
  largo = false,
}: { variante?: VarianteBotao; tamanho?: TamanhoBotao; largo?: boolean } = {}) {
  return [
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition",
    "disabled:pointer-events-none disabled:opacity-50",
    VARIANTES[variante],
    TAMANHOS[tamanho],
    largo ? "w-full" : "",
  ].join(" ");
}

type PropsBotao = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: VarianteBotao;
  tamanho?: TamanhoBotao;
  largo?: boolean;
};

export function Botao({ variante, tamanho, largo, className = "", type = "button", ...resto }: PropsBotao) {
  return <button type={type} className={`${classesBotao({ variante, tamanho, largo })} ${className}`} {...resto} />;
}
