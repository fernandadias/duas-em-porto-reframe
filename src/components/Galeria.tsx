"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { d, type Idioma } from "@/lib/i18n";
import { Icone } from "./Icone";

export function TelaCheia({ fotos, inicio, alt, lang, aoFechar }: { fotos: string[]; inicio: number; alt: string; lang: Idioma; aoFechar: () => void }) {
  const [i, setI] = useState(inicio);
  const ir = useCallback((n: number) => setI((v) => (v + n + fotos.length) % fotos.length), [fotos.length]);
  const toque = useRef<number | null>(null);
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") aoFechar();
      if (e.key === "ArrowRight") ir(1);
      if (e.key === "ArrowLeft") ir(-1);
    };
    document.addEventListener("keydown", tecla);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tecla);
      document.body.style.overflow = overflow;
    };
  }, [aoFechar, ir]);

  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col bg-[#0b1511]"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      style={{ animation: "aparece 160ms ease-out" }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white">
        <span className="numeros t-apoio text-white/75">
          {i + 1} / {fotos.length}
        </span>
        <button type="button" onClick={aoFechar} aria-label={d("fechar", lang)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10">
          <Icone nome="xmark" className="text-lg" />
        </button>
      </div>
      <div
        className="relative flex-1"
        onTouchStart={(e) => (toque.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (toque.current === null) return;
          const dx = e.changedTouches[0].clientX - toque.current;
          if (Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1);
          toque.current = null;
        }}
      >
        <Image key={fotos[i]} src={fotos[i]} alt={`${alt} ${i + 1}`} fill sizes="100vw" className="object-contain" />
        <button
          type="button"
          onClick={() => ir(-1)}
          aria-label={d("anterior", lang)}
          className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:grid"
        >
          <Icone nome="chevron-left" />
        </button>
        <button
          type="button"
          onClick={() => ir(1)}
          aria-label={d("proxima", lang)}
          className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:grid"
        >
          <Icone nome="chevron-right" />
        </button>
      </div>
      <div className="sem-barra flex gap-2 overflow-x-auto px-4 py-3">
        {fotos.map((f, n) => (
          <button
            key={f}
            type="button"
            onClick={() => setI(n)}
            className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-lg transition-opacity ${n === i ? "ring-2 ring-white" : "opacity-50 hover:opacity-90"}`}
          >
            <Image src={f} alt="" fill sizes="56px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function Galeria({ fotos, alt, lang }: { fotos: string[]; alt: string; lang: Idioma }) {
  const [aberta, setAberta] = useState<number | null>(null);
  const [atual, setAtual] = useState(0);
  const trilho = useRef<HTMLDivElement>(null);

  return (
    <>
      {/* Celular: carrossel */}
      <div className="relative md:hidden">
        <div
          ref={trilho}
          className="sem-barra flex snap-x snap-mandatory overflow-x-auto"
          onScroll={(e) => {
            const el = e.currentTarget;
            setAtual(Math.round(el.scrollLeft / el.clientWidth));
          }}
        >
          {fotos.map((f, i) => (
            <button key={f} type="button" onClick={() => setAberta(i)} className="relative aspect-[4/3] w-full shrink-0 snap-center">
              <Image src={f} alt={`${alt} ${i + 1}`} fill priority={i === 0} sizes="100vw" className="object-cover" />
            </button>
          ))}
        </div>
        <span className="numeros pointer-events-none absolute bottom-3 right-3 rounded-full bg-tinta/70 px-2.5 py-1 t-meta font-semibold text-white">
          {atual + 1} / {fotos.length}
        </span>
      </div>

      {/* Desktop: mosaico */}
      <div className="relative hidden h-[460px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-[var(--radius-card)] md:grid">
        {fotos.slice(0, 5).map((f, i) => (
          <button
            key={f}
            type="button"
            onClick={() => setAberta(i)}
            className={`group relative overflow-hidden bg-areia-2 ${i === 0 ? "col-span-2 row-span-2" : ""}`}
          >
            <Image
              src={f}
              alt={`${alt} ${i + 1}`}
              fill
              priority={i === 0}
              sizes={i === 0 ? "600px" : "300px"}
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setAberta(0)}
          className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-papel px-4 py-2.5 t-rotulo-p font-semibold shadow-card hover:bg-areia"
        >
          <Icone nome="images" />
          {d("verFotos", lang, { n: fotos.length })}
        </button>
      </div>

      {aberta !== null && <TelaCheia fotos={fotos} inicio={aberta} alt={alt} lang={lang} aoFechar={() => setAberta(null)} />}
    </>
  );
}
