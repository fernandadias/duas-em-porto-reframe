// Leitura do conteúdo no Sanity, já no formato dos tipos do site.
import type {
  BlocoPost,
  Catalogo,
  LinkNaBio,
  Lista,
  Pacote,
  PassoComoFunciona,
  Passeio,
  Precos,
  Post,
  ProdutoDigital,
  ProvaSocial,
  QuemSomos,
  SecaoPolitica,
  TabelaValores,
  Trecho,
  ValorDaFaixa,
} from "@/content/tipos";
import { registrarCatalogo } from "@/lib/catalogo";
import * as Q from "./consultas";
import { buscar } from "./live";

/** O GROQ devolve null para campo vazio; o site espera o campo ausente. */
function semNulos<T>(v: unknown): T {
  if (Array.isArray(v)) return v.filter((x) => x !== null).map((x) => semNulos(x)) as T;
  if (v && typeof v === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) if (x !== null) out[k] = semNulos(x);
    return out as T;
  }
  return v as T;
}

const lista = (l?: Partial<Lista>): Lista => ({ pt: l?.pt ?? [], en: l?.en ?? [], es: l?.es ?? [] });

type ComId<T> = T & { _id: string };
type LinhaValores = { chave: string; normal?: Precos; alta?: Precos };

/**
 * A tela de Valores guarda uma linha por passeio (ou por variação dele) com a
 * chave "<id do documento>:<linha>". Aqui cada documento recebe as suas linhas.
 */
function valoresDe(id: string, linhas: LinhaValores[]): TabelaValores {
  const tabela: TabelaValores = { normal: {}, alta: {} };
  for (const l of linhas) {
    if (!l.chave?.startsWith(`${id}:`)) continue;
    const linha = l.chave.slice(id.length + 1);
    tabela.normal[linha] = l.normal ?? {};
    tabela.alta[linha] = l.alta ?? {};
  }
  return tabela;
}

/** Faixa sem "Qual valor usa" (rascunho antigo publicado): adivinha pelo identificador. */
function valorPeloId(id: string): ValorDaFaixa {
  if (id === "crianca" || id === "acompanhante") return "crianca";
  if (id === "bebe" || id.startsWith("crianca-ate")) return "gratis";
  return "adulto";
}

function passeio({ _id, ...p }: ComId<Omit<Passeio, "valores">>, linhas: LinhaValores[]): Passeio {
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
    faixas: (p.faixas ?? []).map((f) => ({ ...f, valor: f.valor ?? valorPeloId(f.id) })),
    fotos: p.fotos ?? [],
    valores: valoresDe(_id, linhas),
  };
}

export async function obterCatalogo(): Promise<Catalogo> {
  const bruto = semNulos<{
    passeios: ComId<Omit<Passeio, "valores">>[];
    pacotes: ComId<Omit<Pacote, "valores">>[];
    config: Catalogo["config"];
    valores?: LinhaValores[];
  }>(await buscar(Q.CATALOGO));
  if (!bruto.config) throw new Error('Falta o documento "Configuração geral" no Sanity.');
  const linhas = bruto.valores ?? [];
  const pacotes: Pacote[] = bruto.pacotes.map(({ _id, ...p }) => {
    const v = valoresDe(_id, linhas);
    return { ...p, inclui: lista(p.inclui), passeios: p.passeios ?? [], valores: { normal: v.normal.padrao ?? {}, alta: v.alta.padrao ?? {} } };
  });
  // Pacotes do mais barato para o mais caro, pelo valor normal por adulto.
  pacotes.sort((a, b) => (a.valores.normal.adulto ?? Infinity) - (b.valores.normal.adulto ?? Infinity));
  return {
    passeios: bruto.passeios.map((p) => passeio(p, linhas)),
    pacotes,
    config: {
      ...bruto.config,
      instagram: bruto.config.instagram ?? null,
      passeioNoDiaDaChegada: bruto.config.passeioNoDiaDaChegada ?? false,
      altaTemporada: (bruto.config.altaTemporada ?? []).filter((p) => p.inicio && p.fim),
      diasBloqueados: bruto.config.diasBloqueados ?? [],
    },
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

export async function obterLinkNaBio(): Promise<LinkNaBio | null> {
  const r = semNulos<{ bio?: Partial<LinkNaBio>; fotoQuemSomos?: LinkNaBio["foto"] }>(await buscar(Q.LINK_NA_BIO)) ?? {};
  if (!r.bio?.titulo) return null;
  return {
    foto: r.bio.foto ?? r.fotoQuemSomos ?? null,
    titulo: r.bio.titulo,
    subtitulo: r.bio.subtitulo,
    botoes: r.bio.botoes ?? [],
    redes: r.bio.redes ?? {},
  };
}
