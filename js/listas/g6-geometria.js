// Listas de exercícios por descritor (Fase 3b) — Geometria: 9G5, 9G6, 9G7, 9G8 e 9G9 (25 questões cada).
// Arquivo GERADO por revisao/fontes-listas/gerar-g6-geometria.js (figuras SVG calculadas a partir das
// medidas, em escala). Reaproveitadas de geometria.js: d-9g5-01 ← g-semelhanca-1, d-9g5-04 ← g-semelhanca-3, d-9g5-05 ← g-semelhanca-4, d-9g5-12 ← g-semelhanca-6, d-9g5-20 ← g-semelhanca-8, d-9g6-01 ← g-poligonos-1, d-9g6-02 ← g-poligonos-2, d-9g6-04 ← g-poligonos-3, d-9g6-05 ← g-poligonos-4, d-9g6-12 ← g-poligonos-5, d-9g6-13 ← g-poligonos-6, d-9g6-20 ← g-poligonos-7, d-9g6-21 ← g-poligonos-8, d-9g7-02 ← g-semelhanca-2, d-9g7-12 ← g-semelhanca-5, d-9g7-20 ← g-semelhanca-7, d-9g8-01 ← g-pitagoras-1, d-9g8-02 ← g-pitagoras-2, d-9g8-04 ← g-pitagoras-3, d-9g8-05 ← g-pitagoras-4, d-9g8-12 ← g-pitagoras-5, d-9g8-13 ← g-pitagoras-6, d-9g8-20 ← g-pitagoras-7, d-9g8-21 ← g-pitagoras-8, d-9g9-01 ← g-relacoes-metricas-1, d-9g9-02 ← g-relacoes-metricas-2, d-9g9-04 ← g-relacoes-metricas-3, d-9g9-05 ← g-relacoes-metricas-4, d-9g9-12 ← g-relacoes-metricas-5, d-9g9-13 ← g-relacoes-metricas-6, d-9g9-20 ← g-relacoes-metricas-7, d-9g9-21 ← g-relacoes-metricas-8.
// Se editar à mão, rode depois:
//   node revisao/testes-listas/verificar-g6-geometria.js && node revisao/testes-listas/validar.js --fase3b trabalho/js/listas/g6-geometria.js
(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9g5',
  titulo: 'Ampliação e redução de figuras',
  anos: [8, 9],
  eixo: 'Geometria',
  descritores: ['9G5'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Polígonos' },
  objetivo: 'Reconhecer a conservação ou modificação de medidas dos lados, do perímetro, da área e dos ângulos em ampliações e reduções de figuras poligonais (lados × k, ângulos iguais, perímetro × k, área × k²).',
  questoes: [
    {
      id: 'd-9g5-01',
      descritor: '9G5',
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
      id: 'd-9g5-02',
      descritor: '9G5',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>O triângulo A\'B\'C\' é uma ampliação do triângulo ABC a partir do ponto O, com fator 2: OA\' = 2 · OA, OB\' = 2 · OB e OC\' = 2 · OC.</p><p>O lado AB mede 3 cm e o ângulo A mede 50°. Quanto medem o lado A\'B\' e o ângulo A\'?</p><svg class="fig" viewBox="0 0 300 145" role="img"><line x1="20" y1="62" x2="150" y2="112" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 5"/><line x1="20" y1="62" x2="251" y2="97.8" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 5"/><line x1="20" y1="62" x2="196.8" y2="37" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 5"/><polygon points="85,87 135.5,79.9 108.4,49.5" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="150,112 251,97.8 196.8,37" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="20" cy="62" r="4" class="f4" stroke="currentColor" stroke-width="1.5"/><text x="16" y="80" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">O</text><text x="73.9" y="93.7" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="148" y="83.6" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="107.7" y="36.5" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="138.9" y="118.7" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A\'</text><text x="263.5" y="101.5" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B\'</text><text x="196.1" y="24.1" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C\'</text><text x="111.9" y="95.3" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">3 cm</text><path d="M 100.8,84.8 A 16 16 0 0 0 93.5,73.4" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="111.8" y="69.6" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">50°</text><text x="202.5" y="118.8" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">?</text><path d="M 175.7,108.4 A 26 26 0 0 0 163.8,90" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="183.5" y="90.2" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['6 cm e 100°', '5 cm e 50°', '6 cm e 50°', '3 cm e 100°'],
      correta: 2,
      resolucao: [
        'Essa ampliação a partir de um ponto se chama <b>homotetia</b>. Cada ponto da figura se afasta de O, na mesma direção, ficando 2 vezes mais longe.',
        'Com isso, <b>todos os lados</b> ficam multiplicados pelo fator <i>k</i> = 2: A\'B\' = 2 · 3 = 6 cm.',
        'Os lados novos são paralelos aos antigos, então a "abertura" entre eles não muda: os <b>ângulos se mantêm</b>. O ângulo A\' mede 50°.',
        'Resumo: na ampliação, os lados mudam (× k) e os ângulos ficam iguais. A forma é a mesma; só o tamanho muda.',
        '<span class="ok">Resposta: C) 6 cm e 50°</span>'
      ],
      erros: {
        0: 'Quem marcou A dobrou também o ângulo; mas ampliar não muda a abertura dos ângulos.',
        1: 'Quem marcou B somou 2 ao lado (3 + 2) em vez de multiplicar por 2.',
        3: 'Quem marcou D trocou: achou que o lado fica igual e o ângulo dobra.'
      }
    },
    {
      id: 'd-9g5-03',
      descritor: '9G5',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>Na malha, cada quadradinho tem 1 cm de lado. O retângulo mede 2 cm por 3 cm.</p><p>Qual destes retângulos é uma <b>ampliação</b> dele, isto é, tem a mesma forma e é maior?</p><svg class="fig" viewBox="0 0 176 150" role="img"><line x1="10" y1="10" x2="10" y2="140" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="36" y1="10" x2="36" y2="140" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="62" y1="10" x2="62" y2="140" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="88" y1="10" x2="88" y2="140" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="114" y1="10" x2="114" y2="140" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="140" y1="10" x2="140" y2="140" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="166" y1="10" x2="166" y2="140" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="10" x2="166" y2="10" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="36" x2="166" y2="36" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="62" x2="166" y2="62" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="88" x2="166" y2="88" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="114" x2="166" y2="114" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="140" x2="166" y2="140" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><rect x="62" y="36" width="52" height="78" class="f1" stroke="currentColor" stroke-width="2.5"/><text x="88" y="128" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2 cm</text><text x="54" y="75" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">3 cm</text></svg>',
      alternativas: ['3 cm por 4 cm', '4 cm por 5 cm', '5 cm por 6 cm', '4 cm por 6 cm'],
      correta: 3,
      resolucao: [
        'Ampliar é <b>multiplicar</b> todos os lados pelo mesmo número (o fator de ampliação). Somar o mesmo número aos lados deforma a figura.',
        'Teste cada opção dividindo o lado novo pelo lado antigo correspondente. Na D: 4 ÷ 2 = 2 e 6 ÷ 3 = 2. O fator é o mesmo, 2.',
        'Na A: 3 ÷ 2 = 1,5, mas 4 ÷ 3 não é 1,5. Na B: 4 ÷ 2 = 2, mas 5 ÷ 3 não é 2. Na C: 5 ÷ 2 = 2,5, mas 6 ÷ 3 = 2. Nessas, os fatores são diferentes: a forma muda.',
        'Por isso só o retângulo de 4 cm por 6 cm é uma ampliação (fator 2).',
        '<span class="ok">Resposta: D) 4 cm por 6 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A somou 1 cm a cada lado: o retângulo fica mais "quadrado", muda de forma.',
        1: 'Quem marcou B somou 2 cm a cada lado; ampliação multiplica, não soma.',
        2: 'Quem marcou C somou 3 cm a cada lado; os lados não cresceram na mesma proporção.'
      }
    },
    {
      id: 'd-9g5-04',
      descritor: '9G5',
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
      id: 'd-9g5-05',
      descritor: '9G5',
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
      id: 'd-9g5-06',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Para a quadrilha junina, uma bandeirinha de 2 cm de largura foi ampliada com fator 3 para enfeitar o pátio.</p><p>Qual é a largura da bandeirinha ampliada?</p><svg class="fig" viewBox="0 0 290 200" role="img"><line x1="10" y1="40" x2="100" y2="40" stroke="currentColor" stroke-width="1.5"/><line x1="110" y1="30" x2="270" y2="30" stroke="currentColor" stroke-width="1.5"/><polygon points="40,40 72,40 72,88 56,72 40,88" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="140,30 236,30 236,174 188,126 140,174" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="56" y="27" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">2 cm</text><text x="36" y="64" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">3 cm</text><text x="188" y="17" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['2 cm', '5 cm', '6 cm', '18 cm'],
      correta: 2,
      resolucao: [
        'Com fator 3, cada medida da bandeirinha é multiplicada por 3.',
        'Largura ampliada: 2 × 3 = 6 cm. (A altura também: 3 × 3 = 9 cm.)',
        '<span class="ok">Resposta: C) 6 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que a largura não muda; numa ampliação todos os lados crescem.',
        1: 'Quem marcou B somou 3 em vez de multiplicar por 3.',
        3: 'Quem marcou D multiplicou por 9 (3 × 3), como se fosse área.'
      }
    },
    {
      id: 'd-9g5-07',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um quadrado de 4 cm de lado foi ampliado e virou um quadrado de 10 cm de lado.</p><p>Qual foi o fator de ampliação?</p><svg class="fig" viewBox="0 0 250 165" role="img"><rect x="20" y="92" width="48" height="48" class="f1" stroke="currentColor" stroke-width="2.5"/><rect x="110" y="20" width="120" height="120" class="f2" stroke="currentColor" stroke-width="2.5"/><text x="44" y="154" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">4 cm</text><text x="170" y="154" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">10 cm</text></svg>',
      alternativas: ['0,4', '2,5', '6', '6,25'],
      correta: 1,
      resolucao: [
        'O fator é o número que multiplica cada lado: 4 × fator = 10.',
        'Fator = 10 ÷ 4 = 2,5. Confira: 4 × 2,5 = 10.',
        '<span class="ok">Resposta: B) 2,5</span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu ao contrário (4 ÷ 10); 0,4 seria uma redução.',
        2: 'Quem marcou C calculou a diferença (10 − 4); o fator multiplica, não soma.',
        3: 'Quem marcou D dividiu as áreas (100 ÷ 16); isso é o quanto a área cresceu, k².'
      }
    },
    {
      id: 'd-9g5-08',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Lia ampliou um triângulo com fator 2, como mostra a figura.</p><p>Qual afirmação é verdadeira?</p><svg class="fig" viewBox="0 0 270 150" role="img"><polygon points="20,130 84,130 20,82" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="120,130 248,130 120,34" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="29,130 29,121 20,121" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="132,130 132,118 120,118" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="100" y="25" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">fator 2</text></svg>',
      alternativas: [
        'Os ângulos ficam 2 vezes maiores.',
        'O perímetro fica 2 vezes maior.',
        'A área fica 2 vezes maior.',
        'Cada lado aumenta 2 cm.'
      ],
      correta: 1,
      resolucao: [
        'Com fator 2, cada lado é multiplicado por 2. Somando os lados, o perímetro também fica multiplicado por 2: verdadeira.',
        'Os ângulos não mudam (a forma é a mesma). A área fica 2 × 2 = 4 vezes maior. E cada lado aumenta a sua própria medida (um lado de 3 cm, por exemplo, vira 6 cm: aumenta 3 cm, não 2 cm).',
        '<span class="ok">Resposta: B) O perímetro fica 2 vezes maior.</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que os ângulos crescem; ampliar não muda os ângulos.',
        2: 'Quem marcou C esqueceu que a área cresce nas duas direções: 2 × 2 = 4 vezes.',
        3: 'Quem marcou D confundiu "multiplicar por 2" com "somar 2".'
      }
    },
    {
      id: 'd-9g5-09',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um painel retangular de 90 cm por 60 cm vai ganhar uma miniatura para a feira de ciências, reduzida com fator <span class="frac"><span>1</span><span>3</span></span>.</p><p>Quais são as medidas da miniatura?</p><svg class="fig" viewBox="0 0 260 145" role="img"><rect x="15" y="20" width="144" height="96" class="f3" stroke="currentColor" stroke-width="2.5"/><rect x="195" y="84" width="48" height="32" class="f3" stroke="currentColor" stroke-width="2.5"/><text x="87" y="131" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">90 cm</text><text x="165" y="68" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">60 cm</text><text x="219" y="131" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['30 cm por 20 cm', '87 cm por 57 cm', '270 cm por 180 cm', '30 cm por 60 cm'],
      correta: 0,
      resolucao: [
        'Reduzir com fator <span class="frac"><span>1</span><span>3</span></span> é multiplicar cada lado por <span class="frac"><span>1</span><span>3</span></span>, ou seja, dividir por 3.',
        '90 ÷ 3 = 30 cm e 60 ÷ 3 = 20 cm.',
        '<span class="ok">Resposta: A) 30 cm por 20 cm</span>'
      ],
      erros: {
        1: 'Quem marcou B subtraiu 3 de cada lado; reduzir é dividir, não subtrair.',
        2: 'Quem marcou C multiplicou por 3, o que é uma ampliação.',
        3: 'Quem marcou D reduziu só um lado: a miniatura ficaria com outra forma.'
      }
    },
    {
      id: 'd-9g5-10',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Uma foto de 10 cm por 15 cm foi ampliada, sem mudar a forma. Na ampliação, o lado menor passou a medir 20 cm.</p><p>Quanto mede o lado maior da ampliação?</p><svg class="fig" viewBox="0 0 300 225" role="img"><rect x="20" y="40" width="60" height="90" class="f1" stroke="currentColor" stroke-width="2.5"/><rect x="130" y="20" width="120" height="180" class="f2" stroke="currentColor" stroke-width="2.5"/><text x="50" y="144" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">10 cm</text><text x="86" y="85" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">15 cm</text><text x="190" y="215" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">20 cm</text><text x="258" y="110" font-size="18" text-anchor="start" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['25 cm', '7,5 cm', '35 cm', '30 cm'],
      correta: 3,
      resolucao: [
        'Lado menor: de 10 cm para 20 cm. O fator de ampliação é 20 ÷ 10 = 2.',
        'O lado maior também é multiplicado por 2: 15 × 2 = 30 cm.',
        '<span class="ok">Resposta: D) 30 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A somou 10 cm ao lado maior, como aconteceu com o menor; mas ampliar é multiplicar.',
        1: 'Quem marcou B dividiu 15 por 2 em vez de multiplicar.',
        2: 'Quem marcou C somou 15 + 20.'
      }
    },
    {
      id: 'd-9g5-11',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um losango tem perímetro de 20 cm. Ele foi ampliado e cada lado ficou 3 vezes maior.</p><p>Qual é o perímetro do losango ampliado?</p><svg class="fig" viewBox="0 0 300 135" role="img"><polygon points="34,80 60,65 86,80 60,95" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="122.1,80 200,35 277.9,80 200,125" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="77" y="94.4" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">5 cm</text></svg>',
      alternativas: ['23 cm', '15 cm', '60 cm', '180 cm'],
      correta: 2,
      resolucao: [
        'Se cada lado fica 3 vezes maior, a soma dos lados (o perímetro) também fica 3 vezes maior.',
        '20 × 3 = 60 cm. (Cada lado: 5 cm vira 15 cm, e 4 × 15 = 60 cm.)',
        '<span class="ok">Resposta: C) 60 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A somou 3 ao perímetro.',
        1: 'Quem marcou B calculou só um lado do losango ampliado (5 × 3).',
        3: 'Quem marcou D multiplicou por 9, como se fosse área.'
      }
    },
    {
      id: 'd-9g5-12',
      descritor: '9G5',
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
      id: 'd-9g5-13',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A figura em forma de L ocupa 5 quadradinhos da malha. Ela será ampliada com fator 2 (cada lado fica 2 vezes maior).</p><p>Quantos quadradinhos iguais a esses a figura ampliada vai ocupar?</p><svg class="fig" viewBox="0 0 168 144" role="img"><line x1="12" y1="12" x2="12" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="36" y1="12" x2="36" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="60" y1="12" x2="60" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="84" y1="12" x2="84" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="108" y1="12" x2="108" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="132" y1="12" x2="132" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="156" y1="12" x2="156" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="12" x2="156" y2="12" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="36" x2="156" y2="36" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="60" x2="156" y2="60" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="84" x2="156" y2="84" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="108" x2="156" y2="108" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="132" x2="156" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><rect x="36" y="36" width="24" height="24" class="f1" stroke="currentColor" stroke-width="2"/><rect x="36" y="60" width="24" height="24" class="f1" stroke="currentColor" stroke-width="2"/><rect x="36" y="84" width="24" height="24" class="f1" stroke="currentColor" stroke-width="2"/><rect x="60" y="84" width="24" height="24" class="f1" stroke="currentColor" stroke-width="2"/><rect x="84" y="84" width="24" height="24" class="f1" stroke="currentColor" stroke-width="2"/></svg>',
      alternativas: ['10', '25', '7', '20'],
      correta: 3,
      resolucao: [
        'Com fator 2, cada quadradinho vira um quadrado de 2 por 2, que ocupa 2 × 2 = 4 quadradinhos.',
        'São 5 quadradinhos, cada um virando 4: 5 × 4 = 20 quadradinhos.',
        'A área fica multiplicada por <i>k</i>² = 2² = 4.',
        '<span class="ok">Resposta: D) 20</span>'
      ],
      erros: {
        0: 'Quem marcou A dobrou a área; mas a figura cresce na largura e na altura: 2 × 2 = 4 vezes.',
        1: 'Quem marcou B elevou o número de quadradinhos ao quadrado (5²).',
        2: 'Quem marcou C somou 2 quadradinhos.'
      }
    },
    {
      id: 'd-9g5-14',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um triângulo de área 36 cm² foi reduzido com fator <span class="frac"><span>1</span><span>3</span></span>: cada lado ficou com a terça parte da medida.</p><p>Qual é a área do triângulo reduzido?</p><svg class="fig" viewBox="0 0 270 135" role="img"><polygon points="20,110 164,110 68,38" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="200,110 248,110 216,86" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="83.6" y="86" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">36 cm²</text><text x="224" y="125" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['12 cm²', '4 cm²', '33 cm²', '108 cm²'],
      correta: 1,
      resolucao: [
        'Os lados ficam multiplicados por <span class="frac"><span>1</span><span>3</span></span>. A área, que depende de duas medidas (base e altura), fica multiplicada por <span class="frac"><span>1</span><span>3</span></span> × <span class="frac"><span>1</span><span>3</span></span> = <span class="frac"><span>1</span><span>9</span></span>.',
        '36 ÷ 9 = 4 cm².',
        '<span class="ok">Resposta: B) 4 cm²</span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu a área por 3, como os lados; a área diminui 3 × 3 = 9 vezes.',
        2: 'Quem marcou C subtraiu 3.',
        3: 'Quem marcou D multiplicou por 3, o que seria uma ampliação.'
      }
    },
    {
      id: 'd-9g5-15',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O triângulo A\'B\'C\' é uma ampliação de ABC a partir do ponto O. Na figura, OA = 4 cm e OA\' = 10 cm.</p><p>Se BC = 2 cm, quanto mede B\'C\'?</p><svg class="fig" viewBox="0 0 250 186" role="img"><line x1="20" y1="152" x2="126" y2="95.7" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 5"/><line x1="20" y1="152" x2="193.4" y2="110" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 5"/><line x1="20" y1="152" x2="171" y2="54.4" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 5"/><polygon points="62.4,129.5 89.4,135.2 80.4,113" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="126,95.7 193.4,110 171,54.4" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="20" cy="152" r="4" class="f4" stroke="currentColor" stroke-width="1.5"/><text x="16" y="170" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">O</text><text x="50.7" y="132.3" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="98.9" y="142.6" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="83.1" y="101.3" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="114.3" y="98.5" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A\'</text><text x="202.9" y="117.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B\'</text><text x="173.7" y="42.7" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C\'</text><text x="92.3" y="121.1" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">2 cm</text><text x="189.6" y="79.2" font-size="18" text-anchor="start" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['8 cm', '0,8 cm', '12,5 cm', '5 cm'],
      correta: 3,
      resolucao: [
        'O fator da ampliação é a razão entre as distâncias até O: OA\' ÷ OA = 10 ÷ 4 = 2,5.',
        'Todos os lados são multiplicados por 2,5: B\'C\' = 2 × 2,5 = 5 cm.',
        '<span class="ok">Resposta: D) 5 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A viu que OA aumentou 6 cm e somou 6 ao lado; ampliação multiplica.',
        1: 'Quem marcou B inverteu a razão (2 × 4 ÷ 10).',
        2: 'Quem marcou C multiplicou por 2,5 duas vezes, como se fosse área.'
      }
    },
    {
      id: 'd-9g5-16',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um retângulo tem perímetro de 40 cm e área de 96 cm². Ele foi reduzido com fator <span class="frac"><span>1</span><span>2</span></span> (cada lado pela metade).</p><p>Quais são o perímetro e a área do retângulo reduzido?</p><svg class="fig" viewBox="0 0 240 115" role="img"><rect x="20" y="20" width="108" height="72" class="f1" stroke="currentColor" stroke-width="2.5"/><rect x="160" y="56" width="54" height="36" class="f1" stroke="currentColor" stroke-width="2.5"/><text x="74" y="43.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">P</tspan> = 40 cm</text><text x="74" y="68.6" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">A</tspan> = 96 cm²</text><text x="187" y="74" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['20 cm e 48 cm²', '10 cm e 24 cm²', '20 cm e 24 cm²', '40 cm e 48 cm²'],
      correta: 2,
      resolucao: [
        'O perímetro acompanha os lados: 40 × <span class="frac"><span>1</span><span>2</span></span> = 20 cm.',
        'A área fica multiplicada por <span class="frac"><span>1</span><span>2</span></span> × <span class="frac"><span>1</span><span>2</span></span> = <span class="frac"><span>1</span><span>4</span></span>: 96 ÷ 4 = 24 cm².',
        'Confira: o retângulo de 12 cm por 8 cm (perímetro 40 cm, área 96 cm²) vira 6 cm por 4 cm: perímetro 20 cm e área 24 cm².',
        '<span class="ok">Resposta: C) 20 cm e 24 cm²</span>'
      ],
      erros: {
        0: 'Quem marcou A dividiu a área só por 2; ela diminui 2 × 2 = 4 vezes.',
        1: 'Quem marcou B dividiu também o perímetro por 4.',
        3: 'Quem marcou D achou que o perímetro não muda.'
      }
    },
    {
      id: 'd-9g5-17',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A cruz da figura é formada por 5 quadradinhos de 1 cm de lado. Ela será ampliada com fator 3.</p><p>Qual será o perímetro da cruz ampliada?</p><svg class="fig" viewBox="0 0 144 144" role="img"><line x1="12" y1="12" x2="12" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="36" y1="12" x2="36" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="60" y1="12" x2="60" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="84" y1="12" x2="84" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="108" y1="12" x2="108" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="132" y1="12" x2="132" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="12" x2="132" y2="12" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="36" x2="132" y2="36" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="60" x2="132" y2="60" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="84" x2="132" y2="84" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="108" x2="132" y2="108" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="12" y1="132" x2="132" y2="132" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><rect x="60" y="36" width="24" height="24" class="f2" stroke="currentColor" stroke-width="2"/><rect x="36" y="60" width="24" height="24" class="f2" stroke="currentColor" stroke-width="2"/><rect x="60" y="60" width="24" height="24" class="f2" stroke="currentColor" stroke-width="2"/><rect x="84" y="60" width="24" height="24" class="f2" stroke="currentColor" stroke-width="2"/><rect x="60" y="84" width="24" height="24" class="f2" stroke="currentColor" stroke-width="2"/></svg>',
      alternativas: ['36 cm', '108 cm', '15 cm', '12 cm'],
      correta: 0,
      resolucao: [
        'Perímetro da cruz original: contando os lados dos quadradinhos no contorno, são 12 lados de 1 cm, ou seja, 12 cm.',
        'Na ampliação com fator 3, cada lado do contorno fica 3 vezes maior. O perímetro também: 12 × 3 = 36 cm.',
        '<span class="ok">Resposta: A) 36 cm</span>'
      ],
      erros: {
        1: 'Quem marcou B multiplicou o perímetro por 9; isso vale para a área, não para o perímetro.',
        2: 'Quem marcou C multiplicou o número de quadradinhos por 3.',
        3: 'Quem marcou D calculou o perímetro da cruz original e esqueceu a ampliação.'
      }
    },
    {
      id: 'd-9g5-18',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Uma tampa circular tem 3 cm de raio. Num cartaz, ela foi desenhada ampliada, com 12 cm de raio.</p><p>A área do desenho é quantas vezes a área da tampa?</p><svg class="fig" viewBox="0 0 250 130" role="img"><circle cx="35" cy="80" r="13.5" class="f3" stroke="currentColor" stroke-width="2.5"/><circle cx="165" cy="66" r="54" class="f3" stroke="currentColor" stroke-width="2.5"/><line x1="35" y1="80" x2="48.5" y2="80" stroke="currentColor" stroke-width="2"/><line x1="165" y1="66" x2="219" y2="66" stroke="currentColor" stroke-width="2"/><text x="35" y="107.5" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">3 cm</text><text x="192" y="54" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">12 cm</text></svg>',
      alternativas: ['4 vezes', '16 vezes', '9 vezes', '144 vezes'],
      correta: 1,
      resolucao: [
        'Fator de ampliação: 12 ÷ 3 = 4. O raio e a circunferência ficam 4 vezes maiores.',
        'A área do círculo depende do raio ao quadrado. Então ela fica multiplicada por <i>k</i>² = 4² = 16.',
        'Confira: π · 12² = 144π e π · 3² = 9π; 144π ÷ 9π = 16.',
        '<span class="ok">Resposta: B) 16 vezes</span>'
      ],
      erros: {
        0: 'Quem marcou A usou o fator dos raios; a área cresce k² = 16 vezes.',
        2: 'Quem marcou C calculou a diferença dos raios (12 − 3).',
        3: 'Quem marcou D elevou 12 ao quadrado e esqueceu de comparar com a tampa.'
      }
    },
    {
      id: 'd-9g5-19',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Na malha estão o triângulo T e outros quatro triângulos.</p><p>Qual deles é uma <b>redução</b> de T com fator <span class="frac"><span>1</span><span>2</span></span>?</p><svg class="fig" viewBox="0 0 406 107" role="img"><line x1="8" y1="8" x2="8" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="21" y1="8" x2="21" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="8" x2="34" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="47" y1="8" x2="47" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="60" y1="8" x2="60" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="73" y1="8" x2="73" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="86" y1="8" x2="86" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="99" y1="8" x2="99" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="112" y1="8" x2="112" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="125" y1="8" x2="125" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="138" y1="8" x2="138" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="151" y1="8" x2="151" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="164" y1="8" x2="164" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="177" y1="8" x2="177" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="190" y1="8" x2="190" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="203" y1="8" x2="203" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="216" y1="8" x2="216" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="229" y1="8" x2="229" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="242" y1="8" x2="242" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="255" y1="8" x2="255" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="268" y1="8" x2="268" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="281" y1="8" x2="281" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="294" y1="8" x2="294" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="307" y1="8" x2="307" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="320" y1="8" x2="320" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="333" y1="8" x2="333" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="346" y1="8" x2="346" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="359" y1="8" x2="359" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="372" y1="8" x2="372" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="385" y1="8" x2="385" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="398" y1="8" x2="398" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="8" y1="8" x2="398" y2="8" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="8" y1="21" x2="398" y2="21" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="8" y1="34" x2="398" y2="34" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="8" y1="47" x2="398" y2="47" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="8" y1="60" x2="398" y2="60" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="8" y1="73" x2="398" y2="73" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="8" y1="86" x2="398" y2="86" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="8" y1="99" x2="398" y2="99" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><polygon points="21,73 99,73 21,21" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="60" y="88.6" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">T</text><polygon points="125,73 177,73 125,47" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="151" y="88.6" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">1</text><polygon points="203,73 242,73 203,21" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="222.5" y="88.6" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">2</text><polygon points="268,73 307,73 268,47" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="287.5" y="88.6" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">3</text><polygon points="333,73 398,73 333,34" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="365.5" y="88.6" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">4</text></svg>',
      alternativas: ['Figura 1', 'Figura 2', 'Figura 3', 'Figura 4'],
      correta: 2,
      resolucao: [
        'T tem catetos de 6 e 4 quadradinhos. Com fator <span class="frac"><span>1</span><span>2</span></span>, os dois catetos ficam pela metade: 3 e 2 quadradinhos.',
        'Figura 1: 4 e 2 (tirou 2 de cada). Figura 2: 3 e 4 (só um lado mudou). Figura 4: 5 e 3 (tirou 1 de cada).',
        'Só a figura 3 tem catetos de 3 e 2.',
        '<span class="ok">Resposta: C) Figura 3</span>'
      ],
      erros: {
        0: 'Quem marcou A subtraiu 2 quadradinhos de cada cateto: a forma muda.',
        1: 'Quem marcou B reduziu só um dos catetos.',
        3: 'Quem marcou D subtraiu 1 quadradinho de cada cateto.'
      }
    },
    {
      id: 'd-9g5-20',
      descritor: '9G5',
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
    },
    {
      id: 'd-9g5-21',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Duas pipas têm a mesma forma. A área da menor é 600 cm² e a da maior é 2.400 cm². A vareta comprida da menor mede 40 cm.</p><p>Quanto mede a vareta comprida da maior?</p><svg class="fig" viewBox="0 0 270 185" role="img"><polygon points="75,71 96,85 75,127 54,85" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="200,47 242,75 200,159 158,75" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="75" y1="71" x2="75" y2="127" stroke="currentColor" stroke-width="1.5"/><line x1="96" y1="85" x2="54" y2="85" stroke="currentColor" stroke-width="1.5"/><line x1="200" y1="47" x2="200" y2="159" stroke="currentColor" stroke-width="1.5"/><line x1="242" y1="75" x2="158" y2="75" stroke="currentColor" stroke-width="1.5"/><text x="75" y="141" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">600 cm²</text><text x="51" y="105" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">40 cm</text><text x="200" y="173" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">2.400 cm²</text><text x="192" y="120" font-size="18" text-anchor="end" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['160 cm', '640 cm', '20 cm', '80 cm'],
      correta: 3,
      resolucao: [
        'Razão entre as áreas: 2.400 ÷ 600 = 4. A área cresce com o quadrado do fator: <i>k</i>² = 4.',
        'Então o fator dos comprimentos é <i>k</i> = 2, pois 2 × 2 = 4.',
        'Vareta da maior: 40 × 2 = 80 cm.',
        '<span class="ok">Resposta: D) 80 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A multiplicou a vareta pela razão das áreas (4); comprimentos crescem só k = 2 vezes.',
        1: 'Quem marcou B multiplicou por 16 (4²).',
        2: 'Quem marcou C dividiu por 2 em vez de multiplicar.'
      }
    },
    {
      id: 'd-9g5-22',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Um quadrado de 4 cm de lado foi ampliado com fator 3. Depois, o quadrado obtido foi reduzido com fator <span class="frac"><span>1</span><span>2</span></span>.</p><p>Qual é a área do quadrado final?</p><svg class="fig" viewBox="0 0 260 140" role="img"><rect x="15" y="86" width="24" height="24" class="f1" stroke="currentColor" stroke-width="2.5"/><rect x="80" y="38" width="72" height="72" class="f2" stroke="currentColor" stroke-width="2.5"/><rect x="205" y="74" width="36" height="36" class="f3" stroke="currentColor" stroke-width="2.5"/><text x="27" y="124" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">4 cm</text><text x="116" y="124" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">fator 3</text><text x="223" y="124" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">fator ½</text><text x="223" y="92" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['24 cm²', '144 cm²', '36 cm²', '4 cm²'],
      correta: 2,
      resolucao: [
        'Ampliação: 4 × 3 = 12 cm de lado.',
        'Redução: 12 ÷ 2 = 6 cm de lado.',
        'Área final: 6 × 6 = 36 cm². (Fator total: 3 × <span class="frac"><span>1</span><span>2</span></span> = 1,5; área × 1,5² = 2,25: 16 × 2,25 = 36.)',
        '<span class="ok">Resposta: C) 36 cm²</span>'
      ],
      erros: {
        0: 'Quem marcou A multiplicou a área original (16 cm²) por 1,5, esquecendo de elevar o fator ao quadrado.',
        1: 'Quem marcou B parou na ampliação (12 × 12).',
        3: 'Quem marcou D aplicou só a redução ao lado original (2 × 2).'
      }
    },
    {
      id: 'd-9g5-23',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>O triângulo A\'B\'C\' é uma redução de ABC a partir do ponto O, com OA = 6 cm e OA\' = 4 cm.</p><p>Se a área de ABC é 27 cm², qual é a área de A\'B\'C\'?</p><svg class="fig" viewBox="0 0 260 228" role="img"><line x1="20" y1="178" x2="150" y2="155.1" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 5"/><line x1="20" y1="178" x2="190.4" y2="189" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 5"/><line x1="20" y1="178" x2="172.6" y2="93.1" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 5"/><polygon points="150,155.1 190.4,189 172.6,93.1" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="106.7,162.7 133.6,185.3 121.7,121.4" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="20" cy="178" r="4" class="f4" stroke="currentColor" stroke-width="1.5"/><text x="16" y="196" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">O</text><text x="138.1" y="160.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="195.8" y="200.9" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="173" y="80.1" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="94.8" y="168" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A\'</text><text x="139" y="197.2" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B\'</text><text x="122.1" y="108.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C\'</text><text x="198.4" y="141.7" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">27 cm²</text><text x="120.7" y="156.5" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['12 cm²', '18 cm²', '25 cm²', '8 cm²'],
      correta: 0,
      resolucao: [
        'Fator de redução: OA\' ÷ OA = 4 ÷ 6 = <span class="frac"><span>2</span><span>3</span></span>.',
        'A área fica multiplicada pelo quadrado do fator: <span class="frac"><span>2</span><span>3</span></span> × <span class="frac"><span>2</span><span>3</span></span> = <span class="frac"><span>4</span><span>9</span></span>.',
        '27 × <span class="frac"><span>4</span><span>9</span></span> = 108 ÷ 9 = 12 cm².',
        '<span class="ok">Resposta: A) 12 cm²</span>'
      ],
      erros: {
        1: 'Quem marcou B multiplicou a área por <span class="frac"><span>2</span><span>3</span></span>, como se fosse um lado.',
        2: 'Quem marcou C subtraiu 2 (a diferença entre 6 cm e 4 cm).',
        3: 'Quem marcou D elevou o fator ao cubo, como se fosse volume.'
      }
    },
    {
      id: 'd-9g5-24',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Um retângulo de área 20 cm² e perímetro 18 cm foi ampliado, sem mudar a forma. O perímetro passou a ser 54 cm.</p><p>Qual é a área do retângulo ampliado?</p>',
      alternativas: ['60 cm²', '180 cm²', '56 cm²', '540 cm²'],
      correta: 1,
      resolucao: [
        'O perímetro cresce com o fator: 54 ÷ 18 = 3. Então <i>k</i> = 3.',
        'A área cresce com <i>k</i>² = 9: 20 × 9 = 180 cm².',
        'Confira: o retângulo de 5 cm por 4 cm (perímetro 18 cm, área 20 cm²) vira 15 cm por 12 cm, com perímetro 54 cm e área 180 cm².',
        '<span class="ok">Resposta: B) 180 cm²</span>'
      ],
      erros: {
        0: 'Quem marcou A multiplicou a área por 3, como o perímetro.',
        2: 'Quem marcou C somou à área o aumento do perímetro (20 + 36).',
        3: 'Quem marcou D multiplicou por 27 (3³), como se fosse volume.'
      }
    },
    {
      id: 'd-9g5-25',
      descritor: '9G5',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>O logotipo da quadrilha da escola tem área de 15 cm². Para a camiseta, ele foi ampliado sem mudar a forma e ficou com 135 cm² de área.</p><p>Qual foi o fator de ampliação dos lados?</p><svg class="fig" viewBox="0 0 260 228" role="img"><polygon points="25,200 52,200 52,173 38.5,137 25,173" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="110,200 191,200 191,119 150.5,11 110,119" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="38.5" y="214" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">15 cm²</text><text x="150.5" y="160" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">135 cm²</text></svg>',
      alternativas: ['3', '9', '4,5', '120'],
      correta: 0,
      resolucao: [
        'Razão entre as áreas: 135 ÷ 15 = 9.',
        'A área fica multiplicada por <i>k</i>². Então <i>k</i>² = 9 e <i>k</i> = 3, pois 3 × 3 = 9.',
        'Os lados ficaram 3 vezes maiores.',
        '<span class="ok">Resposta: A) 3</span>'
      ],
      erros: {
        1: 'Quem marcou B confundiu o aumento da área (9 vezes) com o dos lados.',
        2: 'Quem marcou C dividiu 9 por 2 em vez de tirar a raiz quadrada.',
        3: 'Quem marcou D calculou a diferença das áreas.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9g6',
  titulo: 'Polígonos: ângulos, diagonais e mosaicos',
  anos: [7, 8, 9],
  eixo: 'Geometria',
  descritores: ['9G6'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Polígonos' },
  objetivo: 'Resolver problemas usando propriedades dos polígonos: soma dos ângulos internos, ângulos interno e externo de polígonos regulares, número de diagonais e ladrilhamentos (mosaicos).',
  questoes: [
    {
      id: 'd-9g6-01',
      descritor: '9G6',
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
      id: 'd-9g6-02',
      descritor: '9G6',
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
      id: 'd-9g6-03',
      descritor: '9G6',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>Num polígono regular, cada ângulo interno mede 140°. A figura mostra só uma parte dele.</p><p>Quantos lados tem esse polígono?</p><svg class="fig" viewBox="0 0 300 215" role="img"><polyline points="40,190 118,190 177.8,139.9 191.3,63" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="118" y1="190" x2="188" y2="190" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><path d="M 94,190 A 24 24 0 0 1 136.4,174.6" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="103" y="148.7" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">140°</text><path d="M 158,190 A 40 40 0 0 0 148.6,164.3" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="168.7" y="171.5" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text><text x="183.3" y="43" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor">…</text><text x="34" y="174" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor">…</text></svg>',
      alternativas: ['40', '9', '4,5', '7'],
      correta: 1,
      resolucao: [
        'Em cada vértice, o ângulo interno e o ângulo externo (entre um lado e o prolongamento do lado anterior) somam 180°.',
        'Ângulo externo: 180° − 140° = 40°.',
        'Quem dá a volta no polígono vira, ao todo, 360°. Como o polígono é regular, os ângulos externos são iguais: 360° ÷ 40° = 9 cantos, ou seja, <b>9 lados</b>.',
        'Confira: soma dos ângulos internos de um polígono de 9 lados = (9 − 2) · 180° = 1.260°, e 9 × 140° = 1.260°.',
        '<span class="ok">Resposta: B) 9</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou o ângulo externo e parou aí.',
        2: 'Quem marcou C dividiu 180° por 40°; a volta completa tem 360°.',
        3: 'Quem marcou D achou o número de triângulos (9 − 2 = 7), não o de lados.'
      }
    },
    {
      id: 'd-9g6-04',
      descritor: '9G6',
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
      id: 'd-9g6-05',
      descritor: '9G6',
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
      id: 'd-9g6-06',
      descritor: '9G6',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Os alvéolos de um favo de mel têm a forma de hexágonos regulares.</p><p>Quanto mede cada ângulo interno de um alvéolo?</p><svg class="fig" viewBox="0 0 290 210" role="img"><polygon points="194,120 172,81.9 128,81.9 106,120 128,158.1 172,158.1" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="194,43.8 172,5.7 128,5.7 106,43.8 128,81.9 172,81.9" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="260,81.9 238,43.8 194,43.8 172,81.9 194,120 238,120" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="260,158.1 238,120 194,120 172,158.1 194,196.2 238,196.2" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M 117,100.9 A 22 22 0 0 1 117,139.1" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="142" y="120" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['60°', '720°', '135°', '120°'],
      correta: 3,
      resolucao: [
        'Soma dos ângulos internos do hexágono: (6 − 2) · 180° = 4 · 180° = 720°.',
        'Os 6 ângulos são iguais: 720° ÷ 6 = 120°. (Por isso 3 alvéolos se encaixam em cada vértice: 3 × 120° = 360°.)',
        '<span class="ok">Resposta: D) 120°</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou o ângulo externo (360° ÷ 6).',
        1: 'Quem marcou B calculou a soma de todos os ângulos internos.',
        2: 'Quem marcou C usou o ângulo do octógono regular.'
      }
    },
    {
      id: 'd-9g6-07',
      descritor: '9G6',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A figura mostra um octógono (8 lados) com um vértice destacado.</p><p>Quantas diagonais saem desse vértice?</p><svg class="fig" viewBox="0 0 260 220" role="img"><polygon points="211.3,76.3 163.7,28.7 96.3,28.7 48.7,76.3 48.7,143.7 96.3,191.3 163.7,191.3 211.3,143.7" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="48.7" cy="143.7" r="7" class="f2" stroke="currentColor" stroke-width="1.5"/></svg>',
      alternativas: ['8', '6', '5', '20'],
      correta: 2,
      resolucao: [
        'Uma diagonal liga o vértice a outro vértice que <b>não</b> é vizinho dele.',
        'Dos 8 vértices, ficam de fora o próprio vértice e os 2 vizinhos: 8 − 3 = 5 diagonais.',
        '<span class="ok">Resposta: C) 5</span>'
      ],
      erros: {
        0: 'Quem marcou A contou o número de lados.',
        1: 'Quem marcou B contou os triângulos formados (8 − 2), não as diagonais.',
        3: 'Quem marcou D calculou o total de diagonais do octógono.'
      }
    },
    {
      id: 'd-9g6-08',
      descritor: '9G6',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Quatro ângulos internos de um pentágono medem 100°, 110°, 120° e 95°.</p><p>Quanto mede o quinto ângulo?</p><svg class="fig" viewBox="0 0 300 230" role="img"><polygon points="70,205 210,205 242.5,115.7 175,35.3 54.9,119.4" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M 66.2,183.3 A 22 22 0 0 1 92,205" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="95.7" y="174.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">100°</text><path d="M 188,205 A 22 22 0 0 1 217.5,184.3" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="187.1" y="172.2" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">110°</text><path d="M 235,136.4 A 22 22 0 0 1 228.4,98.9" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="203.1" y="122.7" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">120°</text><path d="M 189.1,52.1 A 22 22 0 0 1 157,47.9" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="169.8" y="75" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">95°</text><path d="M 72.9,106.8 A 22 22 0 0 1 58.7,141.1" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="91.9" y="134.7" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['115°', '108°', '425°', '475°'],
      correta: 0,
      resolucao: [
        'Soma dos ângulos internos do pentágono: (5 − 2) · 180° = 540°.',
        'Soma dos quatro ângulos dados: 100° + 110° + 120° + 95° = 425°.',
        'Quinto ângulo: 540° − 425° = 115°.',
        '<span class="ok">Resposta: A) 115°</span>'
      ],
      erros: {
        1: 'Quem marcou B usou o ângulo do pentágono regular; mas este pentágono tem ângulos diferentes.',
        2: 'Quem marcou C somou os quatro ângulos e parou aí.',
        3: 'Quem marcou D usou 5 × 180° = 900° como soma (um triângulo por lado).'
      }
    },
    {
      id: 'd-9g6-09',
      descritor: '9G6',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Num vértice de um polígono, o ângulo interno mede 105°. O lado foi prolongado (linha tracejada).</p><p>Quanto mede o ângulo externo marcado com "?"?</p><svg class="fig" viewBox="0 0 270 175" role="img"><polyline points="30,150 150,150 181.1,34.1" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="150" y1="150" x2="250" y2="150" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><path d="M 124,150 A 26 26 0 0 1 156.7,124.9" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="122" y="113.5" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">105°</text><path d="M 184,150 A 34 34 0 0 0 158.8,117.2" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="188.1" y="120.8" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['255°', '105°', '75°', '15°'],
      correta: 2,
      resolucao: [
        'O ângulo interno e o externo ficam lado a lado sobre a mesma reta: juntos formam 180°.',
        'Ângulo externo: 180° − 105° = 75°.',
        '<span class="ok">Resposta: C) 75°</span>'
      ],
      erros: {
        0: 'Quem marcou A fez 360° − 105°; os dois ângulos formam meia volta, 180°.',
        1: 'Quem marcou B achou que o externo é igual ao interno.',
        3: 'Quem marcou D fez 105° − 90°.'
      }
    },
    {
      id: 'd-9g6-10',
      descritor: '9G6',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Bia vai cobrir um piso só com triângulos equiláteros iguais, sem buracos nem sobreposições. Já colocou 2 triângulos em volta do ponto destacado.</p><p>Quantos triângulos ainda faltam para fechar a volta nesse ponto?</p><svg class="fig" viewBox="0 0 280 240" role="img"><polygon points="140,120 230,120 185,42.1" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="140,120 185,42.1 95,42.1" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="140" cy="120" r="6" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="140" cy="120" r="90" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="6 5"/></svg>',
      alternativas: ['3', '4', '6', '2'],
      correta: 1,
      resolucao: [
        'Cada ângulo do triângulo equilátero mede 60°. Em volta do ponto, os ângulos precisam somar 360°.',
        'Cabem 360° ÷ 60° = 6 triângulos ao todo. Já há 2, então faltam 6 − 2 = 4.',
        '<span class="ok">Resposta: B) 4</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que cada triângulo ocupa 120°.',
        2: 'Quem marcou C contou o total de triângulos em volta do ponto, sem descontar os 2 já colocados.',
        3: 'Quem marcou D contou só os triângulos que já estão na figura.'
      }
    },
    {
      id: 'd-9g6-11',
      descritor: '9G6',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Em cada vértice do hexágono da figura, um lado foi prolongado e o ângulo externo foi marcado.</p><p>Qual é a soma dos 6 ângulos externos?</p><svg class="fig" viewBox="0 0 300 250" role="img"><polygon points="95,190 195,190 240,136.4 210.9,56.5 133.6,35.8 67.5,114.6" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="95" y1="190" x2="108.7" y2="227.6" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 5"/><path d="M 101.2,206.9 A 18 18 0 0 0 113,190" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="195" y1="190" x2="235" y2="190" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 5"/><path d="M 213,190 A 18 18 0 0 0 206.6,176.2" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="240" y1="136.4" x2="265.7" y2="105.7" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 5"/><path d="M 251.6,122.6 A 18 18 0 0 0 233.8,119.5" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="210.9" y1="56.5" x2="197.2" y2="18.9" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 5"/><path d="M 204.8,39.6 A 18 18 0 0 0 193.5,51.8" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="133.6" y1="35.8" x2="95" y2="25.4" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 5"/><path d="M 116.3,31.1 A 18 18 0 0 0 122.1,49.6" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="67.5" y1="114.6" x2="41.8" y2="145.2" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 5"/><path d="M 56,128.4 A 18 18 0 0 0 73.7,131.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
      alternativas: ['720°', '180°', '1.080°', '360°'],
      correta: 3,
      resolucao: [
        'Imagine uma formiga andando por cima dos lados. Em cada vértice ela vira o ângulo externo, e ao voltar ao início deu uma volta completa.',
        'Uma volta completa tem 360°. Isso vale para qualquer polígono convexo, regular ou não.',
        'Pela conta: os 6 pares interno + externo somam 6 × 180° = 1.080°; os internos somam (6 − 2) · 180° = 720°; sobram 1.080° − 720° = 360°.',
        '<span class="ok">Resposta: D) 360°</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a soma dos ângulos internos.',
        1: 'Quem marcou B achou que os externos somam meia volta (180°); eles somam uma volta inteira.',
        2: 'Quem marcou C somou internos e externos juntos.'
      }
    },
    {
      id: 'd-9g6-12',
      descritor: '9G6',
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
      id: 'd-9g6-13',
      descritor: '9G6',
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
      id: 'd-9g6-14',
      descritor: '9G6',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um robô percorre o contorno de um polígono regular. Em cada canto, ele vira 24° e segue em frente, até voltar ao ponto de partida.</p><p>Quantos lados tem esse polígono?</p><svg class="fig" viewBox="0 0 300 230" role="img"><polyline points="30,200 110,200 183.1,167.5 236.6,108 261.3,31.9" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="110" y1="200" x2="172" y2="200" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><path d="M 156,200 A 46 46 0 0 0 152,181.3" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="170.6" y="187.1" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">24°</text><circle cx="30" cy="200" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="110" cy="200" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="183.1" cy="167.5" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="236.6" cy="108" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="265.3" y="17.9" font-size="20" text-anchor="middle" dy=".35em" fill="currentColor">…</text></svg>',
      alternativas: ['15', '7,5', '156', '24'],
      correta: 0,
      resolucao: [
        'Os 24° que o robô vira em cada canto são o ângulo externo do polígono.',
        'Ao voltar ao início, ele girou 360° ao todo: 360° ÷ 24° = 15 cantos, ou seja, 15 lados.',
        '<span class="ok">Resposta: A) 15</span>'
      ],
      erros: {
        1: 'Quem marcou B dividiu 180° por 24°; a volta completa tem 360°.',
        2: 'Quem marcou C calculou o ângulo interno (180° − 24°).',
        3: 'Quem marcou D confundiu o número de lados com o ângulo.'
      }
    },
    {
      id: 'd-9g6-15',
      descritor: '9G6',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O número de diagonais de um polígono convexo de <i>n</i> lados é d = <span class="frac"><span><i>n</i> · (<i>n</i> − 3)</span><span>2</span></span>.</p><p>Quantos lados tem um polígono com 14 diagonais?</p>',
      alternativas: ['5', '6', '7', '14'],
      correta: 2,
      resolucao: [
        'Teste valores de <i>n</i> na fórmula:',
        '<i>n</i> = 5: <span class="frac"><span>5 · 2</span><span>2</span></span> = 5. <i>n</i> = 6: <span class="frac"><span>6 · 3</span><span>2</span></span> = 9. <i>n</i> = 7: <span class="frac"><span>7 · 4</span><span>2</span></span> = 14.',
        'O polígono tem 7 lados (heptágono).',
        '<span class="ok">Resposta: C) 7</span>'
      ],
      erros: {
        0: 'Quem marcou A lembrou que o pentágono tem 5 diagonais, não 14.',
        1: 'Quem marcou B errou a conta: o hexágono tem 9 diagonais.',
        3: 'Quem marcou D confundiu o número de diagonais com o número de lados.'
      }
    },
    {
      id: 'd-9g6-16',
      descritor: '9G6',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A frente da casinha de bonecas é um pentágono formado por um quadrado e um triângulo equilátero (lados iguais).</p><p>Quanto mede o ângulo interno do pentágono marcado com "?"?</p><svg class="fig" viewBox="0 0 300 240" role="img"><polygon points="90,225 200,225 200,115 145,19.7 90,115" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="90" y1="115" x2="200" y2="115" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="102,225 102,213 90,213" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="200,213 188,213 188,225" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M 200,139 A 24 24 0 0 1 188,94.2" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="163.3" y="124.8" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text><line x1="123.6" y1="70.9" x2="111.4" y2="63.9" stroke="currentColor" stroke-width="2"/><line x1="166.4" y1="70.9" x2="178.6" y2="63.9" stroke="currentColor" stroke-width="2"/><line x1="145" y1="122" x2="145" y2="108" stroke="currentColor" stroke-width="2"/></svg>',
      alternativas: ['90°', '120°', '108°', '150°'],
      correta: 3,
      resolucao: [
        'O ângulo marcado é formado por duas partes: o canto do quadrado e o canto do triângulo.',
        'Canto do quadrado: 90°. Canto do triângulo equilátero: 180° ÷ 3 = 60°.',
        'Ângulo do pentágono: 90° + 60° = 150°.',
        '<span class="ok">Resposta: D) 150°</span>'
      ],
      erros: {
        0: 'Quem marcou A considerou só o canto do quadrado.',
        1: 'Quem marcou B somou 60° duas vezes.',
        2: 'Quem marcou C usou o ângulo do pentágono regular; mas este pentágono não é regular.'
      }
    },
    {
      id: 'd-9g6-17',
      descritor: '9G6',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>No piso de uma praça, dois octógonos regulares se encontram no ponto destacado. O espaço que sobra nesse ponto vai receber outra lajota.</p><p>Quanto mede o ângulo que sobra, marcado com "?"?</p><svg class="fig" viewBox="0 0 330 205" role="img"><polygon points="152.3,71.3 118.7,37.7 71.3,37.7 37.7,71.3 37.7,118.7 71.3,152.3 118.7,152.3 152.3,118.7" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="266.8,71.3 233.3,37.7 185.8,37.7 152.3,71.3 152.3,118.7 185.8,152.3 233.3,152.3 266.8,118.7" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="152.3" cy="118.7" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><path d="M 136.7,134.3 A 22 22 0 0 0 167.8,134.3" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="152.3" y="154.7" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['45°', '90°', '135°', '270°'],
      correta: 1,
      resolucao: [
        'Ângulo interno do octógono regular: (8 − 2) · 180° ÷ 8 = 1.080° ÷ 8 = 135°.',
        'Os dois octógonos ocupam 135° + 135° = 270° em volta do ponto.',
        'Sobram 360° − 270° = 90°: o espaço é exatamente um canto de quadrado.',
        '<span class="ok">Resposta: B) 90°</span>'
      ],
      erros: {
        0: 'Quem marcou A usou o ângulo externo do octógono.',
        2: 'Quem marcou C deu o ângulo de um octógono, não o que sobra.',
        3: 'Quem marcou D somou os dois octógonos e parou aí.'
      }
    },
    {
      id: 'd-9g6-18',
      descritor: '9G6',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Os ângulos internos de um quadrilátero medem <i>x</i>, 2<i>x</i>, 3<i>x</i> e 4<i>x</i>.</p><p>Quanto mede o maior desses ângulos?</p><svg class="fig" viewBox="0 0 300 215" role="img"><polygon points="40,190 190,190 270.9,131.2 242.3,43.1" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M 72.4,166.5 A 40 40 0 0 1 80,190" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="97.1" y="171.5" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><path d="M 168,190 A 22 22 0 0 1 207.8,177.1" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="177.6" y="152" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">4<tspan font-style="italic">x</tspan></text><path d="M 253.1,144.2 A 22 22 0 0 1 264.1,110.3" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="232.9" y="118.9" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">3<tspan font-style="italic">x</tspan></text><path d="M 249.1,64 A 22 22 0 0 1 224.5,56" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="229.9" y="81.1" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">2<tspan font-style="italic">x</tspan></text></svg>',
      alternativas: ['36°', '90°', '144°', '72°'],
      correta: 2,
      resolucao: [
        'A soma dos ângulos internos do quadrilátero é 360°.',
        '<i>x</i> + 2<i>x</i> + 3<i>x</i> + 4<i>x</i> = 10<i>x</i> = 360°, logo <i>x</i> = 36°.',
        'O maior ângulo é 4<i>x</i> = 4 · 36° = 144°.',
        '<span class="ok">Resposta: C) 144°</span>'
      ],
      erros: {
        0: 'Quem marcou A achou o valor de <i>x</i> e parou aí.',
        1: 'Quem marcou B dividiu 360° por 4, como se os ângulos fossem iguais.',
        3: 'Quem marcou D usou 180° como soma dos ângulos, como no triângulo: <i>x</i> = 18° e 4<i>x</i> = 72°.'
      }
    },
    {
      id: 'd-9g6-19',
      descritor: '9G6',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>O logotipo do time é um pentágono regular dividido em 5 triângulos iguais, ligando o centro aos vértices.</p><p>Quanto mede o ângulo marcado com "?" num desses triângulos?</p><svg class="fig" viewBox="0 0 280 240" role="img"><polygon points="140,25 44.9,94.1 81.2,205.9 198.8,205.9 235.1,94.1" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="140,125 44.9,94.1 81.2,205.9" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="140" y1="125" x2="140" y2="25" stroke="currentColor" stroke-width="1.8"/><line x1="140" y1="125" x2="44.9" y2="94.1" stroke="currentColor" stroke-width="1.8"/><line x1="140" y1="125" x2="81.2" y2="205.9" stroke="currentColor" stroke-width="1.8"/><line x1="140" y1="125" x2="198.8" y2="205.9" stroke="currentColor" stroke-width="1.8"/><line x1="140" y1="125" x2="235.1" y2="94.1" stroke="currentColor" stroke-width="1.8"/><path d="M 69.6,102.1 A 26 26 0 0 1 52.9,118.8" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="73.2" y="122.4" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text><circle cx="140" cy="125" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/></svg>',
      alternativas: ['54°', '72°', '108°', '36°'],
      correta: 0,
      resolucao: [
        'No centro, os 5 triângulos dividem a volta completa: 360° ÷ 5 = 72° para cada um.',
        'Cada triângulo é isósceles (os dois lados que saem do centro são iguais), então os ângulos da base são iguais.',
        'Ângulos da base: (180° − 72°) ÷ 2 = 108° ÷ 2 = 54°. (Confira: 2 × 54° = 108°, o ângulo interno do pentágono.)',
        '<span class="ok">Resposta: A) 54°</span>'
      ],
      erros: {
        1: 'Quem marcou B deu o ângulo do centro, não o da base.',
        2: 'Quem marcou C deu o ângulo interno do pentágono inteiro.',
        3: 'Quem marcou D dividiu 72° por 2.'
      }
    },
    {
      id: 'd-9g6-20',
      descritor: '9G6',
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
      id: 'd-9g6-21',
      descritor: '9G6',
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
    },
    {
      id: 'd-9g6-22',
      descritor: '9G6',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Num mosaico, em cada vértice se encontram três polígonos regulares diferentes: um quadrado, um hexágono e um terceiro polígono, que ocupa o espaço marcado com "?".</p><p>Qual é o terceiro polígono?</p><svg class="fig" viewBox="0 0 280 200" role="img"><polygon points="170,140 250,140 250,60 170,60" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="170,140 170,60 100.7,20 31.4,60 31.4,140 100.7,180" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="170" cy="140" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><path d="M 140.6,157 A 34 34 0 0 0 204,140" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="182.9" y="188.3" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text><text x="210" y="100" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">90°</text><text x="102" y="100" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">120°</text></svg>',
      alternativas: ['Octógono regular', 'Decágono regular', 'Pentágono regular', 'Dodecágono regular'],
      correta: 3,
      resolucao: [
        'Em volta do vértice, os ângulos somam 360°. O quadrado ocupa 90° e o hexágono, 120°.',
        'Sobra 360° − 90° − 120° = 150° para o terceiro polígono.',
        'Externo de cada canto: 180° − 150° = 30°. Número de lados: 360° ÷ 30° = 12. É o dodecágono regular.',
        'Confira: (12 − 2) · 180° ÷ 12 = 1.800° ÷ 12 = 150°.',
        '<span class="ok">Resposta: D) Dodecágono regular</span>'
      ],
      erros: {
        0: 'Quem marcou A pensou no ângulo de 135°, do octógono; ele deixaria um buraco de 15°.',
        1: 'Quem marcou B usou 144°, do decágono; também sobraria espaço.',
        2: 'Quem marcou C usou 108°, do pentágono; o espaço é bem maior.'
      }
    },
    {
      id: 'd-9g6-23',
      descritor: '9G6',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Num polígono regular, cada ângulo interno mede 4 vezes o ângulo externo.</p><p>Quantas diagonais tem esse polígono?</p>',
      alternativas: ['10', '35', '45', '70'],
      correta: 1,
      resolucao: [
        'Interno + externo = 180°. Se o interno é 4 vezes o externo: 4<i>e</i> + <i>e</i> = 180°, logo <i>e</i> = 36° (e o interno, 144°).',
        'Número de lados: 360° ÷ 36° = 10.',
        'Diagonais: <span class="frac"><span>10 · (10 − 3)</span><span>2</span></span> = <span class="frac"><span>70</span><span>2</span></span> = 35.',
        '<span class="ok">Resposta: B) 35</span>'
      ],
      erros: {
        0: 'Quem marcou A achou o número de lados e parou aí.',
        2: 'Quem marcou C contou todos os pares de vértices, incluindo os lados (10 · 9 ÷ 2).',
        3: 'Quem marcou D esqueceu de dividir por 2: cada diagonal foi contada duas vezes.'
      }
    },
    {
      id: 'd-9g6-24',
      descritor: '9G6',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>De cada vértice de um polígono convexo saem 6 diagonais.</p><p>Qual é a soma dos ângulos internos desse polígono?</p>',
      alternativas: ['1.260°', '1.080°', '1.440°', '1.620°'],
      correta: 0,
      resolucao: [
        'De um vértice saem <i>n</i> − 3 diagonais (não contam ele mesmo e os 2 vizinhos). Então <i>n</i> − 3 = 6 e <i>n</i> = 9 lados.',
        'Soma dos ângulos internos: (9 − 2) · 180° = 7 · 180° = 1.260°.',
        '<span class="ok">Resposta: A) 1.260°</span>'
      ],
      erros: {
        1: 'Quem marcou B somou 2 às diagonais (8 lados); o certo é somar 3.',
        2: 'Quem marcou C usou 10 lados, somando 4 às diagonais.',
        3: 'Quem marcou D esqueceu de subtrair 2: fez 9 · 180°.'
      }
    },
    {
      id: 'd-9g6-25',
      descritor: '9G6',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>No hexágono regular ABCDEF, foi traçada a diagonal AC.</p><p>Quanto mede o ângulo BAC, marcado com "?"?</p><svg class="fig" viewBox="0 0 300 240" role="img"><polygon points="55,120 102.5,37.7 197.5,37.7 245,120 197.5,202.3 102.5,202.3" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="55" y1="120" x2="197.5" y2="37.7" stroke="currentColor" stroke-width="2.5"/><polygon points="55,120 102.5,37.7 197.5,37.7" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M 72,90.6 A 34 34 0 0 1 84.4,103" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="88.9" y="86.1" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text><text x="39" y="120" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="94.5" y="23.9" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="205.5" y="23.9" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="261" y="120" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">D</text><text x="205.5" y="216.1" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">E</text><text x="94.5" y="216.1" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">F</text></svg>',
      alternativas: ['60°', '90°', '30°', '120°'],
      correta: 2,
      resolucao: [
        'O triângulo ABC tem AB = BC (lados do hexágono regular): ele é isósceles, com ângulos iguais em A e em C.',
        'O ângulo em B é um ângulo interno do hexágono regular: 720° ÷ 6 = 120°.',
        'Ângulos iguais em A e C: (180° − 120°) ÷ 2 = 60° ÷ 2 = 30°.',
        '<span class="ok">Resposta: C) 30°</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que o triângulo ABC é equilátero; ele tem um ângulo de 120°.',
        1: 'Quem marcou B mediu o ângulo entre AC e AF (120° − 30° = 90°), e não entre AB e AC.',
        3: 'Quem marcou D deu o ângulo interno do hexágono, em B.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9g7',
  titulo: 'Semelhança: triângulos, sombras, Tales e escalas',
  anos: [9],
  eixo: 'Geometria',
  descritores: ['9G7'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Semelhança' },
  objetivo: 'Resolver problemas usando semelhança de figuras planas: triângulos semelhantes (ângulos iguais e lados proporcionais), sombras, Teorema de Tales e escalas de mapas e plantas.',
  questoes: [
    {
      id: 'd-9g7-01',
      descritor: '9G7',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>No mapa do município, feito na escala 1 : 20.000, a distância em linha reta entre a escola e o açude é de 6 cm.</p><p>Qual é a distância real?</p><svg class="fig" viewBox="0 0 290 205" role="img"><rect x="10" y="10" width="270" height="185" class="f4" stroke="currentColor" stroke-width="2"/><circle cx="55" cy="150" r="7" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="235" cy="150" r="7" class="f1" stroke="currentColor" stroke-width="1.5"/><line x1="55" y1="150" x2="235" y2="150" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><text x="55" y="128" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">escola</text><text x="235" y="128" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">açude</text><text x="145" y="168" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">6 cm</text><text x="145" y="40" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Escala 1 : 20.000</text></svg>',
      alternativas: ['120.000 m', '1,2 km', '12 km', '120 m'],
      correta: 1,
      resolucao: [
        'A escala 1 : 20.000 quer dizer que <b>1 cm no mapa</b> corresponde a <b>20.000 cm na realidade</b>. O mapa é uma figura semelhante à região, reduzida.',
        'Distância real: 6 × 20.000 = 120.000 cm.',
        'Convertendo: 120.000 cm ÷ 100 = 1.200 m, e 1.200 m ÷ 1.000 = 1,2 km.',
        'Confira o tamanho: 1,2 km é uma caminhada de uns 15 minutos, razoável para a distância entre a escola e o açude.',
        '<span class="ok">Resposta: B) 1,2 km</span>'
      ],
      erros: {
        0: 'Quem marcou A achou 120.000 e esqueceu que o resultado está em centímetros.',
        2: 'Quem marcou C dividiu 120.000 por 10.000 para passar de cm para km; o certo é dividir por 100.000.',
        3: 'Quem marcou D dividiu 120.000 cm por 1.000; para passar de cm para m divide-se por 100.'
      }
    },
    {
      id: 'd-9g7-02',
      descritor: '9G7',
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
      id: 'd-9g7-03',
      descritor: '9G7',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>As retas <i>r</i>, <i>s</i> e <i>t</i> são paralelas e cortam duas retas transversais.</p><p>Com as medidas da figura, quanto vale <i>x</i>?</p><svg class="fig" viewBox="0 0 372 168" role="img"><line x1="40" y1="30" x2="341.9" y2="30" stroke="currentColor" stroke-width="2"/><line x1="40" y1="73" x2="341.9" y2="73" stroke="currentColor" stroke-width="2"/><line x1="40" y1="137.6" x2="341.9" y2="137.6" stroke="currentColor" stroke-width="2"/><line x1="65.4" y1="8.5" x2="97.4" y2="159.1" stroke="currentColor" stroke-width="2.5"/><line x1="100.8" y1="19.2" x2="331.1" y2="148.4" stroke="currentColor" stroke-width="2.5"/><circle cx="70" cy="30" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="79.1" cy="73" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="92.9" cy="137.6" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="120" cy="30" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="196.8" cy="73" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="311.9" cy="137.6" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="64.8" y="53.6" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">2 cm</text><text x="76.2" y="107.4" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">3 cm</text><text x="163.3" y="42.8" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">4 cm</text><text x="259.2" y="96.6" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="349.9" y="30" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">r</tspan></text><text x="349.9" y="73" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">s</tspan></text><text x="349.9" y="137.6" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">t</tspan></text></svg>',
      alternativas: ['5 cm', '1,5 cm', '12 cm', '6 cm'],
      correta: 3,
      resolucao: [
        '<b>Teorema de Tales</b>: retas paralelas cortam as transversais em segmentos <b>proporcionais</b>.',
        'Então <span class="frac"><span>2</span><span>3</span></span> = <span class="frac"><span>4</span><span><i>x</i></span></span>: a razão entre os pedaços é a mesma nas duas transversais.',
        'Multiplicando em cruz: 2 · <i>x</i> = 3 · 4 = 12, logo <i>x</i> = 12 ÷ 2 = 6 cm.',
        'Outro jeito: na transversal da direita, o primeiro pedaço (4 cm) é o dobro do da esquerda (2 cm). O segundo também é o dobro: 2 × 3 = 6 cm.',
        '<span class="ok">Resposta: D) 6 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A viu que o segundo pedaço tem 1 cm a mais que o primeiro e somou 1 a 4 cm; a proporção é de multiplicação.',
        1: 'Quem marcou B montou a proporção invertida (2 · 3 ÷ 4).',
        2: 'Quem marcou C multiplicou 3 · 4 e esqueceu de dividir por 2.'
      }
    },
    {
      id: 'd-9g7-04',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um triângulo tem lados de 3 cm, 4 cm e 5 cm.</p><p>Qual destes triângulos é semelhante a ele?</p><svg class="fig" viewBox="0 0 230 165" role="img"><polygon points="60,140 180,140 60,50" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="71,140 71,129 60,129" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="120" y="156" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">4 cm</text><text x="52" y="95" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">3 cm</text><text x="125" y="88.3" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">5 cm</text></svg>',
      alternativas: [
        'Lados de 4 cm, 5 cm e 6 cm',
        'Lados de 6 cm, 8 cm e 10 cm',
        'Lados de 3 cm, 4 cm e 6 cm',
        'Lados de 6 cm, 8 cm e 12 cm'
      ],
      correta: 1,
      resolucao: [
        'Triângulos semelhantes têm os lados correspondentes proporcionais: todos multiplicados pelo mesmo número.',
        'Em B: 6 ÷ 3 = 2, 8 ÷ 4 = 2 e 10 ÷ 5 = 2. Todos os lados dobraram.',
        'Em A, cada lado ganhou 1 cm (somar não mantém a forma). Em C, só um lado mudou. Em D, 12 ÷ 5 não é 2.',
        '<span class="ok">Resposta: B) Lados de 6 cm, 8 cm e 10 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A somou 1 cm a cada lado; somar não mantém a proporção.',
        2: 'Quem marcou C mudou só um lado.',
        3: 'Quem marcou D dobrou dois lados, mas o terceiro (12 cm) não é o dobro de 5 cm.'
      }
    },
    {
      id: 'd-9g7-05',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>No mapa do bairro, a escala gráfica mostra que 2 cm do mapa correspondem a 100 m. A distância da casa de Rita ao posto de saúde, no mapa, é de 7 cm.</p><p>Qual é a distância real?</p><svg class="fig" viewBox="0 0 270 165" role="img"><circle cx="30" cy="60" r="7" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="226" cy="60" r="7" class="f3" stroke="currentColor" stroke-width="1.5"/><line x1="30" y1="60" x2="226" y2="60" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><text x="30" y="38" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">casa</text><text x="226" y="38" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">posto</text><text x="128" y="78" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">7 cm</text><line x1="60" y1="130" x2="116" y2="130" stroke="currentColor" stroke-width="4"/><line x1="60" y1="124" x2="60" y2="136" stroke="currentColor" stroke-width="2"/><line x1="116" y1="124" x2="116" y2="136" stroke="currentColor" stroke-width="2"/><text x="60" y="150" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">0</text><text x="116" y="150" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">100 m</text><text x="160" y="130" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">(2 cm)</text></svg>',
      alternativas: ['350 m', '700 m', '14 m', '107 m'],
      correta: 0,
      resolucao: [
        'Se 2 cm valem 100 m, então 1 cm vale 100 ÷ 2 = 50 m.',
        '7 cm valem 7 × 50 = 350 m.',
        '<span class="ok">Resposta: A) 350 m</span>'
      ],
      erros: {
        1: 'Quem marcou B achou que cada centímetro vale 100 m; mas são 2 cm para 100 m.',
        2: 'Quem marcou C multiplicou 7 por 2.',
        3: 'Quem marcou D somou 100 + 7.'
      }
    },
    {
      id: 'd-9g7-06',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Um campo de futebol de 100 m de comprimento será desenhado no caderno na escala 1 : 2.000.</p><p>Que comprimento terá o desenho do campo?</p>',
      alternativas: ['5 cm', '50 cm', '20 cm', '0,5 cm'],
      correta: 0,
      resolucao: [
        'Na escala 1 : 2.000, cada medida real é dividida por 2.000 no desenho (nas mesmas unidades).',
        '100 m = 10.000 cm. No desenho: 10.000 ÷ 2.000 = 5 cm.',
        '<span class="ok">Resposta: A) 5 cm</span>'
      ],
      erros: {
        1: 'Quem marcou B converteu 100 m em 100.000 cm; o certo é 10.000 cm.',
        2: 'Quem marcou C dividiu 2.000 por 100.',
        3: 'Quem marcou D converteu 100 m em 1.000 cm.'
      }
    },
    {
      id: 'd-9g7-07',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>No fim da tarde, Ana, que mede 1,5 m, faz uma sombra de 2 m. No mesmo instante, a sombra de uma árvore mede 8 m.</p><p>Qual é a altura da árvore?</p><svg class="fig" viewBox="0 0 320 200" role="img"><line x1="10" y1="175" x2="300" y2="175" stroke="currentColor" stroke-width="2"/><line x1="60" y1="175" x2="60" y2="148" stroke="currentColor" stroke-width="5"/><line x1="60" y1="148" x2="96" y2="175" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="60" y1="175" x2="96" y2="175" stroke="currentColor" stroke-width="6" stroke-opacity="0.5"/><polyline points="60,165 70,165 70,175" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="54" y="161.5" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">1,5 m</text><text x="78" y="191" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">2 m</text><text x="62" y="136" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">Ana</text><line x1="150" y1="175" x2="150" y2="67" stroke="currentColor" stroke-width="5"/><line x1="150" y1="67" x2="294" y2="175" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="150" y1="175" x2="294" y2="175" stroke="currentColor" stroke-width="6" stroke-opacity="0.5"/><polyline points="150,165 160,165 160,175" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="144" y="121" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">?</text><text x="222" y="191" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">8 m</text><text x="152" y="55" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">árvore</text></svg>',
      alternativas: ['7,5 m', '12 m', '6 m', '4 m'],
      correta: 2,
      resolucao: [
        'No mesmo instante, os raios de sol são paralelos: os triângulos formados por objeto, sombra e raio são semelhantes.',
        'A sombra da árvore é 8 ÷ 2 = 4 vezes a sombra de Ana. A altura também é 4 vezes maior.',
        'Altura da árvore: 1,5 × 4 = 6 m. Em proporção: <span class="frac"><span>altura</span><span>8</span></span> = <span class="frac"><span>1,5</span><span>2</span></span>.',
        '<span class="ok">Resposta: C) 6 m</span>'
      ],
      erros: {
        0: 'Quem marcou A pensou "a altura é 0,5 m menor que a sombra" e subtraiu; a relação é de proporção.',
        1: 'Quem marcou B multiplicou 8 × 1,5 sem dividir pela sombra de Ana.',
        3: 'Quem marcou D dividiu 8 por 2 e parou aí.'
      }
    },
    {
      id: 'd-9g7-08',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Os dois triângulos retângulos são semelhantes. O menor tem catetos de 3 cm e 4 cm. No maior, o cateto correspondente ao de 3 cm mede 9 cm.</p><p>Quanto mede o outro cateto do maior?</p><svg class="fig" viewBox="0 0 300 175" role="img"><polygon points="30,150 78,150 30,114" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="110,150 254,150 110,42" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="38,150 38,142 30,142" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="122,150 122,138 110,138" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="54" y="163" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">4</text><text x="22" y="132" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">3</text><text x="102" y="96" font-size="16" text-anchor="end" dy=".35em" fill="currentColor">9</text><text x="182" y="165" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">?</text><text x="290" y="30" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['10 cm', '15 cm', '36 cm', '12 cm'],
      correta: 3,
      resolucao: [
        'Razão de semelhança: 9 ÷ 3 = 3. Todos os lados do maior são 3 vezes os do menor.',
        'Outro cateto: 4 × 3 = 12 cm.',
        '<span class="ok">Resposta: D) 12 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A viu que o cateto cresceu 6 cm (de 3 para 9) e somou 6 a 4 cm.',
        1: 'Quem marcou B calculou a hipotenusa do maior (5 × 3), não o cateto.',
        2: 'Quem marcou C multiplicou 4 × 9.'
      }
    },
    {
      id: 'd-9g7-09',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Três ruas paralelas cortam duas avenidas. Na Avenida 1, os quarteirões entre as ruas medem 30 m e 40 m. Na Avenida 2, o primeiro quarteirão mede 45 m.</p><p>Quanto mede o segundo quarteirão da Avenida 2?</p><svg class="fig" viewBox="0 0 350 219" role="img"><line x1="45" y1="30" x2="337.2" y2="30" stroke="currentColor" stroke-width="2"/><line x1="45" y1="98" x2="337.2" y2="98" stroke="currentColor" stroke-width="2"/><line x1="45" y1="188.6" x2="337.2" y2="188.6" stroke="currentColor" stroke-width="2"/><line x1="71.2" y1="8.3" x2="106.8" y2="210.2" stroke="currentColor" stroke-width="2.5"/><line x1="108.4" y1="15.6" x2="323.8" y2="203" stroke="currentColor" stroke-width="2.5"/><circle cx="75" cy="30" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="87" cy="98" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="103" cy="188.6" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="125" cy="30" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="203.1" cy="98" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="307.2" cy="188.6" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="71.1" y="65.7" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">30 m</text><text x="85.1" y="145" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">40 m</text><text x="170.6" y="56.4" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">45 m</text><text x="261.7" y="135.7" font-size="18" text-anchor="start" dy=".35em" fill="currentColor">?</text><text x="71" y="14" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Av. 1</text><text x="129" y="14" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">Av. 2</text></svg>',
      alternativas: ['55 m', '33,75 m', '80 m', '60 m'],
      correta: 3,
      resolucao: [
        'Pelo Teorema de Tales, os quarteirões são proporcionais: <span class="frac"><span>30</span><span>40</span></span> = <span class="frac"><span>45</span><span><i>x</i></span></span>.',
        '30 · <i>x</i> = 40 · 45 = 1.800, logo <i>x</i> = 1.800 ÷ 30 = 60 m.',
        'Confira: 45 ÷ 30 = 1,5 e 40 × 1,5 = 60.',
        '<span class="ok">Resposta: D) 60 m</span>'
      ],
      erros: {
        0: 'Quem marcou A somou 10 m, a diferença entre 30 m e 40 m; a proporção é de multiplicação.',
        1: 'Quem marcou B montou a proporção invertida (45 · 30 ÷ 40).',
        2: 'Quem marcou C dobrou o quarteirão de 40 m sem calcular a razão.'
      }
    },
    {
      id: 'd-9g7-10',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Os triângulos ABC e DEF são semelhantes: A corresponde a D, B a E e C a F. O ângulo A mede 50° e o ângulo B mede 60°.</p><p>Quanto mede o ângulo F?</p><svg class="fig" viewBox="0 0 320 180" role="img"><polygon points="20,140 120,140 79.2,69.4" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="290,160 150,160 207.1,61.2" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M 42,140 A 22 22 0 0 0 34.1,123.1" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="54.4" y="123.9" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">50°</text><path d="M 110,122.7 A 20 20 0 0 0 100,140" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="88.8" y="122" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">60°</text><path d="M 221.2,78 A 22 22 0 0 1 196.1,80.2" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="210.2" y="97" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">?</text><text x="7.2" y="145.7" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="132.5" y="146.3" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="81.1" y="55.5" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="302.8" y="165.7" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">D</text><text x="137.5" y="166.3" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">E</text><text x="205.2" y="47.3" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">F</text></svg>',
      alternativas: ['50°', '60°', '70°', '110°'],
      correta: 2,
      resolucao: [
        'Em triângulos semelhantes, os ângulos correspondentes são iguais. O ângulo F é igual ao ângulo C.',
        'No triângulo ABC: C = 180° − 50° − 60° = 70°. Então F = 70°.',
        '<span class="ok">Resposta: C) 70°</span>'
      ],
      erros: {
        0: 'Quem marcou A copiou o ângulo A, que corresponde a D, não a F.',
        1: 'Quem marcou B copiou o ângulo B, que corresponde a E.',
        3: 'Quem marcou D somou 50° + 60° e esqueceu de subtrair de 180°.'
      }
    },
    {
      id: 'd-9g7-11',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Duas figuras são semelhantes quando uma é ampliação ou redução da outra.</p><p>Qual destes pares de figuras <b>nem sempre</b> é formado por figuras semelhantes?</p>',
      alternativas: ['Dois quadrados', 'Dois triângulos equiláteros', 'Dois retângulos', 'Dois círculos'],
      correta: 2,
      resolucao: [
        'Dois quadrados quaisquer são semelhantes: basta multiplicar o lado de um para obter o outro. O mesmo vale para triângulos equiláteros e para círculos.',
        'Já os retângulos podem ter formas diferentes: um de 2 cm por 1 cm é "comprido", um de 2 cm por 2 cm é um quadrado. Os lados não são proporcionais (2 ÷ 2 = 1, mas 2 ÷ 1 = 2).',
        '<span class="ok">Resposta: C) Dois retângulos</span>'
      ],
      erros: {
        0: 'Quem marcou A esqueceu que todo quadrado tem 4 lados iguais e 4 ângulos retos: um é sempre ampliação do outro.',
        1: 'Quem marcou B esqueceu que todo triângulo equilátero tem ângulos de 60°.',
        3: 'Quem marcou D esqueceu que um círculo maior é só um círculo menor ampliado.'
      }
    },
    {
      id: 'd-9g7-12',
      descritor: '9G7',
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
      id: 'd-9g7-13',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um triângulo tem dois ângulos de 40° e 75°.</p><p>Qual destes triângulos é <b>semelhante</b> a ele?</p><svg class="fig" viewBox="0 0 260 190" role="img"><polygon points="30,170 230,170 193.3,33" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M 64,170 A 34 34 0 0 0 56,148.1" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="78.9" y="152.2" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">40°</text><path d="M 222.8,143 A 28 28 0 0 0 202,170" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="193.5" y="142" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">75°</text></svg>',
      alternativas: [
        'Um com ângulos de 40° e 65°',
        'Um com ângulos de 80° e 150°',
        'Um com ângulos de 40° e 70°',
        'Um com ângulos de 75° e 70°'
      ],
      correta: 0,
      resolucao: [
        'Dois triângulos são semelhantes quando têm os <b>três ângulos iguais</b>. Primeiro, o terceiro ângulo do triângulo dado: 180° − 40° − 75° = 65°.',
        'Seus ângulos são 40°, 75° e 65°. A opção A tem 40° e 65°, então o terceiro é 180° − 40° − 65° = 75°: os mesmos três ângulos.',
        'B é impossível (80° + 150° passa de 180°). C tem 40°, 70° e 70°. D tem 75°, 70° e 35°. Nenhum desses tem os mesmos ângulos.',
        '<span class="ok">Resposta: A) Um com ângulos de 40° e 65°</span>'
      ],
      erros: {
        1: 'Quem marcou B dobrou os ângulos, pensando numa ampliação; mas ampliar não muda os ângulos.',
        2: 'Quem marcou C conferiu só um ângulo (40°).',
        3: 'Quem marcou D conferiu só um ângulo (75°).'
      }
    },
    {
      id: 'd-9g7-14',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Uma estrada de 3 km aparece com 6 cm num mapa.</p><p>Qual é a escala desse mapa?</p>',
      alternativas: ['1 : 500', '1 : 50.000', '1 : 5.000', '1 : 2'],
      correta: 1,
      resolucao: [
        'Escala = medida no mapa : medida real, nas <b>mesmas unidades</b>.',
        '3 km = 3.000 m = 300.000 cm.',
        '6 cm : 300.000 cm. Dividindo os dois por 6: 1 : 50.000.',
        '<span class="ok">Resposta: B) 1 : 50.000</span>'
      ],
      erros: {
        0: 'Quem marcou A passou 3 km para 3.000 m e não converteu para centímetros.',
        2: 'Quem marcou C converteu 3 km em 30.000 cm; o certo é 300.000 cm.',
        3: 'Quem marcou D dividiu 6 por 3 sem converter as unidades.'
      }
    },
    {
      id: 'd-9g7-15',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A rampa de acesso da escola é reta. A 3 m do início, medidos no chão, ela tem 0,4 m de altura. No chão, a rampa ocupa 9 m.</p><p>Qual é a altura da rampa no fim?</p><svg class="fig" viewBox="0 0 310 170" role="img"><polygon points="20,110 290,110 290,74" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="110" y1="110" x2="110" y2="98" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="290,101 281,101 281,110" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="110,103 103,103 103,110" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="65" y="126" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">3 m</text><line x1="110" y1="98" x2="136" y2="68" stroke="currentColor" stroke-width="1.2"/><text x="139" y="62" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">0,4 m</text><text x="298" y="92" font-size="18" text-anchor="start" dy=".35em" fill="currentColor">?</text><line x1="20" y1="142" x2="290" y2="142" stroke="currentColor" stroke-width="1.5"/><line x1="20" y1="136" x2="20" y2="148" stroke="currentColor" stroke-width="1.5"/><line x1="290" y1="136" x2="290" y2="148" stroke="currentColor" stroke-width="1.5"/><text x="155" y="158" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">9 m</text></svg>',
      alternativas: ['3,6 m', '1,2 m', '6,4 m', '0,8 m'],
      correta: 1,
      resolucao: [
        'O triângulo pequeno (até 3 m) e o triângulo inteiro (até 9 m) têm o mesmo ângulo no início e um ângulo reto: são semelhantes.',
        'Razão: 9 ÷ 3 = 3. A altura no fim é 3 vezes a altura a 3 m.',
        'Altura no fim: 0,4 × 3 = 1,2 m.',
        '<span class="ok">Resposta: B) 1,2 m</span>'
      ],
      erros: {
        0: 'Quem marcou A multiplicou 0,4 por 9; a razão entre os triângulos é 9 ÷ 3 = 3.',
        2: 'Quem marcou C somou os 6 m que faltam à altura.',
        3: 'Quem marcou D calculou só quanto a rampa sobe nos 6 m finais (0,8 m) e esqueceu os 0,4 m do começo.'
      }
    },
    {
      id: 'd-9g7-16',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um triângulo tem lados de 4 cm, 5 cm e 6 cm. Outro triângulo, semelhante a ele, tem o maior lado medindo 18 cm.</p><p>Qual é o perímetro do triângulo maior?</p><svg class="fig" viewBox="0 0 300 175" role="img"><polygon points="20,150 74,150 53.8,120.2" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="110,150 272,150 211.3,60.7" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><text x="47" y="163" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">6</text><text x="31.6" y="129.1" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">5</text><text x="70.5" y="130.6" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">4</text><text x="191" y="165" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">18</text><text x="80" y="22" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['27 cm', '51 cm', '15 cm', '45 cm'],
      correta: 3,
      resolucao: [
        'O maior lado (6 cm) corresponde ao maior lado (18 cm): razão 18 ÷ 6 = 3.',
        'Lados do maior: 4 × 3 = 12 cm, 5 × 3 = 15 cm e 18 cm.',
        'Perímetro: 12 + 15 + 18 = 45 cm. (Ou: perímetro do menor, 15 cm, × 3.)',
        '<span class="ok">Resposta: D) 45 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A trocou só o maior lado: 4 + 5 + 18.',
        1: 'Quem marcou B somou 12 cm a cada lado (16 + 17 + 18); semelhança multiplica.',
        2: 'Quem marcou C calculou o perímetro do triângulo menor.'
      }
    },
    {
      id: 'd-9g7-17',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Na planta de uma casa, feita na escala 1 : 100, a sala é um retângulo de 5 cm por 4 cm.</p><p>Qual é a área real da sala?</p><svg class="fig" viewBox="0 0 240 170" role="img"><rect x="30" y="20" width="150" height="120" class="f3" stroke="currentColor" stroke-width="2.5"/><text x="105" y="156" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">5 cm</text><text x="186" y="80" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">4 cm</text><text x="105" y="80" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor">sala</text></svg>',
      alternativas: ['20 m²', '18 m²', '0,2 m²', '2.000 m²'],
      correta: 0,
      resolucao: [
        'Na escala 1 : 100, cada 1 cm da planta vale 100 cm = 1 m na realidade.',
        'Medidas reais: 5 m por 4 m.',
        'Área real: 5 × 4 = 20 m². (A área da planta, 20 cm², fica multiplicada por 100 × 100 = 10.000: 200.000 cm² = 20 m².)',
        '<span class="ok">Resposta: A) 20 m²</span>'
      ],
      erros: {
        1: 'Quem marcou B calculou o perímetro da sala (18 m), não a área.',
        2: 'Quem marcou C multiplicou a área da planta só por 100; a área cresce 100 × 100 vezes.',
        3: 'Quem marcou D multiplicou 20 por 100 e trocou cm² por m².'
      }
    },
    {
      id: 'd-9g7-18',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Lucas, de 1,8 m de altura, está a 3 m de uma câmara escura. A luz passa por um furinho e forma no fundo da caixa, a 15 cm do furo, uma imagem invertida de Lucas.</p><p>Qual é a altura da imagem?</p><svg class="fig" viewBox="0 0 280 185" role="img"><line x1="60" y1="35" x2="60" y2="155" stroke="currentColor" stroke-width="5"/><circle cx="60" cy="35" r="6" class="f2" stroke="currentColor" stroke-width="1.5"/><rect x="170" y="50" width="80" height="90" fill="none" stroke="currentColor" stroke-width="2"/><line x1="230" y1="127.7" x2="230" y2="62.3" stroke="currentColor" stroke-width="4"/><line x1="60" y1="35" x2="230" y2="127.7" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 5"/><line x1="60" y1="155" x2="230" y2="62.3" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 5"/><circle cx="170" cy="95" r="3" class="f4" stroke="currentColor" stroke-width="1.5"/><text x="52" y="95" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">1,8 m</text><text x="115" y="172" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">3 m</text><text x="200" y="152" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">15 cm</text><text x="238" y="95" font-size="18" text-anchor="start" dy=".35em" fill="currentColor">?</text><text x="150" y="16" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">(figura fora de escala)</text></svg>',
      alternativas: ['36 cm', '0,9 cm', '900 cm', '9 cm'],
      correta: 3,
      resolucao: [
        'Os raios que passam pelo furo formam dois triângulos opostos pelo vértice, com lados paralelos: são semelhantes.',
        'Use as mesmas unidades: 3 m = 300 cm e 1,8 m = 180 cm.',
        '<span class="frac"><span>imagem</span><span>180</span></span> = <span class="frac"><span>15</span><span>300</span></span>, logo imagem = 180 × 15 ÷ 300 = 2.700 ÷ 300 = 9 cm.',
        '<span class="ok">Resposta: D) 9 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A inverteu a razão (180 ÷ 15 × 3).',
        1: 'Quem marcou B errou a vírgula na conta.',
        2: 'Quem marcou C não converteu 3 m para centímetros (180 × 15 ÷ 3).'
      }
    },
    {
      id: 'd-9g7-19',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>No triângulo ABC, o segmento DE é paralelo ao lado BC. As medidas são AD = 4 cm, DB = 6 cm e AE = 6 cm.</p><p>Quanto mede EC?</p><svg class="fig" viewBox="0 0 246 242" role="img"><polygon points="110,24 40,145.2 215,205.9" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="82" y1="72.5" x2="152" y2="96.7" stroke="currentColor" stroke-width="3"/><text x="110" y="10" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="28" y="151.2" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="227" y="211.9" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="68" y="72.5" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">D</text><text x="166" y="92.7" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">E</text><text x="88.7" y="44" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">4</text><text x="53.7" y="104.7" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">6</text><text x="138.3" y="56.2" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">6</text><text x="190.8" y="147.1" font-size="18" text-anchor="start" dy=".35em" fill="currentColor">?</text><text x="10" y="227.9" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['15 cm', '4 cm', '9 cm', '2,4 cm'],
      correta: 2,
      resolucao: [
        'Uma reta paralela a um lado do triângulo divide os outros dois lados em partes proporcionais (Teorema de Tales no triângulo).',
        '<span class="frac"><span>AD</span><span>DB</span></span> = <span class="frac"><span>AE</span><span>EC</span></span>, ou seja, <span class="frac"><span>4</span><span>6</span></span> = <span class="frac"><span>6</span><span>EC</span></span>.',
        '4 · EC = 6 · 6 = 36, logo EC = 36 ÷ 4 = 9 cm.',
        '<span class="ok">Resposta: C) 9 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou o lado AC inteiro (6 + 9).',
        1: 'Quem marcou B achou que EC é igual a AD.',
        3: 'Quem marcou D montou a proporção invertida (4 · 6 ÷ 10).'
      }
    },
    {
      id: 'd-9g7-20',
      descritor: '9G7',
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
      id: 'd-9g7-21',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Para medir a largura AB do açude, Davi andou 20 m pela margem, de B até C, e mais 4 m, até D. De D, andou 3 m perpendicularmente à margem, até o ponto E, alinhado com C e com a árvore A.</p><p>Qual é a largura do açude?</p><svg class="fig" viewBox="0 0 300 200" role="img"><rect x="15" y="18" width="135" height="132" class="f1" stroke="currentColor" stroke-width="0.01"/><line x1="10" y1="150" x2="290" y2="150" stroke="currentColor" stroke-width="2"/><line x1="40" y1="30" x2="40" y2="150" stroke="currentColor" stroke-width="2.5"/><line x1="232" y1="150" x2="232" y2="174" stroke="currentColor" stroke-width="2.5"/><line x1="40" y1="30" x2="232" y2="174" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="40,141 49,141 49,150" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="232,158 224,158 224,150" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="40" cy="30" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="40" cy="150" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="200" cy="150" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="232" cy="150" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="232" cy="174" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="52" y="26" font-size="17" text-anchor="start" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="34" y="164" font-size="17" text-anchor="end" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="200" y="166" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="238" y="138" font-size="17" text-anchor="start" dy=".35em" fill="currentColor" font-weight="bold">D</text><text x="232" y="189" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">E</text><text x="120" y="166" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">20 m</text><text x="216" y="138" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">4 m</text><text x="242" y="164" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">3 m</text><text x="32" y="90" font-size="18" text-anchor="end" dy=".35em" fill="currentColor">?</text><text x="105" y="46" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">açude</text></svg>',
      alternativas: ['15 m', '60 m', '23 m', '0,6 m'],
      correta: 0,
      resolucao: [
        'Os triângulos ABC e EDC têm um ângulo reto (em B e em D) e ângulos iguais em C (opostos pelo vértice): são semelhantes.',
        'Lados correspondentes: CB (20 m) com CD (4 m), e AB com DE (3 m). Razão: 20 ÷ 4 = 5.',
        'Largura: AB = 3 × 5 = 15 m.',
        '<span class="ok">Resposta: A) 15 m</span>'
      ],
      erros: {
        1: 'Quem marcou B multiplicou 20 × 3 sem dividir por 4.',
        2: 'Quem marcou C somou 20 + 3.',
        3: 'Quem marcou D montou a proporção invertida (3 × 4 ÷ 20).'
      }
    },
    {
      id: 'd-9g7-22',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Na figura, as três retas horizontais são paralelas. As medidas estão em centímetros.</p><p>Qual é o valor de <i>x</i>?</p><svg class="fig" viewBox="0 0 330 184" role="img"><line x1="10" y1="30" x2="320" y2="30" stroke="currentColor" stroke-width="2"/><line x1="10" y1="81.7" x2="320" y2="81.7" stroke="currentColor" stroke-width="2"/><line x1="10" y1="159.3" x2="320" y2="159.3" stroke="currentColor" stroke-width="2"/><line x1="22.7" y1="16.5" x2="222.8" y2="172.8" stroke="currentColor" stroke-width="2.5"/><line x1="298.4" y1="9.7" x2="227.9" y2="179.6" stroke="currentColor" stroke-width="2.5"/><circle cx="40" cy="30" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="106.2" cy="81.7" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="205.5" cy="159.3" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="290" cy="30" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="268.5" cy="81.7" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="236.3" cy="159.3" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="66.9" y="63.7" font-size="18" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="149.7" y="128.4" font-size="16" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan> + 3</text><text x="288.5" y="59.7" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">4</text><text x="261.6" y="124.3" font-size="16" text-anchor="start" dy=".35em" fill="currentColor">6</text></svg>',
      alternativas: ['6', '9', '12', '2'],
      correta: 0,
      resolucao: [
        'Pelo Teorema de Tales: <span class="frac"><span><i>x</i></span><span><i>x</i> + 3</span></span> = <span class="frac"><span>4</span><span>6</span></span>.',
        'Multiplicando em cruz: 6<i>x</i> = 4(<i>x</i> + 3) = 4<i>x</i> + 12.',
        '6<i>x</i> − 4<i>x</i> = 12, ou seja, 2<i>x</i> = 12 e <i>x</i> = 6.',
        'Confira: 6 e 9 estão na mesma razão que 4 e 6 (os dois pares na razão 2 para 3).',
        '<span class="ok">Resposta: A) 6</span>'
      ],
      erros: {
        1: 'Quem marcou B deu o valor de <i>x</i> + 3, não de <i>x</i>.',
        2: 'Quem marcou C chegou a 2<i>x</i> = 12 e esqueceu de dividir por 2.',
        3: 'Quem marcou D fez 6 − 4, sem montar a proporção.'
      }
    },
    {
      id: 'd-9g7-23',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Num mapa na escala 1 : 100.000, uma estrada mede 8 cm. Num outro mapa, na escala 1 : 250.000, essa mesma estrada vai aparecer.</p><p>Quanto ela vai medir no segundo mapa?</p>',
      alternativas: ['20 cm', '3,2 cm', '8 cm', '5,5 cm'],
      correta: 1,
      resolucao: [
        'Primeiro, a medida real: 8 × 100.000 = 800.000 cm (8 km).',
        'No segundo mapa: 800.000 ÷ 250.000 = 3,2 cm.',
        'Faz sentido: a escala 1 : 250.000 reduz mais (é 2,5 vezes "menor"), então a estrada aparece menor: 8 ÷ 2,5 = 3,2 cm.',
        '<span class="ok">Resposta: B) 3,2 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A multiplicou 8 por 2,5; mas o segundo mapa reduz mais, então a estrada fica menor.',
        2: 'Quem marcou C achou que a medida no mapa não muda.',
        3: 'Quem marcou D subtraiu 2,5 de 8.'
      }
    },
    {
      id: 'd-9g7-24',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Dois triângulos semelhantes têm perímetros de 20 cm e 50 cm. Um lado do triângulo menor mede 6 cm.</p><p>Quanto mede o lado correspondente no triângulo maior?</p>',
      alternativas: ['36 cm', '37,5 cm', '2,4 cm', '15 cm'],
      correta: 3,
      resolucao: [
        'Em figuras semelhantes, a razão entre os perímetros é igual à razão de semelhança: 50 ÷ 20 = 2,5.',
        'Lado correspondente: 6 × 2,5 = 15 cm.',
        '<span class="ok">Resposta: D) 15 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A somou ao lado a diferença dos perímetros (6 + 30).',
        1: 'Quem marcou B multiplicou por 2,5² = 6,25, como se fosse área.',
        2: 'Quem marcou C dividiu 6 por 2,5 em vez de multiplicar.'
      }
    },
    {
      id: 'd-9g7-25',
      descritor: '9G7',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Dois lotes vizinhos ficam entre a Rua A e a Rua B, e as divisas entre eles são paralelas. Na Rua A, as frentes medem 20 m e 30 m. Na Rua B, as duas frentes juntas medem 75 m.</p><p>Quanto mede, na Rua B, a frente do lote maior?</p><svg class="fig" viewBox="0 0 312 209" role="img"><line x1="40" y1="34" x2="301.4" y2="34" stroke="currentColor" stroke-width="2"/><line x1="40" y1="87.8" x2="301.4" y2="87.8" stroke="currentColor" stroke-width="2"/><line x1="40" y1="168.5" x2="301.4" y2="168.5" stroke="currentColor" stroke-width="2"/><line x1="68.1" y1="12.1" x2="83.7" y2="190.4" stroke="currentColor" stroke-width="2.5"/><line x1="103.6" y1="19.4" x2="287.8" y2="183.1" stroke="currentColor" stroke-width="2.5"/><circle cx="70" cy="34" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="74.7" cy="87.8" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="81.8" cy="168.5" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="120" cy="34" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="180.6" cy="87.8" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="271.4" cy="168.5" r="3.5" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="62.4" y="61.8" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">20 m</text><text x="68.3" y="129" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">30 m</text><text x="233.9" y="119.2" font-size="18" text-anchor="start" dy=".35em" fill="currentColor">?</text><line x1="143.9" y1="7.1" x2="295.3" y2="141.6" stroke="currentColor" stroke-width="1.5"/><line x1="139.9" y1="11.6" x2="147.9" y2="2.6" stroke="currentColor" stroke-width="1.5"/><line x1="291.3" y1="146.1" x2="299.3" y2="137.1" stroke="currentColor" stroke-width="1.5"/><text x="226.2" y="66.9" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">75 m</text><text x="73.8" y="186.5" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Rua A</text><text x="261.4" y="186.5" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">Rua B</text></svg>',
      alternativas: ['30 m', '37,5 m', '45 m', '55 m'],
      correta: 2,
      resolucao: [
        'Pelo Teorema de Tales, as frentes são proporcionais nas duas ruas.',
        'Na Rua A, o total é 20 + 30 = 50 m. Na Rua B, 75 m. Razão: 75 ÷ 50 = 1,5.',
        'Frente do lote maior na Rua B: 30 × 1,5 = 45 m. (E a do menor: 20 × 1,5 = 30 m; 30 + 45 = 75 m.)',
        '<span class="ok">Resposta: C) 45 m</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a frente do lote menor.',
        1: 'Quem marcou B dividiu 75 m ao meio, como se os lotes fossem iguais.',
        3: 'Quem marcou D subtraiu a frente de 20 m de 75 m.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9g8',
  titulo: 'Teorema de Pitágoras',
  anos: [9],
  eixo: 'Geometria',
  descritores: ['9G8'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Pitágoras' },
  objetivo: 'Resolver problemas usando o Teorema de Pitágoras (a² = b² + c², com a = hipotenusa e b, c = catetos): calcular lados, distâncias e diagonais e reconhecer triângulos retângulos.',
  questoes: [
    {
      id: 'd-9g8-01',
      descritor: '9G8',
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
      id: 'd-9g8-02',
      descritor: '9G8',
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
      id: 'd-9g8-03',
      descritor: '9G8',
      tipo: 'exemplo',
      nivel: 2,
      enunciado: '<p>No mapa quadriculado, o lado de cada quadradinho representa 50 m. A casa de Ana está em A e a escola, em B.</p><p>Qual é a distância em linha reta entre A e B?</p><svg class="fig" viewBox="0 0 260 212" role="img"><line x1="10" y1="10" x2="10" y2="202" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="10" x2="34" y2="202" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="58" y1="10" x2="58" y2="202" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="82" y1="10" x2="82" y2="202" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="106" y1="10" x2="106" y2="202" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="130" y1="10" x2="130" y2="202" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="154" y1="10" x2="154" y2="202" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="178" y1="10" x2="178" y2="202" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="202" y1="10" x2="202" y2="202" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="226" y1="10" x2="226" y2="202" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="250" y1="10" x2="250" y2="202" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="10" x2="250" y2="10" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="34" x2="250" y2="34" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="58" x2="250" y2="58" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="82" x2="250" y2="82" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="106" x2="250" y2="106" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="130" x2="250" y2="130" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="154" x2="250" y2="154" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="178" x2="250" y2="178" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="202" x2="250" y2="202" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="34" y1="178" x2="226" y2="178" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="226" y1="178" x2="226" y2="34" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="34" y1="178" x2="226" y2="34" stroke="currentColor" stroke-width="3"/><polyline points="216,178 216,168 226,168" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="34" cy="178" r="6" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="226" cy="34" r="6" class="f1" stroke="currentColor" stroke-width="1.5"/><text x="24" y="164" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="212" y="22" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text></svg>',
      alternativas: ['700 m', '500 m', '10 m', '100 m'],
      correta: 1,
      resolucao: [
        'O caminho pelas linhas da malha (tracejado) e o segmento AB formam um triângulo retângulo. AB é a <b>hipotenusa</b>.',
        'Catetos: 8 quadradinhos = 8 × 50 = 400 m e 6 quadradinhos = 6 × 50 = 300 m.',
        '<i>a</i>² = 400² + 300² = 160.000 + 90.000 = 250.000, logo <i>a</i> = <span class="raiz">250.000</span> = 500 m.',
        'Atalho: em quadradinhos, <i>a</i>² = 8² + 6² = 100 e <i>a</i> = 10 quadradinhos; 10 × 50 = 500 m.',
        '<span class="ok">Resposta: B) 500 m</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou o caminho pelas ruas (8 + 6 quadradinhos), não a linha reta.',
        2: 'Quem marcou C achou 10 quadradinhos e esqueceu de multiplicar por 50 m.',
        3: 'Quem marcou D subtraiu os catetos (8 − 6 = 2 quadradinhos).'
      }
    },
    {
      id: 'd-9g8-04',
      descritor: '9G8',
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
      id: 'd-9g8-05',
      descritor: '9G8',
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
      id: 'd-9g8-06',
      descritor: '9G8',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>No triângulo retângulo da figura, os lados medem <i>x</i>, <i>y</i> e <i>z</i>.</p><p>Qual igualdade é verdadeira?</p><svg class="fig" viewBox="0 0 260 175" role="img"><polygon points="70,50 224.1,121.8 23.5,149.7" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="80.9,55.1 75.8,65.9 64.9,60.9" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="152.1" y="75" font-size="19" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">y</tspan></text><text x="39.1" y="96.3" font-size="19" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">z</tspan></text><text x="125.7" y="149.6" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text></svg>',
      alternativas: [
        '<i>y</i>² = <i>x</i>² + <i>z</i>²',
        '<i>z</i>² = <i>x</i>² + <i>y</i>²',
        '<i>x</i>² = <i>y</i>² + <i>z</i>²',
        '<i>x</i> = <i>y</i> + <i>z</i>'
      ],
      correta: 2,
      resolucao: [
        'A hipotenusa é o lado <b>oposto ao ângulo reto</b>; na figura, é o lado <i>x</i>. Os outros dois, <i>y</i> e <i>z</i>, são os catetos.',
        'Pitágoras: o quadrado da hipotenusa é igual à soma dos quadrados dos catetos: <i>x</i>² = <i>y</i>² + <i>z</i>².',
        '<span class="ok">Resposta: C) <i>x</i>² = <i>y</i>² + <i>z</i>²</span>'
      ],
      erros: {
        0: 'Quem marcou A tratou <i>y</i> como hipotenusa; ela é o lado oposto ao ângulo reto.',
        1: 'Quem marcou B tratou <i>z</i> como hipotenusa.',
        3: 'Quem marcou D somou os lados sem elevar ao quadrado; isso nunca vale num triângulo.'
      }
    },
    {
      id: 'd-9g8-07',
      descritor: '9G8',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Sobre cada lado de um triângulo retângulo foi desenhado um quadrado. Os quadrados sobre os catetos têm áreas de 9 cm² e 16 cm².</p><p>Qual é a área do quadrado desenhado sobre a hipotenusa?</p><svg class="fig" viewBox="0 0 300 280" role="img"><polygon points="110,175 110,109 44,109 44,175" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="110,175 198,175 198,263 110,263" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="110,109 198,175 264,87 176,21" class="f3" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="110,175 198,175 110,109" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="120,175 120,165 110,165" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="77" y="142" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">9 cm²</text><text x="154" y="219" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">16 cm²</text><text x="187" y="98" font-size="19" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['25 cm²', '7 cm²', '5 cm²', '144 cm²'],
      correta: 0,
      resolucao: [
        'É exatamente o que diz o Teorema de Pitágoras: a área do quadrado sobre a hipotenusa é a soma das áreas dos quadrados sobre os catetos.',
        '9 + 16 = 25 cm². (Os catetos medem 3 cm e 4 cm; a hipotenusa, 5 cm, e 5² = 25.)',
        '<span class="ok">Resposta: A) 25 cm²</span>'
      ],
      erros: {
        1: 'Quem marcou B subtraiu as áreas.',
        2: 'Quem marcou C deu a medida do lado da hipotenusa (5 cm), não a área do quadrado.',
        3: 'Quem marcou D multiplicou as áreas.'
      }
    },
    {
      id: 'd-9g8-08',
      descritor: '9G8',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Os lados de um triângulo retângulo medem 20 cm, 21 cm e 29 cm.</p><p>Quanto mede a hipotenusa?</p>',
      alternativas: ['20 cm', '21 cm', '841 cm', '29 cm'],
      correta: 3,
      resolucao: [
        'A hipotenusa é o lado oposto ao ângulo reto e é sempre o <b>maior</b> lado: 29 cm.',
        'Confira com Pitágoras: 29² = 841 e 20² + 21² = 400 + 441 = 841.',
        '<span class="ok">Resposta: D) 29 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A escolheu o menor lado, que é um cateto.',
        1: 'Quem marcou B escolheu um cateto; a hipotenusa é o maior lado.',
        2: 'Quem marcou C deu o quadrado da hipotenusa (29²), não a medida.'
      }
    },
    {
      id: 'd-9g8-09',
      descritor: '9G8',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>A tela retangular de uma TV mede 48 cm de largura e 36 cm de altura.</p><p>Quanto mede a diagonal da tela?</p><svg class="fig" viewBox="0 0 280 192" role="img"><rect x="30" y="20" width="192" height="144" class="f4" stroke="currentColor" stroke-width="2.5"/><line x1="30" y1="164" x2="222" y2="20" stroke="currentColor" stroke-width="3" stroke-dasharray="6 5"/><text x="126" y="179" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">48 cm</text><text x="228" y="92" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">36 cm</text><text x="136" y="78" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['84 cm', '60 cm', '42 cm', '3.600 cm'],
      correta: 1,
      resolucao: [
        'A diagonal divide a tela em dois triângulos retângulos; ela é a hipotenusa.',
        '<i>d</i>² = 48² + 36² = 2.304 + 1.296 = 3.600, logo <i>d</i> = <span class="raiz">3.600</span> = 60 cm.',
        '<span class="ok">Resposta: B) 60 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A somou largura e altura.',
        2: 'Quem marcou C fez a média das medidas.',
        3: 'Quem marcou D esqueceu de tirar a raiz quadrada.'
      }
    },
    {
      id: 'd-9g8-10',
      descritor: '9G8',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Para conferir se o canto entre duas paredes é reto, o pedreiro marcou 60 cm numa parede e 80 cm na outra, a partir do canto.</p><p>Qual deve ser a distância entre as marcas para o canto ser reto?</p><svg class="fig" viewBox="0 0 275 185" role="img"><rect x="30" y="160" width="230" height="12" class="f4" stroke="currentColor" stroke-width="2"/><rect x="28" y="20" width="12" height="152" class="f4" stroke="currentColor" stroke-width="2"/><line x1="184" y1="160" x2="40" y2="52" stroke="currentColor" stroke-width="2.5" stroke-dasharray="6 5"/><polyline points="52,160 52,148 40,148" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="184" cy="160" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="40" cy="52" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="112" y="146" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">80 cm</text><text x="50" y="106" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">60 cm</text><text x="124" y="96" font-size="18" text-anchor="start" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['140 cm', '20 cm', '100 cm', '70 cm'],
      correta: 2,
      resolucao: [
        'Se o canto for reto, as marcas e o canto formam um triângulo retângulo: a distância entre as marcas é a hipotenusa.',
        '<i>a</i>² = 60² + 80² = 3.600 + 6.400 = 10.000, logo <i>a</i> = <span class="raiz">10.000</span> = 100 cm.',
        'Se a distância medida for diferente de 100 cm, o canto não é reto.',
        '<span class="ok">Resposta: C) 100 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A somou as medidas.',
        1: 'Quem marcou B subtraiu as medidas.',
        3: 'Quem marcou D fez a média das medidas.'
      }
    },
    {
      id: 'd-9g8-11',
      descritor: '9G8',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>Ana calculou a hipotenusa de um triângulo retângulo de catetos 6 cm e 8 cm assim:</p><p><i>a</i>² = 6² + 8² = 36 + 64 = 100, então <i>a</i> = 100 cm.</p><p>O que está certo dizer sobre a conta de Ana?</p>',
      alternativas: [
        'Ela esqueceu de tirar a raiz quadrada: <i>a</i> = 10 cm.',
        'Ela deveria somar os catetos: <i>a</i> = 14 cm.',
        'Ela deveria subtrair: <i>a</i>² = 64 − 36.',
        'A conta está certa: a hipotenusa mede 100 cm.'
      ],
      correta: 0,
      resolucao: [
        'A conta até <i>a</i>² = 100 está certa. Mas 100 é o valor de <i>a</i>², não de <i>a</i>.',
        '<i>a</i> = <span class="raiz">100</span> = 10 cm, pois 10 × 10 = 100. Confira: 10 cm é maior que os catetos e menor que a soma deles (14 cm).',
        '<span class="ok">Resposta: A) Ela esqueceu de tirar a raiz quadrada: <i>a</i> = 10 cm.</span>'
      ],
      erros: {
        1: 'Quem marcou B confundiu: somar os catetos dá um caminho mais longo que a hipotenusa.',
        2: 'Quem marcou C pensou no cálculo de um cateto; para a hipotenusa, soma-se.',
        3: 'Quem marcou D não percebeu que 100 cm é muito maior que os dois catetos juntos, o que é impossível.'
      }
    },
    {
      id: 'd-9g8-12',
      descritor: '9G8',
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
      id: 'd-9g8-13',
      descritor: '9G8',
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
      id: 'd-9g8-14',
      descritor: '9G8',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Na malha, cada quadradinho tem 1 cm de lado.</p><p>Qual dos segmentos mede exatamente 5 cm?</p><svg class="fig" viewBox="0 0 416 174" role="img"><line x1="10" y1="10" x2="10" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="32" y1="10" x2="32" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="54" y1="10" x2="54" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="76" y1="10" x2="76" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="98" y1="10" x2="98" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="120" y1="10" x2="120" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="142" y1="10" x2="142" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="164" y1="10" x2="164" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="186" y1="10" x2="186" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="208" y1="10" x2="208" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="230" y1="10" x2="230" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="252" y1="10" x2="252" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="274" y1="10" x2="274" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="296" y1="10" x2="296" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="318" y1="10" x2="318" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="340" y1="10" x2="340" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="362" y1="10" x2="362" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="384" y1="10" x2="384" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="406" y1="10" x2="406" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="10" x2="406" y2="10" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="32" x2="406" y2="32" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="54" x2="406" y2="54" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="76" x2="406" y2="76" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="98" x2="406" y2="98" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="120" x2="406" y2="120" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="142" x2="406" y2="142" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="10" y1="164" x2="406" y2="164" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"/><line x1="32" y1="120" x2="76" y2="54" stroke="currentColor" stroke-width="3"/><circle cx="32" cy="120" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="76" cy="54" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="66" y="97" font-size="16" text-anchor="start" dy=".35em" fill="currentColor" font-weight="bold">1</text><line x1="98" y1="142" x2="186" y2="54" stroke="currentColor" stroke-width="3"/><circle cx="98" cy="142" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="186" cy="54" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="154" y="108" font-size="16" text-anchor="start" dy=".35em" fill="currentColor" font-weight="bold">2</text><line x1="208" y1="142" x2="230" y2="54" stroke="currentColor" stroke-width="3"/><circle cx="208" cy="142" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="230" cy="54" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="231" y="108" font-size="16" text-anchor="start" dy=".35em" fill="currentColor" font-weight="bold">3</text><line x1="274" y1="142" x2="362" y2="76" stroke="currentColor" stroke-width="3"/><circle cx="274" cy="142" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="362" cy="76" r="4" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="330" y="119" font-size="16" text-anchor="start" dy=".35em" fill="currentColor" font-weight="bold">4</text></svg>',
      alternativas: ['Segmento 1', 'Segmento 2', 'Segmento 3', 'Segmento 4'],
      correta: 3,
      resolucao: [
        'Cada segmento é a hipotenusa de um triângulo retângulo com catetos na malha. Conte os catetos e use Pitágoras.',
        'Segmento 1: 2 e 3, <i>a</i>² = 4 + 9 = 13. Segmento 2: 4 e 4, <i>a</i>² = 32. Segmento 3: 1 e 4, <i>a</i>² = 17.',
        'Segmento 4: 4 e 3, <i>a</i>² = 16 + 9 = 25, e <i>a</i> = 5 cm.',
        '<span class="ok">Resposta: D) Segmento 4</span>'
      ],
      erros: {
        0: 'Quem marcou A somou os quadradinhos andados (2 + 3 = 5); a medida em linha reta é <span class="raiz">13</span>, menos de 4 cm.',
        1: 'Quem marcou B achou parecido, mas <span class="raiz">32</span> fica entre 5 e 6 cm.',
        2: 'Quem marcou C também somou os quadradinhos (1 + 4 = 5).'
      }
    },
    {
      id: 'd-9g8-15',
      descritor: '9G8',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Uma rampa reta tem 2,6 m de comprimento e chega a 1 m de altura.</p><p>Quanto ela ocupa no chão, na horizontal?</p><svg class="fig" viewBox="0 0 250 130" role="img"><polygon points="25,105 193,105 193,35" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="193,94 182,94 182,105" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="109" y="121" font-size="18" text-anchor="middle" dy=".35em" fill="currentColor">?</text><text x="201" y="70" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">1 m</text><text x="105.8" y="62.2" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">2,6 m</text></svg>',
      alternativas: ['1,6 m', '2,4 m', '5,76 m', '3,6 m'],
      correta: 1,
      resolucao: [
        'A rampa é a hipotenusa (2,6 m); a altura (1 m) e a medida no chão (<i>x</i>) são os catetos.',
        '2,6² = 1² + <i>x</i>², ou seja, 6,76 = 1 + <i>x</i>² e <i>x</i>² = 5,76.',
        '<i>x</i> = <span class="raiz">5,76</span> = 2,4 m, pois 2,4 × 2,4 = 5,76.',
        '<span class="ok">Resposta: B) 2,4 m</span>'
      ],
      erros: {
        0: 'Quem marcou A subtraiu as medidas (2,6 − 1) sem usar Pitágoras.',
        2: 'Quem marcou C esqueceu de tirar a raiz quadrada.',
        3: 'Quem marcou D somou as medidas.'
      }
    },
    {
      id: 'd-9g8-16',
      descritor: '9G8',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>As diagonais de um losango medem 12 cm e 16 cm. Elas se cortam ao meio e formam ângulos retos.</p><p>Quanto mede cada lado do losango?</p><svg class="fig" viewBox="0 0 280 180" role="img"><polygon points="68,90 140,36 212,90 140,144" class="f2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="68" y1="90" x2="212" y2="90" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="140" y1="36" x2="140" y2="144" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="149,90 149,81 140,81" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="104" y="104" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">16 cm</text><text x="146" y="121" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">12 cm</text><text x="181" y="56.3" font-size="18" text-anchor="start" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['14 cm', '20 cm', '10 cm', '28 cm'],
      correta: 2,
      resolucao: [
        'As diagonais dividem o losango em 4 triângulos retângulos iguais. Os catetos de cada um são as <b>metades</b> das diagonais: 6 cm e 8 cm.',
        'O lado do losango é a hipotenusa: <i>a</i>² = 6² + 8² = 36 + 64 = 100.',
        '<i>a</i> = <span class="raiz">100</span> = 10 cm.',
        '<span class="ok">Resposta: C) 10 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A fez a média das diagonais.',
        1: 'Quem marcou B usou as diagonais inteiras (12² + 16² = 400) em vez das metades.',
        3: 'Quem marcou D somou as diagonais.'
      }
    },
    {
      id: 'd-9g8-17',
      descritor: '9G8',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>No plano cartesiano, estão marcados os pontos A(1; 2) e B(4; 6).</p><p>Qual é a distância entre A e B, em unidades do plano?</p><svg class="fig" viewBox="0 0 220 215" role="img"><line x1="40" y1="190" x2="40" y2="22" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="64" y1="190" x2="64" y2="22" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="88" y1="190" x2="88" y2="22" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="112" y1="190" x2="112" y2="22" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="136" y1="190" x2="136" y2="22" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="160" y1="190" x2="160" y2="22" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="184" y1="190" x2="184" y2="22" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="40" y1="190" x2="184" y2="190" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="40" y1="166" x2="184" y2="166" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="40" y1="142" x2="184" y2="142" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="40" y1="118" x2="184" y2="118" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="40" y1="94" x2="184" y2="94" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="40" y1="70" x2="184" y2="70" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="40" y1="46" x2="184" y2="46" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="40" y1="22" x2="184" y2="22" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/><line x1="30" y1="190" x2="198.4" y2="190" stroke="currentColor" stroke-width="2"/><line x1="40" y1="200" x2="40" y2="12.4" stroke="currentColor" stroke-width="2"/><text x="64" y="204" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">1</text><text x="88" y="204" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">2</text><text x="112" y="204" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">3</text><text x="136" y="204" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">4</text><text x="160" y="204" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">5</text><text x="184" y="204" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">6</text><text x="30" y="166" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">1</text><text x="30" y="142" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">2</text><text x="30" y="118" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">3</text><text x="30" y="94" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">4</text><text x="30" y="70" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">5</text><text x="30" y="46" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">6</text><text x="30" y="22" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">7</text><line x1="64" y1="142" x2="136" y2="142" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="136" y1="142" x2="136" y2="46" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><line x1="64" y1="142" x2="136" y2="46" stroke="currentColor" stroke-width="3"/><circle cx="64" cy="142" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="136" cy="46" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="58" y="128" font-size="17" text-anchor="end" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="128" y="38" font-size="17" text-anchor="end" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="198.4" y="178" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="52" y="12.4" font-size="16" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">y</tspan></text></svg>',
      alternativas: ['5', '7', '25', '1'],
      correta: 0,
      resolucao: [
        'Pelos tracejados, forma-se um triângulo retângulo com catetos: na horizontal, 4 − 1 = 3; na vertical, 6 − 2 = 4.',
        'AB é a hipotenusa: AB² = 3² + 4² = 9 + 16 = 25, logo AB = <span class="raiz">25</span> = 5.',
        '<span class="ok">Resposta: A) 5</span>'
      ],
      erros: {
        1: 'Quem marcou B somou os catetos (3 + 4).',
        2: 'Quem marcou C esqueceu de tirar a raiz quadrada.',
        3: 'Quem marcou D subtraiu os catetos (4 − 3).'
      }
    },
    {
      id: 'd-9g8-18',
      descritor: '9G8',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>A praça é um retângulo de 40 m por 30 m. Para ir de um canto ao canto oposto, Caio pode contornar a praça por dois lados ou cortar caminho pela diagonal.</p><p>Quantos metros ele economiza pelo atalho?</p><svg class="fig" viewBox="0 0 280 195" role="img"><rect x="50" y="20" width="200" height="150" class="f3" stroke="currentColor" stroke-width="2.5"/><line x1="50" y1="170" x2="250" y2="20" stroke="currentColor" stroke-width="3" stroke-dasharray="6 5"/><circle cx="50" cy="170" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><circle cx="250" cy="20" r="5" class="f2" stroke="currentColor" stroke-width="1.5"/><text x="150" y="185" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">40 m</text><text x="44" y="95" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">30 m</text><text x="164" y="109" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">atalho</text></svg>',
      alternativas: ['50 m', '70 m', '10 m', '20 m'],
      correta: 3,
      resolucao: [
        'Pelos lados: 40 + 30 = 70 m.',
        'Pela diagonal (hipotenusa): <i>d</i>² = 40² + 30² = 1.600 + 900 = 2.500, logo <i>d</i> = <span class="raiz">2.500</span> = 50 m.',
        'Economia: 70 − 50 = 20 m.',
        '<span class="ok">Resposta: D) 20 m</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou o tamanho do atalho, não a economia.',
        1: 'Quem marcou B calculou o caminho pelos lados.',
        2: 'Quem marcou C subtraiu os lados da praça (40 − 30).'
      }
    },
    {
      id: 'd-9g8-19',
      descritor: '9G8',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>Um quadrado tem 5 cm de lado.</p><p>Quanto mede, aproximadamente, a sua diagonal?</p><svg class="fig" viewBox="0 0 250 175" role="img"><rect x="60" y="20" width="130" height="130" class="f1" stroke="currentColor" stroke-width="2.5"/><line x1="60" y1="150" x2="190" y2="20" stroke="currentColor" stroke-width="3" stroke-dasharray="6 5"/><text x="125" y="165" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">5 cm</text><text x="137" y="97" font-size="18" text-anchor="start" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['10 cm', 'cerca de 7,1 cm', '50 cm', 'cerca de 3,2 cm'],
      correta: 1,
      resolucao: [
        'A diagonal é a hipotenusa de um triângulo retângulo de catetos 5 cm e 5 cm: <i>d</i>² = 5² + 5² = 25 + 25 = 50.',
        '<i>d</i> = <span class="raiz">50</span>. Como 7² = 49 e 7,1² = 50,41, a raiz de 50 fica entre 7 e 7,1, bem perto de 7,07.',
        'Arredondando para uma casa decimal: cerca de 7,1 cm.',
        '<span class="ok">Resposta: B) cerca de 7,1 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A somou os dois lados; a diagonal é mais curta que esse caminho.',
        2: 'Quem marcou C esqueceu de tirar a raiz quadrada.',
        3: 'Quem marcou D esqueceu de elevar os lados ao quadrado: <span class="raiz">5 + 5</span> = <span class="raiz">10</span>, cerca de 3,2 cm.'
      }
    },
    {
      id: 'd-9g8-20',
      descritor: '9G8',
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
      id: 'd-9g8-21',
      descritor: '9G8',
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
    },
    {
      id: 'd-9g8-22',
      descritor: '9G8',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Uma árvore de 16 m de altura quebrou com o vento. A parte de cima tombou e sua ponta tocou o chão a 8 m do pé da árvore, ainda presa ao tronco.</p><p>A que altura do chão a árvore quebrou?</p><svg class="fig" viewBox="0 0 270 210" role="img"><line x1="20" y1="185" x2="260" y2="185" stroke="currentColor" stroke-width="2"/><line x1="60" y1="185" x2="60" y2="125" stroke="currentColor" stroke-width="6"/><line x1="60" y1="125" x2="140" y2="185" stroke="currentColor" stroke-width="4"/><line x1="60" y1="125" x2="60" y2="25" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><polyline points="60,175 70,175 70,185" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="52" y="155" font-size="18" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="100" y="201" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">8 m</text><text x="110" y="145" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">16 − <tspan font-style="italic">x</tspan></text><text x="70" y="31" font-size="14" text-anchor="start" dy=".35em" fill="currentColor">(altura antes: 16 m)</text></svg>',
      alternativas: ['8 m', '10 m', '6 m', '4 m'],
      correta: 2,
      resolucao: [
        'Chame de <i>x</i> a altura da quebra. A parte que tombou mede 16 − <i>x</i> e é a hipotenusa.',
        'Pitágoras: (16 − <i>x</i>)² = <i>x</i>² + 8². Teste as alternativas: com <i>x</i> = 6, a parte tombada mede 10 m, e 10² = 100 = 6² + 8² = 36 + 64.',
        'Pela conta: 256 − 32<i>x</i> + <i>x</i>² = <i>x</i>² + 64, então 32<i>x</i> = 192 e <i>x</i> = 6 m.',
        '<span class="ok">Resposta: C) 6 m</span>'
      ],
      erros: {
        0: 'Quem marcou A achou que a árvore quebrou no meio.',
        1: 'Quem marcou B deu o comprimento da parte que tombou, não a altura da quebra.',
        3: 'Quem marcou D fez 16 − 8 e dividiu por 2.'
      }
    },
    {
      id: 'd-9g8-23',
      descritor: '9G8',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Uma escada de 2,5 m estava encostada num muro, com o topo a 2,4 m do chão (posição tracejada). O pé da escada escorregou 0,8 m para longe do muro.</p><p>A que altura fica o topo da escada agora?</p><svg class="fig" viewBox="0 0 280 215" role="img"><rect x="230" y="28" width="16" height="162" class="f4" stroke="currentColor" stroke-width="2"/><line x1="20" y1="190" x2="270" y2="190" stroke="currentColor" stroke-width="2"/><line x1="188" y1="190" x2="230" y2="46" stroke="currentColor" stroke-width="2.5" stroke-dasharray="6 5"/><line x1="140" y1="190" x2="230" y2="70" stroke="currentColor" stroke-width="5"/><polyline points="230,180 220,180 220,190" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="222" y="46" font-size="14" text-anchor="end" dy=".35em" fill="currentColor">2,4 m</text><text x="209" y="206" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">0,7 m</text><text x="164" y="206" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">0,8 m</text><text x="252" y="70" font-size="18" text-anchor="start" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['2 m', '1,6 m', '2,4 m', '1,5 m'],
      correta: 0,
      resolucao: [
        'Antes: o pé estava a <i>x</i> do muro, com 2,5² = 2,4² + <i>x</i>², ou seja, <i>x</i>² = 6,25 − 5,76 = 0,49 e <i>x</i> = 0,7 m.',
        'Depois: o pé fica a 0,7 + 0,8 = 1,5 m do muro.',
        'Nova altura <i>h</i>: 2,5² = 1,5² + <i>h</i>², ou seja, <i>h</i>² = 6,25 − 2,25 = 4 e <i>h</i> = 2 m.',
        '<span class="ok">Resposta: A) 2 m</span>'
      ],
      erros: {
        1: 'Quem marcou B achou que o topo desce os mesmos 0,8 m que o pé andou (2,4 − 0,8).',
        2: 'Quem marcou C achou que a altura não muda.',
        3: 'Quem marcou D deu a distância do pé ao muro, não a altura.'
      }
    },
    {
      id: 'd-9g8-24',
      descritor: '9G8',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Dois postes verticais, de 9 m e de 4 m, estão a 12 m um do outro. Um fio esticado liga o topo de um ao topo do outro.</p><p>Qual é o comprimento do fio?</p><svg class="fig" viewBox="0 0 260 190" role="img"><line x1="15" y1="165" x2="250" y2="165" stroke="currentColor" stroke-width="2"/><line x1="40" y1="165" x2="40" y2="48" stroke="currentColor" stroke-width="5"/><line x1="196" y1="165" x2="196" y2="113" stroke="currentColor" stroke-width="5"/><line x1="40" y1="48" x2="196" y2="113" stroke="currentColor" stroke-width="2.5"/><line x1="40" y1="113" x2="196" y2="113" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 5"/><polyline points="48,113 48,105 40,105" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="32" y="106.5" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">9 m</text><text x="204" y="139" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">4 m</text><text x="118" y="181" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor">12 m</text><text x="126" y="68.5" font-size="18" text-anchor="start" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['15 m', '12 m', '17 m', '13 m'],
      correta: 3,
      resolucao: [
        'Trace a linha horizontal saindo do topo do poste menor (tracejado). Forma-se um triângulo retângulo com o fio como hipotenusa.',
        'Catetos: a distância entre os postes, 12 m, e a diferença das alturas, 9 − 4 = 5 m.',
        '<i>a</i>² = 12² + 5² = 144 + 25 = 169, logo <i>a</i> = <span class="raiz">169</span> = 13 m.',
        '<span class="ok">Resposta: D) 13 m</span>'
      ],
      erros: {
        0: 'Quem marcou A usou a altura inteira do poste maior (9² + 12²), e não a diferença das alturas.',
        1: 'Quem marcou B achou que o fio mede o mesmo que a distância entre os postes.',
        2: 'Quem marcou C somou 12 m com a diferença das alturas (5 m).'
      }
    },
    {
      id: 'd-9g8-25',
      descritor: '9G8',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Num triângulo retângulo, a hipotenusa mede 26 cm e um dos catetos mede 10 cm.</p><p>Qual é o perímetro desse triângulo?</p><svg class="fig" viewBox="0 0 260 125" role="img"><polygon points="70,100 214,100 70,40" class="f1" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polyline points="80,100 80,90 70,90" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="145.2" y="62.2" font-size="15" text-anchor="start" dy=".35em" fill="currentColor">26 cm</text><text x="62" y="70" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">10 cm</text></svg>',
      alternativas: ['36 cm', '120 cm', '60 cm', '24 cm'],
      correta: 2,
      resolucao: [
        'Primeiro o outro cateto: 26² = 10² + <i>x</i>², ou seja, 676 = 100 + <i>x</i>² e <i>x</i>² = 576.',
        '<i>x</i> = <span class="raiz">576</span> = 24 cm, pois 24 × 24 = 576.',
        'Perímetro: 26 + 10 + 24 = 60 cm.',
        '<span class="ok">Resposta: C) 60 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A somou só os dois lados dados.',
        1: 'Quem marcou B calculou a área (24 × 10 ÷ 2), não o perímetro.',
        3: 'Quem marcou D achou o cateto que faltava e parou aí.'
      }
    }
  ]
});

(window.LISTAS = window.LISTAS || []).push({
  id: 'd-9g9',
  titulo: 'Relações métricas no triângulo retângulo',
  anos: [9],
  eixo: 'Geometria',
  descritores: ['9G9'],
  lab: { pagina: 'poligonos_3d.html', aba: 'Relações Métricas' },
  objetivo: 'Resolver problemas usando as relações métricas do triângulo retângulo: h² = m·n, b² = a·n, c² = a·m, a·h = b·c e a = m + n (n = projeção de b, m = projeção de c).',
  questoes: [
    {
      id: 'd-9g9-01',
      descritor: '9G9',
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
      id: 'd-9g9-02',
      descritor: '9G9',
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
      id: 'd-9g9-03',
      descritor: '9G9',
      tipo: 'exemplo',
      nivel: 1,
      enunciado: '<p>No triângulo retângulo ABC, <i>a</i> é a hipotenusa, <i>b</i> e <i>c</i> são os catetos, <i>h</i> é a altura relativa à hipotenusa e <i>m</i> e <i>n</i> são as projeções dos catetos.</p><p>Qual relação é verdadeira?</p><svg class="fig" viewBox="0 0 300 218" role="img"><polygon points="116.4,40 30,155.2 270,155.2" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="116.4" y1="40" x2="116.4" y2="155.2" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="109.2,49.6 118.8,56.8 126,47.2" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="116.4,145.2 126.4,145.2 126.4,155.2" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="116.4" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="151.2" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="282" y="151.2" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="104.4" y="143.2" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="64.6" y="91.1" font-size="17" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">c</tspan></text><text x="199.7" y="89" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">b</tspan></text><text x="124.4" y="97.6" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">h</tspan></text><text x="73.2" y="171.2" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan></text><text x="193.2" y="171.2" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">n</tspan></text><line x1="30" y1="191.2" x2="270" y2="191.2" stroke="currentColor" stroke-width="1.5"/><line x1="30" y1="185.2" x2="30" y2="197.2" stroke="currentColor" stroke-width="1.5"/><line x1="270" y1="185.2" x2="270" y2="197.2" stroke="currentColor" stroke-width="1.5"/><text x="150" y="206.2" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">a</tspan></text></svg>',
      alternativas: [
        '<i>b</i>² = <i>a</i> · <i>m</i>',
        '<i>b</i>² = <i>a</i> · <i>n</i>',
        '<i>h</i>² = <i>a</i> · <i>m</i>',
        '<i>a</i> · <i>h</i> = <i>m</i> · <i>n</i>'
      ],
      correta: 1,
      resolucao: [
        'A altura AH divide o triângulo ABC em dois triângulos menores, ABH e AHC, que têm os mesmos ângulos de ABC: os três são semelhantes. Dessa semelhança saem as relações métricas.',
        'Cada cateto se relaciona com a <b>sua</b> projeção, o pedaço da hipotenusa que fica ao lado dele: <i>b</i> = AC encosta em HC = <i>n</i>, e <i>c</i> = AB encosta em BH = <i>m</i>.',
        'Por isso: <i>b</i>² = <i>a</i> · <i>n</i> e <i>c</i>² = <i>a</i> · <i>m</i>. As outras relações são <i>h</i>² = <i>m</i> · <i>n</i>, <i>a</i> · <i>h</i> = <i>b</i> · <i>c</i> e <i>a</i> = <i>m</i> + <i>n</i>.',
        'Conferindo com números (<i>a</i> = 10, <i>b</i> = 8, <i>c</i> = 6, <i>m</i> = 3,6, <i>n</i> = 6,4): 8² = 64 e 10 · 6,4 = 64.',
        '<span class="ok">Resposta: B) <i>b</i>² = <i>a</i> · <i>n</i></span>'
      ],
      erros: {
        0: 'Quem marcou A usou a projeção do outro cateto: <i>m</i> é a projeção de <i>c</i>.',
        2: 'Quem marcou C trocou: o certo é <i>h</i>² = <i>m</i> · <i>n</i> (o produto das duas projeções).',
        3: 'Quem marcou D trocou os produtos: o certo é <i>a</i> · <i>h</i> = <i>b</i> · <i>c</i>.'
      }
    },
    {
      id: 'd-9g9-04',
      descritor: '9G9',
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
      id: 'd-9g9-05',
      descritor: '9G9',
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
      id: 'd-9g9-06',
      descritor: '9G9',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, a altura AH divide a hipotenusa em <i>m</i> = 5,4 cm e <i>n</i> = 9,6 cm.</p><p>Quanto mede a hipotenusa <i>a</i>?</p><svg class="fig" viewBox="0 0 315 225" role="img"><polygon points="121.8,40 30,162.4 285,162.4" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="121.8" y1="40" x2="121.8" y2="162.4" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="114.6,49.6 124.2,56.8 131.4,47.2" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="121.8,152.4 131.8,152.4 131.8,162.4" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="121.8" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="158.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="297" y="158.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="109.8" y="150.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="75.9" y="178.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan> = 5,4</text><text x="203.4" y="178.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">n</tspan> = 9,6</text><line x1="30" y1="198.4" x2="285" y2="198.4" stroke="currentColor" stroke-width="1.5"/><line x1="30" y1="192.4" x2="30" y2="204.4" stroke="currentColor" stroke-width="1.5"/><line x1="285" y1="192.4" x2="285" y2="204.4" stroke="currentColor" stroke-width="1.5"/><text x="157.5" y="213.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">a</tspan> = ?</text><text x="305" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['4,2 cm', '51,84 cm', '15 cm', '7,5 cm'],
      correta: 2,
      resolucao: [
        'As projeções <i>m</i> e <i>n</i> são os dois pedaços da hipotenusa: <i>a</i> = <i>m</i> + <i>n</i>.',
        '<i>a</i> = 5,4 + 9,6 = 15 cm.',
        '<span class="ok">Resposta: C) 15 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A subtraiu as projeções.',
        1: 'Quem marcou B multiplicou as projeções; esse produto é <i>h</i>², não a hipotenusa.',
        3: 'Quem marcou D dividiu a hipotenusa ao meio.'
      }
    },
    {
      id: 'd-9g9-07',
      descritor: '9G9',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, as projeções dos catetos sobre a hipotenusa medem <i>m</i> = 5 cm e <i>n</i> = 20 cm.</p><p>Quanto mede a altura <i>h</i> relativa à hipotenusa?</p><svg class="fig" viewBox="0 0 285 160" role="img"><polygon points="75,40 30,130 255,130" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="75" y1="40" x2="75" y2="130" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="69.6,50.7 80.4,56.1 85.7,45.4" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="75,120 85,120 85,130" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="75" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="126" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="267" y="126" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="63" y="118" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="83" y="85" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">h</tspan> = ?</text><text x="52.5" y="146" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan> = 5</text><text x="165" y="146" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">n</tspan> = 20</text><text x="275" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['12,5 cm', '25 cm', '100 cm', '10 cm'],
      correta: 3,
      resolucao: [
        'Relação: <i>h</i>² = <i>m</i> · <i>n</i> = 5 · 20 = 100.',
        '<i>h</i> = <span class="raiz">100</span> = 10 cm.',
        '<span class="ok">Resposta: D) 10 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A fez a média das projeções.',
        1: 'Quem marcou B somou as projeções: isso é a hipotenusa.',
        2: 'Quem marcou C esqueceu de tirar a raiz quadrada.'
      }
    },
    {
      id: 'd-9g9-08',
      descritor: '9G9',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, a hipotenusa mede <i>a</i> = 18 cm e a projeção do cateto <i>c</i> = AB sobre ela mede <i>m</i> = 2 cm.</p><p>Quanto mede o cateto <i>c</i>?</p><svg class="fig" viewBox="0 0 334 176" role="img"><polygon points="96,40 70,113.5 304,113.5" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="96" y1="40" x2="96" y2="113.5" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="92,51.3 103.3,55.3 107.3,44" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="96,103.5 106,103.5 106,113.5" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="96" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="58" y="109.5" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="316" y="109.5" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="84" y="101.5" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="72.8" y="73.2" font-size="17" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">c</tspan> = ?</text><text x="83" y="129.5" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan> = 2</text><text x="200" y="129.5" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">n</tspan></text><line x1="70" y1="149.5" x2="304" y2="149.5" stroke="currentColor" stroke-width="1.5"/><line x1="70" y1="143.5" x2="70" y2="155.5" stroke="currentColor" stroke-width="1.5"/><line x1="304" y1="143.5" x2="304" y2="155.5" stroke="currentColor" stroke-width="1.5"/><text x="187" y="164.5" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">a</tspan> = 18</text><text x="324" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['16 cm', '6 cm', '36 cm', '20 cm'],
      correta: 1,
      resolucao: [
        'O cateto <i>c</i> se relaciona com a sua projeção <i>m</i>: <i>c</i>² = <i>a</i> · <i>m</i>.',
        '<i>c</i>² = 18 · 2 = 36, logo <i>c</i> = <span class="raiz">36</span> = 6 cm.',
        '<span class="ok">Resposta: B) 6 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a outra projeção, <i>n</i> = 18 − 2.',
        2: 'Quem marcou C esqueceu de tirar a raiz quadrada.',
        3: 'Quem marcou D somou <i>a</i> + <i>m</i>.'
      }
    },
    {
      id: 'd-9g9-09',
      descritor: '9G9',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, a hipotenusa mede <i>a</i> = 10 cm e o cateto <i>c</i> = AB mede 6 cm.</p><p>Quanto mede a projeção <i>m</i> = BH desse cateto sobre a hipotenusa?</p><svg class="fig" viewBox="0 0 320 227" role="img"><polygon points="123.6,40 30,164.8 290,164.8" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="123.6" y1="40" x2="123.6" y2="164.8" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="116.4,49.6 126,56.8 133.2,47.2" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="123.6,154.8 133.6,154.8 133.6,164.8" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="123.6" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="160.8" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="302" y="160.8" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="111.6" y="152.8" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="68.2" y="95.9" font-size="17" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">c</tspan> = 6</text><text x="76.8" y="180.8" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan> = ?</text><line x1="30" y1="200.8" x2="290" y2="200.8" stroke="currentColor" stroke-width="1.5"/><line x1="30" y1="194.8" x2="30" y2="206.8" stroke="currentColor" stroke-width="1.5"/><line x1="290" y1="194.8" x2="290" y2="206.8" stroke="currentColor" stroke-width="1.5"/><text x="160" y="215.8" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">a</tspan> = 10</text><text x="310" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['6,4 cm', '0,6 cm', '60 cm', '3,6 cm'],
      correta: 3,
      resolucao: [
        'Relação do cateto com a sua projeção: <i>c</i>² = <i>a</i> · <i>m</i>.',
        '6² = 10 · <i>m</i>, ou seja, 36 = 10<i>m</i> e <i>m</i> = 3,6 cm.',
        '<span class="ok">Resposta: D) 3,6 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou a projeção do outro cateto (<i>n</i> = 10 − 3,6).',
        1: 'Quem marcou B dividiu 6 por 10 sem elevar o cateto ao quadrado.',
        2: 'Quem marcou C multiplicou <i>c</i> · <i>a</i>.'
      }
    },
    {
      id: 'd-9g9-10',
      descritor: '9G9',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, os catetos medem <i>b</i> = 12 cm e <i>c</i> = 16 cm, e a hipotenusa mede <i>a</i> = 20 cm.</p><p>Quanto mede a altura <i>h</i> relativa à hipotenusa?</p><svg class="fig" viewBox="0 0 300 218" role="img"><polygon points="183.6,40 30,155.2 270,155.2" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="183.6" y1="40" x2="183.6" y2="155.2" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="174,47.2 181.2,56.8 190.8,49.6" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="183.6,145.2 193.6,145.2 193.6,155.2" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="183.6" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="151.2" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="282" y="151.2" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="171.6" y="143.2" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="100.3" y="89" font-size="17" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">c</tspan> = 16</text><text x="235.4" y="91.1" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">b</tspan> = 12</text><text x="191.6" y="97.6" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">h</tspan> = ?</text><line x1="30" y1="191.2" x2="270" y2="191.2" stroke="currentColor" stroke-width="1.5"/><line x1="30" y1="185.2" x2="30" y2="197.2" stroke="currentColor" stroke-width="1.5"/><line x1="270" y1="185.2" x2="270" y2="197.2" stroke="currentColor" stroke-width="1.5"/><text x="150" y="206.2" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">a</tspan> = 20</text><text x="290" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['9,6 cm', '14 cm', '96 cm', '192 cm'],
      correta: 0,
      resolucao: [
        'Relação: <i>a</i> · <i>h</i> = <i>b</i> · <i>c</i> (as duas formas de calcular o dobro da área).',
        '20 · <i>h</i> = 12 · 16 = 192, logo <i>h</i> = 192 ÷ 20 = 9,6 cm.',
        '<span class="ok">Resposta: A) 9,6 cm</span>'
      ],
      erros: {
        1: 'Quem marcou B fez a média dos catetos.',
        2: 'Quem marcou C calculou a área do triângulo (96 cm²), não a altura.',
        3: 'Quem marcou D multiplicou os catetos e esqueceu de dividir por <i>a</i>.'
      }
    },
    {
      id: 'd-9g9-11',
      descritor: '9G9',
      tipo: 'pratica',
      nivel: 1,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, AH é a altura relativa à hipotenusa BC.</p><p>Qual segmento é a <b>projeção</b> do cateto AC sobre a hipotenusa?</p><svg class="fig" viewBox="0 0 320 190" role="img"><polygon points="110,40 30,160 290,160" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="110" y1="40" x2="110" y2="160" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="103.3,50 113.3,56.6 120,46.7" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="110,150 120,150 120,160" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="110" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="156" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="302" y="156" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="98" y="148" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text></svg>',
      alternativas: ['BH', 'AH', 'HC', 'BC'],
      correta: 2,
      resolucao: [
        'A projeção de um cateto sobre a hipotenusa é a "sombra" dele, se a luz viesse de cima, perpendicular à hipotenusa.',
        'O cateto AC vai de A até C; a sombra de A cai em H e a de C é o próprio C. A projeção é HC (a medida <i>n</i>).',
        '<span class="ok">Resposta: C) HC</span>'
      ],
      erros: {
        0: 'Quem marcou A deu a projeção do outro cateto, AB.',
        1: 'Quem marcou B deu a altura, que não é projeção.',
        3: 'Quem marcou D deu a hipotenusa inteira.'
      }
    },
    {
      id: 'd-9g9-12',
      descritor: '9G9',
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
      id: 'd-9g9-13',
      descritor: '9G9',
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
      id: 'd-9g9-14',
      descritor: '9G9',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, a altura relativa à hipotenusa mede <i>h</i> = 8 cm e a projeção <i>n</i> = HC mede 16 cm.</p><p>Quanto mede a projeção <i>m</i> = BH?</p><svg class="fig" viewBox="0 0 280 158" role="img"><polygon points="74,40 30,128 250,128" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="74" y1="40" x2="74" y2="128" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="68.6,50.7 79.4,56.1 84.7,45.4" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="74,118 84,118 84,128" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="74" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="124" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="262" y="124" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="62" y="116" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="82" y="84" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">h</tspan> = 8</text><text x="52" y="144" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan> = ?</text><text x="162" y="144" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">n</tspan> = 16</text><text x="270" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['8 cm', '4 cm', '24 cm', '0,5 cm'],
      correta: 1,
      resolucao: [
        'Relação: <i>h</i>² = <i>m</i> · <i>n</i>.',
        '8² = <i>m</i> · 16, ou seja, 64 = 16<i>m</i> e <i>m</i> = 4 cm.',
        '<span class="ok">Resposta: B) 4 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A subtraiu <i>n</i> − <i>h</i>.',
        2: 'Quem marcou C somou <i>h</i> + <i>n</i>.',
        3: 'Quem marcou D dividiu <i>h</i> por <i>n</i> sem elevar ao quadrado.'
      }
    },
    {
      id: 'd-9g9-15',
      descritor: '9G9',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, o cateto <i>b</i> = AC mede 12 cm e a sua projeção sobre a hipotenusa mede <i>n</i> = 9,6 cm.</p><p>Quanto mede a hipotenusa <i>a</i>?</p><svg class="fig" viewBox="0 0 315 225" role="img"><polygon points="121.8,40 30,162.4 285,162.4" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="121.8" y1="40" x2="121.8" y2="162.4" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="114.6,49.6 124.2,56.8 131.4,47.2" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="121.8,152.4 131.8,152.4 131.8,162.4" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="121.8" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="158.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="297" y="158.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="109.8" y="150.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="209.9" y="92.6" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">b</tspan> = 12</text><text x="75.9" y="178.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan></text><text x="203.4" y="178.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">n</tspan> = 9,6</text><line x1="30" y1="198.4" x2="285" y2="198.4" stroke="currentColor" stroke-width="1.5"/><line x1="30" y1="192.4" x2="30" y2="204.4" stroke="currentColor" stroke-width="1.5"/><line x1="285" y1="192.4" x2="285" y2="204.4" stroke="currentColor" stroke-width="1.5"/><text x="157.5" y="213.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">a</tspan> = ?</text><text x="305" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['21,6 cm', '1,25 cm', '144 cm', '15 cm'],
      correta: 3,
      resolucao: [
        'Relação: <i>b</i>² = <i>a</i> · <i>n</i>.',
        '12² = <i>a</i> · 9,6, ou seja, 144 = 9,6<i>a</i>.',
        '<i>a</i> = 144 ÷ 9,6 = 15 cm.',
        '<span class="ok">Resposta: D) 15 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A somou <i>b</i> + <i>n</i>.',
        1: 'Quem marcou B dividiu 12 por 9,6 sem elevar o cateto ao quadrado.',
        2: 'Quem marcou C calculou <i>b</i>² e parou aí.'
      }
    },
    {
      id: 'd-9g9-16',
      descritor: '9G9',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, os catetos medem <i>b</i> = AC = 30 cm e <i>c</i> = AB = 40 cm.</p><p>Quanto mede a projeção <i>n</i> = HC do cateto <i>b</i>?</p><svg class="fig" viewBox="0 0 290 181" role="img"><polygon points="177.2,40 30,150.4 260,150.4" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="177.2" y1="40" x2="177.2" y2="150.4" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="167.6,47.2 174.8,56.8 184.4,49.6" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="177.2,140.4 187.2,140.4 187.2,150.4" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="177.2" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="146.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="272" y="146.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="165.2" y="138.4" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="97.1" y="86.6" font-size="17" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">c</tspan> = 40</text><text x="227.2" y="88.7" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">b</tspan> = 30</text><text x="103.6" y="166.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan></text><text x="218.6" y="166.4" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">n</tspan> = ?</text><text x="280" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['18 cm', '32 cm', '50 cm', '24 cm'],
      correta: 0,
      resolucao: [
        'Primeiro a hipotenusa, por Pitágoras: <i>a</i>² = 30² + 40² = 900 + 1.600 = 2.500, logo <i>a</i> = 50 cm.',
        'Depois: <i>b</i>² = <i>a</i> · <i>n</i>, ou seja, 900 = 50<i>n</i> e <i>n</i> = 18 cm.',
        '<span class="ok">Resposta: A) 18 cm</span>'
      ],
      erros: {
        1: 'Quem marcou B calculou a projeção do outro cateto, <i>m</i> (40² ÷ 50).',
        2: 'Quem marcou C calculou a hipotenusa e parou aí.',
        3: 'Quem marcou D calculou a altura (30 · 40 ÷ 50).'
      }
    },
    {
      id: 'd-9g9-17',
      descritor: '9G9',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, a altura AH divide a hipotenusa em <i>m</i> = BH = 7,2 cm e <i>n</i> = HC = 12,8 cm.</p><p>Quanto mede o cateto <i>b</i> = AC?</p><svg class="fig" viewBox="0 0 300 186" role="img"><polygon points="116.4,40 30,155.2 270,155.2" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="116.4" y1="40" x2="116.4" y2="155.2" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="109.2,49.6 118.8,56.8 126,47.2" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="116.4,145.2 126.4,145.2 126.4,155.2" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="116.4" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="151.2" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="282" y="151.2" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="104.4" y="143.2" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="199.7" y="89" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">b</tspan> = ?</text><text x="73.2" y="171.2" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan> = 7,2</text><text x="193.2" y="171.2" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">n</tspan> = 12,8</text><text x="290" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['12 cm', '9,6 cm', '16 cm', '256 cm'],
      correta: 2,
      resolucao: [
        'Hipotenusa: <i>a</i> = <i>m</i> + <i>n</i> = 7,2 + 12,8 = 20 cm.',
        'O cateto <i>b</i> = AC encosta na projeção <i>n</i> = HC: <i>b</i>² = <i>a</i> · <i>n</i> = 20 · 12,8 = 256.',
        '<i>b</i> = <span class="raiz">256</span> = 16 cm.',
        '<span class="ok">Resposta: C) 16 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A usou a projeção <i>m</i>, que pertence ao cateto <i>c</i>.',
        1: 'Quem marcou B calculou a altura (<i>h</i>² = <i>m</i> · <i>n</i>).',
        3: 'Quem marcou D esqueceu de tirar a raiz quadrada.'
      }
    },
    {
      id: 'd-9g9-18',
      descritor: '9G9',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, a altura AH divide a hipotenusa em <i>m</i> = 2 cm e <i>n</i> = 8 cm.</p><p>Qual é a área do triângulo ABC?</p><svg class="fig" viewBox="0 0 260 150" role="img"><polygon points="70,40 30,120 230,120" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="70" y1="40" x2="70" y2="120" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="64.6,50.7 75.4,56.1 80.7,45.4" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="70,110 80,110 80,120" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="70" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="116" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="242" y="116" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="58" y="108" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="78" y="80" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">h</tspan></text><text x="50" y="136" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan> = 2</text><text x="150" y="136" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">n</tspan> = 8</text><text x="250" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['40 cm²', '20 cm²', '16 cm²', '10 cm²'],
      correta: 1,
      resolucao: [
        'Altura: <i>h</i>² = <i>m</i> · <i>n</i> = 2 · 8 = 16, logo <i>h</i> = 4 cm.',
        'Hipotenusa (a base): <i>a</i> = 2 + 8 = 10 cm.',
        'Área: <span class="frac"><span>base · altura</span><span>2</span></span> = <span class="frac"><span>10 · 4</span><span>2</span></span> = 20 cm².',
        '<span class="ok">Resposta: B) 20 cm²</span>'
      ],
      erros: {
        0: 'Quem marcou A multiplicou base por altura e esqueceu de dividir por 2.',
        2: 'Quem marcou C usou <i>m</i> · <i>n</i> = 16, que é <i>h</i>², não a área.',
        3: 'Quem marcou D deu a medida da hipotenusa.'
      }
    },
    {
      id: 'd-9g9-19',
      descritor: '9G9',
      tipo: 'pratica',
      nivel: 2,
      enunciado: '<p>As duas águas de um telhado formam um ângulo reto no topo. Uma viga vertical de 2,4 m vai do topo até a laje e a divide em dois trechos. Um deles mede 1,8 m.</p><p>Quanto mede o outro trecho?</p><svg class="fig" viewBox="0 0 320 180" role="img"><line x1="10" y1="150" x2="315" y2="150" stroke="currentColor" stroke-width="2"/><polygon points="123.6,25.2 30,150 290,150" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="123.6" y1="25.2" x2="123.6" y2="150" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="116.4,34.8 126,42 133.2,32.4" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="123.6,140 133.6,140 133.6,150" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="131.6" y="87.6" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">2,4 m</text><text x="76.8" y="166" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">1,8 m</text><text x="206.8" y="166" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">?</text></svg>',
      alternativas: ['3,2 m', '4,2 m', '0,6 m', '5 m'],
      correta: 0,
      resolucao: [
        'A frente do telhado é um triângulo retângulo (ângulo reto no topo). A viga é a altura relativa à hipotenusa (a laje), e os dois trechos são as projeções.',
        '<i>h</i>² = <i>m</i> · <i>n</i>: 2,4² = 1,8 · <i>n</i>, ou seja, 5,76 = 1,8<i>n</i>.',
        '<i>n</i> = 5,76 ÷ 1,8 = 3,2 m.',
        '<span class="ok">Resposta: A) 3,2 m</span>'
      ],
      erros: {
        1: 'Quem marcou B somou a viga com o trecho conhecido.',
        2: 'Quem marcou C subtraiu 2,4 − 1,8.',
        3: 'Quem marcou D calculou a laje inteira (1,8 + 3,2).'
      }
    },
    {
      id: 'd-9g9-20',
      descritor: '9G9',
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
      id: 'd-9g9-21',
      descritor: '9G9',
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
    },
    {
      id: 'd-9g9-22',
      descritor: '9G9',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, a altura relativa à hipotenusa mede <i>h</i> = 12 cm e a projeção <i>n</i> = HC mede 16 cm.</p><p>Quanto mede o cateto <i>c</i> = AB?</p><svg class="fig" viewBox="0 0 260 166" role="img"><polygon points="102,40 30,136 230,136" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="102" y1="40" x2="102" y2="136" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="94.8,49.6 104.4,56.8 111.6,47.2" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="102,126 112,126 112,136" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="102" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="132" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="242" y="132" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="90" y="124" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="57.4" y="81.5" font-size="17" text-anchor="end" dy=".35em" fill="currentColor"><tspan font-style="italic">c</tspan> = ?</text><text x="110" y="88" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">h</tspan> = 12</text><text x="66" y="152" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan></text><text x="166" y="152" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">n</tspan> = 16</text><text x="250" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['20 cm', '9 cm', '25 cm', '15 cm'],
      correta: 3,
      resolucao: [
        'Projeção <i>m</i>: <i>h</i>² = <i>m</i> · <i>n</i>, ou seja, 144 = 16<i>m</i> e <i>m</i> = 9 cm.',
        'Hipotenusa: <i>a</i> = <i>m</i> + <i>n</i> = 9 + 16 = 25 cm.',
        'Cateto: <i>c</i>² = <i>a</i> · <i>m</i> = 25 · 9 = 225, logo <i>c</i> = <span class="raiz">225</span> = 15 cm.',
        'Outro caminho: no triângulo ABH, <i>c</i>² = <i>h</i>² + <i>m</i>² = 144 + 81 = 225.',
        '<span class="ok">Resposta: D) 15 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou o outro cateto, <i>b</i> (<i>b</i>² = 25 · 16 = 400).',
        1: 'Quem marcou B parou na projeção <i>m</i>.',
        2: 'Quem marcou C parou na hipotenusa.'
      }
    },
    {
      id: 'd-9g9-23',
      descritor: '9G9',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, a altura AH divide a hipotenusa em <i>m</i> = BH = 9 cm e <i>n</i> = HC = 16 cm.</p><p>Qual é o perímetro do triângulo ABC?</p><svg class="fig" viewBox="0 0 260 166" role="img"><polygon points="102,40 30,136 230,136" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="102" y1="40" x2="102" y2="136" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="94.8,49.6 104.4,56.8 111.6,47.2" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="102,126 112,126 112,136" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="102" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="132" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="242" y="132" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="90" y="124" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="66" y="152" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">m</tspan> = 9</text><text x="166" y="152" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">n</tspan> = 16</text><text x="250" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['35 cm', '60 cm', '50 cm', '37 cm'],
      correta: 1,
      resolucao: [
        'Hipotenusa: <i>a</i> = 9 + 16 = 25 cm.',
        'Catetos: <i>c</i>² = <i>a</i> · <i>m</i> = 25 · 9 = 225, logo <i>c</i> = 15 cm; <i>b</i>² = <i>a</i> · <i>n</i> = 25 · 16 = 400, logo <i>b</i> = 20 cm.',
        'Perímetro: 25 + 15 + 20 = 60 cm.',
        '<span class="ok">Resposta: B) 60 cm</span>'
      ],
      erros: {
        0: 'Quem marcou A somou só os dois catetos.',
        2: 'Quem marcou C somou a hipotenusa com as projeções (25 + 9 + 16), em vez de usar os catetos.',
        3: 'Quem marcou D somou a hipotenusa com a altura (25 + 12).'
      }
    },
    {
      id: 'd-9g9-24',
      descritor: '9G9',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>Um terreno tem a forma de um triângulo retângulo. O lado maior, de 50 m, fica de frente para a rua. Um dos lados do canto reto mede 40 m. Uma cerca vai do canto reto até a rua, chegando perpendicular a ela.</p><p>Qual é o comprimento da cerca?</p><svg class="fig" viewBox="0 0 310 197" role="img"><polygon points="120,15 30,135 280,135" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="120" y1="15" x2="120" y2="135" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="112.8,24.6 122.4,31.8 129.6,22.2" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="120,125 130,125 130,135" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="206.5" y="66.4" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">40 m</text><text x="128" y="75" font-size="17" text-anchor="start" dy=".35em" fill="currentColor">?</text><line x1="30" y1="171" x2="280" y2="171" stroke="currentColor" stroke-width="1.5"/><line x1="30" y1="165" x2="30" y2="177" stroke="currentColor" stroke-width="1.5"/><line x1="280" y1="165" x2="280" y2="177" stroke="currentColor" stroke-width="1.5"/><text x="155" y="186" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor">50 m</text><text x="155" y="149" font-size="14" text-anchor="middle" dy=".35em" fill="currentColor">rua</text></svg>',
      alternativas: ['30 m', '32 m', '24 m', '1.200 m'],
      correta: 2,
      resolucao: [
        'A frente (50 m) é a hipotenusa e a cerca é a altura relativa a ela.',
        'O outro lado do canto reto, por Pitágoras: <i>c</i>² = 50² − 40² = 2.500 − 1.600 = 900, logo <i>c</i> = 30 m.',
        '<i>a</i> · <i>h</i> = <i>b</i> · <i>c</i>: 50 · <i>h</i> = 40 · 30 = 1.200, logo <i>h</i> = 1.200 ÷ 50 = 24 m.',
        '<span class="ok">Resposta: C) 24 m</span>'
      ],
      erros: {
        0: 'Quem marcou A calculou o outro lado do canto reto, não a cerca.',
        1: 'Quem marcou B calculou a projeção do lado de 40 m (40² ÷ 50).',
        3: 'Quem marcou D multiplicou os lados e esqueceu de dividir pela hipotenusa.'
      }
    },
    {
      id: 'd-9g9-25',
      descritor: '9G9',
      tipo: 'pratica',
      nivel: 3,
      enunciado: '<p>No triângulo retângulo ABC, com ângulo reto em A, a altura relativa à hipotenusa mede <i>h</i> = 6 cm e as projeções medem <i>m</i> = <i>x</i> e <i>n</i> = <i>x</i> + 5.</p><p>Quanto mede <i>x</i>?</p><svg class="fig" viewBox="0 0 320 190" role="img"><polygon points="110,40 30,160 290,160" class="f4" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="110" y1="40" x2="110" y2="160" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><polyline points="103.3,50 113.3,56.6 120,46.7" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="110,150 120,150 120,160" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="110" y="26" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">A</text><text x="18" y="156" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">B</text><text x="302" y="156" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">C</text><text x="98" y="148" font-size="15" text-anchor="middle" dy=".35em" fill="currentColor" font-weight="bold">H</text><text x="118" y="100" font-size="17" text-anchor="start" dy=".35em" fill="currentColor"><tspan font-style="italic">h</tspan> = 6</text><text x="70" y="176" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan></text><text x="200" y="176" font-size="17" text-anchor="middle" dy=".35em" fill="currentColor"><tspan font-style="italic">x</tspan> + 5</text><text x="310" y="18" font-size="15" text-anchor="end" dy=".35em" fill="currentColor">medidas em cm</text></svg>',
      alternativas: ['4 cm', '9 cm', '6 cm', '7,2 cm'],
      correta: 0,
      resolucao: [
        'Relação: <i>h</i>² = <i>m</i> · <i>n</i>, ou seja, <i>x</i> · (<i>x</i> + 5) = 36.',
        'Testando as alternativas: <i>x</i> = 4 dá 4 · 9 = 36. Certo! (<i>x</i> = 6 daria 6 · 11 = 66.)',
        'Pela equação: <i>x</i>² + 5<i>x</i> − 36 = 0, que se fatora como (<i>x</i> − 4)(<i>x</i> + 9) = 0. Como <i>x</i> é uma medida, <i>x</i> = 4 cm.',
        '<span class="ok">Resposta: A) 4 cm</span>'
      ],
      erros: {
        1: 'Quem marcou B deu a outra projeção, <i>x</i> + 5 = 9.',
        2: 'Quem marcou C achou que a projeção é igual à altura.',
        3: 'Quem marcou D dividiu 36 por 5.'
      }
    }
  ]
});
