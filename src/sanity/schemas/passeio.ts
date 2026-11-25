import { defineArrayMember, defineField, defineType } from "sanity";

// Passeio do catálogo. Os campos seguem o tipo Passeio de src/content/tipos.ts.

export const opcoesComQuem = [
  { title: "Casal", value: "casal" },
  { title: "Família", value: "familia" },
  { title: "Com crianças", value: "criancas" },
  { title: "Amigos", value: "amigos" },
  { title: "Viagem solo", value: "solo" },
];

export const opcoesEstilo = [
  { title: "Praia", value: "praia" },
  { title: "Mar e barco", value: "mar" },
  { title: "Aventura", value: "aventura" },
  { title: "Cultura", value: "cultura" },
  { title: "Noite", value: "noite" },
];

export const opcoesPeriodo = [
  { title: "Dia inteiro (choca com qualquer passeio no mesmo dia)", value: "dia" },
  { title: "Meio período com horário variável (maré, data)", value: "meio" },
  { title: "Manhã", value: "manha" },
  { title: "Tarde", value: "tarde" },
  { title: "Noite (não choca com nada)", value: "noite" },
  { title: "Curto, como o jet ski (não choca com nada)", value: "curto" },
];

const diasDaSemana = [
  { title: "Domingo", value: 0 },
  { title: "Segunda", value: 1 },
  { title: "Terça", value: 2 },
  { title: "Quarta", value: 3 },
  { title: "Quinta", value: 4 },
  { title: "Sexta", value: 5 },
  { title: "Sábado", value: 6 },
];

const idCurto = (descricao: string) =>
  defineField({
    name: "id",
    title: "Identificador",
    type: "string",
    description: descricao,
    validation: (r) => r.required().regex(/^[a-z0-9-]+$/, { name: "minúsculas, números e hífen" }),
  });

export const faixa = defineType({
  name: "faixa",
  title: "Faixa de preço",
  type: "object",
  fields: [
    idCurto('Sem espaço nem acento: "adulto", "crianca", "maquina". Não mude depois de publicado.'),
    defineField({ name: "rotulo", title: "Nome", type: "textoI18n", validation: (r) => r.required() }),
    defineField({ name: "detalhe", title: "Linha de apoio", type: "textoI18n", description: '"6 anos ou mais", "2 a 5 anos", "até 2 adultos".' }),
    defineField({ name: "preco", title: "Preço por unidade (R$)", type: "number", description: "0 = grátis.", validation: (r) => r.required().min(0) }),
    defineField({ name: "precoDe", title: 'Preço "de", riscado (R$)', type: "number" }),
    defineField({ name: "sinal", title: "Sinal por unidade (R$)", type: "number", description: "Vazio = o sinal é combinado no WhatsApp." }),
    defineField({ name: "pessoas", title: "Pessoas por unidade", type: "number", description: "A máquina do quadriciclo leva 2. Vazio = 1." }),
    defineField({ name: "padrao", title: "Quantidade já marcada ao abrir", type: "number" }),
    defineField({ name: "max", title: "Quantidade máxima", type: "number" }),
  ],
  preview: { select: { title: "rotulo.pt", preco: "preco" }, prepare: ({ title, preco }) => ({ title, subtitle: `R$ ${preco ?? "?"}` }) },
});

export const adicional = defineType({
  name: "adicional",
  title: "Adicional",
  type: "object",
  fields: [
    idCurto('Sem espaço nem acento: "transfer", "crocs". Não mude depois de publicado.'),
    defineField({ name: "nome", title: "Nome", type: "textoI18n", validation: (r) => r.required() }),
    defineField({ name: "descricao", title: "Descrição", type: "textoI18n" }),
    defineField({
      name: "cobranca",
      title: "Cobrança",
      type: "string",
      options: {
        list: [
          { title: "Entra no total e no sinal", value: "reserva" },
          { title: "Pago direto no local", value: "local" },
        ],
        layout: "radio",
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "modo",
      title: "Quantidade",
      type: "string",
      options: {
        list: [
          { title: "Acompanha as pessoas do passeio", value: "pessoas" },
          { title: "A pessoa escolhe quantos", value: "quantidade" },
          { title: "Só marca que quer", value: "interesse" },
        ],
        layout: "radio",
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: "preco", title: "Preço por unidade (R$)", type: "number", description: "Vazio = valor informado no local." }),
    defineField({
      name: "precoPorFaixa",
      title: "Preço por faixa",
      description: "Quando o preço muda com a idade. Use o identificador da faixa.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "precoFaixa",
          fields: [
            defineField({ name: "faixa", title: "Identificador da faixa", type: "string", validation: (r) => r.required() }),
            defineField({ name: "preco", title: "Preço (R$)", type: "number", validation: (r) => r.required().min(0) }),
          ],
          preview: { select: { title: "faixa", subtitle: "preco" } },
        }),
      ],
    }),
    defineField({ name: "unidade", title: "Unidade do preço", type: "textoI18n", description: '"por pessoa", "o par".' }),
    defineField({ name: "padrao", title: "Já vem marcado", type: "boolean", initialValue: false }),
  ],
  preview: { select: { title: "nome.pt", subtitle: "cobranca" } },
});

export const turno = defineType({
  name: "turno",
  title: "Turno",
  type: "object",
  fields: [
    idCurto('"manha", "tarde".'),
    defineField({ name: "rotulo", title: "Nome", type: "textoI18n", validation: (r) => r.required() }),
    defineField({ name: "horario", title: "Horário", type: "textoI18n", validation: (r) => r.required() }),
    defineField({ name: "periodo", title: "Período", type: "string", options: { list: opcoesPeriodo }, validation: (r) => r.required() }),
  ],
  preview: { select: { title: "rotulo.pt", subtitle: "horario.pt" } },
});

export const passeio = defineType({
  name: "passeio",
  title: "Passeio",
  type: "document",
  groups: [
    { name: "geral", title: "Geral", default: true },
    { name: "agenda", title: "Dias e horários" },
    { name: "detalhes", title: "Detalhes" },
    { name: "precos", title: "Preços" },
    { name: "fotos", title: "Fotos" },
  ],
  fields: [
    defineField({ name: "nome", title: "Nome", type: "textoI18n", group: "geral", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Endereço",
      type: "slug",
      group: "geral",
      description: "A parte final do link do passeio. Não mude depois de publicado: quebra links já enviados.",
      options: { source: "nome.pt" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "nomeCurto", title: "Nome curto", type: "textoI18n", group: "geral", description: "Para a mensagem do WhatsApp e as listas: \"Trancoso\".", validation: (r) => r.required() }),
    defineField({ name: "resumo", title: "Resumo do card", type: "textoI18n", group: "geral", validation: (r) => r.required() }),
    defineField({ name: "descricao", title: "Descrição (parágrafos)", type: "listaI18n", group: "geral" }),
    defineField({ name: "comQuem", title: "Com quem", type: "array", group: "geral", of: [{ type: "string" }], options: { list: opcoesComQuem } }),
    defineField({ name: "estilo", title: "Estilo", type: "array", group: "geral", of: [{ type: "string" }], options: { list: opcoesEstilo }, description: "O primeiro define a cor do passeio no calendário e no roteiro." }),
    defineField({ name: "ordem", title: "Ordem no catálogo", type: "number", group: "geral", description: "Menor aparece primeiro.", validation: (r) => r.required() }),
    defineField({ name: "destaque", title: "Entre os mais procurados", type: "boolean", group: "geral", initialValue: false }),

    defineField({ name: "dias", title: "Dias em que sai", type: "array", group: "agenda", of: [{ type: "number" }], options: { list: diasDaSemana, layout: "grid" }, validation: (r) => r.required().min(1) }),
    defineField({ name: "observacaoDias", title: "Observação sobre os dias", type: "textoI18n", group: "agenda", description: '"depende da maré", "mínimo 2 pessoas".' }),
    defineField({ name: "periodo", title: "Quanto do dia ocupa", type: "string", group: "agenda", options: { list: opcoesPeriodo }, validation: (r) => r.required() }),
    defineField({ name: "turnos", title: "Turnos para escolher", type: "array", group: "agenda", of: [defineArrayMember({ type: "turno" })], description: "Só quando a pessoa escolhe o turno, como no quadriciclo." }),
    defineField({ name: "horario", title: "Horário", type: "textoI18n", group: "agenda", validation: (r) => r.required() }),
    defineField({ name: "horarioAConfirmar", title: "Horário exato combinado no WhatsApp", type: "boolean", group: "agenda", initialValue: false }),
    defineField({
      name: "embarque",
      title: "Embarque",
      type: "string",
      group: "agenda",
      options: {
        list: [
          { title: "Busca no hotel", value: "hotel" },
          { title: "Saída do Centro", value: "centro" },
          { title: "No local do passeio", value: "local" },
        ],
        layout: "radio",
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: "embarqueTexto", title: "Texto do embarque", type: "textoI18n", group: "agenda", validation: (r) => r.required() }),
    defineField({ name: "duracao", title: "Duração", type: "textoI18n", group: "agenda", description: '"Dia inteiro", "2h a 2h30".', validation: (r) => r.required() }),
    defineField({ name: "percurso", title: "Percurso", type: "textoI18n", group: "agenda" }),
    defineField({ name: "permanencia", title: "Permanência", type: "textoI18n", group: "agenda" }),

    defineField({ name: "paradas", title: "Roteiro do dia (paradas)", type: "listaI18n", group: "detalhes" }),
    defineField({ name: "inclui", title: "Inclui", type: "listaI18n", group: "detalhes" }),
    defineField({ name: "naoInclui", title: "Não inclui", type: "listaI18n", group: "detalhes" }),
    defineField({ name: "bomSaber", title: "Bom saber (regras e restrições)", type: "listaI18n", group: "detalhes" }),
    defineField({ name: "levar", title: "O que levar", type: "listaI18n", group: "detalhes" }),

    defineField({ name: "faixas", title: "Faixas de preço", type: "array", group: "precos", of: [defineArrayMember({ type: "faixa" })], validation: (r) => r.required().min(1) }),
    defineField({ name: "unidadePreco", title: 'Texto do "a partir de"', type: "textoI18n", group: "precos", description: '"por adulto", "por quadriciclo (2 adultos)".', validation: (r) => r.required() }),
    defineField({
      name: "regras",
      title: "Regras de quantidade",
      type: "object",
      group: "precos",
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: "minPessoas", title: "Mínimo de pessoas para sair", type: "number" }),
        defineField({
          name: "limite",
          title: "Faixa limitada por outra",
          type: "object",
          description: "Ex.: só 1 criança por máquina do quadriciclo.",
          fields: [
            defineField({ name: "faixa", title: "Faixa limitada", type: "string" }),
            defineField({ name: "porFaixa", title: "Limitada pela faixa", type: "string" }),
            defineField({ name: "razao", title: "Quantas por unidade", type: "number" }),
          ],
        }),
        defineField({ name: "exigeUma", title: "Exige pelo menos uma destas faixas", type: "array", of: [{ type: "string" }] }),
      ],
    }),
    defineField({ name: "adicionais", title: "Adicionais", type: "array", group: "precos", of: [defineArrayMember({ type: "adicional" })] }),

    defineField({
      name: "fotos",
      title: "Fotos",
      type: "array",
      group: "fotos",
      description: "A primeira é a capa do card.",
      of: [defineArrayMember({ type: "imagemComAlt" })],
      options: { layout: "grid" },
      validation: (r) => r.required().min(1),
    }),
  ],
  orderings: [{ title: "Ordem do catálogo", name: "ordem", by: [{ field: "ordem", direction: "asc" }] }],
  preview: { select: { title: "nome.pt", subtitle: "nomeCurto.pt", media: "fotos.0" } },
});
