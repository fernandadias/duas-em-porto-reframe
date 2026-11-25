import type { Pacote, Passeio, Texto } from "../../src/content/tipos";

// Formato da semente, de antes da tela de Valores (25/11/2026): o preço morava
// na faixa e o transfer do Recife de Fora era um adicional. O importador
// converte para o formato atual com scripts/valores-v1.ts.

export type FaixaV1 = {
  id: string;
  rotulo: Texto;
  detalhe?: Texto;
  preco: number;
  precoDe?: number;
  /** null = sinal combinado no WhatsApp. */
  sinal: number | null;
  pessoas?: number;
  padrao?: number;
  max?: number;
};

export type AdicionalV1 = {
  id: string;
  nome: Texto;
  descricao?: Texto;
  cobranca: "reserva" | "local";
  modo: "pessoas" | "quantidade" | "interesse";
  preco?: number;
  precoPorFaixa?: Record<string, number>;
  unidade?: Texto;
  padrao?: boolean;
};

export type PasseioV1 = Omit<Passeio, "faixas" | "valores" | "transferOpcional" | "semTransferTexto"> & {
  faixas: FaixaV1[];
  adicionais?: AdicionalV1[];
};

export type PacoteV1 = Omit<Pacote, "valores"> & { precoAdulto: number; validoAte: string };
