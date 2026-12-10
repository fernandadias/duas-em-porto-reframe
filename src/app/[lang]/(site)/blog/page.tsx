import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BannerGuia } from "@/components/BannerGuia";
import { dataPost, minutosDeLeitura } from "@/components/Blog";
import { Icone } from "@/components/Icone";
import { d, ehIdioma, rota, type Idioma } from "@/lib/i18n";
import { metadados } from "@/lib/seo";
import { obterPosts } from "@/sanity/conteudo";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const { lang } = await params;
  if (!ehIdioma(lang)) return {};
  return metadados({ lang, caminho: "/blog", titulo: d("blogTitulo", lang), descricao: d("blogTexto", lang) });
}

function Meta({ data, minutos, lang }: { data: string; minutos: number; lang: Idioma }) {
  return (
    <p className="t-meta text-tinta-2">
      <time dateTime={data}>{dataPost(data, lang)}</time> · {d("minutosLeitura", lang, { n: minutos })}
    </p>
  );
}

export default async function PaginaBlog({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params;
  if (!ehIdioma(lang)) notFound();
  const [primeiro, ...resto] = await obterPosts();
  if (!primeiro) notFound();
  const aviso = d("soEmPortugues", lang);

  return (
    <main className="mx-auto max-w-6xl px-5 pt-8 md:px-8 md:pt-12">
      <h1 className="t-titulo max-w-[20ch]">{d("blogTitulo", lang)}</h1>
      <p className="t-destaque mt-3 max-w-[56ch] text-tinta-2">{d("blogTexto", lang)}</p>
      {aviso && (
        <p className="t-apoio mt-5 inline-flex items-center gap-2.5 rounded-xl bg-areia px-4 py-3 text-tinta-2">
          <Icone nome="globe" className="text-tinta-3" />
          {aviso}
        </p>
      )}

      <Link href={rota(lang, `/blog/${primeiro.slug}`)} className="group mt-10 grid items-center gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-areia-2">
          <Image
            src={primeiro.capa.src}
            alt={primeiro.capa.alt}
            fill
            priority
            sizes="(min-width: 768px) 600px, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <div lang={lang === "pt" ? undefined : "pt"}>
          <Meta data={primeiro.data} minutos={minutosDeLeitura(primeiro)} lang={lang} />
          <h2 className="t-subtitulo mt-2 group-hover:text-verde md:text-[2rem] md:leading-[1.1]">{primeiro.titulo}</h2>
          <p className="t-corpo mt-3 text-tinta-2">{primeiro.resumo}</p>
          <span lang={lang} className="t-rotulo-p mt-5 inline-flex items-center gap-2 font-semibold text-verde">
            {d("lerArtigo", lang)}
            <Icone nome="arrow-right" className="text-xs transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>

      <ul className="mt-12 divide-y divide-linha border-y border-linha md:mt-16">
        {resto.map((p) => (
          <li key={p.slug}>
            <Link href={rota(lang, `/blog/${p.slug}`)} className="group flex gap-4 py-5 sm:gap-6">
              <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-2xl bg-areia-2 sm:w-44">
                <Image src={p.capa.src} alt={p.capa.alt} fill sizes="176px" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              </div>
              <div className="min-w-0 sm:py-1" lang={lang === "pt" ? undefined : "pt"}>
                <Meta data={p.data} minutos={minutosDeLeitura(p)} lang={lang} />
                <h2 className="t-card mt-1 group-hover:text-verde">{p.titulo}</h2>
                <p className="t-apoio mt-1.5 line-clamp-2 max-w-[60ch] text-tinta-2">{p.resumo}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <BannerGuia lang={lang} className="mt-12 md:mt-16" />
    </main>
  );
}
