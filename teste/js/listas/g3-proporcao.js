// Listas de exercícios — Fase 3b, grupo g3-proporcao: 9N11, 9A1, 9A2, 9A5 e 9G1 (25 questões por descritor).
// ARQUIVO GERADO por revisao/fontes-listas/gerar-g3-proporcao.js — não edite à mão.
// Gabaritos conferidos por revisao/testes-listas/verificar-g3-proporcao.js.
(window.LISTAS = window.LISTAS || []).push({
 "id": "d-9n11",
 "titulo": "Porcentagem, acréscimos e descontos",
 "anos": [
  7,
  8,
  9
 ],
 "eixo": "Números",
 "descritores": [
  "9N11"
 ],
 "lab": {
  "pagina": "numeros.html",
  "aba": "Descontos e Juros"
 },
 "objetivo": "Resolver problemas com porcentagens: calcular uma parte, um acréscimo ou um desconto, aplicar percentuais sucessivos e descobrir a taxa percentual.",
 "questoes": [
  {
   "id": "d-9n11-01",
   "descritor": "9N11",
   "tipo": "exemplo",
   "nivel": 1,
   "enunciado": "<p>Uma chuteira custa <b>R$ 120,00</b>. Na promoção, ela tem <b>15% de desconto</b>. Por quanto ela sai?</p>",
   "alternativas": [
    "R$ 18,00",
    "R$ 105,00",
    "R$ 102,00",
    "R$ 138,00"
   ],
   "correta": 2,
   "resolucao": [
    "15% = <span class=\"frac\"><span>15</span><span>100</span></span>. 10% de 120 é 12, e 5% é a metade disso: 6.",
    "Desconto: 12 + 6 = R$ 18,00.",
    "Preço final: 120 − 18 = R$ 102,00.",
    "Atalho: com 15% de desconto, paga-se 85% do preço: 0,85 × 120 = 102.",
    "<span class=\"ok\">Resposta: C) R$ 102,00</span>"
   ],
   "erros": {
    "0": "Esse é o valor do desconto, e não o preço final.",
    "1": "Tirou R$ 15,00, e não 15%.",
    "3": "Somou o desconto em vez de subtrair."
   }
  },
  {
   "id": "d-9n11-02",
   "descritor": "9N11",
   "tipo": "exemplo",
   "nivel": 2,
   "enunciado": "<p>Uma bicicleta custava <b>R$ 800,00</b>. A loja deu 10% de desconto. Uma semana depois, deu mais 20% de desconto sobre o novo preço.</p><p>Qual é o preço final?</p>",
   "alternativas": [
    "R$ 576,00",
    "R$ 560,00",
    "R$ 640,00",
    "R$ 720,00"
   ],
   "correta": 0,
   "resolucao": [
    "1º desconto: 10% de 800 = 80. Novo preço: 800 − 80 = R$ 720,00.",
    "2º desconto: 20% de 720 (e não de 800!) = 144. Preço final: 720 − 144 = R$ 576,00.",
    "Desconto total: 800 − 576 = 224, que é 28% de 800. Então, 10% seguido de 20% <b>não</b> é 30%.",
    "Atalho: 800 × 0,90 × 0,80 = 576.",
    "<span class=\"ok\">Resposta: A) R$ 576,00</span>"
   ],
   "erros": {
    "1": "Somou os descontos (10% + 20% = 30%). Mas o 2º desconto é sobre o novo preço.",
    "2": "Aplicou só o desconto de 20%.",
    "3": "Aplicou só o 1º desconto."
   }
  },
  {
   "id": "d-9n11-03",
   "descritor": "9N11",
   "tipo": "exemplo",
   "nivel": 2,
   "enunciado": "<p>Na feira, o quilo do feijão custava <b>R$ 8,00</b> e passou a custar <b>R$ 10,00</b>.</p><p>De quantos por cento foi o aumento?</p>",
   "alternativas": [
    "20%",
    "2%",
    "125%",
    "25%"
   ],
   "correta": 3,
   "resolucao": [
    "Primeiro, o aumento em reais: 10,00 − 8,00 = R$ 2,00.",
    "A taxa compara o aumento com o preço <b>antigo</b>, que é a base: <span class=\"frac\"><span>2</span><span>8</span></span>.",
    "<span class=\"frac\"><span>2</span><span>8</span></span> = <span class=\"frac\"><span>1</span><span>4</span></span> = 0,25 = 25%.",
    "Conferindo: 25% de 8 é 2. Somando, 8 + 2 = R$ 10,00.",
    "<span class=\"ok\">Resposta: D) 25%</span>"
   ],
   "erros": {
    "0": "Quem marcou A dividiu o aumento pelo preço novo (2 ÷ 10). A base da taxa é o preço antigo.",
    "1": "Quem marcou B usou o aumento em reais (R$ 2,00) como se fosse a porcentagem.",
    "2": "Quem marcou C calculou quanto o preço novo é do antigo (10 ÷ 8), e não o aumento."
   }
  },
  {
   "id": "d-9n11-04",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Na escola, 25% dos 80 alunos do 7º ano tocam na fanfarra. Quantos alunos são?</p>",
   "alternativas": [
    "60",
    "20",
    "55",
    "320"
   ],
   "correta": 1,
   "resolucao": [
    "25% = <span class=\"frac\"><span>25</span><span>100</span></span> = <span class=\"frac\"><span>1</span><span>4</span></span>: é a quarta parte.",
    "80 ÷ 4 = 20 alunos.",
    "<span class=\"ok\">Resposta: B) 20</span>"
   ],
   "erros": {
    "0": "Calculou quantos não tocam: 80 − 20.",
    "2": "Subtraiu 80 − 25. Porcentagem não é subtração direta.",
    "3": "Multiplicou 80 × 4. 25% é a quarta parte: divide-se por 4."
   }
  },
  {
   "id": "d-9n11-05",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>A passagem de ônibus para Sobral custava <b>R$ 12,00</b> e teve aumento de <b>5%</b>. Qual é o novo preço?</p>",
   "alternativas": [
    "R$ 17,00",
    "R$ 0,60",
    "R$ 11,40",
    "R$ 12,60"
   ],
   "correta": 3,
   "resolucao": [
    "10% de 12 é 1,20; 5% é a metade: R$ 0,60.",
    "Novo preço: 12,00 + 0,60 = R$ 12,60.",
    "<span class=\"ok\">Resposta: D) R$ 12,60</span>"
   ],
   "erros": {
    "0": "Somou R$ 5,00, e não 5%.",
    "1": "Esse é só o valor do aumento.",
    "2": "Tirou 5% em vez de somar."
   }
  },
  {
   "id": "d-9n11-06",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Um painel da sala foi dividido em quadrados iguais. Alguns foram pintados.</p><svg class=\"fig\" viewBox=\"0 0 290 240\"><rect x=\"20\" y=\"20\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" class=\"f1\"/><rect x=\"70\" y=\"20\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><rect x=\"120\" y=\"20\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" class=\"f1\"/><rect x=\"170\" y=\"20\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" class=\"f1\"/><rect x=\"220\" y=\"20\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><rect x=\"20\" y=\"70\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><rect x=\"70\" y=\"70\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" class=\"f1\"/><rect x=\"120\" y=\"70\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><rect x=\"170\" y=\"70\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><rect x=\"220\" y=\"70\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" class=\"f1\"/><rect x=\"20\" y=\"120\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><rect x=\"70\" y=\"120\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><rect x=\"120\" y=\"120\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" class=\"f1\"/><rect x=\"170\" y=\"120\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><rect x=\"220\" y=\"120\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><rect x=\"20\" y=\"170\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><rect x=\"70\" y=\"170\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><rect x=\"120\" y=\"170\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" class=\"f1\"/><rect x=\"170\" y=\"170\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><rect x=\"220\" y=\"170\" width=\"50\" height=\"50\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/></svg><p>Que porcentagem do painel foi pintada?</p>",
   "alternativas": [
    "35%",
    "7%",
    "65%",
    "20%"
   ],
   "correta": 0,
   "resolucao": [
    "O painel tem 5 × 4 = 20 quadrados, e 7 estão pintados: <span class=\"frac\"><span>7</span><span>20</span></span> do painel.",
    "Para ter denominador 100, multiplicamos em cima e embaixo por 5: <span class=\"frac\"><span>7</span><span>20</span></span> = <span class=\"frac\"><span>35</span><span>100</span></span>.",
    "<span class=\"frac\"><span>35</span><span>100</span></span> = 35%.",
    "<span class=\"ok\">Resposta: A) 35%</span>"
   ],
   "erros": {
    "1": "Quem marcou B achou que cada quadrado vale 1%. Mas o painel tem 20 quadrados, e não 100.",
    "2": "Quem marcou C calculou a parte que não foi pintada.",
    "3": "Quem marcou D usou o número total de quadrados."
   }
  },
  {
   "id": "d-9n11-07",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>No campeonato da escola, o time do 7º ano fez 20 gols. Desses gols, 30% foram de cabeça.</p><p>Quantos gols foram de cabeça?</p>",
   "alternativas": [
    "14",
    "10",
    "6",
    "60"
   ],
   "correta": 2,
   "resolucao": [
    "10% de 20 é 20 ÷ 10 = 2.",
    "30% é o triplo de 10%: 3 × 2 = 6 gols.",
    "Outro jeito: 0,30 × 20 = 6.",
    "<span class=\"ok\">Resposta: C) 6</span>"
   ],
   "erros": {
    "0": "Quem marcou A calculou os gols que <b>não</b> foram de cabeça.",
    "1": "Quem marcou B subtraiu 30 − 20. Porcentagem não é subtração.",
    "3": "Quem marcou D multiplicou 20 × 30 = 600 e dividiu por 10, e não por 100."
   }
  },
  {
   "id": "d-9n11-08",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Numa turma de 25 alunos, 9 usam óculos.</p><p>Que porcentagem da turma usa óculos?</p>",
   "alternativas": [
    "9%",
    "36%",
    "64%",
    "3,6%"
   ],
   "correta": 1,
   "resolucao": [
    "A parte que usa óculos é <span class=\"frac\"><span>9</span><span>25</span></span> da turma.",
    "Multiplicando em cima e embaixo por 4: <span class=\"frac\"><span>9</span><span>25</span></span> = <span class=\"frac\"><span>36</span><span>100</span></span> = 36%.",
    "<span class=\"ok\">Resposta: B) 36%</span>"
   ],
   "erros": {
    "0": "Quem marcou A usou o número de alunos como porcentagem. A turma tem 25 alunos, e não 100.",
    "2": "Quem marcou C calculou a porcentagem dos que <b>não</b> usam óculos.",
    "3": "Quem marcou D errou a vírgula: 0,36 é 36%, e não 3,6%."
   }
  },
  {
   "id": "d-9n11-09",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Aumentar um preço em 30% é o mesmo que multiplicar esse preço por:</p>",
   "alternativas": [
    "0,3",
    "0,7",
    "30",
    "1,3"
   ],
   "correta": 3,
   "resolucao": [
    "Depois do aumento, o preço novo é o preço antigo (100%) mais 30%: 100% + 30% = 130%.",
    "130% = <span class=\"frac\"><span>130</span><span>100</span></span> = 1,3.",
    "Exemplo: R$ 10,00 com aumento de 30% vai para 10 × 1,3 = R$ 13,00.",
    "<span class=\"ok\">Resposta: D) 1,3</span>"
   ],
   "erros": {
    "0": "Quem marcou A multiplicar por 0,3 dá só o valor do aumento, e não o preço novo.",
    "1": "Quem marcou B multiplicar por 0,7 é dar 30% de desconto.",
    "2": "Quem marcou C esqueceu que 30% = <span class=\"frac\"><span>30</span><span>100</span></span> = 0,3."
   }
  },
  {
   "id": "d-9n11-10",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>A conta de luz de seu Francisco foi de <b>R$ 150,00</b>. Ele pagou com atraso e teve multa de <b>2%</b>.</p><p>Quanto ele pagou?</p>",
   "alternativas": [
    "R$ 153,00",
    "R$ 152,00",
    "R$ 3,00",
    "R$ 180,00"
   ],
   "correta": 0,
   "resolucao": [
    "1% de 150 é 150 ÷ 100 = 1,50.",
    "2% é o dobro: 2 × 1,50 = R$ 3,00 de multa.",
    "Total: 150,00 + 3,00 = R$ 153,00.",
    "<span class=\"ok\">Resposta: A) R$ 153,00</span>"
   ],
   "erros": {
    "1": "Quem marcou B somou R$ 2,00, e não 2%.",
    "2": "Quem marcou C deu só o valor da multa.",
    "3": "Quem marcou D calculou 20%, e não 2%."
   }
  },
  {
   "id": "d-9n11-11",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Na liquidação, uma mochila de <b>R$ 90,00</b> está com <b>50% de desconto</b>.</p><p>Qual é o novo preço?</p>",
   "alternativas": [
    "R$ 40,00",
    "R$ 135,00",
    "R$ 45,00",
    "R$ 85,50"
   ],
   "correta": 2,
   "resolucao": [
    "50% = <span class=\"frac\"><span>50</span><span>100</span></span> = <span class=\"frac\"><span>1</span><span>2</span></span>: o desconto é a metade do preço.",
    "Desconto: 90 ÷ 2 = R$ 45,00.",
    "Novo preço: 90,00 − 45,00 = R$ 45,00.",
    "<span class=\"ok\">Resposta: C) R$ 45,00</span>"
   ],
   "erros": {
    "0": "Quem marcou A tirou R$ 50,00, e não 50%.",
    "1": "Quem marcou B somou a metade do preço em vez de tirar.",
    "3": "Quem marcou D calculou 5% de desconto, e não 50%."
   }
  },
  {
   "id": "d-9n11-12",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Uma camisa de time custava <b>R$ 50,00</b> e passou a custar <b>R$ 40,00</b>. De quantos por cento foi o desconto?</p>",
   "alternativas": [
    "20%",
    "10%",
    "25%",
    "80%"
   ],
   "correta": 0,
   "resolucao": [
    "Desconto em reais: 50 − 40 = R$ 10,00.",
    "Em relação ao preço antigo: 10 ÷ 50 = 0,2 = 20%.",
    "<span class=\"ok\">Resposta: A) 20%</span>"
   ],
   "erros": {
    "1": "Usou a diferença em reais (R$ 10,00) como se fosse a porcentagem.",
    "2": "Dividiu o desconto pelo preço novo (10 ÷ 40). A base é o preço antigo.",
    "3": "Esse é o percentual que se paga, e não o desconto."
   }
  },
  {
   "id": "d-9n11-13",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Uma escola tem 400 alunos. Desses, 35% usam o ônibus escolar. Quantos alunos <b>não</b> vão de ônibus?</p>",
   "alternativas": [
    "140",
    "365",
    "260",
    "65"
   ],
   "correta": 2,
   "resolucao": [
    "Se 35% vão de ônibus, então 100% − 35% = 65% não vão.",
    "65% de 400 = 0,65 × 400 = 260 alunos.",
    "<span class=\"ok\">Resposta: C) 260</span>"
   ],
   "erros": {
    "0": "Esses são os alunos que vão de ônibus.",
    "1": "Subtraiu 400 − 35.",
    "3": "Achou o percentual (65%), mas não calculou sobre os 400 alunos."
   }
  },
  {
   "id": "d-9n11-14",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Na eleição do grêmio estudantil, a chapa vencedora teve <b>132 votos</b>. Esses votos correspondem a <b>60%</b> do total de votos.</p><p>Quantos alunos votaram?</p>",
   "alternativas": [
    "79,2",
    "192",
    "72",
    "220"
   ],
   "correta": 3,
   "resolucao": [
    "60% do total são 132 votos. Então 10% do total são 132 ÷ 6 = 22 votos.",
    "O total é 100%, ou seja, 10 vezes 10%: 10 × 22 = 220 alunos.",
    "Conferindo: 60% de 220 = 0,6 × 220 = 132.",
    "<span class=\"ok\">Resposta: D) 220</span>"
   ],
   "erros": {
    "0": "Quem marcou A calculou 60% de 132. Mas 132 já é a parte; queremos o total.",
    "1": "Quem marcou B somou 132 + 60.",
    "2": "Quem marcou C subtraiu 132 − 60."
   }
  },
  {
   "id": "d-9n11-15",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Qual é maior: <b>30% de 50</b> ou <b>50% de 30</b>?</p>",
   "alternativas": [
    "30% de 50, porque 50 é maior que 30.",
    "Os dois são iguais.",
    "50% de 30, porque 50% é mais que 30%.",
    "Não dá para comparar, porque as bases são diferentes."
   ],
   "correta": 1,
   "resolucao": [
    "30% de 50 = 0,3 × 50 = 15.",
    "50% de 30 = 0,5 × 30 = 15.",
    "Os dois dão 15. Isso sempre acontece: <span class=\"frac\"><span>a</span><span>100</span></span> × b = <span class=\"frac\"><span>b</span><span>100</span></span> × a, porque a ordem dos fatores não altera o produto.",
    "<span class=\"ok\">Resposta: B) Os dois são iguais.</span>"
   ],
   "erros": {
    "0": "Quem marcou A olhou só para o número maior, sem fazer as contas.",
    "2": "Quem marcou C olhou só para a porcentagem maior.",
    "3": "Quem marcou D não fez as contas: dá para calcular os dois valores e comparar."
   }
  },
  {
   "id": "d-9n11-16",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>O mesmo liquidificador está à venda em duas lojas:</p><ul><li>Loja A: R$ 150,00, com 20% de desconto;</li><li>Loja B: R$ 140,00, com R$ 25,00 de desconto.</li></ul><p>Em qual loja ele sai mais barato, e quanto mais barato?</p>",
   "alternativas": [
    "Loja A, R$ 5,00 mais barato",
    "Loja B, R$ 15,00 mais barato",
    "Loja B, R$ 5,00 mais barato",
    "Loja B, R$ 10,00 mais barato"
   ],
   "correta": 2,
   "resolucao": [
    "Loja A: 20% de 150 = 30. Preço: 150 − 30 = R$ 120,00.",
    "Loja B: 140 − 25 = R$ 115,00.",
    "A loja B é mais barata: 120 − 115 = R$ 5,00 a menos.",
    "<span class=\"ok\">Resposta: C) Loja B, R$ 5,00 mais barato</span>"
   ],
   "erros": {
    "0": "Quem marcou A comparou só os descontos (R$ 30,00 é mais que R$ 25,00). Mas os preços de partida são diferentes.",
    "1": "Quem marcou B tratou 20% como se fosse R$ 20,00.",
    "3": "Quem marcou D comparou só os preços de etiqueta (150 − 140)."
   }
  },
  {
   "id": "d-9n11-17",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Um mercadinho fez a promoção: <b>\"Leve 5 pacotes de biscoito e pague só 4\"</b>. Todos os pacotes têm o mesmo preço.</p><p>Essa promoção equivale a um desconto de:</p>",
   "alternativas": [
    "20%",
    "25%",
    "80%",
    "1%"
   ],
   "correta": 0,
   "resolucao": [
    "Leva 5 pacotes e paga 4: ganha 1 pacote de cada 5.",
    "O desconto é <span class=\"frac\"><span>1</span><span>5</span></span> do valor total. <span class=\"frac\"><span>1</span><span>5</span></span> = <span class=\"frac\"><span>20</span><span>100</span></span> = 20%.",
    "Exemplo: se cada pacote custa R$ 3,00, os 5 custariam R$ 15,00 e se pagam R$ 12,00. O desconto de R$ 3,00 é 20% de R$ 15,00.",
    "<span class=\"ok\">Resposta: A) 20%</span>"
   ],
   "erros": {
    "1": "Quem marcou B comparou o pacote grátis com os 4 pagos. A base são os 5 pacotes levados.",
    "2": "Quem marcou C deu o percentual que se paga.",
    "3": "Quem marcou D usou a diferença de pacotes (1) como porcentagem."
   }
  },
  {
   "id": "d-9n11-18",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Numa pesquisa com os <b>240 alunos</b> da escola, cada um escolheu seu esporte preferido. O gráfico mostra o resultado.</p><svg class=\"fig\" viewBox=\"0 0 300 280\"><path class=\"f1\" d=\"M 150 140 L 150 20 A 120 120 0 0 1 150 260 Z\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"222\" y=\"136\" font-size=\"15\" text-anchor=\"middle\" fill=\"currentColor\">Futebol</text><text x=\"222\" y=\"156\" font-size=\"17\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">50%</text><path class=\"f2\" d=\"M 150 140 L 150 260 A 120 120 0 0 1 35.9 102.9 Z\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"91.8\" y=\"178.3\" font-size=\"15\" text-anchor=\"middle\" fill=\"currentColor\">Vôlei</text><text x=\"91.8\" y=\"198.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">30%</text><path class=\"f3\" d=\"M 150 140 L 35.9 102.9 A 120 120 0 0 1 150 20 Z\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"107.7\" y=\"77.8\" font-size=\"15\" text-anchor=\"middle\" fill=\"currentColor\">Handebol</text><text x=\"107.7\" y=\"97.8\" font-size=\"17\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">20%</text></svg><p>Quantos alunos preferem vôlei?</p>",
   "alternativas": [
    "30",
    "72",
    "168",
    "80"
   ],
   "correta": 1,
   "resolucao": [
    "No gráfico, vôlei tem 30%.",
    "10% de 240 = 24. Então 30% = 3 × 24 = 72 alunos.",
    "Conferindo com as outras fatias: futebol, 50% = 120; handebol, 20% = 48. E 120 + 72 + 48 = 240.",
    "<span class=\"ok\">Resposta: B) 72</span>"
   ],
   "erros": {
    "0": "Quem marcou A leu a porcentagem como se fosse o número de alunos.",
    "2": "Quem marcou C calculou os alunos que <b>não</b> preferem vôlei.",
    "3": "Quem marcou D dividiu 240 por 3, como se as três fatias fossem iguais."
   }
  },
  {
   "id": "d-9n11-19",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Depois de um aumento, o preço da passagem de ônibus ficou igual ao preço antigo multiplicado por <b>1,08</b>.</p><p>De quantos por cento foi o aumento?</p>",
   "alternativas": [
    "108%",
    "0,08%",
    "80%",
    "8%"
   ],
   "correta": 3,
   "resolucao": [
    "1,08 = <span class=\"frac\"><span>108</span><span>100</span></span> = 108%.",
    "O preço antigo é 100% e o novo é 108%. O aumento foi de 108% − 100% = 8%.",
    "Exemplo: uma passagem de R$ 10,00 passa a custar 10 × 1,08 = R$ 10,80. Aumentou R$ 0,80, que é 8% de 10.",
    "<span class=\"ok\">Resposta: D) 8%</span>"
   ],
   "erros": {
    "0": "Quem marcou A deu o preço novo comparado com o antigo, e não o aumento.",
    "1": "Quem marcou B esqueceu que 0,08 já é 8%: não se põe o símbolo % direto no decimal.",
    "2": "Quem marcou C leu 1,08 como se fosse 1,8."
   }
  },
  {
   "id": "d-9n11-20",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Um ventilador custava <b>R$ 200,00</b>. Em janeiro, o preço aumentou 10%. Em fevereiro, o novo preço baixou 10%. Qual é o preço em fevereiro?</p>",
   "alternativas": [
    "R$ 200,00",
    "R$ 180,00",
    "R$ 220,00",
    "R$ 198,00"
   ],
   "correta": 3,
   "resolucao": [
    "Aumento: 10% de 200 = 20. Preço em janeiro: R$ 220,00.",
    "Desconto: 10% de 220 = 22. Preço em fevereiro: 220 − 22 = R$ 198,00.",
    "Por isso, aumentar 10% e depois baixar 10% não volta ao preço inicial.",
    "<span class=\"ok\">Resposta: D) R$ 198,00</span>"
   ],
   "erros": {
    "0": "Achou que +10% e −10% se anulam. Mas o desconto é sobre R$ 220,00.",
    "1": "Aplicou só o desconto.",
    "2": "Aplicou só o aumento."
   }
  },
  {
   "id": "d-9n11-21",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Uma loja deu 20% de desconto em uma TV. Depois, deu mais 25% de desconto sobre o novo preço. Os dois descontos juntos equivalem a um único desconto de:</p>",
   "alternativas": [
    "45%",
    "40%",
    "5%",
    "60%"
   ],
   "correta": 1,
   "resolucao": [
    "Teste com um preço de R$ 100,00.",
    "Depois de 20%: R$ 80,00. Depois de 25% de 80 (que é 20): R$ 60,00.",
    "Pagou 60 de cada 100: o desconto total foi de 40%, e não de 45%.",
    "<span class=\"ok\">Resposta: B) 40%</span>"
   ],
   "erros": {
    "0": "Somou 20% + 25%. O 2º desconto é sobre um preço menor.",
    "2": "Multiplicou 20% × 25% e achou que esse era o desconto.",
    "3": "Esse é o percentual que se paga, e não o desconto."
   }
  },
  {
   "id": "d-9n11-22",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Na liquidação, um tênis teve <b>20% de desconto</b> e passou a custar <b>R$ 64,00</b>.</p><p>Qual era o preço antes do desconto?</p>",
   "alternativas": [
    "R$ 76,80",
    "R$ 84,00",
    "R$ 80,00",
    "R$ 51,20"
   ],
   "correta": 2,
   "resolucao": [
    "Com 20% de desconto, paga-se 80% do preço antigo. Então 80% do preço antigo = R$ 64,00.",
    "10% do preço antigo = 64 ÷ 8 = R$ 8,00.",
    "Preço antigo (100%) = 10 × 8 = R$ 80,00.",
    "Conferindo: 20% de 80 = 16, e 80 − 16 = 64.",
    "<span class=\"ok\">Resposta: C) R$ 80,00</span>"
   ],
   "erros": {
    "0": "Quem marcou A somou 20% de 64. Mas os 20% foram calculados sobre o preço antigo, e não sobre R$ 64,00.",
    "1": "Quem marcou B somou R$ 20,00, e não 20%.",
    "3": "Quem marcou D tirou mais 20% de 64, em vez de voltar ao preço antigo."
   }
  },
  {
   "id": "d-9n11-23",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Numa escola, 60% dos alunos são meninas. Das meninas, 50% jogam futsal.</p><p>As meninas que jogam futsal são que porcentagem de <b>todos</b> os alunos da escola?</p>",
   "alternativas": [
    "30%",
    "50%",
    "110%",
    "10%"
   ],
   "correta": 0,
   "resolucao": [
    "Imagine 100 alunos. 60% de 100 = 60 meninas.",
    "Metade delas (50%) joga futsal: 60 ÷ 2 = 30 meninas.",
    "30 de 100 alunos = 30%. Em contas: 0,6 × 0,5 = 0,3 = 30%.",
    "<span class=\"ok\">Resposta: A) 30%</span>"
   ],
   "erros": {
    "1": "Quem marcou B deu a porcentagem só entre as meninas.",
    "2": "Quem marcou C somou 60% + 50%.",
    "3": "Quem marcou D subtraiu 60% − 50%."
   }
  },
  {
   "id": "d-9n11-24",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>O preço do botijão de gás subiu 10% em um mês. No mês seguinte, subiu mais 10% sobre o novo preço.</p><p>Qual foi o aumento total nos dois meses?</p>",
   "alternativas": [
    "20%",
    "21%",
    "1%",
    "121%"
   ],
   "correta": 1,
   "resolucao": [
    "Teste com um preço de R$ 100,00.",
    "1º aumento: 10% de 100 = 10. Novo preço: R$ 110,00.",
    "2º aumento: 10% de 110 = 11. Preço final: R$ 121,00.",
    "Aumentou 21 de cada 100: 21%. Em contas: 1,1 × 1,1 = 1,21.",
    "<span class=\"ok\">Resposta: B) 21%</span>"
   ],
   "erros": {
    "0": "Quem marcou A somou 10% + 10%. Mas o 2º aumento é sobre um preço maior.",
    "2": "Quem marcou C multiplicou 10% × 10%.",
    "3": "Quem marcou D deu o preço final comparado com o inicial, e não o aumento."
   }
  },
  {
   "id": "d-9n11-25",
   "descritor": "9N11",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>O preço de uma bicicleta aumentou 25%. Que desconto, sobre o <b>novo</b> preço, faz o preço voltar ao valor de antes?</p>",
   "alternativas": [
    "25%",
    "75%",
    "125%",
    "20%"
   ],
   "correta": 3,
   "resolucao": [
    "Teste com um preço de R$ 100,00. Com aumento de 25%, ele vai para R$ 125,00.",
    "Para voltar a R$ 100,00, o desconto precisa ser de R$ 25,00.",
    "Taxa do desconto sobre o novo preço: <span class=\"frac\"><span>25</span><span>125</span></span> = <span class=\"frac\"><span>1</span><span>5</span></span> = 20%.",
    "Conferindo: 20% de 125 = 25, e 125 − 25 = 100.",
    "<span class=\"ok\">Resposta: D) 20%</span>"
   ],
   "erros": {
    "0": "Quem marcou A achou que a mesma taxa desfaz o aumento. Mas o desconto é calculado sobre um preço maior.",
    "1": "Quem marcou B fez 100% − 25%.",
    "2": "Quem marcou C deu o novo preço comparado com o antigo."
   }
  }
 ]
});
(window.LISTAS = window.LISTAS || []).push({
 "id": "d-9a1",
 "titulo": "Grandezas proporcionais",
 "anos": [
  7,
  8,
  9
 ],
 "eixo": "Álgebra",
 "descritores": [
  "9A1"
 ],
 "lab": {
  "pagina": "algebra.html",
  "aba": "Proporcionalidade"
 },
 "objetivo": "Reconhecer grandezas diretamente proporcionais, inversamente proporcionais ou não proporcionais e resolver problemas com regra de três, escalas e divisão em partes proporcionais.",
 "questoes": [
  {
   "id": "d-9a1-01",
   "descritor": "9A1",
   "tipo": "exemplo",
   "nivel": 1,
   "enunciado": "<p>Num fim de tarde, um poste de 4 m de altura faz uma sombra de 6 m. No mesmo instante, uma criança de 1,2 m de altura também faz sombra no chão.</p><p>Qual é o comprimento da sombra da criança?</p>",
   "alternativas": [
    "0,8 m",
    "1,8 m",
    "2,4 m",
    "3,2 m"
   ],
   "correta": 1,
   "resolucao": [
    "No mesmo instante, altura e sombra são <b>diretamente proporcionais</b>: se a altura dobra, a sombra também dobra.",
    "Regra de três: 4 m de altura estão para 6 m de sombra assim como 1,2 m está para s.",
    "<span class=\"frac\"><span>4</span><span>6</span></span> = <span class=\"frac\"><span>1,2</span><span>s</span></span>, então 4 · s = 6 · 1,2 = 7,2 e s = 7,2 ÷ 4 = 1,8 m.",
    "Outro jeito: a sombra é 6 ÷ 4 = 1,5 vez a altura. 1,5 · 1,2 = 1,8 m.",
    "<span class=\"ok\">Resposta: B) 1,8 m</span>"
   ],
   "erros": {
    "0": "Quem marcou A montou a regra de três invertida: 1,2 · 4 ÷ 6 = 0,8.",
    "2": "Quem marcou C dobrou a altura da criança.",
    "3": "Quem marcou D achou que a sombra é sempre 2 m maior que a altura: 1,2 + 2 = 3,2. Isso não é proporção."
   }
  },
  {
   "id": "d-9a1-02",
   "descritor": "9A1",
   "tipo": "exemplo",
   "nivel": 2,
   "enunciado": "<p>Três torneiras iguais, abertas juntas, enchem a caixa d'água da escola em 8 horas.</p><p>Em quanto tempo <b>quatro</b> torneiras iguais a essas encheriam a mesma caixa?</p>",
   "alternativas": [
    "6 h",
    "7 h",
    "10 h 40 min",
    "24 h"
   ],
   "correta": 0,
   "resolucao": [
    "Mais torneiras, menos tempo: as grandezas são <b>inversamente proporcionais</b>.",
    "Na proporção inversa, o produto fica constante: torneiras × horas = 3 · 8 = 24.",
    "Com 4 torneiras: 4 · t = 24, então t = 6 h.",
    "Cuidado: a regra de três direta daria 8 · 4 ÷ 3 = 10 h 40 min, ou seja, mais tempo com mais torneiras. Não faz sentido!",
    "<span class=\"ok\">Resposta: A) 6 h</span>"
   ],
   "erros": {
    "1": "Quem marcou B tirou 1 hora porque entrou 1 torneira. Isso não é proporção.",
    "2": "Quem marcou C usou a regra de três direta: 8 · 4 ÷ 3 = 10 h 40 min.",
    "3": "Quem marcou D calculou o tempo de uma torneira sozinha: 3 · 8 = 24 h."
   }
  },
  {
   "id": "d-9a1-03",
   "descritor": "9A1",
   "tipo": "exemplo",
   "nivel": 2,
   "enunciado": "<p>Joana e Caio compraram juntos um bilhete de rifa. Joana pagou <b>R$ 15,00</b> e Caio pagou <b>R$ 10,00</b>. O bilhete foi sorteado, e o prêmio de <b>R$ 200,00</b> será dividido em partes proporcionais ao que cada um pagou.</p><p>Quanto Joana vai receber?</p>",
   "alternativas": [
    "R$ 100,00",
    "R$ 80,00",
    "R$ 40,00",
    "R$ 120,00"
   ],
   "correta": 3,
   "resolucao": [
    "Joana pagou 15 e Caio pagou 10. A razão 15 para 10, simplificada, é 3 para 2.",
    "Então o prêmio é dividido em 3 + 2 = 5 partes iguais: 200 ÷ 5 = R$ 40,00 cada parte.",
    "Joana fica com 3 partes: 3 × 40 = R$ 120,00. Caio fica com 2 partes: 2 × 40 = R$ 80,00.",
    "Conferindo: 120 + 80 = 200, e <span class=\"frac\"><span>120</span><span>80</span></span> = <span class=\"frac\"><span>15</span><span>10</span></span> (a mesma razão do que cada um pagou).",
    "<span class=\"ok\">Resposta: D) R$ 120,00</span>"
   ],
   "erros": {
    "0": "Quem marcou A dividiu o prêmio ao meio, sem levar em conta quanto cada um pagou.",
    "1": "Quem marcou B calculou a parte de Caio.",
    "2": "Quem marcou C parou no valor de uma parte (R$ 200,00 ÷ 5)."
   }
  },
  {
   "id": "d-9a1-04",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Uma receita de cuscuz usa 2 xícaras de flocão de milho para servir 5 pessoas.</p><p>Quantas xícaras são necessárias para servir 15 pessoas?</p>",
   "alternativas": [
    "6",
    "7,5",
    "12",
    "30"
   ],
   "correta": 0,
   "resolucao": [
    "15 pessoas é o triplo de 5 pessoas.",
    "Pessoas e xícaras são diretamente proporcionais: o triplo de pessoas pede o triplo de flocão. 3 · 2 = 6 xícaras.",
    "<span class=\"ok\">Resposta: A) 6</span>"
   ],
   "erros": {
    "1": "Quem marcou B dividiu 15 por 2.",
    "2": "Quem marcou C somou 10 xícaras porque são 10 pessoas a mais.",
    "3": "Quem marcou D multiplicou 15 por 2."
   }
  },
  {
   "id": "d-9a1-05",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Uma moto percorre 120 km com 3 litros de gasolina. Com o mesmo consumo, quantos litros ela gasta para percorrer 200 km?</p>",
   "alternativas": [
    "1,8 L",
    "5 L",
    "6 L",
    "40 L"
   ],
   "correta": 1,
   "resolucao": [
    "Consumo da moto: 120 ÷ 3 = 40 km por litro.",
    "Para 200 km: 200 ÷ 40 = 5 litros. Mais quilômetros, mais litros: proporção direta.",
    "<span class=\"ok\">Resposta: B) 5 L</span>"
   ],
   "erros": {
    "0": "Quem marcou A montou a regra de três invertida: 3 · 120 ÷ 200 = 1,8.",
    "2": "Quem marcou C achou que 200 km é o dobro de 120 km.",
    "3": "Quem marcou D deu quantos quilômetros a moto faz com 1 litro."
   }
  },
  {
   "id": "d-9a1-06",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>No mapa do município, cada <b>1 cm</b> representa <b>2 km</b> na realidade. No mapa, a distância da sede até um distrito é de <b>7 cm</b>.</p><p>Qual é a distância real?</p>",
   "alternativas": [
    "9 km",
    "3,5 km",
    "14 km",
    "7 km"
   ],
   "correta": 2,
   "resolucao": [
    "Cada 1 cm do mapa vale 2 km de verdade. A medida no mapa e a distância real são diretamente proporcionais.",
    "7 cm valem 7 × 2 = 14 km.",
    "<span class=\"ok\">Resposta: C) 14 km</span>"
   ],
   "erros": {
    "0": "Quem marcou A somou 7 + 2. Na escala, multiplicamos.",
    "1": "Quem marcou B dividiu 7 por 2.",
    "3": "Quem marcou D usou a medida do mapa como se fosse a real."
   }
  },
  {
   "id": "d-9a1-07",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Na papelaria, todos os cadernos têm o mesmo preço. Observe a tabela.</p><table><tr><th>Cadernos</th><td>2</td><td>5</td><td>?</td></tr><tr><th>Preço (R$)</th><td>14,00</td><td>35,00</td><td>63,00</td></tr></table><p>Qual número substitui o \"?\"</p>",
   "alternativas": [
    "7",
    "8",
    "28",
    "9"
   ],
   "correta": 3,
   "resolucao": [
    "Preço de 1 caderno: 14 ÷ 2 = R$ 7,00 (e também 35 ÷ 5 = 7).",
    "Com R$ 63,00 compram-se 63 ÷ 7 = 9 cadernos.",
    "<span class=\"ok\">Resposta: D) 9</span>"
   ],
   "erros": {
    "0": "Quem marcou A deu o preço de 1 caderno (R$ 7,00), e não a quantidade.",
    "1": "Quem marcou B continuou o padrão \"de 3 em 3\" da primeira linha (2, 5, 8), sem olhar os preços.",
    "2": "Quem marcou C calculou 63 − 35 = 28 e usou a diferença de preços como quantidade."
   }
  },
  {
   "id": "d-9a1-08",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Hoje, Lucas tem 10 anos e o pai dele tem 40 anos.</p><p>Quando Lucas tiver 20 anos, quantos anos o pai terá?</p>",
   "alternativas": [
    "50 anos",
    "80 anos",
    "60 anos",
    "40 anos"
   ],
   "correta": 0,
   "resolucao": [
    "Lucas vai de 10 para 20 anos: passarão 20 − 10 = 10 anos.",
    "O pai também fica 10 anos mais velho: 40 + 10 = 50 anos.",
    "Atenção: as idades <b>não</b> são proporcionais. O que fica sempre igual é a diferença entre elas (30 anos).",
    "<span class=\"ok\">Resposta: A) 50 anos</span>"
   ],
   "erros": {
    "1": "Quem marcou B achou que as idades são proporcionais: a idade de Lucas dobra, mas a do pai não dobra.",
    "2": "Quem marcou C somou 20 anos à idade do pai, mas passarão só 10 anos.",
    "3": "Quem marcou D esqueceu que o pai também fica mais velho."
   }
  },
  {
   "id": "d-9a1-09",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Em qual das listas de pares (x; y) as grandezas x e y são <b>diretamente proporcionais</b>?</p>",
   "alternativas": [
    "(1; 3), (2; 5), (4; 9)",
    "(1; 12), (2; 6), (4; 3)",
    "(1; 3), (2; 6), (4; 12)",
    "(1; 3), (2; 4), (4; 6)"
   ],
   "correta": 2,
   "resolucao": [
    "Grandezas diretamente proporcionais têm a razão y ÷ x sempre igual: se x dobra, y dobra.",
    "Em (1; 3), (2; 6), (4; 12): 3 ÷ 1 = 6 ÷ 2 = 12 ÷ 4 = 3. A razão é sempre 3.",
    "Nas outras listas, a razão muda.",
    "<span class=\"ok\">Resposta: C) (1; 3), (2; 6), (4; 12)</span>"
   ],
   "erros": {
    "0": "Quem marcou A viu que y aumenta junto com x, mas a razão muda: 3 ÷ 1 = 3 e 5 ÷ 2 = 2,5.",
    "1": "Quem marcou B escolheu grandezas inversamente proporcionais: nelas, o produto é que fica constante.",
    "3": "Quem marcou D viu que y aumenta junto com x, mas y não dobra quando x dobra."
   }
  },
  {
   "id": "d-9a1-10",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>O ônibus escolar faz o trajeto do sítio até a escola em 40 minutos, a 30 km/h.</p><p>Se fizesse o mesmo trajeto com o <b>dobro</b> da velocidade, quanto tempo levaria?</p>",
   "alternativas": [
    "80 minutos",
    "40 minutos",
    "60 minutos",
    "20 minutos"
   ],
   "correta": 3,
   "resolucao": [
    "No mesmo trajeto, quanto maior a velocidade, menor o tempo: velocidade e tempo são inversamente proporcionais.",
    "Se a velocidade dobra, o tempo cai pela metade: 40 ÷ 2 = 20 minutos.",
    "Conferindo: a 30 km/h, em 40 minutos o ônibus anda 20 km. A 60 km/h, ele anda os mesmos 20 km em 20 minutos.",
    "<span class=\"ok\">Resposta: D) 20 minutos</span>"
   ],
   "erros": {
    "0": "Quem marcou A achou que mais velocidade dá mais tempo. No mesmo trajeto, velocidade e tempo são inversamente proporcionais.",
    "1": "Quem marcou B achou que o tempo não muda.",
    "2": "Quem marcou C confundiu a nova velocidade (60 km/h) com o tempo."
   }
  },
  {
   "id": "d-9a1-11",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Na padaria, o quilo do pão custa <b>R$ 14,00</b>. O preço P, em reais, é diretamente proporcional à massa m de pão, em quilos.</p><p>Qual fórmula dá o preço P?</p>",
   "alternativas": [
    "P = 14m",
    "P = m + 14",
    "P = <span class=\"frac\"><span>14</span><span>m</span></span>",
    "P = <span class=\"frac\"><span>m</span><span>14</span></span>"
   ],
   "correta": 0,
   "resolucao": [
    "1 kg custa 14 reais; 2 kg custam 2 × 14; m quilos custam m × 14.",
    "Então P = 14m. A razão P ÷ m é sempre 14: essa é a constante de proporcionalidade.",
    "Exemplo: meio quilo custa 14 × 0,5 = R$ 7,00.",
    "<span class=\"ok\">Resposta: A) P = 14m</span>"
   ],
   "erros": {
    "1": "Quem marcou B somou 14 em vez de multiplicar.",
    "2": "Quem marcou C escolheu uma fórmula de grandezas inversamente proporcionais: com mais pão, o preço diminuiria.",
    "3": "Quem marcou D dividiu a massa pelo preço do quilo."
   }
  },
  {
   "id": "d-9a1-12",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Seis pedreiros constroem um muro em 12 dias. Trabalhando no mesmo ritmo, em quantos dias quatro pedreiros construiriam o mesmo muro?</p>",
   "alternativas": [
    "8 dias",
    "14 dias",
    "18 dias",
    "24 dias"
   ],
   "correta": 2,
   "resolucao": [
    "Menos pedreiros, mais dias: as grandezas são inversamente proporcionais.",
    "O produto fica constante: 6 · 12 = 72.",
    "4 · d = 72, então d = 18 dias.",
    "<span class=\"ok\">Resposta: C) 18 dias</span>"
   ],
   "erros": {
    "0": "Quem marcou A usou a regra de três direta: 12 · 4 ÷ 6 = 8.",
    "1": "Quem marcou B somou 2 dias porque saíram 2 pedreiros.",
    "3": "Quem marcou D dobrou os dias, mas o número de pedreiros não caiu pela metade."
   }
  },
  {
   "id": "d-9a1-13",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Em qual situação as grandezas são <b>inversamente proporcionais</b>?</p>",
   "alternativas": [
    "Quantidade de pães comprados e preço pago",
    "Lado de um quadrado e seu perímetro",
    "Idade de uma pessoa e sua altura",
    "Velocidade do ônibus e tempo de viagem, no mesmo percurso"
   ],
   "correta": 3,
   "resolucao": [
    "Inversamente proporcionais: quando uma dobra, a outra cai pela metade. O produto das duas fica constante.",
    "Velocidade e tempo, no mesmo percurso: a 40 km/h a viagem leva 1 h; a 80 km/h, leva meia hora.",
    "Pães e preço, lado e perímetro: diretamente proporcionais. Idade e altura: não são proporcionais (quando a idade dobra, a altura não dobra).",
    "<span class=\"ok\">Resposta: D) Velocidade do ônibus e tempo de viagem</span>"
   ],
   "erros": {
    "0": "Quem marcou A escolheu grandezas diretamente proporcionais.",
    "1": "Quem marcou B escolheu grandezas diretamente proporcionais: o perímetro é 4 vezes o lado.",
    "2": "Quem marcou C escolheu grandezas que não são proporcionais."
   }
  },
  {
   "id": "d-9a1-14",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>O gráfico mostra o preço, em reais (eixo y), de pacotes de pipoca (eixo x: quantidade de pacotes). Os pontos marcados estão sobre a reta.</p><svg class=\"fig\" viewBox=\"0 0 240 330\"><line x1=\"30\" y1=\"300\" x2=\"30\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"60\" y1=\"300\" x2=\"60\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"90\" y1=\"300\" x2=\"90\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"120\" y1=\"300\" x2=\"120\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"150\" y1=\"300\" x2=\"150\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"180\" y1=\"300\" x2=\"180\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"210\" y1=\"300\" x2=\"210\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"300\" x2=\"210\" y2=\"300\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"270\" x2=\"210\" y2=\"270\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"240\" x2=\"210\" y2=\"240\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"210\" x2=\"210\" y2=\"210\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"180\" x2=\"210\" y2=\"180\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"150\" x2=\"210\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"120\" x2=\"210\" y2=\"120\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"90\" x2=\"210\" y2=\"90\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"60\" x2=\"210\" y2=\"60\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"30\" x2=\"210\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"300\" x2=\"210\" y2=\"300\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"30\" y1=\"300\" x2=\"30\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"224\" y=\"305\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">x</text><text x=\"30\" y=\"20\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">y</text><text x=\"30\" y=\"320\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"60\" y=\"320\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"90\" y=\"320\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"120\" y=\"320\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"150\" y=\"320\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"180\" y=\"320\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">5</text><text x=\"210\" y=\"320\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">6</text><text x=\"22\" y=\"305\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"22\" y=\"275\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"22\" y=\"245\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"22\" y=\"215\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"22\" y=\"185\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">4</text><text x=\"22\" y=\"155\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">5</text><text x=\"22\" y=\"125\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">6</text><text x=\"22\" y=\"95\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">7</text><text x=\"22\" y=\"65\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">8</text><text x=\"22\" y=\"35\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">9</text><line x1=\"30\" y1=\"300\" x2=\"210\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"3\"/><circle class=\"f2\" cx=\"90\" cy=\"210\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle class=\"f2\" cx=\"150\" cy=\"120\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg><p>Mantendo a mesma proporção, quanto custam <b>10 pacotes</b>?</p>",
   "alternativas": [
    "R$ 12,00",
    "R$ 15,00",
    "R$ 9,00",
    "R$ 30,00"
   ],
   "correta": 1,
   "resolucao": [
    "A reta passa pela origem: sem nenhum pacote, o preço é R$ 0,00. Isso indica proporção direta.",
    "Pelo ponto (2; 3), 2 pacotes custam R$ 3,00. Então 1 pacote custa 3 ÷ 2 = R$ 1,50. Pelo ponto (4; 6), 6 ÷ 4 = 1,50 também.",
    "10 pacotes custam 10 × 1,50 = R$ 15,00.",
    "<span class=\"ok\">Resposta: B) R$ 15,00</span>"
   ],
   "erros": {
    "0": "Quem marcou A viu que de 4 para 10 pacotes são 6 a mais e somou R$ 6,00 ao preço de 4 pacotes. Na proporção, multiplicamos.",
    "2": "Quem marcou C usou o maior valor do eixo y.",
    "3": "Quem marcou D multiplicou 10 pelo preço de 2 pacotes (R$ 3,00), e não pelo preço de 1 pacote."
   }
  },
  {
   "id": "d-9a1-15",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>A planta de uma casa foi desenhada na escala <b>1 : 100</b>: cada medida no desenho é 100 vezes menor que a medida real. Na planta, a largura da sala mede <b>3,5 cm</b>.</p><p>Qual é a largura real da sala?</p>",
   "alternativas": [
    "35 m",
    "350 m",
    "3,5 m",
    "0,35 m"
   ],
   "correta": 2,
   "resolucao": [
    "Escala 1 : 100: cada 1 cm do desenho vale 100 cm na realidade.",
    "Largura real: 3,5 × 100 = 350 cm.",
    "Como 1 m = 100 cm, 350 cm = 3,5 m.",
    "<span class=\"ok\">Resposta: C) 3,5 m</span>"
   ],
   "erros": {
    "0": "Quem marcou A errou a conversão: 350 cm são 3,5 m, e não 35 m.",
    "1": "Quem marcou B esqueceu de converter: são 350 centímetros, e não 350 metros.",
    "3": "Quem marcou D multiplicou por 10, e não por 100: 3,5 × 10 = 35 cm = 0,35 m."
   }
  },
  {
   "id": "d-9a1-16",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>No mercantil, o arroz é vendido em dois tipos de pacote:</p><ul><li>pacote de 1 kg por R$ 6,00;</li><li>pacote de 5 kg por R$ 27,50.</li></ul><p>Qual pacote tem o menor preço por quilo?</p>",
   "alternativas": [
    "O de 5 kg: R$ 5,50 o quilo.",
    "O de 1 kg, porque custa menos.",
    "O de 5 kg: R$ 22,50 o quilo.",
    "Os dois têm o mesmo preço por quilo."
   ],
   "correta": 0,
   "resolucao": [
    "Para comparar, calculamos o preço de 1 kg em cada pacote.",
    "Pacote de 1 kg: R$ 6,00 o quilo.",
    "Pacote de 5 kg: 27,50 ÷ 5 = R$ 5,50 o quilo.",
    "O pacote de 5 kg sai R$ 0,50 mais barato por quilo.",
    "<span class=\"ok\">Resposta: A) O de 5 kg: R$ 5,50 o quilo.</span>"
   ],
   "erros": {
    "1": "Quem marcou B comparou o preço do pacote, e não o preço do quilo.",
    "2": "Quem marcou C subtraiu 27,50 − 5 em vez de dividir.",
    "3": "Quem marcou D não calculou o preço do quilo no pacote de 5 kg."
   }
  },
  {
   "id": "d-9a1-17",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>A ração guardada no sítio de dona Rita dá para alimentar 24 galinhas durante 15 dias. Ela comprou mais 12 galinhas.</p><p>Com o mesmo consumo por galinha, a ração vai durar quantos dias?</p>",
   "alternativas": [
    "22,5 dias",
    "3 dias",
    "7,5 dias",
    "10 dias"
   ],
   "correta": 3,
   "resolucao": [
    "Agora são 24 + 12 = 36 galinhas.",
    "Mais galinhas, menos dias: as grandezas são inversamente proporcionais. O produto galinhas × dias fica constante.",
    "24 × 15 = 360. Então 36 × d = 360, e d = 10 dias.",
    "<span class=\"ok\">Resposta: D) 10 dias</span>"
   ],
   "erros": {
    "0": "Quem marcou A usou a regra de três direta. Com mais galinhas, a ração acaba mais depressa.",
    "1": "Quem marcou B fez 15 − 12, misturando galinhas com dias.",
    "2": "Quem marcou C achou que o número de galinhas dobrou. Ele aumentou pela metade (de 24 para 36)."
   }
  },
  {
   "id": "d-9a1-18",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Uma vela de 30 cm foi acesa. Depois de 2 horas, ela estava com 26 cm. A vela queima sempre no mesmo ritmo.</p><p>Qual será a altura da vela depois de 6 horas acesa?</p>",
   "alternativas": [
    "78 cm",
    "18 cm",
    "12 cm",
    "14 cm"
   ],
   "correta": 1,
   "resolucao": [
    "Em 2 horas a vela queimou 30 − 26 = 4 cm, ou seja, 2 cm por hora.",
    "O que é proporcional ao tempo é o quanto a vela <b>queima</b>: em 6 horas, 6 × 2 = 12 cm.",
    "A altura que sobra é 30 − 12 = 18 cm. A altura não é proporcional ao tempo.",
    "<span class=\"ok\">Resposta: B) 18 cm</span>"
   ],
   "erros": {
    "0": "Quem marcou A triplicou a altura de 26 cm. A altura diminui com o tempo: ela não é proporcional ao tempo.",
    "2": "Quem marcou C calculou quanto a vela queima em 6 horas, e não a altura que sobra.",
    "3": "Quem marcou D tirou 12 cm de 26 cm, mas as 2 primeiras horas já tinham passado."
   }
  },
  {
   "id": "d-9a1-19",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Um refresco é feito com 1 parte de suco concentrado para cada 4 partes de água.</p><p>Para fazer <b>10 litros</b> de refresco, quantos litros de suco concentrado são necessários?</p>",
   "alternativas": [
    "2,5 L",
    "8 L",
    "40 L",
    "2 L"
   ],
   "correta": 3,
   "resolucao": [
    "Cada mistura tem 1 + 4 = 5 partes, e 1 delas é de suco.",
    "10 litros ÷ 5 partes = 2 litros por parte.",
    "Suco: 1 parte = 2 L. Água: 4 partes = 8 L. Conferindo: 2 + 8 = 10 L.",
    "<span class=\"ok\">Resposta: D) 2 L</span>"
   ],
   "erros": {
    "0": "Quem marcou A dividiu 10 por 4, esquecendo que o suco também é uma das partes.",
    "1": "Quem marcou B calculou a quantidade de água.",
    "2": "Quem marcou C multiplicou 10 por 4."
   }
  },
  {
   "id": "d-9a1-20",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>A tabela mostra a velocidade de um carro e o tempo gasto para fazer sempre o mesmo percurso.</p><table><tr><th>Velocidade (km/h)</th><td>40</td><td>60</td><td>80</td><td>?</td></tr><tr><th>Tempo (h)</th><td>3</td><td>2</td><td>1,5</td><td>1</td></tr></table><p>Qual é a velocidade que falta?</p>",
   "alternativas": [
    "100 km/h",
    "120 km/h",
    "140 km/h",
    "160 km/h"
   ],
   "correta": 1,
   "resolucao": [
    "Produto velocidade × tempo: 40 · 3 = 120; 60 · 2 = 120; 80 · 1,5 = 120. O produto é constante: as grandezas são inversamente proporcionais.",
    "Com 1 h: v · 1 = 120, então v = 120 km/h.",
    "<span class=\"ok\">Resposta: B) 120 km/h</span>"
   ],
   "erros": {
    "0": "Quem marcou A seguiu o padrão \"de 20 em 20\", mas não conferiu a proporção.",
    "3": "Quem marcou D dobrou a velocidade, mas o tempo não caiu pela metade (de 1,5 h para 1 h)."
   }
  },
  {
   "id": "d-9a1-21",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Na feira, seu Raimundo vende queijo assim:</p><table><tr><th>Queijo (kg)</th><td>1</td><td>2</td><td>3</td></tr><tr><th>Preço (R$)</th><td>30,00</td><td>55,00</td><td>80,00</td></tr></table><p>O preço e a quantidade de queijo são grandezas:</p>",
   "alternativas": [
    "diretamente proporcionais, porque as duas aumentam",
    "inversamente proporcionais, porque o preço do quilo diminui",
    "não proporcionais, porque o preço do quilo muda",
    "diretamente proporcionais, a R$ 30,00 o quilo"
   ],
   "correta": 2,
   "resolucao": [
    "Se fossem diretamente proporcionais, a razão preço ÷ quantidade seria sempre a mesma.",
    "30 ÷ 1 = 30; 55 ÷ 2 = 27,50; 80 ÷ 3 ≈ 26,67. A razão muda.",
    "Também não são inversamente proporcionais: o produto muda (30 · 1 = 30, 55 · 2 = 110) e as duas grandezas aumentam juntas.",
    "\"As duas aumentam\" não basta para haver proporção.",
    "<span class=\"ok\">Resposta: C) não proporcionais</span>"
   ],
   "erros": {
    "0": "Quem marcou A achou que basta as duas aumentarem. Se fosse proporção direta, 2 kg custariam R$ 60,00.",
    "1": "Quem marcou B se enganou: na proporção inversa, quando uma grandeza aumenta, a outra diminui.",
    "3": "Quem marcou D olhou só o primeiro quilo."
   }
  },
  {
   "id": "d-9a1-22",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Numa olaria, 4 máquinas iguais produzem 600 tijolos em 5 horas.</p><p>Quantos tijolos 6 dessas máquinas produzem em 8 horas?</p>",
   "alternativas": [
    "960",
    "1.440",
    "900",
    "1.260"
   ],
   "correta": 1,
   "resolucao": [
    "Tijolos e máquinas são diretamente proporcionais; tijolos e horas também.",
    "Produção de 1 máquina em 1 hora: 600 ÷ 4 ÷ 5 = 30 tijolos.",
    "6 máquinas em 8 horas: 30 × 6 × 8 = 1.440 tijolos.",
    "<span class=\"ok\">Resposta: B) 1.440</span>"
   ],
   "erros": {
    "0": "Quem marcou A levou em conta só o aumento das horas (600 × 8 ÷ 5).",
    "2": "Quem marcou C levou em conta só o aumento das máquinas (600 × 6 ÷ 4).",
    "3": "Quem marcou D somou os aumentos (50% a mais de máquinas e 60% a mais de horas dão 110%). Os aumentos se multiplicam."
   }
  },
  {
   "id": "d-9a1-23",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Para adubar uma horta quadrada de 4 m de lado, seu José usa 32 kg de adubo. A quantidade de adubo é proporcional à <b>área</b> da horta.</p><p>Quanto adubo ele vai usar numa horta quadrada de 8 m de lado?</p>",
   "alternativas": [
    "128 kg",
    "64 kg",
    "36 kg",
    "256 kg"
   ],
   "correta": 0,
   "resolucao": [
    "Área da horta de 4 m de lado: 4 × 4 = 16 m². São 32 ÷ 16 = 2 kg de adubo por m².",
    "Área da horta de 8 m de lado: 8 × 8 = 64 m².",
    "Adubo: 64 × 2 = 128 kg. O lado dobrou, mas a área (e o adubo) ficou 4 vezes maior.",
    "<span class=\"ok\">Resposta: A) 128 kg</span>"
   ],
   "erros": {
    "1": "Quem marcou B dobrou o adubo porque o lado dobrou. Mas, quando o lado dobra, a área fica 4 vezes maior.",
    "2": "Quem marcou C somou 4 kg porque o lado aumentou 4 m.",
    "3": "Quem marcou D multiplicou 32 por 8."
   }
  },
  {
   "id": "d-9a1-24",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Uma obra seria feita por 12 operários em 15 dias. O dono quer terminar a obra em 10 dias, com operários trabalhando no mesmo ritmo.</p><p>Quantos operários <b>a mais</b> ele precisa contratar?</p>",
   "alternativas": [
    "18",
    "8",
    "6",
    "5"
   ],
   "correta": 2,
   "resolucao": [
    "Menos dias, mais operários: as grandezas são inversamente proporcionais.",
    "O produto fica constante: 12 × 15 = 180. Com 10 dias: 180 ÷ 10 = 18 operários.",
    "A mais: 18 − 12 = 6 operários.",
    "<span class=\"ok\">Resposta: C) 6</span>"
   ],
   "erros": {
    "0": "Quem marcou A deu o total de operários, e não quantos a mais.",
    "1": "Quem marcou B usou a regra de três direta: com menos dias, são necessários mais operários, e não menos.",
    "3": "Quem marcou D usou a diferença de dias (15 − 10)."
   }
  },
  {
   "id": "d-9a1-25",
   "descritor": "9A1",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Num mapa, a distância entre duas cidades é de 6 cm. Na realidade, essa distância é de 12 km.</p><p>Qual é a escala do mapa?</p>",
   "alternativas": [
    "1 : 2",
    "1 : 2.000",
    "1 : 20.000",
    "1 : 200.000"
   ],
   "correta": 3,
   "resolucao": [
    "Na escala, as duas medidas precisam estar na mesma unidade. 1 km = 1.000 m = 100.000 cm.",
    "12 km = 12 × 100.000 = 1.200.000 cm.",
    "Cada 1 cm do mapa vale 1.200.000 ÷ 6 = 200.000 cm na realidade. A escala é 1 : 200.000.",
    "<span class=\"ok\">Resposta: D) 1 : 200.000</span>"
   ],
   "erros": {
    "0": "Quem marcou A dividiu 12 por 6 sem converter os quilômetros em centímetros.",
    "1": "Quem marcou B converteu 12 km em metros (12.000 m), e não em centímetros.",
    "2": "Quem marcou C errou a conversão: 12 km são 1.200.000 cm, e não 120.000 cm."
   }
  }
 ]
});
(window.LISTAS = window.LISTAS || []).push({
 "id": "d-9a2",
 "titulo": "Equações e inequações que representam problemas",
 "anos": [
  7,
  8,
  9
 ],
 "eixo": "Álgebra",
 "descritores": [
  "9A2"
 ],
 "lab": {
  "pagina": "numeros.html",
  "aba": "Balança de Operações"
 },
 "objetivo": "Identificar a equação ou a inequação do 1º grau que expressa uma situação-problema, traduzindo frases, figuras e tabelas para a linguagem algébrica.",
 "questoes": [
  {
   "id": "d-9a2-01",
   "descritor": "9A2",
   "tipo": "exemplo",
   "nivel": 1,
   "enunciado": "<p>A balança está em equilíbrio. As caixas têm a mesma massa <b>x</b>, em quilogramas.</p><svg class=\"fig\" viewBox=\"0 90 460 135\"><polygon points=\"230,150 205,215 255,215\" class=\"f4\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"150\" y1=\"215\" x2=\"310\" y2=\"215\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"115\" y1=\"150\" x2=\"345\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"4\"/><line x1=\"115\" y1=\"140\" x2=\"115\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"3\"/><polyline points=\"20,128 30,140 200,140 210,128\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><rect class=\"f1\" x=\"49\" y=\"104\" width=\"34\" height=\"34\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"66\" y=\"128\" font-size=\"20\" text-anchor=\"middle\" fill=\"currentColor\">x</text><rect class=\"f1\" x=\"89\" y=\"104\" width=\"34\" height=\"34\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"106\" y=\"128\" font-size=\"20\" text-anchor=\"middle\" fill=\"currentColor\">x</text><rect class=\"f2\" x=\"129\" y=\"108\" width=\"52\" height=\"30\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"155\" y=\"129\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">3 kg</text><line x1=\"345\" y1=\"140\" x2=\"345\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"3\"/><polyline points=\"250,128 260,140 430,140 440,128\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><rect class=\"f2\" x=\"319\" y=\"108\" width=\"52\" height=\"30\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"345\" y=\"129\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">11 kg</text></svg><p>Qual equação representa a situação?</p>",
   "alternativas": [
    "2x + 3 = 11",
    "x + 3 = 11",
    "3x + 2 = 11",
    "2x = 3 + 11"
   ],
   "correta": 0,
   "resolucao": [
    "No prato da esquerda há <b>duas caixas</b> (x + x = 2x) e um peso de 3 kg. A massa desse prato é <b>2x + 3</b>.",
    "No prato da direita há um peso de 11 kg.",
    "Balança em equilíbrio quer dizer massas iguais nos dois pratos: <b>2x + 3 = 11</b>.",
    "Para conferir, resolvemos: tirando 3 kg dos dois pratos, fica 2x = 8. Dividindo os dois lados por 2, x = 4. De fato, 4 + 4 + 3 = 11.",
    "<span class=\"ok\">Resposta: A) 2x + 3 = 11</span>"
   ],
   "erros": {
    "1": "Quem marcou B contou só uma caixa.",
    "2": "Quem marcou C trocou a quantidade de caixas (2) pelo peso (3 kg).",
    "3": "Quem marcou D passou o 3 para o outro lado somando, em vez de tirar dos dois pratos."
   }
  },
  {
   "id": "d-9a2-02",
   "descritor": "9A2",
   "tipo": "exemplo",
   "nivel": 1,
   "enunciado": "<p>Um mototáxi cobra R$ 4,00 fixos (a bandeirada) mais R$ 1,50 por quilômetro rodado.</p><p>Qual lei dá o preço P, em reais, de uma corrida de x km?</p>",
   "alternativas": [
    "P = 1,5x + 4",
    "P = 4x + 1,5",
    "P = 5,5x",
    "P = 1,5x − 4"
   ],
   "correta": 0,
   "resolucao": [
    "A parte que depende dos quilômetros: R$ 1,50 por km dá 1,5x. Esse é o <b>a</b>, a taxa de variação.",
    "A parte fixa, paga em qualquer corrida: 4. Esse é o <b>b</b>.",
    "Lei: P = 1,5x + 4.",
    "Exemplo: 8 km custam 1,5 · 8 + 4 = 12 + 4 = R$ 16,00.",
    "<span class=\"ok\">Resposta: A) P = 1,5x + 4</span>"
   ],
   "erros": {
    "1": "Quem marcou B trocou o valor fixo com o valor por km.",
    "2": "Quem marcou C cobrou a bandeirada a cada quilômetro.",
    "3": "Quem marcou D subtraiu a bandeirada, mas ela é somada."
   }
  },
  {
   "id": "d-9a2-03",
   "descritor": "9A2",
   "tipo": "exemplo",
   "nivel": 2,
   "enunciado": "<p>Lia quer ir à excursão da escola e precisa ter <b>mais de R$ 50,00</b>. Ela já tem R$ 14,00 e vai guardar R$ 6,00 por semana.</p><p>Qual inequação mostra o número x de semanas que ela precisa guardar dinheiro?</p>",
   "alternativas": [
    "14 + 6x = 50",
    "14 + 6x &lt; 50",
    "6 + 14x &gt; 50",
    "14 + 6x &gt; 50"
   ],
   "correta": 3,
   "resolucao": [
    "Depois de x semanas, Lia terá o que já tem mais o que guardou: 14 + 6x.",
    "\"Mais de R$ 50,00\" quer dizer maior que 50: sinal &gt;. Lembre: &lt; é menor que, ≥ é maior ou igual a, ≤ é menor ou igual a.",
    "A inequação é 14 + 6x &gt; 50.",
    "Resolvendo como uma equação: 6x &gt; 36, então x &gt; 6. Ela precisa de pelo menos 7 semanas: com 6 semanas teria exatamente R$ 50,00, que não é <b>mais de</b> R$ 50,00.",
    "<span class=\"ok\">Resposta: D) 14 + 6x &gt; 50</span>"
   ],
   "erros": {
    "0": "Quem marcou A usou o sinal de igual. \"Mais de\" pede o sinal &gt;.",
    "1": "Quem marcou B inverteu o sinal: &lt; quer dizer \"menor que\".",
    "2": "Quem marcou C trocou os números: quem multiplica o x é o valor guardado por semana (6)."
   }
  },
  {
   "id": "d-9a2-04",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Clara pensou em um número. Calculou o dobro dele e, do resultado, tirou 5. Obteve 17.</p><p>Chamando de x o número pensado, qual equação representa essa situação?</p>",
   "alternativas": [
    "2x + 5 = 17",
    "2(x − 5) = 17",
    "2x − 5 = 17",
    "x − 2 · 5 = 17"
   ],
   "correta": 2,
   "resolucao": [
    "\"O dobro de um número\": 2x.",
    "\"Do resultado, tirou 5\": 2x − 5. Clara dobrou primeiro e só depois tirou 5, por isso não há parênteses.",
    "\"Obteve 17\": 2x − 5 = 17 (e o número é 11).",
    "<span class=\"ok\">Resposta: C) 2x − 5 = 17</span>"
   ],
   "erros": {
    "0": "Quem marcou A somou 5 em vez de tirar.",
    "1": "Quem marcou B tirou 5 do número antes de dobrar. Clara dobrou primeiro.",
    "3": "Quem marcou D dobrou o 5, e não o número."
   }
  },
  {
   "id": "d-9a2-05",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>A metade de um número, somada com 7, dá 15.</p><p>Chamando o número de x, qual equação representa essa frase?</p>",
   "alternativas": [
    "2x + 7 = 15",
    "<span class=\"frac\"><span>x</span><span>2</span></span> + 7 = 15",
    "<span class=\"frac\"><span>x + 7</span><span>2</span></span> = 15",
    "<span class=\"frac\"><span>x</span><span>2</span></span> = 15 + 7"
   ],
   "correta": 1,
   "resolucao": [
    "\"A metade de um número\": <span class=\"frac\"><span>x</span><span>2</span></span>.",
    "\"Somada com 7\": <span class=\"frac\"><span>x</span><span>2</span></span> + 7.",
    "\"Dá 15\": <span class=\"frac\"><span>x</span><span>2</span></span> + 7 = 15. (O número é 16, porque 8 + 7 = 15.)",
    "<span class=\"ok\">Resposta: B) <span class=\"frac\"><span>x</span><span>2</span></span> + 7 = 15</span>"
   ],
   "erros": {
    "0": "Quem marcou A usou o dobro, e não a metade.",
    "2": "Quem marcou C somou 7 antes de tirar a metade. Na frase, primeiro se tira a metade do número.",
    "3": "Quem marcou D passou o 7 para o outro lado somando, em vez de subtrair."
   }
  },
  {
   "id": "d-9a2-06",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Rui tem x anos. A irmã dele tem 4 anos a mais que ele. A soma das idades dos dois é 30 anos.</p><p>Qual equação representa essa situação?</p>",
   "alternativas": [
    "x + 4x = 30",
    "x + 4 = 30",
    "x + (x − 4) = 30",
    "x + (x + 4) = 30"
   ],
   "correta": 3,
   "resolucao": [
    "Idade de Rui: x. Idade da irmã: x + 4.",
    "Soma das idades: x + (x + 4) = 30.",
    "Resolvendo: 2x + 4 = 30, 2x = 26 e x = 13. Rui tem 13 anos e a irmã, 17.",
    "<span class=\"ok\">Resposta: D) x + (x + 4) = 30</span>"
   ],
   "erros": {
    "0": "Quem marcou A entendeu \"4 anos a mais\" como \"4 vezes\".",
    "1": "Quem marcou B escreveu só a idade da irmã e esqueceu a idade de Rui.",
    "2": "Quem marcou C fez a irmã 4 anos mais nova."
   }
  },
  {
   "id": "d-9a2-07",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Ana comprou 3 cadernos de mesmo preço e pagou com uma nota de R$ 50,00. Recebeu R$ 8,00 de troco.</p><p>Qual equação permite calcular o preço p de cada caderno?</p>",
   "alternativas": [
    "3p = 50",
    "50 − 3p = 8",
    "50 − p = 8",
    "3p − 50 = 8"
   ],
   "correta": 1,
   "resolucao": [
    "Gasto com os cadernos: 3p.",
    "Troco = valor pago − gasto: 50 − 3p = 8.",
    "Resolvendo: 3p = 42 e p = 14. Cada caderno custou R$ 14,00.",
    "<span class=\"ok\">Resposta: B) 50 − 3p = 8</span>"
   ],
   "erros": {
    "0": "Quem marcou A esqueceu o troco: Ana não gastou os R$ 50,00 todos.",
    "2": "Quem marcou C esqueceu que foram 3 cadernos.",
    "3": "Quem marcou D inverteu a subtração: o troco é a nota menos o gasto."
   }
  },
  {
   "id": "d-9a2-08",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Qual frase pode ser representada pela equação <b>2(x + 5) = 18</b>?</p>",
   "alternativas": [
    "O dobro de um número, somado com 5, é 18.",
    "Um número somado com o dobro de 5 é 18.",
    "O dobro da soma de um número com 5 é 18.",
    "O dobro de um número é igual a 18 mais 5."
   ],
   "correta": 2,
   "resolucao": [
    "Dentro dos parênteses está a soma x + 5: \"a soma de um número com 5\".",
    "O 2 multiplica os parênteses inteiros: \"o dobro da soma\".",
    "E \"= 18\" é \"é 18\".",
    "<span class=\"ok\">Resposta: C) O dobro da soma de um número com 5 é 18.</span>"
   ],
   "erros": {
    "0": "Quem marcou A escolheu a frase de 2x + 5 = 18: nela, o 5 é somado depois de dobrar.",
    "1": "Quem marcou B escolheu a frase de x + 10 = 18: nela, só o 5 é dobrado.",
    "3": "Quem marcou D escolheu a frase de 2x = 18 + 5."
   }
  },
  {
   "id": "d-9a2-09",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Um ônibus escolar saiu da escola com alguns alunos. Na primeira parada, desceram 7 alunos e subiram 3. O ônibus seguiu com 28 alunos.</p><p>Sendo x o número de alunos que saíram da escola, qual equação representa a situação?</p>",
   "alternativas": [
    "x + 7 − 3 = 28",
    "x − 7 − 3 = 28",
    "7 − x + 3 = 28",
    "x − 7 + 3 = 28"
   ],
   "correta": 3,
   "resolucao": [
    "Saíram da escola x alunos.",
    "Desceram 7: x − 7. Subiram 3: x − 7 + 3.",
    "Seguiu com 28: x − 7 + 3 = 28. (Saíram 32 alunos da escola.)",
    "<span class=\"ok\">Resposta: D) x − 7 + 3 = 28</span>"
   ],
   "erros": {
    "0": "Quem marcou A trocou: quem desce diminui, quem sobe aumenta.",
    "1": "Quem marcou B tirou também os 3 alunos que subiram.",
    "2": "Quem marcou C escreveu a subtração na ordem errada: os 7 saem dos x alunos."
   }
  },
  {
   "id": "d-9a2-10",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>No parque de diversões da festa da padroeira, só pode andar na montanha-russa quem tem altura <b>maior ou igual a 1,40 m</b>.</p><p>Sendo h a altura de uma pessoa, em metros, qual inequação diz quem pode andar?</p>",
   "alternativas": [
    "h ≥ 1,40",
    "h &gt; 1,40",
    "h ≤ 1,40",
    "h &lt; 1,40"
   ],
   "correta": 0,
   "resolucao": [
    "\"Maior ou igual a\" se escreve com o sinal ≥.",
    "Então h ≥ 1,40: pode andar quem tem 1,40 m ou mais.",
    "Exemplos: com 1,40 m pode; com 1,52 m pode; com 1,35 m não pode.",
    "<span class=\"ok\">Resposta: A) h ≥ 1,40</span>"
   ],
   "erros": {
    "1": "Quem marcou B esqueceu o \"igual\": quem tem exatamente 1,40 m também pode andar.",
    "2": "Quem marcou C inverteu o sinal: ≤ quer dizer \"menor ou igual a\".",
    "3": "Quem marcou D usou \"menor que\": esses são os que <b>não</b> podem andar."
   }
  },
  {
   "id": "d-9a2-11",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>A soma de dois números naturais consecutivos é 37.</p><p>Chamando de x o menor deles, qual equação representa a situação?</p>",
   "alternativas": [
    "x + x = 37",
    "x + (x + 1) = 37",
    "x · (x + 1) = 37",
    "x + 1 = 37"
   ],
   "correta": 1,
   "resolucao": [
    "Números consecutivos vêm um logo depois do outro, como 5 e 6. O consecutivo de x é x + 1.",
    "A soma é x + (x + 1) = 37.",
    "Resolvendo: 2x + 1 = 37 e x = 18. Os números são 18 e 19.",
    "<span class=\"ok\">Resposta: B) x + (x + 1) = 37</span>"
   ],
   "erros": {
    "0": "Quem marcou A usou o mesmo número duas vezes. O consecutivo de x é x + 1.",
    "2": "Quem marcou C multiplicou os números, mas a frase fala em soma.",
    "3": "Quem marcou D escreveu só o segundo número."
   }
  },
  {
   "id": "d-9a2-12",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>A balança está em equilíbrio. Todas as caixas têm a mesma massa x, em quilogramas.</p><svg class=\"fig\" viewBox=\"0 90 460 135\"><polygon points=\"230,150 205,215 255,215\" class=\"f4\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"150\" y1=\"215\" x2=\"310\" y2=\"215\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"115\" y1=\"150\" x2=\"345\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"4\"/><line x1=\"115\" y1=\"140\" x2=\"115\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"3\"/><polyline points=\"20,128 30,140 200,140 210,128\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><rect class=\"f1\" x=\"29\" y=\"104\" width=\"34\" height=\"34\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"46\" y=\"128\" font-size=\"20\" text-anchor=\"middle\" fill=\"currentColor\">x</text><rect class=\"f1\" x=\"69\" y=\"104\" width=\"34\" height=\"34\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"86\" y=\"128\" font-size=\"20\" text-anchor=\"middle\" fill=\"currentColor\">x</text><rect class=\"f1\" x=\"109\" y=\"104\" width=\"34\" height=\"34\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"126\" y=\"128\" font-size=\"20\" text-anchor=\"middle\" fill=\"currentColor\">x</text><rect class=\"f2\" x=\"149\" y=\"108\" width=\"52\" height=\"30\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"175\" y=\"129\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">2 kg</text><line x1=\"345\" y1=\"140\" x2=\"345\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"3\"/><polyline points=\"250,128 260,140 430,140 440,128\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><rect class=\"f1\" x=\"299\" y=\"104\" width=\"34\" height=\"34\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"316\" y=\"128\" font-size=\"20\" text-anchor=\"middle\" fill=\"currentColor\">x</text><rect class=\"f2\" x=\"339\" y=\"108\" width=\"52\" height=\"30\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"365\" y=\"129\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">10 kg</text></svg><p>Qual equação representa a situação?</p>",
   "alternativas": [
    "3x + 2 = 10",
    "3x + 2 = 10x",
    "4x + 2 = 10",
    "3x + 2 = x + 10"
   ],
   "correta": 3,
   "resolucao": [
    "Prato da esquerda: 3 caixas e 2 kg, ou seja, 3x + 2.",
    "Prato da direita: 1 caixa e 10 kg, ou seja, x + 10.",
    "Em equilíbrio, os pratos têm a mesma massa: 3x + 2 = x + 10.",
    "Conferindo: tirando uma caixa de cada prato, 2x + 2 = 10 e x = 4. Esquerda: 12 + 2 = 14; direita: 4 + 10 = 14.",
    "<span class=\"ok\">Resposta: D) 3x + 2 = x + 10</span>"
   ],
   "erros": {
    "0": "Quem marcou A esqueceu a caixa do prato da direita.",
    "1": "Quem marcou B juntou a caixa com o peso de 10 kg, como se fosse 10x.",
    "2": "Quem marcou C passou a caixa da direita para a esquerda somando, em vez de tirar uma caixa dos dois pratos."
   }
  },
  {
   "id": "d-9a2-13",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>O retângulo tem lados de x e de x + 3, em centímetros, e perímetro de 26 cm.</p><svg class=\"fig\" viewBox=\"0 0 260 165\"><rect class=\"f3\" x=\"70\" y=\"20\" width=\"160\" height=\"100\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"60\" y=\"76\" font-size=\"20\" text-anchor=\"end\" fill=\"currentColor\">x</text><text x=\"150\" y=\"150\" font-size=\"20\" text-anchor=\"middle\" fill=\"currentColor\">x + 3</text></svg><p>Qual equação permite descobrir x?</p>",
   "alternativas": [
    "x + (x + 3) = 26",
    "x(x + 3) = 26",
    "4x + 6 = 26",
    "4x + 3 = 26"
   ],
   "correta": 2,
   "resolucao": [
    "Perímetro é a soma dos quatro lados: x + (x + 3) + x + (x + 3).",
    "Juntando os termos: 4x + 6.",
    "A equação é 4x + 6 = 26. (Dá x = 5: lados de 5 cm e 8 cm.)",
    "<span class=\"ok\">Resposta: C) 4x + 6 = 26</span>"
   ],
   "erros": {
    "0": "Quem marcou A somou só dois lados. O perímetro é a soma dos quatro lados.",
    "1": "Quem marcou B multiplicou os lados: isso dá a área, e não o perímetro.",
    "3": "Quem marcou D contou o 3 uma vez só, mas há dois lados que medem x + 3."
   }
  },
  {
   "id": "d-9a2-14",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>A caminhonete de seu Antônio pode levar <b>no máximo 800 kg</b> de carga. Já há 200 kg de feijão na carroceria. Ele quer colocar também sacos de milho de 60 kg cada um.</p><p>Qual inequação dá o número s de sacos de milho que ele pode colocar?</p>",
   "alternativas": [
    "200 + 60s ≥ 800",
    "200 + 60s ≤ 800",
    "60s ≤ 800",
    "200 + 60s &lt; 800"
   ],
   "correta": 1,
   "resolucao": [
    "Carga total com s sacos: 200 + 60s.",
    "\"No máximo 800 kg\": a carga pode ser de 800 kg ou menos. Sinal ≤.",
    "Inequação: 200 + 60s ≤ 800. Resolvendo: 60s ≤ 600 e s ≤ 10. Ele pode colocar até 10 sacos.",
    "<span class=\"ok\">Resposta: B) 200 + 60s ≤ 800</span>"
   ],
   "erros": {
    "0": "Quem marcou A inverteu o sinal: \"no máximo\" quer dizer menor ou igual a.",
    "2": "Quem marcou C esqueceu os 200 kg de feijão que já estão na carroceria.",
    "3": "Quem marcou D esqueceu o \"igual\": a carga pode chegar a exatamente 800 kg."
   }
  },
  {
   "id": "d-9a2-15",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Na praça, o aluguel de uma bicicleta custa R$ 4,00 fixos mais R$ 2,50 por hora. Davi pagou R$ 19,00.</p><p>Qual equação dá o número h de horas em que ele usou a bicicleta?</p>",
   "alternativas": [
    "4 + 2,5h = 19",
    "2,5h = 19",
    "4h + 2,5 = 19",
    "6,5h = 19"
   ],
   "correta": 0,
   "resolucao": [
    "Parte que depende das horas: R$ 2,50 por hora, ou seja, 2,5h.",
    "Parte fixa: 4.",
    "Total pago: 4 + 2,5h = 19. (Resolvendo: 2,5h = 15 e h = 6 horas.)",
    "<span class=\"ok\">Resposta: A) 4 + 2,5h = 19</span>"
   ],
   "erros": {
    "1": "Quem marcou B esqueceu a parte fixa de R$ 4,00.",
    "2": "Quem marcou C trocou: o valor que multiplica as horas é o de R$ 2,50.",
    "3": "Quem marcou D somou o valor fixo com o valor por hora, como se o fixo fosse cobrado a cada hora."
   }
  },
  {
   "id": "d-9a2-16",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Os ângulos internos de um triângulo medem x, 2x e 3x, em graus.</p><p>Qual equação permite calcular x?</p>",
   "alternativas": [
    "x + 2x + 3x = 360",
    "x + 2x + 3x = 90",
    "2x + 3x = 180",
    "x + 2x + 3x = 180"
   ],
   "correta": 3,
   "resolucao": [
    "A soma dos ângulos internos de qualquer triângulo é 180°.",
    "Somando os três ângulos: x + 2x + 3x = 180.",
    "Resolvendo: 6x = 180 e x = 30. Os ângulos medem 30°, 60° e 90°.",
    "<span class=\"ok\">Resposta: D) x + 2x + 3x = 180</span>"
   ],
   "erros": {
    "0": "Quem marcou A usou 360°, que é a soma dos ângulos internos de um quadrilátero.",
    "1": "Quem marcou B usou 90°, que é a medida de um ângulo reto.",
    "2": "Quem marcou C esqueceu o ângulo que mede x."
   }
  },
  {
   "id": "d-9a2-17",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>O dobro de um número, menos 3, é menor que 11.</p><p>Qual inequação representa essa frase?</p>",
   "alternativas": [
    "2(x − 3) &lt; 11",
    "2x − 3 &gt; 11",
    "2x − 3 &lt; 11",
    "2x − 3 ≤ 11"
   ],
   "correta": 2,
   "resolucao": [
    "\"O dobro de um número\": 2x. \"Menos 3\": 2x − 3.",
    "\"É menor que 11\": sinal &lt;.",
    "Inequação: 2x − 3 &lt; 11. (Resolvendo: 2x &lt; 14 e x &lt; 7.)",
    "<span class=\"ok\">Resposta: C) 2x − 3 &lt; 11</span>"
   ],
   "erros": {
    "0": "Quem marcou A tirou 3 do número antes de dobrar.",
    "1": "Quem marcou B inverteu o sinal: \"menor que\" é &lt;.",
    "3": "Quem marcou D incluiu o igual, mas \"menor que\" não inclui o 11. A frase diria \"menor ou igual a\"."
   }
  },
  {
   "id": "d-9a2-18",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Nas duas primeiras provas, Ana tirou 6 e 8. Ela quer que a média das três provas seja 7,5.</p><p>Sendo x a nota da terceira prova, qual equação representa a situação?</p>",
   "alternativas": [
    "<span class=\"frac\"><span>x</span><span>3</span></span> + 6 + 8 = 7,5",
    "<span class=\"frac\"><span>6 + 8 + x</span><span>3</span></span> = 7,5",
    "<span class=\"frac\"><span>6 + 8 + x</span><span>2</span></span> = 7,5",
    "6 + 8 + x = 7,5"
   ],
   "correta": 1,
   "resolucao": [
    "A média de três notas é a soma das notas dividida por 3.",
    "Soma: 6 + 8 + x. Média: <span class=\"frac\"><span>6 + 8 + x</span><span>3</span></span>.",
    "A média deve ser 7,5: <span class=\"frac\"><span>6 + 8 + x</span><span>3</span></span> = 7,5. (Resolvendo: 14 + x = 22,5 e x = 8,5.)",
    "<span class=\"ok\">Resposta: B) <span class=\"frac\"><span>6 + 8 + x</span><span>3</span></span> = 7,5</span>"
   ],
   "erros": {
    "0": "Quem marcou A dividiu só a nota x por 3. A média divide a soma de todas as notas.",
    "2": "Quem marcou C dividiu por 2, mas são 3 provas.",
    "3": "Quem marcou D esqueceu de dividir a soma pelo número de provas."
   }
  },
  {
   "id": "d-9a2-19",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Um caminhão-pipa saiu com 12.000 litros de água. Em cada casa, deixou 1.500 litros. No fim, sobraram 3.000 litros.</p><p>Qual equação dá o número c de casas atendidas?</p>",
   "alternativas": [
    "12.000 + 1.500c = 3.000",
    "1.500c = 12.000",
    "12.000 − c = 3.000",
    "12.000 − 1.500c = 3.000"
   ],
   "correta": 3,
   "resolucao": [
    "Em c casas, o caminhão deixou 1.500 · c litros, ou seja, 1.500c.",
    "O que sobrou é o que havia menos o que foi deixado: 12.000 − 1.500c.",
    "Sobraram 3.000 L: 12.000 − 1.500c = 3.000. (Resolvendo: 1.500c = 9.000 e c = 6 casas.)",
    "<span class=\"ok\">Resposta: D) 12.000 − 1.500c = 3.000</span>"
   ],
   "erros": {
    "0": "Quem marcou A somou a água deixada nas casas, mas ela sai do caminhão.",
    "1": "Quem marcou B esqueceu os 3.000 litros que sobraram.",
    "2": "Quem marcou C esqueceu que cada casa recebeu 1.500 litros."
   }
  },
  {
   "id": "d-9a2-20",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Na escola há duas opções para tirar cópias:</p><ul><li>Opção A: R$ 30,00 por mês mais R$ 0,50 por cópia;</li><li>Opção B: R$ 50,00 por mês, com cópias à vontade.</li></ul><p>Qual inequação dá a quantidade c de cópias por mês em que a opção A sai <b>mais barata</b> que a B?</p>",
   "alternativas": [
    "30 + 0,5c &lt; 50",
    "30 + 0,5c &gt; 50",
    "30,5c &lt; 50",
    "0,5c &lt; 50"
   ],
   "correta": 0,
   "resolucao": [
    "Preço da opção A com c cópias: 30 + 0,5c. Preço da opção B: 50.",
    "\"A mais barata que B\": preço de A menor que o preço de B. Sinal &lt;.",
    "30 + 0,5c &lt; 50. (Resolvendo: 0,5c &lt; 20 e c &lt; 40. Com menos de 40 cópias, a opção A compensa.)",
    "<span class=\"ok\">Resposta: A) 30 + 0,5c &lt; 50</span>"
   ],
   "erros": {
    "1": "Quem marcou B inverteu o sinal: assim a opção A sai mais cara.",
    "2": "Quem marcou C juntou R$ 30,00 com R$ 0,50, como se os dois fossem cobrados por cópia.",
    "3": "Quem marcou D esqueceu a parte fixa da opção A."
   }
  },
  {
   "id": "d-9a2-21",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Daqui a 5 anos, Bia terá o dobro da idade que tinha há 4 anos.</p><p>Sendo x a idade de Bia hoje, qual equação representa a situação?</p>",
   "alternativas": [
    "x + 5 = 2x − 4",
    "2(x + 5) = x − 4",
    "x + 5 = 2(x − 4)",
    "x − 5 = 2(x + 4)"
   ],
   "correta": 2,
   "resolucao": [
    "Idade daqui a 5 anos: x + 5. Idade há 4 anos: x − 4.",
    "\"O dobro da idade que tinha há 4 anos\": 2(x − 4).",
    "Equação: x + 5 = 2(x − 4). (Resolvendo: x + 5 = 2x − 8 e x = 13. Daqui a 5 anos, 18; há 4 anos, 9. De fato, 18 = 2 × 9.)",
    "<span class=\"ok\">Resposta: C) x + 5 = 2(x − 4)</span>"
   ],
   "erros": {
    "0": "Quem marcou A dobrou só o x, mas é a idade de 4 anos atrás inteira que dobra: 2(x − 4).",
    "1": "Quem marcou B trocou: é a idade futura que é o dobro da idade passada.",
    "3": "Quem marcou D trocou o futuro com o passado: daqui a 5 anos é x + 5, e há 4 anos é x − 4."
   }
  },
  {
   "id": "d-9a2-22",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Um quadrado e um triângulo equilátero têm o mesmo perímetro. O lado do quadrado mede x cm e o lado do triângulo mede 2 cm a mais que o do quadrado.</p><p>Qual equação representa a situação?</p>",
   "alternativas": [
    "4x = 3x + 2",
    "4x = 3(x + 2)",
    "3x = 4(x + 2)",
    "x² = 3(x + 2)"
   ],
   "correta": 1,
   "resolucao": [
    "Perímetro do quadrado: 4 lados de x, ou seja, 4x.",
    "Lado do triângulo: x + 2. Perímetro: 3 lados, ou seja, 3(x + 2).",
    "Perímetros iguais: 4x = 3(x + 2). (Resolvendo: 4x = 3x + 6 e x = 6. Quadrado de lado 6 cm e triângulo de lado 8 cm: os dois perímetros dão 24 cm.)",
    "<span class=\"ok\">Resposta: B) 4x = 3(x + 2)</span>"
   ],
   "erros": {
    "0": "Quem marcou A esqueceu que os 2 cm a mais estão em cada um dos 3 lados do triângulo.",
    "2": "Quem marcou C trocou: o quadrado tem 4 lados de x, e o triângulo tem 3 lados de x + 2.",
    "3": "Quem marcou D usou a área do quadrado (x²), e não o perímetro."
   }
  },
  {
   "id": "d-9a2-23",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Para ser aprovado, Davi precisa de média <b>pelo menos 6</b> nas duas provas do bimestre. Na primeira, ele tirou 4,5.</p><p>Qual inequação dá as notas n da segunda prova que garantem a aprovação?</p>",
   "alternativas": [
    "<span class=\"frac\"><span>4,5 + n</span><span>2</span></span> ≤ 6",
    "<span class=\"frac\"><span>n</span><span>2</span></span> + 4,5 ≥ 6",
    "<span class=\"frac\"><span>4,5 + n</span><span>2</span></span> &gt; 6",
    "<span class=\"frac\"><span>4,5 + n</span><span>2</span></span> ≥ 6"
   ],
   "correta": 3,
   "resolucao": [
    "Média das duas provas: <span class=\"frac\"><span>4,5 + n</span><span>2</span></span>.",
    "\"Pelo menos 6\": a média pode ser 6 ou mais. Sinal ≥.",
    "Inequação: <span class=\"frac\"><span>4,5 + n</span><span>2</span></span> ≥ 6. (Resolvendo: 4,5 + n ≥ 12 e n ≥ 7,5.)",
    "<span class=\"ok\">Resposta: D) <span class=\"frac\"><span>4,5 + n</span><span>2</span></span> ≥ 6</span>"
   ],
   "erros": {
    "0": "Quem marcou A inverteu o sinal: \"pelo menos 6\" quer dizer 6 ou mais.",
    "1": "Quem marcou B dividiu só a segunda nota por 2.",
    "2": "Quem marcou C esqueceu o \"igual\": média exatamente 6 também aprova."
   }
  },
  {
   "id": "d-9a2-24",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>No quintal de seu Raimundo há galinhas e porcos, num total de 20 animais e 56 patas.</p><p>Sendo g o número de galinhas, qual equação representa a situação?</p>",
   "alternativas": [
    "2g + 4(20 − g) = 56",
    "2g + 4g = 56",
    "4g + 2(20 − g) = 56",
    "2g + 4(20 − g) = 20"
   ],
   "correta": 0,
   "resolucao": [
    "Galinhas: g. Porcos: o resto dos 20 animais, ou seja, 20 − g.",
    "Patas: cada galinha tem 2 (2g) e cada porco tem 4: 4(20 − g).",
    "Total de patas: 2g + 4(20 − g) = 56. (Resolvendo: 2g + 80 − 4g = 56, −2g = −24 e g = 12. São 12 galinhas e 8 porcos.)",
    "<span class=\"ok\">Resposta: A) 2g + 4(20 − g) = 56</span>"
   ],
   "erros": {
    "1": "Quem marcou B usou g também para os porcos. Se há g galinhas, os porcos são 20 − g.",
    "2": "Quem marcou C trocou as patas: galinha tem 2 patas e porco tem 4.",
    "3": "Quem marcou D igualou o número de patas ao número de animais."
   }
  },
  {
   "id": "d-9a2-25",
   "descritor": "9A2",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Ana tem R$ 30,00 e vai guardar R$ 5,00 por semana. Bia tem R$ 60,00 e vai gastar R$ 5,00 por semana.</p><p>Qual inequação dá o número s de semanas para que Ana tenha <b>mais</b> dinheiro que Bia?</p>",
   "alternativas": [
    "30 + 5s &gt; 60 + 5s",
    "30 + 5s &lt; 60 − 5s",
    "30 + 5s &gt; 60 − 5s",
    "30 − 5s &gt; 60 + 5s"
   ],
   "correta": 2,
   "resolucao": [
    "Depois de s semanas, Ana terá 30 + 5s e Bia terá 60 − 5s.",
    "\"Ana com mais dinheiro que Bia\": 30 + 5s &gt; 60 − 5s.",
    "(Resolvendo: 10s &gt; 30 e s &gt; 3. Com 3 semanas as duas têm R$ 45,00; a partir da 4ª semana, Ana tem mais.)",
    "<span class=\"ok\">Resposta: C) 30 + 5s &gt; 60 − 5s</span>"
   ],
   "erros": {
    "0": "Quem marcou A somou para Bia também, mas ela gasta dinheiro.",
    "1": "Quem marcou B inverteu o sinal: assim Ana teria menos que Bia.",
    "3": "Quem marcou D trocou: quem guarda é Ana e quem gasta é Bia."
   }
  }
 ]
});
(window.LISTAS = window.LISTAS || []).push({
 "id": "d-9a5",
 "titulo": "Problemas com equações do 1º grau",
 "anos": [
  7,
  8
 ],
 "eixo": "Álgebra",
 "descritores": [
  "9A5"
 ],
 "lab": {
  "pagina": "numeros.html",
  "aba": "Balança de Operações"
 },
 "objetivo": "Resolver situações-problema por meio de equações do 1º grau: escolher a incógnita, montar a equação, resolvê-la com operações inversas e conferir a resposta.",
 "questoes": [
  {
   "id": "d-9a5-01",
   "descritor": "9A5",
   "tipo": "exemplo",
   "nivel": 1,
   "enunciado": "<p>Pedro pensou em um número. Multiplicou esse número por 3 e, depois, somou 6. O resultado foi 27.</p><p>Em que número Pedro pensou?</p>",
   "alternativas": [
    "3",
    "7",
    "11",
    "18"
   ],
   "correta": 1,
   "resolucao": [
    "Chamando o número de <b>x</b>, a frase vira a equação <b>3x + 6 = 27</b>.",
    "Desfazemos as operações na ordem contrária, com a operação inversa. A última foi \"somar 6\": tiramos 6 dos dois lados. 3x = 27 − 6 = 21.",
    "Antes, ele \"multiplicou por 3\": dividimos os dois lados por 3. x = 21 ÷ 3 = 7.",
    "Conferindo: 3 · 7 + 6 = 21 + 6 = 27. Certo!",
    "<span class=\"ok\">Resposta: B) 7</span>"
   ],
   "erros": {
    "0": "Quem marcou A dividiu antes de subtrair: 27 ÷ 3 − 6 = 3. Desfazemos na ordem contrária à que Pedro fez.",
    "2": "Quem marcou C somou 6 em vez de subtrair: (27 + 6) ÷ 3 = 11.",
    "3": "Quem marcou D tirou 6 e depois tirou 3, em vez de dividir por 3: 27 − 6 − 3 = 18."
   }
  },
  {
   "id": "d-9a5-02",
   "descritor": "9A5",
   "tipo": "exemplo",
   "nivel": 1,
   "enunciado": "<p>Na cantina, um suco e um pastel custam juntos <b>R$ 9,00</b>. O pastel custa R$ 3,00 a mais que o suco.</p><p>Quanto custa o suco?</p>",
   "alternativas": [
    "R$ 3,00",
    "R$ 6,00",
    "R$ 4,50",
    "R$ 12,00"
   ],
   "correta": 0,
   "resolucao": [
    "Chamamos o preço do suco de x. O pastel custa 3 a mais: x + 3.",
    "Juntos custam 9: x + (x + 3) = 9, ou seja, 2x + 3 = 9.",
    "Tiramos 3 dos dois lados: 2x = 6. Dividimos os dois lados por 2: x = 3.",
    "Suco: R$ 3,00. Pastel: R$ 6,00. Conferindo: 3 + 6 = 9, e o pastel custa 3 a mais.",
    "<span class=\"ok\">Resposta: A) R$ 3,00</span>"
   ],
   "erros": {
    "1": "Quem marcou B deu o preço do pastel.",
    "2": "Quem marcou C dividiu R$ 9,00 ao meio, como se os dois tivessem o mesmo preço.",
    "3": "Quem marcou D somou 9 + 3."
   }
  },
  {
   "id": "d-9a5-03",
   "descritor": "9A5",
   "tipo": "exemplo",
   "nivel": 2,
   "enunciado": "<p>Um terreno retangular tem <b>54 m</b> de perímetro. O comprimento é o dobro da largura.</p><svg class=\"fig\" viewBox=\"0 0 280 155\"><rect class=\"f3\" x=\"70\" y=\"20\" width=\"180\" height=\"90\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"60\" y=\"71\" font-size=\"20\" text-anchor=\"end\" fill=\"currentColor\">x</text><text x=\"160\" y=\"140\" font-size=\"20\" text-anchor=\"middle\" fill=\"currentColor\">2x</text></svg><p>Qual é a largura do terreno?</p>",
   "alternativas": [
    "18 m",
    "27 m",
    "9 m",
    "13,5 m"
   ],
   "correta": 2,
   "resolucao": [
    "Largura: x. Comprimento: o dobro, 2x.",
    "Perímetro é a soma dos 4 lados: x + 2x + x + 2x = 6x.",
    "6x = 54, então x = 54 ÷ 6 = 9.",
    "Largura de 9 m e comprimento de 18 m. Conferindo: 9 + 18 + 9 + 18 = 54.",
    "<span class=\"ok\">Resposta: C) 9 m</span>"
   ],
   "erros": {
    "0": "Quem marcou A deu o comprimento.",
    "1": "Quem marcou B dividiu o perímetro por 2 e parou aí.",
    "3": "Quem marcou D dividiu 54 por 4, como se o terreno fosse quadrado."
   }
  },
  {
   "id": "d-9a5-04",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>A balança está em equilíbrio. As três caixas têm a mesma massa.</p><svg class=\"fig\" viewBox=\"0 90 460 135\"><polygon points=\"230,150 205,215 255,215\" class=\"f4\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"150\" y1=\"215\" x2=\"310\" y2=\"215\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"115\" y1=\"150\" x2=\"345\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"4\"/><line x1=\"115\" y1=\"140\" x2=\"115\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"3\"/><polyline points=\"20,128 30,140 200,140 210,128\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><rect class=\"f1\" x=\"29\" y=\"104\" width=\"34\" height=\"34\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"46\" y=\"128\" font-size=\"20\" text-anchor=\"middle\" fill=\"currentColor\">x</text><rect class=\"f1\" x=\"69\" y=\"104\" width=\"34\" height=\"34\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"86\" y=\"128\" font-size=\"20\" text-anchor=\"middle\" fill=\"currentColor\">x</text><rect class=\"f1\" x=\"109\" y=\"104\" width=\"34\" height=\"34\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"126\" y=\"128\" font-size=\"20\" text-anchor=\"middle\" fill=\"currentColor\">x</text><rect class=\"f2\" x=\"149\" y=\"108\" width=\"52\" height=\"30\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"175\" y=\"129\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">2 kg</text><line x1=\"345\" y1=\"140\" x2=\"345\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"3\"/><polyline points=\"250,128 260,140 430,140 440,128\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><rect class=\"f2\" x=\"319\" y=\"108\" width=\"52\" height=\"30\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"345\" y=\"129\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">14 kg</text></svg><p>Qual é a massa de cada caixa?</p>",
   "alternativas": [
    "16 kg",
    "12 kg",
    "9 kg",
    "4 kg"
   ],
   "correta": 3,
   "resolucao": [
    "A balança dá a equação 3x + 2 = 14.",
    "Tiramos 2 kg dos dois pratos: 3x = 12.",
    "Dividimos os dois lados por 3: x = 4. Conferindo: 4 + 4 + 4 + 2 = 14.",
    "<span class=\"ok\">Resposta: D) 4 kg</span>"
   ],
   "erros": {
    "0": "Quem marcou A somou 2 em vez de tirar: 14 + 2 = 16.",
    "1": "Quem marcou B tirou os 2 kg, mas esqueceu de dividir pelas 3 caixas.",
    "2": "Quem marcou C tirou 3 em vez de dividir por 3: 14 − 2 − 3 = 9."
   }
  },
  {
   "id": "d-9a5-05",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Pedro comprou 4 picolés de mesmo preço e pagou com uma nota de R$ 20,00. Recebeu R$ 2,00 de troco.</p><p>Quanto custou cada picolé?</p>",
   "alternativas": [
    "R$ 4,50",
    "R$ 5,50",
    "R$ 18,00",
    "R$ 5,00"
   ],
   "correta": 0,
   "resolucao": [
    "Preço de cada picolé: x. Gasto: 4x.",
    "Pagou 20 e recebeu 2 de troco: 20 − 4x = 2.",
    "4x = 18, então x = 18 ÷ 4 = 4,50.",
    "<span class=\"ok\">Resposta: A) R$ 4,50</span>"
   ],
   "erros": {
    "1": "Quem marcou B somou o troco: (20 + 2) ÷ 4. O troco é o que sobrou, então ele é tirado.",
    "2": "Quem marcou C tirou o troco, mas esqueceu de dividir pelos 4 picolés.",
    "3": "Quem marcou D dividiu os R$ 20,00 por 4 e esqueceu o troco."
   }
  },
  {
   "id": "d-9a5-06",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Rosa pensou em um número, subtraiu 8 e multiplicou o resultado por 3. Obteve 21.</p><p>Em que número Rosa pensou?</p>",
   "alternativas": [
    "7",
    "−1",
    "15",
    "29"
   ],
   "correta": 2,
   "resolucao": [
    "Equação: 3(x − 8) = 21.",
    "Desfazemos na ordem contrária. A última operação foi \"multiplicar por 3\": dividimos por 3. x − 8 = 7.",
    "Antes, ela subtraiu 8: somamos 8. x = 15.",
    "Conferindo: 15 − 8 = 7 e 7 × 3 = 21.",
    "<span class=\"ok\">Resposta: C) 15</span>"
   ],
   "erros": {
    "0": "Quem marcou A dividiu 21 por 3 e parou aí: faltou desfazer a subtração.",
    "1": "Quem marcou B depois de dividir por 3, subtraiu 8 em vez de somar.",
    "3": "Quem marcou D somou 8 a 21 e esqueceu de dividir por 3."
   }
  },
  {
   "id": "d-9a5-07",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Um sítio tem 45 animais, entre cabras e ovelhas. O número de ovelhas é o quádruplo do número de cabras.</p><p>Quantas cabras há no sítio?</p>",
   "alternativas": [
    "9",
    "36",
    "41",
    "15"
   ],
   "correta": 0,
   "resolucao": [
    "Cabras: x. Ovelhas: 4x.",
    "Total: x + 4x = 45, ou seja, 5x = 45.",
    "x = 9 cabras (e 36 ovelhas). Conferindo: 9 + 36 = 45.",
    "<span class=\"ok\">Resposta: A) 9</span>"
   ],
   "erros": {
    "1": "Quem marcou B deu o número de ovelhas.",
    "2": "Quem marcou C entendeu \"quádruplo\" como \"4 a mais\": 45 − 4.",
    "3": "Quem marcou D dividiu 45 por 3, como se as ovelhas fossem o dobro das cabras."
   }
  },
  {
   "id": "d-9a5-08",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>O canteiro retangular da escola tem 40 m² de área.</p><svg class=\"fig\" viewBox=\"0 0 260 165\"><rect class=\"f3\" x=\"70\" y=\"20\" width=\"160\" height=\"100\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"150\" y=\"77\" font-size=\"20\" text-anchor=\"middle\" fill=\"currentColor\">40 m²</text><text x=\"60\" y=\"76\" font-size=\"20\" text-anchor=\"end\" fill=\"currentColor\">5 m</text><text x=\"150\" y=\"150\" font-size=\"20\" text-anchor=\"middle\" fill=\"currentColor\">x + 3</text></svg><p>Qual é o valor de x?</p>",
   "alternativas": [
    "8",
    "37",
    "32",
    "5"
   ],
   "correta": 3,
   "resolucao": [
    "Área do retângulo = largura × comprimento: 5(x + 3) = 40.",
    "Dividimos os dois lados por 5: x + 3 = 8.",
    "Tiramos 3: x = 5. O canteiro mede 5 m por 8 m.",
    "<span class=\"ok\">Resposta: D) 5</span>"
   ],
   "erros": {
    "0": "Quem marcou A deu o comprimento do canteiro (x + 3).",
    "1": "Quem marcou B tirou 3 de 40 e esqueceu de dividir pela largura.",
    "2": "Quem marcou C subtraiu 5 e 3 de 40. A área é largura × comprimento."
   }
  },
  {
   "id": "d-9a5-09",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Um pedreiro cobra R$ 120,00 por dia e o ajudante cobra R$ 80,00 por dia. Os dois trabalharam juntos o mesmo número de dias e receberam, ao todo, R$ 1.200,00.</p><p>Quantos dias eles trabalharam?</p>",
   "alternativas": [
    "10",
    "15",
    "6",
    "12"
   ],
   "correta": 2,
   "resolucao": [
    "Em x dias, o pedreiro recebe 120x e o ajudante, 80x.",
    "Total: 120x + 80x = 1.200, ou seja, 200x = 1.200.",
    "x = 1.200 ÷ 200 = 6 dias.",
    "<span class=\"ok\">Resposta: C) 6</span>"
   ],
   "erros": {
    "0": "Quem marcou A dividiu R$ 1.200,00 só pelo valor do pedreiro.",
    "1": "Quem marcou B dividiu R$ 1.200,00 só pelo valor do ajudante.",
    "3": "Quem marcou D usou R$ 100,00 por dia (a média dos dois). Juntos, eles recebem R$ 200,00 por dia."
   }
  },
  {
   "id": "d-9a5-10",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>O segmento AB mede 20 cm. O ponto M divide AB em duas partes, como mostra a figura.</p><svg class=\"fig\" viewBox=\"0 0 500 150\"><line x1=\"30\" y1=\"60\" x2=\"470\" y2=\"60\" stroke=\"currentColor\" stroke-width=\"3\"/><circle class=\"f2\" cx=\"30\" cy=\"60\" r=\"6\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"30\" y=\"90\" font-size=\"18\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">A</text><circle class=\"f2\" cx=\"206\" cy=\"60\" r=\"6\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"206\" y=\"90\" font-size=\"18\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">M</text><circle class=\"f2\" cx=\"470\" cy=\"60\" r=\"6\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"470\" y=\"90\" font-size=\"18\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">B</text><text x=\"118\" y=\"46\" font-size=\"19\" text-anchor=\"middle\" fill=\"currentColor\">x</text><text x=\"338\" y=\"46\" font-size=\"19\" text-anchor=\"middle\" fill=\"currentColor\">x + 4</text><line x1=\"30\" y1=\"125\" x2=\"470\" y2=\"125\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"30\" y1=\"117\" x2=\"30\" y2=\"133\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"470\" y1=\"117\" x2=\"470\" y2=\"133\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"218\" y=\"112\" width=\"64\" height=\"26\" class=\"f4\" stroke=\"none\"/><text x=\"250\" y=\"131\" font-size=\"18\" text-anchor=\"middle\" fill=\"currentColor\">20 cm</text></svg><p>Quanto mede o segmento MB?</p>",
   "alternativas": [
    "8 cm",
    "12 cm",
    "10 cm",
    "14 cm"
   ],
   "correta": 1,
   "resolucao": [
    "AM + MB = AB: x + (x + 4) = 20.",
    "2x + 4 = 20, então 2x = 16 e x = 8.",
    "MB = x + 4 = 8 + 4 = 12 cm. Conferindo: 8 + 12 = 20.",
    "<span class=\"ok\">Resposta: B) 12 cm</span>"
   ],
   "erros": {
    "0": "Quem marcou A deu o valor de x, que é a medida de AM.",
    "2": "Quem marcou C dividiu 20 ao meio, mas M não é o ponto médio.",
    "3": "Quem marcou D tomou x = 10 (metade de 20) e somou 4. Mas x + x + 4 = 20 dá x = 8."
   }
  },
  {
   "id": "d-9a5-11",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>O aluguel do ônibus para a excursão custa R$ 600,00 e será dividido igualmente entre os alunos que forem. Cada aluno pagou R$ 25,00.</p><p>Quantos alunos foram à excursão?</p>",
   "alternativas": [
    "24",
    "575",
    "625",
    "15.000"
   ],
   "correta": 0,
   "resolucao": [
    "Com x alunos pagando R$ 25,00 cada, juntam-se 25x reais.",
    "25x = 600.",
    "x = 600 ÷ 25 = 24 alunos. Conferindo: 24 × 25 = 600.",
    "<span class=\"ok\">Resposta: A) 24</span>"
   ],
   "erros": {
    "1": "Quem marcou B subtraiu 600 − 25.",
    "2": "Quem marcou C somou 600 + 25.",
    "3": "Quem marcou D multiplicou 600 × 25."
   }
  },
  {
   "id": "d-9a5-12",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Na quadrilha junina da escola há 36 dançarinos. O número de meninas é o dobro do número de meninos.</p><p>Quantos meninos dançam na quadrilha?</p>",
   "alternativas": [
    "9",
    "12",
    "18",
    "24"
   ],
   "correta": 1,
   "resolucao": [
    "Meninos: x. Meninas: 2x.",
    "Total: x + 2x = 36, ou seja, 3x = 36.",
    "x = 36 ÷ 3 = 12 meninos (e 24 meninas). Conferindo: 12 + 24 = 36.",
    "<span class=\"ok\">Resposta: B) 12</span>"
   ],
   "erros": {
    "2": "Quem marcou C dividiu 36 por 2, como se houvesse tantas meninas quanto meninos.",
    "3": "Quem marcou D calculou o número de meninas."
   }
  },
  {
   "id": "d-9a5-13",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Resolva a equação:</p><p><b>5x − 3 = 2x + 9</b></p>",
   "alternativas": [
    "2",
    "4",
    "9",
    "12"
   ],
   "correta": 1,
   "resolucao": [
    "Tiramos 2x dos dois lados: 3x − 3 = 9.",
    "Somamos 3 aos dois lados: 3x = 12.",
    "Dividimos por 3: x = 4. Conferindo: 5 · 4 − 3 = 17 e 2 · 4 + 9 = 17.",
    "<span class=\"ok\">Resposta: B) 4</span>"
   ],
   "erros": {
    "0": "Quem marcou A tirou 3 em vez de somar: 3x = 9 − 3 = 6.",
    "2": "Quem marcou C tirou 3 do 12 em vez de dividir por 3.",
    "3": "Quem marcou D chegou a 3x = 12, mas esqueceu de dividir por 3."
   }
  },
  {
   "id": "d-9a5-14",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Dois ângulos são suplementares, isto é, a soma deles é 180°. Um mede x e o outro mede 2x + 30°.</p><p>Quanto mede x?</p>",
   "alternativas": [
    "130°",
    "75°",
    "20°",
    "50°"
   ],
   "correta": 3,
   "resolucao": [
    "Soma dos ângulos: x + (2x + 30) = 180.",
    "3x + 30 = 180, então 3x = 150.",
    "x = 50°. O outro ângulo mede 2 · 50 + 30 = 130°. Conferindo: 50 + 130 = 180.",
    "<span class=\"ok\">Resposta: D) 50°</span>"
   ],
   "erros": {
    "0": "Quem marcou A deu a medida do outro ângulo (2x + 30°).",
    "1": "Quem marcou B tirou 30 de 180 e dividiu por 2, esquecendo o ângulo que mede x.",
    "2": "Quem marcou C usou 90° em vez de 180°: esses seriam ângulos complementares."
   }
  },
  {
   "id": "d-9a5-15",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>A soma de dois números pares consecutivos é 50.</p><p>Qual é o <b>menor</b> deles?</p>",
   "alternativas": [
    "25",
    "24",
    "26",
    "48"
   ],
   "correta": 1,
   "resolucao": [
    "Pares consecutivos andam de 2 em 2, como 10 e 12. Se o menor é x, o outro é x + 2.",
    "x + (x + 2) = 50, então 2x + 2 = 50 e 2x = 48.",
    "x = 24. Os números são 24 e 26 (24 + 26 = 50).",
    "<span class=\"ok\">Resposta: B) 24</span>"
   ],
   "erros": {
    "0": "Quem marcou A dividiu 50 por 2, mas 25 não é par.",
    "2": "Quem marcou C deu o maior dos dois números.",
    "3": "Quem marcou D chegou a 2x = 48, mas esqueceu de dividir por 2."
   }
  },
  {
   "id": "d-9a5-16",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Nas duas primeiras provas, Júlia tirou 4 e 7.</p><p>Que nota ela precisa tirar na terceira prova para ficar com média 6?</p>",
   "alternativas": [
    "6",
    "1",
    "7",
    "29"
   ],
   "correta": 2,
   "resolucao": [
    "Média de 3 provas: <span class=\"frac\"><span>4 + 7 + x</span><span>3</span></span> = 6.",
    "Multiplicamos os dois lados por 3: 4 + 7 + x = 18.",
    "11 + x = 18, então x = 7. Conferindo: (4 + 7 + 7) ÷ 3 = 18 ÷ 3 = 6.",
    "<span class=\"ok\">Resposta: C) 7</span>"
   ],
   "erros": {
    "0": "Quem marcou A achou que basta tirar a nota igual à média.",
    "1": "Quem marcou B fez como se fossem só 2 provas: 2 × 6 − 11.",
    "3": "Quem marcou D somou 3 × 6 = 18 com 4 + 7, em vez de subtrair."
   }
  },
  {
   "id": "d-9a5-17",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Resolva a equação:</p><p><b>3(x − 2) = 2x + 5</b></p>",
   "alternativas": [
    "7",
    "−1",
    "2,2",
    "11"
   ],
   "correta": 3,
   "resolucao": [
    "Distribuímos o 3: 3x − 6 = 2x + 5.",
    "Tiramos 2x dos dois lados: x − 6 = 5.",
    "Somamos 6 aos dois lados: x = 11. Conferindo: 3 · (11 − 2) = 27 e 2 · 11 + 5 = 27.",
    "<span class=\"ok\">Resposta: D) 11</span>"
   ],
   "erros": {
    "0": "Quem marcou A multiplicou o 3 só pelo x (3x − 2). O 3 multiplica o x e também o 2.",
    "1": "Quem marcou B na hora de passar o 6 para o outro lado, subtraiu em vez de somar: x = 5 − 6.",
    "2": "Quem marcou C somou 3x com 2x, em vez de subtrair: 5x = 11."
   }
  },
  {
   "id": "d-9a5-18",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>A conta de água custa R$ 18,00 para um consumo de até 10 m³. Cada m³ acima de 10 m³ custa R$ 4,00 a mais. A família de Neide pagou R$ 50,00.</p><p>Quantos m³ de água a família consumiu?</p>",
   "alternativas": [
    "8 m³",
    "12,5 m³",
    "18 m³",
    "28 m³"
   ],
   "correta": 2,
   "resolucao": [
    "Seja x o consumo, em m³. Acima de 10 m³ ficaram x − 10 metros cúbicos, a R$ 4,00 cada um.",
    "Conta: 18 + 4(x − 10) = 50.",
    "4(x − 10) = 32, então x − 10 = 8 e x = 18 m³.",
    "<span class=\"ok\">Resposta: C) 18 m³</span>"
   ],
   "erros": {
    "0": "Quem marcou A calculou só o consumo acima de 10 m³; faltou somar os 10 m³.",
    "1": "Quem marcou B dividiu 50 por 4 e esqueceu a taxa de R$ 18,00.",
    "3": "Quem marcou D somou 18 + 10, misturando reais com metros cúbicos."
   }
  },
  {
   "id": "d-9a5-19",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Um caderno custa o triplo de uma caneta. Comprando 2 cadernos e 5 canetas, Léo gastou R$ 33,00.</p><p>Quanto custa uma caneta?</p>",
   "alternativas": [
    "R$ 3,00",
    "R$ 9,00",
    "R$ 3,30",
    "R$ 6,60"
   ],
   "correta": 0,
   "resolucao": [
    "Caneta: x. Caderno: 3x.",
    "2 cadernos e 5 canetas: 2 · 3x + 5x = 6x + 5x = 11x.",
    "11x = 33, então x = 3. Caneta: R$ 3,00; caderno: R$ 9,00. Conferindo: 2 · 9 + 5 · 3 = 18 + 15 = 33.",
    "<span class=\"ok\">Resposta: A) R$ 3,00</span>"
   ],
   "erros": {
    "1": "Quem marcou B deu o preço do caderno.",
    "2": "Quem marcou C somou 2 + 3 + 5 = 10 e dividiu 33 por 10.",
    "3": "Quem marcou D dividiu 33 por 5, como se só houvesse canetas."
   }
  },
  {
   "id": "d-9a5-20",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>A soma de três números naturais consecutivos é 72.</p><p>Qual é o <b>maior</b> desses números?</p>",
   "alternativas": [
    "23",
    "24",
    "25",
    "26"
   ],
   "correta": 2,
   "resolucao": [
    "Três números consecutivos: x, x + 1 e x + 2.",
    "x + (x + 1) + (x + 2) = 72, ou seja, 3x + 3 = 72.",
    "3x = 69, então x = 23. Os números são 23, 24 e 25 (23 + 24 + 25 = 72).",
    "<span class=\"ok\">Resposta: C) 25</span>"
   ],
   "erros": {
    "0": "Quem marcou A deu o menor número.",
    "1": "Quem marcou B deu o número do meio (72 ÷ 3).",
    "3": "Quem marcou D somou 2 ao número do meio."
   }
  },
  {
   "id": "d-9a5-21",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Hoje, Lia tem o triplo da idade do irmão. Daqui a 5 anos, a soma das idades dos dois será 50 anos.</p><p>Quantos anos Lia tem hoje?</p>",
   "alternativas": [
    "10 anos",
    "15 anos",
    "25 anos",
    "30 anos"
   ],
   "correta": 3,
   "resolucao": [
    "Irmão hoje: x. Lia hoje: 3x.",
    "Daqui a 5 anos, <b>cada um</b> terá 5 anos a mais: (x + 5) + (3x + 5) = 50.",
    "4x + 10 = 50, então 4x = 40 e x = 10. Lia tem 3 · 10 = 30 anos.",
    "Conferindo: daqui a 5 anos, 15 + 35 = 50.",
    "<span class=\"ok\">Resposta: D) 30 anos</span>"
   ],
   "erros": {
    "0": "Quem marcou A deu a idade do irmão.",
    "1": "Quem marcou B deu a idade do irmão daqui a 5 anos.",
    "2": "Quem marcou C tirou 5 anos da idade de Lia."
   }
  },
  {
   "id": "d-9a5-22",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Táxi A: R$ 5,00 fixos + R$ 2,00 por km.<br>Táxi B: R$ 11,00 fixos + R$ 1,50 por km.</p><p>Para qual distância os dois táxis cobram o mesmo preço?</p>",
   "alternativas": [
    "3 km",
    "4 km",
    "6 km",
    "12 km"
   ],
   "correta": 3,
   "resolucao": [
    "Preços: A = 2x + 5 e B = 1,5x + 11, com x em km.",
    "Mesmo preço: 2x + 5 = 1,5x + 11.",
    "0,5x = 6, então x = 6 ÷ 0,5 = 12 km.",
    "Conferindo: A = 24 + 5 = 29 e B = 18 + 11 = 29. No gráfico, é onde as duas retas se cruzam.",
    "<span class=\"ok\">Resposta: D) 12 km</span>"
   ],
   "erros": {
    "0": "Quem marcou A dividiu 6 por 2, o preço por km do táxi A.",
    "1": "Quem marcou B dividiu 6 por 1,5, o preço por km do táxi B.",
    "2": "Quem marcou C esqueceu de dividir por 0,5."
   }
  },
  {
   "id": "d-9a5-23",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Lia gastou <span class=\"frac\"><span>1</span><span>3</span></span> da mesada com lanches e mais R$ 20,00 numa revista. Ainda sobraram R$ 40,00.</p><p>Qual é o valor da mesada de Lia?</p>",
   "alternativas": [
    "R$ 60,00",
    "R$ 90,00",
    "R$ 180,00",
    "R$ 120,00"
   ],
   "correta": 1,
   "resolucao": [
    "Mesada: x. Lanches: <span class=\"frac\"><span>x</span><span>3</span></span>.",
    "x − <span class=\"frac\"><span>x</span><span>3</span></span> − 20 = 40. Como x − <span class=\"frac\"><span>x</span><span>3</span></span> = <span class=\"frac\"><span>2x</span><span>3</span></span>, fica <span class=\"frac\"><span>2x</span><span>3</span></span> − 20 = 40.",
    "<span class=\"frac\"><span>2x</span><span>3</span></span> = 60, então 2x = 180 e x = 90.",
    "Conferindo: <span class=\"frac\"><span>1</span><span>3</span></span> de 90 = 30. E 90 − 30 − 20 = 40.",
    "<span class=\"ok\">Resposta: B) R$ 90,00</span>"
   ],
   "erros": {
    "0": "Quem marcou A somou só 40 + 20 e esqueceu o que ela gastou com lanches.",
    "2": "Quem marcou C achou que R$ 60,00 era <span class=\"frac\"><span>1</span><span>3</span></span> da mesada. Mas R$ 60,00 é o que sobrou depois dos lanches: <span class=\"frac\"><span>2</span><span>3</span></span> da mesada.",
    "3": "Quem marcou D achou que R$ 60,00 era a metade da mesada."
   }
  },
  {
   "id": "d-9a5-24",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>No cofrinho de Caio há 30 moedas, umas de R$ 0,50 e outras de R$ 1,00, num total de R$ 22,00.</p><p>Quantas moedas de R$ 0,50 há no cofrinho?</p>",
   "alternativas": [
    "16",
    "14",
    "15",
    "44"
   ],
   "correta": 0,
   "resolucao": [
    "Moedas de R$ 0,50: x. Moedas de R$ 1,00: 30 − x.",
    "Valor: 0,5x + 1 · (30 − x) = 22.",
    "30 − 0,5x = 22, então 0,5x = 8 e x = 16.",
    "Conferindo: 16 moedas de R$ 0,50 dão R$ 8,00, e 14 moedas de R$ 1,00 dão R$ 14,00. Total: R$ 22,00.",
    "<span class=\"ok\">Resposta: A) 16</span>"
   ],
   "erros": {
    "1": "Quem marcou B deu o número de moedas de R$ 1,00.",
    "2": "Quem marcou C dividiu as 30 moedas ao meio.",
    "3": "Quem marcou D dividiu R$ 22,00 por R$ 0,50, como se todas as moedas fossem de R$ 0,50."
   }
  },
  {
   "id": "d-9a5-25",
   "descritor": "9A5",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Duas cidades ficam a 300 km uma da outra. Ao mesmo tempo, sai um ônibus de cada cidade, um em direção ao outro: um a 60 km/h e o outro a 40 km/h.</p><p>Depois de quanto tempo eles se encontram?</p>",
   "alternativas": [
    "5 h",
    "7,5 h",
    "15 h",
    "3 h"
   ],
   "correta": 3,
   "resolucao": [
    "Em t horas, um ônibus anda 60t quilômetros e o outro, 40t.",
    "Eles se encontram quando, juntos, tiverem percorrido os 300 km: 60t + 40t = 300.",
    "100t = 300, então t = 3 h. Conferindo: 180 km + 120 km = 300 km.",
    "<span class=\"ok\">Resposta: D) 3 h</span>"
   ],
   "erros": {
    "0": "Quem marcou A usou só a velocidade do primeiro ônibus: 300 ÷ 60.",
    "1": "Quem marcou B usou só a velocidade do segundo ônibus: 300 ÷ 40.",
    "2": "Quem marcou C subtraiu as velocidades (60 − 40 = 20). Como um vai em direção ao outro, as distâncias percorridas se somam."
   }
  }
 ]
});
(window.LISTAS = window.LISTAS || []).push({
 "id": "d-9g1",
 "titulo": "Localização, mapas e plano cartesiano",
 "anos": [
  7,
  8,
  9
 ],
 "eixo": "Geometria",
 "descritores": [
  "9G1"
 ],
 "lab": {
  "pagina": "algebra.html",
  "aba": "Função afim (1º grau)"
 },
 "objetivo": "Localizar objetos e descrever deslocamentos em mapas, croquis e no plano cartesiano, usando pontos de referência, direções (norte, sul, leste, oeste, direita, esquerda) e coordenadas.",
 "questoes": [
  {
   "id": "d-9g1-01",
   "descritor": "9G1",
   "tipo": "exemplo",
   "nivel": 1,
   "enunciado": "<p>Observe os pontos na malha.</p><svg class=\"fig\" viewBox=\"0 0 240 210\"><line x1=\"30\" y1=\"180\" x2=\"30\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"60\" y1=\"180\" x2=\"60\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"90\" y1=\"180\" x2=\"90\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"120\" y1=\"180\" x2=\"120\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"150\" y1=\"180\" x2=\"150\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"180\" y1=\"180\" x2=\"180\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"210\" y1=\"180\" x2=\"210\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"180\" x2=\"210\" y2=\"180\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"150\" x2=\"210\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"120\" x2=\"210\" y2=\"120\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"90\" x2=\"210\" y2=\"90\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"60\" x2=\"210\" y2=\"60\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"30\" x2=\"210\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"180\" x2=\"210\" y2=\"180\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"30\" y1=\"180\" x2=\"30\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"224\" y=\"185\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">x</text><text x=\"30\" y=\"20\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">y</text><text x=\"30\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"60\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"90\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"120\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"150\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"180\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">5</text><text x=\"210\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">6</text><text x=\"22\" y=\"185\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"22\" y=\"155\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"22\" y=\"125\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"22\" y=\"95\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"22\" y=\"65\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">4</text><text x=\"22\" y=\"35\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">5</text><circle class=\"f2\" cx=\"60\" cy=\"60\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"69\" y=\"52\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">A</text><circle class=\"f2\" cx=\"150\" cy=\"150\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"159\" y=\"142\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">B</text><circle class=\"f2\" cx=\"180\" cy=\"90\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"189\" y=\"82\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">C</text></svg><p>Quais são as coordenadas do ponto <b>B</b>?</p>",
   "alternativas": [
    "(4; 1)",
    "(1; 4)",
    "(5; 1)",
    "(4; 0)"
   ],
   "correta": 0,
   "resolucao": [
    "Um par ordenado (x; y) é lido sempre na mesma ordem: primeiro o x (horizontal), depois o y (vertical).",
    "Partindo da origem (0; 0), andamos para a direita até ficar embaixo de B: 4 unidades. Então x = 4.",
    "Depois subimos até B: 1 unidade. Então y = 1.",
    "Atenção: (1; 4) é outro ponto, o ponto A. A ordem importa!",
    "<span class=\"ok\">Resposta: A) (4; 1)</span>"
   ],
   "erros": {
    "1": "Quem marcou B trocou a ordem: (1; 4) é o ponto A.",
    "2": "Quem marcou C contou uma unidade a mais na horizontal.",
    "3": "Quem marcou D achou que B está sobre o eixo x."
   }
  },
  {
   "id": "d-9g1-02",
   "descritor": "9G1",
   "tipo": "exemplo",
   "nivel": 2,
   "enunciado": "<p>Os eixos dividem o plano cartesiano em quatro quadrantes, numerados no sentido anti-horário a partir do quadrante de cima, à direita.</p><svg class=\"fig\" viewBox=\"0 0 300 240\"><line x1=\"30\" y1=\"210\" x2=\"30\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"60\" y1=\"210\" x2=\"60\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"90\" y1=\"210\" x2=\"90\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"120\" y1=\"210\" x2=\"120\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"150\" y1=\"210\" x2=\"150\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"180\" y1=\"210\" x2=\"180\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"210\" y1=\"210\" x2=\"210\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"240\" y1=\"210\" x2=\"240\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"270\" y1=\"210\" x2=\"270\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"210\" x2=\"270\" y2=\"210\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"180\" x2=\"270\" y2=\"180\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"150\" x2=\"270\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"120\" x2=\"270\" y2=\"120\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"90\" x2=\"270\" y2=\"90\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"60\" x2=\"270\" y2=\"60\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"30\" x2=\"270\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"120\" x2=\"270\" y2=\"120\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"150\" y1=\"210\" x2=\"150\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"284\" y=\"125\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">x</text><text x=\"150\" y=\"20\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">y</text><text x=\"30\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−4</text><text x=\"60\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−3</text><text x=\"90\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−2</text><text x=\"120\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−1</text><text x=\"150\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"180\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"210\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"240\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"270\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"22\" y=\"215\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">−3</text><text x=\"22\" y=\"185\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">−2</text><text x=\"22\" y=\"155\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">−1</text><text x=\"22\" y=\"125\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"22\" y=\"95\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"22\" y=\"65\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"22\" y=\"35\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">3</text><circle class=\"f2\" cx=\"60\" cy=\"60\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"69\" y=\"52\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">P</text></svg><p>Em qual quadrante está o ponto P(−3; 2)?</p>",
   "alternativas": [
    "1º quadrante",
    "2º quadrante",
    "3º quadrante",
    "4º quadrante"
   ],
   "correta": 1,
   "resolucao": [
    "1º quadrante: em cima, à direita (x positivo e y positivo).",
    "Girando no sentido anti-horário: 2º quadrante em cima, à esquerda (x negativo, y positivo); 3º embaixo, à esquerda (x e y negativos); 4º embaixo, à direita (x positivo, y negativo).",
    "Em P(−3; 2), x = −3 é negativo (esquerda) e y = 2 é positivo (em cima).",
    "Em cima e à esquerda: 2º quadrante.",
    "<span class=\"ok\">Resposta: B) 2º quadrante</span>"
   ],
   "erros": {
    "0": "Quem marcou A olhou só o y, que é positivo.",
    "2": "Quem marcou C olhou só o x, que é negativo.",
    "3": "Quem marcou D numerou os quadrantes no sentido horário."
   }
  },
  {
   "id": "d-9g1-03",
   "descritor": "9G1",
   "tipo": "exemplo",
   "nivel": 1,
   "enunciado": "<p>Veja o croqui (desenho simplificado) do bairro de Tiago. Os quadrados cinza são os quarteirões, e as linhas tracejadas são as ruas.</p><svg class=\"fig\" viewBox=\"0 0 550 290\"><rect class=\"f4\" x=\"49\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"49\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"49\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"119\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"119\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"119\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"189\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"189\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"189\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"259\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"259\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"259\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"329\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"329\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"329\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"28\" x2=\"40\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"180\" y1=\"28\" x2=\"180\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"250\" y1=\"28\" x2=\"250\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"320\" y1=\"28\" x2=\"320\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"390\" y1=\"28\" x2=\"390\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"250\" x2=\"402\" y2=\"250\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"180\" x2=\"402\" y2=\"180\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"110\" x2=\"402\" y2=\"110\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"40\" x2=\"402\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><circle class=\"f2\" cx=\"180\" cy=\"250\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"190\" y=\"276\" font-size=\"16\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">Casa de Tiago</text><circle class=\"f2\" cx=\"180\" cy=\"40\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"190\" y=\"28\" font-size=\"16\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">Praça</text><circle class=\"f2\" cx=\"40\" cy=\"40\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"50\" y=\"28\" font-size=\"16\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">Igreja</text><circle class=\"f2\" cx=\"320\" cy=\"40\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"310\" y=\"28\" font-size=\"16\" text-anchor=\"end\" fill=\"currentColor\" font-weight=\"bold\">Escola</text><circle class=\"f2\" cx=\"390\" cy=\"110\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"380\" y=\"98\" font-size=\"16\" text-anchor=\"end\" fill=\"currentColor\" font-weight=\"bold\">Mercado</text><line x1=\"460\" y1=\"71\" x2=\"460\" y2=\"119\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"436\" y1=\"95\" x2=\"484\" y2=\"95\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"460,65 455,75 465,75\" fill=\"currentColor\"/><text x=\"460\" y=\"59\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">N</text><text x=\"460\" y=\"139\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">S</text><text x=\"496\" y=\"101\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">L</text><text x=\"424\" y=\"101\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">O</text></svg><p>Saindo de casa, Tiago andou 3 quarteirões para o norte e, depois, 2 quarteirões para o leste. Aonde ele chegou?</p>",
   "alternativas": [
    "Praça",
    "Igreja",
    "Mercado",
    "Escola"
   ],
   "correta": 3,
   "resolucao": [
    "A rosa dos ventos mostra as direções: norte (N) para cima, sul (S) para baixo, leste (L) para a direita e oeste (O) para a esquerda.",
    "Saindo da casa de Tiago, andar 3 quarteirões para o norte é subir 3 quarteirões no desenho. Ele chega à esquina da praça.",
    "Depois, andar 2 quarteirões para o leste é ir 2 quarteirões para a direita.",
    "Ele chega à escola. Atenção: quem vai para o oeste chega à igreja, e quem troca os números (2 para o norte e 3 para o leste) chega ao mercado.",
    "<span class=\"ok\">Resposta: D) Escola</span>"
   ],
   "erros": {
    "0": "Quem marcou A fez só a primeira parte do caminho (3 quarteirões para o norte).",
    "1": "Quem marcou B andou para o oeste (esquerda), e não para o leste (direita).",
    "2": "Quem marcou C trocou os números: andou 2 quarteirões para o norte e 3 para o leste."
   }
  },
  {
   "id": "d-9g1-04",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Qual dos pontos da malha tem coordenadas <b>(−2; −3)</b>?</p><svg class=\"fig\" viewBox=\"0 0 300 300\"><line x1=\"30\" y1=\"270\" x2=\"30\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"60\" y1=\"270\" x2=\"60\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"90\" y1=\"270\" x2=\"90\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"120\" y1=\"270\" x2=\"120\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"150\" y1=\"270\" x2=\"150\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"180\" y1=\"270\" x2=\"180\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"210\" y1=\"270\" x2=\"210\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"240\" y1=\"270\" x2=\"240\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"270\" y1=\"270\" x2=\"270\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"270\" x2=\"270\" y2=\"270\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"240\" x2=\"270\" y2=\"240\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"210\" x2=\"270\" y2=\"210\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"180\" x2=\"270\" y2=\"180\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"150\" x2=\"270\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"120\" x2=\"270\" y2=\"120\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"90\" x2=\"270\" y2=\"90\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"60\" x2=\"270\" y2=\"60\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"30\" x2=\"270\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"150\" x2=\"270\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"150\" y1=\"270\" x2=\"150\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"284\" y=\"155\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">x</text><text x=\"150\" y=\"20\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">y</text><text x=\"30\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−4</text><text x=\"60\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−3</text><text x=\"90\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−2</text><text x=\"120\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−1</text><text x=\"150\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"180\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"210\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"240\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"270\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"22\" y=\"275\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">−4</text><text x=\"22\" y=\"245\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">−3</text><text x=\"22\" y=\"215\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">−2</text><text x=\"22\" y=\"185\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">−1</text><text x=\"22\" y=\"155\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"22\" y=\"125\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"22\" y=\"95\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"22\" y=\"65\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"22\" y=\"35\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">4</text><circle class=\"f2\" cx=\"210\" cy=\"60\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"219\" y=\"52\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">P</text><circle class=\"f2\" cx=\"60\" cy=\"210\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"69\" y=\"202\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">Q</text><circle class=\"f2\" cx=\"90\" cy=\"240\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"99\" y=\"232\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">R</text><circle class=\"f2\" cx=\"210\" cy=\"240\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"219\" y=\"232\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">S</text></svg>",
   "alternativas": [
    "P",
    "Q",
    "R",
    "S"
   ],
   "correta": 2,
   "resolucao": [
    "x = −2: a partir da origem, andamos 2 unidades para a esquerda.",
    "y = −3: depois, descemos 3 unidades.",
    "Chegamos ao ponto R.",
    "<span class=\"ok\">Resposta: C) R</span>"
   ],
   "erros": {
    "0": "Quem marcou A ignorou os sinais: P é (2; 3).",
    "1": "Quem marcou B trocou a ordem de x e y: Q é (−3; −2).",
    "3": "Quem marcou D esqueceu o sinal do x: S é (2; −3)."
   }
  },
  {
   "id": "d-9g1-05",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>No mapa da escola, feito numa malha quadriculada, a cantina fica no ponto (1; 2). Saindo da cantina, Davi andou 3 unidades para a direita e 4 unidades para cima.</p><p>Em que ponto Davi chegou?</p>",
   "alternativas": [
    "(3; 4)",
    "(5; 5)",
    "(4; 6)",
    "(−2; 6)"
   ],
   "correta": 2,
   "resolucao": [
    "Para a direita, o x aumenta: 1 + 3 = 4.",
    "Para cima, o y aumenta: 2 + 4 = 6.",
    "<span class=\"ok\">Resposta: C) (4; 6)</span>"
   ],
   "erros": {
    "0": "Quem marcou A escreveu só o deslocamento, sem partir da cantina.",
    "1": "Quem marcou B somou o 4 no x e o 3 no y.",
    "3": "Quem marcou D andou para a esquerda: 1 − 3 = −2."
   }
  },
  {
   "id": "d-9g1-06",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>O mapa do bairro foi feito numa malha quadriculada. Cada quadrinho é indicado por uma letra e um número, como no jogo de batalha naval.</p><svg class=\"fig\" viewBox=\"0 0 535 455\"><line x1=\"40\" y1=\"40\" x2=\"40\" y2=\"440\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"120\" y1=\"40\" x2=\"120\" y2=\"440\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"200\" y1=\"40\" x2=\"200\" y2=\"440\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"280\" y1=\"40\" x2=\"280\" y2=\"440\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"360\" y1=\"40\" x2=\"360\" y2=\"440\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"440\" y1=\"40\" x2=\"440\" y2=\"440\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"520\" y1=\"40\" x2=\"520\" y2=\"440\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"40\" x2=\"520\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"120\" x2=\"520\" y2=\"120\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"200\" x2=\"520\" y2=\"200\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"280\" x2=\"520\" y2=\"280\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"360\" x2=\"520\" y2=\"360\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"440\" x2=\"520\" y2=\"440\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"80\" y=\"28\" font-size=\"18\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">A</text><text x=\"160\" y=\"28\" font-size=\"18\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">B</text><text x=\"240\" y=\"28\" font-size=\"18\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">C</text><text x=\"320\" y=\"28\" font-size=\"18\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">D</text><text x=\"400\" y=\"28\" font-size=\"18\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">E</text><text x=\"480\" y=\"28\" font-size=\"18\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">F</text><text x=\"26\" y=\"86\" font-size=\"18\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">1</text><text x=\"26\" y=\"166\" font-size=\"18\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">2</text><text x=\"26\" y=\"246\" font-size=\"18\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">3</text><text x=\"26\" y=\"326\" font-size=\"18\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">4</text><text x=\"26\" y=\"406\" font-size=\"18\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">5</text><rect class=\"f1\" x=\"128\" y=\"128\" width=\"64\" height=\"64\" rx=\"6\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"160\" y=\"165\" font-size=\"15\" text-anchor=\"middle\" fill=\"currentColor\">Escola</text><rect class=\"f1\" x=\"368\" y=\"288\" width=\"64\" height=\"64\" rx=\"6\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"400\" y=\"325\" font-size=\"15\" text-anchor=\"middle\" fill=\"currentColor\">Praça</text><rect class=\"f1\" x=\"288\" y=\"368\" width=\"64\" height=\"64\" rx=\"6\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"320\" y=\"405\" font-size=\"15\" text-anchor=\"middle\" fill=\"currentColor\">Igreja</text><rect class=\"f1\" x=\"48\" y=\"288\" width=\"64\" height=\"64\" rx=\"6\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"80\" y=\"325\" font-size=\"15\" text-anchor=\"middle\" fill=\"currentColor\">Posto</text></svg><p>Em que quadrinho fica a praça?</p>",
   "alternativas": [
    "E4",
    "D5",
    "E2",
    "F4"
   ],
   "correta": 0,
   "resolucao": [
    "A letra indica a coluna e o número indica a linha.",
    "A praça está na coluna E (a 5ª da esquerda para a direita) e na linha 4 (a 4ª de cima para baixo).",
    "Quadrinho: E4.",
    "<span class=\"ok\">Resposta: A) E4</span>"
   ],
   "erros": {
    "1": "Quem marcou B trocou a linha com a coluna: usou o 4 para a coluna (D) e o 5 para a linha.",
    "2": "Quem marcou C contou as linhas de baixo para cima, mas os números das linhas crescem de cima para baixo.",
    "3": "Quem marcou D contou uma coluna a mais."
   }
  },
  {
   "id": "d-9g1-07",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Observe os pontos na malha.</p><svg class=\"fig\" viewBox=\"0 0 210 210\"><line x1=\"30\" y1=\"180\" x2=\"30\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"60\" y1=\"180\" x2=\"60\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"90\" y1=\"180\" x2=\"90\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"120\" y1=\"180\" x2=\"120\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"150\" y1=\"180\" x2=\"150\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"180\" y1=\"180\" x2=\"180\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"180\" x2=\"180\" y2=\"180\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"150\" x2=\"180\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"120\" x2=\"180\" y2=\"120\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"90\" x2=\"180\" y2=\"90\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"60\" x2=\"180\" y2=\"60\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"30\" x2=\"180\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"180\" x2=\"180\" y2=\"180\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"30\" y1=\"180\" x2=\"30\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"194\" y=\"185\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">x</text><text x=\"30\" y=\"20\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">y</text><text x=\"30\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"60\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"90\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"120\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"150\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"180\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">5</text><text x=\"22\" y=\"185\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"22\" y=\"155\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"22\" y=\"125\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"22\" y=\"95\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"22\" y=\"65\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">4</text><text x=\"22\" y=\"35\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">5</text><circle class=\"f2\" cx=\"120\" cy=\"180\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"129\" y=\"172\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">A</text><circle class=\"f2\" cx=\"30\" cy=\"90\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"39\" y=\"82\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">B</text><circle class=\"f2\" cx=\"120\" cy=\"90\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"129\" y=\"82\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">C</text><circle class=\"f2\" cx=\"90\" cy=\"150\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"99\" y=\"142\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">D</text></svg><p>Qual ponto tem coordenadas <b>(0; 3)</b>?</p>",
   "alternativas": [
    "A",
    "B",
    "C",
    "D"
   ],
   "correta": 1,
   "resolucao": [
    "Em (0; 3), o x é 0: não andamos nada para a direita. O ponto fica sobre o eixo y.",
    "O y é 3: subimos 3 unidades. Chegamos ao ponto B.",
    "<span class=\"ok\">Resposta: B) B</span>"
   ],
   "erros": {
    "0": "Quem marcou A trocou a ordem dos números: A é o ponto (3; 0).",
    "2": "Quem marcou C escolheu (3; 3). Em (0; 3), o x é zero: o ponto fica sobre o eixo y."
   }
  },
  {
   "id": "d-9g1-08",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>A figura mostra, vista de cima, a sala do 6º ano. Todos os alunos estão sentados olhando para o quadro.</p><svg class=\"fig\" viewBox=\"0 0 472 296\"><rect class=\"f3\" x=\"116\" y=\"12\" width=\"240\" height=\"30\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"236\" y=\"33\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">Quadro</text><rect class=\"f4\" x=\"20\" y=\"70\" width=\"96\" height=\"50\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"68\" y=\"101\" font-size=\"17\" text-anchor=\"middle\" fill=\"currentColor\">Ana</text><rect class=\"f4\" x=\"132\" y=\"70\" width=\"96\" height=\"50\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"180\" y=\"101\" font-size=\"17\" text-anchor=\"middle\" fill=\"currentColor\">Bia</text><rect class=\"f4\" x=\"244\" y=\"70\" width=\"96\" height=\"50\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"292\" y=\"101\" font-size=\"17\" text-anchor=\"middle\" fill=\"currentColor\">Caio</text><rect class=\"f4\" x=\"356\" y=\"70\" width=\"96\" height=\"50\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"404\" y=\"101\" font-size=\"17\" text-anchor=\"middle\" fill=\"currentColor\">Davi</text><rect class=\"f4\" x=\"20\" y=\"142\" width=\"96\" height=\"50\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"68\" y=\"173\" font-size=\"17\" text-anchor=\"middle\" fill=\"currentColor\">Elis</text><rect class=\"f4\" x=\"132\" y=\"142\" width=\"96\" height=\"50\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"180\" y=\"173\" font-size=\"17\" text-anchor=\"middle\" fill=\"currentColor\">Fábio</text><rect class=\"f4\" x=\"244\" y=\"142\" width=\"96\" height=\"50\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"292\" y=\"173\" font-size=\"17\" text-anchor=\"middle\" fill=\"currentColor\">Gil</text><rect class=\"f4\" x=\"356\" y=\"142\" width=\"96\" height=\"50\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"404\" y=\"173\" font-size=\"17\" text-anchor=\"middle\" fill=\"currentColor\">Hana</text><rect class=\"f4\" x=\"20\" y=\"214\" width=\"96\" height=\"50\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"68\" y=\"245\" font-size=\"17\" text-anchor=\"middle\" fill=\"currentColor\">Íris</text><rect class=\"f4\" x=\"132\" y=\"214\" width=\"96\" height=\"50\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"180\" y=\"245\" font-size=\"17\" text-anchor=\"middle\" fill=\"currentColor\">João</text><rect class=\"f4\" x=\"244\" y=\"214\" width=\"96\" height=\"50\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"292\" y=\"245\" font-size=\"17\" text-anchor=\"middle\" fill=\"currentColor\">Kauã</text><rect class=\"f4\" x=\"356\" y=\"214\" width=\"96\" height=\"50\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"404\" y=\"245\" font-size=\"17\" text-anchor=\"middle\" fill=\"currentColor\">Lara</text></svg><p>Quem está sentado imediatamente à <b>direita</b> de Gil?</p>",
   "alternativas": [
    "Fábio",
    "Caio",
    "Kauã",
    "Hana"
   ],
   "correta": 3,
   "resolucao": [
    "Os alunos estão de frente para o quadro, que fica na parte de cima da figura. Para eles, a direita é o lado direito da figura.",
    "Na fileira de Gil, à direita dele está Hana. À esquerda está Fábio, à frente está Caio e atrás está Kauã.",
    "<span class=\"ok\">Resposta: D) Hana</span>"
   ],
   "erros": {
    "0": "Quem marcou A trocou direita e esquerda: Fábio está à esquerda de Gil.",
    "1": "Quem marcou B escolheu quem está à frente de Gil, mais perto do quadro.",
    "2": "Quem marcou C escolheu quem está atrás de Gil."
   }
  },
  {
   "id": "d-9g1-09",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Lucas está de frente para o <b>norte</b>. Ele vira à direita.</p><svg class=\"fig\" viewBox=\"0 0 160 150\"><line x1=\"80\" y1=\"51\" x2=\"80\" y2=\"99\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"56\" y1=\"75\" x2=\"104\" y2=\"75\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"80,45 75,55 85,55\" fill=\"currentColor\"/><text x=\"80\" y=\"39\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">N</text><text x=\"80\" y=\"119\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">S</text><text x=\"116\" y=\"81\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">L</text><text x=\"44\" y=\"81\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">O</text></svg><p>Para que direção ele fica de frente?</p>",
   "alternativas": [
    "Sul",
    "Oeste",
    "Leste",
    "Nordeste"
   ],
   "correta": 2,
   "resolucao": [
    "Na rosa dos ventos, olhando para o norte (para cima), o leste fica à direita e o oeste fica à esquerda.",
    "Virando à direita, Lucas passa a olhar para o leste.",
    "<span class=\"ok\">Resposta: C) Leste</span>"
   ],
   "erros": {
    "0": "Quem marcou A deu meia-volta, em vez de virar à direita.",
    "1": "Quem marcou B virou à esquerda.",
    "3": "Quem marcou D parou no meio do caminho entre o norte e o leste."
   }
  },
  {
   "id": "d-9g1-10",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>Observe o croqui do bairro de Ana.</p><svg class=\"fig\" viewBox=\"0 0 550 290\"><rect class=\"f4\" x=\"49\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"49\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"49\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"119\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"119\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"119\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"189\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"189\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"189\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"259\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"259\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"259\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"329\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"329\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"329\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"28\" x2=\"40\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"180\" y1=\"28\" x2=\"180\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"250\" y1=\"28\" x2=\"250\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"320\" y1=\"28\" x2=\"320\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"390\" y1=\"28\" x2=\"390\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"250\" x2=\"402\" y2=\"250\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"180\" x2=\"402\" y2=\"180\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"110\" x2=\"402\" y2=\"110\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"40\" x2=\"402\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><circle class=\"f2\" cx=\"110\" cy=\"250\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"120\" y=\"276\" font-size=\"16\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">Casa de Ana</text><circle class=\"f2\" cx=\"320\" cy=\"110\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"310\" y=\"98\" font-size=\"16\" text-anchor=\"end\" fill=\"currentColor\" font-weight=\"bold\">Posto de saúde</text><circle class=\"f2\" cx=\"40\" cy=\"110\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"50\" y=\"98\" font-size=\"16\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">Padaria</text><line x1=\"460\" y1=\"71\" x2=\"460\" y2=\"119\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"436\" y1=\"95\" x2=\"484\" y2=\"95\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"460,65 455,75 465,75\" fill=\"currentColor\"/><text x=\"460\" y=\"59\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">N</text><text x=\"460\" y=\"139\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">S</text><text x=\"496\" y=\"101\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">L</text><text x=\"424\" y=\"101\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">O</text></svg><p>Qual caminho leva Ana de casa até o posto de saúde?</p>",
   "alternativas": [
    "3 quarteirões para o oeste e 2 para o norte",
    "2 quarteirões para o leste e 3 para o norte",
    "3 quarteirões para o leste e 2 para o sul",
    "3 quarteirões para o leste e 2 para o norte"
   ],
   "correta": 3,
   "resolucao": [
    "O posto fica à direita (leste) e acima (norte) da casa de Ana.",
    "Contando os quarteirões: da casa até o posto são 3 quarteirões na horizontal, para o leste, e 2 na vertical, para o norte.",
    "<span class=\"ok\">Resposta: D) 3 quarteirões para o leste e 2 para o norte</span>"
   ],
   "erros": {
    "0": "Quem marcou A trocou leste com oeste: o posto fica à direita da casa.",
    "1": "Quem marcou B trocou os números dos dois trechos.",
    "2": "Quem marcou C trocou norte com sul: o posto fica acima da casa no croqui."
   }
  },
  {
   "id": "d-9g1-11",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 1,
   "enunciado": "<p>No croqui, cada quadrado cinza é um quarteirão. Ana só pode andar pelas ruas (linhas tracejadas).</p><svg class=\"fig\" viewBox=\"0 0 480 290\"><rect class=\"f4\" x=\"49\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"49\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"49\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"119\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"119\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"119\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"189\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"189\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"189\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"259\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"259\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"259\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"28\" x2=\"40\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"180\" y1=\"28\" x2=\"180\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"250\" y1=\"28\" x2=\"250\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"320\" y1=\"28\" x2=\"320\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"250\" x2=\"332\" y2=\"250\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"180\" x2=\"332\" y2=\"180\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"110\" x2=\"332\" y2=\"110\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"40\" x2=\"332\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><circle class=\"f2\" cx=\"40\" cy=\"250\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"50\" y=\"276\" font-size=\"16\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">Casa de Ana</text><circle class=\"f2\" cx=\"250\" cy=\"110\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"240\" y=\"98\" font-size=\"16\" text-anchor=\"end\" fill=\"currentColor\" font-weight=\"bold\">Escola</text><line x1=\"390\" y1=\"71\" x2=\"390\" y2=\"119\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"366\" y1=\"95\" x2=\"414\" y2=\"95\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"390,65 385,75 395,75\" fill=\"currentColor\"/><text x=\"390\" y=\"59\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">N</text><text x=\"390\" y=\"139\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">S</text><text x=\"426\" y=\"101\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">L</text><text x=\"354\" y=\"101\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">O</text></svg><p>Qual é o menor número de quarteirões que Ana precisa andar para ir de casa até a escola?</p>",
   "alternativas": [
    "5",
    "3",
    "2",
    "6"
   ],
   "correta": 0,
   "resolucao": [
    "Pelas ruas, não dá para cortar caminho na diagonal: andamos na horizontal e na vertical.",
    "Da casa até a escola: 3 quarteirões para a direita (leste) e 2 para cima (norte).",
    "Total: 3 + 2 = 5 quarteirões. Qualquer caminho que não volta para trás tem esses 5 quarteirões.",
    "<span class=\"ok\">Resposta: A) 5</span>"
   ],
   "erros": {
    "1": "Quem marcou B contou só os quarteirões para o leste.",
    "2": "Quem marcou C contou só os quarteirões para o norte.",
    "3": "Quem marcou D contou as esquinas do caminho (a de saída, a de chegada e as do meio), e não os quarteirões."
   }
  },
  {
   "id": "d-9g1-12",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>O ponto A(3; −2) foi deslocado <b>5 unidades para a esquerda</b> e <b>4 unidades para cima</b>.</p><p>Quais são as novas coordenadas?</p>",
   "alternativas": [
    "(−2; 2)",
    "(8; 2)",
    "(−2; −6)",
    "(−1; 3)"
   ],
   "correta": 0,
   "resolucao": [
    "Para a esquerda, o x diminui: 3 − 5 = −2.",
    "Para cima, o y aumenta: −2 + 4 = 2.",
    "<span class=\"ok\">Resposta: A) (−2; 2)</span>"
   ],
   "erros": {
    "1": "Quem marcou B andou para a direita: 3 + 5 = 8.",
    "2": "Quem marcou C andou para baixo: −2 − 4 = −6.",
    "3": "Quem marcou D trocou os números: tirou 4 do x e somou 5 no y."
   }
  },
  {
   "id": "d-9g1-13",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Os pontos A, B e C são três vértices do retângulo ABCD, com lados sobre as linhas da malha.</p><svg class=\"fig\" viewBox=\"0 0 270 210\"><line x1=\"30\" y1=\"180\" x2=\"30\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"60\" y1=\"180\" x2=\"60\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"90\" y1=\"180\" x2=\"90\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"120\" y1=\"180\" x2=\"120\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"150\" y1=\"180\" x2=\"150\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"180\" y1=\"180\" x2=\"180\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"210\" y1=\"180\" x2=\"210\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"240\" y1=\"180\" x2=\"240\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"180\" x2=\"240\" y2=\"180\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"150\" x2=\"240\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"120\" x2=\"240\" y2=\"120\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"90\" x2=\"240\" y2=\"90\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"60\" x2=\"240\" y2=\"60\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"30\" x2=\"240\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"90\" x2=\"240\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"120\" y1=\"180\" x2=\"120\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"254\" y=\"95\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">x</text><text x=\"120\" y=\"20\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">y</text><text x=\"30\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−3</text><text x=\"60\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−2</text><text x=\"90\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−1</text><text x=\"120\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"150\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"180\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"210\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"240\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"22\" y=\"185\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">−3</text><text x=\"22\" y=\"155\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">−2</text><text x=\"22\" y=\"125\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">−1</text><text x=\"22\" y=\"95\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"22\" y=\"65\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"22\" y=\"35\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">2</text><circle class=\"f2\" cx=\"60\" cy=\"60\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"69\" y=\"52\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">A</text><circle class=\"f2\" cx=\"210\" cy=\"60\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"219\" y=\"52\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">B</text><circle class=\"f2\" cx=\"210\" cy=\"150\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"219\" y=\"142\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">C</text></svg><p>Quais são as coordenadas do vértice D?</p>",
   "alternativas": [
    "(2; −2)",
    "(−2; −2)",
    "(−2; 2)",
    "(−3; −2)"
   ],
   "correta": 1,
   "resolucao": [
    "No retângulo ABCD, o vértice D fica embaixo de A e na mesma altura de C.",
    "Mesmo x de A: x = −2. Mesmo y de C: y = −2.",
    "<span class=\"ok\">Resposta: B) (−2; −2)</span>"
   ],
   "erros": {
    "0": "Quem marcou A esqueceu o sinal do x.",
    "2": "Quem marcou C errou o sinal do y.",
    "3": "Quem marcou D contou uma unidade a mais para a esquerda."
   }
  },
  {
   "id": "d-9g1-14",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Observe o croqui do centro da cidade.</p><svg class=\"fig\" viewBox=\"0 0 480 290\"><rect class=\"f4\" x=\"49\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"49\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"49\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"119\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"119\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"119\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"189\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"189\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"189\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"259\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"259\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"259\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"28\" x2=\"40\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"180\" y1=\"28\" x2=\"180\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"250\" y1=\"28\" x2=\"250\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"320\" y1=\"28\" x2=\"320\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"250\" x2=\"332\" y2=\"250\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"180\" x2=\"332\" y2=\"180\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"110\" x2=\"332\" y2=\"110\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"40\" x2=\"332\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><circle class=\"f2\" cx=\"110\" cy=\"250\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"120\" y=\"276\" font-size=\"16\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">Praça</text><circle class=\"f2\" cx=\"250\" cy=\"110\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"240\" y=\"98\" font-size=\"16\" text-anchor=\"end\" fill=\"currentColor\" font-weight=\"bold\">Escola</text><circle class=\"f2\" cx=\"40\" cy=\"110\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"50\" y=\"98\" font-size=\"16\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">Igreja</text><line x1=\"390\" y1=\"71\" x2=\"390\" y2=\"119\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"366\" y1=\"95\" x2=\"414\" y2=\"95\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"390,65 385,75 395,75\" fill=\"currentColor\"/><text x=\"390\" y=\"59\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">N</text><text x=\"390\" y=\"139\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">S</text><text x=\"426\" y=\"101\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">L</text><text x=\"354\" y=\"101\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">O</text><line x1=\"375\" y1=\"80\" x2=\"405\" y2=\"110\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-opacity=\"0.6\"/><line x1=\"375\" y1=\"110\" x2=\"405\" y2=\"80\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-opacity=\"0.6\"/><text x=\"416\" y=\"73\" font-size=\"14\" text-anchor=\"start\" fill=\"currentColor\">NE</text><text x=\"416\" y=\"131\" font-size=\"14\" text-anchor=\"start\" fill=\"currentColor\">SE</text><text x=\"364\" y=\"131\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">SO</text><text x=\"364\" y=\"73\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">NO</text></svg><p>Em que direção fica a escola em relação à praça?</p>",
   "alternativas": [
    "Noroeste",
    "Sudoeste",
    "Norte",
    "Nordeste"
   ],
   "correta": 3,
   "resolucao": [
    "Partimos da praça e olhamos para a escola.",
    "A escola fica mais para cima (norte) e mais para a direita (leste) que a praça, na mesma medida: 2 quarteirões para cada lado.",
    "Entre o norte e o leste fica o nordeste (NE).",
    "<span class=\"ok\">Resposta: D) Nordeste</span>"
   ],
   "erros": {
    "0": "Quem marcou A trocou leste com oeste: a escola fica à direita da praça.",
    "1": "Quem marcou B deu a direção da praça vista da escola.",
    "2": "Quem marcou C viu só que a escola fica mais acima, mas ela também fica mais à direita."
   }
  },
  {
   "id": "d-9g1-15",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Um robô está no ponto R da malha. Cada seta é um comando para andar 1 unidade: → para a direita, ← para a esquerda, ↑ para cima e ↓ para baixo.</p><svg class=\"fig\" viewBox=\"0 0 240 210\"><line x1=\"30\" y1=\"180\" x2=\"30\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"60\" y1=\"180\" x2=\"60\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"90\" y1=\"180\" x2=\"90\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"120\" y1=\"180\" x2=\"120\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"150\" y1=\"180\" x2=\"150\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"180\" y1=\"180\" x2=\"180\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"210\" y1=\"180\" x2=\"210\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"180\" x2=\"210\" y2=\"180\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"150\" x2=\"210\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"120\" x2=\"210\" y2=\"120\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"90\" x2=\"210\" y2=\"90\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"60\" x2=\"210\" y2=\"60\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"30\" x2=\"210\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"180\" x2=\"210\" y2=\"180\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"30\" y1=\"180\" x2=\"30\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"224\" y=\"185\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">x</text><text x=\"30\" y=\"20\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">y</text><text x=\"30\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"60\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"90\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"120\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"150\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"180\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">5</text><text x=\"210\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">6</text><text x=\"22\" y=\"185\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"22\" y=\"155\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"22\" y=\"125\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"22\" y=\"95\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"22\" y=\"65\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">4</text><text x=\"22\" y=\"35\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">5</text><circle class=\"f2\" cx=\"60\" cy=\"150\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"69\" y=\"142\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">R</text></svg><p>O robô cumpre os comandos <b>→ → → ↑ ↑ ← ↑</b>. Em que ponto ele para?</p>",
   "alternativas": [
    "(4; 4)",
    "(3; 4)",
    "(4; 3)",
    "(2; 3)"
   ],
   "correta": 1,
   "resolucao": [
    "O robô começa em R(1; 1).",
    "Na horizontal: 3 setas → e 1 seta ←. O x vai de 1 para 1 + 3 − 1 = 3.",
    "Na vertical: 3 setas ↑. O y vai de 1 para 1 + 3 = 4.",
    "Ponto final: (3; 4).",
    "<span class=\"ok\">Resposta: B) (3; 4)</span>"
   ],
   "erros": {
    "0": "Quem marcou A esqueceu a seta ←, que faz o robô voltar 1 unidade.",
    "2": "Quem marcou C trocou a ordem dos números do par.",
    "3": "Quem marcou D esqueceu que o robô começa em R(1; 1), e não na origem."
   }
  },
  {
   "id": "d-9g1-16",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Num mapa desenhado no plano cartesiano, a praça está no ponto (2; 3) e a escola está no ponto (−1; 3). Cada unidade do mapa vale 1 quarteirão.</p><p>Para ir da praça até a escola, Pedro deve andar:</p>",
   "alternativas": [
    "1 quarteirão para a esquerda",
    "3 quarteirões para a direita",
    "3 quarteirões para a esquerda",
    "3 quarteirões para cima"
   ],
   "correta": 2,
   "resolucao": [
    "Os dois pontos têm o mesmo y (3): o caminho é na horizontal.",
    "O x vai de 2 até −1: diminui 2 − (−1) = 3 unidades.",
    "x diminuindo quer dizer ir para a esquerda: 3 quarteirões.",
    "<span class=\"ok\">Resposta: C) 3 quarteirões para a esquerda</span>"
   ],
   "erros": {
    "0": "Quem marcou A somou 2 + (−1) = 1, em vez de calcular a diferença entre os x.",
    "1": "Quem marcou B errou o sentido: o x diminui (de 2 para −1), então ele vai para a esquerda.",
    "3": "Quem marcou D mas o y não muda (é 3 nos dois pontos): não há movimento para cima nem para baixo."
   }
  },
  {
   "id": "d-9g1-17",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Observe o croqui do bairro de Bruno.</p><svg class=\"fig\" viewBox=\"0 0 480 290\"><rect class=\"f4\" x=\"49\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"49\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"49\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"119\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"119\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"119\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"189\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"189\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"189\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"259\" y=\"189\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"259\" y=\"119\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect class=\"f4\" x=\"259\" y=\"49\" width=\"52\" height=\"52\" rx=\"4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"28\" x2=\"40\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"180\" y1=\"28\" x2=\"180\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"250\" y1=\"28\" x2=\"250\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"320\" y1=\"28\" x2=\"320\" y2=\"262\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"250\" x2=\"332\" y2=\"250\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"180\" x2=\"332\" y2=\"180\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"110\" x2=\"332\" y2=\"110\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><line x1=\"28\" y1=\"40\" x2=\"332\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\" stroke-opacity=\"0.5\"/><circle class=\"f2\" cx=\"110\" cy=\"250\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"120\" y=\"276\" font-size=\"16\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">Casa de Bruno</text><circle class=\"f2\" cx=\"180\" cy=\"40\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"190\" y=\"28\" font-size=\"16\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">Biblioteca</text><circle class=\"f2\" cx=\"40\" cy=\"40\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"50\" y=\"28\" font-size=\"16\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">Igreja</text><circle class=\"f2\" cx=\"110\" cy=\"110\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"100\" y=\"98\" font-size=\"16\" text-anchor=\"end\" fill=\"currentColor\" font-weight=\"bold\">Praça</text><circle class=\"f2\" cx=\"180\" cy=\"110\" r=\"8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"190\" y=\"136\" font-size=\"16\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">Padaria</text><line x1=\"390\" y1=\"71\" x2=\"390\" y2=\"119\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"366\" y1=\"95\" x2=\"414\" y2=\"95\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"390,65 385,75 395,75\" fill=\"currentColor\"/><text x=\"390\" y=\"59\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">N</text><text x=\"390\" y=\"139\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">S</text><text x=\"426\" y=\"101\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">L</text><text x=\"354\" y=\"101\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">O</text></svg><p>Bruno sai de casa andando para o norte. Anda 2 quarteirões, vira à direita e anda 1 quarteirão. Depois, vira à esquerda e anda mais 1 quarteirão. Aonde ele chega?</p>",
   "alternativas": [
    "Igreja",
    "Praça",
    "Padaria",
    "Biblioteca"
   ],
   "correta": 3,
   "resolucao": [
    "Bruno começa andando para o norte (para cima): 2 quarteirões até a esquina da praça.",
    "Quem anda para o norte e vira à direita passa a andar para o leste. Mais 1 quarteirão: esquina da padaria.",
    "Quem anda para o leste e vira à esquerda volta a andar para o norte. Mais 1 quarteirão: chega à biblioteca.",
    "<span class=\"ok\">Resposta: D) Biblioteca</span>"
   ],
   "erros": {
    "0": "Quem marcou A trocou direita com esquerda nas duas viradas.",
    "1": "Quem marcou B pensou que \"virar à esquerda\" é sempre ir para o oeste. Depois de virar à direita, Bruno está andando para o leste; virando à esquerda, volta a andar para o norte.",
    "2": "Quem marcou C esqueceu o último quarteirão."
   }
  },
  {
   "id": "d-9g1-18",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>O gráfico mostra duas retas.</p><svg class=\"fig\" viewBox=\"0 0 300 330\"><line x1=\"30\" y1=\"300\" x2=\"30\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"60\" y1=\"300\" x2=\"60\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"90\" y1=\"300\" x2=\"90\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"120\" y1=\"300\" x2=\"120\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"150\" y1=\"300\" x2=\"150\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"180\" y1=\"300\" x2=\"180\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"210\" y1=\"300\" x2=\"210\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"240\" y1=\"300\" x2=\"240\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"270\" y1=\"300\" x2=\"270\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"300\" x2=\"270\" y2=\"300\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"270\" x2=\"270\" y2=\"270\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"240\" x2=\"270\" y2=\"240\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"210\" x2=\"270\" y2=\"210\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"180\" x2=\"270\" y2=\"180\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"150\" x2=\"270\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"120\" x2=\"270\" y2=\"120\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"90\" x2=\"270\" y2=\"90\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"60\" x2=\"270\" y2=\"60\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"30\" x2=\"270\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"270\" x2=\"270\" y2=\"270\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"60\" y1=\"300\" x2=\"60\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"284\" y=\"275\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">x</text><text x=\"60\" y=\"20\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">y</text><text x=\"30\" y=\"320\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−1</text><text x=\"60\" y=\"320\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"90\" y=\"320\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"120\" y=\"320\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"150\" y=\"320\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"180\" y=\"320\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"210\" y=\"320\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">5</text><text x=\"240\" y=\"320\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">6</text><text x=\"270\" y=\"320\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">7</text><text x=\"22\" y=\"305\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">−1</text><text x=\"22\" y=\"275\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"22\" y=\"245\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"22\" y=\"215\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"22\" y=\"185\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"22\" y=\"155\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">4</text><text x=\"22\" y=\"125\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">5</text><text x=\"22\" y=\"95\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">6</text><text x=\"22\" y=\"65\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">7</text><text x=\"22\" y=\"35\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"30\" y1=\"270\" x2=\"270\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"30\" y1=\"30\" x2=\"270\" y2=\"270\" stroke=\"currentColor\" stroke-width=\"3\"/></svg><p>Em que ponto as duas retas se cruzam?</p>",
   "alternativas": [
    "(3; 4)",
    "(4; 3)",
    "(0; 1)",
    "(7; 0)"
   ],
   "correta": 0,
   "resolucao": [
    "Seguimos as duas retas até o ponto em que elas se encontram.",
    "Desse ponto, descemos até o eixo x: x = 3. Andamos na horizontal até o eixo y: y = 4.",
    "Conferindo: a reta que sobe passa por (0; 1), (1; 2), (2; 3), (3; 4); a reta que desce passa por (0; 7), (1; 6), (2; 5), (3; 4).",
    "<span class=\"ok\">Resposta: A) (3; 4)</span>"
   ],
   "erros": {
    "1": "Quem marcou B trocou a ordem dos números do par: primeiro vem o x.",
    "2": "Quem marcou C deu o ponto em que uma das retas corta o eixo y.",
    "3": "Quem marcou D deu o ponto em que uma das retas corta o eixo x."
   }
  },
  {
   "id": "d-9g1-19",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 2,
   "enunciado": "<p>Observe os pontos A(4; −2), B(−2; 4), C(−3; −2) e D(4; 1).</p><p>Quais deles estão numa mesma reta paralela ao eixo x (reta horizontal)?</p>",
   "alternativas": [
    "A e D",
    "A e B",
    "B e D",
    "A e C"
   ],
   "correta": 3,
   "resolucao": [
    "Numa reta horizontal (paralela ao eixo x), todos os pontos estão na mesma altura: têm o mesmo y.",
    "A(4; −2) e C(−3; −2) têm y = −2.",
    "A(4; −2) e D(4; 1) têm o mesmo x: estão numa reta vertical.",
    "<span class=\"ok\">Resposta: D) A e C</span>"
   ],
   "erros": {
    "0": "Quem marcou A escolheu pontos com o mesmo x: eles estão numa reta vertical.",
    "1": "Quem marcou B viu os mesmos números (4 e −2), mas em ordem trocada: são pontos diferentes.",
    "2": "Quem marcou C não comparou as coordenadas y dos pontos."
   }
  },
  {
   "id": "d-9g1-20",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Imagine que o eixo x é um espelho. Qual é o ponto simétrico de P(4; −3) em relação ao eixo x?</p>",
   "alternativas": [
    "(−4; −3)",
    "(−4; 3)",
    "(−3; 4)",
    "(4; 3)"
   ],
   "correta": 3,
   "resolucao": [
    "Na reflexão no eixo x, o ponto passa para o outro lado do eixo horizontal, à mesma distância dele.",
    "O x não muda (continua 4) e o y troca de sinal (−3 vira 3).",
    "<span class=\"ok\">Resposta: D) (4; 3)</span>"
   ],
   "erros": {
    "0": "Quem marcou A achou o simétrico em relação ao eixo y.",
    "1": "Quem marcou B trocou os dois sinais: esse é o simétrico em relação à origem.",
    "2": "Quem marcou C trocou a ordem dos números."
   }
  },
  {
   "id": "d-9g1-21",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Cada quadradinho da malha tem 1 cm de lado. Qual é a área do triângulo ABC?</p><svg class=\"fig\" viewBox=\"0 0 270 240\"><line x1=\"30\" y1=\"210\" x2=\"30\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"60\" y1=\"210\" x2=\"60\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"90\" y1=\"210\" x2=\"90\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"120\" y1=\"210\" x2=\"120\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"150\" y1=\"210\" x2=\"150\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"180\" y1=\"210\" x2=\"180\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"210\" y1=\"210\" x2=\"210\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"240\" y1=\"210\" x2=\"240\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"210\" x2=\"240\" y2=\"210\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"180\" x2=\"240\" y2=\"180\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"150\" x2=\"240\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"120\" x2=\"240\" y2=\"120\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"90\" x2=\"240\" y2=\"90\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"60\" x2=\"240\" y2=\"60\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"30\" x2=\"240\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><polygon class=\"f4\" points=\"60,180 210,180 210,60\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"30\" y1=\"150\" x2=\"240\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"150\" y1=\"210\" x2=\"150\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"254\" y=\"155\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">x</text><text x=\"150\" y=\"20\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">y</text><text x=\"30\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−4</text><text x=\"60\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−3</text><text x=\"90\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−2</text><text x=\"120\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−1</text><text x=\"150\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"180\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"210\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"240\" y=\"230\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"22\" y=\"215\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">−2</text><text x=\"22\" y=\"185\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">−1</text><text x=\"22\" y=\"155\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"22\" y=\"125\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"22\" y=\"95\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"22\" y=\"65\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"22\" y=\"35\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">4</text><circle class=\"f2\" cx=\"60\" cy=\"180\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"40\" y=\"202\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">A</text><circle class=\"f2\" cx=\"210\" cy=\"180\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"219\" y=\"202\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">B</text><circle class=\"f2\" cx=\"210\" cy=\"60\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"219\" y=\"52\" font-size=\"18\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">C</text></svg>",
   "alternativas": [
    "20 cm²",
    "15 cm²",
    "10 cm²",
    "9 cm²"
   ],
   "correta": 2,
   "resolucao": [
    "A base AB está na horizontal: de x = −3 até x = 2 são 5 cm.",
    "A altura BC está na vertical: de y = −1 até y = 3 são 4 cm.",
    "O triângulo tem um ângulo reto em B. Área = base × altura ÷ 2 = 5 × 4 ÷ 2 = 10 cm².",
    "<span class=\"ok\">Resposta: C) 10 cm²</span>"
   ],
   "erros": {
    "0": "Quem marcou A esqueceu de dividir por 2.",
    "1": "Quem marcou B contou os pontos da malha em vez dos espaços: 6 × 5 ÷ 2 = 15.",
    "3": "Quem marcou D somou base e altura."
   }
  },
  {
   "id": "d-9g1-22",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>O gráfico mostra a reta de uma função afim f(x) = ax + b. Os pontos marcados estão sobre a reta.</p><svg class=\"fig\" viewBox=\"0 0 210 300\"><line x1=\"30\" y1=\"270\" x2=\"30\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"60\" y1=\"270\" x2=\"60\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"90\" y1=\"270\" x2=\"90\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"120\" y1=\"270\" x2=\"120\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"150\" y1=\"270\" x2=\"150\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"180\" y1=\"270\" x2=\"180\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"270\" x2=\"180\" y2=\"270\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"240\" x2=\"180\" y2=\"240\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"210\" x2=\"180\" y2=\"210\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"180\" x2=\"180\" y2=\"180\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"150\" x2=\"180\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"120\" x2=\"180\" y2=\"120\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"90\" x2=\"180\" y2=\"90\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"60\" x2=\"180\" y2=\"60\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"30\" x2=\"180\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"240\" x2=\"180\" y2=\"240\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"60\" y1=\"270\" x2=\"60\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"194\" y=\"245\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">x</text><text x=\"60\" y=\"20\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">y</text><text x=\"30\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−1</text><text x=\"60\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"90\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"120\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"150\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"180\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"22\" y=\"275\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">−1</text><text x=\"22\" y=\"245\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"22\" y=\"215\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"22\" y=\"185\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"22\" y=\"155\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"22\" y=\"125\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">4</text><text x=\"22\" y=\"95\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">5</text><text x=\"22\" y=\"65\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">6</text><text x=\"22\" y=\"35\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">7</text><line x1=\"30\" y1=\"270\" x2=\"150\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"3\"/><circle class=\"f2\" cx=\"60\" cy=\"210\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle class=\"f2\" cx=\"120\" cy=\"90\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg><p>Qual é a lei dessa função?</p>",
   "alternativas": [
    "f(x) = x + 2",
    "f(x) = 2x + 1",
    "f(x) = 2x − 1",
    "f(x) = <span class=\"frac\"><span>1</span><span>2</span></span>x + 1"
   ],
   "correta": 1,
   "resolucao": [
    "<b>b</b> é o valor de y onde a reta corta o eixo y. A reta passa por (0; 1), então b = 1.",
    "<b>a</b> é a taxa de variação: quanto o y muda quando o x aumenta 1.",
    "De (0; 1) até (2; 5), o x aumentou 2 e o y aumentou 4. a = 4 ÷ 2 = 2.",
    "Lei: f(x) = 2x + 1. Conferindo: f(2) = 2 · 2 + 1 = 5.",
    "<span class=\"ok\">Resposta: B) f(x) = 2x + 1</span>"
   ],
   "erros": {
    "0": "Quem marcou A trocou o a com o b.",
    "2": "Quem marcou C errou o sinal de b: a reta corta o eixo y acima da origem.",
    "3": "Quem marcou D dividiu ao contrário: variação de x ÷ variação de y."
   }
  },
  {
   "id": "d-9g1-23",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Observe o gráfico da função afim. Os pontos marcados estão sobre a reta.</p><svg class=\"fig\" viewBox=\"0 0 210 300\"><line x1=\"30\" y1=\"270\" x2=\"30\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"60\" y1=\"270\" x2=\"60\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"90\" y1=\"270\" x2=\"90\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"120\" y1=\"270\" x2=\"120\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"150\" y1=\"270\" x2=\"150\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"180\" y1=\"270\" x2=\"180\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"270\" x2=\"180\" y2=\"270\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"240\" x2=\"180\" y2=\"240\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"210\" x2=\"180\" y2=\"210\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"180\" x2=\"180\" y2=\"180\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"150\" x2=\"180\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"120\" x2=\"180\" y2=\"120\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"90\" x2=\"180\" y2=\"90\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"60\" x2=\"180\" y2=\"60\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"30\" x2=\"180\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.2\"/><line x1=\"30\" y1=\"210\" x2=\"180\" y2=\"210\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"60\" y1=\"270\" x2=\"60\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"194\" y=\"215\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">x</text><text x=\"60\" y=\"20\" font-size=\"16\" text-anchor=\"middle\" fill=\"currentColor\">y</text><text x=\"30\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">−1</text><text x=\"60\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"90\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"120\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"150\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"180\" y=\"290\" font-size=\"14\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"22\" y=\"275\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">−2</text><text x=\"22\" y=\"245\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">−1</text><text x=\"22\" y=\"215\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"22\" y=\"185\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"22\" y=\"155\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"22\" y=\"125\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"22\" y=\"95\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">4</text><text x=\"22\" y=\"65\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">5</text><text x=\"22\" y=\"35\" font-size=\"14\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"30\" y1=\"30\" x2=\"150\" y2=\"270\" stroke=\"currentColor\" stroke-width=\"3\"/><circle class=\"f2\" cx=\"60\" cy=\"90\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle class=\"f2\" cx=\"120\" cy=\"210\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg><p>Qual é a lei dessa função?</p>",
   "alternativas": [
    "f(x) = −2x + 4",
    "f(x) = 2x + 4",
    "f(x) = 4x − 2",
    "f(x) = −<span class=\"frac\"><span>1</span><span>2</span></span>x + 4"
   ],
   "correta": 0,
   "resolucao": [
    "A reta corta o eixo y em (0; 4): b = 4.",
    "De (0; 4) até (2; 0), o x aumentou 2 e o y <b>diminuiu</b> 4.",
    "a = −4 ÷ 2 = −2. A reta desce, por isso o a é negativo.",
    "<span class=\"ok\">Resposta: A) f(x) = −2x + 4</span>"
   ],
   "erros": {
    "1": "Quem marcou B esqueceu que a reta desce: o a é negativo.",
    "2": "Quem marcou C trocou os números de lugar.",
    "3": "Quem marcou D dividiu ao contrário: 2 ÷ (−4)."
   }
  },
  {
   "id": "d-9g1-24",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>Um drone parte do ponto (−2; −1) do plano cartesiano. Ele voa 4 unidades para a direita, depois 5 unidades para cima e, por fim, 6 unidades para a esquerda.</p><p>Em que quadrante ele termina?</p>",
   "alternativas": [
    "1º quadrante",
    "3º quadrante",
    "2º quadrante",
    "4º quadrante"
   ],
   "correta": 2,
   "resolucao": [
    "Partida: (−2; −1). 4 para a direita: x = −2 + 4 = 2. Ponto (2; −1).",
    "5 para cima: y = −1 + 5 = 4. Ponto (2; 4).",
    "6 para a esquerda: x = 2 − 6 = −4. Ponto final: (−4; 4).",
    "x negativo e y positivo: 2º quadrante (em cima, à esquerda).",
    "<span class=\"ok\">Resposta: C) 2º quadrante</span>"
   ],
   "erros": {
    "0": "Quem marcou A esqueceu as 6 unidades para a esquerda: parou em (2; 4).",
    "1": "Quem marcou B voou 5 unidades para baixo, e não para cima: parou em (−4; −6).",
    "3": "Quem marcou D trocou a ordem do par final: (4; −4) fica no 4º quadrante, mas o drone parou em (−4; 4)."
   }
  },
  {
   "id": "d-9g1-25",
   "descritor": "9G1",
   "tipo": "pratica",
   "nivel": 3,
   "enunciado": "<p>No mapa de um sítio, desenhado no plano cartesiano, a casa fica em (−3; 2) e o curral, em (5; 2). Seu Zé quer cavar um poço no caminho reto entre a casa e o curral, à mesma distância dos dois.</p><p>Em que ponto deve ficar o poço?</p>",
   "alternativas": [
    "(4; 2)",
    "(1; 2)",
    "(2; 2)",
    "(1; 0)"
   ],
   "correta": 1,
   "resolucao": [
    "A casa e o curral têm o mesmo y (2): o caminho é horizontal, e o poço também terá y = 2.",
    "Distância entre eles: de x = −3 até x = 5 são 5 − (−3) = 8 unidades. A metade é 4.",
    "Partindo da casa: −3 + 4 = 1. O poço fica em (1; 2), a 4 unidades de cada um.",
    "<span class=\"ok\">Resposta: B) (1; 2)</span>"
   ],
   "erros": {
    "0": "Quem marcou A calculou a metade da distância (8 ÷ 2 = 4), mas esqueceu de partir da casa, em x = −3.",
    "2": "Quem marcou C somou −3 + 5 = 2 e esqueceu de dividir por 2.",
    "3": "Quem marcou D pôs o poço no eixo x, mas ele fica no caminho entre a casa e o curral, em y = 2."
   }
  }
 ]
});
