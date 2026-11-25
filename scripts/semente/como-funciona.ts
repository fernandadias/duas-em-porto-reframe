import type { PassoComoFunciona } from "../../src/content/tipos";

// "Como funcionam os passeios?" da home. Fonte: a imagem da seção de mesmo nome em
// duasemporto.com.br/home-2/ (como-funcionam-os-passeios-em-porto-seguro.png), passada
// para texto. Mudou só o que dependia da imagem: "abaixo" virou "aqui no site" e
// "em cada passeio", porque a ordem da página é outra.

export const comoFunciona: PassoComoFunciona[] = [
  {
    id: "catalogo",
    icone: "livro",
    titulo: { pt: "Catálogo", en: "Catalog", es: "Catálogo" },
    resumo: { pt: "Conheça as opções", en: "See the options", es: "Conocé las opciones" },
    itens: {
      pt: ["Todas as opções de passeios estão aqui no site, e deixamos destacados os mais procurados."],
      en: ["All our tours are right here on the site, with the most popular ones highlighted."],
      es: ["Todas las opciones de paseos están acá en el sitio, con los más buscados destacados."],
    },
  },
  {
    id: "contato",
    icone: "whatsapp",
    titulo: { pt: "Contato", en: "Contact", es: "Contacto" },
    resumo: { pt: "Realize sua reserva conosco via WhatsApp", en: "Book with us on WhatsApp", es: "Hacé tu reserva con nosotras por WhatsApp" },
    numerado: true,
    itens: {
      pt: ["Informe a data de chegada e o número de pessoas", "Escolha quais passeios irá realizar", "Receba o orçamento", "Envie seus dados e efetive o sinal via Pix"],
      en: ["Tell us your arrival date and how many people", "Choose the tours you want to do", "Get your quote", "Send your details and pay the deposit by Pix"],
      es: ["Contanos la fecha de llegada y cuántas personas son", "Elegí los paseos que vas a hacer", "Recibí el presupuesto", "Mandá tus datos y pagá la seña por Pix"],
    },
  },
  {
    id: "embarques",
    icone: "van",
    titulo: { pt: "Embarques", en: "Pickup", es: "Embarques" },
    resumo: {
      pt: "Buscamos você no hotel e deixamos novamente ao final do passeio",
      en: "We pick you up at your hotel and drop you back at the end of the tour",
      es: "Te buscamos en el hotel y te dejamos de nuevo al final del paseo",
    },
    numerado: true,
    itens: {
      pt: [
        "O guia de turismo credenciado vai buscar você na recepção do hotel, geralmente entre 7h30 e 8h30 (a depender do passeio escolhido)",
        "Atendemos aos hotéis em Porto e em Coroa Vermelha",
      ],
      en: [
        "Your licensed tour guide picks you up at the hotel lobby, usually between 7:30 and 8:30 am (depending on the tour)",
        "We serve hotels in Porto Seguro and Coroa Vermelha",
      ],
      es: [
        "El guía de turismo habilitado te busca en la recepción del hotel, en general entre las 7:30 y las 8:30 (según el paseo)",
        "Atendemos hoteles en Porto Seguro y en Coroa Vermelha",
      ],
    },
  },
  {
    id: "pagamento",
    icone: "pagamento",
    titulo: { pt: "Pagamento", en: "Payment", es: "Pago" },
    resumo: {
      pt: "O restante do valor é pago com o guia, pessoalmente",
      en: "You pay the balance to the guide, in person",
      es: "El resto se le paga al guía, en persona",
    },
    itens: {
      pt: ["Aceitamos pagamento em Pix, dinheiro ou cartões, parcelando em até 6x.", "Consulte as condições no WhatsApp."],
      en: ["We take Pix, cash or cards, in up to 6 installments.", "Ask us about the terms on WhatsApp."],
      es: ["Aceptamos Pix, efectivo o tarjetas, en hasta 6 cuotas.", "Consultá las condiciones por WhatsApp."],
    },
  },
  {
    id: "destino",
    icone: "placa",
    titulo: { pt: "Destino", en: "Destination", es: "Destino" },
    resumo: { pt: "Aproveite Porto Seguro e suas belezas!", en: "Enjoy Porto Seguro and all its beauty!", es: "¡Disfrutá Porto Seguro y sus bellezas!" },
    itens: {
      pt: ["No geral, são 4h de praia, mais paradas com parte histórica.", "Em cada passeio, veja os detalhes do destino e as paradas."],
      en: ["Most tours mean about 4 hours at the beach, plus stops at historic spots.", "Each tour page shows the destination and its stops."],
      es: ["En general son 4 h de playa, más paradas con parte histórica.", "En cada paseo, mirá los detalles del destino y sus paradas."],
    },
  },
];
