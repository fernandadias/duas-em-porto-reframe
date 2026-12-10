// Consultas GROQ. Cada uma devolve o conteúdo no formato dos tipos de
// src/content/tipos.ts, para os componentes não precisarem saber do Sanity.

const IMG = `{"src": asset->url, "largura": asset->metadata.dimensions.width, "altura": asset->metadata.dimensions.height, "alt": coalesce(alt, "")}`;
// Na bio, PNG com fundo transparente aparece inteiro; o resto, redondo.
const IMG_BIO = `{"src": asset->url, "largura": asset->metadata.dimensions.width, "altura": asset->metadata.dimensions.height, "alt": coalesce(alt, ""), "opaca": coalesce(asset->metadata.isOpaque, true)}`;

const PASSEIO = `{
  _id, "slug": slug.current, nome, nomeCurto, resumo, descricao, comQuem, estilo, ordem, destaque,
  dias, observacaoDias, periodo, turnos[]{id, rotulo, horario, periodo}, horario, horarioAConfirmar,
  embarque, embarqueTexto, transferOpcional, semTransferTexto, duracao, percurso, permanencia,
  paradas, inclui, naoInclui, bomSaber, levar,
  faixas[]{id, rotulo, detalhe, valor, pessoas, padrao, max},
  unidadePreco, regras{minPessoas, limite{faixa, porFaixa, razao}, exigeUma},
  "fotos": fotos[].asset->url
}`;

export const CATALOGO = `{
  "passeios": *[_type == "passeio" && defined(slug.current)] | order(ordem asc) ${PASSEIO},
  "pacotes": *[_type == "pacote" && defined(slug.current)] {
    _id, "slug": slug.current, nome, apelido, resumo, "passeios": passeios[]->slug.current,
    inclui, "imagem": imagem.asset->url
  },
  "config": *[_id == "configuracao"][0]{
    whatsapp, whatsappExibicao, limiteVespera, passeioNoDiaDaChegada, instagram, "cadastur": cadastur${IMG},
    altaTemporada[]{inicio, fim}, diasBloqueados
  },
  "valores": *[_id == "valores"][0].linhas[]{chave, normal, alta}
}`;

export const LINK_NA_BIO = `{
  "bio": *[_id == "linkNaBio"][0]{
    "foto": foto${IMG_BIO}, titulo, subtitulo,
    botoes[]{_key, titulo, subtitulo, "imagem": imagem${IMG_BIO}, icone, acao, link, destaque},
    redes{instagram}
  },
  "fotoQuemSomos": *[_id == "quemSomos"][0].foto{"src": asset->url, "largura": asset->metadata.dimensions.width, "altura": asset->metadata.dimensions.height, "alt": "", "opaca": true}
}`;

export const POLITICAS = `*[_type == "politica"] | order(ordem asc){id, titulo, itens}`;

export const QUEM_SOMOS = `*[_id == "quemSomos"][0]{
  "foto": foto.asset->url, fotoAlt, fotoCredito, socias[]{nome, frase, "foto": foto.asset->url}, parceiros
}`;

export const PROVA_SOCIAL = `*[_id == "provaSocial"][0]{depoimentos[]{nome, contexto, texto, destaque}, "prints": prints[]${IMG}}`;

export const COMO_FUNCIONA = `*[_id == "comoFunciona"][0].passos[]{id, icone, titulo, resumo, itens, numerado}`;

const CORPO = `corpo[]{
  ...,
  _type == "imagem" => {"src": asset->url, "largura": asset->metadata.dimensions.width, "altura": asset->metadata.dimensions.height},
  _type == "cardPasseio" => {"slug": passeio->slug.current}
}`;

const POST = `{"slug": slug.current, titulo, resumo, data, "capa": capa${IMG}, urlAntiga, ${CORPO}}`;

export const POSTS = `*[_type == "post" && defined(slug.current)] | order(data desc) ${POST}`;

export const PRODUTO = `*[_type == "produtoDigital" && slug.current == $slug][0]{
  ..., "slug": slug.current,
  "marca": marca${IMG}, "mockup": mockup${IMG}, "faixa": faixa${IMG},
  suporte{titulo, texto, frase, "foto": foto${IMG}},
  depoimento{texto, nome, profissao, "foto": foto${IMG}},
  "prints": prints[]${IMG},
  garantias[]{icone, titulo}, bonus[]{titulo, texto, valor}, faq[]{pergunta, resposta}
}`;
