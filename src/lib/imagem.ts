"use client";

// Loader do next/image para o site estático. As fotos do Sanity saem
// redimensionadas e em WebP/AVIF pelo CDN dele; as imagens de public/ (logo,
// hero, bio) já estão otimizadas e vão como estão.
export default function carregarImagem({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("https://cdn.sanity.io/")) return src;
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "max");
  return url.toString();
}
