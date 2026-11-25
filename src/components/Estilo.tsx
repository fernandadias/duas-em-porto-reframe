import { estilos } from "@/content/categorias";
import type { Estilo } from "@/content/tipos";
import { t, type Idioma } from "@/lib/i18n";
import { Icone } from "./Icone";

// Os estilos de passeio usam os quadradinhos coloridos da logo completa
// (cor da logo + ícone). A cor nunca vem sozinha: tem ícone e rótulo.
// Ícone escuro onde o branco não passa de 3:1 (amarelo, ciano, laranja).

export const corEstilo: Record<Estilo, { cheia: string; clara: string; ponto: string }> = {
  praia: { cheia: "bg-e-praia text-tinta", clara: "bg-e-praia-claro", ponto: "bg-e-praia" },
  mar: { cheia: "bg-e-mar text-tinta", clara: "bg-e-mar-claro", ponto: "bg-e-mar" },
  aventura: { cheia: "bg-e-aventura text-tinta", clara: "bg-e-aventura-claro", ponto: "bg-e-aventura" },
  cultura: { cheia: "bg-e-cultura text-white", clara: "bg-e-cultura-claro", ponto: "bg-e-cultura" },
  noite: { cheia: "bg-e-noite text-white", clara: "bg-e-noite-claro", ponto: "bg-e-noite" },
};

const tamanhos = {
  p: "h-5 w-5 rounded-[5px] text-[0.6rem]",
  m: "h-7 w-7 rounded-[7px] text-[0.8rem]",
};

/**
 * Quadradinho do estilo.
 * - padrão: sozinho, com o nome no aria-label (foto do card);
 * - `rotulo`: com o nome escrito ao lado;
 * - `decorativo`: só o quadradinho, escondido do leitor de tela (quando o nome já está escrito do lado, como no filtro).
 */
export function MarcaEstilo({
  id,
  lang,
  tamanho = "m",
  rotulo = false,
  decorativo = false,
}: {
  id: Estilo;
  lang: Idioma;
  tamanho?: "p" | "m";
  rotulo?: boolean;
  decorativo?: boolean;
}) {
  const e = estilos.find((x) => x.id === id);
  if (!e) return null;
  const nome = t(e.rotulo, lang);
  const escondido = rotulo || decorativo;
  const quadrado = (
    <span
      className={`grid shrink-0 place-items-center ${tamanhos[tamanho]} ${corEstilo[id].cheia}`}
      aria-hidden={escondido ? true : undefined}
      role={escondido ? undefined : "img"}
      aria-label={escondido ? undefined : nome}
      title={escondido ? undefined : nome}
    >
      <Icone nome={e.icone} />
    </span>
  );
  if (!rotulo) return quadrado;
  return (
    <span className="inline-flex items-center gap-2">
      {quadrado}
      {nome}
    </span>
  );
}
