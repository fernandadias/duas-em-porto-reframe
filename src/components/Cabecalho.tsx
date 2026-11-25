"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import BandeiraAR from "country-flag-icons/react/3x2/AR";
import BandeiraBR from "country-flag-icons/react/3x2/BR";
import BandeiraUS from "country-flag-icons/react/3x2/US";
import { IDIOMAS, d, nomesIdioma, rota, type Idioma } from "@/lib/i18n";
import { useCarregado, useRoteiro } from "@/lib/roteiro";
import { linkWhatsSimples } from "@/lib/whatsapp";
import { Icone } from "./Icone";

// Bandeira de cada idioma (SVG do country-flag-icons, MIT). O espanhol usa a da
// Argentina porque é de lá a maior parte do público hispânico. A confirmar com as clientes.
const bandeiras = { pt: BandeiraBR, en: BandeiraUS, es: BandeiraAR } satisfies Record<Idioma, unknown>;

/** Bandeira decorativa: o nome do idioma vai sempre ao lado, em texto. */
function Bandeira({ lang }: { lang: Idioma }) {
  const Svg = bandeiras[lang];
  return (
    <span className="inline-flex h-[14px] w-[21px] shrink-0 overflow-hidden rounded-[3px] outline-1 -outline-offset-1 outline-linha">
      <Svg aria-hidden="true" className="h-full w-full" />
    </span>
  );
}

function TrocaIdioma({ lang }: { lang: Idioma }) {
  const caminho = usePathname();
  const [aberto, setAberto] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const idMenu = useId();
  useEffect(() => {
    if (!aberto) return;
    const fora = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setAberto(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    document.addEventListener("mousedown", fora);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", fora);
      document.removeEventListener("keydown", esc);
    };
  }, [aberto]);
  const resto = caminho.replace(/^\/(pt|en|es)(?=\/|$)/, "");
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        aria-controls={idMenu}
        aria-label={`${d("idioma", lang)}: ${nomesIdioma[lang]}`}
        className="t-rotulo-p flex h-10 items-center gap-2 rounded-full px-3 font-medium text-tinta-2 transition-colors hover:bg-areia-2 hover:text-tinta"
      >
        <Bandeira lang={lang} />
        <span className="uppercase sm:hidden">{lang}</span>
        <span className="hidden sm:inline">{nomesIdioma[lang]}</span>
        <Icone nome="chevron-down" className={`text-xs text-tinta-3 transition-transform ${aberto ? "rotate-180" : ""}`} />
      </button>
      {aberto && (
        <ul id={idMenu} className="absolute right-0 top-12 z-50 w-44 overflow-hidden rounded-2xl border border-linha-forte bg-papel p-1">
          {IDIOMAS.map((l) => (
            <li key={l}>
              <Link
                href={`/${l}${resto}`}
                onClick={() => setAberto(false)}
                className={`t-rotulo-p flex items-center gap-2.5 rounded-xl px-3 py-2.5 ${l === lang ? "bg-verde-claro font-semibold text-verde" : "text-tinta hover:bg-areia"}`}
                hrefLang={l}
                lang={l}
                aria-current={l === lang ? "true" : undefined}
              >
                <Bandeira lang={l} />
                <span className="flex-1">{nomesIdioma[l]}</span>
                {l === lang && <Icone nome="check" className="text-xs" />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Cabecalho({ lang }: { lang: Idioma }) {
  const { itens } = useRoteiro();
  const carregado = useCarregado();
  const n = carregado ? itens.length : 0;
  const [pulo, setPulo] = useState(false);
  const anterior = useRef(n);
  useEffect(() => {
    if (n > anterior.current) {
      setPulo(true);
      const t = setTimeout(() => setPulo(false), 500);
      anterior.current = n;
      return () => clearTimeout(t);
    }
    anterior.current = n;
  }, [n]);

  // No topo da página o cabeçalho fica alto (só a partir de lg). Depois de rolar,
  // volta ao compacto. Os dois limites diferentes evitam o vaivém: ao encolher, o
  // conteúdo sobe 45 px e a rolagem não pode cair de volta abaixo do limite de subir.
  const [topo, setTopo] = useState(true);
  useEffect(() => {
    let quadro = 0;
    const medir = () => {
      quadro = 0;
      const y = window.scrollY;
      setTopo((alto) => (alto ? y < 96 : y < 16));
    };
    const aoRolar = () => {
      if (!quadro) quadro = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => {
      window.removeEventListener("scroll", aoRolar);
      cancelAnimationFrame(quadro);
    };
  }, []);
  const suave = "motion-safe:transition-[height] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]";

  const nav = [
    { href: rota(lang, "/#passeios"), rotulo: d("passeios", lang) },
    { href: rota(lang, "/#pacotes"), rotulo: d("pacotes", lang) },
    { href: rota(lang, "/#como-funciona"), rotulo: d("comoFunciona", lang) },
    { href: rota(lang, "/blog"), rotulo: d("blog", lang) },
    { href: rota(lang, "/politicas"), rotulo: d("politicas", lang) },
  ];

  return (
    <header className="sticky top-0 z-40">
      <div className={`arco-iris h-[3px] ${topo ? "lg:h-2" : ""} ${suave}`} />
      <div className="border-b border-linha bg-papel">
        <div className={`mx-auto flex h-16 max-w-6xl items-center gap-4 px-5 md:px-8 ${topo ? "lg:h-[104px]" : ""} ${suave}`}>
          <Link href={rota(lang)} className="shrink-0" aria-label="Duas em Porto">
            <Image
              src="/img/marca/logo-preta.png"
              alt="Duas em Porto"
              width={678}
              height={386}
              priority
              className={`h-9 w-auto ${topo ? "lg:h-16" : ""} ${suave}`}
            />
          </Link>
          <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Principal">
            {nav.map((l) => (
              <Link key={l.href} href={l.href} className="t-rotulo-p rounded-full px-3.5 py-2 font-medium text-tinta-2 transition-colors hover:bg-areia-2 hover:text-tinta">
                {l.rotulo}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <TrocaIdioma lang={lang} />
            <a
              href={linkWhatsSimples(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="t-rotulo-p hidden h-10 items-center gap-2 rounded-full px-3 font-medium text-tinta-2 transition-colors hover:bg-areia-2 hover:text-tinta md:flex"
              aria-label={d("falarWhats", lang)}
            >
              <Icone nome="whatsapp" className="text-lg text-[#1f9e55]" />
              <span className="hidden xl:inline">{d("falarWhats", lang)}</span>
            </a>
            <Link
              href={rota(lang, "/roteiro")}
              className={`t-rotulo-p ml-1 flex h-10 items-center gap-2 rounded-full pl-3.5 pr-2 font-semibold transition-colors ${
                n > 0 ? "bg-verde text-white hover:bg-verde-2" : "border border-linha-forte text-tinta hover:bg-areia-2"
              }`}
            >
              <Icone nome="suitcase" className="text-[0.95rem]" />
              <span>{d("roteiro", lang)}</span>
              <span
                className={`numeros t-meta grid h-6 min-w-6 place-items-center rounded-full px-1.5 font-semibold ${n > 0 ? "bg-ambar text-tinta" : "bg-areia-2 text-tinta-2"}`}
                style={pulo ? { animation: "pulo 450ms ease-out" } : undefined}
                aria-label={`${n}`}
              >
                {n}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
