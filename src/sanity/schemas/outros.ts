import { defineArrayMember, defineField, defineType } from "sanity";

// Pacotes, políticas e os documentos únicos (configuração, quem somos, prova
// social, como funcionam).

/** "2026-12-20" vira "20/12/2026" na lista do Studio. */
const dataBR = (iso?: string) => (iso ? iso.split("-").reverse().join("/") : "?");

const slug = (source: string) =>
  defineField({
    name: "slug",
    title: "Endereço",
    type: "slug",
    description: "A parte final do link. Não mude depois de publicado.",
    options: { source },
    validation: (r) => r.required(),
  });

export const pacote = defineType({
  name: "pacote",
  title: "Pacote",
  type: "document",
  description: "Os valores do pacote ficam em Valores, no menu.",
  fields: [
    defineField({ name: "nome", title: "Nome de campanha", type: "textoI18n", validation: (r) => r.required() }),
    slug("nome.pt"),
    defineField({ name: "apelido", title: "Linha de apoio", type: "textoI18n", description: '"3 passeios em 3 dias".' }),
    defineField({ name: "resumo", title: "Resumo", type: "textoI18n", validation: (r) => r.required() }),
    defineField({
      name: "passeios",
      title: "Passeios, na ordem sugerida",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "passeio" }] })],
      validation: (r) => r.required().min(2),
    }),
    defineField({ name: "inclui", title: "Inclui", type: "listaI18n" }),
    defineField({ name: "imagem", title: "Imagem", type: "imagemComAlt", validation: (r) => r.required() }),
  ],
  preview: { select: { title: "nome.pt", subtitle: "apelido.pt", media: "imagem" } },
});

export const politica = defineType({
  name: "politica",
  title: "Política",
  type: "document",
  fields: [
    defineField({ name: "titulo", title: "Título", type: "textoI18n", validation: (r) => r.required() }),
    defineField({
      name: "id",
      title: "Identificador",
      type: "string",
      description: 'Usado nos links da página de políticas: "cancelamento", "chuva". Não mude depois de publicado.',
      validation: (r) => r.required().regex(/^[a-z0-9-]+$/, { name: "minúsculas, números e hífen" }),
    }),
    defineField({ name: "ordem", title: "Ordem", type: "number", validation: (r) => r.required() }),
    defineField({ name: "itens", title: "Itens", type: "listaI18n" }),
  ],
  orderings: [{ title: "Ordem", name: "ordem", by: [{ field: "ordem", direction: "asc" }] }],
  preview: { select: { title: "titulo.pt", subtitle: "id" } },
});

export const configuracao = defineType({
  name: "configuracao",
  title: "Configuração geral",
  type: "document",
  fields: [
    defineField({ name: "whatsapp", title: "WhatsApp que recebe o roteiro", type: "string", description: "Só números, com 55 e o DDD: 5573991917230.", validation: (r) => r.required().regex(/^\d{12,13}$/, { name: "só números" }) }),
    defineField({ name: "whatsappExibicao", title: "WhatsApp como aparece no site", type: "string", description: "(73) 99191-7230", validation: (r) => r.required() }),
    defineField({
      name: "altaTemporada",
      title: "Alta temporada",
      type: "array",
      description:
        'Nestes períodos valem os valores de alta temporada (em Valores). O site avisa quando a alta começa. Data sem valor de alta cadastrado aparece como "valor a confirmar".',
      of: [
        defineArrayMember({
          type: "object",
          name: "periodoAlta",
          title: "Período",
          fields: [
            defineField({ name: "inicio", title: "Início", type: "date", options: { dateFormat: "DD/MM/YYYY" }, validation: (r) => r.required() }),
            defineField({
              name: "fim",
              title: "Fim (este dia ainda é alta)",
              type: "date",
              options: { dateFormat: "DD/MM/YYYY" },
              validation: (r) =>
                r.required().custom((fim, ctx) => {
                  const inicio = (ctx.parent as { inicio?: string } | undefined)?.inicio;
                  return !fim || !inicio || fim >= inicio ? true : "O fim vem depois do início.";
                }),
            }),
          ],
          preview: {
            select: { inicio: "inicio", fim: "fim" },
            prepare: ({ inicio, fim }) => ({ title: `${dataBR(inicio)} a ${dataBR(fim)}` }),
          },
        }),
      ],
    }),
    defineField({
      name: "diasBloqueados",
      title: "Dias sem passeios",
      type: "array",
      description: "Ninguém consegue marcar passeio nestes dias, como 31/12. Eles aparecem riscados no calendário.",
      of: [defineArrayMember({ type: "date", options: { dateFormat: "DD/MM/YYYY" } })],
    }),
    defineField({ name: "limiteVespera", title: "Reserva para o dia seguinte até", type: "string", description: "Horário no formato 20:00.", validation: (r) => r.required().regex(/^\d{2}:\d{2}$/, { name: "HH:MM" }) }),
    defineField({ name: "passeioNoDiaDaChegada", title: "Aceitar passeio no dia da chegada", type: "boolean", initialValue: false }),
    defineField({ name: "instagram", title: "Instagram (link)", type: "url" }),
    defineField({ name: "cadastur", title: "Certificado Cadastur", type: "imagemComAlt", validation: (r) => r.required() }),
  ],
  preview: { prepare: () => ({ title: "Configuração geral" }) },
});

export const quemSomos = defineType({
  name: "quemSomos",
  title: "Quem somos",
  type: "document",
  fields: [
    defineField({ name: "foto", title: "Foto das duas", type: "image", options: { hotspot: true } }),
    defineField({ name: "fotoAlt", title: "Descrição da foto", type: "textoI18n" }),
    defineField({ name: "fotoCredito", title: "Crédito da foto", type: "textoI18n" }),
    defineField({
      name: "socias",
      title: "As duas",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "socia",
          fields: [
            defineField({ name: "nome", title: "Nome", type: "string" }),
            defineField({ name: "frase", title: "Frase dela", type: "textoLongoI18n" }),
            defineField({ name: "foto", title: "Foto", type: "image", options: { hotspot: true } }),
          ],
          preview: { select: { title: "nome", subtitle: "frase.pt" } },
        }),
      ],
    }),
    defineField({ name: "parceiros", title: "Parceiros citados", type: "array", of: [{ type: "string" }] }),
  ],
  preview: { prepare: () => ({ title: "Quem somos" }) },
});

export const provaSocial = defineType({
  name: "provaSocial",
  title: "Prova social",
  type: "document",
  fields: [
    defineField({
      name: "depoimentos",
      title: "Frases de clientes",
      description: "A home mostra a que estiver marcada como destaque.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "depoimento",
          fields: [
            defineField({ name: "nome", title: "Primeiro nome", type: "string", description: "Vazio quando o nome está tarjado no print." }),
            defineField({ name: "contexto", title: "Passeio ou origem", type: "textoI18n", description: '"Praia do Espelho e Trancoso".' }),
            defineField({ name: "texto", title: "Frase", type: "textoLongoI18n", validation: (r) => r.required() }),
            defineField({ name: "destaque", title: "Destaque na home", type: "boolean", initialValue: false }),
          ],
          preview: { select: { title: "texto.pt", subtitle: "nome" } },
        }),
      ],
    }),
    defineField({ name: "prints", title: "Prints (carrossel)", type: "array", of: [defineArrayMember({ type: "imagemComAlt" })], options: { layout: "grid" } }),
  ],
  preview: { prepare: () => ({ title: "Prova social" }) },
});

export const opcoesIcone = [
  { title: "Livro (catálogo)", value: "livro" },
  { title: "WhatsApp", value: "whatsapp" },
  { title: "Van", value: "van" },
  { title: "Pagamento", value: "pagamento" },
  { title: "Placa (destino)", value: "placa" },
  { title: "Calendário", value: "calendar-days" },
  { title: "Raio (imediato)", value: "raio" },
  { title: "Escudo (garantia)", value: "shield-heart" },
  { title: "Conversa (suporte)", value: "comments" },
  { title: "Cadeado (segurança)", value: "cadeado" },
  { title: "Praia", value: "umbrella-beach" },
  { title: "Barco", value: "sailboat" },
];

export const comoFunciona = defineType({
  name: "comoFunciona",
  title: "Como funcionam os passeios",
  type: "document",
  fields: [
    defineField({
      name: "passos",
      title: "Passos",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "passo",
          fields: [
            defineField({ name: "id", title: "Identificador", type: "string", validation: (r) => r.required() }),
            defineField({ name: "icone", title: "Ícone", type: "string", options: { list: opcoesIcone }, validation: (r) => r.required() }),
            defineField({ name: "titulo", title: "Título", type: "textoI18n", validation: (r) => r.required() }),
            defineField({ name: "resumo", title: "Frase de destaque", type: "textoI18n", validation: (r) => r.required() }),
            defineField({ name: "itens", title: "Itens", type: "listaI18n" }),
            defineField({ name: "numerado", title: "Itens com número (etapas em ordem)", type: "boolean", initialValue: false }),
          ],
          preview: { select: { title: "titulo.pt", subtitle: "resumo.pt" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Como funcionam os passeios" }) },
});
