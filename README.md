# Duas em Porto · site de passeios

Redesign do site de passeios da Duas em Porto (Porto Seguro, BA). O conteúdo é editado pelas clientes no Sanity, em `/studio`. O roteiro fica no navegador e fecha no WhatsApp; o guia de 5 dias fecha na Kiwify.

O site é **estático** e fica na HostGator (Apache, sem Node): o `next build` gera a pasta `out/` com o conteúdo do Sanity daquele momento, e o GitHub Actions sobe essa pasta por FTP a cada publicação. Ver [Hospedagem](#hospedagem-hostgator).

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000 (o Studio fica em /studio)
npm run build      # gera out/, a pasta que vai para a HostGator
npx serve out      # confere a versão estática (sem o .htaccess: abrir direto em /pt/)
```

O `.env.local` (fora do git) tem o projeto do Sanity e a chave de escrita do script de importação. Sem ele, o site lê o dataset público `production` do projeto `mrfuwmaw`.

## Admin (Sanity)

- **Onde editar:** `/studio`, com login do Sanity (Google, GitHub ou e-mail). Quem entra é convidado no painel do projeto em sanity.io/manage.
- **O que se edita lá:** passeios, pacotes, valores (normal e alta temporada), políticas, configuração geral (WhatsApp, alta temporada, dias sem passeios, horário da véspera, Cadastur), quem somos, prova social, como funcionam os passeios, blog e o guia de 5 dias.
- **Valores:** documento único `valores`, com uma linha por passeio ou pacote. A chave da linha é `<id do documento>:<linha>`, e a linha é `padrao`, `sem`/`com` (transfer opcional) ou o id da faixa com valor próprio (jet ski). A tabela do Studio é `src/sanity/TabelaValores.tsx`: ela monta as linhas a partir dos passeios e pacotes que existem, então passeio novo aparece sozinho. As faixas do passeio dizem qual coluna usam (`valor`: adulto, criança, grátis ou próprio).
- **Migração de 25/11/2026** (`scripts/migrar-valores.ts`): a fase 1 acrescentou os valores, o transfer e a alta temporada sem apagar os campos antigos, para o site no ar não quebrar. Depois do deploy, rodar `npx tsx scripts/migrar-valores.ts --limpar` para apagar o preço das faixas, os adicionais, o preço e a validade dos pacotes e a "tabela vale até".
- **O que fica no código:** os textos curtos da interface (`src/lib/i18n.ts`) e as categorias dos filtros (`src/content/categorias.ts`), que estão ligadas à lógica dos filtros.
- **Quando o site atualiza:** uns minutos depois da publicação. O webhook do Sanity chama o GitHub (`repository_dispatch` do tipo `sanity-publicou`), o workflow `.github/workflows/publicar.yml` gera o site de novo e sobe só os arquivos que mudaram. Publicações seguidas entram numa fila de uma: a mais recente sempre ganha.
- **Fotos do iPhone (HEIC):** o Sanity recusa HEIC. O Studio converte para JPG no navegador antes do upload, em qualquer campo de imagem (`src/sanity/heic.tsx`, ligado no layout do Studio). A biblioteca `heic-to` (LGPL) só é baixada quando aparece um HEIC.
- **Schemas:** `src/sanity/schemas/`. A configuração do Studio está em `sanity.config.ts`.
- **Leitura:** `src/sanity/consultas.ts` (GROQ) e `src/sanity/conteudo.ts`, que entrega os dados no formato de `src/content/tipos.ts`. Passeios, pacotes e configuração vão também para o navegador pelo `CatalogoProvider` (`src/lib/catalogo.ts`), para a reserva e o roteiro calcularem sem esperar a rede.
- **Conteúdo inicial:** `scripts/semente/`, importado em 25/11/2026 por `scripts/importar-sanity.ts`. Não rode de novo no projeto em uso: ele substitui o que as clientes editaram (por isso pede `--sobrescrever`).

## Onde mexer no código

| O quê | Arquivo |
|---|---|
| Campos do admin | `src/sanity/schemas/` |
| Categorias dos filtros | `src/content/categorias.ts` |
| Textos da interface (pt, en, es) | `src/lib/i18n.ts` |
| Regras de data, alta temporada e dias sem passeios | `src/lib/datas.ts` |
| Preço, sinal e validação | `src/lib/preco.ts` |
| Tela de Valores do Studio | `src/sanity/TabelaValores.tsx` |
| Mensagem do WhatsApp e choque de horário | `src/lib/whatsapp.ts` |
| Busca e prévia de link: endereço oficial, idiomas, imagem, dados estruturados | `src/lib/seo.ts` (imagem padrão em `public/img/compartilhar.jpg`) |

As regras e as dúvidas para as clientes estão em [REGRAS.md](REGRAS.md).

## Stack

Next.js 16 (App Router, exportação estática), Tailwind 4, FontAwesome, Sanity 6 com next-sanity 13. Idiomas por rota (`/pt/`, `/en/`, `/es/`). O roteiro fica no `localStorage`.

## Hospedagem (HostGator)

A conta da HostGator é cPanel com Apache e PHP, sem Node. Por isso o site sai do `next build` como arquivos prontos (`output: "export"` no `next.config.ts`), e o que dependia de servidor foi trocado:

| Antes (Vercel) | Agora (HostGator) |
|---|---|
| `src/proxy.ts` mandava para `/pt` quem chegava sem idioma | Regra no `public/.htaccess` (302, como era) |
| Webhook em `/api/revalidar` e `<SanityLive />` | Webhook do Sanity dispara um build novo no GitHub Actions |
| Otimização de imagem do Next | Fotos do Sanity redimensionadas pelo CDN dele (`src/lib/imagem.ts`); as de `public/` vão como estão |
| Cache Components | Fora: o build recusa na exportação estática. As consultas ao Sanity são guardadas só durante o build (`src/sanity/live.ts`) |
| Studio servido pelo Next | `studio/index.html`; o `.htaccess` manda qualquer `/studio/...` para ele |

**`public/.htaccess`** (o build copia para `out/`): HTTPS, endereço sem www, os endereços do WordPress antigo com 301 (levantados do sitemap do Yoast e da API em 09/12/2026), o Studio, o idioma e o cache. A página de erro é `src/app/global-not-found.tsx`, que vira o `404.html`. O `sitemap.xml` e o `robots.txt` saem de `src/app/sitemap.ts` e `src/app/robots.ts`, e os sitemaps antigos do Yoast redirecionam para o novo.

**Versão de teste:** `novo.duasemporto.com.br`, gerada com `SITE_NOINDEX=1` para o Google não indexar.

### Publicação automática

Configurada em 09/12/2026, quando o site entrou no domínio.

1. **Conta FTP só da pasta do site:** `deploy@duasemporto.com.br`, com o diretório `duasemporto.com.br`. A conta da HostGator tem outros sites; presa à pasta, a publicação não alcança nenhum deles.
2. **Secrets no GitHub** (Settings > Secrets and variables > Actions): `FTP_SERVIDOR` = `br990.hostgator.com.br` (o certificado do FTP é de `*.hostgator.com.br`: com o IP ou `ftp.duasemporto.com.br` a conexão segura falha), `FTP_USUARIO`, `FTP_SENHA`. Variables só para uma versão de teste: `SITE_URL` e `SITE_NOINDEX=1`.
3. **Token do GitHub para o Sanity:** fine-grained, só deste repositório, com Contents: Read and write.
4. **Webhook no Sanity** (sanity.io/manage > API > Webhooks): URL `https://api.github.com/repos/fernandadias/duas-em-porto-reframe/dispatches`, método POST, cabeçalhos `Authorization: Bearer <token>` e `Accept: application/vnd.github+json`, projeção `{"event_type": "sanity-publicou"}`, só documentos publicados, com o filtro dos tipos de conteúdo.
5. **CORS do Sanity:** `https://duasemporto.com.br` e `https://novo.duasemporto.com.br`, com credenciais.

**Voltar para o WordPress:** primeiro apagar a conta FTP `deploy` (senão a próxima publicação sobe o site novo por cima), depois tirar o conteúdo de `/duasemporto.com.br` (menos `.well-known`) e trazer de volta o de `/wordpress-antigo`. O banco do WordPress não foi tocado.
