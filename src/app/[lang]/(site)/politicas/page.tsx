import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { carregarCatalogo, obterPoliticas } from "@/sanity/conteudo";
import { Icone } from "@/components/Icone";
import { d, ehIdioma, t, tl } from "@/lib/i18n";
import { linkWhatsSimples } from "@/lib/whatsapp";

export async function generateMetadata({ params }: PageProps<"/[lang]/politicas">): Promise<Metadata> {
  const { lang } = await params;
  return { title: ehIdioma(lang) ? d("politicas", lang) : undefined };
}

export default async function PaginaPoliticas({ params }: PageProps<"/[lang]/politicas">) {
  const { lang } = await params;
  if (!ehIdioma(lang)) notFound();
  const [{ config }, politicas] = await Promise.all([carregarCatalogo(), obterPoliticas()]);
  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-5 pt-8 md:px-8 md:pt-12 lg:grid-cols-[240px_1fr]">
      <nav className="hidden lg:block" aria-label={d("politicas", lang)}>
        <ul className="t-apoio sticky top-24 space-y-1">
          {politicas.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="block rounded-lg px-3 py-2 text-tinta-2 hover:bg-areia-2 hover:text-tinta">
                {t(s.titulo, lang)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="max-w-2xl">
        <h1 className="t-titulo">{d("politicas", lang)}</h1>
        <div className="mt-8 space-y-6">
          {politicas.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 rounded-[var(--radius-card)] bg-areia p-6">
              <h2 className="t-subtitulo">{t(s.titulo, lang)}</h2>
              <ul className="t-corpo mt-4 max-w-[60ch] space-y-3 text-tinta-2">
                {tl(s.itens, lang).map((x) => (
                  <li key={x} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ambar" />
                    {x}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <a
          href={linkWhatsSimples(lang)}
          target="_blank"
          rel="noopener noreferrer"
          data-umami-event="whatsapp_link"
          data-umami-event-onde="politicas"
          className="t-rotulo mt-8 inline-flex items-center gap-2 text-verde underline-offset-4 hover:underline"
        >
          <Icone nome="whatsapp" />
          {d("falarWhats", lang)}: {config.whatsappExibicao}
        </a>
      </div>
    </main>
  );
}
