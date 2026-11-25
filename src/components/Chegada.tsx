"use client";

import { hojeISO } from "@/lib/datas";
import { d, type Idioma } from "@/lib/i18n";
import { roteiro, useCarregado, useRoteiro } from "@/lib/roteiro";
import { Icone } from "./Icone";
import { CampoData, botao } from "./ui";

/** Cartão do hero: a primeira pergunta do site é quando a pessoa chega. */
export function ChegadaHero({ lang }: { lang: Idioma }) {
  const { chegada } = useRoteiro();
  const carregado = useCarregado();
  return (
    <div className="rounded-3xl bg-papel p-4 shadow-flutua sm:p-5">
      <p className="t-card mb-3 px-1">{d("quandoChega", lang)}</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <CampoData
            lang={lang}
            modo="flutuante"
            rotulo={d("chegada", lang)}
            rotuloVisivel={false}
            icone="plane-arrival"
            valor={carregado ? chegada : null}
            aoEscolher={(iso) => roteiro.definirChegada(iso)}
            min={carregado ? hojeISO() : undefined}
            inicio={chegada}
            legenda={d("chegadaAjuda", lang)}
          />
        </div>
        <a href="#passeios" className={`${botao.primario} h-12 shrink-0 sm:h-auto`}>
          {d("verPasseios", lang)}
          <Icone nome="arrow-right" className="text-sm" />
        </a>
      </div>
    </div>
  );
}
