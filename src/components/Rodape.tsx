import Image from "next/image";
import Link from "next/link";
import { config } from "@/lib/catalogo";
import { d, rota, type Idioma } from "@/lib/i18n";
import { Assinatura } from "./Assinatura";
import { BotaoContato } from "./Contato";
import { Credencial } from "./Credencial";
import { Icone } from "./Icone";

export function Rodape({ lang }: { lang: Idioma }) {
  const links = [
    { href: rota(lang, "/#passeios"), rotulo: d("passeios", lang) },
    { href: rota(lang, "/#pacotes"), rotulo: d("pacotes", lang) },
    { href: rota(lang, "/#como-funciona"), rotulo: d("comoFunciona", lang) },
    { href: rota(lang, "/blog"), rotulo: d("blog", lang) },
    { href: rota(lang, "/roteiro-de-5-dias"), rotulo: d("roteiro5Dias", lang) },
    { href: rota(lang, "/politicas"), rotulo: d("politicas", lang) },
    { href: rota(lang, "/roteiro"), rotulo: d("seuRoteiro", lang) },
  ];
  return (
    <footer className="mt-24 bg-verde text-white">
      <div className="arco-iris h-1" />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div className="max-w-sm">
          <Image src="/img/marca/logo-branca.png" alt="Duas em Porto" width={678} height={386} className="h-14 w-auto" />
          <p className="t-apoio mt-5 tracking-[0.01em] text-white/80">{d("rodapeTexto", lang)}</p>
        </div>
        <nav aria-label={d("passeios", lang)}>
          <ul className="t-rotulo-p space-y-2.5">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/80 transition-colors hover:text-white">
                  {l.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="t-rotulo-p space-y-4">
          <BotaoContato
            lang={lang}
            onde="rodape"
            className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-white/20"
          >
            <Icone nome="whatsapp" className="text-lg" />
            {config.whatsappExibicao}
          </BotaoContato>
          <div className="flex items-center gap-3">
            <Credencial lang={lang} className="h-12 border-transparent" />
            <p className="t-meta tracking-[0.01em] text-white/75">{d("confianca1", lang)}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="t-meta mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-4 tracking-[0.01em] text-white/70 sm:flex-row md:px-8">
          <span>
            © 2026 Duas em Porto. {d("direitos", lang)}
          </span>
          <span className="flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.1em]">
            <span>design &amp; desenvolvimento |</span>
            <a
              href="https://www.nandadias.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-white"
            >
              Nanda Dias
              <Assinatura className="h-6 w-auto" />
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
