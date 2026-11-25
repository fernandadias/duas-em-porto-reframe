"use client";

import { useMemo, useState } from "react";
import { dataLonga, hojeISO, iniciaisSemana, nomeMes, paraISO, type ISO } from "@/lib/datas";
import { d, type Idioma } from "@/lib/i18n";
import type { Estilo } from "@/content/tipos";
import { corEstilo } from "./Estilo";
import { Icone } from "./Icone";

type Props = {
  lang: Idioma;
  valor: ISO | null;
  aoEscolher: (iso: ISO) => void;
  /** Dias que não podem ser escolhidos. */
  bloqueado?: (iso: ISO) => boolean;
  /** Dias sem nenhum passeio (31/12): além de bloqueados, aparecem riscados. */
  riscado?: (iso: ISO) => boolean;
  /** Dias que já têm passeio no roteiro, com o estilo do passeio (cor do ponto). */
  marcados?: Map<ISO, Estilo>;
  chegada?: ISO | null;
  /** Mês que abre primeiro. */
  inicio?: ISO | null;
  /** Não deixa voltar antes deste mês. */
  min?: ISO;
  legenda?: React.ReactNode;
};

export function Calendario({ lang, valor, aoEscolher, bloqueado, riscado, marcados, chegada, inicio, min, legenda }: Props) {
  const base = valor ?? inicio ?? hojeISO();
  const [ano, setAno] = useState(() => Number(base.slice(0, 4)));
  const [mes, setMes] = useState(() => Number(base.slice(5, 7)) - 1);
  const hoje = hojeISO();
  const minMes = (min ?? hoje).slice(0, 7);
  const atual = `${ano}-${String(mes + 1).padStart(2, "0")}`;
  const podeVoltar = atual > minMes;

  const dias = useMemo(() => {
    const primeiro = new Date(ano, mes, 1, 12);
    const vazios = primeiro.getDay();
    const total = new Date(ano, mes + 1, 0, 12).getDate();
    return [
      ...Array.from({ length: vazios }, () => null),
      ...Array.from({ length: total }, (_, i) => paraISO(new Date(ano, mes, i + 1, 12))),
    ];
  }, [ano, mes]);

  const mover = (n: number) => {
    const dt = new Date(ano, mes + n, 1, 12);
    setAno(dt.getFullYear());
    setMes(dt.getMonth());
  };

  return (
    <div className="select-none">
      <div className="mb-1 flex items-center justify-between">
        <button
          type="button"
          onClick={() => mover(-1)}
          disabled={!podeVoltar}
          aria-label={d("anterior", lang)}
          className="grid h-11 w-11 place-items-center rounded-full text-tinta-2 transition-colors hover:bg-areia-2 disabled:opacity-25 disabled:hover:bg-transparent"
        >
          <Icone nome="chevron-left" className="text-sm" />
        </button>
        <p className="t-rotulo" aria-live="polite">
          {nomeMes(ano, mes, lang)}
        </p>
        <button
          type="button"
          onClick={() => mover(1)}
          aria-label={d("proxima", lang)}
          className="grid h-11 w-11 place-items-center rounded-full text-tinta-2 transition-colors hover:bg-areia-2"
        >
          <Icone nome="chevron-right" className="text-sm" />
        </button>
      </div>
      <div className="t-meta grid grid-cols-7 text-center font-semibold text-tinta-2">
        {iniciaisSemana(lang).map((l, i) => (
          <span key={i} className="py-1.5" aria-hidden="true">
            {l}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-1" role="grid">
        {dias.map((iso, i) => {
          if (!iso) return <span key={`v${i}`} />;
          const off = iso < hoje || (bloqueado?.(iso) ?? false);
          const risco = iso >= hoje && iso !== valor && (riscado?.(iso) ?? false);
          const sel = iso === valor;
          const marc = marcados?.get(iso);
          const cheg = chegada === iso;
          return (
            <div key={iso} className="flex justify-center">
              <button
                type="button"
                disabled={off}
                onClick={() => aoEscolher(iso)}
                data-dia
                aria-pressed={sel}
                aria-label={dataLonga(iso, lang)}
                className={`t-rotulo-p relative grid aspect-square w-full max-w-11 place-items-center rounded-full transition-colors ${
                  sel
                    ? "bg-verde font-semibold text-white"
                    : off
                      ? "text-tinta-3/45"
                      : "font-medium text-tinta hover:bg-verde-claro"
                } ${iso === hoje && !sel ? "ring-1 ring-inset ring-linha-forte" : ""}`}
              >
                <span className={`numeros ${risco ? "line-through decoration-tinta-3/70" : ""}`}>{Number(iso.slice(8))}</span>
                {marc && (
                  <span
                    className={`absolute bottom-[3px] h-1.5 w-1.5 rounded-full ring-1 ring-inset ${sel ? "bg-white ring-white" : `${corEstilo[marc].ponto} ring-tinta/25`}`}
                    aria-hidden="true"
                  />
                )}
                {cheg && (
                  <Icone
                    nome="plane-arrival"
                    className={`absolute -right-0.5 -top-0.5 text-[0.6rem] ${sel ? "text-verde" : "text-mar"}`}
                  />
                )}
              </button>
            </div>
          );
        })}
      </div>
      {legenda && <div className="t-meta mt-3 border-t border-linha pt-3 text-tinta-2">{legenda}</div>}
    </div>
  );
}
