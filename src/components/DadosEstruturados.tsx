// Dados estruturados (schema.org) no HTML da página, para o Google entender o
// que é a agência, cada passeio, cada post. Ver src/lib/seo.ts.
export function DadosEstruturados({ dados }: { dados: object | object[] }) {
  // "<" escapado: um texto do Sanity com "</script>" não fecha a tag antes da hora.
  const json = JSON.stringify(dados).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
