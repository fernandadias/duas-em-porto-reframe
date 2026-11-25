import type { Texto } from "./tipos";

// Bloco "quem somos". No Sanity vira um documento único.
// Nome, frase e foto das sócias: LUGAR RESERVADO, pedir às clientes.
// Enquanto for null, o site mostra o espaço marcado como pendente.

export type Socia = {
  nome: string | null;
  frase: Texto | null;
  foto: string | null;
};

export const sobre = {
  /** Foto das duas juntas. null = lugar reservado. */
  foto: null as string | null,
  socias: [
    { nome: null, frase: null, foto: null },
    { nome: null, frase: null, foto: null },
  ] as Socia[],
  /** Parceiros citados na política de passeios do site atual. */
  parceiros: ["Costa Bahia", "Brasil Quadri", "Porto Adventure", "Porto Quadri", "Porto Dive", "Luanda", "Cia do Mar"],
};
