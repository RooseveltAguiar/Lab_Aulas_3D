// Listas por descritor (Fase 3b) — grupo g1-numeros: 9N1, 9N2, 9N3, 9N4, 9N6.
// 25 questões por descritor: 3 exemplos + 22 práticas (8 de nível 1, 8 de nível 2, 6 de nível 3).
// Questões marcadas "reaproveitada" vêm de js/listas/numeros.js (Fase 3), com novo id.
// Gabaritos conferidos por revisao/testes-listas/verificar-g1-numeros.js.
(function () {
  // ---------- auxiliares de HTML ----------
  function F(a, b) { return '<span class="frac"><span>' + a + '</span><span>' + b + '</span></span>'; }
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
  // Várias barras do mesmo tamanho, uma embaixo da outra: lista de [n, k]
  function barras(l) {
    return '<svg class="fig" viewBox="0 0 600 ' + (l.length * 65 + 5) + '">' +
      l.map(function (b, i) { return barraG(b[0], b[1], 10 + i * 65); }).join('') + '</svg>';
  }
  // Barras com rótulo (I, II...) à esquerda: lista de [rótulo, n, k]
  function barrasRotuladas(l) {
    var s = '<svg class="fig" viewBox="0 0 600 ' + (l.length * 62 + 8) + '">';
    l.forEach(function (b, j) {
      var y = 10 + j * 62, w = 470 / b[1];
      s += '<g><text x="40" y="' + (y + 31) + '" font-size="22" font-weight="bold" text-anchor="middle" fill="currentColor">' + b[0] + '</text>';
      for (var i = 0; i < b[1]; i++) {
        s += '<rect x="' + (110 + i * w).toFixed(2) + '" y="' + y + '" width="' + w.toFixed(2) + '" height="44" stroke="currentColor" stroke-width="2" ' +
          (i < b[2] ? 'class="f1"' : 'fill="none"') + '/>';
      }
      s += '</g>';
    });
    return s + '</svg>';
  }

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

  // Bolinhas em linhas de "cols"; as de índice em "pintadas" ficam laranja (f2)
  function bolinhas(n, cols, pintadas) {
    var linhas = Math.ceil(n / cols), s = '<svg class="fig" viewBox="0 0 ' + (cols * 70 + 20) + ' ' + (linhas * 70 + 20) + '">';
    for (var i = 0; i < n; i++) {
      s += '<circle cx="' + (45 + (i % cols) * 70) + '" cy="' + (45 + Math.floor(i / cols) * 70) + '" r="25" stroke="currentColor" stroke-width="2" ' +
        (pintadas.indexOf(i) >= 0 ? 'class="f2"' : 'fill="none"') + '/>';
    }
    return s + '</svg>';
  }

  // k quadradinhos iguais, pintados, lado a lado
  function quadradinhos(k) {
    var s = '<svg class="fig" viewBox="0 0 ' + (k * 70 + 30) + ' 100">';
    for (var i = 0; i < k; i++) s += '<rect x="' + (20 + i * 70) + '" y="20" width="60" height="60" class="f1" stroke="currentColor" stroke-width="2"/>';
    return s + '</svg>';
  }

  // Retângulo em escala (5 px por metro) com as medidas escritas
  function terreno(a, b) {
    var w = a * 5, h = b * 5;
    return '<svg class="fig" viewBox="0 0 ' + (w + 110) + ' ' + (h + 55) + '">' +
      '<rect x="80" y="35" width="' + w + '" height="' + h + '" class="f3" stroke="currentColor" stroke-width="2"/>' +
      '<text x="' + (80 + w / 2) + '" y="25" font-size="20" text-anchor="middle" fill="currentColor">' + a + ' m</text>' +
      '<text x="70" y="' + (35 + h / 2 + 7) + '" font-size="20" text-anchor="end" fill="currentColor">' + b + ' m</text></svg>';
  }

  function tabela(linhas) {
    return '<table>' + linhas.map(function (l, i) {
      var t = i === 0 ? 'th' : 'td';
      return '<tr>' + l.map(function (c) { return '<' + t + '>' + c + '</' + t + '>'; }).join('') + '</tr>';
    }).join('') + '</table>';
  }

  // Cria o montador de questões de um descritor. A alternativa certa vai na posição "pos";
  // os distratores preenchem as outras, em ordem.
  function criador(desc) {
    var pref = 'd-' + desc.toLowerCase() + '-';
    return function (num, tipo, nivel, enunciado, pos, certa, distratores, passos) {
      var alternativas = [], erros = {}, d = 0;
      for (var i = 0; i < 4; i++) {
        if (i === pos) alternativas.push(certa);
        else { var dd = distratores[d++]; alternativas.push(dd[0]); if (dd[1]) erros[i] = dd[1]; }
      }
      return {
        id: pref + (num < 10 ? '0' : '') + num, descritor: desc, tipo: tipo, nivel: nivel, enunciado: enunciado,
        alternativas: alternativas, correta: pos,
        resolucao: passos.concat('<span class="ok">Resposta: ' + 'ABCD'[pos] + ') ' + certa + '</span>'),
        erros: erros
      };
    };
  }
  function lista(o) { (window.LISTAS = window.LISTAS || []).push(o); }

  var Q;

  // =====================================================================
  // 9N1 — MMC e MDC
  // =====================================================================
  Q = criador('9N1');
  lista({
    id: 'd-9n1', titulo: 'MMC e MDC', anos: [6], eixo: 'Números', descritores: ['9N1'],
    lab: { pagina: 'numeros.html', aba: 'MMC e MDC' },
    objetivo: 'Resolver problemas que envolvam o mínimo múltiplo comum (MMC) ou o máximo divisor comum (MDC) de números naturais.',
    questoes: [
      // reaproveitada: n-mmc-mdc-1
      Q(1, 'exemplo', 2,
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

      // reaproveitada: n-mmc-mdc-2
      Q(2, 'exemplo', 2,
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

      Q(3, 'exemplo', 1,
        '<p>Rita calculou o MMC de 15 e 20 pela <b>decomposição simultânea</b>: dividiu os dois números, ao mesmo tempo, por números primos.</p>' +
        tabela([['Números', 'Primo'], ['15, 20', '2'], ['15, 10', '2'], ['15, 5', '3'], ['5, 5', '5'], ['1, 1', '']]) +
        '<p>Qual é o MMC(15, 20)?</p>',
        1, '60',
        [['5', 'Usou só o primo que dividiu os dois números ao mesmo tempo (5): isso dá o MDC.'],
         ['300', 'Multiplicou 15 × 20. É múltiplo comum, mas não o menor.'],
         ['12', 'Somou os primos da coluna (2 + 2 + 3 + 5). O certo é multiplicar.']],
        ['Na decomposição simultânea, dividimos pelos primos até os dois números virarem 1. Quando um número não é divisível, ele só é copiado na linha de baixo (o 15 foi copiado duas vezes).',
         'O MMC é o produto de todos os primos da coluna da direita: 2 × 2 × 3 × 5.',
         '2 × 2 × 3 × 5 = 60. Confira: 60 ÷ 15 = 4 e 60 ÷ 20 = 3.']),

      // reaproveitada: n-mmc-mdc-3
      Q(4, 'pratica', 1,
        '<p>Qual é o MMC de 4 e 6?</p>',
        3, '12',
        [['24', 'Multiplicou 4 × 6. 24 é múltiplo comum, mas não o menor.'],
         ['2', 'Calculou o MDC.'],
         ['10', 'Somou 4 + 6.']],
        ['Múltiplos de 4: 4, 8, 12, 16... Múltiplos de 6: 6, 12, 18...',
         'O menor múltiplo comum (sem contar o zero) é 12.']),

      // reaproveitada: n-mmc-mdc-4
      Q(5, 'pratica', 1,
        '<p>Qual é o MDC de 18 e 24?</p>',
        1, '6',
        [['3', '3 divide os dois números, mas não é o maior divisor comum.'],
         ['72', 'Calculou o MMC.'],
         ['2', '2 divide os dois números, mas não é o maior divisor comum.']],
        ['Divisores de 18: 1, 2, 3, 6, 9, 18. Divisores de 24: 1, 2, 3, 4, 6, 8, 12, 24.',
         'O maior divisor comum é 6.']),

      Q(6, 'pratica', 1,
        '<p>Qual dos números abaixo é múltiplo de 6 <b>e também</b> de 9?</p>',
        2, '36',
        [['15', 'Somou 6 + 9. Mas 15 não é múltiplo de 6 nem de 9.'],
         ['27', '27 é múltiplo de 9, mas não é múltiplo de 6.'],
         ['42', '42 é múltiplo de 6, mas não é múltiplo de 9.']],
        ['Um múltiplo comum precisa ser divisível por 6 e por 9 ao mesmo tempo.',
         'Testando: 36 ÷ 6 = 6 e 36 ÷ 9 = 4. Os outros números falham em pelo menos uma das divisões.']),

      Q(7, 'pratica', 1,
        '<p>Qual dos números abaixo divide <b>tanto</b> 24 <b>quanto</b> 40, sem deixar resto?</p>',
        0, '8',
        [['6', '6 divide 24, mas 40 ÷ 6 deixa resto.'],
         ['12', '12 divide 24, mas não divide 40.'],
         ['5', '5 divide 40, mas não divide 24.']],
        ['Um divisor comum precisa dividir os dois números.',
         '24 ÷ 8 = 3 e 40 ÷ 8 = 5: o 8 serve. Os outros deixam resto em uma das divisões.']),

      Q(8, 'pratica', 1,
        '<p>Joana rega a horta a cada <b>4 dias</b> e coloca adubo a cada <b>10 dias</b>. Hoje ela fez as duas coisas.</p>' +
        '<p>Daqui a quantos dias ela vai fazer as duas coisas no mesmo dia outra vez?</p>',
        3, '20 dias',
        [['40 dias', 'Multiplicou 4 × 10. É múltiplo comum, mas não o menor.'],
         ['14 dias', 'Somou 4 + 10. Mas 14 não é múltiplo de 4 nem de 10.'],
         ['2 dias', 'Calculou o MDC.']],
        ['Os dias de regar são múltiplos de 4: 4, 8, 12, 16, 20... Os de adubar são múltiplos de 10: 10, 20, 30...',
         'O primeiro dia em comum é o 20: MMC(4, 10) = 20.']),

      Q(9, 'pratica', 1,
        '<p>Quais são <b>todos</b> os divisores comuns de 12 e 18?</p>',
        0, '1, 2, 3 e 6',
        [['1, 2, 3, 4 e 6', 'O 4 divide 12, mas não divide 18.'],
         ['2, 3 e 6', 'Esqueceu o 1, que divide qualquer número.'],
         ['1, 2, 3, 4, 6, 9, 12 e 18', 'Juntou os divisores dos dois números. Os comuns são só os que aparecem nas duas listas.']],
        ['Divisores de 12: 1, 2, 3, 4, 6, 12. Divisores de 18: 1, 2, 3, 6, 9, 18.',
         'Os que aparecem nas duas listas são 1, 2, 3 e 6.']),

      Q(10, 'pratica', 1,
        '<p>Quais são os múltiplos comuns de 4 e 6 <b>menores que 50</b>, sem contar o zero?</p>',
        3, '12, 24, 36 e 48',
        [['12, 24 e 36', 'Faltou o 48, que também é menor que 50.'],
         ['24 e 48', 'Usou os múltiplos de 4 × 6 = 24. Mas o MMC é 12.'],
         ['10, 20, 30 e 40', 'Usou os múltiplos de 4 + 6 = 10. Mas 10 não é múltiplo de 4.']],
        ['O menor múltiplo comum é o MMC(4, 6) = 12.',
         'Os múltiplos comuns são os múltiplos do MMC: 12, 24, 36, 48, 60...',
         'Menores que 50: 12, 24, 36 e 48.']),

      Q(11, 'pratica', 1,
        '<p>Sabendo que 30 = 2 × 3 × 5 e 42 = 2 × 3 × 7, qual é o MDC(30, 42)?</p>',
        1, '6',
        [['210', 'Esse é o MMC: 2 × 3 × 5 × 7.'],
         ['2', 'Usou só um dos fatores comuns. O 3 também é comum.'],
         ['35', 'Multiplicou os fatores que não são comuns: 5 × 7.']],
        ['O MDC é o produto dos fatores primos comuns aos dois números.',
         'Os fatores comuns são 2 e 3. MDC = 2 × 3 = 6.']),

      // reaproveitada: n-mmc-mdc-5
      Q(12, 'pratica', 2,
        '<p>Na mercearia, pratos descartáveis vêm em pacotes de 6 e copos, em pacotes de 8. Lucas quer comprar a <b>mesma quantidade</b> de pratos e de copos, só com pacotes fechados.</p>' +
        '<p>Qual é a menor quantidade de cada item que ele pode comprar?</p>',
        2, '24',
        [['48', 'Multiplicou 6 × 8. Funciona, mas não é a menor quantidade.'],
         ['14', 'Somou 6 + 8. Mas 14 não é múltiplo de 6 nem de 8.'],
         ['2', 'Calculou o MDC.']],
        ['A quantidade deve ser múltipla de 6 e de 8 ao mesmo tempo.',
         'Múltiplos de 8: 8, 16, 24... O 24 é o primeiro que também é múltiplo de 6.',
         'MMC(6, 8) = 24: são 4 pacotes de pratos e 3 de copos.']),

      // reaproveitada: n-mmc-mdc-6
      Q(13, 'pratica', 2,
        '<p>Na feira, seu Antônio tem 36 laranjas e 60 tangerinas. Ele quer montar o <b>maior número possível</b> de saquinhos, cada um com a mesma quantidade de laranjas e a mesma quantidade de tangerinas, sem sobrar fruta.</p>' +
        '<p>Quantos saquinhos ele vai montar?</p>',
        0, '12',
        [['6', '6 divide 36 e 60, mas não é o maior divisor comum.'],
         ['180', 'Calculou o MMC.'],
         ['24', 'Subtraiu 60 − 36. Mas 24 não divide 36.']],
        ['O número de saquinhos precisa dividir 36 e 60 ao mesmo tempo.',
         'MDC(36, 60): 36 = 2² × 3² e 60 = 2² × 3 × 5. MDC = 2² × 3 = 12.',
         'Cada saquinho terá 36 ÷ 12 = 3 laranjas e 60 ÷ 12 = 5 tangerinas.']),

      Q(14, 'pratica', 2,
        '<p>O sino da igreja toca a cada <b>15 minutos</b>, e a sirene da fábrica, a cada <b>25 minutos</b>. Os dois tocaram juntos às <b>8 h</b>.</p>' +
        '<p>A que horas eles vão tocar juntos de novo pela primeira vez?</p>',
        3, '9 h 15 min',
        [['8 h 40 min', 'Somou 15 + 25 = 40 minutos. Mas 40 não é múltiplo de 15.'],
         ['8 h 05 min', 'Usou o MDC (5 minutos).'],
         ['14 h 15 min', 'Multiplicou 15 × 25 = 375 minutos. É múltiplo comum, mas não o menor.']],
        ['O tempo até tocarem juntos de novo é o MMC(15, 25).',
         '15 = 3 × 5 e 25 = 5². MMC = 3 × 5² = 75 minutos.',
         '75 minutos = 1 hora e 15 minutos. 8 h + 1 h 15 min = 9 h 15 min.']),

      Q(15, 'pratica', 2,
        '<p>Um terreno retangular mede 48 m por 36 m. Ele será dividido em lotes quadrados iguais, com o <b>maior lado possível</b>, sem sobrar terra.</p>' +
        terreno(48, 36) +
        '<p>Quanto vai medir o lado de cada lote?</p>',
        1, '12 m',
        [['6 m', '6 divide 48 e 36, mas não é o maior divisor comum.'],
         ['144 m', 'Calculou o MMC. O lote não pode ser maior que o terreno!'],
         ['84 m', 'Somou 48 + 36.']],
        ['O lado do quadrado precisa caber um número inteiro de vezes em 48 m e em 36 m: é um divisor comum.',
         'O maior é o MDC(48, 36). 48 = 2<sup>4</sup> × 3 e 36 = 2² × 3². MDC = 2² × 3 = 12.',
         'São 48 ÷ 12 = 4 lotes de um lado e 36 ÷ 12 = 3 lotes do outro: 12 lotes ao todo.']),

      Q(16, 'pratica', 2,
        '<p>Qual é o valor de MMC(6, 10) + MDC(6, 10)?</p>',
        0, '32',
        [['62', 'Usou 6 × 10 = 60 como MMC. Mas 30 já é múltiplo de 6 e de 10.'],
         ['16', 'Somou 6 + 10. A conta pede o MMC e o MDC.'],
         ['31', 'Achou que o MDC é 1. Mas 2 divide 6 e 10.']],
        ['Múltiplos de 10: 10, 20, 30... O 30 é o primeiro que também é múltiplo de 6. MMC = 30.',
         'Divisores de 6: 1, 2, 3, 6. Desses, só 1 e 2 dividem 10. MDC = 2.',
         '30 + 2 = 32.']),

      Q(17, 'pratica', 2,
        '<p>Na aula de Educação Física, a turma de Caio pode ser organizada em grupos de 5 <b>ou</b> em grupos de 6 alunos, sem sobrar ninguém. A turma tem menos de 40 alunos.</p>' +
        '<p>Quantos alunos tem a turma?</p>',
        2, '30',
        [['11', 'Somou 5 + 6.'],
         ['35', '35 dá grupos de 5, mas não dá grupos de 6 sem sobra.'],
         ['36', '36 dá grupos de 6, mas não dá grupos de 5 sem sobra.']],
        ['O número de alunos é múltiplo de 5 e de 6: é múltiplo do MMC(5, 6) = 30.',
         'Múltiplos comuns: 30, 60, 90... O único menor que 40 é 30.']),

      Q(18, 'pratica', 2,
        '<p>Seu Raimundo tem 24 kg de feijão, 36 kg de milho e 60 kg de arroz. Ele vai encher sacos, todos com o mesmo peso, o maior possível, sem misturar os grãos e sem sobrar nada.</p>' +
        '<p>Quantos sacos ele vai encher ao todo?</p>',
        3, '10',
        [['12', '12 kg é o peso de cada saco, e não o número de sacos.'],
         ['20', 'Usou sacos de 6 kg. 6 divide os três pesos, mas não é o maior divisor comum.'],
         ['3', 'Contou um saco para cada tipo de grão.']],
        ['O peso de cada saco deve dividir 24, 36 e 60, e ser o maior possível: é o MDC dos três.',
         '24 = 2³ × 3, 36 = 2² × 3² e 60 = 2² × 3 × 5. MDC = 2² × 3 = 12 kg.',
         'Feijão: 24 ÷ 12 = 2 sacos. Milho: 36 ÷ 12 = 3. Arroz: 60 ÷ 12 = 5. Total: 2 + 3 + 5 = 10 sacos.']),

      Q(19, 'pratica', 2,
        '<p>Qual destas situações se resolve calculando o <b>MDC</b>?</p>',
        1, 'Cortar cordas de 20 m e 30 m em pedaços iguais, os maiores possíveis.',
        [['Saber quando dois sinais, que piscam de 6 em 6 e de 8 em 8 segundos, piscam juntos de novo.', 'Encontros que se repetem: é MMC.'],
         ['Achar o menor número de balas que dá para repartir em grupos de 4 ou de 6.', 'O menor número que é múltiplo de 4 e de 6: é MMC.'],
         ['Calcular quanto custam 6 cadernos de R$ 8,00.', 'Aqui basta multiplicar: não é MMC nem MDC.']],
        ['O MMC aparece quando procuramos o menor número que é múltiplo de outros (encontros que se repetem, menor quantidade).',
         'O MDC aparece quando dividimos em partes iguais, as maiores possíveis, sem sobra.',
         'Cortar as cordas em pedaços iguais e maiores possíveis é MDC(20, 30) = 10 m.']),

      // reaproveitada: n-mmc-mdc-7
      Q(20, 'pratica', 3,
        '<p>Na festa junina, três cordões de luzes acabaram de piscar juntos. O primeiro pisca a cada 4 segundos; o segundo, a cada 6; e o terceiro, a cada 10.</p>' +
        '<p>Depois de quantos segundos os três vão piscar juntos de novo pela primeira vez?</p>',
        1, '60 segundos',
        [['240 segundos', 'Multiplicou 4 × 6 × 10. É múltiplo comum, mas não o menor.'],
         ['20 segundos', 'Somou 4 + 6 + 10. Mas 20 não é múltiplo de 6.'],
         ['120 segundos', '120 é múltiplo comum, mas existe um menor.']],
        ['Procuramos o MMC(4, 6, 10).',
         '4 = 2², 6 = 2 × 3 e 10 = 2 × 5. MMC = 2² × 3 × 5 = 60.',
         'Confira: 60 ÷ 4 = 15, 60 ÷ 6 = 10 e 60 ÷ 10 = 6.']),

      // reaproveitada: n-mmc-mdc-8
      Q(21, 'pratica', 3,
        '<p>Seu Joaquim tem duas tábuas: uma de 240 cm e outra de 180 cm. Ele vai cortá-las em pedaços iguais, do maior tamanho possível, sem sobrar madeira.</p>' +
        '<p>Quantos pedaços ele terá ao todo?</p>',
        3, '7',
        [['60', 'Esse é o tamanho de cada pedaço (60 cm), e não o número de pedaços.'],
         ['14', 'Usou pedaços de 30 cm. 30 é divisor comum, mas não o maior.'],
         ['720', 'Calculou o MMC.']],
        ['Tamanho do pedaço: MDC(240, 180) = 60 cm.',
         'Tábua de 240 cm: 240 ÷ 60 = 4 pedaços. Tábua de 180 cm: 180 ÷ 60 = 3 pedaços.',
         'Total: 4 + 3 = 7 pedaços.']),

      Q(22, 'pratica', 3,
        '<p>Duas engrenagens estão encaixadas: uma tem <b>12 dentes</b> e a outra, <b>20 dentes</b>. Há uma marca em cada uma, e as duas marcas estão juntas agora.</p>' +
        '<p>Quantas voltas a engrenagem <b>menor</b> dá até as marcas ficarem juntas de novo pela primeira vez?</p>',
        2, '5',
        [['3', 'Essas são as voltas da engrenagem maior: 60 ÷ 20 = 3.'],
         ['60', '60 é o número de dentes que passam (o MMC), e não o número de voltas.'],
         ['4', 'Usou o MDC(12, 20) = 4.']],
        ['Quando as engrenagens giram, os dentes das duas passam pelo ponto de encontro um a um, na mesma quantidade.',
         'As marcas se encontram de novo quando passou um número de dentes que é múltiplo de 12 e de 20: MMC(12, 20) = 60 dentes.',
         'A menor dá 60 ÷ 12 = 5 voltas (e a maior, 60 ÷ 20 = 3 voltas).']),

      Q(23, 'pratica', 3,
        '<p>Iago tem entre 50 e 100 bolinhas de gude. Se ele separa as bolinhas em grupos de 4, de 6 ou de 10, sempre <b>sobram 3</b>.</p>' +
        '<p>Quantas bolinhas ele tem?</p>',
        0, '63',
        [['60', '60 é o MMC, mas faltou somar as 3 bolinhas que sobram.'],
         ['57', 'Subtraiu as 3 que sobram, em vez de somar.'],
         ['93', '93 − 3 = 90 é múltiplo de 6 e de 10, mas não é múltiplo de 4.']],
        ['Tirando as 3 que sobram, o resto se divide em grupos de 4, 6 e 10: é um múltiplo comum.',
         'MMC(4, 6, 10) = 60. Múltiplos comuns: 60, 120...',
         'Entre 50 e 100: 60 + 3 = 63. Confira: 63 = 15 × 4 + 3 = 10 × 6 + 3 = 6 × 10 + 3.']),

      Q(24, 'pratica', 3,
        '<p>Três agentes de saúde visitam a mesma comunidade: um a cada 6 dias, outro a cada 8 dias e outro a cada 12 dias. Eles se encontraram lá numa <b>segunda-feira</b>.</p>' +
        '<p>Em que dia da semana vão se encontrar lá de novo pela primeira vez?</p>',
        3, 'Quinta-feira',
        [['Segunda-feira', 'Achou que eles sempre voltam a se encontrar no mesmo dia da semana.'],
         ['Quarta-feira', 'Contou a própria segunda-feira como o 1º dos 24 dias.'],
         ['Domingo', 'Usou 6 × 8 = 48 dias. 48 é múltiplo comum, mas não o menor.']],
        ['Eles se encontram de novo depois de MMC(6, 8, 12) dias.',
         '6 = 2 × 3, 8 = 2³ e 12 = 2² × 3. MMC = 2³ × 3 = 24 dias.',
         '24 dias = 3 semanas (21 dias) + 3 dias.',
         'Segunda-feira + 3 dias: terça, quarta, quinta.']),

      Q(25, 'pratica', 3,
        '<p>Uma praça retangular mede 60 m por 84 m. Vão plantar árvores no <b>contorno</b>, uma em cada canto, todas com a mesma distância entre si, a maior possível.</p>' +
        '<p>Quantas árvores serão plantadas?</p>',
        2, '24',
        [['12', '12 m é a distância entre as árvores, e não o número de árvores.'],
         ['28', 'Contou 6 árvores em cada lado de 60 m e 8 em cada lado de 84 m: as dos cantos foram contadas duas vezes.'],
         ['14', 'Contou só dois lados do contorno.']],
        ['A distância entre as árvores deve dividir 60 e 84. A maior possível é MDC(60, 84) = 12 m.',
         'O contorno mede 60 + 84 + 60 + 84 = 288 m.',
         'Num contorno fechado, cada trecho de 12 m começa numa árvore: 288 ÷ 12 = 24 árvores.'])
    ]
  });

  // =====================================================================
  // 9N2 — Números inteiros na reta
  // =====================================================================
  Q = criador('9N2');
  lista({
    id: 'd-9n2', titulo: 'Números inteiros na reta', anos: [7], eixo: 'Números', descritores: ['9N2'],
    lab: { pagina: 'numeros.html', aba: 'Reta Numérica' },
    objetivo: 'Localizar números inteiros na reta numérica, compará-los e ordená-los, e reconhecer opostos e distâncias na reta.',
    questoes: [
      // reaproveitada: n-inteiros-1
      Q(1, 'exemplo', 1,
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

      Q(2, 'exemplo', 2,
        '<p>Numa cidade do Sul do Brasil, as temperaturas de manhã cedo, em quatro dias de inverno, foram: 3 °C, −5 °C, 0 °C e −2 °C.</p>' +
        '<p>Qual alternativa mostra essas temperaturas em ordem <b>crescente</b> (da menor para a maior)?</p>',
        3, '−5 °C; −2 °C; 0 °C; 3 °C',
        [['−2 °C; −5 °C; 0 °C; 3 °C', 'Comparou só os algarismos e achou que −2 é menor que −5. Na reta, −5 fica mais à esquerda.'],
         ['0 °C; −2 °C; 3 °C; −5 °C', 'Ignorou os sinais e ordenou 0, 2, 3, 5.'],
         ['3 °C; 0 °C; −2 °C; −5 °C', 'Essa ordem é decrescente (da maior para a menor).']],
        ['Coloque os números na reta: quanto mais à esquerda, menor o número.' +
         reta({ de: -6, ate: 4, passo: 1, rotulos: [-5, -2, 0, 3] }),
         'Entre os negativos, o menor é o que está mais longe do zero: −5 &lt; −2.',
         'Todo negativo é menor que zero, e o zero é menor que qualquer positivo: −5 &lt; −2 &lt; 0 &lt; 3.']),

      Q(3, 'exemplo', 2,
        '<p>Observe os pontos P e Q na reta numérica.</p>' +
        reta({ de: -5, ate: 5, passo: 1, rotulos: [-5, 0, 5], pontos: [['P', -4], ['Q', 2]] }) +
        '<p>Qual é a distância entre P e Q, em unidades?</p>',
        0, '6',
        [['2', 'Fez −4 + 2 = −2 e tirou o sinal. Distância é o quanto se anda de um ponto até o outro.'],
         ['7', 'Contou os tracinhos (7), e não os espaços entre eles.'],
         ['−6', 'Distância nunca é negativa.']],
        ['P representa −4 e Q representa 2 (cada espaço vale 1).',
         'De P até o zero são 4 unidades; do zero até Q, mais 2 unidades.',
         'Distância: 4 + 2 = 6 unidades. Também dá para calcular assim: 2 − (−4) = 2 + 4 = 6.']),

      // reaproveitada: n-inteiros-3
      Q(4, 'pratica', 1,
        '<p>Qual comparação é <b>verdadeira</b>?</p>',
        2, '−1 > −4',
        [['−7 > −2', 'Comparou só os algarismos (7 > 2). Mas −7 fica mais à esquerda na reta, então é menor.'],
         ['−5 > 0', 'Todo número negativo é menor que zero.'],
         ['−3 > 1', 'Todo número positivo é maior que qualquer negativo.']],
        ['Na reta, quanto mais à direita, maior é o número.',
         '−1 fica à direita de −4 (−1 está mais perto do zero). Por isso, −1 > −4.']),

      Q(5, 'pratica', 1,
        '<p>Na reta abaixo, qual ponto representa o número <b>−2</b>?</p>' +
        reta({ de: -5, ate: 5, passo: 1, rotulos: [-5, 0, 5], pontos: [['P', -2], ['Q', 2], ['R', -3], ['S', -1]] }),
        0, 'Ponto P',
        [['Ponto Q', 'Q representa 2. O −2 fica à esquerda do zero.'],
         ['Ponto R', 'Contou 2 espaços a partir do −5: chegou ao −3.'],
         ['Ponto S', 'Contou o tracinho do zero como o primeiro: chegou ao −1.']],
        ['De 0 a 5 há 5 espaços: cada espaço vale 1.',
         'Para achar o −2, saia do zero e ande 2 espaços para a esquerda: é o ponto P.']),

      Q(6, 'pratica', 1,
        '<p>Na reta numérica, o <b>oposto</b> (ou simétrico) de um número fica à mesma distância do zero, mas do outro lado. Qual é o oposto de −7?</p>',
        3, '7',
        [['−7', 'Esse é o próprio número.'],
         ['−8', 'Esse é o antecessor de −7.'],
         ['−6', 'Esse é o sucessor de −7.']],
        ['−7 está 7 unidades à esquerda do zero.',
         'O número que está 7 unidades à direita do zero é o 7. Então o oposto de −7 é 7.']),

      Q(7, 'pratica', 1,
        '<p>Qual é o <b>maior</b> número?</p>',
        1, '−3',
        [['−10', 'Achou que −10 é maior por ter dois algarismos.'],
         ['−15', 'Comparou sem o sinal: 15 é maior que 3, mas −15 é menor que −3.'],
         ['−8', '−8 fica à esquerda de −3 na reta, então é menor.']],
        ['Todos são negativos. Entre negativos, o maior é o que está mais perto do zero.',
         '−3 é o mais perto do zero, então é o maior.']),

      Q(8, 'pratica', 1,
        '<p>Que situação pode ser representada pelo número <b>−5</b>?</p>',
        2, '5 °C abaixo de zero',
        [['Ganhar 5 pontos num jogo', 'Ganhar é positivo: +5.'],
         ['Subir 5 andares de elevador', 'Subir é positivo: +5.'],
         ['Ter R$ 5,00 na carteira', 'Ter dinheiro é positivo: +5.']],
        ['Números negativos indicam situações “abaixo de zero” ou contrárias: dívida, perda, descida.',
         'As outras situações (ganhar, subir, ter dinheiro) são positivas. 5 °C abaixo de zero é −5 °C.']),

      Q(9, 'pratica', 1,
        '<p>Quantos números inteiros existem <b>entre</b> −3 e 2? Não conte o −3 nem o 2.</p>',
        0, '4',
        [['5', 'Contou um dos extremos, ou fez 2 − (−3) = 5.'],
         ['6', 'Contou também o −3 e o 2.'],
         ['3', 'Esqueceu o zero, que também é um número inteiro.']],
        ['Na reta, entre −3 e 2 estão: −2, −1, 0 e 1.',
         'São 4 números (o zero também é inteiro).']),

      Q(10, 'pratica', 1,
        '<p>Na reta numérica, qual número fica <b>4 unidades à esquerda</b> do número 1?</p>',
        3, '−3',
        [['5', 'Andou para a direita: 1 + 4.'],
         ['−4', 'Contou 4 unidades a partir do zero, e não a partir do 1.'],
         ['−2', 'Contou o próprio 1 como o primeiro passo.']],
        ['Andar para a esquerda é diminuir: 1 − 4.',
         'Saindo do 1: 0, −1, −2, −3. Chegamos ao −3.']),

      Q(11, 'pratica', 1,
        '<p>Qual destes números está mais <b>distante do zero</b> na reta numérica?</p>',
        2, '−9',
        [['8', '8 é o maior número, mas está a 8 unidades do zero. O −9 está a 9.'],
         ['−4', '−4 está só a 4 unidades do zero.'],
         ['7', '7 está a 7 unidades do zero.']],
        ['A distância até o zero não depende do sinal: −9 está a 9 unidades, 8 a 8 unidades, 7 a 7 e −4 a 4.',
         'O mais distante é o −9. Essa distância até o zero se chama <b>módulo</b>: |−9| = 9.']),

      // reaproveitada: n-inteiros-5
      Q(12, 'pratica', 2,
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

      Q(13, 'pratica', 2,
        '<p>Na reta abaixo, os tracinhos estão igualmente espaçados. O zero não aparece.</p>' +
        reta({ de: -35, ate: -5, passo: 5, rotulos: [-30, -10], pontos: [['P', -25], ['Q', -5], ['R', -35], ['S', -20]] }) +
        '<p>Qual ponto representa o número <b>−20</b>?</p>',
        3, 'Ponto S',
        [['Ponto P', 'Achou que cada espaço vale 10. De −30 a −10 há 4 espaços: cada um vale 5.'],
         ['Ponto Q', 'Comparou sem o sinal (20 > 10) e procurou o −20 depois do −10. Mas −20 &lt; −10.'],
         ['Ponto R', 'Andou para a esquerda do −30. Mas −20 é maior que −30: fica à direita.']],
        ['De −30 a −10 há 20 unidades, divididas em 4 espaços: cada espaço vale 20 ÷ 4 = 5.',
         '−20 está 10 unidades à direita de −30, ou seja, 2 espaços: é o ponto S.']),

      Q(14, 'pratica', 2,
        '<p>A tabela mostra a temperatura mínima de uma cidade da serra gaúcha em quatro dias de julho.</p>' +
        tabela([['Dia', 'Temperatura mínima'], ['Segunda', '−3 °C'], ['Terça', '1 °C'], ['Quarta', '−8 °C'], ['Quinta', '−5 °C']]) +
        '<p>Em que dia fez mais frio?</p>',
        2, 'Quarta',
        [['Segunda', '−3 °C está mais perto do zero que −8 °C e −5 °C: é menos frio.'],
         ['Terça', 'Achou que 1 é o menor por ser o menor algarismo. Mas 1 °C é positivo.'],
         ['Quinta', '−5 °C é mais frio que −3 °C, mas −8 °C é ainda mais frio.']],
        ['Fazer mais frio quer dizer ter a menor temperatura.',
         'Na reta, −8 fica mais à esquerda que −5, −3 e 1. A menor é −8 °C, na quarta.']),

      Q(15, 'pratica', 2,
        '<p>Na reta, qual ponto representa o <b>oposto</b> (simétrico) do número marcado pelo ponto M?</p>' +
        reta({ de: -6, ate: 6, passo: 1, rotulos: [-5, 0, 5], pontos: [['M', -3], ['P', 3], ['Q', -6], ['R', 2], ['S', 4]] }),
        0, 'Ponto P',
        [['Ponto Q', 'Andou mais 3 para a esquerda, em vez de ir para o outro lado do zero.'],
         ['Ponto R', 'R está a 2 unidades do zero, e M está a 3.'],
         ['Ponto S', 'S está a 4 unidades do zero, e M está a 3.']],
        ['M representa −3: está 3 unidades à esquerda do zero.',
         'O oposto fica 3 unidades à direita do zero: é o 3, marcado pelo ponto P.']),

      Q(16, 'pratica', 2,
        '<p>Na reta numérica, qual número fica exatamente no <b>meio</b> entre −8 e 2?</p>',
        1, '−3',
        [['−5', 'Fez (−8 − 2) ÷ 2. O certo é (−8 + 2) ÷ 2.'],
         ['5', 'Ignorou o sinal do −8: (8 + 2) ÷ 2.'],
         ['−6', 'Somou −8 + 2 e esqueceu de dividir por 2.']],
        ['A distância de −8 até 2 é 10 unidades.',
         'O meio fica a 5 unidades de cada um: −8 + 5 = −3 (e também 2 − 5 = −3).']),

      Q(17, 'pratica', 2,
        '<p>Qual lista está em ordem <b>decrescente</b> (do maior para o menor)?</p>',
        3, '4; 0; −1; −6',
        [['−6; −1; 0; 4', 'Essa ordem é crescente (do menor para o maior).'],
         ['4; 0; −6; −1', 'Achou que −6 é maior que −1. Na reta, −6 fica mais à esquerda.'],
         ['−6; 4; −1; 0', 'Ordenou só pelos algarismos (6, 4, 1, 0), sem olhar os sinais.']],
        ['Do maior para o menor: primeiro o positivo, depois o zero, depois os negativos.',
         'Entre negativos, o maior é o mais perto do zero: −1 > −6. Ordem: 4; 0; −1; −6.']),

      Q(18, 'pratica', 2,
        '<p>Na reta abaixo, os pontos P, Q e R representam, nessa ordem, os números:</p>' +
        reta({ de: -5, ate: 5, passo: 1, rotulos: [-5, 0, 5], pontos: [['P', -4], ['Q', -1], ['R', 2]] }),
        0, '−4, −1 e 2',
        [['−1, −4 e 2', 'Trocou os negativos: o mais à esquerda (P) é o menor, −4.'],
         ['4, 1 e 2', 'Esqueceu os sinais dos números à esquerda do zero.'],
         ['−8, −2 e 4', 'Achou que cada espaço vale 2. De 0 a 5 há 5 espaços: cada um vale 1.']],
        ['De 0 a 5 há 5 espaços: cada espaço vale 1.',
         'P está 4 espaços à esquerda do zero (−4); Q, 1 espaço à esquerda (−1); R, 2 espaços à direita (2).']),

      Q(19, 'pratica', 2,
        '<p>Sobre os números −8 e 6, é correto afirmar que:</p>',
        2, '−8 está mais longe do zero, mas −8 &lt; 6.',
        [['−8 está mais longe do zero e, por isso, −8 > 6.', 'Estar mais longe do zero não faz um negativo ser maior.'],
         ['6 está mais longe do zero e 6 > −8.', '6 > −8 é verdade, mas 6 está mais perto do zero (6 unidades) que −8 (8 unidades).'],
         ['os dois estão à mesma distância do zero.', '−8 está a 8 unidades do zero, e 6 está a 6.']],
        ['Distância até o zero: −8 está a 8 unidades e 6 está a 6 unidades. Então −8 está mais longe.',
         'Mas, na reta, −8 fica à esquerda de 6. Por isso, −8 &lt; 6.',
         'Estar longe do zero não quer dizer ser maior: do lado negativo, quanto mais longe, menor.']),

      Q(20, 'pratica', 3,
        '<p>Na reta abaixo, os tracinhos estão igualmente espaçados.</p>' +
        reta({ de: -16, ate: 12, passo: 4, rotulos: [-12, 8], pontos: [['P', -8], ['Q', 4]] }) +
        '<p>Qual é a distância entre os pontos <b>P</b> e <b>Q</b>, em unidades?</p>',
        1, '12',
        [['3', 'Contou os espaços entre P e Q, mas cada espaço vale 4.'],
         ['4', 'Fez −8 + 4 = −4 e tirou o sinal.'],
         ['16', 'Contou os tracinhos de P até Q (4) em vez dos espaços (3).']],
        ['De −12 a 8 há 20 unidades e 5 espaços: cada espaço vale 20 ÷ 5 = 4.',
         'P está em −12 + 4 = −8, e Q está em 8 − 4 = 4.',
         'De P até Q são 3 espaços: 3 × 4 = 12 unidades. Também: 4 − (−8) = 12.']),

      Q(21, 'pratica', 3,
        '<p>Na reta numérica, o ponto P está a <b>6 unidades</b> do número −2. Que números P pode representar?</p>',
        0, '−8 ou 4',
        [['4, apenas', 'Andou só para a direita. P também pode estar à esquerda do −2.'],
         ['−8, apenas', 'Andou só para a esquerda. P também pode estar à direita do −2.'],
         ['6 ou −6', 'Contou as 6 unidades a partir do zero, e não a partir do −2.']],
        ['Saindo do −2, podemos andar 6 unidades para a direita ou para a esquerda.',
         'Para a direita: −2 + 6 = 4. Para a esquerda: −2 − 6 = −8.']),

      Q(22, 'pratica', 3,
        '<p>A tabela mostra a temperatura às 6 h em seis cidades.</p>' +
        tabela([['Cidade', 'A', 'B', 'C', 'D', 'E', 'F'], ['Temperatura', '−5 °C', '0 °C', '−2 °C', '−1 °C', '−7 °C', '3 °C']]) +
        '<p>Em quantas cidades a temperatura estava <b>abaixo de −2 °C</b>?</p>',
        3, '2',
        [['3', 'Contou também a cidade com −2 °C. Mas −2 não está abaixo de −2.'],
         ['4', 'Contou todas as temperaturas negativas.'],
         ['1', 'Achou que −5 °C está acima de −2 °C. Na reta, −5 fica à esquerda de −2.']],
        ['Abaixo de −2 °C quer dizer à esquerda de −2 na reta: −3, −4, −5...',
         'Na tabela, só −5 °C (cidade A) e −7 °C (cidade E) estão abaixo de −2 °C: 2 cidades.']),

      Q(23, 'pratica', 3,
        '<p>Quantos números inteiros, <b>diferentes de −1</b>, estão a menos de 3 unidades de distância do −1 na reta?</p>',
        2, '4',
        [['5', 'Contou também o próprio −1.'],
         ['6', 'Contou também −4 e 2, que estão a exatamente 3 unidades do −1.'],
         ['2', 'Contou só os números à direita do −1.']],
        ['Os inteiros a menos de 3 unidades do −1 ficam entre −4 e 2. O −4 e o 2 não contam: estão a exatamente 3 unidades.',
         'São −3, −2, 0 e 1 (o próprio −1 não conta): 4 números.']),

      Q(24, 'pratica', 3,
        '<p>Na reta numérica, o trecho de −6 até 10 foi dividido em <b>4 partes iguais</b>. Quais números ficam nas marcas de divisão, entre −6 e 10?</p>',
        1, '−2, 2 e 6',
        [['−5, −4 e −3', 'Fez 10 − 6 = 4 e dividiu por 4. Mas de −6 até 10 são 16 unidades.'],
         ['−4, 0 e 4', 'Achou que o zero fica no meio do trecho.'],
         ['0, 4 e 8', 'Usou partes de 4 unidades, mas começou a contar do zero, e não do −6.']],
        ['O trecho mede 10 − (−6) = 16 unidades.',
         'Cada parte mede 16 ÷ 4 = 4 unidades.',
         'Marcas: −6 + 4 = −2; −2 + 4 = 2; 2 + 4 = 6 (e 6 + 4 = 10, o fim do trecho).']),

      Q(25, 'pratica', 3,
        '<p>Pensei em um número inteiro. Na reta, ele fica à <b>direita</b> de −5 e à <b>esquerda</b> de −2. Além disso, ele é <b>par</b>. Em que número pensei?</p>',
        0, '−4',
        [['−3', '−3 fica entre −5 e −2, mas é ímpar.'],
         ['−6', '−6 é par, mas fica à esquerda de −5.'],
         ['−2', '−2 é par, mas o número tem que ficar à esquerda do −2, e não em cima dele.']],
        ['À direita de −5 e à esquerda de −2 estão só os inteiros −4 e −3.',
         'Desses dois, o par é o −4.'])
    ]
  });

  // =====================================================================
  // 9N3 — Operações com números inteiros
  // =====================================================================
  Q = criador('9N3');
  lista({
    id: 'd-9n3', titulo: 'Operações com números inteiros', anos: [7], eixo: 'Números', descritores: ['9N3'],
    lab: { pagina: 'numeros.html', aba: 'Reta Numérica' },
    objetivo: 'Calcular e resolver problemas com números inteiros envolvendo adição, subtração, multiplicação, divisão e potenciação.',
    questoes: [
      // reaproveitada: n-inteiros-2
      Q(1, 'exemplo', 2,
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

      Q(2, 'exemplo', 2,
        '<p>Num jogo de perguntas da escola, cada acerto vale <b>+5</b> pontos e cada erro vale <b>−3</b> pontos. Bia acertou 4 perguntas e errou 6.</p>' +
        '<p>Com quantos pontos Bia terminou o jogo?</p>',
        1, '2',
        [['38', 'Somou tudo sem considerar os sinais: 20 + 18.'],
         ['−2', 'Trocou o sinal do resultado: 20 − 18 é positivo.'],
         ['−38', 'Tratou os acertos como negativos também: −20 − 18.']],
        ['Acertos: 4 × (+5) = +20.',
         'Erros: 6 × (−3) = −18 (positivo × negativo dá negativo).',
         'Total: (+20) + (−18) = 20 − 18 = 2 pontos.']),

      Q(3, 'exemplo', 1,
        '<p>Numa cidade da serra, às 5 h, o termômetro marcava <b>−4 °C</b>. Às 14 h, marcava <b>9 °C</b>.</p>' +
        '<p>Quantos graus a temperatura subiu?</p>',
        2, '13 °C',
        [['5 °C', 'Fez 9 − 4, esquecendo que a temperatura começou negativa.'],
         ['−13 °C', 'A temperatura subiu, então a variação é positiva.'],
         ['−5 °C', 'Fez 4 − 9: trocou a ordem e esqueceu o sinal do −4.']],
        ['Subida = temperatura final − temperatura inicial = 9 − (−4).',
         'Subtrair um negativo é o mesmo que somar o oposto: 9 − (−4) = 9 + 4 = 13.',
         'Na reta: de −4 até 0 sobe 4 graus; de 0 até 9 sobe mais 9. Total: 4 + 9 = 13 °C.']),

      // reaproveitada: n-inteiros-4
      Q(4, 'pratica', 1,
        '<p>Num jogo de tabuleiro, Davi estava com <b>−8</b> pontos e ganhou 5 pontos. Com quantos pontos ele ficou?</p>',
        3, '−3',
        [['3', 'Fez 8 − 5, mas esqueceu que o saldo continua negativo.'],
         ['−13', 'Somou 8 + 5 e manteve o sinal de menos.'],
         ['13', 'Somou 8 + 5 sem considerar o sinal.']],
        ['A conta é (−8) + 5.',
         'Sinais diferentes: fazemos 8 − 5 = 3 e mantemos o sinal do número de maior valor absoluto, o −8.',
         'Logo, (−8) + 5 = −3.']),

      Q(5, 'pratica', 1,
        '<p>Qual é o resultado de (−7) + (−5)?</p>',
        1, '−12',
        [['12', 'Esqueceu o sinal: somando dois negativos, o resultado é negativo.'],
         ['−2', 'Subtraiu 7 − 5. Com sinais iguais, somamos.'],
         ['2', 'Subtraiu e ainda errou o sinal.']],
        ['Sinais iguais: somamos 7 + 5 = 12 e mantemos o sinal.',
         'Pense em dívidas: dever 7 e dever mais 5 é dever 12. (−7) + (−5) = −12.']),

      Q(6, 'pratica', 1,
        '<p>Qual é o resultado de (−6) × 4?</p>',
        0, '−24',
        [['24', 'Sinais diferentes na multiplicação: o resultado é negativo.'],
         ['−2', 'Somou −6 + 4, em vez de multiplicar.'],
         ['−10', 'Fez −6 − 4, em vez de multiplicar.']],
        ['6 × 4 = 24.',
         'Negativo × positivo = negativo. Então (−6) × 4 = −24. É o mesmo que somar −6 quatro vezes.']),

      Q(7, 'pratica', 1,
        '<p>Qual é o resultado de (−20) ÷ (−4)?</p>',
        2, '5',
        [['−5', 'Na divisão, sinais iguais dão resultado positivo.'],
         ['−16', 'Subtraiu, em vez de dividir: (−20) − (−4) = −16.'],
         ['80', 'Multiplicou, em vez de dividir.']],
        ['20 ÷ 4 = 5.',
         'Negativo ÷ negativo = positivo. Então (−20) ÷ (−4) = 5. Confira: 5 × (−4) = −20.']),

      Q(8, 'pratica', 1,
        '<p>Uma gaivota voava a <b>3 m acima</b> do nível do mar e mergulhou <b>8 m</b> para baixo para pegar um peixe.</p>' +
        '<p>Em que posição, em relação ao nível do mar, ela chegou?</p>',
        3, '−5 m',
        [['5 m', 'Fez 8 − 3 e esqueceu que ela ficou abaixo do nível do mar.'],
         ['11 m', 'Somou 3 + 8.'],
         ['−11 m', 'Tratou a posição inicial como negativa: −3 − 8.']],
        ['Acima do nível do mar é positivo; abaixo, negativo. A conta é 3 − 8.',
         'Ela desce 3 m até o nível do mar (0) e mais 5 m: chega a −5 m, ou seja, 5 m abaixo do nível do mar.']),

      Q(9, 'pratica', 1,
        '<p>Qual das expressões tem resultado <b>negativo</b>?</p>',
        1, '(−2) × 7',
        [['(−4) × (−5)', 'Negativo × negativo = positivo: dá 20.'],
         ['(−9) + 12', '(−9) + 12 = 3, que é positivo.'],
         ['(−18) ÷ (−3)', 'Negativo ÷ negativo = positivo: dá 6.']],
        ['Calcule cada uma: (−4) × (−5) = 20; (−2) × 7 = −14; (−9) + 12 = 3; (−18) ÷ (−3) = 6.',
         'Só (−2) × 7 dá negativo: na multiplicação, sinais diferentes dão resultado negativo.']),

      Q(10, 'pratica', 1,
        '<p>Veja a tabela de um campeonato de futebol da escola.</p>' +
        tabela([['Time', 'Gols marcados', 'Gols sofridos'], ['Carcará', '15', '9'], ['Asa Branca', '12', '17'], ['Jangada', '10', '10']]) +
        '<p>O saldo de gols é: gols marcados − gols sofridos. Qual é o saldo de gols do time Asa Branca?</p>',
        0, '−5',
        [['5', 'Fez 17 − 12. O saldo é marcados − sofridos.'],
         ['29', 'Somou os gols marcados e os sofridos.'],
         ['6', 'Esse é o saldo do Carcará.']],
        ['Asa Branca marcou 12 gols e sofreu 17. Saldo = 12 − 17.',
         'Como sofreu mais gols do que marcou, o saldo é negativo: 12 − 17 = −5.']),

      Q(11, 'pratica', 1,
        '<p>Durante uma madrugada fria, a temperatura caiu <b>18 °C</b> em <b>6 horas</b>, sempre no mesmo ritmo. Que número inteiro representa a variação da temperatura a cada hora?</p>',
        2, '−3 °C',
        [['3 °C', 'A temperatura caiu: a variação é negativa.'],
         ['−12 °C', 'Fez −18 + 6, em vez de dividir.'],
         ['−108 °C', 'Multiplicou 18 por 6, em vez de dividir.']],
        ['Cair 18 °C é uma variação de −18 °C.',
         'Dividindo por 6 horas: (−18) ÷ 6 = −3. A cada hora, a temperatura variou −3 °C.']),

      // reaproveitada: n-inteiros-6
      Q(12, 'pratica', 2,
        '<p>Qual é o valor da expressão abaixo?</p><p>(−12) ÷ (−3) × (−2)</p>',
        2, '−8',
        [['8', 'Errou o sinal no fim: positivo × negativo dá negativo.'],
         ['−2', 'Fez primeiro (−3) × (−2) = 6. Multiplicação e divisão são feitas na ordem em que aparecem.'],
         ['2', 'Fez a multiplicação primeiro e ainda errou o sinal.']],
        ['Multiplicação e divisão: da esquerda para a direita.',
         '(−12) ÷ (−3) = 4 (sinais iguais: resultado positivo).',
         '4 × (−2) = −8 (sinais diferentes: resultado negativo).']),

      Q(13, 'pratica', 2,
        '<p>Qual é o resultado de (−2) × (−3) × (−5)?</p>',
        3, '−30',
        [['30', 'Errou o sinal: com três fatores negativos, o resultado é negativo.'],
         ['−10', 'Somou os números: −2 − 3 − 5.'],
         ['10', 'Somou os números e ainda errou o sinal.']],
        ['(−2) × (−3) = 6 (sinais iguais: positivo).',
         '6 × (−5) = −30 (sinais diferentes: negativo).',
         'Dica: com uma quantidade ímpar de fatores negativos, o produto é negativo.']),

      Q(14, 'pratica', 2,
        '<p>Qual é o resultado de (−3) − (−8)?</p>',
        1, '5',
        [['−11', 'Fez (−3) − 8. Subtrair −8 é somar 8.'],
         ['−5', 'Errou o sinal do resultado.'],
         ['11', 'Somou 3 + 8.']],
        ['Subtrair um número é somar o seu oposto: (−3) − (−8) = (−3) + 8.',
         '(−3) + 8 = 5. Sinais diferentes: 8 − 3 = 5, com o sinal do 8.']),

      Q(15, 'pratica', 2,
        '<p>Qual é o valor da expressão −5 + 3 × (−4)?</p>',
        0, '−17',
        [['8', 'Fez a soma antes: (−5 + 3) × (−4). A multiplicação vem primeiro.'],
         ['7', 'Errou o sinal do produto: 3 × (−4) é −12, e não 12.'],
         ['−6', 'Somou 3 e −4, em vez de multiplicar.']],
        ['Primeiro a multiplicação: 3 × (−4) = −12.',
         'Depois a soma: −5 + (−12) = −17.']),

      Q(16, 'pratica', 2,
        '<p>Veja o extrato da conta de seu Francisco em um dia.</p>' +
        tabela([['Movimento', 'Valor'], ['Saldo inicial', 'R$ 50,00'], ['Depósito', '+ R$ 80,00'], ['Saque', '− R$ 120,00'], ['Compra no mercado', '− R$ 35,00']]) +
        '<p>Qual foi o saldo no fim do dia?</p>',
        2, '−R$ 25,00',
        [['R$ 285,00', 'Somou todos os valores, sem os sinais.'],
         ['R$ 25,00', 'Achou o valor certo, mas esqueceu que o saldo ficou negativo.'],
         ['−R$ 185,00', 'Tratou o depósito como saída de dinheiro.']],
        ['Entradas são positivas e saídas, negativas: 50 + 80 − 120 − 35.',
         '50 + 80 = 130. Depois, 130 − 120 = 10. Por fim, 10 − 35 = −25.',
         'O saldo ficou negativo: −R$ 25,00. Ele ficou devendo R$ 25,00 ao banco.']),

      Q(17, 'pratica', 2,
        '<p>Qual número somado a <b>−9</b> dá como resultado <b>4</b>?</p>',
        3, '13',
        [['−13', 'Errou o sinal: −13 + (−9) = −22.'],
         ['5', 'Fez 9 − 4. Mas −9 + 5 = −4, e não 4.'],
         ['−5', 'Fez −9 + 4.']],
        ['Procuramos o número que, somado a −9, dá 4.',
         'Esse número é 4 − (−9) = 4 + 9 = 13. Confira: 13 + (−9) = 4.']),

      Q(18, 'pratica', 2,
        '<p>Um avião voa a <b>2.500 m</b> acima do nível do mar. Bem abaixo dele, um submarino está a <b>300 m</b> abaixo do nível do mar.</p>' +
        '<p>Qual é a distância vertical entre o avião e o submarino?</p>',
        1, '2.800 m',
        [['2.200 m', 'Fez 2.500 − 300, esquecendo que o submarino está abaixo do nível do mar.'],
         ['−2.800 m', 'Distância nunca é negativa.'],
         ['−2.200 m', 'Fez 300 − 2.500 e ainda deu uma distância negativa.']],
        ['Posição do avião: +2.500 m. Posição do submarino: −300 m.',
         'Distância = 2.500 − (−300) = 2.500 + 300 = 2.800 m.']),

      Q(19, 'pratica', 2,
        '<p>Na seca, o nível da água de um açude baixou <b>4 cm por dia</b>, durante <b>7 dias</b>. Que número inteiro representa a variação total do nível?</p>',
        0, '−28 cm',
        [['28 cm', 'O nível baixou: a variação é negativa.'],
         ['−11 cm', 'Somou −4 e −7, em vez de multiplicar.'],
         ['3 cm', 'Fez −4 + 7, em vez de multiplicar.']],
        ['Baixar 4 cm por dia é uma variação de −4 cm por dia.',
         'Em 7 dias: 7 × (−4) = −28 cm.']),

      // reaproveitada: n-inteiros-7
      Q(20, 'pratica', 3,
        '<p>Qual é o valor de (−2)<sup>3</sup> + (−3)<sup>2</sup> − 4?</p>',
        0, '−3',
        [['13', 'Considerou (−2)³ = 8. Com expoente ímpar, o resultado continua negativo: (−2)³ = −8.'],
         ['−21', 'Considerou (−3)² = −9. Com expoente par, o resultado é positivo: (−3)² = 9.'],
         ['−16', 'Multiplicou a base pelo expoente: (−2) × 3 e (−3) × 2.']],
        ['(−2)³ = (−2) × (−2) × (−2) = 4 × (−2) = −8.',
         '(−3)² = (−3) × (−3) = 9.',
         '−8 + 9 − 4 = 1 − 4 = −3.']),

      // reaproveitada: n-inteiros-8
      Q(21, 'pratica', 3,
        '<p>Um freezer estava a <b>−18 °C</b>. Faltou energia, e a temperatura subiu 3 °C por hora durante 4 horas. Quando a energia voltou, ela caiu 2 °C por hora durante 3 horas.</p><p>Qual é a temperatura final?</p>',
        3, '−12 °C',
        [['−24 °C', 'Trocou subir e descer: −18 − 12 + 6.'],
         ['−36 °C', 'Tratou tudo como queda: −18 − 12 − 6.'],
         ['24 °C', 'Esqueceu que a temperatura inicial era negativa: 18 + 12 − 6.']],
        ['Subiu 3 × 4 = 12 °C: −18 + 12 = −6 °C.',
         'Caiu 2 × 3 = 6 °C: −6 − 6 = −12 °C.']),

      Q(22, 'pratica', 3,
        '<p>A tabela mostra os pontos de quatro amigos em três rodadas de um jogo de cartas.</p>' +
        tabela([['Jogador', '1ª rodada', '2ª rodada', '3ª rodada'], ['Ana', '6', '−9', '4'], ['Beto', '−2', '5', '−4'], ['Caio', '−7', '3', '6'], ['Duda', '4', '−1', '−5']]) +
        '<p>Ganha quem fizer mais pontos no total. Quem ganhou?</p>',
        2, 'Caio',
        [['Ana', 'Somou os pontos de Ana sem os sinais (6 + 9 + 4 = 19). O total dela é 1.'],
         ['Beto', 'O total de Beto é −1.'],
         ['Duda', 'O total de Duda é −2, o menor de todos.']],
        ['Ana: 6 − 9 + 4 = 1. Beto: −2 + 5 − 4 = −1.',
         'Caio: −7 + 3 + 6 = 2. Duda: 4 − 1 − 5 = −2.',
         'O maior total é 2, de Caio.']),

      Q(23, 'pratica', 3,
        '<p>O produto de dois números inteiros é <b>−24</b> e a soma deles é <b>2</b>. Quais são esses números?</p>',
        3, '6 e −4',
        [['−6 e 4', 'O produto é −24, mas a soma é −2.'],
         ['8 e −3', 'O produto é −24, mas a soma é 5.'],
         ['12 e −2', 'O produto é −24, mas a soma é 10.']],
        ['Como o produto é negativo, um número é positivo e o outro é negativo.',
         'Pares com produto −24: 1 e −24, 2 e −12, 3 e −8, 4 e −6, 6 e −4, 8 e −3, 12 e −2, 24 e −1 (e os mesmos com os sinais trocados).',
         'Testando a soma: só 6 + (−4) = 2.']),

      Q(24, 'pratica', 3,
        '<p>Qual é o valor da expressão abaixo?</p><p>20 − [(−3) × (−4) − (−2)<sup>3</sup>]</p>',
        1, '0',
        [['16', 'Tratou − (−2)³ como − 8. Mas (−2)³ = −8, e subtrair −8 é somar 8.'],
         ['24', 'Achou que (−3) × (−4) = −12. Sinais iguais dão resultado positivo.'],
         ['40', 'Errou os dois sinais: (−3) × (−4) e (−2)³.']],
        ['(−3) × (−4) = 12 e (−2)³ = (−2) × (−2) × (−2) = −8.',
         'Dentro dos colchetes: 12 − (−8) = 12 + 8 = 20.',
         '20 − 20 = 0.']),

      Q(25, 'pratica', 3,
        '<p>Para os anos antes de Cristo (a.C.), podemos usar números negativos: 287 a.C. vira −287. Arquimedes, um sábio grego, nasceu por volta de 287 a.C. e morreu em 212 a.C.</p>' +
        '<p>Com quantos anos, aproximadamente, ele morreu?</p>',
        0, '75 anos',
        [['499 anos', 'Somou 287 + 212. Os dois anos são negativos.'],
         ['−75 anos', 'Fez (−287) − (−212). A idade é: ano da morte − ano do nascimento.'],
         ['−499 anos', 'Fez (−287) − 212, esquecendo que 212 a.C. também é negativo.']],
        ['Nascimento: −287. Morte: −212.',
         'Idade = ano da morte − ano do nascimento = (−212) − (−287) = −212 + 287 = 75.',
         'Ele viveu cerca de 75 anos. (Antes de Cristo, os números dos anos diminuem com o passar do tempo: 287, 286, ..., 212.)'])
    ]
  });

  // =====================================================================
  // 9N4 — Significados de fração
  // =====================================================================
  Q = criador('9N4');
  lista({
    id: 'd-9n4', titulo: 'Significados de fração', anos: [6, 7], eixo: 'Números', descritores: ['9N4'],
    lab: { pagina: 'numeros.html', aba: 'Frações Equivalentes' },
    objetivo: 'Reconhecer os significados da fração: parte de um todo (contínuo ou formado por objetos), quociente (resultado de uma divisão), razão e operador.',
    questoes: [
      // reaproveitada: n-fracoes-equivalentes-1
      Q(1, 'exemplo', 1,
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

      Q(2, 'exemplo', 2,
        '<p>Na turma do 6º ano B há <b>12 meninas</b> e <b>18 meninos</b>.</p>' +
        '<p>Qual é a <b>razão</b> entre o número de meninas e o número de meninos, nessa ordem?</p>',
        2, F(2, 3),
        [[F(3, 2), 'Inverteu a ordem: a razão pedida é de meninas para meninos.'],
         [F(2, 5), 'Essa é a fração de meninas em relação à turma toda (12 de 30).'],
         [F(3, 5), 'Essa é a fração de meninos em relação à turma toda (18 de 30).']],
        ['Razão é uma comparação, por divisão, entre duas quantidades: meninas ÷ meninos.',
         'Meninas para meninos: ' + F(12, 18) + '.',
         'Simplificando por 6: ' + F(12, 18) + ' = ' + F(2, 3) + '. Ou seja, para cada 2 meninas há 3 meninos.',
         'Atenção: a fração de meninas na turma é outra coisa: 12 de 30, ou seja, ' + F(2, 5) + '.']),

      Q(3, 'exemplo', 1,
        '<p>Lia tem as bolinhas de gude abaixo. As laranjas são as que ela ganhou na escola.</p>' +
        bolinhas(12, 6, [0, 3, 7, 10]) +
        '<p>Que fração das bolinhas é laranja?</p>',
        1, F(4, 12),
        [[F(4, 8), 'Comparou as bolinhas laranjas com as outras. O todo são as 12 bolinhas.'],
         [F(8, 12), 'Essa é a fração das bolinhas que não são laranja.'],
         [F(1, 4), 'Achou que 4 bolinhas valem ' + F(1, 4) + '. O denominador é o total de bolinhas.']],
        ['O todo é o conjunto de 12 bolinhas: o denominador é 12.',
         'As laranjas são 4: o numerador é 4. A fração é ' + F(4, 12) + '.',
         'Dá para simplificar: ' + F(4, 12) + ' = ' + F(1, 3) + '. Separando as bolinhas em 3 grupos iguais de 4, as laranjas valem 1 desses grupos.']),

      // reaproveitada: n-fracoes-equivalentes-4
      Q(4, 'pratica', 1,
        '<p>Uma pizza foi dividida em 6 pedaços iguais. Os pedaços pintados são os que ainda estão no prato.</p>' +
        pizza(6, [0, 1]) +
        '<p>Que fração da pizza ainda está no prato?</p>',
        0, F(2, 6),
        [[F(4, 6), 'Essa é a fração que já foi comida.'],
         [F(2, 4), 'Comparou o que sobrou com o que foi comido. O todo tem 6 pedaços.'],
         [F(6, 2), 'Inverteu numerador e denominador.']],
        ['O todo tem 6 pedaços iguais: o denominador é 6.',
         'Restam 2 pedaços: ' + F(2, 6) + ', que também pode ser simplificada para ' + F(1, 3) + '.']),

      Q(5, 'pratica', 1,
        '<p>Um dia tem 24 horas. Ana dorme <b>8 horas</b> por noite. Que fração do dia ela passa dormindo?</p>',
        3, F(1, 3),
        [[F(1, 8), 'Usou o 8 como denominador. O todo é o dia de 24 horas.'],
         [F(1, 2), 'Comparou as 8 horas dormindo com as 16 horas acordada (' + F(8, 16) + ').'],
         [F(3, 1), 'Inverteu a fração: 24 ÷ 8 = 3.']],
        ['O todo é o dia: 24 horas. A parte é 8 horas: ' + F(8, 24) + '.',
         'Simplificando por 8: ' + F(8, 24) + ' = ' + F(1, 3) + '.']),

      Q(6, 'pratica', 1,
        '<p>Em qual barra a parte pintada representa ' + F(3, 4) + ' da barra?</p>' +
        barrasRotuladas([['I', 8, 3], ['II', 4, 3], ['III', 7, 4], ['IV', 4, 1]]),
        1, 'Barra II',
        [['Barra I', 'Tem 3 partes pintadas, mas a barra tem 8 partes: é ' + F(3, 8) + '.'],
         ['Barra III', 'Tem 4 partes pintadas e 3 sem pintar: confundiu ' + F(3, 4) + ' com “3 para 4”.'],
         ['Barra IV', 'Nessa barra, ' + F(3, 4) + ' é a parte sem pintura. A parte pintada é ' + F(1, 4) + '.']],
        [F(3, 4) + ' quer dizer: o todo dividido em 4 partes iguais, com 3 delas pintadas.',
         'Só a barra II tem 4 partes iguais com 3 pintadas.']),

      Q(7, 'pratica', 1,
        '<p>Seu Chico dividiu uma corda de <b>7 m</b> em <b>2 partes iguais</b>. Quanto mede cada parte?</p>',
        2, F(7, 2) + ' m',
        [[F(2, 7) + ' m', 'Inverteu a divisão. São 7 metros divididos por 2: ' + F(7, 2) + '.'],
         ['5 m', 'Subtraiu 7 − 2.'],
         ['14 m', 'Multiplicou 7 × 2.']],
        ['Fração também representa uma divisão: 7 ÷ 2 = ' + F(7, 2) + '.',
         'Cada parte mede ' + F(7, 2) + ' m, ou seja, 3 metros e meio.']),

      Q(8, 'pratica', 1,
        '<p>No treino de basquete, Duda fez <b>9 arremessos</b> e acertou <b>4</b>. Que fração dos arremessos ela acertou?</p>',
        0, F(4, 9),
        [[F(4, 5), 'Comparou os acertos com os erros. O todo são os 9 arremessos.'],
         [F(5, 9), 'Essa é a fração dos arremessos que ela errou.'],
         [F(9, 4), 'Inverteu: o denominador é o total de arremessos.']],
        ['O todo são os 9 arremessos (denominador). A parte são os 4 acertos (numerador).',
         'Fração de acertos: ' + F(4, 9) + '. Lemos “quatro nonos”.']),

      Q(9, 'pratica', 1,
        '<p>Dona Rosa tem 20 laranjas e vai usar ' + F(1, 4) + ' delas num suco. Quantas laranjas ela vai usar?</p>',
        3, '5 laranjas',
        [['80 laranjas', 'Multiplicou 20 × 4. Para achar ' + F(1, 4) + ', dividimos por 4.'],
         ['16 laranjas', 'Tirou 4 laranjas: 20 − 4.'],
         ['24 laranjas', 'Somou 20 + 4.']],
        [F(1, 4) + ' de 20 é dividir as 20 laranjas em 4 partes iguais e pegar 1 parte.',
         '20 ÷ 4 = 5 laranjas.']),

      Q(10, 'pratica', 1,
        '<p>Como se lê a fração ' + F(7, 10) + '?</p>',
        1, 'sete décimos',
        [['dez sétimos', 'Inverteu: lê-se primeiro o numerador.'],
         ['sete dezenas', 'Dezena é um grupo de 10 unidades, e não uma parte do todo.'],
         ['sete centésimos', 'Centésimos são partes de um todo dividido em 100 (denominador 100).']],
        ['Lemos primeiro o numerador (sete) e depois o nome das partes, que vem do denominador.',
         'Denominador 10: décimos. Então ' + F(7, 10) + ' se lê “sete décimos”: o todo dividido em 10 partes, 7 delas.']),

      Q(11, 'pratica', 1,
        '<p>Um metro tem 100 cm. Que fração do metro são <b>25 cm</b>?</p>',
        2, F(1, 4),
        [[F(1, 25), 'Usou o 25 como denominador. O todo é o metro: 100 cm.'],
         [F(3, 4), 'Essa é a parte que falta para completar o metro (75 cm).'],
         [F(4, 1), 'Inverteu: 100 ÷ 25 = 4 mostra quantos pedaços de 25 cm cabem no metro.']],
        ['25 cm de 100 cm: ' + F(25, 100) + '.',
         'Simplificando por 25: ' + F(25, 100) + ' = ' + F(1, 4) + '. Cabem 4 pedaços de 25 cm em 1 metro.']),

      // reaproveitada: n-fracoes-equivalentes-5
      Q(12, 'pratica', 2,
        '<p>Dona Lúcia dividiu igualmente <b>3 rapaduras</b> entre seus <b>4 netos</b>. Que parte de uma rapadura cada neto recebeu?</p>',
        1, F(3, 4) + ' de rapadura',
        [[F(4, 3) + ' de rapadura', 'Dividiu 4 por 3. São 3 rapaduras para 4 pessoas: 3 ÷ 4.'],
         [F(1, 4) + ' de rapadura', 'Pensou em uma rapadura só. São 3 rapaduras.'],
         [F(1, 12) + ' de rapadura', 'Multiplicou 3 × 4 no denominador.']],
        ['Fração também é divisão: 3 rapaduras ÷ 4 netos = ' + F(3, 4) + ' de rapadura.',
         'Confira: cortando cada rapadura em 4 pedaços, são 12 pedaços de ' + F(1, 4) + '. Cada neto recebe 3 deles: ' + F(3, 4) + '.']),

      Q(13, 'pratica', 2,
        '<p>Mainha fez <b>2 bolos</b> iguais e cortou cada um em <b>6 pedaços</b> iguais. Na festa, foram comidos <b>7 pedaços</b>.</p>' +
        '<p>Que fração de <b>um</b> bolo foi comida?</p>',
        3, F(7, 6),
        [[F(7, 12), 'Usou como todo os 2 bolos (12 pedaços). A pergunta usa 1 bolo como todo.'],
         [F(6, 7), 'Inverteu numerador e denominador.'],
         [F(5, 6), 'Essa é a parte que sobrou (5 pedaços).']],
        ['O todo é 1 bolo, com 6 pedaços: cada pedaço é ' + F(1, 6) + ' de bolo.',
         '7 pedaços = ' + F(7, 6) + ' de bolo, ou seja, 1 bolo inteiro e mais ' + F(1, 6) + '.']),

      Q(14, 'pratica', 2,
        '<p>Para fazer suco de cajá, Rosa mistura <b>2 copos</b> de polpa com <b>5 copos</b> de água.</p>' +
        '<p>Qual é a razão entre a quantidade de polpa e a de água, nessa ordem?</p>',
        0, F(2, 5),
        [[F(5, 2), 'Inverteu a ordem: a razão pedida é de polpa para água.'],
         [F(2, 7), 'Essa é a fração de polpa no suco todo (7 copos).'],
         [F(5, 7), 'Essa é a fração de água no suco todo.']],
        ['A razão compara as duas quantidades por divisão: polpa ÷ água.',
         '2 copos de polpa para 5 copos de água: ' + F(2, 5) + '.']),

      Q(15, 'pratica', 2,
        '<p>Em qual situação cada pessoa recebe ' + F(3, 5) + ' de uma barra de chocolate?</p>',
        2, '3 barras divididas igualmente entre 5 pessoas',
        [['5 barras divididas igualmente entre 3 pessoas', 'Aqui cada pessoa recebe ' + F(5, 3) + ' de barra: mais de uma barra inteira.'],
         ['1 barra dividida igualmente entre 5 pessoas', 'Aqui cada pessoa recebe ' + F(1, 5) + ' de barra.'],
         ['3 barras divididas igualmente entre 8 pessoas', 'Aqui cada pessoa recebe ' + F(3, 8) + ' de barra. Talvez tenha somado 3 + 5.']],
        ['Fração também é divisão: ' + F(3, 5) + ' = 3 ÷ 5.',
         'Então são 3 barras repartidas igualmente entre 5 pessoas.']),

      Q(16, 'pratica', 2,
        '<p>Numa caixa há 5 lápis azuis, 4 vermelhos e 3 verdes. Que fração dos lápis <b>não</b> é azul?</p>',
        1, F(7, 12),
        [[F(5, 12), 'Essa é a fração dos lápis azuis.'],
         [F(7, 5), 'Comparou os não azuis com os azuis. O todo são os 12 lápis.'],
         [F(4, 12), 'Contou só os vermelhos. Os verdes também não são azuis.']],
        ['O todo: 5 + 4 + 3 = 12 lápis.',
         'Não azuis: 4 vermelhos + 3 verdes = 7 lápis. Fração: ' + F(7, 12) + '.']),

      Q(17, 'pratica', 2,
        '<p>Lia ganhou R$ 40,00 de mesada e gastou ' + F(2, 5) + ' desse valor na feira. Quanto dinheiro sobrou?</p>',
        3, 'R$ 24,00',
        [['R$ 16,00', 'Esse é o valor que ela gastou. A pergunta é quanto sobrou.'],
         ['R$ 8,00', 'Calculou só ' + F(1, 5) + ' de 40.'],
         ['R$ 38,00', 'Tirou só R$ 2,00: 40 − 2.']],
        [F(1, 5) + ' de 40 é 40 ÷ 5 = 8. Então ' + F(2, 5) + ' de 40 é 2 × 8 = 16 reais (o que ela gastou).',
         'Sobrou 40 − 16 = 24 reais. Outro jeito: sobrou ' + F(3, 5) + ' de 40 = 3 × 8 = 24.']),

      Q(18, 'pratica', 2,
        '<p>Ana comeu ' + F(1, 3) + ' de uma pizza <b>grande</b>. Bia comeu ' + F(1, 2) + ' de uma pizza <b>pequena</b>. Não sabemos o tamanho exato das pizzas.</p>' +
        '<p>Quem comeu mais pizza?</p>',
        3, 'Não dá para saber sem conhecer o tamanho das pizzas',
        [['Bia, porque ' + F(1, 2) + ' é maior que ' + F(1, 3), 'Só podemos comparar ' + F(1, 2) + ' e ' + F(1, 3) + ' assim quando o todo é o mesmo.'],
         ['Ana, porque a pizza dela é grande', 'Se a pizza grande for só um pouco maior que a pequena, Bia come mais.'],
         ['As duas comeram a mesma quantidade', 'Nada no problema garante isso.']],
        ['Uma fração é sempre parte de um todo. Aqui, os todos (as pizzas) são diferentes.',
         'Se a grande tiver o triplo do tamanho da pequena, ' + F(1, 3) + ' da grande vale o mesmo que a pizza pequena inteira: Ana come mais. Se a grande for só um pouco maior, Bia come mais.',
         'Sem saber os tamanhos, não é possível comparar.']),

      Q(19, 'pratica', 2,
        '<p>Cada barra abaixo é <b>um inteiro</b>, dividido em partes iguais.</p>' +
        barras([[4, 4], [4, 4], [4, 3]]) +
        '<p>Que fração representa a parte pintada?</p>',
        0, F(11, 4),
        [[F(11, 12), 'Usou como todo as 3 barras juntas. Cada barra é um inteiro.'],
         [F(3, 4), 'Olhou só a última barra.'],
         [F(4, 11), 'Inverteu numerador e denominador.']],
        ['Cada inteiro tem 4 partes: cada parte é ' + F(1, 4) + '.',
         'Partes pintadas: 4 + 4 + 3 = 11. A fração é ' + F(11, 4) + ' (2 inteiros e mais ' + F(3, 4) + ').']),

      // reaproveitada: n-fracoes-equivalentes-7
      Q(20, 'pratica', 3,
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

      // reaproveitada: n-fracoes-equivalentes-8
      Q(21, 'pratica', 3,
        '<p>Na turma do 6º ano há 30 alunos. Desses, ' + F(2, 5) + ' jogam futebol no recreio. Quantos alunos jogam futebol?</p>',
        2, '12',
        [['6', 'Calculou só ' + F(1, 5) + ' de 30. Faltou multiplicar por 2.'],
         ['15', 'Dividiu 30 pelo numerador (2).'],
         ['75', 'Fez 30 × 5 ÷ 2, invertendo a fração.']],
        [F(1, 5) + ' de 30 é 30 ÷ 5 = 6.',
         F(2, 5) + ' é o dobro: 2 × 6 = 12 alunos.']),

      Q(22, 'pratica', 3,
        '<p>Na escola, ' + F(2, 3) + ' dos alunos do 6º ano dançaram na quadrilha junina. Isso dá <b>16 alunos</b>.</p>' +
        '<p>Quantos alunos tem o 6º ano?</p>',
        1, '24',
        [['48', 'Fez 16 × 3. Mas 16 alunos são 2 terços da turma, e não 1 terço.'],
         ['8', 'Fez 16 ÷ 2: isso é só ' + F(1, 3) + ' dos alunos.'],
         ['32', 'Fez 16 × 2.']],
        [F(2, 3) + ' são 16 alunos. Então ' + F(1, 3) + ' é a metade disso: 16 ÷ 2 = 8 alunos.',
         'A turma inteira são ' + F(3, 3) + ': 3 × 8 = 24 alunos.']),

      Q(23, 'pratica', 3,
        '<p>No 7º ano, a razão entre meninas e meninos é de <b>3 para 4</b>: para cada 3 meninas há 4 meninos. A turma tem 28 alunos.</p>' +
        '<p>Quantas meninas há na turma?</p>',
        3, '12',
        [['21', 'Calculou ' + F(3, 4) + ' de 28. Mas a razão compara meninas com meninos, e não com a turma toda.'],
         ['16', 'Esse é o número de meninos.'],
         ['7', 'Calculou 28 ÷ 4.']],
        ['Cada grupo de 3 meninas e 4 meninos tem 7 alunos.',
         'Na turma cabem 28 ÷ 7 = 4 grupos.',
         'Meninas: 4 × 3 = 12 (e meninos: 4 × 4 = 16). Confira: ' + F(12, 16) + ' = ' + F(3, 4) + '.']),

      Q(24, 'pratica', 3,
        '<p>Uma bandeja tem 36 ovos. Dona Socorro usou ' + F(1, 4) + ' dos ovos num bolo. Depois, usou ' + F(1, 3) + ' dos ovos <b>que sobraram</b> numa omelete.</p>' +
        '<p>Quantos ovos ainda restam na bandeja?</p>',
        0, '18',
        [['15', 'Calculou ' + F(1, 3) + ' dos 36 ovos, e não dos que sobraram depois do bolo.'],
         ['27', 'Esqueceu os ovos da omelete.'],
         ['9', 'Esse é o número de ovos usados no bolo (e também na omelete).']],
        ['Bolo: ' + F(1, 4) + ' de 36 = 36 ÷ 4 = 9 ovos. Sobram 36 − 9 = 27.',
         'Omelete: ' + F(1, 3) + ' de 27 = 27 ÷ 3 = 9 ovos. Restam 27 − 9 = 18 ovos.']),

      Q(25, 'pratica', 3,
        '<p>Os quadradinhos abaixo representam ' + F(2, 5) + ' de uma figura.</p>' +
        quadradinhos(4) +
        '<p>Quantos quadradinhos iguais a esses tem a figura <b>inteira</b>?</p>',
        2, '10',
        [['8', 'Dobrou os 4 quadradinhos. Mas 4 quadradinhos são ' + F(2, 5) + ', e não a metade.'],
         ['20', 'Fez 4 × 5.'],
         ['5', 'Usou o denominador. Mas cada quinto tem 2 quadradinhos.']],
        [F(2, 5) + ' são 4 quadradinhos. Então ' + F(1, 5) + ' tem 4 ÷ 2 = 2 quadradinhos.',
         'A figura inteira tem ' + F(5, 5) + ': 5 × 2 = 10 quadradinhos.'])
    ]
  });

  // =====================================================================
  // 9N6 — Frações equivalentes
  // =====================================================================
  Q = criador('9N6');
  lista({
    id: 'd-9n6', titulo: 'Frações equivalentes', anos: [6], eixo: 'Números', descritores: ['9N6'],
    lab: { pagina: 'numeros.html', aba: 'Frações Equivalentes' },
    objetivo: 'Identificar frações equivalentes, simplificar frações e usar frações equivalentes para comparar.',
    questoes: [
      // reaproveitada: n-fracoes-equivalentes-2
      Q(1, 'exemplo', 2,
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

      Q(2, 'exemplo', 1,
        '<p>As duas barras abaixo têm o mesmo tamanho. Na de cima, ' + F(1, 2) + ' está pintado.</p>' +
        barras([[2, 1], [8, 4]]) +
        '<p>Que fração da barra de <b>baixo</b> está pintada?</p>',
        0, F(4, 8),
        [[F(4, 4), 'Comparou as partes pintadas com as não pintadas (4 com 4).'],
         [F(1, 8), 'Achou que só uma parte está pintada, como na barra de cima.'],
         [F(8, 4), 'Inverteu numerador e denominador.']],
        ['A barra de baixo tem 8 partes iguais, e 4 estão pintadas: ' + F(4, 8) + '.',
         'A parte pintada ocupa o mesmo espaço nas duas barras. Então ' + F(1, 2) + ' e ' + F(4, 8) + ' representam a mesma quantidade: são <b>frações equivalentes</b>.',
         'Repare: ' + F('1 × 4', '2 × 4') + ' = ' + F(4, 8) + '. Multiplicamos o numerador e o denominador pelo mesmo número.']),

      Q(3, 'exemplo', 2,
        '<p>Use frações equivalentes para comparar ' + F(3, 4) + ' e ' + F(5, 6) + '. O que é correto afirmar?</p>',
        1, F(5, 6) + ' é maior que ' + F(3, 4),
        [[F(3, 4) + ' é maior que ' + F(5, 6), 'Olhou só os denominadores. É preciso escrever as duas com o mesmo denominador.'],
         ['As duas frações são equivalentes', 'Viu que nas duas falta 1 parte para o inteiro, mas as partes têm tamanhos diferentes.'],
         ['Não dá para comparar frações com denominadores diferentes', 'Dá para comparar: basta escrever as duas com o mesmo denominador.']],
        ['Procuramos um denominador comum: um múltiplo de 4 e de 6. O menor é MMC(4, 6) = 12.',
         F(3, 4) + ' = ' + F('3 × 3', '4 × 3') + ' = ' + F(9, 12) + ' e ' + F(5, 6) + ' = ' + F('5 × 2', '6 × 2') + ' = ' + F(10, 12) + '.',
         'Com o mesmo denominador, compara-se o numerador: 10 &gt; 9. Então ' + F(5, 6) + ' &gt; ' + F(3, 4) + '.']),

      // reaproveitada: n-fracoes-equivalentes-3
      Q(4, 'pratica', 1,
        '<p>Simplifique a fração ' + F(12, 18) + ' até a forma irredutível (quando não dá mais para simplificar).</p>',
        2, F(2, 3),
        [[F(3, 2), 'Inverteu numerador e denominador.'],
         [F(6, 12), 'Subtraiu 6 em cima e embaixo. Para simplificar, divide-se.'],
         [F(4, 9), 'Dividiu o numerador por 3 e o denominador por 2. Tem que ser pelo mesmo número.']],
        ['Dividimos numerador e denominador pelo mesmo número. O maior possível é o MDC(12, 18) = 6.',
         '12 ÷ 6 = 2 e 18 ÷ 6 = 3. Então ' + F(12, 18) + ' = ' + F(2, 3) + '.']),

      Q(5, 'pratica', 1,
        '<p>Qual fração é <b>equivalente</b> a ' + F(1, 2) + '?</p>',
        3, F(3, 6),
        [[F(2, 3), 'Somou 1 ao numerador e ao denominador. Somar não gera fração equivalente.'],
         [F(2, 1), 'Inverteu a fração.'],
         [F(1, 4), 'Multiplicou só o denominador por 2.']],
        ['Multiplicando numerador e denominador de ' + F(1, 2) + ' por 3: ' + F('1 × 3', '2 × 3') + ' = ' + F(3, 6) + '.',
         'Em ' + F(3, 6) + ', o numerador é a metade do denominador, como em ' + F(1, 2) + '.']),

      Q(6, 'pratica', 1,
        '<p>Complete para que as frações sejam equivalentes: ' + F(3, 4) + ' = ' + F(6, '?') + '</p>',
        0, '8',
        [['7', 'Somou 3 em cima e embaixo. Para manter a equivalência, multiplica-se.'],
         ['12', 'Multiplicou 4 por 3. Mas o numerador foi multiplicado por 2.'],
         ['24', 'Multiplicou 6 × 4.']],
        ['De 3 para 6, o numerador foi multiplicado por 2.',
         'O denominador também deve ser multiplicado por 2: 4 × 2 = 8. Então ' + F(3, 4) + ' = ' + F(6, 8) + '.']),

      Q(7, 'pratica', 1,
        '<p>Qual par <b>não</b> é formado por frações equivalentes?</p>',
        2, F(3, 4) + ' e ' + F(4, 5),
        [[F(1, 3) + ' e ' + F(2, 6), '1 × 2 = 2 e 3 × 2 = 6: são equivalentes.'],
         [F(2, 5) + ' e ' + F(4, 10), '2 × 2 = 4 e 5 × 2 = 10: são equivalentes.'],
         [F(5, 10) + ' e ' + F(1, 2), 'Dividindo 5 e 10 por 5, chegamos a ' + F(1, 2) + ': são equivalentes.']],
        ['Em cada par, veja se existe um número que, multiplicado (ou dividido) em cima e embaixo, leva de uma fração à outra.',
         'De ' + F(3, 4) + ' para ' + F(4, 5) + ' somou-se 1 em cima e embaixo. Isso não gera fração equivalente: ' + F(3, 4) + ' = 0,75 e ' + F(4, 5) + ' = 0,8.']),

      Q(8, 'pratica', 1,
        '<p>As barras têm o mesmo tamanho. Quantas partes da barra de baixo devem ser pintadas para representar a <b>mesma fração</b> pintada na barra de cima?</p>' +
        barras([[4, 3], [12, 0]]),
        1, '9',
        [['3', 'Pintou o mesmo número de partes, mas as partes de baixo são menores.'],
         ['11', 'Deixou só uma parte sem pintar, como na barra de cima.'],
         ['6', 'Pintou a metade da barra.']],
        ['Em cima está pintado ' + F(3, 4) + '. Embaixo há 12 partes: cada parte de cima corresponde a 3 partes de baixo (12 ÷ 4 = 3).',
         '3 partes de cima pintadas correspondem a 3 × 3 = 9 partes de baixo: ' + F(3, 4) + ' = ' + F(9, 12) + '.']),

      Q(9, 'pratica', 1,
        '<p>Qual destas frações é <b>irredutível</b> (não pode mais ser simplificada)?</p>',
        3, F(7, 10),
        [[F(4, 6), '4 e 6 podem ser divididos por 2: ' + F(4, 6) + ' = ' + F(2, 3) + '.'],
         [F(9, 12), '9 e 12 podem ser divididos por 3: ' + F(9, 12) + ' = ' + F(3, 4) + '.'],
         [F(5, 15), '5 e 15 podem ser divididos por 5: ' + F(5, 15) + ' = ' + F(1, 3) + '.']],
        ['Uma fração é irredutível quando o único divisor comum do numerador e do denominador é o 1.',
         '7 e 10 não têm divisor comum além do 1. As outras ainda podem ser simplificadas.']),

      Q(10, 'pratica', 1,
        '<p>Rui comeu ' + F(2, 8) + ' de uma pizza. Lia comeu ' + F(1, 4) + ' de outra pizza do mesmo tamanho. O que é correto afirmar?</p>',
        0, 'Os dois comeram a mesma quantidade',
        [['Rui comeu mais, porque 2 é maior que 1', 'Os pedaços de Rui são menores: a pizza dele foi cortada em 8 partes.'],
         ['Lia comeu mais, porque os pedaços dela são maiores', 'Os pedaços de Lia são maiores, mas ela comeu menos pedaços.'],
         ['Rui comeu mais, porque 8 é maior que 4', 'Um denominador maior quer dizer partes menores, e não mais pizza.']],
        ['Dividindo numerador e denominador de ' + F(2, 8) + ' por 2: ' + F(2, 8) + ' = ' + F(1, 4) + '.',
         'As frações são equivalentes e as pizzas têm o mesmo tamanho: os dois comeram a mesma quantidade.']),

      Q(11, 'pratica', 1,
        '<p>Multiplicando o numerador e o denominador de ' + F(3, 7) + ' por 5, obtemos:</p>',
        1, F(15, 35),
        [[F(15, 7), 'Multiplicou só o numerador.'],
         [F(8, 12), 'Somou 5, em vez de multiplicar.'],
         [F(3, 35), 'Multiplicou só o denominador.']],
        ['3 × 5 = 15 e 7 × 5 = 35.',
         'A nova fração, ' + F(15, 35) + ', é equivalente a ' + F(3, 7) + '.']),

      // reaproveitada: n-fracoes-equivalentes-6
      Q(12, 'pratica', 2,
        '<p>Qual número deve ficar no lugar do <b>?</b> para que as frações sejam equivalentes?</p><p>' + F(5, 8) + ' = ' + F('?', 40) + '</p>',
        3, '25',
        [['37', 'Somou 32 em cima e embaixo. Para manter a equivalência, multiplica-se.'],
         ['5', 'Achou 40 ÷ 8 = 5 e parou aí.'],
         ['200', 'Multiplicou 5 × 40.']],
        ['De 8 para 40, o denominador foi multiplicado por 5 (40 ÷ 8 = 5).',
         'O numerador também deve ser multiplicado por 5: 5 × 5 = 25.',
         'Confira: ' + F(25, 40) + ' dividida por 5 em cima e embaixo dá ' + F(5, 8) + '.']),

      Q(13, 'pratica', 2,
        '<p>Qual lista tem <b>apenas</b> frações equivalentes a ' + F(2, 5) + '?</p>',
        0, F(4, 10) + ', ' + F(6, 15) + ' e ' + F(8, 20),
        [[F(4, 10) + ', ' + F(6, 15) + ' e ' + F(8, 25), 'A última não é: 2 × 4 = 8, mas 5 × 4 = 20, e não 25.'],
         [F(3, 6) + ', ' + F(4, 7) + ' e ' + F(5, 8), 'Somou 1, 2 e 3 em cima e embaixo. Somar não gera frações equivalentes.'],
         [F(2, 10) + ', ' + F(2, 15) + ' e ' + F(2, 20), 'Multiplicou só o denominador.']],
        ['Multiplicando 2 e 5 pelo mesmo número: por 2 dá ' + F(4, 10) + ', por 3 dá ' + F(6, 15) + ' e por 4 dá ' + F(8, 20) + '.',
         'Só a primeira lista tem as três frações equivalentes a ' + F(2, 5) + '.']),

      Q(14, 'pratica', 2,
        '<p>Dos 24 alunos do 6º ano, 18 foram à feira de ciências. Qual fração <b>irredutível</b> representa os alunos que foram?</p>',
        2, F(3, 4),
        [[F(1, 4), 'Essa é a fração dos alunos que não foram (6 de 24).'],
         [F(4, 3), 'Inverteu numerador e denominador.'],
         [F(3, 1), 'Comparou os que foram (18) com os que não foram (6).']],
        ['Foram 18 de 24 alunos: ' + F(18, 24) + '.',
         'O MDC(18, 24) é 6. Dividindo por 6: ' + F(18, 24) + ' = ' + F(3, 4) + ', que é irredutível.']),

      Q(15, 'pratica', 2,
        '<p>Quais valores de <b>x</b> e <b>y</b> tornam as frações equivalentes?</p><p>' + F(2, 3) + ' = ' + F('x', 12) + ' = ' + F(20, 'y') + '</p>',
        1, 'x = 8 e y = 30',
        [['x = 4 e y = 10', 'Achou por quanto multiplicar (12 ÷ 3 = 4 e 20 ÷ 2 = 10), mas parou aí.'],
         ['x = 11 e y = 21', 'Somou: de 3 para 12 somou 9, e fez 2 + 9; de 2 para 20 somou 18, e fez 3 + 18.'],
         ['x = 8 e y = 60', 'Multiplicou 20 por 3, em vez de multiplicar 3 por 10.']],
        ['De 3 para 12, o denominador foi multiplicado por 4. Então x = 2 × 4 = 8.',
         'De 2 para 20, o numerador foi multiplicado por 10. Então y = 3 × 10 = 30.',
         'Confira: ' + F(8, 12) + ' e ' + F(20, 30) + ' simplificam para ' + F(2, 3) + '.']),

      Q(16, 'pratica', 2,
        '<p>Uma receita de cuscuz pede ' + F(2, 3) + ' de xícara de leite. Rosa só tem um medidor de ' + F(1, 6) + ' de xícara.</p>' +
        '<p>Quantas vezes ela precisa encher esse medidor?</p>',
        3, '4',
        [['3', 'Fez 6 ÷ 2. O certo é ver quantos sextos há em ' + F(2, 3) + '.'],
         ['6', 'Usou o denominador do medidor.'],
         ['12', 'Multiplicou 2 × 6.']],
        ['Escreva ' + F(2, 3) + ' com denominador 6: ' + F(2, 3) + ' = ' + F('2 × 2', '3 × 2') + ' = ' + F(4, 6) + '.',
         F(4, 6) + ' são 4 medidas de ' + F(1, 6) + ': ela enche o medidor 4 vezes.']),

      Q(17, 'pratica', 2,
        '<p>Para comparar ' + F(2, 3) + ' e ' + F(3, 4) + ', Caio escreveu as duas com denominador 12. Como elas ficaram?</p>',
        0, F(8, 12) + ' e ' + F(9, 12),
        [[F(2, 12) + ' e ' + F(3, 12), 'Trocou só o denominador, sem mudar o numerador.'],
         [F(4, 12) + ' e ' + F(3, 12), 'Achou 12 ÷ 3 = 4 e 12 ÷ 4 = 3, mas esqueceu de multiplicar pelos numeradores.'],
         [F(6, 12) + ' e ' + F(12, 12), 'Multiplicou cada numerador pelo próprio denominador.']],
        ['Para ' + F(2, 3) + ': de 3 para 12 multiplica-se por 4. ' + F('2 × 4', '3 × 4') + ' = ' + F(8, 12) + '.',
         'Para ' + F(3, 4) + ': de 4 para 12 multiplica-se por 3. ' + F('3 × 3', '4 × 3') + ' = ' + F(9, 12) + '.']),

      Q(18, 'pratica', 2,
        '<p>Num pacote com 20 balas, 15 são de morango. Fábio quer montar um pacote com <b>12 balas</b>, mantendo a mesma fração de balas de morango.</p>' +
        '<p>Quantas balas de morango esse pacote deve ter?</p>',
        2, '9',
        [['7', 'Tirou 8 dos dois números: 15 − 8 e 20 − 8. Subtrair não mantém a fração.'],
         ['15', 'Repetiu a quantidade de balas de morango do outro pacote.'],
         ['3', 'Calculou só 12 ÷ 4.']],
        ['No pacote de 20, a fração de morango é ' + F(15, 20) + ' = ' + F(3, 4) + ' (dividindo por 5).',
         'No pacote de 12: ' + F(3, 4) + ' = ' + F('?', 12) + '. De 4 para 12 multiplica-se por 3: 3 × 3 = 9 balas.']),

      Q(19, 'pratica', 2,
        '<p>Em qual barra a parte pintada é <b>equivalente</b> a ' + F(1, 3) + ' da barra?</p>' +
        barrasRotuladas([['I', 6, 3], ['II', 4, 1], ['III', 9, 2], ['IV', 6, 2]]),
        3, 'Barra IV',
        [['Barra I', 'Pintou 3 partes, lembrando do 3 de ' + F(1, 3) + '. Mas isso é ' + F(3, 6) + ' = ' + F(1, 2) + '.'],
         ['Barra II', F(1, 4) + ' é menor que ' + F(1, 3) + '.'],
         ['Barra III', F(2, 9) + ' não é equivalente a ' + F(1, 3) + ': 1 × 2 = 2, mas 3 × 2 = 6, e não 9.']],
        ['Frações equivalentes a ' + F(1, 3) + ': ' + F(2, 6) + ', ' + F(3, 9) + ', ' + F(4, 12) + '... (multiplicando em cima e embaixo pelo mesmo número).',
         'A barra IV tem 6 partes, com 2 pintadas: ' + F(2, 6) + ' = ' + F(1, 3) + '.']),

      Q(20, 'pratica', 3,
        '<p>Qual fração equivalente a ' + F(4, 6) + ' tem numerador <b>10</b>?</p>',
        1, F(10, 15),
        [[F(10, 12), 'Somou 6 em cima e embaixo (4 + 6 = 10 e 6 + 6 = 12). Somar não mantém a equivalência.'],
         [F(10, 18), 'Multiplicou o denominador por 3, mas de 4 para 10 não se multiplica por 3.'],
         [F(15, 10), 'Inverteu numerador e denominador.']],
        ['De 4 para 10 não dá para multiplicar por um número inteiro. Primeiro simplificamos: ' + F(4, 6) + ' = ' + F(2, 3) + '.',
         'De 2 para 10, multiplica-se por 5: ' + F('2 × 5', '3 × 5') + ' = ' + F(10, 15) + '.',
         'Confira: ' + F(10, 15) + ' e ' + F(4, 6) + ' simplificam para ' + F(2, 3) + '.']),

      Q(21, 'pratica', 3,
        '<p>Quantas frações equivalentes a ' + F(2, 3) + ' têm denominador <b>maior que 10 e menor que 30</b>?</p>',
        2, '6',
        [['7', 'Contou também o denominador 30, que não é menor que 30.'],
         ['3', 'Contou só os denominadores pares (12, 18 e 24).'],
         ['9', 'Contou os múltiplos de 3 desde o 3: 3, 6, 9... até 27.']],
        ['As frações equivalentes a ' + F(2, 3) + ' têm denominador múltiplo de 3: ' + F(4, 6) + ', ' + F(6, 9) + ', ' + F(8, 12) + '...',
         'Múltiplos de 3 maiores que 10 e menores que 30: 12, 15, 18, 21, 24 e 27.',
         'São 6 frações: ' + F(8, 12) + ', ' + F(10, 15) + ', ' + F(12, 18) + ', ' + F(14, 21) + ', ' + F(16, 24) + ' e ' + F(18, 27) + '.']),

      Q(22, 'pratica', 3,
        '<p>Uma fração é equivalente a ' + F(3, 5) + ', e a <b>soma</b> do seu numerador com o seu denominador é <b>40</b>. Que fração é essa?</p>',
        0, F(15, 25),
        [[F(25, 15), 'Inverteu: a fração tem que ser equivalente a ' + F(3, 5) + ', que é menor que 1.'],
         [F(16, 24), 'A soma é 40, mas ' + F(16, 24) + ' = ' + F(2, 3) + ', e não ' + F(3, 5) + '.'],
         [F(18, 22), 'A soma é 40, mas ' + F(18, 22) + ' não é equivalente a ' + F(3, 5) + '.']],
        ['Em ' + F(3, 5) + ', numerador + denominador = 3 + 5 = 8.',
         'Para a soma virar 40, multiplicamos o numerador e o denominador por 40 ÷ 8 = 5.',
         F('3 × 5', '5 × 5') + ' = ' + F(15, 25) + '. Confira: 15 + 25 = 40.']),

      Q(23, 'pratica', 3,
        '<p>Ana leu ' + F(6, 8) + ' de um livro. Beto leu ' + F(9, 12) + ' e Caio leu ' + F(10, 15) + ' do mesmo livro.</p>' +
        '<p>Quais deles leram a mesma parte do livro?</p>',
        3, 'Ana e Beto',
        [['Beto e Caio', F(9, 12) + ' = ' + F(3, 4) + ', mas ' + F(10, 15) + ' = ' + F(2, 3) + '.'],
         ['Ana e Caio', F(6, 8) + ' = ' + F(3, 4) + ', mas ' + F(10, 15) + ' = ' + F(2, 3) + '.'],
         ['Os três', 'Caio leu ' + F(2, 3) + ' do livro, menos que os outros dois.']],
        ['Simplificando: ' + F(6, 8) + ' = ' + F(3, 4) + ' (÷ 2); ' + F(9, 12) + ' = ' + F(3, 4) + ' (÷ 3); ' + F(10, 15) + ' = ' + F(2, 3) + ' (÷ 5).',
         'Ana e Beto leram ' + F(3, 4) + ' do livro. Caio leu ' + F(2, 3) + '.']),

      Q(24, 'pratica', 3,
        '<p>Qual fração é equivalente a ' + F(2, 7) + ' e tem o denominador <b>25 unidades maior</b> que o numerador?</p>',
        2, F(10, 35),
        [[F(2, 27), 'Somou 25 ao denominador. Assim a fração deixa de ser equivalente.'],
         [F(5, 30), 'A diferença é 25, mas ' + F(5, 30) + ' = ' + F(1, 6) + '.'],
         [F(25, 50), 'A diferença é 25, mas ' + F(25, 50) + ' = ' + F(1, 2) + '.']],
        ['Em ' + F(2, 7) + ', o denominador é 5 unidades maior que o numerador (7 − 2 = 5).',
         'Para a diferença virar 25, multiplicamos o numerador e o denominador por 25 ÷ 5 = 5.',
         F('2 × 5', '7 × 5') + ' = ' + F(10, 35) + '. Confira: 35 − 10 = 25.']),

      Q(25, 'pratica', 3,
        '<p>Qual fração está <b>entre</b> ' + F(1, 2) + ' e ' + F(3, 4) + '?</p>',
        1, F(5, 8),
        [[F(3, 8), F(3, 8) + ' é menor que ' + F(1, 2) + ' = ' + F(4, 8) + '.'],
         [F(7, 8), F(7, 8) + ' é maior que ' + F(3, 4) + ' = ' + F(6, 8) + '.'],
         [F(1, 4), F(1, 4) + ' é menor que ' + F(1, 2) + '.']],
        ['Escreva tudo com denominador 8: ' + F(1, 2) + ' = ' + F(4, 8) + ' e ' + F(3, 4) + ' = ' + F(6, 8) + '.',
         'Entre ' + F(4, 8) + ' e ' + F(6, 8) + ' está ' + F(5, 8) + '.'])
    ]
  });
})();
