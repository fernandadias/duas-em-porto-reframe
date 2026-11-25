import { defineArrayMember, defineField, defineType } from "sanity";

// Post do blog. O corpo é Portable Text: parágrafo, intertítulo, destaque e lista,
// com negrito e link, mais blocos próprios para imagem, vídeo, Instagram,
// WhatsApp, botão externo e card de passeio. Só em português nesta versão.

export const post = defineType({
  name: "post",
  title: "Post do blog",
  type: "document",
  fields: [
    defineField({ name: "titulo", title: "Título", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Endereço",
      type: "slug",
      options: { source: "titulo" },
      description: "Não mude depois de publicado: quebra links já compartilhados.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "resumo", title: "Resumo", type: "text", rows: 2, description: "Uma ou duas frases: aparece na lista do blog e na busca do Google.", validation: (r) => r.required().max(220) }),
    defineField({ name: "data", title: "Data", type: "date", validation: (r) => r.required() }),
    defineField({ name: "capa", title: "Capa", type: "imagemComAlt", validation: (r) => r.required() }),
    defineField({
      name: "corpo",
      title: "Texto",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Parágrafo", value: "normal" },
            { title: "Intertítulo", value: "h2" },
            { title: "Destaque", value: "destaque" },
          ],
          lists: [{ title: "Lista", value: "bullet" }],
          marks: {
            decorators: [{ title: "Negrito", value: "strong" }],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  defineField({
                    name: "href",
                    title: "Endereço",
                    type: "string",
                    description: 'Link de fora (https://...) ou de uma página do site, começando com "/": /#passeios.',
                    validation: (r) => r.required(),
                  }),
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          name: "imagem",
          title: "Imagem",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Descrição da imagem", type: "string" }),
            defineField({ name: "legenda", title: "Legenda", type: "string" }),
          ],
        }),
        defineArrayMember({
          type: "object",
          name: "video",
          title: "Vídeo do YouTube",
          fields: [
            defineField({ name: "youtube", title: "Código do vídeo", type: "string", description: "O que vem depois de watch?v= no link do YouTube.", validation: (r) => r.required() }),
            defineField({ name: "titulo", title: "Título do vídeo", type: "string" }),
            defineField({ name: "inicio", title: "Começar em (segundos)", type: "number" }),
          ],
          preview: { select: { title: "titulo", subtitle: "youtube" }, prepare: ({ title, subtitle }) => ({ title: title || "Vídeo do YouTube", subtitle }) },
        }),
        defineArrayMember({
          type: "object",
          name: "instagram",
          title: "Link do Instagram",
          fields: [defineField({ name: "url", title: "Link do post ou reel", type: "url", validation: (r) => r.required() })],
          preview: { select: { subtitle: "url" }, prepare: ({ subtitle }) => ({ title: "Instagram", subtitle }) },
        }),
        defineArrayMember({
          type: "object",
          name: "whatsapp",
          title: "Botão do WhatsApp",
          fields: [defineField({ name: "mensagem", title: "Mensagem que já vai escrita", type: "string", validation: (r) => r.required() })],
          preview: { select: { subtitle: "mensagem" }, prepare: ({ subtitle }) => ({ title: "Botão do WhatsApp", subtitle }) },
        }),
        defineArrayMember({
          type: "object",
          name: "botao",
          title: "Botão para fora do site",
          fields: [
            defineField({ name: "texto", title: "Texto do botão", type: "string", validation: (r) => r.required() }),
            defineField({ name: "href", title: "Link", type: "url", validation: (r) => r.required() }),
          ],
          preview: { select: { title: "texto", subtitle: "href" } },
        }),
        defineArrayMember({
          type: "object",
          name: "cardPasseio",
          title: "Card de passeio",
          fields: [defineField({ name: "passeio", title: "Passeio", type: "reference", to: [{ type: "passeio" }], validation: (r) => r.required() })],
          preview: { select: { title: "passeio.nome.pt", media: "passeio.fotos.0" }, prepare: ({ title, media }) => ({ title: `Card: ${title ?? "passeio"}`, media }) },
        }),
      ],
    }),
    defineField({ name: "urlAntiga", title: "Endereço no site antigo", type: "url", description: "Para redirecionar quando o site novo entrar no domínio.", readOnly: true }),
  ],
  orderings: [{ title: "Mais recentes", name: "data", by: [{ field: "data", direction: "desc" }] }],
  preview: { select: { title: "titulo", subtitle: "data", media: "capa" } },
});
