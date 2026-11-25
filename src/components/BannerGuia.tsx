import Image from "next/image";
import Link from "next/link";
import { d, rota, type Idioma } from "@/lib/i18n";
import { brl } from "@/lib/preco";
import { obterProduto } from "@/sanity/conteudo";
import { botao } from "./estilos";
import { Icone } from "./Icone";

/** Chamada para a página do guia digital, para quem vai explorar por conta própria. */
export async function BannerGuia({ lang, className = "" }: { lang: Idioma; className?: string }) {
  const r = await obterProduto("roteiro-de-5-dias");
  if (!r) return null;
  return (
    <aside className={`grid items-center gap-6 rounded-[var(--radius-card)] border border-linha p-5 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-8 sm:p-6 ${className}`}>
      <div className="w-28 rounded-2xl bg-areia p-2 sm:w-32">
        <Image src={r.mockup.src} alt="" width={r.mockup.largura} height={r.mockup.altura} sizes="128px" className="h-auto w-full" />
      </div>
      <div>
        <h2 className="t-card">{d("bannerGuiaTitulo", lang)}</h2>
        <p className="t-apoio mt-1.5 max-w-[58ch] text-tinta-2">{d("bannerGuiaTexto", lang)}</p>
        <p className="t-meta mt-2 text-tinta-2">
          <span className="numeros font-semibold text-tinta">{brl(r.preco.por)}</span> · {d("pagamentoUnico", lang)}
        </p>
      </div>
      <Link href={rota(lang, `/${r.slug}`)} className={`${botao.secundario} h-12 px-5`}>
        {d("conhecerGuia", lang)}
        <Icone nome="arrow-right" className="text-xs" />
      </Link>
    </aside>
  );
}
