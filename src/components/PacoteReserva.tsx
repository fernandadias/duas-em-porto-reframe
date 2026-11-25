"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { Pacote } from "@/content/tipos";
import { dataCurta, motivoIndisponivel, primeiraData, textoDias, type ISO } from "@/lib/datas";
import { d, t, type Idioma } from "@/lib/i18n";
import { brl, calcularPacote, diasOcupados, estiloDe, faixasDoPacote, getPasseio, validarPacote, type ItemPacote } from "@/lib/preco";
import { novoId, roteiro, useCarregado, useRoteiro } from "@/lib/roteiro";
import { linkWhats, montarMensagem } from "@/lib/whatsapp";
import { Icone } from "./Icone";
import { BarraCelular, BlocoChegada, Erros, LinhaFaixa, ModalAdicionado, Passo, Resumo } from "./reserva-partes";
import { CampoData, botao } from "./ui";

export function PacoteReserva({ pc, lang }: { pc: Pacote; lang: Idioma }) {
  const estado = useRoteiro();
  const carregado = useCarregado();
  const { chegada, partida } = estado;
  const faixas = useMemo(() => faixasDoPacote(pc), [pc]);
  const passeios = pc.passeios.map((s) => getPasseio(s)!).filter(Boolean);

  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [datas, setDatas] = useState<Record<string, ISO>>({});
  const [qtd, setQtd] = useState<Record<string, number>>(() => Object.fromEntries(faixas.map((f) => [f.id, f.padrao ?? 0])));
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
  const separado = passeios.reduce((s, p) => {
    return s + p.faixas.reduce((x, f) => x + (qtd[f.id] ?? 0) * f.preco, 0);
  }, 0);

  const item = (): ItemPacote => ({
    id: editandoId ?? novoId(),
    tipo: "pacote",
    pacote: pc.slug,
    datas,
    qtd: Object.fromEntries(Object.entries(qtd).filter(([, v]) => v > 0)),
  });
  const salvar = () => {
    setTentou(true);
    if (errosTodos.length) return;
    const it = item();
    if (editandoId) roteiro.atualizar(it);
    else roteiro.adicionar(it);
    setAdicionado(true);
  };
  const linkAgora = errosTodos.length ? null : linkWhats(montarMensagem([item()], estado, lang, true));

  return (
    <>
      <div id="reserva" className="scroll-mt-24 overflow-hidden rounded-[var(--radius-card)] border border-linha bg-papel">
        <div className="px-5 pb-4 pt-5">
          <p className="t-preco-destaque">
            {brl(pc.precoAdulto)} <span className="t-apoio font-sans font-normal text-tinta-2">{d("porAdulto", lang)}</span>
          </p>
          <p className="t-meta mt-1 text-tinta-2">{d("escolhaDatasPacote", lang)}</p>
        </div>

        <Passo n={1} titulo={d("chegada", lang)}>
          {carregado && <BlocoChegada lang={lang} rotuloVisivel={false} />}
        </Passo>

        <Passo n={2} titulo={d("passeiosDoPacote", lang)}>
          <div className="space-y-3">
            {passeios.map((p, i) => {
              const outras = new Set(Object.entries(datas).filter(([s]) => s !== p.slug).map(([, v]) => v));
              return (
                <div key={p.slug}>
                  <div className="mb-2 flex items-center gap-3">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                      <Image src={p.fotos[0]} alt="" fill sizes="40px" className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="t-rotulo">
                        {i + 1}. {t(p.nomeCurto, lang)}
                      </p>
                      <p className="t-meta text-tinta-2">{textoDias(p.dias, lang)}</p>
                    </div>
                  </div>
                  {carregado && (
                    <CampoData
                      key={`${p.slug}-${chegada}-${editandoId}`}
                      lang={lang}
                      rotulo={`${d("dataPasseio", lang)}: ${t(p.nomeCurto, lang)}`}
                      rotuloVisivel={false}
                      valor={datas[p.slug] ?? null}
                      aoEscolher={(iso) => setDatas((x) => ({ ...x, [p.slug]: iso }))}
                      bloqueado={(iso) => motivoIndisponivel(p, iso, chegada, partida) !== null || iso > pc.validoAte || outras.has(iso)}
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
                        <p>
                          <span className="font-semibold text-tinta">{d("saiEm", lang)}:</span> {textoDias(p.dias, lang).toLowerCase()}
                        </p>
                      }
                    />
                  )}
                </div>
              );
            })}
          </div>
        </Passo>

        <Passo n={3} titulo={d("pessoas", lang)}>
          <div className="divide-y divide-linha">
            {faixas.map((f) => (
              <LinhaFaixa key={f.id} f={f} lang={lang} valor={qtd[f.id] ?? 0} aoMudar={(n) => setQtd((q) => ({ ...q, [f.id]: n }))} />
            ))}
          </div>
        </Passo>

        <div className="space-y-4 border-t border-linha bg-areia/50 px-5 py-5">
          {Object.keys(datas).length > 0 && (
            <ul className="t-apoio space-y-1">
              {passeios
                .filter((p) => datas[p.slug])
                .sort((a, b) => datas[a.slug].localeCompare(datas[b.slug]))
                .map((p) => (
                  <li key={p.slug} className="flex items-center gap-2">
                    <Icone nome="calendar-days" className="text-xs text-tinta-3" />
                    <span className="font-semibold">{dataCurta(datas[p.slug], lang)}</span>
                    <span className="text-tinta-2">{t(p.nomeCurto, lang)}</span>
                  </li>
                ))}
            </ul>
          )}
          {calc.linhas.length > 0 && separado > calc.total && (
            <div className="t-apoio flex items-center justify-between rounded-xl bg-ambar-claro px-3.5 py-2.5 text-ambar-escuro">
              <span>
                {d("separado", lang)}: <span className="numeros line-through">{brl(separado)}</span>
              </span>
              <span className="font-semibold">{d("economia", lang, { v: brl(separado - calc.total) }).replace(/ por adulto| per adult/, "")}</span>
            </div>
          )}
          <Resumo c={calc} lang={lang} validade={pc.validoAte} />
          <Erros erros={erros.map((e) => e.msg)} />
          <div className="grid gap-2.5">
            <button type="button" onClick={salvar} className={`${botao.primario} h-12`}>
              <Icone nome={editandoId ? "check" : "plus"} className="text-sm" />
              {editandoId ? d("salvarAlteracoes", lang) : d("adicionarRoteiro", lang)}
            </button>
            {linkAgora ? (
              <a href={linkAgora} target="_blank" rel="noopener noreferrer" className={`${botao.secundario} h-12`}>
                <Icone nome="whatsapp" className="text-lg text-[#157a43]" />
                {d("reservarAgora", lang)}
              </a>
            ) : (
              <button type="button" onClick={() => setTentou(true)} className={`${botao.secundario} h-12`}>
                <Icone nome="whatsapp" className="text-lg text-[#157a43]" />
                {d("reservarAgora", lang)}
              </button>
            )}
          </div>
          <p className="t-meta text-center text-tinta-2">{d("semPagarAgora", lang)}</p>
        </div>
      </div>

      <BarraCelular alvo="reserva" lang={lang} rotuloPreco={d("pacote", lang)} preco={brl(pc.precoAdulto)} unidade={d("porAdulto", lang)} />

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
