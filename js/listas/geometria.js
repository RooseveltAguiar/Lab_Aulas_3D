// Listas de exercícios — Geometria e Grandezas e medidas (6º ao 9º ano).
// Arquivo GERADO por revisao/fontes-listas/gerar-geometria.js (as figuras SVG são calculadas
// a partir das medidas de cada questão, em escala). Se editar à mão, rode depois:
//   node revisao/testes-listas/verificar-geometria.js && node revisao/testes-listas/validar.js trabalho/js/listas/geometria.js
(window.LISTAS = window.LISTAS || []).push({
  id: 'g-triangulos-quadrilateros',
  titulo: 'Triângulos, quadriláteros e ângulos',
  anos: [6, 7],
  eixo: 'Geometria',
  descritores: ['9G4', '9G3'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Triângulos' },
  objetivo: 'Classificar triângulos (lados e ângulos) e quadriláteros, usar a soma 180° dos ângulos do triângulo e reconhecer o ângulo reto como giro de 90°.',
  questoes: [
    {
      id: 'g-triangulos-quadrilateros-1',
      tipo: 'exemplo',
      nivel: 1,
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
      id: 'g-triangulos-quadrilateros-2',
      tipo: 'exemplo',
      nivel: 1,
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
      id: 'g-triangulos-quadrilateros-3',
      tipo: 'pratica',
      nivel: 1,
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
      id: 'g-triangulos-quadrilateros-4',
      tipo: 'pratica',
      nivel: 1,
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
      id: 'g-triangulos-quadrilateros-5',
      tipo: 'pratica',
      nivel: 2,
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
      id: 'g-triangulos-quadrilateros-6',
      tipo: 'pratica',
      nivel: 2,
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
      id: 'g-triangulos-quadrilateros-7',
      tipo: 'pratica',
      nivel: 3,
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
      id: 'g-triangulos-quadrilateros-8',
      tipo: 'pratica',
      nivel: 3,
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
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'g-poligonos',
  titulo: 'Polígonos: ângulos e diagonais',
  anos: [7, 8],
  eixo: 'Geometria',
  descritores: ['9G6'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Polígonos' },
  objetivo: 'Calcular a soma dos ângulos internos, o ângulo interno e o externo de polígonos regulares e o número de diagonais, resolvendo problemas como o ladrilhamento.',
  questoes: [
    {
      id: 'g-poligonos-1',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>Traçando as diagonais que saem de um mesmo vértice, o hexágono fica dividido em triângulos.</p><p>Qual é a soma dos ângulos internos de um hexágono?</p><svg class="fig" viewBox="0 0 300 230" role="img"><polygon points="250,115 200,28.4 100,28.4" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="250,115 100,28.4 50,115" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="250,115 50,115 100,201.6" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="250,115 100,201.6 200,201.6" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="250,115 200,28.4 100,28.4 50,115 100,201.6 200,201.6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="187.5" y="60.9" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">1</text><text x="140.6" y="87.9" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">2</text><text x="140.6" y="142.1" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">3</text><text x="187.5" y="169.1" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">4</text></svg>',
      alternativas: ['360°', '540°', '720°', '1.080°'],
      correta: 2,
      resolucao: [
        'As diagonais que saem de um vértice dividem o hexágono em <b>4 triângulos</b> (sempre 2 a menos que o número de lados).',
        'A soma dos ângulos de cada triângulo é 180°, e os ângulos dos triângulos formam exatamente os ângulos do hexágono.',
        '4 × 180° = 720°.',
        'Regra geral para um polígono de <i>n</i> lados: S = (<i>n</i> − 2) · 180°.',
        '<span class="ok">Resposta: C) 720°</span>'
      ],
      erros: {
        0: 'Quem marcou A usou a soma do quadrilátero (2 triângulos).',
        1: 'Quem marcou B usou 3 triângulos, como no pentágono.',
        3: 'Quem marcou D contou um triângulo para cada lado: 6 × 180°.'
      }
    },
    {
      id: 'g-poligonos-2',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>A figura mostra um pentágono regular: 5 lados iguais e 5 ângulos iguais.</p><p>Quanto mede cada ângulo interno?</p><svg class="fig" viewBox="0 0 300 240" role="img"><polygon points="150,25 54.9,94.1 91.2,205.9 208.8,205.9 245.1,94.1" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M 171,40.3 A 26 26 0 0 1 129,40.3" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="150" y="67" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['72°', '108°', '120°', '540°'],
      correta: 1,
      resolucao: [
        'Soma dos ângulos internos: (5 − 2) · 180° = 3 · 180° = 540°.',
        'Os 5 ângulos são iguais: 540° ÷ 5 = 108°.',
        'Conferindo pelo ângulo externo: 360° ÷ 5 = 72°, e 180° − 72° = 108°.',
        '<span class="ok">Resposta: B) 108°</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou o ângulo externo (360° ÷ 5).',
        2: 'Quem marcou C usou o ângulo do hexágono regular.',
        3: 'Quem marcou D calculou a soma e esqueceu de dividir por 5.'
      }
    },
    {
      id: 'g-poligonos-3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>De cada vértice de um hexágono saem 3 diagonais, como mostra a figura.</p><p>Quantas diagonais o hexágono tem ao todo?</p><svg class="fig" viewBox="0 0 300 230" role="img"><polygon points="245,115 197.5,32.7 102.5,32.7 55,115 102.5,197.3 197.5,197.3" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="245" y1="115" x2="102.5" y2="32.7" stroke="currentColor" stroke-width="2.5"/><line x1="245" y1="115" x2="55" y2="115" stroke="currentColor" stroke-width="2.5"/><line x1="245" y1="115" x2="102.5" y2="197.3" stroke="currentColor" stroke-width="2.5"/><circle cx="245" cy="115" r="6" class="f2" stroke="currentColor" stroke-width="1.5"/></svg>',
      alternativas: ['9', '3', '6', '18'],
      correta: 0,
      resolucao: [
        'Os 6 vértices têm 3 diagonais cada: 6 × 3 = 18.',
        'Mas cada diagonal liga dois vértices e foi contada <b>duas vezes</b>: 18 ÷ 2 = 9.',
        'Fórmula: d = <span class="frac"><span><i>n</i> · (<i>n</i> − 3)</span><span>2</span></span> = <span class="frac"><span>6 · 3</span><span>2</span></span> = 9.',
        '<span class="ok">Resposta: A) 9</span>'
      ],
      erros: {
        1: 'Quem marcou B contou só as diagonais de um vértice.',
        2: 'Quem marcou C confundiu com o número de lados.',
        3: 'Quem marcou D contou cada diagonal duas vezes.'
      }
    },
    {
      id: 'g-poligonos-4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Três ângulos internos de um quadrilátero medem 80°, 95° e 110°.</p><p>Quanto mede o quarto ângulo?</p><svg class="fig" viewBox="0 0 290 260" role="img"><polygon points="40,230 230,230 242.2,90.5 78.1,14" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M 68,230 A 28 28 0 0 0 44.9,202.4" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="76.8" y="199.1" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">80°</text><path d="M 232.3,204.1 A 26 26 0 0 0 204,230" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="198.9" y="196.1" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">95°</text><path d="M 218.6,79.5 A 26 26 0 0 0 239.9,116.4" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="200.6" y="114.5" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">110°</text><path d="M 73.2,41.6 A 28 28 0 0 0 103.5,25.8" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="98.4" y="53" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['95°', '255°', '285°', '75°'],
      correta: 3,
      resolucao: [
        'Um quadrilátero pode ser dividido em 2 triângulos: a soma dos ângulos internos é 2 · 180° = 360°.',
        'Soma dos três ângulos dados: 80° + 95° + 110° = 285°.',
        'Quarto ângulo: 360° − 285° = 75°.',
        '<span class="ok">Resposta: D) 75°</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que ângulos opostos são sempre iguais, o que só vale no paralelogramo.',
        1: 'Quem marcou B usou 540°, que é a soma dos ângulos do pentágono.',
        2: 'Quem marcou C somou os três ângulos e parou aí.'
      }
    },
    {
      id: 'g-poligonos-5',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A soma dos ângulos internos de um polígono convexo é 1.260°.</p><p>Quantos lados tem esse polígono?</p>',
      alternativas: ['5', '7', '9', '14'],
      correta: 2,
      resolucao: [
        'Use a fórmula da soma: (<i>n</i> − 2) · 180° = 1.260°.',
        '<i>n</i> − 2 = 1.260 ÷ 180 = 7.',
        '<i>n</i> = 7 + 2 = 9 lados (eneágono).',
        '<span class="ok">Resposta: C) 9</span>'
      ],
      erros: {
        0: 'Quem marcou A subtraiu 2 em vez de somar.',
        1: 'Quem marcou B achou o número de triângulos e esqueceu de somar 2.',
        3: 'Quem marcou D dividiu 1.260° por 90°.'
      }
    },
    {
      id: 'g-poligonos-6',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Ana dá a volta numa praça com forma de octógono regular. Em cada canto, ela vira o ângulo externo marcado com "?".</p><p>Quanto mede esse ângulo?</p><svg class="fig" viewBox="0 0 300 250" role="img"><polygon points="218.5,147.5 218.5,82.5 172.5,36.5 107.5,36.5 61.5,82.5 61.5,147.5 107.5,193.5 172.5,193.5" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="218.5" y1="147.5" x2="268" y2="98" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><path d="M 239.7,126.3 A 30 30 0 0 0 218.5,117.5" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="236.1" y="105" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text><circle cx="218.5" cy="147.5" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/></svg>',
      alternativas: ['135°', '45°', '60°', '1.080°'],
      correta: 1,
      resolucao: [
        'Ao dar a volta completa, Ana vira 360° no total, somando os 8 cantos.',
        'Como o octógono é regular, os 8 ângulos externos são iguais: 360° ÷ 8 = 45°.',
        'Confira: ângulo interno = 180° − 45° = 135°, e 8 × 135° = 1.080° = (8 − 2) · 180°.',
        '<span class="ok">Resposta: B) 45°</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou o ângulo interno, não o externo.',
        2: 'Quem marcou C dividiu 360° por 6, como se fosse um hexágono.',
        3: 'Quem marcou D calculou a soma dos ângulos internos.'
      }
    },
    {
      id: 'g-poligonos-7',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Este piso foi coberto só com hexágonos regulares, sem buracos nem sobreposições: em cada vértice, como o destacado, os ângulos somam 360°.</p><p>Qual polígono regular <b>não</b> consegue, sozinho, cobrir um piso assim?</p><svg class="fig" viewBox="0 0 200 190" role="img"><polygon points="128,95 114,70.8 86,70.8 72,95 86,119.2 114,119.2" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="170,70.8 156,46.5 128,46.5 114,70.8 128,95 156,95" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="128,46.5 114,22.3 86,22.3 72,46.5 86,70.8 114,70.8" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="86,70.8 72,46.5 44,46.5 30,70.8 44,95 72,95" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="86,119.2 72,95 44,95 30,119.2 44,143.5 72,143.5" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="128,143.5 114,119.2 86,119.2 72,143.5 86,167.7 114,167.7" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="170,119.2 156,95 128,95 114,119.2 128,143.5 156,143.5" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="128" cy="95" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/></svg>',
      alternativas: ['Triângulo equilátero', 'Quadrado', 'Hexágono regular', 'Pentágono regular'],
      correta: 3,
      resolucao: [
        'Ângulo interno de cada um: triângulo 60°, quadrado 90°, pentágono 108°, hexágono 120°.',
        'Para fechar um vértice, 360° dividido pelo ângulo precisa dar um número inteiro: 360 ÷ 60 = 6, 360 ÷ 90 = 4, 360 ÷ 120 = 3.',
        'No pentágono, 360 ÷ 108 não é inteiro: 3 pentágonos somam 324° (sobra um buraco) e 4 somam 432° (ficam sobrepostos).',
        '<span class="ok">Resposta: D) Pentágono regular</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu que 6 triângulos equiláteros (6 × 60° = 360°) fecham um vértice.',
        1: 'Quem marcou B esqueceu que 4 quadrados (4 × 90° = 360°) fecham um vértice, como no piso de lajotas.',
        2: 'Quem marcou C não observou a própria figura: 3 hexágonos (3 × 120° = 360°) fecham o vértice.'
      }
    },
    {
      id: 'g-poligonos-8',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Dez crianças estão numa roda. Cada par de crianças que <b>não</b> estão lado a lado é ligado por um barbante. A figura mostra os barbantes de uma delas.</p><p>Quantos barbantes há ao todo?</p><svg class="fig" viewBox="0 0 260 225" role="img"><circle cx="130" cy="115" r="92" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="130" y1="23" x2="42.5" y2="86.6" stroke="currentColor" stroke-width="2"/><line x1="130" y1="23" x2="42.5" y2="143.4" stroke="currentColor" stroke-width="2"/><line x1="130" y1="23" x2="75.9" y2="189.4" stroke="currentColor" stroke-width="2"/><line x1="130" y1="23" x2="130" y2="207" stroke="currentColor" stroke-width="2"/><line x1="130" y1="23" x2="184.1" y2="189.4" stroke="currentColor" stroke-width="2"/><line x1="130" y1="23" x2="217.5" y2="143.4" stroke="currentColor" stroke-width="2"/><line x1="130" y1="23" x2="217.5" y2="86.6" stroke="currentColor" stroke-width="2"/><circle cx="130" cy="23" r="7" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="75.9" cy="40.6" r="7" class="f1" stroke="currentColor" stroke-width="1.5"/><circle cx="42.5" cy="86.6" r="7" class="f1" stroke="currentColor" stroke-width="1.5"/><circle cx="42.5" cy="143.4" r="7" class="f1" stroke="currentColor" stroke-width="1.5"/><circle cx="75.9" cy="189.4" r="7" class="f1" stroke="currentColor" stroke-width="1.5"/><circle cx="130" cy="207" r="7" class="f1" stroke="currentColor" stroke-width="1.5"/><circle cx="184.1" cy="189.4" r="7" class="f1" stroke="currentColor" stroke-width="1.5"/><circle cx="217.5" cy="143.4" r="7" class="f1" stroke="currentColor" stroke-width="1.5"/><circle cx="217.5" cy="86.6" r="7" class="f1" stroke="currentColor" stroke-width="1.5"/><circle cx="184.1" cy="40.6" r="7" class="f1" stroke="currentColor" stroke-width="1.5"/></svg>',
      alternativas: ['35', '45', '70', '7'],
      correta: 0,
      resolucao: [
        'Os barbantes são as <b>diagonais</b> de um decágono (10 vértices).',
        'De cada criança saem 10 − 3 = 7 barbantes (ela não se liga a si mesma nem às 2 vizinhas).',
        '10 × 7 = 70, mas cada barbante foi contado duas vezes (uma em cada ponta): 70 ÷ 2 = 35.',
        '<span class="ok">Resposta: A) 35</span>'
      ],
      erros: {
        1: 'Quem marcou B ligou também as vizinhas: contou todos os pares (45).',
        2: 'Quem marcou C contou cada barbante duas vezes.',
        3: 'Quem marcou D contou só os barbantes de uma criança.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'g-semelhanca',
  titulo: 'Ampliação, redução e semelhança',
  anos: [8, 9],
  eixo: 'Geometria',
  descritores: ['9G5', '9G7'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Polígonos' },
  objetivo: 'Reconhecer que, numa ampliação ou redução, os ângulos se mantêm e os lados ficam proporcionais (perímetro × k, área × k²) e resolver problemas com triângulos semelhantes.',
  questoes: [
    {
      id: 'g-semelhanca-1',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>Na malha, o retângulo de 3 cm por 2 cm foi ampliado: cada lado foi multiplicado por 2.</p><p>O que aconteceu com o perímetro e com a área?</p><svg class="fig" viewBox="0 0 336 168" role="img"><line x1="12" y1="12" x2="12" y2="156" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="36" y1="12" x2="36" y2="156" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="60" y1="12" x2="60" y2="156" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="84" y1="12" x2="84" y2="156" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="108" y1="12" x2="108" y2="156" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="132" y1="12" x2="132" y2="156" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="156" y1="12" x2="156" y2="156" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="180" y1="12" x2="180" y2="156" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="204" y1="12" x2="204" y2="156" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="228" y1="12" x2="228" y2="156" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="252" y1="12" x2="252" y2="156" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="276" y1="12" x2="276" y2="156" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="300" y1="12" x2="300" y2="156" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="324" y1="12" x2="324" y2="156" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="12" x2="324" y2="12" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="36" x2="324" y2="36" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="60" x2="324" y2="60" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="84" x2="324" y2="84" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="108" x2="324" y2="108" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="132" x2="324" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="156" x2="324" y2="156" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><rect x="36" y="84" width="72" height="48" class="f1" stroke="currentColor" stroke-width="2.5"/><rect x="156" y="36" width="144" height="96" class="f2" stroke="currentColor" stroke-width="2.5"/><text x="72" y="146.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">3 cm</text><text x="24" y="108" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2</text><text x="228" y="146.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">6 cm</text><text x="312" y="84" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">4</text></svg>',
      alternativas: ['Perímetro ×2 e área ×2', 'Perímetro ×2 e área ×4', 'Perímetro ×4 e área ×4', 'Perímetro ×4 e área ×2'],
      correta: 1,
      resolucao: [
        'Original: perímetro = 3 + 2 + 3 + 2 = 10 cm; área = 3 × 2 = 6 cm².',
        'Ampliado: lados de 6 cm e 4 cm. Perímetro = 6 + 4 + 6 + 4 = 20 cm; área = 6 × 4 = 24 cm².',
        'Perímetro: 20 ÷ 10 = 2 (dobrou). Área: 24 ÷ 6 = 4 (quadruplicou). Os ângulos continuam retos.',
        'Regra: lados × <i>k</i> → perímetro × <i>k</i> e área × <i>k</i>². Na malha, cabem 4 retângulos pequenos no grande.',
        '<span class="ok">Resposta: B) Perímetro ×2 e área ×4</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que a área cresce como os lados; mas a área cresce nas duas direções: 2 × 2 = 4.',
        2: 'Quem marcou C achou que o perímetro também quadruplica; ele só dobra, como os lados.',
        3: 'Quem marcou D trocou os efeitos no perímetro e na área.'
      }
    },
    {
      id: 'g-semelhanca-2',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>No pátio da escola, uma estaca de 3 m de altura faz uma sombra de 2 m. No mesmo instante, a sombra de um poste mede 6 m.</p><p>Qual é a altura do poste?</p><svg class="fig" viewBox="0 0 310 235" role="img"><line x1="15" y1="205" x2="300" y2="205" stroke="currentColor" stroke-width="2"/><line x1="40" y1="205" x2="40" y2="145" stroke="currentColor" stroke-width="5"/><line x1="150" y1="205" x2="150" y2="25" stroke="currentColor" stroke-width="5"/><line x1="40" y1="145" x2="80" y2="205" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="150" y1="25" x2="270" y2="205" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="40" y1="205" x2="80" y2="205" stroke="currentColor" stroke-width="6" stroke-opacity="0.5"/><line x1="150" y1="205" x2="270" y2="205" stroke="currentColor" stroke-width="6" stroke-opacity="0.5"/><polyline points="40,195 50,195 50,205" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="150,193 162,193 162,205" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="34" y="175" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">3 m</text><text x="60" y="221" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">2 m</text><text x="142" y="115" font-size="18" text-anchor="end" dy=".35em" fill="currentColor">?</text><text x="210" y="221" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">6 m</text><text x="42" y="131" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">estaca</text><text x="152" y="15" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">poste</text></svg>',
      alternativas: ['4 m', '7 m', '9 m', '18 m'],
      correta: 2,
      resolucao: [
        'Os raios de sol chegam paralelos. Os dois triângulos (objeto, sombra e raio) têm os mesmos ângulos: são <b>semelhantes</b>.',
        'Em triângulos semelhantes, os lados correspondentes são proporcionais: a altura é sempre a mesma fração da sombra.',
        'A sombra do poste (6 m) é 3 vezes a sombra da estaca (2 m), pois 6 ÷ 2 = 3.',
        'Então a altura do poste também é 3 vezes a da estaca: 3 × 3 = 9 m. Em proporção: <span class="frac"><span>altura</span><span>6</span></span> = <span class="frac"><span>3</span><span>2</span></span>.',
        '<span class="ok">Resposta: C) 9 m</span>'
      ],
      erros: {
        0: 'Quem marcou A inverteu a razão: fez 6 × 2 ÷ 3.',
        1: 'Quem marcou B pensou "a altura tem 1 m a mais que a sombra" e somou, em vez de usar a proporção.',
        3: 'Quem marcou D multiplicou 3 × 6 sem dividir pela sombra da estaca.'
      }
    },
    {
      id: 'g-semelhanca-3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>O triângulo da figura tem lados de 2 cm, 3 cm e 4 cm. Ele foi ampliado na escala 3: cada lado foi multiplicado por 3.</p><p>Qual é o perímetro do triângulo ampliado?</p><svg class="fig" viewBox="0 0 280 195" role="img"><polygon points="108.8,92.4 40,165 240,165" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="64.8" y="119.6" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">2 cm</text><text x="180.8" y="117.1" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">3 cm</text><text x="140" y="181" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">4 cm</text></svg>',
      alternativas: ['27 cm', '9 cm', '18 cm', '81 cm'],
      correta: 0,
      resolucao: [
        'Lados ampliados: 2 × 3 = 6 cm, 3 × 3 = 9 cm e 4 × 3 = 12 cm.',
        'Perímetro: 6 + 9 + 12 = 27 cm. (Ou: perímetro original 9 cm × 3 = 27 cm.)',
        '<span class="ok">Resposta: A) 27 cm</span>'
      ],
      erros: {
        1: 'Quem marcou B calculou o perímetro do triângulo original.',
        2: 'Quem marcou C somou 3 a cada lado (5 + 6 + 7) em vez de multiplicar.',
        3: 'Quem marcou D multiplicou por 9, como se fosse área.'
      }
    },
    {
      id: 'g-semelhanca-4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um triângulo com ângulos de 30°, 60° e 90° foi ampliado: cada lado ficou 2 vezes maior.</p><p>Quais são os ângulos do triângulo ampliado?</p><svg class="fig" viewBox="0 0 370 210" role="img"><polygon points="25,190 120.3,190 25,135" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="150,190 340.5,190 150,80" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="35,190 35,180 25,180" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="164,190 164,176 150,176" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M 94.3,175 A 30 30 0 0 0 90.3,190" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="72" y="177.1" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">30°</text><path d="M 25,153 A 18 18 0 0 0 40.6,144" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="43" y="166.2" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">60°</text><path d="M 314.5,175 A 30 30 0 0 0 310.5,190" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="298" y="178.6" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text><path d="M 150,102 A 22 22 0 0 0 169.1,91" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="168" y="111.2" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['60°, 120° e 180°', '15°, 30° e 45°', '32°, 62° e 92°', '30°, 60° e 90°'],
      correta: 3,
      resolucao: [
        'Numa ampliação, a forma não muda, só o tamanho. Os lados são multiplicados por 2, mas os <b>ângulos continuam iguais</b>.',
        'Confira a opção A: 60° + 120° + 180° = 360°, impossível num triângulo, que soma 180°.',
        '<span class="ok">Resposta: D) 30°, 60° e 90°</span>'
      ],
      erros: {
        0: 'Quem marcou A dobrou os ângulos junto com os lados.',
        1: 'Quem marcou B dividiu os ângulos por 2.',
        2: 'Quem marcou C somou 2 a cada ângulo.'
      }
    },
    {
      id: 'g-semelhanca-5',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Os dois triângulos são semelhantes (ângulos iguais têm a mesma marca). As medidas estão em centímetros.</p><p>Qual é a medida <i>x</i>?</p><svg class="fig" viewBox="0 0 410 215" role="img"><polygon points="53,155.1 20,190 116,190" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="232.5,102.9 150,190 390,190" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M 36,190 A 16 16 0 0 0 31,178.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M 103.8,183.2 A 14 14 0 0 0 102,190" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M 98.5,180.3 A 20 20 0 0 0 96,190" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M 166,190 A 16 16 0 0 0 161,178.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M 377.8,183.2 A 14 14 0 0 0 376,190" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M 372.5,180.3 A 20 20 0 0 0 370,190" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="30.4" y="166.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">4</text><text x="88.4" y="165.6" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">6</text><text x="68" y="204" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">8</text><text x="184.3" y="139.8" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">10</text><text x="315.9" y="138" font-size="19" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="40" y="25" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['12 cm', '15 cm', '2,4 cm', '20 cm'],
      correta: 1,
      resolucao: [
        'O lado de 10 cm do triângulo grande corresponde ao lado de 4 cm do pequeno (mesma posição entre os ângulos marcados).',
        'Razão de semelhança: <i>k</i> = 10 ÷ 4 = 2,5. Todos os lados do grande são 2,5 vezes os do pequeno.',
        'O lado <i>x</i> corresponde ao lado de 6 cm: <i>x</i> = 6 × 2,5 = 15 cm.',
        '<span class="ok">Resposta: B) 15 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A viu que o lado cresceu 6 cm (de 4 para 10) e somou 6 ao lado de 6 cm; ampliação multiplica, não soma.',
        2: 'Quem marcou C inverteu a razão: fez 6 × 4 ÷ 10.',
        3: 'Quem marcou D usou o lado errado: 8 × 2,5 = 20 corresponde à base, não a x.'
      }
    },
    {
      id: 'g-semelhanca-6',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>No mapa da comunidade, um terreno quadrado foi desenhado com 5 cm de lado. Numa ampliação do mapa, esse lado passou a medir 15 cm.</p><p>A área do desenho do terreno ficou quantas vezes maior?</p><svg class="fig" viewBox="0 0 270 210" role="img"><rect x="20" y="130" width="50" height="50" class="f1" stroke="currentColor" stroke-width="2.5"/><rect x="100" y="30" width="150" height="150" class="f2" stroke="currentColor" stroke-width="2.5"/><text x="45" y="195" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">5 cm</text><text x="175" y="195" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">15 cm</text></svg>',
      alternativas: ['3 vezes', '6 vezes', '9 vezes', '27 vezes'],
      correta: 2,
      resolucao: [
        'Razão entre os lados: 15 ÷ 5 = 3.',
        'Áreas: 5 × 5 = 25 cm² e 15 × 15 = 225 cm².',
        '225 ÷ 25 = 9 = 3². A área fica multiplicada por <i>k</i>².',
        '<span class="ok">Resposta: C) 9 vezes</span>'
      ],
      erros: {
        0: 'Quem marcou A confundiu: 3 vezes é o aumento do lado, não da área.',
        1: 'Quem marcou B multiplicou a razão por 2 em vez de elevar ao quadrado.',
        3: 'Quem marcou D elevou ao cubo (3³ = 27), como se fosse volume.'
      }
    },
    {
      id: 'g-semelhanca-7',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Na figura, o segmento DE é paralelo ao lado BC. As medidas são AD = 3 cm, DB = 6 cm e DE = 4 cm.</p><p>Quanto mede BC?</p><svg class="fig" viewBox="0 0 320 245" role="img"><polygon points="107.4,48.1 40,215 280,215" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="85" y1="103.7" x2="165" y2="103.7" stroke="currentColor" stroke-width="3"/><text x="107.4" y="34.1" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="28" y="223" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="292" y="223" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="71" y="103.7" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">D</text><text x="179" y="103.7" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">E</text><text x="81.7" y="70.1" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">3</text><text x="48" y="153.5" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">6</text><text x="125" y="91.7" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">4</text><text x="160" y="231" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">?</text><text x="220" y="25" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['8 cm', '10 cm', '2 cm', '12 cm'],
      correta: 3,
      resolucao: [
        'Como DE é paralelo a BC, o triângulo ADE tem os mesmos ângulos do triângulo ABC: eles são semelhantes.',
        'O lado AD do triângulo pequeno corresponde ao lado <b>AB</b> do grande (não a DB!): AB = 3 + 6 = 9 cm.',
        'Razão: 9 ÷ 3 = 3. Logo BC = 4 × 3 = 12 cm.',
        '<span class="ok">Resposta: D) 12 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A comparou AD com DB (6 ÷ 3 = 2), mas DB não é lado do triângulo grande.',
        1: 'Quem marcou B somou 6 cm a DE, em vez de usar a proporção.',
        2: 'Quem marcou C dividiu, em vez de multiplicar, achando BC menor que DE.'
      }
    },
    {
      id: 'g-semelhanca-8',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>A foto da turma, de 20 cm por 30 cm, foi reduzida para o mural, mantendo a forma. Na cópia, o lado maior mede 12 cm.</p><p>Qual é a área da cópia?</p><svg class="fig" viewBox="0 0 310 205" role="img"><rect x="70" y="25" width="100" height="150" class="f1" stroke="currentColor" stroke-width="2.5"/><rect x="200" y="115" width="40" height="60" class="f2" stroke="currentColor" stroke-width="2.5"/><text x="120" y="190" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">20 cm</text><text x="62" y="100" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">30 cm</text><text x="220" y="190" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text><text x="248" y="145" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">12 cm</text></svg>',
      alternativas: ['96 cm²', '144 cm²', '240 cm²', '24 cm²'],
      correta: 0,
      resolucao: [
        'Razão de redução: 12 ÷ 30 = 0,4 (cada lado fica com 0,4 do tamanho).',
        'Lado menor da cópia: 20 × 0,4 = 8 cm.',
        'Área da cópia: 8 × 12 = 96 cm². Confira: área original 600 cm² × 0,4² = 600 × 0,16 = 96 cm².',
        '<span class="ok">Resposta: A) 96 cm²</span>'
      ],
      erros: {
        1: 'Quem marcou B fez 12 × 12, como se a cópia fosse quadrada.',
        2: 'Quem marcou C multiplicou a área (600 cm²) por 0,4; a área diminui por 0,4² = 0,16.',
        3: 'Quem marcou D tirou 18 cm de cada lado (30 − 18 = 12 e 20 − 18 = 2): redução multiplica, não subtrai.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'g-area-perimetro',
  titulo: 'Perímetro e área',
  anos: [6, 7, 8],
  eixo: 'Grandezas e medidas',
  descritores: ['9M2', '9M3'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Área' },
  objetivo: 'Diferenciar perímetro e área e calcular áreas de retângulos, triângulos, paralelogramos, trapézios, losangos, círculos e figuras compostas.',
  questoes: [
    {
      id: 'g-area-perimetro-1',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>A horta da escola é um retângulo de 8 m por 5 m. Ela será cercada com tela, e o coentro será plantado em toda a sua área.</p><p>Quantos metros de tela são necessários e qual é a área da horta?</p><svg class="fig" viewBox="0 0 290 180" role="img"><rect x="30" y="25" width="200" height="125" class="f3" stroke="currentColor" stroke-width="2.5"/><text x="130" y="168" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">8 m</text><text x="240" y="87.5" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">5 m</text></svg>',
      alternativas: ['13 m e 40 m²', '26 m e 40 m²', '40 m e 26 m²', '26 m e 20 m²'],
      correta: 1,
      resolucao: [
        'A tela vai no <b>contorno</b>: é o perímetro, a soma dos 4 lados.',
        'Perímetro: 8 + 5 + 8 + 5 = 26 m de tela.',
        'A plantação ocupa a <b>superfície</b>: é a área, comprimento × largura.',
        'Área: 8 × 5 = 40 m². Perímetro se mede em metros (m); área, em metros quadrados (m²).',
        '<span class="ok">Resposta: B) 26 m e 40 m²</span>'
      ],
      erros: {
        0: 'Quem marcou A somou só dois lados (8 + 5).',
        2: 'Quem marcou C trocou perímetro com área.',
        3: 'Quem marcou D dividiu a área por 2, como se faz no triângulo.'
      }
    },
    {
      id: 'g-area-perimetro-2',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>A frente de uma casa será pintada. Ela tem a forma da figura: um retângulo de 6 m por 3 m e, em cima, um triângulo de base 6 m e altura 2 m.</p><p>Qual é a área total a ser pintada?</p><svg class="fig" viewBox="0 0 280 230" role="img"><rect x="40" y="115" width="180" height="90" class="f1" stroke="currentColor" stroke-width="2.5"/><polygon points="40,115 220,115 130,55" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="130" y1="55" x2="130" y2="115" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="130,105 140,105 140,115" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="130" y="221" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">6 m</text><text x="230" y="160" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">3 m</text><text x="138" y="85" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">2 m</text></svg>',
      alternativas: ['6 m²', '18 m²', '24 m²', '30 m²'],
      correta: 2,
      resolucao: [
        'Divida a figura em partes conhecidas: um retângulo e um triângulo.',
        'Retângulo: 6 × 3 = 18 m².',
        'Triângulo: <span class="frac"><span>base × altura</span><span>2</span></span> = <span class="frac"><span>6 × 2</span><span>2</span></span> = 6 m². (O triângulo é metade de um retângulo de 6 m por 2 m.)',
        'Área total: 18 + 6 = 24 m².',
        '<span class="ok">Resposta: C) 24 m²</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou só o triângulo.',
        1: 'Quem marcou B calculou só o retângulo.',
        3: 'Quem marcou D calculou o triângulo como 6 × 2 = 12, sem dividir por 2.'
      }
    },
    {
      id: 'g-area-perimetro-3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Cada quadradinho da malha tem 1 cm de lado, ou seja, área de 1 cm².</p><p>Qual é a área da figura pintada?</p><svg class="fig" viewBox="0 0 224 224" role="img"><line x1="16" y1="16" x2="16" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="16" x2="208" y2="16" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="48" y1="16" x2="48" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="48" x2="208" y2="48" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="80" y1="16" x2="80" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="80" x2="208" y2="80" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="112" y1="16" x2="112" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="112" x2="208" y2="112" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="144" y1="16" x2="144" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="144" x2="208" y2="144" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="176" y1="16" x2="176" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="176" x2="208" y2="176" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="208" y1="16" x2="208" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="208" x2="208" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><polygon points="48,48 176,48 176,112 112,176 48,176" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg>',
      alternativas: ['14 cm²', '13 cm²', '15 cm²', '16 cm²'],
      correta: 0,
      resolucao: [
        'Conte os quadradinhos inteiros pintados: são 13.',
        'A linha inclinada corta 2 quadradinhos ao meio: 2 metades formam 1 quadradinho inteiro.',
        'Área: 13 + 1 = 14 cm².',
        '<span class="ok">Resposta: A) 14 cm²</span>'
      ],
      erros: {
        1: 'Quem marcou B não contou as duas metades.',
        2: 'Quem marcou C contou cada metade como um quadradinho inteiro.',
        3: 'Quem marcou D contou o quadrado 4 × 4 inteiro, sem tirar o canto cortado.'
      }
    },
    {
      id: 'g-area-perimetro-4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Uma pipa tem forma de losango. As varetas, que são as diagonais, medem 60 cm e 40 cm.</p><p>Qual é a área da pipa?</p><svg class="fig" viewBox="0 0 320 200" role="img"><polygon points="40,100 160,20 280,100 160,180" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="40" y1="100" x2="280" y2="100" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="160" y1="20" x2="160" y2="180" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="170,100 170,90 160,90" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="105" y="87" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">60 cm</text><text x="168" y="135" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">40 cm</text></svg>',
      alternativas: ['100 cm²', '600 cm²', '2.400 cm²', '1.200 cm²'],
      correta: 3,
      resolucao: [
        'As diagonais formam um retângulo de 60 cm por 40 cm em volta da pipa: 60 × 40 = 2.400 cm². O losango ocupa a metade dele.',
        'Área do losango: <span class="frac"><span>D × d</span><span>2</span></span> = 2.400 ÷ 2 = 1.200 cm².',
        '<span class="ok">Resposta: D) 1.200 cm²</span>'
      ],
      erros: {
        0: 'Quem marcou A somou as diagonais.',
        1: 'Quem marcou B dividiu por 4 em vez de dividir por 2.',
        2: 'Quem marcou C multiplicou as diagonais e esqueceu de dividir por 2.'
      }
    },
    {
      id: 'g-area-perimetro-5',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um terreno tem forma de paralelogramo, com base de 12 m, lado inclinado de 5 m e altura de 4 m.</p><p>Qual é a área do terreno?</p><svg class="fig" viewBox="0 0 360 210" role="img"><polygon points="30,175 270,175 330,95 90,95" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="90" y1="95" x2="90" y2="175" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="90,165 100,165 100,175" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="150" y="193" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">12 m</text><text x="308.6" y="141.5" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">5 m</text><text x="98" y="135" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">4 m</text></svg>',
      alternativas: ['24 m²', '34 m²', '48 m²', '60 m²'],
      correta: 2,
      resolucao: [
        'Recorte o triângulo de uma ponta e encaixe na outra: o paralelogramo vira um retângulo de 12 m por 4 m.',
        'Área = base × <b>altura</b> = 12 × 4 = 48 m².',
        'O lado inclinado (5 m) não é a altura: a altura é perpendicular à base.',
        '<span class="ok">Resposta: C) 48 m²</span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu por 2, como se fosse triângulo.',
        1: 'Quem marcou B calculou o perímetro (12 + 5 + 12 + 5).',
        3: 'Quem marcou D multiplicou a base pelo lado inclinado.'
      }
    },
    {
      id: 'g-area-perimetro-6',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um canteiro tem forma de trapézio, com bases de 10 m e 6 m e altura de 4 m.</p><p>Qual é a área do canteiro?</p><svg class="fig" viewBox="0 0 260 210" role="img"><polygon points="30,175 230,175 190,95 70,95" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="70" y1="95" x2="70" y2="175" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="70,165 80,165 80,175" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="130" y="193" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">10 m</text><text x="130" y="81" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">6 m</text><text x="78" y="135" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">4 m</text></svg>',
      alternativas: ['32 m²', '20 m²', '64 m²', '240 m²'],
      correta: 0,
      resolucao: [
        'Área do trapézio: <span class="frac"><span>(B + b) × h</span><span>2</span></span>. Dois trapézios iguais, um deles virado, formam um paralelogramo de base B + b.',
        '(10 + 6) × 4 = 16 × 4 = 64.',
        '64 ÷ 2 = 32 m².',
        '<span class="ok">Resposta: A) 32 m²</span>'
      ],
      erros: {
        1: 'Quem marcou B somou as três medidas.',
        2: 'Quem marcou C esqueceu de dividir por 2.',
        3: 'Quem marcou D multiplicou as três medidas.'
      }
    },
    {
      id: 'g-area-perimetro-7',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>A tampa da caixa d\'água é um círculo de raio 50 cm.</p><p>Usando π ≈ 3,14, qual é a área da tampa?</p><svg class="fig" viewBox="0 0 260 220" role="img"><circle cx="130" cy="110" r="85" class="f1" stroke="currentColor" stroke-width="2.5"/><line x1="130" y1="110" x2="215" y2="110" stroke="currentColor" stroke-width="2.5"/><circle cx="130" cy="110" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="172.5" y="96" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">50 cm</text></svg>',
      alternativas: ['157 cm²', '7.850 cm²', '314 cm²', '31.400 cm²'],
      correta: 1,
      resolucao: [
        'Área do círculo: A = π · r².',
        'r² = 50 × 50 = 2.500.',
        'A ≈ 3,14 × 2.500 = 7.850 cm² (valor aproximado, porque usamos π ≈ 3,14).',
        '<span class="ok">Resposta: B) 7.850 cm²</span>'
      ],
      erros: {
        0: 'Quem marcou A fez π × r, sem elevar o raio ao quadrado.',
        2: 'Quem marcou C calculou o comprimento da circunferência (2 · π · r = 314 cm), não a área.',
        3: 'Quem marcou D usou o diâmetro (100 cm) no lugar do raio.'
      }
    },
    {
      id: 'g-area-perimetro-8',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>O piso de uma sala retangular de 4 m por 3 m será coberto com lajotas quadradas de 50 cm de lado, sem sobras nem cortes.</p><p>Quantas lajotas serão usadas?</p><svg class="fig" viewBox="0 0 280 200" role="img"><rect x="35" y="20" width="200" height="150" class="f4" stroke="currentColor" stroke-width="2.5"/><rect x="35" y="20" width="25" height="25" class="f2" stroke="currentColor" stroke-width="2"/><text x="135" y="188" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">4 m</text><text x="245" y="95" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">3 m</text><text x="68" y="32.5" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">50 cm</text></svg>',
      alternativas: ['12', '14', '24', '48'],
      correta: 3,
      resolucao: [
        'Em metros, o lado da lajota é 50 cm = 0,5 m.',
        'No comprimento cabem 4 ÷ 0,5 = 8 lajotas; na largura, 3 ÷ 0,5 = 6 lajotas.',
        '8 × 6 = 48 lajotas. Pelas áreas: 12 m² ÷ 0,25 m² = 48.',
        '<span class="ok">Resposta: D) 48</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que cabe uma lajota por metro quadrado.',
        1: 'Quem marcou B somou 8 + 6 em vez de multiplicar.',
        2: 'Quem marcou C dividiu a área (12 m²) pelo lado da lajota (0,5 m), e não pela área dela (0,25 m²).'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'g-volume',
  titulo: 'Volume e unidades de medida',
  anos: [7, 8, 9],
  eixo: 'Grandezas e medidas',
  descritores: ['9M4', '9M1'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Volume' },
  objetivo: 'Calcular o volume de blocos, paralelepípedos, prismas e cilindros e converter unidades (m, cm, m², cm², m³, L).',
  questoes: [
    {
      id: 'g-volume-1',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>O bloco foi montado com cubinhos iguais, sem espaços vazios por dentro.</p><p>Quantos cubinhos formam o bloco?</p><svg class="fig" viewBox="0 0 240 160" role="img"><polygon points="25,140 169,140 169,68 25,68" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="25,68 169,68 215.8,41 71.8,41" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="169,140 215.8,113 215.8,41 169,68" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="61" y1="140" x2="61" y2="68" stroke="currentColor" stroke-width="1.5"/><line x1="61" y1="68" x2="107.8" y2="41" stroke="currentColor" stroke-width="1.5"/><line x1="97" y1="140" x2="97" y2="68" stroke="currentColor" stroke-width="1.5"/><line x1="97" y1="68" x2="143.8" y2="41" stroke="currentColor" stroke-width="1.5"/><line x1="133" y1="140" x2="133" y2="68" stroke="currentColor" stroke-width="1.5"/><line x1="133" y1="68" x2="179.8" y2="41" stroke="currentColor" stroke-width="1.5"/><line x1="25" y1="104" x2="169" y2="104" stroke="currentColor" stroke-width="1.5"/><line x1="169" y1="104" x2="215.8" y2="77" stroke="currentColor" stroke-width="1.5"/><line x1="40.6" y1="59" x2="184.6" y2="59" stroke="currentColor" stroke-width="1.5"/><line x1="184.6" y1="131" x2="184.6" y2="59" stroke="currentColor" stroke-width="1.5"/><line x1="56.2" y1="50" x2="200.2" y2="50" stroke="currentColor" stroke-width="1.5"/><line x1="200.2" y1="122" x2="200.2" y2="50" stroke="currentColor" stroke-width="1.5"/><line x1="25" y1="140" x2="169" y2="140" stroke="currentColor" stroke-width="2.5"/><line x1="169" y1="140" x2="169" y2="68" stroke="currentColor" stroke-width="2.5"/><line x1="169" y1="68" x2="25" y2="68" stroke="currentColor" stroke-width="2.5"/><line x1="25" y1="140" x2="25" y2="68" stroke="currentColor" stroke-width="2.5"/><line x1="215.8" y1="113" x2="215.8" y2="41" stroke="currentColor" stroke-width="2.5"/><line x1="215.8" y1="41" x2="71.8" y2="41" stroke="currentColor" stroke-width="2.5"/><line x1="169" y1="140" x2="215.8" y2="113" stroke="currentColor" stroke-width="2.5"/><line x1="169" y1="68" x2="215.8" y2="41" stroke="currentColor" stroke-width="2.5"/><line x1="25" y1="68" x2="71.8" y2="41" stroke="currentColor" stroke-width="2.5"/></svg>',
      alternativas: ['9', '12', '24', '52'],
      correta: 2,
      resolucao: [
        'Conte a camada de baixo: 4 cubinhos no comprimento e 3 na profundidade: 4 × 3 = 12 cubinhos.',
        'O bloco tem 2 camadas iguais: 12 × 2 = 24 cubinhos.',
        'Isso é o volume: comprimento × largura × altura = 4 × 3 × 2 = 24 cubinhos.',
        '<span class="ok">Resposta: C) 24</span>'
      ],
      erros: {
        0: 'Quem marcou A somou as medidas (4 + 3 + 2).',
        1: 'Quem marcou B contou só uma camada.',
        3: 'Quem marcou D contou os quadradinhos de todas as faces (isso é área, não volume).'
      }
    },
    {
      id: 'g-volume-2',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>A caixa d\'água da escola tem forma de paralelepípedo: 2 m de comprimento, 1,5 m de largura e 1 m de altura.</p><p>Quantos litros de água ela comporta quando cheia?</p><svg class="fig" viewBox="0 0 340 175" role="img"><polygon points="70,150 230,150 230,70 70,70" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="122" y1="120" x2="282" y2="120" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="122" y1="120" x2="122" y2="40" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="70" y1="150" x2="122" y2="120" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="70" y1="150" x2="230" y2="150" stroke="currentColor" stroke-width="2.5"/><line x1="230" y1="150" x2="230" y2="70" stroke="currentColor" stroke-width="2.5"/><line x1="230" y1="70" x2="70" y2="70" stroke="currentColor" stroke-width="2.5"/><line x1="70" y1="150" x2="70" y2="70" stroke="currentColor" stroke-width="2.5"/><line x1="282" y1="120" x2="282" y2="40" stroke="currentColor" stroke-width="2.5"/><line x1="282" y1="40" x2="122" y2="40" stroke="currentColor" stroke-width="2.5"/><line x1="230" y1="150" x2="282" y2="120" stroke="currentColor" stroke-width="2.5"/><line x1="230" y1="70" x2="282" y2="40" stroke="currentColor" stroke-width="2.5"/><line x1="70" y1="70" x2="122" y2="40" stroke="currentColor" stroke-width="2.5"/><text x="150" y="166" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">2 m</text><text x="62" y="110" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">1 m</text><text x="268" y="141" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">1,5 m</text></svg>',
      alternativas: ['3 L', '300 L', '30.000 L', '3.000 L'],
      correta: 3,
      resolucao: [
        'Volume do paralelepípedo = comprimento × largura × altura = 2 × 1,5 × 1 = 3 m³.',
        '1 m³ é um cubo de 10 dm × 10 dm × 10 dm, isto é, 1.000 dm³.',
        'Como 1 dm³ = 1 L, temos 1 m³ = 1.000 L.',
        '3 m³ = 3 × 1.000 = 3.000 L.',
        '<span class="ok">Resposta: D) 3.000 L</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou 3 m³ e esqueceu de converter para litros.',
        1: 'Quem marcou B usou 1 m³ = 100 L.',
        2: 'Quem marcou C usou 1 m³ = 10.000 L.'
      }
    },
    {
      id: 'g-volume-3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Uma caixinha tem forma de cubo, com 5 cm de aresta.</p><p>Qual é o volume da caixinha?</p><svg class="fig" viewBox="0 0 290 185" role="img"><polygon points="75,160 195,160 195,40 75,40" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="127" y1="130" x2="247" y2="130" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="127" y1="130" x2="127" y2="10" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="75" y1="160" x2="127" y2="130" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="75" y1="160" x2="195" y2="160" stroke="currentColor" stroke-width="2.5"/><line x1="195" y1="160" x2="195" y2="40" stroke="currentColor" stroke-width="2.5"/><line x1="195" y1="40" x2="75" y2="40" stroke="currentColor" stroke-width="2.5"/><line x1="75" y1="160" x2="75" y2="40" stroke="currentColor" stroke-width="2.5"/><line x1="247" y1="130" x2="247" y2="10" stroke="currentColor" stroke-width="2.5"/><line x1="247" y1="10" x2="127" y2="10" stroke="currentColor" stroke-width="2.5"/><line x1="195" y1="160" x2="247" y2="130" stroke="currentColor" stroke-width="2.5"/><line x1="195" y1="40" x2="247" y2="10" stroke="currentColor" stroke-width="2.5"/><line x1="75" y1="40" x2="127" y2="10" stroke="currentColor" stroke-width="2.5"/><text x="135" y="176" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">5 cm</text><text x="67" y="100" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">5 cm</text><text x="231" y="151" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">5 cm</text></svg>',
      alternativas: ['25 cm³', '125 cm³', '15 cm³', '150 cm³'],
      correta: 1,
      resolucao: [
        'Volume do cubo = aresta × aresta × aresta.',
        '5 × 5 × 5 = 125 cm³.',
        '<span class="ok">Resposta: B) 125 cm³</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a área de uma face (5 × 5).',
        2: 'Quem marcou C fez 5 × 3, em vez de 5 × 5 × 5.',
        3: 'Quem marcou D calculou a área das 6 faces (6 × 25).'
      }
    },
    {
      id: 'g-volume-4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um aquário tem forma de paralelepípedo: 40 cm de comprimento, 25 cm de largura e 30 cm de altura.</p><p>Quantos litros cabem nele? (Lembre: 1 L = 1.000 cm³.)</p><svg class="fig" viewBox="0 0 345 185" role="img"><polygon points="75,160 235,160 235,40 75,40" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="118.3" y1="135" x2="278.3" y2="135" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="118.3" y1="135" x2="118.3" y2="15" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="75" y1="160" x2="118.3" y2="135" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="75" y1="160" x2="235" y2="160" stroke="currentColor" stroke-width="2.5"/><line x1="235" y1="160" x2="235" y2="40" stroke="currentColor" stroke-width="2.5"/><line x1="235" y1="40" x2="75" y2="40" stroke="currentColor" stroke-width="2.5"/><line x1="75" y1="160" x2="75" y2="40" stroke="currentColor" stroke-width="2.5"/><line x1="278.3" y1="135" x2="278.3" y2="15" stroke="currentColor" stroke-width="2.5"/><line x1="278.3" y1="15" x2="118.3" y2="15" stroke="currentColor" stroke-width="2.5"/><line x1="235" y1="160" x2="278.3" y2="135" stroke="currentColor" stroke-width="2.5"/><line x1="235" y1="40" x2="278.3" y2="15" stroke="currentColor" stroke-width="2.5"/><line x1="75" y1="40" x2="118.3" y2="15" stroke="currentColor" stroke-width="2.5"/><text x="155" y="176" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">40 cm</text><text x="67" y="100" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">30 cm</text><text x="266.7" y="153.5" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">25 cm</text></svg>',
      alternativas: ['30 L', '3 L', '300 L', '30.000 L'],
      correta: 0,
      resolucao: [
        'Volume: 40 × 25 × 30 = 30.000 cm³.',
        '1 L = 1 dm³ = 1.000 cm³. Então 30.000 ÷ 1.000 = 30 L.',
        '<span class="ok">Resposta: A) 30 L</span>'
      ],
      erros: {
        1: 'Quem marcou B dividiu por 10.000.',
        2: 'Quem marcou C dividiu por 100.',
        3: 'Quem marcou D esqueceu de converter cm³ em litros.'
      }
    },
    {
      id: 'g-volume-5',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Azulejos quadrados de 20 cm de lado vão cobrir uma parede.</p><p>Quantos azulejos cobrem exatamente 1 m² dessa parede?</p><svg class="fig" viewBox="0 0 260 225" role="img"><rect x="30" y="20" width="180" height="180" class="f4" stroke="currentColor" stroke-width="2.5"/><rect x="30" y="20" width="36" height="36" class="f2" stroke="currentColor" stroke-width="2"/><text x="120" y="216" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">1 m</text><text x="220" y="110" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">1 m</text><text x="72" y="38" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">20 cm</text></svg>',
      alternativas: ['5', '2,5', '25', '500'],
      correta: 2,
      resolucao: [
        '1 m = 100 cm. Então 1 m² = 100 cm × 100 cm = 10.000 cm² (e não 100 cm²!).',
        'Área de um azulejo: 20 × 20 = 400 cm².',
        '10.000 ÷ 400 = 25 azulejos. (Ou: 100 ÷ 20 = 5 azulejos por fileira, e 5 fileiras: 5 × 5 = 25.)',
        '<span class="ok">Resposta: C) 25</span>'
      ],
      erros: {
        0: 'Quem marcou A contou só uma fileira (100 ÷ 20).',
        1: 'Quem marcou B usou 1 m² = 1.000 cm².',
        3: 'Quem marcou D dividiu a área de 1 m² (10.000 cm²) pelo lado do azulejo (20 cm), e não pela área dele (400 cm²).'
      }
    },
    {
      id: 'g-volume-6',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Uma barraca de acampamento tem forma de prisma de base triangular. O triângulo da frente tem base de 2 m e altura de 1,5 m. A barraca tem 3 m de comprimento.</p><p>Qual é o volume da barraca?</p><svg class="fig" viewBox="0 0 365 215" role="img"><polygon points="95,185 235,185 165,80" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="185.9" y1="132.5" x2="325.9" y2="132.5" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="185.9" y1="132.5" x2="255.9" y2="27.5" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="95" y1="185" x2="185.9" y2="132.5" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="95" y1="185" x2="235" y2="185" stroke="currentColor" stroke-width="2.5"/><line x1="235" y1="185" x2="165" y2="80" stroke="currentColor" stroke-width="2.5"/><line x1="95" y1="185" x2="165" y2="80" stroke="currentColor" stroke-width="2.5"/><line x1="325.9" y1="132.5" x2="255.9" y2="27.5" stroke="currentColor" stroke-width="2.5"/><line x1="235" y1="185" x2="325.9" y2="132.5" stroke="currentColor" stroke-width="2.5"/><line x1="165" y1="80" x2="255.9" y2="27.5" stroke="currentColor" stroke-width="2.5"/><line x1="165" y1="80" x2="74" y2="80" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="74" y1="185" x2="74" y2="80" stroke="currentColor" stroke-width="1.5"/><line x1="68" y1="185" x2="80" y2="185" stroke="currentColor" stroke-width="1.5"/><line x1="68" y1="80" x2="80" y2="80" stroke="currentColor" stroke-width="1.5"/><text x="165" y="201" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">2 m</text><text x="66" y="132.5" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">1,5 m</text><text x="292.5" y="164.8" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">3 m</text></svg>',
      alternativas: ['9 m³', '1,5 m³', '10,5 m³', '4,5 m³'],
      correta: 3,
      resolucao: [
        'Volume do prisma = área da base × comprimento. A "base" é o triângulo da frente.',
        'Área do triângulo: (2 × 1,5) ÷ 2 = 1,5 m².',
        'Volume: 1,5 × 3 = 4,5 m³.',
        '<span class="ok">Resposta: D) 4,5 m³</span>'
      ],
      erros: {
        0: 'Quem marcou A multiplicou 2 × 1,5 × 3 e esqueceu que a área do triângulo é dividida por 2.',
        1: 'Quem marcou B calculou só a área do triângulo.',
        2: 'Quem marcou C somou base e altura (2 + 1,5) e multiplicou por 3.'
      }
    },
    {
      id: 'g-volume-7',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Uma cisterna de placas tem forma de cilindro, com raio de 1,5 m e profundidade de 2 m.</p><p>Usando π ≈ 3,14, quantos litros cabem nela?</p><svg class="fig" viewBox="0 0 230 190" role="img"><path d="M 35,140 A 75 22 0 0 1 185,140" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><path d="M 35,40 L 35,140 A 75 22 0 0 0 185,140 L 185,40" class="f1" stroke="currentColor" stroke-width="2.5"/><ellipse cx="110" cy="40" rx="75" ry="22" class="f4" stroke="currentColor" stroke-width="2.5"/><line x1="110" y1="40" x2="185" y2="40" stroke="currentColor" stroke-width="2"/><circle cx="110" cy="40" r="3" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="147.5" y="52" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">1,5 m</text><text x="193" y="90" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">2 m</text></svg>',
      alternativas: ['14.130 L', '14,13 L', '9.420 L', '56.520 L'],
      correta: 0,
      resolucao: [
        'Volume do cilindro = área da base × altura = π · r² · h.',
        'Área da base: 3,14 × 1,5 × 1,5 = 3,14 × 2,25 = 7,065 m².',
        'Volume: 7,065 × 2 = 14,13 m³.',
        'Como 1 m³ = 1.000 L: 14,13 × 1.000 = 14.130 L (aproximadamente, pois π ≈ 3,14).',
        '<span class="ok">Resposta: A) 14.130 L</span>'
      ],
      erros: {
        1: 'Quem marcou B calculou 14,13 m³ e esqueceu de converter para litros.',
        2: 'Quem marcou C usou o raio sem elevar ao quadrado (3,14 × 1,5 × 2).',
        3: 'Quem marcou D usou o diâmetro (3 m) no lugar do raio.'
      }
    },
    {
      id: 'g-volume-8',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Uma caixa d\'água em forma de cubo tem 1,2 m de aresta. Ela está com água só até a metade da altura.</p><p>Quantos litros de água faltam para enchê-la?</p><svg class="fig" viewBox="0 0 335 200" role="img"><polygon points="75,175 207,175 207,109 75,109" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="207,175 264.2,142 264.2,76 207,109" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="132.2" y1="142" x2="264.2" y2="142" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="132.2" y1="142" x2="132.2" y2="10" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="75" y1="175" x2="132.2" y2="142" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="75" y1="175" x2="207" y2="175" stroke="currentColor" stroke-width="2.5"/><line x1="207" y1="175" x2="207" y2="43" stroke="currentColor" stroke-width="2.5"/><line x1="207" y1="43" x2="75" y2="43" stroke="currentColor" stroke-width="2.5"/><line x1="75" y1="175" x2="75" y2="43" stroke="currentColor" stroke-width="2.5"/><line x1="264.2" y1="142" x2="264.2" y2="10" stroke="currentColor" stroke-width="2.5"/><line x1="264.2" y1="10" x2="132.2" y2="10" stroke="currentColor" stroke-width="2.5"/><line x1="207" y1="175" x2="264.2" y2="142" stroke="currentColor" stroke-width="2.5"/><line x1="207" y1="43" x2="264.2" y2="10" stroke="currentColor" stroke-width="2.5"/><line x1="75" y1="43" x2="132.2" y2="10" stroke="currentColor" stroke-width="2.5"/><line x1="75" y1="109" x2="207" y2="109" stroke="currentColor" stroke-width="2"/><line x1="207" y1="109" x2="264.2" y2="76" stroke="currentColor" stroke-width="2"/><text x="141" y="191" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">1,2 m</text><text x="67" y="76" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">1,2 m</text><text x="245.6" y="166.5" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">1,2 m</text></svg>',
      alternativas: ['1.728 L', '864 L', '1.800 L', '86,4 L'],
      correta: 1,
      resolucao: [
        'Volume total: 1,2 × 1,2 × 1,2 = 1,44 × 1,2 = 1,728 m³.',
        'Em litros: 1,728 × 1.000 = 1.728 L.',
        'Já tem água até a metade, então falta a outra metade: 1.728 ÷ 2 = 864 L.',
        '<span class="ok">Resposta: B) 864 L</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou o volume total, sem descontar a água que já está na caixa.',
        2: 'Quem marcou C fez 1,2 × 3 = 3,6 m³ (em vez de 1,2 × 1,2 × 1,2) e depois dividiu ao meio.',
        3: 'Quem marcou D usou 1 m³ = 100 L na conversão.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'g-planificacoes',
  titulo: 'Sólidos geométricos e planificações',
  anos: [6, 7],
  eixo: 'Geometria',
  descritores: ['9G2'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Volume' },
  objetivo: 'Associar sólidos às suas planificações e contar faces, arestas e vértices, usando a relação de Euler V − A + F = 2.',
  questoes: [
    {
      id: 'g-planificacoes-1',
      tipo: 'exemplo',
      nivel: 1,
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
      id: 'g-planificacoes-2',
      tipo: 'exemplo',
      nivel: 2,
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
      id: 'g-planificacoes-3',
      tipo: 'pratica',
      nivel: 1,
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
      id: 'g-planificacoes-4',
      tipo: 'pratica',
      nivel: 1,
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
      id: 'g-planificacoes-5',
      tipo: 'pratica',
      nivel: 2,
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
      id: 'g-planificacoes-6',
      tipo: 'pratica',
      nivel: 2,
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
      id: 'g-planificacoes-7',
      tipo: 'pratica',
      nivel: 3,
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
      id: 'g-planificacoes-8',
      tipo: 'pratica',
      nivel: 3,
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
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'g-pitagoras',
  titulo: 'Teorema de Pitágoras',
  anos: [9],
  eixo: 'Geometria',
  descritores: ['9G8'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Pitágoras' },
  objetivo: 'Usar o teorema de Pitágoras (a² = b² + c², com a = hipotenusa) para calcular lados de triângulos retângulos, reconhecer triângulos retângulos e resolver problemas.',
  questoes: [
    {
      id: 'g-pitagoras-1',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, os catetos medem <i>b</i> = 8 cm e <i>c</i> = 6 cm.</p><p>Quanto mede a hipotenusa <i>a</i>?</p><svg class="fig" viewBox="0 0 300 175" role="img"><polygon points="90,150 90,30 250,150" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="103,150 103,137 90,137" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="170" y="166" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">b</tspan> = 8 cm</text><text x="76" y="90" font-size="17" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">c</tspan> = 6 cm</text><text x="177.2" y="80.4" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">a</tspan> = ?</text><text x="78" y="160" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="78" y="24" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="262" y="160" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text></svg>',
      alternativas: ['7 cm', '10 cm', '14 cm', '100 cm'],
      correta: 1,
      resolucao: [
        'A hipotenusa é o lado oposto ao ângulo reto (o maior lado). Teorema de Pitágoras: <i>a</i>² = <i>b</i>² + <i>c</i>².',
        '<i>a</i>² = 8² + 6² = 64 + 36 = 100.',
        '<i>a</i> = <span class="raiz">100</span> = 10 cm, pois 10 × 10 = 100.',
        'Confira: 10 cm é maior que os dois catetos, como deve ser.',
        '<span class="ok">Resposta: B) 10 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A fez a média dos catetos.',
        2: 'Quem marcou C somou os catetos; o caminho em linha reta é mais curto que ir pelos dois catetos.',
        3: 'Quem marcou D achou a² = 100 e esqueceu de tirar a raiz quadrada.'
      }
    },
    {
      id: 'g-pitagoras-2',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>Uma escada de 2,5 m está encostada num muro. O pé da escada está a 1,5 m do muro.</p><p>A que altura do chão a escada toca o muro?</p><svg class="fig" viewBox="0 0 290 200" role="img"><rect x="220" y="31" width="18" height="144" class="f4" stroke="currentColor" stroke-width="2"/><line x1="20" y1="175" x2="270" y2="175" stroke="currentColor" stroke-width="2"/><line x1="130" y1="175" x2="220" y2="55" stroke="currentColor" stroke-width="5"/><polyline points="220,163 208,163 208,175" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="220" y1="175" x2="220" y2="55" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><text x="175" y="191" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">1,5 m</text><text x="163" y="107" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">2,5 m</text><text x="210" y="115" font-size="19" text-anchor="end" dy=".35em" fill="currentColor">?</text><text x="229" y="19" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">muro</text></svg>',
      alternativas: ['1 m', '4 m', '2 m', '8,5 m'],
      correta: 2,
      resolucao: [
        'Muro, chão e escada formam um triângulo retângulo. A escada é a <b>hipotenusa</b>, oposta ao ângulo reto: <i>a</i> = 2,5 m.',
        'A distância de 1,5 m e a altura <i>h</i> são os catetos: 2,5² = 1,5² + <i>h</i>².',
        '6,25 = 2,25 + <i>h</i>², logo <i>h</i>² = 6,25 − 2,25 = 4.',
        '<i>h</i> = <span class="raiz">4</span> = 2 m.',
        '<span class="ok">Resposta: C) 2 m</span>'
      ],
      erros: {
        0: 'Quem marcou A subtraiu as medidas (2,5 − 1,5) sem usar Pitágoras.',
        1: 'Quem marcou B achou h² = 4 e esqueceu de tirar a raiz quadrada.',
        3: 'Quem marcou D tratou a escada como cateto (somou 6,25 + 2,25) e não tirou a raiz.'
      }
    },
    {
      id: 'g-pitagoras-3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Os catetos de um triângulo retângulo medem 8 cm e 15 cm.</p><p>Quanto mede a hipotenusa?</p><svg class="fig" viewBox="0 0 320 150" role="img"><polygon points="80,125 80,29 260,125" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="93,125 93,112 80,112" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="170" y="141" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">15 cm</text><text x="66" y="77" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">8 cm</text><text x="175.6" y="66.4" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['17 cm', '23 cm', '289 cm', '7 cm'],
      correta: 0,
      resolucao: [
        '<i>a</i>² = 8² + 15² = 64 + 225 = 289.',
        '<i>a</i> = <span class="raiz">289</span> = 17 cm, pois 17 × 17 = 289.',
        '<span class="ok">Resposta: A) 17 cm</span>'
      ],
      erros: {
        1: 'Quem marcou B somou os catetos.',
        2: 'Quem marcou C esqueceu de tirar a raiz quadrada.',
        3: 'Quem marcou D subtraiu os catetos.'
      }
    },
    {
      id: 'g-pitagoras-4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Num triângulo retângulo, a hipotenusa mede 13 cm e um dos catetos mede 5 cm.</p><p>Quanto mede o outro cateto?</p><svg class="fig" viewBox="0 0 300 120" role="img"><polygon points="80,95 80,25 248,95" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="93,95 93,82 80,82" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="164" y="111" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">?</text><text x="66" y="60" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">5 cm</text><text x="168.6" y="48.9" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">13 cm</text></svg>',
      alternativas: ['8 cm', '144 cm', '18 cm', '12 cm'],
      correta: 3,
      resolucao: [
        '13² = 5² + <i>x</i>², ou seja, 169 = 25 + <i>x</i>².',
        '<i>x</i>² = 169 − 25 = 144.',
        '<i>x</i> = <span class="raiz">144</span> = 12 cm.',
        '<span class="ok">Resposta: D) 12 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A subtraiu as medidas (13 − 5) sem elevar ao quadrado.',
        1: 'Quem marcou B esqueceu de tirar a raiz quadrada.',
        2: 'Quem marcou C somou as medidas.'
      }
    },
    {
      id: 'g-pitagoras-5',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O campinho de futebol da comunidade é um retângulo de 32 m por 24 m.</p><p>Quanto mede a diagonal, de um canto ao canto oposto?</p><svg class="fig" viewBox="0 0 300 200" role="img"><rect x="70" y="20" width="192" height="144" class="f3" stroke="currentColor" stroke-width="2.5"/><line x1="70" y1="164" x2="262" y2="20" stroke="currentColor" stroke-width="3" stroke-dasharray="6 5"/><text x="166" y="180" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">32 m</text><text x="62" y="92" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">24 m</text><text x="180" y="106" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['28 m', '56 m', '40 m', '1.600 m'],
      correta: 2,
      resolucao: [
        'A diagonal divide o retângulo em dois triângulos retângulos; ela é a hipotenusa.',
        '<i>d</i>² = 32² + 24² = 1.024 + 576 = 1.600.',
        '<i>d</i> = <span class="raiz">1.600</span> = 40 m.',
        '<span class="ok">Resposta: C) 40 m</span>'
      ],
      erros: {
        0: 'Quem marcou A fez a média dos lados.',
        1: 'Quem marcou B somou os lados (o caminho pela beirada, não pela diagonal).',
        3: 'Quem marcou D esqueceu de tirar a raiz quadrada.'
      }
    },
    {
      id: 'g-pitagoras-6',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Uma corda com 12 nós igualmente espaçados forma um triângulo de lados 3, 4 e 5: ele é retângulo, pois 5² = 3² + 4².</p><p>Com qual destas medidas também se forma um triângulo retângulo?</p><svg class="fig" viewBox="0 0 300 185" role="img"><polygon points="60,150 60,30 220,150" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="72,150 72,138 60,138" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="60" cy="150" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="100" cy="150" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="140" cy="150" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="180" cy="150" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="220" cy="150" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="188" cy="126" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="156" cy="102" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="124" cy="78" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="92" cy="54" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="60" cy="30" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="60" cy="70" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="60" cy="110" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="140" y="170" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">4</text><text x="42" y="90" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">3</text><text x="154" y="78" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">5</text></svg>',
      alternativas: ['7 cm, 24 cm e 25 cm', '4 cm, 5 cm e 6 cm', '5 cm, 6 cm e 7 cm', '2 cm, 3 cm e 4 cm'],
      correta: 0,
      resolucao: [
        'Teste <i>a</i>² = <i>b</i>² + <i>c</i>², com <i>a</i> = o maior lado.',
        'A: 25² = 625 e 7² + 24² = 49 + 576 = 625. São iguais: é retângulo!',
        'B: 6² = 36, mas 4² + 5² = 41. C: 7² = 49, mas 5² + 6² = 61. D: 4² = 16, mas 2² + 3² = 13. Nenhum desses é retângulo.',
        '<span class="ok">Resposta: A) 7 cm, 24 cm e 25 cm</span>'
      ],
      erros: {
        1: 'Quem marcou B achou parecido com 3, 4 e 5, mas 6² = 36 não é igual a 4² + 5² = 41.',
        2: 'Quem marcou C escolheu números seguidos, mas 7² = 49 não é 5² + 6² = 61.',
        3: 'Quem marcou D não testou: 4² = 16 não é 2² + 3² = 13.'
      }
    },
    {
      id: 'g-pitagoras-7',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Lucas solta pipa com 65 m de linha bem esticada. A pipa está exatamente acima de um ponto do chão que fica a 25 m dele.</p><p>A que altura está a pipa? (Desconsidere a altura de Lucas.)</p><svg class="fig" viewBox="0 0 280 215" role="img"><line x1="20" y1="185" x2="270" y2="185" stroke="currentColor" stroke-width="2"/><line x1="80" y1="185" x2="140" y2="41" stroke="currentColor" stroke-width="2.5"/><line x1="140" y1="185" x2="140" y2="41" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="140,175 130,175 130,185" fill="none" stroke="currentColor" stroke-width="1.8"/><polygon points="140,29 149,41 140,57 131,41" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="80" cy="185" r="5" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="110" y="201" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">25 m</text><text x="100" y="113" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">65 m</text><text x="150" y="113" font-size="19" text-anchor="start" dy=".35em" fill="currentColor">?</text><text x="70" y="173" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">Lucas</text></svg>',
      alternativas: ['40 m', '90 m', '3.600 m', '60 m'],
      correta: 3,
      resolucao: [
        'A linha é a hipotenusa (65 m); a distância no chão (25 m) e a altura <i>h</i> são os catetos.',
        '65² = 25² + <i>h</i>², ou seja, 4.225 = 625 + <i>h</i>².',
        '<i>h</i>² = 4.225 − 625 = 3.600, logo <i>h</i> = <span class="raiz">3.600</span> = 60 m.',
        '<span class="ok">Resposta: D) 60 m</span>'
      ],
      erros: {
        0: 'Quem marcou A subtraiu as medidas (65 − 25) sem elevar ao quadrado.',
        1: 'Quem marcou B somou as medidas.',
        2: 'Quem marcou C esqueceu de tirar a raiz quadrada.'
      }
    },
    {
      id: 'g-pitagoras-8',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>A frente de um telhado é um triângulo isósceles com base de 8 m e altura de 3 m.</p><p>Quanto mede cada lado inclinado do telhado?</p><svg class="fig" viewBox="0 0 300 180" role="img"><polygon points="150,60 30,150 270,150" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="150" y1="60" x2="150" y2="150" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="150,140 160,140 160,150" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="85.8" y1="99.4" x2="94.2" y2="110.6" stroke="currentColor" stroke-width="2"/><line x1="205.8" y1="110.6" x2="214.2" y2="99.4" stroke="currentColor" stroke-width="2"/><text x="150" y="168" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">8 m</text><text x="158" y="105" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">3 m</text><text x="79.2" y="90.6" font-size="19" text-anchor="end" dy=".35em" fill="currentColor">?</text><text x="220.8" y="90.6" font-size="19" text-anchor="start" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['7 m', '5 m', '25 m', 'cerca de 8,5 m'],
      correta: 1,
      resolucao: [
        'A altura divide o triângulo isósceles em dois triângulos retângulos iguais e corta a base ao meio: 8 ÷ 2 = 4 m.',
        'Cada lado inclinado é a hipotenusa de um deles: <i>a</i>² = 4² + 3² = 16 + 9 = 25.',
        '<i>a</i> = <span class="raiz">25</span> = 5 m.',
        '<span class="ok">Resposta: B) 5 m</span>'
      ],
      erros: {
        0: 'Quem marcou A somou 4 + 3 sem usar Pitágoras.',
        2: 'Quem marcou C esqueceu de tirar a raiz quadrada.',
        3: 'Quem marcou D usou a base inteira (8² + 3² = 73) em vez da metade.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'g-relacoes-metricas',
  titulo: 'Relações métricas no triângulo retângulo',
  anos: [9],
  eixo: 'Geometria',
  descritores: ['9G9'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Relações Métricas' },
  objetivo: 'Usar as relações h² = m·n, b² = a·n, c² = a·m, a·h = b·c e a = m + n (n = projeção de b, m = projeção de c) para calcular medidas no triângulo retângulo.',
  questoes: [
    {
      id: 'g-relacoes-metricas-1',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, a altura <i>h</i> = AH divide a hipotenusa em <i>m</i> = BH = 4 cm e <i>n</i> = HC = 9 cm.</p><p>Quanto mede a altura <i>h</i>?</p><svg class="fig" viewBox="0 0 346 202" role="img"><polygon points="118,40 30,172 316,172" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="118" y1="40" x2="118" y2="172" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="111.3,50 121.3,56.6 128,46.7" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="118,162 128,162 128,172" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="118" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="168" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="328" y="168" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="106" y="160" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="126" y="106" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">h</tspan> = ?</text><text x="74" y="188" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan> = 4</text><text x="217" y="188" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">n</tspan> = 9</text><text x="316" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['6 cm', '6,5 cm', '13 cm', '36 cm'],
      correta: 0,
      resolucao: [
        'A altura relativa à hipotenusa divide o triângulo ABC em dois triângulos menores, ABH e AHC, semelhantes a ele.',
        'Dessa semelhança vem a relação: <i>h</i>² = <i>m</i> · <i>n</i>.',
        '<i>h</i>² = 4 · 9 = 36.',
        '<i>h</i> = <span class="raiz">36</span> = 6 cm.',
        '<span class="ok">Resposta: A) 6 cm</span>'
      ],
      erros: {
        1: 'Quem marcou B fez a média de m e n.',
        2: 'Quem marcou C somou m + n: isso é a hipotenusa a, não a altura.',
        3: 'Quem marcou D achou h² = 36 e esqueceu de tirar a raiz.'
      }
    },
    {
      id: 'g-relacoes-metricas-2',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, a hipotenusa mede <i>a</i> = 25 cm e o cateto <i>c</i> = AB mede 15 cm.</p><p>Quanto mede a altura <i>h</i> relativa à hipotenusa?</p><svg class="fig" viewBox="0 0 360 246" role="img"><polygon points="138,40 30,184 330,184" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="138" y1="40" x2="138" y2="184" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="130.8,49.6 140.4,56.8 147.6,47.2" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="138,174 148,174 148,184" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="138" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="180" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="342" y="180" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="126" y="172" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="75.4" y="105.5" font-size="17" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">c</tspan> = 15</text><text x="146" y="112" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">h</tspan> = ?</text><text x="84" y="200" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan></text><text x="234" y="200" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">n</tspan></text><line x1="30" y1="220" x2="330" y2="220" stroke="currentColor" stroke-width="1.5"/><line x1="30" y1="214" x2="30" y2="226" stroke="currentColor" stroke-width="1.5"/><line x1="330" y1="214" x2="330" y2="226" stroke="currentColor" stroke-width="1.5"/><text x="180" y="235" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">a</tspan> = 25</text><text x="330" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['9 cm', '16 cm', '12 cm', '20 cm'],
      correta: 2,
      resolucao: [
        'Projeção de <i>c</i>: <i>c</i>² = <i>a</i> · <i>m</i>, então 15² = 25 · <i>m</i>, ou seja, 225 = 25<i>m</i> e <i>m</i> = 9 cm.',
        'A outra projeção: <i>n</i> = <i>a</i> − <i>m</i> = 25 − 9 = 16 cm.',
        'Altura: <i>h</i>² = <i>m</i> · <i>n</i> = 9 · 16 = 144.',
        '<i>h</i> = <span class="raiz">144</span> = 12 cm.',
        'Outro caminho: <i>b</i> = <span class="raiz">625 − 225</span> = 20 cm e <i>a</i> · <i>h</i> = <i>b</i> · <i>c</i>: 25<i>h</i> = 300, logo <i>h</i> = 12 cm.',
        '<span class="ok">Resposta: C) 12 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A parou na projeção m.',
        1: 'Quem marcou B parou na projeção n.',
        3: 'Quem marcou D calculou o outro cateto, b, e não a altura.'
      }
    },
    {
      id: 'g-relacoes-metricas-3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, a hipotenusa mede <i>a</i> = 10 cm e a projeção do cateto <i>b</i> sobre ela mede <i>n</i> = 6,4 cm.</p><p>Quanto mede o cateto <i>b</i>?</p><svg class="fig" viewBox="0 0 340 237" role="img"><polygon points="130.8,40 30,174.4 310,174.4" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="130.8" y1="40" x2="130.8" y2="174.4" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="123.6,49.6 133.2,56.8 140.4,47.2" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="130.8,164.4 140.8,164.4 140.8,174.4" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="130.8" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="170.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="322" y="170.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="118.8" y="162.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="226.9" y="98.6" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">b</tspan> = ?</text><text x="80.4" y="190.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan></text><text x="220.4" y="190.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">n</tspan> = 6,4</text><line x1="30" y1="210.4" x2="310" y2="210.4" stroke="currentColor" stroke-width="1.5"/><line x1="30" y1="204.4" x2="30" y2="216.4" stroke="currentColor" stroke-width="1.5"/><line x1="310" y1="204.4" x2="310" y2="216.4" stroke="currentColor" stroke-width="1.5"/><text x="170" y="225.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">a</tspan> = 10</text><text x="310" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['3,6 cm', '8 cm', '16,4 cm', '64 cm'],
      correta: 1,
      resolucao: [
        'Relação do cateto com a sua projeção: <i>b</i>² = <i>a</i> · <i>n</i>.',
        '<i>b</i>² = 10 · 6,4 = 64.',
        '<i>b</i> = <span class="raiz">64</span> = 8 cm.',
        '<span class="ok">Resposta: B) 8 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a outra projeção, m = 10 − 6,4.',
        2: 'Quem marcou C somou a + n.',
        3: 'Quem marcou D esqueceu de tirar a raiz quadrada.'
      }
    },
    {
      id: 'g-relacoes-metricas-4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, os catetos medem <i>b</i> = 8 cm e <i>c</i> = 6 cm, e a hipotenusa mede <i>a</i> = 10 cm.</p><p>Quanto mede a altura <i>h</i>?</p><svg class="fig" viewBox="0 0 340 237" role="img"><polygon points="130.8,40 30,174.4 310,174.4" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="130.8" y1="40" x2="130.8" y2="174.4" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="123.6,49.6 133.2,56.8 140.4,47.2" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="130.8,164.4 140.8,164.4 140.8,174.4" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="130.8" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="170.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="322" y="170.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="118.8" y="162.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="71.8" y="100.7" font-size="17" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">c</tspan> = 6</text><text x="226.9" y="98.6" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">b</tspan> = 8</text><text x="138.8" y="107.2" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">h</tspan> = ?</text><line x1="30" y1="210.4" x2="310" y2="210.4" stroke="currentColor" stroke-width="1.5"/><line x1="30" y1="204.4" x2="30" y2="216.4" stroke="currentColor" stroke-width="1.5"/><line x1="310" y1="204.4" x2="310" y2="216.4" stroke="currentColor" stroke-width="1.5"/><text x="170" y="225.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">a</tspan> = 10</text><text x="310" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['7 cm', '24 cm', '48 cm', '4,8 cm'],
      correta: 3,
      resolucao: [
        'A área do triângulo pode ser calculada de dois jeitos: <span class="frac"><span><i>b</i> · <i>c</i></span><span>2</span></span> ou <span class="frac"><span><i>a</i> · <i>h</i></span><span>2</span></span>. Daí vem <i>a</i> · <i>h</i> = <i>b</i> · <i>c</i>.',
        '10 · <i>h</i> = 8 · 6 = 48.',
        '<i>h</i> = 48 ÷ 10 = 4,8 cm.',
        '<span class="ok">Resposta: D) 4,8 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A fez a média dos catetos.',
        1: 'Quem marcou B calculou a área do triângulo (24 cm²), não a altura.',
        2: 'Quem marcou C esqueceu de dividir por a = 10.'
      }
    },
    {
      id: 'g-relacoes-metricas-5',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, a altura AH divide a hipotenusa em <i>m</i> = BH = 1,8 cm e <i>n</i> = HC = 3,2 cm.</p><p>Quanto mede o cateto <i>c</i> = AB?</p><svg class="fig" viewBox="0 0 340 205" role="img"><polygon points="130.8,40 30,174.4 310,174.4" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="130.8" y1="40" x2="130.8" y2="174.4" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="123.6,49.6 133.2,56.8 140.4,47.2" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="130.8,164.4 140.8,164.4 140.8,174.4" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="130.8" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="170.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="322" y="170.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="118.8" y="162.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="71.8" y="100.7" font-size="17" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">c</tspan> = ?</text><text x="80.4" y="190.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan> = 1,8</text><text x="220.4" y="190.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">n</tspan> = 3,2</text><text x="310" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['2,4 cm', '3 cm', '4 cm', '9 cm'],
      correta: 1,
      resolucao: [
        'Hipotenusa: <i>a</i> = <i>m</i> + <i>n</i> = 1,8 + 3,2 = 5 cm.',
        'A projeção de <i>c</i> é <i>m</i>, o pedaço da hipotenusa vizinho a ele: <i>c</i>² = <i>a</i> · <i>m</i> = 5 · 1,8 = 9.',
        '<i>c</i> = <span class="raiz">9</span> = 3 cm.',
        '<span class="ok">Resposta: B) 3 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a altura (h² = m · n), não o cateto.',
        2: 'Quem marcou C usou a projeção n, que pertence ao cateto b.',
        3: 'Quem marcou D esqueceu de tirar a raiz quadrada.'
      }
    },
    {
      id: 'g-relacoes-metricas-6',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, a altura relativa à hipotenusa mede <i>h</i> = 24 cm e a projeção <i>m</i> = BH mede 18 cm.</p><p>Quanto mede a hipotenusa <i>a</i>?</p><svg class="fig" viewBox="0 0 360 246" role="img"><polygon points="138,40 30,184 330,184" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="138" y1="40" x2="138" y2="184" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="130.8,49.6 140.4,56.8 147.6,47.2" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="138,174 148,174 148,184" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="138" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="180" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="342" y="180" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="126" y="172" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="146" y="112" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">h</tspan> = 24</text><text x="84" y="200" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan> = 18</text><text x="234" y="200" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">n</tspan></text><line x1="30" y1="220" x2="330" y2="220" stroke="currentColor" stroke-width="1.5"/><line x1="30" y1="214" x2="30" y2="226" stroke="currentColor" stroke-width="1.5"/><line x1="330" y1="214" x2="330" y2="226" stroke="currentColor" stroke-width="1.5"/><text x="180" y="235" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">a</tspan> = ?</text><text x="330" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['30 cm', '32 cm', '42 cm', '50 cm'],
      correta: 3,
      resolucao: [
        '<i>h</i>² = <i>m</i> · <i>n</i>: 24² = 18 · <i>n</i>, ou seja, 576 = 18<i>n</i>.',
        '<i>n</i> = 576 ÷ 18 = 32 cm.',
        '<i>a</i> = <i>m</i> + <i>n</i> = 18 + 32 = 50 cm.',
        '<span class="ok">Resposta: D) 50 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou o cateto c (Pitágoras no triângulo ABH), não a hipotenusa.',
        1: 'Quem marcou B achou n = 32 e esqueceu de somar m.',
        2: 'Quem marcou C somou h + m.'
      }
    },
    {
      id: 'g-relacoes-metricas-7',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Do topo de um mastro vertical de 6 m saem dois cabos esticados até o chão, formando um <b>ângulo reto</b> entre si. Um cabo chega ao chão a 3 m do pé do mastro.</p><p>A que distância do pé do mastro chega o outro cabo?</p><svg class="fig" viewBox="0 0 360 180" role="img"><line x1="10" y1="150" x2="355" y2="150" stroke="currentColor" stroke-width="2"/><polygon points="90,30 30,150 330,150" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="90" y1="30" x2="90" y2="150" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="84.6,40.7 95.4,46.1 100.7,35.4" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="90,140 100,140 100,150" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="98" y="90" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">6 m</text><text x="60" y="166" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">3 m</text><text x="210" y="166" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['2 m', '9 m', '12 m', '18 m'],
      correta: 2,
      resolucao: [
        'Os dois cabos e o chão formam um triângulo retângulo, com o ângulo reto no topo do mastro. O mastro é a altura relativa à hipotenusa (o chão entre os cabos).',
        'As distâncias no chão são as projeções: <i>m</i> = 3 m e <i>n</i> = ?. Relação: <i>h</i>² = <i>m</i> · <i>n</i>.',
        '6² = 3 · <i>n</i>, ou seja, 36 = 3<i>n</i> e <i>n</i> = 12 m.',
        '<span class="ok">Resposta: C) 12 m</span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu 6 por 3.',
        1: 'Quem marcou B somou 6 + 3.',
        3: 'Quem marcou D multiplicou 6 × 3 sem elevar a altura ao quadrado.'
      }
    },
    {
      id: 'g-relacoes-metricas-8',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Os catetos de um triângulo retângulo medem <i>b</i> = 12 cm e <i>c</i> = 9 cm.</p><p>Quanto mede a altura <i>h</i> relativa à hipotenusa?</p><svg class="fig" viewBox="0 0 360 214" role="img"><polygon points="138,40 30,184 330,184" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="138" y1="40" x2="138" y2="184" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="130.8,49.6 140.4,56.8 147.6,47.2" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="138,174 148,174 148,184" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="138" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="180" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="342" y="180" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="126" y="172" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="75.4" y="105.5" font-size="17" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">c</tspan> = 9</text><text x="240.5" y="103.4" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">b</tspan> = 12</text><text x="146" y="112" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">h</tspan> = ?</text><text x="330" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['7,2 cm', '10,5 cm', '15 cm', '54 cm'],
      correta: 0,
      resolucao: [
        'Primeiro a hipotenusa, por Pitágoras: <i>a</i>² = 12² + 9² = 144 + 81 = 225, logo <i>a</i> = 15 cm.',
        'Depois: <i>a</i> · <i>h</i> = <i>b</i> · <i>c</i>, ou seja, 15 · <i>h</i> = 12 · 9 = 108.',
        '<i>h</i> = 108 ÷ 15 = 7,2 cm.',
        '<span class="ok">Resposta: A) 7,2 cm</span>'
      ],
      erros: {
        1: 'Quem marcou B fez a média dos catetos.',
        2: 'Quem marcou C calculou a hipotenusa e parou aí.',
        3: 'Quem marcou D calculou a área do triângulo (54 cm²).'
      }
    }
  ]
});
