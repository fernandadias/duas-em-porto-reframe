// Metadados de busca e de compartilhamento. Toda página monta os seus por aqui:
// endereço oficial (canonical), as versões nos outros idiomas (hreflang), a
// imagem da prévia de link (WhatsApp, Instagram, Facebook) e os dados
// estruturados que o Google lê (schema.org).
import type { Metadata } from "next";
import { IDIOMAS, locais, type Idioma } from "./i18n";

export const SITE = (process.env.SITE_URL || "https://duasemporto.com.br").replace(/\/$/, "");
export const NOME = "Duas em Porto";

export const descricaoDoSite: Record<Idioma, string> = {
  pt: "Passeios em Porto Seguro, Bahia: Trancoso, Arraial d'Ajuda, Praia do Espelho, Recife de Fora, quadriciclo e mais. Monte seu roteiro e feche pelo WhatsApp.",
  en: "Tours in Porto Seguro, Bahia: Trancoso, Arraial d'Ajuda, Praia do Espelho, Recife de Fora, ATVs and more. Plan your trip and book on WhatsApp.",
  es: "Paseos en Porto Seguro, Bahía: Trancoso, Arraial d'Ajuda, Praia do Espelho, Recife de Fora, cuatriciclos y más. Armá tu viaje y reservá por WhatsApp.",
};

const ogLocale: Record<Idioma, string> = { pt: "pt_BR", en: "en_US", es: "es_AR" };

/** Endereço completo da página, com a barra no fim, como o site serve. */
export const endereco = (lang: Idioma, caminho = "") => `${SITE}/${lang}${caminho.replace(/\/$/, "")}/`;

type Imagem = { url: string; width?: number; height?: number; alt?: string };

/** Foto das duas no mar, com a logo: a prévia das páginas sem foto própria. */
export const IMAGEM_PADRAO: Imagem = { url: `${SITE}/img/compartilhar.jpg`, width: 1200, height: 630, alt: NOME };

/**
 * Foto do Sanity cortada no formato da prévia de link (1200 x 630) e em JPG:
 * em pé ou quadrada, o WhatsApp e o Facebook cortam mal, e WebP nem todos leem.
 */
export function imagemDaPrevia(src?: string | null, alt?: string, { caber = false } = {}): Imagem {
  if (!src) return IMAGEM_PADRAO;
  if (!src.startsWith("https://cdn.sanity.io/")) return { url: src.startsWith("/") ? SITE + src : src, alt };
  const u = new URL(src);
  // caber: a imagem inteira sobre o fundo areia do site (mockup de produto, PNG
  // com transparência), em vez de cortar as bordas.
  const corte = caber ? { fit: "fill", bg: "faf6ef" } : { fit: "crop", crop: "entropy" };
  for (const [k, v] of Object.entries({ w: "1200", h: "630", ...corte, fm: "jpg", q: "80" })) u.searchParams.set(k, v);
  return { url: u.toString(), width: 1200, height: 630, alt: alt || NOME };
}

type Opcoes = {
  lang: Idioma;
  /** Caminho depois do idioma: "" para a home, "/passeios/trancoso". */
  caminho: string;
  titulo?: string;
  descricao?: string;
  imagem?: Imagem;
  tipo?: "website" | "article";
  publicado?: string;
  /** Página que só existe em português (os posts): as versões en e es apontam para ela. */
  soEmPortugues?: boolean;
  /** Fora do Google (roteiro, bio, /whatsapp). */
  semIndice?: boolean;
};

export function metadados(o: Opcoes): Metadata {
  const descricao = o.descricao ?? descricaoDoSite[o.lang];
  const imagem = o.imagem ?? IMAGEM_PADRAO;
  const idiomas = o.soEmPortugues
    ? undefined
    : { ...Object.fromEntries(IDIOMAS.map((i) => [locais[i], endereco(i, o.caminho)])), "x-default": endereco("pt", o.caminho) };
  return {
    ...(o.titulo && { title: o.titulo }),
    description: descricao,
    alternates: { canonical: endereco(o.soEmPortugues ? "pt" : o.lang, o.caminho), ...(idiomas && { languages: idiomas }) },
    openGraph: {
      type: o.tipo ?? "website",
      siteName: NOME,
      locale: ogLocale[o.lang],
      alternateLocale: o.soEmPortugues ? undefined : IDIOMAS.filter((i) => i !== o.lang).map((i) => ogLocale[i]),
      url: endereco(o.lang, o.caminho),
      description: descricao,
      images: [imagem],
      ...(o.publicado && { publishedTime: o.publicado }),
    },
    twitter: { card: "summary_large_image", description: descricao, images: [imagem.url] },
    ...(o.semIndice && { robots: { index: false, follow: true } }),
  };
}

// ---- Dados estruturados (schema.org, em JSON-LD)

export function agencia(lang: Idioma, c: { whatsapp: string; instagram: string | null }) {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SITE}/#agencia`,
    name: NOME,
    url: endereco(lang),
    logo: `${SITE}/img/marca/logo-preta.png`,
    image: IMAGEM_PADRAO.url,
    description: descricaoDoSite[lang],
    telephone: `+${c.whatsapp}`,
    address: { "@type": "PostalAddress", addressLocality: "Porto Seguro", addressRegion: "BA", addressCountry: "BR" },
    areaServed: { "@type": "City", name: "Porto Seguro" },
    ...(c.instagram && { sameAs: [c.instagram] }),
  };
}

const fornecedor = { "@type": "TravelAgency", "@id": `${SITE}/#agencia`, name: NOME, url: SITE };

export function passeioOuPacote(o: { lang: Idioma; caminho: string; nome: string; descricao: string; fotos: string[]; preco: number | null }) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: o.nome,
    description: o.descricao,
    url: endereco(o.lang, o.caminho),
    image: o.fotos.slice(0, 3),
    provider: fornecedor,
    ...(o.preco != null && {
      offers: { "@type": "Offer", price: o.preco, priceCurrency: "BRL", url: endereco(o.lang, o.caminho), availability: "https://schema.org/InStock" },
    }),
  };
}

export function artigo(o: { caminho: string; titulo: string; descricao: string; imagem: string; data: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: o.titulo,
    description: o.descricao,
    image: o.imagem,
    datePublished: o.data,
    inLanguage: "pt-BR",
    mainEntityOfPage: endereco("pt", o.caminho),
    author: fornecedor,
    publisher: { ...fornecedor, logo: { "@type": "ImageObject", url: `${SITE}/img/marca/logo-preta.png` } },
  };
}

export function produtoDigital(o: { lang: Idioma; caminho: string; nome: string; descricao: string; imagem: string; preco: number; checkout: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: o.nome,
    description: o.descricao,
    image: o.imagem,
    brand: { "@type": "Brand", name: NOME },
    offers: { "@type": "Offer", price: o.preco, priceCurrency: "BRL", url: o.checkout, availability: "https://schema.org/InStock" },
  };
}

/** Trilha de navegação: Início > Passeios > Trancoso. */
export function trilha(lang: Idioma, passos: { nome: string; caminho: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: passos.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.nome, item: endereco(lang, p.caminho) })),
  };
}
