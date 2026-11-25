import { NextResponse, type NextRequest } from "next/server";

const idiomas = ["pt", "en", "es"];

// Quem chega sem idioma na URL vai para o idioma do navegador (padrão: português).
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (idiomas.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  const aceita = request.headers.get("accept-language")?.toLowerCase() ?? "";
  const preferido = aceita
    .split(",")
    .map((p) => p.trim().slice(0, 2))
    .find((l) => idiomas.includes(l));
  request.nextUrl.pathname = `/${preferido ?? "pt"}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|img|icon|favicon|.*\\..*).*)"],
};
