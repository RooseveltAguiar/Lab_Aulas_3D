// Listas de exercícios — Fase 3b, grupo g7-medidas: uma lista por descritor (9M1, 9M2, 9M3, 9M4, 9N12), 25 questões cada.
// Arquivo GERADO por revisao/fontes-listas/gerar-g7-medidas.js (as figuras SVG são calculadas a partir
// das medidas de cada questão, em escala). Se editar à mão, rode depois:
//   node revisao/testes-listas/verificar-g7-medidas.js && node revisao/testes-listas/validar.js --fase3b trabalho/js/listas/g7-medidas.js
(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9m1',
  titulo: 'Unidades de medida',
  anos: [6, 7, 8, 9],
  eixo: 'Grandezas e medidas',
  descritores: ['9M1'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Volume' },
  objetivo: 'Resolver problemas que envolvem relações entre unidades de medida de comprimento, massa, capacidade, tempo, área (m² e cm²) e volume (1 dm³ = 1 L).',
  questoes: [
    {
      id: 'd-9m1-01',
      descritor: '9M1',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>Ana mora a <b>1,2 km</b> da escola. Ela vai e volta a pé todos os dias.</p><p>Quantos metros Ana caminha por dia, só nesse trajeto?</p>',
      alternativas: ['1.200 m', '2.400 m', '240 m', '2,4 m'],
      correta: 1,
      resolucao: [
        'Ida e volta: 1,2 km + 1,2 km = 2,4 km.',
        'Cada quilômetro tem 1.000 metros: 1 km = 1.000 m.',
        'De km para m, multiplicamos por 1.000: 2,4 × 1.000 = 2.400 m.',
        'Na escada das unidades (km, hm, dam, m), descemos 3 degraus: a vírgula anda 3 casas para a direita.',
        '<span class="ok">Resposta: B) 2.400 m</span>'
      ],
      erros: {
        0: 'Quem marcou A contou só a ida.',
        2: 'Quem marcou C usou 1 km = 100 m.',
        3: 'Quem marcou D achou o total em quilômetros (2,4 km), mas não converteu para metros.'
      }
    },
    {
      id: 'd-9m1-02',
      descritor: '9M1',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>O ônibus escolar sai da comunidade às <b>6 h 45 min</b> e chega à escola às <b>7 h 20 min</b>.</p><p>Quanto tempo dura a viagem?</p>',
      alternativas: ['1 h 25 min', '75 min', '35 min', '25 min'],
      correta: 2,
      resolucao: [
        'Uma hora tem 60 minutos; por isso não dá para subtrair como se fossem números decimais.',
        'De 6 h 45 min até 7 h faltam 15 min.',
        'De 7 h até 7 h 20 min são mais 20 min.',
        'Duração: 15 + 20 = 35 min.',
        '<span class="ok">Resposta: C) 35 min</span>'
      ],
      erros: {
        0: 'Quem marcou A subtraiu as horas (7 − 6) e depois os minutos ao contrário (45 − 20).',
        1: 'Quem marcou B fez a conta como se fossem números decimais (7,20 − 6,45 = 0,75). Mas 1 hora tem 60 minutos, e não 100.',
        3: 'Quem marcou D fez só 45 − 20.'
      }
    },
    {
      id: 'd-9m1-03',
      descritor: '9M1',
      tipo: 'exemplo',
      nivel: 3,
      enunciado: '<p>A figura mostra <b>1 m²</b> dividido em quadradinhos de 10 cm de lado.</p><p>Uma cartolina tem <b>0,6 m²</b> de área. Quantos centímetros quadrados (cm²) ela tem?</p><svg class="fig" viewBox="0 0 300 245" role="img"><rect x="50" y="15" width="200" height="200" class="f4" stroke="currentColor" stroke-width="2.5"/><line x1="70" y1="15" x2="70" y2="215" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="50" y1="35" x2="250" y2="35" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="90" y1="15" x2="90" y2="215" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="50" y1="55" x2="250" y2="55" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="110" y1="15" x2="110" y2="215" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="50" y1="75" x2="250" y2="75" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="130" y1="15" x2="130" y2="215" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="50" y1="95" x2="250" y2="95" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="150" y1="15" x2="150" y2="215" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="50" y1="115" x2="250" y2="115" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="170" y1="15" x2="170" y2="215" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="50" y1="135" x2="250" y2="135" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="190" y1="15" x2="190" y2="215" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="50" y1="155" x2="250" y2="155" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="210" y1="15" x2="210" y2="215" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="50" y1="175" x2="250" y2="175" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="230" y1="15" x2="230" y2="215" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="50" y1="195" x2="250" y2="195" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><rect x="50" y="15" width="20" height="20" class="f2" stroke="currentColor" stroke-width="2"/><text x="150" y="233" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">1 m = 100 cm</text><text x="260" y="115" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">1 m</text></svg>',
      alternativas: ['60 cm²', '600 cm²', '0,006 cm²', '6.000 cm²'],
      correta: 3,
      resolucao: [
        '1 m = 100 cm. Um quadrado de 1 m de lado tem 100 cm por 100 cm.',
        'Então 1 m² = 100 × 100 = 10.000 cm². Na figura: são 10 × 10 = 100 quadradinhos, cada um com 10 × 10 = 100 cm²; e 100 × 100 cm² = 10.000 cm².',
        'De m² para cm², multiplicamos por 10.000: 0,6 × 10.000 = 6.000 cm².',
        '<span class="ok">Resposta: D) 6.000 cm²</span>'
      ],
      erros: {
        0: 'Quem marcou A usou 1 m² = 100 cm², como se fosse 1 m = 100 cm.',
        1: 'Quem marcou B usou 1 m² = 1.000 cm².',
        2: 'Quem marcou C dividiu por 100 em vez de multiplicar.'
      }
    },
    {
      id: 'd-9m1-04',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Seu José vai vender um saco de feijão na feira e quer anotar quanto o saco "pesa".</p><p>Que unidade de medida ele deve usar?</p>',
      alternativas: ['Quilograma (kg)', 'Litro (L)', 'Metro (m)', 'Metro quadrado (m²)'],
      correta: 0,
      resolucao: [
        '"Quanto pesa" é a <b>massa</b> do saco.',
        'Unidades de massa: grama (g), quilograma (kg), tonelada (t). O litro mede capacidade; o metro, comprimento; o metro quadrado, área.',
        '<span class="ok">Resposta: A) Quilograma (kg)</span>'
      ],
      erros: {
        1: 'Quem marcou B confundiu massa com capacidade. O litro mede quanto cabe num recipiente.',
        2: 'Quem marcou C escolheu uma unidade de comprimento.',
        3: 'Quem marcou D escolheu uma unidade de área.'
      }
    },
    {
      id: 'd-9m1-05',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um cano de PVC mede <b>2,35 m</b>. Quantos centímetros ele mede?</p>',
      alternativas: ['23,5 cm', '0,235 cm', '235 cm', '2.350 cm'],
      correta: 2,
      resolucao: [
        '1 m = 100 cm.',
        'De m para cm, multiplicamos por 100: 2,35 × 100 = 235 cm (a vírgula anda 2 casas para a direita).',
        '<span class="ok">Resposta: C) 235 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A multiplicou por 10. Mas 1 m = 100 cm.',
        1: 'Quem marcou B dividiu por 10 em vez de multiplicar por 100.',
        3: 'Quem marcou D multiplicou por 1.000 (isso seria de metros para milímetros).'
      }
    },
    {
      id: 'd-9m1-06',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Na balança da feira, uma melancia marcou <b>4.500 g</b>. Quantos quilogramas tem a melancia?</p>',
      alternativas: ['4,5 kg', '45 kg', '450 kg', '4.500.000 kg'],
      correta: 0,
      resolucao: [
        '1 kg = 1.000 g.',
        'De g para kg, dividimos por 1.000: 4.500 ÷ 1.000 = 4,5 kg.',
        '<span class="ok">Resposta: A) 4,5 kg</span>'
      ],
      erros: {
        1: 'Quem marcou B dividiu por 100. Mas 1 kg = 1.000 g.',
        2: 'Quem marcou C dividiu por 10.',
        3: 'Quem marcou D multiplicou por 1.000 em vez de dividir.'
      }
    },
    {
      id: 'd-9m1-07',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Uma garrafa tem <b>2 L</b> de suco. O suco será servido em copos de <b>250 mL</b>, todos cheios.</p><p>Quantos copos serão servidos?</p>',
      alternativas: ['4', '125', '80', '8'],
      correta: 3,
      resolucao: [
        '1 L = 1.000 mL; então 2 L = 2.000 mL.',
        'Copos: 2.000 ÷ 250 = 8.',
        '<span class="ok">Resposta: D) 8</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou só para 1 L de suco.',
        1: 'Quem marcou B dividiu 250 por 2, sem converter litros em mililitros.',
        2: 'Quem marcou C usou 1 L = 10.000 mL.'
      }
    },
    {
      id: 'd-9m1-08',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um filme dura <b>135 minutos</b>. Quanto tempo é isso em horas e minutos?</p>',
      alternativas: ['2 h 25 min', '2 h 15 min', '1 h 35 min', '1,35 h'],
      correta: 1,
      resolucao: [
        '1 h = 60 min. Em 135 min cabem 2 horas inteiras: 2 × 60 = 120 min.',
        'Sobram 135 − 120 = 15 min. Então 135 min = 2 h 15 min.',
        '<span class="ok">Resposta: B) 2 h 15 min</span>'
      ],
      erros: {
        0: 'Quem marcou A fez 135 ÷ 60 = 2,25 e leu 0,25 hora como 25 minutos. Mas 0,25 h = 15 min.',
        2: 'Quem marcou C pensou que 1 hora tem 100 minutos.',
        3: 'Quem marcou D escreveu os 135 minutos como 1,35 hora.'
      }
    },
    {
      id: 'd-9m1-09',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A gincana da escola durou <b>2,5 horas</b>. Quantos minutos durou a gincana?</p>',
      alternativas: ['250 min', '125 min', '150 min', '120 min'],
      correta: 2,
      resolucao: [
        '2,5 h = 2 h + 0,5 h. Meia hora (0,5 h) são 30 minutos.',
        'Em minutos: 2,5 × 60 = 150 min (120 min + 30 min).',
        '<span class="ok">Resposta: C) 150 min</span>'
      ],
      erros: {
        0: 'Quem marcou A pensou que 1 hora tem 100 minutos.',
        1: 'Quem marcou B leu 2,5 h como 2 h 5 min.',
        3: 'Quem marcou D contou só as 2 horas inteiras e esqueceu a meia hora.'
      }
    },
    {
      id: 'd-9m1-10',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um pacote de biscoito tem <b>200 g</b>. Quantos pacotes são necessários para juntar <b>1 kg</b> de biscoito?</p>',
      alternativas: ['50', '0,5', '4', '5'],
      correta: 3,
      resolucao: [
        '1 kg = 1.000 g.',
        '1.000 ÷ 200 = 5 pacotes. Confira: 5 × 200 g = 1.000 g = 1 kg.',
        '<span class="ok">Resposta: D) 5</span>'
      ],
      erros: {
        0: 'Quem marcou A usou 1 kg = 10.000 g.',
        1: 'Quem marcou B usou 1 kg = 100 g.',
        2: 'Quem marcou C contou errado: 4 pacotes dão só 800 g.'
      }
    },
    {
      id: 'd-9m1-11',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>O lápis foi colocado ao lado da régua, com a ponta de trás no zero.</p><p>Qual é o comprimento do lápis em milímetros?</p><svg class="fig" viewBox="0 0 480 130" role="img"><rect x="20" y="72" width="430" height="46" class="f4" stroke="currentColor" stroke-width="2"/><line x1="35" y1="72" x2="35" y2="90" stroke="currentColor" stroke-width="1.2"/><line x1="40" y1="72" x2="40" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="45" y1="72" x2="45" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="50" y1="72" x2="50" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="55" y1="72" x2="55" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="60" y1="72" x2="60" y2="84" stroke="currentColor" stroke-width="1.2"/><line x1="65" y1="72" x2="65" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="70" y1="72" x2="70" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="75" y1="72" x2="75" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="80" y1="72" x2="80" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="85" y1="72" x2="85" y2="90" stroke="currentColor" stroke-width="1.2"/><line x1="90" y1="72" x2="90" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="95" y1="72" x2="95" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="100" y1="72" x2="100" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="105" y1="72" x2="105" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="110" y1="72" x2="110" y2="84" stroke="currentColor" stroke-width="1.2"/><line x1="115" y1="72" x2="115" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="120" y1="72" x2="120" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="125" y1="72" x2="125" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="130" y1="72" x2="130" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="135" y1="72" x2="135" y2="90" stroke="currentColor" stroke-width="1.2"/><line x1="140" y1="72" x2="140" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="145" y1="72" x2="145" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="150" y1="72" x2="150" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="155" y1="72" x2="155" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="160" y1="72" x2="160" y2="84" stroke="currentColor" stroke-width="1.2"/><line x1="165" y1="72" x2="165" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="170" y1="72" x2="170" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="175" y1="72" x2="175" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="180" y1="72" x2="180" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="185" y1="72" x2="185" y2="90" stroke="currentColor" stroke-width="1.2"/><line x1="190" y1="72" x2="190" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="195" y1="72" x2="195" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="200" y1="72" x2="200" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="205" y1="72" x2="205" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="210" y1="72" x2="210" y2="84" stroke="currentColor" stroke-width="1.2"/><line x1="215" y1="72" x2="215" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="220" y1="72" x2="220" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="225" y1="72" x2="225" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="230" y1="72" x2="230" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="235" y1="72" x2="235" y2="90" stroke="currentColor" stroke-width="1.2"/><line x1="240" y1="72" x2="240" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="245" y1="72" x2="245" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="250" y1="72" x2="250" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="255" y1="72" x2="255" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="260" y1="72" x2="260" y2="84" stroke="currentColor" stroke-width="1.2"/><line x1="265" y1="72" x2="265" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="270" y1="72" x2="270" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="275" y1="72" x2="275" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="280" y1="72" x2="280" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="285" y1="72" x2="285" y2="90" stroke="currentColor" stroke-width="1.2"/><line x1="290" y1="72" x2="290" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="295" y1="72" x2="295" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="300" y1="72" x2="300" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="305" y1="72" x2="305" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="310" y1="72" x2="310" y2="84" stroke="currentColor" stroke-width="1.2"/><line x1="315" y1="72" x2="315" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="320" y1="72" x2="320" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="325" y1="72" x2="325" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="330" y1="72" x2="330" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="335" y1="72" x2="335" y2="90" stroke="currentColor" stroke-width="1.2"/><line x1="340" y1="72" x2="340" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="345" y1="72" x2="345" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="350" y1="72" x2="350" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="355" y1="72" x2="355" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="360" y1="72" x2="360" y2="84" stroke="currentColor" stroke-width="1.2"/><line x1="365" y1="72" x2="365" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="370" y1="72" x2="370" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="375" y1="72" x2="375" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="380" y1="72" x2="380" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="385" y1="72" x2="385" y2="90" stroke="currentColor" stroke-width="1.2"/><line x1="390" y1="72" x2="390" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="395" y1="72" x2="395" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="400" y1="72" x2="400" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="405" y1="72" x2="405" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="410" y1="72" x2="410" y2="84" stroke="currentColor" stroke-width="1.2"/><line x1="415" y1="72" x2="415" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="420" y1="72" x2="420" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="425" y1="72" x2="425" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="430" y1="72" x2="430" y2="79" stroke="currentColor" stroke-width="1.2"/><line x1="435" y1="72" x2="435" y2="90" stroke="currentColor" stroke-width="1.2"/><text x="35" y="103" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">0</text><text x="85" y="103" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">1</text><text x="135" y="103" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2</text><text x="185" y="103" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">3</text><text x="235" y="103" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">4</text><text x="285" y="103" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">5</text><text x="335" y="103" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">6</text><text x="385" y="103" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">7</text><text x="435" y="103" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">8</text><text x="455" y="103" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">cm</text><rect x="35" y="38" width="205" height="24" class="f2" stroke="currentColor" stroke-width="2.5"/><polygon points="240,38 270,50 240,62" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg>',
      alternativas: ['4,7 mm', '47 mm', '407 mm', '470 mm'],
      correta: 1,
      resolucao: [
        'Na régua, o lápis vai até o 4 e mais 7 tracinhos de milímetro: 4,7 cm.',
        '1 cm = 10 mm. Então 4,7 cm = 4,7 × 10 = 47 mm.',
        '<span class="ok">Resposta: B) 47 mm</span>'
      ],
      erros: {
        0: 'Quem marcou A não converteu: 4,7 é a medida em centímetros.',
        2: 'Quem marcou C juntou os algarismos de "4 cm e 7 mm". Mas 4 cm = 40 mm.',
        3: 'Quem marcou D multiplicou por 100. Mas 1 cm = 10 mm.'
      }
    },
    {
      id: 'd-9m1-12',
      descritor: '9M1',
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
      id: 'd-9m1-13',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A tabela mostra a massa de alguns produtos da roça de Dona Maria.</p><table><tr><th>Produto</th><th>Massa</th></tr><tr><td>Saco de milho</td><td>0,06 t</td></tr><tr><td>Caixa de tomate</td><td>25.000 g</td></tr><tr><td>Saca de feijão</td><td>55 kg</td></tr><tr><td>Saco de abóbora</td><td>58.000 g</td></tr></table><p>Qual produto tem a maior massa?</p>',
      alternativas: ['Saco de milho', 'Caixa de tomate', 'Saca de feijão', 'Saco de abóbora'],
      correta: 0,
      resolucao: [
        'Para comparar, passe tudo para a mesma unidade, o quilograma: 1 kg = 1.000 g e 1 t = 1.000 kg.',
        'Milho: 0,06 × 1.000 = 60 kg. Tomate: 25.000 ÷ 1.000 = 25 kg. Feijão: 55 kg. Abóbora: 58.000 ÷ 1.000 = 58 kg.',
        'A maior massa é 60 kg: o saco de milho.',
        '<span class="ok">Resposta: A) Saco de milho</span>'
      ],
      erros: {
        1: 'Quem marcou B usou 1 kg = 100 g (assim 25.000 g pareceria 250 kg).',
        2: 'Quem marcou C usou 1 t = 100 kg (assim 0,06 t pareceria 6 kg).',
        3: 'Quem marcou D comparou só os números escritos (58.000 é o maior), sem passar para a mesma unidade.'
      }
    },
    {
      id: 'd-9m1-14',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um jogo de futebol tem dois tempos de <b>45 min</b> e um intervalo de <b>15 min</b>. A final do campeonato da escola começou às <b>15 h 30 min</b>.</p><p>Sem acréscimos, a que horas o jogo terminou?</p>',
      alternativas: ['17 h', '16 h 35 min', '16 h 30 min', '17 h 15 min'],
      correta: 3,
      resolucao: [
        'Duração total: 45 + 15 + 45 = 105 min = 60 min + 45 min = 1 h 45 min.',
        '15 h 30 min + 1 h 45 min = 16 h 75 min.',
        'Como 75 min = 1 h 15 min, o jogo terminou às 17 h 15 min.',
        '<span class="ok">Resposta: D) 17 h 15 min</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu o intervalo.',
        1: 'Quem marcou B somou 105 min como se fosse 1 h 05 min. Mas 105 min = 1 h 45 min.',
        2: 'Quem marcou C contou só o primeiro tempo e o intervalo.'
      }
    },
    {
      id: 'd-9m1-15',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Na feira, Dona Socorro comprou <b>3 pacotes de café de 250 g</b> e <b>1,5 kg de feijão</b>.</p><p>Qual é a massa total das compras, em quilogramas?</p>',
      alternativas: ['751,5 kg', '2,25 kg', '1,75 kg', '9 kg'],
      correta: 1,
      resolucao: [
        'Café: 3 × 250 g = 750 g.',
        'Em quilogramas: 750 ÷ 1.000 = 0,75 kg.',
        'Total: 0,75 + 1,5 = 2,25 kg.',
        '<span class="ok">Resposta: B) 2,25 kg</span>'
      ],
      erros: {
        0: 'Quem marcou A somou 750 com 1,5 sem converter gramas em quilogramas.',
        2: 'Quem marcou C contou só um pacote de café.',
        3: 'Quem marcou D achou que 750 g = 7,5 kg. Mas 750 g = 0,75 kg.'
      }
    },
    {
      id: 'd-9m1-16',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um carro-pipa levou <b>8.000 L</b> de água para a cisterna da escola.</p><p>Quantos metros cúbicos (m³) de água ele levou?</p>',
      alternativas: ['8 m³', '80 m³', '800 m³', '8.000.000 m³'],
      correta: 0,
      resolucao: [
        '1 dm³ = 1 L. E 1 m³ = 10 dm × 10 dm × 10 dm = 1.000 dm³ = 1.000 L.',
        'De litros para m³, dividimos por 1.000: 8.000 ÷ 1.000 = 8 m³.',
        '<span class="ok">Resposta: A) 8 m³</span>'
      ],
      erros: {
        1: 'Quem marcou B dividiu por 100.',
        2: 'Quem marcou C dividiu por 10.',
        3: 'Quem marcou D multiplicou por 1.000 em vez de dividir.'
      }
    },
    {
      id: 'd-9m1-17',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um campo de futebol oficial mede <b>105 m</b> por <b>68 m</b>.</p><p>Sabendo que 1 hectare (ha) = 10.000 m², qual é a área do campo em hectares?</p>',
      alternativas: ['7,14 ha', '71,4 ha', '0,714 ha', '714 ha'],
      correta: 2,
      resolucao: [
        'Área do campo: 105 × 68 = 7.140 m².',
        'Cada hectare tem 10.000 m²: 7.140 ÷ 10.000 = 0,714 ha.',
        'Ou seja, um campo oficial ocupa um pouco menos de 1 hectare.',
        '<span class="ok">Resposta: C) 0,714 ha</span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu 7.140 m² por 1.000.',
        1: 'Quem marcou B dividiu 7.140 m² por 100.',
        3: 'Quem marcou D dividiu 7.140 m² por 10.'
      }
    },
    {
      id: 'd-9m1-18',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Para enfeitar a quadrilha, Júlia vai fazer <b>12 laços</b>. Cada laço gasta <b>35 cm</b> de fita.</p><p>Quantos metros de fita ela vai usar?</p>',
      alternativas: ['42 m', '420 m', '0,42 m', '4,2 m'],
      correta: 3,
      resolucao: [
        'Fita: 12 × 35 = 420 cm.',
        '1 m = 100 cm. Então 420 cm = 420 ÷ 100 = 4,2 m.',
        '<span class="ok">Resposta: D) 4,2 m</span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu por 10. Mas 1 m = 100 cm.',
        1: 'Quem marcou B esqueceu de converter: 420 é a medida em centímetros.',
        2: 'Quem marcou C dividiu por 1.000.'
      }
    },
    {
      id: 'd-9m1-19',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A pista de atletismo da cidade tem <b>400 m</b> por volta. No treino, Marta correu <b>2,5 km</b>.</p><p>Quantas voltas ela deu na pista?</p>',
      alternativas: ['62,5 voltas', '6,25 voltas', '160 voltas', '1.000 voltas'],
      correta: 1,
      resolucao: [
        'Mesma unidade: 2,5 km = 2,5 × 1.000 = 2.500 m.',
        'Voltas: 2.500 ÷ 400 = 6,25. São 6 voltas completas e mais um quarto de volta (100 m).',
        '<span class="ok">Resposta: B) 6,25 voltas</span>'
      ],
      erros: {
        0: 'Quem marcou A usou 1 km = 10.000 m.',
        2: 'Quem marcou C dividiu 400 por 2,5, sem converter km em m.',
        3: 'Quem marcou D multiplicou 2,5 por 400.'
      }
    },
    {
      id: 'd-9m1-20',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>No mercadinho, o feijão é vendido em pacote de <b>500 g</b> por <b>R$ 4,50</b> ou em pacote de <b>2 kg</b> por <b>R$ 17,00</b>.</p><p>Qual pacote sai mais barato por quilograma, e quanto mais barato?</p>',
      alternativas: [
        'O de 500 g, R$ 12,50 mais barato',
        'O de 2 kg, R$ 1,00 mais barato por quilo',
        'O de 2 kg, R$ 0,50 mais barato por quilo',
        'Os dois custam o mesmo por quilo'
      ],
      correta: 2,
      resolucao: [
        'Mesma unidade: 500 g = 0,5 kg. Então 1 kg são 2 pacotes de 500 g: 2 × 4,50 = R$ 9,00 o quilo.',
        'Pacote de 2 kg: 17,00 ÷ 2 = R$ 8,50 o quilo.',
        'O de 2 kg sai mais barato: 9,00 − 8,50 = R$ 0,50 a menos por quilo.',
        '<span class="ok">Resposta: C) O de 2 kg, R$ 0,50 mais barato por quilo</span>'
      ],
      erros: {
        0: 'Quem marcou A comparou só os preços dos pacotes (17,00 − 4,50), que têm massas diferentes.',
        1: 'Quem marcou B comparou 4 pacotes de 500 g (R$ 18,00) com o de 2 kg. Essa diferença de R$ 1,00 é para 2 kg; por quilo, é a metade.',
        3: 'Quem marcou D não calculou o preço de 1 kg em cada pacote.'
      }
    },
    {
      id: 'd-9m1-21',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Uma folha de papel retangular mede <b>30 cm</b> por <b>20 cm</b>.</p><p>Qual é a área dessa folha em metros quadrados?</p>',
      alternativas: ['0,06 m²', '6 m²', '0,6 m²', '600 m²'],
      correta: 0,
      resolucao: [
        'Área em cm²: 30 × 20 = 600 cm².',
        '1 m² = 100 cm × 100 cm = 10.000 cm². Então 600 cm² = 600 ÷ 10.000 = 0,06 m².',
        'Outro jeito: 30 cm = 0,3 m e 20 cm = 0,2 m; 0,3 × 0,2 = 0,06 m².',
        '<span class="ok">Resposta: A) 0,06 m²</span>'
      ],
      erros: {
        1: 'Quem marcou B dividiu 600 cm² por 100. Mas 1 m² = 10.000 cm².',
        2: 'Quem marcou C dividiu 600 cm² por 1.000.',
        3: 'Quem marcou D não converteu: 600 é a área em cm².'
      }
    },
    {
      id: 'd-9m1-22',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Lucas estuda <b>1 h 40 min</b> por dia, de segunda a sexta-feira.</p><p>Quanto tempo ele estuda por semana?</p>',
      alternativas: ['7 h', '8 h 33 min', '5 h 40 min', '8 h 20 min'],
      correta: 3,
      resolucao: [
        '1 h 40 min = 60 + 40 = 100 min por dia.',
        'De segunda a sexta são 5 dias: 5 × 100 = 500 min.',
        '500 min = 480 min + 20 min = 8 h 20 min (porque 8 × 60 = 480).',
        '<span class="ok">Resposta: D) 8 h 20 min</span>'
      ],
      erros: {
        0: 'Quem marcou A trocou 1 h 40 min por 1,4 h. Mas 40 min não é 0,4 h.',
        1: 'Quem marcou B fez 500 ÷ 60 = 8,33... e leu 0,33 hora como 33 minutos.',
        2: 'Quem marcou C multiplicou só a hora por 5 e esqueceu os minutos.'
      }
    },
    {
      id: 'd-9m1-23',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Uma torneira pingando desperdiça <b>30 mL</b> de água por minuto.</p><p>Quantos litros ela desperdiça em <b>1 dia</b>?</p>',
      alternativas: ['1,8 L', '43,2 L', '4,32 L', '432 L'],
      correta: 1,
      resolucao: [
        '1 dia = 24 h, e cada hora tem 60 min: 24 × 60 = 1.440 min.',
        'Desperdício: 30 × 1.440 = 43.200 mL.',
        '1 L = 1.000 mL: 43.200 ÷ 1.000 = 43,2 L.',
        '<span class="ok">Resposta: B) 43,2 L</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou só 1 hora (30 × 60 = 1.800 mL).',
        2: 'Quem marcou C dividiu 43.200 mL por 10.000.',
        3: 'Quem marcou D dividiu 43.200 mL por 100.'
      }
    },
    {
      id: 'd-9m1-24',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Uma folha de papel tem <b>0,1 mm</b> de espessura. Um pacote tem <b>500 folhas</b> empilhadas.</p><p>Qual é a altura da pilha, em centímetros?</p>',
      alternativas: ['5 cm', '50 cm', '0,5 cm', '500 cm'],
      correta: 0,
      resolucao: [
        'Altura em milímetros: 500 × 0,1 = 50 mm.',
        '1 cm = 10 mm: 50 ÷ 10 = 5 cm.',
        '<span class="ok">Resposta: A) 5 cm</span>'
      ],
      erros: {
        1: 'Quem marcou B não converteu: 50 é a altura em milímetros.',
        2: 'Quem marcou C dividiu 50 mm por 100. Mas 1 cm = 10 mm.',
        3: 'Quem marcou D contou cada folha como se tivesse 1 cm.'
      }
    },
    {
      id: 'd-9m1-25',
      descritor: '9M1',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Um caminhão pode levar no máximo <b>2,5 t</b>. Ele já está com <b>40 sacos de 50 kg</b>.</p><p>Quantos sacos de <b>25 kg</b> ainda cabem, sem passar do limite?</p>',
      alternativas: ['100', '60', '20', '10'],
      correta: 2,
      resolucao: [
        '2,5 t = 2,5 × 1.000 = 2.500 kg.',
        'Já tem 40 × 50 = 2.000 kg. Sobram 2.500 − 2.000 = 500 kg.',
        'Sacos de 25 kg: 500 ÷ 25 = 20.',
        '<span class="ok">Resposta: C) 20</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu a carga que já está no caminhão (2.500 ÷ 25).',
        1: 'Quem marcou B fez 100 − 40, misturando sacos de 50 kg com sacos de 25 kg.',
        3: 'Quem marcou D dividiu os 500 kg que sobram por 50, e não por 25.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9m2',
  titulo: 'Perímetro e comprimento da circunferência',
  anos: [6, 7, 8, 9],
  eixo: 'Grandezas e medidas',
  descritores: ['9M2'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Área' },
  objetivo: 'Resolver problemas que envolvem o perímetro de figuras planas, inclusive figuras compostas e desenhadas em malha, e o comprimento da circunferência (C = 2 · π · r, com π ≈ 3,14).',
  questoes: [
    {
      id: 'd-9m2-01',
      descritor: '9M2',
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
      id: 'd-9m2-02',
      descritor: '9M2',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>O piso de uma varanda tem a forma da figura. Todos os cantos são ângulos retos, e dois lados estão sem a medida escrita.</p><p>Qual é o perímetro da varanda?</p><svg class="fig" viewBox="0 0 300 215" role="img"><polygon points="50,190 250,190 250,90 170,90 170,30 50,30" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="150" y="206" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">10 m</text><text x="259.6" y="140" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">5 m</text><text x="110" y="14" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">6 m</text><text x="40.4" y="110" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">8 m</text></svg>',
      alternativas: ['36 m', '29 m', '68 m', '33 m'],
      correta: 0,
      resolucao: [
        'Perímetro é a soma de <b>todos</b> os lados, inclusive os que estão sem a medida escrita.',
        'Lado horizontal que falta: 10 − 6 = 4 m. Lado vertical que falta: 8 − 5 = 3 m.',
        'Perímetro: 10 + 5 + 4 + 3 + 6 + 8 = 36 m.',
        'Repare: dá o mesmo que o perímetro do retângulo de 10 m por 8 m, 2 × (10 + 8) = 36 m.',
        '<span class="ok">Resposta: A) 36 m</span>'
      ],
      erros: {
        1: 'Quem marcou B somou só os lados que têm a medida escrita.',
        2: 'Quem marcou C calculou a área (68 m²), e não o perímetro.',
        3: 'Quem marcou D esqueceu um dos lados sem medida (o de 3 m).'
      }
    },
    {
      id: 'd-9m2-03',
      descritor: '9M2',
      tipo: 'exemplo',
      nivel: 3,
      enunciado: '<p>A roda de uma bicicleta tem <b>70 cm de diâmetro</b>.</p><p>Usando π ≈ 3,14, quantos metros a bicicleta anda enquanto a roda dá <b>100 voltas</b>?</p><svg class="fig" viewBox="0 0 260 210" role="img"><circle cx="130" cy="105" r="70" class="f4" stroke="currentColor" stroke-width="2.5"/><line x1="60" y1="105" x2="200" y2="105" stroke="currentColor" stroke-width="2.5"/><circle cx="130" cy="105" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="130" y="91" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">70 cm</text></svg>',
      alternativas: ['439,6 m', '109,9 m', '219,8 m', '21,98 m'],
      correta: 2,
      resolucao: [
        'Em uma volta, a bicicleta anda o comprimento da circunferência da roda: C = 2 · π · r = π · d.',
        'C ≈ 3,14 × 70 = 219,8 cm em cada volta.',
        'Em 100 voltas: 219,8 × 100 = 21.980 cm.',
        '1 m = 100 cm: 21.980 ÷ 100 = 219,8 m.',
        '<span class="ok">Resposta: C) 219,8 m</span>'
      ],
      erros: {
        0: 'Quem marcou A usou o diâmetro no lugar do raio (2 · π · 70).',
        1: 'Quem marcou B fez π · r, esquecendo o 2 (3,14 × 35 = 109,9 cm por volta).',
        3: 'Quem marcou D dividiu 21.980 cm por 1.000. Mas 1 m = 100 cm.'
      }
    },
    {
      id: 'd-9m2-04',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Qual é o perímetro de um quadrado com <b>7 cm</b> de lado?</p><svg class="fig" viewBox="0 0 220 195" role="img"><polygon points="40,160 180,160 180,20 40,20" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="110" y1="167" x2="110" y2="153" stroke="currentColor" stroke-width="2"/><line x1="187" y1="90" x2="173" y2="90" stroke="currentColor" stroke-width="2"/><line x1="110" y1="13" x2="110" y2="27" stroke="currentColor" stroke-width="2"/><line x1="33" y1="90" x2="47" y2="90" stroke="currentColor" stroke-width="2"/><text x="110" y="180" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">7 cm</text></svg>',
      alternativas: ['14 cm', '49 cm', '21 cm', '28 cm'],
      correta: 3,
      resolucao: [
        'O quadrado tem 4 lados iguais.',
        'Perímetro: 7 + 7 + 7 + 7 = 4 × 7 = 28 cm.',
        '<span class="ok">Resposta: D) 28 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A somou só dois lados.',
        1: 'Quem marcou B fez 7 × 7, que é a área (49 cm²).',
        2: 'Quem marcou C somou só três lados.'
      }
    },
    {
      id: 'd-9m2-05',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Qual é o perímetro do triângulo da figura?</p><svg class="fig" viewBox="0 0 320 195" role="img"><polygon points="40,165 264,165 171.3,60.1" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="152" y="181" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">8 cm</text><text x="99.6" y="105.1" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">6 cm</text><text x="224.8" y="106.2" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">5 cm</text></svg>',
      alternativas: ['13 cm', '19 cm', '240 cm', '24 cm'],
      correta: 1,
      resolucao: [
        'Perímetro é a medida do contorno: a soma dos 3 lados.',
        '5 + 6 + 8 = 19 cm.',
        '<span class="ok">Resposta: B) 19 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A somou só dois lados (5 + 8).',
        2: 'Quem marcou C multiplicou os lados em vez de somar.',
        3: 'Quem marcou D fez 8 × 6 ÷ 2, como se fosse calcular a área.'
      }
    },
    {
      id: 'd-9m2-06',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Na malha, cada quadradinho tem <b>1 cm</b> de lado.</p><p>Qual é o perímetro da figura pintada?</p><svg class="fig" viewBox="0 0 256 224" role="img"><line x1="16" y1="16" x2="16" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="48" y1="16" x2="48" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="80" y1="16" x2="80" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="112" y1="16" x2="112" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="144" y1="16" x2="144" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="176" y1="16" x2="176" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="208" y1="16" x2="208" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="240" y1="16" x2="240" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="16" x2="240" y2="16" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="48" x2="240" y2="48" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="80" x2="240" y2="80" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="112" x2="240" y2="112" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="144" x2="240" y2="144" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="176" x2="240" y2="176" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="208" x2="240" y2="208" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><polygon points="48,176 144,176 144,144 208,144 208,48 112,48 112,80 48,80" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg>',
      alternativas: ['18 cm', '16 cm', '14 cm', '12 cm'],
      correta: 0,
      resolucao: [
        'Ande pelo contorno contando os lados de quadradinho: 3 + 1 + 2 + 3 + 3 + 1 + 2 + 3.',
        'Perímetro: 18 cm.',
        '<span class="ok">Resposta: A) 18 cm</span>'
      ],
      erros: {
        1: 'Quem marcou B contou os quadradinhos de dentro: isso é a área (16 cm²).',
        2: 'Quem marcou C esqueceu os dois lados de 2 cm dos "degraus".',
        3: 'Quem marcou D contou só os lados de 3 cm.'
      }
    },
    {
      id: 'd-9m2-07',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A figura é um hexágono regular com <b>5 cm</b> de lado.</p><p>Qual é o perímetro do hexágono?</p><svg class="fig" viewBox="0 0 260 200" role="img"><polygon points="165,155.6 200,95 165,34.4 95,34.4 60,95 95,155.6" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="188.6" y1="128.8" x2="176.4" y2="121.8" stroke="currentColor" stroke-width="2"/><line x1="188.6" y1="61.2" x2="176.4" y2="68.2" stroke="currentColor" stroke-width="2"/><line x1="130" y1="27.4" x2="130" y2="41.4" stroke="currentColor" stroke-width="2"/><line x1="71.4" y1="61.2" x2="83.6" y2="68.2" stroke="currentColor" stroke-width="2"/><line x1="71.4" y1="128.8" x2="83.6" y2="121.8" stroke="currentColor" stroke-width="2"/><line x1="130" y1="162.6" x2="130" y2="148.6" stroke="currentColor" stroke-width="2"/><text x="67.1" y="131.3" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">5 cm</text></svg>',
      alternativas: ['25 cm', '40 cm', '30 cm', '11 cm'],
      correta: 2,
      resolucao: [
        'O hexágono tem 6 lados; "regular" quer dizer que todos os lados são iguais.',
        'Perímetro: 6 × 5 = 30 cm.',
        '<span class="ok">Resposta: C) 30 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A contou 5 lados. O hexágono tem 6 lados.',
        1: 'Quem marcou B contou 8 lados, como no octógono.',
        3: 'Quem marcou D somou 5 + 6.'
      }
    },
    {
      id: 'd-9m2-08',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>O campo de futebol da comunidade é um retângulo de <b>40 m</b> por <b>20 m</b>. No aquecimento, Joaquim deu <b>2 voltas</b> correndo em volta do campo.</p><p>Quantos metros ele correu?</p>',
      alternativas: ['120 m', '60 m', '1.600 m', '240 m'],
      correta: 3,
      resolucao: [
        'Uma volta é o perímetro do campo: 40 + 20 + 40 + 20 = 120 m.',
        'Duas voltas: 2 × 120 = 240 m.',
        '<span class="ok">Resposta: D) 240 m</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou só 1 volta.',
        1: 'Quem marcou B somou só dois lados (40 + 20), uma vez.',
        2: 'Quem marcou C fez 40 × 20 × 2, usando a área do campo.'
      }
    },
    {
      id: 'd-9m2-09',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A professora vai colar uma fita colorida em toda a borda do mural da sala.</p><p>Para saber quanto de fita comprar, ela precisa calcular:</p>',
      alternativas: ['o perímetro do mural', 'a área do mural', 'o volume do mural', 'a diagonal do mural'],
      correta: 0,
      resolucao: [
        'A fita vai na <b>borda</b>, ou seja, no contorno do mural.',
        'A medida do contorno de uma figura plana é o perímetro.',
        '<span class="ok">Resposta: A) o perímetro do mural</span>'
      ],
      erros: {
        1: 'Quem marcou B confundiu contorno com superfície. A área serviria para cobrir o mural todo.',
        2: 'Quem marcou C volume é o espaço ocupado por um sólido.',
        3: 'Quem marcou D a diagonal atravessa o mural de um canto ao outro; não é a borda.'
      }
    },
    {
      id: 'd-9m2-10',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um quadrado tem perímetro de <b>36 cm</b>. Quanto mede cada lado?</p>',
      alternativas: ['6 cm', '9 cm', '18 cm', '144 cm'],
      correta: 1,
      resolucao: [
        'O perímetro do quadrado é a soma de 4 lados iguais: 4 × lado = 36.',
        'Lado: 36 ÷ 4 = 9 cm.',
        '<span class="ok">Resposta: B) 9 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a raiz de 36, como se 36 fosse a área.',
        2: 'Quem marcou C dividiu por 2. O quadrado tem 4 lados.',
        3: 'Quem marcou D multiplicou por 4 em vez de dividir.'
      }
    },
    {
      id: 'd-9m2-11',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A tampa de uma panela é um círculo de <b>10 cm de raio</b>.</p><p>Usando π ≈ 3,14, qual é o comprimento da borda da tampa?</p><svg class="fig" viewBox="0 0 240 210" role="img"><circle cx="120" cy="105" r="80" class="f4" stroke="currentColor" stroke-width="2.5"/><line x1="120" y1="105" x2="200" y2="105" stroke="currentColor" stroke-width="2.5"/><circle cx="120" cy="105" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="160" y="91" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">10 cm</text></svg>',
      alternativas: ['31,4 cm', '314 cm', '62,8 cm', '125,6 cm'],
      correta: 2,
      resolucao: [
        'A borda é a circunferência: C = 2 · π · r.',
        'C ≈ 2 × 3,14 × 10 = 62,8 cm.',
        '<span class="ok">Resposta: C) 62,8 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A fez π · r, esquecendo o 2.',
        1: 'Quem marcou B calculou π · r², que é a área (314 cm²).',
        3: 'Quem marcou D usou o diâmetro (20 cm) no lugar do raio.'
      }
    },
    {
      id: 'd-9m2-12',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um curral retangular de <b>12 m</b> por <b>8 m</b> será cercado com <b>3 voltas</b> de arame farpado.</p><p>Quantos metros de arame serão gastos?</p>',
      alternativas: ['40 m', '60 m', '288 m', '120 m'],
      correta: 3,
      resolucao: [
        'Uma volta de arame é o perímetro: 2 × (12 + 8) = 2 × 20 = 40 m.',
        'Três voltas: 3 × 40 = 120 m.',
        '<span class="ok">Resposta: D) 120 m</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou só 1 volta.',
        1: 'Quem marcou B fez 3 × (12 + 8), somando só dois lados em cada volta.',
        2: 'Quem marcou C multiplicou a área (96 m²) por 3.'
      }
    },
    {
      id: 'd-9m2-13',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um quadro retangular mede <b>1,2 m</b> por <b>80 cm</b>. Qual é o perímetro do quadro, em centímetros?</p>',
      alternativas: ['400 cm', '162,4 cm', '200 cm', '9.600 cm'],
      correta: 0,
      resolucao: [
        'Mesma unidade: 1,2 m = 120 cm.',
        'Perímetro: 2 × (120 + 80) = 2 × 200 = 400 cm.',
        '<span class="ok">Resposta: A) 400 cm</span>'
      ],
      erros: {
        1: 'Quem marcou B somou 1,2 com 80 sem converter metros em centímetros.',
        2: 'Quem marcou C somou só dois lados (120 + 80).',
        3: 'Quem marcou D fez 120 × 80, que é a área em cm².'
      }
    },
    {
      id: 'd-9m2-14',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um terreno retangular tem perímetro de <b>50 m</b>. O comprimento mede <b>15 m</b>.</p><p>Quanto mede a largura?</p>',
      alternativas: ['35 m', '10 m', '20 m', '17,5 m'],
      correta: 1,
      resolucao: [
        'O contorno tem 2 comprimentos e 2 larguras: 15 + 15 + (as 2 larguras) = 50.',
        'As duas larguras juntas: 50 − 30 = 20 m.',
        'Cada largura: 20 ÷ 2 = 10 m.',
        '<span class="ok">Resposta: B) 10 m</span>'
      ],
      erros: {
        0: 'Quem marcou A fez 50 − 15, tirando só um comprimento.',
        2: 'Quem marcou C fez 50 − 15 − 15 = 20, mas esqueceu de dividir por 2 (são duas larguras).',
        3: 'Quem marcou D fez (50 − 15) ÷ 2, tirando só um comprimento.'
      }
    },
    {
      id: 'd-9m2-15',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Na malha, cada quadradinho tem 1 cm de lado.</p><p>Qual das figuras tem o <b>maior perímetro</b>?</p><svg class="fig" viewBox="0 0 450 135" role="img"><g><rect x="22" y="20" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/><rect x="48" y="20" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/><rect x="22" y="46" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/><rect x="48" y="46" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/></g><text x="48" y="120" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">I</text><g><rect x="104" y="20" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/><rect x="130" y="20" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/><rect x="156" y="20" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/><rect x="182" y="20" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/></g><text x="156" y="120" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">II</text><g><rect x="262" y="20" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/><rect x="236" y="46" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/><rect x="262" y="46" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/><rect x="288" y="46" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/><rect x="262" y="72" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/></g><text x="275" y="120" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">III</text><g><rect x="346" y="20" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/><rect x="372" y="20" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/><rect x="398" y="20" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/><rect x="346" y="46" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/><rect x="372" y="46" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/><rect x="398" y="46" width="26" height="26" class="f1" stroke="currentColor" stroke-width="2"/></g><text x="385" y="120" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">IV</text></svg>',
      alternativas: ['Figura I', 'Figura II', 'Figura III', 'Figura IV'],
      correta: 2,
      resolucao: [
        'Conte os lados de quadradinho que ficam no contorno de cada figura.',
        'I: 8 cm. II: 10 cm. III: 12 cm. IV: 10 cm.',
        'A figura III tem o maior perímetro, mesmo tendo menos quadradinhos que a IV.',
        '<span class="ok">Resposta: C) Figura III</span>'
      ],
      erros: {
        0: 'Quem marcou A escolheu a figura I, que tem o menor contorno (8 cm).',
        1: 'Quem marcou B achou que a figura mais comprida tem o maior contorno. A figura II tem 10 cm.',
        3: 'Quem marcou D escolheu a figura com mais quadradinhos (maior área). Mas área e perímetro são medidas diferentes: a IV tem 10 cm de contorno.'
      }
    },
    {
      id: 'd-9m2-16',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um triângulo isósceles tem perímetro de <b>36 cm</b>. A base mede <b>10 cm</b>.</p><p>Quanto mede cada um dos outros dois lados, que são iguais?</p>',
      alternativas: ['26 cm', '12 cm', '18 cm', '13 cm'],
      correta: 3,
      resolucao: [
        'Os dois lados iguais juntos medem 36 − 10 = 26 cm.',
        'Cada um: 26 ÷ 2 = 13 cm. Confira: 13 + 13 + 10 = 36.',
        '<span class="ok">Resposta: D) 13 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A achou a soma dos dois lados iguais e esqueceu de dividir por 2.',
        1: 'Quem marcou B dividiu 36 por 3, como se o triângulo fosse equilátero.',
        2: 'Quem marcou C dividiu 36 por 2.'
      }
    },
    {
      id: 'd-9m2-17',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A borda de uma mesa redonda mede <b>314 cm</b>. Usando π ≈ 3,14, qual é o diâmetro da mesa?</p>',
      alternativas: ['100 cm', '50 cm', '200 cm', '10 cm'],
      correta: 0,
      resolucao: [
        'Comprimento da circunferência: C = π · d (ou 2 · π · r).',
        '314 = 3,14 × d; então d = 314 ÷ 3,14 = 100 cm.',
        '<span class="ok">Resposta: A) 100 cm</span>'
      ],
      erros: {
        1: 'Quem marcou B achou o raio, e não o diâmetro.',
        2: 'Quem marcou C dividiu 314 por 3,14 e ainda multiplicou por 2.',
        3: 'Quem marcou D usou a fórmula da área (π · r² = 314), que dá r = 10 cm.'
      }
    },
    {
      id: 'd-9m2-18',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O comprimento e a largura de um retângulo foram dobrados, isto é, ficaram duas vezes maiores.</p><p>O que acontece com o perímetro?</p>',
      alternativas: ['Fica 4 vezes maior', 'Fica 2 vezes maior', 'Aumenta só 2 cm', 'Não muda'],
      correta: 1,
      resolucao: [
        'Exemplo: um retângulo de 5 cm por 3 cm tem perímetro 2 × (5 + 3) = 16 cm.',
        'Dobrando os lados: 10 cm por 6 cm, perímetro 2 × (10 + 6) = 32 cm = 2 × 16.',
        'Com quaisquer medidas, cada lado dobra; então a soma dos lados também dobra.',
        '<span class="ok">Resposta: B) Fica 2 vezes maior</span>'
      ],
      erros: {
        0: 'Quem marcou A confundiu com a área, que é que fica 4 vezes maior.',
        2: 'Quem marcou C somou 2 em vez de multiplicar por 2.',
        3: 'Quem marcou D achou que o formato igual garante o mesmo contorno.'
      }
    },
    {
      id: 'd-9m2-19',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A figura é formada por um quadrado de <b>6 cm</b> de lado e um triângulo equilátero apoiado sobre ele.</p><p>Qual é o perímetro da figura?</p><svg class="fig" viewBox="0 0 220 300" role="img"><polygon points="44,268 176,268 176,136 44,136" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="44,136 176,136 110,21.7" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="110" y1="275" x2="110" y2="261" stroke="currentColor" stroke-width="2"/><line x1="183" y1="202" x2="169" y2="202" stroke="currentColor" stroke-width="2"/><line x1="149.1" y1="75.3" x2="136.9" y2="82.3" stroke="currentColor" stroke-width="2"/><line x1="70.9" y1="75.3" x2="83.1" y2="82.3" stroke="currentColor" stroke-width="2"/><line x1="37" y1="202" x2="51" y2="202" stroke="currentColor" stroke-width="2"/><text x="110" y="288" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">6 cm</text></svg>',
      alternativas: ['42 cm', '36 cm', '30 cm', '24 cm'],
      correta: 2,
      resolucao: [
        'O contorno da figura tem 5 lados: 3 do quadrado e 2 do triângulo. O lado comum fica por dentro e não conta.',
        'O triângulo equilátero tem os 3 lados iguais ao lado do quadrado: todos os 5 lados medem 6 cm.',
        'Perímetro: 5 × 6 = 30 cm.',
        '<span class="ok">Resposta: C) 30 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A somou o perímetro do quadrado (24 cm) com o do triângulo (18 cm), contando duas vezes o lado de dentro.',
        1: 'Quem marcou B contou o lado de dentro, que não faz parte do contorno.',
        3: 'Quem marcou D calculou só o perímetro do quadrado.'
      }
    },
    {
      id: 'd-9m2-20',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Um canteiro tem a forma de um quadrado de <b>4 m</b> de lado com um semicírculo em um dos lados, como na figura.</p><p>Usando π ≈ 3,14, qual é o perímetro do canteiro?</p><svg class="fig" viewBox="0 0 305 210" role="img"><path d="M 45,20 L 205,20 A 80 80 0 0 1 205,180 L 45,180 Z" class="f3" stroke="currentColor" stroke-width="2.5"/><line x1="205" y1="20" x2="205" y2="180" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><text x="125" y="198" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">4 m</text><text x="37" y="100" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">4 m</text></svg>',
      alternativas: ['18,28 m', '22,28 m', '24,56 m', '28,56 m'],
      correta: 0,
      resolucao: [
        'O contorno tem 3 lados do quadrado e meia circunferência. O lado tracejado fica por dentro e não conta.',
        'Os 3 lados: 3 × 4 = 12 m.',
        'O semicírculo tem diâmetro 4 m (raio 2 m). Meia circunferência: (2 × 3,14 × 2) ÷ 2 = 6,28 m.',
        'Perímetro: 12 + 6,28 = 18,28 m.',
        '<span class="ok">Resposta: A) 18,28 m</span>'
      ],
      erros: {
        1: 'Quem marcou B contou também o lado tracejado, que fica por dentro.',
        2: 'Quem marcou C usou a circunferência inteira (12,56 m) no lugar da metade.',
        3: 'Quem marcou D contou os 4 lados do quadrado e a circunferência inteira.'
      }
    },
    {
      id: 'd-9m2-21',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>A quadra da escola é um retângulo de <b>28 m</b> por <b>15 m</b>. Para a festa junina, vão pendurar uma bandeirinha a cada <b>50 cm</b> em todo o contorno da quadra, começando num canto.</p><p>Quantas bandeirinhas serão necessárias?</p>',
      alternativas: ['86', '840', '173', '172'],
      correta: 3,
      resolucao: [
        'Contorno da quadra (perímetro): 2 × (28 + 15) = 2 × 43 = 86 m.',
        'Em cada metro cabem 2 espaços de 50 cm: 86 × 2 = 172 espaços.',
        'No contorno fechado, cada espaço começa numa bandeirinha e a volta termina na primeira: são 172 bandeirinhas.',
        '<span class="ok">Resposta: D) 172</span>'
      ],
      erros: {
        0: 'Quem marcou A pôs uma bandeirinha por metro (86 m de contorno).',
        1: 'Quem marcou B usou a área (420 m²) no lugar do perímetro.',
        2: 'Quem marcou C somou 1, como se fosse uma linha aberta. No contorno fechado, a última bandeirinha cairia em cima da primeira.'
      }
    },
    {
      id: 'd-9m2-22',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Uma pista de corrida tem duas retas de <b>100 m</b> e duas curvas em forma de semicírculo, com <b>60 m</b> de diâmetro, como na figura.</p><p>Usando π ≈ 3,14, qual é o comprimento de uma volta?</p><svg class="fig" viewBox="0 0 370 170" role="img"><path d="M 90,30 L 290,30 A 60 60 0 0 1 290,150 L 90,150 A 60 60 0 0 1 90,30 Z" class="f3" stroke="currentColor" stroke-width="2.5"/><line x1="290" y1="30" x2="290" y2="150" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><text x="282" y="90" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">60 m</text><text x="190" y="16" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">100 m</text></svg>',
      alternativas: ['576,8 m', '388,4 m', '294,2 m', '320 m'],
      correta: 1,
      resolucao: [
        'As duas curvas são metades de circunferência: juntas formam uma circunferência inteira de diâmetro 60 m.',
        'Circunferência: π · d ≈ 3,14 × 60 = 188,4 m.',
        'Uma volta: 100 + 100 + 188,4 = 388,4 m.',
        '<span class="ok">Resposta: B) 388,4 m</span>'
      ],
      erros: {
        0: 'Quem marcou A usou duas circunferências inteiras. Cada curva é só a metade de uma.',
        2: 'Quem marcou C contou só uma das curvas.',
        3: 'Quem marcou D contou as curvas como se fossem retas de 60 m.'
      }
    },
    {
      id: 'd-9m2-23',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Um terreno quadrado tem <b>400 m²</b> de área. O dono quer cercá-lo com uma volta de arame.</p><p>Quantos metros de arame são necessários?</p>',
      alternativas: ['100 m', '1.600 m', '80 m', '40 m'],
      correta: 2,
      resolucao: [
        'A área do quadrado é lado × lado = 400. Que número vezes ele mesmo dá 400? 20, porque 20 × 20 = 400.',
        'O lado mede 20 m.',
        'Perímetro: 4 × 20 = 80 m de arame.',
        '<span class="ok">Resposta: C) 80 m</span>'
      ],
      erros: {
        0: 'Quem marcou A fez 400 ÷ 4. Mas 400 é a área, e não o perímetro.',
        1: 'Quem marcou B multiplicou 400 por 4.',
        3: 'Quem marcou D achou o lado (20 m), mas somou só dois lados.'
      }
    },
    {
      id: 'd-9m2-24',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Um retângulo de <b>9 cm</b> por <b>4 cm</b> e um quadrado têm a mesma área.</p><p>Qual deles tem o maior perímetro, e quanto a mais?</p>',
      alternativas: [
        'Os dois têm o mesmo perímetro',
        'O quadrado, 2 cm a mais',
        'O retângulo, 10 cm a mais',
        'O retângulo, 2 cm a mais'
      ],
      correta: 3,
      resolucao: [
        'Área do retângulo: 9 × 4 = 36 cm². O quadrado também tem 36 cm², então seu lado é 6 cm (6 × 6 = 36).',
        'Perímetros: retângulo, 2 × (9 + 4) = 26 cm; quadrado, 4 × 6 = 24 cm.',
        'O retângulo tem 26 − 24 = 2 cm a mais. Mesma área não quer dizer mesmo perímetro.',
        '<span class="ok">Resposta: D) O retângulo, 2 cm a mais</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que mesma área quer dizer mesmo perímetro.',
        1: 'Quem marcou B trocou os perímetros: o quadrado tem 24 cm, e o retângulo, 26 cm.',
        2: 'Quem marcou C pensou num quadrado de 4 cm de lado, que não tem a mesma área.'
      }
    },
    {
      id: 'd-9m2-25',
      descritor: '9M2',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>A roda de um carrinho de mão tem <b>20 cm de raio</b>. Usando π ≈ 3,14, quantas voltas a roda dá para o carrinho andar <b>25,12 m</b>?</p>',
      alternativas: ['20 voltas', '40 voltas', '10 voltas', '0,2 volta'],
      correta: 0,
      resolucao: [
        'Em cada volta, o carrinho anda a circunferência da roda: C = 2 · π · r ≈ 2 × 3,14 × 20 = 125,6 cm.',
        '25,12 m = 2.512 cm.',
        'Voltas: 2.512 ÷ 125,6 = 20.',
        '<span class="ok">Resposta: A) 20 voltas</span>'
      ],
      erros: {
        1: 'Quem marcou B usou o raio no lugar do diâmetro (π · 20 = 62,8 cm por volta).',
        2: 'Quem marcou C usou o diâmetro no lugar do raio (2 · π · 40 = 251,2 cm por volta).',
        3: 'Quem marcou D não converteu os metros em centímetros (25,12 ÷ 125,6).'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9m3',
  titulo: 'Área de figuras planas',
  anos: [7, 8, 9],
  eixo: 'Grandezas e medidas',
  descritores: ['9M3'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Área' },
  objetivo: 'Resolver problemas de cálculo de área de figuras planas (retângulo, quadrado, triângulo, paralelogramo, trapézio, losango, círculo e figuras compostas), inclusive desenhadas em malha.',
  questoes: [
    {
      id: 'd-9m3-01',
      descritor: '9M3',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>Na figura, o piso de uma sala foi dividido em quadradinhos de 1 m de lado, isto é, de <b>1 m²</b> cada.</p><p>Qual é a área do piso?</p><svg class="fig" viewBox="0 0 300 210" role="img"><rect x="30" y="15" width="224" height="168" class="f4" stroke="currentColor" stroke-width="2.5"/><line x1="58" y1="15" x2="58" y2="183" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="86" y1="15" x2="86" y2="183" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="114" y1="15" x2="114" y2="183" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="142" y1="15" x2="142" y2="183" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="170" y1="15" x2="170" y2="183" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="198" y1="15" x2="198" y2="183" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="226" y1="15" x2="226" y2="183" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="30" y1="43" x2="254" y2="43" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="30" y1="71" x2="254" y2="71" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="30" y1="99" x2="254" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="30" y1="127" x2="254" y2="127" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="30" y1="155" x2="254" y2="155" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><text x="142" y="201" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">8 m</text><text x="264" y="99" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">6 m</text></svg>',
      alternativas: ['28 m²', '14 m²', '24 m²', '48 m²'],
      correta: 3,
      resolucao: [
        'A área é a quantidade de quadradinhos de 1 m² que cobrem o piso.',
        'São 6 fileiras com 8 quadradinhos cada: 6 × 8 = 48 quadradinhos.',
        'Por isso a área do retângulo é comprimento × largura: 8 × 6 = 48 m².',
        '<span class="ok">Resposta: D) 48 m²</span>'
      ],
      erros: {
        0: 'Quem marcou A somou os lados (8 + 6 + 8 + 6). Isso é o perímetro, em metros.',
        1: 'Quem marcou B somou só 8 + 6.',
        2: 'Quem marcou C dividiu por 2, como se faz no triângulo.'
      }
    },
    {
      id: 'd-9m3-02',
      descritor: '9M3',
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
      id: 'd-9m3-03',
      descritor: '9M3',
      tipo: 'exemplo',
      nivel: 3,
      enunciado: '<p>Uma placa quadrada de madeira, com <b>40 cm</b> de lado, tem um furo redondo de <b>10 cm de raio</b> no meio.</p><p>Usando π ≈ 3,14, qual é a área da madeira que sobrou?</p><svg class="fig" viewBox="0 0 220 210" role="img"><path d="M 30,20 L 190,20 L 190,180 L 30,180 Z M 70,100 A 40 40 0 1 0 150,100 A 40 40 0 1 0 70,100 Z" class="f1" fill-rule="evenodd" stroke="currentColor" stroke-width="2.5"/><line x1="110" y1="100" x2="150" y2="100" stroke="currentColor" stroke-width="2"/><circle cx="110" cy="100" r="3" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="130" y="87" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">10 cm</text><text x="110" y="198" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">40 cm</text></svg>',
      alternativas: ['1.537,2 cm²', '1.286 cm²', '1.600 cm²', '344 cm²'],
      correta: 1,
      resolucao: [
        'A parte que sobrou = área do quadrado − área do círculo (o furo).',
        'Quadrado: 40 × 40 = 1.600 cm².',
        'Círculo: π · r² ≈ 3,14 × 10 × 10 = 314 cm².',
        'Sobrou: 1.600 − 314 = 1.286 cm².',
        '<span class="ok">Resposta: B) 1.286 cm²</span>'
      ],
      erros: {
        0: 'Quem marcou A descontou o comprimento da circunferência (62,8 cm) no lugar da área do círculo.',
        2: 'Quem marcou C esqueceu de descontar o furo.',
        3: 'Quem marcou D usou o diâmetro (20 cm) no lugar do raio: 3,14 × 20 × 20 = 1.256.'
      }
    },
    {
      id: 'd-9m3-04',
      descritor: '9M3',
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
      id: 'd-9m3-05',
      descritor: '9M3',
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
      id: 'd-9m3-06',
      descritor: '9M3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um galinheiro tem o piso quadrado, com <b>9 m</b> de lado.</p><p>Qual é a área do piso?</p>',
      alternativas: ['36 m²', '81 m²', '18 m²', '81 m'],
      correta: 1,
      resolucao: [
        'Área do quadrado: lado × lado.',
        '9 × 9 = 81 m² (metros quadrados, porque é uma superfície).',
        '<span class="ok">Resposta: B) 81 m²</span>'
      ],
      erros: {
        0: 'Quem marcou A somou os 4 lados (isso é o perímetro).',
        2: 'Quem marcou C fez 9 + 9.',
        3: 'Quem marcou D fez a conta certa, mas área se mede em metros quadrados (m²), e não em metros.'
      }
    },
    {
      id: 'd-9m3-07',
      descritor: '9M3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Qual é a área do triângulo retângulo da figura?</p><svg class="fig" viewBox="0 0 300 220" role="img"><polygon points="62,190 238,190 62,58" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="75,190 75,177 62,177" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="150" y="206" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">8 cm</text><text x="52.4" y="124" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">6 cm</text><text x="155.8" y="116.3" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">10 cm</text></svg>',
      alternativas: ['48 cm²', '40 cm²', '24 cm²', '14 cm²'],
      correta: 2,
      resolucao: [
        'No triângulo retângulo, os dois lados do ângulo reto são perpendiculares: um é a base e o outro é a altura.',
        'Área: <span class="frac"><span>base × altura</span><span>2</span></span> = <span class="frac"><span>8 × 6</span><span>2</span></span> = 24 cm².',
        '<span class="ok">Resposta: C) 24 cm²</span>'
      ],
      erros: {
        0: 'Quem marcou A multiplicou os dois lados do ângulo reto e esqueceu de dividir por 2.',
        1: 'Quem marcou B usou o lado de 10 cm como altura. Ele não é perpendicular à base de 8 cm.',
        3: 'Quem marcou D somou 8 + 6.'
      }
    },
    {
      id: 'd-9m3-08',
      descritor: '9M3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Na malha, cada quadradinho tem 1 cm². Qual é a área do triângulo pintado?</p><svg class="fig" viewBox="0 0 272 212" role="img"><line x1="16" y1="16" x2="16" y2="196" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="46" y1="16" x2="46" y2="196" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="76" y1="16" x2="76" y2="196" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="106" y1="16" x2="106" y2="196" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="136" y1="16" x2="136" y2="196" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="166" y1="16" x2="166" y2="196" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="196" y1="16" x2="196" y2="196" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="226" y1="16" x2="226" y2="196" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="256" y1="16" x2="256" y2="196" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="16" x2="256" y2="16" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="46" x2="256" y2="46" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="76" x2="256" y2="76" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="106" x2="256" y2="106" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="136" x2="256" y2="136" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="166" x2="256" y2="166" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="16" y1="196" x2="256" y2="196" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><polygon points="46,166 226,166 136,46" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg>',
      alternativas: ['12 cm²', '24 cm²', '18 cm²', '10 cm²'],
      correta: 0,
      resolucao: [
        'A base do triângulo ocupa 6 quadradinhos e a altura, 4 quadradinhos.',
        'O triângulo é a metade do retângulo de 6 × 4 = 24 cm² que o envolve: 24 ÷ 2 = 12 cm².',
        '<span class="ok">Resposta: A) 12 cm²</span>'
      ],
      erros: {
        1: 'Quem marcou B fez base × altura (6 × 4) e esqueceu de dividir por 2.',
        2: 'Quem marcou C contou como inteiros todos os quadradinhos que o triângulo toca, até os pedaços pequenos.',
        3: 'Quem marcou D somou a base e a altura (6 + 4).'
      }
    },
    {
      id: 'd-9m3-09',
      descritor: '9M3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um quadrado tem <b>49 cm²</b> de área. Quanto mede o lado do quadrado?</p>',
      alternativas: ['12,25 cm', '24,5 cm', '2.401 cm', '7 cm'],
      correta: 3,
      resolucao: [
        'Área do quadrado = lado × lado = 49.',
        'Que número vezes ele mesmo dá 49? 7 × 7 = 49. O lado mede 7 cm.',
        '<span class="ok">Resposta: D) 7 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu 49 por 4, como se 49 fosse o perímetro.',
        1: 'Quem marcou B dividiu 49 por 2.',
        2: 'Quem marcou C multiplicou 49 × 49.'
      }
    },
    {
      id: 'd-9m3-10',
      descritor: '9M3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Na malha, cada quadradinho tem 1 cm².</p><p>Quais duas figuras têm a <b>mesma área</b>?</p><svg class="fig" viewBox="0 0 468 156" role="img"><line x1="13" y1="13" x2="13" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="39" y1="13" x2="39" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="65" y1="13" x2="65" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="91" y1="13" x2="91" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="117" y1="13" x2="117" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="143" y1="13" x2="143" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="169" y1="13" x2="169" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="195" y1="13" x2="195" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="221" y1="13" x2="221" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="247" y1="13" x2="247" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="273" y1="13" x2="273" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="299" y1="13" x2="299" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="325" y1="13" x2="325" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="351" y1="13" x2="351" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="377" y1="13" x2="377" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="403" y1="13" x2="403" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="429" y1="13" x2="429" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="455" y1="13" x2="455" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="13" y1="13" x2="455" y2="13" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="13" y1="39" x2="455" y2="39" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="13" y1="65" x2="455" y2="65" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="13" y1="91" x2="455" y2="91" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="13" y1="117" x2="455" y2="117" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="13" y1="143" x2="455" y2="143" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><polygon points="13,65 91,65 91,117 13,117" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="52" y="26" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">I</text><polygon points="117,117 221,117 169,39" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="169" y="26" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">II</text><polygon points="247,39 273,39 273,91 325,91 325,117 247,117" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="286" y="26" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">III</text><polygon points="351,117 429,117 403,65 377,65" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="390" y="26" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">IV</text></svg>',
      alternativas: ['I e III', 'II e IV', 'I e II', 'III e IV'],
      correta: 2,
      resolucao: [
        'Conte os quadradinhos de cada figura, juntando os pedaços.',
        'I: 3 × 2 = 6 cm². II: triângulo de base 4 e altura 3, (4 × 3) ÷ 2 = 6 cm². III: 5 cm². IV: trapézio de bases 3 e 1 e altura 2, (3 + 1) × 2 ÷ 2 = 4 cm².',
        'As figuras I e II têm a mesma área: 6 cm².',
        '<span class="ok">Resposta: C) I e II</span>'
      ],
      erros: {
        0: 'Quem marcou A contou mal: a figura I tem 6 cm², e a III tem 5 cm².',
        1: 'Quem marcou B contou os meios quadradinhos do triângulo e do trapézio como inteiros, ou esqueceu de juntá-los. A II tem 6 cm², e a IV, 4 cm².',
        3: 'Quem marcou D contou mal: a III tem 5 cm², e a IV, 4 cm².'
      }
    },
    {
      id: 'd-9m3-11',
      descritor: '9M3',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um retângulo de <b>5 cm</b> por <b>3 cm</b> foi cortado pela diagonal, formando dois triângulos iguais.</p><p>Qual é a área de cada triângulo?</p><svg class="fig" viewBox="0 0 290 175" role="img"><polygon points="40,20 240,140 40,140" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><rect x="40" y="20" width="200" height="120" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="40" y1="20" x2="240" y2="140" stroke="currentColor" stroke-width="2.5"/><text x="140" y="158" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">5 cm</text><text x="250" y="80" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">3 cm</text></svg>',
      alternativas: ['15 cm²', '7,5 cm²', '8 cm²', '4 cm²'],
      correta: 1,
      resolucao: [
        'Área do retângulo: 5 × 3 = 15 cm².',
        'A diagonal divide o retângulo em 2 triângulos iguais: 15 ÷ 2 = 7,5 cm². Por isso a área do triângulo é (base × altura) ÷ 2.',
        '<span class="ok">Resposta: B) 7,5 cm²</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a área do retângulo inteiro.',
        2: 'Quem marcou C somou 5 + 3.',
        3: 'Quem marcou D dividiu a soma (5 + 3) por 2.'
      }
    },
    {
      id: 'd-9m3-12',
      descritor: '9M3',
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
      id: 'd-9m3-13',
      descritor: '9M3',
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
      id: 'd-9m3-14',
      descritor: '9M3',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A tabela mostra as medidas de quatro terrenos retangulares.</p><table><tr><th>Terreno</th><th>Comprimento</th><th>Largura</th></tr><tr><td>I</td><td>30 m</td><td>10 m</td></tr><tr><td>II</td><td>18 m</td><td>15 m</td></tr><tr><td>III</td><td>20 m</td><td>16 m</td></tr><tr><td>IV</td><td>25 m</td><td>12 m</td></tr></table><p>Qual terreno tem a maior área?</p>',
      alternativas: ['Terreno I', 'Terreno II', 'Terreno III', 'Terreno IV'],
      correta: 2,
      resolucao: [
        'Área de cada terreno = comprimento × largura.',
        'I: 30 × 10 = 300 m². II: 18 × 15 = 270 m². III: 20 × 16 = 320 m². IV: 25 × 12 = 300 m².',
        'O maior é o terreno III. Repare: o terreno I tem o maior comprimento e o maior perímetro, mas não a maior área.',
        '<span class="ok">Resposta: C) Terreno III</span>'
      ],
      erros: {
        0: 'Quem marcou A escolheu o terreno de maior comprimento (e de maior perímetro, 80 m). Mas a área dele é 300 m².',
        1: 'Quem marcou B escolheu o terreno de lados mais parecidos. A área dele é 270 m².',
        3: 'Quem marcou D o terreno IV tem 300 m², menos que o III.'
      }
    },
    {
      id: 'd-9m3-15',
      descritor: '9M3',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>No triângulo da figura, a base mede <b>10 cm</b>, e a altura relativa a essa base mede <b>6 cm</b> (tracejada, por fora do triângulo). O lado inclinado à esquerda mede 8 cm.</p><p>Qual é a área do triângulo?</p><svg class="fig" viewBox="0 0 350 160" role="img"><polygon points="150,128 330,128 54.8,20" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="54.8" y1="128" x2="150" y2="128" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="54.8" y1="20" x2="54.8" y2="128" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="64.8,128 64.8,118 54.8,118" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="240" y="146" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">10 cm</text><text x="46.8" y="74" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">6 cm</text><text x="111.7" y="90.2" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">8 cm</text></svg>',
      alternativas: ['40 cm²', '60 cm²', '24 cm²', '30 cm²'],
      correta: 3,
      resolucao: [
        'A altura é o segmento <b>perpendicular</b> à base (ou ao seu prolongamento) que vai até o vértice oposto. Aqui ela cai fora do triângulo.',
        'Área: <span class="frac"><span>base × altura</span><span>2</span></span> = <span class="frac"><span>10 × 6</span><span>2</span></span> = 30 cm².',
        'O lado de 8 cm é inclinado: não é a altura.',
        '<span class="ok">Resposta: D) 30 cm²</span>'
      ],
      erros: {
        0: 'Quem marcou A usou o lado de 8 cm como altura.',
        1: 'Quem marcou B esqueceu de dividir por 2.',
        2: 'Quem marcou C fez 8 × 6 ÷ 2, usando o lado inclinado no lugar da base.'
      }
    },
    {
      id: 'd-9m3-16',
      descritor: '9M3',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O piso de uma cozinha tem a forma da figura (todos os cantos são ângulos retos).</p><p>Qual é a área do piso?</p><svg class="fig" viewBox="0 0 300 210" role="img"><polygon points="50,185 254,185 254,100 169,100 169,32 50,32" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="152" y="201" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">12 m</text><text x="263.6" y="142.5" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">5 m</text><text x="109.5" y="16" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">7 m</text><text x="40.4" y="108.5" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">9 m</text></svg>',
      alternativas: ['108 m²', '88 m²', '42 m²', '60 m²'],
      correta: 1,
      resolucao: [
        'Divida a figura em dois retângulos.',
        'Parte de baixo: 12 × 5 = 60 m². Parte de cima: 7 × (9 − 5) = 7 × 4 = 28 m².',
        'Total: 60 + 28 = 88 m². (Ou: 12 × 9 − 5 × 4 = 108 − 20 = 88 m².)',
        '<span class="ok">Resposta: B) 88 m²</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou o retângulo de 12 m por 9 m inteiro, sem tirar o pedaço que falta.',
        2: 'Quem marcou C calculou 2 × (12 + 9) = 42, que é o perímetro do retângulo de 12 m por 9 m.',
        3: 'Quem marcou D calculou só a parte de baixo (12 × 5).'
      }
    },
    {
      id: 'd-9m3-17',
      descritor: '9M3',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Uma pizza redonda tem <b>40 cm de diâmetro</b>.</p><p>Usando π ≈ 3,14, qual é a área da pizza?</p><svg class="fig" viewBox="0 0 240 210" role="img"><circle cx="120" cy="105" r="80" class="f2" stroke="currentColor" stroke-width="2.5"/><line x1="40" y1="105" x2="200" y2="105" stroke="currentColor" stroke-width="2.5"/><circle cx="120" cy="105" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="120" y="91" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">40 cm</text></svg>',
      alternativas: ['1.256 cm²', '5.024 cm²', '125,6 cm²', '62,8 cm²'],
      correta: 0,
      resolucao: [
        'O raio é a metade do diâmetro: r = 40 ÷ 2 = 20 cm.',
        'Área do círculo: π · r² ≈ 3,14 × 20 × 20 = 3,14 × 400 = 1.256 cm².',
        '<span class="ok">Resposta: A) 1.256 cm²</span>'
      ],
      erros: {
        1: 'Quem marcou B usou o diâmetro (40 cm) no lugar do raio.',
        2: 'Quem marcou C calculou o comprimento da borda (π · d), e não a área.',
        3: 'Quem marcou D fez π × r (3,14 × 20), sem elevar o raio ao quadrado.'
      }
    },
    {
      id: 'd-9m3-18',
      descritor: '9M3',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O lado de um quadrado foi dobrado, isto é, ficou duas vezes maior.</p><p>O que acontece com a área do quadrado?</p>',
      alternativas: ['Fica 2 vezes maior', 'Fica 8 vezes maior', 'Não muda', 'Fica 4 vezes maior'],
      correta: 3,
      resolucao: [
        'Exemplo: um quadrado de 3 cm de lado tem área 3 × 3 = 9 cm².',
        'Com lado 6 cm: 6 × 6 = 36 cm² = 4 × 9.',
        'Em geral, (2 × lado) × (2 × lado) = 4 × lado × lado: cabem 4 quadrados antigos no novo.',
        '<span class="ok">Resposta: D) Fica 4 vezes maior</span>'
      ],
      erros: {
        0: 'Quem marcou A pensou que a área dobra, como acontece com o perímetro.',
        1: 'Quem marcou B confundiu com o volume de um cubo.',
        2: 'Quem marcou C achou que, sendo ainda um quadrado, a área é a mesma.'
      }
    },
    {
      id: 'd-9m3-19',
      descritor: '9M3',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O piso de um quarto retangular de <b>5 m</b> por <b>4 m</b> será coberto com cerâmica. O metro quadrado da cerâmica custa <b>R$ 35,00</b>.</p><p>Quanto será gasto com cerâmica?</p>',
      alternativas: ['R$ 630,00', 'R$ 700,00', 'R$ 315,00', 'R$ 175,00'],
      correta: 1,
      resolucao: [
        'Área do piso: 5 × 4 = 20 m².',
        'Custo: 20 × R$ 35,00 = R$ 700,00.',
        '<span class="ok">Resposta: B) R$ 700,00</span>'
      ],
      erros: {
        0: 'Quem marcou A usou o perímetro (18 m) no lugar da área.',
        2: 'Quem marcou C somou só 5 + 4 = 9 e multiplicou por 35.',
        3: 'Quem marcou D multiplicou só 5 × 35.'
      }
    },
    {
      id: 'd-9m3-20',
      descritor: '9M3',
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
      id: 'd-9m3-21',
      descritor: '9M3',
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
    },
    {
      id: 'd-9m3-22',
      descritor: '9M3',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Um jardim retangular de <b>10 m</b> por <b>6 m</b> é rodeado por um caminho de <b>1 m</b> de largura, por fora, como na figura.</p><p>Qual é a área do caminho?</p><svg class="fig" viewBox="0 0 290 185" role="img"><rect x="50" y="20" width="216" height="144" class="f4" stroke="currentColor" stroke-width="2.5"/><rect x="68" y="38" width="180" height="108" class="f3" stroke="currentColor" stroke-width="2.5"/><text x="158" y="132" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">10 m</text><text x="240" y="92" font-size="17" text-anchor="end" dy=".35em" fill="currentColor">6 m</text><line x1="50" y1="92" x2="68" y2="92" stroke="currentColor" stroke-width="1.5"/><text x="44" y="92" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">1 m</text></svg>',
      alternativas: ['36 m²', '32 m²', '96 m²', '60 m²'],
      correta: 0,
      resolucao: [
        'Com o caminho, o retângulo de fora mede 10 + 1 + 1 = 12 m por 6 + 1 + 1 = 8 m.',
        'Área de fora: 12 × 8 = 96 m². Área do jardim: 10 × 6 = 60 m².',
        'Caminho: 96 − 60 = 36 m².',
        '<span class="ok">Resposta: A) 36 m²</span>'
      ],
      erros: {
        1: 'Quem marcou B multiplicou o perímetro do jardim (32 m) pela largura (1 m) e esqueceu os 4 cantos.',
        2: 'Quem marcou C calculou a área do retângulo de fora inteiro (12 × 8).',
        3: 'Quem marcou D calculou a área do jardim.'
      }
    },
    {
      id: 'd-9m3-23',
      descritor: '9M3',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>A figura é um quadrado de <b>8 cm</b> de lado. Em cada canto há um quarto de círculo de <b>4 cm</b> de raio (em cinza).</p><p>Usando π ≈ 3,14, qual é a área da parte laranja?</p><svg class="fig" viewBox="0 0 240 205" role="img"><rect x="40" y="15" width="160" height="160" class="f2" stroke="currentColor" stroke-width="2.5"/><path d="M 40,15 L 120,15 A 80 80 0 0 1 40,95 Z" class="f4" stroke="currentColor" stroke-width="2"/><path d="M 200,15 L 200,95 A 80 80 0 0 1 120,15 Z" class="f4" stroke="currentColor" stroke-width="2"/><path d="M 200,175 L 120,175 A 80 80 0 0 1 200,95 Z" class="f4" stroke="currentColor" stroke-width="2"/><path d="M 40,175 L 40,95 A 80 80 0 0 1 120,175 Z" class="f4" stroke="currentColor" stroke-width="2"/><text x="120" y="193" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">8 cm</text><text x="80" y="157" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">4 cm</text></svg>',
      alternativas: ['50,24 cm²', '51,44 cm²', '13,76 cm²', '38,88 cm²'],
      correta: 2,
      resolucao: [
        'Os 4 quartos de círculo de raio 4 cm formam, juntos, um círculo inteiro de raio 4 cm.',
        'Área do círculo: 3,14 × 4 × 4 = 50,24 cm².',
        'Área do quadrado: 8 × 8 = 64 cm².',
        'Parte laranja: 64 − 50,24 = 13,76 cm².',
        '<span class="ok">Resposta: C) 13,76 cm²</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a área dos 4 quartos de círculo (a parte cinza).',
        1: 'Quem marcou B descontou só um quarto de círculo.',
        3: 'Quem marcou D descontou o comprimento da circunferência (25,12 cm) no lugar da área.'
      }
    },
    {
      id: 'd-9m3-24',
      descritor: '9M3',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Na malha, cada quadradinho tem 1 cm². O quadrado pintado está inclinado.</p><p>Qual é a área do quadrado pintado?</p><svg class="fig" viewBox="0 0 210 210" role="img"><line x1="15" y1="15" x2="15" y2="195" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="45" y1="15" x2="45" y2="195" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="75" y1="15" x2="75" y2="195" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="105" y1="15" x2="105" y2="195" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="135" y1="15" x2="135" y2="195" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="165" y1="15" x2="165" y2="195" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="195" y1="15" x2="195" y2="195" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="15" y1="15" x2="195" y2="15" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="15" y1="45" x2="195" y2="45" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="15" y1="75" x2="195" y2="75" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="15" y1="105" x2="195" y2="105" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="15" y1="135" x2="195" y2="135" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="15" y1="165" x2="195" y2="165" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="15" y1="195" x2="195" y2="195" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><polygon points="75,45 165,75 135,165 45,135" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg>',
      alternativas: ['16 cm²', '9 cm²', '13 cm²', '10 cm²'],
      correta: 3,
      resolucao: [
        'Envolva o quadrado inclinado num quadrado de 4 × 4 = 16 cm², alinhado com a malha.',
        'Sobram 4 triângulos nos cantos, cada um com lados 1 e 3 junto ao ângulo reto: área (1 × 3) ÷ 2 = 1,5 cm².',
        'Área pintada: 16 − 4 × 1,5 = 16 − 6 = 10 cm².',
        '<span class="ok">Resposta: D) 10 cm²</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou o quadrado de 4 × 4 que envolve a figura, sem descontar os cantos.',
        1: 'Quem marcou B achou que o lado mede 3 quadradinhos.',
        2: 'Quem marcou C descontou só 2 dos 4 triângulos dos cantos.'
      }
    },
    {
      id: 'd-9m3-25',
      descritor: '9M3',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Um losango tem <b>24 cm²</b> de área. Uma das diagonais mede <b>8 cm</b>.</p><p>Quanto mede a outra diagonal?</p><svg class="fig" viewBox="0 0 260 170" role="img"><polygon points="50,85 130,25 210,85 130,145" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="50" y1="85" x2="210" y2="85" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="130" y1="25" x2="130" y2="145" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="140,85 140,75 130,75" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="90" y="72" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">8 cm</text><text x="138" y="115" font-size="18" text-anchor="start" dy=".35em" fill="currentColor" font-weight="bold">?</text></svg>',
      alternativas: ['6 cm', '3 cm', '12 cm', '16 cm'],
      correta: 0,
      resolucao: [
        'Área do losango: <span class="frac"><span>D × d</span><span>2</span></span> = 24.',
        'Então D × d = 48. Como D = 8: 8 × d = 48.',
        'd = 48 ÷ 8 = 6 cm.',
        '<span class="ok">Resposta: A) 6 cm</span>'
      ],
      erros: {
        1: 'Quem marcou B fez 24 ÷ 8 e esqueceu que a fórmula tem uma divisão por 2.',
        2: 'Quem marcou C fez 24 ÷ 2.',
        3: 'Quem marcou D fez 24 − 8.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9m4',
  titulo: 'Volume de prismas e cilindros',
  anos: [7, 8, 9],
  eixo: 'Grandezas e medidas',
  descritores: ['9M4'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Volume' },
  objetivo: 'Resolver problemas de cálculo de volume de prismas retos (inclusive blocos retangulares e cubos) e de cilindros retos, e relacionar volume e capacidade (1 dm³ = 1 L).',
  questoes: [
    {
      id: 'd-9m4-01',
      descritor: '9M4',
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
      id: 'd-9m4-02',
      descritor: '9M4',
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
      id: 'd-9m4-03',
      descritor: '9M4',
      tipo: 'exemplo',
      nivel: 3,
      enunciado: '<p>Um cocho para dar água ao gado tem a forma de um prisma deitado. A base do prisma (a face da frente) é um trapézio com <b>60 cm</b> em cima, <b>40 cm</b> embaixo e <b>30 cm</b> de altura. O cocho tem <b>2 m</b> de comprimento.</p><p>Quantos litros cabem no cocho?</p><svg class="fig" viewBox="0 0 480 265" role="img"><polygon points="111,238 215,238 241,160 85,160" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="336.2" y1="108" x2="440.2" y2="108" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="336.2" y1="108" x2="310.2" y2="30" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="111" y1="238" x2="336.2" y2="108" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="111" y1="238" x2="215" y2="238" stroke="currentColor" stroke-width="2.5"/><line x1="215" y1="238" x2="241" y2="160" stroke="currentColor" stroke-width="2.5"/><line x1="241" y1="160" x2="85" y2="160" stroke="currentColor" stroke-width="2.5"/><line x1="111" y1="238" x2="85" y2="160" stroke="currentColor" stroke-width="2.5"/><line x1="440.2" y1="108" x2="466.2" y2="30" stroke="currentColor" stroke-width="2.5"/><line x1="466.2" y1="30" x2="310.2" y2="30" stroke="currentColor" stroke-width="2.5"/><line x1="215" y1="238" x2="440.2" y2="108" stroke="currentColor" stroke-width="2.5"/><line x1="241" y1="160" x2="466.2" y2="30" stroke="currentColor" stroke-width="2.5"/><line x1="85" y1="160" x2="310.2" y2="30" stroke="currentColor" stroke-width="2.5"/><line x1="111" y1="238" x2="69.4" y2="238" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="85" y1="160" x2="69.4" y2="160" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="69.4" y1="238" x2="69.4" y2="160" stroke="currentColor" stroke-width="1.5"/><line x1="63.4" y1="238" x2="75.4" y2="238" stroke="currentColor" stroke-width="1.5"/><line x1="63.4" y1="160" x2="75.4" y2="160" stroke="currentColor" stroke-width="1.5"/><text x="163" y="254" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">40 cm</text><text x="163" y="147" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">60 cm</text><text x="61.4" y="199" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">30 cm</text><text x="337.6" y="181" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">2 m</text></svg>',
      alternativas: ['300 L', '600 L', '3.000 L', '3 L'],
      correta: 0,
      resolucao: [
        'Volume do prisma = área da base × comprimento. A base é o trapézio da frente.',
        'Área do trapézio: <span class="frac"><span>(60 + 40) × 30</span><span>2</span></span> = <span class="frac"><span>100 × 30</span><span>2</span></span> = 1.500 cm².',
        'Comprimento em centímetros: 2 m = 200 cm. Volume: 1.500 × 200 = 300.000 cm³.',
        '1 L = 1.000 cm³: 300.000 ÷ 1.000 = 300 L.',
        '<span class="ok">Resposta: A) 300 L</span>'
      ],
      erros: {
        1: 'Quem marcou B esqueceu de dividir por 2 na área do trapézio.',
        2: 'Quem marcou C dividiu 300.000 cm³ por 100. Mas 1 L = 1.000 cm³.',
        3: 'Quem marcou D não converteu 2 m em 200 cm (fez 1.500 × 2).'
      }
    },
    {
      id: 'd-9m4-04',
      descritor: '9M4',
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
      id: 'd-9m4-05',
      descritor: '9M4',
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
      id: 'd-9m4-06',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um tijolo maciço tem a forma de um bloco retangular de <b>20 cm</b> de comprimento, <b>10 cm</b> de largura e <b>5 cm</b> de altura.</p><p>Qual é o volume do tijolo?</p><svg class="fig" viewBox="0 0 320 150" role="img"><polygon points="45,125 225,125 225,80 45,80" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="84" y1="102.5" x2="264" y2="102.5" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="84" y1="102.5" x2="84" y2="57.5" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="45" y1="125" x2="84" y2="102.5" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="45" y1="125" x2="225" y2="125" stroke="currentColor" stroke-width="2.5"/><line x1="225" y1="125" x2="225" y2="80" stroke="currentColor" stroke-width="2.5"/><line x1="225" y1="80" x2="45" y2="80" stroke="currentColor" stroke-width="2.5"/><line x1="45" y1="125" x2="45" y2="80" stroke="currentColor" stroke-width="2.5"/><line x1="264" y1="102.5" x2="264" y2="57.5" stroke="currentColor" stroke-width="2.5"/><line x1="264" y1="57.5" x2="84" y2="57.5" stroke="currentColor" stroke-width="2.5"/><line x1="225" y1="125" x2="264" y2="102.5" stroke="currentColor" stroke-width="2.5"/><line x1="225" y1="80" x2="264" y2="57.5" stroke="currentColor" stroke-width="2.5"/><line x1="45" y1="80" x2="84" y2="57.5" stroke="currentColor" stroke-width="2.5"/><text x="135" y="141" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">20 cm</text><text x="37" y="102.5" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">5 cm</text><text x="254.5" y="119.8" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">10 cm</text></svg>',
      alternativas: ['35 cm³', '200 cm³', '700 cm³', '1.000 cm³'],
      correta: 3,
      resolucao: [
        'Volume do bloco retangular = comprimento × largura × altura.',
        '20 × 10 × 5 = 1.000 cm³.',
        '<span class="ok">Resposta: D) 1.000 cm³</span>'
      ],
      erros: {
        0: 'Quem marcou A somou as três medidas.',
        1: 'Quem marcou B calculou só a área de uma face (20 × 10).',
        2: 'Quem marcou C somou as áreas das 6 faces (700 cm²). Isso é a área da superfície, e não o volume.'
      }
    },
    {
      id: 'd-9m4-07',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um copo tem a forma de um cilindro com <b>3 cm</b> de raio e <b>10 cm</b> de altura.</p><p>Usando π ≈ 3,14, qual é o volume do copo?</p><svg class="fig" viewBox="0 0 220 210" role="img"><path d="M 53,175 A 42 14 0 0 1 137,175" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><path d="M 53,35 L 53,175 A 42 14 0 0 0 137,175 L 137,35" class="f1" stroke="currentColor" stroke-width="2.5"/><ellipse cx="95" cy="35" rx="42" ry="14" class="f4" stroke="currentColor" stroke-width="2.5"/><line x1="95" y1="35" x2="137" y2="35" stroke="currentColor" stroke-width="2"/><circle cx="95" cy="35" r="3" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="116" y="9" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">3 cm</text><text x="147" y="105" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">10 cm</text></svg>',
      alternativas: ['94,2 cm³', '188,4 cm³', '282,6 cm³', '1.130,4 cm³'],
      correta: 2,
      resolucao: [
        'Volume do cilindro = área da base × altura = π · r² · h.',
        'Área da base: 3,14 × 3 × 3 = 28,26 cm².',
        'Volume: 28,26 × 10 = 282,6 cm³.',
        '<span class="ok">Resposta: C) 282,6 cm³</span>'
      ],
      erros: {
        0: 'Quem marcou A fez π · r · h, sem elevar o raio ao quadrado.',
        1: 'Quem marcou B calculou 2 · π · r · h, que é a área da parede do copo.',
        3: 'Quem marcou D usou o diâmetro (6 cm) no lugar do raio.'
      }
    },
    {
      id: 'd-9m4-08',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>O prisma da figura tem base pentagonal com <b>35 cm²</b> de área e <b>8 cm</b> de altura (a distância entre as duas bases).</p><p>Qual é o volume do prisma?</p><svg class="fig" viewBox="0 0 330 255" role="img"><polygon points="132.1,65.4 44.5,129 78,232 186.2,232 219.7,129" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="215.2" y1="17.4" x2="127.6" y2="81" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="127.6" y1="81" x2="161.1" y2="184" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="161.1" y1="184" x2="269.3" y2="184" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="44.5" y1="129" x2="127.6" y2="81" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="78" y1="232" x2="161.1" y2="184" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="132.1" y1="65.4" x2="44.5" y2="129" stroke="currentColor" stroke-width="2.5"/><line x1="44.5" y1="129" x2="78" y2="232" stroke="currentColor" stroke-width="2.5"/><line x1="78" y1="232" x2="186.2" y2="232" stroke="currentColor" stroke-width="2.5"/><line x1="186.2" y1="232" x2="219.7" y2="129" stroke="currentColor" stroke-width="2.5"/><line x1="132.1" y1="65.4" x2="219.7" y2="129" stroke="currentColor" stroke-width="2.5"/><line x1="269.3" y1="184" x2="302.8" y2="81" stroke="currentColor" stroke-width="2.5"/><line x1="215.2" y1="17.4" x2="302.8" y2="81" stroke="currentColor" stroke-width="2.5"/><line x1="132.1" y1="65.4" x2="215.2" y2="17.4" stroke="currentColor" stroke-width="2.5"/><line x1="186.2" y1="232" x2="269.3" y2="184" stroke="currentColor" stroke-width="2.5"/><line x1="219.7" y1="129" x2="302.8" y2="81" stroke="currentColor" stroke-width="2.5"/><text x="132.1" y="157.5" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">base: 35 cm²</text><text x="239.8" y="214" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">8 cm</text></svg>',
      alternativas: ['43 cm³', '280 cm³', '140 cm³', '1.400 cm³'],
      correta: 1,
      resolucao: [
        'Em qualquer prisma reto: volume = área da base × altura.',
        '35 × 8 = 280 cm³.',
        '<span class="ok">Resposta: B) 280 cm³</span>'
      ],
      erros: {
        0: 'Quem marcou A somou 35 + 8.',
        2: 'Quem marcou C dividiu por 2, como se fosse um triângulo.',
        3: 'Quem marcou D multiplicou também por 5, o número de lados do pentágono.'
      }
    },
    {
      id: 'd-9m4-09',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A caixa A mede <b>10 cm × 10 cm × 10 cm</b>. A caixa B mede <b>20 cm × 5 cm × 10 cm</b>.</p><p>O que se pode dizer sobre os volumes das caixas?</p>',
      alternativas: [
        'As duas têm o mesmo volume',
        'A caixa B tem volume maior',
        'A caixa A tem volume maior',
        'A caixa B tem o dobro do volume da A'
      ],
      correta: 0,
      resolucao: [
        'Caixa A: 10 × 10 × 10 = 1.000 cm³.',
        'Caixa B: 20 × 5 × 10 = 1.000 cm³.',
        'Os volumes são iguais: caixas de formatos diferentes podem guardar a mesma quantidade.',
        '<span class="ok">Resposta: A) As duas têm o mesmo volume</span>'
      ],
      erros: {
        1: 'Quem marcou B achou que a caixa mais comprida guarda mais.',
        2: 'Quem marcou C achou que o cubo sempre guarda mais.',
        3: 'Quem marcou D olhou só para o comprimento: 20 é o dobro de 10.'
      }
    },
    {
      id: 'd-9m4-10',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Uma caixa cúbica tem <b>10 cm</b> de aresta e está cheia de água.</p><p>Quantos litros de água há na caixa?</p>',
      alternativas: ['10 L', '100 L', '1.000 L', '1 L'],
      correta: 3,
      resolucao: [
        'Volume: 10 × 10 × 10 = 1.000 cm³.',
        '10 cm = 1 dm; então a caixa tem 1 dm³. E 1 dm³ = 1 L (1 L = 1.000 cm³).',
        'Há 1 L de água na caixa.',
        '<span class="ok">Resposta: D) 1 L</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que cada centímetro de aresta corresponde a 1 litro.',
        1: 'Quem marcou B calculou 10 × 10 = 100 e leu como litros.',
        2: 'Quem marcou C calculou 1.000 cm³, mas esqueceu que 1 L = 1.000 cm³.'
      }
    },
    {
      id: 'd-9m4-11',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>No fundo de uma caixa cabem exatamente <b>24 cubinhos</b> de 1 cm³, formando uma camada. A caixa tem <b>5 cm</b> de altura.</p><p>Quantos cubinhos cabem na caixa cheia?</p>',
      alternativas: ['29', '48', '120', '24'],
      correta: 2,
      resolucao: [
        'Cada camada de 1 cm de altura tem 24 cubinhos.',
        'Com 5 cm de altura cabem 5 camadas: 5 × 24 = 120 cubinhos, ou seja, 120 cm³.',
        '<span class="ok">Resposta: C) 120</span>'
      ],
      erros: {
        0: 'Quem marcou A somou 24 + 5.',
        1: 'Quem marcou B contou só 2 camadas.',
        3: 'Quem marcou D contou só a camada do fundo.'
      }
    },
    {
      id: 'd-9m4-12',
      descritor: '9M4',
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
      id: 'd-9m4-13',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Uma caixa em forma de bloco retangular tem base de <b>20 cm</b> por <b>15 cm</b> e volume de <b>6.000 cm³</b>.</p><p>Qual é a altura da caixa?</p>',
      alternativas: ['300 cm', '20 cm', '40 cm', '6 cm'],
      correta: 1,
      resolucao: [
        'Volume = área da base × altura.',
        'Área da base: 20 × 15 = 300 cm².',
        'Altura: 6.000 ÷ 300 = 20 cm.',
        '<span class="ok">Resposta: B) 20 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou só a área da base (20 × 15) e parou aí.',
        2: 'Quem marcou C dividiu 6.000 por 150, a metade da área da base.',
        3: 'Quem marcou D dividiu 6.000 por 1.000, como se fosse converter para litros.'
      }
    },
    {
      id: 'd-9m4-14',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um tambor cilíndrico tem <b>60 cm de diâmetro</b> e <b>90 cm</b> de altura.</p><p>Usando π ≈ 3,14, quantos litros cabem no tambor?</p>',
      alternativas: ['254,34 L', '1.017,36 L', '254.340 L', '8,478 L'],
      correta: 0,
      resolucao: [
        'Raio: 60 ÷ 2 = 30 cm.',
        'Volume: π · r² · h ≈ 3,14 × 30 × 30 × 90 = 3,14 × 900 × 90 = 254.340 cm³.',
        '1 L = 1.000 cm³: 254.340 ÷ 1.000 = 254,34 L.',
        '<span class="ok">Resposta: A) 254,34 L</span>'
      ],
      erros: {
        1: 'Quem marcou B usou o diâmetro (60 cm) no lugar do raio.',
        2: 'Quem marcou C não converteu: 254.340 é o volume em cm³.',
        3: 'Quem marcou D fez π · r · h, sem elevar o raio ao quadrado.'
      }
    },
    {
      id: 'd-9m4-15',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Uma laje de concreto tem <b>5 m</b> de comprimento, <b>4 m</b> de largura e <b>10 cm</b> de espessura.</p><p>Quantos metros cúbicos de concreto são necessários?</p>',
      alternativas: ['200 m³', '20 m³', '2 m³', '0,2 m³'],
      correta: 2,
      resolucao: [
        'Mesma unidade: 10 cm = 0,1 m.',
        'Volume: 5 × 4 × 0,1 = 2 m³.',
        '<span class="ok">Resposta: C) 2 m³</span>'
      ],
      erros: {
        0: 'Quem marcou A não converteu os 10 cm para metros.',
        1: 'Quem marcou B esqueceu a espessura: 5 × 4 = 20 é a área.',
        3: 'Quem marcou D usou 10 cm = 0,01 m.'
      }
    },
    {
      id: 'd-9m4-16',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>As arestas de um cubo foram dobradas, isto é, ficaram duas vezes maiores.</p><p>O volume do novo cubo fica quantas vezes maior?</p>',
      alternativas: ['2 vezes', '4 vezes', '6 vezes', '8 vezes'],
      correta: 3,
      resolucao: [
        'Exemplo: um cubo de aresta 2 cm tem volume 2 × 2 × 2 = 8 cm³.',
        'Com aresta 4 cm: 4 × 4 × 4 = 64 cm³ = 8 × 8 cm³.',
        'Em geral, cada uma das três medidas dobra: 2 × 2 × 2 = 8. Cabem 8 cubos antigos no novo.',
        '<span class="ok">Resposta: D) 8 vezes</span>'
      ],
      erros: {
        0: 'Quem marcou A pensou que o volume dobra junto com a aresta.',
        1: 'Quem marcou B pensou na área de uma face, que fica 4 vezes maior.',
        2: 'Quem marcou C pensou nas 6 faces do cubo.'
      }
    },
    {
      id: 'd-9m4-17',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A tabela mostra as medidas internas de quatro caixas d\'água em forma de bloco retangular.</p><table><tr><th>Caixa</th><th>Comprimento</th><th>Largura</th><th>Altura</th></tr><tr><td>A</td><td>1 m</td><td>1 m</td><td>1 m</td></tr><tr><td>B</td><td>1,5 m</td><td>1,2 m</td><td>0,7 m</td></tr><tr><td>C</td><td>2 m</td><td>0,8 m</td><td>0,75 m</td></tr><tr><td>D</td><td>1,4 m</td><td>1,4 m</td><td>0,6 m</td></tr></table><p>Qual caixa tem a maior capacidade?</p>',
      alternativas: ['Caixa A', 'Caixa B', 'Caixa C', 'Caixa D'],
      correta: 1,
      resolucao: [
        'Capacidade de cada caixa = comprimento × largura × altura.',
        'A: 1 × 1 × 1 = 1 m³. B: 1,5 × 1,2 × 0,7 = 1,26 m³. C: 2 × 0,8 × 0,75 = 1,2 m³. D: 1,4 × 1,4 × 0,6 = 1,176 m³.',
        'A maior é a caixa B, com 1,26 m³ = 1.260 L.',
        '<span class="ok">Resposta: B) Caixa B</span>'
      ],
      erros: {
        0: 'Quem marcou A escolheu a caixa mais alta. A caixa A tem 1 m³.',
        2: 'Quem marcou C escolheu a caixa mais comprida. A caixa C tem 1,2 m³.',
        3: 'Quem marcou D escolheu a caixa de maior base (1,4 × 1,4 = 1,96 m²), mas ela é baixa: tem 1,176 m³.'
      }
    },
    {
      id: 'd-9m4-18',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Uma caixa de sapatos mede <b>30 cm × 20 cm × 12 cm</b> por dentro. Quantos cubos de <b>2 cm</b> de aresta cabem nela, bem arrumados?</p>',
      alternativas: ['900', '7.200', '3.600', '1.800'],
      correta: 0,
      resolucao: [
        'Em cada direção cabem: 30 ÷ 2 = 15, 20 ÷ 2 = 10 e 12 ÷ 2 = 6 cubos.',
        'Total: 15 × 10 × 6 = 900 cubos.',
        'Pelos volumes: 7.200 cm³ ÷ 8 cm³ = 900.',
        '<span class="ok">Resposta: A) 900</span>'
      ],
      erros: {
        1: 'Quem marcou B calculou o volume da caixa em cm³ e parou aí.',
        2: 'Quem marcou C dividiu 7.200 por 2. Mas cada cubo tem 2 × 2 × 2 = 8 cm³.',
        3: 'Quem marcou D dividiu 7.200 por 4, a área de uma face do cubo.'
      }
    },
    {
      id: 'd-9m4-19',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Uma barra de chocolate tem a forma de um prisma de base triangular. O triângulo tem <b>4 cm</b> de base e <b>3 cm</b> de altura, e a barra tem <b>20 cm</b> de comprimento.</p><p>Qual é o volume da barra?</p><svg class="fig" viewBox="0 0 400 210" role="img"><polygon points="80,185 168,185 124,119" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="270.5" y1="75" x2="358.5" y2="75" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="270.5" y1="75" x2="314.5" y2="9" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="80" y1="185" x2="270.5" y2="75" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="80" y1="185" x2="168" y2="185" stroke="currentColor" stroke-width="2.5"/><line x1="168" y1="185" x2="124" y2="119" stroke="currentColor" stroke-width="2.5"/><line x1="80" y1="185" x2="124" y2="119" stroke="currentColor" stroke-width="2.5"/><line x1="358.5" y1="75" x2="314.5" y2="9" stroke="currentColor" stroke-width="2.5"/><line x1="168" y1="185" x2="358.5" y2="75" stroke="currentColor" stroke-width="2.5"/><line x1="124" y1="119" x2="314.5" y2="9" stroke="currentColor" stroke-width="2.5"/><line x1="124" y1="119" x2="66.8" y2="119" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="66.8" y1="185" x2="66.8" y2="119" stroke="currentColor" stroke-width="1.5"/><line x1="60.8" y1="185" x2="72.8" y2="185" stroke="currentColor" stroke-width="1.5"/><line x1="60.8" y1="119" x2="72.8" y2="119" stroke="currentColor" stroke-width="1.5"/><text x="124" y="201" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">4 cm</text><text x="58.8" y="152" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">3 cm</text><text x="275.3" y="136" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">20 cm</text></svg>',
      alternativas: ['240 cm³', '6 cm³', '120 cm³', '140 cm³'],
      correta: 2,
      resolucao: [
        'Volume do prisma = área da base × comprimento. A base é o triângulo.',
        'Área do triângulo: (4 × 3) ÷ 2 = 6 cm².',
        'Volume: 6 × 20 = 120 cm³.',
        '<span class="ok">Resposta: C) 120 cm³</span>'
      ],
      erros: {
        0: 'Quem marcou A fez 4 × 3 × 20 e esqueceu que a área do triângulo é dividida por 2.',
        1: 'Quem marcou B calculou só a área do triângulo.',
        3: 'Quem marcou D somou base e altura (4 + 3 = 7) e multiplicou por 20.'
      }
    },
    {
      id: 'd-9m4-20',
      descritor: '9M4',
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
      id: 'd-9m4-21',
      descritor: '9M4',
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
    },
    {
      id: 'd-9m4-22',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Um aquário tem base retangular de <b>40 cm</b> por <b>25 cm</b>. Ao colocar dentro dele uma pedra, que ficou toda coberta pela água, o nível da água subiu <b>2 cm</b>.</p><p>Qual é o volume da pedra?</p>',
      alternativas: ['1.000 cm³', '80 cm³', '130 cm³', '2.000 cm³'],
      correta: 3,
      resolucao: [
        'A pedra ocupa o lugar da "camada" de água que subiu.',
        'Essa camada é um bloco de 40 cm × 25 cm × 2 cm.',
        'Volume da pedra: 40 × 25 × 2 = 2.000 cm³ (ou seja, 2 L).',
        '<span class="ok">Resposta: D) 2.000 cm³</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou só a área da base (1.000 cm²).',
        1: 'Quem marcou B multiplicou só 40 × 2, esquecendo a largura.',
        2: 'Quem marcou C somou 40 + 25 e multiplicou por 2.'
      }
    },
    {
      id: 'd-9m4-23',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Uma caixa d\'água em forma de bloco retangular tem base de <b>2 m</b> por <b>1 m</b>. Foram colocados <b>1.000 L</b> de água nela.</p><p>Até que altura a água chegou?</p>',
      alternativas: ['500 cm', '5 cm', '50 cm', '1 m'],
      correta: 2,
      resolucao: [
        '1.000 L = 1 m³ (porque 1 m³ = 1.000 L).',
        'Volume = área da base × altura: 1 = (2 × 1) × altura.',
        'Altura: 1 ÷ 2 = 0,5 m = 50 cm.',
        '<span class="ok">Resposta: C) 50 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu 1.000 por 2 sem converter litros em m³.',
        1: 'Quem marcou B errou a conversão: 1.000 L = 1 m³, e não 0,1 m³.',
        3: 'Quem marcou D esqueceu de dividir pela área da base (2 m²).'
      }
    },
    {
      id: 'd-9m4-24',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Uma lata cilíndrica tem <b>5 cm</b> de raio e volume de <b>1.570 cm³</b>.</p><p>Usando π ≈ 3,14, qual é a altura da lata?</p>',
      alternativas: ['100 cm', '20 cm', '5 cm', '500 cm'],
      correta: 1,
      resolucao: [
        'Volume do cilindro: π · r² · h = 1.570.',
        'Área da base: 3,14 × 5 × 5 = 78,5 cm².',
        'Altura: 1.570 ÷ 78,5 = 20 cm.',
        '<span class="ok">Resposta: B) 20 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu 1.570 por 3,14 × 5, sem elevar o raio ao quadrado.',
        2: 'Quem marcou C usou o diâmetro (10 cm) no lugar do raio.',
        3: 'Quem marcou D dividiu 1.570 só por 3,14.'
      }
    },
    {
      id: 'd-9m4-25',
      descritor: '9M4',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Uma caixa cúbica tem volume de <b>27 dm³</b>.</p><p>Quanto mede a aresta da caixa, em centímetros?</p>',
      alternativas: ['9 cm', '3 cm', '90 cm', '30 cm'],
      correta: 3,
      resolucao: [
        'Volume do cubo = aresta × aresta × aresta. Que número, multiplicado 3 vezes por ele mesmo, dá 27? 3 × 3 × 3 = 27.',
        'A aresta mede 3 dm.',
        '1 dm = 10 cm: 3 dm = 30 cm.',
        '<span class="ok">Resposta: D) 30 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu 27 por 3.',
        1: 'Quem marcou B achou a aresta em decímetros (3 dm), mas não converteu para centímetros.',
        2: 'Quem marcou C dividiu 27 por 3 e multiplicou por 10.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9n12',
  titulo: 'Juros simples',
  anos: [8, 9],
  eixo: 'Números',
  descritores: ['9N12'],
  lab: { pagina: 'numeros.html', aba: 'Descontos e Juros' },
  objetivo: 'Resolver problemas que envolvem juros simples: calcular juros, montante, capital, taxa e tempo (J = C · i · t e M = C + J), com taxa e tempo na mesma unidade.',
  questoes: [
    {
      id: 'd-9n12-01',
      descritor: '9N12',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>Carla aplicou <b>R$ 500,00</b> a juros simples de <b>2% ao mês</b>, durante <b>6 meses</b>. Quanto ela recebeu de juros?</p>',
      alternativas: ['R$ 60,00', 'R$ 560,00', 'R$ 10,00', 'R$ 6.000,00'],
      correta: 0,
      resolucao: [
        'Em juros simples, os juros de cada mês são iguais e calculados sobre o capital inicial.',
        'Juros de 1 mês: 2% de 500 = 0,02 × 500 = R$ 10,00.',
        'Em 6 meses: 6 × 10 = R$ 60,00.',
        'Pela fórmula: J = C · i · t = 500 · 0,02 · 6 = 60.',
        '<span class="ok">Resposta: A) R$ 60,00</span>'
      ],
      erros: {
        1: 'Esse é o montante (capital + juros), e não só os juros.',
        2: 'Calculou os juros de apenas 1 mês.',
        3: 'Usou 2 em vez de 2% (0,02) na conta.'
      }
    },
    {
      id: 'd-9n12-02',
      descritor: '9N12',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>Seu Raimundo pegou <b>R$ 1.200,00</b> emprestados para comprar sementes, a juros simples de <b>3% ao mês</b>. Ele vai pagar tudo de uma vez, depois de <b>5 meses</b>.</p><p>Quanto ele vai pagar no total?</p>',
      alternativas: ['R$ 180,00', 'R$ 1.236,00', 'R$ 19.200,00', 'R$ 1.380,00'],
      correta: 3,
      resolucao: [
        'Juros de 1 mês: 3% de 1.200 = 0,03 × 1.200 = R$ 36,00.',
        'Juros de 5 meses: J = 1.200 · 0,03 · 5 = R$ 180,00.',
        'O total a pagar é o montante: M = C + J = 1.200 + 180 = R$ 1.380,00.',
        '<span class="ok">Resposta: D) R$ 1.380,00</span>'
      ],
      erros: {
        0: 'Esse é só o valor dos juros. Ele paga o empréstimo mais os juros.',
        1: 'Calculou os juros de apenas 1 mês.',
        2: 'Usou 3 em vez de 3% (0,03) na conta.'
      }
    },
    {
      id: 'd-9n12-03',
      descritor: '9N12',
      tipo: 'exemplo',
      nivel: 3,
      enunciado: '<p>Rita aplicou <b>R$ 2.400,00</b> a juros simples de <b>18% ao ano</b>. Ela retirou o dinheiro depois de <b>8 meses</b>.</p><p>Quanto ela recebeu de juros?</p>',
      alternativas: ['R$ 3.456,00', 'R$ 288,00', 'R$ 432,00', 'R$ 2.688,00'],
      correta: 1,
      resolucao: [
        'A taxa e o tempo precisam estar na mesma unidade. A taxa é ao ano, e o tempo está em meses.',
        '18% ao ano ÷ 12 meses = 1,5% ao mês.',
        'Juros de 1 mês: 1,5% de 2.400 = 0,015 × 2.400 = R$ 36,00.',
        'Em 8 meses: J = 2.400 · 0,015 · 8 = R$ 288,00.',
        '<span class="ok">Resposta: B) R$ 288,00</span>'
      ],
      erros: {
        0: 'Quem marcou A multiplicou 18% por 8 meses, misturando taxa ao ano com tempo em meses.',
        2: 'Quem marcou C calculou os juros de 1 ano inteiro.',
        3: 'Quem marcou D calculou o montante (capital + juros), e não só os juros.'
      }
    },
    {
      id: 'd-9n12-04',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Quanto rendem <b>R$ 1.000,00</b> aplicados a juros simples de <b>1% ao mês</b> durante <b>4 meses</b>?</p>',
      alternativas: ['R$ 10,00', 'R$ 40,00', 'R$ 1.040,00', 'R$ 400,00'],
      correta: 1,
      resolucao: [
        '1% de 1.000 = R$ 10,00 por mês.',
        'Em 4 meses: J = 1.000 · 0,01 · 4 = R$ 40,00.',
        '<span class="ok">Resposta: B) R$ 40,00</span>'
      ],
      erros: {
        0: 'Calculou os juros de apenas 1 mês.',
        2: 'Esse é o montante. A pergunta é quanto rendeu (os juros).',
        3: 'Usou 10% em vez de 1%.'
      }
    },
    {
      id: 'd-9n12-05',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Bia emprestou <b>R$ 300,00</b> para a prima, a juros simples de <b>5% ao mês</b>. Depois de <b>2 meses</b>, quanto a prima deve devolver ao todo?</p>',
      alternativas: ['R$ 30,00', 'R$ 315,00', 'R$ 330,00', 'R$ 310,00'],
      correta: 2,
      resolucao: [
        'Juros: J = 300 · 0,05 · 2 = R$ 30,00.',
        'Total a devolver: 300 + 30 = R$ 330,00.',
        '<span class="ok">Resposta: C) R$ 330,00</span>'
      ],
      erros: {
        0: 'Esse é só o valor dos juros.',
        1: 'Calculou os juros de apenas 1 mês.',
        3: 'Somou 5 × 2 = 10 reais, sem calcular a porcentagem.'
      }
    },
    {
      id: 'd-9n12-06',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A tabela mostra o saldo de uma aplicação a juros simples, mês a mês.</p><table><tr><th>Mês</th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>Saldo (R$)</td><td>500,00</td><td>520,00</td><td>540,00</td><td>560,00</td></tr></table><p>Mantendo esse ritmo, qual será o saldo no mês 6?</p>',
      alternativas: ['R$ 600,00', 'R$ 632,66', 'R$ 680,00', 'R$ 620,00'],
      correta: 3,
      resolucao: [
        'Os juros de cada mês são iguais: 520 − 500 = 540 − 520 = 560 − 540 = 20 reais.',
        'Do mês 3 ao mês 6 são mais 3 meses: 560 + 3 × 20 = R$ 620,00.',
        'Ou: 500 + 6 × 20 = R$ 620,00.',
        '<span class="ok">Resposta: D) R$ 620,00</span>'
      ],
      erros: {
        0: 'Quem marcou A contou só até o mês 5.',
        1: 'Quem marcou B fez como juros compostos (4% sobre o saldo de cada mês). Na tabela, os juros são sempre R$ 20,00.',
        2: 'Quem marcou C somou 6 meses de juros a partir do mês 3 (560 + 6 × 20).'
      }
    },
    {
      id: 'd-9n12-07',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Rui pegou <b>R$ 500,00</b> emprestados e pagou <b>R$ 75,00</b> de juros.</p><p>Quanto ele pagou ao todo?</p>',
      alternativas: ['R$ 575,00', 'R$ 425,00', 'R$ 75,00', 'R$ 650,00'],
      correta: 0,
      resolucao: [
        'O total pago é o <b>montante</b>: o valor emprestado (capital) mais os juros.',
        'M = C + J = 500 + 75 = R$ 575,00.',
        '<span class="ok">Resposta: A) R$ 575,00</span>'
      ],
      erros: {
        1: 'Quem marcou B subtraiu os juros. Mas os juros são somados ao valor emprestado.',
        2: 'Quem marcou C respondeu só os juros.',
        3: 'Quem marcou D somou os juros duas vezes.'
      }
    },
    {
      id: 'd-9n12-08',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Uma loja cobra juros simples de <b>3% ao mês</b> sobre uma prestação atrasada de <b>R$ 400,00</b>.</p><p>Quanto de juros é cobrado por <b>1 mês</b> de atraso?</p>',
      alternativas: ['R$ 1,20', 'R$ 120,00', 'R$ 12,00', 'R$ 412,00'],
      correta: 2,
      resolucao: [
        '3% = 3 ÷ 100 = 0,03.',
        'Juros de 1 mês: 0,03 × 400 = R$ 12,00.',
        '<span class="ok">Resposta: C) R$ 12,00</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou 0,3% em vez de 3%.',
        1: 'Quem marcou B calculou 30% em vez de 3%.',
        3: 'Quem marcou D somou a prestação e os juros; isso é o total a pagar.'
      }
    },
    {
      id: 'd-9n12-09',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Uma aplicação rende juros simples de <b>1% ao mês</b>.</p><p>Em <b>1 ano</b>, os juros correspondem a quantos por cento do capital?</p>',
      alternativas: ['1%', '12,68%', '120%', '12%'],
      correta: 3,
      resolucao: [
        'Em juros simples, cada mês rende o mesmo: 1% do capital.',
        'Em 12 meses: 12 × 1% = 12% do capital.',
        '<span class="ok">Resposta: D) 12%</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu que o ano tem 12 meses.',
        1: 'Quem marcou B fez como juros compostos (juros sobre juros). Em juros simples, os juros de cada mês são iguais.',
        2: 'Quem marcou C trocou 1% por 10% (10% × 12 = 120%).'
      }
    },
    {
      id: 'd-9n12-10',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Mário aplicou um dinheiro a juros simples por vários meses.</p><p>Como são os juros de cada mês?</p>',
      alternativas: [
        'Iguais, calculados sempre sobre o capital inicial',
        'Cada vez maiores, calculados sobre o saldo do mês anterior',
        'Cada vez menores, até acabarem',
        'Iguais ao capital inicial'
      ],
      correta: 0,
      resolucao: [
        'Em juros simples, a taxa é aplicada sempre sobre o capital inicial, que não muda.',
        'Por isso os juros de todos os meses são iguais. (Juros calculados sobre o saldo, que crescem a cada mês, são os juros compostos.)',
        '<span class="ok">Resposta: A) Iguais, calculados sempre sobre o capital inicial</span>'
      ],
      erros: {
        1: 'Quem marcou B descreveu os juros compostos.',
        2: 'Quem marcou C pensou que o rendimento diminui com o tempo.',
        3: 'Quem marcou D confundiu os juros com o capital.'
      }
    },
    {
      id: 'd-9n12-11',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um capital aplicado a juros simples rendeu <b>R$ 40,00</b> em <b>2 meses</b>.</p><p>Com o mesmo capital e a mesma taxa, quanto renderá em <b>6 meses</b>?</p>',
      alternativas: ['R$ 80,00', 'R$ 120,00', 'R$ 240,00', 'R$ 160,00'],
      correta: 1,
      resolucao: [
        'Em juros simples, os juros são proporcionais ao tempo.',
        'Por mês: 40 ÷ 2 = R$ 20,00.',
        'Em 6 meses: 6 × 20 = R$ 120,00.',
        '<span class="ok">Resposta: B) R$ 120,00</span>'
      ],
      erros: {
        0: 'Quem marcou A só dobrou os juros.',
        2: 'Quem marcou C multiplicou 40 por 6. Mas R$ 40,00 é o rendimento de 2 meses, e não de 1.',
        3: 'Quem marcou D multiplicou 40 por 4 (a diferença 6 − 2).'
      }
    },
    {
      id: 'd-9n12-12',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Por quantos meses é preciso aplicar <b>R$ 800,00</b>, a juros simples de <b>2% ao mês</b>, para render <b>R$ 96,00</b> de juros?</p>',
      alternativas: ['12 meses', '6 meses', '48 meses', '16 meses'],
      correta: 1,
      resolucao: [
        'Juros de 1 mês: 2% de 800 = 0,02 × 800 = R$ 16,00.',
        'Para juntar R$ 96,00: 96 ÷ 16 = 6 meses.',
        'Confira: J = 800 · 0,02 · 6 = 96.',
        '<span class="ok">Resposta: B) 6 meses</span>'
      ],
      erros: {
        0: 'Dividiu 96 por 8, que é 1% de 800. A taxa é 2%.',
        2: 'Dividiu 96 por 2, esquecendo o capital.',
        3: 'Calculou os juros de 1 mês (R$ 16,00) e parou aí.'
      }
    },
    {
      id: 'd-9n12-13',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Francisca aplicou <b>R$ 2.000,00</b> a juros simples durante <b>10 meses</b> e recebeu <b>R$ 300,00</b> de juros. Qual foi a taxa mensal?</p>',
      alternativas: ['15% ao mês', '30% ao mês', '0,15% ao mês', '1,5% ao mês'],
      correta: 3,
      resolucao: [
        'Juros por mês: 300 ÷ 10 = R$ 30,00.',
        'Taxa mensal: 30 ÷ 2.000 = 0,015 = 1,5% ao mês.',
        '<span class="ok">Resposta: D) 1,5% ao mês</span>'
      ],
      erros: {
        0: '15% (300 ÷ 2.000) é a taxa dos 10 meses juntos. Falta dividir por 10.',
        1: 'Dividiu 300 por 10 e tratou o resultado (30 reais) como porcentagem.',
        2: 'Errou a vírgula: 0,015 = 1,5%, e não 0,15%.'
      }
    },
    {
      id: 'd-9n12-14',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um boleto de <b>R$ 200,00</b> foi pago com <b>15 dias</b> de atraso. A empresa cobra juros simples de <b>0,2% ao dia</b>.</p><p>Qual foi o valor pago?</p>',
      alternativas: ['R$ 260,00', 'R$ 200,40', 'R$ 206,00', 'R$ 6,00'],
      correta: 2,
      resolucao: [
        'Juros de 1 dia: 0,2% de 200 = 0,002 × 200 = R$ 0,40.',
        'Em 15 dias: 15 × 0,40 = R$ 6,00.',
        'Valor pago: 200 + 6 = R$ 206,00.',
        '<span class="ok">Resposta: C) R$ 206,00</span>'
      ],
      erros: {
        0: 'Quem marcou A usou 2% ao dia em vez de 0,2%.',
        1: 'Quem marcou B calculou os juros de apenas 1 dia.',
        3: 'Quem marcou D calculou só os juros e esqueceu de somar o valor do boleto.'
      }
    },
    {
      id: 'd-9n12-15',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O gráfico mostra os juros acumulados de uma aplicação de <b>R$ 1.500,00</b> a juros simples.</p><p>Qual é a taxa mensal?</p><svg class="fig" viewBox="0 0 340 220" role="img"><line x1="35" y1="190" x2="330" y2="190" stroke="currentColor" stroke-width="2"/><rect x="60" y="152.5" width="44" height="37.5" class="f1" stroke="currentColor" stroke-width="2"/><text x="82" y="140.5" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">30</text><text x="82" y="208" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mês 1</text><rect x="135" y="115" width="44" height="75" class="f1" stroke="currentColor" stroke-width="2"/><text x="157" y="103" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">60</text><text x="157" y="208" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mês 2</text><rect x="210" y="77.5" width="44" height="112.5" class="f1" stroke="currentColor" stroke-width="2"/><text x="232" y="65.5" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">90</text><text x="232" y="208" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mês 3</text><rect x="285" y="40" width="44" height="150" class="f1" stroke="currentColor" stroke-width="2"/><text x="307" y="28" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">120</text><text x="307" y="208" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Mês 4</text><text x="35" y="14" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">Juros acumulados (R$)</text></svg>',
      alternativas: ['2% ao mês', '8% ao mês', '30% ao mês', '0,2% ao mês'],
      correta: 0,
      resolucao: [
        'Pelo gráfico, os juros aumentam R$ 30,00 por mês.',
        'Taxa mensal: 30 ÷ 1.500 = 0,02 = 2% ao mês.',
        '<span class="ok">Resposta: A) 2% ao mês</span>'
      ],
      erros: {
        1: 'Quem marcou B usou os juros acumulados de 4 meses (120 ÷ 1.500 = 8%) como se fossem de 1 mês.',
        2: 'Quem marcou C tomou os R$ 30,00 de juros por mês como se fossem 30%.',
        3: 'Quem marcou D errou a vírgula: 30 ÷ 1.500 = 0,02 = 2%.'
      }
    },
    {
      id: 'd-9n12-16',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Uma geladeira custa <b>R$ 1.500,00</b> à vista, ou <b>R$ 1.680,00</b> num único pagamento daqui a <b>4 meses</b>.</p><p>Qual é a taxa mensal de juros simples cobrada?</p>',
      alternativas: ['12% ao mês', '45% ao mês', '3% ao mês', '0,3% ao mês'],
      correta: 2,
      resolucao: [
        'Juros cobrados: 1.680 − 1.500 = R$ 180,00.',
        'Juros por mês: 180 ÷ 4 = R$ 45,00.',
        'Taxa mensal: 45 ÷ 1.500 = 0,03 = 3% ao mês.',
        '<span class="ok">Resposta: C) 3% ao mês</span>'
      ],
      erros: {
        0: 'Quem marcou A achou a taxa dos 4 meses juntos (180 ÷ 1.500) e não dividiu por 4.',
        1: 'Quem marcou B dividiu os R$ 180,00 de juros por 4 e tratou os R$ 45,00 como porcentagem.',
        3: 'Quem marcou D errou a vírgula: 0,03 = 3%.'
      }
    },
    {
      id: 'd-9n12-17',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Seu Chico aplicou <b>R$ 5.000,00</b> a juros simples de <b>6% ao ano</b>, durante <b>3 anos e meio</b>.</p><p>Quanto ele recebeu de juros?</p>',
      alternativas: ['R$ 900,00', 'R$ 6.050,00', 'R$ 12.600,00', 'R$ 1.050,00'],
      correta: 3,
      resolucao: [
        'Taxa e tempo na mesma unidade, o ano: 3 anos e meio = 3,5 anos.',
        'Juros de 1 ano: 6% de 5.000 = R$ 300,00.',
        'Em 3,5 anos: J = 5.000 · 0,06 · 3,5 = R$ 1.050,00.',
        '<span class="ok">Resposta: D) R$ 1.050,00</span>'
      ],
      erros: {
        0: 'Quem marcou A contou só os 3 anos inteiros.',
        1: 'Quem marcou B calculou o montante, e não só os juros.',
        2: 'Quem marcou C usou o tempo em meses (42) com a taxa ao ano.'
      }
    },
    {
      id: 'd-9n12-18',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Que capital, aplicado a juros simples de <b>2% ao mês</b> durante <b>10 meses</b>, rende <b>R$ 1.200,00</b> de juros?</p>',
      alternativas: ['R$ 6.000,00', 'R$ 60.000,00', 'R$ 240,00', 'R$ 1.000,00'],
      correta: 0,
      resolucao: [
        'Em 10 meses a 2% ao mês, os juros são 10 × 2% = 20% do capital.',
        'Então 20% do capital = 1.200, ou seja, 0,2 × C = 1.200.',
        'C = 1.200 ÷ 0,2 = R$ 6.000,00. Confira: 6.000 · 0,02 · 10 = 1.200.',
        '<span class="ok">Resposta: A) R$ 6.000,00</span>'
      ],
      erros: {
        1: 'Quem marcou B dividiu 1.200 só por 0,02, esquecendo os 10 meses.',
        2: 'Quem marcou C calculou 20% de 1.200.',
        3: 'Quem marcou D dividiu 1.200 por 1,2, como se R$ 1.200,00 fosse o montante.'
      }
    },
    {
      id: 'd-9n12-19',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Por quantos meses é preciso aplicar <b>R$ 1.500,00</b> a juros simples de <b>1,5% ao mês</b> para obter um montante de <b>R$ 1.725,00</b>?</p>',
      alternativas: ['15 meses', '10 meses', '150 meses', '115 meses'],
      correta: 1,
      resolucao: [
        'Juros: J = M − C = 1.725 − 1.500 = R$ 225,00.',
        'Juros de 1 mês: 1,5% de 1.500 = 0,015 × 1.500 = R$ 22,50.',
        'Tempo: 225 ÷ 22,50 = 10 meses.',
        '<span class="ok">Resposta: B) 10 meses</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou com 1% ao mês (R$ 15,00 por mês).',
        2: 'Quem marcou C dividiu os juros (225) por 1,5, esquecendo o capital.',
        3: 'Quem marcou D dividiu o montante (1.725) por 15, misturando montante com juros e usando 1%.'
      }
    },
    {
      id: 'd-9n12-20',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Lia pegou R$ 1.000,00 emprestados a juros simples de 3% ao mês, por 4 meses. Beto pegou R$ 1.200,00, também a juros simples, de 2,5% ao mês, por 5 meses.</p><p>Quem pagou mais juros, e quanto a mais?</p>',
      alternativas: ['Lia, R$ 30,00 a mais', 'Beto, R$ 200,00 a mais', 'Beto, R$ 30,00 a mais', 'Beto, R$ 150,00 a mais'],
      correta: 2,
      resolucao: [
        'Juros de Lia: 1.000 · 0,03 · 4 = R$ 120,00.',
        'Juros de Beto: 1.200 · 0,025 · 5 = R$ 150,00.',
        'Diferença: 150 − 120 = R$ 30,00 a mais para Beto.',
        '<span class="ok">Resposta: C) Beto, R$ 30,00 a mais</span>'
      ],
      erros: {
        0: 'Comparou só as taxas (3% é maior que 2,5%). Mas capital e tempo também contam.',
        1: 'Comparou os valores emprestados (1.200 − 1.000), e não os juros.',
        3: 'R$ 150,00 são todos os juros de Beto, e não a diferença.'
      }
    },
    {
      id: 'd-9n12-21',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Qual capital, aplicado a juros simples de <b>4% ao mês</b> durante <b>5 meses</b>, resulta num montante de <b>R$ 1.680,00</b>?</p>',
      alternativas: ['R$ 1.400,00', 'R$ 1.344,00', 'R$ 8.400,00', 'R$ 336,00'],
      correta: 0,
      resolucao: [
        'Em 5 meses, a 4% ao mês, os juros são 5 × 4% = 20% do capital.',
        'Então o montante é 100% + 20% = 120% do capital: 1,2 × C = 1.680.',
        'C = 1.680 ÷ 1,2 = R$ 1.400,00. Confira: 20% de 1.400 = 280, e 1.400 + 280 = 1.680.',
        '<span class="ok">Resposta: A) R$ 1.400,00</span>'
      ],
      erros: {
        1: 'Tirou 20% de 1.680. Mas os 20% são sobre o capital, que é menor que 1.680.',
        2: 'Dividiu 1.680 por 0,2. O montante é 120% do capital, e não 20%.',
        3: 'Calculou 20% de 1.680.'
      }
    },
    {
      id: 'd-9n12-22',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>O aluguel de <b>R$ 600,00</b> foi pago com <b>15 dias</b> de atraso. O contrato cobra juros simples de <b>2% ao mês</b> (considere o mês com 30 dias).</p><p>Qual foi o valor pago?</p>',
      alternativas: ['R$ 780,00', 'R$ 612,00', 'R$ 6,00', 'R$ 606,00'],
      correta: 3,
      resolucao: [
        '15 dias são meio mês: 15 ÷ 30 = 0,5 mês.',
        'Juros: J = 600 · 0,02 · 0,5 = R$ 6,00.',
        'Valor pago: 600 + 6 = R$ 606,00.',
        '<span class="ok">Resposta: D) R$ 606,00</span>'
      ],
      erros: {
        0: 'Quem marcou A usou 2% para cada dia de atraso (15 × 2% = 30%).',
        1: 'Quem marcou B cobrou os juros de um mês inteiro.',
        2: 'Quem marcou C calculou só os juros.'
      }
    },
    {
      id: 'd-9n12-23',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Uma moto custa <b>R$ 5.000,00</b> à vista. A prazo, paga-se <b>R$ 1.000,00</b> de entrada e <b>R$ 4.480,00</b> depois de <b>4 meses</b>.</p><p>Qual é a taxa mensal de juros simples cobrada sobre o valor financiado?</p>',
      alternativas: ['2,4% ao mês', '3% ao mês', '12% ao mês', '9,6% ao mês'],
      correta: 1,
      resolucao: [
        'Valor financiado: 5.000 − 1.000 = R$ 4.000,00 (a entrada é paga na hora).',
        'Juros: 4.480 − 4.000 = R$ 480,00 em 4 meses, ou seja, R$ 120,00 por mês.',
        'Taxa: 120 ÷ 4.000 = 0,03 = 3% ao mês.',
        '<span class="ok">Resposta: B) 3% ao mês</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou sobre o preço total (5.000). Mas a entrada já foi paga: o valor financiado é 4.000.',
        2: 'Quem marcou C achou a taxa dos 4 meses juntos e não dividiu por 4.',
        3: 'Quem marcou D fez 480 ÷ 5.000 e não dividiu por 4.'
      }
    },
    {
      id: 'd-9n12-24',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>A tabela mostra o saldo das aplicações de Ana e de Davi, de R$ 1.000,00 cada.</p><table><tr><th>Mês</th><th>Ana</th><th>Davi</th></tr><tr><td>0</td><td>R$ 1.000,00</td><td>R$ 1.000,00</td></tr><tr><td>1</td><td>R$ 1.050,00</td><td>R$ 1.050,00</td></tr><tr><td>2</td><td>R$ 1.102,50</td><td>R$ 1.100,00</td></tr><tr><td>3</td><td>R$ 1.157,63</td><td>R$ 1.150,00</td></tr></table><p>Qual aplicação é de juros simples, e com que taxa mensal?</p>',
      alternativas: [
        'A de Davi, com 5% ao mês',
        'A de Ana, com 5% ao mês',
        'A de Davi, com 15% ao mês',
        'A de Davi, com 50% ao mês'
      ],
      correta: 0,
      resolucao: [
        'Veja quanto o saldo aumenta a cada mês. Na de Davi: 50, 50 e 50 reais, sempre iguais. Na de Ana: 50; 52,50 e 55,13, cada vez maiores.',
        'Juros iguais todo mês é juros simples: é a aplicação de Davi.',
        'Taxa: 50 ÷ 1.000 = 0,05 = 5% ao mês. (A de Ana é de juros compostos: os juros são calculados sobre o saldo.)',
        '<span class="ok">Resposta: A) A de Davi, com 5% ao mês</span>'
      ],
      erros: {
        1: 'Quem marcou B escolheu a que rende mais. Mas na de Ana os juros crescem a cada mês (50; 52,50; 55,13): são juros compostos.',
        2: 'Quem marcou C usou os juros dos 3 meses juntos (150 ÷ 1.000).',
        3: 'Quem marcou D tomou os R$ 50,00 de juros por mês como se fossem 50%.'
      }
    },
    {
      id: 'd-9n12-25',
      descritor: '9N12',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Carlos dividiu <b>R$ 3.000,00</b> em duas aplicações a juros simples, por <b>6 meses</b>: <b>R$ 1.000,00</b> a <b>2% ao mês</b> e o restante a <b>1,5% ao mês</b>.</p><p>Quanto ele recebeu de juros ao todo?</p>',
      alternativas: ['R$ 315,00', 'R$ 360,00', 'R$ 300,00', 'R$ 270,00'],
      correta: 2,
      resolucao: [
        'O restante é 3.000 − 1.000 = R$ 2.000,00.',
        'Primeira: 1.000 · 0,02 · 6 = R$ 120,00. Segunda: 2.000 · 0,015 · 6 = R$ 180,00.',
        'Total de juros: 120 + 180 = R$ 300,00.',
        '<span class="ok">Resposta: C) R$ 300,00</span>'
      ],
      erros: {
        0: 'Quem marcou A usou a média das taxas (1,75%) sobre os R$ 3.000,00.',
        1: 'Quem marcou B usou 2% sobre tudo.',
        3: 'Quem marcou D usou 1,5% sobre tudo.'
      }
    }
  ]
});
