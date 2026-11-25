// Migração de 25/11/2026: o preço sai das faixas e dos pacotes e vai para a
// tela de Valores; o transfer do Recife de Fora deixa de ser adicional; a data
// "a tabela vale até" dá lugar à alta temporada.
//
// Em duas fases, para o site no ar não quebrar no meio:
//   npx tsx scripts/migrar-valores.ts            fase 1: só acrescenta o novo
//   npx tsx scripts/migrar-valores.ts --limpar   fase 2, depois do deploy: apaga o antigo
//
// A fase 1 não roda de novo se a tela de Valores já existe (não apaga o que as
// clientes digitaram). Mexe nos publicados e nos rascunhos.
import { createClient } from "next-sanity";
import { linhaDoPacote, linhasDoPasseio, SEM_TRANSFER_RECIFE, transferAntigo, valorDaFaixa, type LinhaNova } from "./valores-v1";

process.loadEnvFile(".env.local");
const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) throw new Error("Falta SANITY_API_WRITE_TOKEN no .env.local");

const cliente = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: "2026-11-01",
  token,
  useCdn: false,
  // "raw" traz publicados e rascunhos.
  perspective: "raw",
});

type FaixaSalva = { _key: string; id: string; preco?: number; precoDe?: number; sinal?: number | null; valor?: string };
type PasseioSalvo = { _id: string; faixas?: FaixaSalva[]; adicionais?: { id: string; precoPorFaixa?: { faixa: string; preco: number }[] }[] };
type PacoteSalvo = { _id: string; precoAdulto?: number; passeios?: { _ref: string }[] };

const base = (id: string) => id.replace(/^drafts\./, "");
/** O publicado, ou o rascunho quando o documento nunca foi publicado. */
function porDocumento<T extends { _id: string }>(docs: T[]): T[] {
  const mapa = new Map<string, T>();
  for (const d of docs) if (!mapa.has(base(d._id)) || !d._id.startsWith("drafts.")) mapa.set(base(d._id), d);
  return [...mapa.values()];
}

async function fase1() {
  const existe = await cliente.fetch<number>(`count(*[_id in ["valores", "drafts.valores"]])`);
  if (existe) {
    console.error("A tela de Valores já existe no Sanity. Nada foi feito, para não apagar o que já foi digitado.");
    process.exit(1);
  }
  const passeios = await cliente.fetch<PasseioSalvo[]>(`*[_type == "passeio"]{_id, faixas[]{_key, id, preco, precoDe, sinal, valor}, adicionais[]{id, precoPorFaixa[]{faixa, preco}}}`);
  const pacotes = await cliente.fetch<PacoteSalvo[]>(`*[_type == "pacote"]{_id, precoAdulto, passeios}`);
  const configs = await cliente.fetch<{ _id: string }[]>(`*[_id in ["configuracao", "drafts.configuracao"]]{_id}`);
  console.log(`${passeios.length} passeios (${passeios.filter((p) => p._id.startsWith("drafts.")).length} rascunhos), ${pacotes.length} pacotes, ${configs.length} configurações.`);

  const tx = cliente.transaction();
  for (const p of passeios) {
    const patch = cliente.patch(p._id);
    const sets: Record<string, unknown> = {};
    for (const f of p.faixas ?? []) sets[`faixas[_key=="${f._key}"].valor`] = valorDaFaixa(f);
    const transfer = transferAntigo(p.adicionais);
    if (transfer) sets.transferOpcional = true;
    patch.set(sets);
    if (transfer) patch.setIfMissing({ semTransferTexto: { _type: "textoI18n", ...SEM_TRANSFER_RECIFE } });
    tx.patch(patch);
  }

  const linhas: LinhaNova[] = [];
  const faixasDe = new Map(porDocumento(passeios).map((p) => [base(p._id), p.faixas ?? []]));
  for (const p of porDocumento(passeios)) linhas.push(...linhasDoPasseio(base(p._id), p.faixas ?? [], transferAntigo(p.adicionais)));
  for (const pc of porDocumento(pacotes)) {
    linhas.push(linhaDoPacote(base(pc._id), pc.precoAdulto, (pc.passeios ?? []).map((r) => faixasDe.get(base(r._ref)) ?? [])));
  }
  tx.createIfNotExists({
    _id: "valores",
    _type: "valores",
    linhas: linhas.map((l) => ({ _key: l.chave.replace(/[^A-Za-z0-9_-]/g, "_"), _type: "linhaValores", chave: l.chave, normal: { _type: "precos", ...l.normal } })),
  });

  for (const c of configs) {
    tx.patch(
      cliente.patch(c._id).setIfMissing({
        // A CONFIRMAR com as clientes: o fim é palpite (a tabela antiga valia até 19/12).
        altaTemporada: [{ _key: "alta2026", _type: "periodoAlta", inicio: "2026-12-20", fim: "2027-02-28" }],
        diasBloqueados: ["2026-12-31"],
      }),
    );
  }

  await tx.commit({ visibility: "sync" });
  console.log(`Fase 1 feita: ${linhas.length} linhas na tela de Valores.`);
  for (const l of linhas) console.log(" ", l.chave.padEnd(46), JSON.stringify(l.normal));
}

async function fase2() {
  const passeios = await cliente.fetch<PasseioSalvo[]>(`*[_type == "passeio"]{_id, faixas[]{_key, id, preco, precoDe, sinal, valor}, adicionais}`);
  const semValor = passeios.flatMap((p) => (p.faixas ?? []).filter((f) => !f.valor).map((f) => `${p._id}/${f.id}`));
  if (semValor.length) {
    console.error("Estas faixas ainda não têm 'Qual valor usa'. Rode a fase 1 antes:", semValor);
    process.exit(1);
  }
  const tx = cliente.transaction();
  for (const p of passeios) {
    const campos = (p.faixas ?? []).flatMap((f) => ["preco", "precoDe", "sinal"].map((c) => `faixas[_key=="${f._key}"].${c}`));
    tx.patch(cliente.patch(p._id).unset([...campos, "adicionais"]));
  }
  for (const id of await cliente.fetch<string[]>(`*[_type == "pacote"]._id`)) tx.patch(cliente.patch(id).unset(["precoAdulto", "validoAte"]));
  for (const id of await cliente.fetch<string[]>(`*[_id in ["configuracao", "drafts.configuracao"]]._id`)) tx.patch(cliente.patch(id).unset(["tabelaValidaAte"]));
  await tx.commit({ visibility: "sync" });
  console.log("Fase 2 feita: campos antigos apagados.");
}

(process.argv.includes("--limpar") ? fase2() : fase1()).catch((e) => {
  console.error(e);
  process.exit(1);
});
