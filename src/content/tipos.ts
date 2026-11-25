// Modelo de conteúdo. Cada tipo aqui vira um schema do Sanity na versão final;
// por enquanto o conteúdo mora em arquivos .ts com o mesmo formato.

export const IDIOMAS = ["pt", "en", "es"] as const;
export type Idioma = (typeof IDIOMAS)[number];

/** Campo de texto traduzido (no Sanity: objeto com um campo por idioma). */
export type Texto = Record<Idioma, string>;
/** Lista de itens traduzida (parágrafos, paradas, inclui...). */
export type Lista = Record<Idioma, string[]>;

/** Com quem a pessoa viaja. Um passeio pode estar em várias. */
export type ComQuem = "casal" | "familia" | "criancas" | "amigos" | "solo";
/** Que tipo de experiência é. Um passeio pode estar em várias. */
export type Estilo = "praia" | "mar" | "aventura" | "cultura" | "noite";

/**
 * Quanto do dia o passeio ocupa. Serve para avisar choque de horário no roteiro:
 * - "dia": dia inteiro (Trancoso, Caraíva). Choca com dia, meio, manhã e tarde.
 * - "meio": meio período em horário que varia (maré, data). Com outro meio
 *   período, pede para confirmar se encaixa.
 * - "manha" / "tarde": turno escolhido (quadriciclo).
 * - "noite" e "curto" (jet ski) não chocam com nada.
 */
export type Periodo = "dia" | "meio" | "manha" | "tarde" | "noite" | "curto";

/** De onde o passeio sai. */
export type Embarque = "hotel" | "centro" | "local";

/**
 * Faixa de preço. Normalmente é uma faixa de idade (adulto, criança, bebê), mas
 * também cobre quem não é "pessoa" (a máquina do quadriciclo, o jet ski duplo) e
 * quem participa de outro jeito (acompanhante que não mergulha).
 */
export type Faixa = {
  id: string;
  rotulo: Texto;
  /** Linha de apoio: "6 anos ou mais", "2 a 5 anos", "até 2 adultos". */
  detalhe?: Texto;
  /** Preço por unidade. 0 = grátis. */
  preco: number;
  /** Preço "de", que aparece riscado. */
  precoDe?: number;
  /** Sinal por unidade, pago via Pix para garantir a vaga. null = combinado no WhatsApp. */
  sinal: number | null;
  /** Quantas pessoas uma unidade representa (máquina do quadri = 2). Padrão 1. */
  pessoas?: number;
  /** Quantidade que já vem marcada ao abrir o passeio. */
  padrao?: number;
  max?: number;
};

/**
 * Adicional do passeio. "reserva" entra no total e no sinal; "local" é pago
 * direto no lugar (aluguel de crocs, almoço) e aparece separado no resumo,
 * para a pessoa saber antes e para elas saberem o que a pessoa quer.
 */
export type Adicional = {
  id: string;
  nome: Texto;
  descricao?: Texto;
  cobranca: "reserva" | "local";
  /**
   * Como a quantidade é definida:
   * - "pessoas": acompanha as pessoas do passeio (transfer do Recife)
   * - "quantidade": a pessoa escolhe quantos (pares de crocs)
   * - "interesse": só marca que quer (almoço com preço no local)
   */
  modo: "pessoas" | "quantidade" | "interesse";
  /** Preço por unidade. Sem preço = valor informado no local. */
  preco?: number;
  /** Preço por faixa, quando muda com a idade (modo "pessoas"). */
  precoPorFaixa?: Record<string, number>;
  /** Unidade do preço para exibir: "por pessoa", "o par". */
  unidade?: Texto;
  /** Já vem marcado. */
  padrao?: boolean;
};

export type Turno = {
  id: string;
  rotulo: Texto;
  horario: Texto;
  periodo: Periodo;
};

export type Passeio = {
  slug: string;
  nome: Texto;
  /** Nome curto para mensagem e listas ("Trancoso"). */
  nomeCurto: Texto;
  /** Uma ou duas linhas para o card. */
  resumo: Texto;
  /** Parágrafos da página do passeio. */
  descricao: Lista;
  comQuem: ComQuem[];
  estilo: Estilo[];
  /** Ordem no catálogo (menor primeiro). */
  ordem: number;
  /** Aparece entre os mais procurados. */
  destaque?: boolean;

  /** Dias da semana em que sai: 0 = domingo ... 6 = sábado. */
  dias: number[];
  /** Observação sobre os dias ("depende da maré", "mínimo 2 pessoas"). */
  observacaoDias?: Texto;
  periodo: Periodo;
  /** Quando existe escolha de turno (quadriciclo: manhã ou tarde). */
  turnos?: Turno[];
  horario: Texto;
  /** O horário exato só é combinado no WhatsApp (maré, data). */
  horarioAConfirmar?: boolean;
  embarque: Embarque;
  embarqueTexto: Texto;
  /** Duração para o card: "Dia inteiro", "2h a 2h30". */
  duracao: Texto;
  percurso?: Texto;
  permanencia?: Texto;

  paradas: Lista;
  inclui: Lista;
  naoInclui: Lista;
  /** Regras e restrições: idade, gestantes, calçado. */
  bomSaber: Lista;
  /** Recomendações: o que levar, como se preparar. */
  levar: Lista;

  faixas: Faixa[];
  /** Texto do preço "a partir de" no card, quando não é por adulto. */
  unidadePreco: Texto;
  regras?: {
    /** Mínimo de pessoas para sair (Jaqueira: 2). */
    minPessoas?: number;
    /** Faixa limitada por outra: criança do quadri só vai entre 2 adultos, uma por máquina. */
    limite?: { faixa: string; porFaixa: string; razao: number };
    /** Exige pelo menos uma unidade destas faixas (adulto, máquina, jet ski). */
    exigeUma?: string[];
  };
  adicionais?: Adicional[];

  /** Caminhos em /public. A primeira é a capa. */
  fotos: string[];
};

export type Pacote = {
  slug: string;
  nome: Texto;
  /** Linha de apoio do pacote: "3 passeios em 3 dias". O nome de campanha fica em `nome`. */
  apelido: Texto;
  resumo: Texto;
  /** Slugs dos passeios, na ordem sugerida. */
  passeios: string[];
  precoAdulto: number;
  /** Último dia em que um passeio do pacote pode acontecer (AAAA-MM-DD). */
  validoAte: string;
  inclui: Lista;
  imagem: string;
};

export type SecaoPolitica = {
  id: string;
  titulo: Texto;
  itens: Lista;
};

/**
 * Trecho de texto corrido do blog. No Sanity: span do Portable Text, com as marcas
 * de link e negrito. "\n" é quebra de linha. Link que começa com "/" é interno.
 */
export type Trecho = string | { texto: string; link?: string; negrito?: boolean };

/** Bloco do corpo de um post. No Sanity: o array do Portable Text, com tipos próprios. */
export type BlocoPost =
  | { tipo: "paragrafo"; trechos: Trecho[] }
  | { tipo: "destaque"; trechos: Trecho[] }
  | { tipo: "titulo"; texto: string }
  | { tipo: "lista"; itens: Trecho[][] }
  | { tipo: "imagem"; src: string; largura: number; altura: number; alt: string; legenda?: string }
  | { tipo: "video"; youtube: string; titulo: string; inicio?: number }
  | { tipo: "instagram"; url: string }
  /** Botão do WhatsApp, com a mensagem que já vai escrita. */
  | { tipo: "whatsapp"; mensagem: string }
  /** Botão para fora do site (Booking, por exemplo). */
  | { tipo: "botao"; texto: string; href: string }
  /** Card de um passeio do catálogo, com preço e link para reservar. */
  | { tipo: "passeio"; slug: string };

/** Post do blog. Só em português nesta versão. */
export type Post = {
  slug: string;
  titulo: string;
  /** Uma ou duas frases: vai na lista do blog e na descrição para busca. */
  resumo: string;
  /** AAAA-MM-DD. */
  data: string;
  capa: { src: string; largura: number; altura: number; alt: string };
  /** Endereço no WordPress, para o redirecionamento 301 quando o site novo entrar no domínio. */
  urlAntiga: string;
  corpo: BlocoPost[];
};

/** Passo do "Como funcionam os passeios?" da home. No Sanity: lista ordenável dentro da home. */
export type PassoComoFunciona = {
  id: string;
  /** Nome do ícone (FontAwesome) em components/Icone.tsx. */
  icone: string;
  titulo: Texto;
  /** A frase de destaque logo abaixo do título. */
  resumo: Texto;
  itens: Lista;
  /** Itens com número (1, 2, 3...), quando são etapas em ordem. */
  numerado?: boolean;
};

/** Imagem com medida, para o next/image não pular o layout. */
export type ImagemMedida = { src: string; largura: number; altura: number; alt: string };

/**
 * Produto digital vendido fora do WhatsApp (checkout na Kiwify). Só em português.
 * No Sanity: documento "produtoDigital", um por produto.
 */
export type ProdutoDigital = {
  slug: string;
  /** Nome do produto como aparece no checkout e no aviso legal. */
  nome: string;
  marca: ImagemMedida;
  titulo: string;
  subtitulo: string;
  texto: string;
  mockup: ImagemMedida;
  faixa: ImagemMedida;
  /** Link do checkout, sem o parâmetro src (o site acrescenta um por botão). */
  checkout: string;
  preco: { de: number; por: number; parcelas: number; valorParcela: number };
  formasPagamento: string;
  garantias: { icone: string; titulo: string }[];
  comoChega: string[];
  oQueE: string;
  paginas: string;
  inclui: string[];
  incluiFrase: string;
  suporte: { titulo: string; texto: string; frase: string; foto: ImagemMedida };
  bonus: { titulo: string; texto: string; valor: number }[];
  depoimento: { texto: string; nome: string; profissao: string; foto: ImagemMedida };
  prints: ImagemMedida[];
  paraQuem: string[];
  naoPara: string[];
  paraQuemFrase: string;
  oferta: string;
  garantiaTexto: string;
  faq: { pergunta: string; resposta: string }[];
  aviso: string;
  direitos: string;
  /** Endereço no WordPress, para o redirecionamento 301 na versão final. */
  urlAntiga: string;
};

/** Configuração geral (documento único no Sanity). */
export type Configuracao = {
  /** Número que recebe o roteiro, só dígitos com DDI. */
  whatsapp: string;
  whatsappExibicao: string;
  /** A tabela de preços vale para passeios até esta data (AAAA-MM-DD). */
  tabelaValidaAte: string;
  /** Até que horas dá para reservar o passeio do dia seguinte (HH:MM). */
  limiteVespera: string;
  passeioNoDiaDaChegada: boolean;
  instagram: string | null;
  cadastur: ImagemMedida;
};

export type Socia = { nome: string | null; frase: Texto | null; foto: string | null };

export type QuemSomos = {
  foto: string | null;
  fotoAlt: Texto;
  fotoCredito: Texto;
  socias: Socia[];
  parceiros: string[];
};

export type Depoimento = {
  nome: string | null;
  /** Passeio ou origem: "Praia do Espelho e Trancoso", "pelo Instagram". */
  contexto: Texto;
  texto: Texto;
  destaque?: boolean;
};

export type ProvaSocial = { depoimentos: Depoimento[]; prints: ImagemMedida[] };

/** O que os componentes do navegador precisam para calcular preço, datas e a mensagem. */
export type Catalogo = { passeios: Passeio[]; pacotes: Pacote[]; config: Configuracao };
