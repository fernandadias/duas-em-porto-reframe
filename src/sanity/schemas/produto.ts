import { defineArrayMember, defineField, defineType } from "sanity";
import { opcoesIcone } from "./outros";

// Produto digital (guia vendido na Kiwify). Só em português, como o guia.

const lista = (name: string, title: string, description?: string) =>
  defineField({ name, title, description, type: "array", of: [defineArrayMember({ type: "text", rows: 2 })] });

export const produtoDigital = defineType({
  name: "produtoDigital",
  title: "Produto digital",
  type: "document",
  groups: [
    { name: "topo", title: "Topo e preço", default: true },
    { name: "conteudo", title: "O que vem" },
    { name: "prova", title: "Depoimentos" },
    { name: "duvidas", title: "Dúvidas e avisos" },
  ],
  fields: [
    defineField({ name: "nome", title: "Nome do produto", type: "string", group: "topo", description: "Como aparece no checkout e no aviso legal.", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Endereço", type: "slug", group: "topo", options: { source: "titulo" }, validation: (r) => r.required() }),
    defineField({ name: "titulo", title: "Título", type: "string", group: "topo", validation: (r) => r.required() }),
    defineField({ name: "subtitulo", title: "Subtítulo", type: "text", rows: 2, group: "topo" }),
    defineField({ name: "texto", title: "Texto de apoio", type: "text", rows: 3, group: "topo" }),
    defineField({ name: "marca", title: "Logo do produto", type: "imagemComAlt", group: "topo" }),
    defineField({ name: "mockup", title: "Mockup", type: "imagemComAlt", group: "topo", validation: (r) => r.required() }),
    defineField({ name: "faixa", title: "Colagem de fotos", type: "imagemComAlt", group: "topo" }),
    defineField({ name: "checkout", title: "Link do checkout (Kiwify)", type: "url", group: "topo", description: "Sem o ?src=: o site acrescenta um por botão.", validation: (r) => r.required() }),
    defineField({
      name: "preco",
      title: "Preço",
      type: "object",
      group: "topo",
      options: { columns: 2 },
      fields: [
        defineField({ name: "de", title: 'Preço "de" (R$)', type: "number" }),
        defineField({ name: "por", title: "Preço à vista (R$)", type: "number", validation: (r) => r.required() }),
        defineField({ name: "parcelas", title: "Número de parcelas", type: "number" }),
        defineField({ name: "valorParcela", title: "Valor da parcela (R$)", type: "number" }),
      ],
    }),
    defineField({ name: "formasPagamento", title: "Formas de pagamento", type: "string", group: "topo" }),
    defineField({
      name: "garantias",
      title: "Garantias (embaixo do preço)",
      type: "array",
      group: "topo",
      of: [
        defineArrayMember({
          type: "object",
          name: "garantia",
          fields: [
            defineField({ name: "icone", title: "Ícone", type: "string", options: { list: opcoesIcone } }),
            defineField({ name: "titulo", title: "Texto", type: "string" }),
          ],
          preview: { select: { title: "titulo", subtitle: "icone" } },
        }),
      ],
    }),

    { ...lista("comoChega", "Como chega até você (passos)"), group: "conteudo" },
    defineField({ name: "oQueE", title: "O que é", type: "text", rows: 3, group: "conteudo" }),
    defineField({ name: "paginas", title: "O que tem nas páginas", type: "text", rows: 3, group: "conteudo" }),
    { ...lista("inclui", "O que você vai receber"), group: "conteudo" },
    defineField({ name: "incluiFrase", title: "Frase do que vem", type: "text", rows: 2, group: "conteudo" }),
    defineField({
      name: "suporte",
      title: "Suporte",
      type: "object",
      group: "conteudo",
      fields: [
        defineField({ name: "titulo", title: "Título", type: "string" }),
        defineField({ name: "texto", title: "Texto", type: "text", rows: 3 }),
        defineField({ name: "frase", title: "Frase das duas", type: "text", rows: 2 }),
        defineField({ name: "foto", title: "Foto", type: "imagemComAlt" }),
      ],
    }),
    defineField({
      name: "bonus",
      title: "Bônus",
      type: "array",
      group: "conteudo",
      of: [
        defineArrayMember({
          type: "object",
          name: "bonusItem",
          fields: [
            defineField({ name: "titulo", title: "Título", type: "string" }),
            defineField({ name: "texto", title: "Texto", type: "text", rows: 2 }),
            defineField({ name: "valor", title: 'Valor "de" (R$)', type: "number" }),
          ],
          preview: { select: { title: "titulo", subtitle: "valor" } },
        }),
      ],
    }),
    { ...lista("paraQuem", "Pra quem é"), group: "conteudo" },
    { ...lista("naoPara", "Pra quem não é"), group: "conteudo" },
    defineField({ name: "paraQuemFrase", title: "Frase depois do pra quem é", type: "text", rows: 2, group: "conteudo" }),
    defineField({ name: "oferta", title: "O que a oferta inclui (bloco final)", type: "string", group: "conteudo" }),
    defineField({ name: "garantiaTexto", title: "Texto da garantia", type: "text", rows: 3, group: "conteudo" }),

    defineField({
      name: "depoimento",
      title: "Depoimento",
      type: "object",
      group: "prova",
      fields: [
        defineField({ name: "texto", title: "Frase", type: "text", rows: 2 }),
        defineField({ name: "nome", title: "Nome", type: "string" }),
        defineField({ name: "profissao", title: "Profissão", type: "string" }),
        defineField({ name: "foto", title: "Foto", type: "imagemComAlt" }),
      ],
    }),
    defineField({ name: "prints", title: "Prints de depoimento", type: "array", group: "prova", of: [defineArrayMember({ type: "imagemComAlt" })], options: { layout: "grid" } }),

    defineField({
      name: "faq",
      title: "Dúvidas frequentes",
      type: "array",
      group: "duvidas",
      of: [
        defineArrayMember({
          type: "object",
          name: "pergunta",
          fields: [
            defineField({ name: "pergunta", title: "Pergunta", type: "string" }),
            defineField({ name: "resposta", title: "Resposta", type: "text", rows: 3 }),
          ],
          preview: { select: { title: "pergunta", subtitle: "resposta" } },
        }),
      ],
    }),
    defineField({ name: "aviso", title: "Aviso (guia digital)", type: "text", rows: 2, group: "duvidas" }),
    defineField({ name: "direitos", title: "Direitos autorais", type: "text", rows: 2, group: "duvidas" }),
    defineField({ name: "urlAntiga", title: "Endereço no site antigo", type: "url", group: "duvidas", readOnly: true }),
  ],
  preview: { select: { title: "titulo", subtitle: "nome", media: "mockup" } },
});
