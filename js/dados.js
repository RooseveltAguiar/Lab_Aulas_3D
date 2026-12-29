(function () {
  // Laboratório de Dados e Chance: aba Média, moda e mediana (9P1, Fase 5a), aba Tabela ↔ Gráfico
  // (9P2, Fase 5b) e aba Ler gráficos e tabelas (9P3, Fase 6b).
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
  const VISTA_PADRAO = { mmm: '2d', tg: '2d', lg: '2d' }; // gráficos de leitura: sempre de frente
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
  const TG_COR = [0x4fc3f7, 0xffa94d, 0x3ecf8e]; // a 3ª cor só aparece na aba 3 (tabela de dupla entrada com 3 colunas)
  const TG_CSS = ['#4fc3f7', '#ffa94d', '#3ecf8e'];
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
    const xs = []; larg.reduce((x, w, c) => { xs[c] = x; return x + w; }, 0);
    // aba 3: op.fundo(r, c) pinta a célula (marcas das ferramentas de leitura); a aba 2 não usa
    const fundos = {};
    if (op.fundo) [cab].concat(linhasTab).forEach((l, r) => l.forEach((t, c) => { const f = op.fundo(r, c); if (f) { fundos[r + '|' + c] = f; ctx.fillStyle = f; ctx.fillRect(xs[c], r * rowH, larg[c], rowH); } }));
    ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    [cab].concat(linhasTab).forEach((l, r) => {
      let x = 0;
      l.forEach((t, c) => { ctx.font = fonte(r === 0 || c === 0); ctx.fillStyle = r === 0 && !(op.fundo && op.fundo(r, c)) ? '#ffffff' : '#0a1c3a'; ctx.fillText(String(t), x + larg[c] / 2, r * rowH + rowH / 2 + 1); x += larg[c]; });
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
    m.userData.grade = { W, H, rowH, xs, larg: larg.slice(), u }; // em pixels da textura (u: mundo por pixel)
    if (op.fundo) m.userData.fundos = fundos; // células pintadas (aba 3): 'linha|coluna' → cor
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
      const l = tgTxt(nm + (G.tipo === 'linhas' && j === 1 ? ' (tracejada)' : G.tipo === 'linhas' && j === 2 ? ' (pontilhada)' : ''), { color: '#ffffff', bg: 'rgba(10,28,58,0.0)', fontSize: 36 }, tx * 0.9);
      l.position.set(x + t + 0.12 + l.scale.x / 2, y, Z_FRENTE); l.userData.legenda = j;
      g.add(l);
      x += t + 0.12 + l.scale.x + 0.45; alto = Math.max(alto, l.scale.y);
    });
    return { x1: x, alto };
  }
  // Rótulos de cima: unidade (1 série) ou legenda (2 séries) e o aviso do eixo cortado.
  function cabecalhoGrafico(g, G, ex, x0, yTopo, tx) {
    let y = yTopo + 0.5 * tx, x1 = x0;
    if (G.series.length >= 2) x1 = legendaSeries(g, G, x0, y, tx).x1;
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
      const larg = ns === 1 ? slot * 0.6 : ns === 2 ? slot * 0.36 : slot * 0.26;
      G.series.forEach((s, j) => s.forEach((vB, i) => {
        const v = numEsc(vB), x = xc(i) + (ns === 1 ? 0 : ns === 2 ? (j === 0 ? -1 : 1) * larg * 0.55 : (j - 1) * larg * 1.1), yv = V(v);
        const b = barraTg(g, x, yb, yv, larg, TG_COR[j], 'v');
        b.userData.barra = i; b.userData.serie = j; b.userData.valor = v;
        if (comValores) {
          const l = tgTxt(fmtEsc(vB), { color: '#ffffff', bg: 'rgba(10,28,58,0.82)' }, tx, ns === 1 ? slot * 0.96 : ns === 2 ? slot * 0.5 : slot * 0.34, 0.45);
          if (l) { l.position.set(x, v >= base ? yv + 0.3 * tx : yv - 0.3 * tx, Z_FRENTE + 0.1); l.userData.valorBarra = i; l.userData.serie = j; g.add(l); if (refsTg) (refsTg.rotulos = refsTg.rotulos || []).push(l); rotVal.push(l); }
        }
      }));
    } else {
      G.series.forEach((s, j) => {
        const pts = s.map((vB, i) => [xc(i), V(numEsc(vB))]);
        for (let i = 0; i + 1 < pts.length; i++) {
          const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
          if (j === 0) { const m = segmentoTg(g, x1, y1, x2, y2, TG_COR[j], 0.08, Z_FRENTE - 0.05); m.userData.segmento = { serie: j, de: i }; }
          else { // 2ª série: linha tracejada (lida em preto e branco também); 3ª: pontilhada
            const L = Math.hypot(x2 - x1, y2 - y1), tr = j === 1 ? 0.26 : 0.09, vao = j === 1 ? 0.13 : 0.12, ux = (x2 - x1) / L, uy = (y2 - y1) / L;
            for (let t = 0; t < L - 1e-9; t += tr + vao) {
              const t2 = Math.min(L, t + tr);
              const m = segmentoTg(g, x1 + ux * t, y1 + uy * t, x1 + ux * t2, y1 + uy * t2, TG_COR[j], 0.08, Z_FRENTE - 0.05);
              m.userData.segmento = { serie: j, de: i, t0: t / L, t1: t2 / L };
            }
          }
        }
        pts.forEach(([x, y], i) => {
          const m = new THREE.Mesh(j === 0 ? geoDisco() : geoCubo(), matBasico(TG_COR[j]));
          const t = j === 0 ? 0.3 : j === 1 ? 0.26 : 0.22; m.scale.set(t, t, j === 0 ? 1 : 0.04);
          m.position.set(x, y, Z_FRENTE); m.userData.ponto = i; m.userData.serie = j; m.userData.valor = numEsc(s[i]);
          if (j === 2) m.rotation.z = Math.PI / 4; // 3ª série: losango
          g.add(m);
          if (comValores) {
            const outra = ns === 2 ? numEsc(G.series[1 - j][i]) : -Infinity, emCima = numEsc(s[i]) >= outra || (ns === 2 && numEsc(s[i]) === outra && j === 0);
            // 3 séries: o maior em cima, o menor embaixo, o do meio à direita do ponto
            const vs3 = ns === 3 ? G.series.map(q => numEsc(q[i])) : null, ord3 = vs3 ? vs3.filter((w, k) => w < vs3[j] || (w === vs3[j] && k > j)).length : 0;
            const l = tgTxt(fmtEsc(s[i]), { color: '#ffffff', bg: 'rgba(10,28,58,0.82)' }, tx, ns === 3 ? slot * 0.46 : slot * 0.96, 0.45);
            if (l && ns === 3) { l.position.set(ord3 === 1 ? x + 0.22 + l.scale.x / 2 : x, ord3 === 1 ? y : y + (ord3 === 2 ? 0.34 : -0.34) * tx, Z_FRENTE + 0.1); l.userData.valorBarra = i; l.userData.serie = j; g.add(l); rotVal.push(l); }
            else if (l) { l.position.set(x, y + (emCima ? 0.34 : -0.34) * tx, Z_FRENTE + 0.1); l.userData.valorBarra = i; l.userData.serie = j; g.add(l); rotVal.push(l); }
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
    const larg = ns === 1 ? slot * 0.6 : ns === 2 ? slot * 0.36 : slot * 0.26;
    G.series.forEach((s, j) => s.forEach((vB, i) => {
      const v = numEsc(vB), y = yc(i) + (ns === 1 ? 0 : ns === 2 ? (j === 0 ? 1 : -1) * larg * 0.55 : (1 - j) * larg * 1.1), xv = V(v);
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

  // ================= Aba 3: Ler gráficos e tabelas (9P3, Fase 6b) =================
  // A aba 2 ASSOCIA tabela e gráfico; esta RESOLVE problemas com eles: a tabela (simples ou de dupla
  // entrada, até 3 colunas de valores) é desenhada como tabela ou como gráfico (o mesmo desenho da
  // aba 2: desenharGrafico, sempre de frente), e as ferramentas de leitura mostram na cena e no painel
  // a conta de cada leitura: linha-guia, dois valores (diferença, soma, vezes, variação em %), total,
  // porcentagem do total, maior e menor, subiu ou caiu (com a continuação, quando sobe sempre igual) e
  // a diferença entre os grupos em cada categoria. "Pergunta de leitura" faz uma pergunta com os dados
  // da tela (4 alternativas com os erros comuns) e, ao revelar, liga a ferramenta que mostra a conta.
  // ======== FUNÇÕES PURAS (Ler gráficos e tabelas) — início (testadas em node: revisao/testes-dados/pagina_lg.js) ========
  const LG_TETO_LINHAS = 10;  // linhas da tabela (como na aba 2: com mais, os nomes não cabem embaixo das colunas)
  const LG_TETO_SERIES = 3;   // colunas de valores: com 4, as colunas agrupadas de 10 linhas ficariam com menos de 10 px no notebook
  const LG_TIPOS = ['tabela', 'colunas', 'barras', 'linhas', 'setores', 'pictograma'];
  const LG_NOME_TIPO = { tabela: 'Tabela', colunas: 'Gráfico de colunas', barras: 'Gráfico de barras', linhas: 'Gráfico de linhas', setores: 'Gráfico de setores', pictograma: 'Pictograma' };
  const LG_FERR = ['guia', 'dois', 'total', 'pct', 'maior', 'variacao', 'series'];
  const LG_NOME_FERR = { guia: 'Linha-guia', dois: 'Dois valores', total: 'Total', pct: 'Porcentagem do total', maior: 'Maior e menor', variacao: 'Subiu ou caiu', series: 'Diferença entre os grupos' };
  const LG_COM_EIXO = ['colunas', 'barras', 'linhas'];
  // Onde cada ferramenta funciona (setores e pictograma mostram uma coluna de valores só).
  function ferramentaServe(f, tipo, ns) {
    if (f === 'guia' || f === 'variacao') return LG_COM_EIXO.includes(tipo) || tipo === 'tabela';
    if (f === 'series') return ns >= 2 && (LG_COM_EIXO.includes(tipo) || tipo === 'tabela');
    return LG_FERR.includes(f);
  }
  const LG_DICA_FERR = {
    guia: 'Arraste a linha amarela (ou digite onde ela fica): ela lê o valor no eixo e conta o que fica acima, na linha e abaixo. “Mais de 100” não inclui o 100.',
    dois: 'Toque em duas colunas, pontos ou células (A e B) ou escolha nas caixas: diferença, soma, quantas vezes e quanto mudou, em %, de A para B.',
    total: 'Soma cada coluna de valores e, na tabela de dupla entrada, cada linha e o total geral.',
    pct: 'Parte ÷ total, em porcentagem (e o ângulo no gráfico de setores). Escolha a parte e de qual total.',
    maior: 'Acende o maior e o menor valor de cada coluna de valores e mostra a diferença entre eles.',
    variacao: 'De um valor para o seguinte (meses, anos…): quanto subiu ou caiu, o maior aumento e a maior queda. Se sobe sempre igual, mostra como continua.',
    series: 'Na tabela de dupla entrada: a diferença entre dois grupos em cada categoria, e onde ela é maior.',
  };
  // "Digitar a tabela toda" com até 3 colunas de valores: "Jan: 90; Fev: 160", "Manhã: 18 / 9 / 33", "Seu Zé 120".
  function lerTabelaTextoN(txt) {
    const itens = String(txt == null ? '' : txt).split(/[;\n]+/).map(s => s.trim()).filter(Boolean);
    return itens.map(it => {
      let c, resto;
      const k = it.lastIndexOf(':');
      if (k >= 0) { c = it.slice(0, k).trim(); resto = it.slice(k + 1).trim(); }
      else {
        const m = /^(.*?\S)\s+([\d.,%\u2212\u2013-]+(?:\s*\/\s*[\d.,%\u2212\u2013-]+)*)$/.exec(it);
        if (!m) return { c: it, v: [], ruim: true };
        c = m[1]; resto = m[2];
      }
      const v = resto.split('/').map(s => s.trim());
      return { c, v, ruim: !resto || v.some(x => !x) || v.length > LG_TETO_SERIES };
    });
  }
  function valorCelulaLg(t) { return validarValor(String(t == null ? '' : t).trim().replace(/\s*%$/, '')); }
  // Tabela com ns colunas de valores: os mesmos avisos da aba 2.
  function validarTabelaN(linhasTxt, ns) {
    const erros = linhasTxt.map(() => ({ c: '', v: [] }));
    const lin = [], vistos = new Map();
    linhasTxt.forEach((l, i) => {
      const c = String(l.c == null ? '' : l.c).trim();
      if (!c) erros[i].c = 'Digite o nome da categoria.';
      else if (c.length > MAX_ROTULO) erros[i].c = `Use um nome curto (até ${MAX_ROTULO} letras).`;
      else { const k = c.toLocaleLowerCase('pt-BR'); if (vistos.has(k)) erros[i].c = 'Categoria repetida: junte as duas linhas numa só.'; else vistos.set(k, i); }
      const s = [];
      for (let j = 0; j < ns; j++) { const r = valorCelulaLg((l.v || [])[j]); erros[i].v[j] = r.erro || ''; s.push(r.erro ? null : r.s); }
      lin.push({ c, s });
    });
    return { ok: erros.every(e => !e.c && e.v.every(x => !x)), erros, linhas: lin };
  }
  // Linha-guia em g: quem fica acima (maior que g), na linha (igual) e abaixo.
  function contarGuia(vals, g) {
    const r = { acima: [], igual: [], abaixo: [] };
    vals.forEach((v, i) => r[v > g ? 'acima' : v === g ? 'igual' : 'abaixo'].push(i));
    return r;
  }
  // De um valor para o seguinte: d = v[i+1] − v[i].
  function variacoesLg(vals) { const out = []; for (let i = 0; i + 1 < vals.length; i++) out.push({ de: i, para: i + 1, d: vals[i + 1] - vals[i] }); return out; }
  // Tendência: 'sobe', 'desce', 'igual' ou 'misto'; passo = o aumento (ou a queda) quando é sempre o mesmo (3 valores ou mais).
  function tendenciaLg(vals) {
    const v = variacoesLg(vals);
    const sobe = v.filter(x => x.d > 0n).length, desce = v.filter(x => x.d < 0n).length;
    const tipo = !v.length ? 'um' : sobe && !desce ? 'sobe' : desce && !sobe ? 'desce' : !sobe && !desce ? 'igual' : 'misto';
    const passo = v.length >= 2 && v.every(x => x.d === v[0].d) && v[0].d !== 0n ? v[0].d : null;
    const dmax = v.length ? v.reduce((m, x) => (x.d > m ? x.d : m), v[0].d) : null, dmin = v.length ? v.reduce((m, x) => (x.d < m ? x.d : m), v[0].d) : null;
    return { tipo, passo, v, sobe, desce, aumento: dmax !== null && dmax > 0n ? v.filter(x => x.d === dmax) : [], queda: dmin !== null && dmin < 0n ? v.filter(x => x.d === dmin) : [] };
  }
  // Nomes das próximas categorias (para continuar a sequência): anos (2024 → 2025), meses (Jun → Jul),
  // ordinais (5ª → 6ª); senão "Próximo" e "Seguinte".
  const MESES_LG = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  function proximosNomes(cats, k) {
    const t = cats.map(c => String(c).trim()), n = t.length;
    if (n >= 2 && t.every(c => /^\d{1,6}$/.test(c))) {
      const x = t.map(Number), d = x[1] - x[0];
      if (d > 0 && x.every((v, i) => !i || v - x[i - 1] === d)) return Array.from({ length: k }, (_, q) => String(x[n - 1] + d * (q + 1)));
    }
    const mes = c => MESES_LG.indexOf(c.slice(0, 3).toLocaleLowerCase('pt-BR'));
    if (n >= 2 && t.every(c => mes(c) >= 0 && c.length <= 9) && t.every((c, i) => !i || mes(c) === (mes(t[i - 1]) + 1) % 12)) {
      const m0 = mes(t[n - 1]), maiusc = t[n - 1][0] === t[n - 1][0].toLocaleUpperCase('pt-BR');
      return Array.from({ length: k }, (_, q) => { const m = MESES_LG[(m0 + q + 1) % 12]; return maiusc ? m[0].toLocaleUpperCase('pt-BR') + m.slice(1) : m; });
    }
    const ord = t.map(c => /^(\d{1,3})([ªº])(.*)$/.exec(c));
    if (n >= 2 && ord.every(Boolean) && ord.every((m, i) => !i || (+m[1] === +ord[i - 1][1] + 1 && m[2] === ord[0][2] && m[3] === ord[0][3]))) {
      const u = ord[n - 1];
      return Array.from({ length: k }, (_, q) => (+u[1] + q + 1) + u[2] + u[3]);
    }
    return ['Próximo', 'Seguinte'].slice(0, k);
  }
  // Porcentagem de a em b (frações exatas): "25%", "12,5%" ou "≈ 33,3%".
  function pctLg(a, b) { const p = txtAte2(fracao(100n * a, b)); return (p.exato ? '' : '≈ ') + p.txt + '%'; }
  function igualPct(p) { return (p.startsWith('≈') ? '' : '= ') + p; } // "= 25%" ou "≈ 33,3%" (nunca "= ≈")
  // "o dobro", "a metade"… para a razão a ÷ b (fração exata).
  function vezesPalavras(f) {
    return { '2/1': 'o dobro de', '3/1': 'o triplo de', '4/1': 'o quádruplo de', '1/2': 'a metade de', '1/3': 'a terça parte de', '1/4': 'a quarta parte de', '1/1': 'igual a' }[f.n + '/' + f.d] || null;
  }
  // Decimal exato de uma fração (até 4 casas) ou null.
  function decimalExato(f) { const d = decimalDe(f); return d.exato && d.txt.replace(/^[^,]*,?/, '').length <= 4 ? d.txt : null; }
  // Quatro alternativas: a certa e três erradas diferentes (texto), embaralhadas.
  function alternativasLg(certa, erradas, rnd) {
    const vistas = new Set([certa]), err = [];
    erradas.forEach(e => { if (e !== null && e !== undefined && e !== '' && !vistas.has(e) && err.length < 3) { vistas.add(e); err.push(e); } });
    if (err.length < 3) return null;
    const alts = embaralhar([certa].concat(err), rnd);
    return { alternativas: alts, correta: alts.indexOf(certa) };
  }
  // Pergunta de leitura feita com os dados atuais (D: { cats, series, nomes, cabC, tipo }). Cada uma diz
  // também qual ferramenta mostra a conta (ao revelar) e a conta escrita. Devolve null se nenhuma serve.
  function gerarPerguntaLg(D, rnd) {
    const n = D.cats.length, ns = D.series.length, f = fmtEsc;
    const cat = D.cabC.toLocaleLowerCase('pt-BR');
    const ser = j => (ns > 1 ? ` de “${D.nomes[j]}”` : '');
    const comEixo = D.tipo !== 'setores' && D.tipo !== 'pictograma';
    const umaSerie = () => (D.tipo === 'setores' || D.tipo === 'pictograma' ? D.foco || 0 : Math.floor(rnd() * ns));
    const unico = (vals, alvo) => vals.filter(v => v === alvo).length === 1;
    const kinds = {
      maior(sinal) {
        if (n < 4) return null;
        const j = umaSerie(), v = D.series[j], alvo = v.reduce((m, x) => ((sinal > 0 ? x > m : x < m) ? x : m), v[0]);
        if (!unico(v, alvo)) return null;
        const i = v.indexOf(alvo), ord = v.map((x, k) => k).sort((a, b) => (sinal > 0 ? (v[b] > v[a] ? 1 : v[b] < v[a] ? -1 : 0) : (v[a] > v[b] ? 1 : v[a] < v[b] ? -1 : 0)));
        const alts = alternativasLg(D.cats[i], [D.cats[ord[1]], D.cats[ord[n - 1]], D.cats[n - 1], D.cats[0], D.cats[ord[2]]], rnd);
        if (!alts) return null;
        return Object.assign(alts, { tipo: sinal > 0 ? 'maior' : 'menor', texto: `Qual ${cat} tem o ${sinal > 0 ? 'maior' : 'menor'} valor${ser(j)}?`,
          conta: `O ${sinal > 0 ? 'maior' : 'menor'} valor${ser(j)} é ${f(alvo)}, de ${D.cats[i]}.`, ferr: { ferramenta: 'maior', serie: j } });
      },
      diferenca() {
        const j = umaSerie(), v = D.series[j], pares = [];
        for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (v[a] > v[b]) pares.push([a, b]);
        if (!pares.length) return null;
        const [a, b] = pares[Math.floor(rnd() * pares.length)], d = v[a] - v[b];
        const outro = v.find((x, k) => k !== a && k !== b && x !== v[a] && x !== v[b]);
        const alts = alternativasLg(f(d), [f(v[a] + v[b]), f(v[a]), f(v[b]), outro !== undefined ? f(v[a] > outro ? v[a] - outro : outro - v[a]) : null, f(d + (d > 1n * ESC ? ESC : 2n * ESC))], rnd);
        if (!alts) return null;
        return Object.assign(alts, { tipo: 'diferenca', texto: `Quanto ${D.cats[a]} tem a mais que ${D.cats[b]}${ser(j)}?`,
          conta: `${D.cats[a]} − ${D.cats[b]} = ${f(v[a])} − ${f(v[b])} = ${f(d)}.`, ferr: { ferramenta: 'dois', A: { i: a, j }, B: { i: b, j } } });
      },
      total() {
        if (n < 2) return null;
        const j = umaSerie(), v = D.series[j], t = somaBig(v);
        const alts = alternativasLg(f(t), [f(maxBig(v)), f(t - v[n - 1]), f(t - v[0]), String(n), f(t + v[0])], rnd);
        if (!alts) return null;
        return Object.assign(alts, { tipo: 'total', texto: `Qual é o total${ser(j)}, somando todas as linhas?`,
          conta: `${v.map(f).join(' + ')} = ${f(t)}.`, ferr: { ferramenta: 'total', serie: j } });
      },
      pct() {
        const j = umaSerie(), v = D.series[j], t = somaBig(v);
        if (n < 2 || t <= 0n || v.some(x => x < 0n)) return null;
        const boas = v.map((x, i) => i).filter(i => v[i] > 0n && txtAte2(fracao(100n * v[i], t)).exato);
        if (!boas.length) return null;
        const i = boas[Math.floor(rnd() * boas.length)], p = pctLg(v[i], t);
        const alts = alternativasLg(p, [f(v[i]) + '%', pctLg(t - v[i], t), pctLg(v[i], maxBig(v)), pctLg(1n, BigInt(n)), pctLg(v[i], v[i] + maxBig(v))], rnd);
        if (!alts) return null;
        return Object.assign(alts, { tipo: 'pct', texto: `Que porcentagem do total${ser(j)} é de ${D.cats[i]}?`,
          conta: `${f(v[i])} de ${f(t)} = ${fracTexto(fracao(v[i], t))} = ${p}.`, ferr: { ferramenta: 'pct', A: { i, j }, base: 'serie' } });
      },
      acima() {
        if (!comEixo || n < 3) return null;
        const j = umaSerie(), v = D.series[j], mx = maxBig(v);
        const cand = [...new Set(v.filter(x => x !== mx).map(String))].map(BigInt);
        if (!cand.length) return null;
        // de preferência um valor que aparece na tabela (quem está na linha não conta: "mais de")
        const g = cand[Math.floor(rnd() * cand.length)], c = contarGuia(v, g);
        const alts = alternativasLg(String(c.acima.length), [String(c.acima.length + c.igual.length), String(c.abaixo.length), String(n), String(c.acima.length + 1), String(Math.max(0, c.acima.length - 1))], rnd);
        if (!alts) return null;
        return Object.assign(alts, { tipo: 'acima', texto: `Quantos valores${ser(j)} são maiores que ${f(g)}?`,
          conta: `Acima da linha de ${f(g)}: ${c.acima.length ? c.acima.map(k => `${D.cats[k]} (${f(v[k])})`).join(', ') : 'nenhum'}. ${c.igual.length ? `Na linha (igual a ${f(g)}, não conta): ${c.igual.map(k => D.cats[k]).join(', ')}.` : ''}`.trim(), ferr: { ferramenta: 'guia', guia: g, serie: j } });
      },
      aumento(sinal) {
        if (!comEixo || n < 5) return null;
        const j = umaSerie(), t = tendenciaLg(D.series[j]), alvo = sinal > 0 ? t.aumento : t.queda;
        if (alvo.length !== 1) return null;
        const nome = x => `De ${D.cats[x.de]} para ${D.cats[x.para]}`;
        const outras = t.v.filter(x => x !== alvo[0]).sort((a, b) => (sinal > 0 ? (b.d > a.d ? 1 : -1) : (a.d > b.d ? 1 : -1)));
        const alts = alternativasLg(nome(alvo[0]), outras.map(nome), rnd);
        if (!alts) return null;
        return Object.assign(alts, { tipo: sinal > 0 ? 'aumento' : 'queda', texto: `De qual ${cat} para o seguinte houve a maior ${sinal > 0 ? 'subida' : 'queda'}${ser(j)}?`,
          conta: `${nome(alvo[0])}: ${f(D.series[j][alvo[0].de])} → ${f(D.series[j][alvo[0].para])}, ${sinal > 0 ? 'subiu' : 'caiu'} ${f(alvo[0].d < 0n ? -alvo[0].d : alvo[0].d)}.`, ferr: { ferramenta: 'variacao', serie: j } });
      },
      grupos() {
        if (ns < 2 || n < 4 || !comEixo) return null;
        const x = 0, y = 1, d = D.cats.map((c, i) => { const q = D.series[y][i] - D.series[x][i]; return q < 0n ? -q : q; });
        const mx = maxBig(d);
        if (!unico(d, mx)) return null;
        const i = d.indexOf(mx), ord = d.map((q, k) => k).sort((a, b) => (d[b] > d[a] ? 1 : d[b] < d[a] ? -1 : 0));
        const alts = alternativasLg(D.cats[i], [D.cats[ord[1]], D.cats[ord[n - 1]], D.cats[ord[2]]], rnd);
        if (!alts) return null;
        return Object.assign(alts, { tipo: 'grupos', texto: `Em qual ${cat} a diferença entre “${D.nomes[x]}” e “${D.nomes[y]}” é a maior?`,
          conta: `Diferenças: ${D.cats.map((c, k) => `${c} ${f(d[k])}`).join('; ')}. A maior é a de ${D.cats[i]}.`, ferr: { ferramenta: 'series', X: x, Y: y } });
      },
      linhaTotal() {
        if (ns < 2 || n < 2) return null;
        const i = Math.floor(rnd() * n), lin = D.series.map(s => s[i]), t = somaBig(lin), geral = somaBig(D.series.map(somaBig));
        const outra = D.series.map(s => s[(i + 1) % n]);
        const alts = alternativasLg(f(t), [f(lin[0]), f(lin[ns - 1]), f(geral), f(somaBig(outra)), f(t + lin[0])], rnd);
        if (!alts) return null;
        return Object.assign(alts, { tipo: 'linhaTotal', texto: `Qual é o total de ${D.cats[i]}, somando ${ns === 2 ? 'as duas colunas' : 'as três colunas'}?`,
          conta: `${D.cats[i]}: ${lin.map(f).join(' + ')} = ${f(t)}.`, ferr: { ferramenta: 'total' } });
      },
    };
    const fila = embaralhar([() => kinds.maior(1), () => kinds.maior(-1), kinds.diferenca, kinds.total, kinds.pct, kinds.acima, () => kinds.aumento(1), () => kinds.aumento(-1), kinds.grupos, kinds.linhaTotal], rnd);
    for (const k of fila) { const q = k(); if (q) return q; }
    return null;
  }
  // ======== FUNÇÕES PURAS (Ler gráficos e tabelas) — fim ========

  // ================= Aba 3: estado =================
  // Exemplos prontos (números diferentes dos da lista 9P3). linhas: [categoria, valor, (valor 2), (valor 3)].
  const EXEMPLOS_LG = {
    chuva: { titulo: 'Chuva por mês num sítio de Coreaú', cab: ['Mês', 'Chuva (mm)'], linhas: [['Jan', 90], ['Fev', 160], ['Mar', 230], ['Abr', 210], ['Mai', 120], ['Jun', 40]], tipo: 'colunas', passo: 50, meio: true },
    turmas: { titulo: 'Alunos do 9º ano por turma', cab: ['Turma', 'Meninos', 'Meninas'], linhas: [['9º A', 14, 16], ['9º B', 17, 13], ['9º C', 12, 18]], tipo: 'tabela' },
    transporte: { titulo: 'Como os alunos chegam, por turno', cab: ['Turno', 'A pé', 'Bicicleta', 'Ônibus'], linhas: [['Manhã', 18, 9, 33], ['Tarde', 22, 11, 27]], tipo: 'tabela' },
    cajuina: { titulo: 'Garrafas de cajuína vendidas na feira', cab: ['Semana', 'Barraca 1', 'Barraca 2'], linhas: [['1ª', 30, 24], ['2ª', 42, 30], ['3ª', 36, 39], ['4ª', 48, 45], ['5ª', 40, 51]], tipo: 'linhas', passo: 10 },
    mudas: { titulo: 'Mudas de caju plantadas pela escola', cab: ['Ano', 'Mudas'], linhas: [['2021', 30], ['2022', 42], ['2023', 54], ['2024', 66]], tipo: 'linhas', passo: 20, meio: true, ferramenta: 'variacao' },
    lucro: { titulo: 'Receita e despesa da cantina (R$)', cab: ['Mês', 'Receita', 'Despesa'], linhas: [['Ago', 520, 380], ['Set', 610, 400], ['Out', 480, 410], ['Nov', 700, 450]], tipo: 'colunas', passo: 100, meio: true },
    esporte: { titulo: 'Esporte preferido da turma', cab: ['Esporte', 'Votos'], linhas: [['Futebol', 14], ['Vôlei', 10], ['Queimada', 12], ['Xadrez', 4]], tipo: 'setores' },
    feijao: { titulo: 'Sacas de feijão colhidas por família', cab: ['Família', 'Sacas'], linhas: [['Silva', 25], ['Sousa', 40], ['Lima', 15], ['Rocha', 30]], tipo: 'pictograma', vale: 10, icone: '●' },
    cantina: { titulo: 'Preços na cantina (R$)', cab: ['Produto', 'Preço (R$)'], linhas: [['Suco', 3], ['Pastel', 4.5], ['Tapioca', 4], ['Bolo', 2.5]], tipo: 'tabela', virar: true },
  };
  state.lg = {
    linhasTxt: [],      // o que está escrito nas caixas { c, v: [texto…] }
    linhas: [],         // última tabela válida [{ c, s: [BigInt…] }]
    ns: 1,              // colunas de valores (1 a 3)
    cab: { c: '', s: ['', '', ''] },
    titulo: '', tipo: 'colunas',
    passo: null, meio: false, valores: true, tabelaNaTela: true, virar: false,
    icone: '🙂', vale: null,
    serie: 0,           // coluna de valores em foco (setores, pictograma, subiu ou caiu)
    ferramenta: null,   // 'guia' | 'dois' | 'total' | 'pct' | 'maior' | 'variacao' | 'series'
    guia: null,         // BigInt (décimos de milésimo)
    A: null, B: null,   // células { i, j }
    kA: ESC, kB: ESC,   // multiplicadores de A e B (× 1)
    pctBase: 'serie', pctTotal: null, // de qual total; "de um total de"
    serX: 0, serY: 1,   // diferença entre os grupos
    pergunta: null,
    chaveQuadro: '', versao: 0,
  };
  function lgSt() { return state.lg; }
  let refsLg = null;
  function nomesLg() { const st = lgSt(); return st.cab.s.slice(0, st.ns).map((t, j) => t || (st.ns === 1 ? 'Valor' : 'Grupo ' + (j + 1))); }
  function cabCLg() { return lgSt().cab.c || 'Categoria'; }
  function focoLg() { const st = lgSt(); return Math.min(st.serie, st.ns - 1); }
  function dadosLg() {
    const st = lgSt();
    return { cats: st.linhas.map(l => l.c), series: Array.from({ length: st.ns }, (_, j) => st.linhas.map(l => l.s[j])), nomes: nomesLg(), cabC: cabCLg(), tipo: st.tipo, foco: focoLg() };
  }
  function valorDe(c) { const st = lgSt(); return c && st.linhas[c.i] ? st.linhas[c.i].s[c.j] : null; }
  function celulaOk(c) { const st = lgSt(); return !!c && c.i < st.linhas.length && c.j < st.ns; }
  function nomeCelula(c) { const D = dadosLg(); return D.cats[c.i] + (D.series.length > 1 ? ' · ' + D.nomes[c.j] : ''); }
  function mudouLg() { const st = lgSt(); st.versao++; st.pergunta = null; if (!celulaOk(st.A)) st.A = null; if (!celulaOk(st.B)) st.B = null; if (st.serX >= st.ns) st.serX = 0; if (st.serY >= st.ns || st.serY === st.serX) st.serY = st.serX === 0 ? Math.min(1, st.ns - 1) : 0; }
  // Continuação da sequência (subiu ou caiu, 1 coluna de valores, sobe ou desce sempre igual): os 2 próximos.
  function fantasmasLg() {
    const st = lgSt();
    if (st.ferramenta !== 'variacao' || st.ns !== 1 || !['colunas', 'linhas', 'tabela'].includes(st.tipo) || st.linhas.length < 3) return null;
    const vals = st.linhas.map(l => l.s[0]), t = tendenciaLg(vals);
    if (t.passo === null) return null;
    const ult = vals[vals.length - 1];
    return { nomes: proximosNomes(st.linhas.map(l => l.c), 2), vals: [ult + t.passo, ult + 2n * t.passo], passo: t.passo };
  }
  function guiaNaFigura() { const st = lgSt(); return st.ferramenta === 'guia' && st.guia !== null && LG_COM_EIXO.includes(st.tipo); }
  // O gráfico atual como dados (o desenho é o da aba 2: desenharGrafico).
  function grafLg() {
    const st = lgSt(), D = dadosLg(), so1 = st.tipo === 'setores' || st.tipo === 'pictograma', j0 = focoLg();
    let cats = D.cats.slice(), series = so1 ? [D.series[j0].slice()] : D.series.map(s => s.slice());
    const nomes = so1 ? [D.nomes[j0]] : D.nomes;
    const fant = fantasmasLg();
    if (fant) { cats = cats.concat(fant.nomes); series = [series[0].concat(fant.vals)]; }
    const faixa = guiaNaFigura() ? [].concat(...series).map(numEsc).concat([numEsc(st.guia)]) : null;
    return { tipo: st.tipo, cats, series, nomes, unidade: so1 || st.ns === 1 ? st.cab.s[so1 ? j0 : 0] : '', passoEsc: st.passo, meio: st.meio, cortado: false,
      valores: st.valores, icone: st.icone, vale: st.vale, faixa, nReal: D.cats.length, fant, j0 };
  }

  // ================= Aba 3: desenho (gráfico da aba 2 + marcas das ferramentas) =================
  const CORES_LG = { A: '#ffd93d', B: '#ffa94d', maior: '#9be7c0', menor: '#ffc2cc', total: '#cfe3ff', base: '#dbe8ff', sobe: '#c8f2dc', desce: '#ffd5d0', sobeForte: '#3ecf8e', desceForte: '#ff8a80', guiaAcima: '#9be7c0', guiaIgual: '#ffd93d', fantasma: '#e3e8f2' };
  const SELO_LG = {
    A: ['#3a2900', 'rgba(255,217,61,0.97)'], B: ['#3a1a00', 'rgba(255,169,77,0.97)'],
    maior: ['#06281a', 'rgba(62,207,142,0.97)'], menor: ['#3a0a14', 'rgba(255,143,163,0.97)'],
    info: ['#0a1c3a', 'rgba(253,249,241,0.97)'], guia: ['#3a2900', 'rgba(255,217,61,0.97)'],
    sobe: ['#06281a', 'rgba(155,231,192,0.95)'], sobeForte: ['#ffffff', 'rgba(28,138,87,0.97)'],
    desce: ['#3a0a0a', 'rgba(255,180,173,0.95)'], desceForte: ['#ffffff', 'rgba(192,57,43,0.97)'], igual: ['#0a1c3a', 'rgba(207,217,238,0.95)'],
    resumo: ['#ffffff', 'rgba(22,58,114,0.96)'], resumo1: ['#3a2900', 'rgba(255,217,61,0.97)'],
  };
  function seloLg(g, texto, x, y, est, tx) {
    const [cor, bg] = SELO_LG[est] || SELO_LG.info;
    const l = makeTextSprite(texto, { color: cor, bg, fontSize: 36, bold: true, scale: escRot() * 0.9 * (tx || 1) });
    l.position.set(x, y, Z_FRENTE + 0.3); l.userData.selo = est; g.add(l);
    return l;
  }
  function caixaSprite(l) { return { x0: l.position.x - l.scale.x / 2, x1: l.position.x + l.scale.x / 2, y0: l.position.y - l.scale.y / 2, y1: l.position.y + l.scale.y / 2 }; }
  function caixaObjLg(o) { return { x0: o.position.x - Math.abs(o.scale.x) / 2, x1: o.position.x + Math.abs(o.scale.x) / 2, y0: o.position.y - Math.abs(o.scale.y) / 2, y1: o.position.y + Math.abs(o.scale.y) / 2 }; }
  function tracejadaV(g, x, y0, y1, cor) { // linha tracejada vertical (o par de tracejada, da aba 1)
    const tr = 0.3, vao = 0.16, mat = matBasico(cor), a = Math.min(y0, y1), b = Math.max(y0, y1);
    for (let y = a; y < b - 1e-6; y += tr + vao) {
      const h = Math.min(tr, b - y), m = new THREE.Mesh(geoCubo(), mat);
      m.scale.set(0.06, h, 0.02); m.position.set(x, y + h / 2, Z_FRENTE + 0.02); m.userData.linha = true; g.add(m);
    }
  }
  // Onde está cada valor na figura: "i|j" → { corpo (coluna, ponto, ícones), tudo (com o número), ponta (fim do valor), v }.
  function ancorasLg(g, G) {
    const A = new Map(), j0 = G.j0 || 0, so1 = G.tipo === 'setores' || G.tipo === 'pictograma';
    const pega = (i, j) => { const k = i + '|' + j; if (!A.has(k)) A.set(k, { i, j, corpo: null, tudo: null }); return A.get(k); };
    const junta = (a, b) => (a ? uniao(a, b) : b);
    g.children.forEach(o => {
      const u = o.userData;
      if (o.isMesh && u.barra !== undefined) {
        const a = pega(u.barra, so1 ? j0 : u.serie), c = caixaObjLg(o);
        a.corpo = junta(a.corpo, c); a.tudo = junta(a.tudo, c); a.v = u.valor; a.malha = o;
        a.ponta = G.tipo === 'barras' ? { x: u.valor >= 0 ? c.x1 : c.x0, y: o.position.y } : { x: o.position.x, y: u.valor >= 0 ? c.y1 : c.y0 };
      } else if (o.isMesh && u.ponto !== undefined) {
        const a = pega(u.ponto, u.serie), c = caixaObjLg(o);
        a.corpo = c; a.tudo = junta(a.tudo, c); a.v = u.valor; a.malha = o; a.ponta = { x: o.position.x, y: o.position.y };
      } else if (o.isMesh && u.icone !== undefined) {
        const a = pega(u.icone, j0), c = caixaObjLg(o);
        a.corpo = junta(a.corpo, c); a.tudo = junta(a.tudo, c);
      } else if (o.isSprite && u.valorBarra !== undefined) {
        const a = pega(u.valorBarra, so1 ? j0 : (u.serie || 0)); a.tudo = junta(a.tudo, caixaSprite(o)); a.rot = o;
      } else if (o.isSprite && u.legendaSetor !== undefined) {
        const a = pega(u.legendaSetor, j0); a.legenda = caixaSprite(o);
      } else if (o.isGroup) {
        o.children.forEach(s => { if (s.isMesh && s.userData.setor !== undefined) { const a = pega(s.userData.setor, j0); a.setor = { cx: o.position.x, cy: o.position.y, a0: s.userData.a0, a1: s.userData.a1, malha: s }; } });
      }
    });
    if (G.tipo === 'pictograma') A.forEach(a => { if (!a.corpo && a.tudo) a.corpo = a.tudo; });
    return A;
  }
  // Contorno de um setor (dois raios e o arco), por cima da pizza.
  function contornoSetor(g, s, cor) {
    const pos = s.malha.geometry.attributes.position;
    let R = 0; for (let k = 0; k < pos.count; k++) R = Math.max(R, Math.hypot(pos.getX(k), pos.getY(k)));
    const z = 0.3, esp = 0.09, pts = [[0, 0]], N = Math.max(2, Math.ceil(Math.abs(s.a0 - s.a1) / (Math.PI / 24)));
    for (let k = 0; k <= N; k++) { const a = s.a0 + (s.a1 - s.a0) * k / N; pts.push([R * Math.cos(a), R * Math.sin(a)]); }
    if (Math.abs(s.a0 - s.a1) < 2 * Math.PI - 1e-9) pts.push([0, 0]);
    for (let k = 0; k + 1 < pts.length; k++) { const m = segmentoTg(g, s.cx + pts[k][0], s.cy + pts[k][1], s.cx + pts[k + 1][0], s.cy + pts[k + 1][1], cor, esp, z); m.userData.contorno = true; }
    return { x0: s.cx - R, x1: s.cx + R, y0: s.cy - R, y1: s.cy + R };
  }
  function folgaCaixa(c, f) { return { x0: c.x0 - f, x1: c.x1 + f, y0: c.y0 - f, y1: c.y1 + f }; }
  // Marca uma célula na figura (moldura e selo; no setor, o contorno; na pizza, o selo vai ao lado da legenda).
  function marcarNaFigura(g, G, a, est, texto, extra) {
    if (!a) return;
    const cor = parseInt((CORES_LG[est] || CORES_LG.A).slice(1), 16);
    if (a.setor) {
      contornoSetor(g, a.setor, est === 'B' ? 0xffa94d : est === 'menor' ? 0xff8fa3 : est === 'maior' ? 0x3ecf8e : 0xffd93d);
      if (a.legenda) { const l = seloLg(g, texto, 0, 0, est); l.position.set(a.legenda.x1 + 0.15 + l.scale.x / 2, (a.legenda.y0 + a.legenda.y1) / 2, Z_FRENTE + 0.3); extra.push(caixaSprite(l)); }
      return;
    }
    if (!a.corpo) return;
    moldura(g, folgaCaixa(a.corpo, 0.07), cor, 0.06);
    const t = a.tudo || a.corpo, l = seloLg(g, texto, 0, 0, est);
    // valor negativo: o selo fica do lado da linha do zero (do outro lado ficam os nomes das categorias)
    const neg = a.v !== undefined && a.v < 0;
    if (G.tipo === 'barras' || G.tipo === 'pictograma') l.position.set(neg ? a.corpo.x1 + 0.12 + l.scale.x / 2 : t.x1 + 0.12 + l.scale.x / 2, (a.corpo.y0 + a.corpo.y1) / 2, Z_FRENTE + 0.3);
    else l.position.set((a.corpo.x0 + a.corpo.x1) / 2, neg && G.tipo === 'colunas' ? a.corpo.y1 + 0.1 + l.scale.y / 2 : t.y1 + 0.1 + l.scale.y / 2, Z_FRENTE + 0.3);
    l.userData.marca = { i: a.i, j: a.j };
    extra.push(caixaSprite(l));
  }
  function eixoGeom(R, G) { // a mesma geometria de eixoGrade (aba 2)
    const ori = G.tipo === 'barras' ? 'h' : 'v';
    return { ori, V: valorParaMundo(R.ex, ori), xE: -CW / 2 - 0.15, xD: CW / 2 + 0.15, yB: -0.15, yT: CH + 0.15 };
  }
  function linhaResumo(g, linhasTxt, caixa, extra, tx) { // o resultado da ferramenta, escrito embaixo da figura
    const larg = Math.max(caixa.x1 - caixa.x0, 6);
    let y = caixa.y0 - 0.25;
    linhasTxt.forEach((t, k) => {
      const op = { color: SELO_LG[k === 0 ? 'resumo1' : 'resumo'][0], bg: SELO_LG[k === 0 ? 'resumo1' : 'resumo'][1], fontSize: 36, bold: true, scale: escRot() * 0.95 * (tx || 1) };
      const nominal = 0.012 * op.scale * 28; // altura de um rótulo sem encolher: a faixa não muda de altura quando o texto muda
      if (String(t).trim()) { // linha em branco: só guarda o lugar (a faixa não muda de altura)
        const l = rotuloQueCabe(t, op, larg, null);
        l.position.set((caixa.x0 + caixa.x1) / 2, y - nominal / 2, Z_FRENTE + 0.3); l.userData.resumo = k; g.add(l);
      }
      extra.push({ x0: (caixa.x0 + caixa.x1) / 2 - larg / 2, x1: (caixa.x0 + caixa.x1) / 2 + larg / 2, y0: y - nominal, y1: y });
      y -= nominal + 0.12;
    });
  }

  // ---------- a tabela da aba 3 (com os totais, a variação, a diferença entre os grupos e as marcas) ----------
  // Categorias nas linhas; "deitada" (st.virar), nas colunas, como nas tabelas das provas. Devolve a malha
  // (tabelaMesh da aba 2) com userData.mapa: "i|j" → [linha, coluna] da célula desenhada.
  function tabelaLg(G, tx) {
    const st = lgSt(), D = dadosLg(), ns = st.ns, n = D.cats.length, f = fmtEsc, ferr = st.ferramenta, j0 = focoLg();
    const totais = ferr === 'total' || ferr === 'pct', fant = G.fant;
    const M = [[D.cabC].concat(D.nomes)], fundo = new Map(), pinta = (r, c, cor) => fundo.set(r + '|' + c, cor);
    D.cats.forEach((c, i) => M.push([c].concat(D.series.map(s => f(s[i])))));
    if (fant) fant.nomes.forEach((nm, k) => { M.push([nm + ' (se continuar)', f(fant.vals[k])]); pinta(n + 1 + k, 0, CORES_LG.fantasma); pinta(n + 1 + k, 1, CORES_LG.fantasma); });
    const nl = M.length; // linhas sem a do total
    let col = 1 + ns;
    const novaColuna = (nome, valores) => { M[0].push(nome); for (let r = 1; r < nl; r++) M[r].push(valores[r - 1] === undefined ? '' : valores[r - 1]); return col++; };
    let cTot = -1, cVar = -1, cDif = -1;
    if (totais && ns >= 2) cTot = novaColuna('Total', D.cats.map((c, i) => f(somaBig(D.series.map(s => s[i])))));
    if (ferr === 'variacao') {
      const t = tendenciaLg(D.series[j0]);
      cVar = novaColuna(ns > 1 ? 'Variação (' + D.nomes[j0] + ')' : 'Variação', ['—'].concat(t.v.map(x => (x.d > 0n ? '+' : '') + f(x.d))).concat(fant ? fant.vals.map(() => (fant.passo > 0n ? '+' : '') + f(fant.passo)) : []));
      t.v.forEach(x => pinta(x.para + 1, cVar, t.aumento.includes(x) ? CORES_LG.sobeForte : t.queda.includes(x) ? CORES_LG.desceForte : x.d > 0n ? CORES_LG.sobe : x.d < 0n ? CORES_LG.desce : null));
    }
    if (ferr === 'series' && ns >= 2) {
      const d = difGrupos();
      cDif = novaColuna('Diferença', d.dif.map(f));
      d.dif.forEach((q, i) => { if (q === d.max && d.max > 0n) pinta(i + 1, cDif, CORES_LG.sobeForte); });
      pinta(0, 1 + st.serX, CORES_LG.base); pinta(0, 1 + st.serY, CORES_LG.base);
    }
    if (totais) {
      const lt = ['Total'].concat(D.series.map(s => f(somaBig(s))));
      if (cTot >= 0) lt.push(f(somaBig(D.series.map(somaBig))));
      while (lt.length < col) lt.push('');
      M.push(lt);
      for (let c = 1; c < 1 + ns; c++) pinta(nl, c, CORES_LG.total);
      if (cTot >= 0) { for (let r = 1; r <= nl; r++) pinta(r, cTot, CORES_LG.total); }
    }
    // marcas das ferramentas
    const cel = c => [c.i + 1, c.j + 1];
    if (ferr === 'dois') { if (celulaOk(st.A)) pinta(...cel(st.A), CORES_LG.A); if (celulaOk(st.B)) pinta(...cel(st.B), CORES_LG.B); }
    if (ferr === 'pct' && celulaOk(st.A)) {
      const [r, c] = cel(st.A), base = basePct();
      if (base === 'serie') { for (let i = 0; i < n; i++) pinta(i + 1, c, CORES_LG.base); if (totais) pinta(nl, c, CORES_LG.total); }
      else if (base === 'linha') { for (let j = 0; j < ns; j++) pinta(r, j + 1, CORES_LG.base); if (cTot >= 0) pinta(r, cTot, CORES_LG.total); }
      else { for (let i = 0; i < n; i++) for (let j = 0; j < ns; j++) pinta(i + 1, j + 1, CORES_LG.base); if (cTot >= 0) pinta(nl, cTot, CORES_LG.total); }
      pinta(r, c, CORES_LG.A);
    }
    if (ferr === 'maior') D.series.forEach((s, j) => {
      const mx = maxBig(s), mn = minBig(s);
      if (mx === mn) return;
      s.forEach((v, i) => { if (v === mx) pinta(i + 1, j + 1, CORES_LG.maior); else if (v === mn) pinta(i + 1, j + 1, CORES_LG.menor); });
    });
    if (ferr === 'guia' && st.guia !== null) D.series.forEach((s, j) => s.forEach((v, i) => { if (v > st.guia) pinta(i + 1, j + 1, CORES_LG.guiaAcima); else if (v === st.guia) pinta(i + 1, j + 1, CORES_LG.guiaIgual); }));
    // deitada: troca linhas e colunas
    const rows = M.length, cols = M[0].length;
    const T = st.virar ? Array.from({ length: cols }, (_, c) => Array.from({ length: rows }, (_, r) => M[r][c])) : M;
    const onde = (r, c) => (st.virar ? [c, r] : [r, c]);
    const mesh = tabelaMesh(T[0], T.slice(1), { tx, fundo: (r, c) => { const [a, b] = onde(r, c); return fundo.get(a + '|' + b) || null; } });
    const mapa = {};
    D.cats.forEach((c, i) => D.nomes.forEach((nm, j) => { mapa[i + '|' + j] = onde(i + 1, j + 1); }));
    mesh.userData.mapa = mapa;
    mesh.userData.colunas = { total: cTot, variacao: cVar, diferenca: cDif, linhaTotal: totais ? nl : -1, virada: st.virar };
    return mesh;
  }
  // Retângulo (no mundo) da célula [r, c] da tabela desenhada.
  function celulaNoMundo(T, r, c) {
    const gr = T.userData.grade, sx = T.userData.larg, sy = T.userData.alt, u = gr.u;
    const x0 = T.position.x - sx / 2 + gr.xs[c] * u, y1 = T.position.y + sy / 2 - r * gr.rowH * u;
    return { x0, x1: x0 + gr.larg[c] * u, y0: y1 - gr.rowH * u, y1 };
  }
  function caixaTabela(T) { return { x0: T.position.x - T.userData.larg / 2, x1: T.position.x + T.userData.larg / 2, y0: T.position.y - T.userData.alt / 2, y1: T.position.y + T.userData.alt / 2 }; }
  function ancorasTabela(T) {
    const A = new Map();
    Object.keys(T.userData.mapa).forEach(k => { const [i, j] = k.split('|').map(Number), [r, c] = T.userData.mapa[k], b = celulaNoMundo(T, r, c); A.set(k, { i, j, corpo: b, tudo: b, v: numEsc(lgSt().linhas[i].s[j]), celula: [r, c] }); });
    return A;
  }
  function basePct() { const st = lgSt(); return st.ns === 1 && st.pctBase !== 'serie' ? 'serie' : st.pctBase; }
  // Diferença entre os grupos (X e Y) em cada categoria: o maior menos o menor.
  function difGrupos() {
    const st = lgSt(), x = st.serX, y = st.serY;
    const dif = st.linhas.map(l => { const q = l.s[y] - l.s[x]; return q < 0n ? -q : q; });
    return { x, y, dif, max: dif.length ? maxBig(dif) : 0n, min: dif.length ? minBig(dif) : 0n };
  }

  // ---------- marcas das ferramentas no gráfico ----------
  const AFASTA_3D_LG = 1.16;
  function passoGuia(ex) { const b = passoBonito(Math.max(ex.grade / 5, 1e-4)); return b; } // a linha-guia anda de passo em passo (ou para num valor)
  function sobreposicoesLg(g, G, R) {
    const st = lgSt(), A = refsLg.ancoras, extra = [], ferr = st.ferramenta, f = fmtEsc, D = dadosLg();
    const comEixo = !!R.ex, E = comEixo ? eixoGeom(R, G) : null, so1 = G.tipo === 'setores' || G.tipo === 'pictograma';
    const anc = c => (c ? A.get(c.i + '|' + c.j) : null);
    const altEixo = Math.max(0, ...g.children.filter(o => o.isSprite && o.userData.marcaEixo !== undefined).map(o => o.scale.y));
    const yAbaixo = E ? E.yB - 0.1 - altEixo - 0.3 : 0; // faixa embaixo dos números do eixo (gráfico de barras)
    // continuação (fantasmas): mais claros, com o selo "se continuar igual"
    if (G.fant) {
      const n0 = G.nReal, cor = TG_COR[0], xs = [], ys = [];
      g.children.forEach(o => {
        const u = o.userData;
        if (o.isMesh && u.barra !== undefined && u.barra >= n0) { o.material = matCor(cor, { transparent: true, opacity: 0.35 }); u.fantasma = true; }
        if (o.isMesh && u.ponto !== undefined && u.ponto >= n0) { o.material = matBasico(cor, { transparent: true, opacity: 0.45 }); u.fantasma = true; }
        if (o.isMesh && u.segmento && u.segmento.de >= n0 - 1) { o.material = matBasico(cor, { transparent: true, opacity: 0.45 }); u.fantasma = true; }
      });
      for (let i = n0; i < G.cats.length; i++) { const a = A.get(i + '|0'); if (a && a.tudo) { xs.push((a.tudo.x0 + a.tudo.x1) / 2); ys.push(a.tudo.y1); } }
      if (xs.length) { const l = seloLg(g, 'se continuar igual', 0, 0, 'info', 0.85); l.position.set(xs.reduce((s, x) => s + x, 0) / xs.length, Math.max(...ys) + 0.12 + l.scale.y / 2, Z_FRENTE + 0.3); l.userData.fantasmaSelo = true; extra.push(caixaSprite(l)); }
    }
    if (ferr === 'guia' && st.guia !== null && E) {
      const gv = numEsc(st.guia), p = E.V(gv);
      const lin = E.ori === 'v' ? segmentoTg(g, E.xE, p, E.xD, p, 0xffd93d, 0.06, Z_FRENTE + 0.12) : segmentoTg(g, p, E.yB, p, E.yT, 0xffd93d, 0.06, Z_FRENTE + 0.12);
      lin.userData.guia = gv;
      const l = seloLg(g, f(st.guia), 0, 0, 'guia');
      const sg = passoGuia(R.ex), casas = Math.max(R.ex.casas, sg.casas);
      const wRes = Math.max(...[R.ex.ini, R.ex.fim, R.ex.fim + sg.passo].map(v => larguraRotuloMundo(Lab.fmtE(v, casas), 36, escRot() * 0.9)), l.scale.x);
      if (E.ori === 'v') { l.position.set(E.xD + 0.2 + l.scale.x / 2, p, Z_FRENTE + 0.3); extra.push({ x0: E.xD + 0.2, x1: E.xD + 0.2 + wRes, y0: E.V(R.ex.ini) - l.scale.y / 2, y1: E.V(R.ex.fim) + l.scale.y / 2 }); }
      else { l.position.set(p, yAbaixo - l.scale.y / 2, Z_FRENTE + 0.3); extra.push({ x0: E.V(R.ex.ini) - wRes / 2, x1: E.V(R.ex.fim) + wRes / 2, y0: yAbaixo - l.scale.y, y1: yAbaixo }); }
      l.userData.guiaRotulo = f(st.guia);
      refsLg.guia = { ori: E.ori, ex: R.ex, V: E.V, p, x0: E.xE, x1: E.xD, y0: E.yB, y1: E.yT, passo: sg.passo, casas };
      if (G.series.length === 1) A.forEach(a => { // 1 coluna de valores: acima da linha, verde; na linha, amarelo
        if (!a.malha || a.v === undefined || a.i >= G.nReal) return;
        const cor = a.v > gv + 1e-12 ? 0x3ecf8e : Math.abs(a.v - gv) <= 1e-12 ? 0xffd93d : null;
        if (cor !== null) a.malha.material = a.malha.userData.ponto !== undefined ? matBasico(cor) : matCor(cor);
        a.malha.userData.guiaCor = cor === 0x3ecf8e ? 'acima' : cor === 0xffd93d ? 'igual' : 'abaixo';
      });
    }
    if (ferr === 'dois') {
      const a = anc(celulaOk(st.A) ? st.A : null), b = anc(celulaOk(st.B) ? st.B : null);
      marcarNaFigura(g, G, a, 'A', 'A', extra);
      marcarNaFigura(g, G, b, 'B', 'B', extra);
      if (a && b && E && a.ponta && b.ponta) {
        const va = valorDe(st.A), vb = valorDe(st.B), d = va >= vb ? va - vb : vb - va, txt = va === vb ? 'iguais' : 'diferença: ' + f(d);
        if (E.ori === 'v') {
          const xb = E.xD + 0.4;
          tracejada(g, a.ponta.x, xb, a.ponta.y, 0xffd93d); tracejada(g, b.ponta.x, xb, b.ponta.y, 0xffa94d);
          const s = segmentoTg(g, xb, a.ponta.y, xb, b.ponta.y, 0xffd93d, 0.07, Z_FRENTE + 0.15); s.userData.chave = true;
          const l = seloLg(g, txt, 0, 0, 'A'); l.position.set(xb + 0.18 + l.scale.x / 2, (a.ponta.y + b.ponta.y) / 2, Z_FRENTE + 0.3); l.userData.diferenca = f(d); extra.push(caixaSprite(l));
        } else {
          const yb = yAbaixo;
          tracejadaV(g, a.ponta.x, yb, a.ponta.y, 0xffd93d); tracejadaV(g, b.ponta.x, yb, b.ponta.y, 0xffa94d);
          const s = segmentoTg(g, a.ponta.x, yb, b.ponta.x, yb, 0xffd93d, 0.07, Z_FRENTE + 0.15); s.userData.chave = true;
          const l = seloLg(g, txt, 0, 0, 'A'); l.position.set((a.ponta.x + b.ponta.x) / 2, yb - 0.15 - l.scale.y / 2, Z_FRENTE + 0.3); l.userData.diferenca = f(d); extra.push(caixaSprite(l));
        }
      }
    }
    if (ferr === 'pct' && celulaOk(st.A)) {
      const r = calcPct();
      if (r && !r.erro) marcarNaFigura(g, G, anc(so1 ? { i: st.A.i, j: G.j0 } : st.A), 'A', r.pctTxt, extra);
    }
    if (ferr === 'maior') {
      const js = so1 ? [G.j0] : G.series.map((s, j) => j);
      js.forEach((j, k) => {
        const s = so1 ? G.series[0] : G.series[j], mx = maxBig(s), mn = minBig(s);
        if (mx === mn) return;
        s.forEach((v, i) => { if (v === mx) marcarNaFigura(g, G, A.get(i + '|' + j), 'maior', 'maior', extra); else if (v === mn) marcarNaFigura(g, G, A.get(i + '|' + j), 'menor', 'menor', extra); });
      });
    }
    if (ferr === 'variacao' && E) {
      const j = G.j0, t = tendenciaLg(D.series[j]);
      t.v.forEach(x => {
        const a = A.get(x.de + '|' + j), b = A.get(x.para + '|' + j);
        if (!a || !b || !a.ponta || !b.ponta) return;
        const est = t.aumento.includes(x) ? 'sobeForte' : t.queda.includes(x) ? 'desceForte' : x.d > 0n ? 'sobe' : x.d < 0n ? 'desce' : 'igual';
        const l = seloLg(g, (x.d > 0n ? '+' : '') + f(x.d), 0, 0, est, 0.85);
        const vizinhos = [...A.values()].filter(q => (q.i === x.de || q.i === x.para) && q.tudo);
        if (E.ori === 'v') l.position.set((a.ponta.x + b.ponta.x) / 2, Math.max(...vizinhos.map(q => q.tudo.y1)) + 0.12 + l.scale.y / 2, Z_FRENTE + 0.3);
        else l.position.set(Math.max(...vizinhos.map(q => q.tudo.x1)) + 0.12 + l.scale.x / 2, (a.ponta.y + b.ponta.y) / 2, Z_FRENTE + 0.3);
        l.userData.variacao = { de: x.de, para: x.para, d: f(x.d) };
        extra.push(caixaSprite(l));
      });
    }
    if (ferr === 'series' && G.series.length >= 2) {
      const d = difGrupos();
      d.dif.forEach((q, i) => {
        const ax = A.get(i + '|' + d.x), ay = A.get(i + '|' + d.y);
        if (!ax || !ay || !ax.ponta || !ay.ponta) return;
        const grupo = [...A.values()].filter(z => z.i === i && z.tudo);
        if (G.tipo === 'linhas') tracejadaV(g, ax.ponta.x, ax.ponta.y, ay.ponta.y, 0xffd93d);
        const l = seloLg(g, f(q), 0, 0, q === d.max && d.max > 0n ? 'sobeForte' : 'info', 0.85);
        if (E.ori === 'v') l.position.set((ax.ponta.x + ay.ponta.x) / 2, Math.max(...grupo.map(z => z.tudo.y1)) + 0.12 + l.scale.y / 2, Z_FRENTE + 0.3);
        else l.position.set(Math.max(...grupo.map(z => z.tudo.x1)) + 0.12 + l.scale.x / 2, (ax.ponta.y + ay.ponta.y) / 2, Z_FRENTE + 0.3);
        l.userData.difGrupo = { i, d: f(q) };
        extra.push(caixaSprite(l));
      });
    }
    // Total: a conta vai na faixa embaixo da figura (resumoLg) e, na tabela, na linha e na coluna do total.
    return extra;
  }

  // ---------- as contas de cada ferramenta (o painel e a faixa embaixo da figura usam as mesmas) ----------
  function soTipo1() { const t = lgSt().tipo; return t === 'setores' || t === 'pictograma'; }
  function calcPct() {
    const st = lgSt(), D = dadosLg();
    if (!celulaOk(st.A)) return null;
    const c = soTipo1() ? { i: st.A.i, j: focoLg() } : st.A, v = valorDe(c), base = basePct();
    let tot, baseTxt, parcelas;
    if (base === 'serie') { parcelas = D.series[c.j]; baseTxt = D.series.length > 1 ? `de “${D.nomes[c.j]}”` : ''; }
    else if (base === 'linha') { parcelas = D.series.map(s => s[c.i]); baseTxt = `de ${D.cats[c.i]}`; }
    else { parcelas = D.series.map(somaBig); baseTxt = 'da tabela toda'; }
    tot = somaBig(parcelas);
    if (tot <= 0n || v < 0n || [].concat(...D.series).some(x => x < 0n)) return { erro: 'A porcentagem do total só faz sentido com valores de 0 para cima e total maior que 0.', c };
    const fr = fracao(v, tot), pctTxt = pctLg(v, tot), dec = decimalExato(fr), ang = txtAte2(fracao(360n * v, tot));
    const r = { c, v, tot, parcelas, base, baseTxt, fr, pctTxt, dec, ang, resto: pctLg(tot - v, tot) };
    if (lgSt().pctTotal !== null) { const T = lgSt().pctTotal; r.T = T; r.deT = fracao(v * T, tot * ESC); }
    return r;
  }
  function calcDois() {
    const st = lgSt();
    if (celulaOk(st.A) && !celulaOk(st.B) && st.kA !== ESC) { const a = valorDe(st.A); return { a, nA: nomeCelula(st.A), kA: st.kA, so: true, mult: true, pA: fracao(a * st.kA, ESC * ESC) }; } // só A, multiplicado (ex.: 410 litros × R$ 2,50)
    if (!celulaOk(st.A) || !celulaOk(st.B)) return null;
    const a = valorDe(st.A), b = valorDe(st.B), kA = st.kA, kB = st.kB, mult = kA !== ESC || kB !== ESC;
    const r = { a, b, nA: nomeCelula(st.A), nB: nomeCelula(st.B), mult, kA, kB };
    if (mult) { r.pA = fracao(a * kA, ESC * ESC); r.pB = fracao(b * kB, ESC * ESC); r.soma = fracSoma(r.pA, r.pB); return r; } // frações exatas
    r.dif = a >= b ? a - b : b - a; r.soma = a + b;
    if (a > 0n && b > 0n) { r.razao = fracao(a, b); r.palavras = vezesPalavras(r.razao); }
    if (a > 0n) { r.var = b - a; r.varPct = pctLg(r.var < 0n ? -r.var : r.var, a); r.varFr = fracao(r.var < 0n ? -r.var : r.var, a); }
    return r;
  }
  const vezTxt = f => (fracNum(f) < 2 ? 'vez' : 'vezes');
  // Linhas da faixa embaixo da figura (curtas: lidas de longe, no projetor).
  function resumoLg(G, R) {
    const st = lgSt(), D = dadosLg(), f = fmtEsc, ferr = st.ferramenta, j0 = focoLg();
    if (!ferr || !ferramentaServe(ferr, st.tipo, st.ns)) return [];
    if (ferr === 'guia') {
      if (st.guia === null) return ['Linha-guia: toque em Linha em… ou arraste a linha', ' '];
      const ls = D.series.map((s, j) => { const c = contarGuia(s, st.guia); return { c, nome: D.nomes[j] }; });
      if (ls.length === 1) { const c = ls[0].c; return [`Linha-guia em ${f(st.guia)}`, `acima dela: ${c.acima.length} · na linha: ${c.igual.length} · abaixo: ${c.abaixo.length}`]; }
      return [`Linha-guia em ${f(st.guia)}`, 'acima dela: ' + ls.map(x => `${x.nome} ${x.c.acima.length}`).join(' · ')];
    }
    if (ferr === 'dois') {
      const r = calcDois();
      if (!r) return ['Dois valores: toque em A e em B', ' '];
      if (r.so) return [`A × ${f(r.kA)} = ${f(r.a)} × ${f(r.kA)} ${igualOuAprox(r.pA)}`, ' '];
      if (r.mult) return [`${f(r.a)} × ${f(r.kA)} + ${f(r.b)} × ${f(r.kB)}`, `= ${medidaCurta(r.pA)} + ${medidaCurta(r.pB)} ${igualOuAprox(r.soma)}`];
      const l1 = r.a === r.b ? `A = B = ${f(r.a)}` : r.a > r.b ? `A − B = ${f(r.a)} − ${f(r.b)} = ${f(r.dif)}` : `B − A = ${f(r.b)} − ${f(r.a)} = ${f(r.dif)}`;
      const l2 = r.var !== undefined ? `de A para B: ${r.var > 0n ? 'subiu' : r.var < 0n ? 'caiu' : 'ficou igual'}${r.var !== 0n ? ` ${f(r.var < 0n ? -r.var : r.var)} (${r.varPct})` : ''}` : `A + B = ${f(r.soma)}`;
      return [l1, l2];
    }
    if (ferr === 'total') {
      const tot = D.series.map(somaBig);
      if (soTipo1()) return [`Total: ${D.series[j0].map(f).join(' + ')} = ${f(tot[j0])}`];
      if (D.series.length === 1) return [`Total: ${D.series[0].map(f).join(' + ')} = ${f(tot[0])}`];
      return ['Total: ' + D.nomes.map((nm, j) => `${nm} ${f(tot[j])}`).join(' · '), `total geral: ${tot.map(f).join(' + ')} = ${f(somaBig(tot))}`];
    }
    if (ferr === 'pct') {
      const r = calcPct();
      if (!r) return ['Porcentagem: escolha a parte', ' '];
      if (r.erro) return [r.erro];
      const l1 = `${nomeCelula(r.c)}: ${f(r.v)} de ${f(r.tot)} ${r.pctTxt.startsWith('≈') ? '' : '= '}${r.pctTxt}`;
      return [l1, r.T !== undefined ? `${r.pctTxt} de ${f(r.T)} = ${medidaCurta(r.deT)}` : `os outros: 100% − ${r.pctTxt.replace('≈ ', '')} = ${r.resto.replace('≈ ', '')}`];
    }
    if (ferr === 'maior') {
      const js = soTipo1() ? [j0] : D.series.map((s, j) => j);
      return js.map(j => {
        const s = D.series[j], mx = maxBig(s), mn = minBig(s), nomes = v => listaE(D.cats.filter((c, i) => s[i] === v));
        return (D.series.length > 1 ? D.nomes[j] + ': ' : '') + (mx === mn ? `todos iguais (${f(mx)})` : `maior ${nomes(mx)} (${f(mx)}) · menor ${nomes(mn)} (${f(mn)}) · diferença ${f(mx - mn)}`);
      });
    }
    if (ferr === 'variacao') {
      const t = tendenciaLg(D.series[j0]), nm = x => `${D.cats[x.de]} → ${D.cats[x.para]}`;
      const l1 = [t.aumento.length ? `maior subida: ${t.aumento.map(nm).join(', ')} (+${f(t.aumento[0].d)})` : 'nenhuma subida', t.queda.length ? `maior queda: ${t.queda.map(nm).join(', ')} (${f(t.queda[0].d)})` : 'nenhuma queda'].join(' · ');
      const fant = fantasmasLg();
      if (t.passo !== null) return [`${t.passo > 0n ? 'sobe' : 'cai'} sempre ${f(t.passo < 0n ? -t.passo : t.passo)}, de um para o seguinte`, fant ? 'se continuar igual: ' + fant.nomes.map((n, k) => `${n}: ${f(fant.vals[k])}`).join(' · ') : `de ${f(D.series[j0][0])} para ${f(D.series[j0][D.series[j0].length - 1])}`];
      return [l1, fant ? `${t.passo > 0n ? 'sobe' : 'cai'} sempre ${f(t.passo < 0n ? -t.passo : t.passo)}: ${fant.nomes.map((n, k) => `${n}: ${f(fant.vals[k])}`).join(' · ')}` : `subiu ${t.sobe} ${t.sobe === 1 ? 'vez' : 'vezes'} e caiu ${t.desce} ${t.desce === 1 ? 'vez' : 'vezes'}`];
    }
    if (ferr === 'series') {
      const d = difGrupos(), onde = D.cats.filter((c, i) => d.dif[i] === d.max);
      return [`maior diferença entre ${D.nomes[d.x]} e ${D.nomes[d.y]}: ${listaE(onde)} (${f(d.max)})`];
    }
    return [];
  }
  // O painel de resultados: as contas, por extenso.
  function resultadoLg() {
    const st = lgSt(), D = dadosLg(), f = fmtEsc, ferr = st.ferramenta, j0 = focoLg(), e = escHtml, out = [];
    if (!ferr) return ['Escolha uma <b>ferramenta de leitura</b> no painel (linha-guia, dois valores, total, porcentagem, maior e menor, subiu ou caiu) ou faça uma <b>pergunta de leitura</b> com estes dados.'];
    if (!ferramentaServe(ferr, st.tipo, st.ns)) return [motivoNaoServe(ferr)];
    if (ferr === 'guia') {
      if (st.guia === null) return ['Digite onde fica a linha (ex.: 100) ou escolha “Levar até”.'];
      out.push(`<b>Linha-guia em ${f(st.guia)}</b>${LG_COM_EIXO.includes(st.tipo) ? ' (lida no eixo)' : ''}.`);
      D.series.forEach((s, j) => {
        const c = contarGuia(s, st.guia), lst = ix => (ix.length ? ix.map(i => `${e(D.cats[i])} (${f(s[i])})`).join(', ') : 'nenhum');
        out.push(`${D.series.length > 1 ? e(D.nomes[j]) + ': ' : ''}<b>acima</b> (maior que ${f(st.guia)}): ${c.acima.length} — ${lst(c.acima)}; <b>na linha</b> (igual): ${c.igual.length}${c.igual.length ? ' — ' + lst(c.igual) : ''}; <b>abaixo</b>: ${c.abaixo.length}.`);
      });
      out.push(`“Mais de ${f(st.guia)}” não inclui o ${f(st.guia)}: o que está na linha não conta.`);
      return out;
    }
    if (ferr === 'dois') {
      const r = calcDois();
      if (!r) return ['Escolha A e B: toque em duas colunas, pontos ou células, ou use as caixas.'];
      if (r.so) return [`<b>A</b> = ${e(r.nA)}: ${f(r.a)}.`, `<b>A × ${f(r.kA)}</b> = ${f(r.a)} × ${f(r.kA)} ${igualOuAprox(r.pA)}.`, 'Escolha B para comparar os dois.'];
      out.push(`<b>A</b> = ${e(r.nA)}: ${f(r.a)} · <b>B</b> = ${e(r.nB)}: ${f(r.b)}.`);
      if (r.mult) {
        out.push(`A × ${f(r.kA)} = ${f(r.a)} × ${f(r.kA)} ${igualOuAprox(r.pA)}; B × ${f(r.kB)} = ${f(r.b)} × ${f(r.kB)} ${igualOuAprox(r.pB)}.`);
        out.push(`<b>Soma:</b> ${medidaCurta(r.pA)} + ${medidaCurta(r.pB)} ${igualOuAprox(r.soma)}.`);
        return out;
      }
      if (r.a === r.b) out.push(`<b>Diferença:</b> A e B são iguais (${f(r.a)}).`);
      else if (r.a > r.b) out.push(`<b>Diferença:</b> A − B = ${f(r.a)} − ${f(r.b)} = ${f(r.dif)}: ${e(r.nA)} tem ${f(r.dif)} a mais que ${e(r.nB)}.`);
      else out.push(`<b>Diferença:</b> B − A = ${f(r.b)} − ${f(r.a)} = ${f(r.dif)}: ${e(r.nB)} tem ${f(r.dif)} a mais que ${e(r.nA)}.`);
      out.push(`<b>Soma:</b> A + B = ${f(r.a)} + ${f(r.b)} = ${f(r.soma)}.`);
      if (r.razao) out.push(`<b>Quantas vezes:</b> A ÷ B = ${f(r.a)} ÷ ${f(r.b)} = ${medidaTexto(r.razao)}: ${f(r.a)} é ${r.palavras ? r.palavras + ' ' + f(r.b) : fracNum(r.razao) < 1 ? fracTexto(r.razao) + ' de ' + f(r.b) : medidaCurta(r.razao) + ' ' + vezTxt(r.razao) + ' ' + f(r.b)}.`);
      if (r.var !== undefined) out.push(r.var === 0n ? `<b>De A para B:</b> ficou igual.` : `<b>De A para B:</b> ${r.var > 0n ? 'subiu' : 'caiu'} ${f(r.var < 0n ? -r.var : r.var)}; ${f(r.var < 0n ? -r.var : r.var)} ÷ ${f(r.a)} = ${fracTexto(r.varFr)} ${igualPct(r.varPct)} ${r.var > 0n ? 'a mais' : 'a menos'}.`);
      else out.push('De A para B em porcentagem: só quando A é maior que 0.');
      return out;
    }
    if (ferr === 'total') {
      const tot = D.series.map(somaBig);
      const js = soTipo1() ? [j0] : D.series.map((s, j) => j);
      js.forEach(j => out.push(`<b>Total${D.series.length > 1 ? ' de ' + e(D.nomes[j]) : ''}:</b> ${D.series[j].map(f).join(' + ')} = ${f(tot[j])}.`));
      if (D.series.length > 1 && !soTipo1()) {
        D.cats.forEach((c, i) => out.push(`${e(c)}: ${D.series.map(s => f(s[i])).join(' + ')} = ${f(somaBig(D.series.map(s => s[i])))}.`));
        out.push(`<b>Total geral:</b> ${tot.map(f).join(' + ')} = ${f(somaBig(tot))}.`);
      }
      return out;
    }
    if (ferr === 'pct') {
      const r = calcPct();
      if (!r) return ['Escolha a parte (toque numa coluna, ponto ou célula, ou use a caixa).'];
      if (r.erro) return [r.erro];
      out.push(`<b>Parte:</b> ${e(nomeCelula(r.c))} = ${f(r.v)}. <b>Total${r.baseTxt ? ' ' + e(r.baseTxt) : ''}:</b> ${r.parcelas.map(f).join(' + ')} = ${f(r.tot)}.`);
      out.push(`${f(r.v)} de ${f(r.tot)} = ${f(r.v)}/${f(r.tot)}${fracTexto(r.fr) !== f(r.v) + '/' + f(r.tot) ? ' = ' + fracTexto(r.fr) : ''}${r.dec ? ' = ' + r.dec : ''} ${r.pctTxt.startsWith('≈') ? '' : '= '}<b>${r.pctTxt}</b>.`);
      out.push(`Os outros: 100% − ${r.pctTxt.replace('≈ ', '')} = ${r.resto.replace('≈ ', '')}.`);
      out.push(`Num gráfico de setores: ${fracTexto(r.fr)} × 360° ${r.ang.exato ? '=' : '≈'} ${r.ang.txt}°.`);
      if (r.T !== undefined) out.push(`<b>De um total de ${f(r.T)}:</b> ${fracTexto(r.fr)} de ${f(r.T)} = ${f(r.T)} × ${f(r.v)} ÷ ${f(r.tot)} ${decimalDe(r.deT).exato ? '=' : '≈'} ${medidaCurta(r.deT).replace('≈ ', '')}.`);
      return out;
    }
    if (ferr === 'maior') {
      const js = soTipo1() ? [j0] : D.series.map((s, j) => j);
      js.forEach(j => {
        const s = D.series[j], mx = maxBig(s), mn = minBig(s), nomes = v => listaE(D.cats.filter((c, i) => s[i] === v).map(e));
        if (mx === mn) { out.push(`${D.series.length > 1 ? e(D.nomes[j]) + ': ' : ''}todos os valores são iguais (${f(mx)}).`); return; }
        out.push(`${D.series.length > 1 ? '<b>' + e(D.nomes[j]) + '</b> — ' : ''}<b>maior:</b> ${nomes(mx)} (${f(mx)}); <b>menor:</b> ${nomes(mn)} (${f(mn)}). Do menor ao maior: ${f(mx)} − ${f(mn)} = ${f(mx - mn)}.`);
      });
      if (D.series.length > 1 && !soTipo1()) {
        const todos = [].concat(...D.series), mx = maxBig(todos), quem = [];
        D.series.forEach((s, j) => s.forEach((v, i) => { if (v === mx) quem.push(`${e(D.cats[i])} · ${e(D.nomes[j])}`); }));
        out.push(`Maior valor da tabela: ${f(mx)} (${listaE(quem)}).`);
      }
      return out;
    }
    if (ferr === 'variacao') {
      const s = D.series[j0], t = tendenciaLg(s), nm = x => `${e(D.cats[x.de])} → ${e(D.cats[x.para])}`;
      if (D.series.length > 1) out.push(`Coluna em foco: <b>${e(D.nomes[j0])}</b> (troque em “Coluna em foco”).`);
      out.push(t.v.map(x => `${nm(x)}: ${x.d > 0n ? 'subiu ' + f(x.d) : x.d < 0n ? 'caiu ' + f(-x.d) : 'ficou igual'} (${f(s[x.de])} → ${f(s[x.para])})`).join('; ') + '.');
      if (t.aumento.length) out.push(`<b>Maior subida:</b> ${t.aumento.map(nm).join(', ')} (+${f(t.aumento[0].d)}).`);
      if (t.queda.length) out.push(`<b>Maior queda:</b> ${t.queda.map(nm).join(', ')} (${f(t.queda[0].d)}).`);
      out.push(`Subiu ${t.sobe} ${t.sobe === 1 ? 'vez' : 'vezes'}, caiu ${t.desce} ${t.desce === 1 ? 'vez' : 'vezes'}${t.v.length - t.sobe - t.desce ? `, ficou igual ${t.v.length - t.sobe - t.desce} ${t.v.length - t.sobe - t.desce === 1 ? 'vez' : 'vezes'}` : ''}: ${{ sobe: 'só subiu', desce: 'só caiu', igual: 'ficou sempre igual', misto: 'subiu e caiu', um: 'há um valor só' }[t.tipo]}.`);
      const pri = s[0], ult = s[s.length - 1], dd = ult - pri;
      if (s.length >= 2) out.push(`Do primeiro ao último: de ${f(pri)} para ${f(ult)}, ${dd > 0n ? 'subiu ' + f(dd) : dd < 0n ? 'caiu ' + f(-dd) : 'ficou igual'}${dd !== 0n && pri > 0n ? ` (${f(dd < 0n ? -dd : dd)} ÷ ${f(pri)} ${igualPct(pctLg(dd < 0n ? -dd : dd, pri))} ${dd > 0n ? 'a mais' : 'a menos'})` : ''}.`);
      const fant = fantasmasLg();
      if (fant) out.push(`<b>${t.passo > 0n ? 'Sobe' : 'Cai'} sempre ${f(t.passo < 0n ? -t.passo : t.passo)}:</b> se continuar igual, ${fant.nomes.map((n, k) => `${e(n)}: ${f(k ? fant.vals[0] : ult)} ${t.passo > 0n ? '+' : '−'} ${f(t.passo < 0n ? -t.passo : t.passo)} = ${f(fant.vals[k])}`).join('; ')} (mais claros no gráfico).`);
      else if (t.passo !== null) out.push(`${t.passo > 0n ? 'Sobe' : 'Cai'} sempre ${f(t.passo < 0n ? -t.passo : t.passo)}.`);
      return out;
    }
    if (ferr === 'series') {
      const d = difGrupos(), x = D.nomes[d.x], y = D.nomes[d.y];
      D.cats.forEach((c, i) => { const a = st.linhas[i].s[d.x], b = st.linhas[i].s[d.y]; out.push(`${e(c)}: ${a >= b ? `${e(x)} − ${e(y)} = ${f(a)} − ${f(b)}` : `${e(y)} − ${e(x)} = ${f(b)} − ${f(a)}`} = ${f(d.dif[i])}.`); });
      out.push(`<b>Maior diferença:</b> ${listaE(D.cats.filter((c, i) => d.dif[i] === d.max).map(e))} (${f(d.max)}). <b>Menor:</b> ${listaE(D.cats.filter((c, i) => d.dif[i] === d.min).map(e))} (${f(d.min)}).`);
      return out;
    }
    return out;
  }
  function motivoNaoServe(ferr) {
    const st = lgSt();
    if (ferr === 'series' && st.ns < 2) return 'A diferença entre os grupos precisa de 2 ou 3 colunas de valores (toque em “+ coluna de valores”).';
    if (ferr === 'series') return 'Setores e pictograma mostram uma coluna de valores só: veja a diferença entre os grupos na tabela, em colunas, barras ou linhas.';
    if (ferr === 'guia') return 'A linha-guia lê valores num eixo: use a tabela, colunas, barras ou linhas.';
    return 'Subiu ou caiu compara valores em ordem (meses, anos…): use a tabela, colunas, barras ou linhas.';
  }

  // ---------- cena ----------
  function buildLg() {
    const st = lgSt(), g = new THREE.Group();
    refsLg = { ancoras: new Map(), ancorasTabela: null, guia: null, R: null, G: null, tabela: null, caixa: null };
    if (!st.linhas.length) { atualizarTextosLg(null); return g; }
    const G = grafLg(), salvo = refsTg;
    refsTg = null; // barraTg e grafSetores guardam peças para a animação da aba 2: aqui, não
    let R, caixa;
    try {
      if (st.tipo === 'tabela') {
        R = { tipo: 'tabela', caixa: null };
        const T = tabelaLg(G, 1.5); T.position.set(0, 0, 0.05); T.userData.tabelaPrincipal = true; g.add(T);
        refsLg.tabela = T; refsLg.ancorasTabela = ancorasTabela(T); refsLg.ancoras = refsLg.ancorasTabela;
        caixa = caixaTabela(T);
      } else {
        R = desenharGrafico(g, G, {});
        caixa = R.caixa;
        if (!R.aviso) { refsLg.ancoras = ancorasLg(g, G); sobreposicoesLg(g, G, R).forEach(c => { caixa = uniao(caixa, c); }); }
        if (st.tabelaNaTela) {
          const T = tabelaLg(G, 1); T.userData.tabelaLado = true;
          caixa = porTabelaAoLado(g, T, caixa, 0.8);
          refsLg.tabela = T; refsLg.ancorasTabela = ancorasTabela(T);
        }
      }
      const res = R.aviso ? [] : resumoLg(G, R);
      if (res.length) { const ex2 = []; linhaResumo(g, res, caixa, ex2, st.tipo === 'tabela' ? 1.35 : 1); ex2.forEach(c => { caixa = uniao(caixa, c); }); }
    } finally { refsTg = salvo; }
    refsLg.R = R; refsLg.G = G; refsLg.caixa = caixa;
    enquadrar(caixa, 'lg|' + chaveCaixa(caixa), AFASTA_3D_LG);
    atualizarTextosLg(R);
    return g;
  }

  // ---------- painel ----------
  function atualizarTextosLg(R) {
    const st = lgSt(), d = document, D = dadosLg(), f = fmtEsc, P = st.pergunta;
    d.getElementById('lgStatTipo').textContent = LG_NOME_TIPO[st.tipo] + (st.ferramenta ? ' · ' + LG_NOME_FERR[st.ferramenta] : '');
    const tot = D.series.map(somaBig);
    d.getElementById('lgStatTotal').textContent = !st.linhas.length ? '—' : D.series.length > 1 ? D.nomes.map((nm, j) => `${nm} ${f(tot[j])}`).join(' · ') : f(tot[0]);
    let escala = '—';
    if (R && R.ex) escala = linhaPasso(R.ex);
    else if (R && R.vale) escala = `cada ícone vale ${f(R.vale)}`;
    else if (R && R.partes) escala = 'círculo = total = 100% = 360°';
    d.getElementById('lgStatEscala').textContent = escala;
    d.getElementById('lgLinhaEscala').classList.toggle('hidden', st.tipo === 'tabela');
    d.getElementById('lgResultado').innerHTML = (P && !P.revelado ? ['A pergunta está aberta: a turma responde e o professor toca em <b>Revelar</b>.'] : resultadoLg()).map(t => `<div class="linha">${t}</div>`).join('');
    const avTipo = d.getElementById('lgTipoAviso');
    avTipo.textContent = R && R.aviso && !R.teto ? '⚠ ' + R.aviso.join(' ') : '';
    avTipo.classList.toggle('aviso-erro', !!avTipo.textContent);
    const avEsc = d.getElementById('lgEscalaAviso');
    let info = '';
    if (R && R.ex) {
      if (R.ex.info.excesso) { const e = R.ex.info.excesso; info = `Com passo ${f(st.passo)}, o eixo de ${fmtNumTg(e.ini, e.casas)} a ${fmtNumTg(e.fim, e.casas)} teria ${fmtBig(BigInt(e.marcas))} marcas: o gráfico mostra até ${TG_TETO_MARCAS}. Usei o passo automático (${fmtNumTg(R.ex.passo, R.ex.casas)}).`; }
      if (st.meio && !R.ex.meio) info += (info ? ' ' : '') + 'Com mais de 25 marcas no eixo, a linha do meio fica de fora (a grade ficaria cheia demais).';
    }
    avEsc.textContent = info;
    const avVale = d.getElementById('lgValeAviso');
    if (!d.getElementById('lgValeInput').classList.contains('campo-invalido')) {
      avVale.classList.remove('aviso-erro');
      avVale.textContent = R && R.teto ? `Com cada ícone valendo ${f(R.vale)}, ${D.cats[R.teto.i] || ''} precisaria de ${fmtBig(R.teto.total)} ícones numa linha: o pictograma desenha até ${TG_TETO_ICONES}. Use um valor maior para o ícone (ex.: ${f(R.teto.sug)}).` : '';
    }
    const avF = d.getElementById('lgFerrAviso');
    avF.textContent = st.ferramenta && !ferramentaServe(st.ferramenta, st.tipo, st.ns) ? '⚠ ' + motivoNaoServe(st.ferramenta) : '';
    avF.classList.toggle('aviso-erro', !!avF.textContent);
    atualizarBotoesLg();
    atualizarPerguntaUI();
    const titulo = st.titulo || 'Sua tabela';
    updateShapeNameBanner(P ? P.texto : titulo + ' — ' + LG_NOME_TIPO[st.tipo] + (st.ferramenta ? ' · ' + LG_NOME_FERR[st.ferramenta] : ''));
  }
  function opcoesCelulas(sel, valor, comVazio) {
    const st = lgSt(), D = dadosLg();
    let h = comVazio ? '<option value="">—</option>' : '';
    D.cats.forEach((c, i) => D.nomes.forEach((nm, j) => { h += `<option value="${i}|${j}">${escHtml(c + (D.series.length > 1 ? ' · ' + nm : '') + ' (' + fmtEsc(st.linhas[i].s[j]) + ')')}</option>`; }));
    if (sel._opcoes !== h) { sel.innerHTML = h; sel._opcoes = h; }
    sel.value = valor ? valor.i + '|' + valor.j : '';
  }
  function atualizarBotoesLg() {
    const st = lgSt(), d = document, comEixo = LG_COM_EIXO.includes(st.tipo);
    d.querySelectorAll('.lg-tipo-btn').forEach(b => { const a = b.dataset.tipo === st.tipo; b.classList.toggle('active', a); b.setAttribute('aria-pressed', a ? 'true' : 'false'); });
    d.querySelectorAll('.lg-ferr-btn').forEach(b => {
      const a = b.dataset.ferr === st.ferramenta; b.classList.toggle('active', a); b.setAttribute('aria-pressed', a ? 'true' : 'false');
      b.disabled = !ferramentaServe(b.dataset.ferr, st.tipo, st.ns);
    });
    const liga = (id, on, txtOn, txtOff) => { const b = d.getElementById(id); b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); if (txtOn) b.textContent = on ? txtOn : txtOff; };
    liga('lgMeioBtn', st.meio);
    liga('lgValoresBtn', st.valores);
    liga('lgTabelaTelaBtn', st.tabelaNaTela);
    liga('lgVirarBtn', st.virar, '⤾ Tabela de pé (categorias nas linhas)', '⤾ Deitar a tabela (categorias nas colunas)');
    d.getElementById('lgValoresBtn').disabled = st.tipo === 'tabela';
    d.getElementById('lgTabelaTelaBtn').disabled = st.tipo === 'tabela';
    d.getElementById('lgEscalaGrupo').classList.toggle('hidden', !comEixo);
    d.getElementById('lgPictoGrupo').classList.toggle('hidden', st.tipo !== 'pictograma');
    ['lgCabS2', 'lgCabS3'].forEach((id, k) => d.getElementById(id).classList.toggle('hidden', st.ns < k + 2));
    d.getElementById('lgLinhaBtn').disabled = st.linhasTxt.length >= LG_TETO_LINHAS;
    d.getElementById('lgColMaisBtn').disabled = st.ns >= LG_TETO_SERIES;
    d.getElementById('lgColMenosBtn').disabled = st.ns <= 1;
    const serieG = d.getElementById('lgSerieGrupo'), usaFoco = st.ns > 1 && (st.tipo === 'setores' || st.tipo === 'pictograma' || st.ferramenta === 'variacao');
    serieG.classList.toggle('hidden', !usaFoco);
    const nomes = nomesLg(), opS = nomes.map((nm, j) => `<option value="${j}">${escHtml(nm)}</option>`).join('');
    ['lgSerie', 'lgSerX', 'lgSerY'].forEach(id => { const s = d.getElementById(id); if (s._opcoes !== opS) { s.innerHTML = opS; s._opcoes = opS; } });
    d.getElementById('lgSerie').value = String(focoLg()); d.getElementById('lgSerX').value = String(st.serX); d.getElementById('lgSerY').value = String(st.serY);
    d.getElementById('lgFerrDica').textContent = st.ferramenta ? LG_DICA_FERR[st.ferramenta] : 'Escolha uma ferramenta: ela mostra a leitura na figura e a conta no painel de resultados.';
    const vis = { lgGuiaGrupo: 'guia', lgDoisGrupo: 'dois', lgPctGrupo: 'pct', lgSeriesGrupo: 'series' };
    Object.keys(vis).forEach(id => d.getElementById(id).classList.toggle('hidden', st.ferramenta !== vis[id] || !ferramentaServe(vis[id], st.tipo, st.ns)));
    if (st.ferramenta === 'guia') {
      const gi = d.getElementById('lgGuiaInput');
      if (!gi.classList.contains('campo-invalido') && d.activeElement !== gi) gi.value = st.guia === null ? '' : fmtEsc(st.guia);
      opcoesCelulas(d.getElementById('lgGuiaAte'), null, true);
    }
    if (st.ferramenta === 'dois') { opcoesCelulas(d.getElementById('lgA'), st.A, true); opcoesCelulas(d.getElementById('lgB'), st.B, true); }
    if (st.ferramenta === 'pct') {
      opcoesCelulas(d.getElementById('lgPctCel'), st.A, true);
      const pb = d.getElementById('lgPctBase'), D = dadosLg(), c = celulaOk(st.A) ? st.A : null;
      const op = [['serie', st.ns > 1 && c ? `de “${D.nomes[c.j]}” (a coluna)` : 'da coluna (todos os valores)']];
      if (st.ns > 1 && !soTipo1()) op.push(['linha', c ? `de ${D.cats[c.i]} (a linha)` : 'da linha'], ['tudo', 'da tabela toda']);
      const h = op.map(([v, t]) => `<option value="${v}">${escHtml(t)}</option>`).join('');
      if (pb._opcoes !== h) { pb.innerHTML = h; pb._opcoes = h; }
      pb.value = soTipo1() ? 'serie' : basePct();
    }
  }
  function atualizarPerguntaUI() {
    const st = lgSt(), P = st.pergunta, d = document;
    d.getElementById('lgPerguntaJogo').classList.toggle('hidden', !P);
    const box = d.getElementById('lgPerguntaBox');
    if (!P) { box.classList.add('hidden'); box.innerHTML = ''; return; }
    d.querySelectorAll('.lg-escolha').forEach(b => {
      const i = +b.dataset.i, a = P.escolha === i;
      b.classList.toggle('active', a); b.setAttribute('aria-pressed', a ? 'true' : 'false');
      b.classList.toggle('btn-verde', P.revelado && i === P.correta);
    });
    d.getElementById('lgRevelarBtn').disabled = P.revelado;
    box.classList.remove('hidden');
    let h = `<b>${escHtml(P.texto)}</b>` + P.alternativas.map((a, i) => `<div class="linha">${P.revelado && i === P.correta ? '✓ ' : ''}<b>${LETRAS[i]})</b> ${escHtml(a)}</div>`).join('');
    if (!P.revelado) h += '<div class="linha">A turma escolhe A, B, C ou D (toque na letra, no painel). Depois toque em <b>Revelar</b>.</div>';
    else {
      h += `<div class="resposta">Resposta: <b>${LETRAS[P.correta]}) ${escHtml(P.alternativas[P.correta])}</b>. ${escHtml(P.conta)}</div>`;
      if (P.escolha !== null) h += `<div class="linha">${P.escolha === P.correta ? `A turma escolheu ${LETRAS[P.escolha]}: acertou!` : `A turma escolheu ${LETRAS[P.escolha]}; a certa é ${LETRAS[P.correta]}.`}</div>`;
    }
    box.innerHTML = h;
  }

  // ---------- caixas da tabela ----------
  function renderTabelaLg() {
    const st = lgSt(), box = document.getElementById('lgTabela'), so1 = st.linhasTxt.length <= 1;
    box.innerHTML = st.linhasTxt.map((l, i) => `<div class="mmm-linha tg-linha"><input type="text" class="campo lg-c" autocomplete="off" data-i="${i}" value="${escHtml(l.c)}" aria-label="Categoria da linha ${i + 1}">` +
      Array.from({ length: st.ns }, (_, j) => `<input type="text" class="campo lg-v" inputmode="decimal" autocomplete="off" data-i="${i}" data-j="${j}" value="${escHtml(l.v[j] == null ? '' : l.v[j])}" aria-label="Valor ${j + 1} da linha ${i + 1}">`).join('') +
      `<button class="mmm-tirar lg-tirar" data-i="${i}" aria-label="Tirar a linha ${i + 1}" title="Tirar esta linha"${so1 ? ' disabled' : ''}>×</button></div>`).join('');
    const campos = () => [Array.from(box.querySelectorAll('.lg-c')), Array.from(box.querySelectorAll('.lg-v'))];
    const aplicar = (final) => {
      const s2 = lgSt(), [cs, vs] = campos();
      cs.forEach(inp => { s2.linhasTxt[+inp.dataset.i].c = inp.value; });
      vs.forEach(inp => { s2.linhasTxt[+inp.dataset.i].v[+inp.dataset.j] = inp.value; });
      const r = validarTabelaN(s2.linhasTxt, s2.ns);
      cs.forEach(inp => { const e = r.erros[+inp.dataset.i].c; if (!e) marcar(inp, ''); else if (final) marcar(inp, e); });
      vs.forEach(inp => { const e = r.erros[+inp.dataset.i].v[+inp.dataset.j]; if (!e) marcar(inp, ''); else if (final) marcar(inp, e); });
      mostrarAvisos(document.getElementById('lgTabelaAviso'), cs.concat(vs), '');
      if (!r.ok) return;
      if (final) {
        vs.forEach(inp => { inp.value = fmtEsc(r.linhas[+inp.dataset.i].s[+inp.dataset.j]); s2.linhasTxt[+inp.dataset.i].v[+inp.dataset.j] = inp.value; });
        cs.forEach(inp => { inp.value = r.linhas[+inp.dataset.i].c; s2.linhasTxt[+inp.dataset.i].c = inp.value; });
      }
      const chave = x => JSON.stringify(x.map(l => [l.c].concat(l.s.map(String))));
      if (chave(r.linhas) !== chave(s2.linhas)) { s2.linhas = r.linhas; mudouLg(); limparExemploLg(); rebuildNoQuadro(); }
    };
    campos().forEach(lista => lista.forEach(inp => { inp.addEventListener('input', () => aplicar(false)); inp.addEventListener('change', () => aplicar(true)); }));
    box.querySelectorAll('.lg-tirar').forEach(b => b.addEventListener('click', () => {
      const s2 = lgSt();
      if (s2.linhasTxt.length <= 1) return;
      s2.linhasTxt.splice(parseInt(b.dataset.i, 10), 1);
      renderTabelaLg(); aplicarTabelaLgDoTexto();
    }));
  }
  function aplicarTabelaLgDoTexto() {
    const st = lgSt(), r = validarTabelaN(st.linhasTxt, st.ns), box = document.getElementById('lgTabela'), todos = [];
    box.querySelectorAll('.lg-c').forEach(inp => { marcar(inp, r.erros[+inp.dataset.i].c); todos.push(inp); });
    box.querySelectorAll('.lg-v').forEach(inp => { marcar(inp, r.erros[+inp.dataset.i].v[+inp.dataset.j]); todos.push(inp); });
    mostrarAvisos(document.getElementById('lgTabelaAviso'), todos, '');
    if (r.ok) { st.linhas = r.linhas; mudouLg(); limparExemploLg(); }
    rebuild();
  }
  function novaLinhaLg() {
    const st = lgSt(), aviso = document.getElementById('lgTabelaAviso');
    if (st.linhasTxt.length >= LG_TETO_LINHAS) { aviso.textContent = `⚠ A tabela tem no máximo ${LG_TETO_LINHAS} linhas (com mais, os nomes não cabem embaixo das colunas).`; aviso.classList.add('aviso-erro'); return; }
    let k = st.linhasTxt.length + 1, nome = 'Item ' + k;
    const usados = new Set(st.linhasTxt.map(l => String(l.c).trim().toLocaleLowerCase('pt-BR')));
    while (usados.has(nome.toLocaleLowerCase('pt-BR'))) nome = 'Item ' + (++k);
    st.linhasTxt.push({ c: nome, v: Array.from({ length: st.ns }, () => '1') });
    renderTabelaLg(); aplicarTabelaLgDoTexto();
  }
  function mudarColunasLg(delta) {
    const st = lgSt(), aviso = document.getElementById('lgTabelaAviso'), ns = st.ns + delta;
    if (ns > LG_TETO_SERIES) { aviso.textContent = `⚠ No máximo ${LG_TETO_SERIES} colunas de valores (com mais, as colunas agrupadas ficam finas demais para ler).`; aviso.classList.add('aviso-erro'); return; }
    if (ns < 1) return;
    st.linhasTxt.forEach(l => { if (delta > 0) l.v[ns - 1] = l.v[ns - 2]; else l.v.length = ns; });
    if (delta > 0 && !st.cab.s[ns - 1]) { st.cab.s[ns - 1] = 'Grupo ' + ns; document.getElementById('lgCabS' + ns).value = st.cab.s[ns - 1]; }
    if (delta > 0 && ns === 2 && !st.cab.s[0]) { st.cab.s[0] = 'Grupo 1'; document.getElementById('lgCabS1').value = 'Grupo 1'; }
    st.ns = ns; st.serie = Math.min(st.serie, ns - 1);
    renderTabelaLg(); aplicarTabelaLgDoTexto();
  }
  function usarTabelaTextoLg() {
    const inp = document.getElementById('lgListaInput'), aviso = document.getElementById('lgListaAviso');
    const itens = lerTabelaTextoN(inp.value);
    let erro = '';
    if (!itens.length) erro = 'Digite pelo menos uma linha (ex.: Jan: 90; Fev: 160).';
    else if (itens.some(x => x.ruim && x.v.length > LG_TETO_SERIES)) erro = `Use no máximo ${LG_TETO_SERIES} colunas de valores (ex.: Manhã: 18 / 9 / 33).`;
    else if (itens.some(x => x.ruim)) erro = 'Escreva cada linha com o nome e o valor, separados por dois-pontos, e as linhas separadas por ponto e vírgula (ex.: Jan: 90; Fev: 160). Para mais colunas: Manhã: 18 / 9 / 33.';
    else if (itens.length > LG_TETO_LINHAS) erro = `Use até ${LG_TETO_LINHAS} linhas.`;
    else if (itens.some(x => x.v.length !== itens[0].v.length)) erro = 'Escreva o mesmo número de valores em todas as linhas (ex.: Manhã: 18 / 9; Tarde: 22 / 11).';
    if (!erro) {
      const r = validarTabelaN(itens, itens[0].v.length);
      if (!r.ok) { erro = r.erros.map((x, i) => { const e = x.c || x.v.find(Boolean); return e ? `${itens[i].c || 'linha ' + (i + 1)}: ${e}` : ''; }).filter(Boolean).slice(0, 2).join(' '); }
      else carregarTabelaLg(itens.map(x => [x.c].concat(x.v)), null, null);
    }
    if (erro) { marcarCampo(inp, aviso, erro); return; }
    marcarCampo(inp, aviso, '', `Tabela com ${fmtBig(BigInt(itens.length))} ${itens.length === 1 ? 'linha' : 'linhas'} e ${itens[0].v.length} ${itens[0].v.length === 1 ? 'coluna' : 'colunas'} de valores.`);
  }
  function sortearTabelaLg() {
    const st = lgSt(), meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago'];
    const n = 4 + Math.floor(rnd() * 3), ini = Math.floor(rnd() * 3);
    carregarTabelaLg(meses.slice(ini, ini + n).map(c => [c].concat(Array.from({ length: st.ns }, () => 2 + Math.floor(rnd() * 19)))), 'Valores sorteados', null);
  }
  function limparExemploLg() { document.getElementById('lgExemplo').value = ''; }
  // Carrega uma tabela: linhas [[categoria, valor, (valor 2), (valor 3)], …]; cab: [categoria, série 1, …].
  function carregarTabelaLg(linhasIn, titulo, cab) {
    const st = lgSt(), d = document;
    st.ns = Math.max(1, Math.min(LG_TETO_SERIES, (linhasIn[0] || [0, 0]).length - 1));
    const txt = v => (typeof v === 'number' ? fmtEsc(escalaDeNumero(v)) : String(v));
    st.linhasTxt = linhasIn.map(l => ({ c: String(l[0]), v: l.slice(1, 1 + st.ns).map(txt) }));
    if (cab) { st.cab = { c: cab[0] || '', s: [cab[1] || '', cab[2] || '', cab[3] || ''] }; ['lgCabC', 'lgCabS1', 'lgCabS2', 'lgCabS3'].forEach((id, k) => { d.getElementById(id).value = k ? st.cab.s[k - 1] : st.cab.c; }); }
    if (titulo !== null) { st.titulo = titulo || ''; d.getElementById('lgTitulo').value = st.titulo; }
    const r = validarTabelaN(st.linhasTxt, st.ns);
    st.linhas = r.linhas;
    st.linhasTxt.forEach((l, i) => l.v.forEach((t, j) => { if (r.linhas[i].s[j] !== null) l.v[j] = fmtEsc(r.linhas[i].s[j]); }));
    st.serie = Math.min(st.serie, st.ns - 1);
    mudouLg();
    ['lgTabelaAviso', 'lgListaAviso'].forEach(id => { const a = d.getElementById(id); a.textContent = ''; a.classList.remove('aviso-erro'); });
    marcar(d.getElementById('lgListaInput'), '');
    renderTabelaLg(); rebuild();
  }
  // Ferramentas e opções voltam ao padrão (exemplos e modo aula).
  function zerarOpcoesLg(op) {
    op = op || {};
    const st = lgSt(), d = document;
    st.tipo = op.tipo || 'colunas'; st.passo = op.passo ? escalaDeNumero(op.passo) : null; st.meio = !!op.meio;
    st.valores = op.valores !== false; st.tabelaNaTela = op.tabelaNaTela !== false; st.virar = !!op.virar;
    st.icone = op.icone || '🙂'; st.vale = op.vale ? escalaDeNumero(op.vale) : null; st.serie = op.serie || 0;
    st.ferramenta = op.ferramenta || null; st.guia = op.guia !== undefined && op.guia !== null ? escalaDeNumero(op.guia) : null;
    st.A = op.A || null; st.B = op.B || null; st.kA = ESC; st.kB = ESC; st.pctBase = op.pctBase || 'serie'; st.pctTotal = op.pctTotal ? escalaDeNumero(op.pctTotal) : null;
    st.serX = 0; st.serY = 1; st.pergunta = null;
    d.getElementById('lgPassoInput').value = st.passo ? fmtEsc(st.passo) : '';
    d.getElementById('lgValeInput').value = st.vale ? fmtEsc(st.vale) : '';
    d.getElementById('lgIcone').value = st.icone;
    d.getElementById('lgPctTotal').value = st.pctTotal ? fmtEsc(st.pctTotal) : '';
    ['lgKA', 'lgKB'].forEach(id => { d.getElementById(id).value = ''; });
    ['lgPassoInput', 'lgValeInput', 'lgGuiaInput', 'lgKA', 'lgKB', 'lgPctTotal'].forEach(id => marcar(d.getElementById(id), ''));
    ['lgValeAviso', 'lgPassoAviso', 'lgGuiaAviso', 'lgDoisAviso', 'lgPctAviso', 'lgPerguntaAviso', 'lgFerrAviso'].forEach(id => { const a = d.getElementById(id); a.textContent = ''; a.classList.remove('aviso-erro'); });
  }
  function carregarExemploLg(chave) {
    const ex = EXEMPLOS_LG[chave];
    if (!ex) return;
    zerarOpcoesLg(ex);
    carregarTabelaLg(ex.linhas, ex.titulo, ex.cab);
    document.getElementById('lgExemplo').value = chave;
  }
  function escolherTipoLg(tipo) {
    const st = lgSt();
    if (!LG_TIPOS.includes(tipo)) return;
    st.tipo = tipo; st.pergunta = null;
    rebuild();
  }
  function escolherFerramenta(ferr) {
    const st = lgSt();
    if (ferr !== null && !LG_FERR.includes(ferr)) return;
    st.ferramenta = st.ferramenta === ferr ? null : ferr;
    st.pergunta = null;
    const D = dadosLg();
    if (st.ferramenta === 'guia' && st.guia === null && st.linhas.length) { // começa no meio do caminho, num valor "redondo"
      const s = D.series[focoLg()], mx = numEsc(maxBig(s));
      const ex = escalaEixo(0, mx), b = passoBonito(Math.max(ex.passo / 2, 1e-4));
      st.guia = escalaDeNumero(Number((Math.round(mx / 2 / b.passo) * b.passo).toFixed(4)));
    }
    if (st.ferramenta === 'dois' && !celulaOk(st.A) && st.linhas.length >= 2) { st.A = { i: 0, j: 0 }; st.B = { i: 1, j: 0 }; }
    if (st.ferramenta === 'pct' && !celulaOk(st.A) && st.linhas.length) st.A = { i: 0, j: 0 };
    rebuild();
  }
  function definirGuia(txt) {
    const st = lgSt(), inp = document.getElementById('lgGuiaInput'), aviso = document.getElementById('lgGuiaAviso');
    const r = validarValor(txt);
    if (r.erro) { marcarCampo(inp, aviso, r.erro); return false; }
    marcarCampo(inp, aviso, '');
    inp.value = fmtEsc(r.s); st.guia = r.s; st.pergunta = null; rebuild();
    return true;
  }
  function moverGuia(sinal) {
    const st = lgSt(), gr = refsLg && refsLg.guia;
    if (st.guia === null) return;
    const passo = gr ? BigInt(Math.max(1, Math.round(gr.passo * ESC_N))) : ESC;
    const r = st.guia % passo, piso = st.guia / passo - (r < 0n ? 1n : 0n); // múltiplo do passo logo abaixo
    st.guia = (r === 0n ? piso + BigInt(sinal) : sinal > 0 ? piso + 1n : piso) * passo;
    st.pergunta = null; rebuild();
  }
  function celulaDe(v) { if (!v) return null; const [i, j] = String(v).split('|').map(Number); return Number.isInteger(i) && Number.isInteger(j) ? { i, j } : null; }
  function definirMult(qual, txt) {
    const st = lgSt(), inp = document.getElementById(qual === 'A' ? 'lgKA' : 'lgKB'), aviso = document.getElementById('lgDoisAviso');
    if (String(txt == null ? '' : txt).trim() === '') { st['k' + qual] = ESC; marcar(inp, ''); mostrarAvisos(aviso, [document.getElementById('lgKA'), document.getElementById('lgKB')], ''); rebuild(); return; }
    const r = validarValor(String(txt).replace(/^\s*[×x*]\s*/i, ''));
    if (r.erro || r.s <= 0n) { marcar(inp, r.erro || 'O multiplicador tem de ser maior que 0 (ex.: 2).'); mostrarAvisos(aviso, [document.getElementById('lgKA'), document.getElementById('lgKB')], ''); return; }
    marcar(inp, ''); mostrarAvisos(aviso, [document.getElementById('lgKA'), document.getElementById('lgKB')], '');
    inp.value = fmtEsc(r.s); st['k' + qual] = r.s; rebuild();
  }
  function definirPctTotal(txt) {
    const st = lgSt(), inp = document.getElementById('lgPctTotal'), aviso = document.getElementById('lgPctAviso');
    if (String(txt == null ? '' : txt).trim() === '') { st.pctTotal = null; marcarCampo(inp, aviso, ''); rebuild(); return; }
    const r = validarValor(txt);
    if (r.erro) { marcarCampo(inp, aviso, r.erro); return; }
    if (r.s <= 0n) { marcarCampo(inp, aviso, 'O total tem de ser maior que 0 (ex.: 200).'); return; }
    marcarCampo(inp, aviso, ''); inp.value = fmtEsc(r.s); st.pctTotal = r.s; rebuild();
  }
  function definirPassoLg(txt) {
    const st = lgSt(), inp = document.getElementById('lgPassoInput'), aviso = document.getElementById('lgPassoAviso');
    if (String(txt == null ? '' : txt).trim() === '') { st.passo = null; marcarCampo(inp, aviso, ''); inp.value = ''; rebuild(); return; }
    const r = validarValor(txt);
    if (r.erro) { marcarCampo(inp, aviso, r.erro); return; }
    if (r.s <= 0n) { marcarCampo(inp, aviso, 'O passo tem de ser maior que 0 (ex.: 5).'); return; }
    marcarCampo(inp, aviso, ''); inp.value = fmtEsc(r.s); st.passo = r.s; rebuild();
  }
  function definirValeLg(txt) {
    const st = lgSt(), inp = document.getElementById('lgValeInput'), aviso = document.getElementById('lgValeAviso');
    if (String(txt == null ? '' : txt).trim() === '') { st.vale = null; marcarCampo(inp, aviso, ''); inp.value = ''; rebuild(); return; }
    const r = validarValor(txt);
    if (r.erro) { marcarCampo(inp, aviso, r.erro); return; }
    if (r.s <= 0n) { marcarCampo(inp, aviso, 'Cada ícone tem de valer mais que 0 (ex.: 5).'); return; }
    marcarCampo(inp, aviso, ''); inp.value = fmtEsc(r.s); st.vale = r.s; rebuild();
  }
  function alternarLg(chave) { const st = lgSt(); st[chave] = !st[chave]; rebuild(); }
  // Toque na figura: marca a célula (A, B, a parte da porcentagem) ou leva a linha-guia até o valor.
  function tocarCelula(c) {
    const st = lgSt();
    if (!celulaOk(c)) return false;
    if (st.ferramenta === 'guia') { st.guia = valorDe(c); st.pergunta = null; rebuild(); return true; }
    if (st.ferramenta === 'dois') {
      if (!celulaOk(st.A) || (celulaOk(st.A) && celulaOk(st.B))) { st.A = c; st.B = null; }
      else if (st.A.i === c.i && st.A.j === c.j) return false;
      else st.B = c;
      rebuild(); return true;
    }
    if (st.ferramenta === 'pct') { st.A = c; rebuild(); return true; }
    if ((st.ferramenta === 'variacao' || st.ferramenta === 'maior') && st.ns > 1) { st.serie = c.j; rebuild(); return true; }
    return false;
  }

  // ---------- pergunta de leitura ----------
  function novaPerguntaLg() {
    const st = lgSt(), aviso = document.getElementById('lgPerguntaAviso');
    aviso.textContent = ''; aviso.classList.remove('aviso-erro');
    const avisa = t => { aviso.textContent = '⚠ ' + t; aviso.classList.add('aviso-erro'); st.pergunta = null; rebuild(); return false; };
    if (st.linhas.length < 2) return avisa('Para fazer uma pergunta, a tabela precisa de pelo menos 2 linhas.');
    let q = null;
    for (let k = 0; k < 4 && !q; k++) q = gerarPerguntaLg(dadosLg(), rnd);
    if (!q) return avisa('Com estes dados não consegui montar 4 alternativas diferentes: ponha mais linhas ou mude algum valor.');
    st.ferramenta = null;
    st.pergunta = Object.assign(q, { escolha: null, revelado: false });
    rebuild();
    return true;
  }
  function escolherPerguntaLg(i) { const P = lgSt().pergunta; if (!P || P.revelado) return; P.escolha = P.escolha === i ? null : i; atualizarPerguntaUI(); }
  function revelarPerguntaLg() {
    const st = lgSt(), P = st.pergunta;
    if (!P || P.revelado) return;
    P.revelado = true;
    const fz = P.ferr || {};
    st.ferramenta = fz.ferramenta && ferramentaServe(fz.ferramenta, st.tipo, st.ns) ? fz.ferramenta : null;
    if (fz.serie !== undefined) st.serie = fz.serie;
    if (fz.A) st.A = fz.A;
    if (fz.B) st.B = fz.B;
    if (fz.ferramenta === 'dois') { st.kA = ESC; st.kB = ESC; }
    if (fz.base) st.pctBase = fz.base;
    if (fz.guia !== undefined) st.guia = fz.guia;
    if (fz.X !== undefined) { st.serX = fz.X; st.serY = fz.Y; }
    rebuild();
  }
  function fecharPerguntaLg() { const st = lgSt(); st.pergunta = null; document.getElementById('lgPerguntaAviso').textContent = ''; rebuild(); }

  // ---------- toque e arraste na cena (linha-guia e marcar células) ----------
  const toqueLg = { id: null, x: 0, y: 0, t: 0, arrasta: false, moveu: false };
  function noCanvas(e) { const r = renderer.domElement.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, W: r.width || 1, H: r.height || 1 }; }
  function naTela(x, y, z, p) { const v = new THREE.Vector3(x, y, z).project(camAtiva); return { x: (v.x + 1) / 2 * p.W, y: (1 - v.y) / 2 * p.H }; }
  function noMundo(p) { // ponto da tela → ponto do plano do gráfico (z = 0)
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(p.x / p.W * 2 - 1, 1 - p.y / p.H * 2), camAtiva);
    const q = new THREE.Vector3();
    return ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), q) ? q : null;
  }
  function pertoDaGuia(p) {
    const gr = refsLg && refsLg.guia;
    if (!gr || state.tab !== 'lg' || lgSt().ferramenta !== 'guia') return false;
    const raio = Lab.toque ? 24 : 14;
    if (gr.ori === 'v') { const a = naTela(gr.x0, gr.p, 0, p), b = naTela(gr.x1, gr.p, 0, p); return Math.abs(p.y - (a.y + b.y) / 2) <= raio && p.x >= Math.min(a.x, b.x) - raio && p.x <= Math.max(a.x, b.x) + raio; }
    const a = naTela(gr.p, gr.y0, 0, p), b = naTela(gr.p, gr.y1, 0, p);
    return Math.abs(p.x - (a.x + b.x) / 2) <= raio && p.y >= Math.min(a.y, b.y) - raio && p.y <= Math.max(a.y, b.y) + raio;
  }
  // Valor da linha-guia no ponto p da tela: para num valor da tabela a até 6 px; senão, de passo em passo.
  function valorDaGuia(p) {
    const gr = refsLg.guia, w = noMundo(p);
    if (!w) return null;
    const ex = gr.ex, mundo = gr.ori === 'v' ? w.y : w.x, k = (gr.ori === 'v' ? CH : CW) / (ex.fim - ex.ini), off = gr.ori === 'v' ? 0 : -CW / 2;
    let v = ex.ini + (mundo - off) / k;
    v = Math.max(ex.ini, Math.min(ex.fim, v));
    const pxPorUnidade = Math.abs((gr.ori === 'v' ? naTela(0, gr.V(ex.fim), 0, p).y - naTela(0, gr.V(ex.ini), 0, p).y : naTela(gr.V(ex.fim), 0, 0, p).x - naTela(gr.V(ex.ini), 0, 0, p).x) / (ex.fim - ex.ini));
    let melhor = null;
    [].concat(...dadosLg().series).forEach(x => { const d = Math.abs(numEsc(x) - v) * pxPorUnidade; if (d <= 6 && (!melhor || d < melhor.d)) melhor = { d, x }; });
    if (melhor) return melhor.x;
    return escalaDeNumero(Number((Math.round(v / gr.passo) * gr.passo).toFixed(Math.min(4, gr.casas))));
  }
  // Célula tocada: coluna, ponto, ícones, setor ou célula da tabela (com folga de 8 px; ponto: 18 px).
  function celulaTocada(p) {
    const listas = [refsLg && refsLg.ancoras, refsLg && refsLg.ancorasTabela].filter(Boolean);
    let melhor = null;
    listas.forEach(A => A.forEach(a => {
      if (a.i >= lgSt().linhas.length) return;
      if (a.setor) {
        const w = noMundo(p);
        if (!w) return;
        let ang = Math.atan2(w.y - a.setor.cy, w.x - a.setor.cx);
        const r = Math.hypot(w.x - a.setor.cx, w.y - a.setor.cy), [lo, hi] = [a.setor.a1, a.setor.a0];
        while (ang < lo) ang += 2 * Math.PI; while (ang > hi) ang -= 2 * Math.PI;
        if (r <= 3.0 && ang >= lo && ang <= hi) melhor = { c: { i: a.i, j: a.j }, d: 0 };
        return;
      }
      if (!a.corpo) return;
      const q0 = naTela(a.corpo.x0, a.corpo.y0, 0, p), q1 = naTela(a.corpo.x1, a.corpo.y1, 0, p);
      const folga = a.malha && a.malha.userData.ponto !== undefined ? 18 : 8;
      const x0 = Math.min(q0.x, q1.x) - folga, x1 = Math.max(q0.x, q1.x) + folga, y0 = Math.min(q0.y, q1.y) - folga, y1 = Math.max(q0.y, q1.y) + folga;
      if (p.x < x0 || p.x > x1 || p.y < y0 || p.y > y1) return;
      const d = Math.hypot(p.x - (x0 + x1) / 2, p.y - (y0 + y1) / 2);
      if (!melhor || d < melhor.d) melhor = { c: { i: a.i, j: a.j }, d };
    }));
    return melhor ? melhor.c : null;
  }
  container.addEventListener('pointerdown', (e) => {
    if (state.tab !== 'lg' || annotateMode || e.button > 0) return;
    const p = noCanvas(e);
    Object.assign(toqueLg, { id: e.pointerId, x: p.x, y: p.y, t: performance.now(), arrasta: false, moveu: false });
    if (pertoDaGuia(p)) {
      toqueLg.arrasta = true;
      e.stopPropagation(); // a câmera não desliza: quem anda é a linha
      try { container.setPointerCapture(e.pointerId); } catch (err) {}
    }
  }, true);
  container.addEventListener('pointermove', (e) => {
    if (state.tab !== 'lg' || toqueLg.id !== e.pointerId) return;
    const p = noCanvas(e);
    if (Math.hypot(p.x - toqueLg.x, p.y - toqueLg.y) > 6) toqueLg.moveu = true;
    if (!toqueLg.arrasta) return;
    e.stopPropagation();
    const v = valorDaGuia(p);
    if (v !== null && v !== lgSt().guia) { lgSt().guia = v; lgSt().pergunta = null; rebuildNoQuadro(); }
  }, true);
  function fimToqueLg(e, soltou) {
    if (state.tab !== 'lg' || toqueLg.id !== e.pointerId) return;
    const p = noCanvas(e), era = toqueLg.arrasta;
    toqueLg.id = null; toqueLg.arrasta = false;
    if (era) { e.stopPropagation(); try { container.releasePointerCapture(e.pointerId); } catch (err) {} return; }
    if (soltou && !toqueLg.moveu && performance.now() - toqueLg.t < 700) { const c = celulaTocada(p); if (c) tocarCelula(c); }
  }
  container.addEventListener('pointerup', (e) => fimToqueLg(e, true), true);
  container.addEventListener('pointercancel', (e) => fimToqueLg(e, false), true);

  // ---------- ligações dos controles da aba 3 ----------
  document.getElementById('lgExemplo').addEventListener('change', () => carregarExemploLg(document.getElementById('lgExemplo').value));
  document.getElementById('lgTitulo').addEventListener('input', () => { lgSt().titulo = document.getElementById('lgTitulo').value.trim(); atualizarTextosLg(refsLg && refsLg.R); });
  ['lgCabC', 'lgCabS1', 'lgCabS2', 'lgCabS3'].forEach((id, k) => {
    const inp = document.getElementById(id);
    inp.addEventListener('input', () => { const t = inp.value.trim().slice(0, MAX_ROTULO); if (k) lgSt().cab.s[k - 1] = t; else lgSt().cab.c = t; rebuildNoQuadro(); });
  });
  document.getElementById('lgLinhaBtn').addEventListener('click', novaLinhaLg);
  document.getElementById('lgSortearBtn').addEventListener('click', sortearTabelaLg);
  document.getElementById('lgColMaisBtn').addEventListener('click', () => mudarColunasLg(1));
  document.getElementById('lgColMenosBtn').addEventListener('click', () => mudarColunasLg(-1));
  document.getElementById('lgListaBtn').addEventListener('click', usarTabelaTextoLg);
  document.querySelectorAll('.lg-tipo-btn').forEach(b => b.addEventListener('click', () => escolherTipoLg(b.dataset.tipo)));
  document.querySelectorAll('.lg-ferr-btn').forEach(b => b.addEventListener('click', () => escolherFerramenta(b.dataset.ferr)));
  document.getElementById('lgValoresBtn').addEventListener('click', () => alternarLg('valores'));
  document.getElementById('lgTabelaTelaBtn').addEventListener('click', () => alternarLg('tabelaNaTela'));
  document.getElementById('lgVirarBtn').addEventListener('click', () => alternarLg('virar'));
  document.getElementById('lgMeioBtn').addEventListener('click', () => alternarLg('meio'));
  document.getElementById('lgSerie').addEventListener('change', () => { lgSt().serie = +document.getElementById('lgSerie').value || 0; rebuild(); });
  document.getElementById('lgSerX').addEventListener('change', () => { const st = lgSt(), x = +document.getElementById('lgSerX').value || 0; if (x === st.serY) st.serY = st.serX; st.serX = x; rebuild(); });
  document.getElementById('lgSerY').addEventListener('change', () => { const st = lgSt(), y = +document.getElementById('lgSerY').value || 0; if (y === st.serX) st.serX = st.serY; st.serY = y; rebuild(); });
  document.getElementById('lgPassoInput').addEventListener('change', () => definirPassoLg(document.getElementById('lgPassoInput').value));
  document.getElementById('lgPassoAutoBtn').addEventListener('click', () => definirPassoLg(''));
  document.getElementById('lgIcone').addEventListener('change', () => { lgSt().icone = document.getElementById('lgIcone').value; rebuild(); });
  document.getElementById('lgValeInput').addEventListener('change', () => definirValeLg(document.getElementById('lgValeInput').value));
  document.getElementById('lgGuiaInput').addEventListener('change', () => definirGuia(document.getElementById('lgGuiaInput').value));
  document.getElementById('lgGuiaInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); definirGuia(document.getElementById('lgGuiaInput').value); } });
  document.getElementById('lgGuiaMenosBtn').addEventListener('click', () => moverGuia(-1));
  document.getElementById('lgGuiaMaisBtn').addEventListener('click', () => moverGuia(1));
  document.getElementById('lgGuiaAte').addEventListener('change', () => { const c = celulaDe(document.getElementById('lgGuiaAte').value); if (c) tocarCelula(c); });
  document.getElementById('lgA').addEventListener('change', () => { lgSt().A = celulaDe(document.getElementById('lgA').value); rebuild(); });
  document.getElementById('lgB').addEventListener('change', () => { lgSt().B = celulaDe(document.getElementById('lgB').value); rebuild(); });
  document.getElementById('lgKA').addEventListener('change', () => definirMult('A', document.getElementById('lgKA').value));
  document.getElementById('lgKB').addEventListener('change', () => definirMult('B', document.getElementById('lgKB').value));
  document.getElementById('lgTrocarBtn').addEventListener('click', () => { const st = lgSt(); [st.A, st.B] = [st.B, st.A]; [st.kA, st.kB] = [st.kB, st.kA]; const a = document.getElementById('lgKA'), b = document.getElementById('lgKB'); [a.value, b.value] = [b.value, a.value]; rebuild(); });
  document.getElementById('lgPctCel').addEventListener('change', () => { lgSt().A = celulaDe(document.getElementById('lgPctCel').value); rebuild(); });
  document.getElementById('lgPctBase').addEventListener('change', () => { lgSt().pctBase = document.getElementById('lgPctBase').value || 'serie'; rebuild(); });
  document.getElementById('lgPctTotal').addEventListener('change', () => definirPctTotal(document.getElementById('lgPctTotal').value));
  document.getElementById('lgPerguntaBtn').addEventListener('click', novaPerguntaLg);
  document.getElementById('lgOutraBtn').addEventListener('click', novaPerguntaLg);
  document.querySelectorAll('.lg-escolha').forEach(b => b.addEventListener('click', () => escolherPerguntaLg(+b.dataset.i)));
  document.getElementById('lgRevelarBtn').addEventListener('click', revelarPerguntaLg);
  document.getElementById('lgFecharBtn').addEventListener('click', fecharPerguntaLg);

  // ---------- modo aula (as perguntas estão em PERGUNTAS_AULA) ----------
  function aulaLg(linhasIn, titulo, cab, op) { zerarOpcoesLg(op); carregarTabelaLg(linhasIn, titulo, cab); limparExemploLg(); }
  function aulaFerramenta(ferr, op) {
    op = op || {};
    const st = lgSt();
    st.pergunta = null; st.ferramenta = ferr;
    if (op.guia !== undefined) st.guia = escalaDeNumero(op.guia);
    if (op.A) st.A = op.A;
    if (op.B) st.B = op.B;
    if (op.base) st.pctBase = op.base;
    if (op.serie !== undefined) st.serie = op.serie;
    rebuild();
  }

  function rebuild() {
    rebuildPendente = false;
    scene.remove(planeGroup);
    liberar(planeGroup);
    limparCacheRotulosSeGrande();
    planeGroup = new THREE.Group();
    planeGroup.add(state.tab === 'tg' ? buildTg() : state.tab === 'lg' ? buildLg() : buildMmm());
    scene.add(planeGroup);
    pedirRender();
  }

  // ================= Abas, endereço #aba= e Praticar =================
  const SUBTITULOS = { mmm: 'Média, moda e mediana — nivele as barras, ponha em ordem e ache o que mais se repete',
    tg: 'Tabela ↔ Gráfico — a mesma tabela em colunas, barras, linhas, setores e pictograma',
    lg: 'Ler gráficos e tabelas — linha-guia, diferença, total, porcentagem, maior e menor, subiu ou caiu' };
  const DICAS = { mmm: 'Mude os valores no painel · toque em Nivelar (média), Ordenar (mediana) ou Moda',
    tg: 'Mude a tabela no painel · escolha o tipo de gráfico · 🧩 Qual gráfico é este?',
    lg: 'Escolha uma ferramenta de leitura · toque nas colunas, pontos ou células · 🎲 Pergunta de leitura' };
  const ROTULO_CENA = { mmm: 'Gráfico de colunas dos dados. As medidas aparecem no painel de resultados.',
    tg: 'Gráfico feito com a tabela do painel. A tabela, as porcentagens e as contas aparecem no painel de resultados.',
    lg: 'Tabela ou gráfico feito com a tabela do painel. A leitura de cada ferramenta aparece embaixo da figura; as contas, no painel de resultados.' };
  const DICA_VISTA = {
    '2d': ' · arraste o vazio para deslizar · pinça ou roda do mouse para zoom' + (Lab.toque ? '' : ' · V: ver em 3D'),
    '3d': ' · arraste o vazio para girar a câmera · pinça ou roda do mouse para zoom' + (Lab.toque ? '' : ' · V: ver em 2D'),
  };
  function atualizarDica() {
    const dica = DICAS[state.tab] + (DICA_VISTA[vista.anim ? vista.anim.para : vista.modo] || '');
    document.getElementById('hintText').innerHTML = '<span class="dot"></span> ' + dica;
    document.getElementById('hintGaveta').textContent = dica;
  }
  const NOMES_ABA = { mmm: 'Média, moda e mediana', tg: 'Tabela ↔ Gráfico', lg: 'Ler gráficos e tabelas' };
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
  const PRATICAR = { mmm: ['9P1'], tg: ['9P2'], lg: ['9P3'] };
  const TITULOS_LISTA = { '9P1': 'Média, moda e mediana', '9P2': 'Tabelas e gráficos', '9P3': 'Problemas com tabelas e gráficos' };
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
    'ler-graficos-e-tabelas': [
      { id: 'lg-guia-chuva',
        pergunta: 'Chuva num sítio de Coreaú, de janeiro a junho, em milímetros: <b>90, 150, 240, 210, 150 e 60</b>. Em quantos meses choveu <b>mais de 150 mm</b>?',
        alternativas: ['2', '3', '4', '6'],
        correta: 0,
        preparar() { aulaLg([['Jan', 90], ['Fev', 150], ['Mar', 240], ['Abr', 210], ['Mai', 150], ['Jun', 60]], 'Chuva por mês num sítio de Coreaú', ['Mês', 'Chuva (mm)'], { tipo: 'colunas', passo: 50, meio: true, valores: false }); },
        fazer() { aulaFerramenta('guia', { guia: 150 }); return 'Pus a linha-guia em 150 mm: acima dela, verde; na linha, amarelo.'; },
        resposta: '2 meses: março (240 mm) e abril (210 mm).',
        porque: 'Fevereiro e maio ficam na linha, com 150 mm: “mais de 150” não inclui o 150.' },
      { id: 'lg-grupos-livros',
        pergunta: 'Livros lidos por duas turmas em cada bimestre: <b>8º A: 12, 18, 10 e 14</b>; <b>8º B: 9, 17, 16 e 11</b>. Em qual bimestre a diferença entre as turmas foi maior?',
        alternativas: ['1º bimestre', '2º bimestre', '3º bimestre', '4º bimestre'],
        correta: 2,
        preparar() { aulaLg([['1º bimestre', 12, 9], ['2º bimestre', 18, 17], ['3º bimestre', 10, 16], ['4º bimestre', 14, 11]], 'Livros lidos por turma', ['Bimestre', '8º A', '8º B'], { tipo: 'colunas', passo: 4, meio: true }); },
        fazer() { aulaFerramenta('series'); return 'Liguei “Diferença entre os grupos”: em cima de cada bimestre, a diferença entre as duas colunas.'; },
        resposta: 'No 3º bimestre: 16 − 10 = 6 livros.',
        porque: 'As diferenças são 3, 1, 6 e 3. A coluna mais alta (18, no 2º) não decide: conta a distância entre as duas colunas.' },
      { id: 'lg-pct-dupla',
        pergunta: 'Na tabela, o 9º A tem <b>27 meninos e 9 meninas</b>, e o 9º B, <b>18 meninos e 12 meninas</b>. Que porcentagem dos alunos do <b>9º A</b> são meninas?',
        alternativas: ['9%', '75%', '36%', '25%'],
        correta: 3,
        preparar() { aulaLg([['9º A', 27, 9], ['9º B', 18, 12]], 'Alunos do 9º ano', ['Turma', 'Meninos', 'Meninas'], { tipo: 'tabela' }); },
        fazer() { aulaFerramenta('pct', { A: { i: 0, j: 1 }, base: 'linha' }); return 'Marquei as meninas do 9º A (amarelo) e a linha do 9º A, com o total dela.'; },
        resposta: '25%: 9 de 36 = 1/4.',
        porque: 'O total é o do 9º A (27 + 9 = 36), e não o da tabela toda. E 9 ÷ 36 = 0,25 = 25%.' },
      { id: 'lg-queda-cajuina',
        pergunta: 'Garrafas de cajuína que uma barraca da feira vendeu, semana a semana: <b>40, 55, 35, 50 e 45</b>. De qual semana para a seguinte as vendas mais caíram?',
        alternativas: ['Da 1ª para a 2ª', 'Da 2ª para a 3ª', 'Da 3ª para a 4ª', 'Da 4ª para a 5ª'],
        correta: 1,
        preparar() { aulaLg([['1ª', 40], ['2ª', 55], ['3ª', 35], ['4ª', 50], ['5ª', 45]], 'Cajuína vendida na feira', ['Semana', 'Garrafas'], { tipo: 'linhas', passo: 10, valores: false }); },
        fazer() { aulaFerramenta('variacao'); return 'Liguei “Subiu ou caiu”: em cada trecho, quanto subiu (+) ou caiu (−).'; },
        resposta: 'Da 2ª para a 3ª semana: caiu 20 (de 55 para 35).',
        porque: 'Da 4ª para a 5ª caiu só 5. A maior queda é o trecho em que a linha desce mais.' },
      { id: 'lg-pct-farinha',
        pergunta: 'O quilo da farinha de mandioca na bodega custava <b>R$ 5,00</b> em janeiro e <b>R$ 6,00</b> em maio. De janeiro a maio, o preço subiu quantos por cento?',
        alternativas: ['1%', '≈ 16,7%', '20%', '120%'],
        correta: 2,
        preparar() { aulaLg([['Jan', 5], ['Fev', 5], ['Mar', 5.5], ['Abr', 6], ['Mai', 6]], 'Quilo da farinha na bodega (R$)', ['Mês', 'Preço (R$)'], { tipo: 'linhas', passo: 1, meio: true }); },
        fazer() { aulaFerramenta('dois', { A: { i: 0, j: 0 }, B: { i: 4, j: 0 } }); return 'Marquei A = janeiro e B = maio, com a conta de A para B.'; },
        resposta: 'Subiu 20%: de R$ 5,00 para R$ 6,00 subiu R$ 1,00, e 1 ÷ 5 = 0,2.',
        porque: 'A porcentagem compara o aumento com o preço do começo (R$ 5,00). Dividir 1 por 6 daria ≈ 16,7%, que está errado.' },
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
      puras: { valeAuto, iconesDe, textoIcones, partesSetores, txtAte2, somaPctEscrita, escalaCortada, escalaComPasso, combinaTg, distratoresTg, diferencasTg, lerTabelaTexto, mesmaProporcao } },
    lg: { state: state.lg, grafLg, dadosLg, refs: () => refsLg, EXEMPLOS_LG, carregarTabelaLg, carregarExemploLg, escolherTipoLg, escolherFerramenta, definirGuia, moverGuia, tocarCelula, definirMult, definirPctTotal,
      definirPassoLg, definirValeLg, alternarLg, mudarColunasLg, novaPerguntaLg, escolherPerguntaLg, revelarPerguntaLg, fecharPerguntaLg, aulaLg, aulaFerramenta, celulaTocada, valorDaGuia, celulaNoMundo,
      calcPct, calcDois, difGrupos, resumoLg, LG_TETO_LINHAS, LG_TETO_SERIES, LG_TIPOS, LG_FERR,
      puras: { lerTabelaTextoN, validarTabelaN, contarGuia, variacoesLg, tendenciaLg, proximosNomes, pctLg, vezesPalavras, alternativasLg, gerarPerguntaLg, ferramentaServe } } };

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
  carregarExemploLg('chuva');
  atualizarBarraVista();
  abrirAbaDoEndereco(); // dados.html#aba=media-moda-e-mediana abre direto na aba pedida
  animate();
})();
