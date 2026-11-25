import { defineArrayMember, defineField, defineType } from "sanity";
import { TabelaValores } from "../TabelaValores";

// Tela de Valores: um documento só, com uma linha por passeio (ou por variação
// dele) e por pacote. A chave da linha é "<id do documento>:<linha>", com a linha
// "padrao", "sem"/"com" (transfer opcional) ou o id da faixa com valor próprio.
// A tabela que as clientes veem é o componente TabelaValores.

const valor = (name: string, title: string) => defineField({ name, title, type: "number", validation: (r) => r.min(0) });

export const precos = defineType({
  name: "precos",
  title: "Valores",
  type: "object",
  fields: [
    valor("valorPassado", "Valor passado (riscado)"),
    valor("adulto", "Adulto"),
    valor("crianca", "Criança"),
    valor("sinalAdulto", "Sinal adulto"),
    valor("sinalCrianca", "Sinal criança"),
  ],
});

export const linhaValores = defineType({
  name: "linhaValores",
  title: "Linha",
  type: "object",
  fields: [
    defineField({ name: "chave", title: "Passeio ou pacote", type: "string", readOnly: true }),
    defineField({ name: "normal", title: "Normal", type: "precos" }),
    defineField({ name: "alta", title: "Alta temporada", type: "precos" }),
  ],
  preview: { select: { title: "chave" } },
});

export const valores = defineType({
  name: "valores",
  title: "Valores",
  type: "document",
  fields: [
    defineField({
      name: "linhas",
      title: "Valores dos passeios e pacotes",
      type: "array",
      of: [defineArrayMember({ type: "linhaValores" })],
      components: { input: TabelaValores },
    }),
  ],
  preview: { prepare: () => ({ title: "Valores" }) },
});
