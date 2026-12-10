import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";
import type { Idioma } from "@/lib/i18n";
import { carregarCatalogo } from "@/sanity/conteudo";

// Páginas do site, com cabeçalho e rodapé. O idioma já foi validado no layout de cima.
export default async function LayoutSite({ children, params }: LayoutProps<"/[lang]">) {
  const lang = (await params).lang as Idioma;
  // O rodapé lê o WhatsApp da configuração. Os layouts renderizam em paralelo,
  // então este espera o catálogo em vez de contar com o layout de cima.
  await carregarCatalogo();
  return (
    <>
      <Cabecalho lang={lang} />
      <div className="flex-1">{children}</div>
      <Rodape lang={lang} />
    </>
  );
}
