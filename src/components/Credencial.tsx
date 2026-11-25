"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { config } from "@/lib/catalogo";
import { d, type Idioma } from "@/lib/i18n";
import { Icone } from "./Icone";

/** Miniatura do certificado Cadastur. Ao toque, abre o certificado grande num modal. */
export function Credencial({ lang, className = "" }: { lang: Idioma; className?: string }) {
  const [aberto, setAberto] = useState(false);
  const gatilho = useRef<HTMLButtonElement>(null);
  const fechar = useRef<HTMLButtonElement>(null);
  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!aberto) return;
    const anterior = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    fechar.current?.focus();
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
      // Só há um botão dentro do modal: o Tab fica nele.
      if (e.key === "Tab") {
        e.preventDefault();
        fechar.current?.focus();
      }
    };
    document.addEventListener("keydown", tecla);
    const volta = gatilho.current;
    return () => {
      document.documentElement.style.overflow = anterior;
      document.removeEventListener("keydown", tecla);
      volta?.focus();
    };
  }, [aberto]);

  return (
    <>
      <button
        ref={gatilho}
        type="button"
        onClick={() => setAberto(true)}
        aria-label={d("verCredencial", lang)}
        className={`group relative shrink-0 cursor-zoom-in overflow-hidden rounded-lg border border-linha bg-white p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde ${className}`}
      >
        <Image src={config.cadastur.src} alt="" width={config.cadastur.largura} height={config.cadastur.altura} sizes="120px" className="h-full w-auto" />
        <span className="absolute inset-0 grid place-items-center bg-tinta/0 text-white opacity-0 transition group-hover:bg-tinta/35 group-hover:opacity-100">
          <Icone nome="plus" className="text-sm" />
        </span>
      </button>
      {aberto &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={d("credencialTitulo", lang)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0b1511]/90 p-4 sm:p-8"
            style={{ animation: "aparece 160ms ease-out" }}
            onClick={(e) => !caixa.current?.contains(e.target as Node) && setAberto(false)}
          >
            <div ref={caixa} className="relative w-full max-w-3xl">
              <button
                ref={fechar}
                type="button"
                onClick={() => setAberto(false)}
                aria-label={d("fechar", lang)}
                className="absolute -top-12 right-0 grid h-11 w-11 place-items-center rounded-full text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
              >
                <Icone nome="xmark" className="text-lg" />
              </button>
              <Image
                src={config.cadastur.src}
                alt={config.cadastur.alt || d("credencialTitulo", lang)}
                width={config.cadastur.largura}
                height={config.cadastur.altura}
                sizes="(min-width: 800px) 768px, 100vw"
                className="h-auto max-h-[78vh] w-full rounded-2xl object-contain"
              />
              <p className="t-apoio mt-3 text-center text-white/80">{d("credencialLegenda", lang)}</p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
