import { pacotes, passeios } from "./catalogo";

export { passeios };
import type { FaixaComPreco, Pacote, Passeio, Precos, Temporada, Transfer } from "@/content/tipos";
import { motivoIndisponivel, temporadaDe, type ISO } from "./datas";
import { d, t, type Idioma } from "./i18n";

export const getPasseio = (slug: string) => passeios().find((p) => p.slug === slug);
export const getPacote = (slug: string) => pacotes().find((p) => p.slug === slug);

// ---------------------------------------------------------------------------
// Itens do roteiro

export type ItemPasseio = {
  id: string;
  tipo: "passeio";
  passeio: string;
  data: ISO;
  turno?: string;
  /** Só nos passeios com transfer opcional. */
  transfer?: Transfer;
  qtd: Record<string, number>;
};

export type ItemPacote = {
  id: string;
  tipo: "pacote";
  pacote: string;
  datas: Record<string, ISO>;
  qtd: Record<string, number>;
};

export type Item = ItemPasseio | ItemPacote;

/** Estilo principal do passeio (o primeiro da lista), para colorir o dia. */
export function estiloDe(slug: string) {
  return getPasseio(slug)?.estilo[0];
}

/** Para cada data ocupada no roteiro, o estilo do passeio daquele dia. */
export function diasOcupados(itens: Item[], ignorar?: string | null) {
  const mapa = new Map<ISO, NonNullable<ReturnType<typeof estiloDe>>>();
  for (const i of itens) {
    if (i.id === ignorar) continue;
    for (const x of datasDoItem(i)) {
      const e = estiloDe(x.passeio);
      if (e && !mapa.has(x.data)) mapa.set(x.data, e);
    }
  }
  return mapa;
}

/** Datas que o item ocupa, uma por passeio. */
export function datasDoItem(item: Item): { passeio: string; data: ISO }[] {
  if (item.tipo === "passeio") return [{ passeio: item.passeio, data: item.data }];
  return Object.entries(item.datas).map(([passeio, data]) => ({ passeio, data }));
}

// ---------------------------------------------------------------------------
// Moeda

export function brl(v: number): string {
  const inteiro = Number.isInteger(v);
  return `R$ ${v.toLocaleString("pt-BR", { minimumFractionDigits: inteiro ? 0 : 2, maximumFractionDigits: 2 })}`;
}

/** Valor passado só aparece riscado quando é maior que o valor de agora. */
export function riscado(f: { preco: number | null; precoDe?: number }): number | undefined {
  return f.precoDe !== undefined && f.preco !== null && f.precoDe > f.preco ? f.precoDe : undefined;
}

// ---------------------------------------------------------------------------
// Valores: saem da tela de Valores do Studio, por temporada

/** Linha de valores do passeio: "padrao", ou "sem"/"com" quando o transfer é opcional. */
function linhaDe(p: Passeio, transfer?: Transfer | null) {
  return p.transferOpcional ? (transfer ?? "sem") : "padrao";
}

export function faixasNaTemporada(p: Passeio, temporada: Temporada, transfer?: Transfer | null): FaixaComPreco[] {
  const tabela = p.valores[temporada] ?? {};
  const linha: Precos = tabela[linhaDe(p, transfer)] ?? {};
  return p.faixas.map((f): FaixaComPreco => {
    if (f.valor === "gratis") return { ...f, preco: 0, sinal: 0 };
    if (f.valor === "proprio") {
      const l = tabela[f.id] ?? {};
      return { ...f, preco: l.adulto ?? null, precoDe: l.valorPassado, sinal: l.sinalAdulto ?? null };
    }
    if (f.valor === "crianca") return { ...f, preco: linha.crianca ?? null, sinal: linha.sinalCrianca ?? null };
    return { ...f, preco: linha.adulto ?? null, precoDe: linha.valorPassado, sinal: linha.sinalAdulto ?? null };
  });
}

/** As faixas do passeio com o valor da data (normal ou alta) e do transfer escolhido. */
export function faixasNoDia(p: Passeio, data?: ISO | null, transfer?: Transfer | null): FaixaComPreco[] {
  return faixasNaTemporada(p, temporadaDe(data), transfer);
}

/** Pacote com várias datas: se uma delas cai na alta temporada, vale o valor de alta. */
export function temporadaDoPacote(datas: Record<string, ISO>): Temporada {
  return Object.values(datas).some((x) => temporadaDe(x) === "alta") ? "alta" : "normal";
}

/**
 * Faixas do pacote: adulto e criança têm o valor do pacote na tela de Valores; os
 * nomes e as idades vêm do primeiro passeio, e quem não paga também.
 */
export function faixasDoPacote(pacote: Pacote, temporada: Temporada = "normal"): FaixaComPreco[] {
  const base = getPasseio(pacote.passeios[0])?.faixas ?? [];
  const l = pacote.valores[temporada] ?? {};
  const adulto = base.find((f) => f.valor === "adulto");
  const crianca = base.find((f) => f.valor === "crianca");
  const gratis = base.find((f) => f.valor === "gratis");
  const faixas: FaixaComPreco[] = [
    {
      id: "adulto",
      rotulo: adulto?.rotulo ?? { pt: "Adulto", en: "Adult", es: "Adulto" },
      detalhe: adulto?.detalhe,
      valor: "adulto",
      preco: l.adulto ?? null,
      precoDe: l.valorPassado,
      sinal: l.sinalAdulto ?? null,
      padrao: 2,
    },
  ];
  if (crianca) faixas.push({ ...crianca, preco: l.crianca ?? null, sinal: l.sinalCrianca ?? null, padrao: 0 });
  if (gratis) faixas.push({ ...gratis, preco: 0, sinal: 0, padrao: 0 });
  return faixas;
}

// ---------------------------------------------------------------------------
// Cálculo

export type Linha = { id: string; rotulo: string; detalhe?: string; qtd: number; unit: number; total: number };

export type Calculo = {
  linhas: Linha[];
  total: number;
  /** null = sinal combinado no WhatsApp */
  sinal: number | null;
  restante: number | null;
  pessoas: number;
  /** Falta valor cadastrado para esta data: o item não entra no total. */
  aConfirmar: boolean;
  /** A data cai na alta temporada. */
  alta: boolean;
};

function pessoasDe(faixas: { id: string; pessoas?: number }[], qtd: Record<string, number>): number {
  return faixas.reduce((s, f) => s + (qtd[f.id] ?? 0) * (f.pessoas ?? 1), 0);
}

function calcular(faixas: FaixaComPreco[], qtd: Record<string, number>, alta: boolean, lang: Idioma): Calculo {
  const linhas: Linha[] = [];
  let total = 0;
  let sinal: number | null = 0;
  let aConfirmar = false;
  for (const f of faixas) {
    const q = qtd[f.id] ?? 0;
    if (!q) continue;
    const unit = f.preco ?? 0;
    if (f.preco === null) aConfirmar = true;
    linhas.push({ id: f.id, rotulo: t(f.rotulo, lang), detalhe: t(f.detalhe, lang), qtd: q, unit, total: q * unit });
    total += q * unit;
    if (f.sinal === null) sinal = null;
    else if (sinal !== null) sinal += q * f.sinal;
  }
  return { linhas, total, sinal, restante: sinal === null ? null : total - sinal, pessoas: pessoasDe(faixas, qtd), aConfirmar, alta };
}

export function calcularPasseio(
  p: Passeio,
  sel: { data?: ISO | null; transfer?: Transfer | null; qtd: Record<string, number> },
  lang: Idioma,
): Calculo {
  const temporada = temporadaDe(sel.data);
  return calcular(faixasNaTemporada(p, temporada, sel.transfer), sel.qtd, temporada === "alta", lang);
}

export function calcularPacote(pc: Pacote, sel: { datas: Record<string, ISO>; qtd: Record<string, number> }, lang: Idioma): Calculo {
  const temporada = temporadaDoPacote(sel.datas);
  return calcular(faixasDoPacote(pc, temporada), sel.qtd, temporada === "alta", lang);
}

export function calcularItem(item: Item, lang: Idioma): Calculo | null {
  if (item.tipo === "passeio") {
    const p = getPasseio(item.passeio);
    return p ? calcularPasseio(p, item, lang) : null;
  }
  const pc = getPacote(item.pacote);
  return pc ? calcularPacote(pc, item, lang) : null;
}

// ---------------------------------------------------------------------------
// Validação

export type Erro = { campo: "chegada" | "data" | "turno" | "transfer" | "pessoas"; msg: string };

export function validarPasseio(
  p: Passeio,
  sel: { data?: ISO | null; turno?: string | null; transfer?: Transfer | null; qtd: Record<string, number> },
  ctx: { chegada: ISO | null; partida: ISO | null },
  lang: Idioma,
): Erro[] {
  const erros: Erro[] = [];
  if (!ctx.chegada) erros.push({ campo: "chegada", msg: d("erroChegada", lang) });
  if (!sel.data) erros.push({ campo: "data", msg: d("erroData", lang) });
  else if (motivoIndisponivel(p, sel.data, ctx.chegada, ctx.partida)) erros.push({ campo: "data", msg: d("erroDataInvalida", lang) });
  if (p.turnos?.length && !sel.turno) erros.push({ campo: "turno", msg: d("erroTurno", lang) });
  if (p.transferOpcional && !sel.transfer) erros.push({ campo: "transfer", msg: d("erroTransfer", lang) });

  const r = p.regras ?? {};
  const pessoas = pessoasDe(p.faixas, sel.qtd);
  if (r.exigeUma?.length && !r.exigeUma.some((id) => (sel.qtd[id] ?? 0) > 0)) {
    const msg =
      r.exigeUma.length === 1
        ? d("erroExige", lang, { x: t(p.faixas.find((f) => f.id === r.exigeUma![0])?.rotulo, lang).toLowerCase() })
        : d("erroOpcao", lang);
    erros.push({ campo: "pessoas", msg });
  } else if (!r.exigeUma && !(sel.qtd.adulto > 0) && p.faixas.some((f) => f.id === "adulto")) {
    erros.push({ campo: "pessoas", msg: d("erroExige", lang, { x: t(p.faixas.find((f) => f.id === "adulto")!.rotulo, lang).toLowerCase() }) });
  }
  if (r.minPessoas && pessoas < r.minPessoas) erros.push({ campo: "pessoas", msg: d("erroMinimo", lang, { n: r.minPessoas }) });
  if (r.limite) {
    const a = sel.qtd[r.limite.faixa] ?? 0;
    const b = sel.qtd[r.limite.porFaixa] ?? 0;
    if (a > b * r.limite.razao) {
      const fa = p.faixas.find((f) => f.id === r.limite!.faixa);
      const fb = p.faixas.find((f) => f.id === r.limite!.porFaixa);
      erros.push({
        campo: "pessoas",
        msg: d("erroLimite", lang, { n: r.limite.razao, a: t(fa?.rotulo, lang).toLowerCase(), b: t(fb?.rotulo, lang).toLowerCase() }),
      });
    }
  }
  return erros;
}

export function validarPacote(
  pc: Pacote,
  sel: { datas: Record<string, ISO>; qtd: Record<string, number> },
  ctx: { chegada: ISO | null; partida: ISO | null },
  lang: Idioma,
): Erro[] {
  const erros: Erro[] = [];
  if (!ctx.chegada) erros.push({ campo: "chegada", msg: d("erroChegada", lang) });
  const datas = pc.passeios.map((s) => sel.datas[s]).filter(Boolean);
  if (datas.length < pc.passeios.length) erros.push({ campo: "data", msg: d("erroDatasPacote", lang) });
  else {
    if (new Set(datas).size < datas.length) erros.push({ campo: "data", msg: d("erroMesmoDia", lang) });
    const invalida = pc.passeios.some((s) => {
      const p = getPasseio(s);
      return !p || motivoIndisponivel(p, sel.datas[s], ctx.chegada, ctx.partida);
    });
    if (invalida) erros.push({ campo: "data", msg: d("erroDataInvalida", lang) });
  }
  const adulto = { pt: "adulto", en: "adult", es: "adulto" }[lang];
  if (!(sel.qtd.adulto > 0)) erros.push({ campo: "pessoas", msg: d("erroExige", lang, { x: adulto }) });
  return erros;
}

// ---------------------------------------------------------------------------
// Preço "a partir de" para o card

/** O menor entre o valor normal e o de alta: "a partir de" vale para qualquer data. */
function menor(opcoes: { preco: number | null; precoDe?: number }[]): { preco: number | null; precoDe?: number } {
  const validas = opcoes.filter((o) => o.preco !== null).sort((a, b) => a.preco! - b.preco!);
  const base = validas[0];
  return base ? { preco: base.preco, precoDe: riscado(base) } : { preco: null };
}

export function precoAPartir(p: Passeio): { preco: number | null; precoDe?: number } {
  // Preço de quem "puxa" o passeio: adulto, ou a faixa que já vem marcada (mergulhador, quadriciclo, jet ski individual).
  // Com transfer opcional, o "a partir de" é o sem transfer.
  const daTemporada = (temporada: Temporada) => {
    const faixas = faixasNaTemporada(p, temporada, "sem");
    const pagas = faixas.filter((f) => f.valor !== "gratis");
    return (
      faixas.find((f) => f.id === "adulto") ??
      faixas.find((f) => (f.padrao ?? 0) > 0 && f.valor !== "gratis") ??
      [...pagas].sort((a, b) => (a.preco ?? Infinity) - (b.preco ?? Infinity))[0] ?? { preco: null }
    );
  };
  return menor([daTemporada("normal"), daTemporada("alta")]);
}

export function precoPacote(pc: Pacote): { preco: number | null; precoDe?: number } {
  const op = (l?: Precos) => ({ preco: l?.adulto ?? null, precoDe: l?.valorPassado });
  return menor([op(pc.valores.normal), op(pc.valores.alta)]);
}
