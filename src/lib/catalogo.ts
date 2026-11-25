// Catálogo em memória: passeios, pacotes e configuração, vindos do Sanity.
//
// No servidor, carregarCatalogo() (src/sanity/conteudo.ts) busca e registra.
// No navegador, o <CatalogoProvider> do layout registra a mesma cópia. Assim as
// funções de preço, datas e mensagem continuam síncronas nos dois lados.
import type { Catalogo, Configuracao } from "@/content/tipos";

let atual: Catalogo | null = null;

export function registrarCatalogo(c: Catalogo) {
  atual = c;
}

function catalogo(): Catalogo {
  if (!atual) throw new Error("Catálogo não carregado: chame carregarCatalogo() no servidor ou use o CatalogoProvider.");
  return atual;
}

export const passeios = () => catalogo().passeios;
export const pacotes = () => catalogo().pacotes;

/** Configuração geral. Lê do catálogo registrado na hora do acesso. */
export const config: Configuracao = new Proxy({} as Configuracao, {
  get: (_, chave) => catalogo().config[chave as keyof Configuracao],
});
