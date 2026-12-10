import type { MetadataRoute } from "next";

// robots.txt. A versão de teste (SITE_NOINDEX=1) fecha tudo; a oficial abre o
// site, fecha o Studio e aponta o sitemap.
export const dynamic = "force-static";

const base = (process.env.SITE_URL || "https://duasemporto.com.br").replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
  if (process.env.SITE_NOINDEX === "1") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/studio/" }, sitemap: `${base}/sitemap.xml` };
}
