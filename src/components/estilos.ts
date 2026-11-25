// Classes compartilhadas. Fica fora de módulo "use client" de propósito:
// constante exportada de arquivo "use client" chega como `undefined` num
// componente de servidor (era o bug do botão sem estilo na home).
export const botao = {
  primario:
    "inline-flex items-center justify-center gap-2 rounded-full bg-verde px-6 font-semibold text-white transition-colors hover:bg-verde-2 disabled:bg-tinta-3/40",
  secundario:
    "inline-flex items-center justify-center gap-2 rounded-full border border-linha-forte bg-papel px-6 font-semibold text-tinta transition-colors hover:border-tinta/40 hover:bg-areia",
  whats:
    "inline-flex items-center justify-center gap-2 rounded-full bg-[#157a43] px-6 font-semibold text-white transition-colors hover:bg-[#106636]",
};
