import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icone } from "@/components/Icone";
import { PacoteReserva } from "@/components/PacoteReserva";
import { AvisoAlta } from "@/components/reserva-partes";
import { textoDias } from "@/lib/datas";
import { d, ehIdioma, rota, t, tl } from "@/lib/i18n";
import { DadosEstruturados } from "@/components/DadosEstruturados";
import { getPacote, getPasseio, precoPacote } from "@/lib/preco";
import { NOME, imagemDaPrevia, metadados, passeioOuPacote, trilha } from "@/lib/seo";
import { carregarCatalogo } from "@/sanity/conteudo";

export async function generateStaticParams() {
  return (await carregarCatalogo()).pacotes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/pacotes/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  await carregarCatalogo();
  const pc = getPacote(slug);
  if (!pc || !ehIdioma(lang)) return {};
  return metadados({ lang, caminho: `/pacotes/${slug}`, titulo: `${d("pacote", lang)} ${t(pc.nome, lang)}`, descricao: t(pc.resumo, lang), imagem: imagemDaPrevia(pc.imagem, t(pc.nome, lang)) });
}

export default async function PaginaPacote({ params }: PageProps<"/[lang]/pacotes/[slug]">) {
  const { lang, slug } = await params;
  if (!ehIdioma(lang)) notFound();
  await carregarCatalogo();
  const pc = getPacote(slug);
  if (!pc) notFound();
  const passeios = pc.passeios.map((s) => getPasseio(s)!).filter(Boolean);

  return (
    <main className="pb-24 lg:pb-0">
      <DadosEstruturados
        dados={[
          passeioOuPacote({ lang, caminho: `/pacotes/${pc.slug}`, nome: `${d("pacote", lang)} ${t(pc.nome, lang)}`, descricao: t(pc.resumo, lang), fotos: [pc.imagem, ...passeios.map((x) => x.fotos[0])].filter(Boolean), preco: precoPacote(pc).preco }),
          trilha(lang, [
            { nome: NOME, caminho: "" },
            { nome: t(pc.nome, lang), caminho: `/pacotes/${pc.slug}` },
          ]),
        ]}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-6 md:px-8 md:pt-10 lg:grid-cols-[1fr_400px] lg:gap-14">
        <article className="min-w-0">
          <Link href={rota(lang, "/#pacotes")} className="t-rotulo-p inline-flex items-center gap-2 font-medium text-tinta-2 hover:text-tinta">
            <Icone nome="arrow-left" className="text-xs" />
            {d("pacotesTitulo", lang)}
          </Link>
          <h1 className="t-titulo mt-6">
            {d("pacote", lang)} {t(pc.nome, lang)}
          </h1>
          <p className="t-destaque mt-3 max-w-[60ch] text-tinta-2">{t(pc.resumo, lang)}</p>
          <p className="t-meta mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-tinta-2">
            <AvisoAlta lang={lang} forma="selo" />
            <span>{t(pc.apelido, lang)}</span>
          </p>

          <ul className="t-corpo mt-6 grid gap-2.5 text-tinta-2 sm:grid-cols-2">
            {tl(pc.inclui, lang).map((x) => (
              <li key={x} className="flex gap-2.5">
                <Icone nome="check" className="mt-1 text-xs text-verde" />
                {x}
              </li>
            ))}
          </ul>

          <h2 className="t-subtitulo mt-12">{d("passeiosDoPacote", lang)}</h2>
          <ol className="mt-4 space-y-4">
            {passeios.map((p, i) => (
              <li key={p.slug}>
                <Link href={rota(lang, `/passeios/${p.slug}`)} className="group flex gap-4 overflow-hidden rounded-[var(--radius-card)] border border-linha bg-papel p-3 transition-colors hover:border-linha-forte">
                  <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-2xl sm:w-36">
                    <Image src={p.fotos[0]} alt={t(p.nome, lang)} fill sizes="144px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="min-w-0 py-1 pr-2">
                    <h3 className="t-card">
                      {i + 1}. {t(p.nome, lang)}
                    </h3>
                    <p className="t-apoio mt-1 line-clamp-2 text-tinta-2">{t(p.resumo, lang)}</p>
                    <p className="t-meta mt-2 flex items-center gap-2 text-tinta-2">
                      <Icone nome="calendar-days" className="text-tinta-3" />
                      {textoDias(p.dias, lang)}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </article>

        <aside className="lg:sticky lg:top-24 lg:flex lg:max-h-[calc(100dvh-7rem)] lg:flex-col lg:self-start">
          <PacoteReserva pc={pc} lang={lang} />
        </aside>
      </div>
    </main>
  );
}
