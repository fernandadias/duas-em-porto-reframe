import { defineArrayMember, defineField, defineType } from "sanity";

// Campos compartilhados. Os textos traduzidos têm o mesmo formato do site: { pt, en, es }.

const idiomas = [
  { name: "pt", title: "Português" },
  { name: "en", title: "English" },
  { name: "es", title: "Español" },
] as const;

/** Texto curto nos três idiomas, lado a lado. */
export const textoI18n = defineType({
  name: "textoI18n",
  title: "Texto",
  type: "object",
  options: { columns: 3 },
  fields: idiomas.map((l) =>
    defineField({
      name: l.name,
      title: l.title,
      type: "string",
      validation: (r) => (l.name === "pt" ? r.required().error("O texto em português é obrigatório.") : r),
    }),
  ),
});

/** Texto longo (parágrafo) nos três idiomas, um embaixo do outro. */
export const textoLongoI18n = defineType({
  name: "textoLongoI18n",
  title: "Texto",
  type: "object",
  fields: idiomas.map((l) =>
    defineField({
      name: l.name,
      title: l.title,
      type: "text",
      rows: 3,
      validation: (r) => (l.name === "pt" ? r.required().error("O texto em português é obrigatório.") : r),
    }),
  ),
});

/** Lista de itens nos três idiomas. Cada idioma tem a própria lista, na mesma ordem. */
export const listaI18n = defineType({
  name: "listaI18n",
  title: "Lista",
  type: "object",
  description: "Uma lista por idioma, na mesma ordem.",
  fields: idiomas.map((l) =>
    defineField({
      name: l.name,
      title: l.title,
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 2 })],
    }),
  ),
});

/** Imagem com texto alternativo, para quem usa leitor de tela. */
export const imagemComAlt = defineType({
  name: "imagemComAlt",
  title: "Imagem",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Descrição da imagem",
      type: "string",
      description: "O que aparece na foto, em uma frase. Lida por quem usa leitor de tela.",
    }),
  ],
});
