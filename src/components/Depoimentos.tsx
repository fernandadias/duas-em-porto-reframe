"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { depoimentos, prints, printsTamanho } from "@/content/depoimentos";
import { d, t, type Idioma } from "@/lib/i18n";
import { TelaCheia } from "./Galeria";
import { Icone } from "./Icone";

// Os depoimentos são mensagens de WhatsApp, então a seção usa a forma do
// balão de conversa. Embaixo, a faixa com todos os prints é a prova: a citação
// é a camada de leitura (legível e traduzida), o print mostra que aconteceu.

const foco = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

// A faixa ocupa a largura da tela, com o primeiro print alinhado ao texto do container (max-w-6xl).
const sangria =
  "px-[max(1.25rem,calc((100vw_-_72rem)/2_+_1.25rem))] scroll-px-[max(1.25rem,calc((100vw_-_72rem)/2_+_1.25rem))] md:px-[max(2rem,calc((100vw_-_72rem)/2_+_2rem))] md:scroll-px-[max(2rem,calc((100vw_-_72rem)/2_+_2rem))]";

export function Depoimentos({ lang }: { lang: Idioma }) {
  const [aberto, setAberto] = useState<number | null>(null);
  const faixa = useRef<HTMLUListElement>(null);
  const [ponta, setPonta] = useState({ inicio: true, fim: false });
  const medirPonta = () => {
    const el = faixa.current;
    if (!el) return;
    setPonta({ inicio: el.scrollLeft < 8, fim: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  const rolar = (sentido: 1 | -1) => {
    const el = faixa.current;
    if (!el) return;
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: sentido * el.clientWidth * 0.8, behavior: suave ? "smooth" : "auto" });
  };
  const destaque = depoimentos.find((x) => x.destaque)!;
  const baloes = depoimentos.filter((x) => !x.destaque);
  const traduzido = d("traduzidoDoPt", lang);
  const assinatura = (nome: string | null, contexto: string) => (nome ? `${nome}, ${contexto}` : contexto.charAt(0).toUpperCase() + contexto.slice(1));

  return (
    <section className="mt-20 bg-verde text-white md:mt-28">
      <div className="mx-auto max-w-6xl px-5 pt-16 md:px-8 md:pt-24">
        <h2 className="t-titulo max-w-[30ch]">{d("depoimentosTitulo", lang)}</h2>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <figure className="lg:sticky lg:top-28 lg:self-start">
            <blockquote className="t-citacao max-w-[24ch] tracking-[0.005em]">
              <span className="text-ambar">“</span>
              {t(destaque.texto, lang)}
              <span className="text-ambar">”</span>
            </blockquote>
            <figcaption className="t-apoio mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 tracking-[0.01em] text-white/80">
              <span>{assinatura(destaque.nome, t(destaque.contexto, lang))}</span>
              <button
                type="button"
                onClick={() => setAberto(destaque.print)}
                className={`inline-flex items-center gap-1.5 font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white ${foco}`}
              >
                <Icone nome="images" className="text-xs" />
                {d("verConversa", lang)}
              </button>
            </figcaption>
          </figure>

          <ul className="space-y-4">
            {baloes.map((x, i) => (
              <li key={x.id} className={`max-w-[32rem] ${i % 2 ? "sm:ml-10" : ""}`}>
                <div className="rounded-2xl rounded-tl-[4px] bg-papel px-4 pb-3 pt-3.5 text-tinta">
                  <p className="t-meta font-semibold text-verde">{assinatura(x.nome, t(x.contexto, lang))}</p>
                  <p className="t-corpo mt-1">{t(x.texto, lang)}</p>
                  <button
                    type="button"
                    onClick={() => setAberto(x.print)}
                    className="t-meta mt-2 inline-flex items-center gap-1.5 font-semibold text-tinta-2 underline decoration-tinta/25 underline-offset-4 hover:text-tinta hover:decoration-tinta"
                  >
                    <Icone nome="images" className="text-[0.7rem]" />
                    {d("verConversa", lang)}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
        {traduzido && <p className="t-meta mt-8 tracking-[0.01em] text-white/75">{traduzido}</p>}

        <div className="mt-14 border-t border-white/15 pt-8 md:mt-20">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h3 className="t-card">{d("printsTitulo", lang)}</h3>
              <p className="t-apoio mt-1 text-white/75">{d("printsApoio", lang, { n: prints.length })}</p>
            </div>
            <div className="hidden shrink-0 gap-2 sm:flex">
              {([-1, 1] as const).map((sentido) => (
                <button
                  key={sentido}
                  type="button"
                  onClick={() => rolar(sentido)}
                  disabled={sentido === -1 ? ponta.inicio : ponta.fim}
                  aria-label={d(sentido === -1 ? "anteriores" : "proximos", lang)}
                  className={`grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10 disabled:opacity-35 disabled:hover:bg-transparent ${foco}`}
                >
                  <Icone nome={sentido === -1 ? "chevron-left" : "chevron-right"} className="text-sm" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ul
        ref={faixa}
        onScroll={medirPonta}
        className={`sem-barra mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-16 md:pb-24 ${sangria}`}
      >
        {prints.map((src, i) => {
          const [w, h] = printsTamanho[i];
          return (
            <li key={src} className="shrink-0 snap-start">
              <button
                type="button"
                onClick={() => setAberto(i)}
                aria-label={d("printN", lang, { i: i + 1, n: prints.length })}
                className={`group block overflow-hidden rounded-xl ring-1 ring-white/15 ${foco}`}
              >
                <Image
                  src={src}
                  alt=""
                  width={w}
                  height={h}
                  sizes="(min-width: 640px) 320px, 260px"
                  className="h-60 w-auto transition-opacity group-hover:opacity-85 sm:h-72"
                />
              </button>
            </li>
          );
        })}
      </ul>

      {aberto !== null &&
        createPortal(
          <TelaCheia fotos={prints} inicio={aberto} alt={d("depoimentosTitulo", lang)} lang={lang} aoFechar={() => setAberto(null)} />,
          document.body,
        )}
    </section>
  );
}
