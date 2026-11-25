import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Archivo, Commissioner, Kode_Mono } from "next/font/google";
import { config as faConfig } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "../globals.css";
import { Cabecalho } from "@/components/Cabecalho";
import { CatalogoProvider } from "@/components/CatalogoProvider";
import { Rodape } from "@/components/Rodape";
import { carregarCatalogo } from "@/sanity/conteudo";
import { SanityLive } from "@/sanity/live";
import { IDIOMAS, ehIdioma, locais } from "@/lib/i18n";

faConfig.autoAddCss = false;

// Títulos: Archivo condensada e pesada, perto do lettering "DUAS" da logo.
// O eixo de largura (wdth) deixa o hero mais estreito que os títulos de card.
const display = Archivo({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--fonte-display" });
// Texto: Commissioner, humanista, com altura-x boa para os tamanhos de interface.
const texto = Commissioner({ subsets: ["latin", "latin-ext"], variable: "--fonte-texto" });
// Só a assinatura do rodapé usa a mono.
const mono = Kode_Mono({ subsets: ["latin"], weight: ["500"], variable: "--fonte-mono", preload: false });

export function generateStaticParams() {
  return IDIOMAS.map((lang) => ({ lang }));
}

const descricoes = {
  pt: "Passeios em Porto Seguro, Bahia: Trancoso, Arraial d'Ajuda, Praia do Espelho, Recife de Fora, quadriciclo e mais. Monte seu roteiro e feche pelo WhatsApp.",
  en: "Tours in Porto Seguro, Bahia: Trancoso, Arraial d'Ajuda, Praia do Espelho, Recife de Fora, ATVs and more. Plan your trip and book on WhatsApp.",
  es: "Paseos en Porto Seguro, Bahía: Trancoso, Arraial d'Ajuda, Praia do Espelho, Recife de Fora, cuatriciclos y más. Armá tu viaje y reservá por WhatsApp.",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const l = ehIdioma(lang) ? lang : "pt";
  return {
    title: { default: "Duas em Porto · Passeios em Porto Seguro", template: "%s · Duas em Porto" },
    description: descricoes[l],
    alternates: { languages: Object.fromEntries(IDIOMAS.map((i) => [locais[i], `/${i}`])) },
  };
}

export const viewport: Viewport = { themeColor: "#ffffff" };

export default async function Layout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!ehIdioma(lang)) notFound();
  // Passeios, pacotes e configuração vêm do Sanity. O navegador recebe a mesma
  // cópia, para a reserva e o roteiro calcularem preço e datas sem esperar a rede.
  const catalogo = await carregarCatalogo();
  return (
    <html lang={locais[lang]} className={`${display.variable} ${texto.variable} ${mono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <CatalogoProvider catalogo={catalogo}>
          <Cabecalho lang={lang} />
          <div className="flex-1">{children}</div>
          <Rodape lang={lang} />
        </CatalogoProvider>
        {/* Escuta o Sanity: quando algo é publicado, o cache é revalidado. */}
        <SanityLive includeDrafts={false} />
      </body>
    </html>
  );
}
