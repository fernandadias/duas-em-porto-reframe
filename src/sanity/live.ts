import { cacheTag } from "next/cache";
import { createClient } from "next-sanity";
import { defineLive } from "next-sanity/live";
import { apiVersion, dataset, projectId } from "./env";

// Leitura do conteúdo publicado. O <SanityLive /> do layout escuta o Sanity e
// revalida o cache quando algo é publicado: a página atualiza em segundos.

const cliente = createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: "published", stega: false });

export const { sanityFetch, SanityLive } = defineLive({ client: cliente, strict: true });

/** Etiqueta de todo o conteúdo do Sanity. O webhook de publicação revalida esta etiqueta. */
export const ETIQUETA = "sanity";

/** A fronteira de cache do site: toda leitura do Sanity passa por aqui. */
export async function buscar<T>(query: string, params: Record<string, string> = {}): Promise<T> {
  "use cache";
  cacheTag(ETIQUETA);
  const { data } = await sanityFetch({ query, params, perspective: "published", stega: false, tags: [ETIQUETA] });
  return data as T;
}
