/*
 * Copia os arquivos da Central (atualizacoes/ -> public/atualizacoes/) para saírem nos mesmos endereços de sempre.
 * Roda sozinho antes de `npm run dev` e `npm run build`. A pasta oficial continua sendo `atualizacoes/`, na raiz:
 * é nela que o publicar_atualizacao.py do App RR Automotive grava. public/atualizacoes/ é gerada e fica fora do Git.
 * Se um arquivo de versão estiver errado, o build para aqui, antes de chegar aos tablets.
 */
import { createHash } from "node:crypto";
import { cpSync, existsSync, readFileSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const origem = path.join(raiz, "atualizacoes");
const destino = path.join(raiz, "public", "atualizacoes");

const parar = (mensagem) => {
  console.error(`Central de atualizações: ${mensagem}`);
  process.exit(1);
};

const lerJson = (arquivo) => {
  try {
    return JSON.parse(readFileSync(path.join(origem, arquivo), "utf8"));
  } catch (erro) {
    return parar(`${arquivo} não pôde ser lido (${erro.message}).`);
  }
};

for (const produto of lerJson("catalogo.json").produtos) {
  const versao = lerJson(produto.fonte);
  if (!versao.versionName) parar(`${produto.fonte} está sem versionName.`);
  if (!versao.url) continue;
  const arquivo = path.join(origem, path.dirname(produto.fonte), versao.url);
  if (!existsSync(arquivo)) parar(`${produto.fonte} aponta para ${versao.url}, que não existe.`);
  if (versao.sha256 && createHash("sha256").update(readFileSync(arquivo)).digest("hex") !== versao.sha256) {
    parar(`o sha256 de ${versao.url} não confere com ${produto.fonte}.`);
  }
}

// A página antiga (index.html, css, js) não vai: a nova é src/app/atualizacoes/page.tsx.
const PAGINA_ANTIGA = ["index.html", "atualizacoes.css", "atualizacoes.js"];
rmSync(destino, { recursive: true, force: true });
cpSync(origem, destino, { recursive: true, filter: (de) => !PAGINA_ANTIGA.includes(path.relative(origem, de)) });
console.log("Central de atualizações: arquivos conferidos e copiados para public/atualizacoes/.");
