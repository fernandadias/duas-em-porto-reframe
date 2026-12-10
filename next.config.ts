import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site estático: o `next build` gera a pasta out/, que vai inteira para a
  // HostGator (Apache, sem Node). O conteúdo do Sanity entra na hora do build;
  // publicar no Studio dispara um build novo (.github/workflows/publicar.yml).
  output: "export",
  // /pt/passeios/trancoso/ vira pasta com index.html: o Apache serve sem regra.
  trailingSlash: true,
  // O ID do build vai em toda página. Preso ao commit (GITHUB_SHA no Actions),
  // ele só muda quando o código muda: uma publicação no Studio regera o site,
  // mas só as páginas cujo conteúdo mudou sobem por FTP de novo.
  generateBuildId: async () => process.env.GITHUB_SHA?.slice(0, 12) || null,
  // Cache Components e Partial Prefetching ficam de fora: dependem de servidor
  // (o build recusa com "PPR cannot be enabled in export mode").
  // Sem servidor não há otimização de imagem do Next: as fotos do Sanity saem
  // no tamanho certo pelo próprio CDN dele (src/lib/imagem.ts).
  images: { loader: "custom", loaderFile: "./src/lib/imagem.ts" },
  // Há dois layouts raiz ([lang] e studio): a página de erro é global e vira o 404.html.
  experimental: { globalNotFound: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
