// Dados públicos do projeto no Sanity. A chave de escrita fica só no .env.local
// (script de importação) e nunca vai para o navegador.

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "mrfuwmaw";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-11-01";
