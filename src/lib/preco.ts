import { passeios } from "@/content/passeios";
import { pacotes } from "@/content/pacotes";
import { config } from "@/content/config";
import type { Faixa, Pacote, Passeio } from "@/content/tipos";
import { dentroDaTabela, diaMes, motivoIndisponivel, type ISO } from "./datas";
import { d, t, type Idioma } from "./i18n";

export const getPasseio = (slug: string) => passeios.find((p) => p.slug === slug);
export const getPacote = (slug: string) => pacotes.find((p) => p.slug === slug);

// ---------------------------------------------------------------------------
// Itens do roteiro

export type ItemPasseio = {
  id: string;
  tipo: "passeio";
  passeio: string;
  data: ISO;
  turno?: string;
  qtd: Record<string, number>;
  /** quantidade (crocs) ou 1/0 (transfer, almoço) */
  adicionais: Record<string, number>;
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

// ---------------------------------------------------------------------------
// Pacote: as faixas saem dos passeios que ele junta

/**
 * Adulto paga o preço do pacote. Criança paga a soma do preço de criança de cada
 * passeio, e o sinal é a soma dos sinais. A CONFIRMAR com as clientes: o material
 * delas só diz o valor por adulto.
 */
export function faixasDoPacote(pacote: Pacote): Faixa[] {
  const ps = pacote.passeios.map(getPasseio).filter(Boolean) as Passeio[];
  const soma = (id: string, campo: "preco" | "sinal") =>
    ps.reduce((s, p) => s + (p.faixas.find((f) => f.id === id)?.[campo] ?? 0), 0);
  const crianca = ps[0]?.faixas.find((f) => f.id === "crianca");
  const adulto = ps[0]?.faixas.find((f) => f.id === "adulto");
  const bebe = ps[0]?.faixas.find((f) => f.id === "bebe");
  const faixas: Faixa[] = [
    {
      id: "adulto",
      rotulo: adulto?.rotulo ?? { pt: "Adulto", en: "Adult", es: "Adulto" },
      detalhe: adulto?.detalhe,
      preco: pacote.precoAdulto,
      precoDe: soma("adulto", "preco"),
      sinal: soma("adulto", "sinal"),
      padrao: 2,
    },
  ];
  if (crianca) faixas.push({ ...crianca, preco: soma("crianca", "preco"), precoDe: undefined, sinal: soma("crianca", "sinal"), padrao: 0 });
  if (bebe) faixas.push({ ...bebe, padrao: 0 });
  return faixas;
}

// ---------------------------------------------------------------------------
// Cálculo

export type Linha = { id: string; rotulo: string; detalhe?: string; qtd: number; unit: number; total: number };
export type LinhaLocal = { id: string; rotulo: string; qtd: number; total: number | null; unidade?: string };

export type Calculo = {
  linhas: Linha[];
  adicionais: Linha[];
  local: LinhaLocal[];
  total: number;
  /** null = sinal combinado no WhatsApp (jet ski) */
  sinal: number | null;
  restante: number | null;
  totalLocal: number;
  pessoas: number;
  /** Data depois da tabela atual: valor não entra no total. */
  aConfirmar: boolean;
};

function pessoasDe(faixas: Faixa[], qtd: Record<string, number>): number {
  return faixas.reduce((s, f) => s + (qtd[f.id] ?? 0) * (f.pessoas ?? 1), 0);
}

export function calcularPasseio(
  p: Passeio,
  sel: { data?: ISO | null; qtd: Record<string, number>; adicionais: Record<string, number> },
  lang: Idioma,
): Calculo {
  const linhas: Linha[] = [];
  let total = 0;
  let sinal: number | null = 0;
  for (const f of p.faixas) {
    const q = sel.qtd[f.id] ?? 0;
    if (!q) continue;
    linhas.push({ id: f.id, rotulo: t(f.rotulo, lang), detalhe: t(f.detalhe, lang), qtd: q, unit: f.preco, total: q * f.preco });
    total += q * f.preco;
    if (f.sinal === null) sinal = null;
    else if (sinal !== null) sinal += q * f.sinal;
  }
  const pessoas = pessoasDe(p.faixas, sel.qtd);
  const pessoasPagantes = p.faixas.filter((f) => f.id !== "bebe").reduce((s, f) => s + (sel.qtd[f.id] ?? 0) * (f.pessoas ?? 1), 0);

  const adicionais: Linha[] = [];
  const local: LinhaLocal[] = [];
  let totalLocal = 0;
  for (const a of p.adicionais ?? []) {
    const v = sel.adicionais[a.id] ?? 0;
    if (!v) continue;
    let qtdA = 0;
    let valor: number | null = null;
    if (a.modo === "quantidade") {
      qtdA = v;
      valor = a.preco !== undefined ? a.preco * v : null;
    } else if (a.modo === "pessoas") {
      if (a.precoPorFaixa) {
        qtdA = pessoas;
        valor = Object.entries(a.precoPorFaixa).reduce((s, [fid, preco]) => s + (sel.qtd[fid] ?? 0) * preco, 0);
      } else {
        qtdA = pessoasPagantes;
        valor = a.preco !== undefined ? a.preco * pessoasPagantes : null;
      }
    } else {
      qtdA = 1;
      valor = null;
    }
    if (a.cobranca === "reserva") {
      adicionais.push({ id: a.id, rotulo: t(a.nome, lang), qtd: qtdA, unit: valor !== null && qtdA ? valor / qtdA : 0, total: valor ?? 0 });
      total += valor ?? 0;
    } else {
      local.push({ id: a.id, rotulo: t(a.nome, lang), qtd: qtdA, total: valor, unidade: t(a.unidade, lang) });
      totalLocal += valor ?? 0;
    }
  }

  const aConfirmar = !!sel.data && !dentroDaTabela(sel.data);
  return {
    linhas,
    adicionais,
    local,
    total,
    sinal,
    restante: sinal === null ? null : total - sinal,
    totalLocal,
    pessoas,
    aConfirmar,
  };
}

export function calcularPacote(
  pc: Pacote,
  sel: { datas: Record<string, ISO>; qtd: Record<string, number> },
  lang: Idioma,
): Calculo {
  const faixas = faixasDoPacote(pc);
  const linhas: Linha[] = [];
  let total = 0;
  let sinal = 0;
  for (const f of faixas) {
    const q = sel.qtd[f.id] ?? 0;
    if (!q) continue;
    linhas.push({ id: f.id, rotulo: t(f.rotulo, lang), detalhe: t(f.detalhe, lang), qtd: q, unit: f.preco, total: q * f.preco });
    total += q * f.preco;
    sinal += q * (f.sinal ?? 0);
  }
  const datas = Object.values(sel.datas);
  const aConfirmar = datas.some((dt) => dt > pc.validoAte);
  return { linhas, adicionais: [], local: [], total, sinal, restante: total - sinal, totalLocal: 0, pessoas: pessoasDe(faixas, sel.qtd), aConfirmar };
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

export type Erro = { campo: "chegada" | "data" | "turno" | "pessoas"; msg: string };

export function validarPasseio(
  p: Passeio,
  sel: { data?: ISO | null; turno?: string | null; qtd: Record<string, number> },
  ctx: { chegada: ISO | null; partida: ISO | null },
  lang: Idioma,
): Erro[] {
  const erros: Erro[] = [];
  if (!ctx.chegada) erros.push({ campo: "chegada", msg: d("erroChegada", lang) });
  if (!sel.data) erros.push({ campo: "data", msg: d("erroData", lang) });
  else if (motivoIndisponivel(p, sel.data, ctx.chegada, ctx.partida)) erros.push({ campo: "data", msg: d("erroDataInvalida", lang) });
  if (p.turnos?.length && !sel.turno) erros.push({ campo: "turno", msg: d("erroTurno", lang) });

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
    if (datas.some((x) => x > pc.validoAte)) erros.push({ campo: "data", msg: d("pacoteForaValidade", lang, { data: diaMes(pc.validoAte, lang) }) });
  }
  const adulto = { pt: "adulto", en: "adult", es: "adulto" }[lang];
  if (!(sel.qtd.adulto > 0)) erros.push({ campo: "pessoas", msg: d("erroExige", lang, { x: adulto }) });
  return erros;
}

// ---------------------------------------------------------------------------
// Preço "a partir de" para o card

export function precoAPartir(p: Passeio): { preco: number; precoDe?: number } {
  // Preço de quem "puxa" o passeio: adulto, ou a faixa que já vem marcada (mergulhador, quadriciclo, jet ski individual).
  const pagas = p.faixas.filter((f) => f.preco > 0);
  const base =
    p.faixas.find((f) => f.id === "adulto") ??
    p.faixas.find((f) => (f.padrao ?? 0) > 0 && f.preco > 0) ??
    [...pagas].sort((a, b) => a.preco - b.preco)[0];
  return { preco: base?.preco ?? 0, precoDe: base?.precoDe };
}

export const tabelaValidaAte = config.tabelaValidaAte;
