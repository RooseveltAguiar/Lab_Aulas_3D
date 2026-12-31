(function () {
  const Lab = window.Lab;
  const MENOS = Lab.MENOS;

  // ================= Scene setup (shared scaffold) =================
  const container = document.getElementById('scene-container');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a1c3a);
  scene.fog = new THREE.Fog(0x0a1c3a, 30, 60);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
  // Vista 2D (Fase 4a): câmera ortográfica olhando de frente (ou de cima, no piso do MDC) — sem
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
  // Fase 7a (só na aba Números naturais, no celular): botões ficam POR CIMA da cena — em cima, "Resultados"
  // e a pílula (8 px abaixo do topo da cena); embaixo, "Ver em 3D"/"Vista padrão" e a caneta (12 px acima da
  // base). A figura é enquadrada entre essas duas faixas (como no Dados e Chance, Fase 6c). Nas outras
  // abas a faixa é a cena inteira (y0 = 0, y1 = H): o enquadramento delas não muda.
  const FOLGA_BOTOES = 6, MIN_LIVRE = 80, MIN_LIVRE_PILULA = 140;
  function comPilula() {
    const banner = document.getElementById('shapeNameBanner');
    return !!(banner && banner.textContent && !banner.classList.contains('hidden-banner'));
  }
  // Fase 7b (só na aba Números naturais, no celular): a pílula mais alta que o botão "Resultados" (texto
  // longo, ex.: √999.999.999.999 não é exata…) desce para a linha de baixo dele e usa a largura toda
  // (classe .pilula-larga, no numeros.html); assim ela fica com 1 ou 2 linhas em vez de 5 a 7.
  // Fase 7c: no modo aula do celular com a gaveta aberta, "📊 Resultados" fica na faixa de cima da gaveta (CSS,
  // como no Dados e Chance), não por cima da cena: a cena dessas telas é baixa (31 px em 375×667, 58 px em
  // 360×740, 145 px em 412×915) e o botão cobria o letreiro amarelo e a figura.
  function resultadosNaGaveta() {
    const b = document.body.classList;
    return telaEstreita.matches && b.contains('modo-aula') && !b.contains('gaveta-fechada');
  }
  function ajustarPilulaLarga() {
    const banner = document.getElementById('shapeNameBanner');
    if (!banner) return;
    banner.classList.remove('pilula-larga');
    if (telaEstreita.matches && state.tab === 'naturais' && comPilula() && !resultadosNaGaveta()) {
      const bt = document.getElementById('statsToggle');
      if ((banner.offsetHeight || 0) > ((bt && bt.offsetHeight) || 44) + 4) banner.classList.add('pilula-larga');
    }
  }
  function faixasNaturais(H) {
    const alto = (id, padrao) => { const el = document.getElementById(id); return el ? (el.offsetHeight || padrao) : 0; };
    const banner = document.getElementById('shapeNameBanner');
    const comBanner = comPilula();
    // Resultados na faixa da gaveta (Fase 7c): no alto da cena só a pílula, 8 px abaixo do topo
    const soBotao = resultadosNaGaveta() ? FOLGA_BOTOES : 8 + alto('statsToggle', 44) + FOLGA_BOTOES;
    // topo da pílula na cena: 8 px (ao lado de "Resultados") ou, larga, logo abaixo dele (CSS .pilula-larga)
    const topoPilula = banner && banner.classList.contains('pilula-larga') ? 8 + alto('statsToggle', 44) + 6 : 8;
    const cima = Math.max(soBotao, comBanner ? topoPilula + (banner.offsetHeight || 30) + FOLGA_BOTOES : 0);
    const baixo = 12 + Math.max(alto('vistaBar', 44), alto('annotateToolbar', 58)) + FOLGA_BOTOES;
    // Fase 7c2: a pílula só fica se sobrar uma faixa de pelo menos MIN_LIVRE_PILULA px para a figura; abaixo disso
    // (ex.: modo aula com a gaveta recolhida em 375×667, faixa de 85 px com a pílula longa) ela sai e a faixa
    // ganha a altura dela, para o letreiro (com a mesma conta) caber com letra de 15 px.
    if (H - cima - baixo >= (comBanner ? MIN_LIVRE_PILULA : MIN_LIVRE)) return { y0: cima, y1: H - baixo };
    // Fase 7b: sem lugar para a pílula acima da figura (cena muito baixa, ex.: modo aula com a gaveta aberta),
    // a pílula sai (classe .pilula-sem-lugar): o letreiro amarelo da cena já traz a mesma conta, inteiro.
    if (H - soBotao - baixo >= MIN_LIVRE) return { y0: soBotao, y1: H - baixo, semPilula: comBanner };
    // Cena mais baixa que os próprios botões (Fase 7c: modo aula com a gaveta aberta em 360×740, 375×667,
    // 412×915): antes a figura ia para a cena toda e "Ver em 3D"/"Vista padrão" e a caneta ficavam por cima dela
    // e do letreiro amarelo. Agora a cena fica "apertada" (classe .cena-apertada no <body>): os dois saem da
    // vista (voltam ao recolher a gaveta; V e 0 continuam valendo), o letreiro amarelo da potência e raiz se
    // recolhe no "ⓘ" da faixa da gaveta (tocar nele recolhe a gaveta) e a figura usa a cena inteira.
    return { y0: 0, y1: H, semPilula: comBanner, apertada: true };
  }
  function regiaoLivre() {
    const W = container.clientWidth || window.innerWidth;
    const H = container.clientHeight || window.innerHeight;
    if (telaEstreita.matches) return Object.assign({ W, H, x0: 0, x1: W }, state.tab === 'naturais' ? faixasNaturais(H) : { y0: 0, y1: H });
    const ctrlAberto = !document.getElementById('controls').classList.contains('panel-collapsed');
    const statsAberto = !document.getElementById('stats').classList.contains('panel-collapsed');
    let x0 = ctrlAberto ? 362 : 26;
    let x1 = W - (statsAberto ? 348 : 26);
    if (x1 - x0 < W * 0.3) { x0 = 0; x1 = W; }
    // Fase 7a (só na aba Números naturais): "Ver em 3D"/"Vista padrão" (em cima) e a caneta (embaixo) ficam
    // na coluna da esquerda da faixa livre; a figura é enquadrada à direita deles, para não ficar por baixo.
    // Fora do modo aula, o cabeçalho fica por cima do alto da cena: a figura começa abaixo dele.
    let y0 = 0;
    if (state.tab === 'naturais') {
      const vb = document.getElementById('vistaBar');
      x0 += 12 + Math.max(132, vb && !vb.classList.contains('hidden') ? (vb.offsetWidth || 0) : 0) + FOLGA_BOTOES;
      const aula = document.body.classList.contains('modo-aula');
      const topo = aula ? 0 : Math.ceil(document.querySelector('.topbar').getBoundingClientRect().height || 0);
      if (!aula) y0 = Math.min(H * 0.3, topo);
      // Fase 7b: a pílula do topo (#shapeNameBanner) fica por cima da cena, 6 px abaixo do cabeçalho (no modo
      // aula, 8 px abaixo do alto da cena, que já começa depois do cartão): a figura (e o letreiro amarelo do
      // título) é enquadrada abaixo dela. No passo 1 do modo aula a pílula some, mas a faixa continua reservada
      // (a cena não pula de um passo para o outro).
      if (comPilula()) y0 = Math.max(y0, Math.min(H * 0.45, (aula ? 8 : topo + 6) + (document.getElementById('shapeNameBanner').offsetHeight || 30) + FOLGA_BOTOES));
    }
    return { W, H, x0, x1, y0, y1: H };
  }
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
  const vista = { modo: 'fixa', plano: 'frente', meiaAltura: 5, caixaCima: null, caixaFrente: null, anim: null };
  const ORBITA_MAX = THREE.MathUtils.degToRad(85); // na vista 3D, nunca por baixo da figura
  const EPS_CIMA = 0.002; // vista de cima em perspectiva: um fio fora da vertical (lookAt estável)
  const ultimaRegiao = { W: 1, H: 1, x0: 0, x1: 1, y0: 0, y1: 1 };
  const VISTA_PADRAO = { reta: 'fixa', mmcmdc: '2d', fracoes: '2d', dinheiro: '2d', balanca: '3d' };
  // Números naturais (Fase 7a): a vista padrão depende da ferramenta (caixas e cubo em 3D; barras,
  // expressão, quadrado e raiz em 2D de frente).
  function vistaPadraoDaAba() { return state.tab === 'naturais' ? vistaNaturais() : (VISTA_PADRAO[state.tab] || '3d'); }
  // O piso (MDC) está no chão: a vista 2D dele é de cima; a pilha de caixas (Números naturais) também.
  // O resto está num plano vertical: de frente.
  function planoDaAba() { return state.tab === 'naturais' ? planoNaturais() : state.tab === 'mmcmdc' && state.mmcmdc.mode === 'mdc' ? 'cima' : 'frente'; }
  function tanMeioFov() { return Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)); }
  function movimentoReduzido() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  // Alvo, direção e distância da vista 2D padrão da aba atual.
  function pose2D() {
    const tan = tanMeioFov();
    if (vista.plano === 'cima') {
      const c = vista.caixaCima;
      const hl = Math.max(1, ultimaRegiao.y1 - ultimaRegiao.y0); // altura da faixa livre (a cena inteira, fora da aba Números naturais no celular)
      const asp = Math.max(0.2, (ultimaRegiao.x1 - ultimaRegiao.x0) / hl);
      const alvo = c ? new THREE.Vector3(c.cx, pose.alvo.y, c.cz) : pose.alvo.clone();
      const meia = c ? Math.max(c.meiaZ, c.meiaX / asp) * 1.12 * (ultimaRegiao.H / hl) : pose.off.length() * tan;
      return { alvo, dir: new THREE.Vector3(0, 1, 0), meiaAltura: meia, dist: meia / tan };
    }
    const dist = pose.off.length();
    // Fase 7a (só na aba Números naturais): a vista 2D de frente enquadra a caixa da figura na área livre,
    // sem depender da distância da vista 3D (que tem folga para a perspectiva).
    const f = state.tab === 'naturais' ? vista.caixaFrente : null;
    if (f) {
      const hl = Math.max(1, ultimaRegiao.y1 - ultimaRegiao.y0), asp = Math.max(0.2, (ultimaRegiao.x1 - ultimaRegiao.x0) / hl);
      return { alvo: new THREE.Vector3(f.cx, f.cy, 0), dir: new THREE.Vector3(0, 0, 1), meiaAltura: Math.max(f.meiaY, f.meiaX / asp) * (ultimaRegiao.H / hl), dist };
    }
    return { alvo: pose.alvo.clone(), dir: new THREE.Vector3(0, 0, 1), meiaAltura: dist * tan, dist };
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
  // Volta à vista padrão da aba (na aba Números naturais, da ferramenta): o modo com que ela abre (2D ou 3D)
  // e o enquadramento inicial (2D: sem deslocamento nem zoom; 3D: órbita inicial). Fase 7b: antes ficava no
  // modo atual (depois de V, a tecla 0 não voltava ao modo padrão). Se o modo muda, anima como o V.
  function voltarVistaPadrao() {
    if (vista.modo === 'fixa') return;
    const padrao = vistaPadraoDaAba();
    if (vista.anim) { // 0 no meio da transição do V: vai direto para a vista padrão
      pararAnimacaoVista();
      vista.modo = padrao;
      aplicarPose();
      atualizarDica();
      return;
    }
    if (vista.modo !== padrao) { alternarVista(); return; }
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
    ajustarPilulaLarga(); // Fase 7b: troca de aba, modo aula (letra maior) ou tamanho da tela mudam as linhas da pílula
    posicionarPilula();
    const r = regiaoLivre();
    document.getElementById('shapeNameBanner').classList.toggle('pilula-sem-lugar', !!r.semPilula);
    const mudouAperto = marcarCenaApertada(!!r.apertada);
    const mudouRegiao = ['W', 'H', 'x0', 'x1', 'y0', 'y1'].some(k => Math.abs(r[k] - ultimaRegiao[k]) > 0.5);
    ultimaRegiao.W = r.W; ultimaRegiao.H = r.H; ultimaRegiao.x0 = r.x0; ultimaRegiao.x1 = r.x1; ultimaRegiao.y0 = r.y0; ultimaRegiao.y1 = r.y1;
    renderer.setSize(r.W, r.H);
    camera.aspect = r.W / r.H;
    deslocarVista(camera, r);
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
    // Fase 7a: na aba Números naturais, a figura se reenquadra na área livre nova (painel, gaveta, modo aula).
    if ((mudouRegiao || mudouAperto) && state.tab === 'naturais' && state.naturais) { state.naturais.chaveQuadro = ''; rebuildNoQuadro(); }
    pedirRender();
  }
  // Fase 7c: cena apertada (só na aba Números naturais, no celular; ver faixasNaturais). Devolve se mudou.
  function marcarCenaApertada(ap) {
    const b = document.body.classList, antes = b.contains('cena-apertada');
    if (ap === antes) { atualizarLetreiroMini(); return false; }
    b.toggle('cena-apertada', ap);
    if (ap) { // a caneta sai da vista: se estava ligada, desliga (o desenho fica na tela)
      ['annotatePenBtn', 'annotateEraserBtn'].forEach(id => { const bt = document.getElementById(id); if (bt && bt.classList.contains('active')) bt.click(); });
    }
    atualizarLetreiroMini();
    return true;
  }
  // O letreiro amarelo da potência e raiz se recolhe no "ⓘ" quando a cena está apertada.
  // Fase 7c2: em qualquer ferramenta da aba, quando a letra não chega ao mínimo com a gaveta aberta (buildNaturaisGroup).
  function letreiroRecolhido() {
    return telaEstreita.matches && state.tab === 'naturais' && !!state.naturais && !!state.naturais.texto && state.naturais.texto.recolher && !document.body.classList.contains('gaveta-fechada');
  }
  function atualizarLetreiroMini() {
    const mini = document.getElementById('letreiroMini'), rec = letreiroRecolhido();
    if (!mini || mini.classList.contains('hidden') === !rec) return;
    const focado = document.activeElement === mini;
    mini.classList.toggle('hidden', !rec);
    document.body.classList.toggle('letreiro-no-i', rec); // "▾ Recolher" abre lugar para o "ⓘ" (CSS)
    textosDosBotoesPainel(); // com o "ⓘ" na faixa, "▾ Recolher controles" vira "▾ Recolher"
    if (!rec && focado) document.getElementById('controlsToggle').focus();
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
  // Fase 7c2 (aba Números naturais): os rótulos são sprites com tamanho em unidades do mundo; com figura grande
  // ou texto longo (que alarga a caixa a enquadrar), ficavam com 3 a 8 px de letra no celular. Durante a montagem
  // da cena dessa aba (natTexto.ativo), cada rótulo tem um piso de altura de letra (natTexto.piso, em unidades do
  // mundo, calculado da câmera de verdade em buildNaturaisGroup) e quebra em linhas mais largas que a área livre
  // (natTexto.linhaMax). Com natTexto.recolher, os rótulos não aparecem (vão para o "ⓘ"). Fora dessa aba nada muda.
  // nivel (op.nivel do rótulo): 0 = essencial (letreiro, contas), 1 e 2 = complementares (também estão nos
  // Resultados); com corte = c, os de nível ≥ c saem da cena quando não há lugar para todos com a letra mínima.
  // estica: na vista 3D padrão (câmera de cima), distâncias em y encolhem na tela (× cos da elevação) e os rótulos
  // não: rótulos empilhados em y se afastam 1 ÷ cos a mais (montarNaturais põe o valor da ferramenta).
  const natTexto = { ativo: false, piso: 0, linhaMax: Infinity, gap: 0, recolher: false, corte: Infinity, niveis: new Set(), estica: 1 };
  let ctxRotulos = null; // canvas só para medir texto (criado na primeira vez)
  function ctxMedirRotulo(font) { if (!ctxRotulos) ctxRotulos = document.createElement('canvas').getContext('2d'); ctxRotulos.font = font; return ctxRotulos; }
  function letraMundo(fontSize, scale) { return 0.336 * scale * fontSize / Math.ceil(fontSize + 28); }
  function quebrarNaLargura(ctx, linha, maxW) { // quebra gulosa nos espaços; maxW em px do canvas
    if (ctx.measureText(linha).width <= maxW) return [linha];
    const out = []; let atual = '';
    linha.split(' ').forEach(p => {
      const t = atual ? atual + ' ' + p : p;
      if (atual && ctx.measureText(t).width > maxW) { out.push(atual); atual = p; } else atual = t;
    });
    if (atual) out.push(atual);
    return out;
  }
  // Linhas e escala de um rótulo (o ctx já com a fonte do rótulo).
  function ajusteRotulo(ctx, text, fontSize, scale, semQuebra) {
    let linhas = String(text).split('\n');
    if (!natTexto.ativo) return { linhas, scale };
    const lm = letraMundo(fontSize, scale);
    const s = natTexto.piso > lm ? scale * natTexto.piso / lm : scale;
    if (!semQuebra && isFinite(natTexto.linhaMax)) {
      const maxW = natTexto.linhaMax / (0.336 * s / Math.ceil(fontSize + 28)) - 44;
      if (maxW > fontSize * 2) linhas = [].concat(...linhas.map(l => quebrarNaLargura(ctx, l, maxW)));
    }
    return { linhas, scale: s };
  }
  const ENTRELINHA = 1.2;
  function alturaCanvasRotulo(fontSize, n) { return Math.ceil(fontSize + (n - 1) * Math.round(fontSize * ENTRELINHA) + 28); }
  function makeTextSprite(text, { color = '#fdf9f1', bg = 'rgba(10,28,58,0.85)', fontSize = 54, bold = true, scale = 1, semQuebra = false, nivel = 0 } = {}) {
    text = String(text);
    const font = (bold ? 'bold ' : '') + fontSize + 'px Manrope, sans-serif';
    let aj = { linhas: text.split('\n'), scale };
    if (natTexto.ativo) aj = ajusteRotulo(ctxMedirRotulo(font), text, fontSize, scale, semQuebra);
    const linhasT = aj.linhas;
    const key = linhasT.join('\n') + '|' + color + '|' + bg + '|' + fontSize + '|' + bold;
    let entry = cacheRotulos.get(key);
    if (!entry) {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      ctx.font = font;
      const padX = 22, lh = Math.round(fontSize * ENTRELINHA);
      const textW = Math.max(...linhasT.map(l => ctx.measureText(l).width));
      canvas.width = Math.ceil(textW + padX * 2);
      canvas.height = alturaCanvasRotulo(fontSize, linhasT.length);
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
      linhasT.forEach((l, i) => ctx.fillText(l, w / 2, 14 + fontSize / 2 + i * lh + 1));
      const texture = new THREE.CanvasTexture(canvas);
      texture.minFilter = THREE.LinearFilter;
      const mat = compartilhar(new THREE.SpriteMaterial({ map: texture, depthTest: false, depthWrite: false }));
      entry = { mat, aspect: canvas.width / canvas.height, h: canvas.height };
      cacheRotulos.set(key, entry);
    }
    const sprite = new THREE.Sprite(entry.mat);
    // altura no mundo: 0,336 × escala para uma linha (como antes); mais linhas, proporcionalmente mais alto
    if (natTexto.ativo) natTexto.niveis.add(nivel);
    const fora = natTexto.ativo && (natTexto.recolher || nivel >= natTexto.corte);
    const baseScale = 0.012 * aj.scale * 28 * entry.h / Math.ceil(fontSize + 28) * (fora ? 1e-3 : 1);
    sprite.scale.set(entry.aspect * baseScale, baseScale, 1);
    sprite.renderOrder = 999;
    sprite.userData.texto = text; // o texto do rótulo (lido pelos testes em node)
    sprite.userData.fracLetra = fontSize / entry.h; // altura da letra ÷ altura do rótulo (Fase 7c2)
    sprite.userData.linhas = linhasT.length;
    if (fora) { sprite.visible = false; sprite.userData.recolhido = true; }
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
  // em destaque. Piso do MDC (vista 2D de cima): as linhas descem em z; nas outras cenas, em y.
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
  function larguraRotuloMundo(text, fontSize, scale, nivel) {
    if (natTexto.ativo && (natTexto.recolher || (nivel || 0) >= natTexto.corte)) return 0; // (Fase 7c2) rótulo fora da cena
    ctxMedida.font = 'bold ' + fontSize + 'px Manrope, sans-serif';
    if (!natTexto.ativo) return (Math.ceil(ctxMedida.measureText(String(text)).width + 44) / Math.ceil(fontSize + 28)) * 0.012 * scale * 28;
    // Fase 7c2: na aba Números naturais, com o piso de letra e a quebra em linhas (como makeTextSprite)
    const ctx = ctxMedirRotulo('bold ' + fontSize + 'px Manrope, sans-serif'), aj = ajusteRotulo(ctx, text, fontSize, scale);
    const w = Math.max(...aj.linhas.map(l => ctx.measureText(l).width));
    return (Math.ceil(w + 44) / alturaCanvasRotulo(fontSize, aj.linhas.length)) * 0.012 * aj.scale * 28 * alturaCanvasRotulo(fontSize, aj.linhas.length) / Math.ceil(fontSize + 28) * (natTexto.recolher ? 1e-3 : 1);
  }
  // Fase 7c2: altura (unidades do mundo) do rótulo de makeTextSprite, com o piso e a quebra da aba Números naturais.
  function alturaRotuloMundo(text, fontSize, scale, nivel) {
    if (!natTexto.ativo) return 0.336 * scale;
    if (natTexto.recolher || (nivel || 0) >= natTexto.corte) return 0;
    const aj = ajusteRotulo(ctxMedirRotulo('bold ' + fontSize + 'px Manrope, sans-serif'), text, fontSize, scale);
    return 0.336 * aj.scale * alturaCanvasRotulo(fontSize, aj.linhas.length) / Math.ceil(fontSize + 28) * (natTexto.recolher ? 1e-3 : 1);
  }

  function updateShapeNameBanner(text) {
    const el = document.getElementById('shapeNameBanner');
    if (!text) { el.classList.add('hidden-banner'); ajustarPilulaLarga(); return; }
    el.classList.remove('hidden-banner');
    el.textContent = text;
    ajustarPilulaLarga();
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
    // Fase 7c: o intervalo com que o número atual abriu (a tecla 0 volta a ele depois de mover ou dar zoom)
    viewPadrao: { center: 0, halfWidth: 100 },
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
  const TETO_PEDACOS = 200;         // barra de fração: pedaços desenhados (inteiros × denominador)
  const TETO_INTEIROS = 20;         // barra de fração: inteiros lado a lado
  const TETO_X = 12, TETO_UNIDADES = 30; // balança: blocos por prato (acima, um peso com o número)
  const TETO_COLUNAS = 24;          // juros: colunas desenhadas além da do período 0
  const TETO_BOTOES = 48;           // MDC: botões de divisores (lajotas sugeridas)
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
  // ---------- Fase 4c: MMC com sapos na reta, MDC com lajotas no piso (e Euclides), fatores primos ----------
  // Tetos (justificados no relatório da fase): a conta exata vale para qualquer tamanho; acima do
  // teto o laboratório avisa e desenha menos (ou só escreve), para não travar o celular.
  const TETO_CASAS = 300;     // sapos: casas desenhadas pulo a pulo (acima, a casa fica mais fina que 1 px)
  const TETO_PULOS = 150;     // sapos: pulos animados até o 1º encontro (acima, demoraria mais de 1 minuto)
  const TETO_LAJOTAS = 1000;  // piso: lajotas desenhadas (24 × 36 com lajota 1 = 864 ainda desenha)
  const TETO_QUADRADOS = 60;  // Euclides: quadrados desenhados um a um (o resto vira faixas)
  const TETO_FATORAR = 1e12;  // fatores: daqui para cima (13 algarismos ou mais) procurar os primos demoraria no celular
  const TETO_VENN = 1e9;      // fatores: números desenhados nos círculos
  const TETO_BOLINHAS = 30;   // fatores: bolinhas nos círculos (A e B juntos)
  const PROPORCAO_PISO = 30;  // piso: um lado mais de 30 vezes o outro vira um fio no desenho

  function validarPulo(txt) {
    const r = lerInteiroBR(txt);
    if (r.erro === 'vazio' || r.erro === 'nan') return { erro: 'Digite de quanto em quanto o sapo pula, com algarismos (ex.: 4).' };
    if (r.erro === 'decimal') return { erro: 'O sapo pula de casa em casa: use um número inteiro, sem vírgula.' };
    if (r.erro === 'grande') return { erro: ERRO_ALGARISMOS };
    if (r.v === 0) return { erro: 'Com pulo 0 o sapo não sai do lugar: use um número a partir de 1.' };
    if (r.v < 0) return { erro: 'Os sapos só pulam para a frente: use um número natural a partir de 1.' };
    return { v: r.v };
  }
  // Aposta da turma (casa da reta ou lado da lajota). Caixa vazia = sem aposta ({ v: null }).
  function validarAposta(txt, oque) {
    if (String(txt == null ? '' : txt).trim() === '') return { v: null };
    const r = lerInteiroBR(txt);
    if (r.erro === 'nan') return { erro: `Digite a aposta com algarismos (ex.: ${oque === 'casa' ? 12 : 6}).` };
    if (r.erro === 'decimal') return { erro: oque === 'casa' ? 'As casas da reta são números inteiros: aposte num número sem vírgula.' : 'As lajotas têm lado inteiro: aposte num número sem vírgula.' };
    if (r.erro === 'grande') return { erro: ERRO_ALGARISMOS };
    if (r.v < 1) return { erro: oque === 'casa' ? 'Os sapos saem do 0 e pulam para a frente: aposte numa casa a partir de 1.' : 'Não existe lajota de lado 0 ou negativo: aposte num número a partir de 1.' };
    return { v: r.v };
  }
  function validarLadoPiso(txt) {
    const r = lerInteiroBR(txt);
    if (r.erro === 'vazio' || r.erro === 'nan') return { erro: 'Digite a medida do lado com algarismos (ex.: 24).' };
    if (r.erro === 'decimal') return { erro: 'Aqui os lados do piso são números inteiros (quadradinhos de 1 por 1): use um número sem vírgula.' };
    if (r.erro === 'grande') return { erro: ERRO_ALGARISMOS };
    if (r.v === 0) return { erro: 'Um piso com lado 0 não existe: use um número a partir de 1.' };
    if (r.v < 0) return { erro: 'Medida de lado não é negativa: use um número natural a partir de 1.' };
    return { v: r.v };
  }
  function validarLajota(txt) {
    const r = lerInteiroBR(txt);
    if (r.erro === 'vazio' || r.erro === 'nan') return { erro: 'Digite o lado da lajota com algarismos (ex.: 6).' };
    if (r.erro === 'decimal') return { erro: 'Use lajotas de lado inteiro (sem vírgula): o piso é medido em quadradinhos inteiros.' };
    if (r.erro === 'grande') return { erro: ERRO_ALGARISMOS };
    if (r.v === 0) return { erro: 'Não existe lajota de lado 0: não dá para dividir por zero. Use um número a partir de 1.' };
    if (r.v < 0) return { erro: 'Use um número natural a partir de 1 (não existe lajota de lado negativo).' };
    return { v: r.v };
  }
  function validarFator(txt) {
    const r = lerInteiroBR(txt);
    if (r.erro === 'vazio' || r.erro === 'nan') return { erro: 'Digite o número com algarismos (ex.: 24).' };
    if (r.erro === 'decimal') return { erro: 'Só números inteiros se decompõem em fatores primos: use um número sem vírgula.' };
    if (r.erro === 'grande') return { erro: ERRO_ALGARISMOS };
    if (r.v === 0) return { erro: '0 não se decompõe em fatores primos (0 é múltiplo de todos os números): use um número a partir de 2.' };
    if (r.v === 1) return { erro: '1 não tem fatores primos (não é primo nem composto): use um número a partir de 2.' };
    if (r.v < 0) return { erro: 'Use um número natural a partir de 2.' };
    return { v: r.v };
  }

  // Sapos: quem pula agora são os que estão mais atrás (empatados pulam juntos; no 0, todos).
  // Assim o primeiro lugar em que todos ficam juntos é o menor múltiplo comum (o MMC).
  function quemPula(pos) {
    const m = Math.min(...pos), q = [];
    pos.forEach((p, i) => { if (p === m) q.push(i); });
    return q;
  }
  function seEncontraram(pos) { return pos[0] > 0 && pos.every(p => p === pos[0]); }
  // Pulos de `pos` até o próximo encontro: [{ quem, pos }] (null se passar de maxPassos).
  function passosAteEncontro(pos, pulos, maxPassos) {
    const p = pos.slice(), passos = [];
    do {
      const q = quemPula(p);
      q.forEach(i => { p[i] += pulos[i]; });
      passos.push({ quem: q, pos: p.slice() });
      if (passos.length > (maxPassos || 100000)) return null;
    } while (!seEncontraram(p));
    return passos;
  }
  // Conta exata (BigInt) para qualquer tamanho: MMC, pulos de cada sapo até ele e se dá para desenhar.
  function contaSapos(pulos) {
    const m = mmcExato(pulos);
    const pulosAte = pulos.map(v => m.big / BigInt(v));
    const totalPulos = pulosAte.reduce((s, x) => s + x, 0n);
    return { mmc: m, pulosAte, totalPulos, desenha: m.big <= BigInt(TETO_CASAS) && totalPulos <= BigInt(TETO_PULOS) };
  }
  // Até onde a reta vai: um número "redondo" com folga (12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120…).
  const BASES_JANELA = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8];
  function janelaReta(precisa) {
    const alvo = Math.max(12, precisa);
    for (let mag = 10; mag < 1e18; mag *= 10) for (const b of BASES_JANELA) { const v = Math.round(b * mag); if (v >= alvo) return v; }
    return alvo;
  }
  // De quanto em quanto escrever os números da reta (1, 2, 5, 10, 20, 50…): no máximo 15 números e
  // pelo menos `minEspaco` casas entre dois (para os rótulos não se encostarem).
  function passoRotulos(janela, minEspaco) {
    for (let mag = 1; mag < 1e18; mag *= 10) for (const b of [1, 2, 5]) { const s = b * mag; if (s >= minEspaco && janela / s <= 15) return s; }
    return janela;
  }

  // Piso a × b (a na vertical, b na horizontal) coberto por lajotas quadradas de lado n.
  function lajotasDoPiso(a, b, n) {
    const ra = a % n, rb = b % n;
    const linhasInteiras = (a - ra) / n, colsInteiras = (b - rb) / n;
    const linhas = linhasInteiras + (ra > 0 ? 1 : 0), cols = colsInteiras + (rb > 0 ? 1 : 0);
    return { linhas, cols, linhasInteiras, colsInteiras, ra, rb, serve: ra === 0 && rb === 0,
      total: BigInt(linhas) * BigInt(cols), inteiras: BigInt(linhasInteiras) * BigInt(colsInteiras) };
  }
  function textoDivisaoLado(lado, n) {
    const r = lado % n;
    if (r === 0) return `${fmtInt(lado)} ÷ ${fmtInt(n)} = ${fmtInt(lado / n)} (exato)`;
    return `${fmtInt(lado)} ÷ ${fmtInt(n)} não é exato: ${r === 1 ? 'sobra 1' : 'sobram ' + fmtInt(r)}`;
  }
  function textoLajota(a, b, n) {
    const L = lajotasDoPiso(a, b, n);
    if (L.serve) return `✓ lajota de ${fmtInt(n)} serve: ${fmtInt(a)} ÷ ${fmtInt(n)} = ${fmtInt(a / n)} e ${fmtInt(b)} ÷ ${fmtInt(n)} = ${fmtInt(b / n)}, sem sobra → ${fmtInt(a / n)} × ${fmtInt(b / n)} = ${fmtBig(L.total)} lajotas.`;
    const lados = a === b ? [a] : [a, b];
    const exatos = lados.filter(l => l % n === 0), nao = lados.filter(l => l % n !== 0);
    if (exatos.length) return `✗ lajota de ${fmtInt(n)} não serve: ${textoDivisaoLado(exatos[0], n)}, mas ${textoDivisaoLado(nao[0], n)}.`;
    return `✗ lajota de ${fmtInt(n)} não serve: ${nao.map(l => textoDivisaoLado(l, n)).join('; ')}.`;
  }
  // Algoritmo de Euclides: maior = q × menor + resto, até o resto dar 0. O último divisor é o MDC.
  function euclidesPassos(a, b) {
    let x = Math.max(a, b), y = Math.min(a, b);
    const passos = [];
    for (;;) {
      const r = x % y, q = (x - r) / y;
      passos.push({ dividendo: x, divisor: y, q, r });
      if (r === 0) break;
      x = y; y = r;
    }
    return passos;
  }
  function textoEuclides(p) { return `${fmtInt(p.dividendo)} = ${fmtInt(p.q)} × ${fmtInt(p.divisor)} + ${fmtInt(p.r)}`; }
  // Euclides no desenho: do piso (b na horizontal, a na vertical) corta o maior quadrado possível
  // quantas vezes couber, e repete no retângulo que sobra. Até `teto` quadrados um a um; uma etapa
  // que passaria disso vira uma faixa só (q quadrados de lado s).
  function cortesEuclides(a, b, teto) {
    let x0 = 0, z0 = 0, w = b, h = a, etapa = 0, soltos = 0;
    const itens = [];
    while (w > 0 && h > 0) {
      const s = Math.min(w, h), maior = Math.max(w, h), r = maior % s, q = (maior - r) / s;
      const deitado = w >= h; // os quadrados vão para a direita (senão, para baixo)
      if (soltos + q <= teto) {
        for (let k = 0; k < q; k++) itens.push({ tipo: 'quadrado', x: deitado ? x0 + k * s : x0, z: deitado ? z0 : z0 + k * s, s, etapa });
        soltos += q;
      } else itens.push({ tipo: 'faixa', x: x0, z: z0, w: deitado ? q * s : s, h: deitado ? s : q * s, s, q, etapa });
      if (deitado) { x0 += q * s; w -= q * s; } else { z0 += q * s; h -= q * s; }
      etapa++;
    }
    return itens;
  }

  // Fatores primos em ordem crescente (divisões sucessivas pelo menor primo).
  function fatorar(n) {
    const f = [];
    let m = n;
    while (m % 2 === 0) { f.push(2); m /= 2; }
    for (let p = 3; p * p <= m; p += 2) while (m % p === 0) { f.push(p); m /= p; }
    if (m > 1) f.push(m);
    return f;
  }
  // Dois círculos: no meio, os fatores que estão nos dois (contando repetições); o resto, em cada lado.
  function vennFatores(fa, fb) {
    const meio = [], soA = [], soB = fb.slice();
    fa.forEach(p => { const i = soB.indexOf(p); if (i >= 0) { meio.push(p); soB.splice(i, 1); } else soA.push(p); });
    return { meio, soA, soB };
  }
  const SOBRESCRITO = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function potencias(fat) { // [2, 2, 2, 3] → "2³ · 3"
    if (!fat.length) return '1';
    const grupos = [];
    fat.forEach(p => { const g = grupos[grupos.length - 1]; if (g && g.p === p) g.e++; else grupos.push({ p, e: 1 }); });
    return grupos.map(g => fmtInt(g.p) + (g.e > 1 ? String(g.e).replace(/\d/g, d => SOBRESCRITO[d]) : '')).join(' · ');
  }
  function produtoTexto(fat) { return fat.length ? fat.map(fmtInt).join(' · ') : '1'; }
  function produtoBig(fat) { return fat.reduce((s, p) => s * BigInt(p), 1n); }
  // "2, 2 e 3"
  function listaE(v) { const t = v.map(fmtInt); return t.length <= 1 ? t.join('') : t.slice(0, -1).join(', ') + ' e ' + t[t.length - 1]; }
  // ---------- Fase 7a: Números naturais (9N13) — caixas, barras, expressões, potências e raízes ----------
  // Tetos (justificados no relatório da fase): as contas valem para qualquer número natural de até 15
  // algarismos; acima do teto do desenho, a figura fica reduzida (com aviso), para não travar o celular.
  const TETO_ARRANJO = 1000;      // arranjo: caixas desenhadas uma a uma (ex.: 10 × 10 × 10)
  const TETO_LADO_ARRANJO = 40;   // arranjo: filas, colunas ou camadas desenhadas (acima, a caixa some de tão fina)
  const TETO_ITENS = 600;         // repartir: itens (cajus) desenhados ao todo
  const TETO_CAIXAS_REP = 24;     // repartir: caixas desenhadas uma a uma (acima: as primeiras, "…" e as últimas)
  const TETO_POR_CAIXA = 100;     // repartir: itens desenhados dentro de uma caixa (acima, a caixa mostra o número)
  const TETO_QUADRADO = 40;       // potência e raiz: lado do quadrado desenhado bloco a bloco (1.600 blocos)
  const TETO_CUBO = 12;           // potência: aresta do cubo desenhado bloco a bloco (1.728 blocos)
  const TETO_UNIDADES_BARRA = 20; // barras: pedaços iguais desenhados na barra "vezes" (acima, um bloco só)
  const TETO_TOKENS = 80;         // expressão: símbolos (é uma expressão de quadro, não de computador)
  const MAX_PARTES = 5;           // barras: partes de um todo

  // Caixa de número natural: { v } ou { erro }. Aviso próprio para fração, decimal e negativo.
  function ehFracaoDigitada(txt) { return /^\s*[-\u2212\u2013]?\s*\d+\s*\/\s*\d+\s*$/.test(String(txt == null ? '' : txt)); }
  function validarNatural(txt, nome, exemplo, minimo, erroMinimo) {
    if (ehFracaoDigitada(txt)) return { erro: `Frações não são números naturais: use um número inteiro (0, 1, 2, 3…), como ${exemplo}.` };
    const r = lerInteiroBR(txt);
    if (r.erro === 'vazio' || r.erro === 'nan') return { erro: `Digite ${nome} com algarismos (ex.: ${exemplo}).` };
    if (r.erro === 'decimal') return { erro: r.v < 0 ? `Números naturais não são negativos nem têm vírgula: use 0, 1, 2, 3… (ex.: ${exemplo}).` : `Números naturais não têm vírgula: use um número inteiro, como ${exemplo}.` };
    if (r.erro === 'grande') return { erro: ERRO_ALGARISMOS };
    if (r.v < 0) return { erro: `Números naturais não são negativos: use 0, 1, 2, 3… (ex.: ${exemplo}).` };
    if (minimo !== undefined && r.v < minimo) return { erro: erroMinimo };
    return { v: r.v };
  }
  // Caixa que aceita um número natural ou uma conta (ex.: "6 × 34"): { v, conta } ou { erro }.
  function ehConta(txt) { return /[+×x*·÷:^√()[\]{}²³⁴⁵⁶⁷⁸⁹⁰¹]|\d\s*[-\u2212\u2013/]\s*\d/i.test(String(txt == null ? '' : txt).trim().replace(/^[-\u2212\u2013]/, '')); }
  function validarNaturalOuConta(txt, nome, exemplo, minimo, erroMinimo) {
    if (ehFracaoDigitada(txt) || !ehConta(txt)) return validarNatural(txt, nome, exemplo, minimo, erroMinimo);
    const e = lerExpressao(txt);
    if (e.erro) return { erro: e.erro };
    const r = passosExpressao(e.arvore);
    if (r.erro) return { erro: r.erro };
    if (minimo !== undefined && r.valor < minimo) return { erro: erroMinimo };
    return { v: r.valor, conta: textoExpr(e.arvore) + ' = ' + fmtInt(r.valor), passos: r.passos };
  }

  // ---- Expressões numéricas: leitura, ordem das operações e passo a passo ----
  const SOBRE_DIGITO = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
  const ABRE_FECHA = { '(': ')', '[': ']', '{': '}' };
  const FECHA_ABRE = { ')': '(', ']': '[', '}': '{' };
  const NOME_GRUPO = { '(': 'parênteses', '[': 'colchetes', '{': 'chaves' };
  function sobrescrito(n) { return String(n).replace(/\d/g, d => SOBRESCRITO[d]); }
  // Texto → símbolos: { tokens } ou { erro }. Aceita × x * · (vezes), ÷ / : (dividido), − - (menos), ^ ou
  // ² ³ … (potência), √ ou "raiz", ( ) [ ] { } e ponto de milhar (1.205).
  function tokensExpressao(txt) {
    const s = String(txt == null ? '' : txt), out = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (/\d/.test(ch)) {
        let j = i;
        while (j < s.length && /[\d.,]/.test(s[j])) j++;
        let lit = s.slice(i, j);
        if (/[.,]$/.test(lit) && !/\d[.,]\d/.test(lit.slice(-2))) { j--; lit = lit.slice(0, -1); } // "5." no fim: ponto final
        let v;
        if (/^\d+$/.test(lit)) v = lit;
        else if (/^\d{1,3}(\.\d{3})+$/.test(lit)) v = lit.replace(/\./g, '');
        else if (/,/.test(lit)) return { erro: `Os números desta aba são naturais, sem vírgula: troque «${lit}» por um número inteiro.` };
        else return { erro: `«${lit}»: use o ponto só para separar os milhares (como em 1.205), e números sem vírgula.` };
        if (v.replace(/^0+(?=\d)/, '').length > 15) return { erro: ERRO_ALGARISMOS };
        out.push({ t: 'num', v: Number(v) });
        i = j;
        continue;
      }
      if (SOBRE_DIGITO[ch] !== undefined) {
        let j = i, d = '';
        while (j < s.length && SOBRE_DIGITO[s[j]] !== undefined) d += SOBRE_DIGITO[s[j++]];
        out.push({ t: '^' }, { t: 'num', v: Number(d) });
        i = j;
        continue;
      }
      if (/^raiz/i.test(s.slice(i))) { out.push({ t: 'raiz' }); i += 4; if (/^\s*de\s/i.test(s.slice(i))) i += s.slice(i).match(/^\s*de/i)[0].length; continue; }
      const op = { '+': '+', '-': '−', '\u2212': '−', '\u2013': '−', '\u2014': '−', '×': '×', 'x': '×', 'X': '×', '*': '×', '·': '×', '\u2219': '×', '÷': '÷', '/': '÷', ':': '÷', '^': '^', '√': 'raiz' }[ch];
      if (op) { out.push({ t: op }); i++; continue; }
      if (ABRE_FECHA[ch]) { out.push({ t: 'abre', k: ch }); i++; continue; }
      if (FECHA_ABRE[ch]) { out.push({ t: 'fecha', k: ch }); i++; continue; }
      return { erro: `Não entendi o símbolo «${ch}». Use algarismos, + − × ÷, ^ (potência), √ (raiz quadrada) e parênteses ( ), colchetes [ ] ou chaves { }.` };
    }
    return { tokens: out };
  }
  // Árvore da expressão, com a prioridade das operações: { arvore } ou { erro }.
  // Nós: { t:'num', v } · { t:'op', op:'+'|'−'|'×'|'÷', a, b } · { t:'pot', a, e } · { t:'raiz', a } · { t:'grupo', k, a }
  function lerExpressao(txt) {
    const r = tokensExpressao(txt);
    if (r.erro) return r;
    const tk = r.tokens;
    if (!tk.length) return { erro: 'Digite uma expressão (ex.: 4 + 2 × (9 − 3)).' };
    if (tk.length > TETO_TOKENS) return { erro: `A expressão tem ${tk.length} símbolos: use até ${TETO_TOKENS} (uma expressão do tamanho das do quadro).` };
    let p = 0;
    const desc = t => !t ? 'o fim' : t.t === 'num' ? fmtInt(t.v) : t.t === 'raiz' ? '√' : (t.t === 'abre' || t.t === 'fecha') ? t.k : t.t;
    const falha = msg => { throw { erroExpr: msg }; };
    function expr() {
      let a = termo();
      while (tk[p] && (tk[p].t === '+' || tk[p].t === '−')) { const op = tk[p++].t; a = { t: 'op', op, a, b: termo() }; }
      return a;
    }
    function termo() {
      let a = fator();
      while (tk[p] && (tk[p].t === '×' || tk[p].t === '÷')) { const op = tk[p++].t; a = { t: 'op', op, a, b: fator() }; }
      return a;
    }
    function fator() {
      if (tk[p] && tk[p].t === 'raiz') { p++; return { t: 'raiz', a: fator() }; }
      return potencia();
    }
    function potencia() {
      const base = primario();
      if (!tk[p] || tk[p].t !== '^') return base;
      p++;
      const e = tk[p];
      if (!e) falha('Falta o expoente depois do sinal de potência (ex.: 2^5).');
      if (e.t !== 'num') falha('No expoente, use um número (ex.: 2^5 ou 2⁵).');
      p++;
      if (tk[p] && tk[p].t === '^') falha('Potência de potência: use parênteses, como (2^3)^2.');
      return { t: 'pot', a: base, e: e.v };
    }
    function primario() {
      const t = tk[p];
      if (!t) falha('A expressão terminou no meio: falta um número depois do último sinal.');
      if (t.t === 'num') { p++; return { t: 'num', v: t.v }; }
      if (t.t === 'abre') {
        p++;
        if (tk[p] && tk[p].t === 'fecha') falha(`Há ${NOME_GRUPO[t.k]} sem nada dentro: ${t.k}${ABRE_FECHA[t.k]}.`);
        const a = expr(), f = tk[p];
        if (!f) falha(`Faltou fechar: ponha «${ABRE_FECHA[t.k]}» no fim do que abriu com «${t.k}».`);
        if (f.t !== 'fecha') falha(`Falta o sinal da operação entre «${desc(tk[p - 1])}» e «${desc(f)}».`);
        if (f.k !== ABRE_FECHA[t.k]) falha(`Abriu com «${t.k}» e fechou com «${f.k}»: feche com «${ABRE_FECHA[t.k]}».`);
        p++;
        return a.t === 'num' ? a : { t: 'grupo', k: t.k, a }; // (5) é só 5
      }
      if (t.t === '−' && (p === 0 || ['abre', '+', '−', '×', '÷', '^', 'raiz'].includes(tk[p - 1].t))) falha('Números naturais não são negativos: não ponha o sinal − na frente de um número.');
      if (t.t === 'fecha') falha(`Há um «${t.k}» sem o «${FECHA_ABRE[t.k]}» que abre.`);
      falha(p === 0 ? `A expressão não pode começar com «${desc(t)}»: comece com um número.` : `Falta um número entre «${desc(tk[p - 1])}» e «${desc(t)}».`);
    }
    try {
      const arvore = expr();
      if (p < tk.length) {
        const t = tk[p];
        if (t.t === 'fecha') falha(`Há um «${t.k}» a mais, sem o «${FECHA_ABRE[t.k]}» que abre.`);
        falha(`Falta o sinal da operação entre «${desc(tk[p - 1])}» e «${desc(t)}».`);
      }
      return { arvore };
    } catch (e) { if (e && e.erroExpr) return { erro: e.erroExpr }; throw e; }
  }
  // Pedaços do texto da expressão; o nó `marca` (a próxima conta) sai em destaque ({ txt, d: true }).
  function pedacosExpr(no, marca) {
    const out = [];
    const put = (txt, d) => { const u = out[out.length - 1]; if (u && u.d === d) u.txt += txt; else out.push({ txt, d }); };
    (function vis(n, d) {
      d = d || n === marca;
      if (n.t === 'num') put(fmtInt(n.v), d);
      else if (n.t === 'grupo') { put(n.k, d); vis(n.a, d); put(ABRE_FECHA[n.k], d); }
      else if (n.t === 'raiz') { put('√', d); vis(n.a, d); }
      else if (n.t === 'pot') { vis(n.a, d); put(sobrescrito(n.e), d); }
      else { vis(n.a, d); put(' ' + n.op + ' ', d); vis(n.b, d); }
    })(no, false);
    return out;
  }
  function textoExpr(no) { return pedacosExpr(no, null).map(p => p.txt).join(''); }
  // O grupo (com conta dentro) mais interno; entre dois do mesmo nível, o da esquerda.
  function grupoInterno(n, prof) {
    let achado = null;
    (function vis(x) {
      if (achado || x.t === 'num') return;
      if (x.t === 'grupo') { achado = grupoInterno(x.a, (prof || 0) + 1) || { g: x, prof: prof || 0 }; return; }
      if (x.t === 'raiz' || x.t === 'pot') vis(x.a);
      else { vis(x.a); vis(x.b); }
    })(n);
    return achado;
  }
  // A próxima conta, na ordem da escola: o grupo mais de dentro; nele, potências e raízes; depois × e ÷;
  // por último + e −; empates, da esquerda para a direita.
  function proximaConta(arvore) {
    const gi = grupoInterno(arvore), g = gi ? gi.g : null, nivel = g ? g.a : arvore;
    let pot = null, mult = null, soma = null, temSoma = false;
    (function vis(x) { // em ordem: da esquerda para a direita
      if (x.t === 'num') return;
      if (x.t === 'raiz' || x.t === 'pot') { vis(x.a); if (!pot && x.a.t === 'num') pot = x; return; }
      vis(x.a);
      if (x.op === '+' || x.op === '−') temSoma = true;
      if (x.a.t === 'num' && x.b.t === 'num') {
        if ((x.op === '×' || x.op === '÷') && !mult) mult = x;
        if ((x.op === '+' || x.op === '−') && !soma) soma = x;
      }
      vis(x.b);
    })(nivel);
    const no = pot || mult || soma;
    return { no, grupo: g, aninhado: !!gi && gi.prof > 0, temSoma, tipo: pot ? (pot.t === 'raiz' ? 'raiz' : 'pot') : mult ? 'mult' : 'soma' };
  }
  function raizInteira(v) {
    let s = Math.floor(Math.sqrt(v));
    while (s * s > v) s--;
    while ((s + 1) * (s + 1) <= v) s++;
    return s;
  }
  // Faz uma conta cujos termos já são números: { v, conta } ou { erro } (o resultado tem de ser natural).
  function fazerConta(no) {
    const grande = t => ({ erro: `${t} passa de 15 algarismos: o computador já não guarda o resultado exato.` });
    if (no.t === 'raiz') {
      const v = no.a.v, s = raizInteira(v);
      if (s * s === v) return { v: s, conta: `√${fmtInt(v)} = ${fmtInt(s)}`, nota: `${fmtInt(s)} × ${fmtInt(s)} = ${fmtInt(v)}` };
      return { erro: `√${fmtInt(v)} não é exata: ${fmtInt(s)}² = ${fmtInt(s * s)} e ${fmtInt(s + 1)}² = ${fmtInt((s + 1) * (s + 1))}; nenhum número natural vezes ele mesmo dá ${fmtInt(v)}.` };
    }
    if (no.t === 'pot') {
      const b = no.a.v, e = no.e, txt = fmtInt(b) + sobrescrito(e);
      if (b === 0 && e === 0) return { erro: '0⁰ não tem valor definido: use outro expoente.' };
      let r = 1;
      if (b <= 1) r = e === 0 ? 1 : b;
      else for (let k = 0; k < e; k++) { r *= b; if (r > LIMITE_INTEIRO) return grande(txt); }
      const prod = e >= 2 && e <= 6 ? ' = ' + Array(e).fill(fmtInt(b)).join(' × ') : '';
      return { v: r, conta: `${txt}${prod} = ${fmtInt(r)}` };
    }
    const a = no.a.v, b = no.b.v, txt = `${fmtInt(a)} ${no.op} ${fmtInt(b)}`;
    let r;
    if (no.op === '+') r = a + b;
    else if (no.op === '×') r = a * b;
    else if (no.op === '−') {
      if (a < b) return { erro: `${txt} não dá um número natural: ${fmtInt(b)} é maior que ${fmtInt(a)}.` };
      r = a - b;
    } else {
      if (b === 0) return { erro: `${txt}: não existe divisão por zero.` };
      if (a % b !== 0) return { erro: `${txt} não é exata: dá ${fmtInt(Math.floor(a / b))} e sobra ${fmtInt(a % b)}. Aqui cada conta tem de dar um número natural.` };
      r = a / b;
    }
    if (r > LIMITE_INTEIRO) return grande(txt);
    return { v: r, conta: `${txt} = ${fmtInt(r)}` };
  }
  function trocarNo(x, alvo, novo) { // copia a árvore com `alvo` trocado; grupo que vira número perde os parênteses
    if (x === alvo) return novo;
    if (x.t === 'num') return x;
    if (x.t === 'grupo') { const a = trocarNo(x.a, alvo, novo); return a.t === 'num' ? a : (a === x.a ? x : { t: 'grupo', k: x.k, a }); }
    if (x.t === 'raiz' || x.t === 'pot') { const a = trocarNo(x.a, alvo, novo); return a === x.a ? x : Object.assign({}, x, { a }); }
    const a = trocarNo(x.a, alvo, novo), b = trocarNo(x.b, alvo, novo);
    return a === x.a && b === x.b ? x : { t: 'op', op: x.op, a, b };
  }
  const NOME_CONTA = { pot: 'a potência', raiz: 'a raiz quadrada', '×': 'a multiplicação', '÷': 'a divisão', '+': 'a adição', '−': 'a subtração' };
  function porquePasso(pc) {
    const nome = NOME_CONTA[pc.tipo === 'mult' || pc.tipo === 'soma' ? pc.no.op : pc.tipo];
    const dentro = pc.grupo ? `Primeiro o que está dentro ${pc.grupo.k === '(' ? 'dos parênteses' : pc.grupo.k === '[' ? 'dos colchetes' : 'das chaves'}${pc.aninhado ? ' (os mais de dentro vêm antes)' : ''}. Dentro deles, ` : '';
    const regra = {
      pot: 'potências e raízes vêm antes de × e ÷',
      raiz: 'raízes e potências vêm antes de × e ÷',
      mult: pc.temSoma ? 'sem potência nem raiz, × e ÷ vêm antes de + e −; entre eles, da esquerda para a direita' : 'só há × e ÷: da esquerda para a direita',
      soma: pc.grupo ? 'só há + e −: da esquerda para a direita' : 'só sobraram + e −: da esquerda para a direita',
    }[pc.tipo];
    const frase = dentro + regra;
    return frase[0].toUpperCase() + frase.slice(1) + `. Faço ${nome}.`;
  }
  // Todas as etapas: [{ antes (pedaços, com a conta em destaque), conta, depois, tipo, porque }] e o valor;
  // se uma conta não der número natural, a etapa traz o erro e a expressão para ali.
  function passosExpressao(arvore) {
    const passos = [];
    let atual = arvore;
    while (atual.t !== 'num' && passos.length < 200) {
      const pc = proximaConta(atual), r = fazerConta(pc.no), antes = pedacosExpr(atual, pc.no);
      if (r.erro) { passos.push({ antes, erro: r.erro, tipo: pc.tipo }); return { passos, erro: r.erro, valor: null }; }
      atual = trocarNo(atual, pc.no, { t: 'num', v: r.v });
      passos.push({ antes, conta: r.conta, nota: r.nota || '', depois: textoExpr(atual), tipo: pc.tipo, op: pc.no.op || pc.tipo, grupo: pc.grupo ? pc.grupo.k : null, porque: porquePasso(pc), v: r.v });
    }
    return { passos, erro: null, valor: atual.v };
  }
  // O erro comum: parênteses, potências e raízes certos, mas + − × ÷ feitos da esquerda para a direita,
  // sem olhar a prioridade. Contas em frações exatas (pode dar decimal ou negativo): { ok, num, den, contas, mistura }.
  function esquerdaParaDireita(arvore) {
    const contas = [];
    let mistura = false;
    const fr = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; };
    const txtFr = f => fracaoOuDecimal(f.n, f.d);
    function val(x) {
      if (x.t === 'num') return { n: x.v, d: 1 };
      if (x.t === 'grupo') return val(x.a);
      if (x.t === 'raiz') {
        const a = val(x.a); if (!a || a.d !== 1 || a.n < 0) return null;
        const s = raizInteira(a.n); if (s * s !== a.n) return null;
        contas.push(`√${txtFr(a)} = ${fmtInt(s)}`); return { n: s, d: 1 };
      }
      if (x.t === 'pot') {
        const a = val(x.a); if (!a) return null;
        let n = 1, d = 1;
        for (let k = 0; k < x.e; k++) { n *= a.n; d *= a.d; if (Math.abs(n) > LIMITE_INTEIRO || d > LIMITE_INTEIRO) return null; }
        const r = fr(n, d); contas.push(`${txtFr(a)}${sobrescrito(x.e)} = ${txtFr(r)}`); return r;
      }
      const seq = [];
      (function cadeia(y) { if (y.t === 'op') { cadeia(y.a); seq.push(y.op); cadeia(y.b); } else seq.push(y); })(x);
      const ops = seq.filter((_, i) => i % 2 === 1);
      if (ops.some(o => o === '+' || o === '−') && ops.some(o => o === '×' || o === '÷')) mistura = true;
      let acc = val(seq[0]);
      for (let i = 1; i < seq.length && acc; i += 2) {
        const b = val(seq[i + 1]); if (!b) return null;
        let r;
        if (seq[i] === '+') r = fr(acc.n * b.d + b.n * acc.d, acc.d * b.d);
        else if (seq[i] === '−') r = fr(acc.n * b.d - b.n * acc.d, acc.d * b.d);
        else if (seq[i] === '×') r = fr(acc.n * b.n, acc.d * b.d);
        else { if (b.n === 0) return null; r = fr(acc.n * b.d, acc.d * b.n); }
        if (Math.abs(r.n) > LIMITE_INTEIRO || r.d > LIMITE_INTEIRO) return null;
        contas.push(`${txtFr(acc)} ${seq[i]} ${txtFr(b)} = ${txtFr(r)}`);
        acc = r;
      }
      return acc;
    }
    const v = val(arvore);
    return v ? { ok: true, num: v.n, den: v.d, texto: txtFr(v), contas, mistura } : { ok: false, contas, mistura };
  }
  // Fração exata como decimal quando termina (até 6 casas): 55/2 → "27,5"; senão "7/3"; negativo com "−".
  function fracaoOuDecimal(n, d) {
    if (d === 1) return (n < 0 ? MENOS : '') + fmtInt(Math.abs(n));
    let q = d, c2 = 0, c5 = 0;
    while (q % 2 === 0) { q /= 2; c2++; }
    while (q % 5 === 0) { q /= 5; c5++; }
    const c = Math.max(c2, c5);
    return q === 1 && c <= 6 ? Lab.fmt(n / d, c) : fracaoBR(n, d);
  }

  // ---- Caixas da cooperativa: arranjo (filas × colunas × camadas) e repartir com resto ----
  function contaArranjo(f, c, k) {
    const camada = f * c, total = camada * k;
    return { camada, total, desenha: total <= TETO_ARRANJO && Math.max(f, c, k) <= TETO_LADO_ARRANJO,
      texto: k === 1 ? `${fmtInt(f)} × ${fmtInt(c)} = ${fmtInt(total)}` : `${fmtInt(f)} × ${fmtInt(c)} × ${fmtInt(k)} = ${fmtInt(total)}` };
  }
  // N itens em caixas de c (como = 'caixas') ou repartidos igualmente entre c grupos (como = 'grupos').
  function repartir(N, c, como) {
    const q = Math.floor(N / c), r = N - q * c;
    const out = { N, c, como, q, r, exata: r === 0, conferencia: `${fmtInt(q)} × ${fmtInt(c)} + ${fmtInt(r)} = ${fmtInt(N)}` };
    out.divisao = `${fmtInt(N)} ÷ ${fmtInt(c)} = ${fmtInt(q)}` + (r ? `, resto ${fmtInt(r)}` : ' (exata)');
    if (como === 'grupos') {
      out.caixasDesenho = c; // um grupo por caixa, cada um com q itens; os r que sobram ficam do lado
      out.leituras = [`${c === 1 ? 'O único grupo fica' : `Cada um dos ${fmtInt(c)} grupos fica`} com ${fmtInt(q)} ${q === 1 ? 'item' : 'itens'}.`,
        r ? `${r === 1 ? 'Sobra 1 item' : `Sobram ${fmtInt(r)} itens`}: não dá para dar mais 1 a cada grupo (o resto é menor que ${fmtInt(c)}).` : 'Não sobra nada: a divisão é exata.'];
    } else {
      out.necessarias = q + (r ? 1 : 0);
      out.faltam = r ? c - r : 0;
      out.caixasDesenho = out.necessarias;
      out.leituras = r ? [
        `${r === 1 ? 'Sobra 1 item' : `Sobram ${fmtInt(r)} itens`} (${fmtInt(q)} ${q === 1 ? 'caixa cheia' : 'caixas cheias'}).`,
        `Para levar todos, precisa de mais uma caixa: ${fmtInt(q)} + 1 = ${fmtInt(q + 1)} caixas (arredonda para cima).`,
        `${out.faltam === 1 ? 'Falta 1 item' : `Faltam ${fmtInt(out.faltam)} itens`} para encher a última caixa: ${fmtInt(c)} − ${fmtInt(r)} = ${fmtInt(out.faltam)}.`,
      ] : [`Não sobra nada: ${fmtInt(q)} ${q === 1 ? 'caixa cheia' : 'caixas cheias'}, sem caixa incompleta.`,
        `${fmtInt(N)} é múltiplo de ${fmtInt(c)} (e ${fmtInt(c)} é divisor de ${fmtInt(N)}): ${fmtInt(N)} = ${fmtInt(q)} × ${fmtInt(c)}.`];
      out.multiplos = q === 0 ? `Nenhum múltiplo de ${fmtInt(c)} (além do 0) chega até ${fmtInt(N)}.`
        : `Múltiplos de ${fmtInt(c)} de 1 até ${fmtInt(N)}: ${q <= 6 ? Array.from({ length: q }, (_, i) => fmtInt((i + 1) * c)).join(', ') : `${fmtInt(c)}, ${fmtInt(2 * c)}, …, ${fmtInt(q * c)}`} — ${q === 1 ? 'é 1' : `são ${fmtInt(q)}`} (o quociente).`;
    }
    return out;
  }

  // ---- Modelo de barras ----
  // tipo 'partes' (v.partes[], v.todo; pedido 'todo' ou o índice da parte), 'comparar' (v.menor, v.maior, v.dif;
  // pedido 'menor' | 'maior' | 'dif' | 'total') e 'vezes' (v.unidade, v.vezes, v.extra, v.maior, v.total; pedido
  // 'maior' | 'total' | 'unidade' (sabendo a maior) | 'unidadeT' (sabendo o total)). Devolve os valores todos,
  // as contas (na ordem) e a resposta, ou { erro }.
  function dadosDasBarras(tipo, pedido, n) {
    if (tipo === 'partes') return pedido === 'todo' ? Array.from({ length: n }, (_, i) => 'p' + i) : ['todo'].concat(Array.from({ length: n }, (_, i) => 'p' + i).filter(k => k !== 'p' + pedido));
    if (tipo === 'comparar') return { maior: ['menor', 'dif'], menor: ['maior', 'dif'], dif: ['menor', 'maior'], total: ['menor', 'dif'] }[pedido];
    return { maior: ['unidade', 'vezes', 'extra'], total: ['unidade', 'vezes', 'extra'], unidade: ['maior', 'vezes', 'extra'], unidadeT: ['total', 'vezes', 'extra'] }[pedido];
  }
  function resolverBarras(tipo, v, pedido) {
    const I = fmtInt, contas = [];
    if (tipo === 'partes') {
      const n = v.partes.length;
      if (pedido === 'todo') {
        const todo = v.partes.reduce((s, x) => s + x, 0);
        contas.push(`${v.partes.map(I).join(' + ')} = ${I(todo)}`);
        return { partes: v.partes.slice(), todo, contas, resposta: todo, nomeResposta: 'o todo' };
      }
      const outras = v.partes.filter((_, i) => i !== pedido), soma = outras.reduce((s, x) => s + x, 0);
      if (soma > v.todo) return { erro: `As partes que já se sabe somam ${I(soma)}, mais que o todo (${I(v.todo)}): a parte que falta não pode ser negativa. Confira os números.` };
      if (outras.length > 1) contas.push(`${outras.map(I).join(' + ')} = ${I(soma)}`);
      const x = v.todo - soma;
      contas.push(`${I(v.todo)} − ${I(soma)} = ${I(x)}`);
      const partes = v.partes.slice(); partes[pedido] = x;
      return { partes, todo: v.todo, contas, resposta: x, nomeResposta: `a parte ${pedido + 1}` };
    }
    if (tipo === 'comparar') {
      let { menor, maior, dif } = v;
      if (pedido === 'maior' || pedido === 'total') { maior = menor + dif; contas.push(`${I(menor)} + ${I(dif)} = ${I(maior)}`); }
      else if (pedido === 'menor') {
        if (dif > maior) return { erro: `A diferença (${I(dif)}) não pode ser maior que a barra maior (${I(maior)}).` };
        menor = maior - dif; contas.push(`${I(maior)} − ${I(dif)} = ${I(menor)}`);
      } else {
        if (menor > maior) return { erro: `A barra maior (${I(maior)}) tem de ser pelo menos do tamanho da menor (${I(menor)}).` };
        dif = maior - menor; contas.push(`${I(maior)} − ${I(menor)} = ${I(dif)}`);
      }
      const total = menor + maior;
      if (pedido === 'total') contas.push(`${I(menor)} + ${I(maior)} = ${I(total)}`);
      const resposta = { menor, maior, dif, total }[pedido];
      return { menor, maior, dif, total, contas, resposta, nomeResposta: { menor: 'a barra menor', maior: 'a barra maior', dif: 'a diferença', total: 'o total dos dois' }[pedido] };
    }
    // vezes
    const k = v.vezes, e = v.extra;
    if (k < 1) return { erro: 'Use pelo menos 1 vez (a barra maior é feita de pedaços iguais à menor).' };
    let { unidade, maior, total } = v;
    if (pedido === 'maior' || pedido === 'total') {
      maior = k * unidade + e;
      contas.push(`${I(k)} × ${I(unidade)} = ${I(k * unidade)}`);
      if (e) contas.push(`${I(k * unidade)} + ${I(e)} = ${I(maior)}`);
      total = unidade + maior;
      if (pedido === 'total') contas.push(`${I(unidade)} + ${I(maior)} = ${I(total)}`);
    } else {
      const conhecido = pedido === 'unidade' ? maior : total, partesIguais = pedido === 'unidade' ? k : k + 1;
      if (e > conhecido) return { erro: `O extra (${I(e)}) não pode passar de ${pedido === 'unidade' ? 'a barra maior' : 'o total'} (${I(conhecido)}).` };
      const resto = conhecido - e;
      if (e) contas.push(`${I(conhecido)} − ${I(e)} = ${I(resto)}`);
      if (pedido === 'unidadeT') contas.push(`${I(k)} + 1 = ${I(k + 1)} partes iguais`);
      if (resto % partesIguais) return { erro: `${I(resto)} ÷ ${I(partesIguais)} não é exata (sobra ${I(resto % partesIguais)}): com esses números a unidade não é um número natural.` };
      unidade = resto / partesIguais;
      contas.push(`${I(resto)} ÷ ${I(partesIguais)} = ${I(unidade)}`);
      maior = k * unidade + e; total = unidade + maior;
    }
    const resposta = { maior, total, unidade, unidadeT: unidade }[pedido];
    return { unidade, vezes: k, extra: e, maior, total, contas, resposta, nomeResposta: { maior: 'a barra maior', total: 'o total dos dois', unidade: 'a barra menor (1 parte)', unidadeT: 'a barra menor (1 parte)' }[pedido] };
  }

  // ---- Potência e raiz com blocos ----
  function contaPotencia(n, e) { // e = 2 (quadrado) ou 3 (cubo)
    const v = e === 2 ? n * n : n * n * n;
    if (v > LIMITE_INTEIRO) return { erro: `${fmtInt(n)}${sobrescrito(e)} passa de 15 algarismos: use um número menor.` };
    return { v, texto: `${fmtInt(n)}${sobrescrito(e)} = ${Array(e).fill(fmtInt(n)).join(' × ')} = ${fmtInt(v)}`, desenha: n <= (e === 2 ? TETO_QUADRADO : TETO_CUBO) };
  }
  function contaRaiz(N) {
    const s = raizInteira(N), exata = s * s === N;
    const out = { N, s, exata, desenha: s <= TETO_QUADRADO, sobra: N - s * s, falta: exata ? 0 : (s + 1) * (s + 1) - N };
    out.texto = exata ? `√${fmtInt(N)} = ${fmtInt(s)}, porque ${fmtInt(s)} × ${fmtInt(s)} = ${fmtInt(N)}`
      : `√${fmtInt(N)} não é exata: ${fmtInt(s)}² = ${fmtInt(s * s)} < ${fmtInt(N)} < ${fmtInt((s + 1) * (s + 1))} = ${fmtInt(s + 1)}²`;
    return out;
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
  // Fase 7c: a tecla 0 na reta volta ao intervalo com que o número atual abriu: o "Ver tudo" dele
  // (−100 a 100, ou a régua que cresceu para caber o número digitado) ou, no modo aula, o intervalo que
  // a pergunta preparou. Antes a reta era "vista fixa" e o 0 não fazia nada depois de mover ou dar zoom.
  function guardarVistaPadraoReta() { state.viewPadrao.center = state.view.center; state.viewPadrao.halfWidth = state.view.halfWidth; }
  function voltarVistaReta() {
    const minHW = state.target ? minHalfWidthFor(state.target, R.divisoes) : PASSO_MINIMO * R.divisoes / 2;
    state.view.center = state.viewPadrao.center;
    state.view.halfWidth = THREE.MathUtils.clamp(state.viewPadrao.halfWidth, minHW, Math.max(minHW, limiteReta()));
    rebuild();
  }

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
    guardarVistaPadraoReta();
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

  // ================= MMC e MDC (Fase 4c): sapos na reta, piso com lajotas, fatores primos =================
  // Princípio das três cenas: a turma aposta antes, o laboratório mostra depois. Tudo é desenhado sob
  // demanda: os pulos, a queda das lajotas e os cortes de Euclides só pedem desenho enquanto andam.
  state.tab = 'reta'; // which TOP-LEVEL tab is active
  state.mmcmdc = {
    mode: 'mmc', // 'mmc' = sapos · 'mdc' = piso · 'fatores' = dois círculos
    sapos: { pulos: [4, 6], reserva: [4, 6, 3], pos: [0, 0], pegadas: [[0], [0]], encontros: [], janela: 12,
      aposta: null, noFim: false, msg: '', chaveQuadro: '' },
    piso: { a: 24, b: 36, lajota: null, cair: false, aposta: null, revelado: false, euclides: null, msg: '', chaveQuadro: '' },
    fat: { a: 24, b: 36, passo: 0, chaveQuadro: '' },
  };
  // Cor 0xRRGGBB → 'rgba(r,g,b,a)' (rótulos e textos coloridos das frações)
  function corCss(hex, alpha) {
    const r = (hex >> 16) & 255, g = (hex >> 8) & 255, b = hex & 255;
    return `rgba(${r},${g},${b},${alpha})`;
  }
  function matBasico(cor, op) {
    op = op || {};
    const key = 'basico|' + cor + '|' + JSON.stringify(op);
    let m = cacheMateriais.get(key);
    if (!m) { m = compartilhar(new THREE.MeshBasicMaterial(Object.assign({ color: cor }, op))); cacheMateriais.set(key, m); }
    return m;
  }
  function geoCompartilhada(chave, criar) {
    let g = cacheGeometrias.get(chave);
    if (!g) { g = compartilhar(criar()); cacheGeometrias.set(chave, g); }
    return g;
  }
  const geoEsfera = () => geoCompartilhada('esfera', () => new THREE.SphereGeometry(1, 18, 12));
  const geoCirculo = () => geoCompartilhada('circulo', () => new THREE.CircleGeometry(1, 24));
  const geoPlano = () => geoCompartilhada('plano', () => new THREE.PlaneGeometry(1, 1));
  function linhas(group, pontos, cor, opacidade) { // pontos: [x1,y1,z1, x2,y2,z2, …] aos pares
    if (!pontos.length) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pontos, 3));
    const l = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: cor, transparent: opacidade < 1, opacity: opacidade }));
    group.add(l);
    return l;
  }
  // Rótulo que não passa de `larguraMax` (unidades do mundo): encolhe se o texto for comprido.
  function rotuloQueCabe(text, op, larguraMax) {
    const w = larguraRotuloMundo(text, op.fontSize || 54, op.scale || 1);
    const o = Object.assign({}, op);
    if (larguraMax && w > larguraMax) o.scale = (op.scale || 1) * larguraMax / w;
    return makeTextSprite(text, o);
  }
  // 2D de frente (e 3D com a mesma distância, de cima e um pouco de lado) para a caixa caber.
  function enquadrarFrente(caixa, dir3D, folga) {
    const tan = tanMeioFov();
    const cx = (caixa.x0 + caixa.x1) / 2, cy = (caixa.y0 + caixa.y1) / 2;
    const hw = (caixa.x1 - caixa.x0) / 2, hh = (caixa.y1 - caixa.y0) / 2;
    const dist = Math.max(hh / tan, hw / (tan * REF_ASPECTO)) * (folga || 1.12);
    const d = dir3D.clone().normalize();
    posicionarCamera(cx + d.x * dist, cy + d.y * dist, d.z * dist, cx, cy, 0);
  }
  // Rótulos da reta: 0,45 de altura (o sapo tem 1,1 de comprimento); no celular, 0,59 (a reta escreve
  // de 2 em 2 se não couberem todos).
  function escRotulo() { return telaEstreita.matches ? 1.75 : 1.35; }

  // ---------------- Cena 1 — MMC: sapos na reta ----------------
  // Cada sapo tem o seu degrau (como uma arquibancada): de frente, as fileiras ficam uma acima da
  // outra com as mesmas casas, e as pegadas de cada um ficam no seu degrau. A reta tem sempre o mesmo
  // comprimento no desenho: quando os sapos vão longe, as casas encolhem (a câmera não muda).
  const SAPOS = [
    { nome: 'verde', cor: 0x3ecf8e, escuro: 0x1c8a57, css: '#3ecf8e' },
    { nome: 'laranja', cor: 0xffa94d, escuro: 0xc8701a, css: '#ffa94d' },
    { nome: 'roxo', cor: 0xc084fc, escuro: 0x8b4fd0, css: '#c084fc' },
  ];
  const COR_DEGRAU = [0x2b4f8a, 0x24467d, 0x1e3c6c];
  const RETA_L = 12, DEGRAU_T = 1.8, DEGRAU_D = 1.2, MARGEM_RETA = 0.8, TAM_SAPO = 1.25;
  const DIR_3D_SAPOS = new THREE.Vector3(0.16, 0.42, 0.89);
  let sapoRefs = null;   // { sapos: [Group] } da cena atual (os pulos só mexem neles, sem refazer a cena)
  let sapoAnim = null;   // pulo em andamento
  let contaSaposCache = { chave: '', c: null };
  function saposSt() { return state.mmcmdc.sapos; }
  function contaSaposAtual() {
    const st = saposSt(), k = st.pulos.join(',');
    if (contaSaposCache.chave !== k) contaSaposCache = { chave: k, c: contaSapos(st.pulos) };
    return contaSaposCache.c;
  }
  function mmcSaposTexto() { const c = contaSaposAtual(); return c.mmc.num !== null ? fmtInt(c.mmc.num) : fmtBig(c.mmc.big); }
  function topoDegrau(k) { return (k + 1) * DEGRAU_T; }
  function zDegrau(k) { return -k * DEGRAU_D; }
  function frenteDegrau(k) { return zDegrau(k) + DEGRAU_D / 2; }
  // x de uma casa da reta (0 na ponta esquerda). Sem janela numérica (MMC maior que o inteiro exato),
  // só o 0 e o encontro têm lugar: o encontro fica a 1/1,1 da reta.
  function xDaCasa(n) {
    const st = saposSt();
    if (!st.janela) return -RETA_L / 2 + (n === 0 ? 0 : RETA_L / 1.1);
    return -RETA_L / 2 + (n / st.janela) * RETA_L;
  }
  function xDoEncontro() { const c = contaSaposAtual(); return c.mmc.num !== null ? xDaCasa(c.mmc.num) : xDaCasa(1); }
  function alturaArco(dx) { return Math.min(DEGRAU_T - 0.78, 0.3 + 0.35 * Math.abs(dx)); } // o arco não chega nas pegadas do degrau de cima

  function makeSapo(k) {
    const c = SAPOS[k], g = new THREE.Group();
    const parte = (cor, sx, sy, sz, x, y, z) => {
      const m = new THREE.Mesh(geoEsfera(), matCor(cor, { roughness: 0.5, metalness: 0.05 }));
      m.scale.set(sx, sy, sz); m.position.set(x, y, z); g.add(m); return m;
    };
    parte(c.cor, 0.45, 0.28, 0.36, 0, 0.29, 0);               // corpo
    parte(0xf3efc8, 0.3, 0.17, 0.27, 0.13, 0.2, 0);           // barriga
    [-1, 1].forEach(lado => {
      parte(c.escuro, 0.24, 0.12, 0.15, -0.2, 0.12, 0.3 * lado); // perna de trás
      parte(c.escuro, 0.09, 0.05, 0.08, 0.3, 0.04, 0.2 * lado);  // pata da frente
      parte(0xffffff, 0.12, 0.12, 0.12, 0.24, 0.55, 0.15 * lado); // olho
      parte(0x0a1c3a, 0.06, 0.06, 0.06, 0.32, 0.57, 0.17 * lado); // pupila
    });
    parte(0x0a1c3a, 0.02, 0.018, 0.17, 0.43, 0.3, 0);          // boca
    g.scale.setScalar(TAM_SAPO);
    g.userData.sapo = k;
    return g;
  }

  // Números escritos na reta: de passo em passo, sem se encostar.
  function rotulosDaReta() {
    const st = saposSt();
    if (!st.janela) return { lista: [{ n: 0, x: xDaCasa(0), texto: '0' }, { n: null, x: xDoEncontro(), texto: mmcSaposTexto() }] };
    const largura = larguraRotuloMundo(fmtInt(st.janela), 40, escRotulo());
    const passo = passoRotulos(st.janela, largura * 1.3 / (RETA_L / st.janela));
    const out = [];
    for (let n = 0; n <= st.janela; n += passo) out.push({ n, x: xDaCasa(n), texto: fmtInt(n) });
    return { lista: out, passo };
  }

  function buildSaposGroup() {
    const g = new THREE.Group();
    const st = saposSt(), c = contaSaposAtual(), n = st.pulos.length;
    const w = st.janela ? RETA_L / st.janela : 0; // largura de uma casa no desenho
    const xEsq = -RETA_L / 2 - MARGEM_RETA, xDir = RETA_L / 2 + MARGEM_RETA;
    const topo = topoDegrau(n - 1);
    // degraus e a reta (a borda de cima de cada degrau)
    for (let k = 0; k < n; k++) {
      const degrau = new THREE.Mesh(geoCaixa(xDir - xEsq, topoDegrau(k), DEGRAU_D), matCor(COR_DEGRAU[k], { roughness: 0.85, metalness: 0.05 }));
      degrau.position.set(0, topoDegrau(k) / 2, zDegrau(k));
      g.add(degrau);
      const borda = new THREE.Mesh(geoCaixa(RETA_L + 0.1, 0.05, 0.05), matBasico(0xfdf9f1));
      borda.position.set(0, topoDegrau(k), frenteDegrau(k));
      g.add(borda);
    }
    // casas: marquinhas no alto de cada degrau, guias verticais e os números embaixo
    const rot = rotulosDaReta();
    const lista = rot.lista;
    const marcas = [], guias = [];
    const casasMarcadas = st.janela && st.janela <= 120 && c.desenha ? Array.from({ length: st.janela + 1 }, (_, i) => i) : lista.filter(r => r.n !== null).map(r => r.n);
    for (let k = 0; k < n; k++) {
      const yT = topoDegrau(k), zF = frenteDegrau(k) + 0.006;
      casasMarcadas.forEach(m => { const x = xDaCasa(m); marcas.push(x, yT - 0.14, zF, x, yT, zF); });
      lista.forEach(r => { guias.push(r.x, k * DEGRAU_T + (k ? 0 : 0.02), zF, r.x, yT - 0.14, zF); });
    }
    linhas(g, marcas, 0xfdf9f1, 0.85);
    linhas(g, guias, 0x8fa8d6, 0.22);
    lista.forEach(r => {
      const lbl = makeTextSprite(r.texto, { color: '#ffffff', bg: 'rgba(10,28,58,0.92)', fontSize: 40, bold: true, scale: escRotulo() });
      lbl.position.set(r.x, -0.42, frenteDegrau(0) + 0.05);
      lbl.userData.casa = r.n;
      g.add(lbl);
    });
    // pegadas: palma + 3 dedos (círculos) na frente do degrau de cada sapo, em cada casa onde caiu
    if (c.desenha) {
      const r0 = Math.max(0.05, Math.min(0.26, 0.42 * w));
      const dedos = [[0, 0, 1], [-0.72, 1.0, 0.42], [0, 1.22, 0.42], [0.72, 1.0, 0.42]];
      st.pulos.forEach((_, k) => {
        const casas = st.pegadas[k].slice(1);
        if (!casas.length) return;
        const mesh = new THREE.InstancedMesh(geoCirculo(), matBasico(SAPOS[k].cor), casas.length * 4);
        const m4 = new THREE.Matrix4(), yP = topoDegrau(k) - 0.42, zP = frenteDegrau(k) + 0.02;
        casas.forEach((casa, i) => dedos.forEach(([dx, dy, s], j) => {
          m4.makeScale(r0 * s, r0 * s, 1); m4.setPosition(xDaCasa(casa) + dx * r0, yP + dy * r0, zP);
          mesh.setMatrixAt(i * 4 + j, m4);
        }));
        mesh.instanceMatrix.needsUpdate = true;
        mesh.frustumCulled = false;
        mesh.userData.pegadasDoSapo = k; mesh.userData.casas = casas.slice();
        g.add(mesh);
        // o caminho dos pulos (arcos)
        const arcos = [], pts = st.pegadas[k];
        for (let i = 1; i < pts.length; i++) {
          const xa = xDaCasa(pts[i - 1]), xb = xDaCasa(pts[i]), h = alturaArco(xb - xa), y0 = topoDegrau(k) + 0.04;
          for (let s = 0; s < 10; s++) {
            const t0 = s / 10, t1 = (s + 1) / 10;
            arcos.push(xa + (xb - xa) * t0, y0 + h * 4 * t0 * (1 - t0), zDegrau(k), xa + (xb - xa) * t1, y0 + h * 4 * t1 * (1 - t1), zDegrau(k));
          }
        }
        linhas(g, arcos, SAPOS[k].cor, 0.6);
      });
    } else if (st.noFim) {
      st.pulos.forEach((_, k) => {
        const xa = xDaCasa(0), xb = xDoEncontro(), h = alturaArco(xb - xa), y0 = topoDegrau(k) + 0.04, arcos = [];
        for (let s = 0; s < 24; s++) { const t0 = s / 24, t1 = (s + 1) / 24; arcos.push(xa + (xb - xa) * t0, y0 + h * 4 * t0 * (1 - t0), zDegrau(k), xa + (xb - xa) * t1, y0 + h * 4 * t1 * (1 - t1), zDegrau(k)); }
        linhas(g, arcos, SAPOS[k].cor, 0.6);
      });
    }
    // encontros: a casa acende em todos os degraus (o 1º forte; os seguintes, mais fracos)
    const larguraCaixa = { x0: 0, x1: 0 }; // preenchida abaixo (para os rótulos não saírem da figura)
    const larguraRot = Math.max(...st.pulos.map(v => larguraRotuloMundo(`de ${fmtInt(v)} em ${fmtInt(v)}`, 40, escRotulo())));
    larguraCaixa.x0 = xEsq - 0.25 - larguraRot - 0.2; larguraCaixa.x1 = xDir + 0.2;
    const encontros = c.desenha ? st.encontros.map(e => ({ x: xDaCasa(e), casa: e })) : (st.noFim ? [{ x: xDoEncontro(), casa: c.mmc.num }] : []);
    const lumes = [];
    encontros.forEach((e, j) => {
      for (let k = 0; k < n; k++) {
        const lume = new THREE.Mesh(geoPlano(), matBasico(0xffd93d, { transparent: true, opacity: j === 0 ? 0.5 : 0.24, depthWrite: false }));
        lume.scale.set(Math.max(0.3, 0.9 * w), DEGRAU_T - 0.08, 1);
        lume.position.set(e.x, k * DEGRAU_T + DEGRAU_T / 2, frenteDegrau(k) + 0.012);
        lume.userData.encontro = e.casa; lume.userData.primeiro = j === 0;
        g.add(lume);
      }
      const texto = j === 0 ? `MMC(${st.pulos.map(fmtInt).join(', ')}) = ${c.desenha ? fmtInt(e.casa) : mmcSaposTexto()}` : fmtInt(e.casa);
      const op = j === 0 ? { color: '#3a2900', bg: 'rgba(255,217,61,0.98)', fontSize: 48, bold: true, scale: 1.45 } : { color: '#3a2900', bg: 'rgba(255,217,61,0.72)', fontSize: 40, bold: true, scale: 1.2 };
      const lbl = rotuloQueCabe(texto, op, larguraCaixa.x1 - larguraCaixa.x0);
      const meia = lbl.scale.x / 2;
      let x = Math.min(Math.max(e.x, larguraCaixa.x0 + meia), larguraCaixa.x1 - meia);
      // os encontros seguintes sobem uma fileira se encostariam no rótulo do MMC
      let y = topo + 1.5;
      if (j > 0) { const a = lumes[0]; if (Math.abs(x - a.x) < meia + a.meia + 0.1) y = topo + 2.2; }
      lumes.push({ x, meia });
      lbl.position.set(x, y, frenteDegrau(n - 1) + 0.1);
      lbl.userData.encontro = e.casa;
      g.add(lbl);
    });
    // aposta da turma: rótulo laranja embaixo e um fio laranja na casa apostada
    if (st.aposta !== null) {
      const dentro = st.janela && st.aposta <= st.janela;
      const texto = dentro ? `Aposta: ${fmtInt(st.aposta)}` : `Aposta: ${fmtInt(st.aposta)} (além da reta)`;
      const lbl = makeTextSprite(texto, { color: '#1b1300', bg: 'rgba(240,137,28,0.96)', fontSize: 40, bold: true, scale: 1.2 });
      const meia = lbl.scale.x / 2;
      const x = dentro ? Math.min(Math.max(xDaCasa(st.aposta), larguraCaixa.x0 + meia), larguraCaixa.x1 - meia) : larguraCaixa.x1 - meia;
      lbl.position.set(x, -1.12, frenteDegrau(0) + 0.08);
      lbl.userData.aposta = st.aposta;
      g.add(lbl);
      if (dentro) {
        const fio = [], xa = xDaCasa(st.aposta);
        for (let k = 0; k < n; k++) fio.push(xa, k ? k * DEGRAU_T : -0.78, frenteDegrau(k) + 0.016, xa, topoDegrau(k), frenteDegrau(k) + 0.016);
        linhas(g, fio, 0xf0891c, 1);
      }
    }
    // sapos e o nome de cada degrau
    sapoRefs = { sapos: [] };
    st.pulos.forEach((v, k) => {
      const sapo = makeSapo(k);
      const x = c.desenha ? xDaCasa(st.pos[k]) : (st.noFim ? xDoEncontro() : xDaCasa(0));
      sapo.position.set(x, topoDegrau(k), zDegrau(k));
      g.add(sapo);
      sapoRefs.sapos.push(sapo);
      const lbl = makeTextSprite(`de ${fmtInt(v)} em ${fmtInt(v)}`, { color: '#0a1c3a', bg: SAPOS[k].css, fontSize: 40, bold: true, scale: escRotulo() });
      lbl.position.set(xEsq - 0.25 - lbl.scale.x / 2, k * DEGRAU_T + DEGRAU_T / 2, frenteDegrau(k) + 0.05);
      g.add(lbl);
    });
    const caixa = { x0: larguraCaixa.x0, x1: larguraCaixa.x1, y0: -1.5, y1: topo + 2.6 };
    const chave = n + '|' + caixa.x0.toFixed(3);
    if (st.chaveQuadro !== chave) { st.chaveQuadro = chave; enquadrarFrente(caixa, DIR_3D_SAPOS, 1.14); }
    atualizarTextosSapos();
    return g;
  }

  // ---- pulos (animação) ----
  function reiniciarSapos() {
    sapoAnim = null;
    const st = saposSt(), c = contaSaposAtual();
    st.pos = st.pulos.map(() => 0);
    st.pegadas = st.pulos.map(() => [0]);
    st.encontros = []; st.noFim = false; st.msg = '';
    st.janela = c.desenha ? janelaReta(Math.max(...st.pulos) + 1) : (c.mmc.num !== null ? janelaReta(Math.ceil(c.mmc.num * 1.08)) : null);
  }
  function textoApostaSapos() {
    const st = saposSt();
    if (st.aposta === null) return '';
    const c = contaSaposAtual();
    return BigInt(st.aposta) === c.mmc.big
      ? `Aposta ${fmtInt(st.aposta)}: acertou! 🎉 O primeiro encontro é na casa ${mmcSaposTexto()}.`
      : `Aposta ${fmtInt(st.aposta)}: não foi dessa vez — o primeiro encontro é na casa ${mmcSaposTexto()}.`;
  }
  // Começa um pulo de quem está atrás. `ate` = 'encontro': continua pulando até o próximo encontro.
  function iniciarPulo(ate) {
    const st = saposSt(), c = contaSaposAtual();
    if (!c.desenha) { pularDireto(); return; }
    const quem = quemPula(st.pos);
    const alvos = quem.map(i => st.pos[i] + st.pulos[i]);
    const prox = (st.encontros.length + 1) * c.mmc.num; // próximo encontro
    if (ate && prox > TETO_CASAS) {
      const m = c.mmc.num;
      st.msg = `O próximo encontro seria na casa ${fmtInt(prox)}: passa de ${fmtInt(TETO_CASAS)} casas e não cabe legível na reta. Os próximos são ${fmtInt(prox)}, ${fmtInt(prox + m)}, ${fmtInt(prox + 2 * m)}… (múltiplos do MMC).`;
      atualizarTextosSapos(); return;
    }
    if (Math.max(...alvos) > TETO_CASAS) {
      st.msg = `Daqui em diante os pulos passam da casa ${fmtInt(TETO_CASAS)}: toque em "Recomeçar".`;
      atualizarTextosSapos(); return;
    }
    st.msg = '';
    const precisa = Math.max(...alvos) + 1;
    if (precisa > st.janela) { st.janela = janelaReta(precisa); rebuild(); } // a reta encolhe as casas
    const reduzido = movimentoReduzido();
    let dur = 420;
    if (ate) { const p = passosAteEncontro(st.pos, st.pulos, 2000); dur = Math.max(170, Math.min(420, 6500 / (p ? p.length : 1))); }
    if (reduzido) dur = 140;
    sapoAnim = { ate, t0: performance.now(), dur, arco: !reduzido,
      movers: quem.map((i, k) => ({ i, para: alvos[k], xa: xDaCasa(st.pos[i]), xb: xDaCasa(alvos[k]), base: topoDegrau(i), h: alturaArco(xDaCasa(alvos[k]) - xDaCasa(st.pos[i])) })) };
    atualizarTextosSapos();
    pedirRender();
  }
  // Acima do teto: um pulo só, direto do 0 ao encontro (a reta está em escala).
  function pularDireto() {
    const st = saposSt();
    if (st.noFim) return;
    const reduzido = movimentoReduzido();
    sapoAnim = { direto: true, t0: performance.now(), dur: reduzido ? 140 : 900, arco: !reduzido,
      movers: st.pulos.map((_, i) => ({ i, xa: xDaCasa(0), xb: xDoEncontro(), base: topoDegrau(i), h: alturaArco(xDoEncontro() - xDaCasa(0)) })) };
    pedirRender();
  }
  function animarSapos(agora) {
    const a = sapoAnim;
    const t = Math.min(1, (agora - a.t0) / a.dur);
    const e = a.arco ? t : t * (2 - t);
    if (sapoRefs) a.movers.forEach(m => {
      const s = sapoRefs.sapos[m.i];
      if (!s) return;
      s.position.x = m.xa + (m.xb - m.xa) * e;
      s.position.y = m.base + (a.arco ? m.h * 4 * t * (1 - t) : 0);
    });
    pedirRender();
    if (t >= 1) concluirPulo();
  }
  function concluirPulo() {
    const a = sapoAnim, st = saposSt();
    sapoAnim = null;
    if (!a) return;
    if (a.direto) { st.noFim = true; st.msg = textoApostaSapos(); rebuild(); return; }
    a.movers.forEach(m => { st.pos[m.i] = m.para; st.pegadas[m.i].push(m.para); });
    let novo = false;
    if (seEncontraram(st.pos)) {
      st.encontros.push(st.pos[0]); novo = true;
      if (st.encontros.length === 1) st.msg = textoApostaSapos();
    }
    rebuild();
    if (a.ate && !novo) iniciarPulo(a.ate);
  }
  // Termina na hora o pulo que está no ar (ao trocar de cena, de aba ou no modo aula).
  function pararSapos() { if (sapoAnim) { sapoAnim.ate = null; concluirPulo(); } }
  function pular() {
    if (sapoAnim) return;
    const st = saposSt(), c = contaSaposAtual();
    if (!c.desenha) { if (st.noFim) { st.msg = 'Os sapos já estão no encontro: toque em "Mais encontros" ou em "Recomeçar".'; atualizarTextosSapos(); } else pularDireto(); return; }
    iniciarPulo(null);
  }
  function pularAteOFim() {
    if (sapoAnim) return;
    const st = saposSt(), c = contaSaposAtual();
    if (!c.desenha) { pular(); return; }
    if (st.encontros.length) { st.msg = `Os sapos já se encontraram na casa ${fmtInt(st.encontros[0])}: toque em "Mais encontros" ou em "Recomeçar".`; atualizarTextosSapos(); return; }
    iniciarPulo('encontro');
  }
  function maisEncontros() {
    if (sapoAnim) return;
    const st = saposSt(), c = contaSaposAtual();
    if (!c.desenha) {
      if (!st.noFim) st.msg = 'Primeiro os sapos precisam se encontrar: toque em "Pular até o fim".';
      else { const m = c.mmc.big; st.msg = `Os próximos encontros são ${fmtBig(2n * m)}, ${fmtBig(3n * m)}, ${fmtBig(4n * m)}…: os múltiplos comuns são múltiplos do MMC.`; }
      atualizarTextosSapos(); return;
    }
    if (!st.encontros.length) { st.msg = 'Primeiro os sapos precisam se encontrar: toque em "Pular até o fim".'; atualizarTextosSapos(); return; }
    iniciarPulo('encontro');
  }
  // Sem animação: os sapos já no próximo encontro (preparar do modo aula).
  function saltarAteEncontro() {
    pararSapos();
    const st = saposSt(), c = contaSaposAtual();
    if (!c.desenha) { st.noFim = true; return; }
    const passos = passosAteEncontro(st.pos, st.pulos);
    passos.forEach(p => p.quem.forEach(i => st.pegadas[i].push(p.pos[i])));
    st.pos = passos[passos.length - 1].pos.slice();
    st.encontros.push(st.pos[0]);
    st.janela = Math.max(st.janela, janelaReta(st.pos[0] + 1));
    if (st.encontros.length === 1) st.msg = textoApostaSapos();
  }

  // ---- textos e caixas ----
  function listaPegadasHtml(casas, encontros) {
    const f = v => encontros.includes(v) ? `<b style="color:#ffd93d;">${fmtInt(v)}</b>` : fmtInt(v);
    if (!casas.length) return 'ainda no 0';
    if (casas.length <= 14) return casas.map(f).join(', ');
    return casas.slice(0, 6).map(f).join(', ') + ', …, ' + casas.slice(-5).map(f).join(', ');
  }
  function avisoTetoSapos() {
    const c = contaSaposAtual();
    if (c.desenha) return '';
    return `Com esses pulos o encontro passa de ${fmtInt(TETO_CASAS)} casas ou de ${fmtInt(TETO_PULOS)} pulos: a reta fica em escala, sem pegadas, e os sapos pulam direto para o encontro. A conta vale para qualquer número.`;
  }
  function atualizarTextosSapos() {
    const st = saposSt(), c = contaSaposAtual(), lista = st.pulos.map(fmtInt).join(', ');
    const achou = c.desenha ? st.encontros.length > 0 : st.noFim;
    document.getElementById('sapoStatLinhas').innerHTML = st.pulos.map((v, k) => {
      let casas;
      if (c.desenha) casas = listaPegadasHtml(st.pegadas[k].slice(1), st.encontros);
      else if (st.noFim) casas = (c.pulosAte[k] > 2n ? `${fmtInt(v)}, ${fmtInt(2 * v)}, …, ` : c.pulosAte[k] === 2n ? `${fmtInt(v)}, ` : '') + `<b style="color:#ffd93d;">${mmcSaposTexto()}</b> (${fmtBig(c.pulosAte[k])} pulo${c.pulosAte[k] === 1n ? '' : 's'})`;
      else casas = 'ainda no 0';
      return `<div class="stat-line"><span class="lab" style="color:${SAPOS[k].css};">Sapo ${SAPOS[k].nome} — de ${fmtInt(v)} em ${fmtInt(v)}</span></div><div class="lista-multiplos">${casas}</div>`;
    }).join('');
    document.getElementById('sapoStatMmc').textContent = achou ? mmcSaposTexto() : '—';
    const nomes = st.pulos.map((v, k) => `do ${SAPOS[k].nome}, nos múltiplos de ${fmtInt(v)}`);
    let f;
    if (!achou) f = `Cada sapo deixa uma pegada da sua cor em cada casa onde cai; quem está mais atrás pula primeiro. A primeira casa com as pegadas de todos é o encontro: o <b>MMC</b>. Antes de pular, peça a aposta da turma.`;
    else {
      f = c.desenha
        ? `As pegadas ficam ${nomes.join('; ')}. A primeira casa com as pegadas de todos é <b style="color:#3ecf8e;">${mmcSaposTexto()}</b>: o menor múltiplo comum, MMC(${lista}) = ${mmcSaposTexto()}.`
        : `${st.pulos.map((v, k) => k ? `os do ${SAPOS[k].nome}, nos múltiplos de ${fmtInt(v)}` : `Os pulos do ${SAPOS[k].nome} caem nos múltiplos de ${fmtInt(v)}`).join('; ')}. A primeira casa onde todos caem é <b style="color:#3ecf8e;">${mmcSaposTexto()}</b>: o menor múltiplo comum, MMC(${lista}) = ${mmcSaposTexto()}.`;
      if (c.desenha && st.encontros.length > 1) f += `<br><br>Os outros encontros (${st.encontros.slice(1).map(fmtInt).join(', ')}) são ${st.encontros.slice(1).map(e => fmtInt(e / c.mmc.num) + ' × ' + fmtInt(c.mmc.num)).join(', ')}: os múltiplos comuns são múltiplos do MMC.`;
    }
    document.getElementById('sapoFormulaBox').innerHTML = f;
    document.getElementById('sapoInfo').textContent = st.msg || (sapoAnim ? 'Pulando…' : '');
    mostrarAvisos(document.getElementById('sapoAviso'), document.querySelectorAll('.sapo-pulo-input'), avisoTetoSapos());
    updateShapeNameBanner(`MMC(${lista}) = ${achou ? mmcSaposTexto() : '?'}`);
  }
  function renderSapoInputs() {
    const st = saposSt(), box = document.getElementById('sapoInputs');
    box.innerHTML = st.pulos.map((v, k) => `
      <div class="row">
        <label class="row-label" for="sapoPulo${k}" style="color:${SAPOS[k].css};">Sapo ${SAPOS[k].nome}: pula de quanto em quanto</label>
        <input type="text" id="sapoPulo${k}" class="sapo-pulo-input campo" inputmode="numeric" autocomplete="off" data-index="${k}" value="${fmtInt(v)}" style="padding:8px 10px;">
      </div>`).join('');
    const inputs = box.querySelectorAll('.sapo-pulo-input');
    inputs.forEach(inp => {
      // Enquanto digita, só aplica valores que servem; ao sair da caixa (change), marca o que não serve.
      const aplicar = (final) => {
        const idx = parseInt(inp.dataset.index, 10), r = validarPulo(inp.value);
        const aviso = document.getElementById('sapoAviso');
        if (r.erro) { if (final) { marcar(inp, r.erro); mostrarAvisos(aviso, inputs, avisoTetoSapos()); } return; }
        marcar(inp, '');
        if (final) inp.value = fmtInt(r.v);
        const s2 = saposSt();
        if (s2.pulos[idx] !== r.v) { s2.pulos[idx] = r.v; s2.reserva[idx] = r.v; reiniciarSapos(); rebuildNoQuadro(); }
        mostrarAvisos(aviso, inputs, avisoTetoSapos());
      };
      inp.addEventListener('input', () => aplicar(false));
      inp.addEventListener('change', () => aplicar(true));
    });
    mostrarAvisos(document.getElementById('sapoAviso'), inputs, avisoTetoSapos());
  }
  function apostarSapos() {
    const inp = document.getElementById('sapoApostaInput'), r = validarAposta(inp.value, 'casa');
    marcarCampo(inp, document.getElementById('sapoApostaAviso'), r.erro || '');
    if (r.erro) return;
    const st = saposSt();
    st.aposta = r.v;
    inp.value = r.v === null ? '' : fmtInt(r.v);
    const achou = contaSaposAtual().desenha ? st.encontros.length > 0 : st.noFim;
    st.msg = r.v === null ? '' : (achou ? textoApostaSapos() : `Aposta registrada: casa ${fmtInt(r.v)}. Agora toque em "Pular" ou "Pular até o fim".`);
    rebuild();
  }

  // ---------------- Cena 2 — MDC: piso com lajotas (e Euclides) ----------------
  // Piso a × b visto de cima: b na horizontal, a na vertical; o lado maior tem sempre 12 no desenho.
  const PISO_L = 12, SOBRA_MAX = 1; // o contorno da sobra vai no máximo 1 além da borda (cabe na figura)
  const CORES_EUCLIDES = [0x4fc3f7, 0xffc72c, 0x3ecf8e, 0xffa94d, 0xc084fc, 0xff8fa3];
  const DUR_QUEDA = 260, DUR_ONDA = 520; // lajotas: cada uma cai em 260 ms; a onda atravessa o piso em 520 ms
  let pisoRefs = null, pisoAnim = null;
  function pisoSt() { return state.mmcmdc.piso; }
  function escalaPiso() { const st = pisoSt(); return PISO_L / Math.max(st.a, st.b); }
  function pisoForaDeEscala() { const st = pisoSt(); return Math.max(st.a, st.b) / Math.min(st.a, st.b) > PROPORCAO_PISO; }
  function mdcPiso() { const st = pisoSt(); return gcd(st.a, st.b); }
  function euclidesAcabou() { const e = pisoSt().euclides; return !!e && e.mostrados >= e.itens.length; }
  // Lajotas acima do teto, piso fora de escala: a cena só escreve (sem milhares de peças).
  function linhasPisoSoTexto() {
    const st = pisoSt(), s = `${fmtInt(st.a)} × ${fmtInt(st.b)}`;
    if (pisoForaDeEscala()) {
      const l = [`Piso ${s}`, `Um lado é mais de ${PROPORCAO_PISO} vezes o outro: no desenho o piso viraria um fio.`];
      if (st.lajota) l.push(textoLajota(st.a, st.b, st.lajota).replace(/^[✓✗] /, ''));
      if (st.revelado || euclidesAcabou()) l.push(`MDC(${fmtInt(st.a)}, ${fmtInt(st.b)}) = ${fmtInt(mdcPiso())}`);
      return l;
    }
    if (!st.euclides && st.lajota) {
      const L = lajotasDoPiso(st.a, st.b, st.lajota);
      if (L.total > BigInt(TETO_LAJOTAS)) {
        return [`Lajota de ${fmtInt(st.lajota)} no piso ${s}: ${L.serve ? 'serve' : 'não serve'}`,
          ...(st.a === st.b ? [st.a] : [st.a, st.b]).map(l => textoDivisaoLado(l, st.lajota)),
          `São ${fmtBig(L.total)} lajotas: desenho até ${fmtInt(TETO_LAJOTAS)}.`];
      }
    }
    return null;
  }
  function avisoTetoPiso() {
    const st = pisoSt();
    if (pisoForaDeEscala()) return `O piso ${fmtInt(st.a)} × ${fmtInt(st.b)} é comprido demais para desenhar em escala (um lado é mais de ${PROPORCAO_PISO} vezes o outro): mostro as contas no lugar do desenho.`;
    if (!st.euclides && st.lajota) {
      const L = lajotasDoPiso(st.a, st.b, st.lajota);
      if (L.total > BigInt(TETO_LAJOTAS)) return `São ${fmtBig(L.total)} lajotas: desenho até ${fmtInt(TETO_LAJOTAS)} (com mais, cada lajota vira um pontinho e a cena pesa no celular). A conta vale para os números digitados.`;
    }
    if (st.euclides && st.euclides.itens.some(i => i.tipo === 'faixa')) return `Euclides: desenho até ${TETO_QUADRADOS} quadrados um a um; as etapas com mais quadrados aparecem como uma faixa só. Todas as divisões estão no painel.`;
    return '';
  }

  function buildPisoGroup() {
    const g = new THREE.Group(), st = pisoSt();
    pisoRefs = null;
    const soTexto = linhasPisoSoTexto();
    if (soTexto) {
      pisoAnim = null; st.cair = false;
      avisoNaCena(g, soTexto, 'cima');
      const chave = 'aviso|' + soTexto.join('|');
      if (st.chaveQuadro !== chave) { st.chaveQuadro = chave; enquadrarAvisoNaCena(soTexto, 'cima'); }
      atualizarTextosPiso();
      return g;
    }
    const s = escalaPiso(), W = st.b * s, H = st.a * s;
    const X = u => -W / 2 + u * s, Z = v => -H / 2 + v * s;
    // chão (cimento) com a borda e o quadriculado de 1 em 1
    const chao = new THREE.Mesh(new THREE.BoxGeometry(W, 0.12, H), matCor(0xcdb594, { roughness: 0.95, metalness: 0 }));
    chao.position.y = -0.06;
    chao.userData.piso = true;
    g.add(chao);
    const borda = [-W / 2, 0.005, -H / 2, W / 2, 0.005, -H / 2, W / 2, 0.005, -H / 2, W / 2, 0.005, H / 2, W / 2, 0.005, H / 2, -W / 2, 0.005, H / 2, -W / 2, 0.005, H / 2, -W / 2, 0.005, -H / 2];
    linhas(g, borda, 0x3d2c1c, 1);
    if (Math.max(st.a, st.b) <= 120) {
      const q = [];
      for (let i = 1; i < st.b; i++) q.push(X(i), 0.004, -H / 2, X(i), 0.004, H / 2);
      for (let j = 1; j < st.a; j++) q.push(-W / 2, 0.004, Z(j), W / 2, 0.004, Z(j));
      const grade = linhas(g, q, 0x6e5a43, 0.5);
      if (grade) grade.userData.quadriculado = true;
    }
    const ladoB = makeTextSprite(fmtInt(st.b), { color: '#ffffff', bg: 'rgba(22,58,114,0.96)', fontSize: 44, bold: true, scale: 1.5 });
    ladoB.position.set(0, 0.2, -H / 2 - 0.5); g.add(ladoB);
    const ladoA = makeTextSprite(fmtInt(st.a), { color: '#ffffff', bg: 'rgba(22,58,114,0.96)', fontSize: 44, bold: true, scale: 1.5 });
    ladoA.position.set(-W / 2 - 0.3 - ladoA.scale.x / 2, 0.2, 0); g.add(ladoA);

    if (st.euclides) {
      // Euclides: quadrados cortados até agora (cada etapa com uma cor); o último é o MDC
      const e = st.euclides, fim = euclidesAcabou(), ultimaEtapa = e.itens[e.itens.length - 1].etapa;
      e.itens.slice(0, e.mostrados).forEach(it => {
        const w = (it.tipo === 'faixa' ? it.w : it.s) * s, h = (it.tipo === 'faixa' ? it.h : it.s) * s;
        if (Math.min(w, h) < 0.03) return; // pequeno demais para ver (a divisão está no painel)
        const gap = Math.min(0.06, Math.min(w, h) * 0.05);
        const destaque = fim && it.etapa === ultimaEtapa;
        const m = new THREE.Mesh(new THREE.BoxGeometry(w - gap, 0.1, h - gap), matCor(CORES_EUCLIDES[it.etapa % CORES_EUCLIDES.length], destaque ? { emissive: 0x6b5200, emissiveIntensity: 0.6 } : {}));
        m.position.set(X(it.x) + w / 2, 0.05, Z(it.z) + h / 2);
        m.userData.euclides = { tipo: it.tipo, lado: it.s, etapa: it.etapa, q: it.q || 1 };
        g.add(m);
        const txt = it.tipo === 'faixa' ? `${fmtInt(it.q)} quadrados de ${fmtInt(it.s)}` : fmtInt(it.s);
        if (Math.min(w, h) >= 0.75 || (it.tipo === 'faixa' && Math.max(w, h) >= 3)) {
          const lbl = rotuloQueCabe(txt, { color: destaque ? '#3a2900' : '#0a1c3a', bg: destaque ? 'rgba(255,217,61,0.98)' : 'rgba(255,255,255,0.88)', fontSize: 40, bold: true, scale: Math.min(1.3, Math.min(w, h) * 0.9) }, Math.max(w, h) * 0.92);
          lbl.position.set(m.position.x, 0.25, m.position.z);
          lbl.userData.euclides = it.s;
          g.add(lbl);
        }
      });
    } else if (st.lajota) {
      // lajotas: inteiras (azul e amarelo, em xadrez) e cortadas na borda (vermelho)
      const n = st.lajota, L = lajotasDoPiso(st.a, st.b, n), ns = n * s, gap = Math.min(0.07, ns * 0.07);
      const grupos = { a: [], b: [], r: [] };
      for (let i = 0; i < L.cols; i++) for (let j = 0; j < L.linhas; j++) {
        const u0 = i * n, u1 = Math.min(u0 + n, st.b), v0 = j * n, v1 = Math.min(v0 + n, st.a);
        const cortada = u1 - u0 < n || v1 - v0 < n;
        const p = { x: (X(u0) + X(u1)) / 2, z: (Z(v0) + Z(v1)) / 2, w: Math.max(0.005, (u1 - u0) * s - gap), h: Math.max(0.005, (v1 - v0) * s - gap),
          atraso: (i + j) / Math.max(1, L.cols + L.linhas - 2) };
        (cortada ? grupos.r : ((i + j) % 2 ? grupos.b : grupos.a)).push(p);
      }
      // contorno da lajota inteira nas cortadas: mostra o pedaço que passaria da borda (a sobra)
      const fantasma = [];
      grupos.r.forEach(p => {
        const x0 = p.x - p.w / 2 - gap / 2, z0 = p.z - p.h / 2 - gap / 2, y = 0.16;
        const x1 = Math.min(x0 + ns, W / 2 + SOBRA_MAX), z1 = Math.min(z0 + ns, H / 2 + SOBRA_MAX); // no máximo 1 além da borda
        fantasma.push(x0, y, z0, x1, y, z0, x1, y, z0, x1, y, z1, x1, y, z1, x0, y, z1, x0, y, z1, x0, y, z0);
      });
      const contorno = linhas(g, fantasma, 0xff7a70, 0.55);
      if (contorno) contorno.userData.sobra = true;
      pisoRefs = { malhas: [] };
      [['a', 0x4fc3f7], ['b', 0xffc72c], ['r', 0xe0483e]].forEach(([k, cor]) => {
        const itens = grupos[k];
        if (!itens.length) return;
        const mesh = new THREE.InstancedMesh(geoCaixa(1, 0.14, 1), matCor(cor, { roughness: 0.6, metalness: 0.05 }), itens.length);
        mesh.frustumCulled = false;
        mesh.userData.lajotas = k === 'r' ? 'cortada' : 'inteira';
        mesh.userData.itens = itens;
        g.add(mesh);
        pisoRefs.malhas.push({ mesh, itens });
      });
      if (st.cair && !movimentoReduzido()) pisoAnim = { t0: performance.now() };
      else pisoAnim = null;
      st.cair = false;
      posicionarLajotas(pisoAnim ? 0 : Infinity);
    }
    // aposta: rótulo laranja abaixo do piso
    if (st.aposta !== null) {
      const lbl = makeTextSprite(`Aposta: lajota de ${fmtInt(st.aposta)}`, { color: '#1b1300', bg: 'rgba(240,137,28,0.96)', fontSize: 40, bold: true, scale: 1.25 });
      lbl.position.set(W / 2 + SOBRA_MAX - lbl.scale.x / 2, 0.2, -H / 2 - 0.5);
      lbl.userData.aposta = st.aposta;
      g.add(lbl);
    }
    // vista 2D de cima: caixa do piso com os rótulos dos lados; 3D: de frente, de cima
    const xa = -W / 2 - 0.35 - ladoA.scale.x - 0.1, xb = W / 2 + SOBRA_MAX + 0.1, za = -H / 2 - 0.95, zb = H / 2 + SOBRA_MAX + 0.1;
    const cx = (xa + xb) / 2, cz = (za + zb) / 2, meiaX = (xb - xa) / 2, meiaZ = (zb - za) / 2;
    vista.caixaCima = { cx, cz, meiaX, meiaZ };
    const chave = 'piso|' + st.a + '|' + st.b;
    if (st.chaveQuadro !== chave) {
      st.chaveQuadro = chave;
      const tan = tanMeioFov(), dist = Math.max(meiaZ, meiaX / REF_ASPECTO) / tan * 1.3;
      posicionarCamera(cx, dist * 0.84, cz + dist * 0.55, cx, 0, cz);
    }
    atualizarTextosPiso();
    return g;
  }
  // Lajotas caindo: cada uma desce e cresce (de cima, na vista 2D, aparece crescendo).
  function posicionarLajotas(tempo) {
    if (!pisoRefs) return;
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), e3 = new THREE.Vector3();
    pisoRefs.malhas.forEach(({ mesh, itens }) => {
      itens.forEach((it, i) => {
        const t = Math.max(0, Math.min(1, (tempo - it.atraso * DUR_ONDA) / DUR_QUEDA));
        const e = 1 - Math.pow(1 - t, 3), k = 0.25 + 0.75 * e;
        p.set(it.x, 0.07 + (1 - e) * 2.4, it.z); e3.set(it.w * k, 1, it.h * k);
        m4.compose(p, q, e3);
        mesh.setMatrixAt(i, m4);
      });
      mesh.instanceMatrix.needsUpdate = true;
    });
  }
  function animarPiso(agora) {
    const t = agora - pisoAnim.t0;
    posicionarLajotas(t);
    pedirRender();
    if (t >= DUR_ONDA + DUR_QUEDA) { pisoAnim = null; posicionarLajotas(Infinity); }
  }
  function animarEuclides(agora) {
    const e = pisoSt().euclides;
    if (agora < e.proximo) return;
    e.mostrados++;
    e.proximo = agora + e.intervalo;
    if (euclidesAcabou()) { const st = pisoSt(); st.msg = textoApostaPiso(); }
    rebuild();
  }
  function textoApostaPiso() {
    const st = pisoSt();
    if (st.aposta === null) return '';
    const m = mdcPiso();
    return st.aposta === m ? `Aposta ${fmtInt(st.aposta)}: acertou! 🎉 A maior lajota que serve é a de ${fmtInt(m)}.`
      : `Aposta ${fmtInt(st.aposta)}: não foi dessa vez — a maior lajota que serve é a de ${fmtInt(m)}.`;
  }

  function atualizarTextosPiso() {
    const st = pisoSt(), m = mdcPiso(), par = `${fmtInt(st.a)}, ${fmtInt(st.b)}`;
    const linhasHtml = [`<div class="stat-line"><span class="lab">Piso</span><span class="num">${fmtInt(st.a)} × ${fmtInt(st.b)}</span></div>`];
    let info = 'Escolha uma lajota (ou digite n) e veja se ela cobre o piso sem cortar.';
    if (st.lajota && !st.euclides) {
      const L = lajotasDoPiso(st.a, st.b, st.lajota);
      linhasHtml.push(`<div class="stat-line"><span class="lab">Lajota testada</span><span class="num orange">${fmtInt(st.lajota)}</span></div>`);
      linhasHtml.push(L.serve
        ? `<div class="stat-line"><span class="lab">Lajotas</span><span class="num green">${fmtInt(L.linhasInteiras)} × ${fmtInt(L.colsInteiras)} = ${fmtBig(L.total)}</span></div>`
        : `<div class="stat-line"><span class="lab">Inteiras / cortadas</span><span class="num">${fmtBig(L.inteiras)} / <span style="color:#ff7a70;">${fmtBig(L.total - L.inteiras)}</span></span></div>`);
      info = textoLajota(st.a, st.b, st.lajota);
    }
    document.getElementById('pisoStatLinhas').innerHTML = linhasHtml.join('');
    document.getElementById('pisoInfo').textContent = st.euclides ? (euclidesAcabou() ? `O último quadrado tem lado ${fmtInt(m)}: MDC(${par}) = ${fmtInt(m)}.` : 'Cortando quadrados…') : info;
    const revelar = st.revelado || euclidesAcabou();
    const rev = document.getElementById('pisoRevealMsg');
    rev.classList.toggle('hidden', !revelar);
    rev.innerHTML = revelar ? `<b>MDC(${par}) = ${fmtInt(m)}</b>: a maior lajota que cobre o piso sem cortar.${m === 1 ? ' Só a de 1 serve: os lados são primos entre si.' : ''}${st.msg ? '<br>' + st.msg : ''}` : '';
    let f;
    if (st.euclides) {
      const passos = st.euclides.passos, feitas = st.euclides.mostrados ? st.euclides.itens[st.euclides.mostrados - 1].etapa + 1 : 0;
      const mostrar = passos.slice(0, feitas), corte = mostrar.length > 14 ? mostrar.slice(0, 7).concat([null], mostrar.slice(-6)) : mostrar;
      f = '<b>Euclides</b>: corte o maior quadrado possível quantas vezes couber; no que sobra, repita.<br>' +
        corte.map(p => p ? textoEuclides(p) : '…').join('<br>') +
        (euclidesAcabou() ? `<br>Resto 0: o último quadrado tem lado <b style="color:#3ecf8e;">${fmtInt(m)}</b> = MDC(${par}).` : '');
    } else {
      f = 'Uma lajota de lado n serve quando n divide os dois lados (sem sobra). A <b>maior</b> que serve é o MDC. Se sobrar, as lajotas da borda ficam vermelhas, cortadas.';
    }
    document.getElementById('pisoFormulaBox').innerHTML = f;
    mostrarAvisos(document.getElementById('pisoAviso'), [document.getElementById('pisoA'), document.getElementById('pisoB')], avisoTetoPiso());
    let banner = `Piso ${fmtInt(st.a)} × ${fmtInt(st.b)}: qual é a maior lajota?`;
    if (st.euclides) banner = euclidesAcabou() ? `Euclides: MDC(${par}) = ${fmtInt(m)}` : 'Euclides: cortando quadrados…';
    else if (st.revelado) banner = `MDC(${par}) = ${fmtInt(m)}`;
    else if (st.lajota) banner = lajotasDoPiso(st.a, st.b, st.lajota).serve ? `✓ lajota de ${fmtInt(st.lajota)} serve` : `✗ lajota de ${fmtInt(st.lajota)} não serve`;
    updateShapeNameBanner(banner);
  }
  function marcarBotoesLajota() {
    document.querySelectorAll('.piso-lajota-btn').forEach(b => {
      const ativo = !pisoSt().euclides && parseInt(b.dataset.n, 10) === pisoSt().lajota;
      b.classList.toggle('active', ativo);
      b.setAttribute('aria-pressed', ativo ? 'true' : 'false');
    });
  }
  function escolherLajota(n) {
    const st = pisoSt();
    st.lajota = n; st.euclides = null; st.cair = true;
    const inp = document.getElementById('pisoLajotaInput');
    inp.value = fmtInt(n);
    marcarCampo(inp, document.getElementById('pisoLajotaAviso'), '');
    marcarBotoesLajota();
    rebuild();
  }
  function colocarLajotaDigitada() {
    const inp = document.getElementById('pisoLajotaInput'), r = validarLajota(inp.value);
    if (r.erro) { marcarCampo(inp, document.getElementById('pisoLajotaAviso'), r.erro); return; }
    escolherLajota(r.v);
  }
  function maiorLajota() {
    const st = pisoSt();
    st.revelado = true;
    st.msg = textoApostaPiso();
    escolherLajota(mdcPiso());
  }
  function cortarQuadrados() {
    const st = pisoSt();
    const itens = cortesEuclides(st.a, st.b, TETO_QUADRADOS);
    st.lajota = null; st.msg = '';
    st.euclides = { itens, passos: euclidesPassos(st.a, st.b), mostrados: 1, intervalo: Math.max(150, Math.min(480, 5000 / itens.length)), proximo: performance.now() + 480 };
    st.euclides.proximo = performance.now() + st.euclides.intervalo;
    if (euclidesAcabou()) st.msg = textoApostaPiso();
    marcarBotoesLajota();
    rebuild();
  }
  function renderLajotaBtns() {
    const st = pisoSt(), menor = Math.min(st.a, st.b);
    const box = document.getElementById('pisoLajotaBtns'), titulo = document.getElementById('pisoLajotaTitulo');
    if (menor > LISTA_DIVISORES_ATE) {
      box.innerHTML = '';
      titulo.textContent = `${fmtInt(menor)} tem mais de 10 algarismos (procurar todos os divisores demoraria): digite n abaixo.`;
      return;
    }
    const divs = divisoresDe(menor);
    if (divs.length > TETO_BOTOES) {
      box.innerHTML = '';
      titulo.textContent = `${fmtInt(menor)} tem ${fmtInt(divs.length)} divisores (muitos para botões): digite n abaixo.`;
      return;
    }
    titulo.textContent = 'Divisores do lado menor (toque para colocar):';
    box.innerHTML = divs.map(n => `<button class="ctrl-btn piso-lajota-btn" data-n="${n}" aria-pressed="false" aria-label="Lajota de lado ${fmtInt(n)}" style="flex:1 1 18%; min-width:44px; min-height:44px; padding:8px 0;">${fmtInt(n)}</button>`).join('');
    box.querySelectorAll('.piso-lajota-btn').forEach(btn => btn.addEventListener('click', () => escolherLajota(parseInt(btn.dataset.n, 10))));
    marcarBotoesLajota();
  }
  function aplicarLadosPiso(ev) {
    const ia = document.getElementById('pisoA'), ib = document.getElementById('pisoB');
    const ra = validarLadoPiso(ia.value), rb = validarLadoPiso(ib.value);
    marcar(ia, ra.erro || ''); marcar(ib, rb.erro || '');
    const st = pisoSt();
    if (!ra.erro) ia.value = fmtInt(ra.v);
    if (!rb.erro) ib.value = fmtInt(rb.v);
    if (!ra.erro && !rb.erro && (ra.v !== st.a || rb.v !== st.b)) {
      st.a = ra.v; st.b = rb.v;
      st.lajota = null; st.euclides = null; st.revelado = false; st.msg = '';
      pisoAnim = null;
      document.getElementById('pisoLajotaInput').value = '';
      marcarCampo(document.getElementById('pisoLajotaInput'), document.getElementById('pisoLajotaAviso'), '');
      renderLajotaBtns();
      rebuild();
    }
    mostrarAvisos(document.getElementById('pisoAviso'), [ia, ib], avisoTetoPiso());
  }
  function apostarPiso() {
    const inp = document.getElementById('pisoApostaInput'), r = validarAposta(inp.value, 'lajota');
    marcarCampo(inp, document.getElementById('pisoApostaAviso'), r.erro || '');
    if (r.erro) return;
    const st = pisoSt();
    st.aposta = r.v;
    inp.value = r.v === null ? '' : fmtInt(r.v);
    st.msg = (st.revelado || euclidesAcabou()) ? textoApostaPiso() : '';
    document.getElementById('pisoApostaAviso').textContent = r.v === null ? '' : `Aposta registrada: lajota de ${fmtInt(r.v)}. Agora teste lajotas ou toque em "Maior lajota".`;
    rebuild();
  }

  // ---------------- Cena 3 — Fatores primos em dois círculos ----------------
  const VENN_R = 3, VENN_D = 1.75, VENN_CY = 0.4;
  const COR_A = 0x4fc3f7, COR_B = 0xffc72c, COR_MEIO = 0x3ecf8e;
  let fatCache = { chave: '', d: null };
  function fatSt() { return state.mmcmdc.fat; }
  function dadosFatores() {
    const st = fatSt(), chave = st.a + ',' + st.b;
    if (fatCache.chave === chave) return fatCache.d;
    const fatora = st.a < TETO_FATORAR && st.b < TETO_FATORAR;
    const fa = fatora ? fatorar(st.a) : null, fb = fatora ? fatorar(st.b) : null;
    const d = { fa, fb, v: fatora ? vennFatores(fa, fb) : null, fatora, mdc: gcd(st.a, st.b), mmc: mmcExato([st.a, st.b]) };
    d.desenha = fatora && st.a <= TETO_VENN && st.b <= TETO_VENN && fa.length + fb.length <= TETO_BOLINHAS;
    d.total = fatora ? fa.length + fb.length + 3 : 0; // passos: divisões de A, de B, juntar, MDC, MMC
    d.todos = fatora ? d.v.meio.concat(d.v.soA, d.v.soB).sort((x, y) => x - y) : null;
    fatCache = { chave, d };
    return d;
  }
  function fatMmcTexto() { const d = dadosFatores(); return d.mmc.num !== null ? fmtInt(d.mmc.num) : fmtBig(d.mmc.big); }
  // Etapas: 'inicio', 'A' (dividindo A), 'B', 'juntar', 'mdc', 'mmc'.
  function etapaFatores(p) {
    const d = dadosFatores(), na = d.fa.length, nb = d.fb.length;
    if (p === 0) return 'inicio';
    if (p <= na) return 'A';
    if (p <= na + nb) return 'B';
    return ['juntar', 'mdc', 'mmc'][Math.min(2, p - na - nb - 1)];
  }
  function linhasFatoresSoTexto() {
    const st = fatSt(), d = dadosFatores(), A = fmtInt(st.a), B = fmtInt(st.b);
    if (!d.fatora) return [`MDC(${A}, ${B}) = ${fmtInt(d.mdc)}`, `MMC(${A}, ${B}) = ${fatMmcTexto()}`,
      'Com mais de 12 algarismos não procuro os fatores primos (demoraria): contas pelo algoritmo de Euclides.'];
    if (d.desenha) return null;
    return [`${A} = ${potencias(d.fa)}`, `${B} = ${potencias(d.fb)}`, `MDC = ${potencias(d.v.meio)} = ${fmtInt(d.mdc)}`, `MMC = ${potencias(d.todos)} = ${fatMmcTexto()}`,
      `Desenho os círculos para números até ${fmtInt(TETO_VENN)} e até ${TETO_BOLINHAS} fatores.`];
  }
  function avisoTetoFatores() {
    const d = dadosFatores();
    if (!d.fatora) return 'Com mais de 12 algarismos, procurar os fatores primos demoraria demais no celular: mostro o MDC e o MMC pelo algoritmo de Euclides.';
    if (!d.desenha) return `Desenho os círculos para números até ${fmtInt(TETO_VENN)} e até ${TETO_BOLINHAS} fatores (A e B juntos); acima disso, só as contas (as bolinhas não caberiam legíveis).`;
    return '';
  }
  function arrumarBolinhas(n, reg) { // grade centrada dentro do retângulo da região
    if (!n) return [];
    let melhor = null;
    for (let cols = 1; cols <= n; cols++) {
      const rows = Math.ceil(n / cols), s = Math.min(1, reg.w / cols, reg.h / rows);
      if (!melhor || s > melhor.s + 1e-9) melhor = { cols, rows, s };
    }
    const out = [];
    for (let i = 0; i < n; i++) {
      const c = i % melhor.cols, r = Math.floor(i / melhor.cols), naLinha = Math.min(melhor.cols, n - r * melhor.cols);
      out.push({ x: reg.cx + (c - (naLinha - 1) / 2) * melhor.s, y: reg.cy + ((melhor.rows - 1) / 2 - r) * melhor.s, s: melhor.s });
    }
    return out;
  }
  // Retângulos que cabem em cada região dos círculos (meio e as duas luas).
  const REGIOES_VENN = { A: { cx: -2.85, cy: VENN_CY, w: 2.4, h: 3.6 }, meio: { cx: 0, cy: VENN_CY, w: 1.5, h: 3.2 }, B: { cx: 2.85, cy: VENN_CY, w: 2.4, h: 3.6 } };

  function buildFatoresGroup() {
    const g = new THREE.Group(), st = fatSt(), d = dadosFatores();
    const soTexto = linhasFatoresSoTexto();
    if (soTexto) {
      avisoNaCena(g, soTexto, 'frente');
      const chave = 'aviso|' + soTexto.join('|');
      if (st.chaveQuadro !== chave) { st.chaveQuadro = chave; enquadrarAvisoNaCena(soTexto, 'frente'); }
      atualizarTextosFatores();
      return g;
    }
    st.passo = Math.max(0, Math.min(st.passo, d.total));
    const na = d.fa.length, nb = d.fb.length, p = st.passo, etapa = etapaFatores(p);
    const kA = Math.min(p, na), kB = Math.max(0, Math.min(p - na, nb));
    // dois círculos
    [[-VENN_D, COR_A], [VENN_D, COR_B]].forEach(([cx, cor]) => {
      const anel = new THREE.Mesh(geoCompartilhada('anelVenn', () => new THREE.RingGeometry(VENN_R - 0.05, VENN_R + 0.05, 96)), matBasico(cor));
      anel.position.set(cx, VENN_CY, 0); g.add(anel);
      const fundo = new THREE.Mesh(geoCompartilhada('discoVenn', () => new THREE.CircleGeometry(VENN_R, 96)), matBasico(cor, { transparent: true, opacity: 0.1, depthWrite: false }));
      fundo.position.set(cx, VENN_CY, -0.02); g.add(fundo);
    });
    const tA = makeTextSprite(`Fatores de ${fmtInt(st.a)}`, { color: '#0a1c3a', bg: 'rgba(79,195,247,0.95)', fontSize: 40, bold: true, scale: 1.25 });
    tA.position.set(-VENN_D - 1.1, VENN_CY + VENN_R + 0.5, 0.1); g.add(tA);
    const tB = makeTextSprite(`Fatores de ${fmtInt(st.b)}`, { color: '#3a2900', bg: 'rgba(255,199,44,0.95)', fontSize: 40, bold: true, scale: 1.25 });
    tB.position.set(VENN_D + 1.1, VENN_CY + VENN_R + 0.5, 0.1); g.add(tB);
    // divisões sucessivas de cada número (24 | 2, 12 | 2, 6 | 2, 3 | 3, 1)
    const linhasMax = Math.max(na, nb) + 1;
    const hLinha = Math.min(0.62, (2 * VENN_R + 0.6) / linhasMax), escL = hLinha * 0.8 / 0.336;
    const yTopo = VENN_CY + VENN_R + 0.05 - hLinha / 2;
    const larg = t => larguraRotuloMundo(t, 40, escL);
    const escada = (n, f, k, lado) => {
      const valores = [n]; f.forEach(q => valores.push(valores[valores.length - 1] / q));
      const wNum = Math.max(...valores.map(v => larg(fmtInt(v)))), wPri = Math.max(larg('2'), ...f.map(q => larg(fmtInt(q))));
      const xBarra = lado < 0 ? -VENN_D - VENN_R - 0.45 - wPri - 0.2 : VENN_D + VENN_R + 0.45 + wNum + 0.2;
      for (let i = 0; i <= k; i++) {
        const y = yTopo - i * hLinha;
        const num = makeTextSprite(fmtInt(valores[i]), { color: '#ffffff', bg: 'rgba(10,28,58,0.0)', fontSize: 40, bold: true, scale: escL });
        num.position.set(xBarra - 0.16 - num.scale.x / 2, y, 0.1); num.userData.escada = lado < 0 ? 'A' : 'B'; g.add(num);
        if (i < k) {
          const pr = makeTextSprite(fmtInt(f[i]), { color: lado < 0 ? '#4fc3f7' : '#ffc72c', bg: 'rgba(10,28,58,0.0)', fontSize: 40, bold: true, scale: escL });
          pr.position.set(xBarra + 0.16 + pr.scale.x / 2, y, 0.1); pr.userData.primo = f[i]; g.add(pr);
        }
      }
      const barra = new THREE.Mesh(geoPlano(), matBasico(0xfdf9f1));
      barra.scale.set(0.05, (k + 1) * hLinha, 1);
      barra.position.set(xBarra, yTopo + hLinha / 2 - (k + 1) * hLinha / 2, 0.05); g.add(barra);
      return { x0: xBarra - 0.16 - wNum, x1: xBarra + 0.16 + wPri };
    };
    const eA = escada(st.a, d.fa, kA, -1), eB = escada(st.b, d.fb, kB, 1);
    // bolinhas: antes de juntar, cada número no seu lado; depois, os comuns no meio
    const bolinhas = [];
    if (p <= na + nb) {
      arrumarBolinhas(kA, REGIOES_VENN.A).forEach((pos, i) => bolinhas.push({ pos, p: d.fa[i], regiao: 'A', cor: COR_A }));
      arrumarBolinhas(kB, REGIOES_VENN.B).forEach((pos, i) => bolinhas.push({ pos, p: d.fb[i], regiao: 'B', cor: COR_B }));
    } else {
      [['meio', d.v.meio, COR_MEIO], ['A', d.v.soA, COR_A], ['B', d.v.soB, COR_B]].forEach(([reg, lista, cor]) =>
        arrumarBolinhas(lista.length, REGIOES_VENN[reg]).forEach((pos, i) => bolinhas.push({ pos, p: lista[i], regiao: reg, cor })));
    }
    bolinhas.forEach(b => {
      const r = b.pos.s * 0.44;
      const acesa = (etapa === 'mdc' && b.regiao === 'meio') || etapa === 'mmc';
      const disco = new THREE.Mesh(geoCirculo(), matBasico(b.cor));
      disco.scale.set(r, r, 1); disco.position.set(b.pos.x, b.pos.y, 0.06);
      disco.userData.fator = b.p; disco.userData.regiao = b.regiao; disco.userData.acesa = acesa;
      g.add(disco);
      if (acesa) {
        const anel = new THREE.Mesh(geoCompartilhada('anelBolinha', () => new THREE.RingGeometry(1.0, 1.22, 32)), matBasico(0xffffff));
        anel.scale.set(r, r, 1); anel.position.set(b.pos.x, b.pos.y, 0.07); g.add(anel);
      }
      const lbl = rotuloQueCabe(fmtInt(b.p), { color: '#0a1c3a', bg: 'rgba(255,255,255,0.0)', fontSize: 40, bold: true, scale: r * 1.25 / 0.336 }, b.pos.s * 0.95);
      lbl.position.set(b.pos.x, b.pos.y, 0.12); lbl.userData.fator = b.p; g.add(lbl);
    });
    // contas embaixo dos círculos
    const larguraTotal = eB.x1 - eA.x0;
    const contas = [];
    if (etapa === 'juntar') contas.push(d.v.meio.length ? `Nos dois números: ${listaE(d.v.meio)} → vão para o meio` : 'Nenhum fator está nos dois números: o meio fica vazio');
    if (etapa === 'mdc' || etapa === 'mmc') contas.push(d.v.meio.length ? `MDC = produto do meio = ${produtoTexto(d.v.meio)} = ${fmtInt(d.mdc)}` : 'Meio vazio: MDC = 1 (primos entre si)');
    if (etapa === 'mmc') {
      contas.push(`MMC = produto de tudo = ${produtoTexto(d.todos)} = ${fatMmcTexto()}`);
      contas.push(`${fmtInt(st.a)} = ${potencias(d.fa)}   e   ${fmtInt(st.b)} = ${potencias(d.fb)}`);
      contas.push(`MDC = ${potencias(d.v.meio)}   e   MMC = ${potencias(d.todos)}`);
    }
    contas.forEach((t, i) => {
      const destaque = i === 0 && (etapa === 'mdc' || etapa === 'mmc') || (i === 1 && etapa === 'mmc');
      const lbl = rotuloQueCabe(t, { color: destaque ? '#3a2900' : '#ffffff', bg: destaque ? 'rgba(255,217,61,0.97)' : 'rgba(22,58,114,0.94)', fontSize: 40, bold: true, scale: 1.25 }, larguraTotal);
      lbl.position.set((eA.x0 + eB.x1) / 2, VENN_CY - VENN_R - 0.55 - i * 0.6, 0.1);
      lbl.userData.conta = t;
      g.add(lbl);
    });
    const caixa = { x0: eA.x0 - 0.2, x1: eB.x1 + 0.2, y0: VENN_CY - VENN_R - 0.55 - 3 * 0.6 - 0.35, y1: VENN_CY + VENN_R + 0.85 };
    const chave = 'venn|' + caixa.x0.toFixed(3) + '|' + caixa.x1.toFixed(3);
    if (st.chaveQuadro !== chave) { st.chaveQuadro = chave; enquadrarFrente(caixa, new THREE.Vector3(0.1, 0.32, 0.94), 1.12); }
    atualizarTextosFatores();
    return g;
  }
  function textoPassoFatores() {
    const st = fatSt(), d = dadosFatores();
    if (!d.desenha) return '';
    const na = d.fa.length, p = st.passo, etapa = etapaFatores(p);
    const div = (n, f, k) => { let v = n; for (let i = 0; i < k - 1; i++) v /= f[i]; return `${fmtInt(v)} ÷ ${fmtInt(f[k - 1])} = ${fmtInt(v / f[k - 1])}`; };
    if (etapa === 'inicio') return `Toque em "Próximo": dividimos ${fmtInt(st.a)} pelo menor primo que o divide.`;
    if (etapa === 'A') return div(st.a, d.fa, p) + (p === na ? ` → ${fmtInt(st.a)} = ${produtoTexto(d.fa)}` : '');
    if (etapa === 'B') return div(st.b, d.fb, p - na) + (p === na + d.fb.length ? ` → ${fmtInt(st.b)} = ${produtoTexto(d.fb)}` : '');
    if (etapa === 'juntar') return d.v.meio.length ? `Os fatores que estão nos dois (${listaE(d.v.meio)}) vão para o meio.` : 'Nenhum fator comum: o meio fica vazio.';
    if (etapa === 'mdc') return `MDC = produto do meio = ${d.v.meio.length ? produtoTexto(d.v.meio) + ' = ' : ''}${fmtInt(d.mdc)}`;
    return `MMC = produto de tudo = ${produtoTexto(d.todos)} = ${fatMmcTexto()}`;
  }
  function atualizarTextosFatores() {
    const st = fatSt(), d = dadosFatores(), A = fmtInt(st.a), B = fmtInt(st.b), lin = [];
    const linha = (rot, val, cls) => `<div class="stat-line"><span class="lab">${rot}</span><span class="num ${cls || ''}">${val}</span></div>`;
    const tudo = !d.desenha;
    const na = d.fatora ? d.fa.length : 0, nb = d.fatora ? d.fb.length : 0, etapa = d.desenha ? etapaFatores(st.passo) : 'mmc';
    if (d.fatora && (tudo || st.passo >= na)) lin.push(linha(A, `${produtoTexto(d.fa)} = ${potencias(d.fa)}`));
    if (d.fatora && (tudo || st.passo >= na + nb)) lin.push(linha(B, `${produtoTexto(d.fb)} = ${potencias(d.fb)}`));
    if (etapa === 'mdc' || etapa === 'mmc') lin.push(linha(`MDC(${A}, ${B})`, d.fatora ? `${potencias(d.v.meio)} = ${fmtInt(d.mdc)}` : fmtInt(d.mdc), 'green'));
    if (etapa === 'mmc') lin.push(linha(`MMC(${A}, ${B})`, d.fatora ? `${potencias(d.todos)} = ${fatMmcTexto()}` : fatMmcTexto(), 'green'));
    document.getElementById('fatStatLinhas').innerHTML = lin.join('');
    document.getElementById('fatPassoInfo').textContent = d.desenha ? `Passo ${st.passo} de ${d.total}: ${textoPassoFatores()}` : '';
    document.getElementById('fatFormulaBox').innerHTML = 'Divida cada número pelo menor primo, até chegar a 1. Os fatores que estão nos dois números (contando as repetições) vão para o meio: <b>MDC = produto do meio</b>; <b>MMC = produto de tudo</b> (meio e os dois lados).';
    mostrarAvisos(document.getElementById('fatAviso'), [document.getElementById('fatA'), document.getElementById('fatB')], avisoTetoFatores());
    let banner = `Fatores de ${A} e ${B}`;
    if (etapa === 'mdc') banner = `MDC(${A}, ${B}) = ${fmtInt(d.mdc)}`;
    if (etapa === 'mmc') banner = `MDC(${A}, ${B}) = ${fmtInt(d.mdc)} · MMC(${A}, ${B}) = ${fatMmcTexto()}`;
    updateShapeNameBanner(banner);
  }
  function aplicarFatores() {
    const ia = document.getElementById('fatA'), ib = document.getElementById('fatB');
    const ra = validarFator(ia.value), rb = validarFator(ib.value);
    marcar(ia, ra.erro || ''); marcar(ib, rb.erro || '');
    const st = fatSt();
    if (!ra.erro) ia.value = fmtInt(ra.v);
    if (!rb.erro) ib.value = fmtInt(rb.v);
    if (!ra.erro && !rb.erro && (ra.v !== st.a || rb.v !== st.b)) { st.a = ra.v; st.b = rb.v; st.passo = 0; rebuild(); }
    mostrarAvisos(document.getElementById('fatAviso'), [ia, ib], avisoTetoFatores());
  }
  function passoFatores(delta) {
    const st = fatSt(), d = dadosFatores();
    if (!d.desenha) return;
    st.passo = delta === Infinity ? d.total : Math.max(0, Math.min(d.total, st.passo + delta));
    rebuild();
  }

  // ---- guia de divisibilidade (piso) ----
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
  function renderMdcGuide() {
    document.getElementById('mdcGuideContent').innerHTML = GUIA_DIVISORES.map(n =>
      `<div style="margin-bottom:8px;"><b style="color:var(--yellow);">${n}:</b> ${MDC_GUIDE[n]}</div>`
    ).join('');
  }
  // Animações da aba (pulos, lajotas caindo, cortes de Euclides): chamadas no laço de desenho.
  function animacoesMmcMdc(agora) {
    if (state.tab !== 'mmcmdc') return;
    const m = state.mmcmdc.mode;
    if (m === 'mmc' && sapoAnim) animarSapos(agora);
    else if (m === 'mdc') {
      if (pisoAnim) animarPiso(agora);
      const e = pisoSt().euclides;
      if (e && e.mostrados < e.itens.length) animarEuclides(agora);
    }
  }
  // Ao sair da cena (outra cena, outra aba): o que estava no ar termina na hora.
  function terminarAnimacoesMmcMdc() {
    pararSapos();
    if (pisoAnim) { pisoAnim = null; posicionarLajotas(Infinity); }
    const e = pisoSt().euclides;
    if (e && e.mostrados < e.itens.length) { e.mostrados = e.itens.length; pisoSt().msg = textoApostaPiso(); }
  }
  // ================= Números naturais (Fase 7a, 9N13) =================
  // Quatro ferramentas: caixas da cooperativa (3D: empilhar = multiplicação; repartir = divisão com resto),
  // modelo de barras (2D de frente), expressão numérica passo a passo (2D) e potência e raiz com blocos
  // (quadrado e raiz em 2D, cubo em 3D). A turma prevê antes, o laboratório mostra depois. Desenho sob
  // demanda: só a embalagem das caixas anima, e para sozinha.
  state.naturais = {
    mode: 'caixas', // 'caixas' · 'barras' · 'expressao' · 'potencia'
    caixas: { sub: 'arranjo', filas: 3, colunas: 4, camadas: 2, itens: 53, contaItens: '', porCaixa: 6, como: 'caixas', embalado: false },
    barras: { tipo: 'partes', n: 3, revelado: false, vezesSabe: 'total',
      txt: { p0: '35', p1: '27', p2: '', p3: '12', p4: '9', todo: '100', menor: '48', maior: '', dif: '17', unidade: '', vezes: '3', extra: '0', total: '96' },
      pedidos: { partes: 2, comparar: 'maior', vezes: 'unidadeT' } },
    expr: { texto: '4 + 2 × (9 − 3)', passo: 0, erroComum: false },
    pot: { sub: 'quadrado', n: 6, N: 50 },
    chaveQuadro: '',
  };
  function natSt() { return state.naturais; }
  const COR_CAIXA = 0xc8894a, COR_CAIXA_ESC = 0x6b4220, COR_CAJU = 0xffa94d, COR_CAJU_INC = 0xff6b5c;
  const COR_BLOCO = 0x4fc3f7, COR_BLOCO_RAIZ = 0x3ecf8e, COR_SOBRA = 0xffa94d;
  const CORES_PARTES = [0x4fc3f7, 0xffc72c, 0x3ecf8e, 0xc084fc, 0xff8fa3];
  const DIR_3D_NAT = new THREE.Vector3(0.16, 0.45, 0.88), DIR_PLANO = new THREE.Vector3(0, 0.38, 0.92); // figuras planas: 3D sem girar de lado
  const ROT_NAT = { color: '#ffffff', bg: 'rgba(10,28,58,0.92)', fontSize: 40, bold: true, scale: 1.3 };
  const ROT_DESTAQUE = { color: '#3a2900', bg: 'rgba(255,217,61,0.97)', fontSize: 46, bold: true, scale: 1.5 };
  const ROT_AVISO_NAT = { color: '#ffffff', bg: 'rgba(192,57,43,0.95)', fontSize: 36, bold: true, scale: 1.15 };
  let natRefs = null;   // caixas da embalagem (para animar sem refazer a cena)
  let natAnim = null;   // embalagem em andamento
  // Enquadramento da aba (Fase 7a): a figura ocupa a área livre de verdade (largura E altura da faixa),
  // em vez de supor uma figura larga. A distância já desconta o fator da tela (posicionarCamera o aplica).
  // Na vista 2D a caixa ocupa a área livre com a folga dada; na 3D, a câmera fica `fator3D` vezes mais longe
  // (a perspectiva aumenta o que está perto).
  // Depois de montar a figura, a distância da vista 3D é ajustada projetando a própria figura (caixas,
  // blocos e rótulos): o mais perto possível com tudo dentro da área livre, com 4% de margem.
  let natQuadroNovo = false;
  function refinarQuadro3D(g) {
    natQuadroNovo = false;
    const r = ultimaRegiao, alvo = pose.alvo.clone(), dir = pose.off.clone().normalize();
    const tmp = camera.clone(); // mesma abertura, proporção e deslocamento da vista
    tmp.position.copy(alvo).addScaledVector(dir, 10); tmp.lookAt(alvo); tmp.updateMatrixWorld(true);
    const dx = new THREE.Vector3().setFromMatrixColumn(tmp.matrixWorld, 0), dy = new THREE.Vector3().setFromMatrixColumn(tmp.matrixWorld, 1);
    const pts = [], m4 = new THREE.Matrix4(), v = new THREE.Vector3(), esc = new THREE.Vector3(), q = new THREE.Quaternion();
    g.updateMatrixWorld(true);
    g.traverse(o => {
      if (!o.visible) return;
      if (o.isSprite) {
        const c = new THREE.Vector3().setFromMatrixPosition(o.matrixWorld), sc = new THREE.Vector3().setFromMatrixScale(o.matrixWorld);
        for (const sx of [-0.5, 0.5]) for (const sy of [-0.5, 0.5]) pts.push(c.clone().addScaledVector(dx, sx * sc.x).addScaledVector(dy, sy * sc.y));
        return;
      }
      if (!o.geometry) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const b = o.geometry.boundingBox; if (!b || !isFinite(b.min.x)) return;
      const cantos = Mx => { for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) pts.push(new THREE.Vector3(x, y, z).applyMatrix4(Mx)); };
      if (o.isInstancedMesh) { // caixa que envolve as instâncias (todas do mesmo tamanho)
        if (!o.count) return;
        const caixa = new THREE.Box3(); let maxEsc = 0;
        for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m4); m4.decompose(v, q, esc); caixa.expandByPoint(v); maxEsc = Math.max(maxEsc, esc.x, esc.y, esc.z); }
        const ext = Math.max(Math.abs(b.min.x), b.max.x, Math.abs(b.min.y), b.max.y, Math.abs(b.min.z), b.max.z) * maxEsc;
        caixa.expandByScalar(ext);
        for (const x of [caixa.min.x, caixa.max.x]) for (const y of [caixa.min.y, caixa.max.y]) for (const z of [caixa.min.z, caixa.max.z]) pts.push(new THREE.Vector3(x, y, z).applyMatrix4(o.matrixWorld));
      } else cantos(o.matrixWorld);
    });
    if (!pts.length) return;
    const mx = (r.x1 - r.x0) * 0.04, my = (r.y1 - r.y0) * 0.04;
    const cabe = d => {
      tmp.position.copy(alvo).addScaledVector(dir, d); tmp.lookAt(alvo); tmp.updateMatrixWorld(true);
      for (const p of pts) {
        v.copy(p).project(tmp);
        if (v.z > 1 || v.z < -1) return false;
        const sx = (v.x + 1) / 2 * r.W, sy = (1 - v.y) / 2 * r.H;
        if (sx < r.x0 + mx || sx > r.x1 - mx || sy < r.y0 + my || sy > r.y1 - my) return false;
      }
      return true;
    };
    let hi = pose.off.length(), lo = hi * 0.25;
    for (let k = 0; k < 12 && !cabe(hi); k++) { lo = hi; hi *= 1.5; }
    for (let i = 0; i < 20; i++) { const mid = (lo + hi) / 2; if (cabe(mid)) hi = mid; else lo = mid; }
    pose.off.copy(dir).multiplyScalar(hi);
    if (vista.modo === '3d' && !vista.anim) aplicarPose();
  }
  function enquadrarNat(caixa, dir3D, folga, fator3D) {
    natQuadroNovo = true;
    const r = ultimaRegiao, tan = tanMeioFov();
    const hl = Math.max(1, r.y1 - r.y0), asp = Math.max(0.2, (r.x1 - r.x0) / hl);
    const cx = (caixa.x0 + caixa.x1) / 2, cy = (caixa.y0 + caixa.y1) / 2, hw = (caixa.x1 - caixa.x0) / 2, hh = (caixa.y1 - caixa.y0) / 2;
    vista.caixaFrente = { cx, cy, meiaX: hw * folga, meiaY: hh * folga };
    const dist = Math.max(hh, hw / asp) / tan * (r.H / hl) * folga * (fator3D || 1) / fatorCamera;
    const d = dir3D.clone().normalize();
    posicionarCamera(cx + d.x * dist, cy + d.y * dist, d.z * dist, cx, cy, 0);
  }
  // Objeto com volume (pilha, cubo): a esfera que o envolve cabe na faixa livre, de qualquer lado que se olhe.
  function enquadrarEsfera(centro, raio, dir3D) {
    natQuadroNovo = true;
    const r = ultimaRegiao, tan = tanMeioFov();
    const frac = Math.min(Math.max(1, r.y1 - r.y0), Math.max(1, r.x1 - r.x0)) / Math.max(1, r.H);
    const dist = raio / Math.sin(Math.atan(tan * frac)) * 1.03 / fatorCamera;
    const d = dir3D.clone().normalize();
    posicionarCamera(centro.x + d.x * dist, centro.y + d.y * dist, centro.z + d.z * dist, centro.x, centro.y, centro.z);
  }
  function rot(g, texto, x, y, z, op) { const s = makeTextSprite(texto, Object.assign({}, ROT_NAT, op || {})); s.position.set(x, y, z); g.add(s); return s; }
  // Fase 7c2: folga (unidades do mundo) entre um rótulo e a figura ou outro rótulo: a de antes ou ~8 px de tela.
  function folgaNat(min) { return Math.max(min, natTexto.gap); }
  // Caixa (plano de frente) que envolve a figura e todos os rótulos visíveis do grupo.
  function caixaComRotulos(g, caixa, margem) {
    const m = margem === undefined ? 0.1 : margem;
    g.updateMatrixWorld(true);
    const p = new THREE.Vector3(), sc = new THREE.Vector3();
    g.traverse(o => {
      if (!o.isSprite || !o.visible) return;
      p.setFromMatrixPosition(o.matrixWorld); sc.setFromMatrixScale(o.matrixWorld);
      caixa.x0 = Math.min(caixa.x0, p.x - sc.x / 2 - m); caixa.x1 = Math.max(caixa.x1, p.x + sc.x / 2 + m);
      caixa.y0 = Math.min(caixa.y0, p.y - sc.y / 2 - m); caixa.y1 = Math.max(caixa.y1, p.y + sc.y / 2 + m);
    });
    return caixa;
  }
  // Linhas de texto empilhadas de cima para baixo a partir de yTopo (centradas em x); devolve a base da última.
  function pilhaNat(g, linhas, x, yTopo, z, opDe, folga) {
    let y = yTopo;
    const e = natTexto.ativo ? natTexto.estica : 1;
    linhas.forEach((t, i) => {
      const s = rot(g, t, x, 0, z, opDe(i));
      s.position.y = y - s.scale.y * e / 2;
      y -= s.scale.y * e + (s.visible ? folga : 0);
    });
    return y;
  }
  function quebrarTexto(t, max) { // linhas de até `max` letras, quebrando nos espaços
    const out = []; let atual = '';
    String(t).split(' ').forEach(p => { if (atual && (atual + ' ' + p).length > max) { out.push(atual); atual = p; } else atual = atual ? atual + ' ' + p : p; });
    if (atual) out.push(atual);
    return out;
  }

  // ---- leitura das caixas do painel (Fase 4b: aceita qualquer natural, avisa o que não serve) ----
  const NAT_CAMPOS = {
    natFilas: { k: 'filas', nome: 'o número de filas', ex: '3', min: 1, erroMin: 'Com 0 filas não há caixa nenhuma (0 × qualquer número = 0): use um número a partir de 1.' },
    natColunas: { k: 'colunas', nome: 'o número de colunas', ex: '4', min: 1, erroMin: 'Com 0 colunas não há caixa nenhuma (0 × qualquer número = 0): use um número a partir de 1.' },
    natCamadas: { k: 'camadas', nome: 'o número de camadas', ex: '2', min: 1, erroMin: 'Use pelo menos 1 camada (com 0 camadas não há pilha).' },
  };
  function validarPorCaixa(txt, como) {
    return validarNatural(txt, como === 'grupos' ? 'o número de grupos' : 'quantos cabem em cada caixa', '6', 1,
      como === 'grupos' ? 'Repartir entre 0 grupos não existe: não há divisão por zero. Use um número a partir de 1.' : 'Caixa de 0 itens não existe: não há divisão por zero. Use um número a partir de 1.');
  }
  function validarItens(txt) { return validarNaturalOuConta(txt, 'quantos itens são', '53', 0, ''); }
  function validarBase(txt) { return validarNatural(txt, 'o lado n', '6'); }
  function validarRadicando(txt) { return validarNatural(txt, 'quantos blocos são', '49'); }

  // ---- expressão atual (lida uma vez por texto) ----
  let exprCache = { texto: null, r: null };
  function exprAtual() {
    const st = natSt().expr;
    if (exprCache.texto !== st.texto) {
      const e = lerExpressao(st.texto);
      let r;
      if (e.erro) r = { erroLeitura: e.erro, passos: [] };
      else { const p = passosExpressao(e.arvore); r = { arvore: e.arvore, passos: p.passos, valor: p.valor, erro: p.erro, original: textoExpr(e.arvore), comum: esquerdaParaDireita(e.arvore) }; }
      exprCache = { texto: st.texto, r };
    }
    return exprCache.r;
  }
  function exprTerminou() { const e = exprAtual(); return !e.erroLeitura && natSt().expr.passo >= e.passos.length; }

  // ---- barras ----
  function camposBarras(tipo, n) {
    if (tipo === 'partes') return Array.from({ length: n }, (_, i) => ({ k: 'p' + i, rot: `Parte ${i + 1}`, pede: i })).concat([{ k: 'todo', rot: 'Todo (total)', pede: 'todo' }]);
    if (tipo === 'comparar') return [{ k: 'menor', rot: 'Barra menor', pede: 'menor' }, { k: 'dif', rot: 'Diferença (a mais)', pede: 'dif' }, { k: 'maior', rot: 'Barra maior', pede: 'maior' }, { k: 'total', rot: 'Total dos dois', pede: 'total' }];
    return [{ k: 'unidade', rot: 'Barra menor (1 parte)', pede: 'unidade' }, { k: 'vezes', rot: 'Quantas vezes (partes iguais na maior)' }, { k: 'extra', rot: 'E mais (extra na maior)' },
      { k: 'maior', rot: 'Barra maior', pede: 'maior' }, { k: 'total', rot: 'Total dos dois', pede: 'total' }];
  }
  function pedidoBarras() { const b = natSt().barras, p = b.pedidos[b.tipo]; return b.tipo === 'vezes' && (p === 'unidade' || p === 'unidadeT') ? (b.vezesSabe === 'maior' ? 'unidade' : 'unidadeT') : p; }
  // { modelo } (resolvido) ou { erros: { campo: texto } } / { erroModelo }
  function avaliarBarras() {
    const b = natSt().barras, pedido = pedidoBarras(), dados = dadosDasBarras(b.tipo, pedido, b.n), erros = {}, v = {}, contasDados = [];
    dados.forEach(k => {
      const r = validarNaturalOuConta(b.txt[k], 'o valor', '12', k === 'vezes' ? 1 : 0, 'Use pelo menos 1 vez (a barra maior é feita de partes iguais à menor).');
      if (r.erro) erros[k] = r.erro; else { v[k] = r.v; if (r.conta) contasDados.push(r.conta); }
    });
    if (Object.keys(erros).length) return { erros, pedido, dados };
    let val;
    if (b.tipo === 'partes') val = { partes: Array.from({ length: b.n }, (_, i) => v['p' + i] || 0), todo: v.todo || 0 };
    else val = Object.assign({ menor: 0, maior: 0, dif: 0, unidade: 0, vezes: 1, extra: 0, total: 0 }, v);
    const m = resolverBarras(b.tipo, val, pedido);
    if (m.erro) return { erroModelo: m.erro, pedido, dados };
    m.contas = contasDados.concat(m.contas);
    return { modelo: m, pedido, dados };
  }

  // ---- Cena: caixas da cooperativa ----
  function caixasSt() { return natSt().caixas; }
  function buildArranjo(g) {
    const st = caixasSt(), c = contaArranjo(st.filas, st.colunas, st.camadas);
    const f = st.filas, co = st.colunas, k = st.camadas;
    let u, nx, nz, ny;
    if (c.desenha) { nx = co; nz = f; ny = k; }
    else { const m = Math.max(co, f, k); nx = Math.max(1, Math.round(co / m * 12)); nz = Math.max(1, Math.round(f / m * 12)); ny = Math.max(1, Math.round(k / m * 12)); }
    u = Math.min(1, 9 / Math.max(nx, nz, ny * 1.4));
    const tam = 0.9 * u, larg = nx * u, prof = nz * u, alt = ny * u;
    if (c.desenha) {
      const pos = [];
      for (let l = 0; l < k; l++) for (let i = 0; i < f; i++) for (let j = 0; j < co; j++) pos.push({ x: (j - (co - 1) / 2) * u, y: (l + 0.5) * u, z: (i - (f - 1) / 2) * u });
      const mesh = cubosInstanciados(g, pos, tam, COR_CAIXA);
      mesh.userData.caixasArranjo = pos.length;
      arestasCubos(g, pos, tam, COR_CAIXA_ESC, 0.9);
    } else { // desenho reduzido: um bloco só, com as divisões das faces
      const bloco = new THREE.Mesh(geoCaixa(larg, alt, prof), matCor(COR_CAIXA, { roughness: 0.8 }));
      bloco.position.set(0, alt / 2, 0); bloco.userData.caixasArranjo = 0; bloco.userData.reduzido = true; g.add(bloco);
      const l = [];
      for (let j = 1; j < nx; j++) { const x = -larg / 2 + j * u; l.push(x, 0, prof / 2 + 0.01, x, alt, prof / 2 + 0.01, x, alt + 0.01, -prof / 2, x, alt + 0.01, prof / 2); }
      for (let i = 1; i < nz; i++) { const z = -prof / 2 + i * u; l.push(-larg / 2, alt + 0.01, z, larg / 2, alt + 0.01, z); }
      for (let y = 1; y < ny; y++) l.push(-larg / 2, y * u, prof / 2 + 0.01, larg / 2, y * u, prof / 2 + 0.01);
      linhas(g, l, COR_CAIXA_ESC, 0.9);
    }
    // rótulos: colunas na frente, filas do lado, camadas em pé
    // (Fase 7c2: as distâncias contam o tamanho de cada rótulo, que cresce no celular para a letra ficar legível)
    const r1 = rot(g, `${fmtInt(co)} ${co === 1 ? 'coluna' : 'colunas'}`, 0, 0.05, 0, { nivel: 2 });
    r1.position.z = prof / 2 + folgaNat(0.53) + r1.scale.y / 2;
    const r2 = rot(g, `${fmtInt(f)} ${f === 1 ? 'fila' : 'filas'}`, 0, 0.05, 0, { nivel: 2 });
    r2.position.set(-larg / 2 - folgaNat(0.35) - r2.scale.x / 2, 0.05, 0);
    const r3 = rot(g, `${fmtInt(k)} ${k === 1 ? 'camada' : 'camadas'}`, 0, alt / 2, prof / 2, { nivel: 2 });
    // (Fase 7c2) em pé no canto da frente, acima do rótulo das colunas (na vista 3D, rótulos grandes se encostavam)
    r3.position.set(larg / 2 + folgaNat(0.35) + r3.scale.x / 2, Math.max(alt / 2, 0.3, r1.visible ? 0.05 + r1.scale.y / 2 + folgaNat(0.1) + r3.scale.y / 2 : 0), Math.min(prof / 2, Math.max(0, prof / 2 - r3.scale.y / 2)));
    // (Fase 7c2) "filas" e "colunas" não se encostam: na vista de cima (2D) as filas recuam; na 3D padrão, sobem
    const d3 = DIR_3D_NAT.clone().normalize(), up = new THREE.Vector3(0, 1, 0).addScaledVector(d3, -d3.y).normalize(), dir3 = new THREE.Vector3().crossVectors(up, d3).normalize();
    const naTela = (x, y, z) => x * up.x + y * up.y + z * up.z, naTelaX = (x, y, z) => x * dir3.x + y * dir3.y + z * dir3.z;
    if (r1.visible && r2.visible) {
      if (r2.position.x + r2.scale.x / 2 > -r1.scale.x / 2 - folgaNat(0.1)) r2.position.z = Math.min(r2.position.z, r1.position.z - (r1.scale.y + r2.scale.y) / 2 - folgaNat(0.1));
      const p1 = r1.position, p2 = r2.position;
      if (naTelaX(p2.x, p2.y, p2.z) + r2.scale.x / 2 > naTelaX(p1.x, p1.y, p1.z) - r1.scale.x / 2 - folgaNat(0.1)) {
        const precisa = naTela(p1.x, p1.y, p1.z) + r1.scale.y / 2 + folgaNat(0.1) + r2.scale.y / 2;
        if (naTela(p2.x, p2.y, p2.z) < precisa) p2.y += (precisa - naTela(p2.x, p2.y, p2.z)) / up.y;
      }
    }
    const total = rot(g, c.texto + (c.total === 1 ? ' caixa' : ' caixas'), 0, alt + 0.9, 0, ROT_DESTAQUE);
    total.position.z = -prof / 2 - folgaNat(0.48) - total.scale.y / 2;
    { // (Fase 7c2) na vista 3D padrão, a base do total fica acima da pilha e dos rótulos do lado (na tela)
      let teto = Math.max(naTela(-larg / 2, alt, -prof / 2), naTela(larg / 2, alt, -prof / 2));
      [r2, r3].forEach(r => { if (r.visible) teto = Math.max(teto, naTela(r.position.x, r.position.y, r.position.z) + r.scale.y / 2); });
      const precisa = teto + folgaNat(0.1) + total.scale.y / 2;
      total.position.y = Math.max(alt + 0.9, (precisa - total.position.z * up.z) / up.y);
    }
    total.userData.totalArranjo = c.total;
    let reduz = null;
    if (!c.desenha) {
      reduz = rot(g, 'desenho reduzido: a pilha em escala, sem as caixas uma a uma', 0, 0, 0, Object.assign({ nivel: 1 }, ROT_AVISO_NAT));
      const fz = folgaNat(0.36);
      reduz.position.set(0, total.position.y + total.scale.y / 2 + fz + reduz.scale.y / 2, total.position.z - total.scale.y / 2 - fz - reduz.scale.y / 2);
    }
    const meiaX = Math.max(larg / 2 + 0.45 + Math.max(r2.scale.x, r3.scale.x), r1.scale.x / 2 + 0.2, total.scale.x / 2 + 0.2, reduz ? reduz.scale.x / 2 + 0.2 : 0);
    const z0 = (reduz ? reduz.position.z - reduz.scale.y / 2 : total.position.z - total.scale.y / 2) - 0.2, z1 = r1.position.z + r1.scale.y / 2 + 0.15;
    vista.caixaCima = { cx: 0, cz: (z0 + z1) / 2, meiaX, meiaZ: (z1 - z0) / 2 + 0.3 };
    const chave = 'arranjo|' + [nx, nz, ny, c.desenha].join(',');
    if (natSt().chaveQuadro !== chave) {
      natSt().chaveQuadro = chave;
      const topo = (reduz ? reduz.position.y + reduz.scale.y / 2 : total.position.y + total.scale.y / 2) + 0.15;
      vista.caixaFrente = null;
      enquadrarEsfera(new THREE.Vector3(0, topo / 2, (z0 + z1) / 2), Math.hypot(meiaX, topo / 2 + 0.4, (z1 - z0) / 2 + 0.3), DIR_3D_NAT);
    }
    updateShapeNameBanner(c.texto + (c.total === 1 ? ' caixa' : ' caixas'));
    return c;
  }
  // Uma caixa aberta na frente (fundo, chão e lados) com `n` itens de `cap` lugares; `vazios` = lugares vazios.
  const ITEM_D = 0.34, ITEM_R = 0.13;
  function gradeDaCaixa(cap) { const cols = Math.max(1, Math.ceil(Math.sqrt(cap))); return { cols, rows: Math.max(1, Math.ceil(cap / cols)) }; }
  function tamanhoCaixa(cap, comItens) {
    if (!comItens) return { w: 1.7, h: 1.25 };
    const gr = gradeDaCaixa(cap);
    return { w: gr.cols * ITEM_D + 0.26, h: gr.rows * ITEM_D + 0.26 };
  }
  function montarCaixaRep(cx, cy, cap, n, comItens, posItens, posVazios, cor) {
    const caixa = new THREE.Group();
    const t = tamanhoCaixa(cap, comItens), w = t.w, h = t.h;
    const fundo = new THREE.Mesh(geoPlano(), matBasico(0x5a3a1c));
    fundo.scale.set(w, h, 1); fundo.position.set(0, h / 2, -0.2); caixa.add(fundo);
    const tabua = (sx, sy, x, y) => { const m = new THREE.Mesh(geoCaixa(sx, sy, 0.42), matCor(cor || COR_CAIXA, { roughness: 0.8 })); m.position.set(x, y, 0); caixa.add(m); };
    tabua(w + 0.12, 0.1, 0, -0.05); tabua(0.08, h, -w / 2 - 0.02, h / 2); tabua(0.08, h, w / 2 + 0.02, h / 2);
    if (comItens) {
      const gr = gradeDaCaixa(cap);
      for (let s = 0; s < cap; s++) {
        const col = s % gr.cols, lin = Math.floor(s / gr.cols);
        const p = { x: cx + (col - (gr.cols - 1) / 2) * ITEM_D, y: cy + 0.13 + ITEM_D / 2 + lin * ITEM_D, z: 0 };
        (s < n ? posItens : posVazios).push(p);
      }
    }
    caixa.position.set(cx, cy, 0);
    return caixa;
  }
  function buildRepartir(g) {
    const st = caixasSt(), N = st.itens, c = st.porCaixa, rp = repartir(N, c, st.como);
    const fig = new THREE.Group(); g.add(fig);
    const posItens = [], posVazios = [], posSoltos = [];
    let caixa = { x0: -1, x1: 1, y0: -0.6, y1: 1 };
    natRefs = { caixas: [] };
    const reduzidos = [];
    if (!st.embalado) {
      // os itens ainda soltos, num monte organizado em fileiras (até o teto)
      const n = Math.min(N, TETO_ITENS), cols = Math.max(1, Math.ceil(Math.sqrt(n * 2.2)));
      for (let s = 0; s < n; s++) posItens.push({ x: (s % cols - (cols - 1) / 2) * ITEM_D, y: ITEM_R + Math.floor(s / cols) * ITEM_D, z: 0 });
      const larg = cols * ITEM_D, alt = Math.ceil(n / cols) * ITEM_D;
      caixa = { x0: -larg / 2 - 0.3, x1: larg / 2 + 0.3, y0: -0.75, y1: alt + 1.4 };
      if (N > TETO_ITENS) reduzidos.push(`desenho reduzido: mostro ${fmtInt(TETO_ITENS)} dos ${fmtInt(N)} itens`);
      const r = rot(g, `${fmtInt(N)} ${N === 1 ? 'item' : 'itens'} · ${st.como === 'grupos' ? `entre ${fmtInt(c)} grupos` : `caixas de ${fmtInt(c)}`}`, 0, alt + 0.8, 0.3, ROT_DESTAQUE);
      r.position.y = alt + folgaNat(0.55) + r.scale.y / 2;
      caixa.x0 = Math.min(caixa.x0, -r.scale.x / 2 - 0.1); caixa.x1 = Math.max(caixa.x1, r.scale.x / 2 + 0.1);
      caixa.y1 = Math.max(caixa.y1, r.position.y + r.scale.y / 2 + 0.15);
      updateShapeNameBanner(`${fmtInt(N)} ÷ ${fmtInt(c)} = ?`);
    } else {
      const nCaixas = rp.caixasDesenho;
      const cap = st.como === 'grupos' ? Math.max(1, rp.q) : c;
      const comItens = cap <= TETO_POR_CAIXA && Math.min(nCaixas, TETO_CAIXAS_REP) * cap <= TETO_ITENS;
      if (!comItens) reduzidos.push(cap > TETO_POR_CAIXA ? `desenho reduzido: cada caixa tem mais de ${fmtInt(TETO_POR_CAIXA)} lugares; mostro o número` : `desenho reduzido: mais de ${fmtInt(TETO_ITENS)} itens; cada caixa mostra o número`);
      // quais caixas desenhar: todas, ou as primeiras, "…" e as 2 últimas
      let lista = Array.from({ length: nCaixas }, (_, i) => i);
      if (nCaixas > TETO_CAIXAS_REP) { lista = lista.slice(0, TETO_CAIXAS_REP - 3).concat([null], [nCaixas - 2, nCaixas - 1]); reduzidos.push(`desenho reduzido: ${fmtInt(nCaixas)} caixas; mostro as primeiras e as últimas`); }
      // Fase 7c2: o espaço entre as caixas conta o tamanho dos rótulos (o número dentro da caixa e o "r de c" embaixo)
      const t = tamanhoCaixa(cap, comItens);
      const hRot = alturaRotuloMundo(`${fmtInt(c)} de ${fmtInt(c)}`, ROT_NAT.fontSize, ROT_NAT.scale, 1);
      const wNum = comItens ? 0 : larguraRotuloMundo(fmtInt(Math.max(c, rp.q)), 44, 1.3, 1);
      const passoX = Math.max(t.w, wNum) + folgaNat(0.45), passoY = t.h + Math.max(0.95, 0.1 + folgaNat(0.13) + hRot + folgaNat(0.3));
      const porLinha = Math.max(1, Math.min(lista.length, Math.ceil(Math.sqrt(lista.length * passoY / passoX * 1.6))));
      const linhasN = Math.ceil(lista.length / porLinha);
      lista.forEach((idx, s) => {
        const col = s % porLinha, lin = Math.floor(s / porLinha);
        const cx = (col - (porLinha - 1) / 2) * passoX, cy = (linhasN - 1 - lin) * passoY;
        if (idx === null) { rot(fig, '…', cx, cy + t.h / 2, 0.3, { fontSize: 60, scale: 1.5, nivel: 1 }); return; }
        const ultima = idx === nCaixas - 1, n = st.como === 'grupos' ? rp.q : (ultima && rp.r ? rp.r : c);
        const caixaG = montarCaixaRep(cx, cy, cap, n, comItens, posItens, posVazios, ultima && rp.r && st.como === 'caixas' ? 0xe0a35c : COR_CAIXA);
        caixaG.userData.caixaRep = { indice: idx, itens: n, cheia: n === cap };
        fig.add(caixaG);
        natRefs.caixas.push(caixaG);
        if (!comItens) rot(caixaG, fmtInt(n), 0, t.h / 2, 0.3, { fontSize: 44, scale: 1.3, nivel: 1 });
        if (ultima && rp.r && st.como === 'caixas') { const rr = rot(fig, `${fmtInt(rp.r)} de ${fmtInt(c)}`, cx, cy - 0.45, 0.3, { color: '#3a2900', bg: 'rgba(255,169,77,0.97)', nivel: 1 }); rr.position.y = cy - 0.1 - folgaNat(0.13) - rr.scale.y / 2;
          // (Fase 7c2) com desenho reduzido, os avisos vão logo abaixo das caixas: o "r de c" fica à direita da última caixa
          if (reduzidos.length) rr.position.set(cx + Math.max(t.w, wNum) / 2 + folgaNat(0.2) + rr.scale.x / 2, cy + Math.max(t.h / 2, t.h - rr.scale.y / 2), 0.3); }
      });
      const larg = porLinha * passoX, alt = linhasN * passoY;
      let topoCaixas = (linhasN - 1) * passoY + t.h;
      caixa = { x0: -larg / 2, x1: larg / 2, y0: -0.8, y1: alt + 0.6 };
      // os que sobram (repartir entre grupos): soltos, à direita
      if (st.como === 'grupos' && rp.r) {
        const n = Math.min(rp.r, TETO_ITENS), cols = Math.max(1, Math.ceil(Math.sqrt(n)));
        const x0 = larg / 2 + 0.6;
        for (let s = 0; s < n; s++) posSoltos.push({ x: x0 + (s % cols) * ITEM_D + ITEM_R, y: ITEM_R + Math.floor(s / cols) * ITEM_D, z: 0 });
        const rr = rot(g, `${rp.r === 1 ? 'sobra 1' : 'sobram ' + fmtInt(rp.r)}`, x0 + cols * ITEM_D / 2, Math.ceil(n / cols) * ITEM_D + 0.5, 0.3, { color: '#3a2900', bg: 'rgba(255,169,77,0.97)', nivel: 1 });
        rr.position.set(x0 + Math.max(cols * ITEM_D, rr.scale.x) / 2, Math.ceil(n / cols) * ITEM_D + folgaNat(0.28) + rr.scale.y / 2, 0.3);
        if (rr.visible) topoCaixas = Math.max(topoCaixas, rr.position.y + rr.scale.y / 2 + 0.05); // o resumo vai acima dele
        caixa.x1 = Math.max(caixa.x1, x0 + Math.max(cols * ITEM_D, rr.scale.x) + 0.2);
      }
      const resumo = st.como === 'grupos'
        ? `${fmtInt(c)} ${c === 1 ? 'grupo' : 'grupos'} de ${fmtInt(rp.q)}` + (rp.r ? ` · ${rp.r === 1 ? 'sobra 1' : 'sobram ' + fmtInt(rp.r)}` : '')
        : (rp.r ? `${fmtInt(rp.q)} ${rp.q === 1 ? 'caixa cheia' : 'caixas cheias'} + 1 com ${fmtInt(rp.r)}` : `${fmtInt(rp.q)} ${rp.q === 1 ? 'caixa cheia' : 'caixas cheias'}`);
      const r = rot(g, resumo, 0, alt + 0.15, 0.3, ROT_DESTAQUE);
      r.position.y = Math.max(alt + 0.15, topoCaixas + folgaNat(0.85) + r.scale.y / 2);
      r.userData.resumoRepartir = resumo;
      caixa.x0 = Math.min(caixa.x0, -r.scale.x / 2 - 0.1); caixa.x1 = Math.max(caixa.x1, r.scale.x / 2 + 0.1);
      caixa.y1 = Math.max(caixa.y1, r.position.y + r.scale.y / 2 + 0.1);
      updateShapeNameBanner(rp.divisao);
    }
    const itens = posItens.concat(posSoltos);
    if (itens.length) {
      const m = new THREE.InstancedMesh(geoEsfera(), matCor(COR_CAJU, { roughness: 0.45 }), itens.length);
      const m4 = new THREE.Matrix4();
      itens.forEach((p, i) => { m4.makeScale(ITEM_R, ITEM_R, ITEM_R); m4.setPosition(p.x, p.y, p.z); m.setMatrixAt(i, m4); });
      m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; m.userData.itens = itens.length; m.userData.soltos = posSoltos.length;
      fig.add(m);
      natRefs.itens = m; natRefs.posItens = itens;
    }
    if (posVazios.length) {
      const m = new THREE.InstancedMesh(geoCirculo(), matBasico(0xfdf9f1, { transparent: true, opacity: 0.28, depthWrite: false }), posVazios.length);
      const m4 = new THREE.Matrix4();
      posVazios.forEach((p, i) => { m4.makeScale(ITEM_R * 0.8, ITEM_R * 0.8, 1); m4.setPosition(p.x, p.y, p.z - 0.05); m.setMatrixAt(i, m4); });
      m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; m.userData.vazios = posVazios.length;
      fig.add(m);
    }
    // avisos de desenho reduzido, empilhados embaixo (Fase 7c2: cada um com a sua altura)
    if (reduzidos.length) { // (abaixo também do "r de c" da última caixa, que cresce com a letra)
      // (e, na vista 3D padrão, abaixo deles também na tela: vista de cima e um pouco da direita, um rótulo à direita
      // aparece mais baixo; conta feita com a direção da câmera)
      const fr = folgaNat(0.21);
      const d3 = DIR_3D_NAT.clone().normalize(), up = new THREE.Vector3(0, 1, 0).addScaledVector(d3, -d3.y).normalize();
      let baseTela = Infinity;
      g.updateMatrixWorld(true);
      let hMax = 0;
      g.traverse(o => { if (o.isSprite && o.visible) { const p = new THREE.Vector3().setFromMatrixPosition(o.matrixWorld), sc = new THREE.Vector3().setFromMatrixScale(o.matrixWorld); baseTela = Math.min(baseTela, p.dot(up) - sc.y / 2); hMax = Math.max(hMax, sc.y); } });
      // (+ 40% da altura do rótulo: a perspectiva baixa ainda mais o que está na ponta direita)
      const base3D = isFinite(baseTela) ? (baseTela - fr - 0.4 * hMax - 0.3 * up.z) / up.y + 0.06 : Infinity;
      const base = Math.min(caixa.y0, caixaComRotulos(g, { x0: 0, x1: 0, y0: caixa.y0, y1: 0 }, 0).y0 - fr + 0.06, base3D);
      caixa.y0 = pilhaNat(g, reduzidos, 0, base - 0.06, 0.3, () => Object.assign({ nivel: 1 }, ROT_AVISO_NAT), fr) + fr - 0.16;
    }
    caixaComRotulos(g, caixa);
    const chave = 'rep|' + st.embalado + '|' + N + '|' + c + '|' + st.como;
    if (natSt().chaveQuadro !== chave) { natSt().chaveQuadro = chave; enquadrarNat(caixa, DIR_3D_NAT, 1.08, 1.12); }
    return rp;
  }
  // Embalar: as caixas aparecem uma a uma (≈ 1,2 s no total); com movimento reduzido, de uma vez.
  function embalar() {
    const st = caixasSt();
    if (st.embalado) return;
    st.embalado = true;
    rebuild();
    if (!movimentoReduzido() && natRefs && natRefs.caixas.length) {
      natAnim = { t0: performance.now(), passo: Math.min(140, 1200 / natRefs.caixas.length), pop: 200 };
      animarEmbalagem(natAnim.t0);
    }
    atualizarTextosNaturais();
  }
  function animarEmbalagem(agora) {
    const a = natAnim;
    if (!a || !natRefs || !natRefs.caixas) { natAnim = null; return; }
    let fim = true;
    natRefs.caixas.forEach((c, i) => {
      const t = Math.max(0, Math.min(1, (agora - a.t0 - i * a.passo) / a.pop));
      if (t < 1) fim = false;
      const e = t * (2 - t);
      c.scale.setScalar(Math.max(0.001, e));
    });
    if (natRefs.itens) natRefs.itens.visible = fim; // os itens entram com as caixas prontas (sem refazer as instâncias)
    pedirRender();
    if (fim) { natAnim = null; atualizarTextosNaturais(); }
  }
  function terminarAnimacoesNaturais() {
    if (!natAnim) return;
    natAnim = null;
    if (natRefs && natRefs.caixas) { natRefs.caixas.forEach(c => c.scale.setScalar(1)); if (natRefs.itens) natRefs.itens.visible = true; }
    atualizarTextosNaturais();
    pedirRender();
  }
  function animacoesNaturais(agora) { if (state.tab === 'naturais' && natAnim) animarEmbalagem(agora); }

  // Fase 7c2: aviso no lugar da figura (aba Números naturais): linhas empilhadas pela altura de cada uma (o
  // avisoNaCena comum usa um passo fixo, que não serve quando a letra cresce no celular) e enquadradas na área livre.
  function avisoNat(g, linhas, enquadrar) {
    const op = k => { const e = estiloLinhaAviso(k); return { color: k === 0 ? '#3a2900' : '#ffffff', bg: k === 0 ? 'rgba(255,217,61,0.97)' : 'rgba(22,58,114,0.94)', fontSize: e.fontSize, bold: true, scale: e.scale, nivel: k === 0 && linhas.length > 1 ? 1 : 0 }; };
    // o título e, embaixo, a explicação num rótulo só (em linhas): mais baixo que um rótulo por linha
    const blocos = linhas.length > 1 ? [linhas[0], linhas.slice(1).join(isFinite(natTexto.linhaMax) ? ' ' : '\n')] : linhas; // (com a quebra pela largura da tela, o texto corre inteiro)
    const base = pilhaNat(g, blocos, 0, 1.2 + 0.168, 0.5, op, folgaNat(0.95 - 0.336 * 0.44));
    const caixa = caixaComRotulos(g, { x0: -0.5, x1: 0.5, y0: base, y1: 1.2 }, 0.3);
    if (enquadrar) enquadrarNat(caixa, DIR_PLANO, 1.06, 1.3);
  }
  // ---- Cena: modelo de barras (2D de frente) ----
  const BARRA_L = 12, BARRA_H0 = 1, BARRA_DY = 2.3; // BARRA_H0: espessura da barra (Fase 7c2: cresce com a letra)
  function buildBarras(g) {
    const b = natSt().barras, av = avaliarBarras();
    if (!av.modelo) {
      const linhasAviso = ['Confira os números do painel'].concat(quebrarTexto(av.erroModelo || Object.values(av.erros)[0], 46));
      const chave = 'barras-aviso|' + linhasAviso.join('|');
      const novo = natSt().chaveQuadro !== chave;
      natSt().chaveQuadro = chave;
      avisoNat(g, linhasAviso, novo);
      updateShapeNameBanner('');
      return av;
    }
    const m = av.modelo, pedido = av.pedido, rev = b.revelado, x0 = -BARRA_L / 2;
    const linhasB = []; // [{ nome, segs: [{ v, cor, txt, pedido, tracejado }] }]
    const txtV = (v, ehPedido) => ehPedido && !rev ? '?' : fmtInt(v);
    if (b.tipo === 'partes') {
      linhasB.push({ nome: 'Partes', segs: m.partes.map((v, i) => ({ v, cor: CORES_PARTES[i % 5], txt: txtV(v, pedido === i), pedido: pedido === i })) });
    } else if (b.tipo === 'comparar') {
      linhasB.push({ nome: 'Menor', segs: [{ v: m.menor, cor: CORES_PARTES[0], txt: txtV(m.menor, pedido === 'menor'), pedido: pedido === 'menor' }] });
      linhasB.push({ nome: 'Maior', segs: [{ v: m.menor, cor: CORES_PARTES[0], txt: '', igual: true }, { v: m.dif, cor: CORES_PARTES[1], txt: (pedido === 'dif' && !rev ? '?' : '+ ' + fmtInt(m.dif)), pedido: pedido === 'dif' }],
        total: pedido === 'maior' ? txtV(m.maior, true) : pedido === 'total' ? (rev ? fmtInt(m.maior) : '…') : fmtInt(m.maior) });
    } else {
      const k = m.vezes, ped = pedido.startsWith('unidade'), uTxt = txtV(m.unidade, ped);
      linhasB.push({ nome: 'Menor', segs: [{ v: m.unidade, cor: CORES_PARTES[0], txt: uTxt, pedido: ped }] });
      const segs = k <= TETO_UNIDADES_BARRA ? Array.from({ length: k }, () => ({ v: m.unidade, cor: CORES_PARTES[0], txt: uTxt, igual: true })) : [{ v: k * m.unidade, cor: CORES_PARTES[0], txt: `${fmtInt(k)} × ${uTxt}`, reduzido: true }];
      if (m.extra) segs.push({ v: m.extra, cor: CORES_PARTES[1], txt: '+ ' + fmtInt(m.extra) });
      linhasB.push({ nome: 'Maior', segs, total: pedido === 'maior' ? txtV(m.maior, true) : (pedido === 'total' || pedido === 'unidadeT') ? (rev ? fmtInt(m.maior) : '…') : fmtInt(m.maior) });
    }
    const comprimentos = linhasB.map(l => l.segs.reduce((s, x) => s + x.v, 0));
    const maxC = Math.max(1, ...comprimentos), k = BARRA_L / maxC;
    // Fase 7c2: rótulos que não cabem na barra sobem (em 2 alturas alternadas); as distâncias contam o tamanho
    // deles (no celular a letra cresce) e a distância entre as barras abre para caber.
    const opPedido = { color: '#3a2900', bg: 'rgba(255,217,61,0.97)', fontSize: 40, scale: 1.25 }, opSeg = { color: '#0a1c3a', bg: 'rgba(253,249,241,0.92)', fontSize: 36, scale: 1.1 };
    const hSeg = Math.max(alturaRotuloMundo('0', opPedido.fontSize, opPedido.scale), alturaRotuloMundo('0', opSeg.fontSize, opSeg.scale));
    // a barra engrossa para o número caber dentro dela quando a letra cresce (o comprimento continua o valor)
    const BARRA_H = Math.max(BARRA_H0, hSeg / 0.9 + 0.02);
    const hNome = alturaRotuloMundo('Maior', 36, 1.15, 2);
    const es = natTexto.ativo ? natTexto.estica : 1;
    const baseSobe = Math.max(0, hNome / 2 - BARRA_H / 2) * es + folgaNat(0.17) + hSeg * es / 2, passoSobe = Math.max(0.5, hSeg * es + folgaNat(0.08));
    const cabeDentro = (txt, op, w) => larguraRotuloMundo(txt, op.fontSize, op.scale) <= w - 0.1 && alturaRotuloMundo(txt, op.fontSize, op.scale) <= BARRA_H * 0.92;
    // quanto cada linha de barras ocupa acima do centro dela (os números que não cabem na barra sobem) e abaixo:
    // a distância entre as barras abre só o necessário
    const kL = BARRA_L / Math.max(1, ...linhasB.map(q => q.segs.reduce((a, b) => a + b.v, 0)));
    const meiaNome = Math.max(BARRA_H / 2, hNome * es / 2);
    const acimaDe = l => l.segs.reduce((m, sg, si) => sg.txt && !cabeDentro(sg.txt, sg.pedido ? opPedido : opSeg, sg.v * kL) ? Math.max(m, BARRA_H / 2 + baseSobe + (si % 2) * passoSobe + hSeg * es / 2) : m, meiaNome);
    const dy = Math.max(BARRA_DY, meiaNome + Math.max(meiaNome, ...linhasB.slice(1).map(acimaDe)) + folgaNat(0.21));
    const yTopo = (linhasB.length - 1) * dy / 2;
    let xMax = x0 + BARRA_L, xMin = x0, topoSobe = -Infinity;
    const bordas = [];
    linhasB.forEach((l, li) => {
      const y = yTopo - li * dy;
      let x = x0;
      const nomeS = rot(g, l.nome, 0, y, 0.05, { fontSize: 36, scale: 1.15, nivel: 2 });
      nomeS.position.x = x0 - folgaNat(0.3) - nomeS.scale.x / 2; xMin = Math.min(xMin, nomeS.position.x - nomeS.scale.x / 2 - 0.1);
      l.segs.forEach((s, si) => {
        const w = s.v * k;
        if (w > 1e-9) {
          const seg = new THREE.Mesh(geoPlano(), matBasico(s.cor, s.igual ? { transparent: true, opacity: 0.55 } : {}));
          seg.scale.set(w, BARRA_H, 1); seg.position.set(x + w / 2, y, 0);
          seg.userData.barra = { linha: li, i: si, valor: s.v, x0: x, x1: x + w };
          g.add(seg);
          bordas.push(x, y - BARRA_H / 2, 0.01, x + w, y - BARRA_H / 2, 0.01, x + w, y - BARRA_H / 2, 0.01, x + w, y + BARRA_H / 2, 0.01,
            x + w, y + BARRA_H / 2, 0.01, x, y + BARRA_H / 2, 0.01, x, y + BARRA_H / 2, 0.01, x, y - BARRA_H / 2, 0.01);
        }
        if (s.txt) {
          const op = s.pedido ? opPedido : opSeg;
          const dentro = cabeDentro(s.txt, op, w);
          const ys = dentro ? y : y + BARRA_H / 2 + baseSobe + (si % 2) * passoSobe;
          if (!dentro && li === 0) topoSobe = Math.max(topoSobe, ys + hSeg / 2);
          rot(g, s.txt, x + w / 2, ys, 0.06, op).userData.textoBarra = { linha: li, i: si };
        }
        x += w;
      });
      if (l.total !== undefined) {
        const tt = rot(g, '= ' + l.total, 0, y, 0.05, l.total === '?' ? { color: '#3a2900', bg: 'rgba(255,217,61,0.97)', fontSize: 40, scale: 1.25 } : { fontSize: 38, scale: 1.2 });
        tt.position.x = x + folgaNat(0.3) + tt.scale.x / 2; xMax = Math.max(xMax, tt.position.x + tt.scale.x / 2 + 0.1);
      }
    });
    linhas(g, bordas, 0x0a1c3a, 0.9);
    // chave (colchete) do todo / do total, em cima
    let yCima = yTopo + BARRA_H / 2;
    const chaveTopo = (xa, xb, texto, ehPedido) => {
      const yc = Math.max(yTopo + BARRA_H / 2 + 0.35, topoSobe + folgaNat(0.16));
      linhas(g, [xa, yc - 0.2, 0, xa, yc, 0, xa, yc, 0, xb, yc, 0, xb, yc, 0, xb, yc - 0.2, 0], 0xffd93d, 1);
      const s = rot(g, texto, (xa + xb) / 2, yc + 0.5, 0.05, ehPedido ? { color: '#3a2900', bg: 'rgba(255,217,61,0.97)', fontSize: 42, scale: 1.3 } : { fontSize: 40, scale: 1.25 });
      s.position.y = yc + folgaNat(0.28) + s.scale.y / 2;
      yCima = s.position.y + s.scale.y / 2;
      return s;
    };
    if (b.tipo === 'partes') chaveTopo(x0, x0 + m.todo * k, 'Todo: ' + txtV(m.todo, pedido === 'todo'), pedido === 'todo');
    const totalPedido = pedido === 'total' || pedido === 'unidadeT';
    if (b.tipo !== 'partes' && totalPedido) {
      // total dos dois: colchete à direita, abrangendo as duas barras
      const xr = xMax + 0.3, ya = yTopo + BARRA_H / 2, yb = yTopo - dy - BARRA_H / 2;
      linhas(g, [xr - 0.2, ya, 0, xr, ya, 0, xr, ya, 0, xr, yb, 0, xr, yb, 0, xr - 0.2, yb, 0], 0xffd93d, 1);
      const s = rot(g, 'Total: ' + txtV(m.total, pedido === 'total'), 0, (ya + yb) / 2, 0.05, pedido === 'total' ? { color: '#3a2900', bg: 'rgba(255,217,61,0.97)', fontSize: 42, scale: 1.3 } : { fontSize: 40, scale: 1.25 });
      s.position.x = xr + folgaNat(0.25) + s.scale.x / 2; xMax = s.position.x + s.scale.x / 2 + 0.1;
    }
    let baseBarras = yTopo - (linhasB.length - 1) * dy - BARRA_H / 2;
    if (rev) baseBarras = Math.min(baseBarras, caixaComRotulos(g, { x0: 0, x1: 0, y0: baseBarras, y1: 0 }, 0).y0); // abaixo dos nomes e do "= …"
    let yBaixo = baseBarras - 0.6;
    if (rev) {
      const s = rot(g, `${m.nomeResposta[0].toUpperCase() + m.nomeResposta.slice(1)} = ${fmtInt(m.resposta)}`, (xMin + xMax) / 2, yBaixo - 0.35, 0.05, ROT_DESTAQUE);
      s.position.y = baseBarras - folgaNat(0.7) - s.scale.y / 2; yBaixo = s.position.y + 0.35 - 0.65;
      s.userData.respostaBarras = m.resposta; xMin = Math.min(xMin, (xMin + xMax) / 2 - s.scale.x / 2);
    }
    const caixa = caixaComRotulos(g, { x0: xMin - 0.2, x1: xMax + 0.2, y0: yBaixo - (rev ? 0.35 : 0.2), y1: yCima + 0.2 });
    const chave = 'barras|' + b.tipo + '|' + linhasB.length + '|' + [caixa.x0, caixa.x1, caixa.y0, caixa.y1].map(v => v.toFixed(1)).join(',');
    if (natSt().chaveQuadro !== chave) { natSt().chaveQuadro = chave; enquadrarNat(caixa, DIR_PLANO, 1.06, 1.3); }
    updateShapeNameBanner(`${m.nomeResposta[0].toUpperCase() + m.nomeResposta.slice(1)} = ${rev ? fmtInt(m.resposta) : '?'}`);
    natRefs = { escala: k, x0 };
    return av;
  }

  // ---- Cena: expressão passo a passo (2D) ----
  const EXPR_DY = 1.15;
  // Uma linha de texto em pedaços (a conta da vez em destaque); devolve a largura.
  // Fase 7c2: a escala sobe até o piso de letra da aba (no celular) e, se a linha passar da largura da área livre,
  // ela continua embaixo (quebra entre as palavras; a conta da vez nunca se parte). Devolve a largura, o número de
  // linhas na tela, a escala usada e a altura de uma linha.
  function linhaExpr(g, pedacos, x, y, op, destaqueOp, marcar) {
    pedacos = pedacos.reduce((l, p) => { const u = l[l.length - 1]; if (u && u.d === p.d) u.txt += p.txt; else l.push({ txt: p.txt, d: p.d }); return l; }, []);
    const ctx = natTexto.ativo ? ctxMedirRotulo('bold ' + op.fontSize + 'px Manrope, sans-serif') : (ctxMedida.font = 'bold ' + op.fontSize + 'px Manrope, sans-serif', ctxMedida);
    const esc = natTexto.ativo ? ajusteRotulo(ctx, '', op.fontSize, op.scale, true).scale : op.scale;
    const opE = Object.assign({}, op, { scale: esc, semQuebra: true });
    const base = 0.012 * esc * 28, alto = Math.ceil(op.fontSize + 28);
    const larguraDe = t => Math.ceil(ctx.measureText(t).width) / alto * base;
    const total = pedacos.reduce((soma, p) => soma + larguraDe(p.txt), 0);
    const max = natTexto.ativo && isFinite(natTexto.linhaMax) ? natTexto.linhaMax - 44 / alto * base : Infinity;
    // passou da largura: as partes sem destaque se separam nas palavras (os espaços ficam no fim de cada uma)
    if (total > max) pedacos = [].concat(...pedacos.map(p => p.d ? [p] : p.txt.split(' ').map((t, i, l) => ({ txt: i < l.length - 1 ? t + ' ' : t, d: false })).filter(q => q.txt)));
    const passoLinha = Math.max(base * 1.15, base + folgaNat(0.06));
    let cursor = x, yl = y, larg = 0, linhasN = 1;
    pedacos.forEach(p => {
      const tw = larguraDe(p.txt);
      if (cursor > x && cursor + tw > x + max) { cursor = x; yl -= passoLinha; linhasN++; if (!p.d && p.txt.trim() === '') return; }
      const s = makeTextSprite(p.txt, Object.assign({}, opE, p.d ? destaqueOp : { bg: 'rgba(0,0,0,0)' }));
      s.position.set(cursor + tw / 2, yl, p.d ? 0.04 : 0.06);
      s.renderOrder = p.d ? 997 : 999;
      if (p.d && marcar) s.userData.destaque = p.txt.trim();
      s.userData.linhaExpr = true;
      g.add(s);
      cursor += tw;
      larg = Math.max(larg, cursor - x);
    });
    return { largura: larg, linhas: linhasN, altura: base, passo: passoLinha, yFim: yl };
  }
  function buildExpressao(g) {
    const st = natSt().expr, e = exprAtual();
    if (e.erroLeitura) {
      const l = ['Expressão com problema'].concat(quebrarTexto(e.erroLeitura, 44));
      const chave = 'expr-aviso|' + l.join('|'), novo = natSt().chaveQuadro !== chave;
      natSt().chaveQuadro = chave;
      avisoNat(g, l, novo);
      updateShapeNameBanner('');
      return e;
    }
    const passo = Math.min(st.passo, e.passos.length);
    const atualOp = { color: '#ffffff', fontSize: 54, bold: true, scale: 1.6 }, antigoOp = { color: '#a9b7d1', fontSize: 54, bold: true, scale: 1.2 };
    const destaque = { color: '#3a2900', bg: 'rgba(255,217,61,0.97)' }, destaqueErro = { color: '#ffffff', bg: 'rgba(192,57,43,0.97)' };
    // as linhas: a expressão e, depois de cada etapa, "= …" com a nova expressão
    const linhasE = [];
    for (let i = 0; i <= passo; i++) {
      const p = e.passos[i], prefixo = i ? [{ txt: '= ', d: false }] : [];
      if (p) linhasE.push({ pedacos: prefixo.concat(p.antes), conta: i ? e.passos[i - 1].conta : '', erro: p.erro && i === passo ? p.erro : '' });
      else linhasE.push({ pedacos: [{ txt: '= ' + fmtInt(e.valor), d: false }], conta: e.passos[i - 1].conta, final: true });
    }
    // (Fase 7c2) sem lugar para todas com a letra mínima (corte), ficam só as últimas 4 ou 2 linhas
    const maxLinhas = natTexto.ativo && natTexto.corte <= 1 ? 2 : natTexto.ativo && natTexto.corte <= 2 ? 4 : 7;
    const mostrar = linhasE.slice(-maxLinhas), cortadas = linhasE.length - mostrar.length;
    let xMax = 0;
    const x0 = 0;
    // Fase 7c2: cada linha desce o passo de antes ou, se as letras cresceram (celular), o bastante para não encostar
    let yc = 0, hc = 0, topo = 0.9;
    const descer = (h, passoAntigo) => { if (hc) yc -= Math.max(passoAntigo, (hc + h) / 2 * natTexto.estica + folgaNat(0.3)); hc = h; return yc; };
    const opConta = { color: '#3a2900', bg: 'rgba(62,207,142,0.92)', fontSize: 34, scale: 1.0, nivel: 1 };
    let passoAntes = 0;
    mostrar.forEach((l, j) => {
      const atual = j === mostrar.length - 1;
      const op = atual ? (l.final ? Object.assign({}, atualOp, { color: '#3ecf8e' }) : atualOp) : antigoOp;
      const hLinha = 0.336 * (natTexto.ativo ? ajusteRotulo(ctxMedirRotulo('bold ' + op.fontSize + 'px Manrope, sans-serif'), '', op.fontSize, op.scale, true).scale : op.scale);
      const y = descer(hLinha, passoAntes);
      const r = linhaExpr(g, l.pedacos, x0, y, op, atual ? (l.erro ? destaqueErro : destaque) : { color: '#a9b7d1', bg: 'rgba(0,0,0,0)' }, atual);
      if (j === 0) topo = y + r.altura / 2 + 0.6;
      yc = r.yFim;
      let xm = x0 + r.largura, xFim = x0 + (r.linhas > 1 ? 0 : r.largura);
      if (l.conta) {
        const s = rot(g, l.conta, 0, yc, 0.05, opConta);
        if (xFim + 0.5 + s.scale.x > x0 + (natTexto.ativo ? natTexto.linhaMax : Infinity)) { // não cabe ao lado: vai para a linha de baixo
          s.position.set(x0 + s.scale.x / 2, descer(s.scale.y, s.scale.y + folgaNat(0.2)), 0.05); xm = Math.max(xm, x0 + s.scale.x);
        } else { s.position.x = xFim + 0.5 + s.scale.x / 2; xm = Math.max(xm, xFim + 0.6 + s.scale.x); }
        s.userData.contaPasso = l.conta;
      }
      xMax = Math.max(xMax, xm);
      passoAntes = atual ? EXPR_DY * 1.25 : EXPR_DY;
    });
    if (cortadas) {
      const s = rot(g, `(${cortadas} ${cortadas === 1 ? 'linha' : 'linhas'} acima)`, x0 + 2, topo, 0.05, { color: '#a9b7d1', bg: 'rgba(10,28,58,0.6)', fontSize: 32, scale: 0.9, nivel: 1 });
      s.position.set(Math.max(x0 + 2, x0 + s.scale.x / 2), Math.max(topo, topo - 0.6 + s.scale.y / 2 + folgaNat(0.1)), 0.05);
    }
    // por quê / erro da etapa / erro comum, embaixo
    const ultima = mostrar[mostrar.length - 1], pAtual = e.passos[passo];
    const notas = [];
    if (ultima.erro) notas.push({ t: ultima.erro, op: ROT_AVISO_NAT });
    else if (pAtual) notas.push({ t: pAtual.porque, op: { color: '#0a1c3a', bg: 'rgba(255,217,61,0.92)', fontSize: 34, scale: 1.0, nivel: 1 } });
    if (st.erroComum) {
      const c = e.comum;
      const t = !c.mistura ? 'Esta expressão não mistura + ou − com × ou ÷: da esquerda para a direita já é a ordem certa.'
        : !c.ok ? 'Da esquerda para a direita (errado), a conta nem daria um número.'
          : `Da esquerda para a direita (errado): ${c.texto}${e.valor !== null && c.num === e.valor && c.den === 1 ? ' (por acaso, igual)' : ''}`;
      notas.push({ t, op: { color: '#ffffff', bg: 'rgba(160,40,32,0.95)', fontSize: 34, scale: 1.0, nivel: 1 }, comum: true }); // (também nos Resultados)
    }
    // (Fase 7c2) cada nota é um rótulo só, em linhas de até 52 letras (antes, um rótulo por linha: mais alto)
    notas.forEach((n, ni) => {
      const s = rot(g, isFinite(natTexto.linhaMax) ? n.t : quebrarTexto(n.t, 52).join('\n'), 0, 0, 0.05, n.op);
      if (!s.visible) return;
      s.position.set(x0 + s.scale.x / 2, descer(s.scale.y, ni === 0 ? passoAntes : 0.77), 0.05);
      if (n.comum) s.userData.erroComum = true;
      xMax = Math.max(xMax, x0 + s.scale.x);
    });
    const y = yc - hc / 2 - 0.1 + 0.168 - 0.62;
    const caixa = caixaComRotulos(g, { x0: x0 - 0.4, x1: xMax + 0.4, y0: y - 0.1, y1: cortadas ? topo + 0.5 : topo });
    const chave = 'expr|' + st.texto + '|' + passo + '|' + st.erroComum;
    if (natSt().chaveQuadro !== chave) { natSt().chaveQuadro = chave; enquadrarNat(caixa, DIR_PLANO, 1.06, 1.3); }
    updateShapeNameBanner(e.original + ' = ' + (passo >= e.passos.length && e.valor !== null ? fmtInt(e.valor) : '?'));
    return e;
  }

  // ---- Cena: potência e raiz com blocos ----
  function buildPotencia(g) {
    const st = natSt().pot;
    // pilula: o resumo na pílula do topo (Fase 7b); o letreiro amarelo da cena (titulo) traz a conta inteira.
    let caixa, titulo, pilula, plano3D = st.sub === 'cubo';
    // Fase 7c2: no celular com a área livre mais larga que alta (gaveta aberta), o letreiro e o rótulo de baixo
    // (sobra/falta ou desenho reduzido) vão numa coluna à direita da figura, em vez de empilhados acima e abaixo
    // dela (empilhados, a figura ficava com uns 40 px de altura para a letra caber com 15 px).
    const rg = ultimaRegiao, aoLado = natTexto.ativo && !natTexto.recolher && telaEstreita.matches && isFinite(natTexto.linhaMax) && (rg.x1 - rg.x0) > 1.5 * (rg.y1 - rg.y0);
    const coluna = []; // { texto, op } na coluna à direita (aoLado)
    let fig = null;    // extensão da figura (para a coluna): { x0, x1, y0, y1 }
    if (st.sub === 'raiz') {
      const r = contaRaiz(st.N), s = r.s;
      titulo = r.texto;
      pilula = r.exata ? `√${fmtInt(st.N)} = ${fmtInt(s)}` : `√${fmtInt(st.N)} não é exata`;
      const lado = Math.max(1, r.exata ? s : s + 1), u = Math.min(1, 9 / Math.max(lado, 1)), tam = 0.92 * u;
      if (r.desenha && st.N > 0) {
        const verdes = [], extras = [], faltam = [];
        for (let i = 0; i < s; i++) for (let j = 0; j < s; j++) verdes.push({ x: j * u, y: i * u, z: 0 });
        // os que sobram fazem a borda do próximo quadrado: a coluna da direita (de baixo para cima) e a fileira de cima
        const borda = [];
        for (let i = 0; i < s; i++) borda.push({ x: s * u, y: i * u, z: 0 });
        for (let j = 0; j <= s; j++) borda.push({ x: j * u, y: s * u, z: 0 });
        borda.forEach((p, i) => { if (i < r.sobra) extras.push(p); else if (!r.exata) faltam.push(p); });
        const cx = (lado - 1) * u / 2;
        [verdes, extras, faltam].forEach(l => l.forEach(p => { p.x -= cx; p.y += u / 2; }));
        const mv = cubosInstanciados(g, verdes, tam, COR_BLOCO_RAIZ); if (mv) mv.userData.blocos = { tipo: 'quadrado', n: verdes.length };
        const me = cubosInstanciados(g, extras, tam, COR_SOBRA); if (me) me.userData.blocos = { tipo: 'sobra', n: extras.length };
        arestasCubos(g, verdes.concat(extras), tam, 0x0a1c3a, 0.6);
        if (faltam.length) { arestasCubos(g, faltam, tam, 0xfdf9f1, 0.45); g.children[g.children.length - 1].userData.blocos = { tipo: 'falta', n: faltam.length }; }
        const w = lado * u;
        // Fase 7c2: "lado s" e "sobra… faltam…" embaixo, cada um logo abaixo do outro (pela altura de cada um)
        let base = 0;
        const e = natTexto.ativo ? natTexto.estica : 1;
        if (s) { const t0 = rot(g, `lado ${fmtInt(s)}`, -cx + (s - 1) * u / 2, -0.45, 0.5, { nivel: 2 }); t0.position.y = -folgaNat(0.23) - t0.scale.y * e / 2; base = t0.position.y - t0.scale.y * e / 2; }
        caixa = { x0: -w / 2 - 0.2, x1: w / 2 + 0.2, y0: Math.min(-0.9, base - 0.23), y1: w + 0.9 };
        fig = { x0: -w / 2, x1: w / 2, y0: 0, y1: w };
        const txtSobra = `${r.sobra === 1 ? 'sobra 1' : 'sobram ' + fmtInt(r.sobra)} · para o lado ${fmtInt(s + 1)} ${r.falta === 1 ? 'falta 1' : 'faltam ' + fmtInt(r.falta)}`;
        const opSobra = { color: '#3a2900', bg: 'rgba(255,169,77,0.97)', fontSize: 36, scale: 1.1, nivel: 1 };
        if (!r.exata && aoLado) coluna.push({ texto: txtSobra, op: opSobra });
        else if (!r.exata) {
          const t1 = rot(g, txtSobra, 0, -1.2, 0.5, opSobra); // (na frente dos blocos: na vista 3D, de cima, fica abaixo deles)
          t1.position.y = base - folgaNat(0.35) - t1.scale.y * e / 2;
          caixa.y0 = Math.min(-1.6, t1.position.y - t1.scale.y / 2 - 0.22); caixa.x0 = Math.min(caixa.x0, -t1.scale.x / 2 - 0.1); caixa.x1 = Math.max(caixa.x1, t1.scale.x / 2 + 0.1);
        }
      } else {
        const t = st.N === 0 ? ['√0 = 0: nenhum bloco'] : ['desenho reduzido: o quadrado teria mais de ' + fmtInt(TETO_QUADRADO) + ' blocos de lado', r.exata ? `lado ${fmtInt(s)}` : `entre ${fmtInt(s)} e ${fmtInt(s + 1)}`];
        const fim = pilhaNat(g, t, 0, 1.2 + 0.193, 0.3, i => Object.assign({ nivel: st.N === 0 ? 0 : 1 }, i ? ROT_NAT : ROT_AVISO_NAT), folgaNat(0.8 - 0.41));
        caixa = caixaComRotulos(g, { x0: -0.5, x1: 0.5, y0: Math.min(0, fim), y1: 2.2 }, 0.2);
      }
    } else {
      const e = st.sub === 'cubo' ? 3 : 2, c = contaPotencia(st.n, e), n = st.n;
      titulo = c.erro ? c.erro : c.texto;
      pilula = c.erro ? c.erro.split(':')[0] : `${fmtInt(n)}${sobrescrito(e)} = ${fmtInt(c.v)}`;
      if (!c.erro && n > 0) {
        const lado = c.desenha ? n : 10, u = Math.min(1, (e === 3 ? 6 : 9) / lado), tam = 0.92 * u, w = lado * u;
        if (c.desenha) {
          const pos = [];
          const zs = e === 3 ? n : 1;
          for (let k = 0; k < zs; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) pos.push({ x: (j - (n - 1) / 2) * u, y: (i + 0.5) * u, z: e === 3 ? (k - (n - 1) / 2) * u : 0 });
          const m = cubosInstanciados(g, pos, tam, COR_BLOCO); m.userData.blocos = { tipo: e === 3 ? 'cubo' : 'quadrado', n: pos.length };
          arestasCubos(g, pos, tam, 0x0a1c3a, 0.55);
        } else {
          const bloco = new THREE.Mesh(geoCaixa(w, w, e === 3 ? w : tam), matCor(COR_BLOCO, { roughness: 0.6 }));
          bloco.position.set(0, w / 2, 0); bloco.userData.blocos = { tipo: 'reduzido', n: 0 }; g.add(bloco);
          const l = [];
          for (let j = 1; j < 10; j++) { const x = -w / 2 + j * u, z = (e === 3 ? w : tam) / 2 + 0.01; l.push(x, 0, z, x, w, z, -w / 2, j * u, z, w / 2, j * u, z); }
          linhas(g, l, 0x0a1c3a, 0.6);
        }
        // Fase 7c2: os rótulos das arestas e o aviso de desenho reduzido se afastam da figura pelo tamanho de cada um
        const zf = e === 3 ? w / 2 + 0.05 : 0.6;
        const e3 = natTexto.ativo ? natTexto.estica : 1;
        const rb = rot(g, `${fmtInt(n)}`, 0, -0.45, zf, { nivel: 2 }); rb.position.y = -folgaNat(0.23) - rb.scale.y * e3 / 2;
        const re = rot(g, `${fmtInt(n)}`, -w / 2 - 0.55, w / 2, zf, { nivel: 2 }); re.position.x = -w / 2 - folgaNat(0.3) - re.scale.x / 2;
        let rd = null;
        if (e === 3) { rd = rot(g, `${fmtInt(n)}`, w / 2 + 0.55, 0.2, 0, { nivel: 2 }); rd.position.x = w / 2 + folgaNat(0.3) + rd.scale.x / 2; }
        caixa = { x0: Math.min(-w / 2 - 1.1, re.position.x - re.scale.x / 2 - 0.1), x1: Math.max(w / 2 + (e === 3 ? 1.1 : 0.4), rd ? rd.position.x + rd.scale.x / 2 + 0.1 : 0), y0: Math.min(c.desenha ? -0.9 : -1.7, rb.position.y - rb.scale.y / 2 - 0.22), y1: w + 0.9 };
        fig = { x0: re.position.x - re.scale.x / 2, x1: rd ? rd.position.x + rd.scale.x / 2 : w / 2, y0: 0, y1: w };
        const txtRed = `desenho reduzido: lado ${fmtInt(n)} passa de ${fmtInt(e === 3 ? TETO_CUBO : TETO_QUADRADO)} blocos`;
        const opRed = Object.assign({ nivel: 1 }, ROT_AVISO_NAT);
        if (!c.desenha && aoLado) coluna.push({ texto: txtRed, op: opRed });
        else if (!c.desenha) {
          const av = rot(g, txtRed, 0, -1.25, zf, opRed); // (Fase 7c2) no mesmo plano do rótulo de baixo: na vista 3D não sobe por cima dele
          av.position.y = Math.min(-1.25, rb.position.y - (rb.scale.y + av.scale.y) * e3 / 2 - folgaNat(0.18));
          caixa.y0 = Math.min(caixa.y0, av.position.y - av.scale.y / 2 - 0.25); caixa.x0 = Math.min(caixa.x0, -av.scale.x / 2 - 0.1); caixa.x1 = Math.max(caixa.x1, av.scale.x / 2 + 0.1);
        }
      } else {
        const t = c.erro ? quebrarTexto(c.erro, 44) : [`0${sobrescrito(e)} = 0: nenhum bloco`];
        // (Fase 7c2) o aviso repete o letreiro: é complementar (sai primeiro se não houver lugar)
        const fim = pilhaNat(g, t, 0, 1.2 + (c.erro ? 0.193 : 0.218), 0.3, () => Object.assign({ nivel: c.erro ? 1 : 0 }, c.erro ? ROT_AVISO_NAT : ROT_NAT), folgaNat(0.8 - 0.437));
        caixa = caixaComRotulos(g, { x0: -0.5, x1: 0.5, y0: Math.min(1.0, fim), y1: 2 }, 0.2);
        plano3D = false;
      }
    }
    // Fase 7c: cena apertada (modo aula com a gaveta aberta no celular): o letreiro se recolhe no "ⓘ" da faixa
    // da gaveta e a figura fica com a cena toda; a conta continua na pílula (quando cabe) e nos Resultados.
    // Fase 7c2: o letreiro fica acima da figura (a base dele a ~0,85 do alto dela, ou mais se a letra cresceu) e,
    // longo ou no celular, quebra em linhas; recolhido (natTexto.recolher), vai para o "ⓘ".
    const recolhido = natTexto.recolher;
    if (aoLado && fig) {
      // coluna ao lado da figura: o letreiro em cima e o outro rótulo embaixo, centrada na altura da figura
      const fc = folgaNat(0.4), lm = natTexto.linhaMax;
      natTexto.linhaMax = Math.max(lm * 0.4, lm - (fig.x1 - fig.x0) - 3 * fc);
      // (vista 3D: a câmera olha o centro da caixa, à direita da figura, e vê as faces da direita dos blocos, que avançam
      // na tela: a coluna se afasta mais 15% da largura da figura; no cubo, visto de cima e da direita, ela fica no plano
      // da face de trás, 0,7 × aresta e 3 folgas além do cubo, que é onde a face da direita termina na tela)
      const wc = Math.min(st.n, TETO_CUBO) * Math.min(1, 6 / Math.min(Math.max(st.n, 1), TETO_CUBO)) || 6;
      const xc = fig.x1 + (plano3D ? fc * 3 + 0.7 * wc : fc * 1.5 + 0.15 * (fig.x1 - fig.x0)), zc = plano3D ? -wc / 2 : 0.5;
      const itens = [{ texto: titulo, op: ROT_DESTAQUE, titulo: true }].concat(coluna).map(it => { const sp = rot(g, it.texto, 0, 0, zc, it.op); if (it.titulo) sp.userData.tituloPot = titulo; return sp; });
      natTexto.linhaMax = lm;
      const e = natTexto.estica, alto = itens.reduce((h, sp) => h + sp.scale.y * e, 0) + fc * (itens.length - 1);
      let y = (fig.y0 + fig.y1) / 2 + alto / 2;
      itens.forEach(sp => { sp.position.set(xc + sp.scale.x / 2, y - sp.scale.y * e / 2, zc); y -= sp.scale.y * e + fc; });
      caixaComRotulos(g, caixa);
    } else {
      const topoFig = caixa.y1 - 0.9;
      const tt = rot(g, titulo, 0, caixa.y1 + 0.2, plano3D ? 0 : 0.3, ROT_DESTAQUE);
      // (Fase 7c2) na vista 3D padrão, de cima, a aresta de trás do alto da figura sobe na tela: a base do letreiro fica
      // acima dela com a folga (conta feita com a direção da câmera; na vista 2D vale a folga de antes)
      const dirL = (plano3D ? DIR_CUBO : DIR_PLANO).clone().normalize(), upL = new THREE.Vector3(0, 1, 0).addScaledVector(dirL, -dirL.y).normalize();
      const zTras = fig ? (plano3D ? -(fig.y1 - fig.y0) / 2 : -0.5) : tt.position.z;
      const y3D = (topoFig * upL.y + zTras * upL.z + tt.scale.y / 2 + Math.max(0.15 * tt.scale.y, 0.6 * natTexto.gap) - tt.position.z * upL.z) / upL.y;
      tt.position.y = Math.max(caixa.y1 + 0.2, topoFig + folgaNat(0.85) + tt.scale.y / 2, fig ? y3D : -Infinity);
      tt.userData.tituloPot = titulo;
      if (!recolhido) {
        caixa.y1 = tt.position.y + tt.scale.y / 2 + 0.15;
        caixa.x0 = Math.min(caixa.x0, -tt.scale.x / 2 - 0.1); caixa.x1 = Math.max(caixa.x1, tt.scale.x / 2 + 0.1);
      }
    }
    if (!plano3D) caixaComRotulos(g, caixa);
    const chave = 'pot|' + st.sub + '|' + (st.sub === 'raiz' ? st.N : st.n) + '|' + caixa.x0.toFixed(2) + '|' + recolhido;
    if (natSt().chaveQuadro !== chave) {
      natSt().chaveQuadro = chave;
      if (plano3D) { // cubo: a esfera que envolve o cubo e os rótulos
        const w = Math.min(st.n, TETO_CUBO) * Math.min(1, 6 / Math.min(Math.max(st.n, 1), TETO_CUBO)) || 1;
        enquadrarEsfera(new THREE.Vector3((caixa.x0 + caixa.x1) / 2, (caixa.y0 + caixa.y1) / 2, 0), Math.hypot((caixa.x1 - caixa.x0) / 2, (caixa.y1 - caixa.y0) / 2, w / 2), DIR_CUBO);
        vista.caixaFrente = { cx: (caixa.x0 + caixa.x1) / 2, cy: (caixa.y0 + caixa.y1) / 2, meiaX: (caixa.x1 - caixa.x0) / 2 * 1.08, meiaY: (caixa.y1 - caixa.y0) / 2 * 1.08 };
      } else enquadrarNat(caixa, DIR_PLANO, 1.06, 1.3);
    }
    updateShapeNameBanner(pilula);
  }

  // Fase 7c2: altura da letra dos rótulos NA TELA, nas duas vistas padrão da ferramenta: a 2D (ortográfica, com a
  // escala de pose2D) e a 3D (perspectiva da pose, pela profundidade de cada rótulo). Devolve a menor letra (px), a
  // menor escala (px por unidade do mundo) entre os rótulos e a escala da vista 2D.
  const LETRA_MIN = 15; // px de tela (a especificação pede pelo menos 14 no celular)
  function letraNaTelaNat(g) {
    const r = ultimaRegiao, tan = tanMeioFov();
    const hl = Math.max(1, r.y1 - r.y0), asp = Math.max(0.2, (r.x1 - r.x0) / hl);
    let meia;
    if (planoNaturais() === 'cima' && vista.caixaCima) { const c = vista.caixaCima; meia = Math.max(c.meiaZ, c.meiaX / asp) * 1.12 * (r.H / hl); }
    else if (planoNaturais() !== 'cima' && vista.caixaFrente) { const f = vista.caixaFrente; meia = Math.max(f.meiaY, f.meiaX / asp) * (r.H / hl); }
    else meia = pose.off.length() * tan;
    const k2 = r.H / (2 * Math.max(1e-6, meia));
    const olho = pose.alvo.clone().add(pose.off), frente = pose.off.clone().normalize().negate();
    const p = new THREE.Vector3(), sc = new THREE.Vector3();
    let letra = Infinity, k = Infinity, n = 0;
    g.updateMatrixWorld(true);
    g.traverse(o => {
      if (!o.isSprite || !o.visible || !o.userData.fracLetra) return;
      p.setFromMatrixPosition(o.matrixWorld); sc.setFromMatrixScale(o.matrixWorld);
      const prof = Math.max(1e-3, p.sub(olho).dot(frente));
      const ko = Math.min(k2, r.H / (2 * tan * prof));
      letra = Math.min(letra, sc.y * o.userData.fracLetra * ko); k = Math.min(k, ko); n++;
    });
    return { letra, k: n ? k : k2, k2, n };
  }
  // (só com os rótulos aumentados: no tamanho original as folgas de antes já bastam e a figura não encolhe)
  const esticaDe = d => { const n = d.clone().normalize(); return natTexto.piso > 0 ? 1.03 / Math.sqrt(Math.max(0.2, 1 - n.y * n.y)) : 1; };
  const DIR_CUBO = new THREE.Vector3(0.55, 0.5, 0.75);
  function montarNaturais(g) {
    const m = natSt().mode;
    natTexto.estica = esticaDe(m === 'caixas' ? DIR_3D_NAT : m === 'potencia' && natSt().pot.sub === 'cubo' ? DIR_CUBO : DIR_PLANO);
    natTexto.ativo = true;
    try {
      if (m === 'caixas') { if (caixasSt().sub === 'arranjo') buildArranjo(g); else buildRepartir(g); }
      else if (m === 'barras') buildBarras(g);
      else if (m === 'expressao') buildExpressao(g);
      else buildPotencia(g);
    } finally { natTexto.ativo = false; }
    // rótulos fora da cena (recolhidos no "ⓘ" ou complementares sem lugar): saem do grupo de vez
    const fora = [];
    g.traverse(o => { if (o.isSprite && o.userData.recolhido) fora.push(o); });
    fora.forEach(o => o.parent.remove(o));
    if (natQuadroNovo) refinarQuadro3D(g);
  }
  // Fase 7c2: quando a figura é (re)enquadrada, os rótulos ganham um piso de letra e quebram em linhas até a menor
  // letra na tela (vistas 2D e 3D padrão) ficar com LETRA_MIN px; a figura continua inteira na área livre (o
  // enquadramento conta os rótulos). Se nem assim couber (cena baixa: modo aula com a gaveta aberta no celular), os
  // rótulos se recolhem no "ⓘ" da faixa da gaveta (tocar nele recolhe a gaveta) em vez de ficarem ilegíveis.
  function buildNaturaisGroup() {
    const st = natSt();
    natRefs = null;
    const tx = st.texto || (st.texto = { piso: 0, linhaMax: Infinity, gap: 0, recolher: false, corte: Infinity });
    Object.assign(natTexto, { piso: tx.piso, linhaMax: tx.linhaMax, gap: tx.gap, recolher: tx.recolher, corte: tx.corte });
    const chave0 = st.chaveQuadro;
    let g = new THREE.Group();
    montarNaturais(g);
    if (st.chaveQuadro !== chave0) {
      const refazer = () => { liberar(g); terminarAnimacoesNaturais(); st.chaveQuadro = ''; natRefs = null; g = new THREE.Group(); natTexto.niveis = new Set(); montarNaturais(g); };
      const larg = Math.max(1, ultimaRegiao.x1 - ultimaRegiao.x0);
      // A letra na tela L cresce com o piso p (em unidades do mundo) e satura (os rótulos maiores afastam a câmera):
      // o primeiro passo põe p = alvo ÷ k; os seguintes acertam p pela secante de L(p). Devolve se chegou ao mínimo.
      const alvo = LETRA_MIN * 1.03;
      const ajustar = () => {
        let melhor = null, ok = true, ant = null;
        for (let i = 0; i < 6; i++) {
          const med = letraNaTelaNat(g);
          if (!med.n) return true;
          ok = med.letra >= LETRA_MIN - 0.05;
          const pAtual = med.letra / med.k; // letra (mundo) do menor rótulo
          if (!ok && (!melhor || med.letra > melhor.letra)) melhor = { letra: med.letra, piso: natTexto.piso, linhaMax: natTexto.linhaMax, gap: natTexto.gap };
          let piso = alvo / med.k;
          if (ant && med.letra > ant.letra + 0.05 && pAtual > ant.p + 1e-9) {
            piso = pAtual + (alvo - med.letra) * (pAtual - ant.p) / (med.letra - ant.letra);
            // modelo da secante: 1/k = b + s·p, então L(p) = p ÷ (b + s·p) nunca passa de 1/s
            const s1 = (1 / med.k - 1 / ant.k) / (pAtual - ant.p);
            if (!ok && s1 > 0 && 1 / s1 < LETRA_MIN * 0.97) break;
          } else if (ant && !ok) break; // a letra não cresce mais com o piso: não cabe (fica a melhor tentativa)
          piso = Math.max(piso, 0) || 0;
          if (ant) piso = Math.min(piso, pAtual * 3);
          const linhaMax = larg * 0.88 / med.k2, gap = 8 / med.k;
          const igual = Math.abs(piso - natTexto.piso) <= 0.04 * piso && Math.abs(linhaMax - natTexto.linhaMax) <= 0.04 * linhaMax;
          if (ok && (igual || i > 0 || !natTexto.piso)) return true; // (do tamanho original já cabe: fica)
          if (i === 5) break;
          ant = { p: pAtual, letra: med.letra, k: med.k };
          Object.assign(natTexto, { piso, linhaMax, gap });
          refazer();
        }
        if (ok) return true;
        if (melhor && (melhor.piso !== natTexto.piso || melhor.linhaMax !== natTexto.linhaMax)) { Object.assign(natTexto, { piso: melhor.piso, linhaMax: melhor.linhaMax, gap: melhor.gap }); refazer(); }
        return false;
      };
      // cada enquadramento recomeça do tamanho original dos rótulos (o resultado não depende do que veio antes)
      const nominal = corte => { Object.assign(natTexto, { piso: 0, linhaMax: Infinity, gap: 0, recolher: false, corte }); refazer(); };
      const apertada = document.body.classList.contains('cena-apertada');
      if (apertada) { // cena mais baixa que os próprios botões (Fase 7c): os rótulos vão direto para o "ⓘ"
        if (!natTexto.recolher || natTexto.piso || isFinite(natTexto.linhaMax)) { Object.assign(natTexto, { piso: 0, linhaMax: Infinity, gap: 0, recolher: true, corte: Infinity }); refazer(); }
      } else if (natTexto.piso || isFinite(natTexto.linhaMax) || natTexto.recolher || isFinite(natTexto.corte)) nominal(Infinity);
      let ok = apertada || ajustar();
      // não coube: tira da cena os rótulos complementares (nível 2, depois 1; eles estão nos Resultados)
      for (const corte of [2, 1]) {
        if (ok) break;
        if (![...natTexto.niveis].some(n => n >= corte)) continue;
        nominal(corte); ok = ajustar();
      }
      // nem o essencial cabe com a gaveta aberta no celular: os rótulos vão para o "ⓘ" (tocar nele recolhe a gaveta)
      if (!ok && telaEstreita.matches && !document.body.classList.contains('gaveta-fechada')) { Object.assign(natTexto, { recolher: true, corte: Infinity }); refazer(); }
      Object.assign(tx, { piso: natTexto.piso, linhaMax: natTexto.linhaMax, gap: natTexto.gap, recolher: natTexto.recolher, corte: natTexto.corte });
    }
    atualizarLetreiroMini(); // Fase 7c: o "ⓘ" aparece com os rótulos recolhidos
    atualizarTextosNaturais();
    // A pílula do topo mudou de texto (e de altura): a faixa livre muda (no celular e, Fase 7b, na tela larga).
    const f = regiaoLivre();
    if (Math.abs(f.y0 - ultimaRegiao.y0) > 0.5 || Math.abs(f.y1 - ultimaRegiao.y1) > 0.5 || !!f.semPilula !== document.getElementById('shapeNameBanner').classList.contains('pilula-sem-lugar')) requestAnimationFrame(aplicarProjecao);
    return g;
  }

  // ---- painel de Resultados e textos ----
  const TITULO_NAT = { caixas: 'Caixas da cooperativa', barras: 'Modelo de barras', expressao: 'Expressão passo a passo', potencia: 'Potência e raiz' };
  function escHtml(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function linhaStat(lab, num, cor) { return `<div class="stat-line"><span class="lab">${lab}</span><span class="num${cor ? ' ' + cor : ''}">${num}</span></div>`; }
  function atualizarTextosNaturais() {
    const s = natSt(), m = s.mode, linhasEl = document.getElementById('natStatLinhas'), fb = document.getElementById('natFormulaBox'), info = document.getElementById('natInfo');
    document.getElementById('natStatTitulo').textContent = TITULO_NAT[m];
    let L = '', F = '', I = '';
    if (m === 'caixas' && s.caixas.sub === 'arranjo') {
      const st = s.caixas, c = contaArranjo(st.filas, st.colunas, st.camadas);
      L = linhaStat('Caixas em uma camada', `${fmtInt(st.filas)} × ${fmtInt(st.colunas)} = ${fmtInt(c.camada)}`) + linhaStat('Camadas', fmtInt(st.camadas)) + linhaStat('Total de caixas', fmtInt(c.total), 'green');
      F = `Cada camada tem <b>${fmtInt(st.filas)} filas × ${fmtInt(st.colunas)} colunas = ${fmtInt(c.camada)}</b> caixas. ${st.camadas > 1 ? `Com <b>${fmtInt(st.camadas)} camadas</b> iguais: ${fmtInt(c.camada)} × ${fmtInt(st.camadas)} = <b>${fmtInt(c.total)}</b>.` : ''} Multiplicar conta as caixas sem contar uma a uma${st.filas === st.colunas && st.colunas === st.camadas ? `; e ${fmtInt(st.filas)} × ${fmtInt(st.filas)} × ${fmtInt(st.filas)} = ${fmtInt(st.filas)}³` : ''}.`;
      if (!c.desenha) I = avisoTetoArranjo();
    } else if (m === 'caixas') {
      const st = s.caixas, rp = repartir(st.itens, st.porCaixa, st.como);
      if (!st.embalado) {
        L = linhaStat('Itens', fmtInt(st.itens)) + linhaStat(st.como === 'grupos' ? 'Grupos' : 'Cabem em cada caixa', fmtInt(st.porCaixa)) + linhaStat(st.como === 'grupos' ? 'Cada grupo fica com' : 'Caixas cheias', '?', 'orange');
        F = `Antes de repartir, peça a aposta da turma: ${st.como === 'grupos' ? `com quantos itens fica cada grupo e quantos sobram?` : `quantas caixas ficam cheias, quantos itens sobram e quantas caixas são necessárias para levar todos?`} Depois toque em <b>Repartir</b>.`;
      } else {
        L = linhaStat('Divisão', rp.divisao, 'green') + (st.como === 'grupos' ? linhaStat('Cada grupo', fmtInt(rp.q)) + linhaStat('Sobram', fmtInt(rp.r)) : linhaStat('Caixas cheias', fmtInt(rp.q)) + linhaStat('Sobram (resto)', fmtInt(rp.r)) + linhaStat('Caixas para levar todos', fmtInt(rp.necessarias), 'orange'));
        F = (st.contaItens ? `Itens: <b>${escHtml(st.contaItens)}</b>.<br>` : '') + `<b>${rp.divisao}</b>. O resto lido no problema:<ul class="nat-leituras">${rp.leituras.map(t => `<li>${t}</li>`).join('')}</ul>Confira: ${rp.conferencia}.` + (rp.multiplos ? `<br><br>${rp.multiplos}` : '');
      }
    } else if (m === 'barras') {
      const b = s.barras, av = avaliarBarras();
      if (av.modelo) {
        const mo = av.modelo;
        L = linhaStat('O problema pede', mo.nomeResposta) + linhaStat('Resposta', b.revelado ? fmtInt(mo.resposta) : '?', 'green');
        F = b.revelado ? `As contas, na ordem:<ol class="nat-passos">${mo.contas.map(t => `<li>${escHtml(t)}</li>`).join('')}</ol>` : 'Desenhe o problema com a turma: o que é a parte, o que é o todo, quem tem mais. Marque o <b>?</b> e só depois toque em <b>Mostrar a conta</b>.';
      } else { L = ''; F = escHtml(av.erroModelo || 'Confira os números marcados no painel.'); }
    } else if (m === 'expressao') {
      const e = exprAtual(), st = s.expr;
      if (e.erroLeitura) { L = ''; F = escHtml(e.erroLeitura); }
      else {
        const passo = Math.min(st.passo, e.passos.length);
        L = linhaStat('Expressão', escHtml(e.original)) + linhaStat('Etapa', `${fmtInt(passo)} de ${fmtInt(e.passos.length)}`) + linhaStat('Valor', passo >= e.passos.length && e.valor !== null ? fmtInt(e.valor) : '?', 'green');
        F = `<ol class="nat-passos">${e.passos.map((p, i) => i < passo ? `<li><b>${escHtml(p.conta)}</b> → ${escHtml(p.depois)}<span class="porque">${p.porque}</span></li>` : i === passo ? `<li class="atual">${p.erro ? '⚠ ' + escHtml(p.erro) : 'Próxima: ' + escHtml(p.antes.filter(x => x.d).map(x => x.txt.trim()).join(''))}<span class="porque">${p.erro ? '' : p.porque}</span></li>` : '').join('')}</ol>`;
        if (!e.passos.length) F = 'Esta expressão já é um número.';
        if (st.erroComum) {
          const c = e.comum;
          F += `<div class="nat-erro-comum">${!c.mistura ? 'Esta expressão não mistura + ou − com × ou ÷: da esquerda para a direita já é a ordem certa.'
            : !c.ok ? 'Da esquerda para a direita (errado), a conta nem daria um número.'
              : `<b>Erro comum</b> (da esquerda para a direita, sem olhar a ordem): ${escHtml(c.contas.join('; '))} → <b>${escHtml(c.texto)}</b>.${e.valor !== null ? ` O certo é <b>${fmtInt(e.valor)}</b>: × e ÷ vêm antes de + e −.` : ''}`}</div>`;
        }
      }
    } else {
      const st = s.pot;
      if (st.sub === 'raiz') {
        const r = contaRaiz(st.N);
        L = linhaStat('Blocos', fmtInt(st.N)) + linhaStat('Raiz', r.exata ? fmtInt(r.s) : 'não é exata', 'green');
        F = r.exata ? `Com <b>${fmtInt(st.N)}</b> blocos dá para montar um quadrado de lado <b>${fmtInt(r.s)}</b>: √${fmtInt(st.N)} = ${fmtInt(r.s)}, porque ${fmtInt(r.s)} × ${fmtInt(r.s)} = ${fmtInt(st.N)}.`
          : `${escHtml(r.texto)}. O maior quadrado tem lado <b>${fmtInt(r.s)}</b> (${fmtInt(r.s * r.s)} blocos) e ${r.sobra === 1 ? 'sobra 1' : `sobram <b>${fmtInt(r.sobra)}</b>`}; para o lado ${fmtInt(r.s + 1)} ${r.falta === 1 ? 'falta 1 bloco' : `faltam ${fmtInt(r.falta)} blocos`}. A raiz quadrada exata só existe quando os blocos formam um quadrado.`;
      } else {
        const e = st.sub === 'cubo' ? 3 : 2, c = contaPotencia(st.n, e);
        L = c.erro ? '' : linhaStat('Lado n', fmtInt(st.n)) + linhaStat(e === 3 ? 'Blocos do cubo' : 'Blocos do quadrado', fmtInt(c.v), 'green');
        F = c.erro ? escHtml(c.erro) : (e === 2 ? `${c.texto}: ${fmtInt(st.n)} filas de ${fmtInt(st.n)} blocos. O quadrado de lado n tem n × n blocos (n²: "n ao quadrado").` : `${c.texto}: ${fmtInt(st.n)} camadas de ${fmtInt(st.n)} × ${fmtInt(st.n)} = ${fmtInt(st.n * st.n)} blocos.`);
      }
    }
    linhasEl.innerHTML = L; fb.innerHTML = F; info.textContent = I || (natAnim ? 'Repartindo…' : '');
  }
  function avisoTetoArranjo() { return `Acima de ${fmtInt(TETO_ARRANJO)} caixas ou de ${fmtInt(TETO_LADO_ARRANJO)} por lado, a pilha aparece em escala (desenho reduzido). A conta vale para qualquer número.`; }

  // ---- controles ----
  const NAT_PARAMS = { caixas: 'natCaixasParams', barras: 'natBarrasParams', expressao: 'natExprParams', potencia: 'natPotParams' };
  function vistaNaturais() { const s = natSt(); return s.mode === 'barras' || s.mode === 'expressao' || (s.mode === 'potencia' && s.pot.sub !== 'cubo') ? '2d' : '3d'; }
  function planoNaturais() { const s = natSt(); return s.mode === 'caixas' && s.caixas.sub === 'arranjo' ? 'cima' : 'frente'; }
  function marcarBotoes(sel, attr, valor) { document.querySelectorAll(sel).forEach(b => { const a = b.dataset[attr] === String(valor); b.classList.toggle('active', a); b.setAttribute('aria-pressed', a ? 'true' : 'false'); }); }
  function refazerNaturais(novaVista) { terminarAnimacoesNaturais(); if (novaVista) { vistaDaAba(); atualizarDica(); } natSt().chaveQuadro = ''; rebuild(); }
  function trocarModoNaturais(modo) {
    natSt().mode = modo;
    marcarBotoes('.nat-mode-btn', 'mode', modo);
    Object.keys(NAT_PARAMS).forEach(k => document.getElementById(NAT_PARAMS[k]).classList.toggle('hidden', k !== modo));
    if (modo === 'barras') renderBarrasInputs();
    refazerNaturais(true);
  }
  document.querySelectorAll('.nat-mode-btn').forEach(b => b.addEventListener('click', () => trocarModoNaturais(b.dataset.mode)));
  function trocarSubCaixas(sub) {
    caixasSt().sub = sub;
    marcarBotoes('.nat-caixas-btn', 'sub', sub);
    document.getElementById('natArranjoBox').classList.toggle('hidden', sub !== 'arranjo');
    document.getElementById('natRepartirBox').classList.toggle('hidden', sub !== 'repartir');
    refazerNaturais(true);
  }
  document.querySelectorAll('.nat-caixas-btn').forEach(b => b.addEventListener('click', () => trocarSubCaixas(b.dataset.sub)));
  // Enquanto digita, aplica só o que serve; ao sair da caixa (change), marca o que não serve.
  function ligarCampo(id, validar, aplicar, aviso, info, grupo) {
    const inp = document.getElementById(id), avisoEl = document.getElementById(aviso);
    const doGrupo = () => (grupo || [id]).map(i => document.getElementById(i));
    const f = (final) => {
      const r = validar(inp.value);
      if (r.erro) { if (final) { marcar(inp, r.erro); mostrarAvisos(avisoEl, doGrupo(), info ? info() : ''); } return; }
      marcar(inp, '');
      if (final && !ehConta(inp.value)) inp.value = fmtInt(r.v);
      aplicar(r);
      mostrarAvisos(avisoEl, doGrupo(), info ? info() : '');
    };
    inp.addEventListener('input', () => f(false));
    inp.addEventListener('change', () => f(true));
  }
  Object.keys(NAT_CAMPOS).forEach(id => {
    const c = NAT_CAMPOS[id];
    ligarCampo(id, t => validarNatural(t, c.nome, c.ex, c.min, c.erroMin), r => { if (caixasSt()[c.k] !== r.v) { caixasSt()[c.k] = r.v; rebuildNoQuadro(); } }, 'natArranjoAviso', () => contaArranjo(caixasSt().filas, caixasSt().colunas, caixasSt().camadas).desenha ? '' : avisoTetoArranjo(), Object.keys(NAT_CAMPOS));
  });
  ligarCampo('natItens', validarItens, r => { const st = caixasSt(); if (st.itens !== r.v || st.contaItens !== (r.conta || '')) { st.itens = r.v; st.contaItens = r.conta || ''; st.embalado = false; terminarAnimacoesNaturais(); rebuildNoQuadro(); } }, 'natRepartirAviso', null, ['natItens', 'natPorCaixa']);
  ligarCampo('natPorCaixa', t => validarPorCaixa(t, caixasSt().como), r => { const st = caixasSt(); if (st.porCaixa !== r.v) { st.porCaixa = r.v; st.embalado = false; terminarAnimacoesNaturais(); rebuildNoQuadro(); } }, 'natRepartirAviso', null, ['natItens', 'natPorCaixa']);
  function trocarComo(como) {
    const st = caixasSt(); st.como = como; st.embalado = false;
    marcarBotoes('.nat-como-btn', 'como', como);
    document.getElementById('natPorCaixaRotulo').textContent = como === 'grupos' ? 'Entre quantos grupos' : 'Cabem em cada caixa';
    refazerNaturais(false);
  }
  document.querySelectorAll('.nat-como-btn').forEach(b => b.addEventListener('click', () => trocarComo(b.dataset.como)));
  document.getElementById('natEmbalarBtn').addEventListener('click', embalar);
  document.getElementById('natDesembalarBtn').addEventListener('click', () => { caixasSt().embalado = false; refazerNaturais(false); });
  // Divisores do número de itens: a aba MMC e MDC já mostra (piso N × N: os divisores do lado viram as lajotas).
  document.getElementById('natDivisoresBtn').addEventListener('click', () => {
    const N = caixasSt().itens;
    if (N < 1) { marcarCampo(document.getElementById('natItens'), document.getElementById('natRepartirAviso'), '0 é múltiplo de todos os números: os divisores só fazem sentido a partir de 1.'); return; }
    clicar('.tab-btn[data-tab="mmcmdc"]');
    aulaPiso(N, N);
  });

  // barras
  function renderBarrasInputs() {
    const b = natSt().barras, box = document.getElementById('natBarrasInputs'), pedido = pedidoBarras(), dados = dadosDasBarras(b.tipo, pedido, b.n);
    document.getElementById('natBarrasPartesN').classList.toggle('hidden', b.tipo !== 'partes');
    const campos = camposBarras(b.tipo, b.n);
    const av = avaliarBarras();
    let html = campos.map(c => {
      const dado = dados.includes(c.k), ehPedido = c.pede !== undefined && (c.pede === pedido || (c.pede === 'unidade' && pedido.startsWith('unidade')));
      let valor = b.txt[c.k];
      if (!dado) { const mo = av.modelo; valor = ehPedido ? (b.revelado && mo ? fmtInt(mo.resposta) : '?') : (b.revelado && mo ? fmtInt(valorDoCampo(mo, c.k)) : '…'); }
      const pede = c.pede !== undefined ? `<button class="ctrl-btn nat-pede${ehPedido ? ' active' : ''}" data-campo="${c.k}" aria-pressed="${ehPedido}" aria-label="O problema pede: ${c.rot}">?</button>` : '<span style="flex:0 0 40px;"></span>';
      return `<div class="nat-barra-linha"><label for="natB_${c.k}">${c.rot}</label><input type="text" id="natB_${c.k}" class="campo nat-barra-input" data-campo="${c.k}" inputmode="text" autocomplete="off" value="${valor}"${dado ? '' : ' disabled'}>${pede}</div>`;
    }).join('');
    if (b.tipo === 'vezes' && pedido.startsWith('unidade')) html += `<div style="display:flex; gap:6px; align-items:center; margin:4px 0 6px;"><span style="font-size:12px; font-weight:700; flex:1;">Sabendo:</span><button class="ctrl-btn nat-sabe-btn${b.vezesSabe === 'maior' ? ' active' : ''}" data-sabe="maior" aria-pressed="${b.vezesSabe === 'maior'}">a barra maior</button><button class="ctrl-btn nat-sabe-btn${b.vezesSabe === 'total' ? ' active' : ''}" data-sabe="total" aria-pressed="${b.vezesSabe === 'total'}">o total</button></div>`;
    box.innerHTML = html;
    box.querySelectorAll('.nat-barra-input').forEach(inp => {
      const k = inp.dataset.campo;
      if (av.erros && av.erros[k]) marcar(inp, av.erros[k]);
      const f = (final) => {
        b.txt[k] = inp.value;
        const r = validarNaturalOuConta(inp.value, 'o valor', '12', k === 'vezes' ? 1 : 0, 'Use pelo menos 1 vez (a barra maior é feita de partes iguais à menor).');
        if (r.erro) { if (final) marcar(inp, r.erro); } else { marcar(inp, ''); if (final && !r.conta) { inp.value = fmtInt(r.v); b.txt[k] = inp.value; } }
        b.revelado = false;
        avisosBarras();
        rebuildNoQuadro();
      };
      inp.addEventListener('input', () => f(false));
      inp.addEventListener('change', () => { f(true); renderBarrasInputs(); });
    });
    box.querySelectorAll('.nat-pede').forEach(bt => bt.addEventListener('click', () => {
      const c = campos.find(x => x.k === bt.dataset.campo);
      if (b.tipo === 'vezes' && c.pede === 'unidade') b.pedidos.vezes = b.vezesSabe === 'maior' ? 'unidade' : 'unidadeT';
      else b.pedidos[b.tipo] = c.pede;
      b.revelado = false;
      renderBarrasInputs(); refazerNaturais(false);
    }));
    box.querySelectorAll('.nat-sabe-btn').forEach(bt => bt.addEventListener('click', () => {
      b.vezesSabe = bt.dataset.sabe; b.pedidos.vezes = b.vezesSabe === 'maior' ? 'unidade' : 'unidadeT'; b.revelado = false;
      renderBarrasInputs(); refazerNaturais(false);
    }));
    avisosBarras();
  }
  function valorDoCampo(mo, k) { if (k.startsWith('p') && mo.partes) return mo.partes[+k.slice(1)]; return mo[k] !== undefined ? mo[k] : 0; }
  function avisosBarras() {
    const av = avaliarBarras(), el = document.getElementById('natBarrasAviso');
    const inputs = document.querySelectorAll('.nat-barra-input');
    const k = av.modelo && natSt().barras.tipo === 'vezes' ? av.modelo.vezes : 0;
    mostrarAvisos(el, inputs, k > TETO_UNIDADES_BARRA ? `Com mais de ${fmtInt(TETO_UNIDADES_BARRA)} vezes, a barra maior aparece como um bloco só (desenho reduzido); a conta vale para qualquer número.` : '');
    if (!el.textContent && av.erroModelo) { el.textContent = '⚠ ' + av.erroModelo; el.classList.add('aviso-erro'); }
  }
  document.querySelectorAll('.nat-barras-btn').forEach(bt => bt.addEventListener('click', () => {
    natSt().barras.tipo = bt.dataset.tipo; natSt().barras.revelado = false;
    marcarBotoes('.nat-barras-btn', 'tipo', bt.dataset.tipo);
    renderBarrasInputs(); refazerNaturais(false);
  }));
  document.querySelectorAll('.nat-npartes-btn').forEach(bt => bt.addEventListener('click', () => {
    const b = natSt().barras; b.n = parseInt(bt.dataset.n, 10); b.revelado = false;
    if (typeof b.pedidos.partes === 'number' && b.pedidos.partes >= b.n) b.pedidos.partes = b.n - 1;
    marcarBotoes('.nat-npartes-btn', 'n', b.n);
    renderBarrasInputs(); refazerNaturais(false);
  }));
  function revelarBarras(v) { natSt().barras.revelado = v; renderBarrasInputs(); rebuild(); }
  document.getElementById('natBarrasRevelarBtn').addEventListener('click', () => revelarBarras(true));
  document.getElementById('natBarrasEsconderBtn').addEventListener('click', () => revelarBarras(false));

  // expressão
  const EXEMPLOS_EXPR = ['4 + 2 × (9 − 3)', '30 − 12 ÷ 4 × 2', '2⁴ + √49 × 3', '{50 − [3 × (12 − 7) + 5]} ÷ 6', '(7 + 8) × 6 − 4²'];
  function aplicarExpressao(final) {
    const inp = document.getElementById('natExprInput'), st = natSt().expr;
    const e = lerExpressao(inp.value);
    if (e.erro) { if (final || !inp.value.trim()) { marcarCampo(inp, document.getElementById('natExprAviso'), e.erro); st.texto = inp.value; st.passo = 0; rebuildNoQuadro(); } return; }
    marcarCampo(inp, document.getElementById('natExprAviso'), '');
    if (st.texto !== inp.value) { st.texto = inp.value; st.passo = 0; rebuildNoQuadro(); }
  }
  const exprInp = document.getElementById('natExprInput');
  exprInp.addEventListener('input', () => aplicarExpressao(false));
  exprInp.addEventListener('change', () => aplicarExpressao(true));
  exprInp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); aplicarExpressao(true); } });
  function definirExpressao(t) { exprInp.value = t; aplicarExpressao(true); }
  document.querySelectorAll('.nat-tecla-btn').forEach(bt => bt.addEventListener('click', () => {
    const t = bt.dataset.tecla, v = exprInp.value;
    const i = typeof exprInp.selectionStart === 'number' ? exprInp.selectionStart : v.length, j = typeof exprInp.selectionEnd === 'number' ? exprInp.selectionEnd : v.length;
    const ins = t === '²' ? '²' : (t === '√' ? '√' : ' ' + t + ' ');
    exprInp.value = (v.slice(0, i) + ins + v.slice(j)).replace(/\s{2,}/g, ' ');
    aplicarExpressao(false);
    if (exprInp.focus) exprInp.focus();
  }));
  function passoExpressao(delta) {
    const st = natSt().expr, e = exprAtual();
    if (e.erroLeitura) return;
    const max = e.erro ? e.passos.length - 1 : e.passos.length;
    st.passo = Math.max(0, Math.min(max, delta === Infinity ? max : st.passo + delta));
    rebuild();
  }
  document.getElementById('natExprProximoBtn').addEventListener('click', () => passoExpressao(1));
  document.getElementById('natExprTudoBtn').addEventListener('click', () => passoExpressao(Infinity));
  document.getElementById('natExprRecomecarBtn').addEventListener('click', () => { natSt().expr.passo = 0; rebuild(); });
  document.getElementById('natExprErroBtn').addEventListener('click', () => {
    const st = natSt().expr; st.erroComum = !st.erroComum;
    document.getElementById('natExprErroBtn').classList.toggle('active', st.erroComum);
    document.getElementById('natExprErroBtn').setAttribute('aria-pressed', st.erroComum ? 'true' : 'false');
    rebuild();
  });
  document.getElementById('natExprExemplos').innerHTML = EXEMPLOS_EXPR.map((t, i) => `<button class="ctrl-btn nat-exemplo-btn" data-i="${i}" style="padding:7px 9px;">${t}</button>`).join('');
  document.querySelectorAll('.nat-exemplo-btn').forEach(bt => bt.addEventListener('click', () => definirExpressao(EXEMPLOS_EXPR[+bt.dataset.i])));

  // potência e raiz
  function trocarSubPot(sub) {
    natSt().pot.sub = sub;
    marcarBotoes('.nat-pot-btn', 'sub', sub);
    document.getElementById('natBaseRow').classList.toggle('hidden', sub === 'raiz');
    document.getElementById('natRadRow').classList.toggle('hidden', sub !== 'raiz');
    document.querySelector('#natBaseRow label').textContent = sub === 'cubo' ? 'Aresta n' : 'Lado n';
    refazerNaturais(true);
  }
  document.querySelectorAll('.nat-pot-btn').forEach(b => b.addEventListener('click', () => trocarSubPot(b.dataset.sub)));
  ligarCampo('natBase', validarBase, r => { if (natSt().pot.n !== r.v) { natSt().pot.n = r.v; rebuildNoQuadro(); } }, 'natPotAviso', () => {
    const st = natSt().pot, e = st.sub === 'cubo' ? 3 : 2, c = contaPotencia(st.n, e);
    return c.erro || c.desenha ? '' : `Acima de ${fmtInt(e === 3 ? TETO_CUBO : TETO_QUADRADO)} de lado, o desenho fica reduzido; a conta vale para qualquer número.`;
  });
  ligarCampo('natRadicando', validarRadicando, r => { if (natSt().pot.N !== r.v) { natSt().pot.N = r.v; rebuildNoQuadro(); } }, 'natPotAviso', () => contaRaiz(natSt().pot.N).desenha ? '' : `Acima de ${fmtInt(TETO_QUADRADO * TETO_QUADRADO)} blocos, o desenho fica reduzido; a conta vale para qualquer número.`);
  renderBarrasInputs();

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

  const SUBTITULOS = { reta: 'Reta numérica — posicione o número certo na marca certa', mmcmdc: 'MMC com sapos na reta · MDC com lajotas no piso · fatores primos', fracoes: 'Barras de frações — compare equivalências e opere com frações', dinheiro: 'Descontos sucessivos e juros simples', balanca: 'Balança de operações — resolva equações mantendo o equilíbrio', naturais: 'Números naturais — caixas (× e ÷ com resto), barras, expressões, potências e raízes' };
  const DICAS = {
    reta: 'Zoom: botões + e −, pinça ou roda do mouse · arraste o vazio para deslizar a régua · arraste a bolinha (ou use as setas ← →)',
    mmcmdc: 'Digite os pulos dos sapos, peça a aposta da turma e toque em "Pular" ou "Pular até o fim"',
    mdc: 'Escolha uma lajota de lado n para cobrir o piso, ou toque em "Cortar quadrados (Euclides)"',
    fatores: 'Toque em "Próximo" para dividir pelos primos e levar os fatores aos dois círculos',
    fracoes: 'Escolha o numerador e o denominador de cada fração',
    fracSomar: 'Escolha as frações e os sinais · toque em "Próximo passo" para seguir a conta',
    fracMult: 'Escolha as frações e veja numerador × numerador e denominador × denominador',
    fracDiv: 'Arraste a Fração A e depois a Fração B (dedo ou mouse) para os espaços',
    dinheiro: 'Digite os valores no painel',
    balanca: 'Digite a equação e toque em "Próximo" para ver cada passo da resolução',
    natArranjo: 'Digite filas, colunas e camadas: a pilha mostra a multiplicação',
    natRepartir: 'Digite os itens e o tamanho da caixa, peça a aposta da turma e toque em "Repartir"',
    natBarras: 'Monte o problema em barras, marque o "?" e toque em "Mostrar a conta"',
    natExpr: 'Digite a expressão e toque em "Próxima etapa": a conta da vez fica em destaque',
    natPot: 'Digite o lado (ou os blocos da raiz): os blocos mostram a potência',
  };
  // A dica do topo (e a da gaveta, no celular) segue a aba e o modo atuais.
  function chaveDica() {
    if (state.tab === 'mmcmdc') return { mdc: 'mdc', fatores: 'fatores' }[state.mmcmdc.mode] || 'mmcmdc';
    if (state.tab === 'naturais') {
      const n = state.naturais;
      return n.mode === 'caixas' ? (n.caixas.sub === 'repartir' ? 'natRepartir' : 'natArranjo') : { barras: 'natBarras', expressao: 'natExpr', potencia: 'natPot' }[n.mode];
    }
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
    fixa: Lab.toque ? '' : ' · 0: volta ao intervalo do começo', // a reta (Fase 7c)
  };
  // ---------------- Endereço #aba=<slug> e bloco "Praticar" ----------------
  const NOMES_ABA = { reta: 'Reta Numérica', mmcmdc: 'MMC e MDC', fracoes: 'Frações Equivalentes', dinheiro: 'Descontos e Juros', balanca: 'Balança de Operações', naturais: 'Números naturais' };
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
    naturais: ['9N13'],
  };
  const TITULOS_LISTA = {
    '9N1': 'MMC e MDC', '9N2': 'Números inteiros na reta', '9N3': 'Operações com números inteiros', '9N4': 'Significados de fração',
    '9N5': 'Fração, decimal e porcentagem: o mesmo número', '9N6': 'Frações equivalentes',
    '9N7': 'Ordens decimais: décimos, centésimos e milésimos', '9N8': 'Frações e decimais na reta numérica',
    '9N9': 'Problemas com operações com frações e decimais', '9N10': 'Números irracionais e radicais',
    '9N11': 'Porcentagem, acréscimos e descontos', '9N12': 'Juros simples',
    '9A2': 'Equações e inequações que representam problemas', '9A5': 'Problemas com equações do 1º grau',
    '9N13': 'Números naturais e operações',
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
      terminarAnimacoesMmcMdc();
      terminarAnimacoesNaturais();
      state.tab = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      document.querySelectorAll('.tabpanel').forEach(p => p.classList.toggle('hidden', p.dataset.tab !== state.tab));
      document.querySelectorAll('.statspanel').forEach(p => p.classList.toggle('hidden', p.dataset.tab !== state.tab));
      document.getElementById('topSubtitle').textContent = SUBTITULOS[state.tab];
      aplicarProjecao(); // Fase 7a: a área livre da aba Números naturais desvia dos botões (nas outras abas, nada muda)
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
      } else if (state.tab === 'naturais') { // cada ferramenta se enquadra ao ser desenhada
        controls.enableDamping = true; controls.dampingFactor = 0.1;
        state.naturais.chaveQuadro = '';
      } else { // mmcmdc: cada cena se enquadra ao ser desenhada
        controls.enableDamping = true; controls.dampingFactor = 0.1;
        state.mmcmdc.sapos.chaveQuadro = ''; state.mmcmdc.piso.chaveQuadro = ''; state.mmcmdc.fat.chaveQuadro = '';
      }
      medirTopo();
      rebuild();
      if (Lab.aula) Lab.aula.trocouAba(); // modo aula: perguntas da aba nova, pergunta 1, passo 1
    });
  });
  // ---- MMC e MDC: cenas (sapos, piso, fatores) e controles ----
  const PARAMS_MODO = { mmc: 'mmcParams', mdc: 'mdcParams', fatores: 'fatParams' };
  const STATS_MODO = { mmc: 'mmcStats', mdc: 'mdcStats', fatores: 'fatStats' };
  function trocarModoMmcMdc(modo) {
    terminarAnimacoesMmcMdc();
    state.mmcmdc.mode = modo;
    document.querySelectorAll('.mmcmdc-mode-btn').forEach(b => { const ativo = b.dataset.mode === modo; b.classList.toggle('active', ativo); b.setAttribute('aria-pressed', ativo ? 'true' : 'false'); });
    Object.keys(PARAMS_MODO).forEach(m => {
      document.getElementById(PARAMS_MODO[m]).classList.toggle('hidden', m !== modo);
      document.getElementById(STATS_MODO[m]).classList.toggle('hidden', m !== modo);
    });
    vistaDaAba(); // cada cena volta à sua vista padrão (2D: sapos e fatores de frente, piso de cima)
    atualizarDica();
    state.mmcmdc.sapos.chaveQuadro = ''; state.mmcmdc.piso.chaveQuadro = ''; state.mmcmdc.fat.chaveQuadro = '';
    rebuild();
  }
  document.querySelectorAll('.mmcmdc-mode-btn').forEach(btn => btn.addEventListener('click', () => trocarModoMmcMdc(btn.dataset.mode)));

  document.querySelectorAll('.sapo-count-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const n = parseInt(btn.dataset.count, 10), st = saposSt();
      document.querySelectorAll('.sapo-count-btn').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      st.pulos = st.reserva.slice(0, n);
      reiniciarSapos();
      renderSapoInputs();
      rebuild();
    });
  });
  document.getElementById('sapoPularBtn').addEventListener('click', pular);
  document.getElementById('sapoFimBtn').addEventListener('click', pularAteOFim);
  document.getElementById('sapoMaisBtn').addEventListener('click', maisEncontros);
  document.getElementById('sapoRecomecarBtn').addEventListener('click', () => { reiniciarSapos(); rebuild(); });
  document.getElementById('sapoApostarBtn').addEventListener('click', apostarSapos);
  document.getElementById('sapoApostaInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); apostarSapos(); } });
  renderSapoInputs();

  ['pisoA', 'pisoB'].forEach(id => document.getElementById(id).addEventListener('change', aplicarLadosPiso));
  document.getElementById('pisoLajotaBtn').addEventListener('click', colocarLajotaDigitada);
  document.getElementById('pisoLajotaInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); colocarLajotaDigitada(); } });
  document.getElementById('pisoMaiorBtn').addEventListener('click', maiorLajota);
  document.getElementById('pisoEuclidesBtn').addEventListener('click', cortarQuadrados);
  document.getElementById('pisoApostarBtn').addEventListener('click', apostarPiso);
  document.getElementById('pisoApostaInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); apostarPiso(); } });
  document.getElementById('mdcGuideBtn').addEventListener('click', () => document.getElementById('mdcGuidePanel').classList.toggle('hidden'));
  renderLajotaBtns();
  renderMdcGuide();

  ['fatA', 'fatB'].forEach(id => document.getElementById(id).addEventListener('change', aplicarFatores));
  document.getElementById('fatProximoBtn').addEventListener('click', () => passoFatores(1));
  document.getElementById('fatTudoBtn').addEventListener('click', () => passoFatores(Infinity));
  document.getElementById('fatRecomecarBtn').addEventListener('click', () => { fatSt().passo = 0; rebuild(); });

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
    document.getElementById('fracStatLines').innerHTML = activeBars.map((b, i) => `<div class="stat-line"><span class="lab" style="color:${corCss(FRAC_COLORS[i], 1)};">Barra ${FRAC_LABELS[i]}</span><span class="num">${frTxt(b)}</span></div>`).join('');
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
    const colors = fracs.map((f, i) => corCss(FRAC_COLORS[i], 0.92));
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
    document.getElementById('fracStatLines').innerHTML = fracs.map((f, i) => `<div class="stat-line"><span class="lab" style="color:${corCss(FRAC_COLORS[i], 1)};">Fração ${FRAC_LABELS[i]}</span><span class="num">${i === 0 ? '' : (f.sign >= 0 ? '+ ' : '− ')}${frTxt(f)}</span></div>`).join('');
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
      const numLbl = makeTextSprite(fmtTermo(f.num), { color: '#0a1c3a', bg: corCss(FRAC_COLORS[i], 0.92), fontSize: 58, bold: true, scale: 0.66 });
      numLbl.position.set(x, numY, 0.4);
      group.add(numLbl);
      const denLbl = makeTextSprite(fmtTermo(f.den), { color: '#0a1c3a', bg: corCss(FRAC_COLORS[i], 0.92), fontSize: 58, bold: true, scale: 0.66 });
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
    document.getElementById('fracStatLines').innerHTML = fracs.map((f, i) => `<div class="stat-line"><span class="lab" style="color:${corCss(FRAC_COLORS[i], 1)};">Fração ${FRAC_LABELS[i]}</span><span class="num">${frTxt(f)}</span></div>`).join('');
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
      document.getElementById('fracStatLines').innerHTML = fr.map((f, i) => `<div class="stat-line"><span class="lab" style="color:${corCss(FRAC_COLORS[i], 1)};">Fração ${FRAC_LABELS[i]}</span><span class="num">${frTxt(f)}</span></div>`).join('');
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
    const colorA = corCss(FRAC_COLORS[0], 0.92), colorB = corCss(FRAC_COLORS[1], 0.92);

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
    document.getElementById('fracStatLines').innerHTML = `<div class="stat-line"><span class="lab" style="color:${corCss(FRAC_COLORS[0], 1)};">Fração A</span><span class="num">${frTxt(barA)}</span></div><div class="stat-line"><span class="lab" style="color:${corCss(FRAC_COLORS[1], 1)};">Fração B</span><span class="num">${frTxt(barB)}</span></div>`;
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
        <div class="row-label" style="font-weight:800; color:${corCss(FRAC_COLORS[i], 1)};">Fração ${lab}</div>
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
    sapoRefs = null; pisoRefs = null;
    if (state.tab === 'mmcmdc') {
      const m = state.mmcmdc.mode;
      planeGroup.add(m === 'mmc' ? buildSaposGroup() : m === 'mdc' ? buildPisoGroup() : buildFatoresGroup());
    } else if (state.tab === 'fracoes') {
      planeGroup.add(buildFracoesGroup());
    } else if (state.tab === 'dinheiro') {
      planeGroup.add(buildDinheiroGroup());
    } else if (state.tab === 'balanca') {
      planeGroup.add(buildBalancaGroup());
    } else if (state.tab === 'naturais') {
      planeGroup.add(buildNaturaisGroup());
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
    }
  });

  function endDrag(e) {
    ponteiros.delete(e.pointerId);
    try { renderer.domElement.releasePointerCapture(e.pointerId); } catch (err) {}
    if (dragMode === 'pinch') {
      if (ponteiros.size < 2) { dragMode = null; pinca = null; }
      return;
    }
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
    } else if (e.key === '0' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      voltarVistaReta(); e.preventDefault(); // Fase 7c: volta ao intervalo com que o número abriu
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
      // Fase 7c: no modo aula com a gaveta aberta, "Resultados" divide a faixa da gaveta com "Recolher" (e o
      // "ⓘ" do letreiro): rótulos curtos, numa linha (o aria-label continua completo).
      const naFaixa = document.body.classList.contains('modo-aula') && !ctrlFechado;
      const mini = document.getElementById('letreiroMini'), comI = !!mini && !mini.classList.contains('hidden');
      controlsToggle.textContent = ctrlFechado ? '▴ Mostrar controles' : (comI ? '▾ Recolher' : '▾ Recolher controles');
      statsToggle.textContent = statsFechado ? '📊 Resultados' : (naFaixa ? '✕ Resultados' : '✕ Fechar resultados');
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
  // Fase 7c: "ⓘ" (letreiro recolhido): recolhe a gaveta; a cena cresce e o letreiro volta inteiro.
  document.getElementById('letreiroMini').addEventListener('click', () => { setControlsCollapsed(true); controlsToggle.focus(); });
  statsToggle.addEventListener('click', () => setStatsCollapsed(!statsPanel.classList.contains('panel-collapsed')));
  function aoMudarLargura() {
    document.body.classList.toggle('gaveta-fechada', controlsPanel.classList.contains('panel-collapsed') && telaEstreita.matches);
    textosDosBotoesPainel();
    medirTopo();
    aplicarProjecao();
    if (state.tab === 'mmcmdc') rebuildNoQuadro(); // rótulos dos sapos mudam de tamanho no celular
    if (state.tab === 'naturais') { state.naturais.chaveQuadro = ''; rebuildNoQuadro(); }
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
    animacoesMmcMdc(performance.now()); // pulos dos sapos, lajotas caindo, cortes de Euclides
    animacoesNaturais(performance.now()); // caixas da cooperativa sendo enchidas (Números naturais)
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
    guardarVistaPadraoReta(); // a tecla 0 volta a este intervalo (o da pergunta)
    rebuild();
  }
  function aulaIrracional(label) {
    const p = IRRACIONAIS.find(i => i.label === label);
    return { kind: 'irracional', value: p.value, label: p.label, note: p.note, tol: 0.05 };
  }
  // MMC e MDC (Fase 4c): cada preparar() deixa a cena no ponto de partida (sem animação no ar).
  function aulaModo(m) {
    terminarAnimacoesMmcMdc();
    if (state.mmcmdc.mode !== m) clicar(`.mmcmdc-mode-btn[data-mode="${m}"]`);
  }
  function aulaSapos(pulos, jaNoEncontro) {
    aulaModo('mmc');
    const st = saposSt();
    pulos.forEach((v, i) => { st.reserva[i] = v; });
    st.aposta = null;
    const ap = document.getElementById('sapoApostaInput');
    ap.value = ''; marcarCampo(ap, document.getElementById('sapoApostaAviso'), '');
    clicar(`.sapo-count-btn[data-count="${pulos.length}"]`); // pulos, caixas, sapos no 0 e a cena
    if (jaNoEncontro) { saltarAteEncontro(); rebuild(); }
  }
  function aulaPiso(a, b) {
    aulaModo('mdc');
    const ia = document.getElementById('pisoA'), ib = document.getElementById('pisoB'), ap = document.getElementById('pisoApostaInput');
    ia.value = fmtInt(a); ib.value = fmtInt(b);
    const st = pisoSt();
    st.a = 0; // força refazer (mesmo que os lados sejam os mesmos)
    st.aposta = null; ap.value = ''; marcarCampo(ap, document.getElementById('pisoApostaAviso'), '');
    aplicarLadosPiso(); // lajota nenhuma, sem Euclides, sem revelar
  }
  function aulaFatores(a, b, passo) {
    aulaModo('fatores');
    document.getElementById('fatA').value = fmtInt(a); document.getElementById('fatB').value = fmtInt(b);
    const st = fatSt();
    st.a = 0;
    aplicarFatores();
    st.passo = passo;
    rebuild();
  }
  function aulaFatoresEtapa(etapa) { // 'divididos' (antes de juntar), 'mdc'
    const d = dadosFatores(), n = d.fa.length + d.fb.length;
    fatSt().passo = etapa === 'divididos' ? n : n + 2;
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

  // Números naturais (Fase 7a): cada preparar() deixa a ferramenta no ponto de partida (sem animação no ar).
  function aulaNatModo(m) {
    terminarAnimacoesNaturais();
    if (natSt().mode !== m) clicar(`.nat-mode-btn[data-mode="${m}"]`);
  }
  function aulaCaixas(sub) { aulaNatModo('caixas'); if (caixasSt().sub !== sub) clicar(`.nat-caixas-btn[data-sub="${sub}"]`); }
  function aulaRepartir(N, c, como) {
    aulaCaixas('repartir');
    if (caixasSt().como !== como) clicar(`.nat-como-btn[data-como="${como}"]`);
    const st = caixasSt();
    document.getElementById('natItens').value = fmtInt(N); document.getElementById('natPorCaixa').value = fmtInt(c);
    ['natItens', 'natPorCaixa'].forEach(id => marcar(document.getElementById(id), ''));
    marcarCampo(null, document.getElementById('natRepartirAviso'), '');
    st.itens = N; st.contaItens = ''; st.porCaixa = c; st.embalado = false;
    refazerNaturais(true);
  }
  function aulaArranjo(f, c, k) {
    aulaCaixas('arranjo');
    const st = caixasSt();
    [['natFilas', f], ['natColunas', c], ['natCamadas', k]].forEach(([id, v]) => { document.getElementById(id).value = fmtInt(v); marcar(document.getElementById(id), ''); });
    marcarCampo(null, document.getElementById('natArranjoAviso'), '');
    st.filas = f; st.colunas = c; st.camadas = k;
    refazerNaturais(true);
  }
  function aulaExpressao(t) {
    aulaNatModo('expressao');
    const st = natSt().expr;
    definirExpressao(t);
    st.passo = 0;
    if (st.erroComum) clicar('#natExprErroBtn');
    refazerNaturais(true);
  }
  function aulaBarrasVezes(k, extra, total) {
    aulaNatModo('barras');
    const b = natSt().barras;
    if (b.tipo !== 'vezes') clicar('.nat-barras-btn[data-tipo="vezes"]');
    b.txt.vezes = fmtInt(k); b.txt.extra = fmtInt(extra); b.txt.total = fmtInt(total);
    b.vezesSabe = 'total'; b.pedidos.vezes = 'unidadeT'; b.revelado = false;
    renderBarrasInputs();
    refazerNaturais(true);
  }
  function aulaPotencia(sub, n) {
    aulaNatModo('potencia');
    if (natSt().pot.sub !== sub) clicar(`.nat-pot-btn[data-sub="${sub}"]`);
    const inp = document.getElementById(sub === 'raiz' ? 'natRadicando' : 'natBase');
    inp.value = fmtInt(n); marcarCampo(inp, document.getElementById('natPotAviso'), '');
    if (sub === 'raiz') natSt().pot.N = n; else natSt().pot.n = n;
    refazerNaturais(true);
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
      { id: 'sapos-4-6',
        pergunta: 'O sapo verde pula de <b>4 em 4</b> e o laranja, de <b>6 em 6</b>, os dois saindo do 0. Em que casa eles vão se encontrar pela primeira vez?',
        alternativas: ['Na casa 10', 'Na casa 12', 'Na casa 24', 'Na casa 2'],
        correta: 1,
        preparar() { aulaSapos([4, 6], false); },
        fazer() { pularAteOFim(); return 'Os sapos pularam até se encontrar (quem está atrás pula primeiro).'; },
        resposta: 'Na casa 12: MMC(4, 6) = 12.',
        porque: 'As pegadas do verde ficam em 4, 8, 12…; as do laranja, em 6, 12… A 12 é a primeira casa com as duas cores. A 24 (4 × 6) também tem as duas, mas vem depois.' },
      { id: 'sapos-mais-encontros',
        pergunta: 'Os sapos de 4 em 4 e de 6 em 6 se encontraram na casa 12. Se continuarem pulando, em que casa será o <b>próximo</b> encontro?',
        alternativas: ['Na casa 16', 'Na casa 18', 'Na casa 24', 'Na casa 48'],
        correta: 2,
        preparar() { aulaSapos([4, 6], true); },
        fazer() { maisEncontros(); return 'Os sapos continuaram pulando até o próximo encontro.'; },
        resposta: 'Na casa 24 = 2 × 12.',
        porque: 'Os múltiplos comuns de 4 e 6 são 12, 24, 36…: os múltiplos comuns são múltiplos do MMC. Por isso o próximo encontro é 12 + 12 = 24.' },
      { id: 'piso-casa-de-farinha',
        pergunta: 'O piso de uma casa de farinha em Coreaú mede <b>24 dm por 36 dm</b>. Ele vai ser coberto com lajotas quadradas iguais, sem cortar nenhuma. Qual é o <b>maior</b> lado possível da lajota?',
        alternativas: ['6 dm', '8 dm', '12 dm', '24 dm'],
        correta: 2,
        preparar() { aulaPiso(24, 36); },
        fazer() { maiorLajota(); return 'Coloquei a maior lajota que serve (o MDC).'; },
        resposta: 'Lajota de 12 dm (1,2 m): MDC(24, 36) = 12. Cabem 2 × 3 = 6 lajotas.',
        porque: '12 divide 24 e 36 sem sobra. A de 6 também serve, mas é menor; a de 8 não serve (36 ÷ 8 sobra 4), nem a de 24 (36 ÷ 24 sobra 12).' },
      { id: 'piso-euclides',
        pergunta: 'Num piso de <b>8 por 20</b>, vou cortar o maior quadrado possível, de novo e de novo, até não sobrar nada. Qual será o lado do <b>último</b> quadrado?',
        alternativas: ['2', '4', '8', '12'],
        correta: 1,
        preparar() { aulaPiso(8, 20); },
        fazer() { cortarQuadrados(); return 'Cortei os quadrados um por um (algoritmo de Euclides).'; },
        resposta: 'Lado 4: MDC(8, 20) = 4.',
        porque: 'Cabem 2 quadrados de 8 e sobra uma faixa de 4 por 8 (20 = 2 × 8 + 4); nela cabem 2 quadrados de 4, sem sobra (8 = 2 × 4 + 0). Quando não sobra nada, o último quadrado é o MDC.' },
      { id: 'fatores-meio',
        pergunta: '24 = 2 · 2 · 2 · 3 e 36 = 2 · 2 · 3 · 3. Quais fatores vão para o <b>meio</b> dos círculos (os que estão nos dois)?',
        alternativas: ['2 e 3', '2, 2 e 3', '2, 2, 2, 3 e 3', 'Nenhum: 24 e 36 são diferentes'],
        correta: 1,
        preparar() { aulaFatores(24, 36, 8); },
        fazer() { aulaFatoresEtapa('mdc'); return 'Juntei no meio os fatores que estão nos dois e multipliquei os do meio.'; },
        resposta: '2, 2 e 3: MDC = 2 · 2 · 3 = 12.',
        porque: 'Contam as repetições: o 2 aparece duas vezes nos dois números e o 3, uma vez. Sobram um 2 só no 24 e um 3 só no 36; o produto de tudo, 2 · 2 · 2 · 3 · 3 = 72, é o MMC.' },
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
    'numeros-naturais': [
      { id: 'nat-cooperativa',
        pergunta: 'Uma cooperativa de caju do interior do Ceará tem <b>230 cajus</b> para levar à feira em caixas de <b>12</b>. Quantas caixas, no mínimo, ela precisa para levar todos?',
        alternativas: ['19 caixas', '2 caixas', '20 caixas', '23 caixas'],
        correta: 2,
        preparar() { aulaRepartir(230, 12, 'caixas'); },
        fazer() { embalar(); return 'Reparti os 230 cajus em caixas de 12.'; },
        resposta: '20 caixas: 230 ÷ 12 = 19 e sobram 2 cajus, que precisam de mais uma caixa.',
        porque: '12 × 19 = 228; os 2 cajus que sobram não podem ficar de fora. Por isso são 19 + 1 = 20 caixas, mesmo com a última incompleta.' },
      { id: 'nat-camadas',
        pergunta: 'Na cooperativa, uma camada de caixas tem <b>4 filas e 5 colunas</b>. Se empilharmos <b>3 camadas</b> iguais, quantas caixas teremos?',
        alternativas: ['60 caixas', '12 caixas', '23 caixas', '20 caixas'],
        correta: 0,
        preparar() { aulaArranjo(4, 5, 1); },
        fazer() { document.getElementById('natCamadas').value = '3'; caixasSt().camadas = 3; refazerNaturais(false); return 'Empilhei mais 2 camadas iguais: agora são 3.'; },
        resposta: '60 caixas: 4 × 5 × 3 = 60.',
        porque: 'Cada camada tem 4 × 5 = 20 caixas; 3 camadas iguais são 3 × 20 = 60. Somar 4 + 5 + 3 = 12 não conta as caixas.' },
      { id: 'nat-ordem',
        pergunta: 'Quanto vale a expressão <b>18 − 6 ÷ 3 × 2</b>?',
        alternativas: ['8', '17', '12', '14'],
        correta: 3,
        preparar() { aulaExpressao('18 − 6 ÷ 3 × 2'); },
        fazer() { passoExpressao(Infinity); if (!natSt().expr.erroComum) clicar('#natExprErroBtn'); return 'Resolvi uma etapa por vez e mostrei o erro comum (da esquerda para a direita).'; },
        resposta: '14: 6 ÷ 3 = 2; 2 × 2 = 4; 18 − 4 = 14.',
        porque: '÷ e × vêm antes do −, da esquerda para a direita. Fazendo tudo da esquerda para a direita (18 − 6 = 12; 12 ÷ 3 = 4; 4 × 2 = 8), chega-se ao 8, que está errado.' },
      { id: 'nat-quermesse',
        pergunta: 'Na quermesse, a barraca de pamonha vendeu o <b>triplo</b> de lanches da barraca de tapioca. Juntas, venderam <b>84</b>. Quantos lanches a barraca de tapioca vendeu?',
        alternativas: ['28', '21', '63', '81'],
        correta: 1,
        preparar() { aulaBarrasVezes(3, 0, 84); },
        fazer() { revelarBarras(true); return 'Mostrei a conta: as 4 partes iguais das duas barras.'; },
        resposta: '21: são 3 + 1 = 4 partes iguais, e 84 ÷ 4 = 21.',
        porque: 'A tapioca é 1 parte e a pamonha, 3 partes iguais a ela. 84 ÷ 3 = 28 esquece a parte da tapioca; a pamonha vendeu 3 × 21 = 63.' },
      { id: 'nat-quadrado',
        pergunta: 'Um quadrado de <b>5 por 5</b> tem 25 blocos. Se o lado passar para <b>10</b> (o dobro), quantos blocos o quadrado terá?',
        alternativas: ['50 blocos (o dobro)', '35 blocos', '100 blocos', '125 blocos'],
        correta: 2,
        preparar() { aulaPotencia('quadrado', 5); },
        fazer() { aulaPotencia('quadrado', 10); return 'Mudei o lado de 5 para 10.'; },
        resposta: '100 blocos: 10² = 10 × 10 = 100.',
        porque: 'Dobrar o lado dobra as filas e também as colunas: 2 × 2 = 4 vezes mais blocos (4 × 25 = 100). 125 seria 5³, um cubo.' },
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
  window.__numeros = { state, PERGUNTAS_AULA, R, valueToWorld, computeBalancaSteps,
    naturais: { anim: () => natAnim, exprAtual, avaliarBarras, BARRA_L, TETO_ARRANJO, TETO_LADO_ARRANJO, TETO_ITENS, TETO_CAIXAS_REP, TETO_POR_CAIXA, TETO_QUADRADO, TETO_CUBO, TETO_UNIDADES_BARRA, vista: () => vista.modo },
    mmcmdc: { xDaCasa, topoDegrau, frenteDegrau, zDegrau, escalaPiso, dadosFatores, REGIOES_VENN, VENN_R, VENN_D, VENN_CY, sapoAnim: () => sapoAnim, pisoAnim: () => pisoAnim, TETO_CASAS, TETO_PULOS, TETO_LAJOTAS, TETO_QUADRADOS, TETO_VENN, TETO_BOLINHAS, TETO_FATORAR } };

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
