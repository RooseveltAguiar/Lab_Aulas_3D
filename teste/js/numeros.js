(function () {
  const Lab = window.Lab;
  const MENOS = Lab.MENOS;

  // ================= Scene setup (shared scaffold) =================
  const container = document.getElementById('scene-container');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a1c3a);
  scene.fog = new THREE.Fog(0x0a1c3a, 30, 60);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
  // Vista 2D (Fase 4a): câmera ortográfica olhando de frente (ou de cima, nas engrenagens) — sem
  // perspectiva, barras iguais aparecem iguais na tela. `camAtiva` é a que desenha e a dos raios.
  const cameraOrto = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 500);
  let camAtiva = camera;

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Lab.pixelRatio());
  renderer.shadowMap.enabled = false;
  renderer.domElement.style.touchAction = 'none';
  renderer.domElement.setAttribute('tabindex', '0');
  renderer.domElement.setAttribute('aria-label', 'Cena 3D. Na reta numérica, use as setas ← e → para mover a bolinha.');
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

  // This tool's own pan (grab-drag) and zoom (wheel/pinch/buttons) directly control which slice of
  // the number line is visible, so OrbitControls is disabled on the reta tab.
  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enabled = false;

  // ---------------- Desenho sob demanda ----------------
  // Só desenha quando algo mudou (ou durante animação / câmera em movimento), para não gastar
  // bateria e processador de aparelho modesto com 60 quadros por segundo de cena parada.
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
  const REF_ASPECTO = 1.2; // proporção da área livre para a qual os enquadramentos originais foram feitos
  let fatorCamera = 1;

  // Em tela larga a cena ocupa a janela toda e os painéis flutuam por cima; a figura é
  // enquadrada na faixa livre entre eles. Em tela estreita a cena já fica só na área livre.
  function regiaoLivre() {
    const W = container.clientWidth || window.innerWidth;
    const H = container.clientHeight || window.innerHeight;
    if (telaEstreita.matches) return { W, H, x0: 0, x1: W };
    const ctrlAberto = !document.getElementById('controls').classList.contains('panel-collapsed');
    const statsAberto = !document.getElementById('stats').classList.contains('panel-collapsed');
    let x0 = ctrlAberto ? 362 : 26;
    let x1 = W - (statsAberto ? 348 : 26);
    if (x1 - x0 < W * 0.3) { x0 = 0; x1 = W; }
    return { W, H, x0, x1 };
  }
  function fatorDistancia(r) {
    const asp = (r.x1 - r.x0) / Math.max(1, r.H);
    return Math.max(1, REF_ASPECTO / asp);
  }

  // Coloca a câmera olhando para o alvo; o afastamento dado vale para a proporção de referência e
  // é multiplicado pelo fator da tela atual (em retrato ou entre painéis, a câmera se afasta).
  // A pose guardada é a "vista padrão" da aba; na vista 2D, a câmera ortográfica olha o mesmo alvo
  // de frente (ou de cima), com a mesma escala que a de perspectiva teria nesse alvo.
  function posicionarCamera(px, py, pz, tx, ty, tz) {
    pose.alvo.set(tx, ty, tz);
    pose.off.set(px, py, pz).sub(pose.alvo).multiplyScalar(fatorCamera);
    pararAnimacaoVista();
    aplicarPose();
  }

  // ---------------- Vista 2D / 3D ----------------
  const pose = { alvo: new THREE.Vector3(0, 0, 0), off: new THREE.Vector3(0, 6.5, 10.5) };
  const vista = { modo: 'fixa', plano: 'frente', meiaAltura: 5, caixaCima: null, anim: null };
  const ORBITA_MAX = THREE.MathUtils.degToRad(85); // na vista 3D, nunca por baixo da figura
  const EPS_CIMA = 0.002; // vista de cima em perspectiva: um fio fora da vertical (lookAt estável)
  const ultimaRegiao = { W: 1, H: 1, x0: 0, x1: 1 };
  const VISTA_PADRAO = { reta: 'fixa', mmcmdc: '3d', fracoes: '2d', dinheiro: '2d', balanca: '3d' };
  function vistaPadraoDaAba() { return VISTA_PADRAO[state.tab] || '3d'; }
  // Engrenagens giram no chão: a vista 2D delas é de cima. O resto está num plano vertical: de frente.
  function planoDaAba() { return state.tab === 'mmcmdc' && state.mmcmdc.mode === 'mmc' ? 'cima' : 'frente'; }
  function tanMeioFov() { return Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)); }
  function movimentoReduzido() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  // Alvo, direção e distância da vista 2D padrão da aba atual.
  function pose2D() {
    const tan = tanMeioFov();
    if (vista.plano === 'cima') {
      const c = vista.caixaCima;
      const asp = Math.max(0.2, (ultimaRegiao.x1 - ultimaRegiao.x0) / Math.max(1, ultimaRegiao.H));
      const alvo = c ? new THREE.Vector3(c.cx, pose.alvo.y, c.cz) : pose.alvo.clone();
      const meia = c ? Math.max(c.meiaZ, c.meiaX / asp) * 1.12 : pose.off.length() * tan;
      return { alvo, dir: new THREE.Vector3(0, 1, 0), meiaAltura: meia, dist: meia / tan };
    }
    const dist = pose.off.length();
    return { alvo: pose.alvo.clone(), dir: new THREE.Vector3(0, 0, 1), meiaAltura: dist * tan, dist };
  }

  function projecaoOrto() {
    const r = ultimaRegiao;
    const asp = r.W / Math.max(1, r.H);
    cameraOrto.top = vista.meiaAltura; cameraOrto.bottom = -vista.meiaAltura;
    cameraOrto.right = vista.meiaAltura * asp; cameraOrto.left = -cameraOrto.right;
    const cx = (r.x0 + r.x1) / 2;
    if (Math.abs(cx - r.W / 2) > 1) cameraOrto.setViewOffset(r.W, r.H, r.W / 2 - cx, 0, r.W, r.H);
    else cameraOrto.clearViewOffset();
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
      if (vista.plano === 'cima') cameraOrto.up.set(0, 0, -1);
      cameraOrto.position.copy(p.alvo).addScaledVector(p.dir, p.dist);
      cameraOrto.zoom = 1;
      cameraOrto.lookAt(p.alvo);
      projecaoOrto();
      camAtiva = cameraOrto;
      controls.object = cameraOrto;
      controls.target.copy(p.alvo);
    } else {
      camera.position.copy(pose.alvo).add(pose.off);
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

  // Liga a vista padrão (2D ou 3D) da aba atual, sem animação. Chamado ao trocar de aba ou de modo.
  function vistaDaAba() {
    pararAnimacaoVista();
    vista.modo = vistaPadraoDaAba();
    vista.plano = planoDaAba();
    if (vista.modo === 'fixa') { camAtiva = camera; controls.object = camera; }
    atualizarBarraVista();
  }

  function esferica(off) { return new THREE.Spherical().setFromVector3(off); }
  // 2D → 3D: a câmera de perspectiva parte exatamente da vista de frente (mesma escala) e gira até a
  // vista 3D padrão. 3D → 2D: o caminho inverso; no fim, troca para a ortográfica (sem salto).
  function alternarVista() {
    if (vista.modo === 'fixa' || vista.anim) return;
    const para = vista.modo === '2d' ? '3d' : '2d';
    const tan = tanMeioFov();
    let de, ate;
    if (vista.modo === '2d') {
      const alvo = controls.target.clone();
      const dist = vista.meiaAltura / (cameraOrto.zoom * tan);
      const dir = vista.plano === 'cima' ? new THREE.Vector3(0, Math.cos(EPS_CIMA), Math.sin(EPS_CIMA)) : new THREE.Vector3(0, 0, 1);
      de = { alvo, sph: esferica(dir.multiplyScalar(dist)) };
      ate = { alvo: pose.alvo.clone(), sph: esferica(pose.off) };
    } else {
      de = { alvo: controls.target.clone(), sph: esferica(camera.position.clone().sub(controls.target)) };
      const p = pose2D();
      const dir = vista.plano === 'cima' ? new THREE.Vector3(0, Math.cos(EPS_CIMA), Math.sin(EPS_CIMA)) : p.dir;
      ate = { alvo: p.alvo, sph: esferica(dir.clone().multiplyScalar(p.dist)) };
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
      controls.enabled = state.tab !== 'reta';
      atualizarDica();
    }
  }
  function pararAnimacaoVista() {
    if (!vista.anim) return;
    vista.anim = null;
    controls.enabled = state.tab !== 'reta';
  }
  // Volta à vista padrão da aba no modo atual (2D: sem deslocamento nem zoom; 3D: órbita inicial).
  function voltarVistaPadrao() {
    if (vista.modo === 'fixa') return;
    pararAnimacaoVista();
    aplicarPose();
  }

  // Botões "Ver em 3D / Ver em 2D" e "Vista padrão" (canto superior esquerdo da área livre).
  const barraVista = document.getElementById('vistaBar');
  const botaoVista = document.getElementById('vistaBtn');
  function atualizarBarraVista() {
    const fixa = vista.modo === 'fixa';
    if (barraVista.classList.contains('hidden') !== fixa) {
      barraVista.classList.toggle('hidden', fixa);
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
    if (e.ctrlKey || e.metaKey || e.altKey || vista.modo === 'fixa') return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'v' || e.key === 'V') { alternarVista(); e.preventDefault(); }
    else if (e.key === '0') { voltarVistaPadrao(); e.preventDefault(); }
  });

  // Em tela larga, a pílula do topo fica centrada na faixa livre entre os painéis e nunca mais
  // larga que ela (assim não cobre botões do painel de controles nem dos resultados).
  const faixaLivre = { cx: -1, max: -1 };
  function posicionarPilula() {
    const W = window.innerWidth;
    const ctrlAberto = !document.getElementById('controls').classList.contains('panel-collapsed');
    const statsAberto = !document.getElementById('stats').classList.contains('panel-collapsed');
    let x0 = ctrlAberto ? 362 : 26;
    const x1 = W - (statsAberto ? 348 : 26);
    // A barra "Ver em 3D / Vista padrão" fica no canto esquerdo da faixa: a pílula começa depois dela.
    const barra = document.getElementById('vistaBar');
    if (!telaEstreita.matches && barra && !barra.classList.contains('hidden')) x0 += (barra.offsetWidth || 140) + 16;
    const cx = Math.round((x0 + x1) / 2), max = Math.max(160, Math.round(x1 - x0 - 24));
    if (cx !== faixaLivre.cx) { faixaLivre.cx = cx; document.body.style.setProperty('--pilula-cx', cx + 'px'); }
    if (max !== faixaLivre.max) { faixaLivre.max = max; document.body.style.setProperty('--pilula-max', max + 'px'); }
  }

  function aplicarProjecao() {
    posicionarPilula();
    const r = regiaoLivre();
    ultimaRegiao.W = r.W; ultimaRegiao.H = r.H; ultimaRegiao.x0 = r.x0; ultimaRegiao.x1 = r.x1;
    renderer.setSize(r.W, r.H);
    camera.aspect = r.W / r.H;
    const cx = (r.x0 + r.x1) / 2;
    if (Math.abs(cx - r.W / 2) > 1) camera.setViewOffset(r.W, r.H, r.W / 2 - cx, 0, r.W, r.H);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    const novoFator = fatorDistancia(r);
    if (Math.abs(novoFator - fatorCamera) > 1e-6) {
      if (state.tab !== 'reta') {
        const k = novoFator / fatorCamera;
        pose.off.multiplyScalar(k);
        if (vista.modo === '2d' && !vista.anim) {
          // Mantém o deslocamento e o zoom que o professor escolheu; só reajusta a escala.
          vista.meiaAltura *= k;
          cameraOrto.position.sub(controls.target).multiplyScalar(k).add(controls.target);
        } else if (!vista.anim) {
          // Mantém a órbita que o usuário escolheu; só reajusta o afastamento.
          const alvo = controls.target;
          const off = camera.position.clone().sub(alvo).multiplyScalar(k);
          camera.position.copy(alvo).add(off);
          controls.update();
        }
        atualizarNevoa();
      }
      fatorCamera = novoFator;
    }
    projecaoOrto();
    ajustarReta(r);
    pedirRender();
  }

  function resetCameraView() {
    // A reta usa sempre esta mesma câmera; o tamanho da régua se adapta à tela (ajustarReta).
    // A reta fica no eixo x, paralelo à tela (a câmera só inclina em torno de x): todos os pontos da
    // reta estão à mesma profundidade, então o espaçamento das marcas na tela já é uniforme.
    camAtiva = camera; controls.object = camera;
    camera.position.set(0, 6.5, 10.5);
    camera.lookAt(0, 0, 0);
    controls.target.set(0, 0, 0);
    atualizarNevoa();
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
  function geoCaixa(sx, sy, sz) {
    const key = 'box|' + sx + '|' + sy + '|' + sz;
    let g = cacheGeometrias.get(key);
    if (!g) { g = compartilhar(new THREE.BoxGeometry(sx, sy, sz)); cacheGeometrias.set(key, g); }
    return g;
  }
  function geoCilindro(r, len) {
    const key = 'cyl|' + r + '|' + Math.round(len * 1000);
    let g = cacheGeometrias.get(key);
    if (!g) { g = compartilhar(new THREE.CylinderGeometry(r, r, len, 8, 1)); cacheGeometrias.set(key, g); }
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
      if (obj.isInstancedMesh && obj.dispose) obj.dispose();
    });
  }
  function limparCacheRotulosSeGrande() {
    if (cacheRotulos.size <= 600) return;
    cacheRotulos.forEach(v => { v.mat.map.dispose(); v.mat.dispose(); });
    cacheRotulos.clear();
  }

  // ---------------- Text sprite helper ----------------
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

  function makeEdgeCylinder(p1, p2, radius, color) {
    const start = new THREE.Vector3(p1.x, p1.y || 0, p1.z || 0);
    const end = new THREE.Vector3(p2.x, p2.y || 0, p2.z || 0);
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = dir.length();
    if (len < 1e-6) return new THREE.Group();
    const mesh = new THREE.Mesh(geoCilindro(radius, len), matCor(color, { roughness: 0.5, metalness: 0.1 }));
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    mesh.position.copy(mid);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    return mesh;
  }

  // Muitos cubos iguais = uma única malha instanciada (1 chamada de desenho em vez de centenas).
  function cubosInstanciados(group, posicoes, tamanho, cor) {
    if (!posicoes.length) return null;
    const mesh = new THREE.InstancedMesh(geoCaixa(tamanho, tamanho, tamanho), matCor(cor), posicoes.length);
    const m = new THREE.Matrix4();
    posicoes.forEach((p, i) => { m.makeTranslation(p.x, p.y, p.z); mesh.setMatrixAt(i, m); });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.frustumCulled = false; // o volume de recorte do r128 não considera as instâncias
    group.add(mesh);
    return mesh;
  }
  // Arestas de todos os cubos numa só geometria de linhas.
  function arestasCubos(group, posicoes, tamanho, cor, opacidade, sy, sz) {
    if (!posicoes.length) return;
    const baseGeo = new THREE.BoxGeometry(tamanho, sy || tamanho, sz || tamanho);
    const edgesGeo = new THREE.EdgesGeometry(baseGeo);
    const base = edgesGeo.attributes.position.array;
    baseGeo.dispose(); edgesGeo.dispose();
    const arr = new Float32Array(base.length * posicoes.length);
    posicoes.forEach((p, i) => {
      const o = i * base.length;
      for (let k = 0; k < base.length; k += 3) {
        arr[o + k] = base[k] + p.x; arr[o + k + 1] = base[k + 1] + p.y; arr[o + k + 2] = base[k + 2] + p.z;
      }
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    group.add(new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: cor, transparent: true, opacity: opacidade })));
  }

  // ---------------- Fase 4b: caixas com valor que não serve ----------------
  // Borda tracejada + aria-invalid + aviso escrito (não só cor). O laboratório guarda o último valor
  // válido: a figura nunca mostra um valor errado.
  function marcar(inp, erro) {
    if (!inp) return;
    inp.classList.toggle('campo-invalido', !!erro);
    inp.setAttribute('aria-invalid', erro ? 'true' : 'false');
    inp.dataset.erro = erro || '';
  }
  // Aviso de um grupo de caixas: os erros das caixas marcadas; sem erro, a informação (se houver).
  function mostrarAvisos(aviso, inputs, info) {
    if (!aviso) return;
    const erros = [...new Set(Array.from(inputs).map(i => i.dataset.erro).filter(Boolean))];
    aviso.textContent = erros.length ? '⚠ ' + erros.join(' ') : (info || '');
    aviso.classList.toggle('aviso-erro', erros.length > 0);
  }
  function marcarCampo(inp, aviso, erro, info) { marcar(inp, erro); mostrarAvisos(aviso, inp ? [inp] : [], info); }
  // Texto no lugar da figura (valor acima do teto do desenho): linhas de rótulo empilhadas, a 1ª
  // em destaque. Engrenagens (vista 2D de cima): as linhas descem em z; nas outras abas, em y.
  const AVISO_PASSO = 0.95;
  function estiloLinhaAviso(k) { return k === 0 ? { fontSize: 48, scale: 0.62 } : { fontSize: 34, scale: 0.44 }; }
  function avisoNaCena(group, linhas, plano) {
    linhas.forEach((t, k) => {
      const e = estiloLinhaAviso(k);
      const lbl = makeTextSprite(t, { color: k === 0 ? '#3a2900' : '#ffffff', bg: k === 0 ? 'rgba(255,217,61,0.97)' : 'rgba(22,58,114,0.94)', fontSize: e.fontSize, bold: true, scale: e.scale });
      if (plano === 'cima') lbl.position.set(0, 0.3, k * AVISO_PASSO);
      else lbl.position.set(0, 1.2 - k * AVISO_PASSO, 0.5);
      group.add(lbl);
    });
  }
  // Câmera (3D padrão e vista 2D) para o aviso inteiro caber na área livre.
  function enquadrarAvisoNaCena(linhas, plano) {
    const larg = Math.max(...linhas.map((t, k) => { const e = estiloLinhaAviso(k); return larguraRotuloMundo(t, e.fontSize, e.scale); }));
    const alto = (linhas.length - 1) * AVISO_PASSO + 0.8;
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const meiaX = larg / 2 + 0.8, meiaV = alto / 2 + 0.6;
    const dist = Math.max(8, meiaX / (tan * REF_ASPECTO) * 1.1, meiaV / tan * 1.25);
    if (plano === 'cima') {
      const cz = (linhas.length - 1) * AVISO_PASSO / 2;
      vista.caixaCima = { cx: 0, cz, meiaX, meiaZ: meiaV };
      const dir = new THREE.Vector3(0, 6.5, 10.5).normalize();
      posicionarCamera(dir.x * dist, 0.3 + dir.y * dist, cz + dir.z * dist, 0, 0.3, cz);
    } else {
      const cy = 1.2 - (linhas.length - 1) * AVISO_PASSO / 2;
      posicionarCamera(0, cy + dist * 0.2, dist * 0.98, 0, cy, 0.5);
    }
  }
  // Largura (unidades do mundo) que um rótulo de makeTextSprite terá: para dar espaço a números longos.
  function larguraRotuloMundo(text, fontSize, scale) {
    ctxMedida.font = 'bold ' + fontSize + 'px Manrope, sans-serif';
    return (Math.ceil(ctxMedida.measureText(String(text)).width + 44) / Math.ceil(fontSize + 28)) * 0.012 * scale * 28;
  }

  function updateShapeNameBanner(text) {
    const el = document.getElementById('shapeNameBanner');
    if (!text) { el.classList.add('hidden-banner'); return; }
    el.classList.remove('hidden-banner');
    el.textContent = text;
  }
  (function makeBannerDraggable() {
    const banner = document.getElementById('shapeNameBanner');
    let dragging = false;
    let offset = { x: 0, y: 0 };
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

  // ================= Reta Numérica — state =================
  const MAX_RANGE = 100;
  const PASSO_MINIMO = 0.0001; // menor distância entre marcas (4 casas decimais)
  // Meia-largura da régua (unidades do mundo), quantas divisões cabem e o tamanho dos rótulos:
  // recalculados pelo tamanho da tela em ajustarReta(), para a régua caber inteira e legível.
  const R = { meia: 8.5, divisoes: 9, rotuloEscala: 0.86 };
  const IRRACIONAIS = [
    { label: '√2', value: Math.SQRT2, note: '√2 ≈ 1,41421… (uma dízima que nunca termina nem se repete)' },
    { label: '√3', value: Math.sqrt(3), note: '√3 ≈ 1,73205… (também nunca termina nem se repete)' },
    { label: '√5', value: Math.sqrt(5), note: '√5 ≈ 2,23607… (nunca termina nem se repete)' },
    { label: 'π', value: Math.PI, note: 'π ≈ 3,14159… (a razão entre o comprimento da circunferência e o seu diâmetro)' },
    { label: MENOS + '√2', value: -Math.SQRT2, note: MENOS + '√2 ≈ ' + MENOS + '1,41421… (o oposto de √2)' },
    { label: MENOS + 'π', value: -Math.PI, note: MENOS + 'π ≈ ' + MENOS + '3,14159… (o oposto de π)' },
  ];
  const DENOMS = [2, 3, 4, 5, 6, 8, 10, 12];

  const state = {
    mode: 'inteiros',     // modo das perguntas sorteadas (nunca vira "custom")
    alvoDoProfessor: false, // a pergunta atual veio do campo do professor ou da fila
    target: null,
    markerValue: 0,
    lastResult: null, // 'correct' | 'wrong' | null
    revealed: false,
    travado: false,   // depois de "Verificar": só conta de novo quando a bolinha mudar de lugar
    respondida: false, // acerto já contado; esperando a próxima pergunta
    moveu: false,      // o aluno já moveu a bolinha nesta pergunta (sem isso, "Verificar" não conta)
    score: { correct: 0, total: 0 },
    genToken: 0,
    view: { center: 0, halfWidth: 100 },
    recentLabels: [], // anti-repetition memory
    customQueue: [],  // teacher-loaded custom numbers, consumed before falling back to random
  };

  // ======== FUNÇÕES PURAS — início (testadas em node: revisao/testes-numeros) ========
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; }
  function lcm(a, b) { return Math.abs(a / gcd(a, b) * b); }
  function lcmArray(arr) { return arr.reduce((acc, v) => lcm(acc, v), 1); }
  function gcdArray(arr) { return arr.reduce((a, b) => gcd(a, b)); }
  // Divisores em ordem crescente, testando só até √n (rápido também para números grandes); o último
  // resultado fica guardado (o painel pede os divisores do mesmo número mais de uma vez).
  const ultimosDivisores = { n: 0, lista: [] };
  function divisoresDe(n) {
    if (n === ultimosDivisores.n) return ultimosDivisores.lista.slice();
    const baixos = [], altos = [];
    for (let k = 1; k * k <= n; k++) if (n % k === 0) { baixos.push(k); if (k * k !== n) altos.push(n / k); }
    ultimosDivisores.n = n; ultimosDivisores.lista = baixos.concat(altos.reverse());
    return ultimosDivisores.lista.slice();
  }

  function fmtNum(v, decimals) { return Lab.fmt(v, decimals); }

  // How many decimal places actually matter for this target — this becomes a hard floor on how
  // far zoom is allowed to go, so you're never forced past the precision the question needs.
  function decimalsNeededFor(target) {
    if (target.kind === 'inteiro') return 0;
    if (target.kind === 'decimal') return target.decimals;
    if (target.kind === 'irracional') return 3;
    if (target.kind === 'racional') {
      for (let d = 0; d <= 4; d++) {
        const scaled = target.value * Math.pow(10, d);
        if (Math.abs(scaled - Math.round(scaled)) < 1e-6) return d;
      }
      return 4;
    }
    return 4;
  }
  // No zoom máximo, 2·meia-largura / divisões = 10^(−casas): o passo das marcas cai exatamente na
  // última casa do alvo, e qualquer alvo com essas casas fica sobre uma marca.
  function minHalfWidthFor(target, divisoes) {
    return Math.pow(10, -decimalsNeededFor(target)) * divisoes / 2;
  }
  function niceTickStep(halfWidth, divisoes) {
    const roughStep = (halfWidth * 2) / divisoes;
    const mag = Math.pow(10, Math.floor(Math.log10(roughStep)));
    const norm = roughStep / mag;
    let step;
    if (norm < 1.5) step = 1 * mag;
    else if (norm < 3.5) step = 2 * mag;
    else if (norm < 7.5) step = 5 * mag;
    else step = 10 * mag;
    return Math.max(step, PASSO_MINIMO);
  }
  function decimalsForStep(step) {
    if (step >= 0.999) return 0;
    return Math.min(4, Math.max(0, Math.ceil(-Math.log10(step) - 1e-9)));
  }

  function alvoInteiro(v) { return { kind: 'inteiro', value: v, label: Lab.fmtE(v, 0), tol: 0.4 }; }
  function alvoDecimal(v, dp) { return { kind: 'decimal', value: v, decimals: dp, label: Lab.fmt(v, dp), tol: 0.5 * Math.pow(10, -dp) }; }
  // Fração sempre irredutível e com o sinal na frente; se der inteiro, vira alvo inteiro.
  function alvoRacional(num, den) {
    if (den < 0) { num = -num; den = -den; }
    const g = gcd(num, den);
    const n = num / g, d = den / g;
    if (d === 1) return alvoInteiro(n);
    return { kind: 'racional', value: n / d, num: n, den: d, label: fracaoBR(n, d), tol: Math.min(0.5 / d, 0.06) };
  }

  function generateRandomTarget(mode) {
    if (mode === 'inteiros') {
      let v, tries = 0;
      do { v = Math.floor(Math.random() * (MAX_RANGE * 2 + 1)) - MAX_RANGE; tries++; }
      while ((v === 0 || state.recentLabels.includes(Lab.fmtE(v, 0))) && tries < 60);
      if (v === 0) v = 1; // o 0 não é sorteado: a bolinha já começa nele
      return alvoInteiro(v);
    }
    if (mode === 'racionais') {
      let t, tries = 0;
      do {
        const den = DENOMS[Math.floor(Math.random() * DENOMS.length)];
        const num = Math.floor(Math.random() * (MAX_RANGE * 2 * den)) - MAX_RANGE * den;
        t = alvoRacional(num, den);
        tries++;
      } while ((t.kind !== 'racional' || state.recentLabels.includes(t.label)) && tries < 60);
      if (t.kind !== 'racional') t = alvoRacional(1, 2);
      return t;
    }
    if (mode === 'decimais') {
      let v, dp, label, tries = 0;
      do {
        dp = 1 + Math.floor(Math.random() * 4); // 1 to 4 decimal places
        v = Math.round((Math.random() * 200 - 100) * Math.pow(10, dp)) / Math.pow(10, dp);
        // zeros finais não contam como casa decimal (12,340 → 12,34)
        while (dp > 1 && Math.abs(v * Math.pow(10, dp - 1) - Math.round(v * Math.pow(10, dp - 1))) < 1e-7) dp--;
        label = Lab.fmt(v, dp);
        tries++;
      } while ((Number.isInteger(v) || state.recentLabels.includes(label)) && tries < 60);
      return alvoDecimal(v, dp);
    }
    // irracionais
    let pick, tries = 0;
    do { pick = IRRACIONAIS[Math.floor(Math.random() * IRRACIONAIS.length)]; tries++; }
    while (state.recentLabels.includes(pick.label) && tries < 20);
    return { kind: 'irracional', value: pick.value, label: pick.label, note: pick.note, tol: 0.05 };
  }

  // Lê o que o professor digita: "5", "−12", "3,75", "3.75", "1.250,5", "7/4", "−7/4", "7/−4".
  // Devolve o alvo ou { erro: mensagem }. A régua vai de −1 bilhão a 1 bilhão, até 0,0001.
  function parseCustomNumber(raw) {
    const original = String(raw == null ? '' : raw).trim();
    const s = original.replace(/\s+/g, '').replace(/[\u2212\u2013\u2014]/g, '-');
    if (!s) return { erro: 'Digite um número.' };
    const invalido = { erro: `"${original}" não é um número válido. Use inteiro (${MENOS}12), decimal (3,75) ou fração (7/4).` };
    let m, t;
    if ((m = s.match(/^([+-]?[\d.]+)\/([+-]?[\d.]+)$/))) {
      const num = lerNumeroBR(m[1]), den = lerNumeroBR(m[2]);
      if (!Number.isInteger(num) || !Number.isInteger(den)) return invalido;
      if (!Number.isSafeInteger(num) || !Number.isSafeInteger(den)) return { erro: ERRO_ALGARISMOS };
      if (den === 0) return { erro: 'O denominador não pode ser 0: não existe divisão por zero.' };
      t = alvoRacional(num, den);
    } else {
      const js = numeroBRparaJS(s);
      if (js === null) return invalido;
      const v = Number(js);
      const casas = (js.split('.')[1] || '').replace(/0+$/, '').length;
      if (casas > 4) return { erro: 'Use no máximo 4 casas decimais (a menor divisão da régua é 0,0001).' };
      if (Math.abs(v) > TETO_RETA) return { erro: ERRO_RETA };
      t = casas === 0 ? alvoInteiro(Math.round(v)) : alvoDecimal(v, casas);
    }
    if (Math.abs(t.value) > TETO_RETA) return { erro: ERRO_RETA };
    if (Object.is(t.value, -0)) t = alvoInteiro(0);
    return t;
  }

  // Divisão longa: "0,5", "0,333…", "0,1666…", "−1,75". periodo = '' quando a decimal é exata.
  function decimalDaFracao(num, den) {
    const neg = num !== 0 && ((num < 0) !== (den < 0));
    num = Math.abs(num); den = Math.abs(den);
    const inteiro = Math.floor(num / den);
    let resto = num % den;
    const digitos = [];
    const visto = new Map();
    let inicio = -1;
    while (resto !== 0) {
      if (visto.has(resto)) { inicio = visto.get(resto); break; }
      visto.set(resto, digitos.length);
      resto *= 10;
      digitos.push(Math.floor(resto / den));
      resto %= den;
    }
    const sinal = neg ? MENOS : '';
    if (digitos.length === 0) return { texto: sinal + inteiro, periodo: '' };
    if (inicio < 0) return { texto: sinal + inteiro + ',' + digitos.join(''), periodo: '' };
    const ante = digitos.slice(0, inicio).join(''), per = digitos.slice(inicio).join('');
    let mostra;
    if (per.length > 6) mostra = (ante + per).slice(0, 8);
    else { mostra = ante + per; while (mostra.length - ante.length < 3) mostra += per; }
    return { texto: sinal + inteiro + ',' + mostra + '…', periodo: per };
  }

  function explanationFor(target) {
    const f = (v) => Lab.fmtE(v, 0);
    if (target.kind === 'inteiro') {
      return `O número ${target.label} fica exatamente sobre a marca ${target.label} da reta.`;
    }
    if (target.kind === 'racional') {
      const v = target.value;
      const piso = Math.floor(v);
      const parte = Math.round((v - piso) * target.den);
      const dec = decimalDaFracao(target.num, target.den);
      const igual = dec.periodo
        ? `${target.label} = ${dec.texto} (dízima periódica: o período ${dec.periodo} se repete sem fim)`
        : `${target.label} = ${dec.texto}`;
      return `${igual} → fica entre ${f(piso)} e ${f(piso + 1)}. ` +
        `Dividindo esse espaço em ${target.den} partes iguais, o número fica na ${parte}ª marca depois do ${f(piso)} (contando para a direita).`;
    }
    if (target.kind === 'decimal') {
      const piso = Math.floor(target.value);
      return `${target.label} fica entre ${f(piso)} e ${f(piso + 1)} — dê zoom na reta para revelar as casas decimais e contar as marcas certinho.`;
    }
    const proxima = Math.round(target.value);
    return `${target.note} — por isso ${target.label} fica um pouco ${target.value < proxima ? 'antes' : 'depois'} da marca ${f(proxima)} e nunca cai exatamente sobre uma marca: sua representação decimal não termina.`;
  }

  // Engrenagens: múltiplos já "passados" por uma engrenagem que girou `angulo` radianos
  // (no máximo os 5 últimos).
  function listaMultiplos(angulo, dentes) {
    const lap = Math.floor(Math.abs(angulo) / (Math.PI * 2) + 1e-9);
    const lista = [];
    for (let k = Math.max(0, lap - 4); k <= lap; k++) lista.push(k * dentes);
    return lista;
  }
  // Arraste manual: conta como alinhado só no PRIMEIRO múltiplo comum, que é o MMC.
  // `dentesAntes`/`dentesDepois`: quantos dentes já passaram pelo ponto de encontro (é o mesmo número
  // para todas as engrenagens engrenadas) antes e depois do último movimento do dedo — assim um
  // arraste rápido que "pula" o MMC num só movimento também conta.
  function alinhamentoManual(teeth, lists, dentesAntes, dentesDepois) {
    const ultimos = lists.map(l => l[l.length - 1]);
    const m = lcmArray(teeth);
    if (ultimos.every(v => v === m)) return m;
    if (dentesAntes !== undefined && Math.min(dentesAntes, dentesDepois) <= m + 1e-6 && Math.max(dentesAntes, dentesDepois) >= m - 1e-6) return m;
    return null;
  }

  // n1·d2 = n2·d1, exato também quando os produtos passam do maior inteiro exato (BigInt).
  function saoEquivalentes(f1, f2) {
    const p = f1.num * f2.den, q = f2.num * f1.den;
    if (Number.isSafeInteger(p) && Number.isSafeInteger(q)) return p === q;
    return BigInt(f1.num) * BigInt(f2.den) === BigInt(f2.num) * BigInt(f1.den);
  }
  // a ÷ b = a × (inverso de b). Se b vale 0, não existe divisão (erro).
  function resultadoDivisao(a, b) {
    if (b.num === 0) return { erro: 'divisao-por-zero' };
    const num = a.num * b.den, den = a.den * b.num;
    return { num, den, texto: fracaoBR(num, den) };
  }

  // ---------- Fase 4b: caixas que aceitam qualquer número ----------
  // Tetos (todos justificados no relatório da fase): onde o número vira QUANTIDADE de objetos na
  // cena, acima do teto o laboratório avisa e mostra a conta, sem desenhar milhares de peças.
  const TETO_RETA = 1e9;            // régua de −1 bilhão a 1 bilhão (rótulos ainda cabem legíveis)
  const LIMITE_INTEIRO = 999999999999999; // 15 algarismos: inteiro exato no computador
  const TETO_DINHEIRO = 1e13;       // R$ 10 trilhões: centavos ainda exatos nas contas
  const TETO_DENTES = 120;          // engrenagem desenhada: dentes ainda visíveis um a um
  const TETO_TORRE = 200;           // torre desenhada: até 10 colunas de 20 cubinhos
  const TETO_PEDACOS = 200;         // barra de fração: pedaços desenhados (inteiros × denominador)
  const TETO_INTEIROS = 20;         // barra de fração: inteiros lado a lado
  const TETO_X = 12, TETO_UNIDADES = 30; // balança: blocos por prato (acima, um peso com o número)
  const TETO_COLUNAS = 24;          // juros: colunas desenhadas além da do período 0
  const TETO_BOTOES = 48;           // MDC: botões de divisores
  const LISTA_DIVISORES_ATE = 1e10; // MDC: acima disso, não procura todos os divisores (demoraria)
  const ERRO_ALGARISMOS = 'Use no máximo 15 algarismos: acima disso o computador não guarda o número inteiro com exatidão.';
  const ERRO_RETA = `Escolha um número entre ${MENOS}1.000.000.000 e 1.000.000.000 (com números maiores, os rótulos da régua não cabem legíveis na tela).`;
  const ERRO_DINHEIRO = 'Use até R$ 10 trilhões: acima disso o computador já não garante os centavos exatos.';

  function fmtInt(n) { return Lab.fmtE(n, 0); }
  // BigInt com ponto de milhar: 12345678901234567890 → "12.345.678.901.234.567.890".
  function fmtBig(b) {
    const neg = b < 0n, t = (neg ? -b : b).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (neg ? MENOS : '') + t;
  }
  // Termo de fração: ponto de milhar só a partir de 5 algarismos ("1175/12", mas "12.500/3"), para
  // "1.175/12" não parecer um decimal.
  function fmtTermo(n) { return Math.abs(n) >= 10000 ? fmtInt(n) : (n < 0 ? MENOS : '') + Math.abs(n); }
  // Como Lab.fracao, com ponto de milhar nos termos grandes: "12.500/3", "−7/4", "2".
  function fracaoBR(num, den) {
    if (den === 0) return 'indefinido';
    if (den < 0) { num = -num; den = -den; }
    const g = gcd(num, den);
    num /= g; den /= g;
    const sinal = num < 0 ? MENOS : '';
    return den === 1 ? sinal + fmtInt(Math.abs(num)) : sinal + fmtTermo(Math.abs(num)) + '/' + fmtTermo(den);
  }
  // Texto digitado → número em JS (texto) ou null. Aceita vírgula ou ponto decimal, ponto de milhar
  // ("1.250,90", "1.000"), sinal "−" ou "-", "R$" na frente e "%" no fim.
  function numeroBRparaJS(txt) {
    let s = String(txt == null ? '' : txt).trim().replace(/^R\$\s*/i, '').replace(/\s+/g, '').replace(/%$/, '').replace(/[\u2212\u2013\u2014]/g, '-');
    if (!s) return null;
    if (/^[+-]?[1-9]\d{0,2}(\.\d{3})+(,\d*)?$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^[+-]?(\d+,?\d*|,\d+)$/.test(s)) s = s.replace(',', '.');
    else if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) return null;
    if (s.endsWith('.')) s = s.slice(0, -1);
    if (/^[+-]?\./.test(s)) s = s.replace('.', '0.');
    return isFinite(Number(s)) ? s : null;
  }
  function lerNumeroBR(txt) { const s = numeroBRparaJS(txt); return s === null ? NaN : Number(s); }
  // Inteiro digitado: { v } ou { erro: 'vazio' | 'nan' | 'decimal' | 'grande' }.
  function lerInteiroBR(txt) {
    if (String(txt == null ? '' : txt).trim() === '') return { erro: 'vazio' };
    const v = lerNumeroBR(txt);
    if (isNaN(v)) return { erro: 'nan' };
    if (!Number.isInteger(v)) return { erro: 'decimal', v };
    if (Math.abs(v) > LIMITE_INTEIRO) return { erro: 'grande', v };
    return { v: v === 0 ? 0 : v };
  }
  // Cada validador devolve { v } (valor real, pode passar do teto do desenho) ou { erro: texto }.
  function validarDentes(txt) {
    const r = lerInteiroBR(txt);
    if (r.erro === 'vazio' || r.erro === 'nan') return { erro: 'Digite o número de dentes com algarismos (ex.: 12).' };
    if (r.erro === 'decimal') return { erro: 'O número de dentes é uma contagem: use um número inteiro, sem vírgula.' };
    if (r.erro === 'grande') return { erro: ERRO_ALGARISMOS };
    if (r.v < 2) return { erro: 'Uma engrenagem precisa de pelo menos 2 dentes.' };
    return { v: r.v };
  }
  function validarTorre(txt) {
    const r = lerInteiroBR(txt);
    if (r.erro === 'vazio' || r.erro === 'nan') return { erro: 'Digite quantos blocos a torre tem, com algarismos (ex.: 24).' };
    if (r.erro === 'decimal') return { erro: 'Uma torre tem um número inteiro de blocos: use um número sem vírgula.' };
    if (r.erro === 'grande') return { erro: ERRO_ALGARISMOS };
    if (r.v < 1) return { erro: 'Cada torre precisa de pelo menos 1 bloco: use um número natural a partir de 1.' };
    return { v: r.v };
  }
  // N maior que o menor valor é aceito (é uma conta certa: a torre menor fica toda de resto).
  function validarDivisor(txt) {
    const r = lerInteiroBR(txt);
    if (r.erro === 'vazio' || r.erro === 'nan') return { erro: 'Digite o número N com algarismos (ex.: 6).' };
    if (r.erro === 'decimal') return { erro: 'Os blocos têm um número inteiro de cubinhos: use N sem vírgula.' };
    if (r.erro === 'grande') return { erro: ERRO_ALGARISMOS };
    if (r.v === 0) return { erro: 'Não existe bloco de 0 cubinhos: não dá para dividir por zero. Use N a partir de 1.' };
    if (r.v < 0) return { erro: 'Use um número natural a partir de 1 (não existe bloco com quantidade negativa).' };
    return { v: r.v };
  }
  function notaDivisorMaior(N, valores) {
    const menor = Math.min(...valores);
    if (N <= menor) return '';
    const i = valores.indexOf(menor);
    return `N = ${fmtInt(N)} é maior que ${fmtInt(menor)}: nenhum bloco de ${fmtInt(N)} cabe na Torre ${'ABCD'[i]}, que fica inteira de resto. Um divisor comum nunca é maior que o menor número.`;
  }
  function validarTermoFracao(txt, qual, comSinal) {
    const r = lerInteiroBR(txt);
    if (r.erro === 'vazio' || r.erro === 'nan') return { erro: `Digite o ${qual} com algarismos (ex.: 3).` };
    if (r.erro === 'decimal') return { erro: 'Numerador e denominador são números inteiros: use um número sem vírgula.' };
    if (r.erro === 'grande') return { erro: ERRO_ALGARISMOS };
    if (r.v < 0) return { erro: comSinal ? 'Use um número natural (0, 1, 2…); para subtrair, toque no botão de sinal da fração.' : 'Aqui as frações são positivas: use um número natural (0, 1, 2…).' };
    if (qual === 'denominador' && r.v === 0) return { erro: 'O denominador não pode ser 0: não existe divisão por zero.' };
    return { v: r.v };
  }
  function validarDinheiro(txt, nome, exemplo) {
    const v = lerNumeroBR(txt);
    if (isNaN(v)) return { erro: `Digite o ${nome} com algarismos (ex.: ${exemplo}).` };
    if (v < 0) return { erro: `O ${nome} não pode ser negativo.` };
    if (v > TETO_DINHEIRO) return { erro: ERRO_DINHEIRO };
    const c = Lab.arred(v, 2);
    if (c < 0.01) return { erro: `O ${nome} precisa ser maior que zero (pelo menos R$ 0,01).` };
    return { v: c };
  }
  function validarPreco(txt) { return validarDinheiro(txt, 'preço', '200 ou 1.250,90'); }
  function validarCapital(txt) { return validarDinheiro(txt, 'capital', '1.000'); }
  function validarPercentual(txt) {
    const v = lerNumeroBR(txt);
    if (isNaN(v)) return { erro: 'Digite o desconto com algarismos (ex.: 10 ou 12,5).' };
    if (v < 0) return { erro: 'Desconto negativo seria aumento de preço: use de 0% a 100%.' };
    if (v > 100) return { erro: `Um desconto de ${Lab.pct(v, 2)} é maior que o preço todo: o preço ficaria negativo. Use de 0% a 100%.` };
    return { v: Lab.arred(v, 2) };
  }
  function validarTaxa(txt) {
    const v = lerNumeroBR(txt);
    if (isNaN(v)) return { erro: 'Digite a taxa com algarismos (ex.: 2 ou 0,15).' };
    if (v < 0) return { erro: 'Taxa negativa não é juro: use 0% ou mais.' };
    if (v > 1e9) return { erro: 'Use uma taxa de até 1.000.000.000% (acima disso as contas perdem a exatidão).' };
    return { v: Lab.arred(v, 4) };
  }
  function validarTempo(txt) {
    const r = lerInteiroBR(txt);
    if (r.erro === 'vazio' || r.erro === 'nan') return { erro: 'Digite o tempo com algarismos (ex.: 6).' };
    if (r.erro === 'decimal') return { erro: 'O tempo é contado em períodos inteiros (uma coluna por período): use um número sem vírgula.' };
    if (r.erro === 'grande') return { erro: ERRO_ALGARISMOS };
    if (r.v < 0) return { erro: 'O tempo não pode ser negativo.' };
    return { v: r.v };
  }
  // Montante dentro do teto do dinheiro (senão os centavos deixam de ser exatos).
  function montanteCabe(C, taxa, t) { return C * (1 + taxa / 100 * t) <= TETO_DINHEIRO; }
  const ERRO_MONTANTE = 'Com esses valores o montante passa de R$ 10 trilhões: acima disso o computador já não garante os centavos exatos.';
  // Juros: no máximo TETO_COLUNAS + 1 colunas; com mais períodos, uma coluna a cada k (k = 1, 2, 5,
  // 10, 20, 50…), sempre com a última (período t).
  function passoBonito(x) {
    const mag = Math.pow(10, Math.floor(Math.log10(x)));
    for (const m of [1, 2, 5, 10]) if (m * mag >= x - 1e-9) return m * mag;
    return 10 * mag;
  }
  function periodosJuros(t) {
    if (t <= TETO_COLUNAS) return Array.from({ length: t + 1 }, (_, p) => p);
    const k = passoBonito(t / TETO_COLUNAS);
    const lista = [];
    for (let p = 0; p <= t; p += k) lista.push(p);
    if (lista[lista.length - 1] !== t) lista.push(t);
    return lista;
  }
  // Balança: a natural ≥ 1, b e c naturais, c ≥ b (nenhum prato com peso negativo).
  // Devolve { a, b, c } ou { erros: { balA?, balB?, balC? } } (texto de cada campo errado).
  function validarBalanca(ta, tb, tc, campoAlterado) {
    const erros = {};
    const um = (txt, nome, id) => {
      const r = lerInteiroBR(txt);
      if (r.erro === 'vazio' || r.erro === 'nan') { erros[id] = `Digite ${nome} com algarismos (ex.: ${id === 'balA' ? 2 : 3}).`; return null; }
      if (r.erro === 'decimal') { erros[id] = `A balança usa blocos inteiros: digite ${nome} sem vírgula (número natural).`; return null; }
      if (r.erro === 'grande') { erros[id] = ERRO_ALGARISMOS; return null; }
      if (id === 'balA' && r.v === 0) { erros[id] = 'Com a = 0 não sobra x na equação (0 · x = 0): use a a partir de 1.'; return null; }
      if (r.v < 0) { erros[id] = `A balança não tem pesos negativos: use ${nome} ${id === 'balA' ? 'a partir de 1' : 'de 0 para cima'}.`; return null; }
      return r.v;
    };
    const a = um(ta, 'a', 'balA'), b = um(tb, 'b', 'balB'), c = um(tc, 'c', 'balC');
    if (b !== null && c !== null && c < b && !erros.balB && !erros.balC) {
      const id = campoAlterado === 'balB' ? 'balB' : 'balC';
      erros[id] = `Com b = ${fmtInt(b)} e c = ${fmtInt(c)}, ao tirar ${fmtInt(b)} dos dois pratos o da direita ficaria com ${fmtInt(c)} ${MENOS} ${fmtInt(b)} = ${MENOS}${fmtInt(b - c)}: a balança não tem pesos negativos. Use c maior ou igual a b.`;
    }
    if (Object.keys(erros).length) return { erros };
    return { a, b, c };
  }

  function computeBalancaSteps(a, b, c) {
    const steps = [{ leftX: a, leftConst: b, rightConst: c, opLabel: 'Equação original', isFinal: false }];
    let curRight = c;
    if (b !== 0) {
      curRight = c - b;
      steps.push({ leftX: a, leftConst: 0, rightConst: curRight, opLabel: `Subtraia ${fmtInt(b)} dos dois lados`, isFinal: false });
    }
    if (a !== 1) {
      const finalRight = curRight / a;
      steps.push({ leftX: 1, leftConst: 0, rightConst: finalRight, opLabel: `Divida os dois lados por ${fmtInt(a)}`, isFinal: true });
    } else {
      steps[steps.length - 1].isFinal = true;
    }
    return steps;
  }
  // Lado direito do passo como fração exata (num/den), para nunca mostrar 2.6666666666666665.
  function fracaoDoPasso(step, a, b, c) {
    if (step.isFinal && a !== 1) return { num: c - b, den: a };
    return { num: step.rightConst, den: 1 };
  }
  function textoValor(num, den) {
    if (num % den === 0) return fmtInt(num / den);
    // decimal exato com até 2 casas (5/2 = 2,5): '='; dízima (8/3 ≈ 2,67): '≈'
    const exato2 = Number.isSafeInteger(num * 100) ? (num * 100) % den === 0 : (BigInt(num) * 100n) % BigInt(den) === 0n;
    if (exato2) return `${fracaoBR(num, den)} = ${Lab.fmtE(num / den, 2)}`;
    return `${fracaoBR(num, den)} ≈ ${Lab.fmt(num / den, 2)}`;
  }
  function textoLadoEsquerdo(leftX, leftConst) {
    if (leftX === 0) return fmtInt(leftConst);
    return (leftX === 1 ? 'x' : fmtInt(leftX) + 'x') + (leftConst > 0 ? ' + ' + fmtInt(leftConst) : '');
  }
  // MMC exato de qualquer lista de naturais (BigInt): { big, num } (num = null se passar do exato).
  function mmcExato(lista) {
    const g = (x, y) => { while (y) { const t = x % y; x = y; y = t; } return x; };
    const big = lista.reduce((acc, v) => { const b = BigInt(v); return acc / g(acc, b) * b; }, 1n);
    return { big, num: big <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(big) : null };
  }
  // Régua: vai de −limite a +limite; 100 para números até 100, senão 1, 2 ou 5 × 10^k acima do número.
  function limiteRetaPara(valor) {
    const v = Math.abs(valor || 0);
    return v <= MAX_RANGE ? MAX_RANGE : passoBonito(v * 1.05);
  }
  // Modelo do rótulo mais largo da régua (para calcular quantas marcas cabem sem encostar).
  function modeloRotuloReta(limite, target) {
    if (limite <= MAX_RANGE) return MENOS + '00,0000';
    const casas = target ? decimalsNeededFor(target) : 0;
    const a = Lab.fmt(limite, 0), b = Lab.fmt(Math.floor(Math.abs(target ? target.value : 0)), 0) + (casas ? ',' + '0'.repeat(casas) : '');
    return MENOS + (a.length >= b.length ? a : b).replace(/\d/g, '0');
  }
  // ======== FUNÇÕES PURAS — fim ========

  // ---------------- Ajuste da régua ao tamanho da tela ----------------
  const ctxMedida = document.createElement('canvas').getContext('2d');
  function ajustarReta(r) {
    const d = 12.35; // distância da câmera fixa da reta até a origem
    const tanMeio = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const meiaVisivel = tanMeio * d * (r.W / r.H) * ((r.x1 - r.x0) / r.W);
    const pxPorUnidade = r.H / (2 * tanMeio * d);
    // rótulo com pelo menos ~20 px de altura na tela (celular), sem ficar maior que o dobro do original
    let escala = Math.min(1.9, Math.max(0.86, 20 / (pxPorUnidade * 0.336)));
    ctxMedida.font = 'bold 40px Manrope, sans-serif';
    // Fase 4b: com números grandes (régua além de ±100) o rótulo mais largo cresce ("−2.000.000");
    // se nem 4 marcas couberem, os rótulos encolhem (até 0,5) para não encostar uns nos outros.
    const limite = limiteReta();
    const proporcao = (ctxMedida.measureText(modeloRotuloReta(limite, state.target)).width + 44) / 68;
    let larguraRotulo = proporcao * 0.336 * escala;
    let meia = Math.max(2.5, Math.min(8.5, meiaVisivel * 0.92 - larguraRotulo / 2));
    if (limite > MAX_RANGE && (2 * meia) / (larguraRotulo * 1.1) < 4) {
      escala = Math.max(0.5, Math.min(escala, (2 * meia) / (4 * 1.1 * proporcao * 0.336)));
      larguraRotulo = proporcao * 0.336 * escala;
      meia = Math.max(2.5, Math.min(8.5, meiaVisivel * 0.92 - larguraRotulo / 2));
    }
    const divisoes = Math.max(4, Math.min(9, Math.floor((2 * meia) / (larguraRotulo * 1.1))));
    if (meia !== R.meia || divisoes !== R.divisoes || escala !== R.rotuloEscala) {
      R.meia = meia; R.divisoes = divisoes; R.rotuloEscala = escala;
      if (state.target) {
        const minHW = minHalfWidthFor(state.target, R.divisoes);
        if (state.view.halfWidth < minHW) state.view.halfWidth = minHW;
      }
      if (state.tab === 'reta') rebuildNoQuadro();
    }
  }

  function rememberLabel(label) {
    state.recentLabels.push(label);
    if (state.recentLabels.length > 15) state.recentLabels.shift();
  }

  // Até onde a régua vai: ±100, ou mais quando o número pedido é maior (Fase 4b).
  function limiteReta() { return limiteRetaPara(state.target ? state.target.value : 0); }
  function resetView() { state.view.center = 0; state.view.halfWidth = limiteReta(); }

  function marcarBotoesModo() {
    document.querySelectorAll('.reta-mode-btn').forEach(b => {
      const ativo = !state.alvoDoProfessor && b.dataset.mode === state.mode;
      b.classList.toggle('active', ativo);
      b.setAttribute('aria-pressed', ativo ? 'true' : 'false');
    });
  }

  function prepararPergunta(target, doProfessor) {
    state.target = target;
    state.alvoDoProfessor = doProfessor;
    rememberLabel(target.label);
    state.markerValue = 0;
    state.lastResult = null;
    state.revealed = false;
    state.travado = false;
    state.respondida = false;
    state.moveu = false;
    state.genToken++;
    document.getElementById('retaVerificarBtn').disabled = false;
    if (ultimaRegiao.W > 1) ajustarReta(ultimaRegiao); // rótulos e marcas para o tamanho deste número
    resetView();
    document.getElementById('retaFeedbackMsg').classList.add('hidden');
    document.getElementById('retaFormulaBox').innerHTML = 'Arraste a bolinha amarela pela reta (ou use as setas ← →) até a posição pedida, depois toque em <b>Verificar</b>.';
    document.getElementById('retaQueueInfo').textContent = state.customQueue.length > 0 ? `${state.customQueue.length} número(s) na fila` : '';
    marcarBotoesModo();
    rebuild();
  }

  // `mode` é sempre um modo de sorteio; números do professor na fila têm prioridade e, quando a
  // fila acaba, as perguntas voltam a ser sorteadas no modo que estava escolhido.
  function newQuestion(mode) {
    if (mode) state.mode = mode;
    if (state.customQueue.length > 0) prepararPergunta(state.customQueue.shift(), true);
    else prepararPergunta(generateRandomTarget(state.mode), false);
  }

  // ================= Coordinate mapping (the "semantic zoom") =================
  function valueToWorld(v) { return (v - state.view.center) / state.view.halfWidth * R.meia; }
  function worldToValue(x) { return state.view.center + (x / R.meia) * state.view.halfWidth; }
  function passoAtual() {
    let step = niceTickStep(state.view.halfWidth, R.divisoes);
    // Fase 4b: com números grandes os rótulos são longos ("−1.500.000.000"); o passo "bonito" pode
    // arredondar para baixo e pôr mais marcas que as divisões calculadas. Se os rótulos fossem se
    // encostar, sobe para o próximo passo (1 → 2 → 5 → 10). Na régua de ±100 nada muda.
    if (limiteReta() > MAX_RANGE) {
      ctxMedida.font = 'bold 40px Manrope, sans-serif';
      const v = state.view, maior = Math.max(Math.abs(v.center - v.halfWidth), Math.abs(v.center + v.halfWidth));
      for (let k = 0; k < 6; k++) {
        const larg = (ctxMedida.measureText(MENOS + fmtNum(maior, decimalsForStep(step))).width + 44) / 68 * 0.336 * R.rotuloEscala;
        if (larg * 1.08 <= step / v.halfWidth * R.meia) break;
        const mag = Math.pow(10, Math.floor(Math.log10(step) + 1e-9)), norm = Math.round(step / mag);
        step = (norm === 1 ? 2 : (norm === 2 ? 5 : 10)) * mag;
      }
    }
    return step;
  }

  // ================= Building the scene =================
  let vertexMeshes = [];
  let retaRefs = null; // bolinha e área de toque: movidas direto, sem reconstruir a régua

  function corMarcador() {
    return state.lastResult === 'correct' ? 0x3ecf8e : (state.lastResult === 'wrong' ? 0xe0483e : 0xffd93d);
  }

  function buildRetaGroup() {
    const group = new THREE.Group();
    const st = state;
    const view = st.view;
    const step = passoAtual();
    const decimals = decimalsForStep(step);
    const lo = view.center - view.halfWidth, hi = view.center + view.halfWidth;

    // Main line, spanning a little past the visible edges
    group.add(makeEdgeCylinder({ x: -R.meia - 0.4, y: 0.02, z: 0 }, { x: R.meia + 0.4, y: 0.02, z: 0 }, 0.025, 0xd8dee9));

    // Ticks + labels at whatever "nice" step matches the current zoom: the step (and therefore how
    // many decimal places show) shrinks as halfWidth shrinks, so zooming in reveals more precision.
    let startI = Math.ceil(lo / step - 1e-9);
    let endI = Math.floor(hi / step + 1e-9);
    if (endI - startI > 60) endI = startI + 60; // safety guard, shouldn't normally trigger
    for (let i = startI; i <= endI; i++) {
      const v = Math.round(i * step * 1e8) / 1e8; // stamp out float noise
      const x = valueToWorld(v);
      const isMajor = decimals === 0 || i % 5 === 0;
      group.add(makeEdgeCylinder({ x, y: 0.02, z: -0.22 }, { x, y: 0.02, z: 0.22 }, isMajor ? 0.022 : 0.014, isMajor ? 0xd8dee9 : 0x8095c0));
      const lbl = makeTextSprite(fmtNum(v, decimals), { color: '#0a1c3a', bg: 'rgba(216,222,233,0.95)', fontSize: 40, bold: true, scale: R.rotuloEscala });
      lbl.position.set(x, 0.02, 0.38 + 0.28 * R.rotuloEscala);
      group.add(lbl);
    }

    // Draggable marker
    const markerX = valueToWorld(st.markerValue);
    const markerColor = corMarcador();
    const marker = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 20), new THREE.MeshStandardMaterial({ color: markerColor, emissive: markerColor, emissiveIntensity: 0.25 }));
    marker.position.set(markerX, 0.3, 0);
    group.add(marker);
    // Área de toque invisível bem maior que a bolinha (≥ 44 px no celular).
    const hit = new THREE.Mesh(new THREE.SphereGeometry(Lab.toque ? 0.95 : 0.6, 12, 12), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.copy(marker.position);
    hit.userData.isNumberMarker = true;
    group.add(hit);
    vertexMeshes.push(hit);
    retaRefs = { marker, hit };

    // Ghost marker at the true position, shown once revealed or answered correctly
    if (st.revealed || st.lastResult === 'correct') {
      const tx = valueToWorld(st.target.value);
      const ghost = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), new THREE.MeshStandardMaterial({ color: 0x4fc3f7, transparent: true, opacity: 0.85 }));
      ghost.position.set(tx, 0.3, -0.6);
      group.add(ghost);
      group.add(makeEdgeCylinder({ x: tx, y: 0.02, z: 0 }, { x: tx, y: 0.3, z: -0.6 }, 0.012, 0x4fc3f7));
      const tlbl = makeTextSprite(st.target.label, { color: '#0a2540', bg: 'rgba(79,195,247,0.92)', fontSize: 24, bold: true, scale: 0.3 * R.rotuloEscala / 0.86 });
      tlbl.position.set(tx, 0.85, -0.6);
      group.add(tlbl);
    }

    document.getElementById('retaTargetDisplay').textContent = st.target.label;
    const lim = limiteReta();
    document.getElementById('retaZoomOutBtn').textContent = `🔭 Ver tudo (${Lab.fmtE(-lim, 0)} a ${Lab.fmtE(lim, 0)})`;
    document.getElementById('retaScoreDisplay').textContent = `${st.score.correct} / ${st.score.total}`;
    document.getElementById('retaZoomInfo').textContent = `Vendo: ${fmtNum(lo, decimals)} até ${fmtNum(hi, decimals)}  (passo ${fmtNum(step, decimals)})`;
    updateShapeNameBanner(`Posicione: ${st.target.label}`);
    return group;
  }

  // Move só a bolinha (sem refazer marcas e rótulos).
  function moverMarcador() {
    if (!retaRefs || state.tab !== 'reta') return;
    const x = valueToWorld(state.markerValue);
    retaRefs.marker.position.x = x;
    retaRefs.hit.position.x = x;
    const c = corMarcador();
    retaRefs.marker.material.color.setHex(c);
    retaRefs.marker.material.emissive.setHex(c);
    pedirRender();
  }

  // ================= MMC e MDC =================
  state.tab = 'reta'; // which TOP-LEVEL tab is active
  const MAX_DENTES = 60;
  state.mmcmdc = {
    mode: 'mmc',
    mmc: {
      teeth: [4, 6],
      angles: [0, 0],
      visualOffsets: [0, 0],
      lists: [[0], [0]], // rolling "multiples passed so far" per gear, capped at 5 entries
      animating: false,
      animStart: 0,
      animDuration: 3200,
      lastRefresh: 0,
      targetRevs: [0, 0],
      lcmValue: null,
      solved: false,
      needsReframe: true,
    },
    mdc: { count: 2, values: [24, 36, 12, 8], divisor: 2, needsReframe: true, revealed: false },
  };
  const GEAR_COLORS = [0xe0483e, 0x4fc3f7, 0x3ecf8e, 0xffa94d, 0xc084fc];
  function gearColorCss(hex, alpha) {
    const r = (hex >> 16) & 255, g = (hex >> 8) & 255, b = hex & 255;
    return `rgba(${r},${g},${b},${alpha})`;
  }

  // ---- Engrenagens (MMC) — 2 a 5 engrenagens em fila ----
  // As engrenagens ficam prontas e só giram (rotation.y); durante a animação só a fileira de
  // múltiplos é refeita, nunca as engrenagens.
  let gearGroups = [];
  let gearListGroup = null;
  let gearLayoutAtual = null;

  function gearRadius(teeth) {
    const S = 0.34;
    if (teeth <= 20) return teeth * S;
    return 20 * S + (teeth - 20) * S * 0.22;
  }
  function gearLayout(teeth) {
    const n = teeth.length;
    const radii = teeth.map(gearRadius);
    const outers = radii.map(r => r * 1.22);
    const minListGap = 1.42 * 4.6;
    const gaps = [];
    for (let i = 0; i < n - 1; i++) gaps.push(Math.max(outers[i] + outers[i + 1] + 0.35, minListGap));
    let positions = [0];
    for (let i = 0; i < gaps.length; i++) positions.push(positions[i] + gaps[i]);
    const shift = positions[positions.length - 1] / 2;
    positions = positions.map(p => p - shift);
    return { radii, outers, positions };
  }

  function frameEngrenagens() {
    const lay = gearLayout(state.mmcmdc.mmc.teeth);
    // Fase 4b: centra no meio das engrenagens de verdade (uma grande de um lado e uma pequena do
    // outro deixavam a figura torta) e afasta um pouco mais: na vista 3D a borda da frente cresce.
    let x0 = Infinity, x1 = -Infinity, maxOuter = 0;
    lay.positions.forEach((p, i) => { const r = Math.max(lay.outers[i], 3.7); x0 = Math.min(x0, p - r); x1 = Math.max(x1, p + r); maxOuter = Math.max(maxOuter, lay.outers[i]); });
    const cx = (x0 + x1) / 2, hw = (x1 - x0) / 2;
    const tanMeio = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const dist = Math.max(12.35, hw / (tanMeio * REF_ASPECTO) * 1.18, (2 * maxOuter + 3.2) * 0.62);
    // Vista 2D (de cima): engrenagens de −contorno a +contorno em z; a fileira de múltiplos fica à frente.
    let zMax = 0;
    lay.outers.forEach(o => { zMax = Math.max(zMax, o + 1.15 + 0.6); });
    vista.caixaCima = { cx, cz: (zMax - maxOuter) / 2, meiaX: hw, meiaZ: (zMax + maxOuter) / 2 };
    const dir = new THREE.Vector3(0, 6.5, 10.5).normalize();
    const tz = 0.7;
    posicionarCamera(cx + dir.x * dist, 0.3 + dir.y * dist, tz + dir.z * dist, cx, 0.3, tz);
  }

  function makeGear(teeth, radius, thickness, bodyColor, markColor) {
    const group = new THREE.Group();
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, thickness, 40), matCor(bodyColor, { roughness: 0.55, metalness: 0.25 }));
    group.add(disc);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.18, radius * 0.18, thickness + 0.03, 20), matCor(0x0a1c3a, { roughness: 0.6 }));
    group.add(hub);
    const toothDepth = radius * 0.22, toothWidth = radius * (Math.PI / teeth) * 0.9;
    const toothGeo = new THREE.BoxGeometry(toothDepth, thickness, toothWidth);
    const r = radius + toothDepth / 2 - 0.02;
    // Todos os dentes comuns numa só malha instanciada; o dente marcado (índice 0) à parte.
    const comuns = new THREE.InstancedMesh(toothGeo, matCor(bodyColor, { roughness: 0.55, metalness: 0.25 }), teeth - 1);
    const dummy = new THREE.Object3D();
    for (let i = 1; i < teeth; i++) {
      const angle = (i / teeth) * Math.PI * 2;
      dummy.position.set(Math.cos(angle) * r, 0, Math.sin(angle) * r);
      dummy.rotation.set(0, -angle, 0);
      dummy.updateMatrix();
      comuns.setMatrixAt(i - 1, dummy.matrix);
    }
    comuns.instanceMatrix.needsUpdate = true;
    comuns.frustumCulled = false;
    group.add(comuns);
    const marcado = new THREE.Mesh(toothGeo, matCor(markColor, { roughness: 0.55, metalness: 0.25 }));
    marcado.position.set(r, 0, 0);
    group.add(marcado);
    // A pointer arm marking the "0 position" — its resting direction (toward the row's shared
    // center, applied via visualOffsets) makes every marked tooth converge on the same point.
    const arm = new THREE.Mesh(new THREE.BoxGeometry(radius * 0.9, thickness * 0.5, 0.035), matCor(markColor, { emissive: markColor, emissiveIntensity: 0.3 }));
    arm.position.set(radius * 0.45, thickness * 0.3, 0);
    group.add(arm);
    return group;
  }

  function buildEngrenagensGroup() {
    const group = new THREE.Group();
    const st = state.mmcmdc.mmc;
    if (mmcAcimaDoTeto()) {
      // Fase 4b: nada de centenas de dentes na cena; o aviso e a conta com os números digitados.
      gearGroups = []; gearLayoutAtual = null;
      const lista = st.teeth.map(fmtInt).join(', ');
      const linhas = [`MMC(${lista}) = ${mmcTexto(st.teeth)}`, `Desenho engrenagens de até ${TETO_DENTES} dentes:`, 'com mais, os dentes ficam finos demais para contar.'];
      avisoNaCena(group, linhas, 'cima');
      if (st.needsReframe) { st.needsReframe = false; enquadrarAvisoNaCena(linhas, 'cima'); }
      atualizarTextosMmc();
      return group;
    }
    if (st.needsReframe) { st.needsReframe = false; frameEngrenagens(); }
    const lay = gearLayout(st.teeth);
    gearLayoutAtual = lay;
    // Left-of-center gears rest pointing right (+X, toward the middle); right-of-center gears
    // get a 180° offset so they rest pointing left — meeting in the middle once aligned.
    st.visualOffsets = lay.positions.map(p => (p < -0.01 ? 0 : Math.PI));

    gearGroups = [];
    st.teeth.forEach((teethCount, i) => {
      const color = GEAR_COLORS[i % GEAR_COLORS.length];
      const gg = makeGear(teethCount, lay.radii[i], 0.32, color, 0xffd93d);
      gg.position.set(lay.positions[i], 0.3, 0);
      gg.rotation.y = st.angles[i] + st.visualOffsets[i];
      group.add(gg);
      gearGroups.push(gg);

      const hit = new THREE.Mesh(new THREE.CylinderGeometry(lay.outers[i] + 0.3, lay.outers[i] + 0.3, 0.6, 20), new THREE.MeshBasicMaterial({ visible: false }));
      hit.position.copy(gg.position);
      hit.userData.isGearHandle = true;
      hit.userData.gearIndex = i;
      group.add(hit);
      vertexMeshes.push(hit);

      const lbl = makeTextSprite(`${teethCount} dentes`, { color: '#0a1c3a', bg: gearColorCss(color, 0.95), fontSize: 24, bold: true, scale: 0.3 });
      lbl.position.set(lay.positions[i], lay.radii[i] + 0.85, 0);
      group.add(lbl);
    });
    gearListGroup = new THREE.Group();
    group.add(gearListGroup);
    preencherListas();
    return group;
  }

  // A fileira de "múltiplos até agora" de cada engrenagem, bem à frente dela.
  function preencherListas() {
    const st = state.mmcmdc.mmc;
    const lay = gearLayoutAtual;
    if (!gearListGroup || !lay) return;
    st.teeth.forEach((teethCount, i) => {
      const list = st.lists[i] || [0];
      const matched = st.solved && list[list.length - 1] === st.lcmValue;
      const cellW = 1.42;
      const rowZ = lay.outers[i] + 1.15;
      const startX = lay.positions[i] - (list.length - 1) * cellW / 2;
      list.forEach((val, k) => {
        const highlight = matched && k === list.length - 1;
        const numLbl = makeTextSprite(Lab.fmtE(val, 0), {
          color: highlight ? '#3a2900' : '#0a1c3a',
          bg: highlight ? 'rgba(255,217,61,0.98)' : 'rgba(216,222,233,0.92)',
          fontSize: highlight ? 75 : 63, bold: true, scale: highlight ? 1.17 : 0.99,
        });
        numLbl.position.set(startX + k * cellW, 0.06, rowZ);
        gearListGroup.add(numLbl);
      });
    });
    atualizarTextosMmc();
  }
  function refazerListas() {
    if (!gearListGroup) return;
    while (gearListGroup.children.length) gearListGroup.remove(gearListGroup.children[0]); // sprites usam material em cache
    preencherListas();
    pedirRender();
  }

  function atualizarTextosMmc() {
    const st = state.mmcmdc.mmc;
    if (mmcAcimaDoTeto()) {
      document.getElementById('mmcStatTeethLines').innerHTML = st.teeth.map((t, i) => `<div class="stat-line"><span class="lab" style="color:${gearColorCss(GEAR_COLORS[i % GEAR_COLORS.length], 1)};">Engrenagem ${i + 1}</span><span class="num">${fmtInt(t)} dentes</span></div>`).join('');
      document.getElementById('mmcStatLcm').textContent = mmcTexto(st.teeth);
      document.getElementById('mmcFormulaBox').innerHTML = `Com engrenagens de mais de ${TETO_DENTES} dentes o desenho não ajuda a contar; a conta continua valendo: o MMC(${st.teeth.map(fmtInt).join(', ')}) é <b style="color:#3ecf8e;">${mmcTexto(st.teeth)}</b>, o menor número que é múltiplo de todos eles.`;
      updateShapeNameBanner(`MMC(${st.teeth.map(fmtInt).join(', ')}) = ${mmcTexto(st.teeth)}`);
      return;
    }
    const teethLinesHtml = st.teeth.map((t, i) => `<div class="stat-line"><span class="lab" style="color:${gearColorCss(GEAR_COLORS[i % GEAR_COLORS.length], 1)};">Engrenagem ${i + 1}</span><span class="num">${fmtInt(t)} dentes</span></div>`).join('');
    document.getElementById('mmcStatTeethLines').innerHTML = teethLinesHtml;
    document.getElementById('mmcStatLcm').textContent = st.solved ? Lab.fmtE(st.lcmValue, 0) : '—';
    if (st.solved) {
      const explainLines = st.teeth.map((t, i) => {
        const v = st.targetRevs[i];
        return `a engrenagem ${i + 1} (${t} dentes) deu <b>${Lab.fmtE(v, 0)}</b> volta${v === 1 ? '' : 's'}`;
      }).join(', ');
      document.getElementById('mmcFormulaBox').innerHTML =
        `${explainLines}, até todos os dentes marcados apontarem para o centro ao mesmo tempo.<br><br>` +
        `Nesse momento, a contagem de dentes de cada engrenagem chega em <b style="color:#3ecf8e;">${Lab.fmtE(st.lcmValue, 0)}</b> ao mesmo tempo — esse é o MMC(${st.teeth.join(', ')}).`;
    } else {
      document.getElementById('mmcFormulaBox').innerHTML = `Cada engrenagem gira até os dentes marcados (amarelos) apontarem todos para o centro ao mesmo tempo de novo — acompanhe os múltiplos de cada uma aparecendo à frente dela. Toque em "Girar até alinhar" para ver acontecer.`;
    }
    updateShapeNameBanner(`MMC(${st.teeth.join(', ')})${st.solved ? ' = ' + Lab.fmtE(st.lcmValue, 0) : ''}`);
  }

  function startGearAnimation() {
    const st = state.mmcmdc.mmc;
    if (mmcAcimaDoTeto()) return; // sem engrenagens desenhadas: a conta já está na tela
    const lcmVal = lcmArray(st.teeth);
    st.lcmValue = lcmVal;
    st.targetRevs = st.teeth.map(t => lcmVal / t);
    st.angles = st.teeth.map(() => 0);
    st.lists = st.teeth.map(() => [0]);
    st.animating = true;
    st.solved = false;
    st.animStart = performance.now();
    st.lastRefresh = 0;
    st.animDuration = Math.min(8000, 2600 + Math.log2(Math.max(lcmVal, 2)) * 350);
    rebuild();
  }

  function zerarEngrenagens() {
    const st = state.mmcmdc.mmc;
    st.angles = st.teeth.map(() => 0);
    st.lists = st.teeth.map(() => [0]);
    st.solved = false; st.animating = false; st.lcmValue = null;
    st.targetRevs = st.teeth.map(() => 0);
  }

  function renderTeethInputs() {
    const container = document.getElementById('mmcTeethInputs');
    const st = state.mmcmdc.mmc;
    container.innerHTML = st.teeth.map((t, i) => `
      <div class="row">
        <label class="row-label" for="mmcDentes${i}" style="color:${gearColorCss(GEAR_COLORS[i % GEAR_COLORS.length], 1)};">Engrenagem ${i + 1} (dentes)</label>
        <input type="text" id="mmcDentes${i}" class="mmc-teeth-input campo" inputmode="numeric" autocomplete="off" data-index="${i}" value="${fmtInt(t)}" style="padding:8px 10px;">
      </div>
    `).join('') + '<div class="aviso" id="mmcAviso" aria-live="polite"></div>';
    const inputs = container.querySelectorAll('.mmc-teeth-input');
    inputs.forEach(inp => {
      // Enquanto digita, só aplica valores que servem; ao sair da caixa (change), marca o que não serve.
      const aplicar = (final) => {
        const idx = parseInt(inp.dataset.index, 10);
        const r = validarDentes(inp.value);
        if (r.erro) { if (final) { marcar(inp, r.erro); mostrarAvisos(document.getElementById('mmcAviso'), inputs, avisoTetoMmc()); } return; }
        marcar(inp, '');
        if (final) inp.value = fmtInt(r.v);
        const st2 = state.mmcmdc.mmc;
        if (st2.teeth[idx] !== r.v) {
          st2.teeth[idx] = r.v;
          zerarEngrenagens();
          st2.needsReframe = true;
          rebuildNoQuadro();
        }
        mostrarAvisos(document.getElementById('mmcAviso'), inputs, avisoTetoMmc());
      };
      inp.addEventListener('input', () => aplicar(false));
      inp.addEventListener('change', () => aplicar(true));
    });
    mostrarAvisos(document.getElementById('mmcAviso'), inputs, avisoTetoMmc());
  }
  function mmcAcimaDoTeto() { return state.mmcmdc.mmc.teeth.some(t => t > TETO_DENTES); }
  function avisoTetoMmc() {
    if (!mmcAcimaDoTeto()) return '';
    const st = state.mmcmdc.mmc;
    return `Desenho engrenagens de até ${TETO_DENTES} dentes (com mais, os dentes ficam finos demais para ver e contar). A conta vale para os números digitados: MMC(${st.teeth.map(fmtInt).join(', ')}) = ${mmcTexto(st.teeth)}.`;
  }
  function mmcTexto(teeth) { const m = mmcExato(teeth); return m.num !== null ? fmtInt(m.num) : fmtBig(m.big); }

  // ---- Torres (MDC) — 2 a 4 números ----
  const MDC_LABELS = ['A', 'B', 'C', 'D'];
  const MDC_CUBE = 0.42;
  const MDC_MAX_COL = 20; // a column wraps into a new one beside it past this height
  const MDC_COL_GAP = 0.5;
  const GUIA_DIVISORES = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const MDC_GUIDE = {
    2: 'Termina em 0, 2, 4, 6 ou 8 (é par).',
    3: 'A soma dos algarismos é múltiplo de 3.',
    4: 'Os dois últimos algarismos formam um múltiplo de 4.',
    5: 'Termina em 0 ou 5.',
    6: 'É divisível por 2 E por 3 ao mesmo tempo.',
    7: 'Dobre o último algarismo e subtraia do restante — se der múltiplo de 7 (ou 0), o número é divisível por 7.',
    8: 'Os três últimos algarismos formam um múltiplo de 8.',
    9: 'A soma dos algarismos é múltiplo de 9.',
    10: 'Termina em 0.',
    11: 'A diferença entre a soma dos algarismos em posições ímpares e em posições pares é 0 ou múltiplo de 11.',
  };
  function menorValorMdc() { const st = state.mmcmdc.mdc; return Math.min(...st.values.slice(0, st.count)); }

  // Recomputes camera framing — only when the tower COUNT or VALUES change, never on a plain
  // divisor-test click, so the camera doesn't yank back if the teacher adjusted the view.
  function autoFrameMdcCamera(maxHeightWorld, totalWidthWorld) {
    const targetY = maxHeightWorld * 0.46;
    const dist = Math.max(totalWidthWorld * 0.85, maxHeightWorld * 1.35) + 5;
    posicionarCamera(0, targetY + dist * 0.48, dist * 0.88, 0, targetY, 0);
  }

  function buildTorresGroup() {
    const group = new THREE.Group();
    const st = state.mmcmdc.mdc;
    const N = st.divisor;
    const colorA = 0x4fc3f7, colorB = 0xffc72c, colorAlert = 0xe0483e;
    const activeValues = st.values.slice(0, st.count);

    const colsPerTower = activeValues.map(v => Math.max(1, Math.ceil(v / MDC_MAX_COL)));
    const maxCols = Math.max(...colsPerTower);
    const towerSlotWidth = Math.max(maxCols * MDC_COL_GAP + 1.3, 2.2);
    let positions;
    if (st.count === 2) positions = [-towerSlotWidth / 2, towerSlotWidth / 2];
    else if (st.count === 3) positions = [-towerSlotWidth, 0, towerSlotWidth];
    else positions = [-1.5 * towerSlotWidth, -0.5 * towerSlotWidth, 0.5 * towerSlotWidth, 1.5 * towerSlotWidth];

    let maxHeight = 0;
    const results = [];
    const posA = [], posB = [], posAlerta = [];
    // Fase 4b: acima do teto, as contas (restos e MDC) valem para os números digitados, mas a cena
    // mostra o aviso no lugar das torres (milhares de cubinhos travariam o celular).
    const desenhar = !mdcAcimaDoTeto();
    for (let i = 0; i < st.count; i++) {
      const V = activeValues[i];
      const remainder = V % N;
      results.push({ label: MDC_LABELS[i], value: V, remainder });
      if (!desenhar) continue;
      const numCols = colsPerTower[i];
      const firstColHeight = Math.min(V, MDC_MAX_COL); // the first column is always the tallest
      maxHeight = Math.max(maxHeight, firstColHeight);
      const fullBlocksEnd = V - remainder;

      for (let k = 0; k < V; k++) {
        const col = Math.floor(k / MDC_MAX_COL);
        const row = k % MDC_MAX_COL;
        const colX = positions[i] + (col - (numCols - 1) / 2) * MDC_COL_GAP;
        const isRemainder = k >= fullBlocksEnd;
        const p = { x: colX, y: row * MDC_CUBE + MDC_CUBE / 2, z: isRemainder ? 0.58 : 0 };
        if (isRemainder) posAlerta.push(p);
        else if (Math.floor(k / N) % 2 === 0) posA.push(p);
        else posB.push(p);
      }

      const lbl = makeTextSprite(`Torre ${MDC_LABELS[i]}: ${fmtInt(V)}`, { color: '#ffffff', bg: 'rgba(22,58,114,0.96)', fontSize: 62, bold: true, scale: 0.88 });
      lbl.position.set(positions[i], firstColHeight * MDC_CUBE + 0.8, 0);
      group.add(lbl);
    }
    const trueGcd = gcdArray(activeValues.slice());
    const failed = results.filter(r => r.remainder > 0);
    const isGcdMatch = failed.length === 0 && N === trueGcd;
    const lista = activeValues.map(fmtInt).join(', ');
    if (desenhar) {
      const lado = MDC_CUBE * 0.9;
      cubosInstanciados(group, posA, lado, colorA);
      cubosInstanciados(group, posB, lado, colorB);
      cubosInstanciados(group, posAlerta, lado, colorAlert);
      arestasCubos(group, posA.concat(posB, posAlerta), lado, 0x0a1c3a, 0.4);
      if (st.needsReframe) {
        const totalWidth = positions[positions.length - 1] - positions[0] + towerSlotWidth;
        autoFrameMdcCamera(maxHeight * MDC_CUBE + 1.7, totalWidth);
        st.needsReframe = false;
      }
    } else {
      const linhas = [`Blocos de ${fmtInt(N)} em ${lista}: ${failed.length === 0 ? 'sem resto' : 'sobra resto'}`,
        ...results.map(r => `Torre ${r.label}: ${fmtInt(r.value)} = ${fmtInt((r.value - r.remainder) / N)} × ${fmtInt(N)} + ${fmtInt(r.remainder)}`),
        `Desenho torres de até ${TETO_TORRE} blocos.`];
      avisoNaCena(group, linhas, 'frente');
      if (st.needsReframe) { enquadrarAvisoNaCena(linhas, 'frente'); st.needsReframe = false; }
    }

    const towerLinesHtml = results.map(r => `<div class="stat-line"><span class="lab">Torre ${r.label}</span><span class="num">${fmtInt(r.value)} ${r.remainder === 0 ? '<span style="color:#3ecf8e;">(resto 0 ✓)</span>' : `<span style="color:#e0483e;">(resto ${fmtInt(r.remainder)})</span>`}</span></div>`).join('');
    document.getElementById('mdcStatTowerLines').innerHTML = towerLinesHtml;
    document.getElementById('mdcStatDivisor').textContent = fmtInt(N);

    const el = document.getElementById('mdcFitInfo');
    if (isGcdMatch) {
      el.textContent = trueGcd === 1
        ? `🎉 Isso é o MDC! MDC(${lista}) = 1 — o único divisor comum é 1: esses números são primos entre si.`
        : `🎉 Isso é o MDC! MDC(${lista}) = ${fmtInt(N)} — o maior divisor comum de todos.`;
      el.style.color = '#3ecf8e';
    } else if (failed.length === 0) {
      el.textContent = `✓ Blocos de ${fmtInt(N)} servem para todas as torres (${fmtInt(N)} é divisor comum) — mas veja se existe um MAIOR ainda sem sobra.`;
      el.style.color = '#ffc72c';
    } else {
      el.textContent = `✗ Blocos de ${fmtInt(N)} não servem para todas: sobrou resto na ${failed.map(f => `Torre ${f.label} (+${fmtInt(f.remainder)})`).join(' e na ')}.`;
      el.style.color = '#ffc72c';
    }

    const revealEl = document.getElementById('mdcRevealMsg');
    if (st.revealed) {
      revealEl.classList.remove('hidden');
      revealEl.innerHTML = trueGcd === 1
        ? `<b style="color:#3ecf8e;">MDC(${lista}) = 1</b> — só o 1 divide todas as torres: os números são primos entre si.`
        : `<b style="color:#3ecf8e;">MDC(${lista}) = ${fmtInt(trueGcd)}</b> — o maior número que divide todas as torres exatamente.`;
    } else {
      revealEl.classList.add('hidden');
    }

    updateShapeNameBanner(isGcdMatch ? `✓ MDC(${lista}) = ${fmtInt(N)} encontrado!` : `Testando N = ${fmtInt(N)} em ${lista} → ${failed.length === 0 ? 'divisor comum' : failed.length + ' torre(s) com resto'}`);
    return group;
  }

  function renderMdcValueInputs() {
    const st = state.mmcmdc.mdc;
    const container = document.getElementById('mdcValueInputs');
    container.innerHTML = MDC_LABELS.slice(0, st.count).map((lab, i) => `
      <div class="row">
        <label class="row-label" for="mdcValor${i}">Torre ${lab} (blocos)</label>
        <input type="text" id="mdcValor${i}" class="mdc-value-input campo" inputmode="numeric" autocomplete="off" data-index="${i}" value="${fmtInt(st.values[i])}" style="padding:8px 10px;">
      </div>
    `).join('') + '<div class="aviso" id="mdcValorAviso" aria-live="polite"></div>';
    const inputs = container.querySelectorAll('.mdc-value-input');
    inputs.forEach(inp => {
      inp.addEventListener('change', () => {
        const idx = parseInt(inp.dataset.index, 10);
        const r = validarTorre(inp.value);
        marcar(inp, r.erro || '');
        if (!r.erro) {
          inp.value = fmtInt(r.v);
          state.mmcmdc.mdc.values[idx] = r.v;
          state.mmcmdc.mdc.needsReframe = true;
          state.mmcmdc.mdc.revealed = false;
          ajustarDivisorMdc();
          renderMdcDivisorButtons();
          rebuild();
        }
        mostrarAvisos(document.getElementById('mdcValorAviso'), inputs, avisoTetoMdc());
      });
    });
    mostrarAvisos(document.getElementById('mdcValorAviso'), inputs, avisoTetoMdc());
  }
  function valoresMdc() { const st = state.mmcmdc.mdc; return st.values.slice(0, st.count); }
  function mdcAcimaDoTeto() { return valoresMdc().some(v => v > TETO_TORRE); }
  function avisoTetoMdc() {
    return mdcAcimaDoTeto() ? `Desenho torres de até ${TETO_TORRE} blocos (com mais, os cubinhos ficam pequenos demais e a cena pesa no celular). As contas valem para os números digitados.` : '';
  }

  // Ao mudar os valores: N continua se ainda couber no menor valor; senão volta ao menor divisor > 1.
  // (Digitado, N pode ser maior que o menor valor: a conta mostra a torre toda de resto.)
  function ajustarDivisorMdc() {
    const st = state.mmcmdc.mdc;
    const menor = menorValorMdc();
    if (st.divisor > menor || st.divisor < 1) {
      if (menor > LISTA_DIVISORES_ATE) { let k = 2; while (k <= 100000 && menor % k !== 0) k++; st.divisor = k <= 100000 ? k : 1; }
      else { const d = divisoresDe(menor); st.divisor = d.length > 1 ? d[1] : 1; }
    }
  }
  function escolherDivisor(n) {
    state.mmcmdc.mdc.divisor = n;
    document.querySelectorAll('.mdc-divisor-btn').forEach(b => {
      const ativo = parseInt(b.dataset.n, 10) === n;
      b.classList.toggle('active', ativo);
      b.setAttribute('aria-pressed', ativo ? 'true' : 'false');
    });
    const inp = document.getElementById('mdcDivisorInput');
    inp.value = fmtInt(n);
    marcarCampo(inp, document.getElementById('mdcDivisorAviso'), '', notaDivisorMaior(n, valoresMdc()));
    rebuild();
  }
  function renderMdcDivisorButtons() {
    const container = document.getElementById('mdcDivisorBtns');
    const menor = menorValorMdc();
    const titulo = document.getElementById('mdcDivisorTitulo');
    if (menor > LISTA_DIVISORES_ATE) {
      // Achar todos os divisores de um número tão grande demoraria no celular: N é digitado.
      container.innerHTML = '';
      if (titulo) titulo.textContent = `${fmtInt(menor)} tem mais de 10 algarismos (procurar todos os divisores demoraria): digite N abaixo.`;
      const inp0 = document.getElementById('mdcDivisorInput');
      inp0.value = fmtInt(state.mmcmdc.mdc.divisor);
      marcarCampo(inp0, document.getElementById('mdcDivisorAviso'), '', notaDivisorMaior(state.mmcmdc.mdc.divisor, valoresMdc()));
      return;
    }
    const divs = divisoresDe(menor);
    if (divs.length > TETO_BOTOES) {
      // Número com muitos divisores: um botão para cada não caberia no painel.
      container.innerHTML = '';
      if (titulo) titulo.textContent = `${fmtInt(menor)} tem ${fmtInt(divs.length)} divisores (muitos para botões): digite N abaixo.`;
    } else {
      if (titulo) titulo.textContent = 'Divisores do menor número (toque para testar):';
      container.innerHTML = divs.map(n => `<button class="ctrl-btn mdc-divisor-btn${n === state.mmcmdc.mdc.divisor ? ' active' : ''}" data-n="${n}" aria-pressed="${n === state.mmcmdc.mdc.divisor}" aria-label="Testar blocos de ${fmtInt(n)}" style="flex:1 1 18%; min-width:44px; min-height:44px; padding:8px 0;">${fmtInt(n)}</button>`).join('');
      container.querySelectorAll('.mdc-divisor-btn').forEach(btn => {
        btn.addEventListener('click', () => escolherDivisor(parseInt(btn.dataset.n, 10)));
      });
    }
    const inp = document.getElementById('mdcDivisorInput');
    inp.value = fmtInt(state.mmcmdc.mdc.divisor);
    marcarCampo(inp, document.getElementById('mdcDivisorAviso'), '', notaDivisorMaior(state.mmcmdc.mdc.divisor, valoresMdc()));
  }
  function testarDivisorDigitado() {
    const inp = document.getElementById('mdcDivisorInput');
    const r = validarDivisor(inp.value);
    if (r.erro) { marcarCampo(inp, document.getElementById('mdcDivisorAviso'), r.erro); return; }
    escolherDivisor(r.v);
  }

  function renderMdcGuide() {
    document.getElementById('mdcGuideContent').innerHTML = GUIA_DIVISORES.map(n =>
      `<div style="margin-bottom:8px;"><b style="color:var(--yellow);">${n}:</b> ${MDC_GUIDE[n]}</div>`
    ).join('');
  }
  // ================= Top-level tab switching =================
  function resetFracoesCamera() {
    const st = state.fracoes;
    if (fracoesAcimaDoTeto() || (st.mode === 'operar' && !contaFracoesSegura(st))) {
      st.precisaEnquadrarAviso = true; // o aviso no lugar da figura se enquadra ao ser desenhado
      controls.update();
      return;
    }

    if (st.mode === 'comparar') {
      const n = st.compareCount;
      // Width must also account for improper fractions, which push the "Inteiro" reference (and
      // every bar) out past 1 whole — without this, a fraction like 7/4 would render wider than
      // the camera was framed for and spill past the edge of the screen.
      const activeBars = st.bars.slice(0, n);
      const maxValue = Math.max(1, ...activeBars.map(b => b.num / b.den));
      const numWholes = Math.max(1, Math.ceil(maxValue - 1e-9));
      const kv = escalaComparar(numWholes); // a parte vertical cresce junto (ver buildFracoesGroup)
      const topY = (1.3 * n * 0.5 + 1.2 + 1.3 + 1.2) * kv;
      const botY = (1.3 * n * 0.5 + 1.2 - (n - 1) * 1.3 - 1.1) * kv;
      const targetY = (topY + botY) / 2;
      const heightSpan = topY - botY;
      const widthSpan = numWholes * 8 + 3;
      const dist = Math.max(heightSpan * 1.75, widthSpan * 1.05, 15);
      posicionarCamera(0, targetY + dist * 0.22, dist * 0.97, 0, targetY, 0);
    } else if (st.opOperation === 'multiplicar') {
      // A horizontal chain of stacked fractions — width scales with how many terms are being
      // multiplied, height stays fixed (numerator/arrow/denominator only needs so much room).
      const n = st.opCount;
      const widthSpan = (n + 1) * layoutMultiplicar(st).cellW + 3;
      const dist = Math.max(widthSpan * 0.95, 10);
      posicionarCamera(0, dist * 0.42, dist * 0.95, 0, 0, 0);
    } else if (st.opOperation === 'dividir') {
      // Fixed framing that comfortably shows both the source row (top) and the target slots
      // (bottom) at once, since the whole point is watching a fraction travel between them.
      posicionarCamera(0, 3.6, 11.5, 0, 1.1, 0);
    } else {
      // Somar/Subtrair — steps still accumulate top-to-bottom in the scene (so scrolling up
      // reveals earlier ones), but the camera now focuses tightly on whichever step is CURRENT,
      // sliding down to follow it — instead of zooming out to fit every step at once, which made
      // everything small and forced the teacher to zoom back in by hand each time.
      const n = st.opCount;
      const BLOCK_H = 7.2; // must match renderStepBlock's spacing
      const currentTitleY = 3.1 - st.stepIndex * BLOCK_H;
      const widthSpan = layoutSomar(st).widthSpan;
      const heightSpan = 7.6; // enough for one step's tallest case (the extra equivalent-
      // fractions row in Step 3), not the whole accumulated stack
      const targetY = currentTitleY - 2.3;
      const dist = Math.max(widthSpan * 1.05, heightSpan * 0.9, 10);
      posicionarCamera(0, targetY + dist * 0.2, dist * 0.98, 0, targetY, 0);
    }
    controls.update();
  }

  const SUBTITULOS = { reta: 'Reta numérica — posicione o número certo na marca certa', mmcmdc: 'MMC com engrenagens · MDC com torres de blocos', fracoes: 'Barras de frações — compare equivalências e opere com frações', dinheiro: 'Descontos sucessivos e juros simples', balanca: 'Balança de operações — resolva equações mantendo o equilíbrio' };
  const DICAS = {
    reta: 'Zoom: botões + e −, pinça ou roda do mouse · arraste o vazio para deslizar a régua · arraste a bolinha (ou use as setas ← →)',
    mmcmdc: 'Arraste uma engrenagem (dedo ou mouse) para girar as engrenagens',
    mdc: 'Toque num divisor N para separar as torres em blocos de N',
    fracoes: 'Escolha o numerador e o denominador de cada fração',
    fracSomar: 'Escolha as frações e os sinais · toque em "Próximo passo" para seguir a conta',
    fracMult: 'Escolha as frações e veja numerador × numerador e denominador × denominador',
    fracDiv: 'Arraste a Fração A e depois a Fração B (dedo ou mouse) para os espaços',
    dinheiro: 'Digite os valores no painel',
    balanca: 'Digite a equação e toque em "Próximo" para ver cada passo da resolução',
  };
  // A dica do topo (e a da gaveta, no celular) segue a aba e o modo atuais.
  function chaveDica() {
    if (state.tab === 'mmcmdc') return state.mmcmdc.mode === 'mdc' ? 'mdc' : 'mmcmdc';
    if (state.tab === 'fracoes' && state.fracoes.mode === 'operar') {
      return { somar: 'fracSomar', multiplicar: 'fracMult', dividir: 'fracDiv' }[state.fracoes.opOperation] || 'fracoes';
    }
    return state.tab;
  }
  function atualizarDica() {
    const dica = DICAS[chaveDica()] + (DICA_VISTA[vista.anim ? vista.anim.para : vista.modo] || '');
    document.getElementById('hintText').innerHTML = '<span class="dot"></span> ' + dica;
    document.getElementById('hintGaveta').textContent = dica;
  }
  // Como mover a vista, conforme a vista atual (a reta tem o próprio zoom, já descrito na dica dela).
  // (No toque, sem a dica da tecla V.)
  const DICA_VISTA = {
    '2d': ' · arraste o vazio para deslizar · pinça ou roda do mouse para zoom' + (Lab.toque ? '' : ' · V: ver em 3D'),
    '3d': ' · arraste o vazio para girar a câmera · pinça ou roda do mouse para zoom' + (Lab.toque ? '' : ' · V: ver em 2D'),
    fixa: '',
  };
  // ---------------- Endereço #aba=<slug> e bloco "Praticar" ----------------
  const NOMES_ABA = { reta: 'Reta Numérica', mmcmdc: 'MMC e MDC', fracoes: 'Frações Equivalentes', dinheiro: 'Descontos e Juros', balanca: 'Balança de Operações' };
  function abaDoSlug(slug) {
    if (!slug) return null;
    if (NOMES_ABA[slug]) return slug; // também aceita o nome interno (reta, mmcmdc, …)
    return Object.keys(NOMES_ABA).find(k => Lab.slug(NOMES_ABA[k]) === slug) || null;
  }
  function atualizarEndereco() {
    if (typeof history === 'undefined' || !history.replaceState) return;
    const novo = '#aba=' + Lab.slug(NOMES_ABA[state.tab]);
    try { if (location.hash !== novo) history.replaceState(null, '', novo); } catch (err) {}
  }
  function abrirAbaDoEndereco() {
    const aba = abaDoSlug(typeof location !== 'undefined' ? Lab.abaDoEndereco() : null);
    if (!aba || aba === state.tab) return;
    const btn = document.querySelector(`.tab-btn[data-tab="${aba}"]`);
    if (btn) btn.click();
  }
  window.addEventListener('hashchange', abrirAbaDoEndereco);
  // Descritores SAMAC de cada aba e o título da lista de questões (js/listas/g*.js).
  const PRATICAR = {
    reta: ['9N2', '9N3', '9N8', '9N7', '9N10'],
    mmcmdc: ['9N1'],
    fracoes: ['9N6', '9N4', '9N5', '9N9'],
    dinheiro: ['9N11', '9N12'],
    balanca: ['9A5', '9A2'],
  };
  const TITULOS_LISTA = {
    '9N1': 'MMC e MDC', '9N2': 'Números inteiros na reta', '9N3': 'Operações com números inteiros', '9N4': 'Significados de fração',
    '9N5': 'Fração, decimal e porcentagem: o mesmo número', '9N6': 'Frações equivalentes',
    '9N7': 'Ordens decimais: décimos, centésimos e milésimos', '9N8': 'Frações e decimais na reta numérica',
    '9N9': 'Problemas com operações com frações e decimais', '9N10': 'Números irracionais e radicais',
    '9N11': 'Porcentagem, acréscimos e descontos', '9N12': 'Juros simples',
    '9A2': 'Equações e inequações que representam problemas', '9A5': 'Problemas com equações do 1º grau',
  };
  const QUESTOES_POR_LISTA = 25;
  document.querySelectorAll('.praticar').forEach(bloco => {
    const lista = PRATICAR[bloco.dataset.praticar] || [];
    bloco.innerHTML = '<div class="group-title"><span class="num">✎</span> Praticar</div>' +
      lista.map(d => `<a class="ctrl-btn pratica-btn" data-descritor="${d}" href="${Lab.urlLista(d)}">` +
        `<b>${d}</b> · ${TITULOS_LISTA[d]} — ${QUESTOES_POR_LISTA} questões</a>`).join('');
  });

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.tab = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      document.querySelectorAll('.tabpanel').forEach(p => p.classList.toggle('hidden', p.dataset.tab !== state.tab));
      document.querySelectorAll('.statspanel').forEach(p => p.classList.toggle('hidden', p.dataset.tab !== state.tab));
      document.getElementById('topSubtitle').textContent = SUBTITULOS[state.tab];
      vistaDaAba(); // cada aba abre na sua vista padrão (2D ou 3D): nada "vaza" da aba anterior
      atualizarDica();
      atualizarEndereco();
      // The reta tab uses its own pan/zoom, so OrbitControls stays off there; everywhere else,
      // dragging empty space orbits (3D) or slides (2D).
      controls.enabled = state.tab !== 'reta';
      if (state.tab === 'reta') {
        resetCameraView(); // reta's coordinate mapping assumes this exact fixed camera
      } else if (state.tab === 'fracoes') {
        controls.enableDamping = true; controls.dampingFactor = 0.1;
        resetFracoesCamera();
      } else if (state.tab === 'dinheiro') {
        controls.enableDamping = true; controls.dampingFactor = 0.1;
        resetDinheiroCamera();
      } else if (state.tab === 'balanca') {
        controls.enableDamping = true; controls.dampingFactor = 0.1;
        resetBalancaCamera();
      } else { // mmcmdc
        controls.enableDamping = true; controls.dampingFactor = 0.1;
        if (state.mmcmdc.mode === 'mdc') state.mmcmdc.mdc.needsReframe = true;
        else state.mmcmdc.mmc.needsReframe = true;
      }
      medirTopo();
      rebuild();
      if (Lab.aula) Lab.aula.trocouAba(); // modo aula: perguntas da aba nova, pergunta 1, passo 1
    });
  });
  document.querySelectorAll('.mmcmdc-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.mmcmdc.mode = btn.dataset.mode;
      document.querySelectorAll('.mmcmdc-mode-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.getElementById('mmcParams').classList.toggle('hidden', btn.dataset.mode !== 'mmc');
      document.getElementById('mdcParams').classList.toggle('hidden', btn.dataset.mode !== 'mdc');
      document.getElementById('mmcStats').classList.toggle('hidden', btn.dataset.mode !== 'mmc');
      document.getElementById('mdcStats').classList.toggle('hidden', btn.dataset.mode !== 'mdc');
      vistaDaAba(); // engrenagens (2D de cima) e torres (2D de frente): cada modo volta à sua vista padrão
      atualizarDica();
      // The Torres view auto-frames the camera to whatever heights/count it has — without
      // resetting here, that leftover framing "leaks" into the gear view when switching back,
      // since both modes share the same camera/controls instance.
      if (btn.dataset.mode === 'mmc') state.mmcmdc.mmc.needsReframe = true;
      else state.mmcmdc.mdc.needsReframe = true;
      rebuild();
    });
  });

  document.querySelectorAll('.mmc-count-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const count = parseInt(btn.dataset.count, 10);
      document.querySelectorAll('.mmc-count-btn').forEach(b => b.classList.toggle('active', b === btn));
      const st = state.mmcmdc.mmc;
      const defaults = [4, 6, 3, 5, 7];
      const newTeeth = [];
      for (let i = 0; i < count; i++) newTeeth.push(st.teeth[i] !== undefined ? st.teeth[i] : defaults[i]);
      st.teeth = newTeeth;
      zerarEngrenagens();
      st.needsReframe = true;
      renderTeethInputs();
      rebuild();
    });
  });
  document.getElementById('mmcGirarBtn').addEventListener('click', startGearAnimation);
  document.getElementById('mmcReiniciarBtn').addEventListener('click', () => {
    zerarEngrenagens();
    rebuild();
  });
  renderTeethInputs();
  document.querySelector('.mmc-count-btn[data-count="2"]').classList.add('active');

  document.querySelectorAll('.mdc-count-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mdc-count-btn').forEach(b => b.classList.toggle('active', b === btn));
      state.mmcmdc.mdc.count = parseInt(btn.dataset.count, 10);
      state.mmcmdc.mdc.needsReframe = true;
      state.mmcmdc.mdc.revealed = false;
      renderMdcValueInputs();
      ajustarDivisorMdc();
      renderMdcDivisorButtons();
      rebuild();
    });
  });
  document.getElementById('mdcConstruirBtn').addEventListener('click', () => {
    state.mmcmdc.mdc.needsReframe = true;
    state.mmcmdc.mdc.revealed = false;
    rebuild();
  });
  document.getElementById('mdcRevealBtn').addEventListener('click', () => {
    state.mmcmdc.mdc.revealed = true;
    rebuild();
  });
  document.getElementById('mdcGuideBtn').addEventListener('click', () => {
    document.getElementById('mdcGuidePanel').classList.toggle('hidden');
  });
  renderMdcValueInputs();
  renderMdcDivisorButtons();
  document.getElementById('mdcDivisorTestarBtn').addEventListener('click', testarDivisorDigitado);
  document.getElementById('mdcDivisorInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); testarDivisorDigitado(); } });
  renderMdcGuide();
  document.querySelector('.mdc-count-btn[data-count="2"]').classList.add('active');

  // ================= Frações Equivalentes =================
  const FRAC_LABELS = ['A', 'B', 'C', 'D', 'E'];
  const FRAC_COLORS = [0x4fc3f7, 0xffc72c, 0x3ecf8e, 0xe0483e, 0xc084fc];
  state.fracoes = {
    mode: 'comparar',
    compareCount: 2,
    bars: [
      { num: 1, den: 2 }, { num: 2, den: 4 }, { num: 1, den: 3 }, { num: 2, den: 6 }, { num: 3, den: 5 },
    ],
    opOperation: 'somar', // 'somar' | 'multiplicar' | 'dividir'
    opCount: 2,
    opFracs: [
      { num: 1, den: 2, sign: 1 }, { num: 1, den: 3, sign: 1 }, { num: 1, den: 4, sign: 1 }, { num: 1, den: 5, sign: 1 },
    ],
    stepIndex: 0,
    divisao: { aPlaced: false, bPlaced: false, aX: 0, aY: 0, bX: 0, bY: 0, bFlip: 0 },
  };

  function resetDivisao() {
    const d = state.fracoes.divisao;
    d.aPlaced = false; d.bPlaced = false; d.bFlip = 0;
  }
  let divRefs = null; // persistent mesh references for the two draggable fraction stacks, so a
  // drag in progress can move them directly instead of forcing a full scene rebuild every frame

  function buildFracoesGroup() {
    const group = new THREE.Group();
    const st = state.fracoes;
    const BAR_LEN = 8;
    const BAR_H = 0.62, BAR_D = 0.55;
    const colorWhole = 0x8fa8d6, emptyColor = 0x1a3a6a;

    // The label sits ABOVE its own bar and a touch forward in Z, so even on the rare occasion an
    // equivalence line lands at the same X, the label (with its own background) reads clearly in
    // front of it rather than visually colliding with it.
    function drawBar(y, den, num, color, label, totalLen) {
      const len = totalLen || BAR_LEN;
      const segLen = len / den;
      for (let i = 0; i < den; i++) {
        const filled = i < num;
        const box = new THREE.Mesh(new THREE.BoxGeometry(segLen * 0.94, BAR_H, BAR_D), new THREE.MeshStandardMaterial({ color: filled ? color : emptyColor, roughness: 0.6, metalness: 0.1, transparent: !filled, opacity: filled ? 1 : 0.4 }));
        box.position.set(-len / 2 + segLen * (i + 0.5), y, 0);
        group.add(box);
        const edges = new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), new THREE.LineBasicMaterial({ color: 0x0a1c3a, transparent: true, opacity: 0.6 }));
        edges.position.copy(box.position);
        group.add(edges);
      }
      const lbl = makeTextSprite(label, { color: '#ffffff', bg: 'rgba(22,58,114,0.96)', fontSize: 68, bold: true, scale: 0.95 });
      lbl.position.set(0, y + 0.85, 0.5);
      group.add(lbl);
    }

    if (st.mode === 'comparar' && fracoesAcimaDoTeto()) {
      // Fase 4b: barras com pedaços demais (ou inteiros demais) não são desenhadas; a comparação
      // exata (n1·d2 = n2·d1) continua valendo para as frações digitadas.
      const n = st.compareCount;
      const activeBars = st.bars.slice(0, n);
      const grupos = gruposEquivalentes(activeBars);
      const linhas = [grupos.length ? `Equivalentes: ${grupos.map(g => g.map(i => frTxt(activeBars[i])).join(' = ')).join(' · ')}` : `Nenhuma equivalente: ${activeBars.map(frTxt).join(', ')}`,
        `Desenho barras de até ${TETO_PEDACOS} pedaços e até ${TETO_INTEIROS} inteiros:`, 'com mais, os pedaços ficam finos demais para ver.'];
      avisoNaCena(group, linhas, 'frente');
      if (st.precisaEnquadrarAviso) { st.precisaEnquadrarAviso = false; enquadrarAvisoNaCena(linhas, 'frente'); }
      mensagemComparar(activeBars, grupos);
      return group;
    }
    if (st.mode === 'comparar') {
      const n = st.compareCount;
      const activeBars = st.bars.slice(0, n);
      const maxValue = Math.max(1, ...activeBars.map(b => b.num / b.den));
      const numWholes = Math.max(1, Math.ceil(maxValue - 1e-9));
      const totalLen = numWholes * BAR_LEN;
      const startX = -totalLen / 2;
      // Fase 4b: com muitos inteiros a figura fica larga; tudo o que é vertical (altura das barras,
      // espaço entre elas, rótulos) cresce junto (kv), para os rótulos continuarem legíveis.
      const kv = escalaComparar(numWholes);
      const BH = BAR_H * kv, BD = BAR_D * kv, ROW = 1.3 * kv;
      const topY = (1.3 * n * 0.5 + 1.2) * kv;

      // The "Inteiro" reference is now `numWholes` whole-blocks side by side (not just one) —
      // enough to give an improper fraction (bigger than 1) something to measure itself against,
      // with each boundary numbered so it's obvious how many wholes have gone by.
      const refY = topY + ROW;
      for (let w = 0; w < numWholes; w++) {
        const box = new THREE.Mesh(new THREE.BoxGeometry(BAR_LEN * 0.96, BH, BD), new THREE.MeshStandardMaterial({ color: colorWhole, roughness: 0.6, metalness: 0.1 }));
        box.position.set(startX + BAR_LEN * (w + 0.5), refY, 0);
        group.add(box);
        const edges = new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), new THREE.LineBasicMaterial({ color: 0x0a1c3a, transparent: true, opacity: 0.6 }));
        edges.position.copy(box.position);
        group.add(edges);
        const markLbl = makeTextSprite(`${w + 1}`, { color: '#0a1c3a', bg: 'rgba(255,255,255,0.92)', fontSize: 38, bold: true, scale: 0.4 * kv });
        markLbl.position.set(startX + BAR_LEN * (w + 1), refY, 0.55 * kv);
        group.add(markLbl);
      }
      const refLbl = makeTextSprite(numWholes > 1 ? `Inteiros (até ${numWholes})` : 'Inteiro (1)', { color: '#ffffff', bg: 'rgba(22,58,114,0.96)', fontSize: 60, bold: true, scale: 0.85 * kv });
      refLbl.position.set(0, refY + 0.85 * kv, 0.5 * kv);
      group.add(refLbl);

      // Each fraction bar's segments always represent exactly 1/den of ONE whole, so a bar simply
      // keeps extending across as many wholes as needed when it's improper (num > den) — instead
      // of stopping at `den` segments and looking identical to a value of exactly 1.
      function drawFractionBar(y, den, num, color, label) {
        const segLen = BAR_LEN / den;
        const wholesSpanned = Math.max(1, Math.ceil(num / den - 1e-9));
        const totalSegments = wholesSpanned * den;
        // Pedaços cheios e vazios: uma malha instanciada para cada tipo (e não uma por pedaço).
        const cheios = [], vazios = [];
        for (let i = 0; i < totalSegments; i++) (i < num ? cheios : vazios).push({ x: startX + segLen * (i + 0.5), y, z: 0 });
        const geo = new THREE.BoxGeometry(segLen * 0.94, BH, BD);
        [[cheios, matCor(color, { roughness: 0.6, metalness: 0.1 })], [vazios, matCor(emptyColor, { roughness: 0.6, metalness: 0.1, transparent: true, opacity: 0.4 })]].forEach(([lista, mat]) => {
          if (!lista.length) return;
          const im = new THREE.InstancedMesh(geo, mat, lista.length);
          const m4 = new THREE.Matrix4();
          lista.forEach((p, k) => { m4.makeTranslation(p.x, p.y, p.z); im.setMatrixAt(k, m4); });
          im.instanceMatrix.needsUpdate = true;
          im.frustumCulled = false;
          group.add(im);
        });
        arestasCubos(group, cheios.concat(vazios), segLen * 0.94, 0x0a1c3a, 0.6, BH, BD);
        const lbl = makeTextSprite(label, { color: '#ffffff', bg: 'rgba(22,58,114,0.96)', fontSize: 68, bold: true, scale: 0.95 * kv });
        lbl.position.set(0, y + 0.85 * kv, 0.5 * kv);
        group.add(lbl);
      }

      const fills = activeBars.map(b => (b.num / b.den) * BAR_LEN);
      activeBars.forEach((b, i) => {
        const isImproper = b.num > b.den;
        const inteiros = Math.floor(b.num / b.den), resto = b.num % b.den;
        const mixedNote = isImproper ? `  =  ${fmtTermo(inteiros)} inteiro${inteiros > 1 ? 's' : ''}${resto ? ` e ${fmtTermo(resto)}/${fmtTermo(b.den)}` : ''}` : '';
        drawFractionBar(topY - i * ROW, b.den, b.num, FRAC_COLORS[i], `${FRAC_LABELS[i]}: ${frTxt(b)}${mixedNote}`);
      });

      // Barras equivalentes (conta exata n1·d2 = n2·d1): cada grupo de 2 ou mais ganha a sua linha
      // vertical por toda a pilha, para ver de relance quais terminam no mesmo ponto.
      const groups = gruposEquivalentes(activeBars);

      const spanTop = refY + 0.9 * kv, spanBottom = topY - (n - 1) * ROW - 0.5 * kv;
      groups.forEach(grp => {
        const lineX = startX + fills[grp[0]];
        const line = new THREE.Mesh(new THREE.BoxGeometry(0.07 * Math.sqrt(kv), spanTop - spanBottom, 0.07 * kv), new THREE.MeshStandardMaterial({ color: 0x3ecf8e, emissive: 0x3ecf8e, emissiveIntensity: 0.6 }));
        line.position.set(lineX, (spanTop + spanBottom) / 2, 0);
        group.add(line);
      });

      mensagemComparar(activeBars, groups);
    } else {
      buildOperacoesDisplay(group, st);
    }

    return group;
  }

  // Comparar: com mais de um inteiro, a figura alarga (8 por inteiro); a parte vertical acompanha.
  function escalaComparar(numWholes) { return Math.max(1, (numWholes * 8 + 3) * 1.05 / 15); }
  function frTxt(f) { return `${fmtTermo(f.num)}/${fmtTermo(f.den)}`; }
  function fracoesAcimaDoTeto() {
    const st = state.fracoes;
    if (st.mode !== 'comparar') return false;
    return st.bars.slice(0, st.compareCount).some(b => { const w = Math.max(1, Math.ceil(b.num / b.den - 1e-9)); return w > TETO_INTEIROS || w * b.den > TETO_PEDACOS; });
  }
  function avisoTetoFracoes() {
    return fracoesAcimaDoTeto() ? `Desenho barras de até ${TETO_PEDACOS} pedaços e até ${TETO_INTEIROS} inteiros (com mais, os pedaços ficam finos demais para ver). A comparação vale para as frações digitadas.` : '';
  }
  function gruposEquivalentes(barras) {
    const groups = [], used = new Array(barras.length).fill(false);
    for (let i = 0; i < barras.length; i++) {
      if (used[i]) continue;
      const grp = [i];
      for (let j = i + 1; j < barras.length; j++) if (!used[j] && saoEquivalentes(barras[i], barras[j])) { grp.push(j); used[j] = true; }
      if (grp.length > 1) { groups.push(grp); grp.forEach(idx => used[idx] = true); }
    }
    return groups;
  }
  function mensagemComparar(activeBars, groups) {
    const msg = document.getElementById('fracResultMsg');
    if (groups.length > 0) {
      const lines = groups.map(grp => `${grp.map(i => `${FRAC_LABELS[i]} (${frTxt(activeBars[i])})`).join(' = ')}`);
      msg.innerHTML = `✓ Equivalentes: ${lines.join('  •  ')}`;
      msg.style.background = 'rgba(62,207,142,0.18)'; msg.style.color = '#3ecf8e'; msg.style.border = '1px solid #3ecf8e';
    } else {
      msg.textContent = fracoesAcimaDoTeto() ? '✗ Nenhuma fração é equivalente a outra (conta exata: n1 × d2 é diferente de n2 × d1).' : `✗ Nenhuma fração é equivalente a outra — todas terminam em pontos diferentes da barra.`;
      // (equivalência conferida pela conta exata n1·d2 = n2·d1, não pela medida da barra)
      msg.style.background = 'rgba(224,72,62,0.18)'; msg.style.color = '#e0483e'; msg.style.border = '1px solid #e0483e';
    }
    document.getElementById('fracStatLines').innerHTML = activeBars.map((b, i) => `<div class="stat-line"><span class="lab" style="color:${gearColorCss(FRAC_COLORS[i], 1)};">Barra ${FRAC_LABELS[i]}</span><span class="num">${frTxt(b)}</span></div>`).join('');
    updateShapeNameBanner(groups.length > 0 ? `Equivalência encontrada entre ${groups.map(g => g.map(i => FRAC_LABELS[i]).join('=')).join(', ')}` : `Comparando ${activeBars.map(frTxt).join(', ')}`);
  }

  function exprString(fracs) {
    return fracs.map((f, i) => `${i === 0 ? '' : (f.sign >= 0 ? ' + ' : ' − ')}${frTxt(f)}`).join('');
  }

  // ---- Somar / Subtrair — walks through the exact 5-step path the teacher described ----
  // Draws one "numerator / line / denominator" stack and returns anchor points (numerator and
  // denominator world positions) so callers can hang arrows off the exact spot being referenced —
  // this is what lets an arrow point at "this fraction's denominator" instead of just floating
  // near the general area.
  // Texto escuro sobre fundo claro (amarelo, ciano, verde…), branco só sobre azul-marinho.
  function corTextoPara(bg) { return /^rgba\((22,58,114|10,28,58)/.test(bg) ? '#ffffff' : '#0a1c3a'; }
  function txtNum(v) { return typeof v === 'number' ? fmtTermo(v) : String(v); }
  function addFractionStack(group, x, y, num, den, bg, scale) {
    scale = scale || 1;
    if (den === 1 && typeof num === 'number') {
      // fração com denominador 1 é um inteiro: mostra só o número
      const intLbl = makeTextSprite(txtNum(num), { color: corTextoPara(bg), bg, fontSize: 62 * scale, bold: true, scale: 0.68 * scale });
      intLbl.position.set(x, y, 0.4);
      group.add(intLbl);
      return { num: new THREE.Vector3(x, y + 0.3 * scale, 0.4), den: new THREE.Vector3(x, y - 0.3 * scale, 0.4) };
    }
    const numLbl = makeTextSprite(txtNum(num), { color: corTextoPara(bg), bg, fontSize: 62 * scale, bold: true, scale: 0.68 * scale });
    numLbl.position.set(x, y + 0.62 * scale, 0.4);
    group.add(numLbl);
    const denLbl = makeTextSprite(txtNum(den), { color: corTextoPara(bg), bg, fontSize: 62 * scale, bold: true, scale: 0.68 * scale });
    denLbl.position.set(x, y - 0.62 * scale, 0.4);
    group.add(denLbl);
    const largura = Math.max(1.3 * scale, larguraRotuloMundo(txtNum(num), 62 * scale, 0.68 * scale), larguraRotuloMundo(txtNum(den), 62 * scale, 0.68 * scale));
    const lineBar = new THREE.Mesh(new THREE.BoxGeometry(largura, 0.05, 0.35), new THREE.MeshStandardMaterial({ color: 0xffffff }));
    lineBar.position.set(x, y, 0.2);
    group.add(lineBar);
    return { num: new THREE.Vector3(x, y + 0.62 * scale, 0.4), den: new THREE.Vector3(x, y - 0.62 * scale, 0.4) };
  }

  function addOpSymbol(group, x, y, sym, color, bg) {
    const s = makeTextSprite(sym, { color: color || '#ffffff', bg: bg || 'rgba(22,58,114,0.9)', fontSize: 52, bold: true, scale: 0.56 });
    s.position.set(x, y, 0.5);
    group.add(s);
  }

  // A small arched arrow from one anchor point down to another, with an optional label riding
  // the midpoint — this is the visual thread that ties a specific numerator or denominator to
  // the calculation done with it, instead of leaving the connection to be inferred. The tip is
  // pulled back a bit short of the raw target point so the arrowhead reads as "arriving at" the
  // label instead of piercing into its background box.
  function addCurvedArrow(group, from, to, label) {
    const dipY = Math.min(from.y, to.y) - 0.55;
    const mid = new THREE.Vector3((from.x + to.x) / 2, dipY, (from.z + to.z) / 2 + 0.1);
    const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
    const points = curve.getPoints(24);
    const rawDir = new THREE.Vector3().subVectors(points[points.length - 1], points[points.length - 2]).normalize();
    const tip = new THREE.Vector3().copy(to).addScaledVector(rawDir, -0.26);
    points[points.length - 1] = tip;
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    group.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x3ecf8e })));
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.34, 8), new THREE.MeshStandardMaterial({ color: 0x3ecf8e }));
    cone.position.copy(tip);
    cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), rawDir);
    group.add(cone);
    if (label) {
      const lbl = makeTextSprite(label, { color: '#0a1c3a', bg: 'rgba(255,217,61,0.95)', fontSize: 38, bold: true, scale: 0.38 });
      lbl.position.set((from.x + to.x) / 2, dipY + 0.34, (from.z + to.z) / 2 + 0.25);
      group.add(lbl);
    }
  }

  function buildSomarSubtrairDisplay(group, st) {
    const { fracs, dens, M, ks, ns, combinedNum } = contaSomar(st);
    const n = fracs.length;
    const g = gcd(Math.abs(combinedNum), M);
    const simpNum = combinedNum / g, simpDen = M / g;
    const exprTxt = exprString(fracs);
    const stepIdx = st.stepIndex;

    const stepTitles = [
      'Passo 1 — Encontre o MMC dos denominadores',
      'Passo 2 — Divida o MMC por cada denominador',
      'Passo 3 — Multiplique cada numerador pelo resultado',
      'Passo 4 — Some ou subtraia (mesmo denominador)',
      'Passo 5 — Resultado final',
    ];

    const cellW = layoutSomar(st).cellW; // 2,35, ou mais com números longos
    const colors = fracs.map((f, i) => gearColorCss(FRAC_COLORS[i], 0.92));
    const BLOCK_H = 7.2; // vertical gap between one step's title and the next step's title —
    // generous enough that even Step 3 (the tallest, with its extra "frações equivalentes" row)
    // never runs into the block below it.

    // Lays out `n` fraction stacks in a row, joined by each fraction's own sign, and returns
    // their anchor points — reused across every step, just with different numerator/denominator
    // values and a different row height depending on which step is being drawn.
    function layoutRow(y, nums, dens_, scale, xShift) {
      xShift = xShift || 0;
      const totalW = n * cellW;
      const startX = -totalW / 2 + cellW / 2 + xShift;
      const anchors = [];
      for (let i = 0; i < n; i++) {
        const x = startX + i * cellW;
        if (i > 0) addOpSymbol(group, x - cellW / 2, y, fracs[i].sign >= 0 ? '+' : '−');
        anchors.push(addFractionStack(group, x, y, nums[i], dens_[i], colors[i], scale));
      }
      return { anchors, rightEdge: startX + (n - 1) * cellW + cellW / 2 };
    }

    // Renders ONE step's content block anchored at `topY` — called once per already-reached
    // step, each at its own progressively-lower topY, so the whole worked solution builds up
    // top-to-bottom as the teacher advances instead of replacing itself each time.
    function renderStepBlock(stepNum, topY) {
      const titleLbl = makeTextSprite(stepTitles[stepNum], { color: '#ffd93d', bg: 'rgba(10,28,58,0.92)', fontSize: 40, bold: true, scale: 0.54 });
      titleLbl.position.set(0, topY, 0.5);
      group.add(titleLbl);
      const rowY = topY - 1.5;

      if (stepNum === 0) {
        const { anchors, rightEdge } = layoutRow(rowY, fracs.map(f => f.num), dens, 1, -1.4);
        addOpSymbol(group, rightEdge + 0.55, rowY, '=');
        const mmcTagPos = new THREE.Vector3(rightEdge + 2.6, rowY, 0.4);
        const mmcTag = makeTextSprite('MMC', { color: '#3a2900', bg: 'rgba(255,217,61,0.95)', fontSize: 52, bold: true, scale: 0.62 });
        mmcTag.position.copy(mmcTagPos);
        group.add(mmcTag);
        // A short connector from "=" to the pulled-out MMC tag makes the jump from the equation
        // to the standalone tag read as one continuous thought rather than two unrelated labels.
        addCurvedArrow(group, new THREE.Vector3(rightEdge + 0.85, rowY, 0.4), new THREE.Vector3(rightEdge + 1.75, rowY, 0.4));

        const boxY = rowY - 2.1;
        const mmcBox = makeTextSprite(`MMC(${dens.map(fmtTermo).join(', ')}) = ${fmtTermo(M)}`, { color: '#3a2900', bg: 'rgba(255,217,61,0.97)', fontSize: 58, bold: true, scale: 0.7 });
        mmcBox.position.set(0, boxY, 0.5);
        group.add(mmcBox);
        anchors.forEach(a => addCurvedArrow(group, a.den, new THREE.Vector3(0, boxY + 0.5, 0.3)));
        // ...and the calculated box below arches back UP to that same MMC tag, closing the loop:
        // "this placeholder" ties to "this specific answer" from two directions at once.
        addCurvedArrow(group, new THREE.Vector3(0.9, boxY + 0.3, 0.3), mmcTagPos);
      } else if (stepNum === 1) {
        const { anchors, rightEdge } = layoutRow(rowY, fracs.map(f => f.num), dens, 1, -1.4);
        addOpSymbol(group, rightEdge + 0.55, rowY, '=');
        addFractionStack(group, rightEdge + 1.5, rowY, '?', M, 'rgba(22,58,114,0.92)');

        const boxY = rowY - 2.15;
        anchors.forEach((a, i) => {
          const boxX = -(n * cellW) / 2 + cellW / 2 + i * cellW - 1.4;
          const box = makeTextSprite(`${fmtTermo(M)} ÷ ${fmtTermo(dens[i])} = ${fmtTermo(ks[i])}`, { color: '#ffffff', bg: 'rgba(22,58,114,0.95)', fontSize: 44, bold: true, scale: 0.52 });
          box.position.set(boxX, boxY, 0.5);
          group.add(box);
          addCurvedArrow(group, a.den, new THREE.Vector3(boxX, boxY + 0.4, 0.3), `×${fmtTermo(ks[i])}`);
        });
      } else if (stepNum === 2) {
        const { anchors, rightEdge } = layoutRow(rowY, fracs.map(f => f.num), dens, 1, -1.4);
        addOpSymbol(group, rightEdge + 0.55, rowY, '=');
        addFractionStack(group, rightEdge + 1.5, rowY, '?', M, 'rgba(22,58,114,0.92)');

        const boxY = rowY - 2.15;
        anchors.forEach((a, i) => {
          const boxX = -(n * cellW) / 2 + cellW / 2 + i * cellW - 1.4;
          const box = makeTextSprite(`${fmtTermo(fracs[i].num)} × ${fmtTermo(ks[i])} = ${fmtTermo(ns[i])}`, { color: '#ffffff', bg: 'rgba(22,58,114,0.95)', fontSize: 44, bold: true, scale: 0.52 });
          box.position.set(boxX, boxY, 0.5);
          group.add(box);
          addCurvedArrow(group, a.num, new THREE.Vector3(boxX, boxY + 0.4, 0.3), `×${fmtTermo(ks[i])}`);
        });

        const equivY = boxY - 1.7;
        const equivLbl = makeTextSprite('Frações equivalentes:', { color: '#ffd93d', bg: 'rgba(10,28,58,0.85)', fontSize: 34, bold: true, scale: 0.4 });
        equivLbl.position.set(0, equivY + 0.75, 0.5);
        group.add(equivLbl);
        layoutRow(equivY, ns, ns.map(() => M), 0.82);
      } else if (stepNum === 3) {
        const { anchors, rightEdge } = layoutRow(rowY, ns, ns.map(() => M), 1, -1.4);
        addOpSymbol(group, rightEdge + 0.55, rowY, '=');
        addFractionStack(group, rightEdge + 1.5, rowY, combinedNum, M, 'rgba(255,217,61,0.95)');

        const boxY = rowY - 2.1;
        const combExpr = ns.map((num, i) => `${i === 0 ? '' : (fracs[i].sign >= 0 ? '+' : '−')}${fmtTermo(num)}`).join('');
        const box = makeTextSprite(`${combExpr}  =  ${txtNum(combinedNum)}`, { color: '#3a2900', bg: 'rgba(255,217,61,0.97)', fontSize: 52, bold: true, scale: 0.64 });
        box.position.set(0, boxY, 0.5);
        group.add(box);
        anchors.forEach(a => addCurvedArrow(group, a.num, new THREE.Vector3(0, boxY + 0.5, 0.3)));
      } else {
        const w1 = Math.max(larguraRotuloMundo(txtNum(combinedNum), 77.5, 0.85), larguraRotuloMundo(txtNum(M), 77.5, 0.85));
        const w2 = Math.max(larguraRotuloMundo(txtNum(simpNum), 77.5, 0.85), larguraRotuloMundo(txtNum(simpDen), 77.5, 0.85));
        addFractionStack(group, simpDen !== M ? -Math.max(1.6, w1 / 2 + 0.55) : 0, rowY, combinedNum, M, 'rgba(255,217,61,0.97)', 1.25);
        if (simpDen !== M) {
          addOpSymbol(group, 0.1, rowY, '=', '#0a1c3a', 'transparent');
          addFractionStack(group, Math.max(1.9, w2 / 2 + 0.75), rowY, simpNum, simpDen, 'rgba(62,207,142,0.95)', 1.25);
        }
      }
    }

    for (let s = 0; s <= stepIdx; s++) {
      renderStepBlock(s, 3.1 - s * BLOCK_H);
    }

    document.getElementById('fracStepIndicator').textContent = `Passo ${stepIdx + 1} de 5`;
    document.getElementById('fracStatLines').innerHTML = fracs.map((f, i) => `<div class="stat-line"><span class="lab" style="color:${gearColorCss(FRAC_COLORS[i], 1)};">Fração ${FRAC_LABELS[i]}</span><span class="num">${i === 0 ? '' : (f.sign >= 0 ? '+ ' : '− ')}${frTxt(f)}</span></div>`).join('');
    const msg = document.getElementById('fracResultMsg');
    const brutoTxt = `${fmtTermo(combinedNum)}/${fmtTermo(M)}`;
    const simpTxt = fracaoBR(combinedNum, M);
    msg.textContent = `${exprTxt}  =  ${brutoTxt}${simpTxt !== brutoTxt ? `  =  ${simpTxt}` : ''}`;
    msg.style.background = 'rgba(255,217,61,0.16)'; msg.style.color = '#ffd93d'; msg.style.border = '1px solid #ffd93d';
    updateShapeNameBanner(`${exprTxt}  =  ${simpTxt}`);
  }

  // ---- Multiplicar — numerator×numerator and denominator×denominator, with arrow chains ----
  function buildMultiplicarDisplay(group, st) {
    const fracs = st.opFracs.slice(0, st.opCount);
    const n = fracs.length;
    const resultNum = fracs.reduce((a, f) => a * f.num, 1);
    const resultDen = fracs.reduce((a, f) => a * f.den, 1);
    
    const lay = layoutMultiplicar(st);
    const cellW = lay.cellW; // 2,5, ou mais com números longos
    const totalW = (n + 1) * cellW;
    const startX = -totalW / 2 + cellW / 2;
    const numY = 1.0, denY = -1.0;

    const positions = [];
    fracs.forEach((f, i) => {
      const x = startX + i * cellW;
      positions.push(x);
      const numLbl = makeTextSprite(fmtTermo(f.num), { color: '#0a1c3a', bg: gearColorCss(FRAC_COLORS[i], 0.92), fontSize: 58, bold: true, scale: 0.66 });
      numLbl.position.set(x, numY, 0.4);
      group.add(numLbl);
      const denLbl = makeTextSprite(fmtTermo(f.den), { color: '#0a1c3a', bg: gearColorCss(FRAC_COLORS[i], 0.92), fontSize: 58, bold: true, scale: 0.66 });
      denLbl.position.set(x, denY, 0.4);
      group.add(denLbl);
      const lineBar = new THREE.Mesh(new THREE.BoxGeometry(Math.max(1.35, lay.colW), 0.05, 0.4), new THREE.MeshStandardMaterial({ color: 0xffffff }));
      lineBar.position.set(x, 0, 0.2);
      group.add(lineBar);
    });
    const resultX = startX + n * cellW;
    const resNumLbl = makeTextSprite(fmtTermo(resultNum), { color: '#3a2900', bg: 'rgba(255,217,61,0.97)', fontSize: 60, bold: true, scale: 0.7 });
    resNumLbl.position.set(resultX, numY, 0.4);
    group.add(resNumLbl);
    const resDenLbl = makeTextSprite(fmtTermo(resultDen), { color: '#3a2900', bg: 'rgba(255,217,61,0.97)', fontSize: 60, bold: true, scale: 0.7 });
    resDenLbl.position.set(resultX, denY, 0.4);
    group.add(resDenLbl);
    const resLineBar = new THREE.Mesh(new THREE.BoxGeometry(Math.max(1.35, lay.colW), 0.05, 0.4), new THREE.MeshStandardMaterial({ color: 0xffd93d }));
    resLineBar.position.set(resultX, 0, 0.2);
    group.add(resLineBar);

    for (let i = 0; i < n - 1; i++) {
      const sym = makeTextSprite('×', { color: '#ffd93d', bg: 'rgba(22,58,114,0.88)', fontSize: 48, bold: true, scale: 0.52 });
      sym.position.set((positions[i] + positions[i + 1]) / 2, 0, 0.5);
      group.add(sym);
    }
    const eqSym = makeTextSprite('=', { color: '#ffffff', bg: 'rgba(22,58,114,0.88)', fontSize: 48, bold: true, scale: 0.52 });
    eqSym.position.set((positions[n - 1] + resultX) / 2, 0, 0.5);
    group.add(eqSym);

    // A little arched arrow chain connecting numerator→numerator→…→result (and mirrored below
    // for denominators), so the "multiply straight across" rule is something you can literally
    // trace with your eyes, not just read as a formula.
    function addArrowChain(y, arcSign) {
      for (let i = 0; i < n; i++) {
        const fromX = positions[i];
        const toX = i < n - 1 ? positions[i + 1] : resultX;
        const curve = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(fromX, y + arcSign * 0.38, 0.38),
          new THREE.Vector3((fromX + toX) / 2, y + arcSign * 1.15, 0.38),
          new THREE.Vector3(toX, y + arcSign * 0.38, 0.38)
        );
        const points = curve.getPoints(16);
        const geo = new THREE.BufferGeometry().setFromPoints(points);
        group.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x3ecf8e })));
        const dir = new THREE.Vector3().subVectors(points[points.length - 1], points[points.length - 2]).normalize();
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 8), new THREE.MeshStandardMaterial({ color: 0x3ecf8e }));
        cone.position.copy(points[points.length - 1]);
        cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        group.add(cone);
      }
    }
    addArrowChain(numY, 1);
    addArrowChain(denY, -1);

    const exprTxt = fracs.map(frTxt).join(' × ');
    document.getElementById('fracStatLines').innerHTML = fracs.map((f, i) => `<div class="stat-line"><span class="lab" style="color:${gearColorCss(FRAC_COLORS[i], 1)};">Fração ${FRAC_LABELS[i]}</span><span class="num">${frTxt(f)}</span></div>`).join('');
    const msg = document.getElementById('fracResultMsg');
    const simpMul = fracaoBR(resultNum, resultDen);
    const brutoMul = `${fmtTermo(resultNum)}/${fmtTermo(resultDen)}`;
    msg.textContent = `${exprTxt}  =  ${brutoMul}${simpMul !== brutoMul ? `  =  ${simpMul}` : ''}`;
    msg.style.background = 'rgba(255,217,61,0.16)'; msg.style.color = '#ffd93d'; msg.style.border = '1px solid #ffd93d';
    updateShapeNameBanner(`${exprTxt}  =  ${simpMul}`);
  }

  // Fase 4b: as contas com frações usam inteiros exatos; se algum resultado passar do maior inteiro
  // exato do computador (9.007.199.254.740.991), o laboratório avisa em vez de mostrar conta errada.
  function contaSomar(st) {
    const fracs = st.opFracs.slice(0, st.opCount);
    const dens = fracs.map(f => f.den);
    const M = dens.reduce((a, b) => lcm(a, b));
    const ks = dens.map(d => M / d);
    const ns = fracs.map((f, i) => f.num * ks[i]);
    const combinedNum = ns.reduce((acc, num, i) => (i === 0 ? num : acc + fracs[i].sign * num), 0);
    const soma = ns.reduce((a, b) => a + b, 0);
    return { fracs, dens, M, ks, ns, combinedNum, segura: [M, soma].concat(ns).every(Number.isSafeInteger) };
  }
  function contaFracoesSegura(st) {
    if (st.opOperation === 'multiplicar') {
      const fr = st.opFracs.slice(0, st.opCount);
      return Number.isSafeInteger(fr.reduce((a, f) => a * f.num, 1)) && Number.isSafeInteger(fr.reduce((a, f) => a * f.den, 1));
    }
    if (st.opOperation === 'dividir') {
      const a = st.opFracs[0], b = st.opFracs[1];
      return Number.isSafeInteger(a.num * b.den) && Number.isSafeInteger(a.den * b.num);
    }
    return contaSomar(st).segura;
  }
  const LINHAS_CONTA_GRANDE = ['Conta grande demais para o computador', 'Um resultado passa de 9.007.199.254.740.991, o maior inteiro', 'que o computador guarda com exatidão: use números menores.'];
  // Largura das colunas: números longos ganham espaço (os rótulos não se encostam).
  function layoutSomar(st) {
    const c = contaSomar(st);
    let w = 0;
    c.fracs.forEach((f, i) => {
      w = Math.max(w, larguraRotuloMundo(`${fmtTermo(c.M)} ÷ ${fmtTermo(f.den)} = ${fmtTermo(c.ks[i])}`, 44, 0.52),
        larguraRotuloMundo(`${fmtTermo(f.num)} × ${fmtTermo(c.ks[i])} = ${fmtTermo(c.ns[i])}`, 44, 0.52),
        larguraRotuloMundo(fmtTermo(c.ns[i]), 62, 0.68) + 0.9, larguraRotuloMundo(fmtTermo(c.M), 62, 0.68) + 0.9,
        larguraRotuloMundo(fmtTermo(f.num), 62, 0.68) + 0.9, larguraRotuloMundo(fmtTermo(f.den), 62, 0.68) + 0.9);
    });
    const cellW = Math.max(2.35, w + 0.35);
    const n = c.fracs.length;
    const extraM = Math.max(0, larguraRotuloMundo(fmtTermo(c.M), 62, 0.68) - 1.3);
    const caixaMmc = larguraRotuloMundo(`MMC(${c.dens.map(fmtTermo).join(', ')}) = ${fmtTermo(c.M)}`, 58, 0.7);
    return { cellW, widthSpan: Math.max(n * cellW + 5.5 + extraM, caixaMmc + 2) };
  }
  function layoutMultiplicar(st) {
    const fr = st.opFracs.slice(0, st.opCount);
    const rn = fr.reduce((a, f) => a * f.num, 1), rd = fr.reduce((a, f) => a * f.den, 1);
    let w = Math.max(larguraRotuloMundo(fmtTermo(rn), 60, 0.7), larguraRotuloMundo(fmtTermo(rd), 60, 0.7));
    fr.forEach(f => { w = Math.max(w, larguraRotuloMundo(fmtTermo(f.num), 58, 0.66), larguraRotuloMundo(fmtTermo(f.den), 58, 0.66)); });
    return { cellW: Math.max(2.5, w + 1.0), colW: w };
  }

  function buildOperacoesDisplay(group, st) {
    if (!contaFracoesSegura(st)) {
      avisoNaCena(group, LINHAS_CONTA_GRANDE, 'frente');
      if (st.precisaEnquadrarAviso) { st.precisaEnquadrarAviso = false; enquadrarAvisoNaCena(LINHAS_CONTA_GRANDE, 'frente'); }
      const msg = document.getElementById('fracResultMsg');
      msg.textContent = `⚠ ${LINHAS_CONTA_GRANDE[1]} ${LINHAS_CONTA_GRANDE[2]}`;
      msg.style.background = 'rgba(224,72,62,0.18)'; msg.style.color = '#ff7a70'; msg.style.border = '1px solid #e0483e';
      const fr = st.opOperation === 'dividir' ? st.opFracs.slice(0, 2) : st.opFracs.slice(0, st.opCount);
      document.getElementById('fracStatLines').innerHTML = fr.map((f, i) => `<div class="stat-line"><span class="lab" style="color:${gearColorCss(FRAC_COLORS[i], 1)};">Fração ${FRAC_LABELS[i]}</span><span class="num">${frTxt(f)}</span></div>`).join('');
      updateShapeNameBanner('Conta grande demais para o computador');
      return;
    }
    if (st.opOperation === 'multiplicar') buildMultiplicarDisplay(group, st);
    else if (st.opOperation === 'dividir') buildDividirDisplay(group, st);
    else buildSomarSubtrairDisplay(group, st);
  }

  const DIV_SRC_A = { x: -2.6, y: 3.1 }, DIV_SRC_B = { x: 2.6, y: 3.1 };
  const DIV_TGT_A = { x: -2.3, y: -1.0 }, DIV_TGT_B = { x: 0.9, y: -1.0 };
  const DIV_SNAP_DIST = 1.5; // how close a drop needs to land to count as "placed"

  // "Repita a primeira e multiplique pelo inverso da segunda" — the teacher drags Fraction A
  // down unchanged, and drags Fraction B down too, but B visually flips (numerator and
  // denominator swap places) progressively as it travels, landing fully inverted once it
  // reaches its slot. Both stacks are real draggable objects with persistent mesh references
  // (see `divRefs`) so the drag itself stays smooth — only a full rebuild() on drop or on value
  // change actually reconstructs the scene.
  function buildDividirDisplay(group, st) {
    const barA = st.opFracs[0], barB = st.opFracs[1];
    const d = st.divisao;
    const colorA = gearColorCss(FRAC_COLORS[0], 0.92), colorB = gearColorCss(FRAC_COLORS[1], 0.92);

    const titleLbl = makeTextSprite('Arraste: repita a 1ª fração e inverta a 2ª', { color: '#ffd93d', bg: 'rgba(10,28,58,0.92)', fontSize: 36, bold: true, scale: 0.48 });
    titleLbl.position.set(0, 4.6, 0.5);
    group.add(titleLbl);

    addOpSymbol(group, 0, DIV_SRC_A.y, '÷');

    // Faint outline "slots" showing where each fraction needs to land — drawn first so the
    // dragged stacks always render on top of them.
    function addSlot(x, y) {
      const outline = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.7, 0.05), new THREE.MeshStandardMaterial({ color: 0x3a5a9a, transparent: true, opacity: 0.28 }));
      outline.position.set(x, y, 0.05);
      group.add(outline);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(outline.geometry), new THREE.LineBasicMaterial({ color: 0x6c8fd6 }));
      edges.position.copy(outline.position);
      group.add(edges);
    }
    if (!d.aPlaced) addSlot(DIV_TGT_A.x, DIV_TGT_A.y);
    if (!d.bPlaced) addSlot(DIV_TGT_B.x, DIV_TGT_B.y);

    const aX = d.aPlaced ? DIV_TGT_A.x : DIV_SRC_A.x;
    const aY = d.aPlaced ? DIV_TGT_A.y : DIV_SRC_A.y;
    const bX = d.aPlaced && d.bPlaced ? DIV_TGT_B.x : DIV_SRC_B.x; // B only shifts into its final
    // resting spot once it's actually been placed — otherwise it waits at its source
    const bY = d.bPlaced ? DIV_TGT_B.y : DIV_SRC_B.y;
    const bFlip = d.bPlaced ? 1 : 0;

    function drawDivStack(x, y, num, den, bg, flip, tag) {
      const numY = y + 0.62 * (1 - 2 * flip);
      const denY = y - 0.62 * (1 - 2 * flip);
      const numLbl = makeTextSprite(fmtTermo(num), { color: corTextoPara(bg), bg, fontSize: 62, bold: true, scale: 0.68 });
      numLbl.position.set(x, numY, 0.4);
      group.add(numLbl);
      const denLbl = makeTextSprite(fmtTermo(den), { color: corTextoPara(bg), bg, fontSize: 62, bold: true, scale: 0.68 });
      denLbl.position.set(x, denY, 0.4);
      group.add(denLbl);
      const lineBar = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.05, 0.35), new THREE.MeshStandardMaterial({ color: 0xffffff }));
      lineBar.position.set(x, y, 0.2);
      group.add(lineBar);
      const hit = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.9, 0.5), new THREE.MeshBasicMaterial({ visible: false }));
      hit.position.set(x, y, 0.3);
      hit.userData.isDivFrac = tag;
      group.add(hit);
      vertexMeshes.push(hit);
      return { numLbl, denLbl, lineBar, hit };
    }

    const aStack = drawDivStack(aX, aY, barA.num, barA.den, colorA, 0, 'A');
    const bStack = drawDivStack(bX, bY, barB.num, barB.den, colorB, d.aPlaced ? d.bFlip : bFlip, 'B');
    divRefs = { aStack, bStack };

    if (resultadoDivisao(barA, barB).erro) {
      // Dividir por 0/qualquer coisa = dividir por zero: o zero não tem inverso.
      mostrarDivisaoPorZero();
    } else if (d.aPlaced && d.bPlaced) {
      addOpSymbol(group, (DIV_TGT_A.x + DIV_TGT_B.x) / 2, DIV_TGT_A.y, '×');
      const res = resultadoDivisao(barA, barB);
      const resNum = res.num, resDen = res.den;
      const g = gcd(Math.abs(resNum), Math.abs(resDen));
      const simpNum = resNum / g, simpDen = resDen / g;
      const simpDiv = res.texto;
      const eqX = DIV_TGT_B.x + 1.7;
      addOpSymbol(group, eqX, DIV_TGT_A.y, '=');
      addFractionStack(group, eqX + 1.4, DIV_TGT_A.y, simpNum, simpDen, 'rgba(255,217,61,0.97)', 1.15);

      const msg = document.getElementById('fracResultMsg');
      const brutoDiv = `${fmtTermo(resNum)}/${fmtTermo(resDen)}`;
      msg.textContent = `${frTxt(barA)} ÷ ${frTxt(barB)}  =  ${frTxt(barA)} × ${fmtTermo(barB.den)}/${fmtTermo(barB.num)}  =  ${brutoDiv}${simpDiv !== brutoDiv ? `  =  ${simpDiv}` : ''}`;
      msg.style.background = 'rgba(255,217,61,0.16)'; msg.style.color = '#ffd93d'; msg.style.border = '1px solid #ffd93d';
      updateShapeNameBanner(`${frTxt(barA)} ÷ ${frTxt(barB)} = ${simpDiv}`);
    } else {
      const msg = document.getElementById('fracResultMsg');
      msg.textContent = d.aPlaced
        ? 'Agora arraste a Fração B para o segundo espaço — repare que ela vai invertendo enquanto você arrasta.'
        : 'Arraste a Fração A para o primeiro espaço (ela mantém o mesmo valor).';
      msg.style.background = 'rgba(255,217,61,0.12)'; msg.style.color = '#ffd93d'; msg.style.border = '1px dashed #ffd93d';
      updateShapeNameBanner(`${frTxt(barA)} ÷ ${frTxt(barB)} = ?`);
    }
    document.getElementById('fracStatLines').innerHTML = `<div class="stat-line"><span class="lab" style="color:${gearColorCss(FRAC_COLORS[0], 1)};">Fração A</span><span class="num">${frTxt(barA)}</span></div><div class="stat-line"><span class="lab" style="color:${gearColorCss(FRAC_COLORS[1], 1)};">Fração B</span><span class="num">${frTxt(barB)}</span></div>`;
  }

  function mostrarDivisaoPorZero() {
    const barB = state.fracoes.opFracs[1];
    const msg = document.getElementById('fracResultMsg');
    msg.textContent = `Não dá para dividir por ${frTxt(barB)}: essa fração vale 0, e não existe divisão por zero (o 0 não tem inverso — virar ${frTxt(barB)} de cabeça para baixo daria ${fmtTermo(barB.den)}/0, que não é um número). Troque o numerador da Fração B.`;
    msg.style.background = 'rgba(224,72,62,0.18)'; msg.style.color = '#ff7a70'; msg.style.border = '1px solid #e0483e';
    updateShapeNameBanner('Não existe divisão por zero');
  }

  function renderFracBarsInputs() {
    const st = state.fracoes;
    const isOperar = st.mode === 'operar';
    const isDividir = isOperar && st.opOperation === 'dividir';
    const n = isDividir ? 2 : (isOperar ? st.opCount : st.compareCount); // division is always
    // exactly two fractions — "keep-change-flip" doesn't generalize past a pair — so the count
    // selector is hidden and overridden here regardless of whatever was last chosen.
    document.getElementById('fracOpCountGroup').classList.toggle('hidden', !isOperar || isDividir);
    const source = isOperar ? st.opFracs : st.bars;
    const showSign = isOperar && st.opOperation === 'somar';
    const container = document.getElementById('fracBarsInputs');
    container.innerHTML = FRAC_LABELS.slice(0, n).map((lab, i) => `
      <div style="margin-bottom:12px; padding-bottom:12px; border-bottom:1px solid var(--line);">
        <div class="row-label" style="font-weight:800; color:${gearColorCss(FRAC_COLORS[i], 1)};">Fração ${lab}</div>
        <div style="display:flex; gap:8px; align-items:flex-end; margin-top:6px;">
          ${showSign && i > 0 ? `
          <div style="flex:0 0 44px;">
            <div style="font-size:11px; color:var(--ink-soft); margin-bottom:3px;">Sinal</div>
            <button class="ctrl-btn frac-sign-btn" data-index="${i}" aria-label="Trocar o sinal da Fração ${lab} (agora ${source[i].sign >= 0 ? 'mais' : 'menos'})" style="width:100%; padding:8px 0; font-size:18px; font-weight:800;">${source[i].sign >= 0 ? '+' : '−'}</button>
          </div>` : ''}
          <div style="flex:1;">
            <label for="fracNum${i}" style="display:block; font-size:11px; color:var(--ink-soft); margin-bottom:3px;">Numerador</label>
            <input type="text" id="fracNum${i}" inputmode="numeric" autocomplete="off" class="frac-num-input" data-index="${i}" value="${fmtTermo(source[i].num)}" style="width:100%; padding:8px; border-radius:8px; border:1px solid var(--line); background:rgba(255,255,255,0.06); color:var(--cream); font-family:'Manrope',sans-serif;">
          </div>
          <div style="font-size:24px; color:var(--ink-soft); padding-bottom:6px;">/</div>
          <div style="flex:1;">
            <label for="fracDen${i}" style="display:block; font-size:11px; color:var(--ink-soft); margin-bottom:3px;">Denominador</label>
            <input type="text" id="fracDen${i}" inputmode="numeric" autocomplete="off" class="frac-den-input" data-index="${i}" value="${fmtTermo(source[i].den)}" style="width:100%; padding:8px; border-radius:8px; border:1px solid var(--line); background:rgba(255,255,255,0.06); color:var(--cream); font-family:'Manrope',sans-serif;">
          </div>
        </div>
      </div>
    `).join('') + '<div class="aviso" id="fracAviso" aria-live="polite"></div>';
    function afterChange() {
      if (isOperar) state.fracoes.stepIndex = 0; // a changed value invalidates whatever step was
      // being shown, so restart the walkthrough from "find the MMC" rather than showing a step
      // computed against numbers that no longer match what's on screen.
      if (isDividir) resetDivisao(); // a changed fraction invalidates whatever was already
      // dragged into place — restart the keep-change-flip demo from scratch.
      if (state.tab === 'fracoes') resetFracoesCamera(); // an improper fraction, or adding more
      // terms, can widen or heighten the scene beyond what the camera was framed for.
      rebuild();
    }
    // Fase 4b: qualquer natural (o denominador, a partir de 1); valor que não serve fica marcado e a
    // figura continua com o último valor válido.
    const caixas = Array.from(container.querySelectorAll('.frac-num-input')).concat(Array.from(container.querySelectorAll('.frac-den-input')));
    const avisar = () => mostrarAvisos(document.getElementById('fracAviso'), caixas, avisoTetoFracoes());
    caixas.forEach(inp => {
      const ehNum = inp.classList.contains('frac-num-input');
      inp.addEventListener('change', () => {
        const idx = parseInt(inp.dataset.index, 10);
        const r = validarTermoFracao(inp.value, ehNum ? 'numerador' : 'denominador', showSign);
        marcar(inp, r.erro || '');
        if (!r.erro) {
          inp.value = fmtTermo(r.v);
          if (ehNum) source[idx].num = r.v; else source[idx].den = r.v;
          afterChange();
        }
        avisar();
      });
    });
    avisar();
    container.querySelectorAll('.frac-sign-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index, 10);
        source[idx].sign = source[idx].sign >= 0 ? -1 : 1;
        btn.textContent = source[idx].sign >= 0 ? '+' : '−';
        btn.setAttribute('aria-label', `Trocar o sinal da Fração ${FRAC_LABELS[idx]} (agora ${source[idx].sign >= 0 ? 'mais' : 'menos'})`);
        afterChange();
      });
    });
  }

  document.querySelectorAll('.frac-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.frac-mode-btn').forEach(b => b.classList.toggle('active', b === btn));
      state.fracoes.mode = btn.dataset.mode;
      atualizarDica();
      const isOperar = btn.dataset.mode === 'operar';
      document.getElementById('fracCountGroup').classList.toggle('hidden', isOperar);
      document.getElementById('fracOpGroup').classList.toggle('hidden', !isOperar);
      document.getElementById('fracOpCountGroup').classList.toggle('hidden', !isOperar);
      document.getElementById('fracStepGroup').classList.toggle('hidden', !isOperar || state.fracoes.opOperation !== 'somar');
      state.fracoes.stepIndex = 0;
      renderFracBarsInputs();
      if (state.tab === 'fracoes') resetFracoesCamera();
      rebuild();
    });
  });
  document.querySelectorAll('.frac-count-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.frac-count-btn').forEach(b => b.classList.toggle('active', b === btn));
      state.fracoes.compareCount = parseInt(btn.dataset.count, 10);
      renderFracBarsInputs();
      if (state.tab === 'fracoes') resetFracoesCamera();
      rebuild();
    });
  });
  document.querySelector('.frac-count-btn[data-count="2"]').classList.add('active');

  document.querySelectorAll('.frac-op-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.frac-op-btn').forEach(b => b.classList.toggle('active', b === btn));
      state.fracoes.opOperation = btn.dataset.op;
      atualizarDica();
      state.fracoes.stepIndex = 0;
      resetDivisao();
      document.getElementById('fracStepGroup').classList.toggle('hidden', btn.dataset.op !== 'somar');
      renderFracBarsInputs(); // multiplicar/dividir hide the sign selector; somar shows it
      if (state.tab === 'fracoes') resetFracoesCamera();
      rebuild();
    });
  });
  document.querySelectorAll('.frac-opcount-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.frac-opcount-btn').forEach(b => b.classList.toggle('active', b === btn));
      state.fracoes.opCount = parseInt(btn.dataset.count, 10);
      state.fracoes.stepIndex = 0;
      renderFracBarsInputs();
      if (state.tab === 'fracoes') resetFracoesCamera();
      rebuild();
    });
  });
  document.querySelector('.frac-opcount-btn[data-count="2"]').classList.add('active');

  document.getElementById('fracStepBackBtn').addEventListener('click', () => {
    state.fracoes.stepIndex = Math.max(0, state.fracoes.stepIndex - 1);
    if (state.tab === 'fracoes') resetFracoesCamera();
    rebuild();
  });
  document.getElementById('fracStepNextBtn').addEventListener('click', () => {
    state.fracoes.stepIndex = Math.min(4, state.fracoes.stepIndex + 1);
    if (state.tab === 'fracoes') resetFracoesCamera();
    rebuild();
  });

  renderFracBarsInputs();

  // ================= Descontos e Juros Simples =================
  state.dinheiro = {
    mode: 'desconto',
    desconto: { preco: 200, count: 1, percentuais: [10, 15, 20] },
    juros: { capital: 1000, taxa: 2, tempo: 6 },
  };
  const MONEY_COLORS = { base: 0x4fc3f7, cut: 0xe0483e, kept: 0x3ecf8e, juros: 0xffc72c };
  function fmtMoney(v) { return Lab.moeda(v); } // "R$ 1.000,00"
  // Aceita "2,5", "2.5", "1.000,50" e "R$ 200".
  function lerDecimal(txt) {
    let s = String(txt == null ? '' : txt).trim().replace(/^R\$\s*/i, '').replace(/\s+/g, '').replace(/%$/, '');
    if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
    else s = s.replace(',', '.');
    if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
    return parseFloat(s);
  }

  function resetDinheiroCamera() {
    const st = state.dinheiro;
    if (st.mode === 'desconto') {
      const rows = st.desconto.count + 1; // original row + one row per discount
      const targetY = 3.4 - (rows - 1) * 1.35 / 2;
      const heightSpan = rows * 1.6 + 3;
      const dist = Math.max(heightSpan * 1.05, 13);
      posicionarCamera(0, targetY + dist * 0.2, dist * 0.98, 0, targetY, 0);
    } else {
      const widthSpan = periodosJuros(st.juros.tempo).length * 1.55 + 4;
      const dist = Math.max(widthSpan * 0.72, 13);
      posicionarCamera(0, 2.6 + dist * 0.32, dist * 0.92, 0, 2.6, 0);
    }
    controls.update();
  }

  // ---- Desconto — a bar per step, each one shorter than the last, with the newly-cut sliver
  // highlighted so it's visually obvious that each percentage applies to the ALREADY-reduced
  // price, not the original sticker price.
  function buildDescontoDisplay(group) {
    const st = state.dinheiro.desconto;
    const BAR_LEN = 8;
    const BAR_H = 0.75, BAR_D = 0.55;
    let price = st.preco;
    const rows = [{ label: `Preço original`, value: price }];
    for (let i = 0; i < st.count; i++) {
      const pct = st.percentuais[i];
      const newPrice = price * (1 - pct / 100);
      rows.push({ label: `Após ${Lab.pct(pct, 2)} de desconto`, value: newPrice });
      price = newPrice;
    }

    const topY = 3.4;
    let prevLen = BAR_LEN;
    rows.forEach((row, i) => {
      const y = topY - i * 1.6;
      const len = BAR_LEN * (row.value / st.preco);
      // kept portion
      const keptColor = i === rows.length - 1 ? MONEY_COLORS.kept : MONEY_COLORS.base;
      if (len > 0.001) { // desconto de 100%: não sobra barra (preço final R$ 0,00)
        const kept = new THREE.Mesh(new THREE.BoxGeometry(len * 0.985, BAR_H, BAR_D), new THREE.MeshStandardMaterial({ color: keptColor, roughness: 0.6, metalness: 0.1 }));
        kept.position.set(-BAR_LEN / 2 + len / 2, y, 0.2);
        group.add(kept);
        const keptEdge = new THREE.LineSegments(new THREE.EdgesGeometry(kept.geometry), new THREE.LineBasicMaterial({ color: 0x0a1c3a, transparent: true, opacity: 0.5 }));
        keptEdge.position.copy(kept.position);
        group.add(keptEdge);
      }
      // the newly-cut sliver, shown as a red ghost of what was JUST removed this step (from
      // this bar's length out to the PREVIOUS row's length), so successive discounts read as
      // "a bite taken out of what was left", not "a bite out of the original".
      if (i > 0 && prevLen - len > 0.001) {
        const cut = new THREE.Mesh(new THREE.BoxGeometry((prevLen - len) * 0.985, BAR_H, BAR_D), new THREE.MeshStandardMaterial({ color: MONEY_COLORS.cut, transparent: true, opacity: 0.55 }));
        cut.position.set(-BAR_LEN / 2 + len + (prevLen - len) / 2, y, 0.2);
        group.add(cut);
      }
      const lbl = makeTextSprite(`${row.label}: ${fmtMoney(row.value)}`, { color: '#ffffff', bg: 'rgba(22,58,114,0.94)', fontSize: 34, bold: true, scale: 0.42 });
      lbl.position.set(0, y + 0.85, 0.5);
      group.add(lbl);
      prevLen = len;
    });

    const finalPrice = price;
    const totalSaved = st.preco - finalPrice;
    const totalPct = (totalSaved / st.preco) * 100;
    const resultY = topY - st.count * 1.6 - 1.5;
    const resultLbl = makeTextSprite(`Preço final: ${fmtMoney(finalPrice)}`, { color: '#3a2900', bg: 'rgba(255,217,61,0.97)', fontSize: 44, bold: true, scale: 0.56 });
    resultLbl.position.set(0, resultY, 0.5);
    group.add(resultLbl);
    const savedLbl = makeTextSprite(`Você economizou ${fmtMoney(totalSaved)} (${Lab.pct(totalPct, 2)} do preço original)`, { color: '#ffffff', bg: 'rgba(224,72,62,0.85)', fontSize: 30, bold: true, scale: 0.4 });
    savedLbl.position.set(0, resultY - 1.0, 0.5);
    group.add(savedLbl);

    document.getElementById('dinheiroStatLines').innerHTML = rows.map(r => `<div class="stat-line"><span class="lab">${r.label}</span><span class="num">${fmtMoney(r.value)}</span></div>`).join('');
    const msg = document.getElementById('dinheiroResultMsg');
    msg.textContent = `Preço final: ${fmtMoney(finalPrice)} — economia total de ${fmtMoney(totalSaved)} (${Lab.pct(totalPct, 2)})`;
    msg.style.background = 'rgba(255,217,61,0.16)'; msg.style.color = '#ffd93d'; msg.style.border = '1px solid #ffd93d';
    updateShapeNameBanner(`${fmtMoney(st.preco)} → ${fmtMoney(finalPrice)} (${MENOS}${Lab.pct(totalPct, 2)})`);
  }

  // ---- Juros Simples — capital stays a constant block every period; interest stacks on top by
  // the SAME fixed amount each time, which is exactly what makes the growth line straight
  // instead of curving like compound interest would.
  function buildJurosDisplay(group) {
    const st = state.dinheiro.juros;
    const jurosPerPeriod = st.capital * (st.taxa / 100);
    const CUBE_W = 1.05, CUBE_D = 0.55;
    const SCALE = 3.4 / Math.max(st.capital + jurosPerPeriod * st.tempo, 1e-9); // world-units per real

    // Fase 4b: até TETO_COLUNAS + 1 colunas; com mais períodos, uma coluna a cada k (periodosJuros).
    const periodos = periodosJuros(st.tempo);
    const ultima = periodos.length - 1, cadaRotulo = Math.max(1, Math.ceil(ultima / 6));
    const startX = -periodos.length * CUBE_W / 2 + CUBE_W / 2;
    periodos.forEach((p, j) => {
      const x = startX + j * CUBE_W;
      const capH = st.capital * SCALE;
      const jurosH = jurosPerPeriod * p * SCALE;
      const capBox = new THREE.Mesh(new THREE.BoxGeometry(CUBE_W * 0.88, capH, CUBE_D), new THREE.MeshStandardMaterial({ color: MONEY_COLORS.base, roughness: 0.6, metalness: 0.1 }));
      capBox.position.set(x, capH / 2, 0.2);
      group.add(capBox);
      const capEdge = new THREE.LineSegments(new THREE.EdgesGeometry(capBox.geometry), new THREE.LineBasicMaterial({ color: 0x0a1c3a, transparent: true, opacity: 0.5 }));
      capEdge.position.copy(capBox.position);
      group.add(capEdge);
      if (jurosH > 0.001) {
        const jurosBox = new THREE.Mesh(new THREE.BoxGeometry(CUBE_W * 0.88, jurosH, CUBE_D), new THREE.MeshStandardMaterial({ color: MONEY_COLORS.juros, roughness: 0.6, metalness: 0.1 }));
        jurosBox.position.set(x, capH + jurosH / 2, 0.2);
        group.add(jurosBox);
        const jurosEdge = new THREE.LineSegments(new THREE.EdgesGeometry(jurosBox.geometry), new THREE.LineBasicMaterial({ color: 0x0a1c3a, transparent: true, opacity: 0.5 }));
        jurosEdge.position.copy(jurosBox.position);
        group.add(jurosEdge);
      }
      const periodLbl = makeTextSprite(fmtInt(p), { color: '#ffffff', bg: 'rgba(22,58,114,0.85)', fontSize: 26, bold: true, scale: 0.3 });
      periodLbl.position.set(x, -0.45, 0.4);
      group.add(periodLbl);
      if (j === 0 || j === ultima || j % cadaRotulo === 0) {
        const totalLbl = makeTextSprite(`${fmtMoney(st.capital + jurosPerPeriod * p)}`, { color: '#3a2900', bg: 'rgba(255,217,61,0.95)', fontSize: 24, bold: true, scale: 0.28 });
        totalLbl.position.set(x, capH + jurosH + 0.5, 0.4);
        group.add(totalLbl);
      }
    });

    const totalJuros = jurosPerPeriod * st.tempo;
    const montante = st.capital + totalJuros;
    const titleLbl = makeTextSprite(`J = C × i × t = ${fmtMoney(st.capital)} × ${Lab.fmtE(st.taxa / 100, 6)} × ${fmtInt(st.tempo)} = ${fmtMoney(totalJuros)}`, { color: '#ffd93d', bg: 'rgba(10,28,58,0.92)', fontSize: 28, bold: true, scale: 0.36 });
    titleLbl.position.set(0, (st.capital + jurosPerPeriod * st.tempo) * SCALE + 1.3, 0.5);
    group.add(titleLbl);
    const resultLbl = makeTextSprite(`Montante final (M = C + J): ${fmtMoney(montante)}`, { color: '#3a2900', bg: 'rgba(255,217,61,0.97)', fontSize: 30, bold: true, scale: 0.4 });
    resultLbl.position.set(0, (st.capital + jurosPerPeriod * st.tempo) * SCALE + 0.55, 0.5);
    group.add(resultLbl);

    document.getElementById('dinheiroStatLines').innerHTML = `<div class="stat-line"><span class="lab">Capital (C)</span><span class="num">${fmtMoney(st.capital)}</span></div><div class="stat-line"><span class="lab">Taxa (i)</span><span class="num">${Lab.pct(st.taxa, 4)} ao período</span></div><div class="stat-line"><span class="lab">Tempo (t)</span><span class="num">${fmtInt(st.tempo)} período${st.tempo === 1 ? '' : 's'}</span></div><div class="stat-line"><span class="lab">Juros (J)</span><span class="num orange">${fmtMoney(totalJuros)}</span></div>`;
    const msg = document.getElementById('dinheiroResultMsg');
    msg.textContent = `J = ${fmtMoney(st.capital)} × ${Lab.pct(st.taxa, 4)} × ${fmtInt(st.tempo)} = ${fmtMoney(totalJuros)}  →  Montante = ${fmtMoney(montante)}`;
    msg.style.background = 'rgba(255,217,61,0.16)'; msg.style.color = '#ffd93d'; msg.style.border = '1px solid #ffd93d';
    updateShapeNameBanner(`Juros simples: ${fmtMoney(st.capital)} → ${fmtMoney(montante)} em ${fmtInt(st.tempo)} período${st.tempo === 1 ? '' : 's'}`);
  }

  function buildDinheiroGroup() {
    const group = new THREE.Group();
    if (state.dinheiro.mode === 'desconto') buildDescontoDisplay(group);
    else buildJurosDisplay(group);
    return group;
  }

  function renderDescPercInputs() {
    const st = state.dinheiro.desconto;
    const container = document.getElementById('descPercInputs');
    container.innerHTML = Array.from({ length: st.count }).map((_, i) => `
      <div style="margin-bottom:8px;">
        <label for="descPerc${i}" style="display:block; font-size:11px; color:var(--ink-soft); margin-bottom:3px;">Desconto ${i + 1} (%, de 0 a 100)</label>
        <input type="text" id="descPerc${i}" inputmode="decimal" autocomplete="off" class="desc-perc-input campo" data-index="${i}" value="${Lab.fmtE(st.percentuais[i], 2)}" style="padding:8px;">
      </div>
    `).join('');
    const caixas = container.querySelectorAll('.desc-perc-input');
    caixas.forEach(inp => {
      inp.addEventListener('change', () => {
        const idx = parseInt(inp.dataset.index, 10);
        const r = validarPercentual(inp.value);
        marcar(inp, r.erro || '');
        if (!r.erro) {
          inp.value = Lab.fmtE(r.v, 2);
          st.percentuais[idx] = r.v;
          rebuild();
        }
        mostrarAvisos(document.getElementById('descAviso'), [document.getElementById('descPrecoInput')].concat(Array.from(caixas)));
      });
    });
  }

  document.querySelectorAll('.dinheiro-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dinheiro-mode-btn').forEach(b => b.classList.toggle('active', b === btn));
      state.dinheiro.mode = btn.dataset.mode;
      document.getElementById('descontoGroup').classList.toggle('hidden', btn.dataset.mode !== 'desconto');
      document.getElementById('jurosGroup').classList.toggle('hidden', btn.dataset.mode !== 'juros');
      if (state.tab === 'dinheiro') resetDinheiroCamera();
      rebuild();
    });
  });
  document.getElementById('descPrecoInput').addEventListener('change', (e) => {
    const r = validarPreco(e.target.value);
    marcar(e.target, r.erro || '');
    if (!r.erro) {
      e.target.value = Lab.fmtE(r.v, 2);
      state.dinheiro.desconto.preco = r.v;
      rebuild();
    }
    mostrarAvisos(document.getElementById('descAviso'), [e.target].concat(Array.from(document.querySelectorAll('.desc-perc-input'))));
  });
  document.querySelectorAll('.desc-count-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.desc-count-btn').forEach(b => b.classList.toggle('active', b === btn));
      state.dinheiro.desconto.count = parseInt(btn.dataset.count, 10);
      renderDescPercInputs();
      if (state.tab === 'dinheiro') resetDinheiroCamera();
      rebuild();
    });
  });
  document.querySelector('.desc-count-btn[data-count="1"]').classList.add('active');
  renderDescPercInputs();
  // Juros: cada caixa é conferida sozinha; o montante também precisa caber no teto do dinheiro.
  const CAMPOS_JUROS = { jurosCapitalInput: ['capital', validarCapital, v => Lab.fmtE(v, 2)], jurosTaxaInput: ['taxa', validarTaxa, v => Lab.fmtE(v, 4)], jurosTempoInput: ['tempo', validarTempo, v => fmtInt(v)] };
  Object.keys(CAMPOS_JUROS).forEach(id => {
    document.getElementById(id).addEventListener('change', (e) => {
      const [chave, validar, mostrar] = CAMPOS_JUROS[id];
      const st = state.dinheiro.juros;
      let r = validar(e.target.value);
      if (!r.erro) {
        const novo = Object.assign({}, st, { [chave]: r.v });
        if (!montanteCabe(novo.capital, novo.taxa, novo.tempo)) r = { erro: ERRO_MONTANTE };
      }
      marcar(e.target, r.erro || '');
      if (!r.erro) {
        e.target.value = mostrar(r.v);
        st[chave] = r.v;
        if (state.tab === 'dinheiro') resetDinheiroCamera();
        rebuild();
      }
      mostrarAvisos(document.getElementById('jurosAviso'), Object.keys(CAMPOS_JUROS).map(k => document.getElementById(k)), avisoColunasJuros());
    });
  });
  function avisoColunasJuros() {
    const t = state.dinheiro.juros.tempo;
    if (t <= TETO_COLUNAS) return '';
    const p = periodosJuros(t);
    return `Com ${fmtInt(t)} períodos, mostro uma coluna a cada ${fmtInt(p[1])} período${p[1] === 1 ? '' : 's'} (todas não caberiam na tela); as contas usam t = ${fmtInt(t)}.`;
  }

  // ================= Balança de Operações =================
  // Números naturais: a de 1 a 10, b e c de 0 a 30, com c ≥ b — assim nenhum prato fica com
  // quantidade negativa (que não dá para representar com blocos) e há no máximo 30 blocos por prato.
  const BAL_LIM = { cMax: 30 };
  state.balanca = { a: 2, b: 3, c: 11, stepIndex: 0 };

  function resetBalancaCamera() {
    posicionarCamera(0, 3.3, 13, 0, 1.3, 0);
  }

  // A classic two-pan balance: whatever operation is applied, it always happens to BOTH pans at
  // once — the beam stays level throughout because the equation stays true at every step.
  function buildBalancaGroup() {
    const group = new THREE.Group();
    const st = state.balanca;
    const steps = computeBalancaSteps(st.a, st.b, st.c);
    const stepIdx = Math.min(st.stepIndex, steps.length - 1);
    const step = steps[stepIdx];
    const dir = fracaoDoPasso(step, st.a, st.b, st.c);
    const dirTexto = textoValor(dir.num, dir.den);
    const dirInteiro = dir.num % dir.den === 0;

    const titleLbl = makeTextSprite(step.opLabel, { color: '#ffd93d', bg: 'rgba(10,28,58,0.92)', fontSize: 34, bold: true, scale: 0.44 });
    titleLbl.position.set(0, 4.7, 0.5);
    group.add(titleLbl);

    const leftExpr = textoLadoEsquerdo(step.leftX, step.leftConst);
    const dirCurto = dirInteiro ? dirTexto : fracaoBR(dir.num, dir.den);
    const eqLbl = makeTextSprite(`${leftExpr}  =  ${dirCurto}`, { color: '#ffffff', bg: 'rgba(22,58,114,0.94)', fontSize: 44, bold: true, scale: 0.56 });
    eqLbl.position.set(0, 3.8, 0.5);
    group.add(eqLbl);

    const beamY = 1.6, armLen = 3.6, panY = beamY - 1.3;
    const fulcrum = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.3, 4), matCor(0x8fa8d6, { roughness: 0.6 }));
    fulcrum.rotation.y = Math.PI / 4;
    fulcrum.position.set(0, beamY - 0.65, 0);
    group.add(fulcrum);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(armLen * 2 + 0.4, 0.16, 0.42), matCor(0xd8dee9, { roughness: 0.5, metalness: 0.2 }));
    beam.position.set(0, beamY, 0);
    group.add(beam);
    [-armLen, armLen].forEach(x => {
      const pan = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.14, 28), matCor(0x6c8fd6));
      pan.position.set(x, panY, 0);
      group.add(pan);
      const str = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, beamY - panY, 6), matCor(0x9fb3d9));
      str.position.set(x, (beamY + panY) / 2, 0);
      group.add(str);
    });

    // "x" blocks (unknowns) and unit blocks (knowns) side by side on one pan, in rows, using
    // one instanced mesh per kind (at most 10 + 30 blocks per pan).
    // Fase 4b: acima de TETO_X blocos x ou TETO_UNIDADES unidades, um peso só, com o número escrito.
    function pesoNumerado(cx, larg, alt, cor, texto, corTexto, fundo) {
      const peso = new THREE.Mesh(new THREE.BoxGeometry(larg, alt, 0.5), matCor(cor, { roughness: 0.5 }));
      peso.position.set(cx, panY + 0.08 + alt / 2, 0);
      group.add(peso);
      const lbl = makeTextSprite(texto, { color: corTexto, bg: fundo, fontSize: 40, bold: true, scale: 0.4 });
      lbl.position.set(cx, panY + 0.08 + alt / 2, 0.45);
      group.add(lbl);
    }
    function addBlocks(centerX, xCount, constCount) {
      const muitosX = xCount > TETO_X, muitasU = constCount > TETO_UNIDADES;
      if (muitosX || muitasU) {
        const wx = xCount > 0 ? (muitosX ? 1.1 : Math.min(xCount, 4) * 0.44) : 0;
        const wu = constCount > 0 ? (muitasU ? 1.25 : Math.min(constCount, 6) * 0.44) : 0;
        const gap = xCount > 0 && constCount > 0 ? 0.3 : 0;
        const x0 = centerX - (wx + gap + wu) / 2;
        if (xCount > 0) {
          if (muitosX) pesoNumerado(x0 + wx / 2, wx, 0.8, 0xe0483e, fmtInt(xCount) + 'x', '#ffffff', 'rgba(140,30,24,0.92)');
          else addBlocksNormais(x0 + wx / 2, xCount, 0);
        }
        if (constCount > 0) {
          if (muitasU) pesoNumerado(x0 + wx + gap + wu / 2, wu, 0.8, 0x4fc3f7, fmtInt(constCount), '#0a1c3a', 'rgba(216,240,252,0.95)');
          else addBlocksNormais(x0 + wx + gap + wu / 2, 0, constCount);
        }
        return;
      }
      addBlocksNormais(centerX, xCount, constCount);
    }
    function addBlocksNormais(centerX, xCount, constCount) {
      const BLOCK = 0.44, PER_ROW = 6, X_PER_ROW = 4, GROUP_GAP = 0.35;
      const xGroupW = xCount > 0 ? Math.min(xCount, X_PER_ROW) * BLOCK : 0;
      const constGroupW = constCount > 0 ? Math.min(constCount, PER_ROW) * BLOCK : 0;
      const gap = (xCount > 0 && constCount > 0) ? GROUP_GAP : 0;
      const totalW = xGroupW + gap + constGroupW;
      const xGroupStart = centerX - totalW / 2;
      const constGroupStart = xGroupStart + xGroupW + gap;
      const posX = [], posC = [];
      for (let i = 0; i < xCount; i++) {
        const row = Math.floor(i / X_PER_ROW), col = i % X_PER_ROW;
        const p = { x: xGroupStart + BLOCK / 2 + col * BLOCK, y: panY + 0.1 + BLOCK / 2 + row * BLOCK, z: 0 };
        posX.push(p);
        const lbl = makeTextSprite('x', { color: '#ffffff', bg: 'transparent', fontSize: 30, bold: true, scale: 0.24 });
        lbl.position.set(p.x, p.y, 0.32);
        group.add(lbl);
      }
      for (let i = 0; i < constCount; i++) {
        const row = Math.floor(i / PER_ROW), col = i % PER_ROW;
        const thisRowCount = Math.min(PER_ROW, constCount - row * PER_ROW);
        const rowStart = constGroupStart + (constGroupW - thisRowCount * BLOCK) / 2;
        posC.push({ x: rowStart + BLOCK / 2 + col * BLOCK, y: panY + 0.1 + BLOCK / 2 + row * BLOCK, z: 0 });
      }
      cubosInstanciados(group, posX, BLOCK * 0.9, 0xe0483e);
      cubosInstanciados(group, posC, BLOCK * 0.9, 0x4fc3f7);
    }
    addBlocks(-armLen, step.leftX, step.leftConst);
    addBlocks(armLen, 0, dirInteiro ? dir.num / dir.den : 0);
    if (!dirInteiro) {
      // Resultado não inteiro não vira blocos: mostra a fração exata (e o valor aproximado).
      const decLbl = makeTextSprite(dirTexto, { color: '#3a2900', bg: 'rgba(255,217,61,0.95)', fontSize: 40, bold: true, scale: 0.46 });
      decLbl.position.set(armLen, panY + 0.9, 0);
      group.add(decLbl);
    } else if (dir.num === 0) {
      const zeroLbl = makeTextSprite('0 (prato vazio)', { color: '#0a1c3a', bg: 'rgba(216,222,233,0.95)', fontSize: 34, bold: true, scale: 0.36 });
      zeroLbl.position.set(armLen, panY + 0.7, 0);
      group.add(zeroLbl);
    }

    if (step.isFinal) {
      const finalLbl = makeTextSprite(`x = ${dirTexto}`, { color: '#3a2900', bg: 'rgba(255,217,61,0.97)', fontSize: 54, bold: true, scale: 0.66 });
      finalLbl.position.set(0, beamY + 1.5, 0.6);
      group.add(finalLbl);
    }

    const equacao = `${textoLadoEsquerdo(st.a, st.b)} = ${fmtInt(st.c)}`;
    document.getElementById('balStepIndicator').textContent = `Passo ${stepIdx + 1} de ${steps.length}`;
    document.getElementById('balStatLines').innerHTML = `<div class="stat-line"><span class="lab">Equação</span><span class="num">${equacao}</span></div><div class="stat-line"><span class="lab">Passo atual</span><span class="num">${step.opLabel}</span></div>`;
    const msg = document.getElementById('balResultMsg');
    if (step.isFinal) {
      msg.textContent = `x = ${dirTexto}` + (dirInteiro ? '' : ' (a divisão não é exata, então x é uma fração)');
      msg.style.background = 'rgba(255,217,61,0.16)'; msg.style.color = '#ffd93d'; msg.style.border = '1px solid #ffd93d';
    } else {
      msg.textContent = `${leftExpr} = ${dirCurto} — continue até isolar o x.`;
      msg.style.background = 'rgba(79,195,247,0.14)'; msg.style.color = '#4fc3f7'; msg.style.border = '1px dashed #4fc3f7';
    }
    // A resposta só aparece no último passo.
    updateShapeNameBanner(step.isFinal ? `${equacao}  →  x = ${dirTexto}` : equacao);
    return group;
  }

  // Fase 4b: a, b e c conferidos juntos; o que não serve fica marcado e a balança continua com a
  // última equação válida.
  function aplicarEntradasBalanca(campoAlterado) {
    const st = state.balanca;
    const ids = ['balA', 'balB', 'balC'];
    const caixas = ids.map(id => document.getElementById(id));
    const r = validarBalanca(caixas[0].value, caixas[1].value, caixas[2].value, campoAlterado);
    ids.forEach((id, k) => marcar(caixas[k], r.erros ? (r.erros[id] || '') : ''));
    if (!r.erros) {
      caixas[0].value = fmtInt(r.a); caixas[1].value = fmtInt(r.b); caixas[2].value = fmtInt(r.c);
      st.a = r.a; st.b = r.b; st.c = r.c; st.stepIndex = 0;
      rebuild();
    }
    mostrarAvisos(document.getElementById('balAviso'), caixas, avisoTetoBalanca());
  }
  function avisoTetoBalanca() {
    const st = state.balanca;
    if (st.a <= TETO_X && st.b <= TETO_UNIDADES && st.c <= TETO_UNIDADES) return '';
    return `Com mais de ${TETO_UNIDADES} unidades (ou mais de ${TETO_X} blocos x) num prato, mostro um peso com o número em vez dos blocos, que não caberiam. As contas usam os valores digitados.`;
  }
  ['balA', 'balB', 'balC'].forEach(id => document.getElementById(id).addEventListener('change', () => aplicarEntradasBalanca(id)));
  // Sorteia a·x + b = c com x natural e c ≤ 30.
  function sortearEquacaoBalanca() {
    for (let k = 0; k < 200; k++) {
      const a = 2 + Math.floor(Math.random() * 5);  // 2 a 6
      const b = Math.floor(Math.random() * 13);     // 0 a 12
      const xMax = Math.floor((BAL_LIM.cMax - b) / a);
      if (xMax < 1) continue;
      const x = 1 + Math.floor(Math.random() * xMax);
      const st = state.balanca;
      if (a === st.a && b === st.b && a * x + b === st.c) continue;
      return { a, b, c: a * x + b };
    }
    return { a: 2, b: 3, c: 11 };
  }
  document.getElementById('balSortearBtn').addEventListener('click', () => {
    const eq = sortearEquacaoBalanca();
    document.getElementById('balA').value = eq.a;
    document.getElementById('balB').value = eq.b;
    document.getElementById('balC').value = eq.c;
    aplicarEntradasBalanca(null);
  });
  document.getElementById('balStepBackBtn').addEventListener('click', () => {
    state.balanca.stepIndex = Math.max(0, state.balanca.stepIndex - 1);
    rebuild();
  });
  document.getElementById('balStepNextBtn').addEventListener('click', () => {
    const steps = computeBalancaSteps(state.balanca.a, state.balanca.b, state.balanca.c);
    state.balanca.stepIndex = Math.min(steps.length - 1, state.balanca.stepIndex + 1);
    rebuild();
  });

  function rebuild() {
    rebuildPendente = false;
    scene.remove(planeGroup);
    liberar(planeGroup);
    limparCacheRotulosSeGrande();
    planeGroup = new THREE.Group();
    vertexMeshes = [];
    retaRefs = null;
    gearListGroup = null;
    if (state.tab === 'mmcmdc') {
      if (state.mmcmdc.mode === 'mmc') planeGroup.add(buildEngrenagensGroup());
      else planeGroup.add(buildTorresGroup());
    } else if (state.tab === 'fracoes') {
      planeGroup.add(buildFracoesGroup());
    } else if (state.tab === 'dinheiro') {
      planeGroup.add(buildDinheiroGroup());
    } else if (state.tab === 'balanca') {
      planeGroup.add(buildBalancaGroup());
    } else {
      planeGroup.add(buildRetaGroup());
    }
    scene.add(planeGroup);
    pedirRender();
  }

  function showFeedback(kind, text) {
    const el = document.getElementById('retaFeedbackMsg');
    el.classList.remove('hidden');
    el.style.background = kind === 'correct' ? 'rgba(62,207,142,0.18)' : (kind === 'info' ? 'rgba(255,199,44,0.14)' : 'rgba(224,72,62,0.18)');
    el.style.color = kind === 'correct' ? '#3ecf8e' : (kind === 'info' ? '#ffc72c' : '#ff7a70');
    el.style.border = `1px solid ${kind === 'correct' ? '#3ecf8e' : (kind === 'info' ? '#ffc72c' : '#e0483e')}`;
    el.textContent = text;
  }

  // Cada posição da bolinha conta uma vez só: depois de verificar, só vale de novo quando a
  // bolinha muda de lugar; depois de um acerto, só na próxima pergunta.
  function verify() {
    if (state.respondida) return;
    if (!state.moveu) {
      // Pergunta nova: a bolinha ainda está onde começou (no 0); nada é contado.
      showFeedback('info', 'Arraste a bolinha até o número antes de verificar.');
      return;
    }
    if (state.travado) {
      showFeedback('info', 'Mova a bolinha para outra posição antes de verificar de novo.');
      return;
    }
    const dist = Math.abs(state.markerValue - state.target.value);
    const tol = state.target.tol;
    state.travado = true;
    if (dist <= tol) {
      state.lastResult = 'correct';
      state.respondida = true;
      state.score.correct++; state.score.total++;
      showFeedback('correct', `✓ Isso mesmo! ${explanationFor(state.target)}`);
      document.getElementById('retaFormulaBox').innerHTML = explanationFor(state.target);
      // Durante a passagem automática para a próxima pergunta o botão fica desligado.
      document.getElementById('retaVerificarBtn').disabled = true;
      const myToken = ++state.genToken;
      setTimeout(() => { if (state.genToken === myToken) newQuestion(state.mode); }, 1900);
    } else {
      state.lastResult = 'wrong';
      state.score.total++;
      showFeedback('wrong', `✗ Ainda não é essa marca. Dê zoom (botão +, pinça ou roda do mouse) para ver com mais precisão, ou toque em "Mostrar resposta".`);
    }
    rebuild();
  }

  function reveal() {
    state.revealed = true;
    document.getElementById('retaFormulaBox').innerHTML = explanationFor(state.target);
    rebuild();
  }

  // A bolinha mudou de lugar: libera uma nova verificação.
  function marcadorMovido(valor) {
    state.markerValue = valor;
    if (!state.respondida) {
      state.moveu = true;
      state.travado = false;
      state.lastResult = null;
    }
    moverMarcador();
  }

  // ================= Wiring =================
  document.querySelectorAll('.reta-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => newQuestion(btn.dataset.mode));
  });
  document.getElementById('retaVerificarBtn').addEventListener('click', verify);
  document.getElementById('retaRevelarBtn').addEventListener('click', reveal);
  document.getElementById('retaNovaBtn').addEventListener('click', () => newQuestion(state.mode));
  document.getElementById('retaZoomOutBtn').addEventListener('click', () => { resetView(); rebuild(); });
  document.getElementById('retaPanLeftBtn').addEventListener('click', () => { state.view.center -= state.view.halfWidth * 0.7; rebuild(); });
  document.getElementById('retaPanRightBtn').addEventListener('click', () => { state.view.center += state.view.halfWidth * 0.7; rebuild(); });

  // Zoom da reta: o valor `ancora` fica parado na mesma posição da tela (ancoraX, em unidades do mundo).
  function zoomReta(fator, ancora, ancoraX) {
    const minHW = state.target ? minHalfWidthFor(state.target, R.divisoes) : PASSO_MINIMO * R.divisoes / 2;
    const novo = THREE.MathUtils.clamp(state.view.halfWidth * fator, minHW, limiteReta());
    state.view.center = ancora - (ancoraX / R.meia) * novo;
    state.view.halfWidth = novo;
    rebuildNoQuadro();
  }
  // Botões + e −: aproximam centralizando na bolinha (se ela estiver à vista) ou no meio da vista.
  function zoomBotao(fator) {
    const v = state.view;
    const bolinhaVisivel = Math.abs(state.markerValue - v.center) <= v.halfWidth;
    zoomReta(fator, bolinhaVisivel ? state.markerValue : v.center, 0);
  }
  document.getElementById('retaZoomMaisBtn').addEventListener('click', () => zoomBotao(1 / 3));
  document.getElementById('retaZoomMenosBtn').addEventListener('click', () => zoomBotao(3));

  document.getElementById('retaCustomBtn').addEventListener('click', () => {
    const input = document.getElementById('retaCustomInput');
    const aviso = document.getElementById('retaCustomAviso');
    const target = parseCustomNumber(input.value);
    if (target.erro) { marcarCampo(input, aviso, target.erro); return; }
    marcarCampo(input, aviso, '');
    input.value = '';
    // O modo de sorteio (state.mode) não muda: depois deste número, as perguntas seguem a fila
    // do professor ou voltam ao modo que estava escolhido.
    prepararPergunta(target, true);
  });
  document.getElementById('retaCustomInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); document.getElementById('retaCustomBtn').click(); }
  });
  document.getElementById('retaListBtn').addEventListener('click', () => {
    const raw = document.getElementById('retaListInput').value;
    // Split on ";" or newline only — a plain "," must stay available for decimals like "8,25".
    const parts = raw.split(/[;\n]+/).map(s => s.trim()).filter(Boolean);
    const ok = [], ruins = [];
    parts.forEach(p => { const t = parseCustomNumber(p); if (t.erro) ruins.push(p); else ok.push(t); });
    state.customQueue = state.customQueue.concat(ok);
    let info = `${state.customQueue.length} número(s) na fila`;
    if (ruins.length) info += ` · não entendi: ${ruins.join('; ')} (use inteiros, decimais de até 4 casas ou frações, entre ${MENOS}1 bilhão e 1 bilhão)`;
    document.getElementById('retaQueueInfo').textContent = info;
    document.getElementById('retaListInput').value = ruins.join('; ');
  });

  // ================= Drag, pan and zoom interactions =================
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  // The fraction-operations screens lay everything out in a vertical X-Y plane facing the
  // camera, so dragging a fraction stack there needs its own plane to raycast against.
  const fracPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.4);
  // Raios sempre pela câmera ATIVA (perspectiva na 3D, ortográfica na 2D).
  function raioPor(ndc) { camAtiva.updateMatrixWorld(); raycaster.setFromCamera(ndc, camAtiva); }
  function fracPlaneHit() {
    raioPor(pointerNDC);
    const p = new THREE.Vector3();
    return raycaster.ray.intersectPlane(fracPlane, p) ? p : null;
  }
  let dragMode = null;
  let panGrabValue = 0;
  let dragGearIndex = null, dragGearLastAngle = 0;
  let dragDivWhich = null;
  const ponteiros = new Map(); // ponteiros ativos na reta (para a pinça com 2 dedos)
  let pinca = null;

  function ndcDe(clientX, clientY, alvo) {
    const rect = renderer.domElement.getBoundingClientRect();
    alvo.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    alvo.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    return alvo;
  }
  function updatePointerNDC(e) { ndcDe(e.clientX, e.clientY, pointerNDC); }
  function floorHit() {
    raioPor(pointerNDC);
    const p = new THREE.Vector3();
    return raycaster.ray.intersectPlane(floorPlane, p) ? p : null;
  }
  const ndcTmp = new THREE.Vector2();
  function floorHitEm(clientX, clientY) {
    raioPor(ndcDe(clientX, clientY, ndcTmp));
    const p = new THREE.Vector3();
    return raycaster.ray.intersectPlane(floorPlane, p) ? p : null;
  }

  function iniciarPinca() {
    const [a, b] = Array.from(ponteiros.values());
    const meioX = (a.x + b.x) / 2, meioY = (a.y + b.y) / 2;
    const p = floorHitEm(meioX, meioY);
    pinca = {
      dist0: Math.max(10, Math.hypot(a.x - b.x, a.y - b.y)),
      hw0: state.view.halfWidth,
      ancora: p ? worldToValue(p.x) : state.view.center,
    };
    dragMode = 'pinch';
  }

  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (state.tab === 'reta') {
      ponteiros.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { renderer.domElement.setPointerCapture(e.pointerId); } catch (err) {}
      if (ponteiros.size === 2) { iniciarPinca(); e.preventDefault(); return; }
      if (ponteiros.size > 2) return;
    }
    if (vista.anim) return; // durante a transição 2D↔3D, nada se arrasta
    updatePointerNDC(e);
    raioPor(pointerNDC);
    const hits = raycaster.intersectObjects(vertexMeshes, false);
    if (hits.length > 0 && hits[0].object.userData.isNumberMarker) {
      dragMode = 'numberMarker';
    } else if (hits.length > 0 && hits[0].object.userData.isGearHandle) {
      // Grabbing any gear and turning it — every other gear turns to match, like meshed gears.
      const p = floorHit();
      if (p) {
        renderer.domElement.setPointerCapture(e.pointerId);
        dragMode = 'gear';
        dragGearIndex = hits[0].object.userData.gearIndex;
        state.mmcmdc.mmc.animating = false; // grabbing a gear mid-animation hands control back
        const centerX = gearGroups[dragGearIndex].position.x;
        dragGearLastAngle = Math.atan2(p.z, p.x - centerX);
        controls.enabled = false;
      }
    } else if (hits.length > 0 && hits[0].object.userData.isDivFrac) {
      const qual = hits[0].object.userData.isDivFrac;
      if (qual === 'B' && state.fracoes.opFracs[1].num === 0) {
        mostrarDivisaoPorZero();
      } else {
        renderer.domElement.setPointerCapture(e.pointerId);
        dragMode = 'divFrac';
        dragDivWhich = qual;
        controls.enabled = false;
      }
    } else if (state.tab === 'reta') {
      // Grab-and-drag panning: the value under the finger stays under it, like sliding a ruler.
      const p = floorHit();
      if (p) { dragMode = 'pan'; panGrabValue = worldToValue(p.x); }
    }
    if (dragMode) { e.stopPropagation(); e.preventDefault(); }
  }, true);

  renderer.domElement.addEventListener('pointermove', (e) => {
    if (ponteiros.has(e.pointerId)) ponteiros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (!dragMode) return;
    if (dragMode === 'pinch') {
      if (ponteiros.size < 2 || !pinca) return;
      const [a, b] = Array.from(ponteiros.values());
      const dist = Math.max(10, Math.hypot(a.x - b.x, a.y - b.y));
      const p = floorHitEm((a.x + b.x) / 2, (a.y + b.y) / 2);
      if (!p) return;
      const minHW = minHalfWidthFor(state.target, R.divisoes);
      const novo = THREE.MathUtils.clamp(pinca.hw0 * pinca.dist0 / dist, minHW, limiteReta());
      state.view.halfWidth = novo;
      state.view.center = pinca.ancora - (p.x / R.meia) * novo;
      rebuildNoQuadro();
      return;
    }
    updatePointerNDC(e);
    if (dragMode === 'divFrac') {
      const p = fracPlaneHit();
      if (!p || !divRefs) return;
      const d = state.fracoes.divisao;
      if (dragDivWhich === 'A') {
        d.aX = p.x; d.aY = p.y;
        const s = divRefs.aStack;
        s.numLbl.position.set(p.x, p.y + 0.62, 0.4);
        s.denLbl.position.set(p.x, p.y - 0.62, 0.4);
        s.lineBar.position.set(p.x, p.y, 0.2);
        s.hit.position.set(p.x, p.y, 0.3);
      } else {
        d.bX = p.x; d.bY = p.y;
        // Flip progress follows how far the drag has traveled toward the target, not time.
        const totalDist = Math.hypot(DIV_TGT_B.x - DIV_SRC_B.x, DIV_TGT_B.y - DIV_SRC_B.y);
        const traveled = Math.hypot(p.x - DIV_SRC_B.x, p.y - DIV_SRC_B.y);
        const flip = Math.max(0, Math.min(1, traveled / totalDist));
        d.bFlip = flip;
        const s = divRefs.bStack;
        s.numLbl.position.set(p.x, p.y + 0.62 * (1 - 2 * flip), 0.4);
        s.denLbl.position.set(p.x, p.y - 0.62 * (1 - 2 * flip), 0.4);
        s.lineBar.position.set(p.x, p.y, 0.2);
        s.hit.position.set(p.x, p.y, 0.3);
      }
      pedirRender();
      return;
    }
    const p = floorHit();
    if (!p) return;
    if (dragMode === 'numberMarker') {
      marcadorMovido(THREE.MathUtils.clamp(worldToValue(p.x), -limiteReta(), limiteReta()));
    } else if (dragMode === 'pan') {
      state.view.center = panGrabValue - (p.x / R.meia) * state.view.halfWidth;
      rebuildNoQuadro();
    } else if (dragMode === 'gear') {
      const mmc = state.mmcmdc.mmc;
      const centerX = gearGroups[dragGearIndex].position.x;
      const currentAngle = Math.atan2(p.z, p.x - centerX);
      // Accumulating a small STEP each move lets a continuous circular drag rack up full turns.
      let stepDelta = currentAngle - dragGearLastAngle;
      while (stepDelta > Math.PI) stepDelta -= Math.PI * 2;
      while (stepDelta < -Math.PI) stepDelta += Math.PI * 2;
      dragGearLastAngle = currentAngle;
      // The dragged gear follows the finger; every other gear turns the opposite way, scaled by
      // the tooth ratio — the same rule real meshed gears follow.
      const teethDragged = mmc.teeth[dragGearIndex];
      const dentesAntes = Math.abs(mmc.angles[dragGearIndex]) / (Math.PI * 2) * teethDragged;
      let anyListChanged = false;
      mmc.teeth.forEach((teethCount, i) => {
        const angleStep = i === dragGearIndex ? -stepDelta : stepDelta * (teethDragged / teethCount);
        mmc.angles[i] += angleStep;
        gearGroups[i].rotation.y = mmc.angles[i] + mmc.visualOffsets[i];
        const newList = listaMultiplos(mmc.angles[i], teethCount);
        const curList = mmc.lists[i];
        if (curList.length !== newList.length || curList[curList.length - 1] !== newList[newList.length - 1]) {
          mmc.lists[i] = newList;
          anyListChanged = true;
        }
      });
      if (anyListChanged) {
        // Só o PRIMEIRO múltiplo comum (o MMC) marca como resolvido; depois disso continua resolvido
        // (24, 36… também são comuns, mas o MMC é o menor) até reiniciar ou mudar os dentes.
        const dentesDepois = Math.abs(mmc.angles[dragGearIndex]) / (Math.PI * 2) * teethDragged;
        const m = alinhamentoManual(mmc.teeth, mmc.lists, dentesAntes, dentesDepois);
        if (m !== null && !mmc.solved) {
          mmc.solved = true;
          mmc.lcmValue = m;
          mmc.targetRevs = mmc.teeth.map(t => m / t);
        }
        refazerListas();
      }
      pedirRender();
    }
  });

  function endDrag(e) {
    ponteiros.delete(e.pointerId);
    try { renderer.domElement.releasePointerCapture(e.pointerId); } catch (err) {}
    if (dragMode === 'pinch') {
      if (ponteiros.size < 2) { dragMode = null; pinca = null; }
      return;
    }
    if (dragMode === 'gear' && state.tab === 'mmcmdc' && !vista.anim) controls.enabled = true;
    if (dragMode === 'divFrac') {
      controls.enabled = state.tab !== 'reta';
      const d = state.fracoes.divisao;
      if (dragDivWhich === 'A') {
        const dist = Math.hypot(d.aX - DIV_TGT_A.x, d.aY - DIV_TGT_A.y);
        d.aPlaced = dist < DIV_SNAP_DIST;
      } else {
        const dist = Math.hypot(d.bX - DIV_TGT_B.x, d.bY - DIV_TGT_B.y);
        d.bPlaced = dist < DIV_SNAP_DIST && d.aPlaced && state.fracoes.opFracs[1].num !== 0;
        if (!d.bPlaced) d.bFlip = 0; // dropped short of the slot — reset the flip, not just the spot
      }
      rebuild(); // commit the drop: snap into place (or spring back)
    }
    dragMode = null;
  }
  renderer.domElement.addEventListener('pointerup', endDrag);
  renderer.domElement.addEventListener('pointercancel', endDrag);

  // Roda do mouse = zoom da reta, ancorado no valor sob o cursor. Nas outras abas, quem cuida da
  // roda é o OrbitControls.
  renderer.domElement.addEventListener('wheel', (e) => {
    if (state.tab !== 'reta') return;
    e.preventDefault();
    updatePointerNDC(e);
    const p = floorHit();
    if (!p) return;
    zoomReta(e.deltaY > 0 ? 1.35 : 1 / 1.35, worldToValue(p.x), p.x);
  }, { passive: false });

  // Teclado: ← → movem a bolinha uma marca (a partir da marca atual), + e − dão zoom.
  document.addEventListener('keydown', (e) => {
    if (state.tab !== 'reta' || !state.target) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      if (Lab.aula && Lab.aula.ativo) return; // no modo aula, as setas passam os passos da aula
      const step = passoAtual();
      const idx = state.markerValue / step;
      const novoIdx = e.key === 'ArrowRight' ? Math.floor(idx + 1e-6) + 1 : Math.ceil(idx - 1e-6) - 1;
      const v = THREE.MathUtils.clamp(Math.round(novoIdx * step * 1e8) / 1e8, -limiteReta(), limiteReta());
      marcadorMovido(v);
      const view = state.view;
      if (Math.abs(v - view.center) > view.halfWidth * 0.92) { view.center = v; rebuildNoQuadro(); }
      e.preventDefault();
    } else if ((e.key === '+' || e.key === '=') && tag !== 'BUTTON') {
      zoomBotao(1 / 3); e.preventDefault();
    } else if (e.key === '-' && tag !== 'BUTTON') {
      zoomBotao(3); e.preventDefault();
    }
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
  }
  if (telaEstreita.addEventListener) telaEstreita.addEventListener('change', aoMudarLargura);
  else if (telaEstreita.addListener) telaEstreita.addListener(aoMudarLargura);

  // Altura real da barra do topo (ela quebra em duas linhas em algumas larguras): os painéis
  // começam abaixo dela, para nada ficar por baixo do cabeçalho. No celular, mede também onde
  // termina o botão "Resultados", para a pílula do topo começar depois dele.
  const topbar = document.querySelector('.topbar');
  const medidasTopo = { h: -1, dir: -1 };
  function medirTopo() {
    const h = Math.ceil(topbar.getBoundingClientRect().height);
    const dir = Math.ceil(statsToggle.getBoundingClientRect().right);
    if (h !== medidasTopo.h) { medidasTopo.h = h; document.body.style.setProperty('--header-h', h + 'px'); }
    if (dir !== medidasTopo.dir) { medidasTopo.dir = dir; document.body.style.setProperty('--botao-res-dir', dir + 'px'); }
  }

  // ---------------- Annotate toolbar (draw over the scene) ----------------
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
  let toolbarDragging = false, toolbarOffset = { x: 0, y: 0 };
  annotateDragHandle.addEventListener('pointerdown', (e) => {
    toolbarDragging = true;
    const rect = annotateToolbar.getBoundingClientRect();
    toolbarOffset.x = e.clientX - rect.left; toolbarOffset.y = e.clientY - rect.top;
    annotateToolbar.style.left = rect.left + 'px'; annotateToolbar.style.top = rect.top + 'px';
    // The default CSS pins the toolbar via bottom+right; clear those too, or it stretches.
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
  // Se o professor arrastou a barra e depois a janela encolheu, ela volta para dentro da tela.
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

  // ---------------- Animation loop (desenha só quando precisa) ----------------
  function animate() {
    requestAnimationFrame(animate);
    if (document.hidden) return;
    if (rebuildPendente) rebuild();
    if (vista.anim) passoAnimacaoVista(performance.now());
    // The gear "girar até alinhar" animation just spins the persistent gear groups.
    const mmc = state.mmcmdc.mmc;
    if (state.tab === 'mmcmdc' && state.mmcmdc.mode === 'mmc' && mmc.animating && gearGroups.length === mmc.teeth.length) {
      const now = performance.now();
      const t = Math.min(1, (now - mmc.animStart) / mmc.animDuration);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out, so it settles into place
      let anyListChanged = false;
      mmc.teeth.forEach((teethCount, i) => {
        mmc.angles[i] = eased * mmc.targetRevs[i] * Math.PI * 2;
        gearGroups[i].rotation.y = mmc.angles[i] + mmc.visualOffsets[i];
        const lap = Math.min(mmc.targetRevs[i], Math.floor(mmc.targetRevs[i] * eased + 1e-9));
        const newList = [];
        for (let k = Math.max(0, lap - 4); k <= lap; k++) newList.push(k * teethCount);
        const curList = mmc.lists[i];
        if (curList.length !== newList.length || curList[curList.length - 1] !== newList[newList.length - 1]) {
          mmc.lists[i] = newList;
          anyListChanged = true;
        }
      });
      // Só a fileira de números é refeita, e no máximo ~14 vezes por segundo.
      if ((anyListChanged && now - mmc.lastRefresh > 70) || t >= 1) {
        mmc.lastRefresh = now;
        if (t >= 1) { mmc.animating = false; mmc.solved = true; }
        refazerListas();
      }
      pedirRender();
    }
    if (controls.enabled) controls.update(); // com amortecimento, dispara 'change' enquanto se move
    if (precisaRender) {
      precisaRender = false;
      renderer.render(scene, camAtiva);
    }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) pedirRender(); });

  // ================= Modo aula: "Pergunte à turma" (Fase 2; js/aula.js) =================
  // Cada pergunta: preparar() deixa o laboratório no ponto de partida; fazer() muda o laboratório
  // e devolve o texto do que mudou. A resposta é exatamente o que o laboratório mostra depois do
  // fazer() (conferido em node: revisao/testes-numeros/aula_numeros.js).
  function clicar(sel) { const b = document.querySelector(sel); if (b) b.click(); }
  // Reta: o número (texto como o professor digitaria, ou alvo pronto), a bolinha num lugar e a régua
  // centrada em `centro`, com marcas de `passo` em `passo` (1 = inteiros, 0,1 = décimos).
  function aulaReta(numero, bolinha, centro, passo) {
    const alvo = typeof numero === 'string' ? parseCustomNumber(numero) : numero;
    prepararPergunta(alvo, true);
    state.markerValue = bolinha; // não conta como "moveu": o Verificar continua pedindo para arrastar
    aulaVistaReta(centro, passo);
  }
  function aulaVistaReta(centro, passo) {
    state.view.center = centro;
    state.view.halfWidth = Math.max(minHalfWidthFor(state.target, R.divisoes), passo * R.divisoes / 2);
    rebuild();
  }
  function aulaIrracional(label) {
    const p = IRRACIONAIS.find(i => i.label === label);
    return { kind: 'irracional', value: p.value, label: p.label, note: p.note, tol: 0.05 };
  }
  function aulaEngrenagens(dentes) {
    if (state.mmcmdc.mode !== 'mmc') clicar('.mmcmdc-mode-btn[data-mode="mmc"]');
    state.mmcmdc.mmc.teeth = dentes.slice();
    clicar(`.mmc-count-btn[data-count="${dentes.length}"]`); // zera, refaz os campos e a cena
  }
  function aulaTrocarDentes(dentes) {
    const st = state.mmcmdc.mmc;
    st.teeth = dentes.slice();
    zerarEngrenagens();
    st.needsReframe = true;
    renderTeethInputs();
  }
  function aulaTorres(valores, divisor) {
    if (state.mmcmdc.mode !== 'mdc') clicar('.mmcmdc-mode-btn[data-mode="mdc"]');
    const st = state.mmcmdc.mdc;
    valores.forEach((v, i) => { st.values[i] = v; });
    clicar(`.mdc-count-btn[data-count="${valores.length}"]`); // campos, divisores e cena; revelado = não
    escolherDivisor(divisor);
  }
  function aulaMostrarMdc(divisor) {
    escolherDivisor(divisor);
    state.mmcmdc.mdc.revealed = true;
    rebuild();
  }
  function aulaFracoesRefazer() { renderFracBarsInputs(); if (state.tab === 'fracoes') resetFracoesCamera(); rebuild(); }
  function aulaComparar(barras) {
    if (state.fracoes.mode !== 'comparar') clicar('.frac-mode-btn[data-mode="comparar"]');
    barras.forEach(([n, d], i) => { state.fracoes.bars[i] = { num: n, den: d }; });
    clicar(`.frac-count-btn[data-count="${barras.length}"]`);
  }
  function aulaBarra(i, n, d) { state.fracoes.bars[i] = { num: n, den: d }; aulaFracoesRefazer(); }
  function aulaOperar(op, fracs) {
    if (state.fracoes.mode !== 'operar') clicar('.frac-mode-btn[data-mode="operar"]');
    clicar(`.frac-op-btn[data-op="${op}"]`);
    fracs.forEach(([n, d, s], i) => { state.fracoes.opFracs[i] = { num: n, den: d, sign: s || 1 }; });
    if (op !== 'dividir') clicar(`.frac-opcount-btn[data-count="${fracs.length}"]`);
    state.fracoes.stepIndex = 0;
    resetDivisao();
    aulaFracoesRefazer();
  }
  function aulaDesconto(preco, percs) {
    if (state.dinheiro.mode !== 'desconto') clicar('.dinheiro-mode-btn[data-mode="desconto"]');
    const st = state.dinheiro.desconto;
    st.preco = preco;
    document.getElementById('descPrecoInput').value = Lab.fmtE(preco, 2);
    marcarCampo(document.getElementById('descPrecoInput'), document.getElementById('descAviso'), ''); // tira marca de valor inválido
    percs.forEach((p, i) => { st.percentuais[i] = p; });
    clicar(`.desc-count-btn[data-count="${percs.length}"]`); // campos, câmera e cena
  }
  function aulaJuros(capital, taxa, tempo) {
    if (state.dinheiro.mode !== 'juros') clicar('.dinheiro-mode-btn[data-mode="juros"]');
    const st = state.dinheiro.juros;
    st.capital = capital; st.taxa = taxa; st.tempo = tempo;
    document.getElementById('jurosCapitalInput').value = Lab.fmtE(capital, 2);
    document.getElementById('jurosTaxaInput').value = Lab.fmtE(taxa, 4);
    document.getElementById('jurosTempoInput').value = fmtInt(tempo);
    ['jurosCapitalInput', 'jurosTaxaInput', 'jurosTempoInput'].forEach(id => marcar(document.getElementById(id), ''));
    marcarCampo(null, document.getElementById('jurosAviso'), ''); // tira marcas de valor inválido
    if (state.tab === 'dinheiro') resetDinheiroCamera();
    rebuild();
  }
  function aulaBalanca(a, b, c) {
    document.getElementById('balA').value = a;
    document.getElementById('balB').value = b;
    document.getElementById('balC').value = c;
    aplicarEntradasBalanca(null); // passo 1 da resolução
  }
  function aulaPassoBalanca(k) {
    const n = computeBalancaSteps(state.balanca.a, state.balanca.b, state.balanca.c).length;
    state.balanca.stepIndex = k < 0 ? n - 1 : Math.min(k, n - 1);
    rebuild();
  }

  const M = MENOS;
  const PERGUNTAS_AULA = {
    'reta-numerica': [
      { id: 'reta-negativos',
        pergunta: `A bolinha amarela está no <b>${M}3</b>. Qual número é maior: <b>${M}8</b> ou <b>${M}3</b>?`,
        alternativas: [`${M}8, porque 8 é maior que 3`, `${M}3, porque fica mais à direita`, 'São iguais: os dois são negativos'],
        correta: 1,
        preparar() { aulaReta(M + '8', -3, -4, 1); },
        fazer() { reveal(); return `Mostrei onde fica o ${M}8 (bolinha azul, com o número em cima).`; },
        resposta: `${M}3 é maior: o ${M}8 fica à esquerda do ${M}3.`,
        porque: 'Na reta, quanto mais à direita, maior o número. Entre os negativos, o que está mais longe do zero é o menor.' },
      { id: 'reta-decimal-negativo',
        pergunta: `Onde fica o número <b>${M}3,5</b> na reta?`,
        alternativas: [`Entre ${M}3 e ${M}2`, `Entre ${M}4 e ${M}3`, 'Entre 3 e 4', `Exatamente no ${M}3`],
        correta: 1,
        preparar() { aulaReta(M + '3,5', 0, -2, 1); },
        fazer() { reveal(); return `Mostrei onde fica o ${M}3,5 (bolinha azul).`; },
        resposta: `Entre ${M}4 e ${M}3, bem no meio.`,
        porque: `${M}3,5 é o ${M}3 e mais meia unidade para a esquerda. Por isso ${M}3,5 é menor que ${M}3.` },
      { id: 'reta-fracao',
        pergunta: 'Onde fica a fração <b>7/4</b> na reta?',
        alternativas: ['Entre 0 e 1', 'Entre 1 e 2', 'Entre 4 e 5', 'Entre 7 e 8'],
        correta: 1,
        preparar() { aulaReta('7/4', 0, 3, 1); },
        fazer() { reveal(); return 'Mostrei onde fica o 7/4 (bolinha azul).'; },
        resposta: 'Entre 1 e 2: 7/4 = 1,75.',
        porque: '7/4 são 7 quartos. 4 quartos formam 1 inteiro e sobram 3 quartos: 7/4 = 1 + 3/4 = 1,75.' },
      { id: 'reta-decimais',
        pergunta: 'A bolinha amarela está no <b>0,5</b>. O número <b>0,45</b> fica à direita ou à esquerda dela?',
        alternativas: ['À direita: 45 é maior que 5', 'À esquerda: 0,45 é menor que 0,5', 'No mesmo lugar'],
        correta: 1,
        preparar() { aulaReta('0,45', 0.5, 0.5, 0.1); },
        fazer() { reveal(); return 'Mostrei onde fica o 0,45 (bolinha azul).'; },
        resposta: 'À esquerda: 0,45 é menor que 0,5.',
        porque: '0,5 = 0,50. Compare os centésimos: 45 centésimos é menos que 50 centésimos.' },
      { id: 'reta-raiz',
        pergunta: 'Onde fica <b>√2</b> na reta?',
        alternativas: ['Exatamente no 2', 'Entre 1 e 2, perto do 1,4', 'Entre 2 e 3', 'Exatamente no 1,4'],
        correta: 1,
        preparar() { aulaReta(aulaIrracional('√2'), 0, 1, 1); },
        fazer() { reveal(); aulaVistaReta(1.45, 0.1); return 'Mostrei o √2 e dei zoom: ele fica entre 1,4 e 1,5.'; },
        resposta: 'Entre 1 e 2, perto do 1,4 (√2 ≈ 1,414).',
        porque: '1,4 × 1,4 = 1,96 e 1,5 × 1,5 = 2,25: o número que vezes ele mesmo dá 2 está entre 1,4 e 1,5. E nunca cai numa marca: os decimais não terminam.' },
    ],
    'mmc-e-mdc': [
      { id: 'mmc-4-6',
        pergunta: 'As engrenagens têm <b>4</b> e <b>6</b> dentes. Depois de quantos dentes as marcas amarelas voltam a se encontrar no centro?',
        alternativas: ['10', '12', '24', '2'],
        correta: 1,
        preparar() { aulaEngrenagens([4, 6]); },
        fazer() { startGearAnimation(); return 'Girei as engrenagens até as marcas se alinharem.'; },
        resposta: '12 dentes: MMC(4, 6) = 12.',
        porque: 'A de 4 dentes passa por 4, 8, 12…; a de 6, por 6, 12, 18… O 12 é o primeiro número que aparece nas duas listas.' },
      { id: 'mmc-4-5',
        pergunta: 'Vou trocar a engrenagem de 6 dentes por uma de <b>5</b>. As marcas vão se alinhar antes ou depois do 12?',
        alternativas: ['Antes: em 5 dentes', 'Antes: em 10 dentes', 'Depois: em 20 dentes', 'Igual: em 12 dentes'],
        correta: 2,
        preparar() { aulaEngrenagens([4, 6]); },
        fazer() { aulaTrocarDentes([4, 5]); startGearAnimation(); return 'Troquei a 2ª engrenagem de 6 para 5 dentes e girei até alinhar.'; },
        resposta: 'Depois: em 20 dentes. MMC(4, 5) = 20.',
        porque: '4 e 5 só têm o 1 como divisor comum (são primos entre si), então o MMC é 4 × 5 = 20. Menos dentes não quer dizer alinhar antes.' },
      { id: 'mdc-bodega',
        pergunta: 'Na bodega há <b>24</b> rapaduras e <b>36</b> cocadas (as torres A e B). Os pacotes terão todos a mesma quantidade, sem sobrar doce. Qual é o maior pacote possível?',
        alternativas: ['6 doces', '12 doces', '24 doces', '72 doces'],
        correta: 1,
        preparar() { aulaTorres([24, 36], 2); },
        fazer() { aulaMostrarMdc(12); return 'Testei blocos de 12 e mostrei o MDC.'; },
        resposta: '12 doces por pacote: MDC(24, 36) = 12.',
        porque: '24 = 2 × 12 e 36 = 3 × 12, sem sobra. Blocos de 6 também servem, mas não são os maiores; 24 não divide 36, e 72 é o MMC.' },
      { id: 'mdc-primos',
        pergunta: 'Torres de <b>8</b> e <b>15</b> cubos. Qual é o maior bloco que divide as duas torres sem sobrar cubo?',
        alternativas: ['1', '3', '5', '8'],
        correta: 0,
        preparar() { aulaTorres([8, 15], 2); },
        fazer() { aulaMostrarMdc(1); return 'Testei blocos de 1 e mostrei o MDC.'; },
        resposta: '1: MDC(8, 15) = 1.',
        porque: 'Os divisores de 8 são 1, 2, 4 e 8; os de 15 são 1, 3, 5 e 15. Só o 1 é comum: 8 e 15 são primos entre si.' },
    ],
    'fracoes-equivalentes': [
      { id: 'frac-oitavos',
        pergunta: 'A barra A é <b>3/4</b>. A barra B está em oitavos. Com quantos oitavos a barra B termina no mesmo lugar que a A?',
        alternativas: ['3/8', '4/8', '6/8', '7/8'],
        correta: 2,
        preparar() { aulaComparar([[3, 4], [1, 8]]); },
        fazer() { aulaBarra(1, 6, 8); return 'Mudei a barra B de 1/8 para 6/8.'; },
        resposta: '6/8: 3/4 e 6/8 são equivalentes.',
        porque: 'Cada quarto se divide em 2 oitavos: 3 quartos = 3 × 2 = 6 oitavos. Multiplicar em cima e embaixo pelo mesmo número não muda o valor.' },
      { id: 'frac-comparar',
        pergunta: 'Qual fração é maior: <b>3/4</b> ou <b>3/5</b>?',
        alternativas: ['3/5, porque 5 é maior que 4', '3/4: quartos são pedaços maiores', 'São iguais: as duas têm 3 pedaços'],
        correta: 1,
        preparar() { aulaComparar([[3, 4], [1, 5]]); },
        fazer() { aulaBarra(1, 3, 5); return 'Mudei a barra B de 1/5 para 3/5.'; },
        resposta: '3/4 é maior que 3/5.',
        porque: 'Mesmo numerador: ganha quem tem pedaços maiores, e o inteiro em 4 partes dá pedaços maiores que em 5. 3/4 = 0,75 e 3/5 = 0,6.' },
      { id: 'frac-impropria',
        pergunta: 'Se a barra B passar de 3/4 para <b>5/4</b>, ela fica menor, igual ou maior que 1 inteiro?',
        alternativas: ['Menor que 1 inteiro', 'Igual a 1 inteiro', 'Maior: 1 inteiro e 1/4'],
        correta: 2,
        preparar() { aulaComparar([[1, 4], [3, 4]]); },
        fazer() { aulaBarra(1, 5, 4); return 'Mudei a barra B de 3/4 para 5/4.'; },
        resposta: 'Maior que 1: 5/4 = 1 inteiro e 1/4.',
        porque: '4/4 já formam 1 inteiro; com 5 quartos, passa 1 quarto. Quando o numerador é maior que o denominador, a fração é maior que 1.' },
      { id: 'frac-somar',
        pergunta: 'Quanto dá <b>1/2 + 1/3</b>?',
        alternativas: ['2/5', '2/6', '5/6', '1/6'],
        correta: 2,
        preparar() { aulaOperar('somar', [[1, 2], [1, 3]]); },
        fazer() { state.fracoes.stepIndex = 4; resetFracoesCamera(); rebuild(); return 'Fiz os 5 passos da conta (de cima para baixo): MMC, frações equivalentes e soma.'; },
        resposta: '5/6.',
        porque: 'Não se somam os denominadores: com o MMC(2, 3) = 6, 1/2 = 3/6 e 1/3 = 2/6. Então 3/6 + 2/6 = 5/6.' },
      { id: 'frac-dividir',
        pergunta: 'Quanto dá <b>1/2 ÷ 1/4</b>? (Quantos quartos cabem em meio?)',
        alternativas: ['1/8', '1/6', '2', '4'],
        correta: 2,
        preparar() { aulaOperar('dividir', [[1, 2], [1, 4]]); },
        fazer() { const d = state.fracoes.divisao; d.aPlaced = true; d.bPlaced = true; rebuild(); return 'Coloquei a 1ª fração e a 2ª invertida: 1/2 × 4/1.'; },
        resposta: '2.',
        porque: 'Dividir por 1/4 é multiplicar por 4: 1/2 × 4/1 = 4/2 = 2. Em meio inteiro cabem 2 quartos; o resultado ficou maior que 1/2.' },
    ],
    'descontos-e-juros': [
      { id: 'desc-sucessivo',
        pergunta: 'Numa loja de Sobral, um tênis de <b>R$ 200,00</b> tem 10% de desconto. Depois, mais <b>10%</b> sobre o novo preço. O desconto total é de 20%?',
        alternativas: ['Sim: paga R$ 160,00', 'Não: paga R$ 162,00 (19% de desconto)', 'Não: paga R$ 180,00 (só vale um)'],
        correta: 1,
        preparar() { aulaDesconto(200, [10]); },
        fazer() { state.dinheiro.desconto.percentuais[1] = 10; clicar('.desc-count-btn[data-count="2"]'); return 'Coloquei o 2º desconto, de 10%.'; },
        resposta: 'Não: R$ 200,00 → R$ 180,00 → R$ 162,00. Economia de R$ 38,00 (19%).',
        porque: 'O 2º desconto é 10% de R$ 180,00 (R$ 18,00), não de R$ 200,00. Por isso, dois descontos de 10% dão menos que 20%.' },
      { id: 'desc-feira',
        pergunta: 'Na feira de Coreaú, uma rede custa <b>R$ 40,00</b>, com 10% de desconto. Se o desconto subir para <b>25%</b>, quanto ela vai custar?',
        alternativas: ['R$ 15,00', 'R$ 27,00', 'R$ 30,00', 'R$ 36,00'],
        correta: 2,
        preparar() { aulaDesconto(40, [10]); },
        fazer() { state.dinheiro.desconto.percentuais[0] = 25; renderDescPercInputs(); rebuild(); return 'Mudei o desconto de 10% para 25%.'; },
        resposta: 'R$ 30,00.',
        porque: '25% é a quarta parte: R$ 40,00 ÷ 4 = R$ 10,00 de desconto. O novo desconto vale sobre os R$ 40,00, não sobre o preço com os 10%.' },
      { id: 'juros-tempo',
        pergunta: '<b>R$ 1.000,00</b> a juros simples de 2% ao mês rendem R$ 120,00 em 6 meses. E em <b>12 meses</b>, quanto rendem de juros?',
        alternativas: ['R$ 120,00', 'R$ 240,00', 'R$ 480,00', 'R$ 1.240,00'],
        correta: 1,
        preparar() { aulaJuros(1000, 2, 6); },
        fazer() { aulaJuros(1000, 2, 12); return 'Mudei o tempo de 6 para 12 meses (períodos).'; },
        resposta: 'R$ 240,00 de juros.',
        porque: 'No juro simples, cada mês rende o mesmo: 2% de R$ 1.000,00 = R$ 20,00. Em 12 meses, 12 × 20 = R$ 240,00: dobrou o tempo, dobrou o juro.' },
      { id: 'juros-taxa',
        pergunta: 'Com R$ 1.000,00 por 6 meses, se a taxa cair de 2% para <b>1% ao mês</b>, qual será o montante (capital + juros)?',
        alternativas: ['R$ 1.006,00', 'R$ 1.060,00', 'R$ 1.120,00', 'R$ 1.600,00'],
        correta: 1,
        preparar() { aulaJuros(1000, 2, 6); },
        fazer() { aulaJuros(1000, 1, 6); return 'Mudei a taxa de 2% para 1% ao mês.'; },
        resposta: 'R$ 1.060,00.',
        porque: '1% de R$ 1.000,00 = R$ 10,00 por mês; em 6 meses, R$ 60,00 de juros. Montante = 1.000 + 60 = R$ 1.060,00.' },
    ],
    'balanca-de-operacoes': [
      { id: 'bal-primeiro-passo',
        pergunta: 'A balança mostra <b>2x + 3 = 11</b>. Para começar a isolar o x, o que fazemos?',
        alternativas: ['Tirar 3 dos dois pratos', 'Tirar 3 só do prato da esquerda', 'Dividir só o prato da esquerda por 2', 'Somar 3 nos dois pratos'],
        correta: 0,
        preparar() { aulaBalanca(2, 3, 11); },
        fazer() { aulaPassoBalanca(1); return 'Tirei 3 dos dois pratos.'; },
        resposta: 'Tirar 3 dos dois pratos: fica 2x = 8.',
        porque: 'O que se faz de um lado tem de ser feito do outro, senão a balança desequilibra. Tirar 3 dos dois lados some com o + 3.' },
      { id: 'bal-dividir',
        pergunta: 'Agora a balança mostra <b>2x = 8</b>. Quanto vale cada x?',
        alternativas: ['16', '6', '4', '10'],
        correta: 2,
        preparar() { aulaBalanca(2, 3, 11); aulaPassoBalanca(1); },
        fazer() { aulaPassoBalanca(2); return 'Dividi os dois pratos por 2.'; },
        resposta: 'x = 4.',
        porque: 'Dois x pesam 8; dividindo os dois pratos por 2, um x pesa 8 ÷ 2 = 4. Conferindo: 2 × 4 + 3 = 11.' },
      { id: 'bal-caju',
        pergunta: 'Três sacos iguais de castanha de caju (x) e mais 2 kg pesam o mesmo que 14 kg: <b>3x + 2 = 14</b>. Quanto pesa cada saco?',
        alternativas: ['4 kg', '12 kg', '16/3 kg (cerca de 5,33 kg)', '36 kg'],
        correta: 0,
        preparar() { aulaBalanca(3, 2, 14); },
        fazer() { aulaPassoBalanca(-1); return 'Resolvi a balança: tirei 2 dos dois pratos e dividi os dois por 3.'; },
        resposta: 'x = 4: cada saco pesa 4 kg.',
        porque: 'Tirando 2 kg dos dois lados, 3x = 12; dividindo os dois lados por 3, x = 4. Conferindo: 3 × 4 + 2 = 14.' },
      { id: 'bal-fracao',
        pergunta: 'E na balança <b>2x + 1 = 6</b>: quanto vale x?',
        alternativas: ['x = 2', 'x = 3', 'x = 5/2 = 2,5', 'Não tem solução: 5 não se divide por 2'],
        correta: 2,
        preparar() { aulaBalanca(2, 1, 6); },
        fazer() { aulaPassoBalanca(-1); return 'Resolvi a balança: tirei 1 dos dois pratos e dividi os dois por 2.'; },
        resposta: 'x = 5/2 = 2,5.',
        porque: 'Tirando 1 dos dois lados, 2x = 5; dividindo por 2, x = 5/2 = 2,5 (a solução não precisa ser inteira). Conferindo: 2 × 2,5 + 1 = 6.' },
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
  // Para os testes em node (revisao/testes-numeros).
  window.__numeros = { state, PERGUNTAS_AULA, R, valueToWorld, computeBalancaSteps };

  // ---------------- Início ----------------
  if (telaEstreita.matches) setStatsCollapsed(true);          // no celular os resultados começam fechados
  else if (window.innerWidth < 1200) setStatsCollapsed(true); // notebook pequeno: mais espaço para a figura
  textosDosBotoesPainel();
  atualizarDica();
  medirTopo();
  aplicarProjecao();
  // ResizeObserver: nada é redimensionado dentro do callback; a reação vai para o próximo quadro
  // e só acontece se o tamanho mudou de fato (evita "ResizeObserver loop completed...").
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
      quadroTopo = requestAnimationFrame(() => { quadroTopo = 0; medirTopo(); });
    });
    roTopo.observe(topbar);
    roTopo.observe(statsToggle);
  }
  window.addEventListener('resize', () => { medirTopo(); aplicarProjecao(); });
  window.addEventListener('orientationchange', () => setTimeout(() => { medirTopo(); aplicarProjecao(); resizeAnnotateCanvas(); }, 250));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { cacheRotulos.forEach(v => { v.mat.map.dispose(); v.mat.dispose(); }); cacheRotulos.clear(); medirTopo(); rebuild(); });

  resetCameraView();
  newQuestion('inteiros');
  atualizarBarraVista();
  abrirAbaDoEndereco(); // numeros.html#aba=mmc-e-mdc abre direto na aba pedida
  animate();
})();
