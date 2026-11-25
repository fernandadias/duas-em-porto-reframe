// Configuração geral do site. No Sanity vira um documento único ("singleton").
import type { Texto } from "./tipos";

export const config = {
  /** Número que recebe o roteiro, só dígitos com DDI. */
  whatsapp: "5573991917230",
  whatsappExibicao: "(73) 99191-7230",

  /**
   * A tabela de preços atual vale para passeios até esta data (AAAA-MM-DD).
   * Passeio marcado depois dela aparece com "valor a confirmar" e fica fora do total.
   */
  tabelaValidaAte: "2026-12-19",

  /**
   * Até que horas dá para reservar o passeio do dia seguinte.
   * A CONFIRMAR com as clientes: o site atual não diz.
   */
  limiteVespera: "20:00",

  /** Os passeios só acontecem em dias inteiros livres: nunca no dia da chegada. */
  passeioNoDiaDaChegada: false,

  /** Redes sociais: o site atual não linka nenhuma. Preencher quando elas passarem. */
  instagram: null as string | null,
  cadastur: "/img/pacotes/03.jpg",

  /**
   * Em quanto tempo elas respondem no WhatsApp, e em que horário.
   * Ex.: { pt: "em até 1 hora, das 8h às 20h", en: "...", es: "..." }.
   * A CONFIRMAR: enquanto for null, o roteiro mostra o lugar reservado.
   */
  prazoResposta: null as Texto | null,

  /** Quem recebe o Pix do sinal. A CONFIRMAR: enquanto for null, o roteiro mostra o lugar reservado. */
  favorecidoPix: null as { nome: string; documento: string } | null,
} as const;
