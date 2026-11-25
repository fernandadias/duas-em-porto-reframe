"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { FaixaComPreco } from "@/content/tipos";
import { dataCurta, diaMes, hojeISO, proximaAlta } from "@/lib/datas";
import { d, rota, t, type Idioma } from "@/lib/i18n";
import { brl, riscado, type Calculo } from "@/lib/preco";
import { roteiro, useCarregado, useRoteiro } from "@/lib/roteiro";
import { Icone } from "./Icone";
import { Aviso, CampoData, Contador, botao } from "./ui";

/**
 * Passo do painel de reserva. O controle curto (data) fica em `extra`, na
 * mesma linha do título; listas (pessoas, adicionais) vão em `children`.
 * Passo resolvido troca o número por um check.
 */
export function Passo({
  n,
  titulo,
  children,
  extra,
  feito = false,
  erro,
}: {
  n: number;
  titulo: string;
  children?: React.ReactNode;
  extra?: React.ReactNode;
  feito?: boolean;
  erro?: string;
}) {
  return (
    <section className="border-t border-linha px-5 py-3">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h3 className="t-rotulo flex min-w-0 items-center gap-2.5">
          <span
            className={`numeros t-meta grid h-6 w-6 shrink-0 place-items-center rounded-full font-semibold transition-colors ${
              feito ? "bg-verde text-white" : "bg-areia-2 text-tinta"
            }`}
          >
            {feito ? (
              <>
                <Icone nome="check" className="text-[0.625rem]" />
                <span className="sr-only">{n}</span>
              </>
            ) : (
              n
            )}
          </span>
          {titulo}
        </h3>
        {extra}
      </div>
      {erro && <p className="t-meta mt-1.5 font-semibold text-alerta">{erro}</p>}
      {children && <div className="mt-3">{children}</div>}
    </section>
  );
}

/** Lugar da pílula de data enquanto o roteiro do navegador não carregou (a data depende dele). */
export function EsperaPilula() {
  return <span aria-hidden="true" className="block h-11 w-32" />;
}

/**
 * Pergunta a chegada se ainda não tem; se já tem, mostra e deixa alterar.
 * Com `n`, vira o passo do painel de reserva: título e data na mesma linha,
 * calendário por cima.
 */
export function BlocoChegada({ lang, erro, rotuloVisivel = true, n }: { lang: Idioma; erro?: string; rotuloVisivel?: boolean; n?: number }) {
  const { chegada } = useRoteiro();
  const carregado = useCarregado();
  const [editando, setEditando] = useState(false);
  if (n !== undefined)
    return (
      <Passo
        n={n}
        titulo={d("chegada", lang)}
        feito={carregado && !!chegada}
        erro={erro}
        extra={
          carregado ? (
            <CampoData
              lang={lang}
              modo="flutuante"
              gatilho="pilula"
              alinhar="fim"
              rotulo={d("quandoChega", lang)}
              icone="plane-arrival"
              valor={chegada}
              aoEscolher={(iso) => roteiro.definirChegada(iso)}
              min={hojeISO()}
              inicio={chegada}
              legenda={d("chegadaAjuda", lang)}
              erro={erro}
            />
          ) : (
            <EsperaPilula />
          )
        }
      />
    );
  if (chegada && !editando)
    return (
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-areia px-4 py-3">
        <span className="t-apoio flex items-center gap-2.5">
          <Icone nome="plane-arrival" className="text-mar" />
          <span>
            <span className="text-tinta-2">{d("chegada", lang)}:</span> <span className="font-semibold">{dataCurta(chegada, lang)}</span>
          </span>
        </span>
        <button type="button" onClick={() => setEditando(true)} className="t-rotulo-p font-semibold text-verde underline-offset-4 hover:underline">
          {d("alterar", lang)}
        </button>
      </div>
    );
  return (
    <CampoData
      lang={lang}
      rotulo={d("quandoChega", lang)}
      icone="plane-arrival"
      valor={chegada}
      aoEscolher={(iso) => {
        roteiro.definirChegada(iso);
        setEditando(false);
      }}
      abertoInicial={editando || !chegada}
      min={hojeISO()}
      inicio={chegada}
      legenda={d("chegadaAjuda", lang)}
      erro={erro}
      rotuloVisivel={rotuloVisivel}
    />
  );
}

export function LinhaFaixa({ f, valor, aoMudar, lang, max }: { f: FaixaComPreco; valor: number; aoMudar: (n: number) => void; lang: Idioma; max?: number }) {
  const de = riscado(f);
  return (
    <div className="flex items-center justify-between gap-3 py-1.5 first:pt-0 last:pb-0">
      <div className="min-w-0">
        <p className="t-rotulo">{t(f.rotulo, lang)}</p>
        <p className="t-meta mt-0.5 text-tinta-2">
          {f.detalhe && <span>{t(f.detalhe, lang)} · </span>}
          <span className="numeros whitespace-nowrap font-semibold text-tinta">
            {f.preco === null ? d("valorAConfirmar", lang).toLowerCase() : f.preco === 0 ? d("gratis", lang) : brl(f.preco)}
          </span>
          {de && <span className="numeros ml-1 whitespace-nowrap text-tinta-2 line-through">{brl(de)}</span>}
        </p>
      </div>
      <Contador valor={valor} aoMudar={aoMudar} max={f.max ?? max ?? 20} rotulo={t(f.rotulo, lang)} />
    </div>
  );
}

export function Resumo({ c, lang }: { c: Calculo; lang: Idioma }) {
  const temAlgo = c.linhas.length > 0;
  if (!temAlgo) return null;
  return (
    <div className="t-apoio space-y-3">
      <ul className="space-y-1.5 text-tinta-2">
        {c.linhas.map((l) => (
          <li key={l.id} className="flex justify-between gap-3">
            <span>
              {l.qtd > 0 && <span className="numeros">{l.qtd} × </span>}
              {l.rotulo}
            </span>
            <span className="numeros shrink-0">{c.aConfirmar ? "" : l.total === 0 ? d("gratis", lang) : brl(l.total)}</span>
          </li>
        ))}
      </ul>
      {c.aConfirmar ? (
        <Aviso tom="atencao">
          <p className="font-semibold">{d("valorAConfirmar", lang)}</p>
          <p className="mt-0.5">{d("semValorTexto", lang)}</p>
        </Aviso>
      ) : (
        <div className="space-y-1.5 border-t border-linha pt-3">
          <div className="flex items-baseline justify-between gap-3">
            <span className="t-rotulo">
              {d("total", lang)}
              {c.alta && <span className="t-meta ml-2 font-semibold text-ambar-escuro">{d("valorDeAlta", lang)}</span>}
            </span>
            <span className="t-preco-destaque">{brl(c.total)}</span>
          </div>
          <div className="flex justify-between text-tinta-2">
            <span>{d("sinalPix", lang)}</span>
            <span className="numeros font-semibold text-verde">{c.sinal === null ? d("sinalACombinar", lang) : brl(c.sinal)}</span>
          </div>
          {c.restante !== null && (
            <div className="flex justify-between text-tinta-2">
              <span>{d("restanteNoDia", lang)}</span>
              <span className="numeros">{brl(c.restante)}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Aviso de que os valores mudam na alta temporada, com as datas.
 * Calculado no navegador: a página fica em cache e o "hoje" do servidor envelhece.
 */
export function AvisoAlta({ lang, forma = "linha", className = "" }: { lang: Idioma; forma?: "linha" | "selo"; className?: string }) {
  const carregado = useCarregado();
  if (!carregado) return null;
  const p = proximaAlta();
  if (!p) return null;
  const texto =
    p.inicio <= hojeISO()
      ? d("altaEmCurso", lang, { fim: diaMes(p.fim, lang) })
      : d("altaAviso", lang, { inicio: diaMes(p.inicio, lang), fim: diaMes(p.fim, lang) });
  if (forma === "selo")
    return (
      <p className={`t-meta inline-flex items-center gap-2 rounded-full bg-ambar-claro px-3 py-1.5 font-semibold text-ambar-escuro ${className}`}>
        <Icone nome="calendar-days" className="text-xs" />
        {texto}
      </p>
    );
  return (
    <p className={`t-meta flex items-start gap-2 text-ambar-escuro ${className}`}>
      <Icone nome="calendar-days" className="mt-0.5 shrink-0 text-xs" />
      <span className="font-semibold">{texto}</span>
    </p>
  );
}

export function Erros({ erros }: { erros: string[] }) {
  if (!erros.length) return null;
  return (
    <div className="t-apoio rounded-xl bg-alerta-claro px-3.5 py-3 text-alerta" role="alert">
      {erros.map((e) => (
        <p key={e} className="flex gap-2">
          <Icone nome="alerta" className="mt-0.5 shrink-0" />
          {e}
        </p>
      ))}
    </div>
  );
}

/** Confirmação depois de adicionar. */
export function ModalAdicionado({ lang, titulo, detalhe, aoFechar }: { lang: Idioma; titulo: string; detalhe: string; aoFechar: () => void }) {
  const { itens } = useRoteiro();
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    ref.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && aoFechar();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [aoFechar]);
  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-tinta/40 sm:items-center" onClick={aoFechar} style={{ animation: "aparece 160ms ease-out" }}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="adicionado-titulo"
        className="w-full max-w-md rounded-t-3xl bg-papel p-6 pb-8 sm:rounded-3xl sm:pb-6"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: "sobe 220ms cubic-bezier(.2,.8,.2,1)" }}
      >
        <div className="flex items-start gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-verde text-white">
            <Icone nome="check" />
          </span>
          <div className="min-w-0">
            <h2 id="adicionado-titulo" className="t-card">
              {d("entrouNome", lang, { nome: titulo })}
            </h2>
            <p className="t-apoio mt-1 text-tinta-2">{detalhe}</p>
          </div>
        </div>
        <div className="mt-6 grid gap-2.5">
          <Link ref={ref} href={rota(lang, "/roteiro")} className={`${botao.primario} h-12`}>
            {d("verRoteiro", lang)}
            <span className="numeros t-meta rounded-full bg-white/15 px-2 py-0.5">{itens.length}</span>
          </Link>
          <Link href={rota(lang, "/#passeios")} className={`${botao.secundario} h-12`}>
            {d("continuarEscolhendo", lang)}
          </Link>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/** Barra fixa no celular: preço e atalho para o bloco de reserva. Some quando o bloco aparece. */
export function BarraCelular({ alvo, rotuloPreco, preco, unidade, lang }: { alvo: string; rotuloPreco: string; preco: string; unidade: string; lang: Idioma }) {
  const [visivel, setVisivel] = useState(true);
  const carregado = useCarregado();
  useEffect(() => {
    const el = document.getElementById(alvo);
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setVisivel(!e.isIntersecting), { threshold: 0.05 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [alvo]);
  if (!visivel || !carregado) return null;
  return createPortal(
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-linha bg-papel/95 px-5 py-3 backdrop-blur-md lg:hidden" style={{ animation: "sobe 200ms ease-out" }}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="t-meta text-tinta-2">{rotuloPreco}</p>
          <p className="t-preco">
            {preco} <span className="t-meta font-sans font-normal text-tinta-2">{unidade}</span>
          </p>
        </div>
        <a href={`#${alvo}`} className={`${botao.primario} t-rotulo-p h-11 font-semibold`}>
          {d("escolherData", lang)}
        </a>
      </div>
    </div>,
    document.body,
  );
}
