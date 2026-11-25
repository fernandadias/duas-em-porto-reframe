"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { comQuem, estilos } from "@/content/categorias";
import type { ComQuem, Estilo, Passeio } from "@/content/tipos";
import { dataCurta, proximaSaida, textoDias } from "@/lib/datas";
import { d, rota, t, type Idioma } from "@/lib/i18n";
import { brl, datasDoItem, precoAPartir } from "@/lib/preco";
import { useCarregado, useRoteiro } from "@/lib/roteiro";
import { MarcaEstilo } from "./Estilo";
import { Icone } from "./Icone";

export function CardPasseio({ p, lang }: { p: Passeio; lang: Idioma }) {
  const { chegada, partida, itens } = useRoteiro();
  const carregado = useCarregado();
  const noRoteiro = carregado && itens.some((i) => datasDoItem(i).some((x) => x.passeio === p.slug));
  const proxima = carregado && chegada ? proximaSaida(p, chegada, partida) : null;
  const preco = precoAPartir(p);

  return (
    <Link
      href={rota(lang, `/passeios/${p.slug}`)}
      className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-linha bg-papel transition-colors hover:border-linha-forte"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-areia-2">
        <Image
          src={p.fotos[0]}
          alt={t(p.nome, lang)}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex gap-1.5">
          {noRoteiro && (
            <span className="t-meta inline-flex items-center gap-1.5 rounded-full bg-verde px-2.5 py-1 font-semibold text-white">
              <Icone nome="check" className="text-[0.65rem]" />
              {d("noRoteiro", lang)}
            </span>
          )}
          {!noRoteiro && p.destaque && (
            <span className="t-meta rounded-full bg-papel/95 px-2.5 py-1 font-semibold text-tinta">{d("maisProcurados", lang)}</span>
          )}
        </div>
        <div className="absolute bottom-3 left-3 flex gap-1.5">
          {p.estilo.map((e) => (
            <MarcaEstilo key={e} id={e} lang={lang} />
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="t-card">{t(p.nome, lang)}</h3>
        <p className="t-apoio mt-2 line-clamp-2 text-tinta-2">{t(p.resumo, lang)}</p>
        <ul className="t-meta mt-4 space-y-1.5 text-tinta-2">
          <li className="flex items-center gap-2">
            <Icone nome="calendar-days" className="w-3.5 text-tinta-3" />
            {textoDias(p.dias, lang)}
          </li>
          <li className="flex items-center gap-2">
            <Icone nome="clock" className="w-3.5 text-tinta-3" />
            {t(p.duracao, lang)}
          </li>
          {proxima && (
            <li className="flex items-center gap-2 font-semibold text-verde">
              <Icone nome="plane-arrival" className="w-3.5" />
              {d("proximaSaida", lang)}: {dataCurta(proxima, lang)}
            </li>
          )}
        </ul>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <p className="t-meta text-tinta-2">
              {d("aPartirDe", lang)}
              {preco.precoDe && <span className="numeros ml-1.5 line-through">{brl(preco.precoDe)}</span>}
            </p>
            {preco.preco === null ? (
              <p className="t-rotulo">{d("valorAConfirmar", lang)}</p>
            ) : (
              <p className="t-preco">
                {brl(preco.preco)} <span className="t-meta font-sans font-normal text-tinta-2">{t(p.unidadePreco, lang)}</span>
              </p>
            )}
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-verde-claro text-verde transition-colors group-hover:bg-verde group-hover:text-white">
            <Icone nome="arrow-right" className="text-sm" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function Chip({
  ativo,
  onClick,
  icone,
  marca,
  children,
}: {
  ativo: boolean;
  onClick: () => void;
  icone?: string;
  marca?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={ativo}
      className={`t-rotulo-p inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 font-medium transition-colors ${
        ativo ? "border-verde bg-verde text-white" : "border-linha-forte bg-papel text-tinta hover:border-tinta/40"
      }`}
    >
      {marca}
      {icone && <Icone nome={icone} className={`text-[0.8rem] ${ativo ? "text-white" : "text-tinta-2"}`} />}
      {children}
    </button>
  );
}

export function Catalogo({ passeios, lang }: { passeios: Passeio[]; lang: Idioma }) {
  const [quem, setQuem] = useState<ComQuem | null>(null);
  const [estilo, setEstilo] = useState<Estilo | null>(null);
  const lista = useMemo(
    () =>
      [...passeios]
        .sort((a, b) => a.ordem - b.ordem)
        .filter((p) => (!quem || p.comQuem.includes(quem)) && (!estilo || p.estilo.includes(estilo))),
    [passeios, quem, estilo],
  );

  return (
    <div>
      <div className="space-y-4">
        <div>
          <p className="t-rotulo-p mb-2.5 font-semibold text-tinta">{d("comQuemVem", lang)}</p>
          <div className="sem-barra -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
            <Chip ativo={!quem} onClick={() => setQuem(null)}>
              {d("todos", lang)}
            </Chip>
            {comQuem.map((c) => (
              <Chip key={c.id} ativo={quem === c.id} onClick={() => setQuem(quem === c.id ? null : c.id)} icone={c.icone}>
                {t(c.rotulo, lang)}
              </Chip>
            ))}
          </div>
        </div>
        <div>
          <p className="t-rotulo-p mb-2.5 font-semibold text-tinta">{d("queQuerFazer", lang)}</p>
          <div className="sem-barra -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
            <Chip ativo={!estilo} onClick={() => setEstilo(null)}>
              {d("todos", lang)}
            </Chip>
            {estilos.map((c) => (
              <Chip
                key={c.id}
                ativo={estilo === c.id}
                onClick={() => setEstilo(estilo === c.id ? null : c.id)}
                marca={<MarcaEstilo id={c.id} lang={lang} tamanho="p" decorativo />}
              >
                {t(c.rotulo, lang)}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <div className="t-apoio mt-6 flex items-center justify-between text-tinta-2">
        <p className="numeros" aria-live="polite">
          {lista.length} {lista.length === 1 ? d("passeioEncontrado", lang) : d("passeiosEncontrados", lang)}
        </p>
        {(quem || estilo) && (
          <button
            type="button"
            onClick={() => {
              setQuem(null);
              setEstilo(null);
            }}
            className="font-medium text-verde underline-offset-4 hover:underline"
          >
            {d("limparFiltros", lang)}
          </button>
        )}
      </div>

      {lista.length ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((p) => (
            <CardPasseio key={p.slug} p={p} lang={lang} />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-2xl border border-dashed border-linha-forte p-8 text-center text-tinta-2">{d("nenhumPasseio", lang)}</p>
      )}
    </div>
  );
}
