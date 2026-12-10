import { readFileSync } from "node:fs";
import path from "node:path";
import { PRODUTOS, type Produto } from "@/dados/produtos";

/*
 * Lê os arquivos da Central de atualizações durante o build (só no servidor).
 * São os mesmos arquivos que os tablets do kit consultam: não mudar caminho, nome nem formato (AGENTS.md).
 */

type Catalogo = { produtos: { id: string; nome: string; resumo: string; fonte: string; botao: string; como: string[] }[] };

type Versao = { versionName: string; date?: string; notes?: string; url?: string; sha256?: string };

export type ItemCentral = {
  id: Produto["id"];
  cor: Produto["cor"];
  nome: string;
  resumo: string;
  como: string[];
  versao: string;
  data?: string;
  notas?: string;
  arquivo?: { href: string; rotulo: string; sha256?: string };
};

function lerJson<T>(arquivo: string): T {
  return JSON.parse(readFileSync(path.join(process.cwd(), "atualizacoes", arquivo), "utf8")) as T;
}

/** "2026-12-04" -> "04/12/2026" (sem passar por Date, para o fuso não mudar o dia). */
function formatarData(data: string) {
  return data.split("-").reverse().join("/");
}

export function lerCentral(): ItemCentral[] {
  return lerJson<Catalogo>("catalogo.json").produtos.map((item) => {
    const produto = PRODUTOS.find((p) => p.id === item.id);
    if (!produto) throw new Error(`catalogo.json: produto "${item.id}" não existe em src/dados/produtos.ts`);
    const versao = lerJson<Versao>(item.fonte);
    return {
      id: produto.id,
      cor: produto.cor,
      nome: item.nome,
      resumo: item.resumo,
      como: item.como,
      versao: versao.versionName,
      data: versao.date && formatarData(versao.date),
      notas: versao.notes,
      // A url do arquivo é relativa à pasta do arquivo de versão (ex.: app/).
      arquivo: versao.url
        ? { href: `/atualizacoes/${path.posix.dirname(item.fonte)}/${versao.url}`, rotulo: item.botao, sha256: versao.sha256 }
        : undefined,
    };
  });
}
