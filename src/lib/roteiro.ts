"use client";

// Estado do roteiro, guardado no navegador. Sem backend nesta versão: quando o
// site for para produção, o roteiro continua no navegador (o fechamento é no
// WhatsApp), então isto não muda.
import { useSyncExternalStore } from "react";
import type { ISO } from "./datas";
import { registrar } from "./medir";
import type { Item, ItemPasseio } from "./preco";

export type Estado = {
  chegada: ISO | null;
  partida: ISO | null;
  hotel: string;
  itens: Item[];
};

const CHAVE = "duasemporto:roteiro:v1";
const VAZIO: Estado = { chegada: null, partida: null, hotel: "", itens: [] };

let cache: Estado | null = null;
const ouvintes = new Set<() => void>();

/**
 * Roteiros salvos antes de 25/11/2026 guardavam o transfer do Recife de Fora como
 * adicional. Agora é uma escolha do passeio: "com" quando estava marcado.
 */
function migrar(e: Estado): Estado {
  return {
    ...e,
    itens: e.itens.map((i) => {
      if (i.tipo !== "passeio" || !("adicionais" in i)) return i;
      const { adicionais, ...resto } = i as ItemPasseio & { adicionais?: Record<string, number> };
      return adicionais?.transfer && !resto.transfer ? { ...resto, transfer: "com" } : resto;
    }),
  };
}

function ler(): Estado {
  if (cache) return cache;
  try {
    const bruto = localStorage.getItem(CHAVE);
    cache = bruto ? migrar({ ...VAZIO, ...JSON.parse(bruto) }) : VAZIO;
  } catch {
    cache = VAZIO;
  }
  return cache!;
}

function gravar(novo: Estado) {
  cache = novo;
  try {
    localStorage.setItem(CHAVE, JSON.stringify(novo));
  } catch {}
  ouvintes.forEach((f) => f());
}

function assinar(f: () => void) {
  ouvintes.add(f);
  const aoMudarEmOutraAba = (e: StorageEvent) => {
    if (e.key === CHAVE) {
      cache = null;
      f();
    }
  };
  window.addEventListener("storage", aoMudarEmOutraAba);
  return () => {
    ouvintes.delete(f);
    window.removeEventListener("storage", aoMudarEmOutraAba);
  };
}

export function useRoteiro(): Estado {
  return useSyncExternalStore(assinar, ler, () => VAZIO);
}

/** true depois que o navegador carregou o roteiro (evita piscar o estado vazio). */
export function useCarregado(): boolean {
  return useSyncExternalStore(
    assinar,
    () => true,
    () => false,
  );
}

export const roteiro = {
  definirChegada(chegada: ISO | null) {
    const e = ler();
    const partida = e.partida && chegada && e.partida <= chegada ? null : e.partida;
    gravar({ ...e, chegada, partida });
  },
  definirPartida(partida: ISO | null) {
    gravar({ ...ler(), partida });
  },
  definirHotel(hotel: string) {
    gravar({ ...ler(), hotel });
  },
  adicionar(item: Item) {
    const e = ler();
    gravar({ ...e, itens: [...e.itens, item] });
    registrar("roteiro_adicionar", { tipo: item.tipo, slug: item.tipo === "passeio" ? item.passeio : item.pacote, itens: e.itens.length + 1 });
  },
  atualizar(item: Item) {
    const e = ler();
    gravar({ ...e, itens: e.itens.map((i) => (i.id === item.id ? item : i)) });
  },
  remover(id: string) {
    const e = ler();
    gravar({ ...e, itens: e.itens.filter((i) => i.id !== id) });
  },
  limpar() {
    const e = ler();
    gravar({ ...e, itens: [] });
  },
  /** Desfaz um remover ou um limpar: devolve os itens que não estão mais lá. */
  devolver(itens: Item[]) {
    const e = ler();
    const ids = new Set(e.itens.map((i) => i.id));
    gravar({ ...e, itens: [...e.itens, ...itens.filter((i) => !ids.has(i.id))] });
  },
};

export function novoId(): string {
  return Math.random().toString(36).slice(2, 10);
}
