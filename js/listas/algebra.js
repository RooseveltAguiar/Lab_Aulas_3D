/* Listas de exercícios para projetar em sala — eixo Álgebra (e plano cartesiano).
   Formato: ver revisao/FASE3_SPEC.md. Verificação: revisao/testes-listas/verificar-algebra.js
   As figuras SVG são geradas pelas funções auxiliares abaixo, sempre em escala com os dados. */
(function () {
  'use strict';
  var LISTAS = (window.LISTAS = window.LISTAS || []);
  var M = '\u2212'; // sinal de menos (−)

  function sn(n) { // número em pt-BR com sinal tipográfico
    return (n < 0 ? M : '') + String(Math.abs(n)).replace('.', ',');
  }
  function fr(n, d) { return '<span class="frac"><span>' + n + '</span><span>' + d + '</span></span>'; }
  function ok(t) { return '<span class="ok">Resposta: ' + t + '</span>'; }
  function tx(x, y, t, tam, anc, extra) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + (tam || 18) + '" text-anchor="' + (anc || 'middle') + '" fill="currentColor"' + (extra || '') + '>' + t + '</text>';
  }
  function tabela(linhas) { // [[cabeçalho, v1, v2, ...], ...]
    return '<table>' + linhas.map(function (l) {
      return '<tr><th>' + l[0] + '</th>' + l.slice(1).map(function (v) { return '<td>' + v + '</td>'; }).join('') + '</tr>';
    }).join('') + '</table>';
  }

  /* Balança de dois pratos em equilíbrio. Itens: 'x' (caixa de massa x) ou número (peso em kg). */
  function balanca(esq, dir) {
    var s = '<svg class="fig" viewBox="0 90 460 135">';
    s += '<polygon points="230,150 205,215 255,215" class="f4" stroke="currentColor" stroke-width="2"/>';
    s += '<line x1="150" y1="215" x2="310" y2="215" stroke="currentColor" stroke-width="3"/>';
    s += '<line x1="115" y1="150" x2="345" y2="150" stroke="currentColor" stroke-width="4"/>';
    [[115, esq], [345, dir]].forEach(function (p) {
      var cx = p[0], itens = p[1];
      s += '<line x1="' + cx + '" y1="140" x2="' + cx + '" y2="150" stroke="currentColor" stroke-width="3"/>';
      s += '<polyline points="' + (cx - 95) + ',128 ' + (cx - 85) + ',140 ' + (cx + 85) + ',140 ' + (cx + 95) + ',128" fill="none" stroke="currentColor" stroke-width="3"/>';
      var larg = itens.map(function (it) { return it === 'x' ? 34 : 52; });
      var total = larg.reduce(function (a, b) { return a + b; }, 0) + 6 * (itens.length - 1);
      var x = cx - total / 2;
      itens.forEach(function (it, i) {
        if (it === 'x') {
          s += '<rect class="f1" x="' + x + '" y="104" width="34" height="34" stroke="currentColor" stroke-width="2"/>';
          s += tx(x + 17, 128, 'x', 20, 'middle');
        } else {
          s += '<rect class="f2" x="' + x + '" y="108" width="52" height="30" rx="5" stroke="currentColor" stroke-width="2"/>';
          s += tx(x + 26, 129, it + ' kg', 16);
        }
        x += larg[i] + 6;
      });
    });
    return s + '</svg>';
  }

  /* Malha cartesiana. o = { x0, x1, y0, y1, u, pontos: [[x, y, rótulo]], retas: [[a, b, tracejada]], poligono: [[x, y], ...] }
     Marcas numéricas na borda da malha, font-size 14 (x: embaixo, text-anchor middle; y: à esquerda, text-anchor end, 5 px abaixo da linha).
     Rótulo de ponto: [x, y, rótulo, [dx, dy]] (deslocamento opcional do rótulo, em px). */
  function malha(o) {
    var u = o.u || 30, m = 30;
    var W = (o.x1 - o.x0) * u + 2 * m, H = (o.y1 - o.y0) * u + 2 * m;
    function X(x) { return m + (x - o.x0) * u; }
    function Y(y) { return m + (o.y1 - y) * u; }
    var s = '<svg class="fig" viewBox="0 0 ' + W + ' ' + H + '">', k;
    for (k = o.x0; k <= o.x1; k++) s += '<line x1="' + X(k) + '" y1="' + Y(o.y0) + '" x2="' + X(k) + '" y2="' + Y(o.y1) + '" stroke="currentColor" stroke-opacity="0.2"/>';
    for (k = o.y0; k <= o.y1; k++) s += '<line x1="' + X(o.x0) + '" y1="' + Y(k) + '" x2="' + X(o.x1) + '" y2="' + Y(k) + '" stroke="currentColor" stroke-opacity="0.2"/>';
    if (o.poligono) s += '<polygon class="f4" points="' + o.poligono.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' ') + '" stroke="currentColor" stroke-width="2"/>';
    s += '<line x1="' + X(o.x0) + '" y1="' + Y(0) + '" x2="' + X(o.x1) + '" y2="' + Y(0) + '" stroke="currentColor" stroke-width="2"/>';
    s += '<line x1="' + X(0) + '" y1="' + Y(o.y0) + '" x2="' + X(0) + '" y2="' + Y(o.y1) + '" stroke="currentColor" stroke-width="2"/>';
    s += tx(X(o.x1) + 14, Y(0) + 5, 'x', 16, 'middle');
    s += tx(X(0), Y(o.y1) - 10, 'y', 16, 'middle');
    for (k = o.x0; k <= o.x1; k++) s += tx(X(k), Y(o.y0) + 20, sn(k), 14, 'middle');
    for (k = o.y0; k <= o.y1; k++) s += tx(X(o.x0) - 8, Y(k) + 5, sn(k), 14, 'end');
    (o.retas || []).forEach(function (r) {
      var a = r[0], b = r[1], lo = o.x0, hi = o.x1;
      if (a !== 0) {
        var xa = (o.y0 - b) / a, xb = (o.y1 - b) / a;
        lo = Math.max(lo, Math.min(xa, xb)); hi = Math.min(hi, Math.max(xa, xb));
      }
      s += '<line x1="' + X(lo) + '" y1="' + Y(a * lo + b) + '" x2="' + X(hi) + '" y2="' + Y(a * hi + b) + '" stroke="currentColor" stroke-width="3"' + (r[2] ? ' stroke-dasharray="10 6"' : '') + '/>';
    });
    (o.pontos || []).forEach(function (p) {
      s += '<circle class="f2" cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5" stroke="currentColor" stroke-width="1.5"/>';
      if (p[2]) s += tx(X(p[0]) + (p[3] ? p[3][0] : 9), Y(p[1]) + (p[3] ? p[3][1] : -8), p[2], 18, 'start', ' font-weight="bold"');
    });
    return s + '</svg>';
  }

  /* Sequência de figuras com palitos: figura n = n quadrados em fila (cada lado de quadradinho é um palito). */
  function palitos(qtds) {
    var u = 30, gap = 40, x = 20, s = '<svg class="fig" viewBox="0 0 ' + (20 + qtds.reduce(function (a, n) { return a + n * u + gap; }, 0)) + ' 110">';
    qtds.forEach(function (n, i) {
      s += '<g>';
      for (var k = 0; k <= n; k++) s += '<line x1="' + (x + k * u) + '" y1="20" x2="' + (x + k * u) + '" y2="50" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>';
      for (k = 0; k < n; k++) {
        s += '<line x1="' + (x + k * u) + '" y1="20" x2="' + (x + (k + 1) * u) + '" y2="20" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>';
        s += '<line x1="' + (x + k * u) + '" y1="50" x2="' + (x + (k + 1) * u) + '" y2="50" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>';
      }
      s += '</g>' + tx(x + n * u / 2, 85, 'Figura ' + (i + 1), 16);
      x += n * u + gap;
    });
    return s + '</svg>';
  }

  /* Quadrado de lado a + b dividido em a², ab, ab e b² (a = 120 px, b = 60 px). */
  function quadradoSoma() {
    var A = 120, B = 60, x0 = 40, y0 = 30, s = '<svg class="fig" viewBox="0 0 250 225">';
    s += '<rect class="f1" x="' + x0 + '" y="' + y0 + '" width="' + A + '" height="' + A + '" stroke="currentColor" stroke-width="2"/>';
    s += '<rect class="f2" x="' + (x0 + A) + '" y="' + y0 + '" width="' + B + '" height="' + A + '" stroke="currentColor" stroke-width="2"/>';
    s += '<rect class="f2" x="' + x0 + '" y="' + (y0 + A) + '" width="' + A + '" height="' + B + '" stroke="currentColor" stroke-width="2"/>';
    s += '<rect class="f3" x="' + (x0 + A) + '" y="' + (y0 + A) + '" width="' + B + '" height="' + B + '" stroke="currentColor" stroke-width="2"/>';
    s += tx(x0 + A / 2, y0 - 8, 'a', 18, 'middle') + tx(x0 + A + B / 2, y0 - 8, 'b', 18, 'middle');
    s += tx(x0 - 12, y0 + A / 2 + 6, 'a', 18, 'middle') + tx(x0 - 12, y0 + A + B / 2 + 6, 'b', 18, 'middle');
    s += tx(x0 + A / 2, y0 + A / 2 + 7, 'a²', 22) + tx(x0 + A + B / 2, y0 + A / 2 + 7, 'ab', 20);
    s += tx(x0 + A / 2, y0 + A + B / 2 + 7, 'ab', 20) + tx(x0 + A + B / 2, y0 + A + B / 2 + 7, 'b²', 20);
    return s + '</svg>';
  }

  /* Retângulo largura x (vertical) por x + 3 (horizontal), desenhado com x = 5 (5 por 8). */
  function terreno() {
    var u = 20, L = 8 * u, H = 5 * u, x0 = 50, y0 = 20, s = '<svg class="fig" viewBox="0 0 260 170">';
    s += '<rect class="f3" x="' + x0 + '" y="' + y0 + '" width="' + L + '" height="' + H + '" stroke="currentColor" stroke-width="2"/>';
    s += tx(x0 + L / 2, y0 + H / 2 + 7, '40 m²', 20);
    s += tx(x0 - 10, y0 + H / 2 + 6, 'x', 20, 'end');
    s += tx(x0 + L / 2, y0 + H + 28, 'x + 3', 20, 'middle');
    return s + '</svg>';
  }

  /* ===================================================================== */
  LISTAS.push({
    id: 'a-equacao-1grau',
    titulo: 'Equações do 1º grau',
    anos: [7],
    eixo: 'Álgebra',
    descritores: ['9A2', '9A5'],
    lab: { pagina: 'numeros.html', aba: 'Balança de Operações' },
    objetivo: 'Representar situações por equações do 1º grau e resolvê-las com operações inversas, como numa balança em equilíbrio.',
    questoes: [
      {
        id: 'a-equacao-1grau-1', tipo: 'exemplo', nivel: 1,
        enunciado: '<p>A balança está em equilíbrio. As caixas têm a mesma massa <b>x</b>, em quilogramas.</p>' + balanca(['x', 'x', 3], [11]) + '<p>Qual equação representa a situação?</p>',
        alternativas: ['2x + 3 = 11', 'x + 3 = 11', '3x + 2 = 11', '2x = 3 + 11'],
        correta: 0,
        resolucao: [
          'No prato da esquerda há <b>duas caixas</b> (x + x = 2x) e um peso de 3 kg. A massa desse prato é <b>2x + 3</b>.',
          'No prato da direita há um peso de 11 kg.',
          'Balança em equilíbrio quer dizer massas iguais nos dois pratos: <b>2x + 3 = 11</b>.',
          'Para conferir, resolvemos: tirando 3 kg dos dois pratos, fica 2x = 8. Dividindo os dois lados por 2, x = 4. De fato, 4 + 4 + 3 = 11.',
          ok('A) 2x + 3 = 11')
        ],
        erros: { 1: 'Quem marcou B contou só uma caixa.', 2: 'Quem marcou C trocou a quantidade de caixas (2) pelo peso (3 kg).', 3: 'Quem marcou D passou o 3 para o outro lado somando, em vez de tirar dos dois pratos.' }
      },
      {
        id: 'a-equacao-1grau-2', tipo: 'exemplo', nivel: 1,
        enunciado: '<p>Pedro pensou em um número. Multiplicou esse número por 3 e, depois, somou 6. O resultado foi 27.</p><p>Em que número Pedro pensou?</p>',
        alternativas: ['3', '7', '11', '18'],
        correta: 1,
        resolucao: [
          'Chamando o número de <b>x</b>, a frase vira a equação <b>3x + 6 = 27</b>.',
          'Desfazemos as operações na ordem contrária, com a operação inversa. A última foi "somar 6": tiramos 6 dos dois lados. 3x = 27 ' + M + ' 6 = 21.',
          'Antes, ele "multiplicou por 3": dividimos os dois lados por 3. x = 21 ÷ 3 = 7.',
          'Conferindo: 3 · 7 + 6 = 21 + 6 = 27. Certo!',
          ok('B) 7')
        ],
        erros: { 0: 'Quem marcou A dividiu antes de subtrair: 27 ÷ 3 ' + M + ' 6 = 3. Desfazemos na ordem contrária à que Pedro fez.', 2: 'Quem marcou C somou 6 em vez de subtrair: (27 + 6) ÷ 3 = 11.', 3: 'Quem marcou D tirou 6 e depois tirou 3, em vez de dividir por 3: 27 ' + M + ' 6 ' + M + ' 3 = 18.' }
      },
      {
        id: 'a-equacao-1grau-3', tipo: 'pratica', nivel: 1,
        enunciado: '<p>A balança está em equilíbrio. As três caixas têm a mesma massa.</p>' + balanca(['x', 'x', 'x', 2], [14]) + '<p>Qual é a massa de cada caixa?</p>',
        alternativas: ['16 kg', '12 kg', '9 kg', '4 kg'],
        correta: 3,
        resolucao: [
          'A balança dá a equação 3x + 2 = 14.',
          'Tiramos 2 kg dos dois pratos: 3x = 12.',
          'Dividimos os dois lados por 3: x = 4. Conferindo: 4 + 4 + 4 + 2 = 14.',
          ok('D) 4 kg')
        ],
        erros: { 0: 'Quem marcou A somou 2 em vez de tirar: 14 + 2 = 16.', 1: 'Quem marcou B tirou os 2 kg, mas esqueceu de dividir pelas 3 caixas.', 2: 'Quem marcou C tirou 3 em vez de dividir por 3: 14 ' + M + ' 2 ' + M + ' 3 = 9.' }
      },
      {
        id: 'a-equacao-1grau-4', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Clara pensou em um número. Calculou o dobro dele e, do resultado, tirou 5. Obteve 17.</p><p>Chamando de x o número pensado, qual equação representa essa situação?</p>',
        alternativas: ['2x + 5 = 17', '2(x ' + M + ' 5) = 17', '2x ' + M + ' 5 = 17', 'x ' + M + ' 2 · 5 = 17'],
        correta: 2,
        resolucao: [
          '"O dobro de um número": 2x.',
          '"Do resultado, tirou 5": 2x ' + M + ' 5. Clara dobrou primeiro e só depois tirou 5, por isso não há parênteses.',
          '"Obteve 17": 2x ' + M + ' 5 = 17 (e o número é 11).',
          ok('C) 2x ' + M + ' 5 = 17')
        ],
        erros: { 0: 'Quem marcou A somou 5 em vez de tirar.', 1: 'Quem marcou B tirou 5 do número antes de dobrar. Clara dobrou primeiro.', 3: 'Quem marcou D dobrou o 5, e não o número.' }
      },
      {
        id: 'a-equacao-1grau-5', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Na quadrilha junina da escola há 36 dançarinos. O número de meninas é o dobro do número de meninos.</p><p>Quantos meninos dançam na quadrilha?</p>',
        alternativas: ['9', '12', '18', '24'],
        correta: 1,
        resolucao: [
          'Meninos: x. Meninas: 2x.',
          'Total: x + 2x = 36, ou seja, 3x = 36.',
          'x = 36 ÷ 3 = 12 meninos (e 24 meninas). Conferindo: 12 + 24 = 36.',
          ok('B) 12')
        ],
        erros: { 2: 'Quem marcou C dividiu 36 por 2, como se houvesse tantas meninas quanto meninos.', 3: 'Quem marcou D calculou o número de meninas.' }
      },
      {
        id: 'a-equacao-1grau-6', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Resolva a equação:</p><p><b>5x ' + M + ' 3 = 2x + 9</b></p>',
        alternativas: ['2', '4', '9', '12'],
        correta: 1,
        resolucao: [
          'Tiramos 2x dos dois lados: 3x ' + M + ' 3 = 9.',
          'Somamos 3 aos dois lados: 3x = 12.',
          'Dividimos por 3: x = 4. Conferindo: 5 · 4 ' + M + ' 3 = 17 e 2 · 4 + 9 = 17.',
          ok('B) 4')
        ],
        erros: { 0: 'Quem marcou A tirou 3 em vez de somar: 3x = 9 ' + M + ' 3 = 6.', 2: 'Quem marcou C tirou 3 do 12 em vez de dividir por 3.', 3: 'Quem marcou D chegou a 3x = 12, mas esqueceu de dividir por 3.' }
      },
      {
        id: 'a-equacao-1grau-7', tipo: 'pratica', nivel: 3,
        enunciado: '<p>A soma de três números naturais consecutivos é 72.</p><p>Qual é o <b>maior</b> desses números?</p>',
        alternativas: ['23', '24', '25', '26'],
        correta: 2,
        resolucao: [
          'Três números consecutivos: x, x + 1 e x + 2.',
          'x + (x + 1) + (x + 2) = 72, ou seja, 3x + 3 = 72.',
          '3x = 69, então x = 23. Os números são 23, 24 e 25 (23 + 24 + 25 = 72).',
          ok('C) 25')
        ],
        erros: { 0: 'Quem marcou A deu o menor número.', 1: 'Quem marcou B deu o número do meio (72 ÷ 3).', 3: 'Quem marcou D somou 2 ao número do meio.' }
      },
      {
        id: 'a-equacao-1grau-8', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Hoje, Lia tem o triplo da idade do irmão. Daqui a 5 anos, a soma das idades dos dois será 50 anos.</p><p>Quantos anos Lia tem hoje?</p>',
        alternativas: ['10 anos', '15 anos', '25 anos', '30 anos'],
        correta: 3,
        resolucao: [
          'Irmão hoje: x. Lia hoje: 3x.',
          'Daqui a 5 anos, <b>cada um</b> terá 5 anos a mais: (x + 5) + (3x + 5) = 50.',
          '4x + 10 = 50, então 4x = 40 e x = 10. Lia tem 3 · 10 = 30 anos.',
          'Conferindo: daqui a 5 anos, 15 + 35 = 50.',
          ok('D) 30 anos')
        ],
        erros: { 0: 'Quem marcou A deu a idade do irmão.', 1: 'Quem marcou B deu a idade do irmão daqui a 5 anos.', 2: 'Quem marcou C tirou 5 anos da idade de Lia.' }
      }
    ]
  });

  /* ===================================================================== */
  LISTAS.push({
    id: 'a-valor-numerico',
    titulo: 'Expressões algébricas e valor numérico',
    anos: [7, 8],
    eixo: 'Álgebra',
    descritores: ['9A4', '9A3'],
    lab: { pagina: 'algebra.html', aba: 'Expressões Algébricas' },
    objetivo: 'Calcular o valor numérico de expressões, inclusive com números negativos, e escrever a expressão que descreve uma sequência.',
    questoes: [
      {
        id: 'a-valor-numerico-1', tipo: 'exemplo', nivel: 1,
        enunciado: '<p>Calcule o valor numérico da expressão <b>3x + 2y</b> para <b>x = 4</b> e <b>y = ' + M + '1</b>.</p>',
        alternativas: ['10', '14', '32', '13'],
        correta: 0,
        resolucao: [
          'Valor numérico: trocamos cada letra pelo seu valor, usando parênteses: 3 · (4) + 2 · (' + M + '1).',
          '3x quer dizer "3 vezes x": 3 · 4 = 12.',
          '2y = 2 · (' + M + '1) = ' + M + '2 (mais vezes menos dá menos).',
          '12 + (' + M + '2) = 12 ' + M + ' 2 = 10.',
          ok('A) 10')
        ],
        erros: { 1: 'Quem marcou B esqueceu o sinal de y: 12 + 2 = 14.', 2: 'Quem marcou C leu 3x como o número 34: 34 ' + M + ' 2 = 32.', 3: 'Quem marcou D somou o y em vez de multiplicar: 3 · 4 + 2 + (' + M + '1) = 13.' }
      },
      {
        id: 'a-valor-numerico-2', tipo: 'exemplo', nivel: 2,
        enunciado: '<p>Calcule o valor de <b>x² ' + M + ' 3x</b> para <b>x = ' + M + '2</b>.</p><p><i>Atenção: (' + M + '2)² e ' + M + '2² são diferentes!</i></p>',
        alternativas: [M + '10', M + '2', '2', '10'],
        correta: 3,
        resolucao: [
          'Trocamos x por (' + M + '2), <b>com parênteses</b>: (' + M + '2)² ' + M + ' 3 · (' + M + '2).',
          '(' + M + '2)² = (' + M + '2) · (' + M + '2) = 4. Com os parênteses, o sinal também é elevado ao quadrado. Já ' + M + '2² = ' + M + '(2 · 2) = ' + M + '4.',
          M + '3 · (' + M + '2) = +6 (menos vezes menos dá mais).',
          '4 + 6 = 10.',
          ok('D) 10')
        ],
        erros: { 0: 'Quem marcou A errou os dois sinais: ' + M + '4 ' + M + ' 6 = ' + M + '10.', 1: 'Quem marcou B errou o sinal de ' + M + '3x: 4 ' + M + ' 6 = ' + M + '2.', 2: 'Quem marcou C calculou ' + M + '2² = ' + M + '4 em vez de (' + M + '2)² = 4: ' + M + '4 + 6 = 2.' }
      },
      {
        id: 'a-valor-numerico-3', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Numa cidade, o preço de uma corrida de mototáxi, em reais, é <b>5 + 2k</b>, em que k é o número de quilômetros.</p><p>Quanto custa uma corrida de 6 km?</p>',
        alternativas: ['R$ 13,00', 'R$ 17,00', 'R$ 30,00', 'R$ 42,00'],
        correta: 1,
        resolucao: [
          'Trocamos k por 6: 5 + 2 · 6.',
          'Primeiro a multiplicação: 2 · 6 = 12. Depois a soma: 5 + 12 = 17.',
          ok('B) R$ 17,00')
        ],
        erros: { 0: 'Quem marcou A somou tudo: 5 + 2 + 6 = 13.', 2: 'Quem marcou C multiplicou o 5 por 6.', 3: 'Quem marcou D somou antes de multiplicar: (5 + 2) · 6 = 42.' }
      },
      {
        id: 'a-valor-numerico-4', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Qual é o valor de <b>2a²</b> para <b>a = 3</b>?</p>',
        alternativas: ['11', '12', '18', '36'],
        correta: 2,
        resolucao: [
          'Em 2a², só o <b>a</b> está ao quadrado: 2a² = 2 · a · a.',
          '3² = 9 e 2 · 9 = 18.',
          ok('C) 18')
        ],
        erros: { 0: 'Quem marcou A somou 2 + 9.', 1: 'Quem marcou B multiplicou o 3 por 2 em vez de elevar ao quadrado: 2 · 3 · 2 = 12.', 3: 'Quem marcou D elevou o 2 também ao quadrado: (2 · 3)² = 36.' }
      },
      {
        id: 'a-valor-numerico-5', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Com palitos de fósforo, Ana montou esta sequência de figuras.</p>' + palitos([1, 2, 3]) + '<p>Qual expressão dá o número de palitos da figura de número <b>n</b>?</p>',
        alternativas: ['4n', '3n', '3n + 1', 'n + 3'],
        correta: 2,
        resolucao: [
          'Contando: figura 1 → 4 palitos; figura 2 → 7; figura 3 → 10.',
          'De uma figura para a outra, aumentam 3 palitos: cada quadrado novo aproveita um lado do anterior.',
          'Começamos com 1 palito (o lado esquerdo) e cada quadrado acrescenta 3. Figura n: 3n + 1.',
          'Conferindo: n = 3 dá 3 · 3 + 1 = 10.',
          ok('C) 3n + 1')
        ],
        erros: { 0: 'Quem marcou A contou 4 palitos por quadrado, mas os quadrados vizinhos dividem um palito.', 1: 'Quem marcou B esqueceu o palito do começo: 3n daria 3 na figura 1.', 3: 'Quem marcou D acertou só a figura 1.' }
      },
      {
        id: 'a-valor-numerico-6', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Observe a sequência: 5, 9, 13, 17, ...</p><p>Qual expressão dá o termo que está na posição <b>n</b> (n = 1, 2, 3, ...)?</p>',
        alternativas: ['n + 4', '4n + 1', '4n + 5', '5n'],
        correta: 1,
        resolucao: [
          'De um termo para o seguinte, somamos 4. Então a expressão tem 4n.',
          'Na posição 1, 4n = 4, mas o termo é 5: falta somar 1. Expressão: 4n + 1.',
          'Conferindo: na posição 4, 4 · 4 + 1 = 17.',
          ok('B) 4n + 1')
        ],
        erros: { 0: 'Quem marcou A acertou só o primeiro termo.', 2: 'Quem marcou C começou a sequência no 9.', 3: 'Quem marcou D acertou só o primeiro termo.' }
      },
      {
        id: 'a-valor-numerico-7', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Calcule o valor de <b>(a ' + M + ' b)²</b> para <b>a = 3</b> e <b>b = ' + M + '2</b>.</p>',
        alternativas: ['1', '5', '13', '25'],
        correta: 3,
        resolucao: [
          'Trocando as letras: (3 ' + M + ' (' + M + '2))².',
          'Primeiro os parênteses: 3 ' + M + ' (' + M + '2) = 3 + 2 = 5.',
          'Depois o quadrado: 5² = 25.',
          ok('D) 25')
        ],
        erros: { 0: 'Quem marcou A fez 3 ' + M + ' 2 = 1, esquecendo que b é negativo.', 1: 'Quem marcou B esqueceu de elevar ao quadrado.', 2: 'Quem marcou C fez a² + b² = 9 + 4. O quadrado de uma diferença não é a soma dos quadrados.' }
      },
      {
        id: 'a-valor-numerico-8', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Calcule o valor da expressão abaixo para <b>x = ' + M + '3</b>.</p><p>' + fr('x² ' + M + ' 1', 'x + 1') + '</p>',
        alternativas: [M + '4', '2', '4', '5'],
        correta: 0,
        resolucao: [
          'Numerador: (' + M + '3)² ' + M + ' 1 = 9 ' + M + ' 1 = 8.',
          'Denominador: ' + M + '3 + 1 = ' + M + '2.',
          '8 ÷ (' + M + '2) = ' + M + '4 (sinais diferentes: resultado negativo).',
          ok('A) ' + M + '4')
        ],
        erros: { 1: 'Quem marcou B esqueceu o sinal de x no denominador: 3 + 1 = 4 e 8 ÷ 4 = 2.', 2: 'Quem marcou C errou a regra de sinais: 8 ÷ (' + M + '2) é negativo.', 3: 'Quem marcou D calculou ' + M + '3² = ' + M + '9: (' + M + '9 ' + M + ' 1) ÷ (' + M + '2) = 5.' }
      }
    ]
  });

  /* ===================================================================== */
  LISTAS.push({
    id: 'a-plano-cartesiano',
    titulo: 'Plano cartesiano',
    anos: [7],
    eixo: 'Geometria',
    descritores: ['9G1'],
    lab: { pagina: 'algebra.html', aba: 'Função afim (1º grau)' },
    objetivo: 'Localizar pontos por pares ordenados, identificar quadrantes e descrever deslocamentos no plano cartesiano.',
    questoes: [
      {
        id: 'a-plano-cartesiano-1', tipo: 'exemplo', nivel: 1,
        enunciado: '<p>Observe os pontos na malha.</p>' + malha({ x0: 0, x1: 6, y0: 0, y1: 5, pontos: [[1, 4, 'A'], [4, 1, 'B'], [5, 3, 'C']] }) + '<p>Quais são as coordenadas do ponto <b>B</b>?</p>',
        alternativas: ['(4; 1)', '(1; 4)', '(5; 1)', '(4; 0)'],
        correta: 0,
        resolucao: [
          'Um par ordenado (x; y) é lido sempre na mesma ordem: primeiro o x (horizontal), depois o y (vertical).',
          'Partindo da origem (0; 0), andamos para a direita até ficar embaixo de B: 4 unidades. Então x = 4.',
          'Depois subimos até B: 1 unidade. Então y = 1.',
          'Atenção: (1; 4) é outro ponto, o ponto A. A ordem importa!',
          ok('A) (4; 1)')
        ],
        erros: { 1: 'Quem marcou B trocou a ordem: (1; 4) é o ponto A.', 2: 'Quem marcou C contou uma unidade a mais na horizontal.', 3: 'Quem marcou D achou que B está sobre o eixo x.' }
      },
      {
        id: 'a-plano-cartesiano-2', tipo: 'exemplo', nivel: 2,
        enunciado: '<p>Os eixos dividem o plano cartesiano em quatro quadrantes, numerados no sentido anti-horário a partir do quadrante de cima, à direita.</p>' + malha({ x0: -4, x1: 4, y0: -3, y1: 3, pontos: [[-3, 2, 'P']] }) + '<p>Em qual quadrante está o ponto P(' + M + '3; 2)?</p>',
        alternativas: ['1º quadrante', '2º quadrante', '3º quadrante', '4º quadrante'],
        correta: 1,
        resolucao: [
          '1º quadrante: em cima, à direita (x positivo e y positivo).',
          'Girando no sentido anti-horário: 2º quadrante em cima, à esquerda (x negativo, y positivo); 3º embaixo, à esquerda (x e y negativos); 4º embaixo, à direita (x positivo, y negativo).',
          'Em P(' + M + '3; 2), x = ' + M + '3 é negativo (esquerda) e y = 2 é positivo (em cima).',
          'Em cima e à esquerda: 2º quadrante.',
          ok('B) 2º quadrante')
        ],
        erros: { 0: 'Quem marcou A olhou só o y, que é positivo.', 2: 'Quem marcou C olhou só o x, que é negativo.', 3: 'Quem marcou D numerou os quadrantes no sentido horário.' }
      },
      {
        id: 'a-plano-cartesiano-3', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Qual dos pontos da malha tem coordenadas <b>(' + M + '2; ' + M + '3)</b>?</p>' + malha({ x0: -4, x1: 4, y0: -4, y1: 4, pontos: [[2, 3, 'P'], [-3, -2, 'Q'], [-2, -3, 'R'], [2, -3, 'S']] }),
        alternativas: ['P', 'Q', 'R', 'S'],
        correta: 2,
        resolucao: [
          'x = ' + M + '2: a partir da origem, andamos 2 unidades para a esquerda.',
          'y = ' + M + '3: depois, descemos 3 unidades.',
          'Chegamos ao ponto R.',
          ok('C) R')
        ],
        erros: { 0: 'Quem marcou A ignorou os sinais: P é (2; 3).', 1: 'Quem marcou B trocou a ordem de x e y: Q é (' + M + '3; ' + M + '2).', 3: 'Quem marcou D esqueceu o sinal do x: S é (2; ' + M + '3).' }
      },
      {
        id: 'a-plano-cartesiano-4', tipo: 'pratica', nivel: 1,
        enunciado: '<p>No mapa da escola, feito numa malha quadriculada, a cantina fica no ponto (1; 2). Saindo da cantina, Davi andou 3 unidades para a direita e 4 unidades para cima.</p><p>Em que ponto Davi chegou?</p>',
        alternativas: ['(3; 4)', '(5; 5)', '(4; 6)', '(' + M + '2; 6)'],
        correta: 2,
        resolucao: [
          'Para a direita, o x aumenta: 1 + 3 = 4.',
          'Para cima, o y aumenta: 2 + 4 = 6.',
          ok('C) (4; 6)')
        ],
        erros: { 0: 'Quem marcou A escreveu só o deslocamento, sem partir da cantina.', 1: 'Quem marcou B somou o 4 no x e o 3 no y.', 3: 'Quem marcou D andou para a esquerda: 1 ' + M + ' 3 = ' + M + '2.' }
      },
      {
        id: 'a-plano-cartesiano-5', tipo: 'pratica', nivel: 2,
        enunciado: '<p>O ponto A(3; ' + M + '2) foi deslocado <b>5 unidades para a esquerda</b> e <b>4 unidades para cima</b>.</p><p>Quais são as novas coordenadas?</p>',
        alternativas: ['(' + M + '2; 2)', '(8; 2)', '(' + M + '2; ' + M + '6)', '(' + M + '1; 3)'],
        correta: 0,
        resolucao: [
          'Para a esquerda, o x diminui: 3 ' + M + ' 5 = ' + M + '2.',
          'Para cima, o y aumenta: ' + M + '2 + 4 = 2.',
          ok('A) (' + M + '2; 2)')
        ],
        erros: { 1: 'Quem marcou B andou para a direita: 3 + 5 = 8.', 2: 'Quem marcou C andou para baixo: ' + M + '2 ' + M + ' 4 = ' + M + '6.', 3: 'Quem marcou D trocou os números: tirou 4 do x e somou 5 no y.' }
      },
      {
        id: 'a-plano-cartesiano-6', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Os pontos A, B e C são três vértices do retângulo ABCD, com lados sobre as linhas da malha.</p>' + malha({ x0: -3, x1: 4, y0: -3, y1: 2, pontos: [[-2, 1, 'A'], [3, 1, 'B'], [3, -2, 'C']] }) + '<p>Quais são as coordenadas do vértice D?</p>',
        alternativas: ['(2; ' + M + '2)', '(' + M + '2; ' + M + '2)', '(' + M + '2; 2)', '(' + M + '3; ' + M + '2)'],
        correta: 1,
        resolucao: [
          'No retângulo ABCD, o vértice D fica embaixo de A e na mesma altura de C.',
          'Mesmo x de A: x = ' + M + '2. Mesmo y de C: y = ' + M + '2.',
          ok('B) (' + M + '2; ' + M + '2)')
        ],
        erros: { 0: 'Quem marcou A esqueceu o sinal do x.', 2: 'Quem marcou C errou o sinal do y.', 3: 'Quem marcou D contou uma unidade a mais para a esquerda.' }
      },
      {
        id: 'a-plano-cartesiano-7', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Imagine que o eixo x é um espelho. Qual é o ponto simétrico de P(4; ' + M + '3) em relação ao eixo x?</p>',
        alternativas: ['(' + M + '4; ' + M + '3)', '(' + M + '4; 3)', '(' + M + '3; 4)', '(4; 3)'],
        correta: 3,
        resolucao: [
          'Na reflexão no eixo x, o ponto passa para o outro lado do eixo horizontal, à mesma distância dele.',
          'O x não muda (continua 4) e o y troca de sinal (' + M + '3 vira 3).',
          ok('D) (4; 3)')
        ],
        erros: { 0: 'Quem marcou A achou o simétrico em relação ao eixo y.', 1: 'Quem marcou B trocou os dois sinais: esse é o simétrico em relação à origem.', 2: 'Quem marcou C trocou a ordem dos números.' }
      },
      {
        id: 'a-plano-cartesiano-8', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Cada quadradinho da malha tem 1 cm de lado. Qual é a área do triângulo ABC?</p>' + malha({ x0: -4, x1: 3, y0: -2, y1: 4, poligono: [[-3, -1], [2, -1], [2, 3]], pontos: [[-3, -1, 'A', [-20, 22]], [2, -1, 'B', [9, 22]], [2, 3, 'C']] }),
        alternativas: ['20 cm²', '15 cm²', '10 cm²', '9 cm²'],
        correta: 2,
        resolucao: [
          'A base AB está na horizontal: de x = ' + M + '3 até x = 2 são 5 cm.',
          'A altura BC está na vertical: de y = ' + M + '1 até y = 3 são 4 cm.',
          'O triângulo tem um ângulo reto em B. Área = base × altura ÷ 2 = 5 × 4 ÷ 2 = 10 cm².',
          ok('C) 10 cm²')
        ],
        erros: { 0: 'Quem marcou A esqueceu de dividir por 2.', 1: 'Quem marcou B contou os pontos da malha em vez dos espaços: 6 × 5 ÷ 2 = 15.', 3: 'Quem marcou D somou base e altura.' }
      }
    ]
  });

  /* ===================================================================== */
  LISTAS.push({
    id: 'a-funcao-afim',
    titulo: 'Função afim e retas',
    anos: [8, 9],
    eixo: 'Álgebra',
    descritores: ['9G1', '9A2'],
    lab: { pagina: 'algebra.html', aba: 'Função afim (1º grau)' },
    objetivo: 'Ler os coeficientes a e b no gráfico e na tabela, calcular valores de f(x) e resolver problemas de tarifa com função afim.',
    questoes: [
      {
        id: 'a-funcao-afim-1', tipo: 'exemplo', nivel: 2,
        enunciado: '<p>O gráfico mostra a reta de uma função afim f(x) = ax + b. Os pontos marcados estão sobre a reta.</p>' + malha({ x0: -1, x1: 4, y0: -1, y1: 7, retas: [[2, 1]], pontos: [[0, 1], [2, 5]] }) + '<p>Qual é a lei dessa função?</p>',
        alternativas: ['f(x) = x + 2', 'f(x) = 2x + 1', 'f(x) = 2x ' + M + ' 1', 'f(x) = ' + fr('1', '2') + 'x + 1'],
        correta: 1,
        resolucao: [
          '<b>b</b> é o valor de y onde a reta corta o eixo y. A reta passa por (0; 1), então b = 1.',
          '<b>a</b> é a taxa de variação: quanto o y muda quando o x aumenta 1.',
          'De (0; 1) até (2; 5), o x aumentou 2 e o y aumentou 4. a = 4 ÷ 2 = 2.',
          'Lei: f(x) = 2x + 1. Conferindo: f(2) = 2 · 2 + 1 = 5.',
          ok('B) f(x) = 2x + 1')
        ],
        erros: { 0: 'Quem marcou A trocou o a com o b.', 2: 'Quem marcou C errou o sinal de b: a reta corta o eixo y acima da origem.', 3: 'Quem marcou D dividiu ao contrário: variação de x ÷ variação de y.' }
      },
      {
        id: 'a-funcao-afim-2', tipo: 'exemplo', nivel: 1,
        enunciado: '<p>Um mototáxi cobra R$ 4,00 fixos (a bandeirada) mais R$ 1,50 por quilômetro rodado.</p><p>Qual lei dá o preço P, em reais, de uma corrida de x km?</p>',
        alternativas: ['P = 1,5x + 4', 'P = 4x + 1,5', 'P = 5,5x', 'P = 1,5x ' + M + ' 4'],
        correta: 0,
        resolucao: [
          'A parte que depende dos quilômetros: R$ 1,50 por km dá 1,5x. Esse é o <b>a</b>, a taxa de variação.',
          'A parte fixa, paga em qualquer corrida: 4. Esse é o <b>b</b>.',
          'Lei: P = 1,5x + 4.',
          'Exemplo: 8 km custam 1,5 · 8 + 4 = 12 + 4 = R$ 16,00.',
          ok('A) P = 1,5x + 4')
        ],
        erros: { 1: 'Quem marcou B trocou o valor fixo com o valor por km.', 2: 'Quem marcou C cobrou a bandeirada a cada quilômetro.', 3: 'Quem marcou D subtraiu a bandeirada, mas ela é somada.' }
      },
      {
        id: 'a-funcao-afim-3', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Dada a função f(x) = 3x ' + M + ' 5, calcule <b>f(4)</b>.</p>',
        alternativas: ['29', '17', '7', M + '7'],
        correta: 2,
        resolucao: [
          'f(4): trocamos x por 4. f(4) = 3 · 4 ' + M + ' 5.',
          '12 ' + M + ' 5 = 7.',
          ok('C) 7')
        ],
        erros: { 0: 'Quem marcou A leu 3x como 34: 34 ' + M + ' 5 = 29.', 1: 'Quem marcou B somou o 5: 12 + 5 = 17.', 3: 'Quem marcou D fez 5 ' + M + ' 12.' }
      },
      {
        id: 'a-funcao-afim-4', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Qual destas funções afins é <b>decrescente</b>?</p>',
        alternativas: ['f(x) = 2x ' + M + ' 3', 'f(x) = x + 5', 'f(x) = 0,5x ' + M + ' 4', 'f(x) = ' + M + '3x + 2'],
        correta: 3,
        resolucao: [
          'Quem decide se a reta sobe ou desce é o <b>a</b>, o número que multiplica o x.',
          'Se a > 0, a função é crescente. Se a < 0, é decrescente. O <b>b</b> não decide isso.',
          'Só em f(x) = ' + M + '3x + 2 temos a = ' + M + '3, negativo.',
          ok('D) f(x) = ' + M + '3x + 2')
        ],
        erros: { 0: 'Quem marcou A olhou o sinal de b; o a = 2 é positivo.', 1: 'Quem marcou B se enganou: o a = 1 é positivo.', 2: 'Quem marcou C olhou o sinal de b; o a = 0,5 é positivo.' }
      },
      {
        id: 'a-funcao-afim-5', tipo: 'pratica', nivel: 2,
        enunciado: '<p>A tabela mostra valores de uma função afim.</p>' + tabela([['x', 0, 1, 2, 3], ['y', 3, 7, 11, 15]]) + '<p>Qual é a lei da função?</p>',
        alternativas: ['y = 3x + 4', 'y = 4x + 3', 'y = 7x', 'y = x + 4'],
        correta: 1,
        resolucao: [
          'Quando x = 0, y = 3. Então b = 3.',
          'Cada vez que o x aumenta 1, o y aumenta 4. Então a = 4.',
          'y = 4x + 3. Conferindo: x = 3 dá 12 + 3 = 15.',
          ok('B) y = 4x + 3')
        ],
        erros: { 0: 'Quem marcou A trocou o a com o b.', 2: 'Quem marcou C usou só o ponto (1; 7).', 3: 'Quem marcou D não conferiu: com x = 0, daria y = 4.' }
      },
      {
        id: 'a-funcao-afim-6', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Observe o gráfico da função afim. Os pontos marcados estão sobre a reta.</p>' + malha({ x0: -1, x1: 4, y0: -2, y1: 6, retas: [[-2, 4]], pontos: [[0, 4], [2, 0]] }) + '<p>Qual é a lei dessa função?</p>',
        alternativas: ['f(x) = ' + M + '2x + 4', 'f(x) = 2x + 4', 'f(x) = 4x ' + M + ' 2', 'f(x) = ' + M + fr('1', '2') + 'x + 4'],
        correta: 0,
        resolucao: [
          'A reta corta o eixo y em (0; 4): b = 4.',
          'De (0; 4) até (2; 0), o x aumentou 2 e o y <b>diminuiu</b> 4.',
          'a = ' + M + '4 ÷ 2 = ' + M + '2. A reta desce, por isso o a é negativo.',
          ok('A) f(x) = ' + M + '2x + 4')
        ],
        erros: { 1: 'Quem marcou B esqueceu que a reta desce: o a é negativo.', 2: 'Quem marcou C trocou os números de lugar.', 3: 'Quem marcou D dividiu ao contrário: 2 ÷ (' + M + '4).' }
      },
      {
        id: 'a-funcao-afim-7', tipo: 'pratica', nivel: 3,
        enunciado: '<p>O gráfico de f(x) = 3x ' + M + ' 12 corta o eixo x em um ponto.</p><p>Qual é o valor de x nesse ponto?</p>',
        alternativas: ['x = ' + M + '12', 'x = ' + M + '4', 'x = 4', 'x = 12'],
        correta: 2,
        resolucao: [
          'Sobre o eixo x, o valor de y é zero. Então f(x) = 0.',
          '3x ' + M + ' 12 = 0, então 3x = 12 e x = 4.',
          ok('C) x = 4')
        ],
        erros: { 0: 'Quem marcou A usou o b: ' + M + '12 é onde a reta corta o eixo <b>y</b>.', 1: 'Quem marcou B errou o sinal ao passar o 12.', 3: 'Quem marcou D esqueceu de dividir por 3.' }
      },
      {
        id: 'a-funcao-afim-8', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Táxi A: R$ 5,00 fixos + R$ 2,00 por km.<br>Táxi B: R$ 11,00 fixos + R$ 1,50 por km.</p><p>Para qual distância os dois táxis cobram o mesmo preço?</p>',
        alternativas: ['3 km', '4 km', '6 km', '12 km'],
        correta: 3,
        resolucao: [
          'Preços: A = 2x + 5 e B = 1,5x + 11, com x em km.',
          'Mesmo preço: 2x + 5 = 1,5x + 11.',
          '0,5x = 6, então x = 6 ÷ 0,5 = 12 km.',
          'Conferindo: A = 24 + 5 = 29 e B = 18 + 11 = 29. No gráfico, é onde as duas retas se cruzam.',
          ok('D) 12 km')
        ],
        erros: { 0: 'Quem marcou A dividiu 6 por 2, o preço por km do táxi A.', 1: 'Quem marcou B dividiu 6 por 1,5, o preço por km do táxi B.', 2: 'Quem marcou C esqueceu de dividir por 0,5.' }
      }
    ]
  });

  /* ===================================================================== */
  LISTAS.push({
    id: 'a-sistemas',
    titulo: 'Sistemas de equações do 1º grau',
    anos: [8],
    eixo: 'Álgebra',
    descritores: ['9A6', '9A7'],
    lab: { pagina: 'algebra.html', aba: 'Função afim (1º grau)' },
    objetivo: 'Montar o sistema de um problema, resolvê-lo por substituição ou adição e interpretar a solução como o ponto de encontro de duas retas.',
    questoes: [
      {
        id: 'a-sistemas-1', tipo: 'exemplo', nivel: 1,
        enunciado: '<p>Na feira, 2 kg de feijão e 1 kg de arroz custam R$ 19,00. Já 1 kg de feijão e 1 kg de arroz custam R$ 12,00.</p><p>Sendo <b>f</b> o preço do quilo de feijão e <b>a</b> o do arroz, qual sistema representa a situação?</p>',
        alternativas: ['f + 2a = 19<br>f + a = 12', '2f + a = 12<br>f + a = 19', '2f + 2a = 19<br>f + a = 12', '2f + a = 19<br>f + a = 12'],
        correta: 3,
        resolucao: [
          'Primeira compra: 2 kg de feijão (2f) mais 1 kg de arroz (a) custam 19: <b>2f + a = 19</b>.',
          'Segunda compra: 1 kg de cada: <b>f + a = 12</b>.',
          'As duas equações valem ao mesmo tempo: isso é um <b>sistema</b>.',
          'Resolvendo: da primeira, tiramos a segunda: (2f + a) ' + M + ' (f + a) = 19 ' + M + ' 12, então f = 7. Daí, a = 12 ' + M + ' 7 = 5.',
          'O feijão custa R$ 7,00 o quilo e o arroz, R$ 5,00.',
          ok('D) 2f + a = 19 e f + a = 12')
        ],
        erros: { 0: 'Quem marcou A trocou as quantidades de feijão e de arroz.', 1: 'Quem marcou B trocou os preços das duas compras.', 2: 'Quem marcou C contou 2 kg de arroz na primeira compra.' }
      },
      {
        id: 'a-sistemas-2', tipo: 'exemplo', nivel: 2,
        enunciado: '<p>Resolva o sistema pelo método da adição:</p><p><b>x + y = 10</b><br><b>x ' + M + ' y = 4</b></p><p>Qual é a solução (x; y)?</p>',
        alternativas: ['(6; 4)', '(3; 7)', '(7; 3)', '(8; 2)'],
        correta: 2,
        resolucao: [
          'Somando as duas equações, o y desaparece: (x + y) + (x ' + M + ' y) = 10 + 4, então 2x = 14.',
          'x = 14 ÷ 2 = 7.',
          'Voltando à primeira equação: 7 + y = 10, então y = 3.',
          'Conferindo na segunda: 7 ' + M + ' 3 = 4.',
          ok('C) (7; 3)')
        ],
        erros: { 0: 'Quem marcou A achou um par com soma 10, mas a diferença é 2.', 1: 'Quem marcou B trocou a ordem: em (3; 7), x ' + M + ' y = ' + M + '4.', 3: 'Quem marcou D achou um par com soma 10, mas a diferença é 6.' }
      },
      {
        id: 'a-sistemas-3', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Qual par ordenado (x; y) é solução do sistema abaixo?</p><p><b>x + 2y = 8</b><br><b>3x ' + M + ' y = 3</b></p>',
        alternativas: ['(4; 2)', '(3; 2)', '(2; 3)', '(1; 0)'],
        correta: 2,
        resolucao: [
          'A solução precisa servir nas <b>duas</b> equações.',
          'Testando (2; 3): 2 + 2 · 3 = 8 e 3 · 2 ' + M + ' 3 = 3. Serve nas duas!',
          'Os outros pares falham em pelo menos uma das equações.',
          ok('C) (2; 3)')
        ],
        erros: { 0: 'Quem marcou A achou um par que serve só na primeira: 3 · 4 ' + M + ' 2 = 10.', 1: 'Quem marcou B achou um par que não serve em nenhuma das duas.', 3: 'Quem marcou D achou um par que serve só na segunda: 1 + 2 · 0 = 1.' }
      },
      {
        id: 'a-sistemas-4', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Lucas tem o dobro de figurinhas de Rui. Juntos, eles têm 18 figurinhas.</p><p>Quantas figurinhas tem Lucas?</p>',
        alternativas: ['36', '12', '9', '6'],
        correta: 1,
        resolucao: [
          'Sistema: L = 2R e L + R = 18.',
          'Substituímos L por 2R na segunda equação: 2R + R = 18, então 3R = 18 e R = 6.',
          'L = 2 · 6 = 12.',
          ok('B) 12')
        ],
        erros: { 0: 'Quem marcou A dobrou o total.', 2: 'Quem marcou C dividiu o total ao meio, como se os dois tivessem a mesma quantidade.', 3: 'Quem marcou D deu a quantidade de Rui.' }
      },
      {
        id: 'a-sistemas-5', tipo: 'pratica', nivel: 2,
        enunciado: '<p>No terreiro de Dona Socorro há galinhas e cabras. Ao todo, são 20 cabeças e 56 patas.</p><p>Quantas galinhas há no terreiro?</p>',
        alternativas: ['8', '10', '12', '14'],
        correta: 2,
        resolucao: [
          'Sistema: g + c = 20 (cabeças) e 2g + 4c = 56 (patas).',
          'Da primeira, g = 20 ' + M + ' c. Substituindo: 2(20 ' + M + ' c) + 4c = 56, então 40 + 2c = 56 e c = 8.',
          'g = 20 ' + M + ' 8 = 12 galinhas.',
          'Conferindo: 12 · 2 + 8 · 4 = 24 + 32 = 56 patas.',
          ok('C) 12')
        ],
        erros: { 0: 'Quem marcou A deu o número de cabras.', 1: 'Quem marcou B dividiu as cabeças ao meio.', 3: 'Quem marcou D dividiu 56 por 4, como se todos os bichos tivessem 4 patas.' }
      },
      {
        id: 'a-sistemas-6', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Resolva o sistema:</p><p><b>3x + 2y = 16</b><br><b>5x ' + M + ' 2y = 0</b></p><p>Qual é a solução (x; y)?</p>',
        alternativas: ['(2; 5)', '(5; 2)', '(2; ' + M + '5)', '(4; 2)'],
        correta: 0,
        resolucao: [
          'Somando as equações, o y desaparece: 8x = 16, então x = 2.',
          'Na primeira: 3 · 2 + 2y = 16, então 2y = 10 e y = 5.',
          'Conferindo na segunda: 5 · 2 ' + M + ' 2 · 5 = 0.',
          ok('A) (2; 5)')
        ],
        erros: { 1: 'Quem marcou B trocou a ordem de x e y.', 2: 'Quem marcou C errou o sinal de y.', 3: 'Quem marcou D achou um par que serve só na primeira equação.' }
      },
      {
        id: 'a-sistemas-7', tipo: 'pratica', nivel: 3,
        enunciado: '<p>O gráfico mostra as retas <b>y = x + 1</b> (contínua) e <b>y = ' + M + 'x + 5</b> (tracejada).</p>' + malha({ x0: -1, x1: 6, y0: -1, y1: 6, retas: [[1, 1], [-1, 5, true]], pontos: [[2, 3]] }) + '<p>Qual é a solução do sistema formado por essas duas equações?</p>',
        alternativas: ['(3; 2)', '(2; 3)', '(0; 1)', '(0; 5)'],
        correta: 1,
        resolucao: [
          'Cada ponto de uma reta é solução da sua equação. O ponto comum às duas retas serve nas duas equações.',
          'As retas se cruzam no ponto em que x = 2 e y = 3.',
          'Conferindo: 2 + 1 = 3 e ' + M + '2 + 5 = 3.',
          ok('B) (2; 3)')
        ],
        erros: { 0: 'Quem marcou A trocou a ordem do par.', 2: 'Quem marcou C escolheu um ponto que está só na reta y = x + 1.', 3: 'Quem marcou D escolheu um ponto que está só na reta y = ' + M + 'x + 5.' }
      },
      {
        id: 'a-sistemas-8', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Para a quadrilha junina, a escola vendeu 50 ingressos: inteiras a R$ 10,00 e meias a R$ 5,00. Arrecadou R$ 380,00.</p><p>Quantas <b>meias</b> foram vendidas?</p>',
        alternativas: ['38', '26', '25', '24'],
        correta: 3,
        resolucao: [
          'Sistema: i + m = 50 e 10i + 5m = 380.',
          'Da primeira, i = 50 ' + M + ' m. Substituindo: 10(50 ' + M + ' m) + 5m = 380, então 500 ' + M + ' 5m = 380.',
          '5m = 120, então m = 24 meias (e 26 inteiras).',
          'Conferindo: 26 · 10 + 24 · 5 = 260 + 120 = 380.',
          ok('D) 24')
        ],
        erros: { 0: 'Quem marcou A dividiu 380 por 10, como se todos fossem inteiras.', 1: 'Quem marcou B deu o número de inteiras.', 2: 'Quem marcou C dividiu os 50 ingressos ao meio.' }
      }
    ]
  });

  /* ===================================================================== */
  LISTAS.push({
    id: 'a-produtos-notaveis',
    titulo: 'Produtos notáveis e fatoração',
    anos: [8, 9],
    eixo: 'Álgebra',
    descritores: ['9A10'],
    lab: { pagina: 'algebra.html', aba: 'Expressões Algébricas' },
    objetivo: 'Desenvolver produtos notáveis, fatorar expressões e usar a fatoração para simplificar, evitando o erro (a + b)² = a² + b².',
    questoes: [
      {
        id: 'a-produtos-notaveis-1', tipo: 'exemplo', nivel: 1,
        enunciado: '<p>O quadrado grande tem lado <b>a + b</b> e foi dividido em quatro partes.</p>' + quadradoSoma() + '<p>Qual expressão representa a área do quadrado grande?</p>',
        alternativas: ['a² + b²', 'a² + ab + b²', 'a² + 2ab + b²', '2a + 2b'],
        correta: 2,
        resolucao: [
          'A área do quadrado grande é lado × lado: (a + b)².',
          'Somando as partes: um quadrado a × a = a², um quadrado b × b = b² e <b>dois</b> retângulos a × b = ab.',
          'Total: a² + ab + ab + b² = a² + 2ab + b².',
          'Por isso (a + b)² = a² + 2ab + b², e <b>não</b> a² + b²: faltariam os dois retângulos.',
          ok('C) a² + 2ab + b²')
        ],
        erros: { 0: 'Quem marcou A esqueceu os dois retângulos ab. É o erro mais comum!', 1: 'Quem marcou B contou só um retângulo ab.', 3: 'Quem marcou D somou lados em vez de calcular área.' }
      },
      {
        id: 'a-produtos-notaveis-2', tipo: 'exemplo', nivel: 2,
        enunciado: '<p>Desenvolva o produto notável <b>(x ' + M + ' 5)²</b>.</p>',
        alternativas: ['x² ' + M + ' 25', 'x² ' + M + ' 10x + 25', 'x² ' + M + ' 10x ' + M + ' 25', 'x² + 25'],
        correta: 1,
        resolucao: [
          '(x ' + M + ' 5)² = (x ' + M + ' 5) · (x ' + M + ' 5).',
          'Regra: o quadrado do primeiro, menos duas vezes o primeiro vezes o segundo, mais o quadrado do segundo.',
          'x² ' + M + ' 2 · x · 5 + 5² = x² ' + M + ' 10x + 25.',
          'Confira com x = 7: (7 ' + M + ' 5)² = 4 e 49 ' + M + ' 70 + 25 = 4.',
          ok('B) x² ' + M + ' 10x + 25')
        ],
        erros: { 0: 'Quem marcou A esqueceu o termo do meio e errou o sinal do último.', 2: 'Quem marcou C errou o sinal do último termo: (' + M + '5)² = +25.', 3: 'Quem marcou D esqueceu o termo do meio, ' + M + '10x.' }
      },
      {
        id: 'a-produtos-notaveis-3', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Qual é o resultado de <b>(x + 4)(x ' + M + ' 4)</b>?</p>',
        alternativas: ['x² ' + M + ' 8', 'x² + 16', 'x² ' + M + ' 16', 'x² ' + M + ' 8x + 16'],
        correta: 2,
        resolucao: [
          'Produto da soma pela diferença: (a + b)(a ' + M + ' b) = a² ' + M + ' b².',
          'x² ' + M + ' 4² = x² ' + M + ' 16. Os termos +4x e ' + M + '4x se cancelam.',
          ok('C) x² ' + M + ' 16')
        ],
        erros: { 0: 'Quem marcou A multiplicou 4 por 2 em vez de elevar ao quadrado.', 1: 'Quem marcou B errou o sinal: 4 · (' + M + '4) = ' + M + '16.', 3: 'Quem marcou D usou a regra de (x ' + M + ' 4)².' }
      },
      {
        id: 'a-produtos-notaveis-4', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Fatorando <b>6x² + 9x</b> pelo fator comum em evidência, obtemos:</p>',
        alternativas: ['3x(2x + 3)', '3(2x² + 3)', '3x(2x + 9)', '6x(x + 9)'],
        correta: 0,
        resolucao: [
          'Os dois termos têm o fator 3 (o MDC de 6 e 9) e o fator x.',
          'Fator comum: 3x. Dividindo cada termo: 6x² ÷ 3x = 2x e 9x ÷ 3x = 3.',
          '6x² + 9x = 3x(2x + 3). Confira com a distributiva: 3x · 2x + 3x · 3 = 6x² + 9x.',
          ok('A) 3x(2x + 3)')
        ],
        erros: { 1: 'Quem marcou B esqueceu de tirar o x do segundo termo: 3(2x² + 3) = 6x² + 9.', 2: 'Quem marcou C não dividiu o 9 por 3.', 3: 'Quem marcou D usou o 6, mas 6 não divide 9.' }
      },
      {
        id: 'a-produtos-notaveis-5', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Qual destes é um <b>trinômio quadrado perfeito</b>?</p>',
        alternativas: ['x² + 3x + 9', 'x² + 9x + 9', 'x² + 6x + 6', 'x² + 6x + 9'],
        correta: 3,
        resolucao: [
          'Um trinômio quadrado perfeito tem a forma a² + 2ab + b², que é igual a (a + b)².',
          'Em x² + 6x + 9: x² é o quadrado de x, 9 é o quadrado de 3, e o termo do meio é 2 · x · 3 = 6x. Então x² + 6x + 9 = (x + 3)².',
          'Nos outros, o termo do meio não é o dobro do produto, ou o último termo não é o quadrado certo.',
          ok('D) x² + 6x + 9')
        ],
        erros: { 0: 'Quem marcou A esqueceu o "duas vezes": o termo do meio deveria ser 2 · x · 3 = 6x.', 1: 'Quem marcou B se enganou: com 9 no final, o termo do meio deveria ser 6x.', 2: 'Quem marcou C se enganou: 6 não é o quadrado de 3.' }
      },
      {
        id: 'a-produtos-notaveis-6', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Usando (a + b)² = a² + 2ab + b², calcule de cabeça <b>101²</b>.</p><p><i>Dica: 101 = 100 + 1.</i></p>',
        alternativas: ['10.201', '10.200', '10.101', '10.001'],
        correta: 0,
        resolucao: [
          '101² = (100 + 1)² = 100² + 2 · 100 · 1 + 1².',
          '10.000 + 200 + 1 = 10.201.',
          ok('A) 10.201')
        ],
        erros: { 1: 'Quem marcou B esqueceu o 1² no final.', 2: 'Quem marcou C usou ab em vez de 2ab.', 3: 'Quem marcou D fez 100² + 1²: é o erro (a + b)² = a² + b².' }
      },
      {
        id: 'a-produtos-notaveis-7', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Simplifique a expressão abaixo (com x ≠ 3).</p><p>' + fr('x² ' + M + ' 9', 'x ' + M + ' 3') + '</p>',
        alternativas: ['x ' + M + ' 3', 'x + 3', 'x² ' + M + ' 3', 'x + 9'],
        correta: 1,
        resolucao: [
          'Fatoramos o numerador, que é uma diferença de quadrados: x² ' + M + ' 9 = (x + 3)(x ' + M + ' 3).',
          'Dividimos o numerador e o denominador por (x ' + M + ' 3), que não é zero. Sobra x + 3.',
          'Confira com x = 5: (25 ' + M + ' 9) ÷ (5 ' + M + ' 3) = 16 ÷ 2 = 8 e 5 + 3 = 8.',
          ok('B) x + 3')
        ],
        erros: { 0: 'Quem marcou A cancelou o fator errado: dividindo por (x ' + M + ' 3), sobra o outro fator, x + 3.', 2: 'Quem marcou C "cortou" o 9 com o 3. Só se cancelam fatores, nunca parcelas.' }
      },
      {
        id: 'a-produtos-notaveis-8', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Um terreno quadrado tem lado de <b>x</b> metros. Cada lado foi aumentado em 3 m, e o terreno continuou quadrado.</p><p>Quantos metros quadrados a área aumentou?</p>',
        alternativas: ['9', '3x + 9', '6x + 9', 'x² + 9'],
        correta: 2,
        resolucao: [
          'Área nova: (x + 3)² = x² + 6x + 9.',
          'Área antiga: x².',
          'Aumento: (x² + 6x + 9) ' + M + ' x² = 6x + 9.',
          'No desenho do terreno: são duas faixas de 3 por x e um quadradinho de 3 por 3.',
          ok('C) 6x + 9')
        ],
        erros: { 0: 'Quem marcou A usou (x + 3)² = x² + 9 e esqueceu as duas faixas de 3x.', 1: 'Quem marcou B contou só uma faixa de 3 por x.', 3: 'Quem marcou D deu a área nova, e ainda com o erro (a + b)² = a² + b².' }
      }
    ]
  });

  /* ===================================================================== */
  LISTAS.push({
    id: 'a-equacao-2grau',
    titulo: 'Equações do 2º grau',
    anos: [9],
    eixo: 'Álgebra',
    descritores: ['9A8', '9A9'],
    lab: { pagina: 'algebra.html', aba: 'Função quadrática (2º grau)' },
    objetivo: 'Escrever a equação do 2º grau de um problema e resolvê-la: incompletas, fórmula de Bhaskara (Δ > 0, Δ = 0 e Δ < 0) e soma e produto.',
    questoes: [
      {
        id: 'a-equacao-2grau-1', tipo: 'exemplo', nivel: 2,
        enunciado: '<p>Um terreno retangular tem 40 m² de área. O comprimento tem 3 m a mais que a largura <b>x</b>.</p>' + terreno() + '<p>Qual equação permite calcular x?</p>',
        alternativas: ['x² + 3x = 40', '2x + 3 = 40', 'x² + 3 = 40', '4x + 6 = 40'],
        correta: 0,
        resolucao: [
          'Área do retângulo = comprimento × largura.',
          '(x + 3) · x = 40, ou seja, x² + 3x = 40. Passando o 40: x² + 3x ' + M + ' 40 = 0, uma equação do 2º grau.',
          'Resolvendo: Δ = 3² ' + M + ' 4 · 1 · (' + M + '40) = 9 + 160 = 169. x = (' + M + '3 ± 13) ÷ 2, então x = 5 ou x = ' + M + '8.',
          'Uma medida não pode ser negativa: a largura é 5 m e o comprimento, 8 m (5 · 8 = 40).',
          ok('A) x² + 3x = 40')
        ],
        erros: { 1: 'Quem marcou B somou a largura e o comprimento em vez de multiplicar.', 2: 'Quem marcou C multiplicou o x só pelo x e esqueceu o 3.', 3: 'Quem marcou D usou o perímetro, e não a área.' }
      },
      {
        id: 'a-equacao-2grau-2', tipo: 'exemplo', nivel: 2,
        enunciado: '<p>Resolva a equação usando a fórmula de Bhaskara:</p><p><b>x² ' + M + ' 5x + 6 = 0</b></p>',
        alternativas: [M + '2 e ' + M + '3', '1 e 6', '2 e 3', M + '1 e 6'],
        correta: 2,
        resolucao: [
          'Coeficientes: a = 1, b = ' + M + '5 e c = 6.',
          'Δ = b² ' + M + ' 4ac = (' + M + '5)² ' + M + ' 4 · 1 · 6 = 25 ' + M + ' 24 = 1. Como Δ > 0, há duas raízes reais diferentes.',
          'x = ' + fr(M + 'b ± <span class="raiz">Δ</span>', '2a') + ' = ' + fr('5 ± 1', '2') + '.',
          'x<sub>1</sub> = 6 ÷ 2 = 3 e x<sub>2</sub> = 4 ÷ 2 = 2.',
          'Confira: 3² ' + M + ' 5 · 3 + 6 = 9 ' + M + ' 15 + 6 = 0 e 2² ' + M + ' 5 · 2 + 6 = 4 ' + M + ' 10 + 6 = 0.',
          ok('C) 2 e 3')
        ],
        erros: { 0: 'Quem marcou A esqueceu que ' + M + 'b = ' + M + '(' + M + '5) = +5.', 1: 'Quem marcou B achou números com produto 6, mas a soma 1 + 6 = 7 não é 5.', 3: 'Quem marcou D achou as raízes de x² ' + M + ' 5x ' + M + ' 6 = 0.' }
      },
      {
        id: 'a-equacao-2grau-3', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Quais são as raízes da equação <b>x² ' + M + ' 49 = 0</b>?</p>',
        alternativas: [M + '7 e 7', '7', '49', '24,5'],
        correta: 0,
        resolucao: [
          'x² ' + M + ' 49 = 0, então x² = 49.',
          'Que números ao quadrado dão 49? 7 · 7 = 49 e (' + M + '7) · (' + M + '7) = 49. Então x = 7 ou x = ' + M + '7.',
          ok('A) ' + M + '7 e 7')
        ],
        erros: { 1: 'Quem marcou B esqueceu a raiz negativa.', 2: 'Quem marcou C não tirou a raiz quadrada.', 3: 'Quem marcou D dividiu 49 por 2, como se x² fosse 2x.' }
      },
      {
        id: 'a-equacao-2grau-4', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Quais são as raízes da equação <b>x² ' + M + ' 6x = 0</b>?</p>',
        alternativas: ['0 e ' + M + '6', '6', M + '6 e 6', '0 e 6'],
        correta: 3,
        resolucao: [
          'Colocamos o x em evidência: x(x ' + M + ' 6) = 0.',
          'Um produto é zero quando um dos fatores é zero: x = 0 ou x ' + M + ' 6 = 0, isto é, x = 6.',
          ok('D) 0 e 6')
        ],
        erros: { 0: 'Quem marcou A errou o sinal: x ' + M + ' 6 = 0 dá x = 6.', 1: 'Quem marcou B dividiu tudo por x e perdeu a raiz x = 0.', 2: 'Quem marcou C resolveu como se fosse x² = 36.' }
      },
      {
        id: 'a-equacao-2grau-5', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Resolva a equação <b>x² + 8x + 16 = 0</b>.</p>',
        alternativas: ['x = ' + M + '4 e x = 4', 'x = ' + M + '4 (duas raízes iguais)', 'x = 4 (duas raízes iguais)', 'Não tem raiz real'],
        correta: 1,
        resolucao: [
          'Δ = 8² ' + M + ' 4 · 1 · 16 = 64 ' + M + ' 64 = 0.',
          'Com Δ = 0, as duas raízes são reais e iguais: x = ' + M + '8 ÷ 2 = ' + M + '4.',
          'Outro caminho: x² + 8x + 16 = (x + 4)², e (x + 4)² = 0 só quando x = ' + M + '4.',
          ok('B) x = ' + M + '4 (duas raízes iguais)')
        ],
        erros: { 0: 'Quem marcou A não conferiu: com x = 4, 16 + 32 + 16 = 64, e não 0.', 2: 'Quem marcou C esqueceu o sinal de ' + M + 'b.', 3: 'Quem marcou D achou que Δ = 0 significa "sem raiz". Sem raiz real é quando Δ < 0.' }
      },
      {
        id: 'a-equacao-2grau-6', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Qual destas equações <b>não</b> tem raiz real?</p>',
        alternativas: ['x² ' + M + ' 4x + 3 = 0', 'x² ' + M + ' 9 = 0', 'x² + 2x + 5 = 0', 'x² + 4x + 4 = 0'],
        correta: 2,
        resolucao: [
          'Calculamos Δ = b² ' + M + ' 4ac de cada uma. Se Δ < 0, não há raiz real.',
          'A: 16 ' + M + ' 12 = 4. B: 0 + 36 = 36. D: 16 ' + M + ' 16 = 0.',
          'C: Δ = 2² ' + M + ' 4 · 1 · 5 = 4 ' + M + ' 20 = ' + M + '16, negativo.',
          ok('C) x² + 2x + 5 = 0')
        ],
        erros: { 0: 'Quem marcou A errou: Δ = 4 > 0, e as raízes são 1 e 3.', 1: 'Quem marcou B errou: as raízes são ' + M + '3 e 3.', 3: 'Quem marcou D errou: Δ = 0, e a raiz é ' + M + '2.' }
      },
      {
        id: 'a-equacao-2grau-7', tipo: 'pratica', nivel: 3,
        enunciado: '<p>As raízes de <b>x² ' + M + ' 7x + 10 = 0</b> têm soma 7 e produto 10.</p><p>Sem usar a fórmula de Bhaskara, quais são as raízes?</p>',
        alternativas: [M + '2 e ' + M + '5', '1 e 10', M + '2 e 5', '2 e 5'],
        correta: 3,
        resolucao: [
          'Procuramos dois números com produto 10: 1 e 10, 2 e 5, ' + M + '1 e ' + M + '10, ' + M + '2 e ' + M + '5.',
          'Qual par tem soma 7? Só 2 + 5 = 7.',
          'Raízes: 2 e 5. Confira: 2² ' + M + ' 7 · 2 + 10 = 4 ' + M + ' 14 + 10 = 0.',
          ok('D) 2 e 5')
        ],
        erros: { 0: 'Quem marcou A achou produto 10, mas a soma é ' + M + '7.', 1: 'Quem marcou B achou produto 10, mas a soma é 11.', 2: 'Quem marcou C errou o produto: ' + M + '2 · 5 = ' + M + '10.' }
      },
      {
        id: 'a-equacao-2grau-8', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Um número natural somado ao seu quadrado dá 42. Qual é esse número?</p>',
        alternativas: [M + '7', '6', '7', '21'],
        correta: 1,
        resolucao: [
          'Equação: x² + x = 42, ou seja, x² + x ' + M + ' 42 = 0.',
          'Δ = 1² ' + M + ' 4 · 1 · (' + M + '42) = 1 + 168 = 169. x = (' + M + '1 ± 13) ÷ 2, então x = 6 ou x = ' + M + '7.',
          M + '7 não é número natural. Confira: 6² + 6 = 36 + 6 = 42.',
          ok('B) 6')
        ],
        erros: { 0: 'Quem marcou A achou uma raiz da equação, mas ' + M + '7 não é número natural.', 2: 'Quem marcou C trocou o sinal da raiz: 7² + 7 = 56.', 3: 'Quem marcou D trocou x² por x: x + x = 42.' }
      }
    ]
  });

  /* ===================================================================== */
  LISTAS.push({
    id: 'a-proporcionalidade',
    titulo: 'Grandezas proporcionais',
    anos: [7, 8],
    eixo: 'Álgebra',
    descritores: ['9A1'],
    lab: { pagina: 'algebra.html', aba: 'Proporcionalidade' },
    objetivo: 'Reconhecer grandezas diretamente proporcionais, inversamente proporcionais ou não proporcionais e resolver problemas com regra de três.',
    questoes: [
      {
        id: 'a-proporcionalidade-1', tipo: 'exemplo', nivel: 1,
        enunciado: '<p>Num fim de tarde, um poste de 4 m de altura faz uma sombra de 6 m. No mesmo instante, uma criança de 1,2 m de altura também faz sombra no chão.</p><p>Qual é o comprimento da sombra da criança?</p>',
        alternativas: ['0,8 m', '1,8 m', '2,4 m', '3,2 m'],
        correta: 1,
        resolucao: [
          'No mesmo instante, altura e sombra são <b>diretamente proporcionais</b>: se a altura dobra, a sombra também dobra.',
          'Regra de três: 4 m de altura estão para 6 m de sombra assim como 1,2 m está para s.',
          fr('4', '6') + ' = ' + fr('1,2', 's') + ', então 4 · s = 6 · 1,2 = 7,2 e s = 7,2 ÷ 4 = 1,8 m.',
          'Outro jeito: a sombra é 6 ÷ 4 = 1,5 vez a altura. 1,5 · 1,2 = 1,8 m.',
          ok('B) 1,8 m')
        ],
        erros: { 0: 'Quem marcou A montou a regra de três invertida: 1,2 · 4 ÷ 6 = 0,8.', 2: 'Quem marcou C dobrou a altura da criança.', 3: 'Quem marcou D achou que a sombra é sempre 2 m maior que a altura: 1,2 + 2 = 3,2. Isso não é proporção.' }
      },
      {
        id: 'a-proporcionalidade-2', tipo: 'exemplo', nivel: 2,
        enunciado: '<p>Três torneiras iguais, abertas juntas, enchem a caixa d\'água da escola em 8 horas.</p><p>Em quanto tempo <b>quatro</b> torneiras iguais a essas encheriam a mesma caixa?</p>',
        alternativas: ['6 h', '7 h', '10 h 40 min', '24 h'],
        correta: 0,
        resolucao: [
          'Mais torneiras, menos tempo: as grandezas são <b>inversamente proporcionais</b>.',
          'Na proporção inversa, o produto fica constante: torneiras × horas = 3 · 8 = 24.',
          'Com 4 torneiras: 4 · t = 24, então t = 6 h.',
          'Cuidado: a regra de três direta daria 8 · 4 ÷ 3 = 10 h 40 min, ou seja, mais tempo com mais torneiras. Não faz sentido!',
          ok('A) 6 h')
        ],
        erros: { 1: 'Quem marcou B tirou 1 hora porque entrou 1 torneira. Isso não é proporção.', 2: 'Quem marcou C usou a regra de três direta: 8 · 4 ÷ 3 = 10 h 40 min.', 3: 'Quem marcou D calculou o tempo de uma torneira sozinha: 3 · 8 = 24 h.' }
      },
      {
        id: 'a-proporcionalidade-3', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Uma receita de cuscuz usa 2 xícaras de flocão de milho para servir 5 pessoas.</p><p>Quantas xícaras são necessárias para servir 15 pessoas?</p>',
        alternativas: ['6', '7,5', '12', '30'],
        correta: 0,
        resolucao: [
          '15 pessoas é o triplo de 5 pessoas.',
          'Pessoas e xícaras são diretamente proporcionais: o triplo de pessoas pede o triplo de flocão. 3 · 2 = 6 xícaras.',
          ok('A) 6')
        ],
        erros: { 1: 'Quem marcou B dividiu 15 por 2.', 2: 'Quem marcou C somou 10 xícaras porque são 10 pessoas a mais.', 3: 'Quem marcou D multiplicou 15 por 2.' }
      },
      {
        id: 'a-proporcionalidade-4', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Uma moto percorre 120 km com 3 litros de gasolina. Com o mesmo consumo, quantos litros ela gasta para percorrer 200 km?</p>',
        alternativas: ['1,8 L', '5 L', '6 L', '40 L'],
        correta: 1,
        resolucao: [
          'Consumo da moto: 120 ÷ 3 = 40 km por litro.',
          'Para 200 km: 200 ÷ 40 = 5 litros. Mais quilômetros, mais litros: proporção direta.',
          ok('B) 5 L')
        ],
        erros: { 0: 'Quem marcou A montou a regra de três invertida: 3 · 120 ÷ 200 = 1,8.', 2: 'Quem marcou C achou que 200 km é o dobro de 120 km.', 3: 'Quem marcou D deu quantos quilômetros a moto faz com 1 litro.' }
      },
      {
        id: 'a-proporcionalidade-5', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Seis pedreiros constroem um muro em 12 dias. Trabalhando no mesmo ritmo, em quantos dias quatro pedreiros construiriam o mesmo muro?</p>',
        alternativas: ['8 dias', '14 dias', '18 dias', '24 dias'],
        correta: 2,
        resolucao: [
          'Menos pedreiros, mais dias: as grandezas são inversamente proporcionais.',
          'O produto fica constante: 6 · 12 = 72.',
          '4 · d = 72, então d = 18 dias.',
          ok('C) 18 dias')
        ],
        erros: { 0: 'Quem marcou A usou a regra de três direta: 12 · 4 ÷ 6 = 8.', 1: 'Quem marcou B somou 2 dias porque saíram 2 pedreiros.', 3: 'Quem marcou D dobrou os dias, mas o número de pedreiros não caiu pela metade.' }
      },
      {
        id: 'a-proporcionalidade-6', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Em qual situação as grandezas são <b>inversamente proporcionais</b>?</p>',
        alternativas: ['Quantidade de pães comprados e preço pago', 'Lado de um quadrado e seu perímetro', 'Idade de uma pessoa e sua altura', 'Velocidade do ônibus e tempo de viagem, no mesmo percurso'],
        correta: 3,
        resolucao: [
          'Inversamente proporcionais: quando uma dobra, a outra cai pela metade. O produto das duas fica constante.',
          'Velocidade e tempo, no mesmo percurso: a 40 km/h a viagem leva 1 h; a 80 km/h, leva meia hora.',
          'Pães e preço, lado e perímetro: diretamente proporcionais. Idade e altura: não são proporcionais (quando a idade dobra, a altura não dobra).',
          ok('D) Velocidade do ônibus e tempo de viagem')
        ],
        erros: { 0: 'Quem marcou A escolheu grandezas diretamente proporcionais.', 1: 'Quem marcou B escolheu grandezas diretamente proporcionais: o perímetro é 4 vezes o lado.', 2: 'Quem marcou C escolheu grandezas que não são proporcionais.' }
      },
      {
        id: 'a-proporcionalidade-7', tipo: 'pratica', nivel: 3,
        enunciado: '<p>A tabela mostra a velocidade de um carro e o tempo gasto para fazer sempre o mesmo percurso.</p>' + tabela([['Velocidade (km/h)', 40, 60, 80, '?'], ['Tempo (h)', 3, 2, '1,5', 1]]) + '<p>Qual é a velocidade que falta?</p>',
        alternativas: ['100 km/h', '120 km/h', '140 km/h', '160 km/h'],
        correta: 1,
        resolucao: [
          'Produto velocidade × tempo: 40 · 3 = 120; 60 · 2 = 120; 80 · 1,5 = 120. O produto é constante: as grandezas são inversamente proporcionais.',
          'Com 1 h: v · 1 = 120, então v = 120 km/h.',
          ok('B) 120 km/h')
        ],
        erros: { 0: 'Quem marcou A seguiu o padrão "de 20 em 20", mas não conferiu a proporção.', 3: 'Quem marcou D dobrou a velocidade, mas o tempo não caiu pela metade (de 1,5 h para 1 h).' }
      },
      {
        id: 'a-proporcionalidade-8', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Na feira, seu Raimundo vende queijo assim:</p>' + tabela([['Queijo (kg)', 1, 2, 3], ['Preço (R$)', '30,00', '55,00', '80,00']]) + '<p>O preço e a quantidade de queijo são grandezas:</p>',
        alternativas: ['diretamente proporcionais, porque as duas aumentam', 'inversamente proporcionais, porque o preço do quilo diminui', 'não proporcionais, porque o preço do quilo muda', 'diretamente proporcionais, a R$ 30,00 o quilo'],
        correta: 2,
        resolucao: [
          'Se fossem diretamente proporcionais, a razão preço ÷ quantidade seria sempre a mesma.',
          '30 ÷ 1 = 30; 55 ÷ 2 = 27,50; 80 ÷ 3 ≈ 26,67. A razão muda.',
          'Também não são inversamente proporcionais: o produto muda (30 · 1 = 30, 55 · 2 = 110) e as duas grandezas aumentam juntas.',
          '"As duas aumentam" não basta para haver proporção.',
          ok('C) não proporcionais')
        ],
        erros: { 0: 'Quem marcou A achou que basta as duas aumentarem. Se fosse proporção direta, 2 kg custariam R$ 60,00.', 1: 'Quem marcou B se enganou: na proporção inversa, quando uma grandeza aumenta, a outra diminui.', 3: 'Quem marcou D olhou só o primeiro quilo.' }
      }
    ]
  });
})();
