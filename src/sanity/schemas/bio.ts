import { defineArrayMember, defineField, defineType } from "sanity";

// Link na bio (/bio): um documento só, com os botões em ordem. O botão de
// WhatsApp abre o formulário rápido (nome, pessoas, chegada) antes do WhatsApp.

export const opcoesIconeBio = [
  { title: "WhatsApp", value: "whatsapp" },
  { title: "Guarda-sol (passeios)", value: "umbrella-beach" },
  { title: "Rota (pacotes)", value: "route" },
  { title: "Livro (guia)", value: "livro" },
  { title: "Carro (locadora)", value: "car" },
  { title: "Barco", value: "sailboat" },
  { title: "Etiqueta (promoção)", value: "tag" },
  { title: "Calendário", value: "calendar-days" },
  { title: "Coração", value: "heart" },
  { title: "Globo (site)", value: "globe" },
];

export const botaoBio = defineType({
  name: "botaoBio",
  title: "Botão",
  type: "object",
  fields: [
    defineField({ name: "titulo", title: "Título", type: "textoI18n", validation: (r) => r.required() }),
    defineField({ name: "subtitulo", title: "Linha de apoio", type: "textoI18n", description: '"Online das 9h às 20h", "Catálogo com preços e datas".' }),
    defineField({ name: "icone", title: "Ícone", type: "string", options: { list: opcoesIconeBio }, validation: (r) => r.required() }),
    defineField({
      name: "acao",
      title: "O que o botão faz",
      type: "string",
      options: {
        list: [
          { title: "Abre o formulário e depois o WhatsApp", value: "whatsapp" },
          { title: "Abre um link", value: "link" },
        ],
        layout: "radio",
      },
      initialValue: "link",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "link",
      title: "Link",
      type: "string",
      description: 'Página do site começando com "/" (ex.: "/#passeios", "/roteiro-de-5-dias") ou um endereço completo (https://...).',
      hidden: ({ parent }) => (parent as { acao?: string } | undefined)?.acao === "whatsapp",
      validation: (r) =>
        r.custom((link, ctx) => {
          if ((ctx.parent as { acao?: string } | undefined)?.acao === "whatsapp") return true;
          if (!link) return "Informe o link.";
          return /^(\/|https?:\/\/)/.test(link) ? true : 'Comece com "/" ou "https://".';
        }),
    }),
    defineField({ name: "destaque", title: "Destaque (botão verde, maior)", type: "boolean", initialValue: false }),
  ],
  preview: { select: { title: "titulo.pt", subtitle: "subtitulo.pt" } },
});

export const linkNaBio = defineType({
  name: "linkNaBio",
  title: "Link na bio",
  type: "document",
  fields: [
    defineField({ name: "foto", title: "Foto", type: "imagemComAlt", description: "Vazia: usa a foto de Quem somos." }),
    defineField({ name: "titulo", title: "Nome", type: "textoI18n", validation: (r) => r.required() }),
    defineField({ name: "subtitulo", title: "Linha de apoio", type: "textoI18n" }),
    defineField({ name: "botoes", title: "Botões, em ordem", type: "array", of: [defineArrayMember({ type: "botaoBio" })], validation: (r) => r.required().min(1) }),
    defineField({
      name: "redes",
      title: "Redes sociais",
      type: "object",
      description: "Link completo do perfil. Vazio: o ícone não aparece.",
      fields: [
        defineField({ name: "instagram", title: "Instagram", type: "url" }),
        defineField({ name: "tiktok", title: "TikTok", type: "url" }),
        defineField({ name: "youtube", title: "YouTube", type: "url" }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Link na bio" }) },
});
