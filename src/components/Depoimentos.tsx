"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Depoimento, ImagemMedida } from "@/content/tipos";
import { d, t, type Idioma } from "@/lib/i18n";
import { TelaCheia } from "./Galeria";
import { Icone } from "./Icone";

// Prova social da home: o título, uma frase de cliente (legível e traduzida) e o
// carrossel com os prints, que são a prova de que a conversa aconteceu.

const foco = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

// A faixa ocupa a largura da tela, com o primeiro print alinhado ao texto do container (max-w-6xl).
const sangria =
  "px-[max(1.25rem,calc((100vw_-_72rem)/2_+_1.25rem))] scroll-px-[max(1.25rem,calc((100vw_-_72rem)/2_+_1.25rem))] md:px-[max(2rem,calc((100vw_-_72rem)/2_+_2rem))] md:scroll-px-[max(2rem,calc((100vw_-_72rem)/2_+_2rem))]";

export function Depoimentos({ lang, depoimentos, prints }: { lang: Idioma; depoimentos: Depoimento[]; prints: ImagemMedida[] }) {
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
  // Na home entra só a frase em destaque; as outras ficam no conteúdo como opção.
  const destaque = depoimentos.find((x) => x.destaque) ?? depoimentos[0];
  if (!destaque) return null;
  const traduzido = d("traduzidoDoPt", lang);
  const assinatura = destaque.nome ? `${destaque.nome}, ${t(destaque.contexto, lang)}` : t(destaque.contexto, lang);

  return (
    <section className="mt-20 bg-verde text-white md:mt-28">
      <div className="mx-auto max-w-6xl px-5 pt-16 md:px-8 md:pt-24">
        <h2 className="t-titulo max-w-[30ch]">{d("depoimentosTitulo", lang)}</h2>
        <figure className="mt-10 lg:mt-12">
          <blockquote className="t-citacao max-w-[30ch] tracking-[0.005em]">
            <span className="text-ambar">“</span>
            {t(destaque.texto, lang)}
            <span className="text-ambar">”</span>
          </blockquote>
          <figcaption className="t-apoio mt-5 tracking-[0.01em] text-white/80">
            {assinatura}
            {traduzido && <span className="text-white/65"> · {traduzido}</span>}
          </figcaption>
        </figure>
      </div>

      <ul
        ref={faixa}
        onScroll={medirPonta}
        aria-label={d("depoimentosTitulo", lang)}
        className={`sem-barra mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 lg:mt-12 ${sangria}`}
      >
        {prints.map((print, i) => {
          return (
            <li key={print.src} className="shrink-0 snap-start">
              <button
                type="button"
                onClick={() => setAberto(i)}
                aria-label={d("printN", lang, { i: i + 1, n: prints.length })}
                className={`group block overflow-hidden rounded-xl ring-1 ring-white/15 ${foco}`}
              >
                <Image
                  src={print.src}
                  alt=""
                  width={print.largura}
                  height={print.altura}
                  sizes="(min-width: 640px) 320px, 260px"
                  className="h-60 w-auto transition-opacity group-hover:opacity-85 sm:h-72"
                />
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mx-auto flex max-w-6xl justify-end gap-2 px-5 pb-16 pt-5 md:px-8 md:pb-24">
        {([-1, 1] as const).map((sentido) => (
          <button
            key={sentido}
            type="button"
            onClick={() => rolar(sentido)}
            disabled={sentido === -1 ? ponta.inicio : ponta.fim}
            aria-label={d(sentido === -1 ? "anteriores" : "proximos", lang)}
            className={`hidden h-11 w-11 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10 disabled:opacity-35 disabled:hover:bg-transparent sm:grid ${foco}`}
          >
            <Icone nome={sentido === -1 ? "chevron-left" : "chevron-right"} className="text-sm" />
          </button>
        ))}
      </div>

      {aberto !== null &&
        createPortal(
          <TelaCheia fotos={prints.map((p) => p.src)} inicio={aberto} alt={d("depoimentosTitulo", lang)} lang={lang} aoFechar={() => setAberto(null)} />,
          document.body,
        )}
    </section>
  );
}
