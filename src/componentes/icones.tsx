import type { SVGProps } from "react";
import type { IdProduto } from "@/dados/produtos";

/* Ícones em SVG (regra do Padrão RR: nunca emoji). Traço em currentColor, para herdar a cor do texto. */

type Props = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      {children}
    </svg>
  );
}

export function IconeWhatsApp(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M17.5 14.4c-.3-.2-1.8-.9-2-.9-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.2-.2.2-.4.2-.7.1-1.8-.9-2.9-1.6-4.1-3.6-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-2.7 3 2 7.4 2.4 7.8 2.9 3.3 7 4.5 9.4 2.4.7-.6 1-1.4 1-2 0-.2-.1-.4-.3-.5zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.7-.2-.3c-1-1.6-1.5-3.4-1.5-5.3C2.2 6.4 6.6 2 12.1 2S22 6.4 22 11.9s-4.5 9.9-10 9.9z" />
    </svg>
  );
}

export function IconeInstagram(props: Props) {
  return (
    <Base {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </Base>
  );
}

export function IconeSetaExterna(props: Props) {
  return (
    <Base {...props}>
      <path d="M7 17 17 7M9 7h8v8" />
    </Base>
  );
}

export function IconeMenu(props: Props) {
  return (
    <Base {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Base>
  );
}

/** Desenho simples de cada produto (não é foto nem representa o aparelho). */
export function IconeProduto({ id, ...props }: Props & { id: IdProduto }) {
  switch (id) {
    case "obd-pro": // conector OBD
      return (
        <Base {...props}>
          <path d="M4 7h16l-2 10H6L4 7z" />
          <path d="M8 10.5h.01M11 10.5h.01M14 10.5h.01M17 10.5h.01M9.5 13.5h.01M12.5 13.5h.01M15.5 13.5h.01" strokeWidth={2.4} />
        </Base>
      );
    case "manager": // gráfico subindo
      return (
        <Base {...props}>
          <path d="M4 20V4M4 20h16" />
          <path d="m7 15 4-4 3 3 5-6" />
        </Base>
      );
    case "infotech": // folha com esquema
      return (
        <Base {...props}>
          <path d="M6 3h9l4 4v14H6z" />
          <path d="M15 3v4h4M9 12h3v4h4M9 12v5" />
        </Base>
      );
    case "compression": // manômetro
      return (
        <Base {...props}>
          <circle cx="12" cy="13" r="8" />
          <path d="m12 13 3.5-3.5M8 17h8M12 3v2" />
        </Base>
      );
    case "tpms": // pneu
      return (
        <Base {...props}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4" />
        </Base>
      );
    case "app": // tablet
      return (
        <Base {...props}>
          <rect x="5" y="3" width="14" height="18" rx="2.5" />
          <path d="M10.5 18h3" />
        </Base>
      );
  }
}
