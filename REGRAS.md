# Duas em Porto: regras do protótipo e o que confirmar

Versão 1, 25/11/2026. Protótipo sem backend: o roteiro fica guardado no navegador e fecha no WhatsApp (73) 99191-7230. Conteúdo, preços e fotos vieram do site atual (página de verão).

## Regras que o protótipo já aplica

**Chegada**
- A primeira pergunta do site é a data de chegada. Ela vale para todos os passeios.
- Nenhum passeio pode ser marcado no dia da chegada, porque a política delas pede dias inteiros livres. Dá para mudar em `config.passeioNoDiaDaChegada`.
- A partida e o hotel são opcionais e ficam recolhidos no roteiro, em "Quer adiantar?". Se a pessoa informar a partida, nenhum passeio pode cair no dia da partida nem depois.

**Datas**
- Cada passeio só aceita os dias da semana em que sai: Coroa Vermelha seg, qua e sex; Caraíva ter, qui e sáb; By Night qui, sex e sáb; quadriciclos e Coroa Alta seg a sáb; os demais, todos os dias.
- Reserva para o dia seguinte só até 20h. **Esse horário é palpite meu**, confirmar.
- No Recife de Fora, no Barco Pirata e no jet ski, a pessoa escolhe a data e o horário é confirmado no WhatsApp.
- O calendário marca com um ponto os dias que já têm passeio no roteiro.

**Choque no mesmo dia**
- Dois passeios de dia inteiro no mesmo dia (Trancoso e Caraíva, por exemplo) bloqueiam o envio até a pessoa trocar a data de um deles.
- Quadriciclo de manhã com quadriciclo de manhã também bloqueia. Manhã com tarde passa.
- Um passeio de meio período com outro (Recife e mergulho, por exemplo) só gera um aviso: "a gente confirma se os horários encaixam".
- By Night e jet ski não chocam com nada.

**Preço e sinal**
- Preço por faixa de idade. A idade em que a pessoa passa a pagar como adulto é deduzida da faixa de criança (criança de 2 a 5, então adulto a partir de 6).
- Bebê de 0 a 1 ano não paga, pela política geral.
- O quadriciclo é cobrado por máquina (2 adultos), e só entra uma criança de até 7 anos por máquina.
- O jet ski é cobrado por modalidade: individual ou duplo, 15 ou 30 min.
- O mergulho é cobrado por mergulhador, e o acompanhante tem preço próprio.
- O sinal é a soma dos sinais por pessoa. O restante, pago no dia com o guia, é o total menos o sinal.
- A Reserva da Jaqueira exige no mínimo 2 pessoas.

**Tabela de preços**
- Os preços valem para passeios até 19/12/2026 (`config.tabelaValidaAte`). Passeio marcado depois disso aparece como "valor a confirmar" e fica fora do total. A mensagem do WhatsApp avisa.

**Adicionais**
- Entram só onde já existem no site atual:

| Passeio | Adicional | Cobrança |
|---|---|---|
| Recife de Fora | Transfer do hotel (+R$ 25 adulto, +R$ 30 criança), vem marcado | entra no total |
| Quadriciclos | Crocs, R$ 10 o par | pago no local |
| Coroa Alta | Banho de lama, R$ 10 por pessoa | pago no local |
| Coroa Alta | Almoço em Santo André | pago no local, só marca interesse |
| Jaqueira | Almoço no restaurante da reserva | pago no local, só marca interesse |

- O que é pago no local aparece separado no resumo, para a pessoa saber antes e para elas saberem o que a pessoa quer.

**Pacotes**
- São os 3 do site (245, 285 e 360 por adulto). A pessoa escolhe uma data por passeio, todas em dias diferentes e até 19/12/2026.

**Reservar agora e roteiro**
- "Reservar agora" manda só aquele passeio direto para o WhatsApp.
- "Adicionar ao roteiro" junta tudo, e o roteiro manda tudo numa mensagem só, no idioma da pessoa.
- Depois do envio, o roteiro mostra "Roteiro enviado", com "Copiar mensagem" para quando o WhatsApp não abre. Se a pessoa muda alguma coisa depois, o site pede para mandar de novo. Trocar de idioma não conta como mudança.
- Remover um passeio ou limpar o roteiro não pede confirmação: aparece "Desfazer" por 7 segundos.

**Blog**
- Os 5 posts do WordPress foram migrados só em português (`src/content/blog.ts`). Em inglês e espanhol, a lista e o post avisam que o artigo está em português e que o navegador traduz.
- Revisão leve na migração: caixa alta dos títulos, acentos, erros de digitação e travessões. O conteúdo é o delas. Os resumos da lista são meus, tirados do texto de cada post.
- Cada passeio citado num post virou um card com o preço atual e o link para reservar. Os botões de WhatsApp levam uma mensagem com o nome do artigo.
- Os vídeos do YouTube entram no post. O reel do Instagram vira um link.
- Capas: o post de barcos não tinha, entrou a foto do Barco Pirata. A da Fazenda Mãe Tereza era uma arte com "Faça sua reserva" escrito; entrou a foto do lago.
- O endereço antigo de cada post fica guardado (`urlAntiga`), para redirecionar quando o site novo entrar no domínio.

**Roteiro de 5 dias (guia digital)**
- Página de vendas em `/pt/roteiro-de-5-dias`, com o conteúdo da página antiga (`src/content/roteiro-5-dias.ts`). A compra fecha no checkout da Kiwify, não no WhatsApp.
- Cada botão de compra leva um `src` próprio (`site-topo`, `site-preco`, `site-barra`), para elas saberem na Kiwify de onde veio a venda.
- O guia e a página são só em português. Em inglês e espanhol, a página avisa e o navegador traduz.
- O selo dourado de "100% garantia" saiu: a garantia virou texto, ao lado do preço.
- Caminhos até a página: um banner na home (antes das dúvidas), no fim da lista do blog e o link no rodapé. Não entrou no menu do topo para não confundir com o "Roteiro" do carrinho.

**Categorias**
- Dois filtros em vez de uma lista só:
  - "Com quem você vem?": casal, família, com crianças, amigos, viagem solo.
  - "O que vocês querem?": praia, mar e barco, aventura, cultura, noite.
- Misturar "aventura" com "casal" numa lista só obrigaria a pessoa a escolher entre coisas que não se excluem. A distribuição dos 14 passeios está em `src/content/passeios.ts`, nos campos `comQuem` e `estilo`.

## O que as clientes precisam confirmar

1. **Horário limite da véspera:** até que horas dá para reservar o passeio do dia seguinte?
2. **Tabela de alta temporada:** os preços valem até 19/12. A maioria das reservas de agora é para depois disso.
3. **Recife de Fora:**
   - Preço: o cabeçalho diz "de R$ 180 por R$ 145" e o texto diz R$ 170 com transfer.
   - Sinal: o site diz R$ 35 sem transfer e R$ 30 com. Usei R$ 30 nos dois.
4. **Arraial By Night:** o cabeçalho diz "Por R$ 90" e o texto diz "de R$ 110 por R$ 90".
5. **Quadriciclo, idade para pilotar:** 18 anos na Rota da Aldeia, 16 com autorização na Rota do Açaí. É isso mesmo?
6. **Jet ski:** tem sinal? Funciona todo dia? Tem transfer?
7. **Barco Pirata:** o site não diz os dias de saída. Usei todos os dias.
8. **Jaqueira:** criança de 0 a 4 anos paga? O mínimo de 2 pessoas conta as crianças?
9. **Pacotes:** quanto paga a criança? Qual é o sinal? Usei a soma dos passeios separados nos dois casos. Vale depois de 19/12?
10. **Guia:** Praia do Espelho, quadriciclos, By Night e Jaqueira só citam transfer, sem guia. Tem guia?
11. **Coroa Vermelha:** a parada é na praia de Coroa Vermelha ou do Mutá. Quem escolhe?
12. **Categorias:** conferir em que categorias cada passeio entra.
13. **Fotos:** muitas são do WhatsApp, com marca d'água e resolução baixa. Para a versão final, valem fotos originais.
14. **Redes sociais:** os posts do blog linkam o Instagram `instagram.com/duasemporto` e o YouTube `@duasemporto`, mas o post de barcos cita "@duasemportoseguro". Qual é o certo? Com isso confirmado, os dois entram no rodapé (`config.instagram`).
15. **Quem somos:** nomes (Carla e Laura), história, missão e foto saíram da seção "Quem Somos Nós afinal?" da página do roteiro de 5 dias. **As frases de cada uma são simuladas por mim**, para a validação: trocar pelas delas (`src/content/sobre.ts`). Confirmar se os 8.573 clientes, número de 2024, ainda valem, e se as duas mulheres da foto nova do hero são elas (aí a foto ganha descrição com o nome delas).
16. **Texto novo na voz delas:** o hero e o "quem somos" dizem que elas acompanham pelo WhatsApp do primeiro oi até o "bom passeio" no embarque, e que confirmam o horário de busca no hotel. Tirei isso dos prints, mas elas precisam confirmar que é assim com todo cliente.
17. **Depoimentos:** a home mostra uma frase de cliente (a da Mariana) e o carrossel com os 24 prints que já estão no site atual. Confirmar se pode usar o primeiro nome dela, ou se preferem outra frase: as outras 4 continuam em `src/content/depoimentos.ts`, prontas para trocar. Para tirar um print, é só apagar o arquivo de `public/img/depoimentos/` e a medida dele da lista.
18. **Turista estrangeiro:** como paga o sinal sem conta no Brasil? As políticas dizem "Pix ou transferência" em "Como funciona a reserva" e "apenas via Pix" em "Formas de pagamento".
19. **Barco cancelado pela Marinha:** o sinal volta ou a reserva é remarcada? As políticas não dizem.
20. **Bandeiras:** o espanhol usa a bandeira da Argentina e o inglês, a dos Estados Unidos. Confirmar.
21. **Preços nos posts:** o do Recife de Fora cita os valores de julho e o da Fazenda Mãe Tereza mostra o cardápio de 2023. Manter, atualizar ou tirar? O card do passeio ao lado já mostra o preço da tabela.
22. **Blog revisado:** conferir a revisão leve e os resumos que escrevi.
23. **Cadastur vencido:** o certificado que aparece no site (bloco das duas e rodapé) vale de 29/07/2024 a 29/07/2026. Precisa do renovado.
24. **Como funcionam os passeios:** os 5 passos vieram da imagem da página home-2 e viraram texto, nos três idiomas (`src/content/como-funciona.ts`). Conferir, principalmente o horário de busca (7h30 a 8h30) e o parcelamento em até 6x.
25. **Roteiro de 5 dias, acesso:** a página antiga diz "atualizações até 2027", e o FAQ diz "acesso por 1 ano (365 dias)". Qual vale?
26. **Roteiro de 5 dias, parcelamento:** o preço diz "4x de R$ 10,73", e o FAQ diz "até 6 vezes no cartão". Qual vale?
27. **Roteiro de 5 dias, preço de referência:** manter o "de R$ 127" e os valores dos bônus (R$ 47, R$ 27, R$ 27)?
28. **Roteiro de 5 dias, Kiwify:** confirmar o link do checkout. Os botões antigos usavam `src=botao1`, `botaocompreco` e `botaobonus`; os novos usam `site-topo`, `site-preco` e `site-barra`.
29. **Roteiro de 5 dias, depoimento:** a foto da gruta ao lado da frase da Luiza Alencar é dela? E pode usar o nome e a profissão?
30. **Roteiro de 5 dias, nome:** no site o guia aparece como "Roteiro de 5 dias", e o nome "Roteiro: Esquinas de Porto" fica no mockup e no aviso legal. É assim que querem chamar?

## Admin (Sanity)

Desde 25/11/2026 o conteúdo mora no Sanity e é editado em `/studio`. Os caminhos de arquivo citados acima (`src/content/...`) eram do protótipo: hoje cada um é uma tela do Studio. O roteiro continua no navegador e fecha no WhatsApp. Detalhes técnicos no README.
