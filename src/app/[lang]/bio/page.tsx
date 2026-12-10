import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BotaoContato } from "@/components/Contato";
import { Icone } from "@/components/Icone";
import { LinkRastreado } from "@/components/LinkRastreado";
import type { BotaoBio, ImagemBio } from "@/content/tipos";
import { ehIdioma, rota, t, type Idioma } from "@/lib/i18n";
import { metadados } from "@/lib/seo";
import { obterLinkNaBio } from "@/sanity/conteudo";

// Link na bio novo, com a cara do site e as fotos e a copy da bio original
// (/bio/original), que já foi validada. Os botões vêm do Studio (Link na bio).
// O de WhatsApp abre o formulário rápido; ?de=tiktok ou ?de=youtube muda a
// primeira frase da mensagem (sem nada, vale Instagram, onde a bio é usada hoje).

// Fora do Google, mas com a prévia de link: é o endereço que vai na bio do Instagram.
export async function generateMetadata({ params }: PageProps<"/[lang]/bio">): Promise<Metadata> {
  const { lang } = await params;
  return ehIdioma(lang) ? metadados({ lang, caminho: "/bio", titulo: "Link na bio", semIndice: true }) : {};
}

/** @ do perfil, tirado do link do Instagram. */
function arroba(link?: string) {
  const usuario = link?.replace(/\/+$/, "").split("/").pop();
  return usuario ? `@${usuario}` : null;
}

/** Foto opaca vai redonda; PNG com fundo transparente vai inteiro, como foi desenhado. */
function Figura({ img, tamanho, className = "" }: { img: ImagemBio; tamanho: number; className?: string }) {
  return (
    <Image
      src={img.src}
      alt={img.alt}
      width={img.largura}
      height={img.altura}
      sizes={`${tamanho}px`}
      className={
        img.opaca
          ? `aspect-square h-full w-full rounded-full object-cover ring-2 ring-papel ${className}`
          : `h-full w-full object-contain ${className}`
      }
    />
  );
}

function Conteudo({ b, lang }: { b: BotaoBio; lang: Idioma }) {
  const whats = b.icone === "whatsapp";
  return (
    <>
      {b.imagem ? (
        <span className="relative h-16 w-16 shrink-0">
          <Figura img={b.imagem} tamanho={64} className={b.imagem.opaca ? "shadow-sm" : "drop-shadow-md"} />
          <span
            aria-hidden="true"
            className={`absolute -bottom-1 -right-1.5 grid h-7 w-7 place-items-center rounded-full shadow-sm ${
              whats ? "bg-[#25d366] text-white ring-2 ring-[#157a43]" : "bg-papel text-verde ring-1 ring-linha"
            }`}
          >
            <Icone nome={b.icone} className={whats ? "text-[15px]" : "text-xs"} />
          </span>
        </span>
      ) : (
        <span
          className={`grid h-16 w-16 shrink-0 place-items-center rounded-full ${b.destaque ? "bg-white/15 text-white" : "bg-verde-claro text-verde"}`}
        >
          <Icone nome={b.icone} className={whats ? "text-2xl" : "text-lg"} />
        </span>
      )}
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
  const instagram = bio.redes.instagram;
  const usuario = arroba(instagram);

  const base = "flex w-full items-center gap-4 rounded-3xl py-3 pl-3 pr-5 text-left transition-[transform,box-shadow,background-color] duration-200 motion-safe:hover:-translate-y-0.5";
  const estilo = (b: BotaoBio) =>
    b.destaque
      ? `${base} bg-[#157a43] text-white shadow-md shadow-verde/15 hover:bg-[#106636]`
      : `${base} border border-linha bg-papel text-tinta shadow-sm hover:shadow-md`;

  return (
    <main className="flex min-h-dvh flex-col bg-areia">
      <div className="arco-iris h-1.5" aria-hidden="true" />
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-5 pb-12 pt-10 text-center md:justify-center md:pb-16">
        {bio.foto &&
          (instagram ? (
            <LinkRastreado href={instagram} evento="bio_clique" dados={{ versao: "nova", botao: "foto" }} className="block h-36 w-36">
              <Figura img={{ ...bio.foto, alt: bio.foto.alt || t(bio.titulo, lang) }} tamanho={144} />
            </LinkRastreado>
          ) : (
            <span className="block h-36 w-36">
              <Figura img={{ ...bio.foto, alt: bio.foto.alt || t(bio.titulo, lang) }} tamanho={144} />
            </span>
          ))}

        {usuario && instagram && (
          <LinkRastreado
            href={instagram}
            evento="bio_clique"
            dados={{ versao: "nova", botao: "instagram" }}
            className="t-apoio mt-3 inline-flex min-h-11 items-center font-semibold text-ambar-escuro hover:underline"
          >
            {usuario}
          </LinkRastreado>
        )}
        <h1 className="t-subtitulo text-verde">{t(bio.titulo, lang)}</h1>
        {bio.subtitulo && <p className="t-apoio mt-1 text-tinta-2">{t(bio.subtitulo, lang)}</p>}

        <ul className="mt-8 w-full space-y-3.5">
          {bio.botoes.map((b) => {
            const rastreio = { evento: "bio_clique", dados: { versao: "nova", botao: t(b.titulo, "pt") } };
            return (
              <li key={b._key}>
                {b.acao === "whatsapp" ? (
                  <BotaoContato lang={lang} onde="bio" origem="url" padraoOrigem="instagram" className={estilo(b)} rastreio={rastreio}>
                    <Conteudo b={b} lang={lang} />
                  </BotaoContato>
                ) : (
                  <LinkRastreado href={b.link?.startsWith("/") ? rota(lang, b.link) : (b.link ?? "/")} evento={rastreio.evento} dados={rastreio.dados} className={estilo(b)}>
                    <Conteudo b={b} lang={lang} />
                  </LinkRastreado>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
