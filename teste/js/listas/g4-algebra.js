/* Listas Fase 3b — grupo g4-algebra: descritores 9A3, 9A4, 9A6, 9A7 e 9A10 (25 questões cada).
   Formato: revisao/FASE3_SPEC.md e revisao/FASE3B_SPEC.md.
   Verificação: revisao/testes-listas/verificar-g4-algebra.js
   ARQUIVO GERADO por revisao/fontes-listas/montar-g4-algebra.js a partir de revisao/fontes-listas/g4/*.js
   (as questões reaproveitadas são copiadas de js/listas/algebra.js). Edite as fontes e rode o montador.
   As figuras SVG são geradas pelas funções abaixo, sempre em escala com os dados. */
(function () {
  'use strict';
  var LISTAS = (window.LISTAS = window.LISTAS || []);
  var M = '\u2212'; // sinal de menos (−)

  function sn(n) { // número em pt-BR com sinal tipográfico
    return (n < 0 ? M : '') + String(Math.abs(n)).replace('.', ',');
  }
  function fr(n, d) { return '<span class="frac"><span>' + n + '</span><span>' + d + '</span></span>'; }
  function ok(t) { return '<span class="ok">Resposta: ' + t + '</span>'; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function tx(x, y, t, tam, anc, extra) {
    return '<text x="' + r2(x) + '" y="' + r2(y) + '" font-size="' + (tam || 18) + '" text-anchor="' + (anc || 'middle') + '" fill="currentColor"' + (extra || '') + '>' + t + '</text>';
  }
  function linha(x1, y1, x2, y2, larg) {
    return '<line x1="' + r2(x1) + '" y1="' + r2(y1) + '" x2="' + r2(x2) + '" y2="' + r2(y2) + '" stroke="currentColor" stroke-width="' + (larg || 4) + '" stroke-linecap="round"/>';
  }
  function bola(cx, cy, r, classe) {
    return '<circle class="' + classe + '" cx="' + r2(cx) + '" cy="' + r2(cy) + '" r="' + r + '" stroke="currentColor" stroke-width="1.5"/>';
  }
  function tabela(linhas) { // [[cabeçalho, v1, v2, ...], ...]
    return '<table>' + linhas.map(function (l) {
      return '<tr><th>' + l[0] + '</th>' + l.slice(1).map(function (v) { return '<td>' + v + '</td>'; }).join('') + '</tr>';
    }).join('') + '</table>';
  }
  function svgFig(w, h, corpo) { return '<svg class="fig" viewBox="0 0 ' + r2(w) + ' ' + r2(h) + '">' + corpo + '</svg>'; }

  /* ---------- figuras das sequências (9A3) — cada figura da sequência fica num <g> ---------- */

  /* Palitos: figura n = n quadrados em fila (cada lado de quadradinho é um palito). */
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

  /* Mesas quadradas encostadas em fila; uma cadeira em cada lado livre de mesa. */
  function mesas(qtds) {
    var u = 40, d = 16, r = 9, gap = 40, y0 = 40, x = 10 + d + r, corpo = '';
    qtds.forEach(function (n, i) {
      var k;
      corpo += '<g>';
      for (k = 0; k < n; k++) corpo += '<rect class="f4" x="' + (x + k * u) + '" y="' + y0 + '" width="' + u + '" height="' + u + '" stroke="currentColor" stroke-width="2"/>';
      for (k = 0; k < n; k++) corpo += bola(x + k * u + u / 2, y0 - d, r, 'f2') + bola(x + k * u + u / 2, y0 + u + d, r, 'f2');
      corpo += bola(x - d, y0 + u / 2, r, 'f2') + bola(x + n * u + d, y0 + u / 2, r, 'f2');
      corpo += '</g>' + tx(x + n * u / 2, y0 + u + d + r + 26, 'Figura ' + (i + 1), 16);
      x += n * u + 2 * (d + r) + gap;
    });
    return svgFig(x - gap - d - r + 10, y0 + u + d + r + 36, corpo);
  }

  /* Tampinhas em quadrado: figura n = n fileiras de n tampinhas. */
  function quadradoBolinhas(qtds) {
    var e = 26, r = 9, gap = 50, x = 40, corpo = '', nmax = Math.max.apply(null, qtds), base = 20 + r + (nmax - 1) * e;
    qtds.forEach(function (n, i) {
      corpo += '<g>';
      for (var a = 0; a < n; a++) for (var b = 0; b < n; b++) corpo += bola(x + r + a * e, base - b * e, r, 'f1');
      corpo += '</g>' + tx(x + r + (n - 1) * e / 2, base + r + 30, 'Figura ' + (i + 1), 16);
      x += (n - 1) * e + 2 * r + gap;
    });
    return svgFig(x - gap + 20, base + r + 40, corpo);
  }

  /* Triângulos equiláteros de palitos lado a lado (alternando ponta para cima e para baixo). */
  function triangulosPalitos(qtds) {
    var L = 40, h = L * Math.sqrt(3) / 2, gap = 45, x0 = 20, yb = 20 + h, corpo = '';
    qtds.forEach(function (n, i) {
      var arestas = {}, j, xmax = 0;
      function P(tipo, k) { return tipo === 'B' ? [x0 + k * L, yb] : [x0 + L / 2 + k * L, yb - h]; }
      function aresta(p, q) { var c = [p, q].map(function (v) { return r2(v[0]) + ',' + r2(v[1]); }).sort().join(' '); arestas[c] = [p, q]; }
      for (j = 0; j < n; j++) {
        var m = Math.floor(j / 2), A, B, C;
        if (j % 2 === 0) { A = P('B', m); B = P('B', m + 1); C = P('T', m); }
        else { A = P('T', m); B = P('T', m + 1); C = P('B', m + 1); }
        aresta(A, B); aresta(B, C); aresta(C, A);
      }
      corpo += '<g>';
      Object.keys(arestas).forEach(function (c) { var e = arestas[c]; corpo += linha(e[0][0], e[0][1], e[1][0], e[1][1]); xmax = Math.max(xmax, e[0][0], e[1][0]); });
      corpo += '</g>' + tx((x0 + xmax) / 2, yb + 32, 'Figura ' + (i + 1), 16);
      x0 = xmax + gap;
    });
    return svgFig(x0 - gap + 20, yb + 42, corpo);
  }

  /* Hexágonos de palitos encostados (cada hexágono novo aproveita um lado do anterior). */
  function hexagonos(qtds) {
    var R = 24, w = R * Math.sqrt(3), gap = 45, x0 = 20, y0 = 12, corpo = '';
    // vértices numa malha: x = x0 + mx · (w/2), y = y0 + my · (R/2)
    qtds.forEach(function (n, i) {
      var arestas = {}, k, xmax = 0;
      function aresta(a, b) { var c = [a, b].map(function (v) { return v[0] + ',' + v[1]; }).sort().join(' '); arestas[c] = [a, b]; }
      for (k = 0; k < n; k++) {
        var V = [[2 * k + 1, 0], [2 * k + 2, 1], [2 * k + 2, 3], [2 * k + 1, 4], [2 * k, 3], [2 * k, 1]];
        for (var j = 0; j < 6; j++) aresta(V[j], V[(j + 1) % 6]);
      }
      corpo += '<g>';
      Object.keys(arestas).forEach(function (c) {
        var e = arestas[c], X = function (m) { return x0 + m * w / 2; }, Y = function (m) { return y0 + m * R / 2; };
        corpo += linha(X(e[0][0]), Y(e[0][1]), X(e[1][0]), Y(e[1][1]));
        xmax = Math.max(xmax, X(e[0][0]), X(e[1][0]));
      });
      corpo += '</g>' + tx((x0 + xmax) / 2, y0 + 2 * R + 30, 'Figura ' + (i + 1), 16);
      x0 = xmax + gap;
    });
    return svgFig(x0 - gap + 20, y0 + 2 * R + 40, corpo);
  }

  /* Cruz de quadradinhos: um no centro e n em cada um dos 4 braços. */
  function cruz(qtds) {
    var c = 20, gap = 40, x = 20, nmax = Math.max.apply(null, qtds), ymeio = 15 + nmax * c, corpo = '';
    qtds.forEach(function (n, i) {
      var cx = x + n * c, k, cel = [[0, 0]];
      for (k = 1; k <= n; k++) cel.push([k, 0], [-k, 0], [0, k], [0, -k]);
      corpo += '<g>';
      cel.forEach(function (p) { corpo += '<rect class="f1" x="' + (cx + p[0] * c) + '" y="' + (ymeio + p[1] * c) + '" width="' + c + '" height="' + c + '" stroke="currentColor" stroke-width="2"/>'; });
      corpo += '</g>' + tx(cx + c / 2, ymeio + nmax * c + c + 30, 'Figura ' + (i + 1), 16);
      x += (2 * n + 1) * c + gap;
    });
    return svgFig(x - gap + 20, ymeio + nmax * c + c + 40, corpo);
  }

  /* Moldura quadrada de bolinhas: figura n tem n + 1 bolinhas em cada lado (só a borda). */
  function moldura(qtds) {
    var e = 24, r = 8, gap = 45, x = 20, nmax = Math.max.apply(null, qtds), base = 20 + r + nmax * e, corpo = '';
    qtds.forEach(function (n, i) {
      corpo += '<g>';
      for (var a = 0; a <= n; a++) for (var b = 0; b <= n; b++)
        if (a === 0 || b === 0 || a === n || b === n) corpo += bola(x + r + a * e, base - b * e, r, 'f3');
      corpo += '</g>' + tx(x + r + n * e / 2, base + r + 30, 'Figura ' + (i + 1), 16);
      x += n * e + 2 * r + gap;
    });
    return svgFig(x - gap + 20, base + r + 40, corpo);
  }

  /* Laranjas em triângulo: figura n tem fileiras com 1, 2, ..., n laranjas. */
  function triangulo(qtds) {
    var e = 24, v = 21, r = 9, gap = 50, x = 40, nmax = Math.max.apply(null, qtds), base = 20 + r + (nmax - 1) * v, corpo = '';
    qtds.forEach(function (n, i) {
      var meio = x + r + (n - 1) * e / 2;
      corpo += '<g>';
      for (var f = 1; f <= n; f++) for (var k = 0; k < f; k++)
        corpo += bola(meio + (k - (f - 1) / 2) * e, base - (n - f) * v, r, 'f2');
      corpo += '</g>' + tx(meio, base + r + 30, 'Figura ' + (i + 1), 16);
      x += (n - 1) * e + 2 * r + gap;
    });
    return svgFig(x - gap + 20, base + r + 40, corpo);
  }

  /* ---------- outras figuras ---------- */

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

  /* Retângulo w × h (unidades da medida) na escala u px por unidade, com rótulos em cima e à esquerda. */
  function retangulo(w, h, u, rotCima, rotLado) {
    var x0 = 24 + 11 * String(rotLado).length, y0 = 34, W = w * u, H = h * u;
    return svgFig(x0 + W + 30, y0 + H + 20,
      '<rect class="f4" x="' + x0 + '" y="' + y0 + '" width="' + W + '" height="' + H + '" stroke="currentColor" stroke-width="2"/>' +
      tx(x0 + W / 2, y0 - 10, rotCima, 20) + tx(x0 - 10, y0 + H / 2 + 7, rotLado, 20, 'end'));
  }

  /* Ângulo raso dividido por uma semirreta a 45°: y (45°) à direita e x (135°) à esquerda. */
  function anguloRaso() {
    var V = [200, 170], c = Math.SQRT1_2, s = '';
    s += linha(30, 170, 370, 170, 3) + linha(V[0], V[1], V[0] + 160 * c, V[1] - 160 * c, 3);
    s += '<path d="M ' + (V[0] + 40) + ' ' + V[1] + ' A 40 40 0 0 0 ' + r2(V[0] + 40 * c) + ' ' + r2(V[1] - 40 * c) + '" fill="none" stroke="currentColor" stroke-width="2"/>';
    s += '<path d="M ' + r2(V[0] + 28 * c) + ' ' + r2(V[1] - 28 * c) + ' A 28 28 0 0 0 ' + (V[0] - 28) + ' ' + V[1] + '" fill="none" stroke="currentColor" stroke-width="2"/>';
    var ay = 22.5 * Math.PI / 180, ax = 112.5 * Math.PI / 180;
    s += tx(V[0] + 64 * Math.cos(ay), V[1] - 64 * Math.sin(ay) + 7, 'y', 22, 'middle');
    s += tx(V[0] + 52 * Math.cos(ax), V[1] - 52 * Math.sin(ax) + 7, 'x', 22, 'middle');
    return svgFig(400, 190, s);
  }

  /* Triângulo isósceles com lados iguais 12 e base 8 (escala 14 px por cm), rótulos x, x e y. */
  function trianguloIsosceles() {
    var u = 14, b = 8 * u, l = 12 * u, h = Math.sqrt(l * l - b * b / 4), B = [44, 30 + h], C = [44 + b, 30 + h], A = [44 + b / 2, 30];
    var s = '<polygon class="f4" points="' + [A, B, C].map(function (p) { return r2(p[0]) + ',' + r2(p[1]); }).join(' ') + '" stroke="currentColor" stroke-width="2"/>';
    s += tx((A[0] + B[0]) / 2 - 14, (A[1] + B[1]) / 2 + 6, 'x', 22, 'end');
    s += tx((A[0] + C[0]) / 2 + 14, (A[1] + C[1]) / 2 + 6, 'x', 22, 'start');
    s += tx((B[0] + C[0]) / 2, B[1] + 26, 'y', 22, 'middle');
    return svgFig(200, B[1] + 40, s);
  }

  /* Balança de dois pratos em equilíbrio. Itens: 'm' (melancia), 'a' (abacaxi) ou número (peso em kg). */
  function balancaFrutas(esq, dir) {
    var s = '<svg class="fig" viewBox="0 90 460 135">';
    s += '<polygon points="230,150 205,215 255,215" class="f4" stroke="currentColor" stroke-width="2"/>';
    s += '<line x1="150" y1="215" x2="310" y2="215" stroke="currentColor" stroke-width="3"/>';
    s += '<line x1="115" y1="150" x2="345" y2="150" stroke="currentColor" stroke-width="4"/>';
    [[115, esq], [345, dir]].forEach(function (p) {
      var cx = p[0], itens = p[1];
      s += '<line x1="' + cx + '" y1="140" x2="' + cx + '" y2="150" stroke="currentColor" stroke-width="3"/>';
      s += '<polyline points="' + (cx - 95) + ',128 ' + (cx - 85) + ',140 ' + (cx + 85) + ',140 ' + (cx + 95) + ',128" fill="none" stroke="currentColor" stroke-width="3"/>';
      var larg = itens.map(function (it) { return it === 'm' ? 42 : it === 'a' ? 32 : 52; });
      var total = larg.reduce(function (a, b) { return a + b; }, 0) + 6 * (itens.length - 1);
      var x = cx - total / 2;
      itens.forEach(function (it, i) {
        if (it === 'm') {
          s += '<rect class="f3" x="' + x + '" y="104" width="42" height="34" rx="14" stroke="currentColor" stroke-width="2"/>';
          s += tx(x + 21, 128, 'm', 20, 'middle');
        } else if (it === 'a') {
          s += '<rect class="f1" x="' + x + '" y="100" width="32" height="38" rx="8" stroke="currentColor" stroke-width="2"/>';
          s += tx(x + 16, 126, 'a', 20, 'middle');
        } else {
          s += '<rect class="f2" x="' + x + '" y="108" width="52" height="30" rx="5" stroke="currentColor" stroke-width="2"/>';
          s += tx(x + 26, 129, it + ' kg', 16);
        }
        x += larg[i] + 6;
      });
    });
    return s + '</svg>';
  }

  /* Malha cartesiana. o = { x0, x1, y0, y1, u, pontos: [[x, y, rótulo]], retas: [[a, b, tracejada]] }
     Marcas numéricas na borda da malha, font-size 14 (x: embaixo, text-anchor middle; y: à esquerda, text-anchor end, 5 px abaixo da linha). */
  function malha(o) {
    var u = o.u || 30, m = 30;
    var W = (o.x1 - o.x0) * u + 2 * m, H = (o.y1 - o.y0) * u + 2 * m;
    function X(x) { return m + (x - o.x0) * u; }
    function Y(y) { return m + (o.y1 - y) * u; }
    var s = '<svg class="fig" viewBox="0 0 ' + W + ' ' + H + '">', k;
    for (k = o.x0; k <= o.x1; k++) s += '<line x1="' + X(k) + '" y1="' + Y(o.y0) + '" x2="' + X(k) + '" y2="' + Y(o.y1) + '" stroke="currentColor" stroke-opacity="0.2"/>';
    for (k = o.y0; k <= o.y1; k++) s += '<line x1="' + X(o.x0) + '" y1="' + Y(k) + '" x2="' + X(o.x1) + '" y2="' + Y(k) + '" stroke="currentColor" stroke-opacity="0.2"/>';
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

  /* Monta a lista de um descritor (Fase 3b): id d-<código>, campo descritor em cada questão. */
  function lista(cod, titulo, anos, aba, objetivo, questoes) {
    var id = 'd-' + cod.toLowerCase();
    questoes.forEach(function (q) {
      if (q.id.indexOf(id + '-') !== 0) throw new Error('id fora da lista: ' + q.id);
      q.descritor = cod;
    });
    LISTAS.push({ id: id, titulo: titulo, anos: anos, eixo: 'Álgebra', descritores: [cod], lab: { pagina: 'algebra.html', aba: aba }, objetivo: objetivo, questoes: questoes });
  }

  /* ===================================================================== 9A3 */
  lista('9A3', 'Regularidades em sequências', [7, 8, 9], 'Expressões Algébricas',
    'Identificar a expressão algébrica que expressa uma regularidade observada em sequências de números ou de figuras (padrões).',
    [
      {
        id: 'd-9a3-01', tipo: 'exemplo', nivel: 1,
        enunciado: '<p>Na festa junina da escola, as mesas quadradas ficam em fila, encostadas umas nas outras, com cadeiras em volta.</p>' + mesas([1, 2, 3]) + '<p>Qual expressão dá o número de cadeiras quando há <b>n</b> mesas na fila?</p>',
        alternativas: ['4n', 'n + 3', '2n + 2', '2n + 4'],
        correta: 2,
        resolucao: [
          'Contando as cadeiras: 1 mesa → 4 cadeiras; 2 mesas → 6; 3 mesas → 8.',
          'A cada mesa nova, aumentam 2 cadeiras (uma em cima e uma embaixo). Então a expressão tem <b>2n</b>.',
          'Além disso, sempre há 2 cadeiras nas pontas da fila: <b>2n + 2</b>.',
          'Conferindo: com 3 mesas, 2 · 3 + 2 = 8 cadeiras.',
          ok('C) 2n + 2')
        ],
        erros: { 0: 'Quem marcou A contou 4 cadeiras por mesa, mas onde as mesas se encostam não há cadeira.', 1: 'Quem marcou B acertou só a figura 1: com 2 mesas, n + 3 dá 5, mas são 6 cadeiras.', 3: 'Quem marcou D contou demais: com 1 mesa, 2n + 4 dá 6, mas são 4 cadeiras.' }
      },
      {
        id: 'd-9a3-02', tipo: 'exemplo', nivel: 2, // reaproveitada de a-valor-numerico-6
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
        id: 'd-9a3-03', tipo: 'exemplo', nivel: 2,
        enunciado: '<p>Bia arrumou tampinhas de garrafa formando quadrados.</p>' + quadradoBolinhas([1, 2, 3]) + '<p>Qual expressão dá o número de tampinhas da figura <b>n</b>?</p>',
        alternativas: ['2n', '4n ' + M + ' 3', '3n', 'n²'],
        correta: 3,
        resolucao: [
          'Contando: figura 1 → 1 tampinha; figura 2 → 4; figura 3 → 9.',
          'Os aumentos não são iguais (+3, depois +5). Por isso, a expressão não pode ser do tipo "número · n + número".',
          'A figura n é um quadrado com n fileiras de n tampinhas: n · n = <b>n²</b>.',
          'Conferindo: figura 3 → 3² = 9. A figura 4 terá 4² = 16 tampinhas.',
          ok('D) n²')
        ],
        erros: { 0: 'Quem marcou A confundiu n² com 2n: na figura 3, 2n dá 6, mas são 9.', 1: 'Quem marcou B acertou as figuras 1 e 3, mas na figura 2 a expressão dá 5, e são 4 tampinhas. É preciso conferir todas as figuras.', 2: 'Quem marcou C acertou só a figura 3.' }
      },
      {
        id: 'd-9a3-04', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Observe a sequência: 3, 6, 9, 12, ...</p><p>Qual expressão dá o termo da posição <b>n</b> (n = 1, 2, 3, ...)?</p>',
        alternativas: ['n + 3', '3n', '3n + 3', 'n + 2'],
        correta: 1,
        resolucao: [
          'Os termos são a tabuada do 3: 3 · 1, 3 · 2, 3 · 3, 3 · 4.',
          'Na posição n, o termo é 3 · n = 3n.',
          ok('B) 3n')
        ],
        erros: { 0: 'Quem marcou A somou 3 à posição: na posição 1, dá 4.', 2: 'Quem marcou C deu a expressão do termo seguinte: na posição 1, 3n + 3 dá 6.', 3: 'Quem marcou D acertou só o primeiro termo: na posição 2, n + 2 dá 4.' }
      },
      {
        id: 'd-9a3-05', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Uma sequência tem termo geral <b>4n ' + M + ' 1</b>, em que n é a posição (n = 1, 2, 3, ...).</p><p>Quais são os três primeiros termos?</p>',
        alternativas: ['3, 7, 11', '4, 8, 12', '5, 9, 13', '4, 5, 6'],
        correta: 0,
        resolucao: [
          'Trocamos n pela posição. Posição 1: 4 · 1 ' + M + ' 1 = 3.',
          'Posição 2: 4 · 2 ' + M + ' 1 = 7. Posição 3: 4 · 3 ' + M + ' 1 = 11.',
          ok('A) 3, 7, 11')
        ],
        erros: { 1: 'Quem marcou B esqueceu de subtrair 1.', 2: 'Quem marcou C somou 1 em vez de subtrair.', 3: 'Quem marcou D leu 4n como 4 + n.' }
      },
      {
        id: 'd-9a3-06', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Com palitos, Davi forma triângulos lado a lado, como na sequência abaixo.</p>' + triangulosPalitos([1, 2, 3]) + '<p>Seguindo o padrão, quantos palitos terá a <b>Figura 5</b>?</p>',
        alternativas: ['9', '10', '11', '15'],
        correta: 2,
        resolucao: [
          'Contando: Figura 1 → 3 palitos; Figura 2 → 5; Figura 3 → 7.',
          'A cada figura, aumentam 2 palitos: o triângulo novo aproveita um lado do anterior.',
          'Figura 4 → 9 palitos; Figura 5 → 11 palitos.',
          ok('C) 11')
        ],
        erros: { 0: 'Quem marcou A parou na Figura 4.', 1: 'Quem marcou B contou 2 palitos por triângulo e esqueceu o palito do começo: 2 · 5 = 10.', 3: 'Quem marcou D contou 3 palitos por triângulo, sem ver que eles dividem lados: 3 · 5 = 15.' }
      },
      {
        id: 'd-9a3-07', tipo: 'pratica', nivel: 1,
        enunciado: '<p>A sequência dos números ímpares é 1, 3, 5, 7, 9, ...</p><p>Qual expressão dá o ímpar da posição <b>n</b>?</p>',
        alternativas: ['2n ' + M + ' 1', '2n + 1', 'n + 2', 'n + 1'],
        correta: 0,
        resolucao: [
          'De um termo para o seguinte, somamos 2: a expressão tem 2n.',
          'Na posição 1, 2n = 2, mas o termo é 1: precisamos tirar 1. Expressão: 2n ' + M + ' 1.',
          'Conferindo: posição 5 → 2 · 5 ' + M + ' 1 = 9.',
          ok('A) 2n ' + M + ' 1')
        ],
        erros: { 1: 'Quem marcou B começou a sequência no 3: na posição 1, 2n + 1 dá 3.', 2: 'Quem marcou C somou 2 à posição: na posição 1, dá 3.', 3: 'Quem marcou D somou 1 à posição: na posição 1, dá 2, que é par.' }
      },
      {
        id: 'd-9a3-08', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Numa sequência, o primeiro termo é 4, e cada termo seguinte é o anterior mais 6.</p><p>Qual é o 5º termo?</p>',
        alternativas: ['24', '28', '30', '34'],
        correta: 1,
        resolucao: [
          'Escrevendo os termos: 4, 10, 16, 22, 28.',
          'Do 1º ao 5º termo, somamos 6 quatro vezes: 4 + 4 · 6 = 28.',
          ok('B) 28')
        ],
        erros: { 0: 'Quem marcou A multiplicou 4 por 6.', 2: 'Quem marcou C multiplicou a posição por 6: 5 · 6 = 30.', 3: 'Quem marcou D somou 6 cinco vezes, mas do 1º ao 5º termo são só quatro "saltos".' }
      },
      {
        id: 'd-9a3-09', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Observe a sequência: 7, 14, 21, 28, ...</p><p>Qual é o termo da posição 20?</p>',
        alternativas: ['27', '133', '147', '140'],
        correta: 3,
        resolucao: [
          'Os termos são múltiplos de 7: posição 1 → 7 · 1; posição 2 → 7 · 2; ... O termo geral é 7n.',
          'Posição 20: 7 · 20 = 140.',
          ok('D) 140')
        ],
        erros: { 0: 'Quem marcou A somou 7 à posição: 20 + 7.', 1: 'Quem marcou B calculou 7 · 19, uma posição a menos.', 2: 'Quem marcou C calculou 7 · 21, uma posição a mais.' }
      },
      {
        id: 'd-9a3-10', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Cada pacote de figurinhas tem 5 figurinhas. A tabela mostra o total de figurinhas para alguns pacotes.</p>' + tabela([['Pacotes', 1, 2, 3, 4], ['Figurinhas', 5, 10, 15, 20]]) + '<p>Qual expressão dá o total de figurinhas em <b>p</b> pacotes?</p>',
        alternativas: ['p + 5', '5p + 5', '20p', '5p'],
        correta: 3,
        resolucao: [
          'Cada pacote tem 5 figurinhas: 1 pacote → 5 · 1; 2 pacotes → 5 · 2; 3 pacotes → 5 · 3.',
          'Para p pacotes: 5 · p = 5p.',
          ok('D) 5p')
        ],
        erros: { 0: 'Quem marcou A somou em vez de multiplicar: com 1 pacote, p + 5 dá 6.', 1: 'Quem marcou B contou um pacote a mais: com 1 pacote, dá 10.', 2: 'Quem marcou C usou o total de 4 pacotes como se fosse de um pacote.' }
      },
      {
        id: 'd-9a3-11', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Observe a sequência de figuras feitas com quadradinhos.</p>' + cruz([1, 2, 3]) + '<p>Seguindo o padrão, quantos quadradinhos terá a <b>Figura 4</b>?</p>',
        alternativas: ['16', '17', '20', '21'],
        correta: 1,
        resolucao: [
          'Contando: Figura 1 → 5 quadradinhos; Figura 2 → 9; Figura 3 → 13.',
          'A cada figura, cada um dos 4 braços ganha 1 quadradinho: aumentam 4.',
          'Figura 4 → 13 + 4 = 17.',
          ok('B) 17')
        ],
        erros: { 0: 'Quem marcou A contou só os braços (4 · 4) e esqueceu o quadradinho do centro.', 2: 'Quem marcou C multiplicou os 5 quadradinhos da Figura 1 por 4.', 3: 'Quem marcou D calculou a Figura 5.' }
      },
      {
        id: 'd-9a3-12', tipo: 'pratica', nivel: 2, // reaproveitada de a-valor-numerico-5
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
        id: 'd-9a3-13', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Uma sequência tem termo geral <b>n² + 1</b>, em que n é a posição.</p><p>Quais são os quatro primeiros termos?</p>',
        alternativas: ['3, 5, 7, 9', '2, 3, 4, 5', '2, 5, 10, 17', '1, 4, 9, 16'],
        correta: 2,
        resolucao: [
          'Posição 1: 1² + 1 = 2. Posição 2: 2² + 1 = 4 + 1 = 5.',
          'Posição 3: 3² + 1 = 10. Posição 4: 4² + 1 = 17.',
          ok('C) 2, 5, 10, 17')
        ],
        erros: { 0: 'Quem marcou A calculou n² como 2n: 2n + 1.', 1: 'Quem marcou B esqueceu o quadrado: n + 1.', 3: 'Quem marcou D esqueceu de somar 1.' }
      },
      {
        id: 'd-9a3-14', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Júlia tinha R$ 10,00 no cofrinho e passou a guardar R$ 5,00 por semana.</p>' + tabela([['Semana', 1, 2, 3, 4], ['Total (R$)', 15, 20, 25, 30]]) + '<p>Qual expressão dá o total, em reais, depois de <b>s</b> semanas?</p>',
        alternativas: ['5s + 10', '10s + 5', '15s', 's + 15'],
        correta: 0,
        resolucao: [
          'A cada semana, o total aumenta R$ 5,00: a expressão tem 5s.',
          'Antes de começar, já havia R$ 10,00: somamos 10. Expressão: 5s + 10.',
          'Conferindo: semana 4 → 5 · 4 + 10 = 30.',
          ok('A) 5s + 10')
        ],
        erros: { 1: 'Quem marcou B trocou o valor inicial com o valor guardado por semana: na semana 2, dá 25.', 2: 'Quem marcou C acertou só a semana 1: na semana 2, 15s dá 30.', 3: 'Quem marcou D somou a semana ao primeiro total: na semana 2, dá 17.' }
      },
      {
        id: 'd-9a3-15', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Uma vela de 30 cm queima 2 cm por hora.</p><p>Qual expressão dá a altura da vela, em cm, depois de <b>h</b> horas acesa?</p>',
        alternativas: ['30 + 2h', '28h', '2h ' + M + ' 30', '30 ' + M + ' 2h'],
        correta: 3,
        resolucao: [
          'A cada hora, a vela perde 2 cm: em h horas, perde 2h.',
          'Altura = altura inicial menos o que queimou: 30 ' + M + ' 2h.',
          'Conferindo: depois de 5 horas, 30 ' + M + ' 10 = 20 cm.',
          ok('D) 30 ' + M + ' 2h')
        ],
        erros: { 0: 'Quem marcou A somou, mas a vela diminui.', 1: 'Quem marcou B fez 30 ' + M + ' 2 = 28 e multiplicou por h: com 1 hora daria 28 cm, mas com 2 horas daria 56 cm.', 2: 'Quem marcou C inverteu a subtração: no começo (h = 0), daria ' + M + '30 cm.' }
      },
      {
        id: 'd-9a3-16', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Rita montou com palitos uma sequência de hexágonos encostados.</p>' + hexagonos([1, 2, 3]) + '<p>Qual expressão dá o número de palitos da figura <b>n</b>?</p>',
        alternativas: ['6n', '5n + 1', '5n + 6', 'n + 5'],
        correta: 1,
        resolucao: [
          'Contando: figura 1 → 6 palitos; figura 2 → 11; figura 3 → 16.',
          'Cada hexágono novo aproveita um lado do anterior e acrescenta 5 palitos: a expressão tem 5n.',
          'Na figura 1, 5n = 5, mas são 6 palitos: somamos 1. Expressão: 5n + 1.',
          ok('B) 5n + 1')
        ],
        erros: { 0: 'Quem marcou A contou 6 palitos por hexágono, mas os vizinhos dividem um palito.', 2: 'Quem marcou C somou 6 em vez de 1: na figura 1, daria 11.', 3: 'Quem marcou D acertou só a figura 1.' }
      },
      {
        id: 'd-9a3-17', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Davi continuou a sequência de triângulos de palitos.</p>' + triangulosPalitos([1, 2, 3]) + '<p>Quantos palitos terá a <b>Figura 50</b>?</p>',
        alternativas: ['100', '150', '103', '101'],
        correta: 3,
        resolucao: [
          'Figura 1 → 3 palitos, Figura 2 → 5, Figura 3 → 7: aumentam 2 palitos por figura.',
          'Expressão: 2n + 1 (1 palito do começo e 2 para cada triângulo).',
          'Figura 50: 2 · 50 + 1 = 101.',
          ok('D) 101')
        ],
        erros: { 0: 'Quem marcou A esqueceu o palito do começo.', 1: 'Quem marcou B contou 3 palitos por triângulo.', 2: 'Quem marcou C partiu de 3 e somou 2 cinquenta vezes, mas da Figura 1 à Figura 50 são só 49 aumentos.' }
      },
      {
        id: 'd-9a3-18', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Observe novamente a sequência de figuras feitas com quadradinhos.</p>' + cruz([1, 2, 3]) + '<p>Qual expressão dá o número de quadradinhos da figura <b>n</b>?</p>',
        alternativas: ['4n + 1', '4n', '5n', 'n + 4'],
        correta: 0,
        resolucao: [
          'Contando: 5, 9, 13. Aumentam 4 por figura (um quadradinho em cada braço): a expressão tem 4n.',
          'Os 4 braços têm n quadradinhos cada (4n), e sempre há o quadradinho do centro (+1).',
          'Expressão: 4n + 1. Conferindo: figura 3 → 4 · 3 + 1 = 13.',
          ok('A) 4n + 1')
        ],
        erros: { 1: 'Quem marcou B esqueceu o quadradinho do centro.', 2: 'Quem marcou C acertou só a figura 1: na figura 2, 5n dá 10.', 3: 'Quem marcou D acertou só a figura 1: na figura 2, n + 4 dá 6.' }
      },
      {
        id: 'd-9a3-19', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Numa sequência, o primeiro termo é 3, e cada termo seguinte é o <b>dobro</b> do anterior.</p><p>Quais são os quatro primeiros termos?</p>',
        alternativas: ['3, 6, 9, 12', '6, 12, 24, 48', '3, 6, 12, 24', '3, 5, 7, 9'],
        correta: 2,
        resolucao: [
          '1º termo: 3. 2º: 2 · 3 = 6. 3º: 2 · 6 = 12. 4º: 2 · 12 = 24.',
          'Atenção: "dobro do anterior" não é "somar 3". Aqui os aumentos ficam cada vez maiores (+3, +6, +12).',
          ok('C) 3, 6, 12, 24')
        ],
        erros: { 0: 'Quem marcou A somou 3 a cada termo.', 1: 'Quem marcou B dobrou também o primeiro termo, que é 3.', 3: 'Quem marcou D somou 2 a cada termo.' }
      },
      {
        id: 'd-9a3-20', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Observe a sequência: 50, 47, 44, 41, ...</p><p>Qual expressão dá o termo da posição <b>n</b> (n = 1, 2, 3, ...)?</p>',
        alternativas: ['50 ' + M + ' 3n', '53 ' + M + ' 3n', '3n + 47', '47 ' + M + ' 3n'],
        correta: 1,
        resolucao: [
          'De um termo para o seguinte, subtraímos 3: a expressão tem ' + M + '3n.',
          'Na posição 1, ' + M + '3 · 1 = ' + M + '3. Para dar 50, falta somar 53: a expressão é 53 ' + M + ' 3n.',
          'Conferindo: posição 4 → 53 ' + M + ' 12 = 41.',
          ok('B) 53 ' + M + ' 3n')
        ],
        erros: { 0: 'Quem marcou A errou o 1º termo: na posição 1, 50 ' + M + ' 3n dá 47.', 2: 'Quem marcou C acertou só o 1º termo, mas a sequência diminui.', 3: 'Quem marcou D começou a sequência no 47: na posição 1, dá 44.' }
      },
      {
        id: 'd-9a3-21', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Na banca da feira, Seu Zé arruma laranjas em forma de triângulo.</p>' + triangulo([1, 2, 3, 4]) + '<p>Qual expressão dá o número de laranjas da figura <b>n</b>?</p>',
        alternativas: ['n²', '2n ' + M + ' 1', 'n(n + 1)', fr('n(n + 1)', '2')],
        correta: 3,
        resolucao: [
          'Contando: 1, 3, 6, 10. A figura n tem fileiras com 1, 2, 3, ..., n laranjas.',
          'Juntando duas figuras iguais, uma delas de cabeça para baixo, formamos um retângulo de n por n + 1: são n(n + 1) laranjas.',
          'A figura é a metade desse retângulo: ' + fr('n(n + 1)', '2') + '. Conferindo: figura 4 → 4 · 5 ÷ 2 = 10.',
          ok('D) ' + fr('n(n + 1)', '2'))
        ],
        erros: { 0: 'Quem marcou A acertou só a figura 1: na figura 2, n² dá 4.', 1: 'Quem marcou B acertou as figuras 1 e 2, mas na figura 3 a expressão dá 5, e são 6 laranjas.', 2: 'Quem marcou C esqueceu de dividir por 2: contou o retângulo inteiro.' }
      },
      {
        id: 'd-9a3-22', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Lia faz molduras quadradas com bolinhas, como na sequência.</p>' + moldura([1, 2, 3]) + '<p>Qual expressão dá o número de bolinhas da figura <b>n</b>?</p>',
        alternativas: ['4n', '4n + 4', '(n + 1)²', 'n + 3'],
        correta: 0,
        resolucao: [
          'Contando: figura 1 → 4 bolinhas; figura 2 → 8; figura 3 → 12. Aumentam 4 por figura.',
          'Cada lado tem n + 1 bolinhas, mas os 4 cantos pertencem a dois lados ao mesmo tempo: 4(n + 1) ' + M + ' 4 = 4n.',
          'Conferindo: figura 3 → 4 · 3 = 12.',
          ok('A) 4n')
        ],
        erros: { 1: 'Quem marcou B contou cada canto duas vezes.', 2: 'Quem marcou C contou também as bolinhas de dentro, mas a moldura é vazia.', 3: 'Quem marcou D acertou só a figura 1.' }
      },
      {
        id: 'd-9a3-23', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Para a sequência de quadrados de palitos abaixo, dois alunos escreveram expressões para o número de palitos da figura <b>n</b>.</p>' + palitos([1, 2, 3]) + '<p>Ana: <b>3n + 1</b><br>Beto: <b>4 + 3(n ' + M + ' 1)</b></p><p>Quem acertou?</p>',
        alternativas: ['Só Ana', 'Só Beto', 'Os dois', 'Nenhum dos dois'],
        correta: 2,
        resolucao: [
          'Ana pensou: 1 palito do começo e 3 palitos para cada quadrado → 3n + 1.',
          'Beto pensou: 4 palitos no 1º quadrado e 3 para cada um dos outros n ' + M + ' 1 quadrados → 4 + 3(n ' + M + ' 1).',
          'Desenvolvendo a de Beto: 4 + 3n ' + M + ' 3 = 3n + 1. As duas expressões são equivalentes: dão sempre o mesmo número.',
          ok('C) Os dois')
        ],
        erros: { 0: 'Quem marcou A não percebeu que a expressão de Beto, desenvolvida, também dá 3n + 1.', 1: 'Quem marcou B não percebeu que a expressão de Ana também confere com todas as figuras.', 3: 'Quem marcou D testou errado: as duas dão 4, 7 e 10 palitos nas figuras 1, 2 e 3.' }
      },
      {
        id: 'd-9a3-24', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Na sequência 4, 7, 10, 13, ..., em que posição está o número <b>100</b>?</p>',
        alternativas: ['33', '25', '32', '34'],
        correta: 0,
        resolucao: [
          'A sequência aumenta de 3 em 3 e começa em 4: o termo geral é 3n + 1.',
          '3n + 1 = 100, então 3n = 99 e n = 33.',
          'Conferindo: 3 · 33 + 1 = 100.',
          ok('A) 33')
        ],
        erros: { 1: 'Quem marcou B dividiu 100 por 4, o primeiro termo.', 2: 'Quem marcou C fez (100 ' + M + ' 4) ÷ 3 = 32, mas esqueceu de contar a posição 1.', 3: 'Quem marcou D contou uma posição a mais.' }
      },
      {
        id: 'd-9a3-25', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Na festa junina, as mesas ficam em fila, como no desenho.</p>' + mesas([1, 2, 3]) + '<p>Quantas mesas são necessárias para ter exatamente <b>40 cadeiras</b>?</p>',
        alternativas: ['10', '20', '19', '21'],
        correta: 2,
        resolucao: [
          'O número de cadeiras é 2n + 2: duas por mesa (em cima e embaixo) e duas nas pontas.',
          '2n + 2 = 40, então 2n = 38 e n = 19 mesas.',
          'Conferindo: 2 · 19 + 2 = 40 cadeiras.',
          ok('C) 19')
        ],
        erros: { 0: 'Quem marcou A dividiu 40 por 4, como se cada mesa tivesse 4 cadeiras.', 1: 'Quem marcou B dividiu 40 por 2 e esqueceu as cadeiras das pontas.', 3: 'Quem marcou D somou as cadeiras das pontas em vez de tirar: (40 + 2) ÷ 2.' }
      }
    ]);

  /* ===================================================================== 9A4 */
  lista('9A4', 'Valor numérico de expressões', [7, 8, 9], 'Expressões Algébricas',
    'Calcular o valor numérico de uma expressão algébrica, trocando as letras por números (inclusive negativos e frações) e respeitando a ordem das operações.',
    [
      {
        id: 'd-9a4-01', tipo: 'exemplo', nivel: 1, // reaproveitada de a-valor-numerico-1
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
        id: 'd-9a4-02', tipo: 'exemplo', nivel: 2, // reaproveitada de a-valor-numerico-2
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
        id: 'd-9a4-03', tipo: 'exemplo', nivel: 2,
        enunciado: '<p>A área de um trapézio é dada pela fórmula <b>A = ' + fr('(B + b) · h', '2') + '</b>, em que B é a base maior, b é a base menor e h é a altura.</p><p>Calcule a área para B = 10 cm, b = 6 cm e h = 4 cm.</p>',
        alternativas: ['20 cm²', '22 cm²', '32 cm²', '64 cm²'],
        correta: 2,
        resolucao: [
          'Trocamos as letras pelos valores: A = (10 + 6) · 4 ÷ 2.',
          'Primeiro os parênteses: 10 + 6 = 16.',
          'Depois a multiplicação: 16 · 4 = 64.',
          'Por fim, a divisão por 2: 64 ÷ 2 = 32.',
          ok('C) 32 cm²')
        ],
        erros: { 0: 'Quem marcou A somou todos os números: 10 + 6 + 4.', 1: 'Quem marcou B ignorou os parênteses: 10 + 6 · 4 ÷ 2 = 10 + 12.', 3: 'Quem marcou D esqueceu de dividir por 2.' }
      },
      {
        id: 'd-9a4-04', tipo: 'pratica', nivel: 1, // reaproveitada de a-valor-numerico-3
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
        id: 'd-9a4-05', tipo: 'pratica', nivel: 1, // reaproveitada de a-valor-numerico-4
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
        id: 'd-9a4-06', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Qual é o valor numérico de <b>4x + 7</b> para <b>x = 5</b>?</p>',
        alternativas: ['16', '20', '52', '27'],
        correta: 3,
        resolucao: [
          '4x quer dizer 4 · x: 4 · 5 = 20.',
          '20 + 7 = 27.',
          ok('D) 27')
        ],
        erros: { 0: 'Quem marcou A somou tudo: 4 + 5 + 7.', 1: 'Quem marcou B esqueceu o + 7.', 2: 'Quem marcou C escreveu o 5 ao lado do 4, formando 45, e somou 7.' }
      },
      {
        id: 'd-9a4-07', tipo: 'pratica', nivel: 1,
        enunciado: '<p>O perímetro de um retângulo de lados <b>a</b> e <b>b</b> é <b>2a + 2b</b>.</p>' + retangulo(7, 3, 25, 'a = 7 cm', 'b = 3 cm') + '<p>Qual é o perímetro desse retângulo?</p>',
        alternativas: ['10 cm', '20 cm', '17 cm', '21 cm'],
        correta: 1,
        resolucao: [
          'Trocamos as letras: 2 · 7 + 2 · 3.',
          '14 + 6 = 20.',
          'Conferindo pela soma dos 4 lados: 7 + 3 + 7 + 3 = 20.',
          ok('B) 20 cm')
        ],
        erros: { 0: 'Quem marcou A somou só dois lados: 7 + 3.', 2: 'Quem marcou C multiplicou só o a por 2: 14 + 3.', 3: 'Quem marcou D calculou a área: 7 · 3.' }
      },
      {
        id: 'd-9a4-08', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Calcule o valor de <b>a² + b</b> para <b>a = 4</b> e <b>b = 5</b>.</p>',
        alternativas: ['21', '13', '81', '9'],
        correta: 0,
        resolucao: [
          'a² = 4² = 4 · 4 = 16.',
          '16 + 5 = 21.',
          ok('A) 21')
        ],
        erros: { 1: 'Quem marcou B calculou a² como 2 · a: 8 + 5.', 2: 'Quem marcou C somou antes de elevar ao quadrado: (4 + 5)².', 3: 'Quem marcou D esqueceu o quadrado: 4 + 5.' }
      },
      {
        id: 'd-9a4-09', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Na feira, Seu Chico vende tomate a R$ 4,00 o quilo e cobra R$ 0,50 pela sacola. O preço de <b>x</b> quilos, com a sacola, é <b>4x + 0,50</b> reais.</p><p>Quanto se paga por 3 kg?</p>',
        alternativas: ['R$ 7,50', 'R$ 12,00', 'R$ 14,00', 'R$ 12,50'],
        correta: 3,
        resolucao: [
          'Trocamos x por 3: 4 · 3 + 0,50.',
          'Primeiro a multiplicação: 4 · 3 = 12. Depois a soma: 12 + 0,50 = 12,50.',
          ok('D) R$ 12,50')
        ],
        erros: { 0: 'Quem marcou A somou tudo: 4 + 3 + 0,50.', 1: 'Quem marcou B esqueceu a sacola.', 2: 'Quem marcou C somou antes de multiplicar: 4 · (3 + 0,50) = 14.' }
      },
      {
        id: 'd-9a4-10', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Qual é o valor de <b>3(x + 2)</b> para <b>x = 5</b>?</p>',
        alternativas: ['17', '21', '30', '10'],
        correta: 1,
        resolucao: [
          'Trocamos x por 5: 3 · (5 + 2).',
          'Primeiro os parênteses: 5 + 2 = 7. Depois: 3 · 7 = 21.',
          ok('B) 21')
        ],
        erros: { 0: 'Quem marcou A esqueceu de multiplicar o 2 por 3: 3 · 5 + 2.', 2: 'Quem marcou C multiplicou tudo: 3 · 5 · 2.', 3: 'Quem marcou D somou tudo: 3 + 5 + 2.' }
      },
      {
        id: 'd-9a4-11', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Qual é o valor de <b>10 ' + M + ' 2y</b> para <b>y = ' + M + '3</b>?</p>',
        alternativas: ['4', M + '24', '16', '5'],
        correta: 2,
        resolucao: [
          'Trocamos y por (' + M + '3), com parênteses: 10 ' + M + ' 2 · (' + M + '3).',
          'Primeiro a multiplicação: 2 · (' + M + '3) = ' + M + '6.',
          '10 ' + M + ' (' + M + '6) = 10 + 6 = 16 (subtrair um negativo é somar).',
          ok('C) 16')
        ],
        erros: { 0: 'Quem marcou A esqueceu o sinal de y: 10 ' + M + ' 6.', 1: 'Quem marcou B subtraiu antes de multiplicar: (10 ' + M + ' 2) · (' + M + '3).', 3: 'Quem marcou D somou o y em vez de multiplicar: 10 ' + M + ' 2 + (' + M + '3).' }
      },
      {
        id: 'd-9a4-12', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Calcule o valor de <b>x³ ' + M + ' x</b> para <b>x = 3</b>.</p>',
        alternativas: ['24', '6', '27', '30'],
        correta: 0,
        resolucao: [
          'x³ = 3 · 3 · 3 = 27 (três fatores iguais a 3, e não 3 · 3).',
          '27 ' + M + ' 3 = 24.',
          ok('A) 24')
        ],
        erros: { 1: 'Quem marcou B calculou x³ como 3 · x: 9 ' + M + ' 3.', 2: 'Quem marcou C esqueceu de subtrair o x.', 3: 'Quem marcou D somou o x em vez de subtrair.' }
      },
      {
        id: 'd-9a4-13', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Calcule o valor de <b>' + M + 'x² + 5</b> para <b>x = ' + M + '2</b>.</p><p><i>Lembre: em ' + M + 'x², só o x está elevado ao quadrado.</i></p>',
        alternativas: ['9', '1', '7', M + '9'],
        correta: 1,
        resolucao: [
          'Trocamos x por (' + M + '2): ' + M + '(' + M + '2)² + 5.',
          'Primeiro a potência: (' + M + '2)² = 4. O sinal de menos da frente continua: ' + M + '4.',
          M + '4 + 5 = 1.',
          ok('B) 1')
        ],
        erros: { 0: 'Quem marcou A calculou ' + M + 'x² como (' + M + 'x)² = (+2)² = 4: 4 + 5 = 9.', 2: 'Quem marcou C esqueceu o quadrado: ' + M + '(' + M + '2) + 5 = 7.', 3: 'Quem marcou D trocou o sinal do 5: ' + M + '4 ' + M + ' 5.' }
      },
      {
        id: 'd-9a4-14', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Calcule o valor de ' + fr('a', 'b') + ' + 1 para <b>a = 6</b> e <b>b = ' + M + '3</b>.</p>',
        alternativas: ['3', M + '3', M + '2', M + '1'],
        correta: 3,
        resolucao: [
          'Primeiro a divisão: 6 ÷ (' + M + '3) = ' + M + '2 (sinais diferentes: resultado negativo).',
          'Depois a soma: ' + M + '2 + 1 = ' + M + '1.',
          ok('D) ' + M + '1')
        ],
        erros: { 0: 'Quem marcou A esqueceu o sinal de b: 6 ÷ 3 + 1.', 1: 'Quem marcou B somou 1 ao denominador: 6 ÷ (' + M + '3 + 1).', 2: 'Quem marcou C esqueceu de somar 1.' }
      },
      {
        id: 'd-9a4-15', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Calcule o valor de <b>2a ' + M + ' 3b</b> para <b>a = ' + M + '1</b> e <b>b = ' + M + '4</b>.</p>',
        alternativas: ['10', M + '14', '14', M + '10'],
        correta: 0,
        resolucao: [
          '2a = 2 · (' + M + '1) = ' + M + '2.',
          '3b = 3 · (' + M + '4) = ' + M + '12; então ' + M + '3b = +12.',
          M + '2 + 12 = 10.',
          ok('A) 10')
        ],
        erros: { 1: 'Quem marcou B esqueceu o sinal de b: ' + M + '2 ' + M + ' 12.', 2: 'Quem marcou C esqueceu o sinal de a: 2 + 12.', 3: 'Quem marcou D esqueceu os dois sinais: 2 ' + M + ' 12.' }
      },
      {
        id: 'd-9a4-16', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Para converter graus Celsius (C) em graus Fahrenheit (F), usa-se a fórmula <b>F = 1,8C + 32</b>.</p><p>Num dia de 30 °C em Coreaú, quanto marcaria um termômetro em graus Fahrenheit?</p>',
        alternativas: ['54 °F', '63,8 °F', '86 °F', '111,6 °F'],
        correta: 2,
        resolucao: [
          'Trocamos C por 30: F = 1,8 · 30 + 32.',
          '1,8 · 30 = 54. Depois: 54 + 32 = 86.',
          ok('C) 86 °F')
        ],
        erros: { 0: 'Quem marcou A esqueceu o + 32.', 1: 'Quem marcou B somou tudo: 1,8 + 30 + 32.', 3: 'Quem marcou D somou antes de multiplicar: 1,8 · (30 + 32).' }
      },
      {
        id: 'd-9a4-17', tipo: 'pratica', nivel: 2,
        enunciado: '<p>O número de diagonais de um polígono de <b>n</b> lados é ' + fr('n(n ' + M + ' 3)', '2') + '.</p><p>Quantas diagonais tem um octógono (8 lados)?</p>',
        alternativas: ['40', '5', '28', '20'],
        correta: 3,
        resolucao: [
          'Trocamos n por 8: ' + fr('8 · (8 ' + M + ' 3)', '2') + '.',
          '8 ' + M + ' 3 = 5; 8 · 5 = 40; 40 ÷ 2 = 20.',
          ok('D) 20')
        ],
        erros: { 0: 'Quem marcou A esqueceu de dividir por 2.', 1: 'Quem marcou B calculou só n ' + M + ' 3.', 2: 'Quem marcou C usou n ' + M + ' 1 no lugar de n ' + M + ' 3: 8 · 7 ÷ 2.' }
      },
      {
        id: 'd-9a4-18', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Calcule o valor de <b>x² + 2x + 1</b> para <b>x = ' + M + '3</b>.</p>',
        alternativas: ['16', '4', M + '14', '10'],
        correta: 1,
        resolucao: [
          '(' + M + '3)² = (' + M + '3) · (' + M + '3) = 9.',
          '2x = 2 · (' + M + '3) = ' + M + '6.',
          '9 ' + M + ' 6 + 1 = 4.',
          ok('B) 4')
        ],
        erros: { 0: 'Quem marcou A esqueceu que 2 · (' + M + '3) é negativo: 9 + 6 + 1.', 2: 'Quem marcou C calculou ' + M + '3² = ' + M + '9: ' + M + '9 ' + M + ' 6 + 1.', 3: 'Quem marcou D esqueceu o termo 2x: 9 + 1.' }
      },
      {
        id: 'd-9a4-19', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Calcule o valor de ' + fr('x', '2') + ' + ' + fr('x', '3') + ' para <b>x = 6</b>.</p>',
        alternativas: ['2,4', '1,2', '5', '3'],
        correta: 2,
        resolucao: [
          'Trocamos x por 6 nas duas frações: ' + fr('6', '2') + ' + ' + fr('6', '3') + '.',
          '6 ÷ 2 = 3 e 6 ÷ 3 = 2. Então 3 + 2 = 5.',
          ok('C) 5')
        ],
        erros: { 0: 'Quem marcou A somou numeradores e denominadores: (6 + 6) ÷ (2 + 3).', 1: 'Quem marcou B somou só os denominadores: 6 ÷ (2 + 3).', 3: 'Quem marcou D calculou só a primeira fração.' }
      },
      {
        id: 'd-9a4-20', tipo: 'pratica', nivel: 3, // reaproveitada de a-valor-numerico-7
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
        id: 'd-9a4-21', tipo: 'pratica', nivel: 3, // reaproveitada de a-valor-numerico-8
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
      },
      {
        id: 'd-9a4-22', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Calcule o valor de <b>4x² ' + M + ' 2x</b> para <b>x = </b>' + fr('1', '2') + '.</p>',
        alternativas: ['3', '1', '0', '2'],
        correta: 2,
        resolucao: [
          'x² = ' + fr('1', '2') + ' · ' + fr('1', '2') + ' = ' + fr('1', '4') + '. Então 4x² = 4 · ' + fr('1', '4') + ' = 1.',
          '2x = 2 · ' + fr('1', '2') + ' = 1.',
          '1 ' + M + ' 1 = 0.',
          ok('C) 0')
        ],
        erros: { 0: 'Quem marcou A elevou 4x ao quadrado: (4 · ' + fr('1', '2') + ')² ' + M + ' 1 = 4 ' + M + ' 1.', 1: 'Quem marcou B esqueceu de elevar x ao quadrado: 4 · ' + fr('1', '2') + ' ' + M + ' 1 = 1.', 3: 'Quem marcou D somou 2x em vez de subtrair: 1 + 1.' }
      },
      {
        id: 'd-9a4-23', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Calcule o valor de <b>a² ' + M + ' 2ab + b²</b> para <b>a = 7</b> e <b>b = 5</b>.</p>',
        alternativas: ['74', '4', '39', '144'],
        correta: 1,
        resolucao: [
          'a² = 49, b² = 25 e 2ab = 2 · 7 · 5 = 70.',
          '49 ' + M + ' 70 + 25 = 4.',
          'Atalho: a² ' + M + ' 2ab + b² = (a ' + M + ' b)² = (7 ' + M + ' 5)² = 2² = 4.',
          ok('B) 4')
        ],
        erros: { 0: 'Quem marcou A calculou só a² + b² e esqueceu o ' + M + '2ab.', 2: 'Quem marcou C esqueceu o 2 de 2ab: 49 ' + M + ' 35 + 25.', 3: 'Quem marcou D calculou (a + b)² = 12².' }
      },
      {
        id: 'd-9a4-24', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Calcule o valor de <b>x²y ' + M + ' xy²</b> para <b>x = ' + M + '1</b> e <b>y = 2</b>.</p>',
        alternativas: [M + '2', '2', M + '6', '6'],
        correta: 3,
        resolucao: [
          'x²y = (' + M + '1)² · 2 = 1 · 2 = 2.',
          'xy² = (' + M + '1) · 2² = (' + M + '1) · 4 = ' + M + '4.',
          '2 ' + M + ' (' + M + '4) = 2 + 4 = 6.',
          ok('D) 6')
        ],
        erros: { 0: 'Quem marcou A esqueceu que xy² é negativo: 2 ' + M + ' 4.', 1: 'Quem marcou B calculou (' + M + '1)² = ' + M + '1: ' + M + '2 ' + M + ' (' + M + '4) = 2.', 2: 'Quem marcou C errou os dois sinais: ' + M + '2 ' + M + ' 4.' }
      },
      {
        id: 'd-9a4-25', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Qual é o valor de ' + fr('2x + 6', 'x ' + M + ' 1') + ' para <b>x = ' + M + '3</b>?</p>',
        alternativas: ['0', 'Não existe', M + '3', '3'],
        correta: 0,
        resolucao: [
          'Numerador: 2 · (' + M + '3) + 6 = ' + M + '6 + 6 = 0.',
          'Denominador: ' + M + '3 ' + M + ' 1 = ' + M + '4, que não é zero.',
          '0 ÷ (' + M + '4) = 0. Zero dividido por um número diferente de zero dá zero.',
          ok('A) 0')
        ],
        erros: { 1: 'Quem marcou B se confundiu: a fração não existe quando o <b>denominador</b> é zero. Aqui o zero está no numerador.', 2: 'Quem marcou C errou o sinal de 2x: (6 + 6) ÷ (' + M + '4).', 3: 'Quem marcou D errou os dois sinais: (6 + 6) ÷ (3 + 1).' }
      }
    ]);

  /* ===================================================================== 9A6 */
  lista('9A6', 'Montar o sistema de um problema', [8, 9], 'Função afim (1º grau)',
    'Identificar o sistema de equações do 1º grau que expressa um problema (texto, tabela ou figura).',
    [
      {
        id: 'd-9a6-01', tipo: 'exemplo', nivel: 1, // reaproveitada de a-sistemas-1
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
        id: 'd-9a6-02', tipo: 'exemplo', nivel: 2,
        enunciado: '<p>No sítio de Seu Antônio há patos e cabras. Ao todo, são 30 cabeças e 80 patas.</p><p>Sendo <b>p</b> o número de patos e <b>c</b> o de cabras, qual sistema representa a situação?</p>',
        alternativas: ['p + c = 30<br>2p + 4c = 80', 'p + c = 80<br>2p + 4c = 30', 'p + c = 30<br>4p + 2c = 80', 'p + c = 30<br>p + 4c = 80'],
        correta: 0,
        resolucao: [
          'Cada animal tem uma cabeça: p + c = 30.',
          'Cada pato tem 2 patas (2p) e cada cabra tem 4 (4c): 2p + 4c = 80.',
          'As duas condições valem ao mesmo tempo: é um sistema.',
          'Resolvendo, são 20 patos e 10 cabras: 40 + 40 = 80 patas.',
          ok('A) p + c = 30 e 2p + 4c = 80')
        ],
        erros: { 1: 'Quem marcou B trocou os totais de cabeças e de patas.', 2: 'Quem marcou C trocou as patas: o pato tem 2 e a cabra tem 4.', 3: 'Quem marcou D esqueceu que o pato tem 2 patas.' }
      },
      {
        id: 'd-9a6-03', tipo: 'exemplo', nivel: 2,
        enunciado: '<p>A tabela mostra dois pedidos na cantina da escola.</p><table><tr><th>Pedido</th><th>Sucos</th><th>Pastéis</th><th>Total</th></tr><tr><td>1º</td><td>2</td><td>3</td><td>R$ 13,00</td></tr><tr><td>2º</td><td>1</td><td>2</td><td>R$ 8,00</td></tr></table><p>Sendo <b>s</b> o preço do suco e <b>p</b> o do pastel, qual sistema representa os pedidos?</p>',
        alternativas: ['3s + 2p = 13<br>s + 2p = 8', '2s + 3p = 13<br>s + 2p = 8', '2s + 3p = 8<br>s + 2p = 13', 's + p = 13<br>s + p = 8'],
        correta: 1,
        resolucao: [
          'Cada linha da tabela vira uma equação: quantidade vezes preço, somando tudo, dá o total.',
          '1º pedido: 2 sucos (2s) e 3 pastéis (3p) custam 13: 2s + 3p = 13.',
          '2º pedido: 1 suco (s) e 2 pastéis (2p) custam 8: s + 2p = 8.',
          'Resolvendo, o suco custa R$ 2,00 e o pastel, R$ 3,00 (2 · 2 + 3 · 3 = 13 e 2 + 2 · 3 = 8).',
          ok('B) 2s + 3p = 13 e s + 2p = 8')
        ],
        erros: { 0: 'Quem marcou A trocou as quantidades de suco e de pastel do 1º pedido.', 2: 'Quem marcou C trocou os totais dos dois pedidos.', 3: 'Quem marcou D ignorou as quantidades.' }
      },
      {
        id: 'd-9a6-04', tipo: 'pratica', nivel: 1,
        enunciado: '<p>A soma de dois números, x e y, é 15, e a diferença x ' + M + ' y é 3.</p><p>Qual sistema representa essa situação?</p>',
        alternativas: ['x + y = 3<br>x ' + M + ' y = 15', 'x · y = 15<br>x ' + M + ' y = 3', 'x + y = 15<br>x ' + M + ' y = 3', 'x + y = 15<br>x + y = 3'],
        correta: 2,
        resolucao: [
          'Soma é o resultado da adição: x + y = 15.',
          'Diferença é o resultado da subtração: x ' + M + ' y = 3.',
          'Resolvendo, os números são x = 9 e y = 6.',
          ok('C) x + y = 15 e x ' + M + ' y = 3')
        ],
        erros: { 0: 'Quem marcou A trocou os valores da soma e da diferença.', 1: 'Quem marcou B usou multiplicação, mas soma é adição.', 3: 'Quem marcou D usou adição nas duas equações.' }
      },
      {
        id: 'd-9a6-05', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Ana tem 5 anos a mais que Bia. Somando as idades, as duas têm 27 anos.</p><p>Sendo <b>a</b> a idade de Ana e <b>b</b> a de Bia, qual sistema representa a situação?</p>',
        alternativas: ['b = a + 5<br>a + b = 27', 'a = b + 5<br>a + b = 27', 'a = 5b<br>a + b = 27', 'a = b + 5<br>a ' + M + ' b = 27'],
        correta: 1,
        resolucao: [
          'Ana é 5 anos mais velha: a idade de Ana é a de Bia mais 5: a = b + 5.',
          'A soma das idades é 27: a + b = 27.',
          'Resolvendo: Bia tem 11 anos e Ana, 16.',
          ok('B) a = b + 5 e a + b = 27')
        ],
        erros: { 0: 'Quem marcou A colocou os 5 anos a mais em Bia.', 2: 'Quem marcou C confundiu "5 anos a mais" com "5 vezes".', 3: 'Quem marcou D usou a diferença, mas o problema fala da soma das idades.' }
      },
      {
        id: 'd-9a6-06', tipo: 'pratica', nivel: 1,
        enunciado: '<p>O comprimento <b>x</b> de um retângulo é o dobro da largura <b>y</b>, e o perímetro é 36 cm.</p>' + retangulo(12, 6, 15, 'x', 'y') + '<p>Qual sistema representa a situação?</p>',
        alternativas: ['y = 2x<br>2x + 2y = 36', 'x = 2y<br>x + y = 36', 'x = 2y<br>2x + 2y = 36', 'x = 2y<br>x · y = 36'],
        correta: 2,
        resolucao: [
          '"O comprimento é o dobro da largura": x = 2y.',
          'O perímetro é a soma dos 4 lados: x + y + x + y = 2x + 2y = 36.',
          'Resolvendo: y = 6 cm e x = 12 cm.',
          ok('C) x = 2y e 2x + 2y = 36')
        ],
        erros: { 0: 'Quem marcou A trocou: quem é o dobro é o comprimento.', 1: 'Quem marcou B somou só dois lados.', 3: 'Quem marcou D usou x · y, que é a área, e não o perímetro.' }
      },
      {
        id: 'd-9a6-07', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Um cachorro-quente e um refrigerante custam juntos R$ 9,00. O cachorro-quente custa R$ 3,00 a mais que o refrigerante.</p><p>Sendo <b>q</b> o preço do cachorro-quente e <b>r</b> o do refrigerante, qual é o sistema?</p>',
        alternativas: ['q + r = 9<br>r ' + M + ' q = 3', 'q + r = 3<br>q ' + M + ' r = 9', 'q + r = 9<br>q = 3r', 'q + r = 9<br>q ' + M + ' r = 3'],
        correta: 3,
        resolucao: [
          'Juntos custam 9: q + r = 9.',
          'O cachorro-quente custa 3 a mais: a diferença q ' + M + ' r é 3.',
          'Resolvendo: o cachorro-quente custa R$ 6,00 e o refrigerante, R$ 3,00.',
          ok('D) q + r = 9 e q ' + M + ' r = 3')
        ],
        erros: { 0: 'Quem marcou A inverteu a diferença: assim o refrigerante seria o mais caro.', 1: 'Quem marcou B trocou os valores da soma e da diferença.', 2: 'Quem marcou C confundiu "3 reais a mais" com "3 vezes".' }
      },
      {
        id: 'd-9a6-08', tipo: 'pratica', nivel: 1,
        enunciado: '<p>O dobro de um número <b>x</b> mais o triplo de outro número <b>y</b> é igual a 31. A diferença x ' + M + ' y é 3.</p><p>Qual sistema traduz essas frases?</p>',
        alternativas: ['2x + 3y = 31<br>x ' + M + ' y = 3', '3x + 2y = 31<br>x ' + M + ' y = 3', 'x² + y³ = 31<br>x ' + M + ' y = 3', '2x + 3y = 3<br>x ' + M + ' y = 31'],
        correta: 0,
        resolucao: [
          '"O dobro de x" é 2x, e "o triplo de y" é 3y: 2x + 3y = 31.',
          '"A diferença x ' + M + ' y é 3": x ' + M + ' y = 3.',
          'Resolvendo: x = 8 e y = 5.',
          ok('A) 2x + 3y = 31 e x ' + M + ' y = 3')
        ],
        erros: { 1: 'Quem marcou B trocou o dobro com o triplo.', 2: 'Quem marcou C confundiu dobro com quadrado e triplo com cubo.', 3: 'Quem marcou D trocou os resultados das duas frases.' }
      },
      {
        id: 'd-9a6-09', tipo: 'pratica', nivel: 1,
        enunciado: '<p>No 9º ano B há 30 alunos. O número de meninas é 6 a mais que o de meninos.</p><p>Uma equação do sistema é <b>m + h = 30</b> (m: meninas; h: meninos). Qual é a outra equação?</p>',
        alternativas: ['h = m + 6', 'm = h + 6', 'm + h = 6', 'm = 6h'],
        correta: 1,
        resolucao: [
          'As meninas são 6 a mais: o número de meninas é o número de meninos mais 6.',
          'Equação: m = h + 6.',
          'Com m + h = 30, a turma tem 12 meninos e 18 meninas.',
          ok('B) m = h + 6')
        ],
        erros: { 0: 'Quem marcou A colocou os 6 a mais nos meninos.', 2: 'Quem marcou C usou o 6 como soma, mas ele é a diferença.', 3: 'Quem marcou D confundiu "6 a mais" com "6 vezes".' }
      },
      {
        id: 'd-9a6-10', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Na figura, os ângulos <b>x</b> e <b>y</b> juntos formam um ângulo raso (180°), e x é o triplo de y.</p>' + anguloRaso() + '<p>Qual sistema representa a situação?</p>',
        alternativas: ['x + y = 180<br>y = 3x', 'x + y = 90<br>x = 3y', 'x + y = 180<br>x = y + 3', 'x + y = 180<br>x = 3y'],
        correta: 3,
        resolucao: [
          'O ângulo raso mede 180°: x + y = 180.',
          'x é o triplo de y: x = 3y.',
          'Resolvendo: 3y + y = 180, então y = 45° e x = 135°.',
          ok('D) x + y = 180 e x = 3y')
        ],
        erros: { 0: 'Quem marcou A trocou: é x que é o triplo de y.', 1: 'Quem marcou B usou 90°, que é o ângulo reto. O ângulo raso mede 180°.', 2: 'Quem marcou C confundiu "triplo" com "3 a mais".' }
      },
      {
        id: 'd-9a6-11', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Num tanque de criação há 120 peixes, entre tilápias e tambaquis. O número de tilápias é o triplo do número de tambaquis.</p><p>Sendo <b>t</b> as tilápias e <b>b</b> os tambaquis, qual é o sistema?</p>',
        alternativas: ['t + b = 120<br>t = 3b', 't + b = 120<br>b = 3t', 't = b + 3<br>t + b = 120', 't + b = 120<br>3t + b = 120'],
        correta: 0,
        resolucao: [
          'Total de peixes: t + b = 120.',
          'As tilápias são o triplo dos tambaquis: t = 3b.',
          'Resolvendo: 3b + b = 120, então b = 30 tambaquis e t = 90 tilápias.',
          ok('A) t + b = 120 e t = 3b')
        ],
        erros: { 1: 'Quem marcou B trocou: quem é o triplo são as tilápias.', 2: 'Quem marcou C confundiu "triplo" com "3 a mais".', 3: 'Quem marcou D multiplicou as tilápias por 3 e usou o total de novo.' }
      },
      {
        id: 'd-9a6-12', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Qual situação pode ser representada pelo sistema abaixo?</p><p><b>x + y = 20</b><br><b>x = y + 4</b></p>',
        alternativas: [
          'Dois irmãos têm juntos 20 anos, e o mais velho tem o quádruplo da idade do outro.',
          'Dois irmãos têm juntos 4 anos, e o mais velho tem 20 anos a mais que o outro.',
          'Dois irmãos têm juntos 20 anos, e o mais velho tem 4 anos a mais que o outro.',
          'A diferença das idades de dois irmãos é 20 anos, e o mais velho tem 4 anos a mais que o outro.'
        ],
        correta: 2,
        resolucao: [
          'x + y = 20: a soma de dois valores é 20.',
          'x = y + 4: um valor é o outro mais 4, ou seja, 4 a mais.',
          'Só a alternativa C diz as duas coisas: juntos 20 anos e 4 anos a mais. (As idades são 12 e 8 anos.)',
          ok('C) juntos 20 anos, e o mais velho tem 4 anos a mais')
        ],
        erros: { 0: 'Quem marcou A confundiu "4 a mais" com "4 vezes" (quádruplo).', 1: 'Quem marcou B trocou os números 20 e 4.', 3: 'Quem marcou D trocou a soma pela diferença.' }
      },
      {
        id: 'd-9a6-13', tipo: 'pratica', nivel: 2,
        enunciado: '<p>As duas balanças estão em equilíbrio. Cada melancia tem massa <b>m</b> e cada abacaxi, massa <b>a</b> (em kg).</p><p>Balança 1:</p>' + balancaFrutas(['m', 'a'], [7]) + '<p>Balança 2:</p>' + balancaFrutas(['m'], ['a', 'a', 1]) + '<p>Qual sistema representa as balanças?</p>',
        alternativas: ['m + a = 7<br>m = 2a + 1', 'm + a = 7<br>m + 1 = 2a', 'm + a = 7<br>m = 2a', 'm = a + 7<br>m = 2a + 1'],
        correta: 0,
        resolucao: [
          'Balança 1: uma melancia e um abacaxi equilibram 7 kg: m + a = 7.',
          'Balança 2: uma melancia equilibra dois abacaxis e mais 1 kg: m = 2a + 1.',
          'Resolvendo: a = 2 kg e m = 5 kg (5 + 2 = 7 e 2 · 2 + 1 = 5).',
          ok('A) m + a = 7 e m = 2a + 1')
        ],
        erros: { 1: 'Quem marcou B passou o peso de 1 kg para o prato errado.', 2: 'Quem marcou C esqueceu o peso de 1 kg da balança 2.', 3: 'Quem marcou D leu a balança 1 como se a melancia equilibrasse o abacaxi e os 7 kg.' }
      },
      {
        id: 'd-9a6-14', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Um time jogou 10 partidas e não perdeu nenhuma. Cada vitória vale 3 pontos e cada empate, 1 ponto. O time somou 22 pontos.</p><p>Sendo <b>v</b> as vitórias e <b>e</b> os empates, qual é o sistema?</p>',
        alternativas: ['v + e = 22<br>3v + e = 10', 'v + e = 10<br>3v + e = 22', 'v + e = 10<br>v + 3e = 22', 'v + e = 10<br>3v = 22'],
        correta: 1,
        resolucao: [
          'Partidas: como não houve derrota, cada jogo foi vitória ou empate: v + e = 10.',
          'Pontos: 3 por vitória (3v) e 1 por empate (e): 3v + e = 22.',
          'Resolvendo: 6 vitórias e 4 empates (18 + 4 = 22 pontos).',
          ok('B) v + e = 10 e 3v + e = 22')
        ],
        erros: { 0: 'Quem marcou A trocou o número de partidas com o de pontos.', 2: 'Quem marcou C deu 3 pontos para o empate e 1 para a vitória.', 3: 'Quem marcou D esqueceu os pontos dos empates.' }
      },
      {
        id: 'd-9a6-15', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Para alugar uma bicicleta, a loja A cobra R$ 12,00 fixos mais R$ 2,00 por hora. A loja B cobra R$ 5,00 por hora.</p><p>Qual sistema permite descobrir o tempo <b>x</b> (em horas) em que o preço <b>y</b> é o mesmo nas duas lojas?</p>',
        alternativas: ['y = 14x<br>y = 5x', 'y = 2 + 12x<br>y = 5x', 'y = 12 + 2x<br>y = 5 + x', 'y = 12 + 2x<br>y = 5x'],
        correta: 3,
        resolucao: [
          'Loja A: 12 fixos mais 2 por hora: y = 12 + 2x.',
          'Loja B: 5 por hora: y = 5x.',
          'Resolvendo: 12 + 2x = 5x, então x = 4 horas (as duas cobram R$ 20,00).',
          ok('D) y = 12 + 2x e y = 5x')
        ],
        erros: { 0: 'Quem marcou A somou 12 + 2 e multiplicou tudo pelas horas.', 1: 'Quem marcou B trocou o valor fixo com o valor por hora.', 2: 'Quem marcou C errou a loja B: ela cobra 5 por hora, sem valor fixo.' }
      },
      {
        id: 'd-9a6-16', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Um triângulo isósceles tem dois lados iguais de medida <b>x</b> e base <b>y</b>. O perímetro é 32 cm, e a base mede 4 cm a menos que cada um dos outros lados.</p>' + trianguloIsosceles() + '<p>Qual é o sistema?</p>',
        alternativas: ['x + y = 32<br>y = x ' + M + ' 4', '2x + y = 32<br>y = x ' + M + ' 4', '2x + y = 32<br>x = y ' + M + ' 4', 'x + 2y = 32<br>y = x ' + M + ' 4'],
        correta: 1,
        resolucao: [
          'Perímetro: x + x + y = 2x + y = 32.',
          'A base tem 4 cm a menos que x: y = x ' + M + ' 4.',
          'Resolvendo: 2x + x ' + M + ' 4 = 32, então x = 12 cm e y = 8 cm.',
          ok('B) 2x + y = 32 e y = x ' + M + ' 4')
        ],
        erros: { 0: 'Quem marcou A contou só um dos lados iguais.', 2: 'Quem marcou C inverteu: assim a base seria maior que os outros lados.', 3: 'Quem marcou D contou a base duas vezes, e não os lados iguais.' }
      },
      {
        id: 'd-9a6-17', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Numa gincana de 20 perguntas, cada acerto vale 5 pontos e cada erro tira 2 pontos. Clara respondeu todas e fez 72 pontos.</p><p>Sendo <b>a</b> os acertos e <b>e</b> os erros, qual é o sistema?</p>',
        alternativas: ['a + e = 20<br>5a + 2e = 72', 'a + e = 72<br>5a ' + M + ' 2e = 20', 'a + e = 20<br>5a ' + M + ' 2e = 72', 'a ' + M + ' e = 20<br>5a ' + M + ' 2e = 72'],
        correta: 2,
        resolucao: [
          'Clara respondeu as 20 perguntas: a + e = 20.',
          'Ganha 5 por acerto (5a) e perde 2 por erro (' + M + '2e): 5a ' + M + ' 2e = 72.',
          'Resolvendo: 16 acertos e 4 erros (80 ' + M + ' 8 = 72).',
          ok('C) a + e = 20 e 5a ' + M + ' 2e = 72')
        ],
        erros: { 0: 'Quem marcou A somou os pontos dos erros, mas eles tiram pontos.', 1: 'Quem marcou B trocou o número de perguntas com o de pontos.', 3: 'Quem marcou D subtraiu os erros na contagem de perguntas, mas acertos e erros, juntos, são 20.' }
      },
      {
        id: 'd-9a6-18', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Na colheita de feijão, Zeca encheu 3 sacos a mais que o dobro dos sacos de Tião. Juntos, encheram 39 sacos.</p><p>Sendo <b>z</b> os sacos de Zeca e <b>t</b> os de Tião, qual é o sistema?</p>',
        alternativas: ['z + t = 39<br>z = 2t + 3', 'z + t = 39<br>t = 2z + 3', 'z + t = 39<br>z = 2(t + 3)', 'z + t = 39<br>z = 3t + 2'],
        correta: 0,
        resolucao: [
          '"O dobro dos sacos de Tião" é 2t; "3 a mais que isso" é 2t + 3: z = 2t + 3.',
          'Juntos: z + t = 39.',
          'Resolvendo: 2t + 3 + t = 39, então t = 12 e z = 27.',
          ok('A) z + t = 39 e z = 2t + 3')
        ],
        erros: { 1: 'Quem marcou B trocou Zeca com Tião.', 2: 'Quem marcou C somou 3 antes de dobrar: 2(t + 3) = 2t + 6.', 3: 'Quem marcou D trocou o 2 com o 3.' }
      },
      {
        id: 'd-9a6-19', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Problema: "Numa estante há 45 livros, entre romances (r) e gibis (g). Há o dobro de gibis em relação aos romances."</p><p>Rafa escreveu: <b>g + r = 45</b> e <b>r = 2g</b>. O que é correto dizer?</p>',
        alternativas: ['O sistema de Rafa está certo.', 'A 2ª equação está errada: deveria ser g = 2r.', 'A 1ª equação está errada: deveria ser g ' + M + ' r = 45.', 'A 2ª equação está errada: deveria ser g = r + 2.'],
        correta: 1,
        resolucao: [
          '"Há o dobro de gibis": o número de gibis é 2 vezes o de romances: g = 2r.',
          'Rafa escreveu r = 2g, que diria que há o dobro de romances.',
          'A 1ª equação está certa: são 45 livros ao todo. Resolvendo: r = 15 e g = 30.',
          ok('B) A 2ª equação está errada: deveria ser g = 2r.')
        ],
        erros: { 0: 'Quem marcou A não percebeu que r = 2g diz que os romances são o dobro.', 2: 'Quem marcou C mexeu na equação certa: o total de livros é a soma g + r.', 3: 'Quem marcou D confundiu "o dobro" com "2 a mais".' }
      },
      {
        id: 'd-9a6-20', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Hoje, a soma das idades de Seu João e de seu filho é 50 anos. Daqui a 5 anos, a idade do pai será o dobro da idade do filho.</p><p>Sendo <b>p</b> e <b>f</b> as idades de hoje, qual é o sistema?</p>',
        alternativas: ['p + f = 50<br>p = 2f', 'p + f = 50<br>p + 5 = 2f', 'p + f = 60<br>p = 2f', 'p + f = 50<br>p + 5 = 2(f + 5)'],
        correta: 3,
        resolucao: [
          'Hoje: p + f = 50.',
          'Daqui a 5 anos, <b>os dois</b> terão 5 anos a mais: p + 5 e f + 5.',
          'O pai terá o dobro do filho: p + 5 = 2(f + 5).',
          'Resolvendo: f = 15 e p = 35. Daqui a 5 anos: 40 = 2 · 20.',
          ok('D) p + f = 50 e p + 5 = 2(f + 5)')
        ],
        erros: { 0: 'Quem marcou A usou o dobro hoje, mas o dobro é daqui a 5 anos.', 1: 'Quem marcou B esqueceu que o filho também fica 5 anos mais velho.', 2: 'Quem marcou C misturou a soma futura (60) com o dobro de hoje.' }
      },
      {
        id: 'd-9a6-21', tipo: 'pratica', nivel: 3,
        enunciado: '<p>O gráfico mostra as duas retas de um sistema: uma contínua e uma tracejada.</p>' + malha({ x0: -1, x1: 5, y0: -1, y1: 8, retas: [[1, 2], [-2, 8, true]], pontos: [[2, 4]] }) + '<p>Qual é o sistema?</p>',
        alternativas: ['y = x + 2<br>y = ' + M + 'x + 8', 'y = x + 2<br>y = 2x + 8', 'y = x + 2<br>y = ' + M + '2x + 8', 'y = 2x + 2<br>y = ' + M + '2x + 8'],
        correta: 2,
        resolucao: [
          'Reta contínua: passa por (0; 2) e sobe 1 a cada 1 para a direita: y = x + 2.',
          'Reta tracejada: passa por (0; 8) e desce 2 a cada 1 para a direita: y = ' + M + '2x + 8.',
          'Conferindo no ponto marcado (2; 4): 2 + 2 = 4 e ' + M + '4 + 8 = 4.',
          ok('C) y = x + 2 e y = ' + M + '2x + 8')
        ],
        erros: { 0: 'Quem marcou A errou a inclinação da reta tracejada: ela desce 2, e não 1, a cada 1 para a direita.', 1: 'Quem marcou B errou o sinal: a reta tracejada desce.', 3: 'Quem marcou D errou a inclinação da reta contínua: ela sobe 1, e não 2, a cada 1 para a direita.' }
      },
      {
        id: 'd-9a6-22', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Num quintal há 70 aves, entre galinhas (g) e patos (p). O número de patos é 10 a mais que a metade do número de galinhas.</p><p>Qual é o sistema?</p>',
        alternativas: ['g + p = 70<br>p = ' + fr('g', '2') + ' + 10', 'g + p = 70<br>p = ' + fr('g + 10', '2'), 'g + p = 70<br>g = ' + fr('p', '2') + ' + 10', 'g + p = 70<br>p = 2g + 10'],
        correta: 0,
        resolucao: [
          '"A metade do número de galinhas" é ' + fr('g', '2') + '; "10 a mais que isso": p = ' + fr('g', '2') + ' + 10.',
          'Total de aves: g + p = 70.',
          'Resolvendo: g + ' + fr('g', '2') + ' + 10 = 70, então g = 40 galinhas e p = 30 patos.',
          ok('A) g + p = 70 e p = ' + fr('g', '2') + ' + 10')
        ],
        erros: { 1: 'Quem marcou B somou 10 antes de dividir por 2.', 2: 'Quem marcou C trocou galinhas e patos.', 3: 'Quem marcou D usou o dobro, e não a metade.' }
      },
      {
        id: 'd-9a6-23', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Numa turma de 30 alunos, 60% dos meninos e 50% das meninas foram à excursão ao açude, num total de 17 alunos.</p><p>Sendo <b>h</b> os meninos e <b>m</b> as meninas, qual é o sistema?</p>',
        alternativas: ['h + m = 17<br>0,6h + 0,5m = 30', 'h + m = 30<br>0,6h + 0,5m = 17', 'h + m = 30<br>60h + 50m = 17', 'h + m = 30<br>0,5h + 0,6m = 17'],
        correta: 1,
        resolucao: [
          'Total da turma: h + m = 30.',
          '60% dos meninos é 0,6h, e 50% das meninas é 0,5m. Os que foram: 0,6h + 0,5m = 17.',
          'Resolvendo: 20 meninos e 10 meninas (12 + 5 = 17 foram à excursão).',
          ok('B) h + m = 30 e 0,6h + 0,5m = 17')
        ],
        erros: { 0: 'Quem marcou A trocou o total da turma com o total da excursão.', 2: 'Quem marcou C não transformou as porcentagens: 60% = 0,6.', 3: 'Quem marcou D trocou as porcentagens dos meninos e das meninas.' }
      },
      {
        id: 'd-9a6-24', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Um quadrado e um triângulo equilátero têm o mesmo perímetro. O lado do triângulo mede 2 cm a mais que o lado do quadrado.</p><p>Sendo <b>q</b> o lado do quadrado e <b>t</b> o lado do triângulo, qual é o sistema?</p>',
        alternativas: ['q = t<br>t = q + 2', '3q = 4t<br>t = q + 2', '4q = 3t<br>q = t + 2', '4q = 3t<br>t = q + 2'],
        correta: 3,
        resolucao: [
          'Perímetro do quadrado: 4q. Perímetro do triângulo equilátero: 3t. São iguais: 4q = 3t.',
          'O lado do triângulo tem 2 cm a mais: t = q + 2.',
          'Resolvendo: 4q = 3q + 6, então q = 6 cm e t = 8 cm (24 cm de perímetro cada um).',
          ok('D) 4q = 3t e t = q + 2')
        ],
        erros: { 0: 'Quem marcou A igualou os lados, mas são os perímetros que são iguais.', 1: 'Quem marcou B trocou o número de lados das figuras.', 2: 'Quem marcou C colocou os 2 cm a mais no quadrado.' }
      },
      {
        id: 'd-9a6-25', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Lia e Téo têm juntos R$ 80,00. Se Lia der R$ 10,00 a Téo, os dois ficarão com a mesma quantia.</p><p>Sendo <b>x</b> a quantia de Lia e <b>y</b> a de Téo, hoje, qual é o sistema?</p>',
        alternativas: ['x + y = 80<br>x ' + M + ' 10 = y', 'x + y = 80<br>x + 10 = y ' + M + ' 10', 'x + y = 80<br>x ' + M + ' 10 = y + 10', 'x + y = 80<br>x = y'],
        correta: 2,
        resolucao: [
          'Juntos: x + y = 80.',
          'Lia dá 10: fica com x ' + M + ' 10. Téo recebe 10: fica com y + 10.',
          'As quantias ficam iguais: x ' + M + ' 10 = y + 10.',
          'Resolvendo: x = 50 e y = 30. Depois da troca, os dois ficam com R$ 40,00.',
          ok('C) x + y = 80 e x ' + M + ' 10 = y + 10')
        ],
        erros: { 0: 'Quem marcou A esqueceu que Téo recebe os 10 reais.', 1: 'Quem marcou B inverteu: quem dá o dinheiro é Lia.', 3: 'Quem marcou D achou que os dois já têm a mesma quantia hoje.' }
      }
    ]);

  /* ===================================================================== 9A7 */
  lista('9A7', 'Resolver sistemas do 1º grau', [8, 9], 'Função afim (1º grau)',
    'Resolver situação-problema que envolva sistema de equações do 1º grau, pelos métodos da substituição, da adição ou pelo gráfico.',
    [
      {
        id: 'd-9a7-01', tipo: 'exemplo', nivel: 1,
        enunciado: '<p>Resolva o sistema pelo método da substituição:</p><p><b>y = 2x</b><br><b>x + y = 12</b></p><p>Qual é a solução (x; y)?</p>',
        alternativas: ['(8; 4)', '(4; 8)', '(6; 6)', '(3; 6)'],
        correta: 1,
        resolucao: [
          'A 1ª equação já diz quanto vale y: y = 2x.',
          'Substituímos y por 2x na 2ª equação: x + 2x = 12, então 3x = 12 e x = 4.',
          'Voltamos à 1ª equação: y = 2 · 4 = 8.',
          'Conferindo: 8 = 2 · 4 e 4 + 8 = 12.',
          ok('B) (4; 8)')
        ],
        erros: { 0: 'Quem marcou A trocou a ordem do par: primeiro vem o x.', 2: 'Quem marcou C pensou só na soma 12: em (6; 6), y não é o dobro de x.', 3: 'Quem marcou D pensou só em y = 2x: em (3; 6), a soma é 9.' }
      },
      {
        id: 'd-9a7-02', tipo: 'exemplo', nivel: 2, // reaproveitada de a-sistemas-2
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
        id: 'd-9a7-03', tipo: 'exemplo', nivel: 2, // reaproveitada de a-sistemas-7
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
        id: 'd-9a7-04', tipo: 'pratica', nivel: 1, // reaproveitada de a-sistemas-3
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
        id: 'd-9a7-05', tipo: 'pratica', nivel: 1, // reaproveitada de a-sistemas-4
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
        id: 'd-9a7-06', tipo: 'pratica', nivel: 1,
        enunciado: '<p>No sistema abaixo, qual é o valor de <b>x</b>?</p><p><b>x + y = 9</b><br><b>x = y + 1</b></p>',
        alternativas: ['4', '8', '10', '5'],
        correta: 3,
        resolucao: [
          'Substituímos x por y + 1 na 1ª equação: (y + 1) + y = 9.',
          '2y + 1 = 9, então 2y = 8 e y = 4.',
          'x = y + 1 = 4 + 1 = 5.',
          ok('D) 5')
        ],
        erros: { 0: 'Quem marcou A deu o valor de y.', 1: 'Quem marcou B fez 9 ' + M + ' 1 = 8 e parou.', 2: 'Quem marcou C fez 9 + 1 = 10.' }
      },
      {
        id: 'd-9a7-07', tipo: 'pratica', nivel: 1,
        enunciado: '<p>No 8º ano A há 35 alunos. O número de meninas é 5 a mais que o de meninos.</p><p>Quantas meninas há na turma?</p>',
        alternativas: ['20', '15', '30', '40'],
        correta: 0,
        resolucao: [
          'Sistema: m + h = 35 e m = h + 5 (m: meninas; h: meninos).',
          'Substituindo: (h + 5) + h = 35, então 2h = 30 e h = 15 meninos.',
          'm = 15 + 5 = 20 meninas. Conferindo: 20 + 15 = 35.',
          ok('A) 20')
        ],
        erros: { 1: 'Quem marcou B deu o número de meninos.', 2: 'Quem marcou C fez 35 ' + M + ' 5.', 3: 'Quem marcou D fez 35 + 5.' }
      },
      {
        id: 'd-9a7-08', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Na cantina, 1 suco e 1 pastel custam R$ 7,00. Já 2 sucos e 1 pastel custam R$ 10,00.</p><p>Quanto custa um suco?</p>',
        alternativas: ['R$ 3,50', 'R$ 4,00', 'R$ 5,00', 'R$ 3,00'],
        correta: 3,
        resolucao: [
          'Sistema: s + p = 7 e 2s + p = 10.',
          'A 2ª compra tem 1 suco a mais que a 1ª e custa 3 reais a mais. Subtraindo as equações: (2s + p) ' + M + ' (s + p) = 10 ' + M + ' 7, então s = 3.',
          'O pastel custa 7 ' + M + ' 3 = 4 reais.',
          ok('D) R$ 3,00')
        ],
        erros: { 0: 'Quem marcou A dividiu 7 por 2, como se suco e pastel custassem o mesmo.', 1: 'Quem marcou B deu o preço do pastel.', 2: 'Quem marcou C dividiu 10 por 2.' }
      },
      {
        id: 'd-9a7-09', tipo: 'pratica', nivel: 1,
        enunciado: '<p>As tabelas mostram alguns pares (x; y) que servem em cada equação.</p><p><b>x + y = 6</b></p>' + tabela([['x', 0, 1, 2, 3, 4], ['y', 6, 5, 4, 3, 2]]) + '<p><b>y = 2x</b></p>' + tabela([['x', 0, 1, 2, 3, 4], ['y', 0, 2, 4, 6, 8]]) + '<p>Qual é a solução do sistema formado pelas duas equações?</p>',
        alternativas: ['(3; 3)', '(1; 2)', '(2; 4)', '(4; 2)'],
        correta: 2,
        resolucao: [
          'A solução do sistema é o par que serve nas duas equações ao mesmo tempo.',
          'O par que aparece nas duas tabelas é x = 2 e y = 4: 2 + 4 = 6 e 4 = 2 · 2.',
          ok('C) (2; 4)')
        ],
        erros: { 0: 'Quem marcou A achou um par que serve só em x + y = 6.', 1: 'Quem marcou B achou um par que serve só em y = 2x.', 3: 'Quem marcou D achou um par que serve só em x + y = 6: em y = 2x, x = 4 dá y = 8.' }
      },
      {
        id: 'd-9a7-10', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Resolva o sistema e indique o valor de <b>y</b>.</p><p><b>x + y = 11</b><br><b>x ' + M + ' y = 5</b></p>',
        alternativas: ['3', '8', '6', '16'],
        correta: 0,
        resolucao: [
          'Somando as equações, o y desaparece: 2x = 16, então x = 8.',
          'Na 1ª equação: 8 + y = 11, então y = 3.',
          'Conferindo na 2ª: 8 ' + M + ' 3 = 5.',
          ok('A) 3')
        ],
        erros: { 1: 'Quem marcou B deu o valor de x.', 2: 'Quem marcou C fez 11 ' + M + ' 5.', 3: 'Quem marcou D fez 11 + 5 e parou.' }
      },
      {
        id: 'd-9a7-11', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Um caderno e uma caneta custam juntos R$ 15,00. O caderno custa R$ 9,00 a mais que a caneta.</p><p>Quanto custa a caneta?</p>',
        alternativas: ['R$ 6,00', 'R$ 7,50', 'R$ 12,00', 'R$ 3,00'],
        correta: 3,
        resolucao: [
          'Sistema: x + y = 15 e x ' + M + ' y = 9 (x: caderno; y: caneta).',
          'Subtraindo as equações: (x + y) ' + M + ' (x ' + M + ' y) = 15 ' + M + ' 9, então 2y = 6 e y = 3.',
          'O caderno custa 15 ' + M + ' 3 = 12 reais. Conferindo: 12 ' + M + ' 3 = 9.',
          ok('D) R$ 3,00')
        ],
        erros: { 0: 'Quem marcou A fez 15 ' + M + ' 9 e parou.', 1: 'Quem marcou B dividiu 15 ao meio, como se os dois custassem o mesmo.', 2: 'Quem marcou C deu o preço do caderno.' }
      },
      {
        id: 'd-9a7-12', tipo: 'pratica', nivel: 2, // reaproveitada de a-sistemas-5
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
        id: 'd-9a7-13', tipo: 'pratica', nivel: 2, // reaproveitada de a-sistemas-6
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
        id: 'd-9a7-14', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Se <b>x + y = 7</b> e <b>x ' + M + ' y = 1</b>, qual é o valor de <b>x · y</b>?</p>',
        alternativas: ['7', '4', '8', '12'],
        correta: 3,
        resolucao: [
          'Somando as equações: 2x = 8, então x = 4.',
          '4 + y = 7, então y = 3.',
          'x · y = 4 · 3 = 12.',
          ok('D) 12')
        ],
        erros: { 0: 'Quem marcou A multiplicou os resultados das equações: 7 · 1.', 1: 'Quem marcou B parou no valor de x.', 2: 'Quem marcou C somou os resultados das equações: 7 + 1.' }
      },
      {
        id: 'd-9a7-15', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Resolva o sistema:</p><p><b>y = x + 3</b><br><b>3x + y = 15</b></p><p>Qual é a solução (x; y)?</p>',
        alternativas: ['(3; 6)', '(6; 3)', '(4; 7)', '(5; 0)'],
        correta: 0,
        resolucao: [
          'Substituímos y por x + 3 na 2ª equação: 3x + x + 3 = 15.',
          '4x = 12, então x = 3. Depois, y = 3 + 3 = 6.',
          'Conferindo: 3 · 3 + 6 = 15.',
          ok('A) (3; 6)')
        ],
        erros: { 1: 'Quem marcou B trocou a ordem do par.', 2: 'Quem marcou C achou um par que serve só na 1ª equação.', 3: 'Quem marcou D achou um par que serve só na 2ª equação.' }
      },
      {
        id: 'd-9a7-16', tipo: 'pratica', nivel: 2,
        enunciado: '<p>De dois números, o maior é o triplo do menor, e a diferença entre eles é 14.</p><p>Qual é o número maior?</p>',
        alternativas: ['7', '21', '14', '42'],
        correta: 1,
        resolucao: [
          'Sistema: x = 3y e x ' + M + ' y = 14 (x: maior; y: menor).',
          'Substituindo: 3y ' + M + ' y = 14, então 2y = 14 e y = 7.',
          'x = 3 · 7 = 21. Conferindo: 21 ' + M + ' 7 = 14.',
          ok('B) 21')
        ],
        erros: { 0: 'Quem marcou A deu o número menor.', 2: 'Quem marcou C deu a diferença.', 3: 'Quem marcou D multiplicou a diferença por 3.' }
      },
      {
        id: 'd-9a7-17', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Resolva o sistema:</p><p><b>2x + 3y = 12</b><br><b>x ' + M + ' y = 1</b></p><p><i>Dica: multiplique a 2ª equação por 3 antes de somar.</i></p>',
        alternativas: ['(2; 3)', '(6; 0)', '(3; 2)', '(4; 3)'],
        correta: 2,
        resolucao: [
          'Multiplicando a 2ª equação por 3: 3x ' + M + ' 3y = 3.',
          'Somando com a 1ª, o y desaparece: 5x = 15, então x = 3.',
          'Na 2ª: 3 ' + M + ' y = 1, então y = 2. Conferindo: 2 · 3 + 3 · 2 = 12.',
          ok('C) (3; 2)')
        ],
        erros: { 0: 'Quem marcou A trocou a ordem do par.', 1: 'Quem marcou B achou um par que serve só na 1ª equação.', 3: 'Quem marcou D achou um par que serve só na 2ª equação.' }
      },
      {
        id: 'd-9a7-18', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Na feira, 2 dúzias de ovos de galinha e 1 dúzia de ovos de pata custam R$ 31,00. Já 1 dúzia de galinha e 2 de pata custam R$ 32,00.</p><p>Quanto custa a dúzia de ovos de pata?</p>',
        alternativas: ['R$ 10,00', 'R$ 11,00', 'R$ 16,00', 'R$ 21,00'],
        correta: 1,
        resolucao: [
          'Sistema: 2g + p = 31 e g + 2p = 32.',
          'Somando as equações: 3g + 3p = 63, então g + p = 21.',
          'Subtraindo g + p = 21 da 2ª equação: p = 32 ' + M + ' 21 = 11. (E g = 10.)',
          ok('B) R$ 11,00')
        ],
        erros: { 0: 'Quem marcou A deu o preço da dúzia de ovos de galinha.', 2: 'Quem marcou C dividiu 32 por 2.', 3: 'Quem marcou D deu o preço de uma dúzia de cada (g + p).' }
      },
      {
        id: 'd-9a7-19', tipo: 'pratica', nivel: 2,
        enunciado: '<p>O gráfico mostra as retas <b>y = x ' + M + ' 3</b> (contínua) e <b>y = ' + M + '2x + 3</b> (tracejada).</p>' + malha({ x0: -1, x1: 4, y0: -3, y1: 4, retas: [[1, -3], [-2, 3, true]], pontos: [[2, -1]] }) + '<p>Qual é a solução do sistema formado por essas equações?</p>',
        alternativas: ['(2; 1)', '(' + M + '1; 2)', '(0; 3)', '(2; ' + M + '1)'],
        correta: 3,
        resolucao: [
          'O ponto em que as retas se cruzam está nas duas retas: é a solução do sistema.',
          'No gráfico, o cruzamento é em x = 2 e y = ' + M + '1.',
          'Conferindo: 2 ' + M + ' 3 = ' + M + '1 e ' + M + '2 · 2 + 3 = ' + M + '1.',
          ok('D) (2; ' + M + '1)')
        ],
        erros: { 0: 'Quem marcou A esqueceu que o ponto está abaixo do eixo x: y é negativo.', 1: 'Quem marcou B trocou a ordem do par.', 2: 'Quem marcou C escolheu um ponto que está só na reta tracejada.' }
      },
      {
        id: 'd-9a7-20', tipo: 'pratica', nivel: 3, // reaproveitada de a-sistemas-8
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
      },
      {
        id: 'd-9a7-21', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Um terreno retangular tem 30 m de perímetro. O comprimento tem 5 m a mais que a largura.</p><p>Qual é a área do terreno?</p>',
        alternativas: ['50 m²', '56,25 m²', '75 m²', '150 m²'],
        correta: 0,
        resolucao: [
          'Perímetro 30: 2x + 2y = 30, então x + y = 15 (x: comprimento; y: largura).',
          'Com x = y + 5: y + 5 + y = 15, então 2y = 10, y = 5 m e x = 10 m.',
          'Área = comprimento · largura = 10 · 5 = 50 m².',
          ok('A) 50 m²')
        ],
        erros: { 1: 'Quem marcou B fez um quadrado de lado 30 ÷ 4 = 7,5 m, mas o comprimento tem 5 m a mais.', 2: 'Quem marcou C usou 15 m como comprimento: 15 · 5.', 3: 'Quem marcou D multiplicou o perímetro pela largura: 30 · 5.' }
      },
      {
        id: 'd-9a7-22', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Hoje, a idade de Seu Pedro é o triplo da idade do filho. Daqui a 10 anos, será o dobro.</p><p>Quantos anos Seu Pedro tem hoje?</p>',
        alternativas: ['10', '20', '30', '40'],
        correta: 2,
        resolucao: [
          'Hoje: p = 3f. Daqui a 10 anos, os dois terão 10 anos a mais: p + 10 = 2(f + 10).',
          'Substituindo p: 3f + 10 = 2f + 20, então f = 10.',
          'p = 3 · 10 = 30. Conferindo: daqui a 10 anos, 40 = 2 · 20.',
          ok('C) 30')
        ],
        erros: { 0: 'Quem marcou A deu a idade do filho.', 1: 'Quem marcou B deu a idade do filho daqui a 10 anos.', 3: 'Quem marcou D deu a idade do pai daqui a 10 anos.' }
      },
      {
        id: 'd-9a7-23', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Quantas soluções tem o sistema abaixo?</p><p><b>x + y = 5</b><br><b>2x + 2y = 8</b></p>',
        alternativas: ['Uma só', 'Nenhuma', 'Duas', 'Infinitas'],
        correta: 1,
        resolucao: [
          'Dividindo a 2ª equação por 2: x + y = 4.',
          'Mas a 1ª diz que x + y = 5. A mesma soma não pode valer 5 e 4 ao mesmo tempo.',
          'No gráfico, as duas retas são paralelas: não se cruzam. O sistema não tem solução.',
          ok('B) Nenhuma')
        ],
        erros: { 0: 'Quem marcou A achou que todo sistema tem uma solução.', 2: 'Quem marcou C se enganou: duas retas diferentes se cruzam, no máximo, em um ponto.', 3: 'Quem marcou D confundiu com equações equivalentes, mas aqui os resultados são diferentes (5 e 4).' }
      },
      {
        id: 'd-9a7-24', tipo: 'pratica', nivel: 3,
        enunciado: '<p>As balanças estão em equilíbrio (m: massa de uma melancia; a: massa de um abacaxi, em kg).</p><p>Balança 1:</p>' + balancaFrutas(['m', 'm', 'a'], [12]) + '<p>Balança 2:</p>' + balancaFrutas(['m'], ['a', 3]) + '<p>Qual é a massa de uma melancia?</p>',
        alternativas: ['5 kg', '2 kg', '4 kg', '6 kg'],
        correta: 0,
        resolucao: [
          'Balança 1: 2m + a = 12. Balança 2: m = a + 3.',
          'Substituindo m na 1ª: 2(a + 3) + a = 12, então 3a + 6 = 12 e a = 2.',
          'm = 2 + 3 = 5 kg. Conferindo: 2 · 5 + 2 = 12.',
          ok('A) 5 kg')
        ],
        erros: { 1: 'Quem marcou B deu a massa do abacaxi.', 2: 'Quem marcou C dividiu 12 kg pelas 3 frutas, como se tivessem a mesma massa.', 3: 'Quem marcou D dividiu 12 kg pelas 2 melancias e esqueceu o abacaxi.' }
      },
      {
        id: 'd-9a7-25', tipo: 'pratica', nivel: 3,
        enunciado: '<p>A soma de dois números é 30, e o menor é igual a ' + fr('2', '3') + ' do maior.</p><p>Qual é o número menor?</p>',
        alternativas: ['10', '12', '18', '20'],
        correta: 1,
        resolucao: [
          'Sistema: x + y = 30 e y = ' + fr('2', '3') + 'x (x: maior; y: menor).',
          'Substituindo: x + ' + fr('2x', '3') + ' = 30, então ' + fr('5x', '3') + ' = 30 e x = 18.',
          'y = ' + fr('2', '3') + ' · 18 = 12. Conferindo: 18 + 12 = 30.',
          ok('B) 12')
        ],
        erros: { 0: 'Quem marcou A dividiu 30 por 3.', 2: 'Quem marcou C deu o número maior.', 3: 'Quem marcou D calculou ' + fr('2', '3') + ' de 30, mas é ' + fr('2', '3') + ' do maior, e não da soma.' }
      }
    ]);

  /* ===================================================================== 9A10 */
  lista('9A10', 'Fatoração e simplificação', [8, 9], 'Expressões Algébricas',
    'Fatorar e simplificar expressões algébricas: fator comum, agrupamento, diferença de quadrados, trinômio quadrado perfeito, produtos notáveis e frações algébricas simples (com condição de existência).',
    [
      {
        id: 'd-9a10-01', tipo: 'exemplo', nivel: 1, // reaproveitada de a-produtos-notaveis-1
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
        id: 'd-9a10-02', tipo: 'exemplo', nivel: 2, // reaproveitada de a-produtos-notaveis-2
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
        id: 'd-9a10-03', tipo: 'exemplo', nivel: 2,
        enunciado: '<p>Fatore por agrupamento a expressão:</p><p><b>ax + bx + 3a + 3b</b></p>',
        alternativas: ['ab(x + 3)', '(a + 3)(b + x)', '(a + x)(b + 3)', '(a + b)(x + 3)'],
        correta: 3,
        resolucao: [
          'Agrupamos os termos de dois em dois: (ax + bx) + (3a + 3b).',
          'No 1º grupo, o fator comum é x: x(a + b). No 2º grupo, é 3: 3(a + b).',
          'Agora (a + b) é fator comum dos dois grupos: x(a + b) + 3(a + b) = (a + b)(x + 3).',
          'Conferindo pela distributiva: (a + b)(x + 3) = ax + 3a + bx + 3b.',
          ok('D) (a + b)(x + 3)')
        ],
        erros: { 0: 'Quem marcou A trocou a soma a + b pelo produto ab: ab(x + 3) = abx + 3ab.', 1: 'Quem marcou B juntou as letras erradas: (a + 3)(b + x) = ab + ax + 3b + 3x.', 2: 'Quem marcou C juntou as letras erradas: (a + x)(b + 3) = ab + 3a + bx + 3x.' }
      },
      {
        id: 'd-9a10-04', tipo: 'pratica', nivel: 1, // reaproveitada de a-produtos-notaveis-3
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
        id: 'd-9a10-05', tipo: 'pratica', nivel: 1, // reaproveitada de a-produtos-notaveis-4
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
        id: 'd-9a10-06', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Colocando o fator comum em evidência, <b>4x + 12</b> fica igual a:</p>',
        alternativas: ['4(x + 12)', '4(x + 3)', '2(x + 6)', '3(x + 4)'],
        correta: 1,
        resolucao: [
          'O número 4 divide 4x e divide 12: é o fator comum.',
          '4x ÷ 4 = x e 12 ÷ 4 = 3. Então 4x + 12 = 4(x + 3).',
          'Conferindo pela distributiva: 4 · x + 4 · 3 = 4x + 12.',
          ok('B) 4(x + 3)')
        ],
        erros: { 0: 'Quem marcou A não dividiu o 12 por 4: 4(x + 12) = 4x + 48.', 2: 'Quem marcou C dividiu o 12 por 2, mas esqueceu do 4x: 2(x + 6) = 2x + 12.', 3: 'Quem marcou D usou o 3: 3(x + 4) = 3x + 12.' }
      },
      {
        id: 'd-9a10-07', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Qual é a forma fatorada de <b>x² ' + M + ' 36</b>?</p>',
        alternativas: ['(x + 6)(x ' + M + ' 6)', '(x ' + M + ' 6)²', '(x + 6)²', '(x + 18)(x ' + M + ' 18)'],
        correta: 0,
        resolucao: [
          'x² ' + M + ' 36 é uma diferença de dois quadrados: x² ' + M + ' 6².',
          'a² ' + M + ' b² = (a + b)(a ' + M + ' b). Então x² ' + M + ' 36 = (x + 6)(x ' + M + ' 6).',
          'Conferindo: (x + 6)(x ' + M + ' 6) = x² ' + M + ' 6x + 6x ' + M + ' 36 = x² ' + M + ' 36.',
          ok('A) (x + 6)(x ' + M + ' 6)')
        ],
        erros: { 1: 'Quem marcou B errou: (x ' + M + ' 6)² = x² ' + M + ' 12x + 36.', 2: 'Quem marcou C errou: (x + 6)² = x² + 12x + 36.', 3: 'Quem marcou D usou a metade de 36, e não a raiz: (x + 18)(x ' + M + ' 18) = x² ' + M + ' 324.' }
      },
      {
        id: 'd-9a10-08', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Desenvolva o produto notável <b>(x + 3)²</b>.</p>',
        alternativas: ['x² + 9', 'x² + 3x + 9', 'x² + 6x + 9', 'x² + 6x + 6'],
        correta: 2,
        resolucao: [
          '(x + 3)² = (x + 3)(x + 3).',
          'Quadrado do 1º, mais duas vezes o 1º vezes o 2º, mais o quadrado do 2º: x² + 2 · x · 3 + 3² = x² + 6x + 9.',
          ok('C) x² + 6x + 9')
        ],
        erros: { 0: 'Quem marcou A esqueceu o termo do meio: (a + b)² não é a² + b².', 1: 'Quem marcou B esqueceu o "duas vezes" do termo do meio.', 3: 'Quem marcou D calculou 3² como 2 · 3.' }
      },
      {
        id: 'd-9a10-09', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Qual é a forma fatorada de <b>x² + 10x + 25</b>?</p>',
        alternativas: ['(x + 25)²', '(x + 5)(x ' + M + ' 5)', 'x(x + 10)', '(x + 5)²'],
        correta: 3,
        resolucao: [
          'x² é o quadrado de x, e 25 é o quadrado de 5.',
          'O termo do meio, 10x, é 2 · x · 5: é um trinômio quadrado perfeito.',
          'x² + 10x + 25 = (x + 5)².',
          ok('D) (x + 5)²')
        ],
        erros: { 0: 'Quem marcou A esqueceu que 25 é o quadrado de 5.', 1: 'Quem marcou B errou: (x + 5)(x ' + M + ' 5) = x² ' + M + ' 25.', 2: 'Quem marcou C esqueceu o 25: x(x + 10) = x² + 10x.' }
      },
      {
        id: 'd-9a10-10', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Simplifique a expressão:</p><p>' + fr('4x + 8', '4') + '</p>',
        alternativas: ['x + 8', 'x + 2', '4x + 2', 'x + 4'],
        correta: 1,
        resolucao: [
          'Fatoramos o numerador: 4x + 8 = 4(x + 2).',
          'Dividimos por 4: ' + fr('4(x + 2)', '4') + ' = x + 2.',
          'Atenção: o 4 do denominador divide os <b>dois</b> termos do numerador.',
          ok('B) x + 2')
        ],
        erros: { 0: 'Quem marcou A dividiu só o 4x por 4.', 2: 'Quem marcou C dividiu só o 8 por 4.', 3: 'Quem marcou D dividiu o 8 por 2, e não por 4.' }
      },
      {
        id: 'd-9a10-11', tipo: 'pratica', nivel: 1,
        enunciado: '<p>Fatorando <b>x² + 7x</b>, obtemos:</p>',
        alternativas: ['x(x + 7)', '7x(x + 1)', 'x(x + 7x)', '(x + 7)²'],
        correta: 0,
        resolucao: [
          'Os dois termos têm o fator x: x² = x · x e 7x = 7 · x.',
          'Colocando x em evidência: x(x + 7).',
          'Conferindo: x · x + x · 7 = x² + 7x.',
          ok('A) x(x + 7)')
        ],
        erros: { 1: 'Quem marcou B errou: 7x(x + 1) = 7x² + 7x.', 2: 'Quem marcou C não tirou o x do 7x: x(x + 7x) = 8x².', 3: 'Quem marcou D errou: (x + 7)² = x² + 14x + 49.' }
      },
      {
        id: 'd-9a10-12', tipo: 'pratica', nivel: 2, // reaproveitada de a-produtos-notaveis-5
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
        id: 'd-9a10-13', tipo: 'pratica', nivel: 2, // reaproveitada de a-produtos-notaveis-6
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
        id: 'd-9a10-14', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Qual das igualdades é verdadeira para quaisquer valores de a e b?</p>',
        alternativas: ['(a + b)² = a² + b²', '(a ' + M + ' b)² = a² ' + M + ' b²', '(a + b)(a ' + M + ' b) = a² ' + M + ' b²', '(a + b)² = a² + ab + b²'],
        correta: 2,
        resolucao: [
          '(a + b)(a ' + M + ' b) = a² ' + M + ' ab + ab ' + M + ' b² = a² ' + M + ' b². Vale sempre.',
          'As outras falham. Com a = 3 e b = 1: (3 + 1)² = 16, mas 3² + 1² = 10; (3 ' + M + ' 1)² = 4, mas 9 ' + M + ' 1 = 8.',
          'O certo é (a + b)² = a² + 2ab + b² e (a ' + M + ' b)² = a² ' + M + ' 2ab + b².',
          ok('C) (a + b)(a ' + M + ' b) = a² ' + M + ' b²')
        ],
        erros: { 0: 'Quem marcou A caiu no erro mais comum: falta o termo 2ab.', 1: 'Quem marcou B esqueceu o termo ' + M + '2ab e errou o sinal de b².', 3: 'Quem marcou D esqueceu o "duas vezes": o termo do meio é 2ab.' }
      },
      {
        id: 'd-9a10-15', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Usando a diferença de quadrados, calcule <b>52² ' + M + ' 48²</b>.</p>',
        alternativas: ['16', '400', '100', '4'],
        correta: 1,
        resolucao: [
          'a² ' + M + ' b² = (a + b)(a ' + M + ' b), com a = 52 e b = 48.',
          '(52 + 48)(52 ' + M + ' 48) = 100 · 4 = 400.',
          'Conferindo: 52² = 2.704 e 48² = 2.304; 2.704 ' + M + ' 2.304 = 400.',
          ok('B) 400')
        ],
        erros: { 0: 'Quem marcou A calculou (52 ' + M + ' 48)², que não é igual a 52² ' + M + ' 48².', 2: 'Quem marcou C calculou só a soma 52 + 48.', 3: 'Quem marcou D calculou só a diferença 52 ' + M + ' 48.' }
      },
      {
        id: 'd-9a10-16', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Fatore por agrupamento: <b>x³ + 2x² + 3x + 6</b>.</p>',
        alternativas: ['(x + 3)(x² + 2)', '(x + 2)(x + 3)', 'x²(x + 2) + 3', '(x² + 3)(x + 2)'],
        correta: 3,
        resolucao: [
          'Agrupamos: (x³ + 2x²) + (3x + 6).',
          'No 1º grupo: x³ + 2x² = x²(x + 2). No 2º grupo: 3x + 6 = 3(x + 2).',
          '(x + 2) é fator comum: x²(x + 2) + 3(x + 2) = (x² + 3)(x + 2).',
          ok('D) (x² + 3)(x + 2)')
        ],
        erros: { 0: 'Quem marcou A trocou os números: (x + 3)(x² + 2) = x³ + 3x² + 2x + 6.', 1: 'Quem marcou B perdeu o x² do 1º grupo: (x + 2)(x + 3) = x² + 5x + 6.', 2: 'Quem marcou C errou o 2º grupo: 3x + 6 não é 3, é 3(x + 2).' }
      },
      {
        id: 'd-9a10-17', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Simplifique a expressão abaixo (com x ≠ 0).</p><p>' + fr('x² + 5x', 'x') + '</p>',
        alternativas: ['x² + 5', '6x', 'x + 5', '6'],
        correta: 2,
        resolucao: [
          'Fatoramos o numerador: x² + 5x = x(x + 5).',
          'Cancelamos o fator x, em cima e embaixo (x ≠ 0): sobra x + 5.',
          'Conferindo com x = 2: (4 + 10) ÷ 2 = 7 e 2 + 5 = 7.',
          ok('C) x + 5')
        ],
        erros: { 0: 'Quem marcou A dividiu só o 5x por x.', 1: 'Quem marcou B dividiu só o x² por x: x + 5x = 6x.', 3: 'Quem marcou D cortou o x de todos os termos: 1 + 5. Só se cancelam fatores.' }
      },
      {
        id: 'd-9a10-18', tipo: 'pratica', nivel: 2,
        enunciado: '<p>A fração algébrica ' + fr('x + 2', 'x ' + M + ' 5') + ' <b>não existe</b> (não está definida) para qual valor de x?</p>',
        alternativas: ['x = ' + M + '2', 'x = 5', 'x = ' + M + '5', 'x = 0'],
        correta: 1,
        resolucao: [
          'Não existe divisão por zero: a fração não está definida quando o denominador é zero.',
          'x ' + M + ' 5 = 0 quando x = 5.',
          'Em x = ' + M + '2, a fração existe e vale 0: o numerador é que é zero.',
          ok('B) x = 5')
        ],
        erros: { 0: 'Quem marcou A zerou o numerador: aí a fração vale 0, mas existe.', 2: 'Quem marcou C errou o sinal: ' + M + '5 ' + M + ' 5 = ' + M + '10, que não é zero.', 3: 'Quem marcou D achou que x = 0 é proibido, mas 2 ÷ (' + M + '5) existe.' }
      },
      {
        id: 'd-9a10-19', tipo: 'pratica', nivel: 2,
        enunciado: '<p>Fatore <b>x² ' + M + ' 8x + 16</b>.</p>',
        alternativas: ['(x ' + M + ' 4)²', '(x + 4)²', '(x + 4)(x ' + M + ' 4)', '(x ' + M + ' 8)²'],
        correta: 0,
        resolucao: [
          'x² é o quadrado de x, e 16 é o quadrado de 4.',
          'O termo do meio é ' + M + '8x = ' + M + '2 · x · 4: é um trinômio quadrado perfeito com sinal de menos.',
          'x² ' + M + ' 8x + 16 = (x ' + M + ' 4)².',
          ok('A) (x ' + M + ' 4)²')
        ],
        erros: { 1: 'Quem marcou B errou o sinal: (x + 4)² = x² + 8x + 16.', 2: 'Quem marcou C errou: (x + 4)(x ' + M + ' 4) = x² ' + M + ' 16.', 3: 'Quem marcou D usou o coeficiente do meio: (x ' + M + ' 8)² = x² ' + M + ' 16x + 64.' }
      },
      {
        id: 'd-9a10-20', tipo: 'pratica', nivel: 3, // reaproveitada de a-produtos-notaveis-7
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
        id: 'd-9a10-21', tipo: 'pratica', nivel: 3, // reaproveitada de a-produtos-notaveis-8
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
      },
      {
        id: 'd-9a10-22', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Fatore completamente <b>2x² ' + M + ' 18</b>.</p>',
        alternativas: ['2(x ' + M + ' 9)', '(x + 3)(x ' + M + ' 3)', '2(x ' + M + ' 3)²', '2(x + 3)(x ' + M + ' 3)'],
        correta: 3,
        resolucao: [
          'Primeiro, o fator comum: 2x² ' + M + ' 18 = 2(x² ' + M + ' 9).',
          'Depois, x² ' + M + ' 9 é diferença de quadrados: (x + 3)(x ' + M + ' 3).',
          'Resultado: 2(x + 3)(x ' + M + ' 3).',
          ok('D) 2(x + 3)(x ' + M + ' 3)')
        ],
        erros: { 0: 'Quem marcou A tirou a "raiz" só do x²: 2(x ' + M + ' 9) = 2x ' + M + ' 18.', 1: 'Quem marcou B esqueceu o fator 2: (x + 3)(x ' + M + ' 3) = x² ' + M + ' 9.', 2: 'Quem marcou C errou: 2(x ' + M + ' 3)² = 2x² ' + M + ' 12x + 18.' }
      },
      {
        id: 'd-9a10-23', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Simplifique a expressão abaixo (com x ≠ 3 e x ≠ ' + M + '3).</p><p>' + fr('x² + 6x + 9', 'x² ' + M + ' 9') + '</p>',
        alternativas: [fr('x + 3', 'x ' + M + ' 3'), fr('x ' + M + ' 3', 'x + 3'), fr('6x + 9', M + '9'), 'x + 3'],
        correta: 0,
        resolucao: [
          'Numerador: trinômio quadrado perfeito, x² + 6x + 9 = (x + 3)(x + 3).',
          'Denominador: diferença de quadrados, x² ' + M + ' 9 = (x + 3)(x ' + M + ' 3).',
          'Cancelamos o fator comum (x + 3), que não é zero: sobra ' + fr('x + 3', 'x ' + M + ' 3') + '.',
          ok('A) ' + fr('x + 3', 'x ' + M + ' 3'))
        ],
        erros: { 1: 'Quem marcou B cancelou o fator errado.', 2: 'Quem marcou C "cortou" x² com x², mas só se cancelam fatores, nunca parcelas.', 3: 'Quem marcou D esqueceu o denominador que sobrou, x ' + M + ' 3.' }
      },
      {
        id: 'd-9a10-24', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Um quadrado tem área <b>x² + 8x + 16</b>, em cm² (com x > 0).</p><p>Qual expressão representa a medida do lado desse quadrado?</p>',
        alternativas: ['x + 8', '2x + 4', 'x + 4', 'x + 16'],
        correta: 2,
        resolucao: [
          'A área do quadrado é lado · lado = lado².',
          'x² + 8x + 16 é um trinômio quadrado perfeito: x² + 2 · x · 4 + 4² = (x + 4)².',
          'Então o lado mede x + 4. Conferindo: (x + 4)² = x² + 8x + 16.',
          ok('C) x + 4')
        ],
        erros: { 0: 'Quem marcou A usou o coeficiente do meio: (x + 8)² = x² + 16x + 64.', 1: 'Quem marcou B errou: (2x + 4)² = 4x² + 16x + 16.', 3: 'Quem marcou D esqueceu de tirar a raiz de 16.' }
      },
      {
        id: 'd-9a10-25', tipo: 'pratica', nivel: 3,
        enunciado: '<p>Se <b>a + b = 7</b> e <b>a ' + M + ' b = 3</b>, qual é o valor de <b>a² ' + M + ' b²</b>?</p>',
        alternativas: ['10', '21', '40', '58'],
        correta: 1,
        resolucao: [
          'Fatorando: a² ' + M + ' b² = (a + b)(a ' + M + ' b).',
          'Substituindo: 7 · 3 = 21.',
          'Conferindo: a + b = 7 e a ' + M + ' b = 3 dão a = 5 e b = 2; 25 ' + M + ' 4 = 21.',
          ok('B) 21')
        ],
        erros: { 0: 'Quem marcou A somou: 7 + 3.', 2: 'Quem marcou C elevou ao quadrado os resultados: 7² ' + M + ' 3² = 49 ' + M + ' 9.', 3: 'Quem marcou D calculou 7² + 3².' }
      }
    ]);
})();
