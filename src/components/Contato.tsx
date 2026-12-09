"use client";

// Contato rápido pelo WhatsApp: nome, quantas pessoas e a chegada, e a conversa
// já começa com isso. O mesmo formulário aparece no modal (cabeçalho, rodapé,
// roteiro personalizado, bio) e na página /whatsapp. Nada fica guardado com a
// gente: o nome vai só na mensagem. A chegada, se a pessoa der, passa a valer no
// site inteiro, como a do painel de reserva.
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { linkContato, mensagemContato, origemDaUrl, type Assunto, type Origem } from "@/lib/contato";
import { hojeISO, type ISO } from "@/lib/datas";
import { d, rota, type Idioma } from "@/lib/i18n";
import { registrar } from "@/lib/medir";
import { roteiro, useCarregado, useRoteiro } from "@/lib/roteiro";
import { Icone } from "./Icone";
import { CampoData, Contador, botao } from "./ui";

const FOCAVEIS = 'a[href], button:not([disabled]), input:not([disabled]), textarea, select, [tabindex]:not([tabindex="-1"])';

type Comum = {
  lang: Idioma;
  assunto?: Assunto;
  /** Origem fixa, ou "url" para ler ?de= do endereço (com padraoOrigem quando não vier). */
  origem?: Origem | "url";
  padraoOrigem?: Origem;
  /** Onde o contato foi aberto, para a medição: "cabecalho", "rodape", "pacotes", "bio", "pagina". */
  onde: string;
};

const titulos: Record<Assunto, { titulo: Parameters<typeof d>[0]; texto: Parameters<typeof d>[0] }> = {
  passeios: { titulo: "contatoTitulo", texto: "contatoTexto" },
  personalizado: { titulo: "personalizadoTitulo", texto: "personalizadoTexto" },
};

export function FormContato({
  lang,
  assunto = "passeios",
  origem = "site",
  padraoOrigem = "site",
  onde,
  layout,
  aoFechar,
}: Comum & { layout: "modal" | "pagina"; aoFechar?: () => void }) {
  const estado = useRoteiro();
  const carregado = useCarregado();
  const [nome, setNome] = useState("");
  const [pessoas, setPessoas] = useState(2);
  const [chegada, setChegada] = useState<ISO | null>(null);
  const [semData, setSemData] = useState(false);
  const [tentou, setTentou] = useState(false);
  const [enviado, setEnviado] = useState<string | null>(null);
  const [verMensagem, setVerMensagem] = useState(false);
  const [org, setOrg] = useState<Origem>(origem === "url" ? padraoOrigem : origem);
  const nomeRef = useRef<HTMLInputElement>(null);
  const dataRef = useRef<HTMLDivElement>(null);
  const prontoRef = useRef<HTMLHeadingElement>(null);
  const id = useId();

  // A chegada que a pessoa já deu no site vem preenchida.
  useEffect(() => {
    if (carregado && estado.chegada) setChegada((c) => c ?? estado.chegada);
  }, [carregado, estado.chegada]);
  useEffect(() => {
    if (origem === "url") setOrg(origemDaUrl(padraoOrigem));
  }, [origem, padraoOrigem]);
  useEffect(() => {
    if (enviado) prontoRef.current?.focus();
  }, [enviado]);

  const erroNome = tentou && !nome.trim() ? d("erroNome", lang) : undefined;
  const erroData = tentou && !semData && !chegada ? d("erroChegadaContato", lang) : undefined;
  const dados = { nome, pessoas, chegada: semData ? null : chegada };

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    setTentou(true);
    if (!nome.trim()) return nomeRef.current?.focus();
    if (!semData && !chegada) return dataRef.current?.querySelector<HTMLElement>("button")?.focus();
    if (dados.chegada && dados.chegada !== estado.chegada) roteiro.definirChegada(dados.chegada);
    const link = linkContato(dados, assunto, org, lang);
    registrar("whatsapp_contato", { onde, assunto, origem: org, pessoas, data: semData ? "nao-sabe" : "sim" });
    window.open(link, "_blank", "noopener,noreferrer");
    setEnviado(link);
  }

  if (enviado)
    return (
      <div className={layout === "modal" ? "overflow-y-auto px-6 pb-6 pt-2" : ""}>
        <div className="flex flex-col items-center text-center">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-[#157a43] text-white">
            <Icone nome="check" className="text-xl" />
          </span>
          <h3 ref={prontoRef} tabIndex={-1} className="t-card mt-4 outline-none">
            {d("contatoProntoTitulo", lang)}
          </h3>
          <p className="t-apoio mt-1.5 max-w-[34ch] text-tinta-2">{d("contatoProntoTexto", lang)}</p>
        </div>
        <div className="mt-6 grid gap-2.5">
          <a href={enviado} target="_blank" rel="noopener noreferrer" className={`${botao.whats} h-12`}>
            <Icone nome="whatsapp" className="text-lg" />
            {d("abrirWhatsDeNovo", lang)}
          </a>
          <button type="button" onClick={() => setEnviado(null)} className={`${botao.secundario} h-12`}>
            <Icone nome="pen" className="text-xs" />
            {d("editarRespostas", lang)}
          </button>
          {layout === "modal" ? (
            <button type="button" onClick={aoFechar} className="t-rotulo-p h-11 font-semibold text-tinta-2 hover:text-tinta">
              {d("fechar", lang)}
            </button>
          ) : (
            <Link href={rota(lang, "/#passeios")} className="t-rotulo-p inline-flex h-11 items-center justify-center gap-2 font-semibold text-verde underline-offset-4 hover:underline">
              {d("verOSite", lang)}
              <Icone nome="arrow-right" className="text-xs" />
            </Link>
          )}
        </div>
      </div>
    );

  return (
    <form onSubmit={enviar} noValidate className={layout === "modal" ? "flex min-h-0 flex-1 flex-col" : ""}>
      <div className={layout === "modal" ? "min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-6 pb-5 pt-1" : "space-y-5"}>
        <div>
          <label htmlFor={`${id}-nome`} className="t-rotulo-p mb-1.5 block font-semibold text-tinta">
            {d("seuNome", lang)}
          </label>
          <input
            ref={nomeRef}
            id={`${id}-nome`}
            name="nome"
            type="text"
            autoComplete="given-name"
            autoCapitalize="words"
            enterKeyHint="next"
            maxLength={60}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            aria-invalid={erroNome ? true : undefined}
            aria-describedby={erroNome ? `${id}-nome-erro` : undefined}
            className={`h-12 w-full rounded-2xl border bg-papel px-4 text-base text-tinta outline-none transition-colors focus:border-verde focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-verde/30 ${
              erroNome ? "border-alerta/60" : "border-linha-forte hover:border-tinta/40"
            }`}
          />
          {erroNome && (
            <p id={`${id}-nome-erro`} className="t-meta mt-1.5 font-semibold text-alerta">
              {erroNome}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-4">
          <span className="t-rotulo-p font-semibold text-tinta">{d("quantasPessoas", lang)}</span>
          <Contador valor={pessoas} aoMudar={setPessoas} min={1} max={40} rotulo={d("quantasPessoas", lang)} />
        </div>

        <div ref={dataRef}>
          <p className="t-rotulo-p mb-1.5 font-semibold text-tinta">{d("chegadaPorto", lang)}</p>
          {!semData && (
            <CampoData
              lang={lang}
              rotulo={d("chegadaPorto", lang)}
              rotuloVisivel={false}
              icone="plane-arrival"
              valor={chegada}
              aoEscolher={setChegada}
              // "Hoje" só no navegador: a página /whatsapp é gerada antes, no servidor.
              min={carregado ? hojeISO() : undefined}
              inicio={chegada}
              erro={erroData}
            />
          )}
          <label className="mt-1.5 flex min-h-11 cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={semData}
              onChange={(e) => setSemData(e.target.checked)}
              className="h-5 w-5 shrink-0 accent-[var(--color-verde)]"
            />
            <span className="t-apoio text-tinta">{d("aindaNaoSei", lang)}</span>
          </label>
        </div>

        <div>
          <button
            type="button"
            onClick={() => setVerMensagem((v) => !v)}
            aria-expanded={verMensagem}
            className="t-meta flex min-h-11 items-center gap-2 font-semibold text-tinta-2 hover:text-tinta"
          >
            {d("previaMensagem", lang)}
            <Icone nome="chevron-down" className={`text-[0.6rem] transition-transform ${verMensagem ? "rotate-180" : ""}`} />
          </button>
          {verMensagem && (
            <PreviaWhats texto={mensagemContato({ ...dados, nome: nome.trim() || "…" }, assunto, org, lang)} />
          )}
        </div>
      </div>

      <div className={layout === "modal" ? "border-t border-linha bg-areia/50 px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4" : "mt-6"}>
        <button type="submit" className={`${botao.whats} h-13 w-full py-3.5`}>
          <Icone nome="whatsapp" className="text-xl" />
          {d("continuarWhats", lang)}
        </button>
        <p className="t-meta mt-2.5 text-center text-tinta-2">{d("revisaAntes", lang)}</p>
      </div>
    </form>
  );
}

/** Prévia como o WhatsApp mostra: *texto* vira negrito. */
function PreviaWhats({ texto }: { texto: string }) {
  return (
    <p className="t-meta whitespace-pre-wrap rounded-xl bg-[#e7f6df] p-3.5 text-tinta">
      {texto.split(/(\*[^*\n]+\*)/).map((parte, i) => (parte.startsWith("*") && parte.endsWith("*") ? <strong key={i}>{parte.slice(1, -1)}</strong> : parte))}
    </p>
  );
}

function ModalContato({ aoFechar, ...props }: Comum & { aoFechar: () => void }) {
  const caixa = useRef<HTMLDivElement>(null);
  const tituloId = useId();
  const textoId = useId();
  // O efeito abaixo roda uma vez só: o fechar mais recente fica numa ref.
  const fechar = useRef(aoFechar);
  fechar.current = aoFechar;

  useEffect(() => {
    const html = document.documentElement;
    const antes = html.style.overflow;
    html.style.overflow = "hidden";
    const quadro = requestAnimationFrame(() => caixa.current?.querySelector<HTMLInputElement>("input[name=nome]")?.focus({ preventScroll: true }));
    const teclas = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        fechar.current();
        return;
      }
      const c = caixa.current;
      if (e.key !== "Tab" || !c) return;
      const focaveis = [...c.querySelectorAll<HTMLElement>(FOCAVEIS)].filter((el) => el.offsetParent !== null);
      if (!focaveis.length) return;
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      const ativo = document.activeElement;
      if (!c.contains(ativo)) {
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
    document.addEventListener("keydown", teclas);
    return () => {
      cancelAnimationFrame(quadro);
      html.style.overflow = antes;
      document.removeEventListener("keydown", teclas);
    };
  }, []);

  const t = titulos[props.assunto ?? "passeios"];
  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-tinta/45 sm:items-center sm:p-6"
      style={{ animation: "aparece 160ms ease-out" }}
      onPointerDown={(e) => e.target === e.currentTarget && aoFechar()}
    >
      <div
        ref={caixa}
        role="dialog"
        aria-modal="true"
        aria-labelledby={tituloId}
        aria-describedby={textoId}
        className="flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl bg-papel sm:max-h-[88dvh] sm:rounded-3xl"
        style={{ animation: "sobe 220ms cubic-bezier(.2,.8,.2,1)" }}
      >
        <div className="relative shrink-0 px-6 pb-4 pt-6">
          <div className="flex items-start gap-3.5 pr-10">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#157a43] text-white">
              <Icone nome="whatsapp" className="text-xl" />
            </span>
            <div className="min-w-0">
              <h2 id={tituloId} className="t-card">
                {d(t.titulo, props.lang)}
              </h2>
              <p id={textoId} className="t-apoio mt-1 text-tinta-2">
                {d(t.texto, props.lang)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={aoFechar}
            aria-label={d("fechar", props.lang)}
            className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full text-tinta-2 transition-colors hover:bg-areia-2 hover:text-tinta sm:right-4 sm:top-4"
          >
            <Icone nome="xmark" />
          </button>
        </div>
        <FormContato {...props} layout="modal" aoFechar={aoFechar} />
      </div>
    </div>,
    document.body,
  );
}

/** Botão que abre o contato rápido. Fica no lugar dos links diretos para o WhatsApp. */
export function BotaoContato({
  lang,
  assunto,
  origem,
  padraoOrigem,
  onde,
  className,
  children,
  rastreio,
  ...resto
}: Comum &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "type"> & {
    /** Evento extra no clique (a bio registra "bio_clique", como nos links). */
    rastreio?: { evento: string; dados?: Record<string, string | number | boolean> };
  }) {
  const [aberto, setAberto] = useState(false);
  const gatilho = useRef<HTMLButtonElement>(null);
  const fechar = useCallback(() => {
    setAberto(false);
    requestAnimationFrame(() => gatilho.current?.focus({ preventScroll: true }));
  }, []);
  return (
    <>
      <button
        ref={gatilho}
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          setAberto(true);
          registrar("contato_aberto", { onde });
          if (rastreio) registrar(rastreio.evento, rastreio.dados);
        }}
        className={className}
        {...resto}
      >
        {children}
      </button>
      {aberto && <ModalContato lang={lang} assunto={assunto} origem={origem} padraoOrigem={padraoOrigem} onde={onde} aoFechar={fechar} />}
    </>
  );
}
