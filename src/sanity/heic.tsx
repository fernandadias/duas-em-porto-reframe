"use client";

// Foto de iPhone vem em HEIC, e o Sanity recusa esse formato ("Invalid image,
// could not process"), o que no Studio aparece só como "Falha no upload".
// O Studio converte HEIC para JPG no próprio navegador antes de o Sanity ver o
// arquivo: escuta a escolha de arquivo e o arrastar e soltar na janela inteira,
// troca o HEIC pelo JPG e repete o evento. Assim vale para qualquer campo de
// imagem, sem depender de como cada um faz o upload por dentro.
// A biblioteca de conversão (heic-to, ~3 MB) só é baixada quando aparece um HEIC.
import { useToast } from "@sanity/ui/toast";
import { useEffect } from "react";
import type { LayoutProps } from "sanity";

export const ehHeic = (f: { type?: string; name?: string }) => /image\/hei[cf]/i.test(f.type ?? "") || /\.hei[cf]$/i.test(f.name ?? "");

async function paraJpg(file: File): Promise<File> {
  if (!ehHeic(file)) return file;
  const { heicTo } = await import("heic-to");
  const jpg = await heicTo({ blob: file, type: "image/jpeg", quality: 0.9 });
  const nome = `${file.name.replace(/\.hei[cf]$/i, "") || "foto"}.jpg`;
  return new File([jpg], nome, { type: "image/jpeg", lastModified: file.lastModified });
}

function lista(files: File[]): FileList {
  const dt = new DataTransfer();
  files.forEach((f) => dt.items.add(f));
  return dt.files;
}

type Aviso = (tipo: "convertendo" | "falhou") => void;

/** Instala os ouvintes na janela. Devolve a função que desinstala. */
export function instalarConversaoHeic(avisar: Aviso): () => void {
  // Eventos que nós mesmos repetimos, já com JPG: deixa passar.
  const repetidos = new WeakSet<Event>();

  async function converter(files: File[]): Promise<File[] | null> {
    avisar("convertendo");
    try {
      return await Promise.all(files.map(paraJpg));
    } catch (erro) {
      console.error("Conversão de HEIC para JPG falhou", erro);
      avisar("falhou");
      return null;
    }
  }

  const aoEscolher = (e: Event) => {
    const input = e.target;
    if (repetidos.has(e) || !(input instanceof HTMLInputElement) || input.type !== "file") return;
    const files = [...(input.files ?? [])];
    if (!files.some(ehHeic)) return;
    e.stopImmediatePropagation();
    void converter(files).then((jpgs) => {
      if (!jpgs) {
        input.value = "";
        return;
      }
      input.files = lista(jpgs);
      const repetido = new Event("change", { bubbles: true });
      repetidos.add(repetido);
      input.dispatchEvent(repetido);
    });
  };

  const aoSoltar = (e: DragEvent) => {
    if (repetidos.has(e) || !e.dataTransfer) return;
    const files = [...e.dataTransfer.files];
    if (!files.some(ehHeic)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const alvo = e.target;
    const { clientX, clientY } = e;
    void converter(files).then((jpgs) => {
      if (!jpgs || !alvo) return;
      const dt = new DataTransfer();
      jpgs.forEach((f) => dt.items.add(f));
      const repetido = new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer: dt, clientX, clientY });
      repetidos.add(repetido);
      alvo.dispatchEvent(repetido);
    });
  };

  window.addEventListener("change", aoEscolher, true);
  window.addEventListener("drop", aoSoltar, true);
  return () => {
    window.removeEventListener("change", aoEscolher, true);
    window.removeEventListener("drop", aoSoltar, true);
  };
}

/** Layout do Studio: o de sempre, com a conversão de HEIC ligada. */
export function LayoutComHeic(props: LayoutProps) {
  const toast = useToast();
  useEffect(
    () =>
      instalarConversaoHeic((tipo) =>
        tipo === "convertendo"
          ? toast.push({ id: "heic", status: "info", title: "Convertendo a foto do iPhone para JPG..." })
          : toast.push({
              id: "heic",
              status: "error",
              title: "Não consegui converter a foto do iPhone",
              description: "Abra a foto no computador, exporte como JPG e envie de novo.",
            }),
      ),
    [toast],
  );
  return props.renderDefault(props);
}
