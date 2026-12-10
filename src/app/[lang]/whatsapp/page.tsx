import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Autoria } from "@/components/Assinatura";
import { FormContato } from "@/components/Contato";
import { Credencial } from "@/components/Credencial";
import { Icone } from "@/components/Icone";
import { d, ehIdioma, rota, type Idioma } from "@/lib/i18n";
import { metadados } from "@/lib/seo";

// Página do contato rápido: o link que vai na bio, nos posts, na descrição dos
// vídeos e no QR code, no lugar do link direto do WhatsApp. ?de=instagram (ou
// tiktok, youtube) muda a primeira frase da mensagem.

export async function generateMetadata({ params }: PageProps<"/[lang]/whatsapp">): Promise<Metadata> {
  const { lang } = await params;
  return ehIdioma(lang) ? metadados({ lang, caminho: "/whatsapp", titulo: d("contatoTitulo", lang), semIndice: true }) : {};
}

export default async function PaginaWhatsapp({ params }: PageProps<"/[lang]/whatsapp">) {
  const lang = (await params).lang as Idioma;
  return (
    <main className="flex min-h-dvh flex-col bg-areia">
      <div className="arco-iris h-1.5" aria-hidden="true" />
      <div className="mx-auto w-full max-w-md flex-1 px-5 pb-10 pt-8">
        <Link href={rota(lang, "/")} className="mx-auto block w-fit">
          <Image src="/img/marca/logo-preta.png" alt="Duas em Porto" width={678} height={386} priority className="h-12 w-auto" />
        </Link>
        <div className="mt-8 rounded-[var(--radius-card)] border border-linha bg-papel p-6">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[#157a43] text-white">
            <Icone nome="whatsapp" className="text-2xl" />
          </span>
          <h1 className="t-subtitulo mt-4">{d("contatoTitulo", lang)}</h1>
          <p className="t-apoio mt-2 text-tinta-2">{d("contatoTexto", lang)}</p>
          <div className="mt-6">
            <FormContato lang={lang} origem="url" onde="pagina" layout="pagina" />
          </div>
        </div>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Credencial lang={lang} className="h-11" />
          <p className="t-meta text-tinta-2">
            {d("atendimentoHorario", lang)}
            <br />
            {d("confianca1", lang)}
          </p>
        </div>
      </div>
      <footer className="flex justify-center px-5 pb-6 text-tinta-3">
        <Autoria />
      </footer>
    </main>
  );
}
