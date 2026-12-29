// Listas de exercícios — Fase 3b, grupo g5: 9A8, 9A9, 9G2, 9G3 e 9G4 (25 questões por descritor).
// Arquivo GERADO por revisao/fontes-listas/gerar-g5-eq2-solidos.js (figuras SVG calculadas a partir
// das medidas de cada questão, em escala). Se editar à mão, rode depois:
//   node revisao/testes-listas/verificar-g5-eq2-solidos.js && node revisao/testes-listas/validar.js --fase3b trabalho/js/listas/g5-eq2-solidos.js
(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9a8',
  titulo: 'Equação do 2º grau: montar a equação do problema',
  anos: [9],
  eixo: 'Álgebra',
  descritores: ['9A8'],
  lab: { pagina: 'algebra.html', aba: 'Função quadrática (2º grau)' },
  objetivo: 'Identificar a equação do 2º grau que modela um problema (áreas, números, produtos, contagens), traduzindo o enunciado para a linguagem algébrica.',
  questoes: [
    {
      id: 'd-9a8-01',
      tipo: 'exemplo',
      nivel: 2,
      descritor: '9A8',
      enunciado: '<p>Um terreno retangular tem 40 m² de área. O comprimento tem 3 m a mais que a largura <b>x</b>.</p><svg class="fig" viewBox="0 0 260 170"><rect class="f3" x="50" y="20" width="160" height="100" stroke="currentColor" stroke-width="2"/><text x="130" y="77" font-size="20" text-anchor="middle" fill="currentColor">40 m²</text><text x="40" y="76" font-size="20" text-anchor="end" fill="currentColor">x</text><text x="130" y="148" font-size="20" text-anchor="middle" fill="currentColor">x + 3</text></svg><p>Qual equação permite calcular x?</p>',
      alternativas: ['x² + 3x = 40', '2x + 3 = 40', 'x² + 3 = 40', '4x + 6 = 40'],
      correta: 0,
      resolucao: [
        'Área do retângulo = comprimento × largura.',
        '(x + 3) · x = 40, ou seja, x² + 3x = 40. Passando o 40: x² + 3x − 40 = 0, uma equação do 2º grau.',
        'Resolvendo: Δ = 3² − 4 · 1 · (−40) = 9 + 160 = 169. x = (−3 ± 13) ÷ 2, então x = 5 ou x = −8.',
        'Uma medida não pode ser negativa: a largura é 5 m e o comprimento, 8 m (5 · 8 = 40).',
        '<span class="ok">Resposta: A) x² + 3x = 40</span>'
      ],
      erros: {
        1: 'Quem marcou B somou a largura e o comprimento em vez de multiplicar.',
        2: 'Quem marcou C multiplicou o x só pelo x e esqueceu o 3.',
        3: 'Quem marcou D usou o perímetro, e não a área.'
      }
    },
    {
      id: 'd-9a8-02',
      tipo: 'exemplo',
      nivel: 1,
      descritor: '9A8',
      enunciado: '<p>O produto de dois números naturais consecutivos é 156.</p><p>Chamando o menor deles de <b>x</b>, qual equação representa o problema?</p>',
      alternativas: ['x + (x + 1) = 156', 'x² + 1 = 156', 'x² + x = 156', 'x² + 2x = 156'],
      correta: 2,
      resolucao: [
        'Números consecutivos vêm um logo depois do outro, como 7 e 8. Se o menor é x, o seguinte é <b>x + 1</b>.',
        '"Produto" é o resultado da multiplicação: x · (x + 1) = 156.',
        'Aplicando a distributiva: x · x + x · 1 = x² + x. A equação é x² + x = 156, do 2º grau, porque aparece x².',
        'Conferindo com os números 12 e 13: 12 · 13 = 156, e 12² + 12 = 144 + 12 = 156.',
        '<span class="ok">Resposta: C) x² + x = 156</span>'
      ],
      erros: {
        0: 'Quem marcou A somou os números em vez de multiplicar.',
        1: 'Quem marcou B errou a distributiva: x · (x + 1) = x² + x, e não x² + 1.',
        3: 'Quem marcou D usou x + 2 como o número seguinte, mas x + 2 vem dois números depois.'
      }
    },
    {
      id: 'd-9a8-03',
      tipo: 'exemplo',
      nivel: 2,
      descritor: '9A8',
      enunciado: '<p>Uma praça quadrada tinha lado de <b>x</b> metros. Cada lado foi aumentado em 2 m, e a praça, ainda quadrada, ficou com 81 m² de área.</p><svg class="fig" viewBox="0 0 260 252" role="img"><rect x="50" y="36" width="140" height="140" class="f1" stroke="currentColor" stroke-width="2"/><rect x="190" y="36" width="40" height="140" class="f2" stroke="currentColor" stroke-width="2"/><rect x="50" y="176" width="140" height="40" class="f2" stroke="currentColor" stroke-width="2"/><rect x="190" y="176" width="40" height="40" class="f3" stroke="currentColor" stroke-width="2"/><text x="120" y="20" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="210" y="20" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">2</text><text x="34" y="106" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="34" y="196" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">2</text><text x="120" y="106" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan>²</text><text x="140" y="236" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">área total: 81 m²</text></svg><p>Qual equação permite calcular x?</p>',
      alternativas: ['x² + 4 = 81', 'x² + 4x + 4 = 81', '4x + 8 = 81', 'x² + 2 = 81'],
      correta: 1,
      resolucao: [
        'O novo lado mede <b>x + 2</b>. A área do quadrado é lado × lado: (x + 2) · (x + 2) = 81.',
        'Desenvolvendo: (x + 2)² = x² + 2 · x · 2 + 2² = x² + 4x + 4.',
        'Na figura dá para ver as partes: o quadrado antigo (x²), duas faixas de 2 por x (juntas, 4x) e o quadradinho do canto (2 · 2 = 4).',
        'A equação é x² + 4x + 4 = 81. Conferindo com x = 7: 49 + 28 + 4 = 81, e o lado novo mede 9 m (9 · 9 = 81).',
        '<span class="ok">Resposta: B) x² + 4x + 4 = 81</span>'
      ],
      erros: {
        0: 'Quem marcou A usou (x + 2)² = x² + 2², esquecendo as duas faixas.',
        2: 'Quem marcou C calculou o perímetro do quadrado novo, 4 · (x + 2), e não a área.',
        3: 'Quem marcou D somou 2 à área antiga em vez de aumentar o lado.'
      }
    },
    {
      id: 'd-9a8-04',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9A8',
      enunciado: '<p>O quadrado de um número, menos 9, é igual a 40.</p><p>Chamando o número de x, qual equação representa essa frase?</p>',
      alternativas: ['(x − 9)² = 40', '2x − 9 = 40', '9 − x² = 40', 'x² − 9 = 40'],
      correta: 3,
      resolucao: [
        '"O quadrado de um número" é x · x = x².',
        '"Menos 9": tiramos 9 desse quadrado, x² − 9.',
        '"É igual a 40": x² − 9 = 40. (O número pode ser 7, pois 49 − 9 = 40.)',
        '<span class="ok">Resposta: D) x² − 9 = 40</span>'
      ],
      erros: {
        0: 'Quem marcou A tirou 9 do número antes de elevar ao quadrado.',
        1: 'Quem marcou B confundiu o quadrado (x²) com o dobro (2x).',
        2: 'Quem marcou C inverteu a ordem da subtração.'
      }
    },
    {
      id: 'd-9a8-05',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9A8',
      enunciado: '<p>Uma horta retangular tem 50 m² de área. O comprimento é o dobro da largura <b>x</b>.</p><svg class="fig" viewBox="0 0 260 140" role="img"><rect x="60" y="20" width="160" height="80" class="f3" stroke="currentColor" stroke-width="2"/><text x="48" y="60" font-size="18" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="140" y="118" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">2<tspan font-style="italic">x</tspan></text><text x="140" y="60" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">50 m²</text></svg><p>Qual equação representa a área da horta?</p>',
      alternativas: ['2x² = 50', '3x = 50', 'x² + 2 = 50', '6x = 50'],
      correta: 0,
      resolucao: [
        'Largura: x. Comprimento: o dobro, 2x.',
        'Área = comprimento × largura: 2x · x = 2x².',
        'A equação é 2x² = 50. (Com x = 5: 2 · 25 = 50; a horta mede 5 m por 10 m.)',
        '<span class="ok">Resposta: A) 2x² = 50</span>'
      ],
      erros: {
        1: 'Quem marcou B somou os lados (x + 2x) em vez de multiplicar.',
        2: 'Quem marcou C trocou "o dobro" por "mais 2".',
        3: 'Quem marcou D calculou o perímetro: x + 2x + x + 2x = 6x.'
      }
    },
    {
      id: 'd-9a8-06',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9A8',
      enunciado: '<p>Uma equação é do <b>2º grau</b> quando, depois de simplificada, o maior expoente de x é 2.</p><p>Qual destas equações é do 2º grau?</p>',
      alternativas: ['2x + 7 = 15', 'x² − 5x + 6 = 0', 'x³ = 27', '5x − 2 = 3x'],
      correta: 1,
      resolucao: [
        'Procure o maior expoente de x em cada uma.',
        'A (2x + 7 = 15) e D (5x − 2 = 3x) têm x só com expoente 1: são do 1º grau. C (x³ = 27) tem expoente 3.',
        'Em B, a maior potência é x²: x² − 5x + 6 = 0 é do 2º grau.',
        '<span class="ok">Resposta: B) x² − 5x + 6 = 0</span>'
      ],
      erros: {
        0: 'Quem marcou A confundiu o coeficiente 2 (de 2x) com o expoente.',
        2: 'Quem marcou C escolheu uma equação de expoente 3, e não 2.',
        3: 'Quem marcou D viu dois termos com x, mas os dois têm expoente 1.'
      }
    },
    {
      id: 'd-9a8-07',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9A8',
      enunciado: '<p>Um azulejo quadrado tem 400 cm² de área. Seu lado mede <b>x</b> centímetros.</p><p>Qual equação permite descobrir x?</p>',
      alternativas: ['4x = 400', '2x = 400', 'x² = 400', 'x³ = 400'],
      correta: 2,
      resolucao: [
        'Área do quadrado = lado × lado = x · x = x².',
        'Então x² = 400. (O lado mede 20 cm, pois 20 · 20 = 400.)',
        '<span class="ok">Resposta: C) x² = 400</span>'
      ],
      erros: {
        0: 'Quem marcou A usou o perímetro (4 lados), e não a área.',
        1: 'Quem marcou B confundiu x² com 2x.',
        3: 'Quem marcou D usou o volume de um cubo (x³), mas o azulejo é plano.'
      }
    },
    {
      id: 'd-9a8-08',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9A8',
      enunciado: '<p>Seu Raimundo plantou milho em fileiras: o número de fileiras é igual ao número de pés em cada fileira. Ainda plantou 5 pés perto da cerca. Ao todo, foram 86 pés.</p><p>Chamando de x o número de fileiras, qual equação representa a situação?</p>',
      alternativas: ['x² + 5 = 86', '2x + 5 = 86', 'x² − 5 = 86', '5x² = 86'],
      correta: 0,
      resolucao: [
        'São x fileiras com x pés cada: x · x = x² pés.',
        'Mais os 5 pés da cerca: x² + 5.',
        'Total de 86 pés: x² + 5 = 86. (Com x = 9: 81 + 5 = 86.)',
        '<span class="ok">Resposta: A) x² + 5 = 86</span>'
      ],
      erros: {
        1: 'Quem marcou B somou fileiras e pés (x + x) em vez de multiplicar.',
        2: 'Quem marcou C tirou os 5 pés, mas eles foram plantados a mais.',
        3: 'Quem marcou D multiplicou x² por 5 em vez de somar os 5 pés da cerca.'
      }
    },
    {
      id: 'd-9a8-09',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9A8',
      enunciado: '<p>Pensei num número. Elevei esse número ao quadrado e somei o dobro dele. O resultado foi 35.</p><p>Qual equação representa o que eu fiz?</p>',
      alternativas: ['x² + 2 = 35', 'x² + 2x = 35', '(x + 2)² = 35', '4x = 35'],
      correta: 1,
      resolucao: [
        'Número pensado: x. Ao quadrado: x². O dobro: 2x.',
        'Somando: x² + 2x = 35. (O número pode ser 5: 25 + 10 = 35.)',
        '<span class="ok">Resposta: B) x² + 2x = 35</span>'
      ],
      erros: {
        0: 'Quem marcou A somou 2, e não o dobro do número (2x).',
        2: 'Quem marcou C somou 2 ao número antes de elevar ao quadrado.',
        3: 'Quem marcou D trocou o quadrado pelo dobro: 2x + 2x = 4x.'
      }
    },
    {
      id: 'd-9a8-10',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9A8',
      enunciado: '<p>Uma bandeirola triangular tem a altura igual à base, as duas medindo <b>x</b> cm. A área da bandeirola é 32 cm².</p><svg class="fig" viewBox="0 0 260 200" role="img"><polygon points="50,26 210,26 130,186" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="130" y1="186" x2="130" y2="26" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="130,37 141,37 141,26" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="130" y="13" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="140" y="106" font-size="18" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text></svg><p>Qual equação permite calcular x?</p>',
      alternativas: ['x² = 32', 'x + x = 32', '2x² = 32', '<span class="frac"><span>x²</span><span>2</span></span> = 32'],
      correta: 3,
      resolucao: [
        'Área do triângulo = <span class="frac"><span>base × altura</span><span>2</span></span>.',
        'Base x e altura x: <span class="frac"><span>x · x</span><span>2</span></span> = <span class="frac"><span>x²</span><span>2</span></span>.',
        'A equação é <span class="frac"><span>x²</span><span>2</span></span> = 32. (Com x = 8: 64 ÷ 2 = 32.)',
        '<span class="ok">Resposta: D) <span class="frac"><span>x²</span><span>2</span></span> = 32</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu de dividir por 2.',
        1: 'Quem marcou B somou base e altura em vez de multiplicar.',
        2: 'Quem marcou C multiplicou por 2 em vez de dividir.'
      }
    },
    {
      id: 'd-9a8-11',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9A8',
      enunciado: '<p>De uma placa quadrada de lado <b>x</b> cm, foi recortado um quadradinho de 2 cm de lado, num dos cantos. A parte que sobrou tem 32 cm².</p><svg class="fig" viewBox="0 0 250 220" role="img"><polygon points="40,36 140,36 140,86 190,86 190,186 40,186" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><rect x="140" y="36" width="50" height="50" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><text x="115" y="204" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="26" y="111" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="165" y="22" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">2</text><text x="203" y="61" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">2</text></svg><p>Qual equação representa a situação?</p>',
      alternativas: ['x² − 2 = 32', '(x − 2)² = 32', 'x² − 4 = 32', 'x² + 4 = 32'],
      correta: 2,
      resolucao: [
        'Área da placa inteira: x · x = x².',
        'Área do quadradinho recortado: 2 · 2 = 4 cm².',
        'O que sobrou: x² − 4 = 32. (Com x = 6: 36 − 4 = 32.)',
        '<span class="ok">Resposta: C) x² − 4 = 32</span>'
      ],
      erros: {
        0: 'Quem marcou A tirou o lado do quadradinho (2), e não a sua área (4).',
        1: 'Quem marcou B tirou 2 do lado da placa toda, como se tivesse cortado uma faixa inteira.',
        3: 'Quem marcou D somou o pedaço recortado, mas ele foi retirado.'
      }
    },
    {
      id: 'd-9a8-12',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9A8',
      enunciado: '<p>Um quadrado tem lado de <b>x</b> cm. O número que mede sua área (em cm²) é igual ao número que mede seu perímetro (em cm).</p><p>Qual equação representa essa situação?</p>',
      alternativas: ['x² = 4x', 'x² = 2x', '2x = 4x', 'x² = x + 4'],
      correta: 0,
      resolucao: [
        'Área do quadrado: x · x = x².',
        'Perímetro: x + x + x + x = 4x.',
        'Igualando: x² = 4x. (O quadrado de lado 4 cm tem área 16 cm² e perímetro 16 cm.)',
        '<span class="ok">Resposta: A) x² = 4x</span>'
      ],
      erros: {
        1: 'Quem marcou B contou só dois lados no perímetro.',
        2: 'Quem marcou C trocou a área (x²) por 2x.',
        3: 'Quem marcou D somou 4 ao lado em vez de multiplicar.'
      }
    },
    {
      id: 'd-9a8-13',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9A8',
      enunciado: '<p>A figura é formada por um quadrado de lado <b>x</b> e um retângulo de <b>x</b> por 3, com medidas em metros. A área total é 54 m².</p><svg class="fig" viewBox="0 0 270 182" role="img"><rect x="40" y="34" width="132" height="132" class="f1" stroke="currentColor" stroke-width="2"/><rect x="172" y="34" width="66" height="132" class="f2" stroke="currentColor" stroke-width="2"/><text x="106" y="19" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="205" y="19" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">3</text><text x="26" y="100" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="106" y="100" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan>²</text><text x="205" y="100" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor">3<tspan font-style="italic">x</tspan></text></svg><p>Qual equação representa essa área?</p>',
      alternativas: ['x² + 3 = 54', '2x + 3 = 54', 'x² + 9 = 54', 'x² + 3x = 54'],
      correta: 3,
      resolucao: [
        'Área do quadrado: x · x = x².',
        'Área do retângulo: x · 3 = 3x.',
        'Somando as partes: x² + 3x = 54. (Com x = 6: 36 + 18 = 54.)',
        '<span class="ok">Resposta: D) x² + 3x = 54</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu de multiplicar o 3 pelo lado x do retângulo.',
        1: 'Quem marcou B somou medidas de lados em vez de calcular áreas.',
        2: 'Quem marcou C calculou o retângulo como se fosse um quadrado de lado 3.'
      }
    },
    {
      id: 'd-9a8-14',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9A8',
      enunciado: '<p>Escrita na forma geral, ax² + bx + c = 0, como fica a equação <b>x(x + 4) = 12</b>?</p>',
      alternativas: ['x² + 4x + 12 = 0', 'x² + 4x − 12 = 0', 'x² − 8 = 0', '2x + 4 − 12 = 0'],
      correta: 1,
      resolucao: [
        'Distributiva: x · x + x · 4 = x² + 4x. Então x² + 4x = 12.',
        'Para igualar a zero, passamos o 12 para o primeiro membro trocando o sinal: x² + 4x − 12 = 0.',
        'Coeficientes: a = 1, b = 4 e c = −12.',
        '<span class="ok">Resposta: B) x² + 4x − 12 = 0</span>'
      ],
      erros: {
        0: 'Quem marcou A passou o 12 sem trocar o sinal.',
        2: 'Quem marcou C multiplicou o x só pelo x e esqueceu o 4x: x² + 4 − 12.',
        3: 'Quem marcou D fez x · x = 2x.'
      }
    },
    {
      id: 'd-9a8-15',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9A8',
      enunciado: '<p>A soma dos quadrados de dois números naturais consecutivos é 61.</p><p>Chamando o menor de x, qual equação representa o problema?</p>',
      alternativas: ['(x + x + 1)² = 61', '2x² + 1 = 61', 'x² + (x + 1)² = 61', '2x + 1 = 61'],
      correta: 2,
      resolucao: [
        'Os números são x e x + 1.',
        'Os quadrados são x² e (x + 1)². A soma: x² + (x + 1)² = 61.',
        'Como (x + 1)² = x² + 2x + 1, a equação também pode ser escrita 2x² + 2x + 1 = 61. (Os números são 5 e 6: 25 + 36 = 61.)',
        '<span class="ok">Resposta: C) x² + (x + 1)² = 61</span>'
      ],
      erros: {
        0: 'Quem marcou A somou os números antes de elevar ao quadrado: isso é o quadrado da soma.',
        1: 'Quem marcou B usou (x + 1)² = x² + 1, esquecendo o termo 2x.',
        3: 'Quem marcou D somou os números sem elevar ao quadrado.'
      }
    },
    {
      id: 'd-9a8-16',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9A8',
      enunciado: '<p>Qual problema pode ser resolvido com a equação <b>x² + x = 30</b>?</p>',
      alternativas: [
        'Um número somado ao seu quadrado dá 30.',
        'O dobro de um número, mais ele mesmo, dá 30.',
        'O quadrado de um número, mais 1, dá 30.',
        'O quadrado de um número é 30.'
      ],
      correta: 0,
      resolucao: [
        'Traduza cada frase para uma equação.',
        'A: x + x² = 30, que é o mesmo que x² + x = 30.',
        'B: 2x + x = 30. C: x² + 1 = 30. D: x² = 30.',
        'Só a frase A corresponde à equação. (O número pode ser 5: 25 + 5 = 30.)',
        '<span class="ok">Resposta: A) Um número somado ao seu quadrado dá 30.</span>'
      ],
      erros: {
        1: 'Quem marcou B confundiu "quadrado" com "dobro".',
        2: 'Quem marcou C somou 1 em vez de somar o próprio número.',
        3: 'Quem marcou D esqueceu a parcela x.'
      }
    },
    {
      id: 'd-9a8-17',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9A8',
      enunciado: '<p>Numa sequência de figuras feitas com bolinhas, a figura <i>n</i> tem <i>n</i> fileiras com <i>n</i> + 1 bolinhas em cada uma.</p><table><tr><th>Figura (<i>n</i>)</th><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>Bolinhas</th><td>2</td><td>6</td><td>12</td><td>20</td></tr></table><p>Qual equação permite descobrir qual figura tem 110 bolinhas?</p>',
      alternativas: ['n² = 110', '2n = 110', 'n(n + 2) = 110', 'n² + n = 110'],
      correta: 3,
      resolucao: [
        'Na figura n há n fileiras de n + 1 bolinhas: n · (n + 1) bolinhas.',
        'Confira na tabela: figura 3 → 3 · 4 = 12; figura 4 → 4 · 5 = 20.',
        'Pela distributiva, n · (n + 1) = n² + n. A equação é n² + n = 110. (É a figura 10: 10 · 11 = 110.)',
        '<span class="ok">Resposta: D) n² + n = 110</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu que cada fileira tem uma bolinha a mais que o número de fileiras.',
        1: 'Quem marcou B somou em vez de multiplicar.',
        2: 'Quem marcou C usou n + 2 bolinhas por fileira; aí a figura 1 teria 3 bolinhas, e não 2.'
      }
    },
    {
      id: 'd-9a8-18',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9A8',
      enunciado: '<p>Escrita na forma geral, ax² + bx + c = 0, como fica a equação <b>(x − 3)² = 25</b>?</p>',
      alternativas: ['x² − 16 = 0', 'x² − 6x − 16 = 0', 'x² − 6x + 34 = 0', 'x² − 3x − 16 = 0'],
      correta: 1,
      resolucao: [
        'Desenvolvendo o quadrado da diferença: (x − 3)² = x² − 2 · x · 3 + 3² = x² − 6x + 9.',
        'A equação fica x² − 6x + 9 = 25.',
        'Passando o 25 para o primeiro membro: x² − 6x + 9 − 25 = 0, isto é, x² − 6x − 16 = 0.',
        '<span class="ok">Resposta: B) x² − 6x − 16 = 0</span>'
      ],
      erros: {
        0: 'Quem marcou A usou (x − 3)² = x² + 9 e esqueceu o termo −6x.',
        2: 'Quem marcou C somou o 25 em vez de subtrair.',
        3: 'Quem marcou D esqueceu de dobrar o produto: o termo do meio é 2 · x · 3 = 6x.'
      }
    },
    {
      id: 'd-9a8-19',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9A8',
      enunciado: '<p>No fim do ano, cada aluno de uma turma escreveu um bilhete para <b>cada um</b> dos colegas da turma. Ao todo, foram escritos 90 bilhetes.</p><p>Se a turma tem x alunos, qual equação representa a situação?</p>',
      alternativas: [
        'x² = 90',
        '<span class="frac"><span>x(x − 1)</span><span>2</span></span> = 90',
        'x(x − 1) = 90',
        'x(x + 1) = 90'
      ],
      correta: 2,
      resolucao: [
        'Cada aluno escreve para todos os colegas, menos para ele mesmo: x − 1 bilhetes.',
        'São x alunos: x · (x − 1) bilhetes ao todo.',
        'Aqui não se divide por 2: o bilhete de Ana para Bia é diferente do bilhete de Bia para Ana.',
        'A equação é x(x − 1) = 90. (A turma tem 10 alunos: 10 · 9 = 90.)',
        '<span class="ok">Resposta: C) x(x − 1) = 90</span>'
      ],
      erros: {
        0: 'Quem marcou A contou também um bilhete de cada aluno para ele mesmo.',
        1: 'Quem marcou B dividiu por 2, como se um bilhete servisse para os dois alunos.',
        3: 'Quem marcou D contou x + 1 colegas, mas são x − 1.'
      }
    },
    {
      id: 'd-9a8-20',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9A8',
      enunciado: '<p>Uma foto de 10 cm por 15 cm foi colocada num quadro com moldura de mesma largura <b>x</b> em toda a volta. O quadro todo ocupa 336 cm².</p><svg class="fig" viewBox="0 0 290 200" role="img"><rect x="40" y="20" width="210" height="160" class="f2" stroke="currentColor" stroke-width="2"/><rect x="70" y="50" width="150" height="100" class="f4" stroke="currentColor" stroke-width="2"/><text x="145" y="68" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">15 cm</text><text x="78" y="104" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">10 cm</text><text x="145" y="35" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="55" y="100" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text></svg><p>Qual equação permite calcular x?</p>',
      alternativas: [
        '(10 + x)(15 + x) = 336',
        '10 · 15 + 4x = 336',
        '(10 + 2x) + (15 + 2x) = 336',
        '(10 + 2x)(15 + 2x) = 336'
      ],
      correta: 3,
      resolucao: [
        'A moldura aparece dos dois lados da foto: em cada medida, somamos 2x.',
        'Medidas do quadro: (10 + 2x) cm por (15 + 2x) cm.',
        'Área do quadro = produto das medidas: (10 + 2x)(15 + 2x) = 336.',
        'Conferindo com x = 3: 16 · 21 = 336.',
        '<span class="ok">Resposta: D) (10 + 2x)(15 + 2x) = 336</span>'
      ],
      erros: {
        0: 'Quem marcou A somou a moldura de um lado só.',
        1: 'Quem marcou B somou a moldura como um número solto, sem multiplicar as medidas do quadro.',
        2: 'Quem marcou C somou as medidas em vez de multiplicar (isso é meio perímetro).'
      }
    },
    {
      id: 'd-9a8-21',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9A8',
      enunciado: '<p>Num triângulo retângulo, a hipotenusa mede 13 cm. Um cateto mede <b>x</b> cm, e o outro tem 7 cm a mais que ele.</p><svg class="fig" viewBox="0 0 300 170" role="img"><polygon points="40,140 256,140 40,50" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="52,140 52,128 40,128" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="26" y="95" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="148" y="158" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan> + 7</text><text x="154.9" y="78.4" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">13 cm</text></svg><p>Qual equação permite calcular x?</p>',
      alternativas: ['x² + (x + 7)² = 169', 'x + (x + 7) = 13', 'x² + x² + 49 = 169', '(x + x + 7)² = 169'],
      correta: 0,
      resolucao: [
        'Pelo teorema de Pitágoras: (cateto)² + (cateto)² = (hipotenusa)².',
        'Catetos x e x + 7, hipotenusa 13: x² + (x + 7)² = 13² = 169.',
        'Atenção: (x + 7)² = x² + 14x + 49, e não x² + 49.',
        'Conferindo com x = 5: 25 + 144 = 169.',
        '<span class="ok">Resposta: A) x² + (x + 7)² = 169</span>'
      ],
      erros: {
        1: 'Quem marcou B somou os lados, sem elevar ao quadrado.',
        2: 'Quem marcou C usou (x + 7)² = x² + 49 e esqueceu o termo 14x.',
        3: 'Quem marcou D somou os catetos antes de elevar ao quadrado.'
      }
    },
    {
      id: 'd-9a8-22',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9A8',
      enunciado: '<p>No campeonato de futsal da escola, cada time joga <b>uma única vez</b> contra cada um dos outros. Foram 28 jogos ao todo.</p><p>Se são x times, qual equação representa a situação?</p>',
      alternativas: [
        'x(x − 1) = 28',
        '<span class="frac"><span>x(x − 1)</span><span>2</span></span> = 28',
        'x² = 28',
        '<span class="frac"><span>x²</span><span>2</span></span> = 28'
      ],
      correta: 1,
      resolucao: [
        'Cada time enfrenta os outros x − 1 times. Multiplicando: x · (x − 1).',
        'Mas assim cada jogo foi contado duas vezes: "A contra B" e "B contra A" são o mesmo jogo.',
        'Dividimos por 2: <span class="frac"><span>x(x − 1)</span><span>2</span></span> = 28. (São 8 times: 8 · 7 ÷ 2 = 28.)',
        '<span class="ok">Resposta: B) <span class="frac"><span>x(x − 1)</span><span>2</span></span> = 28</span>'
      ],
      erros: {
        0: 'Quem marcou A contou cada jogo duas vezes, como se houvesse ida e volta.',
        2: 'Quem marcou C contou cada time jogando contra ele mesmo e contou cada jogo duas vezes.',
        3: 'Quem marcou D contou cada time jogando também contra ele mesmo.'
      }
    },
    {
      id: 'd-9a8-23',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9A8',
      enunciado: '<p>Um retângulo tem 20 m de perímetro e 21 m² de área. Um dos lados mede <b>x</b> metros.</p><svg class="fig" viewBox="0 0 270 132" role="img"><rect x="50" y="24" width="168" height="72" class="f1" stroke="currentColor" stroke-width="2"/><text x="38" y="60" font-size="18" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="134" y="114" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">?</text><text x="134" y="60" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">21 m²</text></svg><p>Qual equação permite calcular x?</p>',
      alternativas: ['x(20 − x) = 21', 'x + (10 − x) = 21', 'x(10 − x) = 21', 'x(10 + x) = 21'],
      correta: 2,
      resolucao: [
        'No perímetro, cada medida aparece duas vezes: 2 · (x + outro lado) = 20, então x + outro lado = 10.',
        'O outro lado mede 10 − x.',
        'Área: x · (10 − x) = 21. (Os lados são 3 m e 7 m: perímetro 20 m e área 21 m².)',
        '<span class="ok">Resposta: C) x(10 − x) = 21</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu de dividir o perímetro por 2.',
        1: 'Quem marcou B somou os lados em vez de multiplicar.',
        3: 'Quem marcou D somou x em vez de subtrair.'
      }
    },
    {
      id: 'd-9a8-24',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9A8',
      enunciado: '<p>Dona Lúcia vai cercar um galinheiro retangular encostado no muro, usando 30 m de tela nos outros três lados. Ela quer 100 m² de área. Os dois lados perpendiculares ao muro medem <b>x</b> metros.</p><svg class="fig" viewBox="0 0 320 136" role="img"><line x1="26" y1="40" x2="294" y2="40" stroke="currentColor" stroke-width="7"/><polyline points="40,40 40,100 280,100 280,40" fill="none" stroke="currentColor" stroke-width="3"/><text x="160" y="22" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">muro</text><text x="26" y="70" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="294" y="70" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="160" y="118" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">?</text><text x="160" y="70" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">100 m²</text></svg><p>Qual equação representa a situação?</p>',
      alternativas: ['x(30 − x) = 100', 'x(15 − x) = 100', '30x = 100', 'x(30 − 2x) = 100'],
      correta: 3,
      resolucao: [
        'A tela cobre os dois lados de medida x e o lado paralelo ao muro.',
        'Lado paralelo ao muro: 30 − x − x = 30 − 2x.',
        'Área: x · (30 − 2x) = 100. (Com x = 5: 5 · 20 = 100.)',
        '<span class="ok">Resposta: D) x(30 − 2x) = 100</span>'
      ],
      erros: {
        0: 'Quem marcou A descontou só um dos lados de medida x.',
        1: 'Quem marcou B pensou numa cerca de quatro lados e dividiu 30 por 2.',
        2: 'Quem marcou C multiplicou x pelo total de tela.'
      }
    },
    {
      id: 'd-9a8-25',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9A8',
      enunciado: '<p>De uma folha quadrada de lado <b>x</b> cm, recortam-se quadrados de 2 cm nos quatro cantos. Dobrando as abas, forma-se uma caixa sem tampa, com 2 cm de altura e 128 cm³ de volume.</p><svg class="fig" viewBox="0 0 250 246" role="img"><polygon points="68,36 180,36 180,64 208,64 208,176 180,176 180,204 68,204 68,176 40,176 40,64 68,64" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><rect x="40" y="36" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><rect x="180" y="36" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><rect x="40" y="176" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><rect x="180" y="176" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="68" y1="64" x2="180" y2="64" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="180" y1="64" x2="180" y2="176" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="180" y1="176" x2="68" y2="176" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="68" y1="176" x2="68" y2="64" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="40" y1="214" x2="208" y2="214" stroke="currentColor" stroke-width="1.2"/><line x1="40" y1="208" x2="40" y2="220" stroke="currentColor" stroke-width="1.2"/><line x1="208" y1="208" x2="208" y2="220" stroke="currentColor" stroke-width="1.2"/><text x="54" y="22" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">2</text><text x="27" y="50" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">2</text><text x="124" y="230" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="124" y="120" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">fundo</text></svg><p>Qual equação permite calcular x?</p>',
      alternativas: ['2(x − 4)² = 128', '2(x − 2)² = 128', '(x − 4)² = 128', '2x² = 128'],
      correta: 0,
      resolucao: [
        'Tirando 2 cm de cada ponta do lado, o fundo da caixa fica com lado x − 2 − 2 = x − 4.',
        'Volume = área do fundo × altura = (x − 4)² · 2.',
        'A equação é 2(x − 4)² = 128. (Com x = 12: 2 · 8² = 2 · 64 = 128.)',
        '<span class="ok">Resposta: A) 2(x − 4)² = 128</span>'
      ],
      erros: {
        1: 'Quem marcou B tirou 2 cm de uma ponta só do lado.',
        2: 'Quem marcou C esqueceu de multiplicar pela altura.',
        3: 'Quem marcou D usou a folha inteira como fundo, sem descontar os cantos recortados.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9a9',
  titulo: 'Equação do 2º grau: resolver problemas',
  anos: [9],
  eixo: 'Álgebra',
  descritores: ['9A9'],
  lab: { pagina: 'algebra.html', aba: 'Função quadrática (2º grau)' },
  objetivo: 'Resolver problemas com equação do 2º grau: equações incompletas, fórmula de Bhaskara (Δ > 0, Δ = 0 e Δ < 0), soma e produto das raízes e escolha da raiz que faz sentido no contexto.',
  questoes: [
    {
      id: 'd-9a9-01',
      tipo: 'exemplo',
      nivel: 1,
      descritor: '9A9',
      enunciado: '<p>O piso quadrado do salão da escola tem 144 m² de área.</p><p>Quanto mede cada lado do salão?</p>',
      alternativas: ['36 m', '72 m', '20.736 m', '12 m'],
      correta: 3,
      resolucao: [
        'Chamamos o lado de x. A área do quadrado é x · x = x², então x² = 144.',
        'É uma equação do 2º grau <b>incompleta</b> (não tem o termo com x sozinho). Basta tirar a raiz quadrada.',
        'Que números ao quadrado dão 144? 12 · 12 = 144 e (−12) · (−12) = 144. Então x = 12 ou x = −12.',
        'Um lado não pode ter medida negativa: ficamos com x = 12.',
        'Conferindo: 12 m · 12 m = 144 m².',
        '<span class="ok">Resposta: D) 12 m</span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu 144 por 4, como se 144 fosse o perímetro.',
        1: 'Quem marcou B dividiu 144 por 2, confundindo x² com 2x.',
        2: 'Quem marcou C elevou 144 ao quadrado em vez de tirar a raiz quadrada.'
      }
    },
    {
      id: 'd-9a9-02',
      tipo: 'exemplo',
      nivel: 2,
      descritor: '9A9',
      enunciado: '<p>Resolva a equação usando a fórmula de Bhaskara:</p><p><b>x² − 5x + 6 = 0</b></p>',
      alternativas: ['−2 e −3', '1 e 6', '2 e 3', '−1 e 6'],
      correta: 2,
      resolucao: [
        'Coeficientes: a = 1, b = −5 e c = 6.',
        'Δ = b² − 4ac = (−5)² − 4 · 1 · 6 = 25 − 24 = 1. Como Δ > 0, há duas raízes reais diferentes.',
        'x = <span class="frac"><span>−b ± <span class="raiz">Δ</span></span><span>2a</span></span> = <span class="frac"><span>5 ± 1</span><span>2</span></span>.',
        'x<sub>1</sub> = 6 ÷ 2 = 3 e x<sub>2</sub> = 4 ÷ 2 = 2.',
        'Confira: 3² − 5 · 3 + 6 = 9 − 15 + 6 = 0 e 2² − 5 · 2 + 6 = 4 − 10 + 6 = 0.',
        '<span class="ok">Resposta: C) 2 e 3</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu que −b = −(−5) = +5.',
        1: 'Quem marcou B achou números com produto 6, mas a soma 1 + 6 = 7 não é 5.',
        3: 'Quem marcou D achou as raízes de x² − 5x − 6 = 0.'
      }
    },
    {
      id: 'd-9a9-03',
      tipo: 'exemplo',
      nivel: 2,
      descritor: '9A9',
      enunciado: '<p>O valor do discriminante, Δ = b² − 4ac, mostra quantas raízes reais uma equação do 2º grau tem.</p><p>Quantas raízes reais tem a equação <b>x² − 4x + 5 = 0</b>?</p>',
      alternativas: [
        'Duas raízes reais diferentes',
        'Duas raízes reais iguais',
        'Nenhuma raiz real',
        'Uma raiz positiva e uma negativa'
      ],
      correta: 2,
      resolucao: [
        'Coeficientes: a = 1, b = −4 e c = 5.',
        'Δ = (−4)² − 4 · 1 · 5 = 16 − 20 = −4.',
        'Regra: Δ > 0 → duas raízes reais diferentes; Δ = 0 → duas raízes reais iguais; Δ < 0 → nenhuma raiz real.',
        'Aqui Δ = −4 < 0. Nenhum número real elevado ao quadrado dá negativo, então não existe <span class="raiz">Δ</span> nos reais.',
        'Conferindo de outro jeito: x² − 4x + 5 = (x − 2)² + 1, que vale pelo menos 1 e nunca dá zero.',
        '<span class="ok">Resposta: C) Nenhuma raiz real</span>'
      ],
      erros: {
        0: 'Quem marcou A trocou o sinal de 4ac e fez 16 + 20 = 36.',
        1: 'Quem marcou B achou que Δ = 0.',
        3: 'Quem marcou D achou que Δ negativo indica uma raiz negativa; na verdade, não há raiz real.'
      }
    },
    {
      id: 'd-9a9-04',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9A9',
      enunciado: '<p>Quais são as raízes da equação <b>x² − 49 = 0</b>?</p>',
      alternativas: ['−7 e 7', '7', '49', '24,5'],
      correta: 0,
      resolucao: [
        'x² − 49 = 0, então x² = 49.',
        'Que números ao quadrado dão 49? 7 · 7 = 49 e (−7) · (−7) = 49. Então x = 7 ou x = −7.',
        '<span class="ok">Resposta: A) −7 e 7</span>'
      ],
      erros: {
        1: 'Quem marcou B esqueceu a raiz negativa.',
        2: 'Quem marcou C não tirou a raiz quadrada.',
        3: 'Quem marcou D dividiu 49 por 2, como se x² fosse 2x.'
      }
    },
    {
      id: 'd-9a9-05',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9A9',
      enunciado: '<p>Quais são as raízes da equação <b>x² − 6x = 0</b>?</p>',
      alternativas: ['0 e −6', '6', '−6 e 6', '0 e 6'],
      correta: 3,
      resolucao: [
        'Colocamos o x em evidência: x(x − 6) = 0.',
        'Um produto é zero quando um dos fatores é zero: x = 0 ou x − 6 = 0, isto é, x = 6.',
        '<span class="ok">Resposta: D) 0 e 6</span>'
      ],
      erros: {
        0: 'Quem marcou A errou o sinal: x − 6 = 0 dá x = 6.',
        1: 'Quem marcou B dividiu tudo por x e perdeu a raiz x = 0.',
        2: 'Quem marcou C resolveu como se fosse x² = 36.'
      }
    },
    {
      id: 'd-9a9-06',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9A9',
      enunciado: '<p>Resolva a equação <b>3x² − 75 = 0</b>.</p>',
      alternativas: ['5', '−5 e 5', '−25 e 25', 'Não tem raiz real'],
      correta: 1,
      resolucao: [
        'Isolando x²: 3x² = 75, então x² = 75 ÷ 3 = 25.',
        'Os números cujo quadrado é 25 são 5 e −5.',
        'Conferindo: 3 · 5² − 75 = 75 − 75 = 0, e o mesmo vale para −5.',
        '<span class="ok">Resposta: B) −5 e 5</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu a raiz negativa.',
        2: 'Quem marcou C parou em x² = 25 e não tirou a raiz quadrada.',
        3: 'Quem marcou D errou o sinal ao passar o 75 e chegou a x² = −25.'
      }
    },
    {
      id: 'd-9a9-07',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9A9',
      enunciado: '<p>Qual destes números é raiz da equação <b>x² − 3x − 10 = 0</b>?</p>',
      alternativas: ['5', '−5', '2', '3'],
      correta: 0,
      resolucao: [
        'Raiz é o número que, colocado no lugar de x, torna a igualdade verdadeira (o primeiro membro dá 0).',
        'x = 5: 25 − 15 − 10 = 0.',
        'x = −5: 25 + 15 − 10 = 30. x = 2: 4 − 6 − 10 = −12. x = 3: 9 − 9 − 10 = −10.',
        '<span class="ok">Resposta: A) 5</span>'
      ],
      erros: {
        1: 'Quem marcou B errou o sinal: a outra raiz é −2, e não −5.',
        2: 'Quem marcou C trocou o sinal da raiz −2.',
        3: 'Quem marcou D usou o coeficiente 3 como se fosse a resposta.'
      }
    },
    {
      id: 'd-9a9-08',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9A9',
      enunciado: '<p>Na equação <b>x² + 4x − 5 = 0</b>, qual é o valor do discriminante Δ = b² − 4ac?</p>',
      alternativas: ['−4', '6', '24', '36'],
      correta: 3,
      resolucao: [
        'Coeficientes: a = 1, b = 4 e c = −5.',
        'Δ = 4² − 4 · 1 · (−5) = 16 + 20 = 36.',
        'Cuidado com o sinal: menos vezes menos dá mais.',
        '<span class="ok">Resposta: D) 36</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu que c é negativo e fez 16 − 20.',
        1: 'Quem marcou B tirou a raiz quadrada de 36, que é o passo seguinte, e não o Δ.',
        2: 'Quem marcou C usou b = 4 no lugar de b² = 16: 4 + 20 = 24.'
      }
    },
    {
      id: 'd-9a9-09',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9A9',
      enunciado: '<p>Quais são as raízes da equação <b>(x − 3)(x + 8) = 0</b>?</p>',
      alternativas: ['3 e −8', '−3 e 8', '3 e 8', '−24'],
      correta: 0,
      resolucao: [
        'Um produto é zero quando pelo menos um dos fatores é zero.',
        'x − 3 = 0 dá x = 3. x + 8 = 0 dá x = −8.',
        'Conferindo: (3 − 3)(3 + 8) = 0 · 11 = 0 e (−8 − 3)(−8 + 8) = (−11) · 0 = 0.',
        '<span class="ok">Resposta: A) 3 e −8</span>'
      ],
      erros: {
        1: 'Quem marcou B trocou os sinais das duas raízes.',
        2: 'Quem marcou C esqueceu o sinal: x + 8 = 0 dá x = −8.',
        3: 'Quem marcou D multiplicou os números −3 e 8.'
      }
    },
    {
      id: 'd-9a9-10',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9A9',
      enunciado: '<p>Resolva a equação <b>x² = 0,25</b>.</p>',
      alternativas: ['0,5', '−0,05 e 0,05', '−0,5 e 0,5', '−0,125 e 0,125'],
      correta: 2,
      resolucao: [
        'Procuramos os números que, elevados ao quadrado, dão 0,25.',
        '0,5 · 0,5 = 0,25 e (−0,5) · (−0,5) = 0,25.',
        'Cuidado: 0,05 · 0,05 = 0,0025, e não 0,25.',
        '<span class="ok">Resposta: C) −0,5 e 0,5</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu a raiz negativa.',
        1: 'Quem marcou B achou que a raiz quadrada de 0,25 é 0,05.',
        3: 'Quem marcou D dividiu 0,25 por 2.'
      }
    },
    {
      id: 'd-9a9-11',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9A9',
      enunciado: '<p>Resolva a equação <b>x² + 9 = 0</b>.</p>',
      alternativas: ['−3 e 3', 'Não tem raiz real', '3', '−9'],
      correta: 1,
      resolucao: [
        'Isolando x²: x² = −9.',
        'Todo número real elevado ao quadrado dá zero ou um valor positivo: 3² = 9 e (−3)² = 9. Nenhum dá −9.',
        'Então a equação não tem raiz real.',
        '<span class="ok">Resposta: B) Não tem raiz real</span>'
      ],
      erros: {
        0: 'Quem marcou A resolveu x² = 9, esquecendo o sinal.',
        2: 'Quem marcou C resolveu x² = 9 e ainda esqueceu a raiz negativa.',
        3: 'Quem marcou D passou o 9 para o outro lado e não tirou a raiz.'
      }
    },
    {
      id: 'd-9a9-12',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9A9',
      enunciado: '<p>Resolva a equação <b>x² + 8x + 16 = 0</b>.</p>',
      alternativas: ['x = −4 e x = 4', 'x = −4 (duas raízes iguais)', 'x = 4 (duas raízes iguais)', 'Não tem raiz real'],
      correta: 1,
      resolucao: [
        'Δ = 8² − 4 · 1 · 16 = 64 − 64 = 0.',
        'Com Δ = 0, as duas raízes são reais e iguais: x = −8 ÷ 2 = −4.',
        'Outro caminho: x² + 8x + 16 = (x + 4)², e (x + 4)² = 0 só quando x = −4.',
        '<span class="ok">Resposta: B) x = −4 (duas raízes iguais)</span>'
      ],
      erros: {
        0: 'Quem marcou A não conferiu: com x = 4, 16 + 32 + 16 = 64, e não 0.',
        2: 'Quem marcou C esqueceu o sinal de −b.',
        3: 'Quem marcou D achou que Δ = 0 significa "sem raiz". Sem raiz real é quando Δ < 0.'
      }
    },
    {
      id: 'd-9a9-13',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9A9',
      enunciado: '<p>Qual destas equações <b>não</b> tem raiz real?</p>',
      alternativas: ['x² − 4x + 3 = 0', 'x² − 9 = 0', 'x² + 2x + 5 = 0', 'x² + 4x + 4 = 0'],
      correta: 2,
      resolucao: [
        'Calculamos Δ = b² − 4ac de cada uma. Se Δ < 0, não há raiz real.',
        'A: 16 − 12 = 4. B: 0 + 36 = 36. D: 16 − 16 = 0.',
        'C: Δ = 2² − 4 · 1 · 5 = 4 − 20 = −16, negativo.',
        '<span class="ok">Resposta: C) x² + 2x + 5 = 0</span>'
      ],
      erros: {
        0: 'Quem marcou A errou: Δ = 4 > 0, e as raízes são 1 e 3.',
        1: 'Quem marcou B errou: as raízes são −3 e 3.',
        3: 'Quem marcou D errou: Δ = 0, e a raiz é −2.'
      }
    },
    {
      id: 'd-9a9-14',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9A9',
      enunciado: '<p>Resolva a equação <b>(x − 2)² = 9</b>.</p>',
      alternativas: ['5', '1 e 5', '−3 e 3', '−1 e 5'],
      correta: 3,
      resolucao: [
        'Se o quadrado de (x − 2) é 9, então x − 2 vale 3 ou −3.',
        'x − 2 = 3 dá x = 5. x − 2 = −3 dá x = −1.',
        'Conferindo: (5 − 2)² = 3² = 9 e (−1 − 2)² = (−3)² = 9.',
        '<span class="ok">Resposta: D) −1 e 5</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu o caso x − 2 = −3.',
        1: 'Quem marcou B errou o sinal em x − 2 = −3: x = −3 + 2 = −1.',
        2: 'Quem marcou C resolveu x² = 9 e esqueceu o −2.'
      }
    },
    {
      id: 'd-9a9-15',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9A9',
      enunciado: '<p>Resolva a equação <b>2x² − 7x + 3 = 0</b>.</p>',
      alternativas: ['3 e 0,5', '6 e 1', '−3 e −0,5', '3 e 1'],
      correta: 0,
      resolucao: [
        'Coeficientes: a = 2, b = −7 e c = 3.',
        'Δ = (−7)² − 4 · 2 · 3 = 49 − 24 = 25, e <span class="raiz">25</span> = 5.',
        'x = <span class="frac"><span>7 ± 5</span><span>2 · 2</span></span> = <span class="frac"><span>7 ± 5</span><span>4</span></span>: x<sub>1</sub> = 12 ÷ 4 = 3 e x<sub>2</sub> = 2 ÷ 4 = 0,5.',
        'Conferindo x = 0,5: 2 · 0,25 − 7 · 0,5 + 3 = 0,5 − 3,5 + 3 = 0.',
        '<span class="ok">Resposta: A) 3 e 0,5</span>'
      ],
      erros: {
        1: 'Quem marcou B dividiu por 2, esquecendo que o denominador é 2a = 4.',
        2: 'Quem marcou C esqueceu que −b = −(−7) = 7.',
        3: 'Quem marcou D dividiu a segunda raiz por 2, e não por 4.'
      }
    },
    {
      id: 'd-9a9-16',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9A9',
      enunciado: '<p>Numa equação x² + bx + c = 0, a soma das raízes é −b e o produto é c.</p><p>Sem resolver, qual é a soma das raízes de <b>x² − 9x + 14 = 0</b>?</p>',
      alternativas: ['−9', '9', '14', '7'],
      correta: 1,
      resolucao: [
        'Aqui b = −9 e c = 14.',
        'Soma = −b = −(−9) = 9.',
        'Conferindo: as raízes são 2 e 7 (2 + 7 = 9 e 2 · 7 = 14).',
        '<span class="ok">Resposta: B) 9</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu de trocar o sinal de b.',
        2: 'Quem marcou C deu o produto das raízes, e não a soma.',
        3: 'Quem marcou D deu só uma das raízes.'
      }
    },
    {
      id: 'd-9a9-17',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9A9',
      enunciado: '<p>Resolva a equação <b>x² + 7x + 12 = 0</b>.</p>',
      alternativas: ['3 e 4', '3 e −4', '−3 e −4', '−2 e −6'],
      correta: 2,
      resolucao: [
        'Δ = 7² − 4 · 1 · 12 = 49 − 48 = 1, e <span class="raiz">1</span> = 1.',
        'x = <span class="frac"><span>−7 ± 1</span><span>2</span></span>: x<sub>1</sub> = −6 ÷ 2 = −3 e x<sub>2</sub> = −8 ÷ 2 = −4.',
        'Conferindo pela soma e pelo produto: (−3) + (−4) = −7 = −b e (−3) · (−4) = 12 = c.',
        '<span class="ok">Resposta: C) −3 e −4</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu o sinal de −b: as duas raízes são negativas.',
        1: 'Quem marcou B errou o produto: 3 · (−4) = −12, e não 12.',
        3: 'Quem marcou D achou números de produto 12, mas a soma deles é −8, e não −7.'
      }
    },
    {
      id: 'd-9a9-18',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9A9',
      enunciado: '<p>Resolva a equação <b>x(x − 5) = 14</b>.</p>',
      alternativas: ['7 e −2', '14 e 19', '−7 e 2', '0 e 5'],
      correta: 0,
      resolucao: [
        'Atenção: o produto é 14, e não 0. Não dá para igualar cada fator a 14!',
        'Distributiva e forma geral: x² − 5x = 14, ou seja, x² − 5x − 14 = 0.',
        'Δ = 25 + 56 = 81 e <span class="raiz">81</span> = 9. x = <span class="frac"><span>5 ± 9</span><span>2</span></span>: x = 7 ou x = −2.',
        'Conferindo: 7 · (7 − 5) = 7 · 2 = 14 e (−2) · (−2 − 5) = (−2) · (−7) = 14.',
        '<span class="ok">Resposta: A) 7 e −2</span>'
      ],
      erros: {
        1: 'Quem marcou B igualou cada fator a 14; isso só funciona quando o produto é zero.',
        2: 'Quem marcou C trocou os sinais das raízes.',
        3: 'Quem marcou D resolveu x(x − 5) = 0, esquecendo o 14.'
      }
    },
    {
      id: 'd-9a9-19',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9A9',
      enunciado: '<p>Um irmão tem 3 anos a mais que o outro. O produto das idades deles é 54.</p><p>Qual é a idade do irmão mais velho?</p>',
      alternativas: ['6 anos', '18 anos', '27 anos', '9 anos'],
      correta: 3,
      resolucao: [
        'Idade do mais novo: x. Do mais velho: x + 3. Então x(x + 3) = 54, ou x² + 3x − 54 = 0.',
        'Δ = 9 + 216 = 225 e <span class="raiz">225</span> = 15. x = <span class="frac"><span>−3 ± 15</span><span>2</span></span>: x = 6 ou x = −9.',
        'Idade não é negativa: o mais novo tem 6 anos e o mais velho, 6 + 3 = 9 anos. (6 · 9 = 54.)',
        '<span class="ok">Resposta: D) 9 anos</span>'
      ],
      erros: {
        0: 'Quem marcou A deu a idade do irmão mais novo.',
        1: 'Quem marcou B dividiu 54 por 3.',
        2: 'Quem marcou C dividiu 54 por 2.'
      }
    },
    {
      id: 'd-9a9-20',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9A9',
      enunciado: '<p>As raízes de <b>x² − 7x + 10 = 0</b> têm soma 7 e produto 10.</p><p>Sem usar a fórmula de Bhaskara, quais são as raízes?</p>',
      alternativas: ['−2 e −5', '1 e 10', '−2 e 5', '2 e 5'],
      correta: 3,
      resolucao: [
        'Procuramos dois números com produto 10: 1 e 10, 2 e 5, −1 e −10, −2 e −5.',
        'Qual par tem soma 7? Só 2 + 5 = 7.',
        'Raízes: 2 e 5. Confira: 2² − 7 · 2 + 10 = 4 − 14 + 10 = 0.',
        '<span class="ok">Resposta: D) 2 e 5</span>'
      ],
      erros: {
        0: 'Quem marcou A achou produto 10, mas a soma é −7.',
        1: 'Quem marcou B achou produto 10, mas a soma é 11.',
        2: 'Quem marcou C errou o produto: −2 · 5 = −10.'
      }
    },
    {
      id: 'd-9a9-21',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9A9',
      enunciado: '<p>Um número natural somado ao seu quadrado dá 42. Qual é esse número?</p>',
      alternativas: ['−7', '6', '7', '21'],
      correta: 1,
      resolucao: [
        'Equação: x² + x = 42, ou seja, x² + x − 42 = 0.',
        'Δ = 1² − 4 · 1 · (−42) = 1 + 168 = 169. x = (−1 ± 13) ÷ 2, então x = 6 ou x = −7.',
        '−7 não é número natural. Confira: 6² + 6 = 36 + 6 = 42.',
        '<span class="ok">Resposta: B) 6</span>'
      ],
      erros: {
        0: 'Quem marcou A achou uma raiz da equação, mas −7 não é número natural.',
        2: 'Quem marcou C trocou o sinal da raiz: 7² + 7 = 56.',
        3: 'Quem marcou D trocou x² por x: x + x = 42.'
      }
    },
    {
      id: 'd-9a9-22',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9A9',
      enunciado: '<p>Um terreno retangular tem 84 m² de área. Um lado mede x metros, e o outro, 5 m a mais.</p><svg class="fig" viewBox="0 0 270 163" role="img"><rect x="50" y="22" width="180" height="105" class="f3" stroke="currentColor" stroke-width="2"/><text x="38" y="74.5" font-size="18" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="140" y="145" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan> + 5</text><text x="140" y="74.5" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">84 m²</text></svg><p>Qual é o perímetro do terreno?</p>',
      alternativas: ['19 m', '42 m', '38 m', '168 m'],
      correta: 2,
      resolucao: [
        'Equação: x(x + 5) = 84, ou seja, x² + 5x − 84 = 0.',
        'Δ = 25 + 336 = 361 e <span class="raiz">361</span> = 19. x = <span class="frac"><span>−5 ± 19</span><span>2</span></span>: x = 7 ou x = −12.',
        'A medida não pode ser negativa: x = 7. Os lados medem 7 m e 12 m (7 · 12 = 84).',
        'Perímetro: 2 · (7 + 12) = 2 · 19 = 38 m.',
        '<span class="ok">Resposta: C) 38 m</span>'
      ],
      erros: {
        0: 'Quem marcou A somou só um comprimento e uma largura (meio perímetro).',
        1: 'Quem marcou B dividiu a área por 2.',
        3: 'Quem marcou D dobrou a área, confundindo área com perímetro.'
      }
    },
    {
      id: 'd-9a9-23',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9A9',
      enunciado: '<p>Para que valor de <b>k</b> a equação <b>x² − 6x + k = 0</b> tem duas raízes reais iguais?</p>',
      alternativas: ['9', '36', '−9', '3'],
      correta: 0,
      resolucao: [
        'Duas raízes reais iguais acontecem quando Δ = 0.',
        'Δ = (−6)² − 4 · 1 · k = 36 − 4k.',
        '36 − 4k = 0, então 4k = 36 e k = 9.',
        'Conferindo: x² − 6x + 9 = (x − 3)², que só se anula em x = 3 (raiz dupla).',
        '<span class="ok">Resposta: A) 9</span>'
      ],
      erros: {
        1: 'Quem marcou B esqueceu o fator 4 de 4ac.',
        2: 'Quem marcou C errou o sinal ao isolar k.',
        3: 'Quem marcou D deu a raiz da equação (x = 3), e não o valor de k.'
      }
    },
    {
      id: 'd-9a9-24',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9A9',
      enunciado: '<p>Numa reunião de pais, cada pessoa apertou a mão de cada uma das outras uma única vez. Houve 66 apertos de mão.</p><p>Quantas pessoas estavam na reunião?</p>',
      alternativas: ['11', '12', '33', '8'],
      correta: 1,
      resolucao: [
        'Com n pessoas, cada uma aperta a mão das outras n − 1. Como cada aperto envolve duas pessoas, o total é <span class="frac"><span>n(n − 1)</span><span>2</span></span>.',
        '<span class="frac"><span>n(n − 1)</span><span>2</span></span> = 66, então n² − n = 132, ou n² − n − 132 = 0.',
        'Δ = 1 + 528 = 529 e <span class="raiz">529</span> = 23. n = <span class="frac"><span>1 ± 23</span><span>2</span></span>: n = 12 ou n = −11.',
        'Não existe número negativo de pessoas: eram 12. (12 · 11 ÷ 2 = 66.)',
        '<span class="ok">Resposta: B) 12</span>'
      ],
      erros: {
        0: 'Quem marcou A trocou o sinal da raiz −11.',
        2: 'Quem marcou C só dividiu 66 por 2.',
        3: 'Quem marcou D tirou a raiz quadrada de 66 (aproximada), sem montar a equação.'
      }
    },
    {
      id: 'd-9a9-25',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9A9',
      enunciado: '<p>O número 2 é uma das raízes da equação <b>x² + kx − 10 = 0</b>.</p><p>Qual é a outra raiz?</p>',
      alternativas: ['5', '3', '−3', '−5'],
      correta: 3,
      resolucao: [
        'Se 2 é raiz, colocando x = 2 a igualdade vale: 4 + 2k − 10 = 0, então 2k = 6 e k = 3.',
        'A equação é x² + 3x − 10 = 0.',
        'O produto das raízes é c = −10: 2 · (outra raiz) = −10, então a outra raiz é −5.',
        'Conferindo: (−5)² + 3 · (−5) − 10 = 25 − 15 − 10 = 0.',
        '<span class="ok">Resposta: D) −5</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu o sinal: o produto das raízes é −10.',
        1: 'Quem marcou B deu o valor de k, e não a outra raiz.',
        2: 'Quem marcou C deu o valor de k com o sinal trocado.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9g2',
  titulo: 'Sólidos geométricos e planificações',
  anos: [6, 7],
  eixo: 'Geometria',
  descritores: ['9G2'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Volume' },
  objetivo: 'Identificar propriedades de sólidos geométricos (faces, arestas, vértices, relação de Euler, corpos redondos e poliedros) e relacioná-los com suas planificações.',
  questoes: [
    {
      id: 'd-9g2-01',
      tipo: 'exemplo',
      nivel: 1,
      descritor: '9G2',
      enunciado: '<p>Recortando a figura e dobrando nas linhas, que sólido montamos?</p><svg class="fig" viewBox="0 0 180 200" role="img"><g><rect x="69" y="12" width="42" height="42" class="f1" stroke="currentColor" stroke-width="2"/><rect x="27" y="54" width="42" height="42" class="f1" stroke="currentColor" stroke-width="2"/><rect x="69" y="54" width="42" height="42" class="f1" stroke="currentColor" stroke-width="2"/><rect x="111" y="54" width="42" height="42" class="f1" stroke="currentColor" stroke-width="2"/><rect x="69" y="96" width="42" height="42" class="f1" stroke="currentColor" stroke-width="2"/><rect x="69" y="138" width="42" height="42" class="f1" stroke="currentColor" stroke-width="2"/></g></svg>',
      alternativas: ['Pirâmide de base quadrada', 'Cubo', 'Prisma de base triangular', 'Cilindro'],
      correta: 1,
      resolucao: [
        'Conte as partes da planificação: são <b>6 quadrados iguais</b>.',
        'Um sólido com 6 faces quadradas iguais é o <b>cubo</b>, como um dado.',
        'Teste dobrando: o quadrado do meio é o fundo; os vizinhos dele viram as paredes, e o último quadrado vira a tampa.',
        '<span class="ok">Resposta: B) Cubo</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu que a pirâmide tem faces triangulares.',
        2: 'Quem marcou C esqueceu que o prisma triangular tem 2 faces triangulares.',
        3: 'Quem marcou D esqueceu que o cilindro tem bases circulares.'
      }
    },
    {
      id: 'd-9g2-02',
      tipo: 'exemplo',
      nivel: 2,
      descritor: '9G2',
      enunciado: '<p>Observe o prisma de base triangular. As linhas tracejadas são arestas escondidas, que ficam atrás.</p><p>Quantas faces, arestas e vértices ele tem?</p><svg class="fig" viewBox="0 0 300 210" role="img"><polygon points="40,185 170,185 105,81" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="124.4" y1="136.3" x2="254.4" y2="136.3" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="124.4" y1="136.3" x2="189.4" y2="32.3" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="40" y1="185" x2="124.4" y2="136.3" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="40" y1="185" x2="170" y2="185" stroke="currentColor" stroke-width="2.5"/><line x1="170" y1="185" x2="105" y2="81" stroke="currentColor" stroke-width="2.5"/><line x1="40" y1="185" x2="105" y2="81" stroke="currentColor" stroke-width="2.5"/><line x1="254.4" y1="136.3" x2="189.4" y2="32.3" stroke="currentColor" stroke-width="2.5"/><line x1="170" y1="185" x2="254.4" y2="136.3" stroke="currentColor" stroke-width="2.5"/><line x1="105" y1="81" x2="189.4" y2="32.3" stroke="currentColor" stroke-width="2.5"/></svg>',
      alternativas: [
        '5 faces, 9 arestas e 6 vértices',
        '5 faces, 6 arestas e 9 vértices',
        '6 faces, 9 arestas e 5 vértices',
        '3 faces, 6 arestas e 6 vértices'
      ],
      correta: 0,
      resolucao: [
        '<b>Faces</b>: 2 triângulos (as bases) + 3 retângulos (as laterais) = 5 faces.',
        '<b>Arestas</b>: 3 em cada triângulo (3 + 3 = 6) + 3 ligando os dois triângulos = 9 arestas.',
        '<b>Vértices</b>: 3 no triângulo da frente + 3 no de trás = 6 vértices.',
        'Conferindo com a relação de Euler: V − A + F = 6 − 9 + 5 = 2. ✓',
        '<span class="ok">Resposta: A) 5 faces, 9 arestas e 6 vértices</span>'
      ],
      erros: {
        1: 'Quem marcou B trocou arestas com vértices.',
        2: 'Quem marcou C trocou faces com vértices.',
        3: 'Quem marcou D contou só as faces laterais e esqueceu as 3 arestas que ligam os triângulos.'
      }
    },
    {
      id: 'd-9g2-03',
      tipo: 'exemplo',
      nivel: 2,
      descritor: '9G2',
      enunciado: '<p>Esta é a planificação de um dado. No dado montado, cada face fica de frente (oposta) para outra face.</p><svg class="fig" viewBox="0 0 230 170" role="img"><g><rect x="67" y="13" width="48" height="48" class="f4" stroke="currentColor" stroke-width="2"/><rect x="19" y="61" width="48" height="48" class="f4" stroke="currentColor" stroke-width="2"/><rect x="67" y="61" width="48" height="48" class="f4" stroke="currentColor" stroke-width="2"/><rect x="115" y="61" width="48" height="48" class="f4" stroke="currentColor" stroke-width="2"/><rect x="163" y="61" width="48" height="48" class="f4" stroke="currentColor" stroke-width="2"/><rect x="67" y="109" width="48" height="48" class="f4" stroke="currentColor" stroke-width="2"/></g><text x="91" y="37" font-size="22" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">2</text><text x="43" y="85" font-size="22" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">3</text><text x="91" y="85" font-size="22" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">1</text><text x="139" y="85" font-size="22" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">4</text><text x="187" y="85" font-size="22" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">6</text><text x="91" y="133" font-size="22" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">5</text></svg><p>Depois de montado o dado, qual número fica na face oposta ao 1?</p>',
      alternativas: ['2', '4', '6', '5'],
      correta: 2,
      resolucao: [
        'Imagine o quadrado do 1 como o fundo do dado. Os quadrados grudados nele (2, 3, 4 e 5) dobram para cima e viram as paredes.',
        'Sobra o quadrado do 6, preso à parede do 4: ele dobra por cima e vira a tampa, de frente para o fundo.',
        'Regra prática: numa fileira, dois quadrados separados por um quadrado no meio ficam em faces opostas. Na fileira 3 – 1 – 4 – 6, o 1 e o 6 estão separados pelo 4.',
        'Pela mesma regra, o 3 fica oposto ao 4, e o 2 fica oposto ao 5. Num dado de verdade, faces opostas somam 7.',
        '<span class="ok">Resposta: C) 6</span>'
      ],
      erros: {
        0: 'Quem marcou A escolheu uma face vizinha do 1: o 2 fica grudado nele.',
        1: 'Quem marcou B escolheu o 4, que fica ao lado do 1, e não de frente.',
        3: 'Quem marcou D escolheu o 5, que também é vizinho do 1.'
      }
    },
    {
      id: 'd-9g2-04',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G2',
      enunciado: '<p>Qual das planificações abaixo forma um <b>cone</b>?</p><svg class="fig" viewBox="0 0 470 175" role="img"><g><rect x="22.3" y="64" width="75.4" height="50" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="60" cy="52" r="12" class="f4" stroke="currentColor" stroke-width="2"/><circle cx="60" cy="126" r="12" class="f4" stroke="currentColor" stroke-width="2"/></g><g><polygon points="157,72 193,72 193,108 157,108" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="157,72 193,72 175,42" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="193,72 193,108 223,90" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="193,108 157,108 175,138" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="157,108 157,72 127,90" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></g><g><path d="M 290,40 L 251.1,74.5 A 52 52 0 0 0 328.9,74.5 Z" class="f4" stroke="currentColor" stroke-width="2"/><circle cx="290" cy="106" r="14" class="f1" stroke="currentColor" stroke-width="2"/></g><g><rect x="366" y="62" width="26" height="50" class="f1" stroke="currentColor" stroke-width="2"/><rect x="392" y="62" width="26" height="50" class="f1" stroke="currentColor" stroke-width="2"/><rect x="418" y="62" width="26" height="50" class="f1" stroke="currentColor" stroke-width="2"/><polygon points="392,62 418,62 405,39.5" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="392,112 418,112 405,134.5" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></g><text x="60" y="160" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">I</text><text x="175" y="160" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">II</text><text x="290" y="160" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">III</text><text x="405" y="160" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">IV</text></svg>',
      alternativas: ['I', 'II', 'III', 'IV'],
      correta: 2,
      resolucao: [
        'O cone tem uma base circular e uma superfície lateral curva que, aberta, vira um <b>setor circular</b> (uma "fatia de pizza").',
        'I tem 2 círculos e um retângulo: é o cilindro. II tem um quadrado e 4 triângulos: é a pirâmide. IV tem 2 triângulos e 3 retângulos: é o prisma triangular.',
        'A planificação III (setor + círculo) forma o cone.',
        '<span class="ok">Resposta: C) III</span>'
      ],
      erros: {
        0: 'Quem marcou A confundiu com o cilindro, que tem duas bases circulares.',
        1: 'Quem marcou B confundiu com a pirâmide, que também tem "ponta", mas faces planas.',
        3: 'Quem marcou D marcou a planificação do prisma triangular.'
      }
    },
    {
      id: 'd-9g2-05',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G2',
      enunciado: '<p>Observe a pirâmide de base quadrada. As linhas tracejadas são arestas escondidas.</p><p>Quantas arestas ela tem?</p><svg class="fig" viewBox="0 0 280 215" role="img"><polygon points="50,195 190,195 150.3,23.5" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="190,195 250.6,160 150.3,23.5" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="250.6" y1="160" x2="110.6" y2="160" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="50" y1="195" x2="110.6" y2="160" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="110.6" y1="160" x2="150.3" y2="23.5" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="50" y1="195" x2="190" y2="195" stroke="currentColor" stroke-width="2.5"/><line x1="190" y1="195" x2="250.6" y2="160" stroke="currentColor" stroke-width="2.5"/><line x1="190" y1="195" x2="150.3" y2="23.5" stroke="currentColor" stroke-width="2.5"/><line x1="50" y1="195" x2="150.3" y2="23.5" stroke="currentColor" stroke-width="2.5"/><line x1="250.6" y1="160" x2="150.3" y2="23.5" stroke="currentColor" stroke-width="2.5"/></svg>',
      alternativas: ['4', '5', '12', '8'],
      correta: 3,
      resolucao: [
        'Aresta é o segmento onde duas faces se encontram.',
        'Na base quadrada há 4 arestas. Do vértice de cima descem mais 4 arestas laterais.',
        '4 + 4 = 8 arestas.',
        '<span class="ok">Resposta: D) 8</span>'
      ],
      erros: {
        0: 'Quem marcou A contou só as arestas da base.',
        1: 'Quem marcou B contou os vértices (ou as faces), que são 5.',
        2: 'Quem marcou C confundiu com o cubo, que tem 12 arestas.'
      }
    },
    {
      id: 'd-9g2-06',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G2',
      enunciado: '<p>O chapéu de palhaço da festa da escola tem a forma do sólido abaixo.</p><svg class="fig" viewBox="0 0 260 220" role="img"><path d="M 60,190 A 70 18 0 0 1 200,190" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><path d="M 60,190 A 70 18 0 0 0 200,190" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="60" y1="190" x2="130" y2="30" stroke="currentColor" stroke-width="2.5"/><line x1="200" y1="190" x2="130" y2="30" stroke="currentColor" stroke-width="2.5"/></svg><p>Qual é o nome desse sólido?</p>',
      alternativas: ['Cone', 'Cilindro', 'Pirâmide', 'Esfera'],
      correta: 0,
      resolucao: [
        'O sólido tem uma base redonda (um círculo) e uma ponta, o vértice.',
        'A superfície lateral é curva: deitado, ele rola. Esse sólido é o <b>cone</b>.',
        '<span class="ok">Resposta: A) Cone</span>'
      ],
      erros: {
        1: 'Quem marcou B confundiu com o cilindro, que tem duas bases redondas e não tem ponta.',
        2: 'Quem marcou C confundiu com a pirâmide, que tem ponta, mas base de polígono e faces planas.',
        3: 'Quem marcou D confundiu com a esfera, que é toda redonda e não tem ponta.'
      }
    },
    {
      id: 'd-9g2-07',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G2',
      enunciado: '<p>A caixa de sapatos tem a forma de um paralelepípedo. As linhas tracejadas são arestas escondidas.</p><svg class="fig" viewBox="0 0 253 145" role="img"><polygon points="20,47.5 185,47.5 232.6,20 67.6,20" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="67.6" y1="97" x2="232.6" y2="97" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="67.6" y1="97" x2="67.6" y2="20" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="20" y1="124.5" x2="67.6" y2="97" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="20" y1="124.5" x2="185" y2="124.5" stroke="currentColor" stroke-width="2.5"/><line x1="185" y1="124.5" x2="185" y2="47.5" stroke="currentColor" stroke-width="2.5"/><line x1="185" y1="47.5" x2="20" y2="47.5" stroke="currentColor" stroke-width="2.5"/><line x1="20" y1="124.5" x2="20" y2="47.5" stroke="currentColor" stroke-width="2.5"/><line x1="232.6" y1="97" x2="232.6" y2="20" stroke="currentColor" stroke-width="2.5"/><line x1="232.6" y1="20" x2="67.6" y2="20" stroke="currentColor" stroke-width="2.5"/><line x1="185" y1="124.5" x2="232.6" y2="97" stroke="currentColor" stroke-width="2.5"/><line x1="185" y1="47.5" x2="232.6" y2="20" stroke="currentColor" stroke-width="2.5"/><line x1="20" y1="47.5" x2="67.6" y2="20" stroke="currentColor" stroke-width="2.5"/></svg><p>Quantos vértices (cantos) ela tem?</p>',
      alternativas: ['6', '8', '12', '4'],
      correta: 1,
      resolucao: [
        'Vértice é o ponto onde as arestas se encontram: são os "cantos" da caixa.',
        'Há 4 vértices na face de cima e 4 na face de baixo: 4 + 4 = 8.',
        '<span class="ok">Resposta: B) 8</span>'
      ],
      erros: {
        0: 'Quem marcou A contou as faces (6).',
        2: 'Quem marcou C contou as arestas (12).',
        3: 'Quem marcou D contou só os vértices de uma face.'
      }
    },
    {
      id: 'd-9g2-08',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G2',
      enunciado: '<p>Um sólido tem 5 faces, 8 arestas e 5 vértices.</p><p>Que sólido é esse?</p>',
      alternativas: ['Prisma de base triangular', 'Cubo', 'Pirâmide de base triangular', 'Pirâmide de base quadrada'],
      correta: 3,
      resolucao: [
        'Prisma de base triangular: 5 faces, 9 arestas e 6 vértices. Cubo: 6 faces, 12 arestas e 8 vértices.',
        'Pirâmide de base triangular: 4 faces, 6 arestas e 4 vértices.',
        'Pirâmide de base quadrada: 1 base + 4 faces laterais = 5 faces; 4 + 4 = 8 arestas; 4 + 1 = 5 vértices.',
        '<span class="ok">Resposta: D) Pirâmide de base quadrada</span>'
      ],
      erros: {
        0: 'Quem marcou A olhou só as faces: o prisma triangular também tem 5, mas tem 9 arestas e 6 vértices.',
        1: 'Quem marcou B não conferiu: o cubo tem 6 faces.',
        2: 'Quem marcou C acertou que é uma pirâmide, mas a de base triangular tem só 4 faces.'
      }
    },
    {
      id: 'd-9g2-09',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G2',
      enunciado: '<p>Recortando e dobrando esta planificação nas linhas, que sólido montamos?</p><svg class="fig" viewBox="0 0 280 230" role="img"><rect x="50" y="70" width="60" height="90" class="f1" stroke="currentColor" stroke-width="2"/><rect x="110" y="70" width="60" height="90" class="f1" stroke="currentColor" stroke-width="2"/><rect x="170" y="70" width="60" height="90" class="f1" stroke="currentColor" stroke-width="2"/><polygon points="110,70 170,70 140,18" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="110,160 170,160 140,212" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg>',
      alternativas: ['Pirâmide de base triangular', 'Pirâmide de base quadrada', 'Prisma de base triangular', 'Cubo'],
      correta: 2,
      resolucao: [
        'A planificação tem 2 triângulos iguais e 3 retângulos.',
        'Os 2 triângulos são as bases (uma embaixo e outra em cima), e os 3 retângulos formam as faces laterais.',
        'Sólido com duas bases triangulares e faces laterais retangulares: <b>prisma de base triangular</b>.',
        '<span class="ok">Resposta: C) Prisma de base triangular</span>'
      ],
      erros: {
        0: 'Quem marcou A viu triângulos, mas a pirâmide tem uma base só e nenhum retângulo.',
        1: 'Quem marcou B confundiu: a pirâmide de base quadrada tem um quadrado e 4 triângulos.',
        3: 'Quem marcou D esqueceu que o cubo é formado por 6 quadrados.'
      }
    },
    {
      id: 'd-9g2-10',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G2',
      enunciado: '<p><b>Poliedros</b> são sólidos que só têm faces planas (polígonos). <b>Corpos redondos</b> têm alguma parte curva.</p><svg class="fig" viewBox="0 0 480 200" role="img"><g><polygon points="15,150 85,150 85,80 15,80" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="45.3" y1="132.5" x2="115.3" y2="132.5" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="45.3" y1="132.5" x2="45.3" y2="62.5" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="15" y1="150" x2="45.3" y2="132.5" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="15" y1="150" x2="85" y2="150" stroke="currentColor" stroke-width="2.5"/><line x1="85" y1="150" x2="85" y2="80" stroke="currentColor" stroke-width="2.5"/><line x1="85" y1="80" x2="15" y2="80" stroke="currentColor" stroke-width="2.5"/><line x1="15" y1="150" x2="15" y2="80" stroke="currentColor" stroke-width="2.5"/><line x1="115.3" y1="132.5" x2="115.3" y2="62.5" stroke="currentColor" stroke-width="2.5"/><line x1="115.3" y1="62.5" x2="45.3" y2="62.5" stroke="currentColor" stroke-width="2.5"/><line x1="85" y1="150" x2="115.3" y2="132.5" stroke="currentColor" stroke-width="2.5"/><line x1="85" y1="80" x2="115.3" y2="62.5" stroke="currentColor" stroke-width="2.5"/><line x1="15" y1="80" x2="45.3" y2="62.5" stroke="currentColor" stroke-width="2.5"/></g><g><path d="M 142,148 A 38 11 0 0 1 218,148" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><path d="M 142,148 A 38 11 0 0 0 218,148" fill="none" stroke="currentColor" stroke-width="2.5"/><ellipse cx="180" cy="58" rx="38" ry="11" class="f1" stroke="currentColor" stroke-width="2.5"/><line x1="142" y1="58" x2="142" y2="148" stroke="currentColor" stroke-width="2.5"/><line x1="218" y1="58" x2="218" y2="148" stroke="currentColor" stroke-width="2.5"/></g><g><polygon points="245,150 322,150 300.2,46.9" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="355.3" y1="130.8" x2="278.3" y2="130.8" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="245" y1="150" x2="278.3" y2="130.8" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="278.3" y1="130.8" x2="300.2" y2="46.9" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="245" y1="150" x2="322" y2="150" stroke="currentColor" stroke-width="2.5"/><line x1="322" y1="150" x2="355.3" y2="130.8" stroke="currentColor" stroke-width="2.5"/><line x1="322" y1="150" x2="300.2" y2="46.9" stroke="currentColor" stroke-width="2.5"/><line x1="245" y1="150" x2="300.2" y2="46.9" stroke="currentColor" stroke-width="2.5"/><line x1="355.3" y1="130.8" x2="300.2" y2="46.9" stroke="currentColor" stroke-width="2.5"/></g><g><path d="M 380,150 A 40 11 0 0 1 460,150" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><path d="M 380,150 A 40 11 0 0 0 460,150" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="380" y1="150" x2="420" y2="35" stroke="currentColor" stroke-width="2.5"/><line x1="460" y1="150" x2="420" y2="35" stroke="currentColor" stroke-width="2.5"/></g><text x="65" y="185" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">I</text><text x="180" y="185" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">II</text><text x="300" y="185" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">III</text><text x="420" y="185" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">IV</text></svg><p>Quais desses sólidos são poliedros?</p>',
      alternativas: ['I e III', 'II e IV', 'Só o I', 'III e IV'],
      correta: 0,
      resolucao: [
        'I (cubo) e III (pirâmide) têm só faces planas: são poliedros.',
        'II (cilindro) e IV (cone) têm superfície curva e base redonda: são corpos redondos.',
        '<span class="ok">Resposta: A) I e III</span>'
      ],
      erros: {
        1: 'Quem marcou B trocou: II e IV são os corpos redondos.',
        2: 'Quem marcou C esqueceu que a pirâmide também só tem faces planas.',
        3: 'Quem marcou D juntou os sólidos que têm ponta, mas o cone tem uma parte curva.'
      }
    },
    {
      id: 'd-9g2-11',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G2',
      enunciado: '<p>Uma lata de leite em pó tem a forma de um cilindro.</p><p>Quais figuras planas formam a planificação dessa lata?</p>',
      alternativas: [
        'Um círculo e um setor circular',
        'Dois círculos e um retângulo',
        'Dois círculos e um triângulo',
        'Um retângulo e dois quadrados'
      ],
      correta: 1,
      resolucao: [
        'As duas bases da lata (a tampa e o fundo) são <b>círculos</b>.',
        'O rótulo, descolado e aberto, vira um <b>retângulo</b>: o comprimento dele é a volta da lata.',
        '<span class="ok">Resposta: B) Dois círculos e um retângulo</span>'
      ],
      erros: {
        0: 'Quem marcou A descreveu a planificação do cone.',
        2: 'Quem marcou C trocou a parte lateral (um retângulo) por um triângulo.',
        3: 'Quem marcou D descreveu um prisma de base quadrada, que não tem partes redondas.'
      }
    },
    {
      id: 'd-9g2-12',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G2',
      enunciado: '<p>Bia vai montar o esqueleto de um prisma de base pentagonal com canudos (as arestas) e bolinhas de massinha (os vértices).</p><p>De quantos canudos e quantas bolinhas ela precisa?</p><svg class="fig" viewBox="0 0 290 230" role="img"><line x1="81.8" y1="169.9" x2="147.1" y2="148.4" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="147.1" y1="148.4" x2="237.6" y2="148.4" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="147.1" y1="148.4" x2="147.1" y2="22.4" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="132" y1="183.3" x2="81.8" y2="169.9" stroke="currentColor" stroke-width="2.5"/><line x1="237.6" y1="148.4" x2="228.3" y2="169.9" stroke="currentColor" stroke-width="2.5"/><line x1="132" y1="183.3" x2="228.3" y2="169.9" stroke="currentColor" stroke-width="2.5"/><line x1="132" y1="57.3" x2="81.8" y2="43.9" stroke="currentColor" stroke-width="2.5"/><line x1="81.8" y1="43.9" x2="147.1" y2="22.4" stroke="currentColor" stroke-width="2.5"/><line x1="147.1" y1="22.4" x2="237.6" y2="22.4" stroke="currentColor" stroke-width="2.5"/><line x1="237.6" y1="22.4" x2="228.3" y2="43.9" stroke="currentColor" stroke-width="2.5"/><line x1="132" y1="57.3" x2="228.3" y2="43.9" stroke="currentColor" stroke-width="2.5"/><line x1="81.8" y1="169.9" x2="81.8" y2="43.9" stroke="currentColor" stroke-width="2.5"/><line x1="132" y1="183.3" x2="132" y2="57.3" stroke="currentColor" stroke-width="2.5"/><line x1="237.6" y1="148.4" x2="237.6" y2="22.4" stroke="currentColor" stroke-width="2.5"/><line x1="228.3" y1="169.9" x2="228.3" y2="43.9" stroke="currentColor" stroke-width="2.5"/><circle cx="132" cy="183.3" r="6" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="81.8" cy="169.9" r="6" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="147.1" cy="148.4" r="6" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="237.6" cy="148.4" r="6" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="228.3" cy="169.9" r="6" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="132" cy="57.3" r="6" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="81.8" cy="43.9" r="6" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="147.1" cy="22.4" r="6" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="237.6" cy="22.4" r="6" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="228.3" cy="43.9" r="6" class="f2" stroke="currentColor" stroke-width="1.5"/></svg>',
      alternativas: [
        '10 canudos e 15 bolinhas',
        '15 canudos e 10 bolinhas',
        '15 canudos e 7 bolinhas',
        '10 canudos e 5 bolinhas'
      ],
      correta: 1,
      resolucao: [
        'O prisma tem 2 bases pentagonais iguais (5 lados cada).',
        'Bolinhas (vértices): 5 em cada base: 5 + 5 = 10.',
        'Canudos (arestas): 5 + 5 nas bases + 5 ligando uma base à outra = 15.',
        '<span class="ok">Resposta: B) 15 canudos e 10 bolinhas</span>'
      ],
      erros: {
        0: 'Quem marcou A trocou arestas com vértices.',
        2: 'Quem marcou C contou as faces (7) no lugar dos vértices.',
        3: 'Quem marcou D esqueceu as arestas que ligam as bases e contou os vértices de uma base só.'
      }
    },
    {
      id: 'd-9g2-13',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G2',
      enunciado: '<p>Um prisma de base hexagonal tem 8 faces e 12 vértices.</p><p>Pela relação de Euler, V − A + F = 2, quantas arestas ele tem?</p><svg class="fig" viewBox="0 0 290 215" role="img"><polygon points="237.4,45 227.7,28.3 150.7,28.3 83.4,45 93,61.7 170,61.7" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="237.4" y1="164" x2="227.7" y2="147.3" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="227.7" y1="147.3" x2="150.7" y2="147.3" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="150.7" y1="147.3" x2="83.4" y2="164" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="227.7" y1="147.3" x2="227.7" y2="28.3" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="150.7" y1="147.3" x2="150.7" y2="28.3" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="83.4" y1="164" x2="93" y2="180.7" stroke="currentColor" stroke-width="2.5"/><line x1="93" y1="180.7" x2="170" y2="180.7" stroke="currentColor" stroke-width="2.5"/><line x1="237.4" y1="164" x2="170" y2="180.7" stroke="currentColor" stroke-width="2.5"/><line x1="237.4" y1="45" x2="227.7" y2="28.3" stroke="currentColor" stroke-width="2.5"/><line x1="227.7" y1="28.3" x2="150.7" y2="28.3" stroke="currentColor" stroke-width="2.5"/><line x1="150.7" y1="28.3" x2="83.4" y2="45" stroke="currentColor" stroke-width="2.5"/><line x1="83.4" y1="45" x2="93" y2="61.7" stroke="currentColor" stroke-width="2.5"/><line x1="93" y1="61.7" x2="170" y2="61.7" stroke="currentColor" stroke-width="2.5"/><line x1="237.4" y1="45" x2="170" y2="61.7" stroke="currentColor" stroke-width="2.5"/><line x1="237.4" y1="164" x2="237.4" y2="45" stroke="currentColor" stroke-width="2.5"/><line x1="83.4" y1="164" x2="83.4" y2="45" stroke="currentColor" stroke-width="2.5"/><line x1="93" y1="180.7" x2="93" y2="61.7" stroke="currentColor" stroke-width="2.5"/><line x1="170" y1="180.7" x2="170" y2="61.7" stroke="currentColor" stroke-width="2.5"/></svg>',
      alternativas: ['18', '6', '20', '22'],
      correta: 0,
      resolucao: [
        'Substitua os valores: 12 − A + 8 = 2.',
        '20 − A = 2, logo A = 20 − 2 = 18.',
        'Confira contando: 6 arestas em cada base (6 + 6) + 6 laterais = 18.',
        '<span class="ok">Resposta: A) 18</span>'
      ],
      erros: {
        1: 'Quem marcou B trocou os sinais: fez 12 − 8 + 2.',
        2: 'Quem marcou C somou V + F e esqueceu de tirar 2.',
        3: 'Quem marcou D somou 2 em vez de subtrair.'
      }
    },
    {
      id: 'd-9g2-14',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G2',
      enunciado: '<p>Observe a pirâmide de base pentagonal. As linhas tracejadas são arestas escondidas.</p><svg class="fig" viewBox="0 0 192 216" role="img"><polygon points="68.8,195.1 20,182.2 101.1,20" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="20" y1="182.2" x2="83.4" y2="161.3" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="83.4" y1="161.3" x2="171.3" y2="161.3" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="83.4" y1="161.3" x2="101.1" y2="20" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="68.8" y1="195.1" x2="20" y2="182.2" stroke="currentColor" stroke-width="2.5"/><line x1="171.3" y1="161.3" x2="162.3" y2="182.2" stroke="currentColor" stroke-width="2.5"/><line x1="68.8" y1="195.1" x2="162.3" y2="182.2" stroke="currentColor" stroke-width="2.5"/><line x1="20" y1="182.2" x2="101.1" y2="20" stroke="currentColor" stroke-width="2.5"/><line x1="68.8" y1="195.1" x2="101.1" y2="20" stroke="currentColor" stroke-width="2.5"/><line x1="171.3" y1="161.3" x2="101.1" y2="20" stroke="currentColor" stroke-width="2.5"/><line x1="162.3" y1="182.2" x2="101.1" y2="20" stroke="currentColor" stroke-width="2.5"/></svg><p>Quantas faces, arestas e vértices ela tem?</p>',
      alternativas: [
        '5 faces, 10 arestas e 6 vértices',
        '6 faces, 6 arestas e 10 vértices',
        '7 faces, 15 arestas e 10 vértices',
        '6 faces, 10 arestas e 6 vértices'
      ],
      correta: 3,
      resolucao: [
        'Faces: 1 base pentagonal + 5 triângulos laterais = 6 faces.',
        'Arestas: 5 na base + 5 que sobem até o vértice de cima = 10 arestas.',
        'Vértices: 5 na base + 1 em cima = 6 vértices.',
        'A relação de Euler confere: V − A + F = 6 − 10 + 6 = 2.',
        '<span class="ok">Resposta: D) 6 faces, 10 arestas e 6 vértices</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu de contar a base como face.',
        1: 'Quem marcou B trocou arestas com vértices.',
        2: 'Quem marcou C contou como se fosse um prisma de base pentagonal.'
      }
    },
    {
      id: 'd-9g2-15',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G2',
      enunciado: '<p>Um poliedro convexo tem 12 vértices e 30 arestas.</p><p>Pela relação de Euler, V − A + F = 2, quantas faces ele tem?</p>',
      alternativas: ['16', '44', '20', '18'],
      correta: 2,
      resolucao: [
        'Substituindo: 12 − 30 + F = 2.',
        '−18 + F = 2, então F = 2 + 18 = 20.',
        'Esse poliedro pode ser o icosaedro, que tem 20 faces triangulares.',
        '<span class="ok">Resposta: C) 20</span>'
      ],
      erros: {
        0: 'Quem marcou A errou um sinal e fez 30 − 12 − 2.',
        1: 'Quem marcou B somou tudo: 12 + 30 + 2.',
        3: 'Quem marcou D esqueceu de somar o 2: fez só 30 − 12.'
      }
    },
    {
      id: 'd-9g2-16',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G2',
      enunciado: '<p>Qual destas planificações monta um cubo?</p><svg class="fig" viewBox="0 0 480 120" role="img"><g><rect x="8" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="8" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="30" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="52" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="52" y="84" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="74" y="84" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/></g><text x="52" y="20" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">I</text><g><rect x="126" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="148" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="170" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="192" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="214" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="148" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/></g><text x="170" y="20" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">II</text><g><rect x="244" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="266" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="288" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="244" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="266" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="288" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/></g><text x="288" y="20" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">III</text><g><rect x="362" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="362" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="384" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="406" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="428" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="428" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/></g><text x="406" y="20" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">IV</text></svg>',
      alternativas: ['I', 'II', 'III', 'IV'],
      correta: 0,
      resolucao: [
        'Para montar o cubo, os 6 quadrados precisam ir para 6 faces diferentes, sem sobrar nem sobrepor.',
        'II tem 5 quadrados numa fileira: dobrando, o 1º e o 5º caem na mesma face. III é um retângulo de 2 por 3 quadrados: ao dobrar, as faces se sobrepõem. Em IV, os dois quadrados de cima viram, os dois, a tampa.',
        'Em I, dobrando, cada quadrado ocupa uma face diferente.',
        '<span class="ok">Resposta: A) I</span>'
      ],
      erros: {
        1: 'Quem marcou B não percebeu que, numa fileira de 5 quadrados, o primeiro e o último caem na mesma face.',
        2: 'Quem marcou C não percebeu que o retângulo de 2 por 3 deixa faces sobrepostas.',
        3: 'Quem marcou D não percebeu que os dois quadrados das pontas viram, os dois, a tampa.'
      }
    },
    {
      id: 'd-9g2-17',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G2',
      enunciado: '<p>Um tambor com forma de cilindro está em pé no chão. Que figuras planas vemos olhando o tambor bem de frente e, depois, bem de cima?</p>',
      alternativas: [
        'De frente, um círculo; de cima, um retângulo',
        'De frente, um retângulo; de cima, um círculo',
        'De frente e de cima, círculos',
        'De frente, um triângulo; de cima, um círculo'
      ],
      correta: 1,
      resolucao: [
        'De frente, vemos a altura e a largura do tambor, com as laterais retas: um <b>retângulo</b>.',
        'De cima, vemos só a tampa redonda: um <b>círculo</b>.',
        'Vista de frente em forma de triângulo seria a de um cone em pé.',
        '<span class="ok">Resposta: B) De frente, um retângulo; de cima, um círculo</span>'
      ],
      erros: {
        0: 'Quem marcou A trocou as duas vistas.',
        2: 'Quem marcou C pensou numa esfera, que de qualquer lado parece um círculo.',
        3: 'Quem marcou D descreveu as vistas de um cone em pé.'
      }
    },
    {
      id: 'd-9g2-18',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G2',
      enunciado: '<p>Esta é a planificação de um sólido.</p><svg class="fig" viewBox="0 0 280 236" role="img"><rect x="30" y="83" width="44" height="70" class="f1" stroke="currentColor" stroke-width="2"/><rect x="74" y="83" width="44" height="70" class="f1" stroke="currentColor" stroke-width="2"/><rect x="118" y="83" width="44" height="70" class="f1" stroke="currentColor" stroke-width="2"/><rect x="162" y="83" width="44" height="70" class="f1" stroke="currentColor" stroke-width="2"/><rect x="206" y="83" width="44" height="70" class="f1" stroke="currentColor" stroke-width="2"/><polygon points="118,83 131.6,41.2 96,15.3 60.4,41.2 74,83" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="118,153 74,153 60.4,194.8 96,220.7 131.6,194.8" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg><p>Quantas faces tem o sólido montado?</p>',
      alternativas: ['5', '10', '2', '7'],
      correta: 3,
      resolucao: [
        'Cada polígono da planificação vira uma face do sólido.',
        'São 5 retângulos (as faces laterais) e 2 pentágonos (as bases).',
        '5 + 2 = 7 faces. O sólido é um prisma de base pentagonal.',
        '<span class="ok">Resposta: D) 7</span>'
      ],
      erros: {
        0: 'Quem marcou A contou só os retângulos.',
        1: 'Quem marcou B contou os vértices do prisma (10), e não as faces.',
        2: 'Quem marcou C contou só as bases.'
      }
    },
    {
      id: 'd-9g2-19',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G2',
      enunciado: '<p>Um prisma tem 18 arestas.</p><p>Qual é o polígono da base desse prisma?</p>',
      alternativas: ['Eneágono', 'Octógono', 'Hexágono', 'Quadrado'],
      correta: 2,
      resolucao: [
        'Num prisma cuja base tem n lados, há n arestas na base de baixo, n na de cima e n laterais: 3n arestas ao todo.',
        '3n = 18, então n = 6.',
        'A base tem 6 lados: é um <b>hexágono</b>.',
        '<span class="ok">Resposta: C) Hexágono</span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu 18 por 2, contando só as arestas das duas bases.',
        1: 'Quem marcou B tirou 2 e dividiu por 2, misturando com a relação de Euler.',
        3: 'Quem marcou D pensou no cubo, que tem 12 arestas.'
      }
    },
    {
      id: 'd-9g2-20',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G2',
      enunciado: '<p>Três destas planificações montam um cubo. Qual delas <b>não</b> monta um cubo?</p><svg class="fig" viewBox="0 0 470 120" role="img"><g><rect x="34" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="12" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="34" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="56" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="78" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="34" y="84" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/></g><text x="56" y="20" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">I</text><g><rect x="126" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="126" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="148" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="170" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="192" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="192" y="84" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/></g><text x="170" y="20" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">II</text><g><rect x="240" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="262" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="262" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="284" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="284" y="84" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="306" y="84" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/></g><text x="284" y="20" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">III</text><g><rect x="354" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="376" y="40" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="354" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="376" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="398" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/><rect x="420" y="62" width="22" height="22" class="f1" stroke="currentColor" stroke-width="2"/></g><text x="398" y="20" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">IV</text></svg>',
      alternativas: ['I', 'II', 'III', 'IV'],
      correta: 3,
      resolucao: [
        'Numa planificação do cubo, cada quadrado precisa ir para uma face diferente: fundo, tampa e 4 paredes.',
        'Em IV, a fileira de 4 quadrados forma as 4 paredes. Os dois quadrados de cima estão presos às duas primeiras paredes e, ao dobrar, vão <b>os dois para a tampa</b>: ficam sobrepostos e falta o fundo.',
        'Em I, II e III, dobrando, cada quadrado ocupa uma face diferente.',
        '<span class="ok">Resposta: D) IV</span>'
      ],
      erros: {
        0: 'Quem marcou A não percebeu que I é a "cruz" com uma fileira de 4 paredes, tampa e fundo.',
        1: 'Quem marcou B não percebeu que, em II, um quadrado vira a tampa e o outro, o fundo.',
        2: 'Quem marcou C estranhou a forma de "escada", mas ela também monta um cubo.'
      }
    },
    {
      id: 'd-9g2-21',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G2',
      enunciado: '<p>Uma pirâmide tem 6 faces ao todo, contando a base.</p><p>Qual é o polígono da base?</p>',
      alternativas: ['Hexágono', 'Quadrado', 'Pentágono', 'Triângulo'],
      correta: 2,
      resolucao: [
        'Numa pirâmide, a base tem <i>n</i> lados e, de cada lado da base, sobe uma face triangular: são <i>n</i> faces laterais + 1 base.',
        '<i>n</i> + 1 = 6, logo <i>n</i> = 5.',
        'A base tem 5 lados: é um <b>pentágono</b>.',
        '<span class="ok">Resposta: C) Pentágono</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu de descontar a base: 6 faces não são 6 laterais.',
        1: 'Quem marcou B pensou na pirâmide de base quadrada, que tem 5 faces.',
        3: 'Quem marcou D pensou na pirâmide de base triangular, que tem 4 faces.'
      }
    },
    {
      id: 'd-9g2-22',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G2',
      enunciado: '<p>A relação de Euler, V − A + F = 2, vale para todo poliedro convexo.</p><p>Qual destes trios <b>não</b> pode ser de um poliedro convexo?</p>',
      alternativas: ['V = 6, A = 10, F = 5', 'V = 8, A = 12, F = 6', 'V = 4, A = 6, F = 4', 'V = 6, A = 12, F = 8'],
      correta: 0,
      resolucao: [
        'Calcule V − A + F em cada trio.',
        'B: 8 − 12 + 6 = 2 (cubo). C: 4 − 6 + 4 = 2 (pirâmide de base triangular). D: 6 − 12 + 8 = 2 (octaedro).',
        'A: 6 − 10 + 5 = 1, diferente de 2. Esse poliedro convexo não existe.',
        '<span class="ok">Resposta: A) V = 6, A = 10, F = 5</span>'
      ],
      erros: {
        1: 'Quem marcou B errou a conta: 8 − 12 + 6 = 2 (é o cubo).',
        2: 'Quem marcou C errou a conta: 4 − 6 + 4 = 2.',
        3: 'Quem marcou D errou a conta: 6 − 12 + 8 = 2.'
      }
    },
    {
      id: 'd-9g2-23',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G2',
      enunciado: '<p>Falta um quadrado nesta planificação do cubo. As posições tracejadas 1, 2, 3 e 4 são as opções.</p><svg class="fig" viewBox="0 0 240 160" role="img"><g><rect x="20" y="20" width="40" height="40" class="f1" stroke="currentColor" stroke-width="2"/><rect x="60" y="20" width="40" height="40" class="f1" stroke="currentColor" stroke-width="2"/><rect x="60" y="60" width="40" height="40" class="f1" stroke="currentColor" stroke-width="2"/><rect x="100" y="60" width="40" height="40" class="f1" stroke="currentColor" stroke-width="2"/><rect x="140" y="60" width="40" height="40" class="f1" stroke="currentColor" stroke-width="2"/></g><rect x="20" y="60" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><text x="40" y="80" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">1</text><rect x="140" y="100" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><text x="160" y="120" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">2</text><rect x="100" y="20" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><text x="120" y="40" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">3</text><rect x="180" y="60" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><text x="200" y="80" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">4</text></svg><p>Em qual posição o sexto quadrado completa a planificação?</p>',
      alternativas: ['Posição 1', 'Posição 2', 'Posição 3', 'Posição 4'],
      correta: 1,
      resolucao: [
        'O cubo tem 6 faces; cada quadrado precisa cair numa face diferente.',
        'As posições 1 e 3 formariam um bloco de 2 por 2 quadrados: ao dobrar, dois quadrados ficam um sobre o outro.',
        'Na posição 4, a fileira de baixo teria 4 paredes, e o quadrado 4 cairia na mesma face que o quadrado do canto de cima, à esquerda.',
        'Na posição 2, cada quadrado ocupa uma face diferente: é a única que completa o cubo.',
        '<span class="ok">Resposta: B) Posição 2</span>'
      ],
      erros: {
        0: 'Quem marcou A não percebeu que a posição 1 forma um bloco de 2 por 2 quadrados.',
        2: 'Quem marcou C não percebeu que a posição 3 também forma um bloco de 2 por 2.',
        3: 'Quem marcou D não percebeu que o quadrado 4 e o do canto de cima cairiam na mesma face.'
      }
    },
    {
      id: 'd-9g2-24',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G2',
      enunciado: '<p>Um prisma e uma pirâmide têm bases iguais. O prisma tem 15 arestas.</p><p>Quantas arestas tem a pirâmide?</p>',
      alternativas: ['15', '6', '5', '10'],
      correta: 3,
      resolucao: [
        'No prisma cuja base tem n lados há 3n arestas: 3n = 15, então n = 5 (base pentagonal).',
        'Na pirâmide cuja base tem n lados: n arestas na base + n laterais = 2n.',
        '2 · 5 = 10 arestas.',
        '<span class="ok">Resposta: D) 10</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que, com a mesma base, o número de arestas é o mesmo.',
        1: 'Quem marcou B contou os vértices da pirâmide (5 + 1 = 6).',
        2: 'Quem marcou C deu o número de lados da base.'
      }
    },
    {
      id: 'd-9g2-25',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G2',
      enunciado: '<p>Um poliedro convexo tem 14 faces: 6 quadrados e 8 triângulos. Cada aresta é lado de exatamente duas faces.</p><p>Quantos vértices ele tem?</p>',
      alternativas: ['24', '48', '12', '14'],
      correta: 2,
      resolucao: [
        'Somando os lados de todas as faces: 6 · 4 + 8 · 3 = 24 + 24 = 48.',
        'Cada aresta foi contada duas vezes (ela é lado de duas faces): A = 48 ÷ 2 = 24.',
        'Pela relação de Euler: V − 24 + 14 = 2, então V = 2 + 24 − 14 = 12.',
        '<span class="ok">Resposta: C) 12</span>'
      ],
      erros: {
        0: 'Quem marcou A deu o número de arestas, e não de vértices.',
        1: 'Quem marcou B contou cada aresta duas vezes e parou aí.',
        3: 'Quem marcou D deu o número de faces.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9g3',
  titulo: 'Ângulos: giros, retos e não retos',
  anos: [6, 7],
  eixo: 'Geometria',
  descritores: ['9G3'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Polígonos' },
  objetivo: 'Reconhecer ângulos como mudança de direção ou giro (frações de volta, rosa dos ventos, ponteiros do relógio), identificando ângulos retos e não retos em figuras.',
  questoes: [
    {
      id: 'd-9g3-01',
      tipo: 'exemplo',
      nivel: 1,
      descritor: '9G3',
      enunciado: '<p>Uma volta completa tem <b>360°</b>.</p><svg class="fig" viewBox="0 0 400 190" role="img"><circle cx="100" cy="85" r="62" fill="none" stroke="currentColor" stroke-width="2"/><path d="M 100,85 L 100,23 A 62 62 0 0 0 100,147 Z" class="f1" stroke="currentColor" stroke-width="2"/><circle cx="300" cy="85" r="62" fill="none" stroke="currentColor" stroke-width="2"/><path d="M 300,85 L 362,85 A 62 62 0 0 0 300,23 Z" class="f2" stroke="currentColor" stroke-width="2"/><text x="100" y="172" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">meia volta</text><text x="300" y="172" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">um quarto de volta</text></svg><p>Quanto medem meia volta e um quarto de volta?</p>',
      alternativas: ['90° e 45°', '180° e 90°', '180° e 45°', '360° e 180°'],
      correta: 1,
      resolucao: [
        'Meia volta é metade da volta: 360° ÷ 2 = 180°. É o giro de quem passa a olhar para trás.',
        'Um quarto de volta: 360° ÷ 4 = 90°. É o <b>ângulo reto</b>, o mesmo do canto de uma folha de caderno.',
        'Outras frações: três quartos de volta = 3 · 90° = 270°; a volta inteira = 360°.',
        '<span class="ok">Resposta: B) 180° e 90°</span>'
      ],
      erros: {
        0: 'Quem marcou A pensou que a volta completa tem 180°.',
        2: 'Quem marcou C acertou a meia volta, mas dividiu 180° por 4.',
        3: 'Quem marcou D achou que meia volta é a volta inteira.'
      }
    },
    {
      id: 'd-9g3-02',
      tipo: 'exemplo',
      nivel: 1,
      descritor: '9G3',
      enunciado: '<p>O relógio da escola marca 4 h em ponto.</p><svg class="fig" viewBox="0 0 240 230" role="img"><circle cx="120" cy="115" r="95" class="f4" stroke="currentColor" stroke-width="2.5"/><line x1="120" y1="29" x2="120" y2="20" stroke="currentColor" stroke-width="2"/><line x1="163" y1="40.5" x2="167.5" y2="32.7" stroke="currentColor" stroke-width="2"/><line x1="194.5" y1="72" x2="202.3" y2="67.5" stroke="currentColor" stroke-width="2"/><line x1="206" y1="115" x2="215" y2="115" stroke="currentColor" stroke-width="2"/><line x1="194.5" y1="158" x2="202.3" y2="162.5" stroke="currentColor" stroke-width="2"/><line x1="163" y1="189.5" x2="167.5" y2="197.3" stroke="currentColor" stroke-width="2"/><line x1="120" y1="201" x2="120" y2="210" stroke="currentColor" stroke-width="2"/><line x1="77" y1="189.5" x2="72.5" y2="197.3" stroke="currentColor" stroke-width="2"/><line x1="45.5" y1="158" x2="37.7" y2="162.5" stroke="currentColor" stroke-width="2"/><line x1="34" y1="115" x2="25" y2="115" stroke="currentColor" stroke-width="2"/><line x1="45.5" y1="72" x2="37.7" y2="67.5" stroke="currentColor" stroke-width="2"/><line x1="77" y1="40.5" x2="72.5" y2="32.7" stroke="currentColor" stroke-width="2"/><text x="120" y="43" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">12</text><text x="156" y="52.6" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">1</text><text x="182.4" y="79" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">2</text><text x="192" y="115" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">3</text><text x="182.4" y="151" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">4</text><text x="156" y="177.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">5</text><text x="120" y="187" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">6</text><text x="84" y="177.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">7</text><text x="57.6" y="151" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">8</text><text x="48" y="115" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">9</text><text x="57.6" y="79" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">10</text><text x="84" y="52.6" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">11</text><line x1="120" y1="115" x2="154.6" y2="135" stroke="currentColor" stroke-width="5"/><line x1="120" y1="115" x2="120" y2="56.1" stroke="currentColor" stroke-width="3"/><circle cx="120" cy="115" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/></svg><p>Qual é o menor ângulo formado pelos dois ponteiros?</p>',
      alternativas: ['4°', '90°', '120°', '240°'],
      correta: 2,
      resolucao: [
        'O relógio tem 12 números. De um número ao seguinte, o giro é 360° ÷ 12 = <b>30°</b>.',
        'Às 4 h, o ponteiro dos minutos (o maior) está no 12, e o das horas (o menor) está no 4.',
        'Do 12 ao 4 são 4 espaços: 4 · 30° = 120°.',
        'O outro lado, do 4 ao 12 passando pelo 6, mede 360° − 120° = 240°. O menor ângulo é 120°.',
        '<span class="ok">Resposta: C) 120°</span>'
      ],
      erros: {
        0: 'Quem marcou A contou os espaços e esqueceu de multiplicar por 30°.',
        1: 'Quem marcou B achou que o ângulo é reto, mas isso acontece às 3 h.',
        3: 'Quem marcou D mediu o ângulo maior.'
      }
    },
    {
      id: 'd-9g3-03',
      tipo: 'exemplo',
      nivel: 1,
      descritor: '9G3',
      enunciado: '<p>Um ângulo pode ser <b>agudo</b> (menor que 90°), <b>reto</b> (90°), <b>obtuso</b> (entre 90° e 180°) ou <b>raso</b> (180°).</p><svg class="fig" viewBox="0 0 480 165" role="img"><g><line x1="30" y1="120" x2="115" y2="120" stroke="currentColor" stroke-width="3"/><line x1="30" y1="120" x2="30" y2="35" stroke="currentColor" stroke-width="3"/><polyline points="44,120 44,106 30,106" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="30" cy="120" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/></g><g><line x1="145" y1="120" x2="235" y2="120" stroke="currentColor" stroke-width="3"/><line x1="145" y1="120" x2="213.9" y2="62.1" stroke="currentColor" stroke-width="3"/><path d="M 171,120 A 26 26 0 0 0 164.9,103.3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="145" cy="120" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/></g><g><line x1="300" y1="120" x2="352" y2="120" stroke="currentColor" stroke-width="3"/><line x1="300" y1="120" x2="248" y2="120" stroke="currentColor" stroke-width="3"/><path d="M 322,120 A 22 22 0 0 0 278,120" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="300" cy="120" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/></g><g><line x1="405" y1="120" x2="470" y2="120" stroke="currentColor" stroke-width="3"/><line x1="405" y1="120" x2="364.8" y2="62.7" stroke="currentColor" stroke-width="3"/><path d="M 431,120 A 26 26 0 0 0 390.1,98.7" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="405" cy="120" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/></g><text x="65" y="150" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">I</text><text x="185" y="150" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">II</text><text x="300" y="150" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">III</text><text x="405" y="150" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">IV</text></svg><p>Qual dos ângulos acima é obtuso?</p>',
      alternativas: ['I', 'II', 'III', 'IV'],
      correta: 3,
      resolucao: [
        'I tem a marca de canto (o quadradinho): é um ângulo <b>reto</b>, de 90°.',
        'II é mais fechado que o reto: é <b>agudo</b>.',
        'III forma uma linha reta, meia volta: é <b>raso</b> (180°).',
        'IV é mais aberto que o reto, mas não chega a formar uma linha reta: é <b>obtuso</b>.',
        '<span class="ok">Resposta: D) IV</span>'
      ],
      erros: {
        0: 'Quem marcou A escolheu o ângulo reto.',
        1: 'Quem marcou B escolheu o ângulo agudo, o mais fechado.',
        2: 'Quem marcou C escolheu o ângulo raso, que já é meia volta (180°).'
      }
    },
    {
      id: 'd-9g3-04',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G3',
      enunciado: '<p>No relógio da sala, o ponteiro dos minutos estava no 12 e girou até o 3.</p><p>Qual é a medida desse giro?</p><svg class="fig" viewBox="0 0 240 230" role="img"><circle cx="120" cy="115" r="95" class="f4" stroke="currentColor" stroke-width="2.5"/><line x1="120" y1="29" x2="120" y2="20" stroke="currentColor" stroke-width="2"/><line x1="163" y1="40.5" x2="167.5" y2="32.7" stroke="currentColor" stroke-width="2"/><line x1="194.5" y1="72" x2="202.3" y2="67.5" stroke="currentColor" stroke-width="2"/><line x1="206" y1="115" x2="215" y2="115" stroke="currentColor" stroke-width="2"/><line x1="194.5" y1="158" x2="202.3" y2="162.5" stroke="currentColor" stroke-width="2"/><line x1="163" y1="189.5" x2="167.5" y2="197.3" stroke="currentColor" stroke-width="2"/><line x1="120" y1="201" x2="120" y2="210" stroke="currentColor" stroke-width="2"/><line x1="77" y1="189.5" x2="72.5" y2="197.3" stroke="currentColor" stroke-width="2"/><line x1="45.5" y1="158" x2="37.7" y2="162.5" stroke="currentColor" stroke-width="2"/><line x1="34" y1="115" x2="25" y2="115" stroke="currentColor" stroke-width="2"/><line x1="45.5" y1="72" x2="37.7" y2="67.5" stroke="currentColor" stroke-width="2"/><line x1="77" y1="40.5" x2="72.5" y2="32.7" stroke="currentColor" stroke-width="2"/><text x="120" y="44" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">12</text><text x="191" y="115" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">3</text><text x="120" y="186" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">6</text><text x="49" y="115" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">9</text><line x1="120" y1="115" x2="120" y2="53" stroke="currentColor" stroke-width="3" stroke-dasharray="6 5"/><line x1="120" y1="115" x2="182" y2="115" stroke="currentColor" stroke-width="4"/><path d="M 120,77 A 38 38 0 0 1 158,115" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="158,115 152,106 164,106" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="120" cy="115" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/></svg>',
      alternativas: ['90°', '30°', '180°', '360°'],
      correta: 0,
      resolucao: [
        'Uma volta completa tem <b>360°</b>, e o relógio tem 12 espaços entre os números.',
        'Do 12 ao 3 são 3 dos 12 espaços: <span class="frac"><span>3</span><span>12</span></span> = <span class="frac"><span>1</span><span>4</span></span> de volta.',
        '360° ÷ 4 = 90°. Esse giro forma um <b>ângulo reto</b>.',
        '<span class="ok">Resposta: A) 90°</span>'
      ],
      erros: {
        1: 'Quem marcou B contou só o giro de um número para o seguinte (30°).',
        2: 'Quem marcou C pensou em meia volta, que seria do 12 ao 6.',
        3: 'Quem marcou D pensou em uma volta completa.'
      }
    },
    {
      id: 'd-9g3-05',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G3',
      enunciado: '<p>Numa manobra, Júlia girou o skate <b>três quartos de volta</b>.</p><p>De quantos graus foi o giro?</p>',
      alternativas: ['90°', '120°', '270°', '180°'],
      correta: 2,
      resolucao: [
        'Um quarto de volta: 360° ÷ 4 = 90°.',
        'Três quartos de volta: 3 · 90° = 270°.',
        '<span class="ok">Resposta: C) 270°</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou só um quarto de volta.',
        1: 'Quem marcou B dividiu 360° por 3.',
        3: 'Quem marcou D calculou meia volta.'
      }
    },
    {
      id: 'd-9g3-06',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G3',
      enunciado: '<p>A figura mostra o ângulo formado pelas lâminas de uma tesoura aberta.</p><svg class="fig" viewBox="0 0 280 175" role="img"><line x1="40" y1="150" x2="240" y2="150" stroke="currentColor" stroke-width="3"/><line x1="40" y1="150" x2="203.8" y2="35.3" stroke="currentColor" stroke-width="3"/><path d="M 90,150 A 50 50 0 0 0 81,121.3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="40" cy="150" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/></svg><p>Como se classifica esse ângulo?</p>',
      alternativas: ['Agudo', 'Reto', 'Obtuso', 'Raso'],
      correta: 0,
      resolucao: [
        'Compare com o ângulo reto (90°), que é o canto de uma folha.',
        'O ângulo da figura é mais fechado que o canto da folha: mede menos de 90°. É um ângulo <b>agudo</b>.',
        '<span class="ok">Resposta: A) Agudo</span>'
      ],
      erros: {
        1: 'Quem marcou B não comparou com o canto da folha: o ângulo é bem mais fechado que 90°.',
        2: 'Quem marcou C confundiu: obtuso é o ângulo mais aberto que o reto.',
        3: 'Quem marcou D confundiu: raso é a meia volta (180°), uma linha reta.'
      }
    },
    {
      id: 'd-9g3-07',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G3',
      enunciado: '<p>A frente da casinha do desenho é um pentágono. As paredes são verticais, o chão é horizontal e, no alto do telhado, o ângulo marcado é reto.</p><svg class="fig" viewBox="0 0 280 225" role="img"><polygon points="60,200 220,200 220,110 140,30 60,110" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="149.2,39.2 140,48.4 130.8,39.2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><p>Quantos ângulos internos retos tem esse pentágono?</p>',
      alternativas: ['2', '3', '4', '5'],
      correta: 1,
      resolucao: [
        'Os dois cantos de baixo, entre as paredes e o chão, são retos: 2 ângulos.',
        'O ângulo do alto do telhado está marcado como reto: mais 1.',
        'Nos cantos onde a parede encontra o telhado, o ângulo é mais aberto que o reto (obtuso): esses não contam.',
        '2 + 1 = 3 ângulos retos.',
        '<span class="ok">Resposta: B) 3</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu o ângulo reto do alto do telhado.',
        2: 'Quem marcou C contou também algum canto entre a parede e o telhado, que é obtuso.',
        3: 'Quem marcou D achou que todos os ângulos são retos.'
      }
    },
    {
      id: 'd-9g3-08',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G3',
      enunciado: '<p>Caio está de frente para o <b>Leste</b>. Ele dá meia-volta, ou seja, gira 180°.</p><svg class="fig" viewBox="0 0 260 240" role="img"><polygon points="130,42 139,104 121,104" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="130" y="24" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">N</text><polygon points="208,120 146,129 146,111" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="226" y="120" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">L</text><polygon points="130,198 121,136 139,136" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="130" y="216" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">S</text><polygon points="52,120 114,111 114,129" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="34" y="120" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">O</text><circle cx="130" cy="120" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/></svg><p>Para onde Caio fica de frente?</p>',
      alternativas: ['Norte', 'Leste', 'Sul', 'Oeste'],
      correta: 3,
      resolucao: [
        'Meia-volta é um giro de 180°: a pessoa passa a olhar para o lado contrário.',
        'O contrário do Leste é o <b>Oeste</b>. (Cada 90° avança um ponto: Leste → Sul → Oeste, no sentido horário.)',
        '<span class="ok">Resposta: D) Oeste</span>'
      ],
      erros: {
        0: 'Quem marcou A girou só 90°, no sentido anti-horário.',
        1: 'Quem marcou B achou que Caio deu uma volta completa.',
        2: 'Quem marcou C girou só 90°, no sentido horário.'
      }
    },
    {
      id: 'd-9g3-09',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G3',
      enunciado: '<p>O ventilador de teto da sala tem 3 pás iguais, igualmente espaçadas.</p><svg class="fig" viewBox="0 0 260 230" role="img"><polygon points="137,102 145,25 115,25 123,102" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="110.9,122.9 40.2,154.5 55.2,180.5 117.9,135.1" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="142.1,135.1 204.8,180.5 219.8,154.5 149.1,122.9" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M 130,80 A 40 40 0 0 0 95.4,140" fill="none" stroke="currentColor" stroke-width="2"/><text x="86" y="90" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">?</text><circle cx="130" cy="120" r="16" class="f2" stroke="currentColor" stroke-width="2"/></svg><p>Qual é o ângulo entre duas pás vizinhas?</p>',
      alternativas: ['90°', '120°', '60°', '180°'],
      correta: 1,
      resolucao: [
        'As 3 pás dividem a volta completa (360°) em 3 partes iguais.',
        '360° ÷ 3 = 120°.',
        '<span class="ok">Resposta: B) 120°</span>'
      ],
      erros: {
        0: 'Quem marcou A pensou em 4 pás, separadas por ângulos retos.',
        2: 'Quem marcou C dividiu 180° por 3.',
        3: 'Quem marcou D dividiu 360° por 2.'
      }
    },
    {
      id: 'd-9g3-10',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G3',
      enunciado: '<p>Na quadrilha junina, o par deu <b>uma volta e meia</b> no mesmo lugar.</p><p>Quantos graus o par girou?</p>',
      alternativas: ['540°', '450°', '180°', '720°'],
      correta: 0,
      resolucao: [
        'Uma volta: 360°. Meia volta: 180°.',
        'Uma volta e meia: 360° + 180° = 540°.',
        '<span class="ok">Resposta: A) 540°</span>'
      ],
      erros: {
        1: 'Quem marcou B somou um quarto de volta (90°) em vez de meia volta.',
        2: 'Quem marcou C contou só a meia volta.',
        3: 'Quem marcou D contou duas voltas.'
      }
    },
    {
      id: 'd-9g3-11',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G3',
      enunciado: '<p>O ônibus escolar fez o retorno e passou a andar no sentido contrário da estrada.</p><p>De quantos graus foi esse giro?</p>',
      alternativas: ['90°', '360°', '180°', '270°'],
      correta: 2,
      resolucao: [
        'Andar no sentido contrário é virar para trás: meia volta.',
        'Meia volta = 360° ÷ 2 = 180°, um ângulo raso.',
        '<span class="ok">Resposta: C) 180°</span>'
      ],
      erros: {
        0: 'Quem marcou A pensou numa curva de esquina, de um quarto de volta.',
        1: 'Quem marcou B pensou numa volta completa, que deixaria o ônibus no mesmo sentido.',
        3: 'Quem marcou D pensou em três quartos de volta.'
      }
    },
    {
      id: 'd-9g3-12',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G3',
      enunciado: '<p>O ponteiro dos minutos dá uma volta completa em 60 minutos.</p><p>Quantos graus ele gira em <b>20 minutos</b>?</p>',
      alternativas: ['20°', '60°', '90°', '120°'],
      correta: 3,
      resolucao: [
        'Em 1 minuto, o ponteiro gira 360° ÷ 60 = 6°.',
        'Em 20 minutos: 20 · 6° = 120°. (20 minutos é <span class="frac"><span>1</span><span>3</span></span> da hora, e <span class="frac"><span>1</span><span>3</span></span> de 360° é 120°.)',
        '<span class="ok">Resposta: D) 120°</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que cada minuto vale 1°.',
        1: 'Quem marcou B dividiu 360° por 6 e esqueceu os 20 minutos.',
        2: 'Quem marcou C pensou em 15 minutos, um quarto de volta.'
      }
    },
    {
      id: 'd-9g3-13',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G3',
      enunciado: '<p>A roda-gigante do parque tem 10 cadeiras igualmente espaçadas, numeradas de 1 a 10.</p><svg class="fig" viewBox="0 0 260 260" role="img"><circle cx="130" cy="130" r="82" fill="none" stroke="currentColor" stroke-width="2"/><line x1="130" y1="130" x2="130" y2="48" stroke="currentColor" stroke-width="3"/><circle cx="130" cy="48" r="8" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="130" y="27" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">1</text><line x1="130" y1="130" x2="178.2" y2="63.7" stroke="currentColor" stroke-width="1.5"/><circle cx="178.2" cy="63.7" r="8" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="190.5" y="46.7" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">2</text><line x1="130" y1="130" x2="208" y2="104.7" stroke="currentColor" stroke-width="1.5"/><circle cx="208" cy="104.7" r="8" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="228" y="98.2" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">3</text><line x1="130" y1="130" x2="208" y2="155.3" stroke="currentColor" stroke-width="3"/><circle cx="208" cy="155.3" r="8" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="228" y="161.8" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">4</text><line x1="130" y1="130" x2="178.2" y2="196.3" stroke="currentColor" stroke-width="1.5"/><circle cx="178.2" cy="196.3" r="8" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="190.5" y="213.3" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">5</text><line x1="130" y1="130" x2="130" y2="212" stroke="currentColor" stroke-width="1.5"/><circle cx="130" cy="212" r="8" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="130" y="233" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">6</text><line x1="130" y1="130" x2="81.8" y2="196.3" stroke="currentColor" stroke-width="1.5"/><circle cx="81.8" cy="196.3" r="8" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="69.5" y="213.3" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">7</text><line x1="130" y1="130" x2="52" y2="155.3" stroke="currentColor" stroke-width="1.5"/><circle cx="52" cy="155.3" r="8" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="32" y="161.8" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">8</text><line x1="130" y1="130" x2="52" y2="104.7" stroke="currentColor" stroke-width="1.5"/><circle cx="52" cy="104.7" r="8" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="32" y="98.2" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">9</text><line x1="130" y1="130" x2="81.8" y2="63.7" stroke="currentColor" stroke-width="1.5"/><circle cx="81.8" cy="63.7" r="8" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="69.5" y="46.7" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">10</text><path d="M 158.5,139.3 A 30 30 0 0 0 130,100" fill="none" stroke="currentColor" stroke-width="2"/><text x="174" y="104" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">?</text><circle cx="130" cy="130" r="5" class="f4" stroke="currentColor" stroke-width="1.5"/></svg><p>Qual é o ângulo entre os raios que vão até a cadeira 1 e até a cadeira 4?</p>',
      alternativas: ['108°', '36°', '144°', '120°'],
      correta: 0,
      resolucao: [
        'As 10 cadeiras dividem a volta em 10 partes iguais: 360° ÷ 10 = 36° entre cadeiras vizinhas.',
        'Da cadeira 1 até a 4 são 3 espaços (1→2, 2→3 e 3→4).',
        '3 · 36° = 108°.',
        '<span class="ok">Resposta: A) 108°</span>'
      ],
      erros: {
        1: 'Quem marcou B calculou só o ângulo entre duas cadeiras vizinhas.',
        2: 'Quem marcou C contou 4 espaços em vez de 3.',
        3: 'Quem marcou D dividiu a volta em 3 partes.'
      }
    },
    {
      id: 'd-9g3-14',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G3',
      enunciado: '<p>Na rosa dos ventos de 8 pontos, o ângulo entre dois pontos vizinhos é sempre o mesmo.</p><svg class="fig" viewBox="0 0 270 260" role="img"><polygon points="135,48 142,116 128,116" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="135" y="30" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">N</text><polygon points="176,89 149.8,125.1 139.9,115.2" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="191.6" y="73.4" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">NE</text><polygon points="217,130 149,137 149,123" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="235" y="130" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">L</text><polygon points="176,171 139.9,144.8 149.8,134.9" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="191.6" y="186.6" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">SE</text><polygon points="135,212 128,144 142,144" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="135" y="230" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">S</text><polygon points="94,171 120.2,134.9 130.1,144.8" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="78.4" y="186.6" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">SO</text><polygon points="53,130 121,123 121,137" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="35" y="130" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">O</text><polygon points="94,89 130.1,115.2 120.2,125.1" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="78.4" y="73.4" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">NO</text><circle cx="135" cy="130" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/></svg><p>Girando no sentido horário, do Norte (N) até o Sudeste (SE), qual é o giro?</p>',
      alternativas: ['90°', '135°', '45°', '225°'],
      correta: 1,
      resolucao: [
        'A rosa tem 8 pontos: 360° ÷ 8 = 45° entre pontos vizinhos.',
        'No sentido horário: N → NE → L → SE são 3 espaços.',
        '3 · 45° = 135°.',
        '<span class="ok">Resposta: B) 135°</span>'
      ],
      erros: {
        0: 'Quem marcou A parou no Leste (2 espaços).',
        2: 'Quem marcou C contou só um espaço.',
        3: 'Quem marcou D girou no sentido anti-horário: N → NO → O → SO → S → SE são 5 espaços.'
      }
    },
    {
      id: 'd-9g3-15',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G3',
      enunciado: '<p>Em qual destes horários os ponteiros do relógio formam um <b>ângulo reto</b>?</p>',
      alternativas: ['6 h', '12 h', '3 h', '4 h'],
      correta: 2,
      resolucao: [
        'Ângulo reto = 90° = 3 espaços de 30° no relógio.',
        'Às 3 h, um ponteiro está no 12 e o outro no 3: 3 · 30° = 90°.',
        'Às 6 h, os ponteiros formam 180° (ângulo raso). Às 12 h, ficam juntos. Às 4 h, formam 120°.',
        '<span class="ok">Resposta: C) 3 h</span>'
      ],
      erros: {
        0: 'Quem marcou A escolheu o ângulo raso (180°), e não o reto.',
        1: 'Quem marcou B esqueceu que, às 12 h, os ponteiros ficam um sobre o outro.',
        3: 'Quem marcou D contou 4 espaços: isso dá 120°.'
      }
    },
    {
      id: 'd-9g3-16',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G3',
      enunciado: '<p>Lia girou <b>um terço de volta</b>.</p><p>Quantos graus ela girou, e que tipo de ângulo é esse giro?</p>',
      alternativas: ['120° e agudo', '60° e agudo', '120° e obtuso', '90° e reto'],
      correta: 2,
      resolucao: [
        'Um terço de volta: 360° ÷ 3 = 120°.',
        '120° é maior que 90° e menor que 180°: é um ângulo <b>obtuso</b>.',
        '<span class="ok">Resposta: C) 120° e obtuso</span>'
      ],
      erros: {
        0: 'Quem marcou A acertou a medida, mas 120° é maior que o reto: não é agudo.',
        1: 'Quem marcou B dividiu 180° por 3.',
        3: 'Quem marcou D confundiu um terço com um quarto de volta.'
      }
    },
    {
      id: 'd-9g3-17',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G3',
      enunciado: '<p>O terreno ABCD está desenhado em escala. Apenas um dos quatro cantos é um ângulo reto.</p><svg class="fig" viewBox="0 0 300 215" role="img"><polygon points="60,55 247.1,123.1 265,190 60,190" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="46" y="45" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="255.1" y="109.1" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="279" y="200" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="46" y="200" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">D</text></svg><p>Qual é esse canto? Use o canto de uma folha para comparar.</p>',
      alternativas: ['Canto A', 'Canto B', 'Canto C', 'Canto D'],
      correta: 3,
      resolucao: [
        'Um ângulo reto (90°) tem exatamente a abertura do canto de uma folha de papel.',
        'O canto B é mais aberto que o canto da folha (obtuso). Os cantos A e C são mais fechados (agudos).',
        'Só o canto D coincide com o canto da folha: é o ângulo reto.',
        '<span class="ok">Resposta: D) Canto D</span>'
      ],
      erros: {
        0: 'Quem marcou A escolheu um ângulo agudo, mais fechado que o canto da folha.',
        1: 'Quem marcou B escolheu o ângulo obtuso, mais aberto que o canto da folha.',
        2: 'Quem marcou C escolheu um ângulo agudo, um pouco mais fechado que o reto.'
      }
    },
    {
      id: 'd-9g3-18',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G3',
      enunciado: '<p>Um pião girou 1.080° antes de começar a cair.</p><p>Quantas voltas completas ele deu?</p>',
      alternativas: ['3', '6', '12', '18'],
      correta: 0,
      resolucao: [
        'Cada volta completa tem 360°.',
        '1.080 ÷ 360 = 3 voltas. Conferindo: 3 · 360° = 1.080°.',
        '<span class="ok">Resposta: A) 3</span>'
      ],
      erros: {
        1: 'Quem marcou B dividiu por 180°, contando meias voltas.',
        2: 'Quem marcou C dividiu por 90°, contando quartos de volta.',
        3: 'Quem marcou D dividiu por 60, como se fossem minutos.'
      }
    },
    {
      id: 'd-9g3-19',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G3',
      enunciado: '<p>Rafa mediu um ângulo com o transferidor, como mostra a figura. Um dos lados do ângulo passa pelo 0.</p><svg class="fig" viewBox="0 0 300 192" role="img"><path d="M 30,172 A 120 120 0 0 1 270,172 Z" class="f4" stroke="currentColor" stroke-width="2"/><line x1="255" y1="172" x2="270" y2="172" stroke="currentColor" stroke-width="1.5"/><line x1="260.3" y1="152.6" x2="268.2" y2="151.2" stroke="currentColor" stroke-width="1.5"/><line x1="255.2" y1="133.7" x2="262.8" y2="131" stroke="currentColor" stroke-width="1.5"/><line x1="240.9" y1="119.5" x2="253.9" y2="112" stroke="currentColor" stroke-width="1.5"/><line x1="235.8" y1="100" x2="241.9" y2="94.9" stroke="currentColor" stroke-width="1.5"/><line x1="222" y1="86.2" x2="227.1" y2="80.1" stroke="currentColor" stroke-width="1.5"/><line x1="202.5" y1="81.1" x2="210" y2="68.1" stroke="currentColor" stroke-width="1.5"/><line x1="188.3" y1="66.8" x2="191" y2="59.2" stroke="currentColor" stroke-width="1.5"/><line x1="169.4" y1="61.7" x2="170.8" y2="53.8" stroke="currentColor" stroke-width="1.5"/><line x1="150" y1="67" x2="150" y2="52" stroke="currentColor" stroke-width="1.5"/><line x1="130.6" y1="61.7" x2="129.2" y2="53.8" stroke="currentColor" stroke-width="1.5"/><line x1="111.7" y1="66.8" x2="109" y2="59.2" stroke="currentColor" stroke-width="1.5"/><line x1="97.5" y1="81.1" x2="90" y2="68.1" stroke="currentColor" stroke-width="1.5"/><line x1="78" y1="86.2" x2="72.9" y2="80.1" stroke="currentColor" stroke-width="1.5"/><line x1="64.2" y1="100" x2="58.1" y2="94.9" stroke="currentColor" stroke-width="1.5"/><line x1="59.1" y1="119.5" x2="46.1" y2="112" stroke="currentColor" stroke-width="1.5"/><line x1="44.8" y1="133.7" x2="37.2" y2="131" stroke="currentColor" stroke-width="1.5"/><line x1="39.7" y1="152.6" x2="31.8" y2="151.2" stroke="currentColor" stroke-width="1.5"/><line x1="45" y1="172" x2="30" y2="172" stroke="currentColor" stroke-width="1.5"/><text x="240" y="162" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">0</text><text x="227.9" y="127" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">30</text><text x="195" y="94.1" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">60</text><text x="150" y="82" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">90</text><text x="105" y="94.1" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">120</text><text x="72.1" y="127" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">150</text><text x="60" y="162" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">180</text><line x1="150" y1="172" x2="282" y2="172" stroke="currentColor" stroke-width="3"/><line x1="150" y1="172" x2="234.8" y2="70.9" stroke="currentColor" stroke-width="3"/><path d="M 174,172 A 24 24 0 0 0 165.4,153.6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="150" cy="172" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/></svg><p>Quanto mede o ângulo?</p>',
      alternativas: ['130°', '50°', '40°', '60°'],
      correta: 1,
      resolucao: [
        'O transferidor tem marcas de 10° em 10°, com números a cada 30°.',
        'Começando no 0, onde está um dos lados, contamos até o outro lado: passamos o 30 e mais duas marcas de 10°. 30° + 20° = 50°.',
        'Confira: o ângulo é agudo (menor que 90°), então não pode medir 130°.',
        '<span class="ok">Resposta: B) 50°</span>'
      ],
      erros: {
        0: 'Quem marcou A leu a partir do 180, do lado onde o ângulo não começa.',
        2: 'Quem marcou C mediu a partir da marca de 90°: 90° − 50° = 40°.',
        3: 'Quem marcou D arredondou para o número escrito mais próximo.'
      }
    },
    {
      id: 'd-9g3-20',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G3',
      enunciado: '<p>Pedro está de frente para o Norte. Ele gira 90° no sentido horário (o dos ponteiros do relógio) e, depois, mais 180° no mesmo sentido.</p><p>Para onde Pedro fica de frente?</p><svg class="fig" viewBox="0 0 260 240" role="img"><polygon points="130,42 139,104 121,104" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="130" y="24" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">N</text><polygon points="208,120 146,129 146,111" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="226" y="120" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">L</text><polygon points="130,198 121,136 139,136" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="130" y="216" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">S</text><polygon points="52,120 114,111 114,129" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="34" y="120" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">O</text><path d="M 138.7,70.8 A 50 50 0 0 1 179.2,111.3" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="180.8,120.2 173.3,112.4 185.1,110.3" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="130" cy="120" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/></svg>',
      alternativas: ['Norte', 'Leste', 'Sul', 'Oeste'],
      correta: 3,
      resolucao: [
        'Os giros são no mesmo sentido, então se somam: 90° + 180° = 270°.',
        'Cada 90° no sentido horário avança um ponto: Norte → Leste (90°) → Sul (180°) → Oeste (270°).',
        '<span class="ok">Resposta: D) Oeste</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que deu uma volta completa (360°).',
        1: 'Quem marcou B fez só o primeiro giro de 90°.',
        2: 'Quem marcou C fez só o giro de 180°.'
      }
    },
    {
      id: 'd-9g3-21',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G3',
      enunciado: '<p>Um robô desenha no chão um triângulo equilátero: anda 1 m, gira, anda 1 m, gira e anda mais 1 m. Em cada canto, ele gira para a esquerda.</p><svg class="fig" viewBox="0 0 320 215" role="img"><polygon points="50,190 230,190 140,34.1" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="230" y1="190" x2="300" y2="190" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><path d="M 262,190 A 32 32 0 0 0 214,162.3" fill="none" stroke="currentColor" stroke-width="2"/><text x="266" y="154" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">?</text><path d="M 80,190 A 30 30 0 0 0 65,164" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="89.8" y="167" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">60°</text><polygon points="150.8,190 129.2,199.9 129.2,180.1" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="179.6,102.7 199,116.5 181.8,126.4" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="89.6,121.4 91.8,97.8 109,107.7" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg><p>De quantos graus deve ser cada giro?</p>',
      alternativas: ['60°', '90°', '120°', '180°'],
      correta: 2,
      resolucao: [
        'Cada ângulo interno do triângulo equilátero mede 60°, mas o robô não gira 60°.',
        'Ele vinha andando em linha reta (tracejado) e muda de direção: o giro é o que falta para 180°, ou seja, 180° − 60° = 120°.',
        'Conferindo: três giros de 120° dão 360°, uma volta completa, e o robô termina virado para a direção do começo.',
        '<span class="ok">Resposta: C) 120°</span>'
      ],
      erros: {
        0: 'Quem marcou A confundiu o giro com o ângulo interno do triângulo.',
        1: 'Quem marcou B usou o giro de quem desenha um quadrado.',
        3: 'Quem marcou D girou meia volta: o robô voltaria pelo mesmo caminho.'
      }
    },
    {
      id: 'd-9g3-22',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G3',
      enunciado: '<p>Bia está de frente para o <b>Leste</b>. Ela gira 270° no sentido horário e, depois, 90° no sentido anti-horário.</p><svg class="fig" viewBox="0 0 260 240" role="img"><polygon points="130,42 139,104 121,104" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="130" y="24" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">N</text><polygon points="208,120 146,129 146,111" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="226" y="120" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">L</text><polygon points="130,198 121,136 139,136" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="130" y="216" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">S</text><polygon points="52,120 114,111 114,129" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="34" y="120" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">O</text><circle cx="130" cy="120" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/></svg><p>Para onde Bia fica de frente?</p>',
      alternativas: ['Oeste', 'Norte', 'Sul', 'Leste'],
      correta: 0,
      resolucao: [
        'Giros em sentidos contrários se descontam: 270° no horário menos 90° no anti-horário dá 180° no sentido horário.',
        'A partir do Leste, meia volta (180°) leva ao <b>Oeste</b>.',
        'Passo a passo: Leste → (270° no horário) → Norte → (90° no anti-horário) → Oeste.',
        '<span class="ok">Resposta: A) Oeste</span>'
      ],
      erros: {
        1: 'Quem marcou B fez só o primeiro giro.',
        2: 'Quem marcou C fez só o giro de 90°, e no sentido horário.',
        3: 'Quem marcou D somou os giros como se fossem no mesmo sentido: 360° volta ao Leste.'
      }
    },
    {
      id: 'd-9g3-23',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G3',
      enunciado: '<p>O relógio marca 3 h 30 min. O ponteiro das horas não fica parado no 3: ele já andou metade do caminho até o 4.</p><svg class="fig" viewBox="0 0 240 230" role="img"><circle cx="120" cy="115" r="95" class="f4" stroke="currentColor" stroke-width="2.5"/><line x1="120" y1="29" x2="120" y2="20" stroke="currentColor" stroke-width="2"/><line x1="163" y1="40.5" x2="167.5" y2="32.7" stroke="currentColor" stroke-width="2"/><line x1="194.5" y1="72" x2="202.3" y2="67.5" stroke="currentColor" stroke-width="2"/><line x1="206" y1="115" x2="215" y2="115" stroke="currentColor" stroke-width="2"/><line x1="194.5" y1="158" x2="202.3" y2="162.5" stroke="currentColor" stroke-width="2"/><line x1="163" y1="189.5" x2="167.5" y2="197.3" stroke="currentColor" stroke-width="2"/><line x1="120" y1="201" x2="120" y2="210" stroke="currentColor" stroke-width="2"/><line x1="77" y1="189.5" x2="72.5" y2="197.3" stroke="currentColor" stroke-width="2"/><line x1="45.5" y1="158" x2="37.7" y2="162.5" stroke="currentColor" stroke-width="2"/><line x1="34" y1="115" x2="25" y2="115" stroke="currentColor" stroke-width="2"/><line x1="45.5" y1="72" x2="37.7" y2="67.5" stroke="currentColor" stroke-width="2"/><line x1="77" y1="40.5" x2="72.5" y2="32.7" stroke="currentColor" stroke-width="2"/><text x="120" y="43" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">12</text><text x="156" y="52.6" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">1</text><text x="182.4" y="79" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">2</text><text x="192" y="115" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">3</text><text x="182.4" y="151" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">4</text><text x="156" y="177.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">5</text><text x="120" y="187" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">6</text><text x="84" y="177.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">7</text><text x="57.6" y="151" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">8</text><text x="48" y="115" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">9</text><text x="57.6" y="79" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">10</text><text x="84" y="52.6" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">11</text><line x1="120" y1="115" x2="158.5" y2="125.3" stroke="currentColor" stroke-width="5"/><line x1="120" y1="115" x2="120" y2="173.9" stroke="currentColor" stroke-width="3"/><circle cx="120" cy="115" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/></svg><p>Qual é o menor ângulo entre os ponteiros?</p>',
      alternativas: ['90°', '75°', '60°', '105°'],
      correta: 1,
      resolucao: [
        'O ponteiro dos minutos está no 6, a 6 · 30° = 180° do 12.',
        'O ponteiro das horas está no meio do caminho entre o 3 e o 4: 3 · 30° + 15° = 105° do 12.',
        'Ângulo entre eles: 180° − 105° = 75°.',
        '<span class="ok">Resposta: B) 75°</span>'
      ],
      erros: {
        0: 'Quem marcou A contou do 3 ao 6 (3 espaços) e esqueceu que o ponteiro das horas andou.',
        2: 'Quem marcou C fez o ponteiro das horas andar até o 4.',
        3: 'Quem marcou D deu a posição do ponteiro das horas (105° a partir do 12), e não o ângulo entre os ponteiros.'
      }
    },
    {
      id: 'd-9g3-24',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G3',
      enunciado: '<p>A roda da bicicleta girou três quartos de volta e, depois, mais meia volta, no mesmo sentido.</p><p>Quantos graus faltam para ela completar 2 voltas?</p>',
      alternativas: ['450°', '90°', '180°', '270°'],
      correta: 3,
      resolucao: [
        'Três quartos de volta: 270°. Meia volta: 180°. Total girado: 270° + 180° = 450°.',
        'Duas voltas: 2 · 360° = 720°.',
        'Faltam 720° − 450° = 270°.',
        '<span class="ok">Resposta: D) 270°</span>'
      ],
      erros: {
        0: 'Quem marcou A deu quanto a roda já girou.',
        1: 'Quem marcou B calculou quanto a roda passou de uma volta (450° − 360°).',
        2: 'Quem marcou C contou só a meia volta.'
      }
    },
    {
      id: 'd-9g3-25',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G3',
      enunciado: '<p>Uma aula começou às 7 h 40 min e terminou às 8 h 15 min.</p><p>Quantos graus o ponteiro dos minutos girou durante a aula?</p>',
      alternativas: ['35°', '330°', '210°', '150°'],
      correta: 2,
      resolucao: [
        'De 7 h 40 min até 8 h passam 20 minutos; de 8 h até 8 h 15 min, mais 15. Total: 35 minutos.',
        'Em 1 minuto, o ponteiro dos minutos gira 360° ÷ 60 = 6°.',
        '35 · 6° = 210°.',
        '<span class="ok">Resposta: C) 210°</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que cada minuto vale 1°.',
        1: 'Quem marcou B somou 40 + 15 = 55 minutos.',
        3: 'Quem marcou D contou 25 minutos, errando a conta do tempo.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9g4',
  titulo: 'Figuras planas: identificar e classificar',
  anos: [6, 7, 8],
  eixo: 'Geometria',
  descritores: ['9G4'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Triângulos' },
  objetivo: 'Identificar e classificar figuras planas: polígonos pelo número de lados, triângulos quanto aos lados e aos ângulos e quadriláteros por suas propriedades (lados paralelos, ângulos e diagonais).',
  questoes: [
    {
      id: 'd-9g4-01',
      tipo: 'exemplo',
      nivel: 1,
      descritor: '9G4',
      enunciado: '<p>No triângulo ABC, o ângulo A mede 40° e o ângulo B mede 75°.</p><p>Quanto mede o ângulo C? Como o triângulo se classifica quanto aos ângulos?</p><svg class="fig" viewBox="0 0 340 240" role="img"><polygon points="40,205 300,205 252.3,26.9" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M 74,205 A 34 34 0 0 0 66,183.1" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="90.7" y="186.5" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">40°</text><path d="M 292.2,176 A 30 30 0 0 0 270,205" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="260.3" y="174.6" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">75°</text><path d="M 232.4,43.6 A 26 26 0 0 0 259,52" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="239.6" y="66.9" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text><text x="26" y="217" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="314" y="217" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="252.3" y="10.9" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text></svg>',
      alternativas: ['115° e obtusângulo', '65° e acutângulo', '65° e retângulo', '105° e obtusângulo'],
      correta: 1,
      resolucao: [
        'Em <b>qualquer</b> triângulo, a soma dos três ângulos internos é <b>180°</b>.',
        'Somamos os ângulos conhecidos: 40° + 75° = 115°.',
        'O que falta para 180°: 180° − 115° = <b>65°</b>.',
        'Os três ângulos (40°, 75° e 65°) são menores que 90°, ou seja, todos agudos. Então o triângulo é <b>acutângulo</b>.',
        '<span class="ok">Resposta: B) 65° e acutângulo</span>'
      ],
      erros: {
        0: 'Quem marcou A somou 40° + 75° e esqueceu de subtrair de 180°.',
        2: 'Quem marcou C acertou o ângulo, mas o triângulo só seria retângulo com um ângulo de 90°.',
        3: 'Quem marcou D fez 180° − 75° e esqueceu o ângulo de 40°.'
      }
    },
    {
      id: 'd-9g4-02',
      tipo: 'exemplo',
      nivel: 1,
      descritor: '9G4',
      enunciado: '<p>Um <b>retângulo</b> é um quadrilátero com <b>quatro ângulos retos</b> (90°).</p><p>Quais das figuras abaixo são retângulos?</p><svg class="fig" viewBox="0 0 430 170" role="img"><polygon points="20,105 90,105 90,35 20,35" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="110,100 220,100 220,40 110,40" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="240,70 275,15 310,70 275,125" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="325,100 385,100 410,40 350,40" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="30,105 30,95 20,95" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="90,95 80,95 80,105" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="80,35 80,45 90,45" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="20,45 30,45 30,35" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="120,100 120,90 110,90" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="220,90 210,90 210,100" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="210,40 210,50 220,50" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="110,50 120,50 120,40" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="55" y1="112" x2="55" y2="98" stroke="currentColor" stroke-width="2"/><line x1="97" y1="70" x2="83" y2="70" stroke="currentColor" stroke-width="2"/><line x1="55" y1="28" x2="55" y2="42" stroke="currentColor" stroke-width="2"/><line x1="13" y1="70" x2="27" y2="70" stroke="currentColor" stroke-width="2"/><line x1="263.4" y1="46.3" x2="251.6" y2="38.7" stroke="currentColor" stroke-width="2"/><line x1="286.6" y1="46.3" x2="298.4" y2="38.7" stroke="currentColor" stroke-width="2"/><line x1="286.6" y1="93.7" x2="298.4" y2="101.3" stroke="currentColor" stroke-width="2"/><line x1="263.4" y1="93.7" x2="251.6" y2="101.3" stroke="currentColor" stroke-width="2"/><text x="55" y="150" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">1</text><text x="165" y="150" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">2</text><text x="275" y="150" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">3</text><text x="367" y="150" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">4</text></svg>',
      alternativas: ['Só a figura 2', 'Figuras 2 e 4', 'Figuras 1 e 2', 'Figuras 1, 2 e 3'],
      correta: 2,
      resolucao: [
        'Para ser retângulo, basta ter <b>4 ângulos retos</b>. O tamanho dos lados não importa.',
        'A figura 2 tem 4 ângulos retos: é retângulo.',
        'A figura 1 (quadrado) também tem 4 ângulos retos. Então <b>todo quadrado é retângulo</b>. E, como tem 4 lados iguais, também é losango.',
        'A figura 3 (losango) e a figura 4 (paralelogramo) não têm ângulos retos.',
        '<span class="ok">Resposta: C) Figuras 1 e 2</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu que o quadrado também tem 4 ângulos retos.',
        1: 'Quem marcou B achou que a figura 4 tem ângulos retos, mas ela é um paralelogramo "inclinado".',
        3: 'Quem marcou D confundiu: o losango tem 4 lados iguais, mas não tem ângulos retos.'
      }
    },
    {
      id: 'd-9g4-03',
      tipo: 'exemplo',
      nivel: 1,
      descritor: '9G4',
      enunciado: '<p>Um <b>polígono</b> é uma figura plana fechada, formada só por segmentos de reta que não se cruzam.</p><svg class="fig" viewBox="0 0 480 168" role="img"><g><polygon points="60,25 12.4,59.5 30.6,115.5 89.4,115.5 107.6,59.5" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></g><g><polyline points="130,110 150,40 200,30 225,90 185,120" fill="none" stroke="currentColor" stroke-width="2.5"/></g><g><path d="M 260,120 L 260,70 A 40 40 0 0 1 340,70 L 340,120 Z" class="f1" stroke="currentColor" stroke-width="2.5"/></g><g><polygon points="368,60 418,60 418,35 463,80 418,125 418,100 368,100" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></g><text x="60" y="152" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">1</text><text x="178" y="152" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">2</text><text x="300" y="152" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">3</text><text x="415" y="152" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">4</text></svg><p>Quais destas figuras são polígonos?</p>',
      alternativas: ['Figuras 1 e 4', 'Só a figura 1', 'Figuras 1, 3 e 4', 'Figuras 2 e 4'],
      correta: 0,
      resolucao: [
        'Figura 1: fechada e formada só por segmentos de reta. É um polígono (pentágono, 5 lados).',
        'Figura 2: não é fechada; tem uma abertura. Não é polígono.',
        'Figura 3: tem uma parte curva. Não é polígono.',
        'Figura 4: fechada, só com segmentos de reta, sem cruzamentos. É um polígono (de 7 lados), mesmo tendo uma "ponta para dentro": é um polígono não convexo.',
        '<span class="ok">Resposta: A) Figuras 1 e 4</span>'
      ],
      erros: {
        1: 'Quem marcou B achou que a figura 4 não vale por ter uma "ponta para dentro", mas ela é um polígono, só que não convexo.',
        2: 'Quem marcou C aceitou a figura 3, mas ela tem um lado curvo.',
        3: 'Quem marcou D aceitou a figura 2, que não é fechada.'
      }
    },
    {
      id: 'd-9g4-04',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G4',
      enunciado: '<p>A frente do telhado da casa de farinha forma um triângulo com lados de 5 m, 5 m e 8 m.</p><p>Quanto aos lados, esse triângulo é:</p><svg class="fig" viewBox="0 0 300 205" role="img"><polygon points="150,85 30,175 270,175" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="85.8" y1="124.4" x2="94.2" y2="135.6" stroke="currentColor" stroke-width="2"/><line x1="205.8" y1="135.6" x2="214.2" y2="124.4" stroke="currentColor" stroke-width="2"/><text x="83.5" y="121.4" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">5 m</text><text x="216.5" y="121.4" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">5 m</text><text x="150" y="191" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">8 m</text></svg>',
      alternativas: ['escaleno', 'equilátero', 'retângulo', 'isósceles'],
      correta: 3,
      resolucao: [
        'Compare os lados: 5 m, 5 m e 8 m. Há <b>dois lados iguais</b>.',
        'Triângulo com dois lados iguais é <b>isósceles</b>.',
        '<span class="ok">Resposta: D) isósceles</span>'
      ],
      erros: {
        0: 'Quem marcou A não viu que dois lados são iguais (5 m e 5 m).',
        1: 'Equilátero precisa ter os 3 lados iguais.',
        2: '"Retângulo" é uma classificação pelos ângulos, e exigiria um ângulo de 90°, que este triângulo não tem.'
      }
    },
    {
      id: 'd-9g4-05',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G4',
      enunciado: '<p>A placa do desenho tem a forma de um polígono.</p><svg class="fig" viewBox="0 0 270 220" role="img"><polygon points="60,40 180,28 245,100 205,185 90,195 30,120" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg><p>Qual é o nome desse polígono, de acordo com o número de lados?</p>',
      alternativas: ['Pentágono', 'Hexágono', 'Heptágono', 'Octógono'],
      correta: 1,
      resolucao: [
        'Contando os lados (ou os vértices) da figura, encontramos 6.',
        'Polígono de 6 lados: <b>hexágono</b>. (5 lados: pentágono; 7: heptágono; 8: octógono.)',
        '<span class="ok">Resposta: B) Hexágono</span>'
      ],
      erros: {
        0: 'Quem marcou A contou um lado a menos.',
        2: 'Quem marcou C contou um lado a mais.',
        3: 'Quem marcou D lembrou da placa de PARE, que tem 8 lados.'
      }
    },
    {
      id: 'd-9g4-06',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G4',
      enunciado: '<p>Um triângulo é <b>escaleno</b> quando os três lados têm medidas diferentes.</p><p>Qual destes triângulos é escaleno?</p>',
      alternativas: [
        'Lados de 5 cm, 5 cm e 5 cm',
        'Lados de 6 cm, 6 cm e 8 cm',
        'Lados de 4 cm, 7 cm e 9 cm',
        'Lados de 3 cm, 5 cm e 3 cm'
      ],
      correta: 2,
      resolucao: [
        'Compare as medidas dos três lados em cada caso.',
        'A: três lados iguais (equilátero). B e D: dois lados iguais (isósceles).',
        'C: 4 cm, 7 cm e 9 cm, todas diferentes: <b>escaleno</b>.',
        '<span class="ok">Resposta: C) Lados de 4 cm, 7 cm e 9 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A escolheu o equilátero, com os três lados iguais.',
        1: 'Quem marcou B não viu que há dois lados de 6 cm.',
        3: 'Quem marcou D não percebeu os dois lados de 3 cm, porque não estão um ao lado do outro na lista.'
      }
    },
    {
      id: 'd-9g4-07',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G4',
      enunciado: '<p>O tampo da mesa da figura é um quadrilátero com só um par de lados paralelos: o de cima e o de baixo.</p><svg class="fig" viewBox="0 0 320 200" role="img"><polygon points="40,170 280,170 215,55 95,55" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg><p>Como se chama esse quadrilátero?</p>',
      alternativas: ['Trapézio', 'Paralelogramo', 'Losango', 'Retângulo'],
      correta: 0,
      resolucao: [
        'Paralelogramo, losango e retângulo têm <b>dois</b> pares de lados paralelos.',
        'O quadrilátero com só um par de lados paralelos é o <b>trapézio</b>.',
        '<span class="ok">Resposta: A) Trapézio</span>'
      ],
      erros: {
        1: 'Quem marcou B esqueceu que o paralelogramo tem os dois pares de lados opostos paralelos.',
        2: 'Quem marcou C confundiu: o losango tem 4 lados iguais e dois pares de lados paralelos.',
        3: 'Quem marcou D confundiu: o retângulo tem 4 ângulos retos e dois pares de lados paralelos.'
      }
    },
    {
      id: 'd-9g4-08',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G4',
      enunciado: '<p>Os quatro triângulos estão desenhados em escala.</p><svg class="fig" viewBox="0 0 480 175" role="img"><g><polygon points="15,135 110,135 62.5,52.7" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></g><g><polygon points="125,135 235,135 180,103.2" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></g><g><polygon points="255,135 345,135 309,57.8" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></g><g><polygon points="365,135 465,135 365,65" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></g><text x="62" y="160" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">I</text><text x="180" y="160" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">II</text><text x="300" y="160" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">III</text><text x="415" y="160" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">IV</text></svg><p>Em qual deles há um <b>ângulo reto</b>? Compare com o canto de uma folha.</p>',
      alternativas: ['I', 'II', 'III', 'IV'],
      correta: 3,
      resolucao: [
        'Um ângulo reto tem a abertura do canto de uma folha (90°).',
        'I e III têm todos os ângulos mais fechados que o canto da folha (agudos). II tem um ângulo bem aberto (obtuso).',
        'IV tem dois lados que formam exatamente o canto da folha: é um <b>triângulo retângulo</b>.',
        '<span class="ok">Resposta: D) IV</span>'
      ],
      erros: {
        0: 'Quem marcou A escolheu o triângulo equilátero, que tem três ângulos de 60°.',
        1: 'Quem marcou B escolheu o triângulo com um ângulo obtuso, maior que 90°.',
        2: 'Quem marcou C escolheu um triângulo de ângulos agudos.'
      }
    },
    {
      id: 'd-9g4-09',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G4',
      enunciado: '<p>Adivinhe: sou um quadrilátero com os <b>quatro lados iguais</b>, mas nenhum dos meus ângulos é reto. Quem sou eu?</p>',
      alternativas: ['Quadrado', 'Losango', 'Retângulo', 'Trapézio'],
      correta: 1,
      resolucao: [
        'Quatro lados iguais: pode ser o quadrado ou o losango.',
        'O quadrado tem 4 ângulos retos. Sem nenhum ângulo reto, sobra o <b>losango</b>.',
        '<span class="ok">Resposta: B) Losango</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu que os ângulos do quadrado são todos retos.',
        2: 'Quem marcou C escolheu o retângulo, que tem 4 ângulos retos e pode ter lados diferentes.',
        3: 'Quem marcou D escolheu o trapézio, que não precisa ter lados iguais.'
      }
    },
    {
      id: 'd-9g4-10',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G4',
      enunciado: '<p>Os ângulos internos de um triângulo medem 30°, 50° e 100°.</p><svg class="fig" viewBox="0 0 340 190" role="img"><polygon points="40,160 300,160 215.1,58.9" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M 84,160 A 44 44 0 0 0 78.1,138" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="103.8" y="142.9" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">30°</text><path d="M 278.1,134 A 34 34 0 0 0 266,160" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="251.1" y="137.2" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">50°</text><path d="M 196.1,69.9 A 22 22 0 0 0 229.3,75.7" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="208.2" y="98.3" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">100°</text></svg><p>Como esse triângulo se classifica quanto aos ângulos?</p>',
      alternativas: ['Acutângulo', 'Retângulo', 'Obtusângulo', 'Isósceles'],
      correta: 2,
      resolucao: [
        'Classificação pelos ângulos: acutângulo (três ângulos agudos), retângulo (um ângulo reto) ou obtusângulo (um ângulo obtuso).',
        'O ângulo de 100° é maior que 90°: é obtuso. Então o triângulo é <b>obtusângulo</b>.',
        '<span class="ok">Resposta: C) Obtusângulo</span>'
      ],
      erros: {
        0: 'Quem marcou A olhou só os ângulos de 30° e 50°.',
        1: 'Quem marcou B achou que 100° é reto; reto é exatamente 90°.',
        3: 'Quem marcou D usou uma classificação pelos lados; além disso, os três ângulos são diferentes, então os três lados também são.'
      }
    },
    {
      id: 'd-9g4-11',
      tipo: 'pratica',
      nivel: 1,
      descritor: '9G4',
      enunciado: '<p>O triângulo da figura é <b>equilátero</b>: os três lados são iguais (veja as marquinhas).</p><svg class="fig" viewBox="0 0 300 200" role="img"><polygon points="150,26 70.3,164 229.7,164" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="104.1" y1="91.5" x2="116.2" y2="98.5" stroke="currentColor" stroke-width="2"/><line x1="150" y1="171" x2="150" y2="157" stroke="currentColor" stroke-width="2"/><line x1="195.9" y1="91.5" x2="183.8" y2="98.5" stroke="currentColor" stroke-width="2"/></svg><p>Quanto mede cada ângulo interno?</p>',
      alternativas: ['60°', '90°', '180°', '45°'],
      correta: 0,
      resolucao: [
        'No triângulo equilátero, os três ângulos também são iguais.',
        'A soma dos ângulos internos de um triângulo é 180°: 180° ÷ 3 = 60°.',
        '<span class="ok">Resposta: A) 60°</span>'
      ],
      erros: {
        1: 'Quem marcou B achou que o triângulo tem um ângulo reto.',
        2: 'Quem marcou C deu a soma dos três ângulos.',
        3: 'Quem marcou D dividiu 180° por 4.'
      }
    },
    {
      id: 'd-9g4-12',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G4',
      enunciado: '<p>Uma bandeirola tem forma de triângulo isósceles. O ângulo do topo, entre os dois lados iguais, mede 40°.</p><p>Quanto mede cada um dos dois ângulos da base?</p><svg class="fig" viewBox="0 0 240 250" role="img"><polygon points="120,46.4 55,225 185,225" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="80.9" y1="133.3" x2="94.1" y2="138.1" stroke="currentColor" stroke-width="2"/><line x1="145.9" y1="138.1" x2="159.1" y2="133.3" stroke="currentColor" stroke-width="2"/><path d="M 109.7,74.6 A 30 30 0 0 0 130.3,74.6" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="120" y="92.4" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">40°</text><path d="M 79,225 A 24 24 0 0 0 63.2,202.4" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="86.1" y="203.2" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text><path d="M 176.8,202.4 A 24 24 0 0 0 161,225" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="153.9" y="203.2" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['60°', '70°', '40°', '140°'],
      correta: 1,
      resolucao: [
        'No triângulo isósceles, os dois ângulos da base são <b>iguais</b>.',
        'Juntos, eles medem 180° − 40° = 140°.',
        'Cada um mede 140° ÷ 2 = 70°. Confira: 40° + 70° + 70° = 180°.',
        '<span class="ok">Resposta: B) 70°</span>'
      ],
      erros: {
        0: 'Quem marcou A pensou num triângulo equilátero, em que todos os ângulos medem 60°.',
        2: 'Quem marcou C achou que os três ângulos são iguais.',
        3: 'Quem marcou D fez 180° − 40° e esqueceu de dividir entre os dois ângulos.'
      }
    },
    {
      id: 'd-9g4-13',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G4',
      enunciado: '<p>O quadrado tem 4 lados iguais e 4 ângulos retos.</p><p>Qual afirmação é <b>verdadeira</b>?</p><svg class="fig" viewBox="0 0 240 180" role="img"><polygon points="60,30 180,30 180,150 60,150" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="73,30 73,43 60,43" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="120" y1="37" x2="120" y2="23" stroke="currentColor" stroke-width="2"/><polyline points="180,43 167,43 167,30" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="173" y1="90" x2="187" y2="90" stroke="currentColor" stroke-width="2"/><polyline points="167,150 167,137 180,137" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="120" y1="143" x2="120" y2="157" stroke="currentColor" stroke-width="2"/><polyline points="60,137 73,137 73,150" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="67" y1="90" x2="53" y2="90" stroke="currentColor" stroke-width="2"/></svg>',
      alternativas: [
        'Todo losango é quadrado.',
        'Todo retângulo é quadrado.',
        'Todo quadrado é losango.',
        'Todo trapézio é paralelogramo.'
      ],
      correta: 2,
      resolucao: [
        'Losango: 4 lados iguais. Retângulo: 4 ângulos retos. Quadrado: tem as duas coisas.',
        'Como o quadrado tem 4 lados iguais, <b>todo quadrado é losango</b> (e também retângulo).',
        'Um losango pode ter ângulos que não são retos (A é falsa). Um retângulo pode ter lados diferentes (B é falsa). Um trapézio pode ter só um par de lados paralelos (D é falsa).',
        '<span class="ok">Resposta: C) Todo quadrado é losango.</span>'
      ],
      erros: {
        0: 'Quem marcou A inverteu: o losango só precisa de lados iguais; os ângulos podem não ser retos.',
        1: 'Quem marcou B inverteu: um retângulo pode ter lados de tamanhos diferentes.',
        3: 'Quem marcou D esqueceu que o trapézio pode ter só um par de lados paralelos.'
      }
    },
    {
      id: 'd-9g4-14',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G4',
      enunciado: '<p>Um dos esquadros do professor tem ângulos de 45°, 45° e 90°.</p><svg class="fig" viewBox="0 0 290 205" role="img"><polygon points="50,185 210,185 50,25" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="64,185 64,171 50,171" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M 181.7,156.7 A 40 40 0 0 0 170,185" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="154.6" y="162" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">45°</text><path d="M 50,65 A 40 40 0 0 0 78.3,53.3" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="73" y="80.4" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">45°</text></svg><p>Como ele se classifica quanto aos lados e quanto aos ângulos?</p>',
      alternativas: ['Equilátero e retângulo', 'Escaleno e acutângulo', 'Isósceles e obtusângulo', 'Isósceles e retângulo'],
      correta: 3,
      resolucao: [
        'Quanto aos ângulos: tem um ângulo de 90°, então é <b>retângulo</b>.',
        'Quanto aos lados: num triângulo, ângulos iguais ficam de frente para lados iguais. Os dois ângulos de 45° mostram que há dois lados iguais: é <b>isósceles</b>.',
        'Ele não é equilátero: o equilátero tem os três ângulos de 60°.',
        '<span class="ok">Resposta: D) Isósceles e retângulo</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu que o equilátero tem os três ângulos de 60°.',
        1: 'Quem marcou B não viu o ângulo reto nem os dois ângulos iguais.',
        2: 'Quem marcou C trocou reto por obtuso: 90° não é maior que 90°.'
      }
    },
    {
      id: 'd-9g4-15',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G4',
      enunciado: '<p>Num paralelogramo, os ângulos opostos são iguais, e dois ângulos vizinhos somam 180°.</p><svg class="fig" viewBox="0 0 310 185" role="img"><polygon points="40,160 220,160 261,47.2 81,47.2" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M 72,160 A 32 32 0 0 0 50.9,129.9" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="82.6" y="130.2" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">70°</text></svg><p>Um ângulo do paralelogramo mede 70°. Quanto medem os outros três?</p>',
      alternativas: ['70°, 110° e 110°', '70°, 70° e 70°', '110°, 110° e 110°', '70°, 20° e 20°'],
      correta: 0,
      resolucao: [
        'O ângulo oposto ao de 70° também mede 70°.',
        'Cada um dos ângulos vizinhos mede 180° − 70° = 110°.',
        'Os outros três medem 70°, 110° e 110°. Conferindo: 70° + 110° + 70° + 110° = 360°.',
        '<span class="ok">Resposta: A) 70°, 110° e 110°</span>'
      ],
      erros: {
        1: 'Quem marcou B achou que todos os ângulos são iguais, como num retângulo.',
        2: 'Quem marcou C esqueceu que o ângulo oposto é igual ao dado.',
        3: 'Quem marcou D usou 90° no lugar de 180° para os ângulos vizinhos.'
      }
    },
    {
      id: 'd-9g4-16',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G4',
      enunciado: '<p>Na malha quadriculada, cada quadradinho tem 1 cm de lado.</p><svg class="fig" viewBox="0 0 280 220" role="img"><line x1="20" y1="20" x2="20" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="50" y1="20" x2="50" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="80" y1="20" x2="80" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="110" y1="20" x2="110" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="140" y1="20" x2="140" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="170" y1="20" x2="170" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="200" y1="20" x2="200" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="230" y1="20" x2="230" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="260" y1="20" x2="260" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="20" y1="20" x2="260" y2="20" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="20" y1="50" x2="260" y2="50" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="20" y1="80" x2="260" y2="80" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="20" y1="110" x2="260" y2="110" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="20" y1="140" x2="260" y2="140" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="20" y1="170" x2="260" y2="170" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="20" y1="200" x2="260" y2="200" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><polygon points="50,170 230,170 140,50" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="38" y="182" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="242" y="182" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="140" y="37" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text></svg><p>Como se classifica o triângulo ABC quanto aos lados?</p>',
      alternativas: ['Equilátero', 'Isósceles', 'Escaleno', 'Retângulo'],
      correta: 1,
      resolucao: [
        'O lado AB está sobre uma linha da malha: mede 6 cm.',
        'Os lados AC e BC são simétricos: cada um anda 3 quadradinhos na horizontal e 4 na vertical, então têm a mesma medida (medindo com a régua, 5 cm cada).',
        'Dois lados iguais: o triângulo é <b>isósceles</b>.',
        '<span class="ok">Resposta: B) Isósceles</span>'
      ],
      erros: {
        0: 'Quem marcou A não comparou AB com os outros lados: AB mede 6 cm, e os outros, 5 cm.',
        2: 'Quem marcou C não percebeu que AC e BC são simétricos.',
        3: 'Quem marcou D usou uma classificação pelos ângulos, e este triângulo não tem ângulo reto.'
      }
    },
    {
      id: 'd-9g4-17',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G4',
      enunciado: '<p>Um polígono é <b>convexo</b> quando todos os seus ângulos internos são menores que 180°, ou seja, ele não tem "bico para dentro".</p><svg class="fig" viewBox="0 0 480 168" role="img"><g><polygon points="20,40 100,40 100,120 20,120" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></g><g><polygon points="225,80 202.5,41 157.5,41 135,80 157.5,119 202.5,119" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></g><g><polygon points="255,120 265,50 310,30 345,75 330,120" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></g><g><polygon points="420,25 465,125 420,95 375,125" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></g><text x="60" y="152" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">I</text><text x="180" y="152" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">II</text><text x="300" y="152" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">III</text><text x="420" y="152" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">IV</text></svg><p>Qual destes polígonos <b>não</b> é convexo?</p>',
      alternativas: ['I', 'II', 'III', 'IV'],
      correta: 3,
      resolucao: [
        'Num polígono convexo, o segmento que liga dois pontos quaisquer da figura fica todo dentro dela.',
        'I, II e III não têm nenhum "bico para dentro": são convexos.',
        'IV tem um vértice apontando para dentro, com ângulo interno maior que 180°: é <b>não convexo</b> (côncavo).',
        '<span class="ok">Resposta: D) IV</span>'
      ],
      erros: {
        0: 'Quem marcou A escolheu o quadrado, que é convexo.',
        1: 'Quem marcou B escolheu o hexágono regular, que é convexo.',
        2: 'Quem marcou C escolheu um pentágono irregular, mas ele não tem bico para dentro.'
      }
    },
    {
      id: 'd-9g4-18',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G4',
      enunciado: '<p>Uma placa tem forma de triângulo isósceles, com perímetro de 32 cm. A base, que é o lado diferente, mede 10 cm.</p><p>Quanto mede cada um dos lados iguais?</p>',
      alternativas: ['22 cm', '16 cm', '11 cm', '21 cm'],
      correta: 2,
      resolucao: [
        'No triângulo isósceles, dois lados são iguais; a base é o lado diferente.',
        'Tirando a base do perímetro: 32 − 10 = 22 cm para os dois lados iguais juntos.',
        'Cada um mede 22 ÷ 2 = 11 cm. Conferindo: 11 + 11 + 10 = 32.',
        '<span class="ok">Resposta: C) 11 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu de dividir entre os dois lados iguais.',
        1: 'Quem marcou B dividiu o perímetro por 2 sem tirar a base.',
        3: 'Quem marcou D somou a base em vez de subtrair: (32 + 10) ÷ 2.'
      }
    },
    {
      id: 'd-9g4-19',
      tipo: 'pratica',
      nivel: 2,
      descritor: '9G4',
      enunciado: '<p>Um polígono é <b>regular</b> quando tem todos os lados iguais e todos os ângulos iguais.</p><p>Qual destes quadriláteros é sempre um polígono regular?</p>',
      alternativas: ['Quadrado', 'Losango', 'Retângulo', 'Paralelogramo'],
      correta: 0,
      resolucao: [
        'O losango tem os lados iguais, mas os ângulos podem ser diferentes.',
        'O retângulo tem os ângulos iguais (retos), mas os lados podem ser diferentes.',
        'O paralelogramo, em geral, não tem nem os lados nem os ângulos todos iguais.',
        'Só o <b>quadrado</b> tem sempre 4 lados iguais e 4 ângulos iguais (90°).',
        '<span class="ok">Resposta: A) Quadrado</span>'
      ],
      erros: {
        1: 'Quem marcou B esqueceu que os ângulos do losango podem ser diferentes.',
        2: 'Quem marcou C esqueceu que os lados do retângulo podem ser diferentes.',
        3: 'Quem marcou D esqueceu que o paralelogramo só garante lados opostos iguais e ângulos opostos iguais.'
      }
    },
    {
      id: 'd-9g4-20',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G4',
      enunciado: '<p>Os ângulos internos de um triângulo medem <i>x</i>, 2<i>x</i> e 3<i>x</i>.</p><p>Qual é a medida do maior ângulo? Como se classifica o triângulo?</p><svg class="fig" viewBox="0 0 340 225" role="img"><polygon points="40,195 300,195 235,82.4" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M 84,195 A 44 44 0 0 0 78.1,173" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="96" y="180" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><path d="M 285,169 A 30 30 0 0 0 270,195" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="260.2" y="172" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">2<tspan font-style="italic">x</tspan></text><path d="M 214.2,94.4 A 24 24 0 0 0 247,103.2" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="224.1" y="123" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">3<tspan font-style="italic">x</tspan></text><text x="26" y="207" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="314" y="207" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="235" y="66.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text></svg>',
      alternativas: ['90° e retângulo', '30° e acutângulo', '90° e obtusângulo', '180° e obtusângulo'],
      correta: 0,
      resolucao: [
        'A soma dos ângulos é 180°: <i>x</i> + 2<i>x</i> + 3<i>x</i> = 180°.',
        'Juntos, os ângulos formam 6 partes iguais a <i>x</i>: 6<i>x</i> = 180°, então <i>x</i> = 180° ÷ 6 = 30°.',
        'Os ângulos medem 30°, 60° e 90°. O maior é 3<i>x</i> = 90°.',
        'Tem um ângulo de 90°: o triângulo é <b>retângulo</b>.',
        '<span class="ok">Resposta: A) 90° e retângulo</span>'
      ],
      erros: {
        1: 'Quem marcou B encontrou x = 30°, mas parou aí: o maior ângulo é 3x.',
        2: 'Quem marcou C acertou o ângulo, mas obtusângulo é o triângulo com um ângulo maior que 90°.',
        3: 'Quem marcou D dividiu 180° por 3 (x = 60°) e chegou a 3x = 180°, que é impossível num triângulo.'
      }
    },
    {
      id: 'd-9g4-21',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G4',
      enunciado: '<p>Em qual destes quadriláteros as duas diagonais são <b>sempre</b> perpendiculares e de mesmo tamanho?</p>',
      alternativas: ['Retângulo', 'Losango', 'Paralelogramo', 'Quadrado'],
      correta: 3,
      resolucao: [
        'Retângulo: as diagonais têm o mesmo tamanho, mas em geral não são perpendiculares.',
        'Losango: as diagonais são perpendiculares, mas em geral têm tamanhos diferentes.',
        'Paralelogramo: as diagonais se cortam ao meio, mas em geral não são iguais nem perpendiculares.',
        'Quadrado: é retângulo e losango ao mesmo tempo, então tem as duas propriedades.',
        '<span class="ok">Resposta: D) Quadrado</span>'
      ],
      erros: {
        0: 'Quem marcou A lembrou que as diagonais do retângulo são iguais, mas elas não são perpendiculares.',
        1: 'Quem marcou B lembrou que as diagonais do losango são perpendiculares, mas elas não têm o mesmo tamanho.',
        2: 'Quem marcou C esqueceu que, no paralelogramo, as diagonais só se cortam ao meio.'
      }
    },
    {
      id: 'd-9g4-22',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G4',
      enunciado: '<p>Um losango tem lados de 8 cm e um ângulo de 60°. A diagonal menor (tracejada) divide o losango em dois triângulos.</p><svg class="fig" viewBox="0 0 330 180" role="img"><polygon points="40,150 184,150 256,25.3 112,25.3" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="184" y1="150" x2="112" y2="25.3" stroke="currentColor" stroke-width="2.5" stroke-dasharray="6 5"/><path d="M 74,150 A 34 34 0 0 0 57,120.6" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="85" y="124" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">60°</text><text x="112" y="166" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">8 cm</text><text x="67.7" y="82.8" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">8 cm</text><text x="162" y="85.6" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg><p>Quanto mede a diagonal menor?</p>',
      alternativas: ['4 cm', '8 cm', '16 cm', '6 cm'],
      correta: 1,
      resolucao: [
        'Os dois lados que saem do vértice de 60° medem 8 cm: o triângulo formado com a diagonal é isósceles.',
        'Num triângulo isósceles, os ângulos da base são iguais: (180° − 60°) ÷ 2 = 60° cada.',
        'Com os três ângulos de 60°, o triângulo é <b>equilátero</b>: a diagonal menor também mede 8 cm.',
        '<span class="ok">Resposta: B) 8 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que a diagonal mede a metade do lado.',
        2: 'Quem marcou C somou dois lados.',
        3: 'Quem marcou D achou que a diagonal menor é menor que o lado, mas aqui ela é igual a ele.'
      }
    },
    {
      id: 'd-9g4-23',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G4',
      enunciado: '<p>Um retângulo de 6 cm por 8 cm foi cortado ao longo de uma diagonal, que mede 10 cm.</p><svg class="fig" viewBox="0 0 290 185" role="img"><rect x="60" y="25" width="160" height="120" class="f3" stroke="currentColor" stroke-width="2.5"/><line x1="60" y1="145" x2="220" y2="25" stroke="currentColor" stroke-width="2.5" stroke-dasharray="6 5"/><text x="140" y="163" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">8 cm</text><text x="50" y="85" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">6 cm</text><text x="128" y="69" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">10 cm</text></svg><p>Como se classificam os dois triângulos obtidos?</p>',
      alternativas: [
        'Retângulos e isósceles',
        'Acutângulos e escalenos',
        'Retângulos e escalenos',
        'Obtusângulos e isósceles'
      ],
      correta: 2,
      resolucao: [
        'Cada triângulo ficou com um canto do retângulo: tem um ângulo de 90°, então é <b>retângulo</b>.',
        'Os lados de cada triângulo medem 6 cm, 8 cm e 10 cm, todos diferentes: é <b>escaleno</b>.',
        '<span class="ok">Resposta: C) Retângulos e escalenos</span>'
      ],
      erros: {
        0: 'Quem marcou A pensou nos lados iguais do retângulo, mas cada triângulo ficou com um lado de cada medida.',
        1: 'Quem marcou B esqueceu o ângulo reto do canto do retângulo.',
        3: 'Quem marcou D errou as duas classificações.'
      }
    },
    {
      id: 'd-9g4-24',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G4',
      enunciado: '<p>Ligando o centro de um hexágono regular aos seus seis vértices, ele fica dividido em 6 triângulos iguais.</p><svg class="fig" viewBox="0 0 280 220" role="img"><polygon points="230,110 185,32.1 95,32.1 50,110 95,187.9 185,187.9" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="140" y1="110" x2="230" y2="110" stroke="currentColor" stroke-width="2"/><line x1="140" y1="110" x2="185" y2="32.1" stroke="currentColor" stroke-width="2"/><line x1="140" y1="110" x2="95" y2="32.1" stroke="currentColor" stroke-width="2"/><line x1="140" y1="110" x2="50" y2="110" stroke="currentColor" stroke-width="2"/><line x1="140" y1="110" x2="95" y2="187.9" stroke="currentColor" stroke-width="2"/><line x1="140" y1="110" x2="185" y2="187.9" stroke="currentColor" stroke-width="2"/><circle cx="140" cy="110" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/></svg><p>Como se classificam esses triângulos quanto aos lados?</p>',
      alternativas: ['Escalenos', 'Isósceles, mas não equiláteros', 'Retângulos e isósceles', 'Equiláteros'],
      correta: 3,
      resolucao: [
        'A volta em torno do centro (360°) ficou dividida em 6 ângulos iguais: 360° ÷ 6 = 60°.',
        'Os dois lados que saem do centro de cada triângulo são iguais (o centro fica à mesma distância dos vértices): cada triângulo é isósceles, com 60° entre os lados iguais.',
        'Os ângulos da base medem (180° − 60°) ÷ 2 = 60°. Com três ângulos de 60°, os triângulos são <b>equiláteros</b>.',
        '<span class="ok">Resposta: D) Equiláteros</span>'
      ],
      erros: {
        0: 'Quem marcou A não percebeu que os lados que saem do centro são iguais.',
        1: 'Quem marcou B parou no "isósceles" e não calculou os ângulos da base.',
        2: 'Quem marcou C achou que o ângulo no centro é reto, mas ele mede 60°.'
      }
    },
    {
      id: 'd-9g4-25',
      tipo: 'pratica',
      nivel: 3,
      descritor: '9G4',
      enunciado: '<p>Na malha quadriculada, o quadrilátero ABCD tem os vértices nos cruzamentos das linhas.</p><svg class="fig" viewBox="0 0 312 244" role="img"><line x1="20" y1="20" x2="20" y2="224" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="54" y1="20" x2="54" y2="224" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="88" y1="20" x2="88" y2="224" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="122" y1="20" x2="122" y2="224" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="156" y1="20" x2="156" y2="224" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="190" y1="20" x2="190" y2="224" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="224" y1="20" x2="224" y2="224" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="258" y1="20" x2="258" y2="224" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="292" y1="20" x2="292" y2="224" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="20" y1="20" x2="292" y2="20" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="20" y1="54" x2="292" y2="54" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="20" y1="88" x2="292" y2="88" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="20" y1="122" x2="292" y2="122" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="20" y1="156" x2="292" y2="156" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="20" y1="190" x2="292" y2="190" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="20" y1="224" x2="292" y2="224" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><polygon points="54,122 156,54 258,122 156,190" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="40" y="122" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="156" y="41" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="272" y="122" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="156" y="204" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">D</text></svg><p>Qual é o nome do quadrilátero ABCD?</p>',
      alternativas: ['Quadrado', 'Losango', 'Retângulo', 'Quadrilátero sem lados paralelos'],
      correta: 1,
      resolucao: [
        'Os quatro lados são iguais: cada um anda 3 quadradinhos na horizontal e 2 na vertical.',
        'As diagonais AC e BD medem 6 e 4 quadradinhos: são diferentes, então os ângulos não são retos (num quadrado, as diagonais seriam iguais).',
        'Quatro lados iguais, sem ângulos retos: <b>losango</b>.',
        '<span class="ok">Resposta: B) Losango</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que os ângulos são retos, mas as diagonais diferentes mostram que não são.',
        2: 'Quem marcou C esqueceu que o retângulo precisa de 4 ângulos retos.',
        3: 'Quem marcou D não percebeu que os lados opostos são paralelos.'
      }
    }
  ]
});
