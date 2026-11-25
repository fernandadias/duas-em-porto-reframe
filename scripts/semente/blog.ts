// Posts do blog, migrados do WordPress (duasemporto.com.br) em 25/11/2026.
// Só existem em português: em inglês e espanhol o site mostra o post em português, com aviso.
// Revisão leve na migração (caixa alta, acentos, digitação, travessões); o conteúdo é o delas.
// No Sanity: documento "post", com o corpo em Portable Text e blocos próprios para vídeo,
// Instagram, WhatsApp, botão externo e card de passeio.
import type { Post } from "../../src/content/tipos";

export const posts: Post[] = [
  {
    slug: "4-passeios-de-barco-em-porto-seguro-bahia-brasil",
    titulo: "4 passeios de barco em Porto Seguro, Bahia",
    resumo: "Os 4 passeios de barco mais procurados em Porto Seguro e região: Barco Pirata, Recife de Fora, Coroa Alta e mergulho de cilindro.",
    data: "2026-02-18",
    capa: { src: "/img/barco-pirata/00.jpg", largura: 1299, altura: 1600, alt: "Piratas fantasiados no píer, antes do embarque no Barco Pirata" },
    urlAntiga: "https://duasemporto.com.br/4-passeios-de-barco-em-porto-seguro-bahia-brasil/",
    corpo: [
      {
        tipo: "paragrafo",
        trechos: [
          "Está buscando um passeio de barco pra vivenciar na sua viagem a Porto Seguro? Sua procura acabou! Salve essa lista com os 4 passeios de barco mais procurados em Porto Seguro Bahia e região!",
        ],
      },
      { tipo: "titulo", texto: "1. Barco Pirata" },
      {
        tipo: "lista",
        itens: [
          ["Passeio de Barco Pirata, saindo e margeando a Orla de Porto até a Praia de Ponta Grande"],
          ["Embarque no Centro (mediante reserva antecipada)"],
          ["Horário de Saída: Consulte conosco de acordo com a data"],
          ["Tempo de passeio: Em média 4h30"],
        ],
      },
      {
        tipo: "lista",
        itens: [
          ["Inclui: Água e Frutas da época"],
          ["Teatro Interativo"],
          ["Toboágua a Bordo"],
          ["Assentos Acolchoados"],
          ["Serviço de Bordo Diferenciado"],
        ],
      },
      { tipo: "passeio", slug: "barco-pirata" },
      { tipo: "titulo", texto: "2. Recife de Fora" },
      {
        tipo: "paragrafo",
        trechos: [
          "Experiência imperdível em Porto Seguro, um dos passeios mais vendidos! E por isso as vagas acabam mais rápido.",
        ],
      },
      {
        tipo: "lista",
        itens: [
          ["Visita ao Parque Marinho Recife de Fora"],
          ["Saídas todos os dias (depende da maré)"],
          ["Inclui: Transfer saindo dos hotéis com Guia, crocs e snorkel (máscara de mergulho)"],
          ["Horário: Consultar de acordo com a data"],
          ["Percurso embarcação: 50min"],
          ["Permanência: 2h na plataforma do Parque Marinho"],
        ],
      },
      { tipo: "paragrafo", trechos: ["Atenção: se você estiver hospedado no Centro, não precisa de transfer"] },
      { tipo: "passeio", slug: "recife-de-fora" },
      { tipo: "titulo", texto: "3. Coroa Alta" },
      {
        tipo: "paragrafo",
        trechos: [
          "Algumas pessoas vendem esse passeio como 3 ilhas, mas não consideramos isso real. Preferimos vender a verdade, pra que sua expectativa nesse passeio seja real!",
        ],
      },
      {
        tipo: "lista",
        itens: [
          ["Passeio de Coroa Alta: embarcação, banho de lama pago à parte e Ilha do Sol"],
          ["Saídas: Segunda a sábado"],
          ["Inclui: Transfer saindo dos hotéis com Guia"],
          ["Horário: A partir de 7h50 (a depender do hotel)"],
          ["Percurso ida até Cabrália para embarque: 1h"],
          ["Paradas: Coroa Alta, Ilha do Sol (banho de lama) e restaurante para almoço na beira do rio."],
        ],
      },
      {
        tipo: "paragrafo",
        trechos: [
          "Esse passeio tem um pouco de tudo: Banho de lama*, de mar, de rio, música, dança, cenários espetaculares, degustação de cocadas e muito mais!",
        ],
      },
      {
        tipo: "paragrafo",
        trechos: [
          "Partimos de Van até Santa Cruz de Cabrália e lá embarcamos em direção a Coroa Alta, que é uma formação de resíduos de corais existentes em alto mar, em seguida, navegando entre os manguezais, pelo Rio João de Tiba, desembarcamos na Ilha de Santo André para almoçar em restaurante selfie-service com diferentes pratos e culinária regional (almoço opcional)",
          "\n",
          "Depois, navegando mais 20min desembarcamos na Ilha do Sol, a ilha dos doces, com o famoso banho de lama!",
        ],
      },
      {
        tipo: "paragrafo",
        trechos: [
          "*obs: existe uma taxa de R$ 10 paga na hora pelo banho de lama (há no local duchas de água fria para banho)",
        ],
      },
      { tipo: "passeio", slug: "coroa-alta" },
      { tipo: "titulo", texto: "4. Mergulho de Cilindro" },
      {
        tipo: "lista",
        itens: [
          ["Experiência Mergulho com Cilindro"],
          ["Saídas todos os dias"],
          ["Inclui todo o equipamento para mergulho"],
          ["Não inclui transfer, você precisará ir até o nosso local de saída no centro de Porto Seguro"],
          ["Horário: Embarque às 8h20"],
          ["Percurso embarcação até o local: 1h"],
          ["Não podem realizar o passeio: crianças menores de 2 anos e mulheres grávidas."],
        ],
      },
      { tipo: "paragrafo", trechos: ["Não é recomendado realizar o mergulho no mesmo dia do seu voo, por questões de saúde pode ser arriscado;"] },
      { tipo: "passeio", slug: "mergulho-com-cilindro" },
      { tipo: "titulo", texto: "Passeios em Porto Seguro" },
      { tipo: "paragrafo", trechos: ["Quer conhecer as melhores experiências de passeios em Porto Seguro Bahia e região?"] },
      { tipo: "paragrafo", trechos: ["Acesse o nosso ", { texto: "catálogo de passeios", link: "/#passeios" }, "."] },
      { tipo: "whatsapp", mensagem: "Oi! Vim pelo artigo dos passeios de barco." },
      { tipo: "paragrafo", trechos: ["Já nos segue no Instagram? @duasemportoseguro"] },
      {
        tipo: "paragrafo",
        trechos: [
          "E temos um canal no YouTube: ",
          { texto: "Duas em Porto", link: "https://www.youtube.com/@duasemporto" },
          ".",
        ],
      },
      { tipo: "instagram", url: "https://www.instagram.com/reel/DU6fKOtEpeO/" },
    ],
  },
  {
    slug: "passeio-parque-marinho-recife-de-fora-porto-seguro-bahia-brasil",
    titulo: "Passeio ao Parque Marinho Recife de Fora, em Porto Seguro",
    resumo: "Como funciona o passeio ao Parque Marinho do Recife de Fora, o que está incluso e quanto custa por pessoa.",
    data: "2024-07-08",
    capa: {
      src: "/img/blog/passeio-parque-marinho-recife-de-fora-porto-seguro-bahia-brasil/capa.jpg",
      largura: 940,
      altura: 788,
      alt: "Mergulho de snorkel entre peixes listrados na piscina natural do Recife de Fora",
    },
    urlAntiga: "https://duasemporto.com.br/passeio-parque-marinho-recife-de-fora-porto-seguro-bahia-brasil/",
    corpo: [
      {
        tipo: "paragrafo",
        trechos: [
          "O exuberante ",
          { texto: "Parque Municipal Marinho do Recife de Fora", negrito: true },
          " fica localizado na Cidade de Porto Seguro no extremo Sul da Bahia. Possui aproximadamente 17km² e abriga um precioso berçário de espécies marinhas da região, como: peixes coloridos, corais, esponjas, tartarugas, entre outras espécies incríveis, sendo que uma delas só existe aqui em Porto Seguro.",
        ],
      },
      {
        tipo: "paragrafo",
        trechos: [
          "São espécies endêmicas, por ser um ambiente de preservação o número de visitantes é limitado. Por isso sugerimos fazer a sua reserva com antecedência.",
        ],
      },
      { tipo: "titulo", texto: "Como funciona o passeio para o Recife de Fora?" },
      {
        tipo: "paragrafo",
        trechos: [
          "Iniciamos o passeio buscando você no hotel onde estiver hospedado (sendo Porto Seguro ou Praia de Coroa Vermelha em Santa Cruz Cabrália), após isso seguimos para o local onde realizamos o checkin, recebemos a pulseira de acesso, o Snorkel e Crocs que estão inclusos no passeio.",
        ],
      },
      {
        tipo: "paragrafo",
        trechos: [
          "Seguimos para o Pier Municipal de Porto Seguro, onde embarcamos em uma escuna dotada com todos os equipamentos exigidos pela Marinha e uma tripulação treinada para garantir seu conforto e segurança. São aproximadamente 50 minutos de viagem até o famoso e desejado ",
          { texto: "Recife de Fora", negrito: true },
        ],
      },
      {
        tipo: "paragrafo",
        trechos: [
          "Ficaremos aproximadamente 2h na plataforma, onde se pode mergulhar na piscina natural formada em sua superfície. Dentro da piscina você se sentirá como se estivesse em um imenso aquário natural, tendo contato com as espécies marinhas e com os protagonistas desses passeios, os famosos ",
          { texto: "peixinhos coloridos", negrito: true },
        ],
      },
      { tipo: "destaque", trechos: ["As saídas acontecem praticamente todos os dias e o horário é definido de acordo com a tábua de marés"] },
      { tipo: "titulo", texto: "Fizemos o passeio Recife de Fora em Porto Seguro" },
      { tipo: "video", youtube: "OojBYn-aR04", titulo: "Fizemos o passeio Recife de Fora em Porto Seguro" },
      { tipo: "titulo", texto: "Passeio Recife de Fora: qual o preço por pessoa?" },
      {
        tipo: "paragrafo",
        trechos: [
          "Os valores dos ",
          { texto: "passeios em Porto Seguro", link: "/#passeios" },
          " variam de acordo com a época do ano, por termos aqui baixa e alta temporada de verão.",
        ],
      },
      {
        tipo: "paragrafo",
        trechos: [
          "Estamos agora em Julho de 2026 onde o valor ",
          { texto: "Adulto Individual", negrito: true },
          " com desconto de R$ 200 por R$145 sem transfer",
          "\n",
          { texto: "Crianças", negrito: true },
          " de 6 a 8 anos R$ 115",
          "\n",
          { texto: "Inclui:", negrito: true },
          " Snorkel e Crocs",
          "\n",
          { texto: "Não Inclui:", negrito: true },
          " Refeições e Bebidas",
          "\n",
          { texto: "Embarque e Desembarque", negrito: true },
          " no Hotel onde estiverem hospedados (Em Porto ou Coroa)",
          "\n",
          { texto: "Horário:", negrito: true },
          " essa informação será de acordo com a data do passeio",
          "\n",
          { texto: "Tempo de Viagem até o recife:", negrito: true },
          " Aproximadamente 50 min",
          "\n",
          { texto: "Recomendamos", negrito: true },
          " roupas leves com roupa de banho por baixo, bonés/chapéu e bastante protetor solar.",
          "\n",
          "Caso você seja a pessoa que costuma ter enjoo, indicamos comer pouco nesse dia e tomar algum remédio para enjoo que esteja acostumado",
        ],
      },
      { tipo: "passeio", slug: "recife-de-fora" },
      {
        tipo: "destaque",
        trechos: [
          {
            texto: "Quer saber o valor atualizado desse passeio, tirar as dúvidas e garantir sua reserva? Estamos online no WhatsApp para te atender (Carla e Laura)",
            negrito: true,
          },
        ],
      },
      { tipo: "whatsapp", mensagem: "Oi! Vim pelo artigo do Recife de Fora e quero tirar uma dúvida." },
    ],
  },
  {
    slug: "fazenda-mae-tereza-santa-cruz-cabralia",
    titulo: "Fazenda Mãe Tereza Parque Ecológico: diversão e natureza em Santa Cruz Cabrália",
    resumo: "Lago, caiaque, tirolesa, cavalgada e churrasco uruguaio a 35 minutos de Porto Seguro, em Santa Cruz Cabrália.",
    data: "2023-04-20",
    capa: {
      src: "/img/blog/fazenda-mae-tereza-santa-cruz-cabralia/capa.jpg",
      largura: 986,
      altura: 698,
      alt: "Lago da Fazenda Mãe Tereza cercado de coqueiros, com a logo do parque",
    },
    urlAntiga: "https://duasemporto.com.br/fazenda-mae-tereza-santa-cruz-cabralia/",
    corpo: [
      {
        tipo: "paragrafo",
        trechos: [
          "A ",
          { texto: "Fazenda Mãe Tereza Parque Ecológico", link: "https://www.maetereza.com/parque" },
          " é um lugar incrível para quem busca contato com a natureza e muita diversão em Santa Cruz de Cabrália, Bahia. Localizada a ",
          { texto: "aproximadamente 35 minutos de carro de Porto Seguro", negrito: true },
          ", a fazenda oferece diversas opções de lazer para toda a família, bebidas geladas, ótimo atendimento e uma culinária típica de fazenda.",
        ],
      },
      {
        tipo: "paragrafo",
        trechos: [
          "Logo na entrada, é possível ver o redário, um lugar perfeito para tirar um cochilo após o almoço. Aliás, o churrasco uruguaio é um dos destaques do local e não pode ser deixado de experimentar.",
        ],
      },
      {
        tipo: "paragrafo",
        trechos: [
          "Um dos principais atrativos da Fazenda Mãe Tereza é o Lago delicioso, que possui uma piscina infantil com água filtrada e fundo de areia clara. Ao redor do lago, há mesas e quiosques onde é possível relaxar enquanto as crianças brincam com segurança.",
        ],
      },
      {
        tipo: "paragrafo",
        trechos: [
          "Outra opção de lazer são os caiaques, que já estão inclusos no ingresso e podem ser usados o dia inteiro. A fazenda conta com uma equipe bem treinada, inclusive de instrutores, para garantir a segurança de todos.",
        ],
      },
      {
        tipo: "paragrafo",
        trechos: [
          "A área infantil a criançada adora porque tem diversos brinquedos, até os adultos ficam com vontade de brincar. Já os mais aventureiros podem aproveitar na tirolesa, que oferece uma vista incrível da região.",
        ],
      },
      {
        tipo: "paragrafo",
        trechos: [
          "Para quem quer ter uma experiência com cavalos, a cavalgada é uma opção imperdível. E para quem quer explorar ainda mais a região, a fazenda oferece passeios de lancha pelo ",
          {
            texto: "Rio Camurugi",
            link: "https://www.google.com.br/maps/place/Rio+Camurugi/@-16.2774275,-39.0215796,15z/data=!3m1!4b1!4m6!3m5!1s0x736e99977e10997:0x5ad6056dd16e725c!8m2!3d-16.2774278!4d-39.0215796!16s%2Fg%2F11fptzb_t_",
          },
          ", que é simplesmente encantador.",
        ],
      },
      {
        tipo: "paragrafo",
        trechos: [
          "O almoço (churrasco uruguaio) e o consumo de bebidas não estão inclusos no ingresso, mas os preços são acessíveis e a comida é caseira e deliciosa. Para quem quiser consultar o cardápio está aqui abaixo",
          { texto: "(consulte com eles o cardápio atualizado)", negrito: true },
        ],
      },
      {
        tipo: "imagem",
        src: "/img/blog/fazenda-mae-tereza-santa-cruz-cabralia/cardapio.jpg",
        largura: 981,
        altura: 1050,
        alt: "Cardápio da Fazenda Mãe Tereza com petiscos, pratos e bebidas",
        legenda: "Cardápio de 2023. Confira com a fazenda o atualizado.",
      },
      {
        tipo: "paragrafo",
        trechos: [
          "A Fazenda Mãe Tereza Parque Ecológico é um paraíso que conta com uma equipe muito bem treinada para garantir a segurança e a diversão de todos os visitantes. Não deixe de incluir esse lugar em seu roteiro de viagem quando estiver em Santa Cruz de Cabrália.",
        ],
      },
      { tipo: "titulo", texto: "Qual o valor da entrada na Fazenda Mãe Tereza? Qual o preço do ingresso?" },
      { tipo: "paragrafo", trechos: ["Verificar valor do ingresso atualizado conosco no WhatsApp abaixo"] },
      { tipo: "whatsapp", mensagem: "Oi! Vim pelo artigo da Fazenda Mãe Tereza e quero saber o valor do ingresso." },
      { tipo: "titulo", texto: "Vlog: Fazenda Mãe Tereza, em Santa Cruz Cabrália" },
      { tipo: "video", youtube: "mFGpqJSY2rQ", titulo: "Fazenda Mãe Tereza 2023 | Santa Cruz de Cabrália | O que fazer em Porto Seguro Bahia" },
    ],
  },
  {
    slug: "hotel-estalagem-porto-seguro-bahia",
    titulo: "Hotel Estalagem, em Porto Seguro, Bahia",
    resumo: "O único hotel histórico de Porto Seguro, em frente ao Rio Buranhém e a 7 minutos do aeroporto. Fomos lá e gravamos tudo.",
    data: "2023-03-14",
    capa: {
      src: "/img/blog/hotel-estalagem-porto-seguro-bahia/capa.jpg",
      largura: 1599,
      altura: 899,
      alt: "Fachada azul do Hotel Estalagem, casarão histórico com placa na frente",
    },
    urlAntiga: "https://duasemporto.com.br/hotel-estalagem-porto-seguro-bahia/",
    corpo: [
      {
        tipo: "paragrafo",
        trechos: [
          "O ",
          { texto: "Hotel Estalagem Porto Seguro", negrito: true },
          " é o único hotel histórico da cidade e está localizado no histórico bairro Pacatá. Com sua fachada tombada pelo Patrimônio Histórico Artístico e Cultural, um dos melhores hotéis de ",
          { texto: "Porto Seguro Bahia", negrito: true },
          " fica em frente ao ",
          { texto: "Rio Buranhém", link: "https://pt.wikipedia.org/wiki/Rio_Buranh%C3%A9m" },
          ". Ali também somos presenteados com um magnífico pôr do sol, cheio de encantos naturais e poesia. Um cenário perfeito para temporadas de férias e finais de semana, seja em família ou sozinho!",
        ],
      },
      {
        tipo: "paragrafo",
        trechos: [
          "Para não ficar apenas em minhas palavras, fomos até o Hotel Estalagem pessoalmente e gravamos todos os detalhes para que você conheça antes de decidir pela reserva.",
        ],
      },
      {
        tipo: "paragrafo",
        trechos: [
          "Saímos do Aeroporto de Porto Seguro, percorremos 2,4km (em torno de 7 min de carro) até chegarmos no Hotel Estalagem Porto Seguro. A localização do Hotel Estalagem é ótima, você consegue ir caminhando para alguns dos principais Pontos Turísticos de Porto Seguro. Fica a alguns metros da Balsa que dá acesso a Arraial D’Ajuda, do famoso pôr do sol no Gallo Deck, da famosa Passarela do Álcool (agora Passarela do Descobrimento) e também do Centro de Porto.",
        ],
      },
      {
        tipo: "imagem",
        src: "/img/blog/hotel-estalagem-porto-seguro-bahia/mapa.jpg",
        largura: 653,
        altura: 421,
        alt: "Mapa com o caminho de 2,4 km do Aeroporto de Porto Seguro até o Hotel Estalagem",
        legenda: "Do aeroporto ao Hotel Estalagem: 2,4 km, uns 7 minutos de carro.",
      },
      {
        tipo: "paragrafo",
        trechos: [
          "Fique agora com o vídeo completo que gravamos no nosso canal do ",
          { texto: "YouTube Duas em Porto", link: "https://www.youtube.com/@duasemporto" },
          ", onde mostramos tudo sobre Porto Seguro Bahia Brasil.",
        ],
      },
      { tipo: "titulo", texto: "Onde se hospedar em Porto Seguro: hotel bom, barato e com piscina" },
      {
        tipo: "video",
        youtube: "gbpodarS60k",
        inicio: 322,
        titulo: "Onde se hospedar em Porto Seguro Bahia | Barato e com Piscina | Hotel Estalagem Porto Seguro",
      },
      { tipo: "titulo", texto: "O Hotel Estalagem no Booking" },
      {
        tipo: "paragrafo",
        trechos: [
          "Na página oficial do Hotel Estalagem no Booking é possível encontrar: informações e ",
          { texto: "preços", negrito: true },
          ", comodidades, mais de 334 avaliações positivas de hóspedes, endereço e disponibilidade de datas para sua reserva.",
        ],
      },
      {
        tipo: "botao",
        texto: "Ver o Hotel Estalagem no Booking",
        href: "https://www.booking.com/hotel/br/rede-empreendimentos-turisticos-ltda.xb.html?aid=7993452&no_rooms=1&group_adults=1&room1=A&label=botaoazulartigo140323",
      },
      {
        tipo: "paragrafo",
        trechos: [
          "O Hotel Estalagem Porto Seguro oferece quartos com ar-condicionado, Wi-Fi gratuito, café da manhã servido diariamente e piscina ao ar livre. A propriedade dispõe de jardim, lounge compartilhado e churrasqueira. A acomodação oferece serviço de quarto, recepção 24 horas e organização de passeios.",
        ],
      },
      {
        tipo: "paragrafo",
        trechos: [
          "Todos os quartos dispõem de TV de tela plana via satélite. Os quartos estão equipados com banheiro privativo com chuveiro, enquanto alguns quartos incluem varanda e outros também oferecem vista da piscina. Todos os quartos do Hotel Estalagem Porto Seguro incluem roupa de cama e toalhas.",
        ],
      },
      { tipo: "paragrafo", trechos: ["Hotel Estalagem Porto Seguro tem recebido hóspedes da Booking.com desde 22 de março de 2011"] },
      { tipo: "paragrafo", trechos: ["Nós, as Duas em Porto, esperamos que você tenha curtido esse artigo!"] },
      {
        tipo: "paragrafo",
        trechos: [
          "Te esperamos lá no nosso ",
          { texto: "Instagram", link: "https://www.instagram.com/duasemporto/" },
          " e ",
          { texto: "Canal do YouTube", link: "https://www.youtube.com/@duasemporto" },
          "!",
        ],
      },
    ],
  },
  {
    slug: "caraiva-bahia",
    titulo: "Caraíva, Bahia",
    resumo: "De Porto Seguro a Caraíva: a estrada, os preços, onde ficar e o que fazer à noite gastando pouco.",
    data: "2023-02-28",
    capa: { src: "/img/blog/caraiva-bahia/capa.jpg", largura: 1080, altura: 1080, alt: "Placa \"Caraíva meu amor\" iluminada à noite numa parede azul" },
    urlAntiga: "https://duasemporto.com.br/caraiva-bahia/",
    corpo: [
      {
        tipo: "paragrafo",
        trechos: [
          "Saímos de ",
          { texto: "Porto Seguro", negrito: true },
          " rumo a ",
          { texto: "Caraíva Bahia", negrito: true },
          ", uma viagem curta, média de 70km de distância e com duração de 2h20min. Mostramos tudo nesse vídeo pra você, como é a estrada de Caraíva, preços, onde se hospedar, lugares com preços acessíveis para comer e beber. E lógico que não podia faltar a mostrar o encanto de Caraíva durante a noite, mostramos o que fazer em Caraíva à noite para se divertir gastando pouco!",
        ],
      },
      { tipo: "titulo", texto: "Caraíva 2023: paraíso de dia e de noite" },
      { tipo: "video", youtube: "Wj7m2O8_m-k", inicio: 232, titulo: "CARAÍVA 2023 | Paraíso Dia e Noite | Porto Seguro Bahia Brasil" },
      { tipo: "passeio", slug: "caraiva" },
    ],
  },
];
