"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { config } from "@/content/config";
import { dataCurta, diaMes, hojeISO, motivoIndisponivel, paraDate, somarDias } from "@/lib/datas";
import { d, locais, rota, t, type Idioma } from "@/lib/i18n";
import { brl, calcularItem, datasDoItem, estiloDe, getPacote, getPasseio, type Item } from "@/lib/preco";
import { roteiro, useCarregado, useRoteiro } from "@/lib/roteiro";
import { choques, linkWhats, montarMensagem } from "@/lib/whatsapp";
import type { Estilo } from "@/content/tipos";
import { corEstilo } from "./Estilo";
import { Icone, type NomeIcone } from "./Icone";
import { BlocoChegada } from "./reserva-partes";
import { Reservado } from "./Reservado";
import { Aviso, CampoData, botao } from "./ui";

function primeira(i: Item) {
  return datasDoItem(i)
    .map((x) => x.data)
    .sort()[0];
}

/** Troca {chave} do texto por um nó (o lugar reservado, por exemplo). */
function comNo(texto: string, chave: string, no: ReactNode) {
  const [antes, depois = ""] = texto.split(`{${chave}}`);
  return (
    <>
      {antes}
      {no}
      {depois}
    </>
  );
}

function Passo({ icone, children }: { icone: NomeIcone; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <Icone nome={icone} className="mt-1 w-4 shrink-0 text-tinta-3" />
      <div className="min-w-0">{children}</div>
    </li>
  );
}

function Dia({ iso, lang, estilo }: { iso: string; lang: Idioma; estilo?: Estilo }) {
  const dt = paraDate(iso);
  const sem = new Intl.DateTimeFormat(locais[lang], { weekday: "short" }).format(dt).replace(".", "");
  const mes = new Intl.DateTimeFormat(locais[lang], { month: "short" }).format(dt).replace(".", "");
  return (
    <div className={`flex w-14 shrink-0 flex-col items-center self-start rounded-2xl py-2 ${estilo ? corEstilo[estilo].clara : "bg-areia"}`}>
      <span className="t-meta text-tinta-2">{sem}</span>
      <span className="t-preco leading-none">{dt.getDate()}</span>
      <span className="t-meta text-tinta-2">{mes}</span>
    </div>
  );
}

function ItemCard({
  item,
  lang,
  problema,
  choque,
  aoRemover,
}: {
  item: Item;
  lang: Idioma;
  problema: string | null;
  choque?: "dia" | "meio";
  aoRemover: (nome: string) => void;
}) {
  const c = calcularItem(item, lang);
  if (!c) return null;
  const p = item.tipo === "passeio" ? getPasseio(item.passeio) : null;
  const pc = item.tipo === "pacote" ? getPacote(item.pacote) : null;
  if (!p && !pc) return null;
  const foto = p ? p.fotos[0] : getPasseio(pc!.passeios[0])!.fotos[0];
  const turno = p?.turnos?.find((x) => item.tipo === "passeio" && x.id === item.turno);
  const editar = p ? rota(lang, `/passeios/${p.slug}?item=${item.id}`) : rota(lang, `/pacotes/${pc!.slug}?item=${item.id}`);
  const nome = p ? t(p.nomeCurto, lang) : `${d("pacote", lang)} ${t(pc!.nome, lang)}`;

  return (
    <div className="flex-1 overflow-hidden rounded-[var(--radius-card)] border border-linha bg-papel">
      <div className="flex gap-4 p-4">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-areia-2 sm:h-24 sm:w-24">
          <Image src={foto} alt="" fill sizes="96px" className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="t-card">{nome}</h3>
          {p && item.tipo === "passeio" && (
            <p className="t-apoio text-tinta-2">
              {dataCurta(item.data, lang)}
              {turno && ` · ${t(turno.rotulo, lang)}`}
            </p>
          )}
          {pc && item.tipo === "pacote" && (
            <ul className="t-apoio mt-1 space-y-0.5 text-tinta-2">
              {pc.passeios.map((s) => (
                <li key={s}>
                  {t(getPasseio(s)?.nomeCurto, lang)}: <span className="text-tinta">{item.datas[s] ? dataCurta(item.datas[s], lang) : "?"}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="numeros t-meta mt-1 text-tinta-2">{c.linhas.map((l) => `${l.qtd} × ${l.rotulo}`).join(" · ")}</p>
          {(c.adicionais.length > 0 || c.local.length > 0) && (
            <p className="t-meta mt-0.5 text-tinta-2">
              {[...c.adicionais.map((a) => `+ ${a.rotulo}`), ...c.local.map((a) => `+ ${a.rotulo}${a.qtd > 1 ? ` (${a.qtd})` : ""}, ${d("pagoNoLocal", lang)}`)].join(" · ")}
            </p>
          )}
        </div>
        <div className="hidden shrink-0 text-right sm:block">
          {c.aConfirmar ? (
            <p className="t-rotulo-p font-semibold text-ambar-escuro">{d("valorAConfirmar", lang)}</p>
          ) : (
            <>
              <p className="t-preco">{brl(c.total)}</p>
              <p className="numeros t-meta mt-0.5 text-tinta-2">
                {d("sinalPix", lang).split(" (")[0]}: {c.sinal === null ? d("sinalACombinar", lang) : brl(c.sinal)}
              </p>
            </>
          )}
        </div>
      </div>
      {(problema || choque) && (
        <div className="px-4 pb-3">
          {problema ? (
            <Aviso tom="erro">{problema}</Aviso>
          ) : (
            <Aviso tom={choque === "dia" ? "erro" : "atencao"}>{choque === "dia" ? d("conflitoDia", lang) : d("conflitoMeio", lang)}</Aviso>
          )}
        </div>
      )}
      <div className="flex items-center justify-between gap-3 border-t border-linha px-4 py-2.5">
        <div className="whitespace-nowrap sm:hidden">
          {c.aConfirmar ? (
            <span className="t-rotulo-p font-semibold text-ambar-escuro">{d("valorAConfirmar", lang)}</span>
          ) : (
            <span className="t-preco">{brl(c.total)}</span>
          )}
        </div>
        <div className="ml-auto flex gap-1">
          <Link href={editar} className="t-rotulo-p inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium text-tinta-2 hover:bg-areia hover:text-tinta">
            <Icone nome="pen" className="text-xs" />
            {d("editar", lang)}
          </Link>
          <button
            type="button"
            onClick={() => {
              roteiro.remover(item.id);
              aoRemover(nome);
            }}
            className="t-rotulo-p inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium text-tinta-2 hover:bg-alerta-claro hover:text-alerta"
          >
            <Icone nome="trash" className="text-xs" />
            {d("remover", lang)}
          </button>
        </div>
      </div>
    </div>
  );
}

const CHAVE_ENVIO = "duasemporto:enviado";

/** O roteiro que foi enviado nesta aba. Volta do WhatsApp e a tela ainda sabe. */
function lerEnvio(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return sessionStorage.getItem(CHAVE_ENVIO);
  } catch {
    return null;
  }
}

const FAIXAS_CANCELAMENTO = [
  ["cancelar36", "cancelar36Valor"],
  ["cancelar24", "cancelar24Valor"],
  ["cancelarMenos", "cancelarMenosValor"],
] as const;

export function RoteiroView({ lang }: { lang: Idioma }) {
  const estado = useRoteiro();
  const carregado = useCarregado();
  const [verMensagem, setVerMensagem] = useState(false);
  const [enviada, setEnviada] = useState<string | null>(lerEnvio);
  const [copia, setCopia] = useState<"ok" | "falhou" | null>(null);
  const [desfazer, setDesfazer] = useState<{ texto: string; itens: Item[] } | null>(null);
  const focarEnvio = useRef(false);
  const tituloEnvio = useRef<HTMLParagraphElement>(null);
  const { chegada, partida, hotel, itens } = estado;

  useEffect(() => {
    if (!desfazer) return;
    const id = setTimeout(() => setDesfazer(null), 7000);
    return () => clearTimeout(id);
  }, [desfazer]);
  useEffect(() => {
    if (copia !== "ok") return;
    const id = setTimeout(() => setCopia(null), 2500);
    return () => clearTimeout(id);
  }, [copia]);
  useEffect(() => {
    if (focarEnvio.current && tituloEnvio.current) {
      focarEnvio.current = false;
      tituloEnvio.current.focus();
    }
  }, [enviada]);

  if (!carregado) return <div className="h-[60vh]" />;

  // Fica no mesmo lugar nas duas telas (com e sem passeio), para o leitor de tela anunciar.
  const regiaoAviso = (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-24 z-40 lg:bottom-6">
      {desfazer && (
        <div className="pointer-events-auto mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl bg-tinta py-2 pl-4 pr-2 text-white">
          <p className="t-apoio">{desfazer.texto}</p>
          <button
            type="button"
            onClick={() => {
              roteiro.devolver(desfazer.itens);
              setDesfazer(null);
            }}
            className="t-rotulo-p inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-3.5 font-semibold text-ambar hover:bg-white/10"
          >
            <Icone nome="desfazer" className="text-xs" />
            {d("desfazer", lang)}
          </button>
        </div>
      )}
    </div>
  );

  if (!itens.length)
    return (
      <>
        {regiaoAviso}
        <div className="mx-auto mt-6 max-w-lg rounded-[var(--radius-card)] border border-linha bg-papel p-8 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-areia-2 text-xl text-tinta-2">
            <Icone nome="suitcase" />
          </span>
          <h2 className="t-subtitulo mt-4">{d("roteiroVazioTitulo", lang)}</h2>
          <p className="t-corpo mt-2 text-tinta-2">{d("roteiroVazioTexto", lang)}</p>
          <Link href={rota(lang, "/#passeios")} className={`${botao.primario} mt-6 h-12`}>
            {d("verPasseios", lang)}
            <Icone nome="arrow-right" className="text-sm" />
          </Link>
        </div>
      </>
    );

  const ordenados = [...itens].sort((a, b) => primeira(a).localeCompare(primeira(b)));
  const conflitos = choques(itens);
  const problemas: Record<string, string | null> = {};
  for (const i of itens) {
    let prob: string | null = null;
    for (const x of datasDoItem(i)) {
      const p = getPasseio(x.passeio);
      if (!p) continue;
      const m = motivoIndisponivel(p, x.data, chegada, partida);
      if (m === "antes") prob = d("antesDaChegada", lang);
      else if (m === "depois") prob = d("depoisDaPartida", lang);
      else if (m) prob = d("erroDataInvalida", lang);
      if (prob) break;
    }
    problemas[i.id] = prob;
  }

  const calcs = itens.map((i) => calcularItem(i, lang)).filter(Boolean) as NonNullable<ReturnType<typeof calcularItem>>[];
  const validos = calcs.filter((c) => !c.aConfirmar);
  const total = validos.reduce((s, c) => s + c.total, 0);
  const sinalACombinar = validos.some((c) => c.sinal === null);
  const sinal = validos.reduce((s, c) => s + (c.sinal ?? 0), 0);
  const totalLocal = calcs.reduce((s, c) => s + c.totalLocal, 0);
  const aConfirmar = calcs.length - validos.length;

  const bloqueios = [
    !chegada && d("erroChegada", lang),
    Object.values(problemas).some(Boolean) && d("erroDataInvalida", lang),
    Object.values(conflitos).includes("dia") && d("conflitoDia", lang),
  ].filter(Boolean) as string[];
  const mensagem = montarMensagem(itens, estado, lang);
  const link = bloqueios.length ? null : linkWhats(mensagem);

  // Compara o roteiro, não a mensagem: trocar de idioma não conta como mudança.
  const assinatura = JSON.stringify({ chegada, partida, hotel, itens });
  const estaEnviado = enviada === assinatura;
  const mudouDepois = enviada !== null && !estaEnviado;
  function aoEnviar() {
    // Depois do clique, para o link abrir o WhatsApp antes de a tela trocar.
    setTimeout(() => {
      focarEnvio.current = true;
      setEnviada(assinatura);
      setCopia(null);
      try {
        sessionStorage.setItem(CHAVE_ENVIO, assinatura);
      } catch {}
    }, 150);
  }
  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensagem);
      setCopia("ok");
    } catch {
      setCopia("falhou");
      setVerMensagem(true);
    }
  }
  const prazo = config.prazoResposta ? (
    t(config.prazoResposta, lang)
  ) : (
    <Reservado className="font-semibold">{d("prazoReservado", lang)}</Reservado>
  );
  const favorecido = config.favorecidoPix ? (
    <span className="font-semibold text-tinta">
      {config.favorecidoPix.nome} ({config.favorecidoPix.documento})
    </span>
  ) : (
    <Reservado className="font-semibold">{d("favorecidoReservado", lang)}</Reservado>
  );

  return (
    <>
      {regiaoAviso}
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-12">
        <div className="min-w-0 space-y-4">
          <BlocoChegada lang={lang} />

          <ol className="space-y-4">
            {ordenados.map((i) => (
              <li key={i.id} className="flex gap-3 sm:gap-4">
                <Dia iso={primeira(i)} lang={lang} estilo={estiloDe(datasDoItem(i).sort((a, b) => a.data.localeCompare(b.data))[0].passeio)} />
                <ItemCard
                  item={i}
                  lang={lang}
                  problema={problemas[i.id]}
                  choque={conflitos[i.id]}
                  aoRemover={(nome) => setDesfazer({ texto: d("saiuDoRoteiro", lang, { nome }), itens: [i] })}
                />
              </li>
            ))}
          </ol>

          <Link href={rota(lang, "/#passeios")} className="flex items-center justify-center gap-2 rounded-[var(--radius-card)] border border-dashed border-linha-forte py-4 t-rotulo-p font-semibold text-verde hover:bg-papel">
            <Icone nome="plus" className="text-xs" />
            {d("continuarEscolhendo", lang)}
          </Link>

          <details className="group rounded-[var(--radius-card)] border border-linha bg-papel" open={!!partida || !!hotel}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
              <span>
                <span className="t-rotulo block">{d("maisInfosTitulo", lang)}</span>
                <span className="t-apoio mt-0.5 block text-tinta-2">{d("maisInfosTexto", lang)}</span>
              </span>
              <Icone nome="chevron-down" className="text-xs text-tinta-3 transition-transform group-open:rotate-180" />
            </summary>
            <div className="grid gap-3 px-5 pb-5 sm:grid-cols-2">
              <div>
                <CampoData
                  lang={lang}
                  rotulo={d("partida", lang)}
                  icone="plane-departure"
                  valor={partida}
                  placeholder={d("semPartida", lang)}
                  aoEscolher={(iso) => roteiro.definirPartida(iso)}
                  min={chegada ?? hojeISO()}
                  inicio={chegada ? somarDias(chegada, 3) : null}
                  bloqueado={(iso) => !!chegada && iso <= chegada}
                  chegada={chegada}
                />
                {partida && (
                  <button type="button" onClick={() => roteiro.definirPartida(null)} className="t-meta mt-1.5 font-semibold text-tinta-2 underline-offset-4 hover:underline">
                    {d("semPartida", lang)}
                  </button>
                )}
              </div>
              <label className="flex items-center gap-3 self-start rounded-2xl border border-linha-forte bg-papel px-4 py-3 focus-within:border-verde">
                <Icone nome="bed" className="text-tinta-2" />
                <span className="min-w-0 flex-1">
                  <span className="t-meta block text-tinta-2">{d("hospedagem", lang)}</span>
                  <input
                    value={hotel}
                    onChange={(e) => roteiro.definirHotel(e.target.value)}
                    placeholder={d("hospedagemExemplo", lang)}
                    className="t-rotulo w-full bg-transparent outline-none placeholder:font-normal placeholder:text-tinta-2"
                  />
                </span>
              </label>
            </div>
          </details>
        </div>

        <aside className="pb-20 lg:sticky lg:top-24 lg:self-start lg:pb-0">
          <div id="resumo" className="scroll-mt-24 overflow-hidden rounded-[var(--radius-card)] border border-linha bg-papel">
            <div className="space-y-2 p-5">
              <h2 className="sr-only">{d("resumo", lang)}</h2>
              <div className="flex items-baseline justify-between pt-1">
                <span className="t-rotulo">{d("total", lang)}</span>
                <span className="t-preco-destaque">{brl(total)}</span>
              </div>
              <div className="t-apoio flex justify-between text-tinta-2">
                <span>{d("sinalPix", lang)}</span>
                <span className="numeros font-semibold text-verde">
                  {brl(sinal)}
                  {sinalACombinar && ` + ${d("sinalACombinar", lang)}`}
                </span>
              </div>
              {!sinalACombinar && (
                <div className="t-apoio flex justify-between text-tinta-2">
                  <span>{d("restanteNoDia", lang)}</span>
                  <span className="numeros">{brl(total - sinal)}</span>
                </div>
              )}
              {totalLocal > 0 && (
                <div className="t-apoio flex justify-between text-tinta-2">
                  <span>{d("noLocal", lang)}</span>
                  <span className="numeros">{brl(totalLocal)}</span>
                </div>
              )}
              {aConfirmar > 0 && (
                <div className="pt-2">
                  <Aviso tom="atencao">
                    <p className="font-semibold">{d("itensAConfirmar", lang, { n: aConfirmar })}</p>
                    <p className="mt-0.5">{d("foraDaTabela", lang, { data: diaMes(config.tabelaValidaAte, lang) })}</p>
                  </Aviso>
                </div>
              )}
            </div>
            <div className="space-y-3 border-t border-linha bg-areia/50 p-5">
              {estaEnviado ? (
                <>
                  <p ref={tituloEnvio} tabIndex={-1} className="t-rotulo flex items-center gap-2 text-verde outline-none">
                    <Icone nome="circle-check" />
                    {d("enviadoTitulo", lang)}
                  </p>
                  <p className="t-apoio text-tinta-2">{d("enviadoTexto", lang, { numero: config.whatsappExibicao })}</p>
                  <button type="button" onClick={copiar} className={`${botao.secundario} h-12 w-full`}>
                    <Icone nome={copia === "ok" ? "check" : "copy"} className="text-sm" />
                    {copia === "ok" ? d("mensagemCopiada", lang) : d("copiarMensagem", lang)}
                  </button>
                  {copia === "falhou" && (
                    <p role="alert" className="t-meta text-alerta">
                      {d("copiaFalhou", lang)}
                    </p>
                  )}
                  {link && (
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="t-rotulo-p flex h-11 items-center justify-center gap-2 font-semibold text-verde underline-offset-4 hover:underline"
                    >
                      <Icone nome="whatsapp" className="text-base" />
                      {d("abrirDeNovo", lang)}
                    </a>
                  )}
                </>
              ) : (
                <>
                  {mudouDepois && !bloqueios.length && <Aviso tom="atencao">{d("mudouDepois", lang)}</Aviso>}
                  {bloqueios.length > 0 && (
                    <div className="t-apoio rounded-xl bg-alerta-claro px-3.5 py-3 text-alerta" role="alert">
                      {bloqueios.map((b) => (
                        <p key={b} className="flex gap-2">
                          <Icone nome="alerta" className="mt-0.5 shrink-0" />
                          {b}
                        </p>
                      ))}
                    </div>
                  )}
                  {link ? (
                    <a href={link} target="_blank" rel="noopener noreferrer" onClick={aoEnviar} className={`${botao.whats} h-13 w-full py-3.5`}>
                      <Icone nome="whatsapp" className="text-xl" />
                      {d("enviarWhats", lang)}
                    </a>
                  ) : (
                    <button type="button" disabled className={`${botao.whats} w-full py-3.5 opacity-50`}>
                      <Icone nome="whatsapp" className="text-xl" />
                      {d("enviarWhats", lang)}
                    </button>
                  )}
                  <p className="t-meta text-center text-tinta-2">{d("semPagarAgora", lang)}</p>
                </>
              )}
              <span className="sr-only" aria-live="polite">
                {copia === "ok" ? d("mensagemCopiada", lang) : ""}
              </span>
              <button
                type="button"
                onClick={() => setVerMensagem((v) => !v)}
                aria-expanded={verMensagem}
                className="t-meta flex w-full items-center justify-center gap-2 font-semibold text-tinta-2 hover:text-tinta"
              >
                {d("previaMensagem", lang)}
                <Icone nome="chevron-down" className={`text-[0.6rem] transition-transform ${verMensagem ? "rotate-180" : ""}`} />
              </button>
              {verMensagem && (
                <pre className="max-h-80 overflow-auto whitespace-pre-wrap rounded-xl bg-[#e7f6df] p-3.5 font-sans t-meta text-tinta">
                  {mensagem}
                </pre>
              )}
            </div>
          </div>

          <section aria-labelledby="depois-do-envio" className="t-apoio mt-4 rounded-[var(--radius-card)] border border-linha p-5">
            <h2 id="depois-do-envio" className="t-rotulo">
              {estaEnviado ? d("agoraTitulo", lang) : d("depoisTitulo", lang)}
            </h2>
            <ol className="mt-3 space-y-3 text-tinta-2">
              <Passo icone="whatsapp">{comNo(d("passoResposta", lang), "prazo", prazo)}</Passo>
              <Passo icone="wallet">
                <p>{comNo(d("passoSinal", lang), "favorecido", favorecido)}</p>
                {lang !== "pt" && <p className="mt-1">{d("pixExplica", lang)}</p>}
              </Passo>
              <Passo icone="calendar-days">{d("passoDia", lang)}</Passo>
            </ol>

            <h3 className="t-rotulo-p mt-5 border-t border-linha pt-4 font-semibold">{d("cancelarTitulo", lang)}</h3>
            <dl className="mt-2 space-y-1.5">
              {FAIXAS_CANCELAMENTO.map(([quando, quanto]) => (
                <div key={quando} className="flex justify-between gap-4">
                  <dt className="text-tinta-2">{d(quando, lang)}</dt>
                  <dd className="shrink-0 text-right font-semibold text-tinta">{d(quanto, lang)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-tinta-2">
              {d("cancelarSaude", lang)} {d("cancelarChuva", lang)}
            </p>
            <Link href={rota(lang, "/politicas")} className="mt-3 inline-flex items-center gap-1.5 font-semibold text-verde underline-offset-4 hover:underline">
              {d("verPoliticas", lang)}
              <Icone nome="arrow-right" className="text-xs" />
            </Link>
          </section>

          <div className="fixed inset-x-0 bottom-0 z-30 border-t border-linha bg-papel/95 px-5 py-3 backdrop-blur-md lg:hidden">
            <div className="flex items-center justify-between gap-4">
              {estaEnviado ? (
                <>
                  <p className="t-rotulo-p flex items-center gap-2 font-semibold text-verde">
                    <Icone nome="circle-check" />
                    {d("enviadoTitulo", lang)}
                  </p>
                  <button type="button" onClick={copiar} className={`${botao.secundario} t-rotulo-p h-11 px-5`}>
                    <Icone nome={copia === "ok" ? "check" : "copy"} className="text-xs" />
                    {copia === "ok" ? d("mensagemCopiada", lang) : d("copiarMensagem", lang)}
                  </button>
                </>
              ) : (
                <>
                  <div>
                    <p className="t-meta text-tinta-2">{d("total", lang)}</p>
                    <p className="t-preco">{brl(total)}</p>
                  </div>
                  {link ? (
                    <a href={link} target="_blank" rel="noopener noreferrer" onClick={aoEnviar} className={`${botao.whats} t-rotulo-p h-11 px-5 font-semibold`}>
                      <Icone nome="whatsapp" className="text-lg" />
                      {{ pt: "Enviar roteiro", en: "Send my trip", es: "Enviar viaje" }[lang]}
                    </a>
                  ) : (
                    <a href="#resumo" className={`${botao.whats} t-rotulo-p h-11 px-5 font-semibold opacity-60`}>
                      <Icone nome="alerta" className="text-sm" />
                      {{ pt: "Ver o que falta", en: "See what's missing", es: "Ver qué falta" }[lang]}
                    </a>
                  )}
                </>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              const todos = itens;
              roteiro.limpar();
              setDesfazer({ texto: d("roteiroLimpo", lang), itens: todos });
            }}
            className="t-meta mt-4 h-11 w-full text-center font-semibold text-tinta-2 underline-offset-4 hover:text-alerta hover:underline"
          >
            {d("limparRoteiro", lang)}
          </button>
        </aside>
      </div>
    </>
  );
}
