"use client";

import type { Catalogo } from "@/content/tipos";
import { registrarCatalogo } from "@/lib/catalogo";

/** Registra no navegador o catálogo que o servidor buscou no Sanity. */
export function CatalogoProvider({ catalogo, children }: { catalogo: Catalogo; children: React.ReactNode }) {
  registrarCatalogo(catalogo);
  return children;
}
