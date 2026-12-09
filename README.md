# Duas em Porto · site de passeios

Redesign do site de passeios da Duas em Porto (Porto Seguro, BA). O conteúdo é editado pelas clientes no Sanity, em `/studio`. O roteiro fica no navegador e fecha no WhatsApp; o guia de 5 dias fecha na Kiwify.

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000 (o Studio fica em /studio)
npm run build && npm start   # produção local
```

O `.env.local` (fora do git) tem o projeto do Sanity, a chave de escrita do script de importação e o segredo do webhook. Sem ele, o site lê o dataset público `production` do projeto `mrfuwmaw`.

## Admin (Sanity)

- **Onde editar:** `/studio`, com login do Sanity (Google, GitHub ou e-mail). Quem entra é convidado no painel do projeto em sanity.io/manage.
- **O que se edita lá:** passeios, pacotes, valores (normal e alta temporada), políticas, configuração geral (WhatsApp, alta temporada, dias sem passeios, horário da véspera, Cadastur), quem somos, prova social, como funcionam os passeios, blog e o guia de 5 dias.
- **Valores:** documento único `valores`, com uma linha por passeio ou pacote. A chave da linha é `<id do documento>:<linha>`, e a linha é `padrao`, `sem`/`com` (transfer opcional) ou o id da faixa com valor próprio (jet ski). A tabela do Studio é `src/sanity/TabelaValores.tsx`: ela monta as linhas a partir dos passeios e pacotes que existem, então passeio novo aparece sozinho. As faixas do passeio dizem qual coluna usam (`valor`: adulto, criança, grátis ou próprio).
- **Migração de 25/11/2026** (`scripts/migrar-valores.ts`): a fase 1 acrescentou os valores, o transfer e a alta temporada sem apagar os campos antigos, para o site no ar não quebrar. Depois do deploy, rodar `npx tsx scripts/migrar-valores.ts --limpar` para apagar o preço das faixas, os adicionais, o preço e a validade dos pacotes e a "tabela vale até".
- **O que fica no código:** os textos curtos da interface (`src/lib/i18n.ts`) e as categorias dos filtros (`src/content/categorias.ts`), que estão ligadas à lógica dos filtros.
- **Quando o site atualiza:** na publicação. O Sanity chama `/api/revalidar` (webhook assinado com `SANITY_REVALIDATE_SECRET`), o cache vence na hora e a visita seguinte já vê a versão nova. Quem está com o site aberto também recebe pelo `<SanityLive />`.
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

As regras e as dúvidas para as clientes estão em [REGRAS.md](REGRAS.md).

## Stack

Next.js 16 (App Router, Cache Components), Tailwind 4, FontAwesome, Sanity 6 com next-sanity 13. Idiomas por rota (`/pt`, `/en`, `/es`). O roteiro fica no `localStorage`.
