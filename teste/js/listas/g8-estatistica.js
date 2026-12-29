// Listas de exercícios — Fase 3b, grupo g8-estatistica: uma lista por descritor (9N13, 9P1, 9P2, 9P3, 9P4), 25 questões cada.
// Arquivo GERADO por revisao/fontes-listas/gerar-g8-estatistica.js (os gráficos SVG são calculados a partir
// dos dados de cada questão, em escala). Se editar à mão, rode depois:
//   node revisao/testes-listas/verificar-g8-estatistica.js && node revisao/testes-listas/validar.js --fase3b trabalho/js/listas/g8-estatistica.js
(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9n13',
  titulo: 'Números naturais e operações',
  anos: [6, 7],
  eixo: 'Números',
  descritores: ['9N13'],
  lab: { pagina: 'numeros.html', aba: 'Números naturais' },
  objetivo: 'Resolver problemas com números naturais envolvendo as quatro operações, potências e raízes quadradas exatas, expressões numéricas (ordem das operações), problemas de várias etapas, divisão com resto interpretado no contexto, múltiplos e divisores.',
  questoes: [
    {
      id: 'd-9n13-01',
      descritor: '9N13',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>A professora escreveu no quadro a expressão:</p><p><b>5 + 3 × (8 − 2) ÷ 2</b></p><p>Qual é o valor dessa expressão?</p>',
      alternativas: ['24', '23', '14', '11,5'],
      correta: 2,
      resolucao: [
        'Primeiro, resolvemos o que está dentro dos parênteses: 8 − 2 = 6. A expressão fica 5 + 3 × 6 ÷ 2.',
        'Depois, multiplicações e divisões, na ordem em que aparecem (da esquerda para a direita): 3 × 6 = 18 e 18 ÷ 2 = 9.',
        'Por último, adições e subtrações: 5 + 9 = 14.',
        '<span class="ok">Resposta: C) 14</span>'
      ],
      erros: {
        0: 'Quem marcou A fez as contas da esquerda para a direita: 5 + 3 = 8; 8 × 6 = 48; 48 ÷ 2 = 24.',
        1: 'Quem marcou B esqueceu de dividir por 2: 5 + 18 = 23.',
        3: 'Quem marcou D somou antes de dividir: (5 + 18) ÷ 2 = 11,5.'
      }
    },
    {
      id: 'd-9n13-02',
      descritor: '9N13',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>A escola vai levar <b>250 alunos</b> a um passeio no açude. Cada ônibus leva, no máximo, <b>42 alunos</b>.</p><p>Quantos ônibus, no mínimo, são necessários?</p>',
      alternativas: ['5', '6', '40', '7'],
      correta: 1,
      resolucao: [
        'Dividimos 250 por 42: 42 × 5 = 210 e 250 − 210 = 40. Então 250 ÷ 42 dá 5, com resto 40.',
        'Com 5 ônibus cheios, 40 alunos ainda ficariam sem lugar.',
        'É preciso mais um ônibus para esses 40 alunos: 5 + 1 = 6 ônibus. Confira: 6 × 42 = 252, que é maior que 250.',
        '<span class="ok">Resposta: B) 6</span>'
      ],
      erros: {
        0: 'Quem marcou A fez 250 ÷ 42 = 5 e esqueceu os 40 alunos que sobram.',
        2: 'Quem marcou C respondeu com o resto da divisão, que é a quantidade de alunos que sobra.',
        3: 'Quem marcou D contou um ônibus a mais do que o necessário: 6 ônibus já levam até 252 alunos.'
      }
    },
    {
      id: 'd-9n13-03',
      descritor: '9N13',
      tipo: 'exemplo',
      nivel: 3,
      enunciado: '<p>Na feira, Dona Rita comprou <b>3 kg</b> de feijão a <b>R$ 8,00</b> o quilo e <b>2 dúzias</b> de ovos a <b>R$ 9,00</b> a dúzia. Ela pagou com uma nota de <b>R$ 50,00</b>.</p><p>Quanto ela recebeu de troco?</p>',
      alternativas: ['R$ 33,00', 'R$ 42,00', 'R$ 17,00', 'R$ 8,00'],
      correta: 3,
      resolucao: [
        'Feijão: 3 × 8 = R$ 24,00.',
        'Ovos: 2 × 9 = R$ 18,00.',
        'Total da compra: 24 + 18 = R$ 42,00.',
        'Troco: 50 − 42 = R$ 8,00.',
        '<span class="ok">Resposta: D) R$ 8,00</span>'
      ],
      erros: {
        0: 'Quem marcou A usou o preço de 1 kg de feijão e de 1 dúzia de ovos: 50 − 8 − 9 = 33.',
        1: 'Quem marcou B calculou o total da compra (24 + 18 = 42), mas não calculou o troco.',
        2: 'Quem marcou C contou só 1 dúzia de ovos: 50 − 24 − 9 = 17.'
      }
    },
    {
      id: 'd-9n13-04',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Quanto vale a potência <b>2<sup>5</sup></b>?</p>',
      alternativas: ['32', '10', '7', '25'],
      correta: 0,
      resolucao: [
        '2<sup>5</sup> é o 2 multiplicado por ele mesmo 5 vezes: 2 × 2 × 2 × 2 × 2.',
        '2 × 2 = 4; 4 × 2 = 8; 8 × 2 = 16; 16 × 2 = 32.',
        '<span class="ok">Resposta: A) 32</span>'
      ],
      erros: {
        1: 'Quem marcou B multiplicou a base pelo expoente: 2 × 5 = 10.',
        2: 'Quem marcou C somou a base com o expoente: 2 + 5 = 7.',
        3: 'Quem marcou D trocou a base com o expoente e calculou 5<sup>2</sup> = 25.'
      }
    },
    {
      id: 'd-9n13-05',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um terreno quadrado tem <b>144 m²</b> de área.</p><p>Quanto mede cada lado do terreno?</p>',
      alternativas: ['72 m', '36 m', '12 m', '14 m'],
      correta: 2,
      resolucao: [
        'A área do quadrado é lado × lado. Procuramos um número que, multiplicado por ele mesmo, dá 144.',
        'Esse número é a raiz quadrada de 144: <span class="raiz">144</span> = 12, pois 12 × 12 = 144.',
        '<span class="ok">Resposta: C) 12 m</span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu a área por 2.',
        1: 'Quem marcou B dividiu a área por 4, como se fosse o perímetro.',
        3: 'Quem marcou D achou que a raiz quadrada de 144 é 14. Mas 14 × 14 = 196.'
      }
    },
    {
      id: 'd-9n13-06',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Uma mercearia recebeu <b>12 caixas</b> de suco. Cada caixa tem <b>24 garrafinhas</b>.</p><p>Quantas garrafinhas chegaram ao todo?</p>',
      alternativas: ['36', '72', '2.880', '288'],
      correta: 3,
      resolucao: [
        'Cada caixa tem 24 garrafinhas; são 12 caixas iguais: multiplicamos 12 × 24.',
        '12 × 24 = 12 × 20 + 12 × 4 = 240 + 48 = 288.',
        '<span class="ok">Resposta: D) 288</span>'
      ],
      erros: {
        0: 'Quem marcou A somou 12 + 24 em vez de multiplicar.',
        1: 'Quem marcou B na conta armada, esqueceu de deslocar o segundo resultado: somou 48 + 24.',
        2: 'Quem marcou C colocou um zero a mais no resultado.'
      }
    },
    {
      id: 'd-9n13-07',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A biblioteca da escola tinha <b>1.205 livros</b> e doou <b>387</b> para a escola de um sítio vizinho.</p><p>Quantos livros ficaram na biblioteca?</p>',
      alternativas: ['1.182', '818', '828', '1.592'],
      correta: 1,
      resolucao: [
        'Ficaram 1.205 − 387 livros.',
        'Na conta armada é preciso "emprestar": 1.205 = 1.100 + 90 + 15. Então 15 − 7 = 8; 9 − 8 = 1; 11 − 3 = 8 (centenas).',
        'Resultado: 818. Confira: 818 + 387 = 1.205.',
        '<span class="ok">Resposta: B) 818</span>'
      ],
      erros: {
        0: 'Quem marcou A em cada coluna, tirou o algarismo menor do maior (7 − 5, 8 − 0, 3 − 2).',
        2: 'Quem marcou C esqueceu que o 0 das dezenas virou 9 depois do empréstimo.',
        3: 'Quem marcou D somou em vez de subtrair.'
      }
    },
    {
      id: 'd-9n13-08',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Pedro tem <b>336 figurinhas</b> e vai dividi-las igualmente entre <b>8 amigos</b>.</p><p>Quantas figurinhas cada amigo vai receber?</p>',
      alternativas: ['328', '2.688', '42', '402'],
      correta: 2,
      resolucao: [
        '336 ÷ 8: começamos pelas 33 dezenas. 33 ÷ 8 = 4 dezenas (4 × 8 = 32) e sobra 1 dezena.',
        '1 dezena e 6 unidades formam 16; 16 ÷ 8 = 2.',
        'Cada amigo recebe 42 figurinhas. Confira: 42 × 8 = 336.',
        '<span class="ok">Resposta: C) 42</span>'
      ],
      erros: {
        0: 'Quem marcou A subtraiu 336 − 8 em vez de dividir.',
        1: 'Quem marcou B multiplicou 336 × 8 em vez de dividir.',
        3: 'Quem marcou D colocou um zero no meio do quociente sem precisar.'
      }
    },
    {
      id: 'd-9n13-09',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Qual destes números é múltiplo de <b>6</b>?</p>',
      alternativas: ['26', '39', '48', '58'],
      correta: 2,
      resolucao: [
        'Um número é múltiplo de 6 quando é múltiplo de 2 e de 3 ao mesmo tempo.',
        'Múltiplo de 2: é par. Múltiplo de 3: a soma dos algarismos é múltiplo de 3.',
        '48 é par e 4 + 8 = 12, que é múltiplo de 3. De fato, 6 × 8 = 48.',
        '<span class="ok">Resposta: C) 48</span>'
      ],
      erros: {
        0: 'Quem marcou A viu que 26 é par, mas 2 + 6 = 8 não é múltiplo de 3.',
        1: 'Quem marcou B viu que 39 é múltiplo de 3, mas 39 é ímpar.',
        3: 'Quem marcou D viu que 58 é par, mas 5 + 8 = 13 não é múltiplo de 3.'
      }
    },
    {
      id: 'd-9n13-10',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Lia tinha <b>R$ 20,00</b> e comprou <b>4 picolés</b> de <b>R$ 3,00</b> cada.</p><p>Qual expressão calcula quanto dinheiro sobrou, e qual é o resultado?</p>',
      alternativas: ['20 − 4 × 3 = 8', '(20 − 4) × 3 = 48', '20 − 4 + 3 = 19', '20 ÷ 4 × 3 = 15'],
      correta: 0,
      resolucao: [
        'Gasto com os picolés: 4 × 3 = R$ 12,00. Sobra: 20 − 12.',
        'Numa só expressão: 20 − 4 × 3. A multiplicação é feita antes da subtração: 20 − 12 = 8. Sobraram R$ 8,00.',
        '<span class="ok">Resposta: A) 20 − 4 × 3 = 8</span>'
      ],
      erros: {
        1: 'Quem marcou B subtraiu os 4 picolés dos 20 reais, misturando quantidade com dinheiro.',
        2: 'Quem marcou C somou o preço de um picolé em vez de multiplicar pela quantidade.',
        3: 'Quem marcou D dividiu o dinheiro pelo número de picolés, o que não tem sentido aqui.'
      }
    },
    {
      id: 'd-9n13-11',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Quais são <b>todos</b> os divisores de <b>12</b>?</p>',
      alternativas: ['2, 3, 4 e 6', '1, 2, 3, 4, 6, 8 e 12', '12, 24, 36 e 48', '1, 2, 3, 4, 6 e 12'],
      correta: 3,
      resolucao: [
        'Um divisor de 12 é um número que divide 12 sem deixar resto.',
        'Testando: 12 = 1 × 12 = 2 × 6 = 3 × 4. Então os divisores são 1, 2, 3, 4, 6 e 12.',
        '<span class="ok">Resposta: D) 1, 2, 3, 4, 6 e 12</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu que 1 e o próprio 12 também são divisores de 12.',
        1: 'Quem marcou B incluiu o 8, mas 12 ÷ 8 não é uma divisão exata.',
        2: 'Quem marcou C listou múltiplos de 12, e não divisores.'
      }
    },
    {
      id: 'd-9n13-12',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um prédio tem <b>4 andares</b>. Cada andar tem <b>4 apartamentos</b>, e cada apartamento tem <b>4 janelas</b>.</p><p>Quantas janelas há, ao todo, nos apartamentos?</p>',
      alternativas: ['12', '64', '16', '256'],
      correta: 1,
      resolucao: [
        'Apartamentos: 4 andares × 4 apartamentos = 16.',
        'Janelas: 16 × 4 = 64. Em forma de potência: 4 × 4 × 4 = 4<sup>3</sup> = 64.',
        '<span class="ok">Resposta: B) 64</span>'
      ],
      erros: {
        0: 'Quem marcou A somou 4 + 4 + 4 em vez de multiplicar.',
        2: 'Quem marcou C contou só os apartamentos (4 × 4), sem as janelas.',
        3: 'Quem marcou D multiplicou um 4 a mais: 4 × 4 × 4 × 4.'
      }
    },
    {
      id: 'd-9n13-13',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Dona Fátima recolheu <b>200 ovos</b> no galinheiro e vai guardá-los em caixas de <b>12 ovos</b>.</p><p>Quantas caixas ela vai encher e quantos ovos vão sobrar?</p>',
      alternativas: [
        '16 caixas e sobram 6 ovos',
        '17 caixas e não sobra nenhum',
        '15 caixas e sobram 20 ovos',
        '16 caixas e sobram 8 ovos'
      ],
      correta: 3,
      resolucao: [
        '200 ÷ 12: 12 × 16 = 192 e 12 × 17 = 204 (passa de 200).',
        'Então são 16 caixas cheias, com 192 ovos.',
        'Sobram 200 − 192 = 8 ovos, que não completam outra caixa.',
        '<span class="ok">Resposta: D) 16 caixas e sobram 8 ovos</span>'
      ],
      erros: {
        0: 'Quem marcou A fez 200 ÷ 12 na calculadora (16,66…) e leu os decimais como o resto.',
        1: 'Quem marcou B arredondou 16,66… para 17. Mas 17 × 12 = 204, e só há 200 ovos.',
        2: 'Quem marcou C parou a divisão cedo: com 20 ovos ainda dá para encher mais uma caixa.'
      }
    },
    {
      id: 'd-9n13-14',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Qual é o valor de <b>3<sup>2</sup> + 4 × 5 − 10 ÷ 2</b>?</p>',
      alternativas: ['24', '21', '29', '27,5'],
      correta: 0,
      resolucao: [
        'Primeiro a potência: 3<sup>2</sup> = 3 × 3 = 9.',
        'Depois multiplicação e divisão: 4 × 5 = 20 e 10 ÷ 2 = 5.',
        'Por último: 9 + 20 − 5 = 24.',
        '<span class="ok">Resposta: A) 24</span>'
      ],
      erros: {
        1: 'Quem marcou B calculou 3<sup>2</sup> como 3 × 2 = 6.',
        2: 'Quem marcou C esqueceu de subtrair 10 ÷ 2 = 5.',
        3: 'Quem marcou D fez as contas da esquerda para a direita: (9 + 4) × 5 = 65; 65 − 10 = 55; 55 ÷ 2 = 27,5.'
      }
    },
    {
      id: 'd-9n13-15',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A escola comprou <b>15 bolas</b> de <b>R$ 32,00</b> cada e <b>8 redes</b> de <b>R$ 45,00</b> cada.</p><p>Quanto a escola gastou ao todo?</p>',
      alternativas: ['R$ 77,00', 'R$ 736,00', 'R$ 840,00', 'R$ 1.035,00'],
      correta: 2,
      resolucao: [
        'Bolas: 15 × 32 = R$ 480,00.',
        'Redes: 8 × 45 = R$ 360,00.',
        'Total: 480 + 360 = R$ 840,00.',
        '<span class="ok">Resposta: C) R$ 840,00</span>'
      ],
      erros: {
        0: 'Quem marcou A somou só o preço de uma bola e de uma rede.',
        1: 'Quem marcou B juntou bolas e redes (15 + 8 = 23) e multiplicou tudo pelo preço da bola.',
        3: 'Quem marcou D juntou bolas e redes (23) e multiplicou tudo pelo preço da rede.'
      }
    },
    {
      id: 'd-9n13-16',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Quantos múltiplos de <b>7</b> existem entre <b>1 e 50</b>?</p>',
      alternativas: ['8', '7', '6', '43'],
      correta: 1,
      resolucao: [
        'Múltiplos de 7: 7, 14, 21, 28, 35, 42, 49 (o próximo, 56, já passa de 50).',
        'Outra forma: 50 ÷ 7 dá 7 e sobra 1. Então há 7 múltiplos.',
        '<span class="ok">Resposta: B) 7</span>'
      ],
      erros: {
        0: 'Quem marcou A contou também o 56, que passa de 50.',
        2: 'Quem marcou C esqueceu o 49.',
        3: 'Quem marcou D fez 50 − 7 = 43.'
      }
    },
    {
      id: 'd-9n13-17',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Qual é o valor de <b><span class="raiz">81</span> + <span class="raiz">16</span></b>?</p>',
      alternativas: ['97', '48,5', '25', '13'],
      correta: 3,
      resolucao: [
        '<span class="raiz">81</span> = 9, porque 9 × 9 = 81.',
        '<span class="raiz">16</span> = 4, porque 4 × 4 = 16.',
        'Soma: 9 + 4 = 13.',
        '<span class="ok">Resposta: D) 13</span>'
      ],
      erros: {
        0: 'Quem marcou A somou 81 + 16 e não calculou as raízes.',
        1: 'Quem marcou B dividiu cada número por 2: 40,5 + 8. Raiz quadrada não é metade.',
        2: 'Quem marcou C calculou só a primeira raiz: 9 + 16.'
      }
    },
    {
      id: 'd-9n13-18',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Para a quadrilha junina, os <b>100 alunos</b> vão formar filas completas de <b>9 alunos</b> cada. Os que sobrarem vão tocar na banda.</p><p>Quantos alunos vão tocar na banda?</p>',
      alternativas: ['1', '11', '9', '0'],
      correta: 0,
      resolucao: [
        '100 ÷ 9: 9 × 11 = 99 e 9 × 12 = 108 (passa de 100).',
        'São 11 filas completas, com 99 alunos.',
        'Sobra 100 − 99 = 1 aluno, que vai tocar na banda.',
        '<span class="ok">Resposta: A) 1</span>'
      ],
      erros: {
        1: 'Quem marcou B respondeu o número de filas, e não os alunos que sobram.',
        2: 'Quem marcou C respondeu o tamanho de uma fila.',
        3: 'Quem marcou D achou que a divisão de 100 por 9 é exata.'
      }
    },
    {
      id: 'd-9n13-19',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Carla pensou num número. Multiplicou o número por <b>4</b> e somou <b>7</b> ao resultado. Deu <b>43</b>.</p><p>Em que número Carla pensou?</p>',
      alternativas: ['12,5', '144', '9', '179'],
      correta: 2,
      resolucao: [
        'Desfazemos as contas de trás para a frente, com as operações inversas.',
        'Antes de somar 7, o valor era 43 − 7 = 36.',
        'Antes de multiplicar por 4, o número era 36 ÷ 4 = 9. Confira: 9 × 4 + 7 = 43.',
        '<span class="ok">Resposta: C) 9</span>'
      ],
      erros: {
        0: 'Quem marcou A somou 7 em vez de subtrair: (43 + 7) ÷ 4.',
        1: 'Quem marcou B subtraiu 7, mas multiplicou por 4 em vez de dividir.',
        3: 'Quem marcou D fez as contas do enunciado com o 43: 43 × 4 + 7.'
      }
    },
    {
      id: 'd-9n13-20',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Seu Antônio vende <b>25 dúzias</b> de ovos por semana, a <b>R$ 9,00</b> a dúzia. Ele gasta <b>R$ 60,00</b> por semana com ração.</p><p>Quanto ele lucra em <b>4 semanas</b>?</p>',
      alternativas: ['R$ 900,00', 'R$ 660,00', 'R$ 840,00', 'R$ 165,00'],
      correta: 1,
      resolucao: [
        'Venda por semana: 25 × 9 = R$ 225,00.',
        'Lucro por semana: 225 − 60 = R$ 165,00.',
        'Em 4 semanas: 4 × 165 = R$ 660,00.',
        '<span class="ok">Resposta: B) R$ 660,00</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou só o que recebeu nas vendas e não descontou a ração.',
        2: 'Quem marcou C descontou a ração de uma semana só: 900 − 60.',
        3: 'Quem marcou D calculou o lucro de apenas uma semana.'
      }
    },
    {
      id: 'd-9n13-21',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Caio resolveu a expressão <b>100 − [(6 + 4)<sup>2</sup> ÷ 4 + 3 × 5]</b> assim:</p><p>1º passo: 100 − [(36 + 16) ÷ 4 + 15]<br>2º passo: 100 − [52 ÷ 4 + 15]<br>3º passo: 100 − [13 + 15]<br>4º passo: 100 − 28 = 72</p><p>Onde Caio errou, e qual é o resultado certo?</p>',
      alternativas: [
        'Não errou; o resultado é 72',
        'No 4º passo; o certo é 128',
        'No 2º passo; o certo é 82,5',
        'No 1º passo; o certo é 60'
      ],
      correta: 3,
      resolucao: [
        'Primeiro os parênteses: 6 + 4 = 10. Depois a potência: 10<sup>2</sup> = 100. Caio errou aqui: fez 6<sup>2</sup> + 4<sup>2</sup> = 52.',
        'Certo: 100 − [100 ÷ 4 + 15] = 100 − [25 + 15] = 100 − 40 = 60.',
        '<span class="ok">Resposta: D) No 1º passo; o certo é 60</span>'
      ],
      erros: {
        0: 'Quem marcou A não percebeu que (6 + 4)<sup>2</sup> não é igual a 6<sup>2</sup> + 4<sup>2</sup>.',
        1: 'Quem marcou B achou que o erro estava na subtração e somou 100 + 28.',
        2: 'Quem marcou C esqueceu o expoente: (6 + 4) ÷ 4 = 2,5.'
      }
    },
    {
      id: 'd-9n13-22',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>As <b>6 turmas</b> de uma escola, com <b>34 alunos</b> cada, vão a uma excursão em ônibus de <b>45 lugares</b>. Todos irão no menor número possível de ônibus.</p><p>Quantos lugares ficarão vazios ao todo?</p>',
      alternativas: ['21', '24', '66', '5'],
      correta: 0,
      resolucao: [
        'Total de alunos: 6 × 34 = 204.',
        '204 ÷ 45: 45 × 4 = 180 e sobram 24 alunos. São necessários 4 + 1 = 5 ônibus.',
        'Lugares: 5 × 45 = 225. Vazios: 225 − 204 = 21.',
        '<span class="ok">Resposta: A) 21</span>'
      ],
      erros: {
        1: 'Quem marcou B calculou quantos alunos vão no último ônibus (o resto da divisão).',
        2: 'Quem marcou C usou um ônibus para cada turma: 6 × 45 − 204.',
        3: 'Quem marcou D respondeu o número de ônibus.'
      }
    },
    {
      id: 'd-9n13-23',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Uma planta aquática cobre <b>5 m²</b> do açude. A área coberta <b>dobra a cada semana</b>.</p><p>Que área ela vai cobrir daqui a <b>6 semanas</b>?</p>',
      alternativas: ['60 m²', '160 m²', '320 m²', '15.625 m²'],
      correta: 2,
      resolucao: [
        'A cada semana a área é multiplicada por 2: 5 → 10 → 20 → 40 → 80 → 160 → 320.',
        'Com potência: 5 × 2<sup>6</sup> = 5 × 64 = 320 m².',
        '<span class="ok">Resposta: C) 320 m²</span>'
      ],
      erros: {
        0: 'Quem marcou A multiplicou 5 por 2 e por 6. Mas a área dobra 6 vezes seguidas.',
        1: 'Quem marcou B dobrou só 5 vezes.',
        3: 'Quem marcou D calculou 5<sup>6</sup>, multiplicando por 5 em vez de por 2.'
      }
    },
    {
      id: 'd-9n13-24',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>O professor quer dividir os <b>48 alunos</b> do 6º ano em grupos, todos com o mesmo número de alunos, sem sobrar ninguém. Cada grupo deve ter <b>de 5 a 10 alunos</b>.</p><p>Quantas maneiras diferentes ele tem de formar os grupos?</p>',
      alternativas: ['3', '10', '1', '2'],
      correta: 3,
      resolucao: [
        'O tamanho do grupo precisa ser um divisor de 48: 1, 2, 3, 4, 6, 8, 12, 16, 24 e 48.',
        'Entre 5 e 10, só servem 6 e 8: 8 grupos de 6 alunos ou 6 grupos de 8 alunos.',
        'São 2 maneiras.',
        '<span class="ok">Resposta: D) 2</span>'
      ],
      erros: {
        0: 'Quem marcou A contou também grupos de 5, mas 48 ÷ 5 não é exata.',
        1: 'Quem marcou B contou todos os divisores de 48, sem respeitar o limite de 5 a 10 alunos.',
        2: 'Quem marcou C pensou só nos grupos de 6 alunos.'
      }
    },
    {
      id: 'd-9n13-25',
      descritor: '9N13',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Na mercearia, o pacote A tem <b>6 sabonetes</b> por <b>R$ 15,00</b>, e o pacote B tem <b>4 sabonetes</b> por <b>R$ 11,00</b>. Rosa precisa de exatamente <b>12 sabonetes</b>.</p><p>Quanto ela economiza escolhendo o pacote mais vantajoso?</p>',
      alternativas: ['R$ 3,00', 'R$ 4,00', 'R$ 30,00', 'R$ 63,00'],
      correta: 0,
      resolucao: [
        'Com o pacote A: 12 ÷ 6 = 2 pacotes; 2 × 15 = R$ 30,00.',
        'Com o pacote B: 12 ÷ 4 = 3 pacotes; 3 × 11 = R$ 33,00.',
        'Economia escolhendo o A: 33 − 30 = R$ 3,00.',
        '<span class="ok">Resposta: A) R$ 3,00</span>'
      ],
      erros: {
        1: 'Quem marcou B comparou só o preço de um pacote com o outro (15 − 11), sem ver quantos pacotes precisa.',
        2: 'Quem marcou C respondeu o custo com o pacote A, e não a economia.',
        3: 'Quem marcou D somou os custos dos dois jeitos (30 + 33).'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9p1',
  titulo: 'Média, moda e mediana',
  anos: [7, 8, 9],
  eixo: 'Probabilidade e estatística',
  descritores: ['9P1'],
  lab: { pagina: 'dados.html', aba: 'Média, moda e mediana' },
  objetivo: 'Calcular e interpretar média aritmética (simples e ponderada), moda e mediana de um conjunto de dados (listas, tabelas e gráficos), inclusive mediana com número par de dados, e decidir qual medida representa melhor os dados.',
  questoes: [
    {
      id: 'd-9p1-01',
      descritor: '9P1',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>As notas de Lucas nas quatro provas de Matemática foram <b>6, 8, 7 e 9</b>.</p><p>Qual é a média aritmética das notas de Lucas?</p>',
      alternativas: ['30', '7,5', '6', '3'],
      correta: 1,
      resolucao: [
        'A média aritmética é a soma dos valores dividida pela quantidade de valores.',
        'Soma das notas: 6 + 8 + 7 + 9 = 30.',
        'São 4 notas: 30 ÷ 4 = 7,5.',
        'Interpretação: se Lucas tivesse tirado a mesma nota nas quatro provas, com o mesmo total de pontos, essa nota seria 7,5.',
        '<span class="ok">Resposta: B) 7,5</span>'
      ],
      erros: {
        0: 'Quem marcou A somou as notas, mas não dividiu pela quantidade de provas.',
        2: 'Quem marcou C dividiu a soma por 5, e não por 4.',
        3: 'Quem marcou D calculou a diferença entre a maior e a menor nota.'
      }
    },
    {
      id: 'd-9p1-02',
      descritor: '9P1',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>Seis jogadores do time de futsal da escola têm estas idades, em anos:</p><p><b>12, 15, 11, 14, 13 e 19</b></p><p>Qual é a mediana das idades?</p>',
      alternativas: ['14 anos', '12,5 anos', '13 anos', '13,5 anos'],
      correta: 3,
      resolucao: [
        'Primeiro, colocamos as idades em ordem crescente: 11, 12, 13, 14, 15, 19.',
        'São 6 valores (quantidade par): há dois termos centrais, o 3º e o 4º, que são 13 e 14.',
        'A mediana é a média dos dois termos centrais: (13 + 14) ÷ 2 = 13,5.',
        'Compare: a média é 84 ÷ 6 = 14. O 19, bem maior que os outros, "puxa" a média para cima, mas quase não muda a mediana.',
        '<span class="ok">Resposta: D) 13,5 anos</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a média (84 ÷ 6 = 14), e não a mediana.',
        1: 'Quem marcou B não colocou as idades em ordem: pegou os dois valores do meio da lista como ela está (11 e 14).',
        2: 'Quem marcou C pegou só um dos dois termos centrais.'
      }
    },
    {
      id: 'd-9p1-03',
      descritor: '9P1',
      tipo: 'exemplo',
      nivel: 3,
      enunciado: '<p>Na escola de Júlia, a nota final é uma média ponderada: a prova tem <b>peso 3</b> e o trabalho tem <b>peso 2</b>.</p><p>Júlia tirou <b>6</b> na prova e <b>9</b> no trabalho. Qual é a nota final dela?</p>',
      alternativas: ['7,2', '7,5', '36', '18'],
      correta: 0,
      resolucao: [
        'Na média ponderada, cada nota é multiplicada pelo seu peso.',
        'Prova: 6 × 3 = 18. Trabalho: 9 × 2 = 18. Soma: 18 + 18 = 36.',
        'Dividimos pela soma dos pesos, 3 + 2 = 5: 36 ÷ 5 = 7,2.',
        'A média simples (7,5) daria a mesma importância à prova e ao trabalho; com pesos, a prova conta mais.',
        '<span class="ok">Resposta: A) 7,2</span>'
      ],
      erros: {
        1: 'Quem marcou B calculou a média simples, (6 + 9) ÷ 2, sem usar os pesos.',
        2: 'Quem marcou C multiplicou pelos pesos e somou, mas não dividiu pela soma dos pesos.',
        3: 'Quem marcou D multiplicou pelos pesos e somou, mas dividiu por 2 (o número de notas), e não por 5 (a soma dos pesos).'
      }
    },
    {
      id: 'd-9p1-04',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Os números dos calçados de 8 alunos são:</p><p><b>35, 36, 34, 36, 37, 36, 35, 38</b></p><p>Qual é a moda desses números?</p>',
      alternativas: ['3', '38', '36', '35'],
      correta: 2,
      resolucao: [
        'A moda é o valor que mais se repete.',
        'Contando: 34 (1 vez), 35 (2 vezes), 36 (3 vezes), 37 (1 vez), 38 (1 vez). O 36 é o que mais aparece.',
        '<span class="ok">Resposta: C) 36</span>'
      ],
      erros: {
        0: 'Quem marcou A respondeu quantas vezes a moda aparece, e não o valor.',
        1: 'Quem marcou B escolheu o maior número.',
        3: 'Quem marcou D escolheu um número que aparece 2 vezes, mas o 36 aparece mais.'
      }
    },
    {
      id: 'd-9p1-05',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Nos 5 jogos do campeonato da escola, o time do 7º ano marcou <b>2, 0, 3, 1 e 4</b> gols.</p><p>Qual foi a média de gols por jogo?</p>',
      alternativas: ['2', '10', '2,5', '4'],
      correta: 0,
      resolucao: [
        'Total de gols: 2 + 0 + 3 + 1 + 4 = 10.',
        'Foram 5 jogos (o jogo sem gol também conta): 10 ÷ 5 = 2 gols por jogo.',
        '<span class="ok">Resposta: A) 2</span>'
      ],
      erros: {
        1: 'Quem marcou B somou os gols, mas não dividiu pelo número de jogos.',
        2: 'Quem marcou C dividiu por 4, sem contar o jogo em que o time não fez gol.',
        3: 'Quem marcou D escolheu o maior número de gols.'
      }
    },
    {
      id: 'd-9p1-06',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Numa experiência de Ciências, a turma mediu a altura de 7 mudas de feijão, em centímetros:</p><p><b>12, 8, 15, 10, 9, 14, 11</b></p><p>Qual é a mediana das alturas?</p>',
      alternativas: ['10 cm', '7 cm', '15 cm', '11 cm'],
      correta: 3,
      resolucao: [
        'Em ordem crescente: 8, 9, 10, 11, 12, 14, 15.',
        'São 7 valores: o termo central é o 4º, que é 11. A mediana é 11 cm.',
        '<span class="ok">Resposta: D) 11 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A não colocou os valores em ordem: pegou o 4º valor da lista como ela está.',
        1: 'Quem marcou B calculou a diferença entre a maior e a menor altura (15 − 8).',
        2: 'Quem marcou C escolheu a maior altura.'
      }
    },
    {
      id: 'd-9p1-07',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A turma votou no sabor de picolé preferido:</p><table><tr><th>Sabor</th><th>Coco</th><th>Cajá</th><th>Goiaba</th><th>Manga</th></tr><tr><th>Votos</th><td>8</td><td>12</td><td>7</td><td>10</td></tr></table><p>Qual é a moda dessa votação?</p>',
      alternativas: ['12', 'Cajá', 'Manga', 'Goiaba'],
      correta: 1,
      resolucao: [
        'A moda é a resposta que aparece mais vezes, ou seja, o sabor com mais votos.',
        'O maior número de votos é 12, do cajá. A moda é cajá.',
        '<span class="ok">Resposta: B) Cajá</span>'
      ],
      erros: {
        0: 'Quem marcou A respondeu o número de votos. A moda aqui é o sabor.',
        2: 'Quem marcou C escolheu o segundo sabor mais votado.',
        3: 'Quem marcou D escolheu o sabor menos votado.'
      }
    },
    {
      id: 'd-9p1-08',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Num torneio de basquete, a média de pontos de Bia em <b>3 jogos</b> foi de <b>15 pontos</b> por jogo.</p><p>Quantos pontos ela fez, ao todo, nesses 3 jogos?</p>',
      alternativas: ['5', '18', '45', '15'],
      correta: 2,
      resolucao: [
        'Média = total de pontos ÷ número de jogos. Então total = média × número de jogos.',
        'Total: 15 × 3 = 45 pontos.',
        '<span class="ok">Resposta: C) 45</span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu 15 por 3. Mas 15 já é a média.',
        1: 'Quem marcou B somou 15 + 3.',
        3: 'Quem marcou D achou que o total é igual à média.'
      }
    },
    {
      id: 'd-9p1-09',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Uma lista tem <b>9 valores</b>, organizados em ordem crescente.</p><p>A mediana é o valor que ocupa qual posição?</p>',
      alternativas: ['4ª posição', '5ª posição', '9ª posição', '4ª e 5ª posições'],
      correta: 1,
      resolucao: [
        'A mediana fica no meio da lista ordenada: tem a mesma quantidade de valores antes e depois dela.',
        'Com 9 valores: 4 antes, o 5º no meio e 4 depois. A mediana é o 5º valor.',
        '<span class="ok">Resposta: B) 5ª posição</span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu 9 por 2 e arredondou para baixo.',
        2: 'Quem marcou C escolheu o último valor.',
        3: 'Quem marcou D usou a regra das listas com quantidade par de valores.'
      }
    },
    {
      id: 'd-9p1-10',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A escola vai comprar camisas para os jogos internos e anotou o tamanho pedido por cada aluno: P, M, G ou GG.</p><p>Para saber qual tamanho foi o <b>mais pedido</b>, qual medida deve ser usada?</p>',
      alternativas: ['A média', 'A mediana', 'A soma dos pedidos', 'A moda'],
      correta: 3,
      resolucao: [
        'O que se quer saber é o tamanho que mais aparece nos pedidos.',
        'O valor que mais aparece é a moda. Além disso, P, M, G e GG não são números: não dá para calcular a média deles.',
        '<span class="ok">Resposta: D) A moda</span>'
      ],
      erros: {
        0: 'Quem marcou A não dá para somar e dividir tamanhos como P, M e G.',
        1: 'Quem marcou B a mediana mostra o valor do meio, e não o mais pedido.',
        2: 'Quem marcou C a soma diz quantas camisas no total, e não qual tamanho foi o mais pedido.'
      }
    },
    {
      id: 'd-9p1-11',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>O gráfico mostra quantos irmãos têm os alunos de uma turma.</p><svg class="fig" viewBox="0 0 420 260" role="img"><line x1="34" y1="174.4" x2="412" y2="174.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="138.8" x2="412" y2="138.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="103.2" x2="412" y2="103.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="67.6" x2="412" y2="67.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="32" x2="412" y2="32" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="27" y="210" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="27" y="174.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">2</text><text x="27" y="138.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">4</text><text x="27" y="103.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6</text><text x="27" y="67.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">8</text><text x="27" y="32" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">10</text><rect x="50.6" y="138.8" width="42.3" height="71.2" class="f1" stroke="currentColor" stroke-width="2"/><text x="71.8" y="227" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">0</text><rect x="126.2" y="49.8" width="42.3" height="160.2" class="f1" stroke="currentColor" stroke-width="2"/><text x="147.4" y="227" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">1</text><rect x="201.8" y="103.2" width="42.3" height="106.8" class="f1" stroke="currentColor" stroke-width="2"/><text x="223" y="227" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2</text><rect x="277.4" y="156.6" width="42.3" height="53.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="298.6" y="227" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">3</text><rect x="353" y="174.4" width="42.3" height="35.6" class="f1" stroke="currentColor" stroke-width="2"/><text x="374.2" y="227" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">4</text><line x1="34" y1="210" x2="412" y2="210" stroke="currentColor" stroke-width="2"/><line x1="34" y1="210" x2="34" y2="26" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Número de alunos</text><text x="223" y="248" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Número de irmãos</text></svg><p>Qual é a moda do número de irmãos?</p>',
      alternativas: ['1 irmão', '9 irmãos', '4 irmãos', '2 irmãos'],
      correta: 0,
      resolucao: [
        'A moda é o número de irmãos que mais aparece entre os alunos.',
        'A coluna mais alta é a do 1: 9 alunos têm 1 irmão. A moda é 1 irmão.',
        '<span class="ok">Resposta: A) 1 irmão</span>'
      ],
      erros: {
        1: 'Quem marcou B leu a altura da coluna (9 alunos), que é a quantidade de alunos, e não o número de irmãos.',
        2: 'Quem marcou C escolheu o maior número de irmãos do eixo.',
        3: 'Quem marcou D escolheu o número do meio do eixo.'
      }
    },
    {
      id: 'd-9p1-12',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>As temperaturas máximas de uma semana, em °C, foram:</p><p><b>30, 32, 31, 32, 33, 30, 29</b></p><p>Qual é a moda?</p>',
      alternativas: ['32 °C', '31 °C', '30 °C e 32 °C', 'Não há moda'],
      correta: 2,
      resolucao: [
        'Contando: 29 (1 vez), 30 (2 vezes), 31 (1 vez), 32 (2 vezes), 33 (1 vez).',
        'Dois valores empatam como os que mais aparecem: 30 e 32. A lista tem duas modas (é bimodal).',
        '<span class="ok">Resposta: C) 30 °C e 32 °C</span>'
      ],
      erros: {
        0: 'Quem marcou A viu só uma das modas: o 30 também aparece 2 vezes.',
        1: 'Quem marcou B calculou a mediana (o valor do meio da lista ordenada).',
        3: 'Quem marcou D achou que, quando dois valores empatam, não existe moda.'
      }
    },
    {
      id: 'd-9p1-13',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Para passar de ano, Bia precisa de média <b>7</b> nas quatro provas. Nas três primeiras, ela tirou <b>6, 8 e 5</b>.</p><p>Quanto ela precisa tirar na quarta prova para ficar exatamente com média 7?</p>',
      alternativas: ['7', '9', '28', '19'],
      correta: 1,
      resolucao: [
        'Para ter média 7 em 4 provas, a soma das notas tem de ser 7 × 4 = 28.',
        'Nas três primeiras ela somou 6 + 8 + 5 = 19.',
        'Na quarta prova: 28 − 19 = 9.',
        '<span class="ok">Resposta: B) 9</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que a quarta nota deve ser igual à média.',
        2: 'Quem marcou C calculou o total de pontos necessário, e não a nota da quarta prova.',
        3: 'Quem marcou D calculou só a soma das três primeiras notas.'
      }
    },
    {
      id: 'd-9p1-14',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A tabela mostra o número de irmãos dos alunos de um grupo de estudos.</p><table><tr><th>Número de irmãos</th><th>0</th><th>1</th><th>2</th></tr><tr><th>Alunos</th><td>3</td><td>5</td><td>2</td></tr></table><p>Qual é a média de irmãos por aluno?</p>',
      alternativas: ['1', '3', '9', '0,9'],
      correta: 3,
      resolucao: [
        'Total de alunos: 3 + 5 + 2 = 10.',
        'Total de irmãos: 3 × 0 + 5 × 1 + 2 × 2 = 0 + 5 + 4 = 9.',
        'Média: 9 ÷ 10 = 0,9 irmão por aluno.',
        '<span class="ok">Resposta: D) 0,9</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a média de 0, 1 e 2, sem considerar quantos alunos há em cada caso.',
        1: 'Quem marcou B dividiu o total de irmãos (9) por 3.',
        2: 'Quem marcou C calculou o total de irmãos, mas não dividiu pelo número de alunos.'
      }
    },
    {
      id: 'd-9p1-15',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Seis alunos correram 100 metros. Os tempos, em segundos, foram:</p><p><b>15, 12, 18, 14, 20, 11</b></p><p>Qual é a mediana dos tempos?</p>',
      alternativas: ['14,5 s', '15 s', '16 s', '14 s'],
      correta: 0,
      resolucao: [
        'Em ordem crescente: 11, 12, 14, 15, 18, 20.',
        'São 6 valores: os termos centrais são o 3º e o 4º, 14 e 15.',
        'Mediana: (14 + 15) ÷ 2 = 14,5 s.',
        '<span class="ok">Resposta: A) 14,5 s</span>'
      ],
      erros: {
        1: 'Quem marcou B calculou a média (90 ÷ 6).',
        2: 'Quem marcou C não ordenou os tempos: fez a média dos dois valores do meio da lista como ela está (18 e 14).',
        3: 'Quem marcou D pegou só um dos dois termos centrais.'
      }
    },
    {
      id: 'd-9p1-16',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O gráfico mostra a chuva em cada mês, num sítio.</p><svg class="fig" viewBox="0 0 420 260" role="img"><line x1="41" y1="209.3" x2="412" y2="209.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="188.7" x2="412" y2="188.7" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="168" x2="412" y2="168" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="147.3" x2="412" y2="147.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="126.7" x2="412" y2="126.7" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="106" x2="412" y2="106" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="85.3" x2="412" y2="85.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="64.7" x2="412" y2="64.7" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="44" x2="412" y2="44" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="34" y="230" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="34" y="209.3" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="34" y="188.7" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><text x="34" y="168" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">60</text><text x="34" y="147.3" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">80</text><text x="34" y="126.7" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">100</text><text x="34" y="106" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">120</text><text x="34" y="85.3" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">140</text><text x="34" y="64.7" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">160</text><text x="34" y="44" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">180</text><rect x="57.3" y="106" width="41.6" height="124" class="f1" stroke="currentColor" stroke-width="2"/><text x="78.1" y="95" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">120</text><text x="78.1" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Jan</text><rect x="131.5" y="64.7" width="41.6" height="165.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="152.3" y="53.7" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">160</text><text x="152.3" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Fev</text><rect x="205.7" y="188.7" width="41.6" height="41.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="226.5" y="177.7" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">40</text><text x="226.5" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mar</text><rect x="279.9" y="147.3" width="41.6" height="82.7" class="f1" stroke="currentColor" stroke-width="2"/><text x="300.7" y="136.3" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">80</text><text x="300.7" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Abr</text><rect x="354.1" y="168" width="41.6" height="62" class="f1" stroke="currentColor" stroke-width="2"/><text x="374.9" y="157" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">60</text><text x="374.9" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mai</text><line x1="41" y1="230" x2="412" y2="230" stroke="currentColor" stroke-width="2"/><line x1="41" y1="230" x2="41" y2="38" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Chuva (mm)</text></svg><p>Qual é a mediana da quantidade de chuva desses cinco meses?</p>',
      alternativas: ['92 mm', '40 mm', '80 mm', '160 mm'],
      correta: 2,
      resolucao: [
        'Valores do gráfico: 120, 160, 40, 80 e 60.',
        'Em ordem crescente: 40, 60, 80, 120, 160.',
        'São 5 valores: o termo central é o 3º, que é 80. A mediana é 80 mm.',
        '<span class="ok">Resposta: C) 80 mm</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a média (460 ÷ 5), e não a mediana.',
        1: 'Quem marcou B pegou o mês do meio (março) sem colocar os valores em ordem.',
        3: 'Quem marcou D escolheu o mês mais chuvoso.'
      }
    },
    {
      id: 'd-9p1-17',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A média de idade de <b>4 irmãos</b> é <b>10 anos</b>. O pai deles tem <b>40 anos</b>.</p><p>Qual é a média de idade das 5 pessoas juntas?</p>',
      alternativas: ['25 anos', '16 anos', '10 anos', '20 anos'],
      correta: 1,
      resolucao: [
        'Soma das idades dos irmãos: 4 × 10 = 40 anos.',
        'Com o pai: 40 + 40 = 80 anos.',
        'Média das 5 pessoas: 80 ÷ 5 = 16 anos.',
        '<span class="ok">Resposta: B) 16 anos</span>'
      ],
      erros: {
        0: 'Quem marcou A fez a média entre 10 e 40, como se fossem só duas pessoas.',
        2: 'Quem marcou C somou 10 + 40 e dividiu por 5. Mas 10 é a média de 4 irmãos, e não a soma das idades deles.',
        3: 'Quem marcou D dividiu a soma das 5 idades (80) por 4.'
      }
    },
    {
      id: 'd-9p1-18',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O gráfico mostra a temperatura máxima de cada dia de uma semana.</p><svg class="fig" viewBox="0 0 420 260" role="img"><line x1="34" y1="206.8" x2="412" y2="206.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="183.5" x2="412" y2="183.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="160.3" x2="412" y2="160.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="137" x2="412" y2="137" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="113.7" x2="412" y2="113.7" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="90.5" x2="412" y2="90.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="67.3" x2="412" y2="67.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="44" x2="412" y2="44" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="27" y="230" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="27" y="206.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">5</text><text x="27" y="183.5" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">10</text><text x="27" y="160.3" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">15</text><text x="27" y="137" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="27" y="113.7" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">25</text><text x="27" y="90.5" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">30</text><text x="27" y="67.3" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">35</text><text x="27" y="44" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><line x1="34" y1="230" x2="412" y2="230" stroke="currentColor" stroke-width="2"/><line x1="34" y1="230" x2="34" y2="38" stroke="currentColor" stroke-width="2"/><text x="71.8" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Seg</text><text x="147.4" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Ter</text><text x="223" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Qua</text><text x="298.6" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Qui</text><text x="374.2" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Sex</text><polyline points="71.8,113.7 147.4,85.9 223,76.5 298.6,90.5 374.2,85.9" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="71.8" cy="113.7" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="71.8" y="98.7" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">25</text><circle cx="147.4" cy="85.9" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="147.4" y="70.9" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">31</text><circle cx="223" cy="76.5" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="223" y="61.5" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">33</text><circle cx="298.6" cy="90.5" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="298.6" y="75.5" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">30</text><circle cx="374.2" cy="85.9" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="374.2" y="70.9" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">31</text><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Temperatura máxima (°C)</text></svg><p>Qual foi a média das temperaturas máximas?</p>',
      alternativas: ['31 °C', '37,5 °C', '33 °C', '30 °C'],
      correta: 3,
      resolucao: [
        'Valores: 25, 31, 33, 30 e 31.',
        'Soma: 25 + 31 + 33 + 30 + 31 = 150.',
        'São 5 dias: 150 ÷ 5 = 30 °C.',
        '<span class="ok">Resposta: D) 30 °C</span>'
      ],
      erros: {
        0: 'Quem marcou A escolheu a temperatura que mais aparece (moda), e não a média.',
        1: 'Quem marcou B dividiu a soma (150) por 4, e não por 5.',
        2: 'Quem marcou C escolheu a maior temperatura.'
      }
    },
    {
      id: 'd-9p1-19',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Uma lanchonete comprou <b>3 kg</b> de café a <b>R$ 30,00</b> o quilo e mais <b>1 kg</b> a <b>R$ 50,00</b>.</p><p>Qual foi o preço médio do quilo de café comprado?</p>',
      alternativas: ['R$ 35,00', 'R$ 40,00', 'R$ 140,00', 'R$ 80,00'],
      correta: 0,
      resolucao: [
        'Gasto total: 3 × 30 + 1 × 50 = 90 + 50 = R$ 140,00.',
        'Quilos comprados: 3 + 1 = 4 kg.',
        'Preço médio: 140 ÷ 4 = R$ 35,00 o quilo.',
        '<span class="ok">Resposta: A) R$ 35,00</span>'
      ],
      erros: {
        1: 'Quem marcou B fez a média simples de 30 e 50, sem considerar que foram 3 kg de um e 1 kg do outro.',
        2: 'Quem marcou C calculou o total gasto, e não o preço médio do quilo.',
        3: 'Quem marcou D somou os dois preços.'
      }
    },
    {
      id: 'd-9p1-20',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>A tabela mostra os gols do time da escola em cada jogo do campeonato.</p><table><tr><th>Gols no jogo</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>Número de jogos</th><td>5</td><td>2</td><td>1</td><td>2</td></tr></table><p>Qual é a mediana do número de gols por jogo?</p>',
      alternativas: ['2,5', '2', '1', '1,5'],
      correta: 3,
      resolucao: [
        'Foram 5 + 2 + 1 + 2 = 10 jogos. Em ordem: 1, 1, 1, 1, 1, 2, 2, 3, 4, 4.',
        '10 é par: os termos centrais são o 5º e o 6º, que são 1 e 2.',
        'Mediana: (1 + 2) ÷ 2 = 1,5 gol.',
        '<span class="ok">Resposta: D) 1,5</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a mediana de 1, 2, 3 e 4, sem considerar quantos jogos tiveram cada resultado.',
        1: 'Quem marcou B calculou a média (20 gols ÷ 10 jogos).',
        2: 'Quem marcou C escolheu o resultado mais frequente (a moda).'
      }
    },
    {
      id: 'd-9p1-21',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Numa pequena fábrica de redes, <b>4 funcionários</b> ganham <b>R$ 1.500,00</b> cada um e o dono ganha <b>R$ 12.000,00</b>.</p><p>Qual medida representa melhor o salário típico de quem trabalha ali?</p>',
      alternativas: ['A média, R$ 3.600,00', 'A mediana, R$ 1.500,00', 'A média, R$ 6.750,00', 'A moda, R$ 12.000,00'],
      correta: 1,
      resolucao: [
        'Média: (4 × 1.500 + 12.000) ÷ 5 = 18.000 ÷ 5 = R$ 3.600,00. Ninguém ganha perto disso: 4 ganham 1.500 e 1 ganha 12.000.',
        'Mediana: em ordem, 1.500; 1.500; 1.500; 1.500; 12.000. O valor do meio é R$ 1.500,00 (a moda também é 1.500).',
        'Quando há um valor muito diferente dos outros, a mediana representa melhor o valor típico.',
        '<span class="ok">Resposta: B) A mediana, R$ 1.500,00</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a média corretamente, mas ela é "puxada" pelo salário do dono: 4 das 5 pessoas ganham bem menos que isso.',
        2: 'Quem marcou C fez a média só dos dois valores diferentes, (1.500 + 12.000) ÷ 2.',
        3: 'Quem marcou D a moda é o valor que mais se repete, que é 1.500, e não 12.000.'
      }
    },
    {
      id: 'd-9p1-22',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Os <b>31 alunos</b> de uma turma fizeram uma fila em ordem crescente de altura. A mediana das alturas é <b>1,52 m</b>.</p><p>No mínimo, quantos alunos têm altura <b>menor ou igual a 1,52 m</b>?</p>',
      alternativas: ['15', '15,5', '16', '31'],
      correta: 2,
      resolucao: [
        'Com 31 alunos em ordem, a mediana é a altura do aluno do meio: há 15 antes dele e 15 depois. Ele é o 16º.',
        'Os 15 primeiros e o 16º têm altura menor ou igual a 1,52 m. Então, no mínimo, 16 alunos.',
        '<span class="ok">Resposta: C) 16</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu de contar o aluno do meio, que tem 1,52 m.',
        1: 'Quem marcou B dividiu 31 por 2. Mas não existe meio aluno.',
        3: 'Quem marcou D achou que todos têm até 1,52 m.'
      }
    },
    {
      id: 'd-9p1-23',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Na olimpíada da escola, a turma A, com <b>20 alunos</b>, teve média <b>7,0</b>. A turma B, com <b>30 alunos</b>, teve média <b>8,0</b>.</p><p>Qual é a média dos 50 alunos juntos?</p>',
      alternativas: ['7,6', '7,5', '7,4', '15'],
      correta: 0,
      resolucao: [
        'Soma das notas da turma A: 20 × 7 = 140. Da turma B: 30 × 8 = 240.',
        'Soma de todas as notas: 140 + 240 = 380.',
        'Média dos 50 alunos: 380 ÷ 50 = 7,6.',
        '<span class="ok">Resposta: A) 7,6</span>'
      ],
      erros: {
        1: 'Quem marcou B fez a média das duas médias, sem considerar que a turma B tem mais alunos.',
        2: 'Quem marcou C trocou o número de alunos das turmas: (30 × 7 + 20 × 8) ÷ 50.',
        3: 'Quem marcou D somou as duas médias.'
      }
    },
    {
      id: 'd-9p1-24',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>A média de <b>5 números</b> é <b>8</b>. Um deles, o número <b>12</b>, foi retirado da lista.</p><p>Qual é a média dos 4 números que ficaram?</p>',
      alternativas: ['8', '5,6', '5', '7'],
      correta: 3,
      resolucao: [
        'Soma dos 5 números: 5 × 8 = 40.',
        'Sem o 12: 40 − 12 = 28.',
        'Média dos 4 números: 28 ÷ 4 = 7.',
        '<span class="ok">Resposta: D) 7</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que a média não muda quando se tira um número.',
        1: 'Quem marcou B tirou o 12 da soma, mas continuou dividindo por 5.',
        2: 'Quem marcou C multiplicou a média por 4, e não por 5: (32 − 12) ÷ 4 = 5. A soma dos 5 números é 5 × 8.'
      }
    },
    {
      id: 'd-9p1-25',
      descritor: '9P1',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Qual destas listas tem <b>média 6</b>, <b>moda 5</b> e <b>mediana 5</b>?</p>',
      alternativas: ['5, 5, 6, 8', '4, 5, 5, 7, 9', '5, 5, 6, 6, 8', '2, 5, 5, 8, 9'],
      correta: 1,
      resolucao: [
        'Para cada lista, calculamos as três medidas.',
        'Em 4, 5, 5, 7, 9: soma 30 e 30 ÷ 5 = 6 (média); o 5 aparece duas vezes (moda); o valor do meio é 5 (mediana).',
        'As outras listas falham em pelo menos uma das medidas.',
        '<span class="ok">Resposta: B) 4, 5, 5, 7, 9</span>'
      ],
      erros: {
        0: 'Quem marcou A conferiu a média e a moda, mas a mediana é (5 + 6) ÷ 2 = 5,5.',
        2: 'Quem marcou C conferiu a média, mas essa lista tem duas modas (5 e 6) e mediana 6.',
        3: 'Quem marcou D conferiu moda e mediana, mas a média é 29 ÷ 5 = 5,8.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9p2',
  titulo: 'Tabelas e gráficos',
  anos: [6, 7, 8, 9],
  eixo: 'Probabilidade e estatística',
  descritores: ['9P2'],
  lab: { pagina: 'dados.html', aba: 'Tabela ↔ Gráfico' },
  objetivo: 'Associar informações apresentadas em listas e tabelas aos gráficos que as representam (colunas, barras, linhas, setores e pictogramas) e vice-versa, lendo escalas, legendas e proporções.',
  questoes: [
    {
      id: 'd-9p2-01',
      descritor: '9P2',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>A tabela mostra quantas caixas de frutas Seu Raimundo vendeu na feira.</p><table><tr><th>Fruta</th><th>Cajá</th><th>Manga</th><th>Coco</th><th>Limão</th></tr><tr><th>Caixas</th><td>30</td><td>45</td><td>20</td><td>35</td></tr></table><svg class="fig" viewBox="0 0 1004 230" role="img"><g><text x="129" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico I</text><line x1="38" y1="180.6" x2="236" y2="180.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="165.2" x2="236" y2="165.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="149.8" x2="236" y2="149.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="134.4" x2="236" y2="134.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="119" x2="236" y2="119" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="103.6" x2="236" y2="103.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="88.2" x2="236" y2="88.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="72.8" x2="236" y2="72.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="57.4" x2="236" y2="57.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="42" x2="236" y2="42" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="31" y="196" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="31" y="165.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">10</text><text x="31" y="134.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="31" y="103.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">30</text><text x="31" y="72.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><text x="31" y="42" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">50</text><rect x="48.9" y="103.6" width="27.7" height="92.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="62.8" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Cajá</text><rect x="98.4" y="88.2" width="27.7" height="107.8" class="f1" stroke="currentColor" stroke-width="2"/><text x="112.3" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Manga</text><rect x="147.9" y="134.4" width="27.7" height="61.6" class="f1" stroke="currentColor" stroke-width="2"/><text x="161.8" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Coco</text><rect x="197.4" y="57.4" width="27.7" height="138.6" class="f1" stroke="currentColor" stroke-width="2"/><text x="211.3" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Limão</text><line x1="38" y1="196" x2="236" y2="196" stroke="currentColor" stroke-width="2"/><line x1="38" y1="196" x2="38" y2="36" stroke="currentColor" stroke-width="2"/></g><g><text x="379" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico II</text><line x1="288" y1="180.6" x2="486" y2="180.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="165.2" x2="486" y2="165.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="149.8" x2="486" y2="149.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="134.4" x2="486" y2="134.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="119" x2="486" y2="119" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="103.6" x2="486" y2="103.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="88.2" x2="486" y2="88.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="72.8" x2="486" y2="72.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="57.4" x2="486" y2="57.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="42" x2="486" y2="42" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="281" y="196" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="281" y="165.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">10</text><text x="281" y="134.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="281" y="103.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">30</text><text x="281" y="72.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><text x="281" y="42" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">50</text><rect x="298.9" y="103.6" width="27.7" height="92.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="312.8" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Cajá</text><rect x="348.4" y="57.4" width="27.7" height="138.6" class="f1" stroke="currentColor" stroke-width="2"/><text x="362.3" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Manga</text><rect x="397.9" y="119" width="27.7" height="77" class="f1" stroke="currentColor" stroke-width="2"/><text x="411.8" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Coco</text><rect x="447.4" y="88.2" width="27.7" height="107.8" class="f1" stroke="currentColor" stroke-width="2"/><text x="461.3" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Limão</text><line x1="288" y1="196" x2="486" y2="196" stroke="currentColor" stroke-width="2"/><line x1="288" y1="196" x2="288" y2="36" stroke="currentColor" stroke-width="2"/></g><g><text x="629" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico III</text><line x1="538" y1="180.6" x2="736" y2="180.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="165.2" x2="736" y2="165.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="149.8" x2="736" y2="149.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="134.4" x2="736" y2="134.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="119" x2="736" y2="119" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="103.6" x2="736" y2="103.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="88.2" x2="736" y2="88.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="72.8" x2="736" y2="72.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="57.4" x2="736" y2="57.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="42" x2="736" y2="42" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="531" y="196" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="531" y="165.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">10</text><text x="531" y="134.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="531" y="103.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">30</text><text x="531" y="72.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><text x="531" y="42" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">50</text><rect x="548.9" y="103.6" width="27.7" height="92.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="562.8" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Cajá</text><rect x="598.4" y="57.4" width="27.7" height="138.6" class="f1" stroke="currentColor" stroke-width="2"/><text x="612.3" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Manga</text><rect x="647.9" y="134.4" width="27.7" height="61.6" class="f1" stroke="currentColor" stroke-width="2"/><text x="661.8" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Coco</text><rect x="697.4" y="88.2" width="27.7" height="107.8" class="f1" stroke="currentColor" stroke-width="2"/><text x="711.3" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Limão</text><line x1="538" y1="196" x2="736" y2="196" stroke="currentColor" stroke-width="2"/><line x1="538" y1="196" x2="538" y2="36" stroke="currentColor" stroke-width="2"/></g><g><text x="879" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico IV</text><line x1="788" y1="180.6" x2="986" y2="180.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="165.2" x2="986" y2="165.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="149.8" x2="986" y2="149.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="134.4" x2="986" y2="134.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="119" x2="986" y2="119" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="103.6" x2="986" y2="103.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="88.2" x2="986" y2="88.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="72.8" x2="986" y2="72.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="57.4" x2="986" y2="57.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="42" x2="986" y2="42" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="781" y="196" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="781" y="165.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">10</text><text x="781" y="134.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="781" y="103.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">30</text><text x="781" y="72.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><text x="781" y="42" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">50</text><rect x="798.9" y="103.6" width="27.7" height="92.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="812.8" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Cajá</text><rect x="848.4" y="72.8" width="27.7" height="123.2" class="f1" stroke="currentColor" stroke-width="2"/><text x="862.3" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Manga</text><rect x="897.9" y="134.4" width="27.7" height="61.6" class="f1" stroke="currentColor" stroke-width="2"/><text x="911.8" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Coco</text><rect x="947.4" y="88.2" width="27.7" height="107.8" class="f1" stroke="currentColor" stroke-width="2"/><text x="961.3" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Limão</text><line x1="788" y1="196" x2="986" y2="196" stroke="currentColor" stroke-width="2"/><line x1="788" y1="196" x2="788" y2="36" stroke="currentColor" stroke-width="2"/></g></svg><p>Qual gráfico representa os dados da tabela?</p>',
      alternativas: ['Gráfico I', 'Gráfico II', 'Gráfico III', 'Gráfico IV'],
      correta: 2,
      resolucao: [
        'Em cada gráfico, lemos a altura de cada coluna no eixo da esquerda (cada linha da grade vale 5) e comparamos com a tabela.',
        'Gráfico I: manga 35 e limão 45 (trocados). Gráfico II: coco 25 (errado). Gráfico IV: manga 40 (errado).',
        'Gráfico III: cajá 30, manga 45, coco 20 e limão 35, exatamente como na tabela.',
        '<span class="ok">Resposta: C) Gráfico III</span>'
      ],
      erros: {
        0: 'Quem marcou A não conferiu manga e limão: no gráfico I, os valores dos dois estão trocados.',
        1: 'Quem marcou B não conferiu o coco: no gráfico II, a coluna do coco vai até 25, e não até 20.',
        3: 'Quem marcou D não conferiu a manga: no gráfico IV, a coluna da manga vai até 40, e não até 45.'
      }
    },
    {
      id: 'd-9p2-02',
      descritor: '9P2',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>O gráfico mostra quantos alunos foram de bicicleta para a escola em cada dia de uma semana.</p><svg class="fig" viewBox="0 0 420 260" role="img"><line x1="34" y1="210.2" x2="412" y2="210.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="190.4" x2="412" y2="190.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="170.6" x2="412" y2="170.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="150.8" x2="412" y2="150.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="131" x2="412" y2="131" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="111.2" x2="412" y2="111.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="91.4" x2="412" y2="91.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="71.6" x2="412" y2="71.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="51.8" x2="412" y2="51.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="32" x2="412" y2="32" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="27" y="230" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="27" y="190.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">4</text><text x="27" y="150.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">8</text><text x="27" y="111.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">12</text><text x="27" y="71.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">16</text><text x="27" y="32" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><rect x="50.6" y="111.2" width="42.3" height="118.8" class="f1" stroke="currentColor" stroke-width="2"/><text x="71.8" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Seg</text><rect x="126.2" y="71.6" width="42.3" height="158.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="147.4" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Ter</text><rect x="201.8" y="150.8" width="42.3" height="79.2" class="f1" stroke="currentColor" stroke-width="2"/><text x="223" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Qua</text><rect x="277.4" y="91.4" width="42.3" height="138.6" class="f1" stroke="currentColor" stroke-width="2"/><text x="298.6" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Qui</text><rect x="353" y="170.6" width="42.3" height="59.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="374.2" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Sex</text><line x1="34" y1="230" x2="412" y2="230" stroke="currentColor" stroke-width="2"/><line x1="34" y1="230" x2="34" y2="26" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Número de alunos</text></svg><p>Qual lista tem os mesmos dados do gráfico?</p>',
      alternativas: [
        'Seg: 12; Ter: 16; Qua: 8; Qui: 14; Sex: 6',
        'Seg: 12; Ter: 16; Qua: 8; Qui: 16; Sex: 6',
        'Seg: 6; Ter: 14; Qua: 8; Qui: 16; Sex: 12',
        'Seg: 12; Ter: 16; Qua: 8; Qui: 13; Sex: 5'
      ],
      correta: 0,
      resolucao: [
        'Os números do eixo vão de 4 em 4, e há uma linha sem número no meio de cada intervalo: cada linha da grade vale 2 alunos.',
        'Lemos cada coluna, na ordem dos dias: segunda 12, terça 16, quarta 8, quinta 14, sexta 6.',
        'Agora comparamos com as listas: só uma tem exatamente esses valores, cada um no seu dia.',
        '<span class="ok">Resposta: A) Seg: 12; Ter: 16; Qua: 8; Qui: 14; Sex: 6</span>'
      ],
      erros: {
        1: 'Quem marcou B leu a coluna da quinta na mesma altura da coluna da terça; ela vai só até 14.',
        2: 'Quem marcou C leu as colunas da direita para a esquerda, trocando os dias.',
        3: 'Quem marcou D achou que a linha sem número, entre dois números do eixo, vale só 1 a mais. Ela vale 2 a mais.'
      }
    },
    {
      id: 'd-9p2-03',
      descritor: '9P2',
      tipo: 'exemplo',
      nivel: 3,
      enunciado: '<p>A tabela mostra o esporte preferido dos alunos do 8º ano.</p><table><tr><th>Esporte</th><th>Futebol</th><th>Vôlei</th><th>Queimada</th><th>Basquete</th></tr><tr><th>Alunos (%)</th><td>50%</td><td>25%</td><td>15%</td><td>10%</td></tr></table><svg class="fig" viewBox="0 0 1004 186" role="img"><g><text x="129" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico I</text><path d="M 76,108 L 76,44 A 64 64 0 0 1 140,108 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 76,108 L 140,108 A 64 64 0 0 1 76,172 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 76,108 L 76,172 A 64 64 0 0 1 12,108 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 76,108 L 12,108 A 64 64 0 0 1 76,44 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="150" y="58" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="172" y="66" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Futebol</text><rect x="150" y="86" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="172" y="94" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Vôlei</text><rect x="150" y="114" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="172" y="122" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Queimada</text><rect x="150" y="142" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="172" y="150" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Basquete</text></g><g><text x="379" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico II</text><path d="M 326,108 L 326,44 A 64 64 0 0 1 326,172 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 326,108 L 326,172 A 64 64 0 0 1 274.2,145.6 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 326,108 L 274.2,145.6 A 64 64 0 0 1 288.4,56.2 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 326,108 L 288.4,56.2 A 64 64 0 0 1 326,44 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="400" y="58" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="422" y="66" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Futebol</text><rect x="400" y="86" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="422" y="94" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Vôlei</text><rect x="400" y="114" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="422" y="122" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Queimada</text><rect x="400" y="142" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="422" y="150" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Basquete</text></g><g><text x="629" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico III</text><path d="M 576,108 L 576,44 A 64 64 0 0 1 640,108 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 576,108 L 640,108 A 64 64 0 0 1 512,108 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 576,108 L 512,108 A 64 64 0 0 1 538.4,56.2 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 576,108 L 538.4,56.2 A 64 64 0 0 1 576,44 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="650" y="58" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="672" y="66" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Futebol</text><rect x="650" y="86" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="672" y="94" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Vôlei</text><rect x="650" y="114" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="672" y="122" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Queimada</text><rect x="650" y="142" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="672" y="150" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Basquete</text></g><g><text x="879" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico IV</text><path d="M 826,108 L 826,44 A 64 64 0 0 1 826,172 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 826,108 L 826,172 A 64 64 0 0 1 762,108 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 826,108 L 762,108 A 64 64 0 0 1 788.4,56.2 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 826,108 L 788.4,56.2 A 64 64 0 0 1 826,44 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="900" y="58" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="922" y="66" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Futebol</text><rect x="900" y="86" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="922" y="94" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Vôlei</text><rect x="900" y="114" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="922" y="122" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Queimada</text><rect x="900" y="142" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="922" y="150" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Basquete</text></g></svg><p>Qual gráfico de setores representa a tabela?</p>',
      alternativas: ['Gráfico I', 'Gráfico II', 'Gráfico III', 'Gráfico IV'],
      correta: 3,
      resolucao: [
        'No gráfico de setores, o círculo inteiro é 100%. Então 50% é metade do círculo e 25% é um quarto (um ângulo reto no centro).',
        'Futebol (50%) tem de ocupar metade do círculo, e vôlei (25%), um quarto.',
        'Queimada (15%) tem de ser um pouco maior que basquete (10%).',
        'Isso só acontece no gráfico IV. No I os setores são iguais; no II vôlei e queimada estão trocados; no III futebol e vôlei estão trocados.',
        '<span class="ok">Resposta: D) Gráfico IV</span>'
      ],
      erros: {
        0: 'Quem marcou A não conferiu o tamanho dos setores: no gráfico I, os quatro setores são iguais (25% cada).',
        1: 'Quem marcou B não conferiu vôlei e queimada: no gráfico II, vôlei tem o setor menor que o da queimada.',
        2: 'Quem marcou C trocou futebol e vôlei: no gráfico III, o vôlei ocupa metade do círculo.'
      }
    },
    {
      id: 'd-9p2-04',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Na quermesse da escola, quatro amigos venderam pipas. O pictograma mostra quantas pipas cada um vendeu.</p><svg class="fig" viewBox="0 0 300 190" role="img"><text x="40" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Ana</text><circle cx="67" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="96" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="125" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="154" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="40" y="52" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Beto</text><circle cx="67" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="96" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="125" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="154" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="183" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="212" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="40" y="86" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Caio</text><circle cx="67" cy="86" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="96" cy="86" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="125" cy="86" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="40" y="120" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Davi</text><circle cx="67" cy="120" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="96" cy="120" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="125" cy="120" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="154" cy="120" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="183" cy="120" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="67" cy="158" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="86" y="158" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">= 5 pipas</text></svg><p>Qual lista tem os dados do pictograma?</p>',
      alternativas: [
        'Ana: 4; Beto: 6; Caio: 3; Davi: 5',
        'Ana: 20; Beto: 30; Caio: 15; Davi: 25',
        'Ana: 9; Beto: 11; Caio: 8; Davi: 10',
        'Ana: 20; Beto: 30; Caio: 25; Davi: 15'
      ],
      correta: 1,
      resolucao: [
        'Pela legenda, cada desenho vale 5 pipas.',
        'Ana: 4 × 5 = 20. Beto: 6 × 5 = 30. Caio: 3 × 5 = 15. Davi: 5 × 5 = 25.',
        '<span class="ok">Resposta: B) Ana: 20; Beto: 30; Caio: 15; Davi: 25</span>'
      ],
      erros: {
        0: 'Quem marcou A contou os desenhos e não usou a legenda: cada desenho vale 5 pipas.',
        2: 'Quem marcou C somou 5 ao número de desenhos, em vez de multiplicar por 5.',
        3: 'Quem marcou D trocou os valores de Caio e Davi.'
      }
    },
    {
      id: 'd-9p2-05',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A tabela mostra como os alunos de uma turma chegam à escola.</p><table><tr><th>Transporte</th><th>A pé</th><th>Bicicleta</th><th>Moto</th><th>Ônibus</th></tr><tr><th>Alunos</th><td>8</td><td>14</td><td>6</td><td>22</td></tr></table><svg class="fig" viewBox="0 0 1004 220" role="img"><g><text x="129" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico I</text><line x1="125.8" y1="34" x2="125.8" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="150.6" y1="34" x2="150.6" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="175.4" y1="34" x2="175.4" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="200.2" y1="34" x2="200.2" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="225" y1="34" x2="225" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="101" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">0</text><text x="125.8" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">5</text><text x="150.6" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">10</text><text x="175.4" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">15</text><text x="200.2" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">20</text><text x="225" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">25</text><rect x="101" y="42.4" width="39.7" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="93" y="53" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">A pé</text><rect x="101" y="80.4" width="109.1" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="93" y="91" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Bicicleta</text><rect x="101" y="118.4" width="29.8" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="93" y="129" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Moto</text><rect x="101" y="156.4" width="69.4" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="93" y="167" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Ônibus</text><line x1="101" y1="186" x2="225" y2="186" stroke="currentColor" stroke-width="2"/><line x1="101" y1="186" x2="101" y2="30" stroke="currentColor" stroke-width="2"/></g><g><text x="379" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico II</text><line x1="375.8" y1="34" x2="375.8" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="400.6" y1="34" x2="400.6" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="425.4" y1="34" x2="425.4" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="450.2" y1="34" x2="450.2" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="475" y1="34" x2="475" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="351" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">0</text><text x="375.8" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">5</text><text x="400.6" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">10</text><text x="425.4" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">15</text><text x="450.2" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">20</text><text x="475" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">25</text><rect x="351" y="42.4" width="39.7" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="343" y="53" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">A pé</text><rect x="351" y="80.4" width="69.4" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="343" y="91" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Bicicleta</text><rect x="351" y="118.4" width="29.8" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="343" y="129" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Moto</text><rect x="351" y="156.4" width="109.1" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="343" y="167" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Ônibus</text><line x1="351" y1="186" x2="475" y2="186" stroke="currentColor" stroke-width="2"/><line x1="351" y1="186" x2="351" y2="30" stroke="currentColor" stroke-width="2"/></g><g><text x="629" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico III</text><line x1="625.8" y1="34" x2="625.8" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="650.6" y1="34" x2="650.6" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="675.4" y1="34" x2="675.4" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="700.2" y1="34" x2="700.2" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="725" y1="34" x2="725" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="601" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">0</text><text x="625.8" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">5</text><text x="650.6" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">10</text><text x="675.4" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">15</text><text x="700.2" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">20</text><text x="725" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">25</text><rect x="601" y="42.4" width="39.7" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="593" y="53" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">A pé</text><rect x="601" y="80.4" width="69.4" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="593" y="91" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Bicicleta</text><rect x="601" y="118.4" width="79.4" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="593" y="129" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Moto</text><rect x="601" y="156.4" width="109.1" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="593" y="167" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Ônibus</text><line x1="601" y1="186" x2="725" y2="186" stroke="currentColor" stroke-width="2"/><line x1="601" y1="186" x2="601" y2="30" stroke="currentColor" stroke-width="2"/></g><g><text x="879" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico IV</text><line x1="875.8" y1="34" x2="875.8" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="900.6" y1="34" x2="900.6" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="925.4" y1="34" x2="925.4" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="950.2" y1="34" x2="950.2" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="975" y1="34" x2="975" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="851" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">0</text><text x="875.8" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">5</text><text x="900.6" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">10</text><text x="925.4" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">15</text><text x="950.2" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">20</text><text x="975" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">25</text><rect x="851" y="42.4" width="39.7" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="843" y="53" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">A pé</text><rect x="851" y="80.4" width="69.4" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="843" y="91" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Bicicleta</text><rect x="851" y="118.4" width="29.8" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="843" y="129" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Moto</text><rect x="851" y="156.4" width="99.2" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="843" y="167" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Ônibus</text><line x1="851" y1="186" x2="975" y2="186" stroke="currentColor" stroke-width="2"/><line x1="851" y1="186" x2="851" y2="30" stroke="currentColor" stroke-width="2"/></g></svg><p>Qual gráfico representa a tabela?</p>',
      alternativas: ['Gráfico I', 'Gráfico II', 'Gráfico III', 'Gráfico IV'],
      correta: 1,
      resolucao: [
        'Cada barra deve ter o comprimento do valor da tabela: a pé 8, bicicleta 14, moto 6, ônibus 22.',
        'No gráfico I bicicleta e ônibus estão trocados; no III a moto está em 16; no IV o ônibus está em 20. O gráfico II está certo.',
        '<span class="ok">Resposta: B) Gráfico II</span>'
      ],
      erros: {
        0: 'Quem marcou A não conferiu bicicleta e ônibus: no gráfico I, os valores estão trocados.',
        2: 'Quem marcou C não conferiu a moto: no gráfico III, a barra da moto vai até 16.',
        3: 'Quem marcou D não conferiu o ônibus: no gráfico IV, a barra do ônibus vai até 20, e não até 22.'
      }
    },
    {
      id: 'd-9p2-06',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Seu Raimundo anotou a temperatura da água do açude a cada 2 horas, das 6 h às 18 h. Ele quer um gráfico que mostre como a temperatura <b>variou ao longo do dia</b>.</p><p>Qual tipo de gráfico é o mais adequado?</p>',
      alternativas: ['Gráfico de setores', 'Pictograma', 'Tabela de dupla entrada', 'Gráfico de linhas'],
      correta: 3,
      resolucao: [
        'Os dados mudam com o tempo (das 6 h às 18 h).',
        'O gráfico de linhas liga os valores na ordem do tempo e mostra quando a temperatura sobe ou desce.',
        '<span class="ok">Resposta: D) Gráfico de linhas</span>'
      ],
      erros: {
        0: 'Quem marcou A o gráfico de setores mostra as partes de um todo, e as temperaturas não são partes de um total.',
        1: 'Quem marcou B o pictograma serve para contagens, como número de pessoas ou de objetos.',
        2: 'Quem marcou C uma tabela não é um gráfico e não mostra a variação de forma visual.'
      }
    },
    {
      id: 'd-9p2-07',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>O gráfico mostra quantos livros a turma leu em cada bimestre.</p><svg class="fig" viewBox="0 0 400 260" role="img"><line x1="34" y1="180.3" x2="392" y2="180.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="150.7" x2="392" y2="150.7" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="121" x2="392" y2="121" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="91.3" x2="392" y2="91.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="61.7" x2="392" y2="61.7" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="32" x2="392" y2="32" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="27" y="210" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="27" y="180.3" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">5</text><text x="27" y="150.7" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">10</text><text x="27" y="121" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">15</text><text x="27" y="91.3" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="27" y="61.7" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">25</text><text x="27" y="32" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">30</text><rect x="53.7" y="121" width="50.1" height="89" class="f1" stroke="currentColor" stroke-width="2"/><text x="78.8" y="227" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">1º</text><rect x="143.2" y="61.7" width="50.1" height="148.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="168.3" y="227" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2º</text><rect x="232.7" y="150.7" width="50.1" height="59.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="257.8" y="227" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">3º</text><rect x="322.2" y="91.3" width="50.1" height="118.7" class="f1" stroke="currentColor" stroke-width="2"/><text x="347.3" y="227" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">4º</text><line x1="34" y1="210" x2="392" y2="210" stroke="currentColor" stroke-width="2"/><line x1="34" y1="210" x2="34" y2="26" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Livros lidos</text><text x="213" y="248" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Bimestre</text></svg><table><tr><th>Bimestre</th><th>1º</th><th>2º</th><th>3º</th><th>4º</th></tr><tr><th>Livros</th><td>15</td><td>?</td><td>10</td><td>20</td></tr></table><p>Que número deve ficar no lugar do <b>?</b> na tabela?</p>',
      alternativas: ['20', '30', '25', '15'],
      correta: 2,
      resolucao: [
        'O ponto de interrogação está no 2º bimestre.',
        'A coluna do 2º bimestre vai até a linha do 25. Então são 25 livros.',
        '<span class="ok">Resposta: C) 25</span>'
      ],
      erros: {
        0: 'Quem marcou A leu a coluna do 4º bimestre.',
        1: 'Quem marcou B leu a linha da grade acima da coluna.',
        3: 'Quem marcou D leu a coluna do 1º bimestre.'
      }
    },
    {
      id: 'd-9p2-08',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A tabela mostra a chuva em cada mês, num sítio.</p><table><tr><th>Mês</th><th>Mar</th><th>Abr</th><th>Mai</th><th>Jun</th></tr><tr><th>Chuva (mm)</th><td>150</td><td>200</td><td>100</td><td>50</td></tr></table><svg class="fig" viewBox="0 0 1004 230" role="img"><g><text x="129" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico I</text><line x1="45" y1="165.2" x2="236" y2="165.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="45" y1="134.4" x2="236" y2="134.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="45" y1="103.6" x2="236" y2="103.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="45" y1="72.8" x2="236" y2="72.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="45" y1="42" x2="236" y2="42" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="38" y="196" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="38" y="165.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">50</text><text x="38" y="134.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">100</text><text x="38" y="103.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">150</text><text x="38" y="72.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">200</text><text x="38" y="42" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">250</text><line x1="45" y1="196" x2="236" y2="196" stroke="currentColor" stroke-width="2"/><line x1="45" y1="196" x2="45" y2="36" stroke="currentColor" stroke-width="2"/><text x="68.9" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mar</text><text x="116.6" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Abr</text><text x="164.4" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mai</text><text x="212.1" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Jun</text><polyline points="68.9,103.6 116.6,72.8 164.4,134.4 212.1,165.2" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="68.9" cy="103.6" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="116.6" cy="72.8" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="164.4" cy="134.4" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="212.1" cy="165.2" r="5" class="f1" stroke="currentColor" stroke-width="2"/></g><g><text x="379" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico II</text><line x1="295" y1="165.2" x2="486" y2="165.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="295" y1="134.4" x2="486" y2="134.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="295" y1="103.6" x2="486" y2="103.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="295" y1="72.8" x2="486" y2="72.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="295" y1="42" x2="486" y2="42" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="288" y="196" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="288" y="165.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">50</text><text x="288" y="134.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">100</text><text x="288" y="103.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">150</text><text x="288" y="72.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">200</text><text x="288" y="42" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">250</text><line x1="295" y1="196" x2="486" y2="196" stroke="currentColor" stroke-width="2"/><line x1="295" y1="196" x2="295" y2="36" stroke="currentColor" stroke-width="2"/><text x="318.9" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mar</text><text x="366.6" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Abr</text><text x="414.4" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mai</text><text x="462.1" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Jun</text><polyline points="318.9,72.8 366.6,103.6 414.4,134.4 462.1,165.2" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="318.9" cy="72.8" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="366.6" cy="103.6" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="414.4" cy="134.4" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="462.1" cy="165.2" r="5" class="f1" stroke="currentColor" stroke-width="2"/></g><g><text x="629" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico III</text><line x1="545" y1="165.2" x2="736" y2="165.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="545" y1="134.4" x2="736" y2="134.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="545" y1="103.6" x2="736" y2="103.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="545" y1="72.8" x2="736" y2="72.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="545" y1="42" x2="736" y2="42" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="538" y="196" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="538" y="165.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">50</text><text x="538" y="134.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">100</text><text x="538" y="103.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">150</text><text x="538" y="72.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">200</text><text x="538" y="42" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">250</text><line x1="545" y1="196" x2="736" y2="196" stroke="currentColor" stroke-width="2"/><line x1="545" y1="196" x2="545" y2="36" stroke="currentColor" stroke-width="2"/><text x="568.9" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mar</text><text x="616.6" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Abr</text><text x="664.4" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mai</text><text x="712.1" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Jun</text><polyline points="568.9,103.6 616.6,72.8 664.4,134.4 712.1,134.4" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="568.9" cy="103.6" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="616.6" cy="72.8" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="664.4" cy="134.4" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="712.1" cy="134.4" r="5" class="f1" stroke="currentColor" stroke-width="2"/></g><g><text x="879" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico IV</text><line x1="795" y1="165.2" x2="986" y2="165.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="795" y1="134.4" x2="986" y2="134.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="795" y1="103.6" x2="986" y2="103.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="795" y1="72.8" x2="986" y2="72.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="795" y1="42" x2="986" y2="42" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="788" y="196" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="788" y="165.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">50</text><text x="788" y="134.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">100</text><text x="788" y="103.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">150</text><text x="788" y="72.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">200</text><text x="788" y="42" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">250</text><line x1="795" y1="196" x2="986" y2="196" stroke="currentColor" stroke-width="2"/><line x1="795" y1="196" x2="795" y2="36" stroke="currentColor" stroke-width="2"/><text x="818.9" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mar</text><text x="866.6" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Abr</text><text x="914.4" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mai</text><text x="962.1" y="213" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Jun</text><polyline points="818.9,103.6 866.6,134.4 914.4,72.8 962.1,165.2" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="818.9" cy="103.6" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="866.6" cy="134.4" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="914.4" cy="72.8" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="962.1" cy="165.2" r="5" class="f1" stroke="currentColor" stroke-width="2"/></g></svg><p>Qual gráfico representa a tabela?</p>',
      alternativas: ['Gráfico I', 'Gráfico II', 'Gráfico III', 'Gráfico IV'],
      correta: 0,
      resolucao: [
        'Em cada gráfico, lemos a altura de cada ponto: março 150, abril 200, maio 100, junho 50.',
        'Só o gráfico I tem todos os pontos certos: a linha sobe de março para abril e depois desce até junho.',
        '<span class="ok">Resposta: A) Gráfico I</span>'
      ],
      erros: {
        1: 'Quem marcou B não conferiu março e abril: no gráfico II, os valores estão trocados.',
        2: 'Quem marcou C não conferiu junho: no gráfico III, junho está em 100.',
        3: 'Quem marcou D não conferiu abril e maio: no gráfico IV, os valores estão trocados.'
      }
    },
    {
      id: 'd-9p2-09',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A tabela mostra quantos alunos de cada turma tocam na fanfarra.</p><table><tr><th>Turma</th><th>6º A</th><th>6º B</th><th>6º C</th><th>6º D</th></tr><tr><th>Alunos</th><td>6</td><td>10</td><td>4</td><td>8</td></tr></table><svg class="fig" viewBox="0 0 1004 202" role="img"><g><text x="129" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico I</text><text x="44" y="44" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º A</text><circle cx="71" cy="44" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="100" cy="44" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="129" cy="44" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="158" cy="44" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="44" y="78" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º B</text><circle cx="71" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="100" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="129" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="158" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="187" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="44" y="112" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º C</text><circle cx="71" cy="112" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="100" cy="112" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="44" y="146" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º D</text><circle cx="71" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="100" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="129" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="158" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="71" cy="184" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="90" y="184" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">= 2 alunos</text></g><g><text x="379" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico II</text><text x="294" y="44" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º A</text><circle cx="321" cy="44" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="350" cy="44" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="379" cy="44" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="294" y="78" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º B</text><circle cx="321" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="350" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="379" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="408" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="294" y="112" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º C</text><circle cx="321" cy="112" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="350" cy="112" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="294" y="146" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º D</text><circle cx="321" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="350" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="379" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="408" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="437" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="321" cy="184" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="340" y="184" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">= 2 alunos</text></g><g><text x="629" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico III</text><text x="544" y="44" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º A</text><circle cx="571" cy="44" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="600" cy="44" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="629" cy="44" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="544" y="78" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º B</text><circle cx="571" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="600" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="629" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="658" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="687" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="544" y="112" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º C</text><circle cx="571" cy="112" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="600" cy="112" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="544" y="146" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º D</text><circle cx="571" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="600" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="629" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="658" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="571" cy="184" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="590" y="184" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">= 2 alunos</text></g><g><text x="879" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico IV</text><text x="794" y="44" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º A</text><circle cx="821" cy="44" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="850" cy="44" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="879" cy="44" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="794" y="78" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º B</text><circle cx="821" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="850" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="879" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="908" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="937" cy="78" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="794" y="112" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º C</text><circle cx="821" cy="112" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="850" cy="112" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="879" cy="112" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="794" y="146" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º D</text><circle cx="821" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="850" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="879" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="908" cy="146" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="821" cy="184" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="840" y="184" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">= 2 alunos</text></g></svg><p>Qual pictograma representa a tabela?</p>',
      alternativas: ['Gráfico I', 'Gráfico II', 'Gráfico III', 'Gráfico IV'],
      correta: 2,
      resolucao: [
        'Cada desenho vale 2 alunos. Então: 6º A, 6 ÷ 2 = 3 desenhos; 6º B, 5 desenhos; 6º C, 2 desenhos; 6º D, 4 desenhos.',
        'Só o gráfico III tem 3, 5, 2 e 4 desenhos.',
        '<span class="ok">Resposta: C) Gráfico III</span>'
      ],
      erros: {
        0: 'Quem marcou A não conferiu o 6º A: no gráfico I, ele tem 4 desenhos (8 alunos).',
        1: 'Quem marcou B não conferiu 6º B e 6º D: no gráfico II, os valores estão trocados.',
        3: 'Quem marcou D não conferiu o 6º C: no gráfico IV, ele tem 3 desenhos (6 alunos).'
      }
    },
    {
      id: 'd-9p2-10',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>O gráfico mostra quantas garrafas PET cada turma recolheu na campanha de reciclagem.</p><svg class="fig" viewBox="0 0 420 230" role="img"><line x1="86.9" y1="26" x2="86.9" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="121.8" y1="26" x2="121.8" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="156.7" y1="26" x2="156.7" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="191.6" y1="26" x2="191.6" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="226.5" y1="26" x2="226.5" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="261.4" y1="26" x2="261.4" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="296.3" y1="26" x2="296.3" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="331.2" y1="26" x2="331.2" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="366.1" y1="26" x2="366.1" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="401" y1="26" x2="401" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="52" y="217" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">0</text><text x="121.8" y="217" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">10</text><text x="191.6" y="217" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">20</text><text x="261.4" y="217" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">30</text><text x="331.2" y="217" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">40</text><text x="401" y="217" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">50</text><rect x="52" y="35.6" width="279.2" height="24.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="44" y="47.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">7º A</text><rect x="52" y="79.1" width="174.5" height="24.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="44" y="91.3" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">7º B</text><rect x="52" y="122.6" width="244.3" height="24.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="44" y="134.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">7º C</text><rect x="52" y="166.1" width="349" height="24.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="44" y="178.3" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">7º D</text><line x1="52" y1="200" x2="401" y2="200" stroke="currentColor" stroke-width="2"/><line x1="52" y1="200" x2="52" y2="22" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Garrafas PET recolhidas</text></svg><p>Qual lista tem os dados do gráfico?</p>',
      alternativas: [
        '7º A: 40; 7º B: 20; 7º C: 30; 7º D: 50',
        '7º A: 40; 7º B: 30; 7º C: 40; 7º D: 50',
        '7º A: 50; 7º B: 35; 7º C: 25; 7º D: 40',
        '7º A: 40; 7º B: 25; 7º C: 35; 7º D: 50'
      ],
      correta: 3,
      resolucao: [
        'Os números do eixo vão de 10 em 10, e há uma linha da grade no meio: cada linha vale 5.',
        'Lendo cada barra: 7º A 40, 7º B 25, 7º C 35, 7º D 50.',
        '<span class="ok">Resposta: D) 7º A: 40; 7º B: 25; 7º C: 35; 7º D: 50</span>'
      ],
      erros: {
        0: 'Quem marcou A leu 7º B e 7º C pelo número escrito logo antes, sem contar a linha do meio (cada linha vale 5).',
        1: 'Quem marcou B arredondou 7º B e 7º C para o número escrito logo depois.',
        2: 'Quem marcou C leu as barras de baixo para cima, trocando as turmas.'
      }
    },
    {
      id: 'd-9p2-11',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Numa pesquisa sobre o suco preferido, <b>metade</b> da turma escolheu cajá, <b>um quarto</b> escolheu goiaba e o restante se dividiu <b>igualmente</b> entre maracujá e acerola.</p><svg class="fig" viewBox="0 0 1004 186" role="img"><g><text x="129" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico I</text><path d="M 76,108 L 76,44 A 64 64 0 0 1 140,108 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 76,108 L 140,108 A 64 64 0 0 1 12,108 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 76,108 L 12,108 A 64 64 0 0 1 30.7,62.7 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 76,108 L 30.7,62.7 A 64 64 0 0 1 76,44 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="150" y="58" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="172" y="66" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Cajá</text><rect x="150" y="86" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="172" y="94" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Goiaba</text><rect x="150" y="114" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="172" y="122" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Maracujá</text><rect x="150" y="142" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="172" y="150" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Acerola</text></g><g><text x="379" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico II</text><path d="M 326,108 L 326,44 A 64 64 0 0 1 326,172 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 326,108 L 326,172 A 64 64 0 0 1 262,108 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 326,108 L 262,108 A 64 64 0 0 1 280.7,62.7 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 326,108 L 280.7,62.7 A 64 64 0 0 1 326,44 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="400" y="58" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="422" y="66" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Cajá</text><rect x="400" y="86" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="422" y="94" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Goiaba</text><rect x="400" y="114" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="422" y="122" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Maracujá</text><rect x="400" y="142" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="422" y="150" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Acerola</text></g><g><text x="629" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico III</text><path d="M 576,108 L 576,44 A 64 64 0 0 1 640,108 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 576,108 L 640,108 A 64 64 0 0 1 576,172 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 576,108 L 576,172 A 64 64 0 0 1 512,108 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 576,108 L 512,108 A 64 64 0 0 1 576,44 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="650" y="58" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="672" y="66" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Cajá</text><rect x="650" y="86" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="672" y="94" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Goiaba</text><rect x="650" y="114" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="672" y="122" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Maracujá</text><rect x="650" y="142" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="672" y="150" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Acerola</text></g><g><text x="879" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico IV</text><path d="M 826,108 L 826,44 A 64 64 0 0 1 826,172 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 826,108 L 826,172 A 64 64 0 0 1 780.7,153.3 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 826,108 L 780.7,153.3 A 64 64 0 0 1 780.7,62.7 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 826,108 L 780.7,62.7 A 64 64 0 0 1 826,44 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="900" y="58" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="922" y="66" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Cajá</text><rect x="900" y="86" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="922" y="94" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Goiaba</text><rect x="900" y="114" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="922" y="122" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Maracujá</text><rect x="900" y="142" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="922" y="150" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Acerola</text></g></svg><p>Qual gráfico representa essa pesquisa?</p>',
      alternativas: ['Gráfico I', 'Gráfico II', 'Gráfico III', 'Gráfico IV'],
      correta: 1,
      resolucao: [
        'Cajá: metade do círculo. Goiaba: um quarto (um ângulo reto).',
        'Sobra um quarto, dividido igualmente: maracujá e acerola ficam com um oitavo cada.',
        'Isso só acontece no gráfico II.',
        '<span class="ok">Resposta: B) Gráfico II</span>'
      ],
      erros: {
        0: 'Quem marcou A trocou cajá e goiaba: no gráfico I, a goiaba ocupa metade do círculo.',
        2: 'Quem marcou C desenhou os quatro sabores com setores iguais.',
        3: 'Quem marcou D trocou goiaba e maracujá: no gráfico IV, o maracujá ocupa um quarto.'
      }
    },
    {
      id: 'd-9p2-12',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Lia fez um gráfico com os dados da tabela, mas errou uma das colunas.</p><table><tr><th>Produtor</th><th>Seu Zé</th><th>Dona Ana</th><th>Seu Chico</th><th>Dona Lúcia</th></tr><tr><th>Leite (litros)</th><td>120</td><td>90</td><td>150</td><td>110</td></tr></table><svg class="fig" viewBox="0 0 440 250" role="img"><line x1="41" y1="208.3" x2="432" y2="208.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="196.5" x2="432" y2="196.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="184.8" x2="432" y2="184.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="173" x2="432" y2="173" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="161.3" x2="432" y2="161.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="149.5" x2="432" y2="149.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="137.8" x2="432" y2="137.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="126" x2="432" y2="126" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="114.3" x2="432" y2="114.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="102.5" x2="432" y2="102.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="90.8" x2="432" y2="90.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="79" x2="432" y2="79" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="67.3" x2="432" y2="67.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="55.5" x2="432" y2="55.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="43.8" x2="432" y2="43.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="32" x2="432" y2="32" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="34" y="220" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="34" y="196.5" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="34" y="173" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><text x="34" y="149.5" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">60</text><text x="34" y="126" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">80</text><text x="34" y="102.5" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">100</text><text x="34" y="79" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">120</text><text x="34" y="55.5" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">140</text><text x="34" y="32" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">160</text><rect x="62.5" y="79" width="54.7" height="141" class="f1" stroke="currentColor" stroke-width="2"/><text x="89.9" y="237" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Seu Zé</text><rect x="160.3" y="90.8" width="54.7" height="129.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="187.6" y="237" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Dona Ana</text><rect x="258" y="43.8" width="54.7" height="176.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="285.4" y="237" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Seu Chico</text><rect x="355.8" y="90.8" width="54.7" height="129.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="383.1" y="237" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Dona Lúcia</text><line x1="41" y1="220" x2="432" y2="220" stroke="currentColor" stroke-width="2"/><line x1="41" y1="220" x2="41" y2="26" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Leite (litros)</text></svg><p>Qual coluna está errada?</p>',
      alternativas: ['Seu Zé', 'Dona Ana', 'Seu Chico', 'Dona Lúcia'],
      correta: 1,
      resolucao: [
        'Cada linha da grade vale 10 litros. Lemos cada coluna: Seu Zé 120, Dona Ana 110, Seu Chico 150, Dona Lúcia 110.',
        'Na tabela, Dona Ana tem 90 litros, mas a coluna dela foi até 110: é a coluna errada.',
        '<span class="ok">Resposta: B) Dona Ana</span>'
      ],
      erros: {
        0: 'Quem marcou A a coluna de Seu Zé vai até 120, como na tabela.',
        2: 'Quem marcou C a coluna de Seu Chico vai até 150, como na tabela (cada linha da grade vale 10).',
        3: 'Quem marcou D a coluna de Dona Lúcia vai até 110, como na tabela.'
      }
    },
    {
      id: 'd-9p2-13',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O gráfico mostra os pontos de cada turma do 8º ano na gincana.</p><svg class="fig" viewBox="0 0 420 260" role="img"><line x1="41" y1="210.2" x2="412" y2="210.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="190.4" x2="412" y2="190.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="170.6" x2="412" y2="170.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="150.8" x2="412" y2="150.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="131" x2="412" y2="131" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="111.2" x2="412" y2="111.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="91.4" x2="412" y2="91.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="71.6" x2="412" y2="71.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="51.8" x2="412" y2="51.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="32" x2="412" y2="32" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="34" y="230" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="34" y="190.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="34" y="150.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><text x="34" y="111.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">60</text><text x="34" y="71.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">80</text><text x="34" y="32" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">100</text><rect x="61.4" y="91.4" width="51.9" height="138.6" class="f1" stroke="currentColor" stroke-width="2"/><text x="87.4" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">8º A</text><rect x="154.2" y="150.8" width="51.9" height="79.2" class="f1" stroke="currentColor" stroke-width="2"/><text x="180.1" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">8º B</text><rect x="246.9" y="51.8" width="51.9" height="178.2" class="f1" stroke="currentColor" stroke-width="2"/><text x="272.9" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">8º C</text><rect x="339.7" y="111.2" width="51.9" height="118.8" class="f1" stroke="currentColor" stroke-width="2"/><text x="365.6" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">8º D</text><line x1="41" y1="230" x2="412" y2="230" stroke="currentColor" stroke-width="2"/><line x1="41" y1="230" x2="41" y2="26" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Pontos na gincana</text></svg><p>Qual lista tem os dados do gráfico?</p>',
      alternativas: [
        '8º A: 60; 8º B: 40; 8º C: 80; 8º D: 60',
        '8º A: 65; 8º B: 40; 8º C: 85; 8º D: 60',
        '8º A: 70; 8º B: 40; 8º C: 90; 8º D: 60',
        '8º A: 80; 8º B: 40; 8º C: 100; 8º D: 60'
      ],
      correta: 2,
      resolucao: [
        'Os números do eixo vão de 20 em 20, e há uma linha no meio de cada intervalo: cada linha vale 10.',
        'Lendo: 8º A 70, 8º B 40, 8º C 90, 8º D 60.',
        '<span class="ok">Resposta: C) 8º A: 70; 8º B: 40; 8º C: 90; 8º D: 60</span>'
      ],
      erros: {
        0: 'Quem marcou A usou só os números escritos no eixo, arredondando para baixo.',
        1: 'Quem marcou B achou que a linha entre dois números vale 5, mas ela vale 10.',
        3: 'Quem marcou D arredondou para cima, até o número escrito.'
      }
    },
    {
      id: 'd-9p2-14',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A turma votou na fruta preferida.</p><table><tr><th>Fruta</th><th>Manga</th><th>Caju</th><th>Goiaba</th><th>Banana</th></tr><tr><th>Votos</th><td>20</td><td>10</td><td>5</td><td>5</td></tr></table><p>Qual gráfico representa corretamente a tabela?</p>',
      alternativas: [
        '<svg class="fig" viewBox="0 0 300 180" role="img"><line x1="34" y1="116.5" x2="292" y2="116.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="83" x2="292" y2="83" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="49.5" x2="292" y2="49.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="16" x2="292" y2="16" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="27" y="150" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="27" y="116.5" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">5</text><text x="27" y="83" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">10</text><text x="27" y="49.5" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">15</text><text x="27" y="16" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">20</text><rect x="48.2" y="16" width="36.1" height="134" class="f1" stroke="currentColor" stroke-width="2"/><text x="66.3" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">Manga</text><rect x="112.7" y="116.5" width="36.1" height="33.5" class="f1" stroke="currentColor" stroke-width="2"/><text x="130.8" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">Caju</text><rect x="177.2" y="83" width="36.1" height="67" class="f1" stroke="currentColor" stroke-width="2"/><text x="195.3" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">Goiaba</text><rect x="241.7" y="116.5" width="36.1" height="33.5" class="f1" stroke="currentColor" stroke-width="2"/><text x="259.8" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">Banana</text><line x1="34" y1="150" x2="292" y2="150" stroke="currentColor" stroke-width="2"/><line x1="34" y1="150" x2="34" y2="10" stroke="currentColor" stroke-width="2"/></svg>Gráfico de colunas',
        '<svg class="fig" viewBox="0 0 300 180" role="img"><path d="M 90,90 L 90,12 A 78 78 0 0 1 168,90 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 90,90 L 168,90 A 78 78 0 0 1 90,168 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 90,90 L 90,168 A 78 78 0 0 1 12,90 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 90,90 L 12,90 A 78 78 0 0 1 90,12 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="190" y="40" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="212" y="48" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">Manga</text><rect x="190" y="68" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="212" y="76" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">Caju</text><rect x="190" y="96" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="212" y="104" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">Goiaba</text><rect x="190" y="124" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="212" y="132" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">Banana</text></svg>Gráfico de setores',
        '<svg class="fig" viewBox="0 0 300 180" role="img"><line x1="120.2" y1="8" x2="120.2" y2="150" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="174" y1="8" x2="174" y2="150" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="227.8" y1="8" x2="227.8" y2="150" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="281.6" y1="8" x2="281.6" y2="150" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="66.4" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">0</text><text x="120.2" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">5</text><text x="174" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">10</text><text x="227.8" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">15</text><text x="281.6" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">20</text><rect x="66.4" y="15.8" width="215.2" height="19.9" class="f1" stroke="currentColor" stroke-width="2"/><text x="58.4" y="25.8" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Manga</text><rect x="66.4" y="51.3" width="107.6" height="19.9" class="f1" stroke="currentColor" stroke-width="2"/><text x="58.4" y="61.3" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Caju</text><rect x="66.4" y="86.8" width="53.8" height="19.9" class="f1" stroke="currentColor" stroke-width="2"/><text x="58.4" y="96.8" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Goiaba</text><rect x="66.4" y="122.3" width="53.8" height="19.9" class="f1" stroke="currentColor" stroke-width="2"/><text x="58.4" y="132.3" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Banana</text><line x1="66.4" y1="150" x2="281.6" y2="150" stroke="currentColor" stroke-width="2"/><line x1="66.4" y1="150" x2="66.4" y2="4" stroke="currentColor" stroke-width="2"/></svg>Gráfico de barras',
        '<svg class="fig" viewBox="0 0 300 180" role="img"><text x="54.4" y="18" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Manga</text><circle cx="81.4" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="110.4" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="139.4" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="54.4" y="50" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Caju</text><circle cx="81.4" cy="50" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="110.4" cy="50" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="54.4" y="82" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Goiaba</text><circle cx="81.4" cy="82" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="54.4" y="114" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Banana</text><circle cx="81.4" cy="114" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="81.4" cy="150" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="100.4" y="150" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">= 5 votos</text></svg>Pictograma'
      ],
      correta: 2,
      resolucao: [
        'Total de votos: 20 + 10 + 5 + 5 = 40. A manga tem metade dos votos.',
        'Colunas: caju e goiaba trocados. Setores: todos iguais. Pictograma: manga com 15.',
        'O gráfico de barras mostra manga 20, caju 10, goiaba 5 e banana 5.',
        '<span class="ok">Resposta: C) o gráfico de barras</span>'
      ],
      erros: {
        0: 'Quem marcou A não conferiu caju e goiaba: no gráfico de colunas, os valores estão trocados.',
        1: 'Quem marcou B não conferiu os setores: eles são todos iguais, mas a manga tem metade dos votos.',
        3: 'Quem marcou D não conferiu a manga: no pictograma há 3 desenhos de 5, ou seja, 15 votos, e não 20.'
      }
    },
    {
      id: 'd-9p2-15',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A tabela mostra quantos meninos e meninas há em cada ano numa escola do sítio.</p><table><tr><th>Ano</th><th>6º</th><th>7º</th><th>8º</th><th>9º</th></tr><tr><th>Meninos</th><td>14</td><td>12</td><td>16</td><td>10</td></tr><tr><th>Meninas</th><td>16</td><td>18</td><td>12</td><td>14</td></tr></table><svg class="fig" viewBox="0 0 1004 240" role="img"><g><text x="129" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico I</text><line x1="38" y1="191.2" x2="236" y2="191.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="176.4" x2="236" y2="176.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="161.6" x2="236" y2="161.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="146.8" x2="236" y2="146.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="132" x2="236" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="117.2" x2="236" y2="117.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="102.4" x2="236" y2="102.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="87.6" x2="236" y2="87.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="72.8" x2="236" y2="72.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="58" x2="236" y2="58" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="31" y="206" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="31" y="176.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">4</text><text x="31" y="146.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">8</text><text x="31" y="117.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">12</text><text x="31" y="87.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">16</text><text x="31" y="58" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><rect x="44.9" y="87.6" width="17.8" height="118.4" class="f1" stroke="currentColor" stroke-width="2"/><rect x="62.8" y="102.4" width="17.8" height="103.6" class="f2" stroke="currentColor" stroke-width="2"/><text x="62.8" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">6º</text><rect x="94.4" y="72.8" width="17.8" height="133.2" class="f1" stroke="currentColor" stroke-width="2"/><rect x="112.3" y="117.2" width="17.8" height="88.8" class="f2" stroke="currentColor" stroke-width="2"/><text x="112.3" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">7º</text><rect x="143.9" y="117.2" width="17.8" height="88.8" class="f1" stroke="currentColor" stroke-width="2"/><rect x="161.8" y="87.6" width="17.8" height="118.4" class="f2" stroke="currentColor" stroke-width="2"/><text x="161.8" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">8º</text><rect x="193.4" y="102.4" width="17.8" height="103.6" class="f1" stroke="currentColor" stroke-width="2"/><rect x="211.3" y="132" width="17.8" height="74" class="f2" stroke="currentColor" stroke-width="2"/><text x="211.3" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">9º</text><line x1="38" y1="206" x2="236" y2="206" stroke="currentColor" stroke-width="2"/><line x1="38" y1="206" x2="38" y2="52" stroke="currentColor" stroke-width="2"/><rect x="52" y="30" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="74" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Meninos</text><rect x="151" y="30" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="173" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Meninas</text></g><g><text x="379" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico II</text><line x1="288" y1="191.2" x2="486" y2="191.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="176.4" x2="486" y2="176.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="161.6" x2="486" y2="161.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="146.8" x2="486" y2="146.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="132" x2="486" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="117.2" x2="486" y2="117.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="102.4" x2="486" y2="102.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="87.6" x2="486" y2="87.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="72.8" x2="486" y2="72.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="58" x2="486" y2="58" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="281" y="206" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="281" y="176.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">4</text><text x="281" y="146.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">8</text><text x="281" y="117.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">12</text><text x="281" y="87.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">16</text><text x="281" y="58" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><rect x="294.9" y="102.4" width="17.8" height="103.6" class="f1" stroke="currentColor" stroke-width="2"/><rect x="312.8" y="87.6" width="17.8" height="118.4" class="f2" stroke="currentColor" stroke-width="2"/><text x="312.8" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">6º</text><rect x="344.4" y="117.2" width="17.8" height="88.8" class="f1" stroke="currentColor" stroke-width="2"/><rect x="362.3" y="102.4" width="17.8" height="103.6" class="f2" stroke="currentColor" stroke-width="2"/><text x="362.3" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">7º</text><rect x="393.9" y="87.6" width="17.8" height="118.4" class="f1" stroke="currentColor" stroke-width="2"/><rect x="411.8" y="117.2" width="17.8" height="88.8" class="f2" stroke="currentColor" stroke-width="2"/><text x="411.8" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">8º</text><rect x="443.4" y="132" width="17.8" height="74" class="f1" stroke="currentColor" stroke-width="2"/><rect x="461.3" y="102.4" width="17.8" height="103.6" class="f2" stroke="currentColor" stroke-width="2"/><text x="461.3" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">9º</text><line x1="288" y1="206" x2="486" y2="206" stroke="currentColor" stroke-width="2"/><line x1="288" y1="206" x2="288" y2="52" stroke="currentColor" stroke-width="2"/><rect x="302" y="30" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="324" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Meninos</text><rect x="401" y="30" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="423" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Meninas</text></g><g><text x="629" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico III</text><line x1="538" y1="191.2" x2="736" y2="191.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="176.4" x2="736" y2="176.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="161.6" x2="736" y2="161.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="146.8" x2="736" y2="146.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="132" x2="736" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="117.2" x2="736" y2="117.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="102.4" x2="736" y2="102.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="87.6" x2="736" y2="87.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="72.8" x2="736" y2="72.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="58" x2="736" y2="58" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="531" y="206" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="531" y="176.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">4</text><text x="531" y="146.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">8</text><text x="531" y="117.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">12</text><text x="531" y="87.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">16</text><text x="531" y="58" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><rect x="544.9" y="102.4" width="17.8" height="103.6" class="f1" stroke="currentColor" stroke-width="2"/><rect x="562.8" y="87.6" width="17.8" height="118.4" class="f2" stroke="currentColor" stroke-width="2"/><text x="562.8" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">6º</text><rect x="594.4" y="117.2" width="17.8" height="88.8" class="f1" stroke="currentColor" stroke-width="2"/><rect x="612.3" y="72.8" width="17.8" height="133.2" class="f2" stroke="currentColor" stroke-width="2"/><text x="612.3" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">7º</text><rect x="643.9" y="117.2" width="17.8" height="88.8" class="f1" stroke="currentColor" stroke-width="2"/><rect x="661.8" y="87.6" width="17.8" height="118.4" class="f2" stroke="currentColor" stroke-width="2"/><text x="661.8" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">8º</text><rect x="693.4" y="132" width="17.8" height="74" class="f1" stroke="currentColor" stroke-width="2"/><rect x="711.3" y="102.4" width="17.8" height="103.6" class="f2" stroke="currentColor" stroke-width="2"/><text x="711.3" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">9º</text><line x1="538" y1="206" x2="736" y2="206" stroke="currentColor" stroke-width="2"/><line x1="538" y1="206" x2="538" y2="52" stroke="currentColor" stroke-width="2"/><rect x="552" y="30" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="574" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Meninos</text><rect x="651" y="30" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="673" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Meninas</text></g><g><text x="879" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico IV</text><line x1="788" y1="191.2" x2="986" y2="191.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="176.4" x2="986" y2="176.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="161.6" x2="986" y2="161.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="146.8" x2="986" y2="146.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="132" x2="986" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="117.2" x2="986" y2="117.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="102.4" x2="986" y2="102.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="87.6" x2="986" y2="87.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="72.8" x2="986" y2="72.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="58" x2="986" y2="58" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="781" y="206" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="781" y="176.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">4</text><text x="781" y="146.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">8</text><text x="781" y="117.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">12</text><text x="781" y="87.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">16</text><text x="781" y="58" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><rect x="794.9" y="102.4" width="17.8" height="103.6" class="f1" stroke="currentColor" stroke-width="2"/><rect x="812.8" y="87.6" width="17.8" height="118.4" class="f2" stroke="currentColor" stroke-width="2"/><text x="812.8" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">6º</text><rect x="844.4" y="117.2" width="17.8" height="88.8" class="f1" stroke="currentColor" stroke-width="2"/><rect x="862.3" y="72.8" width="17.8" height="133.2" class="f2" stroke="currentColor" stroke-width="2"/><text x="862.3" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">7º</text><rect x="893.9" y="87.6" width="17.8" height="118.4" class="f1" stroke="currentColor" stroke-width="2"/><rect x="911.8" y="117.2" width="17.8" height="88.8" class="f2" stroke="currentColor" stroke-width="2"/><text x="911.8" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">8º</text><rect x="943.4" y="132" width="17.8" height="74" class="f1" stroke="currentColor" stroke-width="2"/><rect x="961.3" y="102.4" width="17.8" height="103.6" class="f2" stroke="currentColor" stroke-width="2"/><text x="961.3" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">9º</text><line x1="788" y1="206" x2="986" y2="206" stroke="currentColor" stroke-width="2"/><line x1="788" y1="206" x2="788" y2="52" stroke="currentColor" stroke-width="2"/><rect x="802" y="30" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="824" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Meninos</text><rect x="901" y="30" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="923" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Meninas</text></g></svg><p>Qual gráfico representa a tabela?</p>',
      alternativas: ['Gráfico I', 'Gráfico II', 'Gráfico III', 'Gráfico IV'],
      correta: 3,
      resolucao: [
        'Pela legenda, a coluna azul é dos meninos e a laranja é das meninas. Cada linha da grade vale 2.',
        'Gráfico I: cores trocadas. Gráfico II: meninas do 7º com 14. Gráfico III: 8º ano trocado.',
        'O gráfico IV tem meninos 14, 12, 16, 10 e meninas 16, 18, 12, 14, como na tabela.',
        '<span class="ok">Resposta: D) Gráfico IV</span>'
      ],
      erros: {
        0: 'Quem marcou A não conferiu a legenda: no gráfico I, meninos e meninas estão trocados.',
        1: 'Quem marcou B não conferiu as meninas do 7º ano: no gráfico II, são 14, e não 18.',
        2: 'Quem marcou C não conferiu o 8º ano: no gráfico III, a coluna das meninas está com 16 e a dos meninos com 12.'
      }
    },
    {
      id: 'd-9p2-16',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O gráfico mostra quantas garrafas de água a cantina vendeu em cada dia da semana.</p><svg class="fig" viewBox="0 0 420 260" role="img"><line x1="34" y1="213.5" x2="412" y2="213.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="197" x2="412" y2="197" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="180.5" x2="412" y2="180.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="164" x2="412" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="147.5" x2="412" y2="147.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="131" x2="412" y2="131" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="114.5" x2="412" y2="114.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="98" x2="412" y2="98" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="81.5" x2="412" y2="81.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="65" x2="412" y2="65" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="48.5" x2="412" y2="48.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="32" x2="412" y2="32" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="27" y="230" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="27" y="197" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">10</text><text x="27" y="164" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="27" y="131" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">30</text><text x="27" y="98" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><text x="27" y="65" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">50</text><text x="27" y="32" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">60</text><line x1="34" y1="230" x2="412" y2="230" stroke="currentColor" stroke-width="2"/><line x1="34" y1="230" x2="34" y2="26" stroke="currentColor" stroke-width="2"/><text x="71.8" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Seg</text><text x="147.4" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Ter</text><text x="223" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Qua</text><text x="298.6" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Qui</text><text x="374.2" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Sex</text><polyline points="71.8,131 147.4,81.5 223,98 298.6,48.5 374.2,65" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="71.8" cy="131" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="147.4" cy="81.5" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="223" cy="98" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="298.6" cy="48.5" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="374.2" cy="65" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Garrafas de água vendidas</text></svg><p>Qual lista tem os dados do gráfico?</p>',
      alternativas: [
        'Seg: 30; Ter: 45; Qua: 40; Qui: 55; Sex: 50',
        'Seg: 30; Ter: 40; Qua: 40; Qui: 50; Sex: 50',
        'Seg: 30; Ter: 45; Qua: 55; Qui: 40; Sex: 50',
        'Seg: 30; Ter: 50; Qua: 40; Qui: 60; Sex: 50'
      ],
      correta: 0,
      resolucao: [
        'Cada linha da grade vale 5 (há uma linha entre dois números do eixo).',
        'Lendo os pontos: segunda 30, terça 45, quarta 40, quinta 55, sexta 50.',
        '<span class="ok">Resposta: A) Seg: 30; Ter: 45; Qua: 40; Qui: 55; Sex: 50</span>'
      ],
      erros: {
        1: 'Quem marcou B arredondou para baixo os pontos que estão entre dois números do eixo.',
        2: 'Quem marcou C trocou os valores de quarta e quinta.',
        3: 'Quem marcou D arredondou para cima os pontos que estão entre dois números do eixo.'
      }
    },
    {
      id: 'd-9p2-17',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O gráfico mostra o esporte preferido dos <b>40 alunos</b> de uma turma.</p><svg class="fig" viewBox="0 0 430 240" role="img"><path d="M 120,120 L 120,15 A 105 105 0 0 1 152.4,219.9 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 152.4,219.9 A 105 105 0 0 1 15,120 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 15,120 A 105 105 0 0 1 58.3,35.1 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 58.3,35.1 A 105 105 0 0 1 120,15 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="250" y="67" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="272" y="75" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Futebol (45%)</text><rect x="250" y="97" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="272" y="105" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Vôlei (30%)</text><rect x="250" y="127" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="272" y="135" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Handebol (15%)</text><rect x="250" y="157" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="272" y="165" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Xadrez (10%)</text></svg><p>Qual lista mostra quantos alunos preferem cada esporte?</p>',
      alternativas: [
        'Futebol: 45; Vôlei: 30; Handebol: 15; Xadrez: 10',
        'Futebol: 9; Vôlei: 6; Handebol: 3; Xadrez: 2',
        'Futebol: 18; Vôlei: 12; Handebol: 4; Xadrez: 6',
        'Futebol: 18; Vôlei: 12; Handebol: 6; Xadrez: 4'
      ],
      correta: 3,
      resolucao: [
        'As porcentagens são do total de 40 alunos.',
        'Futebol: 45% de 40 = 0,45 × 40 = 18. Vôlei: 30% de 40 = 12.',
        'Handebol: 15% de 40 = 6. Xadrez: 10% de 40 = 4. (Confira: 18 + 12 + 6 + 4 = 40.)',
        '<span class="ok">Resposta: D) Futebol: 18; Vôlei: 12; Handebol: 6; Xadrez: 4</span>'
      ],
      erros: {
        0: 'Quem marcou A copiou as porcentagens como se fossem quantidades de alunos.',
        1: 'Quem marcou B calculou como se a turma tivesse 20 alunos.',
        2: 'Quem marcou C trocou handebol e xadrez.'
      }
    },
    {
      id: 'd-9p2-18',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A tabela mostra quantas mudas de árvore foram entregues em quatro comunidades.</p><table><tr><th>Comunidade</th><th>Alto</th><th>Lagoa</th><th>Várzea</th><th>Serra</th></tr><tr><th>Mudas</th><td>30</td><td>45</td><td>15</td><td>25</td></tr></table><svg class="fig" viewBox="0 0 1004 220" role="img"><g><text x="129" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico I</text><line x1="89.1" y1="34" x2="89.1" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="104.2" y1="34" x2="104.2" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="119.3" y1="34" x2="119.3" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="134.4" y1="34" x2="134.4" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="149.5" y1="34" x2="149.5" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="164.6" y1="34" x2="164.6" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="179.7" y1="34" x2="179.7" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="194.8" y1="34" x2="194.8" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="209.9" y1="34" x2="209.9" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="225" y1="34" x2="225" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="74" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">0</text><text x="104.2" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">10</text><text x="134.4" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">20</text><text x="164.6" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">30</text><text x="194.8" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">40</text><text x="225" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">50</text><rect x="74" y="42.4" width="90.6" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="66" y="53" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Alto</text><rect x="74" y="80.4" width="135.9" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="66" y="91" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Lagoa</text><rect x="74" y="118.4" width="45.3" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="66" y="129" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Várzea</text><rect x="74" y="156.4" width="75.5" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="66" y="167" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Serra</text><line x1="74" y1="186" x2="225" y2="186" stroke="currentColor" stroke-width="2"/><line x1="74" y1="186" x2="74" y2="30" stroke="currentColor" stroke-width="2"/></g><g><text x="379" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico II</text><line x1="339.1" y1="34" x2="339.1" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="354.2" y1="34" x2="354.2" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="369.3" y1="34" x2="369.3" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="384.4" y1="34" x2="384.4" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="399.5" y1="34" x2="399.5" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="414.6" y1="34" x2="414.6" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="429.7" y1="34" x2="429.7" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="444.8" y1="34" x2="444.8" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="459.9" y1="34" x2="459.9" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="475" y1="34" x2="475" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="324" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">0</text><text x="354.2" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">10</text><text x="384.4" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">20</text><text x="414.6" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">30</text><text x="444.8" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">40</text><text x="475" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">50</text><rect x="324" y="42.4" width="135.9" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="316" y="53" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Alto</text><rect x="324" y="80.4" width="90.6" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="316" y="91" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Lagoa</text><rect x="324" y="118.4" width="45.3" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="316" y="129" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Várzea</text><rect x="324" y="156.4" width="75.5" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="316" y="167" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Serra</text><line x1="324" y1="186" x2="475" y2="186" stroke="currentColor" stroke-width="2"/><line x1="324" y1="186" x2="324" y2="30" stroke="currentColor" stroke-width="2"/></g><g><text x="629" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico III</text><line x1="589.1" y1="34" x2="589.1" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="604.2" y1="34" x2="604.2" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="619.3" y1="34" x2="619.3" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="634.4" y1="34" x2="634.4" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="649.5" y1="34" x2="649.5" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="664.6" y1="34" x2="664.6" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="679.7" y1="34" x2="679.7" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="694.8" y1="34" x2="694.8" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="709.9" y1="34" x2="709.9" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="725" y1="34" x2="725" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="574" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">0</text><text x="604.2" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">10</text><text x="634.4" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">20</text><text x="664.6" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">30</text><text x="694.8" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">40</text><text x="725" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">50</text><rect x="574" y="42.4" width="90.6" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="566" y="53" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Alto</text><rect x="574" y="80.4" width="135.9" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="566" y="91" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Lagoa</text><rect x="574" y="118.4" width="60.4" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="566" y="129" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Várzea</text><rect x="574" y="156.4" width="75.5" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="566" y="167" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Serra</text><line x1="574" y1="186" x2="725" y2="186" stroke="currentColor" stroke-width="2"/><line x1="574" y1="186" x2="574" y2="30" stroke="currentColor" stroke-width="2"/></g><g><text x="879" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico IV</text><line x1="839.1" y1="34" x2="839.1" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="854.2" y1="34" x2="854.2" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="869.3" y1="34" x2="869.3" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="884.4" y1="34" x2="884.4" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="899.5" y1="34" x2="899.5" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="914.6" y1="34" x2="914.6" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="929.7" y1="34" x2="929.7" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="944.8" y1="34" x2="944.8" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="959.9" y1="34" x2="959.9" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="975" y1="34" x2="975" y2="186" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="824" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">0</text><text x="854.2" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">10</text><text x="884.4" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">20</text><text x="914.6" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">30</text><text x="944.8" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">40</text><text x="975" y="203" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">50</text><rect x="824" y="42.4" width="135.9" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="816" y="53" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Alto</text><rect x="824" y="80.4" width="90.6" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="816" y="91" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Lagoa</text><rect x="824" y="118.4" width="75.5" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="816" y="129" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Várzea</text><rect x="824" y="156.4" width="45.3" height="21.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="816" y="167" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Serra</text><line x1="824" y1="186" x2="975" y2="186" stroke="currentColor" stroke-width="2"/><line x1="824" y1="186" x2="824" y2="30" stroke="currentColor" stroke-width="2"/></g></svg><p>Qual gráfico representa a tabela?</p>',
      alternativas: ['Gráfico I', 'Gráfico II', 'Gráfico III', 'Gráfico IV'],
      correta: 0,
      resolucao: [
        'Cada linha da grade vale 5. Valores da tabela: Alto 30, Lagoa 45, Várzea 15, Serra 25.',
        'O gráfico I tem exatamente esses valores. No II, Alto e Lagoa estão trocados; no III, Várzea está em 20; no IV, as barras foram colocadas em ordem de tamanho.',
        '<span class="ok">Resposta: A) Gráfico I</span>'
      ],
      erros: {
        1: 'Quem marcou B não conferiu Alto e Lagoa: no gráfico II, os valores estão trocados.',
        2: 'Quem marcou C não conferiu Várzea: no gráfico III, a barra vai até 20.',
        3: 'Quem marcou D não conferiu os nomes: no gráfico IV, as barras estão em ordem de tamanho, mas fora do lugar de cada comunidade.'
      }
    },
    {
      id: 'd-9p2-19',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O pictograma mostra quantas sacas de feijão quatro agricultores colheram.</p><svg class="fig" viewBox="0 0 300 190" role="img"><text x="58" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Joca</text><circle cx="85" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="114" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="143" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><path d="M 172,7 A 11 11 0 0 0 172,29 Z" class="f2" stroke="currentColor" stroke-width="2"/><text x="58" y="52" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Fátima</text><circle cx="85" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="114" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="143" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="172" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="201" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="58" y="86" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Lauro</text><circle cx="85" cy="86" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="114" cy="86" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="58" y="120" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Rosa</text><circle cx="85" cy="120" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="114" cy="120" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="143" cy="120" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="172" cy="120" r="11" class="f2" stroke="currentColor" stroke-width="2"/><path d="M 201,109 A 11 11 0 0 0 201,131 Z" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="85" cy="158" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="104" y="158" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">= 10 sacas</text></svg><p>Qual lista tem os dados do pictograma?</p>',
      alternativas: [
        'Joca: 35; Fátima: 50; Lauro: 20; Rosa: 45',
        'Joca: 40; Fátima: 50; Lauro: 20; Rosa: 50',
        'Joca: 30; Fátima: 50; Lauro: 20; Rosa: 40',
        'Joca: 3,5; Fátima: 5; Lauro: 2; Rosa: 4,5'
      ],
      correta: 0,
      resolucao: [
        'Cada desenho inteiro vale 10 sacas; meio desenho vale 5.',
        'Joca: 3 desenhos e meio = 30 + 5 = 35. Fátima: 5 desenhos = 50. Lauro: 2 desenhos = 20. Rosa: 4 desenhos e meio = 45.',
        '<span class="ok">Resposta: A) Joca: 35; Fátima: 50; Lauro: 20; Rosa: 45</span>'
      ],
      erros: {
        1: 'Quem marcou B contou o meio desenho como um desenho inteiro.',
        2: 'Quem marcou C não contou os meios desenhos.',
        3: 'Quem marcou D contou os desenhos e não usou a legenda.'
      }
    },
    {
      id: 'd-9p2-20',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>A tabela mostra os picolés vendidos numa tarde de calor.</p><table><tr><th>Sabor</th><th>Coco</th><th>Cajá</th><th>Uva</th><th>Milho</th></tr><tr><th>Picolés</th><td>30</td><td>20</td><td>15</td><td>25</td></tr></table><p>Qual gráfico representa corretamente a tabela?</p>',
      alternativas: [
        '<svg class="fig" viewBox="0 0 300 180" role="img"><line x1="34" y1="127.7" x2="292" y2="127.7" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="105.3" x2="292" y2="105.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="83" x2="292" y2="83" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="60.7" x2="292" y2="60.7" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="38.3" x2="292" y2="38.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="16" x2="292" y2="16" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="27" y="150" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="27" y="105.3" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">10</text><text x="27" y="60.7" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="27" y="16" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">30</text><rect x="48.2" y="16" width="36.1" height="134" class="f1" stroke="currentColor" stroke-width="2"/><text x="66.3" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">Coco</text><rect x="112.7" y="60.7" width="36.1" height="89.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="130.8" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">Cajá</text><rect x="177.2" y="38.3" width="36.1" height="111.7" class="f1" stroke="currentColor" stroke-width="2"/><text x="195.3" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">Uva</text><rect x="241.7" y="83" width="36.1" height="67" class="f1" stroke="currentColor" stroke-width="2"/><text x="259.8" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">Milho</text><line x1="34" y1="150" x2="292" y2="150" stroke="currentColor" stroke-width="2"/><line x1="34" y1="150" x2="34" y2="10" stroke="currentColor" stroke-width="2"/></svg>Gráfico de colunas',
        '<svg class="fig" viewBox="0 0 300 180" role="img"><text x="46" y="18" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Coco</text><circle cx="73" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="102" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="131" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="46" y="50" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Cajá</text><circle cx="73" cy="50" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="102" cy="50" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="46" y="82" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Uva</text><circle cx="73" cy="82" r="11" class="f2" stroke="currentColor" stroke-width="2"/><path d="M 102,71 A 11 11 0 0 0 102,93 Z" class="f2" stroke="currentColor" stroke-width="2"/><text x="46" y="114" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Milho</text><circle cx="73" cy="114" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="102" cy="114" r="11" class="f2" stroke="currentColor" stroke-width="2"/><path d="M 131,103 A 11 11 0 0 0 131,125 Z" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="73" cy="150" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="92" y="150" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">= 10 picolés</text></svg>Pictograma',
        '<svg class="fig" viewBox="0 0 300 180" role="img"><path d="M 90,90 L 90,12 A 78 78 0 0 1 168,90 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 90,90 L 168,90 A 78 78 0 0 1 90,168 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 90,90 L 90,168 A 78 78 0 0 1 12,90 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 90,90 L 12,90 A 78 78 0 0 1 90,12 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="190" y="40" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="212" y="48" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">Coco</text><rect x="190" y="68" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="212" y="76" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">Cajá</text><rect x="190" y="96" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="212" y="104" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">Uva</text><rect x="190" y="124" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="212" y="132" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">Milho</text></svg>Gráfico de setores',
        '<svg class="fig" viewBox="0 0 300 180" role="img"><line x1="95.3" y1="8" x2="95.3" y2="150" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="132.5" y1="8" x2="132.5" y2="150" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="169.8" y1="8" x2="169.8" y2="150" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="207.1" y1="8" x2="207.1" y2="150" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="244.3" y1="8" x2="244.3" y2="150" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="281.6" y1="8" x2="281.6" y2="150" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="58" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">0</text><text x="132.5" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">10</text><text x="207.1" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">20</text><text x="281.6" y="167" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">30</text><rect x="58" y="15.8" width="223.6" height="19.9" class="f1" stroke="currentColor" stroke-width="2"/><text x="50" y="25.8" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Coco</text><rect x="58" y="51.3" width="149.1" height="19.9" class="f1" stroke="currentColor" stroke-width="2"/><text x="50" y="61.3" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Cajá</text><rect x="58" y="86.8" width="111.8" height="19.9" class="f1" stroke="currentColor" stroke-width="2"/><text x="50" y="96.8" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Uva</text><rect x="58" y="122.3" width="149.1" height="19.9" class="f1" stroke="currentColor" stroke-width="2"/><text x="50" y="132.3" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Milho</text><line x1="58" y1="150" x2="281.6" y2="150" stroke="currentColor" stroke-width="2"/><line x1="58" y1="150" x2="58" y2="4" stroke="currentColor" stroke-width="2"/></svg>Gráfico de barras'
      ],
      correta: 1,
      resolucao: [
        'No pictograma, cada desenho vale 10 picolés e meio desenho vale 5.',
        'Coco: 3 desenhos = 30. Cajá: 2 = 20. Uva: 1 e meio = 15. Milho: 2 e meio = 25. Igual à tabela.',
        'Nos outros: colunas com uva e milho trocados; setores iguais; barras com milho em 20.',
        '<span class="ok">Resposta: B) o pictograma</span>'
      ],
      erros: {
        0: 'Quem marcou A não conferiu uva e milho: no gráfico de colunas, os valores estão trocados.',
        2: 'Quem marcou C não conferiu os setores: eles são iguais, mas os sabores têm quantidades diferentes.',
        3: 'Quem marcou D não conferiu o milho: no gráfico de barras, a barra do milho vai só até 20.'
      }
    },
    {
      id: 'd-9p2-21',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Numa pesquisa, <b>120 alunos</b> avaliaram a merenda da escola.</p><table><tr><th>Avaliação</th><th>Ótimo</th><th>Bom</th><th>Regular</th><th>Ruim</th></tr><tr><th>Alunos</th><td>60</td><td>30</td><td>20</td><td>10</td></tr></table><svg class="fig" viewBox="0 0 1004 186" role="img"><g><text x="129" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico I</text><path d="M 76,108 L 76,44 A 64 64 0 0 1 140,108 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 76,108 L 140,108 A 64 64 0 0 1 12,108 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 76,108 L 12,108 A 64 64 0 0 1 44,52.6 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 76,108 L 44,52.6 A 64 64 0 0 1 76,44 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="150" y="58" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="172" y="66" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Ótimo</text><rect x="150" y="86" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="172" y="94" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Bom</text><rect x="150" y="114" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="172" y="122" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Regular</text><rect x="150" y="142" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="172" y="150" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Ruim</text></g><g><text x="379" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico II</text><path d="M 326,108 L 326,44 A 64 64 0 0 1 390,108 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 326,108 L 390,108 A 64 64 0 0 1 326,172 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 326,108 L 326,172 A 64 64 0 0 1 262,108 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 326,108 L 262,108 A 64 64 0 0 1 326,44 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="400" y="58" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="422" y="66" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Ótimo</text><rect x="400" y="86" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="422" y="94" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Bom</text><rect x="400" y="114" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="422" y="122" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Regular</text><rect x="400" y="142" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="422" y="150" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Ruim</text></g><g><text x="629" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico III</text><path d="M 576,108 L 576,44 A 64 64 0 0 1 576,172 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 576,108 L 576,172 A 64 64 0 0 1 512,108 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 576,108 L 512,108 A 64 64 0 0 1 544,52.6 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 576,108 L 544,52.6 A 64 64 0 0 1 576,44 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="650" y="58" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="672" y="66" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Ótimo</text><rect x="650" y="86" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="672" y="94" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Bom</text><rect x="650" y="114" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="672" y="122" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Regular</text><rect x="650" y="142" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="672" y="150" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Ruim</text></g><g><text x="879" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico IV</text><path d="M 826,108 L 826,44 A 64 64 0 0 1 826,172 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 826,108 L 826,172 A 64 64 0 0 1 770.6,140 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 826,108 L 770.6,140 A 64 64 0 0 1 794,52.6 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 826,108 L 794,52.6 A 64 64 0 0 1 826,44 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="900" y="58" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="922" y="66" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Ótimo</text><rect x="900" y="86" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="922" y="94" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Bom</text><rect x="900" y="114" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="922" y="122" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Regular</text><rect x="900" y="142" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="922" y="150" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Ruim</text></g></svg><p>Qual gráfico de setores representa a pesquisa?</p>',
      alternativas: ['Gráfico I', 'Gráfico II', 'Gráfico III', 'Gráfico IV'],
      correta: 2,
      resolucao: [
        'Calculamos a fração de cada resposta: ótimo 60/120 = metade; bom 30/120 = um quarto.',
        'Regular: 20/120 = um sexto. Ruim: 10/120 = um doze avos (o menor setor).',
        'O gráfico III tem: ótimo com metade, bom com um quarto, regular maior que ruim e menor que bom.',
        '<span class="ok">Resposta: C) Gráfico III</span>'
      ],
      erros: {
        0: 'Quem marcou A trocou ótimo e bom: no gráfico I, o setor do bom é a metade do círculo.',
        1: 'Quem marcou B desenhou setores iguais para as quatro respostas.',
        3: 'Quem marcou D trocou bom e regular: no gráfico IV, o regular é maior que o bom.'
      }
    },
    {
      id: 'd-9p2-22',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>A tabela mostra as temperaturas máxima e mínima de quatro dias.</p><table><tr><th>Dia</th><th>Seg</th><th>Ter</th><th>Qua</th><th>Qui</th></tr><tr><th>Máxima (°C)</th><td>34</td><td>36</td><td>32</td><td>34</td></tr><tr><th>Mínima (°C)</th><td>22</td><td>24</td><td>22</td><td>20</td></tr></table><svg class="fig" viewBox="0 0 1004 240" role="img"><g><text x="129" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico I</text><line x1="38" y1="198.6" x2="236" y2="198.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="191.2" x2="236" y2="191.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="183.8" x2="236" y2="183.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="176.4" x2="236" y2="176.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="169" x2="236" y2="169" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="161.6" x2="236" y2="161.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="154.2" x2="236" y2="154.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="146.8" x2="236" y2="146.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="139.4" x2="236" y2="139.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="132" x2="236" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="124.6" x2="236" y2="124.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="117.2" x2="236" y2="117.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="109.8" x2="236" y2="109.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="102.4" x2="236" y2="102.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="95" x2="236" y2="95" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="87.6" x2="236" y2="87.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="80.2" x2="236" y2="80.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="72.8" x2="236" y2="72.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="65.4" x2="236" y2="65.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="38" y1="58" x2="236" y2="58" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="31" y="206" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="31" y="169" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">10</text><text x="31" y="132" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="31" y="95" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">30</text><text x="31" y="58" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><line x1="38" y1="206" x2="236" y2="206" stroke="currentColor" stroke-width="2"/><line x1="38" y1="206" x2="38" y2="52" stroke="currentColor" stroke-width="2"/><text x="62.8" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Seg</text><text x="112.3" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Ter</text><text x="161.8" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Qua</text><text x="211.3" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Qui</text><polyline points="62.8,124.6 112.3,117.2 161.8,124.6 211.3,132" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="62.8" cy="124.6" r="5" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="112.3" cy="117.2" r="5" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="161.8" cy="124.6" r="5" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="211.3" cy="132" r="5" class="f2" stroke="currentColor" stroke-width="2"/><polyline points="62.8,80.2 112.3,72.8 161.8,87.6 211.3,80.2" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="7 5"/><circle cx="62.8" cy="80.2" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="112.3" cy="72.8" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="161.8" cy="87.6" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="211.3" cy="80.2" r="5" class="f1" stroke="currentColor" stroke-width="2"/><rect x="70" y="30" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="92" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Máxima</text><rect x="160" y="30" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="182" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Mínima</text></g><g><text x="379" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico II</text><line x1="288" y1="198.6" x2="486" y2="198.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="191.2" x2="486" y2="191.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="183.8" x2="486" y2="183.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="176.4" x2="486" y2="176.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="169" x2="486" y2="169" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="161.6" x2="486" y2="161.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="154.2" x2="486" y2="154.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="146.8" x2="486" y2="146.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="139.4" x2="486" y2="139.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="132" x2="486" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="124.6" x2="486" y2="124.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="117.2" x2="486" y2="117.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="109.8" x2="486" y2="109.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="102.4" x2="486" y2="102.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="95" x2="486" y2="95" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="87.6" x2="486" y2="87.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="80.2" x2="486" y2="80.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="72.8" x2="486" y2="72.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="65.4" x2="486" y2="65.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="288" y1="58" x2="486" y2="58" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="281" y="206" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="281" y="169" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">10</text><text x="281" y="132" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="281" y="95" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">30</text><text x="281" y="58" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><line x1="288" y1="206" x2="486" y2="206" stroke="currentColor" stroke-width="2"/><line x1="288" y1="206" x2="288" y2="52" stroke="currentColor" stroke-width="2"/><text x="312.8" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Seg</text><text x="362.3" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Ter</text><text x="411.8" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Qua</text><text x="461.3" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Qui</text><polyline points="312.8,80.2 362.3,72.8 411.8,87.6 461.3,80.2" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="312.8" cy="80.2" r="5" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="362.3" cy="72.8" r="5" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="411.8" cy="87.6" r="5" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="461.3" cy="80.2" r="5" class="f2" stroke="currentColor" stroke-width="2"/><polyline points="312.8,124.6 362.3,117.2 411.8,124.6 461.3,132" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="7 5"/><circle cx="312.8" cy="124.6" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="362.3" cy="117.2" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="411.8" cy="124.6" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="461.3" cy="132" r="5" class="f1" stroke="currentColor" stroke-width="2"/><rect x="320" y="30" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="342" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Máxima</text><rect x="410" y="30" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="432" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Mínima</text></g><g><text x="629" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico III</text><line x1="538" y1="198.6" x2="736" y2="198.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="191.2" x2="736" y2="191.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="183.8" x2="736" y2="183.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="176.4" x2="736" y2="176.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="169" x2="736" y2="169" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="161.6" x2="736" y2="161.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="154.2" x2="736" y2="154.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="146.8" x2="736" y2="146.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="139.4" x2="736" y2="139.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="132" x2="736" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="124.6" x2="736" y2="124.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="117.2" x2="736" y2="117.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="109.8" x2="736" y2="109.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="102.4" x2="736" y2="102.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="95" x2="736" y2="95" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="87.6" x2="736" y2="87.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="80.2" x2="736" y2="80.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="72.8" x2="736" y2="72.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="65.4" x2="736" y2="65.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="538" y1="58" x2="736" y2="58" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="531" y="206" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="531" y="169" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">10</text><text x="531" y="132" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="531" y="95" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">30</text><text x="531" y="58" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><line x1="538" y1="206" x2="736" y2="206" stroke="currentColor" stroke-width="2"/><line x1="538" y1="206" x2="538" y2="52" stroke="currentColor" stroke-width="2"/><text x="562.8" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Seg</text><text x="612.3" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Ter</text><text x="661.8" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Qua</text><text x="711.3" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Qui</text><polyline points="562.8,80.2 612.3,87.6 661.8,72.8 711.3,80.2" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="562.8" cy="80.2" r="5" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="612.3" cy="87.6" r="5" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="661.8" cy="72.8" r="5" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="711.3" cy="80.2" r="5" class="f2" stroke="currentColor" stroke-width="2"/><polyline points="562.8,124.6 612.3,117.2 661.8,124.6 711.3,132" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="7 5"/><circle cx="562.8" cy="124.6" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="612.3" cy="117.2" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="661.8" cy="124.6" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="711.3" cy="132" r="5" class="f1" stroke="currentColor" stroke-width="2"/><rect x="570" y="30" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="592" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Máxima</text><rect x="660" y="30" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="682" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Mínima</text></g><g><text x="879" y="13" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">Gráfico IV</text><line x1="788" y1="198.6" x2="986" y2="198.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="191.2" x2="986" y2="191.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="183.8" x2="986" y2="183.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="176.4" x2="986" y2="176.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="169" x2="986" y2="169" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="161.6" x2="986" y2="161.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="154.2" x2="986" y2="154.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="146.8" x2="986" y2="146.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="139.4" x2="986" y2="139.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="132" x2="986" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="124.6" x2="986" y2="124.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="117.2" x2="986" y2="117.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="109.8" x2="986" y2="109.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="102.4" x2="986" y2="102.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="95" x2="986" y2="95" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="87.6" x2="986" y2="87.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="80.2" x2="986" y2="80.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="72.8" x2="986" y2="72.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="65.4" x2="986" y2="65.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="788" y1="58" x2="986" y2="58" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="781" y="206" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="781" y="169" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">10</text><text x="781" y="132" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="781" y="95" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">30</text><text x="781" y="58" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><line x1="788" y1="206" x2="986" y2="206" stroke="currentColor" stroke-width="2"/><line x1="788" y1="206" x2="788" y2="52" stroke="currentColor" stroke-width="2"/><text x="812.8" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Seg</text><text x="862.3" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Ter</text><text x="911.8" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Qua</text><text x="961.3" y="223" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Qui</text><polyline points="812.8,80.2 862.3,72.8 911.8,87.6 961.3,80.2" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="812.8" cy="80.2" r="5" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="862.3" cy="72.8" r="5" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="911.8" cy="87.6" r="5" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="961.3" cy="80.2" r="5" class="f2" stroke="currentColor" stroke-width="2"/><polyline points="812.8,124.6 862.3,117.2 911.8,124.6 961.3,117.2" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="7 5"/><circle cx="812.8" cy="124.6" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="862.3" cy="117.2" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="911.8" cy="124.6" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="961.3" cy="117.2" r="5" class="f1" stroke="currentColor" stroke-width="2"/><rect x="820" y="30" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="842" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Máxima</text><rect x="910" y="30" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="932" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Mínima</text></g></svg><p>Qual gráfico representa a tabela?</p>',
      alternativas: ['Gráfico I', 'Gráfico II', 'Gráfico III', 'Gráfico IV'],
      correta: 1,
      resolucao: [
        'Pela legenda, a linha com pontos laranja (contínua) é a máxima e a linha com pontos azuis (tracejada) é a mínima. Cada linha da grade vale 2 °C.',
        'A máxima tem de ficar sempre acima da mínima. A máxima sobe na terça (36) e cai na quarta (32); a mínima cai na quinta (20).',
        'Gráfico I: linhas trocadas. Gráfico III: máxima de terça e quarta trocadas. Gráfico IV: mínima de quinta em 24. Fica o gráfico II.',
        '<span class="ok">Resposta: B) Gráfico II</span>'
      ],
      erros: {
        0: 'Quem marcou A não conferiu a legenda: no gráfico I, a linha da máxima ficou abaixo da linha da mínima.',
        2: 'Quem marcou C não conferiu terça e quarta: no gráfico III, a máxima está trocada entre esses dias.',
        3: 'Quem marcou D não conferiu a mínima de quinta: no gráfico IV, ela está em 24, e não em 20.'
      }
    },
    {
      id: 'd-9p2-23',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Ana copiou numa tabela os dados do gráfico, mas errou um dos valores.</p><svg class="fig" viewBox="0 0 420 260" role="img"><line x1="41" y1="205.3" x2="412" y2="205.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="180.5" x2="412" y2="180.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="155.8" x2="412" y2="155.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="131" x2="412" y2="131" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="106.3" x2="412" y2="106.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="81.5" x2="412" y2="81.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="56.8" x2="412" y2="56.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="32" x2="412" y2="32" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="34" y="230" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="34" y="180.5" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">50</text><text x="34" y="131" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">100</text><text x="34" y="81.5" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">150</text><text x="34" y="32" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">200</text><rect x="61.4" y="155.8" width="51.9" height="74.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="87.4" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Dia 1</text><rect x="154.2" y="106.3" width="51.9" height="123.8" class="f1" stroke="currentColor" stroke-width="2"/><text x="180.1" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Dia 2</text><rect x="246.9" y="131" width="51.9" height="99" class="f1" stroke="currentColor" stroke-width="2"/><text x="272.9" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Dia 3</text><rect x="339.7" y="81.5" width="51.9" height="148.5" class="f1" stroke="currentColor" stroke-width="2"/><text x="365.6" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Dia 4</text><line x1="41" y1="230" x2="412" y2="230" stroke="currentColor" stroke-width="2"/><line x1="41" y1="230" x2="41" y2="26" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Visitantes da feira de ciências</text></svg><table><tr><th>Dia</th><th>Dia 1</th><th>Dia 2</th><th>Dia 3</th><th>Dia 4</th></tr><tr><th>Visitantes</th><td>75</td><td>125</td><td>100</td><td>175</td></tr></table><p>Qual dia está com o valor errado na tabela?</p>',
      alternativas: ['Dia 1', 'Dia 2', 'Dia 3', 'Dia 4'],
      correta: 3,
      resolucao: [
        'Os números do eixo vão de 50 em 50, e a linha do meio de cada intervalo vale 25.',
        'Lendo o gráfico: dia 1, 75; dia 2, 125; dia 3, 100; dia 4, 150.',
        'Na tabela, o dia 4 está com 175, mas a coluna vai só até 150.',
        '<span class="ok">Resposta: D) Dia 4</span>'
      ],
      erros: {
        0: 'Quem marcou A a coluna do dia 1 termina na linha do meio entre 50 e 100, ou seja, em 75, como na tabela.',
        1: 'Quem marcou B a coluna do dia 2 termina entre 100 e 150, na linha do meio: 125, como na tabela.',
        2: 'Quem marcou C a coluna do dia 3 vai até 100, como na tabela.'
      }
    },
    {
      id: 'd-9p2-24',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>O gráfico de setores mostra como a família de Lia divide o dinheiro do mês.</p><svg class="fig" viewBox="0 0 420 240" role="img"><path d="M 120,120 L 120,15 A 105 105 0 0 1 120,225 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 120,225 A 105 105 0 0 1 15,120 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 15,120 A 105 105 0 0 1 45.8,45.8 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 45.8,45.8 A 105 105 0 0 1 120,15 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="255" y="67" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="277" y="75" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Comida</text><rect x="255" y="97" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="277" y="105" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Transporte</text><rect x="255" y="127" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="277" y="135" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Luz</text><rect x="255" y="157" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="277" y="165" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Lazer</text></svg><p>Qual lista pode ter dado origem a esse gráfico? (valores em reais)</p>',
      alternativas: [
        'Comida: 800; Transporte: 400; Luz: 200; Lazer: 200',
        'Comida: 800; Transporte: 200; Luz: 400; Lazer: 200',
        'Comida: 800; Transporte: 400; Luz: 300; Lazer: 100',
        'Comida: 600; Transporte: 400; Luz: 200; Lazer: 200'
      ],
      correta: 0,
      resolucao: [
        'No gráfico: comida ocupa metade do círculo; transporte, um quarto; luz e lazer, um oitavo cada.',
        'Na lista certa, comida tem de ser metade do total, transporte um quarto e luz igual a lazer.',
        'Com 800, 400, 200 e 200 (total 1.600): 800 é metade, 400 é um quarto e 200 é um oitavo.',
        '<span class="ok">Resposta: A) Comida: 800; Transporte: 400; Luz: 200; Lazer: 200</span>'
      ],
      erros: {
        1: 'Quem marcou B trocou transporte e luz: no gráfico, transporte é um quarto do círculo e luz, um oitavo.',
        2: 'Quem marcou C viu que comida é a metade, mas não percebeu que luz e lazer têm setores iguais.',
        3: 'Quem marcou D não percebeu que comida ocupa metade do círculo: 600 não é metade de 1.400.'
      }
    },
    {
      id: 'd-9p2-25',
      descritor: '9P2',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>O gráfico mostra os animais de um sítio. Davi quer representar os mesmos dados num gráfico de setores.</p><svg class="fig" viewBox="0 0 420 250" role="img"><line x1="34" y1="193.1" x2="412" y2="193.1" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="166.3" x2="412" y2="166.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="139.4" x2="412" y2="139.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="112.6" x2="412" y2="112.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="85.7" x2="412" y2="85.7" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="58.9" x2="412" y2="58.9" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="32" x2="412" y2="32" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="27" y="220" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="27" y="193.1" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">5</text><text x="27" y="166.3" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">10</text><text x="27" y="139.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">15</text><text x="27" y="112.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="27" y="85.7" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">25</text><text x="27" y="58.9" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">30</text><text x="27" y="32" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">35</text><rect x="54.8" y="139.4" width="52.9" height="80.6" class="f1" stroke="currentColor" stroke-width="2"/><text x="81.3" y="237" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Bois</text><rect x="149.3" y="58.9" width="52.9" height="161.1" class="f1" stroke="currentColor" stroke-width="2"/><text x="175.8" y="237" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Cabras</text><rect x="243.8" y="166.3" width="52.9" height="53.7" class="f1" stroke="currentColor" stroke-width="2"/><text x="270.3" y="237" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Porcos</text><rect x="338.3" y="193.1" width="52.9" height="26.9" class="f1" stroke="currentColor" stroke-width="2"/><text x="364.8" y="237" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Ovelhas</text><line x1="34" y1="220" x2="412" y2="220" stroke="currentColor" stroke-width="2"/><line x1="34" y1="220" x2="34" y2="26" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Número de animais</text></svg><p>Qual deve ser o ângulo do setor dos porcos?</p>',
      alternativas: ['10°', '36°', '60°', '90°'],
      correta: 2,
      resolucao: [
        'Total de animais: 15 + 30 + 10 + 5 = 60.',
        'Os porcos são 10 de 60, ou seja, um sexto do total.',
        'O círculo tem 360°: um sexto de 360° é 360 ÷ 6 = 60°.',
        '<span class="ok">Resposta: C) 60°</span>'
      ],
      erros: {
        0: 'Quem marcou A usou o número de porcos como se fosse o ângulo.',
        1: 'Quem marcou B calculou 10% de 360°, como se o total de animais fosse 100.',
        3: 'Quem marcou D achou que, como são 4 tipos de animais, cada um fica com um quarto do círculo.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9p3',
  titulo: 'Problemas com tabelas e gráficos',
  anos: [6, 7, 8, 9],
  eixo: 'Probabilidade e estatística',
  descritores: ['9P3'],
  lab: { pagina: 'dados.html', aba: 'Ler gráficos e tabelas' },
  objetivo: 'Resolver problemas com dados apresentados em tabelas (simples e de dupla entrada) e gráficos: ler valores, comparar, calcular diferenças, totais e porcentagens e identificar tendências.',
  questoes: [
    {
      id: 'd-9p3-01',
      descritor: '9P3',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>O gráfico mostra a chuva registrada no sítio de Seu Dedé, de janeiro a maio.</p><svg class="fig" viewBox="0 0 420 260" role="img"><line x1="41" y1="199" x2="412" y2="199" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="168" x2="412" y2="168" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="137" x2="412" y2="137" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="106" x2="412" y2="106" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="75" x2="412" y2="75" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="44" x2="412" y2="44" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="34" y="230" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="34" y="199" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">50</text><text x="34" y="168" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">100</text><text x="34" y="137" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">150</text><text x="34" y="106" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">200</text><text x="34" y="75" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">250</text><text x="34" y="44" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">300</text><rect x="57.3" y="168" width="41.6" height="62" class="f1" stroke="currentColor" stroke-width="2"/><text x="78.1" y="157" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">100</text><text x="78.1" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Jan</text><rect x="131.5" y="137" width="41.6" height="93" class="f1" stroke="currentColor" stroke-width="2"/><text x="152.3" y="126" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">150</text><text x="152.3" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Fev</text><rect x="205.7" y="75" width="41.6" height="155" class="f1" stroke="currentColor" stroke-width="2"/><text x="226.5" y="64" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">250</text><text x="226.5" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mar</text><rect x="279.9" y="106" width="41.6" height="124" class="f1" stroke="currentColor" stroke-width="2"/><text x="300.7" y="95" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">200</text><text x="300.7" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Abr</text><rect x="354.1" y="199" width="41.6" height="31" class="f1" stroke="currentColor" stroke-width="2"/><text x="374.9" y="188" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">50</text><text x="374.9" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mai</text><line x1="41" y1="230" x2="412" y2="230" stroke="currentColor" stroke-width="2"/><line x1="41" y1="230" x2="41" y2="38" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Chuva (mm)</text></svg><p>Quantos milímetros choveu a mais no mês mais chuvoso do que no mês menos chuvoso?</p>',
      alternativas: ['250 mm', '300 mm', '200 mm', '750 mm'],
      correta: 2,
      resolucao: [
        'O mês mais chuvoso é o da coluna mais alta: março, com 250 mm.',
        'O menos chuvoso é o da coluna mais baixa: maio, com 50 mm.',
        '"Quanto a mais" pede uma subtração: 250 − 50 = 200 mm.',
        '<span class="ok">Resposta: C) 200 mm</span>'
      ],
      erros: {
        0: 'Quem marcou A respondeu só a chuva do mês mais chuvoso.',
        1: 'Quem marcou B somou o mês mais chuvoso com o menos chuvoso.',
        3: 'Quem marcou D somou a chuva de todos os meses.'
      }
    },
    {
      id: 'd-9p3-02',
      descritor: '9P3',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>A tabela mostra os alunos do 7º ano de uma escola.</p><table><tr><th>Turma</th><th>7º A</th><th>7º B</th><th>7º C</th></tr><tr><th>Meninos</th><td>15</td><td>12</td><td>18</td></tr><tr><th>Meninas</th><td>20</td><td>18</td><td>17</td></tr></table><p>Que porcentagem dos alunos do <b>7º B</b> são meninas?</p>',
      alternativas: ['60%', '40%', '18%', '30%'],
      correta: 0,
      resolucao: [
        'Total do 7º B: 12 meninos + 18 meninas = 30 alunos.',
        'Meninas do 7º B: 18 de 30. Fração: 18/30 = 0,6.',
        'Em porcentagem: 0,6 = 60%.',
        'Atenção: a pergunta é sobre o 7º B, então o total é 30, e não os 100 alunos da tabela toda.',
        '<span class="ok">Resposta: A) 60%</span>'
      ],
      erros: {
        1: 'Quem marcou B calculou a porcentagem de meninos do 7º B.',
        2: 'Quem marcou C dividiu as 18 meninas pelo total de alunos do 7º ano (100), e não pelo total do 7º B.',
        3: 'Quem marcou D confundiu o total de alunos do 7º B (30) com a porcentagem.'
      }
    },
    {
      id: 'd-9p3-03',
      descritor: '9P3',
      tipo: 'exemplo',
      nivel: 3,
      enunciado: '<p>O gráfico mostra o preço do quilo do feijão na feira, de janeiro a maio.</p><svg class="fig" viewBox="0 0 420 260" role="img"><line x1="34" y1="213.5" x2="412" y2="213.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="197" x2="412" y2="197" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="180.5" x2="412" y2="180.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="164" x2="412" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="147.5" x2="412" y2="147.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="131" x2="412" y2="131" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="114.5" x2="412" y2="114.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="98" x2="412" y2="98" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="81.5" x2="412" y2="81.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="65" x2="412" y2="65" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="48.5" x2="412" y2="48.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="32" x2="412" y2="32" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="27" y="230" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="27" y="197" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">2</text><text x="27" y="164" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">4</text><text x="27" y="131" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6</text><text x="27" y="98" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">8</text><text x="27" y="65" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">10</text><text x="27" y="32" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">12</text><line x1="34" y1="230" x2="412" y2="230" stroke="currentColor" stroke-width="2"/><line x1="34" y1="230" x2="34" y2="26" stroke="currentColor" stroke-width="2"/><text x="71.8" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Jan</text><text x="147.4" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Fev</text><text x="223" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mar</text><text x="298.6" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Abr</text><text x="374.2" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mai</text><polyline points="71.8,98 147.4,98 223,81.5 298.6,81.5 374.2,65" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="71.8" cy="98" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="147.4" cy="98" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="223" cy="81.5" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="298.6" cy="81.5" r="5" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="374.2" cy="65" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Preço do quilo do feijão (R$)</text></svg><p>De janeiro a maio, o preço aumentou quantos por cento?</p>',
      alternativas: ['2%', '25%', '20%', '125%'],
      correta: 1,
      resolucao: [
        'Cada linha da grade vale R$ 1,00. Em janeiro o quilo custava R$ 8,00; em maio, R$ 10,00.',
        'Aumento em reais: 10 − 8 = R$ 2,00.',
        'O aumento percentual compara o aumento com o preço inicial: 2 ÷ 8 = 0,25.',
        '0,25 = 25%. O preço subiu 25% de janeiro a maio.',
        '<span class="ok">Resposta: B) 25%</span>'
      ],
      erros: {
        0: 'Quem marcou A usou o aumento em reais (R$ 2,00) como se fosse a porcentagem.',
        2: 'Quem marcou C dividiu o aumento pelo preço de maio (2 ÷ 10), e não pelo preço de janeiro.',
        3: 'Quem marcou D dividiu 10 por 8 e não descontou os 100% do preço inicial.'
      }
    },
    {
      id: 'd-9p3-04',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>O pictograma mostra quantos alunos de cada ano participaram da gincana.</p><svg class="fig" viewBox="0 0 340 190" role="img"><text x="58" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º ano</text><circle cx="85" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="114" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="143" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="172" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><path d="M 201,7 A 11 11 0 0 0 201,29 Z" class="f2" stroke="currentColor" stroke-width="2"/><text x="58" y="52" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">7º ano</text><circle cx="85" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="114" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="143" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="172" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="58" y="86" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">8º ano</text><circle cx="85" cy="86" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="114" cy="86" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="143" cy="86" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="58" y="120" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">9º ano</text><circle cx="85" cy="120" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="114" cy="120" r="11" class="f2" stroke="currentColor" stroke-width="2"/><path d="M 143,109 A 11 11 0 0 0 143,131 Z" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="85" cy="158" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="104" y="158" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">= 10 alunos</text></svg><p>Quantos alunos do 6º ano participaram?</p>',
      alternativas: ['4,5', '40', '50', '45'],
      correta: 3,
      resolucao: [
        'Cada desenho inteiro vale 10 alunos; meio desenho vale 5.',
        '6º ano: 4 desenhos inteiros e meio: 40 + 5 = 45 alunos.',
        '<span class="ok">Resposta: D) 45</span>'
      ],
      erros: {
        0: 'Quem marcou A contou os desenhos e não usou a legenda.',
        1: 'Quem marcou B não contou o meio desenho.',
        2: 'Quem marcou C contou o meio desenho como um desenho inteiro.'
      }
    },
    {
      id: 'd-9p3-05',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A tabela mostra os livros emprestados pela biblioteca da escola numa semana.</p><table><tr><th>Dia</th><th>Segunda</th><th>Terça</th><th>Quarta</th><th>Quinta</th><th>Sexta</th></tr><tr><th>Livros</th><td>18</td><td>25</td><td>12</td><td>30</td><td>21</td></tr></table><p>Em que dia a biblioteca emprestou mais livros?</p>',
      alternativas: ['Quinta-feira', 'Terça-feira', 'Sexta-feira', '30'],
      correta: 0,
      resolucao: [
        'Procuramos o maior número da tabela: 30.',
        'O 30 está na coluna da quinta-feira.',
        '<span class="ok">Resposta: A) Quinta-feira</span>'
      ],
      erros: {
        1: 'Quem marcou B escolheu o dia com o segundo maior número de livros.',
        2: 'Quem marcou C escolheu o último dia da tabela.',
        3: 'Quem marcou D respondeu o número de livros, e não o dia.'
      }
    },
    {
      id: 'd-9p3-06',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>O gráfico mostra quantos alunos se inscreveram em cada oficina. Cada aluno se inscreveu em uma só oficina.</p><svg class="fig" viewBox="0 0 420 250" role="img"><line x1="34" y1="190.7" x2="412" y2="190.7" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="161.3" x2="412" y2="161.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="132" x2="412" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="102.7" x2="412" y2="102.7" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="73.3" x2="412" y2="73.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="44" x2="412" y2="44" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="27" y="220" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="27" y="190.7" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">3</text><text x="27" y="161.3" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6</text><text x="27" y="132" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">9</text><text x="27" y="102.7" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">12</text><text x="27" y="73.3" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">15</text><text x="27" y="44" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">18</text><rect x="54.8" y="102.7" width="52.9" height="117.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="81.3" y="91.7" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">12</text><text x="81.3" y="237" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Dança</text><rect x="149.3" y="141.8" width="52.9" height="78.2" class="f1" stroke="currentColor" stroke-width="2"/><text x="175.8" y="130.8" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">8</text><text x="175.8" y="237" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Teatro</text><rect x="243.8" y="73.3" width="52.9" height="146.7" class="f1" stroke="currentColor" stroke-width="2"/><text x="270.3" y="62.3" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">15</text><text x="270.3" y="237" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Música</text><rect x="338.3" y="122.2" width="52.9" height="97.8" class="f1" stroke="currentColor" stroke-width="2"/><text x="364.8" y="111.2" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">10</text><text x="364.8" y="237" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Pintura</text><line x1="34" y1="220" x2="412" y2="220" stroke="currentColor" stroke-width="2"/><line x1="34" y1="220" x2="34" y2="38" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Alunos inscritos</text></svg><p>Quantos alunos se inscreveram ao todo?</p>',
      alternativas: ['15', '45', '4', '35'],
      correta: 1,
      resolucao: [
        'Somamos os valores de todas as colunas.',
        '12 + 8 + 15 + 10 = 45 alunos.',
        '<span class="ok">Resposta: B) 45</span>'
      ],
      erros: {
        0: 'Quem marcou A respondeu só a oficina com mais alunos.',
        2: 'Quem marcou C contou o número de oficinas.',
        3: 'Quem marcou D esqueceu de somar uma das oficinas (pintura).'
      }
    },
    {
      id: 'd-9p3-07',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>O gráfico mostra quantos sacos de lixo reciclável cada turma recolheu.</p><svg class="fig" viewBox="0 0 420 230" role="img"><line x1="86.9" y1="26" x2="86.9" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="121.8" y1="26" x2="121.8" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="156.7" y1="26" x2="156.7" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="191.6" y1="26" x2="191.6" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="226.5" y1="26" x2="226.5" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="261.4" y1="26" x2="261.4" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="296.3" y1="26" x2="296.3" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="331.2" y1="26" x2="331.2" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="366.1" y1="26" x2="366.1" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="401" y1="26" x2="401" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="52" y="217" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">0</text><text x="121.8" y="217" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">10</text><text x="191.6" y="217" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">20</text><text x="261.4" y="217" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">30</text><text x="331.2" y="217" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">40</text><text x="401" y="217" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">50</text><rect x="52" y="35.6" width="244.3" height="24.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="44" y="47.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º A</text><rect x="52" y="79.1" width="139.6" height="24.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="44" y="91.3" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º B</text><rect x="52" y="122.6" width="314.1" height="24.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="44" y="134.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º C</text><rect x="52" y="166.1" width="209.4" height="24.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="44" y="178.3" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6º D</text><line x1="52" y1="200" x2="401" y2="200" stroke="currentColor" stroke-width="2"/><line x1="52" y1="200" x2="52" y2="22" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Sacos de lixo reciclável</text></svg><p>Quantos sacos o 6º C recolheu a mais que o 6º B?</p>',
      alternativas: ['65', '15', '25', '45'],
      correta: 2,
      resolucao: [
        'Cada linha da grade vale 5. O 6º C recolheu 45 sacos e o 6º B, 20.',
        '"Quantos a mais" é uma subtração: 45 − 20 = 25 sacos.',
        '<span class="ok">Resposta: C) 25</span>'
      ],
      erros: {
        0: 'Quem marcou A somou os valores das duas turmas.',
        1: 'Quem marcou B comparou o 6º C com o 6º D, e não com o 6º B.',
        3: 'Quem marcou D respondeu só o valor do 6º C.'
      }
    },
    {
      id: 'd-9p3-08',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>O gráfico mostra quantos picolés Dona Neném vendeu em cada mês.</p><svg class="fig" viewBox="0 0 440 260" role="img"><line x1="41" y1="183.5" x2="432" y2="183.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="137" x2="432" y2="137" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="90.5" x2="432" y2="90.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="44" x2="432" y2="44" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="34" y="230" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="34" y="183.5" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">50</text><text x="34" y="137" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">100</text><text x="34" y="90.5" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">150</text><text x="34" y="44" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">200</text><line x1="41" y1="230" x2="432" y2="230" stroke="currentColor" stroke-width="2"/><line x1="41" y1="230" x2="41" y2="38" stroke="currentColor" stroke-width="2"/><text x="73.6" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Jan</text><text x="138.8" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Fev</text><text x="203.9" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mar</text><text x="269.1" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Abr</text><text x="334.3" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mai</text><text x="399.4" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Jun</text><polyline points="73.6,118.4 138.8,90.5 203.9,109.1 269.1,81.2 334.3,62.6 399.4,99.8" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="73.6" cy="118.4" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="73.6" y="103.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">120</text><circle cx="138.8" cy="90.5" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="138.8" y="75.5" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">150</text><circle cx="203.9" cy="109.1" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="203.9" y="94.1" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">130</text><circle cx="269.1" cy="81.2" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="269.1" y="66.2" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">160</text><circle cx="334.3" cy="62.6" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="334.3" y="47.6" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">180</text><circle cx="399.4" cy="99.8" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="399.4" y="84.8" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">140</text><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Picolés vendidos</text></svg><p>Em quais meses as vendas <b>caíram</b> em relação ao mês anterior?</p>',
      alternativas: ['Só junho', 'Março e junho', 'Abril e maio', 'Janeiro e março'],
      correta: 1,
      resolucao: [
        'Vendas caem quando a linha desce de um mês para o seguinte.',
        'De fevereiro (150) para março (130) a linha desce; de maio (180) para junho (140) também. Nos outros meses ela sobe.',
        '<span class="ok">Resposta: B) Março e junho</span>'
      ],
      erros: {
        0: 'Quem marcou A não viu a queda de fevereiro (150) para março (130).',
        2: 'Quem marcou C escolheu meses em que as vendas subiram.',
        3: 'Quem marcou D incluiu janeiro, mas não há o mês anterior a janeiro no gráfico.'
      }
    },
    {
      id: 'd-9p3-09',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A tabela mostra os preços da cantina da escola.</p><table><tr><th>Produto</th><th>Suco</th><th>Pastel</th><th>Tapioca</th><th>Bolo</th></tr><tr><th>Preço</th><td>R$ 2,50</td><td>R$ 4,00</td><td>R$ 3,50</td><td>R$ 3,00</td></tr></table><p>Quanto Igor vai pagar por <b>2 sucos</b> e <b>3 pastéis</b>?</p>',
      alternativas: ['R$ 6,50', 'R$ 32,50', 'R$ 15,50', 'R$ 17,00'],
      correta: 3,
      resolucao: [
        'Sucos: 2 × 2,50 = R$ 5,00.',
        'Pastéis: 3 × 4,00 = R$ 12,00.',
        'Total: 5 + 12 = R$ 17,00.',
        '<span class="ok">Resposta: D) R$ 17,00</span>'
      ],
      erros: {
        0: 'Quem marcou A somou o preço de um suco e de um pastel só.',
        1: 'Quem marcou B juntou as quantidades (5 itens) e multiplicou pelo preço de um suco mais um pastel.',
        2: 'Quem marcou C trocou as quantidades: calculou 3 sucos e 2 pastéis.'
      }
    },
    {
      id: 'd-9p3-10',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>O gráfico mostra a chuva de cada mês do primeiro semestre.</p><svg class="fig" viewBox="0 0 440 260" role="img"><line x1="41" y1="206.8" x2="432" y2="206.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="183.5" x2="432" y2="183.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="160.3" x2="432" y2="160.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="137" x2="432" y2="137" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="113.7" x2="432" y2="113.7" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="90.5" x2="432" y2="90.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="67.3" x2="432" y2="67.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="44" x2="432" y2="44" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="34" y="230" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="34" y="206.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="34" y="183.5" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><text x="34" y="160.3" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">60</text><text x="34" y="137" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">80</text><text x="34" y="113.7" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">100</text><text x="34" y="90.5" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">120</text><text x="34" y="67.3" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">140</text><text x="34" y="44" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">160</text><rect x="55.3" y="137" width="36.5" height="93" class="f1" stroke="currentColor" stroke-width="2"/><text x="73.6" y="126" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">80</text><text x="73.6" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Jan</text><rect x="120.5" y="90.5" width="36.5" height="139.5" class="f1" stroke="currentColor" stroke-width="2"/><text x="138.8" y="79.5" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">120</text><text x="138.8" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Fev</text><rect x="185.7" y="113.7" width="36.5" height="116.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="203.9" y="102.7" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">100</text><text x="203.9" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mar</text><rect x="250.8" y="55.6" width="36.5" height="174.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="269.1" y="44.6" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">150</text><text x="269.1" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Abr</text><rect x="316" y="160.3" width="36.5" height="69.8" class="f1" stroke="currentColor" stroke-width="2"/><text x="334.3" y="149.3" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">60</text><text x="334.3" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mai</text><rect x="381.2" y="102.1" width="36.5" height="127.9" class="f1" stroke="currentColor" stroke-width="2"/><text x="399.4" y="91.1" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">110</text><text x="399.4" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Jun</text><line x1="41" y1="230" x2="432" y2="230" stroke="currentColor" stroke-width="2"/><line x1="41" y1="230" x2="41" y2="38" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Chuva (mm)</text></svg><p>Em quantos meses choveu <b>mais de 100 mm</b>?</p>',
      alternativas: ['3', '4', '2', '6'],
      correta: 0,
      resolucao: [
        'Meses com mais de 100 mm: fevereiro (120), abril (150) e junho (110).',
        'Março teve exatamente 100 mm: não é "mais de 100". São 3 meses.',
        '<span class="ok">Resposta: A) 3</span>'
      ],
      erros: {
        1: 'Quem marcou B contou também março, que teve exatamente 100 mm. "Mais de 100" não inclui o 100.',
        2: 'Quem marcou C esqueceu um dos meses (junho, com 110 mm).',
        3: 'Quem marcou D contou todos os meses.'
      }
    },
    {
      id: 'd-9p3-11',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>O gráfico mostra o esporte preferido dos alunos de uma escola.</p><svg class="fig" viewBox="0 0 430 240" role="img"><path d="M 120,120 L 120,15 A 105 105 0 0 1 152.4,219.9 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 152.4,219.9 A 105 105 0 0 1 20.1,152.4 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 20.1,152.4 A 105 105 0 0 1 58.3,35.1 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 58.3,35.1 A 105 105 0 0 1 120,15 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="250" y="67" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="272" y="75" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Futebol (45%)</text><rect x="250" y="97" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="272" y="105" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Vôlei (25%)</text><rect x="250" y="127" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="272" y="135" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Queimada (20%)</text><rect x="250" y="157" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="272" y="165" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Xadrez (10%)</text></svg><p>Que porcentagem dos alunos <b>não</b> escolheu futebol?</p>',
      alternativas: ['45%', '35%', '55%', '75%'],
      correta: 2,
      resolucao: [
        'O círculo todo representa 100% dos alunos.',
        'Quem não escolheu futebol: 100% − 45% = 55%. (Confira: 25% + 20% + 10% = 55%.)',
        '<span class="ok">Resposta: C) 55%</span>'
      ],
      erros: {
        0: 'Quem marcou A respondeu a porcentagem de quem escolheu futebol.',
        1: 'Quem marcou B somou só vôlei e xadrez, esquecendo a queimada.',
        3: 'Quem marcou D fez 100% − 25%, usando o vôlei no lugar do futebol.'
      }
    },
    {
      id: 'd-9p3-12',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O gráfico mostra como os <b>200 alunos</b> de uma escola chegam à escola.</p><svg class="fig" viewBox="0 0 430 240" role="img"><path d="M 120,120 L 120,15 A 105 105 0 0 1 181.7,204.9 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 181.7,204.9 A 105 105 0 0 1 20.1,152.4 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 20.1,152.4 A 105 105 0 0 1 58.3,35.1 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 58.3,35.1 A 105 105 0 0 1 120,15 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="250" y="67" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="272" y="75" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">A pé (40%)</text><rect x="250" y="97" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="272" y="105" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Ônibus (30%)</text><rect x="250" y="127" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="272" y="135" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Bicicleta (20%)</text><rect x="250" y="157" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="272" y="165" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Moto (10%)</text></svg><p>Quantos alunos vão de bicicleta?</p>',
      alternativas: ['40', '20', '80', '180'],
      correta: 0,
      resolucao: [
        'Bicicleta: 20% dos 200 alunos.',
        '20% de 200 = 0,2 × 200 = 40 alunos.',
        '<span class="ok">Resposta: A) 40</span>'
      ],
      erros: {
        1: 'Quem marcou B usou a porcentagem como se fosse a quantidade de alunos.',
        2: 'Quem marcou C calculou a quantidade de quem vai a pé (40%).',
        3: 'Quem marcou D subtraiu 200 − 20.'
      }
    },
    {
      id: 'd-9p3-13',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O gráfico mostra quantos meninos e meninas de cada ano participam do reforço escolar.</p><svg class="fig" viewBox="0 0 440 270" role="img"><line x1="34" y1="219.2" x2="432" y2="219.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="198.4" x2="432" y2="198.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="177.6" x2="432" y2="177.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="156.8" x2="432" y2="156.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="136" x2="432" y2="136" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="115.2" x2="432" y2="115.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="94.4" x2="432" y2="94.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="73.6" x2="432" y2="73.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="52.8" x2="432" y2="52.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="32" x2="432" y2="32" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="27" y="240" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="27" y="198.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">4</text><text x="27" y="156.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">8</text><text x="27" y="115.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">12</text><text x="27" y="73.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">16</text><text x="27" y="32" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><rect x="47.9" y="115.2" width="35.8" height="124.8" class="f1" stroke="currentColor" stroke-width="2"/><rect x="83.8" y="73.6" width="35.8" height="166.4" class="f2" stroke="currentColor" stroke-width="2"/><text x="83.8" y="257" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">6º</text><rect x="147.4" y="94.4" width="35.8" height="145.6" class="f1" stroke="currentColor" stroke-width="2"/><rect x="183.3" y="136" width="35.8" height="104" class="f2" stroke="currentColor" stroke-width="2"/><text x="183.3" y="257" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">7º</text><rect x="246.9" y="156.8" width="35.8" height="83.2" class="f1" stroke="currentColor" stroke-width="2"/><rect x="282.8" y="52.8" width="35.8" height="187.2" class="f2" stroke="currentColor" stroke-width="2"/><text x="282.8" y="257" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">8º</text><rect x="346.4" y="115.2" width="35.8" height="124.8" class="f1" stroke="currentColor" stroke-width="2"/><rect x="382.3" y="94.4" width="35.8" height="145.6" class="f2" stroke="currentColor" stroke-width="2"/><text x="382.3" y="257" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">9º</text><line x1="34" y1="240" x2="432" y2="240" stroke="currentColor" stroke-width="2"/><line x1="34" y1="240" x2="34" y2="26" stroke="currentColor" stroke-width="2"/><rect x="248" y="4" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="270" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Meninos</text><rect x="347" y="4" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="369" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Meninas</text></svg><p>Em qual ano a diferença entre o número de meninas e o de meninos é a maior?</p>',
      alternativas: ['6º ano', '7º ano', '8º ano', '9º ano'],
      correta: 2,
      resolucao: [
        'Cada linha da grade vale 2. Lemos as duas colunas de cada ano.',
        'Diferenças: 6º: 16 − 12 = 4; 7º: 14 − 10 = 4; 8º: 18 − 8 = 10; 9º: 14 − 12 = 2.',
        'A maior diferença é a do 8º ano.',
        '<span class="ok">Resposta: C) 8º ano</span>'
      ],
      erros: {
        0: 'Quem marcou A no 6º ano a diferença é 16 − 12 = 4.',
        1: 'Quem marcou B escolheu o ano com mais meninos. A diferença no 7º é 14 − 10 = 4.',
        3: 'Quem marcou D no 9º ano a diferença é 14 − 12 = 2.'
      }
    },
    {
      id: 'd-9p3-14',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A tabela mostra os litros de leite que quatro produtores entregaram à associação numa semana. A associação paga <b>R$ 2,50</b> por litro.</p><table><tr><th>Produtor</th><th>Seu Zé</th><th>Dona Ana</th><th>Seu Chico</th><th>Dona Lúcia</th></tr><tr><th>Leite (litros)</th><td>320</td><td>280</td><td>410</td><td>350</td></tr></table><p>Quanto recebeu o produtor que entregou mais leite?</p>',
      alternativas: ['R$ 875,00', 'R$ 1.025,00', 'R$ 3.400,00', 'R$ 412,50'],
      correta: 1,
      resolucao: [
        'Quem entregou mais foi Seu Chico: 410 litros.',
        'Valor: 410 × 2,50 = 410 × 2 + 410 × 0,5 = 820 + 205 = R$ 1.025,00.',
        '<span class="ok">Resposta: B) R$ 1.025,00</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou para Dona Lúcia (350 litros), que não é quem entregou mais.',
        2: 'Quem marcou C calculou o valor do leite de todos os produtores juntos.',
        3: 'Quem marcou D somou 410 + 2,50 em vez de multiplicar.'
      }
    },
    {
      id: 'd-9p3-15',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O gráfico mostra o número de alunos matriculados numa escola.</p><svg class="fig" viewBox="0 0 440 260" role="img"><line x1="41" y1="192.8" x2="432" y2="192.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="155.6" x2="432" y2="155.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="118.4" x2="432" y2="118.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="81.2" x2="432" y2="81.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="44" x2="432" y2="44" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="34" y="230" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="34" y="192.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">100</text><text x="34" y="155.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">200</text><text x="34" y="118.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">300</text><text x="34" y="81.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">400</text><text x="34" y="44" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">500</text><line x1="41" y1="230" x2="432" y2="230" stroke="currentColor" stroke-width="2"/><line x1="41" y1="230" x2="41" y2="38" stroke="currentColor" stroke-width="2"/><text x="80.1" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2020</text><text x="158.3" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2021</text><text x="236.5" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2022</text><text x="314.7" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2023</text><text x="392.9" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2024</text><polyline points="80.1,125.8 158.3,118.4 236.5,99.8 314.7,96.1 392.9,81.2" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="80.1" cy="125.8" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="80.1" y="110.8" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">280</text><circle cx="158.3" cy="118.4" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="158.3" y="103.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">300</text><circle cx="236.5" cy="99.8" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="236.5" y="84.8" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">350</text><circle cx="314.7" cy="96.1" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="314.7" y="81.1" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">360</text><circle cx="392.9" cy="81.2" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="392.9" y="66.2" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">400</text><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Alunos matriculados</text></svg><p>Entre quais anos seguidos houve o maior aumento de matrículas?</p>',
      alternativas: ['De 2020 para 2021', 'De 2021 para 2022', 'De 2022 para 2023', 'De 2023 para 2024'],
      correta: 1,
      resolucao: [
        'Calculamos o aumento de um ano para o seguinte: 300 − 280 = 20; 350 − 300 = 50; 360 − 350 = 10; 400 − 360 = 40.',
        'O maior aumento, 50 alunos, foi de 2021 para 2022 (é onde a linha sobe mais).',
        '<span class="ok">Resposta: B) De 2021 para 2022</span>'
      ],
      erros: {
        0: 'Quem marcou A de 2020 para 2021 o aumento foi de 20.',
        2: 'Quem marcou C de 2022 para 2023 o aumento foi de só 10.',
        3: 'Quem marcou D de 2023 para 2024 o aumento foi de 40, menor que 50.'
      }
    },
    {
      id: 'd-9p3-16',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A turma votou no nome do time da gincana. O gráfico mostra o resultado.</p><svg class="fig" viewBox="0 0 440 260" role="img"><line x1="34" y1="205.3" x2="432" y2="205.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="180.5" x2="432" y2="180.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="155.8" x2="432" y2="155.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="131" x2="432" y2="131" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="106.3" x2="432" y2="106.3" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="81.5" x2="432" y2="81.5" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="56.8" x2="432" y2="56.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="32" x2="432" y2="32" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="27" y="230" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="27" y="180.5" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="27" y="131" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><text x="27" y="81.5" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">60</text><text x="27" y="32" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">80</text><rect x="55.9" y="106.3" width="55.7" height="123.8" class="f1" stroke="currentColor" stroke-width="2"/><text x="83.8" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Estrelas</text><rect x="155.4" y="155.8" width="55.7" height="74.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="183.3" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Cometas</text><rect x="254.9" y="56.8" width="55.7" height="173.3" class="f1" stroke="currentColor" stroke-width="2"/><text x="282.8" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Foguetes</text><rect x="354.4" y="131" width="55.7" height="99" class="f1" stroke="currentColor" stroke-width="2"/><text x="382.3" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Planetas</text><line x1="34" y1="230" x2="432" y2="230" stroke="currentColor" stroke-width="2"/><line x1="34" y1="230" x2="34" y2="26" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Votos</text></svg><p>Quantos votos "Foguetes" teve a mais que "Cometas"?</p>',
      alternativas: ['100', '20', '30', '40'],
      correta: 3,
      resolucao: [
        'Os números do eixo vão de 20 em 20, e cada linha da grade vale 10.',
        'Foguetes: 70 votos. Cometas: 30 votos.',
        'Diferença: 70 − 30 = 40 votos.',
        '<span class="ok">Resposta: D) 40</span>'
      ],
      erros: {
        0: 'Quem marcou A somou os votos dos dois nomes.',
        1: 'Quem marcou B comparou "Foguetes" com "Estrelas".',
        2: 'Quem marcou C leu a coluna de "Foguetes" como 60, sem contar a linha do meio.'
      }
    },
    {
      id: 'd-9p3-17',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A tabela mostra os alunos inscritos na olimpíada de Matemática, por ano.</p><table><tr><th>Ano</th><th>6º</th><th>7º</th><th>8º</th><th>9º</th></tr><tr><th>Inscritos</th><td>80</td><td>70</td><td>60</td><td>40</td></tr></table><p>Que porcentagem dos inscritos é do 9º ano?</p>',
      alternativas: ['40%', '25%', '16%', '50%'],
      correta: 2,
      resolucao: [
        'Total de inscritos: 80 + 70 + 60 + 40 = 250.',
        'Parte do 9º ano: 40 ÷ 250 = 0,16.',
        '0,16 = 16%.',
        '<span class="ok">Resposta: C) 16%</span>'
      ],
      erros: {
        0: 'Quem marcou A usou a quantidade de inscritos do 9º ano como se fosse a porcentagem.',
        1: 'Quem marcou B achou que cada um dos 4 anos tem a mesma parte (um quarto).',
        3: 'Quem marcou D comparou o 9º ano com o 6º ano (40 ÷ 80), e não com o total.'
      }
    },
    {
      id: 'd-9p3-18',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O pictograma mostra quantas sacas de milho cada família colheu.</p><svg class="fig" viewBox="0 0 360 190" role="img"><text x="85" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Família A</text><circle cx="112" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="141" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="170" cy="18" r="11" class="f2" stroke="currentColor" stroke-width="2"/><path d="M 199,7 A 11 11 0 0 0 199,29 Z" class="f2" stroke="currentColor" stroke-width="2"/><text x="85" y="52" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Família B</text><circle cx="112" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="141" cy="52" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="85" y="86" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Família C</text><circle cx="112" cy="86" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="141" cy="86" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="170" cy="86" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="199" cy="86" r="11" class="f2" stroke="currentColor" stroke-width="2"/><path d="M 228,75 A 11 11 0 0 0 228,97 Z" class="f2" stroke="currentColor" stroke-width="2"/><text x="85" y="120" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Família D</text><circle cx="112" cy="120" r="11" class="f2" stroke="currentColor" stroke-width="2"/><circle cx="112" cy="158" r="11" class="f2" stroke="currentColor" stroke-width="2"/><text x="131" y="158" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">= 10 sacas de milho</text></svg><p>Quantas sacas as quatro famílias colheram ao todo?</p>',
      alternativas: ['11', '110', '100', '120'],
      correta: 1,
      resolucao: [
        'Cada desenho inteiro vale 10 sacas; meio desenho vale 5.',
        'A: 35; B: 20; C: 45; D: 10.',
        'Total: 35 + 20 + 45 + 10 = 110 sacas.',
        '<span class="ok">Resposta: B) 110</span>'
      ],
      erros: {
        0: 'Quem marcou A contou os desenhos e não usou a legenda.',
        2: 'Quem marcou C não contou os dois meios desenhos.',
        3: 'Quem marcou D contou cada meio desenho como um desenho inteiro.'
      }
    },
    {
      id: 'd-9p3-19',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A tabela mostra como os alunos de cada turno chegam à escola.</p><table><tr><th>Turno</th><th>A pé</th><th>Ônibus</th><th>Bicicleta</th></tr><tr><th>Manhã</th><td>25</td><td>40</td><td>15</td></tr><tr><th>Tarde</th><td>30</td><td>35</td><td>20</td></tr></table><p>Quantos alunos, ao todo, vão de ônibus?</p>',
      alternativas: ['75', '40', '165', '80'],
      correta: 0,
      resolucao: [
        'Os alunos que vão de ônibus estão na coluna "Ônibus".',
        'Manhã: 40. Tarde: 35. Total: 40 + 35 = 75 alunos.',
        '<span class="ok">Resposta: A) 75</span>'
      ],
      erros: {
        1: 'Quem marcou B contou só os alunos da manhã.',
        2: 'Quem marcou C somou todos os alunos da tabela.',
        3: 'Quem marcou D somou a linha da manhã (todos os alunos desse turno).'
      }
    },
    {
      id: 'd-9p3-20',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>O gráfico mostra o número de alunos da escolinha de futebol do bairro.</p><svg class="fig" viewBox="0 0 400 260" role="img"><line x1="41" y1="199" x2="392" y2="199" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="168" x2="392" y2="168" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="137" x2="392" y2="137" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="106" x2="392" y2="106" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="75" x2="392" y2="75" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="44" x2="392" y2="44" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="34" y="230" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="34" y="199" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="34" y="168" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><text x="34" y="137" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">60</text><text x="34" y="106" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">80</text><text x="34" y="75" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">100</text><text x="34" y="44" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">120</text><rect x="66.7" y="137" width="65.5" height="93" class="f1" stroke="currentColor" stroke-width="2"/><text x="99.5" y="126" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">60</text><text x="99.5" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2023</text><rect x="183.7" y="106" width="65.5" height="124" class="f1" stroke="currentColor" stroke-width="2"/><text x="216.5" y="95" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">80</text><text x="216.5" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2024</text><rect x="300.7" y="75" width="65.5" height="155" class="f1" stroke="currentColor" stroke-width="2"/><text x="333.5" y="64" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">100</text><text x="333.5" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2025</text><line x1="41" y1="230" x2="392" y2="230" stroke="currentColor" stroke-width="2"/><line x1="41" y1="230" x2="41" y2="38" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Alunos na escolinha de futebol</text></svg><p>De 2024 para 2025, o número de alunos aumentou quantos por cento?</p>',
      alternativas: ['20%', '125%', '80%', '25%'],
      correta: 3,
      resolucao: [
        'Em 2024 eram 80 alunos; em 2025, 100. Aumento: 100 − 80 = 20 alunos.',
        'Comparamos o aumento com o valor inicial (2024): 20 ÷ 80 = 0,25.',
        '0,25 = 25%.',
        '<span class="ok">Resposta: D) 25%</span>'
      ],
      erros: {
        0: 'Quem marcou A usou o aumento em alunos (20) como se fosse a porcentagem.',
        1: 'Quem marcou B dividiu 100 por 80 e não descontou os 100% iniciais.',
        2: 'Quem marcou C dividiu 80 por 100.'
      }
    },
    {
      id: 'd-9p3-21',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>O gráfico mostra o esporte preferido de <b>240 alunos</b>. O setor do vôlei tem um ângulo de <b>120°</b>.</p><svg class="fig" viewBox="0 0 430 240" role="img"><path d="M 120,120 L 120,15 A 105 105 0 0 1 225,120 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 225,120 A 105 105 0 0 1 67.5,210.9 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><text x="148.9" y="170" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">120°</text><path d="M 120,120 L 67.5,210.9 A 105 105 0 0 1 15,120 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 15,120 A 105 105 0 0 1 120,15 Z" class="f5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="255" y="67" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="277" y="75" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Futebol</text><rect x="255" y="97" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="277" y="105" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Vôlei</text><rect x="255" y="127" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="277" y="135" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Basquete</text><rect x="255" y="157" width="16" height="16" class="f5" stroke="currentColor" stroke-width="1.5"/><text x="277" y="165" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Natação</text></svg><p>Quantos alunos preferem vôlei?</p>',
      alternativas: ['120', '80', '60', '2'],
      correta: 1,
      resolucao: [
        'O círculo inteiro tem 360° e representa os 240 alunos.',
        '120° é a terça parte do círculo: 120 ÷ 360 = 1/3.',
        'Um terço de 240: 240 ÷ 3 = 80 alunos.',
        '<span class="ok">Resposta: B) 80</span>'
      ],
      erros: {
        0: 'Quem marcou A usou o ângulo como se fosse o número de alunos.',
        2: 'Quem marcou C achou que o vôlei é um quarto do círculo.',
        3: 'Quem marcou D dividiu 240 por 120.'
      }
    },
    {
      id: 'd-9p3-22',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>O gráfico mostra quantas mudas o projeto da escola plantou por ano.</p><svg class="fig" viewBox="0 0 420 260" role="img"><line x1="41" y1="199" x2="412" y2="199" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="168" x2="412" y2="168" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="137" x2="412" y2="137" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="106" x2="412" y2="106" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="75" x2="412" y2="75" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="44" x2="412" y2="44" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="34" y="230" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="34" y="199" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><text x="34" y="168" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40</text><text x="34" y="137" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">60</text><text x="34" y="106" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">80</text><text x="34" y="75" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">100</text><text x="34" y="44" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">120</text><line x1="41" y1="230" x2="412" y2="230" stroke="currentColor" stroke-width="2"/><line x1="41" y1="230" x2="41" y2="38" stroke="currentColor" stroke-width="2"/><text x="87.4" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2021</text><text x="180.1" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2022</text><text x="272.9" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2023</text><text x="365.6" y="247" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2024</text><polyline points="87.4,168 180.1,144.8 272.9,121.5 365.6,98.3" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="87.4" cy="168" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="87.4" y="153" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">40</text><circle cx="180.1" cy="144.8" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="180.1" y="129.8" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">55</text><circle cx="272.9" cy="121.5" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="272.9" y="106.5" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">70</text><circle cx="365.6" cy="98.3" r="5" class="f1" stroke="currentColor" stroke-width="2"/><text x="365.6" y="83.3" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">85</text><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Mudas plantadas</text></svg><p>Se o aumento de cada ano continuar igual, quantas mudas serão plantadas em <b>2026</b>?</p>',
      alternativas: ['115', '100', '130', '170'],
      correta: 0,
      resolucao: [
        'De um ano para o outro o aumento é sempre 15: 55 − 40 = 15; 70 − 55 = 15; 85 − 70 = 15.',
        'Em 2025: 85 + 15 = 100. Em 2026: 100 + 15 = 115 mudas.',
        '<span class="ok">Resposta: A) 115</span>'
      ],
      erros: {
        1: 'Quem marcou B calculou para 2025, e não para 2026.',
        2: 'Quem marcou C calculou para 2027.',
        3: 'Quem marcou D dobrou o valor de 2024.'
      }
    },
    {
      id: 'd-9p3-23',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>O gráfico mostra os gols de cada time no torneio da escola.</p><svg class="fig" viewBox="0 0 420 250" role="img"><line x1="34" y1="184.8" x2="412" y2="184.8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="149.6" x2="412" y2="149.6" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="114.4" x2="412" y2="114.4" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="79.2" x2="412" y2="79.2" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="44" x2="412" y2="44" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="27" y="220" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="27" y="184.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">4</text><text x="27" y="149.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">8</text><text x="27" y="114.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">12</text><text x="27" y="79.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">16</text><text x="27" y="44" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20</text><rect x="54.8" y="114.4" width="52.9" height="105.6" class="f1" stroke="currentColor" stroke-width="2"/><text x="81.3" y="103.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">12</text><text x="81.3" y="237" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Onças</text><rect x="149.3" y="61.6" width="52.9" height="158.4" class="f1" stroke="currentColor" stroke-width="2"/><text x="175.8" y="50.6" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">18</text><text x="175.8" y="237" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Carcarás</text><rect x="243.8" y="140.8" width="52.9" height="79.2" class="f1" stroke="currentColor" stroke-width="2"/><text x="270.3" y="129.8" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">9</text><text x="270.3" y="237" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Tatus</text><rect x="338.3" y="88" width="52.9" height="132" class="f1" stroke="currentColor" stroke-width="2"/><text x="364.8" y="77" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">15</text><text x="364.8" y="237" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Preás</text><line x1="34" y1="220" x2="412" y2="220" stroke="currentColor" stroke-width="2"/><line x1="34" y1="220" x2="34" y2="38" stroke="currentColor" stroke-width="2"/><text x="6" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Gols no torneio</text></svg><p>Qual afirmação é verdadeira?</p>',
      alternativas: [
        'Os Preás marcaram 5 gols a mais que as Onças.',
        'Onças e Tatus, juntos, marcaram menos gols que os Carcarás.',
        'Os Carcarás marcaram o dobro de gols dos Tatus.',
        'Os Preás marcaram a metade dos gols dos Carcarás.'
      ],
      correta: 2,
      resolucao: [
        'Conferimos cada afirmação com os valores do gráfico.',
        'Preás − Onças = 15 − 12 = 3 (falsa). Onças + Tatus = 21, mais que 18 (falsa). Metade de 18 é 9, e não 15 (falsa).',
        'Carcarás 18 e Tatus 9: 18 = 2 × 9. É verdadeira.',
        '<span class="ok">Resposta: C) Os Carcarás marcaram o dobro de gols dos Tatus.</span>'
      ],
      erros: {
        0: 'Quem marcou A não fez a conta: 15 − 12 = 3.',
        1: 'Quem marcou B não somou: 12 + 9 = 21, que é mais que 18.',
        3: 'Quem marcou D a metade de 18 é 9, e os Preás marcaram 15.'
      }
    },
    {
      id: 'd-9p3-24',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>O gráfico mostra a receita (o que entrou) e a despesa (o que saiu) da cantina, em reais.</p><svg class="fig" viewBox="0 0 440 270" role="img"><line x1="41" y1="227" x2="432" y2="227" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="214" x2="432" y2="214" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="201" x2="432" y2="201" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="188" x2="432" y2="188" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="175" x2="432" y2="175" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="162" x2="432" y2="162" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="149" x2="432" y2="149" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="136" x2="432" y2="136" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="123" x2="432" y2="123" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="110" x2="432" y2="110" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="97" x2="432" y2="97" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="84" x2="432" y2="84" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="71" x2="432" y2="71" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="58" x2="432" y2="58" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="45" x2="432" y2="45" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="41" y1="32" x2="432" y2="32" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="34" y="240" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">0</text><text x="34" y="214" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">100</text><text x="34" y="188" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">200</text><text x="34" y="162" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">300</text><text x="34" y="136" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">400</text><text x="34" y="110" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">500</text><text x="34" y="84" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">600</text><text x="34" y="58" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">700</text><text x="34" y="32" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">800</text><rect x="54.7" y="84" width="35.2" height="156" class="f1" stroke="currentColor" stroke-width="2"/><rect x="89.9" y="123" width="35.2" height="117" class="f2" stroke="currentColor" stroke-width="2"/><text x="89.9" y="257" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mar</text><rect x="152.4" y="110" width="35.2" height="130" class="f1" stroke="currentColor" stroke-width="2"/><rect x="187.6" y="162" width="35.2" height="78" class="f2" stroke="currentColor" stroke-width="2"/><text x="187.6" y="257" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Abr</text><rect x="250.2" y="58" width="35.2" height="182" class="f1" stroke="currentColor" stroke-width="2"/><rect x="285.4" y="84" width="35.2" height="156" class="f2" stroke="currentColor" stroke-width="2"/><text x="285.4" y="257" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mai</text><rect x="347.9" y="71" width="35.2" height="169" class="f1" stroke="currentColor" stroke-width="2"/><rect x="383.1" y="136" width="35.2" height="104" class="f2" stroke="currentColor" stroke-width="2"/><text x="383.1" y="257" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Jun</text><line x1="41" y1="240" x2="432" y2="240" stroke="currentColor" stroke-width="2"/><line x1="41" y1="240" x2="41" y2="26" stroke="currentColor" stroke-width="2"/><rect x="248" y="4" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="270" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Receita</text><rect x="347" y="4" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="369" y="12" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Despesa</text></svg><p>Em qual mês o lucro (receita − despesa) foi maior?</p>',
      alternativas: ['Março', 'Abril', 'Maio', 'Junho'],
      correta: 3,
      resolucao: [
        'Cada linha da grade vale 50 reais. Lemos receita e despesa de cada mês.',
        'Lucros: março 150; abril 200; maio 100; junho 650 − 400 = 250.',
        'O maior lucro foi em junho.',
        '<span class="ok">Resposta: D) Junho</span>'
      ],
      erros: {
        0: 'Quem marcou A em março o lucro foi 600 − 450 = 150.',
        1: 'Quem marcou B escolheu o mês de menor despesa. Em abril o lucro foi 500 − 300 = 200.',
        2: 'Quem marcou C escolheu o mês de maior receita. Em maio o lucro foi só 700 − 600 = 100.'
      }
    },
    {
      id: 'd-9p3-25',
      descritor: '9P3',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>A tabela mostra a atividade preferida de <b>120 alunos</b>. A professora vai fazer um gráfico de setores com esses dados.</p><table><tr><th>Atividade</th><th>Dança</th><th>Música</th><th>Teatro</th><th>Esporte</th></tr><tr><th>Alunos</th><td>30</td><td>40</td><td>25</td><td>25</td></tr></table><p>Qual deve ser o ângulo do setor do teatro?</p>',
      alternativas: ['25°', '90°', '285°', '75°'],
      correta: 3,
      resolucao: [
        'O círculo tem 360° para os 120 alunos: cada aluno vale 360 ÷ 120 = 3°.',
        'Teatro: 25 alunos × 3° = 75°.',
        '<span class="ok">Resposta: D) 75°</span>'
      ],
      erros: {
        0: 'Quem marcou A usou o número de alunos como se fosse o ângulo.',
        1: 'Quem marcou B achou que cada atividade fica com um quarto do círculo.',
        2: 'Quem marcou C calculou o ângulo de quem não escolheu teatro (360 − 75).'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9p4',
  titulo: 'Probabilidade',
  anos: [6, 7, 8, 9],
  eixo: 'Probabilidade e estatística',
  descritores: ['9P4'],
  lab: { pagina: 'dados.html', aba: 'Probabilidade' },
  objetivo: 'Calcular a probabilidade de um evento como a razão entre casos favoráveis e casos possíveis (dados, moedas, urnas, roletas e sorteios), descrevendo o espaço amostral, reconhecendo eventos certos e impossíveis e expressando o resultado como fração, decimal ou porcentagem.',
  questoes: [
    {
      id: 'd-9p4-01',
      descritor: '9P4',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>Uma urna tem <b>3 bolas azuis</b> e <b>5 bolas vermelhas</b>, todas do mesmo tamanho. Sem olhar, Ana vai tirar uma bola.</p><p>Qual é a probabilidade de a bola ser azul?</p>',
      alternativas: [
        '<span class="frac"><span>3</span><span>5</span></span>',
        '<span class="frac"><span>5</span><span>8</span></span>',
        '<span class="frac"><span>3</span><span>8</span></span>',
        '<span class="frac"><span>1</span><span>2</span></span>'
      ],
      correta: 2,
      resolucao: [
        'Casos possíveis: todas as bolas que podem sair, 3 + 5 = 8.',
        'Casos favoráveis: as bolas azuis, que são 3.',
        'Probabilidade = casos favoráveis ÷ casos possíveis = 3/8.',
        'Como 3/8 é menor que 1/2, é mais provável sair bola vermelha do que azul.',
        '<span class="ok">Resposta: C) <span class="frac"><span>3</span><span>8</span></span></span>'
      ],
      erros: {
        0: 'Quem marcou A comparou as azuis com as vermelhas (favoráveis ÷ desfavoráveis). O total de casos possíveis é 8.',
        1: 'Quem marcou B calculou a probabilidade de sair bola vermelha.',
        3: 'Quem marcou D achou que, como há duas cores, cada cor tem metade da chance. Mas há mais bolas vermelhas.'
      }
    },
    {
      id: 'd-9p4-02',
      descritor: '9P4',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>Bruno vai lançar <b>duas moedas</b> ao mesmo tempo.</p><p>Qual é a probabilidade de saírem <b>duas caras</b>?</p>',
      alternativas: [
        '<span class="frac"><span>1</span><span>4</span></span>',
        '<span class="frac"><span>1</span><span>3</span></span>',
        '<span class="frac"><span>1</span><span>2</span></span>',
        '<span class="frac"><span>3</span><span>4</span></span>'
      ],
      correta: 0,
      resolucao: [
        'Listamos todos os resultados (espaço amostral), com a 1ª moeda e a 2ª moeda: (cara; cara), (cara; coroa), (coroa; cara), (coroa; coroa).',
        'São 4 resultados, todos com a mesma chance.',
        'Só 1 deles tem duas caras: (cara; cara).',
        'Probabilidade: 1/4 (ou 25%).',
        '<span class="ok">Resposta: A) <span class="frac"><span>1</span><span>4</span></span></span>'
      ],
      erros: {
        1: 'Quem marcou B pensou em só 3 resultados (duas caras, uma cara, nenhuma cara). Mas "uma cara" pode acontecer de dois jeitos.',
        2: 'Quem marcou C pensou numa moeda só.',
        3: 'Quem marcou D calculou a probabilidade de sair pelo menos uma coroa.'
      }
    },
    {
      id: 'd-9p4-03',
      descritor: '9P4',
      tipo: 'exemplo',
      nivel: 3,
      enunciado: '<p>Dois dados comuns, de 6 faces, são lançados ao mesmo tempo.</p><p>Qual é a probabilidade de a <b>soma</b> dos pontos ser <b>7</b>?</p>',
      alternativas: [
        '<span class="frac"><span>1</span><span>12</span></span>',
        '<span class="frac"><span>7</span><span>36</span></span>',
        '<span class="frac"><span>1</span><span>11</span></span>',
        '<span class="frac"><span>1</span><span>6</span></span>'
      ],
      correta: 3,
      resolucao: [
        'Cada dado tem 6 faces: são 6 × 6 = 36 resultados possíveis, todos com a mesma chance.',
        'Pares com soma 7 (1º dado; 2º dado): (1; 6), (2; 5), (3; 4), (4; 3), (5; 2), (6; 1). São 6 casos favoráveis.',
        'Probabilidade: 6/36 = 1/6.',
        'Atenção: as somas de 2 a 12 não têm a mesma chance. Soma 2 só acontece com (1; 1); soma 7 acontece de 6 jeitos.',
        '<span class="ok">Resposta: D) <span class="frac"><span>1</span><span>6</span></span></span>'
      ],
      erros: {
        0: 'Quem marcou A contou só 3 pares, como se (1; 6) e (6; 1) fossem o mesmo resultado.',
        1: 'Quem marcou B usou a própria soma, 7, como número de casos favoráveis.',
        2: 'Quem marcou C pensou nas 11 somas possíveis (de 2 a 12), mas elas não têm a mesma chance.'
      }
    },
    {
      id: 'd-9p4-04',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A roleta da quermesse está dividida em 10 partes iguais.</p><svg class="fig" viewBox="0 0 380 240" role="img"><path d="M 120,120 L 120,15 A 105 105 0 0 1 181.7,35.1 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 181.7,35.1 A 105 105 0 0 1 219.9,87.6 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 219.9,87.6 A 105 105 0 0 1 219.9,152.4 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 219.9,152.4 A 105 105 0 0 1 181.7,204.9 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 181.7,204.9 A 105 105 0 0 1 120,225 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 120,225 A 105 105 0 0 1 58.3,204.9 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 58.3,204.9 A 105 105 0 0 1 20.1,152.4 Z" class="f4" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 20.1,152.4 A 105 105 0 0 1 20.1,87.6 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 20.1,87.6 A 105 105 0 0 1 58.3,35.1 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 58.3,35.1 A 105 105 0 0 1 120,15 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="255" y="67" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="277" y="75" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">Azul</text><rect x="255" y="97" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="277" y="105" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">Verde</text><rect x="255" y="127" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="277" y="135" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">Laranja</text><rect x="255" y="157" width="16" height="16" class="f4" stroke="currentColor" stroke-width="1.5"/><text x="277" y="165" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">Cinza</text><polygon points="110,3 130,3 120,28" class="f4" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><p>Girando a roleta, qual é a probabilidade de a seta parar numa parte <b>verde</b>?</p>',
      alternativas: [
        '<span class="frac"><span>1</span><span>4</span></span>',
        '<span class="frac"><span>3</span><span>10</span></span>',
        '<span class="frac"><span>3</span><span>7</span></span>',
        '<span class="frac"><span>1</span><span>10</span></span>'
      ],
      correta: 1,
      resolucao: [
        'Casos possíveis: as 10 partes iguais da roleta.',
        'Casos favoráveis: as partes verdes, que são 3. Probabilidade: 3/10.',
        '<span class="ok">Resposta: B) <span class="frac"><span>3</span><span>10</span></span></span>'
      ],
      erros: {
        0: 'Quem marcou A pensou que, como há 4 cores, cada cor tem a mesma chance.',
        2: 'Quem marcou C comparou as partes verdes com as que não são verdes.',
        3: 'Quem marcou D contou só uma parte verde.'
      }
    },
    {
      id: 'd-9p4-05',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um dado comum, com faces numeradas de 1 a 6, vai ser lançado.</p><p>Qual destes eventos é <b>impossível</b>?</p>',
      alternativas: ['Sair um número menor que 7', 'Sair um número par', 'Sair o número 7', 'Sair o número 1'],
      correta: 2,
      resolucao: [
        'Um evento impossível é aquele que nunca acontece: probabilidade 0.',
        'O dado não tem a face 7. Então "sair o número 7" é impossível.',
        '<span class="ok">Resposta: C) Sair o número 7</span>'
      ],
      erros: {
        0: 'Quem marcou A esse evento é certo: todas as faces são menores que 7.',
        1: 'Quem marcou B esse evento pode acontecer: 2, 4 ou 6.',
        3: 'Quem marcou D esse evento pode acontecer: o dado tem a face 1.'
      }
    },
    {
      id: 'd-9p4-06',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Uma urna tem 5 bolas numeradas com <b>2, 4, 6, 8 e 10</b>. Uma bola vai ser sorteada.</p><p>Qual destes eventos é <b>certo</b>?</p>',
      alternativas: ['Sair um número par', 'Sair o número 5', 'Sair um número maior que 4', 'Sair o número 10'],
      correta: 0,
      resolucao: [
        'Um evento certo é aquele que sempre acontece: probabilidade 1.',
        'Todas as bolas têm números pares. Então sempre vai sair um número par.',
        '<span class="ok">Resposta: A) Sair um número par</span>'
      ],
      erros: {
        1: 'Quem marcou B esse evento é impossível: não há bola com o 5.',
        2: 'Quem marcou C pode não acontecer: podem sair o 2 ou o 4.',
        3: 'Quem marcou D pode acontecer, mas não é certo: só 1 das 5 bolas tem o 10.'
      }
    },
    {
      id: 'd-9p4-07',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Na turma do 7º ano há <b>30 alunos</b>, dos quais <b>18 são meninas</b>. A professora vai sortear um aluno para ser o representante.</p><p>Qual é a probabilidade de ser sorteado um <b>menino</b>?</p>',
      alternativas: [
        '<span class="frac"><span>3</span><span>5</span></span>',
        '<span class="frac"><span>2</span><span>3</span></span>',
        '<span class="frac"><span>1</span><span>12</span></span>',
        '<span class="frac"><span>2</span><span>5</span></span>'
      ],
      correta: 3,
      resolucao: [
        'Meninos: 30 − 18 = 12.',
        'Probabilidade: 12/30. Simplificando (dividindo por 6): 2/5.',
        '<span class="ok">Resposta: D) <span class="frac"><span>2</span><span>5</span></span></span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a probabilidade de ser sorteada uma menina.',
        1: 'Quem marcou B dividiu meninos por meninas (12 ÷ 18). O total de casos possíveis é 30.',
        2: 'Quem marcou C pensou em um menino só.'
      }
    },
    {
      id: 'd-9p4-08',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Numa urna há 20 bolas numeradas de <b>1 a 20</b>. Uma bola vai ser sorteada.</p><p>Qual é a probabilidade, em porcentagem, de sair um <b>múltiplo de 5</b>?</p>',
      alternativas: ['4%', '20%', '25%', '5%'],
      correta: 1,
      resolucao: [
        'Múltiplos de 5 entre 1 e 20: 5, 10, 15 e 20. São 4 casos favoráveis em 20 possíveis.',
        'Probabilidade: 4/20 = 1/5 = 0,2 = 20%.',
        '<span class="ok">Resposta: B) 20%</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que os 4 casos favoráveis já são a porcentagem.',
        2: 'Quem marcou C dividiu 4 por 16 (favoráveis ÷ não favoráveis). O total é 20.',
        3: 'Quem marcou D contou um só múltiplo de 5 (1 ÷ 20).'
      }
    },
    {
      id: 'd-9p4-09',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Num saco há <b>2 bolas vermelhas</b>, <b>3 brancas</b> e <b>5 azuis</b>. Sem olhar, Caio tira uma bola.</p><p>Qual é a probabilidade, na forma decimal, de a bola ser <b>vermelha</b>?</p>',
      alternativas: ['0,2', '0,25', '0,5', '0,02'],
      correta: 0,
      resolucao: [
        'Total de bolas: 2 + 3 + 5 = 10. Vermelhas: 2.',
        'Probabilidade: 2/10 = 0,2.',
        '<span class="ok">Resposta: A) 0,2</span>'
      ],
      erros: {
        1: 'Quem marcou B dividiu as vermelhas pelas outras bolas (2 ÷ 8). O total é 10.',
        2: 'Quem marcou C achou que "sai vermelha ou não sai" dá sempre metade da chance.',
        3: 'Quem marcou D errou a vírgula: 2 ÷ 10 = 0,2.'
      }
    },
    {
      id: 'd-9p4-10',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Marta vai lançar <b>uma moeda</b> e <b>um dado comum</b>, de 6 faces, ao mesmo tempo.</p><p>Quantos resultados diferentes são possíveis?</p>',
      alternativas: ['8', '6', '12', '36'],
      correta: 2,
      resolucao: [
        'Para cada lado da moeda (cara ou coroa), o dado pode dar 6 resultados.',
        'Cara com 1, 2, 3, 4, 5 ou 6 (6 resultados) e coroa com 1, 2, 3, 4, 5 ou 6 (mais 6): 2 × 6 = 12.',
        '<span class="ok">Resposta: C) 12</span>'
      ],
      erros: {
        0: 'Quem marcou A somou 2 + 6 em vez de multiplicar.',
        1: 'Quem marcou B contou só os resultados do dado.',
        3: 'Quem marcou D calculou como se fossem dois dados.'
      }
    },
    {
      id: 'd-9p4-11',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Cada letra da palavra <b>PIPOCA</b> foi escrita num cartão. Os 6 cartões foram virados e embaralhados.</p><p>Qual é a probabilidade de Lia pegar um cartão com a letra <b>P</b>?</p>',
      alternativas: [
        '<span class="frac"><span>1</span><span>6</span></span>',
        '<span class="frac"><span>1</span><span>5</span></span>',
        '<span class="frac"><span>1</span><span>2</span></span>',
        '<span class="frac"><span>1</span><span>3</span></span>'
      ],
      correta: 3,
      resolucao: [
        'São 6 cartões (casos possíveis). A letra P aparece em 2 deles (casos favoráveis).',
        'Probabilidade: 2/6 = 1/3.',
        '<span class="ok">Resposta: D) <span class="frac"><span>1</span><span>3</span></span></span>'
      ],
      erros: {
        0: 'Quem marcou A contou só um cartão com P. A palavra tem dois.',
        1: 'Quem marcou B contou só as letras diferentes (P, I, O, C, A). Mas são 6 cartões.',
        2: 'Quem marcou C achou que "sai P ou não sai" dá metade da chance.'
      }
    },
    {
      id: 'd-9p4-12',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Em qual urna é <b>mais provável</b> tirar uma bola azul, sem olhar?</p><table><tr><th>Urna</th><th>A</th><th>B</th><th>C</th><th>D</th></tr><tr><th>Bolas azuis</th><td>2</td><td>3</td><td>1</td><td>4</td></tr><tr><th>Bolas vermelhas</th><td>3</td><td>5</td><td>1</td><td>8</td></tr></table>',
      alternativas: ['Urna A', 'Urna B', 'Urna C', 'Urna D'],
      correta: 2,
      resolucao: [
        'Calculamos, em cada urna, azuis ÷ total de bolas.',
        'A: 2/5 = 0,4. B: 3/8 = 0,375. C: 1/2 = 0,5. D: 4/12 ≈ 0,33.',
        'A maior probabilidade é a da urna C, mesmo tendo só 1 bola azul.',
        '<span class="ok">Resposta: C) Urna C</span>'
      ],
      erros: {
        0: 'Quem marcou A na urna A a probabilidade é 2/5 = 0,4, menor que 0,5.',
        1: 'Quem marcou B na urna B a probabilidade é 3/8 = 0,375.',
        3: 'Quem marcou D escolheu a urna com mais bolas azuis. Mas nela há o dobro de vermelhas: 4/12 = 1/3.'
      }
    },
    {
      id: 'd-9p4-13',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Duas moedas vão ser lançadas ao mesmo tempo.</p><p>Qual é a probabilidade de sair <b>pelo menos uma cara</b>?</p>',
      alternativas: [
        '<span class="frac"><span>1</span><span>2</span></span>',
        '<span class="frac"><span>3</span><span>4</span></span>',
        '<span class="frac"><span>2</span><span>3</span></span>',
        '<span class="frac"><span>1</span><span>4</span></span>'
      ],
      correta: 1,
      resolucao: [
        'Resultados: (cara; cara), (cara; coroa), (coroa; cara), (coroa; coroa). São 4.',
        'Têm pelo menos uma cara: os 3 primeiros. Probabilidade: 3/4.',
        '<span class="ok">Resposta: B) <span class="frac"><span>3</span><span>4</span></span></span>'
      ],
      erros: {
        0: 'Quem marcou A pensou numa moeda só.',
        2: 'Quem marcou C pensou em 3 resultados (duas caras, uma cara, nenhuma). Mas "uma cara" acontece de dois jeitos.',
        3: 'Quem marcou D calculou a probabilidade de saírem duas caras.'
      }
    },
    {
      id: 'd-9p4-14',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um dado comum, de 6 faces, vai ser lançado.</p><p>Qual é a probabilidade de sair um número <b>maior que 4</b>?</p>',
      alternativas: [
        '<span class="frac"><span>2</span><span>3</span></span>',
        '<span class="frac"><span>1</span><span>6</span></span>',
        '<span class="frac"><span>1</span><span>2</span></span>',
        '<span class="frac"><span>1</span><span>3</span></span>'
      ],
      correta: 3,
      resolucao: [
        'Números maiores que 4: 5 e 6. São 2 casos favoráveis em 6.',
        'Probabilidade: 2/6 = 1/3.',
        '<span class="ok">Resposta: D) <span class="frac"><span>1</span><span>3</span></span></span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a probabilidade de sair 4 ou menos.',
        1: 'Quem marcou B contou só o 5. O 6 também é maior que 4.',
        2: 'Quem marcou C contou o 4 junto: 4, 5 e 6. Mas o 4 não é maior que 4.'
      }
    },
    {
      id: 'd-9p4-15',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A previsão do tempo diz que a probabilidade de chover amanhã em Coreaú é de <b>35%</b>.</p><p>Qual é a probabilidade de <b>não</b> chover?</p>',
      alternativas: ['65%', '35%', '50%', '135%'],
      correta: 0,
      resolucao: [
        'Chover e não chover são eventos complementares: as duas probabilidades somam 100%.',
        'Não chover: 100% − 35% = 65%.',
        '<span class="ok">Resposta: A) 65%</span>'
      ],
      erros: {
        1: 'Quem marcou B repetiu a probabilidade de chover.',
        2: 'Quem marcou C achou que "chove ou não chove" tem sempre 50% de chance.',
        3: 'Quem marcou D somou 100% + 35%. Nenhuma probabilidade passa de 100%.'
      }
    },
    {
      id: 'd-9p4-16',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A tabela mostra as idades dos alunos do clube de leitura. Um aluno vai ser sorteado para ganhar um livro.</p><table><tr><th>Idade</th><th>11 anos</th><th>12 anos</th><th>13 anos</th></tr><tr><th>Alunos</th><td>6</td><td>8</td><td>4</td></tr></table><p>Qual é a probabilidade de o sorteado ter <b>12 anos</b>?</p>',
      alternativas: [
        '<span class="frac"><span>4</span><span>5</span></span>',
        '<span class="frac"><span>1</span><span>3</span></span>',
        '<span class="frac"><span>4</span><span>9</span></span>',
        '<span class="frac"><span>1</span><span>8</span></span>'
      ],
      correta: 2,
      resolucao: [
        'Total de alunos: 6 + 8 + 4 = 18 (casos possíveis).',
        'Alunos de 12 anos: 8 (casos favoráveis).',
        'Probabilidade: 8/18 = 4/9.',
        '<span class="ok">Resposta: C) <span class="frac"><span>4</span><span>9</span></span></span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu os 8 alunos de 12 anos pelos outros 10 alunos. O total é 18.',
        1: 'Quem marcou B pensou nas 3 idades como se tivessem a mesma chance.',
        3: 'Quem marcou D colocou 1 sobre os 8 alunos de 12 anos.'
      }
    },
    {
      id: 'd-9p4-17',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Uma urna tem <b>5 bolas azuis</b> e <b>7 vermelhas</b>. Rui tirou uma bola vermelha e <b>não a devolveu</b>.</p><p>Qual é a probabilidade de a próxima bola tirada ser azul?</p>',
      alternativas: [
        '<span class="frac"><span>5</span><span>12</span></span>',
        '<span class="frac"><span>5</span><span>11</span></span>',
        '<span class="frac"><span>5</span><span>6</span></span>',
        '<span class="frac"><span>4</span><span>11</span></span>'
      ],
      correta: 1,
      resolucao: [
        'Depois da retirada ficam 5 azuis e 6 vermelhas: 11 bolas.',
        'Probabilidade de azul: 5/11.',
        '<span class="ok">Resposta: B) <span class="frac"><span>5</span><span>11</span></span></span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu que a bola vermelha não foi devolvida: agora só há 11 bolas.',
        2: 'Quem marcou C dividiu as azuis pelas vermelhas que sobraram (5 ÷ 6).',
        3: 'Quem marcou D tirou uma bola azul, e não uma vermelha.'
      }
    },
    {
      id: 'd-9p4-18',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Observe a roleta.</p><svg class="fig" viewBox="0 0 380 240" role="img"><path d="M 120,120 L 120,15 A 105 105 0 0 1 120,225 Z" class="f1" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 120,225 A 105 105 0 0 1 15,120 Z" class="f2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 15,120 A 105 105 0 0 1 45.8,45.8 Z" class="f3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M 120,120 L 45.8,45.8 A 105 105 0 0 1 120,15 Z" class="f4" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="255" y="67" width="16" height="16" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="277" y="75" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">Azul</text><rect x="255" y="97" width="16" height="16" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="277" y="105" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">Laranja</text><rect x="255" y="127" width="16" height="16" class="f3" stroke="currentColor" stroke-width="1.5"/><text x="277" y="135" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">Verde</text><rect x="255" y="157" width="16" height="16" class="f4" stroke="currentColor" stroke-width="1.5"/><text x="277" y="165" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">Cinza</text><polygon points="110,3 130,3 120,28" class="f4" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><p>Girando a roleta, qual é a probabilidade de a seta parar no <b>azul</b>?</p>',
      alternativas: [
        '<span class="frac"><span>1</span><span>4</span></span>',
        '<span class="frac"><span>1</span><span>8</span></span>',
        '<span class="frac"><span>1</span><span>2</span></span>',
        '<span class="frac"><span>1</span><span>3</span></span>'
      ],
      correta: 2,
      resolucao: [
        'A chance de cada cor depende do tamanho da parte, e não do número de cores.',
        'A parte azul ocupa metade da roleta. Probabilidade: 1/2.',
        '<span class="ok">Resposta: C) <span class="frac"><span>1</span><span>2</span></span></span>'
      ],
      erros: {
        0: 'Quem marcou A pensou que, como há 4 cores, cada uma tem a mesma chance. Mas as partes têm tamanhos diferentes.',
        1: 'Quem marcou B confundiu o azul com uma das partes menores.',
        3: 'Quem marcou D comparou o azul com as outras 3 cores.'
      }
    },
    {
      id: 'd-9p4-19',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Uma rifa tem <b>200 números</b> e um só será sorteado. Maria comprou <b>15 números</b>.</p><p>Qual é a probabilidade, em porcentagem, de Maria ganhar?</p>',
      alternativas: ['15%', '1,5%', '75%', '7,5%'],
      correta: 3,
      resolucao: ['Probabilidade: 15/200.', '15 ÷ 200 = 0,075 = 7,5%.', '<span class="ok">Resposta: D) 7,5%</span>'],
      erros: {
        0: 'Quem marcou A achou que cada número vale 1%. Mas a rifa tem 200 números, e não 100.',
        1: 'Quem marcou B errou a vírgula: 15 ÷ 200 = 0,075 = 7,5%.',
        2: 'Quem marcou C errou a vírgula para o outro lado.'
      }
    },
    {
      id: 'd-9p4-20',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Dois dados comuns, de 6 faces, vão ser lançados.</p><p>Qual é a probabilidade de saírem <b>números iguais</b> nos dois dados?</p>',
      alternativas: [
        '<span class="frac"><span>1</span><span>6</span></span>',
        '<span class="frac"><span>1</span><span>36</span></span>',
        '<span class="frac"><span>1</span><span>12</span></span>',
        '<span class="frac"><span>1</span><span>2</span></span>'
      ],
      correta: 0,
      resolucao: [
        'Casos possíveis: 6 × 6 = 36.',
        'Números iguais: (1; 1), (2; 2), (3; 3), (4; 4), (5; 5), (6; 6). São 6.',
        'Probabilidade: 6/36 = 1/6.',
        '<span class="ok">Resposta: A) <span class="frac"><span>1</span><span>6</span></span></span>'
      ],
      erros: {
        1: 'Quem marcou B contou um só par de números iguais.',
        2: 'Quem marcou C somou as faces dos dois dados (12) para achar os casos possíveis.',
        3: 'Quem marcou D achou que "iguais ou diferentes" tem a mesma chance.'
      }
    },
    {
      id: 'd-9p4-21',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Na cantina há <b>3 sucos</b> (cajá, goiaba e maracujá) e <b>2 lanches</b> (pastel e tapioca). Ana vai escolher, ao acaso, um suco e um lanche.</p><p>Qual é a probabilidade de ela escolher <b>suco de cajá com pastel</b>?</p>',
      alternativas: [
        '<span class="frac"><span>1</span><span>5</span></span>',
        '<span class="frac"><span>1</span><span>3</span></span>',
        '<span class="frac"><span>1</span><span>6</span></span>',
        '<span class="frac"><span>1</span><span>2</span></span>'
      ],
      correta: 2,
      resolucao: [
        'Combinações possíveis: cada um dos 3 sucos com cada um dos 2 lanches: 3 × 2 = 6.',
        'Só 1 delas é cajá com pastel. Probabilidade: 1/6.',
        '<span class="ok">Resposta: C) <span class="frac"><span>1</span><span>6</span></span></span>'
      ],
      erros: {
        0: 'Quem marcou A somou 3 + 2 para achar os casos possíveis. Cada suco pode ir com cada lanche: 3 × 2.',
        1: 'Quem marcou B pensou só na escolha do suco.',
        3: 'Quem marcou D pensou só na escolha do lanche.'
      }
    },
    {
      id: 'd-9p4-22',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Uma urna tem <b>3 bolas azuis</b> e <b>7 vermelhas</b>.</p><p>Quantas bolas azuis é preciso <b>acrescentar</b> para que a probabilidade de tirar azul fique igual a <span class="frac"><span>1</span><span>2</span></span>?</p>',
      alternativas: ['5', '4', '7', '10'],
      correta: 1,
      resolucao: [
        'A probabilidade é 1/2 quando metade das bolas é azul, ou seja, quando há tantas azuis quanto vermelhas.',
        'São 7 vermelhas: precisa haver 7 azuis. Faltam 7 − 3 = 4.',
        'Confira: 7 azuis em 14 bolas: 7/14 = 1/2.',
        '<span class="ok">Resposta: B) 4</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que metade das 10 bolas (5) é o que falta acrescentar.',
        2: 'Quem marcou C quis ter 7 azuis, mas esqueceu as 3 que já estão na urna.',
        3: 'Quem marcou D achou que é preciso ter tantas azuis quanto o total atual de bolas.'
      }
    },
    {
      id: 'd-9p4-23',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Numa caixa há <b>2 bolas brancas</b> e <b>1 preta</b>. Duda tira duas bolas, uma depois da outra, <b>sem devolver</b> a primeira.</p><p>Qual é a probabilidade de as duas serem brancas?</p>',
      alternativas: [
        '<span class="frac"><span>4</span><span>9</span></span>',
        '<span class="frac"><span>2</span><span>3</span></span>',
        '<span class="frac"><span>1</span><span>2</span></span>',
        '<span class="frac"><span>1</span><span>3</span></span>'
      ],
      correta: 3,
      resolucao: [
        'Chame as brancas de B1 e B2 e a preta de P. Pares possíveis (sem ordem): B1 e B2; B1 e P; B2 e P. São 3, com a mesma chance.',
        'Só 1 par tem as duas brancas. Probabilidade: 1/3.',
        'Pelo outro caminho: 2/3 (1ª branca) × 1/2 (2ª branca, sobrando 1 branca e 1 preta) = 2/6 = 1/3.',
        '<span class="ok">Resposta: D) <span class="frac"><span>1</span><span>3</span></span></span>'
      ],
      erros: {
        0: 'Quem marcou A calculou como se a primeira bola fosse devolvida: 2/3 × 2/3.',
        1: 'Quem marcou B calculou só a chance da primeira bola ser branca.',
        2: 'Quem marcou C achou que "duas brancas ou não" tem metade da chance.'
      }
    },
    {
      id: 'd-9p4-24',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Dois dados comuns vão ser lançados. Pedro ganha se a soma for <b>7</b>; Ana ganha se a soma for <b>8</b>.</p><p>Quem tem mais chance de ganhar?</p>',
      alternativas: [
        'Pedro, porque 6 dos 36 resultados dão soma 7 e só 5 dão soma 8',
        'Ana, porque 8 é maior que 7',
        'Os dois têm a mesma chance, porque cada um escolheu uma soma',
        'Ana, porque há 8 resultados com soma 8'
      ],
      correta: 0,
      resolucao: [
        'Soma 7: (1; 6), (2; 5), (3; 4), (4; 3), (5; 2), (6; 1): 6 resultados.',
        'Soma 8: (2; 6), (3; 5), (4; 4), (5; 3), (6; 2): 5 resultados.',
        'Pedro tem 6/36 de chance e Ana, 5/36.',
        '<span class="ok">Resposta: A) Pedro, porque 6 dos 36 resultados dão soma 7 e só 5 dão soma 8</span>'
      ],
      erros: {
        1: 'Quem marcou B o tamanho do número não aumenta a chance; o que importa é quantos resultados dão cada soma.',
        2: 'Quem marcou C as somas não têm a mesma chance.',
        3: 'Quem marcou D contou errado: só 5 resultados dão soma 8.'
      }
    },
    {
      id: 'd-9p4-25',
      descritor: '9P4',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Numa aula de Ciências, a turma lançou uma tampinha de garrafa <b>200 vezes</b>. Ela caiu com a boca para cima <b>70 vezes</b>.</p><p>Qual é a melhor estimativa para a probabilidade de a tampinha cair com a boca para cima?</p>',
      alternativas: ['70%', '0,35%', '35%', '65%'],
      correta: 2,
      resolucao: [
        'Quando não dá para contar casos igualmente prováveis, estimamos a probabilidade pela frequência: vezes que aconteceu ÷ total de lançamentos.',
        '70 ÷ 200 = 0,35 = 35%.',
        '<span class="ok">Resposta: C) 35%</span>'
      ],
      erros: {
        0: 'Quem marcou A usou o número de vezes (70) como se fosse a porcentagem.',
        1: 'Quem marcou B errou a passagem para porcentagem: 0,35 = 35%, e não 0,35%.',
        3: 'Quem marcou D calculou a chance de cair com a boca para baixo.'
      }
    }
  ]
});
