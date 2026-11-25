# Pendências

## Pedidos da Nanda (25/11/2026)

- [ ] **Quem somos com o conteúdo real.** Atualizar o bloco "Oi! A gente é a Duas em Porto." com o texto e a foto da seção "Quem Somos Nós afinal? As Duas em Porto" da página https://duasemporto.com.br/roteiro-de-5-dias-em-porto-seguro-bahia/. Hoje o bloco tem lugar reservado (`src/content/sobre.ts`).
- [ ] **Bandeiras na troca de idioma** (`src/components/Cabecalho.tsx`, `TrocaIdioma`).
- [ ] **Português como padrão.** Hoje o `src/proxy.ts` manda para o idioma do navegador; passar a abrir sempre em `/pt`.
- [ ] **Cabeçalho maior no topo e menor depois da rolagem, na web.** Dar mais destaque às cores do cabeçalho e à logo.
- [ ] **Tirar as sombras** (`shadow-card`, `shadow-flutua` e as sombras dos balões), porque têm cara de IA.
- [ ] **Hero com a foto nova:** `public/img/hero.png` (1672 x 724, 1,7 MB). Otimizar antes de usar.

## Plano do critique (Impeccable, 25/11/2026)

- [x] `/impeccable bolder`: bloco das duas, depoimentos em balão, hero na voz delas
- [x] `/impeccable typeset`: Archivo condensada nos títulos, Commissioner no texto, sem micro-rótulos em caixa alta
- [ ] `/impeccable colorize`: arco-íris como cor por estilo (card, calendário, roteiro); turquesa e cinza dos rótulos pequenos com 4,5:1
- [ ] `/impeccable layout`: painel de reserva no desktop sem scroll interno (calendário em popover, resumo e botões fixos); botão do WhatsApp sem quebrar a 390 px
- [ ] `/impeccable clarify`: momento do sinal (quem responde, em quanto tempo, nome e CNPJ do Pix, regra do sinal ao lado), Pix explicado em EN e ES
- [ ] `/impeccable harden`: tela de "roteiro enviado" com "Copiar mensagem"; rótulo órfão no adicional de crocs; foco preso na folha do calendário
- [ ] `/impeccable polish`: passada final
