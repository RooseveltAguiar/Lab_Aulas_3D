(function () {
  'use strict';
  const Lab = window.Lab;
  const { fmtE, MENOS } = Lab;

  const COLORS = {
    axis: 0xd8dee9,
    grid: 0x2c4570,
    vertex: 0x4fc3f7,
    point: 0xffd93d,
  };
  const LINE_PALETTE = [0xaeea00, 0x4fc3f7, 0xe0483e, 0xffc72c, 0xc084fc, 0xf0891c, 0xff6fb0, 0x6fffe9];

  // ---------------- Formatação pt-BR (tudo o que o aluno vê passa por aqui) ----------------
  // Número "enxuto" com até `casas` decimais; acrescenta "≈ " quando o valor foi arredondado.
  function exato(v, casas) { return Math.abs(v - Lab.arred(v, casas)) < 1e-9; }
  function aprox(v, casas) { if (casas === undefined) casas = 2; return (exato(v, casas) ? '' : '≈ ') + fmtE(v, casas); }
  function pontoAprox(x, y, casas) {
    if (casas === undefined) casas = 2;
    return (exato(x, casas) && exato(y, casas) ? '' : '≈ ') + Lab.ponto(x, y, casas);
  }
  // Polinômio a partir de [coeficiente, símbolo]: omite termos nulos e o coeficiente 1
  // ("x² − 3x", "−x + 2", "0"), com sinal tipográfico.
  function poly(terms, casas) {
    if (casas === undefined) casas = 6; // coeficientes digitados têm até 6 casas (Fase 4b)
    let s = '';
    terms.forEach(([c, sym]) => {
      if (Lab.arred(Math.abs(c), casas) === 0) return;
      const abs = Math.abs(c);
      const body = (sym && Lab.arred(abs, casas) === 1) ? sym : fmtE(abs, casas) + sym;
      if (!s) s = (c < 0 ? MENOS : '') + body;
      else s += (c < 0 ? ' ' + MENOS + ' ' : ' + ') + body;
    });
    return s || '0';
  }
  function eqLinha(a, b) { return 'y = ' + poly([[a, 'x'], [b, '']]); }
  function eqQuad(a, b, c) { return 'y = ' + poly([[a, 'x²'], [b, 'x'], [c, '']]); }
  function trinomio(b, c) { return poly([[1, 'x²'], [b, 'x'], [c, '']]); }
  // (x + p), (x − p), ou só "x" quando p = 0.
  function binomio(p) { return p === 0 ? 'x' : `(x ${p < 0 ? MENOS : '+'} ${fmtE(Math.abs(p))})`; }
  function formaFatorada(p, q) {
    if (p === q) return p === 0 ? 'x · x' : binomio(p) + '²';
    if (p === 0) return 'x' + binomio(q);
    if (q === 0) return 'x' + binomio(p);
    return binomio(p) + binomio(q);
  }
  // Lê um número digitado com vírgula ou ponto (e aceita o sinal "−" ou "-"). Com vírgula, os
  // pontos são de milhar ("1.234,5"); sem vírgula, um ponto só é decimal ("2.5") e vários pontos
  // são de milhar ("1.000.000"). Texto que não é número (ex.: "2a", "") dá NaN.
  function lerNumero(txt) {
    let t = String(txt).trim().replace(/[\u2212\u2013\u2012\u2014\uFE63\uFF0D]/g, '-').replace(/[\s\u00a0]/g, '').replace(/^\+/, '');
    if (t.indexOf(',') >= 0) {
      if (t.indexOf(',') !== t.lastIndexOf(',')) return NaN;
      t = t.replace(/\./g, '').replace(',', '.');
    } else if ((t.match(/\./g) || []).length > 1) t = t.replace(/\./g, '');
    if (!/^-?(\d+\.?\d*|\.\d+)$/.test(t)) return NaN;
    const v = Number(t);
    return isFinite(v) ? v : NaN;
  }

  // ---------------- Fase 4b: números "bonitos" e formatação de qualquer tamanho ----------------
  // Série 1–2–5 (passos de grade, marcações) e série 1–1,5–2–3–4–5–6–8 (janela dos eixos).
  function potencia10(v) { return Math.pow(10, Math.floor(Math.log10(v))); }
  function limpo(v) { return Number(v.toPrecision(12)); }
  function passoBonito(v) {            // menor 1, 2 ou 5 × 10ⁿ que é ≥ v
    const p = potencia10(v);
    for (const m of [1, 2, 5, 10]) if (m * p >= v * (1 - 1e-12)) return limpo(m * p);
    return limpo(10 * p);
  }
  function passoBonitoAbaixo(v) {      // maior 1, 2 ou 5 × 10ⁿ que é ≤ v
    const p = potencia10(v);
    for (const m of [5, 2, 1]) if (m * p <= v * (1 + 1e-12)) return limpo(m * p);
    return limpo(p / 2);
  }
  function janelaBonita(v) {           // menor 1; 1,5; 2; 3; 4; 5; 6 ou 8 × 10ⁿ que é ≥ v
    const p = potencia10(v);
    for (const m of [1, 1.5, 2, 3, 4, 5, 6, 8, 10]) if (m * p >= v * (1 - 1e-12)) return limpo(m * p);
    return limpo(10 * p);
  }
  function mantissa(v) { return Math.round(v / potencia10(v)); }
  // Casas decimais que o computador ainda garante para um número desse tamanho (15 algarismos).
  function casasSeguras(v, max) {
    const a = Math.abs(v);
    const inteiros = a >= 1 ? Math.floor(Math.log10(a)) + 1 : 1;
    return Math.max(0, Math.min(max === undefined ? 6 : max, 15 - inteiros));
  }
  // Valor digitado ou calculado, sem arredondar o que o aluno vê: até 6 casas (as que existirem).
  function num(v, max) { return fmtE(v, casasSeguras(v, max)); }
  // Igual a num, com "≈ " quando o valor tem mais casas do que as mostradas.
  function numAprox(v, max) { const c = casasSeguras(v, max); return (exato(v, c) ? '' : '≈ ') + fmtE(v, c); }
  // (−2,5) com parênteses quando negativo, sem cortar casas.
  function parN(v) { return v < 0 ? '(' + num(v) + ')' : num(v); }
  function casasDoPasso(step) {
    const s = String(step || '1');
    return s.indexOf('.') >= 0 ? s.split('.')[1].length : 0;
  }

  // Contraste: escolhe texto escuro ou branco sobre um fundo colorido (o que tiver mais contraste).
  function luminancia(hex) {
    return [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255]
      .map(v => v / 255).map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4))
      .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  }
  function textoSobre(hex) {
    const L = luminancia(hex);
    const cBranco = 1.05 / (L + 0.05), cEscuro = (L + 0.05) / (luminancia(0x0a1c3a) + 0.05);
    return cEscuro >= cBranco ? '#0a1c3a' : '#ffffff';
  }

  // ---------------- Estado compartilhado (Fase 7c, 2ª correção) ----------------
  // Toda variável `let` lida ou escrita por funções que podem rodar durante a inicialização fica AQUI, antes de
  // qualquer código que rode na hora. No navegador (30/12, teste/algebra.html da 401add2) o setDrawer() do meio do
  // arquivo chamava manterLetreiroNaTela → conferirApertoLetreiro → seqLetreiroSemLugar, que lia `seqUltima` antes da
  // linha dela (zona morta temporal): ReferenceError, a inicialização parava e, depois, o ResizeObserver, os
  // controles da câmera e as abas esbarravam em `needsRender` e `reframePending`, que nunca chegaram a existir.
  // O teste revisao/testes-hub/tdz.js confere isso (estático em todos os js do site e carregando a página).
  // Laço de desenho sob demanda (veja frame()): pedido de quadro, "algo mudou", reconstrução pendente, reenquadrar.
  let rafId = null, needsRender = true, pendingRebuild = false;
  let reframePending = false;
  // Arraste (pointerdown/move/up): o que está sendo arrastado.
  let dragMode = null; // 'lineHandle' | 'freePoint' | null
  let dragLineId = null, dragHandleIndex = -1, dragPointId = null, dragOtherRoot = null;
  let dragPuzzleKind = null, dragPieceId = null;
  let dragObjId = null;
  let dragU = null;    // x da alça de inclinação/abertura, guardado no começo do arraste
  let dragPropF = null; // escala da cena da proporção direta, parada durante o arraste
  // Sequências: última análise (painel, letreiro, testes) e caixa (no mundo) do que foi desenhado (vista 2D e 3D).
  let seqUltima = null;
  let seqLayout = null;
  // Altura do cabeçalho já aplicada em --header-h (syncHeaderHeight) e o quadro pedido para medi-la de novo.
  let lastHeaderH = -1, headerRaf = 0;
  // Fase 8a: cena apertada no modo aula do celular (conferirCenaApertada): px livres que a figura precisa acima de
  // "Ver em 3D"/"Vista padrão" para os botões ficarem na cena.
  const CENA_MIN_FIGURA = 64;
  let apertoRaf = 0; // quadro pedido para refazer as Sequências depois que a cena ficou (ou deixou de ficar) apertada
  // Fase 8a, aba Equações: última análise (texto → resolução, passo, figura) e caixa (no mundo) do que foi desenhado;
  // altura do quadro da resolução no celular (a de --eq-quadro-cel no CSS, se a medida falhar), cores e teto de peças.
  let eqUltima = null;
  let eqLayout = null;
  let eqReserva = null; // o que estava ocupado (quadro, botões, caneta) quando a figura foi montada (conferirReservaEq)
  const EQ_QUADRO_CEL = 96;
  const EQ_COR = { xPos: 0x3ecf8e, xNeg: 0xe0483e, uPos: 0xffc72c, uNeg: 0xe0483e, esq: 0x4fc3f7, dir: 0xf0891c, sol: 0x3ecf8e };
  const EQ_PECAS_MAX = { x: 10, u: 40 }; // por lado, contando os pares em fantasma: acima disso, o gráfico
  // Fase 8b, Parte A: altura do quadro baixo (uma linha) no celular, quando o quadro inteiro não cabe com os botões da vista.
  const EQ_QUADRO_COMPACTO = 58;
  // Fase 8b, Proporcionalidade: última análise (situação, linhas da tabela, animação) e caixa (no mundo) da figura.
  let propUltima = null;
  // Fase 8b2: a camada 2D da Proporcionalidade (#propCena) montada agora (itens, painéis, área, chave do que ocupava a cena)
  // e as figuras de img/prop/ que falharam (sem o arquivo: usam o substituto desenhado) ou já foram pedidas.
  let pcCena = null;
  let pcEstrito = false;
  let propQuadroBlocos = null; // os blocos do quadro (o que ficou e o que saiu para caber), para os testes // montando a cena: só aceita a contagem de verdade (cada figura = 1 unidade)?
  const propFigFalhou = new Set(), propFigPedida = new Set();

  // ---------------- Scene setup ----------------
  const container = document.getElementById('scene-container');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a1c3a);
  scene.fog = new THREE.Fog(0x0a1c3a, 30, 60);

  function containerSize() {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    return { w: Math.max(w, 1), h: Math.max(h, 1) };
  }
  const size0 = containerSize();
  const camera = new THREE.PerspectiveCamera(50, size0.w / size0.h, 0.1, 400); // câmera da vista 3D

  const renderer = new THREE.WebGLRenderer({ antialias: !Lab.toque || (window.devicePixelRatio || 1) < 2 });
  renderer.setPixelRatio(Lab.pixelRatio());
  renderer.setSize(size0.w, size0.h);
  renderer.shadowMap.enabled = false;
  renderer.domElement.style.touchAction = 'none';
  container.appendChild(renderer.domElement);

  const ambient = new THREE.AmbientLight(0x8fa8d6, 0.85);
  scene.add(ambient);
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.6);
  dirLight.position.set(8, 14, 6);
  scene.add(dirLight);
  const fillLight = new THREE.DirectionalLight(0x8fa8d6, 0.35);
  fillLight.position.set(-6, 8, -5);
  scene.add(fillLight);

  // Content sits directly under the scene — camera orbiting (via OrbitControls, drag with the
  // mouse) is the only way to change viewing angle, which is simpler and more predictable for a
  // flat Cartesian plane than trying to also rotate the content itself.
  //
  // The plane that actually carries the line/point data is the FRONTAL plane (X = horizontal,
  // Y = vertical, exactly like a normal 2D graph) — but it lives inside a real 3D space with its
  // own Z axis (depth) drawn too, so the student sees it's genuinely 3D even though every point
  // and line sits at z = 0.
  let planeGroup = new THREE.Group();
  scene.add(planeGroup);
  // Grade/piso: só muda quando muda o alcance ou o tipo de atividade (não a cada arraste).
  let staticGroup = new THREE.Group();
  scene.add(staticGroup);
  let staticKey = '';

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 4;
  controls.maxDistance = 60;
  controls.enablePan = false;
  // Free rotation is back (drag empty space to orbit around the line from any side) — but capped
  // just short of 90° so the camera can never dip below the floor and look up at its underside,
  // which is the "confusing from below" view we're avoiding. The floor itself never moves; only
  // the camera travels around it.
  controls.minPolarAngle = 0.05;
  controls.maxPolarAngle = THREE.MathUtils.degToRad(85); // nunca por baixo do chão

  // ---------------- Vista 2D (sem perspectiva) ----------------
  // Onde o aluno LÊ valores ou compara comprimentos (gráficos, barras, peças no chão), a cena abre
  // numa câmera ortográfica olhando perpendicularmente ao plano da figura: ângulo reto aparece
  // reto, quadrado aparece quadrado, segmentos iguais aparecem iguais. "De frente" olha o plano
  // z = 0 (gráficos e barras); "de cima" olha o chão y = 0 (peças, sombras). Cada uma tem os seus
  // controles (sem girar; arrastar o vazio move a vista; pinça/roda dá zoom).
  const VIEW_DIST = 40; // distância da câmera ortográfica ao alvo (só importa para a névoa e o recorte)
  function makeOrthoView(up, back) {
    const cam = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, VIEW_DIST + 200);
    cam.up.copy(up); // antes de criar os controles: o OrbitControls guarda o "para cima" ao nascer
    cam.userData.back = back; // do alvo para a câmera
    cam.position.copy(back).multiplyScalar(VIEW_DIST);
    const ctl = new THREE.OrbitControls(cam, renderer.domElement);
    ctl.enableRotate = false;
    ctl.enablePan = true;
    ctl.screenSpacePanning = true;
    ctl.enableDamping = true;
    ctl.dampingFactor = 0.12;
    ctl.minZoom = 0.35;
    ctl.maxZoom = 8;
    ctl.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
    ctl.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_PAN };
    ctl.enabled = false;
    return { cam, ctl };
  }
  const ORTHO = {
    front: makeOrthoView(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)), // olha para −z; x para a direita, y para cima
    top: makeOrthoView(new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 1, 0))   // olha para −y; x para a direita, −z para cima (como no 3D)
  };
  let activeCam = camera, activeCtl = controls; // câmera e controles que estão valendo agora

  // ---------------- Enquadramento da câmera ----------------
  // A câmera fica a uma distância que faz caber uma esfera de raio `r` em volta do conteúdo,
  // levando em conta a proporção da tela: em retrato (tela alta e estreita) ela se afasta.
  // Com r = 8,1 e tela larga isso reproduz a vista original (câmera em (9, 8, 15)).
  const DEFAULT_DIR = new THREE.Vector3(9, 8, 15).normalize();
  let framing = { center: new THREE.Vector3(0, 0, 0), radius: 8.1 };
  const FOV3D = 50;
  function fitDistance(radius) {
    const vfov = THREE.MathUtils.degToRad(FOV3D);
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    return radius / Math.sin(Math.min(vfov, hfov) / 2);
  }
  function applyFraming(keepDirection) {
    const dir = keepDirection
      ? new THREE.Vector3().subVectors(camera.position, controls.target).normalize()
      : DEFAULT_DIR.clone();
    if (!isFinite(dir.x) || dir.lengthSq() < 0.5) dir.copy(DEFAULT_DIR);
    const d = fitDistance(framing.radius);
    controls.maxDistance = Math.max(60, d * 1.6);
    controls.target.copy(framing.center);
    camera.position.copy(framing.center).addScaledVector(dir, d);
    controls.update();
    requestRender();
  }
  function frameOn(center, radius, keepDirection) {
    framing = { center: center.clone(), radius };
    applyFraming(keepDirection);
  }
  function resetCameraView() {
    toque3D = false; // vista padrão: a vista 3D volta a se enquadrar sozinha (Valor numérico)
    if (enquadraSozinha() && enquadrarAuto3D()) return;
    frameOn(defaultFramingCenter(), defaultFramingRadius(), false);
  }

  let lastSize = { w: 0, h: 0 };
  function onResize() {
    if (camAnim) finishCamAnim();
    const { w, h } = containerSize();
    lastSize = { w, h };
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    if ((state.mode === 'seq' || ehFigQuadro()) && planeGroup.children.length) { pendingRebuild = false; rebuild(); } // sequências e equações: rótulos do tamanho da tela nova
    if (state.mode === 'prop' && propEhFig()) pcConferir(); // Fase 8b2: a camada 2D para a cena nova
    applyFraming(true); // mesma direção de olhar, distância ajustada à nova proporção
    refitOrtho(false); // vista 2D: reenquadra na área livre nova
  }
  // O ResizeObserver só agenda: o redimensionamento roda no próximo quadro e só se o tamanho mudou
  // de fato. Mudar tamanhos dentro do próprio callback gerava, no Chrome, o aviso "ResizeObserver
  // loop completed with undelivered notifications".
  let resizeRaf = 0;
  function queueResize() {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0;
      const { w, h } = containerSize();
      manterLetreiroNaTela(false); // gaveta/modo aula: o letreiro arrastado fica na cena (antes do enquadramento, que o mede)
      if (w !== lastSize.w || h !== lastSize.h) onResize();
    });
  }
  if (window.ResizeObserver) new ResizeObserver(queueResize).observe(container);
  window.addEventListener('resize', queueResize);
  window.addEventListener('orientationchange', () => setTimeout(queueResize, 250));

  // ---------------- Text sprite helper (texturas guardadas em cache por texto + estilo) ----------------
  // spriteBoost: ampliação dos rótulos. 1 no 3D; na vista 2D, o que for preciso para o rótulo ter
  // na tela o mesmo tamanho que tem na vista 3D padrão (a vista 2D mostra a figura inteira e por
  // isso costuma estar "mais longe").
  let spriteBoost = 1;
  const labelTexCache = new Map();
  let buildGen = 0;
  function getLabelTexture(text, color, bg, fontSize, bold, pinned) {
    const key = text + '\u0001' + color + '\u0001' + bg + '\u0001' + fontSize + '\u0001' + bold;
    let entry = labelTexCache.get(key);
    if (!entry) {
      const canvas = document.createElement('canvas');
      drawLabelCanvas(canvas, text, color, bg, fontSize, bold);
      const tex = new THREE.CanvasTexture(canvas);
      tex.__labCached = true; // (Texture do r128 não tem userData)
      entry = { tex, aspect: canvas.width / canvas.height, gen: buildGen, pinned: !!pinned };
      labelTexCache.set(key, entry);
    }
    entry.gen = buildGen;
    if (pinned) entry.pinned = true;
    return entry;
  }
  function drawLabelCanvas(canvas, text, color, bg, fontSize, bold, minWidth) {
    const ctx = canvas.getContext('2d');
    const font = (bold ? 'bold ' : '') + fontSize + 'px Manrope, sans-serif';
    ctx.font = font;
    const padX = 22, padY = 14;
    const textW = ctx.measureText(text).width;
    canvas.width = Math.max(Math.ceil(textW + padX * 2), minWidth || 0);
    canvas.height = Math.ceil(fontSize + padY * 2);
    ctx.font = font;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    // rounded rect background
    const r = 14;
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(r, 0);
    ctx.arcTo(w, 0, w, h, r);
    ctx.arcTo(w, h, 0, h, r);
    ctx.arcTo(0, h, 0, 0, r);
    ctx.arcTo(0, 0, w, 0, r);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = color;
    ctx.fillText(text, w / 2, h / 2 + 2);
  }
  function evictLabelCache() {
    if (labelTexCache.size <= 300) return;
    labelTexCache.forEach((entry, key) => {
      if (!entry.pinned && entry.gen < buildGen) { entry.tex.dispose(); labelTexCache.delete(key); }
    });
  }

  function makeTextSprite(text, { color = '#fdf9f1', bg = 'rgba(10,28,58,0.85)', fontSize = 54, bold = true, scale = 1, pinned = false } = {}) {
    const entry = getLabelTexture(text, color, bg, fontSize, bold, pinned);
    const mat = new THREE.SpriteMaterial({ map: entry.tex, depthTest: true, depthWrite: false });
    const sprite = new THREE.Sprite(mat);
    const baseH = 0.62 * scale;
    sprite.userData.bw = baseH * entry.aspect; sprite.userData.bh = baseH; // tamanho-base (a vista 2D pode ampliar)
    sprite.userData.texto = text; // o texto do rótulo (os testes em node leem daqui)
    sprite.scale.set(sprite.userData.bw * spriteBoost, baseH * spriteBoost, 1);
    return sprite;
  }

  // Rótulo cujo texto muda durante uma animação: reaproveita o mesmo canvas e a mesma textura.
  function makeDynamicLabel(text, opts) {
    const o = Object.assign({ color: '#0a2540', bg: 'rgba(255,255,255,0.95)', fontSize: 26, bold: true, scale: 0.34, minWidth: 0 }, opts || {});
    const canvas = document.createElement('canvas');
    const tex = new THREE.CanvasTexture(canvas);
    const mat = new THREE.SpriteMaterial({ map: tex, depthTest: true, depthWrite: false });
    const sprite = new THREE.Sprite(mat);
    let current = null;
    sprite.userData.setText = (t, bg) => {
      const key = t + '|' + (bg || o.bg);
      if (key === current) return false;
      current = key;
      drawLabelCanvas(canvas, t, o.color, bg || o.bg, o.fontSize, o.bold, o.minWidth);
      tex.needsUpdate = true;
      const baseH = 0.62 * o.scale;
      sprite.userData.bw = baseH * canvas.width / canvas.height; sprite.userData.bh = baseH;
      sprite.scale.set(sprite.userData.bw * spriteBoost, baseH * spriteBoost, 1);
      return true;
    };
    sprite.userData.setText(text);
    // Largura (no mundo, sem ampliação) que o rótulo teria com o texto t, sem redesenhar: o
    // enquadramento da piscina reserva o lugar do relógio já com o texto mais comprido (27/12).
    sprite.userData.larguraPara = t => {
      if (!medidorRotulo) medidorRotulo = document.createElement('canvas').getContext('2d');
      medidorRotulo.font = (o.bold ? 'bold ' : '') + o.fontSize + 'px Manrope, sans-serif';
      const cw = Math.max(Math.ceil(medidorRotulo.measureText(t).width + 44), o.minWidth || 0);
      return 0.62 * o.scale * cw / Math.ceil(o.fontSize + 28);
    };
    return sprite;
  }
  let medidorRotulo = null; // contexto 2D só para medir texto (larguraPara)

  // Materiais e geometrias reaproveitados (marcados como "shared": o rebuild não os descarta).
  const sharedMats = new Map();
  function stdMat(color, extra) {
    const key = color + '|' + JSON.stringify(extra || {});
    let m = sharedMats.get(key);
    if (!m) {
      m = new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.5, metalness: 0.1 }, extra || {}));
      m.userData.shared = true;
      sharedMats.set(key, m);
    }
    return m;
  }
  function sharedGeo(geo) { geo.userData.shared = true; return geo; }
  const GEO = {
    handle: sharedGeo(new THREE.SphereGeometry(0.18, 16, 16)),
    point: sharedGeo(new THREE.SphereGeometry(0.2, 16, 16)),
    hit: sharedGeo(new THREE.SphereGeometry(0.34, 8, 8)),
    marker: sharedGeo(new THREE.SphereGeometry(0.22, 16, 16)),
    root: sharedGeo(new THREE.SphereGeometry(0.19, 16, 16)),
  };
  const HIT_MAT = new THREE.MeshBasicMaterial({ visible: false });
  HIT_MAT.userData.shared = true;

  function disposeTree(root) {
    root.traverse(obj => {
      if (obj.geometry && !(obj.geometry.userData && obj.geometry.userData.shared)) obj.geometry.dispose();
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach(m => {
          if (m.userData && m.userData.shared) return;
          if (m.map && !m.map.__labCached) m.map.dispose();
          m.dispose();
        });
      }
    });
  }

  function makeEdgeCylinder(p1, p2, radius, color, material) {
    const start = new THREE.Vector3(p1.x, p1.y || 0, p1.z);
    const end = new THREE.Vector3(p2.x, p2.y || 0, p2.z);
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = dir.length();
    if (len < 1e-6) return new THREE.Group();
    const geo = new THREE.CylinderGeometry(radius, radius, len, 8, 1);
    const mat = material || stdMat(color);
    const mesh = new THREE.Mesh(geo, mat);
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    mesh.position.copy(mid);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    return mesh;
  }

  // Tubo ao longo de uma curva no plano XY, com moldura fixa (normal no plano, binormal = Z):
  // nunca torce no vértice da parábola e é UMA geometria só (antes eram ~200 malhas por curva).
  function makePlanarTube(pts, radius, material, radial) {
    radial = radial || 8;
    const n = pts.length;
    if (n < 2) return new THREE.Group();
    const pos = new Float32Array(n * radial * 3), nor = new Float32Array(n * radial * 3);
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(i - 1, 0)], b = pts[Math.min(i + 1, n - 1)];
      let tx = b.x - a.x, ty = b.y - a.y;
      const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
      const nx = -ty, ny = tx; // normal no plano
      for (let j = 0; j < radial; j++) {
        const th = (j / radial) * Math.PI * 2, c = Math.cos(th), s = Math.sin(th);
        const ox = nx * c, oy = ny * c, oz = s;
        const k = (i * radial + j) * 3;
        pos[k] = pts[i].x + radius * ox; pos[k + 1] = pts[i].y + radius * oy; pos[k + 2] = pts[i].z + radius * oz;
        nor[k] = ox; nor[k + 1] = oy; nor[k + 2] = oz;
      }
    }
    const idx = [];
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < radial; j++) {
        const a = i * radial + j, b = i * radial + (j + 1) % radial, c = (i + 1) * radial + j, d = (i + 1) * radial + (j + 1) % radial;
        idx.push(a, c, b, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    geo.setIndex(idx);
    return new THREE.Mesh(geo, material);
  }

  // Amostra y = f(x) em [−R, R] com passo adaptado à inclinação e corta onde |y| > yMax
  // (devolve um ou mais trechos contínuos).
  function sampleCurve(f, df, R, yMax, z) {
    const runs = [];
    let cur = [];
    let x = -R;
    while (true) {
      const y = f(x);
      if (Math.abs(y) <= yMax) cur.push({ x, y, z });
      else if (cur.length) { runs.push(cur); cur = []; }
      if (x >= R) break;
      const slope = df(x);
      const dx = THREE.MathUtils.clamp(0.12 / Math.sqrt(1 + slope * slope), 0.004, 0.25);
      x = Math.min(R, x + dx);
    }
    if (cur.length) runs.push(cur);
    return runs.filter(r => r.length >= 2);
  }

  // ---------------- State ----------------
  const state = {
    mode: 'linear',
    range: 10,
    linear: {
      lines: [ makeLine(1, 1, 0) ],
      selectedId: 1,
      nextId: 2,
      points: [], // { id, x, z }
      nextPointId: 1
    },
    quad: {
      parabolas: [ makeParabola(1, 1, 0, 0) ],
      selectedId: 1,
      nextId: 2,
      points: [],
      nextPointId: 1
    },
    expr: {
      mode: 'valor',
      valor: { a: 1, b: 2, c: 3, x: 2 },
      fatoracao: { b: 5, c: 6, pieces: null },
      notaveis: { mode: 'qsoma', a: 3, b: 2, pieces: {} }
    },
    prop: {
      // Fase 8b: 'direta' (5 situações animadas + Sombras), 'inversa' (piscina), 'nenhuma' (táxi, estacionamento) ou
      // 'tipo' ("Que tipo é?"). sit: a situação de cada tipo; ex: o exemplo de cada situação; val: os valores digitados
      // de cada exemplo; anim: p = quantas linhas da tabela a animação já percorreu (null = antes de animar); dobro: "× 2".
      mode: 'direta',
      sit: { direta: 'receita', nenhuma: 'taxi', inversa: 'obra' },
      ex: {},
      val: {},
      anim: { p: null, rodando: false, ult: 0 },
      dobro: false,
      tipo: { dados: null, escolha: null, revelado: false },
      direta: {
        kRef: null, ref: null, // Sombras com a referência digitada (poste e sombra): a razão exata
        sunDir: sunFromAngles(40, 0),
        objects: [
          { id: 'building', kind: 'building', x: 0, z: 0, height: 3, displayHeight: 3 },
          { id: 'house1', kind: 'house', x: -3.3, z: 0, height: 2.2, displayHeight: 2.2, bodyColor: 0xd98c4a, roofColor: 0x8b3a3a },
          { id: 'house2', kind: 'house', x: -5.7, z: 0, height: 2.6, displayHeight: 2.6, bodyColor: 0xdba86e, roofColor: 0x6b4a2f },
          { id: 'tree1', kind: 'tree', x: 5.5, z: 0, height: 3.0, displayHeight: 3.0 },
          { id: 'tree2', kind: 'tree', x: 7.7, z: 0, height: 2.4, displayHeight: 2.4 },
          { id: 'person', kind: 'person', x: 2.5, z: 0, height: 1.7, displayHeight: 1.7, fixed: true }
        ]
      },
      // Enchimento linear: cada torneira despeja 1 unidade por minuto da história; a piscina tem k
      // unidades (torneira × minuto). Relógio: 1 minuto da história = 1 segundo na tela.
      inversa: { k: 12, taps: [true, true, true, false, false, false], xDigitado: null, filled: 0, elapsed: 0, tapsChanged: false, done: false, lastUpdate: 0 }
    },
    // Sequências (Fase 7b): figura que cresce ou números; posição n; expressões da turma (texto);
    // procura = resultado do último "Procurar" ({ V, achou, n, passos }).
    seq: { fonte: 'figura', fig: 'palitos', tipo: 'soma', a1: 2, r: 5, q: 3, termoGeral: 'n² + 3', n: 4, revelar: false, expr: ['', ''], procura: null },
    // Equações (Fase 8a): texto da última equação válida, passo da resolução (0 = a de partida; o último = conferir),
    // figura ('auto' | 'pecas' | 'grafico'), valor testado (racional ou null), contagem (só naturais), problema (índice
    // em EQ_PROBLEMAS ou null), opção escolhida pela turma, certa revelada, carregada (false: problema sem equação ainda).
    eq: { texto: '2x + 3 = 11', passo: 0, figura: 'auto', teste: null, contagem: false, problema: null, escolha: null, revelada: false, carregada: true }
  };

  function makeLine(id, a, b) {
    return { id, a, b, color: LINE_PALETTE[(id - 1) % LINE_PALETTE.length], show: true, showLabel: true, showHandles: true };
  }
  function getSelectedLine() {
    const arr = state.linear.lines;
    return arr.find(l => l.id === state.linear.selectedId) || arr[0];
  }

  function makeParabola(id, a, b, c) {
    return { id, a, b, c, color: LINE_PALETTE[(id - 1) % LINE_PALETTE.length], show: true, showLabel: true, showHandles: true, showVertex: true, showRoots: true };
  }
  function getSelectedParabola() {
    const arr = state.quad.parabolas;
    return arr.find(p => p.id === state.quad.selectedId) || arr[0];
  }
  function parabolaVertex(p) {
    if (Math.abs(p.a) < 1e-12) return null; // a = 0: não é parábola (é reta)
    const h = -p.b / (2 * p.a);
    const k = p.a * h * h + p.b * h + p.c;
    return { h, k };
  }
  function computeRoots(p) {
    if (Math.abs(p.a) < 1e-9) {
      if (Math.abs(p.b) < 1e-9) return [];
      return [-p.c / p.b];
    }
    const disc = p.b * p.b - 4 * p.a * p.c;
    if (disc < -1e-9) return [];
    if (Math.abs(disc) < 1e-9) return [-p.b / (2 * p.a)];
    const sq = Math.sqrt(disc);
    return [(-p.b - sq) / (2 * p.a), (-p.b + sq) / (2 * p.a)].sort((x, y) => x - y);
  }

  // ---------------- Janela dos eixos (Fase 4b) ----------------
  // O aluno escolhe o alcance (state.range, qualquer número > 0). Se uma reta, parábola ou ponto
  // tiver o ponto que importa (corte no eixo y, vértice, raízes, ponto do aluno) fora dele, a janela
  // se amplia sozinha para o próximo valor "bonito" (1; 1,5; 2; 3; 4; 5; 6; 8 × 10ⁿ) e volta ao
  // alcance escolhido quando os números voltam a caber. Durante um arraste ela fica parada.
  //   W   = meia largura da janela, em unidades do gráfico;
  //   esc = unidades do mundo 3D por unidade do gráfico (1 com W de 5 a 20, como sempre foi;
  //         fora disso, a grade ocupa de 5 a 20 unidades do mundo e os números da grade mudam);
  //   G   = W·esc, meia largura da grade no mundo.
  const JANELA_MAX = 1e9, LIMITE = 1e6;
  let janela = { W: 10, esc: 1, G: 10, escolhido: 10, ampliada: false, foraDeAlcance: false };
  function escalaDaJanela(W) { return W < 5 ? 5 / W : (W > 20 ? 20 / W : 1); }
  function pontosDaJanela() {
    const f = [];
    const add = v => { if (isFinite(v)) f.push(Math.abs(v)); };
    if (state.mode === 'linear') {
      state.linear.lines.filter(l => l.show).forEach(l => add(l.b));
      state.linear.points.forEach(p => { add(p.x); add(p.z); });
    } else if (state.mode === 'quad') {
      state.quad.parabolas.filter(p => p.show).forEach(p => {
        add(p.c);
        const v = parabolaVertex(p);
        // vértice que abre para longe da origem (a > 0 com k > 0, ou a < 0 com k < 0): 25% a mais
        // de folga, para a alça da abertura caber entre o vértice e a borda
        if (v) { add(v.h); add(v.k * (p.a * v.k > 0 ? 1.25 : 1)); computeRoots(p).forEach(add); }
      });
      state.quad.points.forEach(p => { add(p.x); add(p.z); });
    }
    return f;
  }
  function calcularJanela() {
    const W0 = state.range;
    const pts = pontosDaJanela();
    const dentro = pts.filter(v => v <= JANELA_MAX);
    const need = dentro.length ? Math.max(...dentro) : 0;
    const W = need > W0 * (1 + 1e-9) ? Math.min(janelaBonita(need * 1.15), JANELA_MAX) : W0;
    const esc = escalaDaJanela(W);
    return { W, esc, G: W * esc, escolhido: W0, ampliada: W !== W0, foraDeAlcance: dentro.length < pts.length };
  }
  // Passos que acompanham a janela: com W de 5 a 20, os de sempre (pontos de 0,5 em 0,5, alça da
  // inclinação em x = 1); fora disso, proporcionais a W.
  function janelaPadrao() { return janela.W >= 5 && janela.W <= 20; }
  function passoPonto() { return janelaPadrao() ? 0.5 : passoBonito(janela.W > 20 ? janela.W / 40 : janela.W / 10); }
  function unidadeAlca() { return janelaPadrao() ? 1 : passoBonito(janela.W > 20 ? janela.W / 10 : janela.W / 5); }
  // x da alça de inclinação (x = u, y = a·u + b): a alça tem de ficar dentro da janela também em
  // retas íngremes ou com b grande. Primeiro x = u0 (1 na janela de sempre); se ela sair, x = −u0;
  // se ainda sair, um u menor do lado em que a reta volta para o centro.
  function alcaReta(line) {
    const W = janela.W, u0 = unidadeAlca(), a = line.a, b = line.b, lim = 0.9 * W;
    if (Math.abs(a * u0 + b) <= lim) return u0;
    if (Math.abs(-a * u0 + b) <= lim) return -u0;
    const s = a * b > 0 ? -1 : 1;
    return s * passoBonitoAbaixo(Math.min(u0, 0.8 * W / Math.abs(a)));
  }
  // Alça da abertura em x = h + u (y = k + a·u²): u diminui até a alça caber acima (a > 0) ou
  // abaixo (a < 0) do vértice; fica à esquerda do vértice quando à direita ela sairia da janela.
  function alcaParabola(p) {
    const W = janela.W, u0 = unidadeAlca(), v = parabolaVertex(p);
    if (!v) return u0;
    const aa = Math.abs(p.a);
    const folga = p.a > 0 ? 0.92 * W - v.k : v.k + 0.92 * W; // até a borda, do lado em que a parábola abre
    let m = u0;
    if (aa * m * m > folga) m = Math.min(u0, passoBonitoAbaixo(Math.sqrt((folga > 0.05 * W ? folga : 0.8 * W) / aa)));
    return v.h + m <= 0.92 * W ? m : -m;
  }

  // ---------------- Global drag bookkeeping (mirrors the geometry lab's approach) ----------------
  // Alças "pontuais" (userData.pointLike) são escolhidas pela distância NA TELA até o centro —
  // assim o alvo de toque tem pelo menos ~60 px de diâmetro no celular sem aumentar o desenho.
  let vertexMeshes = [];   // draggable handles: line a/b handles + free points + puzzle pieces...
  let figureBodyMeshes = []; // whole-plane drag targets (not really used here, kept for symmetry)

  function addPointHandle(group, pos, userData, priority, extraPx) {
    const hit = new THREE.Mesh(GEO.hit, HIT_MAT);
    hit.position.set(pos.x, pos.y, pos.z);
    Object.assign(hit.userData, userData, { pointLike: true, priority: priority || 0, extraPx: extraPx || 0 });
    group.add(hit);
    vertexMeshes.push(hit);
    return hit;
  }

  // ---------------- Build the grid + axes ----------------
  // A plain, undecorated floor for the algebra-expressions tab — that tab isn't about plotting
  // coordinates, so numbered axis ticks running through the bars/tiles would be more confusing
  // than helpful. Just a soft tabletop for everything to sit on.
  function buildPlainFloor(size) {
    const group = new THREE.Group();
    group.userData.vistas = SO_3D; // de frente, o tampo fica de perfil: só uma linha atravessando as barras
    const bgGeo = new THREE.PlaneGeometry(size, size);
    const bgMat = new THREE.MeshStandardMaterial({ color: 0x0d2a52, transparent: true, opacity: 0.35, side: THREE.DoubleSide, roughness: 0.9 });
    const bg = new THREE.Mesh(bgGeo, bgMat);
    bg.rotation.x = -Math.PI / 2;
    bg.position.y = -0.05;
    group.add(bg);
    // Todas as linhas têm o mesmo comprimento: uma malha instanciada (1 chamada de desenho).
    const coords = [];
    for (let i = -size / 2; i <= size / 2; i += 1) coords.push(i);
    group.add(makeGridLines(coords, size, 0.006, COLORS.grid, -0.03));
    return group;
  }

  // Linhas da grade (paralelas a X e a Z) como InstancedMesh de cilindros iguais.
  function makeGridLines(coords, length, radius, color, y) {
    const geo = new THREE.CylinderGeometry(radius, radius, length, 6, 1);
    const mesh = new THREE.InstancedMesh(geo, stdMat(color), coords.length * 2);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
    const alongZ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2);
    const alongX = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI / 2);
    coords.forEach((c, i) => {
      mesh.setMatrixAt(2 * i, m.compose(pos.set(c, y, 0), q.copy(alongZ), one));
      mesh.setMatrixAt(2 * i + 1, m.compose(pos.set(0, y, c), q.copy(alongX), one));
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.frustumCulled = false; // a esfera de recorte é a de uma linha só; as instâncias vão além
    return mesh;
  }

  // Visibilidade por vista: userData.vistas = lista de estados em que o objeto aparece
  // ('3d', 'front', 'top'). Sem a lista, aparece sempre.
  const SO_3D = ['3d', 'top'], SO_FRENTE = ['front'];

  // Linhas da grade no plano XY (z fixo), 1 px de espessura em qualquer zoom: na vista de frente
  // os cilindros finos da grade do chão ficariam com menos de 1 px e sumiriam.
  function makeGridLinesXY(coords, lo, hi, color, z) {
    const pts = [];
    coords.forEach(c => { pts.push(lo, c, z, hi, c, z, c, lo, z, c, hi, z); });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color }));
  }
  // Rótulo "ancorado": a posição final é âncora + meio rótulo na direção de align (−1, 0 ou 1),
  // recalculada quando o rótulo é ampliado na vista 2D — assim ele nunca invade o eixo.
  function anchorLabel(sprite, x, y, z, ax, ay, az) {
    sprite.userData.anchor = new THREE.Vector3(x, y, z);
    sprite.userData.align = [ax, ay, az || 0];
    placeAnchored(sprite);
    return sprite;
  }
  function placeAnchored(sp) {
    const a = sp.userData.anchor, al = sp.userData.align, b = spriteBoost, hw = sp.userData.bw * b / 2, hh = sp.userData.bh * b / 2;
    sp.position.set(a.x + al[0] * hw, a.y + al[1] * hh, a.z + al[2] * hh);
  }

  // Passos da grade para a janela W (unidades do gráfico): linhas finas a cada g, fortes a cada
  // `forte` e números a cada L. Com W de 5 a 20: g = 1, fortes de 5 em 5 e números de 1, 2 ou 5
  // (como antes); fora disso, a mesma ideia na série 1–2–5 (…, 0,5, 1, 2, 5, 10, 20, 50, 100…).
  function passosDaGrade(W) {
    const g = (W >= 5 && W <= 20) ? 1 : passoBonito(W / 20);
    const forte = mantissa(g) === 5 ? 2 * g : 5 * g;
    let L = passoBonito(W / 6);
    if (L < g) L = g;
    return { g, forte, L };
  }
  function multiplosAte(W, passo) {
    const out = [], n = Math.floor(W / passo + 1e-9);
    for (let i = -n; i <= n; i++) out.push(Lab.arred(i * passo, 9));
    return out;
  }

  function buildGrid(jan) {
    const group = new THREE.Group();
    const W = jan.W, e = jan.esc, R = jan.G; // R: meia largura da grade no mundo
    const { g, forte, L } = passosDaGrade(W);
    // Vista 3D: o chão (plano X-Z, como um tampo de mesa) com a grade — nunca se move, só a
    // câmera anda em volta dele. Na vista de frente ele fica de perfil, então dá lugar à grade
    // quadrada do próprio plano do gráfico (logo abaixo).
    const floor = new THREE.Group();
    floor.userData.vistas = SO_3D;
    group.add(floor);
    const bgGeo = new THREE.PlaneGeometry(R * 2 + 2, R * 2 + 2);
    const bgMat = new THREE.MeshStandardMaterial({ color: 0x0d2a52, transparent: true, opacity: 0.35, side: THREE.DoubleSide, roughness: 0.9 });
    const bg = new THREE.Mesh(bgGeo, bgMat);
    bg.rotation.x = -Math.PI / 2;
    bg.position.y = -0.05;
    floor.add(bg);

    // Linhas da grade a cada g (mais fortes a cada `forte`), em X e em Z: no máximo 41 de cada.
    // Every line shares one of two geometries (minor/major) and one material each.
    const minor = [], major = [];
    multiplosAte(W, g).forEach(v => {
      const ehForte = Math.abs(v / forte - Math.round(v / forte)) < 1e-6;
      (ehForte ? major : minor).push(v * e);
    });
    floor.add(makeGridLines(minor, 2 * R, 0.008, COLORS.grid, 0));
    floor.add(makeGridLines(major, 2 * R, 0.018, 0x3a5a94, 0));

    // Vista de frente (2D): fundo e grade quadrada no plano do gráfico (z = 0), atrás das retas.
    const front = new THREE.Group();
    front.userData.vistas = SO_FRENTE;
    group.add(front);
    const fbg = new THREE.Mesh(new THREE.PlaneGeometry(R * 2 + 2, R * 2 + 2),
      new THREE.MeshBasicMaterial({ color: 0x0e2650, transparent: true, opacity: 0.55, depthWrite: false }));
    fbg.position.z = -0.12;
    front.add(fbg);
    front.add(makeGridLinesXY(minor, -R, R, 0x2f4c7c, -0.06));
    front.add(makeGridLinesXY(major, -R, R, 0x5677b3, -0.05));

    // X axis (horizontal, on the floor) and Y axis (vertical, standing up from the floor) — bold.
    group.add(makeEdgeCylinder({ x: -R - 0.6, y: 0.01, z: 0 }, { x: R + 0.6, y: 0.01, z: 0 }, 0.045, COLORS.axis));
    group.add(makeEdgeCylinder({ x: 0, y: -R - 0.6, z: 0 }, { x: 0, y: R + 0.6, z: 0 }, 0.045, COLORS.axis));

    const arrowGeo = new THREE.ConeGeometry(0.16, 0.42, 12);
    const arrowX = new THREE.Mesh(arrowGeo, stdMat(COLORS.axis));
    arrowX.position.set(R + 0.75, 0.01, 0);
    arrowX.rotation.z = -Math.PI / 2;
    group.add(arrowX);
    const arrowY = new THREE.Mesh(arrowGeo, stdMat(COLORS.axis));
    arrowY.position.set(0, R + 0.75, 0);
    group.add(arrowY); // cones already point +Y by default — no rotation needed

    // Axis labels
    const xLabel = makeTextSprite('x', { color: '#0a1c3a', bg: '#d8dee9', fontSize: 40, scale: 0.5, pinned: true });
    anchorLabel(xLabel, R + 1.0, 0.05, 0.3, 1, 0);
    group.add(xLabel);
    const yLabel = makeTextSprite('y', { color: '#0a1c3a', bg: '#d8dee9', fontSize: 40, scale: 0.5, pinned: true });
    anchorLabel(yLabel, 0, R + 1.0, 0.3, 0, 1);
    group.add(yLabel);

    // Tick number labels — bigger, solid white background, black text, so they read clearly from
    // across the room even while the camera is orbiting around the scene. Números brasileiros nos
    // múltiplos de L (1.000, 0,05…); números longos encolhem um pouco para não se encostarem.
    const casasL = casasSeguras(L, 9);
    const tick = txt => makeTextSprite(txt, { color: '#000000', bg: '#ffffff', fontSize: 44, bold: true, scale: txt.length > 6 ? 0.56 * Math.max(0.6, 6 / txt.length) : 0.56, pinned: true });
    multiplosAte(W, L).forEach(v => {
      if (v === 0) return;
      const txt = fmtE(v, casasL);
      const i = v * e;
      const lx = tick(txt);
      lx.position.set(i, 0.04, 0.75);
      floor.add(lx);
      const ly = tick(txt);
      ly.position.set(-0.75, i, 0);
      floor.add(ly);
      // De frente: números do eixo x logo abaixo do eixo, os do eixo y logo à esquerda.
      front.add(anchorLabel(tick(txt), i, -0.16, 0.3, 0, -1));
      front.add(anchorLabel(tick(txt), -0.16, i, 0.3, -1, 0));
    });
    const origin = tick('0');
    origin.position.set(-0.6, 0.04, 0.6);
    floor.add(origin);
    front.add(anchorLabel(tick('0'), -0.16, -0.16, 0.3, -1, -1));

    return group;
  }

  // ---------------- Build a single line ----------------
  // Posições em unidades do gráfico; no mundo, cada uma vezes janela.esc (ver "Janela dos eixos").
  function buildLineGroup(line, range, isSelected) {
    const group = new THREE.Group();
    const R = range, e = janela.esc;
    if (line.show) {
      // Só o trecho com |y| ≤ R + 2 (dentro da grade, 2 unidades do mundo de folga), para a reta
      // não sumir muito além dos eixos.
      const yMax = R + 2 / e;
      let x1 = -R, x2 = R;
      if (Math.abs(line.a) > 1e-12) {
        const xa = (yMax - line.b) / line.a, xb = (-yMax - line.b) / line.a;
        x1 = Math.max(x1, Math.min(xa, xb)); x2 = Math.min(x2, Math.max(xa, xb));
      }
      if (x2 > x1 && Math.abs(line.a * x1 + line.b) <= yMax * (1 + 1e-9) + 1e-9) {
        const y1 = line.a * x1 + line.b, y2 = line.a * x2 + line.b;
        // Thicker line, sitting a touch in front of the grid (small +z) so it never z-fights with it.
        group.add(makeEdgeCylinder({ x: x1 * e, y: y1 * e, z: 0.03 }, { x: x2 * e, y: y2 * e, z: 0.03 }, isSelected ? 0.09 : 0.065, line.color));
      }

      if (line.showLabel) {
        const eqText = eqLinha(line.a, line.b);
        const lx = Math.min(R * 0.7, R - 1 / e);
        const ly = line.a * lx + line.b;
        if (Math.abs(ly) <= R + 2 / e) {
          const lbl = makeTextSprite(eqText, { color: textoSobre(line.color), bg: colorToRgba(line.color, 0.92), fontSize: 30, scale: 0.42 });
          lbl.position.set(lx * e, ly * e, 0.5);
          group.add(lbl);
        }
      }

      if (line.showHandles) {
        // Alça da inclinação em x = u (u = 1 na janela de sempre; ver alcaReta): y = a·u + b.
        const u = (dragMode === 'lineHandle' && dragLineId === line.id && dragU) ? dragU : alcaReta(line);
        line.alcaU = u;
        const p0 = { x: 0, y: line.b * e, z: 0.08 };
        const p1 = { x: u * e, y: (line.a * u + line.b) * e, z: 0.08 };
        const mat = stdMat(line.color, { emissive: 0x111111, emissiveIntensity: 0.3 });
        [ [p0, 0], [p1, 1] ].forEach(([pos, idx]) => {
          const sph = new THREE.Mesh(GEO.handle, mat);
          sph.position.set(pos.x, pos.y, pos.z);
          group.add(sph);
          addPointHandle(group, pos, { isLineHandle: true, lineId: line.id, handleIndex: idx }, 1);
        });
      }
    }
    return group;
  }

  function colorToRgba(hex, alpha) {
    const r = (hex >> 16) & 255, g = (hex >> 8) & 255, b = hex & 255;
    return `rgba(${r},${g},${b},${alpha})`;
  }
  function colorToHexString(hex) {
    return '#' + hex.toString(16).padStart(6, '0');
  }

  // ---------------- Intersections between lines ----------------
  // Classifica cada par de retas: concorrentes (1 ponto em comum), paralelas distintas (nenhum)
  // ou coincidentes (a mesma reta: infinitos pontos). Os coeficientes são quantizados (a com
  // 1 casa, b com 1–3), então a comparação com 1e-9 é exata.
  function classifyPair(l1, l2) {
    if (Math.abs(l1.a - l2.a) < 1e-9) {
      return Math.abs(l1.b - l2.b) < 1e-9 ? { kind: 'coincidentes' } : { kind: 'paralelas' };
    }
    const x = (l2.b - l1.b) / (l1.a - l2.a);
    return { kind: 'concorrentes', x, y: l1.a * x + l1.b };
  }
  function computeIntersections(lines, range) {
    const pts = [];
    for (let i = 0; i < lines.length; i++) {
      for (let j = i + 1; j < lines.length; j++) {
        const c = classifyPair(lines[i], lines[j]);
        if (c.kind === 'concorrentes' && Math.abs(c.x) <= range + 1e-6 && Math.abs(c.y) <= range + 1e-6) {
          pts.push({ x: c.x, y: c.y });
        }
      }
    }
    return pts;
  }

  function buildIntersectionsGroup(range) {
    const group = new THREE.Group();
    const e = janela.esc;
    const visible = state.linear.lines.filter(l => l.show);
    const pts = computeIntersections(visible, range);
    const mat = stdMat(0xffffff, { emissive: 0x333333, emissiveIntensity: 0.4 });
    pts.forEach(pt => {
      const sph = new THREE.Mesh(GEO.marker, mat);
      sph.position.set(pt.x * e, pt.y * e, 0.12);
      group.add(sph);
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.36, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
      ring.position.set(pt.x * e, pt.y * e, 0.11);
      group.add(ring);
      const lbl = makeTextSprite(pontoAprox(pt.x, pt.y, 2), { color: '#3a2900', bg: '#ffc72c', fontSize: 30, scale: 0.4 });
      lbl.position.set(pt.x * e, pt.y * e - 0.55, 0.5);
      group.add(lbl);
    });
    return group;
  }

  // ---------------- Build free points + verification ----------------
  // Pontos arrastados encaixam na grade de 0,5 em 0,5: o que aparece na tela é exatamente o
  // valor usado na verificação.
  const POINT_STEP = 0.5;
  function snapStep(v, step) { return Lab.arred(Math.round(v / step) * step, 6); }

  function buildPointsGroup(range) {
    const group = new THREE.Group();
    const mat = stdMat(COLORS.point, { emissive: 0x4a3a00, emissiveIntensity: 0.35 });
    const e = janela.esc;
    state.linear.points.forEach(pt => {
      const sph = new THREE.Mesh(GEO.point, mat);
      sph.position.set(pt.x * e, pt.z * e, 0.09);
      group.add(sph);
      addPointHandle(group, { x: pt.x * e, y: pt.z * e, z: 0.09 }, { isFreePoint: true, pointId: pt.id }, 2); // por cima da alça da reta

      const lbl = makeTextSprite(Lab.ponto(pt.x, pt.z, 6), { color: '#4a3a00', bg: '#ffd93d', fontSize: 26, bold: false, scale: 0.34 });
      lbl.position.set(pt.x * e, pt.z * e + 0.5, 0.5);
      group.add(lbl);
    });
    return group;
  }

  // Comparação exata (tolerância só para o erro de ponto flutuante): os coeficientes e as
  // coordenadas guardados são os mesmos que aparecem na tela.
  function pointBelongsToLine(pt, line) {
    const expected = line.a * pt.x + line.b;
    return Math.abs(expected - pt.z) <= 1e-9;
  }

  // ---------------- Build a single parabola ----------------
  function buildParabolaGroup(parab, range, isSelected) {
    const group = new THREE.Group();
    const R = range, e = janela.esc;
    if (parab.show) {
      // Uma única malha-tubo (moldura fixa no plano XY: não torce no vértice) — antes eram
      // 100 cilindros + 99 esferas por parábola, refeitos a cada movimento do dedo.
      // A curva é amostrada no MUNDO (x e y vezes esc): o número de pontos não cresce com a janela.
      const tubeRadius = isSelected ? 0.09 : 0.065;
      const curveMat = stdMat(parab.color);
      const f = x => parab.a * x * x + parab.b * x + parab.c;
      const df = x => 2 * parab.a * x + parab.b;
      sampleCurve(X => f(X / e) * e, X => df(X / e), R * e, (R + 2 / e) * e, 0.03).forEach(run => group.add(makePlanarTube(run, tubeRadius, curveMat)));

      const isLinear = Math.abs(parab.a) < 1e-12;
      const vtx = parabolaVertex(parab);

      if (parab.showLabel) {
        const eqText = eqQuad(parab.a, parab.b, parab.c);
        const lx = Math.min(R * 0.6, R - 1.5 / e);
        const ly = f(lx);
        if (Math.abs(ly) <= R + 3 / e) {
          const lbl = makeTextSprite(eqText, { color: textoSobre(parab.color), bg: colorToRgba(parab.color, 0.92), fontSize: 28, scale: 0.4 });
          lbl.position.set(lx * e, ly * e, 0.55);
          group.add(lbl);
        }
      }

      if (isLinear) {
        const warn = makeTextSprite('a = 0: não é função do 2º grau (o gráfico é uma reta)', { color: '#5a0f00', bg: '#ff8a65', fontSize: 28, scale: 0.4 });
        warn.position.set(0, Math.min(R * e - 1, 6), 0.6);
        group.add(warn);
      }

      if (vtx && parab.showVertex && Math.abs(vtx.h) <= R && Math.abs(vtx.k) <= R) {
        const vSph = new THREE.Mesh(GEO.point, stdMat(0x3ecf8e, { emissive: 0x0d3a1c, emissiveIntensity: 0.4 }));
        vSph.position.set(vtx.h * e, vtx.k * e, 0.1);
        group.add(vSph);
        const vLbl = makeTextSprite('Vértice ' + pontoAprox(vtx.h, vtx.k, 2), { color: '#0d3a1c', bg: '#3ecf8e', fontSize: 26, bold: false, scale: 0.34 });
        vLbl.position.set(vtx.h * e, vtx.k * e - 0.55, 0.55);
        group.add(vLbl);
      }

      if (parab.showRoots) {
        const roots = computeRoots(parab);
        const rootMat = stdMat(0xff5a36, { emissive: 0x5a1400, emissiveIntensity: 0.45 });
        roots.forEach((rx, i) => {
          if (Math.abs(rx) > R) return;
          // Bright orange-red, on purpose — a plain white marker sitting right on the (also
          // white) x-axis was nearly invisible, which is why roots looked like they weren't
          // showing up at all.
          const rSph = new THREE.Mesh(GEO.root, rootMat);
          rSph.position.set(rx * e, 0, 0.14);
          group.add(rSph);
          const rLbl = makeTextSprite('x = ' + aprox(rx, 2), { color: '#3a0e00', bg: '#ff5a36', fontSize: 26, bold: true, scale: 0.34 });
          rLbl.position.set(rx * e, -0.6, 0.6);
          group.add(rLbl);

          // Draggable — slide a root left/right along the x-axis and b, c recompute so the
          // parabola still opens the same way (a stays put) and the OTHER root stays exactly
          // where it was (or, starting from a double root, "splits" away from it).
          // Com a = 0 não há fatoração a(x − r1)(x − r2): a raiz não é arrastável.
          if (!isLinear) {
            const otherRoot = roots.length === 2 ? roots[1 - i] : rx;
            addPointHandle(group, { x: rx * e, y: 0, z: 0.14 }, { isRootHandle: true, parabolaId: parab.id, otherRoot }, 0);
          }
        });
      }

      if (vtx && parab.showHandles) {
        const { h, k } = vtx;
        // Alça da abertura em x = h + u (u = 1 na janela de sempre; ver alcaParabola): y = k + a·u².
        const u = (dragMode === 'parabolaHandle' && dragLineId === parab.id && dragU) ? dragU : alcaParabola(parab);
        parab.alcaU = u;
        const shapeX = h + u;
        const shapeY = parab.a * u * u + k;
        const handles = [ [{ x: h * e, y: k * e, z: 0.12 }, 0], [{ x: shapeX * e, y: shapeY * e, z: 0.12 }, 1] ];
        const mat = stdMat(parab.color, { emissive: 0x111111, emissiveIntensity: 0.3 });
        handles.forEach(([pos, idx]) => {
          const sph = new THREE.Mesh(GEO.handle, mat);
          sph.position.set(pos.x, pos.y, pos.z);
          group.add(sph);
          // O vértice tem prioridade sobre uma raiz dupla no mesmo lugar (y = x²).
          addPointHandle(group, pos, { isParabolaHandle: true, parabolaId: parab.id, handleIndex: idx }, idx === 0 ? 3 : 1);
        });
      }
    }
    return group;
  }

  function buildQuadPointsGroup(range) {
    const group = new THREE.Group();
    const mat = stdMat(COLORS.point, { emissive: 0x4a3a00, emissiveIntensity: 0.35 });
    const e = janela.esc;
    state.quad.points.forEach(pt => {
      const sph = new THREE.Mesh(GEO.point, mat);
      sph.position.set(pt.x * e, pt.z * e, 0.09);
      group.add(sph);
      addPointHandle(group, { x: pt.x * e, y: pt.z * e, z: 0.09 }, { isQuadPoint: true, pointId: pt.id }, 1);

      const lbl = makeTextSprite(Lab.ponto(pt.x, pt.z, 6), { color: '#4a3a00', bg: '#ffd93d', fontSize: 26, bold: false, scale: 0.34 });
      lbl.position.set(pt.x * e, pt.z * e + 0.5, 0.5);
      group.add(lbl);
    });
    return group;
  }

  function pointBelongsToParabola(pt, parab) {
    const expected = parab.a * pt.x * pt.x + parab.b * pt.x + parab.c;
    return Math.abs(expected - pt.z) <= 1e-9;
  }

  // ================= Expressões Algébricas =================

  // ---- Valor Numérico: substitution shown as three term-bars plus a total bar ----
  // Com os passos dos controles (a, b, c, x de 0,5 em 0,5) cada termo é múltiplo de 0,125:
  // 3 casas decimais mostram tudo exatamente, e os termos exibidos sempre somam o total exibido.
  // Fase 4b: com valores digitados (até 6 casas), cada número aparece com as casas que tem (até 6);
  // se algum termo tiver mais casas do que isso, a linha da conta começa com "≈" em vez de "=".
  const VALOR_CASAS = 3;
  function valorTermos(a, b, c, x) {
    const t1 = a * x * x, t2 = b * x, t3 = c;
    return { t1, t2, t3, total: t1 + t2 + t3 };
  }
  function valorNum(v) { return fmtE(v, casasSeguras(v, Math.max(VALOR_CASAS, 6))); }
  function valorExato(a, b, c, x) {
    const t = valorTermos(a, b, c, x);
    return [t.t1, t.t2, t.t3, t.total].every(v => exato(v, casasSeguras(v, 6)));
  }
  // "1·(−2)² + 2·(−2) + 3": só os termos que aparecem na expressão (coeficiente ≠ 0).
  function valorSubstituicao(a, b, c, x) {
    const parts = [];
    if (a !== 0) parts.push({ neg: a < 0, txt: `${num(Math.abs(a))}·${parN(x)}²` });
    if (b !== 0) parts.push({ neg: b < 0, txt: `${num(Math.abs(b))}·${parN(x)}` });
    if (c !== 0) parts.push({ neg: c < 0, txt: num(Math.abs(c)) });
    return juntarParcelas(parts);
  }
  function valorParcelas(a, b, c, x) {
    const { t1, t2, t3 } = valorTermos(a, b, c, x);
    const parts = [];
    if (a !== 0) parts.push({ neg: t1 < 0, txt: valorNum(Math.abs(t1)) });
    if (b !== 0) parts.push({ neg: t2 < 0, txt: valorNum(Math.abs(t2)) });
    if (c !== 0) parts.push({ neg: t3 < 0, txt: valorNum(Math.abs(t3)) });
    return juntarParcelas(parts);
  }
  function juntarParcelas(parts) {
    if (!parts.length) return '0';
    return parts.map((p, i) => i === 0 ? (p.neg ? MENOS : '') + p.txt : (p.neg ? ' ' + MENOS + ' ' : ' + ') + p.txt).join('');
  }

  function buildValorNumericoGroup() {
    const group = new THREE.Group();
    const { a, b, c, x } = state.expr.valor;
    const { t1, t2, t3, total } = valorTermos(a, b, c, x);
    // Escala das barras: 0,35 por unidade, reduzida só quando o maior valor passaria de ~7 de
    // altura (senão a barra sai da tela em valores como 6·6² = 216).
    const maxAbs = Math.max(Math.abs(t1), Math.abs(t2), Math.abs(t3), Math.abs(total), 1e-9);
    const scale = Math.min(0.35, 7 / maxAbs);
    const barSize = 1.6;
    const spacing = 2.6;
    const startX = -spacing * 1.5;
    const px = parN(x);
    const ig = valorExato(a, b, c, x) ? '=' : '≈';

    const terms = [
      { label: `a·x² = ${num(a)}·${px}²`, value: t1, color: 0x4fc3f7 },
      { label: `b·x = ${num(b)}·${px}`, value: t2, color: 0xf0891c },
      { label: `c = ${num(c)}`, value: t3, color: 0x3ecf8e },
      { label: `Total`, value: total, color: 0xffc72c }
    ];

    terms.forEach((t, i) => {
      const h = Math.max(Math.abs(t.value) * scale, 0.08);
      const isTotal = i === 3;
      const box = new THREE.Mesh(new THREE.BoxGeometry(isTotal ? barSize * 1.2 : barSize, h, isTotal ? barSize * 1.2 : barSize), stdMat(t.color));
      const posX = startX + i * spacing;
      const y = t.value >= 0 ? h / 2 : -h / 2;
      box.position.set(posX, y, 0);
      group.add(box);

      const outline = new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), new THREE.LineBasicMaterial({ color: 0x0a1c3a, transparent: true, opacity: 0.35 }));
      outline.position.copy(box.position);
      group.add(outline);

      const topY = (t.value >= 0 ? y + h / 2 : 0) + 0.5;
      const lbl = makeTextSprite(`${t.label}`, { color: textoSobre(t.color), bg: colorToRgba(t.color, 0.92), fontSize: isTotal ? 30 : 26, bold: isTotal, scale: isTotal ? 0.42 : 0.36 });
      lbl.position.set(posX, topY, 0);
      group.add(lbl);
      // Valor em texto escuro sobre creme (as cores claras como texto ficavam ilegíveis).
      const valLbl = makeTextSprite(`${exato(t.value, casasSeguras(t.value, 6)) ? '=' : '≈'} ${valorNum(t.value)}`, { color: '#0a1c3a', bg: 'rgba(253,249,241,0.95)', fontSize: 26, bold: true, scale: 0.34 });
      valLbl.position.set(posX, topY + 0.55, 0);
      group.add(valLbl);
    });

    // floor-level reference line under everything
    group.add(makeEdgeCylinder({ x: startX - 1.2, y: 0.01, z: 0 }, { x: startX + spacing * 3 + 1.2, y: 0.01, z: 0 }, 0.03, 0x8fa8d6));

    updateValorStats(a, b, c, x, t1, t2, t3, total);
    const expr = poly([[a, 'x²'], [b, 'x'], [c, '']]);
    updateShapeNameBanner(`${expr}, com x = ${num(x)}  →  ${ig === '≈' ? '≈ ' : ''}${valorNum(total)}`);
    return group;
  }

  function updateValorStats(a, b, c, x, t1, t2, t3, total) {
    const expr = poly([[a, 'x²'], [b, 'x'], [c, '']]);
    const ig = valorExato(a, b, c, x) ? '=' : '≈';
    document.getElementById('valorStatExpr').textContent = expr;
    document.getElementById('valorStatX').textContent = num(x);
    document.getElementById('valorStatT1').textContent = numAprox(t1);
    document.getElementById('valorStatT2').textContent = numAprox(t2);
    document.getElementById('valorStatT3').textContent = numAprox(t3);
    document.getElementById('valorStatTotal').textContent = numAprox(total);
    document.getElementById('valorFormulaBox').innerHTML =
      `${expr}, com x = ${num(x)}<br>` +
      `= ${valorSubstituicao(a, b, c, x)}<br>` +
      `${ig} ${valorParcelas(a, b, c, x)}<br>` +
      `<b style="color:#3ecf8e;">${ig} ${valorNum(total)}</b>` +
      (ig === '≈' ? '<br><span style="color:var(--ink-soft);">(≈: os números têm mais de 6 casas decimais; mostro até 6.)</span>' : '');
  }

  // ---- Fatoração: classic algebra-tiles rectangle for x² + bx + c = (x+p)(x+q) ----
  // ---- Step-by-step reasoning for factoring x² + bx + c ----
  function integerDivisorPairs(cInt) {
    const pairs = [];
    const absC = Math.abs(cInt);
    if (absC === 0) return pairs;
    // Até √|c| basta (cada par aparece com o menor divisor primeiro): com |c| = 1.000.000 são
    // 1.000 passos, não 1 milhão. A ordem dos pares é a mesma de antes.
    for (let d = 1; d * d <= absC; d++) {
      if (absC % d !== 0) continue;
      const d2 = absC / d;
      if (cInt > 0) { pairs.push([d, d2]); pairs.push([-d, -d2]); }
      else { pairs.push([d, -d2]); pairs.push([-d, d2]); }
    }
    const seen = new Set(), unique = [];
    pairs.forEach(([x, y]) => {
      const key = [x, y].slice().sort((a, b) => a - b).join(',');
      if (!seen.has(key)) { seen.add(key); unique.push([x, y]); }
    });
    return unique;
  }

  // Analisa x² + bx + c (b, c inteiros). Raízes inteiras ⇔ Δ é quadrado perfeito (com b e c
  // inteiros, Δ quadrado perfeito tem a mesma paridade de b, então (−b ± √Δ)/2 é inteiro).
  function analisarTrinomio(b, c) {
    const delta = b * b - 4 * c;
    if (delta < 0) return { tipo: 'sem-raiz', delta };
    const r = Math.round(Math.sqrt(delta));
    if (r * r !== delta) {
      const sq = Math.sqrt(delta);
      return { tipo: 'irracional', delta, r1: (-b - sq) / 2, r2: (-b + sq) / 2 };
    }
    // raízes −p e −q; o de menor valor absoluto primeiro: (x − 2)(x − 3), (x − 2)(x + 3)
    let p = (b - r) / 2, q = (b + r) / 2;
    if (Math.abs(p) > Math.abs(q)) { const t = p; p = q; q = t; }
    return { tipo: 'inteiro', delta, p, q };
  }
  const FAT_MAX = 8; // |p|, |q| até 8 cabem na mesa com peças legíveis

  function buildFactoringStepsHTML(b, c, p, q) {
    const par = Lab.par;
    let html = '';
    html += `<div class="fat-step"><span class="fat-step-num">1</span> Identificar os coeficientes: <b>a = 1, b = ${fmtE(b)}, c = ${fmtE(c)}</b></div>`;
    html += `<div class="fat-step"><span class="fat-step-num">2</span> Procurar dois números <b>p</b> e <b>q</b> tais que:<br>&nbsp;&nbsp;p + q = b = <b>${fmtE(b)}</b> &nbsp;e&nbsp; p × q = c = <b>${fmtE(c)}</b></div>`;
    if (c === 0) {
      html += `<div class="fat-step"><span class="fat-step-num">3</span> Como c = 0, um dos números é 0: <b>p = 0</b> e <b>q = ${fmtE(b)}</b> (é o mesmo que colocar x em evidência).</div>`;
    } else {
      const pairs = integerDivisorPairs(c);
      const correctKey = [p, q].slice().sort((a, b2) => a - b2).join(',');
      let shown = pairs.filter(([x, y]) => [x, y].slice().sort((a, b2) => a - b2).join(',') === correctKey);
      const others = pairs.filter(([x, y]) => [x, y].slice().sort((a, b2) => a - b2).join(',') !== correctKey).slice(0, 5);
      shown = shown.concat(others);
      const rows = shown.map(([x, y]) => {
        const sum = x + y;
        const match = sum === b;
        return `<div class="fat-pair${match ? ' fat-pair-match' : ''}">${par(x)} × ${par(y)} = ${fmtE(x * y)} &nbsp;→&nbsp; ${par(x)} + ${par(y)} = ${fmtE(sum)}${match ? ' ✓' : ''}</div>`;
      }).join('');
      html += `<div class="fat-step"><span class="fat-step-num">3</span> Testar pares de fatores de c = ${fmtE(c)}:${rows}</div>`;
    }
    html += `<div class="fat-step"><span class="fat-step-num">4</span> O par que funciona: <b style="color:#3ecf8e;">p = ${fmtE(p)}, q = ${fmtE(q)}</b></div>`;
    const fat = formaFatorada(p, q);
    html += `<div class="fat-step"><span class="fat-step-num">5</span> Escrever a fatoração:<br>` +
      `<b style="color:var(--yellow); font-size:13.5px;">${trinomio(b, c)} = ${fat}</b></div>`;
    // Conferência expandindo (com p e q inteiros, é exata).
    const prodTxt = p === q && p !== 0 ? `${binomio(p)}${binomio(q)}` : fat;
    html += `<div class="fat-step"><span class="fat-step-num">6</span> Conferir expandindo:<br>` +
      `${prodTxt} = ${poly([[1, 'x²'], [p + q, 'x'], [p * q, '']])} ` +
      `<span style="color:#3ecf8e;">✓ igual ao trinômio original</span></div>`;
    return html;
  }

  // ================= Generic drag-and-assemble puzzle system =================
  // Shared by Fatoração (trinomial tiles) and Produtos Notáveis (binomial square/cube) — pieces
  // start scattered, the student drags each one by hand, and it snaps into place once close
  // enough to its correct spot. A faint outline at every target shows where things go.
  // Peças com o mesmo rótulo e as mesmas medidas são intercambiáveis (podem ocupar o lugar uma
  // da outra, girando 90° se preciso); toque duplo numa peça solta a gira.
  const PUZZLE_SNAP_TOL = 0.75;

  function makePuzzlePiece(id, w, h, d, color, label, target, extra) {
    return Object.assign({ id, w, h, d, color, label, target: { ...target, w, d }, current: { x: 0, y: h / 2, z: 0 }, placed: false }, extra || {});
  }

  function puzzleBounds(pieces, useCurrent) {
    const min = new THREE.Vector3(Infinity, 0, Infinity), max = new THREE.Vector3(-Infinity, 0, -Infinity);
    pieces.forEach(p => {
      const c = useCurrent ? p.current : p.target;
      const w = useCurrent ? p.w : p.target.w, d = useCurrent ? p.d : p.target.d;
      min.x = Math.min(min.x, c.x - w / 2); max.x = Math.max(max.x, c.x + w / 2);
      min.z = Math.min(min.z, c.z - d / 2); max.z = Math.max(max.z, c.z + d / 2);
      max.y = Math.max(max.y, c.y + p.h / 2);
    });
    return { min, max };
  }

  // Espalha as peças numa área AO LADO do encaixe (à esquerda em tela larga, à frente/abaixo em
  // tela em pé), e não mais em x = −13, fora da vista.
  function scatterPieces(pieces) {
    const tb = puzzleBounds(pieces, false);
    const n = pieces.length;
    const portrait = camera.aspect < 1;
    const cols = portrait ? Math.min(n, Math.max(2, Math.ceil(Math.sqrt(n)))) : Math.ceil(Math.sqrt(n));
    const rows = Math.ceil(n / cols);
    // Space cells by the largest piece involved (plus a margin) — a fixed spacing was too tight
    // for the bigger tiles (like the x² piece) and left them overlapping right out of the gate.
    const maxDim = Math.max(...pieces.map(p => Math.max(p.w, p.d)), 1);
    const spacing = maxDim + 0.9;
    const gap = 1.6;
    let x0, z0;
    if (portrait) {
      x0 = (tb.min.x + tb.max.x) / 2 - (cols - 1) * spacing / 2;
      z0 = tb.max.z + gap + spacing / 2;
    } else {
      x0 = tb.min.x - gap - spacing / 2 - (cols - 1) * spacing;
      z0 = (tb.min.z + tb.max.z) / 2 - (rows - 1) * spacing / 2;
    }
    const order = pieces.map((p, i) => i).sort(() => Math.random() - 0.5);
    order.forEach((pi, i) => {
      const p = pieces[pi];
      const row = Math.floor(i / cols), col = i % cols;
      p.w = p.target.w; p.d = p.target.d;
      p.current.x = x0 + col * spacing + (Math.random() - 0.5) * 0.4;
      p.current.y = p.h / 2;
      p.current.z = z0 + row * spacing + (Math.random() - 0.5) * 0.4;
      p.placed = false;
    });
  }

  function solvePieces(pieces) {
    // Peças empilháveis: as que já estão no lugar mantêm a ordem; as outras entram por cima.
    pieces.forEach(p => { if (p.stack && !p.placed) p.placedSeq = ++placedSeqCounter; });
    pieces.forEach(p => { p.placed = true; });
    restackPieces(pieces);
    pieces.forEach(p => { p.current = { x: p.target.x, y: p.target.y, z: p.target.z }; p.w = p.target.w; p.d = p.target.d; });
  }

  // Peças "empilháveis" (mesma base, uma sobre a outra, como as 2 camadas de (a+b)(a−b)²): a ordem
  // das camadas é a ordem em que o aluno as encaixa — qualquer uma pode ir embaixo, e a caixa
  // continua (a−b) × (a−b) × (a+b). As que faltam aparecem como contorno logo acima.
  let placedSeqCounter = 0;
  function restackPieces(pieces) {
    const st = pieces.filter(p => p.stack);
    if (!st.length) return;
    const placed = st.filter(p => p.placed).sort((p, q) => p.placedSeq - q.placedSeq);
    const free = st.filter(p => !p.placed).sort((p, q) => p.stackIdx - q.stackIdx);
    let y = 0;
    placed.concat(free).forEach(p => {
      p.target.y = y + p.h / 2; y += p.h;
      if (p.placed) p.current.y = p.target.y;
    });
  }

  function countPlaced(pieces) { return pieces.filter(p => p.placed).length; }

  function sameShape(piece, tgt, h) {
    if (Math.abs(piece.h - h) > 1e-6) return false;
    return (Math.abs(piece.w - tgt.w) < 1e-6 && Math.abs(piece.d - tgt.d) < 1e-6) ||
           (Math.abs(piece.w - tgt.d) < 1e-6 && Math.abs(piece.d - tgt.w) < 1e-6);
  }
  // Alvo livre onde a peça encaixa (entre os equivalentes: mesmo rótulo e medidas), ou null.
  // Encaixa se (1) o centro da peça está a até PUZZLE_SNAP_TOL do centro do alvo (no chão), ou,
  // quando há o raio do ponteiro (ray), se (2) o dedo/mouse está sobre o contorno do alvo: na base
  // ou no topo dele, ou atravessando a caixa do alvo. O caso (2) resolve as peças altas dos
  // produtos cúbicos: quem arrasta pelo topo de uma peça de altura 3 mira o contorno com o
  // ponteiro, e o pé da peça fica longe do contorno por causa da perspectiva.
  const PUZZLE_AIM_MARGIN = 0.3;
  let puzzleSnapHint = null; // { target, y }: onde a peça arrastada encaixaria agora
  let puzzleDragRay = null;  // último raio do ponteiro durante o arraste de uma peça
  let pieceNote = null;      // aviso curto no letreiro (ex.: peça de base quadrada girada)
  const _snapPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), _snapPt = new THREE.Vector3();
  const _snapBox = new THREE.Box3(), _snapC = new THREE.Vector3();
  function findSnapTarget(pieces, piece, ray) {
    let best = null, bestScore = Infinity;
    pieces.forEach(o => {
      if (o.label !== piece.label || (o !== piece && o.placed) || !sameShape(piece, o.target, o.h)) return;
      const t = o.target, m = PUZZLE_AIM_MARGIN;
      let score = Math.hypot(piece.current.x - t.x, piece.current.z - t.z);
      let ok = score <= PUZZLE_SNAP_TOL;
      if (ray) {
        // Alturas onde o contorno pode estar: a do alvo e, numa pilha, a próxima camada livre
        // (assim qualquer peça da pilha pode ir embaixo).
        const ys = [t.y];
        if (o.stack) {
          const base = pieces.filter(q => q.stack === o.stack && q.placed && q !== piece).reduce((acc, q) => acc + q.h, 0);
          ys.push(base + o.h / 2);
        }
        ys.forEach(ty => {
          [ty - o.h / 2, ty + o.h / 2].forEach(py => {
            _snapPlane.constant = -py;
            if (!ray.intersectPlane(_snapPlane, _snapPt)) return;
            if (Math.abs(_snapPt.x - t.x) <= t.w / 2 + m && Math.abs(_snapPt.z - t.z) <= t.d / 2 + m) {
              ok = true; score = Math.min(score, Math.hypot(_snapPt.x - t.x, _snapPt.z - t.z));
            }
          });
          _snapC.set(t.x, ty, t.z);
          _snapBox.min.set(t.x - t.w / 2 - m, ty - o.h / 2 - m, t.z - t.d / 2 - m);
          _snapBox.max.set(t.x + t.w / 2 + m, ty + o.h / 2 + m, t.z + t.d / 2 + m);
          if (ray.intersectsBox(_snapBox)) { ok = true; score = Math.min(score, ray.distanceToPoint(_snapC)); }
        });
      }
      if (ok && score < bestScore) { bestScore = score; best = o; }
    });
    return best;
  }
  // Encaixa a peça no alvo livre mais próximo entre os equivalentes (mesmo rótulo e medidas).
  function trySnapPiece(pieces, piece, ray) {
    const best = findSnapTarget(pieces, piece, ray);
    if (!best) return false;
    if (best !== piece) { const t = piece.target; piece.target = best.target; best.target = t; }
    if (!piece.placed) piece.placedSeq = ++placedSeqCounter;
    piece.placed = true;
    restackPieces(pieces);
    piece.current = { x: piece.target.x, y: piece.target.y, z: piece.target.z };
    piece.w = piece.target.w; piece.d = piece.target.d;
    return true;
  }

  function renderPuzzlePieces(group, pieces, puzzleKind, flatten3DGhosts) {
    // Faint ghost hints at every target position. For genuinely-3D puzzles (any piece noticeably
    // taller than it sits above the floor), the ghost is flattened to just its floor footprint —
    // dragging only ever moves a piece across the floor (x, z), so a ghost drawn up at its true,
    // elevated height would visually sit somewhere the piece could never actually be dragged to,
    // which made aiming for it impossible. The flat tile puzzles don't have this problem (their
    // pieces barely lift off the floor at all), so their ghosts stay as full outlines.
    // Alvos no alto (a camada de cima de um sólido) ganham também o contorno inteiro na altura
    // certa: dá para mirar nele com o dedo/mouse (findSnapTarget aceita o ponteiro sobre o
    // contorno). Durante o arraste, o contorno onde a peça vai encaixar fica verde e mais forte.
    puzzleSpinGroups = [];
    pieces.forEach(piece => {
      if (piece.placed) return;
      const t = piece.target;
      if (puzzleSnapHint && t === puzzleSnapHint.target) {
        const hy = puzzleSnapHint.y;
        const hl = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(t.w + 0.04, piece.h + 0.04, t.d + 0.04)),
          new THREE.LineBasicMaterial({ color: 0x3ecf8e })
        );
        hl.position.set(t.x, hy, t.z);
        group.add(hl);
        const foot = new THREE.Mesh(new THREE.BoxGeometry(t.w, 0.05, t.d),
          new THREE.MeshBasicMaterial({ color: 0x3ecf8e, transparent: true, opacity: 0.35 }));
        foot.position.set(t.x, Math.max(0.03, hy - piece.h / 2 + 0.03), t.z);
        group.add(foot);
        return;
      }
      if (flatten3DGhosts) {
        const base = t.y - piece.h / 2;
        const outline = new THREE.LineSegments(
          new THREE.EdgesGeometry(base > 0.01 ? new THREE.BoxGeometry(t.w, piece.h, t.d) : new THREE.BoxGeometry(t.w, 0.06, t.d)),
          new THREE.LineBasicMaterial({ color: piece.color, transparent: true, opacity: 0.55 })
        );
        outline.position.set(t.x, base > 0.01 ? t.y : 0.03, t.z);
        group.add(outline);
      } else {
        const outline = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(t.w, piece.h, t.d)),
          new THREE.LineBasicMaterial({ color: piece.color, transparent: true, opacity: 0.4 })
        );
        outline.position.set(t.x, t.y, t.z);
        group.add(outline);
      }
    });
    const pad = Lab.toque ? 0.45 : 0.15;
    pieces.forEach(piece => {
      const mat = piece.negativo
        ? stdMat(piece.color, { roughness: 1, metalness: 0, transparent: true, opacity: 0.88 })
        : stdMat(piece.color, { roughness: 1, metalness: 0 });
      // Bloco + arestas num grupo próprio: o toque duplo o faz girar 90° numa animação curta.
      const pg = new THREE.Group();
      pg.position.set(piece.current.x, piece.current.y, piece.current.z);
      group.add(pg);
      const box = new THREE.Mesh(new THREE.BoxGeometry(piece.w, piece.h, piece.d), mat);
      pg.add(box);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry),
        new THREE.LineBasicMaterial({ color: piece.placed ? 0x3ecf8e : (piece.negativo ? 0xffd0cc : 0x0a1c3a), transparent: !piece.placed, opacity: piece.placed ? 1 : 0.5 }));
      pg.add(edges);
      if (piece.spinStart !== undefined) { pg.rotation.y = spinAngle(piece, performance.now()); puzzleSpinGroups.push({ pg, piece }); }
      const hit = new THREE.Mesh(new THREE.BoxGeometry(piece.w + pad, piece.h + pad, piece.d + pad), HIT_MAT);
      hit.position.copy(pg.position);
      hit.userData.isPuzzlePiece = true;
      hit.userData.puzzleKind = puzzleKind;
      hit.userData.pieceId = piece.id;
      group.add(hit);
      vertexMeshes.push(hit);

      // Sitting right on the top face (a tiny 0.05 lift to avoid z-fighting) instead of floating
      // above it, and noticeably bigger — this is what "the term written on the block" should
      // actually look like, rather than a small tag hovering over it.
      const lbl = makeTextSprite(piece.label, piece.negativo
        ? { color: '#ffffff', bg: 'rgba(160,30,24,0.95)', fontSize: 38, bold: true, scale: 0.5 }
        : { color: '#0a1c3a', bg: 'rgba(253,249,241,0.95)', fontSize: 38, bold: true, scale: 0.5 });
      lbl.position.set(pg.position.x, pg.position.y + piece.h / 2 + 0.05, pg.position.z);
      group.add(lbl);
    });
  }

  // Giro animado do toque duplo: de 90° até 0° em PIECE_SPIN_MS (a peça já está com largura e
  // profundidade trocadas; a animação mostra a volta). spinStart < 0: começa no próximo quadro.
  const PIECE_SPIN_MS = 360;
  let puzzleSpinGroups = [];
  function spinAngle(piece, now) {
    if (piece.spinStart === undefined) return 0;
    if (piece.spinStart < 0) return Math.PI / 2;
    const t = Math.min(1, (now - piece.spinStart) / PIECE_SPIN_MS);
    return Math.PI / 2 * Math.pow(1 - t, 3);
  }
  // Avança a animação; devolve true enquanto alguma peça ainda gira.
  function stepPieceSpins(now) {
    puzzleSpinGroups = puzzleSpinGroups.filter(({ pg, piece }) => {
      if (piece.spinStart === undefined) { pg.rotation.y = 0; return false; }
      if (piece.spinStart < 0) piece.spinStart = now;
      if (now - piece.spinStart >= PIECE_SPIN_MS) { pg.rotation.y = 0; delete piece.spinStart; return false; }
      pg.rotation.y = spinAngle(piece, now);
      return true;
    });
    return puzzleSpinGroups.length > 0;
  }

  // Contorno amarelo de um retângulo no chão + rótulos dos lados (ex.: "x + 2" e "x − 3").
  function addResultOutline(group, x0, x1, z0, z1, y, labelX, labelZ, color) {
    const col = color || 0xffd93d;
    const pts = [[x0, z0], [x1, z0], [x1, z1], [x0, z1], [x0, z0]];
    for (let i = 0; i < 4; i++) {
      group.add(makeEdgeCylinder({ x: pts[i][0], y, z: pts[i][1] }, { x: pts[i + 1][0], y, z: pts[i + 1][1] }, 0.045, col));
    }
    if (labelX) {
      const l = makeTextSprite(labelX, { color: '#3a2900', bg: '#ffd93d', fontSize: 32, scale: 0.42 });
      group.add(anchorLabel(l, (x0 + x1) / 2, y + 0.3, z1 + 0.42, 0, 0, 1));
    }
    if (labelZ) {
      const l = makeTextSprite(labelZ, { color: '#3a2900', bg: '#ffd93d', fontSize: 32, scale: 0.42 });
      group.add(anchorLabel(l, x1 + 0.25, y + 0.3, (z0 + z1) / 2, 1, 0, 0));
    }
  }

  function getPiecesForPuzzle(kind) {
    if (kind === 'fatoracao') return state.expr.fatoracao.pieces;
    if (kind === 'notavel') return state.expr.notaveis.pieces[state.expr.notaveis.mode] || null;
    return null;
  }

  // Peças de (x + p)(x + q) como ÁREA: largura x + p (eixo X), profundidade x + q (eixo Z).
  // Termo positivo = peça que acrescenta área; termo negativo = peça VERMELHA "a retirar", que
  // fica por cima exatamente do pedaço que ela tira. Onde duas retiradas se cruzam, o mesmo
  // pedaço foi tirado duas vezes, por isso volta uma peça verde +pq por cima. O que fica à vista
  // sem vermelho é exatamente o retângulo (x + p)(x + q).
  // x não é inteiro (4,3 ou mais) para a tira "3x" nunca parecer igual ao quadrado x².
  function fatoracaoGeometria(p, q) {
    const maxNeg = Math.max(0, -Math.min(p, 0), -Math.min(q, 0));
    const X = Math.max(4.3, maxNeg + 1.3);
    const extX = X + Math.max(p, 0), extZ = X + Math.max(q, 0);
    const S = 7 / Math.max(extX, extZ);
    return { X, S };
  }
  function generateFatoracaoPieces(p, q) {
    const { X, S } = fatoracaoGeometria(p, q);
    // Peças positivas: espessura 0,5 no chão. Peças "a retirar" (e a devolução +pq quando p e q
    // são negativos): placas finas empilhadas por cima do pedaço que tiram/devolvem.
    const H = 0.5, HF = 0.16;
    const COL_X2 = 0xc084fc, COL_X = 0xf0891c, COL_UNIT = 0x3ecf8e, COL_NEG = 0xe0483e;
    const ip = p > 0 ? [X, X + p] : [X + p, X];   // faixa de x ocupada pela tira p
    const iq = q > 0 ? [X, X + q] : [X + q, X];   // faixa de z ocupada pela tira q
    const pieces = [];
    const piece = (id, x0, x1, z0, z1, bottom, h, color, label, neg) => {
      const w = (x1 - x0) * S, d = (z1 - z0) * S;
      pieces.push(makePuzzlePiece(id, w, h, d, color, label,
        { x: (x0 + x1) / 2 * S, y: bottom + h / 2, z: (z0 + z1) / 2 * S }, { negativo: !!neg }));
    };
    const termoX = v => (v < 0 ? MENOS : '') + (Math.abs(v) === 1 ? '' : fmtE(Math.abs(v))) + 'x';
    piece('x2', 0, X, 0, X, 0, H, COL_X2, 'x²', false);
    if (p !== 0) piece('px', ip[0], ip[1], 0, X, p > 0 ? 0 : H, p > 0 ? H : HF, p > 0 ? COL_X : COL_NEG, termoX(p), p < 0);
    if (q !== 0) piece('qx', 0, X, iq[0], iq[1], q > 0 ? 0 : (p < 0 ? H + HF : H), q > 0 ? H : HF, q > 0 ? COL_X : COL_NEG, termoX(q), q < 0);
    if (p !== 0 && q !== 0) {
      const pq = p * q;
      const lbl = (pq < 0 ? MENOS : '+') + fmtE(Math.abs(pq));
      if (p > 0 && q > 0) piece('pq', ip[0], ip[1], iq[0], iq[1], 0, H, COL_UNIT, lbl, false);
      else if (p < 0 && q < 0) piece('pq', ip[0], ip[1], iq[0], iq[1], H + 2 * HF, HF, COL_UNIT, lbl, false); // devolve o que foi tirado 2 vezes
      else piece('pq', ip[0], ip[1], iq[0], iq[1], H, HF, COL_NEG, lbl, true); // tira de cima da tira positiva
    }
    scatterPieces(pieces);
    pieces.geo = { X, S, p, q };
    return pieces;
  }

  function fatoracaoVisaoGeral(b, c) {
    const an = analisarTrinomio(b, c);
    document.getElementById('fatStatTrinomio').textContent = trinomio(b, c);
    document.getElementById('fatStatDelta').textContent = fmtE(an.delta);
    return an;
  }

  function buildFatoracaoGroup() {
    const group = new THREE.Group();
    const { b, c } = state.expr.fatoracao;
    const an = fatoracaoVisaoGeral(b, c);
    const tri = trinomio(b, c);
    const fatSucc = document.getElementById('fatSuccessMsg');
    fatSucc.classList.add('hidden');

    const semBlocos = (msgCena, msgBanner, statFat, html) => {
      document.getElementById('fatStatFactored').textContent = statFat;
      document.getElementById('fatStatProgress').textContent = '—';
      document.getElementById('fatFormulaBox').innerHTML = html +
        `<br><br>Toque em <b>🎲 Gerar trinômio fatorável</b> para sortear um trinômio com raízes inteiras.`;
      const lbl = makeTextSprite(msgCena, { color: '#5a0f00', bg: '#ff8a65', fontSize: 32, scale: 0.5 });
      lbl.position.set(0, 2, 0);
      group.add(lbl);
      updateShapeNameBanner(msgBanner);
      state.expr.fatoracao.pieces = null;
      return group;
    };

    if (an.tipo === 'sem-raiz') {
      return semBlocos('Δ < 0 — sem fatoração real', `${tri} — sem fatoração real`, 'não fatora em fatores reais',
        `Δ = b² − 4c = ${fmtE(an.delta)} &lt; 0 — esse trinômio não se escreve como (x + p)(x + q) com p e q reais.`);
    }
    if (an.tipo === 'irracional') {
      return semBlocos('Raízes não inteiras — não dá para montar com blocos', `${tri} — raízes não inteiras`, 'não fatora com números inteiros',
        `Δ = b² − 4c = ${fmtE(an.delta)}, que não é quadrado perfeito: as raízes são x = (${fmtE(-b)} ± √${fmtE(an.delta)}) ÷ 2, ` +
        `isto é, x ≈ ${fmtE(an.r1, 2)} e x ≈ ${fmtE(an.r2, 2)}.<br>` +
        `<b>As raízes não são inteiras, então não dá para montar com blocos inteiros.</b>`);
    }

    const { p, q } = an;
    const fat = formaFatorada(p, q);
    document.getElementById('fatStatFactored').textContent = fat;
    const steps = buildFactoringStepsHTML(b, c, p, q);

    if (Math.abs(p) > FAT_MAX || Math.abs(q) > FAT_MAX) {
      document.getElementById('fatStatProgress').textContent = '—';
      document.getElementById('fatFormulaBox').innerHTML = steps +
        `<div class="fat-step">Os números ${fmtE(p)} e ${fmtE(q)} são grandes demais para as peças caberem na mesa — a fatoração acima continua valendo.</div>`;
      const lbl = makeTextSprite(`${tri} = ${fat}`, { color: '#3a2900', bg: '#ffd93d', fontSize: 34, scale: 0.55 });
      lbl.position.set(0, 2, 0);
      group.add(lbl);
      updateShapeNameBanner(`${tri} = ${fat}`);
      state.expr.fatoracao.pieces = null;
      return group;
    }

    const temNeg = p < 0 || q < 0;
    document.getElementById('fatFormulaBox').innerHTML = steps + (temNeg
      ? `<div class="fat-step"><b>Como ler as peças:</b> as <b style="color:#ff8f87;">vermelhas (−)</b> são retiradas e ficam por cima do pedaço que tiram. ` +
        (p < 0 && q < 0 ? `Onde as duas vermelhas se cruzam, o mesmo pedaço foi tirado duas vezes — por isso a peça verde ${fmtE(p * q)} volta por cima. ` : '') +
        `O que sobra à vista, sem vermelho, é o retângulo ${fat}.</div>`
      : `<div class="fat-step"><b>Como ler as peças:</b> juntas, elas formam um retângulo de lados ${binomio(p)} e ${binomio(q)}: a área dele é ${tri}.</div>`);

    let fresh = false;
    if (!state.expr.fatoracao.pieces) {
      state.expr.fatoracao.pieces = generateFatoracaoPieces(p, q);
      fresh = true;
    }
    const pieces = state.expr.fatoracao.pieces;
    renderPuzzlePieces(group, pieces, 'fatoracao');

    const placed = countPlaced(pieces);
    document.getElementById('fatStatProgress').textContent = `${placed} / ${pieces.length}`;
    if (placed === pieces.length) {
      fatSucc.classList.remove('hidden');
      fatSucc.textContent = `✓ Montado! ${tri} = ${fat}`;
      const { X, S } = pieces.geo;
      const topY = Math.max(...pieces.map(pc => pc.target.y + pc.h / 2)) + 0.02;
      const lado = v => v === 0 ? 'x' : `x ${v < 0 ? MENOS : '+'} ${fmtE(Math.abs(v))}`;
      addResultOutline(group, 0, (X + p) * S, 0, (X + q) * S, topY, lado(p), lado(q));
    }
    if (fresh) frameCurrentPuzzle(pieces);

    updateShapeNameBanner(pieceNote && pieceNote.kind === 'fatoracao' ? pieceNote.text : `Arraste as peças: ${tri} = ${fat}`);
    return group;
  }

  // Enquadra a câmera no encaixe + peças espalhadas (mantendo a direção de olhar do usuário).
  function frameCurrentPuzzle(pieces, extraBox) {
    const a = puzzleBounds(pieces, false), b2 = puzzleBounds(pieces, true);
    const min = a.min.clone().min(b2.min), max = a.max.clone().max(b2.max);
    if (extraBox) { min.min(extraBox.min); max.max(extraBox.max); }
    const center = new THREE.Vector3().addVectors(min, max).multiplyScalar(0.5);
    center.y = max.y * 0.35;
    const radius = 0.5 * Math.hypot(max.x - min.x, max.z - min.z, max.y * 0.8) * 0.82 + 0.6;
    pendingFraming = { center, radius };
  }

  // ---- Produtos Notáveis: 7 modes, all built from the same drag-and-assemble mechanic ----
  const NOTAVEL_DEFS = {
    qsoma: { title: 'Quadrado da soma', expr: '(a + b)²', kind: '2d', needsDiff: false },
    qdif: { title: 'Quadrado da diferença', expr: '(a − b)²', kind: '2d', needsDiff: true },
    sxd: { title: 'Produto da soma pela diferença', expr: '(a + b)(a − b)', kind: '2d', needsDiff: true },
    csoma: { title: 'Cubo da soma', expr: '(a + b)³', kind: '3d', needsDiff: false },
    cdif: { title: 'Cubo da diferença', expr: '(a − b)³', kind: '3d', needsDiff: true },
    dqs: { title: '(a − b)(a + b)²', expr: '(a − b)(a + b)²', kind: '3d', needsDiff: true },
    sqd: { title: '(a + b)(a − b)²', expr: '(a + b)(a − b)²', kind: '3d', needsDiff: true }
  };

  const COL_A2 = 0xe0483e, COL_B2 = 0x3ecf8e, COL_AB = 0xffc72c;
  const COL_A3 = 0xe0483e, COL_A2B = 0xf0891c, COL_AB2 = 0xc084fc, COL_B3 = 0x3ecf8e;

  // (a+b)² — the big (a+b)×(a+b) square, split into a², two ab rectangles, and b².
  function genQuadradoSoma(a, b) {
    const H = 0.5;
    const pieces = [
      makePuzzlePiece('a2', a, H, a, COL_A2, 'a²', { x: a / 2, y: H / 2, z: a / 2 }),
      makePuzzlePiece('ab1', b, H, a, COL_AB, 'ab', { x: a + b / 2, y: H / 2, z: a / 2 }),
      makePuzzlePiece('ab2', a, H, b, COL_AB, 'ab', { x: a / 2, y: H / 2, z: a + b / 2 }),
      makePuzzlePiece('b2', b, H, b, COL_B2, 'b²', { x: a + b / 2, y: H / 2, z: a + b / 2 })
    ];
    scatterPieces(pieces);
    return pieces;
  }

  // (a−b)² — same 4-piece pattern, but this time they assemble into the big a×a square, and the
  // (a−b)² piece is just one of the four (the "leftover" corner once you've set aside 2·b(a−b)
  // and b²) — the classic way to show (a−b)² = a² − 2ab + b² without ever subtracting anything.
  function genQuadradoDiferenca(a, b) {
    const H = 0.5, d = a - b;
    const pieces = [
      makePuzzlePiece('diff2', d, H, d, COL_A2, '(a−b)²', { x: d / 2, y: H / 2, z: d / 2 }),
      makePuzzlePiece('ab1', b, H, d, COL_AB, '(a−b)b', { x: d + b / 2, y: H / 2, z: d / 2 }),
      makePuzzlePiece('ab2', d, H, b, COL_AB, '(a−b)b', { x: d / 2, y: H / 2, z: d + b / 2 }),
      makePuzzlePiece('b2', b, H, b, COL_B2, 'b²', { x: d + b / 2, y: H / 2, z: d + b / 2 })
    ];
    scatterPieces(pieces);
    return pieces;
  }

  // (a+b)(a−b) — 2 peças: a·(a−b) e b·(a−b). Elas começam formando a² − b² (o quadrado a×a sem o
  // canto b×b, desenhado ao lado) e o aluno as rearruma no retângulo (a + b) × (a − b).
  function genSomaPorDiferenca(a, b) {
    const H = 0.5, d = a - b;
    const pieces = [
      makePuzzlePiece('pA', a, H, d, COL_A2, 'a(a−b)', { x: a / 2, y: H / 2, z: d / 2 }),
      makePuzzlePiece('pB', b, H, d, COL_AB, 'b(a−b)', { x: a + b / 2, y: H / 2, z: d / 2 })
    ];
    placeSxdInL(pieces, a, b);
    return pieces;
  }
  // Posição da figura a² − b² de referência (à esquerda do encaixe, ou abaixo em tela em pé).
  function sxdRefOrigin(a, b) {
    return camera.aspect < 1 ? { x: 0, z: (a - b) + 2 } : { x: -(a + 2), z: 0 };
  }
  function placeSxdInL(pieces, a, b) {
    const d = a - b, o = sxdRefOrigin(a, b);
    const [pA, pB] = pieces;
    // pA = a × (a−b): faixa de baixo do quadrado a×a. pB = (a−b) × b, girada: faixa de cima à esquerda.
    pA.w = a; pA.d = d; pA.current = { x: o.x + a / 2, y: pA.h / 2, z: o.z + a - d / 2 };
    pB.w = d; pB.d = b; pB.current = { x: o.x + d / 2, y: pB.h / 2, z: o.z + b / 2 };
    pA.placed = pB.placed = false;
  }
  function buildSxdReference(group, a, b) {
    const o = sxdRefOrigin(a, b);
    const y = 0.02;
    // Quadrado a × a (contorno) e o canto b × b retirado (vermelho translúcido).
    const pts = [[0, 0], [a, 0], [a, a], [0, a], [0, 0]];
    for (let i = 0; i < 4; i++) {
      group.add(makeEdgeCylinder({ x: o.x + pts[i][0], y, z: o.z + pts[i][1] }, { x: o.x + pts[i + 1][0], y, z: o.z + pts[i + 1][1] }, 0.03, 0xd8dee9));
    }
    const corner = new THREE.Mesh(new THREE.BoxGeometry(b, 0.04, b), new THREE.MeshStandardMaterial({ color: 0xe0483e, transparent: true, opacity: 0.45 }));
    corner.position.set(o.x + (a - b) + b / 2, y, o.z + b / 2);
    group.add(corner);
    const lc = makeTextSprite('−b² (retirado)', { color: '#ffffff', bg: 'rgba(160,30,24,0.95)', fontSize: 28, scale: 0.36 });
    lc.position.set(o.x + (a - b) + b / 2, 0.45, o.z + b / 2);
    group.add(lc);
    const lt = makeTextSprite('a² − b²', { color: '#3a2900', bg: '#ffd93d', fontSize: 34, scale: 0.46 });
    lt.position.set(o.x + a / 2, 0.5, o.z - 0.7);
    group.add(lt);
    return { min: new THREE.Vector3(o.x, 0, o.z - 1), max: new THREE.Vector3(o.x + a, 1, o.z + a) };
  }

  // (a+b)³ — the classic 8-octant cube, side (a+b).
  function genCuboSoma(a, b) {
    return genCubeOctants({ a, b });
  }

  // (a−b)³ — same 8-octant idea, but the whole thing assembles into the big a×a×a cube, and
  // (a−b)³ is the single "all-(a−b)" octant, exactly mirroring how (a−b)² is one piece of the
  // bigger a×a square above.
  function genCuboDiferenca(a, b) {
    return genCubeOctants({ c: a - b, b }, 'c');
  }

  // Shared octant generator: dims is either {a,b} or {c,b} (c standing in for a−b); axisKey picks
  // which symbol represents the "first" value for cube-vs-cube-diff labeling.
  function genCubeOctants(dims, firstKey) {
    const keys = Object.keys(dims); // ['a','b'] or ['c','b']
    const first = firstKey || keys[0];
    const second = keys.find(k => k !== first);
    const firstLabel = first === 'c' ? '(a−b)' : first;
    const pieces = [];
    let idx = 0;
    const opts = [first, second];
    opts.forEach(sx => opts.forEach(sy => opts.forEach(sz => {
      const w = dims[sx], h = dims[sy], d = dims[sz];
      const x0 = sx === first ? 0 : dims[first], y0 = sy === first ? 0 : dims[first], z0 = sz === first ? 0 : dims[first];
      const countFirst = [sx, sy, sz].filter(s => s === first).length;
      let label, color;
      if (countFirst === 3) { label = `${firstLabel}³`; color = COL_A3; }
      else if (countFirst === 2) { label = `${firstLabel}²${second}`; color = COL_A2B; }
      else if (countFirst === 1) { label = `${firstLabel}${second}²`; color = COL_AB2; }
      else { label = `${second}³`; color = COL_B3; }
      pieces.push(makePuzzlePiece('cube' + (idx++), w, h, d, color, label, { x: x0 + w / 2, y: y0 + h / 2, z: z0 + d / 2 }));
    })));
    scatterPieces(pieces);
    return pieces;
  }

  // The two mixed cubic products don't reduce to a clean "just add positive blocks" picture the
  // way the pure sum/difference ones do — they mix a plus and a minus term. So, same trick as
  // (a−b)² and (a−b)³ above: build a BIGGER, fully-positive box, and show the notable product as
  // a highlighted subset of its 8 pieces (gold) rather than the whole thing (muted blue-gray).
  const COL_TARGET = 0xffd93d, COL_EXTRA = 0x6c85ad;

  // (a−b)(a+b)² — bigger box is a × (a+b) × (a+b) (extrude the (a+b)² footprint by the full
  // height a). Split that height into (a−b) [gold, the target] and b [muted, the leftover]: the
  // four (a−b)-tall slices are exactly a²(a−b), ab(a−b) ×2 and b²(a−b), which together are
  // (a−b)(a+b)² = a³+a²b−ab²−b³.
  function genDQS(a, b) {
    const d = a - b;
    const foot = [
      { x0: 0, x1: a, z0: 0, z1: a, label: 'a²' },
      { x0: a, x1: a + b, z0: 0, z1: a, label: 'ab' },
      { x0: 0, x1: a, z0: a, z1: a + b, label: 'ab' },
      { x0: a, x1: a + b, z0: a, z1: a + b, label: 'b²' }
    ];
    const pieces = [];
    let idx = 0;
    foot.forEach(f => {
      const w = f.x1 - f.x0, dep = f.z1 - f.z0;
      pieces.push(makePuzzlePiece('dqs' + (idx++), w, d, dep, COL_TARGET, `${f.label}(a−b)`, { x: (f.x0 + f.x1) / 2, y: d / 2, z: (f.z0 + f.z1) / 2 }));
      pieces.push(makePuzzlePiece('dqs' + (idx++), w, b, dep, COL_EXTRA, `${f.label}b`, { x: (f.x0 + f.x1) / 2, y: d + b / 2, z: (f.z0 + f.z1) / 2 }));
    });
    scatterPieces(pieces);
    return pieces;
  }

  // (a+b)(a−b)² — o sólido é EXATAMENTE (a−b) × (a−b) × (a+b): base quadrada (a−b)², altura a+b,
  // em 2 camadas: a(a−b)² e b(a−b)² (qualquer uma pode ir embaixo: as peças são "empilháveis",
  // veja restackPieces). Tudo entra na soma, sem sobra:
  // a(a−b)² + b(a−b)² = (a+b)(a−b)² = a³ − a²b − ab² + b³.
  function genSQD(a, b) {
    const d = a - b;
    const pieces = [
      makePuzzlePiece('sqd0', d, a, d, COL_A2, 'a(a−b)²', { x: d / 2, y: a / 2, z: d / 2 }, { stack: 'sqd', stackIdx: 0 }),
      makePuzzlePiece('sqd1', d, b, d, COL_AB, 'b(a−b)²', { x: d / 2, y: a + b / 2, z: d / 2 }, { stack: 'sqd', stackIdx: 1 })
    ];
    scatterPieces(pieces);
    return pieces;
  }

  function generatePiecesForNotavel(mode, a, b) {
    switch (mode) {
      case 'qsoma': return genQuadradoSoma(a, b);
      case 'qdif': return genQuadradoDiferenca(a, b);
      case 'sxd': return genSomaPorDiferenca(a, b);
      case 'csoma': return genCuboSoma(a, b);
      case 'cdif': return genCuboDiferenca(a, b);
      case 'dqs': return genDQS(a, b);
      case 'sqd': return genSQD(a, b);
    }
  }

  // Números da conta com as casas que tiverem (até 6; "≈" quando há mais): com a e b inteiros,
  // exatamente o texto de antes.
  function notavelFormulaHTML(mode, a, b) {
    const n = v => numAprox(v);
    const A = num(a), B = num(b);
    const ok = v => `<b style="color:#3ecf8e;">${n(v)}</b>`;
    switch (mode) {
      case 'qsoma': return `(a + b)² = a² + 2ab + b²<br>= ${A}² + 2×${A}×${B} + ${B}²<br>= ${n(a * a)} + ${n(2 * a * b)} + ${n(b * b)} = ${ok((a + b) ** 2)}`;
      case 'qdif': return `(a − b)² = a² − 2ab + b²<br>= ${A}² − 2×${A}×${B} + ${B}²<br>= ${n(a * a)} − ${n(2 * a * b)} + ${n(b * b)} = ${ok((a - b) ** 2)}`;
      case 'sxd': return `(a + b)(a − b) = a(a − b) + b(a − b)<br>= a² − ab + ab − b² = <b>a² − b²</b><br>` +
        `Peças: a(a − b) = ${A}×${n(a - b)} = ${n(a * (a - b))} e b(a − b) = ${B}×${n(a - b)} = ${n(b * (a - b))}; ${n(a * (a - b))} + ${n(b * (a - b))} = ${ok(a * a - b * b)}<br>` +
        `= ${A}² − ${B}² = ${n(a * a)} − ${n(b * b)} = ${ok(a * a - b * b)}<br>` +
        `As duas peças começam formando a² − b² (o quadrado a × a sem o canto b × b). Rearrumadas, formam o retângulo (a + b) × (a − b): a mesma área.`;
      case 'csoma': return `(a + b)³ = a³ + 3a²b + 3ab² + b³<br>= ${n(a ** 3)} + ${n(3 * a * a * b)} + ${n(3 * a * b * b)} + ${n(b ** 3)} = ${ok((a + b) ** 3)}`;
      case 'cdif': return `(a − b)³ = a³ − 3a²b + 3ab² − b³<br>= ${n(a ** 3)} − ${n(3 * a * a * b)} + ${n(3 * a * b * b)} − ${n(b ** 3)} = ${ok((a - b) ** 3)}`;
      case 'dqs': return `(a − b)(a + b)² = a³ + a²b − ab² − b³<br>= ${n(a ** 3)} + ${n(a * a * b)} − ${n(a * b * b)} − ${n(b ** 3)} = ${ok((a - b) * (a + b) ** 2)}<br><span style="color:#ffd93d;">As peças douradas</span> são as que somam o resultado — as azuis fazem parte da caixa maior de apoio (a × (a+b)²), mas não entram na resposta final.`;
      case 'sqd': return `(a + b)(a − b)² = a(a − b)² + b(a − b)²<br>= a³ − a²b − ab² + b³<br>= ${n(a ** 3)} − ${n(a * a * b)} − ${n(a * b * b)} + ${n(b ** 3)} = ${ok((a + b) * (a - b) ** 2)}<br>` +
        `Camadas: a(a − b)² = ${A}×${n(a - b)}² = ${n(a * (a - b) ** 2)} e b(a − b)² = ${B}×${n(a - b)}² = ${n(b * (a - b) ** 2)}; ${n(a * (a - b) ** 2)} + ${n(b * (a - b) ** 2)} = ${ok((a + b) * (a - b) ** 2)}<br>` +
        `As 2 peças formam a caixa (a − b) × (a − b) × (a + b) — todas entram na soma, sem sobra.`;
    }
  }

  function buildNotaveisGroup() {
    const group = new THREE.Group();
    const st = state.expr.notaveis;
    const { a, b, mode } = st;
    const def = NOTAVEL_DEFS[mode];

    document.getElementById('notavelStatsTitle').innerHTML = `<span class="ico">◆</span> ${def.title}`;
    document.getElementById('notavelStatExpr').textContent = def.expr;
    document.getElementById('notavelStatA').textContent = num(a);
    document.getElementById('notavelStatB').textContent = num(b);
    document.getElementById('notavelSuccessMsg').classList.add('hidden');

    if (def.needsDiff && a <= b) {
      document.getElementById('notavelStatProgress').textContent = '—';
      document.getElementById('notavelFormulaBox').innerHTML = `Para ${def.expr}, é preciso que <b>a seja maior que b</b> (senão a−b não é uma medida positiva). Aumente a ou diminua b.`;
      const lbl = makeTextSprite('a precisa ser maior que b', { color: '#5a0f00', bg: '#ff8a65', fontSize: 30, scale: 0.46 });
      lbl.position.set(0, 2, 0);
      group.add(lbl);
      updateShapeNameBanner(`${def.expr} — ajuste a e b (a deve ser maior que b)`);
      return group;
    }

    document.getElementById('notavelFormulaBox').innerHTML = notavelFormulaHTML(mode, a, b);

    // Normalize scale across all 7 modes — without this, a mode whose overall shape naturally
    // spans "a" (like the diff-based ones, embedded in an a×a×a box) renders visibly smaller than
    // one spanning "a+b" (like the sum-based ones) for the exact same a and b, which made it look
    // like blocks were shrinking or growing every time you switched modes. Everything is rescaled
    // here so the assembled shape always spans about the same size on screen; the stats panel and
    // labels still show the true a and b, only the geometry is scaled. Cube-type shapes get a
    // smaller target than flat ones — the extra height dimension already makes them read as
    // noticeably bigger/closer at the same footprint size, so matching footprints alone isn't
    // enough to make them feel the same scale.
    const charSize = (mode === 'qdif' || mode === 'cdif') ? a : (a + b);
    const targetSize = def.kind === '3d' ? 5 : 7;
    const S = targetSize / Math.max(charSize, 0.001);
    let fresh = false;
    if (!st.pieces[mode]) { st.pieces[mode] = generatePiecesForNotavel(mode, a * S, b * S); fresh = true; }
    const pieces = st.pieces[mode];
    let refBox = null;
    if (mode === 'sxd') refBox = buildSxdReference(group, a * S, b * S);
    renderPuzzlePieces(group, pieces, 'notavel', def.kind === '3d');
    const placed = countPlaced(pieces);
    document.getElementById('notavelStatProgress').textContent = `${placed} / ${pieces.length}`;
    if (placed === pieces.length) {
      document.getElementById('notavelSuccessMsg').classList.remove('hidden');
      document.getElementById('notavelSuccessMsg').textContent = mode === 'sxd'
        ? `✓ Montado! (a + b)(a − b) = a² − b² = ${numAprox(a * a - b * b)}`
        : `✓ Montado! ${def.expr}`;
      if (mode === 'sxd') addResultOutline(group, 0, (a + b) * S, 0, (a - b) * S, 0.52, 'a + b', 'a − b');
    }
    if (fresh) frameCurrentPuzzle(pieces, refBox);
    updateShapeNameBanner(pieceNote && pieceNote.kind === 'notavel' ? pieceNote.text
      : `Arraste as ${pieces.length} peças: ${def.expr}` + (mode === 'sxd' ? ' = a² − b²' : ''));
    return group;
  }

  // ================= Proporcionalidade =================
  // Two concrete, animated scenes instead of abstract rectangles — a pole casting a shadow under
  // a fixed sun angle (direct proportion: taller pole, proportionally longer shadow) and a pool
  // with toggleable taps (inverse proportion: more taps open, less time to fill).
  const PROP_SCALE = 0.75; // world units per "meter" for the pole/shadow scene
  const PROP_H_MIN = 1, PROP_H_MAX = 8; // alcance do arraste e do deslizante (a caixa aceita qualquer altura > 0)
  // Fase 4b: com uma construção mais alta que 8 m, a cena inteira (alturas e sombras) encolhe por
  // f = 8 ÷ (altura maior), para caber no mesmo enquadramento; as contas usam as alturas reais.
  // Durante o arraste de uma altura, f fica parado (a alça não foge do dedo).
  function propFator() {
    if (dragPropF !== null) return dragPropF;
    const maxH = Math.max(...state.prop.direta.objects.map(o => Math.max(o.height, o.displayHeight)));
    return Math.min(1, PROP_H_MAX / maxH);
  }
  const OBJ_NOMES = { building: 'Prédio', house1: 'Casa 1', house2: 'Casa 2', tree1: 'Árvore 1', tree2: 'Árvore 2', person: 'Pessoa' };

  // Direção do sol a partir da elevação e do azimute, ambos em graus inteiros (assim o ângulo
  // mostrado é exatamente o usado no cálculo de k).
  function sunFromAngles(elevDeg, azDeg) {
    const e = elevDeg * Math.PI / 180, a = azDeg * Math.PI / 180;
    return { x: Math.sin(a) * Math.cos(e), y: Math.sin(e), z: -Math.cos(a) * Math.cos(e), elev: elevDeg, az: azDeg };
  }
  // Fase 8b: Sombras com referência digitada: o sol na altura em que a sombra é k vezes a altura (k = sombra ÷ poste).
  function sunFromK(k, azDeg) {
    const e = Math.atan(1 / k), a = (azDeg || 0) * Math.PI / 180;
    return { x: Math.sin(a) * Math.cos(e), y: Math.sin(e), z: -Math.cos(a) * Math.cos(e), elev: e * 180 / Math.PI, az: azDeg || 0 };
  }
  function grausTxt(e) { return (exato(e, 0) ? '' : '≈ ') + fmtE(e, exato(e, 0) ? 0 : 1) + '°'; }
  function limparRefSombra() {
    const st = state.prop.direta;
    st.kRef = null; st.ref = null;
    ['propRefPoste', 'propRefSombra'].forEach(id => { const el = document.getElementById(id); if (el) { el.value = ''; el.classList.remove('invalido'); } });
    const av = document.getElementById('propRefAviso'); if (av) { av.textContent = ''; av.classList.add('hidden'); }
  }
  function sunK(sunDir) {
    if (state.prop.direta.kRef !== null && sunDir === state.prop.direta.sunDir) return state.prop.direta.kRef; // exato
    const horizLen = Math.max(Math.sqrt(sunDir.x * sunDir.x + sunDir.z * sunDir.z), 0.001);
    return horizLen / sunDir.y; // shadow length per unit of height, under this sun position
  }

  function buildPropDiretaTableHTML(objects, k) {
    const rows = objects.map(o => {
      const y = o.height * k;
      return `<tr class="${o.id === 'building' ? 'prop-row-current' : ''}"><td class="txt">${OBJ_NOMES[o.id] || o.id}</td>` +
        `<td>${fmtE(o.height, 2)}</td><td>${fmt2(y)}</td><td>${fmt2(k)}</td></tr>`;
    }).join('');
    return `<table class="prop-table"><tr><th>Objeto</th><th>altura x (m)</th><th>sombra y (m)</th><th>y ÷ x</th></tr>${rows}</table>`;
  }
  function fmt2(v) { return Lab.fmt(v, 2); }

  function buildPropInversaTableHTML(k, x) {
    const linhas = [1, 2, 3, 4, 5, 6];
    if (x > 6) linhas.push(x); // torneiras digitadas além das 6 da cena: a linha delas no fim
    const rows = linhas.map(xv => {
      const isCurrent = xv === x;
      return `<tr class="${isCurrent ? 'prop-row-current' : ''}"><td>${fmtE(xv, 0)}</td><td class="txt">${tempoExato(k / xv)}</td><td>${fmtE(k)}</td></tr>`;
    }).join('');
    return `<table class="prop-table"><tr><th>torneiras x</th><th>tempo y</th><th>x × y</th></tr>${rows}</table>`;
  }
  // Minutos da história → "4 min 20 s" (com 1 a 6 torneiras e k inteiro, k ÷ x sempre dá
  // um número inteiro de segundos, porque 60 é múltiplo de 1, 2, 3, 4, 5 e 6).
  function tempoTexto(minutos) {
    const totalS = Math.round(minutos * 60);
    const m = Math.floor(totalS / 60), s = totalS % 60;
    if (m === 0) return `${s} s`;
    return s === 0 ? `${fmtE(m, 0)} min` : `${fmtE(m, 0)} min ${s} s`;
  }
  // Tempo de uma conta (k ÷ x): com "≈" quando não dá um número inteiro de segundos (só acontece
  // com mais de 6 torneiras digitadas, ex.: 12 ÷ 7).
  function tempoExato(minutos) {
    const seg = minutos * 60;
    return (Math.abs(seg - Math.round(seg)) > 1e-6 ? '≈ ' : '') + tempoTexto(minutos);
  }
  function tempoFracao(k, x) {
    const g = Lab.mdc(k, x);
    return x / g === 1 ? `${fmtE(k / g, 0)} min` : `${Lab.fracao(k, x)} min ${Math.abs(k / x * 60 - Math.round(k / x * 60)) > 1e-6 ? '≈' : '='} ${tempoTexto(k / x)}`;
  }

  // ---- Direta: Poste e Sombra (Teorema de Tales) ----
  function buildPropDiretaGroup() {
    const group = new THREE.Group();
    const st = state.prop.direta;
    const S = PROP_SCALE * propFator();
    const sunDir = st.sunDir; // unit vector pointing FROM the ground TOWARD the sun
    const horizLen = Math.max(Math.sqrt(sunDir.x * sunDir.x + sunDir.z * sunDir.z), 0.001);
    const k = sunK(sunDir);
    const elevationDeg = sunDir.elev;
    const azimuthDeg = sunDir.az;
    const shadowMat = stdMat(0x000000, { transparent: true, opacity: 0.72, roughness: 1, metalness: 0 });
    // Unit direction the shadow points in — straight away from the sun's horizontal direction.
    const shDirX = -sunDir.x / horizLen, shDirZ = -sunDir.z / horizLen;
    const shAngle = Math.atan2(shDirX, shDirZ);

    // The sun — draggable to any position in the sky (see the pointerdown/pointermove handlers),
    // no ray line to it anymore, its effect shows entirely through the shadows.
    const D = 9;
    const sunPos = { x: sunDir.x * D, y: sunDir.y * D, z: sunDir.z * D };
    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 20), stdMat(0xffe17d, { emissive: 0xffb400, emissiveIntensity: 0.85 }));
    sun.position.set(sunPos.x, sunPos.y, sunPos.z);
    group.add(sun);
    addPointHandle(group, sunPos, { isSunHandle: true }, 0, 14);
    const angleLbl = makeTextSprite(grausTxt(elevationDeg), { color: '#7a4b00', bg: '#ffe17d', fontSize: 26, bold: true, scale: 0.32 });
    angleLbl.position.set(sunPos.x, sunPos.y + 0.7, sunPos.z);
    group.add(angleLbl);

    // A handful of clouds drifting in the sky — purely decorative, no shadow of their own.
    const cloudMat = stdMat(0xf3f8ff, { roughness: 1, metalness: 0 });
    function makeCloud(cx, cy, cz, scale) {
      const cloudGroup = new THREE.Group();
      const puffs = [[0, 0, 0, 0.34], [0.32, 0.05, 0.05, 0.27], [-0.32, 0.04, -0.03, 0.25], [0.1, 0.16, 0, 0.24], [-0.14, 0.13, 0.04, 0.22]];
      puffs.forEach(([ox, oy, oz, r]) => {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(r * scale, 10, 10), cloudMat);
        puff.position.set(cx + ox * scale, cy + oy * scale, cz + oz * scale);
        cloudGroup.add(puff);
      });
      cloudGroup.userData.vistas = ['3d', 'front']; // de cima, as nuvens cobririam as sombras
      return cloudGroup;
    }
    group.add(makeCloud(-4.5, 6.2, -3.5, 1));
    group.add(makeCloud(2.5, 7, -5, 1.3));
    group.add(makeCloud(7.5, 5.8, -2.5, 0.85));

    // Casts a flat rectangular shadow for any box-ish object, pointing away from wherever the sun
    // currently is — not always straight along +Z anymore.
    function castBoxShadow(xPos, zPos, heightMeters, widthWorld) {
      const lenWorld = Math.max(heightMeters * k * S, 0.05);
      const sh = new THREE.Mesh(new THREE.BoxGeometry(widthWorld, 0.02, lenWorld), shadowMat);
      sh.rotation.y = shAngle;
      sh.position.set(xPos + shDirX * lenWorld / 2, 0.015, zPos + shDirZ * lenWorld / 2);
      group.add(sh);
      return lenWorld;
    }
    // Casts a rounder shadow, better suited to a tree's bushy canopy.
    function castOvalShadow(xPos, zPos, heightMeters, radiusWorld) {
      const lenWorld = Math.max(heightMeters * k * S, 0.05);
      const sh = new THREE.Mesh(new THREE.SphereGeometry(radiusWorld, 12, 6), shadowMat);
      sh.scale.set(1, 0.04, Math.max(lenWorld / (radiusWorld * 1.6), 0.6));
      sh.rotation.y = shAngle;
      sh.position.set(xPos + shDirX * lenWorld * 0.42, 0.015, zPos + shDirZ * lenWorld * 0.42);
      group.add(sh);
      return lenWorld;
    }

    // A draggable handle sitting on top of any object — grab it and drag up/down to change that
    // object's height directly, exactly like the building.
    const handleMat = stdMat(0xffffff, { emissive: 0x333333, emissiveIntensity: 0.3 });
    function addHeightHandle(obj, topY) {
      const handleSph = new THREE.Mesh(GEO.handle, handleMat);
      handleSph.position.set(obj.x, topY, obj.z);
      group.add(handleSph);
      addPointHandle(group, handleSph.position, { isHeightHandle: true, objId: obj.id }, 1);
    }

    const winMat = stdMat(0xffe17d, { emissive: 0xffc94d, emissiveIntensity: 0.55 });
    const winGeo = sharedGeo(GEO.window || (GEO.window = new THREE.BoxGeometry(0.14, 0.14, 0.02)));
    st.objects.forEach(obj => {
      const h = obj.displayHeight; // geometria (animada)
      const hTxt = obj.height;     // números mostrados: sempre o valor-alvo, nunca o intermediário
      if (obj.kind === 'building') {
        const bW = 0.95;
        const bH = Math.max(h * S, 0.05);
        const building = new THREE.Mesh(new THREE.BoxGeometry(bW, bH, bW), stdMat(0x7c8aa3, { roughness: 0.85, metalness: 0 }));
        building.position.set(obj.x, bH / 2, obj.z);
        group.add(building);
        const winRows = Math.max(1, Math.min(10, Math.floor(bH / 0.42)));
        for (let r = 0; r < winRows; r++) {
          for (let c = -1; c <= 1; c += 2) {
            const win = new THREE.Mesh(winGeo, winMat);
            win.position.set(obj.x + c * 0.24, 0.3 + r * 0.42, obj.z + bW / 2 + 0.011);
            group.add(win);
          }
        }
        castBoxShadow(obj.x, obj.z, h, bW);
        addHeightHandle(obj, bH);
        const poleLbl = makeTextSprite(`Prédio: ${fmtE(hTxt, 2)} m`, { color: '#0a1c3a', bg: 'rgba(180,192,212,0.95)', fontSize: 26, bold: true, scale: 0.34 });
        poleLbl.position.set(obj.x, bH + 0.55, obj.z);
        group.add(poleLbl);
      } else if (obj.kind === 'house') {
        const bodyH = h * 0.72 * S, roofH = h * 0.34 * S, halfW = 0.5;
        const body = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2, bodyH, halfW * 2), stdMat(obj.bodyColor, { roughness: 0.9, metalness: 0 }));
        body.position.set(obj.x, bodyH / 2, obj.z);
        group.add(body);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(halfW * 1.55, roofH, 4), stdMat(obj.roofColor, { roughness: 0.9, metalness: 0 }));
        roof.rotation.y = Math.PI / 4;
        roof.position.set(obj.x, bodyH + roofH / 2, obj.z);
        group.add(roof);
        const door = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.4, 0.02), stdMat(0x4a2c1a));
        door.position.set(obj.x, 0.2, obj.z + halfW + 0.011);
        group.add(door);
        castBoxShadow(obj.x, obj.z, h, halfW * 2);
        addHeightHandle(obj, bodyH + roofH);
        const lbl = makeTextSprite(`${fmtE(hTxt, 2)} m → sombra ${fmt2(hTxt * k)} m`, { color: '#2a160a', bg: 'rgba(217,140,74,0.95)', fontSize: 18, bold: true, scale: 0.22 });
        lbl.position.set(obj.x, bodyH + roofH + 0.35, obj.z);
        group.add(lbl);
      } else if (obj.kind === 'tree') {
        const trunkH = h * 0.4 * S, foliageR = h * 0.33 * S;
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, trunkH, 8), stdMat(0x6b4a2f, { roughness: 1, metalness: 0 }));
        trunk.position.set(obj.x, trunkH / 2, obj.z);
        group.add(trunk);
        const foliage = new THREE.Mesh(new THREE.SphereGeometry(foliageR, 12, 10), stdMat(0x3ecf8e, { roughness: 0.9, metalness: 0 }));
        foliage.position.set(obj.x, trunkH + foliageR * 0.7, obj.z);
        group.add(foliage);
        castOvalShadow(obj.x, obj.z, h, foliageR * 0.85);
        addHeightHandle(obj, trunkH + foliageR * 1.4);
        const lbl = makeTextSprite(`${fmtE(hTxt, 2)} m → sombra ${fmt2(hTxt * k)} m`, { color: '#0d3a1c', bg: 'rgba(62,207,142,0.92)', fontSize: 18, bold: true, scale: 0.22 });
        lbl.position.set(obj.x, trunkH + foliageR * 1.6, obj.z);
        group.add(lbl);
      } else if (obj.kind === 'person') {
        const personH = h * S;
        const pBodyH = personH * 0.78, pHeadR = personH * 0.13;
        const personMat = stdMat(0x3ecf8e, { roughness: 0.8, metalness: 0 });
        const pBody = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, pBodyH, 10), personMat);
        pBody.position.set(obj.x, pBodyH / 2, obj.z);
        group.add(pBody);
        const pHead = new THREE.Mesh(new THREE.SphereGeometry(pHeadR, 12, 12), personMat);
        pHead.position.set(obj.x, pBodyH + pHeadR, obj.z);
        group.add(pHead);
        castBoxShadow(obj.x, obj.z, h, 0.22);
        const personLbl = makeTextSprite(`1,70 m → sombra ${fmt2(hTxt * k)} m`, { color: '#0d3a1c', bg: 'rgba(62,207,142,0.92)', fontSize: 20, bold: true, scale: 0.26 });
        personLbl.position.set(obj.x, personH + 0.4, obj.z);
        group.add(personLbl);
      }
    });

    const building = st.objects.find(o => o.id === 'building');
    const person = st.objects.find(o => o.id === 'person');
    const trueX = building.height, trueY = k * trueX;
    document.getElementById('propStatDiretaAngulo').textContent = grausTxt(elevationDeg);
    document.getElementById('propStatDiretaAzimute').textContent = `${azimuthDeg}°`;
    document.getElementById('propStatDiretaX').textContent = `${fmtE(trueX, 2)} m`;
    document.getElementById('propStatDiretaY').textContent = `${fmt2(trueY)} m`;
    document.getElementById('propStatDiretaRatio').textContent = aprox(k, 3);
    document.getElementById('propStatDiretaPessoa').textContent = `${fmt2(person.height * k)} m`;
    document.getElementById('propDiretaFormulaBox').innerHTML =
      `sombra = k × altura, com k = (distância horizontal até o sol) ÷ (altura do sol)<br>` +
      (st.ref ? `referência: poste de ${fmtE(st.ref.p, 2)} m com sombra de ${fmtE(st.ref.s, 2)} m → k = ${fmtE(st.ref.s, 2)} ÷ ${fmtE(st.ref.p, 2)} ${exato(k, 3) ? '=' : '≈'} <b>${fmtE(k, 3)}</b> (sol a ${grausTxt(elevationDeg)})<br>` :
        `elevação do sol = ${grausTxt(elevationDeg)} → k ${exato(k, 3) ? '=' : '≈'} <b>${fmtE(k, 3)}</b><br>`) +
      `sombra do prédio = k × ${fmtE(trueX, 2)} ${exato(trueY, 2) ? '=' : '≈'} <b style="color:#3ecf8e;">${fmt2(trueY)} m</b><br><br>` +
      `Repare que a pessoa, as casas e as árvores também têm sombra = k × (a própria altura), sempre na mesma direção — o mesmo k vale para tudo, sob o mesmo sol. Na tabela, y ÷ x dá sempre o mesmo número.`;
    document.getElementById('propDiretaTable').innerHTML = buildPropDiretaTableHTML(st.objects, k);
    updateShapeNameBanner(st.ref ? `Prédio de ${fmtE(trueX, 2)} m, sombra ÷ altura = ${fmtE(k, 3)} → sombra de ${fmt2(trueY)} m` : `Prédio de ${fmtE(trueX, 2)} m, sol a ${grausTxt(elevationDeg)} → sombra de ${fmt2(trueY)} m`);
    return group;
  }

  // ---- Inversa: Torneiras e Piscina ----
  // A cena é montada UMA vez; a animação (água, gotas, ondinhas, relógio) só mexe nos objetos
  // já existentes — antes a cena inteira era refeita a cada quadro.
  const PROP_POOL = { w: 4.2, d: 2.4, h: 1.15, maxTaps: 6 };
  let inversaAnim = null;

  // Torneiras abertas: as da cena, ou o número digitado na caixa quando passa de 6 (a cena mostra 6
  // abertas e a conta usa o número digitado).
  function inversaOpenTaps() {
    const st = state.prop.inversa;
    return st.xDigitado ? st.xDigitado : st.taps.filter(Boolean).length;
  }
  function inversaReset() {
    const st = state.prop.inversa;
    st.filled = 0; st.elapsed = 0; st.tapsChanged = false; st.done = false; st.lastUpdate = 0;
  }

  function buildPropInversaGroup() {
    const group = new THREE.Group();
    const st = state.prop.inversa;
    const { w, d, h, maxTaps } = PROP_POOL;

    // The pool — a fixed size, transparent-walled container so the water level is always visible.
    const wallGeo = new THREE.BoxGeometry(w, h, d);
    // 26/12: a parede transparente não grava profundidade e é desenhada DEPOIS da água. Antes, com a
    // piscina cheia, o centro da água coincidia com o da parede; no empate a parede ia primeiro e a
    // profundidade dela escondia a água inteira (ao chegar a 100% a água sumia).
    const wallMesh = new THREE.Mesh(wallGeo, new THREE.MeshStandardMaterial({ color: 0x2c4570, transparent: true, opacity: 0.22, roughness: 1, depthWrite: false }));
    wallMesh.position.set(0, h / 2, 0);
    wallMesh.renderOrder = 2;
    group.add(wallMesh);
    const wallEdges = new THREE.LineSegments(new THREE.EdgesGeometry(wallGeo), new THREE.LineBasicMaterial({ color: 0x6c85ad }));
    wallEdges.position.copy(wallMesh.position);
    group.add(wallEdges);

    // Água: caixa de altura 1, esticada em y conforme o nível.
    const water = new THREE.Mesh(new THREE.BoxGeometry(w - 0.15, 1, d - 0.15), new THREE.MeshStandardMaterial({ color: 0x4fc3f7, transparent: true, opacity: 0.8, roughness: 0.3 }));
    water.renderOrder = 1; // antes da parede (ver acima)
    group.add(water);

    const spacing = w / (maxTaps + 1);
    const dropMat = new THREE.MeshStandardMaterial({ color: 0x8fdcff, transparent: true, opacity: 0.85 });
    const dropGeo = new THREE.SphereGeometry(0.045, 8, 8); // stretched into a teardrop via scale
    const taps = [];
    for (let i = 0; i < maxTaps; i++) {
      const tapX = -w / 2 + spacing * (i + 1);
      const active = !!st.taps[i];
      const tapMat = stdMat(active ? 0x3ecf8e : 0x6c85ad);
      const tapMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.4, 10), tapMat);
      tapMesh.position.set(tapX, h + 0.55, -d / 2 - 0.15);
      group.add(tapMesh);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), tapMat);
      knob.position.set(tapX, h + 0.78, -d / 2 - 0.15);
      group.add(knob);
      addPointHandle(group, { x: tapX, y: h + 0.6, z: -d / 2 - 0.15 }, { isPropTap: true, tapIndex: i }, 0);
      const drops = [];
      for (let k2 = 0; k2 < 3; k2++) {
        const drop = new THREE.Mesh(dropGeo, dropMat);
        drop.scale.set(0.7, 1.8, 0.7);
        drop.visible = false;
        group.add(drop); drops.push(drop);
      }
      const ring = new THREE.Mesh(new THREE.RingGeometry(1, 1.25, 20), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2;
      ring.visible = false;
      group.add(ring);
      taps.push({ x: tapX, active, drops, ring });
    }

    const clockLbl = makeDynamicLabel('⏱ 0 s', { color: '#0a2540', bg: 'rgba(255,199,44,0.95)', fontSize: 30, scale: 0.42, minWidth: 420 });
    // 26/12: o relógio fica mais alto que o letreiro das torneiras (antes, com "10 torneiras abertas
    // (6 desenhadas)", os dois se encostavam na vista padrão); revisao/testes-algebra/ajustes2612.js
    // confere que as caixas dos dois não se tocam no celular, no notebook e na TV.
    clockLbl.position.set(0, h + 2.1, 0);
    group.add(clockLbl);
    const x = inversaOpenTaps();
    const tapsLbl = makeTextSprite(`${fmtE(x, 0)} torneira${x === 1 ? '' : 's'} aberta${x === 1 ? '' : 's'}` + (x > maxTaps ? ` (${maxTaps} desenhadas)` : ''), { color: '#0d3a1c', bg: 'rgba(62,207,142,0.95)', fontSize: 24, bold: true, scale: 0.3 });
    tapsLbl.position.set(0, h + 1.0, -d / 2 - 1.1);
    group.add(tapsLbl);
    const pctLbl = makeDynamicLabel('0%', { color: '#0a2540', bg: 'rgba(255,255,255,0.95)', fontSize: 24, scale: 0.3, minWidth: 300 });
    pctLbl.position.set(0, h + 0.5, d / 2 + 0.9);
    group.add(pctLbl);
    const scaleLbl = makeTextSprite('1 minuto da história = 1 segundo na tela', { color: '#fdf9f1', bg: 'rgba(10,28,58,0.85)', fontSize: 20, bold: false, scale: 0.24 });
    scaleLbl.position.set(0, -0.35, d / 2 + 0.9);
    group.add(scaleLbl);

    inversaAnim = { water, taps, clockLbl, pctLbl, lastStats: '' };
    updateInversaVisuals(performance.now());
    updateInversaStats(true);
    return group;
  }

  // Avança o enchimento: vazão = x unidades por minuto; 1 minuto da história = 1 s na tela.
  // Devolve true enquanto a animação precisa continuar.
  function stepInversa(nowMs) {
    const st = state.prop.inversa;
    const dt = Math.min(st.lastUpdate ? (nowMs - st.lastUpdate) / 1000 : 0, 0.1); // minutos da história
    st.lastUpdate = nowMs;
    const x = inversaOpenTaps();
    if (!st.done && x > 0) {
      const falta = st.k - st.filled;
      if (x * dt >= falta) { st.elapsed += falta / x; st.filled = st.k; st.done = true; }
      else { st.elapsed += dt; st.filled += x * dt; }
    }
    updateInversaVisuals(nowMs);
    updateInversaStats(false);
    const running = !st.done && x > 0;
    if (!running) st.lastUpdate = 0; // ao recomeçar, o relógio não "pula" o tempo parado
    return running;
  }

  function updateInversaVisuals(nowMs) {
    if (!inversaAnim) return;
    const st = state.prop.inversa;
    const { h, d } = PROP_POOL;
    const frac = Math.max(0, Math.min(1, st.filled / st.k));
    const waterH = Math.max((h - 0.1) * frac, 0.001);
    inversaAnim.water.visible = frac > 0.001;
    inversaAnim.water.scale.y = waterH;
    inversaAnim.water.position.set(0, 0.05 + waterH / 2, 0);
    const surfaceY = 0.05 + (h - 0.1) * frac;
    const pouring = !st.done;
    inversaAnim.taps.forEach(t => {
      const on = t.active && pouring;
      const spoutY = h + 0.35;
      const span = Math.max(spoutY - surfaceY, 0.1);
      t.drops.forEach((drop, i) => {
        drop.visible = on;
        if (on) { const phase = ((nowMs / 550 + i / 3) % 1); drop.position.set(t.x, spoutY - phase * span, -d / 2 + 0.15); }
      });
      t.ring.visible = on && frac > 0.001;
      if (t.ring.visible) {
        const ph = (nowMs / 700) % 1;
        const r = 0.08 + ph * 0.22;
        t.ring.scale.set(r, r, r);
        t.ring.material.opacity = 0.5 * (1 - ph);
        t.ring.position.set(t.x, surfaceY + 0.02, -d / 2 + 0.15);
      }
    });
    const x = inversaOpenTaps();
    const clockTxt = `⏱ ${tempoTexto(st.elapsed)}` + (st.done ? ' — cheia!' : (x === 0 ? ' — parada' : ''));
    inversaAnim.clockLbl.userData.setText(clockTxt, st.done ? 'rgba(62,207,142,0.97)' : (x === 0 ? 'rgba(255,138,101,0.97)' : undefined));
    inversaAnim.pctLbl.userData.setText(st.done ? '100% — piscina cheia' : `↑ ${Math.floor(frac * 100)}% cheia`);
  }

  function updateInversaStats(force) {
    const st = state.prop.inversa;
    const k = st.k, x = inversaOpenTaps();
    const key = [k, x, st.done, st.tapsChanged, tempoTexto(st.elapsed)].join('|');
    if (!force && inversaAnim && key === inversaAnim.lastStats) return;
    if (inversaAnim) inversaAnim.lastStats = key;
    document.getElementById('propStatInversaK').textContent = fmtE(k);
    document.getElementById('propStatInversaX').textContent = fmtE(x, 0);
    document.getElementById('propStatInversaY').textContent = x > 0 ? tempoExato(k / x) : 'nunca enche (sem torneira aberta)';
    document.getElementById('propStatInversaProduct').textContent = x > 0
      ? `${fmtE(x, 0)} × ${exato(k / x, 3) ? fmtE(k / x, 3) : Lab.fracao(k, x)} = ${fmtE(k)}` : '—';
    let html;
    if (x > 0) {
      html = `tempo = k ÷ torneiras<br>tempo = ${fmtE(k)} ÷ ${fmtE(x, 0)} = <b style="color:#3ecf8e;">${tempoFracao(k, x)}</b><br>`;
      if (state.prop.inversa.xDigitado) html += `<span style="color:#ffc72c;">A piscina tem lugar para ${PROP_POOL.maxTaps} torneiras: a cena mostra ${PROP_POOL.maxTaps} abertas, e a conta e o enchimento usam x = ${fmtE(x, 0)}.</span><br>`;
      html += `Relógio da história: ⏱ ${tempoTexto(st.elapsed)} (1 minuto da história = 1 segundo na tela).<br><br>`;
      if (st.done && !st.tapsChanged) {
        html += `<b style="color:#3ecf8e;">Cheia em ${tempoExato(st.elapsed)}!</b> Confira: ${fmtE(x, 0)} torneira${x === 1 ? '' : 's'} × ${tempoExato(st.elapsed)} = ${fmtE(k)} torneira×minuto = k.<br><br>`;
      } else if (st.done) {
        html += `<b>Cheia em ${tempoTexto(st.elapsed)}</b> — as torneiras mudaram no meio do caminho, então esse tempo não é k ÷ x. Toque em “Esvaziar e encher de novo” para medir com um número fixo de torneiras.<br><br>`;
      }
      html += `Abra mais uma torneira e o tempo cai — mas o "trabalho total" (torneiras × minutos) continua sempre <b>${fmtE(k)}</b>.`;
    } else {
      html = `Sem nenhuma torneira aberta, a piscina nunca enche — não existe um "tempo" para calcular.`;
    }
    document.getElementById('propInversaFormulaBox').innerHTML = html;
    document.getElementById('propInversaTable').innerHTML = buildPropInversaTableHTML(k, x);
    const caixaX = document.getElementById('propInversaXInput');
    if (!caixaX || caixaX.dataset.invalido !== '1') atualizarAvisoTorneiras();
    document.querySelectorAll('.tap-count-btn').forEach(btn => {
      const on = Number(btn.dataset.n) === x;
      btn.classList.toggle('active', on); btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    updateShapeNameBanner(letreiroInversa(k, x, tempoTexto(st.elapsed)));
    conferirReservaLetreiro();
  }
  function letreiroInversa(k, x, tempoTxt) {
    return x > 0
      ? `${fmtE(x, 0)} torneira${x === 1 ? '' : 's'} → ${tempoExato(k / x)} para encher (k = ${fmtE(k)}) · ⏱ ${tempoTxt}`
      : `Piscina de k = ${fmtE(k)} — abra uma torneira`;
  }
  // Tempos que o relógio (e o letreiro) ainda podem mostrar até a piscina encher, com o mais
  // comprido entre eles: o enquadramento reserva o lugar do texto mais largo, e a câmera não
  // pula no meio do enchimento ("1 min 59 s" é mais comprido que "2 min").
  function temposPossiveisInversa() {
    const st = state.prop.inversa, x = inversaOpenTaps();
    const out = [tempoTexto(st.elapsed)];
    if (x > 0) {
      const T = st.k / x, m = Math.floor(T);
      out.push(tempoTexto(T), m >= 1 ? `${fmtE(m, 0)} min 59 s` : '59 s');
    }
    return out;
  }

  // ================= Proporcionalidade, Fase 8b: situações animadas (9A1) =================
  // Direta: 5 situações (receita × porções, litros × tempo, distância × tempo, trabalhadores × produção, mistura) e as
  // Sombras de antes como extra; Nem uma nem outra: táxi e estacionamento; "Que tipo é?": uma tabela sem o nome.
  // A cena (no plano z = 0, vista 2D de frente por padrão) tem a ilustração da situação e o gráfico; o quadro na cena
  // (#propQuadro, como o das Equações) tem a constante, a tabela x · y · y ÷ x e a regra de três. ▶ Animar (tecla M):
  // a ilustração anda de x = 0 até a maior linha da tabela e, a cada linha, a tabela ganha a linha e o gráfico o ponto;
  // no fim, o "?" aparece. "× 2": o teste do dobro. O estado (state.prop.sit/ex/val/anim/dobro/tipo) fica em `state`;
  // propUltima e pcCena (a camada 2D) ficam no bloco de estado do topo do arquivo. Fase 8b2: a ilustração, o gráfico e,
  // quando cabe, a tabela vão numa camada HTML/SVG (#propCena) por cima do canvas, que fica vazio nessas situações.
  // Unidade: s/p = singular/plural; n = nome da coluna; contavel = só faz sentido inteiro (aviso ⚠ com decimal);
  // dinheiro = R$; ic = ícone da ilustração.
  const PROP_SITS = {
    receita: { nome: 'Receita × porções', cena: 'grupos', exemplos: [
      { id: 'bolos', titulo: 'Bolos e ovos', x: { s: 'bolo', p: 'bolos', contavel: true, ic: 'bolo' }, y: { s: 'ovo', p: 'ovos', contavel: true, ic: 'ovo' }, x1: 3, y1: 12, perg: 'y', q: 5 },
      // Cuscuz (decisão do professor, 01/01): abre com a conta redonda, 1 xícara serve 2 pessoas (cada xícara na casa com as
      // suas 2 pessoas); os números da prova (5 pessoas → 2 xícaras, 0,4 por pessoa) ficam no exemplo seguinte.
      { id: 'cuscuz', titulo: 'Cuscuz', x: { s: 'xícara de flocão', p: 'xícaras de flocão', curto: 'xícaras', curtoS: 'xícara', contavel: true, fem: true, ic: 'pilha' }, y: { s: 'pessoa', p: 'pessoas', contavel: true, fem: true, ic: 'pessoa' }, x1: 1, y1: 2, perg: 'y', q: 3 },
      { id: 'cuscuzProva', titulo: 'Cuscuz (números da prova)', x: { s: 'pessoa', p: 'pessoas', contavel: true, fem: true, ic: 'pessoa' }, y: { s: 'xícara de flocão', p: 'xícaras de flocão', curto: 'xícaras', curtoS: 'xícara', fem: true, ic: 'pilha' }, x1: 5, y1: 2, perg: 'y', q: 15 },
      { id: 'suco', titulo: 'Suco por copo', x: { s: 'copo', p: 'copos', contavel: true, ic: 'copo' }, y: { s: 'mL', p: 'mL', ml: true, ic: 'pilha' }, x1: 1, y1: 250, perg: 'y', q: 8 },
      { id: 'cadernos', titulo: 'Preço dos cadernos', x: { s: 'caderno', p: 'cadernos', contavel: true, ic: 'caderno' }, y: { s: 'real', p: 'reais', dinheiro: true, ic: 'pilha' }, x1: 2, y1: 14, perg: 'x', q: 63 },
      { id: 'pacotes', titulo: 'Preço por pacote', x: { s: 'pacote', p: 'pacotes', contavel: true, ic: 'caderno' }, y: { s: 'real', p: 'reais', dinheiro: true, ic: 'pilha' }, x1: 2, y1: 6, perg: 'y', q: 5 },
      { id: 'pao', titulo: 'Preço por quilo', x: { s: 'kg', p: 'kg', ic: 'pao' }, y: { s: 'real', p: 'reais', dinheiro: true, ic: 'pilha' }, x1: 1, y1: 14, perg: 'y', q: 3 },
    ] },
    torneira: { nome: 'Litros × tempo', cena: 'balde', exemplos: [
      { id: 'pinga', titulo: 'Torneira pingando', x: { s: 'hora', p: 'horas', curto: 'h', relogio: true }, y: { s: 'mL', p: 'mL', ml: true }, x1: 1, y1: 125, perg: 'y', q: 24 },
      { id: 'chuveiro', titulo: 'Banho de chuveiro', x: { s: 'minuto', p: 'minutos', curto: 'min', relogio: true }, y: { s: 'litro', p: 'litros', curto: 'L' }, x1: 15, y1: 135, perg: 'y', q: 10 },
    ] },
    distancia: { nome: 'Distância × tempo', cena: 'pista', exemplos: [
      { id: 'caminhada', titulo: 'Caminhada', x: { s: 'minuto', p: 'minutos', curto: 'min', relogio: true }, y: { s: 'metro', p: 'metros', curto: 'm' }, x1: 5, y1: 80, perg: 'y', q: 35 },
      { id: 'nado', titulo: 'Nado na piscina', x: { s: 'minuto', p: 'minutos', curto: 'min', relogio: true }, y: { s: 'metro', p: 'metros', curto: 'm' }, x1: 2.5, y1: 25, perg: 'x', q: 100 },
      { id: 'moto', titulo: 'Moto e gasolina', x: { s: 'litro', p: 'litros', curto: 'L', combustivel: true }, y: { s: 'km', p: 'km' }, x1: 3, y1: 120, perg: 'x', q: 200 },
    ] },
    trabalho: { nome: 'Trabalhadores × produção', cena: 'grupos', exemplos: [
      { id: 'fabrica', titulo: 'Fábrica de bonés (por dia)', x: { s: 'funcionário', p: 'funcionários', contavel: true, ic: 'pessoa' }, y: { s: 'boné', p: 'bonés', contavel: true, ic: 'pilha' }, x1: 16, y1: 240, perg: 'y', q: 10 },
      { id: 'impressora', titulo: 'Impressora (produção × tempo)', x: { s: 'minuto', p: 'minutos', curto: 'min', ic: 'relogio' }, y: { s: 'página', p: 'páginas', contavel: true, ic: 'pilha' }, x1: 3, y1: 48, perg: 'y', q: 5 },
    ] },
    mistura: { nome: 'Mistura (etanol e gasolina)', cena: 'tanque', exemplos: [
      { id: 'etanol', titulo: 'Etanol na gasolina', x: { s: 'litro de gasolina', p: 'litros de gasolina', curto: 'L gasolina' }, y: { s: 'litro de etanol', p: 'litros de etanol', curto: 'L etanol' }, x1: 10, y1: 2, perg: 'y', q: 40, cores: [0xffc72c, 0x3ecf8e], nomes: ['gasolina', 'etanol'] },
      { id: 'refresco', titulo: 'Refresco (1 de suco para 4 de água)', x: { s: 'litro de refresco', p: 'litros de refresco', curto: 'L refresco' }, y: { s: 'litro de suco', p: 'litros de suco', curto: 'L suco' }, x1: 5, y1: 1, perg: 'y', q: 10, xTotal: true, cores: [0x4fc3f7, 0xf0891c], nomes: ['água', 'suco'] },
    ] },
    sombra: { nome: 'Sombras (extra)', cena: 'sombra', exemplos: [] },
    // Nem uma nem outra: y = b + a·x (b > 0): começa em b, sem passar pelo zero.
    taxi: { nome: 'Táxi com bandeirada', cena: 'pista', nem: true, exemplos: [
      { id: 'taxi', titulo: 'Táxi', x: { s: 'km', p: 'km' }, y: { s: 'real', p: 'reais', dinheiro: true }, b: 5, a: 1.2, perg: 'y', q: 12, rotB: 'bandeirada (R$)', rotA: 'por km (R$)' },
    ] },
    estac: { nome: 'Estacionamento', cena: 'barra', nem: true, exemplos: [
      { id: 'estac', titulo: 'Estacionamento', x: { s: 'hora', p: 'horas', curto: 'h', relogio: true }, y: { s: 'real', p: 'reais', dinheiro: true }, b: 8, a: 5, perg: 'y', q: 3, rotB: 'taxa fixa (R$)', rotA: 'por hora (R$)' },
    ] },
    // Fase 8c: inversas (x · y = k, o total não muda). Cena "partes": cada x (pedreiro, torneira, caminhão, passarinho) é
    // uma coluna na sua cor, com a sua parte do total (y células); as colunas juntas são sempre o mesmo retângulo de área
    // k. Nos galões, ao contrário: cada galão (y) é uma coluna com os seus x litros. Cena "corrida": dois carros no mesmo
    // percurso. kDesc: o que a constante é na história. Os números "da prova" são os das avaliações do Drive
    // (revisao/LEVANTAMENTO_PROPORCAO_DRIVE.md, I1 a I5), com as respostas conferidas.
    obra: { nome: 'Trabalhadores × dias', cena: 'partes', inv: true, exemplos: [
      { id: 'pedreiros', frase: (x, y, um) => `${x} ${um ? 'leva' : 'levam'} ${y}`,  titulo: 'Pedreiros e muro', x: { s: 'pedreiro', p: 'pedreiros', contavel: true }, y: { s: 'dia', p: 'dias' }, x1: 2, y1: 15, perg: 'y', q: 3, kDesc: k => `${propN(k)} dias de trabalho de 1 pedreiro` },
      { id: 'obra', frase: (x, y, um) => `${x} ${um ? 'leva' : 'levam'} ${y}`,  titulo: 'Obra (números da prova)', x: { s: 'pedreiro', p: 'pedreiros', contavel: true }, y: { s: 'dia', p: 'dias' }, x1: 10, y1: 6, perg: 'y', q: 15, kDesc: k => `${propN(k)} dias de trabalho de 1 pedreiro` },
      { id: 'servico', frase: (x, y, um) => `${x} ${um ? 'leva' : 'levam'} ${y}`,  titulo: 'Serviço em horas', x: { s: 'funcionário', p: 'funcionários', contavel: true }, y: { s: 'hora', p: 'horas', curto: 'h' }, x1: 2, y1: 6, perg: 'y', q: 4, kDesc: k => `${propN(k)} h de trabalho de 1 funcionário` },
    ] },
    velocidade: { nome: 'Velocidade × tempo', cena: 'corrida', inv: true, exemplos: [
      { id: 'carros', frase: (x, y) => `a ${x}, o carro leva ${y}`,  titulo: 'Dois carros', x: { s: 'km/h', p: 'km/h' }, y: { s: 'hora', p: 'horas', curto: 'h' }, x1: 60, y1: 3, perg: 'y', q: 90, kDesc: k => `${propN(k)} km de estrada (o mesmo percurso)` },
      { id: 'caminhada5', frase: (x, y) => `a ${x}, leva ${y}`,  titulo: 'Caminhada (números da prova)', x: { s: 'km/h', p: 'km/h' }, y: { s: 'minuto', p: 'minutos', curto: 'min' }, x1: 5, y1: 40, perg: 'y', q: 8, kDesc: k => `o mesmo caminho (${propNa(k / 60)} km)` },
    ] },
    torneiras: { nome: 'Torneiras × tempo', cena: 'partes', inv: true, exemplos: [
      { id: 'caixa', frase: (x, y, um) => `${x} ${um ? 'enche' : 'enchem'} a caixa em ${y}`,  titulo: "Caixa d'água", x: { s: 'torneira', p: 'torneiras', contavel: true, fem: true }, y: { s: 'hora', p: 'horas', curto: 'h' }, x1: 2, y1: 6, perg: 'y', q: 3, kDesc: k => `${propN(k)} h de 1 torneira sozinha` },
      { id: 'caixaProva', frase: (x, y, um) => `${x} ${um ? 'enche' : 'enchem'} em ${y}`,  titulo: 'Torneiras (números da prova)', x: { s: 'torneira', p: 'torneiras', contavel: true, fem: true }, y: { s: 'minuto', p: 'minutos', curto: 'min' }, x1: 1, y1: 480, perg: 'y', q: 3, kDesc: k => `${propN(k)} min de 1 torneira sozinha` },
    ] },
    carga: { nome: 'Carga × viagens', cena: 'partes', inv: true, exemplos: [
      { id: 'caminhoes', frase: (x, y) => `com ${x}, são ${y} de cada um`,  titulo: 'Caminhões e areia', x: { s: 'caminhão', p: 'caminhões', contavel: true }, y: { s: 'viagem', p: 'viagens', contavel: true, fem: true }, x1: 2, y1: 18, perg: 'y', q: 6, kDesc: k => `${propN(k)} viagens de 1 caminhão (o monte todo)` },
      { id: 'galoes', frase: (x, y) => `com ${x}, são ${y}`,  titulo: 'Galões (números da prova)', x: { s: 'litro por galão', p: 'litros por galão', curto: 'L por galão' }, y: { s: 'galão', p: 'galões', contavel: true }, x1: 6, y1: 60, perg: 'y', q: 2, kDesc: k => `${propN(k)} litros no tanque` },
    ] },
    racao: { nome: 'Ração × dias', cena: 'partes', inv: true, exemplos: [
      { id: 'passarinhos', frase: (x, y) => `para ${x}, a ração dura ${y}`,  titulo: 'Ração dos passarinhos', x: { s: 'passarinho', p: 'passarinhos', contavel: true }, y: { s: 'dia', p: 'dias' }, x1: 2, y1: 12, perg: 'y', q: 3, kDesc: k => `${propN(k)} dias de ração de 1 passarinho` },
      { id: 'racaoProva', frase: (x, y) => `para ${x}, a ração dura ${y}`,  titulo: 'Ração (números da prova)', x: { s: 'passarinho', p: 'passarinhos', contavel: true }, y: { s: 'dia', p: 'dias' }, x1: 12, y1: 30, perg: 'y', q: 15, kDesc: k => `${propN(k)} dias de ração de 1 passarinho` },
    ] },
    piscina: { nome: 'Piscina 3D (extra)', cena: 'piscina', inv: true, exemplos: [] },
  };
  const PROP_DIRETAS = ['receita', 'torneira', 'distancia', 'trabalho', 'mistura', 'sombra'];
  const PROP_NEM = ['taxi', 'estac'];
  const PROP_INV = ['obra', 'velocidade', 'torneiras', 'carga', 'racao', 'piscina']; // Fase 8c
  // unidades femininas (para "quantas"): horas, xícaras, páginas, pessoas…
  const PROP_FEM = /^(horas|xícaras|páginas|pessoas|rapaduras|torneiras|porções|garrafas|latas|caixas|viagens)(\s|$)/;
  const PROP_ICONE = { receita: '🍰', torneira: '🚿', distancia: '🚶', trabalho: '🏭', mistura: '⛽', sombra: '☀️', taxi: '🚕', estac: '🅿️',
    obra: '🧱', velocidade: '🚗', torneiras: '🚰', carga: '🚚', racao: '🐦', piscina: '🏊' };
  const PROP_SEG_MS = 800;   // cada trecho da animação (de uma linha da tabela à próxima)
  const PROP_LINHAS_MAX = 8; // linhas da tabela na animação (fora o "× 2")
  // Fase 8b4: unidades abreviadas do contador e do cabeçalho da tabela da cena, quando a forma inteira não cabe
  const PC_ABREV = { 'funcionários': 'func.', 'funcionário': 'func.', 'cadernos': 'cad.', 'caderno': 'cad.', 'pacotes': 'pct.', 'pacote': 'pct.',
    'páginas': 'pág.', 'página': 'pág.', 'xícaras': 'xíc.', 'xícara': 'xíc.', 'L gasolina': 'L gas.', 'L refresco': 'L refr.',
    'pedreiros': 'pedr.', 'pedreiro': 'pedr.', 'passarinhos': 'pass.', 'passarinho': 'pass.', 'caminhões': 'cam.', 'caminhão': 'cam.',
    'torneiras': 'torn.', 'torneira': 'torn.', 'L por galão': 'L/galão' };

  function propEhFig() { return state.mode === 'prop' && (state.prop.mode === 'tipo' || state.prop.mode === 'nenhuma' || (state.prop.mode === 'direta' && state.prop.sit.direta !== 'sombra') || (state.prop.mode === 'inversa' && state.prop.sit.inversa !== 'piscina')); }
  function propEhSombra() { return state.mode === 'prop' && state.prop.mode === 'direta' && state.prop.sit.direta === 'sombra'; }
  // Fase 8c: a piscina em 3D (a Inversa de antes) virou o exemplo extra das inversas, como as Sombras nas diretas
  function propEhPiscina() { return state.mode === 'prop' && state.prop.mode === 'inversa' && state.prop.sit.inversa === 'piscina'; }
  function propSitAtual() { const m = state.prop.mode; return m === 'nenhuma' ? state.prop.sit.nenhuma : m === 'inversa' ? state.prop.sit.inversa : state.prop.sit.direta; }
  function propExAtual(sit) {
    sit = sit || propSitAtual();
    const def = PROP_SITS[sit], id = state.prop.ex[sit];
    return def.exemplos.find(e => e.id === id) || def.exemplos[0];
  }
  // Valores digitados de um exemplo (guardados por exemplo: trocar de exemplo e voltar mantém o que o professor pôs).
  function propVal(sit, ex) {
    const k = sit + '|' + ex.id;
    if (!state.prop.val[k]) state.prop.val[k] = PROP_SITS[sit].nem ? { b: ex.b, a: ex.a, perg: ex.perg, q: ex.q } : { x1: ex.x1, y1: ex.y1, perg: ex.perg, q: ex.q };
    return state.prop.val[k];
  }

  // ---- Texto: número com unidade, razão, conversões ----
  function propN(v) { return num(Lab.arred(v, 9), 4); }
  function propNa(v) { const c = casasSeguras(v, 2); return (exato(v, c) ? '' : '≈ ') + fmtE(v, c); }
  // Fase 8b4 (teste da 8b3): dinheiro SEMPRE com "R$" e duas casas ("R$ 19,40"), em todo lugar (contador, rótulos,
  // selos, tabela, gráfico, quadro, Resultados); com "≈ " quando o valor tem mais de 2 casas (y ÷ x = ≈ R$ 7,67).
  function propDin(v) { return Lab.moeda(v); }
  function propDinA(v) { return (Math.abs(v * 100 - Math.round(v * 100)) <= 1e-6 * Math.max(1, Math.abs(v * 100)) ? '' : '≈ ') + Lab.moeda(v); }
  // número de uma grandeza: em reais, "R$ 7,00"; o resto como sempre (propNa/propN)
  function propNumA(v, u) { return u && u.dinheiro ? propDinA(v) : propNa(v); }
  function propUn(v, u, semNum) {
    if (u.dinheiro) return Lab.moeda(v);
    const n = semNum ? '' : propN(v) + ' ';
    return n + (Math.abs(v) === 1 ? u.s : u.p);
  }
  function propCol(u) { return u.dinheiro ? 'R$' : (u.curto || u.p); }
  function propConv(v, u) { // "= 2 L", "= 1,2 km", "= 1 h 30 min"
    if (u.ml && v >= 1000) return ' (= ' + propN(v / 1000) + ' L)';
    if (u.curto === 'm' && v >= 1000) return ' (= ' + propN(v / 1000) + ' km)';
    if (u.curto === 'min' && v >= 60) { const h = Math.floor(v / 60), m = Lab.arred(v - 60 * h, 4); return ' (= ' + h + ' h' + (m ? ' ' + propN(m) + ' min' : '') + ')'; }
    // Fase 8c: hora que não é inteira ("0,67 h" = 40 min; "2,5 h" = 2 h 30 min), com os minutos exatos (até 2 casas)
    if (u.curto === 'h' && v > 0 && !Number.isInteger(Lab.arred(v, 9))) {
      const mt = Lab.arred(v * 60, 6), h = Math.floor(mt / 60 + 1e-9), m = Lab.arred(mt - 60 * h, 6);
      if (exato(m, 2)) return ' (= ' + (h ? h + ' h' + (m ? ' ' : '') : '') + (m ? propN(m) + ' min' : '') + ')';
    }
    return '';
  }
  function propRazao(k, x, y) { // "4 ovos por bolo", "R$ 7,00 por caderno", "16 metros por minuto"
    return (y.dinheiro ? Lab.moeda(k) : propN(k) + ' ' + (Math.abs(k) === 1 ? y.s : y.p)) + ' por ' + x.s;
  }

  // ---- Análise: tudo o que a cena, o quadro, o painel e os testes mostram ----
  // Linhas: valores de x do zero até a maior das linhas (referência e pergunta), em passos "bonitos", sempre com a
  // referência e a pergunta; no máximo PROP_LINHAS_MAX (passos maiores quando preciso).
  function propPassos(xs, nem) {
    const M = Math.max(...xs);
    const lim = PROP_LINHAS_MAX - xs.length + 1;
    let s = Number.isInteger(M) && M <= lim && xs.every(Number.isInteger) ? 1 : passoBonito(M / Math.max(2, lim));
    // o maior passo "bonito" que divide a referência e a pergunta (5 → 15: de 5 em 5; 2,5 → 10: de 2,5 em 2,5), com 3 a
    // PROP_LINHAS_MAX linhas (ou menos de 3, se não houver outro)
    const mult = (v, t) => Math.abs(v / t - Math.round(v / t)) < 1e-9;
    let achou = null, achou2 = null;
    for (let p = potencia10(M); p >= potencia10(M) / 1000 && !achou; p /= 10) for (const m of [5, 2.5, 2, 1]) {
      const t = limpo(m * p), n = M / t;
      if (n > PROP_LINHAS_MAX + 1e-9 || !xs.every(v => mult(v, t))) continue;
      if (n >= 3 - 1e-9) { achou = t; break; }
      if (!achou2) achou2 = t;
    }
    if (achou || achou2) s = achou || achou2;
    let out;
    for (let tent = 0; tent < 6; tent++) {
      const set = new Set(xs.map(v => Lab.arred(v, 9)));
      for (let v = s; v < M - 1e-9 * M; v = limpo(v + s)) set.add(Lab.arred(v, 9));
      out = [...set].sort((a, b) => a - b);
      if (out.length <= PROP_LINHAS_MAX) break;
      s = passoBonito(s * 1.5);
    }
    if (nem) out.unshift(0);
    return out;
  }
  // Fase 8c: as linhas da inversa. Os x do 1 (ou do passo) até o maior da referência e da pergunta, como na direta, mas
  // só os que dão um y "limpo" (até 2 casas: 360 ÷ 7 = 51,43… não entra; a referência e a pergunta entram sempre); com
  // mais de PROP_LINHAS_MAX, saem os menores (o começo da curva, com y enorme) até caber.
  function propPassosInv(x1, xQ, k, yContavel) {
    const M = Math.max(x1, xQ), inteiros = Number.isInteger(Lab.arred(x1, 9)) && Number.isInteger(Lab.arred(xQ, 9));
    let cand = [];
    if (inteiros && M <= 60) for (let v = 1; v <= M; v++) cand.push(v);
    else { const s = propPassos([x1, xQ], false); cand = s.length ? s : [x1, xQ]; }
    const chave = v => Lab.arred(v, 9), fixos = new Set([chave(x1), chave(xQ)]);
    // (y que se conta — viagens, galões —: só os inteiros; 36 ÷ 5 = 7,2 viagens não entra)
    let out = [...new Set(cand.map(chave))].filter(v => v > 0 && (fixos.has(v) || (yContavel ? Number.isInteger(Lab.arred(k / v, 9)) : exato(k / v, 2))));
    fixos.forEach(v => { if (!out.includes(v)) out.push(v); });
    out.sort((a, b) => a - b);
    while (out.length > PROP_LINHAS_MAX) { const j = out.findIndex(v => !fixos.has(v)); if (j < 0) break; out.splice(j, 1); }
    return out;
  }
  function propAnalisar() {
    const P = state.prop;
    if (P.mode === 'tipo') return propAnalisarTipo();
    const sit = propSitAtual(), def = PROP_SITS[sit], ex = propExAtual(sit), v = propVal(sit, ex), nem = !!def.nem, inv = !!def.inv;
    const D = { modo: nem ? 'nenhuma' : inv ? 'inversa' : 'direta', sit, def, ex, x: ex.x, y: ex.y, perg: v.perg, q: v.q, nem, inv };
    if (nem) { D.b = v.b; D.a = v.a; D.f = t => v.b + v.a * t; D.finv = y => (y - v.b) / v.a; }
    else if (inv) { D.x1 = v.x1; D.y1 = v.y1; D.k = v.x1 * v.y1; D.f = t => D.k / t; D.finv = y => D.k / y; } // Fase 8c: x · y = k
    else { D.x1 = v.x1; D.y1 = v.y1; D.k = v.y1 / v.x1; D.f = t => D.k * t; D.finv = y => y / D.k; }
    // a pergunta: "?" = y (dado x = q) ou "?" = x (dado y = q)
    if (v.perg === 'y') { D.xQ = v.q; D.yQ = D.f(v.q); D.resp = D.yQ; } else { D.yQ = v.q; D.xQ = D.finv(v.q); D.resp = D.xQ; }
    D.valido = isFinite(D.xQ) && D.xQ > 0 && isFinite(D.yQ) && (!inv || D.yQ > 0);
    const base = nem ? [D.xQ] : [D.x1, D.xQ];
    const xs = D.valido ? (inv ? propPassosInv(D.x1, D.xQ, D.k, !!D.y.contavel) : propPassos(base, nem)) : (nem ? [0] : [D.x1]);
    D.linhas = xs.map(x => {
      const ehRef = !nem && Math.abs(x - D.x1) < 1e-9 * Math.max(1, D.x1), ehQ = D.valido && Math.abs(x - D.xQ) < 1e-9 * Math.max(1, D.xQ);
      return { x, y: D.f(x), papel: ehQ ? 'q' : ehRef ? 'ref' : x === 0 ? 'zero' : 'passo', ref: ehRef };
    });
    // "× 2" (teste do dobro): na direta e na inversa, a referência (x₁ → 2x₁); no táxi e no estacionamento, o x da pergunta.
    const xd = nem ? D.xQ : D.x1;
    D.dobro = { x0: xd, y0: D.f(xd), x2: 2 * xd, y2: D.f(2 * xd) };
    D.dobro.ok = inv ? Math.abs(D.dobro.y2 - D.dobro.y0 / 2) <= 1e-9 * Math.max(1, Math.abs(D.dobro.y0)) // (inversa: o dobro de x dá a metade de y)
      : Math.abs(D.dobro.y2 - 2 * D.dobro.y0) <= 1e-9 * Math.max(1, Math.abs(D.dobro.y2));
    D.comDobro = !!P.dobro && D.valido;
    // estado da animação: p (null = antes de animar: só a referência e o "?"), x de agora na ilustração
    const an = P.anim, n = D.linhas.length;
    D.n = n;
    D.p = an.p === null ? null : Math.min(an.p, n);
    // Fase 8c (inversa): cada linha é uma história à parte (2 pedreiros; 3 pedreiros…), não a continuação da anterior: a
    // animação passa pelas linhas na ordem de x, mas a da pergunta fica por último (o "?" só se revela no fim).
    if (inv) {
      const iq = D.linhas.findIndex(l => l.papel === 'q');
      D.ordem = D.linhas.map((l, i) => i).filter(i => i !== iq).concat(iq >= 0 ? [iq] : []);
      D.posOrdem = []; D.ordem.forEach((i, j) => { D.posOrdem[i] = j; });
      D.iRef = D.linhas.findIndex(l => l.ref); D.iQ = iq;
    }
    propEstadoAnim(D);
    // textos
    D.kTexto = nem ? null : inv ? propKInv(D) : propRazao(D.k, D.x, D.y);
    D.formula = nem ? `${D.y.dinheiro ? 'preço' : propCol(D.y)} = ${propNum(D.b, D.y)} + ${propNum(D.a, D.y)} × ${propCol(D.x)}`
      : inv ? `${propCol(D.y)} = ${propN(D.k)} ÷ ${propCol(D.x)}` : `${D.y.dinheiro ? 'preço' : propCol(D.y)} = ${propNum(D.k, D.y)} × ${propCol(D.x)}`;
    D.formulaXY = nem ? `y = ${propN(D.a)}x + ${propN(D.b)}` : inv ? `y = ${propN(D.k)} ÷ x` : `y = ${propN(D.k)}x`;
    D.respTexto = D.valido ? (v.perg === 'y' ? propUn(D.yQ, D.y) + propConv(D.yQ, D.y) : propUn(D.xQ, D.x) + propConv(D.xQ, D.x)) : '—';
    // (8c: também o y que se conta — 36 ÷ 5 = 7,2 viagens —, na inversa)
    const uR = v.perg === 'x' ? D.x : D.y, rR = v.perg === 'x' ? D.xQ : D.yQ;
    D.avisoResp = D.valido && uR.contavel && (v.perg === 'x' || inv) && !Number.isInteger(Lab.arred(rR, 9)) ? `Dá ${propNa(rR)} ${uR.p}: ${uR.p} se contam inteiros, então a resposta não é um número exato de ${uR.p}.` : null;
    return D;
  }
  // O que a animação já mostrou (p): linhas à vista, a de agora, o x da ilustração. Na inversa (8c), também a linha que a
  // cena mostra (lc) e quanto dela já andou (uc, de 0 a 1): antes de animar, a referência pronta; no fim, a da pergunta.
  function propEstadoAnim(D) {
    const nem = D.nem, n = D.n;
    D.revelado = D.p !== null && D.p >= n - 1e-9;
    if (D.inv) {
      const feitas = D.p === null ? 0 : Math.min(n, Math.floor(D.p + 1e-9));
      D.feitas = feitas;
      D.visiveis = D.linhas.map((l, i) => D.p === null ? (l.ref || l.papel === 'q') : D.posOrdem[i] < feitas);
      D.ultimaVista = D.p === null ? D.iRef : feitas > 0 ? D.ordem[feitas - 1] : -1;
      if (D.p === null) { D.lc = D.iRef >= 0 ? D.iRef : 0; D.uc = 1; }
      else if (feitas >= n) { D.lc = D.iQ >= 0 ? D.iQ : n - 1; D.uc = 1; }
      else { D.lc = D.ordem[feitas]; D.uc = THREE.MathUtils.clamp(D.p - feitas, 0, 1); }
      D.xc = D.linhas[D.lc] ? D.linhas[D.lc].x : D.x1;
      D.yc = D.f(D.xc);
      return;
    }
    D.xc = propXAgora(D);
    D.yc = D.f(D.xc);
    D.visiveis = D.linhas.map((l, i) => D.p === null ? (l.ref || l.papel === 'zero' || l.papel === 'q') : (l.papel === 'zero' || D.p >= i + 1 - 1e-9 || (nem && i === 0)));
    D.ultimaVista = (() => { let u = -1; D.linhas.forEach((l, i) => { if (D.visiveis[i] && !(D.p === null && l.papel === 'q' && !l.ref)) u = i; }); return u; })();
  }
  // Fase 8c: a constante da inversa em palavras ("30 dias de trabalho de 1 pedreiro")
  function propKInv(D) { return D.ex.kDesc ? D.ex.kDesc(D.k) : `x · y = ${propN(D.k)}`; }
  function propNum(v, u) { return u.dinheiro ? Lab.moeda(v) : propN(v); }
  // x de agora: antes de animar, o da referência (o táxi e o estacionamento começam no zero); na animação, entre as
  // linhas (o trecho i vai da linha i − 1, ou do zero, até a linha i).
  function propXAgora(D) {
    if (D.p === null) return D.nem ? 0 : D.x1;
    const L = D.linhas, i = Math.min(Math.floor(D.p), L.length - 1), u = D.p - Math.floor(D.p);
    if (D.p >= L.length) return L[L.length - 1].x;
    const de = i === 0 ? 0 : L[i - 1].x, ate = L[i].x;
    return de + (ate - de) * u;
  }

  // ---- "Que tipo é?": tabela sorteada (5 diretas, táxi, estacionamento, piscina) ou digitada ----
  const PROP_TIPO_FONTES = ['receita', 'torneira', 'distancia', 'trabalho', 'mistura', 'taxi', 'estac', 'piscina'];
  function propTipoGerar(fonte, rnd) {
    rnd = rnd || Math.random;
    const pega = arr => arr[Math.floor(rnd() * arr.length) % arr.length];
    const XS = [[1, 2, 3, 4], [2, 4, 6, 8], [1, 2, 4, 5], [2, 3, 5, 6], [1, 3, 4, 6]];
    if (fonte === 'piscina') {
      const xs = pega([[1, 2, 3, 4], [1, 2, 3, 6], [2, 3, 4, 6], [1, 2, 4, 6]]), k = pega([12, 24, 36]);
      return { fonte, x: { s: 'torneira', p: 'torneiras' }, y: { s: 'minuto', p: 'minutos', curto: 'min' }, xs, ys: xs.map(x => k / x), tipo: 'inversa', nome: 'Torneiras e piscina' };
    }
    const def = PROP_SITS[fonte], ex = def.exemplos[0], xs = pega(XS);
    if (def.nem) {
      const b = pega(fonte === 'taxi' ? [4, 5, 6] : [5, 8, 10]), a = pega(fonte === 'taxi' ? [1.5, 2, 2.5, 3] : [3, 4, 5]);
      return { fonte, x: ex.x, y: ex.y, xs, ys: xs.map(x => b + a * x), tipo: 'nenhuma', nome: def.nome, b, a };
    }
    const k = pega({ receita: [2, 3, 4], torneira: [6, 8, 9, 12], distancia: [15, 20, 40, 60], trabalho: [5, 15, 25], mistura: [0.2, 0.5] }[fonte]);
    return { fonte, x: ex.x, y: ex.y, xs, ys: xs.map(x => Lab.arred(k * x, 9)), tipo: 'direta', nome: def.nome, k };
  }
  // Classifica uma tabela: direta (y ÷ x constante), inversa (x · y constante) ou nem uma nem outra.
  function propClassificar(xs, ys) {
    const igual = arr => arr.every(v => Math.abs(v - arr[0]) <= 1e-9 * Math.max(1, Math.abs(arr[0])));
    const zeroX = xs.some(x => x === 0);
    const rz = zeroX ? null : xs.map((x, i) => ys[i] / x), pr = xs.map((x, i) => x * ys[i]);
    if (rz && igual(rz) && rz[0] !== 0) return { tipo: 'direta', k: rz[0], rz, pr };
    if (!zeroX && igual(pr) && pr[0] !== 0) return { tipo: 'inversa', k: pr[0], rz, pr };
    return { tipo: 'nenhuma', rz, pr };
  }
  function propAnalisarTipo() {
    const T = state.prop.tipo;
    if (!T.dados) T.dados = propTipoGerar(PROP_TIPO_FONTES[0]);
    const d = T.dados, c = propClassificar(d.xs, d.ys);
    const D = { modo: 'tipo', dados: d, x: d.x, y: d.y, xs: d.xs, ys: d.ys, tipo: c.tipo, k: c.k, rz: c.rz, pr: c.pr, escolha: T.escolha, revelado: !!T.revelado };
    // teste do dobro com os pares da própria tabela (x e 2x na tabela); senão, com o primeiro x
    let par = null;
    d.xs.forEach((x, i) => { const j = d.xs.findIndex(v => Math.abs(v - 2 * x) < 1e-9); if (j >= 0 && !par) par = [i, j]; });
    D.dobroPar = par;
    if (par) {
      const [i, j] = par, y0 = d.ys[i], y2 = d.ys[j], Ny = v => propNum(v, d.y); // (8b4: em reais, "R$ 6,50")
      D.dobroTexto = `x dobra (${propN(d.xs[i])} → ${propN(d.xs[j])}) e y vai de ${Ny(y0)} para ${Ny(y2)}: ` +
        (Math.abs(y2 - 2 * y0) < 1e-9 * Math.max(1, Math.abs(y2)) ? `dobra também (2 × ${Ny(y0)} = ${Ny(2 * y0)}) ✓` :
          Math.abs(y2 - y0 / 2) < 1e-9 * Math.max(1, Math.abs(y2)) ? `cai pela metade (${Ny(y0)} ÷ 2 = ${Ny(y0 / 2)})` : `não dobra (2 × ${Ny(y0)} = ${Ny(2 * y0)}) nem cai pela metade (${Ny(y0)} ÷ 2 = ${Ny(y0 / 2)}) ✗`);
    } else D.dobroTexto = 'Não há x e o dobro dele na tabela: compare y ÷ x e x · y em todas as linhas.';
    // (8b4: em reais, a constante de y ÷ x e o começo vão com "R$"; x · y em reais vezes x não é dinheiro: número)
    const din = !!(d.y && d.y.dinheiro);
    D.vereditoTexto = c.tipo === 'direta' ? `Diretamente proporcionais: y ÷ x = ${propNumA(c.k, d.y)} em todas as linhas (${din ? `preço = ${propDinA(c.k)} × ${propCol(d.x)}` : `y = ${propN(c.k)}x`}).` :
      c.tipo === 'inversa' ? `Inversamente proporcionais: x · y = ${propN(c.k)} em todas as linhas (y = ${propN(c.k)} ÷ x).` :
        'Nem uma nem outra: y ÷ x muda e x · y também muda.' + (d.b ? (din ? ` Aqui preço = ${propDin(d.b)} + ${propDin(d.a)} × ${propCol(d.x)}: já começa em ${propDin(d.b)} com 0 ${d.x.p}.` : ` Aqui y = ${propN(d.a)}x + ${propN(d.b)}: já começa em ${propN(d.b)} com x = 0.`) : '');
    return D;
  }
  function propTipoSortear(fonte, rnd) {
    const T = state.prop.tipo;
    if (fonte === undefined) { // outra fonte que não a de agora
      const atual = T.dados && T.dados.fonte, opc = PROP_TIPO_FONTES.filter(f => f !== atual);
      fonte = opc[Math.floor((rnd || Math.random)() * opc.length) % opc.length];
    }
    T.dados = propTipoGerar(fonte, rnd); T.escolha = null; T.revelado = false;
  }

  // ---- Quadro na cena ("O que a cena mostra") e painel de Resultados ----
  // Cada linha da tabela leva a cor do seu grupo (pq-g0…pq-g4; a linha do 0 do táxi e do estacionamento, pq-gz): a mesma
  // da casa e do ponto do gráfico.
  // valor do y na tabela: em reais, com 2 casas ("7,40"); o resto como sempre
  // (8b4: com o "R$": "R$ 7,40"; antes a tabela tirava o "R$", e dinheiro sem "R$" ensina a notação errada)
  function propYCel(v, u) { return propNumA(v, u); }
  // curto (8b4): a tabela da camada com o nome da coluna abreviado ("func. (x)"): com as unidades no contador, a cena
  // precisa de mais largura e a tabela cede (o quadro e Resultados ficam com o nome inteiro)
  function propTabelaHTML(D, completa, semDobro, curto) {
    const colX = curto ? (PC_ABREV[propCol(D.x)] || propCol(D.x)) : propCol(D.x), colY = curto ? (PC_ABREV[propCol(D.y)] || propCol(D.y)) : propCol(D.y);
    if (D.modo === 'tipo') {
      const rev = D.revelado;
      let h = `<table class="pq-tab"><tr><th>${colX} (x)</th><th>${colY} (y)</th>${rev ? '<th class="pq-nq">y ÷ x</th><th class="pq-nq">x · y</th>' : ''}</tr>`;
      D.xs.forEach((x, i) => {
        const muda = (arr, c) => arr && !arr.every(v => Math.abs(v - arr[0]) <= 1e-9 * Math.max(1, Math.abs(arr[0]))) ? ' class="pq-muda"' : '';
        h += `<tr class="pq-g${i % 5}"><td>${propN(x)}</td><td>${propYCel(D.ys[i], D.y)}</td>${rev ? `<td${muda(D.rz)}>${D.rz ? propNumA(D.rz[i], D.y) : '—'}</td><td${muda(D.pr)}>${propNa(D.pr[i])}</td>` : ''}</tr>`;
      });
      return h + '</table>';
    }
    let h = `<table class="pq-tab"><tr><th>${colX} (x)</th><th>${colY} (y)</th><th class="pq-nq">${D.inv ? 'x · y' : 'y ÷ x'}</th></tr>`;
    D.linhas.forEach((l, i) => {
      const q = l.papel === 'q', esconde = q && !D.revelado, vis = completa || D.visiveis[i];
      const xTxt = esconde && D.perg === 'x' ? '?' : propN(l.x), yTxt = esconde && D.perg === 'y' ? '?' : propYCel(l.y, D.y);
      // antes de animar, a constante fica para a turma (8c: na inversa, x · y)
      const rz = esconde || D.p === null ? '?' : D.inv ? propNa(l.x * l.y) : l.x === 0 ? '—' : propNumA(l.y / l.x, D.y);
      const cls = [pcGrupo(D, i).cls, vis ? '' : 'pq-vazia', l.ref ? 'pq-ref' : '', q ? 'pq-q' : '', (D.inv ? i === D.lc : i === D.ultimaVista) && D.p !== null && !D.revelado ? 'pq-agora' : ''].join(' ').replace(/\s+/g, ' ').trim();
      // linha que ainda não apareceu: só o x e "?" (como a casa vazia)
      if (!vis) { h += `<tr class="${cls}" data-linha="${i}"><td>${D.perg === 'x' && q ? '?' : propN(l.x)}</td><td>?</td><td></td></tr>`; return; }
      h += `<tr class="${cls}" data-linha="${i}"><td>${xTxt}</td><td>${yTxt}</td><td${D.nem && l.x !== 0 && !esconde ? ' class="pq-muda"' : ''}>${rz}</td></tr>`;
    });
    if (D.comDobro && !semDobro) {
      const d = D.dobro;
      const c3 = (x, y) => (D.inv ? propNa(x * y) : x ? propNumA(y / x, D.y) : '—');
      h += `<tr class="pq-dobro"><td>${propN(d.x0)}</td><td>${propYCel(d.y0, D.y)}</td><td>${c3(d.x0, d.y0)}</td></tr>`;
      h += `<tr class="pq-dobro"><td>${propN(d.x2)}</td><td>${propYCel(d.y2, D.y)}</td><td>${c3(d.x2, d.y2)}</td></tr>`;
    }
    return h + '</table>';
  }
  // Regra de três em frase ("3 está para 12 assim como 5 está para ?") e, logo abaixo, a conta.
  // curto (8b3): a versão que o quadro usa quando nada mais cabe (sem a frase; só a conta)
  function propRegraHTML(D, curto) {
    const X = D.x, Y = D.y, r = D.revelado, Ny = v => propNum(v, Y); // (8b4: em reais, "R$ 6,00 · 5")
    if (D.nem) {
      return (curto ? `<b>A conta é</b> ${D.formula}` : `<b>Regra de três não serve aqui:</b> com 0 ${X.p} já são ${propUn(D.b, Y)}. A conta é ${D.formula}`) +
        (r ? `: ${propUn(D.xQ, X)} → ${propNum(D.b, Y)} + ${propNum(D.a, Y)} × ${propN(D.xQ)} = <span class="pq-res">${propUn(D.yQ, Y)}</span>` : '') + '.';
    }
    if (D.inv) { // Fase 8c: x₁ · y₁ = x · ? (mais x, menos y): o produto não muda
      const un = (v, u) => propUn(v, u), fr = D.ex.frase || ((x, y, um) => `${x} ${um ? 'leva' : 'levam'} ${y}`); // (um: o x é 1 — "1 torneira enche")
      const frase = D.perg === 'y' ? `${fr(un(D.x1, X), un(D.y1, Y), D.x1 === 1)}; ${fr(un(D.xQ, X), '?', D.xQ === 1)}` : `${fr(un(D.x1, X), un(D.y1, Y), D.x1 === 1)}; ${fr('? ' + X.p, un(D.yQ, Y), false)}`;
      const conta = D.perg === 'y' ? `${propN(D.xQ)} · ? = ${propN(D.x1)} · ${propN(D.y1)}` + (r ? ` → ? = ${propN(D.k)} ÷ ${propN(D.xQ)} = <span class="pq-res">${D.respTexto}</span>` : '')
        : `? · ${propN(D.yQ)} = ${propN(D.x1)} · ${propN(D.y1)}` + (r ? ` → ? = ${propN(D.k)} ÷ ${propN(D.yQ)} = <span class="pq-res">${D.respTexto}</span>` : '');
      return (curto ? '<b>Regra de três inversa:</b> ' : `<b>Regra de três inversa</b> (mais ${X.p}, menos ${Y.p}): ${frase}<br>`) + `<span class="pq-conta">${conta}</span>`;
    }
    if (D.perg === 'y') {
      return (curto ? '<b>Regra de três:</b> ' : `<b>Regra de três:</b> ${propN(D.x1)} está para ${Ny(D.y1)} assim como ${propN(D.xQ)} está para ?<br>`) +
        `<span class="pq-conta">${propN(D.x1)} · ? = ${Ny(D.y1)} · ${propN(D.xQ)}` + (r ? ` → ? = ${Ny(D.y1 * D.xQ)} ÷ ${propN(D.x1)} = <span class="pq-res">${D.respTexto}</span>` : '') + '</span>';
    }
    return (curto ? '<b>Regra de três:</b> ' : `<b>Regra de três:</b> ${propN(D.x1)} está para ${Ny(D.y1)} assim como ? está para ${Ny(D.yQ)}<br>`) +
      `<span class="pq-conta">${Ny(D.y1)} · ? = ${propN(D.x1)} · ${Ny(D.yQ)}` + (r ? ` → ? = ${Ny(D.x1 * D.yQ)} ÷ ${Ny(D.y1)} = <span class="pq-res">${D.respTexto}</span>` : '') + '</span>';
  }
  function propDobroHTML(D, curto) {
    const d = D.dobro, X = D.x, Y = D.y;
    const ini = `<b>× 2:</b> ${propN(d.x0)} → ${propN(d.x2)} ${X.p}; ${propNum(d.y0, Y)} → ${propNum(d.y2, Y)}`;
    if (D.inv) return `${ini} = metade de ${propN(d.y0)} ✓` + (curto ? '' : ` (o dobro de ${X.p}, a metade de ${Y.p})`); // (8c)
    return d.ok ? `${ini} = 2 × ${propNum(d.y0, Y)} ✓` + (curto ? '' : ' (dobrou x, dobrou y)') : `${ini}, mas o dobro seria ${propNum(2 * d.y0, Y)} ✗` + (curto ? '' : ' (dobrar x não dobrou y)');
  }
  // "A cada bolo: 4 ovos." (com k inteiro, por unidade; senão, pela referência: "A cada 5 pessoas: 2 xícaras de flocão.")
  function propCadaHTML(D) {
    const X = D.x, Y = D.y;
    if (D.inv) return `Mais ${X.p}, menos ${Y.p}: ${propCol(X)} × ${propCol(Y)} dá sempre ${D.kTexto}.`; // (8c)
    if (Number.isInteger(Lab.arred(D.k, 9)) || Y.dinheiro) return `A cada ${X.s}: ${propUn(D.k, Y)}.`;
    return `A cada ${propUn(D.x1, X)}: ${propUn(D.y1, Y)}.`;
  }
  // Nome curto de uma grandeza para o celular ("L etanol" → "etanol", "xícaras de flocão" → "xícaras").
  function propNomeCurto(u) { if (u.dinheiro) return 'preço'; const c = u.curto || u.p; return /\s/.test(c) ? c.split(' ').slice(-1)[0] : c; }
  // Linhas do quadro no celular: a constante e a pergunta, nas versões que cabem na faixa (96 px; baixa: 58 px) sem rolar.
  function propCelVariantes(D) {
    if (D.modo === 'tipo') {
      const k = D.revelado ? (D.tipo === 'direta' ? 'Direta' : D.tipo === 'inversa' ? 'Inversa' : 'Nem uma nem outra') : 'Direta? Inversa? Nem uma nem outra?';
      return [[k, D.revelado ? D.vereditoTexto : 'Decidam pela tabela.'], [k, D.revelado ? '' : 'Decidam pela tabela.'], [k, '']]; // 8b3: só o título (a letra ficou mais larga)
    }
    const kv = D.nem ? 'y ÷ x muda' : D.inv ? `${propNomeCurto(D.x)} × ${propNomeCurto(D.y)} = ${D.p === null ? '?' : propNa(D.k)}` : `${propNomeCurto(D.y)} ÷ ${propNomeCurto(D.x)} = ${D.p === null ? '?' : propNumA(D.k, D.y)}`;
    const kc = D.nem ? 'y ÷ x muda' : D.inv ? `x · y = ${D.p === null ? '?' : propNa(D.k)}` : `y ÷ x = ${D.p === null ? '?' : propNumA(D.k, D.y)}`;
    const perg = (un, curto) => D.perg === 'y' ? `${un(D.xQ, D.x)} → ${D.revelado ? '<b>' + D.respTexto + '</b>' : '? ' + (D.y.dinheiro ? 'reais' : curto ? propNomeCurto(D.y) : D.y.p)}` :
      `${D.revelado ? '<b>' + D.respTexto + '</b>' : '? ' + (curto ? propNomeCurto(D.x) : D.x.p)} → ${un(D.yQ, D.y)}`;
    const dob = D.comDobro ? ` · × 2 ${D.dobro.ok ? '✓' : '✗'}` : '';
    return [[kv, perg(propUn) + dob], [kc, perg(propUn) + dob], [kc, perg(pcUnCurta, true) + dob]];
  }
  // Altura estimada (px) das linhas do celular, na largura da faixa: [altura, disponível].
  function pqCelAltura(D, v) {
    if (!D) return [0, 0];
    const W = window.innerWidth || 360, comp = document.body.classList.contains('quadro-compacto');
    const larg = W - 16 - 12 - 88 - 12, disp = (comp ? EQ_QUADRO_COMPACTO : EQ_QUADRO_CEL) - 12;
    const linhas = (t, f) => { const txt = String(t).replace(/<[^>]+>/g, ''); if (!txt) return 0; let n = 1, w = 0; txt.split(' ').forEach(p => { const pw = pcLarg(p + ' ', f); if (w + pw > larg && w > 0) { n++; w = pw; } else w += pw; }); return n; };
    const vs = propCelVariantes(D), [k, c] = vs[v === undefined ? propCelEscolha(D) : v];
    const alt = (comp ? 0 : linhas(k, 17) * Math.ceil(17 * 1.25)) + linhas(c, 14) * Math.ceil(14 * 1.35);
    return [alt, disp];
  }
  function propCelEscolha(D) {
    const vs = propCelVariantes(D);
    for (let v = 0; v < vs.length; v++) { const [a, d] = pqCelAltura(D, v); if (a <= d) return v; }
    return vs.length - 1;
  }
  // Altura estimada (px) de um bloco do quadro no computador, na largura dele.
  function pqLetras() {
    const W = window.innerWidth || 1366, aula = document.body.classList.contains('modo-aula');
    return { f: pcLetras().f, k: W >= 1600 ? (aula ? 32 : 28) : (aula ? 26 : 22) };
  }
  function pqLinhas(t, f, larg) {
    const txt = String(t).replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '_');
    // (0,9 da largura estimada: pcLarg guarda folga para uma linha só; aqui conta quebras de muitas palavras)
    return txt.split('\n').reduce((n, par) => { let k = 1, w = 0; par.trim().split(/\s+/).forEach(p => { const pw = pcLarg(p + ' ', f) * 0.9; if (w + pw > larg && w > 0) { k++; w = pw; } else w += pw; }); return n + k; }, 0);
  }
  function pqAltura(b, larg, L) {
    if (b.tab) { const n = ((b.usarAlt ? b.alt : b.h).match(/<tr/g) || []).length; return n * Math.ceil(L.f * 1.2 + 7) + 16; }
    const t = b.usarAlt ? b.alt : b.usarCurto ? b.curto : b.h;
    if (b.k) { const m = t.match(/^(.*?)<small>(.*)<\/small>$/); const a = m ? m[1] : t, c = m ? m[2] : ''; return pqLinhas(a, L.k, larg) * Math.ceil(L.k * 1.25) + (c ? pqLinhas(c, L.f, larg) * Math.ceil(L.f * 1.35) : 0) + 2; }
    return pqLinhas(t, L.f, larg) * Math.ceil(L.f * 1.35) + (b.c === 'pq-regra' ? 13 : 6);
  }
  // Tira do quadro (no computador) os blocos de menor prioridade até tudo caber sem rolar; o título fica curto antes de sair.
  function pqCaber(B, D) {
    if (window.innerWidth <= 900) return;
    const el = document.getElementById('propQuadro');
    const r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : null;
    if (!r || !(r.height > 0) || r.height >= window.innerHeight - 1) return; // sem medida (DOM falso antigo)
    const larg = r.width - 28 - 2, disp = r.height - 24 - 8 - 44 - 2, L = pqLetras();
    const total = () => B.reduce((s2, b) => s2 + (b.fora ? 0 : pqAltura(b, larg, L)), 0);
    // a tabela (p ≥ 90, nunca sai) troca, na vez dela (pAlt), pela versão sem as linhas do × 2
    // (8b3: os blocos que nunca saem — p ≥ 90 — e têm versão curta ficam curtos na vez dela, pCurto)
    const chave = b => (b.alt ? b.pAlt : b.p >= 90 ? b.pCurto : b.p);
    const ordem = B.filter(b => b.p < 90 || b.alt || b.curto).sort((a, b) => chave(a) - chave(b));
    for (const b of ordem) {
      if (total() <= disp) break;
      if (b.alt) { b.usarAlt = true; continue; }
      if (b.curto && !b.usarCurto) { b.usarCurto = true; if (total() <= disp) break; }
      if (b.p < 90) b.fora = true;
    }
    B.altura = total(); B.disp = disp; void D;
  }
  function updatePropPanel(D) {
    const qd = document.getElementById('propQuadroLinhas'), info = document.getElementById('propQuadroInfo');
    const bA = document.getElementById('propQuadroAnimar'), bD = document.getElementById('propQuadroDobro');
    const icoA = bA.querySelector('.pq-ico'), rotA = bA.querySelector('.eq-passo-rot');
    const tabNaCamada = !!(pcCena && pcCena.tabNaCamada);
    const cel = propCelVariantes(D)[propCelEscolha(D)];
    let h = '';
    if (D.modo === 'tipo') {
      h += `<div class="pq-titulo">🤔 Que tipo é? · ${D.dados.fonte === 'digitada' ? 'tabela digitada' : 'tabela sem o nome'}</div>`;
      h += `<div class="pq-k${D.revelado && D.tipo === 'nenhuma' ? ' pq-muda' : ''}">${D.revelado ? (D.tipo === 'direta' ? 'Direta' : D.tipo === 'inversa' ? 'Inversa' : 'Nem uma nem outra') : 'Direta? Inversa? Nem uma nem outra?'}</div>`;
      if (!tabNaCamada) h += propTabelaHTML(D);
      if (D.revelado) {
        h += `<div class="pq-dobro">${D.dobroTexto}</div><div class="pq-veredito${D.tipo === 'nenhuma' ? ' pq-nao' : ''}">${D.vereditoTexto}</div>`;
        if (D.escolha) h += `<div class="pq-veredito${D.escolha === D.tipo ? '' : ' pq-nao'}">A turma disse: ${D.escolha === 'direta' ? 'direta' : D.escolha === 'inversa' ? 'inversa' : 'nem uma nem outra'} ${D.escolha === D.tipo ? '✓' : '✗'}</div>`;
      } else if (D.escolha) h += `<div class="pq-veredito">A turma disse: ${D.escolha === 'direta' ? 'direta' : D.escolha === 'inversa' ? 'inversa' : 'nem uma nem outra'}. Revele para conferir.</div>`;
      h += `<div class="pq-k pq-cel pq-cel-k${D.revelado && D.tipo === 'nenhuma' ? ' pq-muda' : ''}">${cel[0]}</div><div class="pq-cel-linha pq-cel">${cel[1]}</div>`;
      qd.innerHTML = h;
      icoA.textContent = '🔍'; rotA.textContent = ' Revelar';
      bA.setAttribute('aria-label', 'Revelar o tipo'); bA.title = 'Revelar o tipo';
      bD.textContent = '🎲'; bD.setAttribute('aria-label', 'Outra tabela'); bD.title = 'Outra tabela'; bD.classList.remove('active');
      info.textContent = D.revelado ? 'revelado' : '';
      const res = document.getElementById('propTipoRes');
      res.innerHTML = D.revelado ? propTabelaHTML(D) + `<div class="pq-dobro">${D.dobroTexto}</div><div class="pq-veredito">${D.vereditoTexto}</div>` : propTabelaHTML(D) + '<div class="pq-veredito">O tipo aparece aqui depois de “Revelar”.</div>';
      document.querySelectorAll('.prop-tipo-esc').forEach(b => { const on = b.dataset.esc === D.escolha; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      updateShapeNameBanner(null);
      return;
    }
    const X = D.x, Y = D.y;
    // blocos (com a prioridade: no quadro baixo do modo aula, os de menor prioridade saem para não precisar rolar)
    const B = [];
    B.push({ p: 4, c: 'pq-titulo', h: `O que a cena mostra · ${PROP_ICONE[D.sit] || ''} ${D.ex.titulo}`, curto: 'O que a cena mostra' });
    // a constante (nunca sai; sem a linha pequena de baixo, se faltar lugar)
    if (D.nem) B.push({ p: 99, c: 'pq-k pq-muda', h: `y ÷ x muda <small>${D.formula}</small>`, k: true, alt: 'y ÷ x muda', pAlt: 6 });
    else if (D.inv) { const kk = `${propCol(X)} × ${propCol(Y)} = ${D.p === null ? '?' : propNa(D.k)}`; // (8c: o produto, que não muda)
      B.push({ p: 99, c: 'pq-k', h: `${kk} <small>${D.p === null ? 'anime para ver a constante' : D.kTexto}</small>`, k: true, alt: kk, pAlt: 6 }); }
    else { const kk = `${Y.dinheiro ? 'preço' : propCol(Y)} ÷ ${propCol(X)} = ${D.p === null ? '?' : propNumA(D.k, Y)}`; // (8b4: "preço ÷ cadernos = R$ 7,00")
      B.push({ p: 99, c: 'pq-k', h: `${kk} <small>${D.p === null ? 'anime para ver a constante' : D.kTexto}</small>`, k: true, alt: kk, pAlt: 6 }); }
    if (!tabNaCamada) B.push({ p: 98, tab: true, h: propTabelaHTML(D), alt: D.comDobro ? propTabelaHTML(D, false, true) : null, pAlt: 5 });
    if (D.p !== null && !D.nem) B.push({ p: 3, c: 'pq-frase', h: propCadaHTML(D) });
    if (D.nem) B.push({ p: 95, c: 'pq-frase', h: `O gráfico é uma reta que começa em ${propNum(D.b, Y)}, não no zero.` });
    B.push({ p: 97, c: 'pq-regra', h: propRegraHTML(D), curto: propRegraHTML(D, true), pCurto: 8 }); // 8b3: sem a frase, se nada mais couber
    if (D.comDobro) B.push({ p: 96, c: 'pq-dobro', h: propDobroHTML(D), curto: propDobroHTML(D, true), pCurto: 9 }); // o × 2 foi pedido: não sai (fica curto)
    else if (D.nem && D.p !== null) B.push({ p: 2, c: 'pq-frase', h: 'Dobrar x não dobra y (teste com × 2).' });
    if (!D.nem && D.p !== null) B.push({ p: 2, c: 'pq-frase', h: D.inv ? `O gráfico é uma curva que desce e nunca chega ao zero; cada ponto faz um retângulo de área ${propNa(D.k)}.` : 'O gráfico é uma reta que sai do zero.' });
    if (D.revelado) B.push(D.nem ? { p: 7, c: 'pq-veredito pq-nao', h: 'Não é proporcional (nem direta nem inversa): y ÷ x muda.' } : D.inv ? { p: 7, c: 'pq-veredito', h: `É proporcionalidade inversa: x · y é sempre ${propNa(D.k)}.` } : { p: 7, c: 'pq-veredito', h: `É proporcionalidade direta: y ÷ x é sempre ${propNumA(D.k, Y)}.` });
    if (D.avisoResp && D.revelado) B.push({ p: 1, c: 'pq-dobro', h: '⚠ ' + D.avisoResp });
    pqCaber(B, D);
    B.forEach(b => { if (!b.fora) h += b.tab ? (b.usarAlt ? b.alt : b.h) : `<div class="${b.c}">${b.usarAlt ? b.alt : b.usarCurto ? b.curto : b.h}</div>`; });
    propQuadroBlocos = B;
    h += `<div class="pq-k pq-cel pq-cel-k${D.nem ? ' pq-muda' : ''}">${cel[0]}</div><div class="pq-cel-linha pq-cel">${cel[1]}</div>`;
    qd.innerHTML = h;
    const an = state.prop.anim;
    icoA.textContent = an.rodando ? '⏸' : (D.revelado ? '↺' : '▶');
    rotA.textContent = an.rodando ? ' Pausar' : (D.revelado ? ' Animar de novo' : (D.p !== null ? ' Continuar' : ' Animar'));
    bA.setAttribute('aria-label', rotA.textContent.trim() + ' (tecla M)'); bA.title = bA.getAttribute('aria-label');
    bD.textContent = '× 2'; bD.setAttribute('aria-label', 'Teste do dobro (× 2)'); bD.title = 'Teste do dobro: dobra x';
    bD.classList.toggle('active', !!state.prop.dobro); bD.setAttribute('aria-pressed', state.prop.dobro ? 'true' : 'false');
    info.textContent = D.p === null ? '' : `${D.inv ? D.feitas : Math.min(D.ultimaVista + 1, D.n)}/${D.n}`;
    const ba = document.getElementById('propAnimarBtn');
    if (ba) ba.textContent = icoA.textContent + rotA.textContent;
    const bd = document.getElementById('propDobroBtn');
    if (bd) { bd.classList.toggle('active', !!state.prop.dobro); bd.setAttribute('aria-pressed', state.prop.dobro ? 'true' : 'false'); }
    // Resultados (painel): a tabela inteira até agora, a constante, a fórmula, a regra de três
    document.getElementById('propSitTitulo').innerHTML = `<span class="ico">◆</span> ${D.def.nome} — ${D.nem ? 'nem uma nem outra' : D.inv ? 'proporção inversa' : 'proporção direta'}`;
    const kLab = document.getElementById('propStatK').parentNode.querySelector('.lab'); if (kLab) kLab.textContent = D.inv ? 'Constante (x · y)' : 'Constante (y ÷ x)'; // (8c)
    document.getElementById('propStatK').textContent = D.nem ? 'muda (não é constante)' : (D.p === null ? '? (anime)' : D.kTexto);
    document.getElementById('propStatFormula').textContent = D.p === null && !D.nem ? '? (anime)' : D.formula;
    document.getElementById('propStatResp').textContent = D.revelado ? D.respTexto : 'anime para descobrir';
    document.getElementById('propResLinhas').innerHTML = propTabelaHTML(D) + `<div class="pq-regra">${propRegraHTML(D)}</div>` + (D.comDobro ? `<div class="pq-dobro">${propDobroHTML(D)}</div>` : '');
    updateShapeNameBanner(null); // o quadro faz o papel do letreiro
  }

  // ---- Fase 8b2: figuras da cena (img/prop/) e o substituto desenhado de cada uma ----
  // Lista única: nome → { src (arquivo), bb (caixa do objeto no quadrado da imagem: x0, x1, y0; o objeto sempre encosta
  // na base, y1 = 1), svg (substituto: um desenho simples, reconhecível, no mesmo lugar do quadrado) }. Enquanto o arquivo
  // não existir (o lote 2 ainda não chegou), a imagem falha (error) e a figura passa a usar o substituto; quando o
  // arquivo for copiado para img/prop/ com o mesmo nome, ele aparece sem mexer no código.
  const PC_SVG = (corpo) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' + corpo + '</svg>';
  const PC_PESSOA = (pele, cabelo, blusa, calca, extra) => PC_SVG(
    `<rect x="40" y="58" width="8" height="38" rx="3" fill="${calca}"/><rect x="52" y="58" width="8" height="38" rx="3" fill="${calca}"/>` +
    `<rect x="36" y="34" width="28" height="30" rx="8" fill="${blusa}"/><circle cx="50" cy="24" r="10" fill="${pele}"/>` +
    `<path d="M40 22 q10 -14 20 0 q-2 -6 -10 -7 q-8 1 -10 7z" fill="${cabelo}"/>${extra || ''}`);
  const PROP_FIG = {
    pessoa: { src: 'img/prop/prop-pessoa.webp', bb: [0.35, 0.65, 0.15], svg: PC_PESSOA('#f1c7a0', '#6b3f1f', '#ffffff', '#c9b48f') },
    pessoaMenina: { src: 'img/prop/prop-pessoa-menina.webp', bb: [0.29, 0.71, 0.15], svg: PC_PESSOA('#f1c7a0', '#7a4420', '#ffffff', '#c9b48f', '<circle cx="37" cy="20" r="5" fill="#7a4420"/><circle cx="63" cy="20" r="5" fill="#7a4420"/>') },
    pessoaAdulta: { src: 'img/prop/prop-pessoa-adulta.webp', bb: [0.33, 0.67, 0.15], svg: PC_PESSOA('#e8b88f', '#5a3418', '#f4f4f4', '#b8a27a', '<rect x="40" y="22" width="20" height="16" rx="6" fill="#5a3418" opacity="0.6"/>') },
    funcionario: { src: 'img/prop/prop-funcionario.webp', bb: [0.3, 0.7, 0.15], svg: PC_PESSOA('#f1c7a0', '#6b3f1f', '#3d7fd6', '#2f5fa8', '<path d="M38 20 q12 -16 24 0z" fill="#ffc72c"/><rect x="36" y="19" width="28" height="4" rx="2" fill="#f0a800"/>') },
    caminhante: { src: 'img/prop/prop-caminhante.webp', bb: [0.29, 0.71, 0.15], svg: PC_SVG('<path d="M46 58 l-10 38 h8 l8 -30z" fill="#3b6fb6"/><path d="M52 58 l12 38 h-8 l-10 -30z" fill="#2f5fa8"/><rect x="38" y="34" width="24" height="28" rx="8" fill="#f08a24"/><circle cx="50" cy="24" r="10" fill="#f1c7a0"/><path d="M39 21 q11 -15 22 0z" fill="#2f6fd0"/><rect x="50" y="18" width="16" height="4" rx="2" fill="#2f6fd0"/>') },
    nadador: { src: 'img/prop/prop-nadador.webp', bb: [0.04, 0.96, 0.49], svg: PC_SVG('<path d="M4 90 q48 -10 92 0" stroke="#8fdcff" stroke-width="4" fill="none"/><rect x="26" y="66" width="46" height="14" rx="7" fill="#e0483e"/><circle cx="80" cy="70" r="9" fill="#f1c7a0"/><path d="M71 68 q9 -13 18 0z" fill="#2f6fd0"/><rect x="8" y="70" width="22" height="6" rx="3" fill="#f1c7a0"/><rect x="60" y="56" width="30" height="6" rx="3" fill="#f1c7a0" transform="rotate(-18 60 59)"/>') },
    xicara: { src: 'img/prop/prop-xicara-cuscuz.webp', bb: [0.04, 0.96, 0.24], svg: PC_SVG('<ellipse cx="50" cy="92" rx="44" ry="7" fill="#e9eef5"/><path d="M22 46 h52 l-6 40 h-40z" fill="#ffffff"/><path d="M74 54 q16 2 10 18 q-4 6 -12 4" stroke="#ffffff" stroke-width="6" fill="none"/><ellipse cx="48" cy="44" rx="27" ry="16" fill="#f4c542"/><circle cx="40" cy="38" r="2" fill="#d99a1e"/><circle cx="55" cy="36" r="2" fill="#d99a1e"/>') },
    bolo: { src: 'img/prop/prop-bolo.webp', bb: [0.04, 0.96, 0.29], svg: PC_SVG('<ellipse cx="50" cy="90" rx="46" ry="8" fill="#f2f2f2"/><rect x="16" y="46" width="68" height="40" rx="8" fill="#7b4a2a"/><ellipse cx="50" cy="46" rx="34" ry="12" fill="#5a331c"/><path d="M16 50 q8 12 16 0 q9 12 18 0 q9 12 17 0 q9 12 17 0" fill="#5a331c"/>') },
    ovo: { src: 'img/prop/prop-ovo.webp', bb: [0.19, 0.81, 0.15], svg: PC_SVG('<ellipse cx="50" cy="58" rx="30" ry="40" fill="#f6ecd6"/><ellipse cx="40" cy="42" rx="7" ry="11" fill="#ffffff" opacity="0.7"/>') },
    copoSuco: { src: 'img/prop/prop-copo-suco.webp', bb: [0.24, 0.76, 0.15], svg: PC_SVG('<path d="M26 16 h48 l-5 82 h-38z" fill="#dfe9f5" opacity="0.6"/><path d="M28 30 h44 l-4 66 h-36z" fill="#f5a623"/>') },
    copoVazio: { src: 'img/prop/prop-copo-vazio.webp', bb: [0.24, 0.76, 0.15], svg: PC_SVG('<path d="M26 16 h48 l-5 82 h-38z" fill="#dfe9f5" opacity="0.55" stroke="#ffffff" stroke-width="2"/>') },
    jarra: { src: 'img/prop/prop-jarra-vazia.webp', bb: [0.13, 0.86, 0.15], svg: PC_SVG('<path d="M24 16 h40 l8 10 q-6 10 -4 24 q6 20 4 48 h-44 q-6 -28 2 -50 q2 -14 -6 -32z" fill="#dfe9f5" opacity="0.45" stroke="#ffffff" stroke-width="2"/><path d="M70 34 q18 4 14 26 q-3 12 -14 14" stroke="#ffffff" stroke-width="4" fill="none"/>') },
    pao: { src: 'img/prop/prop-pao.webp', bb: [0.04, 0.96, 0.35], svg: PC_SVG('<ellipse cx="50" cy="70" rx="46" ry="28" fill="#e0a04a"/><path d="M28 60 l10 -10 M46 58 l10 -10 M64 60 l10 -10" stroke="#fbe2b0" stroke-width="5" stroke-linecap="round"/>') },
    caderno: { src: 'img/prop/prop-caderno.webp', bb: [0.08, 0.92, 0.15], svg: PC_SVG('<rect x="14" y="16" width="72" height="82" rx="6" fill="#3566d6"/><rect x="20" y="22" width="60" height="70" rx="3" fill="#4a7bea"/><g fill="#d8dee9"><circle cx="14" cy="26" r="3"/><circle cx="14" cy="40" r="3"/><circle cx="14" cy="54" r="3"/><circle cx="14" cy="68" r="3"/><circle cx="14" cy="82" r="3"/></g>') },
    biscoito: { src: 'img/prop/prop-pacote-biscoito.webp', bb: [0.18, 0.82, 0.15], svg: PC_SVG('<path d="M20 16 h60 l-4 6 l4 6 v64 l-4 6 h-52 l-4 -6 v-64 l4 -6z" fill="#f7a21b"/><path d="M22 44 q28 -12 56 0 v14 q-28 -12 -56 0z" fill="#ffd45a"/><circle cx="50" cy="72" r="9" fill="#c9762a"/>') },
    torneira: { src: 'img/prop/prop-torneira.webp', bb: [0.04, 0.96, 0.36], svg: PC_SVG('<rect x="4" y="44" width="12" height="30" rx="4" fill="#9aa8c0"/><rect x="14" y="52" width="60" height="14" rx="7" fill="#c3cddd"/><path d="M62 52 q24 0 24 26 v20 h-12 v-18 q0 -12 -12 -12z" fill="#c3cddd"/><rect x="40" y="38" width="8" height="16" fill="#9aa8c0"/><rect x="30" y="34" width="28" height="6" rx="3" fill="#c3cddd"/>') },
    gota: { src: 'img/prop/prop-gota.webp', bb: [0.21, 0.79, 0.15], svg: PC_SVG('<path d="M50 16 q30 40 28 56 q-2 26 -28 26 q-26 0 -28 -26 q-2 -16 28 -56z" fill="#5fc3f4"/><ellipse cx="40" cy="66" rx="5" ry="9" fill="#ffffff" opacity="0.6"/>') },
    balde: { src: 'img/prop/prop-balde.webp', bb: [0.1, 0.9, 0.15], svg: PC_SVG('<path d="M14 30 h72 l-10 68 h-52z" fill="#2f8fdf"/><ellipse cx="50" cy="30" rx="36" ry="8" fill="#5fb0f0"/><path d="M14 32 q36 50 72 0" stroke="#aab4c3" stroke-width="4" fill="none"/>') },
    chuveiro: { src: 'img/prop/prop-chuveiro.webp', bb: [0.04, 0.96, 0.42], svg: PC_SVG('<rect x="4" y="52" width="40" height="10" rx="5" fill="#e6ebf2"/><path d="M40 46 h44 q8 0 8 10 v26 h-52z" fill="#ffffff"/><rect x="44" y="82" width="44" height="12" rx="4" fill="#d5dce6"/><g fill="#7a8aa6"><circle cx="52" cy="88" r="1.6"/><circle cx="60" cy="88" r="1.6"/><circle cx="68" cy="88" r="1.6"/><circle cx="76" cy="88" r="1.6"/><circle cx="84" cy="88" r="1.6"/></g>') },
    relogio: { src: 'img/prop/prop-relogio.webp', bb: [0.07, 0.92, 0.15], svg: PC_SVG('<circle cx="49.5" cy="57.5" r="42" fill="#8ec1f0"/><circle cx="49.5" cy="57.5" r="36" fill="#ffffff"/><g stroke="#6c85ad" stroke-width="3"><path d="M49.5 25 v6 M49.5 84 v6 M17 57.5 h6 M76 57.5 h6"/></g>') },
    bone: { src: 'img/prop/prop-bone.webp', bb: [0.04, 0.96, 0.34], svg: PC_SVG('<path d="M22 80 q0 -44 34 -44 q30 0 30 40z" fill="#e0483e"/><path d="M4 86 q20 -14 48 -8 q-10 14 -48 8z" fill="#c23a31"/><circle cx="56" cy="36" r="4" fill="#c23a31"/>') },
    taxi: { src: 'img/prop/prop-taxi.webp', bb: [0.04, 0.96, 0.46], svg: PC_SVG('<rect x="6" y="66" width="88" height="20" rx="8" fill="#ffc72c"/><path d="M24 66 l10 -14 h30 l10 14z" fill="#ffd95e"/><path d="M30 64 l7 -9 h10 v9z M52 64 v-9 h10 l7 9z" fill="#9fd4f4"/><rect x="42" y="47" width="16" height="6" rx="2" fill="#ffffff"/><circle cx="26" cy="88" r="9" fill="#333b4a"/><circle cx="74" cy="88" r="9" fill="#333b4a"/>') },
    taximetro: { src: 'img/prop/prop-taximetro.webp', bb: [0.04, 0.96, 0.29], svg: PC_SVG('<rect x="4" y="30" width="92" height="68" rx="10" fill="#4a505c"/><rect x="24" y="42" width="52" height="30" rx="4" fill="#1d2530"/><rect x="80" y="44" width="10" height="8" rx="2" fill="#e0483e"/><rect x="80" y="58" width="10" height="8" rx="2" fill="#ffc72c"/><rect x="14" y="82" width="14" height="8" rx="2" fill="#e0483e"/><rect x="66" y="82" width="12" height="8" rx="2" fill="#3566d6"/>') },
    carro: { src: 'img/prop/prop-carro.webp', bb: [0.04, 0.96, 0.35], svg: PC_SVG('<rect x="6" y="60" width="88" height="24" rx="10" fill="#e0483e"/><path d="M22 60 l12 -20 h32 l12 20z" fill="#ef6a5f"/><path d="M30 58 l8 -13 h10 v13z M52 58 v-13 h10 l8 13z" fill="#9fd4f4"/><circle cx="26" cy="86" r="10" fill="#333b4a"/><circle cx="74" cy="86" r="10" fill="#333b4a"/>') },
    moto: { src: 'img/prop/prop-moto.webp', bb: [0.04, 0.96, 0.36], svg: PC_SVG('<circle cx="22" cy="80" r="15" fill="none" stroke="#333b4a" stroke-width="7"/><circle cx="78" cy="80" r="15" fill="none" stroke="#333b4a" stroke-width="7"/><path d="M22 80 l18 -22 h26 l12 22" stroke="#9aa8c0" stroke-width="5" fill="none"/><path d="M36 56 q16 -12 34 0 v10 h-34z" fill="#e0483e"/><path d="M66 50 l10 -12 h8" stroke="#333b4a" stroke-width="5" fill="none"/><rect x="38" y="50" width="20" height="6" rx="3" fill="#1d2530"/>') },
    placaKm: { src: 'img/prop/prop-placa-km.webp', bb: [0.2, 0.8, 0.15], svg: PC_SVG('<rect x="46" y="50" width="8" height="48" fill="#9aa8c0"/><rect x="20" y="16" width="60" height="38" rx="6" fill="#1f8a4c" stroke="#ffffff" stroke-width="3"/>') },
    placaP: { src: 'img/prop/prop-placa-estacionamento.webp', bb: [0.2, 0.8, 0.15], svg: PC_SVG('<rect x="46" y="56" width="8" height="42" fill="#9aa8c0"/><rect x="20" y="16" width="60" height="44" rx="8" fill="#2f6fd0" stroke="#ffffff" stroke-width="3"/>') },
    impressora: { src: 'img/prop/prop-impressora.webp', bb: [0.04, 0.96, 0.3], svg: PC_SVG('<rect x="24" y="30" width="52" height="22" fill="#ffffff"/><rect x="6" y="48" width="88" height="36" rx="8" fill="#6c7a92"/><rect x="18" y="76" width="64" height="22" fill="#f4f6fa"/><rect x="70" y="56" width="12" height="6" rx="2" fill="#3ecf8e"/><path d="M26 84 h48 M26 90 h40" stroke="#a9b7d1" stroke-width="2"/>') },
    folha: { src: 'img/prop/prop-folha.webp', bb: [0.15, 0.85, 0.15], svg: PC_SVG('<path d="M18 16 h48 l16 16 v66 h-64z" fill="#ffffff"/><path d="M66 16 v16 h16z" fill="#d8dee9"/><path d="M28 46 h44 M28 58 h44 M28 70 h44 M28 82 h30" stroke="#a9b7d1" stroke-width="3"/>') },
    galaoGasolina: { src: 'img/prop/prop-galao-gasolina.webp', bb: [0.12, 0.88, 0.15], svg: PC_SVG('<path d="M14 30 l14 -14 h36 v10 h10 q12 0 12 12 v60 h-72z" fill="#e0483e"/><rect x="40" y="8" width="14" height="12" rx="2" fill="#c23a31"/><path d="M24 44 l52 44 M76 44 l-52 44" stroke="#c23a31" stroke-width="4"/>') },
    galaoEtanol: { src: 'img/prop/prop-galao-etanol.webp', bb: [0.12, 0.88, 0.15], svg: PC_SVG('<path d="M14 30 l14 -14 h36 v10 h10 q12 0 12 12 v60 h-72z" fill="#2fa86a"/><rect x="40" y="8" width="14" height="12" rx="2" fill="#238552"/><path d="M24 44 l52 44 M76 44 l-52 44" stroke="#238552" stroke-width="4"/>') },
    bomba: { src: 'img/prop/prop-bomba-combustivel.webp', bb: [0.15, 0.85, 0.15], svg: PC_SVG('<rect x="18" y="16" width="44" height="82" rx="6" fill="#e0483e"/><rect x="24" y="24" width="32" height="20" rx="3" fill="#1d2530"/><rect x="12" y="92" width="56" height="6" fill="#6c7a92"/><path d="M62 40 q18 0 18 18 v24 q0 8 -6 8" stroke="#333b4a" stroke-width="5" fill="none"/><rect x="66" y="84" width="10" height="12" rx="2" fill="#333b4a"/>') },
    garrafa: { src: 'img/prop/prop-garrafa-suco.webp', bb: [0.3, 0.7, 0.15], svg: PC_SVG('<rect x="42" y="16" width="16" height="12" rx="2" fill="#3ecf8e"/><path d="M42 28 h16 v10 q12 6 12 20 v40 h-40 v-40 q0 -14 12 -20z" fill="#f5a623"/><rect x="32" y="60" width="36" height="20" fill="#ffffff" opacity="0.85"/>') },
    // Fase 8c (inversas): caixas medidas no canal alfa das figuras do ramo figuras-prop (commit 6e4241d)
    pedreiro: { src: 'img/prop/inv-pedreiro.webp', bb: [0.23, 0.77, 0.15], svg: PC_PESSOA('#f1c7a0', '#6b3f1f', '#6fa8dc', '#3d6fb6', '<path d="M38 20 q12 -16 24 0z" fill="#ffc72c"/><rect x="36" y="19" width="28" height="4" rx="2" fill="#f0a800"/>') },
    muro: { src: 'img/prop/inv-muro.webp', bb: [0.1, 0.9, 0.15], svg: PC_SVG('<rect x="12" y="16" width="76" height="82" rx="3" fill="#c8643c"/><g stroke="#f3d5c4" stroke-width="2"><path d="M12 32 h76 M12 48 h76 M12 64 h76 M12 80 h76"/><path d="M40 16 v16 M64 32 v16 M40 48 v16 M64 64 v16 M40 80 v18"/></g>') },
    carroAzul: { src: 'img/prop/inv-carro-azul.webp', bb: [0.03, 0.97, 0.46], svg: PC_SVG('<rect x="6" y="66" width="88" height="22" rx="10" fill="#2f6fd0"/><path d="M24 66 l12 -16 h28 l12 16z" fill="#4a86e0"/><circle cx="28" cy="88" r="9" fill="#333b4a"/><circle cx="72" cy="88" r="9" fill="#333b4a"/>') },
    carroLaranja: { src: 'img/prop/inv-carro-laranja.webp', bb: [0.03, 0.97, 0.46], svg: PC_SVG('<rect x="6" y="66" width="88" height="22" rx="10" fill="#f0891c"/><path d="M24 66 l12 -16 h28 l12 16z" fill="#f5a64d"/><circle cx="28" cy="88" r="9" fill="#333b4a"/><circle cx="72" cy="88" r="9" fill="#333b4a"/>') },
    bandeira: { src: 'img/prop/inv-bandeira-chegada.webp', bb: [0.19, 0.81, 0.15], svg: PC_SVG('<rect x="22" y="16" width="5" height="82" fill="#c3cddd"/><rect x="27" y="18" width="52" height="34" fill="#ffffff"/><g fill="#1d2530"><rect x="27" y="18" width="13" height="8.5"/><rect x="53" y="18" width="13" height="8.5"/><rect x="40" y="26.5" width="13" height="8.5"/><rect x="66" y="26.5" width="13" height="8.5"/><rect x="27" y="35" width="13" height="8.5"/><rect x="53" y="35" width="13" height="8.5"/><rect x="40" y="43.5" width="13" height="8.5"/><rect x="66" y="43.5" width="13" height="8.5"/></g>') },
    caixaDagua: { src: 'img/prop/inv-caixa-dagua.webp', bb: [0.07, 0.93, 0.15], svg: PC_SVG('<path d="M14 30 h72 l-6 68 h-60z" fill="#2f8fdf"/><ellipse cx="50" cy="26" rx="38" ry="9" fill="#5fb0f0"/>') },
    caminhao: { src: 'img/prop/inv-caminhao.webp', bb: [0.03, 0.97, 0.32], svg: PC_SVG('<rect x="6" y="46" width="52" height="32" rx="4" fill="#f5b82e"/><rect x="60" y="54" width="32" height="26" rx="6" fill="#ffc72c"/><rect x="66" y="58" width="18" height="10" rx="2" fill="#9fd4f5"/><circle cx="24" cy="86" r="10" fill="#333b4a"/><circle cx="76" cy="86" r="10" fill="#333b4a"/>') },
    monteAreia: { src: 'img/prop/inv-monte-areia.webp', bb: [0.03, 0.97, 0.49], svg: PC_SVG('<path d="M4 98 q20 -46 46 -48 q26 2 46 48z" fill="#e6c17a"/>') },
    passarinho: { src: 'img/prop/inv-passarinho.webp', bb: [0.12, 0.88, 0.15], svg: PC_SVG('<ellipse cx="48" cy="62" rx="30" ry="24" fill="#ffd21f"/><circle cx="64" cy="36" r="16" fill="#ffd21f"/><path d="M78 36 l12 4 l-12 4z" fill="#f0891c"/><circle cx="68" cy="32" r="3" fill="#1d2530"/><path d="M40 86 v10 M52 86 v10" stroke="#f0891c" stroke-width="3"/>') },
    sacoRacao: { src: 'img/prop/inv-saco-racao.webp', bb: [0.15, 0.85, 0.15], svg: PC_SVG('<path d="M24 20 h52 l6 14 v64 h-64 v-64z" fill="#c9a56b"/><path d="M24 20 q26 8 52 0" stroke="#a9874f" stroke-width="3" fill="none"/>') },
    comedouro: { src: 'img/prop/inv-comedouro.webp', bb: [0.03, 0.97, 0.24], svg: PC_SVG('<ellipse cx="50" cy="50" rx="44" ry="14" fill="#d8b98c"/><path d="M8 50 q42 60 84 0z" fill="#f2eee6"/><ellipse cx="50" cy="50" rx="36" ry="9" fill="#c89b3c"/>') },
  };
  const PROP_PESSOAS = ['pessoa', 'pessoaMenina', 'pessoaAdulta'];
  const PROP_FUNDO = { cozinha: 'img/prop/prop-fundo-cozinha.webp', rua: 'img/prop/prop-fundo-rua.webp', fabrica: 'img/prop/prop-fundo-fabrica.webp', posto: 'img/prop/prop-fundo-posto.webp', obra: 'img/prop/inv-fundo-obra.webp' };
  function pcSubURI(k) { return 'data:image/svg+xml,' + encodeURIComponent(PROP_FIG[k].svg); }
  function pcFigSrc(k) { return propFigFalhou.has(k) ? pcSubURI(k) : PROP_FIG[k].src; }
  // Cada arquivo é pedido uma vez (o navegador guarda a imagem decodificada; as <img> da cena reaproveitam o endereço).
  function pcPrecarregar(k) {
    if (propFigPedida.has(k) || propFigFalhou.has(k) || typeof window.Image !== 'function') return;
    propFigPedida.add(k);
    const im = new window.Image();
    im.decoding = 'async';
    im.onerror = () => { if (!propFigFalhou.has(k)) { propFigFalhou.add(k); pcTrocarFalhas(); } };
    im.src = PROP_FIG[k].src;
  }
  // Uma figura falhou: as <img> dela na cena passam a mostrar o substituto.
  function pcTrocarFalhas() {
    if (!pcCena) return;
    pcCena.itens.forEach(it => { if (it.tipo === 'img' && it.el && propFigFalhou.has(it.fig) && !/^data:/.test(it.el.src || '')) it.el.src = pcSubURI(it.fig); });
  }

  // ---- Fase 8b2: a cena das situações em HTML/SVG, por cima do canvas (#propCena) ----
  // Direta (menos as Sombras), Nem uma nem outra e "Que tipo é?" não desenham nada no Three.js: a camada #propCena fica na
  // maior área livre da cena (fora do quadro, da caneta, das abas dos painéis), com painéis montados aqui, em px:
  //  - a cena (casas coloridas, figura que enche ou figura que anda), com o contador grande e o controle "− valor +";
  //  - o gráfico (SVG, eixos com nomes e números, pontos na cor do grupo, a reta que cresce);
  //  - a tabela, quando cabe na camada (senão ela fica no quadro, no computador, ou em Resultados, no celular).
  // Cada linha da tabela é um grupo com uma cor (5 cores que se repetem): a casa, a linha da tabela e o ponto do gráfico.
  // A animação só muda o que já existe (estilos e atributos), sem montar de novo; parada, nada se mexe.
  const PC_CORES = ['#ff8f87', '#4fc3f7', '#c084fc', '#ffc72c', '#3ecf8e'];
  const PC_COR_FIXO = '#9aa8c0';
  const PC_SVGNS = 'http://www.w3.org/2000/svg';
  const PC_IMG_MAX = 60; // no máximo 60 <img> na camada
  const PC_FOLGA_TXT = 1.15; // Fase 8b3: folga na largura estimada dos textos (ver pcLarg)
  // A cena de cada exemplo: casas (x em casas, com as figuras do y em cima), enche (recipiente enchendo) ou anda (figura
  // andando numa pista com placas). fx/fy: figura de x e de y; fundo: imagem bem apagada atrás da cena.
  const PROP_CENA = {
    bolos: { cena: 'casas', fx: 'bolo', fy: 'ovo', fundo: 'cozinha' },
    cuscuz: { cena: 'casas', fx: 'xicara', fy: 'pessoa', fundo: 'cozinha' },
    cuscuzProva: { cena: 'casas', fx: 'pessoa', fy: 'xicara', fundo: 'cozinha' },
    suco: { cena: 'casas', fx: 'copoSuco', acum: 'jarra', liq: '#f5a623', fundo: 'cozinha' },
    cadernos: { cena: 'casas', fx: 'caderno' },
    pacotes: { cena: 'casas', fx: 'biscoito' },
    pao: { cena: 'casas', fx: 'pao', fundo: 'cozinha' },
    pinga: { cena: 'enche', fonte: 'torneira', recip: ['balde'], ind: 'relogio', liq: ['#8fdcff'], fundo: 'cozinha' },
    chuveiro: { cena: 'enche', fonte: 'chuveiro', recip: ['balde'], ind: 'relogio', liq: ['#8fdcff'] },
    caminhada: { cena: 'anda', movel: 'caminhante', pista: 'rua', placa: 'placaKm', ind: 'relogio', fundo: 'rua' },
    nado: { cena: 'anda', movel: 'nadador', pista: 'piscina', ind: 'relogio' },
    moto: { cena: 'anda', movel: 'moto', pista: 'rua', placa: 'placaKm', ind: 'galaoGasolina', fundo: 'rua' },
    fabrica: { cena: 'casas', fx: 'funcionario', fy: 'bone', fundo: 'fabrica' },
    impressora: { cena: 'casas', fx: 'impressora', fy: 'folha', fundo: 'fabrica' },
    etanol: { cena: 'enche', fonte: 'bomba', recip: ['galaoGasolina', 'galaoEtanol'], liq: ['#ffc72c', '#3ecf8e'], fundo: 'posto' },
    refresco: { cena: 'enche', fonte: 'garrafa', recip: ['jarra'], camadas: true, liq: ['#8fdcff', '#f5a623'], fundo: 'cozinha' },
    taxi: { cena: 'anda', movel: 'taxi', pista: 'rua', placa: 'placaKm', ind: 'taximetro', fundo: 'rua' },
    estac: { cena: 'casas', fx: 'relogio', fixo: 'carro', fundo: 'rua' },
    // Fase 8c (inversas). partes: fx = a figura de cada coluna (o x; nos galões, o y), total = a figura do todo (na legenda)
    pedreiros: { cena: 'partes', fx: 'pedreiro', total: 'muro', totalRot: 'o muro todo', fundo: 'obra' },
    obra: { cena: 'partes', fx: 'pedreiro', total: 'muro', totalRot: 'o muro todo', fundo: 'obra' },
    servico: { cena: 'partes', fx: 'funcionario', totalRot: 'o serviço todo', fundo: 'fabrica' },
    carros: { cena: 'corrida', movel: ['carroAzul', 'carroLaranja'], chegada: 'bandeira', fundo: 'rua' },
    caminhada5: { cena: 'corrida', movel: ['caminhante', 'caminhante'], chegada: 'bandeira', fundo: 'rua' },
    caixa: { cena: 'partes', fx: 'torneira', total: 'caixaDagua', totalRot: 'a caixa d’água toda' },
    caixaProva: { cena: 'partes', fx: 'torneira', total: 'caixaDagua', totalRot: 'a caixa d’água toda' },
    caminhoes: { cena: 'partes', fx: 'caminhao', total: 'monteAreia', totalRot: 'o monte de areia todo', fundo: 'obra' },
    galoes: { cena: 'partes', fx: 'galaoEtanol', trocar: true, total: 'caixaDagua', totalRot: 'o tanque todo', celUn: { s: 'litro', p: 'litros', curto: 'L' } },
    passarinhos: { cena: 'partes', fx: 'passarinho', total: 'sacoRacao', totalRot: 'o saco de ração todo' },
    racaoProva: { cena: 'partes', fx: 'passarinho', total: 'sacoRacao', totalRot: 'o saco de ração todo' },
  };
  // Letra da camada (a mesma do CSS: --pc-f e --pc-fc em algebra.html): celular 14/20 px, notebook 16/24 (modo aula 17/26),
  // TV 18/30 (modo aula 20/34). O teste proporcao8b.js confere que as duas dizem o mesmo.
  function pcLetras() {
    const W = window.innerWidth || 1366, aula = document.body.classList.contains('modo-aula');
    if (W <= 900) return { f: 14, fc: 20, fc2: 20, cel: true };
    if (W >= 1600) return aula ? { f: 20, fc: 34, fc2: 28, cel: false } : { f: 18, fc: 30, fc2: 24, cel: false };
    return aula ? { f: 17, fc: 26, fc2: 22, cel: false } : { f: 16, fc: 24, fc2: 20, cel: false };
  }
  // Largura de um texto (px), com folga: Manrope em negrito (os algarismos têm a mesma largura).
  // Fase 8b3: a página não carrega a Manrope (nem a JetBrains Mono): no navegador entra a letra sem serifa do sistema
  // (DejaVu Sans, Arial, Roboto…), e no teste da 8b2 os textos saíram mais largos que a estimativa (o contador cortou
  // "R$ 19,4", a tabela cortou a 3ª coluna). Medido com as letras do sistema (revisao/RELATORIO_8B3.md): a DejaVu Sans
  // Bold passa até 5% da estimativa antiga; a estimativa ganha 15% de folga (PC_FOLGA_TXT) por cima disso.
  function pcLarg(t, f) {
    let w = 0;
    for (const ch of String(t)) {
      if (ch === ' ') w += 0.3;
      else if (/[.,:;'’|!iíìIlj()[\]]/.test(ch)) w += 0.36;
      else if (/[0-9]/.test(ch)) w += 0.62;
      else if (/[mwMW]/.test(ch)) w += 0.95;
      else if (/[A-ZÀ-ÝÇ]/.test(ch)) w += 0.74;
      else if (/[→×÷·−+=?$%≈]/.test(ch)) w += 0.72;
      else if (ch.codePointAt(0) > 0x2500) w += 1.3;
      else w += 0.6;
    }
    return Math.ceil(w * f * 1.05 * PC_FOLGA_TXT);
  }
  const pcHL = f => Math.ceil(f * 1.35); // altura de uma linha de rótulo
  function pcGrupo(D, i) {
    const l = D.linhas[i];
    if (D.nem && l.x === 0) return { cor: PC_COR_FIXO, cls: 'pq-gz', j: -1 };
    const j = D.nem ? i - 1 : i;
    return { cor: PC_CORES[j % 5], cls: 'pq-g' + (j % 5), j };
  }
  // número com a unidade curta ("3 bolos", "35 min", "R$ 19,40", "2.000 mL")
  function pcUn(v, u, semUn) {
    if (u.dinheiro) return Lab.moeda(v);
    if (semUn) return propN(v);
    return propN(v) + ' ' + pcNomeUn(v, u);
  }
  // nome curto da unidade, no singular quando é 1 ("1 xícara", e não "1 xícaras")
  function pcNomeUn(v, u) { const um = Math.abs(v) === 1; return u.curto ? (um && u.curtoS ? u.curtoS : u.curto) : (um ? u.s : u.p); }
  // (8b4: em reais, sempre "R$ 19,40": antes a forma curta era "R$ 19,4", sem a 2ª casa)
  function pcUnCurta(v, u) { return u.dinheiro ? propDin(v) : propN(v) + ' ' + pcNomeUn(v, u); }
  // valores "de agora" do contador: os da última linha completa (não mudam a cada quadro)
  function pcAgora(Dn) {
    if (Dn.inv) { // Fase 8c: a linha que a cena mostra, com o tempo (o y) subindo até o dela
      if (Dn.lc === undefined || !Dn.linhas[Dn.lc]) return { x: Dn.x1, y: Dn.y1 };
      return { x: Dn.linhas[Dn.lc].x, y: propInvT(Dn) };
    }
    if (Dn.p === null) return Dn.nem ? { x: 0, y: Dn.f(0) } : { x: Dn.x1, y: Dn.y1 };
    const i = Dn.ultimaVista, l = Dn.linhas[Math.max(0, i)];
    if (i < 0) return { x: 0, y: Dn.f(0) };
    return l.papel === 'q' && !Dn.revelado ? Dn.linhas[Math.max(0, i - 1)] : l;
  }
  // Fase 8b3: no fim, o contador mostra a linha da PERGUNTA (chuveiro: 10 min → 90 L, e não a referência 15 → 135, que é a
  // última linha da tabela quando a referência é maior que a pergunta).
  function pcAgoraCont(Dn) {
    if (Dn.p !== null && Dn.revelado && Dn.p >= Dn.n - 1e-9) { const q = Dn.linhas.find(l => l.papel === 'q'); if (q) return q; }
    return pcAgora(Dn);
  }
  // Fase 8b4 (teste da 8b3): o contador NUNCA perde as unidades nem o "R$ … ,00" ("12 → 19,4" e "10 → 150" ensinavam a
  // notação errada). Formas, da preferida à última: numa linha; com a unidade abreviada ("10 func. → 150 bonés"); em duas
  // linhas ("10 funcionários →" / "150 bonés"); em duas linhas abreviadas; e, por último, os números numa linha com as
  // unidades na linha de baixo ("10 → 150" / "(func. → bonés)"). Cada forma é uma lista de linhas.
  function pcNomeAbrev(v, u) { const n = pcNomeUn(v, u); return PC_ABREV[n] || n; }
  function pcUnAbrev(v, u) { return u.dinheiro ? propDin(v) : propN(v) + ' ' + pcNomeAbrev(v, u); }
  function pcContFormas(Dn) {
    const a = pcAgoraCont(Dn), X = Dn.x, Y = Dn.y;
    const yN = Y.dinheiro ? propDin(a.y) : propN(a.y), uy = Y.dinheiro ? '' : ' → ' + pcNomeAbrev(a.y, Y);
    return [[`${pcUn(a.x, X)} → ${pcUn(a.y, Y)}`], [`${pcUnAbrev(a.x, X)} → ${pcUnAbrev(a.y, Y)}`], [`${pcUn(a.x, X)} →`, pcUn(a.y, Y)],
      [`${pcUnAbrev(a.x, X)} →`, pcUnAbrev(a.y, Y)], [`${propN(a.x)} → ${yN}`, `(${pcNomeAbrev(a.x, X)}${uy})`]];
  }
  function pcContTextos(Dn) { return pcContFormas(Dn).map(l => l.join('\n')); }
  // Todos os estados que o contador pode mostrar (para reservar a largura do maior).
  function pcContTodos(D) {
    const est = [D].concat(D.linhas.map((l, i) => Object.assign({}, D, { p: i + 1, ultimaVista: i, revelado: true, feitas: i + 1, lc: i, uc: 1 })));
    return est.map(pcContFormas);
  }
  // A forma (índice) e a letra do contador que cabem em w (px): { v, fl, w, h, nl, cls } ou null. Letras: a do contador, a
  // menor e, por último, a dos rótulos (o mínimo). soUma: só as formas de uma linha.
  function pcContEscolher(D, L, w, soUma, hMax, fMin, fMax) {
    const todos = pcContTodos(D);
    const tent = [[0, L.fc], [0, L.fc2], [1, L.fc], [1, L.fc2], [2, L.fc], [2, L.fc2], [3, L.fc], [3, L.fc2], [1, L.f], [3, L.f], [4, L.fc2], [4, L.f]];
    for (const [v, fl] of tent) {
      const nl = todos[0][v].length;
      if ((soUma && nl > 1) || (fMin && fl < fMin) || (fMax && fl > fMax)) continue;
      const larg = Math.max(...todos.map(t => Math.max(...t[v].map(l => pcLarg(l, fl))))) + 24;
      if (larg > w) continue;
      const h = nl > 1 ? Math.ceil(fl * 1.05) * nl + 2 : Math.ceil(fl * 1.35); // (duas linhas: line-height 1,05 — .pc-cont-2l — e a borda)
      if (hMax !== undefined && h > hMax) continue;
      const cls = 'pc-cont' + (fl < L.fc2 ? ' pc-cont-min' : fl < L.fc ? ' pc-cont-menor' : '') + (nl > 1 ? ' pc-cont-2l' : '');
      return { v, fl, w: larg, h, nl, cls };
    }
    return null;
  }
  function pcContItem(D, C, x, y, w, h) {
    return { tipo: 'cont', x, y, w, h, f: C.fl, cls: C.cls, t: pcContTextos(D)[C.v], papel: 'contador', variante: C.v, linhas: C.nl,
      din: (it, Dn) => pcSetTxt(it, pcContTextos(Dn)[it.variante]) };
  }
  // O controle "− valor +": o dado da pergunta (o x, quando ? = y; o y, quando ? = x), passo de 1 x.
  function pcCtlPasso(D) { return D.perg === 'y' || D.inv ? 1 : (D.nem ? D.a : D.k); }
  function pcCtlTexto(D, q, semUn) { const u = D.perg === 'y' ? D.x : D.y; return u.dinheiro ? propDin(q) : semUn ? propN(q) : pcUnCurta(q, u); }
  function pcCtlPodeMenos(D) {
    const q = D.q - pcCtlPasso(D);
    return D.perg === 'y' ? q > 1e-9 : (D.nem ? q > D.b + 1e-9 : q > 1e-9);
  }
  function pcMudarQ(sinal) {
    const D = propAnalisar();
    if (!D || D.modo === 'tipo') return;
    const sit = D.sit, ex = D.ex, v = propVal(sit, ex), passo = pcCtlPasso(D);
    if (sinal < 0 && !pcCtlPodeMenos(D)) return;
    const novo = Lab.arred(v.q + sinal * passo, 9);
    if (Math.abs(novo) > LIMITE) return;
    v.q = novo;
    const caixa = document.getElementById('propQ');
    if (caixa) { caixa.dataset.invalido = ''; propAviso('propQ', null); }
    propNovaConta();
    syncPropUI();
  }

  // ---- A área da camada: a maior área livre da cena, fora do quadro e das abas dos painéis ----
  // A caneta fica dentro dela como obstáculo (os painéis desviam dela): assim, no notebook com os dois painéis abertos,
  // o gráfico usa o lado da caneta, e a cena não perde a faixa inteira de cima a baixo.
  function pcArea() {
    const { w, h } = containerSize(), cel = window.innerWidth <= 900, aula = document.body.classList.contains('modo-aula');
    // Fase 8b4 (celular, modo aula com a gaveta aberta: cena de 14–43 px entre o cartão e a barra): na cena apertada a
    // camada usa a faixa inteira (a figura + o contador, ou o aviso amarelo, nunca uma faixa vazia)
    const apertada = cel && cenaApertada(), mg = apertada ? (h >= 30 ? 4 : 0) : 8; // (4 px do cartão e da barra; numa faixa de 14 px, a faixa toda)
    let f;
    if (cel) f = { w, h, l: 8, r: 8, t: mg, b: mg };
    else {
      const l = (controlsPanel.classList.contains('panel-collapsed') ? 0 : controlsPanel.offsetWidth) + 30;
      const r = (statsPanel.classList.contains('panel-collapsed') ? 0 : statsPanel.offsetWidth + 22) + 12;
      let t = (aula ? 0 : Math.max(lastHeaderH, 0)) + 12;
      // Fase 8b4 (teste da 8b3, 1920×1080 no modo aula: o topo da tabela e das casas encostava no cartão "Pergunte à
      // turma"): a camada começa 12 px abaixo do pé REAL do cartão (e não só do lugar reservado a ele)
      const cart = aula ? document.getElementById('aulaCartao') : null;
      if (cart && !cart.hidden && cart.getBoundingClientRect) { const kc = cart.getBoundingClientRect(), rc0 = container.getBoundingClientRect(); if (kc && kc.bottom > kc.top && kc.bottom - rc0.top < h / 2) t = Math.max(t, kc.bottom - rc0.top + 12); }
      f = { w, h, l, r, t, b: 16 };
    }
    const vb = cel ? seqRetanguloCel('viewBar', f) : retanguloBotoesVista(f);
    // (uma medida do tamanho da cena inteira não tem sentido: DOM sem layout, como nos testes antigos; não conta)
    const semSentido = o => o && o.r - o.l >= f.w - 1 && o.b - o.t >= f.h - 1;
    const ocup = [eqRetanguloQuadro(), vb, pcRetAba('controlsToggle', f), pcRetAba('statsToggle', f)].filter(o => o && !semSentido(o));
    // (8b4: a caneta conta sempre; retanguloCaneta() a ignorava quando passava de 60% da altura da cena — no modo aula do
    // notebook com a janela do navegador, 1366 × 657: ela cobria o canto das casas e o "−" do estacionamento)
    let can = cel ? seqRetanguloCel('annotateToolbar', f) : pcRetCaneta();
    if (semSentido(can)) can = null;
    const cruza = a => ocup.some(o => o.r + 4 > a.l && o.l - 4 < a.w - a.r && o.b + 4 > a.t && o.t - 4 < a.h - a.b);
    let best = null, bs = -1;
    eqAreasLivres(f, ocup).forEach(a => {
      const aw = a.w - a.l - a.r, ah = a.h - a.t - a.b;
      if (aw < 40 || ah < (apertada ? 10 : 20) || cruza(a)) return;
      const s2 = aw * ah * Math.min(1, aw / 300) * Math.min(1, ah / 240);
      if (s2 > bs) { bs = s2; best = a; }
    });
    if (!best) return null;
    const rc = container.getBoundingClientRect(), x = best.l, y = best.t, aw = best.w - best.l - best.r, ah = best.h - best.t - best.b;
    // obstáculo (a caneta), em px da camada, com 8 px de folga; fora da área, nenhum
    let obst = null, cx = x, cw = aw;
    if (can && can.r > x && can.l < x + aw && can.b > y && can.t < y + ah) {
      // numa área larga, a caneta encostada num lado fica fora dela (a faixa dela sai inteira); numa estreita, é obstáculo
      if (can.l - x < 24 && aw - (can.r + 8 - x) >= 480) { cw = aw - (can.r + 8 - x); cx = can.r + 8; }
      else if (x + aw - can.r < 24 && can.l - 8 - x >= 480) cw = can.l - 8 - x;
      else obst = { x: can.l - x - 8, y: can.t - y - 8, w: can.r - can.l + 16, h: can.b - can.t + 16 };
    }
    return { x: rc.left + cx, y: rc.top + y, w: cw, h: ah, obst,
      chave: JSON.stringify([w, h, rc.left, rc.top, best.l, best.t, best.r, best.b].concat(can ? [can.l, can.t, can.r, can.b] : []).map(v => Math.round(v))) };
  }
  function pcRetCaneta() {
    const el = document.getElementById('annotateToolbar');
    if (!el || !el.getBoundingClientRect || el.classList.contains('caneta-recolhida') || el.classList.contains('hidden') || cenaApertada()) return null;
    const rb = el.getBoundingClientRect(), rc = container.getBoundingClientRect();
    if (!(rb.width > 0 && rb.height > 0)) return null;
    return { l: rb.left - rc.left, t: rb.top - rc.top, r: rb.right - rc.left, b: rb.bottom - rc.top };
  }
  // Fase 8b3: a aba ‹ › de um painel onde ela FICA (colada no painel aberto ou na borda, com ele recolhido), e não onde ela
  // está agora: recolher/abrir o painel anima a aba (transition de 0,2 s) e, medida no meio do caminho, ela virava um
  // obstáculo no meio da cena (a camada ficava montada para esse lugar velho). Tamanho e altura: os da medida de agora.
  function pcRetAba(id, f) {
    const r = retanguloAbaPainel(id, f);
    if (!r) return null;
    const rc = container.getBoundingClientRect(), W = window.innerWidth, w = r.r - r.l, el = document.getElementById(id);
    const col = el.classList.contains('panel-collapsed');
    const l = id === 'controlsToggle' ? (col ? 0 : controlsPanel.offsetWidth) : W - (col ? 0 : statsPanel.offsetWidth + 22) - w;
    return { l: l - rc.left, t: r.t, r: l - rc.left + w, b: r.b };
  }
  // Um painel (em px da camada) que não encosta no obstáculo: ele mesmo, ou cortado do lado que menos perde (ou null).
  function pcDesviar(r, O, minW, minH) { const o = pcDesviarTodos(r, O, minW, minH); return o === r ? r : (o.length ? o[0] : null); }
  // (8b3) todas as opções, da melhor para a pior: a cena tenta a seguinte quando a melhor não serve (ex.: estreita demais
  // para o contador, ao lado da caneta no modo aula com os painéis abertos)
  function pcDesviarTodos(r, O, minW, minH) {
    if (!r || !O || r.x + r.w <= O.x || O.x + O.w <= r.x || r.y + r.h <= O.y || O.y + O.h <= r.y) return r;
    const op = [
      { x: O.x + O.w, y: r.y, w: r.x + r.w - (O.x + O.w), h: r.h },
      { x: r.x, y: r.y, w: O.x - r.x, h: r.h },
      { x: r.x, y: O.y + O.h, w: r.w, h: r.y + r.h - (O.y + O.h) },
      { x: r.x, y: r.y, w: r.w, h: O.y - r.y },
    ].filter(o => o.w >= minW && o.h >= minH);
    const nota = o => o.w * o.h * Math.min(1, o.w / 300) * Math.min(1, o.h / 220);
    return op.sort((a, b) => nota(b) - nota(a));
  }
  // Chave do que a camada usou: se mudar (caneta, gaveta, modo aula, painéis, tamanho), ela é montada de novo.
  function pcChaveAgora() {
    const A = pcArea(), L = pcLetras();
    return (A ? A.chave : 'sem') + '|' + L.f + '|' + window.innerWidth + '|' + ['cena-apertada', 'quadro-compacto'].map(c => document.body.classList.contains(c) ? 1 : 0).join('');
  }

  // ---- Itens: tudo o que a camada desenha, em px da camada (x, y, w, h); `din` põe o estado de agora ----
  function pcFigCaixa(k, x, y, w, h, alinhar) { // a maior figura k que cabe em (w × h), com a base em y + h
    const [x0, x1, y0] = PROP_FIG[k].bb, ar = (x1 - x0) / (1 - y0);
    let oh = Math.min(h, w / ar), ow = oh * ar;
    const ox = alinhar === 'esq' ? x : alinhar === 'dir' ? x + w - ow : x + (w - ow) / 2;
    return { ox, oy: y + h - oh, ow, oh };
  }
  function pcImg(k, c, extra) { // c: caixa do objeto; a <img> é o quadrado inteiro (transparente em volta)
    const [x0, , y0] = PROP_FIG[k].bb, S = c.oh / (1 - y0);
    return Object.assign({ tipo: 'img', fig: k, x: c.ox, y: c.oy, w: c.ow, h: c.oh, ix: c.ox - x0 * S, iy: c.oy - y0 * S, is: S }, extra || {});
  }
  function pcTxt(t, x, y, w, f, extra) { return Object.assign({ tipo: 'txt', t, x, y, w, h: pcHL(f), f }, extra || {}); }
  // Quebra um texto em linhas de até w px (pelas palavras).
  function pcQuebrar(t, f, w) { const out = []; let cur = ''; String(t).split(' ').forEach(p => { const tt = cur ? cur + ' ' + p : p; if (!cur || pcLarg(tt, f) <= w) cur = tt; else { out.push(cur); cur = p; } }); if (cur) out.push(cur); return out; }
  // Escolhe o 1º texto que cabe em w (ou nenhum).
  function pcCabe(textos, f, w) { for (const t of textos) if (t && pcLarg(t, f) <= w) return t; return null; }

  // Rodapé da cena: contador grande + "− valor +" (numa linha, ou em duas quando não cabem lado a lado).
  function pcRodape(D, L, x, w, yBase, itens, semCtl, hMax, fMin, fMax) {
    const g = L.cel ? 6 : 10;
    const C = pcContEscolher(D, L, w, false, hMax !== undefined ? hMax - 6 : undefined, fMin, fMax); // (8b4: hMax: só o contador, numa faixa baixa; fMax: a letra menor do contador)
    if (!C) return null;
    const contW = C.w, hb = Math.max(44, C.h);
    const q = D.q, passo = pcCtlPasso(D), bw = 44;
    // o valor da pergunta com a unidade ("3 h"); só o número quando nem assim cabe (em reais, sempre "R$ 63,00")
    let valSem = false, valW = 0, ctlW = 0;
    for (const sem of [false, true]) {
      const vals = [q, q + passo, q + 10 * passo].map(v => pcCtlTexto(D, v, sem));
      valW = Math.max(52, ...vals.map(t => pcLarg(t, L.f) + 18)); ctlW = bw + 6 + valW + 6 + bw; valSem = sem;
      if (ctlW <= w) break;
    }
    if (semCtl) { // sem o "− valor +" (a cena ficou baixa e a mesma caixa está à vista no painel): só o contador
      const hs = C.h + 6; // 8b3: sem os botões ao lado, o contador não precisa dos 44 px deles
      itens.push(pcContItem(D, C, x + (w - contW) / 2, yBase - hs, contW, hs));
      return { h: hs, semCtl: true };
    }
    const umaLinha = contW + g + ctlW <= w;
    const h = umaLinha ? hb : hb + g + 44;
    if (ctlW > w) return null;
    const y0 = yBase - h;
    const cy = y0, ctlY = umaLinha ? y0 + (hb - 44) / 2 : y0 + hb + g;
    const cx = umaLinha ? x : x + (w - contW) / 2, ctlX = umaLinha ? x + w - ctlW : x + (w - ctlW) / 2;
    itens.push(pcContItem(D, C, cx, cy, contW, hb));
    const podeMenos = pcCtlPodeMenos(D);
    itens.push({ tipo: 'btn', x: ctlX, y: ctlY, w: bw, h: 44, t: '−', acao: -1, papel: 'menos', f: L.fc, desligado: !podeMenos, rot: `Diminuir ${D.perg === 'y' ? D.x.p : (D.y.dinheiro ? 'o preço' : D.y.p)} da pergunta` });
    itens.push({ tipo: 'val', x: ctlX + bw + 6, y: ctlY, w: valW, h: 44, t: pcCtlTexto(D, q, valSem), f: L.f, papel: 'valor' });
    itens.push({ tipo: 'btn', x: ctlX + bw + 6 + valW + 6, y: ctlY, w: bw, h: 44, t: '+', acao: 1, papel: 'mais', f: L.fc, rot: `Aumentar ${D.perg === 'y' ? D.x.p : (D.y.dinheiro ? 'o preço' : D.y.p)} da pergunta` });
    return { h };
  }

  // ---- Cena "casas": cada linha da tabela é uma casa (moldura na cor do grupo) com o x embaixo e o y em cima ----
  function pcCasasDef(D, cfg) {
    const L = D.linhas, casas = [];
    L.forEach((l, i) => {
      if (D.nem && l.x === 0) { if (cfg.fixo) casas.push({ i, fixo: true, dx: 0, dy: l.y }); return; }
      const prev = i === 0 ? 0 : L[i - 1].x;
      casas.push({ i, x0: prev, x1: l.x, dx: l.x - prev, dy: D.f(l.x) - D.f(prev), q: l.papel === 'q', ref: !!l.ref });
    });
    return casas;
  }
  const PC_UNIDADES = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000, 10000];
  const pcInteiro = v => Math.abs(v - Math.round(v)) < 1e-9 && Math.round(v) >= 1;
  // Quantas figuras desenhar de uma quantidade c (cada figura = u): u comum a todas as casas; null = uma figura só.
  function pcUnidade(cs, cap) {
    if (!cs.every(pcInteiro)) return null;
    for (const u of PC_UNIDADES) if (cs.every(c => pcInteiro(c / u)) && Math.max(...cs) / u <= cap) return u;
    return null;
  }
  // Grade de n figuras (razão ar) numa caixa w × h: a maior altura de figura.
  function pcGrade(n, ar, w, h, vao) {
    let melhor = null;
    for (let r = 1; r <= n; r++) {
      const c = Math.ceil(n / r), fh = Math.min((h - (r - 1) * vao) / r, ((w - (c - 1) * vao) / c) / ar);
      if (!melhor || fh > melhor.fh) melhor = { r, c, fh };
    }
    return melhor;
  }
  function pcCasasCena(D, cfg, L, R, itens) {
    const X = D.x, Y = D.y, f = L.f, hl = pcHL(f), vao = L.cel ? 4 : 8, pad = L.cel ? 6 : 10;
    const casas = pcCasasDef(D, cfg), nC = casas.length;
    const dinheiro = !!Y.dinheiro, comFy = !!cfg.fy && !dinheiro, semFy = !cfg.fy && !dinheiro; // semFy: o y vai só no rótulo (mL)
    const minFig = L.cel ? 16 : 22;
    const xs = casas.filter(c => !c.fixo).map(c => c.dx), ys = casas.filter(c => !c.fixo).map(c => c.dy);
    // Preferência: cada figura = 1 unidade (a contagem de verdade); só agrupa ("cada figura = 10 bonés") ou desenha uma
    // figura com o número no rótulo quando as figuras ficariam pequenas demais (ou passariam de 60 <img>).
    const unidades = (cs, max) => (cs.length && cs.every(pcInteiro) ? PC_UNIDADES.filter(u => cs.every(c => pcInteiro(c / u)) && Math.max(...cs) / u <= max) : []).concat([null]);
    const uxs = X.contavel ? unidades(xs, 8) : [null], uys = comFy ? unidades(ys, 12) : [null];
    const nxNulo = uxs.length === 1, nyNulo = uys.length === 1; // não se conta em figuras (não inteiro): uma figura com o número
    const hy = dinheiro ? Math.ceil(f * 1.6) : 0;
    // Fase 8b4: os rótulos da casa com a unidade ("4 ovos", "bolo 1", "1 bolo"); quando as figuras já contam a quantidade
    // (cada figura = 1, ou agrupadas com a legenda), o rótulo que não cabe com a unidade sai e a casa não reserva lugar
    // para ele (as figuras crescem: no celular as casas mostravam "1" e "4" com bolos e ovos de 8 px). Sem figuras que
    // contem (uma figura só valendo o número), o rótulo fica, nem que seja só o número (a legenda diz o que ele é).
    const rotYTextos = (c, opc) => [pcUn(c.dy, Y), pcUnAbrev(c.dy, Y)].concat(opc ? [] : [propN(c.dy)]);
    const rotXTextos = (c, opc) => (c.fixo ? ['entrada', 'fixo'] : (X.contavel && Math.abs(c.dx - 1) < 1e-9 ? [`${X.s} ${propN(c.x1)}`] : []).concat([pcUn(c.dx, X), pcUnAbrev(c.dx, X)], opc ? [] : [propN(c.dx)]));
    let melhor = null, aceito = null;
    // (8b4: cada par ux/uy também com a legenda "cada copo = 250 mL", que entra quando um rótulo da casa só caberia sem a unidade)
    for (const ux of uxs) { for (const [uy, legExtra] of uys.flatMap(u => [[u, false], [u, true]])) {
      const leg = [];
      if (ux && ux > 1) leg.push(`cada figura de ${X.s} = ${propN(ux)} ${X.p}`);
      if (uy && uy > 1) leg.push(`cada figura de ${Y.s} = ${propN(uy)} ${Y.p}`);
      const legTxt0 = leg.length ? pcCabe([leg.join(' · '), leg.map(s2 => s2.replace(/^cada figura de \S+ = /, 'cada figura = ')).join(' · ')], f, R.w - 2 * pad) : null;
      if (leg.length && !legTxt0) continue;
      // Fase 8b3: uma figura só por casa valendo mais que 1 (os números grandes: 47 bolos, 188 ovos) também tem legenda
      const umaVale = (X.contavel && ux === null && casas.some(c => !c.fixo && Math.abs(c.dx - 1) > 1e-9)) || (comFy && uy === null && casas.some(c => !c.fixo && Math.abs(c.dy - 1) > 1e-9));
      // (8b4: a legenda diz o número e a unidade: "cada bolo = 4 ovos"; antes "figura = o número escrito", sem unidade)
      const cadaK = !D.nem ? `cada ${X.s} = ${pcUn(D.k, Y)}` : null, cadaK2 = !D.nem ? `cada ${X.s} = ${pcUnAbrev(D.k, Y)}` : null;
      const legTxt = legTxt0 || (umaVale && cadaK ? pcCabe([`cada figura = o número escrito na casa · ${cadaK}`, `figura = nº da casa · ${cadaK}`, cadaK, cadaK2], f, R.w - 2 * pad) : null);
      if (umaVale && !legTxt) continue;
      if (legExtra && (legTxt || !cadaK)) continue;
      const legUse = legExtra ? pcCabe([cadaK, cadaK2], f, R.w - 2 * pad) : legTxt;
      if (legExtra && !legUse) continue;
      // (8b4: a jarra que junta tudo fica larga o bastante para o total com a unidade — "2.000 mL" —, até 40% da cena)
      const accRot = cfg.acum ? Math.max(...D.linhas.map(l => pcLarg(pcUn(l.y, Y), f))) + 12 : 0;
      const topo = R.y + pad + (legUse ? hl + vao : 0), accW = cfg.acum ? Math.max(70, Math.min((R.w - 2 * pad) * 0.24, 150), Math.min(accRot, (R.w - 2 * pad) * 0.4)) : 0;
      const area = { x: R.x + pad, y: topo, w: R.w - 2 * pad - (accW ? accW + vao : 0), h: R.y + R.h - topo, accW };
      const ny = c => (uy ? Math.round(c.dy / uy) : 1), nx = c => (c.fixo ? 1 : ux ? Math.round(c.dx / ux) : 1);
      const nImg = casas.reduce((s2, c) => s2 + nx(c) + (comFy && !c.fixo ? ny(c) : 0), 0) + (cfg.acum ? 1 : 0);
      if (nImg > PC_IMG_MAX - 4) continue;
      for (let rows = 1; rows <= 3; rows++) {
        const cols = Math.ceil(nC / rows), cw = (area.w - (cols - 1) * vao) / cols, ch = (area.h - (rows - 1) * vao) / rows;
        if (cw < 30 || ch < 40) continue;
        const iw = cw - 12, ih = ch - 12;
        const yOpc = comFy && uy !== null, xOpc = !!X.contavel && ux !== null;
        const labY = dinheiro ? 0 : (yOpc && !casas.every(c => c.fixo || pcCabe(rotYTextos(c, true), f, iw)) ? 0 : hl);
        const labX = xOpc && !casas.every(c => pcCabe(rotXTextos(c, true), f, iw)) ? 0 : hl;
        const figH = ih - labX - labY - hy - 4;
        // um rótulo obrigatório que só cabe sem a unidade ("250" no suco) precisa da legenda que diz a unidade
        const soNum = casas.some(c => !c.fixo && ((labY && !yOpc && !pcCabe(rotYTextos(c, true), f, iw)) || (labX && !xOpc && !pcCabe(rotXTextos(c, true), f, iw))));
        if (soNum && !legUse) continue;
        if (figH < (comFy ? 2 : 1) * 10) continue;
        const yArea = comFy ? figH * 0.52 : 0, xArea = figH - yArea;
        let pior = Infinity;
        casas.forEach(c => {
          const fxk = c.fixo ? cfg.fixo : (cfg.fx === 'pessoa' ? 'pessoaMenina' : cfg.fx), [a0, a1, b0] = PROP_FIG[fxk].bb;
          pior = Math.min(pior, pcGrade(nx(c), (a1 - a0) / (1 - b0), iw, xArea, 2).fh);
          if (comFy && !c.fixo) { const [c0, c1, d0] = PROP_FIG[cfg.fy].bb; pior = Math.min(pior, pcGrade(ny(c), (c1 - c0) / (1 - d0), iw, yArea, 2).fh); }
        });
        // Fase 8b3 (estacionamento, painéis abertos): o selo de preço de cada casa e a placa P ao lado do carro cabem
        const selosOk = !dinheiro || casas.every(c => pcCabe(pcTagTextos(c, Y), f, iw - 12));
        const placaOk = !(cfg.fixo === 'carro') || iw * 0.3 >= f * 1.3;
        const cand = { nota: pior - rows * 0.5 + (selosOk ? 0 : -50) + (placaOk ? 0 : -20) - (legExtra ? 0.5 : 0), pior, ux, uy, legTxt: legUse, area, rows, cols, cw, ch, iw, ih, hy, labY, labX, yOpc, xOpc, figH, yArea, xArea, nx, ny };
        // (8b3: os selos e a placa P não saem; 8b4: nem na 2ª volta as figuras ficam menores que 12 px no celular e 16 px no
        // computador — o pão de 10 px no modo aula —: sem isso, o plano tenta outra divisão, ou a cena mínima)
        if (pior >= (L.cel ? 12 : 16) && selosOk && placaOk && (!melhor || cand.nota > melhor.nota)) melhor = cand;
        if (selosOk && placaOk && pior >= minFig * ((ux || 1) > 1 || (uy || 1) > 1 ? 0.8 : 1) && (ux !== null || !X.contavel || nxNulo) && (uy !== null || !comFy || nyNulo) && (!aceito || cand.nota > aceito.nota)) aceito = cand;
      }
      if (aceito) break;
    } if (aceito) break; }
    melhor = aceito || melhor;
    if (!melhor || (pcEstrito && !aceito)) return false;
    const M = melhor;
    if (M.legTxt) itens.push(pcTxt(M.legTxt, R.x + pad, R.y + pad, R.w - 2 * pad, f, { papel: 'legenda', cls: 'pc-leg' }));
    let nPessoa = 0;
    casas.forEach((c, k) => {
      const col = k % M.cols, row = Math.floor(k / M.cols);
      const cx = M.area.x + col * (M.cw + vao), cy = M.area.y + row * (M.ch + vao);
      const G = pcGrupo(D, c.i), linha = c.i;
      const casa = { tipo: 'casa', x: cx, y: cy, w: M.cw, h: M.ch, cor: G.cor, linha, papel: c.fixo ? 'casaFixa' : 'casa', q: c.q,
        din: (it, Dn) => { const e = pcCasaEstado(Dn, c); pcSetCls(it, 'pc-vazia', e.u <= 0 && !c.fixo); pcSetCls(it, 'pc-agora', e.u > 0 && e.u < 1); pcSetCls(it, 'pc-pergunta', c.q && !Dn.revelado); it.vis = true; } };
      itens.push(casa);
      const ix = cx + 6, iy = cy + 6;
      // "?" da casa vazia
      itens.push({ tipo: 'interr', x: cx, y: cy + (M.ch - Math.ceil(L.fc * 1.35)) / 2, w: M.cw, h: Math.ceil(L.fc * 1.35), t: '?', f: L.fc, linha, papel: 'interrCasa',
        din: (it, Dn) => pcSetVis(it, !c.fixo && pcCasaEstado(Dn, c).u <= 0) });
      // rótulo do y (em cima): "4 ovos", "R$ 7,00"…
      let yTop = iy;
      // com sobra de altura, o rótulo e as figuras do y descem juntos até o meio da faixa deles (ficam perto do x)
      if (comFy && !c.fixo) {
        const [c0, c1, d0] = PROP_FIG[cfg.fy].bb, gy0 = pcGrade(M.ny(c), (c1 - c0) / (1 - d0), M.iw, M.yArea, 2);
        yTop += Math.max(0, M.yArea - (gy0.r * gy0.fh + (gy0.r - 1) * 2));
      }
      if (M.labY) {
        const yl = c.fixo ? null : pcCabe(rotYTextos(c, M.yOpc), f, M.iw);
        if (yl) itens.push(pcTxt(yl, ix, yTop, M.iw, f, { cor: G.cor, linha, papel: 'rotY', cls: 'pc-rot pc-forte',
          din: (it, Dn) => { const e = pcCasaEstado(Dn, c); pcSetVis(it, e.u >= 1 - 1e-9 && (semFy || Dn.p !== null || Dn.revelado) && !(c.q && !Dn.revelado)); } }));
        yTop += M.labY;
      }
      if (M.hy) { // etiqueta do preço
        const t = pcCabe(pcTagTextos(c, Y), f, M.iw - 12);
        if (t) { const tw = Math.min(M.iw, pcLarg(t, f) + 12); itens.push({ tipo: 'tag', t, x: ix + (M.iw - tw) / 2, y: yTop, w: tw, h: M.hy, f, cor: G.cor, linha, papel: c.fixo ? 'tagFixa' : 'tag',
          din: (it, Dn) => { const e = pcCasaEstado(Dn, c); pcSetVis(it, c.fixo || (e.u >= 1 - 1e-9 && !(c.q && !Dn.revelado))); } }); }
        yTop += M.hy + 2;
      }
      // figuras do y (chegam uma a uma)
      if (comFy && !c.fixo) {
        const n = M.ny(c), [c0, c1, d0] = PROP_FIG[cfg.fy].bb, gy = pcGrade(n, (c1 - c0) / (1 - d0), M.iw, M.yArea, 2);
        const fw = gy.fh * (c1 - c0) / (1 - d0), larg = gy.c * fw + (gy.c - 1) * 2, x0 = ix + (M.iw - larg) / 2, usado = gy.r * gy.fh + (gy.r - 1) * 2;
        yTop = iy + M.labY + Math.max(0, M.yArea - usado) + (M.hy ? M.hy + 2 : 0) - (M.labY ? 0 : 0);
        for (let j = 0; j < n; j++) {
          const r = Math.floor(j / gy.c), cc = j % gy.c, yy = yTop + usado - (r + 1) * gy.fh - r * 2;
          const fyk = cfg.fy === 'pessoa' ? PROP_PESSOAS[nPessoa++ % 3] : cfg.fy; // pessoas alternam menino, menina e adulta
          itens.push(pcImg(fyk, { ox: x0 + cc * (fw + 2), oy: yy, ow: fw, oh: gy.fh }, { linha, papel: 'figY', casa: k,
            din: (it, Dn) => { const e = pcCasaEstado(Dn, c), t = THREE.MathUtils.clamp((e.u - 0.3 - 0.7 * j / n) / (0.7 / n), 0, 1); pcSetChegada(it, e.u >= 1 - 1e-9 ? 1 : t); } }));
        }
        yTop += usado;
      }
      // figuras do x (embaixo)
      const nxC = M.nx(c), fxk0 = c.fixo ? cfg.fixo : cfg.fx;
      const xH = M.xArea + (semFy ? 0 : 0);
      const [a0, a1, b0] = PROP_FIG[fxk0 === 'pessoa' ? 'pessoaMenina' : fxk0].bb, gx = pcGrade(nxC, (a1 - a0) / (1 - b0), M.iw, xH, 2);
      for (let j = 0; j < nxC; j++) {
        const fk = fxk0 === 'pessoa' ? PROP_PESSOAS[nPessoa++ % 3] : fxk0;
        const [e0, e1, g0] = PROP_FIG[fk].bb, ar = (e1 - e0) / (1 - g0), colW = (M.iw - (gx.c - 1) * 2) / gx.c;
        const r = Math.floor(j / gx.c), cc = j % gx.c, yb = yTop + xH - r * (gx.fh + 2);
        const pP = c.fixo && cfg.fixo === 'carro' ? Math.min(Math.ceil(f * 1.8), colW * 0.3) : 0; // a placa P, ao lado do carro
        const cxx = pcFigCaixa(fk, ix + cc * (colW + 2), yb - gx.fh, colW - (pP ? pP + 4 : 0), gx.fh, pP ? 'esq' : undefined);
        itens.push(pcImg(fk, cxx, { linha, papel: c.fixo ? 'figFixa' : 'figX', casa: k,
          din: (it, Dn) => { const e = pcCasaEstado(Dn, c); pcSetChegada(it, c.fixo ? 1 : THREE.MathUtils.clamp(e.u / 0.25, 0, 1)); } }));
        if (pP >= f * 1.3) { const ph = Math.min(pP * 1.15, gx.fh); itens.push({ tipo: 'placaP', x: ix + M.iw - pP, y: yb - ph, w: pP, h: ph, t: 'P', f, papel: 'placaP' }); }
      }
      yTop += xH;
      // rótulo do x (embaixo): "bolo 3", "5 pessoas", "1 kg", "entrada"
      const xl = M.labX ? pcCabe(rotXTextos(c, M.xOpc), f, M.iw) : null;
      if (xl) itens.push(pcTxt(xl, ix, cy + M.ch - 6 - hl, M.iw, f, { cor: '#fdf9f1', linha, papel: 'rotX', cls: 'pc-rot',
        din: (it, Dn) => { const e = pcCasaEstado(Dn, c); pcSetVis(it, c.fixo || e.u > 0); } }));
    });
    if (cfg.acum) { // a jarra que junta tudo (suco), numa coluna à direita: o nível sobe com o total
      const aw = M.area.accW, cx = M.area.x + M.area.w + vao, cy = M.area.y, ch = M.area.h, iw = aw - 12;
      itens.push({ tipo: 'casa', x: cx, y: cy, w: aw, h: ch, cor: '#d8dee9', papel: 'acum', din: (it) => { it.vis = true; } });
      const tot = D.linhas[D.linhas.length - 1].y;
      const textos = v => [pcUn(v, Y) + propConv(v, Y).replace(/^ \(= (.*)\)$/, ' = $1'), pcUn(v, Y), pcUnAbrev(v, Y)]; // (8b4: nunca o número sem a unidade)
      const estados = [D].concat(D.linhas.map((l, i) => Object.assign({}, D, { p: i + 1, ultimaVista: i, revelado: true })));
      let v = -1; for (let j = 0; j < 3; j++) if (estados.every(E => pcLarg(textos(pcAgora(E).y)[j], f) <= iw)) { v = j; break; }
      if (v >= 0) itens.push(pcTxt(textos(pcAgora(D).y)[v], cx + 6, cy + 6, iw, f, { papel: 'acumRot', cls: 'pc-rot pc-forte', cor: cfg.liq, v,
        din: (it, Dn) => pcSetTxt(it, textos(pcAgora(Dn).y)[it.v]) }));
      const fig = pcFigCaixa(cfg.acum, cx + 6, cy + 6 + (v >= 0 ? hl + 4 : 0), iw, ch - 12 - (v >= 0 ? hl + 4 : 0));
      pcLiquido(itens, cfg.acum, fig, cfg.liq, Dn => Dn.yc / Math.max(tot, 1e-9), 'liqAcum', true);
      itens.push(pcImg(cfg.acum, fig, { papel: 'figAcum' }));
    }
    return true;
  }
  // Os textos do selo de preço de uma casa, do mais longo ao mais curto ("R$ 8,00 fixo", "R$ 8,00"; 8b4: nunca "R$ 8", sem os centavos).
  function pcTagTextos(c, Y) { return c.fixo ? [pcUn(c.dy, Y) + ' fixo', pcUn(c.dy, Y), pcUnCurta(c.dy, Y)] : [pcUn(c.dy, Y), pcUnCurta(c.dy, Y)]; }
  // Quanto da casa já foi preenchido (0 = vazia, 1 = cheia), pelo x de agora.
  function pcCasaEstado(Dn, c) {
    if (c.fixo) return { u: 1 };
    const u = c.dx > 0 ? (Dn.xc - c.x0) / c.dx : (Dn.xc >= c.x1 ? 1 : 0);
    return { u: THREE.MathUtils.clamp(u, 0, 1) };
  }
  // Líquido dentro de um recipiente (atrás do vidro da jarra, na frente do balde e dos galões), com o nível pedido.
  // Fase 8b3: jarra e balde medidos nas figuras reais (revisao/amostras-8b/gerador-8b3/liquido.py): a caixa do corpo (sem a
  // alça) em frações da caixa da figura; o contorno do líquido é o clip-path .pc-liq-jarra / .pc-liq-balde (algebra.html).
  const PC_INTERIOR = { jarra: [0.004, 0.801, 0.141, 0.947], balde: [0.004, 0.991, 0.212, 0.971], galaoGasolina: [0.12, 0.88, 0.3, 0.97], galaoEtanol: [0.12, 0.88, 0.3, 0.97] };
  function pcLiquido(itens, k, fig, cor, nivel, papel, atras) {
    const [a, b, c, d] = PC_INTERIOR[k] || [0.15, 0.85, 0.2, 0.97];
    const x = fig.ox + a * fig.ow, w = (b - a) * fig.ow, y0 = fig.oy + c * fig.oh, h = (d - c) * fig.oh;
    itens.push({ tipo: 'liq', x, y: y0, w, h, cor, papel, fig: k, atras: !!atras, nivel,
      din: (it, Dn) => pcSetNivel(it, THREE.MathUtils.clamp(nivel(Dn), 0, 1)) });
    return { x, y: y0, w, h };
  }

  // ---- Cena "enche": a fonte (torneira, chuveiro, bomba, garrafa) enche o recipiente; marcas na cor de cada linha ----
  // Torneira e chuveiro: o balde enche (a água por cima do balde, no formato dele). Mistura e refresco: recipientes de
  // vidro (desenhados em HTML) com o galão (ou a garrafa) de cada líquido em cima, para saber qual é qual.
  function pcEncheCena(D, cfg, L, R, itens) {
    const f = L.f, hl = pcHL(f), pad = L.cel ? 6 : 10, vao = L.cel ? 6 : 10, X = D.x, Y = D.y;
    const A = { x: R.x + pad, y: R.y + pad, w: R.w - 2 * pad, h: R.h - 2 * pad };
    if (A.h < 70 || A.w < 170) return false;
    const yMax = Math.max(...D.linhas.map(l => l.y)), xMax = Math.max(...D.linhas.map(l => l.x));
    const vidro = cfg.recip.length === 2;
    const indW = cfg.ind ? Math.min(A.h * 0.62, A.w * 0.26) : 0;
    const fonteW = Math.min(A.w * 0.22, A.h * 0.7);
    const recW = A.w - fonteW - indW - vao * (cfg.ind ? 2 : 1);
    if (recW < 80) return false;
    const fonte = pcFigCaixa(cfg.fonte, A.x, A.y, fonteW, Math.min(A.h * 0.5, fonteW), 'esq');
    const iFonte = itens.length;
    itens.push(pcImg(cfg.fonte, fonte, { papel: 'fonte' }));
    if (!vidro && !cfg.camadas) { // gotas caindo da torneira (só enquanto anima)
      const gh = Math.max(10, Math.min(fonte.oh * 0.3, 18)), gx = fonte.ox + fonte.ow * (cfg.fonte === 'torneira' ? 0.86 : 0.7) - gh * 0.35;
      for (let j = 0; j < 2; j++) itens.push(pcImg('gota', pcFigCaixa('gota', gx, fonte.oy + fonte.oh + 4 + j * (gh + 6), gh, gh), { papel: 'gota', cls: 'pc-gota',
        din: (it) => { pcSetVis(it, !!state.prop.anim.rodando); pcSetCls(it, 'pc-cai', !!state.prop.anim.rodando); } }));
    }
    // o que cada recipiente mostra: [valor de agora (animado), unidade, cor, nome]
    const rec = cfg.camadas ? [{ v: Dn => Dn.xc, u: X, cor: cfg.liq[0], nome: D.ex.nomes ? D.ex.nomes[0] : '', fig: 'jarra', linha: l => l.x, cap: xMax, agora: a => a.x }]
      : cfg.recip.length === 2 ? [{ v: Dn => Dn.xc, u: X, cor: cfg.liq[0], nome: D.ex.nomes[0], fig: cfg.recip[0], linha: l => l.x, agora: a => a.x }, { v: Dn => Dn.yc, u: Y, cor: cfg.liq[1], nome: D.ex.nomes[1], fig: cfg.recip[1], linha: l => l.y, agora: a => a.y }]
        : [{ v: Dn => Dn.yc, u: Y, cor: cfg.liq[0], fig: cfg.recip[0], linha: l => l.y, cap: yMax, agora: a => a.y }];
    const capComum = Math.max(xMax, yMax);
    const n = rec.length, rw = (recW - (n - 1) * vao) / n, marcaW = Math.min(64, rw * 0.3);
    for (let r = 0; r < n; r++) {
      const E = rec[r], rx = A.x + fonteW + vao + r * (rw + vao), tw = rw - marcaW, cap = E.cap || capComum;
      // rótulo (o valor da última linha completa, como o contador): "1.250 mL", "40 L"
      const textos = Dn => { const v = E.agora(pcAgora(Dn)); return [pcUn(v, E.u), pcUnCurta(v, E.u), pcUnAbrev(v, E.u)]; }; // (8b4: com a unidade)
      const todos = [D].concat(D.linhas.map((l, i) => Object.assign({}, D, { p: i + 1, ultimaVista: i, revelado: true }))).map(textos);
      let vr = -1; for (let v = 0; v < 3; v++) if (todos.every(t => pcLarg(t[v], f) <= tw)) { vr = v; break; }
      const nomeT = vidro && E.nome ? pcCabe([E.nome], f, tw) : null; // 8b3: o nome ("gasolina") só se couber inteiro
      const nomeH = nomeT ? hl : 0, iconeH = vidro ? Math.min(44, A.h * 0.2) : 0;
      const fy0 = A.y + (vr >= 0 ? hl + 4 : 0) + (iconeH ? iconeH + 4 : 0), fh = A.y + A.h - nomeH - (nomeH ? 4 : 0) - fy0;
      if (fh < 40) return false;
      let caixaLiq;
      if (vidro) { // recipiente de vidro (HTML) + o galão/garrafa em cima
        const vw = Math.min(tw * 0.8, fh * 0.75), vx = rx + (tw - vw) / 2;
        if (iconeH >= 24) itens.push(pcImg(E.fig, pcFigCaixa(E.fig, vx, A.y + (vr >= 0 ? hl + 4 : 0), vw, iconeH), { papel: 'icone' + r }));
        itens.push({ tipo: 'vidro', x: vx, y: fy0, w: vw, h: fh, papel: 'vidro' + r });
        caixaLiq = { x: vx + 4, y: fy0 + 4, w: vw - 8, h: fh - 8 };
        pcLiquidoCaixa(itens, caixaLiq, E.cor, Dn => E.v(Dn) / cap, 'liq' + r);
        if (nomeH) itens.push(pcTxt(nomeT, rx, A.y + A.h - hl, tw, f, { papel: 'nome' + r, cls: 'pc-rot', cor: E.cor }));
      } else if (cfg.camadas) { // refresco: a jarra de vidro com a água (o total) e, embaixo, o suco, atrás do vidro
        const fig = pcFigCaixa('jarra', rx, fy0, tw, fh);
        if (fig.oh < 40) return false;
        caixaLiq = pcLiquido(itens, 'jarra', fig, cfg.liq[0], Dn => Dn.xc / cap, 'liqAgua', true);
        pcLiquido(itens, 'jarra', fig, cfg.liq[1], Dn => Dn.yc / cap, 'liqSuco', true);
        itens.push(pcImg('jarra', fig, { papel: 'recip' + r }));
      } else { // o balde, com a água por cima
        const fig = pcFigCaixa(E.fig, rx, fy0, tw, fh);
        if (fig.oh < 40) return false;
        itens.push(pcImg(E.fig, fig, { papel: 'recip' + r }));
        caixaLiq = pcLiquido(itens, E.fig, fig, E.cor, Dn => E.v(Dn) / cap, 'liq' + r, false);
      }
      const topoFig = caixaLiq ? Math.min(...itens.filter(it => it.papel === 'recip' + r || it.papel === 'vidro' + r || it.papel === 'icone' + r).map(it => it.y)) : fy0;
      if (vr >= 0) itens.push(pcTxt(textos(D)[vr], rx, Math.max(A.y, topoFig - hl - 4), tw, f, { papel: 'rotRecip' + r, cls: 'pc-rot pc-forte', cor: cfg.camadas ? '#fdf9f1' : (vidro ? E.cor : '#8fdcff'), vr, din: (it, Dn) => pcSetTxt(it, textos(Dn)[it.vr]) }));
      const xm = vidro ? rx + (tw + Math.min(tw * 0.8, fh * 0.75)) / 2 + 4 : rx + tw + 4;
      pcMarcas(D, itens, caixaLiq, xm, rx + rw - xm, f, l => (cfg.camadas ? l.y : E.linha(l)) / cap);
    }
    // a fonte desce até a boca do (1º) recipiente, numa cena alta; as gotas vão junto
    const rec0 = itens.find(it => it.papel === 'recip0' || it.papel === 'vidro0');
    const desce = rec0 ? Math.max(0, Math.min(rec0.y - 6 - fonte.oh * 0.4 - fonte.oy, A.y + A.h - fonte.oh - 3 * hl - fonte.oy)) : 0;
    if (desce > 0) { itens.slice(iFonte).forEach(it => { if (it.papel === 'fonte' || it.papel === 'gota') { it.y += desce; it.iy += desce; } }); fonte.oy += desce; }
    if (cfg.camadas) { // legenda das cores abaixo da fonte
      const ly = fonte.oy + fonte.oh + 8;
      [[D.ex.nomes[0], cfg.liq[0]], [D.ex.nomes[1], cfg.liq[1]]].forEach(([t, cor], j) => { if (ly + (j + 1) * hl <= A.y + A.h && pcLarg('■ ' + t, f) <= fonteW) itens.push(pcTxt('■ ' + t, A.x, ly + j * hl, fonteW, f, { cor, papel: 'legCamada', cls: 'pc-rot' })); });
    }
    if (cfg.ind) pcIndicador(D, cfg, L, { x: A.x + A.w - indW, y: A.y, w: indW, h: A.h }, itens);
    return true;
  }
  function pcLiquidoCaixa(itens, c, cor, nivel, papel) {
    itens.push({ tipo: 'liq', x: c.x, y: c.y, w: c.w, h: c.h, cor, papel, fig: 'vidro', nivel, din: (it, Dn) => pcSetNivel(it, THREE.MathUtils.clamp(nivel(Dn), 0, 1)) });
  }
  // Marcas (tracinhos coloridos) de cada linha da tabela, ao lado do recipiente; a da pergunta com "?" até o fim.
  function pcMarcas(D, itens, inter, x, w, f, frac) {
    if (w < 10) return;
    D.linhas.forEach((l, i) => {
      if (D.nem && l.x === 0) return;
      const G = pcGrupo(D, i), y = inter.y + inter.h * (1 - THREE.MathUtils.clamp(frac(l), 0, 1));
      itens.push({ tipo: 'marca', x, y: y - 2, w: Math.min(w, 18), h: 4, cor: G.cor, linha: i, papel: 'marca',
        din: (it, Dn) => pcSetVis(it, Dn.visiveis[i] && (l.papel !== 'q' || Dn.revelado)) });
    });
    const iq = D.linhas.findIndex(l => l.papel === 'q');
    if (iq >= 0 && w >= pcLarg('?', f) + 22) {
      const y = inter.y + inter.h * (1 - THREE.MathUtils.clamp(frac(D.linhas[iq]), 0, 1));
      itens.push(pcTxt('?', x + 20, Math.max(inter.y, y - pcHL(f) / 2), w - 20, f, { papel: 'marcaQ', cls: 'pc-rot pc-forte', cor: PC_CORES[pcGrupo(D, iq).j % 5],
        din: (it, Dn) => pcSetVis(it, !Dn.revelado) }));
    }
  }
  // Indicador do x: relógio (ponteiros em SVG por cima do prop-relogio e o tempo em HTML), galão (litros) ou taxímetro
  // (o valor em R$ por cima do visor).
  function pcIndicador(D, cfg, L, B, itens) {
    const f = L.f, hl = pcHL(f), X = D.x, Y = D.y, k = cfg.ind;
    const val = k === 'taximetro' ? (Dn => pcAgora(Dn).y) : (Dn => pcAgora(Dn).x), un = k === 'taximetro' ? Y : X; // o valor da última linha completa
    // (8b4: o taxímetro sempre "R$ 19,40"; o relógio e o galão sempre com a unidade)
    const textos = Dn => [(k === 'relogio' ? '⏱ ' : '') + pcUn(val(Dn), un), pcUn(val(Dn), un), pcUnAbrev(val(Dn), un)];
    const todos = [D].concat(D.linhas.map((l, i) => Object.assign({}, D, { p: i + 1, ultimaVista: i, revelado: true }))).map(textos);
    if (k === 'taximetro') { // o valor no visor (se couber com letra ≥ f), senão embaixo
      const fig = pcFigCaixa(k, B.x, B.y, B.w, B.h - hl - 4);
      if (fig.oh < 30) return false;
      itens.push(pcImg(k, fig, { papel: 'indicador' }));
      const vis = { x: fig.ox + 0.22 * fig.ow, y: fig.oy + 0.17 * fig.oh, w: 0.58 * fig.ow, h: 0.46 * fig.oh };
      let v = -1; for (let j = 1; j < 3; j++) if (todos.every(t => pcLarg(t[j], f) <= vis.w - 4) && vis.h >= hl) { v = j; break; }
      if (v >= 0) itens.push(pcTxt(textos(D)[v], vis.x, vis.y + (vis.h - hl) / 2, vis.w, f, { papel: 'visor', cls: 'pc-visor', v, din: (it, Dn) => pcSetTxt(it, textos(Dn)[it.v]) }));
      else {
        let v2 = -1; for (let j = 1; j < 3; j++) if (todos.every(t => pcLarg(t[j], f) <= B.w)) { v2 = j; break; }
        if (v2 >= 0) itens.push(pcTxt(textos(D)[v2], B.x, fig.oy + fig.oh + 4, B.w, f, { papel: 'visor', cls: 'pc-rot pc-forte', cor: '#ffc72c', v: v2, din: (it, Dn) => pcSetTxt(it, textos(Dn)[it.v]) }));
        else return false;
      }
      return true;
    }
    let v = -1; for (let j = 0; j < 3; j++) if (todos.every(t => pcLarg(t[j], f) <= B.w)) { v = j; break; }
    const fig = pcFigCaixa(k, B.x, B.y, B.w, B.h - (v >= 0 ? hl + 4 : 0));
    if (fig.oh < 28) return;
    if (k === 'relogio') {
      itens.push(pcImg(k, fig, { papel: 'indicador' }));
      const [x0, , y0] = PROP_FIG.relogio.bb, S = fig.oh / (1 - y0), cx = fig.ox - x0 * S + 0.495 * S, cy = fig.oy - y0 * S + 0.575 * S, r = 0.3 * S;
      const minutos = X.curto === 'h' ? (t => t * 60) : (t => t);
      itens.push({ tipo: 'ponteiros', x: cx - r, y: cy - r, w: 2 * r, h: 2 * r, papel: 'ponteiros',
        din: (it, Dn) => { const m = minutos(Dn.xc); pcSetPonteiros(it, (m % 60) * 6, (m / 60 % 12) * 30); } });
    } else { // galão de gasolina da moto (litros)
      itens.push(pcImg(k, fig, { papel: 'indicador' }));
      const xMax = Math.max(...D.linhas.map(l => l.x));
      pcLiquido(itens, k, fig, '#ffc72c', Dn => Dn.xc / Math.max(xMax, 1e-9), 'liqInd', false);
    }
    if (v >= 0) itens.push(pcTxt(textos(D)[v], B.x, fig.oy + fig.oh + 4, B.w, f, { papel: 'indTxt', cls: 'pc-rot pc-forte', cor: '#ffc72c', v, din: (it, Dn) => pcSetTxt(it, textos(Dn)[it.v]) }));
  }

  // ---- Cena "anda": a figura anda numa pista (rua, piscina) com placas na cor de cada linha ----
  function pcAndaCena(D, cfg, L, R, itens) {
    const f = L.f, hl = pcHL(f), pad = L.cel ? 6 : 10, vao = L.cel ? 4 : 8, X = D.x, Y = D.y;
    const A = { x: R.x + pad, y: R.y + pad, w: R.w - 2 * pad, h: R.h - 2 * pad };
    if (A.h < 64 || A.w < 160) return false;
    const pelaY = !D.nem, tot = Math.max(...D.linhas.map(l => pelaY ? l.y : l.x)), unP = pelaY ? Y : X;
    const trilhoH = Math.max(12, Math.min(A.h * 0.12, 30));
    let movH = Math.max(22, Math.min(A.h * 0.34, L.cel ? 70 : 120));
    // (8b4: numa cena alta e estreita o táxi de 120 px ficava com 204 px de largura e as placas da estrada se espremiam em
    // 70 px — "4" e "10" sumiam: a figura que anda tem no máximo 1/3 da largura da pista)
    { const [m0, m1, n0] = PROP_FIG[cfg.movel].bb; movH = Math.max(22, Math.min(movH, A.w * 0.33 * (1 - n0) / (m1 - m0))); }
    // o indicador fica no alto à esquerda; as placas (rótulos) numa ou duas faixas acima da figura que anda
    let faixas = A.h - trilhoH - movH - 2 * vao >= 3 * hl + 60 ? 2 : 1;
    let indH = Math.max(0, A.h - trilhoH - movH - faixas * (hl + 6) - 2 * vao);
    // Fase 8b3: o taxímetro é o que mostra o preço — ele não sai: a figura que anda fica menor (até 34 px) e as placas
    // numa faixa só; se nem assim couber, esta cena não serve (o plano tenta outra divisão da camada).
    const taxim = cfg.ind === 'taximetro';
    if (taxim) {
      while (indH < 64 && movH > 34) { movH = Math.max(34, movH - 6); faixas = A.h - trilhoH - movH - 2 * vao >= 3 * hl + 60 ? 2 : 1; indH = Math.max(0, A.h - trilhoH - movH - faixas * (hl + 6) - 2 * vao); }
      if (indH < 64 && faixas === 2) { faixas = 1; indH = Math.max(0, A.h - trilhoH - movH - (hl + 6) - 2 * vao); }
      if (indH < 44) return false;
    }
    const [m0, m1, n0] = PROP_FIG[cfg.movel].bb, movW = movH * (m1 - m0) / (1 - n0);
    const px0 = A.x + movW / 2, px1 = A.x + A.w - movW / 2;
    if (px1 - px0 < 60) return false;
    const P = v => px0 + (px1 - px0) * THREE.MathUtils.clamp(v / Math.max(tot, 1e-9), 0, 1);
    const yTrilho = A.y + A.h - trilhoH;
    itens.push({ tipo: 'trilho', x: A.x, y: yTrilho, w: A.w, h: trilhoH, papel: 'pista', pista: cfg.pista });
    // placas: postes coloridos da faixa de rótulos até a pista; rótulo com o valor de cada linha (os que cabem)
    const yFaixa0 = yTrilho - movH - vao - faixas * (hl + 6);
    const ordem = D.linhas.map((l, i) => i).sort((a, b) => { const pa = D.linhas[a].papel === 'q' ? 0 : D.linhas[a].ref ? 1 : 2, pb = D.linhas[b].papel === 'q' ? 0 : D.linhas[b].ref ? 1 : 2; return pa - pb || a - b; });
    // uma só forma para todas as placas ("80 m", ou "80" com a unidade no nome do gráfico): a que deixa mais placas à vista
    const colocar = (v, so) => {
      const postos = [], pos = {};
      ordem.forEach(i => {
        if (so && !so.has(i)) return;
        const l = D.linhas[i], val = pelaY ? l.y : l.x, x = P(val), t = [pcUn(val, unP), pcUnCurta(val, unP), propN(val)][v];
        for (let fx = 0; fx < faixas; fx++) {
          const w = pcLarg(t, f) + 8, xa = THREE.MathUtils.clamp(x - w / 2, A.x, A.x + A.w - w), ya = yFaixa0 + fx * (hl + 6), r = { x: xa, y: ya, w, h: hl, t };
          if (postos.every(o => o.x + o.w + 4 <= r.x || r.x + r.w + 4 <= o.x || o.y + o.h + 4 <= r.y || r.y + r.h + 4 <= o.y)) { postos.push(r); pos[i] = r; break; }
        }
      });
      return pos;
    };
    // Fase 8b4 (teste da 8b3: no táxi, "8" e "10" sumiam e ficavam buracos): todas as placas com o número; se não couberem,
    // uma sim, uma não (contando da última, a da pergunta), sem outros buracos; só sem nem isso, as que couberem.
    const nL = D.linhas.length, todas = new Set(D.linhas.map((l, i) => i)), alternadas = new Set(D.linhas.map((l, i) => i).filter(i => (nL - 1 - i) % 2 === 0 || D.linhas[i].papel === 'q'));
    let pos = null;
    for (const so of [todas, alternadas]) { for (let v = 0; v < 3 && !pos; v++) { const p2 = colocar(v, so); if (Object.keys(p2).length === so.size) pos = p2; } if (pos) break; }
    if (!pos) for (let v = 0; v < 3; v++) { const p2 = colocar(v); if (!pos || Object.keys(p2).length > Object.keys(pos).length) pos = p2; }
    D.linhas.forEach((l, i) => {
      const G = pcGrupo(D, i), x = P(pelaY ? l.y : l.x), q = l.papel === 'q', r = pos[i];
      itens.push({ tipo: 'poste', x: x - 1.5, y: r ? r.y + hl : yFaixa0 + hl, w: 3, h: yTrilho - (r ? r.y + hl : yFaixa0 + hl), cor: G.cor, linha: i, papel: 'poste',
        din: (it, Dn) => pcSetVis(it, Dn.visiveis[i] && (!q || Dn.revelado)) });
      if (r) itens.push(pcTxt(r.t, r.x, r.y, r.w, f, { cor: G.cor, linha: i, papel: 'placa', cls: 'pc-rot pc-forte pc-placa', q,
        din: (it, Dn) => { pcSetVis(it, Dn.visiveis[i] || q); pcSetTxt(it, q && !Dn.revelado ? '?' : r.t); } }));
    });
    // a figura que anda
    const movel = { ox: 0, oy: yTrilho - movH + Math.min(6, trilhoH * 0.3), ow: movW, oh: movH };
    itens.push(Object.assign(pcImg(cfg.movel, movel, { papel: 'movel' }), { din: (it, Dn) => pcSetX(it, P(pelaY ? Dn.yc : Dn.xc) - movW / 2) }));
    if (cfg.ind && indH >= 44) { const ih = Math.min(indH, L.cel ? 110 : 170); const ok = pcIndicador(D, cfg, L, { x: A.x, y: A.y + indH - ih, w: Math.min(A.w * 0.5, ih * 1.9), h: ih }, itens); if (taxim && !ok) return false; }
    return true;
  }

  // ---- Fase 8c: as cenas das inversas ----
  // Tempo de agora da linha que a cena mostra, no passo da unidade (dia a dia, viagem a viagem; na corrida, em ~15
  // passos do tempo do carro mais lento): o contador mostra ele subindo até o y da linha.
  function propInvT(D) {
    const l = D.linhas[D.lc];
    if (!l) return 0;
    if (D.uc >= 1 - 1e-9) return l.y;
    if (D.def.cena === 'corrida') { const T = Math.max(l.y, D.y1), st = passoBonito(T / 15); return Math.min(l.y, Math.floor(D.uc * T / st + 1e-9) * st); }
    const st = l.y >= 3 ? 1 : passoBonito(l.y / 6);
    return Math.min(l.y, Math.floor(D.uc * l.y / st + 1e-9) * st);
  }
  // Cena "partes" (■ = uma célula): cada x é uma coluna na sua cor, a figura dele embaixo e a parte dele do total em cima (y células: os dias
  // de trabalho do pedreiro, as horas da torneira, as viagens do caminhão, os dias de ração). Todas as linhas da tabela
  // usam a mesma célula e a mesma largura de coluna: com mais x, as colunas ficam mais baixas e o retângulo todo (x · y
  // células, na moldura da cor da linha) tem sempre a mesma área. Nos galões (trocar), cada galão é uma coluna com os
  // seus x litros, e eles enchem um depois do outro.
  function pcPartesCena(D, cfg, L, R, itens, minima) {
    const f = L.f, hl = pcHL(f), pad = L.cel ? 6 : 10, gap = L.cel ? 3 : 5, X = D.x, Y = D.y, n0 = itens.length;
    const A = { x: R.x + pad, y: R.y + pad, w: R.w - 2 * pad, h: R.h - 2 * pad };
    if (A.w < (minima ? 50 : 80) || A.h < (minima ? 22 : 96)) return false;
    const dims = D.linhas.map(l => (cfg.trocar ? { n: l.y, h: l.x } : { n: l.x, h: l.y }));
    const nMax = Math.max(...dims.map(d => d.n)), hMax = Math.max(...dims.map(d => d.h));
    const uCel = cfg.celUn || (cfg.trocar ? X : Y), uCol = cfg.trocar ? Y : X; // a unidade de uma célula e a de uma coluna
    const colMin = L.cel ? 10 : 14, celMin = L.cel ? 5 : 7;
    // colunas: cada uma = g (1, 2, 5, 10…) quando não cabem todas; a mesma largura em todas as linhas
    let g = null;
    for (const gg of PC_UNIDADES) if (nMax / gg <= Math.floor((A.w + gap) / (colMin + gap)) + 1e-9) { g = gg; break; }
    if (!g) return false;
    const nCol = Math.ceil(nMax / g - 1e-9), colW = Math.min(L.cel ? 44 : 64, (A.w - (nCol - 1) * gap) / nCol);
    const [a0, a1, b0] = PROP_FIG[cfg.fx].bb, arF = (a1 - a0) / (1 - b0);
    let figH = minima ? 0 : Math.min(colW / arF, L.cel ? 38 : 60, A.h * 0.26);
    if (figH < (L.cel ? 14 : 18)) figH = 0; // colunas estreitas demais: sem as figuras (a legenda diz o que é cada coluna)
    // legenda: "cada ■ = 1 dia de 1 pedreiro" e, com as colunas agrupadas, "cada coluna = 10 galões" (na mesma linha ou na
    // de baixo), com a figura do todo antes, se couber
    const W0 = A.w, cadaColT = g > 1 ? [`cada coluna = ${propN(g)} ${uCol.p}`, `coluna = ${propN(g)} ${pcNomeAbrev(2, uCol)}`] : [];
    const legLinhas0 = g > 1 && pcCabe(cadaColT, f, W0) ? 2 : 1;
    // (8c: na cena mínima baixa — a faixa do celular no modo aula —, só as colunas, sem a legenda; o contador diz o resto)
    const semLeg = minima && A.h < legLinhas0 * hl + 4 + 4 + 30;
    const legH = semLeg ? 0 : legLinhas0 * hl + 4, topo = A.y + legH + (semLeg ? 0 : 4), gridH = A.y + A.h - (figH ? figH + 4 : 0) - topo - (semLeg ? 4 : 6);
    if (gridH < (minima ? 14 : 40)) return false;
    let u = null;
    const uOk = uu => hMax / uu <= Math.floor(gridH / celMin) + 1e-9;
    // (a célula "limpa": um número de unidades que divide as alturas de todas as linhas, quando dá)
    const US = uCel.curto === 'min' ? [1, 2, 5, 10, 15, 20, 30, 40, 60, 80, 120, 240, 480] : PC_UNIDADES; // (minutos: de 15, 30, 60…)
    // cada célula = 1 (a contagem de verdade: 1 dia, 1 viagem) quando as células ficam com pelo menos 6 px (5 no celular);
    // senão, a menor que divide as alturas de todas as linhas; senão, a menor que cabe (a última célula fica parcial)
    if (hMax <= Math.floor(gridH / (L.cel ? 5 : 6)) + 1e-9 && dims.every(d2 => pcInteiro(d2.h))) u = 1;
    if (!u) for (const uu of US) if (uOk(uu) && dims.every(d2 => pcInteiro(d2.h / uu))) { u = uu; break; }
    if (!u) for (const uu of US) if (uOk(uu)) { u = uu; break; }
    if (!u) return false;
    const cellsMax = hMax / u, cellH = Math.min(L.cel ? 20 : 28, gridH / Math.ceil(cellsMax - 1e-9));
    const vCel = pcUn(cfg.trocar ? u * g : u, uCel); // (galões agrupados: a célula de uma coluna de g galões vale g · u litros)
    const legs = cfg.trocar ? [`cada ■ = ${vCel}`, `■ = ${vCel}`] : [`cada ■ = ${vCel} de 1 ${X.s}`, `cada ■ = ${vCel} de 1 ${pcNomeAbrev(1, X)}`, `■ = ${vCel} de 1 ${pcNomeAbrev(1, X)}`, `■ = ${vCel}`];
    if (g > 1 && legLinhas0 < 2 && !semLeg) return false; // (nem "coluna = 10 galões" cabe)
    const icH = Math.min(legH + 2, Math.ceil(hl * 1.4));
    let icW0 = 0;
    if (cfg.total && !minima) { const [c0, c1, d0] = PROP_FIG[cfg.total].bb; icW0 = Math.ceil(icH * (c1 - c0) / (1 - d0)); }
    // numa linha só (a célula e a coluna), com a figura do todo; depois sem a figura; depois em duas linhas
    let leg = null, leg2 = null, icW = 0;
    const junta = (a, b) => (b ? a + ' · ' + b : a);
    for (const t of legs) {
      for (const ic of icW0 ? [icW0, 0] : [0]) {
        const wl = A.w - (ic ? ic + 6 : 0);
        const t1 = g > 1 ? cadaColT.map(c => junta(t, c)).find(tt => pcLarg(tt, f) <= wl) : (pcLarg(t, f) <= wl ? t : null);
        if (t1) { leg = t1; icW = ic; break; }
        if (g > 1 && pcLarg(t, f) <= wl && pcCabe(cadaColT, f, wl)) { leg = t; leg2 = pcCabe(cadaColT, f, wl); icW = ic; break; } // (a 2ª linha também ao lado da figura do todo)
      }
      if (leg) break;
    }
    if (semLeg) { leg = null; leg2 = null; icW = 0; }
    else if (!leg || (g > 1 && !leg2 && !leg.includes('coluna'))) return false;
    if (icW) itens.push(pcImg(cfg.total, { ox: A.x, oy: A.y + 1, ow: icW, oh: icH }, { papel: 'figTotal' }));
    if (leg) itens.push(pcTxt(leg, A.x + (icW ? icW + 6 : 0), A.y + 2, A.w - (icW ? icW + 6 : 0), f, { papel: 'legenda', cls: 'pc-leg', h: hl }));
    if (leg2) itens.push(pcTxt(leg2, A.x + (icW ? icW + 6 : 0), A.y + 2 + hl, A.w - (icW ? icW + 6 : 0), f, { papel: 'legenda2', cls: 'pc-leg', h: hl }));
    // a linha que a cena mostra
    const lc = D.lc, d = dims[lc], G = pcGrupo(D, lc), q = D.linhas[lc].papel === 'q';
    const nc = d.n / g, cols = Math.ceil(nc - 1e-9), cc = d.h / u; // colunas (a última pode ser parcial) e células de cada uma
    const larg = j => colW * (j === cols - 1 && !pcInteiro(nc) ? nc - Math.floor(nc) : 1);
    const totalW = (cols - 1) * (colW + gap) + larg(cols - 1), x0 = A.x + (A.w - totalW) / 2;
    const fundo = topo + 4 + gridH; // base das colunas
    itens.push({ tipo: 'casa', x: x0 - 6, y: topo - 2, w: totalW + 12, h: fundo - topo + 8 + (figH ? figH + 2 : 0), cor: G.cor, linha: lc, papel: 'casaLinha', q,
      din: (it, Dn) => { pcSetCls(it, 'pc-pergunta', q && !Dn.revelado); it.vis = true; } });
    // (galões: um depois do outro; a última coluna, mais estreita, vale a fração dela)
    const capW = j => (j === cols - 1 && !pcInteiro(nc) ? nc - Math.floor(nc) : 1), capTot = Array.from({ length: cols }, (_, j) => capW(j)).reduce((a, b) => a + b, 0);
    const capAntes = j => { let t = 0; for (let i = 0; i < j; i++) t += capW(i); return t; };
    for (let j = 0; j < cols; j++) {
      const cx = x0 + j * (colW + gap), w = larg(j), cor = PC_CORES[j % 5], ch = cc * cellH;
      itens.push({ tipo: 'coluna', x: cx, y: fundo - ch, w, h: ch, cor, ch: cellH, linha: lc, col: j, papel: 'coluna',
        din: (it, Dn) => {
          let cheio; // quantas células desta coluna já estão prontas
          if (cfg.trocar) cheio = cc * THREE.MathUtils.clamp((Dn.uc * capTot - capAntes(j)) / capW(j), 0, 1); // um galão depois do outro
          else cheio = Math.min(cc, propInvT(Dn) / u);
          pcSetAltura(it, cheio * cellH);
        } });
      if (figH && itens.filter(t => t.tipo === 'img').length < PC_IMG_MAX - 2) {
        const fk = cfg.fx === 'pessoa' ? PROP_PESSOAS[j % 3] : cfg.fx;
        itens.push(pcImg(fk, pcFigCaixa(fk, cx, fundo + 4, Math.max(w, colW * 0.6), figH), { papel: 'figX', col: j, linha: lc }));
      }
    }
    void n0;
    return true;
  }
  // Cena "corrida": dois carros (ou dois caminhantes) no mesmo percurso até a bandeira. Em cima, o da referência; embaixo,
  // o da linha de agora (antes de animar, o da pergunta, parado na largada). Cada um anda com a sua velocidade; o relógio
  // (o contador) corre, e cada um mostra o seu tempo ao chegar.
  function pcCorridaCena(D, cfg, L, R, itens, minima) {
    const f = L.f, hl = pcHL(f), pad = L.cel ? 6 : 10, vao = L.cel ? 6 : 10, Y = D.y, X = D.x;
    const A = { x: R.x + pad, y: R.y + pad, w: R.w - 2 * pad, h: R.h - 2 * pad };
    const nF = minima ? 1 : 2;
    if (A.w < (minima ? 70 : 140)) return false;
    let faixaH = (A.h - (nF - 1) * vao) / nF;
    const semRot = minima && faixaH < hl + 28; // (8c: na faixa baixa do celular, só a pista, o carro e a bandeira)
    if (faixaH < (semRot ? 22 : hl + 28)) return false;
    const tr = Math.max(8, Math.min(faixaH * 0.16, 18));
    // (o carro tem no máximo 1/4 da pista: senão ele quase não sai do lugar)
    const larM = k => { const [m0, m1, n1] = PROP_FIG[k].bb; return (m1 - m0) / (1 - n1); };
    const mh = Math.min(faixaH - (semRot ? 0 : hl) - tr + 4, L.cel ? 46 : 78, (A.w * 0.8 * (minima ? 0.4 : 0.25)) / Math.max(larM(cfg.movel[0]), larM(cfg.movel[1])));
    // as faixas só com a altura delas (o nome, o carro e a pista), juntas no meio da cena
    const alt = Math.min(faixaH, (semRot ? 0 : hl + 4) + mh + tr - Math.min(5, tr * 0.35) + 2), sobra = A.h - (nF * alt + (nF - 1) * vao);
    faixaH = alt; A.y += Math.max(0, sobra / 2);
    const [f0, f1, g0] = PROP_FIG[cfg.chegada].bb, fh = Math.min(faixaH - 2, mh * 1.5), fw = fh * (f1 - f0) / (1 - g0);
    const yT = D.linhas[D.iRef].y, iLinha = D.p === null ? D.iQ : D.lc;
    const xsF = [D.iRef, iLinha];
    // as placas do tempo de chegada (à direita, antes da bandeira): a maior delas reserva o lugar
    const tempos = D.linhas.map(l => pcUn(l.y, Y) + propConv(l.y, Y).replace(/^ \(= (.*)\)$/, ' = $1'));
    const tempoW = Math.max(pcLarg('?', f), ...D.linhas.map(l => pcLarg(pcUn(l.y, Y), f))) + 12;
    for (let k = 0; k < nF; k++) {
      const i = minima ? iLinha : xsF[k], l = D.linhas[i], G = pcGrupo(D, i), q = l.papel === 'q', y0 = A.y + k * (faixaH + vao);
      const mov = cfg.movel[minima ? 1 : k], [m0, m1, n1] = PROP_FIG[mov].bb, mw = mh * (m1 - m0) / (1 - n1);
      const xFim = A.x + A.w - fw - 4, pista = xFim - A.x + fw * 0.35;
      if (mh < (semRot ? 14 : 18) || pista - mw < (semRot ? 30 : 60)) return false;
      const rot = semRot ? null : pcCabe([`${pcUn(l.x, X)}`, propN(l.x)], f, A.w - tempoW - 8);
      if (!rot && !semRot) return false;
      if (rot) itens.push(pcTxt(rot, A.x, y0, pcLarg(rot, f) + 4, f, { cor: G.cor, linha: i, papel: 'rotFaixa', cls: 'pc-rot pc-forte' }));
      const yTr = y0 + faixaH - tr;
      itens.push({ tipo: 'trilho', x: A.x, y: yTr, w: pista, h: tr, papel: 'pista', pista: 'rua' });
      itens.push(pcImg(cfg.chegada, pcFigCaixa(cfg.chegada, xFim, yTr + tr - fh, fw, fh), { papel: 'chegada' }));
      const P = u => A.x + (xFim - mw - A.x) * THREE.MathUtils.clamp(u, 0, 1);
      const frac = Dn => { // quanto do percurso já andou
        if (Dn.p === null) return k === 0 && !minima ? 1 : 0;
        const T = Math.max(Dn.linhas[Dn.lc].y, yT), tau = Dn.uc * T;
        return Math.min(1, tau / Math.max(l.y, 1e-9));
      };
      const carro = { ox: A.x, oy: yTr - mh + Math.min(5, tr * 0.35), ow: mw, oh: mh };
      itens.push(Object.assign(pcImg(mov, carro, { papel: 'movel', linha: i }), { din: (it, Dn) => pcSetX(it, P(frac(Dn))) }));
      // o tempo de quem chegou (o da pergunta fica "?" até o fim)
      const tw = tempoW, tx = xFim - tw - 4;
      if (!semRot) itens.push(pcTxt(pcUn(l.y, Y), tx, y0, tw, f, { cor: G.cor, linha: i, papel: 'tempoChegada', cls: 'pc-rot pc-forte pc-placa', tempo: tempos[i],
        din: (it, Dn) => { const chegou = frac(Dn) >= 1 - 1e-9; pcSetVis(it, chegou || (q && Dn.p === null)); pcSetTxt(it, q && !Dn.revelado ? '?' : pcUn(l.y, Y)); } }));
    }
    return true;
  }

  // ---- Gráfico (SVG): eixos com nomes e números (passo "bonito", sem número repetido), pontos na cor do grupo ----
  function pcPassoEixo(max, px, larg, tMin) { // o menor passo 1-2-5 com os números sem se encostar (larg(v): largura do número v)
    let t = passoBonito(Math.max(max, 1e-9) / 6);
    if (tMin && t < tMin) t = tMin; // (8c: x que se conta — pedreiros, caminhões —: de 1 em 1, no mínimo; nada de "1,5 pedreiro")
    for (let k = 0; k < 20; k++) {
      const M = Math.ceil(max / t - 1e-9) * t || t, n = Math.round(M / t), esp = px * t / M;
      let ok = true; for (let i = 0; i <= n && ok; i++) if (larg(limpo(i * t)) + 6 > esp) ok = false;
      if (ok && n >= 1) return { t, max: M };
      t = passoBonito(t * 1.01);
    }
    return { t, max: Math.ceil(max / t - 1e-9) * t || t };
  }
  function pcGrafico(D, L, R, itens) {
    const f = L.f, hl = pcHL(f), pad = L.cel ? 6 : 10;
    const tipo = D.modo === 'tipo';
    const pts = tipo ? D.xs.map((x, i) => ({ x, y: D.ys[i], i })) : D.linhas.map((l, i) => ({ x: l.x, y: l.y, i }));
    const extras = [];
    if (!tipo && D.comDobro) { extras.push({ x: D.dobro.x2, y: D.dobro.y2 }); if (!D.dobro.ok) extras.push({ x: D.dobro.x2, y: 2 * D.dobro.y0 }); }
    const xMax = Math.max(...pts.concat(extras).map(p => p.x)), yMax = Math.max(...pts.concat(extras).map(p => p.y), D.b || 0);
    const yMin = Math.min(0, ...pts.map(p => p.y));
    if (!(xMax > 0) || !(yMax > yMin) || yMin < 0) return false;
    const titulo = R.h >= (L.cel ? 150 : 180) ? 'Gráfico' : null;
    const nomeX = propCol(D.x) + ' (x)', nomeY = propCol(D.y) + ' (y)';
    // caixas dos textos do SVG: de 0,95 da letra acima da linha de base a 0,3 abaixo; 4 px entre dois textos
    // Fase 8b4: em reais, os números do eixo y vão com o "R$" e as duas casas ("R$ 20,00"). Fase 8c (teste da 8b4: num
    // gráfico estreito, "R$" em cima de "20,00" ficava apertado e estranho): ali, os números com as duas casas numa linha
    // só ("20,00") e o "R$" no nome do eixo ("R$ (y)"), como nos livros
    const din = !!(D.y && D.y.dinheiro), numY = v => (din ? propDin(v) : propN(v));
    const baixo = R.y + R.h - pad - Math.ceil(2.6 * f) - 10; // números do x + nome do x
    const dir = R.x + R.w - pad - Math.ceil(pcLarg(propN(xMax * 1.2), f) / 2) - 4;
    let duas = false, topo, ph, ey, larY, kLab = 1;
    for (const d2 of din ? [false, true] : [false]) {
      duas = d2;
      topo = R.y + pad + (titulo ? hl + 4 : 0) + Math.ceil(1.9 * f) + 6; // título + nome do eixo y, acima do número mais alto (em 2 linhas, o nome do eixo vai à direita do eixo, fora do "R$" de cima)
      ph = baixo - topo;
      if (ph < (L.cel ? 48 : 60)) return false; // 8b3: no celular, um gráfico mais baixo ainda serve (2 números no eixo y)
      ey = pcPassoEixo(yMax, ph, () => Math.ceil(1.25 * f) - 2);
      // (em 2 linhas, o número vai numa marca sim e noutra não, se preciso, para não se encostarem)
      kLab = 1; // (8c: o número numa linha só; antes, em 2 linhas, "R$" em cima de "20,00")
      const nY = Math.round(ey.max / ey.t), vs = Array.from({ length: nY }, (_, i) => i + 1).filter(i => (nY - i) % kLab === 0).map(i => limpo(i * ey.t)); // (o 0 do eixo y não é escrito; com uma sim, uma não, a de cima tem número)
      if (d2 && vs.length < 2) return false;
      larY = Math.max(...vs.map(v => (d2 ? pcLarg(propDin(v).replace(/^R\$\s*/, ''), f) : pcLarg(numY(v), f))));
      if (dir - (R.x + pad + larY + 8) >= 80) break;
    }
    const esq = R.x + pad + larY + 8;
    const pw = dir - esq;
    if (pw < 80) return false;
    const ex = pcPassoEixo(xMax, pw, v => pcLarg(propN(v), f), D.inv && D.x && D.x.contavel ? 1 : 0);
    if (Math.round(ey.max / ey.t) < 2 || Math.round(ex.max / ex.t) < 2) return false; // um eixo com um número só não serve
    const X = v => esq + pw * v / ex.max, Y = v => baixo - ph * v / ey.max;
    const s = { tipo: 'svg', x: R.x, y: R.y, w: R.w, h: R.h, papel: 'grafico', el: null, filhos: [], g: { X, Y, ex, ey, esq, dir, topo, baixo } };
    const txt = (t, x, y, ancora, extra) => { const w = pcLarg(t, f), x0 = ancora === 'end' ? x - w : ancora === 'middle' ? x - w / 2 : x; const o = Object.assign({ tag: 'text', t, x, y, ancora, f, l: x0, r: x0 + w, topo: y - f * 0.95, base: y + f * 0.3 }, extra || {}); s.filhos.push(o); return o; };
    if (titulo) txt(titulo, R.x + pad, R.y + pad + f, 'start', { cls: 'pc-svg-tit', papel: 'titulo' });
    // grade e eixos
    for (let i = 1; i <= Math.round(ey.max / ey.t); i++) s.filhos.push({ tag: 'line', x1: esq, y1: Y(i * ey.t), x2: dir, y2: Y(i * ey.t), cls: 'pc-svg-grade' });
    s.filhos.push({ tag: 'line', x1: esq, y1: baixo, x2: dir + 2, y2: baixo, cls: 'pc-svg-eixo', papel: 'eixoX' });
    s.filhos.push({ tag: 'line', x1: esq, y1: baixo, x2: esq, y2: topo - 2, cls: 'pc-svg-eixo', papel: 'eixoY' });
    for (let i = 0; i <= Math.round(ex.max / ex.t); i++) { const v = limpo(i * ex.t); s.filhos.push({ tag: 'line', x1: X(v), y1: baixo, x2: X(v), y2: baixo + 5, cls: 'pc-svg-eixo' }); txt(propN(v), X(v), baixo + 5 + f, 'middle', { cls: 'pc-svg-num', papel: 'marcaX', valor: v }); }
    for (let i = 0; i <= Math.round(ey.max / ey.t); i++) { const v = limpo(i * ey.t); if (i > 0) s.filhos.push({ tag: 'line', x1: esq - 5, y1: Y(v), x2: esq, y2: Y(v), cls: 'pc-svg-eixo' }); if (i > 0 && (Math.round(ey.max / ey.t) - i) % kLab === 0) { if (duas) txt(propDin(v).replace(/^R\$\s*/, ''), esq - 8, Y(v) + f * 0.35, 'end', { cls: 'pc-svg-num', papel: 'marcaY', valor: v, semRS: true }); else txt(numY(v), esq - 8, Y(v) + f * 0.35, 'end', { cls: 'pc-svg-num', papel: 'marcaY', valor: v }); } }
    const nx = txt(pcCabe([nomeX, propCol(D.x)], f, pw) || 'x', dir, R.y + R.h - pad - Math.ceil(0.3 * f) - 1, 'end', { cls: 'pc-svg-nome pc-svg-nx', papel: 'nomeX' });
    const ny = txt(pcCabe([nomeY, propCol(D.y)], f, R.w - 2 * pad - (duas ? esq + 4 - R.x - pad : 0)) || 'y', duas ? esq + 4 : R.x + pad, topo - Math.ceil(0.9 * f) - 4, 'start', { cls: 'pc-svg-nome pc-svg-ny', papel: 'nomeY' });
    void nx; void ny;
    const r = Math.max(5, Math.round(f * 0.36));
    if (tipo) {
      pts.forEach(p => s.filhos.push({ tag: 'circle', cx: X(p.x), cy: Y(p.y), r, cor: PC_CORES[p.i % 5], papel: 'ponto', valor: [p.x, p.y], linha: p.i }));
      if (!D.revelado) txt('?', (esq + dir) / 2, (topo + baixo) / 2 + L.fc * 0.35, 'middle', { cls: 'pc-svg-interr', papel: 'interrogacao', f: L.fc * 2 });
      else if (D.tipo === 'inversa') {
        const a = Math.min(...D.xs) * 0.8, b = ex.max, n = 32, pp = [];
        for (let i = 0; i <= n; i++) { const u = a + (b - a) * i / n; pp.push([X(u), Y(Math.min(D.k / u, ey.max))]); }
        s.filhos.push({ tag: 'polyline', pts: pp, cls: 'pc-svg-curva', papel: 'curva' });
      } else {
        const ord = pts.slice().sort((a, b) => a.x - b.x), p0 = ord[0], p1 = ord[1], m = (p1.y - p0.y) / (p1.x - p0.x), c = p0.y - m * p0.x;
        const alinhados = isFinite(m) && ord.every(p => Math.abs(c + m * p.x - p.y) <= 1e-9 * Math.max(1, Math.abs(p.y)));
        if (alinhados) {
          const xb = Math.min(ex.max, m > 0 ? (ey.max - c) / m : ex.max);
          s.filhos.push({ tag: 'line', x1: X(0), y1: Y(c), x2: X(xb), y2: Y(c + m * xb), cls: D.tipo === 'direta' ? 'pc-svg-reta' : 'pc-svg-reta pc-svg-nem', papel: 'reta', valor: [m, c] });
          if (D.tipo === 'nenhuma' && Math.abs(c) > 1e-9) { s.filhos.push({ tag: 'circle', cx: X(0), cy: Y(c), r, cor: '#ff8f87', papel: 'inicio', valor: [0, c] }); pcRotLivre(s, `começa em ${numY(c)}`, X(0) + r + 4, Y(c) - 6, f, 'rotInicio'); }
        } else s.filhos.push({ tag: 'polyline', pts: ord.map(p => [X(p.x), Y(p.y)]), cls: 'pc-svg-poli', papel: 'poligonal' });
      }
      pts.forEach(p => { const o = s.filhos.find(q => q.papel === 'ponto' && q.linha === p.i); s.filhos.splice(s.filhos.indexOf(o), 1); s.filhos.push(o); }); // pontos por cima
      itens.push(s);
      return true;
    }
    if (D.inv) { // Fase 8c: cada ponto com o seu retângulo (do zero até ele, área k) e, no fim, a curva que passa por todos
      D.linhas.forEach((l, i) => {
        const G = pcGrupo(D, i), q = l.papel === 'q';
        s.filhos.push({ tag: 'rect', x: X(0), y: Y(l.y), w: X(l.x) - X(0), h: Y(0) - Y(l.y), cor: G.cor, cls: 'pc-svg-area', papel: 'area', linha: i, valor: [l.x, l.y],
          din: (o, Dn) => { pcSetVisSvg(o, Dn.visiveis[i] && (!q || Dn.revelado)); pcSetClsSvg(o, 'pc-svg-area-agora', i === Dn.ultimaVista && Dn.p !== null); } });
      });
      const xa = Math.max(Math.min(...D.linhas.map(l => l.x)) * 0.6, D.k / ey.max), xb = ex.max, nP = 48, pp = [];
      for (let j = 0; j <= nP; j++) { const xv = xa * Math.pow(xb / xa, j / nP); pp.push([X(xv), Y(Math.min(D.k / xv, ey.max))]); }
      s.filhos.push({ tag: 'polyline', pts: pp, cls: 'pc-svg-curva', papel: 'curva', din: (o, Dn) => pcSetVisSvg(o, Dn.revelado) });
      if (D.comDobro) {
        const d = D.dobro;
        s.filhos.push({ tag: 'circle', cx: X(d.x0), cy: Y(d.y0), r: r + 3, cor: 'none', cls: 'pc-svg-anel', papel: 'dobro0', valor: [d.x0, d.y0] });
        s.filhos.push({ tag: 'circle', cx: X(d.x2), cy: Y(d.y2), r: r + 1, cor: '#ffc72c', papel: 'dobro2', valor: [d.x2, d.y2] });
      }
      D.linhas.forEach((l, i) => {
        const G = pcGrupo(D, i), q = l.papel === 'q';
        s.filhos.push({ tag: 'circle', cx: X(l.x), cy: Y(l.y), r: q || l.ref ? r + 1 : r, cor: G.cor, papel: q ? 'pontoQ' : 'ponto', valor: [l.x, l.y], linha: i,
          din: (o, Dn) => pcSetVisSvg(o, Dn.visiveis[i] && (!q || Dn.revelado)) });
      });
      itens.push(s);
      return true;
    }
    // a reta: do (0; f(0)) até o x de agora (cresce na animação)
    s.filhos.push({ tag: 'line', x1: X(0), y1: Y(D.f(0)), x2: X(0), y2: Y(D.f(0)), cls: D.nem ? 'pc-svg-reta pc-svg-nem' : 'pc-svg-reta', papel: 'reta',
      din: (o, Dn) => { const xa = Math.max(Dn.xc, 0); pcSetAttr(o, { x2: X(xa), y2: Y(Dn.f(xa)) }); pcSetVisSvg(o, Dn.xc > 1e-9); o.seg = [0, Dn.f(0), xa, Dn.f(xa)]; } });
    const pontosG = D.linhas.map(l => ({ cx: X(l.x), cy: Y(l.y), r: r + 1 })).concat(D.comDobro ? [{ cx: X(D.dobro.x2), cy: Y(D.dobro.y2), r: r + 3 }, { cx: X(D.dobro.x2), cy: Y(2 * D.dobro.y0), r: r + 3 }] : []);
    const retaG = px => { const xv = (px - esq) / pw * ex.max; return xv < 0 || xv > Math.max(...D.linhas.map(l => l.x)) ? null : Y(D.f(xv)); };
    if (D.nem) {
      s.filhos.push({ tag: 'circle', cx: X(0), cy: Y(D.b), r: r + 1, cor: PC_COR_FIXO, papel: 'inicio', valor: [0, D.b] });
      pcRotLivre(s, `com 0 ${D.x.p}: ${propNum(D.b, D.y)}`, X(0) + r + 6, Y(D.b) - r - 4, f, 'rotInicio', [`começa em ${propNum(D.b, D.y)}`, propNum(D.b, D.y)], 'start', pontosG, retaG);
    } else s.filhos.push({ tag: 'circle', cx: X(0), cy: Y(0), r: r - 1, cor: '#d8dee9', papel: 'origem', valor: [0, 0] });
    if (D.comDobro) {
      const d = D.dobro;
      s.filhos.push({ tag: 'circle', cx: X(d.x0), cy: Y(d.y0), r: r + 3, cor: 'none', cls: 'pc-svg-anel', papel: 'dobro0', valor: [d.x0, d.y0] });
      s.filhos.push({ tag: 'circle', cx: X(d.x2), cy: Y(d.y2), r: r + 1, cor: '#ffc72c', papel: 'dobro2', valor: [d.x2, d.y2] });
      if (!d.ok) {
        s.filhos.push({ tag: 'circle', cx: X(d.x2), cy: Y(2 * d.y0), r: r + 1, cor: 'none', cls: 'pc-svg-anel pc-svg-esperado', papel: 'dobroEsperado', valor: [d.x2, 2 * d.y0] });
        pcRotLivre(s, `o dobro seria ${propNum(2 * d.y0, D.y)}`, X(d.x2) - r - 6, Y(2 * d.y0) + f * 0.35 - (f * 1.3 + 8), f, 'rotDobro', [propNum(2 * d.y0, D.y)], 'end', pontosG, retaG);
      }
    }
    D.linhas.forEach((l, i) => {
      const G = pcGrupo(D, i), q = l.papel === 'q';
      s.filhos.push({ tag: 'circle', cx: X(l.x), cy: Y(l.y), r: q || l.ref ? r + 1 : r, cor: G.cor, papel: q ? 'pontoQ' : 'ponto', valor: [l.x, l.y], linha: i,
        din: (o, Dn) => pcSetVisSvg(o, Dn.visiveis[i] && (!q || Dn.revelado)) });
    });
    itens.push(s);
    return true;
  }
  // Rótulo dentro do gráfico, só onde não encosta nos outros textos, nos pontos (os de agora e os que ainda vão aparecer)
  // nem na reta, e cabe na área do gráfico. Tenta embaixo à direita do lugar pedido (a reta sobe) e, depois, em cima.
  function pcRotLivre(s, t0, x, y, f, papel, alternativas, ancora, pontos, reta) {
    const g = s.g;
    const bate = (l, r, topo, base) => (pontos || []).some(p => p.cx + p.r + 3 > l && p.cx - p.r - 3 < r && p.cy + p.r + 3 > topo && p.cy - p.r - 3 < base) ||
      (reta ? [0, 0.25, 0.5, 0.75, 1].some(u => { const px = l + (r - l) * u, py = reta(px); return py !== null && py > topo - 4 && py < base + 4; }) : false);
    for (const t of [t0].concat(alternativas || [])) for (const dy of [f * 1.3 + 8, 0]) {
      const yy = y + dy, w = pcLarg(t, f), l = ancora === 'end' ? x - w : x, r = l + w, topo = yy - f * 0.95, base = yy + f * 0.3;
      if (l < g.esq + 2 || r > s.x + s.w - 4 || topo < g.topo - 2 || base > g.baixo - 2) continue;
      const toca = s.filhos.some(o => o.tag === 'text' && !(o.r + 4 <= l || r + 4 <= o.l || o.base + 4 <= topo || base + 4 <= o.topo));
      if (toca || bate(l, r, topo, base)) continue;
      s.filhos.push({ tag: 'text', t, x, y: yy, ancora: ancora || 'start', f, l, r, topo, base, cls: 'pc-svg-rot', papel });
      return true;
    }
    return false;
  }
  // Tabela (na camada): a mesma do quadro.
  function pcTabAltura(D, L, linhas) {
    const n = linhas !== undefined ? linhas : (D.modo === 'tipo' ? D.xs.length : D.linhas.length + (D.comDobro ? 2 : 0));
    const larg = pcTabLargura(D, L), duas = pcTabLargura(D, L, true) > larg + 0.5; // 8b3: com os cabeçalhos inteiros, a tabela seria mais larga: eles quebram
    return (n + 1 + (duas ? 1 : 0)) * Math.ceil(L.f * 1.2 + 7) + 2 * (L.cel ? 6 : 10) + 4;
  }
  function pcTabCols(D) { return D.modo === 'tipo' ? [propCol(D.x) + ' (x)', propCol(D.y) + ' (y)'].concat(D.revelado ? ['y ÷ x', 'x · y'] : []) : [propCol(D.x) + ' (x)', propCol(D.y) + ' (y)', D.inv ? 'x · y' : 'y ÷ x']; }
  function pcTabLargura(D, L, inteiros) { // o cabeçalho pode quebrar nos espaços ("funcionários / (x)"); inteiros: sem quebrar
    // Fase 8b4: medida pelas células de verdade (a tabela inteira, revelada, com o × 2), coluna a coluna — em reais as
    // células ganharam o "R$" ("R$ 23,00") e a estimativa pelos números sozinhos ficaria estreita.
    const Dc = D.modo === 'tipo' ? D : Object.assign({}, D, { revelado: true, p: D.n, visiveis: D.linhas.map(() => true) });
    const linhas = [...propTabelaHTML(Dc, true, false, true).matchAll(/<tr[^>]*>(.*?)<\/tr>/g)].map(m => [...m[1].matchAll(/<(t[hd])([^>]*)>(.*?)<\/t[hd]>/g)]
      .map(c => ({ th: c[1] === 'th', nq: /pq-nq/.test(c[2]), t: c[3].replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, '_') })));
    const larg = c => (c.th && !c.nq && !inteiros ? Math.max(...c.t.split(' ').map(p => pcLarg(p, L.f))) : pcLarg(c.t, L.f));
    const cols = Math.max(0, ...linhas.map(l => l.length));
    let tot = 0;
    for (let j = 0; j < cols; j++) tot += Math.max(0, ...linhas.map(l => (l[j] ? larg(l[j]) : 0))) + 18; // (8b3: 18 px de recuo por coluna; 12 + 5 na 1ª)
    return tot + 2 * (L.cel ? 6 : 10) + 14;
  }

  // ---- Plano: que painéis entram e onde (em px da camada) ----
  // Fase 8b3 (teste da 8b2 no navegador): a cena mostra SEMPRE a figura da situação e, no computador, o gráfico. Ordem de
  // sacrifício quando falta lugar: o fundo → a tabela da cena (fica no quadro) → o "− valor +" (a caixa da pergunta está
  // no painel) → as casas viram a cena mínima (uma casa, o recipiente ou a pista) — nunca a figura principal nem o
  // gráfico no computador. No celular, sem lugar para o gráfico, ele vai para "📊 Resultados" e a cena diz isso.
  function pcPlanejar(D, A, L) {
    const gMinW = L.cel ? 170 : 180, gMinH = 160, gMinW2 = L.cel ? 150 : 160, gMinH2 = L.cel ? 118 : 140;
    const g = L.cel ? 6 : 10, W = A.w, H = A.h, cfg = D.modo === 'tipo' ? null : (PROP_CENA[D.ex.id] || { cena: 'casas', fx: 'caderno' });
    const O = A.obst, hl = pcHL(L.f);
    // a nota de quando o gráfico não cabe: uma linha, ou duas numa camada estreita
    const notaTxt = L.cel ? ['📈 O gráfico está em “📊 Resultados”', '📈 Gráfico em “📊 Resultados”', '📈 Gráfico em Resultados']
      : ['📈 Recolha um painel (‹ ›) para ver o gráfico', '📈 Recolha um painel para o gráfico'];
    const nota1 = pcCabe(notaTxt, L.f, W - 12 - (O ? Math.min(O.w, W / 2) : 0));
    const notaLinhas = nota1 ? [nota1] : pcQuebrar(notaTxt[0], L.f, W - 12);
    const notaH = notaLinhas.length * hl + 8;
    // no modo aula do computador o quadro é baixo (o cartão da pergunta fica em cima): a tabela vai para a camada, e só
    // na 2ª volta (sem lugar para ela) fica no quadro
    const exigeTab = !L.cel && document.body.classList.contains('modo-aula') && D.modo !== 'tipo';
    // opc: ctlOpcional (o "− valor +" pode sair), minima (a cena mínima), nota (celular sem gráfico: "📈 gráfico em Resultados" embaixo)
    const tenta = (casas0, graf0, tab0, opc) => {
      opc = opc || {};
      if (pcEstrito && exigeTab && !tab0) return null;
      const casasOp = pcDesviarTodos(casas0, O, opc.minima ? 60 : 160, opc.minima ? 40 : 110), graf = pcDesviar(graf0, O, gMinW2, gMinH2), tab = pcDesviar(tab0, O, 0, 0);
      const casasL = !casas0 ? [] : Array.isArray(casasOp) ? casasOp : [casasOp];
      if ((casas0 && !casasL.length) || (graf0 && !graf) || (tab0 && !tab)) return null;
      const itens = [];
      let casas = null;
      for (const c of casasL) { itens.length = 0; if (pcCenaMontar(D, cfg, L, c, itens, opc)) { casas = c; break; } }
      if (casas0 && !casas) return null;
      if (graf && !pcGrafico(D, L, graf, itens)) return null;
      if (tab) { // com as 2 linhas do × 2, ou sem elas (o quadro e o gráfico mostram o dobro)
        const Lt = opc.tabF ? Object.assign({}, L, { f: opc.tabF }) : L; // (8b4: a tabela numa letra menor — o mínimo do notebook)
        if (tab.w < pcTabLargura(D, Lt) || tab.h < pcTabAltura(D, Lt, D.modo === 'tipo' ? undefined : D.linhas.length)) return null;
        itens.push({ tipo: 'tab', x: tab.x, y: tab.y, w: tab.w, h: tab.h, papel: 'tabela', f: Lt.f, cls: opc.tabF ? 'pc-tab pc-tab-min' : undefined, semDobro: tab.h < pcTabAltura(D, Lt) });
      }
      const paineis = [casas && Object.assign({ papel: 'painelCena', fundo: cfg && cfg.fundo && !opc.semFundo ? cfg.fundo : null }, casas), graf && Object.assign({ papel: 'painelGraf' }, graf), tab && Object.assign({ papel: 'painelTab' }, tab)].filter(Boolean);
      if (opc.nota) { // sem o gráfico na cena: a faixa de baixo diz onde ele está (celular) ou como trazê-lo (computador)
        if (H < notaH) return null; // (camada mais baixa que a nota: cena apertada, com o aviso amarelo)
        const pn = pcDesviar({ x: 0, y: opc.notaTopo ? 0 : H - notaH, w: W, h: notaH }, O, 150, notaH); // (a caneta pode encurtar a faixa)
        const linhas = !pn ? null : notaLinhas.length === 1 ? [pcCabe(notaTxt, L.f, pn.w - 12)] : pcQuebrar(notaTxt[0], L.f, pn.w - 12);
        if (linhas && linhas.length > notaLinhas.length) return null;
        if (!pn || !linhas[0] || linhas.some(t => pcLarg(t, L.f) > pn.w - 12) || paineis.some(p => !(opc.notaTopo ? pn.y + pn.h + 4 <= p.y : p.y + p.h + 4 <= pn.y))) return null;
        paineis.push(Object.assign({ papel: 'painelNota' }, pn));
        linhas.forEach((t, j) => itens.push(pcTxt(t, pn.x + 6, pn.y + 4 + j * hl, pn.w - 12, L.f, { papel: j ? 'notaGraf2' : 'notaGraf', cls: 'pc-rot pc-nota' })));
      }
      return { paineis, itens, tabNaCamada: !!tab, cfg, minima: !!opc.minima, semGraf: !graf, nota: !!opc.nota };
    };
    const tabW = pcTabLargura(D, L), tabH = pcTabAltura(D, L);
    const op = [], opFim = [];
    if (D.modo === 'tipo') {
      if (L.cel) {
        op.push(() => (H >= tabH + g + gMinH ? tenta(null, { x: 0, y: tabH + g, w: W, h: H - tabH - g }, { x: 0, y: 0, w: Math.min(W, tabW + 20), h: tabH }) : null));
        op.push(() => (H >= tabH + g + gMinH2 ? tenta(null, { x: 0, y: tabH + g, w: W, h: H - tabH - g }, { x: 0, y: 0, w: Math.min(W, tabW + 20), h: tabH }) : null));
        op.push(() => tenta(null, { x: 0, y: 0, w: W, h: H }, null));
        opFim.push(() => (H - notaH - g >= pcTabAltura(D, L) ? tenta(null, null, { x: 0, y: 0, w: Math.min(W, tabW + 20), h: Math.min(H - notaH - g, tabH) }, { nota: true }) : null));
      } else {
        op.push(() => tenta(null, { x: 0, y: 0, w: W, h: H }, null));
        // 8b3 (modo aula com os dois painéis abertos): a tabela com a nota; só a nota
        opFim.push(() => (H - notaH - g >= pcTabAltura(D, L) && W >= tabW ? tenta(null, null, { x: 0, y: 0, w: Math.min(W, tabW + 20), h: Math.min(H - notaH - g, tabH) }, { nota: true }) : null));
        opFim.push(() => (H - notaH - g >= pcTabAltura(D, L) && W >= tabW ? tenta(null, null, { x: 0, y: notaH + g, w: Math.min(W, tabW + 20), h: Math.min(H - notaH - g, tabH) }, { nota: true, notaTopo: true }) : null));
      }
      opFim.push(() => tenta(null, null, null, { nota: true }));
      opFim.push(() => tenta(null, null, null, { nota: true, notaTopo: true }));
    } else if (!L.cel) {
      // 1) casas | tabela | gráfico (o modelo aprovado); 1b) idem, com as casas mais estreitas; 1c) casas | (tabela sobre o
      // gráfico); 2) casas em cima, tabela | gráfico embaixo; 3) casas | gráfico (tabela no quadro); 4) casas em cima,
      // gráfico embaixo; 5) só as casas. Depois das duas voltas (opFim): sem o "− valor +", gráfico menor, cena mínima.
      op.push(() => {
        const cw = Math.max(260, W - tabW - 2 * g - Math.min(W * 0.3, 460)), gw = W - tabW - 2 * g - cw;
        return gw >= gMinW && H >= Math.max(tabH, 220) ? tenta({ x: 0, y: 0, w: cw, h: H }, { x: cw + tabW + 2 * g, y: 0, w: gw, h: H }, { x: cw + g, y: 0, w: tabW, h: Math.min(H, tabH) }) : null;
      });
      op.push(() => { const gw = gMinW, cw = W - tabW - gw - 2 * g; return cw >= 200 && H >= Math.max(tabH, 220) ? tenta({ x: 0, y: 0, w: cw, h: H }, { x: cw + tabW + 2 * g, y: 0, w: gw, h: H }, { x: cw + g, y: 0, w: tabW, h: Math.min(H, tabH) }) : null; });
      // Fase 8b4: no modo aula do notebook (letra 17 px) a tabela em reais ("R$ 19,40", "≈ R$ 1,62") ficou mais larga e não
      // cabia mais ao lado das casas e do gráfico (ia para o quadro, que então precisaria rolar): as mesmas duas divisões
      // com a tabela na letra mínima do notebook (16 px)
      if (exigeTab && L.f > 16) {
        const Lt = Object.assign({}, L, { f: 16 }), tW = pcTabLargura(D, Lt), tH = pcTabAltura(D, Lt), o16 = { tabF: 16 };
        op.push(() => { const cw = Math.max(260, W - tW - 2 * g - Math.min(W * 0.3, 460)), gw = W - tW - 2 * g - cw; return gw >= gMinW && H >= Math.max(tH, 220) ? tenta({ x: 0, y: 0, w: cw, h: H }, { x: cw + tW + 2 * g, y: 0, w: gw, h: H }, { x: cw + g, y: 0, w: tW, h: Math.min(H, tH) }, o16) : null; });
        op.push(() => { const gw = gMinW, cw = W - tW - gw - 2 * g; return cw >= 200 && H >= Math.max(tH, 220) ? tenta({ x: 0, y: 0, w: cw, h: H }, { x: cw + tW + 2 * g, y: 0, w: gw, h: H }, { x: cw + g, y: 0, w: tW, h: Math.min(H, tH) }, o16) : null; });
      }
      op.push(() => { const rw = Math.max(tabW, gMinW), cw = W - rw - g, gh = H - tabH - g; return cw >= 240 && gh >= gMinH ? tenta({ x: 0, y: 0, w: cw, h: H }, { x: cw + g, y: tabH + g, w: rw, h: gh }, { x: cw + g, y: 0, w: rw, h: tabH }) : null; });
      op.push(() => { const hb = Math.max(tabH, gMinH), ch = H - hb - g; return ch >= 200 && W >= tabW + gMinW + g ? tenta({ x: 0, y: 0, w: W, h: ch }, { x: tabW + g, y: ch + g, w: W - tabW - g, h: hb }, { x: 0, y: ch + g, w: tabW, h: hb }) : null; });
      op.push(() => { const gw2 = Math.max(gMinW, Math.min(W * 0.4, 520)), cw = W - gw2 - g; return cw >= 280 && W / H >= 1.3 ? tenta({ x: 0, y: 0, w: cw, h: H }, { x: cw + g, y: 0, w: gw2, h: H }, null) : null; });
      [0.42, 0.36].forEach(fr => op.push(() => { const gh = Math.max(gMinH, Math.min(H * fr, 380)), ch = H - gh - g; return ch >= 170 ? tenta({ x: 0, y: 0, w: W, h: ch }, { x: 0, y: ch + g, w: W, h: gh }, null) : null; }));
      op.push(() => { const ch = H - gMinH - g; return ch >= 170 ? tenta({ x: 0, y: 0, w: W, h: ch }, { x: 0, y: ch + g, w: W, h: gMinH }, null) : null; });
      op.push(() => { const gw2 = Math.max(gMinW, Math.min(W * 0.42, 520)), cw = W - gw2 - g; return cw >= 240 && W / H >= 0.9 ? tenta({ x: 0, y: 0, w: cw, h: H }, { x: cw + g, y: 0, w: gw2, h: H }, null) : null; });
      // depois das duas voltas: sem o "− valor +" e sem o fundo, com o gráfico menor; a cena mínima com o gráfico
      const lados = (opc) => [
        () => { const gh = Math.max(gMinH2, Math.min(H * 0.42, 380)), ch = H - gh - g; return ch >= 110 ? tenta({ x: 0, y: 0, w: W, h: ch }, { x: 0, y: ch + g, w: W, h: gh }, null, opc) : null; },
        () => { const gw2 = Math.max(gMinW2, Math.min(W * 0.45, 520)), cw = W - gw2 - g; return cw >= 160 ? tenta({ x: 0, y: 0, w: cw, h: H }, { x: cw + g, y: 0, w: gw2, h: H }, null, opc) : null; },
        () => { const ch = H - gMinH2 - g; return ch >= 90 ? tenta({ x: 0, y: 0, w: W, h: ch }, { x: 0, y: ch + g, w: W, h: gMinH2 }, null, opc) : null; },
      ];
      // Fase 8b4 (em reais os números do eixo y ficaram mais largos — "R$ 20,00"): com a caneta no canto de baixo, o
      // gráfico na largura inteira, logo acima dela (a cena em cima), em vez de espremido ao lado dela
      if (O && O.y > 110 + gMinH2 + 2 * g) [0.5, 0.42].forEach(fr => op.push(() => { const topo = O.y - 4, gh = Math.max(gMinH2, Math.min(topo * fr, 340)), ch = topo - gh - g; return ch >= 110 ? tenta({ x: 0, y: 0, w: W, h: ch }, { x: 0, y: ch + g, w: W, h: gh }, null, { ctlOpcional: true }) : null; }));
      lados({ ctlOpcional: true, semFundo: true }).forEach(o => opFim.push(o));
      lados({ ctlOpcional: true, semFundo: true, minima: true }).forEach(o => opFim.push(o));
      // sem lugar para o gráfico (modo aula com os dois painéis abertos no notebook): a cena e a nota que diz como trazê-lo
      [false, true].forEach(topo => {
        const y0 = topo ? notaH + g : 0;
        opFim.push(() => (H - notaH - g >= 90 ? tenta({ x: 0, y: y0, w: W, h: H - notaH - g }, null, null, { ctlOpcional: true, semFundo: true, nota: true, notaTopo: topo }) : null));
        opFim.push(() => (H - notaH - g >= 60 ? tenta({ x: 0, y: y0, w: W, h: H - notaH - g }, null, null, { ctlOpcional: true, semFundo: true, minima: true, nota: true, notaTopo: topo }) : null));
      });
      opFim.push(() => tenta({ x: 0, y: 0, w: W, h: H }, null, null, { ctlOpcional: true }));
      opFim.push(() => tenta({ x: 0, y: 0, w: W, h: H }, null, null, { ctlOpcional: true, minima: true }));
    } else if (document.body.classList.contains('cena-apertada')) {
      // Fase 8b4: cena apertada do celular (modo aula com a gaveta aberta): a figura e o contador lado a lado (a cena
      // mínima deitada, o contador com as unidades, até a letra dos rótulos); sem lugar nem para isso, o aviso amarelo.
      // O gráfico fica em "📊 Resultados" (o aviso da gaveta diz isso).
      opFim.push(() => tenta({ x: 0, y: 0, w: W, h: H }, null, null, { ctlOpcional: true, semFundo: true, minima: true }));
    } else {
      // celular: a cena; embaixo o gráfico; embaixo a tabela (o que couber). Sem lugar para o gráfico: a cena e a nota
      // "📈 gráfico em Resultados"; sem lugar para as casas: a cena mínima (uma casa, o recipiente ou a pista) e o contador.
      const ch0 = Math.min(H, Math.max(170, H * 0.46));
      op.push(() => { const gh = Math.max(gMinH, Math.min(230, H * 0.3)), ch = H - gh - tabH - 2 * g; return ch >= 170 && W >= tabW ? tenta({ x: 0, y: 0, w: W, h: ch }, { x: 0, y: ch + g, w: W, h: gh }, { x: 0, y: ch + gh + 2 * g, w: W, h: tabH }) : null; });
      op.push(() => { const ch = Math.max(ch0, H - Math.min(260, H * 0.44) - g), gh = H - ch - g; return gh >= gMinH && W >= gMinW ? tenta({ x: 0, y: 0, w: W, h: ch }, { x: 0, y: ch + g, w: W, h: gh }, null) : null; });
      op.push(() => { const ch = H - gMinH - g; return ch >= 150 && W >= gMinW ? tenta({ x: 0, y: 0, w: W, h: ch }, { x: 0, y: ch + g, w: W, h: gMinH }, null) : null; });
      op.push(() => { const ch = H - gMinH2 - g; return ch >= 130 && W >= gMinW2 ? tenta({ x: 0, y: 0, w: W, h: ch }, { x: 0, y: ch + g, w: W, h: gMinH2 }, null) : null; });
      op.push(() => (H - notaH - g >= 56 ? tenta({ x: 0, y: 0, w: W, h: H - notaH - g }, null, null, { nota: true }) : null));
      opFim.push(() => (H - notaH - g >= 56 ? tenta({ x: 0, y: 0, w: W, h: H - notaH - g }, null, null, { nota: true, ctlOpcional: true, semFundo: true }) : null));
      opFim.push(() => (H - notaH - g >= 40 ? tenta({ x: 0, y: 0, w: W, h: H - notaH - g }, null, null, { nota: true, ctlOpcional: true, semFundo: true, minima: true }) : null));
      // gaveta aberta (a figura não é obrigatória, a nota é): o contador e a nota lado a lado; recolhida: a figura antes
      const contNota = () => pcContadorNota(D, L, W, H, O, notaTxt);
      if (pcCaixaAVista()) opFim.push(contNota);
      opFim.push(() => tenta({ x: 0, y: 0, w: W, h: H }, null, null, { ctlOpcional: true, semFundo: true }));
      opFim.push(() => tenta({ x: 0, y: 0, w: W, h: H }, null, null, { ctlOpcional: true, semFundo: true, minima: true }));
      if (!pcCaixaAVista()) opFim.push(contNota);
    }
    // 1ª volta: só aceita a cena com a contagem de verdade (cada figura = 1); 2ª volta: aceita agrupar ou o rótulo
    for (const estrito of [true, false]) { pcEstrito = estrito; for (const o of op) { const r = o(); if (r) { pcEstrito = false; return r; } } }
    pcEstrito = false;
    for (const o of opFim) { const r = o(); if (r) return r; }
    // nada coube (cena muito baixa): só o contador, se couber
    const itens = [];
    const Cs = D.modo !== 'tipo' ? pcContEscolher(D, L, W - 8) : null, hb = Cs ? Cs.h : 0, w = Cs ? Cs.w : 0;
    if (Cs && H >= hb + 4 && !(L.cel && document.body.classList.contains('cena-apertada'))) { // (8b4: na cena apertada do celular, a figura + o contador ou o aviso)
      const pn = pcDesviar({ x: (W - w) / 2 - 4, y: (H - hb) / 2 - 2, w: w + 8, h: hb + 4 }, O, w + 8, hb + 4);
      if (pn && pn.x >= 0 && pn.y >= 0 && pn.x + pn.w <= W && pn.y + pn.h <= H) {
        const p2 = { x: pn.x + (pn.w - w - 8) / 2, y: pn.y + (pn.h - hb - 4) / 2, w: w + 8, h: hb + 4 };
        itens.push(pcContItem(D, Cs, p2.x + 4, p2.y + 2, w, hb));
        return { paineis: [Object.assign({ papel: 'painelMini' }, p2)], itens, tabNaCamada: false, cfg, so: 'contador', semGraf: true };
      }
    }
    // Fase 8b3: nem o contador: a cena não fica vazia calada — um aviso curto (se couber)
    // (8b4: também na cena apertada: era ela que ficava vazia em 360 × 740; com menos de 25 px de altura — 375 × 667, a
    // faixa tem 14 px —, o aviso vai numa letra menor, a única que cabe)
    // (no computador — modo aula com os dois painéis abertos numa janela baixa, com a caneta ocupando a lateral —, o aviso
    // diz como abrir espaço; em duas linhas, se preciso, no meio ou no alto da camada, fora da caneta)
    const avisos = L.cel ? ['🧊 Cena baixa: recolha a gaveta (▾) para ver a figura', '🧊 Cena baixa: recolha a gaveta (▾)', '🧊 Recolha a gaveta (▾) para ver a cena', '🧊 Recolha a gaveta (▾)']
      : ['🧊 Recolha um painel (‹ ›) para ver a cena', '🧊 Recolha um painel (‹ ›)'];
    // (conferência da 8b4: nada de letra abaixo de 14 px no celular; na faixa de 14 px (375 × 667, aula, gaveta aberta) não
    // cabe nenhum aviso legível: a faixa fica vazia e o aviso amarelo no alto da gaveta, ≥ 14 px, diz o que fazer, como nas
    // outras 5 abas da Álgebra)
    for (const fa of [L.f]) for (const duas of L.cel ? [false] : [false, true]) for (const topo of [false, true]) {
      const lin = duas ? (avisos.map(t => pcQuebrar(t, fa, W - 12)).find(l => l.length <= 2 && l.every(t => pcLarg(t, fa) <= W - 12)) || [null]) : [pcCabe(avisos, fa, W - 12)];
      if (!lin[0] || lin.length > 2) continue;
      const ha = fa === L.f ? lin.length * hl + 6 : Math.min(H, Math.ceil(fa * 1.25));
      if (H < ha) continue;
      const pn = pcDesviar({ x: 0, y: topo ? 0 : (H - ha) / 2, w: W, h: ha }, O, 120, ha);
      if (pn && lin.every(t => pcLarg(t, fa) <= pn.w - 12)) {
        const hlA = Math.min(pcHL(fa), Math.floor(ha / lin.length)); // (a faixa de 14 px: a linha do aviso com a altura dela)
        lin.forEach((t, j) => itens.push(pcTxt(t, pn.x + 6, pn.y + (ha - lin.length * hlA) / 2 + j * hlA, pn.w - 12, fa, { h: hlA, papel: j ? 'avisoCena2' : 'avisoCena', cls: 'pc-rot pc-nota' + (fa < L.f ? ' pc-nota-mini' : '') })));
        return { paineis: [Object.assign({ papel: 'painelAviso' }, pn)], itens, tabNaCamada: false, cfg, so: 'aviso', semGraf: true };
      }
    }
    return { paineis: [], itens, tabNaCamada: false, cfg, so: 'nada', semGraf: true };
  }
  // Fase 8b3 (celular, cena muito baixa, sem lugar para a figura e a nota): o contador e a nota do gráfico numa linha
  function pcContadorNota(D, L, W, H, O, notaTxt) {
    if (D.modo === 'tipo') return null;
    // (8b4: o contador com as unidades — numa linha ou em duas, na letra do contador; só sem lugar, na dos rótulos —, a
    // nota no resto da faixa)
    for (const [larg, fMin] of [[W * 0.62, L.fc2], [W * 0.5, L.fc2], [W * 0.62, L.f], [W * 0.5, L.f], [W * 0.4, L.f]]) {
      const C = pcContEscolher(D, L, larg, false, H - 2, fMin);
      if (!C) continue;
      const hb = C.h + 2, cw = C.w - 8;
      const nt = pcCabe(notaTxt.concat(['📈 em Resultados']), L.f, W - cw - 12 - 18);
      if (!nt || H < hb) continue;
      const m = Math.min(2, (H - hb) / 2), hp = hb + 2 * m; // a faixa: o contador e 2 px em cima e embaixo (o que couber)
      const pn = pcDesviar({ x: 0, y: (H - hp) / 2, w: W, h: hp }, O, cw + pcLarg(nt, L.f) + 30, hp);
      if (!pn) continue;
      const itens = [];
      itens.push(pcContItem(D, C, pn.x + 4, pn.y + m, cw, hb));
      itens.push(pcTxt(nt, pn.x + cw + 18, pn.y + (pn.h - pcHL(L.f)) / 2, pn.w - cw - 24, L.f, { papel: 'notaGraf', cls: 'pc-rot pc-nota' }));
      return { paineis: [Object.assign({ papel: 'painelNota' }, pn)], itens, tabNaCamada: false, cfg: PROP_CENA[D.ex.id] || null, so: 'contador', semGraf: true, nota: true };
    }
    return null;
  }
  // A caixa da pergunta (#propQ) está à vista no painel? (no computador, o painel de controles aberto; no celular, a gaveta
  // aberta): aí, numa cena baixa, o "− valor +" pode sair da cena sem a turma perder o controle.
  function pcCaixaAVista() {
    if (window.innerWidth <= 900) return !document.body.classList.contains('drawer-collapsed');
    return !controlsPanel.classList.contains('panel-collapsed');
  }
  // opc.ctlOpcional (8b3): o "− valor +" pode sair mesmo com a caixa fora de vista (a figura vale mais que ele);
  // opc.minima: a cena mínima (em pé: a figura em cima e o contador embaixo; deitada: a figura e o contador lado a lado).
  function pcCenaMontar(D, cfg, L, R, itens, opc) {
    opc = opc || {};
    const pad = L.cel ? 6 : 10, g = L.cel ? 6 : 10, n0 = itens.length;
    // deitada: a figura à esquerda, o contador à direita (cena larga e baixa: 412 × 915, aula, gaveta aberta)
    // (8b4: o contador com as unidades na letra dele — a figura um pouco mais estreita, se preciso —; só sem lugar, na letra
    // dos rótulos; na cena apertada do celular, com 3 px de recuo)
    const deitada = fMins => {
      const pd = L.cel && document.body.classList.contains('cena-apertada') ? 3 : pad;
      for (const fMin of fMins) for (const fr of [0.42, 0.36, 0.3]) {
        itens.splice(n0);
        const fw = Math.min(R.w * fr, Math.max(90, (R.h - 2 * pd) * 2.2));
        const rod = pcRodape(D, L, R.x + fw + pd, R.w - fw - 2 * pd, R.y + R.h - pd, itens, true, R.h - 2 * pd, fMin);
        if (rod && rod.h <= R.h - 2 * pd && pcCenaMinima(D, cfg, L, { x: R.x, y: R.y, w: fw, h: R.h }, itens, pd)) return true;
      }
      return false;
    };
    // (8b4: numa faixa larga e baixa — 375 × 667, gaveta aberta —, a figura ao lado do contador fica maior que em cima dele)
    if (opc.minima && R.w >= 2.2 * R.h && deitada([L.fc2])) return true; // (só com o contador na letra dele)
    // (8b4: com as unidades o contador pode ir em duas linhas na letra grande e tirar a altura da cena: antes de tirar o
    // "− valor +", tenta o contador na letra menor — ex.: táxi em 1920 × 969, modo aula com os painéis abertos)
    for (const semCtl of (pcCaixaAVista() || opc.ctlOpcional) ? [false, true] : [false]) for (const fMax of opc.minima || L.fc2 >= L.fc ? [undefined] : [undefined, L.fc2]) {
      itens.splice(n0);
      const rod = pcRodape(D, L, R.x + pad, R.w - 2 * pad, R.y + R.h - pad, itens, semCtl, undefined, undefined, fMax);
      if (!rod) continue;
      const C = { x: R.x, y: R.y, w: R.w, h: R.h - pad - rod.h - g + pad };
      if (C.h < (opc.minima ? 34 : 56)) continue;
      const ok = opc.minima ? pcCenaMinima(D, cfg, L, C, itens) : cfg.cena === 'enche' ? pcEncheCena(D, cfg, L, C, itens) : cfg.cena === 'anda' ? pcAndaCena(D, cfg, L, C, itens)
        : cfg.cena === 'partes' ? pcPartesCena(D, cfg, L, C, itens) : cfg.cena === 'corrida' ? pcCorridaCena(D, cfg, L, C, itens) : pcCasasCena(D, cfg, L, C, itens);
      if (ok) return true;
    }
    if (opc.minima && deitada([L.fc2, L.f])) return true;
    itens.splice(n0);
    return false;
  }
  // Fase 8b3: a cena mínima (quando as casas, o recipiente com a fonte ou a pista com as placas não cabem): a figura da
  // situação — uma casa com as figuras de x e de y, o recipiente enchendo, ou a figura andando na pista.
  function pcCenaMinima(D, cfg, L, R, itens, padF) {
    const pad = padF !== undefined ? padF : L.cel ? 6 : 10, A = { x: R.x + pad, y: R.y + pad, w: R.w - 2 * pad, h: R.h - 2 * pad };
    if (A.h < 22 || A.w < 44) return false;
    if (cfg.cena === 'partes') return pcPartesCena(D, cfg, L, R, itens, true); // Fase 8c: as colunas sem as figuras
    if (cfg.cena === 'corrida') return pcCorridaCena(D, cfg, L, R, itens, true); // Fase 8c: só a faixa do carro de agora
    const yMax = Math.max(...D.linhas.map(l => l.y)), xMax = Math.max(...D.linhas.map(l => l.x));
    if (cfg.cena === 'anda') {
      const tr = Math.max(8, Math.min(A.h * 0.2, 18)), mh = Math.min(A.h - tr + 4, L.cel ? 60 : 90), [m0, m1, n0] = PROP_FIG[cfg.movel].bb, mw = mh * (m1 - m0) / (1 - n0);
      if (mh < 18 || A.w - mw < 30) return false;
      const yT = A.y + A.h - tr, tot = Math.max(...D.linhas.map(l => D.nem ? l.x : l.y)), x0 = A.x + mw / 2, x1 = A.x + A.w - mw / 2;
      const P = v => x0 + (x1 - x0) * THREE.MathUtils.clamp(v / Math.max(tot, 1e-9), 0, 1);
      itens.push({ tipo: 'trilho', x: A.x, y: yT, w: A.w, h: tr, papel: 'pista', pista: cfg.pista });
      const mov = { ox: 0, oy: yT - mh + Math.min(4, tr * 0.3), ow: mw, oh: mh };
      itens.push(Object.assign(pcImg(cfg.movel, mov, { papel: 'movel' }), { din: (it, Dn) => pcSetX(it, P(D.nem ? Dn.xc : Dn.yc) - mw / 2) }));
      return true;
    }
    if (cfg.cena === 'enche') {
      if (cfg.recip.length === 2) { // mistura: os dois vidros (x e y), lado a lado
        // (8b4: com lugar, o galão de cada líquido em cima do vidro, para saber qual é qual; o vidro tem contorno — .pc-vidro)
        const icH = A.h >= 80 ? Math.min(30, A.h * 0.28) : 0, vh = A.h - (icH ? icH + 4 : 0), vy = A.y + (icH ? icH + 4 : 0);
        const vw = Math.min((A.w - 8) / 2, vh * 0.75), cap = Math.max(xMax, yMax);
        if (vw < 16 || vh < 20) return false;
        [[Dn => Dn.xc, cfg.liq[0]], [Dn => Dn.yc, cfg.liq[1]]].forEach(([v, cor], r) => {
          const vx = A.x + (A.w - 2 * vw - 8) / 2 + r * (vw + 8);
          if (icH) itens.push(pcImg(cfg.recip[r], pcFigCaixa(cfg.recip[r], vx, A.y, vw, icH), { papel: 'icone' + r }));
          itens.push({ tipo: 'vidro', x: vx, y: vy, w: vw, h: vh, papel: 'vidro' + r });
          pcLiquidoCaixa(itens, { x: vx + 4, y: vy + 4, w: vw - 8, h: vh - 8 }, cor, Dn => v(Dn) / cap, 'liq' + r);
        });
        return true;
      }
      const k = cfg.camadas ? 'jarra' : cfg.recip[0], fig = pcFigCaixa(k, A.x, A.y, A.w, A.h);
      if (fig.oh < 20) return false;
      if (cfg.camadas) {
        pcLiquido(itens, 'jarra', fig, cfg.liq[0], Dn => Dn.xc / Math.max(xMax, 1e-9), 'liqAgua', true);
        pcLiquido(itens, 'jarra', fig, cfg.liq[1], Dn => Dn.yc / Math.max(xMax, 1e-9), 'liqSuco', true);
        itens.push(pcImg('jarra', fig, { papel: 'recip0' }));
      } else {
        itens.push(pcImg(k, fig, { papel: 'recip0' }));
        pcLiquido(itens, k, fig, cfg.liq[0], Dn => Dn.yc / Math.max(yMax, 1e-9), 'liq0', false);
      }
      return true;
    }
    // casas: uma casa com a figura de x e a de y (ou o fixo do estacionamento), na cor do grupo da linha de agora
    const fxk = cfg.fx === 'pessoa' ? 'pessoaMenina' : cfg.fx, fyk = cfg.fy ? (cfg.fy === 'pessoa' ? 'pessoaMenina' : cfg.fy) : (cfg.acum || null);
    const ks = [fxk].concat(fyk ? [fyk] : []), n = ks.length, vao = 4;
    const fh = Math.min(A.h - 8, ((A.w - 8) - (n - 1) * vao) / ks.reduce((s2, k) => { const [a0, a1, b0] = PROP_FIG[k].bb; return s2 + (a1 - a0) / (1 - b0); }, 0));
    if (fh < 16) return false;
    const larg = ks.reduce((s2, k) => { const [a0, a1, b0] = PROP_FIG[k].bb; return s2 + fh * (a1 - a0) / (1 - b0); }, 0) + (n - 1) * vao;
    const cw = Math.min(A.w, larg + 8 + 12), cx = A.x + (A.w - cw) / 2;
    itens.push({ tipo: 'casa', x: cx, y: A.y, w: cw, h: A.h, cor: PC_CORES[0], papel: 'casaMinima', din: (it) => { it.vis = true; } });
    let x = cx + (cw - larg) / 2;
    ks.forEach((k, j) => { const [a0, a1, b0] = PROP_FIG[k].bb, w = fh * (a1 - a0) / (1 - b0); itens.push(pcImg(k, { ox: x, oy: A.y + A.h - 4 - fh, ow: w, oh: fh }, { papel: j === 0 ? 'figX' : 'figY', casa: 0 })); x += w + vao; });
    return true;
  }

  // ---- DOM: monta a camada a partir dos itens; a animação só chama os `din` ----
  function pcMostrar(sim) {
    const el = document.getElementById('propCena');
    if (el) el.classList.toggle('hidden', !sim);
    if (!sim) { pcCena = null; pcResGrafico(null, false); }
  }
  function pcMontar(D) {
    const el = document.getElementById('propCena');
    if (!el) return;
    if (!propEhFig() || !D || state.mode !== 'prop') { pcMostrar(false); return; }
    const A = pcArea(), L = pcLetras();
    el.textContent = '';
    if (!A) { el.classList.add('hidden'); pcCena = { itens: [], paineis: [], rect: null, chave: pcChaveAgora(), L, D, tabNaCamada: false, so: 'nada' }; updatePropPanel(D); pcResGrafico(D, !!L.cel); pcAtualizar(D, true); return; }
    const plano = pcPlanejar(D, A, L);
    el.classList.remove('hidden');
    Object.assign(el.style, { left: A.x + 'px', top: A.y + 'px', width: A.w + 'px', height: A.h + 'px' });
    el.classList.toggle('pc-cel', !!L.cel);
    pcCena = { itens: plano.itens, paineis: plano.paineis, rect: { x: A.x, y: A.y, w: A.w, h: A.h }, chave: pcChaveAgora(), L, D, tabNaCamada: plano.tabNaCamada, so: plano.so || null, cfg: plano.cfg, nLinhas: -1, lc: D.lc };
    plano.paineis.forEach(p => {
      const d = document.createElement('div');
      d.className = 'pc-painel' + (p.papel === 'painelMini' ? ' pc-mini' : '') + (p.papel === 'painelNota' || p.papel === 'painelAviso' ? ' pc-nota-painel' : '');
      pcPos(d, p);
      if (p.fundo && PROP_FUNDO[p.fundo]) { d.style.backgroundImage = `linear-gradient(rgba(10,28,58,0.8), rgba(10,28,58,0.8)), url(${PROP_FUNDO[p.fundo]})`; d.classList.add('pc-com-fundo'); }
      p.el = d; el.appendChild(d);
    });
    let nImg = 0;
    plano.itens.forEach(it => {
      const e = pcElemento(it);
      if (!e) return;
      if (it.tipo === 'img') { if (nImg >= PC_IMG_MAX) return; nImg++; }
      it.el = e; el.appendChild(e);
    });
    updatePropPanel(D); // o quadro sabe agora se a tabela está na camada
    pcResGrafico(D, L.cel && !!plano.semGraf); // 8b3: no celular, o gráfico que não coube na cena vai para Resultados
    pcAtualizar(D, true);
  }
  function pcPos(e, r) { Object.assign(e.style, { left: pcPx(r.x), top: pcPx(r.y), width: pcPx(r.w), height: pcPx(r.h) }); }
  const pcPx = v => (Math.round(v * 10) / 10) + 'px';
  function pcElemento(it) {
    let e;
    if (it.tipo === 'img') {
      pcPrecarregar(it.fig);
      e = document.createElement('img');
      e.className = 'pc-fig' + (it.cls ? ' ' + it.cls : '');
      e.alt = ''; e.setAttribute('alt', ''); e.decoding = 'async'; e.setAttribute('decoding', 'async'); e.draggable = false;
      e.addEventListener('error', () => { if (/^data:/.test(e.src || '')) return; propFigFalhou.add(it.fig); e.src = pcSubURI(it.fig); });
      e.src = pcFigSrc(it.fig);
      Object.assign(e.style, { left: pcPx(it.ix), top: pcPx(it.iy), width: pcPx(it.is), height: pcPx(it.is) });
      return e;
    }
    if (it.tipo === 'svg') return pcSvg(it);
    if (it.tipo === 'btn') {
      e = document.createElement('button');
      e.type = 'button'; e.className = 'pc-btn'; e.textContent = it.t; e.setAttribute('aria-label', it.rot); e.title = it.rot;
      if (it.desligado) { e.disabled = true; e.setAttribute('disabled', ''); }
      e.addEventListener('click', () => pcMudarQ(it.acao));
      pcPos(e, it);
      return e;
    }
    e = document.createElement('div');
    if (it.tipo === 'coluna') { // Fase 8c: a coluna (a parte de um x), com as células que enchem de baixo para cima
      e = document.createElement('div'); e.className = 'pc-col';
      if (e.style.setProperty) { e.style.setProperty('--c', it.cor); e.style.setProperty('--ch', pcPx(it.ch)); }
      const fill = document.createElement('div'); fill.className = 'pc-col-cheia'; e.appendChild(fill); it.elCheia = fill;
      pcPos(e, it);
      return e;
    }
    const cls = { vidro: 'pc-vidro', casa: 'pc-casa', interr: 'pc-interr', txt: 'pc-rot', cont: 'pc-cont', val: 'pc-val', tag: 'pc-tag', liq: 'pc-liq', marca: 'pc-marca', trilho: 'pc-trilho', poste: 'pc-poste', tab: 'pc-tab', ponteiros: 'pc-ponteiros', placaP: 'pc-placa-p' }[it.tipo] || 'pc-item';
    e.className = it.cls || cls;
    if (it.tipo === 'trilho') e.classList.add('pc-' + it.pista);
    if (it.cor) e.style.setProperty ? e.style.setProperty('--c', it.cor) : (e.style['--c'] = it.cor);
    if (it.cor && (it.tipo === 'txt')) e.style.color = it.cor;
    if (it.tipo === 'casa' || it.tipo === 'marca' || it.tipo === 'poste' || it.tipo === 'tag') { e.style.borderColor = it.cor; if (it.tipo !== 'casa') e.style.background = it.cor; }
    if (it.tipo === 'liq') { // 8b3: o contorno (clip-path) fica parado na caixa e só a cor de dentro sobe (antes o elemento
      // inteiro encolhia com scaleY e o contorno encolhia junto: o líquido saía pelas bordas inclinadas do balde e da jarra)
      if (it.atras) e.classList.add('pc-atras'); e.classList.add('pc-liq-' + it.fig);
      const cor = document.createElement('div'); cor.className = 'pc-liq-cor'; cor.style.background = it.cor; e.appendChild(cor); it.elNivel = cor;
    }
    if (it.tipo === 'val') { e.setAttribute('aria-live', 'polite'); e.setAttribute('role', 'status'); }
    if (it.tipo === 'ponteiros') { // os ponteiros do relógio (o prop-relogio não tem): SVG por cima dele
      const sv = pcSvgEl('svg');
      [['viewBox', '-50 -50 100 100'], ['width', '100%'], ['height', '100%'], ['aria-hidden', 'true']].forEach(([k, v]) => sv.setAttribute(k, v));
      const linha = (cls, y2) => { const l = pcSvgEl('line'); l.setAttribute('class', cls); [['x1', '0'], ['y1', '0'], ['x2', '0'], ['y2', y2]].forEach(([k, v]) => l.setAttribute(k, v)); sv.appendChild(l); return l; };
      it.pontH = linha('pc-pont-h', '-24'); it.pontM = linha('pc-pont-m', '-38');
      const c = pcSvgEl('circle'); c.setAttribute('r', '5'); c.setAttribute('fill', '#0a1c3a'); sv.appendChild(c);
      e.appendChild(sv);
    } else if (it.tipo === 'tab') { e.innerHTML = ''; }
    else if (it.t !== undefined) e.textContent = it.t;
    pcPos(e, it);
    return e;
  }
  function pcSvgEl(tag) { return document.createElementNS ? document.createElementNS(PC_SVGNS, tag) : document.createElement(tag); }
  function pcSvg(it, larg, alt, letra) { // (8b3: larg/alt/letra para o gráfico de Resultados no celular; sem eles, os da camada)
    const RW = larg || pcCena.rect.w, RH = alt || pcCena.rect.h, RF = letra || pcCena.L.f;
    const d = document.createElement('div');
    d.className = 'pc-graf';
    Object.assign(d.style, { left: '0px', top: '0px', width: '0px', height: '0px' });
    const s = pcSvgEl('svg');
    s.setAttribute('class', 'pc-svg');
    s.setAttribute('width', String(RW)); s.setAttribute('height', String(RH));
    s.setAttribute('viewBox', `0 0 ${RW} ${RH}`);
    s.setAttribute('role', 'img'); s.setAttribute('aria-label', 'Gráfico de y em função de x');
    it.filhos.forEach(o => {
      const e = pcSvgEl(o.tag);
      if (o.tag === 'text') {
        e.setAttribute('x', String(o.x)); e.setAttribute('y', String(o.y)); e.setAttribute('text-anchor', o.ancora || 'start'); e.setAttribute('class', o.cls || 'pc-svg-num'); if (o.f && o.f !== RF) e.setAttribute('font-size', String(o.f));
        if (o.linhas) o.linhas.forEach((t, j) => { const ts = pcSvgEl('tspan'); ts.setAttribute('x', String(o.x)); ts.setAttribute('y', String(o.y - (o.linhas.length - 1 - j) * o.dy)); ts.textContent = t; e.appendChild(ts); }); // (8b4: "R$" em cima de "20,00")
        else e.textContent = o.t;
      }
      else if (o.tag === 'line') ['x1', 'y1', 'x2', 'y2'].forEach(k => e.setAttribute(k, String(o[k])));
      else if (o.tag === 'circle') { e.setAttribute('cx', String(o.cx)); e.setAttribute('cy', String(o.cy)); e.setAttribute('r', String(o.r)); e.setAttribute('fill', o.cor); }
      else if (o.tag === 'polyline') e.setAttribute('points', o.pts.map(p => p.map(v => Math.round(v * 10) / 10).join(',')).join(' '));
      else if (o.tag === 'rect') { [['x', o.x], ['y', o.y], ['width', Math.max(0, o.w)], ['height', Math.max(0, o.h)]].forEach(([k, v]) => e.setAttribute(k, String(Math.round(v * 10) / 10))); e.setAttribute('fill', o.cor); } // (8c)
      if (o.tag !== 'text' && o.cls) e.setAttribute('class', o.cls);
      if (o.tag === 'circle' && !o.cls) e.setAttribute('class', 'pc-svg-ponto');
      o.el = e; s.appendChild(e);
    });
    d.appendChild(s);
    // a <svg> cobre a camada inteira (as coordenadas dos filhos são as da camada)
    Object.assign(d.style, { left: '0px', top: '0px', width: pcPx(RW), height: pcPx(RH) });
    return d;
  }
  // Fase 8b3: no celular, sem lugar para o gráfico na cena, ele fica em "📊 Resultados" (a cena diz isso na faixa de baixo).
  function pcResGrafico(D, sim) {
    let box = document.getElementById('propResGraf');
    if (pcCena) pcCena.resGraf = null;
    if (!sim || !pcCena) { if (box) { box.classList.add('hidden'); box.textContent = ''; } return; }
    if (!box) { box = document.createElement('div'); box.id = 'propResGraf'; box.className = 'prop-res-graf'; }
    const alvo = document.getElementById(D.modo === 'tipo' ? 'propTipoRes' : 'propResLinhas');
    if (alvo && alvo.parentNode && box.parentNode !== alvo.parentNode) alvo.parentNode.insertBefore(box, alvo);
    box.textContent = '';
    const w = Math.max(220, Math.min((window.innerWidth || 360) - 40, 420)), h = 220, tmp = [];
    if (!pcGrafico(D, pcCena.L, { x: 0, y: 0, w, h }, tmp)) { box.classList.add('hidden'); return; }
    box.classList.remove('hidden');
    const it = tmp[0];
    it.el = pcSvg(it, w, h, pcCena.L.f); box.appendChild(it.el);
    pcCena.resGraf = it;
  }
  // Estado de agora (sem montar de novo): cada `din` muda só o que mudou.
  function pcAtualizar(D, forca) {
    if (!pcCena || !D) return;
    pcCena.D = D;
    if (pcCena.resGraf) pcCena.resGraf.filhos.forEach(o => { if (o.din && o.el) o.din(o, D); });
    pcCena.itens.forEach(it => {
      if (it.tipo === 'svg') { it.filhos.forEach(o => { if (o.din && o.el) o.din(o, D); }); return; }
      if (it.din && it.el) it.din(it, D);
    });
    const nl = D.modo === 'tipo' ? (D.revelado ? 1 : 0) : (D.ultimaVista + (D.revelado ? 100 : 0) + (D.comDobro ? 1000 : 0) + (D.inv ? 10000 * (D.lc + 1) : 0));
    if (forca || nl !== pcCena.nLinhas) {
      pcCena.nLinhas = nl;
      pcCena.itens.forEach(it => { if (it.tipo === 'tab' && it.el) it.el.innerHTML = propTabelaHTML(D, false, it.semDobro, true); });
      pcCena.itens.forEach(it => { if (it.tipo === 'btn' && it.el && it.acao < 0) { const des = D.modo !== 'tipo' && !pcCtlPodeMenos(D); it.el.disabled = des; if (des) it.el.setAttribute('disabled', ''); else if (it.el.removeAttribute) it.el.removeAttribute('disabled'); } });
    }
  }
  // Ajudantes dos `din` (guardam o último valor: mexem no DOM só quando muda).
  function pcMem(it, k, v) { it._m = it._m || {}; if (it._m[k] === v) return false; it._m[k] = v; return true; }
  function pcSetVis(it, v) { it.vis = !!v; if (pcMem(it, 'vis', !!v)) it.el.style.visibility = v ? '' : 'hidden'; }
  function pcSetVisSvg(o, v) { o.vis = !!v; if (pcMem(o, 'vis', !!v)) o.el.setAttribute('visibility', v ? 'visible' : 'hidden'); }
  function pcSetClsSvg(o, c, v) { if (!pcMem(o, 'c' + c, !!v)) return; const base = (o.cls || '').split(' ').filter(x => x && x !== c); if (v) base.push(c); o.el.setAttribute('class', base.join(' ')); } // (8c)
  function pcSetTxt(it, t) { it.t = t; if (pcMem(it, 't', t)) it.el.textContent = t; }
  function pcSetCls(it, c, v) { if (pcMem(it, 'c' + c, !!v)) it.el.classList.toggle(c, !!v); }
  function pcSetX(it, x) { it.xAgora = x; const k = Math.round(x * 10) / 10; if (pcMem(it, 'x', k)) { it.el.style.transform = `translateX(${k - it.x}px)`; } }
  function pcSetAttr(o, a) { Object.keys(a).forEach(k => { const v = Math.round(a[k] * 10) / 10; o[k + 'Agora'] = v; if (pcMem(o, k, v)) o.el.setAttribute(k, String(v)); }); }
  function pcSetNivel(it, u) { it.u = u; const k = Math.round(u * 1000) / 1000; if (pcMem(it, 'u', k)) { (it.elNivel || it.el).style.transform = `scaleY(${k})`; it.el.style.visibility = k > 0 ? '' : 'hidden'; } }
  function pcSetAltura(it, hpx) { it.hCheia = hpx; const k = Math.round(hpx * 10) / 10; if (pcMem(it, 'hc', k) && it.elCheia) it.elCheia.style.height = k + 'px'; } // (8c: a parte pronta da coluna)
  function pcSetChegada(it, t) { // 0 = ainda não chegou, 1 = no lugar
    it.vis = t > 0; it.t01 = t;
    const k = Math.round(t * 20) / 20;
    if (!pcMem(it, 'ch', k)) return;
    it.el.style.visibility = k > 0 ? '' : 'hidden';
    it.el.style.opacity = k >= 1 ? '' : String(k);
    it.el.style.transform = k >= 1 ? '' : `translateY(${Math.round((1 - k) * -14)}px)`;
  }
  function pcSetPonteiros(it, aM, aH) {
    const k = Math.round(aM) + '|' + Math.round(aH);
    it.ang = [aM, aH];
    if (!pcMem(it, 'p', k)) return;
    if (it.pontM) it.pontM.setAttribute('transform', `rotate(${Math.round(aM)})`);
    if (it.pontH) it.pontH.setAttribute('transform', `rotate(${Math.round(aH)})`);
  }
  // Mudou o que ocupa a cena (caneta, gaveta, modo aula, painéis, tamanho): monta a camada de novo.
  function pcConferir() {
    if (!pcCena || !propEhFig() || state.mode !== 'prop') return;
    if (pcChaveAgora() === pcCena.chave) return;
    pcMontar(propUltima || propAnalisar());
  }
  // O que a camada mostra agora, em px da tela (para os testes e o relatório).
  function pcMedir() {
    if (!pcCena || !pcCena.rect) return { rect: null, itens: [], paineis: [], so: pcCena ? pcCena.so : null, tabNaCamada: false };
    const o = pcCena.rect, abs = r => ({ l: o.x + r.x, t: o.y + r.y, r: o.x + r.x + r.w, b: o.y + r.y + r.h });
    const itens = [];
    pcCena.itens.forEach(it => {
      if (it.tipo === 'svg') {
        it.filhos.forEach(f2 => {
          if (f2.tag === 'text') itens.push({ tipo: 'svgtxt', papel: f2.papel, texto: f2.t, linhas: f2.linhas, f: f2.f, cls: f2.cls, vis: f2.vis !== false, valor: f2.valor, l: o.x + f2.l, r: o.x + f2.r, t: o.y + f2.topo, b: o.y + f2.base });
          else if (f2.tag === 'polyline' && f2.papel) itens.push({ tipo: 'svgcurva', papel: f2.papel, vis: f2.vis !== false, pts: f2.pts.map(p2 => [o.x + p2[0], o.y + p2[1]]) }); // (8c)
          else if (f2.tag === 'rect') itens.push({ tipo: 'svgarea', papel: f2.papel, valor: f2.valor, linha: f2.linha, cor: f2.cor, cls: f2.el ? f2.el.getAttribute('class') : f2.cls, vis: f2.vis !== false, l: o.x + f2.x, t: o.y + f2.y, r: o.x + f2.x + f2.w, b: o.y + f2.y + f2.h });
          else if (f2.tag === 'circle') itens.push({ tipo: 'svgponto', papel: f2.papel, valor: f2.valor, linha: f2.linha, cor: f2.cor, vis: f2.vis !== false, cx: o.x + f2.cx, cy: o.y + f2.cy, r: f2.r });
          else if (f2.tag === 'line' && f2.papel) itens.push({ tipo: 'svglinha', papel: f2.papel, vis: f2.vis !== false, x1: o.x + f2.x1, y1: o.y + f2.y1, x2: o.x + (f2.x2Agora !== undefined ? f2.x2Agora : f2.x2), y2: o.y + (f2.y2Agora !== undefined ? f2.y2Agora : f2.y2), seg: f2.seg });
        });
        itens.push(Object.assign({ tipo: 'svg', papel: 'grafico', g: it.g, ox: o.x, oy: o.y }, abs(it)));
        return;
      }
      const a = abs(it), x = it.xAgora !== undefined ? o.x + it.xAgora : null;
      if (x !== null) { a.r = x + (a.r - a.l); a.l = x; }
      itens.push(Object.assign({ tipo: it.tipo, papel: it.papel, texto: it.t, f: it.f, cls: it.el ? it.el.className : it.cls, cor: it.cor, linha: it.linha, fig: it.fig, vis: it.vis !== false && !(it.el && it.el.style && it.el.style.visibility === 'hidden'), src: it.el ? it.el.src : undefined, u: it.u, t01: it.t01, ang: it.ang, hc: it.hCheia, ch: it.ch, html: it.tipo === 'tab' && it.el ? it.el.innerHTML : undefined }, a));
    });
    return { rect: { l: o.x, t: o.y, r: o.x + o.w, b: o.y + o.h }, itens, paineis: pcCena.paineis.map(p => Object.assign({ papel: p.papel, fundo: p.fundo, bg: p.el ? p.el.style.backgroundImage : '' }, abs(p))), so: pcCena.so, tabNaCamada: pcCena.tabNaCamada, L: pcCena.L };
  }

  // ---- Animação ----
  function propIniciarAnim() {
    const an = state.prop.anim;
    if (an.rodando) { an.rodando = false; an.ult = 0; propRefazerQuadro(); requestRender(); return; } // pausar
    const D = propAnalisar(); // a conta de agora (a cena pode ainda não ter sido refeita)
    if (!D || D.modo === 'tipo' || !D.valido) return;
    if (an.p === null || an.p >= D.n - 1e-9) an.p = 0; // do começo (de novo)
    an.rodando = true; an.ult = 0;
    scheduleRebuild();
  }
  function propPularFim() {
    const an = state.prop.anim, D = propAnalisar();
    if (!D || D.modo === 'tipo' || !D.valido) return;
    an.rodando = false; an.ult = 0; an.p = D.n;
    scheduleRebuild();
  }
  function propRecomecar() { const an = state.prop.anim; an.rodando = false; an.ult = 0; an.p = null; scheduleRebuild(); }
  // Devolve true enquanto a animação continua. Só mexe nos objetos; a tabela do quadro muda a cada linha nova.
  function stepPropAnim(now) {
    const an = state.prop.anim;
    if (!an.rodando || !propUltima) return false;
    if (propUltima.modo === 'tipo' || !propUltima.linhas) { an.rodando = false; an.ult = 0; return false; } // ("Que tipo é?" não anima)
    const dt = an.ult ? Math.min(now - an.ult, 100) : 0;
    an.ult = now;
    const antes = Math.floor(an.p + 1e-9);
    an.p = Math.min(propUltima.n, an.p + dt / (reducedMotion() ? 1 : PROP_SEG_MS));
    if (an.p >= propUltima.n - 1e-9) { an.p = propUltima.n; an.rodando = false; an.ult = 0; }
    const D = propUltima;
    D.p = an.p;
    if (D.inv) { const lc0 = D.lc; propEstadoAnim(D); if (D.lc !== lc0 || (pcCena && pcCena.lc !== D.lc)) pcMontar(D); else pcAtualizar(D); } // (8c: outra linha, outra cena)
    else {
      D.revelado = D.p >= D.n - 1e-9;
      D.xc = propXAgora(D); D.yc = D.f(D.xc);
      D.visiveis = D.linhas.map((l, i) => l.papel === 'zero' || D.p >= i + 1 - 1e-9);
      D.ultimaVista = (() => { let u = -1; D.visiveis.forEach((v, i) => { if (v) u = i; }); return u; })();
      pcAtualizar(D);
    }
    if (Math.floor(an.p + 1e-9) !== antes || !an.rodando) updatePropPanel(D);
    return an.rodando;
  }
  const PROP_API = { PROP_SITS, PROP_DIRETAS, PROP_NEM, PROP_INV, PROP_TIPO_FONTES, propPassosInv, propInvT, propAnalisar, propPassos, propClassificar, propTipoGerar, propTipoSortear, propXAgora,
    iniciar: () => propIniciarAnim(), sortear: (f, rnd) => { propTipoSortear(f, rnd); scheduleReframe(); }, fim: () => propPularFim(), recomecar: () => propRecomecar(), dobro: () => propDobro(), revelar: () => propTipoRevelar(),
    usarTabela: () => propTipoUsar(), escolherSit: id => propEscolherSit(id), escolherEx: (sit, id) => propEscolherEx(sit, id), escolherPerg: p => propEscolherPerg(p),
    // para os testes das fases anteriores: a cena da 1ª pergunta antiga do modo aula (Sombras, sol a 55°, prédio de 2 m)
    aulaSombras: (elev, alturas) => { state.prop.sit.direta = 'sombra'; aulaPropDireta(elev, alturas); syncPropUI(); },
    // Fase 8b2: a camada 2D (o que ela mostra, em px da tela), as letras, a largura estimada de um texto, as figuras
    mudarQ: s => pcMudarQ(s), cena: () => pcMedir(), letras: () => pcLetras(), larg: (t, f) => pcLarg(t, f), celAltura: D => pqCelAltura(D || propUltima), quadroBlocos: () => propQuadroBlocos,
    PROP_FIG, PROP_CENA, PROP_FUNDO, figFalhou: () => [...propFigFalhou],
    get ultima() { return propUltima; }, get layout() { return pcMedir(); } };
  function propRefazerQuadro() { if (propUltima && propEhFig()) { const D = propAnalisar(); propUltima = D; updatePropPanel(D); pcAtualizar(D); } }

  // ---------------- Rebuild ----------------
  let pendingFraming = null;
  let framedG = 10; // meia largura (no mundo) da grade com que a vista 3D foi enquadrada
  let hintW = 10;   // janela com que a dica do topo foi escrita

  function ensureStaticGroup() {
    const key = state.mode === 'seq' || state.mode === 'eq' || propEhFig() ? 'vazio' : (state.mode === 'expr' || state.mode === 'prop') ? 'floor' : 'grid' + janela.W;
    if (key === staticKey) return;
    scene.remove(staticGroup);
    disposeTree(staticGroup);
    staticGroup = key === 'vazio' ? new THREE.Group() : key === 'floor' ? buildPlainFloor(20) : buildGrid(janela);
    scene.add(staticGroup);
    staticKey = key;
  }

  function rebuild() {
    buildGen++;
    scene.remove(planeGroup);
    disposeTree(planeGroup);
    planeGroup = new THREE.Group();
    vertexMeshes = [];
    figureBodyMeshes = [];
    inversaAnim = null;
    if (!(state.mode === 'prop' && propEhFig())) pcMostrar(false); // Fase 8b2: a camada 2D só nas situações da Proporcionalidade
    // Janela dos eixos: recalculada a cada reconstrução, menos durante um arraste (assim a grade
    // não foge do dedo). Mudou o tamanho da grade no mundo: a vista 3D se afasta/aproxima para
    // a grade nova caber (a 2D reenquadra mais abaixo).
    if (state.mode === 'linear' || state.mode === 'quad') {
      if (!dragMode) janela = calcularJanela();
      if (janela.G !== framedG) {
        framedG = janela.G;
        if (!camAnim) frameOn(defaultFramingCenter(), defaultFramingRadius(), true);
      }
      if (janela.W !== hintW) { hintW = janela.W; updateHint(); }
    }
    ensureStaticGroup();

    const R = janela.W;

    if (state.mode === 'expr') {
      if (state.expr.mode === 'valor') {
        planeGroup.add(buildValorNumericoGroup());
      } else if (state.expr.mode === 'fatoracao') {
        planeGroup.add(buildFatoracaoGroup());
      } else {
        planeGroup.add(buildNotaveisGroup());
      }
    } else if (state.mode === 'prop') {
      if (propEhFig()) { // Fase 8b: situações, nem uma nem outra e "Que tipo é?" (8b2: na camada HTML/SVG, o canvas fica vazio)
        const D = propAnalisar();
        propUltima = D;
        updatePropPanel(D);
        pcMontar(D);
      } else if (state.prop.mode === 'direta') {
        planeGroup.add(buildPropDiretaGroup());
      } else if (propEhPiscina()) {
        planeGroup.add(buildPropInversaGroup());
      }
    } else if (state.mode === 'seq') {
      // Fase 7c: o painel (e o texto do letreiro) antes do desenho, para o desenho já medir o letreiro com o texto
      // novo (uma ou duas linhas) e decidir com ele se o letreiro vai para o "ⓘ" (seqLetreiroSemLugar).
      const A = seqAnalisar();
      seqConstruindo = true;
      try { updateSeqPanel(A); planeGroup.add(buildSeqGroup(A)); } finally { seqConstruindo = false; }
    } else if (state.mode === 'eq') {
      const A = eqAnalisar();
      updateEqPanel(A);
      planeGroup.add(buildEqGroup(A));
    } else if (state.mode === 'linear') {
      state.linear.lines.forEach(line => {
        planeGroup.add(buildLineGroup(line, R, line.id === state.linear.selectedId));
      });
      planeGroup.add(buildPointsGroup(R));
      planeGroup.add(buildIntersectionsGroup(R));
      updateStatsPanel();
      renderLineList();
      renderPointList();
      renderPointVerification();
      renderIntersectionList();
    } else {
      state.quad.parabolas.forEach(parab => {
        planeGroup.add(buildParabolaGroup(parab, R, parab.id === state.quad.selectedId));
      });
      planeGroup.add(buildQuadPointsGroup(R));
      updateQuadStatsPanel();
      renderParabolaList();
      renderQuadPointList();
      renderQuadPointVerification();
    }

    scene.add(planeGroup);
    atualizarAvisosCampos();
    evictLabelCache();
    if (reframePending) { reframePending = false; pendingFraming = null; frameActivity(); }
    else if (pendingFraming) {
      frameOn(pendingFraming.center, pendingFraming.radius, true); pendingFraming = null;
      if (view2DKind && !camAnim) aplicarOrtho(view2DKind, caixa2D()); // peças novas: a vista 2D também reenquadra
    } else if (view === '2d' && !camAnim && !viewTouched && state.mode === 'expr' && state.expr.mode === 'valor') {
      aplicarOrtho('front', caixa2D()); // barras: a vista acompanha a altura delas até o aluno mexer no zoom
    } else if (view2DKind === 'front' && !camAnim && (state.mode === 'linear' || state.mode === 'quad') && orthoR !== janela.W) {
      aplicarOrtho('front', caixa2D()); // mudou o alcance dos eixos: a grade nova cabe inteira
    } else if (view === '2d' && !camAnim && !viewTouched && (state.mode === 'seq' || ehFigQuadro())) {
      aplicarOrtho('front', caixa2D()); // sequências: a vista acompanha a figura (posição n nova) até o aluno mexer no zoom
    }
    // Valor numérico: a vista 3D também acompanha as barras até o professor girar/aproximar
    // (com os valores de sempre ela fica onde estava; só se afasta quando algo sairia da área livre).
    // Piscina (27/12): idem, para o relógio e os rótulos não ficarem atrás do letreiro do topo.
    // Sequências na vista 2D (7c): a vista 3D só é enquadrada quando for usada (V), e não a cada posição n
    // nova (arrastar o deslizante refazia a conta da câmera 3D, com até 2 áreas livres, a cada quadro).
    if ((state.mode === 'seq' || ehFigQuadro()) && view === '2d' && !camAnim) seq3DPendente = true;
    else if (enquadraSozinha() && !camAnim && !toque3D) enquadrarAuto3D();
    syncVistas();
    needsRender = true;
  }

  // Centro/raio padrão de enquadramento para a atividade atual (usado ao trocar de aba e no
  // botão "Resetar câmera").
  function defaultFramingCenter() {
    if (ehFigQuadro()) { const b = layoutFig() || { x0: -5, x1: 5, y0: -2, y1: 2 }; return new THREE.Vector3((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, 0); }
    if (state.mode === 'seq') { const b = seqLayout || { x0: -5, x1: 5, y0: -2, y1: 2 }; return new THREE.Vector3((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, 0); }
    if (state.mode === 'expr') {
      if (state.expr.mode === 'valor') return new THREE.Vector3(0, 1.8, 0);
      return new THREE.Vector3(0, 0.5, 0);
    }
    if (state.mode === 'prop') return state.prop.mode === 'direta' ? new THREE.Vector3(1, 2.5, 0) : new THREE.Vector3(0, 0.9, 0);
    return new THREE.Vector3(0, 0, 0);
  }
  function defaultFramingRadius() {
    if (ehFigQuadro()) { const b = layoutFig() || { x0: -5, x1: 5, y0: -2, y1: 2 }; return Math.max(2, 0.55 * Math.hypot(b.x1 - b.x0, b.y1 - b.y0)); }
    if (state.mode === 'seq') { const b = seqLayout || { x0: -5, x1: 5, y0: -2, y1: 2 }; return Math.max(2, 0.55 * Math.hypot(b.x1 - b.x0, b.y1 - b.y0)); }
    if (state.mode === 'expr') return state.expr.mode === 'valor' ? 6.2 : 7;
    if (state.mode === 'prop') return state.prop.mode === 'direta' ? 8.5 : 3.8;
    // grade maior que ±10 no mundo (alcance acima de 10 ou janela ampliada): a câmera se afasta
    // até caber o eixo y inteiro, onde ficam os pontos que ampliaram a janela (até 0,87 de G)
    return janela.G <= 10 ? 8.1 : Math.max(8.1, 0.97 * janela.G);
  }
  // Recentraliza na atividade atual (e, nos quebra-cabeças, no encaixe + peças espalhadas) e volta
  // para a vista padrão dela: 2D onde se lê ou mede, 3D onde o 3D é o conteúdo.
  function frameActivity() {
    pararAnimCamera();
    resetCameraView();
    if (state.mode === 'expr' && state.expr.mode !== 'valor') {
      const pieces = state.expr.mode === 'fatoracao' ? state.expr.fatoracao.pieces : state.expr.notaveis.pieces[state.expr.notaveis.mode];
      if (pieces) {
        let refBox = null;
        if (state.expr.mode === 'notaveis' && state.expr.notaveis.mode === 'sxd') {
          const { a, b } = state.expr.notaveis, S = 7 / (a + b), o = sxdRefOrigin(a * S, b * S);
          refBox = { min: new THREE.Vector3(o.x, 0, o.z - 1), max: new THREE.Vector3(o.x + a * S, 1, o.z + a * S) };
        }
        frameCurrentPuzzle(pieces, refBox);
        frameOn(pendingFraming.center, pendingFraming.radius, false);
        pendingFraming = null;
      }
    }
    const info = viewInfo();
    view2DKind = info.kind;
    if (view2DKind) aplicarOrtho(view2DKind, caixa2D());
    setActiveView(info.def === '2d' && view2DKind ? '2d' : '3d');
  }

  // ================= Vista 2D × 3D =================
  // view: '2d' ou '3d'. view2DKind: qual vista 2D esta atividade tem ('front', 'top' ou null).
  let view = '3d', view2DKind = null;
  let boost2D = 1;          // ampliação dos rótulos na vista 2D enquadrada
  let viewTouched = false;  // o aluno já mexeu no zoom/posição da vista 2D (aí ela não reenquadra sozinha)
  let toque3D = false;      // idem na vista 3D: girou/aproximou (o Valor numérico para de se enquadrar sozinho)
  let camAnim = null;       // transição 2D ↔ 3D em andamento
  let orthoR = null;        // alcance dos eixos com que a vista de frente foi enquadrada
  const FOV_MIN = 1, ANIM_MS = 420;
  const ALL_CTLS = [controls, ORTHO.front.ctl, ORTHO.top.ctl];

  // Vista padrão de cada atividade e qual vista 2D ela oferece.
  function viewInfo() {
    if (state.mode === 'linear' || state.mode === 'quad' || state.mode === 'seq' || state.mode === 'eq') return { kind: 'front', def: '2d' };
    if (state.mode === 'expr') {
      if (state.expr.mode === 'valor') return { kind: 'front', def: '2d' };
      if (state.expr.mode === 'fatoracao') return { kind: 'top', def: '2d' };
      return NOTAVEL_DEFS[state.expr.notaveis.mode].kind === '2d' ? { kind: 'top', def: '2d' } : { kind: null, def: '3d' };
    }
    if (propEhFig()) return { kind: null, def: '3d' }; // Fase 8b2: a cena é a camada HTML/SVG: sem "Ver em 3D" (V não faz nada)
    if (state.prop.mode === 'direta') return { kind: 'top', def: '3d' }; // sol e sombras: 3D, com "Ver de cima"
    if (propEhPiscina()) return { kind: 'front', def: '3d' }; // Fase 8c: a piscina ganha "Ver de frente" (o nível da água)
    return { kind: null, def: '3d' };
  }

  // Retângulo que a vista 2D deve mostrar inteiro: { cx, cy, w, h } no plano da vista
  // (de frente: x e y; de cima: x e z).
  function caixa2D() {
    if (state.mode === 'linear' || state.mode === 'quad') {
      const R = janela.G; // meia largura da grade no mundo
      return { cx: 0.4, cy: 0.4, w: 2 * R + 2.6, h: 2 * R + 2.6 };
    }
    if (state.mode === 'expr' && state.expr.mode === 'valor') {
      const { a, b, c, x } = state.expr.valor;
      const t = valorTermos(a, b, c, x), vals = [t.t1, t.t2, t.t3, t.total];
      const maxAbs = Math.max(...vals.map(Math.abs), 1e-9), sc = Math.min(0.35, 7 / maxAbs);
      let top = 2.5, bot = -0.6;
      vals.forEach(v => {
        const h = Math.max(Math.abs(v) * sc, 0.08);
        top = Math.max(top, (v >= 0 ? h : 0) + 1.6); // rótulo do termo + valor acima da barra
        if (v < 0) bot = Math.min(bot, -h - 0.5);
      });
      return { cx: 0, cy: (top + bot) / 2, w: 11.6, h: top - bot };
    }
    if (ehFigQuadro()) { const b = layoutFig() || { x0: -5, x1: 5, y0: -2, y1: 2 }; return { cx: (b.x0 + b.x1) / 2, cy: (b.y0 + b.y1) / 2, w: b.x1 - b.x0, h: b.y1 - b.y0 }; }
    if (state.mode === 'seq') { // a figura, os rótulos e as diferenças, com folga
      const b = seqLayout || { x0: -5, x1: 5, y0: -2, y1: 2 }, m = 0.25;
      return { cx: (b.x0 + b.x1) / 2, cy: (b.y0 + b.y1) / 2, w: b.x1 - b.x0 + 2 * m, h: b.y1 - b.y0 + 2 * m };
    }
    if (state.mode === 'expr') {
      const kind = state.expr.mode === 'fatoracao' ? 'fatoracao' : 'notavel';
      const pieces = getPiecesForPuzzle(kind);
      if (!pieces) return { cx: 0, cy: 0, w: 11, h: 6 };
      const a = puzzleBounds(pieces, false), b2 = puzzleBounds(pieces, true);
      let x0 = Math.min(a.min.x, b2.min.x), x1 = Math.max(a.max.x, b2.max.x);
      let z0 = Math.min(a.min.z, b2.min.z), z1 = Math.max(a.max.z, b2.max.z);
      if (kind === 'notavel' && state.expr.notaveis.mode === 'sxd') {
        const st = state.expr.notaveis, S = 7 / (st.a + st.b), o = sxdRefOrigin(st.a * S, st.b * S);
        x0 = Math.min(x0, o.x); x1 = Math.max(x1, o.x + st.a * S);
        z0 = Math.min(z0, o.z - 1); z1 = Math.max(z1, o.z + st.a * S);
      }
      // folga: rótulos dos lados do retângulo montado (à direita e embaixo)
      return { cx: (x0 + x1) / 2 + 0.5, cy: (z0 + z1) / 2 + 0.35, w: x1 - x0 + 3, h: z1 - z0 + 2.3 };
    }
    // Fase 8c: a piscina de frente: a piscina, as torneiras e os letreiros de cima (relógio) e de baixo (escala)
    if (propEhPiscina()) return { cx: 0, cy: (PROP_POOL.h + 2.5 - 0.7) / 2, w: PROP_POOL.w + 3.2, h: PROP_POOL.h + 2.5 + 0.7 + 0.6 };
    // Proporção direta, de cima: as construções, a ponta de cada sombra e o sol.
    const st = state.prop.direta, sd = st.sunDir;
    const hl = Math.max(Math.hypot(sd.x, sd.z), 0.001), k = sunK(sd), dx = -sd.x / hl, dz = -sd.z / hl;
    let x0 = -6.7, x1 = 8.7, z0 = -1.2, z1 = 1.2;
    const inc = (x, z, m) => { x0 = Math.min(x0, x - m); x1 = Math.max(x1, x + m); z0 = Math.min(z0, z - m); z1 = Math.max(z1, z + m); };
    const fP = propFator();
    st.objects.forEach(o => { const len = Math.min(o.height * k * PROP_SCALE * fP, 12); inc(o.x + dx * len, o.z + dz * len, 0.6); });
    inc(sd.x * 9, sd.z * 9, 1.1);
    return { cx: (x0 + x1) / 2, cy: (z0 + z1) / 2, w: x1 - x0, h: z1 - z0 };
  }

  // Área da cena que os painéis, o cabeçalho e os botões deixam livre (px do container).
  function freeRect() {
    const { w, h } = containerSize();
    let l = 8, r = 8, t = 40, b = 64; // celular: letreiro em cima; botões de vista embaixo
    if (window.innerWidth > 900) {
      l = (controlsPanel.classList.contains('panel-collapsed') ? 0 : controlsPanel.offsetWidth) + 30;
      r = (statsPanel.classList.contains('panel-collapsed') ? 0 : statsPanel.offsetWidth + 22) + 12;
      // no modo aula, a cena (#scene-container) já começa abaixo do cabeçalho e do cartão da pergunta
      t = (Lab.aula && Lab.aula.ativo ? 0 : Math.max(lastHeaderH, 0)) + 50; b = 16;
    }
    if (w - l - r < w * 0.4) { l = r = w * 0.3; }
    if (h - t - b < h * 0.4) { t = b = h * 0.3; }
    return { w, h, l, r, t, b };
  }
  // 26/12: os botões "Ver em 3D"/"Vista padrão" (#viewBar) também ocupam a cena, como os painéis.
  // Se eles caem dentro da área livre (no computador e na TV ficam no canto de cima, à esquerda), a
  // vista 2D do Valor numérico empurra a borda da área livre que custar menos à figura (de cima, de
  // baixo, da esquerda ou da direita), e os rótulos no topo das barras não ficam atrás deles.
  // Nos gráficos (1º/2º grau) e nas peças a grade/mesa passa por baixo dos botões sem esconder
  // nada que se leia, e o enquadramento aprovado continua o mesmo (usarBotoes só no Valor numérico).
  const BOTOES_FOLGA = 8; // px entre os botões e a figura
  function retanguloBotoesVista(f) {
    const bar = document.getElementById('viewBar');
    if (!bar || !bar.getBoundingClientRect || bar.classList.contains('hidden') || cenaApertada()) return null; // 8a: fora da cena
    const rb = bar.getBoundingClientRect(), rc = container.getBoundingClientRect();
    // escondido (tamanho 0) ou medida sem sentido: não tira nada da área livre
    if (!(rb.width > 0 && rb.height > 0) || rb.width > f.w * 0.6 || rb.height > f.h * 0.4) return null;
    return { l: rb.left - rc.left, t: rb.top - rc.top, r: rb.right - rc.left, b: rb.bottom - rc.top };
  }
  // As áreas livres possíveis com os botões fora: a área livre inteira, se os botões não caem
  // dentro dela; senão, ela com uma das quatro bordas empurrada para longe dos botões.
  function areasSemBotoes() {
    const f = freeRect();
    return areasLivres(f, [retanguloBotoesVista(f)]);
  }
  // Para cada retângulo ocupado (botões, letreiro…), cada área possível vira as quatro versões
  // dela com uma borda empurrada para longe dele (as que ainda deixam uma área razoável).
  function areasLivres(f, ocupados) {
    let areas = [f];
    const g = BOTOES_FOLGA;
    ocupados.forEach(bt => {
      if (!bt) return;
      const novas = [];
      areas.forEach(a => {
        if (bt.r <= a.l || bt.l >= a.w - a.r || bt.b <= a.t || bt.t >= a.h - a.b) { novas.push(a); return; } // fora da área livre
        const opcoes = [
          Object.assign({}, a, { t: Math.max(a.t, bt.b + g) }),
          Object.assign({}, a, { b: Math.max(a.b, a.h - bt.t + g) }),
          Object.assign({}, a, { l: Math.max(a.l, bt.r + g) }),
          Object.assign({}, a, { r: Math.max(a.r, a.w - bt.l + g) }),
        ].filter(o => o.w - o.l - o.r >= o.w * 0.3 && o.h - o.t - o.b >= o.h * 0.3);
        if (opcoes.length) opcoes.forEach(o => novas.push(o)); else novas.push(a);
      });
      areas = novas;
    });
    return areas;
  }
  function freeRectSemBotoes(box) {
    const opcoes = areasSemBotoes();
    const unidPorPx = o => Math.max(box.w / (o.w - o.l - o.r), box.h / (o.h - o.t - o.b));
    return opcoes.reduce((m, o) => (unidPorPx(o) < unidPorPx(m) - 1e-12 ? o : m));
  }
  // Pixels por unidade da vista 3D padrão desta atividade (referência para o tamanho dos rótulos).
  // No Valor numérico vale o raio padrão (a vista 3D pode ter se afastado para caber barras altas,
  // e os rótulos da vista 2D continuam do tamanho aprovado).
  function pxRef3D() {
    const { h } = containerSize();
    const r = ehValorNumerico() ? defaultFramingRadius() : framing.radius;
    return h / (2 * fitDistance(r) * Math.tan(THREE.MathUtils.degToRad(FOV3D) / 2));
  }

  // ---- Vista 3D do Valor numérico: barras e rótulos dentro da área livre (26/12) ----
  // O enquadramento padrão (centro y = 1,8, raio 6,2) continua valendo sempre que tudo cabe nele.
  // Quando algum rótulo ou barra sairia da área livre (barras de 7 de altura com números grandes,
  // tela estreita, painéis abertos), a câmera mantém a mesma direção de olhar e só anda: para trás
  // o mínimo necessário e para o lado/para cima até tudo caber, longe dos botões da vista.
  function ehValorNumerico() { return state.mode === 'expr' && state.expr.mode === 'valor'; }
  const _vRight = new THREE.Vector3(), _vUp = new THREE.Vector3(), _vFwd = new THREE.Vector3();
  // Base da câmera olhando na direção padrão (a mesma que o lookAt do three monta, com "cima" = +y).
  function baseCameraPadrao() {
    _vFwd.copy(DEFAULT_DIR).negate();
    _vRight.crossVectors(camera.up, DEFAULT_DIR).normalize();
    _vUp.crossVectors(DEFAULT_DIR, _vRight).normalize();
  }
  // Pontos que precisam aparecer: os 8 cantos de cada barra e os 4 cantos de cada rótulo (o rótulo
  // fica de frente para a câmera, com o tamanho da vista 3D, sem a ampliação da vista 2D).
  function pontosValor3D() {
    const pts = [];
    planeGroup.updateMatrixWorld(true);
    const bb = new THREE.Box3(), p = new THREE.Vector3();
    planeGroup.traverse(o => {
      if (o.isMesh && o.geometry && o.geometry.type === 'BoxGeometry') {
        if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
        bb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
        for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) pts.push(new THREE.Vector3(x, y, z));
      } else if (o.isSprite && o.userData.bh) {
        o.getWorldPosition(p);
        const hw = o.userData.bw / 2, hh = o.userData.bh / 2;
        for (const [a, c] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) pts.push(p.clone().addScaledVector(_vRight, a * hw).addScaledVector(_vUp, c * hh));
      }
    });
    return pts;
  }
  // Os pontos, vistos de uma câmera em `pos` olhando na direção padrão, caem todos dentro de f?
  function cabeNaArea(pts, pos, f) {
    const fpx = (f.h / 2) / Math.tan(THREE.MathUtils.degToRad(FOV3D) / 2), d = new THREE.Vector3();
    return pts.every(q => {
      d.subVectors(q, pos);
      const z = d.dot(_vFwd);
      if (!(z > 0.2)) return false;
      const x = f.w / 2 + fpx * d.dot(_vRight) / z, y = f.h / 2 - fpx * d.dot(_vUp) / z;
      return x >= f.l - 0.5 && x <= f.w - f.r + 0.5 && y >= f.t - 0.5 && y <= f.h - f.b + 0.5;
    });
  }
  // Câmera mais próxima (na direção padrão) com todos os pontos em f; centrados na área livre.
  // Pondo a câmera em c0 + a·direita + b·cima − s·frente, cada ponto dá um intervalo para a e
  // outro para b (as condições são lineares); s mínimo = o menor em que os dois intervalos existem.
  // posRef (opcional): a câmera não chega mais perto da figura do que uma câmera em posRef (a cena
  // não fica maior do que na vista padrão; só desliza ou se afasta).
  function camaraQueCabe(pts, f, posRef) {
    const MARGEM = 6; // px entre a figura e a borda da área livre
    const L = f.l + MARGEM, R = f.w - f.r - MARGEM, Tp = f.t + MARGEM, B = f.h - f.b - MARGEM;
    if (R - L < 20 || B - Tp < 20) return null;
    const fpx = (f.h / 2) / Math.tan(THREE.MathUtils.degToRad(FOV3D) / 2);
    const c0 = new THREE.Vector3();
    pts.forEach(q => c0.add(q)); c0.multiplyScalar(1 / pts.length);
    const Q = pts.map(q => { const d = q.clone().sub(c0); return [d.dot(_vRight), d.dot(_vUp), d.dot(_vFwd)]; });
    const zMin = Math.max(...Q.map(q => -q[2])) + 1; // s a partir do qual tudo fica na frente da câmera
    const intervalos = s => {
      let aLo = -Infinity, aHi = Infinity, bLo = -Infinity, bHi = Infinity;
      for (const [x, y, zq] of Q) {
        const z = zq + s;
        aLo = Math.max(aLo, x - (R - f.w / 2) * z / fpx); aHi = Math.min(aHi, x - (L - f.w / 2) * z / fpx);
        bLo = Math.max(bLo, y - (f.h / 2 - Tp) * z / fpx); bHi = Math.min(bHi, y - (f.h / 2 - B) * z / fpx);
      }
      return aLo <= aHi && bLo <= bHi ? { aLo, aHi, bLo, bHi } : null;
    };
    const sMin = posRef ? c0.clone().sub(posRef).dot(_vFwd) : -Infinity;
    let s, iv;
    if (sMin >= zMin && (iv = intervalos(sMin))) s = sMin;
    else {
      let lo = Math.max(zMin, sMin), hi = Math.max(lo, 1) * 2;
      while (!intervalos(hi)) { lo = hi; hi *= 2; if (hi > 1e4) return null; }
      for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (intervalos(m)) hi = m; else lo = m; }
      s = hi * 1.01; iv = intervalos(s) || intervalos(hi);
    }
    // Dentro dos intervalos, a posição em que sobra a mesma folga dos dois lados (com perspectiva,
    // o meio do intervalo não é o meio na tela): bisseção, porque a folga muda em sentido único.
    const centrar = (lo2, hi2, eixo, A, Bd, sinal) => {
      for (let i = 0; i < 40; i++) {
        const m = (lo2 + hi2) / 2;
        let mn = Infinity, mx = -Infinity;
        for (const q of Q) { const v = sinal * fpx * (q[eixo] - m) / (q[2] + s); mn = Math.min(mn, v); mx = Math.max(mx, v); }
        // a maior leva a figura para a esquerda; b maior, para baixo (daí o sinal)
        if (sinal * ((mn - A) - (Bd - mx)) > 0) lo2 = m; else hi2 = m;
      }
      return (lo2 + hi2) / 2;
    };
    const a = centrar(iv.aLo, iv.aHi, 0, L - f.w / 2, R - f.w / 2, 1);
    const b = centrar(iv.bLo, iv.bHi, 1, Tp - f.h / 2, B - f.h / 2, -1);
    return { target: c0.clone().addScaledVector(_vRight, a).addScaledVector(_vUp, b), dist: s };
  }
  // Enquadra a câmera 3D do Valor numérico. Devolve false se não há o que enquadrar (cena vazia).
  function enquadrarValor3D() {
    if (!ehValorNumerico()) return false;
    baseCameraPadrao();
    const pts = pontosValor3D();
    if (!pts.length) return false;
    const c = defaultFramingCenter(), r = defaultFramingRadius();
    const padrao = c.clone().addScaledVector(DEFAULT_DIR, fitDistance(r));
    const areas = areasSemBotoes();
    if (areas.some(f => cabeNaArea(pts, padrao, f))) { frameOn(c, r, false); return true; }
    let melhor = null;
    areas.forEach(f => { const k = camaraQueCabe(pts, f); if (k && (!melhor || k.dist < melhor.dist)) melhor = k; });
    if (!melhor) { frameOn(c, r, false); return true; }
    const vfov = THREE.MathUtils.degToRad(FOV3D), hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    // raio que, em fitDistance, dá exatamente essa distância (redimensionar refaz a conta)
    frameOn(melhor.target, melhor.dist * Math.sin(Math.min(vfov, hfov) / 2), false);
    return true;
  }
  // ---- Vista 3D da piscina (Proporção inversa): nada atrás do letreiro do topo (27/12) ----
  // O letreiro branco (#shapeNameBanner) é HTML por cima da cena, no alto e no meio, e o relógio
  // 3D fica no alto da cena: com cabeçalho alto (TV) ou no celular, o letreiro cobria o relógio.
  // Agora o letreiro (com o texto mais comprido que ele ainda vai ter até a piscina encher) e os
  // botões da vista contam como área ocupada, como os painéis. Se na vista padrão tudo já cabe
  // fora deles, nada muda; senão a câmera mantém a direção e o tamanho da cena e só desliza (para
  // baixo ou para o lado), e só se afasta quando nem assim cabe (celular no modo aula).
  function ehInversa() { return propEhPiscina(); } // (8c: só a piscina em 3D; as outras inversas são a camada)
  let reservaLetreiro = null; // retângulo do letreiro (px da cena) que o último enquadramento reservou
  let seqReservaLetreiro = null; // idem, na aba Sequências (Fase 7b, areasSeq)
  let seqConstruindo = false; // Fase 7c: dentro do rebuild das Sequências (o desenho já vai usar o letreiro de agora)
  let seq3DPendente = false; // Fase 7c: a vista 3D das Sequências ainda não foi enquadrada para o desenho de agora
  // Retângulo do letreiro na cena (px do container); com `textos`, a união dos retângulos que ele
  // teria com cada texto (o texto de agora volta no fim, sem desenhar no meio).
  function retanguloLetreiro(f, textos) {
    const el = document.getElementById('shapeNameBanner');
    if (!el || !el.getBoundingClientRect || el.classList.contains('hidden-banner')) return null;
    const rc = container.getBoundingClientRect(), antes = el.textContent;
    if (letreiroRecolhido()) return null; // 29/12: recolhido no "ⓘ" da barra da gaveta, não ocupa a cena
    let u = null;
    (textos && textos.length ? textos : [null]).forEach(t => {
      if (t !== null) el.textContent = t;
      const r = el.getBoundingClientRect();
      if (!(r.width > 0 && r.height > 0) || r.height > f.h * 0.4) return; // escondido ou medida sem sentido
      const q = { l: r.left - rc.left, t: r.top - rc.top, r: r.right - rc.left, b: r.bottom - rc.top };
      u = u ? { l: Math.min(u.l, q.l), t: Math.min(u.t, q.t), r: Math.max(u.r, q.r), b: Math.max(u.b, q.b) } : q;
    });
    if (el.textContent !== antes) el.textContent = antes;
    return u;
  }
  // Pontos que precisam aparecer, em grupos (um por objeto): a piscina com as torneiras e os 4
  // cantos de cada rótulo; o relógio e a porcentagem com o texto mais largo que ainda vão mostrar.
  function pontosInversa3D() {
    const grupos = [];
    if (!inversaAnim) return grupos;
    planeGroup.updateMatrixWorld(true);
    const { w, d, h } = PROP_POOL, m = planeGroup.matrixWorld, piscina = [];
    for (const x of [-w / 2, w / 2]) for (const y of [0, h + 0.9]) for (const z of [-d / 2 - 0.3, d / 2]) piscina.push(new THREE.Vector3(x, y, z).applyMatrix4(m));
    grupos.push(piscina);
    const rel = inversaAnim.clockLbl, pct = inversaAnim.pctLbl, larg = new Map();
    const textosRel = [];
    temposPossiveisInversa().forEach(t => textosRel.push(`⏱ ${t}`, `⏱ ${t} — cheia!`, `⏱ ${t} — parada`));
    if (rel.userData.larguraPara) larg.set(rel, Math.max(...textosRel.map(rel.userData.larguraPara)));
    if (pct.userData.larguraPara) larg.set(pct, Math.max(pct.userData.larguraPara('100% — piscina cheia'), pct.userData.larguraPara('↑ 99% cheia')));
    const p = new THREE.Vector3();
    planeGroup.traverse(o => {
      if (!o.isSprite || !o.userData.bh || !o.visible) return;
      o.getWorldPosition(p);
      const hw = Math.max(o.userData.bw, larg.get(o) || 0) / 2, hh = o.userData.bh / 2, g = [];
      for (const [a, c] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.push(p.clone().addScaledVector(_vRight, a * hw).addScaledVector(_vUp, c * hh));
      grupos.push(g);
    });
    return grupos;
  }
  // Vista de uma câmera em `pos` (direção padrão): cada objeto (caixa do grupo na tela) cai dentro
  // da área livre f e longe (4 px) de cada retângulo ocupado? Mais justo que exigir um retângulo
  // livre só: os botões no canto não "ocupam" a faixa inteira em que estão.
  function cabeSemOcupar(grupos, pos, f, ocupados) {
    const fpx = (f.h / 2) / Math.tan(THREE.MathUtils.degToRad(FOV3D) / 2), d = new THREE.Vector3();
    return grupos.every(g => {
      let l = Infinity, r = -Infinity, t = Infinity, b = -Infinity;
      for (const q of g) {
        d.subVectors(q, pos);
        const z = d.dot(_vFwd);
        if (!(z > 0.2)) return false;
        const x = f.w / 2 + fpx * d.dot(_vRight) / z, y = f.h / 2 - fpx * d.dot(_vUp) / z;
        l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y);
      }
      if (l < f.l - 0.5 || r > f.w - f.r + 0.5 || t < f.t - 0.5 || b > f.h - f.b + 0.5) return false;
      return ocupados.every(o => !o || o.r + 4 <= l || r + 4 <= o.l || o.b + 4 <= t || b + 4 <= o.t);
    });
  }
  function enquadrarInversa3D() {
    if (!ehInversa() || !inversaAnim || !planeGroup.children.length) return false;
    baseCameraPadrao();
    const grupos = pontosInversa3D(), pts = [].concat(...grupos);
    const st = state.prop.inversa, x = inversaOpenTaps(), f = freeRect();
    reservaLetreiro = retanguloLetreiro(f, temposPossiveisInversa().map(t => letreiroInversa(st.k, x, t)));
    const ocupados = [retanguloBotoesVista(f), reservaLetreiro];
    const c = defaultFramingCenter(), r = defaultFramingRadius();
    const padrao = c.clone().addScaledVector(DEFAULT_DIR, fitDistance(r));
    if (cabeSemOcupar(grupos, padrao, f, ocupados)) { frameOn(c, r, false); return true; } // a vista de sempre
    // 29/12 (b): quando nenhuma borda empurrada deixa 30% da cena, areasLivres() devolve a área sem
    // empurrar, por trás do letreiro (ou dos botões). Em 412×915, no modo aula com a gaveta aberta (cena
    // de ~170 px), era essa a escolhida e o topo do relógio ficava atrás do letreiro. Agora as áreas
    // que passam por trás de algo ocupado só contam se nenhuma das outras dá uma câmera.
    const todas = areasLivres(f, ocupados);
    const cruza = a => ocupados.some(o => o && o.r > a.l && o.l < a.w - a.r && o.b > a.t && o.t < a.h - a.b);
    const melhorEm = areas => {
      let m = null;
      areas.forEach(a => { const k = camaraQueCabe(pts, a, padrao); if (k && (!m || k.dist < m.dist - 1e-9)) m = k; });
      return m;
    };
    const melhor = melhorEm(todas.filter(a => !cruza(a))) || melhorEm(todas);
    if (!melhor) { frameOn(c, r, false); return true; }
    const vfov = THREE.MathUtils.degToRad(FOV3D), hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    frameOn(melhor.target, melhor.dist * Math.sin(Math.min(vfov, hfov) / 2), false);
    return true;
  }
  // O texto do letreiro mudou e ele cresceu além do que foi reservado (ex.: quebrou em mais uma
  // linha): reenquadra uma vez, se o professor não girou/aproximou a vista nem arrastou o letreiro
  // (arrastado, ele fica onde o professor pôs, e a cena não "foge" dele no meio do enchimento).
  function conferirReservaLetreiro() {
    if (!reservaLetreiro || !ehInversa() || toque3D || camAnim || !inversaAnim || !planeGroup.children.length) return;
    const el = document.getElementById('shapeNameBanner');
    if (el && el.style && el.style.transform === 'none') return; // arrastado pelo professor
    const r = retanguloLetreiro(freeRect(), null), q = reservaLetreiro;
    if (r && (r.b > q.b + 1 || r.t < q.t - 1 || r.l < q.l - 1 || r.r > q.r + 1)) enquadrarInversa3D();
  }
  // Valor numérico e piscina: a vista 3D se enquadra sozinha (até o professor girar/aproximar).
  function enquadraSozinha() { return ehValorNumerico() || ehInversa() || state.mode === 'seq' || ehFigQuadro(); }
  function enquadrarAuto3D() { return ehValorNumerico() ? enquadrarValor3D() : state.mode === 'seq' ? enquadrarSeq3D() : ehFigQuadro() ? enquadrarEq3D() : enquadrarInversa3D(); }

  // Para o controle de vez (sem inércia sobrando de um arraste anterior).
  function assentar(ctl) { const d = ctl.enableDamping; ctl.enableDamping = false; ctl.update(); ctl.enableDamping = d; }

  // Enquadra a câmera ortográfica: a caixa inteira cabe na área livre, centrada nela.
  function aplicarOrtho(kind, box) {
    const usarBotoes = state.mode === 'expr' && state.expr.mode === 'valor';
    const o = ORTHO[kind], cam = o.cam, f = usarBotoes ? freeRectSemBotoes(box) : (state.mode === 'seq' ? freeRectSeq(box) : ehFigQuadro() ? freeRectEq(box) : freeRect());
    const fw = f.w - f.l - f.r, fh = f.h - f.t - f.b;
    const sc = Math.max(box.w / fw, box.h / fh); // unidades do mundo por pixel
    const fcx = f.l + fw / 2, fcy = f.t + fh / 2;
    cam.left = -fcx * sc; cam.right = (f.w - fcx) * sc;
    cam.top = fcy * sc; cam.bottom = -(f.h - fcy) * sc;
    cam.zoom = 1;
    cam.updateProjectionMatrix();
    const target = kind === 'front' ? new THREE.Vector3(box.cx, box.cy, 0) : new THREE.Vector3(box.cx, 0, box.cy);
    o.ctl.target.copy(target);
    cam.position.copy(target).addScaledVector(cam.userData.back, VIEW_DIST);
    cam.lookAt(target);
    assentar(o.ctl);
    // rótulos: o mesmo tamanho na tela que na vista 3D padrão e, no mínimo, 9 px de altura nos
    // números dos eixos (altura-base 0,347) — no celular a vista inteira fica pequena
    boost2D = THREE.MathUtils.clamp(Math.max(sc * pxRef3D(), 9 * sc / 0.347), 1, 2.2);
    if (state.mode === 'seq' || ehFigQuadro()) boost2D = 1; // sequências e equações: os rótulos já nascem com o tamanho certo na tela
    viewTouched = false;
    orthoR = janela.W;
    requestRender();
  }
  // Depois de mudar o tamanho da cena (girar o aparelho, abrir/fechar painel).
  function refitOrtho(soSeIntocada) {
    // Valor numérico: a área livre mudou (painel, modo aula, tela girada): a vista 3D também
    // reenquadra, se o professor não a girou/aproximou.
    if (enquadraSozinha() && !toque3D) { if (camAnim) finishCamAnim(); enquadrarAuto3D(); }
    if (!view2DKind || (soSeIntocada && viewTouched)) return;
    if (camAnim) finishCamAnim();
    aplicarOrtho(view2DKind, caixa2D());
    syncVistas();
  }

  // Na transição: os elementos da vista 2D até a metade do caminho e os do 3D depois dela
  // (assim os números dos eixos nunca aparecem em dobro).
  function estadoVista() { return camAnim ? camAnim.vis : (view === '3d' ? '3d' : view2DKind); }
  function applySpriteBoost(b) {
    spriteBoost = b;
    const visit = o => {
      if (!o.isSprite || !o.userData.bh) return;
      o.scale.set(o.userData.bw * b, o.userData.bh * b, 1);
      if (o.userData.anchor) placeAnchored(o);
    };
    staticGroup.traverse(visit); planeGroup.traverse(visit);
  }
  // Mostra/esconde o que é só de uma vista (grade de frente × chão 3D, nuvens) e acerta os rótulos.
  function syncVistas() {
    const st = estadoVista();
    const visit = o => { if (o.userData.vistas) o.visible = o.userData.vistas.indexOf(st) >= 0; };
    staticGroup.traverse(visit); planeGroup.traverse(visit);
    if (!camAnim) applySpriteBoost(view === '2d' ? boost2D : 1);
    requestRender();
  }

  function setActiveView(v) {
    view = (v === '2d' && view2DKind) ? '2d' : '3d';
    ALL_CTLS.forEach(c => { c.enabled = false; });
    if (view === '2d') { activeCam = ORTHO[view2DKind].cam; activeCtl = ORTHO[view2DKind].ctl; }
    else { activeCam = camera; activeCtl = controls; }
    activeCtl.enabled = !dragMode;
    syncVistas();
    updateViewUI();
    updateHint();
  }

  // vistaAlvo (Fase 8b, Parte A): a vista para onde a transição vai (o rótulo diz o que o botão faz a partir dela).
  function updateViewUI(vistaAlvo) {
    const btn = document.getElementById('viewToggleBtn');
    btn.classList.toggle('hidden', !view2DKind);
    const barra = document.getElementById('viewBar'); // Fase 8b2: nas situações da Proporcionalidade (camada 2D) a barra inteira sai
    if (barra) barra.classList.toggle('hidden', state.mode === 'prop' && propEhFig());
    const v = vistaAlvo || (camAnim ? camAnim.alvo : view);
    let txt;
    if (v === '2d') txt = ['🧊', 'Ver em 3D'];
    else if (view2DKind === 'top' && state.mode === 'prop') txt = ['⬇️', 'Ver de cima'];
    else if (view2DKind === 'front' && propEhPiscina()) txt = ['⬅️', 'Ver de frente']; // (8c: a piscina, de frente: o nível da água)
    else txt = ['▦', 'Ver em 2D'];
    btn.textContent = txt[0] + ' ' + txt[1];
    btn.setAttribute('aria-label', txt[1] + ' (tecla V)');
  }

  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  // Alterna 2D ↔ 3D (botão e tecla V). A transição anima a câmera de perspectiva: começa quase
  // ortográfica (campo de visão de 1°, bem longe) olhando de frente/de cima e "abre" até a vista
  // 3D atual — o aluno vê que é o mesmo objeto. Na volta, faz o caminho inverso.
  function toggleView() {
    // Fase 8b3: a troca de tipo/situação pendente (cliques antes do próximo quadro) é aplicada ANTES de ler a vista 2D:
    // o flushRebuild() pode reenquadrar (frameActivity) e mudar view2DKind — ex.: Sombras ('top') → Direta na camada 2D
    // (null). Antes lia-se o view2DKind velho e, depois do flush, aplicarOrtho(null) dava "reading 'cam'".
    if (camAnim) finishCamAnim();
    flushRebuild();
    if (!view2DKind) return;
    const alvo = view === '2d' ? '3d' : '2d';
    // Indo para a 2D sem o aluno ter mexido nela: enquadra o que a cena tem agora (ex.: o prédio
    // mudou de altura na 3D e a sombra ficou mais comprida).
    if (alvo === '2d' && !viewTouched) aplicarOrtho(view2DKind, caixa2D());
    if (alvo === '3d' && ehValorNumerico() && !toque3D) enquadrarValor3D(); // a 3D de agora, antes de animar até ela
    if (alvo === '3d' && state.mode === 'seq' && seq3DPendente && !toque3D) enquadrarSeq3D(); // idem (7c)
    if (alvo === '3d' && ehFigQuadro() && seq3DPendente && !toque3D) enquadrarEq3D(); // idem (8a; 8b: Proporcionalidade)
    if (reducedMotion()) { setActiveView(alvo); return; }
    startCamAnim(alvo);
  }

  const _q = new THREE.Quaternion(), _c = new THREE.Vector3(), _back = new THREE.Vector3();
  function startCamAnim(alvo) {
    updateViewUI(alvo); // Fase 8b (Parte A): o rótulo já mostra a vista de destino (antes, só no fim da transição)
    const o = ORTHO[view2DKind], cam2 = o.cam, z2 = cam2.zoom;
    cam2.updateMatrixWorld();
    // ponto do mundo no centro da tela 2D e meia altura visível (a tela 2D pode estar deslocada)
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(cam2.quaternion);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam2.quaternion);
    const c2 = o.ctl.target.clone()
      .addScaledVector(right, (cam2.left + cam2.right) / 2 / z2)
      .addScaledVector(up, (cam2.top + cam2.bottom) / 2 / z2);
    if (dragMode) endDrag({ pointerId: 1 });
    camAnim = {
      from: view === '2d' ? 0 : 1, to: alvo === '3d' ? 1 : 0, alvo, t0: null, dist: VIEW_DIST, vis: null,
      q2: cam2.quaternion.clone(), c2, h2: (cam2.top - cam2.bottom) / 2 / z2, b2: boost2D,
      q3: camera.quaternion.clone(), t3: controls.target.clone(), d3: camera.position.distanceTo(controls.target)
    };
    ALL_CTLS.forEach(c => { c.enabled = false; });
    activeCam = camera; activeCtl = controls;
    poseCam(camAnim.from);
    requestRender();
  }
  function poseCam(u) {
    const A = camAnim;
    const fov = FOV_MIN + (FOV3D - FOV_MIN) * u;
    const hv = A.h2 + (A.d3 * Math.tan(THREE.MathUtils.degToRad(FOV3D) / 2) - A.h2) * u;
    const dist = hv / Math.tan(THREE.MathUtils.degToRad(fov) / 2);
    _q.slerpQuaternions(A.q2, A.q3, u);
    _c.lerpVectors(A.c2, A.t3, u);
    camera.quaternion.copy(_q);
    camera.position.copy(_c).addScaledVector(_back.set(0, 0, 1).applyQuaternion(_q), dist);
    camera.fov = fov; camera.near = Math.max(0.1, dist - 80); camera.far = dist + 160;
    camera.updateProjectionMatrix();
    A.dist = dist;
    const vis = u > 0.5 ? '3d' : view2DKind;
    if (vis !== A.vis) { A.vis = vis; syncVistas(); }
    applySpriteBoost(A.b2 + (1 - A.b2) * u);
  }
  function stepCamAnim(now) {
    const A = camAnim;
    if (A.t0 === null) A.t0 = now;
    const p = Math.min(1, (now - A.t0) / ANIM_MS);
    const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    poseCam(A.from + (A.to - A.from) * e);
    if (p >= 1) finishCamAnim();
  }
  // Devolve a câmera 3D ao estado dela (fov 50°, posição de antes) sem mudar a vista.
  function restaurarCamera3D(A) {
    camera.fov = FOV3D; camera.near = 0.1; camera.far = 400;
    camera.updateProjectionMatrix();
    if (A) {
      camera.quaternion.copy(A.q3);
      camera.position.copy(A.t3).addScaledVector(_back.set(0, 0, 1).applyQuaternion(A.q3), A.d3);
      controls.target.copy(A.t3);
      assentar(controls);
    }
  }
  function finishCamAnim() {
    const A = camAnim;
    if (!A) return;
    camAnim = null;
    restaurarCamera3D(A);
    setActiveView(A.alvo);
    requestRender();
  }
  // Troca de atividade no meio da transição: para sem animar o resto.
  function pararAnimCamera() {
    if (!camAnim) return;
    camAnim = null;
    restaurarCamera3D(null);
  }

  function resetView() {
    flushRebuild();
    frameActivity();
    requestRender();
  }

  ALL_CTLS.forEach(c => { if (c !== controls) { c.addEventListener('change', () => requestRender()); c.addEventListener('start', () => { viewTouched = true; requestRender(); }); } });
  controls.addEventListener('start', () => { toque3D = true; }); // girou/aproximou a vista 3D
  document.getElementById('viewToggleBtn').addEventListener('click', toggleView);
  document.getElementById('viewResetBtn').addEventListener('click', resetView);
  // Teclas: V alterna 2D/3D, 0 volta à vista padrão (fora de campos de texto).
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    if (e.key === 'v' || e.key === 'V') { toggleView(); if (e.preventDefault) e.preventDefault(); }
    else if (e.key === '0') { resetView(); if (e.preventDefault) e.preventDefault(); }
    // Fase 8a: na aba Equações, N = próximo passo, P = passo anterior (o Modo aula usa as setas, PageUp/PageDown, Espaço e Enter)
    else if (state.mode === 'eq' && (e.key === 'n' || e.key === 'N')) { eqPasso(1); if (e.preventDefault) e.preventDefault(); }
    // Fase 8b: na Proporcionalidade, M = animar · pausar · continuar (no "Que tipo é?", revelar)
    else if (state.mode === 'prop' && propEhFig() && (e.key === 'm' || e.key === 'M')) { if (state.prop.mode === 'tipo') propTipoRevelar(); else propIniciarAnim(); if (e.preventDefault) e.preventDefault(); }
    else if (state.mode === 'eq' && (e.key === 'p' || e.key === 'P')) { eqPasso(-1); if (e.preventDefault) e.preventDefault(); }
  });

  // ---------------- Stats panel ----------------
  function updateStatsPanel() {
    const line = getSelectedLine();
    const a = line.a, b = line.b;
    document.getElementById('statEquation').textContent = eqLinha(a, b);
    document.getElementById('statA').textContent = fmtE(a, 6);
    document.getElementById('statB').textContent = fmtE(b, 6);
    document.getElementById('statYIntercept').textContent = Lab.ponto(0, b, 6);
    let xInt;
    if (Math.abs(a) > 1e-9) xInt = pontoAprox(-b / a, 0, 2);
    else if (Math.abs(b) < 1e-9) xInt = 'em todos os pontos: y = 0 é o próprio eixo x';
    else xInt = 'nunca (reta horizontal, paralela ao eixo x)';
    document.getElementById('statXIntercept').textContent = xInt;
    let behaviorHTML = '';
    if (a > 0) behaviorHTML = '<b style="color:#3ecf8e;">a &gt; 0 — a reta é crescente (sobe da esquerda para a direita).</b>';
    else if (a < 0) behaviorHTML = '<b style="color:#ff8f87;">a &lt; 0 — a reta é decrescente (desce da esquerda para a direita).</b>';
    else behaviorHTML = '<b style="color:#ffc72c;">a = 0 — reta horizontal, constante.</b>';
    document.getElementById('lineFormulaBox').innerHTML =
      `y = a·x + b<br>${eqLinha(a, b)}<br><br>${behaviorHTML}`;

    updateShapeNameBanner(eqLinha(a, b) + (state.linear.lines.length > 1 ? ` (${state.linear.lines.length} retas na cena)` : ''));
  }

  function updateShapeNameBanner(text) {
    const el = document.getElementById('shapeNameBanner');
    if (!text) { el.classList.add('hidden-banner'); return; }
    el.classList.remove('hidden-banner');
    if (el.textContent === text) return;
    el.textContent = text;
    manterLetreiroNaTela(false); // arrastado e com texto maior: continua inteiro na tela
  }

  // ---- Letreiro arrastável (27/12: sempre inteiro dentro da tela) ----
  // Arrastado, ele fica onde o professor pôs (estilo inline, transform 'none'); solto, o CSS o
  // centraliza no topo. Um toque sem arrastar não o "prende" no lugar. Se a largura da janela muda
  // (girar o celular, redimensionar), ele volta ao lugar de sempre; se só a altura muda ou o texto
  // cresce, ele é empurrado para dentro da tela.
  function letreiroArrastado(el) { return !!(el && el.style && el.style.transform === 'none'); }
  function soltarLetreiro(el) { ['left', 'top', 'right', 'margin', 'transform', 'width'].forEach(k => { el.style[k] = ''; }); }
  // Faixa vertical onde o letreiro arrastado pode ficar (28/12): a área da cena, abaixo do cabeçalho
  // (e do cartão do modo aula) e acima da gaveta, da barra da gaveta e da barra do modo aula.
  // 28/12 (b): as barras de baixo (#aulaBarra, #drawerBar) contam pelo lugar delas na tela, medido
  // agora, e não só pela cena: ao abrir a gaveta no modo aula a barra da aula sobe e o letreiro tem
  // de subir junto. No celular, os botões da vista (#viewBar) e a caneta (#annotateToolbar) ficam no
  // pé da cena: com x0–x1 (a faixa horizontal do letreiro), `bBotoes` é o limite acima deles.
  function retVisivel(el) {
    if (!el || !el.getBoundingClientRect || el.hidden) return null;
    if (el.classList && el.classList.contains('caneta-recolhida')) return null; // 29/12 (b): no "✏️" da gaveta
    if ((el.id === 'viewBar' || el.id === 'annotateToolbar') && cenaApertada()) return null; // Fase 8a: fora da cena
    if (el.id === 'viewBar' && document.body.classList.contains('caneta-deitada')) return null; // Fase 8b: idem, com a caneta deitada
    const r = el.getBoundingClientRect();
    return r && r.width > 0 && r.height > 0 ? r : null;
  }
  function faixaDoLetreiro(x0, x1) {
    const W = window.innerWidth, H = window.innerHeight, c = container.getBoundingClientRect();
    const topo = document.querySelector('.topbar');
    const t = Math.max(0, c.top || 0, topo ? Math.ceil(topo.offsetHeight || 0) : 0);
    let b = Math.min(H, c.bottom > t ? c.bottom : H);
    ['aulaBarra', 'drawerBar'].forEach(id => { // barras da largura da tela, embaixo
      const r = retVisivel(document.getElementById(id));
      if (r && r.width >= W * 0.5 && r.top > t && r.top < b) b = r.top;
    });
    let bBotoes = b;
    if (W <= 900 && x1 !== undefined) ['viewBar', 'annotateToolbar'].forEach(id => {
      const r = retVisivel(document.getElementById(id));
      // só os da metade de baixo da faixa (escondido ou medida sem sentido: não conta)
      if (!r || r.top <= t || r.top >= bBotoes || r.height > (b - t) * 0.6 || (r.top + r.bottom) / 2 < (t + b) / 2) return;
      if (r.left < x1 + 4 && r.right > x0 - 4) bBotoes = Math.max(t, r.top);
    });
    return { t, b, bBotoes };
  }
  // Limite de baixo para um letreiro de altura h: acima dos botões, se ele cabe ali; senão (celular
  // pequeno no modo aula com a gaveta aberta), ao menos acima das barras (dentro da cena).
  function baseDoLetreiro(F, h) { return F.bBotoes - F.t - 8 >= h ? F.bBotoes : F.b; }
  function manterLetreiroNaTela(voltarAoLugar) {
    const el = document.getElementById('shapeNameBanner');
    conferirApertoCaneta(); // 29/12 (b): sem lugar abaixo do cartão do modo aula, ela se recolhe no "✏️"
    if (letreiroArrastado(el)) posicionarArrastado(el, voltarAoLugar);
    conferirApertoLetreiro(); // 29/12: sem lugar livre dos botões, ele se recolhe no "ⓘ"
    conferirReservaEq(); // Fase 8a: a figura das Equações refaz o lugar dela se a caneta, os botões ou o quadro mudaram
  }
  function posicionarArrastado(el, voltarAoLugar) {
    if (voltarAoLugar) { soltarLetreiro(el); return; }
    const W = window.innerWidth, r = el.getBoundingClientRect();
    if (r.width > W - 8) { soltarLetreiro(el); return; }
    const x = Math.max(4, Math.min(r.left, W - r.width - 4)), F = faixaDoLetreiro(x, x + r.width);
    if (r.height > F.b - F.t - 8) { soltarLetreiro(el); return; }
    const y = Math.max(F.t + 4, Math.min(r.top, baseDoLetreiro(F, r.height) - r.height - 4));
    if (Math.abs(x - r.left) > 0.5) el.style.left = x + 'px';
    if (Math.abs(y - r.top) > 0.5) el.style.top = y + 'px';
  }
  // ---- Letreiro recolhido no "ⓘ" (29/12) ----
  // No celular pequeno (360×740, 375×667), no modo aula e com a gaveta aberta, a cena fica com 52–81
  // px de altura e os botões da vista (#viewBar, 44 px) e a caneta (#annotateToolbar, 76 px) ocupam
  // quase toda ela: o letreiro (29 a 49 px) não cabe acima deles (sobram ~20 px), nem entre eles
  // (sobram ~12–37 px de largura). Encolher a letra até caber deixaria ~13 px de altura (ilegível na
  // sala), e tirar da cena os botões da vista ou a caneta mexeria no que já foi aprovado.
  // Então, com a gaveta aberta e só quando o letreiro (arrastado ou no lugar de sempre) encostaria
  // (< 4 px) nos botões ou ficaria atrás das barras de baixo, ele se recolhe (invisível, com o mesmo
  // tamanho, para saber quando volta a caber) e aparece o botão "ⓘ" na barra da gaveta, ao lado do
  // ▾. Tocar no "ⓘ" recolhe a gaveta: a cena cresce e o letreiro volta inteiro, no lugar dele. Fechar
  // a gaveta, desligar o modo aula ou girar a tela também o trazem de volta sozinho. Com a gaveta
  // aberta, a equação e os dados estão no painel, à vista.
  function letreiroMiniEl() { return document.getElementById('letreiroMini'); }
  function separados4(a, b) { return a.right + 4 <= b.left + 0.5 || b.right + 4 <= a.left + 0.5 || a.bottom + 4 <= b.top + 0.5 || b.bottom + 4 <= a.top + 0.5; }
  function letreiroRecolhido() {
    const el = document.getElementById('shapeNameBanner'), mini = letreiroMiniEl();
    return !!(el && el.classList.contains('letreiro-recolhido') && mini && !mini.classList.contains('hidden'));
  }
  function conferirApertoLetreiro() {
    const el = document.getElementById('shapeNameBanner'), mini = letreiroMiniEl();
    if (!el || !mini) return;
    let recolher = false;
    if (window.innerWidth <= 900 && !document.body.classList.contains('drawer-collapsed') && !el.classList.contains('hidden-banner') && el.textContent) {
      const r = el.getBoundingClientRect();
      if (r && r.width > 0 && r.height > 0) {
        const F = faixaDoLetreiro(r.left, r.right);
        const toca = ['viewBar', 'annotateToolbar'].some(id => { const o = retVisivel(document.getElementById(id)); return o && !separados4(r, o); });
        // Fase 8a: com a cena apertada (botões da vista e caneta fora dela), o letreiro vai direto para o "ⓘ"
        recolher = cenaApertada() || toca || r.bottom > F.b - 4 + 0.5 || seqLetreiroSemLugar(r, el);
      }
    }
    const antes = letreiroRecolhido();
    el.classList.toggle('letreiro-recolhido', recolher);
    mini.classList.toggle('hidden', !recolher);
    conferirRotulosGaveta();
    if (antes !== recolher) { conferirReservaLetreiro(); conferirReservaSeq(); } // a piscina e as Sequências reenquadram sem (ou com) o letreiro
  }
  // Fase 7b: na aba Sequências, com a gaveta aberta, quando a cena não tem nenhuma área livre do letreiro,
  // dos botões da vista e da caneta ao mesmo tempo, a figura ia para trás do letreiro: ele se recolhe no "ⓘ".
  // Fase 7c (teste da 7b no navegador, 412×915, palitos n = 30, "Mostrar a regra", modo aula, gaveta aberta): no
  // navegador o texto cabe numa linha (29 px; o modelo do teste dava duas, 49 px) e sobrava uma faixa "livre" de
  // ~60 px entre ele e "Ver em 3D": a regra acima não recolhia e a figura (com 5 a 9 linhas de rótulos) ia a 0 px de
  // altura. Agora, no modo aula, ele também se recolhe quando custa à figura: com ele, a figura sai com rótulos
  // menores (ou compacta) ou com menos de 80% do tamanho que teria sem ele (o desenho é montado de verdade nos dois
  // casos, com as áreas livres de cada um: seqMontarLayout). Mede o letreiro pelo tamanho dele (recolhido, ele guarda o tamanho) e
  // não depende do estado atual (recolhido ou não): a resposta é a mesma em qualquer ordem dos toques.
  const SEQ_CUSTO_LETREIRO = 0.8;
  function seqLetreiroSemLugar(r, el) {
    const A = seqUltima;
    if (!ehSeq() || !A) return false;
    const f = seqBaseLivre(), rc = container.getBoundingClientRect();
    const q = { l: r.left - rc.left, t: r.top - rc.top, r: r.right - rc.left, b: r.bottom - rc.top };
    if (q.b <= f.t || q.t >= f.h - f.b || q.r <= f.l || q.l >= f.w - f.r) return false; // fora da área livre
    const com = seqAreasCom(f, seqOcupados(f, q));
    if (!com.limpas.length) return true; // nenhuma área livre dele, dos botões e da caneta (7b)
    if (!(Lab.aula && Lab.aula.ativo) || letreiroArrastado(el)) return false; // arrastado: fica onde o professor pôs
    const sem = seqAreasCom(f, seqOcupados(f, null));
    const chave = JSON.stringify([q, f, sem.todas, com.todas, seqRotuloPx()]), memo = seqLetreiroSemLugar.memo;
    if (memo && memo.A === A && memo.chave === chave) return memo.v;
    const mCom = seqMontarLayout(A, com.limpas), mSem = seqMontarLayout(A, sem.limpas.length ? sem.limpas : sem.todas);
    const v = seqPior(mCom, mSem) || mCom.figPx < SEQ_CUSTO_LETREIRO * mSem.figPx;
    seqLetreiroSemLugar.memo = { A, chave, v };
    return v;
  }
  // Fase 7b: com o "✏️" e o "ⓘ" na barra da gaveta, os botões de rótulo ficam estreitos (92 px em 360,
  // 100 px em 375) e "📊 Resultados" quebrava em duas linhas. Abaixo de 120 px o ícone sai (CSS).
  function conferirRotulosGaveta() {
    const bar = document.getElementById('drawerBar'), bt = document.getElementById('drawerStatsBtn');
    if (!bar || !bt || !bt.getBoundingClientRect) return;
    const w = window.innerWidth <= 900 ? bt.getBoundingClientRect().width : 0;
    bar.classList.toggle('gaveta-apertada', w > 0 && w < 120);
  }
  if (letreiroMiniEl()) letreiroMiniEl().addEventListener('click', () => {
    setDrawer(drawerView, true); // a cena cresce e o letreiro volta inteiro
    const bt = document.getElementById('drawerCollapseBtn');
    if (bt && bt.focus) bt.focus(); // o "ⓘ" sumiu: o foco vai para o ▴ (abrir a gaveta), ao lado
  });
  // ---- Caneta recolhida no "✏️" da barra da gaveta (29/12 b) ----
  // No celular e no modo aula a caneta (#annotateToolbar) fica no pé da cena, acima da barra da aula.
  // Com a gaveta aberta a cena tem 50–80 px de altura (375×667, 360×740) e a caneta (76 px; ~210 px
  // ligada, com borracha e cores) subia por cima do cartão "Pergunte à turma" (teste de 29/12: 36 px
  // em 375×667, 7 px em 360×740). Agora, quando ela chegaria a menos de 4 px do cartão, ela se
  // recolhe (invisível, com o mesmo tamanho, para saber quando volta a caber) e aparece o botão "✏️"
  // (#canetaMini) na barra da gaveta, que liga e desliga a caneta como o ✏️ da barra dela. Ligada sem
  // lugar para a barra aberta, a gaveta recolhe (a cena cresce para desenhar e a caneta volta inteira,
  // ligada). Fechar a gaveta, desligar o modo aula ou girar a tela também a trazem de volta sozinha.
  // Arrastada pelo professor, ela fica onde ele pôs. Fora do celular nada muda.
  function canetaMiniEl() { return document.getElementById('canetaMini'); }
  // ---- Fase 8a: cena apertada (teste de 30/12, Sequências em 360×740 e 375×667, modo aula com a gaveta aberta) ----
  // A cena fica entre o cartão da pergunta e a barra do Modo aula: 46–81 px em 360×740 e 18–52 px em 375×667 (cabeçalho
  // de 96 a 130 px). "Ver em 3D"/"Vista padrão" (44 px, 12 px acima da base da cena) ocupavam quase toda ela e cobriam a
  // faixa da figura (nas 5 abas). Como no Números naturais e no Dados e Chance (.cena-apertada), quando sobram menos de
  // CENA_MIN_FIGURA px acima deles, os botões da vista e a caneta saem da cena (visibility: hidden, com o mesmo tamanho;
  // V e 0 continuam valendo; a caneta fica no "✏️" da barra da gaveta, como antes), o letreiro vai para o "ⓘ", a figura
  // usa a cena (pelas regras de sempre de cada aba) e um aviso aparece no alto da gaveta. Recolher a gaveta (ou tocar no
  // "ⓘ"), sair do modo aula ou girar a tela faz a cena crescer e tudo volta sozinho. Em 412×915 (cena de 137–171 px) e na
  // tela larga, nada muda. Conta só com a altura da cena e dos botões (não com a posição deles, que pode estar no meio
  // de uma mudança de CSS), então dá o mesmo resultado em qualquer ordem dos toques.
  function cenaApertada() { return document.body.classList.contains('cena-apertada'); }
  function textoAvisoCena(ap) {
    if (ap && propEhFig()) return '🧊 Com a gaveta aberta a cena ficou baixa: o quadro (constante e regra de três), as casas, o gráfico e a caneta saíram dela (fica o que couber: a figura e o contador). O gráfico, a tabela e a regra de três estão em “📊 Resultados”; toque em “▾” para recolher a gaveta e trazer tudo de volta (no teclado, M continua valendo).';
    if (ap && state.mode === 'eq') return '🧊 Com a gaveta aberta a cena ficou baixa: o quadro da resolução, “Ver em 3D”, “Vista padrão” e a caneta saíram dela para não cobrir a figura. A resolução linha a linha está em “📊 Resultados” (e os passos, aqui embaixo); toque em “▾” para recolher a gaveta e trazer tudo de volta (no teclado, N, P, V e 0 continuam valendo).';
    return ap ? '🧊 Com a gaveta aberta a cena ficou baixa: “Ver em 3D”, “Vista padrão” e a caneta saíram dela para não cobrir a figura. Toque em “▾” para recolher a gaveta e trazê-los de volta (no teclado, V e 0 continuam valendo; a caneta também está no “✏️” da barra da gaveta).' : '';
  }
  function apertoDaCena() {
    const bc = document.body.classList;
    if (window.innerWidth > 900 || !bc.contains('modo-aula') || bc.contains('drawer-collapsed')) return false;
    const rc = container.getBoundingClientRect();
    if (!rc || !(rc.bottom > rc.top)) return false; // sem layout (DOM falso dos testes antigos): nada a fazer
    const vb = document.getElementById('viewBar');
    const hv = vb && vb.classList.contains('hidden') ? 0 : vb ? Math.min(vb.offsetHeight || 44, 80) : 44; // (medida sem sentido: a altura do botão, 44 px; 8b2: escondida, 0)
    // Fase 8a: na aba Equações, o quadro da resolução também ocupa o alto da cena (8b: e na Proporcionalidade)
    const h = rc.bottom - rc.top;
    if (!ehFigQuadro()) return h - 12 - hv < CENA_MIN_FIGURA;
    if (h - 12 - hv - eqQuadroAltura(false) >= CENA_MIN_FIGURA) return false;
    // Fase 8b, Parte A (teste da 8a, 412×915): o quadro baixo (uma linha, 6 px abaixo do topo) e os botões da vista cabem
    // com ≥ 4 px entre eles: a resolução fica à vista e a figura vai para o lado dos botões ("compacta"). Só não cabendo
    // nem assim (360×740, 375×667) a cena fica apertada.
    if (h - 12 - hv - (EQ_QUADRO_COMPACTO + 10) >= 0) return 'compacta';
    return true;
  }
  // Devolve true se mudou.
  function conferirCenaApertada() {
    const r = apertoDaCena(), ap = r === true, comp = r === 'compacta', b = document.body.classList;
    ['avisoCena', 'avisoCenaRes'].forEach(id => { const el = document.getElementById(id); if (el && el.textContent !== textoAvisoCena(ap)) el.textContent = textoAvisoCena(ap); });
    if (ap === b.contains('cena-apertada') && comp === b.contains('quadro-compacto')) return false;
    b.toggle('cena-apertada', ap);
    b.toggle('quadro-compacto', comp);
    updateViewUI(); // Fase 8b (Parte A): o rótulo do botão da vista volta certo quando ele volta à cena
    // as Sequências montam a figura para a área livre: sem (ou com) os botões, refaz no próximo quadro (esta conferência
    // pode rodar cedo, na inicialização: o resto do estado só é lido lá). Em geral a cena mudou de tamanho junto e o
    // onResize já refez; refazer de novo dá o mesmo desenho.
    if (!apertoRaf) apertoRaf = requestAnimationFrame(() => {
      apertoRaf = 0;
      if (state.mode === 'prop' && propEhFig()) { pcConferir(); return; } // Fase 8b2: a camada 2D se refaz para a área nova
      if (!(ehSeq() || ehFigQuadro()) || seqConstruindo || camAnim || !planeGroup.children.length) return;
      if (view === '2d' ? viewTouched : toque3D) return; // o professor mexeu no zoom/girou: a vista fica como ele deixou
      pendingRebuild = false;
      rebuild();
      requestRender();
    });
    return true;
  }
  function canetaRecolhida() { const b = document.getElementById('annotateToolbar'); return !!(b && b.classList.contains('caneta-recolhida')); }
  // y da tela acima do qual a caneta não pode chegar: 4 px abaixo do cartão do modo aula (o cartão
  // nunca passa de 4 px acima do topo da cena, css/aula.css); null sem modo aula ou sem cartão.
  function limiteDoCartao() {
    // Fase 8a: no celular, na aba Equações, a caneta (aberta, com borracha e cores, ~210 px) também não sobe por cima
    // do quadro da resolução, no alto da cena: sem lugar, ela vai para o "✏️" da barra da gaveta, como no modo aula.
    const q = ehFigQuadro() && window.innerWidth <= 900 ? eqRetanguloQuadro() : null;
    const yq = q ? container.getBoundingClientRect().top + q.b + 4 : null;
    const yc = limiteDoCartaoAula();
    return yq === null ? yc : yc === null ? yq : Math.max(yq, yc);
  }
  function limiteDoCartaoAula() {
    if (!document.body.classList.contains('modo-aula')) return null;
    const cartao = document.getElementById('aulaCartao');
    if (!cartao || cartao.hidden || !cartao.getBoundingClientRect) return null;
    const rc = cartao.getBoundingClientRect(), c = container.getBoundingClientRect();
    let y = c && c.height > 0 ? c.top : null;
    // a medida do cartão só conta se faz sentido (escondido: tamanho 0)
    if (rc && rc.width > 0 && rc.height > 0 && rc.height < window.innerHeight * 0.5) y = Math.max(y === null ? -Infinity : y, rc.bottom + 4);
    return y;
  }
  function conferirApertoCaneta() {
    conferirCenaApertada(); // Fase 8a: antes de tudo (a caneta, o letreiro e a figura dependem dela)
    const bar = document.getElementById('annotateToolbar'), mini = canetaMiniEl();
    if (!bar || !mini) return;
    let recolher = false, deitar = false;
    if (window.innerWidth <= 900 && !(bar.style && bar.style.top)) {
      const y = limiteDoCartao();
      bar.classList.remove('caneta-deitada'); // a medida é da barra em pé
      let r = bar.getBoundingClientRect();
      recolher = y !== null && !!r && r.height > 0 && r.top < y - 0.5;
      // Fase 8b, Parte A (teste da 8a, Equações em 360×740 e 375×667): ligada, a barra em pé (~214 px) não cabia entre o
      // quadro e o pé da cena, mesmo com a gaveta recolhida: ficava no "✏️" e a barra (🧹, 🗑, cores) não aparecia. Agora,
      // numa aba com quadro, ela tenta ficar deitada (uma linha) no pé da cena; "Ver em 3D/Vista padrão" saem enquanto isso
      // (V e 0 continuam valendo).
      if (recolher && bar.classList.contains('open') && ehFigQuadro() && !cenaApertada()) {
        bar.classList.add('caneta-deitada');
        r = bar.getBoundingClientRect();
        if (r && r.height > 0 && r.top >= y - 0.5 && r.left >= 4) { recolher = false; deitar = true; }
        else bar.classList.remove('caneta-deitada');
      }
    } else bar.classList.remove('caneta-deitada');
    if (document.body.classList.contains('caneta-deitada') !== deitar) document.body.classList.toggle('caneta-deitada', deitar);
    if (cenaApertada()) recolher = true; // Fase 8a: fora da cena, também arrastada; o "✏️" da gaveta faz o papel dela
    bar.classList.toggle('caneta-recolhida', recolher);
    mini.classList.toggle('hidden', !recolher);
    conferirRotulosGaveta();
    const ligada = bar.classList.contains('open');
    mini.classList.toggle('active', ligada);
    mini.setAttribute('aria-pressed', ligada ? 'true' : 'false');
  }
  if (canetaMiniEl()) canetaMiniEl().addEventListener('click', () => {
    const borracha = document.getElementById('annotateEraserBtn');
    const bt = document.getElementById(borracha && borracha.classList.contains('active') ? 'annotateEraserBtn' : 'annotatePenBtn');
    if (bt) bt.click(); // liga/desliga, como o ✏️ (ou a 🧹 ligada) da barra da caneta
    const pen = document.getElementById('annotatePenBtn');
    if (!canetaRecolhida() && pen && pen.focus) pen.focus(); // o "✏️" sumiu: o foco vai para a caneta
  });
  // Escuta (28/12 b): além da cena mudar de tamanho, o letreiro arrastado volta para dentro quando a
  // gaveta abre/fecha, o modo aula liga/desliga, a barra da aula, a da gaveta, os botões da vista ou a
  // caneta mudam. A classe do <body> muda junto com a gaveta e o modo aula: ela é ouvida na hora
  // (MutationObserver), sem esperar o ResizeObserver nem o próximo quadro; e setDrawer chama direto.
  let letreiroRaf = 0;
  function queueLetreiro() {
    if (letreiroRaf) return;
    letreiroRaf = requestAnimationFrame(() => { letreiroRaf = 0; manterLetreiroNaTela(false); });
  }
  const roLetreiro = window.ResizeObserver ? new ResizeObserver(queueLetreiro) : null;
  const observados = new Set();
  function observarParaLetreiro() {
    if (!roLetreiro) return;
    ['aulaBarra', 'drawerBar', 'viewBar', 'annotateToolbar'].forEach(id => {
      const el = document.getElementById(id);
      if (el && !observados.has(el)) { observados.add(el); roLetreiro.observe(el); }
    });
  }
  observarParaLetreiro();
  if (window.MutationObserver) new MutationObserver(() => manterLetreiroNaTela(false)).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  // The equation banner can be dragged anywhere on screen, so it never has to sit on top of the
  // parabola/vertex it's describing.
  (function makeBannerDraggable() {
    const banner = document.getElementById('shapeNameBanner');
    let dragging = false, moved = false;
    let offset = { x: 0, y: 0 }, start = { x: 0, y: 0 };
    banner.addEventListener('pointerdown', (e) => {
      dragging = true; moved = false;
      const rect = banner.getBoundingClientRect();
      offset.x = e.clientX - rect.left;
      offset.y = e.clientY - rect.top;
      start.x = e.clientX; start.y = e.clientY;
      banner.setPointerCapture(e.pointerId);
      e.preventDefault();
      e.stopPropagation();
    });
    banner.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      if (!moved) {
        if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 4) return; // toque: não prende
        moved = true;
        const rect = banner.getBoundingClientRect();
        banner.style.left = rect.left + 'px';
        banner.style.top = rect.top + 'px';
        // preso pela esquerda; "right" só limita a largura (não passa da borda direita) e margin 0 tira
        // a centralização do celular
        banner.style.right = '4px'; banner.style.margin = '0';
        banner.style.transform = 'none';
        banner.style.width = rect.width + 'px'; // durante o arraste a caixa não muda de largura
      }
      const maxLeft = window.innerWidth - banner.offsetWidth - 4;
      const x = Math.max(4, Math.min(e.clientX - offset.x, maxLeft)), h = banner.offsetHeight;
      // para cima e para baixo, só dentro da área da cena (acima das barras e, no celular, dos
      // botões da vista e da caneta que ficam embaixo dele)
      const F = faixaDoLetreiro(x, x + banner.offsetWidth);
      const maxTop = baseDoLetreiro(F, h) - h - 4;
      banner.style.left = x + 'px';
      banner.style.top = Math.max(F.t + 4, Math.min(e.clientY - offset.y, maxTop)) + 'px';
    });
    function endDrag(e) {
      dragging = false;
      if (moved) banner.style.width = 'fit-content'; // solto: a largura volta a seguir o texto (até a borda)
      try { banner.releasePointerCapture(e.pointerId); } catch (err) {}
      if (moved) manterLetreiroNaTela(false);
    }
    banner.addEventListener('pointerup', endDrag);
    banner.addEventListener('pointercancel', endDrag);
    let larguraJanela = window.innerWidth;
    window.addEventListener('resize', () => {
      const mudouLargura = window.innerWidth !== larguraJanela;
      larguraJanela = window.innerWidth;
      manterLetreiroNaTela(mudouLargura);
    });
  })();

  // ---------------- Line instance list (mirrors the geometry lab's solid list) ----------------
  // Linha clicável também por teclado (Enter/Espaço).
  function makeRowActivatable(row, onActivate, label) {
    row.tabIndex = 0;
    row.setAttribute('role', 'button');
    if (label) row.setAttribute('aria-label', label);
    row.addEventListener('click', onActivate);
    row.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onActivate(); } });
  }

  function renderLineList() {
    const container = document.getElementById('lineInstanceList');
    container.innerHTML = '';
    state.linear.lines.forEach((line, idx) => {
      const row = document.createElement('div');
      const sel = line.id === state.linear.selectedId;
      row.className = 'line-instance-item' + (sel ? ' selected' : '');
      const label = document.createElement('div');
      label.className = 'line-label';
      const swatch = document.createElement('span');
      swatch.className = 'line-swatch';
      swatch.style.background = colorToHexString(line.color);
      label.appendChild(swatch);
      const txt = document.createElement('span');
      txt.textContent = `${idx + 1}. ${eqLinha(line.a, line.b)}`;
      label.appendChild(txt);
      row.appendChild(label);
      const delBtn = document.createElement('button');
      delBtn.className = 'line-del';
      delBtn.textContent = '×';
      delBtn.title = 'Remover esta reta';
      delBtn.setAttribute('aria-label', `Remover a reta ${idx + 1}`);
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.linear.lines.length <= 1) return;
        state.linear.lines = state.linear.lines.filter(l => l.id !== line.id);
        if (state.linear.selectedId === line.id) {
          state.linear.selectedId = state.linear.lines[0].id;
          syncLinePanelToSelection();
        }
        scheduleRebuild();
      });
      delBtn.addEventListener('keydown', (e) => e.stopPropagation());
      row.appendChild(delBtn);
      makeRowActivatable(row, () => {
        state.linear.selectedId = line.id;
        syncLinePanelToSelection();
        scheduleRebuild();
      }, `Selecionar a reta ${idx + 1}: ${eqLinha(line.a, line.b)}${sel ? ' (selecionada)' : ''}`);
      container.appendChild(row);
    });
  }

  // ================= Fase 4b: caixa de cada deslizante aceita qualquer número =================
  // O estado do laboratório guarda o valor REAL (o digitado, o arrastado ou o do deslizante); o
  // deslizante só mostra o valor mais próximo dentro do intervalo dele (encosta na ponta quando o
  // valor está fora) e a caixa mostra o valor real. Cada deslizante tem um "campo" em CAMPOS:
  //   aplicar(v)  muda o estado (e pede a reconstrução);
  //   validar(v)  texto do aviso quando o número não serve (aí nada muda e a caixa fica marcada);
  //   aviso()     aviso que vem do estado já aplicado (ex.: a = 0 na parábola): { msg, marca };
  //   casas       casas decimais guardadas (o resto é arredondado).
  const CAMPOS = {};
  const MSG_NAO_NUMERO = 'Isso não é um número. Digite, por exemplo, 2,5 ou −3.';
  const MSG_LIMITE = 'Use um número entre −1.000.000 e 1.000.000: acima disso as contas do laboratório perdem algarismos no computador.';
  function campoCaixa(sliderId) {
    const slider = document.getElementById(sliderId);
    const row = slider ? slider.closest('.row') : null;
    return row ? row.querySelector('input.slider-typein') : null;
  }
  function campoAvisoEl(sliderId) { return document.getElementById(sliderId + 'Aviso'); }
  function mostrarAvisoCampo(sliderId, msg, tipo) {
    const box = campoCaixa(sliderId), el = campoAvisoEl(sliderId);
    const chave = (tipo || '') + '|' + (msg || '');
    if (el && el.dataset.chave === chave) return; // nada mudou (chamado a cada reconstrução)
    if (el) el.dataset.chave = chave;
    const marca = tipo === 'invalido' || tipo === 'aviso';
    if (box) {
      box.classList.toggle('invalido', tipo === 'invalido');
      box.classList.toggle('com-aviso', tipo === 'aviso');
      if (marca) box.setAttribute('aria-invalid', 'true'); else box.setAttribute('aria-invalid', 'false');
    }
    if (el) {
      el.textContent = msg ? (tipo === 'nota' ? 'ℹ ' : '⚠ ') + msg : '';
      el.classList.toggle('hidden', !msg);
      el.classList.toggle('nota', tipo === 'nota');
    }
  }
  // Valor real na caixa, deslizante na ponta mais próxima, rótulo com o valor real.
  function mostrarCampo(sliderId, value) {
    const slider = document.getElementById(sliderId);
    const c = CAMPOS[sliderId] || {};
    const casas = c.casas === undefined ? 6 : c.casas;
    if (slider) slider.value = String(THREE.MathUtils.clamp(value, parseFloat(slider.min), parseFloat(slider.max)));
    const val = c.valId ? document.getElementById(c.valId) : null;
    if (val) val.textContent = fmtE(value, casas);
    const box = campoCaixa(sliderId);
    if (box) { box.value = fmtE(value, casas); box.dataset.invalido = ''; }
  }
  // Aplica um valor vindo do deslizante, da caixa, de uma alça arrastada ou do modo aula.
  function aplicarCampo(sliderId, v) {
    const c = CAMPOS[sliderId];
    v = Lab.arred(v, c.casas === undefined ? 6 : c.casas);
    if (Object.is(v, -0)) v = 0;
    c.aplicar(v);
    mostrarCampo(sliderId, v);
    atualizarAvisosCampos();
    scheduleRebuild();
  }
  // Avisos que vêm do estado (chamado a cada reconstrução). Caixa com texto inválido digitado
  // continua marcada até o aluno digitar um número que sirva ou mexer no deslizante.
  function atualizarAvisosCampos() {
    Object.keys(CAMPOS).forEach(id => {
      const box = campoCaixa(id);
      if (box && box.dataset.invalido === '1') return;
      const av = CAMPOS[id].aviso ? CAMPOS[id].aviso() : null;
      if (!av) mostrarAvisoCampo(id, '', null);
      else mostrarAvisoCampo(id, av.msg, av.marca === false ? 'nota' : 'aviso');
    });
  }
  // Põe o valor no deslizante + caixa + rótulo, sem disparar eventos.
  function setSliderShown(sliderId, valId, value) {
    mostrarCampo(sliderId, value);
    atualizarAvisosCampos();
  }

  function syncLinePanelToSelection() {
    const line = getSelectedLine();
    setSliderShown('lineASlider', 'lineAVal', line.a, 1);
    setSliderShown('lineBSlider', 'lineBVal', line.b, 1);
    document.getElementById('toggleLineShow').checked = line.show;
    document.getElementById('toggleLineLabel').checked = line.showLabel;
    document.getElementById('toggleLineHandles').checked = line.showHandles;
  }

  // ---------------- Points list + verification ----------------
  // Caixas de coordenada aceitam vírgula ou ponto ("2,5" ou "2.5") e qualquer número até
  // 1.000.000 em valor absoluto (Fase 4b: fora do alcance, a janela dos eixos se amplia).
  function makeCoordInput(value, ariaLabel, onChange) {
    const inp = document.createElement('input');
    inp.type = 'text'; inp.inputMode = 'decimal'; inp.className = 'pt-coord';
    inp.value = fmtE(value, 6);
    inp.setAttribute('aria-label', ariaLabel);
    inp.addEventListener('change', () => {
      const v = lerNumero(inp.value);
      if (isNaN(v) || Math.abs(v) > LIMITE) { inp.value = fmtE(value, 6); return; }
      onChange(Lab.arred(v, 6));
    });
    return inp;
  }

  function renderPointListGeneric(containerId, points, onDelete) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    if (!points.length) {
      const empty = document.createElement('div');
      empty.style.cssText = 'font-size:12px;color:var(--ink-soft);padding:4px 2px;';
      empty.textContent = 'Nenhum ponto ainda.';
      container.appendChild(empty);
      return;
    }
    points.forEach((pt, idx) => {
      const row = document.createElement('div');
      row.className = 'point-item';
      const labX = document.createElement('span'); labX.className = 'pt-label'; labX.textContent = 'x=';
      const inX = makeCoordInput(pt.x, `x do ponto ${idx + 1}`, v => { pt.x = v; scheduleRebuild(); });
      const labY = document.createElement('span'); labY.className = 'pt-label'; labY.textContent = 'y=';
      const inY = makeCoordInput(pt.z, `y do ponto ${idx + 1}`, v => { pt.z = v; scheduleRebuild(); });
      const delBtn = document.createElement('button');
      delBtn.className = 'pt-del'; delBtn.textContent = '×'; delBtn.title = 'Remover ponto';
      delBtn.setAttribute('aria-label', `Remover o ponto ${idx + 1}`);
      delBtn.addEventListener('click', () => { onDelete(pt); scheduleRebuild(); });
      row.appendChild(labX); row.appendChild(inX);
      row.appendChild(labY); row.appendChild(inY);
      row.appendChild(delBtn);
      container.appendChild(row);
    });
  }
  function renderPointList() {
    renderPointListGeneric('pointList', state.linear.points, pt => { state.linear.points = state.linear.points.filter(p => p.id !== pt.id); });
  }

  function renderPointVerification() {
    const el = document.getElementById('pointVerifyList');
    if (!state.linear.points.length) {
      el.innerHTML = 'Nenhum ponto adicionado ainda.';
      return;
    }
    const lines = state.linear.lines.filter(l => l.show);
    let html = '';
    state.linear.points.forEach(pt => {
      lines.forEach(line => {
        const belongs = pointBelongsToLine(pt, line);
        const colorHex = colorToHexString(line.color);
        const expected = line.a * pt.x + line.b;
        html += `<div class="point-verify-line">
          <span class="point-verify-icon ${belongs ? 'yes' : 'no'}">${belongs ? '✓' : '✗'}</span>
          <span>Ponto ${Lab.ponto(pt.x, pt.z, 6)} ${belongs ? 'pertence' : 'não pertence'} à reta
          <b style="color:${colorHex};">${eqLinha(line.a, line.b)}</b>
          ${belongs ? '' : ` — nessa reta, x = ${fmtE(pt.x, 6)} dá y = ${aprox(expected, 4)}`}</span>
        </div>`;
      });
    });
    el.innerHTML = html;
  }

  function renderIntersectionList() {
    const el = document.getElementById('intersectionList');
    const visible = state.linear.lines.filter(l => l.show);
    if (visible.length < 2) { el.textContent = 'Adicione 2 ou mais retas para ver onde elas se cruzam.'; return; }
    const num = l => state.linear.lines.indexOf(l) + 1;
    let html = '';
    for (let i = 0; i < visible.length; i++) {
      for (let j = i + 1; j < visible.length; j++) {
        const l1 = visible[i], l2 = visible[j];
        const c = classifyPair(l1, l2);
        const nome = `Retas ${num(l1)} e ${num(l2)}`;
        if (c.kind === 'concorrentes') {
          const fora = Math.abs(c.x) > janela.W * (1 + 1e-9) || Math.abs(c.y) > janela.W * (1 + 1e-9);
          html += `<div class="point-verify-line"><span class="point-verify-icon yes">✓</span>
            <span>${nome}: <b>concorrentes</b> — se cruzam em <b style="color:var(--yellow);">${pontoAprox(c.x, c.y, 2)}</b>
            (o sistema tem 1 solução)${fora ? ' — o encontro fica fora da área visível dos eixos' : ''}.</span></div>`;
        } else if (c.kind === 'paralelas') {
          html += `<div class="point-verify-line"><span class="point-verify-icon no">∥</span>
            <span>${nome}: <b>paralelas distintas</b> — mesma inclinação (a = ${fmtE(l1.a, 6)}) e b diferente: nunca se cruzam (o sistema não tem solução).</span></div>`;
        } else {
          html += `<div class="point-verify-line"><span class="point-verify-icon yes">≡</span>
            <span>${nome}: <b>coincidentes</b> — são a mesma reta ${eqLinha(l1.a, l1.b)}: têm infinitos pontos em comum (o sistema tem infinitas soluções).</span></div>`;
        }
      }
    }
    el.innerHTML = html;
  }

  // ---------------- Quadratic: stats, list, points (mirrors the linear tab exactly) ----------------
  function updateQuadStatsPanel() {
    const p = getSelectedParabola();
    const { a, b, c } = p;
    document.getElementById('quadStatEquation').textContent = eqQuad(a, b, c);
    document.getElementById('quadStatA').textContent = fmtE(a, 6);
    document.getElementById('quadStatB').textContent = fmtE(b, 6);
    document.getElementById('quadStatC').textContent = fmtE(c, 6);
    const roots = computeRoots(p);
    const isLinear = Math.abs(a) < 1e-12;
    if (isLinear) {
      document.getElementById('quadStatVertex').textContent = '— (a = 0: não há vértice)';
      document.getElementById('quadStatDelta').textContent = '— (só existe quando a ≠ 0)';
      let rootsTxt;
      if (Math.abs(b) < 1e-12) rootsTxt = Math.abs(c) < 1e-12 ? 'todo x (y = 0 é o próprio eixo x)' : 'nenhuma (reta horizontal fora do eixo x)';
      else rootsTxt = 'x = ' + aprox(roots[0], 2);
      document.getElementById('quadStatRoots').textContent = rootsTxt;
      document.getElementById('quadFormulaBox').innerHTML =
        `y = a·x² + b·x + c<br>${eqQuad(a, b, c)}<br><br>` +
        `<b style="color:#ff8a65;">Com a = 0, não é equação (nem função) do 2º grau:</b> sobra ${eqLinha(b, c)}, e o gráfico é uma reta, não uma parábola. Mova o coeficiente a para longe de 0.`;
      updateShapeNameBanner(eqQuad(a, b, c) + ' — com a = 0 não é do 2º grau');
      return;
    }
    const { h, k } = parabolaVertex(p);
    document.getElementById('quadStatVertex').textContent = pontoAprox(h, k, 2);
    const delta = b * b - 4 * a * c;
    document.getElementById('quadStatDelta').textContent = aprox(delta, 3);
    document.getElementById('quadStatRoots').textContent = roots.length
      ? roots.map(r => 'x = ' + aprox(r, 2)).join('  ou  ')
      : 'nenhuma raiz real (Δ < 0)';

    let behaviorHTML = a > 0
      ? '<b style="color:#3ecf8e;">a &gt; 0 — concavidade para cima (parábola em "U").</b>'
      : '<b style="color:#ff8f87;">a &lt; 0 — concavidade para baixo (parábola em "∩").</b>';
    let deltaHTML = delta > 1e-9
      ? '<span style="color:#3ecf8e;">Δ &gt; 0 — duas raízes reais distintas.</span>'
      : (Math.abs(delta) <= 1e-9 ? '<span style="color:#ffc72c;">Δ = 0 — uma raiz real (dupla).</span>' : '<span style="color:#ff8f87;">Δ &lt; 0 — nenhuma raiz real.</span>');
    document.getElementById('quadFormulaBox').innerHTML =
      `y = a·x² + b·x + c<br>${eqQuad(a, b, c)}<br><br>${behaviorHTML}<br>${deltaHTML}`;

    updateShapeNameBanner(eqQuad(a, b, c) + (state.quad.parabolas.length > 1 ? ` (${state.quad.parabolas.length} parábolas na cena)` : ''));
  }

  function renderParabolaList() {
    const container = document.getElementById('parabolaInstanceList');
    container.innerHTML = '';
    state.quad.parabolas.forEach((p, idx) => {
      const row = document.createElement('div');
      const sel = p.id === state.quad.selectedId;
      row.className = 'line-instance-item' + (sel ? ' selected' : '');
      const label = document.createElement('div');
      label.className = 'line-label';
      const swatch = document.createElement('span');
      swatch.className = 'line-swatch';
      swatch.style.background = colorToHexString(p.color);
      label.appendChild(swatch);
      const txt = document.createElement('span');
      txt.textContent = `${idx + 1}. ${eqQuad(p.a, p.b, p.c)}`;
      label.appendChild(txt);
      row.appendChild(label);
      const delBtn = document.createElement('button');
      delBtn.className = 'line-del';
      delBtn.textContent = '×';
      delBtn.title = 'Remover esta parábola';
      delBtn.setAttribute('aria-label', `Remover a parábola ${idx + 1}`);
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.quad.parabolas.length <= 1) return;
        state.quad.parabolas = state.quad.parabolas.filter(x => x.id !== p.id);
        if (state.quad.selectedId === p.id) {
          state.quad.selectedId = state.quad.parabolas[0].id;
          syncQuadPanelToSelection();
        }
        scheduleRebuild();
      });
      delBtn.addEventListener('keydown', (e) => e.stopPropagation());
      row.appendChild(delBtn);
      makeRowActivatable(row, () => {
        state.quad.selectedId = p.id;
        syncQuadPanelToSelection();
        scheduleRebuild();
      }, `Selecionar a parábola ${idx + 1}: ${eqQuad(p.a, p.b, p.c)}${sel ? ' (selecionada)' : ''}`);
      container.appendChild(row);
    });
  }

  function syncQuadPanelToSelection() {
    const p = getSelectedParabola();
    setSliderShown('quadASlider', 'quadAVal', p.a, 1);
    setSliderShown('quadBSlider', 'quadBVal', p.b, 1);
    setSliderShown('quadCSlider', 'quadCVal', p.c, 1);
    document.getElementById('toggleQuadShow').checked = p.show;
    document.getElementById('toggleQuadLabel').checked = p.showLabel;
    document.getElementById('toggleQuadHandles').checked = p.showHandles;
    document.getElementById('toggleQuadVertex').checked = p.showVertex;
    document.getElementById('toggleQuadRoots').checked = p.showRoots;
  }

  function renderQuadPointList() {
    renderPointListGeneric('quadPointList', state.quad.points, pt => { state.quad.points = state.quad.points.filter(p => p.id !== pt.id); });
  }

  function renderQuadPointVerification() {
    const el = document.getElementById('quadPointVerifyList');
    if (!state.quad.points.length) {
      el.innerHTML = 'Nenhum ponto adicionado ainda.';
      return;
    }
    const parabolas = state.quad.parabolas.filter(p => p.show);
    let html = '';
    state.quad.points.forEach(pt => {
      parabolas.forEach(p => {
        const belongs = pointBelongsToParabola(pt, p);
        const colorHex = colorToHexString(p.color);
        const expected = p.a * pt.x * pt.x + p.b * pt.x + p.c;
        html += `<div class="point-verify-line">
          <span class="point-verify-icon ${belongs ? 'yes' : 'no'}">${belongs ? '✓' : '✗'}</span>
          <span>Ponto ${Lab.ponto(pt.x, pt.z, 6)} ${belongs ? 'pertence' : 'não pertence'} à ${Math.abs(p.a) < 1e-12 ? 'curva' : 'parábola'}
          <b style="color:${colorHex};">${eqQuad(p.a, p.b, p.c)}</b>
          ${belongs ? '' : ` — nessa curva, x = ${fmtE(pt.x, 6)} dá y = ${aprox(expected, 4)}`}</span>
        </div>`;
      });
    });
    el.innerHTML = html;
  }


  // ---------------- Wire up: line type controls ----------------
  document.getElementById('addLineBtn').addEventListener('click', () => {
    const id = state.linear.nextId++;
    const line = makeLine(id, (Math.random() * 4 - 2), (Math.random() * 6 - 3));
    line.a = Lab.arred(Math.round(line.a * 10) / 10, 1);
    line.b = Math.round(line.b * 2) / 2;
    state.linear.lines.push(line);
    state.linear.selectedId = id;
    syncLinePanelToSelection();
    scheduleRebuild();
  });

  // Qualquer número de −1.000.000 a 1.000.000 (até 6 casas); a = 0 é a reta horizontal.
  function limiteGeral(v) { return Math.abs(v) > LIMITE ? MSG_LIMITE : null; }
  CAMPOS.lineASlider = { valId: 'lineAVal', validar: limiteGeral, aplicar: v => { getSelectedLine().a = v; } };
  CAMPOS.lineBSlider = { valId: 'lineBVal', validar: limiteGeral, aplicar: v => { getSelectedLine().b = v; } };

  document.getElementById('toggleLineShow').addEventListener('change', (e) => { getSelectedLine().show = e.target.checked; scheduleRebuild(); });
  document.getElementById('toggleLineLabel').addEventListener('change', (e) => { getSelectedLine().showLabel = e.target.checked; scheduleRebuild(); });
  document.getElementById('toggleLineHandles').addEventListener('change', (e) => { getSelectedLine().showHandles = e.target.checked; scheduleRebuild(); });

  document.getElementById('addPointBtn').addEventListener('click', () => {
    const id = state.linear.nextPointId++;
    const R = janela.W, q = 2 * passoPonto(); // inteiros na janela de sempre
    // sorteia fora das retas: um ponto em cima de uma alça da reta disputaria o arrasto com ela
    const sorteio = () => ({ x: snapStep(Math.random() * R - R / 2, q), z: snapStep(Math.random() * R - R / 2, q) });
    const naReta = c => state.linear.lines.some(l => Math.abs(c.z - (l.a * c.x + l.b)) < q / 2);
    let c = sorteio();
    for (let i = 0; i < 40 && naReta(c); i++) c = sorteio();
    state.linear.points.push({ id, x: c.x, z: c.z });
    scheduleRebuild();
  });

  // ---------------- Wire up: parabola (2nd degree) controls ----------------
  document.getElementById('addParabolaBtn').addEventListener('click', () => {
    const id = state.quad.nextId++;
    const parab = makeParabola(id, (Math.random() > 0.5 ? 1 : -1) * (0.5 + Math.random() * 1.5), Math.round(Math.random() * 6 - 3), Math.round(Math.random() * 6 - 3));
    parab.a = Lab.arred(Math.round(parab.a * 10) / 10, 1);
    state.quad.parabolas.push(parab);
    state.quad.selectedId = id;
    syncQuadPanelToSelection();
    scheduleRebuild();
  });

  // a = 0 é aceito e tratado à parte (o gráfico vira reta e a tela avisa): a caixa fica marcada.
  CAMPOS.quadASlider = { valId: 'quadAVal', validar: limiteGeral, aplicar: v => { getSelectedParabola().a = v; },
    aviso: () => {
      const p = getSelectedParabola();
      return Math.abs(p.a) < 1e-12 ? { msg: `Com a = 0 não é função do 2º grau: sobra ${eqLinha(p.b, p.c)}, e o gráfico é uma reta, não uma parábola.` } : null;
    } };
  CAMPOS.quadBSlider = { valId: 'quadBVal', validar: limiteGeral, aplicar: v => { getSelectedParabola().b = v; } };
  CAMPOS.quadCSlider = { valId: 'quadCVal', validar: limiteGeral, aplicar: v => { getSelectedParabola().c = v; } };

  document.getElementById('toggleQuadShow').addEventListener('change', (e) => { getSelectedParabola().show = e.target.checked; scheduleRebuild(); });
  document.getElementById('toggleQuadLabel').addEventListener('change', (e) => { getSelectedParabola().showLabel = e.target.checked; scheduleRebuild(); });
  document.getElementById('toggleQuadHandles').addEventListener('change', (e) => { getSelectedParabola().showHandles = e.target.checked; scheduleRebuild(); });
  document.getElementById('toggleQuadVertex').addEventListener('change', (e) => { getSelectedParabola().showVertex = e.target.checked; scheduleRebuild(); });
  document.getElementById('toggleQuadRoots').addEventListener('change', (e) => { getSelectedParabola().showRoots = e.target.checked; scheduleRebuild(); });

  document.getElementById('addQuadPointBtn').addEventListener('click', () => {
    const id = state.quad.nextPointId++;
    const R = janela.W, q = 2 * passoPonto();
    state.quad.points.push({ id, x: snapStep(Math.random() * R - R / 2, q), z: snapStep(Math.random() * R - R / 2, q) });
    scheduleRebuild();
  });

  // ---------------- Wire up: Expressões Algébricas ----------------
  document.querySelectorAll('.expr-type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.expr.mode = btn.dataset.type;
      document.querySelectorAll('.expr-type-btn').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      document.getElementById('exprParamsValor').classList.toggle('hidden', btn.dataset.type !== 'valor');
      document.getElementById('exprParamsFatoracao').classList.toggle('hidden', btn.dataset.type !== 'fatoracao');
      document.getElementById('exprParamsNotaveis').classList.toggle('hidden', btn.dataset.type !== 'notaveis');
      document.getElementById('exprStatsValor').classList.toggle('hidden', btn.dataset.type !== 'valor');
      document.getElementById('exprStatsFatoracao').classList.toggle('hidden', btn.dataset.type !== 'fatoracao');
      document.getElementById('exprStatsNotaveis').classList.toggle('hidden', btn.dataset.type !== 'notaveis');
      updateHint();
      scheduleReframe();
    });
  });

  // Valor numérico: qualquer número; só recusa quando um termo passaria de 1 quatrilhão (aí o
  // computador já não guarda todos os algarismos e a conta mostrada deixaria de ser exata).
  const VALOR_TETO = 1e15;
  function validarValor(key) {
    return v => {
      if (Math.abs(v) > LIMITE) return MSG_LIMITE;
      const t = Object.assign({}, state.expr.valor, { [key]: v });
      const r = valorTermos(t.a, t.b, t.c, t.x);
      const grande = [['a·x²', r.t1], ['b·x', r.t2], ['o total', r.total]].find(([, val]) => Math.abs(val) > VALOR_TETO);
      return grande ? `Com esse valor, ${grande[0]} passaria de 1 quatrilhão (1.000.000.000.000.000): o computador já não guarda todos os algarismos. Use números menores.` : null;
    };
  }
  ['a', 'b', 'c', 'x'].forEach(k => {
    CAMPOS['valor' + k.toUpperCase() + 'Slider'] = { valId: 'valor' + k.toUpperCase() + 'Val', validar: validarValor(k), aplicar: v => { state.expr.valor[k] = v; } };
  });

  // Changing b or c redefines the whole puzzle, so any half-solved arrangement is scattered fresh.
  // Fatoração com peças: b e c inteiros (p e q são procurados entre os inteiros), até 1.000.000
  // em valor absoluto (Δ = b² − 4c continua exato e a busca dos divisores de c, até √|c|, é rápida).
  function validarFat(nome) {
    return v => {
      if (!Number.isInteger(v)) return `Aqui ${nome} é um número inteiro: as peças e a procura de p e q usam inteiros. Digite, por exemplo, 5 ou −3.`;
      return Math.abs(v) > LIMITE ? MSG_LIMITE : null;
    };
  }
  function avisoFat(comTexto) {
    const { b, c } = state.expr.fatoracao;
    const an = analisarTrinomio(b, c);
    let msg = null;
    if (an.tipo === 'sem-raiz') msg = `Δ = b² − 4c = ${fmtE(an.delta)} é negativo: ${trinomio(b, c)} não se escreve como (x + p)(x + q) com números reais.`;
    else if (an.tipo === 'irracional') msg = `Δ = b² − 4c = ${fmtE(an.delta)} não é quadrado perfeito: as raízes não são inteiras, então não dá para montar com blocos.`;
    else if (Math.abs(an.p) > FAT_MAX || Math.abs(an.q) > FAT_MAX) msg = `p = ${fmtE(an.p)} e q = ${fmtE(an.q)}: acima de ${FAT_MAX} as peças não cabem legíveis na mesa. Mostro a fatoração ${formaFatorada(an.p, an.q)} sem as peças.`;
    return msg ? { msg: comTexto ? msg : '' } : null;
  }
  CAMPOS.fatBSlider = { valId: 'fatBVal', casas: 0, validar: validarFat('b'), aplicar: v => { state.expr.fatoracao.b = v; state.expr.fatoracao.pieces = null; }, aviso: () => avisoFat(false) };
  CAMPOS.fatCSlider = { valId: 'fatCVal', casas: 0, validar: validarFat('c'), aplicar: v => { state.expr.fatoracao.c = v; state.expr.fatoracao.pieces = null; }, aviso: () => avisoFat(true) };
  document.getElementById('fatShuffleBtn').addEventListener('click', () => {
    state.expr.fatoracao.pieces = null;
    scheduleRebuild();
  });
  document.getElementById('fatSolveBtn').addEventListener('click', () => {
    flushRebuild();
    if (state.expr.fatoracao.pieces) solvePieces(state.expr.fatoracao.pieces);
    scheduleRebuild();
  });
  // Sorteia p e q inteiros (|p|, |q| ≤ 6, não os dois nulos) com b = p + q e c = p·q dentro
  // dos limites dos controles: o trinômio sempre fatora e sempre cabe em blocos.
  function sortearTrinomioFatoravel(rand) {
    rand = rand || Math.random;
    const { b: b0, c: c0 } = state.expr.fatoracao;
    const opcoes = [];
    for (let p = -6; p <= 6; p++) for (let q = p; q <= 6; q++) {
      if (p === 0 && q === 0) continue;
      const b = p + q, c = p * q;
      if (Math.abs(b) > 12 || Math.abs(c) > 20) continue;
      if (b === b0 && c === c0) continue;
      opcoes.push({ b, c });
    }
    return opcoes[Math.floor(rand() * opcoes.length)];
  }
  document.getElementById('fatGerarBtn').addEventListener('click', () => {
    const { b, c } = sortearTrinomioFatoravel();
    state.expr.fatoracao.b = b; state.expr.fatoracao.c = c;
    setSliderShown('fatBSlider', 'fatBVal', b, 0);
    setSliderShown('fatCSlider', 'fatCVal', c, 0);
    state.expr.fatoracao.pieces = null;
    scheduleRebuild();
  });

  // ---------------- Wire up: Produtos Notáveis ----------------
  document.querySelectorAll('.notavel-type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.expr.notaveis.mode = btn.dataset.type;
      document.querySelectorAll('.notavel-type-btn').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      updateHint();
      scheduleReframe();
    });
  });
  // Produtos notáveis: a e b são medidas de lados (maiores que 0, decimais valem), até 10.000
  // ((a + b)³ fica abaixo de 8 trilhões: as contas mostradas continuam exatas).
  const NOTAVEL_MAX = 10000;
  function validarNotavel(nome) {
    return v => {
      if (v <= 0) return `${nome} é a medida de um lado: tem de ser maior que 0.`;
      return v > NOTAVEL_MAX ? `Use até 10.000: acima disso os cubos passam de trilhões e as contas perdem algarismos no computador.` : null;
    };
  }
  function avisoNotavel(comTexto) {
    const { a, b, mode } = state.expr.notaveis, def = NOTAVEL_DEFS[mode];
    let msg = null;
    if (def.needsDiff && a <= b) msg = `Em ${def.expr}, a tem de ser maior que b: senão a − b não é uma medida positiva.`;
    else {
      const menor = def.needsDiff ? Math.min(b, a - b) : Math.min(a, b);
      if (menor / Math.max(a, b) < 1 / 50) msg = `${def.needsDiff && a - b < b ? 'a − b' : (a < b ? 'a' : 'b')} é muito pequeno perto do outro lado: essas peças ficam finas demais para ver. As contas continuam certas.`;
    }
    return msg ? { msg: comTexto ? msg : '' } : null;
  }
  CAMPOS.notavelASlider = { valId: 'notavelAVal', validar: validarNotavel('a'), aplicar: v => { state.expr.notaveis.a = v; state.expr.notaveis.pieces = {}; }, aviso: () => avisoNotavel(false) };
  CAMPOS.notavelBSlider = { valId: 'notavelBVal', validar: validarNotavel('b'), aplicar: v => { state.expr.notaveis.b = v; state.expr.notaveis.pieces = {}; }, aviso: () => avisoNotavel(true) };
  document.getElementById('notavelShuffleBtn').addEventListener('click', () => {
    state.expr.notaveis.pieces[state.expr.notaveis.mode] = null;
    scheduleRebuild();
  });
  document.getElementById('notavelSolveBtn').addEventListener('click', () => {
    flushRebuild();
    const pieces = state.expr.notaveis.pieces[state.expr.notaveis.mode];
    if (pieces) solvePieces(pieces);
    scheduleRebuild();
  });

  // ---------------- Wire up: Proporcionalidade ----------------
  document.querySelectorAll('.prop-type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.prop.mode = btn.dataset.type;
      propLimparCaixas();
      if (btn.dataset.type === 'direta') state.prop.direta.objects.forEach(o => { o.displayHeight = o.height; }); // no animation on tab switch
      if (btn.dataset.type === 'inversa' && state.prop.sit.inversa === 'piscina') inversaReset();
      if (btn.dataset.type === 'tipo' && !state.prop.tipo.dados) propTipoSortear(PROP_TIPO_FONTES[0]);
      Object.assign(state.prop.anim, { rodando: false, ult: 0 }); // Fase 8b: trocar de tipo pausa a animação (a conta fica onde estava)
      syncPropUI();
      updateHint();
      scheduleReframe();
    });
  });
  // ---- Fase 8b: situações (Direta e Nem uma nem outra) e "Que tipo é?" ----
  // Mostra os grupos do painel e dos Resultados do tipo de agora; refaz os botões das situações e dos exemplos e as caixas.
  function syncPropUI() {
    const P = state.prop, m = P.mode, piscina = m === 'inversa' && P.sit.inversa === 'piscina';
    // (8c: a piscina em 3D é o extra das inversas, como as Sombras nas diretas: o painel dela no lugar das caixas)
    const sombra = (m === 'direta' && P.sit.direta === 'sombra') || piscina;
    document.querySelectorAll('.prop-type-btn').forEach(b => { const on = b.dataset.type === m; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    document.getElementById('propParamsSit').classList.toggle('hidden', !(m === 'direta' || m === 'nenhuma' || m === 'inversa'));
    document.getElementById('propParamsTipo').classList.toggle('hidden', m !== 'tipo');
    document.getElementById('propParamsDireta').classList.toggle('hidden', !(m === 'direta' && P.sit.direta === 'sombra'));
    document.getElementById('propParamsInversa').classList.toggle('hidden', !piscina);
    document.getElementById('propStatsSit').classList.toggle('hidden', !(m === 'nenhuma' || ((m === 'direta' || m === 'inversa') && !sombra)));
    document.getElementById('propStatsTipo').classList.toggle('hidden', m !== 'tipo');
    document.getElementById('propStatsDireta').classList.toggle('hidden', !(m === 'direta' && P.sit.direta === 'sombra'));
    document.getElementById('propStatsInversa').classList.toggle('hidden', !piscina);
    document.getElementById('propQuadro').classList.toggle('hidden', !(state.mode === 'prop' && propEhFig()));
    if (!(state.mode === 'prop' && propEhFig())) pcMostrar(false); // Fase 8b2
    if (m !== 'direta' && m !== 'nenhuma' && m !== 'inversa') return;
    // situações
    const lista = m === 'nenhuma' ? PROP_NEM : m === 'inversa' ? PROP_INV : PROP_DIRETAS, atual = propSitAtual();
    const box = document.getElementById('propSitBtns');
    if (box.dataset.modo !== m) {
      box.textContent = '';
      lista.forEach(id => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'ctrl-btn prop-sit-btn'; b.setAttribute('data-sit', id);
        b.textContent = (PROP_ICONE[id] || '') + ' ' + PROP_SITS[id].nome;
        b.addEventListener('click', () => propEscolherSit(id));
        box.appendChild(b);
      });
      box.dataset.modo = m;
    }
    box.querySelectorAll('.prop-sit-btn').forEach(b => { const on = b.getAttribute('data-sit') === atual; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    const def = PROP_SITS[atual];
    ['propExBox', 'propRefBox'].forEach(id => document.getElementById(id).classList.toggle('hidden', sombra));
    document.querySelectorAll('.prop-perg-btn, .prop-anim-btns').forEach(e => e.classList.toggle('hidden', sombra));
    const pq = document.getElementById('propQ').closest('.row');
    pq.classList.toggle('hidden', sombra);
    const notas = document.querySelectorAll('#propParamsSit .prop-nota');
    notas.forEach((n, i) => { if (i >= 2) n.classList.toggle('hidden', sombra); });
    if (sombra) return;
    // exemplos
    const ex = propExAtual(atual), exBox = document.getElementById('propExBtns');
    document.getElementById('propExBox').classList.toggle('hidden', def.exemplos.length < 2);
    if (exBox.dataset.sit !== atual) {
      exBox.textContent = '';
      def.exemplos.forEach(e => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'ctrl-btn prop-ex-btn'; b.setAttribute('data-ex', e.id); b.textContent = e.titulo;
        b.addEventListener('click', () => propEscolherEx(atual, e.id));
        exBox.appendChild(b);
      });
      exBox.dataset.sit = atual;
    }
    exBox.querySelectorAll('.prop-ex-btn').forEach(b => { const on = b.getAttribute('data-ex') === ex.id; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    // caixas
    const v = propVal(atual, ex), X = ex.x, Y = ex.y;
    document.getElementById('propRefTitulo').textContent = def.nem ? 'Como se cobra:' : 'Referência (o que a situação já diz):';
    document.getElementById('propX1Rot').textContent = def.nem ? ex.rotB : `${X.p} (x)`;
    document.getElementById('propY1Rot').textContent = def.nem ? ex.rotA : `${Y.dinheiro ? 'preço (R$)' : Y.p} (y)`;
    propCaixa('propX1', def.nem ? v.b : v.x1);
    propCaixa('propY1', def.nem ? v.a : v.y1);
    document.getElementById('propPergY').textContent = '? = ' + (Y.dinheiro ? 'preço (R$)' : Y.p);
    document.getElementById('propPergX').textContent = '? = ' + X.p;
    document.querySelectorAll('.prop-perg-btn').forEach(b => { const on = b.dataset.perg === v.perg; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    const quant = u => (u.fem || PROP_FEM.test(u.p) ? 'quantas ' : 'quantos ') + u.p;
    document.getElementById('propQRot').textContent = v.perg === 'y' ? `com ${quant(X)} (x)?` : `para ${Y.dinheiro ? 'quantos reais' : quant(Y)} (y)?`;
    propCaixa('propQ', v.q);
    propAvisosCaixas();
  }
  function propCaixa(id, v) {
    const el = document.getElementById(id);
    if (el && document.activeElement !== el && el.dataset.invalido !== '1') el.value = fmtE(v, 6);
  }
  function propAviso(id, msg, so) { // so: aviso que não bloqueia (borda tracejada amarela)
    const el = document.getElementById(id), av = document.getElementById(id + 'Aviso');
    if (!el || !av) return;
    el.classList.toggle('invalido', !!msg && !so);
    el.classList.toggle('com-aviso', !!msg && !!so);
    el.setAttribute('aria-invalid', msg && !so ? 'true' : 'false');
    el.dataset.invalido = msg && !so ? '1' : '';
    av.textContent = msg ? '⚠ ' + msg : '';
    av.classList.toggle('hidden', !msg);
  }
  // Avisos que não bloqueiam (valor que a conta aceita, mas que pede atenção): decimais de coisas que se contam.
  function propAvisosCaixas() {
    const sit = propSitAtual(), def = PROP_SITS[sit];
    if (!def || sit === 'sombra' || sit === 'piscina') return;
    const ex = propExAtual(sit), v = propVal(sit, ex);
    const contaInteiro = (val, u) => u.contavel && !Number.isInteger(Lab.arred(val, 9)) ? `${propN(val)} ${u.p}? A conta vale, mas ${u.p} se contam inteiros.` : null;
    ['propX1', 'propY1', 'propQ'].forEach(id => { const el = document.getElementById(id); if (el && el.dataset.invalido === '1') return; propAviso(id, null); });
    if (def.nem) {
      if (v.b === 0) propAviso('propX1', 'Com valor fixo 0 a conta vira proporção direta (y = a · x).', true);
      if (v.perg === 'y') { const m = contaInteiro(v.q, ex.x); if (m) propAviso('propQ', m, true); }
      return;
    }
    let m = contaInteiro(v.x1, ex.x); if (m) propAviso('propX1', m, true);
    m = contaInteiro(v.y1, ex.y); if (m) propAviso('propY1', m, true);
    m = contaInteiro(v.q, v.perg === 'y' ? ex.x : ex.y); if (m) propAviso('propQ', m, true);
  }
  // Valida e aplica uma caixa (qualquer número; o que não tem sentido fica marcado e não entra na conta).
  function propLerCaixa(id) {
    const el = document.getElementById(id), sit = propSitAtual(), def = PROP_SITS[sit], ex = propExAtual(sit), v = propVal(sit, ex);
    const n = lerNumero(el.value);
    let msg = null;
    const X = ex.x, Y = ex.y;
    if (isNaN(n)) msg = MSG_NAO_NUMERO;
    else if (Math.abs(n) > LIMITE) msg = 'Use um número de até 1.000.000: acima disso as contas perdem algarismos no computador.';
    else if (def.nem) {
      if (id === 'propX1' && n < 0) msg = 'O valor fixo não pode ser negativo.';
      if (id === 'propY1' && !(n > 0)) msg = `O valor ${ex.rotA.replace(/ \(R\$\)$/, '')} tem de ser maior que 0.`;
      if (id === 'propQ' && v.perg === 'y' && !(n > 0)) msg = `Os ${X.p} têm de ser mais que 0.`;
      if (id === 'propQ' && v.perg === 'x' && !(n > v.b)) msg = `Com ${Lab.moeda(n)} não dá nem o valor fixo (${Lab.moeda(v.b)}): o preço tem de ser maior que ele.`;
    } else {
      const u = id === 'propX1' ? X : id === 'propY1' ? Y : (v.perg === 'y' ? X : Y);
      if (!(n > 0)) msg = n === 0 ? `Com 0 ${u.p} a pergunta não tem sentido: use um número maior que 0.` : `Não existe ${u.s} negativo: use um número maior que 0.`;
    }
    if (msg) { propAviso(id, msg); return; }
    el.dataset.invalido = '';
    if (def.nem) { if (id === 'propX1') v.b = n; else if (id === 'propY1') v.a = n; else v.q = n; }
    else { if (id === 'propX1') v.x1 = n; else if (id === 'propY1') v.y1 = n; else v.q = n; }
    if (def.nem && v.perg === 'x' && !(v.q > v.b)) v.q = v.b + 10 * v.a; // a pergunta antiga deixou de servir
    propNovaConta();
    syncPropUI();
  }
  // Mudou a conta (valor, pergunta, exemplo): a animação volta ao começo (o "?" esconde de novo).
  function propNovaConta() { const an = state.prop.anim; an.p = null; an.rodando = false; an.ult = 0; scheduleRebuild(); }
  // Trocar de tipo, situação ou exemplo: as 3 caixas mostram os valores do que foi escolhido (tira o foco e a marca de
  // erro do que estava sendo digitado antes; senão a caixa focada guardava o valor da outra situação).
  function propLimparCaixas() {
    ['propX1', 'propY1', 'propQ'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      if (document.activeElement === el && el.blur) el.blur();
      el.dataset.invalido = ''; propAviso(id, null);
    });
  }
  function propEscolherSit(id) {
    propLimparCaixas();
    if (state.prop.mode === 'nenhuma') state.prop.sit.nenhuma = id; else if (state.prop.mode === 'inversa') state.prop.sit.inversa = id; else state.prop.sit.direta = id;
    if (id === 'sombra') state.prop.direta.objects.forEach(o => { o.displayHeight = o.height; });
    if (id === 'piscina') inversaReset(); // (8c)
    propNovaConta();
    syncPropUI(); updateHint(); renderPraticar();
    scheduleReframe();
  }
  function propEscolherEx(sit, exId) {
    state.prop.ex[sit] = exId;
    propLimparCaixas();
    propNovaConta();
    syncPropUI();
    scheduleReframe();
  }
  function propEscolherPerg(perg) {
    const sit = propSitAtual(), ex = propExAtual(sit), v = propVal(sit, ex);
    if (v.perg === perg) return;
    const D = propAnalisar();
    // a pergunta nova usa o par da pergunta de agora (ex.: "5 bolos → ?" vira "? bolos → 20 ovos")
    if (D.valido) v.q = Lab.arred(perg === 'y' ? D.xQ : D.yQ, 6);
    v.perg = perg;
    document.getElementById('propQ').dataset.invalido = '';
    propNovaConta();
    syncPropUI();
  }
  function propDobro() {
    state.prop.dobro = !state.prop.dobro;
    scheduleRebuild();
  }
  ['propX1', 'propY1', 'propQ'].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener('change', () => propLerCaixa(id));
    el.addEventListener('keydown', e => { if (e.key === 'Enter') { propLerCaixa(id); if (el.blur) el.blur(); } });
  });
  document.querySelectorAll('.prop-perg-btn').forEach(b => b.addEventListener('click', () => propEscolherPerg(b.dataset.perg)));
  document.getElementById('propAnimarBtn').addEventListener('click', propIniciarAnim);
  document.getElementById('propFimBtn').addEventListener('click', propPularFim);
  document.getElementById('propRecomecarBtn').addEventListener('click', propRecomecar);
  document.getElementById('propDobroBtn').addEventListener('click', propDobro);
  // botões do quadro na cena: ▶ Animar / × 2; no "Que tipo é?", 🔍 Revelar / 🎲 Outra tabela
  document.getElementById('propQuadroAnimar').addEventListener('click', () => { if (state.prop.mode === 'tipo') propTipoRevelar(); else propIniciarAnim(); });
  document.getElementById('propQuadroDobro').addEventListener('click', () => { if (state.prop.mode === 'tipo') { propTipoSortear(); scheduleReframe(); } else propDobro(); });
  // "Que tipo é?"
  function propTipoRevelar() { state.prop.tipo.revelado = true; scheduleRebuild(); }
  document.querySelectorAll('.prop-tipo-esc').forEach(b => b.addEventListener('click', () => { const T = state.prop.tipo; T.escolha = T.escolha === b.dataset.esc ? null : b.dataset.esc; scheduleRebuild(); }));
  document.getElementById('propTipoRevelarBtn').addEventListener('click', propTipoRevelar);
  document.getElementById('propTipoSortearBtn').addEventListener('click', () => { propTipoSortear(); const av = document.getElementById('propTipoAviso'); av.textContent = ''; av.classList.add('hidden'); scheduleReframe(); });
  // Tabela digitada: 2 a 4 pares com x e y; as caixas vazias são ignoradas.
  function propTipoUsar() {
    const xs = [], ys = [];
    let msg = null;
    for (let i = 0; i < 4; i++) {
      const tx = document.getElementById('propTX' + i).value.trim(), ty = document.getElementById('propTY' + i).value.trim();
      if (!tx && !ty) continue;
      const x = lerNumero(tx), y = lerNumero(ty);
      if (isNaN(x) || isNaN(y)) { msg = `O ${i + 1}º par não é um par de números (x e y). Digite, por exemplo, 2 e 6.`; break; }
      if (Math.abs(x) > LIMITE || Math.abs(y) > LIMITE) { msg = 'Use números de até 1.000.000.'; break; }
      if (xs.some(v => v === x)) { msg = `O x = ${propN(x)} aparece duas vezes: numa tabela de grandezas, cada x tem um só y.`; break; }
      xs.push(x); ys.push(y);
    }
    if (!msg && xs.length < 2) msg = 'Digite pelo menos 2 pares (x e y) para comparar.';
    if (!msg && xs.some(x => x <= 0)) msg = 'Use x maior que 0 (com x = 0 não dá para fazer y ÷ x).';
    const av = document.getElementById('propTipoAviso');
    if (msg) { av.textContent = '⚠ ' + msg; av.classList.remove('hidden'); return false; }
    av.textContent = ''; av.classList.add('hidden');
    const T = state.prop.tipo;
    T.dados = { fonte: 'digitada', x: { s: 'x', p: 'x' }, y: { s: 'y', p: 'y' }, xs, ys, nome: 'Tabela digitada' };
    T.escolha = null; T.revelado = false;
    scheduleReframe();
    return true;
  }
  document.getElementById('propTipoUsarBtn').addEventListener('click', propTipoUsar);
  // Sombras (extra): uma referência digitada (poste e sombra) dá a razão exata; o sol vai para a altura certa.
  function propRefSombra() {
    const tp = document.getElementById('propRefPoste'), ts = document.getElementById('propRefSombra'), av = document.getElementById('propRefAviso');
    const vazio = !tp.value.trim() && !ts.value.trim();
    const p = lerNumero(tp.value), s = lerNumero(ts.value);
    let msg = null;
    if (!vazio) {
      if (!tp.value.trim() || !ts.value.trim()) msg = 'Digite as duas medidas: a altura do poste e a sombra dele.';
      else if (isNaN(p) || isNaN(s)) msg = MSG_NAO_NUMERO;
      else if (!(p > 0) || !(s > 0)) msg = 'A altura e a sombra têm de ser maiores que 0.';
      else if (p > LIMITE || s > LIMITE) msg = 'Use medidas de até 1.000.000 m.';
    }
    [tp, ts].forEach(el => { el.classList.toggle('invalido', !!msg); el.setAttribute('aria-invalid', msg ? 'true' : 'false'); });
    av.textContent = msg ? '⚠ ' + msg : ''; av.classList.toggle('hidden', !msg);
    if (msg) return;
    const st = state.prop.direta;
    if (vazio) { st.kRef = null; st.ref = null; }
    else { st.kRef = s / p; st.ref = { p, s }; st.sunDir = sunFromK(st.kRef, st.sunDir.az); }
    scheduleRebuild();
  }
  ['propRefPoste', 'propRefSombra'].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener('change', propRefSombra);
    el.addEventListener('keydown', e => { if (e.key === 'Enter') { propRefSombra(); if (el.blur) el.blur(); } });
  });
  // Altura do prédio: qualquer medida maior que 0 m, em metros com até 2 casas (centímetros).
  // Acima de 8 m a cena inteira encolhe para o prédio caber (ver propFator).
  CAMPOS.propDiretaXSlider = { valId: 'propDiretaXVal', casas: 2,
    validar: v => v <= 0 ? 'A altura do prédio tem de ser maior que 0 m.' : (v > LIMITE ? 'Use até 1.000.000 m: acima disso as contas perdem algarismos no computador.' : null),
    aplicar: v => { state.prop.direta.objects.find(o => o.id === 'building').height = v; }, // a figura cresce animada até v
    aviso: () => {
      const f = propFator();
      return f < 1 ? { msg: `Para caber um prédio de ${fmtE(state.prop.direta.objects.find(o => o.id === 'building').height, 2)} m, a cena foi reduzida (casas e árvores ficaram pequenas). As sombras continuam proporcionais.`, marca: false } : null;
    } };
  document.getElementById('propSunResetBtn').addEventListener('click', () => {
    limparRefSombra();
    state.prop.direta.sunDir = sunFromAngles(40, 0);
    scheduleRebuild();
  });
  // Tamanho da piscina: inteiro (torneira × minuto) maior que 0. Com k inteiro e 1 a 6 torneiras,
  // k ÷ x dá sempre um número inteiro de segundos (60 é múltiplo de 1, 2, 3, 4, 5 e 6).
  CAMPOS.propInversaKSlider = { valId: 'propInversaKVal', casas: 0,
    validar: v => {
      if (v <= 0) return 'A piscina tem de ter tamanho maior que 0.';
      if (!Number.isInteger(v)) return 'Aqui k é um número inteiro de torneira × minuto (assim o tempo dá segundos exatos). Digite, por exemplo, 12 ou 50.';
      return v > LIMITE ? MSG_LIMITE : null;
    },
    aplicar: v => { state.prop.inversa.k = v; inversaReset(); }, // the pool changed size: a half-fill from before no longer means anything
    aviso: () => {
      const st = state.prop.inversa, x = inversaOpenTaps();
      return x > 0 && st.k / x > 180 ? { msg: `Encher leva ${tempoExato(st.k / x)} da história: na tela, 1 minuto = 1 segundo, então a animação dura ${tempoTexto(st.k / x / 60)}.`, marca: false } : null;
    } };
  document.getElementById('propSimularBtn').addEventListener('click', () => {
    inversaReset();
    scheduleRebuild();
  });
  // Botões 1…6: abre exatamente n torneiras e recomeça o enchimento (mede k ÷ n).
  document.querySelectorAll('.tap-count-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const n = Number(btn.dataset.n);
      definirTorneiras(n);
    });
  });
  // Abre exatamente n torneiras (n > 6: as 6 da cena abertas e a conta com n) e recomeça.
  function definirTorneiras(n) {
    const st = state.prop.inversa;
    st.xDigitado = n > PROP_POOL.maxTaps ? n : null;
    st.taps = st.taps.map((_, i) => i < n);
    const box = document.getElementById('propInversaXInput');
    if (box) { box.value = fmtE(n, 0); box.dataset.invalido = ''; }
    atualizarAvisoTorneiras();
    inversaReset();
    scheduleRebuild();
  }
  function atualizarAvisoTorneiras(msgInvalido) {
    const box = document.getElementById('propInversaXInput'), el = document.getElementById('propInversaXAviso');
    if (!box || !el) return;
    const x = inversaOpenTaps();
    if (!msgInvalido && document.activeElement !== box) box.value = fmtE(x, 0);
    const msg = msgInvalido || (x > PROP_POOL.maxTaps ? `A piscina tem lugar para ${PROP_POOL.maxTaps} torneiras: mostro ${PROP_POOL.maxTaps} abertas; as contas valem para x = ${fmtE(x, 0)}.` : '');
    box.classList.toggle('invalido', !!msgInvalido);
    box.classList.toggle('com-aviso', !msgInvalido && !!msg);
    box.setAttribute('aria-invalid', msg ? 'true' : 'false');
    el.textContent = msg ? '⚠ ' + msg : '';
    el.classList.toggle('hidden', !msg);
  }
  // Caixa "quantas torneiras": inteiro de 0 a 1.000.000; acima de 6, a cena desenha 6 (é o que cabe
  // na borda da piscina sem uma torneira tapar a outra) e a conta usa o número digitado.
  (function ligarCaixaTorneiras() {
    const box = document.getElementById('propInversaXInput');
    if (!box) return;
    const aplicar = () => {
      const v = lerNumero(box.value);
      let msg = null;
      if (isNaN(v)) msg = MSG_NAO_NUMERO;
      else if (v < 0 || !Number.isInteger(v)) msg = 'Torneiras se contam com números inteiros: digite 0, 1, 2, 3…';
      else if (v > LIMITE) msg = 'Use até 1.000.000 torneiras.';
      if (msg) { box.dataset.invalido = '1'; atualizarAvisoTorneiras(msg); return; }
      box.dataset.invalido = '';
      definirTorneiras(v);
    };
    box.addEventListener('change', aplicar);
    box.addEventListener('keydown', (e) => { if (e.key === 'Enter') { aplicar(); box.blur(); } });
  })();
  function toggleTap(i) {
    const st = state.prop.inversa;
    if (st.xDigitado) { st.xDigitado = null; st.taps = st.taps.map(() => true); } // volta a contar as da cena
    st.taps[i] = !st.taps[i];
    // Mudar torneiras no meio do enchimento: o tempo final deixa de ser k ÷ x (a tela avisa).
    if (st.filled > 0 && !st.done) st.tapsChanged = true;
    scheduleRebuild();
  }

  // ---------------- Tabs ----------------
  const HINTS = {
    linear: 'Arraste os pontos da reta: muda a e b · arraste um ponto solto: move o ponto (anda de 0,5 em 0,5) · arraste o vazio: gira a câmera · pinça ou roda do mouse: zoom',
    quad: 'Arraste o ponto verde (vértice): move a parábola inteira · arraste o outro ponto: muda a abertura · arraste uma raiz: muda só ela · arraste o vazio: gira a câmera',
    expr: {
      valor: 'Ajuste os coeficientes e o valor de x · arraste o vazio: gira a câmera ao redor',
      fatoracao: 'Arraste cada peça até o contorno dela · toque duas vezes numa peça para girá-la · arraste o vazio: gira a câmera',
      notaveis: {
        '2d': 'Arraste cada peça até o contorno dela · toque duas vezes numa peça para girá-la · arraste o vazio: gira a câmera',
        '3d': 'Arraste cada bloco até o contorno dele (leve o dedo ou o mouse até o contorno; o de cima é a camada de cima) · toque duas vezes num bloco para girá-lo · arraste o vazio: gira a câmera',
        sqd: 'Empilhe os 2 blocos no contorno: leve o dedo ou o mouse até ele (qualquer bloco pode ir embaixo) · arraste o vazio: gira a câmera'
      }
    },
    prop: {
      sombra: 'Arraste o sol no céu · arraste o topo de uma construção para mudar a altura · arraste o vazio: gira a câmera',
      direta: 'Escolha a situação e os valores · ▶ Animar (tecla M): as casas se enchem, a tabela e o gráfico se montam · − e +: muda a pergunta · × 2: teste do dobro',
      nenhuma: 'Valor fixo + valor por unidade · ▶ Animar (tecla M) · − e +: muda a pergunta · × 2: dobrar x não dobra y',
      tipo: 'A turma decide pela tabela: direta, inversa ou nem uma nem outra · 🔍 Revelar: o teste do dobro e a constante',
      inversa: 'Escolha 1 a 6 torneiras no painel, ou toque numa torneira da cena · arraste o vazio: gira a câmera'
    },
    seq: 'Escolha a figura (ou os números) e a posição n · digite a expressão da turma e teste termo a termo · arraste o vazio: gira a câmera · pinça ou roda do mouse: zoom',
    eq: 'Digite a equação (ou escolha um problema) · ◀ Passo ▶ ou as teclas P e N: resolve linha a linha · Peças ou Gráfico · arraste o vazio: gira a câmera · pinça ou roda do mouse: zoom'
  };
  // A dica do topo acompanha a aba E o sub-modo (Direta/Inversa, Valor/Fatoração/Notáveis e o
  // tipo de produto notável): chamada em toda troca de aba ou de sub-modo.
  function hintFor() {
    let h = HINTS[state.mode];
    if (typeof h === 'object') h = h[state.mode === 'expr' ? state.expr.mode : (propEhSombra() ? 'sombra' : state.prop.mode)];
    if (typeof h === 'object') { const nm = state.expr.notaveis.mode; h = h[nm] || h[NOTAVEL_DEFS[nm].kind]; }
    return h;
  }
  function updateHint() {
    let h = hintFor();
    // janela dos eixos fora de 5 a 20: os pontos andam de outro passo (ver passoPonto)
    if (state.mode === 'linear' && !janelaPadrao()) h = h.replace('0,5 em 0,5', `${num(passoPonto())} em ${num(passoPonto())}`);
    if (view === '2d' && propEhSombra()) h = 'De cima: arraste o sol (mais longe do centro = sol mais baixo, sombras mais compridas) · compare as sombras lado a lado · arraste o vazio: move a vista · pinça ou roda do mouse: zoom';
    else if (view === '2d') h = h.replace(/arraste o vazio: gira a câmera( ao redor)?/, 'arraste o vazio: move a vista');
    document.getElementById('hintText').innerHTML = '<span class="dot"></span> ' + h;
    document.getElementById('hintMobile').textContent = h;
  }

  function setMode(mode, semEndereco) {
    state.mode = mode;
    document.querySelectorAll('.tab-btn').forEach(b => { b.classList.toggle('active', b.dataset.tab === mode); b.setAttribute('aria-pressed', b.dataset.tab === mode ? 'true' : 'false'); });
    document.querySelectorAll('.tabpanel').forEach(p => p.classList.toggle('hidden', p.dataset.tab !== mode));
    document.querySelectorAll('.statspanel').forEach(p => p.classList.toggle('hidden', p.dataset.tab !== mode));
    const subtitles = {
      linear: 'y = ax + b · retas no plano cartesiano · verificação de pontos',
      quad: 'y = ax² + bx + c · parábolas no plano cartesiano · raízes e vértice',
      expr: 'valor numérico · fatoração com blocos algébricos · produtos notáveis',
      prop: 'proporção direta e inversa · duas grandezas variando juntas',
      seq: 'sequências de figuras e de números · regularidade · expressão do termo da posição n',
      eq: 'equações e inequações do 1º grau · do problema à equação · resolução linha a linha · peças e gráfico'
    };
    document.getElementById('topSubtitle').textContent = subtitles[mode];
    updateHint();
    document.getElementById('rangeSlider').closest('.group').classList.toggle('hidden', mode === 'expr' || mode === 'prop' || mode === 'seq' || mode === 'eq');
    document.getElementById('eqQuadro').classList.toggle('hidden', mode !== 'eq'); // Fase 8a: o quadro da resolução só nesta aba
    document.getElementById('propQuadro').classList.toggle('hidden', !(mode === 'prop' && propEhFig())); // Fase 8b
    if (!(mode === 'prop' && propEhFig())) pcMostrar(false); // Fase 8b2
    if (mode === 'prop' && propEhPiscina()) inversaReset();
    renderPraticar();
    if (!semEndereco) gravarAbaNoEndereco();
    scheduleReframe();
    if (Lab.aula) Lab.aula.trocouAba(); // modo aula: perguntas da aba nova, pergunta 1, passo 1
  }
  document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', () => setMode(btn.dataset.tab)));

  // ---------------- Endereço da aba (#aba=…) ----------------
  // 'algebra.html#aba=funcao-quadratica-2o-grau' abre direto na aba. O nome é o do botão da aba
  // passado por Lab.slug; também valem o nome interno (linear, quad, expr, prop) e formas curtas.
  // (js/comum.js antigo em cache não tem Lab.slug/Lab.urlLista: as cópias abaixo seguram a página)
  const slugAba = Lab.slug || (t => String(t).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''));
  const urlLista = Lab.urlLista || (d => 'listas.html#lista=d-' + String(d).toLowerCase());
  const ABA_POR_SLUG = {};
  document.querySelectorAll('.tab-btn').forEach(btn => {
    ABA_POR_SLUG[slugAba(btn.textContent.trim())] = btn.dataset.tab;
    ABA_POR_SLUG[btn.dataset.tab] = btn.dataset.tab;
  });
  Object.assign(ABA_POR_SLUG, {
    'funcao-afim': 'linear', 'funcao-quadratica': 'quad', 'expressoes': 'expr', 'expressoes-algebricas': 'expr',
    'valor-numerico': 'expr', 'fatoracao': 'expr', 'produtos-notaveis': 'expr', 'proporcao': 'prop',
    'sequencia': 'seq', 'regularidades': 'seq', 'padroes': 'seq',
    'equacao': 'eq', 'equacoes-e-inequacoes': 'eq', 'inequacoes': 'eq', 'inequacao': 'eq', 'equacao-do-1o-grau': 'eq'
  });
  function abaDoEndereco() {
    let s = null;
    try {
      s = Lab.abaDoEndereco ? Lab.abaDoEndereco() : ((/(?:^|[#&])aba=([a-z0-9-]+)/.exec(location.hash || '') || [])[1] || null);
    } catch (err) { s = null; }
    return (s && ABA_POR_SLUG[s]) || null;
  }
  function gravarAbaNoEndereco() {
    try {
      const btn = document.querySelector(`.tab-btn[data-tab=${state.mode}]`);
      const novo = '#aba=' + slugAba(btn.textContent.trim());
      if (location.hash !== novo) history.replaceState(null, '', novo);
    } catch (err) { /* sem history (arquivo local antigo): segue sem mudar o endereço */ }
  }
  window.addEventListener('hashchange', () => {
    const m = abaDoEndereco();
    if (m && m !== state.mode) setMode(m, true);
  });

  // ---------------- Praticar: listas de questões dos descritores de cada aba ----------------
  // Nomes = títulos das listas em js/listas/g*.js (cada uma com 25 questões).
  const PRATICAR = {
    linear: [['9G1', 'Localização, mapas e plano cartesiano'], ['9A6', 'Montar o sistema de um problema'], ['9A7', 'Resolver sistemas do 1º grau'], ['9A2', 'Equações e inequações que representam problemas']],
    quad: [['9A8', 'Equação do 2º grau: montar a equação do problema'], ['9A9', 'Equação do 2º grau: resolver problemas']],
    expr: [['9A4', 'Valor numérico de expressões'], ['9A3', 'Regularidades em sequências'], ['9A10', 'Fatoração e simplificação']],
    prop: [['9A1', 'Grandezas proporcionais']],
    seq: [['9A3', 'Regularidades em sequências']],
    eq: [['9A2', 'Equações e inequações que representam problemas'], ['9A5', 'Problemas com equações do 1º grau']]
  };
  function renderPraticar() {
    const lista = document.getElementById('praticarLista');
    const itens = PRATICAR[state.mode] || [];
    document.getElementById('praticarGroup').classList.toggle('hidden', !itens.length);
    lista.textContent = '';
    itens.forEach(([cod, nome]) => {
      const a = document.createElement('a');
      a.className = 'ctrl-btn praticar-btn';
      a.setAttribute('href', urlLista(cod));
      const b = document.createElement('b');
      b.textContent = cod;
      a.appendChild(b);
      const t = document.createElement('span');
      t.textContent = ` · ${nome} — 25 questões`;
      a.appendChild(t);
      lista.appendChild(a);
    });
  }

  // Alcance dos eixos: qualquer número maior que 0 (a grade e os números se adaptam). É o alcance
  // mínimo: se a figura não couber, a janela se amplia sozinha (e a nota abaixo da caixa avisa).
  CAMPOS.rangeSlider = { valId: 'rangeVal',
    validar: v => v <= 0 ? 'O alcance dos eixos tem de ser maior que 0.' : (v > JANELA_MAX ? 'Use um alcance de até 1.000.000.000 (1 bilhão).' : null),
    aplicar: v => { state.range = v; },
    aviso: () => {
      if (state.mode !== 'linear' && state.mode !== 'quad') return null;
      const j = janela;
      if (j.foraDeAlcance) return { msg: 'Há um ponto a mais de 1 bilhão da origem: ele fica fora da área visível (os números do painel continuam certos).', marca: false };
      return j.ampliada ? { msg: `Os eixos foram ampliados até ±${fmtE(j.W, casasSeguras(j.W))} para caber a figura (o alcance escolhido é ${fmtE(j.escolhido, 6)}).`, marca: false } : null;
    } };

  document.getElementById('resetAll').addEventListener('click', resetView);

  // ---------------- Panels collapse ----------------
  const controlsPanel = document.getElementById('controls');
  const statsPanel = document.getElementById('stats');
  const controlsToggle = document.getElementById('controlsToggle');
  const statsToggle = document.getElementById('statsToggle');
  function setControlsCollapsed(collapsed) {
    controlsPanel.classList.toggle('panel-collapsed', collapsed);
    controlsToggle.classList.toggle('panel-collapsed', collapsed);
    document.body.classList.toggle('ctrl-collapsed', collapsed); // a barra da caneta acompanha (CSS --ctrl-cur)
    controlsToggle.textContent = collapsed ? '›' : '‹';
    controlsToggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    controlsToggle.setAttribute('aria-label', collapsed ? 'Mostrar o painel de controles' : 'Recolher o painel de controles');
  }
  function setStatsCollapsed(collapsed) {
    statsPanel.classList.toggle('panel-collapsed', collapsed);
    statsToggle.classList.toggle('panel-collapsed', collapsed);
    document.body.classList.toggle('stats-collapsed', collapsed); // Fase 8a: o quadro das Equações acompanha (CSS --stats-cur)
    statsToggle.textContent = collapsed ? '‹' : '›';
    statsToggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    statsToggle.setAttribute('aria-label', collapsed ? 'Mostrar o painel de resultados' : 'Recolher o painel de resultados');
  }
  // Fase 8b3: as abas e os painéis andam (transition); no fim, a camada da Proporcionalidade confere a área de novo
  // (a medida feita no clique é a do começo do caminho).
  [controlsToggle, statsToggle, controlsPanel, statsPanel].forEach(el => el.addEventListener('transitionend', () => { if (state.mode === 'prop' && propEhFig()) pcConferir(); }));
  controlsToggle.addEventListener('click', () => { setControlsCollapsed(!controlsPanel.classList.contains('panel-collapsed')); refitOrtho(true); });
  statsToggle.addEventListener('click', () => { setStatsCollapsed(!statsPanel.classList.contains('panel-collapsed')); refitOrtho(true); });

  // Gaveta inferior (telas ≤ 900 px): "Controles" ou "Resultados", recolhível. Começa em Controles,
  // com os resultados fechados, para nada cobrir a figura.
  const drawerControlsBtn = document.getElementById('drawerControlsBtn');
  const drawerStatsBtn = document.getElementById('drawerStatsBtn');
  const drawerCollapseBtn = document.getElementById('drawerCollapseBtn');
  function setDrawer(view, collapsed) {
    document.body.classList.toggle('drawer-stats', view === 'stats');
    document.body.classList.toggle('drawer-collapsed', !!collapsed);
    drawerControlsBtn.classList.toggle('active', view === 'controls' && !collapsed);
    drawerStatsBtn.classList.toggle('active', view === 'stats' && !collapsed);
    drawerControlsBtn.setAttribute('aria-pressed', view === 'controls' && !collapsed ? 'true' : 'false');
    drawerStatsBtn.setAttribute('aria-pressed', view === 'stats' && !collapsed ? 'true' : 'false');
    drawerCollapseBtn.textContent = collapsed ? '▴' : '▾';
    drawerCollapseBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    drawerCollapseBtn.setAttribute('aria-label', collapsed ? 'Abrir a gaveta' : 'Recolher a gaveta');
    manterLetreiroNaTela(false); // a gaveta (e a barra da aula, no celular) mudou de lugar agora (28/12 b)
  }
  let drawerView = 'controls';
  drawerControlsBtn.addEventListener('click', () => { drawerView = 'controls'; setDrawer(drawerView, false); });
  drawerStatsBtn.addEventListener('click', () => { drawerView = 'stats'; setDrawer(drawerView, false); });
  drawerCollapseBtn.addEventListener('click', () => setDrawer(drawerView, !document.body.classList.contains('drawer-collapsed')));
  // (a gaveta começa em Controles, aberta: setDrawer('controls', false) no Init, no fim do arquivo — ela confere o
  // letreiro, que monta a figura das Sequências: só pode rodar depois de tudo declarado)

  // ---------------- Drag interactions ----------------
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  // (o estado do arraste — dragMode, dragLineId, …, dragPropF — fica no bloco de estado, no começo do arquivo)
  const dragHitPoint = new THREE.Vector3();
  const dragOffset = new THREE.Vector3();
  let lastPieceTap = null;

  function updatePointerNDC(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }
  function updateDragPlaneToPlaneGroup() {
    // The data-carrying plane is now the frontal XY plane, so its normal is the local +Z axis.
    const normal = new THREE.Vector3(0, 0, 1);
    const q = new THREE.Quaternion();
    planeGroup.getWorldQuaternion(q);
    normal.applyQuaternion(q);
    const point = new THREE.Vector3();
    planeGroup.getWorldPosition(point);
    dragPlane.setFromNormalAndCoplanarPoint(normal, point);
  }

  // Escolhe o que está sob o dedo/mouse. Alças pontuais: pela distância na tela (raio mínimo de
  // 30 px no toque, 18 px no mouse); entre alças próximas, vence a de maior prioridade (vértice da
  // parábola > alças comuns > raízes). Peças do quebra-cabeça: raio 3D e, se errar por pouco,
  // a peça cujo centro está a até 30 px.
  const _v = new THREE.Vector3();
  function pickAt(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    const px = e.clientX - rect.left, py = e.clientY - rect.top;
    const coarse = Lab.toque || e.pointerType === 'touch' || e.pointerType === 'pen';
    const thr = coarse ? 30 : 18;
    const cands = [];
    const deCima = view === '2d' && view2DKind === 'top';
    vertexMeshes.forEach(m => {
      if (!m.userData.pointLike) return;
      if (deCima && m.userData.isHeightHandle) return; // de cima não dá para puxar a altura
      m.getWorldPosition(_v); _v.project(activeCam);
      if (_v.z > 1 || _v.z < -1) return;
      const sx = (_v.x + 1) / 2 * rect.width, sy = (1 - _v.y) / 2 * rect.height;
      const dist = Math.hypot(sx - px, sy - py);
      if (dist <= thr + (m.userData.extraPx || 0)) cands.push({ m, dist, pr: m.userData.priority || 0 });
    });
    if (cands.length) {
      const minD = Math.min(...cands.map(c => c.dist));
      const near = cands.filter(c => c.dist <= minD + 14);
      near.sort((a, b) => (b.pr - a.pr) || (a.dist - b.dist));
      return { object: near[0].m, point: null };
    }
    updatePointerNDC(e);
    raycaster.setFromCamera(pointerNDC, activeCam);
    const meshes = vertexMeshes.filter(m => !m.userData.pointLike);
    const hits = raycaster.intersectObjects(meshes, false);
    if (hits.length) return { object: hits[0].object, point: hits[0].point.clone() };
    let best = null, bestD = coarse ? 30 : 12;
    meshes.forEach(m => {
      m.getWorldPosition(_v); _v.project(activeCam);
      const d = Math.hypot((_v.x + 1) / 2 * rect.width - px, (1 - _v.y) / 2 * rect.height - py);
      if (d < bestD) { bestD = d; best = m; }
    });
    return best ? { object: best, point: null } : null;
  }

  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (camAnim) return; // durante a transição 2D ↔ 3D nada é arrastado
    // Reconstrução pendente: refaz agora e atualiza as matrizes (o pick usa a posição no mundo,
    // que só é recalculada no próximo desenho).
    if (pendingRebuild) { flushRebuild(); scene.updateMatrixWorld(); }
    const pick = pickAt(e);
    if (!pick) return;
    const obj = pick.object;
    if (obj.userData.isPropTap) {
      // A tap is a toggle, not a drag — flip it immediately and skip entering any drag mode.
      toggleTap(obj.userData.tapIndex);
      e.stopPropagation();
      e.preventDefault();
      return;
    }
    activeCtl.enabled = false;
    try { renderer.domElement.setPointerCapture(e.pointerId); } catch (err) {}
    updateDragPlaneToPlaneGroup();
    if (obj.userData.isLineHandle) {
      dragMode = 'lineHandle';
      dragLineId = obj.userData.lineId;
      dragHandleIndex = obj.userData.handleIndex;
      const ln = state.linear.lines.find(l => l.id === dragLineId);
      dragU = (ln && ln.alcaU) || 1;
      if (dragLineId !== state.linear.selectedId) {
        state.linear.selectedId = dragLineId;
        syncLinePanelToSelection();
        renderLineList();
      }
    } else if (obj.userData.isFreePoint) {
      dragMode = 'freePoint';
      dragPointId = obj.userData.pointId;
    } else if (obj.userData.isParabolaHandle) {
      dragMode = 'parabolaHandle';
      dragLineId = obj.userData.parabolaId;
      dragHandleIndex = obj.userData.handleIndex;
      const pb = state.quad.parabolas.find(x => x.id === dragLineId);
      dragU = (pb && pb.alcaU) || 1;
      if (dragLineId !== state.quad.selectedId) {
        state.quad.selectedId = dragLineId;
        syncQuadPanelToSelection();
        renderParabolaList();
      }
    } else if (obj.userData.isQuadPoint) {
      dragMode = 'quadPoint';
      dragPointId = obj.userData.pointId;
    } else if (obj.userData.isRootHandle) {
      dragMode = 'parabolaRoot';
      dragLineId = obj.userData.parabolaId;
      dragOtherRoot = obj.userData.otherRoot;
      if (dragLineId !== state.quad.selectedId) {
        state.quad.selectedId = dragLineId;
        syncQuadPanelToSelection();
        renderParabolaList();
      }
    } else if (obj.userData.isPuzzlePiece) {
      // Puzzle pieces sit flat on the floor: x and z move, y stays put. O plano de arraste fica
      // na altura do ponto tocado e guardamos a distância até o centro da peça (ela não "pula").
      const pieces = getPiecesForPuzzle(obj.userData.puzzleKind);
      const piece = pieces && pieces.find(p => p.id === obj.userData.pieceId);
      if (!piece) { activeCtl.enabled = true; return; }
      const now = performance.now();
      pieceNote = null;
      if (lastPieceTap && lastPieceTap.id === piece.id && now - lastPieceTap.t < 380 && !piece.placed) {
        // Toque duplo: gira a peça 90° (troca largura e profundidade), com uma animação curta.
        // Peça de base quadrada (ex.: (a−b) × (a−b)) girada fica igual: a animação mostra o giro
        // e o letreiro explica que ela encaixa como está.
        const t = piece.w; piece.w = piece.d; piece.d = t;
        piece.spinStart = -1;
        if (Math.abs(piece.w - piece.d) < 1e-6) {
          pieceNote = { kind: obj.userData.puzzleKind, text: `${piece.label}: a base é quadrada, então girada ela fica igual — encaixa em qualquer posição.` };
        }
        lastPieceTap = null;
        activeCtl.enabled = true;
        scheduleRebuild();
        e.stopPropagation(); e.preventDefault();
        return;
      }
      lastPieceTap = { id: piece.id, t: now };
      dragMode = 'puzzlePiece';
      dragPuzzleKind = obj.userData.puzzleKind;
      dragPieceId = piece.id;
      const planeY = pick.point ? pick.point.y : piece.current.y + piece.h / 2;
      dragPlane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, planeY, 0));
      updatePointerNDC(e);
      raycaster.setFromCamera(pointerNDC, activeCam);
      if (raycaster.ray.intersectPlane(dragPlane, dragHitPoint)) {
        dragOffset.set(piece.current.x - dragHitPoint.x, 0, piece.current.z - dragHitPoint.z);
      } else dragOffset.set(0, 0, 0);
    } else if (obj.userData.isHeightHandle) {
      // Any building/house/tree's height is dragged vertically, same vertical-plane mechanic as
      // the line and parabola handles (not the horizontal floor plane the puzzle pieces use).
      dragMode = 'objHeight';
      dragObjId = obj.userData.objId;
      dragPropF = propFator();
      updateDragPlaneToPlaneGroup();
    } else if (obj.userData.isSunHandle) {
      // The sun can be dragged to any position in the sky — the plane is camera-facing so the
      // drag feels natural regardless of viewing angle, and the resulting point gets projected
      // back onto the sky "dome" in the pointermove handler so the sun stays at a fixed distance.
      dragMode = 'sunPosition';
      if (view === '2d' && view2DKind === 'top') {
        // De cima: o dedo aponta o lugar do chão logo abaixo do sol (ver o pointermove).
        dragPlane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 0));
      } else {
        const camDir = new THREE.Vector3();
        activeCam.getWorldDirection(camDir);
        dragPlane.setFromNormalAndCoplanarPoint(camDir, new THREE.Vector3(0, 0, 0));
      }
    } else {
      activeCtl.enabled = true;
      return;
    }
    e.stopPropagation();
    e.preventDefault();
  }, true);

  // Arrastar uma alça muda o valor real (sem cortar no min/max do deslizante): o deslizante
  // encosta na ponta e a caixa mostra o valor de verdade.
  function setSliderFromDrag(sliderId, value) {
    aplicarCampo(sliderId, value);
  }

  renderer.domElement.addEventListener('pointermove', (e) => {
    if (!dragMode) {
      if (e.pointerType === 'mouse') renderer.domElement.style.cursor = pickAt(e) ? 'grab' : 'default';
      return;
    }
    renderer.domElement.style.cursor = 'grabbing';
    updatePointerNDC(e);
    raycaster.setFromCamera(pointerNDC, activeCam);
    const hit = raycaster.ray.intersectPlane(dragPlane, dragHitPoint);
    if (!hit) return;
    const local = planeGroup.worldToLocal(dragHitPoint.clone());
    // Retas e parábolas: do mundo para as unidades do gráfico (janela parada durante o arraste).
    const R = janela.W, E = janela.esc, gx = local.x / E, gy = local.y / E, PP = passoPonto();

    if (dragMode === 'lineHandle') {
      const line = state.linear.lines.find(l => l.id === dragLineId);
      if (!line) return;
      if (dragHandleIndex === 0) {
        // (0, b) handle — moves only along the y-axis; sets b directly (de 0,5 em 0,5 na janela de sempre)
        setSliderFromDrag('lineBSlider', snapStep(THREE.MathUtils.clamp(gy, -R, R), PP));
      } else {
        // (u, a·u + b) handle — x fica em u (1 na janela de sempre); subir/descer muda a inclinação
        // a = (y − b) ÷ u (de 0,1 em 0,1 na janela de sempre)
        const u = dragU || 1;
        setSliderFromDrag('lineASlider', snapStep((gy - line.b) / u, passoBonito(0.2 * PP / u)));
      }
    } else if (dragMode === 'freePoint' || dragMode === 'quadPoint') {
      const list = dragMode === 'freePoint' ? state.linear.points : state.quad.points;
      const pt = list.find(p => p.id === dragPointId);
      if (!pt) return;
      const nx = snapStep(THREE.MathUtils.clamp(gx, -R, R), PP);
      const nz = snapStep(THREE.MathUtils.clamp(gy, -R, R), PP);
      if (nx === pt.x && nz === pt.z) return;
      pt.x = nx; pt.z = nz;
      scheduleRebuild();
    } else if (dragMode === 'parabolaHandle') {
      const p = state.quad.parabolas.find(x => x.id === dragLineId);
      if (!p) return;
      const isSel = p.id === state.quad.selectedId;
      // b/c (and a, for the shape handle) are set directly on the data model (os controles
      // deslizantes têm alcance menor). Os valores guardados têm no máximo 3 casas — exatamente
      // o que a tela mostra.
      if (dragHandleIndex === 0) {
        // Vertex handle — drag in x and y (de 0,5 em 0,5 na janela de sempre) to translate the
        // whole parabola, keeping its shape (a) exactly the same.
        const newH = snapStep(THREE.MathUtils.clamp(gx, -R, R), PP);
        const newK = snapStep(THREE.MathUtils.clamp(gy, -R, R), PP);
        p.b = Lab.arred(-2 * p.a * newH, 6);
        p.c = Lab.arred(newK + p.a * newH * newH, 6);
      } else {
        // Shape handle, u to the right of the vertex (u = 1 na janela de sempre) — dragging it
        // vertically changes the opening (a = (y − k) ÷ u²) while the vertex stays where it was.
        // Passo de a: 0,1 na janela de sempre; proporcional à janela fora dela. Sem teto: a caixa
        // e o deslizante mostram o valor real.
        const vtx = parabolaVertex(p);
        if (!vtx) return;
        const u = dragU || 1, passoA = passoBonito(0.2 * PP / (u * u));
        let newA = snapStep((THREE.MathUtils.clamp(gy, -R, R) - vtx.k) / (u * u), passoA);
        if (Math.abs(newA) < passoA) newA = newA >= 0 ? passoA : -passoA;
        p.a = newA;
        p.b = Lab.arred(-2 * newA * vtx.h, 6);
        p.c = Lab.arred(vtx.k + newA * vtx.h * vtx.h, 6);
      }
      scheduleRebuild();
      if (isSel) syncQuadPanelToSelection();
    } else if (dragMode === 'parabolaRoot') {
      // Slides along the x-axis only (roots always sit at y = 0 by definition) — a stays exactly
      // the same, the OTHER root (captured when the drag started) stays where it was, and
      // b, c are rebuilt from the factored form a·(x − r1)·(x − r2).
      const p = state.quad.parabolas.find(x => x.id === dragLineId);
      if (!p) return;
      const isSel = p.id === state.quad.selectedId;
      const newRoot = snapStep(THREE.MathUtils.clamp(gx, -R, R), PP);
      const other = dragOtherRoot;
      p.b = Lab.arred(-p.a * (newRoot + other), 6);
      p.c = Lab.arred(p.a * newRoot * other, 6);
      scheduleRebuild();
      if (isSel) syncQuadPanelToSelection();
    } else if (dragMode === 'puzzlePiece') {
      const pieces = getPiecesForPuzzle(dragPuzzleKind);
      const piece = pieces && pieces.find(p => p.id === dragPieceId);
      if (!piece) return;
      piece.current.x = dragHitPoint.x + dragOffset.x;
      piece.current.z = dragHitPoint.z + dragOffset.z;
      piece.current.y = piece.h / 2;
      if (piece.placed) { piece.placed = false; restackPieces(pieces); }
      lastPieceTap = null;
      puzzleDragRay = raycaster.ray.clone();
      const hint = findSnapTarget(pieces, piece, puzzleDragRay);
      // Onde a peça vai ficar se soltar agora (numa pilha: na próxima camada livre).
      puzzleSnapHint = hint ? { target: hint.target, y: piece.stack
        ? pieces.filter(q => q.stack === piece.stack && q.placed).reduce((acc, q) => acc + q.h, 0) + piece.h / 2
        : hint.target.y } : null;
      scheduleRebuild();
    } else if (dragMode === 'objHeight') {
      const st = state.prop.direta;
      const obj = st.objects.find(o => o.id === dragObjId);
      if (obj && !obj.fixed) {
        // de 1 m até o alto da cena (8 m, ou mais quando a cena está reduzida), de 0,1 em 0,1
        const f = dragPropF || 1, passo = passoBonito(0.1 / f);
        const newH = THREE.MathUtils.clamp(snapStep(local.y / (PROP_SCALE * f), passo), PROP_H_MIN, PROP_H_MAX / f);
        if (newH === obj.height && newH === obj.displayHeight) return;
        obj.height = newH;
        obj.displayHeight = newH; // tracks the pointer 1:1 while actively dragging, no easing lag
        if (obj.id === 'building') setSliderShown('propDiretaXSlider', 'propDiretaXVal', newH);
        scheduleRebuild();
      }
    } else if (dragMode === 'sunPosition') {
      // O ponto é levado para a "cúpula" do céu; elevação e azimute ficam em graus inteiros
      // (elevação de 5° a 89°), para o ângulo mostrado ser exatamente o usado no cálculo.
      const dir = new THREE.Vector3(local.x, local.y, local.z);
      if (view === '2d' && view2DKind === 'top') {
        // De cima, o sol (a 9 unidades do centro) aparece sobre o ponto do chão (x, z) com
        // distância ao centro = 9·cos(elevação): longe do centro = sol baixo, sombra comprida.
        const r = Math.min(Math.hypot(local.x, local.z) / 9, Math.cos(5 * Math.PI / 180));
        dir.set(local.x / 9, Math.sqrt(1 - r * r), local.z / 9);
      }
      if (dir.lengthSq() < 0.0001) dir.set(0, 1, 0);
      dir.normalize();
      const elev = THREE.MathUtils.clamp(Math.round(Math.asin(THREE.MathUtils.clamp(dir.y, -1, 1)) * 180 / Math.PI), 5, 89);
      const az = Math.round(Math.atan2(dir.x, -dir.z) * 180 / Math.PI);
      const cur = state.prop.direta.sunDir;
      if (cur.elev === elev && cur.az === az) return;
      if (state.prop.direta.kRef !== null) limparRefSombra(); // Fase 8b: mexeu no sol: a referência digitada deixa de valer
      state.prop.direta.sunDir = sunFromAngles(elev, az);
      scheduleRebuild();
    }
  });

  function endDrag(e) {
    if (dragMode) { try { renderer.domElement.releasePointerCapture(e.pointerId); } catch (err) {} }
    if (dragMode === 'puzzlePiece') {
      const pieces = getPiecesForPuzzle(dragPuzzleKind);
      const piece = pieces && pieces.find(p => p.id === dragPieceId);
      if (piece) {
        trySnapPiece(pieces, piece, puzzleDragRay);
        scheduleRebuild();
      }
    }
    puzzleSnapHint = null; puzzleDragRay = null;
    dragMode = null; dragLineId = null; dragHandleIndex = -1; dragPointId = null; dragOtherRoot = null;
    dragPuzzleKind = null; dragPieceId = null; dragObjId = null; dragU = null;
    if (dragPropF !== null) { dragPropF = null; if (state.mode === 'prop') scheduleRebuild(); }
    // Soltou: a janela dos eixos volta a seguir os números (só refaz se ela mudar).
    if ((state.mode === 'linear' || state.mode === 'quad') && calcularJanela().W !== janela.W) scheduleRebuild();
    activeCtl.enabled = !camAnim;
  }
  renderer.domElement.addEventListener('pointerup', endDrag);
  renderer.domElement.addEventListener('pointercancel', endDrag);

  // ---------------- Laço de desenho sob demanda ----------------
  // Só desenha quando algo mudou (needsRender) ou enquanto há animação: câmera com inércia,
  // alturas se ajustando na proporção direta, piscina enchendo. Parado, não gasta nada.
  // Reconstruções pedidas por arraste/controles são agrupadas: no máximo 1 por quadro.
  // (rafId, needsRender e pendingRebuild ficam no bloco de estado, no começo do arquivo)
  function schedule() { if (rafId === null && !document.hidden) rafId = requestAnimationFrame(frame); }
  function requestRender() { needsRender = true; schedule(); }
  function scheduleRebuild() { pendingRebuild = true; schedule(); }
  // Reconstrói e reenquadra a câmera na atividade (troca de aba/tipo). (reframePending: bloco de estado)
  function scheduleReframe() { reframePending = true; pieceNote = null; scheduleRebuild(); }
  function flushRebuild() { if (pendingRebuild) { pendingRebuild = false; rebuild(); } }

  function frame(now) {
    rafId = null;
    let keep = false;
    // Smoothly ease every object toward its target height whenever it's set from the slider or
    // typed directly (dragging a handle itself skips this — it already tracks the pointer).
    if (state.mode === 'prop' && state.prop.mode === 'direta' && dragMode !== 'objHeight') {
      let anyChanged = false;
      state.prop.direta.objects.forEach(obj => {
        if (Math.abs(obj.displayHeight - obj.height) > 0.01) {
          obj.displayHeight += (obj.height - obj.displayHeight) * 0.18;
          anyChanged = true;
        } else if (obj.displayHeight !== obj.height) { obj.displayHeight = obj.height; anyChanged = true; }
      });
      if (anyChanged) { pendingRebuild = true; keep = true; }
    }
    flushRebuild();
    if (puzzleSpinGroups.length) { if (stepPieceSpins(now)) keep = true; needsRender = true; }
    if (propEhPiscina() && inversaAnim) {
      if (stepInversa(now)) keep = true;
      needsRender = true;
    }
    if (state.mode === 'prop' && state.prop.anim.rodando && propEhFig()) { if (stepPropAnim(now)) keep = true; } // Fase 8b (8b2: só a camada HTML muda; o canvas não desenha)
    if (camAnim) { stepCamAnim(now); keep = true; needsRender = true; }
    else if (activeCtl.update()) { keep = true; needsRender = true; }
    if (needsRender) {
      const dist = camAnim ? camAnim.dist : activeCam.position.distanceTo(activeCtl.target);
      scene.fog.near = dist + 11; scene.fog.far = dist + 41;
      renderer.render(scene, activeCam);
      needsRender = false;
    }
    if (keep || pendingRebuild) schedule();
  }
  controls.addEventListener('change', requestRender);
  controls.addEventListener('start', requestRender);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { state.prop.inversa.lastUpdate = 0; requestRender(); }
  });

  // ================= Sequências: regularidades e expressão do termo (9A3, Fase 7b) =================
  // Figura que cresce (palitos, mesas e cadeiras, quadradinhos, bolinhas) ou sequência de números,
  // com a posição n escolhida. A tabela posição → quantidade mostra a diferença entre os termos
  // (constante: ela vira o coeficiente de n). A turma digita uma expressão e o laboratório confere
  // termo a termo, marcando onde ela falha; "Procurar" acha a posição de um número. Posição grande
  // (50, 100…): a conta usa o número digitado e a figura é desenhada reduzida (começo … fim).
  // ======== SEQUÊNCIAS: FUNÇÕES PURAS — início ========
  const SEQ_N_MAX = 1000000;   // posição até 1 milhão (n² ainda é exato: 10¹²)
  const SEQ_VALOR_MAX = 1e15;  // termo acima disso: o computador já não guarda todos os algarismos
  const SEQ_POS_TESTE = 20;    // a expressão da turma é conferida nas posições 1 a 20 (e na posição n)
  const SEQ_BUSCA_MAX = 100000; // "Procurar" numa expressão qualquer: posições 1 a 100.000
  const SEQ_EXPR_MAX = 60;     // letras numa expressão digitada
  // Figuras: quantas peças tem a figura n (termo), a regra no padrão escolar, como contar (porquê) e
  // até que figura o desenho é inteiro (teto: acima dele, desenho reduzido; a conta vale sempre).
  const SEQ_FIG = {
    palitos:    { nome: 'Quadrados de palitos', un: ['palito', 'palitos'], termo: n => 3 * n + 1, regra: '3n + 1', lin: [3, 1], teto: 10, cor: 0xe8b46a,
      como: '1 palito do começo e mais 3 palitos para cada quadrado (cada quadrado novo aproveita um lado do anterior)' },
    triangulos: { nome: 'Triângulos de palitos', un: ['palito', 'palitos'], termo: n => 2 * n + 1, regra: '2n + 1', lin: [2, 1], teto: 10, cor: 0xe8b46a,
      como: '1 palito do começo e mais 2 palitos para cada triângulo (cada triângulo novo aproveita um lado do anterior)' },
    hexagonos:  { nome: 'Hexágonos de palitos', un: ['palito', 'palitos'], termo: n => 5 * n + 1, regra: '5n + 1', lin: [5, 1], teto: 10, cor: 0xe8b46a,
      como: '1 palito do começo e mais 5 palitos para cada hexágono (cada hexágono novo aproveita um lado do anterior)' },
    mesas:      { nome: 'Mesas e cadeiras', un: ['cadeira', 'cadeiras'], termo: n => 2 * n + 2, regra: '2n + 2', lin: [2, 2], teto: 10, cor: 0x3ecf8e,
      como: '2 cadeiras por mesa (uma em cima e uma embaixo) e mais 2 nas pontas da fila' },
    cruz:       { nome: 'Cruz de quadradinhos', un: ['quadradinho', 'quadradinhos'], termo: n => 4 * n + 1, regra: '4n + 1', lin: [4, 1], teto: 10, cor: 0xc084fc,
      como: '4 braços com n quadradinhos cada e mais 1 quadradinho no centro' },
    moldura:    { nome: 'Moldura de bolinhas', un: ['bolinha', 'bolinhas'], termo: n => 4 * n, regra: '4n', lin: [4, 0], teto: 12, cor: 0xff6fb0,
      como: 'cada lado tem n + 1 bolinhas, mas os 4 cantos são de dois lados ao mesmo tempo: são 4 lados de n bolinhas' },
    quadrado:   { nome: 'Quadrado de tampinhas', un: ['tampinha', 'tampinhas'], termo: n => n * n, regra: 'n²', grau: 2, teto: 12, cor: 0x4fc3f7,
      como: 'a figura n é um quadrado com n fileiras de n tampinhas: n · n = n²' },
    triangular: { nome: 'Triângulo de laranjas', un: ['laranja', 'laranjas'], termo: n => n * (n + 1) / 2, regra: 'n · (n + 1) / 2', grau: 2, teto: 15, cor: 0xf0891c,
      como: 'as fileiras têm 1, 2, 3, …, n laranjas; duas figuras iguais (uma de cabeça para baixo) formam um retângulo n × (n + 1), e a figura é a metade dele' },
  };
  const SEQ_FIG_ORDEM = ['palitos', 'triangulos', 'hexagonos', 'mesas', 'cruz', 'moldura', 'quadrado', 'triangular'];
  function seqLimpo(v) { return Number.isInteger(v) || !isFinite(v) ? v : Number(v.toPrecision(14)); }
  // Termo como o aluno lê: inteiro com ponto de milhar; decimal com vírgula (≈ quando passa de 4 casas);
  // conta impossível (divisão por zero) e número grande demais, por extenso.
  function seqNum(v) {
    if (Number.isNaN(v)) return 'não existe (÷ 0)';
    if (!isFinite(v) || Math.abs(v) > SEQ_VALOR_MAX) return 'mais de 1 quatrilhão';
    v = seqLimpo(v);
    return Number.isInteger(v) ? num(v) : numAprox(v, 4);
  }
  function seqSinal(v) { // +3, −2, +0, ≈ −0,1667
    if (Number.isNaN(v)) return '—';
    const t = seqNum(Math.abs(v)), s = v < 0 ? MENOS : '+';
    return t.startsWith('≈ ') ? '≈ ' + s + t.slice(2) : s + t;
  }
  function seqUn(def, v) { return Math.abs(v) === 1 ? def.un[0] : def.un[1]; }
  // a·n + b no padrão escolar: 3n + 1, 5n − 3, n, 4n, 7, 53 − 3n (negativo na frente só quando b ≤ 0)
  function seqLinearTexto(a, b, letra) {
    letra = letra || 'n';
    a = seqLimpo(a); b = seqLimpo(b);
    if (a === 0) return num(b);
    const an = (Math.abs(a) === 1 ? '' : num(Math.abs(a))) + letra;
    if (b === 0) return (a < 0 ? MENOS : '') + an;
    if (a < 0 && b > 0) return num(b) + ' ' + MENOS + ' ' + an;
    return (a < 0 ? MENOS : '') + an + (b < 0 ? ' ' + MENOS + ' ' : ' + ') + num(Math.abs(b));
  }
  function seqCoefN(a, letra) { letra = letra || 'n'; return a === 1 ? letra : a === -1 ? MENOS + letra : num(a) + letra; }
  const SUP_N1 = 'ⁿ⁻¹';
  function seqGeoTexto(a1, q) {
    if (q === 1) return num(a1);
    const base = q < 0 ? '(' + num(q) + ')' : num(q);
    return (a1 === 1 ? '' : num(a1) + ' · ') + base + SUP_N1;
  }

  // ---- Expressão digitada pela turma: 3n + 1, 4 + 3(n − 1), n², n(n + 1)/2, 3 · 2^(n − 1), 5p ----
  // Aceita vírgula decimal, ponto de milhar, "−" ou "-", "·", "×", "*", "÷", "/", ":", "^", "²", "³",
  // parênteses, colchetes e chaves, e a multiplicação sem sinal (3n, 2(n + 1), n(n + 1)). A letra
  // da posição pode ser qualquer uma (n, p, s, h…), mas uma só.
  function tokensExpr(txt) {
    const s = String(txt).replace(/[\u2212\u2013\u2014\u2012\uFE63\uFF0D]/g, '-').replace(/[·⋅•∙×*]/g, '*').replace(/[÷:]/g, '/')
      .replace(/²/g, '^2').replace(/³/g, '^3').replace(/[[{]/g, '(').replace(/[\]}]/g, ')').replace(/[\s\u00a0]+/g, '');
    const t = [];
    let i = 0;
    while (i < s.length) {
      const resto = s.slice(i), c = s[i];
      let m;
      if ((m = /^\d{1,3}(?:\.\d{3})+(?:,\d+)?(?![\d.,])/.exec(resto))) { // ponto de milhar: 1.000; 12.500,5
        t.push({ t: 'num', v: Number(m[0].replace(/\./g, '').replace(',', '.')) }); i += m[0].length; continue;
      }
      if ((m = /^\d+,\d+/.exec(resto)) || (m = /^\d+\.\d+/.exec(resto)) || (m = /^\d+/.exec(resto))) {
        t.push({ t: 'num', v: Number(m[0].replace(',', '.')) }); i += m[0].length; continue;
      }
      if (/[a-zA-ZÀ-ÖØ-öø-ÿ]/.test(c)) {
        if (/[a-zA-ZÀ-ÖØ-öø-ÿ]/.test(s[i + 1] || '')) return { erro: 'Use uma letra só para a posição (por exemplo, n). Para multiplicar, use · ou ×, ou escreva junto: 3n.' };
        t.push({ t: 'var', l: c.toLowerCase() }); i++; continue;
      }
      if ('+-*/^()'.indexOf(c) >= 0) { t.push({ t: c }); i++; continue; }
      if (c === ',' || c === '.') return { erro: 'Número mal escrito: use a vírgula só entre algarismos (2,5).' };
      return { erro: `Não entendi o símbolo “${c}”. Use números, uma letra, + ${MENOS} · ÷ ^ e parênteses.` };
    }
    return { t };
  }
  function lerExpressao(txt) {
    const bruto = String(txt == null ? '' : txt).trim();
    if (!bruto) return { vazio: true };
    if ([...bruto].length > SEQ_EXPR_MAX) return { erro: `Expressão comprida demais: use até ${SEQ_EXPR_MAX} letras e sinais.` };
    const tk = tokensExpr(bruto);
    if (tk.erro) return { erro: tk.erro };
    const T = tk.t;
    const letras = [...new Set(T.filter(x => x.t === 'var').map(x => x.l))];
    if (letras.length > 1) return { erro: `Use uma letra só para a posição: aqui há ${letras.length} (${letras.join(', ')}).` };
    let p = 0;
    const falha = msg => { throw new Error(msg); };
    const comeca = x => x && (x.t === 'num' || x.t === 'var' || x.t === '(');
    function soma() {
      let a = prod();
      while (T[p] && (T[p].t === '+' || T[p].t === '-')) { const op = T[p++].t; const b = prod(); a = { t: 'op', op, a, b }; }
      return a;
    }
    function prod() {
      let a = unario();
      for (;;) {
        const x = T[p];
        if (x && (x.t === '*' || x.t === '/')) { p++; const b = unario(); a = { t: 'op', op: x.t, a, b }; }
        else if (comeca(x)) { const b = potencia(); a = { t: 'op', op: '*', a, b }; } // 3n, 2(n + 1), n(n + 1)
        else return a;
      }
    }
    function unario() {
      const x = T[p];
      if (x && x.t === '-') { p++; return { t: 'neg', a: unario() }; }
      if (x && x.t === '+') { p++; return unario(); }
      return potencia();
    }
    function potencia() {
      const b = primario();
      if (T[p] && T[p].t === '^') { p++; return { t: 'op', op: '^', a: b, b: unario() }; }
      return b;
    }
    function primario() {
      const x = T[p++];
      if (!x) falha('A expressão está incompleta: falta um número ou a letra no fim.');
      if (x.t === 'num') return { t: 'num', v: x.v };
      if (x.t === 'var') return { t: 'var' };
      if (x.t === '(') {
        if (T[p] && T[p].t === ')') falha('Há parênteses vazios: ( ).');
        const e = soma();
        if (!T[p] || T[p].t !== ')') falha('Falta fechar um parêntese.');
        p++;
        return e;
      }
      if (x.t === ')') falha('Há um parêntese fechando sem ter aberto.');
      falha(`Falta um número ou a letra antes de “${x.t === '-' ? MENOS : x.t === '*' ? '·' : x.t === '/' ? '÷' : x.t}”.`);
    }
    try {
      const ast = soma();
      if (p < T.length) falha(T[p].t === ')' ? 'Há um parêntese fechando sem ter aberto.' : 'Não entendi a expressão: confira os sinais.');
      return { ast, letra: letras[0] || null, grau: grauExpr(ast), texto: textoExpr(bruto) };
    } catch (e) { return { erro: e.message }; }
  }
  function avaliarExpr(ast, n) {
    switch (ast.t) {
      case 'num': return ast.v;
      case 'var': return n;
      case 'neg': return -avaliarExpr(ast.a, n);
      default: {
        const a = avaliarExpr(ast.a, n), b = avaliarExpr(ast.b, n);
        if (ast.op === '+') return a + b;
        if (ast.op === '-') return a - b;
        if (ast.op === '*') return a * b;
        if (ast.op === '/') return b === 0 ? NaN : a / b;
        return Math.pow(a, b);
      }
    }
  }
  // Grau do polinômio (null se não é polinômio em n, como 2ⁿ ou 1/n): duas expressões polinomiais
  // de grau até 19 que dão o mesmo valor em 20 posições são iguais em TODAS (são equivalentes).
  function grauExpr(ast) {
    switch (ast.t) {
      case 'num': return 0;
      case 'var': return 1;
      case 'neg': return grauExpr(ast.a);
      default: {
        const a = grauExpr(ast.a), b = grauExpr(ast.b);
        if (a === null || b === null) return null;
        if (ast.op === '+' || ast.op === '-') return Math.max(a, b);
        if (ast.op === '*') return a + b;
        if (ast.op === '/') return b === 0 ? a : null;
        if (b !== 0) return null; // 2 elevado a n, n elevado a n: não é polinômio
        const k = avaliarExpr(ast.b, 0);
        if (a === 0) return 0;
        return Number.isInteger(k) && k >= 0 && k <= 19 ? a * k : null;
      }
    }
  }
  // Texto da expressão como se escreve no quadro: "−" no lugar de "-", "·" no de "*", ² e ³.
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', n: 'ⁿ' };
  function textoExpr(bruto) {
    let s = String(bruto).trim().replace(/[-\u2013\u2014\u2012\uFE63\uFF0D]/g, MENOS).replace(/[*×⋅•∙]/g, '·').replace(/[[{]/g, '(').replace(/[\]}]/g, ')')
      .replace(/\^\s*([0-9n])(?![\d.,a-zA-Z(])/g, (m, c) => SUP[c]).replace(/\s+/g, '');
    // espaços como no quadro: em volta de +, − (entre dois termos), · e ÷; nada dentro de "(−"
    s = s.replace(/([^(+−·÷/^])([+−])/g, '$1 $2 ').replace(/([·÷])/g, ' $1 ');
    return s.replace(/\s+/g, ' ').trim();
  }
  function seqIgual(a, b) { return isFinite(a) && isFinite(b) && Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)); }

  // A sequência que o laboratório está mostrando (figura, soma sempre o mesmo, multiplica ou termo geral).
  function seqAtual(st) {
    st = st || state.seq;
    if (st.fonte === 'figura') {
      const d = SEQ_FIG[st.fig];
      return { fonte: 'figura', def: d, termo: d.termo, regra: d.regra, lin: d.lin || null, grau: d.grau || 1, poli: true, porque: d.como };
    }
    if (st.tipo === 'soma') {
      const a1 = st.a1, r = st.r;
      return { fonte: 'numeros', tipo: 'soma', termo: n => seqLimpo(a1 + (n - 1) * r), regra: seqLinearTexto(r, a1 - r), lin: [r, seqLimpo(a1 - r)], grau: r === 0 ? 0 : 1, poli: true };
    }
    if (st.tipo === 'multiplica') {
      const a1 = st.a1, q = st.q;
      return { fonte: 'numeros', tipo: 'multiplica', termo: n => seqLimpo(a1 * Math.pow(q, n - 1)), regra: seqGeoTexto(a1, q), lin: q === 1 ? [0, a1] : null, grau: q === 1 ? 0 : null, poli: q === 1, q, a1 };
    }
    const e = lerExpressao(st.termoGeral);
    if (!e.ast) return { fonte: 'numeros', tipo: 'expressao', invalida: true, termo: () => NaN, regra: '', poli: false };
    return { fonte: 'numeros', tipo: 'expressao', termo: n => seqLimpo(avaliarExpr(e.ast, n)), regra: e.texto, grau: e.grau, poli: e.grau !== null, letra: e.letra };
  }
  // Diferenças (e diferenças das diferenças, e razões) entre os termos das posições 1 a k.
  function seqDiferencas(sq, k) {
    const t = []; for (let i = 1; i <= k; i++) t.push(sq.termo(i));
    const d1 = t.slice(1).map((v, i) => seqLimpo(v - t[i]));
    const d2 = d1.slice(1).map((v, i) => seqLimpo(v - d1[i]));
    const razoes = t.slice(1).map((v, i) => (t[i] !== 0 ? seqLimpo(v / t[i]) : NaN));
    const constante = d1.every(v => seqIgual(v, d1[0]));
    return { t, d1, d2, razoes, constante, d2constante: !constante && d2.every(v => seqIgual(v, d2[0])), razaoConstante: razoes.every(v => isFinite(v) && seqIgual(v, razoes[0])) };
  }
  // Confere a expressão nas posições 1 a 20 (e na posição n): onde ela dá o termo e onde falha.
  function seqTestar(e, sq, n) {
    const pos = []; for (let i = 1; i <= SEQ_POS_TESTE; i++) pos.push(i);
    if (n > SEQ_POS_TESTE) pos.push(n);
    const linhas = pos.map(k => { const obtido = seqLimpo(avaliarExpr(e.ast, k)), esperado = sq.termo(k); return { n: k, obtido, esperado, ok: seqIgual(obtido, esperado) }; });
    const falha = linhas.find(l => !l.ok) || null;
    // equivalente de verdade (para todo n): as duas são polinômios e coincidem em mais posições que o grau
    const equivalente = !falha && sq.poli && e.grau !== null && Math.max(e.grau, sq.grau === null ? 99 : sq.grau) < SEQ_POS_TESTE;
    return { linhas, falha, confere: !falha, equivalente };
  }
  function seqComparar(e1, e2, n) {
    const pos = []; for (let i = 1; i <= SEQ_POS_TESTE; i++) pos.push(i);
    if (n > SEQ_POS_TESTE) pos.push(n);
    const dif = pos.find(k => !seqIgual(seqLimpo(avaliarExpr(e1.ast, k)), seqLimpo(avaliarExpr(e2.ast, k))));
    return { iguais: dif === undefined, n: dif, v1: dif === undefined ? null : seqLimpo(avaliarExpr(e1.ast, dif)), v2: dif === undefined ? null : seqLimpo(avaliarExpr(e2.ast, dif)),
      equivalentes: dif === undefined && e1.grau !== null && e2.grau !== null && Math.max(e1.grau, e2.grau) < SEQ_POS_TESTE };
  }
  // Em que posição aparece o número V? Contas no padrão da escola (equação do 1º grau, raiz…).
  function seqProcurar(sq, V, st) {
    st = st || state.seq;
    const pos = n => n >= 1 && n <= SEQ_N_MAX && Number.isInteger(n);
    if (sq.lin && !(sq.fonte === 'numeros' && sq.tipo === 'expressao')) {
      const [a, b] = sq.lin;
      if (a === 0) return seqIgual(V, b) ? { achou: true, n: 1, todas: true, passos: [`Todos os termos valem ${num(b)}: ${num(V)} aparece em todas as posições.`] } : { achou: false, passos: [`Todos os termos valem ${num(b)}: ${num(V)} não aparece.`] };
      const passos = [`${sq.regra} = ${num(V)}`];
      if (b !== 0) passos.push(`${seqCoefN(a)} = ${num(V)} ${b > 0 ? MENOS : '+'} ${num(Math.abs(b))} = ${num(seqLimpo(V - b))}`);
      const nr = seqLimpo((V - b) / a), n = Math.round(nr), inteiro = seqIgual(nr, n);
      if (a !== 1) passos.push(`n = ${parN(seqLimpo(V - b))} ÷ ${parN(a)} ${inteiro ? '= ' + num(n) : (numAprox(nr, 2).startsWith('≈') ? numAprox(nr, 2) : '= ' + numAprox(nr, 2))}`);
      if (inteiro && pos(n)) return { achou: true, n, passos };
      passos.push(!inteiro ? `${numAprox(nr, 2).replace('≈ ', '')} não é posição (as posições são 1, 2, 3, …): ${num(V)} não aparece na sequência.` : `As posições começam em 1: ${num(V)} não aparece na sequência.`);
      return { achou: false, passos };
    }
    if (sq.fonte === 'figura' && st.fig === 'quadrado') {
      const r = Math.sqrt(V), n = Math.round(r), ok = V >= 0 && n * n === V;
      const passos = ['n² = ' + num(V)];
      if (V < 0) return { achou: false, passos: passos.concat([`Um quadrado não dá número negativo: ${num(V)} não aparece.`]) };
      passos.push(ok ? `n = √${num(V)} = ${num(n)} (${num(n)} · ${num(n)} = ${num(V)})` : `√${num(V)} ${numAprox(r, 2).startsWith('≈') ? '' : '= '}${numAprox(r, 2)} não é natural: ${num(V)} não aparece.`);
      return ok && pos(n) ? { achou: true, n, passos } : { achou: false, passos };
    }
    if (sq.fonte === 'figura' && st.fig === 'triangular') {
      const n = Math.round((-1 + Math.sqrt(1 + 8 * V)) / 2), ok = V >= 1 && n * (n + 1) / 2 === V;
      const passos = [`n · (n + 1) / 2 = ${num(V)}`, `n · (n + 1) = ${num(2 * V)}`];
      if (ok) { passos.push(`n = ${num(n)}, porque ${num(n)} · ${num(n + 1)} = ${num(2 * V)}`); return pos(n) ? { achou: true, n, passos } : { achou: false, passos }; }
      const k = Math.max(1, Math.floor((-1 + Math.sqrt(1 + 8 * Math.max(V, 0))) / 2));
      passos.push(`Não há natural: ${num(k)} · ${num(k + 1)} = ${num(k * (k + 1))} e ${num(k + 1)} · ${num(k + 2)} = ${num((k + 1) * (k + 2))}. ${num(V)} não aparece.`);
      return { achou: false, passos };
    }
    // multiplica ou termo geral digitado: procura posição por posição
    const geo = sq.tipo === 'multiplica', lim = geo ? 2000 : SEQ_BUSCA_MAX;
    for (let n = 1; n <= lim; n++) {
      const t = sq.termo(n);
      if (seqIgual(t, V)) return { achou: true, n, passos: [`Posição ${num(n)}: ${seqContaN(sq, n)} = ${num(V)}`] };
      if (geo && (!isFinite(t) || (Math.abs(st.q) > 1 && Math.abs(t) > Math.abs(V)) || (Math.abs(st.q) <= 1 && n > 60))) break; // passou do número (ou não muda mais)
    }
    return { achou: false, passos: [geo ? `Nenhum termo é igual a ${num(V)}: ${num(V)} não aparece.` : `Nas posições 1 a ${num(lim)}, nenhum termo é ${num(V)}.`] };
  }

  // ---- Peças de cada figura (unidades do mundo; origem embaixo, à esquerda) ----
  // Cada peça tem o grupo da contagem: 0 = parte fixa (o "+ 1"), k = o que a figura k acrescenta
  // (nas figuras de 2 dimensões, k = fileira ou lado). Com `red`, só o começo e o fim (desenho
  // reduzido) e uma marca "…" onde ficam as partes não desenhadas.
  const SEQ_GAP = 1.3;
  function seqPalito(x1, y1, x2, y2, grupo) { return { tipo: 'palito', x1, y1, x2, y2, grupo }; }
  function seqFaixa(n, red) { // índices 0..n da direção que cresce → coordenada, com o vão do desenho reduzido
    return g => (!red || g <= 3 ? g : g - (n - 2) + 3 + SEQ_GAP);
  }
  function seqUnidades(n, red) { const out = []; if (red) return [1, 2, 3, n - 1, n]; for (let k = 1; k <= n; k++) out.push(k); return out; }
  function figPalitos(n, red) {
    const c = seqFaixa(n, red), p = [seqPalito(0, 0, 0, 1, 0)], marcas = [];
    if (red) { p.push(seqPalito(c(n - 2), 0, c(n - 2), 1, n - 2)); marcas.push({ x: 3 + SEQ_GAP / 2, y: 0.5 }); }
    seqUnidades(n, red).forEach(k => {
      p.push(seqPalito(c(k - 1), 1, c(k), 1, k), seqPalito(c(k - 1), 0, c(k), 0, k), seqPalito(c(k), 0, c(k), 1, k));
    });
    return { pecas: p, extras: [], marcas };
  }
  function figTriangulos(n, red) {
    const H = Math.sqrt(3) / 2, p = [], marcas = [];
    const S = red ? (n - 2) / 2 - (2 + SEQ_GAP) : 0;
    const B = (m, i) => [m - (red && i >= n - 2 ? S : 0), 0], T = (m, i) => [m + 0.5 - (red && i >= n - 2 ? S : 0), H];
    const pal = (u, v, g) => seqPalito(u[0], u[1], v[0], v[1], g);
    const lista = red ? [0, 1, 2, n - 2, n - 1] : seqUnidades(n, false).map(k => k - 1);
    lista.forEach(i => {
      const k = i + 1, primeiro = i === 0 || (red && i === n - 2);
      if (i % 2 === 0) {
        const m = i / 2;
        if (primeiro) p.push(pal(T(m, i), B(m, i), i === 0 ? 0 : i));
        p.push(pal(B(m, i), B(m + 1, i), k), pal(B(m + 1, i), T(m, i), k));
      } else {
        const m = (i - 1) / 2;
        if (primeiro) p.push(pal(B(m + 1, i), T(m, i), i));
        p.push(pal(T(m, i), T(m + 1, i), k), pal(T(m + 1, i), B(m + 1, i), k));
      }
    });
    if (red) marcas.push({ x: 2 + SEQ_GAP / 2, y: H / 2 });
    return { pecas: p, extras: [], marcas };
  }
  function figHexagonos(n, red) {
    const R = 0.6, w = Math.sqrt(3) * R, p = [], marcas = [];
    const S = red ? (n - 2) * w - (3 * w + SEQ_GAP) : 0;
    const lista = red ? [0, 1, 2, n - 2, n - 1] : seqUnidades(n, false).map(k => k - 1);
    lista.forEach(i => {
      const dx = red && i >= n - 2 ? S : 0, X = mx => mx * w / 2 - dx, Y = my => my * R / 2;
      const V = [[2 * i + 1, 0], [2 * i + 2, 1], [2 * i + 2, 3], [2 * i + 1, 4], [2 * i, 3], [2 * i, 1]];
      for (let j = 0; j < 6; j++) {
        const esquerda = j === 4;
        if (esquerda && !(i === 0 || (red && i === n - 2))) continue; // lado aproveitado do hexágono anterior
        const a = V[j], b = V[(j + 1) % 6];
        p.push(seqPalito(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), esquerda ? i : i + 1));
      }
    });
    if (red) marcas.push({ x: 3 * w + SEQ_GAP / 2, y: R });
    return { pecas: p, extras: [], marcas };
  }
  function figMesas(n, red) {
    const c = seqFaixa(n, red), p = [], extras = [], marcas = [], d = 0.44;
    p.push({ tipo: 'cadeira', x: -d, y: 0.5, grupo: 0 }, { tipo: 'cadeira', x: c(n) + d, y: 0.5, grupo: 0 });
    seqUnidades(n, red).forEach(k => {
      const x0 = c(k - 1), x1 = c(k), xm = (x0 + x1) / 2;
      extras.push({ tipo: 'mesa', x0: x0 + 0.02, x1: x1 - 0.02, y0: 0, y1: 1 });
      p.push({ tipo: 'cadeira', x: xm, y: 1 + d, grupo: k }, { tipo: 'cadeira', x: xm, y: -d, grupo: k });
    });
    if (red) marcas.push({ x: 3 + SEQ_GAP / 2, y: 0.5 });
    return { pecas: p, extras, marcas };
  }
  function figCruz(n, red) {
    const s = 0.8, dd = seqFaixa(n, red), p = [{ tipo: 'cubo', x: 0, y: 0, grupo: 0 }], marcas = [];
    seqUnidades(n, red).forEach(k => {
      const d = dd(k) * s;
      p.push({ tipo: 'cubo', x: d, y: 0, grupo: k }, { tipo: 'cubo', x: -d, y: 0, grupo: k }, { tipo: 'cubo', x: 0, y: d, grupo: k }, { tipo: 'cubo', x: 0, y: -d, grupo: k });
    });
    if (red) { const m = (3.5 + SEQ_GAP / 2) * s; marcas.push({ x: m, y: 0 }, { x: -m, y: 0 }, { x: 0, y: m, vertical: true }, { x: 0, y: -m, vertical: true }); }
    return { pecas: p, extras: [], marcas };
  }
  // Coordenada de uma grade 0..n com o vão do desenho reduzido (mantém 0, 1, 2 e n − 2, n − 1, n).
  function seqGrade(n, red) { return g => (!red || g <= 2 ? g : g - (n - 2) + 3 + SEQ_GAP * 0.8); }
  function seqMantem(n, red) { return g => !red || g <= 2 || g >= n - 2; }
  function figMoldura(n, red) {
    const e = 0.7, c = seqGrade(n, red), ok = seqMantem(n, red), p = [], marcas = [];
    const bola = (a, b, g) => { if (ok(a) && ok(b)) p.push({ tipo: 'bola', x: c(a) * e, y: c(b) * e, grupo: g }); };
    for (let a = 0; a < n; a++) bola(a, 0, 1);
    for (let b = 0; b < n; b++) bola(n, b, 2);
    for (let a = 1; a <= n; a++) bola(a, n, 3);
    for (let b = 1; b <= n; b++) bola(0, b, 4);
    if (red) { const m = (2.5 + SEQ_GAP * 0.4) * e, fim = c(n) * e; marcas.push({ x: m, y: 0 }, { x: m, y: fim }, { x: 0, y: m, vertical: true }, { x: fim, y: m, vertical: true }); }
    return { pecas: p, extras: [], marcas };
  }
  function figQuadrado(n, red) {
    const e = 0.7, c = seqGrade(n - 1, red), ok = seqMantem(n - 1, red), p = [], marcas = [];
    for (let b = 0; b < n; b++) for (let a = 0; a < n; a++) if (ok(a) && ok(b)) p.push({ tipo: 'bola', x: c(a) * e, y: c(b) * e, grupo: b + 1 });
    if (red) { const m = (2.5 + SEQ_GAP * 0.4) * e; marcas.push({ x: m, y: m, diagonal: true }); }
    return { pecas: p, extras: [], marcas };
  }
  function figTriangular(n, red) {
    const e = 0.7, v = 0.62, p = [], marcas = [];
    const filas = red ? [1, 2, 3, n - 1, n] : seqUnidades(n, false);
    const idx = f => (!red || f <= 3 ? f - 1 : f - (n - 1) + 3 + SEQ_GAP * 0.8);
    const largo = (4 + SEQ_GAP) * e; // largura das fileiras compridas no desenho reduzido
    filas.forEach(f => {
      const y = -idx(f) * v;
      if (red && f >= n - 1) {
        for (let k = 0; k < 3; k++) p.push({ tipo: 'bola', x: -largo / 2 + k * e, y, grupo: f });
        for (let k = 0; k < 2; k++) p.push({ tipo: 'bola', x: largo / 2 - k * e, y, grupo: f });
        marcas.push({ x: 0.5 * e, y });
      } else for (let k = 0; k < f; k++) p.push({ tipo: 'bola', x: (k - (f - 1) / 2) * e, y, grupo: f });
    });
    if (red) marcas.push({ x: 0, y: -(2.5 + SEQ_GAP * 0.4) * v, vertical: true });
    return { pecas: p, extras: [], marcas };
  }
  const SEQ_GERA = { palitos: figPalitos, triangulos: figTriangulos, hexagonos: figHexagonos, mesas: figMesas, cruz: figCruz, moldura: figMoldura, quadrado: figQuadrado, triangular: figTriangular };
  // Quantas peças o desenho reduzido mostra (o teste confere com a contagem na cena).
  function seqFigura(fig, n) {
    const d = SEQ_FIG[fig], red = n > d.teto, f = SEQ_GERA[fig](n, red);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    const inc = (x, y, m) => { x0 = Math.min(x0, x - m); x1 = Math.max(x1, x + m); y0 = Math.min(y0, y - m); y1 = Math.max(y1, y + m); };
    f.pecas.forEach(q => {
      if (q.tipo === 'palito') { inc(q.x1, q.y1, 0.07); inc(q.x2, q.y2, 0.07); }
      else inc(q.x, q.y, q.tipo === 'cubo' ? 0.4 : q.tipo === 'cadeira' ? 0.22 : 0.3);
    });
    f.extras.forEach(m => { inc(m.x0, m.y0, 0); inc(m.x1, m.y1, 0); });
    f.marcas.forEach(m => inc(m.x, m.y, 0.3));
    return Object.assign(f, { red, termo: d.termo(n), x0, x1, y0, y1 });
  }
  // ======== SEQUÊNCIAS: FUNÇÕES PURAS — fim ========

  // ---- Análise do que a aba mostra agora (uma vez por reconstrução) ----
  function seqAnalisar() {
    const st = state.seq, sq = seqAtual(st), n = st.n;
    const dif = sq.invalida ? null : seqDiferencas(sq, 6);
    const exprs = st.expr.map(t => (t ? lerExpressao(t) : { vazio: true }));
    const testes = exprs.map(e => (e.ast && !sq.invalida ? seqTestar(e, sq, n) : null));
    const comp = exprs[0].ast && exprs[1].ast ? seqComparar(exprs[0], exprs[1], n) : null;
    const termoN = sq.invalida ? NaN : sq.termo(n);
    return { st, sq, n, dif, exprs, testes, comp, termoN, red: st.fonte === 'figura' && n > SEQ_FIG[st.fig].teto };
  }
  // (seqUltima e seqLayout ficam no bloco de estado, no começo do arquivo)

  // ---- Desenho ----
  const SEQ_GEO = {
    caixa: sharedGeo(new THREE.BoxGeometry(1, 1, 1)),
    bola: sharedGeo(new THREE.SphereGeometry(1, 18, 12)),
    cadeira: sharedGeo(new THREE.CylinderGeometry(1, 1, 1, 18).rotateX(Math.PI / 2)), // eixo para a frente: de frente, um disco
  };
  const SEQ_COR_FIXA = 0xffc72c, SEQ_CORES = [0x4fc3f7, 0xe0483e];
  const SEQ_TIPO_PECA = { palitos: 'palito', triangulos: 'palito', hexagonos: 'palito', mesas: 'cadeira', cruz: 'cubo', moldura: 'bola', quadrado: 'bola', triangular: 'bola' };
  function seqCorPeca(def, grupo, revelar, ehMoldura) {
    if (!revelar) return def.cor;
    if (grupo === 0 && !ehMoldura) return SEQ_COR_FIXA;
    return SEQ_CORES[grupo % 2];
  }
  // Tamanho dos rótulos na tela (px): o mesmo em qualquer figura; maior na TV e no modo aula.
  function seqRotuloPx() {
    const W = window.innerWidth || 1366;
    let px = W >= 1600 ? 19 : (W <= 900 ? 13 : 15);
    if (Lab.aula && Lab.aula.ativo) px *= 1.2;
    return px;
  }
  function seqLargura(texto, hl) { return getLabelTexture(texto, '#fdf9f1', 'rgba(10,28,58,0.85)', 54, true).aspect * hl; }
  function seqSprite(texto, hl, op) {
    op = op || {};
    const sp = makeTextSprite(texto, { scale: hl / 0.62, color: op.color || '#fdf9f1', bg: op.bg || 'rgba(10,28,58,0.85)', fontSize: 54 });
    return sp;
  }
  // Uma "coisa" da fileira: figura k, cartão do termo k ou "…" (com os rótulos embaixo).
  // Fase 7c: o desenho é medido muitas vezes (áreas, tamanhos de rótulo, com e sem o letreiro): a parte que não
  // depende de hl (figuras, textos e larguras dos rótulos por unidade de hl) é feita uma vez por análise.
  function seqItens(A, hl, compacto) {
    const cache = A.itensBase || (A.itensBase = {}), chave = compacto ? 'c' : 'n';
    const base = cache[chave] || (cache[chave] = seqItensBase(A, compacto));
    return base.map(b => {
      const it = Object.assign({}, b);
      if (b.tipo === 'cartao') { it.w = Math.max(1.5, b.vwPorHl * hl + 0.5); it.h = Math.max(1.0, hl * 2.3); }
      return it;
    });
  }
  function seqItensBase(A, compacto) {
    const st = A.st, sq = A.sq, n = A.n, itens = [];
    const fig = st.fonte === 'figura';
    let posicoes;
    if (fig) posicoes = n <= 3 ? [1, 2, 3] : n === 4 ? [1, 2, 3, 4] : [1, 2, 3, '…', n];
    else posicoes = n <= 5 ? [1, 2, 3, 4, 5] : n === 6 ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5, '…', n];
    posicoes.forEach(k => {
      if (k === '…') { itens.push({ tipo: 'gap', w: 1.2, h: 0.8, rotulos: [] }); return; }
      const termo = sq.termo(k), ehN = k === n, rot = [];
      let it;
      if (fig) {
        const figs = A.figs || (A.figs = {}), f = figs[k] || (figs[k] = seqFigura(st.fig, k));
        it = { tipo: 'fig', k, f, w: f.x1 - f.x0, h: f.y1 - f.y0 };
        rot.push({ t: `Figura ${num(k)}`, destaque: ehN });
        rot.push({ t: `${seqNum(termo)} ${seqUn(sq.def, termo)}` });
        if (f.red && !compacto) rot.push({ t: '(desenho reduzido)', fraco: true }); // compacto (7c): o "…" da figura e o painel dizem
      } else {
        const valor = seqNum(termo);
        it = { tipo: 'cartao', k, valor, vwPorHl: seqLargura(valor, 1.35) }; // w e h dependem de hl (seqItens)
        rot.push({ t: `posição ${num(k)}`, destaque: ehN });
      }
      A.testes.forEach((te, i) => {
        if (!te) return;
        const v = seqLimpo(avaliarExpr(A.exprs[i].ast, k)), ok = seqIgual(v, termo);
        rot.push({ t: `${A.testes.filter(Boolean).length > 1 ? 'AB'[i] + ': ' : ''}${ok ? '✓' : '✗'} ${seqNum(v)}`, ok, falha: !ok });
      });
      it.rotulos = rot;
      it.lwPorHl = Math.max(0, ...rot.map(r => seqLargura(r.t, 1)));
      itens.push(it);
    });
    // diferença entre vizinhos (só entre posições seguidas)
    for (let i = 1; i < itens.length; i++) {
      const a = itens[i - 1], b = itens[i];
      if (a.tipo === 'gap' || b.tipo === 'gap') continue;
      const ta = sq.termo(a.k), tb = sq.termo(b.k);
      let t;
      if (!fig && st.tipo === 'multiplica' && ta !== 0) t = '×' + (st.q < 0 ? '(' + num(st.q) + ')' : num(st.q));
      else t = seqSinal(seqLimpo(tb - ta));
      b.difAntes = t;
    }
    return itens;
  }
  // Fileiras: uma (o mais comum) ou duas (celular em pé: 1, 2, 3 em cima; o resto embaixo).
  // Fase 7c: (1) o desenho é montado para a área livre em que vai ficar (as de areasSeq: fora do letreiro, dos botões
  // da vista e da caneta; antes era o freeRect() inteiro e o enquadramento depois o espremia numa área menor) — a de
  // figura maior; (2) numa área baixa (celular no modo aula com a gaveta aberta) os rótulos (≈15,6 px, 3 a 9 linhas)
  // não cabiam e a figura ia a 0 px de altura: os rótulos diminuem (85%, 70%, até 10 px) até a figura ter ≥ 25% da
  // altura da área (no máximo 28 px); se nem assim, o desenho fica "compacto": sem a linha "(desenho reduzido)" (o
  // "…" da figura, o letreiro e Resultados dizem) e com o cartão "Regra: …" na linha das diferenças, à direita (se
  // não couber ali, fica só em Resultados; recolhida a gaveta, a cena cresce e ele volta ao lugar de sempre), com os
  // rótulos de novo de 15,6 px a 10 px; se nem assim, fica o primeiro desenho (rótulos maiores, sem compactar) com a
  // figura de pelo menos 90% da maior possível. Com `areas`, só as monta (sem conferir o letreiro): é como
  // seqLetreiroSemLugar compara com e sem o letreiro.
  const SEQ_ROTULO_MIN = 10;
  function seqMontarLayout(A, areas) {
    if (!areas) {
      conferirApertoLetreiro(); areas = areasSeq(seqBaseLivre());
      if (!areas || !areas.length) areas = [freeRect()];
    }
    let melhor = null;
    areas.forEach(f => { const m = seqLayoutNaArea(A, f); if (!melhor || seqPior(melhor, m) || (!seqPior(m, melhor) && m.figPx > melhor.figPx * (1 + 1e-9))) melhor = m; });
    return melhor;
  }
  // `a` é pior que `b` sem olhar o tamanho da figura: não chegou ao mínimo dela, ficou compacto ou com rótulos menores.
  function seqPior(a, b) {
    if (a.ok !== b.ok) return !a.ok;
    if (a.compacto !== b.compacto) return a.compacto;
    return a.p < b.p - 1e-9;
  }
  function seqLayoutNaArea(A, f) {
    const fw = Math.max(50, f.w - f.l - f.r), fh = Math.max(50, f.h - f.t - f.b), px0 = seqRotuloPx();
    const pMin = Math.min(px0, SEQ_ROTULO_MIN), ps = [px0];
    [0.85, 0.7].forEach(k => { const p = Math.max(pMin, px0 * k); if (p < ps[ps.length - 1] - 1e-9) ps.push(p); });
    if (ps[ps.length - 1] > pMin + 1e-9) ps.push(pMin);
    const figMin = Math.min(28, 0.25 * fh), tentados = [];
    for (const compacto of [false, true]) for (const p of ps) {
      const m = seqLayoutComRotulo(A, fw, fh, p, compacto);
      m.p = p; m.compacto = compacto; m.figPx = m.esc * Math.max(...m.rows.map(r => r.hFig)); m.ok = m.figPx >= figMin - 1e-9; m.area = f;
      if (m.ok) return m;
      tentados.push(m);
    }
    // nenhum chega ao mínimo: o primeiro (rótulos maiores, sem compactar) com figura de ≥ 90% da maior
    const maior = Math.max(...tentados.map(m => m.figPx));
    return tentados.find(m => m.figPx >= 0.9 * maior - 1e-9);
  }
  function seqLayoutComRotulo(A, fw, fh, px, compacto) {
    const regraPedida = A.st.revelar && !A.sq.invalida, regra = regraPedida && !compacto;
    const medir = (hl, linhas) => {
      const itens = seqItens(A, hl, compacto), gx = Math.max(0.7, 1.3 * hl), lh = 1.3 * hl;
      itens.forEach(it => { it.lw = (it.lwPorHl || 0) * hl; it.slot = Math.max(it.w, it.lw); });
      const fil = linhas === 1 ? [itens] : (() => { const corte = A.st.fonte === 'figura' ? 3 : 5; return itens.length > corte ? [itens.slice(0, corte), itens.slice(corte)] : [itens]; })();
      let W = 0, H = 0;
      const rows = fil.map(row => {
        const w = row.reduce((s, it) => s + it.slot, 0) + gx * (row.length - 1);
        const hFig = Math.max(...row.map(it => it.h)), nl = Math.max(...row.map(it => it.rotulos.length));
        const h = 1.5 * hl + hFig + 0.35 + nl * lh; // diferença em cima, figura, rótulos embaixo
        W = Math.max(W, w); H += h;
        return { row, w, h, hFig };
      });
      H += hl * 0.8 * (rows.length - 1);
      if (regra) H += 1.6 * hl;
      return { itens, rows, W: W + 0.6, H: H + 0.6, gx, lh, hl };
    };
    let melhor = null;
    [1, 2].forEach(linhas => {
      let hl = 0.4, m = null;
      for (let it = 0; it < 7; it++) { m = medir(hl, linhas); const s = Math.min(fw / m.W, fh / m.H); hl = THREE.MathUtils.clamp(px / s, 0.05, 50); }
      m = medir(hl, linhas);
      m.esc = Math.min(fw / m.W, fh / m.H);
      if (linhas === 2 && m.rows.length < 2) return;
      if (!melhor || m.esc > melhor.esc * 1.08) melhor = m;
    });
    // compacto: o cartão "Regra: …" sai da linha de cima e vai para a linha das diferenças, à direita, por cima das
    // figuras que não têm diferença antes ("…" e a figura n), se couber ali; senão, fica de fora (está em Resultados)
    let regraNaFileira = false;
    if (regraPedida && compacto) {
      const R = melhor.rows[melhor.rows.length - 1], hl = melhor.hl, gx = melhor.gx, wR = seqLargura(`Regra: ${A.sq.regra}`, hl);
      let x = -R.w / 2, ini = -R.w / 2;
      R.row.forEach(it => { if (it.difAntes) ini = Math.max(ini, x - gx / 2 + seqLargura(it.difAntes, hl) / 2 + 0.3 * hl); x += it.slot + gx; });
      regraNaFileira = R.w / 2 - ini >= wR - 1e-9;
      melhor.regraX = R.w / 2 - wR / 2;
    }
    return Object.assign(melhor, { regra: regra || regraNaFileira, regraNaFileira });
  }
  function buildSeqGroup(A) {
    const g = new THREE.Group(), st = A.st, sq = A.sq;
    const L = seqMontarLayout(A), hl = L.hl;
    let y = L.H / 2 - 0.3;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    const inc = (xa, ya, xb, yb) => { x0 = Math.min(x0, xa, xb); x1 = Math.max(x1, xa, xb); y0 = Math.min(y0, ya, yb); y1 = Math.max(y1, ya, yb); };
    const rotulo = (texto, x, yy, op) => {
      const sp = seqSprite(texto, hl, op);
      sp.position.set(x, yy, 0.6);
      sp.userData.seqRotulo = op && op.papel || 'rotulo';
      g.add(sp);
      inc(x - sp.userData.bw / 2, yy - sp.userData.bh / 2, x + sp.userData.bw / 2, yy + sp.userData.bh / 2);
      return sp;
    };
    if (L.regra && !L.regraNaFileira) {
      const sp = rotulo(`Regra: ${sq.regra}`, 0, y - 0.6 * hl, { color: '#0a1c3a', bg: 'rgba(255,199,44,0.95)', papel: 'regra' });
      sp.userData.regra = sq.regra;
      y -= 1.6 * hl;
    }
    const revelar = st.revelar, def = sq.def, tipoPeca = st.fonte === 'figura' ? SEQ_TIPO_PECA[st.fig] : null;
    L.rows.forEach((R, ri) => {
      if (ri > 0) y -= hl * 0.8;
      let x = -R.w / 2;
      const yDif = y - 0.75 * hl, yBase = y - 1.5 * hl - R.hFig; // base da figura (embaixo)
      R.row.forEach((it, ii) => {
        const cx = x + it.slot / 2;
        if (it.difAntes) {
          const xm = x - L.gx / 2;
          rotulo(it.difAntes, xm, yDif, { color: '#0a1c3a', bg: 'rgba(240,137,28,0.95)', papel: 'diferenca' }).userData.diferenca = it.difAntes;
        }
        if (it.tipo === 'gap') {
          rotulo('…', cx, yBase + R.hFig / 2, { papel: 'reticencias' });
        } else if (it.tipo === 'fig') {
          const f = it.f, fg = new THREE.Group();
          fg.userData.seqFigura = { k: it.k, termo: f.termo, reduzida: f.red, desenhadas: f.pecas.length };
          const ox = cx - (f.x0 + f.x1) / 2, oy = yBase + (R.hFig - it.h) / 2 - f.y0;
          f.pecas.forEach(q => {
            const cor = seqCorPeca(def, q.grupo, revelar, st.fig === 'moldura');
            let m;
            if (q.tipo === 'palito') {
              const dx = q.x2 - q.x1, dy = q.y2 - q.y1, len = Math.hypot(dx, dy);
              m = new THREE.Mesh(SEQ_GEO.caixa, stdMat(cor));
              m.scale.set(len + 0.06, 0.11, 0.11);
              m.position.set(ox + (q.x1 + q.x2) / 2, oy + (q.y1 + q.y2) / 2, 0);
              m.rotation.z = Math.atan2(dy, dx);
            } else if (q.tipo === 'cubo') {
              m = new THREE.Mesh(SEQ_GEO.caixa, stdMat(cor));
              m.scale.set(0.76, 0.76, 0.76);
              m.position.set(ox + q.x, oy + q.y, 0);
            } else if (q.tipo === 'cadeira') {
              m = new THREE.Mesh(SEQ_GEO.cadeira, stdMat(cor));
              m.scale.set(0.22, 0.22, 0.3);
              m.position.set(ox + q.x, oy + q.y, 0);
            } else {
              m = new THREE.Mesh(SEQ_GEO.bola, stdMat(cor));
              m.scale.setScalar(0.28);
              m.position.set(ox + q.x, oy + q.y, 0);
            }
            m.userData.peca = { k: it.k, grupo: q.grupo, tipo: q.tipo };
            fg.add(m);
          });
          f.extras.forEach(e => {
            const m = new THREE.Mesh(SEQ_GEO.caixa, stdMat(0x8b5a2b));
            m.scale.set(e.x1 - e.x0, e.y1 - e.y0, 0.5);
            m.position.set(ox + (e.x0 + e.x1) / 2, oy + (e.y0 + e.y1) / 2, -0.1);
            m.userData.mesa = true;
            fg.add(m);
          });
          f.marcas.forEach(mk => {
            const sp = seqSprite(mk.vertical ? '⋮' : mk.diagonal ? '⋱' : '…', hl * 0.9, { bg: 'rgba(10,28,58,0.0)' });
            sp.position.set(ox + mk.x, oy + mk.y, 0.6);
            sp.userData.seqRotulo = 'reticencias';
            fg.add(sp);
          });
          if (it.k === A.n) { // moldura da figura n
            const pad = 0.18, w = f.x1 - f.x0 + 2 * pad, h = f.y1 - f.y0 + 2 * pad;
            const pts = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2], [-w / 2, -h / 2]].map(([a, b]) => new THREE.Vector3(cx + a, oy + (f.y0 + f.y1) / 2 + b, -0.45));
            const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xffc72c }));
            ln.userData.molduraN = true;
            fg.add(ln);
            inc(cx - w / 2, oy + (f.y0 + f.y1) / 2 - h / 2, cx + w / 2, oy + (f.y0 + f.y1) / 2 + h / 2);
          }
          g.add(fg);
          inc(ox + f.x0, oy + f.y0, ox + f.x1, oy + f.y1);
        } else { // cartão do termo
          const m = new THREE.Mesh(SEQ_GEO.caixa, stdMat(it.k === A.n ? 0xc7372e : 0x163a72));
          const h = it.h, cy = yBase + R.hFig / 2;
          m.scale.set(it.w, h, 0.2);
          m.position.set(cx, cy, 0);
          m.userData.cartao = { k: it.k, valor: it.valor };
          g.add(m);
          const sp = seqSprite(it.valor, hl * 1.35);
          sp.position.set(cx, cy, 0.6);
          sp.userData.seqRotulo = 'valor';
          sp.userData.termo = { k: it.k, valor: it.valor };
          g.add(sp);
          inc(cx - it.w / 2, cy - h / 2, cx + it.w / 2, cy + h / 2);
        }
        let yr = yBase - 0.35 - 0.5 * hl;
        it.rotulos.forEach(r => {
          const op = r.destaque ? { color: '#0a1c3a', bg: 'rgba(255,199,44,0.95)' } : r.ok ? { color: '#0a1c3a', bg: 'rgba(62,207,142,0.95)' } : r.falha ? { color: '#ffffff', bg: 'rgba(199,55,46,0.95)' } : r.fraco ? { color: '#a9b7d1' } : null;
          const sp = rotulo(r.t, cx, yr, Object.assign({ papel: r.ok !== undefined || r.falha ? 'teste' : 'rotulo' }, op || {}));
          sp.userData.k = it.k;
          yr -= L.lh;
        });
        x += it.slot + L.gx;
      });
      if (L.regraNaFileira && ri === L.rows.length - 1) { // compacto (7c): na linha das diferenças, à direita
        const sp = rotulo(`Regra: ${sq.regra}`, L.regraX, yDif, { color: '#0a1c3a', bg: 'rgba(255,199,44,0.95)', papel: 'regra' });
        sp.userData.regra = sq.regra;
      }
      y -= R.h;
    });
    seqLayout = { x0, x1, y0, y1, hl, linhas: L.rows.length };
    return g;
  }

  // ---- Painel, letreiro e controles ----
  function seqTabelaHTML(A) {
    const sq = A.sq, n = A.n, fig = A.st.fonte === 'figura';
    if (sq.invalida) return '<span style="color:var(--ink-soft)">Digite o termo geral (por exemplo, n² + 1) para ver os termos.</span>';
    const pos = [1, 2, 3, 4, 5, 6];
    if (n > 7) pos.push('…', n); else if (n === 7) pos.push(7);
    const cel = (v, cls) => `<td${cls ? ` class="${cls}"` : ''}>${v}</td>`;
    const lin = [];
    lin.push(`<tr><th>${fig ? 'Figura' : 'Posição'}</th>${pos.map(k => cel(k === '…' ? '…' : num(k), k === n ? 'seq-n' : '')).join('')}</tr>`);
    lin.push(`<tr><th>${fig ? 'Quantidade' : 'Termo'}</th>${pos.map(k => cel(k === '…' ? '…' : seqNum(sq.termo(k)), k === n ? 'seq-n' : '')).join('')}</tr>`);
    const difDe = (k, i) => (i === 0 || k === '…' || pos[i - 1] === '…' ? '' : seqSinal(seqLimpo(sq.termo(k) - sq.termo(pos[i - 1]))));
    lin.push(`<tr class="seq-dif"><th>Diferença</th>${pos.map((k, i) => cel(difDe(k, i))).join('')}</tr>`);
    if (A.dif && !A.dif.constante && A.dif.d2constante) {
      const d2 = (k, i) => (i < 2 || k === '…' || pos[i - 1] === '…' || pos[i - 2] === '…' ? '' : seqSinal(seqLimpo(sq.termo(k) - 2 * sq.termo(pos[i - 1]) + sq.termo(pos[i - 2]))));
      lin.push(`<tr class="seq-dif"><th>Diferença das diferenças</th>${pos.map((k, i) => cel(d2(k, i))).join('')}</tr>`);
    }
    A.testes.forEach((te, i) => {
      if (!te) return;
      const e = A.exprs[i];
      lin.push(`<tr><th>${e.texto}</th>${pos.map(k => {
        if (k === '…') return cel('…');
        const v = seqLimpo(avaliarExpr(e.ast, k)), ok = seqIgual(v, sq.termo(k));
        return cel(`${ok ? '✓' : '✗'} ${seqNum(v)}`, ok ? 'seq-ok' : 'seq-falha');
      }).join('')}</tr>`);
    });
    return `<table class="prop-table seq-tabela">${lin.join('')}</table>`;
  }
  function seqDifTexto(A) {
    const d = A.dif;
    if (!d) return '—';
    if (A.st.fonte === 'numeros' && A.st.tipo === 'multiplica') return d.razaoConstante ? `×${A.st.q < 0 ? '(' + num(A.st.q) + ')' : num(A.st.q)} (multiplica sempre pelo mesmo)` : `${d.d1.slice(0, 4).map(seqSinal).join(', ')} (não é constante)`;
    if (d.constante) return `${seqSinal(d.d1[0])} (sempre a mesma)`;
    return `${d.d1.slice(0, 4).map(seqSinal).join(', ')}, … (não é constante)`;
  }
  function seqRegraHTML(A) {
    const st = A.st, sq = A.sq;
    if (sq.invalida) return '';
    if (!st.revelar) return 'Primeiro a turma tenta. Depois, toque em <b>Mostrar a regra</b>: a diferença entre os termos vira o número que multiplica n.';
    const d = A.dif, out = [];
    const t1 = sq.termo(1);
    if (sq.lin && d.constante) {
      const [a, b] = sq.lin;
      if (a === 0) out.push(`Todos os termos são iguais a ${num(b)}.`);
      else {
        out.push(`A cada ${st.fonte === 'figura' ? 'figura' : 'posição'}, ${a > 0 ? 'entram' : 'saem'} ${num(Math.abs(a))}: a expressão tem <b>${seqCoefN(a)}</b>.`);
        out.push(`Na ${st.fonte === 'figura' ? 'figura' : 'posição'} 1, ${num(a)} · 1 = ${num(a)}, e o termo é ${num(t1)}: ${b === 0 ? 'não falta nada' : (b > 0 ? 'somamos ' + num(b) : 'tiramos ' + num(Math.abs(b)))}.`);
      }
    } else if (sq.fonte === 'figura') {
      out.push(`Os aumentos não são iguais (${d.d1.slice(0, 3).map(seqSinal).join(', ')}…): não é do tipo "número · n + número".`);
    } else if (st.tipo === 'multiplica') {
      out.push(`Cada termo é o anterior × ${st.q < 0 ? '(' + num(st.q) + ')' : num(st.q)}: do 1º ao termo n, multiplica-se n ${MENOS} 1 vezes.`);
    } else if (sq.grau !== null && sq.grau >= 2) {
      out.push('Os aumentos não são iguais: não é do tipo "número · n + número".');
    }
    out.push(`Regra: <b>${sq.regra}</b>${sq.fonte === 'figura' ? ' — ' + sq.porque + '.' : ''}`);
    if (st.fonte === 'numeros' && st.tipo === 'soma' && st.r !== 0) out.push(`(É o mesmo que ${num(st.a1)} + (n ${MENOS} 1) · ${parN(st.r)}: o 1º termo mais n ${MENOS} 1 saltos de ${parN(st.r)}.)`);
    const n = A.n;
    if (isFinite(A.termoN)) out.push(`Na posição ${num(n)}: ${seqContaN(sq, n)} = ${seqNum(A.termoN)}.`);
    return out.join('<br>');
  }
  // A regra com n trocado pelo número: 3 · 30 + 1; 30²; 30 · 31 / 2; 2 · 3⁴ (até 10 de expoente)
  function seqContaN(sq, n) {
    const N = num(n);
    if (sq.lin && !(sq.fonte === 'numeros' && sq.tipo === 'expressao')) {
      const [a, b] = sq.lin;
      if (a === 0) return num(b);
      const an = Math.abs(a) === 1 ? (a < 0 ? MENOS : '') + N : num(a) + ' · ' + N;
      if (b === 0) return an;
      if (a < 0 && b > 0) return `${num(b)} ${MENOS} ${Math.abs(a) === 1 ? N : num(Math.abs(a)) + ' · ' + N}`;
      return `${an} ${b < 0 ? MENOS : '+'} ${num(Math.abs(b))}`;
    }
    if (sq.fonte === 'figura') return sq.regra === 'n²' ? `${N}²` : `${N} · ${num(n + 1)} / 2`;
    if (sq.tipo === 'multiplica') return `${num(sq.a1)} · ${sq.q < 0 ? '(' + num(sq.q) + ')' : num(sq.q)}^${num(n - 1)}`.replace(/\^(\d+)$/, (m, e) => (e.length <= 2 ? [...e].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('') : '^' + e));
    return sq.regra.replace(/([a-zà-ÿ])\s*\(/gi, '$1 · (').replace(/(\d|\))\s*([a-zà-ÿ])/gi, '$1 · $2').replace(/[a-zà-ÿ]/gi, N);
  }
  function seqTesteHTML(A) {
    const ok = A.exprs.map(e => e.ast).filter(Boolean);
    if (!ok.length) return 'Digite uma expressão (por exemplo, a que a turma propôs) e toque em <b>Testar termo a termo</b>: o laboratório confere posição por posição.';
    const fig = A.st.fonte === 'figura', out = [];
    A.testes.forEach((te, i) => {
      if (!te) return;
      const e = A.exprs[i], nome = `<b>${e.texto}</b>`;
      if (te.confere) out.push(`✓ ${nome} confere em todas as posições testadas (1 a ${SEQ_POS_TESTE}${A.n > SEQ_POS_TESTE ? ' e ' + num(A.n) : ''})${te.equivalente ? ': dá sempre o mesmo número que a regra.' : '.'}`);
      else {
        const f = te.falha, un = fig ? ' ' + seqUn(A.sq.def, f.esperado) : '';
        out.push(`✗ ${nome} falha ${fig ? 'na figura' : 'na posição'} ${num(f.n)}: dá ${seqNum(f.obtido)}, mas ${fig ? 'são' : 'o termo é'} ${seqNum(f.esperado)}${un}.` +
          (f.n > 1 ? ` (Até ${fig ? 'a figura' : 'a posição'} ${num(f.n - 1)} ela conferia.)` : ''));
      }
    });
    if (A.comp) out.push(A.comp.equivalentes ? 'As duas expressões dão sempre o mesmo número: são equivalentes.' : A.comp.iguais ? `As duas dão o mesmo número nas posições 1 a ${SEQ_POS_TESTE}.` : `As duas são diferentes: na posição ${num(A.comp.n)}, A dá ${seqNum(A.comp.v1)} e B dá ${seqNum(A.comp.v2)}.`);
    return out.join('<br>');
  }
  function seqProcuraHTML(A) {
    const p = A.st.procura;
    if (!p) return 'Digite um número e toque em <b>Procurar</b>: o laboratório resolve a equação “regra = número” e diz a posição.';
    return p.passos.join('<br>') + (p.achou ? `<br><b>${num(p.V)} ${p.todas ? 'aparece em todas as posições' : 'está na posição ' + num(p.n)}</b>.` : '');
  }
  function seqLetreiro(A) {
    const st = A.st, sq = A.sq, n = A.n;
    if (sq.invalida) return 'Digite o termo geral da sequência';
    const conta = st.revelar ? seqContaN(sq, n) + ' = ' : '';
    let s = st.fonte === 'figura' ? `Figura ${num(n)}: ${conta}${seqNum(A.termoN)} ${seqUn(sq.def, A.termoN)}` : `Posição ${num(n)}: ${conta}${seqNum(A.termoN)}`;
    if (A.red) s += ' (desenho reduzido)';
    const te = A.testes[0];
    if (te) s += te.confere ? ` · ${A.exprs[0].texto} confere` : ` · ${A.exprs[0].texto} falha ${st.fonte === 'figura' ? 'na figura' : 'na posição'} ${num(te.falha.n)}`;
    return s;
  }
  function updateSeqPanel(A) {
    seqUltima = A;
    const st = A.st, sq = A.sq;
    const fig = st.fonte === 'figura';
    document.getElementById('seqStatTitulo').innerHTML = `<span class="ico">◆</span> ${fig ? SEQ_FIG[st.fig].nome : st.tipo === 'soma' ? 'Soma sempre o mesmo' : st.tipo === 'multiplica' ? 'Multiplica sempre pelo mesmo' : 'Termo geral digitado'}`;
    document.getElementById('seqTabela').innerHTML = seqTabelaHTML(A);
    document.getElementById('seqStatN').textContent = num(A.n);
    document.getElementById('seqStatTermo').textContent = sq.invalida ? '—' : seqNum(A.termoN) + (fig ? ' ' + seqUn(sq.def, A.termoN) : '');
    document.getElementById('seqStatDif').textContent = seqDifTexto(A);
    document.getElementById('seqRegraBox').innerHTML = seqRegraHTML(A);
    document.getElementById('seqTesteBox').innerHTML = seqTesteHTML(A);
    document.getElementById('seqProcuraBox').innerHTML = seqProcuraHTML(A);
    updateShapeNameBanner(seqLetreiro(A));
  }
  // Botões e caixas conforme o estado (troca de tipo, modo aula).
  function syncSeqUI() {
    const st = state.seq;
    const marca = (sel, attr, val) => document.querySelectorAll(sel).forEach(b => { const on = b.dataset[attr] === val; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    marca('.seq-fonte-btn', 'fonte', st.fonte);
    marca('.seq-fig-btn', 'fig', st.fig);
    marca('.seq-tipo-btn', 'tipo', st.tipo);
    document.getElementById('seqFigurasBox').classList.toggle('hidden', st.fonte !== 'figura');
    document.getElementById('seqNumerosBox').classList.toggle('hidden', st.fonte !== 'numeros');
    const tipo = st.fonte === 'numeros' ? st.tipo : null;
    document.getElementById('seqA1Slider').closest('.row').classList.toggle('hidden', !(tipo === 'soma' || tipo === 'multiplica'));
    document.getElementById('seqRSlider').closest('.row').classList.toggle('hidden', tipo !== 'soma');
    document.getElementById('seqQSlider').closest('.row').classList.toggle('hidden', tipo !== 'multiplica');
    document.getElementById('seqTermoGeralRow').classList.toggle('hidden', tipo !== 'expressao');
    setSliderShown('seqNSlider', 'seqNVal', st.n);
    setSliderShown('seqA1Slider', 'seqA1Val', st.a1);
    setSliderShown('seqRSlider', 'seqRVal', st.r);
    setSliderShown('seqQSlider', 'seqQVal', st.q);
    const rb = document.getElementById('seqRevelarBtn');
    rb.classList.toggle('active', !!st.revelar);
    rb.setAttribute('aria-pressed', st.revelar ? 'true' : 'false');
    rb.textContent = st.revelar ? '🙈 Esconder a regra' : '👁 Mostrar a regra (diferença e expressão)';
    ['seqExpr1', 'seqExpr2'].forEach((id, i) => { const el = document.getElementById(id); el.value = st.expr[i] || ''; seqAvisoTexto(id, '', null); });
    document.getElementById('seqTermoGeral').value = st.termoGeral || '';
    seqAvisoTexto('seqTermoGeral', '', null);
    document.getElementById('seqAlvoInput').value = st.procura ? num(st.procura.V) : '';
    seqAvisoTexto('seqAlvoInput', '', null);
  }
  function seqAvisoTexto(id, msg, tipo) {
    const box = document.getElementById(id), el = document.getElementById(id + 'Aviso');
    if (box) { box.classList.toggle('invalido', tipo === 'invalido'); box.setAttribute('aria-invalid', tipo === 'invalido' ? 'true' : 'false'); }
    if (el) { el.textContent = msg ? (tipo === 'nota' ? 'ℹ ' : '⚠ ') + msg : ''; el.classList.toggle('hidden', !msg); el.classList.toggle('nota', tipo === 'nota'); }
  }
  // Posição n: qualquer natural de 1 a 1 milhão (a figura grande é desenhada reduzida).
  function validarPosicao(v) {
    if (!Number.isInteger(v)) return `A posição é um número natural (1, 2, 3, …): ${num(v)} não é posição.`;
    if (v < 1) return `As posições começam em 1: não existe ${state.seq.fonte === 'figura' ? 'figura' : 'termo'} na posição ${num(v)}.`;
    if (v > SEQ_N_MAX) return 'Use uma posição de até 1.000.000 (1 milhão).';
    const t = seqAtual().termo(v);
    if (isFinite(t) && Math.abs(t) > SEQ_VALOR_MAX || (!isFinite(t) && !seqAtual().invalida)) return `Na posição ${num(v)} o termo passaria de 1 quatrilhão (1.000.000.000.000.000): o computador já não guarda todos os algarismos. Use uma posição menor.`;
    return null;
  }
  CAMPOS.seqNSlider = { valId: 'seqNVal', casas: 0, validar: validarPosicao, aplicar: v => { state.seq.n = v; state.seq.procura = null; },
    aviso: () => {
      const st = state.seq;
      if (st.fonte === 'figura' && st.n > SEQ_FIG[st.fig].teto) {
        const d = SEQ_FIG[st.fig], t = d.termo(st.n);
        return { msg: `Acima da figura ${d.teto} o desenho fica reduzido (o começo, “…” e o fim da figura). As contas valem para a figura ${num(st.n)} inteira: ${seqNum(t)} ${seqUn(d, t)}.`, marca: false };
      }
      const t = seqAtual().termo(st.n);
      if (!seqAtual().invalida && (!isFinite(t) || Math.abs(t) > SEQ_VALOR_MAX)) return { msg: 'Nesta posição o termo passa de 1 quatrilhão: use uma posição menor.' };
      return null;
    } };
  const seqLimite = v => (Math.abs(v) > LIMITE ? MSG_LIMITE : null);
  CAMPOS.seqA1Slider = { valId: 'seqA1Val', validar: seqLimite, aplicar: v => { state.seq.a1 = v; state.seq.procura = null; } };
  CAMPOS.seqRSlider = { valId: 'seqRVal', validar: seqLimite, aplicar: v => { state.seq.r = v; state.seq.procura = null; },
    aviso: () => (state.seq.r === 0 ? { msg: 'Somando 0, todos os termos são iguais ao 1º (sequência constante).', marca: false } : null) };
  CAMPOS.seqQSlider = { valId: 'seqQVal', validar: v => (Math.abs(v) > 1000 ? 'Use um número entre −1.000 e 1.000 para multiplicar: os termos crescem muito depressa.' : null),
    aplicar: v => { state.seq.q = v; state.seq.procura = null; },
    aviso: () => {
      const q = state.seq.q;
      if (q === 0) return { msg: 'Multiplicando por 0, todos os termos depois do 1º valem 0.', marca: false };
      if (q === 1) return { msg: 'Multiplicando por 1, todos os termos são iguais ao 1º.', marca: false };
      if (q < 0) return { msg: 'Multiplicando por um número negativo, os sinais se alternam (+, −, +, −…).', marca: false };
      return null;
    } };

  document.querySelectorAll('.seq-fonte-btn').forEach(b => b.addEventListener('click', () => { state.seq.fonte = b.dataset.fonte; state.seq.procura = null; syncSeqUI(); scheduleReframe(); }));
  document.querySelectorAll('.seq-fig-btn').forEach(b => b.addEventListener('click', () => { state.seq.fig = b.dataset.fig; state.seq.procura = null; syncSeqUI(); scheduleReframe(); }));
  document.querySelectorAll('.seq-tipo-btn').forEach(b => b.addEventListener('click', () => { state.seq.tipo = b.dataset.tipo; state.seq.procura = null; syncSeqUI(); scheduleReframe(); }));
  // Expressões da turma: guardadas como foram digitadas; erro de escrita → aviso, nada muda.
  function seqLerCaixaExpr(i) {
    const id = i === 0 ? 'seqExpr1' : 'seqExpr2', txt = document.getElementById(id).value;
    const e = lerExpressao(txt);
    if (e.erro) { seqAvisoTexto(id, e.erro, 'invalido'); return false; }
    seqAvisoTexto(id, '', null);
    state.seq.expr[i] = e.vazio ? '' : String(txt).trim();
    return true;
  }
  function seqTestarAgora() { const a = seqLerCaixaExpr(0), b = seqLerCaixaExpr(1); if (a || b) scheduleRebuild(); }
  ['seqExpr1', 'seqExpr2'].forEach((id, i) => {
    const el = document.getElementById(id);
    el.addEventListener('change', () => { if (seqLerCaixaExpr(i)) scheduleRebuild(); });
    el.addEventListener('keydown', e => { if (e.key === 'Enter') { if (seqLerCaixaExpr(i)) scheduleRebuild(); } });
  });
  document.getElementById('seqTestarBtn').addEventListener('click', seqTestarAgora);
  document.getElementById('seqLimparBtn').addEventListener('click', () => { state.seq.expr = ['', '']; syncSeqUI(); scheduleRebuild(); });
  function seqLerTermoGeral() {
    const el = document.getElementById('seqTermoGeral'), e = lerExpressao(el.value);
    if (e.erro || e.vazio) { seqAvisoTexto('seqTermoGeral', e.erro || 'Digite o termo geral, por exemplo n² + 1 ou 3n − 2.', 'invalido'); return; }
    seqAvisoTexto('seqTermoGeral', '', null);
    state.seq.termoGeral = String(el.value).trim(); state.seq.procura = null;
    const t = seqAtual().termo(state.seq.n);
    if (!isFinite(t)) seqAvisoTexto('seqTermoGeral', `Na posição ${num(state.seq.n)} a expressão não dá um número (divisão por zero?).`, 'nota');
    scheduleReframe();
  }
  document.getElementById('seqTermoGeral').addEventListener('change', seqLerTermoGeral);
  document.getElementById('seqTermoGeral').addEventListener('keydown', e => { if (e.key === 'Enter') seqLerTermoGeral(); });
  document.getElementById('seqRevelarBtn').addEventListener('click', () => { state.seq.revelar = !state.seq.revelar; syncSeqUI(); scheduleRebuild(); });
  // Procurar: em que posição aparece o número? Achou: a figura (o termo) dessa posição aparece.
  function seqProcurarAgora() {
    const el = document.getElementById('seqAlvoInput'), V = lerNumero(el.value);
    if (isNaN(V)) { seqAvisoTexto('seqAlvoInput', MSG_NAO_NUMERO, 'invalido'); return; }
    if (Math.abs(V) > SEQ_VALOR_MAX) { seqAvisoTexto('seqAlvoInput', 'Use um número de até 1 quatrilhão.', 'invalido'); return; }
    const sq = seqAtual();
    if (sq.invalida) { seqAvisoTexto('seqAlvoInput', 'Primeiro digite o termo geral da sequência.', 'invalido'); return; }
    seqAvisoTexto('seqAlvoInput', '', null);
    const r = Object.assign({ V }, seqProcurar(sq, V));
    if (r.achou && !r.todas) { state.seq.n = r.n; setSliderShown('seqNSlider', 'seqNVal', r.n); }
    state.seq.procura = r;
    scheduleRebuild();
  }
  document.getElementById('seqProcurarBtn').addEventListener('click', seqProcurarAgora);
  document.getElementById('seqAlvoInput').addEventListener('keydown', e => { if (e.key === 'Enter') seqProcurarAgora(); });

  // Vista 2D: a área livre sem os botões da vista, a caneta e o letreiro (o que custar menos à figura).
  function retanguloCaneta(f) {
    const el = document.getElementById('annotateToolbar');
    if (!el || !el.getBoundingClientRect || el.classList.contains('caneta-recolhida')) return null; // 7c: no "✏️", não ocupa a cena
    const rb = el.getBoundingClientRect(), rc = container.getBoundingClientRect();
    if (!(rb.width > 0 && rb.height > 0) || rb.width > f.w * 0.6 || rb.height > f.h * 0.6) return null;
    return { l: rb.left - rc.left, t: rb.top - rc.top, r: rb.right - rc.left, b: rb.bottom - rc.top };
  }
  // Abas ‹ › dos painéis (no computador): o rótulo que caísse embaixo delas ficaria escondido.
  function retanguloAbaPainel(id, f) {
    const el = document.getElementById(id);
    if (!el || !el.getBoundingClientRect || window.innerWidth <= 900) return null;
    const rb = el.getBoundingClientRect(), rc = container.getBoundingClientRect();
    if (!(rb.width > 0 && rb.height > 0) || rb.width > f.w * 0.3 || rb.height > f.h * 0.4) return null;
    return { l: rb.left - rc.left, t: rb.top - rc.top, r: rb.right - rc.left, b: rb.bottom - rc.top };
  }
  // `letreiro`: o retângulo dele (ou null, sem ele); sem o argumento, o de agora (recolhido no "ⓘ": nenhum).
  function seqOcupados(f, letreiro) {
    const cel = window.innerWidth <= 900;
    return [cel ? seqRetanguloCel('viewBar', f) : retanguloBotoesVista(f), letreiro === undefined ? seqRetanguloLetreiro(f) : letreiro,
      cel ? seqRetanguloCel('annotateToolbar', f) : retanguloCaneta(f), retanguloAbaPainel('controlsToggle', f), retanguloAbaPainel('statsToggle', f)];
  }
  // Fase 7c: no celular, os botões da vista e a caneta pelo lugar deles, sem o limite de 60% da largura/40% da altura
  // (em 360 px "Ver em 3D · Vista padrão" tem ~245 px: passava do limite e não contava; o freeRect() reservava a faixa
  // de baixo, que a base das Sequências não reserva mais). Escondidos (ou a caneta no "✏️"): não ocupam.
  function seqRetanguloCel(id, f) {
    const el = document.getElementById(id);
    if (!el || !el.getBoundingClientRect || el.hidden || el.classList.contains('hidden') || el.classList.contains('caneta-recolhida') || cenaApertada()) return null; // 8a: cena apertada, fora dela
    if (id === 'viewBar' && document.body.classList.contains('caneta-deitada')) return null; // 8b: fora, com a caneta deitada
    const rb = el.getBoundingClientRect(), rc = container.getBoundingClientRect();
    if (!(rb.width > 0 && rb.height > 0) || rb.width > f.w + 0.5 || rb.height > f.h + 0.5) return null;
    return { l: rb.left - rc.left, t: rb.top - rc.top, r: rb.right - rc.left, b: rb.bottom - rc.top };
  }
  // O letreiro à vista (recolhido no "ⓘ" ou sem texto: nenhum). No celular (7c), sem o limite de 40% da altura da cena
  // do retanguloLetreiro(): numa cena baixa ele passava do limite e a figura podia ir para trás dele.
  function seqRetanguloLetreiro(f) {
    if (window.innerWidth > 900) return retanguloLetreiro(f, null);
    const el = document.getElementById('shapeNameBanner');
    if (!el || !el.getBoundingClientRect || el.classList.contains('hidden-banner') || !el.textContent || letreiroRecolhido()) return null;
    const r = el.getBoundingClientRect(), rc = container.getBoundingClientRect();
    if (!(r.width > 0 && r.height > 0)) return null;
    return { l: r.left - rc.left, t: r.top - rc.top, r: r.right - rc.left, b: r.bottom - rc.top };
  }
  // Fase 7c: no celular, a base das Sequências é a cena menos 8 px de cada lado; o letreiro, os botões da vista e a
  // caneta entram como retângulos ocupados (areasLivres). O freeRect() do celular reserva 40 px em cima (letreiro) e
  // 64 px embaixo (botões) e, numa cena baixa (modo aula com a gaveta aberta: 137–169 px em 412×915), cai nos "30% de
  // cada lado": a figura ficava na faixa do meio (40% da cena), mesmo com o letreiro recolhido no "ⓘ".
  function seqBaseLivre() {
    const f = freeRect();
    return window.innerWidth > 900 ? f : { w: f.w, h: f.h, l: 8, r: 8, t: 8, b: 8 };
  }
  // As áreas livres (sem repetição) e, delas, as que não passam por trás de nada ocupado.
  function seqAreasCom(f, ocupados) {
    const vistas = new Set(), todas = areasLivres(f, ocupados).filter(a => { const k = [a.l, a.t, a.r, a.b].map(v => v.toFixed(2)).join(); if (vistas.has(k)) return false; vistas.add(k); return true; });
    const cruza = a => ocupados.some(o => o && o.r > a.l && o.l < a.w - a.r && o.b > a.t && o.t < a.h - a.b);
    // uma área livre dentro de outra nunca deixa a figura maior: fica só a de fora (menos contas no enquadramento 3D)
    const dentro = (a, b) => a !== b && a.l >= b.l - 1e-6 && a.r >= b.r - 1e-6 && a.t >= b.t - 1e-6 && a.b >= b.b - 1e-6;
    const limpas = todas.filter(a => !cruza(a));
    return { todas, limpas: limpas.filter(a => !limpas.some(b => dentro(a, b))) };
  }
  // Fase 7b (como na piscina, 29/12 b): quando nenhuma borda empurrada deixa 30% da cena, areasLivres()
  // devolve a área sem empurrar, por trás do letreiro (ou dos botões). Em 412×915, no modo aula com a
  // gaveta aberta (cena de ~170 px), era essa a escolhida e o letreiro cobria "Regra: 3n + 1" e o "+3".
  // Agora as áreas que passam por trás de algo ocupado só contam se não sobra nenhuma outra.
  function areasSeq(f) {
    const ocupados = seqOcupados(f), a = seqAreasCom(f, ocupados);
    seqReservaLetreiro = ocupados[1] || null;
    return a.limpas.length ? a.limpas : a.todas;
  }
  // O letreiro voltou do "ⓘ" (ou foi para ele) depois do último enquadramento: reenquadra uma vez, se o
  // professor não girou/aproximou a vista nem arrastou o letreiro.
  // Fase 7c: o desenho é montado para a área livre (o tamanho dos rótulos depende dela), então refaz o desenho,
  // e não só o enquadramento; dentro do próprio rebuild (o letreiro muda junto com o painel) não precisa.
  function conferirReservaSeq() {
    if (!ehSeq() || seqConstruindo || camAnim || !planeGroup.children.length) return;
    const el = document.getElementById('shapeNameBanner');
    if (el && el.style && el.style.transform === 'none') return; // arrastado pelo professor
    const r = seqRetanguloLetreiro(seqBaseLivre()), q = seqReservaLetreiro;
    if (!r === !q && (!r || (r.b <= q.b + 1 && r.t >= q.t - 1 && r.l >= q.l - 1 && r.r <= q.r + 1))) return;
    if (view === '2d' ? viewTouched : toque3D) return; // o professor mexeu no zoom/girou: a vista fica como ele deixou
    pendingRebuild = false;
    rebuild(); // 3D: enquadra de novo (não girou/aproximou); 2D: idem (não mexeu no zoom)
    requestRender();
  }
  function freeRectSeq(box) {
    const f = seqBaseLivre(), opcoes = areasSeq(f);
    const unidPorPx = o => Math.max(box.w / (o.w - o.l - o.r), box.h / (o.h - o.t - o.b));
    return opcoes.reduce((m, o) => (unidPorPx(o) < unidPorPx(m) - 1e-12 ? o : m));
  }
  // Vista 3D: a mesma direção de sempre; a câmera só anda até tudo caber fora dos botões e do letreiro.
  function ehSeq() { return state.mode === 'seq'; }
  function pontosSeq3D() {
    const pts = [];
    planeGroup.updateMatrixWorld(true);
    const bb = new THREE.Box3(), p = new THREE.Vector3();
    planeGroup.traverse(o => {
      if ((o.isMesh || o.isLine) && o.geometry) {
        if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
        bb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
        for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) pts.push(new THREE.Vector3(x, y, z));
      } else if (o.isSprite && o.userData.bh) {
        o.getWorldPosition(p);
        const hw = o.userData.bw / 2, hh = o.userData.bh / 2;
        for (const [a, c] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) pts.push(p.clone().addScaledVector(_vRight, a * hw).addScaledVector(_vUp, c * hh));
      }
    });
    return pts;
  }
  function enquadrarSeq3D() {
    if (!ehSeq() || !planeGroup.children.length) return false;
    seq3DPendente = false;
    baseCameraPadrao();
    const pts = pontosSeq3D();
    if (!pts.length) return false;
    const f = seqBaseLivre(), areas = areasSeq(f);
    let melhor = null;
    areas.forEach(a => { const k = camaraQueCabe(pts, a); if (k && (!melhor || k.dist < melhor.dist - 1e-9)) melhor = k; });
    if (!melhor) { frameOn(defaultFramingCenter(), defaultFramingRadius(), false); return true; }
    const vfov = THREE.MathUtils.degToRad(FOV3D), hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    frameOn(melhor.target, melhor.dist * Math.sin(Math.min(vfov, hfov) / 2), false);
    return true;
  }
  const SEQ_API = { SEQ_FIG, SEQ_FIG_ORDEM, SEQ_POS_TESTE, SEQ_N_MAX, lerExpressao, avaliarExpr, grauExpr, seqAtual, seqDiferencas, seqTestar, seqComparar, seqProcurar, seqFigura, seqLinearTexto,
    get ultima() { return seqUltima; }, get layout() { return seqLayout; } };

  // ================= Equações e inequações do 1º grau (9A2, 9A5, Fase 8a) =================
  // A turma lê um problema e escolhe a equação (4 opções); a aba resolve qualquer equação ou inequação do 1º grau
  // numa letra só (x dos dois lados, negativos, decimais, frações como x/2 e parênteses simples) LINHA A LINHA, com a
  // operação feita nos dois lados entre as linhas, e termina conferindo (substituindo na equação digitada). A figura
  // é a das peças algébricas (barra = x, quadradinho = 1, vermelho = negativo; pares que se anulam em fantasma; na
  // divisão, grupos iguais) ou o gráfico das duas retas (cada lado é uma reta; o encontro é a solução; na inequação,
  // o trecho que serve pintado e a reta numérica com bolinha aberta ou fechada).
  // ======== EQUAÇÕES: FUNÇÕES PURAS — início ========
  // ---- Racionais exatos (numerador e denominador inteiros "seguros" do JavaScript) ----
  function EqErro(codigo, msg) { this.codigo = codigo; this.msg = msg; }
  const EQ_NUM_MAX = 1e9;   // números digitados até 1 bilhão (as contas exatas ficam abaixo de 2⁵³)
  function eqMdc(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const t = b; b = a % b; a = t; } return a; }
  function Q(n, d) {
    if (d === undefined) d = 1;
    if (d === 0) throw new EqErro('div0', 'Divisão por zero: nenhum número dividido por 0 dá resultado.');
    if (d < 0) { n = -n; d = -d; }
    const g = eqMdc(n, d) || 1;
    n /= g; d /= g;
    if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d)) throw new EqErro('grande', 'Os números ficaram grandes demais para as contas exatas do laboratório. Use números menores.');
    return { n: n === 0 ? 0 : n, d };
  }
  const Q0 = Q(0), Q1 = Q(1);
  function qMul(a, b) {
    const g1 = eqMdc(a.n, b.d) || 1, g2 = eqMdc(b.n, a.d) || 1;
    return Q((a.n / g1) * (b.n / g2), (a.d / g2) * (b.d / g1));
  }
  function qDiv(a, b) { if (b.n === 0) throw new EqErro('div0', 'Divisão por zero: nenhum número dividido por 0 dá resultado.'); return qMul(a, Q(b.d, b.n)); }
  function qAdd(a, b) { const g = eqMdc(a.d, b.d); return Q(a.n * (b.d / g) + b.n * (a.d / g), (a.d / g) * b.d); }
  function qNeg(a) { return Q(-a.n, a.d); }
  function qSub(a, b) { return qAdd(a, qNeg(b)); }
  function qSinal(a) { return Math.sign(a.n); }
  function qIgual(a, b) { return a.n === b.n && a.d === b.d; }
  function qCmp(a, b) { return qSinal(qSub(a, b)); }
  function qInt(a) { return a.d === 1; }
  function qVal(a) { return a.n / a.d; }
  function qAbs(a) { return Q(Math.abs(a.n), a.d); }
  // Casas decimais exatas de a (null se a fração não termina: 1/3) — só 2 e 5 no denominador, até 6 casas.
  function qCasas(a) {
    let d = a.d, k = 0;
    while (d % 10 === 0) { d /= 10; k++; }
    while (d % 2 === 0) { d /= 2; k++; }
    while (d % 5 === 0) { d /= 5; k++; }
    return d === 1 && k <= 6 ? k : null;
  }
  // Texto pt-BR: inteiro, decimal exato ("2,5") ou fração ("10/3"); com aprox, a fração ganha "≈ 3,33".
  function qTexto(a, aprox) {
    const c = qCasas(a);
    if (c !== null) return Lab.fmtE(qVal(a), c);
    const s = (a.n < 0 ? MENOS : '') + Lab.fmtE(Math.abs(a.n), 0) + '/' + Lab.fmtE(a.d, 0);
    return aprox ? s + ' (≈ ' + Lab.fmtE(qVal(a), 2) + ')' : s;
  }
  // Entre parênteses quando negativo ou fração (para substituir: 2·(−3), 3·(10/3)).
  function qPar(a) { const s = qTexto(a); return a.n < 0 || qCasas(a) === null ? '(' + s + ')' : s; }

  // ---- Leitura da equação digitada ----
  const EQ_RELS = ['=', '<', '>', '≤', '≥'];
  const EQ_ESPELHO = { '=': '=', '<': '>', '>': '<', '≤': '≥', '≥': '≤' }; // trocar os lados ou multiplicar por negativo
  const EQ_TEXTO_MAX = 80;
  // Número digitado: vírgula decimal; ponto seguido de 3 algarismos é de milhar ("12.000"); um ponto só, sem ser de
  // milhar, é decimal ("2.5").
  function eqLerNumero(t) {
    let s = t;
    if (s.indexOf(',') >= 0) {
      if (s.indexOf(',') !== s.lastIndexOf(',')) return null;
      const [ip, fp] = s.split(',');
      if (ip.indexOf('.') >= 0 && !/^\d{1,3}(\.\d{3})+$/.test(ip)) return null;
      s = ip.replace(/\./g, '') + '.' + fp;
    } else if (s.indexOf('.') >= 0) {
      if (/^[1-9]\d{0,2}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
      else if ((s.match(/\./g) || []).length > 1) return null;
    }
    if (!/^\d+(\.\d+)?$/.test(s)) return null;
    const [i, f] = s.split('.');
    if (f && f.length > 6) return { erro: 'Use até 6 casas decimais.' };
    const n = Number(i + (f || '')), d = Math.pow(10, f ? f.length : 0);
    if (n / d > EQ_NUM_MAX) return { erro: 'Use números de até 1 bilhão (1.000.000.000): acima disso as contas exatas do laboratório perdem algarismos.' };
    return { q: Q(n, d) };
  }
  function eqTokens(txt) {
    const t = String(txt).replace(/\u00a0/g, ' ');
    const out = [];
    let i = 0;
    const erro = m => { throw new EqErro('sintaxe', m); };
    while (i < t.length) {
      const c = t[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/\d/.test(c) || ((c === ',' || c === '.') && /\d/.test(t[i + 1] || ''))) {
        let j = i; while (j < t.length && /[\d.,]/.test(t[j])) j++;
        const raw = t.slice(i, j);
        let s = raw.replace(/[.,]+$/, '');
        if (/^[.,]/.test(s)) s = '0' + s;
        const r = eqLerNumero(s);
        if (!r) erro(`Não entendi o número “${raw}”. Use vírgula para decimais (2,5) e ponto só para milhar (12.000).`);
        if (r.erro) erro(r.erro);
        out.push({ k: 'num', q: r.q }); i = j;
        continue;
      }
      if (/[a-zA-Z]/.test(c)) { out.push({ k: 'var', v: c }); i++; continue; }
      if (/[À-ÿ]/.test(c)) erro(`Use uma letra sem acento para a incógnita (“${c}” não vale).`);
      if (c === '²' || c === '³' || c === '^') erro('Esta aba resolve equações do 1º grau: a incógnita aparece sem expoente (x² é do 2º grau).');
      const dois = t.slice(i, i + 2);
      if (dois === '<=' || dois === '=<') { out.push({ k: 'rel', v: '≤' }); i += 2; continue; }
      if (dois === '>=' || dois === '=>') { out.push({ k: 'rel', v: '≥' }); i += 2; continue; }
      if (dois === '!=' || c === '≠') erro('“≠” (diferente) não é uma das relações desta aba: use =, <, >, ≤ ou ≥.');
      if ('=<>≤≥⩽⩾'.indexOf(c) >= 0) { out.push({ k: 'rel', v: c === '⩽' ? '≤' : c === '⩾' ? '≥' : c }); i++; continue; }
      if ('+'.indexOf(c) >= 0) { out.push({ k: 'op', v: '+' }); i++; continue; }
      if ('-−–—‒﹣－'.indexOf(c) >= 0) { out.push({ k: 'op', v: '-' }); i++; continue; }
      if ('*×·⋅∙'.indexOf(c) >= 0) { out.push({ k: 'op', v: '*' }); i++; continue; }
      if ('/÷:'.indexOf(c) >= 0) { out.push({ k: 'op', v: '/' }); i++; continue; }
      if (c === '(' || c === '[' || c === '{') { out.push({ k: '(' }); i++; continue; }
      if (c === ')' || c === ']' || c === '}') { out.push({ k: ')' }); i++; continue; }
      erro(`Não entendi o símbolo “${c}”. Use números, uma letra, + − · / ( ) e um de =, <, >, ≤, ≥.`);
    }
    return out;
  }
  // Árvore: num, var, neg, add, sub, mul (impl = escrito junto: 2x, 2(x + 1)), div, par (parênteses digitados).
  function eqArvore(toks) {
    let p = 0;
    const erro = m => { throw new EqErro('sintaxe', m); };
    const ver = () => toks[p];
    const expr = () => {
      let a = termo();
      while (ver() && ver().k === 'op' && (ver().v === '+' || ver().v === '-')) {
        const o = toks[p++].v, b = termo();
        a = { t: o === '+' ? 'add' : 'sub', a, b };
      }
      return a;
    };
    const comeca = tk => tk && (tk.k === 'num' || tk.k === 'var' || tk.k === '(');
    const termo = () => {
      let a = unario();
      for (;;) {
        const tk = ver();
        if (tk && tk.k === 'op' && (tk.v === '*' || tk.v === '/')) { p++; const b = unario(); a = { t: tk.v === '*' ? 'mul' : 'div', a, b }; }
        else if (comeca(tk) && !(tk.k === 'num' && a.t !== 'par')) { const b = unario(); a = { t: 'mul', a, b, impl: true }; }
        else if (comeca(tk) && tk.k === 'num') erro('Falta um sinal entre os termos (por exemplo, “x · 2” ou “2x”).');
        else return a;
      }
    };
    const unario = () => {
      const tk = ver();
      if (tk && tk.k === 'op' && tk.v === '-') { p++; return { t: 'neg', a: unario() }; }
      if (tk && tk.k === 'op' && tk.v === '+') { p++; return unario(); }
      return atomo();
    };
    const atomo = () => {
      const tk = toks[p++];
      if (!tk) erro('A equação terminou no meio: falta um número ou a letra depois do último sinal.');
      if (tk.k === 'num') return { t: 'num', q: tk.q };
      if (tk.k === 'var') return { t: 'var', v: tk.v };
      if (tk.k === '(') {
        const e = expr();
        if (!ver() || ver().k !== ')') erro('Falta fechar um parêntese “)”.');
        p++;
        return { t: 'par', a: e };
      }
      if (tk.k === ')') erro('Há um “)” sem o “(” correspondente.');
      if (tk.k === 'rel') erro('Falta um lado da equação: escreva algo dos dois lados do sinal.');
      erro('Há dois sinais seguidos: escreva um número ou a letra entre eles.');
    };
    const e = expr();
    if (p < toks.length) {
      if (toks[p].k === ')') erro('Há um “)” sem o “(” correspondente.');
      erro('Não entendi a equação a partir de “' + (toks[p].v || toks[p].k) + '”.');
    }
    return e;
  }
  // Parte linear de uma expressão: { x, c } (coeficiente de x e número), ou erro se não é do 1º grau.
  function eqLin(e) {
    switch (e.t) {
      case 'num': return { x: Q0, c: e.q };
      case 'var': return { x: Q1, c: Q0 };
      case 'par': return eqLin(e.a);
      case 'neg': { const a = eqLin(e.a); return { x: qNeg(a.x), c: qNeg(a.c) }; }
      case 'add': case 'sub': {
        const a = eqLin(e.a), b = eqLin(e.b), f = e.t === 'add' ? qAdd : qSub;
        return { x: f(a.x, b.x), c: f(a.c, b.c) };
      }
      case 'mul': {
        const a = eqLin(e.a), b = eqLin(e.b);
        if (a.x.n !== 0 && b.x.n !== 0) throw new EqErro('grau', 'Aqui a incógnita aparece multiplicada por ela mesma (x · x = x²): é uma equação do 2º grau. Esta aba resolve as do 1º grau.');
        return a.x.n !== 0 ? { x: qMul(a.x, b.c), c: qMul(a.c, b.c) } : { x: qMul(b.x, a.c), c: qMul(b.c, a.c) };
      }
      case 'div': {
        const a = eqLin(e.a), b = eqLin(e.b);
        if (b.x.n !== 0) throw new EqErro('grau', 'A incógnita aparece no denominador (dividindo): esta aba resolve só as equações do 1º grau em que ela fica no numerador (x/2, (x + 1)/3).');
        if (b.c.n === 0) throw new EqErro('div0', 'Divisão por zero: nenhum número dividido por 0 dá resultado.');
        return { x: qDiv(a.x, b.c), c: qDiv(a.c, b.c) };
      }
    }
    throw new EqErro('sintaxe', 'Não entendi a equação.');
  }
  // Termos (na ordem digitada), com os parênteses e as divisões já feitos: 2(x + 5) → [2x, 10]; 50 − 3p → [50, −3p].
  // `info` junta: tirou parênteses (dist) e os divisores inteiros digitados (dens).
  function eqTermos(e, f, info) {
    switch (e.t) {
      case 'num': return [{ x: false, q: qMul(f, e.q) }];
      case 'var': return [{ x: true, q: f }];
      case 'par': {
        const r = eqTermos(e.a, f, info);
        if (r.length > 1 && !qIgual(f, Q1)) info.dist = true;
        return r;
      }
      case 'neg': return eqTermos(e.a, qNeg(f), info);
      case 'add': return eqTermos(e.a, f, info).concat(eqTermos(e.b, f, info));
      case 'sub': return eqTermos(e.a, f, info).concat(eqTermos(e.b, qNeg(f), info));
      case 'mul': {
        const la = eqLin(e.a), lb = eqLin(e.b);
        if (la.x.n === 0 && lb.x.n === 0) return [{ x: false, q: qMul(f, qMul(la.c, lb.c)) }]; // 2·3: um termo só
        if (la.x.n === 0) return eqTermos(e.b, qMul(f, la.c), info);
        return eqTermos(e.a, qMul(f, lb.c), info);
      }
      case 'div': {
        const lb = eqLin(e.b), k = lb.c;
        if (qInt(k) && Math.abs(k.n) > 1) info.dens.push(Math.abs(k.n));
        const r = eqTermos(e.a, qDiv(f, k), info);
        return r;
      }
    }
    return [];
  }
  function eqVars(e, s) {
    if (!e) return s;
    if (e.t === 'var') s.add(e.v);
    eqVars(e.a, s); eqVars(e.b, s);
    return s;
  }
  // Texto da árvore como foi digitada (com espaços e sinais do padrão: "2(x + 5)", "x/2 + 7", "−3x").
  // Com `val` (um racional), a letra vira o número (para conferir): "2·4 + 3", "5 − (−3)".
  function eqTextoArvore(e, val) {
    const T = n => eqTextoArvore(n, val);
    switch (e.t) {
      case 'num': return qTexto(e.q);
      case 'var': return val ? qPar(val) : e.v;
      case 'par': return '(' + T(e.a) + ')';
      case 'neg': return MENOS + (val && e.a.t === 'var' && val.n === 0 ? '(0)' : T(e.a)); // "−(0)", e não "−0"
      case 'add': return T(e.a) + ' + ' + T(e.b);
      case 'sub': return T(e.a) + ' ' + MENOS + ' ' + T(e.b);
      case 'mul': {
        // junto: "2x", "−3x", "2(x + 5)"; com o valor no lugar da letra: "2·4", mas "2(4 + 5)"
        const junto = val ? (e.b.t === 'par' && !contemVar(e.a)) : ((e.b.t === 'var' || e.b.t === 'par') && e.a.t !== 'div');
        return T(e.a) + (junto ? '' : '·') + T(e.b);
      }
      case 'div': return T(e.a) + '/' + T(e.b);
    }
    return '';
  }
  function contemVar(e) { return !!e && (e.t === 'var' || contemVar(e.a) || contemVar(e.b)); }
  function eqValor(e, v) { const l = eqLin(e); return qAdd(qMul(l.x, v), l.c); }

  // Texto de uma lista de termos, com a letra: [2x, −3] → "2x − 3"; [] → "0".
  function eqCoefX(q, letra) {
    const a = qAbs(q);
    const corpo = qIgual(a, Q1) ? letra : (qCasas(a) !== null ? qTexto(a) + letra : (a.n === 1 ? letra + '/' + a.d : a.n + letra + '/' + a.d));
    return corpo;
  }
  function eqTextoTermos(ts, letra) {
    let s = '';
    ts.forEach(t => {
      if (t.q.n === 0 && ts.length > 1) return;
      const corpo = t.x ? eqCoefX(t.q, letra) : qTexto(qAbs(t.q));
      if (!s) s = (t.q.n < 0 ? MENOS : '') + corpo;
      else s += (t.q.n < 0 ? ' ' + MENOS + ' ' : ' + ') + corpo;
    });
    return s || '0';
  }
  function eqJuntar(ts) { // [x…, número…] → ax + b
    let a = Q0, b = Q0;
    ts.forEach(t => { if (t.x) a = qAdd(a, t.q); else b = qAdd(b, t.q); });
    return { a, b };
  }
  function eqCanon(a, b) { // termos de ax + b, sem os nulos (ou [0])
    const ts = [];
    if (a.n !== 0) ts.push({ x: true, q: a });
    if (b.n !== 0) ts.push({ x: false, q: b });
    return ts.length ? ts : [{ x: false, q: Q0 }];
  }
  function eqVale(rel, s) { // s = sinal de (esquerda − direita)
    return rel === '=' ? s === 0 : rel === '<' ? s < 0 : rel === '>' ? s > 0 : rel === '≤' ? s <= 0 : s >= 0;
  }
  const EQ_REL_NOME = { '=': 'igual a', '<': 'menor que', '>': 'maior que', '≤': 'menor ou igual a', '≥': 'maior ou igual a' };

  // ---- Resolução linha a linha ----
  // Cada linha: { texto, L, R (termos), rel, op (o que foi feito nos dois lados para chegar nela), vira (o sinal virou),
  // detalhe (teste com dois valores), grupos (divisão: em quantos grupos iguais as peças se repartem), tipo }.
  function eqResolver(texto, contagem) {
    const bruto = String(texto || '').trim();
    if (!bruto) throw new EqErro('vazio', 'Digite uma equação ou inequação, por exemplo 2x + 3 = 11 ou 3x − 2 > 7.');
    if (bruto.length > EQ_TEXTO_MAX) throw new EqErro('longa', `A equação passou de ${EQ_TEXTO_MAX} letras: escreva uma mais curta.`);
    const toks = eqTokens(bruto);
    const rels = toks.filter(t => t.k === 'rel');
    if (!rels.length) throw new EqErro('semRel', 'Falta o sinal da equação: =, <, >, ≤ (ou <=) ou ≥ (ou >=). Ex.: 2x + 3 = 11.');
    if (rels.length > 1) throw new EqErro('duasRel', 'Use um sinal só (=, <, >, ≤ ou ≥): esta aba resolve uma equação ou inequação por vez.');
    const ir = toks.findIndex(t => t.k === 'rel'), rel0 = toks[ir].v;
    if (ir === 0 || ir === toks.length - 1) throw new EqErro('lado', 'Falta um lado da equação: escreva algo dos dois lados do sinal.');
    const eL = eqArvore(toks.slice(0, ir)), eR = eqArvore(toks.slice(ir + 1));
    const vars = eqVars(eR, eqVars(eL, new Set()));
    if (vars.size === 0) throw new EqErro('semVar', 'Falta a incógnita: escreva a equação com uma letra (por exemplo, 2x + 3 = 11).');
    if (vars.size > 1) throw new EqErro('duasVars', `Use uma letra só para a incógnita (aqui aparecem ${[...vars].join(' e ')}): esta aba resolve equações com uma incógnita.`);
    const letra = [...vars][0];
    const lin0L = eqLin(eL), lin0R = eqLin(eR);
    const info = { dist: false, dens: [] };
    let tL = eqTermos(eL, Q1, info), tR = eqTermos(eR, Q1, info);
    const linhas = [];
    const lin = (L, R, rel, op, extra) => { const o = Object.assign({ texto: eqTextoTermos(L, letra) + ' ' + rel + ' ' + eqTextoTermos(R, letra), L, R, rel, op }, extra || {}); linhas.push(o); return o; };
    linhas.push({ texto: eqTextoArvore(eL) + ' ' + rel0 + ' ' + eqTextoArvore(eR), L: tL, R: tR, rel: rel0, op: null, tipo: 'inicio' });
    let rel = rel0;
    // 1) frações: multiplica os dois lados pelo mmc dos denominadores digitados
    const mmcDen = info.dens.reduce((m, d) => m / eqMdc(m, d) * d, 1);
    if (mmcDen > 1) {
      const k = Q(mmcDen);
      tL = tL.map(t => ({ x: t.x, q: qMul(t.q, k) })); tR = tR.map(t => ({ x: t.x, q: qMul(t.q, k) }));
      lin(tL, tR, rel, `×${mmcDen} dos dois lados (para sair da fração)`, { tipo: 'mult', k });
    } else if (info.dist) {
      lin(tL, tR, rel, 'tirar os parênteses (distributiva: o número de fora multiplica cada termo de dentro)', { tipo: 'dist' });
    }
    // 2) juntar os termos parecidos de cada lado
    const precisaJuntar = ts => ts.filter(t => t.x).length > 1 || ts.filter(t => !t.x).length > 1 || ts.some(t => t.q.n === 0) && ts.length > 1;
    let jL = eqJuntar(tL), jR = eqJuntar(tR);
    if (precisaJuntar(tL) || precisaJuntar(tR)) {
      const ops = [];
      [tL, tR].forEach(ts => {
        const xs = ts.filter(t => t.x), ns = ts.filter(t => !t.x);
        if (xs.length > 1) ops.push(eqTextoTermos(xs, letra) + ' = ' + eqTextoTermos(eqCanon(eqJuntar(xs).a, Q0), letra));
        if (ns.length > 1) ops.push(eqTextoTermos(ns, letra) + ' = ' + qTexto(eqJuntar(ns).b));
      });
      tL = eqCanon(jL.a, jL.b); tR = eqCanon(jR.a, jR.b);
      lin(tL, tR, rel, 'juntar os termos parecidos de cada lado' + (ops.length ? ': ' + ops.join('; ') : ''), { tipo: 'juntar' });
    } else { tL = eqCanon(jL.a, jL.b); tR = eqCanon(jR.a, jR.b); }
    let a = jL.a, b = jL.b, c = jR.a, d = jR.b;
    // 3) a incógnita só à direita: troca os lados
    if (a.n === 0 && c.n !== 0) {
      const r2 = EQ_ESPELHO[rel];
      lin(eqCanon(c, d), eqCanon(a, b), r2, rel === '=' ? 'trocar os lados (a incógnita fica à esquerda)'
        : `trocar os lados: o sinal acompanha (${eqTextoTermos(eqCanon(a, b), letra)} ${rel} ${eqTextoTermos(eqCanon(c, d), letra)} é o mesmo que ${eqTextoTermos(eqCanon(c, d), letra)} ${r2} ${eqTextoTermos(eqCanon(a, b), letra)})`, { tipo: 'trocar' });
      [a, b, c, d] = [c, d, a, b]; rel = r2;
    }
    // 4) juntar os x à esquerda: tira c·x dos dois lados
    if (c.n !== 0) {
      const opx = (c.n > 0 ? MENOS : '+') + eqCoefX(c, letra);
      a = qSub(a, c);
      lin(eqCanon(a, b), eqCanon(Q0, d), rel, `${opx} dos dois lados (juntar os ${letra} à esquerda)`, { tipo: 'somar', somaX: qNeg(c) });
      c = Q0;
    }
    const sol = { tipo: null, v: null, rel };
    if (a.n === 0) { // a incógnita sumiu: sobrou uma comparação de números
      const s = qCmp(b, d), vale = eqVale(rel, s);
      sol.tipo = vale ? 'todas' : 'nenhuma';
    } else {
      // 5) tira o número da esquerda
      if (b.n !== 0) {
        lin(eqCanon(a, Q0), eqCanon(Q0, qSub(d, b)), rel, `${b.n > 0 ? MENOS : '+'}${qTexto(qAbs(b))} dos dois lados`, { tipo: 'somar', somaU: qNeg(b) });
        d = qSub(d, b); b = Q0;
      }
      // 6) divide pelo coeficiente (por −1: multiplica)
      if (!qIgual(a, Q1)) {
        const v = qDiv(d, a), vira = a.n < 0 && rel !== '=', r2 = a.n < 0 ? EQ_ESPELHO[rel] : rel;
        const prev = { a, d, rel };
        let op = qIgual(a, Q(-1)) ? `×(${MENOS}1) dos dois lados` : `÷${qPar(a)} dos dois lados`;
        if (vira) op += `: o sinal vira (${rel} passa a ${r2}), porque ${qIgual(a, Q(-1)) ? 'multiplicamos' : 'dividimos'} por um número negativo`;
        const extra = { tipo: 'dividir', k: a, vira };
        if (vira) extra.detalhe = eqTesteVira(prev, v, r2, letra);
        lin([{ x: true, q: Q1 }], [{ x: false, q: v }], r2, op, extra);
        a = Q1; d = v; rel = r2;
      }
      sol.v = d; sol.rel = rel;
      sol.tipo = rel === '=' ? 'unica' : 'intervalo';
    }
    sol.rel = rel;
    const ult = linhas[linhas.length - 1];
    ult.final = true;
    const A = { texto: bruto, letra, rel0, eL, eR, lin0L, lin0R, linhas, sol, contagem: !!contagem };
    A.frase = eqFrase(A);
    A.conferir = eqConferir(A);
    A.naturais = contagem ? eqNaturais(A) : null;
    return A;
  }
  // Dois valores para mostrar que o sinal vira: um que serve e um que não serve.
  function eqTesteVira(prev, v, r2, letra) {
    const teste = w => {
      const esq = qMul(prev.a, w), ok1 = eqVale(prev.rel, qCmp(esq, prev.d)), ok2 = eqVale(r2, qCmp(w, v));
      return `${letra} = ${qTexto(w)}: ${qTexto(prev.a)}·${qPar(w)} = ${qTexto(esq)} ${prev.rel} ${qTexto(prev.d)} ${ok1 ? '✓' : '✗'} e ${qTexto(w)} ${r2} ${qTexto(v)} ${ok2 ? '✓' : '✗'}`;
    };
    return 'Teste: ' + teste(eqValorDentro(v, r2)) + ' · ' + teste(eqValorFora(v, r2));
  }
  // Um número inteiro que serve sem ser a borda (o 0, se serve e a borda está perto; senão o inteiro mais perto dela)
  // e um que não serve (o inteiro mais perto do outro lado) para x rel v.
  function eqValorDentro(v, rel) {
    if (rel === '=') return v;
    const sobe = rel === '>' || rel === '≥';
    if (Math.abs(qVal(v)) <= 5 && qSinal(v) !== 0 && (sobe ? qSinal(v) < 0 : qSinal(v) > 0)) return Q0;
    return sobe ? Q(Math.floor(qVal(v)) + 1) : Q(Math.ceil(qVal(v)) - 1);
  }
  function eqValorFora(v, rel) {
    const sobe = rel === '>' || rel === '≥';
    if (sobe) return qInt(v) ? qSub(v, Q1) : Q(Math.floor(qVal(v)));
    return qInt(v) ? qAdd(v, Q1) : Q(Math.ceil(qVal(v)));
  }
  // A frase da solução, como o professor diria.
  function eqFrase(A) {
    const s = A.sol, L = A.letra;
    if (s.tipo === 'nenhuma') return A.rel0 === '=' ? 'Nenhum número serve: a equação não tem solução.' : 'Nenhum número serve: a inequação não tem solução.';
    if (s.tipo === 'todas') return A.rel0 === '=' ? 'Qualquer número serve: a equação tem infinitas soluções (os dois lados são sempre iguais).' : 'Qualquer número serve: a inequação vale para todos os números.';
    const v = qTexto(s.v, true), vs = qTexto(s.v);
    if (s.tipo === 'unica') return `Solução: ${L} = ${v}.`;
    const t = {
      '>': `${L} > ${vs}: todos os números maiores que ${vs}; o ${vs} não serve.`,
      '≥': `${L} ≥ ${vs}: o ${vs} e todos os números maiores que ${vs}.`,
      '<': `${L} < ${vs}: todos os números menores que ${vs}; o ${vs} não serve.`,
      '≤': `${L} ≤ ${vs}: o ${vs} e todos os números menores que ${vs}.`,
    }[s.rel];
    return t;
  }
  // Problema de contagem (sacos, rifas): só os naturais 0, 1, 2, … servem.
  function eqNaturais(A) {
    const s = A.sol, L = A.letra;
    if (s.tipo === 'nenhuma') return { lista: [], texto: `Nenhum número natural serve.` };
    if (s.tipo === 'todas') return { de: 0, ate: Infinity, texto: `Todos os números naturais servem (0, 1, 2, …).` };
    const v = qVal(s.v);
    if (s.tipo === 'unica') {
      const ok = qInt(s.v) && s.v.n >= 0;
      return ok ? { de: s.v.n, ate: s.v.n, texto: `${L} = ${qTexto(s.v)} é um número natural: serve.` } : { de: 1, ate: 0, texto: `${L} = ${qTexto(s.v, true)} não é um número natural (0, 1, 2, …): contando coisas, nenhum valor serve.` };
    }
    let de, ate;
    if (s.rel === '>') { de = Math.max(0, Math.floor(v) + 1); ate = Infinity; }
    else if (s.rel === '≥') { de = Math.max(0, Math.ceil(v)); ate = Infinity; }
    else if (s.rel === '<') { de = 0; ate = Math.ceil(v) - 1; }
    else { de = 0; ate = Math.floor(v); }
    if (ate < de) return { de, ate, texto: `Nenhum número natural serve.` };
    const txt = ate === Infinity ? `contando, ${L} pode ser ${de}, ${de + 1}, ${de + 2}, …: no mínimo ${Lab.fmtE(de, 0)}.`
      : (de === ate ? `contando, só ${L} = ${Lab.fmtE(de, 0)} serve.` : `contando, ${L} pode ser ${de === 0 ? '0, 1, …' : Lab.fmtE(de, 0) + ', …'}, ${Lab.fmtE(ate, 0)}: no máximo ${Lab.fmtE(ate, 0)}.`);
    return { de, ate, texto: txt.charAt(0).toUpperCase() + txt.slice(1) };
  }
  // Conferir na equação digitada (a de partida): substitui e compara os dois lados.
  function eqLados(A, v) {
    const vl = eqValor(A.eL, v), vr = eqValor(A.eR, v);
    const tl = contemVar(A.eL) ? eqTextoArvore(A.eL, v) + ' = ' + qTexto(vl) : null;
    const tr = contemVar(A.eR) ? eqTextoArvore(A.eR, v) + ' = ' + qTexto(vr) : null;
    return { vl, vr, tl, tr, s: qCmp(vl, vr) };
  }
  function eqLinhaTeste(A, v, rel) {
    const k = eqLados(A, v), vale = eqVale(rel, k.s);
    const contas = [k.tl, k.tr].filter(Boolean).join(' e ');
    return { vale, texto: `${A.letra} = ${qTexto(v)}: ${contas}; ${qTexto(k.vl)} ${rel} ${qTexto(k.vr)}? ${vale ? 'Sim ✓' : 'Não ✗'}`, k };
  }
  function eqConferir(A) {
    const s = A.sol, out = [], L = A.letra;
    if (s.tipo === 'unica') {
      const k = eqLados(A, s.v), ok = k.s === 0;
      const contas = k.tl && k.tr ? k.tl + ' e ' + k.tr : (k.tl ? k.tl : k.tr);
      out.push({ texto: `${L} = ${qTexto(s.v)}: ${contas} ${ok ? '✓' : '✗'}`, vale: ok });
      return out;
    }
    if (s.tipo === 'nenhuma' || s.tipo === 'todas') { [Q0, Q1].forEach(v => { const t = eqLinhaTeste(A, v, A.rel0); out.push({ texto: t.texto, vale: t.vale }); }); return out; }
    const borda = eqLinhaTeste(A, s.v, A.rel0);
    out.push({ texto: borda.texto + (borda.vale ? ` (o ${qTexto(s.v)} serve)` : ` (o ${qTexto(s.v)} não serve)`), vale: borda.vale, borda: true });
    const t = eqLinhaTeste(A, eqValorDentro(s.v, s.rel), A.rel0);
    out.push({ texto: t.texto, vale: t.vale });
    return out;
  }
  // Testar um valor na equação digitada: qual lado fica maior.
  function eqTestar(A, v) {
    const k = eqLados(A, v), L = A.letra;
    const contas = [k.tl || ('lado esquerdo = ' + qTexto(k.vl)), k.tr || ('lado direito = ' + qTexto(k.vr))].join(' e ');
    const comp = k.s === 0 ? `${qTexto(k.vl)} = ${qTexto(k.vr)}: os dois lados ficam iguais` : k.s > 0 ? `${qTexto(k.vl)} > ${qTexto(k.vr)}: o lado esquerdo fica maior` : `${qTexto(k.vl)} < ${qTexto(k.vr)}: o lado direito fica maior`;
    const vale = eqVale(A.rel0, k.s);
    return { k, vale, texto: `Teste ${L} = ${qTexto(v)}: ${contas}. ${comp}${vale ? ' (serve)' : ' (não serve)'}.` };
  }
  // ======== EQUAÇÕES: FUNÇÕES PURAS — fim ========

  // ======== EQUAÇÕES: a aba (análise, figura, painel) ========
  // Problemas curtos para "Do problema à equação" (9A2). Cada um: texto, 4 opções (uma certa), o porquê e, para
  // conferir em node (revisao/testes-algebra/equacoes.js), o valor da solução da certa e a resposta com a unidade.
  const EQ_PROBLEMAS = [
    { titulo: 'Troco na feira', texto: 'Na feira de Coreaú, seu Zé comprou 4 rapaduras de mesmo preço p e pagou com uma nota de R$ 50,00. Recebeu R$ 18,00 de troco.',
      opcoes: ['4p = 50', '50 − 4p = 18', '50 + 4p = 18', '4p − 18 = 50'], correta: 1, valor: 8,
      porque: 'Do dinheiro dado (50) sai o que ele gastou (4 rapaduras: 4p) e sobra o troco (18): 50 − 4p = 18.', resposta: 'p = 8: cada rapadura custou R$ 8,00.' },
    { titulo: 'Idades', texto: 'Hoje, a mãe de Caio tem o triplo da idade dele. A soma das idades dos dois é 48 anos. Seja c a idade de Caio.',
      opcoes: ['c + 3 = 48', '3c = 48', 'c + 3c = 48', 'c + (c + 3) = 48'], correta: 2, valor: 12,
      porque: 'Caio tem c anos e a mãe, o triplo: 3c. A soma das idades é c + 3c = 48.', resposta: 'c = 12: Caio tem 12 anos (a mãe, 36).' },
    { titulo: 'Números consecutivos', texto: 'A soma de três números naturais consecutivos é 54. Seja n o menor deles.',
      opcoes: ['n + n + n = 54', 'n + (n + 1) + (n + 2) = 54', '3n + 1 = 54', 'n(n + 1)(n + 2) = 54'], correta: 1, valor: 17,
      porque: 'Consecutivos vêm um depois do outro: n, n + 1 e n + 2. A soma deles é 54.', resposta: 'n = 17: os números são 17, 18 e 19.' },
    { titulo: 'Perímetro', texto: 'Um terreno retangular tem lados de x metros e x + 4 metros, e perímetro de 40 m.',
      opcoes: ['x + (x + 4) = 40', 'x(x + 4) = 40', '2x + 2(x + 4) = 40', '4x + 4 = 40'], correta: 2, valor: 8,
      porque: 'O perímetro é a volta inteira: dois lados de x e dois lados de x + 4.', resposta: 'x = 8: o terreno mede 8 m por 12 m.' },
    { titulo: 'Elevador (carga máxima)', texto: 'O elevador de carga do mercado leva no máximo 600 kg. O carregador pesa 80 kg e cada caixa de mercadoria pesa 40 kg. Seja c o número de caixas.',
      opcoes: ['80 + 40c ≥ 600', '40c ≤ 600', '80 + 40c ≤ 600', '80 + 40c < 600'], correta: 2, valor: 13, contagem: true,
      porque: '“No máximo 600” deixa ser igual a 600 (≤), e o carregador também entra no peso.', resposta: 'c ≤ 13: até 13 caixas.' },
    { titulo: 'Rifa para a bola', texto: 'Para comprar uma bola de R$ 180,00, o time já tem R$ 60,00 e ganha R$ 4,00 por rifa vendida. Seja r o número de rifas que faz o dinheiro chegar ao preço da bola.',
      opcoes: ['60 + 4r ≥ 180', '60 + 4r ≤ 180', '4r ≥ 180', '60r + 4 ≥ 180'], correta: 0, valor: 30, contagem: true,
      porque: 'O dinheiro (60 já guardados + 4 por rifa) tem de ser pelo menos 180: ≥.', resposta: 'r ≥ 30: no mínimo 30 rifas.' },
    { titulo: 'Mototáxi', texto: 'Em Coreaú, um mototáxi cobra R$ 3,00 de saída e mais R$ 2,00 por quilômetro. A corrida de dona Francisca custou R$ 15,00. Seja k o número de quilômetros.',
      opcoes: ['3k + 2 = 15', '2k + 3 = 15', '5k = 15', '2k − 3 = 15'], correta: 1, valor: 6,
      porque: 'Cada quilômetro custa 2 (2k) e a saída, 3, que se paga uma vez só: 2k + 3 = 15.', resposta: 'k = 6: a corrida teve 6 km.' },
    { titulo: 'Queijo coalho', texto: 'Na feira, uma banca vende o quilo do queijo coalho a R$ 30,00 e cobra R$ 5,00 de entrega; outra vende a R$ 32,00 o quilo, sem entrega. Seja q o número de quilos em que as duas cobram o mesmo.',
      opcoes: ['30q + 5 = 32q', '30q = 32q + 5', '30 + 5q = 32q', '35q = 32q'], correta: 0, valor: 2.5,
      porque: 'Na primeira, q quilos custam 30q mais a entrega (5); na segunda, 32q. “O mesmo” é o sinal de igual.', resposta: 'q = 2,5: com 2,5 kg as duas cobram R$ 80,00.' },
    { titulo: 'Média das provas', texto: 'Nas duas primeiras provas, Rita tirou 5 e 8. Ela quer média 7 nas três provas. Seja n a nota da terceira prova.',
      opcoes: ['5 + 8 + n/3 = 7', '(5 + 8 + n)/3 = 7', '(5 + 8 + n)/2 = 7', '5 + 8 + n = 7'], correta: 1, valor: 8,
      porque: 'A média soma as três notas e divide por 3 (as três juntas, por isso os parênteses).', resposta: 'n = 8: ela precisa tirar 8.' },
    { titulo: 'Venda de castanhas', texto: 'A metade do que João ganhou vendendo castanha de caju, mais R$ 12,00 de gorjeta, deu R$ 40,00. Seja g o que ele ganhou com as castanhas.',
      opcoes: ['2g + 12 = 40', 'g/2 + 12 = 40', '(g + 12)/2 = 40', 'g/2 = 40 + 12'], correta: 1, valor: 56,
      porque: 'Só a venda é dividida por 2 (g/2); a gorjeta entra inteira.', resposta: 'g = 56: ele ganhou R$ 56,00 com as castanhas.' },
    { titulo: 'Câmara fria', texto: 'A câmara fria de um barco de pesca em Camocim estava a 4 °C e esfriou 3 °C por hora até chegar a −11 °C. Seja h o número de horas.',
      opcoes: ['4 + 3h = −11', '4 − 3h = −11', '3h − 4 = −11', '−3h = −11'], correta: 1, valor: 5,
      porque: 'A temperatura começa em 4 e cai 3 a cada hora: 4 − 3h.', resposta: 'h = 5: foram 5 horas.' },
    { titulo: 'Plano de celular', texto: 'O plano A custa R$ 20,00 por mês mais R$ 0,50 por minuto de ligação; o plano B custa R$ 35,00 fixos. Seja m o número de minutos em que o plano A sai mais barato que o B.',
      opcoes: ['20 + 0,5m < 35', '20 + 0,5m > 35', '20,5m < 35', '0,5m < 35'], correta: 0, valor: 30,
      porque: 'O plano A custa 20 + 0,5m; “mais barato que o B” é menor que 35: <.', resposta: 'm < 30: menos de 30 minutos.' },
    { titulo: 'Caminhonete para a feira', texto: 'Seu Antônio leva para a feira de Sobral, na caminhonete, no máximo 700 kg. Já há 160 kg de feijão, e cada saco de farinha pesa 50 kg. Seja s o número de sacos que ainda cabem.',
      opcoes: ['160 + 50s ≥ 700', '50s ≤ 700', '160 + 50s < 700', '160 + 50s ≤ 700'], correta: 3, valor: 10.8, contagem: true,
      porque: '“No máximo” deixa ser igual (≤), e o feijão que já está na caminhonete também conta.', resposta: 's ≤ 10,8: até 10 sacos.' },
    { titulo: 'Rifa do São João', texto: 'Para pagar o ônibus de R$ 300,00 da quadrilha do São João, a turma já tem R$ 120,00 e ganha R$ 5,00 por rifa vendida. Seja r o número de rifas.',
      opcoes: ['120 + 5r ≤ 300', '120 + 5r ≥ 300', '5r ≥ 300', '120r + 5 ≥ 300'], correta: 1, valor: 36, contagem: true,
      porque: 'O dinheiro (120 já guardados + 5 por rifa) tem de chegar pelo menos a 300: ≥.', resposta: 'r ≥ 36: no mínimo 36 rifas.' },
  ];
  const EQ_EXEMPLOS = ['2x + 3 = 11', '3x + 2 = x + 10', '2x − 5 = 17', '2(x + 5) = 18', 'x/2 + 7 = 15', '0,5x + 1,2 = 2,4', '3x − 2 > 7', '−2x < 6', '2x + 3 = 2x + 5'];

  // Sorteia uma equação (ou inequação) com solução inteira; rand injetável (testes).
  function eqSortear(rand) {
    rand = rand || Math.random;
    const ri = (a, b) => a + Math.floor(rand() * (b - a + 1));
    const nz = (a, b) => { let v = 0; while (!v) v = ri(a, b); return v; };
    const v = ri(-5, 9), tipo = ri(0, 4);
    const termo = (k, l) => (k === 1 ? '' : k === -1 ? '−' : String(k).replace('-', '−')) + l;
    const soma = (s, n) => n === 0 ? s : s + (n < 0 ? ' − ' + (-n) : ' + ' + n);
    if (tipo === 0) { const a = nz(2, 6), b = nz(-9, 12); return soma(termo(a, 'x'), b) + ' = ' + String(a * v + b).replace('-', '−'); }
    if (tipo === 1) { let a = nz(2, 6), c = nz(1, 5); if (a === c) a++; const b = ri(-8, 10), d = a * v + b - c * v; return soma(termo(a, 'x'), b) + ' = ' + soma(termo(c, 'x'), d); }
    if (tipo === 2) { const k = nz(2, 5), m = nz(-6, 6); return k + '(' + soma('x', m) + ') = ' + String(k * (v + m)).replace('-', '−'); }
    const rel = ['<', '>', '≤', '≥'][ri(0, 3)], a = tipo === 3 ? nz(2, 5) : -nz(2, 5), b = nz(-9, 9);
    return soma(termo(a, 'x'), b) + ' ' + rel + ' ' + String(a * v + b).replace('-', '−');
  }

  // Peças de um lado (termos com coeficientes inteiros): x positivos e negativos, unidades positivas e negativas.
  function eqContar(ts) {
    const c = { xp: 0, xn: 0, up: 0, un: 0 };
    for (const t of ts) {
      if (!qInt(t.q)) return null;
      const n = t.q.n;
      if (t.x) { if (n > 0) c.xp += n; else c.xn -= n; } else { if (n > 0) c.up += n; else c.un -= n; }
    }
    return c;
  }
  // As peças que a figura mostra em cada passo: as da linha de agora; num passo "dos dois lados" ou "juntar", as que se
  // anularam ficam em fantasma, aos pares (+ com −), e as que entraram e ficaram, marcadas; na divisão, as peças da linha
  // de antes repartidas em grupos iguais (o 1º grupo destacado é a linha de agora).
  function eqPecasDoPasso(R, p) {
    const n = R.linhas.length, i = Math.min(p, n - 1), lin = R.linhas[i];
    const lado = ts => { const c = eqContar(ts); return c && { c, fant: { x: 0, u: 0 }, novo: { x: 0, u: 0 } }; };
    const plano = () => ({ L: lado(lin.L), R: lado(lin.R), grupos: null, rel: lin.rel });
    if (p >= n || i === 0 || !lin.op) return plano();
    const ant = R.linhas[i - 1];
    if (lin.tipo === 'somar' || lin.tipo === 'juntar') {
      const add = lin.tipo === 'somar' ? (lin.somaX ? { x: lin.somaX, u: Q0 } : { x: Q0, u: lin.somaU }) : { x: Q0, u: Q0 };
      const um = (tsAnt, tsNovo) => {
        const c0 = eqContar(tsAnt), c1 = eqContar(tsNovo);
        if (!c0 || !c1 || !qInt(add.x) || !qInt(add.u)) return null;
        const r = { c: c1, fant: { x: 0, u: 0 }, novo: { x: 0, u: 0 } };
        [['x', 'xp', 'xn'], ['u', 'up', 'un']].forEach(([k, p1, n1]) => {
          const a = add[k].n, P = c0[p1] + Math.max(a, 0), N = c0[n1] + Math.max(-a, 0);
          r.fant[k] = Math.min(P, N);
          const sobra = c1[p1] || c1[n1];
          r.novo[k] = a > 0 && c1[p1] > 0 ? Math.min(a, sobra) : a < 0 && c1[n1] > 0 ? Math.min(-a, sobra) : 0;
        });
        return r;
      };
      return { L: um(ant.L, lin.L), R: um(ant.R, lin.R), grupos: null, rel: lin.rel };
    }
    if (lin.tipo === 'dividir' && !qIgual(lin.k, Q(-1))) {
      const k = lin.k;
      if (!qInt(k)) return { L: null, R: null };
      const g = Math.abs(k.n), cL = eqContar(ant.L), cR = eqContar(ant.R);
      const divide = c => c && ['xp', 'xn', 'up', 'un'].every(q => c[q] % g === 0);
      if (!divide(cL) || !divide(cR)) return { L: null, R: null };
      return { L: { c: cL, fant: { x: 0, u: 0 }, novo: { x: 0, u: 0 } }, R: { c: cR, fant: { x: 0, u: 0 }, novo: { x: 0, u: 0 } }, grupos: g, rel: ant.rel };
    }
    return plano();
  }
  // As peças servem? Coeficientes inteiros em todas as linhas e poucas peças (cabem legíveis).
  function eqPecasServem(R) {
    if (R.linhas.some(l => l.tipo === 'mult')) return { ok: false, motivo: 'Com fração, as peças não servem (não há meia barra): veja no gráfico.' };
    for (let p = 0; p <= R.linhas.length; p++) {
      const e = eqPecasDoPasso(R, p);
      if (!e.L || !e.R) return { ok: false, motivo: 'As peças só servem com números inteiros e quando a divisão reparte as peças em grupos iguais: veja no gráfico.' };
      for (const s of [e.L, e.R]) {
        const x = s.c.xp + s.c.xn + 2 * s.fant.x, u = s.c.up + s.c.un + 2 * s.fant.u;
        if (x > EQ_PECAS_MAX.x || u > EQ_PECAS_MAX.u) return { ok: false, motivo: `As peças só servem com até ${EQ_PECAS_MAX.x} barras de x e ${EQ_PECAS_MAX.u} quadradinhos de cada lado (contando os que se anulam): com números maiores, o gráfico.` };
      }
    }
    return { ok: true };
  }

  // ---- Estado da aba: o texto digitado vira a análise (A), guardada enquanto o texto não muda ----
  function eqAnalisar() {
    const st = state.eq;
    const chave = st.texto + '|' + st.contagem;
    let R = eqUltima && eqUltima.chave === chave ? eqUltima.R : null, erro = null;
    if (!R && st.carregada) {
      try { R = eqResolver(st.texto, st.contagem); } catch (e) { if (e instanceof EqErro) erro = e.msg; else throw e; }
    }
    const A = { st, R, erro, chave };
    if (R) {
      A.total = R.linhas.length + 1; // as linhas e o "conferir"
      st.passo = Math.max(0, Math.min(st.passo, A.total - 1));
      A.passo = st.passo;
      A.final = A.passo >= R.linhas.length - 1;
      A.conferindo = A.passo >= R.linhas.length;
      A.pecas = eqUltima && eqUltima.R === R ? eqUltima.pecas : eqPecasServem(R);
      const auto = A.pecas.ok && R.rel0 === '=' ? 'pecas' : 'grafico';
      A.fig = st.figura === 'pecas' ? (A.pecas.ok ? 'pecas' : 'grafico') : st.figura === 'grafico' ? 'grafico' : auto;
      A.figAviso = st.figura === 'pecas' && !A.pecas.ok ? A.pecas.motivo : null;
      A.teste = st.teste ? eqTestar(R, st.teste) : null;
    }
    eqUltima = A;
    return A;
  }

  // ---- Texto: quadro da cena, Resultados e Controles ----
  function eqEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  // Linhas até o passo atual. Com `compacto` (celular), só o que leva à linha de agora fica à vista (CSS).
  function eqLinhasHTML(A, comFrase) {
    const R = A.R, out = [];
    if (!R) return '';
    const ate = Math.min(A.passo, R.linhas.length - 1);
    for (let i = 0; i <= ate; i++) {
      const l = R.linhas[i], atual = i === ate && !A.conferindo;
      if (l.op) out.push(`<div class="eq-op${l.vira ? ' eq-vira' : ''}${atual ? ' eq-op-atual' : ''}">${eqEsc(l.op)}</div>`);
      if (l.detalhe) out.push(`<div class="eq-detalhe${atual ? ' eq-op-atual' : ''}">${eqEsc(l.detalhe)}</div>`);
      out.push(`<div class="eq-linha${i === 0 ? ' eq-l0' : ''}${l.final && A.final ? ' eq-final' : ''}${atual ? ' eq-atual' : ''}">${eqEsc(l.texto)}</div>`);
    }
    if (A.final && comFrase) {
      out.push(`<div class="eq-frase${A.conferindo ? '' : ' eq-op-atual'}">${eqEsc(R.frase)}</div>`);
      if (R.naturais) out.push(`<div class="eq-frase eq-naturais${A.conferindo ? '' : ' eq-op-atual'}">${eqEsc(R.naturais.texto)}</div>`);
    }
    if (A.conferindo) out.push(`<div class="eq-conferir eq-atual"><b>Conferir</b> na equação de partida: ${R.conferir.map(c => eqEsc(c.texto)).join('<br>')}</div>`);
    if (A.teste && comFrase) out.push(`<div class="eq-teste-linha">${eqEsc(A.teste.texto)}</div>`);
    return out.join('');
  }
  function eqProblemaAtual() { const i = state.eq.problema; return i === null || i === undefined ? null : EQ_PROBLEMAS[i] || null; }
  function eqQuadroHTML(A) {
    const pr = eqProblemaAtual();
    if (!state.eq.carregada && pr) return `<div class="eq-problema"><b>${eqEsc(pr.titulo)}.</b> ${eqEsc(pr.texto)}</div><div class="eq-linha eq-atual eq-espera">Qual é a equação? (escolha no painel)</div>`;
    if (!A.R) return `<div class="eq-linha eq-atual eq-espera">${eqEsc(A.erro || 'Digite uma equação no painel.')}</div>`;
    return eqLinhasHTML(A, true);
  }
  function updateEqPanel(A) {
    const q = document.getElementById('eqQuadroLinhas');
    const html = eqQuadroHTML(A);
    if (q.innerHTML !== html) {
      q.innerHTML = html;
      if (q.scrollHeight !== undefined) q.scrollTop = state.eq.carregada ? q.scrollHeight : 0; // a linha de agora à vista (no fim); o problema, do começo
    }
    const R = A.R, tot = R ? A.total : 0;
    document.getElementById('eqPassoNum').textContent = R ? `${A.passo + 1}/${tot}` : '–';
    ['eqPassoAnt', 'eqAntBtn', 'eqInicioBtn'].forEach(id => { document.getElementById(id).disabled = !R || A.passo <= 0; });
    ['eqPassoProx', 'eqProxBtn', 'eqTudoBtn'].forEach(id => { document.getElementById(id).disabled = !R || A.passo >= tot - 1; });
    // Controles: o passo de agora em palavras
    let passoTxt = 'Escolha a equação do problema (ou digite uma) para resolver.';
    if (R) {
      const l = R.linhas[Math.min(A.passo, R.linhas.length - 1)];
      passoTxt = A.conferindo ? `Passo ${tot} de ${tot}: conferir na equação de partida.` : A.passo === 0 ? `Passo 1 de ${tot}: a equação de partida.` : `Passo ${A.passo + 1} de ${tot}: ${l.op}.`;
    }
    document.getElementById('eqPassoTexto').textContent = passoTxt;
    // Figura: qual está valendo
    document.querySelectorAll('.eq-fig-btn').forEach(b => { const on = R && b.dataset.fig === A.fig; b.classList.toggle('active', !!on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    const fa = document.getElementById('eqFiguraAviso');
    const fmsg = !R ? '' : A.figAviso ? '⚠ ' + A.figAviso : (state.eq.figura === 'auto' ? (A.fig === 'pecas' ? 'Escolhida sozinha: peças (números inteiros pequenos).' : (R.rel0 === '=' ? 'Escolhida sozinha: gráfico (' + (A.pecas.ok ? 'troque para Peças, se quiser' : A.pecas.motivo.replace(/^.*?: /, '').replace(/\.$/, '')) + ').' : 'Escolhida sozinha: gráfico (inequação: o trecho que serve aparece pintado).')) : '');
    fa.textContent = fmsg; fa.classList.toggle('hidden', !fmsg); fa.classList.toggle('nota', !A.figAviso);
    // Resultados
    document.getElementById('eqStatEq').textContent = R ? R.linhas[0].texto : '—';
    document.getElementById('eqStatTipo').textContent = R ? (R.rel0 === '=' ? 'equação' : 'inequação') + (R.contagem ? ' · só naturais' : '') : '—';
    document.getElementById('eqStatPasso').textContent = R ? `${A.passo + 1} de ${tot}` : '—';
    const solTxt = !R ? '—' : !A.final ? 'avance os passos' : R.sol.tipo === 'unica' ? `${R.letra} = ${qTexto(R.sol.v, true)}` : R.sol.tipo === 'intervalo' ? `${R.letra} ${R.sol.rel} ${qTexto(R.sol.v, true)}` : R.sol.tipo === 'todas' ? 'qualquer número' : 'nenhum número';
    document.getElementById('eqStatSol').textContent = solTxt;
    document.getElementById('eqStatFig').textContent = R ? (A.fig === 'pecas' ? 'peças' : 'gráfico das duas retas') : '—';
    const rl = document.getElementById('eqResLinhas'), rh = R ? eqLinhasHTML(A, true) : eqQuadroHTML(A);
    if (rl.innerHTML !== rh) rl.innerHTML = rh;
    const pr = eqProblemaAtual();
    document.getElementById('eqStatProblema').textContent = pr ? pr.titulo : '—';
    updateShapeNameBanner(null); // nesta aba o quadro da resolução faz o papel do letreiro
  }
  // Controles que mostram o estado (sem refazer a cena): caixas, problema, opções.
  function syncEqUI() {
    const st = state.eq, ent = document.getElementById('eqEntrada');
    if (document.activeElement !== ent && !ent.classList.contains('invalido')) ent.value = st.carregada ? st.texto : '';
    document.getElementById('eqContagem').checked = !!st.contagem;
    const pr = eqProblemaAtual();
    document.getElementById('eqProbNum').textContent = pr ? `Problema ${st.problema + 1} de ${EQ_PROBLEMAS.length}` : `${EQ_PROBLEMAS.length} problemas`;
    document.getElementById('eqProbTexto').textContent = pr ? pr.titulo + '. ' + pr.texto : 'Toque em ▶ para ver um problema e escolher a equação (ou inequação) que o representa.';
    const ops = document.getElementById('eqProbOpcoes');
    ops.classList.toggle('hidden', !pr);
    ops.querySelectorAll('.eq-opcao-btn').forEach((b, i) => {
      b.textContent = pr ? `${'ABCD'[i]}) ${pr.opcoes[i]}` : '';
      const esc = st.escolha === i, certa = st.revelada && pr && i === pr.correta;
      b.classList.toggle('active', esc); b.setAttribute('aria-pressed', esc ? 'true' : 'false');
      b.classList.toggle('eq-certa', !!certa);
      b.classList.toggle('eq-errada', !!(st.revelada && esc && pr && i !== pr.correta));
    });
    document.getElementById('eqRevelarBtn').disabled = !pr;
    document.getElementById('eqResolverEstaBtn').disabled = !pr;
    const pq = document.getElementById('eqProbPorque');
    pq.classList.toggle('hidden', !(pr && st.revelada));
    pq.textContent = pr && st.revelada ? `Certa: ${'ABCD'[pr.correta]}) ${pr.opcoes[pr.correta]}. ${pr.porque}` + (st.escolha !== null && st.escolha !== pr.correta ? ` A turma escolheu ${'ABCD'[st.escolha]}: resolva a escolhida para ver no que dá.` : '') : '';
    const ti = document.getElementById('eqTesteInput');
    if (document.activeElement !== ti && !ti.classList.contains('invalido')) ti.value = st.teste ? qTexto(st.teste) : '';
  }
  function eqAviso(id, msg, nota) {
    const el = document.getElementById(id + 'Aviso'), cx = document.getElementById(id);
    if (el) { el.textContent = msg ? (nota ? msg : '⚠ ' + msg) : ''; el.classList.toggle('hidden', !msg); el.classList.toggle('nota', !!nota); }
    if (cx) cx.classList.toggle('invalido', !!msg && !nota);
  }
  // Carrega uma equação (digitada, exemplo, sorteio ou do problema): volta ao passo 1.
  function eqCarregar(texto, op) {
    op = op || {};
    try { eqResolver(texto, op.contagem !== undefined ? op.contagem : state.eq.contagem); }
    catch (e) { if (!(e instanceof EqErro)) throw e; if (!op.silencioso) eqAviso('eqEntrada', e.msg); return false; }
    Object.assign(state.eq, { texto: String(texto).trim(), passo: op.passo || 0, carregada: true });
    if (op.contagem !== undefined) state.eq.contagem = op.contagem;
    if (!op.manterTeste) state.eq.teste = null;
    eqAviso('eqEntrada', null);
    eqAviso('eqTesteInput', null);
    syncEqUI();
    scheduleRebuild();
    return true;
  }
  function eqPasso(d) {
    const A = eqAnalisar(); // a análise do texto de agora (a cena pode ainda não ter sido refeita)
    if (!A || !A.R) return;
    const novo = Math.max(0, Math.min(A.total - 1, d === Infinity ? A.total - 1 : d === -Infinity ? 0 : state.eq.passo + d));
    if (novo === state.eq.passo) return;
    state.eq.passo = novo;
    scheduleRebuild();
  }
  function ehEq() { return state.mode === 'eq'; }
  // Fase 8b: as abas com quadro na cena e figura montada para a área livre (Equações e as situações da Proporcionalidade).
  function ehFigQuadro() { return state.mode === 'eq' || propEhFig(); }
  function quadroAtual() { return state.mode === 'eq' ? document.getElementById('eqQuadro') : propEhFig() ? document.getElementById('propQuadro') : null; }
  function layoutFig() { return state.mode === 'eq' ? eqLayout : null; } // (8b2: a Proporcionalidade desenha na camada #propCena)

  // ---- Áreas livres da figura: fora do quadro, dos botões da vista, da caneta e das abas ‹ › dos painéis ----
  function eqRetanguloQuadro() {
    const el = quadroAtual();
    if (!el || !el.getBoundingClientRect || el.classList.contains('hidden') || cenaApertada()) return null;
    const rb = el.getBoundingClientRect(), rc = container.getBoundingClientRect();
    if (!(rb.width > 0 && rb.height > 0)) return null;
    return { l: rb.left - rc.left, t: rb.top - rc.top, r: rb.right - rc.left, b: rb.bottom - rc.top };
  }
  function eqOcupados(f) {
    const cel = window.innerWidth <= 900;
    return [eqRetanguloQuadro(), cel ? seqRetanguloCel('viewBar', f) : retanguloBotoesVista(f), cel ? seqRetanguloCel('annotateToolbar', f) : retanguloCaneta(f),
      retanguloAbaPainel('controlsToggle', f), retanguloAbaPainel('statsToggle', f)];
  }
  // Como areasLivres(), mas a área que sobra pode ser estreita (no computador, com os dois painéis abertos e o quadro
  // ao lado, sobram ~300 px dos 1.366: menos que os 30% que areasLivres() exige).
  function eqAreasLivres(f, ocupados) {
    let areas = [f];
    const g = BOTOES_FOLGA;
    ocupados.forEach(bt => {
      if (!bt) return;
      const novas = [];
      areas.forEach(a => {
        if (bt.r <= a.l || bt.l >= a.w - a.r || bt.b <= a.t || bt.t >= a.h - a.b) { novas.push(a); return; }
        const opcoes = [
          Object.assign({}, a, { t: Math.max(a.t, bt.b + g) }), Object.assign({}, a, { b: Math.max(a.b, a.h - bt.t + g) }),
          Object.assign({}, a, { l: Math.max(a.l, bt.r + g) }), Object.assign({}, a, { r: Math.max(a.r, a.w - bt.l + g) }),
        ].filter(o => o.w - o.l - o.r >= 80 && o.h - o.t - o.b >= 30);
        if (opcoes.length) opcoes.forEach(o => novas.push(o)); else novas.push(a);
      });
      areas = novas;
    });
    const vistas = new Set();
    areas = areas.filter(a => { const k = [a.l, a.t, a.r, a.b].map(v => v.toFixed(2)).join(); if (vistas.has(k)) return false; vistas.add(k); return true; });
    const cruza = a => ocupados.some(o => o && o.r > a.l && o.l < a.w - a.r && o.b > a.t && o.t < a.h - a.b);
    const dentro = (a, b) => a !== b && a.l >= b.l - 1e-6 && a.r >= b.r - 1e-6 && a.t >= b.t - 1e-6 && a.b >= b.b - 1e-6;
    const limpas = areas.filter(a => !cruza(a));
    return limpas.length ? limpas.filter(a => !limpas.some(b => dentro(a, b))) : areas;
  }
  // Base: a cena menos 8 px de cada lado no celular (numa cena muito baixa, menos), a área livre de sempre no computador.
  function eqBaseLivre() {
    const f = seqBaseLivre();
    if (window.innerWidth > 900) return f;
    const m = Math.min(8, f.h / 6);
    return Object.assign({}, f, { t: m, b: m });
  }
  function areasEq() { const f = eqBaseLivre(); return eqAreasLivres(f, eqOcupados(f)); }
  // O que estava ocupado quando a figura foi montada (quadro, botões da vista, caneta…): se mudar (a caneta abriu, a
  // gaveta abriu, o modo aula ligou), a figura é montada de novo para a área livre nova.
  function eqChaveOcupados() { const f = seqBaseLivre(); return JSON.stringify([f.w, f.h].concat(eqOcupados(f).map(o => o && [o.l, o.t, o.r, o.b].map(v => Math.round(v))))); }
  function conferirReservaEq() {
    if (state.mode === 'prop' && propEhFig()) { pcConferir(); return; } // Fase 8b2: a camada 2D da Proporcionalidade
    if (!ehFigQuadro() || camAnim || !planeGroup.children.length || eqReserva === null) return;
    if (eqChaveOcupados() === eqReserva) return;
    if (view === '2d' ? viewTouched : toque3D) return; // o professor mexeu no zoom/girou: a vista fica como ele deixou
    pendingRebuild = false;
    rebuild();
    requestRender();
  }
  function freeRectEq(box) {
    const opcoes = areasEq();
    const unidPorPx = o => Math.max(box.w / Math.max(1, o.w - o.l - o.r), box.h / Math.max(1, o.h - o.t - o.b));
    return opcoes.reduce((m, o) => (unidPorPx(o) < unidPorPx(m) - 1e-12 ? o : m));
  }
  function enquadrarEq3D() {
    if (!ehFigQuadro() || !planeGroup.children.length) return false;
    seq3DPendente = false;
    baseCameraPadrao();
    const pts = pontosSeq3D();
    if (!pts.length) return false;
    let melhor = null;
    areasEq().forEach(a => { const k = camaraQueCabe(pts, a); if (k && (!melhor || k.dist < melhor.dist - 1e-9)) melhor = k; });
    if (!melhor) { frameOn(defaultFramingCenter(), defaultFramingRadius(), false); return true; }
    const vfov = THREE.MathUtils.degToRad(FOV3D), hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    frameOn(melhor.target, melhor.dist * Math.sin(Math.min(vfov, hfov) / 2), false);
    return true;
  }
  // Altura (px) que o quadro ocupa na cena do celular, com a folga até a figura (para a regra da cena apertada).
  // Fase 8b (Parte A): pelas alturas do CSS (--eq-quadro-cel: 96 px; quadro baixo: 58 px), e não pela medida de agora,
  // que muda com a classe quadro-compacto (a conta da cena apertada não pode depender dela mesma).
  function eqQuadroAltura(compacto) {
    const el = quadroAtual();
    if (!el || el.classList.contains('hidden')) return 0;
    return (compacto ? EQ_QUADRO_COMPACTO : EQ_QUADRO_CEL) + 14;
  }

  // ---- Figura: desenho (itens no plano z = 0) e caixa, para um tamanho de rótulo h ----
  // Tamanho dos rótulos na tela (px de altura do selo; a letra fica com ~2/3 disso).
  function eqRotuloPx() {
    const W = window.innerWidth || 1366;
    let px = W >= 1600 ? 30 : (W <= 900 ? 22 : 25);
    if (Lab.aula && Lab.aula.ativo && W > 900) px *= 1.15;
    return px;
  }
  function eqLarg(t, h) { return getLabelTexture(t, '#fdf9f1', 'rgba(10,28,58,0.85)', 54, true).aspect * h; }
  const EQ_U = 1, EQ_GAP = 0.2, EQ_XH = 3.4; // quadradinho, vão, altura da barra x (= coluna de 3 quadradinhos)
  // Um lado das peças: barras (x) e colunas de 3 quadradinhos (1); pares que se anulam em fantasma; grupos.
  function eqLadoPecas(s, x0, itens, grupos, chave) {
    const c = s.c;
    if (grupos && c.xp + c.xn + c.up + c.un === 0) grupos = null; // lado vazio (0): nada a repartir
    const novoX = s.novo.x, novoU = s.novo.u;
    // sólidos (os "novos" por último, para ficarem juntos)
    const nx = c.xp || c.xn, sx = c.xp ? 1 : -1, nu = c.up || c.un, su = c.up ? 1 : -1;
    let x = x0;
    const G = grupos || 1;
    for (let g = 0; g < G; g++) {
      const gx0 = x;
      const qx = Math.round((c.xp + c.xn) / G), qu = Math.round((c.up + c.un) / G);
      const bxs = grupos ? qx : nx, bus = grupos ? qu : nu;
      for (let i = 0; i < bxs; i++) {
        const novo = !grupos && i >= bxs - novoX;
        itens.push({ tipo: 'peca', kind: 'x', s: grupos ? (c.xp ? 1 : -1) : sx, x, y: 0, w: EQ_U, h: EQ_XH, grupo: g, novo, lado: chave });
        x += EQ_U + EQ_GAP;
      }
      if (!grupos) for (let i = 0; i < s.fant.x; i++) { // par x com −x em fantasma
        itens.push({ tipo: 'peca', kind: 'x', s: 1, x, y: 0, w: EQ_U, h: EQ_XH, fant: true, lado: chave });
        itens.push({ tipo: 'peca', kind: 'x', s: -1, x: x + EQ_U + EQ_GAP / 2, y: 0, w: EQ_U, h: EQ_XH, fant: true, lado: chave });
        itens.push({ tipo: 'moldura', x0: x - 0.1, y0: -0.1, x1: x + 2 * EQ_U + EQ_GAP / 2 + 0.1, y1: EQ_XH + 0.1, cor: 0xa9b7d1, papel: 'par' });
        x += 2 * EQ_U + EQ_GAP / 2 + EQ_GAP + 0.1;
      }
      const sgU = grupos ? (c.up ? 1 : -1) : su;
      for (let i = 0; i < bus; i++) {
        const col = Math.floor(i / 3), row = i % 3;
        const novo = !grupos && i >= bus - novoU;
        itens.push({ tipo: 'peca', kind: 'u', s: sgU, x: x + col * (EQ_U + EQ_GAP), y: row * (EQ_U + EQ_GAP), w: EQ_U, h: EQ_U, grupo: g, novo, lado: chave });
      }
      if (bus) x += Math.ceil(bus / 3) * (EQ_U + EQ_GAP);
      if (!grupos) for (let i = 0; i < s.fant.u; i++) { // par 1 com −1 em fantasma: uma coluna de dois
        itens.push({ tipo: 'peca', kind: 'u', s: 1, x, y: EQ_U + EQ_GAP / 2, w: EQ_U, h: EQ_U, fant: true, lado: chave });
        itens.push({ tipo: 'peca', kind: 'u', s: -1, x, y: 0, w: EQ_U, h: EQ_U, fant: true, lado: chave });
        itens.push({ tipo: 'moldura', x0: x - 0.1, y0: -0.1, x1: x + EQ_U + 0.1, y1: 2 * EQ_U + EQ_GAP / 2 + 0.1, cor: 0xa9b7d1, papel: 'par' });
        x += EQ_U + EQ_GAP + 0.1;
      }
      if (grupos) {
        itens.push({ tipo: 'moldura', x0: gx0 - 0.18, y0: -0.18, x1: x - EQ_GAP + 0.18, y1: EQ_XH + 0.18, cor: g === 0 ? 0xffc72c : 0x6c85ad, papel: 'grupo', grupo: g });
        x += 0.6;
      }
    }
    if (x === x0) return { x0, x1: x0 + 1.6, vazio: true };
    return { x0, x1: x - (grupos ? 0.6 : EQ_GAP) };
  }
  function eqLayoutPecas(A, h) {
    const e = eqPecasDoPasso(A.R, A.passo), itens = [];
    const lados = [];
    let x = 0;
    ['L', 'R'].forEach((k, i) => {
      if (i === 1) { x += 0.7; const hs = Math.max(1.5 * h, 1.1); itens.push({ tipo: 'texto', t: e.rel, x: x + eqLarg(e.rel, hs) / 2, y: EQ_XH / 2, h: hs, papel: 'rel', bg: 'rgba(10,28,58,0.0)' }); x += eqLarg(e.rel, hs) + 0.7; }
      const r = eqLadoPecas(e[k], x, itens, e.grupos, k);
      if (r.vazio) itens.push({ tipo: 'texto', t: '0', x: r.x0 + 0.8, y: EQ_XH / 2, h: Math.max(h, 0.9), papel: 'zero' });
      itens.push({ tipo: 'mesa', x0: r.x0 - 0.35, y0: -0.4, x1: r.x1 + 0.35, y1: EQ_XH + 0.4, lado: k });
      lados.push(r);
      x = r.x1 + 0.35;
    });
    const cx = x / 2;
    itens.forEach(it => { if ('x' in it && it.tipo !== 'moldura' && it.tipo !== 'mesa') it.x -= cx; if (it.tipo === 'moldura' || it.tipo === 'mesa') { it.x0 -= cx; it.x1 -= cx; } });
    if (A.final && A.R.rel0 !== '=' && A.R.sol.tipo !== 'unica') eqRetaNumerica(A, itens, h, -0.4 - 0.9 - 1.2 * h, null);
    return eqFecharLayout(itens, h, window.innerWidth <= 900 ? 2 : 1.2); // celular: rótulos maiores, mesmo que a figura encolha
  }
  function eqFecharLayout(itens, h, hMax) {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    const inc = (a, b, c, d) => { x0 = Math.min(x0, a, c); x1 = Math.max(x1, a, c); y0 = Math.min(y0, b, d); y1 = Math.max(y1, b, d); };
    itens.forEach(it => {
      if (it.tipo === 'peca') inc(it.x, it.y, it.x + it.w, it.y + it.h);
      else if (it.tipo === 'moldura' || it.tipo === 'mesa') inc(it.x0, it.y0, it.x1, it.y1);
      else if (it.tipo === 'texto') { const w = eqLarg(it.t, it.h) / 2; inc(it.x - w, it.y - it.h / 2, it.x + w, it.y + it.h / 2); }
      else if (it.tipo === 'seg') inc(it.x0 - it.r, it.y0 - it.r, it.x1 + it.r, it.y1 + it.r);
      else if (it.tipo === 'ponto') inc(it.x - it.r, it.y - it.r, it.x + it.r, it.y + it.r);
      else if (it.tipo === 'seta') inc(it.x - 0.3, it.y - 0.2, it.x + 0.3, it.y + 0.2);
    });
    const m = 0.3;
    return { itens, h, hMax, box: { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: x1 - x0 + 2 * m, h: y1 - y0 + 2 * m }, x0: x0 - m, x1: x1 + m, y0: y0 - m, y1: y1 + m };
  }
  // Janela do eixo x (a mesma em todos os passos: o x do encontro não muda de lugar) e marcas "redondas".
  function eqJanelaX(A) {
    const R = A.R, c = [0];
    if (R.sol.v) c.push(qVal(R.sol.v));
    if (A.teste) c.push(qVal(state.eq.teste));
    let lo = Math.min(...c), hi = Math.max(...c);
    if (hi - lo < 4) { const m = (lo + hi) / 2; lo = Math.min(lo, m - 2); hi = Math.max(hi, m + 2); }
    const pad = (hi - lo) * 0.3;
    return [lo - pad, hi + pad];
  }
  function eqMarcas(lo, hi, larguraMundo, espacoMin) { // marcas com pelo menos espacoMin (mundo) entre elas
    const span = hi - lo;
    let passo = Math.max(passoBonitoAbaixo(span / 4), passoBonito(span * espacoMin / larguraMundo)); // 4 a 8 marcas, sem os números se tocarem
    const out = [];
    for (let k = Math.ceil(lo / passo - 1e-9); k * passo <= hi + 1e-9 && out.length < 40; k++) out.push(k === 0 ? 0 : limpo(k * passo));
    return { passo, marcas: out };
  }
  // Reta numérica (inequação e contagem) no y dado, com a mesma janela X do gráfico (ou uma própria, nas peças).
  function eqRetaNumerica(A, itens, h, y, J) {
    const R = A.R, GW = 10;
    let lo, hi;
    if (J) { lo = J.lo; hi = J.hi; } else { const v = R.sol.v ? qVal(R.sol.v) : 0; lo = Math.min(0, v) - 3; hi = Math.max(0, v) + 3; }
    const X = v => (v - (lo + hi) / 2) / (hi - lo) * GW;
    itens.push({ tipo: 'seg', x0: -GW / 2, y0: y, x1: GW / 2, y1: y, r: 0.035, cor: 0xd8dee9, papel: 'reta' });
    const mk = eqMarcas(lo, hi, GW, Math.max(1.6, ...[lo, hi].map(v => eqLarg(num(v), h))) * 1.3);
    mk.marcas.forEach(v => {
      itens.push({ tipo: 'seg', x0: X(v), y0: y - 0.15, x1: X(v), y1: y + 0.15, r: 0.025, cor: 0xd8dee9, papel: 'marca' });
      itens.push({ tipo: 'texto', t: num(v), x: X(v), y: y - 0.25 - h / 2, h, papel: 'marcaReta' });
    });
    const s = R.sol, cor = EQ_COR.sol;
    if (R.contagem && R.naturais) {
      const nat = R.naturais;
      for (let k = Math.max(0, Math.ceil(lo)); k <= Math.min(hi, 1e6) && k - Math.max(0, Math.ceil(lo)) < 200; k++) {
        if (k >= nat.de && k <= nat.ate) itens.push({ tipo: 'ponto', x: X(k), y, r: 0.13, cor, papel: 'natural', valor: k });
      }
      return;
    }
    if (s.tipo === 'todas') { itens.push({ tipo: 'seg', x0: -GW / 2, y0: y, x1: GW / 2, y1: y, r: 0.09, cor, papel: 'solucao' }); return; }
    if (s.tipo !== 'intervalo') return;
    const v = qVal(s.v), sobe = s.rel === '>' || s.rel === '≥', xv = X(v);
    itens.push({ tipo: 'seg', x0: sobe ? xv : -GW / 2, y0: y, x1: sobe ? GW / 2 : xv, y1: y, r: 0.09, cor, papel: 'solucao' });
    itens.push({ tipo: 'seta', x: sobe ? GW / 2 : -GW / 2, y, dir: sobe ? 1 : -1, cor });
    itens.push({ tipo: 'ponto', x: xv, y, r: 0.2, cor, aberto: s.rel === '<' || s.rel === '>', papel: 'borda' });
  }
  // forma: { GH, lado } — altura do gráfico (no mundo; a largura é sempre 10) e legenda ao lado (área baixa e larga,
  // como a do celular), para os rótulos ficarem maiores na tela.
  function eqLayoutGrafico(A, h, forma) {
    forma = forma || { GH: 6, lado: false };
    const R = A.R, itens = [], GW = 10, GH = forma.GH;
    const i = Math.min(A.passo, R.linhas.length - 1), lin = R.linhas[i];
    const jl = eqJuntar(lin.L), jr = eqJuntar(lin.R);
    const fL = x => qVal(jl.a) * x + qVal(jl.b), fR = x => qVal(jr.a) * x + qVal(jr.b);
    const [xlo, xhi] = eqJanelaX(A);
    const ys = [0, fL(xlo), fL(xhi), fR(xlo), fR(xhi)];
    if (R.sol.v) ys.push(fL(qVal(R.sol.v)));
    let ylo = Math.min(...ys), yhi = Math.max(...ys);
    if (yhi - ylo < 1e-9) { ylo -= 5; yhi += 5; }
    const py = (yhi - ylo) * 0.12; ylo -= py; yhi += py;
    const X = x => (x - (xlo + xhi) / 2) / (xhi - xlo) * GW, Y = y => (y - (ylo + yhi) / 2) / (yhi - ylo) * GH;
    const eixoY = ylo <= 0 && yhi >= 0 ? Y(0) : -GH / 2, eixoX = xlo <= 0 && xhi >= 0 ? X(0) : -GW / 2;
    itens.push({ tipo: 'seg', x0: -GW / 2, y0: eixoY, x1: GW / 2, y1: eixoY, r: 0.035, cor: 0xd8dee9, papel: 'eixo' });
    itens.push({ tipo: 'seg', x0: eixoX, y0: -GH / 2, x1: eixoX, y1: GH / 2, r: 0.035, cor: 0xd8dee9, papel: 'eixo' });
    const mx = eqMarcas(xlo, xhi, GW, 1.3 * Math.max(...[xlo, xhi].map(v => eqLarg(num(limpo(v)), h)), 1.2 * h));
    const vSol = R.sol.v ? qVal(R.sol.v) : null, mostraSol = A.final && R.sol.tipo !== 'nenhuma' && R.sol.tipo !== 'todas' && vSol !== null;
    mx.marcas.forEach(v => {
      itens.push({ tipo: 'seg', x0: X(v), y0: -GH / 2, x1: X(v), y1: GH / 2, r: 0.008, cor: 0x2c4570, papel: 'grade' });
      if (mostraSol && Math.abs(X(v) - X(vSol)) < (eqLarg(num(v), h) + eqLarg(`${R.letra} = ${qTexto(R.sol.v)}`, h)) / 2 + 0.15 * h) return; // o valor da solução fica no lugar
      itens.push({ tipo: 'texto', t: num(v), x: X(v), y: eixoY - 0.2 - h / 2, h, papel: 'marcaX' });
    });
    const my = eqMarcas(ylo, yhi, GH, 1.5 * h);
    my.marcas.forEach(v => {
      itens.push({ tipo: 'seg', x0: -GW / 2, y0: Y(v), x1: GW / 2, y1: Y(v), r: 0.008, cor: 0x2c4570, papel: 'grade' });
      if (Math.abs(v) < 1e-12 && xlo <= 0 && xhi >= 0) return;
      const t = num(v);
      itens.push({ tipo: 'texto', t, x: eixoX - 0.2 - eqLarg(t, h) / 2, y: Y(v), h, papel: 'marcaY' });
    });
    // as duas retas (cada lado da linha de agora), cortadas na janela
    const reta = (f, cor, papel) => {
      const pts = [];
      [xlo, xhi].forEach(x => pts.push([x, f(x)]));
      const a = (f(xhi) - f(xlo)) / (xhi - xlo);
      let [p, q] = pts;
      const clip = (pt, outro) => {
        if (pt[1] > yhi && a !== 0) return [pt[0] + (yhi - pt[1]) / a, yhi];
        if (pt[1] < ylo && a !== 0) return [pt[0] + (ylo - pt[1]) / a, ylo];
        return pt;
      };
      p = clip(p, q); q = clip(q, p);
      itens.push({ tipo: 'seg', x0: X(p[0]), y0: Y(p[1]), x1: X(q[0]), y1: Y(q[1]), r: 0.06, cor, papel });
    };
    reta(fL, EQ_COR.esq, 'retaEsq');
    reta(fR, EQ_COR.dir, 'retaDir');
    const nomeL = 'esquerdo: y = ' + eqTextoTermos(lin.L, R.letra), nomeR = 'direito: y = ' + eqTextoTermos(lin.R, R.letra);
    const yLeg = GH / 2 + 0.25 + h / 2, wl = eqLarg(nomeL, h), wr = eqLarg(nomeR, h);
    if (forma.lado) { // à direita do gráfico, uma embaixo da outra
      itens.push({ tipo: 'texto', t: nomeL, x: GW / 2 + 0.4 + wl / 2, y: 0.65 * h, h, cor: '#0a1c3a', bg: 'rgba(79,195,247,0.95)', papel: 'legendaEsq' });
      itens.push({ tipo: 'texto', t: nomeR, x: GW / 2 + 0.4 + wr / 2, y: -0.65 * h, h, cor: '#0a1c3a', bg: 'rgba(240,137,28,0.95)', papel: 'legendaDir' });
    } else if (wl + wr + 0.4 <= GW + 1) {
      itens.push({ tipo: 'texto', t: nomeL, x: -GW / 2 + wl / 2, y: yLeg, h, cor: '#0a1c3a', bg: 'rgba(79,195,247,0.95)', papel: 'legendaEsq' });
      itens.push({ tipo: 'texto', t: nomeR, x: GW / 2 - wr / 2, y: yLeg, h, cor: '#0a1c3a', bg: 'rgba(240,137,28,0.95)', papel: 'legendaDir' });
    } else {
      itens.push({ tipo: 'texto', t: nomeR, x: -GW / 2 + wr / 2, y: yLeg, h, cor: '#0a1c3a', bg: 'rgba(240,137,28,0.95)', papel: 'legendaDir' });
      itens.push({ tipo: 'texto', t: nomeL, x: -GW / 2 + wl / 2, y: yLeg + 1.25 * h, h, cor: '#0a1c3a', bg: 'rgba(79,195,247,0.95)', papel: 'legendaEsq' });
    }
    // teste de um valor (no passo 1): os dois lados naquele x
    if (A.teste && A.passo === 0) {
      const t = qVal(state.eq.teste);
      if (t >= xlo && t <= xhi) {
        for (let y = -GH / 2; y < GH / 2; y += 0.4) itens.push({ tipo: 'seg', x0: X(t), y0: y, x1: X(t), y1: Math.min(y + 0.22, GH / 2), r: 0.025, cor: 0xffd93d, papel: 'teste' });
        [[fL(t), EQ_COR.esq, A.teste.k.vl], [fR(t), EQ_COR.dir, A.teste.k.vr]].forEach(([y, cor, v]) => {
          if (y < ylo || y > yhi) return;
          itens.push({ tipo: 'ponto', x: X(t), y: Y(y), r: 0.16, cor, papel: 'testePonto' });
          const tx = qTexto(v);
          itens.push({ tipo: 'texto', t: tx, x: X(t) + 0.3 + eqLarg(tx, h) / 2, y: Y(y), h, cor: '#0a1c3a', bg: cor === EQ_COR.esq ? 'rgba(79,195,247,0.95)' : 'rgba(240,137,28,0.95)', papel: 'testeValor' });
        });
      }
    }
    let yBase = eixoY - 0.2 - h - 0.1;
    if (A.final) {
      if (R.sol.tipo === 'unica' || (R.sol.tipo === 'intervalo')) {
        const yv = fL(vSol), xv = X(vSol);
        if (R.sol.tipo === 'unica' && yv >= ylo && yv <= yhi) {
          itens.push({ tipo: 'ponto', x: xv, y: Y(yv), r: 0.2, cor: 0xffd93d, papel: 'encontro' });
          for (let y = Math.min(eixoY, Y(yv)); y < Math.max(eixoY, Y(yv)); y += 0.4) itens.push({ tipo: 'seg', x0: xv, y0: y, x1: xv, y1: Math.min(y + 0.22, Math.max(eixoY, Y(yv))), r: 0.025, cor: 0xffd93d, papel: 'tracejado' });
        }
        const tv = `${R.letra} = ${qTexto(R.sol.v, false)}`;
        itens.push({ tipo: 'texto', t: tv, x: xv, y: eixoY - 0.2 - h / 2, h, cor: '#0a1c3a', bg: 'rgba(255,199,44,0.95)', papel: 'valorSol' });
        if (R.sol.tipo === 'intervalo') { // o trecho do eixo x que serve, pintado
          const sobe = R.sol.rel === '>' || R.sol.rel === '≥';
          itens.push({ tipo: 'seg', x0: sobe ? xv : -GW / 2, y0: eixoY, x1: sobe ? GW / 2 : xv, y1: eixoY, r: 0.08, cor: EQ_COR.sol, papel: 'trecho' });
          itens.push({ tipo: 'ponto', x: xv, y: eixoY, r: 0.17, cor: EQ_COR.sol, aberto: R.sol.rel === '<' || R.sol.rel === '>', papel: 'bordaEixo' });
        }
      } else {
        const tt = R.sol.tipo === 'todas' ? 'as retas coincidem: qualquer ' + R.letra + ' serve' : 'retas paralelas: não se encontram';
        itens.push({ tipo: 'texto', t: tt, x: 0, y: GH / 2 - 0.3 - h / 2, h, cor: '#0a1c3a', bg: 'rgba(255,199,44,0.95)', papel: 'semEncontro' });
      }
      if (R.rel0 !== '=') eqRetaNumerica(A, itens, h, yBase - 0.5 - 0.15 - 0.2, { lo: xlo, hi: xhi });
    }
    return eqFecharLayout(itens, h, window.innerWidth <= 900 ? 1.3 : 0.9);
  }
  // Escolhe o tamanho dos rótulos (no mundo) para eles terem eqRotuloPx() na tela, sem passar de hMax.
  function eqMontar(A) {
    // a forma do gráfico acompanha a maior área livre: numa faixa baixa e larga (celular), gráfico mais baixo e legenda ao lado
    let forma = { GH: 6, lado: false };
    if (A.fig !== 'pecas') {
      const ar = areasEq().reduce((m, o) => { const w = o.w - o.l - o.r, hh = o.h - o.t - o.b; return !m || w * hh > m.w * m.h ? { w, h: hh } : m; }, null);
      if (ar && ar.w > 0 && ar.h > 0) { const asp = ar.w / ar.h, lado = asp > 2.6; forma = { GH: THREE.MathUtils.clamp(10 / asp * (lado ? 1.7 : 1.1), 2.5, 6), lado }; }
    }
    const lay = h => A.fig === 'pecas' ? eqLayoutPecas(A, h) : eqLayoutGrafico(A, h, forma);
    const px = eqRotuloPx();
    let h = 0.5, L = lay(h);
    for (let it = 0; it < 6; it++) {
      const f = freeRectEq(L.box), fw = Math.max(40, f.w - f.l - f.r), fh = Math.max(40, f.h - f.t - f.b);
      const sc = Math.max(L.box.w / fw, L.box.h / fh);
      const h2 = THREE.MathUtils.clamp(px * sc, 0.12, L.hMax);
      if (Math.abs(h2 - h) <= 0.01 * h) break;
      h = h2; L = lay(h);
    }
    return L;
  }
  // Peças: corpo (caixa) e a face da frente com o símbolo (x, −x, 1, −1), materiais e texturas reaproveitados.
  const eqTexturas = new Map();
  function eqTexturaPeca(simb, alta, corTexto) {
    const chave = simb + (alta ? '|a' : '|b') + corTexto;
    let t = eqTexturas.get(chave);
    if (!t) {
      const cv = document.createElement('canvas'), W = 128, H = alta ? Math.round(128 * EQ_XH) : 128;
      cv.width = W; cv.height = H;
      const g = cv.getContext('2d');
      g.clearRect(0, 0, W, H);
      g.fillStyle = corTexto; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = 'bold ' + (simb.length > 1 ? 64 : 84) + 'px Manrope, sans-serif';
      g.fillText(simb, W / 2, H / 2 + 4);
      t = new THREE.CanvasTexture(cv);
      t.__labCached = true;
      eqTexturas.set(chave, t);
    }
    return t;
  }
  const eqMatsFace = new Map();
  function eqMatFace(simb, alta, corTexto, fant) {
    const chave = simb + alta + corTexto + fant;
    let m = eqMatsFace.get(chave);
    if (!m) {
      m = new THREE.MeshBasicMaterial({ map: eqTexturaPeca(simb, alta, corTexto), transparent: true, opacity: fant ? 0.3 : 1, depthWrite: !fant });
      m.userData.shared = true;
      eqMatsFace.set(chave, m);
    }
    return m;
  }
  function eqCorPeca(it) { return it.kind === 'x' ? (it.s > 0 ? EQ_COR.xPos : EQ_COR.xNeg) : (it.s > 0 ? EQ_COR.uPos : EQ_COR.uNeg); }
  function buildEqGroup(A) {
    const g = new THREE.Group();
    eqLayout = null;
    if (!A.R) return g;
    const L = eqMontar(A);
    const D = 0.5; // profundidade das peças (relevo na vista 3D)
    L.itens.forEach(it => {
      let o = null;
      if (it.tipo === 'peca') {
        const cor = eqCorPeca(it), fant = !!it.fant, fraco = A.fig === 'pecas' && it.grupo > 0;
        const mat = fant || fraco ? stdMat(cor, { transparent: true, opacity: 0.3, depthWrite: false }) : stdMat(cor);
        o = new THREE.Group();
        const corpo = new THREE.Mesh(SEQ_GEO.caixa, mat);
        corpo.scale.set(it.w * 0.96, it.h * 0.98, D);
        o.add(corpo);
        const simb = it.kind === 'x' ? (it.s > 0 ? '' : MENOS) + A.R.letra : (it.s > 0 ? '1' : MENOS + '1');
        const face = new THREE.Mesh(EQ_GEO.face, eqMatFace(simb, it.kind === 'x', textoSobre(cor), fant || fraco));
        face.scale.set(it.w * 0.96, it.h * 0.98, 1);
        face.position.z = D / 2 + 0.01;
        o.add(face);
        if (it.novo) { // entrou neste passo e ficou: contorno claro
          const ln = eqContorno(-it.w / 2 - 0.06, -it.h / 2 - 0.06, it.w / 2 + 0.06, it.h / 2 + 0.06, 0xffffff, D / 2 + 0.02);
          ln.userData.eqNovo = true; o.add(ln);
        }
        o.position.set(it.x + it.w / 2, it.y + it.h / 2, 0);
        o.userData.eqPeca = { kind: it.kind, s: it.s, fant, grupo: it.grupo, novo: !!it.novo, lado: it.lado, fraco };
      } else if (it.tipo === 'moldura') {
        o = eqContorno(it.x0, it.y0, it.x1, it.y1, it.cor, D / 2 + 0.03);
        o.userData.eqMoldura = { papel: it.papel, grupo: it.grupo };
      } else if (it.tipo === 'mesa') {
        o = new THREE.Mesh(SEQ_GEO.caixa, stdMat(it.lado === 'L' ? 0x163a72 : 0x1d3f6e));
        o.scale.set(it.x1 - it.x0, it.y1 - it.y0, 0.12);
        o.position.set((it.x0 + it.x1) / 2, (it.y0 + it.y1) / 2, -D / 2 - 0.1);
        o.userData.eqMesa = it.lado;
      } else if (it.tipo === 'texto') {
        o = makeTextSprite(it.t, { scale: it.h / 0.62, color: it.cor || '#fdf9f1', bg: it.bg || 'rgba(10,28,58,0.85)', fontSize: 54 });
        o.position.set(it.x, it.y, 0.6);
        o.userData.eqRotulo = it.papel;
      } else if (it.tipo === 'seg') {
        o = makeEdgeCylinder({ x: it.x0, y: it.y0, z: 0 }, { x: it.x1, y: it.y1, z: 0 }, it.r, it.cor);
        o.userData.eqSeg = { papel: it.papel, x0: it.x0, y0: it.y0, x1: it.x1, y1: it.y1 };
      } else if (it.tipo === 'ponto') {
        if (it.aberto) { // bolinha aberta: anel com o miolo da cor do fundo
          o = new THREE.Group();
          const anel = new THREE.Mesh(EQ_GEO.anel, stdMat(it.cor));
          anel.scale.setScalar(it.r); o.add(anel);
          const miolo = new THREE.Mesh(EQ_GEO.disco, new THREE.MeshBasicMaterial({ color: 0x0a1c3a }));
          miolo.scale.setScalar(it.r * 0.62); miolo.position.z = 0.02; o.add(miolo);
        } else {
          o = new THREE.Mesh(GEO.point, stdMat(it.cor));
          o.scale.setScalar(it.r / 0.2);
        }
        o.position.set(it.x, it.y, 0.05);
        o.userData.eqPonto = { papel: it.papel, aberto: !!it.aberto, valor: it.valor };
      } else if (it.tipo === 'seta') {
        o = new THREE.Mesh(EQ_GEO.seta, stdMat(it.cor));
        o.rotation.z = it.dir > 0 ? -Math.PI / 2 : Math.PI / 2;
        o.position.set(it.x, it.y, 0);
        o.userData.eqSeta = it.dir;
      }
      if (o) g.add(o);
    });
    eqLayout = { x0: L.x0, x1: L.x1, y0: L.y0, y1: L.y1, h: L.h, fig: A.fig, box: L.box };
    eqReserva = eqChaveOcupados();
    return g;
  }
  function eqContorno(x0, y0, x1, y1, cor, z) {
    const pts = [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]].map(([a, b]) => new THREE.Vector3(a, b, z));
    return new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: cor }));
  }
  const EQ_GEO = {
    face: sharedGeo(new THREE.PlaneGeometry(1, 1)),
    anel: sharedGeo(new THREE.TorusGeometry(1, 0.28, 8, 24)),
    disco: sharedGeo(new THREE.CircleGeometry(1, 24)),
    seta: sharedGeo(new THREE.ConeGeometry(0.2, 0.45, 12)),
  };

  // ---- Controles ----
  const eqEntrada = document.getElementById('eqEntrada');
  eqEntrada.addEventListener('input', () => { // aplica ao digitar, quando já é uma equação que a aba resolve
    const t = eqEntrada.value;
    try { eqResolver(t, state.eq.contagem); } catch (e) { if (e instanceof EqErro) return; throw e; }
    if (t.trim() !== state.eq.texto || !state.eq.carregada) eqCarregar(t, { silencioso: true });
  });
  eqEntrada.addEventListener('change', () => { if (eqEntrada.value.trim() !== state.eq.texto || !state.eq.carregada || eqEntrada.classList.contains('invalido')) eqCarregar(eqEntrada.value); });
  eqEntrada.addEventListener('keydown', e => { if (e.key === 'Enter') eqCarregar(eqEntrada.value); });
  document.querySelectorAll('.eq-exemplo-btn').forEach(b => b.addEventListener('click', () => { eqEntrada.value = b.dataset.eq; eqCarregar(b.dataset.eq); }));
  document.getElementById('eqSortearBtn').addEventListener('click', () => { const t = eqSortear(); eqEntrada.value = t; eqCarregar(t, { contagem: false }); });
  document.getElementById('eqContagem').addEventListener('change', e => { state.eq.contagem = !!e.target.checked; scheduleRebuild(); });
  document.querySelectorAll('.eq-fig-btn').forEach(b => b.addEventListener('click', () => { state.eq.figura = b.dataset.fig; scheduleRebuild(); }));
  document.getElementById('eqInicioBtn').addEventListener('click', () => eqPasso(-Infinity));
  document.getElementById('eqTudoBtn').addEventListener('click', () => eqPasso(Infinity));
  ['eqAntBtn', 'eqPassoAnt'].forEach(id => document.getElementById(id).addEventListener('click', () => eqPasso(-1)));
  ['eqProxBtn', 'eqPassoProx'].forEach(id => document.getElementById(id).addEventListener('click', () => eqPasso(1)));
  function eqTestarAgora() {
    const cx = document.getElementById('eqTesteInput'), t = cx.value.trim();
    if (!t) { state.eq.teste = null; eqAviso('eqTesteInput', null); scheduleRebuild(); return; }
    let v = null;
    try { const tk = eqTokens(t.replace(/^[a-zA-Z]\s*=\s*/, '')); const neg = tk.length === 2 && tk[0].k === 'op' && tk[0].v === '-' && tk[1].k === 'num'; if (tk.length === 1 && tk[0].k === 'num') v = tk[0].q; else if (neg) v = qNeg(tk[1].q); } catch (e) { if (!(e instanceof EqErro)) throw e; }
    if (!v) { eqAviso('eqTesteInput', 'Digite só um número para pôr no lugar da letra (por exemplo, 5, −2 ou 1,5).'); return; }
    eqAviso('eqTesteInput', null);
    state.eq.teste = v;
    state.eq.passo = 0; // o teste é na equação de partida
    scheduleRebuild();
  }
  document.getElementById('eqTestarBtn').addEventListener('click', eqTestarAgora);
  document.getElementById('eqTesteInput').addEventListener('keydown', e => { if (e.key === 'Enter') eqTestarAgora(); });
  document.getElementById('eqTesteLimparBtn').addEventListener('click', () => { document.getElementById('eqTesteInput').value = ''; state.eq.teste = null; eqAviso('eqTesteInput', null); scheduleRebuild(); });
  // Do problema à equação
  function eqIrProblema(i) {
    Object.assign(state.eq, { problema: ((i % EQ_PROBLEMAS.length) + EQ_PROBLEMAS.length) % EQ_PROBLEMAS.length, escolha: null, revelada: false, carregada: false, passo: 0, teste: null });
    syncEqUI(); scheduleRebuild();
  }
  document.getElementById('eqProbAnt').addEventListener('click', () => eqIrProblema(state.eq.problema === null ? EQ_PROBLEMAS.length - 1 : state.eq.problema - 1));
  document.getElementById('eqProbProx').addEventListener('click', () => eqIrProblema(state.eq.problema === null ? 0 : state.eq.problema + 1));
  document.querySelectorAll('.eq-opcao-btn').forEach(b => b.addEventListener('click', () => { if (!eqProblemaAtual()) return; state.eq.escolha = +b.dataset.i; syncEqUI(); }));
  document.getElementById('eqRevelarBtn').addEventListener('click', () => { if (!eqProblemaAtual()) return; state.eq.revelada = true; syncEqUI(); });
  document.getElementById('eqResolverEstaBtn').addEventListener('click', () => {
    const pr = eqProblemaAtual();
    if (!pr) return;
    const i = state.eq.escolha !== null ? state.eq.escolha : pr.correta;
    if (state.eq.escolha === null) { state.eq.escolha = i; state.eq.revelada = true; }
    eqCarregar(pr.opcoes[i], { contagem: !!pr.contagem });
  });
  const EQ_API = { eqResolver, eqTestar, eqSortear, eqPecasDoPasso, eqPecasServem, Q, qTexto, qVal, EqErro, EQ_PROBLEMAS, EQ_EXEMPLOS, EQ_PECAS_MAX,
    eqTextoTermos, get ultima() { return eqUltima; }, get layout() { return eqLayout; }, carregar: eqCarregar, passo: eqPasso, irProblema: eqIrProblema,
    irPasso(p) { state.eq.passo = p; scheduleRebuild(); } };

  // ---------------- Make every slider's value directly typeable ----------------
  // Aceita vírgula ou ponto ("2,5" ou "2.5"), "−" ou "-", e mostra no padrão brasileiro. O valor
  // digitado vale mesmo fora do intervalo do deslizante (Fase 4b): não é cortado.
  function makeSliderTypeable(slider) {
    if (slider.dataset.typeableAdded) return;
    slider.dataset.typeableAdded = '1';
    const c = CAMPOS[slider.id];
    const row = slider.closest('.row');
    const label = row ? row.querySelector('.row-label') : null;
    const span = label ? label.querySelector('.val') : null;
    const lbl = label ? label.querySelector('label') : null;
    const casas = c && c.casas !== undefined ? c.casas : 6;
    const input = document.createElement('input');
    input.type = 'text';
    input.inputMode = 'decimal'; // como antes (o teclado "numeric" de alguns celulares não tem o sinal de menos)
    input.className = 'slider-typein';
    input.setAttribute('aria-label', 'Digite o valor: ' + (lbl ? lbl.textContent.trim() : ''));
    input.setAttribute('aria-describedby', slider.id + 'Aviso');
    input.setAttribute('autocomplete', 'off');
    input.value = fmtE(parseFloat(slider.value), casas);
    if (span) { span.insertAdjacentElement('afterend', input); span.classList.add('hidden-for-typein'); }
    else if (row) { row.insertBefore(input, slider); }
    // Aviso curto logo abaixo do deslizante (texto com ⚠, não só cor).
    const aviso = document.createElement('div');
    aviso.id = slider.id + 'Aviso';
    aviso.className = 'campo-aviso hidden';
    aviso.setAttribute('role', 'status');
    aviso.setAttribute('aria-live', 'polite');
    if (row) row.appendChild(aviso);
    if (!c) return;
    // Arrastar o deslizante volta a valer o valor dele.
    slider.addEventListener('input', () => {
      const v = parseFloat(slider.value);
      if (isNaN(v)) return;
      input.dataset.invalido = '';
      aplicarCampo(slider.id, v);
    });
    function applyFromInput() {
      const v = lerNumero(input.value);
      // campos inteiros conferem o número como foi digitado (2,5 não vira 3 em silêncio)
      const msg = isNaN(v) ? MSG_NAO_NUMERO : (c.validar ? c.validar(casas === 0 ? v : Lab.arred(v, casas)) : null);
      if (msg) {
        // Não muda nada: a figura fica a última válida e a caixa fica marcada com o porquê.
        input.dataset.invalido = '1';
        mostrarAvisoCampo(slider.id, msg, 'invalido');
        return;
      }
      input.dataset.invalido = '';
      aplicarCampo(slider.id, v);
    }
    input.addEventListener('change', applyFromInput);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { applyFromInput(); input.blur(); } });
  }
  document.querySelectorAll('#controls input[type=range]').forEach(makeSliderTypeable);

  // ---------------- Annotation layer (pen / eraser) — identical mechanism to the geometry lab ----------------
  const annotateCanvas = document.getElementById('annotateCanvas');
  const actx = annotateCanvas.getContext('2d');
  let annotateMode = null;
  let isDrawingStroke = false;
  let lastDrawPoint = null;
  let penColor = '#ffd93d';

  // Ao girar o aparelho, o desenho é copiado para a tela nova (em vez de ser apagado).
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
    const oldDpr = annotateCanvas.dataset.dpr ? parseFloat(annotateCanvas.dataset.dpr) : dpr;
    annotateCanvas.width = Math.round(w * dpr); annotateCanvas.height = Math.round(h * dpr);
    annotateCanvas.dataset.dpr = dpr;
    annotateCanvas.style.width = w + 'px'; annotateCanvas.style.height = h + 'px';
    actx.setTransform(1, 0, 0, 1, 0, 0);
    if (copy) actx.drawImage(copy, 0, 0, copy.width / oldDpr * dpr, copy.height / oldDpr * dpr);
    actx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeAnnotateCanvas();
  window.addEventListener('resize', resizeAnnotateCanvas);

  const annotateToolbar = document.getElementById('annotateToolbar');
  const annotateDragHandle = document.getElementById('annotateDragHandle');
  let toolbarDragging = false;
  let toolbarDragOffset = { x: 0, y: 0 };
  annotateDragHandle.addEventListener('pointerdown', (e) => {
    toolbarDragging = true;
    const rect = annotateToolbar.getBoundingClientRect();
    toolbarDragOffset.x = e.clientX - rect.left; toolbarDragOffset.y = e.clientY - rect.top;
    annotateToolbar.style.left = rect.left + 'px'; annotateToolbar.style.top = rect.top + 'px';
    annotateToolbar.style.right = 'auto'; annotateToolbar.style.bottom = 'auto';
    annotateDragHandle.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  annotateDragHandle.addEventListener('pointermove', (e) => {
    if (!toolbarDragging) return;
    const maxLeft = window.innerWidth - annotateToolbar.offsetWidth - 4;
    const maxTop = window.innerHeight - annotateToolbar.offsetHeight - 4;
    annotateToolbar.style.left = Math.max(4, Math.min(e.clientX - toolbarDragOffset.x, maxLeft)) + 'px';
    annotateToolbar.style.top = Math.max(4, Math.min(e.clientY - toolbarDragOffset.y, maxTop)) + 'px';
  });
  function endToolbarDrag(e) { toolbarDragging = false; try { annotateDragHandle.releasePointerCapture(e.pointerId); } catch (err) {} }
  // Ao trocar entre tela larga e estreita (girar o tablet, redimensionar), a barra volta ao lugar
  // padrão daquele layout, em vez de ficar onde foi arrastada (podia cair em cima da gaveta).
  function resetToolbarPosition() { ['left', 'top', 'right', 'bottom'].forEach(k => { annotateToolbar.style[k] = ''; }); }
  if (window.matchMedia) {
    const mqNarrow = window.matchMedia('(max-width: 900px)');
    if (mqNarrow.addEventListener) mqNarrow.addEventListener('change', resetToolbarPosition);
    else if (mqNarrow.addListener) mqNarrow.addListener(resetToolbarPosition);
  }
  annotateDragHandle.addEventListener('pointerup', endToolbarDrag);
  annotateDragHandle.addEventListener('pointercancel', endToolbarDrag);

  function setAnnotateMode(mode) {
    annotateMode = (annotateMode === mode) ? null : mode;
    const penBtn = document.getElementById('annotatePenBtn'), eraserBtn = document.getElementById('annotateEraserBtn');
    penBtn.classList.toggle('active', annotateMode === 'pen');
    eraserBtn.classList.toggle('active', annotateMode === 'eraser');
    penBtn.setAttribute('aria-pressed', annotateMode === 'pen' ? 'true' : 'false');
    eraserBtn.setAttribute('aria-pressed', annotateMode === 'eraser' ? 'true' : 'false');
    annotateToolbar.classList.toggle('open', !!annotateMode);
    annotateCanvas.classList.toggle('drawing-active', !!annotateMode);
    annotateCanvas.style.cursor = annotateMode === 'pen' ? 'crosshair' : (annotateMode === 'eraser' ? 'cell' : 'default');
    conferirApertoCaneta(); // 29/12 (b): aberta, a barra cresce
    if (annotateMode && canetaRecolhida() && !document.body.classList.contains('drawer-collapsed')) setDrawer(drawerView, true);
  }
  document.getElementById('annotatePenBtn').addEventListener('click', () => setAnnotateMode('pen'));
  document.getElementById('annotateEraserBtn').addEventListener('click', () => setAnnotateMode('eraser'));
  document.getElementById('annotateClearBtn').addEventListener('click', () => {
    actx.save(); actx.setTransform(1, 0, 0, 1, 0, 0); actx.clearRect(0, 0, annotateCanvas.width, annotateCanvas.height); actx.restore();
  });
  document.querySelectorAll('.annotate-swatch').forEach(sw => {
    sw.addEventListener('click', () => {
      penColor = sw.dataset.color;
      document.querySelectorAll('.annotate-swatch').forEach(s => { s.classList.remove('active'); s.setAttribute('aria-pressed', 'false'); });
      sw.classList.add('active');
      sw.setAttribute('aria-pressed', 'true');
    });
  });
  function getCanvasPoint(e) { const rect = annotateCanvas.getBoundingClientRect(); return { x: e.clientX - rect.left, y: e.clientY - rect.top }; }
  annotateCanvas.addEventListener('pointerdown', (e) => {
    if (!annotateMode) return;
    isDrawingStroke = true; lastDrawPoint = getCanvasPoint(e);
    annotateCanvas.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  annotateCanvas.addEventListener('pointermove', (e) => {
    if (!annotateMode || !isDrawingStroke) return;
    const pt = getCanvasPoint(e);
    actx.lineJoin = 'round'; actx.lineCap = 'round';
    if (annotateMode === 'pen') { actx.globalCompositeOperation = 'source-over'; actx.strokeStyle = penColor; actx.lineWidth = 3.5; }
    else { actx.globalCompositeOperation = 'destination-out'; actx.lineWidth = 28; }
    actx.beginPath(); actx.moveTo(lastDrawPoint.x, lastDrawPoint.y); actx.lineTo(pt.x, pt.y); actx.stroke();
    lastDrawPoint = pt;
  });
  function endAnnotateStroke() { isDrawingStroke = false; }
  annotateCanvas.addEventListener('pointerup', endAnnotateStroke);
  annotateCanvas.addEventListener('pointercancel', endAnnotateStroke);

  // ---------------- Header height sync ----------------
  const topbarEl = document.querySelector('.topbar');
  // --header-h = altura real do cabeçalho (o painel esquerdo, os resultados e, no celular, a cena
  // começam logo abaixo dele). Mesmo cuidado do ResizeObserver acima: agenda para o próximo
  // quadro e só muda a variável se a altura mudou.
  // (lastHeaderH e headerRaf ficam no bloco de estado, no começo do arquivo)
  function syncHeaderHeight() {
    const hh = Math.ceil(topbarEl.offsetHeight);
    if (hh === lastHeaderH) return;
    lastHeaderH = hh;
    document.documentElement.style.setProperty('--header-h', hh + 'px');
    conferirApertoCaneta(); // 29/12 (b): o cartão e a cena do modo aula descem/sobem junto com o cabeçalho
    // o letreiro desce junto com o cabeçalho: a piscina reenquadra fora dele (27/12)
    if (ehInversa() && !toque3D && !camAnim) enquadrarInversa3D();
  }
  function queueHeaderSync() {
    if (headerRaf) return;
    headerRaf = requestAnimationFrame(() => { headerRaf = 0; syncHeaderHeight(); });
  }
  syncHeaderHeight();
  if (window.ResizeObserver) new ResizeObserver(queueHeaderSync).observe(topbarEl);
  window.addEventListener('resize', queueHeaderSync);

  // ================= Modo aula: "Pergunte à turma" (Fase 2; js/aula.js) =================
  // Cada pergunta: preparar() deixa o laboratório no ponto de partida (e na vista padrão da
  // atividade); fazer() muda o laboratório com as mesmas funções dos controles e devolve o texto do
  // que mudou. A resposta é exatamente o que o laboratório mostra depois do fazer() (conferido em
  // node: revisao/testes-algebra/aula_algebra.js).
  function clicar(sel) { const b = document.querySelector(sel); if (b) b.click(); }
  // Refaz a cena agora (sem esperar o próximo quadro); com reenquadrar, volta à vista padrão.
  function aulaRefazer(reenquadrar) {
    if (camAnim) finishCamAnim();
    if (reenquadrar) { reframePending = true; pieceNote = null; }
    pendingRebuild = false;
    rebuild();
    requestRender();
  }
  // Função afim: retas [a, b, {opções}], pontos [x, y] e alcance dos eixos.
  function aulaRetas(retas, op) {
    op = op || {};
    state.range = op.range || 10;
    setSliderShown('rangeSlider', 'rangeVal', state.range, 0);
    state.linear.lines = retas.map((r, i) => Object.assign(makeLine(i + 1, r[0], r[1]), r[2] || {}));
    state.linear.nextId = retas.length + 1;
    state.linear.selectedId = 1;
    state.linear.points = (op.pontos || []).map((p, i) => ({ id: i + 1, x: p[0], z: p[1] }));
    state.linear.nextPointId = state.linear.points.length + 1;
    syncLinePanelToSelection();
    aulaRefazer(true);
  }
  function aulaMudarReta(mudancas) {
    Object.assign(state.linear.lines[0], mudancas);
    syncLinePanelToSelection();
    aulaRefazer(false);
  }
  function aulaNovaReta(a, b) {
    state.linear.lines.push(makeLine(state.linear.nextId++, a, b));
    aulaRefazer(false);
  }
  function aulaNovoPonto(x, y) {
    state.linear.points.push({ id: state.linear.nextPointId++, x, z: y });
    aulaRefazer(false);
  }
  // Função quadrática: parábolas [a, b, c, {opções}].
  function aulaParabolas(lista) {
    state.range = 10;
    setSliderShown('rangeSlider', 'rangeVal', state.range, 0);
    state.quad.parabolas = lista.map((p, i) => Object.assign(makeParabola(i + 1, p[0], p[1], p[2]), p[3] || {}));
    state.quad.nextId = lista.length + 1;
    state.quad.selectedId = 1;
    state.quad.points = []; state.quad.nextPointId = 1;
    syncQuadPanelToSelection();
    aulaRefazer(true);
  }
  function aulaMudarParabola(mudancas) {
    Object.assign(state.quad.parabolas[0], mudancas);
    syncQuadPanelToSelection();
    aulaRefazer(false);
  }
  // Expressões: o tópico pelo próprio botão (Valor numérico, Fatoração, Produtos notáveis).
  function aulaTopico(modo) { if (state.expr.mode !== modo) clicar(`.expr-type-btn[data-type="${modo}"]`); }
  function aulaValor(v, reenquadrar) {
    aulaTopico('valor');
    Object.assign(state.expr.valor, v);
    const val = state.expr.valor;
    setSliderShown('valorASlider', 'valorAVal', val.a, 1);
    setSliderShown('valorBSlider', 'valorBVal', val.b, 1);
    setSliderShown('valorCSlider', 'valorCVal', val.c, 1);
    setSliderShown('valorXSlider', 'valorXVal', val.x, 1);
    aulaRefazer(reenquadrar !== false);
  }
  function aulaFatoracao(b, c) {
    aulaTopico('fatoracao');
    state.expr.fatoracao.b = b; state.expr.fatoracao.c = c;
    setSliderShown('fatBSlider', 'fatBVal', b, 0);
    setSliderShown('fatCSlider', 'fatCVal', c, 0);
    state.expr.fatoracao.pieces = null; // peças novas, espalhadas
    aulaRefazer(true);
  }
  // Produtos notáveis: tipo, a, b e as peças que já começam encaixadas (ids).
  function aulaNotavel(modo, a, b, encaixadas) {
    aulaTopico('notaveis');
    if (state.expr.notaveis.mode !== modo) clicar(`.notavel-type-btn[data-type="${modo}"]`);
    const st = state.expr.notaveis;
    st.a = a; st.b = b; st.pieces = {};
    setSliderShown('notavelASlider', 'notavelAVal', a, 0);
    setSliderShown('notavelBSlider', 'notavelBVal', b, 0);
    aulaRefazer(true);
    if (encaixadas && encaixadas.length) {
      st.pieces[modo].forEach(p => {
        if (encaixadas.indexOf(p.id) < 0) return;
        p.placed = true; p.w = p.target.w; p.d = p.target.d;
        p.current = { x: p.target.x, y: p.target.y, z: p.target.z };
      });
      aulaRefazer(false);
    }
  }
  function aulaMontar(botao) { clicar(botao); aulaRefazer(false); } // ✓ Montar automaticamente
  // Proporcionalidade: tipo pelo próprio botão; a direta com o sol (elevação) e as alturas.
  function aulaProp(modo) { if (state.prop.mode !== modo) clicar(`.prop-type-btn[data-type="${modo}"]`); }
  const ALTURAS_PADRAO = { building: 3, house1: 2.2, house2: 2.6, tree1: 3, tree2: 2.4, person: 1.7 };
  function aulaPropDireta(elevacao, alturas) {
    aulaProp('direta');
    state.prop.direta.sunDir = sunFromAngles(elevacao, 0);
    const h = Object.assign({}, ALTURAS_PADRAO, alturas || {});
    state.prop.direta.objects.forEach(o => { o.height = o.displayHeight = h[o.id]; });
    setSliderShown('propDiretaXSlider', 'propDiretaXVal', h.building, 1);
    aulaRefazer(true);
  }
  function aulaAlturaPredio(m) {
    state.prop.direta.objects.find(o => o.id === 'building').height = m; // cresce animado até m
    setSliderShown('propDiretaXSlider', 'propDiretaXVal', m, 1);
    aulaRefazer(false);
  }
  function aulaSol(elevacao) { state.prop.direta.sunDir = sunFromAngles(elevacao, 0); aulaRefazer(false); }
  function aulaInversa(k, torneiras) {
    state.prop.sit.inversa = 'piscina'; // (8c: a piscina é o extra das inversas)
    aulaProp('inversa');
    syncPropUI();
    const st = state.prop.inversa;
    st.k = k;
    setSliderShown('propInversaKSlider', 'propInversaKVal', k, 0);
    st.taps = st.taps.map((_, i) => i < torneiras);
    st.xDigitado = null;
    inversaReset(); // a piscina começa vazia e enche (1 minuto da história = 1 s)
    aulaRefazer(true);
  }
  function aulaTorneiras(n) { clicar(`.tap-count-btn[data-n="${n}"]`); aulaRefazer(false); }
  // Proporcionalidade (Fase 8b): uma situação com os valores da pergunta, antes de animar (o "?" escondido).
  function aulaPropSit(sit, exId, val) {
    const nem = !!PROP_SITS[sit].nem, inv = !!PROP_SITS[sit].inv, modo = nem ? 'nenhuma' : inv ? 'inversa' : 'direta';
    if (inv) state.prop.sit.inversa = sit; // (8c: antes do clique, para o tipo já abrir na situação certa)
    if (state.prop.mode !== modo) clicar(`.prop-type-btn[data-type="${modo}"]`);
    if (nem) state.prop.sit.nenhuma = sit; else if (inv) state.prop.sit.inversa = sit; else state.prop.sit.direta = sit;
    state.prop.ex[sit] = exId;
    const ex = propExAtual(sit);
    state.prop.val[sit + '|' + ex.id] = Object.assign(nem ? { b: ex.b, a: ex.a, perg: ex.perg, q: ex.q } : { x1: ex.x1, y1: ex.y1, perg: ex.perg, q: ex.q }, val || {});
    state.prop.dobro = false;
    Object.assign(state.prop.anim, { p: null, rodando: false, ult: 0 });
    ['propX1', 'propY1', 'propQ'].forEach(id => { const el = document.getElementById(id); if (el) { el.dataset.invalido = ''; propAviso(id, null); } });
    syncPropUI(); updateHint();
    aulaRefazer(true);
  }
  function aulaPropAnimar() { if (state.prop.mode === 'tipo' || propEhPiscina()) return; const an = state.prop.anim; an.p = 0; an.rodando = true; an.ult = 0; aulaRefazer(false); }
  function aulaPropTabela(xs, ys) {
    if (state.prop.mode !== 'tipo') clicar('.prop-type-btn[data-type="tipo"]');
    Object.assign(state.prop.tipo, { dados: { fonte: 'digitada', x: { s: 'rapadura', p: 'rapaduras' }, y: { s: 'real', p: 'reais', dinheiro: true }, xs, ys, nome: 'Tabela da pergunta' }, escolha: null, revelado: false });
    aulaRefazer(true);
  }
  // Sequências: figura ou números, posição n; a regra escondida, sem expressão testada, sem procura.
  function aulaSeq(op) {
    Object.assign(state.seq, { fonte: 'figura', fig: 'palitos', tipo: 'soma', a1: 2, r: 5, q: 3, n: 3, revelar: false, expr: ['', ''], procura: null, termoGeral: 'n² + 3' }, op || {});
    syncSeqUI();
    aulaRefazer(true);
  }
  function aulaSeqMudar(m) { Object.assign(state.seq, m); syncSeqUI(); aulaRefazer(false); }
  function aulaSeqTestar(txt) { document.getElementById('seqExpr1').value = txt; clicar('#seqTestarBtn'); aulaRefazer(false); }
  function aulaSeqProcurar(v) { document.getElementById('seqAlvoInput').value = v; clicar('#seqProcurarBtn'); aulaRefazer(false); }

  // Equações (Fase 8a): a equação no passo 1 (sem teste e sem problema), ou um problema ainda sem equação.
  function aulaEq(texto, op) {
    op = op || {};
    Object.assign(state.eq, { texto, passo: 0, figura: op.figura || 'auto', teste: null, contagem: !!op.contagem, problema: null, escolha: null, revelada: false, carregada: true });
    eqAviso('eqEntrada', null); eqAviso('eqTesteInput', null);
    syncEqUI();
    aulaRefazer(true);
  }
  function aulaEqProblema(titulo) {
    const i = EQ_PROBLEMAS.findIndex(p => p.titulo === titulo);
    Object.assign(state.eq, { problema: i, escolha: null, revelada: false, carregada: false, passo: 0, teste: null, figura: 'auto' });
    syncEqUI();
    aulaRefazer(true);
  }
  function aulaEqTudo() { state.eq.passo = Infinity; eqAnalisar(); const A = eqUltima; if (A && A.R) state.eq.passo = A.R.linhas.length - 1; aulaRefazer(false); }
  function aulaEqResolverCerta() { clicar('#eqResolverEstaBtn'); aulaEqTudo(); }
  function aulaEqTestar(v) { document.getElementById('eqTesteInput').value = v; clicar('#eqTestarBtn'); aulaRefazer(false); }

  const M = MENOS;
  const PERGUNTAS_AULA = {
    'funcao-afim-1o-grau': [
      { id: 'afim-b',
        pergunta: 'Na reta <b>y = x</b>, vou mudar o <b>b</b> de 0 para 3. O que acontece com a reta?',
        alternativas: ['Fica 3 vezes mais inclinada', 'Sobe 3 unidades e continua paralela', 'Gira em volta do ponto (0; 0)', 'Anda 3 unidades para a direita'],
        correta: 1,
        preparar() { aulaRetas([[1, 0]]); },
        fazer() { aulaMudarReta({ b: 3 }); return 'Mudei o b de 0 para 3: agora é y = x + 3.'; },
        resposta: 'Ela sobe 3 unidades e continua paralela: agora corta o eixo y em (0; 3).',
        porque: 'O b é onde a reta corta o eixo y. Mudar só o b não muda a inclinação, que é o a.' },
      { id: 'afim-a-sinal',
        pergunta: `Na reta <b>y = 2x + 1</b>, vou trocar o <b>a</b> de 2 para ${M}2. O que acontece?`,
        alternativas: ['Desce 2 unidades, sem girar', 'Continua subindo, só que mais deitada', 'Passa a descer da esquerda para a direita', 'Fica deitada (horizontal)'],
        correta: 2,
        preparar() { aulaRetas([[2, 1]]); },
        fazer() { aulaMudarReta({ a: -2 }); return `Mudei o a de 2 para ${M}2: agora é y = ${M}2x + 1.`; },
        resposta: 'Ela passa a descer (fica decrescente) e continua cortando o eixo y em (0; 1).',
        porque: `Com a negativo, andar para a direita faz o y diminuir: de x = 0 para x = 1, o y vai de 1 para ${M}1.` },
      { id: 'afim-raiz',
        pergunta: `Onde a reta <b>y = 2x ${M} 6</b> corta o eixo x?`,
        alternativas: ['Em (3; 0)', `Em (${M}6; 0)`, `Em (0; ${M}6)`, `Em (${M}3; 0)`],
        correta: 0,
        preparar() { aulaRetas([[2, -6, { show: false }]]); },
        fazer() { aulaMudarReta({ show: true }); aulaNovoPonto(3, 0); return 'Desenhei a reta e marquei, em amarelo, o ponto onde ela corta o eixo x.'; },
        resposta: 'Em (3; 0): no eixo x, o y vale 0.',
        porque: `Fazendo y = 0: 2x ${M} 6 = 0, então 2x = 6 e x = 3. O ${M}6 é onde ela corta o eixo y.` },
      { id: 'afim-mototaxi',
        pergunta: 'Em Coreaú, um mototáxi cobra R$ 4,00 de saída e R$ 2,00 por km: <b>y = 2x + 4</b>. Com <b>R$ 10,00</b>, dá para andar até quantos km?',
        alternativas: ['5 km', '3 km', '6 km', '7 km'],
        correta: 1,
        preparar() { aulaRetas([[2, 4]], { range: 12 }); },
        fazer() { aulaNovaReta(0, 10); return 'Desenhei a reta y = 10 (os R$ 10,00). O encontro das duas retas mostra a resposta.'; },
        resposta: 'Até 3 km: as retas se encontram em (3; 10).',
        porque: '2x + 4 = 10, então 2x = 6 e x = 3. Conferindo: 2 × 3 + 4 = 10.' },
      { id: 'afim-paralelas',
        pergunta: `Vou desenhar a reta <b>y = 2x ${M} 3</b> junto da <b>y = 2x + 1</b>. Em que ponto elas vão se cruzar?`,
        alternativas: ['Num ponto do eixo y', 'Em nenhum: são paralelas', 'Num ponto bem longe, fora da tela', 'Em todos: são a mesma reta'],
        correta: 1,
        preparar() { aulaRetas([[2, 1]]); },
        fazer() { aulaNovaReta(2, -3); return `Desenhei a reta y = 2x ${M} 3 (em azul).`; },
        resposta: 'Em nenhum ponto: as retas são paralelas. O sistema das duas equações não tem solução.',
        porque: 'As duas têm o mesmo a (inclinação 2) e b diferentes: andam sempre lado a lado, a 4 unidades uma da outra na vertical.' },
    ],
    'funcao-quadratica-2o-grau': [
      { id: 'quad-a-maior',
        pergunta: 'Na parábola <b>y = x²</b>, vou mudar o <b>a</b> de 1 para 3. Como ela fica?',
        alternativas: ['Mais aberta (mais larga)', 'Mais fechada (mais estreita)', 'Sobe 3 unidades', 'Vira de boca para baixo'],
        correta: 1,
        preparar() { aulaParabolas([[1, 0, 0]]); },
        fazer() { aulaMudarParabola({ a: 3 }); return 'Mudei o a de 1 para 3: agora é y = 3x².'; },
        resposta: 'Mais fechada: ela sobe mais depressa, e o vértice continua em (0; 0).',
        porque: 'Em x = 1, y = x² dá 1, mas y = 3x² dá 3. Todo y fica 3 vezes maior, e a curva se aperta.' },
      { id: 'quad-a-sinal',
        pergunta: `E se o <b>a</b> de <b>y = x²</b> virar ${M}1?`,
        alternativas: ['Desce 1 unidade', 'Fica mais aberta', 'Anda 1 unidade para a esquerda', 'Vira de boca para baixo (∩)'],
        correta: 3,
        preparar() { aulaParabolas([[1, 0, 0]]); },
        fazer() { aulaMudarParabola({ a: -1 }); return `Mudei o a de 1 para ${M}1: agora é y = ${M}x².`; },
        resposta: 'Vira de boca para baixo (∩), com o vértice no mesmo lugar, (0; 0).',
        porque: `Com a negativo, nenhum y fica positivo: x = 2 dá ${M}4 em vez de 4. A parábola se espelha no eixo x.` },
      { id: 'quad-c-raizes',
        pergunta: `A parábola <b>y = x² ${M} 4</b> corta o eixo x em 2 pontos. Se o <b>c</b> passar de ${M}4 para 4, em quantos pontos ela vai cortar o eixo x?`,
        alternativas: ['Em 2 pontos', 'Em 1 ponto', 'Em nenhum ponto'],
        correta: 2,
        preparar() { aulaParabolas([[1, 0, -4]]); },
        fazer() { aulaMudarParabola({ c: 4 }); return `Mudei o c de ${M}4 para 4: agora é y = x² + 4.`; },
        resposta: 'Em nenhum: a parábola subiu 8 unidades e o vértice foi para (0; 4), acima do eixo x.',
        porque: `O menor valor de x² + 4 é 4, quando x = 0. Ela nunca chega a y = 0: x² + 4 = 0 não tem solução real (Δ = ${M}16).` },
      { id: 'quad-canteiro',
        pergunta: `Um canteiro retangular tem largura x e comprimento x + 2, em metros. A área é 24 m²: <b>x² + 2x ${M} 24 = 0</b>. Qual é a largura?`,
        alternativas: ['6 m', '12 m', '4 m', '22 m'],
        correta: 2,
        preparar() { aulaParabolas([[1, 2, -24, { show: false }]]); },
        fazer() { aulaMudarParabola({ show: true }); return `Desenhei y = x² + 2x ${M} 24: as raízes aparecem marcadas no eixo x.`; },
        resposta: `4 m. As raízes são ${M}6 e 4, mas uma largura não pode ser negativa.`,
        porque: `Conferindo: 4 × (4 + 2) = 4 × 6 = 24 m². O ${M}6 também zera a conta, mas não serve como medida.` },
    ],
    'expressoes-algebricas': [
      { id: 'valor-sinal',
        pergunta: `Em <b>x² + 2x + 3</b>, com x = 2 o valor é 11. E com <b>x = ${M}2</b>?`,
        alternativas: [`${M}5`, '3', `${M}11`, '11'],
        correta: 1,
        preparar() { aulaValor({ a: 1, b: 2, c: 3, x: 2 }); },
        fazer() { aulaValor({ x: -2 }, false); return `Mudei o x de 2 para ${M}2.`; },
        resposta: `3. Fica (${M}2)² + 2·(${M}2) + 3 = 4 ${M} 4 + 3 = 3.`,
        porque: `(${M}2)² = (${M}2)·(${M}2) = 4, positivo. Já 2·(${M}2) = ${M}4: as barras de x² e de 2x ficam iguais, uma para cima e outra para baixo.` },
      { id: 'valor-triplo',
        pergunta: 'Em <b>2x²</b>, com x = 1 o valor é 2. Se o x passar para 3 (o triplo), quanto vai dar?',
        alternativas: ['6', '12', '18', '36'],
        correta: 2,
        preparar() { aulaValor({ a: 2, b: 0, c: 0, x: 1 }); },
        fazer() { aulaValor({ x: 3 }, false); return 'Mudei o x de 1 para 3.'; },
        resposta: '18: 2 · 3² = 2 · 9. O valor ficou 9 vezes maior (de 2 para 18), e não 3 vezes.',
        porque: 'O x está ao quadrado: x triplica e x² fica 3 × 3 = 9 vezes maior. Primeiro a potência, depois a multiplicação: 2 · 9, e não (2 · 3)².' },
      { id: 'fat-retangulo',
        pergunta: 'As peças x², 2x, 3x e 6 formam um retângulo de área <b>x² + 5x + 6</b>. Quais são os lados dele?',
        alternativas: ['x + 5 e x + 6', 'x + 1 e x + 6', 'x + 2 e x + 3'],
        correta: 2,
        preparar() { aulaFatoracao(5, 6); },
        fazer() { aulaMontar('#fatSolveBtn'); return 'Montei o retângulo com as 4 peças.'; },
        resposta: 'x + 2 e x + 3: x² + 5x + 6 = (x + 2)(x + 3).',
        porque: 'Os números dos lados somam 5 (2 + 3) e multiplicam 6 (2 × 3). A peça 6 é o canto de 2 por 3 do retângulo.' },
      { id: 'notavel-quadrado',
        pergunta: 'Montando (a + b)², já encaixei as peças a² e b². Elas cobrem o quadrado de lado a + b?',
        alternativas: ['Sim: (a + b)² = a² + b²', 'Não: falta 1 peça ab', 'Não: faltam 2 peças ab'],
        correta: 2,
        preparar() { aulaNotavel('qsoma', 3, 2, ['a2', 'b2']); },
        fazer() { aulaMontar('#notavelSolveBtn'); return 'Encaixei as peças que faltavam.'; },
        resposta: 'Não: faltam 2 peças ab. (a + b)² = a² + 2ab + b².',
        porque: 'Com a = 3 e b = 2: (3 + 2)² = 25, mas 3² + 2² = 13. As 2 peças ab (3 × 2 = 6 cada) completam: 9 + 6 + 6 + 4 = 25.' },
      { id: 'notavel-soma-diferenca',
        pergunta: `As 2 peças formam a² ${M} b² (o quadrado a × a sem o canto b × b). Rearrumadas, formam um retângulo. Quais são os lados?`,
        alternativas: [`a + b e a ${M} b`, 'a e b', `a e a ${M} b`, 'a + b e b'],
        correta: 0,
        preparar() { aulaNotavel('sxd', 3, 2); },
        fazer() { aulaMontar('#notavelSolveBtn'); return 'Rearrumei as 2 peças no retângulo.'; },
        resposta: `a + b e a ${M} b: (a + b)(a ${M} b) = a² ${M} b².`,
        porque: `Com a = 3 e b = 2: 3² ${M} 2² = 9 ${M} 4 = 5, e o retângulo tem lados 5 e 1, área 5 × 1 = 5. A área não muda quando as peças mudam de lugar.` },
    ],
    'proporcionalidade': [
      { id: 'prop-caminhada',
        pergunta: 'Seu Zé vai a pé de casa até o roçado, em Coreaú, sempre no mesmo passo: anda <b>80 m a cada 5 min</b>. Antes de animar: quantos metros ele terá andado em <b>35 min</b>?',
        alternativas: ['115 m', '400 m', '560 m', '16 m'],
        correta: 2,
        preparar() { aulaPropSit('distancia', 'caminhada', { x1: 5, y1: 80, perg: 'y', q: 35 }); },
        fazer() { aulaPropAnimar(); return 'Animei a caminhada: a cada 5 min, mais 80 m; a tabela ganha as linhas e o gráfico, os pontos.'; },
        resposta: '560 m: 35 min são 7 vezes 5 min, e 7 × 80 = 560.',
        porque: 'Com a mesma velocidade, distância ÷ tempo dá sempre 16 m por minuto (80 ÷ 5), e 16 × 35 = 560. Quem somou 80 + 35 = 115 ou fez 80 × 5 = 400 misturou as grandezas; 16 m é só o quanto ele anda em 1 minuto.' },
      { id: 'prop-fabrica',
        pergunta: 'Numa fábrica de bonés, <b>16 funcionários</b> fazem <b>240 bonés</b> por dia, todos no mesmo ritmo. Num dia em que só <b>10</b> vieram, quantos bonés saíram?',
        alternativas: ['150', '384', '234', '24'],
        correta: 0,
        preparar() { aulaPropSit('trabalho', 'fabrica', { x1: 16, y1: 240, perg: 'y', q: 10 }); },
        fazer() { aulaPropAnimar(); return 'Animei a fábrica: cada funcionário faz a mesma pilha de bonés.'; },
        resposta: '150 bonés: cada funcionário faz 240 ÷ 16 = 15, e 10 × 15 = 150.',
        porque: 'Menos gente produz menos: é proporção <b>direta</b> (bonés ÷ funcionários = 15). O 384 vem de achar que é inversa (16 × 240 ÷ 10); o 234 tira 6 bonés porque faltaram 6 pessoas; o 24 divide 240 por 10.' },
      { id: 'prop-taxi',
        pergunta: 'Um táxi cobra <b>R$ 5,00</b> de bandeirada e <b>R$ 1,20 por km</b>. Uma corrida de 10 km sai por R$ 17,00. Uma corrida de <b>20 km</b> (o dobro) sai por…',
        alternativas: ['R$ 34,00', 'R$ 29,00', 'R$ 24,00', 'R$ 22,00'],
        correta: 1,
        preparar() { aulaPropSit('taxi', 'taxi', { b: 5, a: 1.2, perg: 'y', q: 10 }); },
        fazer() { state.prop.dobro = true; aulaPropAnimar(); return 'Fiz o teste do dobro (× 2): 10 km → 20 km.'; },
        resposta: 'R$ 29,00: 5 + 1,20 × 20 = 5 + 24 = 29.',
        porque: 'Dobrar os km não dobra o preço, porque a bandeirada de R$ 5,00 se paga uma vez só: não é proporcional (y ÷ x muda, e a reta não sai do zero). R$ 34,00 é o dobro de 17; R$ 24,00 esquece a bandeirada; R$ 22,00 soma 5 a 17.' },
      { id: 'prop-suco',
        pergunta: 'Na merenda, cada copo leva <b>250 mL</b> de suco. Quantos <b>litros</b> de suco são precisos para <b>8 copos</b>?',
        alternativas: ['250 L', '20 L', '0,2 L', '2 L'],
        correta: 3,
        preparar() { aulaPropSit('receita', 'suco', { x1: 1, y1: 250, perg: 'y', q: 8 }); },
        fazer() { aulaPropAnimar(); return 'Animei os copos: 250 mL em cada um; a regra de três dá o total com a unidade.'; },
        resposta: '2 L: 8 × 250 mL = 2000 mL, e cada 1000 mL é 1 L.',
        porque: 'A regra de três dá 2000 <b>mL</b>, e a pergunta pede em <b>litros</b>: 2000 ÷ 1000 = 2 L. Quem marcou 250 L trocou mL por L; 20 L e 0,2 L erram a vírgula.' },
      { id: 'prop-rapadura',
        pergunta: 'Na feira de Coreaú, dona Socorro vende rapadura assim: <b>1 por R$ 4,00</b>; <b>2 por R$ 7,00</b>; <b>3 por R$ 10,00</b>. O preço e a quantidade são grandezas…',
        alternativas: ['diretamente proporcionais, porque as duas aumentam', 'inversamente proporcionais: cada uma sai mais barata', 'nem uma nem outra: o preço de cada rapadura muda', 'diretamente proporcionais, a R$ 4,00 cada'],
        correta: 2,
        preparar() { aulaPropTabela([1, 2, 3], [4, 7, 10]); },
        fazer() { state.prop.tipo.revelado = true; aulaRefazer(false); return 'Revelei: a tabela ganhou as colunas y ÷ x e x · y.'; },
        resposta: 'Nem uma nem outra: y ÷ x dá 4; 3,50; ≈ 3,33.',
        porque: 'Na direta, y ÷ x não muda, e aqui muda; na inversa, x · y não muda, e aqui dá 4, 14 e 30. "As duas aumentam" não basta: com 2 rapaduras, o dobro de R$ 4,00 seria R$ 8,00, e não R$ 7,00.' },
      // Fase 8c: a inversa (números da SAMAC/simulados: 2 pedreiros em 15 dias, e 3?)
      { id: 'prop-pedreiros',
        pergunta: 'Dois pedreiros levantam um muro em <b>15 dias</b>, os dois no mesmo ritmo. Com <b>3 pedreiros</b> nesse ritmo, em quantos dias o mesmo muro fica pronto?',
        alternativas: ['22,5 dias', '10 dias', '16 dias', '45 dias'],
        correta: 1,
        preparar() { aulaPropSit('obra', 'pedreiros', { x1: 2, y1: 15, perg: 'y', q: 3 }); },
        fazer() { aulaPropAnimar(); return 'Animei o muro: cada pedreiro tem a sua coluna; com 3 pedreiros, as colunas ficam mais baixas.'; },
        resposta: '10 dias: o muro todo é 2 × 15 = 30 dias de trabalho de 1 pedreiro, e 30 ÷ 3 = 10.',
        porque: 'Mais pedreiros terminam antes: é proporção <b>inversa</b> (pedreiros × dias = 30 em todas as linhas). O 22,5 vem de fazer como se fosse direta (15 ÷ 2 × 3); o 16 soma 1 dia porque veio 1 pedreiro a mais; o 45 multiplica 15 por 3.' },
    ],
    'equacoes': [
      { id: 'eq-testar',
        pergunta: 'Na equação <b>2x + 3 = 11</b>, vou pôr <b>x = 5</b> no lugar do x. O que acontece com os dois lados?',
        alternativas: ['Ficam iguais', 'O lado esquerdo fica maior', 'O lado direito fica maior', 'Não dá para saber sem resolver'],
        correta: 1,
        preparar() { aulaEq('2x + 3 = 11', { figura: 'grafico' }); },
        fazer() { aulaEqTestar('5'); return 'Testei x = 5: no gráfico, a reta da esquerda passa por cima da da direita nesse x.'; },
        resposta: 'O lado esquerdo fica maior: 2 · 5 + 3 = 13, e 13 &gt; 11.',
        porque: 'Com x = 5 o lado esquerdo vale 13 e o direito, 11: x = 5 não serve. Os dois lados só ficam iguais com x = 4 (2 · 4 + 3 = 11).' },
      { id: 'eq-bolinha',
        pergunta: 'Resolvendo <b>3x − 2 &gt; 7</b>, como fica a solução na reta numérica?',
        alternativas: ['Bolinha aberta no 3, pintado para a direita', 'Bolinha fechada no 3, pintado para a direita', 'Bolinha aberta no 3, pintado para a esquerda', 'Só o ponto 3'],
        correta: 0,
        preparar() { aulaEq('3x − 2 > 7'); },
        fazer() { aulaEqTudo(); return 'Resolvi passo a passo até o fim e mostrei a solução na reta numérica.'; },
        resposta: 'Bolinha aberta no 3 e a reta pintada para a direita: x &gt; 3.',
        porque: 'Fica 3x &gt; 9, então x &gt; 3, e o 3 não serve: 3 · 3 − 2 = 7, que não é maior que 7 (por isso a bolinha aberta). O 4 serve: 3 · 4 − 2 = 10 &gt; 7.' },
      { id: 'eq-caminhonete',
        pergunta: 'Seu Antônio leva para a feira de Sobral, na caminhonete, <b>no máximo 700 kg</b>. Já há 160 kg de feijão, e cada saco de farinha pesa 50 kg. Qual inequação dá o número <b>s</b> de sacos que ainda cabem?',
        alternativas: ['160 + 50s ≥ 700', '50s ≤ 700', '160 + 50s &lt; 700', '160 + 50s ≤ 700'],
        correta: 3,
        preparar() { aulaEqProblema('Caminhonete para a feira'); },
        fazer() { aulaEqResolverCerta(); return 'Carreguei 160 + 50s ≤ 700 e resolvi até o fim (contando sacos: só 0, 1, 2, …).'; },
        resposta: '160 + 50s ≤ 700: s ≤ 10,8, então cabem até 10 sacos.',
        porque: '“No máximo” deixa ser igual (≤), e o feijão já conta. 160 + 50 · 10 = 660 cabe; 160 + 50 · 11 = 710 passa de 700.' },
      { id: 'eq-negativo',
        pergunta: `Em <b>${M}2x &lt; 6</b>, divido os dois lados por ${M}2. Qual é a solução?`,
        alternativas: [`x &lt; ${M}3`, 'x &lt; 3', `x &gt; ${M}3`, 'x &gt; 3'],
        correta: 2,
        preparar() { aulaEq(`${M}2x < 6`); },
        fazer() { aulaEqTudo(); return `Dividi os dois lados por ${M}2: o sinal virou, e o laboratório testou x = 0 e x = ${M}4.`; },
        resposta: `x &gt; ${M}3: ao dividir por ${M}2, o sinal vira.`,
        porque: `Dividindo (ou multiplicando) por um número negativo, o sinal da desigualdade vira. Teste: x = 0 dá 0 &lt; 6, verdade, e 0 &gt; ${M}3 ✓; x = ${M}4 dá 8 &lt; 6, falso, e ${M}4 não é maior que ${M}3 ✓.` },
      { id: 'eq-rifa',
        pergunta: 'Para pagar o ônibus de R$ 300,00 da quadrilha do São João, a turma já tem R$ 120,00 e ganha R$ 5,00 por rifa vendida. Quantas rifas, <b>no mínimo</b>, precisa vender?',
        alternativas: ['35', '36', '37', '84'],
        correta: 1,
        preparar() { aulaEqProblema('Rifa do São João'); },
        fazer() { aulaEqResolverCerta(); return 'Montei 120 + 5r ≥ 300 e resolvi até o fim (contando rifas: só 0, 1, 2, …).'; },
        resposta: '36 rifas: 5r ≥ 180, então r ≥ 36.',
        porque: 'Com 36 rifas são exatamente R$ 300,00 (≥ deixa ser igual); com 35, R$ 295,00 não basta. O 84 vem de somar 300 + 120 em vez de subtrair.' },
    ],
    'sequencias': [
      { id: 'seq-palitos-30',
        pergunta: 'Os quadrados de palitos têm 4, 7 e 10 palitos nas figuras 1, 2 e 3. Seguindo o padrão, quantos palitos terá a <b>Figura 30</b>?',
        alternativas: ['90', '120', '91', '94'],
        correta: 2,
        preparar() { aulaSeq({ fig: 'palitos', n: 3 }); },
        fazer() { aulaSeqMudar({ n: 30, revelar: true }); return 'Mudei a posição para n = 30 (o desenho fica reduzido) e mostrei a regra.'; },
        resposta: '91 palitos: 3 · 30 + 1 = 91.',
        porque: 'A cada figura entram 3 palitos, e há 1 palito do começo: 3n + 1. Quem fez 3 · 30 esqueceu esse palito; quem fez 4 · 30 contou duas vezes os lados que os quadrados dividem.' },
      { id: 'seq-expressao',
        pergunta: 'Na sequência <b>2, 7, 12, 17, …</b>, qual expressão dá o termo da posição <b>n</b>?',
        alternativas: ['n + 5', `5n ${M} 3`, '5n + 2', '2n + 5'],
        correta: 1,
        preparar() { aulaSeq({ fonte: 'numeros', tipo: 'soma', a1: 2, r: 5, n: 4 }); },
        fazer() { aulaSeqMudar({ revelar: true }); return 'Mostrei a regra: a diferença +5 vira o 5 de 5n.'; },
        resposta: `5n ${M} 3: na posição 1, 5 · 1 ${M} 3 = 2.`,
        porque: `Somando 5 a cada termo, a expressão tem 5n. Na posição 1, 5n dá 5, mas o termo é 2: tiramos 3.` },
      { id: 'seq-quermesse',
        pergunta: 'Na quermesse de São João, em Coreaú, as mesas ficam em fila: 1 mesa tem 4 cadeiras; 2 mesas, 6; 3 mesas, 8. A Lia propôs <b>3n + 1</b> cadeiras. Em que figura ela falha primeiro?',
        alternativas: ['Na figura 2', 'Na figura 3', 'Na figura 4', 'Em nenhuma: 3n + 1 serve'],
        correta: 0,
        preparar() { aulaSeq({ fig: 'mesas', n: 3 }); },
        fazer() { aulaSeqTestar('3n + 1'); return 'Testei 3n + 1 figura por figura: ✓ onde confere, ✗ onde falha.'; },
        resposta: 'Na figura 2: 3n + 1 dá 7, mas são 6 cadeiras.',
        porque: 'Na figura 1 ela confere (4), mas cada mesa nova traz só 2 cadeiras, e não 3: a regra é 2n + 2. Uma expressão tem de conferir em todas as figuras, não só na primeira.' },
      { id: 'seq-quadrado',
        pergunta: 'As tampinhas formam quadrados: 1, 4, 9, … Seguindo o padrão, quantas tampinhas terá a <b>Figura 12</b>?',
        alternativas: ['24', '121', '36', '144'],
        correta: 3,
        preparar() { aulaSeq({ fig: 'quadrado', n: 3 }); },
        fazer() { aulaSeqMudar({ n: 12 }); return 'Mudei a posição para n = 12.'; },
        resposta: '144 tampinhas: 12 fileiras de 12 (12² = 144).',
        porque: 'Os aumentos não são iguais (+3, +5, +7, …): não é do tipo "número · n + número". A figura n é um quadrado de n por n, por isso tem n² tampinhas.' },
      { id: 'seq-procurar',
        pergunta: `Ainda na sequência <b>2, 7, 12, 17, …</b> (regra 5n ${M} 3), em que posição aparece o número <b>97</b>?`,
        alternativas: ['19', '21', '20', '18'],
        correta: 2,
        preparar() { aulaSeq({ fonte: 'numeros', tipo: 'soma', a1: 2, r: 5, n: 4 }); },
        fazer() { aulaSeqProcurar('97'); return `Procurei o número 97: o laboratório resolveu 5n ${M} 3 = 97.`; },
        resposta: `Na posição 20: 5 · 20 ${M} 3 = 97.`,
        porque: `5n ${M} 3 = 97 dá 5n = 100 e n = 20. Quem fez (97 ${M} 2) ÷ 5 = 19 contou os saltos de 5, mas esqueceu a posição 1.` },
    ],
  };

  // Painéis: no modo aula, recolhidos (o professor ainda abre pelo botão deles); ao sair, como
  // estavam. No celular, a gaveta fecha (fica só a barrinha dela) e volta como estava.
  let paineisAntesDaAula = null;
  if (Lab.aula) {
    Lab.aula.iniciar({
      perguntas: PERGUNTAS_AULA,
      abaAtual: () => slugAba(document.querySelector(`.tab-btn[data-tab=${state.mode}]`).textContent.trim()),
      aoEntrar() {
        paineisAntesDaAula = {
          ctrl: controlsPanel.classList.contains('panel-collapsed'),
          stats: statsPanel.classList.contains('panel-collapsed'),
          gaveta: document.body.classList.contains('drawer-collapsed'),
        };
        setControlsCollapsed(true);
        setStatsCollapsed(true);
        setDrawer(drawerView, true);
        refitOrtho(true);
      },
      aoSair() {
        if (paineisAntesDaAula) {
          setControlsCollapsed(paineisAntesDaAula.ctrl);
          setStatsCollapsed(paineisAntesDaAula.stats);
          setDrawer(drawerView, paineisAntesDaAula.gaveta);
          paineisAntesDaAula = null;
        }
        refitOrtho(true);
        requestRender();
      },
      pedirRender: requestRender,
    });
    observarParaLetreiro(); // a barra do modo aula (#aulaBarra) só existe depois do iniciar
  }
  // Para os testes em node (revisao/testes-algebra).
  window.__algebra = { state, PERGUNTAS_AULA, seq: SEQ_API, eq: EQ_API, prop: PROP_API };

  // ---------------- Init ----------------
  // Daqui para baixo tudo já está declarado: a carga que monta a cena e confere o letreiro começa aqui.
  setDrawer('controls', false);
  syncLinePanelToSelection();
  syncSeqUI();
  syncEqUI();
  syncPropUI();
  updateHint();
  onResize();
  const abaPedida = abaDoEndereco();
  if (abaPedida && abaPedida !== state.mode) setMode(abaPedida, true);
  else renderPraticar();
  reframePending = true; // frameActivity: enquadra e abre na vista padrão da aba (2D ou 3D)
  rebuild();
  requestRender();
})();
