import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CorpoPost, dataPost, minutosDeLeitura } from "@/components/Blog";
import { Icone } from "@/components/Icone";
import { d, ehIdioma, rota } from "@/lib/i18n";
import { DadosEstruturados } from "@/components/DadosEstruturados";
import { NOME, artigo, imagemDaPrevia, metadados, trilha } from "@/lib/seo";
import { carregarCatalogo, obterPost, obterPosts } from "@/sanity/conteudo";

export async function generateStaticParams() {
  return (await obterPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const post = await obterPost(slug);
  if (!post || !ehIdioma(lang)) return {};
  return metadados({
    lang,
    caminho: `/blog/${slug}`,
    titulo: post.titulo,
    descricao: post.resumo,
    imagem: imagemDaPrevia(post.capa.src, post.capa.alt),
    tipo: "article",
    publicado: post.data,
    soEmPortugues: true,
  });
}

export default async function PaginaPost({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  if (!ehIdioma(lang)) notFound();
  // O card de passeio dentro do post lê o catálogo.
  const [post, posts] = await Promise.all([obterPost(slug), obterPosts(), carregarCatalogo()]);
  if (!post) notFound();
  const aviso = d("soEmPortugues", lang);
  const outros = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const pt = lang === "pt" ? undefined : "pt";

  return (
    <main className="px-5 pt-6 md:px-8 md:pt-10">
      <DadosEstruturados
        dados={[
          artigo({ caminho: `/blog/${post.slug}`, titulo: post.titulo, descricao: post.resumo, imagem: post.capa.src, data: post.data }),
          trilha("pt", [
            { nome: NOME, caminho: "" },
            { nome: "Blog", caminho: "/blog" },
            { nome: post.titulo, caminho: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <article className="mx-auto max-w-3xl">
        <Link href={rota(lang, "/blog")} className="t-rotulo-p inline-flex items-center gap-2 font-medium text-tinta-2 hover:text-tinta">
          <Icone nome="arrow-left" className="text-xs" />
          {d("blog", lang)}
        </Link>
        <h1 lang={pt} className="t-titulo mt-6">
          {post.titulo}
        </h1>
        <p className="t-meta mt-4 text-tinta-2">
          <time dateTime={post.data}>{dataPost(post.data, lang)}</time> · {d("minutosLeitura", lang, { n: minutosDeLeitura(post) })}
        </p>
        {aviso && (
          <p className="t-apoio mt-5 flex items-center gap-2.5 rounded-xl bg-areia px-4 py-3 text-tinta-2">
            <Icone nome="globe" className="shrink-0 text-tinta-3" />
            {aviso}
          </p>
        )}

        <div className="relative mt-8 aspect-[3/2] overflow-hidden rounded-[var(--radius-card)] bg-areia-2">
          <Image src={post.capa.src} alt={post.capa.alt} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
        </div>

        <div className="mt-10 max-w-[36rem]">
          <CorpoPost post={post} lang={lang} />
        </div>
      </article>

      <section className="mx-auto mt-20 max-w-6xl border-t border-linha pt-10" aria-labelledby="mais-do-blog">
        <h2 id="mais-do-blog" className="t-subtitulo">
          {d("maisDoBlog", lang)}
        </h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-3">
          {outros.map((p) => (
            <li key={p.slug}>
              <Link href={rota(lang, `/blog/${p.slug}`)} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-areia-2">
                  <Image src={p.capa.src} alt={p.capa.alt} fill sizes="(min-width: 640px) 360px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <h3 lang={pt} className="t-card mt-3 group-hover:text-verde">
                  {p.titulo}
                </h3>
                <p className="t-meta mt-1 text-tinta-2">{dataPost(p.data, lang)}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
