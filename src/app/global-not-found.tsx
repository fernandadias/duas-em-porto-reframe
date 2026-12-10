import type { Metadata } from "next";
import { Archivo, Commissioner } from "next/font/google";
import "./globals.css";
import { botao } from "@/components/estilos";

// Página de erro do site estático: o .htaccess manda todo endereço que não
// existe para cá (404.html). Sem idioma na URL, fala em português e oferece
// os outros dois.
const display = Archivo({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--fonte-display" });
const texto = Commissioner({ subsets: ["latin", "latin-ext"], variable: "--fonte-texto" });

export const metadata: Metadata = { title: "Página não encontrada · Duas em Porto", robots: { index: false } };

export default function NaoEncontrada() {
  return (
    <html lang="pt-BR" className={`${display.variable} ${texto.variable}`}>
      <body className="flex min-h-dvh flex-col bg-areia text-tinta">
        <div className="arco-iris h-1" />
        <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-start justify-center gap-6 px-5 py-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/marca/logo-preta.png" alt="Duas em Porto" width={678} height={386} className="h-12 w-auto" />
          <h1 className="t-titulo">Essa página não existe mais</h1>
          <p className="t-corpo text-tinta-2">
            O site mudou de endereço por dentro. Os passeios, os pacotes e o blog continuam aqui.
          </p>
          <a href="/pt/" className={`${botao.primario} h-12`}>
            Ver os passeios
          </a>
          <p className="t-apoio text-tinta-3">
            <a href="/en/" className="underline underline-offset-4 hover:text-tinta">
              Page not found. See our tours
            </a>
            <br />
            <a href="/es/" className="underline underline-offset-4 hover:text-tinta">
              Página no encontrada. Ver los paseos
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
