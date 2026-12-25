// Listas de exercícios — eixo Números (Fase 3). Projetar em sala: uma questão por tela.
// Gabaritos conferidos por revisao/testes-listas/verificar-numeros.js.
(function () {
  // ---------- auxiliares de HTML ----------
  function F(a, b) { return '<span class="frac"><span>' + a + '</span><span>' + b + '</span></span>'; }
  function R(x) { return '<span class="raiz">' + x + '</span>'; }
  function fmt(v) { // número no padrão brasileiro, com "−" para negativos
    var s = String(Math.round(v * 1000) / 1000).replace('.', ',');
    return s.charAt(0) === '-' ? '−' + s.slice(1) : s;
  }

  // Reta numérica: o = { de, ate, passo, rotulos: [...], pontos: [[nome, valor], ...] }
  function reta(o) {
    var X0 = 40, X1 = 560, Y = 55;
    function x(v) { return (X0 + (v - o.de) / (o.ate - o.de) * (X1 - X0)).toFixed(2); }
    function rotulado(v) { return (o.rotulos || []).some(function (r) { return Math.abs(r - v) < 1e-9; }); }
    var n = Math.round((o.ate - o.de) / o.passo);
    var s = '<svg class="fig" viewBox="0 0 600 105">';
    s += '<line x1="' + (X0 - 25) + '" y1="' + Y + '" x2="' + (X1 + 25) + '" y2="' + Y + '" stroke="currentColor" stroke-width="2"/>';
    s += '<polygon points="' + (X1 + 35) + ',' + Y + ' ' + (X1 + 22) + ',' + (Y - 6) + ' ' + (X1 + 22) + ',' + (Y + 6) + '" fill="currentColor"/>';
    s += '<polygon points="' + (X0 - 35) + ',' + Y + ' ' + (X0 - 22) + ',' + (Y - 6) + ' ' + (X0 - 22) + ',' + (Y + 6) + '" fill="currentColor"/>';
    for (var k = 0; k <= n; k++) {
      var v = o.de + k * o.passo, h = rotulado(v) ? 11 : 7;
      s += '<line x1="' + x(v) + '" y1="' + (Y - h) + '" x2="' + x(v) + '" y2="' + (Y + h) + '" stroke="currentColor" stroke-width="2"/>';
    }
    (o.rotulos || []).forEach(function (r) {
      s += '<text x="' + x(r) + '" y="90" font-size="18" text-anchor="middle" fill="currentColor">' + fmt(r) + '</text>';
    });
    (o.pontos || []).forEach(function (p) {
      s += '<circle cx="' + x(p[1]) + '" cy="' + Y + '" r="7" class="f2" stroke="currentColor" stroke-width="2"/>' +
        '<text x="' + x(p[1]) + '" y="30" font-size="20" font-weight="bold" text-anchor="middle" fill="currentColor">' + p[0] + '</text>';
    });
    return s + '</svg>';
  }

  // Barra dividida em n partes iguais, as k primeiras pintadas (dentro de um <g>)
  function barraG(n, k, y, cls) {
    var w = 480 / n, s = '<g>';
    for (var i = 0; i < n; i++) {
      s += '<rect x="' + (60 + i * w).toFixed(2) + '" y="' + y + '" width="' + w.toFixed(2) + '" height="50" stroke="currentColor" stroke-width="2" ' +
        (i < k ? 'class="' + (cls || 'f1') + '"' : 'fill="none"') + '/>';
    }
    return s + '</g>';
  }
  function barra(n, k) { return '<svg class="fig" viewBox="0 0 600 90">' + barraG(n, k, 20) + '</svg>'; }

  // Pizza (círculo) em n setores iguais; setores de índice em "pintados" recebem a classe f2
  function pizza(n, pintados) {
    var cx = 150, cy = 110, r = 95, s = '<svg class="fig" viewBox="0 0 300 220">';
    for (var i = 0; i < n; i++) {
      var a0 = (-90 + i * 360 / n) * Math.PI / 180, a1 = (-90 + (i + 1) * 360 / n) * Math.PI / 180;
      s += '<path d="M ' + cx + ' ' + cy + ' L ' + (cx + r * Math.cos(a0)).toFixed(2) + ' ' + (cy + r * Math.sin(a0)).toFixed(2) +
        ' A ' + r + ' ' + r + ' 0 0 1 ' + (cx + r * Math.cos(a1)).toFixed(2) + ' ' + (cy + r * Math.sin(a1)).toFixed(2) + ' Z" stroke="currentColor" stroke-width="2" ' +
        (pintados.indexOf(i) >= 0 ? 'class="f2"' : 'fill="none"') + '/>';
    }
    return s + '</svg>';
  }

  // Quadrado com um quarto subdividido em 4 quadradinhos (partes de tamanhos diferentes)
  function quadradoMisto() {
    var rs = [
      [30, 10, 60, 60, true], [90, 10, 60, 60, false], [30, 70, 60, 60, false], [90, 70, 60, 60, false],
      [150, 10, 120, 120, false], [30, 130, 120, 120, false], [150, 130, 120, 120, true]
    ];
    return '<svg class="fig" viewBox="0 0 300 260">' + rs.map(function (q) {
      return '<rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" stroke="currentColor" stroke-width="2" ' +
        (q[4] ? 'class="f1"' : 'fill="none"') + '/>';
    }).join('') + '</svg>';
  }

  // Monta uma questão: a alternativa certa vai na posição "pos"; os distratores preenchem as outras, em ordem.
  function Q(id, tipo, nivel, enunciado, pos, certa, distratores, passos) {
    var alternativas = [], erros = {}, d = 0;
    for (var i = 0; i < 4; i++) {
      if (i === pos) alternativas.push(certa);
      else { var dd = distratores[d++]; alternativas.push(dd[0]); if (dd[1]) erros[i] = dd[1]; }
    }
    return {
      id: id, tipo: tipo, nivel: nivel, enunciado: enunciado, alternativas: alternativas, correta: pos,
      resolucao: passos.concat('<span class="ok">Resposta: ' + 'ABCD'[pos] + ') ' + certa + '</span>'),
      erros: erros
    };
  }
  function lista(o) { (window.LISTAS = window.LISTAS || []).push(o); }

  // =====================================================================
  // 1. Números inteiros
  // =====================================================================
  lista({
    id: 'n-inteiros', titulo: 'Números inteiros', anos: [7], eixo: 'Números', descritores: ['9N2', '9N3'],
    lab: { pagina: 'numeros.html', aba: 'Reta Numérica' },
    objetivo: 'Localizar números inteiros na reta, compará-los e fazer operações com eles.',
    questoes: [
      Q('n-inteiros-1', 'exemplo', 1,
        '<p>Observe a reta numérica. Os tracinhos estão igualmente espaçados.</p>' +
        reta({ de: -6, ate: 6, passo: 1, rotulos: [-5, 0, 5], pontos: [['P', -3]] }) +
        '<p>Qual número o ponto <b>P</b> representa?</p>',
        1, '−3',
        [['−4', 'Contou o tracinho do zero como se fosse um espaço.'],
         ['3', 'Esqueceu o sinal: P está à esquerda do zero, então é negativo.'],
         ['−2', 'Contou 3 espaços a partir do −5, e não a partir do zero.']],
        ['Entre 0 e 5 há 5 espaços iguais. Então cada espaço vale 1.',
         'À direita do zero ficam os números positivos; à esquerda, os negativos.',
         'P está 3 espaços à esquerda do zero.',
         'Logo, P representa o número −3.']),

      Q('n-inteiros-2', 'exemplo', 2,
        '<p>Um prédio tem garagens no subsolo. O térreo é o andar <b>0</b> e o 2º subsolo é o andar <b>−2</b>.</p>' +
        '<p>Um elevador sai do andar −2, sobe 7 andares e depois desce 3 andares. Em que andar ele para?</p>',
        0, '2',
        [['6', 'Ignorou o sinal do andar de partida: fez 2 + 7 − 3.'],
         ['−12', 'Tratou tudo como descida: −2 − 7 − 3.'],
         ['12', 'Somou tudo sem considerar os sinais: 2 + 7 + 3.']],
        ['Subir é somar; descer é subtrair. A conta é (−2) + 7 − 3.',
         '(−2) + 7: saindo do −2, sobe 2 andares até o 0 e mais 5 andares. Chega ao andar 5.',
         'Depois desce 3: 5 − 3 = 2.',
         'Na reta: −2 → 5 → 2.']),

      Q('n-inteiros-3', 'pratica', 1,
        '<p>Qual comparação é <b>verdadeira</b>?</p>',
        2, '−1 > −4',
        [['−7 > −2', 'Comparou só os algarismos (7 > 2). Mas −7 fica mais à esquerda na reta, então é menor.'],
         ['−5 > 0', 'Todo número negativo é menor que zero.'],
         ['−3 > 1', 'Todo número positivo é maior que qualquer negativo.']],
        ['Na reta, quanto mais à direita, maior é o número.',
         '−1 fica à direita de −4 (−1 está mais perto do zero). Por isso, −1 > −4.']),

      Q('n-inteiros-4', 'pratica', 1,
        '<p>Num jogo de tabuleiro, Davi estava com <b>−8</b> pontos e ganhou 5 pontos. Com quantos pontos ele ficou?</p>',
        3, '−3',
        [['3', 'Fez 8 − 5, mas esqueceu que o saldo continua negativo.'],
         ['−13', 'Somou 8 + 5 e manteve o sinal de menos.'],
         ['13', 'Somou 8 + 5 sem considerar o sinal.']],
        ['A conta é (−8) + 5.',
         'Sinais diferentes: fazemos 8 − 5 = 3 e mantemos o sinal do número de maior valor absoluto, o −8.',
         'Logo, (−8) + 5 = −3.']),

      Q('n-inteiros-5', 'pratica', 2,
        '<p>Na reta abaixo, os tracinhos estão igualmente espaçados.</p>' +
        reta({ de: -10, ate: 10, passo: 2, rotulos: [-10, 0, 10], pontos: [['P', -6]] }) +
        '<p>Qual número o ponto <b>P</b> representa?</p>',
        1, '−6',
        [['−3', 'Contou os espaços, mas cada espaço vale 2, e não 1.'],
         ['6', 'Esqueceu o sinal: P está à esquerda do zero.'],
         ['−4', 'Contou 3 espaços a partir do −10, e não a partir do zero.']],
        ['Entre 0 e 10 há 5 espaços. Cada espaço vale 10 ÷ 5 = 2.',
         'P está 3 espaços à esquerda do zero: 3 × 2 = 6 unidades.',
         'À esquerda do zero, o número é negativo: P = −6.']),

      Q('n-inteiros-6', 'pratica', 2,
        '<p>Qual é o valor da expressão abaixo?</p><p>(−12) ÷ (−3) × (−2)</p>',
        2, '−8',
        [['8', 'Errou o sinal no fim: positivo × negativo dá negativo.'],
         ['−2', 'Fez primeiro (−3) × (−2) = 6. Multiplicação e divisão são feitas na ordem em que aparecem.'],
         ['2', 'Fez a multiplicação primeiro e ainda errou o sinal.']],
        ['Multiplicação e divisão: da esquerda para a direita.',
         '(−12) ÷ (−3) = 4 (sinais iguais: resultado positivo).',
         '4 × (−2) = −8 (sinais diferentes: resultado negativo).']),

      Q('n-inteiros-7', 'pratica', 3,
        '<p>Qual é o valor de (−2)<sup>3</sup> + (−3)<sup>2</sup> − 4?</p>',
        0, '−3',
        [['13', 'Considerou (−2)³ = 8. Com expoente ímpar, o resultado continua negativo: (−2)³ = −8.'],
         ['−21', 'Considerou (−3)² = −9. Com expoente par, o resultado é positivo: (−3)² = 9.'],
         ['−16', 'Multiplicou a base pelo expoente: (−2) × 3 e (−3) × 2.']],
        ['(−2)³ = (−2) × (−2) × (−2) = 4 × (−2) = −8.',
         '(−3)² = (−3) × (−3) = 9.',
         '−8 + 9 − 4 = 1 − 4 = −3.']),

      Q('n-inteiros-8', 'pratica', 3,
        '<p>Um freezer estava a <b>−18 °C</b>. Faltou energia, e a temperatura subiu 3 °C por hora durante 4 horas. Quando a energia voltou, ela caiu 2 °C por hora durante 3 horas.</p><p>Qual é a temperatura final?</p>',
        3, '−12 °C',
        [['−24 °C', 'Trocou subir e descer: −18 − 12 + 6.'],
         ['−36 °C', 'Tratou tudo como queda: −18 − 12 − 6.'],
         ['24 °C', 'Esqueceu que a temperatura inicial era negativa: 18 + 12 − 6.']],
        ['Subiu 3 × 4 = 12 °C: −18 + 12 = −6 °C.',
         'Caiu 2 × 3 = 6 °C: −6 − 6 = −12 °C.'])
    ]
  });

  // =====================================================================
  // 2. Racionais e decimais na reta
  // =====================================================================
  lista({
    id: 'n-racionais-reta', titulo: 'Frações e decimais na reta', anos: [6, 7], eixo: 'Números', descritores: ['9N8', '9N5', '9N7'],
    lab: { pagina: 'numeros.html', aba: 'Reta Numérica' },
    objetivo: 'Localizar frações e decimais na reta, reconhecer as ordens decimais e passar de fração para decimal e porcentagem.',
    questoes: [
      Q('n-racionais-reta-1', 'exemplo', 1,
        '<p>Na reta abaixo, cada unidade foi dividida em partes iguais.</p>' +
        reta({ de: 0, ate: 2, passo: 0.25, rotulos: [0, 1, 2], pontos: [['P', 1.25]] }) +
        '<p>Que fração o ponto <b>P</b> representa?</p>',
        2, F(5, 4),
        [[F(5, 8), 'Contou 5 partes, mas usou o total de partes da figura (8). Cada unidade tem 4 partes.'],
         [F(1, 4), 'Olhou só o pedaço depois do 1 e esqueceu a unidade inteira.'],
         [F(4, 5), 'Inverteu numerador e denominador.']],
        ['Entre 0 e 1 há 4 partes iguais: cada parte vale ' + F(1, 4) + '.',
         'Do 0 até P há 5 partes: 5 × ' + F(1, 4) + ' = ' + F(5, 4) + '.',
         'Outra forma de ver: P = 1 + ' + F(1, 4) + ' = 1,25.']),

      Q('n-racionais-reta-2', 'exemplo', 2,
        '<p>Na corrida da escola, o cronômetro marcou <b>12,385</b> segundos para Kauã.</p>' +
        '<p>No número 12,385, o algarismo <b>8</b> ocupa a ordem dos:</p>',
        1, 'centésimos',
        [['décimos', 'Os décimos são a 1ª casa depois da vírgula, ocupada pelo 3.'],
         ['milésimos', 'Os milésimos são a 3ª casa depois da vírgula, ocupada pelo 5.'],
         ['dezenas', 'As dezenas ficam antes da vírgula: é o 1 de 12.']],
        ['Depois da vírgula, as ordens são: 1ª casa, décimos; 2ª casa, centésimos; 3ª casa, milésimos.',
         'Em 12,385: 3 décimos, 8 centésimos e 5 milésimos.',
         'O 8 está na 2ª casa depois da vírgula: vale 8 centésimos, ou seja, 0,08.']),

      Q('n-racionais-reta-3', 'pratica', 1,
        '<p>A fração ' + F(3, 4) + ' escrita na forma decimal é:</p>',
        0, '0,75',
        [['0,34', 'Juntou numerador e denominador. Fração é divisão: 3 ÷ 4.'],
         ['3,4', 'Separou os algarismos com vírgula. É preciso dividir 3 por 4.'],
         ['1,33', 'Dividiu 4 por 3, invertendo a fração.']],
        [F(3, 4) + ' significa 3 ÷ 4.',
         '3 ÷ 4 = 0,75. (Pense: ' + F(3, 4) + ' = ' + F(75, 100) + '.)']),

      Q('n-racionais-reta-4', 'pratica', 1,
        '<p>Entre 0 e 1, a reta foi dividida em partes iguais.</p>' +
        reta({ de: 0, ate: 1, passo: 0.1, rotulos: [0, 1], pontos: [['P', 0.7]] }) +
        '<p>Que número decimal o ponto <b>P</b> representa?</p>',
        3, '0,7',
        [['0,07', 'Cada parte vale 1 décimo (0,1), e não 1 centésimo.'],
         ['7', 'Esqueceu que P está entre 0 e 1.'],
         ['0,3', 'Contou as partes a partir do 1, de trás para a frente.']],
        ['De 0 a 1 há 10 partes iguais: cada uma vale ' + F(1, 10) + ' = 0,1.',
         'P está na 7ª marca depois do zero: 7 × 0,1 = 0,7.']),

      Q('n-racionais-reta-5', 'pratica', 2,
        '<p>Qual lista está em ordem <b>crescente</b> (do menor para o maior)?</p>',
        3, '0,125; 0,45; ' + F(1, 2) + '; 0,6',
        [['0,6; ' + F(1, 2) + '; 0,45; 0,125', 'Achou que mais casas decimais significam número maior. Essa lista está, na verdade, do maior para o menor.'],
         [F(1, 2) + '; 0,125; 0,45; 0,6', 'Leu ' + F(1, 2) + ' como 0,12. Fração é divisão: 1 ÷ 2 = 0,5.'],
         ['0,125; 0,45; 0,6; ' + F(1, 2), 'Leu ' + F(1, 2) + ' como 1,2. Fração é divisão: 1 ÷ 2 = 0,5.']],
        ['Escreva todos na forma decimal: ' + F(1, 2) + ' = 0,5.',
         'Iguale as casas decimais: 0,600; 0,450; 0,500; 0,125.',
         'Do menor para o maior: 0,125 &lt; 0,450 &lt; 0,500 &lt; 0,600.']),

      Q('n-racionais-reta-6', 'pratica', 2,
        reta({ de: -3, ate: 2, passo: 0.5, rotulos: [-3, -2, -1, 0, 1, 2], pontos: [['P', -3], ['Q', -1.5], ['R', -0.5], ['S', 1.5]] }) +
        '<p>Na reta acima, qual ponto representa o número −' + F(3, 2) + '?</p>',
        1, 'Ponto Q',
        [['Ponto P', 'Usou só o numerador (−3). Mas −' + F(3, 2) + ' é −3 ÷ 2 = −1,5.'],
         ['Ponto R', 'Andou 3 metades a partir do −2, e não a partir do zero.'],
         ['Ponto S', 'Esqueceu o sinal: ' + F(3, 2) + ' é positivo, −' + F(3, 2) + ' é negativo.']],
        ['Cada unidade foi dividida em 2 partes: cada parte vale ' + F(1, 2) + ' = 0,5.',
         '−' + F(3, 2) + ' = −1,5: fica entre −2 e −1, exatamente no meio.',
         'O ponto nessa posição é o Q.']),

      Q('n-racionais-reta-7', 'pratica', 3,
        '<p>Na reta numérica, o ponto <b>M</b> fica exatamente no meio entre ' + F(2, 5) + ' e ' + F(1, 2) + '. Qual número M representa?</p>',
        2, '0,45',
        [[F(3, 7), 'Somou numeradores e denominadores: (2 + 1)/(5 + 2). ' + F(3, 7) + ' fica entre os dois números, mas não no meio.'],
         ['0,9', 'Somou 0,4 + 0,5 e esqueceu de dividir por 2.'],
         [F(1, 10), 'Calculou a distância entre os números (0,5 − 0,4), e não o ponto do meio.']],
        ['Em decimal: ' + F(2, 5) + ' = 0,4 e ' + F(1, 2) + ' = 0,5.',
         'O ponto do meio é a média: (0,4 + 0,5) ÷ 2 = 0,9 ÷ 2 = 0,45.',
         'Confira: 0,4 &lt; 0,45 &lt; 0,5, e de M até cada lado a distância é 0,05.']),

      Q('n-racionais-reta-8', 'pratica', 3,
        '<p>No 7º ano, 3 de cada 8 alunos usam o ônibus escolar. Que porcentagem dos alunos isso representa?</p>',
        0, '37,5%',
        [['3,8%', 'Juntou os números 3 e 8. É preciso dividir 3 por 8.'],
         ['0,375%', 'Achou o decimal 0,375, mas esqueceu de multiplicar por 100.'],
         ['24%', 'Multiplicou 3 × 8.']],
        ['3 de cada 8 é a fração ' + F(3, 8) + '.',
         '3 ÷ 8 = 0,375.',
         '0,375 = ' + F('37,5', 100) + ' = 37,5%.'])
    ]
  });

  // =====================================================================
  // 3. MMC e MDC
  // =====================================================================
  lista({
    id: 'n-mmc-mdc', titulo: 'MMC e MDC', anos: [6], eixo: 'Números', descritores: ['9N1'],
    lab: { pagina: 'numeros.html', aba: 'MMC e MDC' },
    objetivo: 'Resolver problemas com mínimo múltiplo comum (MMC) e máximo divisor comum (MDC).',
    questoes: [
      Q('n-mmc-mdc-1', 'exemplo', 2,
        '<p>Dois ônibus escolares passam pela praça. O primeiro passa a cada <b>12 minutos</b>; o segundo, a cada <b>18 minutos</b>. Às 7 h, os dois passaram juntos.</p>' +
        '<p>Depois de quantos minutos eles vão passar juntos de novo pela primeira vez?</p>',
        0, '36 minutos',
        [['6 minutos', 'Calculou o MDC. Mas o tempo precisa ser múltiplo de 12 e de 18.'],
         ['216 minutos', 'Multiplicou 12 × 18. Isso dá um múltiplo comum, mas não o menor.'],
         ['30 minutos', 'Somou 12 + 18. Mas 30 não é múltiplo de 12.']],
        ['O 1º ônibus passa nos múltiplos de 12: 12, 24, 36, 48...',
         'O 2º ônibus passa nos múltiplos de 18: 18, 36, 54...',
         'O primeiro múltiplo comum é 36: é o MMC(12, 18).',
         'Pela fatoração: 12 = 2² × 3 e 18 = 2 × 3². MMC = 2² × 3² = 36.',
         'Eles passam juntos de novo às 7 h 36 min.']),

      Q('n-mmc-mdc-2', 'exemplo', 2,
        '<p>Para enfeitar a quadrilha junina, Ana tem uma fita de <b>120 cm</b> e outra de <b>84 cm</b>. Ela quer cortar as duas em pedaços do mesmo tamanho, o maior possível, sem sobrar fita.</p>' +
        '<p>Qual será o tamanho de cada pedaço?</p>',
        2, '12 cm',
        [['4 cm', '4 divide 120 e 84, mas não é o maior divisor comum.'],
         ['420 cm', 'Calculou o MMC. O pedaço não pode ser maior que a fita!'],
         ['36 cm', 'Subtraiu 120 − 84. Mas 36 não divide 84.']],
        ['O tamanho do pedaço deve dividir 120 e 84 ao mesmo tempo: é um divisor comum.',
         'Como queremos o maior, procuramos o MDC(120, 84).',
         'Fatorando: 120 = 2³ × 3 × 5 e 84 = 2² × 3 × 7. Fatores comuns, com o menor expoente: 2² × 3 = 12.',
         'Confira: 120 ÷ 12 = 10 pedaços e 84 ÷ 12 = 7 pedaços, sem sobra.']),

      Q('n-mmc-mdc-3', 'pratica', 1,
        '<p>Qual é o MMC de 4 e 6?</p>',
        3, '12',
        [['24', 'Multiplicou 4 × 6. 24 é múltiplo comum, mas não o menor.'],
         ['2', 'Calculou o MDC.'],
         ['10', 'Somou 4 + 6.']],
        ['Múltiplos de 4: 4, 8, 12, 16... Múltiplos de 6: 6, 12, 18...',
         'O menor múltiplo comum (sem contar o zero) é 12.']),

      Q('n-mmc-mdc-4', 'pratica', 1,
        '<p>Qual é o MDC de 18 e 24?</p>',
        1, '6',
        [['3', '3 divide os dois números, mas não é o maior divisor comum.'],
         ['72', 'Calculou o MMC.'],
         ['2', '2 divide os dois números, mas não é o maior divisor comum.']],
        ['Divisores de 18: 1, 2, 3, 6, 9, 18. Divisores de 24: 1, 2, 3, 4, 6, 8, 12, 24.',
         'O maior divisor comum é 6.']),

      Q('n-mmc-mdc-5', 'pratica', 2,
        '<p>Na mercearia, pratos descartáveis vêm em pacotes de 6 e copos, em pacotes de 8. Lucas quer comprar a <b>mesma quantidade</b> de pratos e de copos, só com pacotes fechados.</p>' +
        '<p>Qual é a menor quantidade de cada item que ele pode comprar?</p>',
        2, '24',
        [['48', 'Multiplicou 6 × 8. Funciona, mas não é a menor quantidade.'],
         ['14', 'Somou 6 + 8. Mas 14 não é múltiplo de 6 nem de 8.'],
         ['2', 'Calculou o MDC.']],
        ['A quantidade deve ser múltipla de 6 e de 8 ao mesmo tempo.',
         'Múltiplos de 8: 8, 16, 24... O 24 é o primeiro que também é múltiplo de 6.',
         'MMC(6, 8) = 24: são 4 pacotes de pratos e 3 de copos.']),

      Q('n-mmc-mdc-6', 'pratica', 2,
        '<p>Na feira, seu Antônio tem 36 laranjas e 60 tangerinas. Ele quer montar o <b>maior número possível</b> de saquinhos, cada um com a mesma quantidade de laranjas e a mesma quantidade de tangerinas, sem sobrar fruta.</p>' +
        '<p>Quantos saquinhos ele vai montar?</p>',
        0, '12',
        [['6', '6 divide 36 e 60, mas não é o maior divisor comum.'],
         ['180', 'Calculou o MMC.'],
         ['24', 'Subtraiu 60 − 36. Mas 24 não divide 36.']],
        ['O número de saquinhos precisa dividir 36 e 60 ao mesmo tempo.',
         'MDC(36, 60): 36 = 2² × 3² e 60 = 2² × 3 × 5. MDC = 2² × 3 = 12.',
         'Cada saquinho terá 36 ÷ 12 = 3 laranjas e 60 ÷ 12 = 5 tangerinas.']),

      Q('n-mmc-mdc-7', 'pratica', 3,
        '<p>Na festa junina, três cordões de luzes acabaram de piscar juntos. O primeiro pisca a cada 4 segundos; o segundo, a cada 6; e o terceiro, a cada 10.</p>' +
        '<p>Depois de quantos segundos os três vão piscar juntos de novo pela primeira vez?</p>',
        1, '60 segundos',
        [['240 segundos', 'Multiplicou 4 × 6 × 10. É múltiplo comum, mas não o menor.'],
         ['20 segundos', 'Somou 4 + 6 + 10. Mas 20 não é múltiplo de 6.'],
         ['120 segundos', '120 é múltiplo comum, mas existe um menor.']],
        ['Procuramos o MMC(4, 6, 10).',
         '4 = 2², 6 = 2 × 3 e 10 = 2 × 5. MMC = 2² × 3 × 5 = 60.',
         'Confira: 60 ÷ 4 = 15, 60 ÷ 6 = 10 e 60 ÷ 10 = 6.']),

      Q('n-mmc-mdc-8', 'pratica', 3,
        '<p>Seu Joaquim tem duas tábuas: uma de 240 cm e outra de 180 cm. Ele vai cortá-las em pedaços iguais, do maior tamanho possível, sem sobrar madeira.</p>' +
        '<p>Quantos pedaços ele terá ao todo?</p>',
        3, '7',
        [['60', 'Esse é o tamanho de cada pedaço (60 cm), e não o número de pedaços.'],
         ['14', 'Usou pedaços de 30 cm. 30 é divisor comum, mas não o maior.'],
         ['720', 'Calculou o MMC.']],
        ['Tamanho do pedaço: MDC(240, 180) = 60 cm.',
         'Tábua de 240 cm: 240 ÷ 60 = 4 pedaços. Tábua de 180 cm: 180 ÷ 60 = 3 pedaços.',
         'Total: 4 + 3 = 7 pedaços.'])
    ]
  });

  // =====================================================================
  // 4. Frações: significados e equivalência
  // =====================================================================
  lista({
    id: 'n-fracoes-equivalentes', titulo: 'Frações: significados e equivalência', anos: [6], eixo: 'Números', descritores: ['9N4', '9N6'],
    lab: { pagina: 'numeros.html', aba: 'Frações Equivalentes' },
    objetivo: 'Reconhecer a fração como parte de um todo e como divisão, e encontrar frações equivalentes.',
    questoes: [
      Q('n-fracoes-equivalentes-1', 'exemplo', 1,
        '<p>A barra de chocolate abaixo foi dividida em partes iguais. Rafa comeu a parte pintada.</p>' +
        barra(8, 3) +
        '<p>Que fração da barra Rafa comeu?</p>',
        3, F(3, 8),
        [[F(3, 5), 'Comparou as partes pintadas com as não pintadas. O todo tem 8 partes.'],
         [F(5, 8), 'Essa é a parte que sobrou.'],
         [F(8, 3), 'Inverteu: o denominador é o total de partes do todo.']],
        ['A barra inteira (o todo) tem 8 partes iguais: o denominador é 8.',
         'Rafa comeu 3 partes: o numerador é 3.',
         'Lemos ' + F(3, 8) + ' como “três oitavos”.']),

      Q('n-fracoes-equivalentes-2', 'exemplo', 2,
        '<p>Qual fração é <b>equivalente</b> a ' + F(2, 3) + '?</p>',
        1, F(8, 12),
        [[F(4, 5), 'Somou 2 no numerador e no denominador. Somar não gera fração equivalente.'],
         [F(2, 6), 'Multiplicou só o denominador.'],
         [F(6, 8), 'Somou 4 no numerador e no denominador.']],
        ['Frações equivalentes representam a mesma parte do todo.',
         'Multiplicamos numerador e denominador pelo mesmo número: ' + F(2, 3) + ' = ' + F('2 × 4', '3 × 4') + ' = ' + F(8, 12) + '.',
         'Veja nas barras do mesmo tamanho: 2 de 3 partes ocupam o mesmo espaço que 8 de 12 partes.' +
         '<svg class="fig" viewBox="0 0 600 140">' + barraG(3, 2, 10) + barraG(12, 8, 75) + '</svg>',
         'As outras não são equivalentes. Por exemplo, ' + F(2, 6) + ' é só a metade de ' + F(2, 3) + '.']),

      Q('n-fracoes-equivalentes-3', 'pratica', 1,
        '<p>Simplifique a fração ' + F(12, 18) + ' até a forma irredutível (quando não dá mais para simplificar).</p>',
        2, F(2, 3),
        [[F(3, 2), 'Inverteu numerador e denominador.'],
         [F(6, 12), 'Subtraiu 6 em cima e embaixo. Para simplificar, divide-se.'],
         [F(4, 9), 'Dividiu o numerador por 3 e o denominador por 2. Tem que ser pelo mesmo número.']],
        ['Dividimos numerador e denominador pelo mesmo número. O maior possível é o MDC(12, 18) = 6.',
         '12 ÷ 6 = 2 e 18 ÷ 6 = 3. Então ' + F(12, 18) + ' = ' + F(2, 3) + '.']),

      Q('n-fracoes-equivalentes-4', 'pratica', 1,
        '<p>Uma pizza foi dividida em 6 pedaços iguais. Os pedaços pintados são os que ainda estão no prato.</p>' +
        pizza(6, [0, 1]) +
        '<p>Que fração da pizza ainda está no prato?</p>',
        0, F(2, 6),
        [[F(4, 6), 'Essa é a fração que já foi comida.'],
         [F(2, 4), 'Comparou o que sobrou com o que foi comido. O todo tem 6 pedaços.'],
         [F(6, 2), 'Inverteu numerador e denominador.']],
        ['O todo tem 6 pedaços iguais: o denominador é 6.',
         'Restam 2 pedaços: ' + F(2, 6) + ', que também pode ser simplificada para ' + F(1, 3) + '.']),

      Q('n-fracoes-equivalentes-5', 'pratica', 2,
        '<p>Dona Lúcia dividiu igualmente <b>3 rapaduras</b> entre seus <b>4 netos</b>. Que parte de uma rapadura cada neto recebeu?</p>',
        1, F(3, 4) + ' de rapadura',
        [[F(4, 3) + ' de rapadura', 'Dividiu 4 por 3. São 3 rapaduras para 4 pessoas: 3 ÷ 4.'],
         [F(1, 4) + ' de rapadura', 'Pensou em uma rapadura só. São 3 rapaduras.'],
         [F(1, 12) + ' de rapadura', 'Multiplicou 3 × 4 no denominador.']],
        ['Fração também é divisão: 3 rapaduras ÷ 4 netos = ' + F(3, 4) + ' de rapadura.',
         'Confira: cortando cada rapadura em 4 pedaços, são 12 pedaços de ' + F(1, 4) + '. Cada neto recebe 3 deles: ' + F(3, 4) + '.']),

      Q('n-fracoes-equivalentes-6', 'pratica', 2,
        '<p>Qual número deve ficar no lugar do <b>?</b> para que as frações sejam equivalentes?</p><p>' + F(5, 8) + ' = ' + F('?', 40) + '</p>',
        3, '25',
        [['37', 'Somou 32 em cima e embaixo. Para manter a equivalência, multiplica-se.'],
         ['5', 'Achou 40 ÷ 8 = 5 e parou aí.'],
         ['200', 'Multiplicou 5 × 40.']],
        ['De 8 para 40, o denominador foi multiplicado por 5 (40 ÷ 8 = 5).',
         'O numerador também deve ser multiplicado por 5: 5 × 5 = 25.',
         'Confira: ' + F(25, 40) + ' dividida por 5 em cima e embaixo dá ' + F(5, 8) + '.']),

      Q('n-fracoes-equivalentes-7', 'pratica', 3,
        '<p>O quadrado abaixo foi dividido em partes. Atenção: as partes <b>não</b> têm todas o mesmo tamanho.</p>' +
        quadradoMisto() +
        '<p>Que fração do quadrado está pintada?</p>',
        0, F(5, 16),
        [[F(2, 7), 'Contou 2 partes pintadas de 7. Só podemos contar partes quando elas são iguais.'],
         [F(1, 8), 'Tratou as duas partes pintadas como quadradinhos pequenos: 2 de 16.'],
         [F(1, 4), 'Esqueceu o quadradinho pequeno pintado.']],
        ['Cada quadrado grande é ' + F(1, 4) + ' do todo.',
         'Cada quadradinho pequeno é ' + F(1, 4) + ' de ' + F(1, 4) + ', ou seja, ' + F(1, 16) + ' do todo.',
         'Pintado: ' + F(1, 4) + ' + ' + F(1, 16) + ' = ' + F(4, 16) + ' + ' + F(1, 16) + ' = ' + F(5, 16) + '.']),

      Q('n-fracoes-equivalentes-8', 'pratica', 3,
        '<p>Na turma do 6º ano há 30 alunos. Desses, ' + F(2, 5) + ' jogam futebol no recreio. Quantos alunos jogam futebol?</p>',
        2, '12',
        [['6', 'Calculou só ' + F(1, 5) + ' de 30. Faltou multiplicar por 2.'],
         ['15', 'Dividiu 30 pelo numerador (2).'],
         ['75', 'Fez 30 × 5 ÷ 2, invertendo a fração.']],
        [F(1, 5) + ' de 30 é 30 ÷ 5 = 6.',
         F(2, 5) + ' é o dobro: 2 × 6 = 12 alunos.'])
    ]
  });

  // =====================================================================
  // 5. Operações com frações e decimais
  // =====================================================================
  lista({
    id: 'n-operacoes-fracoes', titulo: 'Operações com frações e decimais', anos: [6, 7], eixo: 'Números', descritores: ['9N9'],
    lab: { pagina: 'numeros.html', aba: 'Frações Equivalentes' },
    objetivo: 'Somar, subtrair, multiplicar e dividir frações e decimais em problemas.',
    questoes: [
      Q('n-operacoes-fracoes-1', 'exemplo', 2,
        '<p>Joana pintou ' + F(1, 2) + ' do muro da escola de manhã e ' + F(1, 3) + ' à tarde. Que fração do muro ela pintou ao todo?</p>',
        1, F(5, 6),
        [[F(2, 5), 'Somou numeradores e denominadores. Só se somam os numeradores quando os denominadores são iguais.'],
         [F(2, 6), 'Usou o denominador 6, mas não ajustou os numeradores.'],
         [F(1, 6), 'Subtraiu em vez de somar.']],
        ['Para somar, as frações precisam ter o mesmo denominador.',
         'MMC(2, 3) = 6. Então ' + F(1, 2) + ' = ' + F(3, 6) + ' e ' + F(1, 3) + ' = ' + F(2, 6) + '.',
         F(3, 6) + ' + ' + F(2, 6) + ' = ' + F(5, 6) + ' (somam-se os numeradores e mantém-se o denominador).',
         'Ainda falta pintar ' + F(1, 6) + ' do muro.']),

      Q('n-operacoes-fracoes-2', 'exemplo', 2,
        '<p>Na feira, seu Zé comprou <b>1,5 kg</b> de feijão. O quilo custa <b>R$ 8,40</b>. Quanto ele pagou?</p>',
        3, 'R$ 12,60',
        [['R$ 9,90', 'Somou 1,5 + 8,40. O certo é multiplicar.'],
         ['R$ 126,00', 'Multiplicou, mas contou só 2 casas decimais. São 3 (1 + 2).'],
         ['R$ 1,26', 'Colocou a vírgula no lugar errado: são 3 casas decimais no total (1 + 2), e não 4.']],
        ['1 kg custa R$ 8,40. Meio quilo (0,5 kg) custa a metade: R$ 4,20.',
         '1,5 kg = 1 kg + 0,5 kg: R$ 8,40 + R$ 4,20 = R$ 12,60.',
         'Pela conta: 15 × 840 = 12.600. São 3 casas decimais (1 + 2): 12,600, ou seja, R$ 12,60.']),

      Q('n-operacoes-fracoes-3', 'pratica', 1,
        '<p>Caio leu ' + F(3, 5) + ' de um livro ontem e ' + F(1, 5) + ' hoje. Que fração do livro ele já leu?</p>',
        0, F(4, 5),
        [[F(4, 10), 'Somou também os denominadores. Com denominadores iguais, soma-se só o numerador.'],
         [F(3, 25), 'Multiplicou as frações.'],
         [F(4, 25), 'Somou os numeradores, mas multiplicou os denominadores.']],
        ['Os denominadores são iguais (5): somamos só os numeradores.',
         '3 + 1 = 4, então ' + F(3, 5) + ' + ' + F(1, 5) + ' = ' + F(4, 5) + '.']),

      Q('n-operacoes-fracoes-4', 'pratica', 1,
        '<p>Quanto é ' + F(2, 3) + ' × ' + F(3, 4) + '? (Dê a resposta simplificada.)</p>',
        2, F(1, 2),
        [[F(5, 7), 'Somou numeradores e denominadores.'],
         [F(8, 9), 'Multiplicou em cruz, como se fosse uma divisão.'],
         [F(17, 12), 'Somou as frações em vez de multiplicar.']],
        ['Na multiplicação, multiplica-se numerador por numerador e denominador por denominador: ' + F('2 × 3', '3 × 4') + ' = ' + F(6, 12) + '.',
         'Simplificando por 6: ' + F(6, 12) + ' = ' + F(1, 2) + '.']),

      Q('n-operacoes-fracoes-5', 'pratica', 2,
        '<p>Uma garrafa tem ' + F(3, 4) + ' de litro de suco. Quantos copos de ' + F(1, 8) + ' de litro dá para encher?</p>',
        3, '6',
        [['24', 'Multiplicou 3 × 8 e esqueceu de dividir por 4.'],
         [F(3, 32), 'Multiplicou as frações. Para saber quantos copos cabem, divide-se.'],
         [F(1, 6), 'Dividiu na ordem errada: ' + F(1, 8) + ' ÷ ' + F(3, 4) + '.']],
        ['Queremos saber quantas vezes ' + F(1, 8) + ' cabe em ' + F(3, 4) + ': é uma divisão.',
         F(3, 4) + ' ÷ ' + F(1, 8) + ' = ' + F(3, 4) + ' × 8 = ' + F(24, 4) + ' = 6.',
         'Outra forma: ' + F(3, 4) + ' = ' + F(6, 8) + ', ou seja, 6 copos de ' + F(1, 8) + ' de litro.']),

      Q('n-operacoes-fracoes-6', 'pratica', 2,
        '<p>Pedro tinha 2,5 m de linha para empinar pipa. Ele usou 1,75 m. Quanto de linha sobrou?</p>',
        0, '0,75 m',
        [['1,25 m', 'Fez 2 − 1 = 1 e 0,75 − 0,50 = 0,25, invertendo a subtração dos decimais.'],
         ['4,25 m', 'Somou em vez de subtrair.'],
         ['0,30 m', 'Escreveu 2,5 como 2,05 ao alinhar as casas.']],
        ['Iguale as casas decimais: 2,5 = 2,50.',
         '2,50 − 1,75 = 0,75. Sobraram 0,75 m, ou seja, 75 cm de linha.']),

      Q('n-operacoes-fracoes-7', 'pratica', 3,
        '<p>Dona Maria gastou ' + F(1, 3) + ' do salário com aluguel e ' + F(1, 4) + ' com comida. Ainda sobraram <b>R$ 750,00</b>. Qual é o salário dela?</p>',
        1, 'R$ 1.800,00',
        [['R$ 1.050,00', 'Somou ' + F(1, 3) + ' + ' + F(1, 4) + ' como ' + F(2, 7) + '. O correto é ' + F(7, 12) + '.'],
         ['R$ 312,50', 'Calculou ' + F(5, 12) + ' de 750. Mas 750 já é a parte que sobrou.'],
         ['R$ 9.000,00', 'Fez 750 × 12, como se 750 fosse só ' + F(1, 12) + ' do salário.']],
        ['Gastos: ' + F(1, 3) + ' + ' + F(1, 4) + ' = ' + F(4, 12) + ' + ' + F(3, 12) + ' = ' + F(7, 12) + '.',
         'Sobrou 1 − ' + F(7, 12) + ' = ' + F(5, 12) + ' do salário, que são R$ 750,00.',
         F(1, 12) + ' do salário: 750 ÷ 5 = R$ 150,00.',
         'Salário inteiro (' + F(12, 12) + '): 12 × 150 = R$ 1.800,00.']),

      Q('n-operacoes-fracoes-8', 'pratica', 3,
        '<p>Qual é o valor de (' + F(1, 2) + ' + ' + F(1, 4) + ') ÷ ' + F(3, 8) + '?</p>',
        2, '2',
        [[F(1, 2), 'Inverteu a divisão: fez ' + F(3, 8) + ' ÷ ' + F(3, 4) + '.'],
         [F(9, 32), 'Multiplicou em vez de dividir.'],
         [F(8, 9), 'Somou ' + F(1, 2) + ' + ' + F(1, 4) + ' como ' + F(2, 6) + '.']],
        ['Primeiro o parêntese: ' + F(1, 2) + ' + ' + F(1, 4) + ' = ' + F(2, 4) + ' + ' + F(1, 4) + ' = ' + F(3, 4) + '.',
         'Dividir por ' + F(3, 8) + ' é multiplicar pelo inverso, ' + F(8, 3) + ': ' + F(3, 4) + ' × ' + F(8, 3) + ' = ' + F(24, 12) + ' = 2.'])
    ]
  });

  // =====================================================================
  // 6. Porcentagem, acréscimos e descontos
  // =====================================================================
  lista({
    id: 'n-porcentagem', titulo: 'Porcentagem, acréscimos e descontos', anos: [7, 8], eixo: 'Números', descritores: ['9N11'],
    lab: { pagina: 'numeros.html', aba: 'Descontos e Juros' },
    objetivo: 'Calcular porcentagens, acréscimos e descontos, inclusive sucessivos, e descobrir taxas percentuais.',
    questoes: [
      Q('n-porcentagem-1', 'exemplo', 1,
        '<p>Uma chuteira custa <b>R$ 120,00</b>. Na promoção, ela tem <b>15% de desconto</b>. Por quanto ela sai?</p>',
        2, 'R$ 102,00',
        [['R$ 18,00', 'Esse é o valor do desconto, e não o preço final.'],
         ['R$ 105,00', 'Tirou R$ 15,00, e não 15%.'],
         ['R$ 138,00', 'Somou o desconto em vez de subtrair.']],
        ['15% = ' + F(15, 100) + '. 10% de 120 é 12, e 5% é a metade disso: 6.',
         'Desconto: 12 + 6 = R$ 18,00.',
         'Preço final: 120 − 18 = R$ 102,00.',
         'Atalho: com 15% de desconto, paga-se 85% do preço: 0,85 × 120 = 102.']),

      Q('n-porcentagem-2', 'exemplo', 2,
        '<p>Uma bicicleta custava <b>R$ 800,00</b>. A loja deu 10% de desconto. Uma semana depois, deu mais 20% de desconto sobre o novo preço.</p><p>Qual é o preço final?</p>',
        0, 'R$ 576,00',
        [['R$ 560,00', 'Somou os descontos (10% + 20% = 30%). Mas o 2º desconto é sobre o novo preço.'],
         ['R$ 640,00', 'Aplicou só o desconto de 20%.'],
         ['R$ 720,00', 'Aplicou só o 1º desconto.']],
        ['1º desconto: 10% de 800 = 80. Novo preço: 800 − 80 = R$ 720,00.',
         '2º desconto: 20% de 720 (e não de 800!) = 144. Preço final: 720 − 144 = R$ 576,00.',
         'Desconto total: 800 − 576 = 224, que é 28% de 800. Então, 10% seguido de 20% <b>não</b> é 30%.',
         'Atalho: 800 × 0,90 × 0,80 = 576.']),

      Q('n-porcentagem-3', 'pratica', 1,
        '<p>Na escola, 25% dos 80 alunos do 7º ano tocam na fanfarra. Quantos alunos são?</p>',
        1, '20',
        [['60', 'Calculou quantos não tocam: 80 − 20.'],
         ['55', 'Subtraiu 80 − 25. Porcentagem não é subtração direta.'],
         ['320', 'Multiplicou 80 × 4. 25% é a quarta parte: divide-se por 4.']],
        ['25% = ' + F(25, 100) + ' = ' + F(1, 4) + ': é a quarta parte.',
         '80 ÷ 4 = 20 alunos.']),

      Q('n-porcentagem-4', 'pratica', 1,
        '<p>A passagem de ônibus para Sobral custava <b>R$ 12,00</b> e teve aumento de <b>5%</b>. Qual é o novo preço?</p>',
        3, 'R$ 12,60',
        [['R$ 17,00', 'Somou R$ 5,00, e não 5%.'],
         ['R$ 0,60', 'Esse é só o valor do aumento.'],
         ['R$ 11,40', 'Tirou 5% em vez de somar.']],
        ['10% de 12 é 1,20; 5% é a metade: R$ 0,60.',
         'Novo preço: 12,00 + 0,60 = R$ 12,60.']),

      Q('n-porcentagem-5', 'pratica', 2,
        '<p>Uma camisa de time custava <b>R$ 50,00</b> e passou a custar <b>R$ 40,00</b>. De quantos por cento foi o desconto?</p>',
        0, '20%',
        [['10%', 'Usou a diferença em reais (R$ 10,00) como se fosse a porcentagem.'],
         ['25%', 'Dividiu o desconto pelo preço novo (10 ÷ 40). A base é o preço antigo.'],
         ['80%', 'Esse é o percentual que se paga, e não o desconto.']],
        ['Desconto em reais: 50 − 40 = R$ 10,00.',
         'Em relação ao preço antigo: 10 ÷ 50 = 0,2 = 20%.']),

      Q('n-porcentagem-6', 'pratica', 2,
        '<p>Uma escola tem 400 alunos. Desses, 35% usam o ônibus escolar. Quantos alunos <b>não</b> vão de ônibus?</p>',
        2, '260',
        [['140', 'Esses são os alunos que vão de ônibus.'],
         ['365', 'Subtraiu 400 − 35.'],
         ['65', 'Achou o percentual (65%), mas não calculou sobre os 400 alunos.']],
        ['Se 35% vão de ônibus, então 100% − 35% = 65% não vão.',
         '65% de 400 = 0,65 × 400 = 260 alunos.']),

      Q('n-porcentagem-7', 'pratica', 3,
        '<p>Um ventilador custava <b>R$ 200,00</b>. Em janeiro, o preço aumentou 10%. Em fevereiro, o novo preço baixou 10%. Qual é o preço em fevereiro?</p>',
        3, 'R$ 198,00',
        [['R$ 200,00', 'Achou que +10% e −10% se anulam. Mas o desconto é sobre R$ 220,00.'],
         ['R$ 180,00', 'Aplicou só o desconto.'],
         ['R$ 220,00', 'Aplicou só o aumento.']],
        ['Aumento: 10% de 200 = 20. Preço em janeiro: R$ 220,00.',
         'Desconto: 10% de 220 = 22. Preço em fevereiro: 220 − 22 = R$ 198,00.',
         'Por isso, aumentar 10% e depois baixar 10% não volta ao preço inicial.']),

      Q('n-porcentagem-8', 'pratica', 3,
        '<p>Uma loja deu 20% de desconto em uma TV. Depois, deu mais 25% de desconto sobre o novo preço. Os dois descontos juntos equivalem a um único desconto de:</p>',
        1, '40%',
        [['45%', 'Somou 20% + 25%. O 2º desconto é sobre um preço menor.'],
         ['5%', 'Multiplicou 20% × 25% e achou que esse era o desconto.'],
         ['60%', 'Esse é o percentual que se paga, e não o desconto.']],
        ['Teste com um preço de R$ 100,00.',
         'Depois de 20%: R$ 80,00. Depois de 25% de 80 (que é 20): R$ 60,00.',
         'Pagou 60 de cada 100: o desconto total foi de 40%, e não de 45%.'])
    ]
  });

  // =====================================================================
  // 7. Juros simples
  // =====================================================================
  lista({
    id: 'n-juros-simples', titulo: 'Juros simples', anos: [8, 9], eixo: 'Números', descritores: ['9N12'],
    lab: { pagina: 'numeros.html', aba: 'Descontos e Juros' },
    objetivo: 'Calcular juros simples, montante, taxa e tempo em situações do dia a dia.',
    questoes: [
      Q('n-juros-simples-1', 'exemplo', 1,
        '<p>Carla aplicou <b>R$ 500,00</b> a juros simples de <b>2% ao mês</b>, durante <b>6 meses</b>. Quanto ela recebeu de juros?</p>',
        0, 'R$ 60,00',
        [['R$ 560,00', 'Esse é o montante (capital + juros), e não só os juros.'],
         ['R$ 10,00', 'Calculou os juros de apenas 1 mês.'],
         ['R$ 6.000,00', 'Usou 2 em vez de 2% (0,02) na conta.']],
        ['Em juros simples, os juros de cada mês são iguais e calculados sobre o capital inicial.',
         'Juros de 1 mês: 2% de 500 = 0,02 × 500 = R$ 10,00.',
         'Em 6 meses: 6 × 10 = R$ 60,00.',
         'Pela fórmula: J = C · i · t = 500 · 0,02 · 6 = 60.']),

      Q('n-juros-simples-2', 'exemplo', 2,
        '<p>Seu Raimundo pegou <b>R$ 1.200,00</b> emprestados para comprar sementes, a juros simples de <b>3% ao mês</b>. Ele vai pagar tudo de uma vez, depois de <b>5 meses</b>.</p><p>Quanto ele vai pagar no total?</p>',
        3, 'R$ 1.380,00',
        [['R$ 180,00', 'Esse é só o valor dos juros. Ele paga o empréstimo mais os juros.'],
         ['R$ 1.236,00', 'Calculou os juros de apenas 1 mês.'],
         ['R$ 19.200,00', 'Usou 3 em vez de 3% (0,03) na conta.']],
        ['Juros de 1 mês: 3% de 1.200 = 0,03 × 1.200 = R$ 36,00.',
         'Juros de 5 meses: J = 1.200 · 0,03 · 5 = R$ 180,00.',
         'O total a pagar é o montante: M = C + J = 1.200 + 180 = R$ 1.380,00.']),

      Q('n-juros-simples-3', 'pratica', 1,
        '<p>Quanto rendem <b>R$ 1.000,00</b> aplicados a juros simples de <b>1% ao mês</b> durante <b>4 meses</b>?</p>',
        1, 'R$ 40,00',
        [['R$ 10,00', 'Calculou os juros de apenas 1 mês.'],
         ['R$ 1.040,00', 'Esse é o montante. A pergunta é quanto rendeu (os juros).'],
         ['R$ 400,00', 'Usou 10% em vez de 1%.']],
        ['1% de 1.000 = R$ 10,00 por mês.',
         'Em 4 meses: J = 1.000 · 0,01 · 4 = R$ 40,00.']),

      Q('n-juros-simples-4', 'pratica', 1,
        '<p>Bia emprestou <b>R$ 300,00</b> para a prima, a juros simples de <b>5% ao mês</b>. Depois de <b>2 meses</b>, quanto a prima deve devolver ao todo?</p>',
        2, 'R$ 330,00',
        [['R$ 30,00', 'Esse é só o valor dos juros.'],
         ['R$ 315,00', 'Calculou os juros de apenas 1 mês.'],
         ['R$ 310,00', 'Somou 5 × 2 = 10 reais, sem calcular a porcentagem.']],
        ['Juros: J = 300 · 0,05 · 2 = R$ 30,00.',
         'Total a devolver: 300 + 30 = R$ 330,00.']),

      Q('n-juros-simples-5', 'pratica', 2,
        '<p>Por quantos meses é preciso aplicar <b>R$ 800,00</b>, a juros simples de <b>2% ao mês</b>, para render <b>R$ 96,00</b> de juros?</p>',
        1, '6 meses',
        [['12 meses', 'Dividiu 96 por 8, que é 1% de 800. A taxa é 2%.'],
         ['48 meses', 'Dividiu 96 por 2, esquecendo o capital.'],
         ['16 meses', 'Calculou os juros de 1 mês (R$ 16,00) e parou aí.']],
        ['Juros de 1 mês: 2% de 800 = 0,02 × 800 = R$ 16,00.',
         'Para juntar R$ 96,00: 96 ÷ 16 = 6 meses.',
         'Confira: J = 800 · 0,02 · 6 = 96.']),

      Q('n-juros-simples-6', 'pratica', 2,
        '<p>Francisca aplicou <b>R$ 2.000,00</b> a juros simples durante <b>10 meses</b> e recebeu <b>R$ 300,00</b> de juros. Qual foi a taxa mensal?</p>',
        3, '1,5% ao mês',
        [['15% ao mês', '15% (300 ÷ 2.000) é a taxa dos 10 meses juntos. Falta dividir por 10.'],
         ['30% ao mês', 'Dividiu 300 por 10 e tratou o resultado (30 reais) como porcentagem.'],
         ['0,15% ao mês', 'Errou a vírgula: 0,015 = 1,5%, e não 0,15%.']],
        ['Juros por mês: 300 ÷ 10 = R$ 30,00.',
         'Taxa mensal: 30 ÷ 2.000 = 0,015 = 1,5% ao mês.']),

      Q('n-juros-simples-7', 'pratica', 3,
        '<p>Lia pegou R$ 1.000,00 emprestados a juros simples de 3% ao mês, por 4 meses. Beto pegou R$ 1.200,00, também a juros simples, de 2,5% ao mês, por 5 meses.</p><p>Quem pagou mais juros, e quanto a mais?</p>',
        2, 'Beto, R$ 30,00 a mais',
        [['Lia, R$ 30,00 a mais', 'Comparou só as taxas (3% é maior que 2,5%). Mas capital e tempo também contam.'],
         ['Beto, R$ 200,00 a mais', 'Comparou os valores emprestados (1.200 − 1.000), e não os juros.'],
         ['Beto, R$ 150,00 a mais', 'R$ 150,00 são todos os juros de Beto, e não a diferença.']],
        ['Juros de Lia: 1.000 · 0,03 · 4 = R$ 120,00.',
         'Juros de Beto: 1.200 · 0,025 · 5 = R$ 150,00.',
         'Diferença: 150 − 120 = R$ 30,00 a mais para Beto.']),

      Q('n-juros-simples-8', 'pratica', 3,
        '<p>Qual capital, aplicado a juros simples de <b>4% ao mês</b> durante <b>5 meses</b>, resulta num montante de <b>R$ 1.680,00</b>?</p>',
        0, 'R$ 1.400,00',
        [['R$ 1.344,00', 'Tirou 20% de 1.680. Mas os 20% são sobre o capital, que é menor que 1.680.'],
         ['R$ 8.400,00', 'Dividiu 1.680 por 0,2. O montante é 120% do capital, e não 20%.'],
         ['R$ 336,00', 'Calculou 20% de 1.680.']],
        ['Em 5 meses, a 4% ao mês, os juros são 5 × 4% = 20% do capital.',
         'Então o montante é 100% + 20% = 120% do capital: 1,2 × C = 1.680.',
         'C = 1.680 ÷ 1,2 = R$ 1.400,00. Confira: 20% de 1.400 = 280, e 1.400 + 280 = 1.680.'])
    ]
  });

  // =====================================================================
  // 8. Números irracionais e raízes
  // =====================================================================
  lista({
    id: 'n-irracionais', titulo: 'Números irracionais e raízes', anos: [8, 9], eixo: 'Números', descritores: ['9N10'],
    lab: { pagina: 'numeros.html', aba: 'Reta Numérica' },
    objetivo: 'Reconhecer números irracionais, localizar raízes na reta e fazer cálculos simples com radicais.',
    questoes: [
      Q('n-irracionais-1', 'exemplo', 1,
        '<p>Qual dos números abaixo é <b>irracional</b>?</p>',
        2, R(7),
        [[R(25), R(25) + ' = 5, que é inteiro. Então é racional.'],
         ['0,333...', 'Dízima periódica é racional: 0,333... = ' + F(1, 3) + '.'],
         [F(22, 7), 'Toda fração de inteiros é racional. (' + F(22, 7) + ' só se aproxima de π.)']],
        ['Racional é o número que pode ser escrito como fração de inteiros. O irracional não pode: tem infinitas casas decimais, sem repetição.',
         R(25) + ' = 5 = ' + F(5, 1) + ': racional. 0,333... = ' + F(1, 3) + ': racional. ' + F(22, 7) + ' já é fração: racional.',
         '7 não é quadrado perfeito (2² = 4 e 3² = 9). Por isso ' + R(7) + ' = 2,6457... não termina nem se repete: é irracional.']),

      Q('n-irracionais-2', 'exemplo', 2,
        '<p>O número ' + R(10) + ' está entre quais números inteiros consecutivos?</p>',
        0, '3 e 4',
        [['5 e 6', 'Dividiu 10 por 2. Raiz quadrada não é metade.'],
         ['9 e 10', 'Procurou inteiros perto de 10, sem tirar a raiz.'],
         ['2 e 3', 'Errou a comparação: 3² = 9, que ainda é menor que 10.']],
        ['Procure quadrados perfeitos perto de 10: 3² = 9 e 4² = 16.',
         'Como 9 &lt; 10 &lt; 16, temos 3 &lt; ' + R(10) + ' &lt; 4.',
         'Como 10 está bem mais perto de 9 do que de 16, ' + R(10) + ' fica mais perto de 3: ' + R(10) + ' ≈ 3,16.',
         'Na reta:' + reta({ de: 0, ate: 5, passo: 1, rotulos: [0, 1, 2, 3, 4, 5], pontos: [['√10', 3.16]] })]),

      Q('n-irracionais-3', 'pratica', 1,
        '<p>Simplificando ' + R(12) + ', obtemos:</p>',
        3, '2' + R(3),
        [['3' + R(2), 'Trocou os números. 12 = 4 × 3, e quem sai da raiz é o 2 (raiz de 4).'],
         ['6', 'Dividiu 12 por 2. Raiz quadrada não é metade.'],
         ['2' + R(6), 'Usou 12 = 2 × 6, mas 2 não é quadrado perfeito.']],
        ['Procure um quadrado perfeito que divide 12: 12 = 4 × 3.',
         R(12) + ' = ' + R(4) + ' × ' + R(3) + ' = 2' + R(3) + '.']),

      Q('n-irracionais-4', 'pratica', 1,
        reta({ de: 0, ate: 4, passo: 0.5, rotulos: [0, 1, 2, 3, 4], pontos: [['P', 1], ['Q', 1.41], ['R', 2], ['S', 4]] }) +
        '<p>Qual ponto da reta representa melhor o número ' + R(2) + '?</p>',
        1, 'Ponto Q',
        [['Ponto P', 'Pensou que ' + R(2) + ' = 1. Mas 1² = 1, e não 2.'],
         ['Ponto R', 'Pensou que ' + R(2) + ' = 2. Mas 2² = 4.'],
         ['Ponto S', 'Calculou 2² = 4 em vez da raiz.']],
        ['1² = 1 e 2² = 4. Como 1 &lt; 2 &lt; 4, a ' + R(2) + ' fica entre 1 e 2.',
         'Mais exatamente, 1,4² = 1,96, bem perto de 2: ' + R(2) + ' ≈ 1,41. O ponto nessa posição é o Q.']),

      Q('n-irracionais-5', 'pratica', 2,
        '<p>Um terreno quadrado tem <b>50 m²</b> de área. A medida do lado desse terreno está entre:</p>',
        2, '7 m e 8 m',
        [['25 m e 26 m', 'Dividiu a área por 2. Raiz quadrada não é metade.'],
         ['6 m e 7 m', 'Errou a comparação: 7² = 49, que ainda é menor que 50.'],
         ['12 m e 13 m', 'Dividiu a área por 4, confundindo área com perímetro.']],
        ['Se o lado mede ℓ, então ℓ × ℓ = 50, ou seja, ℓ = ' + R(50) + '.',
         '7² = 49 e 8² = 64. Como 49 &lt; 50 &lt; 64, o lado mede entre 7 m e 8 m (bem perto de 7 m).']),

      Q('n-irracionais-6', 'pratica', 2,
        '<p>Quanto é 3' + R(5) + ' + 2' + R(5) + '?</p>',
        1, '5' + R(5),
        [['5' + R(10), 'Somou também os números de dentro da raiz. A raiz funciona como o x em 3x + 2x.'],
         ['6' + R(5), 'Multiplicou 3 × 2 em vez de somar.'],
         ['6' + R(10), 'Multiplicou os números de fora e somou os de dentro.']],
        ['As duas parcelas têm a mesma raiz, ' + R(5) + '. É como somar 3x + 2x = 5x.',
         '3' + R(5) + ' + 2' + R(5) + ' = (3 + 2)' + R(5) + ' = 5' + R(5) + '.']),

      Q('n-irracionais-7', 'pratica', 3,
        '<p>Qual é o valor de ' + R(2) + ' × ' + R(8) + '?</p>',
        0, '4',
        [[R(10), 'Somou os números de dentro da raiz. Na multiplicação, eles se multiplicam.'],
         ['16', 'Fez 2 × 8 = 16, mas esqueceu de tirar a raiz.'],
         ['8', 'Chegou a ' + R(16) + ', mas dividiu 16 por 2. Raiz não é metade.']],
        ['Produto de raízes: ' + R(2) + ' × ' + R(8) + ' = ' + R('2 × 8') + ' = ' + R(16) + '.',
         R(16) + ' = 4, porque 4² = 16.']),

      Q('n-irracionais-8', 'pratica', 3,
        '<p>Um quadrado tem área de <b>18 cm²</b>. Quanto mede o lado desse quadrado, escrito na forma mais simples?</p>',
        3, '3' + R(2) + ' cm',
        [['9 cm', 'Dividiu a área por 2. Raiz não é metade.'],
         ['4,5 cm', 'Dividiu a área por 4, confundindo área com perímetro.'],
         ['9' + R(2) + ' cm', 'Usou 18 = 9 × 2, mas esqueceu de tirar a raiz de 9.']],
        ['Se o lado mede ℓ, então ℓ × ℓ = 18, ou seja, ℓ = ' + R(18) + '.',
         '18 = 9 × 2, e 9 é quadrado perfeito: ' + R(18) + ' = ' + R(9) + ' × ' + R(2) + ' = 3' + R(2) + '.',
         'Valor aproximado: 3 × 1,41 ≈ 4,24 cm.'])
    ]
  });
})();
