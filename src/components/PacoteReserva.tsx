"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { Pacote } from "@/content/tipos";
import { diaBloqueado, diaMes, motivoIndisponivel, primeiraData, proximosBloqueados, textoDias, type ISO } from "@/lib/datas";
import { d, t, type Idioma } from "@/lib/i18n";
import {
  brl,
  calcularPacote,
  diasOcupados,
  estiloDe,
  faixasDoPacote,
  faixasNoDia,
  getPasseio,
  precoPacote,
  temporadaDoPacote,
  validarPacote,
  type ItemPacote,
} from "@/lib/preco";
import { novoId, roteiro, useCarregado, useRoteiro } from "@/lib/roteiro";
import { linkWhats, montarMensagem } from "@/lib/whatsapp";
import { Icone } from "./Icone";
import { AvisoAlta, BarraCelular, BlocoChegada, Erros, EsperaPilula, LinhaFaixa, ModalAdicionado, Passo, Resumo } from "./reserva-partes";
import { AreaRolavel, CampoData, botao } from "./ui";

/** Botões do painel: 48 px de altura; se o texto não couber numa linha, o botão cresce em vez de espremer. */
const tamanhoBotao = "min-h-12 px-4! py-2 text-center leading-tight";

export function PacoteReserva({ pc, lang }: { pc: Pacote; lang: Idioma }) {
  const estado = useRoteiro();
  const carregado = useCarregado();
  const { chegada, partida } = estado;
  const passeios = pc.passeios.map((s) => getPasseio(s)!).filter(Boolean);

  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [datas, setDatas] = useState<Record<string, ISO>>({});
  const [qtd, setQtd] = useState<Record<string, number>>(() => Object.fromEntries(faixasDoPacote(pc).map((f) => [f.id, f.padrao ?? 0])));
  // Os valores do pacote seguem a temporada das datas escolhidas.
  const temporada = temporadaDoPacote(datas);
  const faixas = useMemo(() => faixasDoPacote(pc, temporada), [pc, temporada]);
  const preco = precoPacote(pc);
  // "Hoje" só no navegador: no servidor a página é gerada antes e fica em cache.
  const bloqueados = carregado ? proximosBloqueados() : [];
  const [tentou, setTentou] = useState(false);
  const [adicionado, setAdicionado] = useState(false);

  useEffect(() => {
    if (!carregado) return;
    const id = new URLSearchParams(window.location.search).get("item");
    const item = estado.itens.find((i) => i.id === id && i.tipo === "pacote") as ItemPacote | undefined;
    if (item && item.pacote === pc.slug) {
      setEditandoId(item.id);
      setDatas(item.datas);
      setQtd((q) => ({ ...q, ...item.qtd }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [carregado]);

  const marcados = useMemo(() => diasOcupados(estado.itens, editandoId), [estado.itens, editandoId]);


  const calc = calcularPacote(pc, { datas, qtd }, lang);
  const errosTodos = validarPacote(pc, { datas, qtd }, { chegada: carregado ? chegada : null, partida }, lang);
  const erros = tentou ? errosTodos : [];
  // Quanto sairia comprando cada passeio separado, nas mesmas datas. null = falta valor de algum.
  const separado = passeios.reduce<number | null>((s, p) => {
    if (s === null) return null;
    const fx = faixasNoDia(p, datas[p.slug]);
    let soma = 0;
    for (const f of faixas) {
      const q = qtd[f.id] ?? 0;
      if (!q || f.valor === "gratis") continue;
      const igual = fx.find((x) => x.valor === f.valor);
      if (!igual || igual.preco === null) return null;
      soma += q * igual.preco;
    }
    return s + soma;
  }, 0);

  const item = (): ItemPacote => ({
    id: editandoId ?? novoId(),
    tipo: "pacote",
    pacote: pc.slug,
    datas,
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
    setAdicionado(true);
  };
  const linkAgora = errosTodos.length ? null : linkWhats(montarMensagem([item()], estado, lang, true));

  return (
    <>
      <div id="reserva" className="flex scroll-mt-24 flex-col overflow-hidden rounded-[var(--radius-card)] border border-linha bg-papel lg:min-h-0">
        <AreaRolavel className="lg:min-h-0 lg:flex-auto lg:overflow-y-auto">
          <div className="px-5 pb-3 pt-4">
            {preco.preco === null ? (
              <p className="t-preco">{d("valorAConfirmar", lang)}</p>
            ) : (
              <p className="t-preco-destaque">
                {brl(preco.preco)} <span className="t-apoio font-sans font-normal text-tinta-2">{d("porAdulto", lang)}</span>
              </p>
            )}
            <div className="mt-1.5">
              <AvisoAlta lang={lang} />
            </div>
            <p className="t-meta mt-1 text-tinta-2">{d("escolhaDatasPacote", lang)}</p>
          </div>

          <BlocoChegada n={1} lang={lang} erro={tentou ? errosTodos.find((e) => e.campo === "chegada")?.msg : undefined} />

          <Passo n={2} titulo={d("passeiosDoPacote", lang)} feito={carregado && passeios.every((p) => datas[p.slug]) && !errosTodos.some((e) => e.campo === "data")}>
            {/* Linha única quando cabe (painel do desktop); no celular a data desce para baixo do nome. */}
            <ul className="@container divide-y divide-linha">
              {passeios.map((p, i) => {
                const outras = new Set(Object.entries(datas).filter(([s]) => s !== p.slug).map(([, v]) => v));
                const sel = datas[p.slug];
                const invalida = !!sel && (motivoIndisponivel(p, sel, chegada, partida) !== null || outras.has(sel));
                return (
                  <li
                    key={p.slug}
                    className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-2 py-2.5 first:pt-0 last:pb-0 @min-[22rem]:grid-cols-[2.5rem_minmax(0,1fr)_auto]"
                  >
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                      <Image src={p.fotos[0]} alt="" fill sizes="40px" className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="t-rotulo">
                        {i + 1}. {t(p.nomeCurto, lang)}
                      </p>
                      <p className="t-meta text-tinta-2">{textoDias(p.dias, lang)}</p>
                    </div>
                    <div className="col-start-2 justify-self-start @min-[22rem]:col-start-3 @min-[22rem]:row-start-1">
                      {carregado ? (
                        <CampoData
                          key={`${p.slug}-${chegada}-${editandoId}`}
                          lang={lang}
                          modo="flutuante"
                          gatilho="pilula"
                          alinhar="fim"
                          rotulo={`${d("dataPasseio", lang)}: ${t(p.nomeCurto, lang)}`}
                          erro={tentou && (!sel || invalida) ? d("erroDataInvalida", lang) : undefined}
                          valor={datas[p.slug] ?? null}
                          aoEscolher={(iso) => setDatas((x) => ({ ...x, [p.slug]: iso }))}
                          bloqueado={(iso) => motivoIndisponivel(p, iso, chegada, partida) !== null || outras.has(iso)}
                          riscado={diaBloqueado}
                          marcados={
                            new Map([
                              ...marcados,
                              ...Object.entries(datas)
                                .filter(([s]) => s !== p.slug)
                                .map(([s, v]) => [v, estiloDe(s)!] as const),
                            ])
                          }
                          chegada={chegada}
                          inicio={datas[p.slug] ?? primeiraData(chegada)}
                          legenda={
                            <div className="space-y-1">
                              <p>
                                <span className="font-semibold text-tinta">{d("saiEm", lang)}:</span> {textoDias(p.dias, lang).toLowerCase()}
                              </p>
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
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </Passo>

          <Passo n={3} titulo={d("pessoas", lang)}>
            <div className="divide-y divide-linha">
              {faixas.map((f) => (
                <LinhaFaixa key={f.id} f={f} lang={lang} valor={qtd[f.id] ?? 0} aoMudar={(n) => setQtd((q) => ({ ...q, [f.id]: n }))} />
              ))}
            </div>
          </Passo>

        </AreaRolavel>

        <div className="shrink-0 space-y-3 border-t border-linha bg-areia/50 px-5 py-4">
          {calc.linhas.length > 0 && !calc.aConfirmar && separado !== null && separado > calc.total && (
            <div className="t-apoio flex items-center justify-between rounded-xl bg-ambar-claro px-3.5 py-2.5 text-ambar-escuro">
              <span>
                {d("separado", lang)}: <span className="numeros line-through">{brl(separado)}</span>
              </span>
              <span className="font-semibold">{d("economia", lang, { v: brl(separado - calc.total) }).replace(/ por adulto| per adult/, "")}</span>
            </div>
          )}
          <Resumo c={calc} lang={lang} />
          <Erros erros={erros.map((e) => e.msg)} />
          <div className="grid gap-2">
            <button type="button" onClick={salvar} className={`${botao.primario} ${tamanhoBotao}`}>
              <Icone nome={editandoId ? "check" : "plus"} className="shrink-0 text-sm" />
              {editandoId ? d("salvarAlteracoes", lang) : d("adicionarRoteiro", lang)}
            </button>
            {linkAgora ? (
              <a href={linkAgora} target="_blank" rel="noopener noreferrer" data-umami-event="whatsapp_reservar_agora" data-umami-event-pacote={pc.slug} className={`${botao.secundario} ${tamanhoBotao}`}>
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
        rotuloPreco={d("pacote", lang)}
        preco={preco.preco === null ? d("valorAConfirmar", lang) : brl(preco.preco)}
        unidade={preco.preco === null ? "" : d("porAdulto", lang)}
      />

      {adicionado && (
        <ModalAdicionado
          lang={lang}
          titulo={`${d("pacote", lang)} ${t(pc.nome, lang)}`}
          detalhe={passeios.map((p) => t(p.nomeCurto, lang)).join(" · ")}
          aoFechar={() => setAdicionado(false)}
        />
      )}
    </>
  );
}
