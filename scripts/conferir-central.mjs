/*
 * Confere se os arquivos da Central saíram iguais no site gerado (out/atualizacoes/ = atualizacoes/, byte a byte).
 * Com um endereço, confere também o site publicado: npm run conferir-central -- https://rrautomotive.com.br
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const site = process.argv[2];
const origem = path.join(raiz, "atualizacoes");
const lerJson = (arquivo) => JSON.parse(readFileSync(path.join(origem, arquivo), "utf8"));

const arquivos = ["catalogo.json"];
for (const { fonte } of lerJson("catalogo.json").produtos) {
  arquivos.push(fonte);
  const { url } = lerJson(fonte);
  if (url) arquivos.push(path.posix.join(path.posix.dirname(fonte), url));
}

async function lerGerado(arquivo) {
  if (!site) {
    const caminho = path.join(raiz, "out", "atualizacoes", arquivo);
    return existsSync(caminho) ? readFileSync(caminho) : null;
  }
  const resposta = await fetch(new URL(`/atualizacoes/${arquivo}`, site), { cache: "no-store" });
  return resposta.ok ? Buffer.from(await resposta.arrayBuffer()) : null;
}

let erros = 0;
for (const arquivo of arquivos) {
  const gerado = await lerGerado(arquivo);
  const igual = gerado !== null && gerado.equals(readFileSync(path.join(origem, arquivo)));
  console.log(`${igual ? "igual    " : gerado ? "DIFERENTE" : "FALTANDO "} ${arquivo}`);
  if (!igual) erros++;
}
process.exitCode = erros ? 1 : 0;
