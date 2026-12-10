"use client";

import { useEffect, useMemo, useState } from "react";
import type { Passeio, Transfer } from "@/content/tipos";
import { dataCurta, diaBloqueado, diaMes, motivoIndisponivel, primeiraData, proximosBloqueados, textoDias, type ISO } from "@/lib/datas";
import { d, t, type Idioma } from "@/lib/i18n";
import { brl, calcularPasseio, diasOcupados, faixasNoDia, precoAPartir, validarPasseio, type ItemPasseio } from "@/lib/preco";
import { novoId, roteiro, useCarregado, useRoteiro } from "@/lib/roteiro";
import { linkWhats, montarMensagem } from "@/lib/whatsapp";
import { Icone } from "./Icone";
import { AvisoAlta, BarraCelular, BlocoChegada, Erros, EsperaPilula, LinhaFaixa, ModalAdicionado, Passo, Resumo } from "./reserva-partes";
import { AreaRolavel, CampoData, botao } from "./ui";

/** Botões do painel: 48 px de altura; se o texto não couber numa linha, o botão cresce em vez de espremer. */
const tamanhoBotao = "min-h-12 px-4! py-2 text-center leading-tight";

function qtdInicial(p: Passeio) {
  return Object.fromEntries(p.faixas.map((f) => [f.id, f.padrao ?? 0]));
}

export function Reserva({ p, lang }: { p: Passeio; lang: Idioma }) {
  const estado = useRoteiro();
  const carregado = useCarregado();
  const { chegada, partida } = estado;

  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [data, setData] = useState<ISO | null>(null);
  const [turno, setTurno] = useState<string | null>(null);
  const [transfer, setTransfer] = useState<Transfer | null>(null);
  const [qtd, setQtd] = useState<Record<string, number>>(() => qtdInicial(p));
  const [tentou, setTentou] = useState(false);
  const [adicionado, setAdicionado] = useState<ItemPasseio | null>(null);

  // Edição: /passeios/x?item=abc carrega o item do roteiro
  useEffect(() => {
    if (!carregado) return;
    const id = new URLSearchParams(window.location.search).get("item");
    const item = estado.itens.find((i) => i.id === id && i.tipo === "passeio") as ItemPasseio | undefined;
    if (item && item.passeio === p.slug && editandoId !== item.id) {
      setEditandoId(item.id);
      setData(item.data);
      setTurno(item.turno ?? null);
      setTransfer(item.transfer ?? null);
      setQtd({ ...qtdInicial(p), ...item.qtd });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [carregado]);

  const marcados = useMemo(() => diasOcupados(estado.itens, editandoId), [estado.itens, editandoId]);

  const faixas = faixasNoDia(p, data, transfer);
  const calc = calcularPasseio(p, { data, transfer, qtd }, lang);
  const errosTodos = validarPasseio(p, { data, turno, transfer, qtd }, { chegada: carregado ? chegada : null, partida }, lang);
  // Erros de quantidade aparecem na hora; os de "faltou escolher" só depois de tentar.
  const erros = errosTodos.filter((e) => tentou || (e.campo === "pessoas" && Object.values(qtd).some(Boolean)));
  const erroDe = (campo: string) => (tentou ? errosTodos.find((e) => e.campo === campo)?.msg : undefined);

  const item = (): ItemPasseio => ({
    id: editandoId ?? novoId(),
    tipo: "passeio",
    passeio: p.slug,
    data: data!,
    turno: turno ?? undefined,
    transfer: p.transferOpcional ? (transfer ?? undefined) : undefined,
    qtd: Object.fromEntries(Object.entries(qtd).filter(([, v]) => v > 0)),
  });

  // Com erro, o primeiro passo com problema aparece dentro do painel (no desktop ele rola por dentro).
  const tentar = () => {
    setTentou(true);
    if (!errosTodos.length) return false;
    requestAnimationFrame(() => {
      const area = document.querySelector<HTMLElement>("#reserva [data-rolagem]");
      const alvo = area?.querySelector('[aria-invalid="true"]')?.closest("section");
      if (area && alvo && area.scrollHeight > area.clientHeight) alvo.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
    return true;
  };

  const salvar = () => {
    if (tentar()) return;
    const it = item();
    if (editandoId) roteiro.atualizar(it);
    else roteiro.adicionar(it);
    setAdicionado(it);
  };

  const linkAgora = errosTodos.length ? null : linkWhats(montarMensagem([item()], estado, lang, true));
  const preco = precoAPartir(p);
  const turnoSel = p.turnos?.find((x) => x.id === turno);
  // "Hoje" só no navegador: no servidor a página é gerada antes e fica em cache.
  const bloqueados = carregado ? proximosBloqueados() : [];
  // Numeração dos passos: turno e transfer só existem em alguns passeios.
  const nTurno = 3;
  const nTransfer = p.turnos ? 4 : 3;
  const nPessoas = 3 + (p.turnos ? 1 : 0) + (p.transferOpcional ? 1 : 0);

  return (
    <>
      <div id="reserva" className="flex scroll-mt-24 flex-col overflow-hidden rounded-[var(--radius-card)] border border-linha bg-papel lg:min-h-0">
        <AreaRolavel className="lg:min-h-0 lg:flex-auto lg:overflow-y-auto">
          <div className="flex items-end justify-between gap-3 px-5 pb-3 pt-4">
            <div>
              <p className="t-meta text-tinta-2">
                {d("aPartirDe", lang)}
                {preco.precoDe && <span className="numeros ml-1.5 line-through">{brl(preco.precoDe)}</span>}
              </p>
              {preco.preco === null ? (
                <p className="t-preco">{d("valorAConfirmar", lang)}</p>
              ) : (
                <p className="t-preco-destaque">
                  {brl(preco.preco)} <span className="t-apoio font-sans font-normal text-tinta-2">{t(p.unidadePreco, lang)}</span>
                </p>
              )}
              <div className="mt-1.5">
                <AvisoAlta lang={lang} />
              </div>
            </div>
            <h2 className="sr-only">{d("reserveSuaData", lang)}</h2>
          </div>

          <BlocoChegada n={1} lang={lang} erro={erroDe("chegada")} />

          <Passo
            n={2}
            titulo={d("dataPasseio", lang)}
            feito={carregado && !!data && !errosTodos.some((e) => e.campo === "data")}
            erro={erroDe("data")}
            extra={
              carregado ? (
                <CampoData
                  key={`${chegada}-${editandoId}`}
                  lang={lang}
                  modo="flutuante"
                  gatilho="pilula"
                  alinhar="fim"
                  rotulo={d("dataPasseio", lang)}
                  valor={data}
                  aoEscolher={setData}
                  bloqueado={(iso) => motivoIndisponivel(p, iso, chegada, partida) !== null}
                  riscado={diaBloqueado}
                  marcados={marcados}
                  chegada={chegada}
                  inicio={data ?? primeiraData(chegada)}
                  erro={erroDe("data")}
                  legenda={
                    <div className="space-y-1">
                      <p>
                        <span className="font-semibold text-tinta">{d("saiEm", lang)}:</span> {textoDias(p.dias, lang).toLowerCase()}
                        {p.observacaoDias && <span>. {t(p.observacaoDias, lang)}</span>}
                      </p>
                      {marcados.size > 0 && (
                        <p className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[conic-gradient(var(--color-e-praia)_0_20%,var(--color-e-mar)_0_40%,var(--color-e-aventura)_0_60%,var(--color-e-cultura)_0_80%,var(--color-e-noite)_0)]" /> {d("jaTemPasseio", lang)}
                        </p>
                      )}
                      {chegada && (
                        <p className="flex items-center gap-1.5">
                          <Icone nome="plane-arrival" className="text-[0.65rem] text-mar" /> {d("diaChegada", lang)}
                        </p>
                      )}
                      {bloqueados.length > 0 && (
                        <p className="flex items-center gap-1.5">
                          <span className="numeros text-[0.7rem] leading-none text-tinta-3 line-through">{Number(bloqueados[0].slice(8))}</span>
                          {d("semPasseiosEm", lang, { datas: bloqueados.slice(0, 4).map((x) => diaMes(x, lang)).join(", ") })}
                        </p>
                      )}
                    </div>
                  }
                />
              ) : (
                <EsperaPilula />
              )
            }
          >
            {p.horarioAConfirmar && (
              <p className="t-meta flex gap-2 text-tinta-2">
                <Icone nome="clock" className="mt-0.5 text-tinta-3" />
                {d("horarioConfirmado", lang)}
              </p>
            )}
          </Passo>

          {p.turnos && (
            <Passo n={nTurno} titulo={d("turno", lang)} feito={!!turno} erro={erroDe("turno")}>
              <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label={d("turno", lang)} aria-invalid={erroDe("turno") ? true : undefined}>
                {p.turnos.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    role="radio"
                    aria-checked={turno === x.id}
                    onClick={() => setTurno(x.id)}
                    className={`rounded-2xl border px-3.5 py-2.5 text-left transition-colors ${
                      turno === x.id ? "border-verde bg-verde-claro" : erroDe("turno") ? "border-alerta/60" : "border-linha hover:border-linha-forte"
                    }`}
                  >
                    <span className="t-rotulo flex items-center gap-2">
                      <Icone nome={x.periodo === "tarde" ? "sun" : "clock"} className="text-tinta-3" />
                      {t(x.rotulo, lang)}
                    </span>
                    <span className="t-meta mt-0.5 block text-tinta-2">{t(x.horario, lang)}</span>
                  </button>
                ))}
              </div>
            </Passo>
          )}

          {p.transferOpcional && (
            <Passo n={nTransfer} titulo={d("transfer", lang)} feito={!!transfer} erro={erroDe("transfer")}>
              <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label={d("transfer", lang)} aria-invalid={erroDe("transfer") ? true : undefined}>
                {(["com", "sem"] as const).map((tr) => {
                  const fx = faixasNoDia(p, data, tr);
                  const precos = fx.filter((f) => f.valor === "adulto" || f.valor === "crianca");
                  const sinal = fx.find((f) => f.valor === "adulto")?.sinal;
                  return (
                    <button
                      key={tr}
                      type="button"
                      role="radio"
                      aria-checked={transfer === tr}
                      onClick={() => setTransfer(tr)}
                      className={`flex flex-col items-start rounded-2xl border px-3.5 py-2.5 text-left transition-colors ${
                        transfer === tr ? "border-verde bg-verde-claro" : erroDe("transfer") ? "border-alerta/60" : "border-linha hover:border-linha-forte"
                      }`}
                    >
                      <span className="t-rotulo flex items-center gap-2">
                        <Icone nome={tr === "com" ? "van" : "person-walking-luggage"} className="text-tinta-3" />
                        {d(tr === "com" ? "comTransferCurto" : "semTransfer", lang)}
                      </span>
                      <span className="t-meta mt-0.5 block text-tinta-2">{tr === "com" ? d("buscaNoHotel", lang) : t(p.semTransferTexto, lang)}</span>
                      {precos.every((f) => f.preco === null) ? (
                        <span className="t-meta mt-1.5 block font-semibold text-tinta">{d("valorAConfirmar", lang)}</span>
                      ) : (
                        <span className="mt-1.5 block">
                          {precos.map((f) => (
                            <span key={f.id} className="t-meta block text-tinta-2">
                              <span className="numeros whitespace-nowrap font-semibold text-tinta">
                                {f.preco === null ? d("valorAConfirmar", lang).toLowerCase() : brl(f.preco)}
                              </span>{" "}
                              {t(f.rotulo, lang).toLowerCase()}
                            </span>
                          ))}
                          {sinal !== undefined && (
                            <span className="t-meta block text-tinta-2">
                              {d("sinalCurto", lang)} <span className="numeros whitespace-nowrap">{sinal === null ? d("sinalACombinar", lang) : brl(sinal)}</span>
                            </span>
                          )}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </Passo>
          )}

          <Passo n={nPessoas} titulo={p.faixas.some((f) => f.id === "adulto") ? d("pessoas", lang) : d("quantidade", lang)}>
            <div className="divide-y divide-linha">
              {faixas.map((f) => (
                <LinhaFaixa key={f.id} f={f} lang={lang} valor={qtd[f.id] ?? 0} aoMudar={(n) => setQtd((q) => ({ ...q, [f.id]: n }))} />
              ))}
            </div>
          </Passo>

        </AreaRolavel>

        <div className="shrink-0 space-y-3 border-t border-linha bg-areia/50 px-5 py-4">
          <Resumo c={calc} lang={lang} />
          <Erros erros={erros.map((e) => e.msg)} />
          <div className="grid gap-2">
            <button type="button" onClick={salvar} className={`${botao.primario} ${tamanhoBotao}`}>
              <Icone nome={editandoId ? "check" : "plus"} className="shrink-0 text-sm" />
              {editandoId ? d("salvarAlteracoes", lang) : d("adicionarRoteiro", lang)}
            </button>
            {linkAgora ? (
              <a href={linkAgora} target="_blank" rel="noopener noreferrer" data-umami-event="whatsapp_reservar_agora" data-umami-event-passeio={p.slug} className={`${botao.secundario} ${tamanhoBotao}`}>
                <Icone nome="whatsapp" className="shrink-0 text-lg text-[#157a43]" />
                {d("reservarAgora", lang)}
              </a>
            ) : (
              <button type="button" onClick={tentar} className={`${botao.secundario} ${tamanhoBotao}`}>
                <Icone nome="whatsapp" className="shrink-0 text-lg text-[#157a43]" />
                {d("reservarAgora", lang)}
              </button>
            )}
          </div>
          <p className="t-meta text-center text-tinta-2">{d("semPagarAgora", lang)}</p>
        </div>
      </div>

      <BarraCelular
        alvo="reserva"
        lang={lang}
        rotuloPreco={d("aPartirDe", lang)}
        preco={preco.preco === null ? d("valorAConfirmar", lang) : brl(preco.preco)}
        unidade={preco.preco === null ? "" : t(p.unidadePreco, lang)}
      />

      {adicionado && (
        <ModalAdicionado
          lang={lang}
          titulo={t(p.nomeCurto, lang)}
          detalhe={[
            dataCurta(adicionado.data, lang),
            turnoSel && t(turnoSel.rotulo, lang),
            adicionado.transfer && d(adicionado.transfer === "com" ? "comTransfer" : "semTransfer", lang).toLowerCase(),
          ]
            .filter(Boolean)
            .join(" · ")}
          aoFechar={() => setAdicionado(null)}
        />
      )}
    </>
  );
}
