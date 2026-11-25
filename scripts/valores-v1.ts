// Converte o formato antigo (preço dentro da faixa, transfer como adicional) para
// o atual (linhas da tela de Valores). Usado pelo importador e pela migração de
// 25/11/2026. Só conhece a temporada normal: a alta começa vazia, para as
// clientes preencherem.
import type { Precos, Texto, ValorDaFaixa } from "../src/content/tipos";

type FaixaAntiga = { id: string; preco?: number | null; precoDe?: number | null; sinal?: number | null };
export type LinhaNova = { chave: string; normal: Precos };

/** Faixas que não se chamam adulto ou criança mas usam essas colunas. */
const OUTRAS: Record<string, ValorDaFaixa> = { maquina: "adulto", mergulhador: "adulto", acompanhante: "crianca" };

export function valorDaFaixa(f: FaixaAntiga): ValorDaFaixa {
  if (!f.preco) return "gratis";
  if (f.id === "adulto" || f.id === "crianca") return f.id;
  return OUTRAS[f.id] ?? "proprio";
}

/** Tira os campos vazios: vazio na tela de Valores tem significado (a confirmar, sinal combinado). */
function limpar(p: Record<string, number | null | undefined>): Precos {
  return Object.fromEntries(Object.entries(p).filter(([, v]) => typeof v === "number")) as Precos;
}
const somar = (a?: number, b?: number) => (a === undefined ? undefined : a + (b ?? 0));

/** Onde encontra quem vai sem transfer, no Recife de Fora. */
export const SEM_TRANSFER_RECIFE: Texto = {
  pt: "Direto ao embarque, no Centro",
  en: "Straight to the boat, downtown",
  es: "Directo al embarque, en el Centro",
};

export function linhasDoPasseio(id: string, faixas: FaixaAntiga[], transfer?: { adulto?: number; crianca?: number }): LinhaNova[] {
  const ad = faixas.find((f) => valorDaFaixa(f) === "adulto");
  const cr = faixas.find((f) => valorDaFaixa(f) === "crianca");
  const linhas: LinhaNova[] = [];
  if (ad || cr) {
    const base = limpar({ valorPassado: ad?.precoDe, adulto: ad?.preco, crianca: cr?.preco, sinalAdulto: ad?.sinal, sinalCrianca: cr?.sinal });
    if (transfer) {
      // O transfer somava no total e não mexia no sinal.
      linhas.push({ chave: `${id}:sem`, normal: base });
      linhas.push({
        chave: `${id}:com`,
        normal: limpar({ ...base, valorPassado: undefined, adulto: somar(base.adulto, transfer.adulto), crianca: somar(base.crianca, transfer.crianca) }),
      });
    } else {
      linhas.push({ chave: `${id}:padrao`, normal: base });
    }
  }
  for (const f of faixas.filter((x) => valorDaFaixa(x) === "proprio")) {
    linhas.push({ chave: `${id}:${f.id}`, normal: limpar({ valorPassado: f.precoDe, adulto: f.preco, sinalAdulto: f.sinal }) });
  }
  return linhas;
}

/**
 * Pacote: o adulto pagava o preço do pacote; criança e sinal eram a soma dos
 * passeios, e o valor riscado era a soma dos adultos. Agora tudo fica escrito.
 */
export function linhaDoPacote(id: string, precoAdulto: number | undefined, faixasDosPasseios: FaixaAntiga[][]): LinhaNova {
  const soma = (fid: string, campo: "preco" | "sinal") => faixasDosPasseios.reduce((s, fs) => s + (fs.find((f) => f.id === fid)?.[campo] ?? 0), 0);
  return {
    chave: `${id}:padrao`,
    normal: limpar({
      valorPassado: soma("adulto", "preco"),
      adulto: precoAdulto,
      crianca: soma("crianca", "preco"),
      sinalAdulto: soma("adulto", "sinal"),
      sinalCrianca: soma("crianca", "sinal"),
    }),
  };
}

/** Transfer antigo do passeio (adicional "transfer" com preço por faixa), se tinha. */
export function transferAntigo(adicionais?: { id: string; precoPorFaixa?: Record<string, number> | { faixa: string; preco: number }[] }[]) {
  const a = adicionais?.find((x) => x.id === "transfer");
  if (!a) return undefined;
  const por = Array.isArray(a.precoPorFaixa) ? Object.fromEntries(a.precoPorFaixa.map((x) => [x.faixa, x.preco])) : (a.precoPorFaixa ?? {});
  return { adulto: por.adulto, crianca: por.crianca };
}
