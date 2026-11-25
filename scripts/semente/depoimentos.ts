import type { Texto } from "../../src/content/tipos";

// Depoimentos tirados dos prints que elas já publicam no site atual
// (public/img/depoimentos). O texto em português é o original, com cortes
// marcados por "…" e as abreviações de WhatsApp escritas por extenso
// ("vcs" vira "vocês"). Em inglês e espanhol é tradução, e o site avisa.
// Só o primeiro nome; quem aparece com o nome tarjado no print fica sem nome.

export type Depoimento = {
  id: string;
  nome: string | null;
  /** Passeio ou origem: "Praia do Espelho e Trancoso", "pelo Instagram". */
  contexto: Texto;
  texto: Texto;
  /** Índice do print em /img/depoimentos/NN.jpg */
  print: number;
  destaque?: boolean;
};

export const depoimentos: Depoimento[] = [
  {
    id: "mariana",
    nome: "Mariana",
    contexto: { pt: "fez vários passeios em maio", en: "did several tours in May", es: "hizo varios paseos en mayo" },
    texto: {
      pt: "Não dá pra escolher nosso preferido, todos superaram as expectativas.",
      en: "We can't pick a favorite, every single one went beyond our expectations.",
      es: "No hay forma de elegir nuestro preferido, todos superaron las expectativas.",
    },
    print: 6,
    destaque: true,
  },
  {
    id: "larissa",
    nome: "Larissa",
    contexto: { pt: "Praia do Espelho e Trancoso", en: "Praia do Espelho and Trancoso", es: "Praia do Espelho y Trancoso" },
    texto: {
      pt: "Os passeios foram maravilhosos, os guias atenciosos… E obrigada por ter entendido e remarcado o passeio, por conta do imprevisto com a minha neném.",
      en: "The tours were wonderful, the guides so caring… And thank you for understanding and rescheduling the tour when my baby had a mishap.",
      es: "Los paseos fueron maravillosos, los guías muy atentos… Y gracias por entender y reprogramar el paseo por el imprevisto con mi bebé.",
    },
    print: 0,
  },
  {
    id: "quadri-chuva",
    nome: null,
    contexto: { pt: "um casal, no quadriciclo", en: "a couple, on the ATV tour", es: "una pareja, en el cuatriciclo" },
    texto: {
      pt: "Amamos o passeio de quadriciclo, com chuva foi mais adrenalina ainda.",
      en: "We loved the ATV tour, the rain made it even more of a thrill.",
      es: "Amamos el paseo en cuatriciclo, con lluvia fue todavía más adrenalina.",
    },
    print: 3,
  },
  {
    id: "mariane",
    nome: "Mariane",
    contexto: { pt: "3 passeios em dezembro", en: "3 tours in December", es: "3 paseos en diciembre" },
    texto: {
      pt: "Finalizamos ontem os 3 passeios que escolhemos com vocês. Foi tudo certinho, sem atrasos, tudo ok.",
      en: "Yesterday we wrapped up the 3 tours we picked with you. Everything went just right, no delays, all good.",
      es: "Ayer terminamos los 3 paseos que elegimos con ustedes. Salió todo perfecto, sin demoras, todo bien.",
    },
    print: 9,
  },
  {
    id: "indira",
    nome: "Indira",
    contexto: { pt: "segunda vez no quadriciclo", en: "second time on the ATV tour", es: "segunda vez en el cuatriciclo" },
    texto: {
      pt: "É a segunda vez que fizemos com vocês o quadri… Levamos um casal que não conhece nada em Porto e eles adoraram também.",
      en: "It's our second time doing the ATV tour with you… We brought a couple who didn't know Porto at all, and they loved it too.",
      es: "Es la segunda vez que hacemos el cuatriciclo con ustedes… Trajimos a una pareja que no conocía nada de Porto y también les encantó.",
    },
    print: 4,
  },
];

/** Todos os prints, para a galeria "ver todas as conversas". */
/** Largura e altura de cada print em /img/depoimentos/NN.jpg, na ordem do arquivo. */
export const printsTamanho: [number, number][] = [
  [405, 720],
  [720, 666],
  [576, 720],
  [415, 720],
  [576, 720],
  [576, 720],
  [405, 720],
  [576, 720],
  [642, 720],
  [576, 720],
  [576, 720],
  [406, 720],
  [408, 720],
  [406, 720],
  [720, 687],
  [605, 720],
  [408, 720],
  [720, 688],
  [411, 720],
  [500, 800],
  [409, 720],
  [413, 720],
  [500, 800],
  [500, 800],
];

/** Os 24 prints do site atual: conversas de WhatsApp, comentários e stories do Instagram. */
export const prints = printsTamanho.map((_, i) => `/img/depoimentos/${String(i).padStart(2, "0")}.jpg`);
