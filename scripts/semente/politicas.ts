import type { SecaoPolitica, Texto } from "../../src/content/tipos";

// Políticas do site atual, na ordem em que fazem sentido para quem está reservando.

const t = (pt: string, en: string, es: string): Texto => ({ pt, en, es });

export const politicas: SecaoPolitica[] = [
  {
    id: "reserva",
    titulo: t("Como funciona a reserva", "How booking works", "Cómo funciona la reserva"),
    itens: {
      pt: [
        "A vaga é garantida com um sinal, pago antecipadamente via Pix ou transferência.",
        "O restante do valor é pago no início do dia do passeio, direto com o guia.",
      ],
      en: [
        "Your spot is secured with a deposit, paid in advance by Pix or bank transfer.",
        "The rest is paid at the start of the tour day, directly to the guide.",
      ],
      es: [
        "El lugar se garantiza con una seña, pagada por adelantado por Pix o transferencia.",
        "El resto se paga al comienzo del día del paseo, directamente al guía.",
      ],
    },
  },
  {
    id: "pagamento",
    titulo: t("Formas de pagamento", "Payment options", "Formas de pago"),
    itens: {
      pt: [
        "Pix",
        "Dinheiro",
        "Débito, sem acréscimo",
        "Cartão de crédito, com taxa de R$ 5 por cartão passado",
        "Parcelamento em até 6x, com acréscimo de 10% (taxa da máquina)",
        "No quadriciclo, o parcelamento é em até 3x, com o acréscimo da máquina",
        "O sinal da reserva é pago apenas via Pix",
      ],
      en: [
        "Pix",
        "Cash",
        "Debit card, no surcharge",
        "Credit card, with a R$ 5 fee per card",
        "Up to 6 installments, with a 10% surcharge (card machine fee)",
        "For ATV tours, up to 3 installments, with the card machine surcharge",
        "The booking deposit can only be paid by Pix",
      ],
      es: [
        "Pix",
        "Efectivo",
        "Débito, sin recargo",
        "Tarjeta de crédito, con una tasa de R$ 5 por tarjeta",
        "Hasta 6 cuotas, con un recargo del 10% (tasa de la máquina)",
        "En el cuatriciclo, hasta 3 cuotas, con el recargo de la máquina",
        "La seña de la reserva se paga solo por Pix",
      ],
    },
  },
  {
    id: "passeios",
    titulo: t("Sobre os passeios", "About the tours", "Sobre los paseos"),
    itens: {
      pt: [
        "Os valores não incluem refeições, bebidas, ingressos de atrações turísticas nem qualquer item que não esteja citado como incluso. Vale conferir os detalhes de cada passeio.",
        "Os passeios incluem transporte de ida e volta com guia de turismo treinado no roteiro e credenciado no Ministério do Turismo. Por lei, o grupo pode ir em até 2 vans.",
        "Os passeios são feitos em veículos compartilhados (serviço regular). O tipo de veículo (van, micro-ônibus etc.) depende do número de passageiros e da disponibilidade, sempre regulamentado e em boas condições.",
        "Para os passeios, é preciso ter dias inteiros livres, fora os dias de chegada e de volta.",
        "Cada passageiro cuida dos próprios pertences durante o passeio. Não nos responsabilizamos por itens perdidos ou esquecidos nos veículos ou nas paradas.",
        "Não buscamos em hotéis de Arraial d'Ajuda e de Santa Cruz Cabrália. Nesses casos, combinamos um ponto de encontro.",
        "Os passeios podem ser feitos com um dos nossos parceiros: Costa Bahia, Brasil Quadri, Porto Adventure, Porto Quadri, Porto Dive, Luanda ou Cia do Mar.",
      ],
      en: [
        "Prices don't include meals, drinks, tickets to attractions or anything not listed as included. Check the details of each tour.",
        "Tours include round-trip transportation with a tour guide trained on the route and licensed by Brazil's Ministry of Tourism. By law, a group may travel in up to 2 vans.",
        "Tours use shared vehicles (regular service). The vehicle type (van, minibus, etc.) depends on the number of passengers and availability, always licensed and in good condition.",
        "You need full free days for the tours, not counting your arrival and departure days.",
        "Each passenger looks after their own belongings during the tour. We're not responsible for items lost or left in vehicles or at stops.",
        "We don't pick up at hotels in Arraial d'Ajuda or Santa Cruz Cabrália. In those cases we arrange a meeting point.",
        "Tours may be run with one of our partners: Costa Bahia, Brasil Quadri, Porto Adventure, Porto Quadri, Porto Dive, Luanda or Cia do Mar.",
      ],
      es: [
        "Los precios no incluyen comidas, bebidas, entradas a atracciones ni nada que no figure como incluido. Conviene revisar los detalles de cada paseo.",
        "Los paseos incluyen transporte de ida y vuelta con guía de turismo capacitado en el recorrido y acreditado por el Ministerio de Turismo de Brasil. Por ley, el grupo puede ir en hasta 2 vans.",
        "Los paseos se hacen en vehículos compartidos (servicio regular). El tipo de vehículo (van, minibús, etc.) depende de la cantidad de pasajeros y de la disponibilidad, siempre habilitado y en buen estado.",
        "Para los paseos hacen falta días completos libres, sin contar los días de llegada y de regreso.",
        "Cada pasajero cuida sus pertenencias durante el paseo. No nos responsabilizamos por objetos perdidos u olvidados en los vehículos o en las paradas.",
        "No buscamos en hoteles de Arraial d'Ajuda ni de Santa Cruz Cabrália. En esos casos, acordamos un punto de encuentro.",
        "Los paseos pueden hacerse con alguno de nuestros socios: Costa Bahia, Brasil Quadri, Porto Adventure, Porto Quadri, Porto Dive, Luanda o Cia do Mar.",
      ],
    },
  },
  {
    id: "cancelamento",
    titulo: t("Cancelamento", "Cancellation", "Cancelación"),
    itens: {
      pt: [
        "Com mais de 36h de antecedência do horário de embarque, avisando pelo WhatsApp: reembolso de 100% do valor pago.",
        "Entre 36h e 24h de antecedência: reembolso de 50% do valor pago.",
        "Com menos de 24h de antecedência: sem reembolso.",
        "Por motivo de saúde, com atestado médico válido: reembolso de 100%, em qualquer prazo.",
        "Compras no cartão: o reembolso desconta a taxa administrativa da operadora, qualquer que seja o motivo. O valor da taxa é informado na hora do pedido.",
        "Para pedir o reembolso, mande pelo WhatsApp: nome completo, comprovante de pagamento, dados bancários para a devolução e o motivo do cancelamento. O reembolso acontece em até 48h depois do pedido.",
        "Por motivo de força maior (clima, problema técnico em ponto turístico, local de visitação fechado), parte do roteiro pode ser cancelada. Com o serviço já em curso, a partir do embarque, não há reembolso do transporte, mesmo que parte do passeio seja afetada.",
      ],
      en: [
        "More than 36 hours before boarding, notifying us on WhatsApp: 100% refund of the amount paid.",
        "Between 36 and 24 hours before: 50% refund of the amount paid.",
        "Less than 24 hours before: no refund.",
        "For health reasons, with a valid medical certificate: 100% refund, at any time.",
        "Card payments: refunds deduct the card company's administrative fee, whatever the reason. The fee amount is shared when you request it.",
        "To request a refund, send us on WhatsApp: full name, proof of payment, bank details for the refund and the reason for cancelling. Refunds are made within 48 hours of the request.",
        "Due to force majeure (weather, technical issues at an attraction, a closed site), part of the itinerary may be cancelled. Once the service has started, from boarding onward, transportation is not refunded, even if part of the tour is affected.",
      ],
      es: [
        "Con más de 36 h de anticipación al horario de embarque, avisando por WhatsApp: reintegro del 100% de lo pagado.",
        "Entre 36 h y 24 h de anticipación: reintegro del 50% de lo pagado.",
        "Con menos de 24 h de anticipación: sin reintegro.",
        "Por motivos de salud, con certificado médico válido: reintegro del 100%, en cualquier plazo.",
        "Compras con tarjeta: el reintegro descuenta la tasa administrativa de la operadora, sea cual sea el motivo. El valor de la tasa se informa al hacer el pedido.",
        "Para pedir el reintegro, mandanos por WhatsApp: nombre completo, comprobante de pago, datos bancarios para la devolución y el motivo de la cancelación. El reintegro se hace dentro de las 48 h del pedido.",
        "Por fuerza mayor (clima, problemas técnicos en un atractivo, lugar de visita cerrado), parte del recorrido puede cancelarse. Con el servicio ya en curso, desde el embarque, no se reintegra el transporte, aunque parte del paseo se vea afectada.",
      ],
    },
  },
  {
    id: "remarcacao",
    titulo: t("Remarcação", "Rescheduling", "Cambio de fecha"),
    itens: {
      pt: ["Remarcar com menos de 48h de antecedência tem taxa de R$ 15 por pessoa."],
      en: ["Rescheduling less than 48 hours in advance has a fee of R$ 15 per person."],
      es: ["Cambiar la fecha con menos de 48 h de anticipación tiene una tasa de R$ 15 por persona."],
    },
  },
  {
    id: "criancas",
    titulo: t("Crianças", "Children", "Niños"),
    itens: {
      pt: [
        "Crianças de 0 até 1 ano e 11 meses não pagam e vão no colo de um adulto.",
        "As faixas de idade das crianças mudam de passeio para passeio. Cada passeio mostra as suas.",
      ],
      en: [
        "Children from 0 to 1 year and 11 months ride free, on an adult's lap.",
        "Children's age ranges vary from tour to tour. Each tour shows its own.",
      ],
      es: [
        "Los niños de 0 a 1 año y 11 meses no pagan y van en brazos de un adulto.",
        "Las franjas de edad de los niños cambian según el paseo. Cada paseo muestra las suyas.",
      ],
    },
  },
  {
    id: "chuva",
    titulo: t("Choveu, e agora?", "What if it rains?", "¿Y si llueve?"),
    itens: {
      pt: [
        "Os passeios acontecem normalmente mesmo com chuva, a não ser em casos extremos que coloquem a segurança em risco.",
        "Passeios de barco, escuna ou lancha só são cancelados com comunicado oficial da Marinha do Brasil indicando risco à navegação.",
        "Com previsão de tempo instável, vale levar roupa adequada e capa de chuva.",
      ],
      en: [
        "Tours run as normal even when it rains, except in extreme cases that put safety at risk.",
        "Boat, schooner or speedboat tours are only cancelled with an official notice from the Brazilian Navy indicating risk to navigation.",
        "If the forecast is unsettled, bring suitable clothing and a raincoat.",
      ],
      es: [
        "Los paseos se hacen normalmente aunque llueva, salvo en casos extremos que pongan en riesgo la seguridad.",
        "Los paseos en barco, goleta o lancha solo se cancelan con un comunicado oficial de la Marina de Brasil que indique riesgo para la navegación.",
        "Si el pronóstico es inestable, conviene llevar ropa adecuada y un piloto para la lluvia.",
      ],
    },
  },
];
