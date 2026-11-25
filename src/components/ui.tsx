"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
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
    <div className="flex shrink-0 items-center gap-1" role="group" aria-label={rotulo}>
      <button
        type="button"
        onClick={() => aoMudar(Math.max(min, valor - 1))}
        disabled={valor <= min}
        aria-label={`- ${rotulo}`}
        className="grid h-11 w-11 place-items-center rounded-full border border-linha-forte text-tinta transition-colors hover:bg-areia-2 disabled:border-linha disabled:text-tinta-3/40 disabled:hover:bg-transparent"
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
        className="grid h-11 w-11 place-items-center rounded-full border border-linha-forte text-tinta transition-colors hover:bg-areia-2 disabled:border-linha disabled:text-tinta-3/40"
      >
        <Icone nome="plus" className="text-xs" />
      </button>
    </div>
  );
}

const FOCAVEIS = 'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])';

function useMidia(consulta: string) {
  return useSyncExternalStore(
    (avisar) => {
      const m = window.matchMedia(consulta);
      m.addEventListener("change", avisar);
      return () => m.removeEventListener("change", avisar);
    },
    () => window.matchMedia(consulta).matches,
    () => false,
  );
}

const nada = () => () => {};
function useNoNavegador() {
  return useSyncExternalStore(
    nada,
    () => true,
    () => false,
  );
}

/**
 * Campo de data que abre o calendário.
 * - "inline" empurra o conteúdo logo abaixo do campo (sem caixa própria).
 * - "flutuante" abre por cima: popover preso ao gatilho a partir de 640 px e
 *   folha de baixo no celular, com foco preso, fundo travado e botão de fechar.
 * O gatilho pode ser o campo de largura total ou uma pílula compacta, para
 * ficar na mesma linha do título do passo.
 */
export function CampoData({
  lang,
  rotulo,
  valor,
  aoEscolher,
  icone = "calendar-days",
  placeholder,
  modo = "inline",
  gatilho: forma = "campo",
  alinhar = "inicio",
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
  /** "pilula" mostra só o valor (ou "Escolher") e cabe ao lado do título do passo. */
  gatilho?: "campo" | "pilula";
  /** Lado do gatilho em que o popover se alinha. */
  alinhar?: "inicio" | "fim";
  abertoInicial?: boolean;
  erro?: string;
  /** Esconde o rótulo quando o título vizinho já diz o que é o campo (continua no aria-label). */
  rotuloVisivel?: boolean;
} & Omit<React.ComponentProps<typeof Calendario>, "lang" | "valor" | "aoEscolher">) {
  const [aberto, setAberto] = useState(abertoInicial);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const gatilhoRef = useRef<HTMLButtonElement>(null);
  const caixaRef = useRef<HTMLDivElement>(null);
  const flutua = modo === "flutuante";
  const folha = useMidia("(max-width: 639.98px)");
  const noNavegador = useNoNavegador();
  const abertoFlutuante = aberto && flutua && noNavegador;

  const fechar = useCallback((devolverFoco = true) => {
    setAberto(false);
    setPos(null);
    if (devolverFoco) gatilhoRef.current?.focus({ preventScroll: true });
  }, []);

  // Popover: posição fixa calculada a partir do gatilho, para não ser cortado
  // por painéis com rolagem. Vira para cima quando não cabe embaixo.
  useLayoutEffect(() => {
    if (!abertoFlutuante || folha) return;
    const posicionar = () => {
      const g = gatilhoRef.current;
      const c = caixaRef.current;
      if (!g || !c) return;
      const r = g.getBoundingClientRect();
      const larg = c.offsetWidth;
      const alt = c.offsetHeight;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const left = Math.max(8, Math.min(alinhar === "fim" ? r.right - larg : r.left, vw - larg - 8));
      let top = r.bottom + 8;
      if (top + alt > vh - 8) top = r.top - 8 - alt >= 8 ? r.top - 8 - alt : Math.max(8, vh - 8 - alt);
      setPos((p) => (p && p.top === top && p.left === left ? p : { top, left }));
    };
    posicionar();
    let quadro = 0;
    const agendar = () => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(posicionar);
    };
    const obs = new ResizeObserver(agendar);
    if (caixaRef.current) obs.observe(caixaRef.current);
    window.addEventListener("scroll", agendar, true);
    window.addEventListener("resize", agendar);
    return () => {
      cancelAnimationFrame(quadro);
      obs.disconnect();
      window.removeEventListener("scroll", agendar, true);
      window.removeEventListener("resize", agendar);
    };
  }, [abertoFlutuante, folha, alinhar]);

  // Fora, Esc e foco preso dentro do calendário enquanto ele está aberto.
  useEffect(() => {
    if (!abertoFlutuante) return;
    const fora = (e: PointerEvent) => {
      const alvo = e.target as Node;
      if (caixaRef.current?.contains(alvo) || gatilhoRef.current?.contains(alvo)) return;
      fechar(folha);
    };
    const teclas = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        fechar();
        return;
      }
      const caixa = caixaRef.current;
      if (e.key !== "Tab" || !caixa) return;
      const focaveis = [...caixa.querySelectorAll<HTMLElement>(FOCAVEIS)];
      if (!focaveis.length) return;
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      const ativo = document.activeElement;
      if (!caixa.contains(ativo)) {
        e.preventDefault();
        primeiro.focus();
      } else if (e.shiftKey && ativo === primeiro) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && ativo === ultimo) {
        e.preventDefault();
        primeiro.focus();
      }
    };
    document.addEventListener("pointerdown", fora);
    document.addEventListener("keydown", teclas);
    const quadro = requestAnimationFrame(() => {
      const caixa = caixaRef.current;
      if (!caixa) return;
      const alvo =
        caixa.querySelector<HTMLElement>('[data-dia][aria-pressed="true"]') ?? caixa.querySelector<HTMLElement>("[data-dia]:not(:disabled)") ?? caixa;
      alvo.focus({ preventScroll: true });
    });
    return () => {
      cancelAnimationFrame(quadro);
      document.removeEventListener("pointerdown", fora);
      document.removeEventListener("keydown", teclas);
    };
  }, [abertoFlutuante, folha, fechar]);

  // Folha do celular: o fundo não rola enquanto ela está aberta.
  useEffect(() => {
    if (!abertoFlutuante || !folha) return;
    const html = document.documentElement;
    const antes = [html.style.overflow, document.body.style.overflow];
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      html.style.overflow = antes[0];
      document.body.style.overflow = antes[1];
    };
  }, [abertoFlutuante, folha]);

  const escolher = (iso: ISO) => {
    aoEscolher(iso);
    if (flutua) fechar();
    else setAberto(false);
  };

  const textoValor = valor ? dataCurta(valor, lang) : (placeholder ?? d("escolherData", lang));
  const estadoBorda = erro ? "border-alerta/60" : aberto ? "border-verde" : "border-linha-forte hover:border-tinta/40";
  const comuns = {
    ref: gatilhoRef,
    type: "button" as const,
    onClick: () => (aberto ? fechar(false) : setAberto(true)),
    "aria-expanded": aberto,
    "aria-haspopup": flutua ? ("dialog" as const) : undefined,
    "aria-invalid": erro ? true : undefined,
  };

  const gatilho =
    forma === "pilula" ? (
      <button
        {...comuns}
        aria-label={`${rotulo}: ${valor ? dataCurta(valor, lang) : d("escolher", lang)}`}
        className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full border bg-papel pl-3.5 pr-3 transition-colors ${
          erro ? "border-alerta/60" : aberto ? "border-verde" : "border-linha hover:border-linha-forte"
        }`}
      >
        <Icone nome={icone} className={`text-sm ${valor ? "text-tinta-2" : "text-verde"}`} />
        <span className={`t-rotulo-p whitespace-nowrap font-semibold ${valor ? "numeros text-tinta" : "text-verde"}`}>
          {valor ? dataCurta(valor, lang) : d("escolher", lang)}
        </span>
        <Icone nome="chevron-down" className={`text-[0.625rem] text-tinta-3 transition-transform ${aberto ? "rotate-180" : ""}`} />
      </button>
    ) : (
      <button
        {...comuns}
        aria-label={rotuloVisivel ? undefined : `${rotulo}: ${textoValor}`}
        className={`flex w-full items-center gap-3 rounded-2xl border bg-papel px-4 text-left transition-colors ${rotuloVisivel ? "py-3" : "py-3.5"} ${estadoBorda}`}
      >
        <Icone nome={icone} className="text-tinta-2" />
        <span className="min-w-0 flex-1">
          {rotuloVisivel && <span className="t-meta block text-tinta-2">{rotulo}</span>}
          <span className={`t-rotulo block truncate ${valor ? "text-tinta" : "font-normal text-tinta-2"}`}>{textoValor}</span>
        </span>
        <Icone nome="chevron-down" className={`text-xs text-tinta-3 transition-transform ${aberto ? "rotate-180" : ""}`} />
      </button>
    );

  if (!flutua)
    return (
      <div>
        {gatilho}
        {erro && !aberto && <p className="t-meta mt-1.5 font-semibold text-alerta">{erro}</p>}
        {aberto && (
          <div className="mt-3 px-1" style={{ animation: "aparece 160ms ease-out" }}>
            <Calendario lang={lang} valor={valor} aoEscolher={escolher} {...cal} />
          </div>
        )}
      </div>
    );

  const calendario = <Calendario lang={lang} valor={valor} aoEscolher={escolher} {...cal} />;

  return (
    <>
      {forma === "pilula" ? (
        gatilho
      ) : (
        <div>
          {gatilho}
          {erro && !aberto && <p className="t-meta mt-1.5 font-semibold text-alerta">{erro}</p>}
        </div>
      )}
      {abertoFlutuante &&
        createPortal(
          folha ? (
            <>
              <div className="fixed inset-0 z-[55] bg-tinta/30" aria-hidden="true" style={{ animation: "aparece 160ms ease-out" }} />
              <div
                ref={caixaRef}
                role="dialog"
                aria-modal="true"
                aria-label={rotulo}
                tabIndex={-1}
                className="fixed inset-x-0 bottom-0 z-[56] max-h-[92dvh] overflow-y-auto overscroll-contain rounded-t-3xl border border-linha bg-papel px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 outline-none"
                style={{ animation: "sobe 180ms ease-out" }}
              >
                <div className="mb-1 flex items-center justify-between gap-3">
                  <p className="t-card min-w-0">{rotulo}</p>
                  <button
                    type="button"
                    onClick={() => fechar()}
                    aria-label={d("fechar", lang)}
                    className="-mr-2 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-linha text-tinta transition-colors hover:border-linha-forte"
                  >
                    <Icone nome="xmark" />
                  </button>
                </div>
                {calendario}
              </div>
            </>
          ) : (
            <div
              ref={caixaRef}
              role="dialog"
              aria-modal="true"
              aria-label={rotulo}
              tabIndex={-1}
              className="fixed z-50 w-[360px] max-w-[calc(100vw-16px)] rounded-3xl border border-linha-forte bg-papel p-4 outline-none"
              style={{ top: pos?.top ?? 0, left: pos?.left ?? 0, visibility: pos ? "visible" : "hidden", animation: "aparece 140ms ease-out" }}
            >
              {calendario}
            </div>
          ),
          document.body,
        )}
    </>
  );
}

/**
 * Área que rola por dentro só quando falta altura (painel de reserva no
 * desktop). As bordas esmaecem onde ainda tem conteúdo, para a rolagem nunca
 * ficar escondida.
 */
export function AreaRolavel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const dentro = useRef<HTMLDivElement>(null);
  const [bordas, setBordas] = useState({ cima: false, baixo: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const medir = () => {
      const cima = el.scrollTop > 2;
      const baixo = el.scrollTop + el.clientHeight < el.scrollHeight - 2;
      setBordas((b) => (b.cima === cima && b.baixo === baixo ? b : { cima, baixo }));
    };
    medir();
    el.addEventListener("scroll", medir, { passive: true });
    const obs = new ResizeObserver(medir);
    obs.observe(el);
    if (dentro.current) obs.observe(dentro.current);
    return () => {
      el.removeEventListener("scroll", medir);
      obs.disconnect();
    };
  }, []);
  const mascara =
    bordas.cima || bordas.baixo
      ? `linear-gradient(to bottom, transparent 0, #000 ${bordas.cima ? "1.5rem" : "0px"}, #000 calc(100% - ${bordas.baixo ? "3rem" : "0px"}), transparent 100%)`
      : undefined;
  return (
    <div
      ref={ref}
      data-rolagem
      className={`[scrollbar-color:var(--color-linha-forte)_transparent] [scrollbar-width:thin] ${className}`}
      style={{ maskImage: mascara, WebkitMaskImage: mascara }}
    >
      <div ref={dentro}>{children}</div>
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
