import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

// Leitura do conteúdo publicado, na hora do build. O site é estático: quando
// algo é publicado no Studio, o webhook do Sanity dispara um build novo no
// GitHub Actions, que sobe o site para a HostGator.

const cliente = createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published", stega: false });

// No build, a mesma consulta vale para todas as páginas: cada uma só é pedida
// uma vez ao Sanity. No `next dev` não guarda, para a edição aparecer na hora.
const lidas = new Map<string, Promise<unknown>>();
const guardar = process.env.NODE_ENV === "production";

/** Toda leitura do Sanity passa por aqui. */
export function buscar<T>(query: string, params: Record<string, string> = {}): Promise<T> {
  if (!guardar) return cliente.fetch<T>(query, params);
  const chave = query + JSON.stringify(params);
  if (!lidas.has(chave)) lidas.set(chave, cliente.fetch<T>(query, params));
  return lidas.get(chave) as Promise<T>;
}
