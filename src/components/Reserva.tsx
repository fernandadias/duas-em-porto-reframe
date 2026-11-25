"use client";

import { useEffect, useMemo, useState } from "react";
import { config } from "@/content/config";
import type { Passeio } from "@/content/tipos";
import { dataCurta, motivoIndisponivel, primeiraData, textoDias, type ISO } from "@/lib/datas";
import { d, t, type Idioma } from "@/lib/i18n";
import { brl, calcularPasseio, diasOcupados, precoAPartir, validarPasseio, type ItemPasseio } from "@/lib/preco";
import { novoId, roteiro, useCarregado, useRoteiro } from "@/lib/roteiro";
import { linkWhats, montarMensagem } from "@/lib/whatsapp";
import { Icone } from "./Icone";
import { BarraCelular, BlocoChegada, Erros, EsperaPilula, LinhaFaixa, ModalAdicionado, Passo, Resumo } from "./reserva-partes";
import { AreaRolavel, CampoData, Contador, botao } from "./ui";

/** Botões do painel: 48 px de altura; se o texto não couber numa linha, o botão cresce em vez de espremer. */
const tamanhoBotao = "min-h-12 px-4! py-2 text-center leading-tight";

function qtdInicial(p: Passeio) {
  return Object.fromEntries(p.faixas.map((f) => [f.id, f.padrao ?? 0]));
}
function adicionaisIniciais(p: Passeio) {
  return Object.fromEntries((p.adicionais ?? []).map((a) => [a.id, a.padrao ? 1 : 0]));
}

export function Reserva({ p, lang }: { p: Passeio; lang: Idioma }) {
  const estado = useRoteiro();
  const carregado = useCarregado();
  const { chegada, partida } = estado;

  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [data, setData] = useState<ISO | null>(null);
  const [turno, setTurno] = useState<string | null>(null);
  const [qtd, setQtd] = useState<Record<string, number>>(() => qtdInicial(p));
  const [adicionais, setAdicionais] = useState<Record<string, number>>(() => adicionaisIniciais(p));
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
      setQtd({ ...qtdInicial(p), ...item.qtd });
      setAdicionais({ ...adicionaisIniciais(p), ...item.adicionais });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [carregado]);

  const marcados = useMemo(() => diasOcupados(estado.itens, editandoId), [estado.itens, editandoId]);

  const calc = calcularPasseio(p, { data, qtd, adicionais }, lang);
  const errosTodos = validarPasseio(p, { data, turno, qtd }, { chegada: carregado ? chegada : null, partida }, lang);
  // Erros de quantidade aparecem na hora; os de "faltou escolher" só depois de tentar.
  const erros = errosTodos.filter((e) => tentou || (e.campo === "pessoas" && Object.values(qtd).some(Boolean)));
  const erroDe = (campo: string) => (tentou ? errosTodos.find((e) => e.campo === campo)?.msg : undefined);

  const item = (): ItemPasseio => ({
    id: editandoId ?? novoId(),
    tipo: "passeio",
    passeio: p.slug,
    data: data!,
    turno: turno ?? undefined,
    qtd: Object.fromEntries(Object.entries(qtd).filter(([, v]) => v > 0)),
    adicionais: Object.fromEntries(Object.entries(adicionais).filter(([, v]) => v > 0)),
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
              <p className="t-preco-destaque">
                {brl(preco.preco)} <span className="t-apoio font-sans font-normal text-tinta-2">{t(p.unidadePreco, lang)}</span>
              </p>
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
            <Passo n={3} titulo={d("turno", lang)} feito={!!turno} erro={erroDe("turno")}>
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

          <Passo n={p.turnos ? 4 : 3} titulo={p.faixas.some((f) => f.id === "adulto") ? d("pessoas", lang) : d("quantidade", lang)}>
            <div className="divide-y divide-linha">
              {p.faixas.map((f) => (
                <LinhaFaixa key={f.id} f={f} lang={lang} valor={qtd[f.id] ?? 0} aoMudar={(n) => setQtd((q) => ({ ...q, [f.id]: n }))} />
              ))}
            </div>
          </Passo>

          {!!p.adicionais?.length && (
            <Passo n={p.turnos ? 5 : 4} titulo={d("adicionais", lang)}>
              <div className="divide-y divide-linha">
                {p.adicionais.map((a) => {
                  const v = adicionais[a.id] ?? 0;
                  const precoTxt =
                    a.precoPorFaixa
                      ? Object.entries(a.precoPorFaixa)
                          .map(([fid, pr]) => `+${brl(pr)} ${t(p.faixas.find((f) => f.id === fid)?.rotulo, lang).toLowerCase()}`)
                          .join(" · ")
                      : a.preco !== undefined
                        ? `${brl(a.preco)} ${t(a.unidade, lang)}`
                        : d("valorNoLocal", lang);
                  const texto = (
                    <>
                      <span className="t-rotulo flex flex-wrap items-center gap-x-2 gap-y-1">
                        {t(a.nome, lang)}
                        {a.cobranca === "local" && (
                          <span className="t-meta rounded-full bg-ambar-claro px-2 py-0.5 font-semibold text-ambar-escuro">{d("pagoNoLocal", lang)}</span>
                        )}
                      </span>
                      {a.descricao && <span className="t-meta mt-0.5 block text-tinta-2">{t(a.descricao, lang)}</span>}
                      <span className="numeros t-meta mt-1 block font-semibold text-tinta">{precoTxt}</span>
                    </>
                  );
                  return a.modo === "quantidade" ? (
                    // Quantidade: o nome descreve o contador (não tem campo para um <label> apontar).
                    <div key={a.id} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
                      <div className="min-w-0 flex-1">
                        {texto}
                      </div>
                      <Contador valor={v} aoMudar={(n) => setAdicionais((s) => ({ ...s, [a.id]: n }))} rotulo={t(a.nome, lang)} />
                    </div>
                  ) : (
                    <label key={a.id} className="flex cursor-pointer items-start gap-3 py-2.5 first:pt-0 last:pb-0">
                      <input
                        type="checkbox"
                        checked={!!v}
                        onChange={(e) => setAdicionais((s) => ({ ...s, [a.id]: e.target.checked ? 1 : 0 }))}
                        className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-verde)]"
                      />
                      <span className="min-w-0 flex-1">{texto}</span>
                    </label>
                  );
                })}
              </div>
            </Passo>
          )}

        </AreaRolavel>

        <div className="shrink-0 space-y-3 border-t border-linha bg-areia/50 px-5 py-4">
          <Resumo c={calc} lang={lang} validade={config.tabelaValidaAte} />
          <Erros erros={erros.map((e) => e.msg)} />
          <div className="grid gap-2">
            <button type="button" onClick={salvar} className={`${botao.primario} ${tamanhoBotao}`}>
              <Icone nome={editandoId ? "check" : "plus"} className="shrink-0 text-sm" />
              {editandoId ? d("salvarAlteracoes", lang) : d("adicionarRoteiro", lang)}
            </button>
            {linkAgora ? (
              <a href={linkAgora} target="_blank" rel="noopener noreferrer" className={`${botao.secundario} ${tamanhoBotao}`}>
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

      <BarraCelular alvo="reserva" lang={lang} rotuloPreco={d("aPartirDe", lang)} preco={brl(preco.preco)} unidade={t(p.unidadePreco, lang)} />

      {adicionado && (
        <ModalAdicionado
          lang={lang}
          titulo={t(p.nomeCurto, lang)}
          detalhe={`${dataCurta(adicionado.data, lang)}${turnoSel ? ` · ${t(turnoSel.rotulo, lang)}` : ""}`}
          aoFechar={() => setAdicionado(null)}
        />
      )}
    </>
  );
}
