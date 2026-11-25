// Importa o conteúdo inicial (scripts/semente/) para o Sanity, com as fotos de public/.
// Uso: npx tsx scripts/importar-sanity.ts --sobrescrever
//
// ATENÇÃO: desde 25/11/2026 a fonte do conteúdo é o Sanity, onde as clientes editam.
// Este script SUBSTITUI os documentos de lá pelos da semente: o que elas mudaram
// no Studio se perde. Só serve para montar um dataset novo (outro projeto, teste).
// Os documentos têm id fixo (passeio-trancoso, configuracao...), então rodar de
// novo substitui em vez de duplicar. As fotos já enviadas são reaproveitadas
// pelo próprio Sanity (mesmo arquivo, mesmo asset).
import { createReadStream, existsSync } from "node:fs";
import { basename, join } from "node:path";
import { createClient } from "next-sanity";
import { posts } from "./semente/blog";
import { comoFunciona } from "./semente/como-funciona";
import { config } from "./semente/config";
import { depoimentos, prints } from "./semente/depoimentos";
import { pacotes } from "./semente/pacotes";
import { passeios } from "./semente/passeios";
import { politicas } from "./semente/politicas";
import { roteiro5Dias } from "./semente/roteiro-5-dias";
import { sobre } from "./semente/sobre";
import type { BlocoPost, ImagemMedida, Lista, Texto, Trecho } from "../src/content/tipos";
import { linhaDoPacote, linhasDoPasseio, SEM_TRANSFER_RECIFE, transferAntigo, valorDaFaixa, type LinhaNova } from "./valores-v1";

if (!process.argv.includes("--sobrescrever")) {
  console.error("Este script substitui o conteúdo editado no Studio. Se é isso mesmo, rode com --sobrescrever.");
  process.exit(1);
}

process.loadEnvFile(".env.local");
const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) throw new Error("Falta SANITY_API_WRITE_TOKEN no .env.local");

const cliente = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: "2026-11-01",
  token,
  useCdn: false,
});

let n = 0;
const chave = () => `k${(n++).toString(36)}`;
const comChave = <T extends object>(o: T) => ({ _key: chave(), ...o });

// ---- Imagens
const enviadas = new Map<string, string>();
async function asset(caminho: string): Promise<string> {
  if (enviadas.has(caminho)) return enviadas.get(caminho)!;
  const arquivo = join("public", caminho);
  if (!existsSync(arquivo)) throw new Error(`Imagem não encontrada: ${arquivo}`);
  const a = await cliente.assets.upload("image", createReadStream(arquivo), { filename: basename(arquivo) });
  enviadas.set(caminho, a._id);
  process.stdout.write(".");
  return a._id;
}
async function imagem(caminho: string, alt?: string, tipo = "imagemComAlt") {
  return { _type: tipo, asset: { _type: "reference", _ref: await asset(caminho) }, ...(alt ? { alt } : {}) };
}
const medida = (m: ImagemMedida) => imagem(m.src, m.alt);

// ---- Textos
const texto = (t?: Texto | null) => (t ? { pt: t.pt, en: t.en, es: t.es } : undefined);
const lista = (l?: Lista | null) => (l ? { pt: l.pt, en: l.en, es: l.es } : undefined);
const ref = (id: string) => ({ _type: "reference", _ref: id });
const slug = (s: string) => ({ _type: "slug", current: s });

/** Tira os undefined, que a API do Sanity não aceita em alguns lugares. */
function limpo<T>(v: T): T {
  if (Array.isArray(v)) return v.map(limpo) as T;
  if (v && typeof v === "object") {
    return Object.fromEntries(
      Object.entries(v)
        .filter(([, x]) => x !== undefined)
        .map(([k, x]) => [k, limpo(x)]),
    ) as T;
  }
  return v;
}

// ---- Blog: blocos do site -> Portable Text
function spans(trechos: Trecho[]) {
  const markDefs: { _key: string; _type: "link"; href: string }[] = [];
  const children = trechos.map((x) => {
    if (typeof x === "string") return { _type: "span", _key: chave(), text: x, marks: [] as string[] };
    const marks: string[] = [];
    if (x.negrito) marks.push("strong");
    if (x.link) {
      const k = chave();
      markDefs.push({ _key: k, _type: "link", href: x.link });
      marks.push(k);
    }
    return { _type: "span", _key: chave(), text: x.texto, marks };
  });
  return { children, markDefs };
}
const bloco = (estilo: string, trechos: Trecho[], extra: object = {}) => ({ _type: "block", _key: chave(), style: estilo, ...spans(trechos), ...extra });

async function portableText(corpo: BlocoPost[]) {
  const out: object[] = [];
  for (const b of corpo) {
    switch (b.tipo) {
      case "paragrafo":
        out.push(bloco("normal", b.trechos));
        break;
      case "destaque":
        out.push(bloco("destaque", b.trechos));
        break;
      case "titulo":
        out.push(bloco("h2", [b.texto]));
        break;
      case "lista":
        for (const item of b.itens) out.push(bloco("normal", item, { listItem: "bullet", level: 1 }));
        break;
      case "imagem":
        out.push({ _key: chave(), ...(await imagem(b.src, b.alt, "imagem")), ...(b.legenda ? { legenda: b.legenda } : {}) });
        break;
      case "video":
        out.push(limpo({ _type: "video", _key: chave(), youtube: b.youtube, titulo: b.titulo || undefined, inicio: b.inicio ?? undefined }));
        break;
      case "instagram":
        out.push({ _type: "instagram", _key: chave(), url: b.url });
        break;
      case "whatsapp":
        out.push({ _type: "whatsapp", _key: chave(), mensagem: b.mensagem });
        break;
      case "botao":
        out.push({ _type: "botao", _key: chave(), texto: b.texto, href: b.href });
        break;
      case "passeio":
        out.push({ _type: "cardPasseio", _key: chave(), passeio: ref(`passeio-${b.slug}`) });
        break;
    }
  }
  return out;
}

async function principal() {
  const docs: object[] = [];
  const linhasDeValores: LinhaNova[] = [];

  for (const p of passeios) {
    const transfer = transferAntigo(p.adicionais);
    linhasDeValores.push(...linhasDoPasseio(`passeio-${p.slug}`, p.faixas, transfer));
    docs.push({
      _id: `passeio-${p.slug}`,
      _type: "passeio",
      slug: slug(p.slug),
      nome: texto(p.nome),
      nomeCurto: texto(p.nomeCurto),
      resumo: texto(p.resumo),
      descricao: lista(p.descricao),
      comQuem: p.comQuem,
      estilo: p.estilo,
      ordem: p.ordem,
      destaque: p.destaque ?? false,
      dias: p.dias,
      observacaoDias: texto(p.observacaoDias),
      periodo: p.periodo,
      turnos: p.turnos?.map((x) => comChave({ _type: "turno", id: x.id, rotulo: texto(x.rotulo), horario: texto(x.horario), periodo: x.periodo })),
      horario: texto(p.horario),
      horarioAConfirmar: p.horarioAConfirmar ?? false,
      embarque: p.embarque,
      embarqueTexto: texto(p.embarqueTexto),
      transferOpcional: !!transfer,
      semTransferTexto: transfer ? texto(SEM_TRANSFER_RECIFE) : undefined,
      duracao: texto(p.duracao),
      percurso: texto(p.percurso),
      permanencia: texto(p.permanencia),
      paradas: lista(p.paradas),
      inclui: lista(p.inclui),
      naoInclui: lista(p.naoInclui),
      bomSaber: lista(p.bomSaber),
      levar: lista(p.levar),
      faixas: p.faixas.map((f) =>
        comChave({
          _type: "faixa",
          id: f.id,
          rotulo: texto(f.rotulo),
          detalhe: texto(f.detalhe),
          valor: valorDaFaixa(f),
          pessoas: f.pessoas,
          padrao: f.padrao,
          max: f.max,
        }),
      ),
      unidadePreco: texto(p.unidadePreco),
      regras: p.regras,
      fotos: await Promise.all(p.fotos.map(async (f) => comChave(await imagem(f)))),
    });
  }

  for (const pc of pacotes) {
    linhasDeValores.push(
      linhaDoPacote(
        `pacote-${pc.slug}`,
        pc.precoAdulto,
        pc.passeios.map((s) => passeios.find((p) => p.slug === s)?.faixas ?? []),
      ),
    );
    docs.push({
      _id: `pacote-${pc.slug}`,
      _type: "pacote",
      slug: slug(pc.slug),
      nome: texto(pc.nome),
      apelido: texto(pc.apelido),
      resumo: texto(pc.resumo),
      passeios: pc.passeios.map((s) => comChave(ref(`passeio-${s}`))),
      inclui: lista(pc.inclui),
      imagem: await imagem(pc.imagem),
    });
  }

  politicas.forEach((s, i) => docs.push({ _id: `politica-${s.id}`, _type: "politica", id: s.id, ordem: i + 1, titulo: texto(s.titulo), itens: lista(s.itens) }));

  docs.push({
    _id: "configuracao",
    _type: "configuracao",
    whatsapp: config.whatsapp,
    whatsappExibicao: config.whatsappExibicao,
    altaTemporada: config.altaTemporada.map((p) => comChave({ _type: "periodoAlta", ...p })),
    diasBloqueados: [...config.diasBloqueados],
    limiteVespera: config.limiteVespera,
    passeioNoDiaDaChegada: config.passeioNoDiaDaChegada,
    instagram: config.instagram ?? undefined,
    cadastur: await imagem(config.cadastur, "Certificado Cadastur de Guia de Turismo"),
  });

  docs.push({
    _id: "valores",
    _type: "valores",
    linhas: linhasDeValores.map((l) => ({
      _key: l.chave.replace(/[^A-Za-z0-9_-]/g, "_"),
      _type: "linhaValores",
      chave: l.chave,
      normal: { _type: "precos", ...l.normal },
    })),
  });

  docs.push({
    _id: "quemSomos",
    _type: "quemSomos",
    foto: sobre.foto ? await imagem(sobre.foto, undefined, "image") : undefined,
    fotoAlt: texto(sobre.fotoAlt),
    fotoCredito: texto(sobre.fotoCredito),
    socias: sobre.socias.map((s) => comChave({ _type: "socia", nome: s.nome ?? undefined, frase: texto(s.frase) })),
    parceiros: sobre.parceiros,
  });

  docs.push({
    _id: "provaSocial",
    _type: "provaSocial",
    depoimentos: depoimentos.map((x) => comChave({ _type: "depoimento", nome: x.nome ?? undefined, contexto: texto(x.contexto), texto: texto(x.texto), destaque: x.destaque ?? false })),
    prints: await Promise.all(prints.map(async (src, i) => comChave(await imagem(src, `Print de mensagem de cliente ${i + 1}`)))),
  });

  docs.push({
    _id: "comoFunciona",
    _type: "comoFunciona",
    passos: comoFunciona.map((p) => comChave({ _type: "passo", id: p.id, icone: p.icone, titulo: texto(p.titulo), resumo: texto(p.resumo), itens: lista(p.itens), numerado: p.numerado ?? false })),
  });

  for (const p of posts) {
    docs.push({
      _id: `post-${p.slug}`,
      _type: "post",
      slug: slug(p.slug),
      titulo: p.titulo,
      resumo: p.resumo,
      data: p.data,
      capa: await medida(p.capa),
      corpo: await portableText(p.corpo),
      urlAntiga: p.urlAntiga,
    });
  }

  const r = roteiro5Dias;
  docs.push({
    _id: `produto-${r.slug}`,
    _type: "produtoDigital",
    nome: r.nome,
    slug: slug(r.slug),
    titulo: r.titulo,
    subtitulo: r.subtitulo,
    texto: r.texto,
    marca: await medida(r.marca),
    mockup: await medida(r.mockup),
    faixa: await medida(r.faixa),
    checkout: r.checkout,
    preco: r.preco,
    formasPagamento: r.formasPagamento,
    garantias: r.garantias.map((g) => comChave({ _type: "garantia", ...g })),
    comoChega: r.comoChega,
    oQueE: r.oQueE,
    paginas: r.paginas,
    inclui: r.inclui,
    incluiFrase: r.incluiFrase,
    suporte: { titulo: r.suporte.titulo, texto: r.suporte.texto, frase: r.suporte.frase, foto: await medida(r.suporte.foto) },
    bonus: r.bonus.map((b) => comChave({ _type: "bonusItem", ...b })),
    depoimento: { texto: r.depoimento.texto, nome: r.depoimento.nome, profissao: r.depoimento.profissao, foto: await medida(r.depoimento.foto) },
    prints: await Promise.all(r.prints.map(async (p) => comChave(await medida(p)))),
    paraQuem: r.paraQuem,
    naoPara: r.naoPara,
    paraQuemFrase: r.paraQuemFrase,
    oferta: r.oferta,
    garantiaTexto: r.garantiaTexto,
    faq: r.faq.map((f) => comChave({ _type: "pergunta", ...f })),
    aviso: r.aviso,
    direitos: r.direitos,
    urlAntiga: r.urlAntiga,
  });

  console.log(`\n${enviadas.size} imagens enviadas. Gravando ${docs.length} documentos...`);
  const tx = cliente.transaction();
  for (const d of docs) tx.createOrReplace(limpo(d) as { _id: string; _type: string });
  await tx.commit({ visibility: "sync" });
  const contagem = await cliente.fetch(`{
    "passeios": count(*[_type=="passeio"]), "pacotes": count(*[_type=="pacote"]), "politicas": count(*[_type=="politica"]),
    "posts": count(*[_type=="post"]), "produtos": count(*[_type=="produtoDigital"]),
    "unicos": count(*[_id in ["valores","configuracao","quemSomos","provaSocial","comoFunciona"]]), "imagens": count(*[_type=="sanity.imageAsset"])
  }`);
  console.log("No Sanity agora:", contagem);
}

principal().catch((e) => {
  console.error(e);
  process.exit(1);
});
