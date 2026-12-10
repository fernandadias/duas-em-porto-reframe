// Mensagem do contato rápido pelo WhatsApp: a pessoa diz nome, quantas pessoas e
// a chegada, e a conversa já começa com isso. O formato em linhas com rótulo é o
// mesmo do roteiro, fácil de ler para as meninas e para o robô do CRM.
import { dataMensagem, type ISO } from "./datas";
import type { Idioma } from "./i18n";
import { linkWhats } from "./whatsapp";

export type Assunto = "passeios" | "personalizado";
/** De onde a pessoa veio, para a primeira frase. "site" quando não se sabe. */
export type Origem = "site" | "instagram" | "tiktok" | "youtube";

export type DadosContato = { nome: string; pessoas: number; chegada: ISO | null };

const canal: Record<Origem, Record<Idioma, string>> = {
  site: { pt: "Vim pelo site", en: "I found you on your website", es: "Llegué por el sitio" },
  instagram: { pt: "Vim pelo Instagram", en: "I found you on Instagram", es: "Las encontré en Instagram" },
  tiktok: { pt: "Vim pelo TikTok", en: "I found you on TikTok", es: "Las encontré en TikTok" },
  youtube: { pt: "Vim pelo YouTube", en: "I found you on YouTube", es: "Las encontré en YouTube" },
};

const pedido: Record<Assunto, Record<Idioma, string>> = {
  passeios: { pt: "quero saber dos passeios.", en: "I'd like to know about the tours.", es: "quiero saber de los paseos." },
  personalizado: {
    pt: "quero montar um roteiro personalizado com mais de 3 passeios.",
    en: "I'd like a custom itinerary with more than 3 tours.",
    es: "quiero armar un itinerario a medida con más de 3 paseos.",
  },
};

const ola: Record<Idioma, string> = { pt: "Oi, meninas!", en: "Hi!", es: "¡Hola, chicas!" };
const juncao: Record<Idioma, string> = { pt: " e ", en: " and ", es: " y " };
const rotulos = {
  nome: { pt: "Nome", en: "Name", es: "Nombre" },
  pessoas: { pt: "Pessoas", en: "People", es: "Personas" },
  chegada: { pt: "Chegada em Porto Seguro", en: "Arrival in Porto Seguro", es: "Llegada a Porto Seguro" },
};

/** `frase` troca a primeira linha: o post do blog abre com "Vim pelo artigo do Recife de Fora…". */
export function mensagemContato(dados: DadosContato, assunto: Assunto, origem: Origem, lang: Idioma, frase?: string): string {
  const primeira = frase?.trim() || `${ola[lang]} ${canal[origem][lang]}${juncao[lang]}${pedido[assunto][lang]}`;
  return [
    primeira,
    "",
    `*${rotulos.nome[lang]}:* ${dados.nome.trim()}`,
    `*${rotulos.pessoas[lang]}:* ${dados.pessoas}`,
    `*${rotulos.chegada[lang]}:* ${dados.chegada ? dataMensagem(dados.chegada, lang) : ""}`,
  ].join("\n");
}

export const linkContato = (dados: DadosContato, assunto: Assunto, origem: Origem, lang: Idioma, frase?: string) =>
  linkWhats(mensagemContato(dados, assunto, origem, lang, frase));

/** Origem que veio no endereço (?de=instagram), para links da bio e dos perfis. */
export function origemDaUrl(padrao: Origem = "site"): Origem {
  if (typeof window === "undefined") return padrao;
  const de = new URLSearchParams(window.location.search).get("de")?.toLowerCase();
  return de === "instagram" || de === "tiktok" || de === "youtube" || de === "site" ? de : padrao;
}
