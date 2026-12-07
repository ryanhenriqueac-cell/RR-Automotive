/*
 * Produtos da RR Automotive mostrados no site. Único lugar com nome, cor, resumo, situação e link de cada um.
 * Textos tirados dos próprios sites e projetos (conferidos em 2026-12-07); não prometer nada além disso.
 * Preços não aparecem aqui de propósito: ficam no site de cada produto, que é quem vende (PLANO.md, decisão 5).
 */

export type IdProduto = "obd-pro" | "manager" | "infotech" | "compression" | "tpms" | "app";

/** disponivel = no ar/à venda · em-breve = pronto ou quase, sem canal de venda ainda · desenvolvimento = em construção. */
export type Situacao = "disponivel" | "em-breve" | "desenvolvimento";

export type Produto = {
  id: IdProduto;
  nome: string;
  /** Valor do atributo data-produto (cor do Padrão RR); sem valor = creme RR. */
  cor?: "obd-pro" | "manager" | "compression" | "tpms";
  tipo: string;
  resumo: string;
  pontos: string[];
  situacao: Situacao;
  /** Site do produto (externo) ou página interna. */
  link?: { href: string; rotulo: string; externo: boolean };
};

export const PRODUTOS: Produto[] = [
  {
    id: "obd-pro",
    nome: "RR OBD PRO",
    cor: "obd-pro",
    tipo: "Diagnóstico · Hardware",
    resumo: "Scanner automotivo OBD2 com Wi-Fi próprio: o diagnóstico abre no navegador do celular, sem aplicativo e sem internet.",
    pontos: ["Lê e apaga falhas", "Dados ao vivo e gráficos", "Engenharia nacional, garantia de 12 meses"],
    situacao: "disponivel",
    link: { href: "https://rrobdpro.com.br/", rotulo: "Conhecer o RR OBD PRO", externo: true },
  },
  {
    id: "manager",
    nome: "RR Manager",
    cor: "manager",
    tipo: "Gestão · Software",
    resumo: "Da entrada do veículo ao lucro da oficina: orçamentos, envio pelo WhatsApp, financeiro e DRE em um só sistema.",
    pontos: ["Orçamento com margem", "Envio pelo WhatsApp", "Financeiro e DRE"],
    situacao: "disponivel",
    link: { href: "https://rrmanager.com.br/", rotulo: "Conhecer o RR Manager", externo: true },
  },
  {
    id: "infotech",
    nome: "RR InfoTech",
    tipo: "Informação técnica · Plataforma",
    resumo: "Esquemas elétricos, diagramas, pinagens e procedimentos automotivos, organizados por montadora, modelo e sistema.",
    pontos: ["Compra por material", "Consulta pelo navegador"],
    situacao: "disponivel",
    link: { href: "https://rrinfotech.com.br/", rotulo: "Conhecer o RR InfoTech", externo: true },
  },
  {
    id: "compression",
    nome: "RR Compression",
    cor: "compression",
    tipo: "Diagnóstico · Hardware",
    resumo: "Teste de compressão absoluta e relativa dos cilindros, com resultado e relatório na tela do próprio aparelho.",
    pontos: ["Compressão absoluta e relativa", "Relatório em PDF", "Atualizações pela Central RR"],
    situacao: "em-breve",
  },
  {
    id: "app",
    nome: "App RR Automotive",
    tipo: "Aplicativo Android",
    resumo: "A central do reparador: os produtos RR em um só aplicativo Android, pensado também para o tablet do kit RR.",
    pontos: ["Um app para os produtos RR", "Atualização pela Central RR"],
    situacao: "em-breve",
    link: { href: "/atualizacoes/#app", rotulo: "Ver na Central", externo: false },
  },
  {
    id: "tpms",
    nome: "RR TPMS",
    cor: "tpms",
    tipo: "Diagnóstico · Hardware",
    resumo: "Testador de sensores de pressão dos pneus (TPMS), em desenvolvimento na bancada da RR.",
    pontos: [],
    situacao: "desenvolvimento",
  },
];

export const ROTULO_SITUACAO: Record<Situacao, string> = {
  disponivel: "Disponível",
  "em-breve": "Em breve",
  desenvolvimento: "Em desenvolvimento",
};
