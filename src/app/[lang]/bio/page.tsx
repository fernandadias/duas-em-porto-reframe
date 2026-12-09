import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Autoria } from "@/components/Assinatura";
import { BotaoContato } from "@/components/Contato";
import { Credencial } from "@/components/Credencial";
import { Icone } from "@/components/Icone";
import { LinkRastreado } from "@/components/LinkRastreado";
import { AvisoAlta } from "@/components/reserva-partes";
import type { BotaoBio } from "@/content/tipos";
import { IDIOMAS, d, nomesIdioma, rota, t, type Idioma } from "@/lib/i18n";
import { obterLinkNaBio } from "@/sanity/conteudo";

// Link na bio novo, com a cara do site. Os botões vêm do Studio (Link na bio).
// O de WhatsApp abre o formulário rápido; ?de=tiktok ou ?de=youtube muda a
// primeira frase da mensagem (sem nada, vale Instagram, onde a bio é usada hoje).
// A bio antiga, copiada para o teste A/B, fica em /bio/original.

export const metadata: Metadata = { title: "Link na bio", robots: { index: false } };

const redesInfo = [
  { id: "instagram", icone: "instagram", nome: "Instagram" },
  { id: "tiktok", icone: "tiktok", nome: "TikTok" },
  { id: "youtube", icone: "youtube", nome: "YouTube" },
] as const;

function Conteudo({ b, lang }: { b: BotaoBio; lang: Idioma }) {
  return (
    <>
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${b.destaque ? "bg-white/15 text-white" : "bg-verde-claro text-verde"}`}
      >
        <Icone nome={b.icone} className={b.icone === "whatsapp" ? "text-xl" : "text-base"} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="t-rotulo block">{t(b.titulo, lang)}</span>
        {b.subtitulo && <span className={`t-meta mt-0.5 block ${b.destaque ? "text-white/85" : "text-tinta-2"}`}>{t(b.subtitulo, lang)}</span>}
      </span>
      <Icone nome="chevron-right" className={`shrink-0 text-xs ${b.destaque ? "text-white/80" : "text-tinta-3"}`} />
    </>
  );
}

export default async function Bio({ params }: PageProps<"/[lang]/bio">) {
  const lang = (await params).lang as Idioma;
  const bio = await obterLinkNaBio();
  if (!bio) notFound();
  const redes = redesInfo.filter((r) => bio.redes[r.id]);

  return (
    <main className="flex min-h-dvh flex-col bg-areia">
      <div className="arco-iris h-1.5" aria-hidden="true" />
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-5 pb-10 pt-8 text-center">
        <Link href={rota(lang, "/")} aria-label="Duas em Porto" className="block w-fit">
          <Image src="/img/marca/logo-preta.png" alt="Duas em Porto" width={678} height={386} priority className="h-11 w-auto" />
        </Link>

        {bio.foto && (
          <Image
            src={bio.foto.src}
            alt={bio.foto.alt || t(bio.titulo, lang)}
            width={bio.foto.largura}
            height={bio.foto.altura}
            sizes="112px"
            priority
            className="mt-7 h-28 w-28 rounded-full border-4 border-papel object-cover ring-1 ring-linha"
          />
        )}
        <h1 className="t-subtitulo mt-4">{t(bio.titulo, lang)}</h1>
        {bio.subtitulo && <p className="t-apoio mt-1 text-tinta-2">{t(bio.subtitulo, lang)}</p>}
        <div className="mt-4 flex items-center gap-2.5">
          <Credencial lang={lang} className="h-9" />
          <span className="t-meta text-left text-tinta-2">{d("confianca1", lang)}</span>
        </div>
        <AvisoAlta lang={lang} forma="selo" className="mt-4" />

        <ul className="mt-7 w-full space-y-3 text-left">
          {bio.botoes.map((b) => {
            const estilo = b.destaque
              ? "flex w-full items-center gap-4 rounded-2xl bg-[#157a43] p-4 text-left text-white transition-colors hover:bg-[#106636]"
              : "flex w-full items-center gap-4 rounded-2xl border border-linha bg-papel p-4 text-left text-tinta transition-colors hover:border-linha-forte";
            const rastreio = { evento: "bio_clique", dados: { versao: "nova", botao: t(b.titulo, "pt") } };
            return (
              <li key={b._key}>
                {b.acao === "whatsapp" ? (
                  <BotaoContato lang={lang} onde="bio" origem="url" padraoOrigem="instagram" className={estilo} rastreio={rastreio}>
                    <Conteudo b={b} lang={lang} />
                  </BotaoContato>
                ) : (
                  <LinkRastreado href={b.link?.startsWith("/") ? rota(lang, b.link) : (b.link ?? "/")} evento={rastreio.evento} dados={rastreio.dados} className={estilo}>
                    <Conteudo b={b} lang={lang} />
                  </LinkRastreado>
                )}
              </li>
            );
          })}
        </ul>

        {redes.length > 0 && (
          <ul className="mt-8 flex gap-3" aria-label="Redes sociais">
            {redes.map((r) => (
              <li key={r.id}>
                <LinkRastreado
                  href={bio.redes[r.id]!}
                  evento="bio_clique"
                  dados={{ versao: "nova", botao: r.nome }}
                  aria-label={r.nome}
                  className="grid h-11 w-11 place-items-center rounded-full border border-linha-forte bg-papel text-tinta transition-colors hover:bg-areia-2"
                >
                  <Icone nome={r.icone} className="text-lg" />
                </LinkRastreado>
              </li>
            ))}
          </ul>
        )}

        <nav className="t-meta mt-6 flex gap-1 text-tinta-2" aria-label={d("idioma", lang)}>
          {IDIOMAS.map((i) => (
            <Link
              key={i}
              href={`/${i}/bio`}
              hrefLang={i}
              aria-current={i === lang ? "page" : undefined}
              className={`rounded-full px-3 py-2 ${i === lang ? "font-semibold text-tinta" : "hover:text-tinta"}`}
            >
              {nomesIdioma[i]}
            </Link>
          ))}
        </nav>
      </div>
      <footer className="flex justify-center px-5 pb-6 text-tinta-3">
        <Autoria />
      </footer>
    </main>
  );
}
