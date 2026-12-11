import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Exo_2, Share_Tech_Mono } from "next/font/google";
import { Cabecalho } from "@/componentes/cabecalho";
import { Rodape } from "@/componentes/rodape";
import { SITE_PUBLICO, SITE_URL } from "@/dados/site";
import "./globals.css";

// next/font baixa as fontes no build e serve do próprio domínio: não trava a página
// e funciona no Chrome do kit, que bloqueia o Google Fonts (docs/INVENTARIO.md, item 4).
const exo2 = Exo_2({ variable: "--font-exo2", subsets: ["latin"] });
const bebas = Bebas_Neue({ variable: "--font-bebas", subsets: ["latin"], weight: "400" });
const shareTechMono = Share_Tech_Mono({
  variable: "--font-share-tech-mono",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

const DESCRICAO =
  "Empresa brasileira de tecnologia para a reparação automotiva: diagnóstico, gestão e informação técnica para oficinas.";

export const metadata: Metadata = {
  title: {
    default: "RR Automotive | Tecnologia para a reparação automotiva",
    template: "%s | RR Automotive",
  },
  description: DESCRICAO,
  metadataBase: new URL(SITE_URL),
  // Fora do Google até a troca do site (Fase de publicação): o site antigo continua sendo o oficial.
  robots: SITE_PUBLICO ? { index: true, follow: true } : { index: false, follow: false },
  // "./" = o endereço da própria página, sem repetir em cada uma.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "RR Automotive",
    url: "./",
    images: [{ url: "/marca/compartilhar.jpg", width: 1200, height: 630, alt: "RR Automotive: a oficina do futuro começa agora" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#002449",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${exo2.variable} ${bebas.variable} ${shareTechMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Cabecalho />
        <div className="flex-1">{children}</div>
        <Rodape />
      </body>
    </html>
  );
}
