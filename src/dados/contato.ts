/** Contatos públicos da RR Automotive (os mesmos do site antigo). Único lugar do site com estes dados. */

export const WHATSAPP_NUMERO = "5531997851561";

export const INSTAGRAM = {
  usuario: "@rrautomotivebr",
  url: "https://instagram.com/rrautomotivebr",
};

/** Link do WhatsApp com mensagem pronta. */
export function linkWhatsApp(mensagem = "Olá! Quero conhecer a RR Automotive") {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}
