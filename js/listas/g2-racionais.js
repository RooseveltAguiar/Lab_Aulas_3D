// Listas de exercícios — Fase 3b, grupo g2-racionais: uma lista por descritor, 25 questões cada.
// Descritores: 9N5, 9N7, 9N8, 9N9, 9N10. Projetar em sala: uma questão por tela.
// Gabaritos e figuras conferidos por revisao/testes-listas/verificar-g2-racionais.js.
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

  // Quatro barras numeradas I, II, III, IV: b = [[n, k], ...]
  function barras4(b) {
    var s = '<svg class="fig" viewBox="0 0 600 250">';
    b.forEach(function (p, i) {
      var y = 10 + i * 60;
      s += '<text x="30" y="' + (y + 32) + '" font-size="20" font-weight="bold" text-anchor="middle" fill="currentColor">' + ['I', 'II', 'III', 'IV'][i] + '</text>';
      s += barraG(p[0], p[1], y);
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

  // Malha de lin × col quadradinhos iguais; os k primeiros (linha por linha) pintados
  function grade(lin, col, k) {
    var t = Math.min(Math.floor(480 / col), Math.floor(240 / lin)), s = '<svg class="fig" viewBox="0 0 ' + (col * t + 40) + ' ' + (lin * t + 20) + '">';
    for (var i = 0; i < lin * col; i++) {
      s += '<rect x="' + (20 + (i % col) * t) + '" y="' + (10 + Math.floor(i / col) * t) + '" width="' + t + '" height="' + t + '" stroke="currentColor" stroke-width="1.5" ' +
        (i < k ? 'class="f1"' : 'fill="none"') + '/>';
    }
    return s + '</svg>';
  }

  // Retângulo em 5 colunas iguais; a última foi cortada ao meio (na horizontal).
  // Pintadas: a 1ª coluna e a metade de cima da última.
  function retColunas() {
    var s = '<svg class="fig" viewBox="0 0 560 160">';
    for (var i = 0; i < 4; i++) {
      s += '<rect x="' + (30 + i * 100) + '" y="20" width="100" height="120" stroke="currentColor" stroke-width="2" ' + (i === 0 ? 'class="f1"' : 'fill="none"') + '/>';
    }
    s += '<rect x="430" y="20" width="100" height="60" stroke="currentColor" stroke-width="2" class="f1"/>';
    s += '<rect x="430" y="80" width="100" height="60" stroke="currentColor" stroke-width="2" fill="none"/>';
    return s + '</svg>';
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
  // Cada lista tem um só descritor; ele é copiado para o campo "descritor" de cada questão.
  function lista(o) {
    o.questoes.forEach(function (q) { q.descritor = o.descritores[0]; });
    (window.LISTAS = window.LISTAS || []).push(o);
  }

  // =====================================================================
  // 9N5 — Representações de um número racional
  // =====================================================================
  lista({
    id: 'd-9n5', titulo: 'Fração, decimal e porcentagem: o mesmo número', anos: [6, 7], eixo: 'Números', descritores: ['9N5'],
    lab: { pagina: 'numeros.html', aba: 'Frações Equivalentes' },
    objetivo: 'Identificar diferentes representações de um mesmo número racional: fração, número decimal, porcentagem e figura.',
    questoes: [
      Q('d-9n5-01', 'exemplo', 1,
        '<p>O quadrado foi dividido em 100 quadradinhos iguais, e alguns foram pintados.</p>' + grade(10, 10, 35) +
        '<p>Que número decimal representa a parte pintada?</p>',
        1, '0,35',
        [['0,65', 'Representou a parte que <b>não</b> foi pintada (65 quadradinhos).'],
         ['3,5', 'Colocou a vírgula no lugar errado: 35 centésimos é 0,35.'],
         ['35', 'Contou os quadradinhos pintados, mas não comparou com o total (100).']],
        ['Foram pintados 35 dos 100 quadradinhos: a fração é ' + F(35, 100) + '.',
         F(35, 100) + ' se lê "trinta e cinco centésimos" e se escreve 0,35.',
         'O mesmo número em porcentagem: 35 em cada 100, ou seja, 35%.']),

      Q('d-9n5-02', 'exemplo', 2,
        '<p>Na feira, Dona Antônia vendeu <b>0,4</b> dos queijos que levou. Qual fração irredutível representa 0,4?</p>',
        3, F(2, 5),
        [[F(1, 4), 'Leu "0,4" como "1 sobre 4". O 4 está na casa dos décimos: 0,4 = ' + F(4, 10) + '.'],
         [F(4, 100), 'Usou o denominador 100, mas 0,4 tem só uma casa decimal: são décimos.'],
         [F(2, 10), 'Dividiu só o numerador por 2. Para simplificar, divide-se o numerador <b>e</b> o denominador pelo mesmo número.']],
        ['0,4 tem uma casa decimal: são 4 décimos, ou seja, ' + F(4, 10) + '.',
         'Simplificando (4 e 10 são divisíveis por 2): ' + F(4, 10) + ' = ' + F(2, 5) + '.',
         F(2, 5) + ' é irredutível (2 e 5 só têm o 1 como divisor comum). Confira: 2 ÷ 5 = 0,4.']),

      Q('d-9n5-03', 'exemplo', 2,
        '<p>Na quadrilha junina da escola, ' + F(3, 5) + ' dos dançarinos são do 7º ano. Que porcentagem dos dançarinos isso representa?</p>',
        2, '60%',
        [['35%', 'Juntou o 3 e o 5. É preciso transformar a fração em centésimos.'],
         ['0,6%', 'Achou o decimal 0,6, mas esqueceu de multiplicar por 100.'],
         ['15%', 'Multiplicou 3 × 5.']],
        ['Porcentagem é uma fração com denominador 100.',
         'Multiplique o numerador e o denominador por 20: ' + F(3, 5) + ' = ' + F('3 × 20', '5 × 20') + ' = ' + F(60, 100) + '.',
         F(60, 100) + ' = 60%. (Outro caminho: 3 ÷ 5 = 0,6 e 0,6 × 100 = 60.)']),

      // reaproveitada de n-racionais-reta-3
      Q('d-9n5-04', 'pratica', 1,
        '<p>A fração ' + F(3, 4) + ' escrita na forma decimal é:</p>',
        0, '0,75',
        [['0,34', 'Juntou numerador e denominador. Fração é divisão: 3 ÷ 4.'],
         ['3,4', 'Separou os algarismos com vírgula. É preciso dividir 3 por 4.'],
         ['1,33', 'Dividiu 4 por 3, invertendo a fração.']],
        [F(3, 4) + ' significa 3 ÷ 4.',
         '3 ÷ 4 = 0,75. (Pense: ' + F(3, 4) + ' = ' + F(75, 100) + '.)']),

      Q('d-9n5-05', 'pratica', 1,
        '<p>Uma pizza foi dividida em 8 pedaços iguais. Os pedaços pintados já foram comidos.</p>' + pizza(8, [0, 1]) +
        '<p>Que porcentagem da pizza já foi comida?</p>',
        2, '25%',
        [['75%', 'Calculou a parte que ainda não foi comida.'],
         ['20%', 'Achou que cada pedaço vale 10%. Com 8 pedaços, cada um vale 12,5%.'],
         ['28%', 'Juntou os números 2 e 8.']],
        ['Foram comidos 2 de 8 pedaços: ' + F(2, 8) + ' = ' + F(1, 4) + '.',
         F(1, 4) + ' = ' + F(25, 100) + ' = 25%.']),

      Q('d-9n5-06', 'pratica', 1,
        '<p>Escrito na forma decimal, <b>8%</b> é igual a:</p>',
        1, '0,08',
        [['0,8', '8% são 8 centésimos, e não 8 décimos. Repare: 0,8 = 80%.'],
         ['8', 'Só tirou o símbolo %. Porcentagem quer dizer "dividido por 100".'],
         ['0,008', 'Dividiu por 1.000 em vez de 100.']],
        ['8% = ' + F(8, 100) + ', ou seja, 8 ÷ 100.',
         'Dividir por 100 desloca a vírgula duas casas para a esquerda: 8 → 0,08.']),

      Q('d-9n5-07', 'pratica', 1,
        '<p>A fração ' + F(7, 100) + ' escrita na forma decimal é:</p>',
        3, '0,07',
        [['0,7', '0,7 são sete décimos (' + F(7, 10) + '). Aqui são centésimos.'],
         ['0,007', 'Usou três casas decimais, mas centésimos ocupam duas.'],
         ['700', 'Multiplicou por 100 em vez de dividir.']],
        [F(7, 100) + ' = 7 ÷ 100: sete centésimos.',
         'Os centésimos ocupam a 2ª casa depois da vírgula: 0,07.']),

      Q('d-9n5-08', 'pratica', 1,
        '<p>A barra foi dividida em partes iguais.</p>' + barra(5, 3) +
        '<p>Que número decimal representa a parte pintada?</p>',
        0, '0,6',
        [['0,35', 'Juntou o 3 (partes pintadas) e o 5 (total de partes).'],
         ['0,4', 'Representou a parte que não foi pintada.'],
         ['0,3', 'Achou que cada parte vale 0,1. Com 5 partes, cada uma vale 0,2.']],
        ['Estão pintadas 3 de 5 partes: ' + F(3, 5) + '.',
         F(3, 5) + ' = ' + F(6, 10) + ' = 0,6. (Ou: 3 ÷ 5 = 0,6.)']),

      Q('d-9n5-09', 'pratica', 1,
        '<p>Numa pesquisa da escola, <b>0,3</b> dos alunos disseram que vão a pé para a aula. Em porcentagem, isso é:</p>',
        2, '30%',
        [['3%', '0,3 são 3 décimos, ou 30 centésimos. 3% seria 0,03.'],
         ['0,3%', 'Só acrescentou o símbolo %. É preciso multiplicar por 100.'],
         ['300%', 'Multiplicou por 1.000 em vez de 100.']],
        ['Porcentagem é "em cada 100": 0,3 = ' + F(3, 10) + ' = ' + F(30, 100) + '.',
         F(30, 100) + ' = 30%. (Multiplicando por 100: 0,3 × 100 = 30.)']),

      Q('d-9n5-10', 'pratica', 1,
        '<p>Na turma, <b>20%</b> dos alunos jogam no time de futsal. Que fração irredutível representa 20%?</p>',
        1, F(1, 5),
        [[F(1, 20), 'Usou o 20 como denominador. Mas 20% = ' + F(20, 100) + '.'],
         [F(1, 2), 'Confundiu 20% com a metade. A metade é 50%.'],
         [F(1, 4), 'Confundiu com 25%: ' + F(1, 4) + ' = 25%.']],
        ['20% = ' + F(20, 100) + '.',
         'Dividindo o numerador e o denominador por 20: ' + F(20, 100) + ' = ' + F(1, 5) + '.',
         'Confira: 1 ÷ 5 = 0,2 = 20%.']),

      Q('d-9n5-11', 'pratica', 1,
        '<p>Seu Francisco comprou <b>2,5 kg</b> de farinha de mandioca. Qual fração é igual a 2,5?</p>',
        0, F(5, 2),
        [[F(2, 5), 'Inverteu a fração: ' + F(2, 5) + ' = 0,4.'],
         [F(25, 100), 'Esqueceu a parte inteira: ' + F(25, 100) + ' = 0,25.'],
         [F(1, 2), 'Ficou só com a parte decimal (0,5) e esqueceu os 2 inteiros.']],
        ['2,5 são 25 décimos: ' + F(25, 10) + '.',
         'Simplificando por 5: ' + F(25, 10) + ' = ' + F(5, 2) + '. Confira: 5 ÷ 2 = 2,5.']),

      Q('d-9n5-12', 'pratica', 2,
        '<p>Qual alternativa mostra <b>três representações do mesmo número</b>?</p>',
        3, '0,2; ' + F(1, 5) + '; 20%',
        [['0,2; ' + F(1, 2) + '; 20%', 'Achou que 0,2 é "1 sobre 2". Mas ' + F(1, 2) + ' = 0,5.'],
         ['0,25; ' + F(1, 4) + '; 2,5%', '0,25 é igual a 25%, e não a 2,5%.'],
         ['0,8; ' + F(4, 5) + '; 8%', '0,8 é igual a 80%, e não a 8%.']],
        ['0,2 = ' + F(2, 10) + ' = ' + F(1, 5) + ' e 0,2 = ' + F(20, 100) + ' = 20%.',
         'Nas outras: ' + F(1, 2) + ' = 0,5; 0,25 = 25%; 0,8 = 80%.']),

      Q('d-9n5-13', 'pratica', 2,
        '<p>Em qual barra a parte pintada é igual a <b>0,75</b> da barra?</p>' + barras4([[10, 7], [4, 3], [8, 5], [7, 5]]),
        1, 'Barra II',
        [['Barra I', 'Na barra I estão pintados 7 décimos: 0,7, e não 0,75.'],
         ['Barra III', 'Na barra III estão pintados ' + F(5, 8) + ' = 0,625.'],
         ['Barra IV', 'Pensou nos algarismos 7 e 5 de 0,75. Mas ' + F(5, 7) + ' não é 0,75.']],
        ['0,75 = ' + F(75, 100) + ' = ' + F(3, 4) + ': três de cada quatro partes.',
         'Barra II: 3 de 4 partes pintadas, ou seja, ' + F(3, 4) + ' = 0,75.',
         'As outras: I = 0,7; III = ' + F(5, 8) + ' = 0,625; IV = ' + F(5, 7) + ' ≈ 0,71.']),

      Q('d-9n5-14', 'pratica', 2,
        '<p>Num simulado, Ana acertou ' + F(3, 4) + ' das questões, Beto acertou 70% e Caio acertou 0,8 das questões. Quem acertou a maior parte da prova?</p>',
        2, 'Caio',
        [['Ana', F(3, 4) + ' = 0,75, que é menor que 0,8.'],
         ['Beto', 'O 70 parece grande, mas 70% = 0,70.'],
         ['Os três acertaram a mesma parte', 'Os números estão escritos de formas diferentes, mas não são iguais.']],
        ['Escreva tudo na forma decimal: ' + F(3, 4) + ' = 0,75; 70% = 0,70; 0,8 = 0,80.',
         'Comparando: 0,70 &lt; 0,75 &lt; 0,80. Caio acertou a maior parte.']),

      Q('d-9n5-15', 'pratica', 2,
        '<p>Neste ano, o sítio produziu <b>1,2</b> vez o leite que produziu no ano passado. Em porcentagem, 1,2 é igual a:</p>',
        0, '120%',
        [['12%', 'Deslocou a vírgula só uma casa. Multiplicar por 100 desloca duas.'],
         ['1,2%', 'Só acrescentou o símbolo %.'],
         ['0,12%', 'Dividiu por 10 em vez de multiplicar por 100.']],
        ['1,2 = ' + F(12, 10) + ' = ' + F(120, 100) + '.',
         F(120, 100) + ' = 120%. Passa de 100% porque 1,2 é maior que 1 inteiro.']),

      Q('d-9n5-16', 'pratica', 2,
        '<p>Na forma decimal, a fração ' + F(2, 3) + ' é igual a:</p>',
        3, '0,666...',
        [['0,23', 'Juntou o 2 e o 3.'],
         ['1,5', 'Dividiu 3 por 2, invertendo a fração.'],
         ['0,6', 'Parou a divisão cedo demais. 2 ÷ 3 não termina: o 6 se repete sem fim.']],
        ['' + F(2, 3) + ' = 2 ÷ 3.',
         '20 ÷ 3 = 6 e sobra 2; de novo, 20 ÷ 3 = 6 e sobra 2... O resto se repete, e o 6 também.',
         'Por isso ' + F(2, 3) + ' = 0,666... (dízima periódica).']),

      Q('d-9n5-17', 'pratica', 2,
        '<p>Seu João plantou milho em <b>0,6</b> do terreno. No resto, plantou feijão. Que porcentagem do terreno ficou com feijão?</p>',
        1, '40%',
        [['60%', 'Essa é a parte do milho.'],
         ['4%', 'Achou 0,4, mas escreveu 4% em vez de 40%.'],
         ['0,4%', 'Achou 0,4, mas esqueceu de multiplicar por 100.']],
        ['O terreno inteiro é 1 (ou 100%). Feijão: 1 − 0,6 = 0,4.',
         '0,4 = ' + F(40, 100) + ' = 40%.']),

      Q('d-9n5-18', 'pratica', 2,
        '<p>Uma receita de bolo de milho leva <b>1 e ' + F(3, 4) + '</b> xícaras de leite. Na forma decimal, essa quantidade é:</p>',
        2, '1,75',
        [['1,34', 'Escreveu o 3 e o 4 depois da vírgula.'],
         ['0,75', 'Esqueceu a xícara inteira.'],
         ['1,25', 'Achou que ' + F(3, 4) + ' = 0,25. Quem vale 0,25 é ' + F(1, 4) + '; ' + F(3, 4) + ' é o triplo: 0,75.']],
        [F(3, 4) + ' = 3 ÷ 4 = 0,75.',
         '1 e ' + F(3, 4) + ' = 1 + 0,75 = 1,75.']),

      Q('d-9n5-19', 'pratica', 2,
        '<p>A figura foi dividida em quadradinhos iguais.</p>' + grade(4, 5, 7) +
        '<p>Que porcentagem da figura está pintada?</p>',
        0, '35%',
        [['7%', 'Contou 7 quadradinhos, mas o total é 20, e não 100.'],
         ['65%', 'Calculou a parte que não está pintada.'],
         ['14%', 'Multiplicou o 7 por 2. Para chegar a 100, o 20 é multiplicado por 5; o 7 também.']],
        ['Estão pintados 7 de 20 quadradinhos: ' + F(7, 20) + '.',
         'Para ter denominador 100, multiplique por 5: ' + F(7, 20) + ' = ' + F(35, 100) + ' = 35%.']),

      // reaproveitada de n-racionais-reta-8
      Q('d-9n5-20', 'pratica', 3,
        '<p>No 7º ano, 3 de cada 8 alunos usam o ônibus escolar. Que porcentagem dos alunos isso representa?</p>',
        0, '37,5%',
        [['3,8%', 'Juntou os números 3 e 8. É preciso dividir 3 por 8.'],
         ['0,375%', 'Achou o decimal 0,375, mas esqueceu de multiplicar por 100.'],
         ['24%', 'Multiplicou 3 × 8.']],
        ['3 de cada 8 é a fração ' + F(3, 8) + '.',
         '3 ÷ 8 = 0,375.',
         '0,375 = ' + F('37,5', 100) + ' = 37,5%.']),

      Q('d-9n5-21', 'pratica', 3,
        '<p>Qual fração é igual à dízima periódica <b>0,333...</b>?</p>',
        2, F(1, 3),
        [[F(3, 10), F(3, 10) + ' = 0,3, que termina. Já 0,333... continua para sempre.'],
         [F(33, 100), F(33, 100) + ' = 0,33, que também termina.'],
         [F(1, 33), 'Juntou os algarismos 3 no denominador. ' + F(1, 33) + ' ≈ 0,03.']],
        ['Divida 1 por 3: 10 ÷ 3 = 3 e sobra 1; de novo, 10 ÷ 3 = 3 e sobra 1...',
         'O resto 1 se repete, e o 3 também: 1 ÷ 3 = 0,333...',
         'Logo, 0,333... = ' + F(1, 3) + '. (' + F(3, 10) + ' e ' + F(33, 100) + ' são só aproximações.)']),

      Q('d-9n5-22', 'pratica', 3,
        '<p>O retângulo foi dividido em partes que <b>não</b> são todas do mesmo tamanho.</p>' + retColunas() +
        '<p>Que porcentagem do retângulo está pintada?</p>',
        3, '30%',
        [['40%', 'Contou a metade de coluna como se fosse uma coluna inteira (2 de 5).'],
         ['20%', 'Esqueceu o pedaço pequeno pintado.'],
         ['70%', 'Calculou a parte que não está pintada.']],
        ['O retângulo tem 5 colunas iguais; a última foi cortada ao meio.',
         'Uma coluna é ' + F(1, 5) + ' = 20% do retângulo. Meia coluna é a metade disso: 10%.',
         'Pintado: 20% + 10% = 30%.']),

      Q('d-9n5-23', 'pratica', 3,
        '<p>O time da escola venceu <b>12 dos 15 jogos</b> do campeonato. Qual alternativa representa corretamente a parte dos jogos que o time venceu?</p>',
        1, F(4, 5) + '; 0,8; 80%',
        [[F(12, 15) + '; 0,12; 12%', F(12, 15) + ' está certo, mas não é 0,12: 12 ÷ 15 = 0,8.'],
         [F(1, 5) + '; 0,2; 20%', 'Essa é a parte dos jogos que o time <b>não</b> venceu.'],
         [F(4, 5) + '; 0,45; 45%', F(4, 5) + ' não é 0,45: 4 ÷ 5 = 0,8.']],
        ['Fração: ' + F(12, 15) + '. Simplificando por 3: ' + F(4, 5) + '.',
         'Decimal: 4 ÷ 5 = 0,8. Porcentagem: 0,8 = ' + F(80, 100) + ' = 80%.']),

      Q('d-9n5-24', 'pratica', 3,
        '<p>Numa loja, 37,5% dos produtos estão em promoção. Qual fração irredutível representa 37,5%?</p>',
        0, F(3, 8),
        [[F(375, 100), 'Esqueceu a vírgula: 37,5% = ' + F('37,5', 100) + ' = ' + F(375, 1000) + '.'],
         [F(37, 100), 'Desprezou o ",5" de 37,5%.'],
         [F(3, 80), 'Errou as casas: ' + F(3, 80) + ' = 0,0375 = 3,75%.']],
        ['37,5% = ' + F('37,5', 100) + ' = ' + F(375, 1000) + ' (multiplicando em cima e embaixo por 10).',
         'Simplificando por 125: ' + F(375, 1000) + ' = ' + F(3, 8) + '.',
         'Confira: 3 ÷ 8 = 0,375 = 37,5%.']),

      Q('d-9n5-25', 'pratica', 3,
        '<p>Na eleição do grêmio, Lia teve ' + F(2, 5) + ' dos votos, Davi teve 0,35 dos votos e Iago teve o restante. Que porcentagem dos votos Iago teve?</p>',
        3, '25%',
        [['40%', 'Leu ' + F(2, 5) + ' como 0,25. Mas ' + F(2, 5) + ' = 0,4.'],
         ['60%', 'Esqueceu de descontar os votos de Davi.'],
         ['75%', 'Somou Lia e Davi (0,4 + 0,35) e parou aí.']],
        ['Lia: ' + F(2, 5) + ' = 0,4 = 40%. Davi: 0,35 = 35%.',
         'Os dois juntos: 40% + 35% = 75%.',
         'Iago: 100% − 75% = 25%.'])
    ]
  });

  // =====================================================================
  // 9N7 — Ordens decimais
  // =====================================================================
  lista({
    id: 'd-9n7', titulo: 'Ordens decimais: décimos, centésimos e milésimos', anos: [6, 7], eixo: 'Números', descritores: ['9N7'],
    lab: { pagina: 'numeros.html', aba: 'Reta Numérica' },
    objetivo: 'Reconhecer as diferentes ordens decimais (décimos, centésimos e milésimos) e o valor de cada algarismo, para ler, escrever, compor, comparar e arredondar números decimais.',
    questoes: [
      // reaproveitada de n-racionais-reta-2
      Q('d-9n7-01', 'exemplo', 2,
        '<p>Na corrida da escola, o cronômetro marcou <b>12,385</b> segundos para Kauã.</p>' +
        '<p>No número 12,385, o algarismo <b>8</b> ocupa a ordem dos:</p>',
        1, 'centésimos',
        [['décimos', 'Os décimos são a 1ª casa depois da vírgula, ocupada pelo 3.'],
         ['milésimos', 'Os milésimos são a 3ª casa depois da vírgula, ocupada pelo 5.'],
         ['dezenas', 'As dezenas ficam antes da vírgula: é o 1 de 12.']],
        ['Depois da vírgula, as ordens são: 1ª casa, décimos; 2ª casa, centésimos; 3ª casa, milésimos.',
         'Em 12,385: 3 décimos, 8 centésimos e 5 milésimos.',
         'O 8 está na 2ª casa depois da vírgula: vale 8 centésimos, ou seja, 0,08.']),

      Q('d-9n7-02', 'exemplo', 1,
        '<p>No mercadinho, a balança mostrou <b>2,07 kg</b> de tomate. Como se lê o número 2,07?</p>',
        0, 'dois inteiros e sete centésimos',
        [['dois inteiros e sete décimos', 'Sete décimos seria 2,7. Em 2,07, o 7 está na 2ª casa depois da vírgula.'],
         ['dois inteiros e sete milésimos', 'Sete milésimos seria 2,007.'],
         ['vinte e sete centésimos', 'Juntou o 2 e o 7. Vinte e sete centésimos é 0,27.']],
        ['Antes da vírgula fica a parte inteira: 2 inteiros.',
         'Depois da vírgula: 0 décimos e 7 centésimos. A última casa ocupada é a dos centésimos.',
         'Lê-se a parte decimal pelo nome da última casa ocupada: "sete centésimos".']),

      Q('d-9n7-03', 'exemplo', 2,
        '<p>No número <b>3,452</b>, qual é o valor do algarismo 5?</p>',
        2, '0,05',
        [['5', 'Esqueceu que o 5 está depois da vírgula: ele não vale 5 inteiros.'],
         ['0,5', 'O 5 não está na casa dos décimos (1ª casa), e sim na dos centésimos (2ª casa).'],
         ['0,005', 'Confundiu centésimos com milésimos.']],
        ['As ordens depois da vírgula são: décimos, centésimos, milésimos.',
         'Em 3,452: 4 décimos, 5 centésimos e 2 milésimos.',
         'O 5 vale 5 centésimos: ' + F(5, 100) + ' = 0,05.']),

      Q('d-9n7-04', 'pratica', 1,
        '<p>Uma garrafinha de suco tem <b>0,5 L</b>. Isso é o mesmo que:</p>',
        3, '5 décimos de litro',
        [['5 centésimos de litro', '5 centésimos de litro seriam 0,05 L.'],
         ['50 décimos de litro', '50 décimos de litro são 5 litros inteiros.'],
         ['5 milésimos de litro', '5 milésimos de litro seriam 0,005 L.']],
        ['0,5 tem uma só casa depois da vírgula: a casa dos décimos.',
         '0,5 = ' + F(5, 10) + ': 5 décimos de litro (meio litro).']),

      Q('d-9n7-05', 'pratica', 1,
        '<p>A professora ditou o número "<b>sete décimos</b>". Como se escreve esse número?</p>',
        1, '0,7',
        [['0,07', '0,07 são sete centésimos.'],
         ['0,007', '0,007 são sete milésimos.'],
         ['7', 'Sete décimos é menos que 1 inteiro.']],
        ['Os décimos ocupam a 1ª casa depois da vírgula.',
         'Sete décimos: 0 inteiros e 7 na casa dos décimos, ou seja, 0,7.']),

      Q('d-9n7-06', 'pratica', 1,
        '<p>Um <b>centésimo</b> é igual a:</p>',
        2, F(1, 100),
        [[F(1, 10), 'Esse é um décimo.'],
         [F(1, 1000), 'Esse é um milésimo.'],
         ['100', 'Cem é um número inteiro. Um centésimo é uma das 100 partes iguais de um inteiro.']],
        ['Centésimo é cada uma das 100 partes iguais em que se divide um inteiro.',
         'Por isso, um centésimo = ' + F(1, 100) + ' = 0,01.']),

      Q('d-9n7-07', 'pratica', 1,
        '<p>Kauã tem <b>R$ 3,25</b> no cofrinho. Quantos centavos são?</p>',
        0, '325 centavos',
        [['25 centavos', 'Contou só os centavos depois da vírgula e esqueceu os 3 reais.'],
         ['32,5 centavos', 'Achou que 1 real tem 10 centavos. Ele tem 100.'],
         ['3.025 centavos', 'Escreveu 3 reais como 3.000 centavos. Mas 1 real = 100 centavos.']],
        ['1 centavo é um centésimo de real: R$ 0,01.',
         '3 reais = 300 centavos. Mais 25 centavos: 300 + 25 = 325 centavos.']),

      Q('d-9n7-08', 'pratica', 1,
        '<p>Qual destes números é o <b>maior</b>?</p>',
        3, '0,8',
        [['0,75', 'Achou que 75 é maior que 8. Compare casa por casa: 8 décimos é mais que 7 décimos.'],
         ['0,709', 'Achou que mais algarismos significa número maior.'],
         ['0,78', 'Comparou 78 com 8. Iguale as casas: 0,80 &gt; 0,78.']],
        ['Compare primeiro os décimos: 0,8 tem 8 décimos; os outros têm 7.',
         'Para conferir, iguale as casas: 0,800; 0,750; 0,709; 0,780. O maior é 0,800.']),

      Q('d-9n7-09', 'pratica', 1,
        '<p>Quanto é <b>3 + 0,4 + 0,02</b>?</p>',
        1, '3,42',
        [['3,6', 'Somou 4 + 2 como se fossem da mesma ordem. Mas 0,4 são décimos e 0,02 são centésimos.'],
         ['3,042', 'Colocou o 4 na casa dos centésimos.'],
         ['9', 'Somou 3 + 4 + 2, sem olhar as vírgulas.']],
        ['3 são as unidades, 0,4 são 4 décimos e 0,02 são 2 centésimos.',
         'Cada algarismo vai para a sua casa: 3,42.']),

      Q('d-9n7-10', 'pratica', 1,
        '<p>Quantos <b>décimos</b> formam 1 inteiro?</p>',
        2, '10',
        [['100', '100 é a quantidade de centésimos em 1 inteiro.'],
         ['1.000', '1.000 é a quantidade de milésimos em 1 inteiro.'],
         ['1', 'Um décimo é só uma das 10 partes do inteiro.']],
        ['Um décimo é ' + F(1, 10) + ' do inteiro: o inteiro foi dividido em 10 partes iguais.',
         'Então 1 inteiro = ' + F(10, 10) + ' = 10 décimos.']),

      Q('d-9n7-11', 'pratica', 1,
        '<p>Em qual número o algarismo <b>6</b> está na casa dos <b>milésimos</b>?</p>',
        0, '2,136',
        [['6,213', 'Aqui o 6 é a parte inteira (unidades).'],
         ['2,613', 'Aqui o 6 está na 1ª casa depois da vírgula: décimos.'],
         ['2,163', 'Aqui o 6 está na 2ª casa depois da vírgula: centésimos.']],
        ['Os milésimos ocupam a 3ª casa depois da vírgula.',
         'Em 2,136: 1 décimo, 3 centésimos e 6 milésimos.']),

      // reaproveitada de n-racionais-reta-5
      Q('d-9n7-12', 'pratica', 2,
        '<p>Qual lista está em ordem <b>crescente</b> (do menor para o maior)?</p>',
        3, '0,125; 0,45; ' + F(1, 2) + '; 0,6',
        [['0,6; ' + F(1, 2) + '; 0,45; 0,125', 'Achou que mais casas decimais significam número maior. Essa lista está, na verdade, do maior para o menor.'],
         [F(1, 2) + '; 0,125; 0,45; 0,6', 'Leu ' + F(1, 2) + ' como 0,12. Fração é divisão: 1 ÷ 2 = 0,5.'],
         ['0,125; 0,45; 0,6; ' + F(1, 2), 'Leu ' + F(1, 2) + ' como 1,2. Fração é divisão: 1 ÷ 2 = 0,5.']],
        ['Escreva todos na forma decimal: ' + F(1, 2) + ' = 0,5.',
         'Iguale as casas decimais: 0,600; 0,450; 0,500; 0,125.',
         'Do menor para o maior: 0,125 &lt; 0,450 &lt; 0,500 &lt; 0,600.']),

      Q('d-9n7-13', 'pratica', 2,
        '<p>Na corrida de 60 m, Bia fez o tempo de <b>9,47 segundos</b>. Arredondando para a casa dos <b>décimos</b>, o tempo fica:</p>',
        1, '9,5 segundos',
        [['9,4 segundos', 'Só apagou o 7. Como 7 é maior que 5, os décimos aumentam.'],
         ['9 segundos', 'Arredondou para o inteiro, e não para os décimos.'],
         ['10 segundos', 'Arredondou "para cima" duas vezes: 9,47 → 9,5 → 10. Pediu-se só até os décimos.']],
        ['Casa dos décimos: o 4 (9,<b>4</b>7). Olhe a casa seguinte, a dos centésimos: 7.',
         'Como 7 é 5 ou mais, aumenta-se 1 décimo: 9,4 vira 9,5.']),

      Q('d-9n7-14', 'pratica', 2,
        '<p>Lucas mede <b>1,48 m</b> de altura. No número 1,48, o algarismo <b>8</b> representa quantos centímetros?</p>',
        0, '8 cm',
        [['80 cm', '80 cm seriam 0,8 m: o 8 na casa dos décimos.'],
         ['0,8 cm', '1 centésimo de metro já é 1 cm inteiro.'],
         ['48 cm', '48 cm é o valor do 4 e do 8 juntos (0,48 m).']],
        ['O 8 está na 2ª casa depois da vírgula: são 8 centésimos de metro (0,08 m).',
         '1 m = 100 cm, então 1 centésimo de metro = 1 cm. Logo, 0,08 m = 8 cm.']),

      Q('d-9n7-15', 'pratica', 2,
        '<p>Quanto é <b>0,035 × 100</b>?</p>',
        2, '3,5',
        [['0,35', 'Deslocou a vírgula só uma casa. Multiplicar por 100 desloca duas.'],
         ['35', 'Deslocou a vírgula três casas, como se fosse × 1.000.'],
         ['0,00035', 'Deslocou a vírgula para a esquerda: isso é dividir por 100.']],
        ['Multiplicar por 100 faz cada algarismo subir duas ordens: os milésimos viram décimos, os centésimos viram unidades.',
         '0,035 → 0,35 → 3,5: a vírgula anda duas casas para a direita.']),

      Q('d-9n7-16', 'pratica', 2,
        '<p>Qual alternativa mostra a decomposição do número <b>5,208</b>?</p>',
        3, '5 unidades, 2 décimos e 8 milésimos',
        [['5 unidades, 2 décimos e 8 centésimos', 'Isso é 5,28. O zero ocupa a casa dos centésimos.'],
         ['5 unidades, 2 centésimos e 8 milésimos', 'Isso é 5,028.'],
         ['5 unidades, 20 décimos e 8 milésimos', '20 décimos são 2 inteiros: isso daria 7,008.']],
        ['Em 5,208: o 5 está nas unidades; depois da vírgula há 2 décimos, 0 centésimos e 8 milésimos.',
         'O zero só "guarda" a casa dos centésimos: 5 + 0,2 + 0,008 = 5,208.']),

      Q('d-9n7-17', 'pratica', 2,
        '<p>Na pesagem da Educação Física: Cícero, <b>42,5 kg</b>; Ravi, <b>42,48 kg</b>; Heitor, <b>42,09 kg</b>; Joaquim, <b>42,405 kg</b>. Quem é o mais pesado?</p>',
        0, 'Cícero',
        [['Ravi', 'Comparou 48 com 5. Iguale as casas: 42,50 &gt; 42,48.'],
         ['Joaquim', 'Achou que mais algarismos significa número maior.'],
         ['Heitor', 'Achou que o 9 é o maior algarismo. Mas em 42,09 ele está nos centésimos.']],
        ['Todos têm 42 inteiros. Compare os décimos: Cícero 5, Ravi 4, Heitor 0, Joaquim 4.',
         'Cícero tem mais décimos: é o mais pesado. Com 3 casas: 42,500 &gt; 42,480 &gt; 42,405 &gt; 42,090.']),

      Q('d-9n7-18', 'pratica', 2,
        '<p>No número <b>3,33</b>, o 3 da casa dos décimos vale quantas vezes o 3 da casa dos centésimos?</p>',
        2, '10 vezes',
        [['1 vez', 'Os algarismos são iguais, mas os valores não: 0,3 e 0,03.'],
         ['100 vezes', '100 vezes é a comparação entre o 3 das unidades e o 3 dos centésimos.'],
         ['3 vezes', 'O valor do algarismo depende da casa que ele ocupa, e não do próprio algarismo.']],
        ['3 décimos = 0,3 e 3 centésimos = 0,03.',
         'Cada casa vale 10 vezes a casa à sua direita: 0,03 × 10 = 0,3.']),

      Q('d-9n7-19', 'pratica', 2,
        '<p>Qual número é <b>igual</b> a 2,5?</p>',
        1, '2,50',
        [['2,05', 'O zero entre a vírgula e o 5 muda o valor: 2,05 tem 0 décimos.'],
         ['2,005', 'Aqui o 5 passou para os milésimos.'],
         ['25', 'Sem a vírgula, o número fica 10 vezes maior.']],
        ['Em 2,5 há 2 unidades e 5 décimos.',
         '2,50 tem 2 unidades, 5 décimos e 0 centésimos: o zero no fim não muda o valor.']),

      Q('d-9n7-20', 'pratica', 3,
        '<p>O número <b>3,4</b> é igual a quantos <b>centésimos</b>?</p>',
        3, '340',
        [['4', 'Contou só o algarismo depois da vírgula, e ele é dos décimos.'],
         ['34', '34 é a quantidade de décimos em 3,4.'],
         ['3.400', '3.400 é a quantidade de milésimos em 3,4.']],
        ['1 inteiro tem 100 centésimos, e 1 décimo tem 10 centésimos.',
         '3 inteiros = 300 centésimos; 4 décimos = 40 centésimos.',
         'Total: 300 + 40 = 340 centésimos. (De fato, 3,4 = 3,40.)']),

      Q('d-9n7-21', 'pratica', 3,
        '<p>Qual número fica <b>entre</b> 0,3 e 0,31?</p>',
        2, '0,305',
        [['0,35', 'Compare nos centésimos: 0,35 tem 5 centésimos e 0,31 tem 1. Então 0,35 &gt; 0,31.'],
         ['0,299', '0,299 é menor que 0,3 (que é 0,300).'],
         ['0,311', 'Achou que 0,311 vem antes de 0,31. Mas 0,311 &gt; 0,310.']],
        ['Escreva com 3 casas: 0,3 = 0,300 e 0,31 = 0,310.',
         'Entre 300 e 310 milésimos estão 301, 302, ..., 309 milésimos. O 0,305 é um deles.']),

      Q('d-9n7-22', 'pratica', 3,
        '<p>Que número é formado por <b>4 décimos + 15 centésimos + 3 milésimos</b>?</p>',
        0, '0,553',
        [['0,4153', 'Escreveu os números um ao lado do outro, sem trocar 10 centésimos por 1 décimo.'],
         ['0,418', 'Tratou 15 centésimos como 15 milésimos.'],
         ['4,153', 'Colocou o 4 na parte inteira.']],
        ['4 décimos = 0,4; 15 centésimos = 0,15; 3 milésimos = 0,003.',
         'Some alinhando as vírgulas: 0,400 + 0,150 + 0,003 = 0,553.',
         'Repare: 15 centésimos = 1 décimo e 5 centésimos. Por isso ficam 5 décimos.']),

      Q('d-9n7-23', 'pratica', 3,
        '<p>Quantas moedas de <b>1 centavo</b> são necessárias para formar <b>5 décimos de real</b>?</p>',
        1, '50',
        [['5', '5 décimos de real não são 5 centavos: 5 centavos = R$ 0,05.'],
         ['500', '500 centavos são R$ 5,00.'],
         ['10', '10 moedas de 1 centavo formam só R$ 0,10, que é 1 décimo de real.']],
        ['5 décimos de real = R$ 0,50.',
         '1 centavo é R$ 0,01 (um centésimo de real). R$ 0,50 são 50 centésimos: 50 moedas.']),

      Q('d-9n7-24', 'pratica', 3,
        '<p>Na olimpíada de matemática, a professora ditou: "<b>doze inteiros e cinco milésimos</b>". Qual número ela ditou?</p>',
        3, '12,005',
        [['12,5', '12,5 são doze inteiros e cinco décimos.'],
         ['12,05', '12,05 são doze inteiros e cinco centésimos.'],
         ['125', 'Juntou o 12 e o 5 sem vírgula.']],
        ['Os milésimos ocupam a 3ª casa depois da vírgula.',
         'Cinco milésimos: 0 décimos, 0 centésimos e 5 milésimos, ou seja, 0,005.',
         '12 + 0,005 = 12,005.']),

      Q('d-9n7-25', 'pratica', 3,
        '<p>Uma caixa com <b>100 lápis</b> custa <b>R$ 45,00</b>. Qual é o preço de cada lápis?</p>',
        2, 'R$ 0,45',
        [['R$ 4,50', 'Deslocou a vírgula só uma casa: isso é dividir por 10.'],
         ['R$ 4.500,00', 'Multiplicou por 100 em vez de dividir.'],
         ['R$ 0,045', 'Deslocou a vírgula três casas: isso é dividir por 1.000.']],
        ['Dividir por 100 desloca a vírgula duas casas para a esquerda.',
         'R$ 45,00 ÷ 100 = R$ 0,45: cada lápis custa 45 centavos.'])
    ]
  });

  // =====================================================================
  // 9N8 — Números racionais na reta numérica
  // =====================================================================
  lista({
    id: 'd-9n8', titulo: 'Frações e decimais na reta numérica', anos: [6, 7], eixo: 'Números', descritores: ['9N8'],
    lab: { pagina: 'numeros.html', aba: 'Reta Numérica' },
    objetivo: 'Associar números racionais (frações e decimais, positivos e negativos) a pontos da reta numérica, e usar a reta para comparar e ordenar.',
    questoes: [
      // reaproveitada de n-racionais-reta-1
      Q('d-9n8-01', 'exemplo', 1,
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

      Q('d-9n8-02', 'exemplo', 2,
        '<p>Entre 2,3 e 2,4, a reta foi dividida em 10 partes iguais.</p>' +
        reta({ de: 2.3, ate: 2.4, passo: 0.01, rotulos: [2.3, 2.4], pontos: [['P', 2.37]] }) +
        '<p>Que número o ponto <b>P</b> representa?</p>',
        0, '2,37',
        [['2,7', 'Contou as 7 partes como décimos. Mas, entre 2,3 e 2,4, cada parte vale 1 centésimo.'],
         ['2,307', 'Cada parte vale 1 centésimo, e não 1 milésimo.'],
         ['0,07', 'Achou só o tamanho do trecho andado e esqueceu de partir de 2,3.']],
        ['De 2,3 até 2,4 a distância é 0,1 (1 décimo).',
         'Dividindo 1 décimo em 10 partes iguais, cada parte vale 1 centésimo: 0,01.',
         'P está 7 partes depois de 2,3: 2,3 + 0,07 = 2,37.']),

      Q('d-9n8-03', 'exemplo', 2,
        reta({ de: -2, ate: 1, passo: 0.25, rotulos: [-2, -1, 0, 1], pontos: [['P', -1.25]] }) +
        '<p>Na reta acima, cada unidade foi dividida em 4 partes iguais. Que número o ponto <b>P</b> representa?</p>',
        3, '−1,25',
        [['−0,75', 'Fez −1 + 0,25. À esquerda do −1 os números diminuem: −1 − 0,25.'],
         ['1,25', 'Esqueceu o sinal: P está à esquerda do zero.'],
         ['−1,1', 'Achou que cada parte vale 0,1. Com 4 partes por unidade, cada uma vale 0,25.']],
        ['Cada unidade tem 4 partes: cada parte vale ' + F(1, 4) + ' = 0,25.',
         'P está entre −2 e −1, uma parte à esquerda do −1.',
         'À esquerda, os números diminuem: −1 − 0,25 = −1,25.']),

      // reaproveitada de n-racionais-reta-4
      Q('d-9n8-04', 'pratica', 1,
        '<p>Entre 0 e 1, a reta foi dividida em partes iguais.</p>' +
        reta({ de: 0, ate: 1, passo: 0.1, rotulos: [0, 1], pontos: [['P', 0.7]] }) +
        '<p>Que número decimal o ponto <b>P</b> representa?</p>',
        3, '0,7',
        [['0,07', 'Cada parte vale 1 décimo (0,1), e não 1 centésimo.'],
         ['7', 'Esqueceu que P está entre 0 e 1.'],
         ['0,3', 'Contou as partes a partir do 1, de trás para a frente.']],
        ['De 0 a 1 há 10 partes iguais: cada uma vale ' + F(1, 10) + ' = 0,1.',
         'P está na 7ª marca depois do zero: 7 × 0,1 = 0,7.']),

      Q('d-9n8-05', 'pratica', 1,
        reta({ de: 0, ate: 2, passo: 0.25, rotulos: [0, 1, 2], pontos: [['A', 0.25], ['B', 0.75], ['C', 1.25], ['D', 1.75]] }) +
        '<p>Qual ponto da reta representa o número ' + F(3, 4) + '?</p>',
        1, 'Ponto B',
        [['Ponto A', 'Esse ponto é ' + F(1, 4) + ': só 1 das 4 partes.'],
         ['Ponto C', 'Esse ponto é ' + F(5, 4) + ' = 1,25: já passou do 1.'],
         ['Ponto D', 'Esse ponto é 1 + ' + F(3, 4) + ' = 1,75: contou ' + F(3, 4) + ' depois do 1.']],
        ['Cada unidade foi dividida em 4 partes: cada parte vale ' + F(1, 4) + '.',
         F(3, 4) + ' são 3 partes a partir do zero, antes de chegar ao 1: é o ponto B.']),

      Q('d-9n8-06', 'pratica', 1,
        '<p>Na reta, cada unidade foi dividida em 10 partes iguais.</p>' +
        reta({ de: 0, ate: 2, passo: 0.1, rotulos: [0, 1, 2], pontos: [['A', 0.3], ['B', 1.2]] }) +
        '<p>Qual é a distância entre os pontos <b>A</b> e <b>B</b>?</p>',
        2, '0,9',
        [['1,5', 'Somou as posições (0,3 + 1,2) em vez de subtrair.'],
         ['9', 'Contou 9 partes, mas cada parte vale 0,1, e não 1.'],
         ['0,8', 'Contou os tracinhos entre A e B (8), e não as partes (9).']],
        ['A = 0,3 e B = 1,2.',
         'Distância = 1,2 − 0,3 = 0,9. (São 9 partes de 0,1.)']),

      Q('d-9n8-07', 'pratica', 1,
        '<p>Cada unidade da reta foi dividida em 3 partes iguais.</p>' +
        reta({ de: 0, ate: 2, passo: 1 / 3, rotulos: [0, 1, 2], pontos: [['P', 5 / 3]] }) +
        '<p>Que fração o ponto <b>P</b> representa?</p>',
        3, F(5, 3),
        [[F(5, 6), 'Contou 5 partes, mas usou o total de partes da figura (6). Cada unidade tem 3 partes.'],
         [F(2, 3), 'Olhou só o pedaço depois do 1 e esqueceu a unidade inteira.'],
         [F(3, 5), 'Inverteu numerador e denominador.']],
        ['Cada parte vale ' + F(1, 3) + '.',
         'Do 0 até P há 5 partes: 5 × ' + F(1, 3) + ' = ' + F(5, 3) + '. (Ou: P = 1 + ' + F(2, 3) + '.)']),

      Q('d-9n8-08', 'pratica', 1,
        '<p>Observe os pontos A e B na reta.</p>' +
        reta({ de: 0, ate: 1, passo: 0.1, rotulos: [0, 1], pontos: [['A', 0.3], ['B', 0.8]] }) +
        '<p>Qual número fica <b>entre</b> A e B?</p>',
        0, '0,5',
        [['0,2', '0,2 fica à esquerda de A, que é 0,3.'],
         ['0,9', '0,9 fica à direita de B, que é 0,8.'],
         ['0,08', '0,08 são 8 centésimos: fica antes de 0,1, à esquerda de A.']],
        ['Cada parte vale 0,1: A = 0,3 e B = 0,8.',
         'Entre eles ficam 0,4; 0,5; 0,6; 0,7 (e muitos outros). Das alternativas, só 0,5.']),

      Q('d-9n8-09', 'pratica', 1,
        reta({ de: 0, ate: 2, passo: 0.1, rotulos: [0, 1, 2], pontos: [['A', 0.2], ['B', 0.4], ['C', 0.7], ['D', 1.2]] }) +
        '<p>Qual ponto representa um número <b>maior que ' + F(1, 2) + '</b> e <b>menor que 1</b>?</p>',
        2, 'Ponto C',
        [['Ponto A', 'A = 0,2, que é menor que ' + F(1, 2) + ' = 0,5.'],
         ['Ponto B', 'B = 0,4, que é menor que ' + F(1, 2) + ' = 0,5.'],
         ['Ponto D', 'D = 1,2, que é maior que 1.']],
        [F(1, 2) + ' = 0,5: fica no meio, entre 0 e 1.',
         'O número procurado fica entre 0,5 e 1. Só o ponto C (0,7) está nesse trecho.']),

      Q('d-9n8-10', 'pratica', 1,
        '<p>Entre 0 e 1, a reta foi dividida em 5 partes iguais.</p>' +
        reta({ de: 0, ate: 1, passo: 0.2, rotulos: [0, 1], pontos: [['P', 0.6]] }) +
        '<p>Que número decimal o ponto <b>P</b> representa?</p>',
        1, '0,6',
        [['0,3', 'Achou que cada parte vale 0,1. Com 5 partes, cada uma vale 0,2.'],
         ['3', 'Contou as partes, mas esqueceu que P está entre 0 e 1.'],
         ['0,35', 'Juntou o 3 (partes até P) e o 5 (total de partes).']],
        ['De 0 a 1 há 5 partes iguais: cada uma vale ' + F(1, 5) + ' = 0,2.',
         'P está na 3ª marca: 3 × 0,2 = 0,6.']),

      Q('d-9n8-11', 'pratica', 1,
        reta({ de: 0, ate: 8, passo: 0.5, rotulos: [0, 1, 2, 3, 4, 5, 6, 7, 8] }) +
        '<p>Em que trecho da reta fica o número ' + F(7, 2) + '?</p>',
        0, 'Entre 3 e 4',
        [['Entre 7 e 8', 'Olhou só o numerador. ' + F(7, 2) + ' = 7 ÷ 2.'],
         ['Entre 2 e 3', 'Errou a divisão: 7 ÷ 2 = 3,5.'],
         ['Entre 0 e 1', 'Achou que toda fração é menor que 1. Isso só vale quando o numerador é menor que o denominador.']],
        [F(7, 2) + ' = 7 ÷ 2 = 3,5.',
         '3,5 fica entre 3 e 4, bem no meio do trecho.']),

      // reaproveitada de n-racionais-reta-6
      Q('d-9n8-12', 'pratica', 2,
        reta({ de: -3, ate: 2, passo: 0.5, rotulos: [-3, -2, -1, 0, 1, 2], pontos: [['P', -3], ['Q', -1.5], ['R', -0.5], ['S', 1.5]] }) +
        '<p>Na reta acima, qual ponto representa o número −' + F(3, 2) + '?</p>',
        1, 'Ponto Q',
        [['Ponto P', 'Usou só o numerador (−3). Mas −' + F(3, 2) + ' é −3 ÷ 2 = −1,5.'],
         ['Ponto R', 'Andou 3 metades a partir do −2, e não a partir do zero.'],
         ['Ponto S', 'Esqueceu o sinal: ' + F(3, 2) + ' é positivo, −' + F(3, 2) + ' é negativo.']],
        ['Cada unidade foi dividida em 2 partes: cada parte vale ' + F(1, 2) + ' = 0,5.',
         '−' + F(3, 2) + ' = −1,5: fica entre −2 e −1, exatamente no meio.',
         'O ponto nessa posição é o Q.']),

      Q('d-9n8-13', 'pratica', 2,
        reta({ de: -2, ate: 2, passo: 0.5, rotulos: [-2, -1, 0, 1, 2], pontos: [['A', -1.5], ['B', -0.5], ['C', 0.5], ['D', 1.5]] }) +
        '<p>Qual ponto representa o <b>oposto</b> de 1,5?</p>',
        0, 'Ponto A',
        [['Ponto B', 'B = −0,5. O oposto de 1,5 fica à mesma distância do zero: 1,5 unidade.'],
         ['Ponto C', 'C = 0,5 é positivo.'],
         ['Ponto D', 'D é o próprio 1,5, e não o seu oposto.']],
        ['O oposto de um número fica do outro lado do zero, à mesma distância.',
         '1,5 está 1,5 unidade à direita do zero. O oposto, −1,5, está 1,5 unidade à esquerda: ponto A.']),

      Q('d-9n8-14', 'pratica', 2,
        '<p>A reta entre 0 e 1 foi dividida em 6 partes iguais.</p>' +
        reta({ de: 0, ate: 1, passo: 1 / 6, rotulos: [0, 1], pontos: [['P', 4 / 6]] }) +
        '<p>Qual fração <b>irredutível</b> o ponto <b>P</b> representa?</p>',
        3, F(2, 3),
        [[F(4, 7), 'Contou os 7 tracinhos em vez das 6 partes.'],
         [F(1, 3), 'Contou as partes a partir do 1, de trás para a frente.'],
         [F(3, 2), 'Simplificou e inverteu a fração.']],
        ['Cada parte vale ' + F(1, 6) + '. P está na 4ª marca: ' + F(4, 6) + '.',
         'Simplificando por 2: ' + F(4, 6) + ' = ' + F(2, 3) + '.']),

      Q('d-9n8-15', 'pratica', 2,
        '<p>Uma formiga está no número <b>0,8</b> da reta e anda <b>0,5</b> para a direita.</p>' +
        reta({ de: 0, ate: 2, passo: 0.1, rotulos: [0, 1, 2], pontos: [['A', 0.3], ['B', 0.85], ['C', 1.3], ['D', 1.8]] }) +
        '<p>Em qual ponto ela para?</p>',
        2, 'Ponto C',
        [['Ponto A', 'Andou para a esquerda: 0,8 − 0,5 = 0,3.'],
         ['Ponto B', 'Andou só 0,05: tratou 0,5 como 5 centésimos.'],
         ['Ponto D', 'Andou 1 unidade inteira, e não 0,5.']],
        ['Andar para a direita é somar: 0,8 + 0,5 = 1,3.',
         'Cada parte da reta vale 0,1: 1,3 fica 3 partes depois do 1. É o ponto C.']),

      Q('d-9n8-16', 'pratica', 2,
        '<p>Na reta, só o 0 e o 2 estão escritos. O trecho entre eles foi dividido em partes iguais.</p>' +
        reta({ de: 0, ate: 2, passo: 0.25, rotulos: [0, 2], pontos: [['P', 1.5]] }) +
        '<p>Que número o ponto <b>P</b> representa?</p>',
        0, '1,5',
        [['0,6', 'Achou que cada parte vale 0,1. São 8 partes para 2 unidades: cada uma vale 0,25.'],
         ['6', 'Contou as partes, mas não descobriu quanto cada uma vale.'],
         ['0,75', 'Calculou ' + F(6, 8) + ' como se o trecho todo fosse 1 unidade. Mas ele vai de 0 a 2.']],
        ['De 0 a 2 há 8 partes iguais: cada parte vale 2 ÷ 8 = 0,25.',
         'P está na 6ª marca: 6 × 0,25 = 1,5.']),

      Q('d-9n8-17', 'pratica', 2,
        '<p>Os números ' + F(1, 2) + ', 0,3 e ' + F(4, 5) + ' foram marcados na reta, fora de ordem, nos pontos A, B e C.</p>' +
        reta({ de: 0, ate: 1, passo: 0.1, rotulos: [0, 1], pontos: [['A', 0.3], ['B', 0.5], ['C', 0.8]] }) +
        '<p>Qual associação está correta?</p>',
        3, 'A = 0,3; B = ' + F(1, 2) + '; C = ' + F(4, 5),
        [['A = ' + F(1, 2) + '; B = 0,3; C = ' + F(4, 5), 'Achou ' + F(1, 2) + ' menor que 0,3 porque 1 &lt; 3. Mas ' + F(1, 2) + ' = 0,5.'],
         ['A = 0,3; B = ' + F(4, 5) + '; C = ' + F(1, 2), 'Achou ' + F(4, 5) + ' menor que ' + F(1, 2) + '. Mas ' + F(4, 5) + ' = 0,8.'],
         ['A = ' + F(4, 5) + '; B = ' + F(1, 2) + '; C = 0,3', 'Pôs os números do maior para o menor. Na reta, quem está mais à direita é maior.']],
        ['Na forma decimal: ' + F(1, 2) + ' = 0,5 e ' + F(4, 5) + ' = 0,8.',
         'Ordem crescente: 0,3 &lt; 0,5 &lt; 0,8. Na reta, da esquerda para a direita, ficam A, B e C.']),

      Q('d-9n8-18', 'pratica', 2,
        '<p>Na reta, o ponto M representa ' + F(1, 3) + ' e o ponto N representa ' + F(1, 2) + '.</p>' +
        reta({ de: 0, ate: 1, passo: 1 / 6, rotulos: [0, 1], pontos: [['M', 1 / 3], ['N', 1 / 2]] }) +
        '<p>Qual destes números fica <b>entre</b> M e N?</p>',
        2, '0,4',
        [['0,3', '0,3 é menor que ' + F(1, 3) + ' = 0,333...'],
         ['0,6', '0,6 é maior que ' + F(1, 2) + ' = 0,5.'],
         ['0,25', '0,25 = ' + F(1, 4) + ', que fica antes de ' + F(1, 3) + '.']],
        ['Na forma decimal: ' + F(1, 3) + ' = 0,333... e ' + F(1, 2) + ' = 0,5.',
         'Entre 0,333... e 0,5 está o 0,4. (0,3 e 0,25 ficam antes de M; 0,6 fica depois de N.)']),

      Q('d-9n8-19', 'pratica', 2,
        '<p>Entre 0 e 1, a reta foi dividida em 5 partes iguais.</p>' +
        reta({ de: 0, ate: 1, passo: 0.2, rotulos: [0, 1], pontos: [['A', 0.2], ['B', 0.4], ['C', 0.6], ['D', 0.8]] }) +
        '<p>O número ' + F(1, 2) + ' fica entre quais pontos?</p>',
        1, 'Entre B e C',
        [['Entre A e B', 'Entre A e B ficam os números de 0,2 a 0,4. Mas ' + F(1, 2) + ' = 0,5.'],
         ['Entre C e D', 'Entre C e D ficam os números de 0,6 a 0,8, e 0,5 é menor que 0,6.'],
         ['Entre D e o 1', 'Achou que ' + F(1, 2) + ' fica perto do 1. Ele fica exatamente no meio, entre 0 e 1.']],
        ['Cada parte vale ' + F(1, 5) + ' = 0,2: A = 0,2; B = 0,4; C = 0,6; D = 0,8.',
         F(1, 2) + ' = 0,5, e 0,4 &lt; 0,5 &lt; 0,6: fica entre B e C.']),

      // reaproveitada de n-racionais-reta-7
      Q('d-9n8-20', 'pratica', 3,
        '<p>Na reta numérica, o ponto <b>M</b> fica exatamente no meio entre ' + F(2, 5) + ' e ' + F(1, 2) + '. Qual número M representa?</p>',
        2, '0,45',
        [[F(3, 7), 'Somou numeradores e denominadores: (2 + 1)/(5 + 2). ' + F(3, 7) + ' fica entre os dois números, mas não no meio.'],
         ['0,9', 'Somou 0,4 + 0,5 e esqueceu de dividir por 2.'],
         [F(1, 10), 'Calculou a distância entre os números (0,5 − 0,4), e não o ponto do meio.']],
        ['Em decimal: ' + F(2, 5) + ' = 0,4 e ' + F(1, 2) + ' = 0,5.',
         'O ponto do meio é a média: (0,4 + 0,5) ÷ 2 = 0,9 ÷ 2 = 0,45.',
         'Confira: 0,4 &lt; 0,45 &lt; 0,5, e de M até cada lado a distância é 0,05.']),

      Q('d-9n8-21', 'pratica', 3,
        '<p>Na reta, as marcas estão igualmente espaçadas. Só os números 0,4 e 0,8 estão escritos.</p>' +
        reta({ de: 0.3, ate: 1.2, passo: 0.1, rotulos: [0.4, 0.8], pontos: [['P', 1.1]] }) +
        '<p>Que número o ponto <b>P</b> representa?</p>',
        3, '1,1',
        [['1,4', 'Achou que cada parte vale 0,8 ÷ 4 = 0,2. Mas de 0,4 a 0,8 a distância é só 0,4.'],
         ['2', 'Achou que cada parte vale 0,4.'],
         ['1', 'Contou só 2 partes depois do 0,8. São 3.']],
        ['De 0,4 até 0,8 há 4 partes, e a distância é 0,8 − 0,4 = 0,4.',
         'Cada parte vale 0,4 ÷ 4 = 0,1.',
         'P está 3 partes depois do 0,8: 0,8 + 3 × 0,1 = 1,1.']),

      Q('d-9n8-22', 'pratica', 3,
        reta({ de: -2, ate: 1, passo: 1 / 3, rotulos: [-2, -1, 0, 1], pontos: [['P', -4 / 3]] }) +
        '<p>Cada unidade foi dividida em 3 partes iguais. Que número o ponto <b>P</b> representa?</p>',
        0, '−' + F(4, 3),
        [['−' + F(2, 3), 'Contou as 2 partes entre o −2 e P. A posição se conta a partir do zero: são 4 partes.'],
         [F(4, 3), 'Esqueceu o sinal: P está à esquerda do zero.'],
         ['−' + F(3, 4), 'Inverteu numerador e denominador.']],
        ['Cada parte vale ' + F(1, 3) + '.',
         'Do zero até P, indo para a esquerda, há 4 partes: P = −' + F(4, 3) + '.',
         'Confira: −' + F(4, 3) + ' = −1 − ' + F(1, 3) + ' ≈ −1,33, que fica entre −2 e −1.']),

      Q('d-9n8-23', 'pratica', 3,
        '<p>Na reta, o ponto A representa ' + F(1, 4) + ' e o ponto B representa ' + F(5, 2) + '.</p>' +
        reta({ de: 0, ate: 3, passo: 0.25, rotulos: [0, 1, 2, 3], pontos: [['A', 0.25], ['B', 2.5]] }) +
        '<p>Qual é a distância entre A e B?</p>',
        2, F(9, 4),
        [[F(11, 4), 'Somou as frações em vez de subtrair.'],
         ['2', 'Subtraiu só os numeradores (5 − 1 = 4) e dividiu por 2.'],
         [F(9, 2), 'Trocou ' + F(5, 2) + ' por ' + F(10, 4) + ', mas deixou o denominador 2 no resultado.']],
        ['Distância = maior − menor: ' + F(5, 2) + ' − ' + F(1, 4) + '.',
         F(5, 2) + ' = ' + F(10, 4) + '. Então ' + F(10, 4) + ' − ' + F(1, 4) + ' = ' + F(9, 4) + '.',
         'Na reta: de A até B há 9 partes de ' + F(1, 4) + '. (' + F(9, 4) + ' = 2,25.)']),

      Q('d-9n8-24', 'pratica', 3,
        '<p>Numa trilha de <b>2 km</b> até o açude, há placas a cada 0,25 km. Maria parou na placa M.</p>' +
        reta({ de: 0, ate: 2, passo: 0.25, rotulos: [0, 1, 2], pontos: [['M', 1.75]] }) +
        '<p>Quantos quilômetros faltam para ela chegar ao açude?</p>',
        1, '0,25 km',
        [['1,75 km', 'Esse é o caminho que Maria já andou.'],
         ['0,1 km', 'Achou que cada parte vale 0,1 km. Cada km tem 4 partes de 0,25 km.'],
         ['3,75 km', 'Somou 2 + 1,75 em vez de subtrair.']],
        ['Cada parte vale 0,25 km (há 4 partes em cada km).',
         'M está na 7ª placa: 7 × 0,25 = 1,75 km.',
         'Faltam 2 − 1,75 = 0,25 km.']),

      Q('d-9n8-25', 'pratica', 3,
        '<p>Os números −1,5; ' + F(1, 2) + '; −0,75 e 0,2 serão marcados nesta reta.</p>' +
        reta({ de: -2, ate: 1, passo: 0.25, rotulos: [-2, -1, 0, 1] }) +
        '<p>Em que ordem eles aparecem, da <b>esquerda para a direita</b>?</p>',
        0, '−1,5; −0,75; 0,2; ' + F(1, 2),
        [['−0,75; −1,5; 0,2; ' + F(1, 2), 'Achou −0,75 menor que −1,5. Nos negativos, quanto mais longe do zero, menor o número.'],
         ['0,2; ' + F(1, 2) + '; −0,75; −1,5', 'Começou pelos positivos. Na reta, os negativos ficam à esquerda do zero.'],
         ['−1,5; −0,75; ' + F(1, 2) + '; 0,2', 'Leu ' + F(1, 2) + ' como 0,12. Mas ' + F(1, 2) + ' = 0,5.']],
        ['Na forma decimal: ' + F(1, 2) + ' = 0,5.',
         'Os negativos ficam à esquerda do zero; quanto mais longe do zero, menor: −1,5 &lt; −0,75.',
         'Os positivos: 0,2 &lt; 0,5. Ordem: −1,5; −0,75; 0,2; ' + F(1, 2) + '.'])
    ]
  });

  // =====================================================================
  // 9N9 — Problemas com operações com números racionais
  // =====================================================================
  lista({
    id: 'd-9n9', titulo: 'Problemas com operações com frações e decimais', anos: [6, 7], eixo: 'Números', descritores: ['9N9'],
    lab: { pagina: 'numeros.html', aba: 'Frações Equivalentes' },
    objetivo: 'Resolver problemas com adição, subtração, multiplicação, divisão e potenciação de números racionais (frações e decimais, positivos e negativos).',
    questoes: [
      // reaproveitada de n-operacoes-fracoes-1
      Q('d-9n9-01', 'exemplo', 2,
        '<p>Joana pintou ' + F(1, 2) + ' do muro da escola de manhã e ' + F(1, 3) + ' à tarde. Que fração do muro ela pintou ao todo?</p>',
        1, F(5, 6),
        [[F(2, 5), 'Somou numeradores e denominadores. Só se somam os numeradores quando os denominadores são iguais.'],
         [F(2, 6), 'Usou o denominador 6, mas não ajustou os numeradores.'],
         [F(1, 6), 'Subtraiu em vez de somar.']],
        ['Para somar, as frações precisam ter o mesmo denominador.',
         'MMC(2, 3) = 6. Então ' + F(1, 2) + ' = ' + F(3, 6) + ' e ' + F(1, 3) + ' = ' + F(2, 6) + '.',
         F(3, 6) + ' + ' + F(2, 6) + ' = ' + F(5, 6) + ' (somam-se os numeradores e mantém-se o denominador).',
         'Ainda falta pintar ' + F(1, 6) + ' do muro.']),

      // reaproveitada de n-operacoes-fracoes-2
      Q('d-9n9-02', 'exemplo', 2,
        '<p>Na feira, seu Zé comprou <b>1,5 kg</b> de feijão. O quilo custa <b>R$ 8,40</b>. Quanto ele pagou?</p>',
        3, 'R$ 12,60',
        [['R$ 9,90', 'Somou 1,5 + 8,40. O certo é multiplicar.'],
         ['R$ 126,00', 'Multiplicou, mas contou só 2 casas decimais. São 3 (1 + 2).'],
         ['R$ 1,26', 'Colocou a vírgula no lugar errado: são 3 casas decimais no total (1 + 2), e não 4.']],
        ['1 kg custa R$ 8,40. Meio quilo (0,5 kg) custa a metade: R$ 4,20.',
         '1,5 kg = 1 kg + 0,5 kg: R$ 8,40 + R$ 4,20 = R$ 12,60.',
         'Pela conta: 15 × 840 = 12.600. São 3 casas decimais (1 + 2): 12,600, ou seja, R$ 12,60.']),

      Q('d-9n9-03', 'exemplo', 1,
        '<p>Lívia comprou um caderno de <b>R$ 7,50</b> e uma caneta de <b>R$ 2,85</b>. Pagou com uma nota de <b>R$ 20,00</b>. Quanto recebeu de troco?</p>',
        2, 'R$ 9,65',
        [['R$ 10,35', 'Parou na soma dos preços: esse é o total da compra.'],
         ['R$ 9,75', 'Errou o "empresta um" nos décimos: o certo é 9 − 3 = 6, e não 10 − 3 = 7.'],
         ['R$ 30,35', 'Somou tudo, inclusive a nota.']],
        ['Total da compra: 7,50 + 2,85 = 10,35 (alinhe as vírgulas).',
         'Troco: 20,00 − 10,35 = 9,65.',
         'Confira: 10,35 + 9,65 = 20,00.']),

      // reaproveitada de n-operacoes-fracoes-3
      Q('d-9n9-04', 'pratica', 1,
        '<p>Caio leu ' + F(3, 5) + ' de um livro ontem e ' + F(1, 5) + ' hoje. Que fração do livro ele já leu?</p>',
        0, F(4, 5),
        [[F(4, 10), 'Somou também os denominadores. Com denominadores iguais, soma-se só o numerador.'],
         [F(3, 25), 'Multiplicou as frações.'],
         [F(4, 25), 'Somou os numeradores, mas multiplicou os denominadores.']],
        ['Os denominadores são iguais (5): somamos só os numeradores.',
         '3 + 1 = 4, então ' + F(3, 5) + ' + ' + F(1, 5) + ' = ' + F(4, 5) + '.']),

      // reaproveitada de n-operacoes-fracoes-4
      Q('d-9n9-05', 'pratica', 1,
        '<p>Quanto é ' + F(2, 3) + ' × ' + F(3, 4) + '? (Dê a resposta simplificada.)</p>',
        2, F(1, 2),
        [[F(5, 7), 'Somou numeradores e denominadores.'],
         [F(8, 9), 'Multiplicou em cruz, como se fosse uma divisão.'],
         [F(17, 12), 'Somou as frações em vez de multiplicar.']],
        ['Na multiplicação, multiplica-se numerador por numerador e denominador por denominador: ' + F('2 × 3', '3 × 4') + ' = ' + F(6, 12) + '.',
         'Simplificando por 6: ' + F(6, 12) + ' = ' + F(1, 2) + '.']),

      Q('d-9n9-06', 'pratica', 1,
        '<p>Uma pizza foi dividida em 8 pedaços iguais. No almoço, comeram ' + F(3, 8) + ' da pizza e, no jantar, ' + F(2, 8) + '. Que fração da pizza sobrou?</p>',
        3, F(3, 8),
        [[F(5, 8), 'Essa é a parte que foi comida, e não a que sobrou.'],
         [F(5, 16), 'Somou também os denominadores.'],
         [F(1, 8), 'Fez ' + F(3, 8) + ' − ' + F(2, 8) + ' em vez de tirar do inteiro o que foi comido.']],
        ['Comeram: ' + F(3, 8) + ' + ' + F(2, 8) + ' = ' + F(5, 8) + '.',
         'A pizza inteira é ' + F(8, 8) + '. Sobrou: ' + F(8, 8) + ' − ' + F(5, 8) + ' = ' + F(3, 8) + '.']),

      Q('d-9n9-07', 'pratica', 1,
        '<p>Um caderno custa <b>R$ 4,75</b>. Quanto custam <b>4 cadernos</b>?</p>',
        1, 'R$ 19,00',
        [['R$ 16,75', 'Multiplicou só os reais (4 × 4) e não multiplicou os centavos.'],
         ['R$ 8,75', 'Somou 4 + 4,75 em vez de multiplicar.'],
         ['R$ 190,00', 'Errou a vírgula: 4,75 tem 2 casas decimais.']],
        ['4 × 4,75 = 4 × 4 + 4 × 0,75 = 16 + 3 = 19.',
         'Os 4 cadernos custam R$ 19,00.']),

      Q('d-9n9-08', 'pratica', 1,
        '<p>Uma corda de <b>4,5 m</b> foi cortada em <b>3 pedaços</b> iguais para a quadrilha. Quanto mede cada pedaço?</p>',
        0, '1,5 m',
        [['15 m', 'Esqueceu a vírgula: fez 45 ÷ 3 = 15.'],
         ['13,5 m', 'Multiplicou por 3 em vez de dividir.'],
         ['7,5 m', 'Somou 4,5 + 3.']],
        ['4,5 ÷ 3: 4 ÷ 3 = 1 e sobra 1 inteiro, que são 10 décimos.',
         '10 décimos + 5 décimos = 15 décimos; 15 ÷ 3 = 5 décimos. Cada pedaço: 1,5 m.',
         'Confira: 3 × 1,5 = 4,5.']),

      Q('d-9n9-09', 'pratica', 1,
        '<p>Rafael correu <b>1,2 km</b> de manhã e <b>0,85 km</b> à tarde. Quantos quilômetros ele correu no dia?</p>',
        2, '2,05 km',
        [['0,97 km', 'Alinhou os números pela direita, e não pela vírgula: somou 12 + 85.'],
         ['1,05 km', 'Esqueceu o "vai um": 2 décimos + 8 décimos = 10 décimos = 1 inteiro.'],
         ['20,5 km', 'Pôs a vírgula no lugar errado no resultado.']],
        ['Escreva com o mesmo número de casas: 1,20 + 0,85.',
         'Some alinhando as vírgulas: 1,20 + 0,85 = 2,05 km.']),

      Q('d-9n9-10', 'pratica', 1,
        '<p>Com <b>3 kg</b> de farinha, quantos pacotes de ' + F(1, 2) + ' kg dá para encher?</p>',
        3, '6',
        [['1,5', 'Dividiu 3 por 2. Mas a pergunta é quantas metades cabem em 3.'],
         ['3,5', 'Somou 3 + ' + F(1, 2) + '.'],
         ['2,5', 'Subtraiu 3 − ' + F(1, 2) + '.']],
        ['Queremos saber quantas vezes ' + F(1, 2) + ' cabe em 3: 3 ÷ ' + F(1, 2) + '.',
         'Cada quilo dá 2 pacotes de meio quilo: 3 × 2 = 6 pacotes.']),

      Q('d-9n9-11', 'pratica', 1,
        '<p>Sobrou ' + F(3, 4) + ' de uma barra de rapadura. Bruno comeu <b>a metade</b> do que sobrou. Que fração da barra inteira ele comeu?</p>',
        1, F(3, 8),
        [[F(3, 2), 'Multiplicou por 2 em vez de dividir por 2.'],
         [F(1, 4), 'Fez ' + F(3, 4) + ' − ' + F(1, 2) + '.'],
         [F(5, 4), 'Fez ' + F(3, 4) + ' + ' + F(1, 2) + '.']],
        ['A metade de ' + F(3, 4) + ' é ' + F(1, 2) + ' × ' + F(3, 4) + '.',
         F(1, 2) + ' × ' + F(3, 4) + ' = ' + F('1 × 3', '2 × 4') + ' = ' + F(3, 8) + '.']),

      // reaproveitada de n-operacoes-fracoes-5
      Q('d-9n9-12', 'pratica', 2,
        '<p>Uma garrafa tem ' + F(3, 4) + ' de litro de suco. Quantos copos de ' + F(1, 8) + ' de litro dá para encher?</p>',
        3, '6',
        [['24', 'Multiplicou 3 × 8 e esqueceu de dividir por 4.'],
         [F(3, 32), 'Multiplicou as frações. Para saber quantos copos cabem, divide-se.'],
         [F(1, 6), 'Dividiu na ordem errada: ' + F(1, 8) + ' ÷ ' + F(3, 4) + '.']],
        ['Queremos saber quantas vezes ' + F(1, 8) + ' cabe em ' + F(3, 4) + ': é uma divisão.',
         F(3, 4) + ' ÷ ' + F(1, 8) + ' = ' + F(3, 4) + ' × 8 = ' + F(24, 4) + ' = 6.',
         'Outra forma: ' + F(3, 4) + ' = ' + F(6, 8) + ', ou seja, 6 copos de ' + F(1, 8) + ' de litro.']),

      // reaproveitada de n-operacoes-fracoes-6
      Q('d-9n9-13', 'pratica', 2,
        '<p>Pedro tinha 2,5 m de linha para empinar pipa. Ele usou 1,75 m. Quanto de linha sobrou?</p>',
        0, '0,75 m',
        [['1,25 m', 'Fez 2 − 1 = 1 e 0,75 − 0,50 = 0,25, invertendo a subtração dos decimais.'],
         ['4,25 m', 'Somou em vez de subtrair.'],
         ['0,30 m', 'Escreveu 2,5 como 2,05 ao alinhar as casas.']],
        ['Iguale as casas decimais: 2,5 = 2,50.',
         '2,50 − 1,75 = 0,75. Sobraram 0,75 m, ou seja, 75 cm de linha.']),

      Q('d-9n9-14', 'pratica', 2,
        '<p>Qual é o valor da expressão <b>2,5 + 1,5 × 2</b>?</p>',
        2, '5,5',
        [['8', 'Fez a soma antes da multiplicação: (2,5 + 1,5) × 2.'],
         ['3', 'Fez só 1,5 × 2 e esqueceu o 2,5.'],
         ['6,5', 'Multiplicou o 2,5 por 2 em vez do 1,5.']],
        ['Primeiro a multiplicação: 1,5 × 2 = 3.',
         'Depois a adição: 2,5 + 3 = 5,5.']),

      Q('d-9n9-15', 'pratica', 2,
        '<p>Numa madrugada de inverno, numa cidade do Sul do Brasil, a temperatura era <b>−1,5 °C</b>. Até o meio-dia, ela subiu <b>4,2 °C</b>. Qual era a temperatura ao meio-dia?</p>',
        1, '2,7 °C',
        [['5,7 °C', 'Somou 1,5 + 4,2 sem considerar que −1,5 é negativo.'],
         ['−5,7 °C', 'Fez a temperatura descer 4,2 °C em vez de subir.'],
         ['−2,7 °C', 'Fez 4,2 − 1,5 certo, mas trocou o sinal do resultado.']],
        ['Subir 4,2 °C é somar: −1,5 + 4,2.',
         'Sinais diferentes: subtraímos 4,2 − 1,5 = 2,7 e ficamos com o sinal do número de maior valor absoluto (positivo).',
         'Ao meio-dia: 2,7 °C.']),

      Q('d-9n9-16', 'pratica', 2,
        '<p>Seu Raimundo colheu <b>2 e ' + F(1, 4) + '</b> sacas de feijão numa semana e <b>1 e ' + F(1, 2) + '</b> saca na outra. Quantas sacas ele colheu ao todo?</p>',
        0, '3 e ' + F(3, 4) + ' sacas',
        [['3 e ' + F(2, 6) + ' sacas', 'Somou numeradores e denominadores das frações.'],
         ['3 e ' + F(2, 4) + ' sacas', 'Somou os numeradores (1 + 1) sem igualar os denominadores.'],
         ['3 e ' + F(1, 4) + ' sacas', 'Esqueceu de somar o ' + F(1, 2) + '.']],
        ['Some as partes inteiras: 2 + 1 = 3.',
         'Some as frações: ' + F(1, 4) + ' + ' + F(1, 2) + ' = ' + F(1, 4) + ' + ' + F(2, 4) + ' = ' + F(3, 4) + '.',
         'Total: 3 e ' + F(3, 4) + ' sacas.']),

      Q('d-9n9-17', 'pratica', 2,
        '<p>Na feira, o pacote de <b>2 kg</b> de arroz custa <b>R$ 9,80</b> e o pacote de <b>5 kg</b> custa <b>R$ 23,00</b>. Qual é o menor preço por quilo?</p>',
        3, 'R$ 4,60',
        [['R$ 4,90', 'Esse é o preço do quilo no pacote de 2 kg, que sai mais caro.'],
         ['R$ 9,80', 'Comparou o preço dos pacotes, e não o do quilo.'],
         ['R$ 0,46', 'Errou a vírgula na divisão 23 ÷ 5.']],
        ['Pacote de 2 kg: 9,80 ÷ 2 = R$ 4,90 o quilo.',
         'Pacote de 5 kg: 23,00 ÷ 5 = R$ 4,60 o quilo.',
         'O menor preço por quilo é o do pacote de 5 kg.']),

      Q('d-9n9-18', 'pratica', 2,
        '<p>O tanque do trator estava com diesel até ' + F(7, 10) + ' da capacidade. No trabalho da roça, gastou-se o equivalente a ' + F(1, 4) + ' da capacidade. Que fração da capacidade ainda tem diesel?</p>',
        2, F(9, 20),
        [[F(6, 6), 'Subtraiu numeradores (7 − 1) e denominadores (10 − 4).'],
         [F(19, 20), 'Somou as frações em vez de subtrair.'],
         [F(7, 40), 'Multiplicou as frações.']],
        ['MMC(10, 4) = 20: ' + F(7, 10) + ' = ' + F(14, 20) + ' e ' + F(1, 4) + ' = ' + F(5, 20) + '.',
         F(14, 20) + ' − ' + F(5, 20) + ' = ' + F(9, 20) + '.']),

      Q('d-9n9-19', 'pratica', 2,
        '<p>Qual é o valor de <b>(' + F(2, 3) + ')<sup>2</sup></b>?</p>',
        1, F(4, 9),
        [[F(4, 6), 'Multiplicou o numerador e o denominador por 2. Elevar ao quadrado é multiplicar a fração por ela mesma.'],
         [F(2, 9), 'Elevou só o denominador.'],
         [F(4, 3), 'Elevou só o numerador.']],
        ['(' + F(2, 3) + ')<sup>2</sup> = ' + F(2, 3) + ' × ' + F(2, 3) + '.',
         'Multiplicando: ' + F('2 × 2', '3 × 3') + ' = ' + F(4, 9) + '.']),

      // reaproveitada de n-operacoes-fracoes-7
      Q('d-9n9-20', 'pratica', 3,
        '<p>Dona Maria gastou ' + F(1, 3) + ' do salário com aluguel e ' + F(1, 4) + ' com comida. Ainda sobraram <b>R$ 750,00</b>. Qual é o salário dela?</p>',
        1, 'R$ 1.800,00',
        [['R$ 1.050,00', 'Somou ' + F(1, 3) + ' + ' + F(1, 4) + ' como ' + F(2, 7) + '. O correto é ' + F(7, 12) + '.'],
         ['R$ 312,50', 'Calculou ' + F(5, 12) + ' de 750. Mas 750 já é a parte que sobrou.'],
         ['R$ 9.000,00', 'Fez 750 × 12, como se 750 fosse só ' + F(1, 12) + ' do salário.']],
        ['Gastos: ' + F(1, 3) + ' + ' + F(1, 4) + ' = ' + F(4, 12) + ' + ' + F(3, 12) + ' = ' + F(7, 12) + '.',
         'Sobrou 1 − ' + F(7, 12) + ' = ' + F(5, 12) + ' do salário, que são R$ 750,00.',
         F(1, 12) + ' do salário: 750 ÷ 5 = R$ 150,00.',
         'Salário inteiro (' + F(12, 12) + '): 12 × 150 = R$ 1.800,00.']),

      // reaproveitada de n-operacoes-fracoes-8
      Q('d-9n9-21', 'pratica', 3,
        '<p>Qual é o valor de (' + F(1, 2) + ' + ' + F(1, 4) + ') ÷ ' + F(3, 8) + '?</p>',
        2, '2',
        [[F(1, 2), 'Inverteu a divisão: fez ' + F(3, 8) + ' ÷ ' + F(3, 4) + '.'],
         [F(9, 32), 'Multiplicou em vez de dividir.'],
         [F(8, 9), 'Somou ' + F(1, 2) + ' + ' + F(1, 4) + ' como ' + F(2, 6) + '.']],
        ['Primeiro o parêntese: ' + F(1, 2) + ' + ' + F(1, 4) + ' = ' + F(2, 4) + ' + ' + F(1, 4) + ' = ' + F(3, 4) + '.',
         'Dividir por ' + F(3, 8) + ' é multiplicar pelo inverso, ' + F(8, 3) + ': ' + F(3, 4) + ' × ' + F(8, 3) + ' = ' + F(24, 12) + ' = 2.']),

      Q('d-9n9-22', 'pratica', 3,
        '<p>Uma caixa d\'água de <b>1.000 L</b> estava com ' + F(3, 5) + ' da capacidade. Depois, gastaram <b>0,25</b> da água que havia nela. Quantos litros sobraram?</p>',
        3, '450 L',
        [['350 L', 'Calculou 0,25 da caixa inteira (250 L), e não da água que havia nela.'],
         ['150 L', 'Essa é a água que foi gasta.'],
         ['600 L', 'Essa é a água que havia antes do gasto.']],
        ['Havia ' + F(3, 5) + ' de 1.000 L: 1.000 ÷ 5 × 3 = 600 L.',
         'Gastaram 0,25 de 600 L, ou seja, ' + F(1, 4) + ' de 600 L: 150 L.',
         'Sobraram 600 − 150 = 450 L.']),

      Q('d-9n9-23', 'pratica', 3,
        '<p>Gabi correu ' + F(3, 4) + ' de uma pista de <b>8 km</b>. Rui correu <b>5,5 km</b>. Quantos quilômetros Gabi correu a mais que Rui?</p>',
        0, '0,5 km',
        [['2,5 km', 'Comparou Rui com a pista inteira (8 − 5,5), e não com Gabi.'],
         ['4,75 km', 'Tratou ' + F(3, 4) + ' como 0,75 km e fez 5,5 − 0,75.'],
         ['11,5 km', 'Somou as distâncias dos dois.']],
        ['Gabi: ' + F(3, 4) + ' de 8 km = 8 ÷ 4 × 3 = 6 km.',
         'Diferença: 6 − 5,5 = 0,5 km.']),

      Q('d-9n9-24', 'pratica', 3,
        '<p>Qual é o valor de <b>0,5 × (1,2 − 0,4) + ' + F(3, 4) + '</b>?</p>',
        2, '1,15',
        [['0,95', 'Não fez o parêntese primeiro: calculou 0,5 × 1,2 − 0,4 + 0,75.'],
         ['0,74', 'Trocou ' + F(3, 4) + ' por 0,34.'],
         ['4,75', 'Errou a vírgula: 0,5 × 0,8 = 0,4, e não 4.']],
        ['Parêntese: 1,2 − 0,4 = 0,8.',
         'Multiplicação: 0,5 × 0,8 = 0,4.',
         'Some ' + F(3, 4) + ' = 0,75: 0,4 + 0,75 = 1,15.']),

      Q('d-9n9-25', 'pratica', 3,
        '<p>Num dia de inverno, numa cidade do Sul do Brasil, a temperatura mínima foi <b>−2,4 °C</b> e a máxima foi <b>13,8 °C</b>. Qual foi a diferença entre a máxima e a mínima?</p>',
        0, '16,2 °C',
        [['11,4 °C', 'Fez 13,8 − 2,4, esquecendo que a mínima é negativa.'],
         ['−16,2 °C', 'Fez a mínima menos a máxima. A diferença pedida é máxima − mínima.'],
         ['15,2 °C', 'Esqueceu o "vai um" ao somar 13,8 + 2,4.']],
        ['Diferença = máxima − mínima = 13,8 − (−2,4).',
         'Subtrair um número negativo é somar o seu oposto: 13,8 + 2,4 = 16,2.'])
    ]
  });

  // =====================================================================
  // 9N10 — Cálculos com números irracionais
  // =====================================================================
  lista({
    id: 'd-9n10', titulo: 'Números irracionais e radicais', anos: [8, 9], eixo: 'Números', descritores: ['9N10'],
    lab: { pagina: 'numeros.html', aba: 'Reta Numérica' },
    objetivo: 'Reconhecer números irracionais, estimar e localizar raízes na reta e efetuar cálculos com radicais, inclusive com valores aproximados.',
    questoes: [
      // reaproveitada de n-irracionais-1
      Q('d-9n10-01', 'exemplo', 1,
        '<p>Qual dos números abaixo é <b>irracional</b>?</p>',
        2, R(7),
        [[R(25), R(25) + ' = 5, que é inteiro. Então é racional.'],
         ['0,333...', 'Dízima periódica é racional: 0,333... = ' + F(1, 3) + '.'],
         [F(22, 7), 'Toda fração de inteiros é racional. (' + F(22, 7) + ' só se aproxima de π.)']],
        ['Racional é o número que pode ser escrito como fração de inteiros. O irracional não pode: tem infinitas casas decimais, sem repetição.',
         R(25) + ' = 5 = ' + F(5, 1) + ': racional. 0,333... = ' + F(1, 3) + ': racional. ' + F(22, 7) + ' já é fração: racional.',
         '7 não é quadrado perfeito (2² = 4 e 3² = 9). Por isso ' + R(7) + ' = 2,6457... não termina nem se repete: é irracional.']),

      // reaproveitada de n-irracionais-2
      Q('d-9n10-02', 'exemplo', 2,
        '<p>O número ' + R(10) + ' está entre quais números inteiros consecutivos?</p>',
        0, '3 e 4',
        [['5 e 6', 'Dividiu 10 por 2. Raiz quadrada não é metade.'],
         ['9 e 10', 'Procurou inteiros perto de 10, sem tirar a raiz.'],
         ['2 e 3', 'Errou a comparação: 3² = 9, que ainda é menor que 10.']],
        ['Procure quadrados perfeitos perto de 10: 3² = 9 e 4² = 16.',
         'Como 9 &lt; 10 &lt; 16, temos 3 &lt; ' + R(10) + ' &lt; 4.',
         'Como 10 está bem mais perto de 9 do que de 16, ' + R(10) + ' fica mais perto de 3: ' + R(10) + ' ≈ 3,16.',
         'Na reta:' + reta({ de: 0, ate: 5, passo: 1, rotulos: [0, 1, 2, 3, 4, 5], pontos: [['√10', 3.16]] })]),

      Q('d-9n10-03', 'exemplo', 2,
        '<p>Calcule <b>2' + R(3) + ' × 4' + R(3) + '</b>.</p>',
        3, '24',
        [['8' + R(3), 'Multiplicou 2 × 4, mas não multiplicou as raízes: ' + R(3) + ' × ' + R(3) + ' = 3.'],
         ['6' + R(3), 'Somou 2 + 4 em vez de multiplicar.'],
         ['8' + R(6), 'Somou os números de dentro: ' + R(3) + ' × ' + R(3) + ' é ' + R(9) + ', e não ' + R(6) + '.']],
        ['Multiplique os números de fora e as raízes separadamente: (2 × 4) × (' + R(3) + ' × ' + R(3) + ').',
         'Os de fora: 2 × 4 = 8. As raízes: ' + R(3) + ' × ' + R(3) + ' = ' + R(9) + ' = 3.',
         'Resultado: 8 × 3 = 24. (Um produto de irracionais pode dar um número inteiro!)']),

      // reaproveitada de n-irracionais-3
      Q('d-9n10-04', 'pratica', 1,
        '<p>Simplificando ' + R(12) + ', obtemos:</p>',
        3, '2' + R(3),
        [['3' + R(2), 'Trocou os números. 12 = 4 × 3, e quem sai da raiz é o 2 (raiz de 4).'],
         ['6', 'Dividiu 12 por 2. Raiz quadrada não é metade.'],
         ['2' + R(6), 'Usou 12 = 2 × 6, mas 2 não é quadrado perfeito.']],
        ['Procure um quadrado perfeito que divide 12: 12 = 4 × 3.',
         R(12) + ' = ' + R(4) + ' × ' + R(3) + ' = 2' + R(3) + '.']),

      // reaproveitada de n-irracionais-4
      Q('d-9n10-05', 'pratica', 1,
        reta({ de: 0, ate: 4, passo: 0.5, rotulos: [0, 1, 2, 3, 4], pontos: [['P', 1], ['Q', 1.41], ['R', 2], ['S', 4]] }) +
        '<p>Qual ponto da reta representa melhor o número ' + R(2) + '?</p>',
        1, 'Ponto Q',
        [['Ponto P', 'Pensou que ' + R(2) + ' = 1. Mas 1² = 1, e não 2.'],
         ['Ponto R', 'Pensou que ' + R(2) + ' = 2. Mas 2² = 4.'],
         ['Ponto S', 'Calculou 2² = 4 em vez da raiz.']],
        ['1² = 1 e 2² = 4. Como 1 &lt; 2 &lt; 4, a ' + R(2) + ' fica entre 1 e 2.',
         'Mais exatamente, 1,4² = 1,96, bem perto de 2: ' + R(2) + ' ≈ 1,41. O ponto nessa posição é o Q.']),

      Q('d-9n10-06', 'pratica', 1,
        '<p>Quanto é <b>' + R(49) + ' + ' + R(16) + '</b>?</p>',
        2, '11',
        [[R(65), 'Somou os números de dentro da raiz. ' + R(49) + ' + ' + R(16) + ' não é ' + R(65) + '.'],
         ['28', 'Multiplicou 7 × 4 em vez de somar.'],
         ['3', 'Subtraiu 7 − 4 em vez de somar.']],
        [R(49) + ' = 7, porque 7² = 49. ' + R(16) + ' = 4, porque 4² = 16.',
         '7 + 4 = 11.']),

      Q('d-9n10-07', 'pratica', 1,
        '<p>Sobre o número <b>π</b> (pi), qual afirmação é verdadeira?</p>',
        0, 'π é irracional: tem infinitas casas decimais, sem repetição.',
        [['π é exatamente igual a 3,14.', '3,14 é só um valor aproximado de π.'],
         ['π é exatamente igual a ' + F(22, 7) + '.', F(22, 7) + ' é uma fração de inteiros, portanto racional: só se aproxima de π.'],
         ['π é um número inteiro.', 'π ≈ 3,14159...: fica entre 3 e 4.']],
        ['π é a razão entre o comprimento de uma circunferência e o seu diâmetro.',
         'Suas casas decimais nunca terminam e não se repetem: 3,14159265... Por isso π é irracional.']),

      Q('d-9n10-08', 'pratica', 1,
        '<p>Quanto é <b>(' + R(5) + ')<sup>2</sup></b>?</p>',
        1, '5',
        [['25', 'Elevou o 5 ao quadrado e esqueceu a raiz.'],
         ['10', 'Multiplicou 5 × 2.'],
         ['2,5', 'Dividiu 5 por 2.']],
        ['(' + R(5) + ')<sup>2</sup> = ' + R(5) + ' × ' + R(5) + ' = ' + R(25) + '.',
         R(25) + ' = 5. Elevar ao quadrado "desfaz" a raiz quadrada.']),

      Q('d-9n10-09', 'pratica', 1,
        '<p>Qual é a <b>raiz quadrada</b> de ' + F(9, 16) + '?</p>',
        3, F(3, 4),
        [[F(3, 16), 'Tirou a raiz só do numerador.'],
         [F(9, 4), 'Tirou a raiz só do denominador.'],
         [F(81, 256), 'Elevou ao quadrado em vez de tirar a raiz.']],
        ['A raiz de uma fração é a raiz do numerador dividida pela raiz do denominador.',
         R(9) + ' = 3 e ' + R(16) + ' = 4. Então a raiz é ' + F(3, 4) + '.',
         'Confira: ' + F(3, 4) + ' × ' + F(3, 4) + ' = ' + F(9, 16) + '.']),

      Q('d-9n10-10', 'pratica', 1,
        '<p>Quantos destes números são <b>irracionais</b>?</p><p>' + R(4) + ' &nbsp; ' + R(3) + ' &nbsp; 0,5 &nbsp; π</p>',
        2, '2',
        [['1', 'Contou só ' + R(3) + ' e esqueceu que π também é irracional.'],
         ['3', 'Contou ' + R(4) + ' como irracional. Mas ' + R(4) + ' = 2.'],
         ['4', 'Achou que todo número com raiz ou com vírgula é irracional.']],
        [R(4) + ' = 2: racional. 0,5 = ' + F(1, 2) + ': racional.',
         R(3) + ' (3 não é quadrado perfeito) e π têm infinitas casas decimais, sem repetição: são irracionais.',
         'São 2 irracionais.']),

      Q('d-9n10-11', 'pratica', 1,
        '<p>Quanto é <b>7' + R(2) + ' − 3' + R(2) + '</b>?</p>',
        0, '4' + R(2),
        [['4', 'Subtraiu os números de fora e "sumiu" com a raiz.'],
         ['10' + R(2), 'Somou em vez de subtrair.'],
         ['21' + R(2), 'Multiplicou 7 × 3.']],
        ['As duas parcelas têm a mesma raiz: é como 7x − 3x = 4x.',
         '7' + R(2) + ' − 3' + R(2) + ' = (7 − 3)' + R(2) + ' = 4' + R(2) + '.']),

      // reaproveitada de n-irracionais-5
      Q('d-9n10-12', 'pratica', 2,
        '<p>Um terreno quadrado tem <b>50 m²</b> de área. A medida do lado desse terreno está entre:</p>',
        2, '7 m e 8 m',
        [['25 m e 26 m', 'Dividiu a área por 2. Raiz quadrada não é metade.'],
         ['6 m e 7 m', 'Errou a comparação: 7² = 49, que ainda é menor que 50.'],
         ['12 m e 13 m', 'Dividiu a área por 4, confundindo área com perímetro.']],
        ['Se o lado mede ℓ, então ℓ × ℓ = 50, ou seja, ℓ = ' + R(50) + '.',
         '7² = 49 e 8² = 64. Como 49 &lt; 50 &lt; 64, o lado mede entre 7 m e 8 m (bem perto de 7 m).']),

      // reaproveitada de n-irracionais-6
      Q('d-9n10-13', 'pratica', 2,
        '<p>Quanto é 3' + R(5) + ' + 2' + R(5) + '?</p>',
        1, '5' + R(5),
        [['5' + R(10), 'Somou também os números de dentro da raiz. A raiz funciona como o x em 3x + 2x.'],
         ['6' + R(5), 'Multiplicou 3 × 2 em vez de somar.'],
         ['6' + R(10), 'Multiplicou os números de fora e somou os de dentro.']],
        ['As duas parcelas têm a mesma raiz, ' + R(5) + '. É como somar 3x + 2x = 5x.',
         '3' + R(5) + ' + 2' + R(5) + ' = (3 + 2)' + R(5) + ' = 5' + R(5) + '.']),

      Q('d-9n10-14', 'pratica', 2,
        '<p>Simplificando ' + R(75) + ', obtemos:</p>',
        0, '5' + R(3),
        [['3' + R(5), 'Trocou os números: 75 = 25 × 3, e quem sai da raiz é o 5 (raiz de 25).'],
         ['25' + R(3), 'Esqueceu de tirar a raiz do 25.'],
         ['37,5', 'Dividiu 75 por 2. Raiz quadrada não é metade.']],
        ['Procure o maior quadrado perfeito que divide 75: 75 = 25 × 3.',
         R(75) + ' = ' + R(25) + ' × ' + R(3) + ' = 5' + R(3) + '.']),

      Q('d-9n10-15', 'pratica', 2,
        '<p>Quanto é <b>' + R(8) + ' + ' + R(2) + '</b>?</p>',
        3, '3' + R(2),
        [[R(10), 'Somou os números de dentro da raiz.'],
         ['4', 'Multiplicou: ' + R(8) + ' × ' + R(2) + ' = ' + R(16) + ' = 4.'],
         ['4' + R(2), 'Achou que ' + R(8) + ' = 4' + R(2) + ' (dividiu 8 por 2). O certo é ' + R(8) + ' = 2' + R(2) + '.']],
        [R(8) + ' = ' + R(4) + ' × ' + R(2) + ' = 2' + R(2) + '.',
         'Agora as raízes são iguais: 2' + R(2) + ' + ' + R(2) + ' = 3' + R(2) + '.']),

      Q('d-9n10-16', 'pratica', 2,
        '<p>Quanto é <b>' + R(50) + ' ÷ ' + R(2) + '</b>?</p>',
        1, '5',
        [['25', 'Fez 50 ÷ 2 = 25 e esqueceu de tirar a raiz.'],
         [R(48), 'Subtraiu os números de dentro da raiz.'],
         ['10', 'Multiplicou em vez de dividir: ' + R(50) + ' × ' + R(2) + ' = ' + R(100) + ' = 10.']],
        ['Divisão de raízes: ' + R(50) + ' ÷ ' + R(2) + ' = ' + R('50 ÷ 2') + ' = ' + R(25) + '.',
         R(25) + ' = 5.']),

      Q('d-9n10-17', 'pratica', 2,
        '<p>Quanto é <b>(2' + R(3) + ')<sup>2</sup></b>?</p>',
        2, '12',
        [['6', 'Multiplicou 2 × 3.'],
         ['36', 'Calculou (2 × 3)²: tratou ' + R(3) + ' como se fosse 3.'],
         ['4' + R(3), 'Elevou só o 2 ao quadrado.']],
        ['(2' + R(3) + ')<sup>2</sup> = 2<sup>2</sup> × (' + R(3) + ')<sup>2</sup>.',
         '2<sup>2</sup> = 4 e (' + R(3) + ')<sup>2</sup> = 3. Então 4 × 3 = 12.']),

      Q('d-9n10-18', 'pratica', 2,
        '<p>Usando ' + R(2) + ' ≈ 1,41, qual é o valor aproximado de <b>3' + R(2) + '</b>?</p>',
        0, '4,23',
        [['4,41', 'Somou 3 + 1,41. Mas 3' + R(2) + ' quer dizer 3 × ' + R(2) + '.'],
         ['2,45', 'Pôs o 3 dentro da raiz: ' + R(6) + ' ≈ 2,45. Mas 3' + R(2) + ' = ' + R(18) + ', e não ' + R(6) + '.'],
         ['0,47', 'Dividiu 1,41 por 3.']],
        ['3' + R(2) + ' = 3 × ' + R(2) + ' ≈ 3 × 1,41.',
         '3 × 1,41 = 4,23.']),

      Q('d-9n10-19', 'pratica', 2,
        '<p>Qual número racional fica <b>entre</b> ' + R(2) + ' e ' + R(3) + '?</p>',
        3, '1,5',
        [['1,2', '1,2 é menor que ' + R(2) + ' ≈ 1,41.'],
         ['1,8', '1,8 é maior que ' + R(3) + ' ≈ 1,73.'],
         ['2,5', 'Achou o meio entre 2 e 3, sem tirar as raízes.']],
        [R(2) + ' ≈ 1,41 (1,41² ≈ 1,99) e ' + R(3) + ' ≈ 1,73 (1,73² ≈ 2,99).',
         'Entre 1,41 e 1,73 está 1,5. Confira: 1,5² = 2,25, e 2 &lt; 2,25 &lt; 3.']),

      // reaproveitada de n-irracionais-7
      Q('d-9n10-20', 'pratica', 3,
        '<p>Qual é o valor de ' + R(2) + ' × ' + R(8) + '?</p>',
        0, '4',
        [[R(10), 'Somou os números de dentro da raiz. Na multiplicação, eles se multiplicam.'],
         ['16', 'Fez 2 × 8 = 16, mas esqueceu de tirar a raiz.'],
         ['8', 'Chegou a ' + R(16) + ', mas dividiu 16 por 2. Raiz não é metade.']],
        ['Produto de raízes: ' + R(2) + ' × ' + R(8) + ' = ' + R('2 × 8') + ' = ' + R(16) + '.',
         R(16) + ' = 4, porque 4² = 16.']),

      // reaproveitada de n-irracionais-8
      Q('d-9n10-21', 'pratica', 3,
        '<p>Um quadrado tem área de <b>18 cm²</b>. Quanto mede o lado desse quadrado, escrito na forma mais simples?</p>',
        3, '3' + R(2) + ' cm',
        [['9 cm', 'Dividiu a área por 2. Raiz não é metade.'],
         ['4,5 cm', 'Dividiu a área por 4, confundindo área com perímetro.'],
         ['9' + R(2) + ' cm', 'Usou 18 = 9 × 2, mas esqueceu de tirar a raiz de 9.']],
        ['Se o lado mede ℓ, então ℓ × ℓ = 18, ou seja, ℓ = ' + R(18) + '.',
         '18 = 9 × 2, e 9 é quadrado perfeito: ' + R(18) + ' = ' + R(9) + ' × ' + R(2) + ' = 3' + R(2) + '.',
         'Valor aproximado: 3 × 1,41 ≈ 4,24 cm.']),

      Q('d-9n10-22', 'pratica', 3,
        '<p>Qual alternativa mostra os números 3,2 &nbsp; ' + R(10) + ' &nbsp; 3 &nbsp; π em ordem <b>crescente</b>?</p>',
        1, '3; π; ' + R(10) + '; 3,2',
        [['3; ' + R(10) + '; π; 3,2', 'Achou ' + R(10) + ' menor que π. Mas ' + R(10) + ' ≈ 3,16 e π ≈ 3,14.'],
         ['π; 3; ' + R(10) + '; 3,2', 'Achou π menor que 3. Mas π ≈ 3,14.'],
         ['3; π; 3,2; ' + R(10), 'Achou ' + R(10) + ' maior que 3,2. Mas 3,2² = 10,24, que já passa de 10.']],
        ['π ≈ 3,14.',
         R(10) + ': 3,1² = 9,61 e 3,2² = 10,24. Então ' + R(10) + ' fica entre 3,1 e 3,2 (≈ 3,16).',
         'Ordem: 3 &lt; 3,14 &lt; 3,16 &lt; 3,2.']),

      Q('d-9n10-23', 'pratica', 3,
        '<p>Um retângulo tem lados de ' + R(12) + ' cm e ' + R(27) + ' cm. Qual é o perímetro desse retângulo, na forma mais simples?</p>',
        2, '10' + R(3) + ' cm',
        [['5' + R(3) + ' cm', 'Somou só dois lados. O retângulo tem 4 lados.'],
         ['2' + R(39) + ' cm', 'Somou os números de dentro das raízes: ' + R(12) + ' + ' + R(27) + ' não é ' + R(39) + '.'],
         ['18 cm', 'Multiplicou os lados: ' + R('12 × 27') + ' = 18. Isso é a área (em cm²), e não o perímetro.']],
        ['Simplifique: ' + R(12) + ' = 2' + R(3) + ' e ' + R(27) + ' = 3' + R(3) + '.',
         'Dois lados de cada: 2 × 2' + R(3) + ' + 2 × 3' + R(3) + ' = 4' + R(3) + ' + 6' + R(3) + '.',
         'Perímetro = 10' + R(3) + ' cm (≈ 17,3 cm).']),

      Q('d-9n10-24', 'pratica', 3,
        '<p>Qual é o valor de <b>(' + R(3) + ' + 1)(' + R(3) + ' − 1)</b>?</p>',
        3, '2',
        [['4', 'Fez 3 + 1. O produto da soma pela diferença é o quadrado do 1º termo menos o quadrado do 2º.'],
         ['−2', 'Fez 1 − 3, invertendo a ordem.'],
         ['3', 'Fez só ' + R(3) + ' × ' + R(3) + ' = 3 e esqueceu o produto 1 × (−1).']],
        ['Aplique a distributiva: ' + R(3) + ' × ' + R(3) + ' − ' + R(3) + ' + ' + R(3) + ' − 1.',
         'Os termos −' + R(3) + ' e +' + R(3) + ' se anulam. Sobra: 3 − 1 = 2.',
         'Atalho: (a + b)(a − b) = a² − b² = (' + R(3) + ')² − 1² = 2.']),

      Q('d-9n10-25', 'pratica', 3,
        '<p>Quanto é <b>' + R('0,16') + '</b>?</p>',
        1, '0,4',
        [['0,04', 'Tirou a raiz de 16 e pôs duas casas decimais. Mas 0,04² = 0,0016.'],
         ['0,08', 'Dividiu 0,16 por 2. Raiz não é metade.'],
         ['4', 'Esqueceu a vírgula: ' + R(16) + ' = 4, mas ' + R('0,16') + ' é menor que 1.']],
        ['0,16 = ' + F(16, 100) + '.',
         'A raiz de ' + F(16, 100) + ' é ' + F(4, 10) + ', porque 4² = 16 e 10² = 100.',
         F(4, 10) + ' = 0,4. Confira: 0,4 × 0,4 = 0,16.'])
    ]
  });
})();
