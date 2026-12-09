"use client";

import Link from "next/link";
import { registrar } from "@/lib/medir";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  evento: string;
  dados?: Record<string, string | number | boolean>;
};

/** Link que registra um evento de medição no clique. Endereço do site vira <Link>. */
export function LinkRastreado({ href, evento, dados, onClick, ...resto }: Props) {
  const aoClicar = (e: React.MouseEvent<HTMLAnchorElement>) => {
    registrar(evento, dados);
    onClick?.(e);
  };
  if (href.startsWith("/")) return <Link href={href} onClick={aoClicar} {...resto} />;
  return <a href={href} target="_blank" rel="noopener noreferrer" onClick={aoClicar} {...resto} />;
}
