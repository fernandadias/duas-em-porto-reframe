// Configuração geral do site. No Sanity vira um documento único ("singleton").

export const config = {
  /** Número que recebe o roteiro, só dígitos com DDI. */
  whatsapp: "5573991917230",
  whatsappExibicao: "(73) 99191-7230",

  /**
   * Alta temporada: nestes períodos valem os valores de alta (tela de Valores).
   * A CONFIRMAR com as clientes: o fim é palpite (a tabela antiga valia até 19/12).
   */
  altaTemporada: [{ inicio: "2026-12-20", fim: "2027-02-28" }],

  /** Dias sem nenhum passeio. 31/12 foi o exemplo das clientes. */
  diasBloqueados: ["2026-12-31"],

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
} as const;
