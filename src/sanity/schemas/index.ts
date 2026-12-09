import { imagemComAlt, listaI18n, textoI18n, textoLongoI18n } from "./campos";
import { comoFunciona, configuracao, pacote, politica, provaSocial, quemSomos } from "./outros";
import { faixa, passeio, turno } from "./passeio";
import { botaoBio, linkNaBio } from "./bio";
import { post } from "./post";
import { produtoDigital } from "./produto";
import { linhaValores, precos, valores } from "./valores";

export const tiposDeSchema = [
  textoI18n,
  textoLongoI18n,
  listaI18n,
  imagemComAlt,
  faixa,
  turno,
  passeio,
  pacote,
  precos,
  linhaValores,
  valores,
  politica,
  configuracao,
  quemSomos,
  provaSocial,
  comoFunciona,
  post,
  produtoDigital,
  botaoBio,
  linkNaBio,
];

/** Documentos que existem uma vez só, com id fixo. */
export const unicos = [
  { tipo: "valores", id: "valores", titulo: "Valores" },
  { tipo: "configuracao", id: "configuracao", titulo: "Configuração geral" },
  { tipo: "quemSomos", id: "quemSomos", titulo: "Quem somos" },
  { tipo: "provaSocial", id: "provaSocial", titulo: "Prova social" },
  { tipo: "comoFunciona", id: "comoFunciona", titulo: "Como funcionam os passeios" },
  { tipo: "linkNaBio", id: "linkNaBio", titulo: "Link na bio" },
] as const;
