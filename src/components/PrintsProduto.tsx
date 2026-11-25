"use client";

import Image from "next/image";
import { useState } from "react";
import { createPortal } from "react-dom";
import type { ImagemMedida } from "@/content/tipos";
import type { Idioma } from "@/lib/i18n";
import { TelaCheia } from "./Galeria";

/** Prints de depoimento: miniaturas em fila que abrem em tela cheia. */
export function PrintsProduto({ prints, lang, titulo }: { prints: ImagemMedida[]; lang: Idioma; titulo: string }) {
  const [aberto, setAberto] = useState<number | null>(null);
  return (
    <>
      <ul className="sem-barra -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0">
        {prints.map((p, i) => (
          <li key={p.src} className="shrink-0 snap-start">
            <button
              type="button"
              onClick={() => setAberto(i)}
              aria-label={`${p.alt} (${i + 1}/${prints.length})`}
              className="group block overflow-hidden rounded-xl ring-1 ring-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Image src={p.src} alt="" width={p.largura} height={p.altura} sizes="240px" className="h-56 w-auto transition-opacity group-hover:opacity-85 md:h-52" />
            </button>
          </li>
        ))}
      </ul>
      {aberto !== null &&
        createPortal(
          <TelaCheia fotos={prints.map((p) => p.src)} inicio={aberto} alt={titulo} lang={lang} aoFechar={() => setAberto(null)} />,
          document.body,
        )}
    </>
  );
}
