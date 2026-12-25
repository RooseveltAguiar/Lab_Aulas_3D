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
  const f2 = (n) => Lab.fmt(n, 2);
  const f1 = (n) => Lab.fmt(n, 1);
  const f3 = (n) => Lab.fmt(n, 3);
  const g1 = (n) => Lab.fmt(n, 1, { milhar: false }) + '°';   // ângulos sem ponto de milhar: 1080°
  const g0 = (n) => Lab.fmt(n, 0, { milhar: false }) + '°';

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
  function buildTriangleFromSides(ab, bc, ca) {
    const okAB = ab + bc > ca + 1e-6;
    const okBC = bc + ca > ab + 1e-6;
    const okCA = ca + ab > bc + 1e-6;
    if (!(okAB && okBC && okCA)) {
      let reason = 'a soma de dois lados deve ser maior que o terceiro.';
      if (!okAB) reason = `AB + BC (${f2(ab + bc)}) precisa ser maior que CA (${f2(ca)}).`;
      else if (!okBC) reason = `BC + CA (${f2(bc + ca)}) precisa ser maior que AB (${f2(ab)}).`;
      else if (!okCA) reason = `CA + AB (${f2(ca + ab)}) precisa ser maior que BC (${f2(bc)}).`;
      return { pts: null, ok: false, reason };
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
    const T = (v) => Math.round(v * 10);
    if (q.type === 'quadrado') return quadResult('quadrado');
    if (q.type === 'retangulo') return quadResult('retangulo', { note: T(q.base) === T(q.altura) ? 'Com base igual à altura, este retângulo também é um quadrado.' : '' });
    if (q.type === 'losango') return quadResult('losango', { note: T(q.D) === T(q.d) ? 'Com as duas diagonais iguais, este losango também é um quadrado.' : '' });
    if (q.type === 'paralelogramo') {
      let note = '';
      if (Math.round(q.angulo) === 90) note = T(q.base) === T(q.lado) ? 'Com ângulo de 90° e lados iguais, este paralelogramo também é um quadrado.' : 'Com ângulo de 90°, este paralelogramo também é um retângulo.';
      else if (T(q.base) === T(q.lado)) note = 'Com os lados iguais, este paralelogramo também é um losango.';
      return quadResult('paralelogramo', { note });
    }
    // trapézio
    let trapLabel = 'Escaleno';
    if (q.trapTipo === 'isosceles') trapLabel = 'Isósceles';
    else if (q.trapTipo === 'retangulo') trapLabel = 'Retângulo';
    else {
      const t = Math.round((q.offset || 0) * 100);
      if (t === 0 || t === 100) trapLabel = 'Retângulo';
      else if (t === 50) trapLabel = 'Isósceles';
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
        const simp = k > 1 ? ` = ${r === 1 ? k : k + '√' + r}` : '';
        return { a, exact: false, text: `a = √${M}${simp} ≈ ${f2(a)}` };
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
  const camera = new THREE.PerspectiveCamera(45, size0.w / size0.h, 0.1, 150);
  camera.position.set(CAMERA_DEFAULT.x, CAMERA_DEFAULT.y, CAMERA_DEFAULT.z);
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
  controls.maxPolarAngle = Math.PI; // allow full 360° orbit, including from below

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
      nextId: 2
    },
    pitagoras: { b: 3, c: 4, showSquares: true, showValues: true, showLetters: true },
    relacoes: { b: 3, c: 4, show: { pyth: true, bn: true, cm: true, hmn: true, ahbc: true } },
    trig: {
      mode: 'razoes',
      razoes: { theta: 40, hip: 3 },
      senos: { a: 4, b: 5, c: 6 },
      cossenos: { a: 4, b: 5, c: 6 },
      circulo: { theta: 40, showSinSign: false, showCosSign: false, showTanSign: false, showQuadProj: false }
    }
  };

  // Manual vertex-drag overrides, kept per tab so edits persist when switching tabs.
  // Reset to null whenever a parametric control (slider/type button) for that tab changes.
  const overridePts = { poligonos: null, triangulos: null, quadrilateros: null, area: null, volume: null };

  // Componentes visíveis guardados POR ABA: em Pitágoras, Relações e Trigonometria os ângulos
  // externos e os prolongamentos começam desligados (só poluiriam a figura).
  const VIS_KEYS = ['showVertices', 'showSides', 'showInterior', 'showExterior', 'showExtension', 'showBigLabel'];
  const visByTab = {};
  ['poligonos', 'triangulos', 'quadrilateros', 'area', 'volume', 'pitagoras', 'relacoes', 'trigonometria'].forEach(t => {
    const limpa = (t === 'pitagoras' || t === 'relacoes' || t === 'trigonometria');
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
  function buildShapeFromPoints(pts, bigLabelText, heightSegment, opts) {
    opts = opts || {};
    const group = new THREE.Group();
    const n = pts.length;
    const y0 = 0;

    vertexMeshes = [];
    figureBodyMeshes = [];

    // Ângulos orientados (corretos também em polígono côncavo). Em polígono cruzado não há
    // ângulo interno definido: os arcos não são desenhados.
    const angInfo = n >= 3 ? polygonAngles(pts) : null;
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
        const areaLabel = makeTextSprite(f2(shoelaceArea(pts)) + ' u²', { color: '#0a1c3a', bg: '#3ecf8e', fontSize: 72, scale: 1.05 });
        areaLabel.position.set(cx, y0 + 0.05, cz);
        group.add(areaLabel);
      }

      // Height segment ("altura") used in the area formula — only ever passed in from the Área tab.
      // Sempre perpendicular à base (o pé é calculado como projeção ortogonal).
      if (heightSegment && heightSegment.length > 1e-6) {
        const from = { x: heightSegment.from.x, y: y0 + 0.03, z: heightSegment.from.z };
        const to = { x: heightSegment.to.x, y: y0 + 0.03, z: heightSegment.to.z };
        addDashedSegment(group, from, to, COLORS.altura, 0.032);

        const dirH = { x: (to.x - from.x) / heightSegment.length, z: (to.z - from.z) / heightSegment.length };
        const dirBase = { x: -dirH.z, z: dirH.x }; // perpendicular to the height = along the base
        addRightAngleMarker(group, heightSegment.from, dirBase, dirH, 0.22, COLORS.altura, y0 + 0.035);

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

        // Alvo invisível maior que a bolinha (raio ajustado à tela em updateHitRadii: ≥ 44 px).
        const hit = new THREE.Mesh(HIT_SPHERE, INVISIBLE_MAT);
        hit.position.set(p.x, y0, p.z);
        hit.scale.setScalar(0.3);
        hit.userData.isVertexHandle = true;
        hit.userData.vertexIndex = i;
        hit.userData.ownerSphere = sph;
        group.add(hit);
        vertexMeshes.push(hit);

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

        const mid = { x: (p.x + next.x) / 2, z: (p.z + next.z) / 2 };
        const midOut = new THREE.Vector3(mid.x - cx, 0, mid.z - cz).normalize();
        const sideLen = Math.hypot(next.x - p.x, next.z - p.z);
        const sideLabel = makeTextSprite(f2(sideLen), { color: '#fff', bg: '#c8372d', fontSize: 44, scale: 0.65 });
        sideLabel.position.set(mid.x + midOut.x * 0.3, y0 + 0.16, mid.z + midOut.z * 0.3);
        group.add(sideLabel);
      });
    }

    if (angInfo) {
      const arcBase = Math.min(0.62, polygonRadius(pts) * 0.32);
      pts.forEach((p, i) => {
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
          const lab = makeTextSprite(g1(interiorDeg), { color: '#0a1c3a', bg: '#f0891c', fontSize: 40, scale: 0.6 });
          lab.position.set(p.x + (arcBase + 0.28) * Math.cos(midAngle), y0 + 0.24, p.z + (arcBase + 0.28) * Math.sin(midAngle));
          group.add(lab);
        }

        if (state.showExterior) {
          const arcRadius = arcBase + 0.34;
          const { mesh, midAngle } = makeArcSweep(center, extDirAngle, angInfo.orient * exteriorDeg * Math.PI / 180, arcRadius, COLORS.exterior, y0 + 0.025);
          if (mesh) group.add(mesh);
          const lab = makeTextSprite(g1(exteriorDeg), { color: '#0a1c3a', bg: '#ffc72c', fontSize: 40, scale: 0.6 });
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
      shapeNameBanner.textContent = text;
      shapeNameBanner.classList.remove('hidden-banner');
    } else {
      shapeNameBanner.classList.add('hidden-banner');
    }
  }

  // ================= MODE: POLÍGONOS =================
  function setBanner(id, text) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = text || '';
    el.classList.toggle('hidden', !text);
  }

  function rebuildPoligonos() {
    const n = state.n;
    const base = polygonPoints(n);
    const pts = (overridePts.poligonos && overridePts.poligonos.length === n) ? overridePts.poligonos : base;
    lastPts = pts;
    const baseName = POLY_NAMES[n] || `Polígono de ${n} lados`;
    const group = buildShapeFromPoints(pts, baseName);

    // stats computed generically from the actual points, so dragging a vertex updates them live
    const A = polygonAngles(pts);
    const sideLens = pts.map((p, i) => dist(p, pts[(i + 1) % n]));
    const perimeter = sideLens.reduce((a, b) => a + b, 0);
    const uniformSide = sideLens.every(s => Math.abs(s - sideLens[0]) < 0.005 * sideLens[0]);
    let name = baseName;

    document.getElementById('polyName').textContent = baseName;
    document.getElementById('statSides').textContent = n;
    document.getElementById('statVertices').textContent = n;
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
    ['triAngA', 'triAngB', 'triAngC', 'triAngSum', 'triStatPerimeter'].forEach(id => { document.getElementById(id).textContent = '—'; });
    updateShapeNameBanner(null);
  }

  function rebuildTriangulos() {
    const { ab, bc, ca } = state.tri;
    const banner = document.getElementById('triBanner');
    const badges = document.getElementById('triBadges');
    const dragged = !!(overridePts.triangulos && overridePts.triangulos.length === 3);

    let pts;
    if (dragged) {
      pts = overridePts.triangulos;
      // degeneracy check: nearly-zero area means the three points are almost collinear
      if (shoelaceArea(pts) < 0.03) {
        setTriInvalid('✗ Os vértices estão quase alinhados — isso não forma um triângulo.');
        lastPts = pts;
        return buildShapeFromPoints(pts, null);
      }
    } else {
      const built = buildTriangleFromSides(ab, bc, ca);
      if (!built.ok) {
        setTriInvalid('✗ Não existe triângulo — ' + built.reason);
        lastPts = [];
        return new THREE.Group(); // empty scene
      }
      pts = built.pts;
    }
    lastPts = pts;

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
      shape2d.absarc(0, 0, r, 0, Math.PI * 2, false);
      const fillGeo = new THREE.ShapeGeometry(shape2d, 64);
      fillGeo.rotateX(Math.PI / 2);
      const fillMat = sharedStdMat(COLORS.areaFill, { transparent: true, opacity: 0.42, side: THREE.DoubleSide, roughness: 0.6, metalness: 0.05, depthWrite: false });
      const fillMesh = new THREE.Mesh(fillGeo, fillMat);
      fillMesh.position.y = y0 - 0.01;
      fillMesh.userData.isFigureBody = true;
      group.add(fillMesh);
      figureBodyMeshes.push(fillMesh);

      if (state.showSides) addSolidRing(group, 0, y0 + 0.01, 0, r, COLORS.side, 64, 0.035);

      addDashedSegment(group, { x: 0, y: y0 + 0.03, z: 0 }, { x: r, y: y0 + 0.03, z: 0 }, COLORS.altura, 0.03);
      const centerMark = sphereMesh(0.06, ALTURA_MARK_MAT);
      centerMark.position.set(0, y0 + 0.03, 0);
      group.add(centerMark);
      const rLabel = makeTextSprite('r = ' + f2(r), { color: '#2a1652', bg: '#c084fc', fontSize: 40, scale: 0.6 });
      rLabel.position.set(r * 0.5, y0 + 0.22, 0.28);
      group.add(rLabel);

      const areaLabel = makeTextSprite(f2(area) + ' u²', { color: '#0a1c3a', bg: '#3ecf8e', fontSize: 64, scale: 0.95 });
      areaLabel.position.set(0, y0 + 0.05, -r * 0.4);
      group.add(areaLabel);

      updateShapeNameBanner('Área — Círculo');
      return group;
    }

    let pts;
    let existenceFailed = null;
    const isQuad = ['quadrado', 'retangulo', 'losango', 'paralelogramo', 'trapezio'].includes(a.shapeType);
    const qv = Object.assign({ type: a.shapeType, trapTipo: 'isosceles', trapOffset: 0 }, a.quad);

    if (a.shapeType === 'triangulo') {
      const { ab, bc, ca } = a.tri;
      const built = buildTriangleFromSides(ab, bc, ca);
      if (!built.ok) existenceFailed = built.reason;
      else pts = built.pts;
    } else if (isQuad) {
      pts = quadPointsFromParams(qv); // trapézio: isósceles na aba Área
    } else { // poligono regular
      const n = a.poligono.n, raio = a.poligono.raio;
      pts = [];
      for (let i = 0; i < n; i++) {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        pts.push({ x: raio * Math.cos(ang), z: raio * Math.sin(ang) });
      }
    }

    if (existenceFailed) {
      banner.className = 'banner fail'; banner.textContent = '✗ Não existe triângulo — ' + existenceFailed; banner.classList.remove('hidden');
      document.getElementById('areaStatShape').textContent = 'Triângulo';
      document.getElementById('areaStatValue').textContent = '—';
      document.getElementById('areaStatPerimeter').textContent = '—';
      document.getElementById('areaFormulaBox').textContent = 'Ajuste os lados para formar um triângulo válido.';
      heightRow.classList.add('hidden');
      updateShapeNameBanner(null);
      lastPts = [];
      return new THREE.Group();
    }
    banner.classList.add('hidden');

    const dragged = !!(overridePts.area && overridePts.area.length === pts.length);
    if (dragged) pts = overridePts.area;
    lastPts = pts;

    const angInfo = polygonAngles(pts);
    const areaVal = shoelaceArea(pts);
    const perim = perimeterOf(pts);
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
      const n = pts.length;
      displayName = POLY_NAMES[n] || `Polígono de ${n} lados`;
      if (!dragged) {
        const raio = a.poligono.raio, L = 2 * raio * Math.sin(Math.PI / n), apot = raio * Math.cos(Math.PI / n), P = n * L;
        formulaHTML = `Polígono regular: Área = (perímetro × apótema) ÷ 2<br>` +
          `lado ≈ ${f2(L)} · perímetro = ${n} × lado ≈ ${f2(P)} · apótema ≈ ${f2(apot)}<br>` +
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
    return buildShapeFromPoints(pts, bigLabel, heightSegment);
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

  function buildSolidGroup(inst, interactive) {
    // NOTE: does not reset vertexMeshes/figureBodyMeshes — with multiple simultaneous solids this
    // gets called once per instance, so the caller (rebuildVolume) resets those arrays just once.
    const type = inst.type, p = inst.params, showVertices = inst.showVertices, showSides = inst.showSides;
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

        def.edges.forEach(([i, j]) => {
          const a = verts[i], b = verts[j];
          oriented.add(makeEdgeCylinder(a, b, 0.035, COLORS.side));
          const mid = { x: (a.x+b.x)/2, y: (a.y+b.y)/2, z: (a.z+b.z)/2 };
          const dir = { x: mid.x-centroid.x, y: mid.y-centroid.y, z: mid.z-centroid.z };
          const dirLen = Math.hypot(dir.x, dir.y, dir.z) || 1;
          const offset = 0.24;
          const edgeLen = Math.hypot(b.x-a.x, b.y-a.y, b.z-a.z);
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
        const realH = Math.abs(apex.y - baseY);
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
        const tpLabel = hLabelSprite('h = ' + f2(Math.abs(topCenter.y - bottomCenter.y)));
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
      }
      if (showVertices) {
        const topC = sphereMesh(0.09, VERTEX_MAT); topC.position.set(0, halfH, 0); oriented.add(topC);
        const botC = sphereMesh(0.09, VERTEX_MAT); botC.position.set(0, -halfH, 0); oriented.add(botC);
      }
      addDashedSegment3D(oriented, { x: 0, y: halfH, z: 0 }, { x: 0, y: -halfH, z: 0 }, COLORS.altura, 0.032);
      const cilLabel = hLabelSprite('h = ' + f2(p.altura));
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

      if (showSides) addSolidRing(oriented, baseCenter.x, baseCenter.y, baseCenter.z, r, COLORS.side);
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
      const hLabel = hLabelSprite('h = ' + f2(Math.abs(apex.y - baseCenter.y)));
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
      const rLabel = hLabelSprite('r = ' + f2(p.raio));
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
      }
      if (showVertices) {
        const topC = sphereMesh(0.09, VERTEX_MAT); topC.position.set(0, halfH, 0); oriented.add(topC);
        const botC = sphereMesh(0.09, VERTEX_MAT); botC.position.set(0, -halfH, 0); oriented.add(botC);
      }
      addDashedSegment3D(oriented, { x: 0, y: halfH, z: 0 }, { x: 0, y: -halfH, z: 0 }, COLORS.altura, 0.032);
      const tcLabel = hLabelSprite('h = ' + f2(p.altura));
      tcLabel.position.set(Math.max(p.rMaior, p.rMenor) * 0.6, 0, 0);
      oriented.add(tcLabel);
    }

    return group;
  }

  // ---- Flat net ("planificação") for each solid ----
  function buildNetGroup(type, p) {
    // NOTE: no reset of vertexMeshes/figureBodyMeshes here either — see buildSolidGroup's note.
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
      label('6 faces quadradas, aresta ' + f2(s), 0.5*g, -2*g);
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
      label('parte lateral: setor de ' + g1(N.theta * 180 / Math.PI) + ', raio g = ' + f2(N.g), 0, N.big.z - N.big.r - 0.45);
    } else if (type === 'esfera') {
      label('Uma esfera não pode ser planificada', 0, -0.35, { color: '#0a1c3a', bg: '#ffc72c', fontSize: 34, scale: 0.62 });
      label('sem distorcer a superfície — sua curvatura é constante', 0, 0.35, { color: '#0a1c3a', bg: '#ffc72c', fontSize: 26, scale: 0.5 });
    } else if (type === 'troncoCone') {
      const N = frustumNetLayout(p.rMaior, p.rMenor, p.altura, gap);
      face(sector(N.Lin, N.Lout, N.startAngle, N.theta), COLORS.netFaceA);
      face(circlePts2D(N.big.x, N.big.z, N.big.r), COLORS.netFaceB);
      face(circlePts2D(N.small.x, N.small.z, N.small.r), COLORS.netFaceB);
      label('parte lateral: setor de ' + g1(N.theta * 180 / Math.PI) + ', largura g = ' + f2(N.g), 0, N.big.z - N.big.r - 0.45);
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
    const A = { x: 0, z: 0 };       // ângulo reto
    const B = { x: c, z: 0 };       // AB = c (eixo x)
    const C = { x: 0, z: b };       // AC = b (eixo z)
    const pts = [A, B, C];
    lastPts = pts;

    const bigLabel = 'Pitágoras — a² = b² + c²';
    const group = buildShapeFromPoints(pts, bigLabel);
    // Só B e C podem ser arrastados (definem os catetos); A — o ângulo reto — fica fixo.
    vertexMeshes = vertexMeshes.filter(m => m.userData.vertexIndex !== 0);

    if (st.showSquares) {
      const squaresDef = [
        { p1: A, p2: C, third: B, len: b, color: 0x4fc3f7, prefix: 'b²', value: b * b },
        { p1: A, p2: B, third: C, len: c, color: 0xf0891c, prefix: 'c²', value: c * c },
        { p1: B, p2: C, third: A, len: a, color: 0x3ecf8e, prefix: 'a²', value: a * a }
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
    const { A, B, C, H, a, h, m, n } = RM;
    const pts = [A, B, C];
    lastPts = pts;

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
      const dirHA = { x: (A.x - H.x) / (h || 1), z: (A.z - H.z) / (h || 1) };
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

    const bigLabel = 'Razões Trigonométricas — sen, cos e tg de θ';
    const group = buildShapeFromPoints(pts, bigLabel);
    vertexMeshes = [];

    const hipReal = dist(A, C), oppReal = dist(B, C), adjReal = dist(A, B);
    const sinT = oppReal / hipReal, cosT = adjReal / hipReal, tanT = oppReal / adjReal;

    setTrigStats('Razões Trigonométricas',
      'Ângulo θ', g0(thetaDeg),
      'Hipotenusa', f2(hipReal),
      'Cateto oposto', f2(oppReal),
      'Cateto adjacente', f2(adjReal),
      `<b>sen θ = cateto oposto ÷ hipotenusa</b><br>sen ${g0(thetaDeg)} = ${f2(oppReal)} ÷ ${f2(hipReal)} ≈ <b>${f3(sinT)}</b><br><br>` +
      `<b>cos θ = cateto adjacente ÷ hipotenusa</b><br>cos ${g0(thetaDeg)} = ${f2(adjReal)} ÷ ${f2(hipReal)} ≈ <b>${f3(cosT)}</b><br><br>` +
      `<b>tg θ = cateto oposto ÷ cateto adjacente</b><br>tg ${g0(thetaDeg)} = ${f2(oppReal)} ÷ ${f2(adjReal)} ≈ <b>${f3(tanT)}</b><br><br>` +
      `<span style="color:#3ecf8e;">sen²θ + cos²θ = 1 (para qualquer θ)</span>`);

    updateShapeNameBanner(bigLabel);
    return group;
  }

  // ---- Lei dos Senos ----
  function rebuildTrigSenos() {
    const st = state.trig.senos;
    const { a, b, c } = st;
    // buildTriangleFromSides(AB, BC, CA); map so BC=a (opposite A), CA=b (opposite B), AB=c (opposite C)
    const built = buildTriangleFromSides(c, a, b);
    if (!built.ok) {
      lastPts = [];
      setTrigStats('Lei dos Senos', 'Lado a', f2(a), 'Lado b', f2(b), 'Lado c', f2(c), '—', '—',
        '✗ Esses três lados não formam um triângulo — ' + built.reason);
      updateShapeNameBanner(null);
      return new THREE.Group();
    }
    const pts = built.pts;
    lastPts = pts;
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
      addSolidRing(group, cx, 0.02, cz, Rc, 0x3ecf8e, 64, 0.025);
      const centerMark = sphereMesh(0.055, sharedStdMat(0x3ecf8e, { emissive: 0x0d3a1c, emissiveIntensity: 0.4 }));
      centerMark.position.set(cx, 0.02, cz);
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
    const built = buildTriangleFromSides(c, a, b);
    if (!built.ok) {
      lastPts = [];
      setTrigStats('Lei dos Cossenos', 'Lado a', f2(a), 'Lado b', f2(b), 'Lado c', f2(c), '—', '—',
        '✗ Esses três lados não formam um triângulo — ' + built.reason);
      updateShapeNameBanner(null);
      return new THREE.Group();
    }
    const pts = built.pts;
    lastPts = pts;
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
      reductionHTML = `θ = ${g0(tNorm)} está sobre um eixo (não pertence a nenhum quadrante).`;
    } else if (tNorm < 90) {
      quadrant = 1; refDeg = tNorm;
      reductionHTML = `θ já está no 1º quadrante — θ' = θ = ${g0(refDeg)}`;
    } else if (tNorm < 180) {
      quadrant = 2; refDeg = 180 - tNorm;
      reductionHTML = `2º quadrante: θ' = 180° ${M} θ = 180° ${M} ${g0(tNorm)} = <b>${g0(refDeg)}</b><br>sen θ = sen θ' &nbsp;·&nbsp; cos θ = ${M}cos θ' &nbsp;·&nbsp; tg θ = ${M}tg θ'`;
    } else if (tNorm < 270) {
      quadrant = 3; refDeg = tNorm - 180;
      reductionHTML = `3º quadrante: θ' = θ ${M} 180° = ${g0(tNorm)} ${M} 180° = <b>${g0(refDeg)}</b><br>sen θ = ${M}sen θ' &nbsp;·&nbsp; cos θ = ${M}cos θ' &nbsp;·&nbsp; tg θ = tg θ'`;
    } else {
      quadrant = 4; refDeg = 360 - tNorm;
      reductionHTML = `4º quadrante: θ' = 360° ${M} θ = 360° ${M} ${g0(tNorm)} = <b>${g0(refDeg)}</b><br>sen θ = ${M}sen θ' &nbsp;·&nbsp; cos θ = cos θ' &nbsp;·&nbsp; tg θ = ${M}tg θ'`;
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
    const arcInfo = makeArcSweep(O, 0, thetaRad, 0.7, 0xffc72c, 0.035);
    if (arcInfo.mesh) group.add(arcInfo.mesh);
    const thetaLabel = makeTextSprite('θ = ' + g0(thetaDeg), { color: '#5a3d00', bg: '#ffc72c', fontSize: 34, scale: 0.46 });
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
        const lbl = makeTextSprite(`${g0(angDeg)}  sen ${sgnTxt(Math.sin(angRad))}  cos ${sgnTxt(Math.cos(angRad))}`,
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
    setTrigStats('Círculo Trigonométrico',
      'Ângulo θ', g0(thetaDeg),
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

    if (state.mode === 'poligonos') shapeGroup = rebuildPoligonos();
    else if (state.mode === 'triangulos') shapeGroup = rebuildTriangulos();
    else if (state.mode === 'quadrilateros') shapeGroup = rebuildQuadrilateros();
    else if (state.mode === 'area') shapeGroup = rebuildArea();
    else if (state.mode === 'volume') shapeGroup = rebuildVolume();
    else if (state.mode === 'pitagoras') shapeGroup = rebuildPitagoras();
    else if (state.mode === 'relacoes') shapeGroup = rebuildRelacoes();
    else shapeGroup = rebuildTrig();

    floatGroup.add(shapeGroup);
    updateCameraForMode();
    updateHint();
    pruneLabelCache();
    updateHitRadii();
    needsRender = true;
  }

  // ---------------- Dica do topo: sempre a da aba / opção atual ----------------
  const HINT_TOQUE = 'arraste o vazio: gira a câmera · pinça ou roda do mouse: zoom';
  function hintForMode() {
    const m = state.mode;
    if (m === 'volume') return 'Toque ou clique num sólido para selecioná-lo · arraste um vértice: deforma o sólido · arraste o sólido: move no espaço · ' + HINT_TOQUE;
    if (m === 'pitagoras' || m === 'relacoes') return 'Arraste o vértice B ou C: muda os catetos · arraste a figura: move no espaço · ' + HINT_TOQUE;
    if (m === 'trigonometria') {
      if (state.trig.mode === 'circulo') return 'Arraste o ponto P sobre o círculo: muda θ · vista de frente fixa (0° à direita, 90° em cima) · pinça ou roda do mouse: zoom';
      return 'Use os controles do painel para mudar o ângulo e os lados · arraste a figura: move no espaço · ' + HINT_TOQUE;
    }
    if (m === 'area' && state.area.shapeType === 'circulo') return 'Use o controle do raio · arraste o círculo: move no espaço · ' + HINT_TOQUE;
    if (m === 'triangulos' && !lastPts.length) return 'Ajuste os lados no painel até formar um triângulo (a soma de dois lados deve ser maior que o terceiro)';
    return 'Arraste um vértice: muda a forma · arraste a figura: move no espaço · ' + HINT_TOQUE;
  }
  const hintMsg = document.getElementById('hintMsg');
  function updateHint() {
    const t = hintForMode();
    if (hintMsg && hintMsg.textContent !== t) hintMsg.textContent = t;
  }

  // ---------------- Câmera conforme a aba ----------------
  // Triângulos: a câmera se afasta para enquadrar o triângulo inteiro (lados até 10).
  // Círculo trigonométrico: vista de cima, alinhada — 0° à direita, 90° no topo da tela, anti-horário;
  // rotação e inclinação ficam desligadas para o círculo nunca ficar de perfil.
  let circleView = false;
  let triFitActive = false;
  let triFitKey = '';
  const CIRCLE_LOCK_IDS = ['rotSlider', 'rotMinus', 'rotPlus', 'toggleAutoRotate', 'tiltSlider', 'tiltFlat', 'tiltUp'];
  function lockCircleTransforms() {
    transformGroup.rotation.y = 0;
    floatGroup.rotation.x = 0;
  }
  function setCircleView(on) {
    circleView = on;
    controls.enableRotate = !on;
    ['rotGroup', 'tiltGroup'].forEach(id => {
      const g = document.getElementById(id);
      if (!g) return;
      g.classList.toggle('is-disabled', on);
      g.querySelectorAll('input, button').forEach(el => { el.disabled = on; });
    });
    CIRCLE_LOCK_IDS.forEach(id => { const el = document.getElementById(id); if (el) el.disabled = on; });
    const note = document.getElementById('circleViewNote');
    if (note) note.classList.toggle('hidden', !on);
    if (on) lockCircleTransforms();
    else if (state.mode !== 'volume') {
      transformGroup.rotation.y = THREE.MathUtils.degToRad(state.rotationY);
      floatGroup.rotation.x = THREE.MathUtils.degToRad(state.tiltX);
    }
    resetCamera();
  }
  function updateCameraForMode() {
    const isCircle = state.mode === 'trigonometria' && state.trig.mode === 'circulo';
    if (isCircle !== circleView) setCircleView(isCircle);
    else if (isCircle) lockCircleTransforms();

    if (state.mode !== 'triangulos') {
      if (triFitActive) { triFitActive = false; triFitKey = ''; fitCameraDistance(); controls.update(); }
      return;
    }
    const dragged = !!(overridePts.triangulos && overridePts.triangulos.length === 3);
    if (dragged || !lastPts.length) return; // arrastando vértices ou sem triângulo: câmera parada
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
      return {
        l: (controlsPanel.classList.contains('panel-collapsed') ? 0 : controlsPanel.offsetWidth) + 34,
        r: (statsPanel.classList.contains('panel-collapsed') ? 0 : statsPanel.offsetWidth + 22) + 34,
        t: ((top && top.offsetHeight) || 100) + 6 + bannerH + 10,
        b: 82
      };
    }
    // celular: a cena já fica entre o cabeçalho e a gaveta; em cima o nome e o botão "Dados",
    // embaixo a barra da caneta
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
  // Menor distância (na direção atual da câmera, nunca abaixo de minDist) em que todos os pontos
  // aparecem dentro da área livre.
  const _fitV = new THREE.Vector3(), _fitDir = new THREE.Vector3();
  function fitDistanceToPoints(worldPts, minDist) {
    const fr = freeRectNDC();
    _fitDir.subVectors(camera.position, controls.target);
    if (_fitDir.lengthSq() < 1e-9) _fitDir.set(CAMERA_DEFAULT.x, CAMERA_DEFAULT.y - FLOAT_HEIGHT, CAMERA_DEFAULT.z);
    _fitDir.normalize();
    const place = (d) => {
      camera.position.copy(controls.target).addScaledVector(_fitDir, d);
      camera.lookAt(controls.target);
      camera.updateMatrixWorld();
    };
    const fits = (d) => {
      place(d);
      for (const p of worldPts) {
        _fitV.copy(p).project(camera);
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
    lastPts.forEach(p => { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; around.push({ x: p.x + 1.2 * Math.cos(a), z: p.z + 1.2 * Math.sin(a) }); } });
    fitDistanceToPoints(figureWorldPoints(around, 0.4), base);
  }
  function frameCircle() {
    // de cima, com um desvio mínimo em +z: assim o "para cima" da tela é o −z do mundo, que é o
    // eixo do seno (+z local, grupo espelhado) → 90° exatamente no topo
    camera.position.set(controls.target.x, controls.target.y + 10, controls.target.z + 0.01);
    updateViewOffset();
    const ring = [];
    for (let k = 0; k < 24; k++) { const a = k * Math.PI / 12; ring.push({ x: 3.75 * Math.cos(a), z: 3.45 * Math.sin(a) }); }
    fitDistanceToPoints(figureWorldPoints(ring, 0), 6);
  }

  // Alvos de toque dos vértices: raio invisível que dá ≥ 44 px na tela (≥ 56 px em toque).
  const _wp = new THREE.Vector3(), _ws = new THREE.Vector3();
  function updateHitRadii() {
    if (!vertexMeshes.length) return;
    const { h } = containerSize();
    const px = Lab.toque ? 28 : 22;
    scene.updateMatrixWorld();
    vertexMeshes.forEach(m => {
      m.getWorldPosition(_wp);
      const d = Math.max(0.5, camera.position.distanceTo(_wp));
      const rWorld = worldRadiusForPixels(px, d, camera.fov, h);
      m.parent.getWorldScale(_ws);
      m.scale.setScalar(Math.max(0.12, rWorld / Math.max(1e-3, Math.abs(_ws.x))));
    });
  }

  // ---------------- Câmera: enquadramento conforme a proporção da área da cena ----------------
  // Em retrato (largura < altura) a câmera se afasta para a figura caber inteira.
  function fitCameraDistance() {
    if (circleView) { frameCircle(); return; }
    if (triFitActive) { frameTriangle(); return; }
    const { w, h } = containerSize();
    const want = cameraDistanceFor(w / h, BASE_CAMERA_DIST);
    const dir = new THREE.Vector3().subVectors(camera.position, controls.target);
    if (dir.lengthSq() < 1e-9) dir.set(CAMERA_DEFAULT.x, CAMERA_DEFAULT.y - FLOAT_HEIGHT, CAMERA_DEFAULT.z);
    dir.setLength(Math.min(controls.maxDistance, want));
    camera.position.copy(controls.target).add(dir);
  }
  function resetCamera() {
    controls.target.set(0, FLOAT_HEIGHT, 0);
    camera.position.set(CAMERA_DEFAULT.x, CAMERA_DEFAULT.y, CAMERA_DEFAULT.z);
    updateViewOffset();
    fitCameraDistance();
    controls.update();
    requestRender();
  }

  // Desloca o centro da imagem para o meio da área que os painéis laterais deixam livre (telas largas).
  // No círculo trigonométrico também centraliza na vertical (o cabeçalho e o nome ocupam o topo).
  function updateViewOffset() {
    const { w, h } = containerSize();
    let sx = 0, sy = 0;
    if (window.innerWidth > 900) {
      const left = controlsPanel.classList.contains('panel-collapsed') ? 0 : controlsPanel.offsetWidth;
      const right = statsPanel.classList.contains('panel-collapsed') ? 0 : (statsPanel.offsetWidth + 22);
      sx = (left - right) / 2;
    }
    if (circleView) { const f = freeInsetsPx(); sy = (f.t - f.b) / 2; }
    if (Math.abs(sx) < 1 && Math.abs(sy) < 1) camera.clearViewOffset();
    else camera.setViewOffset(w, h, -sx, -sy, w, h);
  }

  let lastSceneSize = '';
  function onSceneResize() {
    const { w, h } = containerSize();
    lastSceneSize = w + 'x' + h + '@' + (window.devicePixelRatio || 1);
    camera.aspect = w / h;
    renderer.setPixelRatio(Lab.pixelRatio());
    renderer.setSize(w, h);
    updateViewOffset();
    fitCameraDistance();
    camera.updateProjectionMatrix();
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

  function setMode(mode) {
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
    const isVolume = mode === 'volume';
    document.getElementById('sharedComponentsGroup').classList.toggle('hidden', isVolume);
    document.getElementById('legend').classList.toggle('hidden', isVolume);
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
      trigonometria: 'Aprofundamento (Ensino Médio) · seno, cosseno, tangente · leis dos senos e dos cossenos · círculo'
    };
    document.getElementById('topSubtitle').textContent = subtitles[mode];
    rebuild();
  }
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => setMode(btn.dataset.tab));
  });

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
    updateViewOffset();
    if (circleView || triFitActive) { fitCameraDistance(); controls.update(); }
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
    updateViewOffset();
    if (circleView || triFitActive) { fitCameraDistance(); controls.update(); }
    queueLayoutSync(true);
    requestRender();
  }
  controlsToggle.addEventListener('click', () => setControlsCollapsed(!controlsPanel.classList.contains('panel-collapsed')));
  statsToggle.addEventListener('click', () => setStatsCollapsed(!statsPanel.classList.contains('panel-collapsed')));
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
  // Ajusta o outro controle de um par (ex.: base menor < base maior) e mostra o aviso.
  function setSliderSilently(id, value) {
    const sl = document.getElementById(id);
    if (!sl) return value;
    sl.value = value;
    const v = parseFloat(sl.value);
    const row = sl.closest('.row');
    const badge = row && row.querySelector('.val');
    if (badge) badge.textContent = f1(v);
    sl.dispatchEvent(new Event('lab:sync'));
    return v;
  }

  // ---------------- Wire up: Polígonos ----------------
  const nSlider = document.getElementById('nSlider');
  const nVal = document.getElementById('nVal');
  nSlider.addEventListener('input', () => {
    state.n = parseInt(nSlider.value, 10);
    nVal.textContent = state.n;
    overridePts.poligonos = null;
    requestRebuild();
  });

  // ---------------- Wire up: Triângulos ----------------
  function wireTriSlider(sliderId, valId, key) {
    const slider = document.getElementById(sliderId);
    const val = document.getElementById(valId);
    slider.addEventListener('input', () => {
      state.tri[key] = parseFloat(slider.value);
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
  function lockPair(target, kSmall, kBig, idSmall, idBig, warnId, msg, allowEqual, onFix) {
    const gap = allowEqual ? 0 : 0.1;
    return function (changedKey) {
      if (target[kSmall] <= target[kBig] - gap + 1e-9) return;
      if (changedKey === kSmall) {
        const minBig = parseFloat(document.getElementById(idBig).max);
        const want = Math.round((target[kSmall] + gap) * 10) / 10;
        if (want <= minBig + 1e-9) target[kBig] = setSliderSilently(idBig, want);
        else target[kSmall] = setSliderSilently(idSmall, Math.round((target[kBig] - gap) * 10) / 10);
      } else {
        const want = Math.round((target[kBig] - gap) * 10) / 10;
        const minSmall = parseFloat(document.getElementById(idSmall).min);
        if (want >= minSmall - 1e-9) target[kSmall] = setSliderSilently(idSmall, want);
        else target[kBig] = setSliderSilently(idBig, Math.round((target[kSmall] + gap) * 10) / 10);
      }
      if (onFix) onFix();
      showParamWarn(warnId, msg);
    };
  }

  // ---------------- Wire up: Quadriláteros ----------------
  document.querySelectorAll('.quad-type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.quad.type = btn.dataset.type;
      document.querySelectorAll('.quad-type-btn').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      ['Quadrado','Retangulo','Losango','Paralelogramo','Trapezio'].forEach(name => {
        const el = document.getElementById('quadParams' + name);
        if (el) el.classList.toggle('hidden', name.toLowerCase() !== btn.dataset.type);
      });
      overridePts.quadrilateros = null;
      requestRebuild();
    });
  });

  const fixQuadTrap = lockPair(state.quad, 'trapb', 'trapB', 'trapbSlider', 'trapBSlider', 'trapWarn', 'A base menor precisa ser menor que a base maior — ajustei o outro valor.', false);
  const fixQuadLos = lockPair(state.quad, 'losd', 'losD', 'losdSlider', 'losDSlider', 'losWarn', 'A diagonal menor não pode passar da diagonal maior — ajustei o outro valor.', true);
  function wireQuadSlider(sliderId, valId, key, decimals, suffix, fix) {
    const slider = document.getElementById(sliderId);
    const val = document.getElementById(valId);
    slider.addEventListener('input', () => {
      state.quad[key] = parseFloat(slider.value);
      if (fix) fix(key);
      val.textContent = Lab.fmt(state.quad[key], decimals) + (suffix || '');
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
  wireQuadSlider('paraAnguloSlider', 'paraAnguloVal', 'paraAngulo', 0, '°');
  wireQuadSlider('trapBSlider', 'trapBVal', 'trapB', 1, '', fixQuadTrap);
  wireQuadSlider('trapbSlider', 'trapbVal', 'trapb', 1, '', fixQuadTrap);
  wireQuadSlider('trapHSlider', 'trapHVal', 'trapH', 1);
  wireQuadSlider('trapOffSlider', 'trapOffVal', 'trapOffset', 2);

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
  document.querySelectorAll('.area-type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.area.shapeType = btn.dataset.type;
      document.querySelectorAll('.area-type-btn').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      ['Triangulo','Quadrado','Retangulo','Losango','Paralelogramo','Trapezio','Poligono','Circulo'].forEach(name => {
        const el = document.getElementById('areaParams' + name);
        if (el) el.classList.toggle('hidden', name.toLowerCase() !== btn.dataset.type);
      });
      overridePts.area = null;
      requestRebuild();
    });
  });

  const fixAreaTrap = lockPair(state.area.quad, 'trapb', 'trapB', 'areaTrapbSlider', 'areaTrapBSlider', 'areaTrapWarn', 'A base menor precisa ser menor que a base maior — ajustei o outro valor.', false);
  const fixAreaLos = lockPair(state.area.quad, 'losd', 'losD', 'areaLosdSlider', 'areaLosDSlider', 'areaLosWarn', 'A diagonal menor não pode passar da diagonal maior — ajustei o outro valor.', true);
  function wireAreaSlider(sliderId, valId, target, key, decimals, suffix, fix) {
    const slider = document.getElementById(sliderId);
    const val = document.getElementById(valId);
    slider.addEventListener('input', () => {
      target[key] = parseFloat(slider.value);
      if (fix) fix(key);
      val.textContent = Lab.fmt(target[key], decimals) + (suffix || '');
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
  wireAreaSlider('areaParaAnguloSlider', 'areaParaAnguloVal', state.area.quad, 'paraAngulo', 0, '°');
  wireAreaSlider('areaTrapBSlider', 'areaTrapBVal', state.area.quad, 'trapB', 1, '', fixAreaTrap);
  wireAreaSlider('areaTrapbSlider', 'areaTrapbVal', state.area.quad, 'trapb', 1, '', fixAreaTrap);
  wireAreaSlider('areaTrapHSlider', 'areaTrapHVal', state.area.quad, 'trapH', 1);
  wireAreaSlider('areaPolyNSlider', 'areaPolyNVal', state.area.poligono, 'n', 0);
  wireAreaSlider('areaPolyRSlider', 'areaPolyRVal', state.area.poligono, 'raio', 1);
  wireAreaSlider('areaCirculoRaioSlider', 'areaCirculoRaioVal', state.area.circulo, 'raio', 1);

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
    slider.addEventListener('input', () => {
      const inst = getSelectedVolumeInstance();
      if (inst.type !== type) return; // stale event from a hidden panel; ignore
      inst.params[key] = parseFloat(slider.value);
      const L = volLocks[type];
      if (L && (key === L.small || key === L.big)) lockPair(inst.params, L.small, L.big, L.idSmall, L.idBig, L.warn, L.msg, false)(key);
      val.textContent = Lab.fmt(inst.params[key], decimals);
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
    slider.addEventListener('input', () => {
      state.pitagoras[key] = parseFloat(slider.value);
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
    slider.addEventListener('input', () => {
      state.relacoes[key] = parseFloat(slider.value);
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

  function wireTrigSlider(sliderId, valId, target, key, decimals, suffix) {
    const slider = document.getElementById(sliderId);
    const val = document.getElementById(valId);
    slider.addEventListener('input', () => {
      target[key] = parseFloat(slider.value);
      val.textContent = Lab.fmt(target[key], decimals) + (suffix || '');
      requestRebuild();
    });
  }
  wireTrigSlider('trigThetaSlider', 'trigThetaVal', state.trig.razoes, 'theta', 0, '°');
  wireTrigSlider('trigHipSlider', 'trigHipVal', state.trig.razoes, 'hip', 1);
  wireTrigSlider('trigSenASlider', 'trigSenAVal', state.trig.senos, 'a', 1);
  wireTrigSlider('trigSenBSlider', 'trigSenBVal', state.trig.senos, 'b', 1);
  wireTrigSlider('trigSenCSlider', 'trigSenCVal', state.trig.senos, 'c', 1);
  wireTrigSlider('trigCosASlider', 'trigCosAVal', state.trig.cossenos, 'a', 1);
  wireTrigSlider('trigCosBSlider', 'trigCosBVal', state.trig.cossenos, 'b', 1);
  wireTrigSlider('trigCosCSlider', 'trigCosCVal', state.trig.cossenos, 'c', 1);
  wireTrigSlider('trigCircThetaSlider', 'trigCircThetaVal', state.trig.circulo, 'theta', 0, '°');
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
  const rotVal = document.getElementById('rotVal');
  function selectedVolGroup() {
    const inst = getSelectedVolumeInstance();
    return { inst, grp: inst ? volumeInstanceGroups[inst.id] : null };
  }
  function applyRotY(deg) {
    if (circleView) return; // círculo trigonométrico: sempre de frente (controles desligados)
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
    if (circleView) return; // círculo trigonométrico: nunca de perfil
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
    resetCamera();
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
    const bHits = raycaster.intersectObjects(figureBodyMeshes, false);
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

  function setSliderFromDrag(id, value) {
    const slider = document.getElementById(id);
    slider.value = value;
    slider.dispatchEvent(new Event('input'));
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
            : raycaster.intersectObjects(figureBodyMeshes, false).length ? 'move' : 'default';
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
        if (inst.type === 'cone') {
          inst.override = [{ x: local.x, y: local.y, z: local.z }];
        } else {
          const def = polyhedronDef(inst.type, inst.params);
          if (def) {
            const arr = ensureVolumeOverride(inst, def.vertices);
            if (dragVertexIndex >= 0 && dragVertexIndex < arr.length) arr[dragVertexIndex] = { x: local.x, y: local.y, z: local.z };
          }
        }
        requestRebuild();
      } else if (state.mode === 'pitagoras') {
        // B desliza no eixo x (cateto c), C no eixo z (cateto b); A (ângulo reto) não se arrasta.
        const local = shapeGroup.worldToLocal(dragHitPoint.clone());
        if (dragVertexIndex === 1) setSliderFromDrag('pitCSlider', THREE.MathUtils.clamp(local.x, 0.5, 10));
        else if (dragVertexIndex === 2) setSliderFromDrag('pitBSlider', THREE.MathUtils.clamp(local.z, 0.5, 10));
      } else if (state.mode === 'relacoes') {
        const local = shapeGroup.worldToLocal(dragHitPoint.clone());
        if (dragVertexIndex === 1) setSliderFromDrag('relCSlider', THREE.MathUtils.clamp(local.x, 0.5, 10));
        else if (dragVertexIndex === 2) setSliderFromDrag('relBSlider', THREE.MathUtils.clamp(local.z, 0.5, 10));
      } else if (state.mode === 'trigonometria' && state.trig.mode === 'circulo') {
        // worldToLocal já desfaz o espelhamento do grupo: local.z é o eixo do seno
        const local = shapeGroup.worldToLocal(dragHitPoint.clone());
        let deg = Math.atan2(local.z, local.x) * 180 / Math.PI;
        if (deg < 0) deg += 360;
        setSliderFromDrag('trigCircThetaSlider', Math.round(deg));
      } else {
        const local = shapeGroup.worldToLocal(dragHitPoint.clone());
        const arr = ensureOverrideArray();
        if (dragVertexIndex >= 0 && dragVertexIndex < arr.length) arr[dragVertexIndex] = { x: local.x, z: local.z };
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
    if (state.float && !dragMode) {
      floatTime += dt;
      floatGroup.position.y = FLOAT_HEIGHT + Math.sin(floatTime * BOB_SPEED) * BOB_AMPLITUDE;
      needsRender = true;
    }
    if (state.autoRotate && !circleView) {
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
    if (controls.update()) needsRender = true; // amortecimento ainda em movimento
    if (!needsRender) return;
    needsRender = false;
    if (hitRadiiDirty && !dragMode) { hitRadiiDirty = false; updateHitRadii(); }
    renderer.render(scene, camera);
  }

  // ---------------- Valor de cada controle deslizante pode ser digitado (vírgula ou ponto) ----------------
  function makeSliderTypeable(slider) {
    if (slider.dataset.typeableAdded) return;
    slider.dataset.typeableAdded = '1';
    const row = slider.closest('.row');
    const label = row ? row.querySelector('.row-label') : null;
    const span = label ? label.querySelector('.val') : null;
    const labelText = label ? (label.childNodes[0] && label.childNodes[0].textContent || label.textContent).trim() : 'Valor';
    const step = parseFloat(slider.step) || 1;
    const decimals = step >= 1 ? 0 : (String(slider.step).split('.')[1] || '').length;

    const input = document.createElement('input');
    input.type = 'text';
    input.inputMode = 'decimal';
    input.autocomplete = 'off';
    input.className = 'slider-typein';
    input.setAttribute('aria-label', labelText + ' (digite o valor)');
    const show = () => { input.value = Lab.fmt(parseFloat(slider.value), decimals); };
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

    slider.addEventListener('input', () => { if (document.activeElement !== input) show(); });
    slider.addEventListener('lab:sync', () => { if (document.activeElement !== input) show(); });

    function applyFromInput() {
      const txt = String(input.value).trim().replace(/\s/g, '').replace(Lab.MENOS, '-').replace(',', '.');
      let v = parseFloat(txt);
      if (isNaN(v)) { show(); return; }
      const min = parseFloat(slider.min), max = parseFloat(slider.max);
      v = Math.min(max, Math.max(min, v));
      slider.value = v;
      slider.dispatchEvent(new Event('input'));
      show();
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
  document.querySelectorAll('.tab-btn, .ctrl-btn.quad-type-btn, .ctrl-btn.area-type-btn, .ctrl-btn.vol-type-btn, .ctrl-btn.trig-type-btn, .ctrl-btn.trap-type-btn')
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
    if (changed && (circleView || triFitActive)) { updateViewOffset(); fitCameraDistance(); controls.update(); updateHitRadii(); requestRender(); }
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

  // ---------------- Início ----------------
  applyNarrowDefaults();
  syncVisibilityControls();
  onSceneResize();
  rebuild();
  animate();
})();
