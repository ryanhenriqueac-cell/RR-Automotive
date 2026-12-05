import type { NextConfig } from "next";

/*
 * Site estático (docs/ARQUITETURA.md): `npm run build` gera a pasta out/ com HTML, CSS, JS e imagens,
 * publicada no GitHub Pages. Sem servidor: nada de rotas de API, cookies ou Cache Components.
 */
const nextConfig: NextConfig = {
  output: "export",
  // /padrao/ vira padrao/index.html: é o formato que o GitHub Pages serve, e mantém /atualizacoes/ com barra no fim.
  trailingSlash: true,
  // A exportação estática não otimiza imagens sozinha; as versões leves são geradas por script (Fase de qualidade).
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
