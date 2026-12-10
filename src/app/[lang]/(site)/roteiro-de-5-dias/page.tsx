import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { ProdutoDigital } from "@/content/tipos";
import { botao } from "@/components/estilos";
import { Icone } from "@/components/Icone";
import { PrintsProduto } from "@/components/PrintsProduto";
import { d, ehIdioma, type Idioma } from "@/lib/i18n";
import { brl } from "@/lib/preco";
import { DadosEstruturados } from "@/components/DadosEstruturados";
import { imagemDaPrevia, metadados, produtoDigital } from "@/lib/seo";
import { obterProduto } from "@/sanity/conteudo";

const SLUG = "roteiro-de-5-dias";

// Página de vendas do guia digital. O fechamento é no checkout da Kiwify, não no
// WhatsApp. Cada botão leva um src próprio, para elas saberem de onde veio a venda.

export async function generateMetadata({ params }: PageProps<"/[lang]/roteiro-de-5-dias">): Promise<Metadata> {
  const { lang } = await params;
  const r = await obterProduto(SLUG);
  if (!ehIdioma(lang) || !r) return {};
  return metadados({ lang, caminho: "/roteiro-de-5-dias", titulo: r.titulo, descricao: r.subtitulo, imagem: imagemDaPrevia(r.mockup.src, r.titulo, { caber: true }) });
}

const checkout = (r: ProdutoDigital, origem: string) => `${r.checkout}?src=site-${origem}`;

function Preco({ r }: { r: ProdutoDigital }) {
  return (
    <div>
      <p className="t-apoio text-tinta-2">
        de <span className="numeros line-through">{brl(r.preco.de)}</span> por
      </p>
      <p className="mt-1 flex items-baseline gap-2">
        <span className="t-preco-oferta">{brl(r.preco.por)}</span>
        <span className="t-rotulo">à vista</span>
      </p>
      <p className="t-apoio mt-1.5 text-tinta-2">
        ou {r.preco.parcelas}x de <span className="numeros">{brl(r.preco.valorParcela)}</span>
      </p>
    </div>
  );
}

function Comprar({ r, origem, texto, className = "" }: { r: ProdutoDigital; origem: string; texto: string; className?: string }) {
  return (
    <a href={checkout(r, origem)} data-umami-event="kiwify_checkout" data-umami-event-origem={origem} className={`${botao.primario} h-13 px-7 ${className}`}>
      {texto}
      <Icone nome="arrow-right" className="text-sm" />
    </a>
  );
}

function Lista({ itens, icone, cor }: { itens: string[]; icone: string; cor: string }) {
  return (
    <ul className="t-corpo space-y-3">
      {itens.map((x) => (
        <li key={x} className="flex gap-3">
          <Icone nome={icone} className={`mt-1 w-4 shrink-0 text-sm ${cor}`} />
          <span className="text-tinta-2">{x}</span>
        </li>
      ))}
    </ul>
  );
}

function Aviso({ lang }: { lang: Idioma }) {
  const aviso = d("guiaEmPortugues", lang);
  if (!aviso) return null;
  return (
    <p lang={lang} className="t-apoio mt-5 flex items-center gap-2.5 rounded-xl bg-areia px-4 py-3 text-tinta-2">
      <Icone nome="globe" className="shrink-0 text-tinta-3" />
      {aviso}
    </p>
  );
}

export default async function PaginaRoteiro5Dias({ params }: PageProps<"/[lang]/roteiro-de-5-dias">) {
  const { lang } = await params;
  if (!ehIdioma(lang)) notFound();
  const r = await obterProduto(SLUG);
  if (!r) notFound();

  return (
    // O guia e a página são em português; só o aviso segue o idioma de quem lê.
    <main lang="pt" className="pb-28 lg:pb-0">
      <DadosEstruturados
        dados={produtoDigital({ lang, caminho: "/roteiro-de-5-dias", nome: r.titulo, descricao: r.subtitulo, imagem: r.mockup.src, preco: r.preco.por, checkout: r.checkout })}
      />
      {/* Topo: o que é, preço e o botão de compra */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-8 md:px-8 md:pt-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div>
          <h1 className="t-display max-w-[14ch]">{r.titulo}</h1>
          <p className="t-destaque mt-4 max-w-[44ch] text-tinta">{r.subtitulo}</p>
          <p className="t-corpo mt-3 max-w-[52ch] text-tinta-2">{r.texto}</p>
          <Aviso lang={lang} />

          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <Preco r={r} />
            <div className="sm:text-right">
              <Comprar r={r} origem="topo" texto="Quero o roteiro" className="w-full sm:w-auto" />
              <p className="t-meta mt-2 text-tinta-2">{r.formasPagamento}</p>
            </div>
          </div>

          <ul className="t-rotulo-p mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-linha pt-6 text-tinta">
            {r.garantias.map((g) => (
              <li key={g.titulo} className="flex items-center gap-2.5">
                <Icone nome={g.icone} className="w-4 shrink-0 text-verde" />
                {g.titulo}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[var(--radius-card)] bg-areia p-6 sm:p-10">
          <Image
            src={r.mockup.src}
            alt={r.mockup.alt}
            width={r.mockup.largura}
            height={r.mockup.altura}
            priority
            sizes="(min-width: 1024px) 460px, 90vw"
            className="mx-auto h-auto w-full max-w-[18rem] sm:max-w-[26rem]"
          />
        </div>
      </section>

      <div className="mx-auto mt-16 max-w-7xl px-5 md:mt-24 md:px-8">
        <Image src={r.faixa.src} alt={r.faixa.alt} width={r.faixa.largura} height={r.faixa.altura} sizes="(min-width: 1280px) 1216px, 100vw" className="h-auto w-full" />
      </div>

      {/* Como chega e o que vem */}
      <section className="mx-auto max-w-6xl px-5 pt-16 md:px-8 md:pt-24">
        <h2 className="t-titulo">Como o roteiro chega até você</h2>
        <ol className="t-rotulo mt-8 flex flex-wrap items-center gap-x-3 gap-y-3">
          {r.comoChega.map((passo, i) => (
            <li key={passo} className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-linha-forte py-2 pl-2 pr-4">
                <span className="numeros t-meta grid h-7 w-7 place-items-center rounded-full bg-verde font-semibold text-white">{i + 1}</span>
                {passo}
              </span>
              {i < r.comoChega.length - 1 && <Icone nome="arrow-right" className="text-xs text-tinta-3" />}
            </li>
          ))}
        </ol>
        <div className="t-corpo mt-8 grid max-w-5xl gap-6 text-tinta-2 md:grid-cols-2 md:gap-10">
          <p>{r.oQueE}</p>
          <p>{r.paginas}</p>
        </div>

        <div className="mt-16 grid gap-10 md:mt-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <h2 className="t-titulo">O que você vai receber</h2>
            <p className="t-citacao mt-6 max-w-[24ch]">
              <span className="text-ambar">“</span>
              {r.incluiFrase}
              <span className="text-ambar">”</span>
            </p>
          </div>
          <Lista itens={r.inclui} icone="check" cor="text-verde" />
        </div>
      </section>

      {/* Suporte das duas */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-16 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:px-8 md:pt-24 md:gap-16">
        <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-[var(--radius-card)] bg-areia-2">
          <Image src={r.suporte.foto.src} alt={r.suporte.foto.alt} fill sizes="(min-width: 768px) 380px, 90vw" className="object-cover" />
        </div>
        <div>
          <h2 className="t-titulo max-w-[20ch]">{r.suporte.titulo}</h2>
          <p className="t-destaque mt-5 max-w-[56ch] text-tinta-2">{r.suporte.texto}</p>
          <figure className="mt-8 border-t border-linha pt-6">
            <blockquote className="t-corpo max-w-[60ch] text-tinta">“{r.suporte.frase}”</blockquote>
            <figcaption className="t-rotulo-p mt-3 font-semibold text-tinta-2">Carla e Laura</figcaption>
          </figure>
        </div>
      </section>

      {/* Bônus */}
      <section className="mt-16 bg-areia md:mt-24">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="t-titulo max-w-[22ch]">Comprando agora, você também recebe 3 bônus</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
            {r.bonus.map((b, i) => (
              <li key={b.titulo} className="border-t-2 border-ambar pt-5">
                <p className="t-meta font-semibold text-ambar-escuro">Bônus {i + 1}</p>
                <h3 className="t-card mt-1">{b.titulo}</h3>
                <p className="t-apoio mt-2 text-tinta-2">{b.texto}</p>
                <p className="t-apoio mt-3 text-tinta-2">
                  de <span className="numeros line-through">{brl(b.valor)}</span> por <span className="font-semibold text-verde">R$ 0</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="bg-verde text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="t-titulo">Quem já usou o roteiro</h2>
          <div className="mt-10 grid items-center gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:gap-16">
            <figure>
              <blockquote className="t-citacao max-w-[26ch] tracking-[0.005em]">
                <span className="text-ambar">“</span>
                {r.depoimento.texto}
                <span className="text-ambar">”</span>
              </blockquote>
              <figcaption className="t-apoio mt-5 text-white/80">
                {r.depoimento.nome}, {r.depoimento.profissao.toLowerCase()}
              </figcaption>
            </figure>
            <div className="relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-[var(--radius-card)]">
              <Image src={r.depoimento.foto.src} alt={r.depoimento.foto.alt} fill sizes="320px" className="object-cover" />
            </div>
          </div>
          <div className="mt-12">
            <PrintsProduto prints={r.prints} lang={lang} titulo="Depoimentos do roteiro" />
          </div>
        </div>
      </section>

      {/* Pra quem é */}
      <section className="mx-auto max-w-6xl px-5 pt-16 md:px-8 md:pt-24">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="t-titulo">Pra quem é</h2>
            <div className="mt-6">
              <Lista itens={r.paraQuem} icone="check" cor="text-verde" />
            </div>
          </div>
          <div>
            <h2 className="t-titulo">Pra quem não é</h2>
            <div className="mt-6">
              <Lista itens={r.naoPara} icone="xmark" cor="text-tinta-3" />
            </div>
          </div>
        </div>
        <p className="t-destaque mt-12 max-w-[60ch] text-tinta">{r.paraQuemFrase}</p>
      </section>

      {/* Oferta e garantia */}
      <section id="comprar" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-16 md:px-8 md:pt-24">
        <div className="grid gap-10 rounded-[var(--radius-card)] border border-linha p-6 sm:p-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="t-rotulo text-tinta">{r.oferta}</p>
            <div className="mt-5">
              <Preco r={r} />
            </div>
            <Comprar r={r} origem="preco" texto="Quero o roteiro e os 3 bônus" className="mt-6 w-full sm:w-auto" />
            <p className="t-meta mt-2 text-tinta-2">{r.formasPagamento}</p>
          </div>
          <div className="md:border-l md:border-linha md:pl-16">
            <p className="t-card flex items-center gap-2.5">
              <Icone nome="shield-heart" className="text-verde" />
              Garantia de 7 dias
            </p>
            <p className="t-corpo mt-3 text-tinta-2">{r.garantiaTexto}</p>
          </div>
        </div>
      </section>

      {/* Dúvidas */}
      <section className="mx-auto max-w-3xl px-5 pt-16 md:px-8 md:pt-24">
        <h2 className="t-titulo">Dúvidas frequentes</h2>
        <div className="mt-6 divide-y divide-linha rounded-[var(--radius-card)] border border-linha px-5 md:px-6">
          {r.faq.map((f) => (
            <details key={f.pergunta} className="group py-4">
              <summary className="t-rotulo flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                {f.pergunta}
                <Icone nome="chevron-down" className="text-xs text-tinta-3 transition-transform group-open:rotate-180" />
              </summary>
              <p className="t-corpo mt-3 max-w-[60ch] text-tinta-2">{f.resposta}</p>
            </details>
          ))}
        </div>
        <div className="t-meta mt-10 space-y-2 border-t border-linha pt-6 text-tinta-2">
          <p>{r.aviso}</p>
          <p>{r.direitos}</p>
        </div>
      </section>

      {/* Celular: preço e botão sempre à mão */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-linha bg-papel/95 px-5 py-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="t-meta text-tinta-2">
              de <span className="numeros line-through">{brl(r.preco.de)}</span> por
            </p>
            <p className="t-preco">{brl(r.preco.por)}</p>
          </div>
          <a href={checkout(r, "barra")} data-umami-event="kiwify_checkout" data-umami-event-origem="barra" className={`${botao.primario} t-rotulo-p h-11 px-5 font-semibold`}>
            Quero o roteiro
          </a>
        </div>
      </div>
    </main>
  );
}
