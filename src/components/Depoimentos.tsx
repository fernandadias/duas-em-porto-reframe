"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { depoimentos, prints } from "@/content/depoimentos";
import { d, t, type Idioma } from "@/lib/i18n";
import { TelaCheia } from "./Galeria";
import { Icone } from "./Icone";

// Os depoimentos são mensagens de WhatsApp, então a seção usa a forma do
// balão de conversa. O print original abre ao toque, como prova.

const foco = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function Depoimentos({ lang }: { lang: Idioma }) {
  const [aberto, setAberto] = useState<number | null>(null);
  const destaque = depoimentos.find((x) => x.destaque)!;
  const baloes = depoimentos.filter((x) => !x.destaque);
  const traduzido = d("traduzidoDoPt", lang);
  const assinatura = (nome: string | null, contexto: string) => (nome ? `${nome}, ${contexto}` : contexto.charAt(0).toUpperCase() + contexto.slice(1));

  return (
    <section className="mt-20 bg-verde text-white md:mt-28">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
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
                <div className="rounded-2xl rounded-tl-[4px] bg-papel px-4 pb-3 pt-3.5 text-tinta shadow-[0_1px_1px_rgb(0_0_0/0.12),0_10px_24px_-14px_rgb(0_0_0/0.5)]">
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

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-6">
          <button
            type="button"
            onClick={() => setAberto(0)}
            className={`t-rotulo-p inline-flex h-11 items-center gap-2 rounded-full border border-white/30 px-5 font-semibold text-white transition-colors hover:bg-white/10 ${foco}`}
          >
            <Icone nome="comments" className="text-sm" />
            {d("verTodasConversas", lang, { n: prints.length })}
          </button>
          {traduzido && <p className="t-meta tracking-[0.01em] text-white/75">{traduzido}</p>}
        </div>
      </div>

      {aberto !== null &&
        createPortal(
          <TelaCheia fotos={prints} inicio={aberto} alt={d("depoimentosTitulo", lang)} lang={lang} aoFechar={() => setAberto(null)} />,
          document.body,
        )}
    </section>
  );
}
