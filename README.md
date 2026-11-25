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
- **O que se edita lá:** passeios, pacotes, políticas, configuração geral (WhatsApp, validade da tabela, horário da véspera, Cadastur), quem somos, prova social, como funcionam os passeios, blog e o guia de 5 dias.
- **O que fica no código:** os textos curtos da interface (`src/lib/i18n.ts`) e as categorias dos filtros (`src/content/categorias.ts`), que estão ligadas à lógica dos filtros.
- **Quando o site atualiza:** na publicação. O Sanity chama `/api/revalidar` (webhook assinado com `SANITY_REVALIDATE_SECRET`), o cache vence na hora e a visita seguinte já vê a versão nova. Quem está com o site aberto também recebe pelo `<SanityLive />`.
- **Schemas:** `src/sanity/schemas/`. A configuração do Studio está em `sanity.config.ts`.
- **Leitura:** `src/sanity/consultas.ts` (GROQ) e `src/sanity/conteudo.ts`, que entrega os dados no formato de `src/content/tipos.ts`. Passeios, pacotes e configuração vão também para o navegador pelo `CatalogoProvider` (`src/lib/catalogo.ts`), para a reserva e o roteiro calcularem sem esperar a rede.
- **Conteúdo inicial:** `scripts/semente/`, importado em 25/11/2026 por `scripts/importar-sanity.ts`. Não rode de novo no projeto em uso: ele substitui o que as clientes editaram (por isso pede `--sobrescrever`).

## Onde mexer no código

| O quê | Arquivo |
|---|---|
| Campos do admin | `src/sanity/schemas/` |
| Categorias dos filtros | `src/content/categorias.ts` |
| Textos da interface (pt, en, es) | `src/lib/i18n.ts` |
| Regras de data | `src/lib/datas.ts` |
| Preço, sinal e validação | `src/lib/preco.ts` |
| Mensagem do WhatsApp e choque de horário | `src/lib/whatsapp.ts` |

As regras e as dúvidas para as clientes estão em [REGRAS.md](REGRAS.md).

## Stack

Next.js 16 (App Router, Cache Components), Tailwind 4, FontAwesome, Sanity 6 com next-sanity 13. Idiomas por rota (`/pt`, `/en`, `/es`). O roteiro fica no `localStorage`.
