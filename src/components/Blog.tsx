import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import type { BlocoPost, Post, Trecho } from "@/content/tipos";
import { d, locais, rota, t, type Idioma } from "@/lib/i18n";
import { brl, getPasseio, precoAPartir } from "@/lib/preco";
import { linkWhats } from "@/lib/whatsapp";
import { botao } from "./estilos";
import { Icone } from "./Icone";

// Desenha o corpo dos posts. No Sanity, vira o componente do Portable Text com
// os mesmos blocos.

export function dataPost(iso: string, lang: Idioma) {
  return new Intl.DateTimeFormat(locais[lang], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`));
}

function palavras(trs: Trecho[]) {
  return trs.reduce((n, x) => n + (typeof x === "string" ? x : x.texto).split(/\s+/).filter(Boolean).length, 0);
}

/** Minutos de leitura, a 200 palavras por minuto. */
export function minutosDeLeitura(post: Post) {
  const n = post.corpo.reduce((soma, b) => {
    if (b.tipo === "paragrafo" || b.tipo === "destaque") return soma + palavras(b.trechos);
    if (b.tipo === "lista") return soma + b.itens.reduce((s, i) => s + palavras(i), 0);
    if (b.tipo === "titulo") return soma + b.texto.split(/\s+/).length;
    return soma;
  }, 0);
  return Math.max(1, Math.round(n / 200));
}

const link = "font-semibold text-verde underline decoration-verde/30 underline-offset-4 hover:decoration-verde";

function Trechos({ trechos, lang }: { trechos: Trecho[]; lang: Idioma }) {
  return (
    <>
      {trechos.map((x, i) => {
        if (x === "\n") return <br key={i} />;
        if (typeof x === "string") return <Fragment key={i}>{x}</Fragment>;
        const conteudo = x.negrito ? <strong className="font-semibold text-tinta">{x.texto}</strong> : x.texto;
        if (!x.link) return <Fragment key={i}>{conteudo}</Fragment>;
        if (x.link.startsWith("/"))
          return (
            <Link key={i} href={rota(lang, x.link)} className={link}>
              {conteudo}
            </Link>
          );
        return (
          <a key={i} href={x.link} target="_blank" rel="noopener noreferrer" className={link}>
            {conteudo}
          </a>
        );
      })}
    </>
  );
}

/** Card de um passeio do catálogo no meio do texto: foto, nome, preço e o caminho para reservar. */
function CardPasseioPost({ slug, lang }: { slug: string; lang: Idioma }) {
  const p = getPasseio(slug);
  if (!p) return null;
  const preco = precoAPartir(p);
  return (
    <Link
      href={rota(lang, `/passeios/${p.slug}`)}
      className="group flex items-center gap-4 rounded-[var(--radius-card)] border border-linha bg-papel p-3 transition-colors hover:border-linha-forte"
    >
      <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-xl bg-areia-2 sm:w-24">
        <Image src={p.fotos[0]} alt="" fill sizes="96px" className="object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="t-card">{t(p.nomeCurto, lang)}</p>
        <p className="t-meta mt-1 text-tinta-2">
          {preco.preco === null ? (
            d("valorAConfirmar", lang)
          ) : (
            <>
              {d("aPartirDe", lang)} <span className="numeros font-semibold text-tinta">{brl(preco.preco)}</span> {t(p.unidadePreco, lang)}
            </>
          )}
        </p>
      </div>
      <span className="t-rotulo-p hidden shrink-0 items-center gap-1.5 pr-2 font-semibold text-verde sm:inline-flex">
        {d("verOPasseio", lang)}
        <Icone nome="arrow-right" className="text-xs transition-transform group-hover:translate-x-0.5" />
      </span>
      <span className="shrink-0 pr-1 text-sm text-verde sm:hidden">
        <Icone nome="arrow-right" />
      </span>
    </Link>
  );
}

function Bloco({ b, lang }: { b: BlocoPost; lang: Idioma }) {
  // O texto do post é sempre em português; os botões seguem o idioma de quem lê.
  const pt = lang === "pt" ? undefined : "pt";
  switch (b.tipo) {
    case "paragrafo":
      return (
        <p lang={pt} className="t-corpo text-tinta-2">
          <Trechos trechos={b.trechos} lang={lang} />
        </p>
      );
    case "destaque":
      return (
        <p lang={pt} className="t-destaque rounded-2xl bg-areia px-5 py-4 text-tinta">
          <Trechos trechos={b.trechos} lang={lang} />
        </p>
      );
    case "titulo":
      return (
        <h2 lang={pt} className="t-subtitulo !mt-12 text-tinta">
          {b.texto}
        </h2>
      );
    case "lista":
      return (
        <ul lang={pt} className="t-corpo list-disc space-y-1.5 pl-5 text-tinta-2 marker:text-tinta-3">
          {b.itens.map((item, i) => (
            <li key={i}>
              <Trechos trechos={item} lang={lang} />
            </li>
          ))}
        </ul>
      );
    case "imagem":
      return (
        <figure lang={pt} className="!my-8">
          <Image
            src={b.src}
            alt={b.alt}
            width={b.largura}
            height={b.altura}
            sizes="(min-width: 768px) 680px, 100vw"
            className="h-auto w-full rounded-[var(--radius-card)] bg-areia-2"
          />
          {b.legenda && <figcaption className="t-meta mt-2 text-tinta-2">{b.legenda}</figcaption>}
        </figure>
      );
    case "video":
      return (
        <div className="!my-8 aspect-video overflow-hidden rounded-[var(--radius-card)] bg-tinta">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${b.youtube}${b.inicio ? `?start=${b.inicio}` : ""}`}
            title={b.titulo || d("videoDoCanal", lang)}
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
      );
    case "instagram":
      return (
        <a
          href={b.url}
          target="_blank"
          rel="noopener noreferrer"
          className="t-rotulo flex items-center justify-between gap-4 rounded-[var(--radius-card)] border border-linha px-5 py-4 transition-colors hover:border-linha-forte"
        >
          <span className="flex items-center gap-3">
            <Icone nome="instagram" className="text-xl text-tinta-2" />
            {d("verNoInstagram", lang)}
          </span>
          <Icone nome="arrow-right" className="text-sm text-tinta-3" />
        </a>
      );
    case "whatsapp":
      return (
        <div>
          <a href={linkWhats(b.mensagem)} target="_blank" rel="noopener noreferrer" data-umami-event="whatsapp_link" data-umami-event-onde="blog" className={`${botao.whats} h-12 px-6`}>
            <Icone nome="whatsapp" className="text-lg" />
            {d("falarWhats", lang)}
          </a>
        </div>
      );
    case "botao":
      return (
        <div>
          <a lang={pt} href={b.href} target="_blank" rel="noopener noreferrer" className={`${botao.secundario} h-12 px-6`}>
            {b.texto}
            <Icone nome="arrow-right" className="text-xs" />
          </a>
        </div>
      );
    case "passeio":
      return <CardPasseioPost slug={b.slug} lang={lang} />;
  }
}

export function CorpoPost({ post, lang }: { post: Post; lang: Idioma }) {
  return (
    <div className="space-y-5">
      {post.corpo.map((b, i) => (
        <Bloco key={i} b={b} lang={lang} />
      ))}
    </div>
  );
}
