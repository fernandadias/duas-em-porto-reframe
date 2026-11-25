import { config } from "@/content/config";
import type { Periodo } from "@/content/tipos";
import { dataMensagem, diaMes, type ISO } from "./datas";
import { d, t, type Idioma } from "./i18n";
import { brl, calcularItem, datasDoItem, getPacote, getPasseio, type Item } from "./preco";

// ---------------------------------------------------------------------------
// Choque de datas no roteiro

function periodoDe(passeio: string, turno?: string): Periodo {
  const p = getPasseio(passeio);
  if (!p) return "curto";
  return p.turnos?.find((x) => x.id === turno)?.periodo ?? p.periodo;
}

/** "dia": não dá para fazer os dois. "meio": talvez encaixe, confirmar. */
export function choque(a: Periodo, b: Periodo): "dia" | "meio" | null {
  if (a === "noite" || b === "noite" || a === "curto" || b === "curto") return null;
  if (a === "dia" || b === "dia") return "dia";
  if (a === "meio" || b === "meio") return "meio";
  if (a === b) return "dia"; // manhã com manhã, tarde com tarde
  return null; // manhã + tarde
}

/** Para cada item, o pior choque que ele tem com outro item do roteiro. */
export function choques(itens: Item[]): Record<string, "dia" | "meio"> {
  const ocup = itens.flatMap((i) =>
    datasDoItem(i).map((x) => ({ id: i.id, data: x.data, periodo: periodoDe(x.passeio, i.tipo === "passeio" ? i.turno : undefined) })),
  );
  const res: Record<string, "dia" | "meio"> = {};
  for (let i = 0; i < ocup.length; i++)
    for (let j = i + 1; j < ocup.length; j++) {
      const a = ocup[i];
      const b = ocup[j];
      if (a.data !== b.data || a.id === b.id) continue;
      const c = choque(a.periodo, b.periodo);
      if (!c) continue;
      for (const id of [a.id, b.id]) if (res[id] !== "dia") res[id] = c;
    }
  return res;
}

// ---------------------------------------------------------------------------
// Mensagem

const frases = {
  ola: {
    pt: "Oi, meninas! Montei meu roteiro no site e quero reservar.",
    en: "Hi! I planned my trip on your website and I'd like to book.",
    es: "¡Hola, chicas! Armé mi viaje en el sitio y quiero reservar.",
  },
  olaUm: {
    pt: "Oi, meninas! Quero reservar este passeio:",
    en: "Hi! I'd like to book this tour:",
    es: "¡Hola, chicas! Quiero reservar este paseo:",
  },
  chegada: { pt: "Chegada em Porto Seguro", en: "Arrival in Porto Seguro", es: "Llegada a Porto Seguro" },
  partida: { pt: "Partida", en: "Departure", es: "Salida" },
  hotel: { pt: "Hospedagem", en: "Staying at", es: "Alojamiento" },
  valor: { pt: "Valor", en: "Price", es: "Precio" },
  sinal: { pt: "Sinal", en: "Deposit", es: "Seña" },
  pacote: { pt: "Pacote", en: "Package", es: "Paquete" },
  local: { pt: "pago no local", en: "paid on site", es: "se paga en el lugar" },
  confirmar: {
    pt: "Podem confirmar as vagas?",
    en: "Could you confirm availability?",
    es: "¿Me confirman los lugares?",
  },
  aConfirmar: {
    pt: "a confirmar (data depois de {data})",
    en: "to be confirmed (date after {data})",
    es: "a confirmar (fecha posterior al {data})",
  },
};

type Contexto = { chegada: ISO | null; partida: ISO | null; hotel: string };

function primeiraData(i: Item): ISO {
  return datasDoItem(i)
    .map((x) => x.data)
    .sort()[0];
}

export function montarMensagem(itens: Item[], ctx: Contexto, lang: Idioma, umSo = false): string {
  const L: string[] = [];
  const f = (k: keyof typeof frases) => frases[k][lang];
  L.push(umSo ? f("olaUm") : f("ola"), "");
  if (ctx.chegada) L.push(`*${f("chegada")}:* ${dataMensagem(ctx.chegada, lang)}`);
  if (ctx.partida) L.push(`*${f("partida")}:* ${dataMensagem(ctx.partida, lang)}`);
  if (ctx.hotel.trim()) L.push(`*${f("hotel")}:* ${ctx.hotel.trim()}`);
  L.push("");

  const ordenados = [...itens].sort((a, b) => primeiraData(a).localeCompare(primeiraData(b)));
  let total = 0;
  let sinal = 0;
  let sinalACombinar = false;
  let totalLocal = 0;
  let aConfirmar = 0;

  ordenados.forEach((item, n) => {
    const c = calcularItem(item, lang);
    if (!c) return;
    const num = umSo ? "" : `${n + 1}. `;
    if (item.tipo === "passeio") {
      const p = getPasseio(item.passeio)!;
      const turno = p.turnos?.find((x) => x.id === item.turno);
      L.push(`*${num}${t(p.nomeCurto, lang)}*`);
      L.push(`${dataMensagem(item.data, lang)}${turno ? `, ${t(turno.rotulo, lang).toLowerCase()}` : ""}`);
    } else {
      const pc = getPacote(item.pacote)!;
      L.push(`*${num}${f("pacote")} ${t(pc.nome, lang)}*`);
      for (const s of pc.passeios) {
        const p = getPasseio(s);
        if (p && item.datas[s]) L.push(`${t(p.nomeCurto, lang)}: ${dataMensagem(item.datas[s], lang)}`);
      }
    }
    L.push(c.linhas.map((l) => `${l.rotulo}${l.detalhe ? ` (${l.detalhe})` : ""}: ${l.qtd}`).join(" · "));
    for (const a of c.adicionais) L.push(`+ ${a.rotulo}${a.total ? ` (${brl(a.total)})` : ""}`);
    for (const a of c.local) {
      const qtd = a.qtd > 1 ? `: ${a.qtd}` : "";
      const valor = a.total ? `, ${brl(a.total)}` : "";
      L.push(`+ ${a.rotulo}${qtd} (${f("local")}${valor})`);
    }
    if (c.aConfirmar) {
      const validade = item.tipo === "pacote" ? getPacote(item.pacote)!.validoAte : config.tabelaValidaAte;
      L.push(`${f("valor")}: ${frases.aConfirmar[lang].replace("{data}", diaMes(validade, lang))}`);
      aConfirmar++;
    } else {
      const s = c.sinal === null ? d("sinalACombinar", lang) : brl(c.sinal);
      L.push(`${f("valor")}: ${brl(c.total)} · ${f("sinal")}: ${s}`);
      total += c.total;
      if (c.sinal === null) sinalACombinar = true;
      else sinal += c.sinal;
    }
    totalLocal += c.totalLocal;
    L.push("");
  });

  if (!umSo || aConfirmar === 0) {
    if (total > 0) {
      L.push(`*${d("total", lang)}: ${brl(total)}*`);
      L.push(`${d("sinalPix", lang)}: ${brl(sinal)}${sinalACombinar ? ` + ${d("sinalACombinar", lang)}` : ""}`);
      if (!sinalACombinar) L.push(`${d("restanteNoDia", lang)}: ${brl(total - sinal)}`);
    }
    if (totalLocal > 0) L.push(`${d("noLocal", lang)}: ${brl(totalLocal)}`);
    if (aConfirmar > 0 && !umSo) L.push(d("itensAConfirmar", lang, { n: aConfirmar }));
    L.push("");
  }
  L.push(f("confirmar"));
  return L.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

export function linkWhats(texto: string): string {
  return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export function linkWhatsSimples(lang: Idioma): string {
  const oi = {
    pt: "Oi, meninas! Vim pelo site e quero tirar uma dúvida.",
    en: "Hi! I found you on your website and have a question.",
    es: "¡Hola, chicas! Llegué por el sitio y tengo una consulta.",
  };
  return linkWhats(oi[lang]);
}

export function linkWhatsPersonalizado(lang: Idioma): string {
  const oi = {
    pt: "Oi, meninas! Quero montar um roteiro personalizado com mais de 3 passeios.",
    en: "Hi! I'd like a custom itinerary with more than 3 tours.",
    es: "¡Hola, chicas! Quiero armar un itinerario a medida con más de 3 paseos.",
  };
  return linkWhats(oi[lang]);
}
