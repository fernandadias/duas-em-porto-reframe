// Leitura do conteúdo no Sanity, já no formato dos tipos do site.
import type {
  BlocoPost,
  Catalogo,
  Lista,
  PassoComoFunciona,
  Passeio,
  Post,
  ProdutoDigital,
  ProvaSocial,
  QuemSomos,
  SecaoPolitica,
  Trecho,
} from "@/content/tipos";
import { registrarCatalogo } from "@/lib/catalogo";
import * as Q from "./consultas";
import { buscar } from "./live";

/** Campos em que null tem significado e não pode virar "ausente". */
const NULL_COM_SENTIDO = new Set(["sinal"]);

/** O GROQ devolve null para campo vazio; o site espera o campo ausente. */
function semNulos<T>(v: unknown): T {
  if (Array.isArray(v)) return v.filter((x) => x !== null).map((x) => semNulos(x)) as T;
  if (v && typeof v === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) {
      if (x === null) {
        if (NULL_COM_SENTIDO.has(k)) out[k] = null;
        continue;
      }
      out[k] = semNulos(x);
    }
    return out as T;
  }
  return v as T;
}

const lista = (l?: Partial<Lista>): Lista => ({ pt: l?.pt ?? [], en: l?.en ?? [], es: l?.es ?? [] });

type PasseioBruto = Omit<Passeio, "adicionais"> & {
  adicionais?: (Omit<NonNullable<Passeio["adicionais"]>[number], "precoPorFaixa"> & { precoPorFaixa?: { faixa: string; preco: number }[] })[];
};

function passeio(p: PasseioBruto): Passeio {
  return {
    ...p,
    descricao: lista(p.descricao),
    paradas: lista(p.paradas),
    inclui: lista(p.inclui),
    naoInclui: lista(p.naoInclui),
    bomSaber: lista(p.bomSaber),
    levar: lista(p.levar),
    comQuem: p.comQuem ?? [],
    estilo: p.estilo ?? [],
    dias: p.dias ?? [],
    faixas: (p.faixas ?? []).map((f) => ({ ...f, sinal: f.sinal ?? null })),
    fotos: p.fotos ?? [],
    adicionais: p.adicionais?.map((a) => ({
      ...a,
      precoPorFaixa: a.precoPorFaixa ? Object.fromEntries(a.precoPorFaixa.map((x) => [x.faixa, x.preco])) : undefined,
    })),
  };
}

export async function obterCatalogo(): Promise<Catalogo> {
  const bruto = semNulos<{ passeios: PasseioBruto[]; pacotes: Catalogo["pacotes"]; config: Catalogo["config"] }>(await buscar(Q.CATALOGO));
  if (!bruto.config) throw new Error('Falta o documento "Configuração geral" no Sanity.');
  return {
    passeios: bruto.passeios.map(passeio),
    pacotes: bruto.pacotes.map((p) => ({ ...p, inclui: lista(p.inclui), passeios: p.passeios ?? [] })),
    config: { ...bruto.config, instagram: bruto.config.instagram ?? null, passeioNoDiaDaChegada: bruto.config.passeioNoDiaDaChegada ?? false },
  };
}

/** Busca o catálogo e registra para as funções de preço, datas e mensagem do servidor. */
export async function carregarCatalogo(): Promise<Catalogo> {
  const c = await obterCatalogo();
  registrarCatalogo(c);
  return c;
}

export async function obterPoliticas(): Promise<SecaoPolitica[]> {
  return semNulos<SecaoPolitica[]>(await buscar(Q.POLITICAS)).map((s) => ({ ...s, itens: lista(s.itens) }));
}

export async function obterQuemSomos(): Promise<QuemSomos> {
  const q = semNulos<Partial<QuemSomos>>(await buscar(Q.QUEM_SOMOS)) ?? {};
  return {
    foto: q.foto ?? null,
    fotoAlt: q.fotoAlt ?? { pt: "", en: "", es: "" },
    fotoCredito: q.fotoCredito ?? { pt: "", en: "", es: "" },
    socias: (q.socias ?? []).map((s) => ({ nome: s.nome ?? null, frase: s.frase ?? null, foto: s.foto ?? null })),
    parceiros: q.parceiros ?? [],
  };
}

export async function obterProvaSocial(): Promise<ProvaSocial> {
  const p = semNulos<Partial<ProvaSocial>>(await buscar(Q.PROVA_SOCIAL)) ?? {};
  return { depoimentos: (p.depoimentos ?? []).map((x) => ({ ...x, nome: x.nome ?? null })), prints: p.prints ?? [] };
}

export async function obterComoFunciona(): Promise<PassoComoFunciona[]> {
  return (semNulos<PassoComoFunciona[]>(await buscar(Q.COMO_FUNCIONA)) ?? []).map((p) => ({ ...p, itens: lista(p.itens) }));
}

// ---- Blog: Portable Text -> blocos do site

type Span = { _type: "span"; text: string; marks?: string[] };
type BlocoPT =
  | { _type: "block"; style?: string; listItem?: string; children?: Span[]; markDefs?: { _key: string; _type: string; href?: string }[] }
  | { _type: "imagem"; src: string; largura: number; altura: number; alt?: string; legenda?: string }
  | { _type: "video"; youtube: string; titulo?: string; inicio?: number }
  | { _type: "instagram"; url: string }
  | { _type: "whatsapp"; mensagem: string }
  | { _type: "botao"; texto: string; href: string }
  | { _type: "cardPasseio"; slug?: string };

function trechos(b: Extract<BlocoPT, { _type: "block" }>): Trecho[] {
  const links = new Map((b.markDefs ?? []).filter((m) => m._type === "link").map((m) => [m._key, m.href]));
  const out: Trecho[] = [];
  for (const s of b.children ?? []) {
    const marks = s.marks ?? [];
    const negrito = marks.includes("strong");
    const link = marks.map((m) => links.get(m)).find(Boolean);
    // Quebra de linha (shift+enter no Studio) vira "\n", que o site desenha como <br>.
    s.text.split("\n").forEach((parte, i) => {
      if (i > 0) out.push("\n");
      if (!parte) return;
      out.push(negrito || link ? { texto: parte, ...(negrito ? { negrito: true } : {}), ...(link ? { link } : {}) } : parte);
    });
  }
  return out;
}

function blocosDoPost(corpo: BlocoPT[] = []): BlocoPost[] {
  const out: BlocoPost[] = [];
  for (const b of corpo) {
    if (b._type === "block") {
      const tr = trechos(b);
      if (b.listItem) {
        const anterior = out[out.length - 1];
        if (anterior?.tipo === "lista") anterior.itens.push(tr);
        else out.push({ tipo: "lista", itens: [tr] });
      } else if (b.style === "h2") out.push({ tipo: "titulo", texto: tr.map((x) => (typeof x === "string" ? x : x.texto)).join("") });
      else if (b.style === "destaque") out.push({ tipo: "destaque", trechos: tr });
      else if (tr.length) out.push({ tipo: "paragrafo", trechos: tr });
    } else if (b._type === "imagem") out.push({ tipo: "imagem", src: b.src, largura: b.largura, altura: b.altura, alt: b.alt ?? "", legenda: b.legenda });
    else if (b._type === "video") out.push({ tipo: "video", youtube: b.youtube, titulo: b.titulo ?? "", inicio: b.inicio });
    else if (b._type === "instagram") out.push({ tipo: "instagram", url: b.url });
    else if (b._type === "whatsapp") out.push({ tipo: "whatsapp", mensagem: b.mensagem });
    else if (b._type === "botao") out.push({ tipo: "botao", texto: b.texto, href: b.href });
    else if (b._type === "cardPasseio" && b.slug) out.push({ tipo: "passeio", slug: b.slug });
  }
  return out;
}

type PostBruto = Omit<Post, "corpo"> & { corpo?: BlocoPT[] };

export async function obterPosts(): Promise<Post[]> {
  return semNulos<PostBruto[]>(await buscar(Q.POSTS)).map((p) => ({ ...p, corpo: blocosDoPost(p.corpo) }));
}

export async function obterPost(slug: string): Promise<Post | undefined> {
  return (await obterPosts()).find((p) => p.slug === slug);
}

export async function obterProduto(slug: string): Promise<ProdutoDigital | null> {
  const p = semNulos<ProdutoDigital | undefined>(await buscar(Q.PRODUTO, { slug }));
  if (!p) return null;
  return {
    ...p,
    garantias: p.garantias ?? [],
    comoChega: p.comoChega ?? [],
    inclui: p.inclui ?? [],
    bonus: p.bonus ?? [],
    prints: p.prints ?? [],
    paraQuem: p.paraQuem ?? [],
    naoPara: p.naoPara ?? [],
    faq: p.faq ?? [],
  };
}
