import Image from "next/image";
import { config } from "@/content/config";
import { sobre } from "@/content/sobre";
import { d, t, type Idioma } from "@/lib/i18n";
import { linkWhatsSimples } from "@/lib/whatsapp";
import { botao } from "./estilos";
import { Icone } from "./Icone";

/** Marca visível de conteúdo que falta das clientes. */
function Reservado({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`rounded-md border border-dashed border-ambar/70 bg-ambar-claro px-2 py-0.5 text-ambar-escuro ${className}`}>{children}</span>
  );
}

export function SobreNos({ lang }: { lang: Idioma }) {
  const parceiros = new Intl.ListFormat(lang, { type: "conjunction" }).format(sobre.parceiros);
  return (
    <section id="quem-somos" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-20 md:px-8 md:pt-28">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-16">
        {sobre.foto ? (
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)]">
              <Image
                src={sobre.foto}
                alt={t(sobre.fotoAlt, lang)}
                fill
                sizes="(min-width: 1152px) 470px, (min-width: 768px) 42vw, 100vw"
                className="object-cover object-[50%_72%]"
              />
            </div>
            <figcaption className="t-meta mt-2.5 text-tinta-2">{t(sobre.fotoCredito, lang)}</figcaption>
          </figure>
        ) : (
          <div className="grid aspect-[4/3] place-items-center rounded-[var(--radius-card)] border-2 border-dashed border-linha-forte bg-areia-2 p-8 text-center md:aspect-[4/5]">
            <div>
              <Icone nome="camera" className="text-3xl text-tinta-3" />
              <p className="mt-4">
                <Reservado className="t-meta font-semibold">{d("lugarReservado", lang)}</Reservado>
              </p>
              <p className="t-apoio mx-auto mt-3 max-w-[26ch] text-tinta-2">{d("fotoDasDuas", lang)}</p>
            </div>
          </div>
        )}

        <div>
          <h2 className="t-titulo">{d("sobreTitulo", lang)}</h2>
          <p className="t-destaque mt-5 max-w-[56ch] text-tinta-2">{d("sobreTexto", lang)}</p>
          <p className="t-destaque mt-4 max-w-[56ch] text-tinta-2">{d("sobreMissao", lang)}</p>

          <div className="mt-8 grid gap-6 border-t border-linha pt-6 sm:grid-cols-2">
            {sobre.socias.map((s, i) => (
              <figure key={i}>
                <p className="t-card">{s.nome ?? <Reservado className="t-apoio font-sans font-semibold">{d("nomeSocia", lang)}</Reservado>}</p>
                {s.frase ? (
                  <blockquote className="t-corpo mt-2 text-tinta-2">“{t(s.frase, lang)}”</blockquote>
                ) : (
                  <p className="t-apoio mt-2 rounded-lg border border-dashed border-ambar/70 bg-ambar-claro px-3 py-2 text-ambar-escuro">
                    {d("fraseSocia", lang)}
                  </p>
                )}
              </figure>
            ))}
          </div>

          <div className="mt-8 flex items-start gap-4">
            <Image src={config.cadastur} alt="Certificado Cadastur" width={300} height={214} className="h-14 w-auto shrink-0 rounded-lg bg-white p-1 shadow-card" />
            <p className="t-apoio max-w-[60ch] text-tinta-2">{d("sobreConfianca", lang, { parceiros })}</p>
          </div>

          <a href={linkWhatsSimples(lang)} target="_blank" rel="noopener noreferrer" className={`${botao.whats} mt-8 h-12`}>
            <Icone nome="whatsapp" className="text-lg" />
            {d("chamarGente", lang)}
          </a>
        </div>
      </div>
    </section>
  );
}
