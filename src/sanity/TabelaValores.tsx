"use client";

// Tabela da tela de Valores do Studio. Lista sozinha os passeios e pacotes que
// existem (passeio novo aparece na hora) e mostra os valores em dois blocos,
// normal e alta temporada, com as mesmas cinco colunas. Cada mudança vira um
// patch no documento "valores", que sai do ar só quando alguém clica em Publicar.
import { Box, Card, Flex, Spinner, Stack, Text, TextInput } from "@sanity/ui";
import { useEffect, useMemo, useRef, useState } from "react";
import { insert, set, setIfMissing, unset, useClient, type ArrayOfObjectsInputProps, type FormPatch } from "sanity";
import { apiVersion } from "./env";

type Coluna = "valorPassado" | "adulto" | "crianca" | "sinalAdulto" | "sinalCrianca";
type Temporada = "normal" | "alta";
type Precos = Partial<Record<Coluna, number>>;
type LinhaSalva = { _key: string; chave?: string; normal?: Precos; alta?: Precos };

const COLUNAS: { id: Coluna; titulo: string }[] = [
  { id: "valorPassado", titulo: "Valor passado" },
  { id: "adulto", titulo: "Adulto" },
  { id: "crianca", titulo: "Criança" },
  { id: "sinalAdulto", titulo: "Sinal adulto" },
  { id: "sinalCrianca", titulo: "Sinal criança" },
];

type FaixaStudio = { id?: string; rotulo?: string; valor?: string };
type DocPasseio = { _id: string; nome?: string; transferOpcional?: boolean; faixas?: FaixaStudio[] };
type DocPacote = { _id: string; nome?: string };
type Periodo = { inicio?: string; fim?: string };

type Linha = {
  chave: string;
  grupo: "Passeios" | "Pacotes";
  nome: string;
  variacao?: string;
  /** O que as colunas querem dizer quando a faixa não se chama adulto ou criança. */
  dica?: string;
  colunas: Set<Coluna>;
  /** Linha "com transfer": compara com a "sem". */
  parDe?: string;
};

const CONSULTA = `{
  "passeios": *[_type == "passeio"] | order(ordem asc) {
    _id, "nome": coalesce(nomeCurto.pt, nome.pt), transferOpcional, "faixas": faixas[]{id, "rotulo": rotulo.pt, valor}
  },
  "pacotes": *[_type == "pacote"] | order(nome.pt asc) {_id, "nome": nome.pt},
  "alta": *[_id in ["configuracao", "drafts.configuracao"]] | order(_updatedAt desc)[0].altaTemporada[]{inicio, fim}
}`;

const semRascunho = (id: string) => id.replace(/^drafts\./, "");
const chaveKey = (chave: string) => chave.replace(/[^A-Za-z0-9_-]/g, "_");
const dataBR = (iso?: string) => (iso ? iso.split("-").reverse().join("/") : "?");

/** Um por documento. O rascunho, quando existe, é o que está sendo editado. */
function semRepetir<T extends { _id: string }>(docs: T[]): T[] {
  const mapa = new Map<string, T>();
  for (const doc of docs) {
    const id = semRascunho(doc._id);
    if (!mapa.has(id) || doc._id.startsWith("drafts.")) mapa.set(id, { ...doc, _id: id });
  }
  return [...mapa.values()];
}

function montarLinhas(passeios: DocPasseio[], pacotes: DocPacote[]): Linha[] {
  const linhas: Linha[] = [];
  for (const p of passeios) {
    const nome = p.nome ?? "Passeio sem nome";
    const faixas = p.faixas ?? [];
    const usa = (v: string) => faixas.filter((f) => (f.valor ?? "adulto") === v);
    const adultos = usa("adulto");
    const criancas = usa("crianca");
    if (adultos.length || criancas.length) {
      const colunas = new Set<Coluna>(["valorPassado"]);
      if (adultos.length) ["adulto", "sinalAdulto"].forEach((c) => colunas.add(c as Coluna));
      if (criancas.length) ["crianca", "sinalCrianca"].forEach((c) => colunas.add(c as Coluna));
      const nomes = (fs: FaixaStudio[], coluna: string) => {
        const outros = fs.map((f) => f.rotulo).filter((r): r is string => !!r && r.toLowerCase() !== coluna.toLowerCase());
        return outros.length ? `${coluna}: ${outros.join(", ")}` : null;
      };
      const dica = [nomes(adultos, "Adulto"), nomes(criancas, "Criança")].filter(Boolean).join(" · ") || undefined;
      if (p.transferOpcional) {
        linhas.push({ chave: `${p._id}:sem`, grupo: "Passeios", nome, variacao: "sem transfer", dica, colunas });
        linhas.push({ chave: `${p._id}:com`, grupo: "Passeios", nome, variacao: "com transfer", dica, colunas, parDe: `${p._id}:sem` });
      } else {
        linhas.push({ chave: `${p._id}:padrao`, grupo: "Passeios", nome, dica, colunas });
      }
    }
    for (const f of usa("proprio")) {
      if (!f.id) continue;
      linhas.push({
        chave: `${p._id}:${f.id}`,
        grupo: "Passeios",
        nome,
        variacao: f.rotulo ?? f.id,
        dica: "Valor e sinal da opção vão nas colunas de adulto",
        colunas: new Set<Coluna>(["valorPassado", "adulto", "sinalAdulto"]),
      });
    }
  }
  for (const pc of pacotes) {
    linhas.push({ chave: `${pc._id}:padrao`, grupo: "Pacotes", nome: pc.nome ?? "Pacote sem nome", colunas: new Set(COLUNAS.map((c) => c.id)) });
  }
  return linhas;
}

/** Aceita "145", "145,50", "1.200" e "R$ 90". Vazio = null; inválido = undefined. */
function lerNumero(texto: string): number | null | undefined {
  const t = texto.replace(/R\$|\s/g, "");
  if (t === "") return null;
  const limpo = t.includes(",") ? t.replace(/\./g, "").replace(",", ".") : /^\d{1,3}(\.\d{3})+$/.test(t) ? t.replace(/\./g, "") : t;
  const n = Number(limpo);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
}
const mostrar = (n?: number) => (n === undefined ? "" : String(n).replace(".", ","));
const sinalDe = (n: number) => (n > 0 ? `+${mostrar(n)}` : mostrar(n));

// Cabe na largura do formulário do Studio (uns 580 px); abaixo disso, rola de lado.
const GRADE = "minmax(128px, 1.4fr) repeat(5, minmax(60px, 1fr))";

export function TabelaValores(props: ArrayOfObjectsInputProps) {
  const { onChange, readOnly } = props;
  const salvas = useMemo(() => {
    const mapa = new Map<string, LinhaSalva>();
    for (const l of (props.value ?? []) as unknown as LinhaSalva[]) mapa.set(l._key, l);
    return mapa;
  }, [props.value]);
  const client = useClient({ apiVersion });
  const [dados, setDados] = useState<{ passeios: DocPasseio[]; pacotes: DocPacote[]; alta: Periodo[] } | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [rascunho, setRascunho] = useState<Record<string, string>>({});
  // Linha criada no primeiro número digitado, antes de o valor voltar para o formulário.
  const pendentes = useRef(new Set<string>());

  useEffect(() => {
    let vivo = true;
    let espera: ReturnType<typeof setTimeout> | undefined;
    const carregar = () =>
      client
        .fetch<{ passeios?: DocPasseio[]; pacotes?: DocPacote[]; alta?: Periodo[] }>(CONSULTA)
        .then((r) => vivo && setDados({ passeios: semRepetir(r.passeios ?? []), pacotes: semRepetir(r.pacotes ?? []), alta: r.alta ?? [] }))
        .catch((e) => vivo && setErro(String(e?.message ?? e)));
    carregar();
    // Passeio novo ou faixa mudada em outra aba: a tabela acompanha.
    const sub = client.listen('*[_type in ["passeio", "pacote", "configuracao"]]', {}, { includeResult: false, visibility: "query" }).subscribe(() => {
      clearTimeout(espera);
      espera = setTimeout(carregar, 600);
    });
    return () => {
      vivo = false;
      clearTimeout(espera);
      sub.unsubscribe();
    };
  }, [client]);

  const linhas = useMemo(() => (dados ? montarLinhas(dados.passeios, dados.pacotes) : []), [dados]);

  const valorSalvo = (chave: string, temporada: Temporada, coluna: Coluna) => salvas.get(chaveKey(chave))?.[temporada]?.[coluna];

  function mudar(linha: Linha, temporada: Temporada, coluna: Coluna, texto: string) {
    const id = `${linha.chave}|${temporada}|${coluna}`;
    setRascunho((r) => ({ ...r, [id]: texto }));
    const num = lerNumero(texto);
    if (num === undefined) return;
    const _key = chaveKey(linha.chave);
    const patches: FormPatch[] = [];
    if (!salvas.has(_key) && !pendentes.current.has(_key)) {
      if (num === null) return;
      pendentes.current.add(_key);
      patches.push(setIfMissing([]), insert([{ _key, _type: "linhaValores", chave: linha.chave }], "after", [-1]));
    }
    patches.push(setIfMissing({ _type: "precos" }, [{ _key }, temporada]));
    patches.push(num === null ? unset([{ _key }, temporada, coluna]) : set(num, [{ _key }, temporada, coluna]));
    onChange(patches);
  }

  function aviso(linha: Linha, temporada: Temporada, coluna: Coluna): string | undefined {
    const v = (c: Coluna, chave = linha.chave) => valorSalvo(chave, temporada, c);
    const atual = v(coluna);
    if (atual === undefined) return undefined;
    if (coluna === "sinalAdulto" && v("adulto") !== undefined && atual > v("adulto")!) return "O sinal está maior que o valor de adulto.";
    if (coluna === "sinalCrianca" && v("crianca") !== undefined && atual > v("crianca")!) return "O sinal está maior que o valor de criança.";
    if (coluna === "valorPassado" && v("adulto") !== undefined && atual <= v("adulto")!) return "O valor passado só aparece riscado quando é maior que o de adulto.";
    if (linha.parDe && (coluna === "adulto" || coluna === "crianca")) {
      const sem = v(coluna, linha.parDe);
      if (sem !== undefined && atual < sem) return "Com transfer está mais barato que sem transfer.";
    }
    return undefined;
  }

  if (erro)
    return (
      <Card padding={3} radius={2} tone="critical" border>
        <Text size={1}>Não consegui carregar os passeios: {erro}</Text>
      </Card>
    );
  if (!dados)
    return (
      <Flex padding={4} justify="center">
        <Spinner muted />
      </Flex>
    );

  const periodos = dados.alta.filter((p) => p.inicio && p.fim);

  return (
    <Stack gap={4}>
      <Card padding={3} radius={2} tone="primary" border>
        <Stack gap={2}>
          <Text size={1}>
            Uma linha por passeio, na ordem do catálogo, e uma por pacote. Passeio novo aparece aqui sozinho, assim que tiver as faixas.
          </Text>
          <Text size={1} muted>
            Valor vazio: o site mostra &quot;valor a confirmar&quot;. Sinal vazio: combinado no WhatsApp. Depois de mudar, clique em Publicar.
          </Text>
        </Stack>
      </Card>

      {(["normal", "alta"] as const).map((temporada) => (
        <Card key={temporada} padding={3} radius={3} border tone={temporada === "alta" ? "caution" : "default"}>
          <Stack gap={4}>
            <Stack gap={2}>
              <Text size={2} weight="semibold">
                {temporada === "normal" ? "Valores normais" : "Valores de alta temporada"}
              </Text>
              <Text size={1} muted>
                {temporada === "normal"
                  ? "Valem fora dos períodos de alta temporada."
                  : periodos.length
                    ? `Valem de ${periodos.map((p) => `${dataBR(p.inicio)} a ${dataBR(p.fim)}`).join(", ")}. As datas ficam em Configuração geral.`
                    : "Nenhum período de alta temporada em Configuração geral: estes valores ainda não valem."}
              </Text>
            </Stack>

            <Box style={{ overflowX: "auto" }}>
              <div style={{ display: "grid", gridTemplateColumns: GRADE, gap: 6, alignItems: "center", minWidth: 470 }}>
                <span />
                {COLUNAS.map((c) => (
                  <Text key={c.id} size={1} weight="semibold">
                    {c.titulo}
                  </Text>
                ))}

                {(["Passeios", "Pacotes"] as const).map((grupo) => (
                  <Grupo key={grupo} titulo={grupo}>
                    {linhas
                      .filter((l) => l.grupo === grupo)
                      .map((linha) => (
                        <LinhaDaTabela
                          key={linha.chave}
                          linha={linha}
                          temporada={temporada}
                          readOnly={!!readOnly}
                          texto={(c) => rascunho[`${linha.chave}|${temporada}|${c}`] ?? mostrar(valorSalvo(linha.chave, temporada, c))}
                          aviso={(c) => aviso(linha, temporada, c)}
                          aoMudar={(c, t) => mudar(linha, temporada, c, t)}
                          aoSair={(c) =>
                            setRascunho((r) => {
                              const { [`${linha.chave}|${temporada}|${c}`]: _, ...resto } = r;
                              return resto;
                            })
                          }
                          diferenca={
                            linha.parDe
                              ? (c) => {
                                  const com = valorSalvo(linha.chave, temporada, c);
                                  const sem = valorSalvo(linha.parDe!, temporada, c);
                                  return com === undefined || sem === undefined ? undefined : com - sem;
                                }
                              : undefined
                          }
                        />
                      ))}
                  </Grupo>
                ))}
              </div>
            </Box>
          </Stack>
        </Card>
      ))}
    </Stack>
  );
}

function Grupo({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <>
      <Box paddingTop={3} style={{ gridColumn: "1 / -1" }}>
        <Text size={1} weight="semibold" muted>
          {titulo.toUpperCase()}
        </Text>
      </Box>
      {children}
    </>
  );
}

function LinhaDaTabela({
  linha,
  temporada,
  readOnly,
  texto,
  aviso,
  aoMudar,
  aoSair,
  diferenca,
}: {
  linha: Linha;
  temporada: Temporada;
  readOnly: boolean;
  texto: (c: Coluna) => string;
  aviso: (c: Coluna) => string | undefined;
  aoMudar: (c: Coluna, texto: string) => void;
  aoSair: (c: Coluna) => void;
  diferenca?: (c: Coluna) => number | undefined;
}) {
  const nomeCompleto = `${linha.nome}${linha.variacao ? `, ${linha.variacao}` : ""}`;
  const avisos = COLUNAS.map((c) => aviso(c.id)).filter(Boolean);
  return (
    <>
      <Stack gap={2} paddingY={1}>
        <Text size={1} weight="medium">
          {linha.nome}
          {linha.variacao && <span style={{ fontWeight: 400, opacity: 0.75 }}>, {linha.variacao}</span>}
        </Text>
        {linha.dica && (
          <Text size={0} muted>
            {linha.dica}
          </Text>
        )}
        {avisos.map((a) => (
          <Text key={a} size={0} style={{ color: "var(--card-badge-critical-dot-color, #c3362b)" }}>
            {a}
          </Text>
        ))}
      </Stack>
      {COLUNAS.map((c) =>
        linha.colunas.has(c.id) ? (
          <TextInput
            key={c.id}
            fontSize={1}
            padding={2}
            inputMode="decimal"
            value={texto(c.id)}
            readOnly={readOnly}
            customValidity={aviso(c.id)}
            aria-label={`${nomeCompleto}: ${c.titulo}, ${temporada === "alta" ? "alta temporada" : "normal"}`}
            onChange={(e) => aoMudar(c.id, e.currentTarget.value)}
            onBlur={() => aoSair(c.id)}
          />
        ) : (
          <Card key={c.id} radius={2} border tone="transparent" style={{ height: 33, opacity: 0.35 }} aria-hidden />
        ),
      )}
      {diferenca && (
        <>
          <Box paddingBottom={2}>
            <Text size={0} muted>
              Diferença do transfer
            </Text>
          </Box>
          {COLUNAS.map((c) => {
            const dif = c.id === "valorPassado" ? undefined : diferenca(c.id);
            return (
              <Box key={c.id} paddingX={2} paddingBottom={2}>
                <Text size={0} muted>
                  {dif === undefined ? "" : sinalDe(dif)}
                </Text>
              </Box>
            );
          })}
        </>
      )}
    </>
  );
}
