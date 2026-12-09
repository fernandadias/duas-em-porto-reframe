import { IDIOMAS, type Idioma, type Lista, type Texto } from "@/content/tipos";

export { IDIOMAS, type Idioma };

export const nomesIdioma: Record<Idioma, string> = { pt: "Português", en: "English", es: "Español" };
export const locais: Record<Idioma, string> = { pt: "pt-BR", en: "en-US", es: "es-AR" };

export function ehIdioma(v: string): v is Idioma {
  return (IDIOMAS as readonly string[]).includes(v);
}

export function t(texto: Texto | undefined, lang: Idioma): string {
  if (!texto) return "";
  return texto[lang] || texto.pt || "";
}

export function tl(lista: Lista | undefined, lang: Idioma): string[] {
  if (!lista) return [];
  return (lista[lang]?.length ? lista[lang] : lista.pt) ?? [];
}

/** Textos da interface. As chaves são em português; os valores, por idioma. */
const dic = {
  // navegação
  passeios: { pt: "Passeios", en: "Tours", es: "Paseos" },
  pacotes: { pt: "Pacotes", en: "Packages", es: "Paquetes" },
  comoFunciona: { pt: "Como funciona", en: "How it works", es: "Cómo funciona" },
  politicas: { pt: "Políticas", en: "Policies", es: "Políticas" },
  roteiro: { pt: "Roteiro", en: "My trip", es: "Mi viaje" },
  seuRoteiro: { pt: "Seu roteiro", en: "Your trip", es: "Tu viaje" },
  falarWhats: { pt: "Falar no WhatsApp", en: "Chat on WhatsApp", es: "Hablar por WhatsApp" },
  idioma: { pt: "Idioma", en: "Language", es: "Idioma" },
  voltar: { pt: "Voltar", en: "Back", es: "Volver" },
  todosPasseios: { pt: "Todos os passeios", en: "All tours", es: "Todos los paseos" },

  // hero
  heroTitulo: {
    pt: "Vem pra Porto Seguro. A gente cuida dos passeios.",
    en: "Come to Porto Seguro. We'll take care of the tours.",
    es: "Vení a Porto Seguro. Nosotras nos ocupamos de los paseos.",
  },
  heroTexto: {
    pt: "Conta quando você chega, escolhe os dias e manda tudo pra gente no WhatsApp. A gente confirma as vagas e fica com você até o último passeio.",
    en: "Tell us when you arrive, pick your days and send it all to us on WhatsApp. We confirm your spots and stay with you until the last tour.",
    es: "Contanos cuándo llegás, elegí los días y mandanos todo por WhatsApp. Confirmamos los lugares y te acompañamos hasta el último paseo.",
  },
  quandoChega: {
    pt: "Quando você chega em Porto Seguro?",
    en: "When do you arrive in Porto Seguro?",
    es: "¿Cuándo llegás a Porto Seguro?",
  },
  escolherData: { pt: "Escolher data", en: "Choose a date", es: "Elegir fecha" },
  verPasseios: { pt: "Ver passeios", en: "See tours", es: "Ver paseos" },
  chegada: { pt: "Chegada", en: "Arrival", es: "Llegada" },
  partida: { pt: "Partida", en: "Departure", es: "Salida" },
  alterar: { pt: "Alterar", en: "Change", es: "Cambiar" },
  chegadaAjuda: {
    pt: "Os passeios começam no dia seguinte à chegada.",
    en: "Tours start the day after you arrive.",
    es: "Los paseos empiezan el día siguiente a tu llegada.",
  },

  // catálogo
  catalogoTitulo: { pt: "Escolha seus passeios", en: "Choose your tours", es: "Elegí tus paseos" },
  catalogoTexto: {
    pt: "Filtre por quem vem com você e pelo que vocês querem fazer.",
    en: "Filter by who's coming with you and what you want to do.",
    es: "Filtrá por con quién venís y qué quieren hacer.",
  },
  comQuemVem: { pt: "Com quem você vem?", en: "Who's coming?", es: "¿Con quién venís?" },
  queQuerFazer: { pt: "O que vocês querem?", en: "What are you into?", es: "¿Qué quieren hacer?" },
  todos: { pt: "Todos", en: "All", es: "Todos" },
  limparFiltros: { pt: "Limpar filtros", en: "Clear filters", es: "Limpiar filtros" },
  nenhumPasseio: {
    pt: "Nenhum passeio com essa combinação. Tente tirar um filtro.",
    en: "No tours match this combination. Try removing a filter.",
    es: "Ningún paseo con esa combinación. Probá sacar un filtro.",
  },
  passeiosEncontrados: { pt: "passeios", en: "tours", es: "paseos" },
  passeioEncontrado: { pt: "passeio", en: "tour", es: "paseo" },
  aPartirDe: { pt: "a partir de", en: "from", es: "desde" },
  verDetalhes: { pt: "Ver detalhes", en: "See details", es: "Ver detalles" },
  proximaSaida: { pt: "Próxima saída", en: "Next departure", es: "Próxima salida" },
  todosOsDias: { pt: "Todos os dias", en: "Every day", es: "Todos los días" },
  noRoteiro: { pt: "No seu roteiro", en: "In your trip", es: "En tu viaje" },
  maisProcurados: { pt: "Mais procurados", en: "Most popular", es: "Más elegidos" },

  // ficha do passeio
  saidas: { pt: "Saídas", en: "Departures", es: "Salidas" },
  horario: { pt: "Horário", en: "Time", es: "Horario" },
  duracao: { pt: "Duração", en: "Duration", es: "Duración" },
  embarque: { pt: "Embarque", en: "Pick-up", es: "Embarque" },
  percurso: { pt: "Percurso", en: "Travel time", es: "Trayecto" },
  permanencia: { pt: "Permanência", en: "Time there", es: "Permanencia" },
  sobrePasseio: { pt: "Sobre o passeio", en: "About this tour", es: "Sobre el paseo" },
  paradas: { pt: "Roteiro do dia", en: "Stops", es: "Recorrido" },
  inclui: { pt: "Inclui", en: "Included", es: "Incluye" },
  naoInclui: { pt: "Não inclui", en: "Not included", es: "No incluye" },
  bomSaber: { pt: "Bom saber", en: "Good to know", es: "Para tener en cuenta" },
  levar: { pt: "Para aproveitar melhor", en: "Tips", es: "Para aprovecharlo mejor" },
  verFotos: { pt: "Ver as {n} fotos", en: "See all {n} photos", es: "Ver las {n} fotos" },
  fechar: { pt: "Fechar", en: "Close", es: "Cerrar" },
  // Contato rápido pelo WhatsApp (modal e página /whatsapp)
  contatoTitulo: { pt: "Fale com a gente no WhatsApp", en: "Chat with us on WhatsApp", es: "Hablá con nosotras por WhatsApp" },
  contatoTexto: {
    pt: "Três respostas rápidas e a conversa já começa com o que a gente precisa para te ajudar.",
    en: "Three quick answers and the chat starts with what we need to help you.",
    es: "Tres respuestas rápidas y la charla ya empieza con lo que necesitamos para ayudarte.",
  },
  personalizadoTitulo: { pt: "Roteiro personalizado", en: "Custom itinerary", es: "Itinerario a medida" },
  personalizadoTexto: {
    pt: "Conta quantos vocês são e quando chegam. O roteiro a gente monta junto, no WhatsApp.",
    en: "Tell us how many you are and when you arrive. We'll plan the itinerary together on WhatsApp.",
    es: "Contanos cuántos son y cuándo llegan. El itinerario lo armamos juntos por WhatsApp.",
  },
  seuNome: { pt: "Seu nome", en: "Your name", es: "Tu nombre" },
  quantasPessoas: { pt: "Quantas pessoas vão", en: "How many people", es: "Cuántas personas van" },
  chegadaPorto: { pt: "Chegada em Porto Seguro", en: "Arrival in Porto Seguro", es: "Llegada a Porto Seguro" },
  aindaNaoSei: { pt: "Ainda não sei a data", en: "I don't know the date yet", es: "Todavía no sé la fecha" },
  erroNome: { pt: "Diga seu nome.", en: "Tell us your name.", es: "Decinos tu nombre." },
  erroChegadaContato: {
    pt: "Escolha a data de chegada ou marque que ainda não sabe.",
    en: "Choose your arrival date or tick that you don't know yet.",
    es: "Elegí la fecha de llegada o marcá que todavía no la sabés.",
  },
  continuarWhats: { pt: "Continuar no WhatsApp", en: "Continue on WhatsApp", es: "Seguir en WhatsApp" },
  revisaAntes: {
    pt: "Você ainda revisa a mensagem antes de enviar.",
    en: "You can still review the message before sending.",
    es: "Todavía revisás el mensaje antes de enviarlo.",
  },
  contatoProntoTitulo: { pt: "Sua mensagem está pronta no WhatsApp", en: "Your message is ready on WhatsApp", es: "Tu mensaje está listo en WhatsApp" },
  contatoProntoTexto: {
    pt: "É só enviar por lá. Se o WhatsApp não abriu, toque no botão abaixo.",
    en: "Just send it there. If WhatsApp didn't open, tap the button below.",
    es: "Solo tenés que enviarlo. Si WhatsApp no se abrió, tocá el botón de abajo.",
  },
  abrirWhatsDeNovo: { pt: "Abrir o WhatsApp de novo", en: "Open WhatsApp again", es: "Abrir WhatsApp de nuevo" },
  editarRespostas: { pt: "Mudar as respostas", en: "Change my answers", es: "Cambiar las respuestas" },
  atendimentoHorario: { pt: "Atendimento das 9h às 20h", en: "We reply from 9am to 8pm", es: "Atendemos de 9 a 20 h" },
  verOSite: { pt: "Ver os passeios no site", en: "See the tours", es: "Ver los paseos" },
  anterior: { pt: "Anterior", en: "Previous", es: "Anterior" },
  proxima: { pt: "Próxima", en: "Next", es: "Siguiente" },
  horarioConfirmado: {
    pt: "O horário exato é confirmado no WhatsApp.",
    en: "The exact time is confirmed on WhatsApp.",
    es: "El horario exacto se confirma por WhatsApp.",
  },

  // reserva
  reserveSuaData: { pt: "Reserve sua data", en: "Book your date", es: "Reservá tu fecha" },
  dataPasseio: { pt: "Data do passeio", en: "Tour date", es: "Fecha del paseo" },
  turno: { pt: "Turno", en: "Time of day", es: "Turno" },
  pessoas: { pt: "Pessoas", en: "People", es: "Personas" },
  quantidade: { pt: "Quantidade", en: "Quantity", es: "Cantidad" },
  gratis: { pt: "Grátis", en: "Free", es: "Gratis" },
  quero: { pt: "Quero", en: "I want it", es: "Quiero" },
  saiEm: { pt: "Este passeio sai", en: "This tour runs", es: "Este paseo sale" },
  jaTemPasseio: { pt: "dia com passeio no roteiro", en: "day with a tour in your trip", es: "día con paseo en tu viaje" },
  diaChegada: { pt: "sua chegada", en: "your arrival", es: "tu llegada" },
  total: { pt: "Total", en: "Total", es: "Total" },
  sinalPix: { pt: "Sinal para reservar (Pix)", en: "Deposit to book (Pix)", es: "Seña para reservar (Pix)" },
  restanteNoDia: { pt: "Restante no dia, com o guia", en: "Balance on the day, to the guide", es: "Resto el día del paseo, al guía" },
  sinalACombinar: { pt: "a combinar", en: "to be arranged", es: "a combinar" },
  valorAConfirmar: { pt: "Valor a confirmar", en: "Price to be confirmed", es: "Precio a confirmar" },
  semValorTexto: {
    pt: "Ainda não temos o valor para essa data. A gente confirma no WhatsApp.",
    en: "We don't have the price for this date yet. We'll confirm it on WhatsApp.",
    es: "Todavía no tenemos el precio para esa fecha. Lo confirmamos por WhatsApp.",
  },
  valorDeAlta: { pt: "Valor de alta temporada", en: "High-season price", es: "Precio de temporada alta" },
  altaTemporada: { pt: "Alta temporada", en: "High season", es: "Temporada alta" },
  altaAviso: {
    pt: "Alta temporada de {inicio} a {fim}: os valores mudam.",
    en: "High season from {inicio} to {fim}: prices change.",
    es: "Temporada alta del {inicio} al {fim}: los precios cambian.",
  },
  altaEmCurso: {
    pt: "Alta temporada até {fim}: valores de alta.",
    en: "High season until {fim}: high-season prices.",
    es: "Temporada alta hasta el {fim}: precios de temporada alta.",
  },
  transfer: { pt: "Transfer", en: "Hotel pickup", es: "Traslado" },
  comTransfer: { pt: "Com transfer do hotel", en: "With hotel pickup", es: "Con traslado desde el hotel" },
  comTransferCurto: { pt: "Com transfer", en: "Hotel pickup", es: "Con traslado" },
  buscaNoHotel: { pt: "Busca e leva no hotel", en: "Pickup and drop-off at your hotel", es: "Te buscamos y te llevamos al hotel" },
  sinalCurto: { pt: "sinal", en: "deposit", es: "seña" },
  semTransfer: { pt: "Sem transfer", en: "No pickup", es: "Sin traslado" },
  erroTransfer: { pt: "Escolha com ou sem transfer.", en: "Choose with or without hotel pickup.", es: "Elegí con o sin traslado." },
  semPasseiosEm: { pt: "Sem passeios em {datas}", en: "No tours on {datas}", es: "Sin paseos el {datas}" },
  adicionarRoteiro: { pt: "Adicionar ao roteiro", en: "Add to my trip", es: "Agregar a mi viaje" },
  salvarAlteracoes: { pt: "Salvar alterações", en: "Save changes", es: "Guardar cambios" },
  reservarAgora: { pt: "Reservar agora pelo WhatsApp", en: "Book now on WhatsApp", es: "Reservar ahora por WhatsApp" },
  semPagarAgora: {
    pt: "Você não paga nada no site. A gente confirma a vaga e manda o Pix do sinal.",
    en: "You don't pay anything on the site. We confirm availability and send you the Pix for the deposit.",
    es: "No pagás nada en el sitio. Confirmamos el lugar y te mandamos el Pix de la seña.",
  },
  erroChegada: { pt: "Informe quando você chega.", en: "Tell us when you arrive.", es: "Contanos cuándo llegás." },
  erroData: { pt: "Escolha a data do passeio.", en: "Choose the tour date.", es: "Elegí la fecha del paseo." },
  erroTurno: { pt: "Escolha o turno.", en: "Choose the time of day.", es: "Elegí el turno." },
  erroExige: { pt: "Escolha pelo menos 1 {x}.", en: "Choose at least one {x}.", es: "Elegí al menos 1 {x}." },
  erroOpcao: { pt: "Escolha pelo menos uma opção.", en: "Choose at least one option.", es: "Elegí al menos una opción." },
  erroMinimo: {
    pt: "Este passeio sai com no mínimo {n} pessoas.",
    en: "This tour needs at least {n} people.",
    es: "Este paseo sale con un mínimo de {n} personas.",
  },
  erroLimite: {
    pt: "Cada {b} leva no máximo {n} {a}.",
    en: "Each {b} takes at most {n} {a}.",
    es: "Cada {b} lleva como máximo {n} {a}.",
  },
  erroDataInvalida: {
    pt: "Essa data não serve mais. Escolha outra.",
    en: "That date no longer works. Please choose another.",
    es: "Esa fecha ya no sirve. Elegí otra.",
  },

  // modal de adicionado
  entrouNoRoteiro: { pt: "Entrou no seu roteiro", en: "Added to your trip", es: "Agregado a tu viaje" },
  entrouNome: { pt: "{nome} entrou no seu roteiro", en: "{nome} was added to your trip", es: "{nome} se agregó a tu viaje" },
  verRoteiro: { pt: "Ver meu roteiro", en: "See my trip", es: "Ver mi viaje" },
  continuarEscolhendo: { pt: "Escolher mais passeios", en: "Keep browsing", es: "Elegir más paseos" },
  passeiosNoRoteiro: { pt: "{n} no roteiro", en: "{n} in your trip", es: "{n} en tu viaje" },

  // roteiro
  roteiroVazioTitulo: { pt: "Seu roteiro ainda está vazio", en: "Your trip is still empty", es: "Tu viaje todavía está vacío" },
  roteiroVazioTexto: {
    pt: "Escolha os passeios e as datas. No fim, você manda tudo para a gente pelo WhatsApp.",
    en: "Pick your tours and dates. At the end, you send it all to us on WhatsApp.",
    es: "Elegí los paseos y las fechas. Al final, nos mandás todo por WhatsApp.",
  },
  roteiroTexto: {
    pt: "Confira os passeios e mande para a gente. A reserva é fechada no WhatsApp.",
    en: "Check your tours and send them to us. Booking is confirmed on WhatsApp.",
    es: "Revisá los paseos y mandanos todo. La reserva se cierra por WhatsApp.",
  },
  editar: { pt: "Editar", en: "Edit", es: "Editar" },
  remover: { pt: "Remover", en: "Remove", es: "Quitar" },
  limparRoteiro: { pt: "Limpar roteiro", en: "Clear trip", es: "Vaciar viaje" },
  enviarWhats: { pt: "Enviar roteiro pelo WhatsApp", en: "Send my trip on WhatsApp", es: "Enviar mi viaje por WhatsApp" },
  previaMensagem: { pt: "Ver a mensagem que vai", en: "Preview the message", es: "Ver el mensaje" },
  resumo: { pt: "Resumo", en: "Summary", es: "Resumen" },
  maisInfosTitulo: { pt: "Quer adiantar? (opcional)", en: "Want to get ahead? (optional)", es: "¿Querés adelantar? (opcional)" },
  maisInfosTexto: {
    pt: "Com a data de partida e o hotel, a gente já confirma os horários de busca.",
    en: "With your departure date and hotel, we can confirm pick-up times right away.",
    es: "Con la fecha de salida y el hotel, ya confirmamos los horarios de búsqueda.",
  },
  hospedagem: { pt: "Hotel ou bairro", en: "Hotel or area", es: "Hotel o barrio" },
  hospedagemExemplo: { pt: "Ex.: Pousada X, Taperapuã", en: "E.g. Pousada X, Taperapuã", es: "Ej.: Pousada X, Taperapuã" },
  semPartida: { pt: "Ainda não sei", en: "Not sure yet", es: "Todavía no sé" },
  conflitoDia: {
    pt: "Dois passeios longos no mesmo dia. Não dá para fazer os dois: escolha outra data para um deles.",
    en: "Two long tours on the same day. You can't do both: choose another date for one of them.",
    es: "Dos paseos largos el mismo día. No se pueden hacer los dos: elegí otra fecha para uno.",
  },
  conflitoMeio: {
    pt: "Dois passeios no mesmo dia. A gente confirma no WhatsApp se os horários encaixam.",
    en: "Two tours on the same day. We'll confirm on WhatsApp whether the times fit.",
    es: "Dos paseos el mismo día. Confirmamos por WhatsApp si los horarios encajan.",
  },
  antesDaChegada: {
    pt: "Essa data é antes do dia seguinte à sua chegada. Escolha outra.",
    en: "This date is before the day after your arrival. Please choose another.",
    es: "Esta fecha es antes del día siguiente a tu llegada. Elegí otra.",
  },
  diaSemPasseio: {
    pt: "Não temos passeios nesse dia. Escolha outra data.",
    en: "We don't run tours on this day. Please choose another date.",
    es: "No tenemos paseos ese día. Elegí otra fecha.",
  },
  depoisDaPartida: {
    pt: "Essa data é depois da sua partida.",
    en: "This date is after your departure.",
    es: "Esta fecha es después de tu salida.",
  },
  itensAConfirmar: {
    pt: "{n} com valor a confirmar no WhatsApp",
    en: "{n} with price to be confirmed on WhatsApp",
    es: "{n} con precio a confirmar por WhatsApp",
  },
  verPoliticas: { pt: "Ver políticas de cancelamento", en: "See cancellation policy", es: "Ver políticas de cancelación" },

  // harden: depois do envio e desfazer
  enviadoTitulo: { pt: "Roteiro enviado", en: "Trip sent", es: "Viaje enviado" },
  enviadoTexto: {
    pt: "Se o WhatsApp não abriu, copie a mensagem e mande para {numero}.",
    en: "If WhatsApp didn't open, copy the message and send it to {numero}.",
    es: "Si WhatsApp no se abrió, copiá el mensaje y mandalo al {numero}.",
  },
  copiarMensagem: { pt: "Copiar mensagem", en: "Copy message", es: "Copiar mensaje" },
  mensagemCopiada: { pt: "Mensagem copiada", en: "Message copied", es: "Mensaje copiado" },
  copiaFalhou: {
    pt: "Não deu para copiar. A mensagem está aberta logo abaixo para você selecionar.",
    en: "Couldn't copy. The message is open below so you can select it.",
    es: "No se pudo copiar. El mensaje está abierto abajo para que lo selecciones.",
  },
  abrirDeNovo: { pt: "Abrir o WhatsApp de novo", en: "Open WhatsApp again", es: "Abrir WhatsApp de nuevo" },
  mudouDepois: {
    pt: "Você mudou o roteiro depois de enviar. Mande de novo para a gente ver a versão nova.",
    en: "You changed your trip after sending it. Send it again so we see the latest version.",
    es: "Cambiaste el viaje después de enviarlo. Mandalo de nuevo para que veamos la versión nueva.",
  },
  saiuDoRoteiro: { pt: "{nome} saiu do roteiro.", en: "{nome} removed from your trip.", es: "{nome} salió de tu viaje." },
  roteiroLimpo: { pt: "Todos os passeios saíram do roteiro.", en: "All tours removed from your trip.", es: "Se sacaron todos los paseos del viaje." },
  desfazer: { pt: "Desfazer", en: "Undo", es: "Deshacer" },

  // pacotes
  pacotesTitulo: { pt: "Pacotes promocionais", en: "Special packages", es: "Paquetes promocionales" },
  pacotesTexto: {
    pt: "Um passeio por dia, com transfer e guia, por um valor fechado.",
    en: "One tour a day, with transfer and guide, for a set price.",
    es: "Un paseo por día, con traslado y guía, por un precio cerrado.",
  },
  porAdulto: { pt: "por adulto", en: "per adult", es: "por adulto" },
  economia: { pt: "Economia de {v} por adulto", en: "Save {v} per adult", es: "Ahorrás {v} por adulto" },
  montarPacote: { pt: "Montar pacote", en: "Build package", es: "Armar paquete" },
  passeiosDoPacote: { pt: "Passeios do pacote", en: "Tours in this package", es: "Paseos del paquete" },
  escolhaDatasPacote: {
    pt: "Escolha uma data para cada passeio. Um por dia.",
    en: "Choose a date for each tour. One per day.",
    es: "Elegí una fecha para cada paseo. Uno por día.",
  },
  erroDatasPacote: {
    pt: "Escolha a data de todos os passeios.",
    en: "Choose a date for every tour.",
    es: "Elegí la fecha de todos los paseos.",
  },
  erroMesmoDia: {
    pt: "No pacote é um passeio por dia. Escolha dias diferentes.",
    en: "The package is one tour per day. Choose different days.",
    es: "En el paquete es un paseo por día. Elegí días distintos.",
  },
  separado: { pt: "Separado", en: "Separately", es: "Por separado" },
  pacote: { pt: "Pacote", en: "Package", es: "Paquete" },
  roteiroPersonalizado: {
    pt: "Quer mais de 3 passeios? A gente monta um roteiro personalizado com desconto.",
    en: "Want more than 3 tours? We'll put together a custom itinerary with a discount.",
    es: "¿Querés más de 3 paseos? Armamos un itinerario a medida con descuento.",
  },
  falarSobrePacotes: { pt: "Falar sobre roteiro personalizado", en: "Ask about a custom itinerary", es: "Consultar itinerario a medida" },

  // como funciona

  // confiança e depoimentos
  depoimentosTitulo: {
    pt: "O que chega no nosso WhatsApp depois do passeio",
    en: "What lands in our WhatsApp after the tour",
    es: "Lo que nos llega al WhatsApp después del paseo",
  },
  printN: { pt: "Ver o print {i} de {n}", en: "See screenshot {i} of {n}", es: "Ver la captura {i} de {n}" },
  anteriores: { pt: "Anteriores", en: "Previous", es: "Anteriores" },
  proximos: { pt: "Próximos", en: "Next", es: "Siguientes" },
  traduzidoDoPt: { pt: "", en: "Translated from Portuguese", es: "Traducido del portugués" },
  // Fatos da seção "Quem Somos Nós afinal? As Duas em Porto" do site atual
  // (página do roteiro de 5 dias). O número de clientes é o de lá: confirmar se mudou.
  sobreTitulo: {
    pt: "Oi! A gente é a Carla e a Laura, as Duas em Porto.",
    en: "Hi! We're Carla and Laura, the two behind Duas em Porto.",
    es: "¡Hola! Somos Carla y Laura, las dos de Duas em Porto.",
  },
  sobreTexto: {
    pt: "Somos guias de turismo apaixonadas por Porto Seguro. Viemos como turistas algumas vezes antes de trocar São Paulo por Porto, em 2020. A Duas em Porto nasceu nesse mesmo ano, de forma amadora, e virou oficial em 2023, durante a nossa formação como guias de turismo pelo Senac.",
    en: "We're tour guides who fell in love with Porto Seguro. We came here as tourists a few times before moving from São Paulo to Porto in 2020. Duas em Porto started that same year, informally, and became official in 2023, while we were training as tour guides at Senac.",
    es: "Somos guías de turismo enamoradas de Porto Seguro. Vinimos como turistas algunas veces antes de mudarnos de São Paulo a Porto, en 2020. Duas em Porto nació ese mismo año, de manera informal, y se hizo oficial en 2023, durante nuestra formación como guías de turismo en el Senac.",
  },
  sobreMissao: {
    pt: "Nossa missão é entregar a você a viagem que a gente gostaria de ter tido. Já atendemos mais de 8.573 clientes, e o nosso jeito é sempre o mesmo: o melhor atendimento, pra te ver sorrir durante a viagem.",
    en: "Our mission is to give you the trip we wish we'd had. We've looked after more than 8,573 travelers so far, always the same way: the best service we can give, so we see you smiling on your trip.",
    es: "Nuestra misión es darte el viaje que nos hubiera gustado tener. Ya atendimos a más de 8.573 clientes, siempre de la misma forma: con la mejor atención, para verte sonreír durante tu viaje.",
  },
  sobreConfianca: {
    pt: "A agência é cadastrada no Ministério do Turismo (Cadastur), os guias são credenciados e os passeios saem com parceiros que a gente conhece de perto: {parceiros}.",
    en: "We're registered with Brazil's Ministry of Tourism (Cadastur), our guides are licensed, and tours run with partners we know well: {parceiros}.",
    es: "Estamos registradas en el Ministerio de Turismo de Brasil (Cadastur), los guías están habilitados y los paseos salen con socios que conocemos de cerca: {parceiros}.",
  },
  chamarGente: { pt: "Chamar a gente no WhatsApp", en: "Message us on WhatsApp", es: "Escribinos por WhatsApp" },
  lugarReservado: { pt: "Lugar reservado", en: "Placeholder", es: "Lugar reservado" },
  fotoDasDuas: {
    pt: "Foto das duas juntas, de preferência num passeio",
    en: "Photo of the two of us, ideally on a tour",
    es: "Foto de las dos juntas, mejor en un paseo",
  },
  nomeSocia: { pt: "Nome da sócia", en: "Partner's name", es: "Nombre de la socia" },
  fraseSocia: {
    pt: "Uma frase dela: o passeio preferido, o que não pode faltar em Porto.",
    en: "A line from her: her favorite tour, the must-do in Porto.",
    es: "Una frase de ella: su paseo preferido, lo imperdible en Porto.",
  },
  confianca1: {
    pt: "Agência cadastrada no Ministério do Turismo (Cadastur)",
    en: "Agency registered with Brazil's Ministry of Tourism (Cadastur)",
    es: "Agencia registrada en el Ministerio de Turismo de Brasil (Cadastur)",
  },
  duvidasTitulo: { pt: "Dúvidas frequentes", en: "Frequently asked questions", es: "Preguntas frecuentes" },
  verTodasPoliticas: { pt: "Ver todas as políticas", en: "See all policies", es: "Ver todas las políticas" },

  // rodapé
  rodapeTexto: {
    pt: "Passeios em Porto Seguro, Bahia, com preço justo, segurança e suporte durante toda a viagem.",
    en: "Tours in Porto Seguro, Bahia, with fair prices, safety and support for your whole trip.",
    es: "Paseos en Porto Seguro, Bahía, con precio justo, seguridad y apoyo durante todo el viaje.",
  },
  direitos: { pt: "Todos os direitos reservados.", en: "All rights reserved.", es: "Todos los derechos reservados." },

  // layout
  escolher: { pt: "Escolher", en: "Choose", es: "Elegir" },

  comoFuncionamTitulo: { pt: "Como funcionam os passeios?", en: "How do the tours work?", es: "¿Cómo funcionan los paseos?" },

  verCredencial: { pt: "Ver o certificado Cadastur maior", en: "See the Cadastur certificate larger", es: "Ver el certificado Cadastur más grande" },
  credencialTitulo: { pt: "Certificado Cadastur", en: "Cadastur certificate", es: "Certificado Cadastur" },
  credencialLegenda: {
    pt: "Certificado de Guia de Turismo no Cadastur, o cadastro do Ministério do Turismo.",
    en: "Tour guide certificate from Cadastur, Brazil's Ministry of Tourism registry.",
    es: "Certificado de Guía de Turismo en Cadastur, el registro del Ministerio de Turismo de Brasil.",
  },

  // produto digital
  roteiro5Dias: { pt: "Roteiro de 5 dias", en: "5-day guide", es: "Guía de 5 días" },
  guiaEmPortugues: {
    pt: "",
    en: "This guide and this page are only in Portuguese. Your browser can translate the page.",
    es: "Esta guía y esta página están solo en portugués. Tu navegador puede traducir la página.",
  },

  bannerGuiaTitulo: { pt: "Vai explorar Porto por conta própria?", en: "Exploring Porto Seguro on your own?", es: "¿Vas a recorrer Porto por tu cuenta?" },
  bannerGuiaTexto: {
    pt: "O nosso Roteiro de 5 dias traz a programação de cada dia, praias, onde comer e como se locomover, com suporte da gente para dúvidas.",
    en: "Our 5-day guide has a day-by-day plan, beaches, where to eat and how to get around, with our support for questions. In Portuguese.",
    es: "Nuestra guía de 5 días trae la programación de cada día, playas, dónde comer y cómo moverte, con nuestro apoyo para dudas. En portugués.",
  },
  conhecerGuia: { pt: "Conhecer o roteiro", en: "See the guide", es: "Ver la guía" },
  pagamentoUnico: { pt: "pagamento único", en: "one-time payment", es: "pago único" },

  // blog
  blog: { pt: "Blog", en: "Blog", es: "Blog" },
  blogTitulo: { pt: "Dicas de quem mora em Porto", en: "Tips from locals in Porto Seguro", es: "Consejos de quienes viven en Porto" },
  blogTexto: {
    pt: "Passeios, hotéis e lugares que a gente conhece de perto, com os vídeos do nosso canal.",
    en: "Tours, hotels and places we know up close, with videos from our channel.",
    es: "Paseos, hoteles y lugares que conocemos de cerca, con los videos de nuestro canal.",
  },
  soEmPortugues: {
    pt: "",
    en: "Our articles are only in Portuguese for now. Your browser can translate them.",
    es: "Por ahora, nuestros artículos están solo en portugués. Tu navegador puede traducirlos.",
  },
  lerArtigo: { pt: "Ler o artigo", en: "Read the article", es: "Leer el artículo" },
  minutosLeitura: { pt: "{n} min de leitura", en: "{n} min read", es: "{n} min de lectura" },
  verNoInstagram: { pt: "Ver o vídeo no Instagram", en: "Watch it on Instagram", es: "Ver el video en Instagram" },
  verOPasseio: { pt: "Ver o passeio", en: "See the tour", es: "Ver el paseo" },
  maisDoBlog: { pt: "Mais do blog", en: "More from the blog", es: "Más del blog" },
  videoDoCanal: { pt: "Vídeo do canal Duas em Porto", en: "Video from the Duas em Porto channel", es: "Video del canal Duas em Porto" },
} satisfies Record<string, Texto>;

export type ChaveDic = keyof typeof dic;

/** Texto da interface, com {variáveis} substituídas. */
export function d(chave: ChaveDic, lang: Idioma, vars?: Record<string, string | number>): string {
  let s: string = dic[chave][lang] || dic[chave].pt;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

/** Caminho com o prefixo do idioma. */
export function rota(lang: Idioma, caminho = ""): string {
  const c = caminho.startsWith("/") ? caminho : caminho ? `/${caminho}` : "";
  return `/${lang}${c}`;
}
