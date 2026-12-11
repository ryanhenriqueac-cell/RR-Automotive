import type { MetadataRoute } from "next";
import { SITE_URL } from "@/dados/site";

export const dynamic = "force-static";

// Página nova entra aqui. /padrao/ fica de fora: é manual interno e tem "noindex".
const PAGINAS = ["/", "/atualizacoes/", "/contato/", "/privacidade/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGINAS.map((pagina) => ({ url: SITE_URL + pagina }));
}
