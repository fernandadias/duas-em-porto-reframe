// Datas sempre como texto "AAAA-MM-DD" (sem fuso). Só vira Date para calcular.
import { config } from "./catalogo";
import type { Passeio, Temporada } from "@/content/tipos";
import { locais, type Idioma } from "./i18n";

export type ISO = string;

export function paraDate(iso: ISO): Date {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d, 12); // meio-dia evita pulo de fuso
}

export function paraISO(dt: Date): ISO {
  const a = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const d = String(dt.getDate()).padStart(2, "0");
  return `${a}-${m}-${d}`;
}

export function somarDias(iso: ISO, n: number): ISO {
  const dt = paraDate(iso);
  dt.setDate(dt.getDate() + n);
  return paraISO(dt);
}

export function diaDaSemana(iso: ISO): number {
  return paraDate(iso).getDay();
}

export function hojeISO(): ISO {
  return paraISO(new Date());
}

/** "sáb., 10/01" */
export function dataCurta(iso: ISO, lang: Idioma): string {
  const dt = paraDate(iso);
  const sem = new Intl.DateTimeFormat(locais[lang], { weekday: "short" }).format(dt).replace(".", "");
  const dia = new Intl.DateTimeFormat(locais[lang], { day: "2-digit", month: "2-digit" }).format(dt);
  return `${sem}, ${dia}`;
}

/** "sábado, 10/01" para a mensagem: claro e sem ambiguidade. */
export function dataMensagem(iso: ISO, lang: Idioma): string {
  const dt = paraDate(iso);
  const sem = new Intl.DateTimeFormat(locais[lang], { weekday: "long" }).format(dt);
  const dia = new Intl.DateTimeFormat(locais[lang], { day: "2-digit", month: "2-digit" }).format(dt);
  return `${sem.charAt(0).toUpperCase()}${sem.slice(1)}, ${dia}`;
}

/** "10 de janeiro" */
export function dataLonga(iso: ISO, lang: Idioma): string {
  return new Intl.DateTimeFormat(locais[lang], { day: "numeric", month: "long" }).format(paraDate(iso));
}

/** "19/12" */
export function diaMes(iso: ISO, lang: Idioma): string {
  return new Intl.DateTimeFormat(locais[lang], { day: "2-digit", month: "2-digit" }).format(paraDate(iso));
}

export function nomeMes(ano: number, mes: number, lang: Idioma): string {
  const s = new Intl.DateTimeFormat(locais[lang], { month: "long", year: "numeric" }).format(new Date(ano, mes, 1, 12));
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Iniciais dos dias da semana, começando no domingo. */
export function iniciaisSemana(lang: Idioma): string[] {
  const f = new Intl.DateTimeFormat(locais[lang], { weekday: "narrow" });
  // 2026-11-01 é domingo
  return Array.from({ length: 7 }, (_, i) => f.format(new Date(2026, 10, 1 + i, 12)));
}

/** "Todos os dias", "Segunda a sábado", "Seg, qua e sex" */
export function textoDias(dias: number[], lang: Idioma): string {
  const ord = [...dias].sort((a, b) => a - b);
  const todos = { pt: "Todos os dias", en: "Every day", es: "Todos los días" };
  if (ord.length === 7) return todos[lang];
  const longo = new Intl.DateTimeFormat(locais[lang], { weekday: "long" });
  const nome = (d: number) => longo.format(new Date(2026, 10, 1 + d, 12));
  const seq = ord.every((d, i) => i === 0 || d === ord[i - 1] + 1);
  if (seq && ord.length >= 4) {
    const a = { pt: "a", en: "to", es: "a" }[lang];
    const s = `${nome(ord[0])} ${a} ${nome(ord[ord.length - 1])}`;
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  const lf = new Intl.ListFormat(locais[lang], { style: "long", type: "conjunction" });
  const s = lf.format(ord.map(nome));
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * Primeiro dia em que dá para marcar passeio, levando em conta:
 * - nunca no dia da chegada (política: os passeios pedem dias inteiros livres);
 * - reserva para amanhã só até o horário limite de hoje.
 */
export function primeiraData(chegada: ISO | null, agora = new Date()): ISO {
  const hoje = paraISO(agora);
  const [h, m] = config.limiteVespera.split(":").map(Number);
  const passouLimite = agora.getHours() * 60 + agora.getMinutes() >= h * 60 + m;
  let primeira = somarDias(hoje, passouLimite ? 2 : 1);
  if (chegada) {
    const aposChegada = config.passeioNoDiaDaChegada ? chegada : somarDias(chegada, 1);
    if (aposChegada > primeira) primeira = aposChegada;
  }
  return primeira;
}

/** Última data possível: a véspera da partida, quando a pessoa informou. */
export function ultimaData(partida: ISO | null): ISO | null {
  return partida ? somarDias(partida, -1) : null;
}

export type MotivoIndisponivel = "dia-da-semana" | "antes" | "depois" | "bloqueado" | null;

/** Dia sem nenhum passeio (Configuração geral > Dias sem passeios). */
export function diaBloqueado(iso: ISO): boolean {
  return config.diasBloqueados.includes(iso);
}

/** Dias sem passeio daqui para a frente, em ordem, para a legenda do calendário. */
export function proximosBloqueados(hoje = hojeISO()): ISO[] {
  return config.diasBloqueados.filter((x) => x >= hoje).sort();
}

export function motivoIndisponivel(
  passeio: Pick<Passeio, "dias">,
  iso: ISO,
  chegada: ISO | null,
  partida: ISO | null,
  agora = new Date(),
): MotivoIndisponivel {
  if (iso < primeiraData(chegada, agora)) return "antes";
  const ultima = ultimaData(partida);
  if (ultima && iso > ultima) return "depois";
  if (diaBloqueado(iso)) return "bloqueado";
  if (!passeio.dias.includes(diaDaSemana(iso))) return "dia-da-semana";
  return null;
}

export function dataDisponivel(
  passeio: Pick<Passeio, "dias">,
  iso: ISO,
  chegada: ISO | null,
  partida: ISO | null,
): boolean {
  return motivoIndisponivel(passeio, iso, chegada, partida) === null;
}

/** Próxima data em que o passeio sai, a partir do primeiro dia possível. */
export function proximaSaida(passeio: Pick<Passeio, "dias">, chegada: ISO | null, partida: ISO | null): ISO | null {
  let iso = primeiraData(chegada);
  for (let i = 0; i < 60; i++) {
    if (dataDisponivel(passeio, iso, chegada, partida)) return iso;
    iso = somarDias(iso, 1);
  }
  return null;
}

// ---------------------------------------------------------------------------
// Alta temporada: os valores de alta valem pela data do passeio.

export function periodoAlta(iso: ISO): { inicio: ISO; fim: ISO } | null {
  return config.altaTemporada.find((p) => iso >= p.inicio && iso <= p.fim) ?? null;
}

/** Sem data escolhida, vale a temporada normal. */
export function temporadaDe(iso?: ISO | null): Temporada {
  return iso && periodoAlta(iso) ? "alta" : "normal";
}

/** A alta temporada em curso ou a próxima, para o aviso de que os valores mudam. */
export function proximaAlta(hoje = hojeISO()): { inicio: ISO; fim: ISO } | null {
  return [...config.altaTemporada].filter((p) => p.fim >= hoje).sort((a, b) => a.inicio.localeCompare(b.inicio))[0] ?? null;
}
