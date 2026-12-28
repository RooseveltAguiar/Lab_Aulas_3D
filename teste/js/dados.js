(function () {
  // Laboratório de Dados e Chance: aba Média, moda e mediana (9P1, Fase 5a) e aba Tabela ↔ Gráfico
  // (9P2, Fase 5b).
  // Mesmo modelo dos outros três laboratórios: cena Three.js desenhada sob demanda, vista 2D de frente
  // (gráfico sem perspectiva) com V para ver em 3D e 0 para a vista padrão, caixas de número livres
  // (Fase 4b) com avisos e tetos, #aba=, bloco Praticar, modo aula (js/aula.js) e caneta.
  const Lab = window.Lab;
  const MENOS = Lab.MENOS;

  // ================= Cena (estrutura comum aos laboratórios) =================
  const container = document.getElementById('scene-container');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a1c3a);
  scene.fog = new THREE.Fog(0x0a1c3a, 30, 60);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
  // Vista 2D: câmera ortográfica olhando de frente — sem perspectiva, barras iguais aparecem iguais
  // na tela (gráfico estatístico se lê sempre em 2D). `camAtiva` é a que desenha.
  const cameraOrto = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 500);
  let camAtiva = cameraOrto;

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Lab.pixelRatio());
  renderer.shadowMap.enabled = false;
  renderer.domElement.style.touchAction = 'none';
  renderer.domElement.setAttribute('tabindex', '0');
  renderer.domElement.setAttribute('aria-label', 'Gráfico de colunas dos dados. As medidas aparecem no painel de resultados.');
  container.appendChild(renderer.domElement);

  const ambient = new THREE.AmbientLight(0x8fa8d6, 0.85);
  scene.add(ambient);
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.6);
  dirLight.position.set(8, 14, 6);
  scene.add(dirLight);
  const fillLight = new THREE.DirectionalLight(0x8fa8d6, 0.35);
  fillLight.position.set(-6, 8, -5);
  scene.add(fillLight);

  let planeGroup = new THREE.Group();
  scene.add(planeGroup);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enabled = true;
  controls.enableDamping = true;
  controls.dampingFactor = 0.1;

  // ---------------- Desenho sob demanda ----------------
  let precisaRender = true;
  function pedirRender() { precisaRender = true; }
  let rebuildPendente = false;
  function rebuildNoQuadro() { rebuildPendente = true; } // no máximo 1 reconstrução por quadro

  function atualizarNevoa() {
    const d = camAtiva.position.distanceTo(controls.target);
    scene.fog.near = d + 18;
    scene.fog.far = d + 48;
  }
  controls.addEventListener('change', () => { atualizarNevoa(); pedirRender(); });

  // ---------------- Tamanho da cena e área livre ----------------
  const telaEstreita = window.matchMedia('(max-width: 900px)');
  const REF_ASPECTO = 1.2; // proporção da área livre para a qual os enquadramentos foram feitos
  let fatorCamera = 1;

  // Em tela larga a cena ocupa a janela toda e os painéis flutuam por cima; a figura é enquadrada na
  // faixa livre entre eles. Em tela estreita a cena já fica só na área livre (acima da gaveta), mas
  // botões ficam POR CIMA dela: em cima, "Resultados" e a pílula do título (8 px abaixo do topo da
  // cena); embaixo, "Ver em 3D"/"Vista padrão" e a caneta (12 px acima da base). A figura é
  // enquadrada entre essas duas faixas (28/12: antes eles cobriam os rótulos do eixo X e a pílula
  // encostava na tabela desenhada). Os 8 e 12 px vêm do CSS (#statsToggle, #vistaBar,
  // #annotateToolbar no @media do celular e no modo aula); a altura de cada botão é medida.
  const FOLGA_BOTOES = 6; // px entre a figura e os botões
  function faixasOcupadas(H) {
    if (!telaEstreita.matches) return { y0: 0, y1: H };
    const alto = (id, padrao) => { const el = document.getElementById(id); return el ? (el.offsetHeight || padrao) : 0; };
    const banner = document.getElementById('shapeNameBanner');
    const comBanner = banner && banner.textContent && !banner.classList.contains('hidden-banner');
    const soBotao = 8 + alto('statsToggle', 44) + FOLGA_BOTOES;
    const cima = Math.max(soBotao, comBanner ? 8 + (banner.offsetHeight || 30) + FOLGA_BOTOES : 0);
    const baixo = 12 + Math.max(alto('vistaBar', 44), alto('annotateToolbar', 58)) + FOLGA_BOTOES;
    const MIN_LIVRE = 80; // px: menos que isso, a figura ficaria pequena demais
    if (H - cima - baixo >= MIN_LIVRE) return { y0: cima, y1: H - baixo };
    // Pílula muito alta (título longo no modo aula de um celular pequeno): ela pode cobrir um canto;
    // os botões, não.
    if (H - soBotao - baixo >= MIN_LIVRE) return { y0: soBotao, y1: H - baixo };
    // Cena mais baixa que os próprios botões (celular no modo aula com a gaveta aberta): não sobra
    // faixa livre que preste; enquadra na cena toda, como antes.
    return { y0: 0, y1: H };
  }
  function regiaoLivre() {
    const W = container.clientWidth || window.innerWidth;
    const H = container.clientHeight || window.innerHeight;
    if (telaEstreita.matches) return Object.assign({ W, H, x0: 0, x1: W }, faixasOcupadas(H));
    const ctrlAberto = !document.getElementById('controls').classList.contains('panel-collapsed');
    const statsAberto = !document.getElementById('stats').classList.contains('panel-collapsed');
    let x0 = ctrlAberto ? 362 : 26;
    let x1 = W - (statsAberto ? 348 : 26);
    if (x1 - x0 < W * 0.3) { x0 = 0; x1 = W; }
    return { W, H, x0, x1, y0: 0, y1: H };
  }
  // Quanto a câmera se afasta para a figura caber na área livre (largura x1 − x0, altura y1 − y0).
  function fatorDistancia(r) {
    const hl = Math.max(1, r.y1 - r.y0);
    const asp = (r.x1 - r.x0) / hl;
    return Math.max(1, REF_ASPECTO / asp) * (r.H / hl);
  }
  // Centro da área livre na tela: a câmera aponta para ele (deslocamento da vista).
  function deslocarVista(cam, r) {
    const dx = r.W / 2 - (r.x0 + r.x1) / 2, dy = r.H / 2 - (r.y0 + r.y1) / 2;
    if (Math.abs(dx) > 1 || Math.abs(dy) > 1) cam.setViewOffset(r.W, r.H, dx, dy, r.W, r.H);
    else cam.clearViewOffset();
  }

  // A pose guardada é a "vista padrão" da aba; na vista 2D, a câmera ortográfica olha o mesmo alvo de
  // frente, com a mesma escala que a de perspectiva teria nesse alvo.
  function posicionarCamera(px, py, pz, tx, ty, tz) {
    pose.alvo.set(tx, ty, tz);
    pose.off.set(px, py, pz).sub(pose.alvo).multiplyScalar(fatorCamera);
    pararAnimacaoVista();
    aplicarPose();
  }

  // ---------------- Vista 2D / 3D ----------------
  const pose = { alvo: new THREE.Vector3(0, 0, 0), off: new THREE.Vector3(0, 6.5, 10.5) };
  const vista = { modo: '2d', plano: 'frente', meiaAltura: 5, anim: null, afasta3D: 1 }; // afasta3D: só a vista 3D fica mais longe (figura larga)
  const ORBITA_MAX = THREE.MathUtils.degToRad(85); // na vista 3D, nunca por baixo do gráfico
  const ultimaRegiao = { W: 1, H: 1, x0: 0, x1: 1, y0: 0, y1: 1 };
  const VISTA_PADRAO = { mmm: '2d', tg: '2d' }; // gráficos de leitura: sempre de frente
  function vistaPadraoDaAba() { return VISTA_PADRAO[state.tab] || '2d'; }
  function tanMeioFov() { return Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)); }
  function movimentoReduzido() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function pose2D() {
    const dist = pose.off.length();
    return { alvo: pose.alvo.clone(), dir: new THREE.Vector3(0, 0, 1), meiaAltura: dist * tanMeioFov(), dist };
  }
  function projecaoOrto() {
    const r = ultimaRegiao;
    const asp = r.W / Math.max(1, r.H);
    cameraOrto.top = vista.meiaAltura; cameraOrto.bottom = -vista.meiaAltura;
    cameraOrto.right = vista.meiaAltura * asp; cameraOrto.left = -cameraOrto.right;
    deslocarVista(cameraOrto, r);
    cameraOrto.updateProjectionMatrix();
  }
  // Arrastar o vazio: gira na 3D; desliza na 2D (sem girar). Roda/pinça: zoom nas duas.
  function configurarControles() {
    const em2D = vista.modo === '2d';
    controls.enableRotate = !em2D;
    controls.minPolarAngle = 0;
    controls.maxPolarAngle = em2D ? Math.PI : ORBITA_MAX;
    controls.mouseButtons.LEFT = em2D ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE;
    controls.touches.ONE = em2D ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE;
    controls.screenSpacePanning = true;
    controls.minZoom = 0.3; controls.maxZoom = 8;
  }
  function aplicarPose() {
    if (vista.modo === '2d') {
      const p = pose2D();
      vista.meiaAltura = p.meiaAltura;
      cameraOrto.up.set(0, 1, 0);
      cameraOrto.position.copy(p.alvo).addScaledVector(p.dir, p.dist);
      cameraOrto.zoom = 1;
      cameraOrto.lookAt(p.alvo);
      projecaoOrto();
      camAtiva = cameraOrto;
      controls.object = cameraOrto;
      controls.target.copy(p.alvo);
    } else {
      camera.position.copy(pose.alvo).addScaledVector(pose.off, vista.afasta3D);
      camera.lookAt(pose.alvo);
      camAtiva = camera;
      controls.object = camera;
      controls.target.copy(pose.alvo);
    }
    configurarControles();
    controls.update();
    atualizarNevoa();
    atualizarBarraVista();
    pedirRender();
  }
  // Liga a vista padrão da aba atual, sem animação (ao abrir a aba).
  function vistaDaAba() {
    pararAnimacaoVista();
    vista.modo = vistaPadraoDaAba();
    vista.plano = 'frente';
    atualizarBarraVista();
  }
  function esferica(off) { return new THREE.Spherical().setFromVector3(off); }
  // 2D → 3D: a câmera de perspectiva parte exatamente da vista de frente (mesma escala) e gira até a
  // vista 3D padrão. 3D → 2D: o caminho inverso; no fim, troca para a ortográfica (sem salto).
  function alternarVista() {
    if (vista.anim) return;
    const para = vista.modo === '2d' ? '3d' : '2d';
    const tan = tanMeioFov();
    let de, ate;
    if (vista.modo === '2d') {
      const alvo = controls.target.clone();
      const dist = vista.meiaAltura / (cameraOrto.zoom * tan);
      de = { alvo, sph: esferica(new THREE.Vector3(0, 0, dist)) };
      ate = { alvo: pose.alvo.clone(), sph: esferica(pose.off.clone().multiplyScalar(vista.afasta3D)) };
    } else {
      de = { alvo: controls.target.clone(), sph: esferica(camera.position.clone().sub(controls.target)) };
      const p = pose2D();
      ate = { alvo: p.alvo, sph: esferica(p.dir.clone().multiplyScalar(p.dist)) };
    }
    if (movimentoReduzido()) { vista.modo = para; aplicarPose(); atualizarDica(); return; }
    let dTheta = ate.sph.theta - de.sph.theta;
    while (dTheta > Math.PI) dTheta -= Math.PI * 2;
    while (dTheta < -Math.PI) dTheta += Math.PI * 2;
    vista.anim = { t0: performance.now(), dur: 420, de, ate, dTheta, para };
    camAtiva = camera;
    controls.object = camera;
    controls.enabled = false;
    atualizarBarraVista();
    atualizarDica();
    passoAnimacaoVista(vista.anim.t0);
  }
  function passoAnimacaoVista(agora) {
    const a = vista.anim;
    if (!a) return;
    const t = Math.min(1, (agora - a.t0) / a.dur);
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; // suave na saída e na chegada
    const s = new THREE.Spherical(
      a.de.sph.radius + (a.ate.sph.radius - a.de.sph.radius) * e,
      a.de.sph.phi + (a.ate.sph.phi - a.de.sph.phi) * e,
      a.de.sph.theta + a.dTheta * e);
    const alvo = a.de.alvo.clone().lerp(a.ate.alvo, e);
    camera.position.copy(alvo).add(new THREE.Vector3().setFromSpherical(s));
    camera.lookAt(alvo);
    controls.target.copy(alvo);
    atualizarNevoa();
    pedirRender();
    if (t >= 1) {
      vista.anim = null;
      vista.modo = a.para;
      aplicarPose();
      controls.enabled = true;
      atualizarDica();
    }
  }
  function pararAnimacaoVista() {
    if (!vista.anim) return;
    vista.anim = null;
    controls.enabled = true;
  }
  // Volta à vista padrão no modo atual (2D: sem deslocamento nem zoom; 3D: órbita inicial).
  function voltarVistaPadrao() {
    pararAnimacaoVista();
    aplicarPose();
  }

  // Botões "Ver em 3D / Ver em 2D" e "Vista padrão" (canto superior esquerdo da área livre).
  const barraVista = document.getElementById('vistaBar');
  const botaoVista = document.getElementById('vistaBtn');
  function atualizarBarraVista() {
    if (barraVista.classList.contains('hidden')) {
      barraVista.classList.remove('hidden');
      faixaLivre.cx = -1; // a pílula do topo volta a se centralizar no espaço que sobrou
      posicionarPilula();
    }
    const destino = vista.anim ? vista.anim.para : vista.modo;
    const proxima = destino === '2d' ? '3D' : '2D';
    botaoVista.textContent = destino === '2d' ? '🧊 Ver em 3D' : '▭ Ver em 2D';
    botaoVista.setAttribute('aria-label', 'Ver em ' + proxima + ' (tecla V)');
    botaoVista.title = 'Ver em ' + proxima + ' (tecla V)';
  }
  botaoVista.addEventListener('click', alternarVista);
  document.getElementById('vistaPadraoBtn').addEventListener('click', voltarVistaPadrao);
  // Teclas: V alterna 2D/3D; 0 volta à vista padrão (fora de campos de texto).
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'v' || e.key === 'V') { alternarVista(); e.preventDefault(); }
    else if (e.key === '0') { voltarVistaPadrao(); e.preventDefault(); }
  });

  // Em tela larga, a pílula do topo fica centrada na faixa livre entre os painéis e nunca mais larga
  // que ela (assim não cobre botões do painel de controles nem dos resultados).
  const faixaLivre = { cx: -1, max: -1 };
  function posicionarPilula() {
    const W = window.innerWidth;
    const ctrlAberto = !document.getElementById('controls').classList.contains('panel-collapsed');
    const statsAberto = !document.getElementById('stats').classList.contains('panel-collapsed');
    let x0 = ctrlAberto ? 362 : 26;
    const x1 = W - (statsAberto ? 348 : 26);
    const barra = document.getElementById('vistaBar');
    if (!telaEstreita.matches && barra && !barra.classList.contains('hidden')) x0 += (barra.offsetWidth || 140) + 16;
    const cx = Math.round((x0 + x1) / 2), max = Math.max(160, Math.round(x1 - x0 - 24));
    if (cx !== faixaLivre.cx) { faixaLivre.cx = cx; document.body.style.setProperty('--pilula-cx', cx + 'px'); }
    if (max !== faixaLivre.max) { faixaLivre.max = max; document.body.style.setProperty('--pilula-max', max + 'px'); }
  }

  function aplicarProjecao() {
    posicionarPilula();
    const r = regiaoLivre();
    Object.assign(ultimaRegiao, { W: r.W, H: r.H, x0: r.x0, x1: r.x1, y0: r.y0, y1: r.y1 });
    renderer.setSize(r.W, r.H);
    camera.aspect = r.W / r.H;
    deslocarVista(camera, r);
    camera.updateProjectionMatrix();
    const novoFator = fatorDistancia(r);
    if (Math.abs(novoFator - fatorCamera) > 1e-6) {
      const k = novoFator / fatorCamera;
      pose.off.multiplyScalar(k);
      if (vista.modo === '2d' && !vista.anim) {
        // Mantém o deslocamento e o zoom que o professor escolheu; só reajusta a escala.
        vista.meiaAltura *= k;
        cameraOrto.position.sub(controls.target).multiplyScalar(k).add(controls.target);
      } else if (!vista.anim) {
        const alvo = controls.target;
        const off = camera.position.clone().sub(alvo).multiplyScalar(k);
        camera.position.copy(alvo).add(off);
        controls.update();
      }
      atualizarNevoa();
      fatorCamera = novoFator;
    }
    projecaoOrto();
    pedirRender();
  }

  // ---------------- Caches (rótulos, materiais, geometrias) ----------------
  // Materiais e geometrias marcados como "compartilhado" não são liberados no rebuild.
  const cacheRotulos = new Map();
  const cacheMateriais = new Map();
  const cacheGeometrias = new Map();
  function compartilhar(obj) { obj.userData.compartilhado = true; return obj; }
  function matCor(color, op) {
    op = op || {};
    const key = color + '|' + JSON.stringify(op);
    let m = cacheMateriais.get(key);
    if (!m) {
      m = compartilhar(new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55, metalness: 0.15 }, op)));
      cacheMateriais.set(key, m);
    }
    return m;
  }
  function matBasico(cor, op) {
    op = op || {};
    const key = 'basico|' + cor + '|' + JSON.stringify(op);
    let m = cacheMateriais.get(key);
    if (!m) { m = compartilhar(new THREE.MeshBasicMaterial(Object.assign({ color: cor }, op))); cacheMateriais.set(key, m); }
    return m;
  }
  // Caixa de 1 × 1 × 1 compartilhada: cada barra é esta caixa esticada (mesh.scale).
  function geoCubo() {
    let g = cacheGeometrias.get('cubo');
    if (!g) { g = compartilhar(new THREE.BoxGeometry(1, 1, 1)); cacheGeometrias.set('cubo', g); }
    return g;
  }
  function liberar(raiz) {
    raiz.traverse(obj => {
      // (o Sprite do Three usa uma geometria única para todos os sprites: não liberar)
      if (obj.geometry && !obj.isSprite && !obj.geometry.userData.compartilhado) obj.geometry.dispose();
      if (obj.material && !obj.material.userData.compartilhado) {
        if (obj.material.map) obj.material.map.dispose();
        obj.material.dispose();
      }
    });
  }
  function limparCacheRotulosSeGrande() {
    if (cacheRotulos.size <= 600) return;
    cacheRotulos.forEach(v => { v.mat.map.dispose(); v.mat.dispose(); });
    cacheRotulos.clear();
  }

  // ---------------- Rótulos (sprites de texto) ----------------
  function makeTextSprite(text, { color = '#fdf9f1', bg = 'rgba(10,28,58,0.85)', fontSize = 54, bold = true, scale = 1 } = {}) {
    text = String(text);
    const key = text + '|' + color + '|' + bg + '|' + fontSize + '|' + bold;
    let entry = cacheRotulos.get(key);
    if (!entry) {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const font = (bold ? 'bold ' : '') + fontSize + 'px Manrope, sans-serif';
      ctx.font = font;
      const padX = 22, padY = 14;
      const textW = ctx.measureText(text).width;
      canvas.width = Math.ceil(textW + padX * 2);
      canvas.height = Math.ceil(fontSize + padY * 2);
      ctx.font = font;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      const r = 14;
      const w = canvas.width, h = canvas.height;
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
      ctx.fillText(text, w / 2, h / 2 + 1);
      const texture = new THREE.CanvasTexture(canvas);
      texture.minFilter = THREE.LinearFilter;
      const mat = compartilhar(new THREE.SpriteMaterial({ map: texture, depthTest: false, depthWrite: false }));
      entry = { mat, aspect: canvas.width / canvas.height };
      cacheRotulos.set(key, entry);
    }
    const sprite = new THREE.Sprite(entry.mat);
    const baseScale = 0.012 * scale * 28;
    sprite.scale.set(entry.aspect * baseScale, baseScale, 1);
    sprite.renderOrder = 999;
    sprite.userData.texto = text; // o texto do rótulo (lido pelos testes em node)
    return sprite;
  }
  const ctxMedida = document.createElement('canvas').getContext('2d');
  // Largura (unidades do mundo) que um rótulo de makeTextSprite terá.
  function larguraRotuloMundo(text, fontSize, scale) {
    ctxMedida.font = 'bold ' + fontSize + 'px Manrope, sans-serif';
    return (Math.ceil(ctxMedida.measureText(String(text)).width + 44) / Math.ceil(fontSize + 28)) * 0.012 * scale * 28;
  }
  // Rótulo que não passa de `larguraMax` (unidades do mundo): encolhe se o texto for comprido.
  // Devolve null quando teria de encolher abaixo de `minimo` × o tamanho normal (ficaria ilegível).
  function rotuloQueCabe(text, op, larguraMax, minimo) {
    const w = larguraRotuloMundo(text, op.fontSize || 54, op.scale || 1);
    const o = Object.assign({}, op);
    if (larguraMax && w > larguraMax) {
      const f = larguraMax / w;
      if (minimo && f < minimo) return null;
      o.scale = (op.scale || 1) * f;
    }
    return makeTextSprite(text, o);
  }
  function linhas(group, pontos, cor, opacidade) { // pontos: [x1,y1,z1, x2,y2,z2, …] aos pares
    if (!pontos.length) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pontos, 3));
    const l = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: cor, transparent: opacidade < 1, opacity: opacidade }));
    group.add(l);
    return l;
  }

  // ---------------- Fase 4b: caixas com valor que não serve ----------------
  // Borda tracejada + aria-invalid + aviso escrito (não só cor). O laboratório guarda o último valor
  // válido: o gráfico nunca mostra um valor errado.
  function marcar(inp, erro) {
    if (!inp) return;
    inp.classList.toggle('campo-invalido', !!erro);
    inp.setAttribute('aria-invalid', erro ? 'true' : 'false');
    inp.dataset.erro = erro || '';
  }
  function mostrarAvisos(aviso, inputs, info) {
    if (!aviso) return;
    const erros = [...new Set(Array.from(inputs).map(i => i.dataset.erro).filter(Boolean))];
    aviso.textContent = erros.length ? '⚠ ' + erros.join(' ') : (info || '');
    aviso.classList.toggle('aviso-erro', erros.length > 0);
  }
  function marcarCampo(inp, aviso, erro, info) { marcar(inp, erro); mostrarAvisos(aviso, inp ? [inp] : [], info); }
  // Texto no lugar do desenho (acima do teto de barras): linhas de rótulo empilhadas, a 1ª em destaque.
  const AVISO_PASSO = 0.95;
  function estiloLinhaAviso(k) { return k === 0 ? { fontSize: 48, scale: 0.62 } : { fontSize: 34, scale: 0.44 }; }
  function avisoNaCena(group, linhasTexto) {
    linhasTexto.forEach((t, k) => {
      const e = estiloLinhaAviso(k);
      const lbl = makeTextSprite(t, { color: k === 0 ? '#3a2900' : '#ffffff', bg: k === 0 ? 'rgba(255,217,61,0.97)' : 'rgba(22,58,114,0.94)', fontSize: e.fontSize, bold: true, scale: e.scale });
      lbl.position.set(0, 1.2 - k * AVISO_PASSO, 0.5);
      group.add(lbl);
    });
  }
  function caixaAvisoNaCena(linhasTexto) {
    const larg = Math.max(...linhasTexto.map((t, k) => { const e = estiloLinhaAviso(k); return larguraRotuloMundo(t, e.fontSize, e.scale); }));
    const alto = (linhasTexto.length - 1) * AVISO_PASSO + 0.8;
    const cy = 1.2 - (linhasTexto.length - 1) * AVISO_PASSO / 2;
    return { x0: -larg / 2 - 0.6, x1: larg / 2 + 0.6, y0: cy - alto / 2 - 0.5, y1: cy + alto / 2 + 0.5 };
  }

  function updateShapeNameBanner(text) {
    const el = document.getElementById('shapeNameBanner');
    if (!text) { el.classList.add('hidden-banner'); conferirFaixas(); return; }
    el.classList.remove('hidden-banner');
    if (el.textContent !== text) el.textContent = text;
    conferirFaixas();
  }
  // Celular: se a altura da pílula ou dos botões mudou, a faixa livre muda e a figura é reenquadrada.
  function conferirFaixas() {
    if (!telaEstreita.matches) return;
    const H = container.clientHeight || window.innerHeight, f = faixasOcupadas(H);
    if (Math.abs(f.y0 - ultimaRegiao.y0) >= 1 || Math.abs(f.y1 - ultimaRegiao.y1) >= 1) aplicarProjecao();
  }
  (function makeBannerDraggable() {
    const banner = document.getElementById('shapeNameBanner');
    let dragging = false;
    const offset = { x: 0, y: 0 };
    banner.addEventListener('pointerdown', (e) => {
      dragging = true;
      const rect = banner.getBoundingClientRect();
      offset.x = e.clientX - rect.left;
      offset.y = e.clientY - rect.top;
      banner.style.left = rect.left + 'px';
      banner.style.top = rect.top + 'px';
      banner.style.right = 'auto'; banner.style.margin = '0';
      banner.style.transform = 'none';
      banner.setPointerCapture(e.pointerId);
      e.preventDefault();
      e.stopPropagation();
    });
    banner.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const maxLeft = window.innerWidth - banner.offsetWidth - 4;
      const maxTop = window.innerHeight - banner.offsetHeight - 4;
      banner.style.left = Math.max(4, Math.min(e.clientX - offset.x, maxLeft)) + 'px';
      banner.style.top = Math.max(4, Math.min(e.clientY - offset.y, maxTop)) + 'px';
    });
    function endDrag(e) { dragging = false; try { banner.releasePointerCapture(e.pointerId); } catch (err) {} }
    banner.addEventListener('pointerup', endDrag);
    banner.addEventListener('pointercancel', endDrag);
  })();

  // ======== FUNÇÕES PURAS — início (testadas em node: revisao/testes-dados) ========
  // Os valores são guardados EXATOS: BigInt em décimos de milésimo (4 casas decimais), assim
  // 0,1 + 0,2 dá 0,3 e a média sai como fração exata (47/7), sem erro de arredondamento.
  const CASAS = 4, ESC = 10000n, ESC_N = 10000;
  const MAX_ALGARISMOS = 12;      // até 999.999.999.999 antes da vírgula (com 4 casas: 16 algarismos exatos em BigInt)
  const TETO_VALORES = 10000;     // valores numa lista (as contas valem para todos)
  const TETO_BARRAS = 60;         // barras desenhadas (acima, cada barra ficaria mais fina que ~8 px no notebook)
  const TETO_CAIXAS = 60;         // caixas de valor no painel (acima, a lista se edita pela caixa de texto)
  const TETO_LINHAS = 12;         // linhas da tabela de frequência
  const TETO_UNIDADES = 60;       // tabela: risquinhos de 1 em 1 dentro dos blocos (soma das frequências)
  const MAX_ROTULO = 20;          // letras no nome de uma categoria

  // Texto digitado → número em JS (texto) ou null. Aceita vírgula ou ponto decimal, ponto de milhar
  // ("1.250,90", "1.000"), sinal "−" ou "-" e "R$" na frente (o mesmo do laboratório de Números).
  function numeroBR(txt) {
    let s = String(txt == null ? '' : txt).trim().replace(/^R\$\s*/i, '').replace(/\s+/g, '').replace(/[\u2212\u2013\u2014]/g, '-');
    if (!s) return null;
    if (/^[+-]?[1-9]\d{0,2}(\.\d{3})+(,\d*)?$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^[+-]?(\d+,?\d*|,\d+)$/.test(s)) s = s.replace(',', '.');
    else if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) return null;
    if (s.endsWith('.')) s = s.slice(0, -1);
    if (/^[+-]?\./.test(s)) s = s.replace('.', '0.');
    return s;
  }
  // "−12.5" (texto de numeroBR) → BigInt em décimos de milésimo, ou { erro: 'casas' | 'grande' }.
  function escalaDeTexto(s) {
    const neg = s[0] === '-';
    const t = s.replace(/^[+-]/, '');
    let [ip, fp] = t.split('.');
    fp = fp || '';
    if (fp.length > CASAS) {
      if (/[1-9]/.test(fp.slice(CASAS))) return { erro: 'casas' };
      fp = fp.slice(0, CASAS);
    }
    ip = ip.replace(/^0+(?=\d)/, '');
    if (ip.length > MAX_ALGARISMOS) return { erro: 'grande' };
    const v = BigInt(ip + fp.padEnd(CASAS, '0'));
    return { s: neg ? -v : v };
  }
  function escalaDeNumero(n) { return escalaDeTexto(numeroBR(String(n))).s; } // para os exemplos e as perguntas
  const EX_NUM = '(ex.: 7, 6,5 ou ' + MENOS + '2)';
  function validarValor(txt) {
    if (String(txt == null ? '' : txt).trim() === '') return { erro: 'Digite um número ' + EX_NUM + '.' };
    const js = numeroBR(txt);
    if (js === null) return { erro: `Não entendi “${String(txt).trim().slice(0, 16)}”: use algarismos ${EX_NUM}.` };
    const r = escalaDeTexto(js);
    if (r.erro === 'casas') return { erro: 'Use no máximo 4 casas decimais (ex.: 6,25).' };
    if (r.erro === 'grande') return { erro: 'Use números de até 12 algarismos antes da vírgula (até 999.999.999.999).' };
    return { s: r.s };
  }
  function validarPeso(txt) {
    if (String(txt == null ? '' : txt).trim() === '') return { erro: 'Digite a frequência (quantas vezes) ou o peso (ex.: 3).' };
    const r = validarValor(txt);
    if (r.erro) return r.erro.startsWith('Não entendi') ? { erro: 'Digite a frequência (peso) com algarismos (ex.: 3).' } : r;
    if (r.s < 0n) return { erro: 'A frequência (peso) não pode ser negativa: use 0 ou mais.' };
    return r;
  }
  // Lista digitada de uma vez: separadores ";", espaço, quebra de linha, ", " (vírgula seguida de
  // espaço) e " e " ("13 e 19"). A vírgula grudada nos algarismos é a dos decimais.
  function lerLista(txt) {
    const t = String(txt == null ? '' : txt).replace(/R\$\s*/gi, '').replace(/([\u2212\u2013\u2014-])\s+(?=\d)/g, '$1')
      .replace(/,(?=\s)/g, ';').replace(/\s+e\s+/gi, ';');
    const partes = t.split(/[;\s]+/).filter(Boolean);
    const valores = [], ruins = [];
    let erroCasas = false, erroGrande = false;
    partes.forEach(p => {
      const js = numeroBR(p);
      if (js === null) { ruins.push(p); return; }
      const r = escalaDeTexto(js);
      if (r.erro === 'casas') erroCasas = true;
      if (r.erro === 'grande') erroGrande = true;
      if (r.erro) ruins.push(p); else valores.push(r.s);
    });
    return { valores, ruins, erroCasas, erroGrande };
  }

  // ---------- números escritos ----------
  function fmtBig(b) { // BigInt inteiro com ponto de milhar
    const neg = b < 0n, t = (neg ? -b : b).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (neg ? MENOS : '') + t;
  }
  // Valor guardado (décimos de milésimo) → "1.500", "6,25", "−3".
  function fmtEsc(s) {
    const neg = s < 0n, a = neg ? -s : s;
    let t = (a / ESC).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const fp = a % ESC;
    if (fp) t += ',' + fp.toString().padStart(CASAS, '0').replace(/0+$/, '');
    return (neg && a !== 0n ? MENOS : '') + t;
  }
  function numEsc(s) { return Number(s) / ESC_N; } // só para desenhar (posição na tela)
  // Termo de fração: ponto de milhar só a partir de 5 algarismos ("1175/12", mas "12.500/3").
  function termoBig(b) { const a = b < 0n ? -b : b; return (b < 0n ? MENOS : '') + (a >= 10000n ? fmtBig(a) : a.toString()); }

  // ---------- frações exatas (BigInt) ----------
  function mdcBig(a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { const t = a % b; a = b; b = t; } return a; }
  function fracao(n, d) {
    if (d < 0n) { n = -n; d = -d; }
    const g = mdcBig(n, d) || 1n;
    return { n: n / g, d: d / g };
  }
  function fracNum(f) { return Number(f.n) / Number(f.d); }
  function fracIgual(a, b) { return a.n * b.d === b.n * a.d; }
  function fracTexto(f) { return f.d === 1n ? fmtBig(f.n) : termoBig(f.n) + '/' + termoBig(f.d); }
  // Arredonda n/d para inteiro (metade para longe do zero).
  function divArred(n, d) {
    const neg = (n < 0n) !== (d < 0n);
    const a = n < 0n ? -n : n, b = d < 0n ? -d : d;
    const q = (2n * a + b) / (2n * b);
    return neg ? -q : q;
  }
  // q / 10^k → "6,71" (com ponto de milhar e sinal −; nunca "−0")
  function fmtDecimal(q, k) {
    const neg = q < 0n, a = neg ? -q : q, p = 10n ** BigInt(k);
    let t = (a / p).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    if (k > 0) t += ',' + (a % p).toString().padStart(k, '0');
    return (neg && a !== 0n ? MENOS : '') + t;
  }
  // Decimal de uma fração: exato quando tem até 6 casas (7,5; 0,015625), senão ≈ com 2 casas
  // (ou mais, se 2 casas dariam 0): { exato, txt }.
  function decimalDe(f) {
    for (let k = 0; k <= 6; k++) {
      const p = 10n ** BigInt(k);
      if ((f.n * p) % f.d === 0n) return { exato: true, txt: fmtDecimal(f.n * p / f.d, k) };
    }
    let k = 2, q = divArred(f.n * 100n, f.d);
    while (q === 0n && k < 6) { k++; q = divArred(f.n * 10n ** BigInt(k), f.d); }
    return { exato: false, txt: fmtDecimal(q, k) };
  }
  // Medida para o painel: "7", "15/2 = 7,5", "47/7 ≈ 6,71".
  function medidaTexto(f) {
    if (f.d === 1n) return fmtBig(f.n);
    const dec = decimalDe(f);
    return fracTexto(f) + (dec.exato ? ' = ' : ' ≈ ') + dec.txt;
  }
  // Média no painel: com dados inteiros, a fração (15/2 = 7,5; 47/7 ≈ 6,71); com dados decimais e média
  // exata, só o decimal (2,34) — "117/50" não ajuda ninguém.
  function medidaMedia(f, dadosInteiros) {
    const dec = decimalDe(f);
    if (f.d === 1n || (dec.exato && !dadosInteiros)) return dec.txt;
    return medidaTexto(f);
  }
  // Mediana: sempre um decimal exato (é um dos valores ou a média de dois deles).
  function medidaMediana(f) { return decimalDe(f).txt; }
  // Medida curta (rótulo da cena): "7", "7,5", "≈ 6,71".
  function medidaCurta(f) { const dec = decimalDe(f); return (dec.exato ? '' : '≈ ') + dec.txt; }
  // "= 7,5" ou "≈ 6,71" (para frases: "média ≈ 6,71")
  function igualOuAprox(f) { const dec = decimalDe(f); return (dec.exato ? '= ' : '≈ ') + dec.txt; }

  // ---------- as três medidas ----------
  // Itens: [{ s: BigInt (valor), w: BigInt (frequência ou peso, também em décimos de milésimo) }].
  // Numa lista, cada valor tem w = 1 (ESC). Numa tabela, w é a frequência (peso) digitada.
  function somaPesos(itens) { return itens.reduce((t, it) => t + it.w, 0n); }
  // Média (ponderada, se os pesos forem diferentes): Σ(valor·peso) ÷ Σpeso, exata.
  function mediaItens(itens) {
    const sw = somaPesos(itens);
    if (sw === 0n) return null;
    const svw = itens.reduce((t, it) => t + it.s * it.w, 0n); // escala ESC²
    return fracao(svw, sw * ESC);
  }
  function pesosInteiros(itens) { return itens.every(it => it.w % ESC === 0n); }
  // Índices dos itens em ordem crescente de valor (empates na ordem em que foram digitados).
  function ordemCrescente(itens) {
    return itens.map((_, i) => i).sort((a, b) => (itens[a].s < itens[b].s ? -1 : itens[a].s > itens[b].s ? 1 : a - b));
  }
  // Mediana: com os valores em ordem (cada item repetido w vezes), o do meio ou a média dos dois do
  // meio. Posições contadas a partir de 1. Só com frequências inteiras (null com pesos decimais).
  function medianaItens(itens) {
    if (!pesosInteiros(itens)) return null;
    const N = somaPesos(itens) / ESC;
    if (N === 0n) return null;
    const ordem = ordemCrescente(itens).filter(i => itens[i].w > 0n);
    const posicoes = N % 2n === 1n ? [(N + 1n) / 2n] : [N / 2n, N / 2n + 1n];
    const idx = [], vals = [];
    posicoes.forEach(p => {
      let acum = 0n;
      for (const i of ordem) {
        acum += itens[i].w / ESC;
        if (acum >= p) { idx.push(i); vals.push(itens[i].s); break; }
      }
    });
    const f = vals.length === 1 ? fracao(vals[0], ESC) : fracao(vals[0] + vals[1], 2n * ESC);
    return { f, posicoes, idx, N, ordem };
  }
  // Moda a partir das contagens [{ chave, cont (BigInt inteiro), idx: [itens com esse valor] }].
  //  - 'iguais': um valor só, repetido; 'nenhuma': nenhum valor se repete; 'amodal': todos aparecem o
  //    mesmo número de vezes (mais de 1); 'unica', 'bimodal', 'multimodal' (3 ou mais).
  function modaDeContagens(cont) {
    cont = cont.filter(c => c.cont > 0n);
    if (!cont.length) return null;
    const max = cont.reduce((m, c) => (c.cont > m ? c.cont : m), 0n);
    const modais = cont.filter(c => c.cont === max);
    let tipo;
    if (cont.length === 1) tipo = max >= 2n ? 'iguais' : 'nenhuma';
    else if (max === 1n) tipo = 'nenhuma';
    else if (modais.length === cont.length) tipo = 'amodal';
    else tipo = modais.length === 1 ? 'unica' : modais.length === 2 ? 'bimodal' : 'multimodal';
    const tem = tipo === 'iguais' || tipo === 'unica' || tipo === 'bimodal' || tipo === 'multimodal';
    return { tipo, freq: max, modais: tem ? modais : [], repetidos: cont.filter(c => c.cont >= 2n), contagens: cont };
  }
  // Moda dos itens numéricos (iguais = mesmo valor exato). Null com pesos decimais.
  function modaItens(itens) {
    if (!pesosInteiros(itens)) return null;
    const mapa = new Map();
    itens.forEach((it, i) => {
      const k = it.s.toString();
      if (!mapa.has(k)) mapa.set(k, { chave: k, s: it.s, cont: 0n, idx: [] });
      const c = mapa.get(k); c.cont += it.w / ESC; c.idx.push(i);
    });
    const lista = [...mapa.values()].sort((a, b) => (a.s < b.s ? -1 : a.s > b.s ? 1 : 0));
    return modaDeContagens(lista);
  }
  // Valores discrepantes: um valor é discrepante quando, comparado com os OUTROS valores, fica longe
  // demais — a distância até a mediana dos outros passa de 2 vezes a amplitude dos outros (se os
  // outros forem todos iguais: passa da metade do valor deles). E só conta se ele puxa a média para
  // longe da mediana (mais de 10% da mediana). Só com 4 valores ou mais.
  function discrepantes(itens, media, mediana) {
    if (!media || !mediana) return null;
    const N = Number(mediana.N);
    if (N < 4 || N > 100000) return null;
    const S = [];
    mediana.ordem.forEach(i => { for (let k = 0n; k < itens[i].w / ESC; k++) S.push(numEsc(itens[i].s)); });
    const mN = fracNum(media), mdN = fracNum(mediana.f);
    if (Math.abs(mN - mdN) <= 0.1 * Math.abs(mdN) + 1e-12) return null;
    const medSem = (p) => { // mediana dos N − 1 valores sem o da posição p (S em ordem)
      const n = N - 1, at = k => S[k < p ? k : k + 1];
      return n % 2 ? at((n - 1) / 2) : (at(n / 2 - 1) + at(n / 2)) / 2;
    };
    const longe = new Set();
    for (let p = 0; p < N; p++) {
      if (p > 0 && S[p] === S[p - 1]) continue;
      const lo = p === 0 ? S[1] : S[0], hi = p === N - 1 ? S[N - 2] : S[N - 1];
      const m2 = medSem(p), dist = Math.abs(S[p] - m2), amp = hi - lo;
      if (amp > 0 ? dist > 2 * amp : dist > 0.5 * Math.abs(m2) + 1e-12) longe.add(S[p]);
    }
    const idx = itens.map((_, i) => i).filter(i => itens[i].w > 0n && longe.has(numEsc(itens[i].s)));
    if (!idx.length) return null;
    return { idx, paraCima: mN > mdN };
  }
  // Que valor falta para a média ficar igual à meta, acrescentando 1 valor: meta·(n + 1) − soma.
  function valorQueFalta(valores, meta) {
    const soma = valores.reduce((t, v) => t + v, 0n);
    const n1 = BigInt(valores.length + 1);
    return { x: meta * n1 - soma, soma, alvo: meta * n1, n1 };
  }

  // ---------- eixo do gráfico ----------
  // Marcas de 1, 2 ou 5 × 10^k, com o 0 sempre dentro (o eixo começa no zero: não engana a comparação).
  function escalaEixo(lo, hi) {
    lo = Math.min(0, lo); hi = Math.max(0, hi);
    if (hi - lo < 1e-12) hi = lo + 1;
    const bruto = (hi - lo) / 5, p10 = Math.pow(10, Math.floor(Math.log10(bruto) + 1e-12));
    const base = [1, 2, 5, 10].find(b => b * p10 >= bruto * (1 - 1e-9));
    const passo = base * p10;
    const ini = Math.floor(lo / passo + 1e-9) * passo, fim = Math.ceil(hi / passo - 1e-9) * passo;
    const casas = Math.max(0, -Math.floor(Math.log10(passo) + 1e-9));
    return { passo, ini, fim, casas, marcas: Math.round((fim - ini) / passo) };
  }

  // ---------- Nivelar ("corta e completa") ----------
  // h: altura de cada barra (valor), w: largura (peso), m: média. O que passa da média em cada barra é
  // cortado (de cima para baixo) e vai completar, da esquerda para a direita, as barras que não chegam
  // à média (de baixo para cima). Peças: { de, para, area, offDe, offPara } — offDe/offPara: área já
  // tirada da barra de origem / já colocada na de destino antes desta peça.
  function pecasNivelar(h, w, m) {
    const exc = [], def = [];
    h.forEach((v, i) => {
      if (w[i] <= 0) return;
      if (v > m) exc.push({ i, a: (v - m) * w[i] });
      else if (v < m) def.push({ i, a: (m - v) * w[i] });
    });
    const pecas = [];
    let e = 0, d = 0, usadoE = 0, usadoD = 0;
    const tol = 1e-9 * Math.max(1, ...exc.map(x => x.a), ...def.map(x => x.a));
    while (e < exc.length && d < def.length) {
      const ce = exc[e], cd = def[d];
      const a = Math.min(ce.a - usadoE, cd.a - usadoD);
      if (a > tol) pecas.push({ de: ce.i, para: cd.i, area: a, offDe: usadoE, offPara: usadoD });
      usadoE += a; usadoD += a;
      if (ce.a - usadoE <= tol) { e++; usadoE = 0; }
      if (cd.a - usadoD <= tol) { d++; usadoD = 0; }
    }
    return pecas;
  }

  // ---------- textos das medidas ----------
  function listaE(t) { return t.length <= 1 ? t.join('') : t.slice(0, -1).join(', ') + ' e ' + t[t.length - 1]; }
  function vezes(c) { return c === 1n ? '1 vez' : fmtBig(c) + ' vezes'; }
  const NOME_MODAS = { 2: 'Duas modas', 3: 'Três modas', 4: 'Quatro modas', 5: 'Cinco modas', 6: 'Seis modas' };
  // Frase da moda: rotulo(c) dá o texto de cada valor (número ou categoria).
  function textoModa(mo, rotulo) {
    if (!mo) return 'Sem moda: com pesos decimais, a tabela não diz quantas vezes cada valor aparece.';
    const nomes = mo.modais.map(rotulo);
    switch (mo.tipo) {
      case 'iguais': return `Moda = ${nomes[0]}: todos os valores são iguais (aparece ${vezes(mo.freq)}).`;
      case 'unica': return `Moda = ${nomes[0]} (aparece ${vezes(mo.freq)}).`;
      case 'nenhuma': return 'Não há moda: nenhum valor se repete.';
      case 'amodal': return `Não há moda: todos os valores aparecem o mesmo número de vezes (${vezes(mo.freq)}).`;
      default: return `${NOME_MODAS[mo.modais.length] || mo.modais.length + ' modas'} (${mo.tipo === 'bimodal' ? 'bimodal' : 'multimodal'}): ${listaE(nomes)}, cada uma aparece ${vezes(mo.freq)}.`;
    }
  }
  function modaCurta(mo, rotulo) {
    if (!mo) return '—';
    if (!mo.modais.length) return 'não há';
    return listaE(mo.modais.map(rotulo));
  }
  function ordinal(p) { return fmtBig(p) + 'º'; }
  // ======== FUNÇÕES PURAS — fim ========

  // ================= Estado =================
  // Exemplos prontos (contextos do dia a dia; números diferentes dos da lista 9P1, para a lista
  // continuar sendo treino). Valores como o professor digitaria.
  const EXEMPLOS = {
    cajus: { titulo: 'Cajus colhidos por dia', modo: 'lista', valores: [4, 7, 7, 8, 9, 5, 7] },
    notas: { titulo: 'Notas nas 4 provas', modo: 'lista', valores: [5, 9, 6, 8] },
    idades: { titulo: 'Idades do time de futsal (anos)', modo: 'lista', valores: [12, 14, 11, 13, 16, 12] },
    salarios: { titulo: 'Salários numa bodega (R$)', modo: 'lista', valores: [1400, 1400, 1400, 1400, 1400, 9000] },
    temperaturas: { titulo: 'Temperatura máxima da semana (°C)', modo: 'lista', valores: [31, 33, 32, 33, 30, 31, 34] },
    frio: { titulo: 'Temperatura de madrugada no Sul (°C)', modo: 'lista', valores: [-2, 1, 3, -1, -1, 2, -4] },
    meloes: { titulo: 'Peso dos melões (kg)', modo: 'lista', valores: [1.8, 2.4, 2.1, 3, 2.4] },
    ponderada: { titulo: 'Nota com pesos: prova (peso 3) e trabalho (peso 2)', modo: 'tabela', linhas: [[5, 3], [10, 2]] },
    gols: { titulo: 'Gols por jogo (número de jogos)', modo: 'tabela', linhas: [[0, 3], [1, 4], [2, 2], [3, 1]] },
    picole: { titulo: 'Sabor de picolé preferido (votos)', modo: 'tabela', linhas: [['Coco', 9], ['Cajá', 14], ['Goiaba', 6], ['Manga', 10]] },
  };
  const state = {
    tab: 'mmm',
    mmm: {
      modo: 'lista',
      valores: [],          // lista: valores válidos (BigInt, décimos de milésimo)
      linhasTxt: [],        // tabela: o que está escrito em cada caixa { v, w }
      tabela: [],           // tabela: última tabela válida [{ s (BigInt|null), rot, w (BigInt) }]
      categorico: false,    // tabela com palavras (sabores, tamanhos…) no lugar dos valores
      titulo: '',
      rev: { media: false, mediana: false, moda: false },
      nivelado: false, ordenado: false,
      verResposta: false,   // valor discrepante: a resposta de "qual representa melhor?" aberta
      meta: null,           // "que valor falta?": último valor calculado (BigInt)
      anim: null,
      chaveQuadro: '',
      versao: 0, cache: null,
    },
  };
  function mmmSt() { return state.mmm; }
  function rnd() { return (window.__dadosRandom || Math.random)(); } // os testes injetam um sorteio com semente

  // Os dados como itens { s, w } (lista: w = 1) e as medidas, recalculados só quando os dados mudam.
  function dados() {
    const st = mmmSt();
    if (st.cache && st.cache.versao === st.versao) return st.cache;
    const D = { versao: st.versao, modo: st.modo, categorico: st.modo === 'tabela' && st.categorico };
    if (st.modo === 'lista') D.itens = st.valores.map(s => ({ s, w: ESC }));
    else D.itens = st.tabela.map(r => ({ s: r.s, rot: r.rot, w: r.w }));
    D.N = somaPesos(D.itens);                 // em décimos de milésimo
    D.inteiros = pesosInteiros(D.itens);
    D.valInteiros = D.categorico || D.itens.every(it => it.s % ESC === 0n);
    D.sep = D.valInteiros ? ', ' : '; '; // com decimais, a lista se separa com ";" (a vírgula é a dos decimais)
    D.txtMedia = f => medidaMedia(f, D.valInteiros && D.inteiros);
    if (D.categorico) {
      D.media = null; D.mediana = null;
      D.moda = modaDeContagens(D.itens.map((it, i) => ({ chave: it.rot, rot: it.rot, cont: it.w / ESC, idx: [i] })));
      D.alturas = D.itens.map(it => numEsc(it.w)); // categorias: a altura é a frequência
    } else {
      D.media = mediaItens(D.itens);
      D.mediana = medianaItens(D.itens);
      D.moda = modaItens(D.itens);
      D.alturas = D.itens.map(it => numEsc(it.s));
      D.discrep = discrepantes(D.itens, D.media, D.mediana);
    }
    D.larguras = D.itens.map(it => (D.modo === 'tabela' && !D.categorico ? numEsc(it.w) : (it.w > 0n ? 1 : 0)));
    D.ordemCrescente = D.categorico ? null : ordemCrescente(D.itens);
    D.teto = D.modo === 'lista' && D.itens.length > TETO_BARRAS;
    D.semPesoNoDesenho = D.itens.every(it => it.w === 0n);
    st.cache = D;
    return D;
  }
  function mudouDados() { const st = mmmSt(); st.versao++; st.nivelado = false; st.meta = null; st.verResposta = false; terminarAnimacao(); }
  function rotuloItem(c) { return c.rot !== undefined ? c.rot : fmtEsc(c.s); }

  // ================= Cena: gráfico de colunas =================
  const CW = 10, CH = 6, PROF = 0.6, Z_FRENTE = PROF / 2 + 0.03;
  const COR = { barra: 0x4fc3f7, peca: 0xffa94d, media: 0xffc72c, mediana: 0x3ecf8e, moda: 0xff8fa3, repetido: 0xb9a8ff, eixo: 0xfdf9f1, grade: 0x8fa8d6 };
  const CSS = { media: '#ffc72c', mediana: '#3ecf8e', moda: '#ff8fa3', peca: '#ffa94d' };
  const DIR_3D = new THREE.Vector3(0.45, 0.55, 1);
  function escRot() { return telaEstreita.matches ? 1.45 : 1.15; }
  let mmmRefs = null; // malhas que a animação mexe

  // Ordem em que as barras aparecem (da esquerda para a direita); itens de frequência 0 não aparecem.
  function ordemExibida(D, ordenado) {
    const base = ordenado && D.ordemCrescente ? D.ordemCrescente : D.itens.map((_, i) => i);
    return base.filter(i => D.itens[i].w > 0n);
  }
  // Centro, largura da faixa e largura desenhada de cada barra: na lista todas iguais; na tabela, a
  // largura do bloco é proporcional à frequência (peso), para a área contar valor × peso.
  function layout(D, ordem) {
    const tot = ordem.reduce((t, i) => t + D.larguras[i], 0) || 1;
    const L = {};
    let x = -CW / 2;
    ordem.forEach(i => {
      const slot = CW * D.larguras[i] / tot;
      const larg = D.modo === 'tabela' && !D.categorico ? Math.max(0.04, slot - Math.min(0.2, slot * 0.12)) : slot * 0.72;
      L[i] = { x: x + slot / 2, slot, larg };
      x += slot;
    });
    return L;
  }
  function eixoDe(D) {
    const vis = D.itens.map((_, i) => i).filter(i => D.itens[i].w > 0n).map(i => D.alturas[i]);
    const ex = escalaEixo(Math.min(...vis), Math.max(...vis));
    ex.k = CH / (ex.fim - ex.ini);
    ex.y = v => (v - ex.ini) * ex.k;
    return ex;
  }
  function barra(g, x, yA, yB, larg, cor, semFio) { // caixa de yA a yB (mundo); semFio: altura exata, mesmo se ~0
    const h = Math.abs(yB - yA), alt = Math.max(h, semFio ? 1e-4 : 0.035);
    const m = new THREE.Mesh(geoCubo(), matCor(cor));
    m.scale.set(larg, alt, PROF);
    m.position.set(x, h >= alt ? (yA + yB) / 2 : Math.min(yA, yB) + alt / 2, 0); // altura 0: um fio em cima da linha
    g.add(m);
    return m;
  }
  // Linha tracejada horizontal (média, mediana) na frente das barras.
  function tracejada(g, x0, x1, y, cor) {
    const tr = 0.3, vao = 0.16, mat = matBasico(cor);
    for (let x = x0; x < x1 - 1e-6; x += tr + vao) {
      const w = Math.min(tr, x1 - x);
      const m = new THREE.Mesh(geoCubo(), mat);
      m.scale.set(w, 0.06, 0.02);
      m.position.set(x + w / 2, y, Z_FRENTE + 0.02);
      m.userData.linha = true;
      g.add(m);
    }
  }
  function rotuloValor(texto, op, largMax, minimo) {
    return rotuloQueCabe(texto, Object.assign({ fontSize: 40, bold: true, scale: escRot() }, op), largMax, minimo);
  }

  function buildMmm() {
    const g = new THREE.Group();
    const st = mmmSt(), D = dados();
    mmmRefs = null;
    if (D.teto) {
      const lin = linhasSoTexto(D);
      avisoNaCena(g, lin);
      enquadrar(caixaAvisoNaCena(lin), 'aviso|' + lin.join('|'));
      atualizarTextosMmm();
      return g;
    }
    const ex = eixoDe(D), y = ex.y, y0 = y(0);
    const anim = st.anim;
    const nivelado = st.nivelado && !D.categorico;
    const ordemAtual = ordemExibida(D, st.ordenado && !D.categorico);
    const L = layout(D, ordemAtual);
    const xE = -CW / 2 - 0.15, xD = CW / 2 + 0.15;

    // grade, eixo vertical com os números e a linha do zero (mais forte)
    const grade = [];
    let largEixo = 0;
    for (let k = 0; k <= ex.marcas; k++) {
      const v = ex.ini + k * ex.passo, yy = y(v);
      if (Math.abs(v) > 1e-9 * ex.passo) grade.push(xE, yy, -PROF / 2, xD, yy, -PROF / 2);
      const t = Lab.fmtE(v, ex.casas);
      const lbl = makeTextSprite(t, { color: '#cfd9ee', bg: 'rgba(10,28,58,0)', fontSize: 34, bold: true, scale: escRot() * 0.95 });
      lbl.position.set(xE - 0.12 - lbl.scale.x / 2, yy, 0);
      lbl.userData.marcaEixo = v;
      g.add(lbl);
      largEixo = Math.max(largEixo, lbl.scale.x);
    }
    linhas(g, grade, COR.grade, 0.22);
    linhas(g, [xE, y(ex.ini), -PROF / 2, xE, y(ex.fim), -PROF / 2], COR.eixo, 0.6);
    const zero = new THREE.Mesh(geoCubo(), matBasico(COR.eixo));
    zero.scale.set(xD - xE, 0.05, PROF + 0.04);
    zero.position.set((xE + xD) / 2, y0, 0);
    zero.userData.zero = true;
    g.add(zero);
    if (D.categorico) {
      const cap = makeTextSprite('frequência', { color: '#cfd9ee', bg: 'rgba(10,28,58,0)', fontSize: 30, bold: true, scale: escRot() * 0.9 });
      cap.position.set(xE + cap.scale.x / 2 - 0.1, y(ex.fim) + 0.5, 0);
      g.add(cap);
    }

    const med = !D.categorico && D.media ? fracNum(D.media) : null;
    const medi = !D.categorico && D.mediana ? fracNum(D.mediana.f) : null;
    const semNeg = D.alturas.every(v => v >= 0) && (med === null || med >= 0);
    const modais = new Set(), repetidos = new Set();
    if (st.rev.moda && D.moda) {
      D.moda.modais.forEach(c => c.idx.forEach(i => modais.add(i)));
      D.moda.repetidos.forEach(c => c.idx.forEach(i => repetidos.add(i)));
    }
    const doMeio = new Set(st.rev.mediana && D.mediana ? D.mediana.idx : []);
    const fora = new Set(st.rev.media && D.discrep ? D.discrep.idx : []);
    const rBase = escRot();
    const yBaixo = y(ex.ini) - 0.45;   // 1ª linha de rótulos embaixo do gráfico
    const yBaixo2 = yBaixo - 0.5;      // 2ª linha (tabela: posições)

    mmmRefs = { grupos: {}, barras: {}, pecas: [], L, ex };
    const animNivelar = anim && (anim.tipo === 'nivelar');
    ordemAtual.forEach((i, pos) => {
      const it = D.itens[i], v = D.alturas[i], Li = L[i];
      const gi = new THREE.Group();
      gi.position.x = Li.x;
      gi.userData.item = i;
      g.add(gi);
      mmmRefs.grupos[i] = gi;
      let cor = COR.barra;
      if (!nivelado && !animNivelar) {
        if (doMeio.has(i)) cor = COR.mediana;
        else if (modais.has(i)) cor = COR.moda;
        else if (repetidos.has(i)) cor = COR.repetido;
      }
      let topo = y(v);
      if (animNivelar) {
        // durante o "corta e completa": a base fica parada, as peças voam (animarMmm mexe nelas)
        if (anim.pecas) {
          const b = barra(gi, 0, y0, y(Math.min(v, med)), Li.larg, COR.barra);
          b.userData.barra = i; b.userData.parte = 'base';
          mmmRefs.barras[i] = b;
        } else {
          const b = barra(gi, 0, y0, y(v), Li.larg, COR.barra);
          b.userData.barra = i; b.userData.parte = 'inteira';
          mmmRefs.barras[i] = b;
        }
      } else if (nivelado) {
        topo = y(med);
        if (semNeg && v < med) {
          const b = barra(gi, 0, y0, y(v), Li.larg, COR.barra, true);
          b.userData.barra = i; b.userData.parte = 'base';
          const r = barra(gi, 0, y(v), y(med), Li.larg, COR.peca, true);
          r.userData.barra = i; r.userData.parte = 'recebida';
        } else {
          const b = barra(gi, 0, y0, y(med), Li.larg, COR.barra);
          b.userData.barra = i; b.userData.parte = 'base';
        }
      } else {
        const b = barra(gi, 0, y0, y(v), Li.larg, cor);
        b.userData.barra = i; b.userData.parte = 'inteira'; b.userData.valor = v;
        mmmRefs.barras[i] = b;
      }
      // risquinhos de 1 em 1 dentro do bloco (tabela com frequências inteiras e poucas unidades)
      if (D.modo === 'tabela' && !D.categorico && D.inteiros && D.N / ESC <= BigInt(TETO_UNIDADES) && !animNivelar) {
        const u = Number(it.w / ESC), risco = [];
        for (let k = 1; k < u; k++) { const xr = -Li.slot / 2 + k * Li.slot / u; if (Math.abs(xr) < Li.larg / 2) risco.push(xr, y0, Z_FRENTE, xr, topo, Z_FRENTE); }
        linhas(gi, risco, 0x0a1c3a, 0.55);
      }
      // número de cada barra: em cima (embaixo, se for negativo); nivelada, o valor antigo vai para baixo do eixo
      const txtValor = D.categorico ? fmtBig(it.w / ESC) : fmtEsc(it.s);
      if (!animNivelar) {
        if (!nivelado) {
          const lbl = rotuloValor(txtValor, { color: '#ffffff', bg: 'rgba(10,28,58,0.82)' }, Li.slot * 0.96, 0.55);
          if (lbl) { lbl.position.set(0, v >= 0 ? topo + 0.3 : topo - 0.3, Z_FRENTE + 0.1); lbl.userData.valorBarra = i; gi.add(lbl); }
        } else {
          const lbl = rotuloValor('era ' + txtValor, { color: '#cfd9ee', bg: 'rgba(10,28,58,0.82)', scale: rBase * 0.85 }, Li.slot * 0.96, 0.5)
            || rotuloValor(txtValor, { color: '#cfd9ee', bg: 'rgba(10,28,58,0.82)', scale: rBase * 0.85 }, Li.slot * 0.96, 0.5);
          if (lbl) { lbl.position.set(0, yBaixo, Z_FRENTE); gi.add(lbl); }
        }
      }
      // embaixo: categoria, "× peso" (tabela) e a posição na fila (ordenado)
      if (D.categorico) {
        const lbl = rotuloValor(it.rot, { color: '#ffffff', bg: 'rgba(22,58,114,0.9)' }, Li.slot * 0.98, 0.4);
        if (lbl) { lbl.position.set(0, yBaixo, Z_FRENTE); lbl.userData.categoria = it.rot; gi.add(lbl); }
      } else if (D.modo === 'tabela' && !nivelado) {
        const lbl = rotuloValor('× ' + fmtEsc(it.w), { color: '#cfd9ee', bg: 'rgba(10,28,58,0.82)', scale: rBase * 0.85 }, Li.slot * 0.98, 0.45);
        if (lbl) { lbl.position.set(0, yBaixo, Z_FRENTE); lbl.userData.peso = i; gi.add(lbl); }
      }
      if (st.ordenado && !nivelado && !D.categorico && D.mediana && !animNivelar) {
        let txt;
        if (D.modo === 'lista') txt = ordinal(BigInt(pos + 1));
        else {
          let antes = 0n; for (let q = 0; q < pos; q++) antes += D.itens[ordemAtual[q]].w / ESC;
          const u = it.w / ESC;
          txt = u === 1n ? ordinal(antes + 1n) : ordinal(antes + 1n) + ' a ' + ordinal(antes + u);
        }
        const meio = doMeio.has(i);
        const lbl = rotuloValor(txt, { color: meio ? '#06281a' : '#cfd9ee', bg: meio ? 'rgba(62,207,142,0.95)' : 'rgba(10,28,58,0.82)', scale: rBase * 0.85 }, meio ? null : Li.slot * 0.98, 0.5);
        if (lbl) { lbl.position.set(0, D.modo === 'lista' ? yBaixo : yBaixo2, Z_FRENTE); lbl.userData.posicao = txt; gi.add(lbl); }
      }
      // marcas: moda e valor discrepante
      if (!nivelado && !animNivelar && modais.has(i)) {
        const lbl = rotuloValor('moda', { color: '#3a0a14', bg: 'rgba(255,143,163,0.97)', scale: rBase * 0.85 }, Li.slot * 1.1, 0.5);
        if (lbl) { lbl.position.set(0, v >= 0 ? topo + 0.78 : topo - 0.78, Z_FRENTE + 0.1); lbl.userData.moda = i; gi.add(lbl); }
      }
      if (!nivelado && !animNivelar && fora.has(i)) {
        const lbl = rotuloValor('⚠ discrepante', { color: '#3a2900', bg: 'rgba(255,217,61,0.97)', scale: rBase * 0.8 }, 2.4, 0.4);
        if (lbl) { lbl.position.set(0, v >= 0 ? topo + (modais.has(i) ? 1.24 : 0.78) : topo - 0.78, Z_FRENTE + 0.1); lbl.userData.discrepante = i; gi.add(lbl); }
      }
    });

    // peças do "corta e completa" (só durante a animação de nivelar)
    if (animNivelar && anim.pecas) {
      anim.pecas.forEach((p, q) => {
        const m = new THREE.Mesh(geoCubo(), matCor(COR.peca));
        m.userData.peca = q;
        g.add(m);
        mmmRefs.pecas.push(m);
      });
    }

    // linhas da média e da mediana, com o nome à direita (rótulos afastados se ficarem perto)
    const rotLinhas = [];
    if (st.rev.media && med !== null) rotLinhas.push({ y: y(med), cor: COR.media, css: CSS.media, txt: 'média ' + igualOuAprox(D.media), quem: 'media' });
    if (st.rev.mediana && medi !== null) rotLinhas.push({ y: y(medi), cor: COR.mediana, css: CSS.mediana, txt: 'mediana ' + igualOuAprox(D.mediana.f), quem: 'mediana' });
    if (rotLinhas.length === 2 && Math.abs(rotLinhas[0].y - rotLinhas[1].y) < 0.55) {
      const cima = rotLinhas[0].y >= rotLinhas[1].y ? 0 : 1;
      rotLinhas[cima].dy = 0.28; rotLinhas[1 - cima].dy = -0.28;
    }
    rotLinhas.forEach(r => {
      tracejada(g, xE, xD, r.y, r.cor);
      const lbl = rotuloValor(r.txt, { color: '#0a1c3a', bg: r.css, scale: rBase * 0.9 }, 2.6, 0.1);
      lbl.position.set(xD + 0.15 + lbl.scale.x / 2, r.y + (r.dy || 0), Z_FRENTE);
      lbl.userData.linhaMedida = r.quem;
      g.add(lbl);
    });

    // caixa da figura (fixa para os mesmos dados: revelar uma medida não mexe na câmera)
    const embaixo = D.modo === 'tabela' && !D.categorico ? 1.5 : 1.0;
    const caixa = { x0: xE - 0.15 - largEixo - 0.2, x1: xD + 2.95, y0: y(ex.ini) - embaixo, y1: CH + (D.categorico ? 1.0 : 1.05) };
    enquadrar(caixa, [D.modo, D.categorico, ordemAtual.length, ex.ini, ex.fim, telaEstreita.matches].join('|'));
    if (anim) animarMmm(performance.now(), true);
    atualizarTextosMmm();
    return g;
  }
  // Enquadra a câmera na caixa só quando a caixa muda (não estraga o zoom que o professor escolheu).
  function enquadrar(caixa, chave, afasta3D) {
    const st = state[state.tab];
    if (st.chaveQuadro === chave) return;
    st.chaveQuadro = chave;
    vista.afasta3D = afasta3D || 1;
    const tan = tanMeioFov();
    const cx = (caixa.x0 + caixa.x1) / 2, cy = (caixa.y0 + caixa.y1) / 2;
    const hw = (caixa.x1 - caixa.x0) / 2, hh = (caixa.y1 - caixa.y0) / 2;
    const dist = Math.max(hh / tan, hw / (tan * REF_ASPECTO)) * 1.12;
    const d = DIR_3D.clone().normalize();
    posicionarCamera(cx + d.x * dist, cy + d.y * dist, d.z * dist, cx, cy, 0);
  }
  // Acima do teto de barras: as medidas escritas no lugar do desenho.
  function linhasSoTexto(D) {
    const st = mmmSt();
    return [
      `${fmtBig(BigInt(D.itens.length))} valores: o gráfico desenha até ${TETO_BARRAS} barras`,
      'média: ' + (st.rev.media ? D.txtMedia(D.media) : '? (toque em Nivelar)'),
      'mediana: ' + (st.rev.mediana ? medidaMediana(D.mediana.f) : '? (toque em Ordenar)'),
      'moda: ' + (st.rev.moda ? modaCurta(D.moda, rotuloItem) : '? (toque em Moda)'),
    ];
  }
  function avisoTeto(D) {
    return D.teto ? `A lista tem ${fmtBig(BigInt(D.itens.length))} valores: as caixas e o gráfico vão até ${TETO_BARRAS} (acima disso cada barra ficaria fina demais). As contas valem para todos os valores.` : '';
  }

  // ---------------- Animações: nivelar (corta e completa) e ordenar ----------------
  const DUR_NIVELAR = 1500, DUR_MORFAR = 700, DUR_ORDENAR = 650;
  function suave(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function animarMmm(agora, soPosicionar) {
    const st = mmmSt(), a = st.anim;
    if (!a || !mmmRefs) return;
    const p = a.dur > 0 ? Math.min(1, Math.max(0, (agora - a.t0) / a.dur)) : 1;
    const pp = a.dir > 0 ? p : 1 - p;
    const { L, ex } = mmmRefs, y = ex.y, D = dados();
    if (a.tipo === 'nivelar') {
      const m = fracNum(D.media);
      if (a.pecas) {
        const Q = a.pecas.length;
        a.pecas.forEach((pc, q) => {
          const mesh = mmmRefs.pecas[q];
          if (!mesh) return;
          const t = Math.min(1, Math.max(0, (pp - 0.12 - 0.3 * q / Math.max(1, Q - 1)) / 0.58));
          const e = suave(t);
          const wi = D.larguras[pc.de], wj = D.larguras[pc.para];
          const vi = D.alturas[pc.de], vj = D.alturas[pc.para];
          const hS = pc.area / wi, hD = pc.area / wj;
          const cyS = y(vi - pc.offDe / wi - hS / 2), cyD = y(vj + pc.offPara / wj + hD / 2);
          const xS = L[pc.de].x, xD = L[pc.para].x;
          const larg = L[pc.de].larg + (L[pc.para].larg - L[pc.de].larg) * e;
          const alt = (hS + (hD - hS) * e) * ex.k;
          const arco = Math.sin(Math.PI * e) * (0.6 + 0.08 * Math.abs(xD - xS));
          mesh.scale.set(larg, Math.max(alt, 0.01), PROF * 0.98);
          mesh.position.set(xS + (xD - xS) * e, cyS + (cyD - cyS) * e + arco, Math.sin(Math.PI * e) * 0.45);
        });
      } else {
        // com números negativos: as barras só mudam de altura até a média (sem peças voando)
        Object.keys(mmmRefs.barras).forEach(k => {
          const i = +k, b = mmmRefs.barras[i], v = D.alturas[i];
          const topo = y(v + (m - v) * suave(pp)), y0 = y(0);
          const h = Math.abs(topo - y0), alt = Math.max(h, 0.035);
          b.scale.y = alt;
          b.position.y = h >= 0.035 ? (topo + y0) / 2 : Math.min(topo, y0) + alt / 2;
        });
      }
    } else if (a.tipo === 'ordenar') {
      const e = suave(pp);
      Object.keys(mmmRefs.grupos).forEach(k => {
        const i = +k, gi = mmmRefs.grupos[i];
        gi.position.x = a.xDe[i] + (a.xPara[i] - a.xDe[i]) * e;
      });
    }
    if (soPosicionar) return;
    pedirRender();
    if (p >= 1) concluirAnimacao();
  }
  function concluirAnimacao() {
    const st = mmmSt(), a = st.anim;
    if (!a) return;
    st.anim = null;
    if (a.tipo === 'nivelar') st.nivelado = a.dir > 0;
    else if (a.tipo === 'ordenar') { st.ordenado = a.dir > 0; if (st.ordenado) st.rev.mediana = true; }
    rebuild();
  }
  function terminarAnimacao() { if (mmmSt().anim) concluirAnimacao(); }

  function nivelar() {
    const st = mmmSt(), D = dados();
    terminarAnimacao();
    if (D.categorico || !D.media) return;
    st.rev.media = true;
    if (D.teto) { rebuild(); return; }
    const dir = st.nivelado ? -1 : 1;
    const m = fracNum(D.media);
    const semNeg = D.alturas.every(v => v >= 0) && m >= 0;
    const pecas = semNeg ? pecasNivelar(D.alturas, D.larguras, m) : null;
    const dur = movimentoReduzido() ? 0 : (semNeg ? DUR_NIVELAR : DUR_MORFAR);
    st.nivelado = false; // durante a animação, a cena mostra as barras originais e as peças
    st.anim = { tipo: 'nivelar', t0: performance.now(), dur, dir, pecas };
    rebuild();
    if (dur === 0) concluirAnimacao();
  }
  function ordenar() {
    const st = mmmSt(), D = dados();
    terminarAnimacao();
    if (D.categorico || !D.mediana) return;
    if (D.teto) { st.rev.mediana = true; st.ordenado = !st.ordenado; rebuild(); return; }
    st.nivelado = false;
    const dir = st.ordenado ? -1 : 1;
    const Lo = layout(D, ordemExibida(D, false)), Ls = layout(D, ordemExibida(D, true));
    const xDe = {}, xPara = {};
    Object.keys(Lo).forEach(k => { xDe[k] = Lo[k].x; xPara[k] = Ls[k].x; });
    const dur = movimentoReduzido() ? 0 : DUR_ORDENAR;
    st.ordenado = false; // a cena anima a partir da ordem digitada
    st.anim = { tipo: 'ordenar', t0: performance.now(), dur, dir, xDe, xPara };
    rebuild();
    if (dur === 0) concluirAnimacao();
  }
  function mostrarModa() {
    const st = mmmSt(), D = dados();
    terminarAnimacao();
    if (!D.moda) return;
    st.rev.moda = !st.rev.moda;
    if (st.rev.moda) st.nivelado = false; // nivelado, todas as barras ficam iguais: a moda aparece nas barras originais
    rebuild();
  }
  function mostrarTudo() {
    const st = mmmSt(), D = dados();
    terminarAnimacao();
    st.rev.media = !!D.media; st.rev.mediana = !!D.mediana; st.rev.moda = !!D.moda;
    st.nivelado = false;
    if (D.mediana) st.ordenado = true;
    rebuild();
  }
  function esconderMedidas() {
    const st = mmmSt();
    terminarAnimacao();
    st.rev = { media: false, mediana: false, moda: false };
    st.nivelado = false; st.ordenado = false; st.verResposta = false;
    rebuild();
  }

  // ================= Painel: textos das medidas =================
  function escHtml(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  const LISTA_ATE = 40; // valores escritos por extenso no painel (acima, "… e mais N")
  function listaCurta(textos, sep) {
    sep = sep || ', ';
    if (textos.length <= LISTA_ATE) return textos.join(sep);
    return textos.slice(0, LISTA_ATE).join(sep) + ` … e mais ${fmtBig(BigInt(textos.length - LISTA_ATE))}`;
  }
  function parEsc(s) { const t = fmtEsc(s); return s < 0n ? '(' + t + ')' : t; }
  function textoContaMedia(D) {
    const it = D.itens.filter(x => x.w > 0n);
    const somaF = fracao(D.itens.reduce((t, x) => t + x.s * x.w, 0n), ESC * ESC);
    const soma = somaF.d === 1n ? fmtBig(somaF.n) : decimalDe(somaF).txt;
    const pesoT = fmtEsc(D.N);
    if (D.modo === 'lista') {
      const conta = it.length <= 12 ? '(' + it.map(x => parEsc(x.s)).join(' + ') + ')' : `soma dos ${fmtBig(BigInt(it.length))} valores`;
      return `<b>Média</b> = ${conta} ÷ ${fmtBig(BigInt(it.length))} = ${soma} ÷ ${fmtBig(BigInt(it.length))} = ${D.txtMedia(D.media)}`;
    }
    const conta = it.length <= 8 ? '(' + it.map(x => parEsc(x.s) + ' × ' + fmtEsc(x.w)).join(' + ') + ') ÷ (' + it.map(x => fmtEsc(x.w)).join(' + ') + ')' : 'Σ(valor × peso) ÷ Σpeso';
    return `<b>Média ponderada</b> = ${conta} = ${soma} ÷ ${pesoT} = ${D.txtMedia(D.media)}`;
  }
  function textoContaMediana(D) {
    const md = D.mediana, N = md.N;
    const fem = p => fmtBig(p) + 'ª';
    const qual = md.posicoes.length === 1 ? `o ${ordinal(md.posicoes[0])} de ${fmtBig(N)}` : `o ${ordinal(md.posicoes[0])} e o ${ordinal(md.posicoes[1])} de ${fmtBig(N)}`;
    const valores = md.idx.map(i => D.itens[i].s);
    const res = valores.length === 1 ? medidaMediana(md.f) : `(${fmtEsc(valores[0])} + ${parEsc(valores[1])}) ÷ 2 = ${medidaMediana(md.f)}`;
    if (D.modo === 'lista') {
      const ord = md.ordem.map(i => fmtEsc(D.itens[i].s));
      const p = md.posicoes.map(x => Number(x) - 1);
      let txt;
      if (ord.length <= LISTA_ATE) txt = ord.map((t, k) => p.includes(k) ? `<span class="meio">${t}</span>` : t).join(D.sep);
      else txt = listaCurta(ord, D.sep);
      return `<b>Em ordem:</b> ${txt} → <b>mediana</b> = ${res} (${qual}).`;
    }
    const pos = md.posicoes.length === 1 ? `a posição ${fem(md.posicoes[0])}` : `as posições ${fem(md.posicoes[0])} e ${fem(md.posicoes[1])}`;
    return `<b>Em ordem</b> (cada valor repetido pela frequência), ${pos} de ${fmtBig(N)} caem em ${listaE(valores.map(v => `<span class="meio">${fmtEsc(v)}</span>`))} → <b>mediana</b> = ${res}.`;
  }
  function textoContaModa(D) {
    const c = D.moda.contagens.map(x => {
      const t = escHtml(rotuloItem(x)) + ' (' + fmtBig(x.cont) + ')';
      return D.moda.modais.includes(x) ? `<span class="modal">${t}</span>` : t;
    });
    return `<b>Quantas vezes cada um aparece:</b> ${listaCurta(c, D.sep)} → ${escHtml(textoModa(D.moda, rotuloItem))}`;
  }
  function textoDiscrepante(D) {
    const st = mmmSt(), d = D.discrep;
    const vals = [...new Set(d.idx.map(i => fmtEsc(D.itens[i].s)))];
    const maisDeUm = vals.length > 1;
    let html = `<b>${maisDeUm ? 'Valores muito diferentes' : 'Valor muito diferente'} dos outros:</b> ${listaE(vals)}. ${maisDeUm ? 'Eles puxam' : 'Ele puxa'} a média para ${d.paraCima ? 'cima' : 'baixo'}.<br>Qual medida representa melhor o valor típico desses dados?`;
    const tudo = st.rev.media && st.rev.mediana && st.rev.moda;
    if (st.verResposta || tudo) {
      const m = fracNum(D.media);
      let lado = 0n;
      D.itens.forEach(it => { const v = numEsc(it.s); if (d.paraCima ? v > m : v < m) lado += it.w / ESC; });
      const mo = D.moda && D.moda.modais.length === 1 && fracIgual(fracao(D.moda.modais[0].s, ESC), D.mediana.f) ? ` A moda (${fmtEsc(D.moda.modais[0].s)}) também representa bem.` : '';
      html += `<div class="resposta">A <b>mediana</b> (${medidaCurta(D.mediana.f)}): ela não se deixa levar pelo valor extremo. A média (${medidaCurta(D.media)}) fica longe da maioria: só ${fmtBig(lado)} de ${fmtBig(D.N / ESC)} valores ${lado === 1n ? 'fica' : 'ficam'} ${d.paraCima ? 'acima' : 'abaixo'} dela.${mo}</div>`;
    } else html += '<button class="ctrl-btn" id="mmmRespostaBtn">Ver a resposta</button>';
    return html;
  }
  function resumoMedidas(D) {
    const st = mmmSt(), partes = [];
    if (st.rev.media && D.media) partes.push('média ' + igualOuAprox(D.media));
    if (st.rev.mediana && D.mediana) partes.push('mediana ' + igualOuAprox(D.mediana.f));
    if (st.rev.moda && D.moda) partes.push('moda: ' + modaCurta(D.moda, rotuloItem));
    return partes.join(' · ');
  }
  function atualizarTextosMmm() {
    const st = mmmSt(), D = dados(), d = document;
    const nTxt = D.inteiros ? fmtBig(D.N / ESC) : 'peso total ' + fmtEsc(D.N);
    d.getElementById('mmmStatN').textContent = nTxt;
    const pinta = (id, revelado, txt, semTxt) => {
      const el = d.getElementById(id);
      el.textContent = revelado ? txt : semTxt;
      el.classList.toggle('oculto', !revelado);
    };
    if (D.categorico) {
      pinta('mmmStatMedia', true, '— (categorias)', '');
      pinta('mmmStatMediana', true, '— (categorias)', '');
    } else {
      pinta('mmmStatMedia', st.rev.media, D.txtMedia(D.media), '? (Nivelar)');
      pinta('mmmStatMediana', st.rev.mediana && !!D.mediana, D.mediana ? medidaMediana(D.mediana.f) : '—', D.mediana ? '? (Ordenar)' : '— (pesos decimais)');
    }
    pinta('mmmStatModa', st.rev.moda && !!D.moda, D.moda ? modaCurta(D.moda, rotuloItem) : '—', D.moda ? '? (Moda)' : '— (pesos decimais)');
    // contas
    const lin = [];
    if (D.modo === 'lista') lin.push('<b>Valores:</b> ' + listaCurta(D.itens.map(x => fmtEsc(x.s)), D.sep));
    else lin.push('<b>Tabela:</b> ' + listaCurta(D.itens.map(x => (D.categorico ? escHtml(x.rot) : fmtEsc(x.s)) + ' (× ' + fmtEsc(x.w) + ')'), '; '));
    if (D.categorico) lin.push('Com categorias (palavras) não há média nem mediana: dá para somar votos, mas não sabores. Só a moda faz sentido.');
    if (st.rev.media && D.media) lin.push(textoContaMedia(D));
    if (st.rev.media && D.media && st.nivelado) {
      const semNeg = D.alturas.every(v => v >= 0) && fracNum(D.media) >= 0;
      lin.push('Nivelado: o que passava da média completou o que faltava' + (semNeg ? ' (em laranja)' : '') + '. A soma não muda: ' + (D.modo === 'lista' ? 'média × quantidade = soma.' : 'média × peso total = soma de valor × peso.'));
    }
    if (st.rev.mediana && D.mediana) lin.push(textoContaMediana(D));
    if (st.rev.moda && D.moda) lin.push(textoContaModa(D));
    if (!st.rev.media && !st.rev.mediana && !st.rev.moda) lin.push('Peça à turma uma previsão; depois toque em <b>Nivelar</b>, <b>Ordenar</b> ou <b>Moda</b>.');
    d.getElementById('mmmFormulaBox').innerHTML = lin.map(t => `<div class="linha">${t}</div>`).join('');
    const box = d.getElementById('mmmDiscrepante');
    if (D.discrep) {
      box.classList.remove('hidden');
      box.innerHTML = textoDiscrepante(D);
      const b = d.getElementById('mmmRespostaBtn');
      if (b) b.addEventListener('click', () => { mmmSt().verResposta = true; atualizarTextosMmm(); });
    } else { box.classList.add('hidden'); box.innerHTML = ''; }
    // botões
    const bN = d.getElementById('mmmNivelarBtn'), bO = d.getElementById('mmmOrdenarBtn'), bM = d.getElementById('mmmModaBtn');
    const nivel = st.anim && st.anim.tipo === 'nivelar' ? st.anim.dir > 0 : st.nivelado;
    const ord = st.anim && st.anim.tipo === 'ordenar' ? st.anim.dir > 0 : st.ordenado;
    bN.textContent = nivel ? '⚖ Desfazer nivelar' : '⚖ Nivelar (média)';
    bO.textContent = ord ? '↕ Voltar à ordem digitada' : '↕ Ordenar (mediana)';
    bM.textContent = st.rev.moda ? '★ Apagar a moda' : '★ Moda';
    bN.setAttribute('aria-pressed', nivel ? 'true' : 'false'); bN.classList.toggle('active', nivel);
    bO.setAttribute('aria-pressed', ord ? 'true' : 'false'); bO.classList.toggle('active', ord);
    bM.setAttribute('aria-pressed', st.rev.moda ? 'true' : 'false'); bM.classList.toggle('active', st.rev.moda);
    bN.disabled = D.categorico || !D.media;
    bO.disabled = D.categorico || !D.mediana;
    bM.disabled = !D.moda;
    let info = '';
    if (D.categorico) info = 'Com categorias, Nivelar e Ordenar ficam desligados: não existe “média de sabores”. Toque em Moda.';
    else if (!D.inteiros) info = 'Com pesos decimais (ex.: 0,4 e 0,6) dá para calcular a média ponderada; mediana e moda precisam de frequências inteiras (quantas vezes cada valor aparece).';
    d.getElementById('mmmMostrarAviso').textContent = info;
    // pílula do topo: título e o que já foi revelado
    const titulo = st.titulo || 'Seus dados';
    const resumo = resumoMedidas(D);
    updateShapeNameBanner(titulo + (resumo ? ' — ' + resumo : ''));
    d.getElementById('mmmMetaGrupo').classList.toggle('hidden', st.modo !== 'lista');
  }

  // ================= Painel: caixas dos valores e da tabela =================
  function renderValores() {
    const st = mmmSt(), box = document.getElementById('mmmValores');
    const aviso = document.getElementById('mmmValoresAviso');
    if (st.valores.length > TETO_CAIXAS) {
      box.innerHTML = '';
      aviso.textContent = avisoTeto(dados()) + ' Para mudar a lista, use “Digitar a lista toda”.';
      aviso.classList.remove('aviso-erro');
      return;
    }
    const so1 = st.valores.length <= 1;
    box.innerHTML = st.valores.map((s, i) => `<div class="mmm-caixa"><input type="text" class="campo mmm-valor" inputmode="decimal" autocomplete="off" data-i="${i}" value="${fmtEsc(s)}" aria-label="Valor ${i + 1}"><button class="mmm-tirar" data-i="${i}" aria-label="Tirar o valor ${i + 1}" title="Tirar este valor"${so1 ? ' disabled' : ''}>×</button></div>`).join('');
    const inputs = box.querySelectorAll('.mmm-valor');
    inputs.forEach(inp => {
      const aplicar = (final) => {
        const i = parseInt(inp.dataset.i, 10), r = validarValor(inp.value);
        if (r.erro) { if (final) { marcar(inp, r.erro); mostrarAvisos(aviso, inputs, ''); } return; }
        marcar(inp, '');
        if (final) inp.value = fmtEsc(r.s);
        const s2 = mmmSt();
        if (s2.valores[i] !== r.s) { s2.valores[i] = r.s; mudouDados(); limparExemplo(); rebuildNoQuadro(); }
        mostrarAvisos(aviso, inputs, '');
      };
      inp.addEventListener('input', () => aplicar(false));
      inp.addEventListener('change', () => aplicar(true));
    });
    box.querySelectorAll('.mmm-tirar').forEach(b => b.addEventListener('click', () => {
      const s2 = mmmSt();
      if (s2.valores.length <= 1) return;
      s2.valores.splice(parseInt(b.dataset.i, 10), 1);
      mudouDados(); limparExemplo(); renderValores(); rebuild();
    }));
    mostrarAvisos(aviso, inputs, '');
  }
  function novoValor() {
    const st = mmmSt(), inp = document.getElementById('mmmNovoInput'), aviso = document.getElementById('mmmNovoAviso');
    const r = validarValor(inp.value);
    if (r.erro) { marcarCampo(inp, aviso, r.erro); return; }
    if (st.valores.length >= TETO_VALORES) { marcarCampo(inp, aviso, `A lista já tem ${fmtBig(BigInt(TETO_VALORES))} valores: é o máximo.`); return; }
    marcarCampo(inp, aviso, '');
    st.valores.push(r.s);
    inp.value = '';
    mudouDados(); limparExemplo(); renderValores(); rebuild();
  }
  function usarLista() {
    const inp = document.getElementById('mmmListaInput'), aviso = document.getElementById('mmmListaAviso');
    const r = lerLista(inp.value);
    let erro = '';
    if (r.ruins.length) {
      const mostra = r.ruins.slice(0, 5).join('  ') + (r.ruins.length > 5 ? ' …' : '');
      erro = r.erroCasas ? `Use no máximo 4 casas decimais: ${mostra}` : r.erroGrande ? `Use números de até 12 algarismos antes da vírgula: ${mostra}`
        : `Não entendi: ${mostra}. Separe os valores com ponto e vírgula (;) ou espaço; a vírgula é só a dos decimais (6,5).`;
    } else if (!r.valores.length) erro = 'Digite pelo menos um valor.';
    else if (r.valores.length > TETO_VALORES) erro = `Use até ${fmtBig(BigInt(TETO_VALORES))} valores.`;
    if (erro) { marcarCampo(inp, aviso, erro); return; }
    carregarLista(r.valores, null);
    marcarCampo(inp, aviso, '', `Lista com ${fmtBig(BigInt(r.valores.length))} ${r.valores.length === 1 ? 'valor' : 'valores'}.`);
  }
  function sortearLista() {
    const n = 5 + Math.floor(rnd() * 5), v = [];
    for (let k = 0; k < n; k++) v.push(BigInt(1 + Math.floor(rnd() * 10)) * ESC);
    carregarLista(v, 'Valores sorteados');
  }

  // Tabela: cada caixa valida ao digitar; a tabela só vale quando TODAS as caixas servem.
  function validarTabela(linhasTxt) {
    const erros = linhasTxt.map(() => ({ v: '', w: '' }));
    const brutos = linhasTxt.map(l => {
      const t = String(l.v == null ? '' : l.v).trim();
      const js = numeroBR(t);
      return { t, js };
    });
    const categ = brutos.some(b => b.t !== '' && b.js === null);
    const linhas = [];
    brutos.forEach((b, i) => {
      const lw = validarPeso(linhasTxt[i].w);
      if (lw.erro) erros[i].w = lw.erro;
      if (b.t === '') { erros[i].v = 'Digite o valor (ou o nome da categoria).'; return; }
      if (categ) {
        if (b.t.length > MAX_ROTULO) erros[i].v = `Use um nome curto (até ${MAX_ROTULO} letras).`;
        if (!lw.erro && lw.s % ESC !== 0n) erros[i].w = 'Com categorias, a frequência conta quantas vezes: use um número inteiro.';
        linhas.push({ s: null, rot: b.t, w: lw.s });
      } else {
        const r = escalaDeTexto(b.js);
        if (r.erro === 'casas') erros[i].v = 'Use no máximo 4 casas decimais (ex.: 6,25).';
        else if (r.erro === 'grande') erros[i].v = 'Use números de até 12 algarismos antes da vírgula (até 999.999.999.999).';
        linhas.push({ s: r.s, rot: undefined, w: lw.s });
      }
    });
    // repetidos: junte numa linha só (a frequência é a soma)
    const vistos = new Map();
    linhas.forEach((l, i) => {
      if (erros[i].v) return;
      const k = categ ? l.rot.toLocaleLowerCase('pt-BR') : String(l.s);
      if (vistos.has(k)) erros[i].v = categ ? 'Categoria repetida: junte as duas linhas numa só (some as frequências).' : 'Valor repetido na tabela: junte as duas linhas numa só (some as frequências).';
      else vistos.set(k, i);
    });
    const ok = erros.every(e => !e.v && !e.w);
    let geral = '';
    if (ok && linhas.every(l => l.w === 0n)) geral = 'A soma das frequências não pode ser 0: pelo menos uma linha precisa de frequência maior que 0.';
    return { ok: ok && !geral, erros, geral, linhas, categ };
  }
  function renderTabela() {
    const st = mmmSt(), box = document.getElementById('mmmTabela');
    const so1 = st.linhasTxt.length <= 1;
    box.innerHTML = st.linhasTxt.map((l, i) => `<div class="mmm-linha"><input type="text" class="campo mmm-tv" autocomplete="off" data-i="${i}" value="${escHtml(l.v)}" aria-label="Valor ou categoria da linha ${i + 1}"><input type="text" class="campo mmm-tw" inputmode="decimal" autocomplete="off" data-i="${i}" value="${escHtml(l.w)}" aria-label="Frequência (peso) da linha ${i + 1}"><button class="mmm-tirar" data-i="${i}" aria-label="Tirar a linha ${i + 1}" title="Tirar esta linha"${so1 ? ' disabled' : ''}>×</button></div>`).join('');
    const tvs = box.querySelectorAll('.mmm-tv'), tws = box.querySelectorAll('.mmm-tw');
    const aplicar = (final) => {
      const s2 = mmmSt();
      tvs.forEach(inp => { s2.linhasTxt[+inp.dataset.i].v = inp.value; });
      tws.forEach(inp => { s2.linhasTxt[+inp.dataset.i].w = inp.value; });
      const r = validarTabela(s2.linhasTxt);
      tvs.forEach(inp => { const e = r.erros[+inp.dataset.i].v; if (!e) marcar(inp, ''); else if (final) marcar(inp, e); });
      tws.forEach(inp => { const e = r.erros[+inp.dataset.i].w; if (!e) marcar(inp, ''); else if (final) marcar(inp, e); });
      const aviso = document.getElementById('mmmTabelaAviso');
      mostrarAvisos(aviso, Array.from(tvs).concat(Array.from(tws)), '');
      if (r.geral && final) { aviso.textContent = '⚠ ' + r.geral; aviso.classList.add('aviso-erro'); }
      if (!r.ok) return;
      if (final) {
        tvs.forEach(inp => { const l = r.linhas[+inp.dataset.i]; inp.value = r.categ ? l.rot : fmtEsc(l.s); s2.linhasTxt[+inp.dataset.i].v = inp.value; });
        tws.forEach(inp => { inp.value = fmtEsc(r.linhas[+inp.dataset.i].w); s2.linhasTxt[+inp.dataset.i].w = inp.value; });
      }
      const nova = JSON.stringify(r.linhas.map(l => [String(l.s), l.rot, String(l.w)]));
      const velha = JSON.stringify(s2.tabela.map(l => [String(l.s), l.rot, String(l.w)]));
      if (nova !== velha || r.categ !== s2.categorico) {
        if (r.categ !== s2.categorico) { s2.rev.media = false; s2.rev.mediana = false; s2.ordenado = false; }
        s2.tabela = r.linhas; s2.categorico = r.categ;
        mudouDados(); limparExemplo(); rebuildNoQuadro();
      }
    };
    Array.from(tvs).concat(Array.from(tws)).forEach(inp => {
      inp.addEventListener('input', () => aplicar(false));
      inp.addEventListener('change', () => aplicar(true));
    });
    box.querySelectorAll('.mmm-tirar').forEach(b => b.addEventListener('click', () => {
      const s2 = mmmSt();
      if (s2.linhasTxt.length <= 1) return;
      s2.linhasTxt.splice(parseInt(b.dataset.i, 10), 1);
      renderTabela();
      aplicarTabelaDoTexto();
    }));
    document.getElementById('mmmLinhaBtn').disabled = st.linhasTxt.length >= TETO_LINHAS;
  }
  // Depois de tirar/pôr linha: se a tabela toda serve, passa a valer; senão, marca o que falta.
  function aplicarTabelaDoTexto() {
    const st = mmmSt(), r = validarTabela(st.linhasTxt);
    const box = document.getElementById('mmmTabela');
    const tvs = box.querySelectorAll('.mmm-tv'), tws = box.querySelectorAll('.mmm-tw');
    tvs.forEach(inp => marcar(inp, r.erros[+inp.dataset.i].v));
    tws.forEach(inp => marcar(inp, r.erros[+inp.dataset.i].w));
    const aviso = document.getElementById('mmmTabelaAviso');
    mostrarAvisos(aviso, Array.from(tvs).concat(Array.from(tws)), '');
    if (r.geral) { aviso.textContent = '⚠ ' + r.geral; aviso.classList.add('aviso-erro'); }
    if (r.ok) {
      if (r.categ !== st.categorico) { st.rev.media = false; st.rev.mediana = false; st.ordenado = false; }
      st.tabela = r.linhas; st.categorico = r.categ; mudouDados(); limparExemplo();
    }
    rebuild();
  }
  function novaLinha() {
    const st = mmmSt();
    const aviso = document.getElementById('mmmTabelaAviso');
    if (st.linhasTxt.length >= TETO_LINHAS) { aviso.textContent = `⚠ A tabela tem no máximo ${TETO_LINHAS} linhas.`; aviso.classList.add('aviso-erro'); return; }
    let v;
    if (st.categorico) v = 'Outro ' + (st.linhasTxt.length + 1);
    else { const max = st.tabela.reduce((m, l) => (l.s > m ? l.s : m), st.tabela.length ? st.tabela[0].s : 0n); v = fmtEsc(((max / ESC) + 1n) * ESC); }
    st.linhasTxt.push({ v, w: '1' });
    renderTabela();
    aplicarTabelaDoTexto();
  }
  function sortearTabela() {
    const vals = [];
    while (vals.length < 4) { const v = Math.floor(rnd() * 10); if (!vals.includes(v)) vals.push(v); }
    vals.sort((a, b) => a - b);
    carregarTabela(vals.map(v => [v, 1 + Math.floor(rnd() * 6)]), 'Valores sorteados');
  }

  // ---------------- Carregar dados (exemplos, sorteio, modo aula) ----------------
  function zerarMedidas() {
    const st = mmmSt();
    st.rev = { media: false, mediana: false, moda: false };
    st.nivelado = false; st.ordenado = false; st.verResposta = false; st.meta = null;
  }
  function tituloNaCaixa(t) { const st = mmmSt(); st.titulo = t || ''; document.getElementById('mmmTitulo').value = st.titulo; }
  function limparExemplo() { document.getElementById('mmmExemplo').value = ''; }
  function mostrarModoDados() {
    const st = mmmSt();
    document.querySelectorAll('.mmm-modo-btn').forEach(b => { const a = b.dataset.modo === st.modo; b.classList.toggle('active', a); b.setAttribute('aria-pressed', a ? 'true' : 'false'); });
    document.getElementById('mmmListaGrupo').classList.toggle('hidden', st.modo !== 'lista');
    document.getElementById('mmmTabelaGrupo').classList.toggle('hidden', st.modo !== 'tabela');
  }
  function limparAvisosDados() {
    ['mmmNovoInput', 'mmmListaInput', 'mmmMetaInput'].forEach(id => marcar(document.getElementById(id), ''));
    ['mmmValoresAviso', 'mmmNovoAviso', 'mmmListaAviso', 'mmmTabelaAviso', 'mmmMetaAviso'].forEach(id => { const a = document.getElementById(id); a.textContent = ''; a.classList.remove('aviso-erro'); });
    document.getElementById('mmmMetaUsarBtn').classList.add('hidden');
  }
  function carregarLista(valores, titulo) {
    const st = mmmSt();
    terminarAnimacao();
    st.modo = 'lista'; st.valores = valores.slice();
    if (titulo !== null) tituloNaCaixa(titulo);
    zerarMedidas(); mudouDados(); limparAvisosDados();
    mostrarModoDados(); renderValores(); rebuild();
  }
  function carregarTabela(linhas, titulo) { // linhas: [[valor ou 'categoria', frequência], …]
    const st = mmmSt();
    terminarAnimacao();
    st.modo = 'tabela';
    st.linhasTxt = linhas.map(([v, w]) => ({ v: typeof v === 'number' ? fmtEsc(escalaDeNumero(v)) : v, w: fmtEsc(escalaDeNumero(w)) }));
    const r = validarTabela(st.linhasTxt);
    st.tabela = r.linhas; st.categorico = r.categ;
    if (titulo !== null) tituloNaCaixa(titulo);
    zerarMedidas(); mudouDados(); limparAvisosDados();
    mostrarModoDados(); renderTabela(); rebuild();
  }
  function carregarExemplo(chave) {
    const ex = EXEMPLOS[chave];
    if (!ex) return;
    if (ex.modo === 'lista') carregarLista(ex.valores.map(escalaDeNumero), ex.titulo);
    else carregarTabela(ex.linhas, ex.titulo);
    document.getElementById('mmmExemplo').value = chave;
  }
  // Trocar entre lista e tabela leva os mesmos dados para o outro jeito, quando dá: a lista vira tabela
  // de frequência (até 12 valores diferentes) e a tabela com frequências inteiras vira lista.
  function trocarModoDados(modo) {
    const st = mmmSt();
    if (st.modo === modo) return;
    terminarAnimacao();
    const aviso = document.getElementById(modo === 'tabela' ? 'mmmTabelaAviso' : 'mmmValoresAviso');
    if (modo === 'tabela') {
      const mo = modaItens(st.valores.map(s => ({ s, w: ESC })));
      if (mo && mo.contagens.length <= TETO_LINHAS) {
        carregarTabela(mo.contagens.map(c => [fmtEsc(c.s), Number(c.cont)]), null);
        aviso.textContent = 'A lista virou tabela: cada valor com quantas vezes aparece. As medidas são as mesmas.';
      } else {
        st.modo = 'tabela'; zerarMedidas(); mudouDados(); mostrarModoDados(); renderTabela(); rebuild();
        aviso.textContent = `A lista tem mais de ${TETO_LINHAS} valores diferentes: não cabe na tabela. Mostrei a última tabela.`;
      }
    } else {
      const D = dados();
      const N = D.N / ESC;
      if (!D.categorico && D.inteiros && N >= 1n && N <= BigInt(TETO_VALORES)) {
        const v = [];
        D.itens.forEach(it => { for (let k = 0n; k < it.w / ESC; k++) v.push(it.s); });
        carregarLista(v, null);
        aviso.textContent = 'A tabela virou lista: cada valor repetido pela frequência. As medidas são as mesmas.';
      } else {
        st.modo = 'lista'; zerarMedidas(); mudouDados(); mostrarModoDados(); renderValores(); rebuild();
        aviso.textContent = D.categorico ? 'A lista só aceita números (categorias ficam na tabela): mostrei a última lista.' : 'Com pesos decimais ou muitos valores a tabela não vira lista: mostrei a última lista.';
      }
    }
    aviso.classList.remove('aviso-erro');
  }
  // "Que valor falta?": meta × (n + 1) − soma.
  function calcularMeta() {
    const st = mmmSt(), inp = document.getElementById('mmmMetaInput'), aviso = document.getElementById('mmmMetaAviso');
    const usar = document.getElementById('mmmMetaUsarBtn');
    st.meta = null; usar.classList.add('hidden');
    const r = validarValor(inp.value);
    if (r.erro) { marcarCampo(inp, aviso, r.erro); return; }
    const f = valorQueFalta(st.valores, r.s);
    if ((f.x < 0n ? -f.x : f.x) >= 10n ** BigInt(MAX_ALGARISMOS + CASAS)) { marcarCampo(inp, aviso, 'O valor que falta passaria de 999.999.999.999: use números menores.'); return; }
    if (st.valores.length >= TETO_VALORES) { marcarCampo(inp, aviso, `A lista já tem ${fmtBig(BigInt(TETO_VALORES))} valores: é o máximo.`); return; }
    inp.value = fmtEsc(r.s);
    const n1 = fmtBig(f.n1);
    const txt = `Para a média ficar ${fmtEsc(r.s)} com ${n1} valores, a soma tem de ser ${fmtEsc(r.s)} × ${n1} = ${fmtEsc(f.alvo)}. A soma agora é ${fmtEsc(f.soma)}. Falta ${fmtEsc(f.alvo)} − ${parEsc(f.soma)} = ${fmtEsc(f.x)}: o novo valor tem de ser ${fmtEsc(f.x)}.`;
    marcarCampo(inp, aviso, '', txt);
    st.meta = f.x;
    usar.textContent = `+ Pôr ${fmtEsc(f.x)} na lista`;
    usar.classList.remove('hidden');
  }
  function usarMeta() {
    const st = mmmSt();
    if (st.meta === null) return;
    const x = st.meta;
    st.valores.push(x);
    mudouDados(); limparExemplo(); renderValores(); rebuild();
    document.getElementById('mmmMetaUsarBtn').classList.add('hidden');
  }

  // ================= Ligações dos controles =================
  document.querySelectorAll('.mmm-modo-btn').forEach(b => b.addEventListener('click', () => trocarModoDados(b.dataset.modo)));
  document.getElementById('mmmExemplo').addEventListener('change', (e) => carregarExemplo(document.getElementById('mmmExemplo').value));
  document.getElementById('mmmTitulo').addEventListener('input', () => { mmmSt().titulo = document.getElementById('mmmTitulo').value.trim(); atualizarTextosMmm(); });
  document.getElementById('mmmNovoBtn').addEventListener('click', novoValor);
  document.getElementById('mmmNovoInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); novoValor(); } });
  document.getElementById('mmmSortearBtn').addEventListener('click', sortearLista);
  document.getElementById('mmmListaBtn').addEventListener('click', usarLista);
  document.getElementById('mmmLinhaBtn').addEventListener('click', novaLinha);
  document.getElementById('mmmSortearTabBtn').addEventListener('click', sortearTabela);
  document.getElementById('mmmNivelarBtn').addEventListener('click', nivelar);
  document.getElementById('mmmOrdenarBtn').addEventListener('click', ordenar);
  document.getElementById('mmmModaBtn').addEventListener('click', mostrarModa);
  document.getElementById('mmmTudoBtn').addEventListener('click', mostrarTudo);
  document.getElementById('mmmEsconderBtn').addEventListener('click', esconderMedidas);
  document.getElementById('mmmMetaBtn').addEventListener('click', calcularMeta);
  document.getElementById('mmmMetaInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); calcularMeta(); } });
  document.getElementById('mmmMetaUsarBtn').addEventListener('click', usarMeta);

  // ================= Aba 2: Tabela ↔ Gráfico (9P2, Fase 5b) =================
  // ======== FUNÇÕES PURAS (Tabela ↔ Gráfico) — início (testadas em node: revisao/testes-dados/pagina_tg.js) ========
  const TG_TETO_LINHAS = 10;  // linhas da tabela (com mais, os nomes não cabem embaixo das colunas e os setores ficam finos demais)
  const TG_TETO_ICONES = 40;  // ícones numa linha do pictograma (acima, cada ícone ficaria menor que ~20 px no notebook)
  const TG_TETO_MARCAS = 50;  // marcas do eixo com o passo escolhido (acima, os números do eixo se encavalam)
  const TG_TIPOS = ['colunas', 'barras', 'linhas', 'setores', 'pictograma'];
  const TG_NOME_TIPO = { colunas: 'Gráfico de colunas', barras: 'Gráfico de barras', linhas: 'Gráfico de linhas', setores: 'Gráfico de setores', pictograma: 'Pictograma' };
  const TG_DICA_TIPO = {
    colunas: 'Colunas: comparam quantidades de categorias (frutas, turmas, dias). A altura de cada coluna é o valor.',
    barras: 'Barras: o mesmo que colunas, deitadas. O comprimento de cada barra é o valor; bom quando os nomes são compridos.',
    linhas: 'Linhas: mostram como um valor muda ao longo do tempo (horas, dias, meses): onde sobe e onde desce.',
    setores: 'Setores: mostram as partes de um todo. O círculo inteiro é o total (100% ou 360°).',
    pictograma: 'Pictograma: conta com desenhos. A legenda diz quanto vale cada ícone; meio ícone vale a metade.',
  };
  function somaBig(v) { return v.reduce((t, x) => t + x, 0n); }
  function maxBig(v) { return v.reduce((m, x) => (x > m ? x : m), v[0]); }
  function minBig(v) { return v.reduce((m, x) => (x < m ? x : m), v[0]); }
  function fracSoma(a, b) { return fracao(a.n * b.d + b.n * a.d, a.d * b.d); }
  // Casas decimais de um valor guardado (6,25 → 2).
  function casasEsc(s) { const t = fmtEsc(s < 0n ? -s : s), k = t.indexOf(','); return k < 0 ? 0 : t.length - k - 1; }
  // Passo "bonito" (1, 2, 5 × 10^k) para cerca de 5 marcas.
  function passoBonito(bruto) {
    const p10 = Math.pow(10, Math.floor(Math.log10(bruto) + 1e-12));
    const passo = [1, 2, 5, 10].find(b => b * p10 >= bruto * (1 - 1e-9)) * p10;
    return { passo, casas: Math.max(0, -Math.floor(Math.log10(passo) + 1e-9)) };
  }
  // Eixo com o passo escolhido pelo professor, sempre com o 0 dentro.
  function escalaComPasso(lo, hi, passo, casas) {
    lo = Math.min(0, lo); hi = Math.max(0, hi);
    const ini = Math.floor(lo / passo + 1e-9) * passo;
    let fim = Math.ceil(hi / passo - 1e-9) * passo;
    if (fim - ini < passo * (1 - 1e-9)) fim = ini + passo;
    return { passo, ini, fim, casas, marcas: Math.round((fim - ini) / passo) };
  }
  // Eixo CORTADO: começa logo abaixo do menor valor (e não no 0). Só existe com todos os valores > 0
  // e quando o começo fica acima do 0; senão devolve null (não há o que cortar).
  function escalaCortada(lo, hi, passo, casas) {
    if (!(lo > 0)) return null;
    if (!passo) { const b = passoBonito(hi - lo > 1e-12 ? (hi - lo) / 5 : hi / 5); passo = b.passo; casas = b.casas; }
    let ini = Math.floor(lo / passo + 1e-9) * passo;
    if (Math.abs(ini - lo) <= 1e-9 * passo) ini -= passo; // a menor coluna não some
    if (ini <= 1e-9 * passo) return null;
    let fim = Math.ceil(hi / passo - 1e-9) * passo;
    if (fim - ini < passo * (1 - 1e-9)) fim = ini + passo;
    return { passo, ini, fim, casas, marcas: Math.round((fim - ini) / passo), cortado: true };
  }
  // Valor de cada ícone do pictograma, automático: o menor de 1, 2, 2,5, 5 × 10^k com no máximo 10
  // ícones na linha maior e, se der, com todos os valores múltiplos de meio ícone.
  const VALES = (() => {
    const c = [];
    for (let e = 0n; e <= 16n; e++) { const p = 10n ** e; c.push(p, 2n * p, 5n * p); if (e >= 1n) c.push(25n * p / 10n); }
    return [...new Set(c.map(String))].map(BigInt).sort((a, b) => (a < b ? -1 : 1));
  })();
  function valeAuto(vals) {
    const max = vals.reduce((m, v) => (v > m ? v : m), 0n);
    if (max === 0n) return ESC;
    let reserva = null;
    for (const c of VALES) {
      if (max > 10n * c) continue;
      if (vals.every(v => (2n * v) % c === 0n)) return c;
      if (reserva === null) reserva = c;
      if (c > max) break;
    }
    return reserva || ESC;
  }
  // Ícones de um valor: inteiros e o pedaço do último (fração exata).
  function iconesDe(v, N) {
    const q = fracao(v, N), int = q.n / q.d, resto = fracao(q.n - int * q.d, q.d);
    return { q, inteiros: int, resto, total: int + (resto.n > 0n ? 1n : 0n) };
  }
  function textoIcones(ic) {
    const int = ic.inteiros, r = ic.resto;
    const parte = int === 0n ? '' : int === 1n ? '1 ícone' : fmtBig(int) + ' ícones';
    if (r.n === 0n) return parte || 'nenhum ícone';
    const meio = r.n === 1n && r.d === 2n;
    if (meio) return parte ? parte + ' e meio' : 'meio ícone';
    return (parte ? parte + ' e ' : '') + fracTexto(r) + ' de ícone';
  }
  // Porcentagem ou ângulo: exato com até 2 casas ("25", "12,5"); senão arredondado com 1 casa ("33,3").
  function txtAte2(f) {
    for (let k = 0; k <= 2; k++) { const p = 10n ** BigInt(k); if ((f.n * p) % f.d === 0n) return { exato: true, txt: fmtDecimal(f.n * p / f.d, k), cent: f.n * 100n / f.d }; }
    const q = divArred(f.n * 10n, f.d);
    return { exato: false, txt: fmtDecimal(q, 1), cent: q * 10n };
  }
  // Setores: parte do total, porcentagem e ângulo de cada valor (frações exatas).
  function partesSetores(vals) {
    const tot = somaBig(vals);
    return vals.map(v => {
      const f = fracao(v, tot), pct = fracao(100n * v, tot), ang = fracao(360n * v, tot);
      return { f, pct, ang, pctT: txtAte2(pct), angT: txtAte2(ang) };
    });
  }
  // Soma das porcentagens como aparecem escritas (em centésimos de ponto percentual): 10000 = 100%.
  function somaPctEscrita(partes) { return partes.reduce((t, p) => t + p.pctT.cent, 0n); }
  // Duas tabelas (ou gráficos) mostram os mesmos dados?
  function mesmaSerie(a, b) { return a.length === b.length && a.every((v, i) => v === b[i]); }
  function mesmaProporcao(a, b) {
    const ta = somaBig(a), tb = somaBig(b);
    return a.length === b.length && ta > 0n && tb > 0n && a.every((v, i) => v * tb === b[i] * ta);
  }
  // Setores comparam as PARTES do total (o mesmo gráfico serve para 4, 2, 1, 1 e para 800, 400, 200, 200);
  // os outros gráficos comparam os valores, série por série. Setores e pictograma usam só a 1ª série.
  function combinaTg(tipo, certo, op) {
    if (tipo === 'setores') return mesmaProporcao(certo[0], op[0]);
    if (tipo === 'pictograma') return mesmaSerie(certo[0], op[0]);
    return certo.length === op.length && certo.every((s, j) => mesmaSerie(s, op[j]));
  }
  function embaralhar(a, rnd) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  // Três opções erradas para o desafio "Qual gráfico é este?", com os erros comuns: dois valores
  // trocados, um valor uma linha da grade acima ou abaixo (g), a ordem contrária, setores iguais,
  // séries trocadas. Todas diferentes da certa e entre si (pelo critério do tipo de gráfico).
  function distratoresTg(tipo, certo, g, rnd) {
    const so1 = tipo === 'setores' || tipo === 'pictograma';
    const base = so1 ? [certo[0]] : certo, n = base[0].length;
    const semNeg = so1 || base.every(s => s.every(v => v >= 0n)); // votos, alunos…: a opção errada também não fica negativa
    const copia = () => base.map(s => s.slice());
    const grupos = [[], [], []];
    for (let d = 1; d < n; d++) for (let i = 0; i + d < n; i++) base.forEach((s, j) => {
      if (s[i] === s[i + d]) return;
      const c = copia(); [c[j][i], c[j][i + d]] = [c[j][i + d], c[j][i]]; grupos[0].push(c);
    });
    for (let i = 0; i < n; i++) base.forEach((s, j) => [1n, -1n, 2n, -2n].forEach(m => {
      const c = copia(); c[j][i] += m * g;
      if (!semNeg || c[j][i] >= 0n) grupos[1].push(c);
    }));
    grupos[2].push(base.map(s => s.slice().reverse()));
    if (tipo === 'setores') grupos[2].push([base[0].map(() => ESC)]);
    if (base.length === 2) grupos[2].push([base[1].slice(), base[0].slice()]);
    grupos.forEach(gr => embaralhar(gr, rnd));
    const escolhidos = [], ordem = embaralhar([0, 1, 2], rnd);
    const serve = c => (tipo !== 'setores' || somaBig(c[0]) > 0n) && !combinaTg(tipo, base, c) && escolhidos.every(o => !combinaTg(tipo, o, c));
    for (let volta = 0; escolhidos.length < 3 && grupos.some(gr => gr.length); volta++) {
      const gr = grupos[ordem[volta % 3]];
      while (gr.length) { const c = gr.shift(); if (serve(c)) { escolhidos.push(c); break; } }
    }
    return escolhidos;
  }
  // O que uma opção tem de diferente da certa (para o "por quê" da revelação).
  function diferencasTg(tipo, cats, nomes, certo, op, fmtV) {
    if (tipo === 'setores') {
      const a = certo[0], b = op[0];
      if (somaBig(b) === 0n) return ['não tem total'];
      if (b.every(v => v === b[0]) && !a.every(v => v === a[0])) return ['os setores são todos iguais'];
      const pa = partesSetores(a), pb = partesSetores(b), out = [];
      cats.forEach((c, i) => { if (!fracIgual(pa[i].pct, pb[i].pct)) out.push(`${c}: ${pb[i].pctT.exato ? '' : '≈ '}${pb[i].pctT.txt}% em vez de ${pa[i].pctT.exato ? '' : '≈ '}${pa[i].pctT.txt}%`); });
      return out;
    }
    const usa = tipo === 'pictograma' ? [certo[0]] : certo, ob = tipo === 'pictograma' ? [op[0]] : op;
    if (ob.length === 2 && mesmaSerie(ob[0], usa[1]) && mesmaSerie(ob[1], usa[0])) return [`${nomes[0]} e ${nomes[1]} trocados (confira a legenda)`];
    const dif = [];
    ob.forEach((s, j) => s.forEach((v, i) => { if (v !== usa[j][i]) dif.push({ i, j, v, c: usa[j][i] }); }));
    const pre = j => (usa.length === 2 ? nomes[j] + ', ' : '');
    if (dif.length === 2 && dif[0].j === dif[1].j && dif[0].v === dif[1].c && dif[1].v === dif[0].c) return [`${pre(dif[0].j)}${cats[dif[0].i]} e ${cats[dif[1].i]} trocados`];
    if (dif.length > 2 && ob.every((s, j) => mesmaSerie(s, usa[j].slice().reverse()))) return ['os valores estão na ordem contrária'];
    return dif.map(d => `${pre(d.j)}${cats[d.i]}: ${fmtV(d.v)} em vez de ${fmtV(d.c)}`);
  }
  // "Digitar a tabela toda": "Caju: 9; Manga: 12" (ou uma por linha; "Caju 9"; "6º: 15 / 13" com 2 colunas).
  function lerTabelaTexto(txt) {
    const itens = String(txt == null ? '' : txt).split(/[;\n]+/).map(s => s.trim()).filter(Boolean);
    return itens.map(it => {
      let c, resto;
      const k = it.lastIndexOf(':');
      if (k >= 0) { c = it.slice(0, k).trim(); resto = it.slice(k + 1).trim(); }
      else {
        const m = /^(.*?\S)\s+([\d.,%\u2212\u2013-]+(?:\s*\/\s*[\d.,%\u2212\u2013-]+)?)$/.exec(it);
        if (!m) return { c: it, v: '', v2: null, ruim: true };
        c = m[1]; resto = m[2];
      }
      const partes = resto.split('/').map(s => s.trim());
      return { c, v: partes[0] || '', v2: partes.length > 1 ? partes[1] : null, ruim: partes.length > 2 };
    });
  }
  // ======== FUNÇÕES PURAS (Tabela ↔ Gráfico) — fim ========

  // ================= Aba 2: estado =================
  // Exemplos prontos (números diferentes dos da lista 9P2). linhas: [categoria, valor] ou [categoria, valor, valor 2].
  const EXEMPLOS_TG = {
    frutas: { titulo: 'Fruta preferida da turma', cab: ['Fruta', 'Votos'], linhas: [['Caju', 9], ['Manga', 12], ['Goiaba', 6], ['Acerola', 3]], tipo: 'colunas', icone: '🥭' },
    chuva: { titulo: 'Chuva por mês num sítio de Coreaú', cab: ['Mês', 'Chuva (mm)'], linhas: [['Jan', 110], ['Fev', 170], ['Mar', 260], ['Abr', 230], ['Mai', 120], ['Jun', 40]], tipo: 'linhas', icone: '💧' },
    transporte: { titulo: 'Como os alunos chegam à escola', cab: ['Transporte', 'Alunos'], linhas: [['A pé', 11], ['Bicicleta', 7], ['Carona', 4], ['Ônibus escolar', 13]], tipo: 'barras', icone: '🙂' },
    passeio: { titulo: 'Votos para o passeio da turma', cab: ['Passeio', 'Votos'], linhas: [['Praia', 16], ['Serra', 8], ['Açude', 4], ['Parque', 4]], tipo: 'setores', icone: '🙂' },
    leite: { titulo: 'Leite tirado num dia', cab: ['Produtor', 'Litros'], linhas: [['Seu Tonho', 25], ['Dona Rita', 40], ['Seu Biu', 15], ['Dona Socorro', 35]], tipo: 'pictograma', icone: '🥛', vale: 10 },
    turmas: { titulo: 'Alunos por ano: meninos e meninas', cab: ['Ano', 'Meninos', 'Meninas'], linhas: [['6º', 15, 13], ['7º', 11, 16], ['8º', 14, 12], ['9º', 9, 13]], tipo: 'colunas', icone: '🙂' },
    temperatura: { titulo: 'Temperatura máxima e mínima da semana (°C)', cab: ['Dia', 'Máxima', 'Mínima'], linhas: [['Seg', 35, 23], ['Ter', 36, 24], ['Qua', 34, 23], ['Qui', 33, 22], ['Sex', 35, 24]], tipo: 'linhas', icone: '☀️' },
    agua: { titulo: 'Garrafas de água vendidas por dia', cab: ['Dia', 'Garrafas'], linhas: [['Seg', 46], ['Ter', 49], ['Qua', 44], ['Qui', 50], ['Sex', 47]], tipo: 'colunas', icone: '💧' },
    saldo: { titulo: 'Saldo de gols no campeonato', cab: ['Time', 'Saldo'], linhas: [['Azul', 5], ['Verde', -2], ['Branco', 3], ['Vermelho', -4]], tipo: 'colunas', icone: '⚽' },
  };
  const ICONES_TG = [['🙂', 'pessoa'], ['🥭', 'fruta'], ['🥛', 'leite'], ['💧', 'gota'], ['⚽', 'bola'], ['📚', 'livro'], ['☀️', 'sol'], ['●', 'bolinha']];
  state.tg = {
    linhasTxt: [],      // o que está escrito nas caixas { c, v, v2 }
    linhas: [],         // última tabela válida [{ c, s (BigInt), s2 (BigInt|null) }]
    duas: false,        // 2ª coluna de valores (comparar dois grupos)
    cab: { c: '', s1: '', s2: '' },
    titulo: '', tipo: 'colunas',
    passo: null,        // BigInt (décimos de milésimo) ou null = automático
    meio: false,        // uma linha da grade sem número no meio de cada intervalo
    cortado: false,     // eixo que não começa no 0 (para mostrar que engana)
    valores: true,      // números em cima das colunas, pontos e barras
    tabelaNaTela: true, // a tabela desenhada ao lado do gráfico
    icone: '🙂', vale: null, // pictograma: ícone e quanto vale (null = automático)
    desafio: null, anim: null,
    chaveQuadro: '', versao: 0,
  };
  function tgSt() { return state.tg; }
  let refsTg = null;
  function nomesSeries() {
    const st = tgSt();
    return [st.cab.s1 || 'Valor', st.cab.s2 || '2ª coluna'];
  }
  function seriesTg(linhas, duas) { return duas ? [linhas.map(l => l.s), linhas.map(l => l.s2)] : [linhas.map(l => l.s)]; }
  // O gráfico atual como dados (o desenho só depende disto).
  function grafTg(extra) {
    const st = tgSt();
    return Object.assign({
      tipo: st.tipo, cats: st.linhas.map(l => l.c), series: seriesTg(st.linhas, st.duas), nomes: nomesSeries(),
      unidade: st.cab.s1, passoEsc: st.passo, meio: st.meio, cortado: st.cortado, valores: st.valores,
      icone: st.icone, vale: st.vale,
    }, extra || {});
  }
  function mudouTg() { const st = tgSt(); st.versao++; st.desafio = null; terminarAnimTg(); }

  // ================= Aba 2: desenho dos gráficos (sempre de frente, em 2D) =================
  const TG_COR = [0x4fc3f7, 0xffa94d];
  const TG_CSS = ['#4fc3f7', '#ffa94d'];
  const PALETA = ['#4fc3f7', '#ffa94d', '#3ecf8e', '#ff8fa3', '#c084fc', '#ffd93d', '#a3e635', '#f87171', '#2dd4bf', '#e5e7eb'];
  function corPaleta(i) { return parseInt(PALETA[i % PALETA.length].slice(1), 16); }
  // espaço (no mundo) entre o número de um valor negativo e o nome da categoria: no celular a figura
  // fica menor na tela, então o espaço no mundo é maior (≥ 4 px na tela nos dois casos)
  function folgaRotulos() { return telaEstreita.matches ? 0.6 : 0.25; }
  function tgTxt(t, op, tx, largMax, minimo) {
    return rotuloQueCabe(t, Object.assign({ fontSize: 40, bold: true, scale: escRot() * tx }, op), largMax, minimo);
  }
  function geoPlano() {
    let g = cacheGeometrias.get('plano');
    if (!g) { g = compartilhar(new THREE.PlaneGeometry(1, 1)); cacheGeometrias.set('plano', g); }
    return g;
  }
  function geoDisco() {
    let g = cacheGeometrias.get('disco');
    if (!g) { g = compartilhar(new THREE.CircleGeometry(0.5, 24)); cacheGeometrias.set('disco', g); }
    return g;
  }
  // Ícone do pictograma: desenho do emoji (ou uma bolinha) numa textura, num plano no plano do gráfico.
  function matIcone(ch) {
    const key = 'icone|' + ch;
    let m = cacheMateriais.get(key);
    if (!m) {
      const canvas = document.createElement('canvas');
      canvas.width = 128; canvas.height = 128;
      const ctx = canvas.getContext('2d');
      if (ch === '●') { ctx.fillStyle = '#ffc72c'; ctx.beginPath(); ctx.arc(64, 64, 54, 0, Math.PI * 2); ctx.fill(); }
      else {
        ctx.font = '104px "Segoe UI Emoji", "Noto Color Emoji", "Apple Color Emoji", sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(ch, 64, 70);
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.minFilter = THREE.LinearFilter;
      m = compartilhar(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
      cacheMateriais.set(key, m);
    }
    return m;
  }
  // Pedaço de ícone (a parte da esquerda, fração f da largura): mesmo desenho, cortado.
  function geoIconeCortado(f) {
    const g = new THREE.PlaneGeometry(1, 1), uv = g.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setX(k, uv.getX(k) * f);
    uv.needsUpdate = true;
    return g;
  }
  // Tabela desenhada (cabeçalho + linhas) numa textura, num plano de frente.
  function tabelaMesh(cab, linhasTab, op) {
    op = op || {};
    const fs = 40, padX = 22, rowH = 62;
    const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
    const fonte = b => (b ? 'bold ' : '') + fs + 'px Manrope, sans-serif';
    const ncol = cab.length, larg = new Array(ncol).fill(0);
    [cab].concat(linhasTab).forEach((l, r) => l.forEach((t, c) => { ctx.font = fonte(r === 0); larg[c] = Math.max(larg[c], Math.ceil(ctx.measureText(String(t)).width) + 2 * padX); }));
    const W = larg.reduce((a, b) => a + b, 0), H = rowH * (linhasTab.length + 1);
    canvas.width = W; canvas.height = H;
    ctx.fillStyle = 'rgba(253,249,241,0.97)'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#163a72'; ctx.fillRect(0, 0, W, rowH);
    ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    [cab].concat(linhasTab).forEach((l, r) => {
      let x = 0;
      l.forEach((t, c) => { ctx.font = fonte(r === 0 || c === 0); ctx.fillStyle = r === 0 ? '#ffffff' : '#0a1c3a'; ctx.fillText(String(t), x + larg[c] / 2, r * rowH + rowH / 2 + 1); x += larg[c]; });
    });
    ctx.strokeStyle = '#8fa8d6'; ctx.lineWidth = 2;
    for (let r = 1; r <= linhasTab.length; r++) { ctx.beginPath(); ctx.moveTo(0, r * rowH); ctx.lineTo(W, r * rowH); ctx.stroke(); }
    let x = 0; for (let c = 0; c < ncol - 1; c++) { x += larg[c]; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    ctx.strokeRect(1, 1, W - 2, H - 2);
    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    const m = new THREE.Mesh(geoPlano(), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    const u = 0.0108 * (op.tx || 1) * (telaEstreita.matches ? 1.2 : 1);
    m.scale.set(W * u, H * u, 1);
    m.userData.tabela = { cab: cab.slice(), linhas: linhasTab.map(l => l.slice()) };
    m.userData.larg = W * u; m.userData.alt = H * u;
    m.renderOrder = 5;
    return m;
  }
  function cabTabela(duas) { const st = tgSt(); return [st.cab.c || 'Categoria'].concat(duas ? nomesSeries() : [nomesSeries()[0]]); }
  function linhasTabela(cats, series) { return cats.map((c, i) => [c].concat(series.map(s => fmtEsc(s[i])))); }

  // Eixo do gráfico: o passo do professor (se servir), o automático, ou o cortado.
  function eixoTg(G) {
    const vals = G.faixa || [].concat(...G.series).map(numEsc);
    const lo = Math.min(...vals), hi = Math.max(...vals);
    const info = { naoCorta: false, excesso: null };
    const passoN = G.passoEsc ? numEsc(G.passoEsc) : null, casasP = G.passoEsc ? casasEsc(G.passoEsc) : null;
    let ex = null;
    if (G.cortado) { ex = escalaCortada(lo, hi, passoN, casasP); if (!ex) info.naoCorta = true; }
    if (!ex && passoN) ex = escalaComPasso(lo, hi, passoN, casasP);
    if (ex && ex.marcas > TG_TETO_MARCAS) { info.excesso = ex; ex = null; }
    if (!ex) ex = (G.cortado && !info.naoCorta && escalaCortada(lo, hi, null, null)) || escalaEixo(lo, hi);
    ex.info = info;
    ex.meio = !!G.meio && ex.marcas <= 25;
    ex.grade = ex.meio ? ex.passo / 2 : ex.passo; // quanto vale cada linha da grade
    ex.lo = lo; ex.hi = hi;
    return ex;
  }
  function valorParaMundo(ex, ori) {
    const k = (ori === 'v' ? CH : CW) / (ex.fim - ex.ini), off = ori === 'v' ? 0 : -CW / 2;
    return v => off + (v - ex.ini) * k;
  }
  // Grade, números do eixo e a linha da base (o zero; no eixo cortado, a linha de baixo com a "quebra").
  function eixoGrade(g, ex, ori, tx) {
    const V = valorParaMundo(ex, ori);
    const xE = -CW / 2 - 0.15, xD = CW / 2 + 0.15, yB = -0.15, yT = CH + 0.15;
    const grade = [], meio = [];
    let largEixo = 0, altEixo = 0;
    for (let k = 0; k <= ex.marcas; k++) {
      const v = ex.ini + k * ex.passo, p = V(v);
      const ehBase = ex.cortado ? k === 0 : Math.abs(v) <= 1e-9 * ex.passo;
      if (!ehBase) { if (ori === 'v') grade.push(xE, p, -PROF / 2, xD, p, -PROF / 2); else grade.push(p, yB, -PROF / 2, p, yT, -PROF / 2); }
      if (ex.meio && k < ex.marcas) { const q = V(v + ex.passo / 2); if (ori === 'v') meio.push(xE, q, -PROF / 2, xD, q, -PROF / 2); else meio.push(q, yB, -PROF / 2, q, yT, -PROF / 2); }
      const lbl = makeTextSprite(Lab.fmtE(v, ex.casas), { color: '#cfd9ee', bg: 'rgba(10,28,58,0)', fontSize: 34, bold: true, scale: escRot() * 0.95 * tx });
      if (ori === 'v') lbl.position.set(xE - 0.12 - lbl.scale.x / 2, p, 0);
      else lbl.position.set(p, yB - 0.1 - lbl.scale.y / 2, 0);
      lbl.userData.marcaEixo = v;
      g.add(lbl);
      largEixo = Math.max(largEixo, lbl.scale.x); altEixo = Math.max(altEixo, lbl.scale.y);
    }
    linhas(g, grade, COR.grade, 0.26);
    linhas(g, meio, COR.grade, 0.14);
    if (ori === 'v') linhas(g, [xE, V(ex.ini), -PROF / 2, xE, V(ex.fim), -PROF / 2], COR.eixo, 0.6);
    else linhas(g, [V(ex.ini), yB, -PROF / 2, V(ex.fim), yB, -PROF / 2], COR.eixo, 0.6);
    const pb = V(ex.cortado ? ex.ini : 0), zero = new THREE.Mesh(geoCubo(), matBasico(COR.eixo));
    if (ori === 'v') { zero.scale.set(xD - xE, 0.05, PROF + 0.04); zero.position.set((xE + xD) / 2, pb, 0); }
    else { zero.scale.set(0.05, yT - yB, PROF + 0.04); zero.position.set(pb, (yB + yT) / 2, 0); }
    zero.userData.zero = !ex.cortado; zero.userData.base = true;
    g.add(zero);
    if (ex.cortado) { // a "quebra" do eixo: o pedaço de 0 até o começo foi tirado
      const a = 0.14, z = Z_FRENTE + 0.02;
      const pts = ori === 'v'
        ? [xE - a, pb + 0.14, z, xE + a, pb + 0.26, z, xE - a, pb + 0.28, z, xE + a, pb + 0.40, z]
        : [pb + 0.14, yB - a, z, pb + 0.26, yB + a, z, pb + 0.28, yB - a, z, pb + 0.40, yB + a, z];
      const l = linhas(g, pts, 0xffd93d, 1); if (l) l.userData.quebra = true;
    }
    return { V, xE, xD, yB, yT, largEixo, altEixo };
  }
  function barraTg(g, c, a, b, larg, cor, ori) { // caixa de a até b ao longo do valor; c = centro na outra direção
    const h = Math.abs(b - a), alt = Math.max(h, 0.035), meio = h >= alt ? (a + b) / 2 : Math.min(a, b) + alt / 2;
    const m = new THREE.Mesh(geoCubo(), matCor(cor));
    if (ori === 'v') { m.scale.set(larg, alt, PROF); m.position.set(c, meio, 0); } else { m.scale.set(alt, larg, PROF); m.position.set(meio, c, 0); }
    g.add(m);
    if (refsTg) refsTg.anim.push({ m, ori, base: a, meio, alt });
    return m;
  }
  function segmentoTg(g, x1, y1, x2, y2, cor, esp, z) {
    const L = Math.hypot(x2 - x1, y2 - y1), m = new THREE.Mesh(geoCubo(), matBasico(cor));
    m.scale.set(L, esp, 0.04);
    m.position.set((x1 + x2) / 2, (y1 + y2) / 2, z);
    m.rotation.z = Math.atan2(y2 - y1, x2 - x1);
    g.add(m);
    return m;
  }
  function legendaSeries(g, G, x0, y, tx) { // ■ Meninos   ■ Meninas
    let x = x0, alto = 0;
    G.nomes.forEach((nm, j) => {
      const q = new THREE.Mesh(geoCubo(), matBasico(TG_COR[j]));
      const t = 0.3 * tx; q.scale.set(t, t, 0.02); q.position.set(x + t / 2, y, Z_FRENTE);
      g.add(q);
      const l = tgTxt(nm + (G.tipo === 'linhas' && j === 1 ? ' (tracejada)' : ''), { color: '#ffffff', bg: 'rgba(10,28,58,0.0)', fontSize: 36 }, tx * 0.9);
      l.position.set(x + t + 0.12 + l.scale.x / 2, y, Z_FRENTE); l.userData.legenda = j;
      g.add(l);
      x += t + 0.12 + l.scale.x + 0.45; alto = Math.max(alto, l.scale.y);
    });
    return { x1: x, alto };
  }
  // Rótulos de cima: unidade (1 série) ou legenda (2 séries) e o aviso do eixo cortado.
  function cabecalhoGrafico(g, G, ex, x0, yTopo, tx) {
    let y = yTopo + 0.5 * tx, x1 = x0;
    if (G.series.length === 2) x1 = legendaSeries(g, G, x0, y, tx).x1;
    else if (G.unidade) {
      const l = tgTxt(G.unidade, { color: '#cfd9ee', bg: 'rgba(10,28,58,0)', fontSize: 32 }, tx * 0.9);
      l.position.set(x0 + l.scale.x / 2, y, 0); l.userData.legendaEixo = true; g.add(l); x1 = x0 + l.scale.x;
    }
    if (ex && ex.cortado) {
      y += 0.62 * tx;
      const l = tgTxt(`⚠ Eixo cortado: começa em ${Lab.fmtE(ex.ini, ex.casas)}, e não no 0`, { color: '#3a2900', bg: 'rgba(255,217,61,0.97)', fontSize: 36 }, tx * 0.9);
      l.position.set(x0 + l.scale.x / 2, y, Z_FRENTE + 0.1); l.userData.avisoCortado = true; g.add(l);
      x1 = Math.max(x1, x0 + l.scale.x);
    }
    return { y1: y + 0.35 * tx, x1 };
  }
  function avisoGrafico(g, R, linhasTexto) {
    R.aviso = linhasTexto;
    avisoNaCena(g, linhasTexto);
    R.caixa = caixaAvisoNaCena(linhasTexto);
    return R;
  }

  // Desenha um gráfico G no grupo g (coordenadas locais) e devolve { caixa, ex, aviso, … }.
  // op.tx: aumento das letras (gráficos pequenos do desafio); op.semValores: sem os números das barras.
  function desenharGrafico(g, G, op) {
    op = op || {};
    const tx = op.tx || 1, R = { tipo: G.tipo, caixa: null, ex: null, aviso: null };
    if (G.tipo === 'setores' || G.tipo === 'pictograma') {
      const vals = G.series[0], neg = vals.findIndex(v => v < 0n);
      if (neg >= 0) return avisoGrafico(g, R, G.tipo === 'setores'
        ? ['Setores mostram as partes de um total:', `${G.cats[neg]} tem ${fmtEsc(vals[neg])}, e não existe setor negativo.`, 'Use colunas, barras ou linhas.']
        : ['O pictograma conta objetos com desenhos:', `${G.cats[neg]} tem ${fmtEsc(vals[neg])}, e não existe desenho negativo.`, 'Use colunas, barras ou linhas.']);
      if (G.tipo === 'setores' && somaBig(vals) === 0n) return avisoGrafico(g, R, ['A soma dos valores é 0:', 'não há total para repartir em setores.']);
      return G.tipo === 'setores' ? grafSetores(g, G, R, tx) : grafPicto(g, G, R, tx, op);
    }
    R.ex = eixoTg(G);
    return G.tipo === 'barras' ? grafBarras(g, G, R, tx, op) : grafColLin(g, G, R, tx, op);
  }
  function grafColLin(g, G, R, tx, op) {
    const ex = R.ex, n = G.cats.length, ns = G.series.length;
    const E = eixoGrade(g, ex, 'v', tx), V = E.V;
    const slot = CW / n, base = ex.cortado ? ex.ini : 0, yb = V(base);
    let yBaixo = V(ex.ini) - 0.45 * tx;
    const xc = i => -CW / 2 + slot * (i + 0.5);
    let altCat = 0;
    const rotCat = [], rotVal = []; // para afastar o nome da categoria do número de um valor negativo
    G.cats.forEach((c, i) => {
      const l = tgTxt(c, { color: '#ffffff', bg: 'rgba(22,58,114,0.9)' }, tx, slot * 0.98, 0.35);
      if (l) { l.position.set(xc(i), yBaixo, Z_FRENTE); l.userData.categoria = i; g.add(l); altCat = Math.max(altCat, l.scale.y); rotCat.push(l); }
    });
    const comValores = G.valores && !op.semValores;
    if (G.tipo === 'colunas') {
      const larg = ns === 1 ? slot * 0.6 : slot * 0.36;
      G.series.forEach((s, j) => s.forEach((vB, i) => {
        const v = numEsc(vB), x = xc(i) + (ns === 1 ? 0 : (j === 0 ? -1 : 1) * larg * 0.55), yv = V(v);
        const b = barraTg(g, x, yb, yv, larg, TG_COR[j], 'v');
        b.userData.barra = i; b.userData.serie = j; b.userData.valor = v;
        if (comValores) {
          const l = tgTxt(fmtEsc(vB), { color: '#ffffff', bg: 'rgba(10,28,58,0.82)' }, tx, ns === 1 ? slot * 0.96 : slot * 0.5, 0.45);
          if (l) { l.position.set(x, v >= base ? yv + 0.3 * tx : yv - 0.3 * tx, Z_FRENTE + 0.1); l.userData.valorBarra = i; l.userData.serie = j; g.add(l); if (refsTg) (refsTg.rotulos = refsTg.rotulos || []).push(l); rotVal.push(l); }
        }
      }));
    } else {
      G.series.forEach((s, j) => {
        const pts = s.map((vB, i) => [xc(i), V(numEsc(vB))]);
        for (let i = 0; i + 1 < pts.length; i++) {
          const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
          if (j === 0) { const m = segmentoTg(g, x1, y1, x2, y2, TG_COR[j], 0.08, Z_FRENTE - 0.05); m.userData.segmento = { serie: j, de: i }; }
          else { // 2ª série: linha tracejada (lida em preto e branco também)
            const L = Math.hypot(x2 - x1, y2 - y1), tr = 0.26, vao = 0.13, ux = (x2 - x1) / L, uy = (y2 - y1) / L;
            for (let t = 0; t < L - 1e-9; t += tr + vao) {
              const t2 = Math.min(L, t + tr);
              const m = segmentoTg(g, x1 + ux * t, y1 + uy * t, x1 + ux * t2, y1 + uy * t2, TG_COR[j], 0.08, Z_FRENTE - 0.05);
              m.userData.segmento = { serie: j, de: i, t0: t / L, t1: t2 / L };
            }
          }
        }
        pts.forEach(([x, y], i) => {
          const m = new THREE.Mesh(j === 0 ? geoDisco() : geoCubo(), matBasico(TG_COR[j]));
          const t = j === 0 ? 0.3 : 0.26; m.scale.set(t, t, j === 0 ? 1 : 0.04);
          m.position.set(x, y, Z_FRENTE); m.userData.ponto = i; m.userData.serie = j; m.userData.valor = numEsc(s[i]);
          g.add(m);
          if (comValores) {
            const outra = ns === 2 ? numEsc(G.series[1 - j][i]) : -Infinity, emCima = numEsc(s[i]) >= outra || (ns === 2 && numEsc(s[i]) === outra && j === 0);
            const l = tgTxt(fmtEsc(s[i]), { color: '#ffffff', bg: 'rgba(10,28,58,0.82)' }, tx, slot * 0.96, 0.45);
            if (l) { l.position.set(x, y + (emCima ? 0.34 : -0.34) * tx, Z_FRENTE + 0.1); l.userData.valorBarra = i; l.userData.serie = j; g.add(l); rotVal.push(l); }
          }
        });
      });
    }
    // 28/12: o número de um valor negativo fica embaixo da coluna (ou do ponto); se ele chega perto
    // dos nomes das categorias, os nomes descem (nunca se tocam: ao menos FOLGA_ROTULOS entre eles).
    if (rotVal.length && rotCat.length) {
      const baseVal = Math.min(...rotVal.map(l => l.position.y - l.scale.y / 2));
      const desce = yBaixo + altCat / 2 + folgaRotulos() * tx - baseVal;
      if (desce > 0) { yBaixo -= desce; rotCat.forEach(l => { l.position.y -= desce; }); }
    }
    const topo = cabecalhoGrafico(g, G, ex, E.xE, comValores ? CH + 0.3 * tx : CH, tx);
    R.caixa = { x0: E.xE - 0.15 - E.largEixo - 0.2, x1: Math.max(E.xD + 0.25, topo.x1 + 0.2), y0: yBaixo - altCat / 2 - 0.25, y1: topo.y1 + 0.15 };
    return R;
  }
  function grafBarras(g, G, R, tx, op) {
    const ex = R.ex, n = G.cats.length, ns = G.series.length;
    const E = eixoGrade(g, ex, 'h', tx), V = E.V;
    const slot = CH / n, base = ex.cortado ? ex.ini : 0, xb = V(base);
    const yc = i => CH - slot * (i + 0.5);
    let largCat = 0, largVal = 0, xCat = V(ex.ini) - 0.25; // xCat: onde terminam (à direita) os nomes
    const rotCat = [], rotVal = [];
    G.cats.forEach((c, i) => {
      const l = tgTxt(c, { color: '#ffffff', bg: 'rgba(22,58,114,0.9)' }, tx, 3.6, 0.4);
      if (l) { l.position.set(xCat - l.scale.x / 2, yc(i), Z_FRENTE); l.userData.categoria = i; g.add(l); largCat = Math.max(largCat, l.scale.x); rotCat.push(l); }
    });
    const larg = ns === 1 ? slot * 0.6 : slot * 0.36;
    G.series.forEach((s, j) => s.forEach((vB, i) => {
      const v = numEsc(vB), y = yc(i) + (ns === 1 ? 0 : (j === 0 ? 1 : -1) * larg * 0.55), xv = V(v);
      const b = barraTg(g, y, xb, xv, larg, TG_COR[j], 'h');
      b.userData.barra = i; b.userData.serie = j; b.userData.valor = v;
      if (G.valores && !op.semValores) {
        const l = tgTxt(fmtEsc(vB), { color: '#ffffff', bg: 'rgba(10,28,58,0.82)' }, tx * (ns === 1 ? 1 : 0.85), null, null);
        l.position.set(v >= base ? xv + 0.15 + l.scale.x / 2 : xv - 0.15 - l.scale.x / 2, y, Z_FRENTE + 0.1);
        l.userData.valorBarra = i; l.userData.serie = j; g.add(l);
        if (refsTg) (refsTg.rotulos = refsTg.rotulos || []).push(l);
        largVal = Math.max(largVal, v >= base ? xv + 0.15 + l.scale.x - E.xD : 0);
        if (v < base) rotVal.push(l);
      }
    }));
    // 28/12: o número de um valor negativo fica à esquerda da barra; se chega perto dos nomes das
    // categorias, os nomes vão mais para a esquerda (nunca se tocam).
    if (rotVal.length && rotCat.length) {
      const esq = Math.min(...rotVal.map(l => l.position.x - l.scale.x / 2));
      const anda = xCat + folgaRotulos() * tx - esq;
      if (anda > 0) { xCat -= anda; rotCat.forEach(l => { l.position.x -= anda; }); }
    }
    const topo = cabecalhoGrafico(g, G, ex, xCat - largCat, E.yT, tx);
    R.caixa = { x0: xCat - largCat - 0.25, x1: Math.max(E.xD + Math.max(0, largVal) + 0.3, V(ex.fim) + 0.4, topo.x1 + 0.2), y0: E.yB - 0.1 - E.altEixo - 0.25, y1: topo.y1 + 0.15 };
    return R;
  }
  function grafSetores(g, G, R, tx) {
    const vals = G.series[0], partes = partesSetores(vals);
    R.partes = partes;
    const RR = 2.9, cx = -2.4, cy = CH / 2;
    const gp = new THREE.Group(); gp.position.set(cx, cy, 0); g.add(gp);
    if (refsTg) refsTg.pizza = gp;
    let acum = { n: 0n, d: 1n };
    const naoZero = vals.filter(v => v > 0n).length;
    partes.forEach((p, i) => {
      if (vals[i] === 0n) return;
      const th = 2 * Math.PI * fracNum(p.f), a0 = Math.PI / 2 - 2 * Math.PI * fracNum(acum), a1 = a0 - th;
      const shape = new THREE.Shape();
      if (p.f.n === p.f.d) shape.absarc(0, 0, RR, 0, 2 * Math.PI, false);
      else { shape.moveTo(0, 0); shape.absarc(0, 0, RR, a0, a1, true); shape.lineTo(0, 0); }
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.24, bevelEnabled: false, curveSegments: Math.max(3, Math.ceil(th / (2 * Math.PI) * 64)) });
      const m = new THREE.Mesh(geo, matCor(corPaleta(i)));
      m.position.z = -0.12; m.userData.setor = i; m.userData.a0 = a0; m.userData.a1 = a1;
      gp.add(m);
      if (naoZero > 1) { const s = segmentoTg(gp, 0, 0, RR * Math.cos(a0), RR * Math.sin(a0), 0x0a1c3a, 0.05, 0.14); s.userData.divisa = i; }
      const am = a0 - th / 2;
      const txt = p.pctT.txt + '%'; // no setor, sem o "≈" (a legenda e o painel dizem quando foi arredondado)
      if (th >= 0.4) {
        const l = tgTxt(txt, { color: '#0a1c3a', bg: 'rgba(253,249,241,0.0)', fontSize: 40 }, tx);
        l.position.set(0.6 * RR * Math.cos(am), 0.6 * RR * Math.sin(am), 0.3); l.userData.pctSetor = i; gp.add(l);
      } else if (th >= 0.12) {
        const l = tgTxt(txt, { color: '#ffffff', bg: 'rgba(10,28,58,0.85)', fontSize: 34 }, tx * 0.85);
        l.position.set((RR + 0.25 + l.scale.x / 2) * Math.cos(am), (RR + 0.25 + l.scale.y / 2) * Math.sin(am), 0.3); l.userData.pctSetor = i; gp.add(l);
      }
      acum = fracSoma(acum, p.f);
    });
    // legenda: ■ Caju — 30%
    const x0L = cx + RR + 0.9, m = G.cats.length, dy = Math.min(0.72 * tx, 2 * RR / Math.max(1, m - 1));
    let largL = 0;
    G.cats.forEach((c, i) => {
      const y = cy + (m - 1) / 2 * dy - i * dy;
      const q = new THREE.Mesh(geoCubo(), matCor(corPaleta(i))); const t = 0.32 * tx;
      q.scale.set(t, t, 0.05); q.position.set(x0L + t / 2, y, 0); g.add(q);
      const l = tgTxt(`${c} — ${partes[i].pctT.exato ? '' : '≈ '}${partes[i].pctT.txt}%`, { color: '#ffffff', bg: 'rgba(10,28,58,0)', fontSize: 36 }, tx * 0.9);
      l.position.set(x0L + t + 0.15 + l.scale.x / 2, y, 0); l.userData.legendaSetor = i; g.add(l);
      largL = Math.max(largL, t + 0.15 + l.scale.x);
    });
    const meiaL = (m - 1) / 2 * dy + 0.3;
    let y1 = Math.max(cy + RR + 0.75, cy + meiaL);
    if (G.series.length === 2 || G.unidade) {
      const l = tgTxt(G.series.length === 2 ? G.nomes[0] : G.unidade, { color: '#cfd9ee', bg: 'rgba(10,28,58,0)', fontSize: 32 }, tx * 0.9);
      l.position.set(x0L + l.scale.x / 2, cy + meiaL + 0.35, 0); l.userData.legendaEixo = true; g.add(l);
      largL = Math.max(largL, l.scale.x); y1 = Math.max(y1, cy + meiaL + 0.35 + l.scale.y / 2 + 0.1);
    }
    R.caixa = { x0: cx - RR - 0.85, x1: x0L + largL + 0.2, y0: Math.min(cy - RR - 0.75, cy - meiaL), y1 };
    return R;
  }
  function grafPicto(g, G, R, tx, op) {
    const vals = G.series[0], N = G.vale || valeAuto(vals), ics = vals.map(v => iconesDe(v, N));
    R.vale = N; R.icones = ics;
    const maxIc = ics.reduce((m, ic) => (ic.total > m ? ic.total : m), 0n);
    if (maxIc > BigInt(TG_TETO_ICONES)) {
      const i = ics.findIndex(ic => ic.total === maxIc);
      R.teto = { i, total: maxIc, sug: valeAuto(vals) };
      return avisoGrafico(g, R, [`${G.cats[i]}: ${fmtBig(maxIc)} ícones numa linha`, `o pictograma desenha até ${TG_TETO_ICONES} ícones por linha.`, `Use cada ícone valendo mais (ex.: ${fmtEsc(R.teto.sug)}).`]);
    }
    const n = G.cats.length, h = Math.min(1.1, (CH - 0.2) / n), pitch = Math.min(h, (CW - 0.4) / Math.max(1, Number(maxIc))), s = pitch * 0.86;
    R.icone = { pitch, s };
    const xs = -CW / 2 + 0.2, mat = matIcone(G.icone);
    let largCat = 0, xFim = xs;
    G.cats.forEach((c, i) => {
      const yc = CH - h * (i + 0.5), ic = ics[i];
      const l = tgTxt(c, { color: '#ffffff', bg: 'rgba(22,58,114,0.9)' }, tx, 3.6, 0.4);
      if (l) { l.position.set(xs - 0.25 - l.scale.x / 2, yc, Z_FRENTE); l.userData.categoria = i; g.add(l); largCat = Math.max(largCat, l.scale.x); }
      const nInt = Number(ic.inteiros);
      for (let k = 0; k < nInt; k++) {
        const m = new THREE.Mesh(geoPlano(), mat);
        m.scale.set(s, s, 1); m.position.set(xs + k * pitch + s / 2, yc, 0.02);
        m.userData.icone = i; m.userData.frac = 1; g.add(m);
      }
      let fim = xs + nInt * pitch;
      if (ic.resto.n > 0n) {
        const f = fracNum(ic.resto), m = new THREE.Mesh(geoIconeCortado(f), mat);
        m.scale.set(s * f, s, 1); m.position.set(fim + s * f / 2, yc, 0.02);
        m.userData.icone = i; m.userData.frac = f; m.userData.fracTxt = fracTexto(ic.resto); g.add(m);
        fim += s * f;
      }
      if (G.valores && !op.semValores) {
        const l = tgTxt(fmtEsc(vals[i]), { color: '#ffffff', bg: 'rgba(10,28,58,0.82)' }, tx * 0.9);
        l.position.set(fim + 0.22 + l.scale.x / 2, yc, Z_FRENTE); l.userData.valorBarra = i; g.add(l);
        fim += 0.22 + l.scale.x;
      }
      xFim = Math.max(xFim, fim);
    });
    // legenda: [ícone] = 10 litros
    const yL = CH - h * n - 0.55 * tx, sl = Math.min(0.7, Math.max(s, 0.45));
    const li = new THREE.Mesh(geoPlano(), mat); li.scale.set(sl, sl, 1); li.position.set(xs + sl / 2, yL, 0.02); li.userData.legendaIcone = true; g.add(li);
    const un = G.unidade ? ' ' + G.unidade.toLocaleLowerCase('pt-BR') : '';
    const lt = tgTxt(`= ${fmtEsc(N)}${un}`, { color: '#ffffff', bg: 'rgba(10,28,58,0)', fontSize: 38 }, tx);
    lt.position.set(xs + sl + 0.15 + lt.scale.x / 2, yL, 0); lt.userData.legendaVale = fmtEsc(N); g.add(lt);
    R.caixa = { x0: xs - 0.25 - largCat - 0.25, x1: Math.max(xFim, xs + sl + 0.15 + lt.scale.x) + 0.3, y0: yL - Math.max(sl, lt.scale.y) / 2 - 0.25, y1: CH + 0.2 };
    return R;
  }

  // ================= Aba 2: cena (gráfico + tabela, ou o desafio) =================
  function uniao(a, b) { return { x0: Math.min(a.x0, b.x0), x1: Math.max(a.x1, b.x1), y0: Math.min(a.y0, b.y0), y1: Math.max(a.y1, b.y1) }; }
  function chaveCaixa(c) { return [c.x0, c.x1, c.y0, c.y1].map(v => v.toFixed(2)).join('|') + '|' + telaEstreita.matches; }
  // Põe a tabela ao lado (tela larga) ou em cima (celular) da caixa `c`; devolve a caixa das duas.
  function porTabelaAoLado(g, T, c, gap) {
    const w = T.userData.larg, h = T.userData.alt;
    if (telaEstreita.matches) T.position.set((c.x0 + c.x1) / 2, c.y1 + gap + h / 2, 0.05);
    else T.position.set(c.x0 - gap - w / 2, (c.y0 + c.y1) / 2, 0.05);
    g.add(T);
    return uniao(c, { x0: T.position.x - w / 2, x1: T.position.x + w / 2, y0: T.position.y - h / 2, y1: T.position.y + h / 2 });
  }
  const AFASTA_3D_TG = 1.16;
  function buildTg() {
    const st = tgSt(), g = new THREE.Group();
    refsTg = { anim: [], pizza: null, rotulos: [] };
    if (!st.linhas.length) return g;
    // na vista 3D, a parte da figura mais perto da câmera cresce: gráfico + tabela (largos) pedem a câmera um pouco mais longe
    if (st.desafio) { const c = construirDesafio(g); enquadrar(c, 'desafio|' + chaveCaixa(c), AFASTA_3D_TG); atualizarTextosTg(null); return g; }
    const G = grafTg();
    const R = desenharGrafico(g, G, {});
    refsTg.R = R;
    let caixa = R.caixa;
    if (st.tabelaNaTela) {
      const T = tabelaMesh(cabTabela(st.duas), linhasTabela(G.cats, G.series), {});
      T.userData.tabelaPrincipal = true;
      caixa = porTabelaAoLado(g, T, caixa, 0.8);
    }
    enquadrar(caixa, chaveCaixa(caixa), AFASTA_3D_TG);
    if (st.anim) animarTg(performance.now(), true);
    atualizarTextosTg(R);
    return g;
  }
  // ---------- desafio "Qual gráfico é este?" ----------
  const LETRAS = 'ABCD';
  function grafDesafio(D, o) {
    const faixa = [].concat(...D.opcoes.map(x => [].concat(...x.series)), ...D.base.series).map(numEsc);
    const valesPicto = [].concat(...D.opcoes.filter(x => x.tipo === 'pictograma').map(x => x.series[0]), D.base.series[0]);
    return Object.assign({}, D.base.G, {
      tipo: o.tipo, series: o.tipo === 'setores' || o.tipo === 'pictograma' ? [o.series[0]] : o.series,
      faixa, cortado: false, valores: false, vale: o.vale || D.base.G.vale || valeAuto(valesPicto.filter(v => v >= 0n)),
    });
  }
  function moldura(g, c, cor, esp) { // retângulo em volta da caixa c
    const z = Z_FRENTE + 0.2;
    [[c.x0, c.y0, c.x1, c.y0], [c.x1, c.y0, c.x1, c.y1], [c.x1, c.y1, c.x0, c.y1], [c.x0, c.y1, c.x0, c.y0]].forEach(([a, b, d, e]) => {
      const m = segmentoTg(g, a, b, d, e, cor, esp, z); m.userData.moldura = true;
    });
  }
  function construirDesafio(g) {
    const st = tgSt(), D = st.desafio, s = 0.5, txm = 1.7, gap = 0.7, faixaLetra = 0.85, faixaMotivo = 0.75;
    const celulas = [];
    // 4 opções: gráficos pequenos (modo 'graficos') ou tabelas (modo 'tabelas')
    D.opcoes.forEach((o, i) => {
      const gm = new THREE.Group();
      let c;
      if (D.modo === 'graficos') {
        const R = desenharGrafico(gm, grafDesafio(D, o), { tx: txm, semValores: true });
        gm.scale.set(s, s, s);
        c = { x0: R.caixa.x0 * s, x1: R.caixa.x1 * s, y0: R.caixa.y0 * s, y1: R.caixa.y1 * s };
        gm.userData.opcao = i; gm.userData.tipo = o.tipo;
      } else {
        const T = tabelaMesh(cabTabela(o.series.length === 2), linhasTabela(D.base.G.cats, o.series), { tx: 0.95 });
        T.userData.opcao = i; gm.add(T);
        c = { x0: -T.userData.larg / 2, x1: T.userData.larg / 2, y0: -T.userData.alt / 2, y1: T.userData.alt / 2 };
      }
      celulas.push({ gm, c, o });
    });
    const w = Math.max(...celulas.map(k => k.c.x1 - k.c.x0)), h = Math.max(...celulas.map(k => k.c.y1 - k.c.y0));
    const cw = w + 0.5, chh = h + faixaLetra + faixaMotivo;
    celulas.forEach((k, i) => {
      const col = i % 2, lin = Math.floor(i / 2);
      const left = col * (cw + gap), top = -lin * (chh + gap);
      const cel = { x0: left, x1: left + cw, y0: top - chh, y1: top };
      k.cel = cel;
      // o conteúdo centrado na faixa do meio da célula
      const cx = (cel.x0 + cel.x1) / 2, cy = top - faixaLetra - h / 2;
      k.gm.position.set(cx - (k.c.x0 + k.c.x1) / 2, cy - (k.c.y0 + k.c.y1) / 2, 0);
      g.add(k.gm);
      const certa = D.certas.includes(i), esc = D.escolha === i;
      let fundo = 'rgba(253,249,241,0.95)', corT = '#0a1c3a', txt = LETRAS[i];
      if (D.revelado) { fundo = certa ? 'rgba(62,207,142,0.97)' : 'rgba(255,122,112,0.95)'; corT = certa ? '#06281a' : '#3a0a0a'; txt = LETRAS[i] + (certa ? ' ✓ combina' : ' ✗'); }
      const L = makeTextSprite(txt, { color: corT, bg: fundo, fontSize: 48, bold: true, scale: escRot() * 1.05 });
      L.position.set(cel.x0 + 0.1 + L.scale.x / 2, top - faixaLetra / 2, Z_FRENTE + 0.2); L.userData.letra = i; g.add(L);
      if (esc) {
        const e = makeTextSprite(D.revelado ? (certa ? 'escolha da turma: acertou!' : 'escolha da turma') : 'escolha da turma', { color: '#3a2900', bg: 'rgba(255,217,61,0.97)', fontSize: 34, bold: true, scale: escRot() * 0.85 });
        e.position.set(cel.x1 - 0.1 - e.scale.x / 2, top - faixaLetra / 2, Z_FRENTE + 0.2); e.userData.escolha = i; g.add(e);
        moldura(g, cel, 0xffd93d, 0.07);
      }
      if (D.revelado) {
        moldura(g, { x0: cel.x0 + 0.08, x1: cel.x1 - 0.08, y0: cel.y0 + 0.08, y1: cel.y1 - 0.08 }, certa ? 0x3ecf8e : 0xff7a70, certa ? 0.1 : 0.05);
        if (!certa) {
          const dif = D.motivos[i];
          const m = rotuloQueCabe(dif.length ? dif[0] + (dif.length > 1 ? ' …' : '') : 'não combina', { color: '#ffffff', bg: 'rgba(120,30,30,0.9)', fontSize: 34, bold: true, scale: escRot() * 0.85 }, cw - 0.2, 0.3);
          if (m) { m.position.set(cx, cel.y0 + faixaMotivo / 2, Z_FRENTE + 0.2); m.userData.motivo = i; g.add(m); }
        }
      }
    });
    let caixa = { x0: 0, x1: 2 * cw + gap, y0: -(2 * chh + gap), y1: 0 };
    // o lado "1": a tabela (modo 'graficos') ou o gráfico (modo 'tabelas')
    if (D.modo === 'graficos') {
      const T = tabelaMesh(cabTabela(D.base.series.length === 2), linhasTabela(D.base.G.cats, D.base.series), { tx: 1.05 });
      T.userData.tabelaPrincipal = true;
      caixa = porTabelaAoLado(g, T, caixa, 1.0);
    } else {
      const gg = new THREE.Group();
      const R = desenharGrafico(gg, Object.assign({}, D.base.G, { valores: false, cortado: false }), {});
      gg.userData.graficoPrincipal = true;
      const c = R.caixa, alvo = telaEstreita.matches
        ? { x: (caixa.x0 + caixa.x1) / 2 - (c.x0 + c.x1) / 2, y: caixa.y1 + 1.0 - c.y0 }
        : { x: caixa.x0 - 1.0 - c.x1, y: (caixa.y0 + caixa.y1) / 2 - (c.y0 + c.y1) / 2 };
      gg.position.set(alvo.x, alvo.y, 0);
      g.add(gg);
      caixa = uniao(caixa, { x0: c.x0 + alvo.x, x1: c.x1 + alvo.x, y0: c.y0 + alvo.y, y1: c.y1 + alvo.y });
    }
    return caixa;
  }

  // ---------------- Animação: as colunas crescem / os setores abrem ao trocar o tipo ----------------
  const DUR_TG = 450;
  function animarTg(agora, soPosicionar) {
    const st = tgSt(), a = st.anim;
    if (!a || !refsTg) return;
    const p = a.dur > 0 ? Math.min(1, Math.max(0, (agora - a.t0) / a.dur)) : 1, e = suave(p);
    refsTg.anim.forEach(r => {
      const alt = Math.max(1e-4, r.alt * e), pos = r.base + (r.meio - r.base) * e;
      if (r.ori === 'v') { r.m.scale.y = alt; r.m.position.y = pos; } else { r.m.scale.x = alt; r.m.position.x = pos; }
    });
    if (refsTg.pizza) refsTg.pizza.scale.setScalar(Math.max(0.001, e));
    (refsTg.rotulos || []).forEach(o => { o.visible = p >= 1; });
    if (soPosicionar) return;
    pedirRender();
    if (p >= 1) { st.anim = null; rebuild(); }
  }
  function terminarAnimTg() { const st = tgSt(); if (st.anim) { st.anim = null; } }

  // ================= Aba 2: painel =================
  function fmtNumTg(v, casas) { return Lab.fmtE(v, casas); }
  function linhaPasso(ex) { // "de 0 a 50, de 10 em 10 (cada linha da grade vale 5)"
    const c = ex.casas, g = ex.meio ? ` (cada linha da grade vale ${fmtNumTg(ex.grade, c + 1)})` : '';
    return `de ${fmtNumTg(ex.ini, c)} a ${fmtNumTg(ex.fim, c)}, de ${fmtNumTg(ex.passo, c)} em ${fmtNumTg(ex.passo, c)}${g}`;
  }
  function textoCortado(G, ex) {
    const vals = [].concat(...G.series), mx = maxBig(vals), mn = minBig(vals);
    const ini = BigInt(Math.round(ex.ini * ESC_N));
    const vis = fracao(mx - ini, mn - ini), real = fracao(mx, mn);
    const nome = G.tipo === 'barras' ? 'a barra' : 'a coluna', maior = G.tipo === 'barras' ? 'mais comprida' : 'mais alta';
    const vezes = f => medidaCurta(f) + (fracNum(f) < 2 ? ' vez' : ' vezes');
    if (G.tipo === 'linhas') return `⚠ Eixo cortado: começa em ${fmtEsc(ini)}, e não no 0. A linha atravessa o gráfico quase de baixo a cima, mas de ${fmtEsc(mn)} a ${fmtEsc(mx)} a diferença é só ${fmtEsc(mx - mn)}: a subida e a descida parecem maiores do que são.`;
    return `⚠ Eixo cortado: começa em ${fmtEsc(ini)}, e não no 0. Na tela, ${nome} de ${fmtEsc(mx)} fica ${medidaCurta(vis)} vezes ${maior} que a de ${fmtEsc(mn)} (${fmtEsc(mx - ini)} ÷ ${fmtEsc(mn - ini)}), mas ${fmtEsc(mx)} é só ${vezes(real)} ${fmtEsc(mn)}. Um eixo que não começa no zero engana a comparação.`;
  }
  function atualizarTextosTg(R) {
    const st = tgSt(), d = document, G = grafTg();
    const D = st.desafio;
    d.getElementById('tgStatTipo').textContent = D ? (D.modo === 'graficos' ? 'Desafio: 1 tabela, 4 gráficos' : 'Desafio: 1 gráfico, 4 tabelas') : TG_NOME_TIPO[st.tipo];
    const tot = G.series.map(s => fmtEsc(somaBig(s)));
    d.getElementById('tgStatTotal').textContent = G.series.length === 2 ? `${G.nomes[0]} ${tot[0]} · ${G.nomes[1]} ${tot[1]}` : tot[0];
    let escala = '—';
    if (R && R.ex) escala = (R.ex.cortado ? 'eixo cortado: ' : '') + linhaPasso(R.ex);
    else if (R && R.vale) escala = `cada ícone vale ${fmtEsc(R.vale)}`;
    else if (R && R.partes) escala = 'círculo = total = 100% = 360°';
    d.getElementById('tgStatEscala').textContent = escala;
    // tabela do painel (com as contas do tipo de gráfico)
    const set = st.tipo === 'setores' && R && R.partes, pic = st.tipo === 'pictograma' && R && R.icones;
    const cab = cabTabela(st.duas).map(escHtml);
    let html = '<table class="tg-tab"><thead><tr>' + cab.map(c => `<th>${c}</th>`).join('') + (set ? '<th>Parte</th><th>%</th><th>Ângulo</th>' : '') + (pic ? '<th>Ícones</th>' : '') + '</tr></thead><tbody>';
    G.cats.forEach((c, i) => {
      html += `<tr><td>${escHtml(c)}</td>` + G.series.map(s => `<td>${fmtEsc(s[i])}</td>`).join('');
      if (set) { const p = R.partes[i]; html += `<td>${fracTexto(p.f)}</td><td>${p.pctT.exato ? '' : '≈ '}${p.pctT.txt}%</td><td>${p.angT.exato ? '' : '≈ '}${p.angT.txt}°</td>`; }
      if (pic) html += `<td>${textoIcones(R.icones[i])}</td>`;
      html += '</tr>';
    });
    html += '</tbody><tfoot><tr><td>Total</td>' + tot.map(t => `<td>${t}</td>`).join('') + (set ? '<td>1</td><td>100%</td><td>360°</td>' : '') + (pic ? '<td></td>' : '') + '</tr></tfoot></table>';
    d.getElementById('tgTabelaBox').innerHTML = html;
    // como ler
    const lin = [];
    if (D) lin.push(D.modo === 'graficos' ? 'Cada gráfico (A, B, C, D) foi feito com uma tabela. Só um deles combina com a tabela: confira categoria por categoria, lendo a escala.' : 'Cada tabela (A, B, C, D) daria um gráfico. Só uma tem os dados do gráfico: leia o gráfico na escala e compare.');
    else {
      lin.push(TG_DICA_TIPO[st.tipo]);
      if (R && R.ex) {
        lin.push(`<b>Escala:</b> ${linhaPasso(R.ex)}.` + (R.ex.meio ? ' A linha sem número fica no meio de dois números do eixo.' : ''));
        if (R.ex.cortado) lin.push(textoCortado(G, R.ex));
      }
      if (set) {
        const p0 = R.partes.findIndex((p, i) => G.series[0][i] > 0n), p = R.partes[p0], t = somaBig(G.series[0]);
        lin.push(`<b>Ângulo de cada setor</b> = valor ÷ total × 360°. Ex.: ${escHtml(G.cats[p0])}: ${fmtEsc(G.series[0][p0])} ÷ ${fmtEsc(t)} × 360° = ${fracTexto(p.f)} × 360° ${p.angT.exato ? '=' : '≈'} ${p.angT.txt}°.`);
        const soma = somaPctEscrita(R.partes);
        if (R.partes.some(q => !q.pctT.exato)) lin.push(`As porcentagens com ≈ foram arredondadas para 1 casa; ${soma === 10000n ? 'mesmo assim, a soma dá 100%.' : `por isso, somadas, dão ${fmtDecimal(soma, 2).replace(/,?0+$/, '')}% (sem arredondar, a soma é exatamente 100%).`}`);
        if (st.duas) lin.push(`Setores mostram uma coluna de valores só: mostrei a 1ª (${escHtml(G.nomes[0])}).`);
      }
      if (pic) {
        const i = R.icones.findIndex(ic => ic.resto.n > 0n), k = i >= 0 ? i : 0;
        lin.push(`<b>Cada ícone vale ${fmtEsc(R.vale)}.</b> Ex.: ${escHtml(G.cats[k])}: ${fmtEsc(G.series[0][k])} ÷ ${fmtEsc(R.vale)} = ${medidaTexto(R.icones[k].q)} → ${textoIcones(R.icones[k])}.` + (R.icones.some(ic => ic.resto.n > 0n) ? ` Um pedaço de ícone vale o mesmo pedaço de ${fmtEsc(R.vale)} (meio ícone = ${medidaCurta(fracao(R.vale, 2n * ESC))}).` : ''));
        if (st.duas) lin.push(`O pictograma mostra uma coluna de valores só: mostrei a 1ª (${escHtml(G.nomes[0])}).`);
      }
    }
    d.getElementById('tgComoLer').innerHTML = lin.map(t => `<div class="linha">${t}</div>`).join('');
    // 28/12: no desafio, a tabela e o "como ler" do gráfico principal saem do painel (a tabela daria a
    // resposta no modo "1 gráfico, 4 tabelas"; a dica do desafio vai para a caixa do desafio): assim a
    // revelação, com as 4 justificativas, cabe no painel sem rolar (1366×768 e 1920×1080).
    d.getElementById('tgTabelaBox').classList.toggle('hidden', !!D);
    d.getElementById('tgComoLer').classList.toggle('hidden', !!D);
    d.getElementById('tgLinhaEscala').classList.toggle('hidden', !!D); // no desafio a escala é a de cada gráfico
    // avisos do gráfico e da escala
    const avTipo = d.getElementById('tgTipoAviso');
    avTipo.textContent = !D && R && R.aviso && !R.teto ? '⚠ ' + R.aviso.join(' ') : '';
    avTipo.classList.toggle('aviso-erro', !!avTipo.textContent);
    const avEsc = d.getElementById('tgEscalaAviso');
    let info = '';
    if (!D && R && R.ex) {
      const ex = R.ex;
      if (ex.info.excesso) { const e = ex.info.excesso; info = `Com passo ${fmtEsc(st.passo)}, o eixo de ${fmtNumTg(e.ini, e.casas)} a ${fmtNumTg(e.fim, e.casas)} teria ${fmtBig(BigInt(e.marcas))} marcas: o gráfico mostra até ${TG_TETO_MARCAS}. Usei o passo automático (${fmtNumTg(ex.passo, ex.casas)}).`; }
      if (st.cortado && ex.info.naoCorta) info += (info ? ' ' : '') + 'Aqui não dá para cortar o eixo: há valor zero ou negativo, ou o começo cairia no 0. O eixo continua começando no 0.';
      if (st.meio && !ex.meio) info += (info ? ' ' : '') + 'Com mais de 25 marcas no eixo, a linha do meio fica de fora (a grade ficaria cheia demais).';
    }
    avEsc.textContent = info;
    const avVale = d.getElementById('tgValeAviso');
    if (!d.getElementById('tgValeInput').classList.contains('campo-invalido')) {
      avVale.classList.remove('aviso-erro');
      avVale.textContent = !D && R && R.teto ? `Com cada ícone valendo ${fmtEsc(R.vale)}, ${G.cats[R.teto.i]} precisaria de ${fmtBig(R.teto.total)} ícones numa linha: o pictograma desenha até ${TG_TETO_ICONES}. Use um valor maior para o ícone (ex.: ${fmtEsc(R.teto.sug)}).` : '';
    }
    atualizarBotoesTg();
    atualizarDesafioUI();
    // pílula do topo
    const titulo = st.titulo || 'Sua tabela';
    updateShapeNameBanner(D ? (D.modo === 'graficos' ? 'Qual gráfico representa a tabela?' : 'Qual tabela tem os dados do gráfico?') : titulo + ' — ' + TG_NOME_TIPO[st.tipo]);
  }
  function atualizarBotoesTg() {
    const st = tgSt(), d = document, comEixo = st.tipo !== 'setores' && st.tipo !== 'pictograma';
    d.querySelectorAll('.tg-tipo-btn').forEach(b => { const a = b.dataset.tipo === st.tipo; b.classList.toggle('active', a); b.setAttribute('aria-pressed', a ? 'true' : 'false'); });
    const liga = (id, on, txtOn, txtOff) => { const b = d.getElementById(id); b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); if (txtOn) b.textContent = on ? txtOn : txtOff; };
    liga('tgMeioBtn', st.meio);
    liga('tgCortadoBtn', st.cortado, '✂ Eixo cortado (ligado)', '✂ Eixo cortado');
    liga('tgValoresBtn', st.valores);
    liga('tgTabelaTelaBtn', st.tabelaNaTela);
    liga('tgDuasBtn', st.duas, '− Tirar a 2ª coluna de valores', '+ 2ª coluna de valores (comparar dois grupos)');
    ['tgMeioBtn', 'tgCortadoBtn', 'tgPassoInput', 'tgPassoAutoBtn'].forEach(id => { d.getElementById(id).disabled = !comEixo; });
    d.getElementById('tgEscalaGrupo').classList.toggle('hidden', !comEixo);
    d.getElementById('tgPictoGrupo').classList.toggle('hidden', st.tipo !== 'pictograma');
    d.getElementById('tgTipoDica').textContent = TG_DICA_TIPO[st.tipo];
    d.getElementById('tgCabS2').classList.toggle('hidden', !st.duas);
    d.getElementById('tgLinhaBtn').disabled = st.linhasTxt.length >= TG_TETO_LINHAS;
  }
  function atualizarDesafioUI() {
    const st = tgSt(), D = st.desafio, d = document;
    d.getElementById('tgDesafioJogo').classList.toggle('hidden', !D);
    const box = d.getElementById('tgDesafioBox');
    if (!D) { box.classList.add('hidden'); box.innerHTML = ''; return; }
    d.querySelectorAll('.tg-escolha').forEach(b => {
      const i = +b.dataset.i, a = D.escolha === i;
      b.classList.toggle('active', a); b.setAttribute('aria-pressed', a ? 'true' : 'false');
      b.classList.toggle('btn-verde', D.revelado && D.certas.includes(i));
    });
    d.getElementById('tgRevelarBtn').disabled = D.revelado;
    box.classList.remove('hidden');
    const pergunta = D.modo === 'graficos' ? 'Qual gráfico representa a tabela?' : 'Qual tabela tem os dados do gráfico?';
    // revelado, a pergunta fica só na pílula do topo (o painel guarda o espaço para as justificativas)
    let html = D.revelado ? '' : `<b>${pergunta}</b>`;
    if (!D.revelado) html += '<div class="linha">' + (D.modo === 'graficos' ? 'Cada gráfico (A, B, C, D) foi feito com uma tabela; só um combina com a tabela: confira categoria por categoria, lendo a escala.' : 'Cada tabela (A, B, C, D) daria um gráfico; só uma tem os dados do gráfico: leia o gráfico na escala e compare.') + '</div><div class="linha">A turma escolhe A, B, C ou D (toque na letra, no painel). Depois toque em <b>Revelar</b>.</div>';
    else {
      const c = D.certas.map(i => LETRAS[i]);
      let cortou = false;
      html += '<div class="resposta">' + (c.length === 1 ? `Combina: <b>${c[0]}</b>.` : c.length ? `Combinam: <b>${listaE(c)}</b>.` : 'Nenhuma opção combina.') + '</div>';
      html += D.opcoes.map((o, i) => {
        if (D.certas.includes(i)) return `<div class="linha">✓ <b>${LETRAS[i]}</b>: os mesmos dados${D.modo === 'graficos' && o.tipo === 'setores' ? ' (as mesmas partes do total)' : ''}.</div>`;
        const r = resumoMotivos(D.motivos[i], D.verTudo);
        if (r.resto) cortou = true;
        return `<div class="linha">✗ <b>${LETRAS[i]}</b>: ${escHtml(r.txt)}.</div>`;
      }).join('');
      if (D.escolha !== null) html += `<div class="linha">${D.certas.includes(D.escolha) ? `A turma escolheu ${LETRAS[D.escolha]}: acertou!` : `A turma escolheu ${LETRAS[D.escolha]}; a certa é ${listaE(c)}.`}</div>`;
      if (cortou || D.verTudo) html += `<button class="ctrl-btn" id="tgVerTudoBtn" aria-expanded="${D.verTudo ? 'true' : 'false'}">${D.verTudo ? '▴ Ver menos' : '▾ Ver todas as diferenças'}</button>`;
    }
    box.innerHTML = html;
    const ver = box.querySelector('#tgVerTudoBtn');
    if (ver) ver.addEventListener('click', () => { D.verTudo = !D.verTudo; atualizarDesafioUI(); });
  }
  // Justificativa de uma opção errada: as diferenças, até ~48 letras (sempre a 1ª); o resto vira
  // "e mais N", que o botão "Ver todas as diferenças" mostra (28/12: o painel cabe sem rolar).
  const MAX_MOTIVO = 48;
  function resumoMotivos(m, tudo) {
    if (!m.length) return { txt: 'não combina', resto: 0 };
    if (tudo || m.length === 1) return { txt: listaE(m), resto: 0 };
    let k = 1;
    while (k < m.length && m.slice(0, k + 1).join(', ').length <= MAX_MOTIVO) k++;
    if (k === m.length) return { txt: listaE(m), resto: 0 };
    const resto = m.length - k;
    return { txt: m.slice(0, k).join(', ') + ` e mais ${resto}`, resto };
  }

  // ================= Aba 2: caixas da tabela =================
  function validarTabelaTg(linhasTxt, duas) {
    const erros = linhasTxt.map(() => ({ c: '', v: '', v2: '' }));
    const linhas = [];
    const vistos = new Map();
    const valor = (t) => validarValor(String(t == null ? '' : t).trim().replace(/\s*%$/, ''));
    linhasTxt.forEach((l, i) => {
      const c = String(l.c == null ? '' : l.c).trim();
      if (!c) erros[i].c = 'Digite o nome da categoria.';
      else if (c.length > MAX_ROTULO) erros[i].c = `Use um nome curto (até ${MAX_ROTULO} letras).`;
      else { const k = c.toLocaleLowerCase('pt-BR'); if (vistos.has(k)) erros[i].c = 'Categoria repetida: junte as duas linhas numa só.'; else vistos.set(k, i); }
      const r = valor(l.v); if (r.erro) erros[i].v = r.erro;
      let r2 = { s: null };
      if (duas) { r2 = valor(l.v2); if (r2.erro) erros[i].v2 = r2.erro; }
      linhas.push({ c, s: r.s, s2: r2.s });
    });
    const ok = erros.every(e => !e.c && !e.v && !e.v2);
    return { ok, erros, linhas };
  }
  function renderTabelaTg() {
    const st = tgSt(), box = document.getElementById('tgTabela');
    const so1 = st.linhasTxt.length <= 1;
    box.innerHTML = st.linhasTxt.map((l, i) => `<div class="mmm-linha tg-linha"><input type="text" class="campo tg-c" autocomplete="off" data-i="${i}" value="${escHtml(l.c)}" aria-label="Categoria da linha ${i + 1}"><input type="text" class="campo tg-v" inputmode="decimal" autocomplete="off" data-i="${i}" value="${escHtml(l.v)}" aria-label="Valor da linha ${i + 1}">` +
      (st.duas ? `<input type="text" class="campo tg-v2" inputmode="decimal" autocomplete="off" data-i="${i}" value="${escHtml(l.v2 == null ? '' : l.v2)}" aria-label="Segundo valor da linha ${i + 1}">` : '') +
      `<button class="mmm-tirar tg-tirar" data-i="${i}" aria-label="Tirar a linha ${i + 1}" title="Tirar esta linha"${so1 ? ' disabled' : ''}>×</button></div>`).join('');
    const campos = () => ['tg-c', 'tg-v', 'tg-v2'].map(k => Array.from(box.querySelectorAll('.' + k)));
    const aplicar = (final) => {
      const s2 = tgSt(), [cs, vs, v2s] = campos();
      cs.forEach(inp => { s2.linhasTxt[+inp.dataset.i].c = inp.value; });
      vs.forEach(inp => { s2.linhasTxt[+inp.dataset.i].v = inp.value; });
      v2s.forEach(inp => { s2.linhasTxt[+inp.dataset.i].v2 = inp.value; });
      const r = validarTabelaTg(s2.linhasTxt, s2.duas);
      [[cs, 'c'], [vs, 'v'], [v2s, 'v2']].forEach(([lista, k]) => lista.forEach(inp => { const e = r.erros[+inp.dataset.i][k]; if (!e) marcar(inp, ''); else if (final) marcar(inp, e); }));
      mostrarAvisos(document.getElementById('tgTabelaAviso'), cs.concat(vs, v2s), '');
      if (!r.ok) return;
      if (final) {
        vs.forEach(inp => { inp.value = fmtEsc(r.linhas[+inp.dataset.i].s); s2.linhasTxt[+inp.dataset.i].v = inp.value; });
        v2s.forEach(inp => { inp.value = fmtEsc(r.linhas[+inp.dataset.i].s2); s2.linhasTxt[+inp.dataset.i].v2 = inp.value; });
        cs.forEach(inp => { inp.value = r.linhas[+inp.dataset.i].c; s2.linhasTxt[+inp.dataset.i].c = inp.value; });
      }
      const nova = JSON.stringify(r.linhas.map(l => [l.c, String(l.s), String(l.s2)]));
      const velha = JSON.stringify(s2.linhas.map(l => [l.c, String(l.s), String(l.s2)]));
      if (nova !== velha) { s2.linhas = r.linhas; mudouTg(); limparExemploTg(); rebuildNoQuadro(); }
    };
    campos().forEach(lista => lista.forEach(inp => {
      inp.addEventListener('input', () => aplicar(false));
      inp.addEventListener('change', () => aplicar(true));
    }));
    box.querySelectorAll('.tg-tirar').forEach(b => b.addEventListener('click', () => {
      const s2 = tgSt();
      if (s2.linhasTxt.length <= 1) return;
      s2.linhasTxt.splice(parseInt(b.dataset.i, 10), 1);
      renderTabelaTg(); aplicarTabelaTgDoTexto();
    }));
    document.getElementById('tgLinhaBtn').disabled = st.linhasTxt.length >= TG_TETO_LINHAS;
  }
  function aplicarTabelaTgDoTexto() {
    const st = tgSt(), r = validarTabelaTg(st.linhasTxt, st.duas), box = document.getElementById('tgTabela');
    const todos = [];
    [['tg-c', 'c'], ['tg-v', 'v'], ['tg-v2', 'v2']].forEach(([cl, k]) => box.querySelectorAll('.' + cl).forEach(inp => { marcar(inp, r.erros[+inp.dataset.i][k]); todos.push(inp); }));
    mostrarAvisos(document.getElementById('tgTabelaAviso'), todos, '');
    if (r.ok) { st.linhas = r.linhas; mudouTg(); limparExemploTg(); }
    rebuild();
  }
  function novaLinhaTg() {
    const st = tgSt(), aviso = document.getElementById('tgTabelaAviso');
    if (st.linhasTxt.length >= TG_TETO_LINHAS) { aviso.textContent = `⚠ A tabela tem no máximo ${TG_TETO_LINHAS} linhas (com mais, os nomes não cabem embaixo das colunas e os setores ficam finos demais).`; aviso.classList.add('aviso-erro'); return; }
    let k = st.linhasTxt.length + 1, nome = 'Item ' + k;
    const usados = new Set(st.linhasTxt.map(l => String(l.c).trim().toLocaleLowerCase('pt-BR')));
    while (usados.has(nome.toLocaleLowerCase('pt-BR'))) nome = 'Item ' + (++k);
    st.linhasTxt.push({ c: nome, v: '1', v2: st.duas ? '1' : null });
    renderTabelaTg(); aplicarTabelaTgDoTexto();
  }
  function alternarDuas() {
    const st = tgSt();
    st.duas = !st.duas;
    if (st.duas) { st.linhasTxt.forEach(l => { if (l.v2 == null || l.v2 === '') l.v2 = l.v; }); if (!st.cab.s2) { st.cab.s2 = 'Grupo 2'; document.getElementById('tgCabS2').value = st.cab.s2; } }
    renderTabelaTg(); aplicarTabelaTgDoTexto();
  }
  function usarTabelaTexto() {
    const inp = document.getElementById('tgListaInput'), aviso = document.getElementById('tgListaAviso');
    const itens = lerTabelaTexto(inp.value);
    let erro = '';
    if (!itens.length) erro = 'Digite pelo menos uma linha (ex.: Caju: 9; Manga: 12).';
    else if (itens.some(x => x.ruim || !x.v)) erro = 'Escreva cada linha com o nome e o valor, separados por dois-pontos, e as linhas separadas por ponto e vírgula (ex.: Caju: 9; Manga: 12). Para duas colunas: 6º: 15 / 13.';
    else if (itens.length > TG_TETO_LINHAS) erro = `Use até ${TG_TETO_LINHAS} linhas.`;
    else if (itens.some(x => x.v2 !== null) && itens.some(x => x.v2 === null)) erro = 'Com duas colunas de valores, escreva os dois em todas as linhas (ex.: 6º: 15 / 13).';
    let r = null;
    if (!erro) {
      const duas = itens[0].v2 !== null;
      r = validarTabelaTg(itens, duas);
      if (!r.ok) { const e = r.erros.map((x, i) => (x.c || x.v || x.v2) ? `${itens[i].c || 'linha ' + (i + 1)}: ${x.c || x.v || x.v2}` : '').filter(Boolean); erro = e.slice(0, 2).join(' '); }
      else { carregarTabelaTg(itens.map(x => duas ? [x.c, x.v, x.v2] : [x.c, x.v]), null, null); }
    }
    if (erro) { marcarCampo(inp, aviso, erro); return; }
    marcarCampo(inp, aviso, '', `Tabela com ${fmtBig(BigInt(itens.length))} ${itens.length === 1 ? 'linha' : 'linhas'}.`);
  }
  function sortearTabelaTg() {
    const nomes = ['Caju', 'Manga', 'Goiaba', 'Acerola', 'Cajá', 'Coco', 'Graviola', 'Siriguela'];
    embaralhar(nomes, rnd);
    const n = 4 + Math.floor(rnd() * 3);
    carregarTabelaTg(nomes.slice(0, n).map(c => [c, 1 + Math.floor(rnd() * 20)]), 'Valores sorteados', null);
  }
  function limparExemploTg() { document.getElementById('tgExemplo').value = ''; }
  // Carrega uma tabela: linhas [[categoria, valor], …] ou [[categoria, valor, valor 2], …]; cab: [categoria, série 1, série 2].
  function carregarTabelaTg(linhas, titulo, cab) {
    const st = tgSt();
    terminarAnimTg();
    st.duas = linhas.length > 0 && linhas[0].length > 2;
    const txt = v => (typeof v === 'number' ? fmtEsc(escalaDeNumero(v)) : String(v));
    st.linhasTxt = linhas.map(l => ({ c: String(l[0]), v: txt(l[1]), v2: st.duas ? txt(l[2]) : null }));
    if (cab) { st.cab = { c: cab[0] || '', s1: cab[1] || '', s2: cab[2] || '' }; ['tgCabC', 'tgCabS1', 'tgCabS2'].forEach((id, k) => { document.getElementById(id).value = [st.cab.c, st.cab.s1, st.cab.s2][k]; }); }
    if (titulo !== null) { st.titulo = titulo || ''; document.getElementById('tgTitulo').value = st.titulo; }
    const r = validarTabelaTg(st.linhasTxt, st.duas);
    st.linhas = r.linhas;
    st.linhasTxt.forEach((l, i) => { if (r.linhas[i].s !== null && !r.erros[i].v) l.v = fmtEsc(r.linhas[i].s); if (st.duas && r.linhas[i].s2 !== null && !r.erros[i].v2) l.v2 = fmtEsc(r.linhas[i].s2); });
    mudouTg();
    ['tgTabelaAviso', 'tgListaAviso'].forEach(id => { const a = document.getElementById(id); a.textContent = ''; a.classList.remove('aviso-erro'); });
    marcar(document.getElementById('tgListaInput'), '');
    renderTabelaTg(); rebuild();
  }
  function carregarExemploTg(chave) {
    const ex = EXEMPLOS_TG[chave];
    if (!ex) return;
    const st = tgSt();
    st.tipo = ex.tipo; st.icone = ex.icone || '🙂'; st.vale = ex.vale ? escalaDeNumero(ex.vale) : null;
    st.passo = null; st.meio = false; st.cortado = false;
    document.getElementById('tgIcone').value = st.icone;
    document.getElementById('tgValeInput').value = st.vale ? fmtEsc(st.vale) : '';
    document.getElementById('tgPassoInput').value = '';
    ['tgValeInput', 'tgPassoInput'].forEach(id => marcar(document.getElementById(id), ''));
    ['tgValeAviso', 'tgPassoAviso'].forEach(id => { const a = document.getElementById(id); a.textContent = ''; a.classList.remove('aviso-erro'); });
    carregarTabelaTg(ex.linhas, ex.titulo, ex.cab);
    document.getElementById('tgExemplo').value = chave;
  }
  function escolherTipo(tipo) {
    const st = tgSt();
    if (!TG_TIPOS.includes(tipo)) return;
    const mudou = st.tipo !== tipo;
    st.tipo = tipo; st.desafio = null;
    terminarAnimTg();
    if (mudou && !movimentoReduzido() && (tipo === 'colunas' || tipo === 'barras' || tipo === 'setores')) st.anim = { t0: performance.now(), dur: DUR_TG };
    rebuild();
  }
  function definirPasso(txt) { // '' = automático
    const st = tgSt(), inp = document.getElementById('tgPassoInput'), aviso = document.getElementById('tgPassoAviso');
    if (String(txt == null ? '' : txt).trim() === '') { st.passo = null; marcarCampo(inp, aviso, ''); inp.value = ''; st.desafio = null; rebuild(); return; }
    const r = validarValor(txt);
    if (r.erro) { marcarCampo(inp, aviso, r.erro); return; }
    if (r.s <= 0n) { marcarCampo(inp, aviso, 'O passo tem de ser maior que 0 (ex.: 5).'); return; }
    marcarCampo(inp, aviso, '');
    inp.value = fmtEsc(r.s);
    st.passo = r.s; st.desafio = null; rebuild();
  }
  function definirVale(txt) {
    const st = tgSt(), inp = document.getElementById('tgValeInput'), aviso = document.getElementById('tgValeAviso');
    if (String(txt == null ? '' : txt).trim() === '') { st.vale = null; marcarCampo(inp, aviso, ''); inp.value = ''; st.desafio = null; rebuild(); return; }
    const r = validarValor(txt);
    if (r.erro) { marcarCampo(inp, aviso, r.erro); return; }
    if (r.s <= 0n) { marcarCampo(inp, aviso, 'Cada ícone tem de valer mais que 0 (ex.: 5).'); return; }
    marcarCampo(inp, aviso, '');
    inp.value = fmtEsc(r.s);
    st.vale = r.s; st.desafio = null; rebuild();
  }
  function alternarTg(chave) { const st = tgSt(); st[chave] = !st[chave]; st.desafio = null; terminarAnimTg(); rebuild(); }

  // ---------------- Desafio "Qual gráfico é este?" ----------------
  // modo 'graficos': a tabela e 4 gráficos; 'tabelas': o gráfico e 4 tabelas. Sem `fixo`, as 3 opções
  // erradas são sorteadas com os erros comuns; com `fixo` (modo aula, testes), vêm prontas:
  // { opcoes: [{ tipo?, series: [[números], …], vale? }] }. Em todos os casos o LABORATÓRIO decide
  // qual opção combina, comparando os dados (setores: as partes do total).
  function iniciarDesafio(modo, fixo) {
    const st = tgSt(), aviso = document.getElementById('tgDesafioAviso');
    terminarAnimTg();
    const G = grafTg();
    const avisa = t => { aviso.textContent = '⚠ ' + t; aviso.classList.add('aviso-erro'); return false; };
    aviso.textContent = ''; aviso.classList.remove('aviso-erro');
    if (G.cats.length < 2) return avisa('Para o desafio, a tabela precisa de pelo menos 2 linhas.');
    const so1 = G.tipo === 'setores' || G.tipo === 'pictograma';
    const base = { G: Object.assign({}, G, { valores: false, cortado: false }), series: so1 ? [G.series[0]] : G.series };
    base.G.series = base.series;
    if (so1 && (base.series[0].some(v => v < 0n) || somaBig(base.series[0]) === 0n)) return avisa('Com esses valores não dá para fazer ' + (G.tipo === 'setores' ? 'gráfico de setores' : 'pictograma') + ': veja o aviso do gráfico.');
    let opcoes;
    if (fixo) opcoes = fixo.opcoes.map(o => ({ tipo: o.tipo || G.tipo, series: o.series.map(s => s.map(v => (typeof v === 'bigint' ? v : escalaDeNumero(v)))), vale: o.vale != null ? escalaDeNumero(o.vale) : null }));
    else {
      let g;
      if (G.tipo === 'pictograma') g = G.vale || valeAuto(base.series[0]);
      else if (G.tipo === 'setores') { const mx = maxBig(base.series[0]); g = mx / 4n / ESC * ESC; if (g === 0n) g = mx / 4n > 0n ? mx / 4n : 1n; }
      else { const ex = eixoTg(Object.assign({}, G, { cortado: false })); g = BigInt(Math.max(1, Math.round(ex.grade * ESC_N))); }
      const dist = distratoresTg(G.tipo, base.series, g, rnd);
      if (dist.length < 3) return avisa('Não consegui montar 3 opções diferentes com esses dados: mude algum valor e tente de novo.');
      const certa = Math.floor(rnd() * 4);
      const series = dist.slice(); series.splice(certa, 0, base.series.map(s => s.slice()));
      opcoes = series.map(s => ({ tipo: G.tipo, series: s, vale: G.tipo === 'pictograma' ? (G.vale || null) : null }));
    }
    const D = { modo, base, opcoes, escolha: null, revelado: false };
    D.certas = opcoes.map((o, i) => (combinaTg(o.tipo, base.series, o.series) ? i : -1)).filter(i => i >= 0);
    D.motivos = opcoes.map(o => diferencasTg(o.tipo, G.cats, G.nomes, base.series, o.series, fmtEsc));
    st.desafio = D;
    rebuild();
    return true;
  }
  function escolherDesafio(i) { const D = tgSt().desafio; if (!D || D.revelado) return; D.escolha = D.escolha === i ? null : i; rebuild(); }
  function revelarDesafio() { const D = tgSt().desafio; if (!D) return; D.revelado = true; rebuild(); }
  function sairDesafio() { const st = tgSt(); st.desafio = null; document.getElementById('tgDesafioAviso').textContent = ''; rebuild(); }
  function outroDesafio() { const D = tgSt().desafio; iniciarDesafio(D ? D.modo : 'graficos'); }

  // ---------------- Ligações dos controles da aba 2 ----------------
  document.getElementById('tgExemplo').addEventListener('change', () => carregarExemploTg(document.getElementById('tgExemplo').value));
  document.getElementById('tgTitulo').addEventListener('input', () => { tgSt().titulo = document.getElementById('tgTitulo').value.trim(); atualizarTextosTg(refsTg && refsTg.R); });
  [['tgCabC', 'c'], ['tgCabS1', 's1'], ['tgCabS2', 's2']].forEach(([id, k]) => {
    const inp = document.getElementById(id);
    inp.addEventListener('input', () => { tgSt().cab[k] = inp.value.trim().slice(0, MAX_ROTULO); rebuildNoQuadro(); });
  });
  document.getElementById('tgLinhaBtn').addEventListener('click', novaLinhaTg);
  document.getElementById('tgDuasBtn').addEventListener('click', alternarDuas);
  document.getElementById('tgSortearBtn').addEventListener('click', sortearTabelaTg);
  document.getElementById('tgListaBtn').addEventListener('click', usarTabelaTexto);
  document.querySelectorAll('.tg-tipo-btn').forEach(b => b.addEventListener('click', () => escolherTipo(b.dataset.tipo)));
  document.getElementById('tgPassoInput').addEventListener('change', () => definirPasso(document.getElementById('tgPassoInput').value));
  document.getElementById('tgPassoInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); definirPasso(document.getElementById('tgPassoInput').value); } });
  document.getElementById('tgPassoAutoBtn').addEventListener('click', () => definirPasso(''));
  document.getElementById('tgMeioBtn').addEventListener('click', () => alternarTg('meio'));
  document.getElementById('tgCortadoBtn').addEventListener('click', () => alternarTg('cortado'));
  document.getElementById('tgValoresBtn').addEventListener('click', () => alternarTg('valores'));
  document.getElementById('tgTabelaTelaBtn').addEventListener('click', () => alternarTg('tabelaNaTela'));
  document.getElementById('tgIcone').addEventListener('change', () => { tgSt().icone = document.getElementById('tgIcone').value; tgSt().desafio = null; rebuild(); });
  document.getElementById('tgValeInput').addEventListener('change', () => definirVale(document.getElementById('tgValeInput').value));
  document.getElementById('tgValeInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); definirVale(document.getElementById('tgValeInput').value); } });
  document.getElementById('tgDesafioGraficosBtn').addEventListener('click', () => iniciarDesafio('graficos'));
  document.getElementById('tgDesafioTabelasBtn').addEventListener('click', () => iniciarDesafio('tabelas'));
  document.querySelectorAll('.tg-escolha').forEach(b => b.addEventListener('click', () => escolherDesafio(+b.dataset.i)));
  document.getElementById('tgRevelarBtn').addEventListener('click', revelarDesafio);
  document.getElementById('tgOutroBtn').addEventListener('click', outroDesafio);
  document.getElementById('tgSairDesafioBtn').addEventListener('click', sairDesafio);

  function rebuild() {
    rebuildPendente = false;
    scene.remove(planeGroup);
    liberar(planeGroup);
    limparCacheRotulosSeGrande();
    planeGroup = new THREE.Group();
    planeGroup.add(state.tab === 'tg' ? buildTg() : buildMmm());
    scene.add(planeGroup);
    pedirRender();
  }

  // ================= Abas, endereço #aba= e Praticar =================
  const SUBTITULOS = { mmm: 'Média, moda e mediana — nivele as barras, ponha em ordem e ache o que mais se repete',
    tg: 'Tabela ↔ Gráfico — a mesma tabela em colunas, barras, linhas, setores e pictograma' };
  const DICAS = { mmm: 'Mude os valores no painel · toque em Nivelar (média), Ordenar (mediana) ou Moda',
    tg: 'Mude a tabela no painel · escolha o tipo de gráfico · 🧩 Qual gráfico é este?' };
  const ROTULO_CENA = { mmm: 'Gráfico de colunas dos dados. As medidas aparecem no painel de resultados.',
    tg: 'Gráfico feito com a tabela do painel. A tabela, as porcentagens e as contas aparecem no painel de resultados.' };
  const DICA_VISTA = {
    '2d': ' · arraste o vazio para deslizar · pinça ou roda do mouse para zoom' + (Lab.toque ? '' : ' · V: ver em 3D'),
    '3d': ' · arraste o vazio para girar a câmera · pinça ou roda do mouse para zoom' + (Lab.toque ? '' : ' · V: ver em 2D'),
  };
  function atualizarDica() {
    const dica = DICAS[state.tab] + (DICA_VISTA[vista.anim ? vista.anim.para : vista.modo] || '');
    document.getElementById('hintText').innerHTML = '<span class="dot"></span> ' + dica;
    document.getElementById('hintGaveta').textContent = dica;
  }
  const NOMES_ABA = { mmm: 'Média, moda e mediana', tg: 'Tabela ↔ Gráfico' };
  function abaDoSlug(slug) {
    if (!slug) return null;
    if (NOMES_ABA[slug]) return slug;
    return Object.keys(NOMES_ABA).find(k => Lab.slug(NOMES_ABA[k]) === slug) || null;
  }
  function atualizarEndereco() {
    if (typeof history === 'undefined' || !history.replaceState) return;
    const novo = '#aba=' + Lab.slug(NOMES_ABA[state.tab]);
    try { if (location.hash !== novo) history.replaceState(null, '', novo); } catch (err) {}
  }
  function abrirAbaDoEndereco() {
    const aba = abaDoSlug(typeof location !== 'undefined' ? Lab.abaDoEndereco() : null);
    if (!aba) return;
    const btn = document.querySelector(`.tab-btn[data-tab="${aba}"]`);
    if (btn) btn.click();
  }
  window.addEventListener('hashchange', abrirAbaDoEndereco);
  const PRATICAR = { mmm: ['9P1'], tg: ['9P2'] };
  const TITULOS_LISTA = { '9P1': 'Média, moda e mediana', '9P2': 'Tabelas e gráficos' };
  const QUESTOES_POR_LISTA = 25;
  document.querySelectorAll('.praticar').forEach(bloco => {
    const lista = PRATICAR[bloco.dataset.praticar] || [];
    bloco.innerHTML = '<div class="group-title"><span class="num">✎</span> Praticar</div>' +
      lista.map(d => `<a class="ctrl-btn pratica-btn" data-descritor="${d}" href="${Lab.urlLista(d)}">` +
        `<b>${d}</b> · ${TITULOS_LISTA[d]} — ${QUESTOES_POR_LISTA} questões</a>`).join('');
  });
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      terminarAnimacao(); terminarAnimTg();
      state.tab = btn.dataset.tab;
      renderer.domElement.setAttribute('aria-label', ROTULO_CENA[state.tab]);
      document.querySelectorAll('.tab-btn').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      document.querySelectorAll('.tabpanel').forEach(p => p.classList.toggle('hidden', p.dataset.tab !== state.tab));
      document.querySelectorAll('.statspanel').forEach(p => p.classList.toggle('hidden', p.dataset.tab !== state.tab));
      document.getElementById('topSubtitle').textContent = SUBTITULOS[state.tab];
      vistaDaAba(); // cada aba abre na sua vista padrão: nada "vaza" da aba anterior
      atualizarDica();
      atualizarEndereco();
      state[state.tab].chaveQuadro = '';
      medirTopo();
      rebuild();
      if (Lab.aula) Lab.aula.trocouAba(); // modo aula: perguntas da aba nova, pergunta 1, passo 1
    });
  });

  // ---------------- Painéis: recolher / abrir ----------------
  const controlsPanel = document.getElementById('controls');
  const statsPanel = document.getElementById('stats');
  const controlsToggle = document.getElementById('controlsToggle');
  const statsToggle = document.getElementById('statsToggle');
  function textosDosBotoesPainel() {
    const ctrlFechado = controlsPanel.classList.contains('panel-collapsed');
    const statsFechado = statsPanel.classList.contains('panel-collapsed');
    if (telaEstreita.matches) {
      controlsToggle.textContent = ctrlFechado ? '▴ Mostrar controles' : '▾ Recolher controles';
      statsToggle.textContent = statsFechado ? '📊 Resultados' : '✕ Fechar resultados';
    } else {
      controlsToggle.textContent = ctrlFechado ? '›' : '‹';
      statsToggle.textContent = statsFechado ? '‹' : '›';
    }
    controlsToggle.setAttribute('aria-label', ctrlFechado ? 'Mostrar painel de controles' : 'Recolher painel de controles');
    controlsToggle.setAttribute('aria-expanded', ctrlFechado ? 'false' : 'true');
    statsToggle.setAttribute('aria-label', statsFechado ? 'Mostrar painel de resultados' : 'Recolher painel de resultados');
    statsToggle.setAttribute('aria-expanded', statsFechado ? 'false' : 'true');
  }
  function setControlsCollapsed(collapsed) {
    controlsPanel.classList.toggle('panel-collapsed', collapsed);
    controlsToggle.classList.toggle('panel-collapsed', collapsed);
    document.body.classList.toggle('gaveta-fechada', collapsed && telaEstreita.matches);
    document.body.classList.toggle('controles-recolhidos', collapsed);
    textosDosBotoesPainel();
    medirTopo();
    aplicarProjecao();
  }
  function setStatsCollapsed(collapsed) {
    statsPanel.classList.toggle('panel-collapsed', collapsed);
    statsToggle.classList.toggle('panel-collapsed', collapsed);
    textosDosBotoesPainel();
    medirTopo();
    aplicarProjecao();
  }
  controlsToggle.addEventListener('click', () => setControlsCollapsed(!controlsPanel.classList.contains('panel-collapsed')));
  statsToggle.addEventListener('click', () => setStatsCollapsed(!statsPanel.classList.contains('panel-collapsed')));
  function aoMudarLargura() {
    document.body.classList.toggle('gaveta-fechada', controlsPanel.classList.contains('panel-collapsed') && telaEstreita.matches);
    textosDosBotoesPainel();
    medirTopo();
    aplicarProjecao();
    state[state.tab].chaveQuadro = '';
    rebuildNoQuadro(); // os rótulos mudam de tamanho no celular
  }
  if (telaEstreita.addEventListener) telaEstreita.addEventListener('change', aoMudarLargura);
  else if (telaEstreita.addListener) telaEstreita.addListener(aoMudarLargura);

  // Altura real da barra do topo: os painéis começam abaixo dela. No celular, mede também onde
  // termina o botão "Resultados", para a pílula do topo começar depois dele.
  const topbar = document.querySelector('.topbar');
  const medidasTopo = { h: -1, dir: -1 };
  function medirTopo() {
    const h = Math.ceil(topbar.getBoundingClientRect().height);
    const dir = Math.ceil(statsToggle.getBoundingClientRect().right);
    if (h !== medidasTopo.h) { medidasTopo.h = h; document.body.style.setProperty('--header-h', h + 'px'); }
    if (dir !== medidasTopo.dir) { medidasTopo.dir = dir; document.body.style.setProperty('--botao-res-dir', dir + 'px'); }
  }

  // ---------------- Caneta (desenhar sobre a cena) ----------------
  const annotateCanvas = document.getElementById('annotateCanvas');
  const actx = annotateCanvas.getContext('2d');
  let annotateMode = null; // 'pen' | 'eraser' | null
  let annotateColor = '#ffd93d';
  let isDrawingStroke = false;
  // Ao girar o aparelho, o desenho é copiado para a nova tela em vez de ser apagado.
  function resizeAnnotateCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth, h = window.innerHeight;
    if (annotateCanvas.width === Math.round(w * dpr) && annotateCanvas.height === Math.round(h * dpr)) return;
    let copia = null;
    if (annotateCanvas.width > 0 && annotateCanvas.height > 0) {
      copia = document.createElement('canvas');
      copia.width = annotateCanvas.width; copia.height = annotateCanvas.height;
      copia.getContext('2d').drawImage(annotateCanvas, 0, 0);
    }
    annotateCanvas.width = Math.round(w * dpr); annotateCanvas.height = Math.round(h * dpr);
    annotateCanvas.style.width = w + 'px'; annotateCanvas.style.height = h + 'px';
    actx.setTransform(1, 0, 0, 1, 0, 0);
    if (copia) actx.drawImage(copia, 0, 0);
    actx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeAnnotateCanvas();
  window.addEventListener('resize', resizeAnnotateCanvas);
  const annotateDragHandle = document.getElementById('annotateDragHandle');
  const annotateToolbar = document.getElementById('annotateToolbar');
  let toolbarDragging = false;
  const toolbarOffset = { x: 0, y: 0 };
  annotateDragHandle.addEventListener('pointerdown', (e) => {
    toolbarDragging = true;
    const rect = annotateToolbar.getBoundingClientRect();
    toolbarOffset.x = e.clientX - rect.left; toolbarOffset.y = e.clientY - rect.top;
    annotateToolbar.style.left = rect.left + 'px'; annotateToolbar.style.top = rect.top + 'px';
    annotateToolbar.style.right = 'auto'; annotateToolbar.style.bottom = 'auto';
    annotateToolbar.style.transform = 'none';
    annotateDragHandle.setPointerCapture(e.pointerId);
  });
  annotateDragHandle.addEventListener('pointermove', (e) => {
    if (!toolbarDragging) return;
    annotateToolbar.style.left = (e.clientX - toolbarOffset.x) + 'px';
    annotateToolbar.style.top = (e.clientY - toolbarOffset.y) + 'px';
  });
  function endToolbarDrag(e) { toolbarDragging = false; try { annotateDragHandle.releasePointerCapture(e.pointerId); } catch (err) {} }
  function manterBarraNaTela() {
    if (!annotateToolbar.style.left) return;
    const r = annotateToolbar.getBoundingClientRect();
    const x = Math.max(4, Math.min(r.left, window.innerWidth - r.width - 4));
    const y = Math.max(4, Math.min(r.top, window.innerHeight - r.height - 4));
    if (x !== r.left) annotateToolbar.style.left = x + 'px';
    if (y !== r.top) annotateToolbar.style.top = y + 'px';
  }
  window.addEventListener('resize', manterBarraNaTela);
  annotateDragHandle.addEventListener('pointerup', endToolbarDrag);
  annotateDragHandle.addEventListener('pointercancel', endToolbarDrag);
  function setAnnotateMode(mode) {
    annotateMode = annotateMode === mode ? null : mode;
    const pen = document.getElementById('annotatePenBtn'), eraser = document.getElementById('annotateEraserBtn');
    pen.classList.toggle('active', annotateMode === 'pen');
    eraser.classList.toggle('active', annotateMode === 'eraser');
    pen.setAttribute('aria-pressed', annotateMode === 'pen' ? 'true' : 'false');
    eraser.setAttribute('aria-pressed', annotateMode === 'eraser' ? 'true' : 'false');
    annotateToolbar.classList.toggle('aberta', !!annotateMode); // no celular, borracha e cores só aparecem com a caneta ligada
    annotateCanvas.classList.toggle('drawing-active', !!annotateMode);
    annotateCanvas.style.cursor = annotateMode === 'pen' ? 'crosshair' : (annotateMode === 'eraser' ? 'cell' : 'default');
  }
  document.getElementById('annotatePenBtn').addEventListener('click', () => setAnnotateMode('pen'));
  document.getElementById('annotateEraserBtn').addEventListener('click', () => setAnnotateMode('eraser'));
  document.getElementById('annotateClearBtn').addEventListener('click', () => {
    actx.save(); actx.setTransform(1, 0, 0, 1, 0, 0); actx.clearRect(0, 0, annotateCanvas.width, annotateCanvas.height); actx.restore();
  });
  document.querySelectorAll('.annotate-swatch').forEach(sw => {
    sw.addEventListener('click', () => {
      document.querySelectorAll('.annotate-swatch').forEach(s => { s.classList.remove('active'); s.setAttribute('aria-pressed', 'false'); });
      sw.classList.add('active');
      sw.setAttribute('aria-pressed', 'true');
      annotateColor = sw.dataset.color;
      if (annotateMode !== 'pen') setAnnotateMode('pen');
    });
  });
  function getCanvasPoint(e) { const rect = annotateCanvas.getBoundingClientRect(); return { x: e.clientX - rect.left, y: e.clientY - rect.top }; }
  annotateCanvas.addEventListener('pointerdown', (e) => {
    if (!annotateMode) return;
    isDrawingStroke = true;
    const p = getCanvasPoint(e);
    actx.beginPath(); actx.moveTo(p.x, p.y);
    annotateCanvas.setPointerCapture(e.pointerId);
  });
  annotateCanvas.addEventListener('pointermove', (e) => {
    if (!isDrawingStroke) return;
    const p = getCanvasPoint(e);
    if (annotateMode === 'eraser') {
      actx.clearRect(p.x - 14, p.y - 14, 28, 28);
    } else {
      actx.lineTo(p.x, p.y);
      actx.strokeStyle = annotateColor; actx.lineWidth = 4; actx.lineCap = 'round'; actx.lineJoin = 'round';
      actx.stroke();
    }
  });
  function endAnnotateStroke() { isDrawingStroke = false; }
  annotateCanvas.addEventListener('pointerup', endAnnotateStroke);
  annotateCanvas.addEventListener('pointercancel', endAnnotateStroke);

  // ---------------- Laço de desenho (desenha só quando precisa) ----------------
  function animate() {
    requestAnimationFrame(animate);
    if (document.hidden) return;
    if (rebuildPendente) rebuild();
    if (vista.anim) passoAnimacaoVista(performance.now());
    animarMmm(performance.now()); // nivelar e ordenar
    animarTg(performance.now());  // colunas crescendo / setores abrindo
    if (controls.enabled) controls.update(); // com amortecimento, dispara 'change' enquanto se move
    if (precisaRender) {
      precisaRender = false;
      renderer.render(scene, camAtiva);
    }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) pedirRender(); });

  // ================= Modo aula: "Pergunte à turma" (js/aula.js) =================
  // Cada pergunta: preparar() deixa o laboratório no ponto de partida; fazer() muda o laboratório e
  // devolve o texto do que mudou. A resposta é exatamente o que o laboratório mostra depois do fazer()
  // (conferido em node: revisao/testes-dados/aula_dados.js).
  function aulaLista(valores, titulo) { carregarLista(valores.map(escalaDeNumero), titulo); limparExemplo(); }
  function aulaTabela(linhas, titulo) { carregarTabela(linhas, titulo); limparExemplo(); }
  // Aba 2: tabela, tipo e escala de cada pergunta (op: { passo, meio, valores, icone, vale }).
  function aulaTg(linhas, titulo, cab, tipo, op) {
    op = op || {};
    const st = tgSt(), d = document;
    st.tipo = tipo; st.passo = op.passo ? escalaDeNumero(op.passo) : null; st.meio = !!op.meio; st.cortado = false;
    st.valores = op.valores !== false; st.tabelaNaTela = true;
    st.icone = op.icone || '🙂'; st.vale = op.vale ? escalaDeNumero(op.vale) : null;
    d.getElementById('tgPassoInput').value = st.passo ? fmtEsc(st.passo) : '';
    d.getElementById('tgValeInput').value = st.vale ? fmtEsc(st.vale) : '';
    d.getElementById('tgIcone').value = st.icone;
    ['tgPassoInput', 'tgValeInput'].forEach(id => marcar(d.getElementById(id), ''));
    carregarTabelaTg(linhas, titulo, cab); limparExemploTg();
  }
  function aulaAcrescentar(v) { terminarAnimacao(); mmmSt().valores.push(escalaDeNumero(v)); mudouDados(); renderValores(); rebuild(); }
  const PERGUNTAS_AULA = {
    'media-moda-e-mediana': [
      { id: 'mmm-nivelar-cajus',
        pergunta: 'Um agricultor de Coreaú colheu cajus em 7 dias: <b>4, 7, 7, 8, 9, 5 e 7</b>. Se o que passa numa barra completar as mais baixas, até ficarem todas iguais, em que altura elas ficam?',
        alternativas: ['Em 7, o valor que mais aparece', 'Em 6,5, o meio entre 4 e 9', 'Entre 6 e 7 (cerca de 6,71)', 'Em 9, a barra mais alta'],
        correta: 2,
        preparar() { aulaLista([4, 7, 7, 8, 9, 5, 7], 'Cajus colhidos por dia'); },
        fazer() { nivelar(); return 'Nivelei as barras: o que passava foi completar as mais baixas (em laranja).'; },
        resposta: 'Em 47/7 ≈ 6,71 cajus por dia: essa é a média.',
        porque: 'Cortar e completar não muda o total: 4 + 7 + 7 + 8 + 9 + 5 + 7 = 47 cajus, repartidos igualmente pelos 7 dias. E 47 ÷ 7 ≈ 6,71.' },
      { id: 'mmm-mediana-par',
        pergunta: 'Seis alunos levam estes minutos de casa até a escola: <b>15, 8, 20, 10, 12 e 30</b>. Qual é a mediana?',
        alternativas: ['12', '13,5', '15', '20'],
        correta: 1,
        preparar() { aulaLista([15, 8, 20, 10, 12, 30], 'Minutos de casa até a escola'); },
        fazer() { ordenar(); return 'Pus os valores em ordem crescente: 8, 10, 12, 15, 20, 30.'; },
        resposta: 'Mediana = (12 + 15) ÷ 2 = 13,5 minutos.',
        porque: 'Com 6 valores, o meio fica entre dois: o 3º e o 4º em ordem (12 e 15). A mediana é a média deles; sem pôr em ordem, a conta sai errada.' },
      { id: 'mmm-moda-bimodal',
        pergunta: 'Os números dos calçados de 9 alunos: <b>36, 35, 37, 36, 34, 35, 38, 36 e 35</b>. Qual é a moda?',
        alternativas: ['35 e 36', '36', '38, o maior número', 'Não há moda'],
        correta: 0,
        preparar() { aulaLista([36, 35, 37, 36, 34, 35, 38, 36, 35], 'Número do calçado'); },
        fazer() { if (!mmmSt().rev.moda) mostrarModa(); return 'Acendi os valores que mais se repetem (em rosa).'; },
        resposta: 'Duas modas: 35 e 36 (cada uma aparece 3 vezes).',
        porque: 'Moda é o valor que mais se repete. Quando dois valores empatam no máximo de vezes, os dois são moda: os dados são bimodais.' },
      { id: 'mmm-discrepante-bodega',
        pergunta: 'Numa bodega, 4 ajudantes ganham <b>R$ 1.600,00</b> por mês. O dono entra na lista com <b>R$ 9.600,00</b>. O que acontece com a média e com a mediana?',
        alternativas: ['As duas sobem muito', 'A mediana sobe; a média fica', 'Nenhuma das duas muda', 'A média sobe muito; a mediana fica'],
        correta: 3,
        preparar() { aulaLista([1600, 1600, 1600, 1600], 'Salários na bodega (R$)'); mostrarTudo(); },
        fazer() { aulaAcrescentar(9600); return 'Pus o salário do dono (9.600) na lista.'; },
        resposta: 'A média vai de R$ 1.600,00 para R$ 3.200,00; a mediana continua R$ 1.600,00.',
        porque: 'Um valor muito alto puxa a média para cima, mas não muda o valor do meio. Para o salário típico, a mediana representa melhor.' },
      { id: 'mmm-ponderada',
        pergunta: 'Na nota do bimestre, a prova tem <b>peso 3</b> e o trabalho, <b>peso 1</b>. Ana tirou <b>8</b> na prova e <b>4</b> no trabalho. Qual é a nota final dela?',
        alternativas: ['6, a média de 8 e 4', '5', '7', '28'],
        correta: 2,
        preparar() { aulaTabela([[8, 3], [4, 1]], 'Nota de Ana: prova (peso 3) e trabalho (peso 1)'); },
        fazer() { nivelar(); return 'Nivelei os blocos: a largura de cada bloco é o peso da nota.'; },
        resposta: 'Nota 7: (8 × 3 + 4 × 1) ÷ (3 + 1) = 28 ÷ 4 = 7.',
        porque: 'Na média ponderada, cada nota conta tantas vezes quanto o seu peso: é como a média de 8, 8, 8 e 4. Por isso a nota fica mais perto do 8.' },
    ],
    'tabela-grafico': [
      { id: 'tg-setores-quermesse',
        pergunta: 'Na quermesse de Coreaú, uma barraca vendeu <b>40 pastéis, 20 tapiocas, 10 cocadas e 10 bolos</b>. No gráfico de setores, qual é o ângulo do setor da tapioca?',
        alternativas: ['20°', '90°', '45°', '120°'],
        correta: 1,
        preparar() { aulaTg([['Pastel', 40], ['Tapioca', 20], ['Cocada', 10], ['Bolo', 10]], 'Vendas da barraca na quermesse', ['Item', 'Vendidos'], 'colunas'); },
        fazer() { escolherTipo('setores'); return 'Troquei o gráfico de colunas pelo de setores.'; },
        resposta: 'A tapioca fica com 90°: um quarto do círculo (25%).',
        porque: 'São 80 itens, e 20 de 80 é 1/4. Um quarto de 360° é 90°.' },
      { id: 'tg-eixo-cortado',
        pergunta: 'Duas bodegas venderam <b>52 e 48</b> rapaduras na semana. Vou fazer o eixo começar em <b>47</b>, e não no 0. Na tela, a coluna de 52 vai ficar quantas vezes mais alta que a de 48?',
        alternativas: ['Quase da mesma altura', 'O dobro da altura', '4 vezes mais alta', '5 vezes mais alta'],
        correta: 3,
        preparar() { aulaTg([['Bodega do Zé', 52], ['Bodega da Lia', 48]], 'Rapaduras vendidas na semana', ['Bodega', 'Rapaduras'], 'colunas'); },
        fazer() { if (!tgSt().cortado) alternarTg('cortado'); return 'Cortei o eixo: agora ele começa em 47.'; },
        resposta: 'Na tela, a coluna de 52 fica 5 vezes mais alta que a de 48.',
        porque: 'Acima do 47 sobram 5 e 1: por isso parece 5 vezes. Mas 52 é só um pouco mais que 48, e o eixo cortado engana a comparação.' },
      { id: 'tg-pictograma-leite',
        pergunta: 'Num pictograma, cada 🥛 vale <b>10 litros</b> de leite. Dona Rita tirou <b>55 litros</b>. Quantos 🥛 vão aparecer na linha dela?',
        alternativas: ['55', '5', '5 e meio', '6'],
        correta: 2,
        preparar() { aulaTg([['Seu Tonho', 40], ['Dona Rita', 55], ['Seu Biu', 15]], 'Leite tirado num dia', ['Produtor', 'Litros'], 'colunas', { icone: '🥛', vale: 10 }); },
        fazer() { escolherTipo('pictograma'); return 'Mudei para pictograma: cada 🥛 vale 10 litros.'; },
        resposta: '5 ícones e meio: 5 × 10 = 50, e o meio ícone vale 5.',
        porque: '55 ÷ 10 = 5,5. Meio ícone vale a metade de 10, ou seja, 5 litros.' },
      { id: 'tg-qual-grafico',
        pergunta: 'Votos para o passeio: <b>Praia 14, Serra 8, Açude 10 e Sítio 4</b>. Qual dos quatro gráficos representa essa tabela?',
        alternativas: ['Gráfico A', 'Gráfico B', 'Gráfico C', 'Gráfico D'],
        correta: 0,
        preparar() {
          aulaTg([['Praia', 14], ['Serra', 8], ['Açude', 10], ['Sítio', 4]], 'Votos para o passeio', ['Passeio', 'Votos'], 'colunas', { passo: 2 });
          iniciarDesafio('graficos', { opcoes: [{ series: [[14, 8, 10, 4]] }, { series: [[14, 10, 8, 4]] }, { series: [[14, 8, 10, 6]] }, { series: [[12, 8, 10, 4]] }] });
        },
        fazer() { revelarDesafio(); return 'Revelei qual gráfico combina com a tabela.'; },
        resposta: 'O gráfico A: Praia 14, Serra 8, Açude 10 e Sítio 4.',
        porque: 'No B, Serra e Açude estão trocados; no C, Sítio vai até 6; no D, Praia vai só até 12.' },
      { id: 'tg-grade-meio',
        pergunta: 'O eixo vai de <b>4 em 4</b>, com uma linha sem número no meio de cada intervalo. A coluna de quinta para na linha do meio entre 20 e 24. Quantos alunos ela mostra?',
        alternativas: ['21', '22', '24', '20'],
        correta: 1,
        preparar() { aulaTg([['Seg', 8], ['Ter', 18], ['Qua', 12], ['Qui', 22], ['Sex', 16]], 'Alunos que vieram de bicicleta', ['Dia', 'Alunos'], 'colunas', { passo: 4, meio: true, valores: false }); },
        fazer() { if (!tgSt().valores) alternarTg('valores'); return 'Escrevi o número em cima de cada coluna.'; },
        resposta: 'Quinta: 22 alunos.',
        porque: 'De 4 em 4 com uma linha no meio, cada linha da grade vale 2. A linha do meio entre 20 e 24 é a do 22.' },
    ],
  };

  // Painéis: no modo aula, recolhidos (o professor ainda abre pelo botão); ao sair, como estavam.
  let paineisAntesDaAula = null;
  if (Lab.aula) {
    Lab.aula.iniciar({
      perguntas: PERGUNTAS_AULA,
      abaAtual: () => Lab.slug(NOMES_ABA[state.tab]),
      aoEntrar() {
        paineisAntesDaAula = { ctrl: controlsPanel.classList.contains('panel-collapsed'), stats: statsPanel.classList.contains('panel-collapsed') };
        setControlsCollapsed(true);
        setStatsCollapsed(true);
      },
      aoSair() {
        if (paineisAntesDaAula) {
          setControlsCollapsed(paineisAntesDaAula.ctrl);
          setStatsCollapsed(paineisAntesDaAula.stats);
          paineisAntesDaAula = null;
        } else { medirTopo(); aplicarProjecao(); }
      },
      pedirRender,
    });
  }

  // Para os testes em node (revisao/testes-dados).
  window.__dados = { state, PERGUNTAS_AULA, dados, refs: () => mmmRefs, EXEMPLOS,
    TETO_VALORES, TETO_BARRAS, TETO_CAIXAS, TETO_LINHAS, TETO_UNIDADES, CW, CH, PROF,
    nivelar, ordenar, mostrarModa, mostrarTudo, esconderMedidas, carregarLista, carregarTabela, carregarExemplo, escalaDeNumero,
    tg: { state: state.tg, grafTg, refs: () => refsTg, EXEMPLOS_TG, carregarTabelaTg, carregarExemploTg, escolherTipo, definirPasso, definirVale, alternarTg,
      iniciarDesafio, escolherDesafio, revelarDesafio, sairDesafio, aulaTg, eixoTg, TG_TETO_LINHAS, TG_TETO_ICONES, TG_TETO_MARCAS,
      puras: { valeAuto, iconesDe, textoIcones, partesSetores, txtAte2, somaPctEscrita, escalaCortada, escalaComPasso, combinaTg, distratoresTg, diferencasTg, lerTabelaTexto, mesmaProporcao } } };

  // ---------------- Início ----------------
  if (telaEstreita.matches) setStatsCollapsed(true);          // no celular os resultados começam fechados
  else if (window.innerWidth < 1200) setStatsCollapsed(true); // notebook pequeno: mais espaço para a figura
  textosDosBotoesPainel();
  atualizarDica();
  medirTopo();
  aplicarProjecao();
  // ResizeObserver: a reação vai para o próximo quadro e só acontece se o tamanho mudou de fato.
  if (window.ResizeObserver) {
    let ultimaCena = container.clientWidth + 'x' + container.clientHeight;
    let quadroCena = 0;
    new ResizeObserver(() => {
      if (quadroCena) return;
      quadroCena = requestAnimationFrame(() => {
        quadroCena = 0;
        const agora = container.clientWidth + 'x' + container.clientHeight;
        if (agora === ultimaCena) return;
        ultimaCena = agora;
        aplicarProjecao();
      });
    }).observe(container);
    let quadroTopo = 0;
    const roTopo = new ResizeObserver(() => {
      if (quadroTopo) return;
      quadroTopo = requestAnimationFrame(() => { quadroTopo = 0; medirTopo(); conferirFaixas(); });
    });
    roTopo.observe(topbar);
    roTopo.observe(statsToggle);
    // celular: a pílula e os botões sobre a cena mudam de altura (texto, letra do modo aula)
    ['shapeNameBanner', 'vistaBar', 'annotateToolbar'].forEach(id => roTopo.observe(document.getElementById(id)));
  }
  window.addEventListener('resize', () => { medirTopo(); aplicarProjecao(); });
  window.addEventListener('orientationchange', () => setTimeout(() => { medirTopo(); aplicarProjecao(); resizeAnnotateCanvas(); }, 250));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { cacheRotulos.forEach(v => { v.mat.map.dispose(); v.mat.dispose(); }); cacheRotulos.clear(); medirTopo(); rebuild(); });

  vistaDaAba();
  carregarExemplo('cajus');
  carregarExemploTg('frutas');
  atualizarBarraVista();
  abrirAbaDoEndereco(); // dados.html#aba=media-moda-e-mediana abre direto na aba pedida
  animate();
})();
