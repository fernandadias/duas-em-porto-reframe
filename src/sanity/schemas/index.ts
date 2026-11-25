import { imagemComAlt, listaI18n, textoI18n, textoLongoI18n } from "./campos";
import { comoFunciona, configuracao, pacote, politica, provaSocial, quemSomos } from "./outros";
import { adicional, faixa, passeio, turno } from "./passeio";
import { post } from "./post";
import { produtoDigital } from "./produto";

export const tiposDeSchema = [
  textoI18n,
  textoLongoI18n,
  listaI18n,
  imagemComAlt,
  faixa,
  adicional,
  turno,
  passeio,
  pacote,
  politica,
  configuracao,
  quemSomos,
  provaSocial,
  comoFunciona,
  post,
  produtoDigital,
];

/** Documentos que existem uma vez só, com id fixo. */
export const unicos = [
  { tipo: "configuracao", id: "configuracao", titulo: "Configuração geral" },
  { tipo: "quemSomos", id: "quemSomos", titulo: "Quem somos" },
  { tipo: "provaSocial", id: "provaSocial", titulo: "Prova social" },
  { tipo: "comoFunciona", id: "comoFunciona", titulo: "Como funcionam os passeios" },
] as const;
