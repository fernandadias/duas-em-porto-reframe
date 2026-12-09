"use client";

// Studio do Sanity, embutido no site em /studio.
import { ptBRLocale } from "@sanity/locale-pt-br";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool, type StructureBuilder } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { LayoutComHeic } from "./src/sanity/heic";
import { tiposDeSchema, unicos } from "./src/sanity/schemas";

const idsUnicos = new Set<string>(unicos.map((u) => u.id));
const itemUnico = (S: StructureBuilder, u: (typeof unicos)[number]) =>
  S.listItem().title(u.titulo).id(u.id).schemaType(u.tipo).child(S.document().schemaType(u.tipo).documentId(u.id).title(u.titulo));
const tiposUnicos = new Set<string>(unicos.map((u) => u.tipo));

export default defineConfig({
  name: "duas-em-porto",
  title: "Duas em Porto",
  basePath: "/studio",
  projectId,
  dataset,
  schema: { types: tiposDeSchema },
  // Foto de iPhone (HEIC) vira JPG antes do upload: o Sanity não aceita HEIC.
  studio: { components: { layout: LayoutComHeic } },
  plugins: [
    structureTool({
      title: "Conteúdo",
      structure: (S) =>
        S.list()
          .title("Conteúdo")
          .items([
            S.listItem()
              .title("Passeios")
              .schemaType("passeio")
              .child(S.documentTypeList("passeio").title("Passeios").defaultOrdering([{ field: "ordem", direction: "asc" }])),
            S.documentTypeListItem("pacote").title("Pacotes"),
            // Valores logo abaixo do que eles precificam: passeios e pacotes.
            itemUnico(S, unicos.find((u) => u.id === "valores")!),
            S.documentTypeListItem("post").title("Blog"),
            S.documentTypeListItem("produtoDigital").title("Roteiro de 5 dias e outros guias"),
            S.divider(),
            S.listItem()
              .title("Políticas")
              .schemaType("politica")
              .child(S.documentTypeList("politica").title("Políticas").defaultOrdering([{ field: "ordem", direction: "asc" }])),
            ...unicos.filter((u) => u.id !== "valores").map((u) => itemUnico(S, u)),
          ]),
    }),
    ptBRLocale(),
    // Consultas GROQ direto no Studio, só para quem desenvolve.
    ...(process.env.NODE_ENV === "development" ? [visionTool({ defaultApiVersion: apiVersion })] : []),
  ],
  document: {
    // Os únicos não aparecem em "criar novo" e não podem ser apagados nem duplicados.
    newDocumentOptions: (anteriores, { creationContext }) =>
      creationContext.type === "global" ? anteriores.filter((t) => !tiposUnicos.has(t.templateId)) : anteriores,
    actions: (anteriores, { schemaType, documentId }) =>
      tiposUnicos.has(schemaType) || (documentId && idsUnicos.has(documentId))
        ? anteriores.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action))
        : anteriores,
  },
});
