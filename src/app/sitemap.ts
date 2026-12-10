import type { MetadataRoute } from "next";
import { IDIOMAS, locais } from "@/lib/i18n";
import { carregarCatalogo, obterPosts } from "@/sanity/conteudo";

// sitemap.xml, gerado no build com o que está publicado no Sanity. Na migração
// do WordPress, é por ele que o Google acha os endereços novos mais rápido.
// Fora daqui, de propósito: roteiro, bio e /whatsapp (noindex) e o Studio.
export const dynamic = "force-static";

const base = (process.env.SITE_URL || "https://duasemporto.com.br").replace(/\/$/, "");
const url = (lang: string, caminho: string) => `${base}/${lang}${caminho}/`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ passeios, pacotes }, posts] = await Promise.all([carregarCatalogo(), obterPosts()]);
  const caminhos = [
    "",
    "/roteiro-de-5-dias",
    "/politicas",
    "/blog",
    ...passeios.map((p) => `/passeios/${p.slug}`),
    ...pacotes.map((p) => `/pacotes/${p.slug}`),
  ];
  const paginas = caminhos.flatMap((c) =>
    IDIOMAS.map((lang) => ({
      url: url(lang, c),
      alternates: { languages: Object.fromEntries(IDIOMAS.map((i) => [locais[i], url(i, c)])) },
    })),
  );
  // Os posts só existem em português (em en e es aparecem em português, com aviso).
  const blog = posts.map((p) => ({ url: url("pt", `/blog/${p.slug}`), lastModified: p.data }));
  return [...paginas, ...blog];
}
