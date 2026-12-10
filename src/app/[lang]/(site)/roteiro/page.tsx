import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoteiroView } from "@/components/RoteiroView";
import { d, ehIdioma } from "@/lib/i18n";
import { metadados } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/roteiro">): Promise<Metadata> {
  const { lang } = await params;
  return ehIdioma(lang) ? metadados({ lang, caminho: "/roteiro", titulo: d("seuRoteiro", lang), semIndice: true }) : {};
}

export default async function PaginaRoteiro({ params }: PageProps<"/[lang]/roteiro">) {
  const { lang } = await params;
  if (!ehIdioma(lang)) notFound();
  return (
    <main className="mx-auto max-w-6xl px-5 pt-8 md:px-8 md:pt-12">
      <h1 className="t-titulo">{d("seuRoteiro", lang)}</h1>
      <p className="t-destaque mt-3 max-w-xl text-tinta-2">{d("roteiroTexto", lang)}</p>
      <RoteiroView lang={lang} />
    </main>
  );
}
