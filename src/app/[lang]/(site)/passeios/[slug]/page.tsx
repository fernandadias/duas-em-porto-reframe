import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { comQuem, estilos } from "@/content/categorias";
import { CardPasseio } from "@/components/Catalogo";
import { MarcaEstilo } from "@/components/Estilo";
import { Galeria } from "@/components/Galeria";
import { Icone } from "@/components/Icone";
import { Reserva } from "@/components/Reserva";
import { textoDias } from "@/lib/datas";
import { d, ehIdioma, rota, t, tl, type Idioma } from "@/lib/i18n";
import { DadosEstruturados } from "@/components/DadosEstruturados";
import { getPasseio, passeios, precoAPartir } from "@/lib/preco";
import { NOME, imagemDaPrevia, metadados, passeioOuPacote, trilha } from "@/lib/seo";
import { carregarCatalogo, obterPoliticas } from "@/sanity/conteudo";

export async function generateStaticParams() {
  return (await carregarCatalogo()).passeios.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/passeios/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  await carregarCatalogo();
  const p = getPasseio(slug);
  if (!p || !ehIdioma(lang)) return {};
  return metadados({ lang, caminho: `/passeios/${slug}`, titulo: t(p.nome, lang), descricao: t(p.resumo, lang), imagem: imagemDaPrevia(p.fotos[0], t(p.nome, lang)) });
}

function Lista({ titulo, itens, icone, tom = "tinta" }: { titulo: string; itens: string[]; icone: string; tom?: "verde" | "tinta" | "alerta" }) {
  if (!itens.length) return null;
  const cor = { verde: "text-verde", tinta: "text-tinta-3", alerta: "text-ambar-escuro" }[tom];
  return (
    <div>
      <h3 className="t-rotulo">{titulo}</h3>
      <ul className="t-corpo mt-3 space-y-2.5 text-tinta-2">
        {itens.map((x) => (
          <li key={x} className="flex gap-3">
            <Icone nome={icone} className={`mt-1.5 shrink-0 text-xs ${cor}`} />
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Fato({ icone, rotulo, valor }: { icone: string; rotulo: string; valor: string }) {
  return (
    <div className="flex gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-areia-2 text-tinta-2">
        <Icone nome={icone} className="text-sm" />
      </span>
      <div className="min-w-0">
        <p className="t-meta text-tinta-2">{rotulo}</p>
        <p className="t-rotulo mt-0.5">{valor}</p>
      </div>
    </div>
  );
}

function Relacionados({ slug, lang }: { slug: string; lang: Idioma }) {
  const p = getPasseio(slug)!;
  const outros = passeios()
    .filter((x) => x.slug !== slug)
    .map((x) => ({ x, pontos: x.estilo.filter((e) => p.estilo.includes(e)).length * 2 + x.comQuem.filter((c) => p.comQuem.includes(c)).length }))
    .sort((a, b) => b.pontos - a.pontos || a.x.ordem - b.x.ordem)
    .slice(0, 3)
    .map((r) => r.x);
  return (
    <section className="mx-auto mt-20 max-w-6xl px-5 md:px-8">
      <h2 className="t-titulo">{{ pt: "Combina com este", en: "Goes well with this one", es: "Combina con este" }[lang]}</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {outros.map((x) => (
          <CardPasseio key={x.slug} p={x} lang={lang} />
        ))}
      </div>
    </section>
  );
}

export default async function PaginaPasseio({ params }: PageProps<"/[lang]/passeios/[slug]">) {
  const { lang, slug } = await params;
  if (!ehIdioma(lang)) notFound();
  const [, politicas] = await Promise.all([carregarCatalogo(), obterPoliticas()]);
  const p = getPasseio(slug);
  if (!p) notFound();

  const tagsQuem = p.comQuem.map((c) => comQuem.find((x) => x.id === c)!).filter(Boolean);
  const politicasResumo = ["cancelamento", "chuva"].map((id) => politicas.find((x) => x.id === id)!).filter(Boolean);

  return (
    <main className="pb-24 lg:pb-0">
      <DadosEstruturados
        dados={[
          passeioOuPacote({ lang, caminho: `/passeios/${p.slug}`, nome: t(p.nome, lang), descricao: t(p.resumo, lang), fotos: p.fotos, preco: precoAPartir(p).preco }),
          trilha(lang, [
            { nome: NOME, caminho: "" },
            { nome: t(p.nome, lang), caminho: `/passeios/${p.slug}` },
          ]),
        ]}
      />
      <div className="mx-auto max-w-6xl md:px-8 md:pt-6">
        <nav className="t-apoio hidden items-center gap-2 pb-4 text-tinta-2 md:flex" aria-label="breadcrumb">
          <Link href={rota(lang, "/#passeios")} className="hover:text-tinta">
            {d("passeios", lang)}
          </Link>
          <Icone nome="chevron-right" className="text-[0.6rem] text-tinta-3" />
          <span className="text-tinta">{t(p.nomeCurto, lang)}</span>
        </nav>
        <Galeria fotos={p.fotos} alt={t(p.nome, lang)} lang={lang} />
      </div>

      <div className="mx-auto mt-6 grid max-w-6xl gap-10 px-5 md:mt-10 md:px-8 lg:grid-cols-[1fr_400px] lg:gap-14">
        <article className="min-w-0">
          <Link href={rota(lang, "/#passeios")} className="t-rotulo-p mb-4 inline-flex items-center gap-2 font-medium text-tinta-2 md:hidden">
            <Icone nome="arrow-left" className="text-xs" />
            {d("todosPasseios", lang)}
          </Link>
          <div className="flex flex-wrap gap-1.5">
            {p.estilo.map((e) => (
              <span key={e} className="t-meta inline-flex items-center gap-1.5 rounded-full border border-linha bg-papel py-1 pl-1 pr-2.5 font-semibold text-tinta">
                <MarcaEstilo id={e} lang={lang} tamanho="p" decorativo />
                {t(estilos.find((x) => x.id === e)?.rotulo, lang)}
              </span>
            ))}
            {tagsQuem.map((c) => (
              <span key={c.id} className="t-meta inline-flex items-center gap-1.5 rounded-full border border-linha bg-papel px-2.5 py-1 font-medium text-tinta-2">
                <Icone nome={c.icone} className="text-[0.65rem] text-tinta-2" />
                {t(c.rotulo, lang)}
              </span>
            ))}
          </div>
          <h1 className="t-titulo mt-4">{t(p.nome, lang)}</h1>
          <p className="t-destaque mt-3 max-w-[60ch] text-tinta-2">{t(p.resumo, lang)}</p>

          <div className="mt-8 grid gap-5 rounded-[var(--radius-card)] bg-areia p-5 sm:grid-cols-2 md:p-6">
            <Fato icone="calendar-days" rotulo={d("saidas", lang)} valor={`${textoDias(p.dias, lang)}${p.observacaoDias ? `. ${t(p.observacaoDias, lang)}` : ""}`} />
            <Fato icone="clock" rotulo={d("horario", lang)} valor={t(p.horario, lang)} />
            <Fato icone={p.embarque === "hotel" ? "van" : "location-dot"} rotulo={d("embarque", lang)} valor={t(p.embarqueTexto, lang)} />
            <Fato
              icone="hourglass"
              rotulo={d("duracao", lang)}
              valor={[t(p.percurso, lang), t(p.permanencia, lang)].filter(Boolean).join(" · ") || t(p.duracao, lang)}
            />
          </div>

          <section className="mt-10">
            <h2 className="t-subtitulo">{d("sobrePasseio", lang)}</h2>
            <div className="t-corpo mt-3 max-w-[62ch] space-y-3 text-tinta-2">
              {tl(p.descricao, lang).map((x) => (
                <p key={x}>{x}</p>
              ))}
            </div>
          </section>

          {tl(p.paradas, lang).length > 0 && (
            <section className="mt-10">
              <h2 className="t-subtitulo">{d("paradas", lang)}</h2>
              <ol className="relative mt-4 space-y-4 pl-8 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-px before:bg-linha-forte">
                {tl(p.paradas, lang).map((x, i) => (
                  <li key={x} className="t-corpo relative">
                    <span className="numeros t-meta absolute -left-8 top-0.5 grid h-6 w-6 place-items-center rounded-full bg-verde font-semibold text-white">{i + 1}</span>
                    {x}
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className="mt-10 grid gap-8 sm:grid-cols-2">
            <Lista titulo={d("inclui", lang)} itens={tl(p.inclui, lang)} icone="check" tom="verde" />
            <Lista titulo={d("naoInclui", lang)} itens={tl(p.naoInclui, lang)} icone="xmark" />
          </section>

          {(tl(p.bomSaber, lang).length > 0 || tl(p.levar, lang).length > 0) && (
            <section className="mt-10 grid gap-8 rounded-[var(--radius-card)] bg-ambar-claro/60 p-5 sm:grid-cols-2 md:p-6">
              <Lista titulo={d("bomSaber", lang)} itens={tl(p.bomSaber, lang)} icone="circle-info" tom="alerta" />
              <Lista titulo={d("levar", lang)} itens={tl(p.levar, lang)} icone="sun" tom="alerta" />
            </section>
          )}

          <section className="mt-10 divide-y divide-linha border-y border-linha">
            {politicasResumo.map((s) => (
              <details key={s.id} className="group py-4">
                <summary className="t-rotulo flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  {t(s.titulo, lang)}
                  <Icone nome="chevron-down" className="text-xs text-tinta-3 transition-transform group-open:rotate-180" />
                </summary>
                <ul className="t-corpo mt-3 max-w-[60ch] space-y-2 text-tinta-2">
                  {tl(s.itens, lang).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </details>
            ))}
          </section>
        </article>

        <aside className="lg:sticky lg:top-24 lg:flex lg:max-h-[calc(100dvh-7rem)] lg:flex-col lg:self-start">
          <Reserva p={p} lang={lang} />
        </aside>
      </div>

      <Relacionados slug={p.slug} lang={lang} />
    </main>
  );
}
