import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Pacote } from "@/content/tipos";
import { DadosEstruturados } from "@/components/DadosEstruturados";
import { Catalogo } from "@/components/Catalogo";
import { ChegadaHero } from "@/components/Chegada";
import { BannerGuia } from "@/components/BannerGuia";
import { Depoimentos } from "@/components/Depoimentos";
import { SobreNos } from "@/components/SobreNos";
import { BotaoContato } from "@/components/Contato";
import { Icone } from "@/components/Icone";
import { AvisoAlta } from "@/components/reserva-partes";
import { botao } from "@/components/estilos";
import { d, ehIdioma, rota, t, tl, type Idioma } from "@/lib/i18n";
import { brl, getPasseio, precoPacote } from "@/lib/preco";
import { agencia, metadados } from "@/lib/seo";
import { carregarCatalogo, obterComoFunciona, obterPoliticas, obterProvaSocial } from "@/sanity/conteudo";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return ehIdioma(lang) ? metadados({ lang, caminho: "" }) : {};
}

function Titulo({ titulo, texto, selo }: { titulo: string; texto?: string; selo?: React.ReactNode }) {
  return (
    <div className="max-w-2xl">
      <h2 className="t-titulo">{titulo}</h2>
      {texto && <p className="t-destaque mt-3 text-tinta-2">{texto}</p>}
      {selo}
    </div>
  );
}

function CardPacote({ pc, lang }: { pc: Pacote; lang: Idioma }) {
  const ps = pc.passeios.map((s) => getPasseio(s)!).filter(Boolean);
  const preco = precoPacote(pc);
  const economia = preco.preco !== null && preco.precoDe ? preco.precoDe - preco.preco : 0;
  return (
    <Link
      href={rota(lang, `/pacotes/${pc.slug}`)}
      className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-linha bg-papel transition-colors hover:border-linha-forte"
    >
      <div className="grid h-40 grid-cols-3 gap-0.5 bg-papel">
        {ps.slice(0, 3).map((p) => (
          <div key={p.slug} className="relative overflow-hidden">
            <Image src={p.fotos[0]} alt="" fill sizes="160px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="t-card">{t(pc.nome, lang)}</h3>
        <ol className="t-apoio mt-3 space-y-1.5 text-tinta-2">
          {ps.map((p, i) => (
            <li key={p.slug} className="flex items-center gap-2.5">
              <span className="numeros t-meta grid h-5 w-5 shrink-0 place-items-center rounded-full bg-areia-2 font-semibold text-tinta">{i + 1}</span>
              {t(p.nomeCurto, lang)}
            </li>
          ))}
        </ol>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            {economia > 0 && (
              <p className="t-meta mb-1.5 inline-flex rounded-full bg-ambar-claro px-2.5 py-0.5 font-semibold text-ambar-escuro">
                {d("economia", lang, { v: brl(economia) })}
              </p>
            )}
            {preco.preco === null ? (
              <p className="t-rotulo">{d("valorAConfirmar", lang)}</p>
            ) : (
              <p className="t-preco">
                {brl(preco.preco)} <span className="t-meta font-sans font-normal text-tinta-2">{d("porAdulto", lang)}</span>
              </p>
            )}
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-verde-claro text-verde transition-colors group-hover:bg-verde group-hover:text-white">
            <Icone nome="arrow-right" className="text-sm" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!ehIdioma(lang)) notFound();

  const [{ passeios, pacotes, config }, politicas, comoFunciona, provaSocial] = await Promise.all([
    carregarCatalogo(),
    obterPoliticas(),
    obterComoFunciona(),
    obterProvaSocial(),
  ]);
  const duvidas = ["reserva", "cancelamento", "criancas", "chuva"].map((id) => politicas.find((p) => p.id === id)!).filter(Boolean);

  return (
    <main>
      <DadosEstruturados dados={agencia(lang, config)} />
      {/* Hero: a foto das duas. Abaixo de lg a foto fica em cima e se dissolve no
          verde-escuro, com o texto embaixo, fora do rosto delas. A partir de lg a foto
          ocupa tudo, as duas ficam à direita e o degradê escurece só o lado do texto. */}
      <section className="relative bg-[#0c1d16]">
        <div className="absolute inset-x-0 top-0 h-[330px] overflow-hidden sm:h-[440px] md:h-[500px] lg:bottom-0 lg:h-auto">
          <Image src="/img/hero.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[75%_35%] lg:object-[40%_35%]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent from-45% to-[#0c1d16] lg:hidden" />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-[#0c1d16]/90 via-[#0c1d16]/60 via-40% to-transparent to-62% lg:block" />
          <div className="absolute inset-0 hidden bg-gradient-to-t from-[#0c1d16]/60 to-transparent to-50% lg:block" />
          {/* a espuma da onda fica logo atrás da primeira linha do título */}
          <div className="absolute inset-0 hidden bg-[radial-gradient(ellipse_34%_26%_at_40%_24%,rgb(12_29_22/0.6),transparent)] lg:block" />
        </div>
        <div className="relative mx-auto flex max-w-6xl flex-col px-5 pb-10 pt-[250px] sm:pt-[350px] md:px-8 md:pb-14 md:pt-[410px] lg:min-h-[640px] lg:justify-end lg:pt-28">
          <h1 className="t-display max-w-5xl text-white lg:max-w-[30rem] xl:max-w-[40rem]">
            {d("heroTitulo", lang)
              .split(/(?<=\.)\s+/)
              .map((frase) => (
                <span key={frase} className="block">
                  {frase}
                </span>
              ))}
          </h1>
          <p className="t-destaque mt-5 max-w-xl text-white lg:max-w-[30rem]">{d("heroTexto", lang)}</p>
          <div className="mt-8 max-w-xl lg:max-w-[30rem]">
            <ChegadaHero lang={lang} />
          </div>
        </div>
      </section>

      {/* Catálogo */}
      <section id="passeios" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-16 md:px-8 md:pt-20">
        <Titulo titulo={d("catalogoTitulo", lang)} texto={d("catalogoTexto", lang)} selo={<AvisoAlta lang={lang} forma="selo" className="mt-4" />} />
        <div className="mt-8">
          <Catalogo passeios={passeios} lang={lang} />
        </div>
      </section>

      {/* Pacotes */}
      <section id="pacotes" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-20 md:px-8 md:pt-24">
        <Titulo
          titulo={d("pacotesTitulo", lang)}
          texto={d("pacotesTexto", lang)}
          selo={<AvisoAlta lang={lang} forma="selo" className="mt-4" />}
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {pacotes.map((pc) => (
            <CardPacote key={pc.slug} pc={pc} lang={lang} />
          ))}
        </div>
        <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-card)] border border-linha bg-areia-2 p-5 sm:flex-row sm:items-center">
          <p className="t-corpo text-tinta-2">{d("roteiroPersonalizado", lang)}</p>
          <BotaoContato lang={lang} assunto="personalizado" onde="pacotes" className={`${botao.secundario} t-rotulo-p h-11 shrink-0`}>
            <Icone nome="whatsapp" className="text-base text-[#157a43]" />
            {d("falarSobrePacotes", lang)}
          </BotaoContato>
        </div>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-20 md:px-8 md:pt-24">
        <Titulo titulo={d("comoFuncionamTitulo", lang)} />
        {/* No desktop, os 5 passos ficam numa linha, cada um com um fio em cima, como trechos de uma trilha. */}
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {comoFunciona.map((p) => (
            <li key={p.id} className="lg:border-t-2 lg:border-ambar lg:pt-5">
              <div className="min-w-0">
                <h3 className="t-card flex items-center gap-2.5">
                  <Icone nome={p.icone} className="w-5 shrink-0 text-[1.05rem] text-ambar-escuro" />
                  {t(p.titulo, lang)}
                </h3>
                <p className="t-rotulo-p mt-1 text-tinta">{t(p.resumo, lang)}</p>
                {p.numerado ? (
                  <ol className="t-apoio mt-3 list-decimal space-y-1.5 pl-4 text-tinta-2 marker:font-semibold marker:text-tinta-3">
                    {tl(p.itens, lang).map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ol>
                ) : (
                  <div className="t-apoio mt-3 space-y-1.5 text-tinta-2">
                    {tl(p.itens, lang).map((x) => (
                      <p key={x}>{x}</p>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Quem somos: as duas */}
      <SobreNos lang={lang} />

      {/* Depoimentos */}
      <Depoimentos lang={lang} {...provaSocial} />

      {/* Guia digital, para quem vai por conta própria */}
      <div className="mx-auto max-w-6xl px-5 pt-20 md:px-8 md:pt-24">
        <BannerGuia lang={lang} />
      </div>

      {/* Dúvidas */}
      <section className="mx-auto max-w-3xl px-5 pt-20 md:px-8 md:pt-24">
        <Titulo titulo={d("duvidasTitulo", lang)} />
        <div className="mt-6 divide-y divide-linha rounded-[var(--radius-card)] border border-linha bg-papel px-5 md:px-6">
          {duvidas.map((s) => (
            <details key={s.id} className="group py-4">
              <summary className="t-rotulo flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                {t(s.titulo, lang)}
                <Icone nome="chevron-down" className="text-xs text-tinta-3 transition-transform group-open:rotate-180" />
              </summary>
              <ul className="t-corpo mt-3 max-w-[60ch] space-y-2 text-tinta-2">
                {tl(s.itens, lang).map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-tinta-3" />
                    {x}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        <Link href={rota(lang, "/politicas")} className="t-rotulo-p mt-4 inline-flex items-center gap-2 font-semibold text-verde underline-offset-4 hover:underline">
          {d("verTodasPoliticas", lang)}
          <Icone nome="arrow-right" className="text-xs" />
        </Link>
      </section>
    </main>
  );
}
