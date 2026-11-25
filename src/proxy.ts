import { NextResponse, type NextRequest } from "next/server";

const idiomas = ["pt", "en", "es"];

// Quem chega sem idioma na URL vai sempre para o português. A troca de idioma
// fica no cabeçalho; o idioma do navegador não decide mais nada.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (idiomas.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  request.nextUrl.pathname = `/pt${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // O Studio (/studio) e as rotas de API ficam fora do redirecionamento de idioma.
  matcher: ["/((?!_next|studio|api|img|icon|favicon|.*\\..*).*)"],
};
