# Duas em Porto · site de passeios

Redesign do site de passeios da Duas em Porto (Porto Seguro, BA). Versão 1: protótipo navegável, fiel ao site final, sem backend. Serve para validar regras de negócio, UX e UI com as clientes.

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # produção local
```

## Onde mexer

| O quê | Arquivo |
|---|---|
| Passeios (texto, preços, dias, fotos, adicionais) | `src/content/passeios.ts` |
| Pacotes | `src/content/pacotes.ts` |
| Políticas | `src/content/politicas.ts` |
| Categorias dos filtros | `src/content/categorias.ts` |
| WhatsApp, validade da tabela, horário limite | `src/content/config.ts` |
| Textos da interface (pt, en, es) | `src/lib/i18n.ts` |
| Regras de data | `src/lib/datas.ts` |
| Preço, sinal e validação | `src/lib/preco.ts` |
| Mensagem do WhatsApp e choque de horário | `src/lib/whatsapp.ts` |

As regras e as dúvidas para as clientes estão em [REGRAS.md](REGRAS.md).

## Stack

Next.js 16 (App Router), Tailwind 4, FontAwesome. Idiomas por rota (`/pt`, `/en`, `/es`). O roteiro fica no `localStorage`. Na versão final, o conteúdo de `src/content/` vai para o Sanity, com o mesmo formato.
