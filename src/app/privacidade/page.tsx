import type { Metadata } from "next";
import type { ReactNode } from "react";
import { linkWhatsApp } from "@/dados/contato";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Como o site da RR Automotive trata os seus dados: sem cadastro, sem cookies e sem propaganda.",
};

/*
 * O texto descreve o que o site faz de fato: sem formulário, cookie, contagem de visitas nem serviço de fora além da
 * hospedagem no GitHub Pages. Ao incluir qualquer um deles, ou trocar a hospedagem, atualizar o texto e a data.
 */
const ATUALIZADA_EM = "11/12/2026";

const POLITICAS = [
  { nome: "RR OBD PRO", href: "https://rrobdpro.com.br/privacidade" },
  { nome: "RR Manager", href: "https://rrmanager.com.br/privacidade" },
  { nome: "RR InfoTech", href: "https://rrinfotech.com.br/privacidade" },
];

const CLASSE_LINK = "text-rr-creme underline underline-offset-4";

function Item({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-titulo text-3xl tracking-wide text-rr-creme">{titulo}</h2>
      <div className="mt-2 space-y-3">{children}</div>
    </section>
  );
}

export default function Privacidade() {
  const whatsApp = (
    <a href={linkWhatsApp("Olá! Tenho um assunto sobre os meus dados pessoais")} target="_blank" rel="noopener" className={CLASSE_LINK}>
      WhatsApp da RR
    </a>
  );
  return (
    <main className="mx-auto w-full max-w-3xl px-5 pt-16 pb-8 sm:px-8 sm:pt-20">
      <h1 className="font-titulo text-5xl leading-none tracking-wide sm:text-6xl">Política de privacidade</h1>
      <p className="mt-3 text-sm text-texto-suave">Atualizada em {ATUALIZADA_EM}</p>
      <p className="mt-6 text-lg">
        Este site apresenta a RR Automotive e os seus produtos. Ele não tem cadastro nem formulário, não usa cookies e não conta as suas visitas.
      </p>

      <Item titulo="1. Quem é responsável">
        <p>A RR Automotive é a responsável por este site. Para falar sobre os seus dados pessoais, use o {whatsApp}.</p>
      </Item>

      <Item titulo="2. Dados tratados">
        <p>
          <strong>Ao visitar o site ou baixar uma atualização:</strong> o site fica hospedado no GitHub Pages, que registra dados técnicos do acesso, como o
          endereço IP, para segurança. O mesmo vale para os tablets do kit RR, que consultam a Central de atualizações sozinhos.
        </p>
        <p>
          <strong>Ao falar com a gente:</strong> no WhatsApp ou no Instagram, recebemos o seu contato, o nome do seu perfil e o que você escrever. Usamos isso para
          atender você.
        </p>
      </Item>

      <Item titulo="3. Com quem compartilhamos">
        <p>
          GitHub (hospedagem) e Meta (WhatsApp e Instagram, quando você usa esses canais). São empresas estrangeiras, e os dados podem ser guardados fora do Brasil,
          conforme a política de cada uma. A RR não vende seus dados.
        </p>
      </Item>

      <Item titulo="4. Sites dos produtos">
        <p>Cada produto tem o seu próprio site, com cadastro e política de privacidade próprios:</p>
        <ul className="list-disc space-y-1 pl-5">
          {POLITICAS.map((p) => (
            <li key={p.nome}>
              <a href={p.href} target="_blank" rel="noopener" className={CLASSE_LINK}>
                Privacidade do {p.nome}
              </a>
            </li>
          ))}
        </ul>
      </Item>

      <Item titulo="5. Seus direitos">
        <p>
          Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir para saber quais dados seus nós temos, corrigir, receber uma cópia ou apagar, além de se opor ao
          uso deles. É só pedir pelo {whatsApp}. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
        </p>
      </Item>
    </main>
  );
}
