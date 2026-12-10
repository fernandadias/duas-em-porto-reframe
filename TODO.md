# Pendências

## Pedidos da Nanda (25/11/2026)

- [x] **Quem somos com o conteúdo real.** Atualizar o bloco "Oi! A gente é a Duas em Porto." com o texto e a foto da seção "Quem Somos Nós afinal? As Duas em Porto" da página https://duasemporto.com.br/roteiro-de-5-dias-em-porto-seguro-bahia/. Feito com nomes (Carla e Laura), história, missão, foto e crédito da fonte. A confirmar: se o número de clientes (8.573, o da página) mudou. A frase de cada uma não está na fonte e segue como lugar reservado.
- [x] **Bandeiras na troca de idioma** (`src/components/Cabecalho.tsx`, `TrocaIdioma`). SVG do `country-flag-icons` (MIT). A confirmar: espanhol com a bandeira da Argentina e inglês com a dos Estados Unidos.
- [x] **Português como padrão.** O `src/proxy.ts` mandava para o idioma do navegador; agora quem chega sem idioma na URL abre sempre em `/pt`.
- [x] **Cabeçalho maior no topo e menor depois da rolagem, na web.** Dar mais destaque às cores do cabeçalho e à logo. A partir de 1024 px: no topo, faixa de 8 px, barra de 104 px e logo de 64 px; depois de rolar 96 px, volta a 3, 64 e 36 px. No celular fica compacto. A confirmar: os tamanhos.
- [x] **Tirar as sombras** (`shadow-card`, `shadow-flutua` e as sombras dos balões), porque têm cara de IA. Cards, balões, painéis e menus separados por borda; os tokens de sombra saíram do `globals.css`.
- [x] **Hero com a foto nova:** `public/img/hero.png` (1672 x 724, 1,7 MB). Otimizar antes de usar. Virou `public/img/hero.jpg` (153 KB); o png saiu do `public/`. Texto branco com 5,2:1 ou mais de 360 a 1920 px, nos três idiomas.

## Plano do critique (Impeccable, 25/11/2026)

- [x] `/impeccable bolder`: bloco das duas, depoimentos em balão, hero na voz delas
- [x] `/impeccable typeset`: Archivo condensada nos títulos, Commissioner no texto, sem micro-rótulos em caixa alta
- [x] `/impeccable colorize`: arco-íris como cor por estilo (card, calendário, roteiro); turquesa e cinza dos rótulos pequenos com 4,5:1
- [ ] `/impeccable layout`: painel de reserva no desktop sem scroll interno (calendário em popover, resumo e botões fixos); botão do WhatsApp sem quebrar a 390 px
- [x] `/impeccable clarify`: momento do sinal (quem responde, em quanto tempo, nome e CNPJ do Pix, regra do sinal ao lado), Pix explicado em EN e ES
- [ ] `/impeccable harden`: tela de "roteiro enviado" com "Copiar mensagem" (feito, com Desfazer ao remover); rótulo órfão no adicional de crocs; foco preso na folha do calendário
- [ ] `/impeccable polish`: passada final

## Migração para a HostGator (09/12/2026)

Código pronto no branch `hostgator-estatico` (site estático, `.htaccess` com os endereços antigos, sitemap, publicação pelo GitHub Actions). Versão de teste no ar em novo.duasemporto.com.br. Decidido em 09/12: sem backup nosso (a cliente fez o dela) e troca antes de ligar a publicação automática.

- [ ] Ok das clientes
- [ ] Troca: zip de produção em `/duasemporto.com.br`, WordPress para `/wordpress-antigo` (menos `.well-known`), extrair
- [ ] CORS do Sanity para `https://duasemporto.com.br` e conferência no ar
- [ ] Conta FTP presa a `duasemporto.com.br`; secrets no GitHub
- [ ] Merge na main e push (primeira publicação automática)
- [ ] Token do GitHub, webhook do Sanity que dispara o build; webhook da Vercel desligado
- [ ] Teste: publicar no Studio e ver no site
- [ ] Decidir com as clientes: a página de cupons (`/cupons-duas-em-porto-seguro/`) não tem equivalente no site novo; hoje redireciona para a home
- [ ] Convidar a Laura no Sanity
- [ ] Depois: sitemap no Search Console; `/wordpress-antigo` apagada em uns 30 dias; subdomínio `novo` apagado; projeto da Vercel
