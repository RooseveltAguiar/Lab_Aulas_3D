(function () {
  const COLORS = {
    vertex: 0x4fc3f7,
    side: 0xe0483e,
    extension: 0xd8dee9,
    interior: 0xf0891c,
    exterior: 0xffc72c,
    faceTop: 0x1c4a8a,
    areaFill: 0x3ecf8e,
    altura: 0xc084fc,
    volumeFill: 0x3b82f6,
    netFaceA: 0x3b82f6,
    netFaceB: 0x60a5fa,
    ground: 0x14294d,
  };

  const POLY_NAMES = {
    3: "Triângulo", 4: "Quadrilátero", 5: "Pentágono", 6: "Hexágono",
    7: "Heptágono", 8: "Octógono", 9: "Eneágono", 10: "Decágono",
    11: "Undecágono", 12: "Dodecágono", 13: "Tridecágono", 14: "Tetradecágono"
  };

  const R = 2.1;
  const BOB_AMPLITUDE = 0.14;
  const BOB_SPEED = 0.9;
  // =====================================================================================
  // ===== MATEMÁTICA PURA (início) =====
  // Sem THREE e sem DOM: só números e textos. Testada em node por revisao/testes-geometria/,
  // que extrai este bloco (entre os marcadores "início" e "fim") e o executa de verdade.
  // =====================================================================================
  const Lab = window.Lab;
  // Formatação pt-BR de tudo que o aluno vê (vírgula decimal, sinal "−", nunca "−0").
  // Fase 4b (qualquer número nos controles): um valor pequeno de verdade (ex.: 0,0001) ganha as casas
  // necessárias para 3 algarismos significativos, em vez de virar "0,00"; um valor enorme fica com no
  // máximo 15 algarismos (os seguintes seriam ruído do computador). Resto de conta menor que
  // 10⁻¹² × o tamanho da figura (FX.escala) é ruído e aparece como 0.
  const FX = { escala: 1 };
  function fx(n, casas, op) {
    op = op || {};
    const milhar = op.milhar !== undefined ? op.milhar : true;
    if (!isFinite(n)) return Lab.fmt(n, casas);
    const a = Math.abs(n);
    if (a < 1e-12 * Math.max(1, FX.escala)) return Lab.fmt(0, casas, { enxuto: op.enxuto, milhar });
    if (a < 0.5 * Math.pow(10, -casas)) {
      const c = Math.min(14, Math.ceil(-Math.log10(a)) + 2);
      return Lab.fmt(n, c, { enxuto: true, milhar });
    }
    const dig = Math.floor(Math.log10(a)) + 1;
    if (dig > 15) return Lab.fmt(Number(n.toPrecision(15)), 0, { milhar });
    return Lab.fmt(n, Math.min(casas, Math.max(0, 15 - dig)), { enxuto: op.enxuto, milhar });
  }
  const f2 = (n) => fx(n, 2);
  const f1 = (n) => fx(n, 1);
  const f3 = (n) => fx(n, 3);
  // número digitado mostrado como foi digitado (até 6 casas, sem zeros finais): 3,14159; 2,5; 1.000.000
  const fe = (n) => fx(n, 6, { enxuto: true });
  // ângulos sem ponto de milhar até 9999° (1080°); a partir de 10.000° com ponto (179.999.640°)
  const g1 = (n) => fx(n, 1, { milhar: Math.abs(n) >= 10000 }) + '°';
  const g0 = (n) => fx(n, 0, { milhar: Math.abs(n) >= 10000 }) + '°';

  const FLOAT_HEIGHT = 1.7;
  const CAMERA_DEFAULT = { x: 7.4, y: 6.6, z: 9.2 };
  // Círculo trigonométrico: o eixo do seno é desenhado no sentido −z do mundo. Na vista padrão
  // (câmera na frente, acima), −z fica "para cima" na tela, então θ cresce no sentido anti-horário.
  const TRIG_Z_SIGN = -1;
  const EPS = 1e-9;

  function dist(a, b) { return Math.hypot(b.x - a.x, b.z - a.z); }

  function centerPoints(pts) {
    let cx = 0, cz = 0;
    pts.forEach(p => { cx += p.x; cz += p.z; });
    cx /= pts.length; cz /= pts.length;
    return pts.map(p => ({ x: p.x - cx, z: p.z - cz }));
  }

  function polygonRadius(pts) {
    let m = 0;
    pts.forEach(p => { m = Math.max(m, Math.hypot(p.x, p.z)); });
    return m;
  }

  // Área com sinal (fórmula de Gauss, "das coordenadas"): > 0 se os vértices giram no sentido
  // anti-horário no plano (x, z).
  function signedArea(pts) {
    let sum = 0;
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const p1 = pts[i], p2 = pts[(i + 1) % n];
      sum += p1.x * p2.z - p2.x * p1.z;
    }
    return sum / 2;
  }
  function shoelaceArea(pts) { return Math.abs(signedArea(pts)); }

  function perimeterOf(pts) {
    let s = 0;
    const n = pts.length;
    for (let i = 0; i < n; i++) s += dist(pts[i], pts[(i + 1) % n]);
    return s;
  }

  // Ângulo (0° a 180°) entre p→prev e p→next. Serve para TRIÂNGULOS (nunca passam de 180°);
  // para polígonos quaisquer use polygonAngles.
  function angleBetweenDeg(prev, p, next) {
    const v1 = { x: prev.x - p.x, z: prev.z - p.z };
    const v2 = { x: next.x - p.x, z: next.z - p.z };
    const len1 = Math.hypot(v1.x, v1.z), len2 = Math.hypot(v2.x, v2.z);
    if (len1 < EPS || len2 < EPS) return 0;
    const cosA = Math.max(-1, Math.min(1, (v1.x * v2.x + v1.z * v2.z) / (len1 * len2)));
    return Math.acos(cosA) * 180 / Math.PI;
  }

  function orient2(a, b, c) { return (b.x - a.x) * (c.z - a.z) - (b.z - a.z) * (c.x - a.x); }
  function onSegment(a, b, p) {
    return Math.min(a.x, b.x) - EPS <= p.x && p.x <= Math.max(a.x, b.x) + EPS &&
           Math.min(a.z, b.z) - EPS <= p.z && p.z <= Math.max(a.z, b.z) + EPS;
  }
  // Os segmentos p1p2 e p3p4 se tocam (cruzamento ou sobreposição)?
  function segmentsTouch(p1, p2, p3, p4) {
    const d1 = orient2(p3, p4, p1), d2 = orient2(p3, p4, p2), d3 = orient2(p1, p2, p3), d4 = orient2(p1, p2, p4);
    const s = (v) => (Math.abs(v) < 1e-12 ? 0 : Math.sign(v));
    if (s(d1) * s(d2) < 0 && s(d3) * s(d4) < 0) return true;
    if (s(d1) === 0 && onSegment(p3, p4, p1)) return true;
    if (s(d2) === 0 && onSegment(p3, p4, p2)) return true;
    if (s(d3) === 0 && onSegment(p1, p2, p3)) return true;
    if (s(d4) === 0 && onSegment(p1, p2, p4)) return true;
    return false;
  }
  // Polígono simples = os lados só se encontram nos vértices vizinhos (não é "cruzado").
  function isSimplePolygon(pts) {
    const n = pts.length;
    if (n < 3) return false;
    for (let i = 0; i < n; i++) if (dist(pts[i], pts[(i + 1) % n]) < 1e-6) return false;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      for (let j = i + 1; j < n; j++) {
        if (j === i || (j + 1) % n === i || (i + 1) % n === j) continue; // lados vizinhos
        if (segmentsTouch(a, b, pts[j], pts[(j + 1) % n])) return false;
      }
    }
    return Math.abs(signedArea(pts)) > 1e-9;
  }

  // Ângulos de um polígono simples, côncavo ou convexo, considerando o sentido do contorno.
  //   interior[i]: ângulo interno no vértice i (pode passar de 180° num vértice côncavo)
  //   exterior[i]: 180° − interior[i] (o quanto o contorno "vira"; negativo num vértice côncavo)
  // Para polígono simples: soma dos internos = (n − 2)·180° e soma dos externos = 360°.
  function polygonAngles(pts) {
    const n = pts.length;
    const sgn = signedArea(pts) >= 0 ? 1 : -1;
    const interior = [], exterior = [];
    for (let i = 0; i < n; i++) {
      const prev = pts[(i - 1 + n) % n], p = pts[i], next = pts[(i + 1) % n];
      const e1 = { x: p.x - prev.x, z: p.z - prev.z };
      const e2 = { x: next.x - p.x, z: next.z - p.z };
      const turn = Math.atan2(e1.x * e2.z - e1.z * e2.x, e1.x * e2.x + e1.z * e2.z) * 180 / Math.PI;
      exterior.push(sgn * turn);
      interior.push(180 - sgn * turn);
    }
    const simple = isSimplePolygon(pts);
    const reflex = interior.map((a, i) => (a > 180 + 1e-9 ? i : -1)).filter(i => i >= 0);
    return { interior, exterior, orient: sgn, simple, convex: simple && reflex.length === 0, reflex };
  }

  function footOfPerpendicular(point, lineA, lineB) {
    const dx = lineB.x - lineA.x, dz = lineB.z - lineA.z;
    const len2 = dx * dx + dz * dz;
    if (len2 < 1e-12) return { x: lineA.x, z: lineA.z };
    const t = ((point.x - lineA.x) * dx + (point.z - lineA.z) * dz) / len2;
    return { x: lineA.x + t * dx, z: lineA.z + t * dz };
  }

  function shortestDelta(a1, a2) {
    let d = a2 - a1;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  // ---------- Triângulos ----------
  // Desigualdade triangular: cada lado menor que a soma dos outros dois. Com lados múltiplos de 0,1
  // a conta é feita em inteiros (exata: 5 + 5 = 10 não forma triângulo); senão, tolerância relativa.
  // nomes: como os lados se chamam no painel (padrão AB, BC, CA; a Trigonometria usa c, a, b).
  // `lado` = índice do lado comprido demais; `reason` explica com os números do professor.
  function buildTriangleFromSides(ab, bc, ca, nomes) {
    const N = nomes || ['AB', 'BC', 'CA'];
    const s = [ab, bc, ca];
    let maior;
    if (s.every(isTenths)) { const t = s.map(v => Math.round(v * 10)); maior = (i, j, k) => t[i] + t[j] > t[k]; }
    else maior = (i, j, k) => s[i] + s[j] > s[k] * (1 + 1e-12);
    const falha = !maior(0, 1, 2) ? [0, 1, 2] : !maior(1, 2, 0) ? [1, 2, 0] : !maior(2, 0, 1) ? [2, 0, 1] : null;
    if (falha) {
      const [i, j, k] = falha;
      const reason = `${N[i]} + ${N[j]} = ${fe(s[i])} + ${fe(s[j])} = ${fe(s[i] + s[j])} não é maior que ${N[k]} = ${fe(s[k])}.`;
      return { pts: null, ok: false, reason, lado: k };
    }
    const A = { x: 0, z: 0 };
    const B = { x: ab, z: 0 };
    const cosA = Math.max(-1, Math.min(1, (ab * ab + ca * ca - bc * bc) / (2 * ab * ca)));
    const angA = Math.acos(cosA);
    const C = { x: ca * Math.cos(angA), z: ca * Math.sin(angA) };
    return { pts: centerPoints([A, B, C]), ok: true, reason: null };
  }

  function isTenths(v) { return Math.abs(v * 10 - Math.round(v * 10)) < 1e-7; }

  // Classificação EXATA pelos lados digitados/escolhidos (múltiplos de 0,1 → conta em inteiros).
  // Retângulo só quando a² + b² = c² de verdade (ex.: 3, 4, 5 e 6, 8, 10); 5, 5, 7 é acutângulo
  // (7² = 49 < 5² + 5² = 50), embora pareça retângulo.
  function classifyTriangleBySides(ab, bc, ca) {
    let s = [ab, bc, ca], eqTest, rightTest;
    if (s.every(isTenths)) {
      const t = s.map(v => Math.round(v * 10));
      eqTest = (i, j) => t[i] === t[j];
      const [x, y, z] = [...t].sort((p, q) => p - q);
      rightTest = x * x + y * y - z * z;
    } else {
      eqTest = (i, j) => Math.abs(s[i] - s[j]) <= 1e-9 * Math.max(s[i], s[j]);
      const [x, y, z] = [...s].sort((p, q) => p - q);
      const d = x * x + y * y - z * z;
      rightTest = Math.abs(d) <= 1e-9 * z * z ? 0 : d;
    }
    const nEq = (eqTest(0, 1) ? 1 : 0) + (eqTest(1, 2) ? 1 : 0) + (eqTest(0, 2) ? 1 : 0);
    const sideClass = nEq === 3 ? 'Equilátero' : nEq >= 1 ? 'Isósceles' : 'Escaleno';
    const angClass = rightTest === 0 ? 'Retângulo' : rightTest < 0 ? 'Obtusângulo' : 'Acutângulo';
    return { sideClass, angClass };
  }

  // Classificação de triângulo ARRASTADO (vértices livres): tolerância pequena e coerente com o
  // que a tela mostra — lados "iguais" quando aparecem iguais com 2 casas; reto a até 0,05°.
  function classifyTriangleByPoints(pts) {
    const d = [dist(pts[0], pts[1]), dist(pts[1], pts[2]), dist(pts[2], pts[0])];
    const ang = [angleBetweenDeg(pts[2], pts[0], pts[1]), angleBetweenDeg(pts[0], pts[1], pts[2]), angleBetweenDeg(pts[1], pts[2], pts[0])];
    const same = (i, j) => Lab.fmt(d[i], 2) === Lab.fmt(d[j], 2);
    const nEq = (same(0, 1) ? 1 : 0) + (same(1, 2) ? 1 : 0) + (same(0, 2) ? 1 : 0);
    const sideClass = nEq === 3 ? 'Equilátero' : nEq >= 1 ? 'Isósceles' : 'Escaleno';
    const maxAng = Math.max(...ang);
    const angClass = Math.abs(maxAng - 90) <= 0.05 ? 'Retângulo' : maxAng > 90 ? 'Obtusângulo' : 'Acutângulo';
    return { sideClass, angClass, sides: d, angles: ang };
  }

  // ---------- Quadriláteros ----------
  const QUAD_DESC = {
    quadrado: 'O quadrado tem 4 lados iguais e 4 ângulos retos (90°). É ao mesmo tempo um retângulo e um losango.',
    retangulo: 'O retângulo tem lados opostos iguais e paralelos, e 4 ângulos retos (90°).',
    losango: 'O losango tem 4 lados iguais, lados opostos paralelos, e as diagonais se cruzam formando ângulo de 90°.',
    paralelogramo: 'O paralelogramo tem dois pares de lados opostos paralelos e iguais; os ângulos opostos também são iguais.',
    trapezio: 'O trapézio tem apenas um par de lados paralelos (as bases). É classificado conforme os lados não paralelos. ',
    trapRet: 'Retângulo: um dos lados não paralelos é perpendicular às bases, formando dois ângulos retos (90°).',
    trapIso: 'Isósceles: os dois lados não paralelos (laterais) têm o mesmo comprimento, e os ângulos da base maior são iguais entre si.',
    trapEsc: 'Escaleno: os dois lados não paralelos têm comprimentos diferentes e nenhum ângulo é reto.',
    generico: 'Este quadrilátero não tem nenhum par de lados opostos paralelos, então não se encaixa nos tipos clássicos (quadrado, retângulo, losango, paralelogramo ou trapézio). Mesmo assim, a soma dos ângulos internos continua sendo 360°.',
    concavo: 'Este quadrilátero é côncavo (um ângulo interno passa de 180°). Não é paralelogramo nem trapézio, mas a soma dos ângulos internos continua sendo 360°.'
  };
  function quadResult(type, extra) {
    const labels = { quadrado: 'Quadrado', retangulo: 'Retângulo', losango: 'Losango', paralelogramo: 'Paralelogramo', trapezio: 'Trapézio', generico: 'Quadrilátero', cruzado: 'Quadrilátero cruzado' };
    const r = Object.assign({ type, label: labels[type], badge: labels[type], description: QUAD_DESC[type] || '', note: '' }, extra || {});
    if (type === 'trapezio' && r.trapLabel) {
      r.badge = 'Trapézio ' + r.trapLabel;
      r.description = QUAD_DESC.trapezio + ({ 'Retângulo': QUAD_DESC.trapRet, 'Isósceles': QUAD_DESC.trapIso, 'Escaleno': QUAD_DESC.trapEsc })[r.trapLabel];
    }
    if (r.note) r.description += ' ' + r.note;
    return r;
  }

  // Sem arrasto: a figura é a que o professor escolheu, com as medidas dos controles (exatas).
  // Casos especiais (retângulo com base = altura etc.) ganham uma nota, sem trocar o nome.
  function classifyQuadParam(q) {
    // medidas iguais de verdade (o professor pode digitar 3,04 e 3: não são iguais)
    const igual = (u, v) => Math.abs(u - v) <= 1e-9 * Math.max(Math.abs(u), Math.abs(v), 1e-12);
    if (q.type === 'quadrado') return quadResult('quadrado');
    if (q.type === 'retangulo') return quadResult('retangulo', { note: igual(q.base, q.altura) ? 'Com base igual à altura, este retângulo também é um quadrado.' : '' });
    if (q.type === 'losango') return quadResult('losango', { note: igual(q.D, q.d) ? 'Com as duas diagonais iguais, este losango também é um quadrado.' : '' });
    if (q.type === 'paralelogramo') {
      let note = '';
      if (igual(q.angulo, 90)) note = igual(q.base, q.lado) ? 'Com ângulo de 90° e lados iguais, este paralelogramo também é um quadrado.' : 'Com ângulo de 90°, este paralelogramo também é um retângulo.';
      else if (igual(q.base, q.lado)) note = 'Com os lados iguais, este paralelogramo também é um losango.';
      return quadResult('paralelogramo', { note });
    }
    // trapézio
    let trapLabel = 'Escaleno';
    if (q.trapTipo === 'isosceles') trapLabel = 'Isósceles';
    else if (q.trapTipo === 'retangulo') trapLabel = 'Retângulo';
    else {
      const t = q.offset || 0;
      if (Math.abs(t) < 1e-9 || Math.abs(t - 1) < 1e-9) trapLabel = 'Retângulo';
      else if (Math.abs(t - 0.5) < 1e-9) trapLabel = 'Isósceles';
    }
    return quadResult('trapezio', { trapLabel, parallelPair: 'AB_CD' });
  }

  // Com arrasto: classifica pelos pontos reais, com tolerância pequena (0,5° e 0,5% nos lados).
  function classifyQuadrilateral(pts, angTol, sideRelTol) {
    angTol = angTol === undefined ? 0.5 : angTol;
    sideRelTol = sideRelTol === undefined ? 0.005 : sideRelTol;
    const [A, B, C, D] = pts;
    const angInfo = polygonAngles(pts);
    if (!angInfo.simple) return quadResult('cruzado', { description: 'Os lados se cruzam: isto não é um polígono simples, por isso não tem ângulos internos nem soma de ângulos definidos.' });
    if (!angInfo.convex) return quadResult('generico', { description: QUAD_DESC.concavo });
    const sAB = dist(A, B), sBC = dist(B, C), sCD = dist(C, D), sDA = dist(D, A);
    const avgSide = (sAB + sBC + sCD + sDA) / 4;
    const sideTol = avgSide * sideRelTol;
    const vec = (p1, p2) => ({ x: p2.x - p1.x, z: p2.z - p1.z });
    const angleMod180 = (v) => { const a = Math.atan2(v.z, v.x) * 180 / Math.PI; return ((a % 180) + 180) % 180; };
    const parallel = (v1, v2) => { let d = Math.abs(angleMod180(v1) - angleMod180(v2)); d = Math.min(d, 180 - d); return d < angTol; };
    const isRight = (a) => Math.abs(a - 90) < angTol;
    const parAB_CD = parallel(vec(A, B), vec(C, D));
    const parBC_DA = parallel(vec(B, C), vec(D, A));
    const [angA, angB, angC, angD] = angInfo.interior;

    if (parAB_CD && parBC_DA) {
      const allSidesEqual = Math.abs(sAB - sBC) < sideTol && Math.abs(sBC - sCD) < sideTol && Math.abs(sCD - sDA) < sideTol;
      const allRight = isRight(angA) && isRight(angB) && isRight(angC) && isRight(angD);
      if (allSidesEqual && allRight) return quadResult('quadrado', { parallelPair: 'both' });
      if (allRight) return quadResult('retangulo', { parallelPair: 'both' });
      if (allSidesEqual) return quadResult('losango', { parallelPair: 'both' });
      return quadResult('paralelogramo', { parallelPair: 'both' });
    }
    if (parAB_CD !== parBC_DA) {
      let lateral1, lateral2, baseAng1, baseAng2;
      if (parAB_CD) { lateral1 = sDA; lateral2 = sBC; baseAng1 = angA; baseAng2 = angB; }
      else { lateral1 = sAB; lateral2 = sCD; baseAng1 = angB; baseAng2 = angC; }
      let trapLabel;
      if (isRight(baseAng1) || isRight(baseAng2)) trapLabel = 'Retângulo';
      else if (Math.abs(lateral1 - lateral2) < sideTol) trapLabel = 'Isósceles';
      else trapLabel = 'Escaleno';
      return quadResult('trapezio', { trapLabel, parallelPair: parAB_CD ? 'AB_CD' : 'BC_DA' });
    }
    return quadResult('generico');
  }

  // ---------- Sólidos ----------
  // Faces com os vértices em sentido anti-horário vistos DE FORA (normal para fora). Isso é o que
  // permite somar volumes com sinal e obter o volume certo mesmo com um vértice arrastado.
  function polyhedronDef(type, p) {
    const BOX_FACES = [[0,1,5,4],[3,7,6,2],[4,5,6,7],[1,0,3,2],[5,1,2,6],[0,4,7,3]];
    const BOX_EDGES = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    if (type === 'cubo' || type === 'paralelepipedo') {
      const hx = (type === 'cubo' ? p.lado : p.comprimento) / 2;
      const hy = (type === 'cubo' ? p.lado : p.altura) / 2;
      const hz = (type === 'cubo' ? p.lado : p.largura) / 2;
      const v = [
        {x:-hx,y:-hy,z:-hz},{x:hx,y:-hy,z:-hz},{x:hx,y:hy,z:-hz},{x:-hx,y:hy,z:-hz},
        {x:-hx,y:-hy,z:hz},{x:hx,y:-hy,z:hz},{x:hx,y:hy,z:hz},{x:-hx,y:hy,z:hz}
      ];
      return { vertices: v, faces: BOX_FACES, edges: BOX_EDGES };
    }
    if (type === 'prisma') {
      const r = p.lado / Math.sqrt(3), halfH = p.altura / 2;
      const angs = [0, 1, 2].map(i => -Math.PI / 2 + i * (2 * Math.PI / 3));
      const v = [];
      angs.forEach(a => v.push({ x: r * Math.cos(a), y: -halfH, z: r * Math.sin(a) }));
      angs.forEach(a => v.push({ x: r * Math.cos(a), y: halfH, z: r * Math.sin(a) }));
      return { vertices: v,
        faces: [[0,1,2],[3,5,4],[0,3,4,1],[1,4,5,2],[2,5,3,0]],
        edges: [[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[0,3],[1,4],[2,5]] };
    }
    if (type === 'piramide') {
      const half = p.lado / 2, halfH = p.altura / 2;
      const v = [
        {x:-half,y:-halfH,z:-half},{x:half,y:-halfH,z:-half},{x:half,y:-halfH,z:half},{x:-half,y:-halfH,z:half},
        {x:0,y:halfH,z:0}
      ];
      return { vertices: v,
        faces: [[0,1,2,3],[0,4,1],[1,4,2],[2,4,3],[3,4,0]],
        edges: [[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]] };
    }
    if (type === 'troncoPiramide') {
      const halfB = p.lMaior / 2, halfT = p.lMenor / 2, halfH = p.altura / 2;
      const v = [
        {x:-halfB,y:-halfH,z:-halfB},{x:halfB,y:-halfH,z:-halfB},{x:halfB,y:-halfH,z:halfB},{x:-halfB,y:-halfH,z:halfB},
        {x:-halfT,y:halfH,z:-halfT},{x:halfT,y:halfH,z:-halfT},{x:halfT,y:halfH,z:halfT},{x:-halfT,y:halfH,z:halfT}
      ];
      return { vertices: v,
        faces: [[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]],
        edges: [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]] };
    }
    return null;
  }

  function triangleArea3D(a, b, c) {
    const abx = b.x - a.x, aby = b.y - a.y, abz = b.z - a.z;
    const acx = c.x - a.x, acy = c.y - a.y, acz = c.z - a.z;
    const cx = aby * acz - abz * acy, cy = abz * acx - abx * acz, cz = abx * acy - aby * acx;
    return 0.5 * Math.sqrt(cx * cx + cy * cy + cz * cz);
  }
  function triangleSignedVolume(a, b, c) {
    return (a.x * (b.y * c.z - b.z * c.y) + a.y * (b.z * c.x - b.x * c.z) + a.z * (b.x * c.y - b.y * c.x)) / 6;
  }
  // Volume (teorema da divergência) e área de QUALQUER malha fechada com faces bem orientadas.
  function computeMeshVolumeAndArea(vertices, faces) {
    let vol = 0, area = 0;
    faces.forEach(face => {
      for (let i = 1; i < face.length - 1; i++) {
        const a = vertices[face[0]], b = vertices[face[i]], c = vertices[face[i + 1]];
        vol += triangleSignedVolume(a, b, c);
        area += triangleArea3D(a, b, c);
      }
    });
    return { volume: Math.abs(vol), surface: area };
  }

  // Área lateral de um cone (reto ou oblíquo) por soma numérica fina (720 fatias).
  function coneLateralArea(apex, r, baseY, N) {
    N = N || 720;
    let lateral = 0;
    let prev = { x: r, y: baseY, z: 0 };
    for (let i = 1; i <= N; i++) {
      const a = (i / N) * Math.PI * 2;
      const cur = { x: r * Math.cos(a), y: baseY, z: r * Math.sin(a) };
      lateral += triangleArea3D(apex, prev, cur);
      prev = cur;
    }
    return lateral;
  }

  const VOLUME_TYPE_NAMES = { cubo: 'Cubo', paralelepipedo: 'Paralelepípedo', prisma: 'Prisma triangular', piramide: 'Pirâmide de base quadrada', cilindro: 'Cilindro', cone: 'Cone', esfera: 'Esfera', troncoCone: 'Tronco de cone', troncoPiramide: 'Tronco de pirâmide' };

  // Fórmulas de volume e área da superfície, com os números substituídos.
  function computeVolumeInfo(type, p) {
    let volume = 0, surface = 0, formulaHTML = '';
    const displayName = VOLUME_TYPE_NAMES[type] || type;
    if (type === 'cubo') {
      const a = p.lado;
      volume = a * a * a; surface = 6 * a * a;
      formulaHTML = `Volume = aresta³<br>Volume = ${f2(a)}³ = <b>${f2(volume)}</b>`;
    } else if (type === 'paralelepipedo') {
      const c = p.comprimento, l = p.largura, h = p.altura;
      volume = c * l * h; surface = 2 * (c * l + l * h + h * c);
      formulaHTML = `Volume = comprimento × largura × altura<br>Volume = ${f2(c)} × ${f2(l)} × ${f2(h)} = <b>${f2(volume)}</b>`;
    } else if (type === 'prisma') {
      const L = p.lado, H = p.altura;
      const areaBase = (Math.sqrt(3) / 4) * L * L;
      volume = areaBase * H; surface = 2 * areaBase + 3 * L * H;
      formulaHTML = `Volume = Área da base × altura<br>Área da base = (√3 ÷ 4) × ${f2(L)}² ≈ ${f2(areaBase)}<br>Volume ≈ ${f2(areaBase)} × ${f2(H)} ≈ <b>${f2(volume)}</b>`;
    } else if (type === 'piramide') {
      const L = p.lado, H = p.altura;
      const areaBase = L * L;
      volume = (areaBase * H) / 3;
      const slant = Math.sqrt(H * H + (L / 2) * (L / 2));
      surface = areaBase + 2 * L * slant;
      formulaHTML = `Volume = (Área da base × altura) ÷ 3<br>Volume = (${f2(areaBase)} × ${f2(H)}) ÷ 3 = <b>${f2(volume)}</b>`;
    } else if (type === 'cilindro') {
      const r = p.raio, h = p.altura;
      volume = Math.PI * r * r * h; surface = 2 * Math.PI * r * r + 2 * Math.PI * r * h;
      formulaHTML = `Volume = π × raio² × altura<br>Volume = π × ${f2(r)}² × ${f2(h)} ≈ <b>${f2(volume)}</b>`;
    } else if (type === 'cone') {
      const r = p.raio, h = p.altura;
      volume = (Math.PI * r * r * h) / 3;
      const slant = Math.sqrt(r * r + h * h);
      surface = Math.PI * r * r + Math.PI * r * slant;
      formulaHTML = `Volume = (π × raio² × altura) ÷ 3<br>Volume = (π × ${f2(r)}² × ${f2(h)}) ÷ 3 ≈ <b>${f2(volume)}</b>`;
    } else if (type === 'esfera') {
      const r = p.raio;
      volume = (4 / 3) * Math.PI * r * r * r; surface = 4 * Math.PI * r * r;
      formulaHTML = `Volume = (4 ÷ 3) × π × raio³<br>Volume = (4 ÷ 3) × π × ${f2(r)}³ ≈ <b>${f2(volume)}</b>`;
    } else if (type === 'troncoCone') {
      const R = p.rMaior, r = p.rMenor, h = p.altura;
      volume = (Math.PI * h / 3) * (R * R + R * r + r * r);
      const slant = Math.sqrt((R - r) * (R - r) + h * h);
      surface = Math.PI * (R + r) * slant + Math.PI * R * R + Math.PI * r * r;
      formulaHTML = `Volume = (π × altura ÷ 3) × (R² + R × r + r²)<br>Volume = (π × ${f2(h)} ÷ 3) × (${f2(R)}² + ${f2(R)} × ${f2(r)} + ${f2(r)}²) ≈ <b>${f2(volume)}</b>`;
    } else if (type === 'troncoPiramide') {
      const L = p.lMaior, l = p.lMenor, h = p.altura;
      const A1 = L * L, A2 = l * l;
      volume = (h / 3) * (A1 + A2 + Math.sqrt(A1 * A2));
      const slant = Math.sqrt(h * h + ((L - l) / 2) * ((L - l) / 2));
      surface = A1 + A2 + 2 * (L + l) * slant;
      formulaHTML = `Volume = (altura ÷ 3) × (A₁ + A₂ + √(A₁ × A₂))<br>A₁ = ${f2(A1)}, A₂ = ${f2(A2)}<br>Volume = (${f2(h)} ÷ 3) × (${f2(A1)} + ${f2(A2)} + √(${f2(A1)} × ${f2(A2)})) = <b>${f2(volume)}</b>`;
    }
    return { volume, surface, formulaHTML, displayName };
  }

  // Volume/área de um sólido com vértice arrastado (deformação guardada na própria instância).
  function computeVolumeInfoOverride(type, p, override) {
    if (!override) return null;
    if (type === 'cone' && override[0]) {
      const apex = override[0];
      const halfH = p.altura / 2, r = p.raio;
      const h = Math.abs(apex.y - (-halfH));
      const volume = (Math.PI * r * r * h) / 3;
      const surface = coneLateralArea(apex, r, -halfH) + Math.PI * r * r;
      return { volume, surface, displayName: 'Cone',
        formulaHTML: `Cone oblíquo (vértice arrastado) — o volume só depende da altura perpendicular à base:<br>Volume = (π × raio² × altura) ÷ 3 = (π × ${f2(r)}² × ${f2(h)}) ÷ 3 ≈ <b>${f2(volume)}</b>` };
    }
    const def = polyhedronDef(type, p);
    if (def && override.length === def.vertices.length) {
      const { volume, surface } = computeMeshVolumeAndArea(override, def.faces);
      return { volume, surface, displayName: VOLUME_TYPE_NAMES[type],
        formulaHTML: `Sólido deformado (vértice arrastado) — volume calculado a partir das faces reais do sólido ≈ <b>${f2(volume)}</b>` };
    }
    return null;
  }

  // ---------- Planificação do cone e do tronco de cone ----------
  // Setor circular com vértice na origem, centrado na direção −z.
  //   g = geratriz do tronco; L = geratriz do cone inteiro; ℓ = geratriz do cone retirado.
  //   L = R·g/(R − r), ℓ = r·g/(R − r), ângulo do setor θ = 2πR/L = 2π(R − r)/g.
  function frustumNetLayout(R, r, h, gap) {
    const g = Math.sqrt((R - r) * (R - r) + h * h);
    const Lout = R * g / (R - r);
    const Lin = Lout - g;                 // = r·g/(R − r)
    const theta = 2 * Math.PI * (R - r) / g;
    const startAngle = -Math.PI / 2 - theta / 2;
    const big = { x: 0, z: -(Lout + gap + R), r: R };   // encostada no arco de fora
    // Base menor: encostada no arco de dentro, do lado do vértice (região que foi retirada).
    let small = { x: 0, z: -(Lin - gap - r), r: r };
    let detached = false;
    if (circleHitsAnnulus(small, Lin, Lout, startAngle, theta)) {
      // Não cabe ali: fica ao lado do desenho, sem encostar em nada.
      small = { x: Lout + 2 * gap + r, z: -(Lin + Lout) / 2, r: r };
      detached = true;
    }
    return { g, Lout, Lin, theta, startAngle, big, small, detached };
  }
  function coneNetLayout(r, h, gap) {
    const g = Math.sqrt(r * r + h * h);
    const theta = 2 * Math.PI * r / g;
    return { g, theta, startAngle: -Math.PI / 2 - theta / 2, big: { x: 0, z: -(g + gap + r), r } };
  }
  function angleInSector(a, start, theta) {
    let d = (a - start) % (2 * Math.PI);
    if (d < 0) d += 2 * Math.PI;
    return d <= theta + 1e-12;
  }
  // O disco toca a coroa (raios Lin..Lout, ângulos start..start+θ)?
  function circleHitsAnnulus(c, Lin, Lout, start, theta) {
    const dc = Math.hypot(c.x, c.z);
    if (dc + c.r < Lin - 1e-9) return false;          // todo o disco está mais perto do vértice
    if (dc - c.r > Lout + 1e-9) return false;         // todo o disco está mais longe
    for (let i = 0; i <= 360; i++) {
      const a = (i / 360) * Math.PI * 2;
      for (const k of [1, 0.5, 0]) {
        const x = c.x + k * c.r * Math.cos(a), z = c.z + k * c.r * Math.sin(a);
        const rho = Math.hypot(x, z);
        if (rho >= Lin - 1e-9 && rho <= Lout + 1e-9 && angleInSector(Math.atan2(z, x), start, theta)) return true;
      }
    }
    return false;
  }

  // ---------- Pitágoras e relações métricas (a = hipotenusa; b, c = catetos) ----------
  function simplifySqrt(M) { // M inteiro ≥ 1 → √M = k·√r
    let k = 1, r = M;
    for (let f = 2; f * f <= r; f++) while (r % (f * f) === 0) { r /= f * f; k *= f; }
    return { k, r };
  }
  // Texto "a = √(b² + c²) = ..." com a forma exata quando der.
  function hypotenuseText(b, c) {
    const a = Math.sqrt(b * b + c * c);
    if (isTenths(b) && isTenths(c)) {
      const B = Math.round(b * 10), C = Math.round(c * 10);
      const N = B * B + C * C;                 // a² = N / 100
      const rootN = Math.round(Math.sqrt(N));
      const rad = Lab.fmtE(N / 100, 2);
      if (rootN * rootN === N) return { a, exact: true, text: `a = √${rad} = ${Lab.fmtE(rootN / 10, 2)}` };
      if (N % 100 === 0) {
        const M = N / 100, { k, r } = simplifySqrt(M);
        const ms = (x) => (x >= 10000 ? Lab.fmt(x, 0) : String(x)); // √1250, mas √1.250.000
        const simpM = k > 1 ? ` = ${r === 1 ? ms(k) : ms(k) + '√' + ms(r)}` : '';
        return { a, exact: false, text: `a = √${ms(M)}${simpM} ≈ ${f2(a)}` };
      }
      return { a, exact: false, text: `a = √${rad} ≈ ${f2(a)}` };
    }
    return { a, exact: false, text: `a = √${f2(b * b + c * c)} ≈ ${f2(a)}` };
  }

  // Ângulo reto em A (origem); B = (c, 0) no eixo x; C = (0, b) no eixo z.
  // H = pé da altura relativa à hipotenusa BC. m = BH (projeção do cateto c = AB),
  // n = HC (projeção do cateto b = AC). Relações: b² = a·n, c² = a·m, h² = m·n, a·h = b·c.
  function relacoesMetricas(b, c) {
    const A = { x: 0, z: 0 }, B = { x: c, z: 0 }, C = { x: 0, z: b };
    const H = footOfPerpendicular(A, B, C);
    return { A, B, C, H, a: dist(B, C), h: dist(A, H), m: dist(B, H), n: dist(H, C) };
  }

  // ---------- Câmera e alvos de toque ----------
  // Distância da câmera para a figura caber: em retrato (largura < altura) afasta na proporção.
  function cameraDistanceFor(aspect, baseDist) { return baseDist / Math.min(1, Math.max(aspect, 0.2)); }
  // Raio (em unidades do mundo) que aparece com `px` pixels na tela, a uma distância `d`.
  function worldRadiusForPixels(px, d, fovDeg, viewportHeightPx) {
    return px * 2 * d * Math.tan((fovDeg * Math.PI / 180) / 2) / Math.max(1, viewportHeightPx);
  }

  // ---------- Fase 4b: qualquer número nos controles ----------
  // Lê o que o professor digitou: vírgula ou ponto decimal ("2,5" = "2.5"), sinal − ou -, "+" na
  // frente, ponto de milhar com vírgula ou com mais de um ponto ("1.234,5"; "1.000.000"), "°" no fim.
  // Um só ponto sem vírgula é decimal ("1.5" = 1,5). Texto que não é número → NaN.
  function lerNumero(txt) {
    let s = String(txt == null ? '' : txt).trim().replace(/[\s\u00a0\u202f]/g, '')
      .replace(/[\u2212\u2012\u2013\u2014]/g, '-').replace(/°$/, '').replace(/^\+/, '');
    if (!s) return NaN;
    if (s.indexOf(',') >= 0) { if (s.indexOf('.') >= 0 && !/^-?\d{1,3}(\.\d{3})+,/.test(s)) return NaN; s = s.replace(/\./g, '').replace(',', '.'); }
    else if ((s.match(/\./g) || []).length > 1) { if (!/^-?\d{1,3}(\.\d{3})+$/.test(s)) return NaN; s = s.replace(/\./g, ''); }
    if (!/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
    return Number(s);
  }
  // Limites das grandezas digitadas e teto de desenho (documentados no relatório da Fase 4b):
  //  - medidas de 0,0001 a 1.000.000: acima disso um volume passaria de 18 algarismos (4/3·π·r³)
  //    e deixaria de caber no painel; abaixo, os resultados viram só zeros e ruído;
  //  - número de lados: inteiro de 3 a 1.000.000 (as contas valem para todos); o DESENHO vai até
  //    POLY_CAP lados (com 60 lados o polígono já parece um círculo; acima disso só pesaria no celular).
  const MEDIDA_MIN = 1e-4, MEDIDA_MAX = 1e6, LADOS_MAX = 1e6, POLY_CAP = 60;
  const ANGULO_MAX = 1e6, DESLOC_MAX = 1000;
  // Valor fora do que a figura aceita → texto curto do porquê (ou null se vale). `nome`: rótulo do controle.
  function validarValor(tipo, v, nome) {
    if (!isFinite(v)) return 'Digite um número (por exemplo 2,5).';
    const grau = (x) => fe(x) + '°';
    if (tipo === 'medida' || tipo === 'raio') {
      if (!(v > 0)) return tipo === 'raio'
        ? `Com raio ${fe(v)} a figura não existe: o raio precisa ser maior que 0.`
        : `${nome} precisa ser maior que 0: uma medida não pode ser zero nem negativa.`;
      if (v < MEDIDA_MIN) return `${nome}: use pelo menos 0,0001.`;
      if (v > MEDIDA_MAX) return `${nome}: use no máximo 1.000.000 (acima disso os resultados não cabem no painel).`;
      return null;
    }
    if (tipo === 'lados') {
      if (!Number.isInteger(v)) return `O número de lados é inteiro (3, 4, 5…): não existe polígono com ${fe(v)} lados.`;
      if (v < 3) return `Com ${fe(v)} ${Math.abs(v) === 1 ? 'lado' : 'lados'} não se fecha um polígono: são precisos pelo menos 3 lados.`;
      if (v > LADOS_MAX) return 'Use no máximo 1.000.000 lados.';
      return null;
    }
    if (tipo === 'angParalelogramo') {
      if (!(v > 0 && v < 180)) return `Com ângulo de ${grau(v)} não existe paralelogramo: o ângulo precisa ser maior que 0° e menor que 180°.`;
      return null;
    }
    if (tipo === 'angAgudo') {
      if (!(v > 0 && v < 90)) return `Com θ = ${grau(v)} não existe triângulo retângulo: θ precisa ser maior que 0° e menor que 90°.`;
      return null;
    }
    if (tipo === 'angLivre') return Math.abs(v) > ANGULO_MAX ? 'Use um ângulo entre −1.000.000° e 1.000.000°.' : null;
    if (tipo === 'deslocamento') return Math.abs(v) > DESLOC_MAX ? 'Use um deslocamento entre −1.000 e 1.000 (a base menor sai do desenho).' : null;
    // Fase 7c (Semelhança): fator k, ângulo de triângulo e escala 1 : E
    if (tipo === 'fator') {
      if (!(v > 0)) return `Com k = ${fe(v)} não há cópia: o fator k precisa ser maior que 0 (k = 1: cópia igual; entre 0 e 1: redução).`;
      if (v > MEDIDA_MAX) return 'Use um fator k de no máximo 1.000.000.';
      return null;
    }
    if (tipo === 'angTri') return v > 0 && v < 180 ? null : `Com ${grau(v)} não existe triângulo: cada ângulo de um triângulo fica entre 0° e 180°.`;
    if (tipo === 'escala') {
      if (!(v > 0)) return `A escala 1 : ${fe(v)} não existe: o número E precisa ser maior que 0.`;
      if (v > 1e9) return 'Use E de no máximo 1.000.000.000.';
      return null;
    }
    return null;
  }
  // Escala do DESENHO (as contas usam sempre o valor real). Dentro do que os deslizantes alcançam, 1
  // (a figura de sempre). Fora disso, um fator "redondo" 1, 2, 5, 10, 20, 50… que devolve a figura ao
  // tamanho de sempre: lados 30, 40, 50 → escala 1 : 5. lim = { max, min, alvo } (tamanho da figura).
  function fatorRedondo(x, paraCima) {
    const e = Math.floor(Math.log10(x)), b = Math.pow(10, e), m = x / b;
    const c = [1, 2, 5, 10];
    if (paraCima) { for (const q of c) if (q >= m - 1e-9) return q * b; return 10 * b; }
    for (let i = c.length - 1; i >= 0; i--) if (c[i] <= m + 1e-9) return c[i] * b;
    return b;
  }
  // lim.reduz: ao encolher, o desenho volta para no máximo esse tamanho (o da figura padrão, que cabe
  // com folga em qualquer tela, também no celular em pé e na vista 3D).
  function escalaDesenho(S, lim) {
    if (!(S > 0) || !isFinite(S)) return 1;
    if (S > lim.max * (1 + 1e-9)) return 1 / fatorRedondo(S / (lim.reduz || lim.max), true);
    if (S < lim.min * (1 - 1e-9)) return fatorRedondo(lim.alvo / S, false);
    return 1;
  }
  function textoEscala(k) {
    if (!(k > 0) || Math.abs(k - 1) < 1e-12) return '';
    return k < 1 ? `desenho reduzido, escala 1 : ${Lab.fmt(1 / k, 0)}` : `desenho ampliado, escala ${Lab.fmt(k, 0)} : 1`;
  }
  // Polígono regular de n lados inscrito num círculo de raio R (contas para qualquer n).
  function poligonoRegular(n, R) {
    const L = 2 * R * Math.sin(Math.PI / n), ap = R * Math.cos(Math.PI / n);
    return { lado: L, perimetro: n * L, apotema: ap, area: n * L * ap / 2, somaInt: (n - 2) * 180, interno: (n - 2) * 180 / n, externo: 360 / n, somaExt: 360 };
  }
  function nomePoligono(n) { return POLY_NAMES[n] || `Polígono de ${Lab.fmt(n, 0)} lados`; }

  // ---------- Semelhança (Fase 7c, 9G7): contas da aba nova ----------
  // Números das medidas desta aba: até 2 casas, sem zeros no fim (3; 4,5; 3,75). semExato: o texto mostrado é
  // o valor exato (senão o painel escreve "≈"). Tudo com o valor digitado (sem teto: só o desenho muda de escala).
  function semN(v, casas) { return fx(v, casas === undefined ? 2 : casas, { enxuto: true }); }
  function semLer(t) { return Number(String(t).replace(/\./g, '').replace(',', '.').replace('\u2212', '-')); }
  function semExato(v, casas) { const w = semLer(semN(v, casas)); return Math.abs(w - v) <= 1e-9 * Math.max(1, Math.abs(v)); }
  function semEq(v, casas) { return (semExato(v, casas) ? '= ' : '≈ ') + semN(v, casas); }
  function semIgual(a, b) { return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)); }
  // Triângulo pelos lados AB = a, BC = b, CA = c: A = (0, 0), B = (a, 0) e C acima de AB (z < 0 é "para cima" na tela).
  function semTriLados(a, b, c, nomes) {
    const r = buildTriangleFromSides(a, b, c, nomes);
    if (!r.ok) return { ok: false, reason: r.reason, lado: r.lado };
    const cosA = Math.max(-1, Math.min(1, (a * a + c * c - b * b) / (2 * a * c))), angA = Math.acos(cosA);
    return { ok: true, pts: [{ x: 0, z: 0 }, { x: a, z: 0 }, { x: c * Math.cos(angA), z: -c * Math.sin(angA) }] };
  }
  // Triângulo pelos ângulos A = al e B = be (graus) sobre a base AB = base; C = 180° − A − B.
  function semTriAngulos(al, be, base) {
    const ga = 180 - al - be;
    if (!(al > 0 && be > 0) || !(ga > 1e-9)) return { ok: false, gama: ga };
    const rad = Math.PI / 180, b = base * Math.sin(be * rad) / Math.sin(ga * rad); // AC, pela lei dos senos
    return { ok: true, gama: ga, pts: [{ x: 0, z: 0 }, { x: base, z: 0 }, { x: b * Math.cos(al * rad), z: -b * Math.sin(al * rad) }] };
  }
  function semAngulosTri(p) { return [angleBetweenDeg(p[2], p[0], p[1]), angleBetweenDeg(p[0], p[1], p[2]), angleBetweenDeg(p[1], p[2], p[0])]; }
  function semHeron(a, b, c) { const s = (a + b + c) / 2; return Math.sqrt(Math.max(0, s * (s - a) * (s - b) * (s - c))); }
  // Fator k: figura original (triângulo AB, BC, CA ou retângulo base × altura) e a cópia com cada lado × k.
  function semFatorCalc(f) {
    const k = f.k;
    let r;
    if (f.fig === 'retangulo') {
      const b = f.base, h = f.alt;
      r = { ok: true, nomes: ['AB', 'BC', 'CD', 'DA'], letras: 'ABCD', lados: [b, h, b, h], angulos: [90, 90, 90, 90],
        pts: [{ x: 0, z: 0 }, { x: b, z: 0 }, { x: b, z: -h }, { x: 0, z: -h }], P: 2 * (b + h), S: b * h };
    } else {
      const t = semTriLados(f.ab, f.bc, f.ca);
      if (!t.ok) return { ok: false, reason: t.reason, lado: t.lado };
      r = { ok: true, nomes: ['AB', 'BC', 'CA'], letras: 'ABC', lados: [f.ab, f.bc, f.ca], angulos: semAngulosTri(t.pts), pts: t.pts,
        P: f.ab + f.bc + f.ca, S: semHeron(f.ab, f.bc, f.ca) };
    }
    r.k = k; r.ladosK = r.lados.map(l => l * k); r.PK = r.P * k; r.SK = r.S * k * k;
    r.tipoK = semIgual(k, 1) ? 'igual' : k > 1 ? 'ampliação' : 'redução';
    return r;
  }
  // Duas figuras: semelhantes? Lados em ordem crescente (menor com menor…) e a razão de cada par.
  function semRazoes(s1, s2) {
    const a = s1.slice().sort((x, y) => x - y), b = s2.slice().sort((x, y) => x - y);
    const razoes = a.map((v, i) => b[i] / v);
    return { a, b, razoes, semelhantes: razoes.every(q => semIgual(q, razoes[0])), k: razoes[0] };
  }
  function semComparaLados(l1, l2) {
    const t1 = semTriLados(l1[0], l1[1], l1[2], ['a', 'b', 'c']), t2 = semTriLados(l2[0], l2[1], l2[2], ['a', 'b', 'c']);
    const r = { t1, t2, ok: t1.ok && t2.ok };
    if (r.ok) Object.assign(r, semRazoes(l1, l2));
    return r;
  }
  function semComparaAngulos(a1, a2) {
    const t1 = semTriAngulos(a1[0], a1[1], 3), t2 = semTriAngulos(a2[0], a2[1], 4.5);
    const r = { t1, t2, ok: t1.ok && t2.ok };
    if (r.ok) {
      const g1 = [a1[0], a1[1], t1.gama].sort((x, y) => x - y), g2 = [a2[0], a2[1], t2.gama].sort((x, y) => x - y);
      Object.assign(r, { g1, g2, semelhantes: g1.every((v, i) => semIgual(v, g2[i])) });
    }
    return r;
  }
  function semComparaRet(r1, r2) { return Object.assign({ ok: true }, semRazoes(r1, r2)); }
  // DE paralelo a BC (D em AB, E em AC) ou ADE oposto pelo vértice A: ADE = r × ABC, com r = AD ÷ AB.
  // med = 'ade': digitados DE e AE (do triângulo ADE); 'abc': BC e AC. reto: ângulo reto em D e em B.
  function semParalelaCalc(p) {
    const AD = p.ad, AB = p.pos === 'oposto' ? p.ab : p.ad + p.db, DB = p.pos === 'oposto' ? null : p.db;
    const r = AD / AB;
    let DE, AE, BC, AC, chk;
    if (p.med === 'abc') {
      BC = p.bc; AC = p.reto ? Math.hypot(AB, p.bc) : p.ac; DE = BC * r; AE = AC * r;
      chk = buildTriangleFromSides(AB, BC, AC, ['AB', 'BC', 'CA']);
    } else {
      DE = p.de; AE = p.reto ? Math.hypot(AD, p.de) : p.ae; BC = DE / r; AC = AE / r;
      chk = buildTriangleFromSides(AD, DE, AE, ['AD', 'DE', 'EA']);
    }
    if (!chk.ok) return { ok: false, reason: chk.reason, lado: chk.lado, triangulo: p.med === 'abc' ? 'ABC' : 'ADE' };
    return { ok: true, pos: p.pos, AD, AB, DB, r, k: AB / AD, DE, AE, BC, AC, EC: p.pos === 'oposto' ? null : AC - AE };
  }
  // Sombras no mesmo instante: altura ÷ sombra é a mesma para os dois objetos (raios de sol paralelos).
  function semSombraCalc(s) {
    const razao = s.h1 / s.s1;
    const s2 = s.sabe === 'altura' ? s.h2 / razao : s.s2, h2 = s.sabe === 'altura' ? s.h2 : s.s2 * razao;
    return { razao, h1: s.h1, s1: s.s1, h2, s2, elev: Math.atan2(s.h1, s.s1) * 180 / Math.PI };
  }
  // Teorema de Tales: AB e BC na transversal 1; DE (ou o total DF) na transversal 2; k = DE ÷ AB.
  function semTalesCalc(t) {
    const k = t.sabe === 'total' ? t.bt / (t.a1 + t.a2) : t.b1 / t.a1;
    const b1 = t.sabe === 'total' ? k * t.a1 : t.b1, b2 = k * t.a2;
    return { k, a1: t.a1, a2: t.a2, b1, b2, total: b1 + b2, razao: t.a1 / t.a2 };
  }
  // Escala 1 : E (mapa e real nas mesmas unidades): real = mapa × E. Mapa em cm; real digitado em m.
  function semEscalaCalc(e) {
    const r = { dir: e.dir, E: e.E };
    if (e.dir === 'real') { r.realCm = e.real * 100; r.mapa = r.realCm / e.E; }
    else if (e.dir === 'descobrir') { r.mapa = e.mapa; r.realCm = e.real * 100; r.E = r.realCm / e.mapa; }
    else if (e.dir === 'area') {
      r.a = e.a; r.b = e.b; r.areaPlanta = e.a * e.b;
      r.aReal = e.a * e.E / 100; r.bReal = e.b * e.E / 100; r.areaReal = r.aReal * r.bReal; // m e m²
    } else { r.mapa = e.mapa; r.realCm = e.mapa * e.E; }
    return r;
  }
  // "150.000 cm = 1.500 m = 1,5 km" (km só a partir de 1 km; abaixo de 1 cm, também em mm)
  function semDistTexto(cm) {
    const m = cm / 100, v = [], u = [];
    if (cm < 1) { v.push(cm * 10); u.push('mm'); }
    v.push(cm); u.push('cm');
    if (m >= 0.01) { v.push(m); u.push('m'); }
    if (m >= 1000) { v.push(m / 1000); u.push('km'); }
    return v.map((x, i) => (i ? (semExato(x) ? ' = ' : ' ≈ ') : (semExato(x) ? '' : '≈ ')) + semN(x) + ' ' + u[i]).join('');
  }
  function semEscalaTexto(E) { return E >= 1 || semIgual(E, 1) ? '1 : ' + semN(E) : semN(1 / E) + ' : 1'; }
  // ===== MATEMÁTICA PURA (fim) =====

  // ---------------- Scene setup ----------------
  const container = document.getElementById('scene-container');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a1c3a);
  scene.fog = new THREE.Fog(0x0a1c3a, 30, 70);

  function containerSize() {
    const w = container.clientWidth || window.innerWidth, h = container.clientHeight || window.innerHeight;
    return { w: Math.max(1, w), h: Math.max(1, h) };
  }
  const size0 = containerSize();
  // Duas câmeras: perspectiva (vista 3D) e ortográfica de cima (vista 2D, sem distorção: ângulo reto
  // aparece reto, quadrado aparece quadrado). `camera` é sempre a câmera ATIVA (desenho, raycast, controles).
  const perspCam = new THREE.PerspectiveCamera(45, size0.w / size0.h, 0.1, 150);
  perspCam.position.set(CAMERA_DEFAULT.x, CAMERA_DEFAULT.y, CAMERA_DEFAULT.z);
  const orthoCam = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 150);
  let camera = perspCam;
  const BASE_CAMERA_DIST = Math.hypot(CAMERA_DEFAULT.x, CAMERA_DEFAULT.y - FLOAT_HEIGHT, CAMERA_DEFAULT.z);

  const renderer = new THREE.WebGLRenderer({ antialias: !Lab.toque || (window.devicePixelRatio || 1) < 2 });
  renderer.setPixelRatio(Lab.pixelRatio());
  renderer.setSize(size0.w, size0.h);
  // Sombras: desligadas em aparelho de toque (custo alto em Android modesto).
  renderer.shadowMap.enabled = !Lab.toque;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.style.touchAction = 'none';
  renderer.domElement.setAttribute('aria-label', 'Cena 3D da figura. Use os controles do painel para alterar a figura.');
  renderer.domElement.setAttribute('role', 'img');
  container.appendChild(renderer.domElement);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.target.set(0, FLOAT_HEIGHT, 0);
  controls.minDistance = 3.5;
  controls.maxDistance = 45;
  // Vista 3D: órbita limitada a 85° (nunca por baixo da figura). Vista 2D: sem giro, só arrastar e zoom.
  const MAX_POLAR_3D = 85 * Math.PI / 180;
  controls.maxPolarAngle = MAX_POLAR_3D;
  controls.minZoom = 0.25;
  controls.maxZoom = 8;

  scene.add(new THREE.AmbientLight(0x8fa8d6, 0.55));
  const dirLight = new THREE.DirectionalLight(0xffffff, 1.1);
  dirLight.position.set(5, 9, 4);
  dirLight.castShadow = !Lab.toque;
  dirLight.shadow.mapSize.set(1024, 1024);
  dirLight.shadow.camera.left = -8; dirLight.shadow.camera.right = 8;
  dirLight.shadow.camera.top = 8; dirLight.shadow.camera.bottom = -8;
  dirLight.shadow.camera.near = 1; dirLight.shadow.camera.far = 20;
  dirLight.shadow.bias = -0.002;
  scene.add(dirLight);
  const rim = new THREE.DirectionalLight(0xf0891c, 0.35);
  rim.position.set(-6, 4, -5);
  scene.add(rim);
  const fillLight = new THREE.DirectionalLight(0x8fa8d6, 0.4);
  fillLight.position.set(0, -6, 3); // gentle light from below so the underside isn't pitch dark
  scene.add(fillLight);

  // ---------------- Renderização sob demanda ----------------
  // Só desenha quando algo mudou (needsRender), ou enquanto há animação (flutuação, rotação
  // automática, amortecimento da câmera). Reconstruções da cena são agrupadas: no máximo 1 por quadro.
  let needsRender = true;
  let needsRebuild = false;
  function requestRender() { needsRender = true; }
  function requestRebuild() { needsRebuild = true; needsRender = true; }

  // ---------------- Recursos compartilhados (não são liberados a cada reconstrução) ----------------
  function markShared(obj) { obj.userData.shared = true; return obj; }
  const sharedMats = new Map();
  // Material padrão por cor/estilo, reaproveitado por todas as malhas iguais.
  function sharedStdMat(color, opts) {
    const key = color + '|' + (opts ? JSON.stringify(opts) : '');
    let m = sharedMats.get(key);
    if (!m) {
      m = markShared(new THREE.MeshStandardMaterial(Object.assign({ color, metalness: 0.25, roughness: 0.4 }, opts || {})));
      sharedMats.set(key, m);
    }
    return m;
  }
  const INVISIBLE_MAT = markShared(new THREE.MeshBasicMaterial({ visible: false }));
  const UNIT_CYL = markShared(new THREE.CylinderGeometry(1, 1, 1, 12));      // raio 1, altura 1
  const UNIT_CYL_HI = markShared(new THREE.CylinderGeometry(1, 1, 1, 16));
  const UNIT_SPHERE = markShared(new THREE.SphereGeometry(1, 20, 16));
  const HIT_SPHERE = markShared(new THREE.SphereGeometry(1, 10, 8));
  const VERTEX_MAT = sharedStdMat(COLORS.vertex, { emissive: 0x0d3a5c, emissiveIntensity: 0.35, metalness: 0.35, roughness: 0.3 });
  const ALTURA_MARK_MAT = sharedStdMat(COLORS.altura, { emissive: 0x2a1652, emissiveIntensity: 0.4 });
  function sphereMesh(radius, mat) {
    const m = new THREE.Mesh(UNIT_SPHERE, mat);
    m.scale.setScalar(radius);
    return m;
  }

  // ---------------- Text sprite helper (texturas em cache por texto + estilo) ----------------
  const labelCache = new Map(); // chave → { tex, mat, aspect, gen }
  let labelGen = 0;
  function makeTextSprite(text, { color = '#fdf9f1', bg = 'rgba(10,28,58,0.85)', fontSize = 62, bold = true, scale = 1 } = {}) {
    const key = [text, color, bg, fontSize, bold].join('|');
    let entry = labelCache.get(key);
    if (!entry) {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const font = `${bold ? '800' : '600'} ${fontSize}px Manrope, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`;
      ctx.font = font;
      const padX = 26, padY = 16;
      const textWidth = ctx.measureText(text).width;
      canvas.width = Math.ceil(textWidth + padX * 2);
      canvas.height = fontSize + padY * 2;
      ctx.font = font;
      if (bg) {
        ctx.fillStyle = bg;
        const r = 18;
        const w = canvas.width, h = canvas.height;
        ctx.beginPath();
        ctx.moveTo(r, 0); ctx.arcTo(w, 0, w, h, r); ctx.arcTo(w, h, 0, h, r);
        ctx.arcTo(0, h, 0, 0, r); ctx.arcTo(0, 0, w, 0, r);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = color;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 2);
      const tex = new THREE.CanvasTexture(canvas);
      tex.minFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      const mat = markShared(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
      entry = { tex, mat, aspect: canvas.width / canvas.height, gen: labelGen };
      labelCache.set(key, entry);
    }
    entry.gen = labelGen;
    const sprite = new THREE.Sprite(entry.mat);
    const baseHeight = 0.34 * scale;
    sprite.scale.set(baseHeight * entry.aspect, baseHeight, 1);
    sprite.renderOrder = 999;
    return sprite;
  }
  // Depois de cada reconstrução: libera rótulos que não estão mais na cena (cache limitado).
  function pruneLabelCache() {
    if (labelCache.size <= 350) return;
    for (const [key, e] of labelCache) {
      if (e.gen !== labelGen) { e.tex.dispose(); e.mat.dispose(); labelCache.delete(key); }
    }
  }

  const UP = new THREE.Vector3(0, 1, 0);
  const _tmpA = new THREE.Vector3(), _tmpB = new THREE.Vector3(), _tmpDir = new THREE.Vector3();
  const _tmpQ = new THREE.Quaternion(), _tmpM = new THREE.Matrix4(), _tmpS = new THREE.Vector3();
  // Haste (cilindro) entre dois pontos: geometria unitária compartilhada, só a escala muda.
  function makeEdgeCylinder(p1, p2, radius, color) {
    _tmpA.set(p1.x, p1.y, p1.z); _tmpB.set(p2.x, p2.y, p2.z);
    _tmpDir.subVectors(_tmpB, _tmpA);
    const length = _tmpDir.length() || 0.0001;
    const mesh = new THREE.Mesh(UNIT_CYL_HI, sharedStdMat(color));
    mesh.position.addVectors(_tmpA, _tmpB).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(UP, _tmpDir.normalize());
    mesh.scale.set(radius, length, radius);
    mesh.castShadow = true;
    return mesh;
  }
  // Muitos segmentos iguais (tracejados, anéis) num único objeto instanciado: 1 chamada de desenho.
  function addSegmentsInstanced(group, segs, radius, color) {
    if (!segs.length) return null;
    const inst = new THREE.InstancedMesh(UNIT_CYL, sharedStdMat(color), segs.length);
    segs.forEach(([p1, p2], i) => {
      _tmpA.set(p1.x, p1.y, p1.z); _tmpB.set(p2.x, p2.y, p2.z);
      _tmpDir.subVectors(_tmpB, _tmpA);
      const len = _tmpDir.length() || 0.0001;
      _tmpQ.setFromUnitVectors(UP, _tmpDir.normalize());
      _tmpS.set(radius, len, radius);
      _tmpM.compose(_tmpA.add(_tmpB).multiplyScalar(0.5), _tmpQ, _tmpS);
      inst.setMatrixAt(i, _tmpM);
    });
    inst.instanceMatrix.needsUpdate = true;
    inst.castShadow = false;
    inst.frustumCulled = false; // a esfera envolvente é a do cilindro unitário, não a das instâncias
    group.add(inst);
    return inst;
  }
  function dashSegments(p1, p2, dashLen, gapLen) {
    const dx = p2.x - p1.x, dy = (p2.y || 0) - (p1.y || 0), dz = p2.z - p1.z;
    const total = Math.sqrt(dx * dx + dy * dy + dz * dz);
    const segs = [];
    if (total < 1e-4) return segs;
    const ux = dx / total, uy = dy / total, uz = dz / total, step = dashLen + gapLen;
    for (let d = 0; d < total && segs.length < 400; d += step) {
      const e = Math.min(d + dashLen, total);
      segs.push([{ x: p1.x + ux * d, y: (p1.y || 0) + uy * d, z: p1.z + uz * d }, { x: p1.x + ux * e, y: (p1.y || 0) + uy * e, z: p1.z + uz * e }]);
    }
    return segs;
  }

  function addDashedExtension(group, origin, dirAngle, length, color, radius) {
    const end = { x: origin.x + Math.cos(dirAngle) * length, y: origin.y, z: origin.z + Math.sin(dirAngle) * length };
    addSegmentsInstanced(group, dashSegments(origin, end, 0.13, 0.09), radius, color);
  }
  // Dashed line directly between two explicit points (used for the "altura" helper line)
  function addDashedSegment(group, p1, p2, color, radius) {
    addSegmentsInstanced(group, dashSegments(p1, p2, 0.11, 0.08), radius, color);
  }
  // General 3D dashed segment (vertical lines too — pyramid/cone "altura").
  function addDashedSegment3D(group, p1, p2, color, radius) {
    addSegmentsInstanced(group, dashSegments(p1, p2, 0.13, 0.09), radius, color);
  }
  // A continuous ring — rim of a cylinder/cone/frustum base, circumscribed circle, etc.
  function addSolidRing(group, cx, cy, cz, radius, color, segs, tubeRadius) {
    segs = segs || 48; tubeRadius = tubeRadius || 0.035;
    const pts = [];
    for (let i = 0; i <= segs; i++) { const a = (i / segs) * Math.PI * 2; pts.push({ x: cx + radius * Math.cos(a), y: cy, z: cz + radius * Math.sin(a) }); }
    const list = [];
    for (let i = 0; i < segs; i++) list.push([pts[i], pts[i + 1]]);
    addSegmentsInstanced(group, list, tubeRadius, color);
  }

  // Small right-angle corner marker at `foot`, drawn along unit directions dirA/dirB
  function addRightAngleMarker(group, foot, dirA, dirB, size, color, y) {
    const p1 = { x: foot.x + dirA.x * size, y, z: foot.z + dirA.z * size };
    const p2 = { x: p1.x + dirB.x * size, y, z: p1.z + dirB.z * size };
    const p3 = { x: foot.x + dirB.x * size, y, z: foot.z + dirB.z * size };
    group.add(makeEdgeCylinder(p1, p2, 0.018, color));
    group.add(makeEdgeCylinder(p2, p3, 0.018, color));
  }

  // Arco a partir do ângulo `start`, varrendo `delta` radianos (com sinal) — não pega o "caminho
  // mais curto", para poder desenhar ângulos maiores que 180° (vértice côncavo, θ = 270° etc.).
  function makeArcSweep(center, start, delta, radius, color, y) {
    if (Math.abs(delta) < 0.005) return { mesh: null, midAngle: start };
    const segs = Math.max(8, Math.ceil(Math.abs(delta) / (Math.PI / 24)));
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const a = start + delta * (i / segs);
      pts.push(new THREE.Vector3(center.x + radius * Math.cos(a), y, center.z + radius * Math.sin(a)));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tubeGeo = new THREE.TubeGeometry(curve, segs + 8, 0.02, 6, false);
    const mesh = new THREE.Mesh(tubeGeo, sharedStdMat(color, { metalness: 0.1, roughness: 0.5 }));
    return { mesh, midAngle: start + delta / 2 };
  }
  function makeArc(center, angle1, angle2, radius, color, y) {
    return makeArcSweep(center, angle1, shortestDelta(angle1, angle2), radius, color, y);
  }

  // ---------------- Transform / float groups ----------------
  const transformGroup = new THREE.Group();
  scene.add(transformGroup);
  const floatGroup = new THREE.Group();
  floatGroup.position.y = FLOAT_HEIGHT;
  transformGroup.add(floatGroup);
  let shapeGroup = new THREE.Group();
  floatGroup.add(shapeGroup);

  const state = {
    mode: 'poligonos',
    n: 5,
    showVertices: true, showSides: true, showInterior: true, showExterior: true,
    showExtension: true, showBigLabel: true,
    rotationY: 0, autoRotate: false, tiltX: 0, tx: 0, tz: 0, scale: 1,
    tri: { ab: 3, bc: 4, ca: 5 },
    quad: {
      type: 'quadrado',
      lado: 3,
      retBase: 4, retAltura: 2.5,
      losD: 4.5, losd: 2.8,
      paraBase: 4, paraLado: 2.6, paraAngulo: 65,
      trapB: 5, trapb: 2.6, trapH: 2.4, trapTipo: 'isosceles', trapOffset: 0
    },
    area: {
      shapeType: 'triangulo',
      tri: { ab: 3, bc: 4, ca: 5 },
      quad: {
        lado: 3,
        retBase: 4, retAltura: 2.5,
        losD: 4.5, losd: 2.8,
        paraBase: 4, paraLado: 2.6, paraAngulo: 65,
        trapB: 5, trapb: 2.6, trapH: 2.4
      },
      poligono: { n: 5, raio: 2.1 },
      circulo: { raio: 2.0 }
    },
    volume: {
      instances: [ makeVolumeInstance(1, 'cubo', 0, 0) ],
      selectedId: 1,
      nextId: 2,
      xray: false   // "Transparente": faces quase transparentes e arestas escondidas tracejadas
    },
    pitagoras: { b: 3, c: 4, showSquares: true, showValues: true, showLetters: true },
    relacoes: { b: 3, c: 4, show: { pyth: true, bn: true, cm: true, hmn: true, ahbc: true } },
    trig: {
      mode: 'razoes',
      razoes: { theta: 40, hip: 3 },
      senos: { a: 4, b: 5, c: 6 },
      cossenos: { a: 4, b: 5, c: 6 },
      circulo: { theta: 40, showSinSign: false, showCosSign: false, showTanSign: false, showQuadProj: false }
    },
    // Fase 7c: aba Semelhança (9G7); a situação escolhida e as medidas de cada uma (valores reais)
    sem: {
      tipo: 'fator', esconder: false,
      fator: { fig: 'triangulo', ab: 2, bc: 3, ca: 4, base: 3, alt: 2, k: 1.5, pos: 'lado' },
      compara: { cmp: 'lados', l1: [2, 3, 4], l2: [3, 4.5, 6], a1: [45, 65], a2: [70, 45], r1: [4, 2], r2: [6, 4] },
      paralela: { pos: 'dentro', ad: 2, db: 3, ab: 5, med: 'ade', de: 1.5, ae: 2.8, bc: 3.75, ac: 7, reto: false },
      sombras: { nomes: 'estaca', h1: 1.6, s1: 1.2, sabe: 'sombra', s2: 9, h2: 12 },
      tales: { a1: 3, a2: 5, sabe: 'b1', b1: 4.5, bt: 12 },
      escala: { dir: 'mapa', E: 25000, mapa: 6, real: 1500, a: 6, b: 3.5 }
    }
  };

  // Manual vertex-drag overrides, kept per tab so edits persist when switching tabs.
  // Reset to null whenever a parametric control (slider/type button) for that tab changes.
  const overridePts = { poligonos: null, triangulos: null, quadrilateros: null, area: null, volume: null };
  // Fase 4b: os vértices arrastados ficam guardados nas medidas REAIS (não nas do desenho).

  // ---- Fase 4b: escala do desenho (as contas usam o valor real; só o desenho muda de tamanho) ----
  // lim.max = tamanho que a figura alcança com os deslizantes (dentro disso a escala é 1 e nada muda);
  // acima, o desenho encolhe por um fator redondo; abaixo de lim.min, amplia para perto de lim.alvo.
  const LIM_ESCALA = {
    triangulos: { max: 10, min: 0.5, alvo: 5, reduz: 6 },    // lados até 10
    quadrilateros: { max: 12, min: 0.5, alvo: 4, reduz: 6 }, // paralelogramo 6 + 6·cos 20° ≈ 11,6
    area: { max: 12, min: 0.5, alvo: 4, reduz: 6 },
    volume: { max: 6.4, min: 0.5, alvo: 3, reduz: 4 },       // esfera de raio 3,2
    pitagoras: { max: 10, min: 0.5, alvo: 4, reduz: 5 },     // catetos até 10
    relacoes: { max: 10, min: 0.5, alvo: 4, reduz: 5 },
    razoes: { max: 6, min: 1, alvo: 3, reduz: 4 },           // hipotenusa até 6
    trigTri: { max: 10, min: 0.5, alvo: 5, reduz: 6 },       // leis dos senos e dos cossenos
  };
  const escalaFig = {};   // figura → escala usada no último desenho
  let escalaAtual = 1;    // escala da figura que está sendo desenhada
  let escalaNota = '';    // "desenho reduzido, escala 1 : 5" (vai junto do nome da figura)
  // congelar: durante o arrasto (ou com vértices arrastados) a escala não muda sob o dedo.
  function escalaPara(chave, S, lim, congelar) {
    let k;
    if (congelar && escalaFig[chave] !== undefined) k = escalaFig[chave];
    else k = escalaDesenho(S, lim);
    escalaFig[chave] = k; escalaAtual = k; escalaNota = textoEscala(k);
    FX.escala = S > 0 && isFinite(S) ? S : 1;
    return k;
  }
  function semEscala() { escalaAtual = 1; escalaNota = ''; FX.escala = 1; }
  function extensao(pts) {
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    pts.forEach(p => { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); });
    return Math.max(x1 - x0, z1 - z0);
  }
  function arrastando() { return !!dragMode; }

  // ---- Fase 4b: caixas digitáveis e seus avisos (criadas em makeSliderTypeable) ----
  const CAMPOS = {};  // id do deslizante → como ler/mostrar o valor real (ver campo())
  const CAIXAS = {};  // id do deslizante → { input, aviso, erroCampo, erroFigura, info }
  // erroCampo: o número digitado não vale para a figura (fica na caixa, marcado, e o estado não muda);
  // erroFigura: os valores valem um a um, mas juntos não formam a figura (ex.: desigualdade triangular);
  // info: aviso que não é erro (ex.: teto do desenho de 60 lados). Marca = borda tracejada + ⚠ + texto.
  function pintarCaixa(id) {
    const c = CAIXAS[id];
    if (!c) return;
    const erro = c.erroCampo || c.erroFigura;
    const texto = erro || c.info || '';
    c.input.classList.toggle('invalido', !!erro);
    c.input.setAttribute('aria-invalid', erro ? 'true' : 'false');
    if (c.aviso) {
      c.aviso.textContent = texto ? (erro ? '⚠ ' : 'ℹ ') + texto : '';
      c.aviso.classList.toggle('hidden', !texto);
      c.aviso.classList.toggle('typein-erro', !!erro);
    }
  }
  function erroFigura(id, texto) { const c = CAIXAS[id]; if (!c || c.erroFigura === (texto || '')) return; c.erroFigura = texto || ''; pintarCaixa(id); }
  function infoCaixa(id, texto) { const c = CAIXAS[id]; if (!c || c.info === (texto || '')) return; c.info = texto || ''; pintarCaixa(id); }

  // Componentes visíveis guardados POR ABA: em Pitágoras, Relações e Trigonometria os ângulos
  // externos e os prolongamentos começam desligados (só poluiriam a figura).
  const VIS_KEYS = ['showVertices', 'showSides', 'showInterior', 'showExterior', 'showExtension', 'showBigLabel'];
  const visByTab = {};
  ['poligonos', 'triangulos', 'quadrilateros', 'area', 'volume', 'pitagoras', 'relacoes', 'semelhanca', 'trigonometria'].forEach(t => {
    const limpa = (t === 'pitagoras' || t === 'relacoes' || t === 'semelhanca' || t === 'trigonometria');
    visByTab[t] = { showVertices: true, showSides: true, showInterior: true, showExterior: !limpa, showExtension: !limpa, showBigLabel: true };
  });
  let lastPts = [];               // the point set actually used in the most recent rebuild
  let vertexMeshes = [];          // draggable vertex-handle meshes for the current shape
  let figureBodyMeshes = [];      // draggable "move whole figure" meshes (fill + side rods)

  function ensureOverrideArray() {
    const key = state.mode;
    if (!overridePts[key]) {
      overridePts[key] = lastPts.map(p => ({ x: p.x, z: p.z }));
    }
    return overridePts[key];
  }

  function polygonPoints(n) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      pts.push({ x: R * Math.cos(a), z: R * Math.sin(a) });
    }
    return pts;
  }

  // ---------------- Generic shape builder from an array of {x,z} points ----------------
  // Fase 4b: `pts` vem nas medidas REAIS (as que o professor digitou); o desenho usa pts × escalaAtual
  // (escala do desenho, 1 dentro do alcance dos deslizantes). Os rótulos mostram as medidas reais.
  // opts.rotulosEm: só esses vértices ganham letra, arcos, prolongamento e rótulo do lado (polígono
  // com muitos lados); opts.semAlcas: sem alvos de arrasto; opts.areaReal: valor do rótulo da área.
  function buildShapeFromPoints(ptsReal, bigLabelText, heightSegment, opts) {
    opts = opts || {};
    const group = new THREE.Group();
    const n = ptsReal.length;
    const y0 = 0;
    const k = escalaAtual;
    const pts = k === 1 ? ptsReal : ptsReal.map(p => ({ x: p.x * k, z: p.z * k }));
    const rotular = opts.rotulosEm ? (i) => opts.rotulosEm.indexOf(i) >= 0 : () => true;

    vertexMeshes = [];
    figureBodyMeshes = [];

    // Ângulos orientados (corretos também em polígono côncavo). Em polígono cruzado não há
    // ângulo interno definido: os arcos não são desenhados.
    const angInfo = n >= 3 ? polygonAngles(ptsReal) : null;
    const crossed = angInfo && !angInfo.simple;

    // Fill: a faint glass plane normally, or a solid highlighted "filled area" in the Área tab.
    const isAreaMode = state.mode === 'area';
    const anyVisible = isAreaMode || state.showVertices || state.showSides || state.showInterior || state.showExterior || state.showExtension;
    if (anyVisible) {
      const shape2d = new THREE.Shape();
      pts.forEach((p, i) => { if (i === 0) shape2d.moveTo(p.x, p.z); else shape2d.lineTo(p.x, p.z); });
      shape2d.closePath();
      const fillGeo = new THREE.ShapeGeometry(shape2d);
      fillGeo.rotateX(Math.PI / 2);
      const fillMat = sharedStdMat(isAreaMode ? COLORS.areaFill : COLORS.faceTop, {
        transparent: true, opacity: isAreaMode ? 0.42 : 0.16,
        side: THREE.DoubleSide, roughness: 0.6, metalness: 0.05, depthWrite: false
      });
      const fillMesh = new THREE.Mesh(fillGeo, fillMat);
      fillMesh.position.y = y0 - 0.01;
      fillMesh.receiveShadow = true;
      fillMesh.userData.isFigureBody = true;
      group.add(fillMesh);
      figureBodyMeshes.push(fillMesh);

      if (isAreaMode && !crossed) {
        const cx = pts.reduce((s, p) => s + p.x, 0) / n;
        const cz = pts.reduce((s, p) => s + p.z, 0) / n;
        const areaTxt = opts.areaReal !== undefined ? opts.areaReal : shoelaceArea(ptsReal);
        const areaLabel = makeTextSprite(f2(areaTxt) + ' u²', { color: '#0a1c3a', bg: '#3ecf8e', fontSize: 72, scale: 1.05 });
        areaLabel.position.set(cx, y0 + 0.05, cz);
        group.add(areaLabel);
      }

      // Height segment ("altura") used in the area formula — only ever passed in from the Área tab.
      // Sempre perpendicular à base (o pé é calculado como projeção ortogonal).
      if (heightSegment && heightSegment.length > 1e-12) {
        const hf = { x: heightSegment.from.x * k, z: heightSegment.from.z * k };
        const ht = { x: heightSegment.to.x * k, z: heightSegment.to.z * k };
        const hLen = Math.hypot(ht.x - hf.x, ht.z - hf.z);
        const from = { x: hf.x, y: y0 + 0.03, z: hf.z };
        const to = { x: ht.x, y: y0 + 0.03, z: ht.z };
        addDashedSegment(group, from, to, COLORS.altura, 0.032);

        const dirH = { x: (to.x - from.x) / hLen, z: (to.z - from.z) / hLen };
        const dirBase = { x: -dirH.z, z: dirH.x }; // perpendicular to the height = along the base
        addRightAngleMarker(group, hf, dirBase, dirH, 0.22, COLORS.altura, y0 + 0.035);

        const midX = (from.x + to.x) / 2, midZ = (from.z + to.z) / 2;
        const labelOffset = 0.32;
        const hLabel = makeTextSprite('h = ' + f2(heightSegment.length), { color: '#2a1652', bg: '#c084fc', fontSize: 42, scale: 0.62 });
        hLabel.position.set(midX + dirBase.x * labelOffset, y0 + 0.24, midZ + dirBase.z * labelOffset);
        group.add(hLabel);
      }
    }

    const letters = opts.letters || "ABCDEFGHIJKLMN";

    if (state.showVertices) {
      pts.forEach((p, i) => {
        const sph = sphereMesh(0.1, VERTEX_MAT);
        sph.position.set(p.x, y0, p.z);
        sph.castShadow = true;
        group.add(sph);

        if (!opts.semAlcas) {
          // Alvo invisível maior que a bolinha (raio ajustado à tela em updateHitRadii: ≥ 44 px).
          const hit = new THREE.Mesh(HIT_SPHERE, INVISIBLE_MAT);
          hit.position.set(p.x, y0, p.z);
          hit.scale.setScalar(0.3);
          hit.userData.isVertexHandle = true;
          hit.userData.vertexIndex = i;
          hit.userData.ownerSphere = sph;
          group.add(hit);
          vertexMeshes.push(hit);
        }

        if (!rotular(i)) return;
        const dirOut = new THREE.Vector3(p.x, 0, p.z).normalize();
        if (dirOut.lengthSq() < 0.0001) dirOut.set(1, 0, 0);
        const label = makeTextSprite(letters[i] || `V${i+1}`, { color: '#0a1c3a', bg: '#4fc3f7', fontSize: 54, scale: 0.85 });
        label.position.set(p.x + dirOut.x * 0.34, y0 + 0.4, p.z + dirOut.z * 0.34);
        group.add(label);
      });
    }

    if (state.showSides) {
      const cx = pts.reduce((s, q) => s + q.x, 0) / n, cz = pts.reduce((s, q) => s + q.z, 0) / n;
      pts.forEach((p, i) => {
        const next = pts[(i + 1) % n];
        const rod = makeEdgeCylinder({ x: p.x, y: y0, z: p.z }, { x: next.x, y: y0, z: next.z }, 0.045, COLORS.side);
        rod.userData.isFigureBody = true;
        group.add(rod);
        figureBodyMeshes.push(rod);

        if (!rotular(i)) return;
        const mid = { x: (p.x + next.x) / 2, z: (p.z + next.z) / 2 };
        const midOut = new THREE.Vector3(mid.x - cx, 0, mid.z - cz).normalize();
        const sideLen = dist(ptsReal[i], ptsReal[(i + 1) % n]); // medida real
        const sideLabel = makeTextSprite(f2(sideLen), { color: '#fff', bg: '#c8372d', fontSize: 44, scale: 0.65 });
        sideLabel.position.set(mid.x + midOut.x * 0.3, y0 + 0.16, mid.z + midOut.z * 0.3);
        group.add(sideLabel);
      });
    }

    if (angInfo) {
      const arcBase = Math.min(0.62, polygonRadius(pts) * 0.32);
      pts.forEach((p, i) => {
        if (!rotular(i)) return;
        const prev = pts[(i - 1 + n) % n];
        const next = pts[(i + 1) % n];
        const center = { x: p.x, z: p.z };
        const angleToNext = Math.atan2(next.z - p.z, next.x - p.x);
        const extDirAngle = Math.atan2(p.z - prev.z, p.x - prev.x);
        const interiorDeg = angInfo.interior[i];
        const exteriorDeg = angInfo.exterior[i];

        if (state.showExtension) {
          addDashedExtension(group, { x: p.x, y: y0, z: p.z }, extDirAngle, 1.1, COLORS.extension, 0.025);
        }
        if (crossed) return;

        if (state.showInterior) {
          // varre o ângulo interno a partir do lado "próximo", girando para dentro do polígono
          const { mesh, midAngle } = makeArcSweep(center, angleToNext, angInfo.orient * interiorDeg * Math.PI / 180, arcBase, COLORS.interior, y0 + 0.02);
          if (mesh) group.add(mesh);
          const lab = makeTextSprite(g1(opts.interno !== undefined ? opts.interno : interiorDeg), { color: '#0a1c3a', bg: '#f0891c', fontSize: 40, scale: 0.6 });
          lab.position.set(p.x + (arcBase + 0.28) * Math.cos(midAngle), y0 + 0.24, p.z + (arcBase + 0.28) * Math.sin(midAngle));
          group.add(lab);
        }

        if (state.showExterior) {
          const arcRadius = arcBase + 0.34;
          const { mesh, midAngle } = makeArcSweep(center, extDirAngle, angInfo.orient * exteriorDeg * Math.PI / 180, arcRadius, COLORS.exterior, y0 + 0.025);
          if (mesh) group.add(mesh);
          const lab = makeTextSprite(g1(opts.externo !== undefined ? opts.externo : exteriorDeg), { color: '#0a1c3a', bg: '#ffc72c', fontSize: 40, scale: 0.6 });
          lab.position.set(p.x + (arcRadius + 0.3) * Math.cos(midAngle), y0 + 0.24, p.z + (arcRadius + 0.3) * Math.sin(midAngle));
          group.add(lab);
        }
      });
    }

    return group;
  }

  const shapeNameBanner = document.getElementById('shapeNameBanner');
  function updateShapeNameBanner(text) {
    if (state.showBigLabel && text) {
      shapeNameBanner.textContent = text + (escalaNota ? ' · ' + escalaNota : '');
      shapeNameBanner.classList.remove('hidden-banner');
    } else {
      shapeNameBanner.classList.add('hidden-banner');
    }
  }

  // ---- 26/12: triângulo impossível → o último triângulo VÁLIDO fica desenhado, esmaecido ----
  // Antes, um lado impossível (ex.: 30, 40 e 80) apagava a figura. Agora a figura anterior continua no
  // lugar, cinza e quase transparente, SEM letras, medidas nem ângulos (nada que pareça valer para os
  // números novos) e SEM alvos de arrasto (não se arrasta uma figura que não existe); no meio dela, o
  // aviso "Não existe triângulo com …" (o aviso do painel some no modo aula e no celular recolhido).
  // A câmera não se mexe. Voltar a um valor válido desenha tudo de novo. Guardado por figura:
  // Triângulos, Área (triângulo), Lei dos Senos e Lei dos Cossenos.
  const ultimoTriValido = {};          // chave → { pts (medidas reais), k (escala do desenho) }
  let figuraEsmaecida = false;          // a cena mostra um triângulo esmaecido (a figura atual não existe)
  const ESMAECIDO = { preenche: 0.07, linha: 0.32 }; // opacidades (a figura normal: 0,16 / 0,42 e lados opacos)
  const ESMAECIDO_FILL_MAT = sharedStdMat(0x8a94a6, { transparent: true, opacity: ESMAECIDO.preenche, side: THREE.DoubleSide, depthWrite: false, roughness: 0.9, metalness: 0 });
  const ESMAECIDO_LINHA_MAT = sharedStdMat(0x9aa3b2, { transparent: true, opacity: ESMAECIDO.linha, depthWrite: false, roughness: 0.9, metalness: 0 });
  function guardarTriValido(chave, pts) {
    ultimoTriValido[chave] = { pts: pts.map(p => ({ x: p.x, z: p.z })), k: escalaAtual };
  }
  function triEsmaecido(chave, aviso) {
    vertexMeshes = []; figureBodyMeshes = []; // nada para arrastar
    const group = new THREE.Group();
    const u = ultimoTriValido[chave];
    if (!u) return group; // nunca houve triângulo válido aqui: só o aviso do painel
    figuraEsmaecida = true;
    group.userData.esmaecida = true;
    escalaAtual = u.k; escalaNota = '';
    const pts = u.pts.map(p => ({ x: p.x * u.k, z: p.z * u.k }));
    const marca = (o) => { o.userData.esmaecida = true; o.castShadow = false; o.receiveShadow = false; group.add(o); return o; };
    const shape2d = new THREE.Shape();
    pts.forEach((p, i) => { if (i === 0) shape2d.moveTo(p.x, p.z); else shape2d.lineTo(p.x, p.z); });
    shape2d.closePath();
    const fillGeo = new THREE.ShapeGeometry(shape2d);
    fillGeo.rotateX(Math.PI / 2);
    const fill = marca(new THREE.Mesh(fillGeo, ESMAECIDO_FILL_MAT));
    fill.position.y = -0.01;
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length];
      const rod = marca(makeEdgeCylinder({ x: p.x, y: 0, z: p.z }, { x: q.x, y: 0, z: q.z }, 0.03, 0x9aa3b2));
      rod.material = ESMAECIDO_LINHA_MAT;
      marca(sphereMesh(0.06, ESMAECIDO_LINHA_MAT)).position.set(p.x, 0, p.z);
    });
    // o aviso no meio da figura cinza (texto do valor NOVO; não é medida da figura antiga)
    const cx = pts.reduce((a, p) => a + p.x, 0) / pts.length, cz = pts.reduce((a, p) => a + p.z, 0) / pts.length;
    if (aviso) {
      const s1 = marca(makeTextSprite(aviso, { color: '#fff', bg: 'rgba(200,55,45,0.92)', fontSize: 40, scale: 0.62 }));
      s1.position.set(cx, 0.3, cz - 0.16);
      const s2 = marca(makeTextSprite('em cinza: o último triângulo possível', { color: '#d5dbe5', bg: 'rgba(10,28,58,0.78)', fontSize: 30, bold: false, scale: 0.5 }));
      s2.position.set(cx, 0.3, cz + 0.2);
    }
    return group;
  }

  // ================= MODE: POLÍGONOS =================
  function setBanner(id, text) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = text || '';
    el.classList.toggle('hidden', !text);
  }

  function rebuildPoligonos() {
    semEscala(); // o polígono tem raio fixo: só o número de lados muda
    const n = state.n;
    // Teto do DESENHO (desempenho e leitura): acima de POLY_CAP lados desenho POLY_CAP lados, sem
    // alvos de arrasto; as contas do painel usam o n digitado (fórmulas do polígono regular).
    const muitos = n > POLY_CAP;
    const nDes = Math.min(n, POLY_CAP);
    const base = polygonPoints(nDes);
    const pts = (!muitos && overridePts.poligonos && overridePts.poligonos.length === n) ? overridePts.poligonos : base;
    lastPts = pts;
    const baseName = nomePoligono(n);
    const opcoes = {};
    if (n > 14) opcoes.rotulosEm = [0]; // com muitos lados, letras e ângulos só no vértice A (senão se amontoam)
    const PR = poligonoRegular(n, R);
    if (muitos) { opcoes.semAlcas = true; opcoes.interno = PR.interno; opcoes.externo = PR.externo; }
    infoCaixa('nSlider', muitos ? `Acima de ${POLY_CAP} lados o polígono já parece um círculo: desenho ${POLY_CAP} lados, e as contas usam n = ${Lab.fmt(n, 0)} lados.` : '');
    const group = buildShapeFromPoints(pts, baseName, null, opcoes);

    document.getElementById('polyName').textContent = baseName;
    document.getElementById('statSides').textContent = Lab.fmt(n, 0);
    document.getElementById('statVertices').textContent = Lab.fmt(n, 0);
    if (muitos) {
      document.getElementById('statSideLen').textContent = f2(PR.lado);
      document.getElementById('statPerimeter').textContent = f2(PR.perimetro);
      document.getElementById('statSumInt').textContent = g0(PR.somaInt);
      document.getElementById('statInt').textContent = g1(PR.interno);
      document.getElementById('statSumExt').textContent = g0(PR.somaExt);
      document.getElementById('statExt').textContent = g1(PR.externo);
      setBanner('polyBanner', `Desenho com ${POLY_CAP} lados (acima disso o polígono já parece um círculo). As contas são do polígono regular de ${Lab.fmt(n, 0)} lados: soma dos internos = (n − 2) × 180°.`);
      document.getElementById('statName').textContent = baseName;
      updateShapeNameBanner(baseName);
      return group;
    }

    // stats computed generically from the actual points, so dragging a vertex updates them live
    const A = polygonAngles(pts);
    const sideLens = pts.map((p, i) => dist(p, pts[(i + 1) % n]));
    const perimeter = sideLens.reduce((a, b) => a + b, 0);
    const uniformSide = sideLens.every(s => Math.abs(s - sideLens[0]) < 0.005 * sideLens[0]);
    let name = baseName;
    document.getElementById('statSideLen').textContent = uniformSide ? f2(sideLens[0]) : 'Variável';
    document.getElementById('statPerimeter').textContent = f2(perimeter);

    if (!A.simple) {
      name = baseName + ' cruzado';
      setBanner('polyBanner', '✗ Polígono cruzado: não é um polígono simples (dois lados se cruzam). Por isso não há soma de ângulos internos a mostrar.');
      ['statSumInt', 'statInt', 'statSumExt', 'statExt'].forEach(id => { document.getElementById(id).textContent = '—'; });
    } else {
      const sumInt = A.interior.reduce((a, b) => a + b, 0);
      const sumExt = A.exterior.reduce((a, b) => a + b, 0);
      const uniformAngle = A.interior.every(a => Math.abs(a - A.interior[0]) < 0.05);
      if (!A.convex) {
        name = baseName + ' côncavo';
        setBanner('polyBanner', 'Polígono côncavo: um ângulo interno passa de 180°. A soma dos internos continua (n − 2) × 180°. No vértice côncavo o ângulo externo fica negativo (o contorno vira para o outro lado), e a soma dos externos continua 360°.');
      } else {
        setBanner('polyBanner', '');
      }
      document.getElementById('statSumInt').textContent = g0(sumInt);
      document.getElementById('statInt').textContent = uniformAngle ? g1(A.interior[0]) : 'Variável';
      document.getElementById('statSumExt').textContent = g0(sumExt);
      document.getElementById('statExt').textContent = uniformAngle ? g1(A.exterior[0]) : 'Variável';
    }
    document.getElementById('statName').textContent = name;
    updateShapeNameBanner(name);
    return group;
  }

  // ================= MODE: TRIÂNGULOS =================
  function setTriInvalid(msg) {
    const banner = document.getElementById('triBanner');
    banner.className = 'banner fail';
    banner.textContent = msg;
    document.getElementById('triBadges').innerHTML = '<span class="badge">Figura inválida</span>';
    vertexMeshes = []; figureBodyMeshes = []; // sem figura: nada para arrastar
    ['triAngA', 'triAngB', 'triAngC', 'triAngSum', 'triStatPerimeter'].forEach(id => { document.getElementById(id).textContent = '—'; });
    updateShapeNameBanner(null);
  }

  const TRI_IDS = ['triAbSlider', 'triBcSlider', 'triCaSlider'];
  function rebuildTriangulos() {
    const { ab, bc, ca } = state.tri;
    const banner = document.getElementById('triBanner');
    const badges = document.getElementById('triBadges');
    const dragged = !!(overridePts.triangulos && overridePts.triangulos.length === 3);

    let pts;
    if (dragged) {
      pts = overridePts.triangulos;
      const k = escalaPara('triangulos', extensao(pts), LIM_ESCALA.triangulos, true);
      TRI_IDS.forEach(id => erroFigura(id, ''));
      // degeneracy check: nearly-zero area (no desenho) means the three points are almost collinear
      if (shoelaceArea(pts) * k * k < 0.03) {
        setTriInvalid('✗ Os vértices estão quase alinhados — isso não forma um triângulo.');
        lastPts = pts;
        return buildShapeFromPoints(pts, null);
      }
    } else {
      const built = buildTriangleFromSides(ab, bc, ca);
      if (!built.ok) {
        setTriInvalid(`✗ Não existe triângulo com ${fe(ab)}, ${fe(bc)} e ${fe(ca)}: ${built.reason}`);
        TRI_IDS.forEach((id, i) => erroFigura(id, i === built.lado ? 'Não existe triângulo: ' + built.reason : ''));
        lastPts = [];
        return triEsmaecido('triangulos', `Não existe triângulo com ${fe(ab)}, ${fe(bc)} e ${fe(ca)}`); // o último válido, esmaecido
      }
      pts = built.pts;
      escalaPara('triangulos', extensao(pts), LIM_ESCALA.triangulos, false);
      TRI_IDS.forEach(id => erroFigura(id, ''));
    }
    lastPts = pts;
    guardarTriValido('triangulos', pts);

    banner.className = 'banner ok';
    banner.textContent = '✓ Triângulo existe (satisfaz a desigualdade triangular)';

    // recompute side lengths and stats from the ACTUAL points (works whether dragged or parametric)
    const dAB = dist(pts[0], pts[1]), dBC = dist(pts[1], pts[2]), dCA = dist(pts[2], pts[0]);
    document.getElementById('triStatAb').textContent = f2(dAB);
    document.getElementById('triStatBc').textContent = f2(dBC);
    document.getElementById('triStatCa').textContent = f2(dCA);
    document.getElementById('triStatPerimeter').textContent = f2(dAB + dBC + dCA);

    const angADeg = angleBetweenDeg(pts[2], pts[0], pts[1]);
    const angBDeg = angleBetweenDeg(pts[0], pts[1], pts[2]);
    const angCDeg = angleBetweenDeg(pts[1], pts[2], pts[0]);
    document.getElementById('triAngA').textContent = g1(angADeg);
    document.getElementById('triAngB').textContent = g1(angBDeg);
    document.getElementById('triAngC').textContent = g1(angCDeg);
    document.getElementById('triAngSum').textContent = g0(angADeg + angBDeg + angCDeg);

    // Sem arrasto: classificação exata pelos lados escolhidos. Com arrasto: pelos pontos reais.
    const cls = dragged ? classifyTriangleByPoints(pts) : classifyTriangleBySides(ab, bc, ca);
    badges.innerHTML = `<span class="badge">${cls.sideClass}</span><span class="badge">${cls.angClass}</span>`;

    const bigLabel = `Triângulo ${cls.sideClass} ${cls.angClass}`;
    updateShapeNameBanner(bigLabel);
    return buildShapeFromPoints(pts, bigLabel);
  }

  // ================= MODE: QUADRILÁTEROS =================
  function quadPointsFromParams(q) {
    if (q.type === 'quadrado') {
      const s = q.lado;
      return centerPoints([{ x: -s/2, z: -s/2 }, { x: s/2, z: -s/2 }, { x: s/2, z: s/2 }, { x: -s/2, z: s/2 }]);
    }
    if (q.type === 'retangulo') {
      const a = q.retBase, h = q.retAltura;
      return centerPoints([{ x: -a/2, z: -h/2 }, { x: a/2, z: -h/2 }, { x: a/2, z: h/2 }, { x: -a/2, z: h/2 }]);
    }
    if (q.type === 'losango') {
      const D = q.losD, d = q.losd;
      return [{ x: D/2, z: 0 }, { x: 0, z: d/2 }, { x: -D/2, z: 0 }, { x: 0, z: -d/2 }];
    }
    if (q.type === 'paralelogramo') {
      const a = q.paraBase, b = q.paraLado, ang = q.paraAngulo * Math.PI / 180;
      const dx = b * Math.cos(ang), dz = b * Math.sin(ang);
      return centerPoints([{ x: 0, z: 0 }, { x: a, z: 0 }, { x: a + dx, z: dz }, { x: dx, z: dz }]);
    }
    const B = q.trapB, b = q.trapb, h = q.trapH;
    let offset;
    if (q.trapTipo === 'isosceles') offset = (B - b) / 2;
    else if (q.trapTipo === 'retangulo') offset = 0;
    else offset = q.trapOffset * (B - b);
    return centerPoints([{ x: 0, z: 0 }, { x: B, z: 0 }, { x: offset + b, z: h }, { x: offset, z: h }]);
  }
  function quadParamView(q, type) {
    return { type, base: q.retBase, altura: q.retAltura, D: q.losD, d: q.losd,
      lado: q.paraLado, angulo: q.paraAngulo, trapTipo: q.trapTipo || 'isosceles', offset: q.trapOffset || 0,
      paraBase: q.paraBase };
  }
  function classifyQuadFor(q, type, pts, dragged) {
    if (dragged) return classifyQuadrilateral(pts);
    const v = quadParamView(q, type);
    if (type === 'paralelogramo') v.base = q.paraBase;
    return classifyQuadParam(v);
  }

  function rebuildQuadrilateros() {
    const q = state.quad;
    document.getElementById('quadTrapClassRow').classList.add('hidden');
    let pts = quadPointsFromParams(q);
    const dragged = !!(overridePts.quadrilateros && overridePts.quadrilateros.length === 4);
    if (dragged) pts = overridePts.quadrilateros;
    lastPts = pts;
    escalaPara('quadrilateros', extensao(pts), LIM_ESCALA.quadrilateros, dragged || arrastando());

    const cls = classifyQuadFor(q, q.type, pts, dragged);
    document.getElementById('quadStatType').textContent = cls.label;
    document.getElementById('quadDesc').textContent = cls.description;

    const sideLens = pts.map((p, i) => dist(p, pts[(i + 1) % 4]));
    document.getElementById('quadStatAb').textContent = f2(sideLens[0]);
    document.getElementById('quadStatBc').textContent = f2(sideLens[1]);
    document.getElementById('quadStatCd').textContent = f2(sideLens[2]);
    document.getElementById('quadStatDa').textContent = f2(sideLens[3]);
    document.getElementById('quadStatPerimeter').textContent = f2(sideLens.reduce((a, b) => a + b, 0));

    const A = polygonAngles(pts);
    if (!A.simple) {
      document.getElementById('quadSumInt').textContent = '—';
      setBanner('quadBanner', '✗ Polígono cruzado: não é um polígono simples. Não há soma de ângulos internos a mostrar.');
    } else {
      document.getElementById('quadSumInt').textContent = g0(A.interior.reduce((a, b) => a + b, 0));
      setBanner('quadBanner', '');
    }

    if (cls.type === 'trapezio') {
      document.getElementById('quadTrapClassRow').classList.remove('hidden');
      document.getElementById('quadTrapBadge').textContent = cls.trapLabel;
    }

    updateShapeNameBanner(cls.badge);
    return buildShapeFromPoints(pts, cls.badge);
  }

  // ================= MODE: ÁREA =================
  // A área exibida é SEMPRE a da figura real (fórmula de Gauss sobre os pontos). A fórmula do livro
  // aparece com as medidas reais da figura; usa "≈" quando a conta com os números arredondados
  // não reproduz exatamente o resultado.
  const rd2 = (x) => Math.round(x * 100) / 100;
  function eqOrApprox(inputs, exprFn, result) {
    const exact = inputs.every(x => Math.abs(x - rd2(x)) < 1e-9);
    return exact && Lab.fmt(exprFn(...inputs.map(rd2)), 2) === Lab.fmt(result, 2) ? '=' : '≈';
  }
  // Altura entre os lados paralelos AB e DC: perpendicular de verdade, de preferência partindo do
  // meio da base AB; se esse pé não cair sobre DC, parte de D.
  function heightBetween(A, B, D, C) {
    const M = { x: (A.x + B.x) / 2, z: (A.z + B.z) / 2 };
    const dcx = C.x - D.x, dcz = C.z - D.z, L2 = dcx * dcx + dcz * dcz;
    const t = L2 > 1e-12 ? ((M.x - D.x) * dcx + (M.z - D.z) * dcz) / L2 : -1;
    if (t >= 0 && t <= 1) {
      const top = { x: D.x + t * dcx, z: D.z + t * dcz };
      const foot = footOfPerpendicular(top, A, B);
      return { from: foot, to: top, length: dist(foot, top) };
    }
    const foot = footOfPerpendicular(D, A, B);
    return { from: foot, to: D, length: dist(foot, D) };
  }

  function rebuildArea() {
    const a = state.area;
    const heightRow = document.getElementById('areaHeightRow');
    const banner = document.getElementById('areaBanner');

    // Círculo is handled separately from the generic point-array shapes below — it has no
    // vertices to drag, and its outline/fill are drawn directly as a true circle.
    if (a.shapeType === 'circulo') {
      const r = a.circulo.raio;
      const rd = r * escalaPara('area', 2 * r, LIM_ESCALA.area, false); // raio no desenho
      const area = Math.PI * r * r;
      const perim = 2 * Math.PI * r;

      document.getElementById('areaStatShape').textContent = 'Círculo';
      document.getElementById('areaStatValue').textContent = f2(area) + ' u²';
      document.getElementById('areaStatPerimeter').textContent = f2(perim) + ' u';
      document.getElementById('areaFormulaBox').innerHTML =
        `Área = π × r²<br>Área = π × ${f2(r)}² ≈ <b>${f2(area)}</b><br><br>` +
        `Comprimento da circunferência = 2 × π × r<br>C = 2 × π × ${f2(r)} ≈ <b>${f2(perim)}</b>`;
      heightRow.classList.add('hidden');
      banner.classList.add('hidden');

      lastPts = [];
      vertexMeshes = [];
      figureBodyMeshes = [];
      const group = new THREE.Group();
      const y0 = 0;

      const shape2d = new THREE.Shape();
      shape2d.absarc(0, 0, rd, 0, Math.PI * 2, false);
      const fillGeo = new THREE.ShapeGeometry(shape2d, 64);
      fillGeo.rotateX(Math.PI / 2);
      const fillMat = sharedStdMat(COLORS.areaFill, { transparent: true, opacity: 0.42, side: THREE.DoubleSide, roughness: 0.6, metalness: 0.05, depthWrite: false });
      const fillMesh = new THREE.Mesh(fillGeo, fillMat);
      fillMesh.position.y = y0 - 0.01;
      fillMesh.userData.isFigureBody = true;
      group.add(fillMesh);
      figureBodyMeshes.push(fillMesh);

      if (state.showSides) addSolidRing(group, 0, y0 + 0.01, 0, rd, COLORS.side, 64, 0.035);

      addDashedSegment(group, { x: 0, y: y0 + 0.03, z: 0 }, { x: rd, y: y0 + 0.03, z: 0 }, COLORS.altura, 0.03);
      const centerMark = sphereMesh(0.06, ALTURA_MARK_MAT);
      centerMark.position.set(0, y0 + 0.03, 0);
      group.add(centerMark);
      const rLabel = makeTextSprite('r = ' + f2(r), { color: '#2a1652', bg: '#c084fc', fontSize: 40, scale: 0.6 });
      rLabel.position.set(rd * 0.5, y0 + 0.22, 0.28);
      group.add(rLabel);

      const areaLabel = makeTextSprite(f2(area) + ' u²', { color: '#0a1c3a', bg: '#3ecf8e', fontSize: 64, scale: 0.95 });
      areaLabel.position.set(0, y0 + 0.05, -rd * 0.4);
      group.add(areaLabel);

      updateShapeNameBanner('Área — Círculo');
      return group;
    }

    let pts;
    let existenceFailed = null;
    const isQuad = ['quadrado', 'retangulo', 'losango', 'paralelogramo', 'trapezio'].includes(a.shapeType);
    const qv = Object.assign({ type: a.shapeType, trapTipo: 'isosceles', trapOffset: 0 }, a.quad);

    const AREA_TRI_IDS = ['areaTriAbSlider', 'areaTriBcSlider', 'areaTriCaSlider'];
    AREA_TRI_IDS.forEach(id => erroFigura(id, ''));
    infoCaixa('areaPolyNSlider', '');
    const nPoli = a.poligono.n, muitosLados = a.shapeType === 'poligono' && nPoli > POLY_CAP;
    if (a.shapeType === 'triangulo') {
      const { ab, bc, ca } = a.tri;
      const built = buildTriangleFromSides(ab, bc, ca);
      if (!built.ok) {
        existenceFailed = `com ${fe(ab)}, ${fe(bc)} e ${fe(ca)}: ${built.reason}`;
        AREA_TRI_IDS.forEach((id, i) => erroFigura(id, i === built.lado ? 'Não existe triângulo: ' + built.reason : ''));
      }
      else pts = built.pts;
    } else if (isQuad) {
      pts = quadPointsFromParams(qv); // trapézio: isósceles na aba Área
    } else { // poligono regular (desenho até POLY_CAP lados; as contas com o n digitado)
      const n = Math.min(nPoli, POLY_CAP), raio = a.poligono.raio;
      pts = [];
      for (let i = 0; i < n; i++) {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        pts.push({ x: raio * Math.cos(ang), z: raio * Math.sin(ang) });
      }
      if (muitosLados) infoCaixa('areaPolyNSlider', `Acima de ${POLY_CAP} lados o polígono já parece um círculo: desenho ${POLY_CAP} lados, e as contas usam n = ${Lab.fmt(nPoli, 0)} lados.`);
    }

    if (existenceFailed) {
      banner.className = 'banner fail'; banner.textContent = '✗ Não existe triângulo ' + existenceFailed; banner.classList.remove('hidden');
      document.getElementById('areaStatShape').textContent = 'Triângulo';
      document.getElementById('areaStatValue').textContent = '—';
      document.getElementById('areaStatPerimeter').textContent = '—';
      document.getElementById('areaFormulaBox').textContent = 'Ajuste os lados para formar um triângulo válido.';
      heightRow.classList.add('hidden');
      updateShapeNameBanner(null);
      lastPts = [];
      return triEsmaecido('area', `Não existe triângulo com ${fe(a.tri.ab)}, ${fe(a.tri.bc)} e ${fe(a.tri.ca)}`); // o último válido, esmaecido
    }
    banner.classList.add('hidden');

    const dragged = !muitosLados && !!(overridePts.area && overridePts.area.length === pts.length);
    if (dragged) pts = overridePts.area;
    lastPts = pts;
    escalaPara('area', extensao(pts), LIM_ESCALA.area, dragged || arrastando());
    if (a.shapeType === 'triangulo') guardarTriValido('area', pts);

    const angInfo = polygonAngles(pts);
    const PRA = muitosLados ? poligonoRegular(nPoli, a.poligono.raio) : null;
    const areaVal = PRA ? PRA.area : shoelaceArea(pts);
    const perim = PRA ? PRA.perimetro : perimeterOf(pts);
    const gauss = (nome) => `${nome}: área obtida diretamente das coordenadas dos vértices (fórmula de Gauss) = <b>${f2(areaVal)}</b>`;
    let displayName = '';
    let formulaHTML = '';
    let heightSegment = null;

    if (!angInfo.simple) {
      displayName = 'Polígono cruzado';
      banner.className = 'banner fail';
      banner.textContent = '✗ Polígono cruzado: não é um polígono simples (dois lados se cruzam), então não tem uma área única a calcular. Arraste o vértice de volta.';
      banner.classList.remove('hidden');
      document.getElementById('areaStatShape').textContent = displayName;
      document.getElementById('areaStatValue').textContent = '—';
      document.getElementById('areaStatPerimeter').textContent = f2(perim) + ' u';
      document.getElementById('areaFormulaBox').textContent = 'Os lados se cruzam: não é um polígono simples.';
      heightRow.classList.add('hidden');
      updateShapeNameBanner('Área — polígono cruzado');
      return buildShapeFromPoints(pts, displayName, null);
    }

    if (a.shapeType === 'triangulo') {
      displayName = 'Triângulo';
      const [A, B, C] = pts;
      const foot = footOfPerpendicular(C, A, B);
      heightSegment = { from: foot, to: C, length: dist(foot, C) };
      const base = dist(A, B), h = heightSegment.length;
      const sA = dist(B, C), sB = dist(C, A), sC = dist(A, B);
      const sp = (sA + sB + sC) / 2;
      formulaHTML = `Área = (base × altura) ÷ 2<br>` +
        `Área = (${f2(base)} × ${f2(h)}) ÷ 2 ${eqOrApprox([base, h], (x, y) => x * y / 2, areaVal)} <b>${f2(areaVal)}</b><br><br>` +
        `Só com os lados (fórmula de Heron):<br>` +
        `s = (a + b + c) ÷ 2 = (${f2(sA)} + ${f2(sB)} + ${f2(sC)}) ÷ 2 ${eqOrApprox([sA, sB, sC], (x, y, z) => (x + y + z) / 2, sp)} ${f2(sp)}<br>` +
        `Área = √(s(s − a)(s − b)(s − c)) ≈ <b>${f2(areaVal)}</b>`;
    } else if (isQuad) {
      const cls = classifyQuadFor(qv, a.shapeType, pts, dragged);
      displayName = cls.badge;
      const [A, B, C, D] = pts;
      if (cls.type === 'quadrado') {
        const L = dist(A, B);
        formulaHTML = `Área = lado²<br>Área = ${f2(L)}² ${eqOrApprox([L], x => x * x, areaVal)} <b>${f2(areaVal)}</b>`;
      } else if (cls.type === 'retangulo') {
        heightSegment = heightBetween(A, B, D, C);
        const b = dist(A, B), h = heightSegment.length;
        formulaHTML = `Área = base × altura<br>Área = ${f2(b)} × ${f2(h)} ${eqOrApprox([b, h], (x, y) => x * y, areaVal)} <b>${f2(areaVal)}</b>`;
      } else if (cls.type === 'losango') {
        const Dg = dist(A, C), dg = dist(B, D);
        const big = Math.max(Dg, dg), small = Math.min(Dg, dg);
        formulaHTML = `Área = (D × d) ÷ 2<br>Área = (${f2(big)} × ${f2(small)}) ÷ 2 ${eqOrApprox([big, small], (x, y) => x * y / 2, areaVal)} <b>${f2(areaVal)}</b>`;
      } else if (cls.type === 'paralelogramo') {
        heightSegment = heightBetween(A, B, D, C);
        const b = dist(A, B), h = heightSegment.length;
        formulaHTML = `Área = base × altura<br>Área = ${f2(b)} × ${f2(h)} ${eqOrApprox([b, h], (x, y) => x * y, areaVal)} <b>${f2(areaVal)}</b>`;
      } else if (cls.type === 'trapezio') {
        // bases = o par de lados paralelos de verdade
        const [P1, P2, P3, P4] = cls.parallelPair === 'BC_DA' ? [B, C, A, D] : [A, B, D, C];
        heightSegment = heightBetween(P1, P2, P3, P4);
        const B1 = dist(P1, P2), B2 = dist(P3, P4), h = heightSegment.length;
        const Bm = Math.max(B1, B2), bm = Math.min(B1, B2);
        formulaHTML = `Área = ((B + b) × h) ÷ 2<br>Área = ((${f2(Bm)} + ${f2(bm)}) × ${f2(h)}) ÷ 2 ${eqOrApprox([Bm, bm, h], (x, y, z) => (x + y) * z / 2, areaVal)} <b>${f2(areaVal)}</b>`;
      } else {
        formulaHTML = gauss(cls.label + (angInfo.convex ? ' irregular' : ' côncavo'));
      }
    } else { // poligono
      const n = muitosLados ? nPoli : pts.length;
      displayName = nomePoligono(n);
      if (!dragged) {
        const raio = a.poligono.raio, L = 2 * raio * Math.sin(Math.PI / n), apot = raio * Math.cos(Math.PI / n), P = n * L;
        formulaHTML = `Polígono regular: Área = (perímetro × apótema) ÷ 2<br>` +
          `lado ≈ ${f2(L)} · perímetro = ${Lab.fmt(n, 0)} × lado ≈ ${f2(P)} · apótema ≈ ${f2(apot)}<br>` +
          `Área ≈ (${f2(P)} × ${f2(apot)}) ÷ 2 ≈ <b>${f2(areaVal)}</b>`;
        displayName += ' regular';
      } else {
        formulaHTML = gauss(displayName + (angInfo.convex ? ' irregular' : ' côncavo'));
      }
    }

    document.getElementById('areaStatShape').textContent = displayName;
    document.getElementById('areaStatValue').textContent = f2(areaVal) + ' u²';
    document.getElementById('areaStatPerimeter').textContent = f2(perim) + ' u';
    document.getElementById('areaFormulaBox').innerHTML = formulaHTML;

    if (heightSegment) {
      heightRow.classList.remove('hidden');
      document.getElementById('areaStatHeight').textContent = f2(heightSegment.length) + ' u';
    } else {
      heightRow.classList.add('hidden');
    }

    const bigLabel = `Área — ${displayName}`;
    updateShapeNameBanner(bigLabel);
    const opcoes = { areaReal: areaVal };
    if (pts.length > 14) opcoes.rotulosEm = [0];
    if (muitosLados) { opcoes.semAlcas = true; opcoes.interno = PRA.interno; opcoes.externo = PRA.externo; }
    return buildShapeFromPoints(pts, bigLabel, heightSegment, opcoes);
  }

  // ================= MODE: VOLUME =================
  const NET_EDGE_MAT = markShared(new THREE.LineBasicMaterial({ color: 0x0a1c3a }));
  function addNetFace(group, pts2d, color, y, opacity) {
    const shape2d = new THREE.Shape();
    pts2d.forEach((p, i) => { if (i === 0) shape2d.moveTo(p.x, p.z); else shape2d.lineTo(p.x, p.z); });
    shape2d.closePath();
    const geo = new THREE.ShapeGeometry(shape2d);
    geo.rotateX(Math.PI / 2);
    const mat = sharedStdMat(color, { transparent: true, opacity: opacity || 0.6, side: THREE.DoubleSide, roughness: 0.6, metalness: 0.05 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = y;
    mesh.receiveShadow = true;
    mesh.userData.isFigureBody = true;
    group.add(mesh);
    figureBodyMeshes.push(mesh);
    const edgesGeo = new THREE.EdgesGeometry(geo);
    const edges = new THREE.LineSegments(edgesGeo, NET_EDGE_MAT);
    edges.position.y = y + 0.003;
    group.add(edges);
    return mesh;
  }

  function circlePts2D(cx, cz, rad, segs) {
    segs = segs || 40;
    const arr = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      arr.push({ x: cx + rad * Math.cos(a), z: cz + rad * Math.sin(a) });
    }
    return arr;
  }

  function buildGeometryFromVertsFaces(vertices, faces) {
    const positions = [];
    faces.forEach(face => {
      for (let i = 1; i < face.length - 1; i++) {
        const a = vertices[face[0]], b = vertices[face[i]], c = vertices[face[i+1]];
        positions.push(a.x,a.y,a.z, b.x,b.y,b.z, c.x,c.y,c.z);
      }
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.computeVertexNormals();
    return geo;
  }

  // Deformação por arrasto de vértice guardada DENTRO de cada sólido (inst.override), para que
  // dois sólidos do mesmo tipo não dividam a mesma deformação. Zerada ao mexer nos controles.
  function ensureVolumeOverride(inst, canonicalVerts) {
    if (!inst.override || inst.override.length !== canonicalVerts.length) {
      inst.override = canonicalVerts.map(v => ({ x: v.x, y: v.y, z: v.z }));
    }
    return inst.override;
  }

  // ---- Multiple simultaneous solids: each instance keeps its own type, params, transform and
  // visibility toggles, so moving/editing one never touches the others. ----
  let volumeInstanceGroups = {}; // instanceId -> { yawGroup, tiltGroup } — refreshed every rebuild
  let volDragInstanceId = null;  // which instance is currently being figure-dragged

  function defaultParamsForType(type) {
    const table = {
      cubo: { lado: 2.5 },
      paralelepipedo: { comprimento: 3.5, largura: 2.2, altura: 1.8 },
      prisma: { lado: 2.5, altura: 3.0 },
      piramide: { lado: 3.0, altura: 3.5 },
      cilindro: { raio: 1.4, altura: 3.5 },
      cone: { raio: 1.6, altura: 3.5 },
      esfera: { raio: 2.0 },
      troncoCone: { rMaior: 2.0, rMenor: 1.0, altura: 3.0 },
      troncoPiramide: { lMaior: 3.4, lMenor: 1.6, altura: 3.0 }
    };
    return JSON.parse(JSON.stringify(table[type]));
  }
  function volumeTypeName(type) { return VOLUME_TYPE_NAMES[type] || type; }
  function makeVolumeInstance(id, type, tx, tz) {
    return {
      id, type,
      params: defaultParamsForType(type),
      showSolid: true, showVertices: true, showSides: true, showNet: false,
      override: null,
      transform: { rotY: 0, tilt: 0, tx: tx || 0, tz: tz || 0, scale: 1 }
    };
  }
  function getSelectedVolumeInstance() {
    const list = state.volume.instances;
    return list.find(i => i.id === state.volume.selectedId) || list[0];
  }
  function renderVolumeInstanceList() {
    const container = document.getElementById('volInstanceList');
    if (!container) return;
    container.innerHTML = '';
    state.volume.instances.forEach((inst, idx) => {
      const row = document.createElement('div');
      row.className = 'vol-instance-item' + (inst.id === state.volume.selectedId ? ' selected' : '');
      row.tabIndex = 0;
      row.setAttribute('role', 'button');
      row.setAttribute('aria-pressed', inst.id === state.volume.selectedId ? 'true' : 'false');
      row.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); row.click(); } });
      const label = document.createElement('span');
      label.textContent = (idx + 1) + '. ' + volumeTypeName(inst.type);
      row.appendChild(label);
      const delBtn = document.createElement('button');
      delBtn.className = 'vol-instance-del';
      delBtn.textContent = '×';
      delBtn.title = 'Remover este sólido';
      delBtn.setAttribute('aria-label', 'Remover o sólido ' + (idx + 1) + ' (' + volumeTypeName(inst.type) + ')');
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.volume.instances.length <= 1) return; // always keep at least one
        state.volume.instances = state.volume.instances.filter(i => i.id !== inst.id);
        if (state.volume.selectedId === inst.id) {
          state.volume.selectedId = state.volume.instances[0].id;
          syncVolumePanelToSelection();
        }
        requestRebuild();
      });
      row.appendChild(delBtn);
      row.addEventListener('click', () => {
        state.volume.selectedId = inst.id;
        syncVolumePanelToSelection();
        requestRebuild();
      });
      container.appendChild(row);
    });
  }
  // After changing which instance is selected, the type buttons, dimension sliders, visibility
  // toggles and shared transform sliders all need to reflect THAT instance's own state.
  function syncVolumePanelToSelection() {
    const inst = getSelectedVolumeInstance();
    if (!inst) return;
    document.querySelectorAll('.vol-type-btn').forEach(b => b.classList.toggle('active', b.dataset.type === inst.type));
    Object.values(VOL_PARAM_GROUPS).forEach(suffix => {
      const el = document.getElementById('volParams' + suffix);
      if (el) el.classList.add('hidden');
    });
    const activeEl = document.getElementById('volParams' + VOL_PARAM_GROUPS[inst.type]);
    if (activeEl) activeEl.classList.remove('hidden');
    Object.keys(inst.params).forEach(key => {
      const idBase = VOL_SLIDER_IDS[inst.type] && VOL_SLIDER_IDS[inst.type][key];
      if (!idBase) return;
      const slider = document.getElementById(idBase.slider);
      const val = document.getElementById(idBase.val);
      if (slider) slider.value = inst.params[key];
      if (val) val.textContent = f1(inst.params[key]);
      if (slider) slider.dispatchEvent(new Event('lab:sync'));
    });
    document.getElementById('toggleVolSolid').checked = inst.showSolid;
    document.getElementById('toggleVolVertices').checked = inst.showVertices;
    document.getElementById('toggleVolSides').checked = inst.showSides;
    document.getElementById('toggleVolNet').checked = inst.showNet;
    ['toggleVolSolid', 'toggleVolVertices', 'toggleVolSides', 'toggleVolNet'].forEach(id => document.getElementById(id).dispatchEvent(new Event('lab:sync')));
    setTransformSliders(inst.transform.rotY, inst.transform.tilt, inst.transform.tx, inst.transform.tz, inst.transform.scale);
  }

  const VOLUME_FILL_MAT = sharedStdMat(COLORS.volumeFill, { transparent: true, opacity: 0.55, roughness: 0.4, metalness: 0.2, side: THREE.DoubleSide });
  // ---- "Transparente" (Volume): faces quase transparentes; as arestas e vértices de trás ficam
  // escondidos pelas faces da frente (desenhados depois delas, com teste de profundidade) e cada aresta
  // ganha uma cópia TRACEJADA desenhada por cima de tudo. Onde a aresta é visível, o tracejado some
  // dentro da haste da mesma cor; onde ela está escondida, só o tracejado aparece.
  const VOLUME_XRAY_MAT = sharedStdMat(COLORS.volumeFill, { transparent: true, opacity: 0.2, roughness: 0.4, metalness: 0.2, side: THREE.DoubleSide, depthWrite: true });
  const XRAY_EDGE_MAT = sharedStdMat(COLORS.side, { transparent: true, opacity: 1 });
  const XRAY_VERTEX_MAT = sharedStdMat(COLORS.vertex, { emissive: 0x0d3a5c, emissiveIntensity: 0.35, metalness: 0.35, roughness: 0.3, transparent: true, opacity: 1 });
  const XRAY_DASH_MAT = sharedStdMat(COLORS.side, { transparent: true, opacity: 0.95, depthTest: false, depthWrite: false });
  const XRAY_DASH_R = 0.022;
  function addXrayDashes(group, segs) {
    const inst = addSegmentsInstanced(group, segs, XRAY_DASH_R, COLORS.side);
    if (inst) { inst.material = XRAY_DASH_MAT; inst.renderOrder = 3; inst.userData.xrayDash = true; }
    return inst;
  }
  function ringDashSegs(cx, cy, cz, r, n) {
    const segs = [];
    for (let i = 0; i < n; i += 2) {
      const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
      segs.push([{ x: cx + r * Math.cos(a0), y: cy, z: cz + r * Math.sin(a0) }, { x: cx + r * Math.cos(a1), y: cy, z: cz + r * Math.sin(a1) }]);
    }
    return segs;
  }
  function applyXray(root) {
    const edgeMat = sharedStdMat(COLORS.side);
    root.traverse(o => {
      if (!o.isMesh || o.userData.xrayDash) return;
      if (o.material === VOLUME_FILL_MAT) { o.material = VOLUME_XRAY_MAT; o.renderOrder = 1; }
      else if (o.material === edgeMat) { o.material = XRAY_EDGE_MAT; o.renderOrder = 2; }
      else if (o.material === VERTEX_MAT) { o.material = XRAY_VERTEX_MAT; o.renderOrder = 2; }
    });
  }
  function hLabelSprite(text) { return makeTextSprite(text, { color: '#2a1652', bg: '#c084fc', fontSize: 40, scale: 0.6 }); }
  function vertexHandle(parent, v, index) {
    const hit = new THREE.Mesh(HIT_SPHERE, INVISIBLE_MAT);
    hit.position.set(v.x, v.y, v.z);
    hit.scale.setScalar(0.3);
    hit.userData.isVertexHandle = true;
    hit.userData.vertexIndex = index;
    parent.add(hit);
    vertexMeshes.push(hit);
  }

  // Fase 4b: medidas do DESENHO de um sólido = medidas reais × escala (o mesmo K para a cena toda,
  // para os sólidos continuarem do tamanho certo um em relação ao outro).
  function escalarParams(p, K) { const q = {}; Object.keys(p).forEach(k => { q[k] = p[k] * K; }); return q; }
  function escalarPts(arr, K) { return arr && K !== 1 ? arr.map(v => ({ x: v.x * K, y: v.y * K, z: v.z * K })) : arr; }
  // maior dimensão do sólido (o que precisa caber na cena)
  function tamanhoSolido(type, p) {
    if (type === 'cubo') return p.lado;
    if (type === 'paralelepipedo') return Math.max(p.comprimento, p.largura, p.altura);
    if (type === 'prisma' || type === 'piramide') return Math.max(p.lado, p.altura);
    if (type === 'cilindro' || type === 'cone') return Math.max(2 * p.raio, p.altura);
    if (type === 'esfera') return 2 * p.raio;
    if (type === 'troncoCone') return Math.max(2 * p.rMaior, 2 * p.rMenor, p.altura);
    if (type === 'troncoPiramide') return Math.max(p.lMaior, p.lMenor, p.altura);
    return 1;
  }
  let escalaVol = 1;
  function buildSolidGroup(inst, interactive) {
    // NOTE: does not reset vertexMeshes/figureBodyMeshes — with multiple simultaneous solids this
    // gets called once per instance, so the caller (rebuildVolume) resets those arrays just once.
    // Fase 4b: p e a deformação (override) no tamanho do DESENHO; rótulos com as medidas reais (÷ K).
    const K = escalaVol;
    const type = inst.type, p = K === 1 ? inst.params : escalarParams(inst.params, K), showVertices = inst.showVertices, showSides = inst.showSides;
    const pReal = inst.params;
    inst = Object.assign({}, inst, { override: escalarPts(inst.override, K) });
    const group = new THREE.Group();
    const oriented = new THREE.Group();
    group.add(oriented);
    const mat = VOLUME_FILL_MAT;
    const isPolyhedron = ['cubo', 'paralelepipedo', 'prisma', 'piramide', 'troncoPiramide'].includes(type);

    if (isPolyhedron) {
      const def = polyhedronDef(type, p);
      const verts = (inst.override && inst.override.length === def.vertices.length) ? inst.override : def.vertices;

      const geo = buildGeometryFromVertsFaces(verts, def.faces);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true; mesh.receiveShadow = true;
      mesh.userData.isFigureBody = true;
      oriented.add(mesh);
      figureBodyMeshes.push(mesh);

      if (showSides) {
        const centroid = { x: 0, y: 0, z: 0 };
        verts.forEach(v => { centroid.x += v.x; centroid.y += v.y; centroid.z += v.z; });
        centroid.x /= verts.length; centroid.y /= verts.length; centroid.z /= verts.length;

        if (state.volume.xray) addXrayDashes(oriented, [].concat(...def.edges.map(([i, j]) => dashSegments(verts[i], verts[j], 0.12, 0.09))));
        def.edges.forEach(([i, j]) => {
          const a = verts[i], b = verts[j];
          oriented.add(makeEdgeCylinder(a, b, 0.035, COLORS.side));
          const mid = { x: (a.x+b.x)/2, y: (a.y+b.y)/2, z: (a.z+b.z)/2 };
          const dir = { x: mid.x-centroid.x, y: mid.y-centroid.y, z: mid.z-centroid.z };
          const dirLen = Math.hypot(dir.x, dir.y, dir.z) || 1;
          const offset = 0.24;
          const edgeLen = Math.hypot(b.x-a.x, b.y-a.y, b.z-a.z) / K;
          const lenLabel = makeTextSprite(f2(edgeLen), { color: '#fff', bg: '#c8372d', fontSize: 36, scale: 0.46 });
          lenLabel.position.set(mid.x + (dir.x/dirLen)*offset, mid.y + (dir.y/dirLen)*offset, mid.z + (dir.z/dirLen)*offset);
          oriented.add(lenLabel);
        });
      }
      if (showVertices) {
        verts.forEach((v, i) => {
          const sph = sphereMesh(0.09, VERTEX_MAT);
          sph.position.set(v.x, v.y, v.z);
          sph.castShadow = true;
          oriented.add(sph);
          if (interactive) vertexHandle(oriented, v, i);
        });
      }

      // pyramid height ("altura") — always perpendicular to the base plane (vertical drop from the apex).
      if (type === 'piramide') {
        const apex = verts[4];
        const baseY = (verts[0].y+verts[1].y+verts[2].y+verts[3].y)/4;
        const footPoint = { x: apex.x, y: baseY, z: apex.z };
        const realH = Math.abs(apex.y - baseY) / K;
        addDashedSegment3D(oriented, apex, footPoint, COLORS.altura, 0.032);
        const footMark = sphereMesh(0.05, ALTURA_MARK_MAT);
        footMark.position.set(footPoint.x, footPoint.y, footPoint.z);
        oriented.add(footMark);
        const hLabel = hLabelSprite('h = ' + f2(realH));
        hLabel.position.set((p.lado/2)*0.55 + Math.abs(apex.x)*0.3, (apex.y+baseY)/2, apex.z*0.3);
        oriented.add(hLabel);
      }
      // tronco de pirâmide: altura do centro da base ao centro do topo
      if (type === 'troncoPiramide') {
        const avg = (ids, k) => ids.reduce((s2, id) => s2 + verts[id][k], 0) / ids.length;
        const bottomCenter = { x: avg([0,1,2,3], 'x'), y: avg([0,1,2,3], 'y'), z: avg([0,1,2,3], 'z') };
        const topCenter = { x: avg([4,5,6,7], 'x'), y: avg([4,5,6,7], 'y'), z: avg([4,5,6,7], 'z') };
        addDashedSegment3D(oriented, topCenter, { x: topCenter.x, y: bottomCenter.y, z: topCenter.z }, COLORS.altura, 0.032);
        const tpLabel = hLabelSprite('h = ' + f2(Math.abs(topCenter.y - bottomCenter.y) / K));
        tpLabel.position.set((p.lMaior/2)*0.6, (topCenter.y+bottomCenter.y)/2, 0);
        oriented.add(tpLabel);
      }
    } else if (type === 'cilindro') {
      const halfH = p.altura/2;
      const geo = new THREE.CylinderGeometry(p.raio, p.raio, p.altura, Lab.toque ? 32 : 48);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true; mesh.receiveShadow = true;
      mesh.userData.isFigureBody = true;
      oriented.add(mesh);
      figureBodyMeshes.push(mesh);
      if (showSides) {
        addSolidRing(oriented, 0, halfH, 0, p.raio, COLORS.side);
        addSolidRing(oriented, 0, -halfH, 0, p.raio, COLORS.side);
        if (state.volume.xray) addXrayDashes(oriented, ringDashSegs(0, halfH, 0, p.raio, 40).concat(ringDashSegs(0, -halfH, 0, p.raio, 40)));
      }
      if (showVertices) {
        const topC = sphereMesh(0.09, VERTEX_MAT); topC.position.set(0, halfH, 0); oriented.add(topC);
        const botC = sphereMesh(0.09, VERTEX_MAT); botC.position.set(0, -halfH, 0); oriented.add(botC);
      }
      addDashedSegment3D(oriented, { x: 0, y: halfH, z: 0 }, { x: 0, y: -halfH, z: 0 }, COLORS.altura, 0.032);
      const cilLabel = hLabelSprite('h = ' + f2(pReal.altura));
      cilLabel.position.set(p.raio * 0.6, 0, 0);
      oriented.add(cilLabel);
    } else if (type === 'cone') {
      const halfH = p.altura/2, N = 40, r = p.raio;
      const canonicalApex = { x: 0, y: halfH, z: 0 };
      const apex = (inst.override && inst.override[0]) || canonicalApex;
      const rimPts = [];
      for (let i = 0; i < N; i++) { const a = (i/N)*Math.PI*2; rimPts.push({ x: r*Math.cos(a), y: -halfH, z: r*Math.sin(a) }); }
      const baseCenter = { x: 0, y: -halfH, z: 0 };

      const lateralPositions = [apex.x, apex.y, apex.z];
      rimPts.forEach(pt => lateralPositions.push(pt.x, pt.y, pt.z));
      const lateralIndices = [];
      for (let i = 0; i < N; i++) { const next = 1 + ((i+1)%N); lateralIndices.push(0, 1+i, next); }
      const lateralGeo = new THREE.BufferGeometry();
      lateralGeo.setAttribute('position', new THREE.Float32BufferAttribute(lateralPositions, 3));
      lateralGeo.setIndex(lateralIndices);
      lateralGeo.computeVertexNormals();

      const capPositions = [];
      for (let i = 0; i < N; i++) {
        const a = rimPts[i], b = rimPts[(i+1)%N];
        capPositions.push(baseCenter.x,baseCenter.y,baseCenter.z, b.x,b.y,b.z, a.x,a.y,a.z);
      }
      const capGeo = new THREE.BufferGeometry();
      capGeo.setAttribute('position', new THREE.Float32BufferAttribute(capPositions, 3));
      capGeo.computeVertexNormals();

      const lateralMesh = new THREE.Mesh(lateralGeo, mat);
      const capMesh = new THREE.Mesh(capGeo, mat);
      [lateralMesh, capMesh].forEach(m => { m.castShadow = true; m.receiveShadow = true; m.userData.isFigureBody = true; oriented.add(m); figureBodyMeshes.push(m); });

      if (showSides) {
        addSolidRing(oriented, baseCenter.x, baseCenter.y, baseCenter.z, r, COLORS.side);
        if (state.volume.xray) addXrayDashes(oriented, ringDashSegs(baseCenter.x, baseCenter.y, baseCenter.z, r, 40));
      }
      if (showVertices) {
        const apexSph = sphereMesh(0.09, VERTEX_MAT);
        apexSph.position.set(apex.x, apex.y, apex.z);
        oriented.add(apexSph);
        if (interactive) vertexHandle(oriented, apex, 0);
        const baseSph = sphereMesh(0.09, VERTEX_MAT);
        baseSph.position.set(baseCenter.x, baseCenter.y, baseCenter.z);
        oriented.add(baseSph);
      }
      // altura: queda vertical do vértice até o plano da base — sempre perpendicular à base.
      const footPoint = { x: apex.x, y: baseCenter.y, z: apex.z };
      addDashedSegment3D(oriented, apex, footPoint, COLORS.altura, 0.032);
      const footMark = sphereMesh(0.05, ALTURA_MARK_MAT);
      footMark.position.set(footPoint.x, footPoint.y, footPoint.z);
      oriented.add(footMark);
      const hLabel = hLabelSprite('h = ' + f2(Math.abs(apex.y - baseCenter.y) / K));
      hLabel.position.set(r*0.55 + Math.abs(apex.x)*0.3, (apex.y+baseCenter.y)/2, apex.z*0.3);
      oriented.add(hLabel);
    } else if (type === 'esfera') {
      const geo = new THREE.SphereGeometry(p.raio, Lab.toque ? 24 : 32, Lab.toque ? 18 : 32);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true; mesh.receiveShadow = true;
      mesh.userData.isFigureBody = true;
      oriented.add(mesh);
      figureBodyMeshes.push(mesh);
      addDashedSegment3D(oriented, { x: 0, y: 0, z: 0 }, { x: p.raio, y: 0, z: 0 }, COLORS.altura, 0.032);
      oriented.add(sphereMesh(0.06, ALTURA_MARK_MAT));
      const rLabel = hLabelSprite('r = ' + f2(pReal.raio));
      rLabel.position.set(p.raio * 0.5, p.raio * 0.22, 0);
      oriented.add(rLabel);
    } else if (type === 'troncoCone') {
      const halfH = p.altura/2;
      const geo = new THREE.CylinderGeometry(p.rMenor, p.rMaior, p.altura, Lab.toque ? 32 : 48);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true; mesh.receiveShadow = true;
      mesh.userData.isFigureBody = true;
      oriented.add(mesh);
      figureBodyMeshes.push(mesh);
      if (showSides) {
        addSolidRing(oriented, 0, halfH, 0, p.rMenor, COLORS.side);
        addSolidRing(oriented, 0, -halfH, 0, p.rMaior, COLORS.side);
        if (state.volume.xray) addXrayDashes(oriented, ringDashSegs(0, halfH, 0, p.rMenor, 40).concat(ringDashSegs(0, -halfH, 0, p.rMaior, 40)));
      }
      if (showVertices) {
        const topC = sphereMesh(0.09, VERTEX_MAT); topC.position.set(0, halfH, 0); oriented.add(topC);
        const botC = sphereMesh(0.09, VERTEX_MAT); botC.position.set(0, -halfH, 0); oriented.add(botC);
      }
      addDashedSegment3D(oriented, { x: 0, y: halfH, z: 0 }, { x: 0, y: -halfH, z: 0 }, COLORS.altura, 0.032);
      const tcLabel = hLabelSprite('h = ' + f2(pReal.altura));
      tcLabel.position.set(Math.max(p.rMaior, p.rMenor) * 0.6, 0, 0);
      oriented.add(tcLabel);
    }

    if (state.volume.xray) applyXray(oriented);
    return group;
  }

  // ---- Flat net ("planificação") for each solid ----
  function buildNetGroup(type, pReal) {
    // NOTE: no reset of vertexMeshes/figureBodyMeshes here either — see buildSolidGroup's note.
    // Fase 4b: desenho com as medidas × K; os textos com as medidas reais.
    const K = escalaVol;
    const p = K === 1 ? pReal : escalarParams(pReal, K);
    const group = new THREE.Group();
    const y = 0;
    const gap = 0.15;

    function face(pts2d, color, opacity) { return addNetFace(group, pts2d, color, y, opacity); }
    function label(text, x, z, opts) {
      const spr = makeTextSprite(text, opts || { color: '#0a1c3a', bg: 'rgba(253,249,241,0.92)', fontSize: 36, scale: 0.55 });
      spr.position.set(x, y + 0.2, z);
      group.add(spr);
    }
    function outward(p1, p2) {
      const midx = (p1.x + p2.x) / 2, midz = (p1.z + p2.z) / 2;
      const ex = p2.x - p1.x, ez = p2.z - p1.z;
      let nx = -ez, nz = ex;
      const len = Math.hypot(nx, nz) || 1;
      nx /= len; nz /= len;
      if ((nx * midx + nz * midz) < 0) { nx = -nx; nz = -nz; }
      return { nx, nz, midx, midz };
    }
    function sector(rIn, rOut, start, theta) {
      const segs = Math.max(24, Math.ceil(theta / (Math.PI / 36)));
      const pts = [];
      if (rIn <= 0) pts.push({ x: 0, z: 0 });
      for (let i = 0; i <= segs; i++) { const a = start + (i/segs)*theta; pts.push({ x: rOut*Math.cos(a), z: rOut*Math.sin(a) }); }
      if (rIn > 0) for (let i = segs; i >= 0; i--) { const a = start + (i/segs)*theta; pts.push({ x: rIn*Math.cos(a), z: rIn*Math.sin(a) }); }
      return pts;
    }

    if (type === 'cubo') {
      const s = p.lado;
      const sq = (cx, cz) => [{x:cx-s/2,z:cz-s/2},{x:cx+s/2,z:cz-s/2},{x:cx+s/2,z:cz+s/2},{x:cx-s/2,z:cz+s/2}];
      const g = s + gap;
      face(sq(0, -g), COLORS.netFaceA);
      face(sq(-g, 0), COLORS.netFaceB);
      face(sq(0, 0), COLORS.netFaceA);
      face(sq(g, 0), COLORS.netFaceB);
      face(sq(2*g, 0), COLORS.netFaceA);
      face(sq(0, g), COLORS.netFaceB);
      label('6 faces quadradas, aresta ' + f2(pReal.lado), 0.5*g, -2*g);
    } else if (type === 'paralelepipedo') {
      const L = p.comprimento, W = p.largura, H = p.altura;
      const rect = (cx, cz, w, h) => [{x:cx-w/2,z:cz-h/2},{x:cx+w/2,z:cz-h/2},{x:cx+w/2,z:cz+h/2},{x:cx-w/2,z:cz+h/2}];
      const widths = [W, L, W, L];
      let cursor = 0; const centersX = [];
      widths.forEach(w => { cursor += w/2; centersX.push(cursor); cursor += w/2 + gap; });
      const shift = -(cursor - gap) / 2;
      const cx = centersX.map(c => c + shift);
      face(rect(cx[0], 0, W, H), COLORS.netFaceB);
      face(rect(cx[1], 0, L, H), COLORS.netFaceA);
      face(rect(cx[2], 0, W, H), COLORS.netFaceB);
      face(rect(cx[3], 0, L, H), COLORS.netFaceA);
      face(rect(cx[1], -(H/2 + gap + W/2), L, W), COLORS.netFaceA);
      face(rect(cx[1], (H/2 + gap + W/2), L, W), COLORS.netFaceA);
    } else if (type === 'prisma') {
      const L = p.lado, H = p.altura;
      const triH = (Math.sqrt(3) / 2) * L;
      const rect = (cx, cz, w, h) => [{x:cx-w/2,z:cz-h/2},{x:cx+w/2,z:cz-h/2},{x:cx+w/2,z:cz+h/2},{x:cx-w/2,z:cz+h/2}];
      const totalW = 3*L + 2*gap;
      const startX = -totalW/2 + L/2;
      const cx = [startX, startX + L + gap, startX + 2*(L + gap)];
      face(rect(cx[0], 0, L, H), COLORS.netFaceA);
      face(rect(cx[1], 0, L, H), COLORS.netFaceB);
      face(rect(cx[2], 0, L, H), COLORS.netFaceA);
      face([{x:cx[0]-L/2,z:-H/2-gap},{x:cx[0]+L/2,z:-H/2-gap},{x:cx[0],z:-H/2-gap-triH}], COLORS.netFaceB);
      face([{x:cx[0]-L/2,z:H/2+gap},{x:cx[0]+L/2,z:H/2+gap},{x:cx[0],z:H/2+gap+triH}], COLORS.netFaceB);
    } else if (type === 'piramide') {
      // faces laterais: triângulos de base L e altura = apótema da pirâmide (sem somar a folga)
      const L = p.lado, H = p.altura;
      const slant = Math.sqrt(H*H + (L/2)*(L/2));
      const sq = [{x:-L/2,z:-L/2},{x:L/2,z:-L/2},{x:L/2,z:L/2},{x:-L/2,z:L/2}];
      face(sq, COLORS.netFaceA);
      [[sq[0],sq[1]],[sq[1],sq[2]],[sq[2],sq[3]],[sq[3],sq[0]]].forEach(([p1,p2]) => {
        const { nx, nz, midx, midz } = outward(p1, p2);
        const q1 = { x: p1.x + nx*gap, z: p1.z + nz*gap }, q2 = { x: p2.x + nx*gap, z: p2.z + nz*gap };
        const apex = { x: midx + nx*(slant+gap), z: midz + nz*(slant+gap) };
        face([q1, q2, apex], COLORS.netFaceB);
      });
    } else if (type === 'cilindro') {
      const r = p.raio, h = p.altura;
      const circ = 2 * Math.PI * r;
      face([{x:-circ/2,z:-h/2},{x:circ/2,z:-h/2},{x:circ/2,z:h/2},{x:-circ/2,z:h/2}], COLORS.netFaceA);
      face(circlePts2D(0, -h/2 - gap - r, r), COLORS.netFaceB);
      face(circlePts2D(0, h/2 + gap + r, r), COLORS.netFaceB);
    } else if (type === 'cone') {
      const N = coneNetLayout(p.raio, p.altura, gap);
      face(sector(0, N.g, N.startAngle, N.theta), COLORS.netFaceA);
      face(circlePts2D(N.big.x, N.big.z, N.big.r), COLORS.netFaceB);
      label('parte lateral: setor de ' + g1(N.theta * 180 / Math.PI) + ', raio g = ' + f2(N.g / K), 0, N.big.z - N.big.r - 0.45);
    } else if (type === 'esfera') {
      label('Uma esfera não pode ser planificada', 0, -0.35, { color: '#0a1c3a', bg: '#ffc72c', fontSize: 34, scale: 0.62 });
      label('sem distorcer a superfície — sua curvatura é constante', 0, 0.35, { color: '#0a1c3a', bg: '#ffc72c', fontSize: 26, scale: 0.5 });
    } else if (type === 'troncoCone') {
      const N = frustumNetLayout(p.rMaior, p.rMenor, p.altura, gap);
      face(sector(N.Lin, N.Lout, N.startAngle, N.theta), COLORS.netFaceA);
      face(circlePts2D(N.big.x, N.big.z, N.big.r), COLORS.netFaceB);
      face(circlePts2D(N.small.x, N.small.z, N.small.r), COLORS.netFaceB);
      label('parte lateral: setor de ' + g1(N.theta * 180 / Math.PI) + ', largura g = ' + f2(N.g / K), 0, N.big.z - N.big.r - 0.45);
      if (N.detached) label('base menor', N.small.x, N.small.z - N.small.r - 0.35);
    } else if (type === 'troncoPiramide') {
      // faces laterais: trapézios de bases L e l e altura = apótema do tronco (sem somar a folga)
      const L = p.lMaior, l = p.lMenor, h = p.altura;
      const slant = Math.sqrt(h*h + ((L-l)/2)*((L-l)/2));
      const sqBig = [{x:-L/2,z:-L/2},{x:L/2,z:-L/2},{x:L/2,z:L/2},{x:-L/2,z:L/2}];
      face(sqBig, COLORS.netFaceA);
      const halfDiff = (L - l) / 2;
      [[sqBig[0],sqBig[1]],[sqBig[1],sqBig[2]],[sqBig[2],sqBig[3]],[sqBig[3],sqBig[0]]].forEach(([p1,p2]) => {
        const { nx, nz } = outward(p1, p2);
        const dirx = (p2.x - p1.x) / L, dirz = (p2.z - p1.z) / L;
        const q1 = { x: p1.x + nx*gap, z: p1.z + nz*gap }, q2 = { x: p2.x + nx*gap, z: p2.z + nz*gap };
        const inner1 = { x: q1.x + nx*slant + dirx*halfDiff, z: q1.z + nz*slant + dirz*halfDiff };
        const inner2 = { x: q2.x + nx*slant - dirx*halfDiff, z: q2.z + nz*slant - dirz*halfDiff };
        face([q1, q2, inner2, inner1], COLORS.netFaceB);
      });
      // base menor (topo), encostada numa das faces laterais
      const off = L/2 + gap + slant + gap + l/2;
      face([{x:-l/2,z:-off-l/2},{x:l/2,z:-off-l/2},{x:l/2,z:-off+l/2},{x:-l/2,z:-off+l/2}], COLORS.netFaceA);
    }
    return group;
  }

  function rebuildVolume() {
    lastPts = [];
    vertexMeshes = [];
    figureBodyMeshes = [];
    volumeInstanceGroups = {};
    // uma escala para a cena toda, pelo maior sólido (parada durante o arrasto)
    // Fora do alcance dos deslizantes, a planificação conta como 3× o sólido (ela é bem mais larga).
    const maiorSolido = Math.max(...state.volume.instances.map(i => tamanhoSolido(i.type, i.params)));
    const L = LIM_ESCALA.volume, dentro = maiorSolido <= L.max * (1 + 1e-9) && maiorSolido >= L.min * (1 - 1e-9);
    const comPlan = Math.max(...state.volume.instances.map(i => tamanhoSolido(i.type, i.params) * (i.showNet ? 3 : 1)));
    escalaVol = dentro ? escalaPara('volume', maiorSolido, L, arrastando()) : escalaPara('volume', comPlan, L, arrastando());

    const container = new THREE.Group();
    let selectedInfo = null;

    state.volume.instances.forEach(inst => {
      const isSelected = inst.id === state.volume.selectedId;
      const info = computeVolumeInfoOverride(inst.type, inst.params, inst.override) || computeVolumeInfo(inst.type, inst.params);
      if (isSelected) selectedInfo = info;

      const yawGroup = new THREE.Group();
      yawGroup.position.set(inst.transform.tx, 0, inst.transform.tz);
      yawGroup.rotation.y = THREE.MathUtils.degToRad(inst.transform.rotY);
      yawGroup.scale.setScalar(inst.transform.scale);

      const tiltGroup = new THREE.Group();
      tiltGroup.rotation.x = THREE.MathUtils.degToRad(inst.transform.tilt);
      yawGroup.add(tiltGroup);

      let content;
      if (inst.showNet) {
        content = buildNetGroup(inst.type, inst.params);
      } else if (inst.showSolid) {
        content = buildSolidGroup(inst, isSelected);
        const bbox = new THREE.Box3().setFromObject(content);
        const topY = bbox.isEmpty() ? 1 : bbox.max.y;
        const volLabel = makeTextSprite(f2(info.volume) + ' u³', { color: '#0a1c3a', bg: '#3ecf8e', fontSize: 60, scale: 0.95 });
        volLabel.position.set(0, topY + 0.55, 0);
        content.add(volLabel);
      } else {
        content = new THREE.Group();
      }
      // Tag every figure-body mesh in this instance's content with which instance owns it.
      content.traverse(obj => { if (obj.userData && obj.userData.isFigureBody) obj.userData.instanceId = inst.id; });

      tiltGroup.add(content);
      container.add(yawGroup);
      volumeInstanceGroups[inst.id] = { yawGroup, tiltGroup };
    });

    if (selectedInfo) {
      document.getElementById('volStatShape').textContent = selectedInfo.displayName;
      document.getElementById('volStatValue').textContent = f2(selectedInfo.volume) + ' u³';
      document.getElementById('volStatSurface').textContent = f2(selectedInfo.surface) + ' u²';
      document.getElementById('volFormulaBox').innerHTML = selectedInfo.formulaHTML;
      const selInst = getSelectedVolumeInstance();
      document.getElementById('volNetNote').classList.toggle('hidden', !selInst.showNet);
      const bigLabel = (selInst.showNet ? 'Planificação — ' : '') + selectedInfo.displayName +
        (state.volume.instances.length > 1 ? ` (${state.volume.instances.length} sólidos na cena)` : '');
      updateShapeNameBanner(bigLabel);
    }

    renderVolumeInstanceList();
    return container;
  }

  // ================= MODE: PITÁGORAS =================
  // Perpendicular direction to edge (p1->p2), pointing AWAY from `thirdPt` — used to grow each
  // square outward from the triangle, never overlapping it.
  function outwardPerp(p1, p2, thirdPt) {
    const dx = p2.x - p1.x, dz = p2.z - p1.z;
    let nx = -dz, nz = dx;
    const len = Math.hypot(nx, nz) || 1;
    nx /= len; nz /= len;
    const midx = (p1.x + p2.x) / 2, midz = (p1.z + p2.z) / 2;
    const dot = nx * (thirdPt.x - midx) + nz * (thirdPt.z - midz);
    if (dot > 0) { nx = -nx; nz = -nz; }
    return { x: nx, z: nz };
  }

  // Notação dos livros do 9º ano, igual nas abas Pitágoras e Relações Métricas:
  // ângulo reto em A; a = hipotenusa (BC); b = cateto AC; c = cateto AB; a² = b² + c².
  function rebuildPitagoras() {
    const st = state.pitagoras;
    const b = st.b, c = st.c;
    const hyp = hypotenuseText(b, c);
    const a = hyp.a;
    const pts = [{ x: 0, z: 0 }, { x: c, z: 0 }, { x: 0, z: b }]; // medidas reais
    lastPts = pts;
    // Fase 4b: desenho × k (catetos fora de 0,5–10 mudam a escala); valores sempre os reais.
    const k = escalaPara('pitagoras', Math.max(b, c), LIM_ESCALA.pitagoras, arrastando());
    const A = { x: 0, z: 0 };           // ângulo reto
    const B = { x: c * k, z: 0 };       // AB = c (eixo x)
    const C = { x: 0, z: b * k };       // AC = b (eixo z)

    const bigLabel = 'Pitágoras — a² = b² + c²';
    const group = buildShapeFromPoints(pts, bigLabel);
    // Só B e C podem ser arrastados (definem os catetos); A — o ângulo reto — fica fixo.
    vertexMeshes = vertexMeshes.filter(m => m.userData.vertexIndex !== 0);

    if (st.showSquares) {
      const squaresDef = [
        { p1: A, p2: C, third: B, len: b * k, color: 0x4fc3f7, prefix: 'b²', value: b * b },
        { p1: A, p2: B, third: C, len: c * k, color: 0xf0891c, prefix: 'c²', value: c * c },
        { p1: B, p2: C, third: A, len: a * k, color: 0x3ecf8e, prefix: 'a²', value: a * a }
      ];
      squaresDef.forEach(sq => {
        const perp = outwardPerp(sq.p1, sq.p2, sq.third);
        const p3 = { x: sq.p2.x + perp.x * sq.len, z: sq.p2.z + perp.z * sq.len };
        const p4 = { x: sq.p1.x + perp.x * sq.len, z: sq.p1.z + perp.z * sq.len };
        const squarePts = [sq.p1, sq.p2, p3, p4];
        addNetFace(group, squarePts, sq.color, 0.012, 0.5);
        if (st.showValues) {
          const cx = (sq.p1.x + sq.p2.x + p3.x + p4.x) / 4;
          const cz = (sq.p1.z + sq.p2.z + p3.z + p4.z) / 4;
          const lbl = makeTextSprite(sq.prefix + ' = ' + f2(sq.value), { color: '#0a1c3a', bg: '#ffffff', fontSize: 38, scale: 0.56 });
          lbl.position.set(cx, 0.16, cz);
          group.add(lbl);
        }
      });
    }

    if (st.showLetters) {
      const centroid = { x: (A.x + B.x + C.x) / 3, z: (A.z + B.z + C.z) / 3 };
      const lettersDef = [
        { p1: B, p2: C, letter: 'a' },
        { p1: A, p2: C, letter: 'b' },
        { p1: A, p2: B, letter: 'c' }
      ];
      lettersDef.forEach(ld => {
        const midx = (ld.p1.x + ld.p2.x) / 2, midz = (ld.p1.z + ld.p2.z) / 2;
        let ox = midx - centroid.x, oz = midz - centroid.z;
        const len = Math.hypot(ox, oz) || 1;
        ox /= len; oz /= len;
        const lbl = makeTextSprite(ld.letter, { color: '#0a1c3a', bg: '#ffffff', bold: false, fontSize: 34, scale: 0.4 });
        lbl.position.set(midx + ox * 0.62, 0.19, midz + oz * 0.62);
        group.add(lbl);
      });
    }

    // Centraliza o desenho; o arrasto continua simples (A fixo na origem local do grupo).
    const centroidAll = { x: (A.x + B.x + C.x) / 3, z: (A.z + B.z + C.z) / 3 };
    group.position.set(-centroidAll.x, 0, -centroidAll.z);

    const a2 = a * a, b2 = b * b, c2 = c * c, sum = b2 + c2;
    document.getElementById('pitStatB').textContent = f2(b);
    document.getElementById('pitStatC').textContent = f2(c);
    document.getElementById('pitStatA').textContent = f2(a);
    document.getElementById('pitStatB2').textContent = f2(b2);
    document.getElementById('pitStatC2').textContent = f2(c2);
    document.getElementById('pitStatSum').textContent = f2(sum);
    document.getElementById('pitStatA2').textContent = f2(a2);
    document.getElementById('pitFormulaBox').innerHTML =
      `Teorema de Pitágoras: <b>a² = b² + c²</b><br>` +
      `b² + c² = ${Lab.fmtE(b, 2)}² + ${Lab.fmtE(c, 2)}² = ${Lab.fmtE(b2, 4)} + ${Lab.fmtE(c2, 4)} = <b>${Lab.fmtE(sum, 4)}</b><br>` +
      `Logo a² = ${Lab.fmtE(sum, 4)} e <b>${hyp.text}</b>`;

    updateShapeNameBanner(bigLabel);
    return group;
  }

  // ================= MODE: RELAÇÕES MÉTRICAS =================
  // Right angle at A. Hypotenuse BC = a. Legs: AB = c, AC = b. The altitude from A meets the
  // hypotenuse at H, splitting it into BH = m (projeção de c) and HC = n (projeção de b).
  function rebuildRelacoes() {
    const st = state.relacoes;
    const b = st.b, c = st.c;
    const RM = relacoesMetricas(b, c);
    const { a, h, m, n } = RM;
    const pts = [RM.A, RM.B, RM.C]; // medidas reais
    lastPts = pts;
    // Fase 4b: A, B, C, H no tamanho do desenho (× k); h, m, n e os lados com as medidas reais.
    const k = escalaPara('relacoes', Math.max(b, c), LIM_ESCALA.relacoes, arrastando());
    const esc = (P) => ({ x: P.x * k, z: P.z * k });
    const A = esc(RM.A), B = esc(RM.B), C = esc(RM.C), H = esc(RM.H), hd = h * k;

    const sel = st.show;
    const relDefs = [
      { key: 'pyth', name: 'a² = b² + c²' },
      { key: 'bn', name: 'b² = a · n' },
      { key: 'cm', name: 'c² = a · m' },
      { key: 'hmn', name: 'h² = m · n' },
      { key: 'ahbc', name: 'a · h = b · c' }
    ];
    const activeNames = relDefs.filter(r => sel[r.key]).map(r => r.name);
    const needsAltitudeOverlay = sel.bn || sel.cm || sel.hmn || sel.ahbc;

    const bigLabel = activeNames.length === 0
      ? 'Relações Métricas'
      : activeNames.length <= 2
        ? 'Relações Métricas — ' + activeNames.join(' · ')
        : `Relações Métricas — ${activeNames.length} relações selecionadas`;
    const group = buildShapeFromPoints(pts, bigLabel);
    // A (the right-angle vertex) is never draggable — only B and C are, each along its own axis.
    vertexMeshes = vertexMeshes.filter(v => v.userData.vertexIndex !== 0);

    // letras dos lados (mesma notação da aba Pitágoras)
    const centroid = { x: (A.x + B.x + C.x) / 3, z: (A.z + B.z + C.z) / 3 };
    [{ p1: B, p2: C, letter: 'a' }, { p1: A, p2: C, letter: 'b' }, { p1: A, p2: B, letter: 'c' }].forEach(ld => {
      const midx = (ld.p1.x + ld.p2.x) / 2, midz = (ld.p1.z + ld.p2.z) / 2;
      let ox = midx - centroid.x, oz = midz - centroid.z;
      const len = Math.hypot(ox, oz) || 1;
      const lbl = makeTextSprite(ld.letter, { color: '#0a1c3a', bg: '#ffffff', bold: false, fontSize: 34, scale: 0.4 });
      lbl.position.set(midx + (ox / len) * 0.62, 0.19, midz + (oz / len) * 0.62);
      group.add(lbl);
    });

    if (needsAltitudeOverlay) {
      addDashedSegment(group, { x: A.x, y: 0.03, z: A.z }, { x: H.x, y: 0.03, z: H.z }, COLORS.altura, 0.032);
      const hMark = sphereMesh(0.055, ALTURA_MARK_MAT);
      hMark.position.set(H.x, 0.03, H.z);
      group.add(hMark);
      const hLabel = makeTextSprite('h = ' + f2(h), { color: '#2a1652', bg: '#c084fc', fontSize: 38, scale: 0.56 });
      const hMidx = (A.x+H.x)/2, hMidz = (A.z+H.z)/2;
      let hpx = -(H.z-A.z), hpz = (H.x-A.x); const hpl = Math.hypot(hpx,hpz)||1;
      hLabel.position.set(hMidx + (hpx/hpl)*0.35, 0.2, hMidz + (hpz/hpl)*0.35);
      group.add(hLabel);

      // marca de ângulo reto em H (a altura é perpendicular à hipotenusa)
      const bcx = C.x - B.x, bcz = C.z - B.z, bcl = Math.hypot(bcx, bcz) || 1;
      const dirBC = { x: bcx / bcl, z: bcz / bcl };
      const dirHA = { x: (A.x - H.x) / (hd || 1), z: (A.z - H.z) / (hd || 1) };
      addRightAngleMarker(group, H, dirBC, dirHA, 0.18, 0xffffff, 0.035);

      const mOut = outwardPerp(B, H, A);
      const mMid = { x:(B.x+H.x)/2, z:(B.z+H.z)/2 };
      const mLabel = makeTextSprite('m = ' + f2(m), { color: '#0a1c3a', bg: '#ffffff', fontSize: 34, scale: 0.42 });
      mLabel.position.set(mMid.x + mOut.x*0.32, 0.05, mMid.z + mOut.z*0.32);
      group.add(mLabel);
      const nOut = outwardPerp(H, C, A);
      const nMid = { x:(H.x+C.x)/2, z:(H.z+C.z)/2 };
      const nLabel = makeTextSprite('n = ' + f2(n), { color: '#0a1c3a', bg: '#ffffff', fontSize: 34, scale: 0.42 });
      nLabel.position.set(nMid.x + nOut.x*0.32, 0.05, nMid.z + nOut.z*0.32);
      group.add(nLabel);
    }

    document.getElementById('relStatB').textContent = f2(b);
    document.getElementById('relStatC').textContent = f2(c);
    document.getElementById('relStatA').textContent = f2(a);
    document.getElementById('relStatH').textContent = f2(h);
    document.getElementById('relStatM').textContent = f2(m);
    document.getElementById('relStatN').textContent = f2(n);

    // Os dois lados de cada relação são calculados separadamente (com as medidas da figura).
    const b2 = b*b, c2 = c*c, a2 = a*a, h2 = h*h, mn = m*n, ah = a*h, bc = b*c, an = a*n, am = a*m;
    const eq = (x, y) => (Lab.fmt(x, 2) === Lab.fmt(y, 2) ? '=' : '≈');
    const blocks = [];
    if (sel.pyth) blocks.push(`<b>a² = b² + c²</b><br>a² = ${f2(a)}² ≈ ${f2(a2)} · b² + c² = ${f2(b)}² + ${f2(c)}² = ${f2(b2 + c2)}`);
    if (sel.bn) blocks.push(`<b>b² = a · n</b> (n = projeção de b)<br>b² = ${f2(b)}² = ${f2(b2)} · a · n = ${f2(a)} × ${f2(n)} ${eq(a * n, rd2(a) * rd2(n))} ${f2(an)}`);
    if (sel.cm) blocks.push(`<b>c² = a · m</b> (m = projeção de c)<br>c² = ${f2(c)}² = ${f2(c2)} · a · m = ${f2(a)} × ${f2(m)} ${eq(a * m, rd2(a) * rd2(m))} ${f2(am)}`);
    if (sel.hmn) blocks.push(`<b>h² = m · n</b><br>h² = ${f2(h)}² ${eq(h2, rd2(h) ** 2)} ${f2(h2)} · m · n = ${f2(m)} × ${f2(n)} ${eq(mn, rd2(m) * rd2(n))} ${f2(mn)}`);
    if (sel.ahbc) blocks.push(`<b>a · h = b · c</b><br>a · h = ${f2(a)} × ${f2(h)} ${eq(ah, rd2(a) * rd2(h))} ${f2(ah)} · b · c = ${f2(b)} × ${f2(c)} = ${f2(bc)}`);
    const relHTML = blocks.join('<br><br>');
    document.getElementById('relFormulaBox').innerHTML = blocks.length
      ? relHTML + (relHTML.includes('≈') ? '<br><br><span style="color:#a9b7d1;">≈ : as medidas aparecem arredondadas; a igualdade é exata.</span>' : '')
      : 'Marque ao menos uma relação em "Visualização" para ver os detalhes aqui.';

    updateShapeNameBanner(bigLabel);
    return group;
  }

  // ================= MODE: TRIGONOMETRIA =================
  function setTrigStats(title, l1, v1, l2, v2, l3, v3, l4, v4, formulaHTML) {
    document.getElementById('trigStatsTitle').textContent = title;
    document.getElementById('trigLab1').textContent = l1;
    document.getElementById('trigStatVal1').textContent = v1;
    document.getElementById('trigLab2').textContent = l2;
    document.getElementById('trigStatVal2').textContent = v2;
    document.getElementById('trigLab3').textContent = l3;
    document.getElementById('trigStatVal3').textContent = v3;
    document.getElementById('trigLab4').textContent = l4;
    document.getElementById('trigStatVal4').textContent = v4;
    document.getElementById('trigFormulaBox').innerHTML = formulaHTML;
  }

  // ---- Seno, cosseno, tangente ----
  function rebuildTrigRazoes() {
    const st = state.trig.razoes;
    const thetaDeg = st.theta, hip = st.hip;
    const thetaRad = thetaDeg * Math.PI / 180;
    const A = { x: 0, z: 0 };
    const B = { x: hip * Math.cos(thetaRad), z: 0 };
    const C = { x: hip * Math.cos(thetaRad), z: hip * Math.sin(thetaRad) };
    const pts = [A, B, C];
    lastPts = pts;
    escalaPara('razoes', hip, LIM_ESCALA.razoes, false);

    const bigLabel = 'Razões Trigonométricas — sen, cos e tg de θ';
    const group = buildShapeFromPoints(pts, bigLabel);
    vertexMeshes = [];

    const hipReal = dist(A, C), oppReal = dist(B, C), adjReal = dist(A, B);
    const sinT = oppReal / hipReal, cosT = adjReal / hipReal, tanT = oppReal / adjReal;

    const gT = gAng(thetaDeg);
    setTrigStats('Razões Trigonométricas',
      'Ângulo θ', gT,
      'Hipotenusa', f2(hipReal),
      'Cateto oposto', f2(oppReal),
      'Cateto adjacente', f2(adjReal),
      `<b>sen θ = cateto oposto ÷ hipotenusa</b><br>sen ${gT} = ${f2(oppReal)} ÷ ${f2(hipReal)} ≈ <b>${f3(sinT)}</b><br><br>` +
      `<b>cos θ = cateto adjacente ÷ hipotenusa</b><br>cos ${gT} = ${f2(adjReal)} ÷ ${f2(hipReal)} ≈ <b>${f3(cosT)}</b><br><br>` +
      `<b>tg θ = cateto oposto ÷ cateto adjacente</b><br>tg ${gT} = ${f2(oppReal)} ÷ ${f2(adjReal)} ≈ <b>${f3(tanT)}</b><br><br>` +
      `<span style="color:#3ecf8e;">sen²θ + cos²θ = 1 (para qualquer θ)</span>`);

    updateShapeNameBanner(bigLabel);
    return group;
  }

  // Ângulo como foi digitado: 40°, 30,5°, 179.999.640°
  function gAng(v) { return Math.abs(v - Math.round(v)) < 1e-9 ? g0(v) : fx(v, 3, { enxuto: true, milhar: Math.abs(v) >= 10000 }) + '°'; }
  // Leis dos senos/cossenos: lados (c, a, b) na ordem de buildTriangleFromSides → caixa do lado comprido demais
  function marcarTrigTri(sufixo, built) {
    const ids = ['trig' + sufixo + 'CSlider', 'trig' + sufixo + 'ASlider', 'trig' + sufixo + 'BSlider'];
    ids.forEach((id, i) => erroFigura(id, !built.ok && i === built.lado ? 'Não existe triângulo: ' + built.reason : ''));
  }
  // ---- Lei dos Senos ----
  function rebuildTrigSenos() {
    const st = state.trig.senos;
    const { a, b, c } = st;
    // buildTriangleFromSides(AB, BC, CA); map so BC=a (opposite A), CA=b (opposite B), AB=c (opposite C)
    const built = buildTriangleFromSides(c, a, b, ['c', 'a', 'b']);
    marcarTrigTri('Sen', built);
    if (!built.ok) {
      lastPts = [];
      setTrigStats('Lei dos Senos', 'Lado a', f2(a), 'Lado b', f2(b), 'Lado c', f2(c), '—', '—',
        `✗ Não existe triângulo com a = ${fe(a)}, b = ${fe(b)} e c = ${fe(c)}: ${built.reason}`);
      updateShapeNameBanner(null);
      return triEsmaecido('senos', `Não existe triângulo com a = ${fe(a)}, b = ${fe(b)} e c = ${fe(c)}`);
    }
    const pts = built.pts;
    lastPts = pts;
    const k = escalaPara('trigTri', extensao(pts), LIM_ESCALA.trigTri, false);
    guardarTriValido('senos', pts);
    const [A, B, C] = pts;

    const angA = angleBetweenDeg(C, A, B);
    const angB = angleBetweenDeg(A, B, C);
    const angC = angleBetweenDeg(B, C, A);
    const aReal = dist(B, C), bReal = dist(C, A), cReal = dist(A, B);

    const bigLabel = 'Lei dos Senos — a/sen A = b/sen B = c/sen C';
    const group = buildShapeFromPoints(pts, bigLabel);
    vertexMeshes = [];

    // circumscribed circle
    const d2 = 2 * (A.x*(B.z-C.z) + B.x*(C.z-A.z) + C.x*(A.z-B.z));
    let Rc = 0, cx = 0, cz = 0;
    if (Math.abs(d2) > 1e-9) {
      const A2 = A.x*A.x+A.z*A.z, B2 = B.x*B.x+B.z*B.z, C2 = C.x*C.x+C.z*C.z;
      cx = (A2*(B.z-C.z) + B2*(C.z-A.z) + C2*(A.z-B.z)) / d2;
      cz = (A2*(C.x-B.x) + B2*(A.x-C.x) + C2*(B.x-A.x)) / d2;
      Rc = Math.hypot(A.x-cx, A.z-cz);
      addSolidRing(group, cx * k, 0.02, cz * k, Rc * k, 0x3ecf8e, 64, 0.025); // desenho × k
      const centerMark = sphereMesh(0.055, sharedStdMat(0x3ecf8e, { emissive: 0x0d3a1c, emissiveIntensity: 0.4 }));
      centerMark.position.set(cx * k, 0.02, cz * k);
      group.add(centerMark);
    }

    const rA = aReal / Math.sin(angA*Math.PI/180);
    const rB = bReal / Math.sin(angB*Math.PI/180);
    const rC = cReal / Math.sin(angC*Math.PI/180);

    setTrigStats('Lei dos Senos',
      'Ângulo A', g1(angA),
      'Ângulo B', g1(angB),
      'Ângulo C', g1(angC),
      'Raio da circunferência circunscrita R', f2(Rc),
      `<b>a ÷ sen A = b ÷ sen B = c ÷ sen C = 2R</b><br>` +
      `${f2(aReal)} ÷ sen ${g1(angA)} ≈ <b>${f2(rA)}</b><br>` +
      `${f2(bReal)} ÷ sen ${g1(angB)} ≈ <b>${f2(rB)}</b><br>` +
      `${f2(cReal)} ÷ sen ${g1(angC)} ≈ <b>${f2(rC)}</b><br>` +
      `2R = 2 × ${f2(Rc)} ≈ <b>${f2(2*Rc)}</b><br><br>` +
      `<span style="color:#3ecf8e;">As três razões e o diâmetro 2R são iguais.</span>`);

    updateShapeNameBanner(bigLabel);
    return group;
  }

  // ---- Lei dos Cossenos ----
  function rebuildTrigCossenos() {
    const st = state.trig.cossenos;
    const { a, b, c } = st;
    const built = buildTriangleFromSides(c, a, b, ['c', 'a', 'b']);
    marcarTrigTri('Cos', built);
    if (!built.ok) {
      lastPts = [];
      setTrigStats('Lei dos Cossenos', 'Lado a', f2(a), 'Lado b', f2(b), 'Lado c', f2(c), '—', '—',
        `✗ Não existe triângulo com a = ${fe(a)}, b = ${fe(b)} e c = ${fe(c)}: ${built.reason}`);
      updateShapeNameBanner(null);
      return triEsmaecido('cossenos', `Não existe triângulo com a = ${fe(a)}, b = ${fe(b)} e c = ${fe(c)}`);
    }
    const pts = built.pts;
    lastPts = pts;
    escalaPara('trigTri', extensao(pts), LIM_ESCALA.trigTri, false);
    guardarTriValido('cossenos', pts);
    const [A, B, C] = pts;

    const angA = angleBetweenDeg(C, A, B);
    const angB = angleBetweenDeg(A, B, C);
    const angC = angleBetweenDeg(B, C, A);
    const aReal = dist(B, C), bReal = dist(C, A), cReal = dist(A, B);

    const bigLabel = 'Lei dos Cossenos — c² = a² + b² − 2ab·cos C';
    const group = buildShapeFromPoints(pts, bigLabel);
    vertexMeshes = [];

    const a2 = aReal*aReal, b2 = bReal*bReal, c2 = cReal*cReal;
    const cCalc = a2 + b2 - 2*aReal*bReal*Math.cos(angC*Math.PI/180);
    const aCalc = b2 + c2 - 2*bReal*cReal*Math.cos(angA*Math.PI/180);
    const bCalc = a2 + c2 - 2*aReal*cReal*Math.cos(angB*Math.PI/180);

    setTrigStats('Lei dos Cossenos',
      'Ângulo A', g1(angA),
      'Ângulo B', g1(angB),
      'Ângulo C', g1(angC),
      'Lados a; b; c', `${f2(aReal)}; ${f2(bReal)}; ${f2(cReal)}`,
      `<b>c² = a² + b² − 2ab·cos C</b><br>${f2(c2)} ≈ ${f2(a2)} + ${f2(b2)} − 2 × ${f2(aReal)} × ${f2(bReal)} × cos ${g1(angC)} ≈ <b>${f2(cCalc)}</b><br><br>` +
      `<b>a² = b² + c² − 2bc·cos A</b><br>${f2(a2)} ≈ <b>${f2(aCalc)}</b><br><br>` +
      `<b>b² = a² + c² − 2ac·cos B</b><br>${f2(b2)} ≈ <b>${f2(bCalc)}</b>`);

    updateShapeNameBanner(bigLabel);
    return group;
  }

  // ---- Círculo Trigonométrico (identidade fundamental) ----
  // Desenhado no plano (x, z) com o grupo espelhado em z (TRIG_Z_SIGN = −1): assim o eixo do seno
  // aponta "para cima" na vista padrão e θ cresce no sentido ANTI-HORÁRIO, como nos livros.
  const sgnTxt = (v) => { const r = Lab.arred(v, 2); return (r > 0 ? '+' : r < 0 ? Lab.MENOS : '') + Lab.fmt(Math.abs(r), 2); };
  function rebuildTrigCirculo() {
    const st = state.trig.circulo;
    const thetaDeg = st.theta;
    const thetaRad = thetaDeg * Math.PI / 180;
    const R = 2.2;
    const cosT = Math.cos(thetaRad), sinT = Math.sin(thetaRad);
    const O = { x: 0, z: 0 };
    const P = { x: R*cosT, z: R*sinT };
    const F = { x: R*cosT, z: 0 };

    let tNorm = ((thetaDeg % 360) + 360) % 360;
    let quadrant, refDeg, reductionHTML;
    const M = Lab.MENOS;
    if (tNorm === 0 || tNorm === 90 || tNorm === 180 || tNorm === 270) {
      quadrant = 0; refDeg = tNorm <= 90 ? tNorm : tNorm <= 180 ? 180 - tNorm : tNorm <= 270 ? tNorm - 180 : 360 - tNorm;
      reductionHTML = `θ = ${gAng(tNorm)} está sobre um eixo (não pertence a nenhum quadrante).`;
    } else if (tNorm < 90) {
      quadrant = 1; refDeg = tNorm;
      reductionHTML = `θ já está no 1º quadrante — θ' = θ = ${gAng(refDeg)}`;
    } else if (tNorm < 180) {
      quadrant = 2; refDeg = 180 - tNorm;
      reductionHTML = `2º quadrante: θ' = 180° ${M} θ = 180° ${M} ${gAng(tNorm)} = <b>${gAng(refDeg)}</b><br>sen θ = sen θ' &nbsp;·&nbsp; cos θ = ${M}cos θ' &nbsp;·&nbsp; tg θ = ${M}tg θ'`;
    } else if (tNorm < 270) {
      quadrant = 3; refDeg = tNorm - 180;
      reductionHTML = `3º quadrante: θ' = θ ${M} 180° = ${gAng(tNorm)} ${M} 180° = <b>${gAng(refDeg)}</b><br>sen θ = ${M}sen θ' &nbsp;·&nbsp; cos θ = ${M}cos θ' &nbsp;·&nbsp; tg θ = tg θ'`;
    } else {
      quadrant = 4; refDeg = 360 - tNorm;
      reductionHTML = `4º quadrante: θ' = 360° ${M} θ = 360° ${M} ${gAng(tNorm)} = <b>${gAng(refDeg)}</b><br>sen θ = ${M}sen θ' &nbsp;·&nbsp; cos θ = cos θ' &nbsp;·&nbsp; tg θ = ${M}tg θ'`;
    }
    const refRad = refDeg * Math.PI / 180;
    const sinRef = Math.sin(refRad), cosRef = Math.cos(refRad);

    lastPts = [];
    vertexMeshes = [];
    figureBodyMeshes = [];
    const group = new THREE.Group();
    group.scale.z = TRIG_Z_SIGN;

    addSolidRing(group, 0, 0.01, 0, R, COLORS.side, 64, 0.03);
    addDashedSegment(group, { x: -R-0.5, y: 0.01, z: 0 }, { x: R+0.5, y: 0.01, z: 0 }, 0xd8dee9, 0.016);
    addDashedSegment(group, { x: 0, y: 0.01, z: -R-0.5 }, { x: 0, y: 0.01, z: R+0.5 }, 0xd8dee9, 0.016);
    // nomes dos eixos: horizontal = cos θ, vertical = sen θ
    const axCos = makeTextSprite('cos θ', { color: '#5a2e00', bg: '#f0891c', fontSize: 30, scale: 0.4 });
    axCos.position.set(R + 0.95, 0.05, 0); group.add(axCos);
    const axSen = makeTextSprite('sen θ', { color: '#0a2540', bg: '#4fc3f7', fontSize: 30, scale: 0.4 });
    axSen.position.set(0, 0.05, R + 0.85); group.add(axSen);
    [[0, R + 0.32, 0], [90, 0, R + 0.32], [180, -R - 0.36, 0], [270, 0, -R - 0.32]].forEach(([d, x, z]) => {
      const t = makeTextSprite(d + '°', { color: '#0a1c3a', bg: 'rgba(253,249,241,0.92)', fontSize: 26, bold: false, scale: 0.32 });
      t.position.set(x, 0.06, z + (d === 0 || d === 180 ? 0.22 : 0)); group.add(t);
    });

    group.add(makeEdgeCylinder({ x:O.x, y:0.03, z:O.z }, { x:P.x, y:0.03, z:P.z }, 0.035, 0xffffff));
    group.add(makeEdgeCylinder({ x:O.x, y:0.03, z:O.z }, { x:F.x, y:0.03, z:F.z }, 0.035, 0xf0891c));
    group.add(makeEdgeCylinder({ x:F.x, y:0.03, z:F.z }, { x:P.x, y:0.03, z:P.z }, 0.035, 0x4fc3f7));

    const pMark = sphereMesh(0.08, VERTEX_MAT);
    pMark.position.set(P.x, 0.04, P.z); group.add(pMark);
    const oMark = sphereMesh(0.06, VERTEX_MAT);
    oMark.position.set(O.x, 0.04, O.z); group.add(oMark);

    // P is draggable — grab it and slide it around the circle to change θ directly
    const pHit = new THREE.Mesh(HIT_SPHERE, INVISIBLE_MAT);
    pHit.position.set(P.x, 0.04, P.z);
    pHit.scale.setScalar(0.3);
    pHit.userData.isVertexHandle = true;
    pHit.userData.vertexIndex = 0;
    group.add(pHit);
    vertexMeshes.push(pHit);

    // arco de θ varrido no sentido positivo (anti-horário), mesmo acima de 180°
    // Fase 4b: θ pode ser qualquer número; o arco mostra o giro que sobra das voltas inteiras
    // (400° → 40°; −30° → 30° no sentido horário), sem desenhar centenas de voltas.
    const sobraDeg = thetaDeg % 360;
    const arcInfo = makeArcSweep(O, 0, sobraDeg * Math.PI / 180, 0.7, 0xffc72c, 0.035);
    if (arcInfo.mesh) group.add(arcInfo.mesh);
    const thetaLabel = makeTextSprite('θ = ' + gAng(thetaDeg), { color: '#5a3d00', bg: '#ffc72c', fontSize: 34, scale: 0.46 });
    thetaLabel.position.set(0.95*Math.cos(arcInfo.midAngle), 0.2, 0.95*Math.sin(arcInfo.midAngle));
    group.add(thetaLabel);

    const cosLabel = makeTextSprite('cos θ = ' + f2(cosT), { color: '#5a2e00', bg: '#f0891c', fontSize: 34, scale: 0.44 });
    cosLabel.position.set(F.x/2, 0.05, sinT >= 0 ? -0.35 : 0.35);
    group.add(cosLabel);
    const sinLabel = makeTextSprite('sen θ = ' + f2(sinT), { color: '#0a2540', bg: '#4fc3f7', fontSize: 34, scale: 0.44 });
    sinLabel.position.set(F.x + (cosT >= 0 ? 1 : -1) * 0.75, 0.05, P.z/2);
    group.add(sinLabel);

    const hitDisc = new THREE.Mesh(new THREE.CircleGeometry(R + 0.6, 32), INVISIBLE_MAT);
    hitDisc.rotation.x = -Math.PI / 2;
    hitDisc.userData.isFigureBody = true;
    group.add(hitDisc);
    figureBodyMeshes.push(hitDisc);

    if (st.showQuadProj) {
      const quadAngles = [refDeg, 180 - refDeg, 180 + refDeg, 360 - refDeg];
      quadAngles.forEach((angDeg) => {
        const angRad = angDeg * Math.PI / 180;
        const qx = R * Math.cos(angRad), qz = R * Math.sin(angRad);
        const isCurrent = Math.abs(((angDeg - thetaDeg + 540) % 360) - 180) < 0.6; // same ray as θ?
        if (isCurrent) return;
        addDashedSegment(group, { x: O.x, y: 0.025, z: O.z }, { x: qx, y: 0.025, z: qz }, 0xffffff, 0.02);
        const qMark = sphereMesh(0.06, sharedStdMat(0xffffff, { emissive: 0x555555, emissiveIntensity: 0.3 }));
        qMark.position.set(qx, 0.05, qz);
        group.add(qMark);
        const lbl = makeTextSprite(`${gAng(angDeg)}  sen ${sgnTxt(Math.sin(angRad))}  cos ${sgnTxt(Math.cos(angRad))}`,
          { color: '#0a1c3a', bg: 'rgba(255,255,255,0.92)', fontSize: 24, bold: false, scale: 0.3 });
        lbl.position.set(qx * 1.45, 0.1, qz * 1.45);
        group.add(lbl);
      });
    }

    if (st.showSinSign || st.showCosSign || st.showTanSign) {
      const quadSigns = [
        { sin: '+', cos: '+', tan: '+' }, // Q1
        { sin: '+', cos: M, tan: M },     // Q2
        { sin: M, cos: M, tan: '+' },     // Q3
        { sin: M, cos: '+', tan: M }      // Q4
      ];
      const bisectors = [45, 135, 225, 315];
      for (let i = 0; i < 4; i++) {
        const angRad = bisectors[i] * Math.PI / 180;
        const parts = [];
        if (st.showSinSign) parts.push('sen ' + quadSigns[i].sin);
        if (st.showCosSign) parts.push('cos ' + quadSigns[i].cos);
        if (st.showTanSign) parts.push('tg ' + quadSigns[i].tan);
        const lbl = makeTextSprite(parts.join('  ·  '), { color: '#0a1c3a', bg: 'rgba(253,249,241,0.94)', fontSize: 24, bold: false, scale: 0.3 });
        const rad = R * 1.35;
        lbl.position.set(rad * Math.cos(angRad), 0.15, rad * Math.sin(angRad));
        group.add(lbl);
      }
    }

    const bigLabel = 'Círculo Trigonométrico — sen²θ + cos²θ = 1';
    const quadTxt = quadrant ? `θ no ${quadrant}º quadrante` : 'θ sobre um eixo';
    if (thetaDeg < 0 || thetaDeg >= 360) {
      const voltas = Math.floor(thetaDeg / 360);
      const mesmo = `P fica no mesmo lugar que em ${gAng(Lab.arred(tNorm, 6))}`;
      reductionHTML = (thetaDeg < 0
        ? `θ = ${gAng(thetaDeg)} é negativo: o giro é no sentido horário. ${mesmo} (${gAng(thetaDeg)} + ${Lab.fmt(-voltas * 360, 0, { milhar: -voltas * 360 >= 10000 })}°).<br>`
        : `θ = ${gAng(thetaDeg)} = ${Lab.fmt(voltas, 0)} × 360° + ${gAng(Lab.arred(tNorm, 6))}: ${mesmo}.<br>`) + reductionHTML;
    }
    setTrigStats('Círculo Trigonométrico',
      'Ângulo θ', gAng(thetaDeg),
      'cos θ (eixo horizontal)', f3(cosT),
      'sen θ (eixo vertical)', f3(sinT),
      'Raio', '1 (circunferência unitária)',
      `<b>sen²θ + cos²θ = 1</b><br>(${f3(sinT)})² + (${f3(cosT)})² ≈ ${f3(sinT*sinT)} + ${f3(cosT*cosT)} ≈ <b>${f3(sinT*sinT+cosT*cosT)}</b><br><br>` +
      `<span style="color:#3ecf8e;">Sempre igual a 1, para qualquer θ — essa é a relação fundamental da trigonometria.</span><br><br>` +
      `<b>Redução ao 1º quadrante</b> (${quadTxt})<br>${reductionHTML}<br>` +
      `sen θ' ≈ ${f3(sinRef)} &nbsp; cos θ' ≈ ${f3(cosRef)}<br>` +
      `Conferindo: sen θ ≈ ${f3(sinT)} &nbsp; cos θ ≈ ${f3(cosT)}`);

    updateShapeNameBanner(bigLabel);
    return group;
  }

  function rebuildTrig() {
    const m = state.trig.mode;
    if (m === 'razoes') return rebuildTrigRazoes();
    if (m === 'senos') return rebuildTrigSenos();
    if (m === 'cossenos') return rebuildTrigCossenos();
    return rebuildTrigCirculo();
  }


  // ================= MODE: SEMELHANÇA (Fase 7c, 9G7) =================
  // Seis situações (botões do painel): Fator k, Semelhante?, Paralela ao lado, Sombras, Tales e Escala.
  // Tudo é desenhado no plano da figura (x, z do grupo; "para cima" na tela é −z) e lido de frente na vista 2D
  // padrão. Nas Sombras, a vista 3D põe os objetos em pé: o grupo da cena gira 90° em x junto com a câmera na
  // animação 2D ↔ 3D (semPe). Sem alças de arrasto: as medidas vêm das caixas (qualquer número; o desenho muda
  // de escala com o aviso "desenho reduzido"). "Esconder a resposta" troca o valor pedido por "?" (cena e painel).
  const SEM_LADO = [0xc8372d, 0x1f6fb2, 0x7c3aed, 0x0f7a55];
  const SEM_LADO_CSS = ['#c8372d', '#1f6fb2', '#7c3aed', '#0f7a55'];
  const SEM_ANG = [0xf0891c, 0xffc72c, 0x3ecf8e];
  const SEM_ANG_CSS = ['#f0891c', '#ffc72c', '#3ecf8e'];
  const SEM_ORIG = 0x1c4a8a, SEM_COPIA = 0xf0891c;
  const PRIMO = '\u2032';
  const SEM_EST = {
    vert: { color: '#0a1c3a', bg: '#4fc3f7', fontSize: 54, scale: 0.85 },
    info: { color: '#fdf9f1', bg: 'rgba(10,28,58,0.88)', fontSize: 42, scale: 0.62 },
    nome: { color: '#fdf9f1', bg: 'rgba(10,28,58,0.72)', fontSize: 38, bold: false, scale: 0.56 },
    resp: { color: '#0a1c3a', bg: '#ffc72c', fontSize: 44, scale: 0.66 },
    ok: { color: '#0a1c3a', bg: '#3ecf8e', fontSize: 44, scale: 0.7 },
    nao: { color: '#fff', bg: '#c8372d', fontSize: 44, scale: 0.7 },
    medida: { color: '#0a1c3a', bg: '#d7f5e6', fontSize: 42, scale: 0.62 },
    k: { color: '#0a1c3a', bg: '#ffc72c', fontSize: 50, scale: 0.78 },
  };
  let semUltimo = null;   // o que a última reconstrução desenhou (pontos no grupo da figura; usado pelos testes)
  let semPe = 0;          // Sombras: 0 = deitado (vista 2D), 1 = em pé (vista 3D); a animação passa pelo meio
  let semCena = null;     // grupo da cena das Sombras (gira com semPe)
  const semLadoEst = (i) => ({ color: '#fff', bg: SEM_LADO_CSS[i % 4], fontSize: 44, scale: 0.65 });
  const semAngEst = (i) => ({ color: '#0a1c3a', bg: SEM_ANG_CSS[i % 3], fontSize: 40, scale: 0.6 });
  const SEM_ESCONDE = '?';
  let semRotK = 1; // rótulos desta aba: 1,25 × no celular (área da cena estreita), como foi medido nos testes
  function semTxt(g, texto, x, z, est, y) {
    const s = makeTextSprite(texto, semRotK === 1 ? est : Object.assign({}, est, { scale: (est.scale || 1) * semRotK }));
    s.position.set(x, y === undefined ? 0.3 : y, z);
    s.userData.semTexto = texto;
    g.add(s);
    return s;
  }
  // rótulo de um segmento PQ, do lado de fora (longe do ponto c), afastado o bastante para não cobrir a linha
  function semRotSeg(g, p, q, c, texto, est, folga) {
    const m = { x: (p.x + q.x) / 2, z: (p.z + q.z) / 2 };
    let nx = -(q.z - p.z), nz = q.x - p.x; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
    if (nx * (m.x - c.x) + nz * (m.z - c.z) < 0) { nx = -nx; nz = -nz; }
    const s = semTxt(g, texto, m.x, m.z, est, 0.16);
    const d = (folga === undefined ? 0.1 : folga) + 1.2 * (Math.abs(nx) * s.scale.x / 2 + Math.abs(nz) * s.scale.y / 2);
    s.position.x += nx * d; s.position.z += nz * d;
    return s;
  }
  // letra de um vértice, para fora da figura (a partir do centro c)
  function semLetra(g, p, c, letra) {
    let dx = p.x - c.x, dz = p.z - c.z; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
    return semTxt(g, letra, p.x + dx * 0.42, p.z + dz * 0.42, SEM_EST.vert, 0.4);
  }
  function semSeg(g, p, q, cor, raio) { const m = makeEdgeCylinder({ x: p.x, y: 0, z: p.z }, { x: q.x, y: 0, z: q.z }, raio || 0.045, cor); g.add(m); return m; }
  function semPonto(g, p, r) { const m = sphereMesh(r || 0.085, VERTEX_MAT); m.position.set(p.x, 0, p.z); g.add(m); return m; }
  function semPreenche(g, pts, cor, op) {
    const sh = new THREE.Shape();
    pts.forEach((p, i) => (i ? sh.lineTo(p.x, p.z) : sh.moveTo(p.x, p.z)));
    sh.closePath();
    const geo = new THREE.ShapeGeometry(sh); geo.rotateX(Math.PI / 2);
    const m = new THREE.Mesh(geo, sharedStdMat(cor, { transparent: true, opacity: op, side: THREE.DoubleSide, roughness: 0.6, metalness: 0.05, depthWrite: false }));
    m.position.y = -0.01; g.add(m); return m;
  }
  // arco do ângulo em V entre VP e VQ (o menor), com o valor ao lado
  function semArco(g, V, P, Q, raio, i, texto) {
    const a1 = Math.atan2(P.z - V.z, P.x - V.x), a2 = Math.atan2(Q.z - V.z, Q.x - V.x);
    const { mesh, midAngle } = makeArc(V, a1, a2, raio, SEM_ANG[i % 3], 0.02);
    if (mesh) g.add(mesh);
    if (texto) {
      const s = semTxt(g, texto, V.x, V.z, semAngEst(i), 0.24);
      const d = raio + 0.12 + 1.1 * (Math.abs(Math.cos(midAngle)) * s.scale.x / 2 + Math.abs(Math.sin(midAngle)) * s.scale.y / 2);
      s.position.x += d * Math.cos(midAngle); s.position.z += d * Math.sin(midAngle);
    }
  }
  function semReto(g, V, P, Q, tam, cor) { // marca de ângulo reto em V, entre VP e VQ
    const u = { x: P.x - V.x, z: P.z - V.z }, w = { x: Q.x - V.x, z: Q.z - V.z }, lu = Math.hypot(u.x, u.z) || 1, lw = Math.hypot(w.x, w.z) || 1;
    addRightAngleMarker(g, V, { x: u.x / lu, z: u.z / lu }, { x: w.x / lw, z: w.z / lw }, tam, cor || 0xfdf9f1, 0.03);
  }
  function semCaixaPts(pts) {
    const b = { x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity };
    pts.forEach(p => { b.x0 = Math.min(b.x0, p.x); b.x1 = Math.max(b.x1, p.x); b.z0 = Math.min(b.z0, p.z); b.z1 = Math.max(b.z1, p.z); });
    b.w = b.x1 - b.x0; b.h = b.z1 - b.z0; return b;
  }
  // Escala do desenho desta aba: a cena inteira (as duas figuras, os objetos, as retas) fica sempre com o mesmo
  // tamanho no mundo (SEM_ALVO), qualquer que seja o número digitado: os rótulos têm sempre o mesmo tamanho em
  // relação à cena. Todas as medidas aparecem nos rótulos e no painel; a proporção entre as partes é exata.
  const SEM_ALVO = 8;
  function semEscalaDesenho(chave, S) {
    const k = S > 0 && isFinite(S) ? SEM_ALVO / S : 1;
    escalaFig[chave] = k; escalaAtual = k; escalaNota = ''; FX.escala = S > 0 && isFinite(S) ? S : 1;
    return k;
  }
  const semCentro = (pts) => ({ x: pts.reduce((s, p) => s + p.x, 0) / pts.length, z: pts.reduce((s, p) => s + p.z, 0) / pts.length });
  // Duas figuras (medidas reais) lado a lado ou uma embaixo da outra (a que deixa as figuras maiores na área livre:
  // no celular em pé, uma embaixo da outra), centradas, com um vão para o rótulo do meio; devolve-as no desenho.
  // folga: espaço (em unidades da cena) que os rótulos de fora ocupam além das figuras.
  function semAreaLivre() { const { w, h } = containerSize(), f = freeInsetsPx(); return { w: Math.max(80, w - f.l - f.r), h: Math.max(80, h - f.t - f.b) }; }
  function semLadoALado(P0, Q0, chave) {
    const b1 = semCaixaPts(P0), b2 = semCaixaPts(Q0), m = Math.max(b1.w, b2.w, b1.h, b2.h);
    // vão = 1/4 do comprimento total (cerca de 2 unidades da cena depois da escala: cabe o rótulo "× k" e os das bordas)
    const gH = (b1.w + b2.w) / 3, gV = (b1.h + b2.h) / 3;
    const H = { w: b1.w + gH + b2.w, h: Math.max(b1.h, b2.h) }, V = { w: Math.max(b1.w, b2.w), h: b1.h + gV + b2.h };
    const A = semAreaLivre(), folga = 0.35 * m;
    const vertical = Math.min(A.w / (V.w + folga * 2.2), A.h / (V.h + folga)) > 1.08 * Math.min(A.w / (H.w + folga), A.h / (H.h + folga * 2.2));
    const T = vertical ? V : H, gap = vertical ? gV : gH;
    const kd = semEscalaDesenho(chave, Math.max(T.w, T.h));
    let sx1, sz1, sx2, sz2;
    if (vertical) { sx1 = -(b1.x0 + b1.x1) / 2; sz1 = -T.h / 2 - b1.z0; sx2 = -(b2.x0 + b2.x1) / 2; sz2 = -T.h / 2 + b1.h + gap - b2.z0; }
    else { sx1 = -T.w / 2 - b1.x0; sz1 = -(b1.z0 + b1.z1) / 2; sx2 = -T.w / 2 + b1.w + gap - b2.x0; sz2 = -(b2.z0 + b2.z1) / 2; }
    const P = P0.map(p => ({ x: (p.x + sx1) * kd, z: (p.z + sz1) * kd })), Q = Q0.map(p => ({ x: (p.x + sx2) * kd, z: (p.z + sz2) * kd }));
    const meio = vertical ? { x: 0, z: (-T.h / 2 + b1.h + gap / 2) * kd } : { x: (-T.w / 2 + b1.w + gap / 2) * kd, z: 0 };
    return { P, Q, kd, vertical, meio, bP: semCaixaPts(P), bQ: semCaixaPts(Q) };
  }
  const semLinha = (lab, val, cls) => `<div class="stat-line"><span class="lab">${lab}</span><span class="num${cls ? ' ' + cls : ''}">${val}</span></div>`;
  const semCaixaF = (html) => `<div class="formula-box">${html}</div>`;
  const semG = (v) => fx(v, 1, { enxuto: true, milhar: Math.abs(v) >= 10000 }) + '°';

  // ---------- Fator k ----------
  function semDesenhaFator(g, S) {
    const f = S.fator, c = semFatorCalc(f), esc = S.esconder, tri = f.fig !== 'retangulo';
    ['semFatAbSlider', 'semFatBcSlider', 'semFatCaSlider'].forEach((id, i) => erroFigura(id, tri && !c.ok && i === c.lado ? 'Não existe triângulo: ' + c.reason : ''));
    infoCaixa('semKSlider', c.ok && (f.k > 20 || f.k < 0.05) ? `Com k = ${semN(f.k)}, uma figura fica bem menor que a outra no desenho: as medidas das duas estão no painel.` : '');
    if (!c.ok) {
      return { esmaecido: 'sem-fator', aviso: `Não existe triângulo com ${fe(f.ab)}, ${fe(f.bc)} e ${fe(f.ca)}`, titulo: 'Fator k', nome: null,
        banner: [`✗ Não existe triângulo com ${fe(f.ab)}, ${fe(f.bc)} e ${fe(f.ca)}: ${c.reason}`, 'fail'], painel: '' };
    }
    const k = f.k;
    let Q0 = c.pts.map(p => ({ x: p.x * k, z: p.z * k }));
    if (f.pos === 'girada') { const a = -120 * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a); Q0 = Q0.map(p => ({ x: p.x * ca - p.z * sa, z: p.x * sa + p.z * ca })); }
    else if (f.pos === 'refletida') Q0 = Q0.map(p => ({ x: -p.x, z: p.z }));
    const L = semLadoALado(c.pts, Q0, 'sem-fator'), P = L.P, Q = L.Q, n = P.length;
    guardarTriValido('sem-fator', P.map(p => ({ x: p.x / L.kd, z: p.z / L.kd })));
    const cP = semCentro(P), cQ = semCentro(Q);
    semPreenche(g, P, SEM_ORIG, 0.22); semPreenche(g, Q, SEM_COPIA, 0.22);
    const menor = Math.min(...c.lados) * L.kd, arcR = Math.max(0.18, Math.min(0.5, 0.3 * menor)), arcRQ = Math.max(0.18, Math.min(0.5, 0.3 * menor * k));
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, h = (i - 1 + n) % n;
      semSeg(g, P[i], P[j], SEM_LADO[i]); semSeg(g, Q[i], Q[j], SEM_LADO[i]);
      semRotSeg(g, P[i], P[j], cP, semN(c.lados[i]), semLadoEst(i));
      semRotSeg(g, Q[i], Q[j], cQ, esc ? SEM_ESCONDE : semN(c.ladosK[i]), semLadoEst(i));
      semPonto(g, P[i]); semPonto(g, Q[i]);
      semLetra(g, P[i], cP, c.letras[i]); semLetra(g, Q[i], cQ, c.letras[i] + PRIMO);
      if (tri) {
        semArco(g, P[i], P[h], P[j], arcR, i, menor >= 0.9 ? semG(c.angulos[i]) : null);
        semArco(g, Q[i], Q[h], Q[j], arcRQ, i, menor * k >= 0.9 ? semG(semAngulosTri(Q)[i]) : null);
      } else { semReto(g, P[i], P[h], P[j], Math.min(0.22, 0.25 * menor)); semReto(g, Q[i], Q[h], Q[j], Math.min(0.22, 0.25 * menor * k)); }
    }
    // perímetro e área: embaixo de cada figura (lado a lado) ou à direita dela (uma embaixo da outra)
    const medidas = (b, linhas) => linhas.forEach(([t, est], i) => {
      const s = semTxt(g, t, (b.x0 + b.x1) / 2, Math.max(L.bP.z1, L.bQ.z1) + 0.9 + i * 0.5, est);
      if (L.vertical) { s.position.x = b.x1 + 0.75 + 1.1 * s.scale.x / 2; s.position.z = (b.z0 + b.z1) / 2 + (i - 0.5) * 0.5; }
    });
    medidas(L.bP, [[`P = ${semN(c.P)}`, SEM_EST.medida], [`S ${semEq(c.S)}`, SEM_EST.medida]]);
    medidas(L.bQ, [[esc ? `P${PRIMO} = ${SEM_ESCONDE}` : `P${PRIMO} ${semEq(c.PK)}`, esc ? SEM_EST.medida : SEM_EST.resp], [esc ? `S${PRIMO} = ${SEM_ESCONDE}` : `S${PRIMO} ${semEq(c.SK)}`, esc ? SEM_EST.medida : SEM_EST.resp]]);
    semTxt(g, `× ${semN(k)}`, L.meio.x, L.meio.z, SEM_EST.k);
    semUltimo = { tipo: 'fator', P, Q, kd: L.kd, vertical: L.vertical };
    const nomeF = tri ? 'Triângulos' : 'Retângulos', tipoK = c.tipoK === 'igual' ? 'mesmo tamanho' : c.tipoK;
    const o = (v) => (esc ? SEM_ESCONDE : v);
    let h = semLinha('Fator k', `${semN(k)} (${tipoK})`, 'yellow');
    c.nomes.forEach((nm, i) => {
      const nm2 = nm.split('').join(PRIMO) + PRIMO;
      h += semLinha(`${nm} → ${nm2}`, `${semN(c.lados[i])} → ${o(semN(c.ladosK[i]))}`);
    });
    h += semLinha(`Razão de cada par (${c.nomes[0].split('').join(PRIMO) + PRIMO} ÷ ${c.nomes[0]}…)`, o(semN(k)), 'yellow');
    if (tri) c.letras.split('').forEach((Lt, i) => { h += semLinha(`Ângulo ${Lt} = ângulo ${Lt}${PRIMO}`, semG(c.angulos[i]), 'orange'); });
    else h += semLinha('Ângulos', 'todos de 90° nas duas', 'orange');
    h += semLinha('Perímetro P', semN(c.P)) + semLinha(`P${PRIMO} = k × P`, o(`${semN(k)} × ${semN(c.P)} ${semEq(c.PK)}`), 'green');
    h += semLinha('Área S', semEq(c.S).replace(/^= /, '')) + semLinha(`S${PRIMO} = k² × S`, o(`${semN(k)}² × ${semExato(c.S) ? semN(c.S) : 'S'} ${semEq(c.SK)}`), 'green');
    h += semCaixaF('Figuras semelhantes: <b>ângulos iguais</b> e <b>lados proporcionais</b> (todos × k).<br>Perímetro × k · área × k × k = k²<br>k maior que 1: ampliação · entre 0 e 1: redução');
    return { titulo: 'Fator k', nome: `${nomeF} semelhantes · k = ${semN(k)} (${tipoK})`, painel: h, banner: null };
  }

  // ---------- Semelhante? (duas figuras) ----------
  function semPosto(v) { // posição de cada valor na ordem crescente (menor = 0)
    const idx = v.map((x, i) => i).sort((a, b) => v[a] - v[b] || a - b), r = [];
    idx.forEach((i, p) => { r[i] = p; });
    return r;
  }
  function semDesenhaCompara(g, S) {
    const C = S.compara, esc = S.esconder, NOMES = ['menor', 'médio', 'maior'];
    let r, P0, Q0, nomeF, rotulos1, rotulos2, linhas = [], h = '', titulo = 'Semelhante?';
    if (C.cmp === 'angulos') {
      r = semComparaAngulos(C.a1, C.a2); nomeF = 'triângulos pelos ângulos';
      [[C.a1, r.t1, ['semCmpG1aSlider', 'semCmpG1bSlider'], 1], [C.a2, r.t2, ['semCmpG2aSlider', 'semCmpG2bSlider'], 2]].forEach(([a, t, ids, n]) => {
        erroFigura(ids[0], '');
        erroFigura(ids[1], t.ok ? '' : `Não existe triângulo ${n} com ângulos de ${fe(a[0])}° e ${fe(a[1])}°: ${fe(a[0])}° + ${fe(a[1])}° = ${fe(a[0] + a[1])}°, e os três ângulos de um triângulo somam 180°.`);
      });
      if (!r.ok) {
        const qual = !r.t1.ok ? 1 : 2, a = qual === 1 ? C.a1 : C.a2;
        return { titulo, nome: null, painel: '', banner: [`✗ Não existe triângulo ${qual} com ângulos de ${fe(a[0])}° e ${fe(a[1])}°: a soma dos três ângulos de um triângulo é 180°.`, 'fail'],
          vazio: `Não existe triângulo ${qual} com ângulos de ${fe(a[0])}° e ${fe(a[1])}°` };
      }
      P0 = r.t1.pts; Q0 = r.t2.pts;
    } else if (C.cmp === 'retangulos') {
      r = semComparaRet(C.r1, C.r2); nomeF = 'retângulos';
      P0 = [{ x: 0, z: 0 }, { x: C.r1[0], z: 0 }, { x: C.r1[0], z: -C.r1[1] }, { x: 0, z: -C.r1[1] }];
      Q0 = [{ x: 0, z: 0 }, { x: C.r2[0], z: 0 }, { x: C.r2[0], z: -C.r2[1] }, { x: 0, z: -C.r2[1] }];
    } else {
      r = semComparaLados(C.l1, C.l2); nomeF = 'triângulos pelos lados';
      [[r.t1, ['semCmpL1aSlider', 'semCmpL1bSlider', 'semCmpL1cSlider'], 1], [r.t2, ['semCmpL2aSlider', 'semCmpL2bSlider', 'semCmpL2cSlider'], 2]].forEach(([t, ids, n]) => {
        ids.forEach((id, i) => erroFigura(id, !t.ok && i === t.lado ? `Não existe triângulo ${n}: ${t.reason}` : ''));
      });
      if (!r.ok) {
        const qual = !r.t1.ok ? 1 : 2, l = qual === 1 ? C.l1 : C.l2, t = qual === 1 ? r.t1 : r.t2;
        return { titulo, nome: null, painel: '', banner: [`✗ Não existe triângulo ${qual} com lados ${fe(l[0])}, ${fe(l[1])} e ${fe(l[2])}: ${t.reason}`, 'fail'],
          vazio: `Não existe triângulo ${qual} com lados ${fe(l[0])}, ${fe(l[1])} e ${fe(l[2])}` };
      }
      P0 = r.t1.pts; Q0 = r.t2.pts;
    }
    const L = semLadoALado(P0, Q0, 'sem-compara'), P = L.P, Q = L.Q, cP = semCentro(P), cQ = semCentro(Q);
    semPreenche(g, P, SEM_ORIG, 0.22); semPreenche(g, Q, SEM_COPIA, 0.22);
    const desenhaLados = (pts, cc, lados, letras) => {
      const n = pts.length, posto = semPosto(lados.slice(0, n === 4 ? 2 : 3));
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, cor = n === 4 ? posto[i % 2] : posto[i];
        semSeg(g, pts[i], pts[j], SEM_LADO[cor]);
        if (n === 3 || i < 2) semRotSeg(g, pts[i], pts[j], cc, semN(lados[i % lados.length]), semLadoEst(cor));
        semPonto(g, pts[i]);
        semLetra(g, pts[i], cc, letras[i]);
      }
    };
    const menorD = (pts) => Math.min(...pts.map((p, i) => dist(p, pts[(i + 1) % pts.length])));
    if (C.cmp === 'angulos') {
      [[P, cP, C.a1, r.t1.gama, 'ABC'], [Q, cQ, C.a2, r.t2.gama, 'DEF']].forEach(([pts, cc, a, ga, let3]) => {
        const ang = [a[0], a[1], ga], posto = semPosto(ang), arcR = Math.max(0.2, Math.min(0.55, 0.3 * menorD(pts)));
        for (let i = 0; i < 3; i++) {
          semSeg(g, pts[i], pts[(i + 1) % 3], 0xe0483e); semPonto(g, pts[i]); semLetra(g, pts[i], cc, let3[i]);
          semArco(g, pts[i], pts[(i + 2) % 3], pts[(i + 1) % 3], arcR, posto[i], i === 2 && esc ? SEM_ESCONDE : semG(ang[i]));
        }
      });
      if (!esc) {
        linhas.push([`Triângulo 1: ${r.g1.map(semG).join(', ')}`, SEM_EST.info], [`Triângulo 2: ${r.g2.map(semG).join(', ')}`, SEM_EST.info]);
        linhas.push(r.semelhantes ? ['✓ Semelhantes: os três ângulos são iguais', SEM_EST.ok] : ['✗ Não são semelhantes: os ângulos não são os mesmos', SEM_EST.nao]);
      }
      h += semLinha('Triângulo ABC', `${semG(C.a1[0])}, ${semG(C.a1[1])} e C ${esc ? '= ?' : '= ' + semG(r.t1.gama)}`);
      h += semLinha('Triângulo DEF', `${semG(C.a2[0])}, ${semG(C.a2[1])} e F ${esc ? '= ?' : '= ' + semG(r.t2.gama)}`);
      h += semLinha('Terceiro ângulo', esc ? SEM_ESCONDE : `180° − ${semG(C.a1[0])} − ${semG(C.a1[1])} = ${semG(r.t1.gama)}`, 'orange');
      h += semLinha('Conclusão', esc ? SEM_ESCONDE : (r.semelhantes ? '✓ semelhantes' : '✗ não semelhantes'), r.semelhantes ? 'green' : 'red');
      h += semCaixaF('Dois triângulos são semelhantes quando têm os <b>três ângulos iguais</b> (dois iguais já bastam: o terceiro é 180° menos os outros dois). O tamanho não importa.');
    } else {
      const quad = C.cmp === 'retangulos';
      desenhaLados(P, cP, quad ? C.r1 : C.l1, quad ? 'ABCD' : 'ABC');
      desenhaLados(Q, cQ, quad ? C.r2 : C.l2, quad ? 'EFGH' : 'DEF');
      if (quad) [P, Q].forEach(pts => { const t = Math.min(0.22, 0.25 * menorD(pts)); for (let i = 0; i < 4; i++) semReto(g, pts[i], pts[(i + 3) % 4], pts[(i + 1) % 4], t); });
      else [P, Q].forEach((pts) => { const arcR = Math.max(0.18, Math.min(0.45, 0.28 * menorD(pts))); for (let i = 0; i < 3; i++) semArco(g, pts[i], pts[(i + 2) % 3], pts[(i + 1) % 3], arcR, 0, null); });
      const nomesR = quad ? ['menor', 'maior'] : NOMES;
      if (!esc) {
        r.a.forEach((v, i) => linhas.push([`${nomesR[i]}: ${semN(r.b[i])} ÷ ${semN(v)} ${semEq(r.razoes[i])}`, semLadoEst(i)]));
        linhas.push(r.semelhantes ? [`✓ Semelhantes: k ${semEq(r.k)}`, SEM_EST.ok] : ['✗ Não são semelhantes: as razões são diferentes', SEM_EST.nao]);
      }
      const f1 = quad ? `${semN(C.r1[0])} por ${semN(C.r1[1])}` : C.l1.map(v => semN(v)).join(', '), f2 = quad ? `${semN(C.r2[0])} por ${semN(C.r2[1])}` : C.l2.map(v => semN(v)).join(', ');
      h += semLinha(quad ? 'Retângulo 1' : 'Triângulo 1', f1) + semLinha(quad ? 'Retângulo 2' : 'Triângulo 2', f2);
      if (quad) h += semLinha('Ângulos', 'todos de 90° nos dois', 'orange');
      r.a.forEach((v, i) => { h += semLinha(`${nomesR[i]} ÷ ${nomesR[i]}`, esc ? SEM_ESCONDE : `${semN(r.b[i])} ÷ ${semN(v)} ${semEq(r.razoes[i])}`, 'yellow'); });
      h += semLinha('Conclusão', esc ? SEM_ESCONDE : (r.semelhantes ? `✓ semelhantes (k ${semEq(r.k)})` : '✗ não semelhantes'), r.semelhantes ? 'green' : 'red');
      h += semCaixaF(quad
        ? 'Retângulos têm sempre os 4 ângulos de 90°, mas isso <b>não basta</b>: só são semelhantes se os lados correspondentes (menor com menor, maior com maior) tiverem a mesma razão.'
        : 'Compare <b>menor com menor, médio com médio, maior com maior</b>. Semelhantes: as três razões são iguais (todos os lados × k). Somar o mesmo número aos lados não dá figura semelhante.');
    }
    const z0 = Math.max(L.bP.z1, L.bQ.z1) + 0.95;
    linhas.forEach(([t, est], i) => semTxt(g, t, L.vertical ? 0 : L.meio.x, z0 + i * 0.48, est));
    semUltimo = { tipo: 'compara', P, Q, kd: L.kd, r, vertical: L.vertical };
    return { titulo, nome: 'Semelhantes? Comparar ' + nomeF, painel: h, banner: null };
  }

  // ---------- Paralela a um lado (ADE e ABC) ----------
  function semDesenhaParalela(g, S) {
    const p = S.paralela, c = semParalelaCalc(p), esc = S.esconder, oposto = p.pos === 'oposto';
    const ids = { AD: 'semParAdSlider', DE: 'semParDeSlider', EA: 'semParAeSlider', AB: oposto ? 'semParAbSlider' : 'semParDbSlider', BC: 'semParBcSlider', CA: 'semParAcSlider' };
    Object.values(ids).forEach(id => erroFigura(id, ''));
    if (!c.ok) {
      const nm = (c.triangulo === 'ADE' ? ['AD', 'DE', 'EA'] : ['AB', 'BC', 'CA'])[c.lado];
      erroFigura(ids[nm], `Não existe triângulo ${c.triangulo}: ${c.reason}`);
      return { esmaecido: 'sem-paralela', aviso: `Não existe triângulo ${c.triangulo} com essas medidas`, titulo: 'Paralela ao lado', nome: null,
        banner: [`✗ Não existe triângulo ${c.triangulo}: ${c.reason}`, 'fail'], painel: '' };
    }
    const xa = (c.AB * c.AB - c.AC * c.AC + c.BC * c.BC) / (2 * c.BC), za = -Math.sqrt(Math.max(0, c.AB * c.AB - xa * xa));
    const A0 = { x: xa, z: za }, B0 = { x: 0, z: 0 }, C0 = { x: c.BC, z: 0 }, sg = oposto ? -1 : 1;
    const D0 = { x: A0.x + sg * c.r * (B0.x - A0.x), z: A0.z + sg * c.r * (B0.z - A0.z) }, E0 = { x: A0.x + sg * c.r * (C0.x - A0.x), z: A0.z + sg * c.r * (C0.z - A0.z) };
    const bb = semCaixaPts([A0, B0, C0, D0, E0]);
    const kd = semEscalaDesenho('sem-paralela', Math.max(bb.w, bb.h));
    const cx = (bb.x0 + bb.x1) / 2, cz = (bb.z0 + bb.z1) / 2, T = (q) => ({ x: (q.x - cx) * kd, z: (q.z - cz) * kd });
    const A = T(A0), B = T(B0), C = T(C0), D = T(D0), E = T(E0);
    guardarTriValido('sem-paralela', [A, B, C].map(q => ({ x: q.x / kd, z: q.z / kd })));
    semPreenche(g, [A, B, C], SEM_ORIG, 0.18); semPreenche(g, [A, D, E], SEM_COPIA, 0.32);
    semSeg(g, A, B, 0xe0483e); semSeg(g, B, C, 0xe0483e); semSeg(g, C, A, 0xe0483e);
    if (oposto) { semSeg(g, A, D, 0xf0891c); semSeg(g, A, E, 0xf0891c); }
    semSeg(g, D, E, 0xf0891c, 0.055);
    const cABC = semCentro([A, B, C]), cADE = semCentro([A, D, E]);
    [A, B, C, D, E].forEach(q => semPonto(g, q));
    if (oposto) {
      // A fica entre os dois triângulos: a letra vai para o lado livre (entre as semirretas AB e AE)
      const uB = { x: B.x - A.x, z: B.z - A.z }, uC = { x: C.x - A.x, z: C.z - A.z }, lB = Math.hypot(uB.x, uB.z), lC = Math.hypot(uC.x, uC.z);
      const dA = { x: uB.x / lB - uC.x / lC, z: uB.z / lB - uC.z / lC };
      semLetra(g, A, { x: A.x - dA.x, z: A.z - dA.z }, 'A');
      semLetra(g, B, cABC, 'B'); semLetra(g, C, cABC, 'C'); semLetra(g, D, cADE, 'D'); semLetra(g, E, cADE, 'E');
    } else [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E']].forEach(([q, l]) => semLetra(g, q, cABC, l));
    const calcAde = p.med !== 'abc'; // digitados no ADE: calcula BC, AC (e EC)
    const val = (v, calculado) => (calculado && esc ? SEM_ESCONDE : semN(v));
    const est = (calculado) => (calculado ? (esc ? SEM_EST.info : SEM_EST.resp) : SEM_EST.info);
    const rot = (P1, P2, cc, nome, v, calculado) => semRotSeg(g, P1, P2, cc, `${nome} = ${val(v, calculado)}`, est(calculado));
    const aeCalc = !calcAde || p.reto, acCalc = calcAde || p.reto;
    if (!oposto) {
      rot(A, D, cABC, 'AD', c.AD, false); rot(D, B, cABC, 'DB', c.DB, false);
      rot(A, E, cABC, 'AE', c.AE, !calcAde); rot(E, C, cABC, 'EC', c.EC, true);
      rot(D, E, A, 'DE', c.DE, !calcAde); rot(B, C, A, 'BC', c.BC, calcAde);
    } else {
      rot(A, D, cADE, 'AD', c.AD, false); rot(A, B, cABC, 'AB', c.AB, false);
      rot(A, E, cADE, 'AE', c.AE, !calcAde); rot(A, C, cABC, 'AC', c.AC, calcAde);
      rot(D, E, A, 'DE', c.DE, !calcAde); rot(B, C, A, 'BC', c.BC, calcAde);
    }
    if (p.reto) { const t = Math.min(0.24, 0.3 * Math.min(dist(A, D), dist(D, E)) + 0.02); semReto(g, D, A, E, t); semReto(g, B, A, C, Math.min(0.28, 0.3 * Math.min(dist(A, B), dist(B, C)))); }
    semUltimo = { tipo: 'paralela', A, B, C, D, E, kd, c };
    const o = (v, calculado) => (calculado && esc ? SEM_ESCONDE : v);
    let h = semLinha('Razão r = AD ÷ AB', `${semN(c.AD)} ÷ ${semN(c.AB)} ${semEq(c.r)}`, 'yellow') + semLinha('Fator k = AB ÷ AD', semEq(c.k).replace(/^= /, ''), 'yellow');
    h += semLinha('AD', semN(c.AD)) + (oposto ? semLinha('AB', semN(c.AB)) : semLinha('DB', semN(c.DB)) + semLinha('AB = AD + DB', semN(c.AB)));
    if (calcAde) {
      h += semLinha('DE', semN(c.DE)) + semLinha('AE', p.reto ? `√(AD² + DE²) ${semEq(c.AE)}` : semN(c.AE));
      h += semLinha('BC = DE × AB ÷ AD', o(`${semN(c.DE)} × ${semN(c.AB)} ÷ ${semN(c.AD)} ${semEq(c.BC)}`, true), 'green');
      h += semLinha('AC = AE × AB ÷ AD', o(`${semN(c.AE)} × ${semN(c.AB)} ÷ ${semN(c.AD)} ${semEq(c.AC)}`, true), 'green');
    } else {
      h += semLinha('BC', semN(c.BC)) + semLinha('AC', p.reto ? `√(AB² + BC²) ${semEq(c.AC)}` : semN(c.AC));
      h += semLinha('DE = BC × AD ÷ AB', o(`${semN(c.BC)} × ${semN(c.AD)} ÷ ${semN(c.AB)} ${semEq(c.DE)}`, true), 'green');
      h += semLinha('AE = AC × AD ÷ AB', o(`${semN(c.AC)} × ${semN(c.AD)} ÷ ${semN(c.AB)} ${semEq(c.AE)}`, true), 'green');
    }
    if (!oposto) {
      h += semLinha('EC = AC − AE', o(semEq(c.EC).replace(/^= /, ''), true), 'green');
      h += semLinha('Tales: AD ÷ DB', `${semN(c.AD)} ÷ ${semN(c.DB)} ${semEq(c.AD / c.DB)}`) + semLinha('Tales: AE ÷ EC', o(`${semN(c.AE)} ÷ ${semN(c.EC)} ${semEq(c.AE / c.EC)}`, true));
    }
    h += semCaixaF(oposto
      ? 'Os ângulos em A são opostos pelo vértice (iguais) e, com DE paralelo a BC, os outros também são iguais: <b>ADE e ABC são semelhantes</b>. AD corresponde a AB, AE a AC e DE a BC.'
      : 'DE paralelo a BC: o ângulo A é comum e os ângulos em D e E são iguais aos de B e C. <b>ADE e ABC são semelhantes</b>: AD ÷ AB = AE ÷ AC = DE ÷ BC. Cuidado: AD corresponde a AB (o lado inteiro), não a DB.');
    return { titulo: 'Paralela ao lado', nome: oposto ? 'Triângulos ADE e ABC opostos pelo vértice A' : 'DE paralelo a BC: o triângulo ADE é semelhante ao ABC', painel: h, banner: null };
  }

  // ---------- Sombras ----------
  const SEM_NOMES = { estaca: ['estaca', 'poste'], pessoa: ['pessoa', 'árvore'], torre: ['vara', 'torre'] };
  // objeto em pé (no grupo da cena, "para cima" = −z): forma simples conforme o nome; x = pé, h = altura (desenho)
  function semObjeto(cena, tipo, x, h) {
    const add = (m) => { cena.add(m); return m; };
    if (tipo === 'pessoa') {
      const r = Math.min(0.14, 0.08 * h + 0.03);
      add(makeEdgeCylinder({ x, y: 0, z: 0 }, { x, y: 0, z: -0.82 * h }, r, 0x4fc3f7));
      add(sphereMesh(Math.min(0.09 * h, 0.5), sharedStdMat(0xf2c9a0))).position.set(x, 0, -0.91 * h);
      return Math.max(r, 0.09 * h);
    }
    if (tipo === 'árvore') {
      const rc = Math.min(0.22 * h, 1.1), rt = Math.min(0.09, 0.04 * h + 0.03);
      add(makeEdgeCylinder({ x, y: 0, z: 0 }, { x, y: 0, z: -(h - rc) }, rt, 0x8b5a2b));
      add(sphereMesh(rc, sharedStdMat(0x2f9e5a, { roughness: 0.8, metalness: 0 }))).position.set(x, 0, -(h - rc));
      return rc;
    }
    if (tipo === 'torre') {
      const w = Math.min(0.14 * h, 0.9), hb = 0.78 * h;
      const corpo = add(new THREE.Mesh(new THREE.BoxGeometry(w, w, hb), sharedStdMat(0xe8e1d0, { roughness: 0.8, metalness: 0 })));
      corpo.position.set(x, 0, -hb / 2);
      const teto = add(new THREE.Mesh(new THREE.ConeGeometry(w * 0.72, h - hb, 4), sharedStdMat(0xc8372d, { roughness: 0.7, metalness: 0 })));
      teto.rotation.x = -Math.PI / 2; teto.position.set(x, 0, -(hb + (h - hb) / 2));
      return w / 2;
    }
    const r = tipo === 'poste' ? Math.min(0.08, 0.02 * h + 0.03) : Math.min(0.06, 0.03 * h + 0.02);
    add(makeEdgeCylinder({ x, y: 0, z: 0 }, { x, y: 0, z: -h }, r, tipo === 'poste' ? 0x9aa3b2 : 0xd8b26e));
    if (tipo === 'poste') add(sphereMesh(Math.max(r * 1.8, 0.08), sharedStdMat(0xffe08a, { emissive: 0x806010, emissiveIntensity: 0.6 }))).position.set(x, 0, -h);
    return r;
  }
  function semAplicaPe(v) {
    semPe = v;
    if (semCena) {
      const gz = semCena.userData.gz || 0;
      semCena.rotation.x = v * Math.PI / 2;
      semCena.position.set(0, -gz * v, gz * (1 - v));
    }
    requestRender();
  }
  function semTemPe() { return state.mode === 'semelhanca' && state.sem.tipo === 'sombras'; }
  function semDesenhaSombras(g, S) {
    const s = S.sombras, c = semSombraCalc(s), esc = S.esconder, nomes = SEM_NOMES[s.nomes] || SEM_NOMES.estaca;
    const H = Math.max(c.h1, c.h2), gap = Math.max(0.6, 0.3 * Math.max(H, c.s1 + c.s2)), X2 = c.s1 + gap, total = X2 + c.s2;
    const kd = semEscalaDesenho('sem-sombras', Math.max(total, H));
    const cena = new THREE.Group(); cena.userData.gz = H / 2 * kd; g.add(cena); semCena = cena;
    if (!(camAnim && camAnim.pe)) semPe = view2D ? 0 : 1;
    const ox = -total / 2 * kd;
    const obj = [[ox, c.h1 * kd, c.s1 * kd, nomes[0], false, false], [ox + X2 * kd, c.h2 * kd, c.s2 * kd, nomes[1], s.sabe !== 'altura', s.sabe === 'altura']];
    // chão: linha (2D) e faixa de terra (3D, no plano do chão; de frente na vista 2D ela não aparece)
    const x0 = ox - 0.9, x1 = ox + total * kd + 0.9;
    semSeg(cena, { x: x0, z: 0 }, { x: x1, z: 0 }, 0x6b7a99, 0.03);
    const chao = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 3.2), sharedStdMat(0x5b4a32, { transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false, roughness: 1, metalness: 0 }));
    chao.position.set((x0 + x1) / 2, 0, 0.012); cena.add(chao);
    const dirSol = { x: -c.s1, z: -c.h1 }, ld = Math.hypot(dirSol.x, dirSol.z); dirSol.x /= ld; dirSol.z /= ld;
    const pts = {};
    obj.forEach(([x, h, sm, nome, hCalc, sCalc], i) => {
      const meia = semObjeto(cena, nome, x, h);
      const pe = { x, z: 0 }, topo = { x, z: -h }, ponta = { x: x + sm, z: 0 };
      // sombra: faixa escura no chão, de pé até a ponta
      const sombra = new THREE.Mesh(new THREE.BoxGeometry(Math.max(1e-4, sm), 0.7, 0.1), sharedStdMat(0x050d1c, { transparent: true, opacity: 0.78, roughness: 1, metalness: 0 }));
      sombra.position.set(x + sm / 2, 0, -0.05); cena.add(sombra);
      // raios de sol paralelos (três por objeto, um atrás do outro na vista 3D), passando pelo topo até a ponta da sombra
      const ext = 0.55 + 0.12 * H * kd;
      [-0.45, 0, 0.45].forEach((y, k) => addDashedSegment3D(cena, { x: topo.x + dirSol.x * ext, y, z: topo.z + dirSol.z * ext }, { x: ponta.x, y, z: 0 }, 0xffc72c, k === 1 ? 0.028 : 0.016));
      semReto(cena, pe, topo, ponta, Math.min(0.22, 0.25 * Math.min(h, sm) + 0.02));
      semArco(cena, ponta, pe, topo, Math.max(0.2, Math.min(0.5, 0.3 * Math.min(sm, h))), 0, semG(c.elev));
      const hTxt = hCalc && esc ? SEM_ESCONDE : semN(i ? c.h2 : c.h1) + ' m', sTxt = sCalc && esc ? SEM_ESCONDE : semN(i ? c.s2 : c.s1) + ' m';
      const baixo = h < 1.8; // objeto baixo no desenho: a altura vai para cima dele (ao lado, encostaria no ângulo do sol)
      const sh = semTxt(cena, hTxt, x, baixo ? -h - 0.95 : -h / 2, hCalc && !esc ? SEM_EST.resp : SEM_EST.info);
      if (!baixo) sh.position.x -= meia + 0.15 + 1.15 * sh.scale.x / 2;
      semTxt(cena, sTxt, x + sm / 2, 0.42, sCalc && !esc ? SEM_EST.resp : SEM_EST.info);
      semTxt(cena, nome, x, -h - 0.42, SEM_EST.nome);
      pts['pe' + (i + 1)] = pe; pts['topo' + (i + 1)] = topo; pts['ponta' + (i + 1)] = ponta;
    });
    const t1 = pts.topo1, sol = { x: t1.x + dirSol.x * (1.1 + 0.18 * H * kd), z: t1.z + dirSol.z * (1.1 + 0.18 * H * kd) };
    const solM = sphereMesh(0.34, sharedStdMat(0xffc72c, { emissive: 0xffa000, emissiveIntensity: 0.8 })); solM.position.set(sol.x, 0, sol.z); cena.add(solM);
    semTxt(cena, 'Sol', sol.x, sol.z - 0.62, SEM_EST.nome);
    semAplicaPe(semPe);
    semUltimo = Object.assign({ tipo: 'sombras', kd, c }, pts);
    const o = (v, calc) => (calc && esc ? SEM_ESCONDE : v);
    let h = semLinha(`${nomes[0]}: altura ÷ sombra`, `${semN(c.h1)} ÷ ${semN(c.s1)} ${semEq(c.razao)}`, 'yellow');
    h += semLinha('Ângulo do sol (nos dois)', semG(c.elev), 'orange');
    if (s.sabe === 'altura') {
      h += semLinha(`${nomes[1]}: altura`, semN(c.h2) + ' m');
      h += semLinha(`${nomes[1]}: sombra = altura × ${semN(c.s1)} ÷ ${semN(c.h1)}`, o(`${semN(c.h2)} × ${semN(c.s1)} ÷ ${semN(c.h1)} ${semEq(c.s2)} m`, true), 'green');
    } else {
      h += semLinha(`${nomes[1]}: sombra`, semN(c.s2) + ' m');
      h += semLinha(`${nomes[1]}: altura = sombra × ${semN(c.h1)} ÷ ${semN(c.s1)}`, o(`${semN(c.s2)} × ${semN(c.h1)} ÷ ${semN(c.s1)} ${semEq(c.h2)} m`, true), 'green');
    }
    h += semLinha(`${nomes[1]}: altura ÷ sombra`, o(`${semN(c.h2)} ÷ ${semN(c.s2)} ${semEq(c.h2 / c.s2)}`, true));
    h += semCaixaF('No mesmo instante, os raios de sol chegam <b>paralelos</b>: os dois triângulos (objeto, sombra e raio) têm os mesmos ângulos e são semelhantes. Por isso altura ÷ sombra dá o mesmo número para os dois.');
    return { titulo: 'Sombras', nome: 'Sombras no mesmo instante: raios de sol paralelos', painel: h, banner: null };
  }

  // ---------- Teorema de Tales ----------
  function semDesenhaTales(g, S) {
    const t = S.tales, c = semTalesCalc(t), esc = S.esconder, total = t.sabe === 'total';
    const rad = Math.PI / 180, s75 = Math.sin(75 * rad);
    let th1, th2;
    if (c.k >= 1) { th1 = 75 * rad; th2 = Math.asin(Math.min(1, s75 / c.k)); } else { th2 = 75 * rad; th1 = Math.asin(Math.min(1, c.k * s75)); }
    const u1 = { x: Math.cos(th1), z: Math.sin(th1) }, u2 = { x: -Math.cos(th2), z: Math.sin(th2) };
    const A0 = { x: 0, z: 0 }, B0 = { x: c.a1 * u1.x, z: c.a1 * u1.z }, C0 = { x: (c.a1 + c.a2) * u1.x, z: (c.a1 + c.a2) * u1.z };
    const gapX = 0.18 * Math.max(c.a1 + c.a2, c.total) + 0.5;
    const D0 = { x: Math.max(A0.x, C0.x) + c.total * Math.cos(th2) + gapX, z: 0 };
    const E0 = { x: D0.x + c.b1 * u2.x, z: c.b1 * u2.z }, F0 = { x: D0.x + c.total * u2.x, z: c.total * u2.z };
    const bb = semCaixaPts([A0, B0, C0, D0, E0, F0]), mx = 0.05 * bb.w + 0.6;
    const kd = semEscalaDesenho('sem-tales', Math.max(bb.w + 2 * mx, bb.h));
    const cx = (bb.x0 + bb.x1) / 2, cz = (bb.z0 + bb.z1) / 2, T = (q) => ({ x: (q.x - cx) * kd, z: (q.z - cz) * kd });
    const A = T(A0), B = T(B0), C = T(C0), D = T(D0), E = T(E0), F = T(F0);
    const xa = T({ x: bb.x0 - mx, z: 0 }).x, xb = T({ x: bb.x1 + mx, z: 0 }).x;
    [[A, 'r'], [B, 's'], [C, 't']].forEach(([q, nm]) => { semSeg(g, { x: xa, z: q.z }, { x: xb, z: q.z }, 0xd8dee9, 0.03); semTxt(g, nm, xb + 0.35, q.z, SEM_EST.nome); });
    const ext = 0.45;
    const prolonga = (P1, P2) => { const dx = P2.x - P1.x, dz = P2.z - P1.z, l = Math.hypot(dx, dz) || 1; return [{ x: P1.x - dx / l * ext, z: P1.z - dz / l * ext }, { x: P2.x + dx / l * ext, z: P2.z + dz / l * ext }]; };
    const [t1a, t1b] = prolonga(A, C), [t2a, t2b] = prolonga(D, F);
    semSeg(g, t1a, A, 0xe0483e, 0.035); semSeg(g, C, t1b, 0xe0483e, 0.035); semSeg(g, t2a, D, 0xe0483e, 0.035); semSeg(g, F, t2b, 0xe0483e, 0.035);
    semSeg(g, A, B, SEM_LADO[0]); semSeg(g, B, C, SEM_LADO[1]); semSeg(g, D, E, SEM_LADO[0]); semSeg(g, E, F, SEM_LADO[1]);
    const meio = { x: (A.x + D.x) / 2, z: (A.z + F.z) / 2 };
    [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [F, 'F']].forEach(([q, l], i) => {
      semPonto(g, q);
      const lado = i < 3 ? 1 : -1, s = semTxt(g, l, q.x, q.z - 0.3, SEM_EST.vert, 0.4);
      s.position.x += lado * (0.22 + s.scale.x / 2);
    });
    const b1Calc = total, b2Calc = true;
    const v = (x, calc) => (calc && esc ? SEM_ESCONDE : semN(x));
    semRotSeg(g, A, B, meio, `AB = ${semN(c.a1)}`, semLadoEst(0)); semRotSeg(g, B, C, meio, `BC = ${semN(c.a2)}`, semLadoEst(1));
    semRotSeg(g, D, E, meio, `DE = ${v(c.b1, b1Calc)}`, b1Calc && !esc ? SEM_EST.resp : semLadoEst(0)); semRotSeg(g, E, F, meio, `EF = ${v(c.b2, b2Calc)}`, !esc ? SEM_EST.resp : semLadoEst(1));
    if (total) semRotSeg(g, D, F, meio, `DF = ${semN(c.total)}`, SEM_EST.info, 1.0);
    semUltimo = { tipo: 'tales', A, B, C, D, E, F, kd, c };
    const o = (x, calc) => (calc && esc ? SEM_ESCONDE : x);
    let h = semLinha('Transversal 1: AB ÷ BC', `${semN(c.a1)} ÷ ${semN(c.a2)} ${semEq(c.razao)}`, 'yellow');
    if (total) {
      h += semLinha('DF (o total)', semN(c.total));
      h += semLinha('k = DF ÷ (AB + BC)', `${semN(c.total)} ÷ ${semN(c.a1 + c.a2)} ${semEq(c.k)}`, 'yellow');
      h += semLinha('DE = AB × k', o(`${semN(c.a1)} × ${semN(c.k)} ${semEq(c.b1)}`, true), 'green');
      h += semLinha('EF = BC × k', o(`${semN(c.a2)} × ${semN(c.k)} ${semEq(c.b2)}`, true), 'green');
    } else {
      h += semLinha('DE', semN(c.b1)) + semLinha('k = DE ÷ AB', `${semN(c.b1)} ÷ ${semN(c.a1)} ${semEq(c.k)}`, 'yellow');
      h += semLinha('EF = BC × DE ÷ AB', o(`${semN(c.a2)} × ${semN(c.b1)} ÷ ${semN(c.a1)} ${semEq(c.b2)}`, true), 'green');
    }
    h += semLinha('Transversal 2: DE ÷ EF', o(`${semN(c.b1)} ÷ ${semN(c.b2)} ${semEq(c.b1 / c.b2)}`, true));
    h += semCaixaF('<b>Teorema de Tales</b>: retas paralelas cortam duas transversais em segmentos proporcionais: AB ÷ BC = DE ÷ EF. Multiplicando em cruz: AB · EF = BC · DE.');
    return { titulo: 'Teorema de Tales', nome: 'Teorema de Tales: r, s e t paralelas', painel: h, banner: null };
  }

  // ---------- Escala de mapa e planta ----------
  function semDesenhaEscala(g, S) {
    const e = S.escala, c = semEscalaCalc(e), esc = S.esconder, d = e.dir;
    semEscala(); // o desenho do mapa tem tamanho próprio (régua com os centímetros do mapa)
    const ocultoMapa = esc && d === 'real', ocultoReal = esc && (d === 'mapa' || d === 'area'), ocultoE = esc && d === 'descobrir';
    const txtE = ocultoE ? '1 : ?' : semEscalaTexto(c.E);
    let h = '';
    if (d === 'area') {
      const u = Math.min(0.5, 8 / Math.max(c.a, c.b)), W = c.a * u, Hh = c.b * u;
      const passo = fatorRedondo(Math.max(c.a, c.b) / 20, true);
      const R0 = { x: -W / 2, z: -Hh / 2 }, R1 = { x: W / 2, z: -Hh / 2 }, R2 = { x: W / 2, z: Hh / 2 }, R3 = { x: -W / 2, z: Hh / 2 };
      const folha = [{ x: R0.x - 1.1, z: R0.z - 1.1 }, { x: R1.x + 1.6, z: R0.z - 1.1 }, { x: R1.x + 1.6, z: R2.z + 1.3 }, { x: R0.x - 1.1, z: R2.z + 1.3 }];
      semPreenche(g, folha, 0xfdf9f1, 0.1);
      for (let x = passo; x < c.a - 1e-9 && x / passo <= 40; x += passo) semSeg(g, { x: R0.x + x * u, z: R0.z }, { x: R0.x + x * u, z: R2.z }, 0x3a5a8a, 0.008);
      for (let z = passo; z < c.b - 1e-9 && z / passo <= 40; z += passo) semSeg(g, { x: R0.x, z: R0.z + z * u }, { x: R1.x, z: R0.z + z * u }, 0x3a5a8a, 0.008);
      semPreenche(g, [R0, R1, R2, R3], 0x3ecf8e, 0.3);
      [[R0, R1], [R1, R2], [R2, R3], [R3, R0]].forEach(([p, q]) => semSeg(g, p, q, 0xe0483e, 0.04));
      semRotSeg(g, R3, R2, { x: 0, z: 0 }, `${semN(c.a)} cm`, SEM_EST.info); semRotSeg(g, R1, R2, { x: 0, z: 0 }, `${semN(c.b)} cm`, SEM_EST.info);
      semTxt(g, `planta: ${semN(c.areaPlanta)} cm²`, 0, 0, SEM_EST.medida);
      semTxt(g, `Escala ${txtE}`, folha[0].x + 1.2, folha[0].z + 0.4, SEM_EST.nome);
      semTxt(g, ocultoReal ? 'real: ? m²' : `real: ${semN(c.aReal)} m × ${semN(c.bReal)} m ${semEq(c.areaReal)} m²`, 0, folha[2].z + 0.45, ocultoReal ? SEM_EST.info : SEM_EST.resp);
      semUltimo = { tipo: 'escala', R: [R0, R1, R2, R3], u, c };
      h += semLinha('Escala', txtE) + semLinha('Planta', `${semN(c.a)} cm por ${semN(c.b)} cm`) + semLinha('Área na planta', semN(c.areaPlanta) + ' cm²');
      const o = (x) => (ocultoReal ? SEM_ESCONDE : x);
      h += semLinha('Comprimento real', o(`${semN(c.a)} × ${semN(c.E)} = ${semDistTexto(c.a * c.E)}`), 'green');
      h += semLinha('Largura real', o(`${semN(c.b)} × ${semN(c.E)} = ${semDistTexto(c.b * c.E)}`), 'green');
      h += semLinha('Área real', o(`${semN(c.aReal)} × ${semN(c.bReal)} ${semEq(c.areaReal)} m²`), 'green');
      h += semLinha('Área real ÷ área da planta', o(`E × E = ${semN(c.E)}²`));
      h += semCaixaF('Na escala 1 : E, cada medida da planta é multiplicada por E (mesma unidade). A <b>área</b> fica multiplicada por E × E: 1 cm² da planta vale E² cm² na realidade (10.000 cm² = 1 m²).');
      return { titulo: 'Escala', nome: `Planta na escala ${txtE}`, painel: h, banner: null };
    }
    const Lc = c.mapa, u = Lc > 0 ? Math.min(0.5, 9 / Lc) : 0.5, W = Lc * u;
    const P1 = { x: -W / 2, z: -0.35 }, P2 = { x: W / 2, z: -0.35 }, zr = 0.45;
    const folha = [{ x: -W / 2 - 1.5, z: -1.75 }, { x: W / 2 + 1.5, z: -1.75 }, { x: W / 2 + 1.5, z: 1.55 }, { x: -W / 2 - 1.5, z: 1.55 }];
    semPreenche(g, folha, 0xfdf9f1, 0.1);
    [[0, 1], [1, 2], [2, 3], [3, 0]].forEach(([i, j]) => semSeg(g, folha[i], folha[j], 0x6b7a99, 0.012));
    addDashedSegment(g, { x: P1.x, y: 0.01, z: P1.z }, { x: P2.x, y: 0.01, z: P2.z }, 0xffc72c, 0.03);
    semPonto(g, P1, 0.11); semPonto(g, P2, 0.11);
    semTxt(g, 'A', P1.x - 0.35, P1.z - 0.35, SEM_EST.vert, 0.4); semTxt(g, 'B', P2.x + 0.35, P2.z - 0.35, SEM_EST.vert, 0.4);
    semTxt(g, ocultoMapa ? '? cm' : `${semN(Lc)} cm`, 0, P1.z - 0.5, ocultoMapa ? SEM_EST.info : (d === 'real' ? SEM_EST.resp : SEM_EST.info));
    let marcas = 0;
    if (!ocultoMapa) { // régua do mapa (em cm), com no máximo ~20 divisões
      const passo = fatorRedondo(Lc / 16, true);
      semSeg(g, { x: P1.x, z: zr }, { x: P2.x, z: zr }, 0xd8dee9, 0.02);
      const n = Math.floor(Lc / passo + 1e-9), cada = Math.max(1, Math.ceil(n / 8));
      for (let i = 0; i <= n; i++) {
        const x = P1.x + i * passo * u;
        semSeg(g, { x, z: zr }, { x, z: zr + (i % cada === 0 ? 0.2 : 0.12) }, 0xd8dee9, 0.012); marcas++;
        if (i % cada === 0) semTxt(g, semN(i * passo), x, zr + 0.42, SEM_EST.nome);
      }
    }
    semTxt(g, `Escala ${txtE}`, folha[0].x + 1.25, folha[0].z + 0.38, ocultoE ? SEM_EST.nome : (d === 'descobrir' ? SEM_EST.resp : SEM_EST.nome));
    if (!ocultoE) semTxt(g, `1 cm no mapa = ${semDistTexto(c.E)}`, 0, folha[2].z - 0.3, SEM_EST.nome);
    semTxt(g, ocultoReal ? 'no real: ?' : `no real: ${semDistTexto(c.realCm)}`, 0, folha[2].z + 0.45, ocultoReal ? SEM_EST.info : (d === 'mapa' ? SEM_EST.resp : SEM_EST.info));
    semUltimo = { tipo: 'escala', P1, P2, u, c, marcas };
    const nomeDir = { mapa: 'do mapa para a medida real', real: 'da medida real para o mapa', descobrir: 'descobrir a escala' }[d];
    if (d === 'real') {
      h += semLinha('Escala', txtE) + semLinha('Medida real', `${semN(e.real)} m = ${semN(c.realCm)} cm`);
      h += semLinha('No mapa = real ÷ E', ocultoMapa ? SEM_ESCONDE : `${semN(c.realCm)} ÷ ${semN(c.E)} ${semEq(c.mapa)} cm`, 'green');
    } else if (d === 'descobrir') {
      h += semLinha('No mapa', `${semN(Lc)} cm`) + semLinha('Medida real', `${semN(e.real)} m = ${semN(c.realCm)} cm`);
      h += semLinha('E = real ÷ mapa', ocultoE ? SEM_ESCONDE : `${semN(c.realCm)} ÷ ${semN(Lc)} ${semEq(c.E)}`, 'green');
      h += semLinha('Escala', ocultoE ? '1 : ?' : txtE, 'yellow');
    } else {
      h += semLinha('Escala', txtE) + semLinha('No mapa', `${semN(Lc)} cm`);
      h += semLinha('Real = mapa × E', ocultoReal ? SEM_ESCONDE : `${semN(Lc)} × ${semN(c.E)} = ${semN(c.realCm)} cm`, 'green');
      h += semLinha('Em metros e km', ocultoReal ? SEM_ESCONDE : semDistTexto(c.realCm), 'green');
    }
    h += semCaixaF('Escala 1 : E: <b>1 cm no mapa vale E cm na realidade</b> (a mesma unidade nos dois lados). De cm para m, divide por 100; de m para km, por 1.000.');
    return { titulo: 'Escala', nome: `Escala ${txtE}: ${nomeDir}`, painel: h, banner: null };
  }

  function rebuildSemelhanca() {
    const S = state.sem;
    semRotK = containerSize().w <= 600 ? 1.25 : 1;
    vertexMeshes = []; figureBodyMeshes = []; lastPts = []; semCena = null; semUltimo = { tipo: S.tipo };
    const g = new THREE.Group();
    const f = { fator: semDesenhaFator, compara: semDesenhaCompara, paralela: semDesenhaParalela, sombras: semDesenhaSombras, tales: semDesenhaTales, escala: semDesenhaEscala }[S.tipo] || semDesenhaFator;
    const r = f(g, S);
    let grupo = g;
    if (r.esmaecido) grupo = triEsmaecido(r.esmaecido, r.aviso);
    else if (r.vazio) semTxt(g, r.vazio, 0, 0, SEM_EST.nao);
    const tit = document.getElementById('semStatsTitle'); if (tit) tit.textContent = r.titulo;
    const ban = document.getElementById('semBanner');
    if (ban) { ban.className = 'banner ' + (r.banner ? r.banner[1] : 'ok') + (r.banner ? '' : ' hidden'); ban.textContent = r.banner ? r.banner[0] : ''; }
    const box = document.getElementById('semStats'); if (box) box.innerHTML = r.painel || '';
    updateShapeNameBanner(r.nome);
    grupo.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
    return grupo;
  }

  // ---------------- Rebuild dispatcher ----------------
  function disposeTree(root) {
    root.traverse((obj) => {
      if (obj.isInstancedMesh && obj.dispose) obj.dispose();
      if (obj.geometry && !obj.geometry.userData.shared) obj.geometry.dispose();
      const mats = obj.material ? (Array.isArray(obj.material) ? obj.material : [obj.material]) : [];
      mats.forEach(m => {
        if (m.userData && m.userData.shared) return;
        if (m.map) m.map.dispose();
        m.dispose();
      });
    });
  }

  function rebuild() {
    needsRebuild = false;
    labelGen++;
    floatGroup.remove(shapeGroup);
    disposeTree(shapeGroup);
    semEscala(); // cada aba põe a escala da própria figura (escalaPara)
    figuraEsmaecida = false; // triEsmaecido() liga de novo se a figura atual não existir

    if (state.mode === 'poligonos') shapeGroup = rebuildPoligonos();
    else if (state.mode === 'triangulos') shapeGroup = rebuildTriangulos();
    else if (state.mode === 'quadrilateros') shapeGroup = rebuildQuadrilateros();
    else if (state.mode === 'area') shapeGroup = rebuildArea();
    else if (state.mode === 'volume') shapeGroup = rebuildVolume();
    else if (state.mode === 'pitagoras') shapeGroup = rebuildPitagoras();
    else if (state.mode === 'relacoes') shapeGroup = rebuildRelacoes();
    else if (state.mode === 'semelhanca') shapeGroup = rebuildSemelhanca();
    else shapeGroup = rebuildTrig();

    floatGroup.add(shapeGroup);
    updateCameraForMode();
    updateHint();
    pruneLabelCache();
    updateHitRadii();
    needsRender = true;
  }

  // ---------------- Dica do topo: sempre a da aba / opção atual ----------------
  function hintForMode() {
    const m = state.mode;
    // vista 2D: arrastar o vazio move a vista (sem girar); a figura fica parada de frente
    const vazio = view2D ? 'arraste o vazio: move a vista · pinça ou roda do mouse: zoom'
      : 'arraste o vazio: gira a câmera · pinça ou roda do mouse: zoom';
    const mover = (o) => (figureLocked() ? '' : 'arraste ' + o + ': move no espaço · ');
    if (figuraEsmaecida) return 'Em cinza, o último triângulo possível · ajuste os lados no painel até formar um triângulo (a soma de dois lados deve ser maior que o terceiro)';
    if (m === 'volume') return 'Toque ou clique num sólido para selecioná-lo · arraste um vértice: deforma o sólido · arraste o sólido: move no espaço · ' + vazio;
    if (m === 'pitagoras' || m === 'relacoes') return 'Arraste o vértice B ou C: muda os catetos · ' + mover('a figura') + vazio;
    if (m === 'semelhanca') {
      if (state.sem.tipo === 'sombras' && view2D) return 'Mude as medidas no painel (qualquer número nas caixas) · Ver em 3D: os objetos em pé, as sombras no chão e os raios de sol paralelos · ' + vazio;
      return 'Mude as medidas no painel (qualquer número nas caixas) · ' + vazio;
    }
    if (m === 'trigonometria') {
      if (state.trig.mode === 'circulo') return 'Arraste o ponto P sobre o círculo: muda θ · vista de frente fixa (0° à direita, 90° em cima) · pinça ou roda do mouse: zoom';
      return 'Use os controles do painel para mudar o ângulo e os lados · ' + mover('a figura') + vazio;
    }
    if (m === 'area' && state.area.shapeType === 'circulo') return 'Use o controle do raio · ' + mover('o círculo') + vazio;
    if (m === 'triangulos' && !lastPts.length) return 'Ajuste os lados no painel até formar um triângulo (a soma de dois lados deve ser maior que o terceiro)';
    if (m === 'poligonos' && state.n > POLY_CAP) return `Polígono de muitos lados: desenho ${POLY_CAP} lados (sem arrastar vértices) · digite ou deslize n no painel · ` + vazio;
    return 'Arraste um vértice: muda a forma · ' + mover('a figura') + vazio;
  }
  const hintMsg = document.getElementById('hintMsg');
  function updateHint() {
    const t = hintForMode();
    if (hintMsg && hintMsg.textContent !== t) hintMsg.textContent = t;
  }

  // ---------------- Câmera conforme a aba: vista 2D (ortográfica, de cima) ou vista 3D ----------------
  // Para LER ângulo e comparar comprimento a figura fica DE FRENTE e SEM PERSPECTIVA (vista 2D, padrão
  // nas abas planas); para forma e volume, a vista 3D (padrão no Volume). "Ver em 3D / Ver em 2D"
  // (tecla V) alterna com uma animação curta da câmera; "Vista padrão" (tecla 0) volta à vista da aba.
  // Na vista 2D (fora do Volume) a figura não gira, não inclina, não flutua e não se translada.
  // Círculo trigonométrico: sempre na vista 2D (0° à direita, 90° no topo, anti-horário).
  const ABAS_2D = ['poligonos', 'triangulos', 'quadrilateros', 'area', 'pitagoras', 'relacoes', 'semelhanca', 'trigonometria'];
  const ORTHO_DIST = 20;      // altura da câmera ortográfica acima da figura (não muda o tamanho na tela)
  const MIN_HALF_2D = 2.9;    // meia-largura mínima enquadrada na vista 2D (figura pequena não fica gigante)
  const CAM_ANIM_MS = 420;    // duração da animação 2D ↔ 3D
  let view2D = false;         // vista atual (setMode põe a vista padrão da aba)
  let circleView = false;     // círculo trigonométrico: vista 2D obrigatória
  let pendingViewReset = true; // na próxima reconstrução: vista padrão da aba (início e troca de aba)
  let view2DTouched = false;  // o professor arrastou ou aproximou a vista 2D
  let view3DTouched = false;  // idem na vista 3D (Fase 4b: aí a câmera não recua sozinha)
  let fit2DKey = '';          // aba + opção do último enquadramento 2D
  let saved3D = null;         // última vista 3D desta aba (o "Ver em 3D" volta para ela)
  let camAnim = null;         // animação da câmera em curso (só durante a transição)
  let triFitActive = false;
  let triFitKey = '';
  let lastViewUIKey = '';
  const LOCK_2D_IDS = ['rotSlider', 'rotMinus', 'rotPlus', 'toggleAutoRotate', 'toggleFloat', 'tiltSlider', 'tiltFlat', 'tiltUp', 'txSlider', 'tzSlider'];
  const LOCK_2D_GROUPS = [['rotGroup', 'rot3dNote'], ['tiltGroup', 'tilt3dNote'], ['transGroup', 'trans3dNote']];
  const viewToggleBtn = document.getElementById('viewToggleBtn');
  const viewResetBtn = document.getElementById('viewResetBtn');
  function reduzMovimento() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function defaultView2D(mode) { return ABAS_2D.includes(mode); }
  // Figura travada de frente: vista 2D fora do Volume (no Volume cada sólido tem seus próprios controles).
  function figureLocked() { return view2D && state.mode !== 'volume'; }
  function applyFigureLock() {
    if (state.mode === 'volume') return; // no Volume o transformGroup fica neutro (ver setMode)
    if (figureLocked()) {
      transformGroup.rotation.y = 0;
      transformGroup.position.set(0, 0, 0);
      floatGroup.rotation.x = 0;
      floatGroup.position.y = FLOAT_HEIGHT;
    } else {
      transformGroup.rotation.y = THREE.MathUtils.degToRad(state.rotationY);
      transformGroup.position.set(state.tx, 0, state.tz);
      floatGroup.rotation.x = THREE.MathUtils.degToRad(state.tiltX);
    }
  }
  function syncViewUI() {
    const key = view2D + '|' + circleView + '|' + state.mode;
    if (key === lastViewUIKey) return;
    lastViewUIKey = key;
    const locked = figureLocked();
    LOCK_2D_GROUPS.forEach(([gid, nid]) => {
      const g = document.getElementById(gid);
      if (g) {
        g.classList.toggle('is-disabled', locked);
        g.querySelectorAll('input, button').forEach(el => { el.disabled = locked; });
      }
      const n = document.getElementById(nid);
      if (n) n.classList.toggle('hidden', !locked || circleView);
    });
    LOCK_2D_IDS.forEach(id => { const el = document.getElementById(id); if (el) el.disabled = locked; });
    const note = document.getElementById('circleViewNote');
    if (note) note.classList.toggle('hidden', !circleView);
    if (viewToggleBtn) {
      viewToggleBtn.textContent = view2D ? 'Ver em 3D' : 'Ver em 2D';
      viewToggleBtn.disabled = circleView;
      const t = circleView ? 'No círculo trigonométrico a vista fica sempre de frente (2D)'
        : (view2D ? 'Ver a figura em 3D, com perspectiva (tecla V)' : 'Ver a figura de frente, sem perspectiva (tecla V)');
      viewToggleBtn.title = t;
      viewToggleBtn.setAttribute('aria-label', t);
    }
    controls.enableRotate = !view2D;
    controls.mouseButtons.LEFT = view2D ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE;
    controls.touches.ONE = view2D ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE;
  }
  function useCamera(cam) { camera = cam; controls.object = cam; }
  // Zera a inércia da órbita (senão o resto do giro continuaria depois da troca de câmera).
  function killInertia() {
    const d = controls.enableDamping;
    controls.enableDamping = false; controls.update(); controls.enableDamping = d;
  }
  function stopCamAnim() { if (camAnim) { camAnim = null; controls.enabled = true; } }

  // ---- Vista 2D: a figura inteira (com rótulos) enquadrada na área livre, sem perspectiva ----
  const _bb = new THREE.Box3(), _bv = new THREE.Vector3(), _bm = new THREE.Matrix4();
  // Retângulo (no plano x, z do mundo) que a figura ocupa vista de cima: malhas, linhas e rótulos.
  // `corpo` = só malhas e linhas (sem rótulos): o enquadramento centraliza o CORPO da figura e
  // estende a moldura por igual dos dois lados até caber cada rótulo (a figura não fica descentrada).
  function contentBoundsXZ() {
    scene.updateMatrixWorld();
    const b = { x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity };
    const c = { x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity };
    const ext = (r, x, z) => { if (x < r.x0) r.x0 = x; if (x > r.x1) r.x1 = x; if (z < r.z0) r.z0 = z; if (z > r.z1) r.z1 = z; };
    const add = (x, z) => { ext(b, x, z); ext(c, x, z); };
    shapeGroup.traverse(o => {
      if (o.userData && o.userData.isVertexHandle) {
        // folga em volta de cada vértice arrastável (letra, arco do ângulo, dedo)
        o.getWorldPosition(_bv);
        ext(b, _bv.x - 0.6, _bv.z - 0.6); ext(b, _bv.x + 0.6, _bv.z + 0.6);
        return;
      }
      if (!o.visible) return;
      if (o.isSprite) {
        o.getWorldPosition(_bv); o.getWorldScale(_ws);
        const hx = Math.abs(_ws.x) / 2, hz = Math.abs(_ws.y) / 2;
        ext(b, _bv.x - hx, _bv.z - hz); ext(b, _bv.x + hx, _bv.z + hz);
        return;
      }
      if (!o.geometry || (o.material && o.material.visible === false)) return;
      if (o.isInstancedMesh) {
        for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, _bm); _bv.setFromMatrixPosition(_bm).applyMatrix4(o.matrixWorld); add(_bv.x, _bv.z); }
        return;
      }
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      _bb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
      if (_bb.isEmpty()) return;
      add(_bb.min.x, _bb.min.z); add(_bb.max.x, _bb.max.z);
    });
    if (!isFinite(b.x0)) return null;
    b.corpo = isFinite(c.x0) ? c : b;
    return b;
  }
  function fit2DParams() {
    const { w, h } = containerSize();
    const aspect = w / h;
    const fr = freeRectNDC();
    const b = contentBoundsXZ() || { x0: -2, x1: 2, z0: -2, z1: 2, corpo: { x0: -2, x1: 2, z0: -2, z1: 2 } };
    const cx = (b.corpo.x0 + b.corpo.x1) / 2, cz = (b.corpo.z0 + b.corpo.z1) / 2;
    const ex = Math.max(MIN_HALF_2D, Math.max(cx - b.x0, b.x1 - cx) * 1.04 + 0.15);
    const ez = Math.max(MIN_HALF_2D, Math.max(cz - b.z0, b.z1 - cz) * 1.04 + 0.15);
    // meia-altura do quadro (mundo) para que a figura caiba na área livre, nas duas direções
    const halfH = Math.max(2 * ez / (fr.y1 - fr.y0), 2 * ex / ((fr.x1 - fr.x0) * aspect));
    const halfW = halfH * aspect;
    // o centro da figura vai para o centro da área livre (painéis, cabeçalho, nome da figura)
    const ncx = (fr.x0 + fr.x1) / 2, ncy = (fr.y0 + fr.y1) / 2;
    floatGroup.getWorldPosition(_bv);
    return { halfH, target: new THREE.Vector3(cx - ncx * halfW, _bv.y, cz + ncy * halfH) };
  }
  function applyOrtho(halfH, target, zoom) {
    const { w, h } = containerSize();
    const halfW = halfH * w / h;
    orthoCam.left = -halfW; orthoCam.right = halfW; orthoCam.top = halfH; orthoCam.bottom = -halfH;
    orthoCam.zoom = zoom || 1;
    orthoCam.updateProjectionMatrix();
    controls.target.copy(target);
    // de cima, com desvio mínimo em +z: o "para cima" da tela é o −z do mundo (como na vista 3D)
    orthoCam.position.set(target.x, target.y + ORTHO_DIST, target.z + ORTHO_DIST * 1e-3);
    orthoCam.lookAt(target);
    orthoCam.updateMatrixWorld();
  }
  // Rótulos na vista 2D: quando a figura é grande e a vista se afasta para mostrá-la inteira, os
  // rótulos crescem (até 1,6×) para ficar pelo menos do tamanho que teriam na vista 3D padrão.
  let labelBoost = 1;
  // Modo aula (projetor): rótulos da cena 1,3× maiores, nas duas vistas.
  const AULA_ROTULOS = 1.3;
  function fatorAula() { return document.body && document.body.classList.contains('modo-aula') ? AULA_ROTULOS : 1; }
  function setLabelBoost(k) {
    shapeGroup.traverse(o => {
      if (!o.isSprite) return;
      const k0 = o.userData.boost || 1;
      if (k0 !== k) { o.scale.multiplyScalar(k / k0); o.userData.boost = k; }
    });
    labelBoost = k;
  }
  function boostFor(halfH) {
    const { w, h } = containerSize();
    const ref = cameraDistanceFor(w / h, BASE_CAMERA_DIST) * Math.tan(perspCam.fov * Math.PI / 360); // meia-altura visível na 3D padrão
    return THREE.MathUtils.clamp(halfH / ref, 1, 1.6) * fatorAula();
  }
  // Parâmetros do enquadramento já com o tamanho certo dos rótulos (aplica o reforço nos sprites).
  function fit2DWithLabels() {
    setLabelBoost(labelBoost); // rótulos recém-criados ainda estão no tamanho natural
    let f = fit2DParams();
    // Fase 7c (refeita): repete até o tamanho dos rótulos parar de mudar (no máximo 4 vezes). Com uma vez só, o
    // enquadramento dependia do tamanho com que os rótulos estavam antes (vindo do 3D ou de outro zoom) e a tecla 0
    // não voltava exatamente ao enquadramento de abertura em cenas com rótulos nas bordas (Semelhança › Paralela).
    for (let i = 0; i < 4; i++) {
      const k = boostFor(f.halfH);
      if (Math.abs(k - labelBoost) <= 1e-4) break;
      setLabelBoost(k); f = fit2DParams();
    }
    return f;
  }
  function fit2D() {
    const f = fit2DWithLabels();
    applyOrtho(f.halfH, f.target, 1);
    view2DTouched = false;
    fit2DKey = figureKey();
    if (camera === orthoCam) controls.update();
    updateHitRadii();
    requestRender();
  }
  function figureKey() {
    const m = state.mode;
    const S = state.sem, semOp = { fator: S.fator.fig + S.fator.pos, compara: S.compara.cmp, paralela: S.paralela.pos + S.paralela.med, sombras: S.sombras.nomes, tales: S.tales.sabe, escala: S.escala.dir };
    return m + '|' + (m === 'quadrilateros' ? state.quad.type : m === 'area' ? state.area.shapeType : m === 'trigonometria' ? state.trig.mode : m === 'semelhanca' ? S.tipo + '|' + semOp[S.tipo] : '');
  }
  // A figura (com a mesma folga do enquadramento) ainda está inteira na área livre?
  function contentFitsView() {
    const b = contentBoundsXZ();
    if (!b) return true;
    const fr = freeRectNDC(), tol = 2e-3;
    const cx = (b.corpo.x0 + b.corpo.x1) / 2, cz = (b.corpo.z0 + b.corpo.z1) / 2;
    const m = (v, c) => c + (v - c) * 1.04 + Math.sign(v - c) * 0.15;
    orthoCam.updateMatrixWorld();
    for (const [x, z] of [[m(b.x0, cx), m(b.z0, cz)], [m(b.x1, cx), m(b.z0, cz)], [m(b.x0, cx), m(b.z1, cz)], [m(b.x1, cx), m(b.z1, cz)]]) {
      _bv.set(x, controls.target.y, z).project(orthoCam);
      if (_bv.x < fr.x0 - tol || _bv.x > fr.x1 + tol || _bv.y < fr.y0 - tol || _bv.y > fr.y1 + tol) return false;
    }
    return true;
  }
  // Depois de cada reconstrução na vista 2D: reenquadra se mudou a opção (tipo de figura), se a figura
  // saiu da área livre ou, sem arrasto/zoom do professor, se o tamanho mudou bastante (> 12%).
  // Mudanças pequenas não mexem na vista; durante o arrasto de um vértice a vista fica parada.
  function maybeRefit2D() {
    if (dragMode || camAnim || camera !== orthoCam) return;
    if (figuraEsmaecida && figureKey() === fit2DKey) return; // figura cinza: a vista fica parada onde estava
    if (figureKey() !== fit2DKey || !contentFitsView()) { fit2D(); return; }
    if (view2DTouched) return;
    const f = fit2DParams(), cur = orthoCam.top / orthoCam.zoom;
    if (Math.abs(f.halfH - cur) > 0.12 * cur) fit2D();
  }

  // ---- Vista 3D (perspectiva) ----
  function triFitWanted() {
    return state.mode === 'triangulos' && lastPts.length > 0 && !(overridePts.triangulos && overridePts.triangulos.length === 3);
  }
  // Vista 3D inicial da aba (calculada na câmera em perspectiva; devolve posição e alvo).
  function pose3DDefault() {
    view3DTouched = false;
    controls.target.set(0, FLOAT_HEIGHT, 0);
    perspCam.position.set(CAMERA_DEFAULT.x, CAMERA_DEFAULT.y, CAMERA_DEFAULT.z);
    updateViewOffset();
    triFitActive = triFitWanted();
    triFitKey = triFitActive ? state.tri.ab + '|' + state.tri.bc + '|' + state.tri.ca : '';
    fitCameraDistance();
    perspCam.lookAt(controls.target);
    perspCam.updateMatrixWorld();
    return { target: controls.target.clone(), pos: perspCam.position.clone() };
  }
  function setPerspPose(p) {
    controls.target.copy(p.target);
    perspCam.position.copy(p.pos);
    perspCam.lookAt(p.target);
    perspCam.updateMatrixWorld();
  }
  function resetCamera() {
    useCamera(perspCam);
    setPerspPose(pose3DDefault());
    controls.update();
    requestRender();
  }
  // A mesma imagem da vista 2D, vista de cima pela câmera em perspectiva (início/fim da animação).
  function perspTopPoseFromOrtho() {
    const { w } = containerSize();
    const halfH = orthoCam.top / orthoCam.zoom, halfW = orthoCam.right / orthoCam.zoom;
    const t = controls.target.clone();
    t.x += viewOffsetX() * 2 * halfW / w; // a perspectiva desloca o centro para o meio da área livre
    const d = Math.max(controls.minDistance, halfH / Math.tan(perspCam.fov * Math.PI / 360));
    return { target: t, pos: new THREE.Vector3(t.x, t.y + d, t.z + d * 1e-3) };
  }
  const _sA = new THREE.Spherical(), _sB = new THREE.Spherical(), _sC = new THREE.Spherical(), _off = new THREE.Vector3(), _tgt = new THREE.Vector3();
  function startCamAnim(from, to, onEnd, pe) {
    camAnim = { t0: performance.now(), from, to, onEnd, pe: pe || null };
    controls.enabled = false;
    useCamera(perspCam);
    stepCamAnim(0);
  }
  // Interpola alvo, distância, inclinação e giro (coordenadas esféricas): a câmera "desce" ou "sobe".
  function stepCamAnim(forceK) {
    const a = camAnim;
    if (!a) return;
    let k = forceK !== undefined ? forceK : (performance.now() - a.t0) / CAM_ANIM_MS;
    k = Math.min(1, Math.max(0, k));
    const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    _sA.setFromVector3(_off.subVectors(a.from.pos, a.from.target));
    _sB.setFromVector3(_off.subVectors(a.to.pos, a.to.target));
    let dTh = _sB.theta - _sA.theta;
    while (dTh > Math.PI) dTh -= 2 * Math.PI;
    while (dTh < -Math.PI) dTh += 2 * Math.PI;
    _sC.set(_sA.radius * Math.pow(_sB.radius / Math.max(1e-6, _sA.radius), e), _sA.phi + (_sB.phi - _sA.phi) * e, _sA.theta + dTh * e);
    _tgt.copy(a.from.target).lerp(a.to.target, e);
    setPerspPose({ target: _tgt, pos: _off.setFromSpherical(_sC).add(_tgt) });
    if (a.pe) semAplicaPe(a.pe.de + (a.pe.para - a.pe.de) * e); // Sombras: os objetos levantam (ou deitam) junto com a câmera
    requestRender();
    if (k >= 1) { camAnim = null; controls.enabled = true; if (a.onEnd) a.onEnd(); }
  }
  // Troca 2D ↔ 3D. opts.animar = false: sem animação (também com prefers-reduced-motion).
  function setView(want2D, opts) {
    opts = opts || {};
    if (circleView) want2D = true;
    if (want2D === view2D) return;
    const animar = opts.animar !== false && !reduzMovimento();
    const vinhaDe3D = !view2D && !camAnim;
    killInertia();
    const from = camera === perspCam ? { target: controls.target.clone(), pos: perspCam.position.clone() } : perspTopPoseFromOrtho();
    stopCamAnim();
    // Fase 7c (Semelhança › Sombras): na vista 3D os objetos ficam em pé (a cena gira 90° com a câmera)
    const pe = semTemPe();
    if (want2D) {
      if (vinhaDe3D) saved3D = from;
      view2D = true;
      applyFigureLock(); syncViewUI(); updateHint();
      if (pe) semAplicaPe(0); // o enquadramento 2D é o da cena deitada, de frente
      const f = fit2DWithLabels();
      const fim = () => {
        applyOrtho(f.halfH, f.target, 1);
        useCamera(orthoCam);
        view2DTouched = false; fit2DKey = figureKey();
        controls.update(); updateHitRadii(); requestRender();
      };
      if (animar) { applyOrtho(f.halfH, f.target, 1); if (pe) semAplicaPe(1); startCamAnim(from, perspTopPoseFromOrtho(), fim, pe ? { de: 1, para: 0 } : null); }
      else fim();
    } else {
      view2D = false;
      applyFigureLock(); syncViewUI(); updateHint();
      setLabelBoost(fatorAula());
      useCamera(perspCam);
      updateViewOffset();
      if (pe) semAplicaPe(1); // a vista 3D padrão é calculada com os objetos em pé
      const to = saved3D || pose3DDefault();
      const fim = () => { controls.update(); updateHitRadii(); requestRender(); };
      if (animar) { if (pe) semAplicaPe(0); startCamAnim(from, to, fim, pe ? { de: 0, para: 1 } : null); }
      else { setPerspPose(to); fim(); }
    }
    requestRender();
  }
  // Reenquadra a vista inicial da aba no modo atual, sem trocar entre 2D e 3D (o botão e a tecla 0 usam
  // voltarVistaPadrao, logo abaixo, que antes troca o modo se preciso).
  function resetView(animar) {
    if (view2D) { stopCamAnim(); useCamera(orthoCam); fit2D(); return; }
    saved3D = null;
    killInertia();
    const from = { target: controls.target.clone(), pos: perspCam.position.clone() };
    stopCamAnim();
    useCamera(perspCam);
    const to = pose3DDefault();
    if (animar && !reduzMovimento()) startCamAnim(from, to, () => { controls.update(); updateHitRadii(); });
    else { setPerspPose(to); controls.update(); updateHitRadii(); }
    requestRender();
  }
  // Fase 7b: "Vista padrão" (botão e tecla 0) volta ao MODO com que a aba abre (2D nas abas planas e no
  // círculo, 3D no Volume) e ao enquadramento inicial, também depois de V (antes ficava no modo atual).
  // Se o modo muda, a câmera anima como no V (sem animação com movimento reduzido); 0 no meio da animação
  // do V vai direto à vista padrão; sem V antes, só reenquadra (resetView). "Resetar todas as
  // transformações" continua com resetView (não troca o modo).
  function voltarVistaPadrao() {
    const quer2D = circleView || defaultView2D(state.mode);
    if (camAnim) {
      if (view2D !== quer2D) { saved3D = null; setView(quer2D, { animar: false }); }
      else { stopCamAnim(); resetView(false); }
      return;
    }
    if (view2D !== quer2D) { saved3D = null; setView(quer2D); return; }
    resetView(true);
  }
  if (viewToggleBtn) viewToggleBtn.addEventListener('click', () => setView(!view2D));
  if (viewResetBtn) viewResetBtn.addEventListener('click', voltarVistaPadrao);
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target, tag = t && t.tagName;
    if ((tag === 'INPUT' && !['range', 'checkbox', 'radio', 'button'].includes(t.type)) || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    if (e.key === 'v' || e.key === 'V') { if (!circleView) { setView(!view2D); e.preventDefault(); } }
    else if (e.key === '0') { voltarVistaPadrao(); e.preventDefault(); }
  });

  function updateCameraForMode() {
    const isCircle = state.mode === 'trigonometria' && state.trig.mode === 'circulo';
    if (isCircle !== circleView) {
      circleView = isCircle;
      if (isCircle && !view2D) { view2D = true; pendingViewReset = true; } // círculo: sempre 2D
    }
    if (pendingViewReset) {
      pendingViewReset = false;
      stopCamAnim();
      killInertia();
      applyFigureLock(); syncViewUI();
      if (view2D) { useCamera(orthoCam); fit2D(); }
      else { setLabelBoost(fatorAula()); resetCamera(); }
      return;
    }
    applyFigureLock(); syncViewUI();
    if (view2D) { setLabelBoost(labelBoost); maybeRefit2D(); return; }
    setLabelBoost(fatorAula()); // rótulos recém-criados (1 fora do modo aula: não muda nada)
    if (camAnim) return;

    // vista 3D, Triângulos: a câmera se afasta para enquadrar o triângulo inteiro (lados até 10)
    if (state.mode !== 'triangulos') {
      if (triFitActive) { triFitActive = false; triFitKey = ''; fitCameraDistance(); controls.update(); }
      // Fase 4b: a figura nova saiu da tela (número grande digitado)? a câmera recua até caber
      // (só se o professor não mexeu na câmera: aproximar de propósito e depois mudar um valor não desfaz o zoom)
      else if (!dragMode && !view3DTouched && !figuraEsmaecida && afastarSeNaoCabe(perspCam.position.distanceTo(controls.target))) controls.update();
      return;
    }
    if (!triFitWanted()) return; // arrastando vértices ou sem triângulo: câmera parada
    const key = state.tri.ab + '|' + state.tri.bc + '|' + state.tri.ca;
    if (triFitActive && key === triFitKey) return;
    triFitActive = true;
    triFitKey = key;
    fitCameraDistance();
    controls.update();
  }

  // Margens (px) da área da cena que painéis, cabeçalho, nome da figura, legenda e barras ocupam.
  function freeInsetsPx() {
    const narrow = window.innerWidth <= 900;
    const banner = document.getElementById('shapeNameBanner');
    const bannerH = (banner && banner.offsetHeight) || 36;
    if (!narrow) {
      const top = document.querySelector('.topbar');
      // modo aula: a cena começa abaixo do cartão (css/aula.css) e o nome da figura fica 8 px abaixo dele
      const emAula = document.body && document.body.classList.contains('modo-aula');
      const ins = {
        l: (controlsPanel.classList.contains('panel-collapsed') ? 0 : controlsPanel.offsetWidth) + 34,
        r: (statsPanel.classList.contains('panel-collapsed') ? 0 : statsPanel.offsetWidth + 22) + 34,
        t: (emAula ? 8 : ((top && top.offsetHeight) || 100) + 6) + bannerH + 10,
        b: 82
      };
      // Fase 7c (Semelhança): as cenas desta aba são largas e chegam aos cantos de cima da área livre, onde ficam os
      // botões "Ver em 3D / Vista padrão" (à esquerda, 78 px de altura) e a barra da caneta (à direita, 64 px de
      // largura): a área livre desta aba desconta os dois. As outras abas continuam como estavam.
      if (state.mode === 'semelhanca') {
        const media = window.innerWidth <= 1199 ? 6 + bannerH : 0; // 901 a 1199 px: os botões ficam abaixo do nome da figura
        ins.t = Math.max(ins.t, (emAula ? 8 : ((top && top.offsetHeight) || 100) + 8) + media + 78 + 10);
        ins.r += 72;
      }
      return ins;
    }
    // celular: a cena já fica entre o cabeçalho e a gaveta; em cima o nome e o botão "Dados",
    // embaixo a barra da caneta e os botões da vista
    return { l: 10, r: 10, t: 6 + Math.max(46, bannerH) + 8, b: 76 };
  }
  function freeRectNDC() {
    const { w, h } = containerSize();
    const f = freeInsetsPx();
    let x0 = -1 + 2 * f.l / w, x1 = 1 - 2 * f.r / w, y0 = -1 + 2 * f.b / h, y1 = 1 - 2 * f.t / h;
    if (x1 - x0 < 0.4) { x0 = -0.95; x1 = 0.95; }
    if (y1 - y0 < 0.4) { y0 = -0.95; y1 = 0.95; }
    return { x0, x1, y0, y1 };
  }
  // Menor distância (na direção atual da câmera em perspectiva, nunca abaixo de minDist) em que
  // todos os pontos aparecem dentro da área livre.
  const _fitV = new THREE.Vector3(), _fitDir = new THREE.Vector3();
  function fitDistanceToPoints(worldPts, minDist) {
    const fr = freeRectNDC();
    _fitDir.subVectors(perspCam.position, controls.target);
    if (_fitDir.lengthSq() < 1e-9) _fitDir.set(CAMERA_DEFAULT.x, CAMERA_DEFAULT.y - FLOAT_HEIGHT, CAMERA_DEFAULT.z);
    _fitDir.normalize();
    const place = (d) => {
      perspCam.position.copy(controls.target).addScaledVector(_fitDir, d);
      perspCam.lookAt(controls.target);
      perspCam.updateMatrixWorld();
    };
    const fits = (d) => {
      place(d);
      for (const p of worldPts) {
        _fitV.copy(p).project(perspCam);
        if (!(Math.abs(_fitV.z) < 1) || _fitV.x < fr.x0 || _fitV.x > fr.x1 || _fitV.y < fr.y0 || _fitV.y > fr.y1) return false;
      }
      return true;
    };
    let lo = Math.max(controls.minDistance, Math.min(minDist || 0, controls.maxDistance)), hi = controls.maxDistance, d;
    if (fits(lo)) d = lo;
    else if (!fits(hi)) d = hi;
    else {
      for (let i = 0; i < 22; i++) { const mid = (lo + hi) / 2; if (fits(mid)) hi = mid; else lo = mid; }
      d = hi;
    }
    place(d);
    return d;
  }
  function figureWorldPoints(localPts, y) {
    scene.updateMatrixWorld();
    return localPts.map(p => shapeGroup.localToWorld(new THREE.Vector3(p.x, y, p.z)));
  }
  function frameTriangle() {
    const { w, h } = containerSize();
    const base = Math.min(controls.maxDistance, cameraDistanceFor(w / h, BASE_CAMERA_DIST));
    if (!lastPts.length) return;
    // cada vértice com uma folga de 1,2 em volta (rótulos, arcos e prolongamentos)
    const around = [];
    const e = escalaFig.triangulos || 1; // lastPts nas medidas reais; o desenho está × e
    lastPts.forEach(p => { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; around.push({ x: p.x * e + 1.2 * Math.cos(a), z: p.z * e + 1.2 * Math.sin(a) }); } });
    fitDistanceToPoints(figureWorldPoints(around, 0.4), base);
  }

  // Alvos de toque dos vértices: raio invisível que dá ≥ 44 px na tela (≥ 56 px em toque),
  // nas duas câmeras (na ortográfica o tamanho na tela não depende da distância).
  const _wp = new THREE.Vector3(), _ws = new THREE.Vector3();
  function updateHitRadii() {
    if (!vertexMeshes.length) return;
    const { h } = containerSize();
    const px = Lab.toque ? 28 : 22;
    const ortho = camera.isOrthographicCamera;
    const wpp = ortho ? (camera.top - camera.bottom) / camera.zoom / Math.max(1, h) : 0;
    scene.updateMatrixWorld();
    vertexMeshes.forEach(m => {
      m.getWorldPosition(_wp);
      const rWorld = ortho ? px * wpp : worldRadiusForPixels(px, Math.max(0.5, camera.position.distanceTo(_wp)), camera.fov, h);
      m.parent.getWorldScale(_ws);
      m.scale.setScalar(Math.max(0.12, rWorld / Math.max(1e-3, Math.abs(_ws.x))));
    });
  }

  // ---------------- Câmera 3D: enquadramento conforme a proporção da área da cena ----------------
  // Em retrato (largura < altura) a câmera se afasta para a figura caber inteira.
  function fitCameraDistance() {
    if (triFitActive) { frameTriangle(); return; }
    const { w, h } = containerSize();
    const want = cameraDistanceFor(w / h, BASE_CAMERA_DIST);
    const dir = new THREE.Vector3().subVectors(perspCam.position, controls.target);
    if (dir.lengthSq() < 1e-9) dir.set(CAMERA_DEFAULT.x, CAMERA_DEFAULT.y - FLOAT_HEIGHT, CAMERA_DEFAULT.z);
    dir.setLength(Math.min(controls.maxDistance, want));
    perspCam.position.copy(controls.target).add(dir);
    // Fase 4b: figura maior que a vista padrão (números digitados, planificação larga): afasta até caber
    afastarSeNaoCabe(want);
  }
  // Caixa da figura inteira (malhas e rótulos) no mundo: 8 cantos.
  const _fb = new THREE.Box3();
  function pontosDaFigura() {
    scene.updateMatrixWorld();
    _fb.setFromObject(shapeGroup);
    if (_fb.isEmpty()) return null;
    const out = [];
    for (const x of [_fb.min.x, _fb.max.x]) for (const y of [_fb.min.y, _fb.max.y]) for (const z of [_fb.min.z, _fb.max.z]) out.push(new THREE.Vector3(x, y, z));
    return out;
  }
  // Na vista 3D: se algum canto da figura sai da TELA, a câmera recua (mesma direção) até a figura
  // caber na área livre. Figura que já cabe não mexe na câmera (nada muda para os valores de sempre).
  function afastarSeNaoCabe(minDist) {
    const pts = pontosDaFigura();
    if (!pts) return false;
    perspCam.lookAt(controls.target); perspCam.updateMatrixWorld();
    const fora = pts.some(p => { _fitV.copy(p).project(perspCam); return Math.abs(_fitV.x) > 1 || Math.abs(_fitV.y) > 1 || !(Math.abs(_fitV.z) < 1); });
    if (!fora) return false;
    fitDistanceToPoints(pts, minDist);
    return true;
  }

  // Desloca o centro da imagem (perspectiva) para o meio da área que os painéis laterais deixam livre.
  // Na vista 2D o mesmo efeito vem do enquadramento (fit2D).
  function viewOffsetX() {
    if (window.innerWidth <= 900) return 0;
    const left = controlsPanel.classList.contains('panel-collapsed') ? 0 : controlsPanel.offsetWidth;
    const right = statsPanel.classList.contains('panel-collapsed') ? 0 : (statsPanel.offsetWidth + 22);
    return (left - right) / 2;
  }
  function updateViewOffset() {
    const { w, h } = containerSize();
    const sx = viewOffsetX();
    if (Math.abs(sx) < 1) perspCam.clearViewOffset();
    else perspCam.setViewOffset(w, h, -sx, 0, w, h);
  }
  // Painéis abriram/fecharam ou o cabeçalho mudou: reenquadra a figura na nova área livre.
  function refreshFraming() {
    if (camAnim) return;
    if (state.mode === 'semelhanca') requestRebuild(); // Semelhança: lado a lado ou uma embaixo da outra, conforme a área livre
    updateViewOffset();
    if (view2D) { if (camera === orthoCam) fit2D(); }
    else if (triFitActive) { fitCameraDistance(); controls.update(); }
    updateHitRadii();
    requestRender();
  }

  let lastSceneSize = '';
  function onSceneResize() {
    const { w, h } = containerSize();
    lastSceneSize = w + 'x' + h + '@' + (window.devicePixelRatio || 1);
    perspCam.aspect = w / h;
    if (state.mode === 'semelhanca') requestRebuild(); // a disposição das figuras acompanha a área livre
    renderer.setPixelRatio(Lab.pixelRatio());
    renderer.setSize(w, h);
    updateViewOffset();
    if (!view2D && !camAnim) fitCameraDistance();
    perspCam.updateProjectionMatrix();
    if (view2D && camera === orthoCam && !camAnim) fit2D();
    controls.update();
    updateHitRadii();
    requestRender();
  }

  // ---------------- Tabs ----------------
  function syncVisibilityControls() {
    const map = { toggleVertices: 'showVertices', toggleSides: 'showSides', toggleInterior: 'showInterior', toggleExterior: 'showExterior', toggleExtension: 'showExtension', toggleBigLabel: 'showBigLabel' };
    Object.keys(map).forEach(id => {
      const cb = document.getElementById(id);
      cb.checked = !!state[map[id]];
      const legendBtn = document.querySelector(`.legend-item[data-toggle="${id}"]`);
      if (legendBtn) { legendBtn.classList.toggle('off', !cb.checked); legendBtn.setAttribute('aria-pressed', cb.checked ? 'true' : 'false'); }
    });
  }
  function setTransformSliders(rotY, tilt, tx, tz, scale) {
    rotSlider.value = rotY; rotVal.textContent = Math.round(rotY) + '°';
    tiltSlider.value = tilt; tiltVal.textContent = Math.round(tilt) + '°';
    txSlider.value = tx; txVal.textContent = f1(tx);
    tzSlider.value = tz; tzVal.textContent = f1(tz);
    scaleSlider.value = scale; scaleVal.textContent = f2(scale) + '×';
    [rotSlider, tiltSlider, txSlider, tzSlider, scaleSlider].forEach(sl => sl.dispatchEvent(new Event('lab:sync')));
  }

  function setMode(mode, semEndereco) {
    if (!visByTab[mode]) mode = 'poligonos';
    // vista padrão da aba nova (2D nas abas planas, 3D no Volume): a escolha não "vaza" entre abas
    stopCamAnim();
    view2D = defaultView2D(mode);
    saved3D = null; triFitActive = false; triFitKey = ''; pendingViewReset = true;
    // guarda os componentes visíveis da aba que está saindo e carrega os da nova aba
    if (visByTab[state.mode]) VIS_KEYS.forEach(k => { visByTab[state.mode][k] = state[k]; });
    state.mode = mode;
    if (visByTab[mode]) VIS_KEYS.forEach(k => { state[k] = visByTab[mode][k]; });
    syncVisibilityControls();

    document.querySelectorAll('.tab-btn').forEach(b => {
      const on = b.dataset.tab === mode;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    document.querySelectorAll('.tabpanel').forEach(p => p.classList.toggle('hidden', p.dataset.tab !== mode));
    document.querySelectorAll('.statspanel').forEach(p => p.classList.toggle('hidden', p.dataset.tab !== mode));
    const isVolume = mode === 'volume', isSem = mode === 'semelhanca';
    // Semelhança: cada situação desenha o que precisa (lados, ângulos, medidas); os componentes da figura não se aplicam
    document.getElementById('sharedComponentsGroup').classList.toggle('hidden', isVolume || isSem);
    document.getElementById('legend').classList.toggle('hidden', isVolume || isSem);
    document.getElementById('volumeLegend').classList.toggle('hidden', !isVolume);
    // Volume solids carry their own per-instance transform baked into their own nested groups —
    // the single shared transformGroup/floatGroup must stay neutral while in that tab.
    if (isVolume) {
      transformGroup.rotation.y = 0;
      transformGroup.position.set(0, 0, 0);
      transformGroup.scale.set(1, 1, 1);
      floatGroup.rotation.x = 0;
      syncVolumePanelToSelection();
    } else {
      transformGroup.rotation.y = THREE.MathUtils.degToRad(state.rotationY);
      transformGroup.position.set(state.tx, 0, state.tz);
      transformGroup.scale.set(state.scale, state.scale, state.scale);
      floatGroup.rotation.x = THREE.MathUtils.degToRad(state.tiltX);
      setTransformSliders(state.rotationY, state.tiltX, state.tx, state.tz, state.scale);
    }
    const subtitles = {
      poligonos: 'Ângulos internos e externos · lados · vértices · transformações',
      triangulos: 'Condição de existência · classificação por lados e ângulos',
      quadrilateros: 'Quadrado, retângulo, losango, paralelogramo e trapézio',
      area: 'Cálculo de área com fórmula e valor em tempo real',
      volume: 'Sólidos geométricos · volume · área da superfície · planificação',
      pitagoras: 'a² = b² + c² — comprovado com quadrados construídos sobre os lados',
      relacoes: 'Altura relativa à hipotenusa · projeções m e n · h² = m·n',
      semelhanca: 'Fator k: lados proporcionais e ângulos iguais · sombras · Teorema de Tales · escalas de mapas e plantas',
      trigonometria: 'Aprofundamento (Ensino Médio) · seno, cosseno, tangente · leis dos senos e dos cossenos · círculo'
    };
    document.getElementById('topSubtitle').textContent = subtitles[mode];
    renderPraticar(mode);
    rebuild();
    if (!semEndereco) atualizaEndereco(mode);
    if (Lab.aula) Lab.aula.trocouAba(); // modo aula: perguntas da aba nova, pergunta 1, passo 1
  }
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => setMode(btn.dataset.tab));
  });

  // ---------------- Endereço da aba (#aba=<slug>) e bloco "Praticar" (laboratório ↔ lista) ----------------
  // Slug = nome da aba no botão passado por Lab.slug ('Relações Métricas' → 'relacoes-metricas').
  const ABA_SLUG = { poligonos: 'poligonos', triangulos: 'triangulos', quadrilateros: 'quadrilateros', area: 'area',
    volume: 'volume', pitagoras: 'pitagoras', relacoes: 'relacoes-metricas', semelhanca: 'semelhanca', trigonometria: 'trigonometria' };
  const SLUG_ABA = { relacoes: 'relacoes', 'trigonometria-em': 'trigonometria' };
  Object.keys(ABA_SLUG).forEach(m => { SLUG_ABA[ABA_SLUG[m]] = m; });
  document.querySelectorAll('.tab-btn').forEach(btn => { const sl = Lab.slug(btn.textContent); if (sl && !SLUG_ABA[sl]) SLUG_ABA[sl] = btn.dataset.tab; });
  function modoDoEndereco() {
    try { const sl = Lab.abaDoEndereco(); return sl && SLUG_ABA[sl] ? SLUG_ABA[sl] : null; } catch (e) { return null; }
  }
  function atualizaEndereco(mode) {
    try {
      const novo = '#aba=' + ABA_SLUG[mode];
      if (location.hash !== novo && window.history && history.replaceState) history.replaceState(null, '', novo);
    } catch (e) { /* endereço sem suporte: segue sem atualizar */ }
  }
  window.addEventListener('hashchange', () => { const m = modoDoEndereco(); if (m && m !== state.mode) setMode(m); });

  // Descritores SAMAC praticados em cada aba; o nome é o título da lista (js/listas/g*-*.js).
  const QUESTOES_POR_LISTA = 25;
  const PRATICAR = {
    poligonos: [['9G6', 'Polígonos: ângulos, diagonais e mosaicos'], ['9G5', 'Ampliação e redução de figuras'], ['9G3', 'Ângulos: giros, retos e não retos']],
    triangulos: [['9G4', 'Figuras planas: identificar e classificar'], ['9G7', 'Semelhança: triângulos, sombras, Tales e escalas']],
    quadrilateros: [['9G4', 'Figuras planas: identificar e classificar']],
    area: [['9M3', 'Área de figuras planas'], ['9M2', 'Perímetro e comprimento da circunferência']],
    volume: [['9M4', 'Volume de prismas e cilindros'], ['9M1', 'Unidades de medida'], ['9G2', 'Sólidos geométricos e planificações']],
    pitagoras: [['9G8', 'Teorema de Pitágoras']],
    relacoes: [['9G9', 'Relações métricas no triângulo retângulo']],
    semelhanca: [['9G7', 'Semelhança: triângulos, sombras, Tales e escalas']]
  };
  function renderPraticar(mode) {
    const grupo = document.getElementById('praticarGroup'), lista = document.getElementById('praticarList');
    if (!grupo || !lista) return;
    const itens = PRATICAR[mode] || [];
    grupo.classList.toggle('hidden', !itens.length);
    lista.innerHTML = itens.map(([d, nome]) =>
      `<a class="praticar-btn" href="${Lab.urlLista(d)}"><b>${d}</b> · ${nome} — ${QUESTOES_POR_LISTA} questões</a>`).join('');
  }

  // ---------------- Retractable panels (lateral no computador, gaveta inferior no celular) ----------------
  const controlsPanel = document.getElementById('controls');
  const statsPanel = document.getElementById('stats');
  const controlsToggle = document.getElementById('controlsToggle');
  const statsToggle = document.getElementById('statsToggle');
  const mqNarrow = window.matchMedia ? window.matchMedia('(max-width: 900px)') : { matches: false, addEventListener() {} };

  // Agenda a atualização das variáveis de layout para o próximo quadro (nunca síncrono).
  let layoutQueued = false;
  function queueLayoutSync(resetToolbar) {
    if (resetToolbar) resetToolbarPosition();
    if (layoutQueued) return;
    layoutQueued = true;
    requestAnimationFrame(() => { layoutQueued = false; syncLayoutVars(); });
  }
  // Se o professor arrastou a barra da caneta, ela volta ao canto da área livre quando os painéis
  // abrem/fecham ou a tela muda (para nunca ficar por cima de um painel).
  function resetToolbarPosition() {
    const tb = document.getElementById('annotateToolbar');
    if (!tb || !tb.style || !tb.style.left) return;
    tb.style.left = ''; tb.style.top = ''; tb.style.right = ''; tb.style.bottom = '';
  }
  function setControlsCollapsed(collapsed) {
    controlsPanel.classList.toggle('panel-collapsed', collapsed);
    controlsToggle.classList.toggle('panel-collapsed', collapsed);
    document.body.classList.toggle('controls-collapsed', collapsed);
    const label = collapsed ? 'Expandir controles' : 'Recolher controles';
    controlsToggle.textContent = mqNarrow.matches ? (collapsed ? 'Controles ▴' : 'Recolher controles ▾') : (collapsed ? '›' : '‹');
    controlsToggle.title = label;
    controlsToggle.setAttribute('aria-label', label);
    controlsToggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    refreshFraming();
    queueLayoutSync(true);
    requestRender();
  }
  function setStatsCollapsed(collapsed) {
    statsPanel.classList.toggle('panel-collapsed', collapsed);
    statsToggle.classList.toggle('panel-collapsed', collapsed);
    const label = collapsed ? 'Mostrar propriedades da figura' : 'Esconder propriedades da figura';
    statsToggle.textContent = mqNarrow.matches ? (collapsed ? 'Dados ▾' : 'Dados ▴') : (collapsed ? '‹' : '›');
    statsToggle.title = label;
    statsToggle.setAttribute('aria-label', label);
    statsToggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    refreshFraming();
    queueLayoutSync(true);
    requestRender();
  }
  // 27/12 (teste no celular 360×740, modo aula): com a gaveta e "Dados" abertos ao mesmo tempo, a cena
  // ficava com menos de 100 px de altura e o cartão "Propriedades da figura" (no mínimo 120 px) cobria
  // "Ver em 3D"/"Padrão" e a caneta. No celular, no modo aula, abrir um fecha o outro: abrir "Dados"
  // recolhe a gaveta (fica a barrinha "Controles ▴") e abrir os controles esconde "Dados".
  function umPainelPorVez() { return mqNarrow.matches && !!(Lab.aula && Lab.aula.ativo); }
  controlsToggle.addEventListener('click', () => {
    const abrir = controlsPanel.classList.contains('panel-collapsed');
    if (abrir && umPainelPorVez() && !statsPanel.classList.contains('panel-collapsed')) setStatsCollapsed(true);
    setControlsCollapsed(!abrir);
  });
  statsToggle.addEventListener('click', () => {
    const abrir = statsPanel.classList.contains('panel-collapsed');
    if (abrir && umPainelPorVez() && !controlsPanel.classList.contains('panel-collapsed')) setControlsCollapsed(true);
    setStatsCollapsed(!abrir);
  });
  // No celular as propriedades começam recolhidas (nada cobre a figura por padrão).
  function applyNarrowDefaults() {
    setControlsCollapsed(controlsPanel.classList.contains('panel-collapsed'));
    setStatsCollapsed(mqNarrow.matches ? true : statsPanel.classList.contains('panel-collapsed'));
  }
  if (mqNarrow.addEventListener) mqNarrow.addEventListener('change', applyNarrowDefaults);
  else if (mqNarrow.addListener) mqNarrow.addListener(applyNarrowDefaults);

  // Aviso curto junto ao controle quando um valor é ajustado automaticamente.
  const warnTimers = {};
  function showParamWarn(id, text) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = text;
    el.classList.remove('hidden');
    clearTimeout(warnTimers[id]);
    warnTimers[id] = setTimeout(() => el.classList.add('hidden'), 4500);
  }
  // ---------------- Fase 4b: valor real de cada controle ----------------
  // Cada deslizante tem uma caixa onde se digita QUALQUER número (makeSliderTypeable). O estado guarda
  // o valor real; o deslizante (que o navegador corta no min/max) mostra o valor mais próximo dentro do
  // intervalo dele e fica encostado na ponta. Arrastar o deslizante volta a valer o valor dele.
  // CAMPOS[id] = { tipo, get() → valor real no estado, mostra(v) → texto do rótulo, val (rótulo) }.
  // tipos: medida, raio, lados, angParalelogramo, angAgudo, angLivre, deslocamento (ver validarValor),
  // giro (qualquer ângulo, reduzido a 0°–360°) e limitado (câmera/posição: fica no intervalo do deslizante).
  function campo(id, def) { CAMPOS[id] = def; }
  // O valor que chegou num evento 'input': o real (caixa, arrasto, modo aula) ou o do deslizante.
  function valorDe(slider) { return slider.__real !== undefined ? slider.__real : parseFloat(slider.value); }
  // Muda um controle pelo mesmo caminho do professor (evento 'input'), com o valor real.
  function definirValor(id, v) {
    const sl = document.getElementById(id);
    if (!sl) return;
    sl.__real = v;
    sl.value = v;
    try { sl.dispatchEvent(new Event('input')); } finally { sl.__real = undefined; }
  }
  // O estado mudou por fora (arrasto de vértice, trava de par): deslizante, rótulo e caixa acompanham.
  function sincronizarCampo(id) {
    const c = CAMPOS[id], sl = document.getElementById(id);
    if (!c || !sl) return;
    const v = c.get();
    sl.value = v;
    if (c.val && c.mostra) c.val.textContent = c.mostra(v);
    if (CAIXAS[id]) CAIXAS[id].erroCampo = '';
    sl.dispatchEvent(new Event('lab:sync'));
  }

  // ---------------- Wire up: Polígonos ----------------
  const nSlider = document.getElementById('nSlider');
  const nVal = document.getElementById('nVal');
  campo('nSlider', { tipo: 'lados', get: () => state.n, mostra: (v) => Lab.fmt(v, 0), val: nVal });
  nSlider.addEventListener('input', () => {
    state.n = Math.round(valorDe(nSlider));
    nVal.textContent = Lab.fmt(state.n, 0);
    overridePts.poligonos = null;
    requestRebuild();
  });

  // ---------------- Wire up: Triângulos ----------------
  function wireTriSlider(sliderId, valId, key) {
    const slider = document.getElementById(sliderId);
    const val = document.getElementById(valId);
    campo(sliderId, { tipo: 'medida', get: () => state.tri[key], mostra: f1, val });
    slider.addEventListener('input', () => {
      state.tri[key] = valorDe(slider);
      val.textContent = f1(state.tri[key]);
      overridePts.triangulos = null;
      requestRebuild();
    });
  }
  wireTriSlider('triAbSlider', 'triAbVal', 'ab');
  wireTriSlider('triBcSlider', 'triBcVal', 'bc');
  wireTriSlider('triCaSlider', 'triCaVal', 'ca');

  // ---------------- Pares travados: o "menor" nunca passa do "maior" ----------------
  // pairs: [idMenor, idMaior, objeto de estado, chaveMenor, chaveMaior, folga mínima, aviso, id do aviso, pode igualar?]
  // Fase 4b: sem o teto do deslizante — o outro valor acompanha o valor real (folga de 0,1, ou 10%
  // da medida quando ela é menor que 1). Diminuir o "maior" abaixo do "menor" baixa o menor.
  function lockPair(target, kSmall, kBig, idSmall, idBig, warnId, msg, allowEqual, onFix) {
    return function (changedKey) {
      const ref = changedKey === kSmall ? target[kSmall] : target[kBig];
      const gap = allowEqual ? 0 : Math.min(0.1, Math.abs(ref) * 0.1);
      if (target[kSmall] <= target[kBig] - gap + 1e-9 * Math.max(1, Math.abs(ref))) return;
      const arr = (x) => Lab.arred(x, 6);
      if (changedKey === kSmall) {
        target[kBig] = arr(target[kSmall] + gap);
        sincronizarCampo(idBig);
      } else {
        const want = arr(target[kBig] - gap);
        target[kSmall] = want > 0 ? want : arr(target[kBig] / 2);
        sincronizarCampo(idSmall);
      }
      if (onFix) onFix();
      showParamWarn(warnId, msg);
    };
  }

  // ---------------- Wire up: Quadriláteros ----------------
  // Escolhe o tipo de quadrilátero (o mesmo que tocar no botão; também usado pelo modo aula).
  function setQuadType(type) {
    state.quad.type = type;
    document.querySelectorAll('.quad-type-btn').forEach(b => { const on = b.dataset.type === type; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    ['Quadrado','Retangulo','Losango','Paralelogramo','Trapezio'].forEach(name => {
      const el = document.getElementById('quadParams' + name);
      if (el) el.classList.toggle('hidden', name.toLowerCase() !== type);
    });
    overridePts.quadrilateros = null;
    requestRebuild();
  }
  document.querySelectorAll('.quad-type-btn').forEach(btn => {
    btn.addEventListener('click', () => setQuadType(btn.dataset.type));
  });

  const fixQuadTrap = lockPair(state.quad, 'trapb', 'trapB', 'trapbSlider', 'trapBSlider', 'trapWarn', 'A base menor precisa ser menor que a base maior — ajustei o outro valor.', false);
  const fixQuadLos = lockPair(state.quad, 'losd', 'losD', 'losdSlider', 'losDSlider', 'losWarn', 'A diagonal menor não pode passar da diagonal maior — ajustei o outro valor.', true);
  function wireQuadSlider(sliderId, valId, key, decimals, suffix, fix, tipo) {
    const slider = document.getElementById(sliderId);
    const val = document.getElementById(valId);
    campo(sliderId, { tipo: tipo || 'medida', get: () => state.quad[key], mostra: (v) => fx(v, decimals) + (suffix || ''), val });
    slider.addEventListener('input', () => {
      state.quad[key] = valorDe(slider);
      if (fix) fix(key);
      val.textContent = fx(state.quad[key], decimals) + (suffix || "");
      overridePts.quadrilateros = null;
      requestRebuild();
    });
  }
  wireQuadSlider('quadLadoSlider', 'quadLadoVal', 'lado', 1);
  wireQuadSlider('retBaseSlider', 'retBaseVal', 'retBase', 1);
  wireQuadSlider('retAlturaSlider', 'retAlturaVal', 'retAltura', 1);
  wireQuadSlider('losDSlider', 'losDVal', 'losD', 1, '', fixQuadLos);
  wireQuadSlider('losdSlider', 'losdVal', 'losd', 1, '', fixQuadLos);
  wireQuadSlider('paraBaseSlider', 'paraBaseVal', 'paraBase', 1);
  wireQuadSlider('paraLadoSlider', 'paraLadoVal', 'paraLado', 1);
  wireQuadSlider('paraAnguloSlider', 'paraAnguloVal', 'paraAngulo', 0, '°', null, 'angParalelogramo');
  wireQuadSlider('trapBSlider', 'trapBVal', 'trapB', 1, '', fixQuadTrap);
  wireQuadSlider('trapbSlider', 'trapbVal', 'trapb', 1, '', fixQuadTrap);
  wireQuadSlider('trapHSlider', 'trapHVal', 'trapH', 1);
  wireQuadSlider('trapOffSlider', 'trapOffVal', 'trapOffset', 2, '', null, 'deslocamento');

  document.querySelectorAll('.trap-type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.quad.trapTipo = btn.dataset.trap;
      document.querySelectorAll('.trap-type-btn').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      document.getElementById('trapOffsetRow').classList.toggle('hidden', btn.dataset.trap !== 'escaleno');
      overridePts.quadrilateros = null;
      requestRebuild();
    });
  });

  // ---------------- Wire up: Área ----------------
  // Escolhe a figura da aba Área (o mesmo que tocar no botão; também usado pelo modo aula).
  function setAreaType(type) {
    state.area.shapeType = type;
    document.querySelectorAll('.area-type-btn').forEach(b => { const on = b.dataset.type === type; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    ['Triangulo','Quadrado','Retangulo','Losango','Paralelogramo','Trapezio','Poligono','Circulo'].forEach(name => {
      const el = document.getElementById('areaParams' + name);
      if (el) el.classList.toggle('hidden', name.toLowerCase() !== type);
    });
    overridePts.area = null;
    requestRebuild();
  }
  document.querySelectorAll('.area-type-btn').forEach(btn => {
    btn.addEventListener('click', () => setAreaType(btn.dataset.type));
  });

  const fixAreaTrap = lockPair(state.area.quad, 'trapb', 'trapB', 'areaTrapbSlider', 'areaTrapBSlider', 'areaTrapWarn', 'A base menor precisa ser menor que a base maior — ajustei o outro valor.', false);
  const fixAreaLos = lockPair(state.area.quad, 'losd', 'losD', 'areaLosdSlider', 'areaLosDSlider', 'areaLosWarn', 'A diagonal menor não pode passar da diagonal maior — ajustei o outro valor.', true);
  function wireAreaSlider(sliderId, valId, target, key, decimals, suffix, fix, tipo) {
    const slider = document.getElementById(sliderId);
    const val = document.getElementById(valId);
    campo(sliderId, { tipo: tipo || 'medida', get: () => target[key], mostra: (v) => fx(v, decimals) + (suffix || ''), val });
    slider.addEventListener('input', () => {
      target[key] = tipo === 'lados' ? Math.round(valorDe(slider)) : valorDe(slider);
      if (fix) fix(key);
      val.textContent = fx(target[key], decimals) + (suffix || "");
      overridePts.area = null;
      requestRebuild();
    });
  }
  wireAreaSlider('areaTriAbSlider', 'areaTriAbVal', state.area.tri, 'ab', 1);
  wireAreaSlider('areaTriBcSlider', 'areaTriBcVal', state.area.tri, 'bc', 1);
  wireAreaSlider('areaTriCaSlider', 'areaTriCaVal', state.area.tri, 'ca', 1);
  wireAreaSlider('areaQuadLadoSlider', 'areaQuadLadoVal', state.area.quad, 'lado', 1);
  wireAreaSlider('areaRetBaseSlider', 'areaRetBaseVal', state.area.quad, 'retBase', 1);
  wireAreaSlider('areaRetAlturaSlider', 'areaRetAlturaVal', state.area.quad, 'retAltura', 1);
  wireAreaSlider('areaLosDSlider', 'areaLosDVal', state.area.quad, 'losD', 1, '', fixAreaLos);
  wireAreaSlider('areaLosdSlider', 'areaLosdVal', state.area.quad, 'losd', 1, '', fixAreaLos);
  wireAreaSlider('areaParaBaseSlider', 'areaParaBaseVal', state.area.quad, 'paraBase', 1);
  wireAreaSlider('areaParaLadoSlider', 'areaParaLadoVal', state.area.quad, 'paraLado', 1);
  wireAreaSlider('areaParaAnguloSlider', 'areaParaAnguloVal', state.area.quad, 'paraAngulo', 0, '°', null, 'angParalelogramo');
  wireAreaSlider('areaTrapBSlider', 'areaTrapBVal', state.area.quad, 'trapB', 1, '', fixAreaTrap);
  wireAreaSlider('areaTrapbSlider', 'areaTrapbVal', state.area.quad, 'trapb', 1, '', fixAreaTrap);
  wireAreaSlider('areaTrapHSlider', 'areaTrapHVal', state.area.quad, 'trapH', 1);
  wireAreaSlider('areaPolyNSlider', 'areaPolyNVal', state.area.poligono, 'n', 0, '', null, 'lados');
  wireAreaSlider('areaPolyRSlider', 'areaPolyRVal', state.area.poligono, 'raio', 1, '', null, 'raio');
  wireAreaSlider('areaCirculoRaioSlider', 'areaCirculoRaioVal', state.area.circulo, 'raio', 1, '', null, 'raio');

  // ---------------- Wire up: Semelhança (Fase 7c) ----------------
  // Caixas e deslizantes com o valor real (Fase 4b); botões das opções; "Esconder a resposta".
  function wireSem(id, alvo, chave, tipo, casas, suf) {
    const slider = document.getElementById(id), val = document.getElementById(id.replace(/Slider$/, 'Val'));
    const mostra = (v) => fx(v, casas) + (suf || '');
    campo(id, { tipo, get: () => alvo[chave], mostra, val });
    slider.addEventListener('input', () => {
      alvo[chave] = valorDe(slider);
      if (val) val.textContent = mostra(alvo[chave]);
      requestRebuild();
    });
  }
  const SEM_CAMPOS = {
    fator: { ab: 'semFatAbSlider', bc: 'semFatBcSlider', ca: 'semFatCaSlider', base: 'semFatBaseSlider', alt: 'semFatAltSlider', k: 'semKSlider' },
    compara: { l1: ['semCmpL1aSlider', 'semCmpL1bSlider', 'semCmpL1cSlider'], l2: ['semCmpL2aSlider', 'semCmpL2bSlider', 'semCmpL2cSlider'],
      a1: ['semCmpG1aSlider', 'semCmpG1bSlider'], a2: ['semCmpG2aSlider', 'semCmpG2bSlider'], r1: ['semCmpR1bSlider', 'semCmpR1hSlider'], r2: ['semCmpR2bSlider', 'semCmpR2hSlider'] },
    paralela: { ad: 'semParAdSlider', db: 'semParDbSlider', ab: 'semParAbSlider', de: 'semParDeSlider', ae: 'semParAeSlider', bc: 'semParBcSlider', ac: 'semParAcSlider' },
    sombras: { h1: 'semSomH1Slider', s1: 'semSomS1Slider', s2: 'semSomS2Slider', h2: 'semSomH2Slider' },
    tales: { a1: 'semTalA1Slider', a2: 'semTalA2Slider', b1: 'semTalB1Slider', bt: 'semTalBtSlider' },
    escala: { E: 'semEscESlider', mapa: 'semEscMapaSlider', real: 'semEscRealSlider', a: 'semEscASlider', b: 'semEscBSlider' }
  };
  const SEM_TIPO_CAMPO = { k: 'fator', E: 'escala' };
  Object.keys(SEM_CAMPOS).forEach(sit => {
    const sub = state.sem[sit];
    Object.keys(SEM_CAMPOS[sit]).forEach(chave => {
      const ids = SEM_CAMPOS[sit][chave];
      const tipo = SEM_TIPO_CAMPO[chave] || (sit === 'compara' && /^a/.test(chave) ? 'angTri' : 'medida');
      const casas = tipo === 'angTri' || tipo === 'escala' ? 0 : 1, suf = tipo === 'angTri' ? '°' : '';
      if (Array.isArray(ids)) ids.forEach((id, i) => wireSem(id, sub[chave], i, tipo, casas, suf));
      else wireSem(ids, sub, chave, tipo, casas, suf);
    });
  });
  // opções (botões do painel): nome → [seletor, atributo data-, objeto, chave]
  const SEM_OPCOES = {
    tipo: ['.sem-tipo-btn', 'tipo', () => state.sem, 'tipo'], fig: ['.sem-fig-btn', 'fig', () => state.sem.fator, 'fig'], pos: ['.sem-pos-btn', 'pos', () => state.sem.fator, 'pos'],
    cmp: ['.sem-cmp-btn', 'cmp', () => state.sem.compara, 'cmp'], par: ['.sem-par-btn', 'par', () => state.sem.paralela, 'pos'], med: ['.sem-med-btn', 'med', () => state.sem.paralela, 'med'],
    nomes: ['.sem-nome-btn', 'nomes', () => state.sem.sombras, 'nomes'], sabe: ['.sem-sabe-btn', 'sabe', () => state.sem.sombras, 'sabe'],
    tal: ['.sem-tal-btn', 'tal', () => state.sem.tales, 'sabe'], esc: ['.sem-esc-btn', 'esc', () => state.sem.escala, 'dir']
  };
  function semMostra(id, on) { const el = document.getElementById(id); if (el) el.classList.toggle('hidden', !on); }
  // Painel da aba conforme as opções: grupos e linhas visíveis, botões ativos, interruptores.
  function semSincronizaPainel() {
    const S = state.sem;
    ['fator', 'compara', 'paralela', 'sombras', 'tales', 'escala'].forEach(t => semMostra('semParams' + t.charAt(0).toUpperCase() + t.slice(1), S.tipo === t));
    semMostra('semFatTri', S.fator.fig !== 'retangulo'); semMostra('semFatRet', S.fator.fig === 'retangulo');
    semMostra('semCmpLados', S.compara.cmp === 'lados'); semMostra('semCmpAng', S.compara.cmp === 'angulos'); semMostra('semCmpRet', S.compara.cmp === 'retangulos');
    const P = S.paralela;
    semMostra('semParDbRow', P.pos !== 'oposto'); semMostra('semParAbRow', P.pos === 'oposto');
    semMostra('semParAde', P.med !== 'abc'); semMostra('semParAbc', P.med === 'abc');
    semMostra('semParAeRow', !P.reto); semMostra('semParAcRow', !P.reto);
    semMostra('semSomS2Row', S.sombras.sabe !== 'altura'); semMostra('semSomH2Row', S.sombras.sabe === 'altura');
    semMostra('semTalB1Row', S.tales.sabe !== 'total'); semMostra('semTalBtRow', S.tales.sabe === 'total');
    const d = S.escala.dir;
    semMostra('semEscERow', d !== 'descobrir'); semMostra('semEscMapaRow', d === 'mapa' || d === 'descobrir'); semMostra('semEscRealRow', d === 'real' || d === 'descobrir'); semMostra('semEscArea', d === 'area');
    Object.keys(SEM_OPCOES).forEach(nome => {
      const [sel, attr, obj, chave] = SEM_OPCOES[nome], v = obj()[chave];
      document.querySelectorAll(sel).forEach(b => { const on = b.dataset[attr] === v; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    });
    const reto = document.getElementById('semParReto'), escB = document.getElementById('semEsconder');
    if (reto) reto.checked = !!P.reto;
    if (escB) escB.checked = !!S.esconder;
  }
  // Muda uma opção pelo mesmo caminho do botão (também usada pelo modo aula e pelos testes).
  function semOpcao(nome, v) {
    if (nome === 'reto') state.sem.paralela.reto = !!v;
    else if (nome === 'esconder') state.sem.esconder = !!v;
    else { const o = SEM_OPCOES[nome]; if (!o) throw new Error('opção desconhecida: ' + nome); o[2]()[o[3]] = v; }
    semSincronizaPainel();
    requestRebuild();
  }
  Object.keys(SEM_OPCOES).forEach(nome => {
    const [sel, attr] = SEM_OPCOES[nome];
    document.querySelectorAll(sel).forEach(b => b.addEventListener('click', () => semOpcao(nome, b.dataset[attr])));
  });
  document.getElementById('semParReto').addEventListener('change', (e) => semOpcao('reto', e.target.checked));
  document.getElementById('semEsconder').addEventListener('change', (e) => semOpcao('esconder', e.target.checked));
  // Monta uma situação de uma vez: semConfig('sombras', { nomes: 'torre', h1: 1.2, s1: 0.8, sabe: 'sombra', s2: 14, esconder: true }).
  // As opções (botões) vêm antes; os números vão pelas caixas (valor real, como digitados).
  const SEM_OPCAO_DE = { fator: { fig: 'fig', pos: 'pos' }, compara: { cmp: 'cmp' }, paralela: { pos: 'par', med: 'med', reto: 'reto' },
    sombras: { nomes: 'nomes', sabe: 'sabe' }, tales: { sabe: 'tal' }, escala: { dir: 'esc' } };
  function semConfig(tipo, cfg) {
    cfg = cfg || {};
    semOpcao('tipo', tipo);
    Object.keys(cfg).forEach(k => { if (k === 'esconder') semOpcao('esconder', cfg[k]); else if (SEM_OPCAO_DE[tipo][k]) semOpcao(SEM_OPCAO_DE[tipo][k], cfg[k]); });
    Object.keys(cfg).forEach(k => {
      if (k === 'esconder' || SEM_OPCAO_DE[tipo][k]) return;
      const ids = SEM_CAMPOS[tipo][k];
      if (!ids) throw new Error(`semConfig: ${tipo}.${k}`);
      if (Array.isArray(ids)) ids.forEach((id, i) => definirValor(id, cfg[k][i])); else definirValor(ids, cfg[k]);
    });
  }
  semSincronizaPainel();

  // ---------------- Wire up: Volume ----------------
  const VOL_PARAM_GROUPS = { cubo:'Cubo', paralelepipedo:'Paralelepipedo', prisma:'Prisma', piramide:'Piramide', cilindro:'Cilindro', cone:'Cone', esfera:'Esfera', troncoCone:'TroncoCone', troncoPiramide:'TroncoPiramide' };
  const VOL_SLIDER_IDS = {
    cubo: { lado: { slider:'volCuboLadoSlider', val:'volCuboLadoVal' } },
    paralelepipedo: {
      comprimento: { slider:'volParCompSlider', val:'volParCompVal' },
      largura: { slider:'volParLargSlider', val:'volParLargVal' },
      altura: { slider:'volParAltSlider', val:'volParAltVal' }
    },
    prisma: { lado: { slider:'volPrismaLadoSlider', val:'volPrismaLadoVal' }, altura: { slider:'volPrismaAltSlider', val:'volPrismaAltVal' } },
    piramide: { lado: { slider:'volPirLadoSlider', val:'volPirLadoVal' }, altura: { slider:'volPirAltSlider', val:'volPirAltVal' } },
    cilindro: { raio: { slider:'volCilRaioSlider', val:'volCilRaioVal' }, altura: { slider:'volCilAltSlider', val:'volCilAltVal' } },
    cone: { raio: { slider:'volConeRaioSlider', val:'volConeRaioVal' }, altura: { slider:'volConeAltSlider', val:'volConeAltVal' } },
    esfera: { raio: { slider:'volEsfRaioSlider', val:'volEsfRaioVal' } },
    troncoCone: { rMaior: { slider:'volTcRMaiorSlider', val:'volTcRMaiorVal' }, rMenor: { slider:'volTcRMenorSlider', val:'volTcRMenorVal' }, altura: { slider:'volTcAltSlider', val:'volTcAltVal' } },
    troncoPiramide: { lMaior: { slider:'volTpLMaiorSlider', val:'volTpLMaiorVal' }, lMenor: { slider:'volTpLMenorSlider', val:'volTpLMenorVal' }, altura: { slider:'volTpAltSlider', val:'volTpAltVal' } }
  };

  document.querySelectorAll('.vol-type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const inst = getSelectedVolumeInstance();
      inst.type = btn.dataset.type;
      inst.params = defaultParamsForType(inst.type);
      inst.override = null;
      syncVolumePanelToSelection();
      requestRebuild();
    });
  });

  // Tronco: raio/lado menor sempre menor que o maior (senão a figura deixa de ser tronco).
  const volLocks = {
    troncoCone: { small: 'rMenor', big: 'rMaior', idSmall: 'volTcRMenorSlider', idBig: 'volTcRMaiorSlider', warn: 'volTcWarn', msg: 'O raio menor precisa ser menor que o raio maior — ajustei o outro valor.' },
    troncoPiramide: { small: 'lMenor', big: 'lMaior', idSmall: 'volTpLMenorSlider', idBig: 'volTpLMaiorSlider', warn: 'volTpWarn', msg: 'O lado menor precisa ser menor que o lado maior — ajustei o outro valor.' }
  };
  function wireVolSlider(sliderId, valId, type, key, decimals) {
    const slider = document.getElementById(sliderId);
    const val = document.getElementById(valId);
    campo(sliderId, { tipo: /^r/.test(key) ? 'raio' : 'medida', val, mostra: (v) => fx(v, decimals),
      get: () => { const inst = getSelectedVolumeInstance(); return inst && inst.type === type ? inst.params[key] : parseFloat(slider.value); } });
    slider.addEventListener('input', () => {
      const inst = getSelectedVolumeInstance();
      if (inst.type !== type) return; // stale event from a hidden panel; ignore
      inst.params[key] = valorDe(slider);
      const L = volLocks[type];
      if (L && (key === L.small || key === L.big)) lockPair(inst.params, L.small, L.big, L.idSmall, L.idBig, L.warn, L.msg, false)(key);
      val.textContent = fx(inst.params[key], decimals);
      inst.override = null;
      requestRebuild();
    });
  }
  wireVolSlider('volCuboLadoSlider', 'volCuboLadoVal', 'cubo', 'lado', 1);
  wireVolSlider('volParCompSlider', 'volParCompVal', 'paralelepipedo', 'comprimento', 1);
  wireVolSlider('volParLargSlider', 'volParLargVal', 'paralelepipedo', 'largura', 1);
  wireVolSlider('volParAltSlider', 'volParAltVal', 'paralelepipedo', 'altura', 1);
  wireVolSlider('volPrismaLadoSlider', 'volPrismaLadoVal', 'prisma', 'lado', 1);
  wireVolSlider('volPrismaAltSlider', 'volPrismaAltVal', 'prisma', 'altura', 1);
  wireVolSlider('volPirLadoSlider', 'volPirLadoVal', 'piramide', 'lado', 1);
  wireVolSlider('volPirAltSlider', 'volPirAltVal', 'piramide', 'altura', 1);
  wireVolSlider('volCilRaioSlider', 'volCilRaioVal', 'cilindro', 'raio', 1);
  wireVolSlider('volCilAltSlider', 'volCilAltVal', 'cilindro', 'altura', 1);
  wireVolSlider('volConeRaioSlider', 'volConeRaioVal', 'cone', 'raio', 1);
  wireVolSlider('volConeAltSlider', 'volConeAltVal', 'cone', 'altura', 1);
  wireVolSlider('volEsfRaioSlider', 'volEsfRaioVal', 'esfera', 'raio', 1);
  wireVolSlider('volTcRMaiorSlider', 'volTcRMaiorVal', 'troncoCone', 'rMaior', 1);
  wireVolSlider('volTcRMenorSlider', 'volTcRMenorVal', 'troncoCone', 'rMenor', 1);
  wireVolSlider('volTcAltSlider', 'volTcAltVal', 'troncoCone', 'altura', 1);
  wireVolSlider('volTpLMaiorSlider', 'volTpLMaiorVal', 'troncoPiramide', 'lMaior', 1);
  wireVolSlider('volTpLMenorSlider', 'volTpLMenorVal', 'troncoPiramide', 'lMenor', 1);
  wireVolSlider('volTpAltSlider', 'volTpAltVal', 'troncoPiramide', 'altura', 1);

  // Visibilidade do sólido selecionado (um único listener por controle) + legenda clicável.
  [['toggleVolSolid', 'showSolid'], ['toggleVolVertices', 'showVertices'], ['toggleVolSides', 'showSides'], ['toggleVolNet', 'showNet']].forEach(([id, key]) => {
    const cb = document.getElementById(id);
    const legendBtn = document.querySelector(`.legend-item[data-toggle="${id}"]`);
    const syncLegend = () => { if (legendBtn) { legendBtn.classList.toggle('off', !cb.checked); legendBtn.setAttribute('aria-pressed', cb.checked ? 'true' : 'false'); } };
    cb.addEventListener('change', () => { getSelectedVolumeInstance()[key] = cb.checked; syncLegend(); requestRebuild(); });
    cb.addEventListener('lab:sync', syncLegend);
    if (legendBtn) legendBtn.addEventListener('click', () => { cb.checked = !cb.checked; cb.dispatchEvent(new Event('change')); });
    syncLegend();
  });

  // "Transparente": vale para todos os sólidos da cena
  const toggleVolXray = document.getElementById('toggleVolXray');
  toggleVolXray.checked = state.volume.xray;
  toggleVolXray.addEventListener('change', () => { state.volume.xray = toggleVolXray.checked; requestRebuild(); });

  document.getElementById('volAddInstanceBtn').addEventListener('click', () => {
    const id = state.volume.nextId++;
    const col = (id - 2) % 3, row = Math.floor((id - 2) / 3);
    const inst = makeVolumeInstance(id, 'cubo', (col + 1) * 3.4, row * 3.4);
    state.volume.instances.push(inst);
    state.volume.selectedId = id;
    syncVolumePanelToSelection();
    requestRebuild();
  });

  // ---------------- Wire up: Pitágoras ----------------
  function wirePitSlider(sliderId, valId, key) {
    const slider = document.getElementById(sliderId);
    const val = document.getElementById(valId);
    campo(sliderId, { tipo: 'medida', get: () => state.pitagoras[key], mostra: f1, val });
    slider.addEventListener('input', () => {
      state.pitagoras[key] = valorDe(slider);
      val.textContent = f1(state.pitagoras[key]);
      requestRebuild();
    });
  }
  wirePitSlider('pitBSlider', 'pitBVal', 'b');
  wirePitSlider('pitCSlider', 'pitCVal', 'c');
  document.getElementById('togglePitSquares').addEventListener('change', (e) => { state.pitagoras.showSquares = e.target.checked; requestRebuild(); });
  document.getElementById('togglePitValues').addEventListener('change', (e) => { state.pitagoras.showValues = e.target.checked; requestRebuild(); });
  document.getElementById('togglePitLetters').addEventListener('change', (e) => { state.pitagoras.showLetters = e.target.checked; requestRebuild(); });

  // ---------------- Wire up: Relações Métricas ----------------
  function wireRelSlider(sliderId, valId, key) {
    const slider = document.getElementById(sliderId);
    const val = document.getElementById(valId);
    campo(sliderId, { tipo: 'medida', get: () => state.relacoes[key], mostra: f1, val });
    slider.addEventListener('input', () => {
      state.relacoes[key] = valorDe(slider);
      val.textContent = f1(state.relacoes[key]);
      requestRebuild();
    });
  }
  wireRelSlider('relBSlider', 'relBVal', 'b');
  wireRelSlider('relCSlider', 'relCVal', 'c');
  function wireRelToggle(checkboxId, key) {
    document.getElementById(checkboxId).addEventListener('change', (e) => {
      state.relacoes.show[key] = e.target.checked;
      requestRebuild();
    });
  }
  wireRelToggle('toggleRelPyth', 'pyth');
  wireRelToggle('toggleRelBn', 'bn');
  wireRelToggle('toggleRelCm', 'cm');
  wireRelToggle('toggleRelHmn', 'hmn');
  wireRelToggle('toggleRelAhbc', 'ahbc');

  // ---------------- Wire up: Trigonometria ----------------
  const TRIG_PARAM_GROUPS = { razoes: 'Razoes', senos: 'Senos', cossenos: 'Cossenos', circulo: 'Circulo' };
  document.querySelectorAll('.trig-type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.trig.mode = btn.dataset.type;
      document.querySelectorAll('.trig-type-btn').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      Object.values(TRIG_PARAM_GROUPS).forEach(suffix => {
        const el = document.getElementById('trigParams' + suffix);
        if (el) el.classList.add('hidden');
      });
      const activeEl = document.getElementById('trigParams' + TRIG_PARAM_GROUPS[btn.dataset.type]);
      if (activeEl) activeEl.classList.remove('hidden');
      document.getElementById('trigParamsCirculoSignals').classList.toggle('hidden', btn.dataset.type !== 'circulo');
      requestRebuild();
    });
  });

  function wireTrigSlider(sliderId, valId, target, key, decimals, suffix, tipo) {
    const slider = document.getElementById(sliderId);
    const val = document.getElementById(valId);
    campo(sliderId, { tipo: tipo || 'medida', get: () => target[key], mostra: (v) => fx(v, decimals) + (suffix || ''), val });
    slider.addEventListener('input', () => {
      target[key] = valorDe(slider);
      val.textContent = fx(target[key], decimals) + (suffix || '');
      requestRebuild();
    });
  }
  wireTrigSlider('trigThetaSlider', 'trigThetaVal', state.trig.razoes, 'theta', 0, '°', 'angAgudo');
  wireTrigSlider('trigHipSlider', 'trigHipVal', state.trig.razoes, 'hip', 1);
  wireTrigSlider('trigSenASlider', 'trigSenAVal', state.trig.senos, 'a', 1);
  wireTrigSlider('trigSenBSlider', 'trigSenBVal', state.trig.senos, 'b', 1);
  wireTrigSlider('trigSenCSlider', 'trigSenCVal', state.trig.senos, 'c', 1);
  wireTrigSlider('trigCosASlider', 'trigCosAVal', state.trig.cossenos, 'a', 1);
  wireTrigSlider('trigCosBSlider', 'trigCosBVal', state.trig.cossenos, 'b', 1);
  wireTrigSlider('trigCosCSlider', 'trigCosCVal', state.trig.cossenos, 'c', 1);
  wireTrigSlider('trigCircThetaSlider', 'trigCircThetaVal', state.trig.circulo, 'theta', 0, '°', 'angLivre');
  document.getElementById('toggleTrigQuadProj').addEventListener('change', (e) => { state.trig.circulo.showQuadProj = e.target.checked; requestRebuild(); });
  document.getElementById('toggleTrigSinSign').addEventListener('change', (e) => { state.trig.circulo.showSinSign = e.target.checked; requestRebuild(); });
  document.getElementById('toggleTrigCosSign').addEventListener('change', (e) => { state.trig.circulo.showCosSign = e.target.checked; requestRebuild(); });
  document.getElementById('toggleTrigTanSign').addEventListener('change', (e) => { state.trig.circulo.showTanSign = e.target.checked; requestRebuild(); });

  // ---------------- Wire up: shared visibility toggles (por aba; sincronizados com a legenda) ----------------
  function wireVisibilityToggle(checkboxId, stateKey) {
    const checkbox = document.getElementById(checkboxId);
    const legendBtn = document.querySelector(`.legend-item[data-toggle="${checkboxId}"]`);
    checkbox.addEventListener('change', () => {
      state[stateKey] = checkbox.checked;
      if (visByTab[state.mode]) visByTab[state.mode][stateKey] = checkbox.checked;
      if (legendBtn) { legendBtn.classList.toggle('off', !checkbox.checked); legendBtn.setAttribute('aria-pressed', checkbox.checked ? 'true' : 'false'); }
      requestRebuild();
    });
    if (legendBtn) {
      legendBtn.addEventListener('click', () => {
        checkbox.checked = !checkbox.checked;
        checkbox.dispatchEvent(new Event('change'));
      });
    }
  }
  wireVisibilityToggle('toggleVertices', 'showVertices');
  wireVisibilityToggle('toggleSides', 'showSides');
  wireVisibilityToggle('toggleInterior', 'showInterior');
  wireVisibilityToggle('toggleExterior', 'showExterior');
  wireVisibilityToggle('toggleExtension', 'showExtension');
  wireVisibilityToggle('toggleBigLabel', 'showBigLabel');

  // ---------------- Wire up: shared transforms ----------------
  // No Volume, rotação/inclinação/escala mexem direto no grupo do sólido (sem reconstruir a cena).
  const rotSlider = document.getElementById('rotSlider');
  campo('rotSlider', { tipo: 'giro', get: () => parseFloat(rotSlider.value) }); // girar 400° = girar 40°
  const rotVal = document.getElementById('rotVal');
  function selectedVolGroup() {
    const inst = getSelectedVolumeInstance();
    return { inst, grp: inst ? volumeInstanceGroups[inst.id] : null };
  }
  function applyRotY(deg) {
    if (figureLocked()) return; // vista 2D (e círculo): figura sempre de frente (controles desligados)
    rotVal.textContent = Math.round(deg) + '°';
    rotSlider.value = deg;
    rotSlider.dispatchEvent(new Event('lab:sync')); // caixinha digitável acompanha os botões de 45°
    if (state.mode === 'volume') {
      const { inst, grp } = selectedVolGroup();
      inst.transform.rotY = deg;
      if (grp) grp.yawGroup.rotation.y = THREE.MathUtils.degToRad(deg); else requestRebuild();
    } else {
      state.rotationY = deg;
      transformGroup.rotation.y = THREE.MathUtils.degToRad(deg);
    }
    requestRender();
  }
  rotSlider.addEventListener('input', () => applyRotY(parseFloat(rotSlider.value)));
  document.getElementById('toggleAutoRotate').addEventListener('change', (e) => { state.autoRotate = e.target.checked; requestRender(); });
  document.getElementById('rotPlus').addEventListener('click', () => {
    const cur = state.mode === 'volume' ? getSelectedVolumeInstance().transform.rotY : state.rotationY;
    applyRotY((cur + 45) % 360);
  });
  document.getElementById('rotMinus').addEventListener('click', () => {
    const cur = state.mode === 'volume' ? getSelectedVolumeInstance().transform.rotY : state.rotationY;
    applyRotY((cur - 45 + 360) % 360);
  });

  // Flutuação decorativa: desligada por padrão em TODOS os aparelhos (parada, a página não desenha).
  const toggleFloat = document.getElementById('toggleFloat');
  state.float = false;
  toggleFloat.checked = state.float;
  toggleFloat.addEventListener('change', () => {
    state.float = toggleFloat.checked;
    if (!state.float) floatGroup.position.y = FLOAT_HEIGHT;
    requestRender();
  });

  // Tilt (floatGroup, not transformGroup) — rotates the shape about its own floating center.
  const tiltSlider = document.getElementById('tiltSlider');
  const tiltVal = document.getElementById('tiltVal');
  function applyTilt(deg) {
    if (figureLocked()) return; // vista 2D (e círculo): nunca de perfil
    tiltSlider.value = deg;
    tiltVal.textContent = Math.round(deg) + '°';
    tiltSlider.dispatchEvent(new Event('lab:sync')); // caixinha acompanha os botões Em pé / Deitado
    if (state.mode === 'volume') {
      const { inst, grp } = selectedVolGroup();
      inst.transform.tilt = deg;
      if (grp) grp.tiltGroup.rotation.x = THREE.MathUtils.degToRad(deg); else requestRebuild();
    } else {
      state.tiltX = deg;
      floatGroup.rotation.x = THREE.MathUtils.degToRad(deg);
    }
    requestRender();
  }
  tiltSlider.addEventListener('input', () => applyTilt(parseFloat(tiltSlider.value)));
  document.getElementById('tiltFlat').addEventListener('click', () => applyTilt(0));
  document.getElementById('tiltUp').addEventListener('click', () => applyTilt(90));

  const txSlider = document.getElementById('txSlider');
  const txVal = document.getElementById('txVal');
  const tzSlider = document.getElementById('tzSlider');
  const tzVal = document.getElementById('tzVal');
  function applyTranslate(axis, v) {
    if (figureLocked()) return; // vista 2D: a figura fica no centro (arrastar o vazio move a vista)
    (axis === 'x' ? txVal : tzVal).textContent = f1(v);
    if (state.mode === 'volume') {
      const { inst, grp } = selectedVolGroup();
      inst.transform['t' + axis] = v;
      if (grp) grp.yawGroup.position[axis] = v; else requestRebuild();
    } else {
      state['t' + axis] = v;
      transformGroup.position[axis] = v;
    }
    requestRender();
  }
  txSlider.addEventListener('input', () => applyTranslate('x', parseFloat(txSlider.value)));
  tzSlider.addEventListener('input', () => applyTranslate('z', parseFloat(tzSlider.value)));

  const scaleSlider = document.getElementById('scaleSlider');
  const scaleVal = document.getElementById('scaleVal');
  function applyScale(v) {
    v = Math.min(2.4, Math.max(0.4, v));
    scaleSlider.value = v;
    scaleVal.textContent = f2(v) + '×';
    scaleSlider.dispatchEvent(new Event('lab:sync')); // caixinha acompanha os botões Aumentar / Reduzir
    if (state.mode === 'volume') {
      const { inst, grp } = selectedVolGroup();
      inst.transform.scale = v;
      if (grp) grp.yawGroup.scale.setScalar(v); else requestRebuild();
    } else {
      state.scale = v;
      transformGroup.scale.set(v, v, v);
    }
    updateHitRadii();
    requestRender();
  }
  scaleSlider.addEventListener('input', () => applyScale(parseFloat(scaleSlider.value)));
  const curScale = () => (state.mode === 'volume' ? getSelectedVolumeInstance().transform.scale : state.scale);
  document.getElementById('scalePlus').addEventListener('click', () => applyScale(curScale() + 0.2));
  document.getElementById('scaleMinus').addEventListener('click', () => applyScale(curScale() - 0.2));

  document.getElementById('resetAll').addEventListener('click', () => {
    if (state.mode === 'volume') {
      const inst = getSelectedVolumeInstance();
      inst.transform = { rotY: 0, tilt: 0, tx: 0, tz: 0, scale: 1 };
      inst.override = null;
      syncVolumePanelToSelection();
      requestRebuild();
      return;
    }
    state.rotationY = 0; state.tiltX = 0; state.tx = 0; state.tz = 0; state.scale = 1; state.autoRotate = false;
    setTransformSliders(0, 0, 0, 0, 1);
    document.getElementById('toggleAutoRotate').checked = false;
    transformGroup.rotation.y = 0;
    floatGroup.rotation.x = 0;
    transformGroup.position.set(0, 0, 0);
    transformGroup.scale.set(1, 1, 1);
    applyFigureLock();
    resetView(false);
    overridePts[state.mode] = null;
    requestRebuild();
  });

  // ---------------- Drag interactions: reshape a vertex, or move the whole figure ----------------
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  let dragMode = null; // 'vertex' | 'figure' | null
  let dragVertexIndex = -1;
  let dragPointerId = null;
  const lastDragWorldPoint = new THREE.Vector3();
  const dragHitPoint = new THREE.Vector3();

  function updatePointerNDC(evt) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointerNDC.x = ((evt.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((evt.clientY - rect.top) / rect.height) * 2 + 1;
  }
  function setRayFromPointer(evt) {
    updatePointerNDC(evt);
    raycaster.setFromCamera(pointerNDC, camera);
  }
  function updateDragPlaneY() {
    const wp = new THREE.Vector3();
    floatGroup.getWorldPosition(wp);
    dragPlane.set(new THREE.Vector3(0, 1, 0), -wp.y);
  }
  // Plane matching the shape's own orientation (its local XZ plane) — works when tilted too.
  function updateDragPlaneToShape() {
    const normal = new THREE.Vector3(0, 1, 0);
    const q = new THREE.Quaternion();
    shapeGroup.getWorldQuaternion(q);
    normal.applyQuaternion(q);
    const point = new THREE.Vector3();
    shapeGroup.getWorldPosition(point);
    dragPlane.setFromNormalAndCoplanarPoint(normal, point);
  }
  // Volume solids: plane facing the camera at the vertex's own depth.
  function updateDragPlaneToCamera(worldPoint) {
    const normal = new THREE.Vector3();
    camera.getWorldDirection(normal);
    dragPlane.setFromNormalAndCoplanarPoint(normal, worldPoint);
  }
  // Entre os alvos atingidos, escolhe o vértice cujo centro está mais perto do raio (os alvos são
  // grandes para o dedo e podem se sobrepor em figuras pequenas).
  function pickVertex() {
    const hits = raycaster.intersectObjects(vertexMeshes, false);
    if (!hits.length) return null;
    let best = null, bestD = Infinity;
    hits.forEach(h => {
      h.object.getWorldPosition(_wp);
      const d = raycaster.ray.distanceSqToPoint(_wp);
      if (d < bestD) { bestD = d; best = h.object; }
    });
    return best;
  }

  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return; // left click / primary touch only
    if (dragMode) return; // segundo dedo: deixa a pinça para a câmera
    setRayFromPointer(e);

    const vObj = pickVertex();
    if (vObj) {
      dragMode = 'vertex';
      dragPointerId = e.pointerId;
      dragVertexIndex = vObj.userData.vertexIndex;
      controls.enabled = false;
      renderer.domElement.setPointerCapture(e.pointerId);
      if (state.mode === 'volume') {
        const wp = new THREE.Vector3();
        vObj.getWorldPosition(wp);
        updateDragPlaneToCamera(wp);
      } else {
        updateDragPlaneToShape();
      }
      e.stopPropagation();
      e.preventDefault();
      return;
    }
    const bHits = figureLocked() ? [] : raycaster.intersectObjects(figureBodyMeshes, false);
    if (bHits.length) {
      dragMode = 'figure';
      dragPointerId = e.pointerId;
      controls.enabled = false;
      renderer.domElement.setPointerCapture(e.pointerId);
      updateDragPlaneY();
      raycaster.ray.intersectPlane(dragPlane, lastDragWorldPoint);
      if (state.mode === 'volume') {
        const hitInstanceId = bHits[0].object.userData.instanceId;
        volDragInstanceId = hitInstanceId;
        if (hitInstanceId !== state.volume.selectedId) {
          state.volume.selectedId = hitInstanceId;
          syncVolumePanelToSelection();
          requestRebuild(); // as alças de vértice passam para o sólido selecionado
        }
      }
      e.stopPropagation();
      e.preventDefault();
      return;
    }
    // otherwise: let OrbitControls handle it (camera orbit)
  }, true);

  // Arrasto de ponto que É um controle (catetos, θ do círculo): o valor real vai pelo mesmo caminho da caixa.
  function setSliderFromDrag(id, value) { definirValor(id, value); }
  // Posição no desenho → medida real, no passo 0,1 do deslizante (÷ escala: com 1 : 5, passo 0,5).
  function valorDoArrasto(local) {
    const k = escalaAtual, passo = 0.1 / k;
    const v = THREE.MathUtils.clamp(local, 0.1, 10) / k;
    return Lab.arred(Math.max(passo, Math.round(v / passo) * passo), 8);
  }
  // Fase 4b (achado do navegador): arrastar vértice atualiza as caixas e os deslizantes dos lados.
  // Triângulo: AB, BC, CA medidos. Quadriláteros (aba e Área): as medidas do tipo escolhido lidas na
  // figura arrastada (lado, base e altura, diagonais, ângulo, bases e altura). Digitar ou deslizar
  // depois volta à figura do tipo escolhido com essas medidas. Arredondado a 2 casas, como o painel.
  function sincronizarDoArrasto(pts) {
    const r2 = (x) => Lab.arred(x, 2);
    const d = (i, j) => r2(dist(pts[i], pts[j]));
    const pares = [];
    const lados3 = (alvo, ids) => { alvo.ab = d(0, 1); alvo.bc = d(1, 2); alvo.ca = d(2, 0); pares.push(...ids); };
    const quad = (q, tipo, pre) => {
      const id = (s) => pre ? 'area' + s.charAt(0).toUpperCase() + s.slice(1) : s;
      if (pts.length !== 4 || !polygonAngles(pts).simple) return;
      const altura = r2(dist(pts[3], footOfPerpendicular(pts[3], pts[0], pts[1])));
      if (tipo === 'quadrado') { q.lado = d(0, 1); pares.push(id('quadLadoSlider')); }
      else if (tipo === 'retangulo') { q.retBase = d(0, 1); q.retAltura = d(1, 2); pares.push(id('retBaseSlider'), id('retAlturaSlider')); }
      else if (tipo === 'losango') { const D1 = d(0, 2), D2 = d(1, 3); q.losD = Math.max(D1, D2); q.losd = Math.min(D1, D2); pares.push(id('losDSlider'), id('losdSlider')); }
      else if (tipo === 'paralelogramo') {
        q.paraBase = d(0, 1); q.paraLado = d(3, 0); q.paraAngulo = Lab.arred(angleBetweenDeg(pts[3], pts[0], pts[1]), 1);
        pares.push(id('paraBaseSlider'), id('paraLadoSlider'), id('paraAnguloSlider'));
      } else if (tipo === 'trapezio') { q.trapB = d(0, 1); q.trapb = d(2, 3); q.trapH = altura; pares.push(id('trapBSlider'), id('trapbSlider'), id('trapHSlider')); }
    };
    if (state.mode === 'triangulos' && pts.length === 3) lados3(state.tri, TRI_IDS);
    else if (state.mode === 'quadrilateros') quad(state.quad, state.quad.type, false);
    else if (state.mode === 'area') {
      if (state.area.shapeType === 'triangulo' && pts.length === 3) lados3(state.area.tri, ['areaTriAbSlider', 'areaTriBcSlider', 'areaTriCaSlider']);
      else quad(state.area.quad, state.area.shapeType, true);
    }
    pares.forEach(sincronizarCampo);
  }

  let hoverPending = null;
  renderer.domElement.addEventListener('pointermove', (e) => {
    if (!dragMode) {
      // cursor de "pegar" só com mouse; agrupado em 1 teste por quadro
      if (e.pointerType !== 'mouse') return;
      if (!hoverPending) {
        hoverPending = { clientX: e.clientX, clientY: e.clientY };
        requestAnimationFrame(() => {
          const ev = hoverPending; hoverPending = null;
          setRayFromPointer(ev);
          renderer.domElement.style.cursor = raycaster.intersectObjects(vertexMeshes, false).length ? 'grab'
            : (!figureLocked() && raycaster.intersectObjects(figureBodyMeshes, false).length) ? 'move' : 'default';
        });
      } else { hoverPending.clientX = e.clientX; hoverPending.clientY = e.clientY; }
      return;
    }
    if (e.pointerId !== dragPointerId) return;
    renderer.domElement.style.cursor = dragMode === 'vertex' ? 'grabbing' : 'move';
    setRayFromPointer(e);
    const hit = raycaster.ray.intersectPlane(dragPlane, dragHitPoint);
    if (!hit) return;

    if (dragMode === 'vertex') {
      if (state.mode === 'volume') {
        const inst = getSelectedVolumeInstance();
        const grp = volumeInstanceGroups[inst.id];
        if (!grp) return;
        const local = grp.tiltGroup.worldToLocal(dragHitPoint.clone());
        // a deformação fica guardada nas medidas reais (o desenho está × escalaVol)
        const K = escalaVol, loc = { x: local.x / K, y: local.y / K, z: local.z / K };
        if (inst.type === 'cone') {
          inst.override = [loc];
        } else {
          const def = polyhedronDef(inst.type, inst.params);
          if (def) {
            const arr = ensureVolumeOverride(inst, def.vertices);
            if (dragVertexIndex >= 0 && dragVertexIndex < arr.length) arr[dragVertexIndex] = loc;
          }
        }
        requestRebuild();
      } else if (state.mode === 'pitagoras') {
        // B desliza no eixo x (cateto c), C no eixo z (cateto b); A (ângulo reto) não se arrasta.
        // Fase 4b: o valor vai para o estado e para a caixa (valor real = posição no desenho ÷ escala).
        const local = shapeGroup.worldToLocal(dragHitPoint.clone());
        if (dragVertexIndex === 1) setSliderFromDrag('pitCSlider', valorDoArrasto(local.x));
        else if (dragVertexIndex === 2) setSliderFromDrag('pitBSlider', valorDoArrasto(local.z));
      } else if (state.mode === 'relacoes') {
        const local = shapeGroup.worldToLocal(dragHitPoint.clone());
        if (dragVertexIndex === 1) setSliderFromDrag('relCSlider', valorDoArrasto(local.x));
        else if (dragVertexIndex === 2) setSliderFromDrag('relBSlider', valorDoArrasto(local.z));
      } else if (state.mode === 'trigonometria' && state.trig.mode === 'circulo') {
        // worldToLocal já desfaz o espelhamento do grupo: local.z é o eixo do seno
        const local = shapeGroup.worldToLocal(dragHitPoint.clone());
        let deg = Math.atan2(local.z, local.x) * 180 / Math.PI;
        if (deg < 0) deg += 360;
        setSliderFromDrag('trigCircThetaSlider', Math.round(deg));
      } else {
        const local = shapeGroup.worldToLocal(dragHitPoint.clone());
        const arr = ensureOverrideArray();
        const k = escalaAtual; // vértices guardados nas medidas reais
        if (dragVertexIndex >= 0 && dragVertexIndex < arr.length) arr[dragVertexIndex] = { x: local.x / k, z: local.z / k };
        sincronizarDoArrasto(arr);
        requestRebuild();
      }
    } else if (dragMode === 'figure') {
      const dx = dragHitPoint.x - lastDragWorldPoint.x;
      const dz = dragHitPoint.z - lastDragWorldPoint.z;
      lastDragWorldPoint.copy(dragHitPoint);
      if (state.mode === 'volume' && volDragInstanceId !== null) {
        const inst = state.volume.instances.find(i => i.id === volDragInstanceId);
        const grp = volumeInstanceGroups[volDragInstanceId];
        if (inst && grp) {
          inst.transform.tx = THREE.MathUtils.clamp(inst.transform.tx + dx, -12, 12);
          inst.transform.tz = THREE.MathUtils.clamp(inst.transform.tz + dz, -12, 12);
          grp.yawGroup.position.x = inst.transform.tx;
          grp.yawGroup.position.z = inst.transform.tz;
          if (inst.id === state.volume.selectedId) {
            txSlider.value = inst.transform.tx; txVal.textContent = f1(inst.transform.tx);
            tzSlider.value = inst.transform.tz; tzVal.textContent = f1(inst.transform.tz);
            txSlider.dispatchEvent(new Event('lab:sync')); tzSlider.dispatchEvent(new Event('lab:sync'));
          }
        }
      } else {
        state.tx = THREE.MathUtils.clamp(state.tx + dx, -6, 6);
        state.tz = THREE.MathUtils.clamp(state.tz + dz, -6, 6);
        transformGroup.position.x = state.tx;
        transformGroup.position.z = state.tz;
        txSlider.value = state.tx; txVal.textContent = f1(state.tx);
        tzSlider.value = state.tz; tzVal.textContent = f1(state.tz);
        txSlider.dispatchEvent(new Event('lab:sync')); tzSlider.dispatchEvent(new Event('lab:sync'));
      }
      requestRender();
    }
  });

  function endDrag(e) {
    if (dragMode && e.pointerId !== dragPointerId) return;
    if (dragMode) {
      try { renderer.domElement.releasePointerCapture(e.pointerId); } catch (err) {}
    }
    dragMode = null;
    dragPointerId = null;
    dragVertexIndex = -1;
    volDragInstanceId = null;
    controls.enabled = true;
    requestRender();
  }
  renderer.domElement.addEventListener('pointerup', endDrag);
  renderer.domElement.addEventListener('pointercancel', endDrag);

  // ---------------- Tamanho: o renderer acompanha o CONTÊINER da cena, não a janela ----------------
  // O callback do ResizeObserver só agenda (rAF); e só reage se o tamanho mudou de verdade.
  let resizeQueued = false;
  function queueResize() {
    if (resizeQueued) return;
    resizeQueued = true;
    requestAnimationFrame(() => {
      resizeQueued = false;
      const { w, h } = containerSize();
      if (w + 'x' + h + '@' + (window.devicePixelRatio || 1) === lastSceneSize) return;
      onSceneResize();
    });
  }
  if (window.ResizeObserver) new ResizeObserver(queueResize).observe(container);
  window.addEventListener('resize', () => { queueResize(); queueLayoutSync(true); });
  window.addEventListener('orientationchange', () => { queueResize(); queueLayoutSync(true); });

  controls.addEventListener('change', () => { requestRender(); hitRadiiDirty = true; });
  controls.addEventListener('start', () => { if (view2D) view2DTouched = true; else view3DTouched = true; });
  let hitRadiiDirty = false;
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { clock.getDelta(); requestRender(); } });

  // ---------------- Laço de desenho (sob demanda) ----------------
  const clock = new THREE.Clock();
  let floatTime = 0;
  function animate() {
    requestAnimationFrame(animate);
    if (document.hidden) return; // aba oculta: não gasta bateria
    const dt = Math.min(clock.getDelta(), 0.1);
    if (needsRebuild) rebuild();
    if (state.float && !dragMode && !figureLocked()) {
      floatTime += dt;
      floatGroup.position.y = FLOAT_HEIGHT + Math.sin(floatTime * BOB_SPEED) * BOB_AMPLITUDE;
      needsRender = true;
    }
    if (state.autoRotate && !figureLocked()) {
      const step = 21 * dt; // ~0,35° por quadro a 60 fps
      const antes = Math.round(parseFloat(rotSlider.value));
      if (state.mode === 'volume') {
        const inst = getSelectedVolumeInstance();
        const grp = inst && volumeInstanceGroups[inst.id];
        if (grp) {
          inst.transform.rotY = (inst.transform.rotY + step) % 360;
          grp.yawGroup.rotation.y = THREE.MathUtils.degToRad(inst.transform.rotY);
          rotSlider.value = inst.transform.rotY;
          rotVal.textContent = Math.round(inst.transform.rotY) + '°';
        }
      } else {
        state.rotationY = (state.rotationY + step) % 360;
        transformGroup.rotation.y = THREE.MathUtils.degToRad(state.rotationY);
        rotSlider.value = state.rotationY;
        rotVal.textContent = Math.round(state.rotationY) + '°';
      }
      if (Math.round(parseFloat(rotSlider.value)) !== antes) rotSlider.dispatchEvent(new Event('lab:sync'));
      needsRender = true;
    }
    if (camAnim) stepCamAnim();                    // transição 2D ↔ 3D (só enquanto dura)
    else if (controls.update()) needsRender = true; // amortecimento ainda em movimento
    if (!needsRender) return;
    needsRender = false;
    if (hitRadiiDirty && !dragMode) { hitRadiiDirty = false; updateHitRadii(); }
    renderer.render(scene, camera);
  }

  // ---------------- Valor de cada controle deslizante pode ser digitado (vírgula ou ponto) ----------------
  // Fase 4b: a caixa aceita QUALQUER número (negativo, decimal, vírgula ou ponto, "−" ou "-", 1.000.000)
  // e NÃO corta no min/max do deslizante: o valor real vai para o estado (definirValor) e a figura
  // reenquadra. Número que não vale para a figura: a caixa fica marcada (borda tracejada, ⚠ e texto
  // logo abaixo, com o porquê) e a figura continua a última válida. Controles de câmera/posição
  // (tipo 'limitado') continuam no intervalo do deslizante, com um aviso de qual valor foi usado.
  function textoCaixa(v, casas) {
    let c = casas;
    while (c < 6 && Math.abs(Lab.arred(v, c) - v) > 1e-9 * Math.max(1, Math.abs(v))) c++;
    return Lab.fmt(v, c, { milhar: false }); // sem ponto de milhar: o texto relido dá o mesmo número
  }
  function makeSliderTypeable(slider) {
    if (slider.dataset.typeableAdded) return;
    slider.dataset.typeableAdded = '1';
    const row = slider.closest('.row');
    const label = row ? row.querySelector('.row-label') : null;
    const span = label ? label.querySelector('.val') : null;
    const labelText = label ? (label.childNodes[0] && label.childNodes[0].textContent || label.textContent).trim() : (slider.getAttribute('aria-label') || 'Valor');
    const step = parseFloat(slider.step) || 1;
    const decimals = step >= 1 ? 0 : (String(slider.step).split('.')[1] || '').length;

    const input = document.createElement('input');
    input.type = 'text';
    input.inputMode = 'decimal';
    input.autocomplete = 'off';
    input.className = 'slider-typein';
    input.setAttribute('aria-label', labelText + ' (digite qualquer valor)');
    const aviso = document.createElement('div');
    aviso.classList.add('typein-aviso', 'hidden');
    aviso.id = slider.id + 'Aviso';
    aviso.setAttribute('role', 'status');
    input.setAttribute('aria-describedby', aviso.id);
    const caixa = { input, aviso, erroCampo: '', erroFigura: '', info: '', nome: labelText };
    CAIXAS[slider.id] = caixa;
    const real = () => { const c = CAMPOS[slider.id]; const v = c ? c.get() : NaN; return isFinite(v) ? v : parseFloat(slider.value); };
    const show = () => { input.value = textoCaixa(real(), decimals); };
    show();
    slider.setAttribute('aria-label', labelText);

    if (span) {
      span.insertAdjacentElement('afterend', input);
      span.classList.add('hidden-for-typein');
      span.setAttribute('aria-hidden', 'true');
    } else if (row) {
      row.insertBefore(input, slider);
    } else {
      slider.insertAdjacentElement('afterend', input);
    }
    if (row) row.appendChild(aviso);
    else slider.insertAdjacentElement('afterend', aviso);

    // o estado mudou (deslizante, caixa, arrasto, modo aula): a caixa mostra o valor real e perde a marca
    const atualizar = () => {
      caixa.erroCampo = '';
      if (slider.__real === undefined) caixa.info = '';
      if (document.activeElement !== input) show();
      pintarCaixa(slider.id);
    };
    slider.addEventListener('input', atualizar);
    slider.addEventListener('lab:sync', atualizar);

    function applyFromInput() {
      const c = CAMPOS[slider.id] || { tipo: 'limitado' };
      const bruto = String(input.value).trim();
      if (!bruto) { caixa.erroCampo = ''; show(); pintarCaixa(slider.id); return; }
      const v = lerNumero(bruto);
      if (isNaN(v)) { caixa.erroCampo = 'Digite um número (por exemplo 2,5 ou −3).'; pintarCaixa(slider.id); return; }
      let w = v, info = '';
      if (c.tipo === 'limitado') {
        const min = parseFloat(slider.min), max = parseFloat(slider.max);
        w = Math.min(max, Math.max(min, v));
        if (w !== v) info = `${labelText} vai de ${fe(min)} a ${fe(max)} (controle da vista): usei ${fe(w)}.`;
      } else if (c.tipo === 'giro') {
        w = Lab.arred(((v % 360) + 360) % 360, 6);
        if (w !== v) info = `Girar ${fe(v)}° deixa a figura na mesma posição que girar ${fe(w)}°.`;
      } else {
        const erro = validarValor(c.tipo, v, labelText);
        if (erro) { caixa.erroCampo = erro; pintarCaixa(slider.id); return; }
      }
      definirValor(slider.id, w);
      caixa.info = info;
      show();
      pintarCaixa(slider.id);
    }
    input.addEventListener('change', applyFromInput);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { applyFromInput(); input.blur(); }
    });
  }
  document.querySelectorAll('#controls input[type=range]').forEach(makeSliderTypeable);

  // Rótulos acessíveis dos interruptores (o texto visível fica num elemento irmão).
  document.querySelectorAll('.toggle-row, .auto-row').forEach(rowEl => {
    const cb = rowEl.querySelector('input[type=checkbox]');
    if (!cb || cb.hasAttribute('aria-label')) return;
    const textEl = rowEl.querySelector(':scope > span');
    if (textEl) cb.setAttribute('aria-label', textEl.textContent.trim());
  });
  document.querySelectorAll('.legend-item').forEach(b => b.setAttribute('aria-pressed', b.classList.contains('off') ? 'false' : 'true'));
  document.querySelectorAll('.tab-btn, .ctrl-btn.quad-type-btn, .ctrl-btn.area-type-btn, .ctrl-btn.vol-type-btn, .ctrl-btn.trig-type-btn, .ctrl-btn.trap-type-btn, .ctrl-btn[class*="sem-"]')
    .forEach(b => b.setAttribute('aria-pressed', b.classList.contains('active') ? 'true' : 'false'));

  // ---------------- Annotation layer: pen / eraser toolbar ----------------
  const annotateCanvas = document.getElementById('annotateCanvas');
  const actx = annotateCanvas.getContext('2d');
  let annotateMode = null; // 'pen' | 'eraser' | null
  let isDrawingStroke = false;
  let lastDrawPoint = null;
  let penColor = '#ffd93d';

  // Redimensiona sem apagar o que já foi desenhado (copia para um canvas temporário e de volta).
  function resizeAnnotateCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth, h = window.innerHeight;
    if (annotateCanvas.width === Math.round(w * dpr) && annotateCanvas.height === Math.round(h * dpr)) return;
    let copy = null;
    if (annotateCanvas.width && annotateCanvas.height) {
      copy = document.createElement('canvas');
      copy.width = annotateCanvas.width; copy.height = annotateCanvas.height;
      copy.getContext('2d').drawImage(annotateCanvas, 0, 0);
    }
    const oldCssW = annotateCanvas.width / (annotateCanvas._dpr || dpr), oldCssH = annotateCanvas.height / (annotateCanvas._dpr || dpr);
    annotateCanvas.width = Math.round(w * dpr);
    annotateCanvas.height = Math.round(h * dpr);
    annotateCanvas.style.width = w + 'px';
    annotateCanvas.style.height = h + 'px';
    annotateCanvas._dpr = dpr;
    actx.setTransform(1, 0, 0, 1, 0, 0);
    if (copy) actx.drawImage(copy, 0, 0, copy.width, copy.height, 0, 0, oldCssW * dpr, oldCssH * dpr);
    actx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeAnnotateCanvas();
  window.addEventListener('resize', resizeAnnotateCanvas);

  // ---- Variáveis de layout: --header-h (altura real do cabeçalho), --free-left/--free-right (área
  // livre entre os painéis) e --banner-h (nome da figura). Atualizadas FORA do callback do
  // ResizeObserver (rAF) e só quando mudam — evita "ResizeObserver loop completed…".
  const topbarEl = document.querySelector('.topbar');
  const lastLayoutVars = {};
  function setLayoutVar(name, px) {
    px = Math.round(px);
    if (lastLayoutVars[name] === px) return false;
    lastLayoutVars[name] = px;
    document.documentElement.style.setProperty(name, px + 'px');
    return true;
  }
  function syncLayoutVars() {
    const narrow = window.innerWidth <= 900;
    const fl = narrow ? 0 : (controlsPanel.classList.contains('panel-collapsed') ? 0 : controlsPanel.offsetWidth);
    const fr = narrow ? 0 : (statsPanel.classList.contains('panel-collapsed') ? 0 : statsPanel.offsetWidth + 22);
    let changed = setLayoutVar('--header-h', topbarEl.offsetHeight);
    changed = setLayoutVar('--free-left', fl) || changed;
    changed = setLayoutVar('--free-right', fr) || changed;
    changed = setLayoutVar('--banner-h', shapeNameBanner.offsetHeight) || changed;
    if (changed) refreshFraming();
  }
  syncLayoutVars();
  if (window.ResizeObserver) {
    const roLayout = new ResizeObserver(() => queueLayoutSync(false));
    roLayout.observe(topbarEl);
    roLayout.observe(shapeNameBanner);
  }

  // ---- Make the pen/eraser toolbar itself draggable, so it never permanently blocks content ----
  const annotateToolbar = document.getElementById('annotateToolbar');
  const annotateDragHandle = document.getElementById('annotateDragHandle');
  let toolbarDragging = false;
  let toolbarDragOffset = { x: 0, y: 0 };

  annotateDragHandle.addEventListener('pointerdown', (e) => {
    toolbarDragging = true;
    const rect = annotateToolbar.getBoundingClientRect();
    toolbarDragOffset.x = e.clientX - rect.left;
    toolbarDragOffset.y = e.clientY - rect.top;
    annotateToolbar.style.left = rect.left + 'px';
    annotateToolbar.style.top = rect.top + 'px';
    annotateToolbar.style.right = 'auto';
    annotateToolbar.style.bottom = 'auto';
    annotateDragHandle.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  annotateDragHandle.addEventListener('pointermove', (e) => {
    if (!toolbarDragging) return;
    const maxLeft = window.innerWidth - annotateToolbar.offsetWidth - 4;
    const maxTop = window.innerHeight - annotateToolbar.offsetHeight - 4;
    const newLeft = Math.max(4, Math.min(e.clientX - toolbarDragOffset.x, maxLeft));
    const newTop = Math.max(4, Math.min(e.clientY - toolbarDragOffset.y, maxTop));
    annotateToolbar.style.left = newLeft + 'px';
    annotateToolbar.style.top = newTop + 'px';
  });
  function endToolbarDrag(e) {
    toolbarDragging = false;
    try { annotateDragHandle.releasePointerCapture(e.pointerId); } catch (err) {}
  }
  annotateDragHandle.addEventListener('pointerup', endToolbarDrag);
  annotateDragHandle.addEventListener('pointercancel', endToolbarDrag);

  function clearAnnotations() {
    actx.save();
    actx.setTransform(1, 0, 0, 1, 0, 0);
    actx.clearRect(0, 0, annotateCanvas.width, annotateCanvas.height);
    actx.restore();
  }

  function setAnnotateMode(mode) {
    annotateMode = (annotateMode === mode) ? null : mode;
    const pen = document.getElementById('annotatePenBtn'), er = document.getElementById('annotateEraserBtn');
    pen.classList.toggle('active', annotateMode === 'pen');
    er.classList.toggle('active', annotateMode === 'eraser');
    pen.setAttribute('aria-pressed', annotateMode === 'pen' ? 'true' : 'false');
    er.setAttribute('aria-pressed', annotateMode === 'eraser' ? 'true' : 'false');
    annotateToolbar.classList.toggle('pen-on', annotateMode === 'pen');
    annotateCanvas.classList.toggle('drawing-active', !!annotateMode);
    annotateCanvas.style.cursor = annotateMode === 'pen' ? 'crosshair' : (annotateMode === 'eraser' ? 'cell' : 'default');
  }
  document.getElementById('annotatePenBtn').addEventListener('click', () => setAnnotateMode('pen'));
  document.getElementById('annotateEraserBtn').addEventListener('click', () => setAnnotateMode('eraser'));
  document.getElementById('annotateClearBtn').addEventListener('click', clearAnnotations);
  document.querySelectorAll('.annotate-swatch').forEach(sw => {
    sw.addEventListener('click', () => {
      penColor = sw.dataset.color;
      document.querySelectorAll('.annotate-swatch').forEach(s2 => { s2.classList.remove('active'); s2.setAttribute('aria-pressed', 'false'); });
      sw.classList.add('active');
      sw.setAttribute('aria-pressed', 'true');
    });
  });

  function getCanvasPoint(e) {
    const rect = annotateCanvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  annotateCanvas.style.touchAction = 'none';
  annotateCanvas.addEventListener('pointerdown', (e) => {
    if (!annotateMode) return;
    isDrawingStroke = true;
    lastDrawPoint = getCanvasPoint(e);
    annotateCanvas.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  annotateCanvas.addEventListener('pointermove', (e) => {
    if (!annotateMode || !isDrawingStroke) return;
    const pt = getCanvasPoint(e);
    actx.lineJoin = 'round';
    actx.lineCap = 'round';
    if (annotateMode === 'pen') {
      actx.globalCompositeOperation = 'source-over';
      actx.strokeStyle = penColor;
      actx.lineWidth = 3.5;
    } else {
      actx.globalCompositeOperation = 'destination-out';
      actx.lineWidth = 28;
    }
    actx.beginPath();
    actx.moveTo(lastDrawPoint.x, lastDrawPoint.y);
    actx.lineTo(pt.x, pt.y);
    actx.stroke();
    lastDrawPoint = pt;
  });
  function endAnnotateStroke() { isDrawingStroke = false; }
  annotateCanvas.addEventListener('pointerup', endAnnotateStroke);
  annotateCanvas.addEventListener('pointercancel', endAnnotateStroke);

  // As fontes da web (Manrope) chegam depois do primeiro desenho: quando chegarem, refaz os rótulos.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      for (const [key, e] of labelCache) { e.tex.dispose(); e.mat.dispose(); labelCache.delete(key); }
      requestRebuild();
    }).catch(() => {});
  }

  // ================= Modo aula: "Pergunte à turma" (Fase 2; js/aula.js) =================
  // Cada pergunta: preparar() deixa o laboratório no ponto de partida (a mesma figura para todos);
  // fazer() muda o laboratório pelos mesmos caminhos dos controles e devolve o texto do que mudou.
  // A resposta é o que o laboratório mostra depois do fazer() (conferido em node com uma conta
  // independente: revisao/testes-geometria/t14_aula.js). Trigonometria (Ensino Médio): sem perguntas.
  function aulaSlider(id, v) {
    const s = document.getElementById(id);
    s.value = v;
    s.dispatchEvent(new Event('input')); // como o professor mexendo no controle
  }
  function aulaMarcar(id, on) {
    const c = document.getElementById(id);
    if (c.checked === on) return;
    c.checked = on;
    c.dispatchEvent(new Event('change'));
  }
  const AULA_VIS = { showVertices: 'toggleVertices', showSides: 'toggleSides', showInterior: 'toggleInterior',
    showExterior: 'toggleExterior', showExtension: 'toggleExtension', showBigLabel: 'toggleBigLabel' };
  // Componentes visíveis da aba atual (só os que a pergunta pede; o modo aula devolve tudo ao sair).
  function aulaVer(vis) { Object.keys(vis).forEach(k => aulaMarcar(AULA_VIS[k], !!vis[k])); }
  const VER_INTERNOS = { showVertices: true, showSides: true, showInterior: true, showExterior: false, showExtension: false, showBigLabel: true };
  const VER_EXTERNOS = { showVertices: true, showSides: true, showInterior: true, showExterior: true, showExtension: true, showBigLabel: true };
  const VER_AREA = { showVertices: true, showSides: true, showInterior: false, showExterior: false, showExtension: false, showBigLabel: true };
  const VER_TRIANGULO = { showVertices: true, showSides: true, showBigLabel: true };
  function aulaRefazer() { rebuild(); requestRender(); }
  // Vista padrão da aba (2D nas abas planas, 3D no Volume), sem animação.
  function aulaVistaPadrao() {
    const quer2D = defaultView2D(state.mode);
    if (view2D !== quer2D) setView(quer2D, { animar: false });
    else resetView(false);
  }
  const lido = (id) => document.getElementById(id).textContent;
  function aulaPoligono(n, vis) { aulaVer(vis); overridePts.poligonos = null; aulaSlider('nSlider', n); aulaRefazer(); }
  function aulaTriangulo(ab, bc, ca) {
    overridePts.triangulos = null;
    aulaSlider('triAbSlider', ab); aulaSlider('triBcSlider', bc); aulaSlider('triCaSlider', ca);
    aulaRefazer();
  }
  // valores: [[id do controle, valor], ...] na ordem dada (diagonal menor antes da maior: sem trava)
  function aulaQuad(tipo, valores) { setQuadType(tipo); (valores || []).forEach(([id, v]) => aulaSlider(id, v)); aulaRefazer(); }
  function aulaArea(tipo, valores) { aulaVer(VER_AREA); setAreaType(tipo); (valores || []).forEach(([id, v]) => aulaSlider(id, v)); aulaRefazer(); }
  // Volume: a cena fica só com os sólidos pedidos ([tipo, medidas, deslocamento em x]); o último fica selecionado.
  function aulaSolidos(lista) {
    state.volume.instances = lista.map(([tipo, medidas, tx]) => {
      const inst = makeVolumeInstance(state.volume.nextId++, tipo, tx || 0, 0);
      Object.assign(inst.params, medidas);
      return inst;
    });
    state.volume.selectedId = state.volume.instances[state.volume.instances.length - 1].id;
    aulaMarcar('toggleVolXray', false);
    syncVolumePanelToSelection();
    aulaRefazer();
  }
  function aulaNovoSolido(tipo, medidas, tx) { // como "+ Adicionar sólido"
    const inst = makeVolumeInstance(state.volume.nextId++, tipo, tx, 0);
    Object.assign(inst.params, medidas);
    state.volume.instances.push(inst);
    state.volume.selectedId = inst.id;
    syncVolumePanelToSelection();
    aulaRefazer();
  }
  function aulaTrocarSolido(tipo) { // como tocar no botão do tipo de sólido
    const inst = getSelectedVolumeInstance();
    inst.type = tipo; inst.params = defaultParamsForType(tipo); inst.override = null;
    syncVolumePanelToSelection();
    aulaRefazer();
  }
  function aulaPitagoras(b, c, comValores) {
    aulaVer(VER_TRIANGULO);
    aulaMarcar('togglePitSquares', true); aulaMarcar('togglePitValues', comValores !== false); aulaMarcar('togglePitLetters', true);
    aulaSlider('pitBSlider', b); aulaSlider('pitCSlider', c);
    aulaRefazer();
  }
  const REL_IDS = { pyth: 'toggleRelPyth', bn: 'toggleRelBn', cm: 'toggleRelCm', hmn: 'toggleRelHmn', ahbc: 'toggleRelAhbc' };
  // todas = false: só a relação de Pitágoras (sem a altura h e as projeções m e n na figura)
  // Semelhança: a situação e os valores da pergunta (pelos mesmos caminhos dos botões e das caixas)
  function aulaSem(tipo, cfg) { semConfig(tipo, cfg); aulaRefazer(); }
  function aulaRelacoes(b, c, todas) {
    aulaVer(VER_TRIANGULO);
    Object.keys(REL_IDS).forEach(k => aulaMarcar(REL_IDS[k], !!todas || k === 'pyth'));
    aulaSlider('relBSlider', b); aulaSlider('relCSlider', c);
    aulaRefazer();
  }
  // Pentágono "amassado": o vértice A puxado para dentro (fica côncavo).
  const AULA_A_DENTRO = { x: 0, z: 0 }; // no centro: ângulos 216°, 54°, 108°, 108° e 54° (rótulos somam 540,0°)
  // Quadrilátero torto (convexo, sem lados paralelos), para a soma dos ângulos internos.
  const AULA_QUAD_TORTO = [{ x: -2.0, z: -1.3 }, { x: 2.2, z: -0.9 }, { x: 1.0, z: 1.8 }, { x: -1.1, z: 1.1 }]; // rótulos somam 360,0°

  const PERGUNTAS_AULA = {
    poligonos: [
      { id: 'pol-soma-6',
        pergunta: 'Os 5 ângulos internos do pentágono somam 540°. Se eu passar para <b>6 lados</b>, quanto vai dar a soma dos ângulos internos?',
        alternativas: ['540°: a soma não muda', '648°: 6 × 108°', '720°', '1080°'],
        correta: 2,
        preparar() { aulaPoligono(5, VER_INTERNOS); aulaVistaPadrao(); },
        fazer() { aulaPoligono(6, VER_INTERNOS); return `Mudei de 5 para 6 lados. Cada ângulo interno mede ${lido('statInt')}; a soma (painel Dados) dá ${lido('statSumInt')}.`; },
        resposta: '720°.',
        porque: 'Cada lado a mais acrescenta um triângulo: (6 − 2) × 180° = 720°. Por isso cada ângulo do hexágono regular mede 720° ÷ 6 = 120°, e não 108°.' },
      { id: 'pol-octogono',
        pergunta: 'No hexágono regular, cada ângulo interno mede 120°. E no <b>octógono regular</b> (8 lados)?',
        alternativas: ['120°, igual ao hexágono', '135°', '45°', '180°'],
        correta: 1,
        preparar() { aulaPoligono(6, VER_INTERNOS); aulaVistaPadrao(); },
        fazer() { aulaPoligono(8, VER_INTERNOS); return `Mudei de 6 para 8 lados. A soma dos internos (painel Dados) é ${lido('statSumInt')}.`; },
        resposta: '135°.',
        porque: 'Soma = (8 − 2) × 180° = 1080° e 1080° ÷ 8 = 135°. Quanto mais lados, maior cada ângulo interno; 45° é o ângulo externo.' },
      { id: 'pol-externos',
        pergunta: 'No pentágono, cada ângulo externo (amarelo) mede 72° e os cinco somam 360°. Com <b>10 lados</b>, quanto dá a soma dos ângulos externos?',
        alternativas: ['360°', '720°: dobra com o dobro de lados', '1440°', '180°'],
        correta: 0,
        preparar() { aulaPoligono(5, VER_EXTERNOS); aulaVistaPadrao(); },
        fazer() { aulaPoligono(10, VER_EXTERNOS); return `Mudei de 5 para 10 lados. Cada ângulo externo mede ${lido('statExt')}; a soma (painel Dados) dá ${lido('statSumExt')}.`; },
        resposta: 'Continua 360°.',
        porque: 'Andando por todo o contorno, damos exatamente uma volta: 360°, com qualquer número de lados. Com 10 lados, cada externo mede 360° ÷ 10 = 36° (1440° é a soma dos internos).' },
      { id: 'pol-concavo',
        pergunta: 'Vou puxar o vértice <b>A</b> para dentro do pentágono (ele fica “amassado”, côncavo). O que acontece com a soma dos ângulos internos?',
        alternativas: ['Diminui: o polígono ficou menor', 'Continua 540°', 'Aumenta: um ângulo passa de 180°', 'Não dá mais para somar'],
        correta: 1,
        preparar() { aulaPoligono(5, VER_INTERNOS); aulaVistaPadrao(); },
        fazer() {
          const p = polygonPoints(5); p[0] = { x: AULA_A_DENTRO.x, z: AULA_A_DENTRO.z };
          overridePts.poligonos = p; aulaRefazer();
          return `Puxei o vértice A para dentro: o ângulo em A agora mede ${g1(polygonAngles(lastPts).interior[0])}. A soma (painel Dados): ${lido('statSumInt')}.`;
        },
        resposta: 'Continua 540°.',
        porque: 'O ângulo em A passou de 180°, mas os vizinhos fecharam e compensaram. A soma só depende do número de lados: (5 − 2) × 180° = 540°.' },
    ],
    triangulos: [
      { id: 'tri-existe-8',
        pergunta: 'Os lados são 3, 4 e 5. Se o lado CA passar de 5 para <b>8</b> (com AB = 3 e BC = 4), ainda existe triângulo?',
        alternativas: ['Sim: quaisquer três medidas formam um triângulo', 'Sim, mas fica obtusângulo', 'Não: 3 + 4 = 7, que é menor que 8', 'Não: o lado maior tem de ser 5'],
        correta: 2,
        preparar() { aulaVer(VER_INTERNOS); aulaTriangulo(3, 4, 5); aulaVistaPadrao(); },
        fazer() { aulaTriangulo(3, 4, 8); return `Mudei CA de 5 para 8. O laboratório não desenhou nada e avisou: “${lido('triBanner').replace(/^✗\s*/, '')}”`; },
        resposta: 'Não existe triângulo.',
        porque: 'Mesmo bem abertos, os lados 3 e 4 alcançam só 7. Em todo triângulo, cada lado é menor que a soma dos outros dois.' },
      { id: 'tri-limite-7',
        pergunta: 'E com lados 3, 4 e <b>7</b> (exatamente 3 + 4)?',
        alternativas: ['Forma um triângulo bem fino', 'Não forma: os lados ficam deitados numa reta', 'Forma um triângulo retângulo'],
        correta: 1,
        preparar() { aulaVer(VER_INTERNOS); aulaTriangulo(3, 4, 5); aulaVistaPadrao(); },
        fazer() { aulaTriangulo(3, 4, 7); return `Mudei CA de 5 para 7. O laboratório não desenhou nada e avisou: “${lido('triBanner').replace(/^✗\s*/, '')}”`; },
        resposta: 'Não existe triângulo.',
        porque: 'Os lados 3 e 4 só chegam a 7 esticados em linha reta, sem abertura nenhuma. A soma de dois lados tem de ser MAIOR que o terceiro, não igual.' },
      { id: 'tri-obtuso',
        pergunta: 'O triângulo 3, 4, 5 é retângulo (o ângulo em B mede 90°). Se o lado maior, CA, passar de 5 para <b>6</b>, o triângulo fica…',
        alternativas: ['Acutângulo (todos os ângulos menores que 90°)', 'Continua retângulo', 'Obtusângulo (um ângulo maior que 90°)', 'Deixa de existir'],
        correta: 2,
        preparar() { aulaVer(VER_INTERNOS); aulaTriangulo(3, 4, 5); aulaVistaPadrao(); },
        fazer() { aulaTriangulo(3, 4, 6); return `Mudei CA de 5 para 6. O ângulo em B passou de 90° para ${lido('triAngB')}.`; },
        resposta: 'Obtusângulo: o ângulo em B mede cerca de 117°.',
        porque: 'Quando o lado maior cresce, o ângulo do lado oposto abre. Na conta: 6² = 36 é maior que 3² + 4² = 25, então esse ângulo passa de 90°.' },
      { id: 'tri-equilatero',
        pergunta: 'Se os três lados ficarem iguais a <b>5</b>, quanto vai medir cada ângulo?',
        alternativas: ['90°', '60°', '45°', '120°'],
        correta: 1,
        preparar() { aulaVer(VER_INTERNOS); aulaTriangulo(3, 4, 5); aulaVistaPadrao(); },
        fazer() { aulaTriangulo(5, 5, 5); return `Mudei os lados para 5, 5 e 5. Os ângulos: ${lido('triAngA')}, ${lido('triAngB')} e ${lido('triAngC')}.`; },
        resposta: '60° cada um.',
        porque: 'Lados iguais, ângulos iguais. Os três ângulos de qualquer triângulo somam 180°: 180° ÷ 3 = 60°.' },
    ],
    quadrilateros: [
      { id: 'quad-soma',
        pergunta: 'No quadrado, os 4 ângulos somam 360°. Se eu arrastar os vértices e o quadrilátero ficar todo torto, a soma dos ângulos internos…',
        alternativas: ['Continua 360°', 'Fica menor que 360°', 'Fica maior que 360°', 'Depende do tamanho dos lados'],
        correta: 0,
        preparar() { aulaVer(VER_INTERNOS); aulaQuad('quadrado', [['quadLadoSlider', 3]]); aulaVistaPadrao(); },
        fazer() {
          overridePts.quadrilateros = AULA_QUAD_TORTO.map(p => ({ x: p.x, z: p.z })); aulaRefazer();
          const a = polygonAngles(lastPts).interior.map(g1);
          return `Arrastei os quatro vértices. Os ângulos agora medem ${a.slice(0, 3).join(', ')} e ${a[3]}; a soma (painel Dados) dá ${lido('quadSumInt')}.`;
        },
        resposta: 'Continua 360°.',
        porque: 'Uma diagonal divide qualquer quadrilátero em 2 triângulos: 2 × 180° = 360°. Mudar a forma muda cada ângulo, mas não a soma.' },
      { id: 'quad-para-vizinho',
        pergunta: 'Neste paralelogramo, um ângulo mede 65° e o vizinho, 115°. Se eu mudar o ângulo para <b>50°</b>, quanto vai medir o ângulo vizinho?',
        alternativas: ['50°: todos ficam iguais', '115°: o vizinho não muda', '130°', '40°'],
        correta: 2,
        preparar() { aulaVer(VER_INTERNOS); aulaQuad('paralelogramo', [['paraBaseSlider', 4], ['paraLadoSlider', 2.6], ['paraAnguloSlider', 65]]); aulaVistaPadrao(); },
        fazer() {
          aulaQuad('paralelogramo', [['paraAnguloSlider', 50]]);
          const a = polygonAngles(lastPts).interior.map(g1);
          return `Mudei o ângulo de 65° para 50°. Os quatro ângulos: ${a.slice(0, 3).join(', ')} e ${a[3]}.`;
        },
        resposta: '130°.',
        porque: 'Dois ângulos vizinhos do paralelogramo somam 180° (os lados opostos são paralelos): 180° − 50° = 130°. Os opostos são iguais: 50°, 130°, 50° e 130°.' },
      { id: 'quad-para-90',
        pergunta: 'Se o ângulo do paralelogramo passar de 65° para <b>90°</b>, que figura aparece?',
        alternativas: ['Um retângulo', 'Um quadrado', 'Um losango', 'Um trapézio'],
        correta: 0,
        preparar() { aulaVer(VER_INTERNOS); aulaQuad('paralelogramo', [['paraBaseSlider', 4], ['paraLadoSlider', 2.6], ['paraAnguloSlider', 65]]); aulaVistaPadrao(); },
        fazer() {
          aulaQuad('paralelogramo', [['paraAnguloSlider', 90]]);
          const nota = (lido('quadDesc').match(/Com ângulo de 90°[^.]*\./) || [''])[0];
          return 'Mudei o ângulo de 65° para 90°: os quatro ângulos ficaram retos.' + (nota ? ` O painel Dados diz: “${nota}”` : '');
        },
        resposta: 'Um retângulo.',
        porque: 'Continua com lados opostos paralelos e agora tem 4 ângulos de 90°: todo retângulo é um paralelogramo. Não é quadrado porque os lados (4 e 2,6) são diferentes.' },
      { id: 'quad-losango',
        pergunta: 'No losango, as diagonais medem 4,5 e 2,8. Se as duas diagonais ficarem <b>iguais</b> (4 e 4), o losango vira…',
        alternativas: ['Um retângulo de lados diferentes', 'Um quadrado', 'Um trapézio', 'Um losango mais “deitado”'],
        correta: 1,
        preparar() { aulaVer(VER_INTERNOS); aulaQuad('losango', [['losdSlider', 2.8], ['losDSlider', 4.5]]); aulaVistaPadrao(); },
        fazer() {
          aulaQuad('losango', [['losdSlider', 4], ['losDSlider', 4]]);
          const nota = (lido('quadDesc').match(/Com as duas diagonais iguais[^.]*\./) || [''])[0];
          return 'Mudei as diagonais para 4 e 4: os quatro ângulos ficaram retos.' + (nota ? ` O painel Dados diz: “${nota}”` : '');
        },
        resposta: 'Um quadrado.',
        porque: 'Continua com 4 lados iguais e agora tem 4 ângulos de 90°: é um quadrado. Todo quadrado também é um losango.' },
    ],
    area: [
      { id: 'area-canteiro',
        pergunta: 'Na horta da escola, um canteiro de coentro é um quadrado de 2 m de lado: área de 4 m². Se o lado <b>dobrar</b> para 4 m, qual será a área?',
        alternativas: ['8 m²: dobra também', '16 m²', '6 m²', '12 m²'],
        correta: 1,
        preparar() { aulaArea('quadrado', [['areaQuadLadoSlider', 2]]); aulaVistaPadrao(); },
        fazer() { aulaArea('quadrado', [['areaQuadLadoSlider', 4]]); return `Mudei o lado de 2 para 4 (aqui, u = m). A área ficou ${lido('areaStatValue')}.`; },
        resposta: '16 m²: 4 vezes a área do canteiro antigo.',
        porque: 'Área = lado × lado = 4 × 4 = 16. Dobram a largura e o comprimento, então a área fica 2 × 2 = 4 vezes maior: cabem 4 canteiros antigos no novo.' },
      { id: 'area-triangulo',
        pergunta: 'O retângulo de 4 cm por 3 cm tem área 12 cm². Cortando pela diagonal, saem dois triângulos de lados 3, 4 e 5. Qual é a área de <b>um</b> desses triângulos?',
        alternativas: ['12 cm² (3 + 4 + 5)', '6 cm²', '7,5 cm² (5 × 3 ÷ 2)', '24 cm²'],
        correta: 1,
        preparar() { aulaArea('retangulo', [['areaRetBaseSlider', 4], ['areaRetAlturaSlider', 3]]); aulaVistaPadrao(); },
        fazer() { aulaArea('triangulo', [['areaTriAbSlider', 3], ['areaTriBcSlider', 4], ['areaTriCaSlider', 5]]); return `Troquei o retângulo pelo triângulo de lados 3, 4 e 5 (aqui, u = cm). A área ficou ${lido('areaStatValue')}.`; },
        resposta: '6 cm²: a metade do retângulo.',
        porque: 'Área do triângulo = (base × altura) ÷ 2 = (4 × 3) ÷ 2 = 6. Cuidado: 3 + 4 + 5 = 12 é o perímetro, não a área.' },
      { id: 'area-circulo',
        pergunta: 'Um círculo de raio 1 cm tem área de cerca de 3,14 cm². Se o raio <b>dobrar</b> para 2 cm, a área vai ficar perto de…',
        alternativas: ['6,28 cm² (o dobro)', '12,57 cm² (4 vezes)', '9,42 cm² (3 vezes)', '25,13 cm² (8 vezes)'],
        correta: 1,
        preparar() { aulaArea('circulo', [['areaCirculoRaioSlider', 1]]); aulaVistaPadrao(); },
        fazer() { aulaArea('circulo', [['areaCirculoRaioSlider', 2]]); return `Mudei o raio de 1 para 2 (aqui, u = cm). A área ficou ${lido('areaStatValue')}.`; },
        resposta: 'Cerca de 12,57 cm²: 4 vezes a área do círculo de raio 1.',
        porque: 'Área = π × r² = π × 2 × 2 ≈ 12,57: o raio entra duas vezes na conta. Já 6,28 = 2 × π × 1 é o comprimento da circunferência de raio 1.' },
      { id: 'area-paralelogramo',
        pergunta: 'O retângulo de base 5 cm e altura 2 cm tem área 10 cm². Vou “entortar” para um paralelogramo com a <b>mesma base e a mesma altura</b>; o lado inclinado mede 4 cm. A área fica…',
        alternativas: ['20 cm² (base × lado: 5 × 4)', '10 cm², igual à do retângulo', 'Menor que 10 cm², porque entortou', '9 cm² (5 + 4)'],
        correta: 1,
        preparar() { aulaArea('retangulo', [['areaRetBaseSlider', 5], ['areaRetAlturaSlider', 2]]); aulaVistaPadrao(); },
        fazer() {
          aulaArea('paralelogramo', [['areaParaBaseSlider', 5], ['areaParaLadoSlider', 4], ['areaParaAnguloSlider', 30]]);
          return `Troquei pelo paralelogramo de base 5 e lado 4, inclinado a 30° (aqui, u = cm): a altura é ${lido('areaStatHeight')} e a área ficou ${lido('areaStatValue')}.`;
        },
        resposta: '10 cm², igual à do retângulo.',
        porque: 'Cortando o triângulo de uma ponta e encaixando na outra, o paralelogramo vira o retângulo de 5 por 2. A conta é base × altura (a altura, não o lado inclinado).' },
    ],
    volume: [
      { id: 'vol-cubo',
        pergunta: 'Um cubo de 2 cm de aresta tem volume de 8 cm³. Se a aresta <b>dobrar</b> para 4 cm, o volume fica…',
        alternativas: ['16 cm³ (o dobro)', '32 cm³ (4 vezes)', '64 cm³ (8 vezes)', '12 cm³'],
        correta: 2,
        preparar() { aulaSolidos([['cubo', { lado: 2 }, 0]]); aulaVistaPadrao(); },
        fazer() { aulaSlider('volCuboLadoSlider', 4); aulaRefazer(); return `Mudei a aresta de 2 para 4 (aqui, u = cm). O volume ficou ${lido('volStatValue')}.`; },
        resposta: '64 cm³: 8 vezes o volume do cubo pequeno.',
        porque: 'Volume = aresta × aresta × aresta = 4 × 4 × 4 = 64. Dobram o comprimento, a largura e a altura: 2 × 2 × 2 = 8 vezes, e cabem 8 cubos pequenos no grande.' },
      { id: 'vol-cone',
        pergunta: 'O cilindro tem raio 1,5 cm, altura 3 cm e volume de cerca de 21,21 cm³. Um cone com a <b>mesma base e a mesma altura</b> tem volume…',
        alternativas: ['Igual: cerca de 21,21 cm³', 'A metade: cerca de 10,60 cm³', 'A terça parte: cerca de 7,07 cm³', 'O dobro: cerca de 42,41 cm³'],
        correta: 2,
        preparar() { aulaSolidos([['cilindro', { raio: 1.5, altura: 3 }, -1.8]]); aulaVistaPadrao(); },
        fazer() { aulaNovoSolido('cone', { raio: 1.5, altura: 3 }, 1.8); return `Coloquei ao lado um cone de raio 1,5 e altura 3 (aqui, u = cm). O volume dele: ${lido('volStatValue')}.`; },
        resposta: 'A terça parte: cerca de 7,07 cm³. Três cones cheios enchem o cilindro.',
        porque: 'Volume do cone = (π × raio² × altura) ÷ 3. Ele vai afinando até a ponta, por isso guarda só um terço: 21,21 ÷ 3 = 7,07.' },
      { id: 'vol-cisterna',
        pergunta: 'Uma cisterna de placas, das que guardam água da chuva no sertão, tem raio de 1,5 m e altura de 2 m: cabem 14,14 m³ (cerca de 14.000 litros). Se o raio <b>dobrar</b> para 3 m, com a mesma altura, quanto vai caber?',
        alternativas: ['Cerca de 28.000 litros (o dobro)', 'Cerca de 56.500 litros (4 vezes)', 'Cerca de 16.000 litros', 'Cerca de 113.000 litros (8 vezes)'],
        correta: 1,
        preparar() { aulaSolidos([['cilindro', { raio: 1.5, altura: 2 }, 0]]); aulaVistaPadrao(); },
        fazer() { aulaSlider('volCilRaioSlider', 3); aulaRefazer(); return `Mudei o raio de 1,5 para 3 (aqui, u = m). O volume ficou ${lido('volStatValue')}.`; },
        resposta: '56,55 m³: cerca de 56.500 litros, 4 vezes mais.',
        porque: 'Volume = π × raio² × altura: o raio entra duas vezes na conta, então dobrá-lo multiplica por 2 × 2 = 4. E 1 m³ = 1.000 litros.' },
      { id: 'vol-piramide',
        pergunta: 'O cubo tem 12 arestas. Se eu trocar por uma <b>pirâmide de base quadrada</b>, quantas arestas ela vai ter?',
        alternativas: ['5', '8', '12, igual ao cubo', '4'],
        correta: 1,
        preparar() { aulaSolidos([['cubo', { lado: 2.5 }, 0]]); aulaVistaPadrao(); },
        fazer() {
          aulaTrocarSolido('piramide'); aulaMarcar('toggleVolXray', true); aulaRefazer();
          return 'Troquei o cubo pela pirâmide de base quadrada e liguei o “Transparente”: as arestas de trás aparecem tracejadas.';
        },
        resposta: '8 arestas: 4 na base e 4 que sobem até a ponta.',
        porque: 'A base quadrada tem 4 arestas, e de cada canto da base sai uma aresta até o vértice de cima: 4 + 4 = 8. A pirâmide tem 5 vértices e 5 faces.' },
    ],
    pitagoras: [
      { id: 'pit-quadrados',
        pergunta: 'Sobre cada lado há um quadrado. Os quadrados dos catetos (2 e 3) têm áreas 4 e 9. Qual é a área do quadrado verde, sobre a hipotenusa?',
        alternativas: ['5 (2 + 3)', '13', '36 (4 × 9)', '25 (5 × 5)'],
        correta: 1,
        preparar() { aulaPitagoras(2, 3, false); aulaVistaPadrao(); },
        fazer() { aulaMarcar('togglePitValues', true); aulaRefazer(); return 'Liguei os valores das áreas dos quadrados.'; },
        resposta: '13: a = √13 ≈ 3,61.',
        porque: 'É o teorema de Pitágoras: a área do quadrado da hipotenusa é a soma das outras duas, 4 + 9 = 13. Por isso a² = b² + c².' },
      { id: 'pit-iguais',
        pergunta: 'Agora os dois catetos vão medir <b>2</b>. A hipotenusa mede 4 (2 + 2)?',
        alternativas: ['Sim: 2 + 2 = 4', 'Não: mede √8 ≈ 2,83', 'Não: mede 8 (2² + 2²)', 'Não: mede 2, igual aos catetos'],
        correta: 1,
        preparar() { aulaPitagoras(3, 4); aulaVistaPadrao(); },
        fazer() { aulaPitagoras(2, 2); return 'Mudei os catetos para 2 e 2.'; },
        resposta: 'Não: a = √8 = 2√2 ≈ 2,83.',
        porque: 'a² = 2² + 2² = 8, então a = √8 ≈ 2,83. A hipotenusa é o maior lado, mas é sempre menor que a soma dos catetos.' },
      { id: 'pit-dobro',
        pergunta: 'Com catetos 3 e 4, a hipotenusa mede 5. Se os dois catetos <b>dobrarem</b> (6 e 8), a hipotenusa vai medir…',
        alternativas: ['10 (o dobro)', '14 (6 + 8)', '20 (4 vezes)', '100 (6² + 8²)'],
        correta: 0,
        preparar() { aulaPitagoras(3, 4); aulaVistaPadrao(); },
        fazer() { aulaPitagoras(6, 8); return 'Mudei os catetos de 3 e 4 para 6 e 8.'; },
        resposta: '10.',
        porque: 'a² = 36 + 64 = 100, então a = √100 = 10: o triângulo é uma ampliação do 3-4-5. Os lados dobram; as áreas dos quadrados ficam 4 vezes maiores.' },
      { id: 'pit-cajueiro',
        pergunta: 'Para tirar caju, uma escada de <b>5 m</b> fica encostada no tronco do cajueiro, com o pé a 3 m do tronco. A que altura do tronco ela encosta?',
        alternativas: ['2 m (5 − 3)', '4 m', '8 m (5 + 3)', 'Cerca de 5,83 m'],
        correta: 1,
        preparar() { aulaPitagoras(2, 3); aulaVistaPadrao(); },
        fazer() { aulaPitagoras(4, 3); return 'Deixei o chão em 3 (cateto c) e testei a altura 4 no tronco (cateto b). A escada é a hipotenusa.'; },
        resposta: '4 m: com catetos 3 e 4, a hipotenusa dá exatamente 5.',
        porque: '5² = 3² + altura²: 25 = 9 + altura², então altura² = 16 e altura = 4. Com 2 m, a escada teria só √13 ≈ 3,61 m.' },
    ],
    'relacoes-metricas': [
      { id: 'rel-altura',
        pergunta: 'Triângulo retângulo de catetos 3 e 4 e hipotenusa 5. A altura <b>h</b> sai do ângulo reto e cai perpendicular na hipotenusa. Quanto ela mede?',
        alternativas: ['2,4', '3,5 (a média dos catetos)', '2,5 (a metade da hipotenusa)', '1,2'],
        correta: 0,
        preparar() { aulaRelacoes(3, 4, false); aulaVistaPadrao(); },
        fazer() { aulaRelacoes(3, 4, true); return 'Liguei as outras relações: apareceram a altura h e as projeções m e n.'; },
        resposta: 'h = 2,4.',
        porque: 'Pela relação a · h = b · c: 5 · h = 3 · 4 = 12, então h = 12 ÷ 5 = 2,4. É a área do triângulo vista de dois jeitos: 3 × 4 ÷ 2 = 5 × h ÷ 2.' },
      { id: 'rel-projecoes',
        pergunta: 'A altura divide a hipotenusa (5) em duas partes, <b>m</b> e <b>n</b>. Elas são iguais?',
        alternativas: ['Sim: 2,5 e 2,5', 'Não: 3,2 (junto do cateto 4) e 1,8 (junto do cateto 3)', 'Não: 4 e 1', 'Não: 3 e 2'],
        correta: 1,
        preparar() { aulaRelacoes(3, 4, false); aulaVistaPadrao(); },
        fazer() { aulaRelacoes(3, 4, true); return 'Liguei as outras relações: apareceram a altura h e as projeções m e n.'; },
        resposta: 'Não: m = 3,2 e n = 1,8.',
        porque: 'Cada cateto ao quadrado é a hipotenusa vezes a sua projeção: 4² = 5 · m, m = 3,2; 3² = 5 · n, n = 1,8. Confere: 3,2 + 1,8 = 5.' },
      { id: 'rel-isosceles',
        pergunta: 'Se os dois catetos ficarem <b>iguais</b> (3 e 3), onde vai cair o pé da altura (H) na hipotenusa?',
        alternativas: ['Bem no meio: m = n', 'Mais perto de B', 'Mais perto de C', 'Fora da hipotenusa'],
        correta: 0,
        preparar() { aulaRelacoes(3, 4, true); aulaVistaPadrao(); },
        fazer() { aulaRelacoes(3, 3, true); return 'Mudei o cateto c de 4 para 3: agora b = c = 3.'; },
        resposta: 'Bem no meio: m = n ≈ 2,12.',
        porque: 'Com catetos iguais o triângulo é isósceles, e a altura corta a hipotenusa ao meio. Pelas relações, m = 3² ÷ a = n (a ≈ 4,24).' },
      { id: 'rel-dobro',
        pergunta: 'Com catetos 3 e 4, a altura h mede 2,4. Se os catetos <b>dobrarem</b> (6 e 8), a altura h…',
        alternativas: ['Dobra: 4,8', 'Fica 4 vezes maior: 9,6', 'Não muda: 2,4', 'Aumenta 3: 5,4'],
        correta: 0,
        preparar() { aulaRelacoes(3, 4, true); aulaVistaPadrao(); },
        fazer() { aulaRelacoes(6, 8, true); return 'Mudei os catetos de 3 e 4 para 6 e 8.'; },
        resposta: 'Dobra: h = 4,8.',
        porque: 'O triângulo novo é uma ampliação do antigo (tudo × 2): a · h = b · c dá 10 · h = 6 · 8 = 48, h = 4,8. Comprimentos dobram; só as áreas ficam 4 vezes maiores.' },
    ],
    semelhanca: [
      { id: 'sem-area-k',
        pergunta: 'Um retângulo de 3 cm por 2 cm tem área de 6 cm². Vou fazer uma cópia com <b>fator k = 2</b> (cada lado × 2). Qual será a área da cópia?',
        alternativas: ['12 cm²: dobra, como os lados', '24 cm²: fica 4 vezes maior', '48 cm²: fica 8 vezes maior', '20 cm²'],
        correta: 1,
        preparar() { aulaSem('fator', { fig: 'retangulo', pos: 'lado', base: 3, alt: 2, k: 1, esconder: false }); aulaVistaPadrao(); },
        fazer() {
          aulaSem('fator', { k: 2 }); const c = semFatorCalc(state.sem.fator);
          return `Mudei o fator de 1 para 2 (aqui, a unidade é o cm): a cópia ficou com ${semN(c.ladosK[0])} por ${semN(c.ladosK[1])}, perímetro ${semN(c.PK)} e área S${PRIMO} = ${semN(c.SK)}.`;
        },
        resposta: '24 cm²: 4 vezes a área do original.',
        porque: 'Os dois lados dobram: 6 × 4 = 24 = 2 × 2 × 6, então com fator k a área fica multiplicada por k × k. Já o perímetro só dobra, de 10 para 20 cm (20 é o perímetro da cópia, não a área).' },
      { id: 'sem-retangulos',
        pergunta: 'Os dois retângulos têm os 4 ângulos retos. Um mede 4 por 2; o outro, 6 por 4. Eles são <b>semelhantes</b>?',
        alternativas: ['Sim: os ângulos são todos iguais', 'Sim: cada lado cresceu 2', 'Não: os lados não são proporcionais', 'Não: um é maior que o outro'],
        correta: 2,
        preparar() { aulaSem('compara', { cmp: 'retangulos', r1: [4, 2], r2: [6, 4], esconder: true }); aulaVistaPadrao(); },
        fazer() {
          aulaSem('compara', { esconder: false }); const r = semComparaRet(state.sem.compara.r1, state.sem.compara.r2);
          return `Mostrei a conferência: maior com maior, ${semN(r.b[1])} ÷ ${semN(r.a[1])} = ${semN(r.razoes[1])}; menor com menor, ${semN(r.b[0])} ÷ ${semN(r.a[0])} = ${semN(r.razoes[0])}.`;
        },
        resposta: 'Não são semelhantes: 6 ÷ 4 = 1,5, mas 4 ÷ 2 = 2.',
        porque: 'Em quadriláteros, ângulos iguais não bastam: os lados correspondentes também têm de ser multiplicados pelo mesmo número. Um retângulo de 6 por 3 seria semelhante ao de 4 por 2 (k = 1,5).' },
      { id: 'sem-sombra-torre',
        pergunta: 'Na praça da igreja matriz de uma cidade do sertão, uma estaca de 1,2 m faz sombra de 0,8 m. No mesmo instante, a sombra da torre mede 14 m. Qual é a altura da torre?',
        alternativas: ['21 m', 'Cerca de 9,33 m', '14,4 m', '16,8 m'],
        correta: 0,
        preparar() { aulaSem('sombras', { nomes: 'torre', sabe: 'sombra', h1: 1.2, s1: 0.8, s2: 14, esconder: true }); aulaVistaPadrao(); },
        fazer() {
          aulaSem('sombras', { esconder: false }); const c = semSombraCalc(state.sem.sombras);
          return `Mostrei a altura: com raios de sol paralelos, altura ÷ sombra é ${semN(c.razao)} para os dois; a torre: ${semN(c.s2)} × ${semN(c.razao)} = ${semN(c.h2)} m.`;
        },
        resposta: 'A torre tem 21 m.',
        porque: 'Os raios de sol chegam paralelos, então os triângulos da estaca e da torre são semelhantes: a altura é 1,5 vez a sombra (1,2 ÷ 0,8 = 1,5). Logo a torre mede 14 × 1,5 = 21 m.' },
      { id: 'sem-tales',
        pergunta: 'Três retas paralelas cortam duas transversais. Na primeira, os segmentos medem 3 e 5. Na segunda, o primeiro mede 4,5. Quanto mede o segundo?',
        alternativas: ['6,5: 4,5 + 2', 'Cerca de 3,33: 3 × 5 ÷ 4,5', '22,5: 4,5 × 5', '7,5'],
        correta: 3,
        preparar() { aulaSem('tales', { sabe: 'b1', a1: 3, a2: 5, b1: 4.5, esconder: true }); aulaVistaPadrao(); },
        fazer() {
          aulaSem('tales', { esconder: false }); const c = semTalesCalc(state.sem.tales);
          return `Mostrei EF: a razão é k = 4,5 ÷ 3 = ${semN(c.k)}, então EF = 5 × ${semN(c.k)} = ${semN(c.b2)}.`;
        },
        resposta: '7,5.',
        porque: 'Pelo Teorema de Tales, os segmentos são proporcionais: 3 está para 5 assim como 4,5 está para o segundo. Como 4,5 = 1,5 × 3, o segundo é 1,5 × 5 = 7,5.' },
      { id: 'sem-escala-mapa',
        pergunta: 'No mapa do município, na escala 1 : 30.000, a estrada de um sítio até a sede mede 9 cm. Qual é a distância real?',
        alternativas: ['270 m', '2,7 km', '27 km', '2.700 km'],
        correta: 1,
        preparar() { aulaSem('escala', { dir: 'mapa', E: 30000, mapa: 9, esconder: true }); aulaVistaPadrao(); },
        fazer() {
          aulaSem('escala', { esconder: false }); const c = semEscalaCalc(state.sem.escala);
          return `Mostrei a medida real: ${semN(c.mapa)} × ${semN(c.E)} = ${semDistTexto(c.realCm)}.`;
        },
        resposta: '2,7 km (270.000 cm = 2.700 m).',
        porque: 'Cada 1 cm do mapa vale 30.000 cm na realidade: 9 × 30.000 = 270.000 cm. Para passar a metros divide-se por 100 (2.700 m) e a quilômetros, por mais 1.000 (2,7 km).' },
    ],
  };

  // Ao entrar: painéis recolhidos (o professor ainda abre pelo botão) e rótulos 1,3×.
  // Ao sair: painéis, componentes visíveis e "Transparente" como estavam antes da aula.
  let aulaAntes = null;
  function aulaRotulos() {
    if (view2D) { if (camera === orthoCam && !camAnim) fit2D(); }
    else setLabelBoost(fatorAula());
    requestRender();
  }
  if (Lab.aula) {
    Lab.aula.iniciar({
      perguntas: PERGUNTAS_AULA,
      abaAtual: () => ABA_SLUG[state.mode],
      aoEntrar() {
        VIS_KEYS.forEach(k => { visByTab[state.mode][k] = state[k]; });
        aulaAntes = { ctrl: controlsPanel.classList.contains('panel-collapsed'), stats: statsPanel.classList.contains('panel-collapsed'),
          vis: JSON.parse(JSON.stringify(visByTab)), xray: state.volume.xray, semEsconder: state.sem.esconder };
        setControlsCollapsed(true);
        setStatsCollapsed(true);
        aulaRotulos();
      },
      aoSair() {
        if (aulaAntes) {
          const a = aulaAntes; aulaAntes = null;
          Object.keys(a.vis).forEach(t => { if (t !== state.mode) Object.assign(visByTab[t], a.vis[t]); });
          aulaVer(a.vis[state.mode]);
          aulaMarcar('toggleVolXray', a.xray);
          if (state.sem.esconder !== a.semEsconder) semOpcao('esconder', a.semEsconder); // Semelhança: "Esconder a resposta" como estava
          setControlsCollapsed(a.ctrl);
          setStatsCollapsed(a.stats);
        }
        rebuild();
        aulaRotulos();
      },
      pedirRender: requestRender,
    });
  }
  // Para os testes em node (revisao/testes-geometria/t14_aula.js).
  window.__geometria = { PERGUNTAS_AULA, AULA_A_DENTRO, AULA_QUAD_TORTO,
    sem: { config: semConfig, opcao: semOpcao, get state() { return state.sem; }, get ultimo() { return semUltimo; }, get pe() { return semPe; }, get cena() { return semCena; },
      calc: { fator: semFatorCalc, lados: semComparaLados, angulos: semComparaAngulos, ret: semComparaRet, paralela: semParalelaCalc, sombras: semSombraCalc, tales: semTalesCalc, escala: semEscalaCalc, dist: semDistTexto } } };

  // ---------------- Início ----------------
  applyNarrowDefaults();
  syncVisibilityControls();
  onSceneResize();
  setMode(modoDoEndereco() || 'poligonos', true); // o endereço só muda quando o professor troca de aba
  animate();
})();
