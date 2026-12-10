import type { Metadata } from "next";
import { Fraunces, Poppins } from "next/font/google";
import Image from "next/image";
import { LinkRastreado } from "@/components/LinkRastreado";
import { ehIdioma, rota, type Idioma } from "@/lib/i18n";
import { metadados } from "@/lib/seo";
import { linkWhats } from "@/lib/whatsapp";

// Cópia da bio que está hoje em duasemporto.com.br/link-da-bio-clique, com as
// mesmas imagens, fontes, cores e medidas (Elementor), para o teste A/B com a bio
// nova (/bio). Só os destinos mudaram: levam para o site novo, como os da bio nova.
// Não tem o rodapé do site nem a assinatura, para ficar igual à original.

const poppins = Poppins({ subsets: ["latin", "latin-ext"], weight: ["500"] });
const fraunces = Fraunces({ subsets: ["latin", "latin-ext"], weight: ["500"] });

export async function generateMetadata({ params }: PageProps<"/[lang]/bio/original">): Promise<Metadata> {
  const { lang } = await params;
  return ehIdioma(lang) ? metadados({ lang, caminho: "/bio/original", titulo: "Link na bio", semIndice: true }) : {};
}

const INSTAGRAM = "https://www.instagram.com/duasemportoseguro";
const LOCADORA = "https://wa.me/5573998592746?text=" + encodeURIComponent("Olá vim pela indicação das duasemporto");

export default async function BioOriginal({ params }: PageProps<"/[lang]/bio/original">) {
  const lang = (await params).lang as Idioma;
  const botoes = [
    { id: "whatsapp", src: "botao-whatsapp.png", w: 864, h: 214, larg: "md:w-[320px]", href: linkWhats("Olá vim do instagram"), alt: "WhatsApp (73) 99191-7230, online das 9h às 20h" },
    { id: "passeios", src: "botao-passeios.png", w: 852, h: 213, larg: "md:w-[315px]", href: rota(lang, "/#passeios"), alt: "Passeios: catálogo online" },
    { id: "roteiro-5-dias", src: "botao-roteiro-5-dias.png", w: 884, h: 222, larg: "md:w-[327px]", href: rota(lang, "/roteiro-de-5-dias"), alt: "Roteiro de 5 dias: tudo que você precisa na sua viagem" },
    { id: "locadora", src: "botao-locadora.png", w: 866, h: 211, larg: "md:w-[320px]", href: LOCADORA, alt: "Locadora: faça sua cotação" },
  ];
  const dados = (botao: string) => ({ versao: "original", botao });
  return (
    <main className="relative flex min-h-[800px] flex-col items-center justify-center bg-white p-[30px] text-center md:min-h-[900px] md:p-[50px]">
      {/* Fundo de papel com 50% de opacidade: liso no celular, com desenhos e repetido no computador. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url(/img/bio-original/fundo-mobile.jpg)] bg-cover bg-left-top opacity-50 md:bg-[url(/img/bio-original/fundo-desktop.jpg)] md:bg-auto md:bg-repeat"
      />
      <div className="relative flex w-full max-w-[1140px] flex-col items-center">
        <LinkRastreado href={INSTAGRAM} evento="bio_clique" dados={dados("foto")} className="block w-[40%] md:w-[159px]">
          <Image src="/img/bio-original/foto.png" alt="Carla e Laura, guias de turismo" width={398} height={398} priority sizes="(min-width: 768px) 159px, 40vw" className="h-auto w-full" />
        </LinkRastreado>
        <p className={`${poppins.className} mt-4 text-[15px] leading-[1.4] md:text-[17px]`}>
          <LinkRastreado href={INSTAGRAM} evento="bio_clique" dados={dados("instagram")} className="text-[#d58b24]">
            @duasemportoseguro
          </LinkRastreado>
        </p>
        <h1 className={`${fraunces.className} mt-0.5 text-[17px] font-medium leading-none text-[#06422e] md:mt-0 md:text-[27px]`}>
          Guias de Turismo Carla e Laura
        </h1>
        <ul className="mt-5 flex w-full flex-col items-center gap-5">
          {botoes.map((b) => (
            <li key={b.id} className={`w-full ${b.larg}`} style={{ animation: "bio-zoom 1.25s both" }}>
              <LinkRastreado href={b.href} evento="bio_clique" dados={dados(b.id)} className="block transition-transform duration-300 hover:scale-110 focus-visible:scale-110">
                <Image src={`/img/bio-original/${b.src}`} alt={b.alt} width={b.w} height={b.h} sizes="(min-width: 768px) 330px, 100vw" className="h-auto w-full" />
              </LinkRastreado>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
