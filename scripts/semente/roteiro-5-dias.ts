import type { ProdutoDigital } from "../../src/content/tipos";

// Página de vendas do guia digital "Roteiro: Esquinas de Porto" (roteiro de 5 dias).
// Fonte: duasemporto.com.br/roteiro-de-5-dias-em-porto-seguro-bahia/ (25/11/2026).
// Revisão leve: caixa alta, acentos e digitação. O conteúdo e os preços são os delas.
// O guia é só em português; em inglês e espanhol a página avisa.

const img = (arquivo: string, largura: number, altura: number, alt: string) => ({
  src: `/img/roteiro-5-dias/${arquivo}`,
  largura,
  altura,
  alt,
});

export const roteiro5Dias: ProdutoDigital = {
  slug: "roteiro-de-5-dias",
  nome: "Roteiro: Esquinas de Porto",
  marca: img("marca.png", 500, 500, "Esquinas de Porto Seguro"),
  titulo: "Roteiro de 5 dias em Porto Seguro",
  subtitulo: "Aproveite melhor sua viagem a Porto Seguro, economizando tempo e dinheiro.",
  texto:
    "Tudo o que você precisa para viajar com mais autonomia, aproveitar melhor seu tempo e não ficar perdido nem passar perrengue na viagem está aqui.",
  mockup: img("mockup.png", 500, 500, "O roteiro aberto num tablet e num celular, com a capa \"Roteiro de 5 dias em Porto Seguro\""),
  faixa: img("faixa.png", 1600, 360, "Colagem de fotos de Porto Seguro: praias, a igreja do Centro Histórico, coqueiros e as duas em passeio"),
  checkout: "https://pay.kiwify.com.br/rhNh97x",
  preco: { de: 127, por: 39.9, parcelas: 4, valorParcela: 10.73 },
  formasPagamento: "Pix, boleto ou cartão. Pagamento único.",
  garantias: [
    { icone: "raio", titulo: "Acesso imediato" },
    { icone: "shield-heart", titulo: "Garantia de 7 dias" },
    { icone: "comments", titulo: "Suporte das duas guias" },
    { icone: "cadeado", titulo: "Compra segura" },
  ],
  comoChega: ["Você compra", "Recebe o e-mail", "Entra na área de membros", "Usa o roteiro"],
  oQueE:
    "São check-lists em imagens, com fotos e PDFs, dentro de uma área de membros fechada. Abre leve no celular, no tablet ou no computador, e vem com suporte para dúvidas com duas guias de turismo.",
  paginas:
    "Mais de 30 páginas com lugares, praias, onde comer, transporte, dicas essenciais sobre a cidade, passeios gratuitos e pagos, e alertas importantes para a sua segurança.",
  inclui: [
    "A programação completa de cada dia, com horários e dicas organizadas",
    "Opções personalizadas para todos os perfis",
    "Sugestões de lugares para visitar, gratuitos e pagos",
    "Dicas das melhores praias da região",
    "Recomendações de bares, restaurantes, luau e muito mais",
    "Os passeios imperdíveis na sua primeira vinda a Porto",
    "Informações práticas de transporte, para você se locomover com autonomia",
    "Orientações de segurança",
  ],
  incluiFrase: "Tudo organizado para você aproveitar ao máximo sua viagem a Porto Seguro, sem perder tempo.",
  suporte: {
    titulo: "Área de membros: o suporte é com a gente",
    texto:
      "Dentro da área de membros, você tira dúvidas direto com a gente: moradoras de Porto Seguro e guias de turismo credenciadas pelo Cadastur. Respondemos de segunda a sábado, das 9h às 18h, nos comentários ou pelo WhatsApp.",
    frase:
      "Quer aproveitar cada minuto de Porto Seguro e ter uma experiência única? Esse roteiro é para você. Estamos animadas para te acompanhar nessa viagem inesquecível.",
    foto: img("duas.jpg", 900, 1200, "Carla e Laura sorrindo numa selfie dentro do carro"),
  },
  bonus: [
    {
      titulo: "Tábua de marés descomplicada",
      texto: "Aula curta em vídeo: como consultar a tábua de marés e escolher os melhores dias e horários para os passeios.",
      valor: 47,
    },
    {
      titulo: "Alugar carro ou fazer passeios pagos?",
      texto: "Os prós e contras de alugar carro, como é o trânsito em Porto e se vale a pena, de acordo com o seu estilo de viagem.",
      valor: 27,
    },
    {
      titulo: "Check-list diário para imprimir",
      texto: "Uma versão simplificada, com todos os dias juntos, para imprimir se quiser e ir marcando o que já conheceu durante a viagem.",
      valor: 27,
    },
  ],
  depoimento: {
    texto: "Consegui conhecer a Praia do Delegado sozinha com as dicas do roteiro! Agradecida, meninas, por toda a ajuda. Amei!",
    nome: "Luiza Alencar",
    profissao: "Dentista",
    foto: img("luiza.jpg", 891, 1200, "Praia vista de dentro de uma gruta de pedra, com o mar azul ao fundo"),
  },
  prints: [
    img("print-3.jpg", 828, 928, "Story de clientes na praia com a frase \"Melhores roteiristas!\""),
    img("print-9.jpg", 828, 792, "Comentário de cliente no Instagram agradecendo pelo roteiro"),
    img("print-7.jpg", 710, 845, "Comentário de cliente no Instagram"),
    img("print-5.jpg", 828, 790, "Conversa de WhatsApp com cliente agradecendo pelas dicas"),
    img("print-4.jpg", 827, 765, "Conversa de WhatsApp com cliente agradecendo pela viagem"),
  ],
  paraQuem: [
    "Para quem não quer perder tempo",
    "Para quem deseja aproveitar Porto Seguro ao máximo, mesmo com pouco tempo de viagem",
    "Para quem quer relaxar de verdade",
    "Para quem quer explorar a cidade com segurança",
  ],
  naoPara: [
    "Para quem prefere viajar no improviso, sem se preocupar com roteiro ou planejamento",
    "Para quem quer passar o tempo inteiro na praia em frente ao hotel, sem conhecer outros lugares",
    "Para quem não tem interesse na cultura, na história ou na gastronomia local",
    "Para quem não se importa de passar a viagem toda na piscina do hotel",
  ],
  paraQuemFrase: "Com este guia, você tem tudo na palma da mão para explorar Porto Seguro como quem mora aqui.",
  oferta: "Roteiro, os 3 bônus e as atualizações até 2027",
  garantiaTexto:
    "Você tem 7 dias para usar o roteiro na área de membros. Se achar que ele não é pra você, é só mandar um e-mail para suporte@duasemporto.com.br, e devolvemos 100% do valor. Sem pegadinha.",
  faq: [
    {
      pergunta: "Como vou acessar o roteiro?",
      resposta:
        "Assim que você finalizar a compra, mandamos um e-mail com as instruções de acesso à sua área de membros. Por isso é importante colocar o e-mail certo na hora da compra.",
    },
    {
      pergunta: "O conteúdo é atualizado?",
      resposta:
        "Sim. Em Porto Seguro muita coisa abre, fecha e muda de nome todo ano, então estamos sempre atualizando o roteiro e incluindo dicas novas.",
    },
    {
      pergunta: "Por quanto tempo terei acesso?",
      resposta: "Você pode acessar todo o material por 1 ano inteiro (365 dias) a partir da data da compra.",
    },
    {
      pergunta: "Como funciona a garantia?",
      resposta:
        "É bem simples: você tem 7 dias para consultar o roteiro na área de membros. Se nesse período não gostar ou achar que não serve pra você, é só mandar um e-mail para suporte@duasemporto.com.br, e devolvemos 100% do seu dinheiro.",
    },
    {
      pergunta: "Quais as formas de pagamento? Pago uma vez só?",
      resposta: "Sim, o pagamento é único. Dá para parcelar em até 6 vezes no cartão de crédito, ou pagar à vista no boleto ou no Pix.",
    },
    {
      pergunta: "Como funciona o suporte para dúvidas?",
      resposta:
        "Dentro da área de membros há um espaço para comentários: você deixa sua dúvida e a gente responde, de segunda a sábado, das 9h às 18h. Também dá para falar com a gente pelo WhatsApp.",
    },
    {
      pergunta: "Consigo acessar só pelo celular?",
      resposta: "Sim. Você pode acessar pelo celular, pelo tablet ou pelo computador. Depois de 7 dias, também pode imprimir, se achar necessário.",
    },
  ],
  aviso: "O Roteiro: Esquinas de Porto é um guia digital. Transporte, hospedagem e passeios pagos não estão incluídos.",
  direitos:
    "Este conteúdo é protegido por direitos autorais. A reprodução, o compartilhamento, a cópia e a distribuição sem autorização são proibidos e estão sujeitos às penalidades previstas em lei.",
  urlAntiga: "https://duasemporto.com.br/roteiro-de-5-dias-em-porto-seguro-bahia/",
};
