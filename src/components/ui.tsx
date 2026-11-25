"use client";

import { useEffect, useRef, useState } from "react";
import type { ISO } from "@/lib/datas";
import { dataCurta } from "@/lib/datas";
import { d, type Idioma } from "@/lib/i18n";
import { Calendario } from "./Calendario";
import { Icone } from "./Icone";

import { botao } from "./estilos";

export { botao };

export function Contador({
  valor,
  aoMudar,
  min = 0,
  max = 20,
  rotulo,
}: {
  valor: number;
  aoMudar: (n: number) => void;
  min?: number;
  max?: number;
  rotulo: string;
}) {
  return (
    <div className="flex items-center gap-1" role="group" aria-label={rotulo}>
      <button
        type="button"
        onClick={() => aoMudar(Math.max(min, valor - 1))}
        disabled={valor <= min}
        aria-label={`- ${rotulo}`}
        className="grid h-9 w-9 place-items-center rounded-full border border-linha-forte text-tinta transition-colors hover:bg-areia-2 disabled:border-linha disabled:text-tinta-3/40 disabled:hover:bg-transparent"
      >
        <Icone nome="minus" className="text-xs" />
      </button>
      <span className="numeros t-rotulo w-7 text-center" aria-live="polite">
        {valor}
      </span>
      <button
        type="button"
        onClick={() => aoMudar(Math.min(max, valor + 1))}
        disabled={valor >= max}
        aria-label={`+ ${rotulo}`}
        className="grid h-9 w-9 place-items-center rounded-full border border-linha-forte text-tinta transition-colors hover:bg-areia-2 disabled:border-linha disabled:text-tinta-3/40"
      >
        <Icone nome="plus" className="text-xs" />
      </button>
    </div>
  );
}

/**
 * Campo de data que abre o calendário. "inline" empurra o conteúdo (painel de
 * reserva); "flutuante" abre por cima (hero) e vira folha no celular.
 */
export function CampoData({
  lang,
  rotulo,
  valor,
  aoEscolher,
  icone = "calendar-days",
  placeholder,
  modo = "inline",
  abertoInicial = false,
  erro,
  rotuloVisivel = true,
  ...cal
}: {
  lang: Idioma;
  rotulo: string;
  valor: ISO | null;
  aoEscolher: (iso: ISO) => void;
  icone?: string;
  placeholder?: string;
  modo?: "inline" | "flutuante";
  abertoInicial?: boolean;
  erro?: string;
  /** Esconde o rótulo quando o título vizinho já diz o que é o campo (continua no aria-label). */
  rotuloVisivel?: boolean;
} & Omit<React.ComponentProps<typeof Calendario>, "lang" | "valor" | "aoEscolher">) {
  const [aberto, setAberto] = useState(abertoInicial);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!aberto || modo !== "flutuante") return;
    const fora = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setAberto(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    document.addEventListener("mousedown", fora);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", fora);
      document.removeEventListener("keydown", esc);
    };
  }, [aberto, modo]);

  const escolher = (iso: ISO) => {
    aoEscolher(iso);
    setAberto(false);
  };

  const gatilho = (
    <button
      type="button"
      onClick={() => setAberto((v) => !v)}
      aria-expanded={aberto}
      aria-label={rotuloVisivel ? undefined : `${rotulo}: ${valor ? dataCurta(valor, lang) : (placeholder ?? d("escolherData", lang))}`}
      className={`flex w-full items-center gap-3 rounded-2xl border bg-papel px-4 text-left transition-colors ${rotuloVisivel ? "py-3" : "py-3.5"} ${
        erro ? "border-alerta/60" : aberto ? "border-verde" : "border-linha-forte hover:border-tinta/40"
      }`}
    >
      <Icone nome={icone} className="text-tinta-2" />
      <span className="min-w-0 flex-1">
        {rotuloVisivel && <span className="t-meta block text-tinta-2">{rotulo}</span>}
        <span className={`t-rotulo block truncate ${valor ? "text-tinta" : "font-normal text-tinta-2"}`}>
          {valor ? dataCurta(valor, lang) : (placeholder ?? d("escolherData", lang))}
        </span>
      </span>
      <Icone nome="chevron-down" className={`text-xs text-tinta-3 transition-transform ${aberto ? "rotate-180" : ""}`} />
    </button>
  );

  if (modo === "inline")
    return (
      <div>
        {gatilho}
        {erro && !aberto && <p className="t-meta mt-1.5 font-semibold text-alerta">{erro}</p>}
        {aberto && (
          <div className="mt-2 rounded-2xl border border-linha bg-papel p-3" style={{ animation: "aparece 160ms ease-out" }}>
            <Calendario lang={lang} valor={valor} aoEscolher={escolher} {...cal} />
          </div>
        )}
      </div>
    );

  return (
    <div ref={ref} className="relative">
      {gatilho}
      {aberto && (
        <>
          <div className="fixed inset-0 z-40 bg-tinta/30 sm:hidden" onClick={() => setAberto(false)} />
          <div
            className="fixed inset-x-0 bottom-0 z-50 rounded-t-3xl border border-linha bg-papel p-5 pb-8 sm:absolute sm:inset-x-auto sm:bottom-auto sm:left-0 sm:top-[calc(100%+8px)] sm:w-[340px] sm:rounded-3xl sm:p-4"
            style={{ animation: "sobe 180ms ease-out" }}
          >
            <p className="t-card mb-3 sm:hidden">{rotulo}</p>
            <Calendario lang={lang} valor={valor} aoEscolher={escolher} {...cal} />
          </div>
        </>
      )}
    </div>
  );
}

export function Aviso({ tom = "info", children, icone }: { tom?: "info" | "atencao" | "erro"; children: React.ReactNode; icone?: string }) {
  const estilos = {
    info: "bg-mar-claro text-[#0f5753]",
    atencao: "bg-ambar-claro text-ambar-escuro",
    erro: "bg-alerta-claro text-alerta",
  };
  const ic = icone ?? (tom === "info" ? "circle-info" : "alerta");
  return (
    <div className={`t-apoio flex gap-2.5 rounded-xl px-3.5 py-3 ${estilos[tom]}`}>
      <Icone nome={ic} className="mt-0.5 shrink-0" />
      <div>{children}</div>
    </div>
  );
}
