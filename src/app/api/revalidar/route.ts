import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { ETIQUETA } from "@/sanity/live";

// Webhook do Sanity: a cada publicação, o conteúdo em cache vence na hora e a
// visita seguinte já vê a versão nova. Complementa o <SanityLive />, que só
// atualiza quem está com o site aberto.
export async function POST(req: NextRequest) {
  const segredo = process.env.SANITY_REVALIDATE_SECRET;
  if (!segredo) return NextResponse.json({ ok: false, erro: "Falta SANITY_REVALIDATE_SECRET" }, { status: 500 });

  const { isValidSignature, body } = await parseBody<{ _type?: string; _id?: string }>(req, segredo, true);
  if (!isValidSignature) return NextResponse.json({ ok: false, erro: "Assinatura inválida" }, { status: 401 });

  revalidateTag(ETIQUETA, { expire: 0 });
  return NextResponse.json({ ok: true, tipo: body?._type ?? null, id: body?._id ?? null });
}
