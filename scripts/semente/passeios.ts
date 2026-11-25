import type { Lista, Texto } from "../../src/content/tipos";
import type { FaixaV1 as Faixa, PasseioV1 as Passeio } from "./tipos-v1";

// Conteúdo dos passeios, tirado do site atual (página de verão, válida até 19/12/2026).
// Os helpers abaixo só encurtam a escrita; o formato final é o mesmo de um documento do Sanity.

const t = (pt: string, en: string, es: string): Texto => ({ pt, en, es });
const l = (pt: string[], en: string[], es: string[]): Lista => ({ pt, en, es });
const vazia: Lista = { pt: [], en: [], es: [] };

const TODOS = [0, 1, 2, 3, 4, 5, 6];
const SEG_SAB = [1, 2, 3, 4, 5, 6];

/** Capa primeiro, depois as demais em ordem; `fim` vai para o final (miniaturas de baixa resolução). */
function fotos(slug: string, total: number, capa: number, opcoes: { excluir?: number[]; fim?: number[] } = {}): string[] {
  const excluir = opcoes.excluir ?? [];
  const fim = opcoes.fim ?? [];
  const nn = (n: number) => `/img/${slug}/${String(n).padStart(2, "0")}.jpg`;
  const meio: number[] = [];
  for (let i = 0; i < total; i++) {
    if (i === capa || excluir.includes(i) || fim.includes(i)) continue;
    meio.push(i);
  }
  return [capa, ...meio, ...fim].map(nn);
}

const idadeMin = (n: number) => t(`${n} anos ou mais`, `Ages ${n} and up`, `${n} años o más`);
const idades = (a: number, b: number) => t(`${a} a ${b} anos`, `Ages ${a} to ${b}`, `${a} a ${b} años`);

const adulto = (preco: number, precoDe: number | undefined, sinal: number, aPartirDe: number): Faixa => ({
  id: "adulto",
  rotulo: t("Adulto", "Adult", "Adulto"),
  detalhe: idadeMin(aPartirDe),
  preco,
  precoDe,
  sinal,
  padrao: 2,
});

const crianca = (preco: number, sinal: number, de: number, ate: number): Faixa => ({
  id: "crianca",
  rotulo: t("Criança", "Child", "Niño"),
  detalhe: idades(de, ate),
  preco,
  sinal,
});

const bebe: Faixa = {
  id: "bebe",
  rotulo: t("Bebê", "Baby", "Bebé"),
  detalhe: t("0 a 1 ano, no colo", "Ages 0 to 1, on a lap", "0 a 1 año, en brazos"),
  preco: 0,
  sinal: 0,
};

const porAdulto = t("por adulto", "per adult", "por adulto");

// Textos que se repetem
const transferHotel = t("Transfer de ida e volta saindo do hotel", "Round-trip pickup from your hotel", "Traslado de ida y vuelta desde tu hotel");
const guia = t("Guia de turismo credenciado", "Licensed tour guide", "Guía de turismo acreditado");
const embarqueHotel = t("Transfer saindo do seu hotel", "Pickup at your hotel", "Traslado desde tu hotel");
const refeicoes = t("Refeições e bebidas", "Meals and drinks", "Comidas y bebidas");
const diaInteiro = t("Dia inteiro", "Full day", "Día completo");
const meioPeriodo = t("Meio período", "Half day", "Medio día");
const quatroHorasPraia = t("4h na praia", "4 hours at the beach", "4 h en la playa");
const horarioConfirmado = t(
  "O horário exato de saída depende do hotel. A gente confirma pelo WhatsApp.",
  "The exact pickup time depends on your hotel. We confirm it on WhatsApp.",
  "El horario exacto de salida depende del hotel. Lo confirmamos por WhatsApp.",
);

/** Junta itens de texto soltos em uma Lista. */
function itens(...xs: Texto[]): Lista {
  return { pt: xs.map((x) => x.pt), en: xs.map((x) => x.en), es: xs.map((x) => x.es) };
}

const quadriBomSaberComum = [
  t(
    "Crianças até 7 anos (até 1,30 m) vão entre os 2 adultos, uma por quadriciclo.",
    "Kids up to 7 (up to 1.30 m tall) ride between the 2 adults, one per ATV.",
    "Niños de hasta 7 años (hasta 1,30 m) van entre los 2 adultos, uno por cuatriciclo.",
  ),
  t(
    "Não podem fazer o passeio: crianças menores de 2 anos e gestantes.",
    "Not allowed: children under 2 and pregnant women.",
    "No pueden hacer el paseo: niños menores de 2 años y embarazadas.",
  ),
  t(
    "Calçado fechado (tênis ou bota) é obrigatório.",
    "Closed-toe shoes (sneakers or boots) are required.",
    "Es obligatorio usar calzado cerrado (zapatillas o botas).",
  ),
];

const quadriLevar = l(
  [
    "Tênis ou bota (obrigatório)",
    "Roupa leve, de preferência escura, por causa do barro",
    "Protetor solar, mesmo com o tempo nublado",
    "Óculos de sol",
  ],
  [
    "Sneakers or boots (required)",
    "Light clothes, ideally dark, because of the mud",
    "Sunscreen, even on cloudy days",
    "Sunglasses",
  ],
  [
    "Zapatillas o botas (obligatorio)",
    "Ropa liviana, mejor oscura, por el barro",
    "Protector solar, aunque esté nublado",
    "Anteojos de sol",
  ],
);

const quadriFaixas: Faixa[] = [
  {
    id: "maquina",
    rotulo: t("Quadriciclo", "ATV", "Cuatriciclo"),
    detalhe: t("para 2 adultos", "for 2 adults", "para 2 adultos"),
    preco: 280,
    precoDe: 350,
    sinal: 50,
    pessoas: 2,
    padrao: 1,
  },
  {
    id: "crianca",
    rotulo: t("Criança até 7 anos", "Child up to 7", "Niño de hasta 7 años"),
    detalhe: t("até 1,30 m, vai entre os 2 adultos", "up to 1.30 m, rides between the 2 adults", "hasta 1,30 m, va entre los 2 adultos"),
    preco: 0,
    sinal: 0,
  },
];

const quadriTurnos = [
  {
    id: "manha",
    rotulo: t("Manhã", "Morning", "Mañana"),
    horario: t("A partir de 7h30, conforme o hotel", "From 7:30 am, depending on your hotel", "Desde las 7:30, según el hotel"),
    periodo: "manha" as const,
  },
  {
    id: "tarde",
    rotulo: t("Tarde", "Afternoon", "Tarde"),
    horario: t("A partir de 12h30, conforme o hotel", "From 12:30 pm, depending on your hotel", "Desde las 12:30, según el hotel"),
    periodo: "tarde" as const,
  },
];

const crocs = {
  id: "crocs",
  nome: t("Crocs para não sujar o seu calçado", "Crocs, so your own shoes stay clean", "Crocs para no ensuciar tu calzado"),
  descricao: t(
    "O local aluga crocs para quem não quer sujar o próprio tênis no barro. Pago lá, na hora.",
    "The site rents Crocs if you'd rather not get your own shoes muddy. Paid there, on the spot.",
    "En el lugar alquilan Crocs para no ensuciar tus zapatillas con barro. Se paga allí, en el momento.",
  ),
  cobranca: "local" as const,
  modo: "quantidade" as const,
  preco: 10,
  unidade: t("o par", "per pair", "el par"),
};

const porQuadri = t("por quadriciclo (2 adultos)", "per ATV (2 adults)", "por cuatriciclo (2 adultos)");

export const passeios: Passeio[] = [
  // 1. Trancoso
  {
    slug: "trancoso",
    nome: t(
      "Trancoso, Praia dos Coqueiros e Quadrado",
      "Trancoso, Praia dos Coqueiros and the Quadrado",
      "Trancoso, Praia dos Coqueiros y el Quadrado",
    ),
    nomeCurto: t("Trancoso", "Trancoso", "Trancoso"),
    resumo: t(
      "Dia de praia nos Coqueiros, passeio pelo Quadrado e parada de cortesia numa fábrica de chocolate.",
      "A beach day at Coqueiros, a walk around the Quadrado and a free stop at a chocolate factory.",
      "Día de playa en Coqueiros, paseo por el Quadrado y una parada de cortesía en una fábrica de chocolate.",
    ),
    descricao: l(
      [
        "Saindo do hotel, são cerca de 1h40 de estrada até Trancoso, com parada no Vale Verde no caminho.",
        "Lá você conhece o Quadrado, o centrinho histórico de Trancoso, e tem 4h na Praia dos Coqueiros. E ainda tem uma parada de cortesia numa fábrica de chocolate.",
      ],
      [
        "From your hotel it's about 1h40 by road to Trancoso, with a stop at Vale Verde on the way.",
        "There you'll see the Quadrado, Trancoso's historic square, and spend 4 hours at Praia dos Coqueiros. There's also a free stop at a chocolate factory.",
      ],
      [
        "Desde el hotel son cerca de 1h40 de ruta hasta Trancoso, con una parada en Vale Verde en el camino.",
        "Allí conocés el Quadrado, el centro histórico de Trancoso, y tenés 4 h en Praia dos Coqueiros. Además hay una parada de cortesía en una fábrica de chocolate.",
      ],
    ),
    comQuem: ["casal", "familia", "criancas", "amigos", "solo"],
    estilo: ["praia"],
    ordem: 1,
    destaque: true,
    dias: TODOS,
    periodo: "dia",
    horario: t("A partir de 7h50, conforme o hotel", "From 7:50 am, depending on your hotel", "Desde las 7:50, según el hotel"),
    embarque: "hotel",
    embarqueTexto: embarqueHotel,
    duracao: diaInteiro,
    percurso: t("1h40 de estrada", "1h40 by road", "1h40 de ruta"),
    permanencia: quatroHorasPraia,
    paradas: l(
      ["Vale Verde", "Quadrado de Trancoso", "Praia dos Coqueiros", "Fábrica de chocolate (cortesia)"],
      ["Vale Verde", "Quadrado de Trancoso", "Praia dos Coqueiros", "Chocolate factory (free)"],
      ["Vale Verde", "Quadrado de Trancoso", "Praia dos Coqueiros", "Fábrica de chocolate (cortesía)"],
    ),
    inclui: itens(transferHotel, guia, t("Parada na fábrica de chocolate", "Stop at the chocolate factory", "Parada en la fábrica de chocolate")),
    naoInclui: itens(refeicoes),
    bomSaber: itens(horarioConfirmado),
    levar: vazia,
    faixas: [adulto(90, 115, 30, 6), crianca(60, 10, 2, 5), bebe],
    unidadePreco: porAdulto,
    fotos: fotos("trancoso", 10, 0),
  },

  // 2. Arraial d'Ajuda de dia
  {
    slug: "arraial-dajuda",
    nome: t("Arraial d'Ajuda de dia", "Arraial d'Ajuda by day", "Arraial d'Ajuda de día"),
    nomeCurto: t("Arraial d'Ajuda", "Arraial d'Ajuda", "Arraial d'Ajuda"),
    resumo: t(
      "Praia, Igreja de Nossa Senhora d'Ajuda e Mirante das Fitas, com tempo para o comércio.",
      "Beach time, the Nossa Senhora d'Ajuda church and the Mirante das Fitas, with time to shop.",
      "Playa, la iglesia de Nossa Senhora d'Ajuda y el Mirante das Fitas, con tiempo para las tiendas.",
    ),
    descricao: l(
      [
        "Arraial d'Ajuda fica a cerca de 1h do hotel. O dia tem 4h de praia e passa pela Igreja de Nossa Senhora d'Ajuda, pelo Mirante das Fitas e pelo comércio do centrinho.",
      ],
      [
        "Arraial d'Ajuda is about 1 hour from your hotel. The day includes 4 hours at the beach plus the Nossa Senhora d'Ajuda church, the Mirante das Fitas lookout and the shops in the village center.",
      ],
      [
        "Arraial d'Ajuda queda a cerca de 1 h del hotel. El día tiene 4 h de playa y pasa por la iglesia de Nossa Senhora d'Ajuda, el Mirante das Fitas y las tiendas del centro.",
      ],
    ),
    comQuem: ["casal", "familia", "criancas", "amigos", "solo"],
    estilo: ["praia", "cultura"],
    ordem: 2,
    dias: TODOS,
    periodo: "dia",
    horario: t("A partir de 7h50, conforme o hotel", "From 7:50 am, depending on your hotel", "Desde las 7:50, según el hotel"),
    embarque: "hotel",
    embarqueTexto: embarqueHotel,
    duracao: diaInteiro,
    percurso: t("1h de percurso", "1 hour each way", "1 h de recorrido"),
    permanencia: quatroHorasPraia,
    paradas: l(
      ["Praia", "Igreja de Nossa Senhora d'Ajuda", "Mirante das Fitas", "Comércio do centrinho"],
      ["Beach", "Nossa Senhora d'Ajuda church", "Mirante das Fitas lookout", "Shops in the village center"],
      ["Playa", "Iglesia de Nossa Senhora d'Ajuda", "Mirante das Fitas", "Tiendas del centro"],
    ),
    inclui: itens(transferHotel, guia),
    naoInclui: itens(refeicoes),
    bomSaber: itens(horarioConfirmado),
    levar: vazia,
    faixas: [adulto(95, 115, 25, 6), crianca(60, 10, 2, 5), bebe],
    unidadePreco: porAdulto,
    fotos: fotos("arraial-dajuda", 9, 5),
  },

  // 3. Praia do Espelho
  {
    slug: "praia-do-espelho",
    nome: t("Praia do Espelho", "Praia do Espelho", "Praia do Espelho"),
    nomeCurto: t("Praia do Espelho", "Praia do Espelho", "Praia do Espelho"),
    resumo: t(
      "Um dia inteiro na Praia do Espelho, com parada no Vale Verde no caminho.",
      "A full day at Praia do Espelho, with a stop at Vale Verde on the way.",
      "Un día completo en Praia do Espelho, con parada en Vale Verde en el camino.",
    ),
    descricao: l(
      [
        "São cerca de 1h50 de estrada até a Praia do Espelho, com parada no Vale Verde. Chegando lá, são 4h para aproveitar a praia.",
      ],
      [
        "It's about 1h50 by road to Praia do Espelho, with a stop at Vale Verde. Once there, you get 4 hours to enjoy the beach.",
      ],
      [
        "Son cerca de 1h50 de ruta hasta Praia do Espelho, con parada en Vale Verde. Al llegar, tenés 4 h para disfrutar la playa.",
      ],
    ),
    comQuem: ["casal", "familia", "criancas", "amigos", "solo"],
    estilo: ["praia"],
    ordem: 3,
    destaque: true,
    dias: TODOS,
    periodo: "dia",
    horario: t("A partir de 7h40, conforme o hotel", "From 7:40 am, depending on your hotel", "Desde las 7:40, según el hotel"),
    embarque: "hotel",
    embarqueTexto: embarqueHotel,
    duracao: diaInteiro,
    percurso: t("1h50 de estrada", "1h50 by road", "1h50 de ruta"),
    permanencia: quatroHorasPraia,
    paradas: l(["Vale Verde", "Praia do Espelho"], ["Vale Verde", "Praia do Espelho"], ["Vale Verde", "Praia do Espelho"]),
    inclui: itens(transferHotel),
    naoInclui: itens(refeicoes),
    bomSaber: itens(horarioConfirmado),
    levar: vazia,
    faixas: [adulto(115, 135, 25, 6), crianca(75, 5, 2, 5), bebe],
    unidadePreco: porAdulto,
    fotos: fotos("praia-do-espelho", 10, 1),
  },

  // 4. Coroa Vermelha e Aldeia
  {
    slug: "coroa-vermelha-aldeia",
    nome: t("Coroa Vermelha e Aldeia Indígena", "Coroa Vermelha and an Indigenous Village", "Coroa Vermelha y Aldea Indígena"),
    nomeCurto: t("Coroa Vermelha e Aldeia", "Coroa Vermelha and Village", "Coroa Vermelha y Aldea"),
    resumo: t(
      "Visita à aldeia indígena, praia de Coroa Vermelha ou do Mutá e feirinha de artesanato.",
      "A visit to an indigenous village, beach time at Coroa Vermelha or Mutá and a craft market.",
      "Visita a una aldea indígena, playa en Coroa Vermelha o Mutá y feria de artesanías.",
    ),
    descricao: l(
      [
        "São cerca de 45 min de estrada. O dia começa na aldeia indígena, segue para a praia de Coroa Vermelha ou do Mutá, onde são 4h de praia, e passa pela feirinha artesanal.",
      ],
      [
        "It's about 45 minutes by road. The day starts at the indigenous village, continues to the beach at Coroa Vermelha or Mutá for 4 hours, and includes a stop at the craft market.",
      ],
      [
        "Son cerca de 45 min de ruta. El día empieza en la aldea indígena, sigue a la playa de Coroa Vermelha o Mutá, con 4 h de playa, y pasa por la feria de artesanías.",
      ],
    ),
    comQuem: ["familia", "criancas", "solo", "casal"],
    estilo: ["praia", "cultura"],
    ordem: 4,
    dias: [1, 3, 5],
    periodo: "dia",
    horario: t("A partir de 8h, conforme o hotel", "From 8:00 am, depending on your hotel", "Desde las 8:00, según el hotel"),
    embarque: "hotel",
    embarqueTexto: embarqueHotel,
    duracao: diaInteiro,
    percurso: t("45 min de estrada", "45 min by road", "45 min de ruta"),
    permanencia: quatroHorasPraia,
    paradas: l(
      ["Aldeia indígena", "Praia de Coroa Vermelha ou do Mutá", "Feirinha artesanal"],
      ["Indigenous village", "Coroa Vermelha or Mutá beach", "Craft market"],
      ["Aldea indígena", "Playa de Coroa Vermelha o Mutá", "Feria de artesanías"],
    ),
    inclui: itens(transferHotel, guia),
    naoInclui: itens(refeicoes),
    bomSaber: itens(horarioConfirmado),
    levar: vazia,
    faixas: [adulto(75, 85, 25, 6), crianca(50, 10, 2, 5), bebe],
    unidadePreco: porAdulto,
    fotos: fotos("coroa-vermelha-aldeia", 10, 3),
  },

  // 5. Recife de Fora
  {
    slug: "recife-de-fora",
    nome: t("Parque Marinho Recife de Fora", "Recife de Fora Marine Park", "Parque Marino Recife de Fora"),
    nomeCurto: t("Recife de Fora", "Recife de Fora", "Recife de Fora"),
    resumo: t(
      "Barco até o parque marinho e 2h na plataforma para fazer snorkel nas piscinas naturais.",
      "A boat ride to the marine park and 2 hours on the platform to snorkel in the natural pools.",
      "Barco hasta el parque marino y 2 h en la plataforma para hacer snorkel en las piscinas naturales.",
    ),
    descricao: l(
      [
        "O Recife de Fora é um parque marinho a cerca de 50 min de barco. São 2h na plataforma do parque, com snorkel e crocs inclusos.",
        "A saída depende da maré, por isso o horário muda conforme a data. A gente confirma pelo WhatsApp.",
      ],
      [
        "Recife de Fora is a marine park about 50 minutes away by boat. You spend 2 hours on the park's platform, with snorkel gear and Crocs included.",
        "Departure depends on the tide, so the time changes with the date. We confirm it on WhatsApp.",
      ],
      [
        "Recife de Fora es un parque marino a cerca de 50 min en barco. Son 2 h en la plataforma del parque, con snorkel y Crocs incluidos.",
        "La salida depende de la marea, por eso el horario cambia según la fecha. Lo confirmamos por WhatsApp.",
      ],
    ),
    comQuem: ["familia", "criancas", "casal", "amigos", "solo"],
    estilo: ["mar"],
    ordem: 5,
    destaque: true,
    dias: TODOS,
    observacaoDias: t("Depende da maré", "Depends on the tide", "Depende de la marea"),
    periodo: "meio",
    horario: t("Conforme a maré do dia", "Depends on the tide that day", "Según la marea del día"),
    horarioAConfirmar: true,
    embarque: "hotel",
    embarqueTexto: t(
      "Transfer do hotel opcional. Quem está no Centro vai direto ao embarque.",
      "Hotel pickup is optional. If you're staying downtown, go straight to the boat.",
      "Traslado desde el hotel opcional. Si te alojás en el Centro, vas directo al embarque.",
    ),
    duracao: meioPeriodo,
    percurso: t("50 min de barco", "50 min by boat", "50 min en barco"),
    permanencia: t("2h na plataforma", "2 hours on the platform", "2 h en la plataforma"),
    paradas: l(
      ["Plataforma do Parque Marinho Recife de Fora"],
      ["Recife de Fora Marine Park platform"],
      ["Plataforma del Parque Marino Recife de Fora"],
    ),
    inclui: l(
      ["Snorkel (máscara de mergulho)", "Crocs", "Guia", "Transfer do hotel, se você escolher"],
      ["Snorkel gear (mask)", "Crocs", "Guide", "Hotel pickup, if you choose it"],
      ["Snorkel (máscara de buceo)", "Crocs", "Guía", "Traslado desde el hotel, si lo elegís"],
    ),
    naoInclui: itens(refeicoes),
    bomSaber: l(
      [
        "Crianças até 5 anos (até 1,30 m) não pagam. A tripulação confere no embarque.",
        "Hospedado no Centro? Não precisa de transfer.",
        "O horário de saída depende da maré.",
      ],
      [
        "Kids up to 5 (up to 1.30 m tall) ride free. The crew checks at boarding.",
        "Staying downtown? You don't need the pickup.",
        "Departure time depends on the tide.",
      ],
      [
        "Niños de hasta 5 años (hasta 1,30 m) no pagan. La tripulación lo verifica al embarcar.",
        "¿Te alojás en el Centro? No necesitás traslado.",
        "El horario de salida depende de la marea.",
      ],
    ),
    levar: l(
      [
        "Evite bebida alcoólica na noite anterior",
        "Toalha e uma blusa leve",
        "Se costuma enjoar, tome o remédio 1h antes",
        "Café da manhã leve e com pouco líquido",
      ],
      [
        "Skip alcohol the night before",
        "A towel and a light sweater",
        "If you get seasick, take your medicine 1 hour before",
        "A light breakfast with little liquid",
      ],
      [
        "Evitá el alcohol la noche anterior",
        "Toalla y un abrigo liviano",
        "Si te mareás, tomá el remedio 1 h antes",
        "Desayuno liviano y con poco líquido",
      ],
    ),
    faixas: [
      adulto(145, 180, 30, 9),
      crianca(85, 15, 6, 8),
      {
        id: "crianca-ate-5",
        rotulo: t("Criança até 5 anos", "Child up to 5", "Niño de hasta 5 años"),
        detalhe: t("até 1,30 m, não paga", "up to 1.30 m, free", "hasta 1,30 m, no paga"),
        preco: 0,
        sinal: 0,
      },
    ],
    unidadePreco: porAdulto,
    adicionais: [
      {
        id: "transfer",
        nome: t("Transfer do hotel", "Hotel pickup", "Traslado desde el hotel"),
        descricao: t(
          "Busca e leva no hotel. Hospedado no Centro? Não precisa.",
          "Pickup and drop-off at your hotel. Staying downtown? You don't need it.",
          "Te buscamos y te llevamos al hotel. ¿Te alojás en el Centro? No lo necesitás.",
        ),
        cobranca: "reserva",
        modo: "pessoas",
        precoPorFaixa: { adulto: 25, crianca: 30 },
        unidade: t("por pessoa", "per person", "por persona"),
        padrao: true,
      },
    ],
    fotos: fotos("recife-de-fora", 8, 3),
  },

  // 6. Caraíva
  {
    slug: "caraiva",
    nome: t("Caraíva, com travessia de canoa", "Caraíva, canoe crossing included", "Caraíva, con cruce en canoa incluido"),
    nomeCurto: t("Caraíva", "Caraíva", "Caraíva"),
    resumo: t(
      "A vila de Caraíva com 4h de praia e a travessia de canoa já incluída no valor.",
      "The village of Caraíva with 4 hours of beach time and the canoe crossing already included.",
      "El pueblo de Caraíva con 4 h de playa y el cruce en canoa ya incluido en el precio.",
    ),
    descricao: l(
      [
        "É o passeio de estrada mais longo: são cerca de 2h20 até lá, com parada no Vale Verde.",
        "Para chegar a Caraíva é preciso atravessar o rio de canoa, e com a gente essa travessia já está incluída. Lá são 4h para aproveitar a praia e a vila.",
      ],
      [
        "It's our longest road trip: about 2h20 each way, with a stop at Vale Verde.",
        "To reach Caraíva you cross the river by canoe, and with us that crossing is already included. Once there, you get 4 hours to enjoy the beach and the village.",
      ],
      [
        "Es el paseo de ruta más largo: son cerca de 2h20 hasta allá, con parada en Vale Verde.",
        "Para llegar a Caraíva hay que cruzar el río en canoa, y con nosotras ese cruce ya está incluido. Allí tenés 4 h para disfrutar la playa y el pueblo.",
      ],
    ),
    comQuem: ["casal", "amigos", "solo"],
    estilo: ["praia", "cultura"],
    ordem: 6,
    destaque: true,
    dias: [2, 4, 6],
    periodo: "dia",
    horario: t("A partir de 7h30, conforme o hotel", "From 7:30 am, depending on your hotel", "Desde las 7:30, según el hotel"),
    embarque: "hotel",
    embarqueTexto: embarqueHotel,
    duracao: diaInteiro,
    percurso: t("2h20 de estrada", "2h20 by road", "2h20 de ruta"),
    permanencia: quatroHorasPraia,
    paradas: l(["Vale Verde", "Caraíva"], ["Vale Verde", "Caraíva"], ["Vale Verde", "Caraíva"]),
    inclui: itens(transferHotel, guia, t("Travessia de canoa", "Canoe crossing", "Cruce en canoa")),
    naoInclui: itens(refeicoes),
    bomSaber: itens(horarioConfirmado),
    levar: vazia,
    faixas: [adulto(155, 175, 25, 6), crianca(110, 10, 2, 5), bebe],
    unidadePreco: porAdulto,
    fotos: fotos("caraiva", 9, 4),
  },

  // 7. Barco Pirata
  {
    slug: "barco-pirata",
    nome: t("Barco Pirata pela orla de Porto Seguro", "Pirate Boat along the Porto Seguro coast", "Barco Pirata por la costa de Porto Seguro"),
    nomeCurto: t("Barco Pirata", "Pirate Boat", "Barco Pirata"),
    resumo: t(
      "Passeio de barco pela orla até a Praia de Ponta Grande, com teatro, toboágua e frutas a bordo.",
      "A boat ride along the coast to Praia de Ponta Grande, with a show, a water slide and fruit on board.",
      "Paseo en barco por la costa hasta Praia de Ponta Grande, con teatro, tobogán de agua y frutas a bordo.",
    ),
    descricao: l(
      [
        "O barco sai do Centro e percorre a orla de Porto Seguro até a Praia de Ponta Grande, em cerca de 4h de passeio.",
        "A bordo tem teatro interativo, toboágua, assentos acolchoados, água e frutas da época. Crianças até 7 anos não pagam.",
      ],
      [
        "The boat leaves from downtown and sails along the Porto Seguro coast to Praia de Ponta Grande, in a trip of about 4 hours.",
        "On board there's an interactive show, a water slide, padded seats, water and seasonal fruit. Kids up to 7 ride free.",
      ],
      [
        "El barco sale del Centro y recorre la costa de Porto Seguro hasta Praia de Ponta Grande, en un paseo de cerca de 4 h.",
        "A bordo hay teatro interactivo, tobogán de agua, asientos acolchados, agua y frutas de estación. Los niños de hasta 7 años no pagan.",
      ],
    ),
    comQuem: ["familia", "criancas", "amigos"],
    estilo: ["mar"],
    ordem: 7,
    dias: TODOS,
    periodo: "meio",
    horario: t(
      "Conforme a data. A gente confirma pelo WhatsApp.",
      "Depends on the date. We confirm it on WhatsApp.",
      "Según la fecha. Lo confirmamos por WhatsApp.",
    ),
    horarioAConfirmar: true,
    embarque: "centro",
    embarqueTexto: t(
      "Embarque no Centro, com reserva antecipada",
      "Boarding downtown, advance booking required",
      "Embarque en el Centro, con reserva anticipada",
    ),
    duracao: t("Cerca de 4h", "About 4 hours", "Cerca de 4 h"),
    paradas: l(
      ["Orla de Porto Seguro", "Praia de Ponta Grande"],
      ["Porto Seguro coastline", "Praia de Ponta Grande"],
      ["Costa de Porto Seguro", "Praia de Ponta Grande"],
    ),
    inclui: l(
      ["Água e frutas da época", "Teatro interativo", "Toboágua a bordo", "Assentos acolchoados", "Serviço de bordo diferenciado"],
      ["Water and seasonal fruit", "Interactive show", "Water slide on board", "Padded seats", "Special on-board service"],
      ["Agua y frutas de estación", "Teatro interactivo", "Tobogán de agua a bordo", "Asientos acolchados", "Servicio de a bordo especial"],
    ),
    naoInclui: l(["Outras bebidas e refeições"], ["Other drinks and meals"], ["Otras bebidas y comidas"]),
    bomSaber: l(
      ["O embarque é no Centro de Porto Seguro e precisa de reserva antecipada.", "Crianças até 7 anos são cortesia."],
      ["Boarding is in downtown Porto Seguro and requires advance booking.", "Kids up to 7 ride free."],
      ["El embarque es en el Centro de Porto Seguro y requiere reserva anticipada.", "Los niños de hasta 7 años no pagan."],
    ),
    levar: vazia,
    faixas: [
      adulto(130, 140, 30, 11),
      crianca(70, 20, 8, 10),
      {
        id: "crianca-ate-7",
        rotulo: t("Criança até 7 anos", "Child up to 7", "Niño de hasta 7 años"),
        detalhe: t("cortesia", "free", "cortesía"),
        preco: 0,
        sinal: 0,
      },
    ],
    unidadePreco: porAdulto,
    // 06 e 07 são miniaturas de baixa resolução (o original não baixou), ficam no fim.
    fotos: fotos("barco-pirata", 9, 0, { fim: [6, 7] }),
  },

  // 8. Quadriciclo, Rota da Aldeia
  {
    slug: "quadriciclo-rota-da-aldeia",
    nome: t("Quadriciclo na Rota da Aldeia", "ATV tour on the Rota da Aldeia", "Cuatriciclo por la Rota da Aldeia"),
    nomeCurto: t("Quadri Rota da Aldeia", "ATV Rota da Aldeia", "Cuatri Rota da Aldeia"),
    resumo: t(
      "Trilha de quadriciclo pelas Falésias Coloridas, pela aldeia e até o Mirante do Beijo, no Mutá.",
      "An ATV trail past the Falésias Coloridas cliffs and a village, up to the Mirante do Beijo in Mutá.",
      "Recorrido en cuatriciclo por las Falésias Coloridas, la aldea y el Mirante do Beijo, en Mutá.",
    ),
    descricao: l(
      [
        "São cerca de 40 min de transfer até o ponto de saída e, em média, 2h a 2h30 pilotando. No caminho, paradas nas Falésias Coloridas, na aldeia e no Mirante do Beijo, na Praia do Mutá.",
        "Cada quadriciclo leva 2 adultos. Dá para ir de manhã ou à tarde.",
      ],
      [
        "It's about 40 minutes by van to the starting point and, on average, 2 to 2.5 hours riding. Along the way you stop at the Falésias Coloridas cliffs, the village and the Mirante do Beijo lookout at Praia do Mutá.",
        "Each ATV carries 2 adults. You can go in the morning or the afternoon.",
      ],
      [
        "Son cerca de 40 min de traslado hasta el punto de salida y, en promedio, 2 h a 2h30 manejando. En el camino, paradas en las Falésias Coloridas, la aldea y el Mirante do Beijo, en Praia do Mutá.",
        "Cada cuatriciclo lleva 2 adultos. Podés ir a la mañana o a la tarde.",
      ],
    ),
    comQuem: ["casal", "amigos"],
    estilo: ["aventura"],
    ordem: 8,
    destaque: true,
    dias: SEG_SAB,
    periodo: "manha",
    turnos: quadriTurnos,
    horario: t(
      "Manhã a partir de 7h30 ou tarde a partir de 12h30, conforme o hotel",
      "Morning from 7:30 am or afternoon from 12:30 pm, depending on your hotel",
      "Mañana desde las 7:30 o tarde desde las 12:30, según el hotel",
    ),
    embarque: "hotel",
    embarqueTexto: embarqueHotel,
    duracao: t("2h a 2h30 de quadri", "2 to 2.5 hours riding", "2 h a 2h30 de cuatri"),
    percurso: t("40 min até o local", "40 min to the starting point", "40 min hasta el lugar"),
    permanencia: t("2h a 2h30 no quadriciclo", "2 to 2.5 hours on the ATV", "2 h a 2h30 en el cuatriciclo"),
    paradas: l(
      ["Falésias Coloridas", "Aldeia", "Mirante do Beijo, na Praia do Mutá"],
      ["Falésias Coloridas cliffs", "Village", "Mirante do Beijo lookout, at Praia do Mutá"],
      ["Falésias Coloridas", "Aldea", "Mirante do Beijo, en Praia do Mutá"],
    ),
    inclui: itens(transferHotel, t("Capacete", "Helmet", "Casco")),
    naoInclui: l(
      ["Aluguel de crocs (R$ 10 o par, pago no local)"],
      ["Crocs rental (R$ 10 per pair, paid on site)"],
      ["Alquiler de Crocs (R$ 10 el par, se paga en el lugar)"],
    ),
    bomSaber: itens(
      t("Para pilotar: a partir de 18 anos.", "To drive: ages 18 and up.", "Para manejar: desde los 18 años."),
      ...quadriBomSaberComum,
    ),
    levar: quadriLevar,
    faixas: quadriFaixas,
    unidadePreco: porQuadri,
    regras: { limite: { faixa: "crianca", porFaixa: "maquina", razao: 1 }, exigeUma: ["maquina"] },
    adicionais: [crocs],
    fotos: fotos("quadriciclo-rota-da-aldeia", 9, 3),
  },

  // 9. Quadriciclo, Rota do Açaí
  {
    slug: "quadriciclo-rota-do-acai",
    nome: t("Quadriciclo na Rota do Açaí", "ATV tour on the Rota do Açaí", "Cuatriciclo por la Rota do Açaí"),
    nomeCurto: t("Quadri Rota do Açaí", "ATV Rota do Açaí", "Cuatri Rota do Açaí"),
    resumo: t(
      "Quadriciclo pela fazenda: cupuaçu, mirante do lago, banho na roda d'água e degustação de açaí.",
      "An ATV ride through a farm: cupuaçu trees, a lake lookout, a dip by the water wheel and an açaí tasting.",
      "Cuatriciclo por una finca: cupuaçu, mirador del lago, baño en la rueda de agua y degustación de açaí.",
    ),
    descricao: l(
      [
        "São cerca de 40 min de transfer até o local e, em média, 2h a 2h30 pilotando. O caminho passa pela plantação de cupuaçu e pelo mirante do lago, tem parada para banho de água doce na roda d'água e termina com a degustação do açaí produzido na própria fazenda.",
        "Cada quadriciclo leva 2 adultos. Dá para ir de manhã ou à tarde.",
      ],
      [
        "It's about 40 minutes by van to the farm and, on average, 2 to 2.5 hours riding. The route passes a cupuaçu plantation and a lake lookout, stops for a freshwater dip by the water wheel and ends with a tasting of the açaí grown on the farm.",
        "Each ATV carries 2 adults. You can go in the morning or the afternoon.",
      ],
      [
        "Son cerca de 40 min de traslado hasta el lugar y, en promedio, 2 h a 2h30 manejando. El camino pasa por la plantación de cupuaçu y el mirador del lago, tiene una parada para bañarse en agua dulce en la rueda de agua y termina con la degustación del açaí producido en la finca.",
        "Cada cuatriciclo lleva 2 adultos. Podés ir a la mañana o a la tarde.",
      ],
    ),
    comQuem: ["casal", "amigos", "familia"],
    estilo: ["aventura"],
    ordem: 9,
    dias: SEG_SAB,
    periodo: "manha",
    turnos: quadriTurnos,
    horario: t(
      "Manhã a partir de 7h30 ou tarde a partir de 12h30, conforme o hotel",
      "Morning from 7:30 am or afternoon from 12:30 pm, depending on your hotel",
      "Mañana desde las 7:30 o tarde desde las 12:30, según el hotel",
    ),
    embarque: "hotel",
    embarqueTexto: embarqueHotel,
    duracao: t("2h a 2h30 de quadri", "2 to 2.5 hours riding", "2 h a 2h30 de cuatri"),
    percurso: t("40 min até o local", "40 min to the farm", "40 min hasta el lugar"),
    permanencia: t("2h a 2h30 no quadriciclo", "2 to 2.5 hours on the ATV", "2 h a 2h30 en el cuatriciclo"),
    paradas: l(
      ["Plantação de cupuaçu", "Mirante do lago", "Roda d'água, para banho de água doce", "Degustação do açaí da fazenda"],
      ["Cupuaçu plantation", "Lake lookout", "Water wheel, for a freshwater dip", "Tasting of the farm's açaí"],
      ["Plantación de cupuaçu", "Mirador del lago", "Rueda de agua, para bañarse en agua dulce", "Degustación del açaí de la finca"],
    ),
    inclui: itens(transferHotel, t("Capacete", "Helmet", "Casco"), t("Degustação de açaí", "Açaí tasting", "Degustación de açaí")),
    naoInclui: l(
      ["Aluguel de crocs (R$ 10 o par, pago no local)"],
      ["Crocs rental (R$ 10 per pair, paid on site)"],
      ["Alquiler de Crocs (R$ 10 el par, se paga en el lugar)"],
    ),
    bomSaber: itens(
      t(
        "Para pilotar: a partir de 16 anos, com autorização por escrito e um responsável presente.",
        "To drive: ages 16 and up, with written permission and a parent or guardian present.",
        "Para manejar: desde los 16 años, con autorización por escrito y un responsable presente.",
      ),
      ...quadriBomSaberComum,
    ),
    levar: quadriLevar,
    faixas: quadriFaixas,
    unidadePreco: porQuadri,
    regras: { limite: { faixa: "crianca", porFaixa: "maquina", razao: 1 }, exigeUma: ["maquina"] },
    adicionais: [crocs],
    fotos: fotos("quadriciclo-rota-do-acai", 9, 4),
  },

  // 10. Jet ski
  {
    slug: "jet-ski",
    nome: t("Jet ski guiado na Praia do Mundaí", "Guided jet ski ride at Praia do Mundaí", "Jet ski guiado en Praia do Mundaí"),
    nomeCurto: t("Jet ski", "Jet ski", "Jet ski"),
    resumo: t(
      "Passeio guiado de jet ski de 15 ou 30 min, sozinho ou em dupla na mesma máquina.",
      "A guided jet ski ride of 15 or 30 minutes, solo or two people on one machine.",
      "Paseo guiado en jet ski de 15 o 30 min, solo o de a dos en la misma moto.",
    ),
    descricao: l(
      [
        "O passeio sai da Praia do Mundaí, todos os dias, entre 9h e 16h30. Você escolhe 15 ou 30 min, pilotando sozinho ou em dupla na mesma máquina.",
        "O horário precisa ser reservado antes, e a gente combina pelo WhatsApp. Os valores daqui são os com desconto de quem agenda direto com a gente.",
      ],
      [
        "The ride leaves from Praia do Mundaí every day between 9 am and 4:30 pm. Choose 15 or 30 minutes, riding solo or two people on the same machine.",
        "You need to book a time slot in advance, and we set it up on WhatsApp. These are our discounted prices for booking directly with us.",
      ],
      [
        "El paseo sale de Praia do Mundaí todos los días, entre las 9 y las 16:30. Elegís 15 o 30 min, manejando solo o de a dos en la misma moto.",
        "El horario se reserva con anticipación y lo coordinamos por WhatsApp. Estos son los precios con descuento por reservar directo con nosotras.",
      ],
    ),
    comQuem: ["casal", "amigos", "solo"],
    estilo: ["aventura", "mar"],
    ordem: 10,
    dias: TODOS,
    periodo: "curto",
    horario: t(
      "Entre 9h e 16h30, com horário reservado",
      "Between 9 am and 4:30 pm, by reservation",
      "Entre las 9 y las 16:30, con horario reservado",
    ),
    horarioAConfirmar: true,
    embarque: "local",
    embarqueTexto: t("Na Praia do Mundaí", "At Praia do Mundaí", "En Praia do Mundaí"),
    duracao: t("15 ou 30 min", "15 or 30 min", "15 o 30 min"),
    paradas: l(["Saída da Praia do Mundaí"], ["Departs from Praia do Mundaí"], ["Salida desde Praia do Mundaí"]),
    inclui: l(["Passeio guiado"], ["Guided ride"], ["Paseo guiado"]),
    naoInclui: vazia,
    bomSaber: l(
      ["Não recomendado para gestantes.", "É preciso reservar o horário antes.", "O ponto de saída é a Praia do Mundaí."],
      ["Not recommended for pregnant women.", "You need to book your time slot in advance.", "The ride starts at Praia do Mundaí."],
      ["No recomendado para embarazadas.", "Hay que reservar el horario con anticipación.", "El punto de salida es Praia do Mundaí."],
    ),
    levar: vazia,
    faixas: [
      {
        id: "individual15",
        rotulo: t("Individual, 15 min", "Solo, 15 min", "Individual, 15 min"),
        detalhe: t("1 pessoa", "1 person", "1 persona"),
        preco: 219,
        sinal: null,
        pessoas: 1,
        padrao: 1,
      },
      {
        id: "duplo15",
        rotulo: t("Duplo, 15 min", "Double, 15 min", "Doble, 15 min"),
        detalhe: t("2 pessoas na mesma máquina", "2 people on one machine", "2 personas en la misma moto"),
        preco: 369,
        sinal: null,
        pessoas: 2,
      },
      {
        id: "individual30",
        rotulo: t("Individual, 30 min", "Solo, 30 min", "Individual, 30 min"),
        detalhe: t("1 pessoa", "1 person", "1 persona"),
        preco: 319,
        sinal: null,
        pessoas: 1,
      },
      {
        id: "duplo30",
        rotulo: t("Duplo, 30 min", "Double, 30 min", "Doble, 30 min"),
        detalhe: t("2 pessoas na mesma máquina", "2 people on one machine", "2 personas en la misma moto"),
        preco: 569,
        sinal: null,
        pessoas: 2,
      },
    ],
    unidadePreco: t("por jet ski", "per jet ski", "por jet ski"),
    regras: { exigeUma: ["individual15", "duplo15", "individual30", "duplo30"] },
    fotos: fotos("jet-ski", 4, 3),
  },

  // 11. Arraial By Night
  {
    slug: "arraial-by-night",
    nome: t("Arraial d'Ajuda By Night", "Arraial d'Ajuda By Night", "Arraial d'Ajuda By Night"),
    nomeCurto: t("Arraial By Night", "Arraial By Night", "Arraial By Night"),
    resumo: t(
      "A noite de Arraial: praça, Rua do Mucugê, Broadway, música e boa comida.",
      "Arraial at night: the main square, Rua do Mucugê, the Broadway, music and great food.",
      "Arraial de noche: la plaza, la Rua do Mucugê, la Broadway, música y buena comida.",
    ),
    descricao: l(
      [
        "À noite, Arraial é muito divertida. Luzes, cores e música deixam tudo ainda mais encantador, e a gastronomia é incrível.",
        "Você passeia e tira muitas fotos no vai e vem da Broadway, da Rua do Mucugê, do shopping, das galerias, do Beco das Cores e do famoso Music Bar La Morocha. A saída é a partir de 18h50 e a volta, entre 23h e 0h.",
      ],
      [
        "Arraial is a lot of fun at night. Lights, colors and music make everything even more charming, and the food is amazing.",
        "You'll stroll and take lots of photos along the Broadway, Rua do Mucugê, the shopping arcade, the galleries, Beco das Cores and the famous Music Bar La Morocha. Pickup starts at 6:50 pm and you're back between 11 pm and midnight.",
      ],
      [
        "De noche, Arraial es muy divertida. Luces, colores y música hacen todo todavía más encantador, y la gastronomía es increíble.",
        "Paseás y sacás muchas fotos en el ir y venir de la Broadway, la Rua do Mucugê, el shopping, las galerías, el Beco das Cores y el famoso Music Bar La Morocha. La salida es desde las 18:50 y la vuelta, entre las 23 y las 0 h.",
      ],
    ),
    comQuem: ["casal", "amigos", "solo"],
    estilo: ["noite"],
    ordem: 11,
    destaque: true,
    dias: [4, 5, 6],
    periodo: "noite",
    horario: t("A partir de 18h50, conforme o hotel", "From 6:50 pm, depending on your hotel", "Desde las 18:50, según el hotel"),
    embarque: "hotel",
    embarqueTexto: embarqueHotel,
    duracao: t("Noite, volta entre 23h e 0h", "Evening, back between 11 pm and midnight", "Noche, vuelta entre las 23 y las 0 h"),
    percurso: t("1h de percurso", "1 hour each way", "1 h de recorrido"),
    permanencia: t("Volta entre 23h e 0h", "Back between 11 pm and midnight", "Vuelta entre las 23 y las 0 h"),
    paradas: l(
      ["Praça de Arraial", "Rua do Mucugê", "Broadway"],
      ["Arraial's main square", "Rua do Mucugê", "Broadway"],
      ["Plaza de Arraial", "Rua do Mucugê", "Broadway"],
    ),
    inclui: itens(transferHotel),
    naoInclui: itens(refeicoes),
    bomSaber: itens(horarioConfirmado),
    levar: vazia,
    faixas: [adulto(90, 110, 25, 9), crianca(55, 5, 2, 8), bebe],
    unidadePreco: porAdulto,
    // 02 é duplicata da 00, fica de fora.
    fotos: fotos("arraial-by-night", 7, 0, { excluir: [2] }),
  },

  // 12. Mergulho com cilindro
  {
    slug: "mergulho-com-cilindro",
    nome: t("Mergulho com cilindro", "Scuba diving", "Buceo con tanque"),
    nomeCurto: t("Mergulho com cilindro", "Scuba diving", "Buceo con tanque"),
    resumo: t(
      "Mergulho com todo o equipamento incluso, a cerca de 1h de barco do Centro.",
      "A scuba dive with all equipment included, about 1 hour by boat from downtown.",
      "Buceo con todo el equipo incluido, a cerca de 1 h en barco desde el Centro.",
    ),
    descricao: l(
      [
        "O embarque é às 8h20, no nosso ponto de saída no Centro de Porto Seguro, e o barco leva cerca de 1h até o local do mergulho. Todo o equipamento está incluso.",
        "Quem quiser ir junto sem mergulhar paga o valor de acompanhante.",
      ],
      [
        "Boarding is at 8:20 am at our departure point in downtown Porto Seguro, and the boat takes about 1 hour to reach the dive site. All equipment is included.",
        "Anyone who wants to come along without diving pays the companion price.",
      ],
      [
        "El embarque es a las 8:20, en nuestro punto de salida en el Centro de Porto Seguro, y el barco tarda cerca de 1 h hasta el lugar del buceo. Todo el equipo está incluido.",
        "Quien quiera ir sin bucear paga el valor de acompañante.",
      ],
    ),
    comQuem: ["casal", "amigos", "solo"],
    estilo: ["aventura", "mar"],
    ordem: 12,
    dias: TODOS,
    periodo: "meio",
    horario: t("Embarque às 8h20", "Boarding at 8:20 am", "Embarque a las 8:20"),
    embarque: "centro",
    embarqueTexto: t(
      "Saída no Centro de Porto Seguro, sem transfer",
      "Departs from downtown Porto Seguro, no hotel pickup",
      "Salida desde el Centro de Porto Seguro, sin traslado",
    ),
    duracao: meioPeriodo,
    percurso: t("1h de barco", "1 hour by boat", "1 h en barco"),
    paradas: l(
      ["Saída do Centro de Porto Seguro", "Ponto de mergulho, a cerca de 1h de barco"],
      ["Departure from downtown Porto Seguro", "Dive site, about 1 hour by boat"],
      ["Salida desde el Centro de Porto Seguro", "Punto de buceo, a cerca de 1 h en barco"],
    ),
    inclui: l(["Todo o equipamento de mergulho"], ["All diving equipment"], ["Todo el equipo de buceo"]),
    naoInclui: l(["Transfer do hotel"], ["Hotel pickup"], ["Traslado desde el hotel"]),
    bomSaber: l(
      [
        "Não podem fazer o passeio: crianças menores de 2 anos e gestantes.",
        "Não é recomendado mergulhar no mesmo dia do seu voo, por questões de saúde.",
        "Você vai por conta própria até o ponto de saída, no Centro.",
      ],
      [
        "Not allowed: children under 2 and pregnant women.",
        "Diving on the same day as your flight is not recommended, for health reasons.",
        "You get to the departure point downtown on your own.",
      ],
      [
        "No pueden hacer el paseo: niños menores de 2 años y embarazadas.",
        "No se recomienda bucear el mismo día de tu vuelo, por cuestiones de salud.",
        "Vas por tu cuenta hasta el punto de salida, en el Centro.",
      ],
    ),
    levar: vazia,
    faixas: [
      {
        id: "mergulhador",
        rotulo: t("Mergulhador", "Diver", "Buceador"),
        detalhe: t("com todo o equipamento", "all equipment included", "con todo el equipo"),
        preco: 190,
        precoDe: 225,
        sinal: 30,
        padrao: 1,
      },
      {
        id: "acompanhante",
        rotulo: t("Acompanhante", "Companion", "Acompañante"),
        detalhe: t("vai no barco, sem mergulhar", "comes on the boat, no diving", "va en el barco, sin bucear"),
        preco: 90,
        precoDe: 140,
        sinal: 30,
      },
    ],
    unidadePreco: t("por mergulhador", "per diver", "por buceador"),
    regras: { exigeUma: ["mergulhador"] },
    fotos: fotos("mergulho-com-cilindro", 7, 3),
  },

  // 13. Coroa Alta
  {
    slug: "coroa-alta",
    nome: t("Coroa Alta e Ilha do Sol", "Coroa Alta and Ilha do Sol", "Coroa Alta y Ilha do Sol"),
    nomeCurto: t("Coroa Alta", "Coroa Alta", "Coroa Alta"),
    resumo: t(
      "Barco até os corais de Coroa Alta, pelos manguezais do Rio João de Tiba, e banho de lama na Ilha do Sol.",
      "A boat trip to the Coroa Alta reef, through the João de Tiba river mangroves, and a mud bath on Ilha do Sol.",
      "Barco hasta los corales de Coroa Alta, por los manglares del río João de Tiba, y baño de barro en Ilha do Sol.",
    ),
    descricao: l(
      [
        "Esse passeio tem um pouco de tudo: banho de lama, de mar e de rio, música, dança, cenários lindos e degustação de cocadas.",
        "A gente vai de van até Santa Cruz Cabrália e de lá embarca para Coroa Alta, uma formação de corais em alto-mar. Depois, navegando entre os manguezais do Rio João de Tiba, a parada é na Ilha de Santo André para o almoço, que é opcional, num restaurante self-service com culinária regional.",
        "Mais 20 min de barco e chegamos à Ilha do Sol, a ilha dos doces, com o famoso banho de lama. A taxa do banho de lama é de R$ 10, paga na hora, e lá tem ducha de água fria.",
      ],
      [
        "This trip has a bit of everything: a mud bath, sea and river swims, music, dancing, beautiful scenery and a cocada (coconut candy) tasting.",
        "We go by van to Santa Cruz Cabrália and board a boat to Coroa Alta, a coral formation out at sea. Then, sailing through the mangroves of the João de Tiba river, we stop at Ilha de Santo André for an optional lunch at a self-service restaurant with regional food.",
        "Another 20 minutes by boat takes us to Ilha do Sol, the island of sweets, home of the famous mud bath. The mud bath fee is R$ 10, paid on the spot, and there are cold showers there.",
      ],
      [
        "Este paseo tiene un poco de todo: baño de barro, de mar y de río, música, baile, paisajes hermosos y degustación de cocadas.",
        "Vamos en van hasta Santa Cruz Cabrália y de allí embarcamos hacia Coroa Alta, una formación de corales en alta mar. Después, navegando entre los manglares del río João de Tiba, paramos en la Ilha de Santo André para almorzar, de forma opcional, en un restaurante self-service con comida regional.",
        "Otros 20 min en barco y llegamos a la Ilha do Sol, la isla de los dulces, con el famoso baño de barro. La tasa del baño de barro es de R$ 10, se paga en el momento, y allí hay duchas de agua fría.",
      ],
    ),
    comQuem: ["familia", "criancas", "amigos", "casal"],
    estilo: ["mar", "praia"],
    ordem: 13,
    dias: SEG_SAB,
    periodo: "dia",
    horario: t("A partir de 7h50, conforme o hotel", "From 7:50 am, depending on your hotel", "Desde las 7:50, según el hotel"),
    embarque: "hotel",
    embarqueTexto: embarqueHotel,
    duracao: diaInteiro,
    percurso: t("1h de estrada até Cabrália", "1 hour by road to Cabrália", "1 h de ruta hasta Cabrália"),
    paradas: l(
      ["Coroa Alta", "Manguezais do Rio João de Tiba", "Ilha de Santo André (almoço opcional)", "Ilha do Sol (banho de lama)"],
      ["Coroa Alta", "João de Tiba river mangroves", "Ilha de Santo André (optional lunch)", "Ilha do Sol (mud bath)"],
      ["Coroa Alta", "Manglares del río João de Tiba", "Ilha de Santo André (almuerzo opcional)", "Ilha do Sol (baño de barro)"],
    ),
    inclui: itens(transferHotel, guia, t("Passeio de barco", "Boat trip", "Paseo en barco")),
    naoInclui: l(
      ["Almoço em Santo André", "Taxa do banho de lama (R$ 10, paga na hora)", "Bebidas"],
      ["Lunch at Santo André", "Mud bath fee (R$ 10, paid on the spot)", "Drinks"],
      ["Almuerzo en Santo André", "Tasa del baño de barro (R$ 10, se paga en el momento)", "Bebidas"],
    ),
    bomSaber: itens(horarioConfirmado),
    levar: vazia,
    faixas: [adulto(125, 180, 25, 9), crianca(80, 10, 2, 8), bebe],
    unidadePreco: porAdulto,
    adicionais: [
      {
        id: "banho-de-lama",
        nome: t("Banho de lama na Ilha do Sol", "Mud bath on Ilha do Sol", "Baño de barro en Ilha do Sol"),
        descricao: t(
          "Taxa paga na hora, no local. Tem ducha de água fria para tirar a lama.",
          "Fee paid on the spot. There are cold showers to rinse off the mud.",
          "Tasa que se paga en el momento, en el lugar. Hay duchas de agua fría para sacarse el barro.",
        ),
        cobranca: "local",
        modo: "pessoas",
        preco: 10,
        unidade: t("por pessoa", "per person", "por persona"),
        padrao: false,
      },
      {
        id: "almoco",
        nome: t("Almoço em Santo André", "Lunch at Santo André", "Almuerzo en Santo André"),
        descricao: t(
          "Restaurante self-service com culinária regional, pago no local.",
          "Self-service restaurant with regional food, paid on site.",
          "Restaurante self-service con comida regional, se paga en el lugar.",
        ),
        cobranca: "local",
        modo: "interesse",
      },
    ],
    // 00 é miniatura de baixa resolução, fica no fim.
    fotos: fotos("coroa-alta", 8, 1, { fim: [0] }),
  },

  // 14. Reserva da Jaqueira
  {
    slug: "reserva-da-jaqueira",
    nome: t("Reserva Indígena Pataxó da Jaqueira", "Pataxó da Jaqueira Indigenous Reserve", "Reserva Indígena Pataxó da Jaqueira"),
    nomeCurto: t("Reserva da Jaqueira", "Jaqueira Reserve", "Reserva da Jaqueira"),
    resumo: t(
      "Vivência na aldeia Pataxó: trilha na Mata Atlântica, histórias, pintura facial, artesanato e comida típica.",
      "Time with the Pataxó people: an Atlantic Forest trail, stories, face painting, crafts and traditional food.",
      "Una vivencia con el pueblo Pataxó: sendero en la Mata Atlántica, historias, pintura facial, artesanías y comida típica.",
    ),
    descricao: l(
      [
        "É um dos passeios mais marcantes da região. Os Pataxó recebem os visitantes para uma experiência autêntica: numa trilha ecológica pela Mata Atlântica, você ouve sobre a cultura indígena, as práticas tradicionais, o modo de vida atual, as histórias, as lendas e as curiosidades.",
        "Dá para fazer pintura facial, visitar o kijeme do Pajé, a loja de artesanato e o museu indígena, praticar arco e flecha e conhecer a escola. Tem dança e um prato típico, o peixe assado na folha de patioba, com as lendas que passam de geração para geração.",
        "O turismo na reserva busca uma experiência educativa, consciente e sustentável, que valoriza o conhecimento ancestral e ajuda a preservar as tradições indígenas e a natureza.",
      ],
      [
        "It's one of the most memorable trips in the region. The Pataxó welcome visitors for an authentic experience: on an ecological trail through the Atlantic Forest, you hear about indigenous culture, traditional practices, today's way of life, stories, legends and curiosities.",
        "You can get your face painted, visit the Pajé's kijeme (the shaman's hut), the craft shop and the indigenous museum, try archery and see the school. There's dancing and a traditional dish, fish roasted in patioba leaves, along with legends passed down through generations.",
        "Tourism at the reserve aims to be educational, mindful and sustainable, valuing ancestral knowledge and helping preserve indigenous traditions and nature.",
      ],
      [
        "Es uno de los paseos más especiales de la región. Los Pataxó reciben a los visitantes con una experiencia auténtica: en un sendero ecológico por la Mata Atlántica, escuchás sobre la cultura indígena, sus prácticas tradicionales, su forma de vida actual, historias, leyendas y curiosidades.",
        "Podés hacerte pintura facial, visitar el kijeme del Pajé (la casa del chamán), la tienda de artesanías y el museo indígena, practicar arco y flecha y conocer la escuela. Hay danzas y un plato típico, el pescado asado en hoja de patioba, con leyendas que pasan de generación en generación.",
        "El turismo en la reserva busca una experiencia educativa, consciente y sustentable, que valora el conocimiento ancestral y ayuda a preservar las tradiciones indígenas y la naturaleza.",
      ],
    ),
    comQuem: ["familia", "criancas", "casal", "solo"],
    estilo: ["cultura"],
    ordem: 14,
    dias: TODOS,
    observacaoDias: t("Mínimo de 2 pessoas", "Minimum of 2 people", "Mínimo de 2 personas"),
    periodo: "meio",
    horario: t("A partir de 8h, conforme o hotel", "From 8:00 am, depending on your hotel", "Desde las 8:00, según el hotel"),
    embarque: "hotel",
    embarqueTexto: embarqueHotel,
    duracao: meioPeriodo,
    percurso: t("40 min de estrada", "40 min by road", "40 min de ruta"),
    permanencia: t("Cerca de 3h na reserva", "About 3 hours at the reserve", "Cerca de 3 h en la reserva"),
    paradas: l(
      [
        "Trilha de recepção pela Mata Atlântica",
        "Palestra com a história contada pelo povo Pataxó",
        "Museu e escola indígena",
        "Pintura facial e artesanato",
        "Gastronomia típica",
      ],
      [
        "Welcome trail through the Atlantic Forest",
        "Talk on their history, told by the Pataxó people",
        "Indigenous museum and school",
        "Face painting and crafts",
        "Traditional food",
      ],
      [
        "Sendero de recepción por la Mata Atlántica",
        "Charla con la historia contada por el pueblo Pataxó",
        "Museo y escuela indígena",
        "Pintura facial y artesanías",
        "Gastronomía típica",
      ],
    ),
    inclui: itens(transferHotel),
    naoInclui: l(
      ["Almoço no restaurante da reserva (pago à parte)"],
      ["Lunch at the reserve's restaurant (paid separately)"],
      ["Almuerzo en el restaurante de la reserva (se paga aparte)"],
    ),
    bomSaber: l(
      ["Sai com no mínimo 2 pessoas.", "O horário exato de saída depende do hotel. A gente confirma pelo WhatsApp."],
      ["Runs with a minimum of 2 people.", "The exact pickup time depends on your hotel. We confirm it on WhatsApp."],
      ["Sale con un mínimo de 2 personas.", "El horario exacto de salida depende del hotel. Lo confirmamos por WhatsApp."],
    ),
    levar: vazia,
    faixas: [
      adulto(155, 185, 30, 8),
      crianca(85, 15, 5, 7),
      {
        id: "crianca-ate-4",
        rotulo: t("Criança até 4 anos", "Child up to 4", "Niño de hasta 4 años"),
        detalhe: t("não paga", "free", "no paga"),
        preco: 0,
        sinal: 0,
      },
    ],
    unidadePreco: porAdulto,
    regras: { minPessoas: 2 },
    adicionais: [
      {
        id: "almoco",
        nome: t("Almoço no restaurante da reserva", "Lunch at the reserve's restaurant", "Almuerzo en el restaurante de la reserva"),
        descricao: t(
          "Restaurante do próprio local, pago à parte.",
          "The reserve's own restaurant, paid separately.",
          "El restaurante del lugar, se paga aparte.",
        ),
        cobranca: "local",
        modo: "interesse",
      },
    ],
    fotos: fotos("reserva-da-jaqueira", 10, 9),
  },
];
