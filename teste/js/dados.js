(function () {
  // Laboratório de Dados e Chance: aba Média, moda e mediana (9P1, Fase 5a), aba Tabela ↔ Gráfico
  // (9P2, Fase 5b), aba Ler gráficos e tabelas (9P3, Fase 6b) e aba Probabilidade (9P4, Fase 6c).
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
  // Fase 7a: entre o cartão dos Resultados e a figura, 10 px (com 6, no teste de 29/12 em 375×667 o topo da
  // legenda amarela do gráfico ficou a 1–2 px da borda de baixo do cartão).
  const FOLGA_CARTAO = 10;
  function faixasOcupadas(H) {
    if (!telaEstreita.matches) return { y0: 0, y1: H };
    const alto = (id, padrao) => { const el = document.getElementById(id); return el ? (el.offsetHeight || padrao) : 0; };
    const banner = document.getElementById('shapeNameBanner');
    const comBanner = banner && banner.textContent && !banner.classList.contains('hidden-banner') && !banner.classList.contains('letreiro-recolhido'); // Fase 7c: recolhido no "ⓘ", não ocupa a cena
    // Fase 7b: no modo aula com a gaveta aberta, "Resultados" fica na faixa de cima da gaveta (dados.html), não
    // sobre a cena: só a pílula ocupa o alto da cena.
    const bc = document.body.classList, resNaGaveta = bc.contains('modo-aula') && !bc.contains('gaveta-fechada');
    const soBotao = resNaGaveta ? FOLGA_BOTOES : 8 + alto('statsToggle', 44) + FOLGA_BOTOES;
    const cima = Math.max(soBotao, comBanner ? 8 + (banner.offsetHeight || 30) + FOLGA_BOTOES : 0);
    // Fase 7c (2ª correção): com a cena apertada, "Ver em 3D"/"Vista padrão" e a caneta saem da vista (nada
    // embaixo); com só a barra da vista fora (caneta ligada numa cena baixa), embaixo fica só a caneta.
    const baixo = bc.contains('cena-apertada') ? FOLGA_BOTOES
      : 12 + (bc.contains('vista-apertada') ? alto('annotateToolbar', 58) : Math.max(alto('vistaBar', 44), alto('annotateToolbar', 58))) + FOLGA_BOTOES;
    const MIN_LIVRE = 80; // px: menos que isso, a figura ficaria pequena demais
    // Fase 6c: com os Resultados abertos no celular, o cartão fica 8 px abaixo do botão e da pílula, com
    // altura máxima que deixa uma faixa para a figura; a figura é enquadrada embaixo dele (antes o cartão
    // cobria a cena e encostava na pílula).
    const cartao = cartaoResultadosCel(H, cima, baixo);
    if (cartao) return { y0: cartao.base + FOLGA_CARTAO, y1: H - baixo };
    if (H - cima - baixo >= MIN_LIVRE) return { y0: cima, y1: H - baixo };
    // Pílula muito alta (título longo no modo aula de um celular pequeno): ela pode cobrir um canto;
    // os botões, não.
    if (H - soBotao - baixo >= MIN_LIVRE) return { y0: soBotao, y1: H - baixo };
    // Cena mais baixa que os próprios botões (celular no modo aula com a gaveta aberta): não sobra
    // faixa livre que preste; enquadra na cena toda, como antes.
    return { y0: 0, y1: H };
  }
  // Cartão dos Resultados no celular: posição e altura máxima (estilo na própria caixa: vale também no modo
  // aula), e onde ele termina na cena. Sem cartão aberto (ou em tela larga), devolve null.
  const FIG_MIN_CEL = 100, CARTAO_MIN = 90;
  // Fase 7a: no modo aula do celular, o cartão da pergunta não fica mais por baixo dos Resultados (teste de
  // 29/12: o cartão dos Resultados cobria a pergunta inteira). Se a cena tem altura para o cartão (≥ 90 px)
  // e para a figura (≥ 100 px), os Resultados abrem DENTRO da cena, abaixo do botão e da pílula, e a figura
  // vai para baixo deles: a pergunta continua à vista. Se não tem (celular baixo, como 360×740 e 375×667),
  // a pergunta e os Resultados se ALTERNAM: os Resultados ocupam a faixa da pergunta, a pergunta some com um
  // aviso fixo no alto do cartão ("🎓 Pergunta escondida" + botão "↩ Ver a pergunta"), e ela volta ao fechar
  // os Resultados, ao tocar no aviso ou quando o modo aula muda de passo, de pergunta ou de aba.
  const CLASSE_TROCA = 'resultados-no-lugar-da-pergunta';
  const trocaAula = { chave: null };
  function chaveAula() {
    const e = window.Lab && Lab.aula && typeof Lab.aula.estado === 'function' ? Lab.aula.estado() : null;
    return e ? [e.ativo, e.aba, e.indice, e.passo].join('|') : '';
  }
  function marcarTroca(liga) {
    const b = document.body.classList;
    if (liga && !b.contains(CLASSE_TROCA)) { b.add(CLASSE_TROCA); trocaAula.chave = chaveAula(); }
    else if (!liga && b.contains(CLASSE_TROCA)) { b.remove(CLASSE_TROCA); trocaAula.chave = null; }
  }
  // O modo aula mudou de passo, de pergunta ou de aba com os Resultados no lugar da pergunta: fecha os
  // Resultados para a pergunta nova (ou a resposta) aparecer.
  function vigiarTrocaAula() {
    if (!document.body.classList.contains(CLASSE_TROCA) || trocaAula.chave === null) return;
    if (chaveAula() !== trocaAula.chave) setStatsCollapsed(true);
  }
  function soltarCartaoCel(st) {
    const s = st.style;
    if (s.top) { s.top = ''; s.maxHeight = ''; s.bottom = ''; }
    marcarTroca(false);
  }
  function cartaoResultadosCel(H, cima, baixo) {
    const st = document.getElementById('stats');
    if (!st) return null;
    const s = st.style;
    if (!telaEstreita.matches || st.classList.contains('panel-collapsed')) { soltarCartaoCel(st); return null; }
    const r = container.getBoundingClientRect(), topoCena = r.top || 0;
    const hdr = document.querySelector('.topbar').getBoundingClientRect().height || 0, faixaAula = topoCena - hdr;
    const aula = document.body.classList.contains('modo-aula');
    const topo = cima + 2, livre = H - baixo - topo; // cima já tem 6 px de folga: o cartão começa 8 px abaixo
    const cabe = livre >= CARTAO_MIN + FOLGA_BOTOES + 60;                 // cartão e uma faixa para a figura
    const cabeBem = livre >= CARTAO_MIN + FOLGA_CARTAO + FIG_MIN_CEL;      // cartão ≥ 90 e figura ≥ 100
    if (aula && !cabeBem && faixaAula >= 80) {
      // a pergunta e os Resultados se alternam (os Resultados na faixa da pergunta, a pergunta escondida)
      const t = Math.round(hdr + 4) + 'px', m = Math.floor(faixaAula - 8) + 'px';
      if (s.top !== t) s.top = t;
      if (s.maxHeight !== m) s.maxHeight = m;
      if (s.bottom !== 'auto') s.bottom = 'auto';
      marcarTroca(true);
      return null;
    }
    marcarTroca(false);
    if (!cabe) return null; // cena baixa demais: fica como antes
    const fig = Math.max(FIG_MIN_CEL, Math.min(220, livre * 0.45));
    const max = Math.max(CARTAO_MIN, Math.floor(livre - fig - FOLGA_CARTAO));
    const topoTela = Math.round(topoCena + topo);
    if (s.top !== topoTela + 'px') s.top = topoTela + 'px';
    if (s.maxHeight !== max + 'px') s.maxHeight = max + 'px';
    if (s.bottom !== 'auto') s.bottom = 'auto';
    const alto = Math.min(max, st.offsetHeight || max);
    return { topo, base: topo + alto, max };
  }
  // Fase 7a (teste de 29/12 em 1366×768): em tela larga, a figura fica também abaixo do cabeçalho (título,
  // abas, "Modo aula" e a faixa de instrução) e da pílula do topo, e fora da coluna da esquerda da área livre
  // ("Ver em 3D"/"Vista padrão" em cima e a caneta embaixo, 12 px depois do painel de controles). Antes a
  // área livre ia do topo ao pé da janela: na aba Probabilidade o dado ficava atrás da pílula e do cabeçalho
  // e a caneta cobria o eixo do gráfico. Com medidas que não servem (faixa livre menor que 40% da cena), fica
  // como antes.
  const FOLGA_DESK = 8;
  function colunaEsquerda() {
    const vb = document.getElementById('vistaBar'), cn = document.getElementById('annotateToolbar');
    const wVista = vb && !vb.classList.contains('hidden') ? (vb.offsetWidth || 132) : 0;
    return Math.max(wVista, cn ? (cn.offsetWidth || 64) : 0);
  }
  function faixaVerticalDesk(H) {
    const topoCena = container.getBoundingClientRect().top || 0;
    const hdr = document.querySelector('.topbar').getBoundingClientRect().height || 0;
    const banner = document.getElementById('shapeNameBanner');
    const comBanner = banner && banner.textContent && !banner.classList.contains('hidden-banner');
    const aula = document.body.classList.contains('modo-aula');
    let cima = Math.max(0, hdr - topoCena); // no modo aula a cena já começa abaixo do cartão da pergunta
    if (comBanner) cima = Math.max(cima, (aula ? 8 : hdr + 6 - topoCena) + (banner.offsetHeight || 40));
    const y0 = Math.ceil(cima + FOLGA_DESK), y1 = H - FOLGA_DESK;
    return y1 - y0 >= H * 0.4 ? { y0, y1 } : { y0: 0, y1: H };
  }
  function regiaoLivre() {
    const W = container.clientWidth || window.innerWidth;
    const H = container.clientHeight || window.innerHeight;
    if (telaEstreita.matches) return Object.assign({ W, H, x0: 0, x1: W }, faixasOcupadas(H));
    const st = document.getElementById('stats');
    if (st) soltarCartaoCel(st);
    const ctrlAberto = !document.getElementById('controls').classList.contains('panel-collapsed');
    const statsAberto = !st.classList.contains('panel-collapsed');
    const xp = ctrlAberto ? 362 : 26;
    let x0 = xp + 12 + colunaEsquerda() + FOLGA_DESK;
    let x1 = W - (statsAberto ? 348 : 26);
    if (x1 - x0 < W * 0.3) x0 = xp;            // tela estreita demais para deixar a coluna de fora
    if (x1 - x0 < W * 0.3) { x0 = 0; x1 = W; }
    return Object.assign({ W, H, x0, x1 }, faixaVerticalDesk(H));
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
  const VISTA_PADRAO = { mmm: '2d', tg: '2d', lg: '2d', pb: '2d' }; // gráficos de leitura: sempre de frente (na aba 4, o dado, a urna e a roleta já aparecem em 3D de frente)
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
  // Volta à vista padrão da aba: o modo com que ela abre (2D ou 3D) e o enquadramento inicial (2D: sem
  // deslocamento nem zoom; 3D: órbita inicial). Fase 7b: antes ficava no modo atual (depois de V, a tecla 0
  // não voltava ao 2D). Se o modo muda, anima como o V (sem animação com movimento reduzido).
  function voltarVistaPadrao() {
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
    conferirApertoLetreiro(); // Fase 7c: sem lugar livre dos botões da cena (celular), o letreiro vai para o "ⓘ"
    posicionarPilula();
    const r = regiaoLivre();
    Object.assign(ultimaRegiao, { W: r.W, H: r.H, x0: r.x0, x1: r.x1, y0: r.y0, y1: r.y1 });
    // aba 4: com a área livre alta (celular de gaveta fechada), o objeto vai para cima do gráfico
    if (state.tab === 'pb' && refsPb && refsPb.regiao !== chaveRegiaoPb()) { state.pb.chaveQuadro = ''; rebuildNoQuadro(); }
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
      // (o dado e a moeda da aba 4 têm um material por face: uma lista)
      (Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : []).forEach(m => {
        if (m.userData.compartilhado) return;
        if (m.map) m.map.dispose();
        m.dispose();
      });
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
  // Fase 7a: em tela larga também (a pílula do topo muda de altura com o título; a figura fica abaixo dela).
  function conferirFaixas() {
    conferirApertoLetreiro();
    const H = container.clientHeight || window.innerHeight, f = telaEstreita.matches ? faixasOcupadas(H) : faixaVerticalDesk(H);
    if (Math.abs(f.y0 - ultimaRegiao.y0) >= 1 || Math.abs(f.y1 - ultimaRegiao.y1) >= 1) aplicarProjecao();
  }
  // ---- Fase 7c: letreiro recolhido no "ⓘ" (teste de 29/12) ----
  // No celular pequeno (360×740, 375×667), no modo aula e com a gaveta aberta, a cena fica com 31–66 px de
  // altura e "Ver em 3D"/"Vista padrão" (44 px) e a caneta (58 px) ocupam quase toda ela: o letreiro (29 a
  // 49 px, 8 px abaixo do topo da cena) caía em cima dos botões da vista, na faixa acima da barra do Modo
  // aula. Não há lugar para ele (nem acima, nem entre os botões: sobram ~50 px de largura), e encolher a letra
  // até caber deixaria o texto ilegível na sala. Então, no celular, com a gaveta aberta e só quando o letreiro
  // ficaria a menos de 4 px dos botões da cena ou da base da cena, ele se recolhe (invisível, com o mesmo
  // tamanho, para saber quando volta a caber) e aparece o botão "ⓘ" (#letreiroMini) na faixa de cima da gaveta,
  // à direita de "▾ Recolher" (o rótulo encurta para os três caberem em 360 px). Tocar no "ⓘ" recolhe a
  // gaveta: a cena cresce e o letreiro volta inteiro. Fechar a gaveta, sair do modo aula ou girar a tela também o
  // trazem de volta sozinho. Com a gaveta aberta, os dados da aba estão no painel, à vista. É a mesma solução
  // do laboratório de Álgebra (o professor aprende um gesto só). Arrastado pelo professor, o letreiro fica onde
  // ele pôs. No passo 1 do modo aula ele já fica escondido (CSS), sem "ⓘ".
  // Os botões da vista sobem e descem com transição (bottom, 0,25 s): a posição deles é a de chegada (12 px
  // acima da base da cena; 70 px com a caneta aberta, como no CSS), não a do meio da animação.
  function textoRecolherCel() { return document.body.classList.contains('letreiro-no-i') ? '▾ Recolher' : '▾ Recolher controles'; }
  function longe4(a, b) { return a.right + 4 <= b.left + 0.5 || b.right + 4 <= a.left + 0.5 || a.bottom + 4 <= b.top + 0.5 || b.bottom + 4 <= a.top + 0.5; }
  function botoesDaCenaCel(baseCena) {
    const out = [], cn = document.getElementById('annotateToolbar'), vb = document.getElementById('vistaBar');
    const bc = document.body.classList;
    if (bc.contains('cena-apertada')) return out; // fora da vista (Fase 7c, 2ª correção)
    if (vb && !vb.classList.contains('hidden') && !bc.contains('vista-apertada')) {
      const q = vb.getBoundingClientRect(), h = vb.offsetHeight || (q.bottom - q.top);
      const b = baseCena - (cn && cn.classList.contains('aberta') ? 70 : 12);
      if (q.right > q.left && h > 0) out.push({ left: q.left, right: q.right, top: b - h, bottom: b });
    }
    if (cn) { const q = cn.getBoundingClientRect(); if (q.right > q.left && q.bottom > q.top) out.push(q); }
    return out;
  }
  function letreiroSemLugar() {
    if (!telaEstreita.matches) return false;
    const bc = document.body.classList;
    if (bc.contains('gaveta-fechada') || (bc.contains('modo-aula') && bc.contains('aula-passo-1'))) return false;
    const el = document.getElementById('shapeNameBanner');
    if (!el || !el.textContent || el.classList.contains('hidden-banner') || el.style.left) return false; // sem texto ou arrastado
    const r = el.getBoundingClientRect(), rc = container.getBoundingClientRect();
    // (mais de 160 px de altura não é medida de letreiro: DOM sem layout, como nos testes antigos em node)
    if (!(r.width > 0 && r.height > 0) || r.height > 160 || !(rc.bottom > rc.top)) return false;
    if (bc.contains('cena-apertada')) return true; // Fase 7c (2ª correção): cena mais baixa que os botões dela
    if (r.bottom > rc.bottom - 4 + 0.5) return true; // passaria da base da cena (para trás da barra do Modo aula ou da gaveta)
    return botoesDaCenaCel(rc.bottom).some(o => !longe4(r, o));
  }
  // ---- Fase 7c (2ª correção): cena apertada (teste de 30/12, 375×667) ----
  // No modo aula com a gaveta aberta, a cena fica entre o cartão da pergunta e a barra do Modo aula e, num
  // celular baixo, fica mais baixa que os próprios botões: em 375×667 sobram ~36 px e "Ver em 3D"/"Vista
  // padrão" (44 px, 12 px acima da base da cena) e a caneta (58 px) subiam ~16 px para dentro da faixa do
  // cartão "Pergunte à turma" (base y = 235, botões a partir de y = 219) e cobriam o ✏. O cartão tem altura
  // variável (o texto muda a cada passo), mas nunca passa de 4 px acima do topo da cena (css/aula.css:
  // max-height = --aula-cartao-h − 8, topo = cabeçalho + 4). Então a regra é: cada botão tem de caber inteiro
  // DENTRO da cena (topo dele ≥ topo da cena), na posição de chegada (a barra da vista anda com transição).
  // Se a caneta ou a barra da vista não cabem, a cena fica "apertada" (classe .cena-apertada no <body>, como
  // na aba Números naturais): os dois saem da vista (visibility: hidden, com o mesmo tamanho, para o JS saber
  // quando voltam a caber), a caneta desliga se estava ligada (o desenho fica na tela), o letreiro vai para o
  // "ⓘ" e um aviso aparece no alto da gaveta. V e 0 continuam valendo. Recolher a gaveta (ou o "ⓘ") faz a
  // cena crescer e os botões voltarem sozinhos. Numa cena média (ex.: 390×844), onde os dois cabem mas a
  // barra da vista não cabe 58 px mais alta com a caneta ligada, só a barra da vista sai enquanto a caneta
  // está ligada (classe .vista-apertada): desligar a caneta a traz de volta.
  // (texto numa função, não numa constante do módulo: esta conferência pode rodar cedo, na inicialização)
  function textoAvisoCena(aperto) {
    if (aperto === 'cena') return '🧊 Com a gaveta aberta a cena ficou baixa: “Ver em 3D”, “Vista padrão” e a caneta saíram dela para não cobrir a pergunta. Toque em “▾ Recolher” para trazê-los de volta (no teclado, V e 0 continuam valendo).';
    if (aperto === 'vista') return '🧊 Com a caneta ligada, “Ver em 3D” e “Vista padrão” não cabem na cena e saíram dela. Desligue a caneta ou toque em “▾ Recolher” para trazê-los de volta (no teclado, V e 0 continuam valendo).';
    return '';
  }
  function cabeNaCena(topo, rc) { return topo >= rc.top - 0.5; }
  function apertoDaCena() {
    if (!telaEstreita.matches) return '';
    const rc = container.getBoundingClientRect();
    // (sem layout de verdade, como nos testes antigos em node, as caixas medem a cena inteira: nada a fazer)
    if (!(rc.bottom > rc.top)) return '';
    const cn = document.getElementById('annotateToolbar'), vb = document.getElementById('vistaBar');
    let cena = false, vista = false;
    if (cn && !cn.style.top) { // arrastada, fica onde o professor pôs
      const q = cn.getBoundingClientRect();
      if (q.bottom > q.top && q.bottom - q.top <= 160 && !cabeNaCena(q.top, rc)) cena = true;
    }
    if (vb && !vb.classList.contains('hidden')) {
      const q = vb.getBoundingClientRect(), h = vb.offsetHeight || (q.bottom - q.top);
      if (q.right > q.left && h > 0 && h <= 160) {
        if (!cabeNaCena(rc.bottom - 12 - h, rc)) cena = true;
        else if (cn && cn.classList.contains('aberta') && !cabeNaCena(rc.bottom - 70 - h, rc)) vista = true;
      }
    }
    return cena ? 'cena' : vista ? 'vista' : '';
  }
  // Devolve true se mudou.
  function conferirCenaApertada() {
    const b = document.body.classList, aperto = apertoDaCena();
    const antes = b.contains('cena-apertada') ? 'cena' : b.contains('vista-apertada') ? 'vista' : '';
    if (aperto === 'cena') { // a caneta sai da vista: se estava ligada, desliga (o desenho fica na tela)
      ['annotatePenBtn', 'annotateEraserBtn'].forEach(id => { const bt = document.getElementById(id); if (bt && bt.classList.contains('active')) bt.click(); });
    }
    if (aperto === antes) return false;
    b.toggle('cena-apertada', aperto === 'cena');
    b.toggle('vista-apertada', aperto === 'vista');
    const aviso = document.getElementById('avisoCena');
    if (aviso) aviso.textContent = textoAvisoCena(aperto);
    return true;
  }
  // Devolve true se mudou (recolheu ou voltou; ou a cena ficou ou deixou de ficar apertada).
  function conferirApertoLetreiro() {
    const mudouCena = conferirCenaApertada();
    const el = document.getElementById('shapeNameBanner'), mini = document.getElementById('letreiroMini');
    if (!el || !mini) return mudouCena;
    const recolher = letreiroSemLugar();
    if (el.classList.contains('letreiro-recolhido') === recolher && mini.classList.contains('hidden') === !recolher) return mudouCena;
    el.classList.toggle('letreiro-recolhido', recolher);
    mini.classList.toggle('hidden', !recolher);
    document.body.classList.toggle('letreiro-no-i', recolher);
    const ct = document.getElementById('controlsToggle');
    if (ct && telaEstreita.matches && !ct.classList.contains('panel-collapsed')) ct.textContent = textoRecolherCel();
    return true;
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

  // ================= Aba 4: Probabilidade (9P4, Fase 6c) =================
  // Objetos de chance em 3D (dado, moeda, urna com bolinhas, roleta, cartões e "dois de uma vez") com o
  // espaço amostral escrito embaixo, o evento escolhido pela turma e P = favoráveis ÷ possíveis como fração
  // simplificada, decimal e porcentagem (evento certo e impossível com o texto certo). A turma aposta antes;
  // "Mostrar" revela (destaca os favoráveis). Sorteios de 1, 10, 100 e 1.000: animação 3D só no de 1 (e,
  // rápida, no de 10); a frequência relativa vai para um gráfico de colunas 2D, de frente, ao lado da
  // probabilidade ("quanto mais sorteios, mais perto"). O sorteio usa rnd() (os testes injetam uma semente).
  // ======== FUNÇÕES PURAS (Probabilidade) — início (testadas em node: revisao/testes-dados/pagina_pb.js) ========
  const PB_TETO_CASOS = 100000;   // casos de um dado, de uma faixa de números ou de "dois de uma vez" (as contas percorrem todos; acima, ficariam lentas no celular)
  const PB_TETO_FICHAS = 60;      // casos escritos um a um embaixo do objeto (acima, "1, 2, 3, …, 200")
  const PB_TETO_BOLAS = 60;       // bolinhas desenhadas na urna (acima, uma de cada cor com "× quantidade")
  const PB_TETO_TIPOS = 10;       // cores (linhas) da urna (com mais, os nomes não cabem embaixo)
  const PB_TETO_SETORES = 24;     // partes da roleta (com mais, cada parte fica mais fina que 15°: os nomes não cabem)
  const PB_TETO_CARTOES = 60;     // cartões digitados um a um (a faixa "de 1 a 200" vai até PB_TETO_CASOS)
  const PB_TETO_LADO = 12;        // dois de uma vez: tabela desenhada até 12 × 12 (com mais, as casas ficam menores que ~20 px no celular)
  const PB_TETO_BARRAS = 12;      // colunas do gráfico de frequências (acima: "favoráveis" e "não favoráveis")
  const PB_TETO_SORTEIOS = 1000000; // sorteios guardados (depois disso, é preciso zerar)
  const PB_MAX_NUM = 1000000n;    // números dos cartões: de −1.000.000 a 1.000.000
  const PB_MAX_ROT = 14;          // letras no nome de uma cor, de uma parte da roleta ou de um cartão
  const PB_OBJS = ['dado', 'moeda', 'urna', 'roleta', 'cartoes', 'dois'];
  const PB_NUM_EV = ['par', 'impar', 'igual', 'maior', 'menor', 'maiorIgual', 'menorIgual', 'multiplo', 'divisor', 'primo', 'escolha'];
  const PB_DOIS_EV = ['somaIgual', 'somaMaior', 'somaMenor', 'iguais', 'par', 'algum', 'ambos'];
  const PB_COM_K = ['igual', 'maior', 'menor', 'maiorIgual', 'menorIgual', 'multiplo', 'divisor', 'somaIgual', 'somaMaior', 'somaMenor'];
  const PB_NOME_EV = { par: 'número par', impar: 'número ímpar', igual: 'igual a…', maior: 'maior que…', menor: 'menor que…', maiorIgual: '… ou mais', menorIgual: '… ou menos',
    multiplo: 'múltiplo de…', divisor: 'divisor de…', primo: 'número primo', escolha: 'escolher os casos', somaIgual: 'soma igual a…', somaMaior: 'soma maior que…', somaMenor: 'soma menor que…',
    iguais: 'os dois iguais', algum: '… em pelo menos um', ambos: '… nos dois' };
  // Cores pelo nome (bolinha "Azul" fica azul); os outros nomes pegam a paleta dos gráficos.
  const PB_CORES_NOME = [['azu', '#3b8ef0'], ['verm', '#e0483e'], ['verd', '#3ecf8e'], ['amar', '#ffd93d'], ['bran', '#eef2f7'], ['pret', '#3a3f4b'], ['lara', '#ffa94d'],
    ['cinz', '#9ca3af'], ['rosa', '#ff8fa3'], ['rox', '#c084fc'], ['lil', '#c084fc'], ['marr', '#a0643c'], ['dour', '#e8b923']];
  function semAcento(t) { return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function corDoNome(nome, i) {
    const k = semAcento(nome).trim().toLowerCase();
    const achou = PB_CORES_NOME.find(([w]) => k.startsWith(w));
    return achou ? achou[1] : PALETA[i % PALETA.length];
  }
  function corClara(css) { const n = parseInt(String(css).slice(1), 16); const r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255; return 0.299 * r + 0.587 * g + 0.114 * b > 140; }
  function listaOu(t) { return t.length <= 1 ? t.join('') : t.slice(0, -1).join(', ') + ' ou ' + t[t.length - 1]; }
  function inteiroEsc(v) { return v % ESC === 0n; }
  // Crivo dos primos até 1.000.000 (feito uma vez, quando a turma escolhe "número primo").
  let crivo = null;
  function ehPrimo(n) {
    if (n < 2 || n > Number(PB_MAX_NUM)) return false;
    if (!crivo) {
      const N = Number(PB_MAX_NUM);
      crivo = new Uint8Array(N + 1); crivo[0] = crivo[1] = 1;
      for (let i = 2; i * i <= N; i++) if (!crivo[i]) for (let j = i * i; j <= N; j += i) crivo[j] = 1;
    }
    return !crivo[n];
  }
  // ---------- espaço amostral ----------
  // caso: { rot (texto), v (BigInt em décimos de milésimo, ou null), peso (BigInt), grupo (texto), cor }
  // O peso é quantas vezes o caso conta: 1 no dado, na moeda e nos cartões; o número de bolas da cor na
  // urna; o tamanho da parte na roleta. P = soma dos pesos favoráveis ÷ soma de todos os pesos.
  function casosDado(n) {
    const out = new Array(n);
    for (let f = 1; f <= n; f++) { const t = String(f); out[f - 1] = { rot: f >= 10000 ? fmtBig(BigInt(f)) : t, v: BigInt(f) * ESC, peso: 1n, grupo: t, cor: null }; }
    return out;
  }
  const CASOS_MOEDA = [{ rot: 'Cara', v: null, peso: 1n, grupo: 'Cara', cor: '#e8b923' }, { rot: 'Coroa', v: null, peso: 1n, grupo: 'Coroa', cor: '#c9a227' }];
  function casosUrna(tipos) { return tipos.map((t, i) => ({ rot: t.nome, v: null, peso: t.n, grupo: t.nome, cor: corDoNome(t.nome, i), tipo: i })); }
  function casosRoleta(setores) {
    const cores = new Map();
    return setores.map((s, i) => {
      const k = s.nome.toLocaleLowerCase('pt-BR');
      if (!cores.has(k)) cores.set(k, corDoNome(s.nome, cores.size));
      return { rot: s.nome, v: null, peso: s.s, grupo: s.nome, cor: cores.get(k), setor: i };
    });
  }
  function casosCartoes(C) {
    if (C.modo === 'faixa') {
      const out = [];
      for (let x = C.a; x <= C.b; x++) { const t = x < 0n ? MENOS + (-x).toString() : x.toString(); out.push({ rot: x <= -10000n || x >= 10000n ? fmtBig(x) : t, v: x * ESC, peso: 1n, grupo: t, cor: null }); }
      return out;
    }
    return C.itens.map(it => ({ rot: it.rot, v: it.v, peso: 1n, grupo: it.rot, cor: null }));
  }
  function partes2(P) { // as duas partes de "dois de uma vez": casos de cada uma
    if (P.tipo === 'moeda') return CASOS_MOEDA.map(c => Object.assign({}, c));
    if (P.tipo === 'dado') return casosDado(P.faces);
    return P.itens.map(it => ({ rot: it.rot, v: it.v, peso: 1n, grupo: it.rot, cor: null }));
  }
  function casosDois(A, B, semRepor) {
    const ca = partes2(A), cb = partes2(B), out = [];
    ca.forEach((a, i) => cb.forEach((b, j) => { if (semRepor && i === j) return; out.push({ rot: '(' + a.rot + '; ' + b.rot + ')', a, b, ia: i, ib: j, v: null, peso: 1n, grupo: i + '|' + j, cor: null }); }));
    return { casos: out, ca, cb };
  }
  function mesmaLista(A, B) { return A.tipo === 'lista' && B.tipo === 'lista' && A.itens.length === B.itens.length && A.itens.every((it, i) => it.rot === B.itens[i].rot); }
  // ---------- eventos ----------
  // ev: { tipo, k (BigInt em décimos de milésimo), x, y (textos), esc (lista de grupos), nao (evento contrário) }
  function serveNum(v, ev) {
    if (v === null || v === undefined) return false;
    const k = ev.k, int = inteiroEsc(v);
    switch (ev.tipo) {
      case 'par': return int && (v / ESC) % 2n === 0n;
      case 'impar': return int && (v / ESC) % 2n !== 0n;
      case 'igual': return v === k;
      case 'maior': return v > k;
      case 'menor': return v < k;
      case 'maiorIgual': return v >= k;
      case 'menorIgual': return v <= k;
      case 'multiplo': return int && inteiroEsc(k) && k !== 0n && (v / ESC) % (k / ESC) === 0n;
      case 'divisor': return int && inteiroEsc(k) && v !== 0n && (k / ESC) % (v / ESC) === 0n;
      case 'primo': return int && v >= 2n * ESC && v <= PB_MAX_NUM * ESC && ehPrimo(Number(v / ESC));
      default: return false;
    }
  }
  function serveCaso(c, ev, dois) {
    let s;
    if (dois) {
      const a = c.a, b = c.b, soma = a.v !== null && b.v !== null ? a.v + b.v : null;
      switch (ev.tipo) {
        case 'somaIgual': s = soma !== null && soma === ev.k; break;
        case 'somaMaior': s = soma !== null && soma > ev.k; break;
        case 'somaMenor': s = soma !== null && soma < ev.k; break;
        case 'iguais': s = a.rot === b.rot; break;
        case 'par': s = (!ev.x || a.rot === ev.x) && (!ev.y || b.rot === ev.y); break;
        case 'algum': s = a.rot === ev.x || b.rot === ev.x; break;
        case 'ambos': s = a.rot === ev.x && b.rot === ev.x; break;
        default: s = false;
      }
    } else if (ev.tipo === 'escolha') s = ev.esc.includes(c.grupo);
    else s = serveNum(c.v, ev);
    return ev.nao ? !s : s;
  }
  function contarPb(casos, ev, dois) {
    let fav = 0n, tot = 0n, nFav = 0;
    const marcas = new Uint8Array(casos.length);
    for (let i = 0; i < casos.length; i++) {
      const c = casos[i];
      tot += c.peso;
      if (serveCaso(c, ev, dois)) { fav += c.peso; nFav++; marcas[i] = 1; }
    }
    return { fav, tot, nFav, n: casos.length, marcas };
  }
  function textoNumEv(k) { return fmtEsc(k); }
  // Nome curto do evento (vai em "P(…)") e a frase ("sair número par").
  function nomeCurtoEv(ev, obj) {
    const k = ev.k !== null && ev.k !== undefined ? textoNumEv(ev.k) : '?';
    let t;
    switch (ev.tipo) {
      case 'par': t = 'par'; break;
      case 'impar': t = 'ímpar'; break;
      case 'igual': t = k; break;
      case 'maior': t = 'maior que ' + k; break;
      case 'menor': t = 'menor que ' + k; break;
      case 'maiorIgual': t = k + ' ou mais'; break;
      case 'menorIgual': t = k + ' ou menos'; break;
      case 'multiplo': t = 'múltiplo de ' + k; break;
      case 'divisor': t = 'divisor de ' + k; break;
      case 'primo': t = 'primo'; break;
      case 'escolha': t = ev.esc.length ? listaOu(ev.esc) : 'nenhum caso'; break;
      case 'somaIgual': t = 'soma ' + k; break;
      case 'somaMaior': t = 'soma maior que ' + k; break;
      case 'somaMenor': t = 'soma menor que ' + k; break;
      case 'iguais': t = 'os dois iguais'; break;
      case 'algum': t = (ev.x || '?') + ' em pelo menos um'; break;
      case 'ambos': t = (ev.x || '?') + ' nos dois'; break;
      default: t = '?';
    }
    if (obj === 'dois' && ev.tipo === 'par') t = ev.x && ev.y ? `1º ${ev.x} e 2º ${ev.y}` : ev.x ? `1º ${ev.x}` : ev.y ? `2º ${ev.y}` : 'qualquer resultado';
    return (ev.nao ? 'não ' : '') + t;
  }
  function fraseEv(ev, obj) {
    const k = ev.k !== null && ev.k !== undefined ? textoNumEv(ev.k) : '?';
    const verbo = obj === 'roleta' ? 'parar em ' : obj === 'dois' ? '' : 'sair ';
    let t;
    switch (ev.tipo) {
      case 'par': t = obj === 'dois' ? nomeCurtoEv(Object.assign({}, ev, { nao: false }), obj) : 'sair número par'; break;
      case 'impar': t = 'sair número ímpar'; break;
      case 'igual': t = 'sair o ' + k; break;
      case 'maior': t = 'sair número maior que ' + k; break;
      case 'menor': t = 'sair número menor que ' + k; break;
      case 'maiorIgual': t = 'sair ' + k + ' ou mais'; break;
      case 'menorIgual': t = 'sair ' + k + ' ou menos'; break;
      case 'multiplo': t = 'sair múltiplo de ' + k; break;
      case 'divisor': t = 'sair divisor de ' + k; break;
      case 'primo': t = 'sair número primo'; break;
      case 'escolha': t = ev.esc.length ? verbo + listaOu(ev.esc) : 'nenhum caso escolhido'; break;
      default: t = nomeCurtoEv(Object.assign({}, ev, { nao: false }), obj);
    }
    return (ev.nao ? 'não ' : '') + t;
  }
  // ---------- P como fração, decimal e porcentagem ----------
  // Porcentagem: exata com até 2 casas ("37,5%"); senão com 1 casa ("≈ 16,7%"), ou mais casas quando 1 casa
  // daria 0 ("≈ 0,001%", nunca "≈ 0,0%").
  function pctDe(f) {
    const p = txtAte2(fracao(100n * f.n, f.d));
    if (p.exato || p.cent !== 0n) return { exato: p.exato, txt: p.txt + '%' };
    for (let k = 2; k <= 6; k++) { const q = divArred(100n * f.n * 10n ** BigInt(k), f.d); if (q !== 0n) return { exato: false, txt: fmtDecimal(q, k) + '%' }; }
    return { exato: false, txt: fmtDecimal(0n, 6) + '%' };
  }
  // { f (fração simplificada), frac ("12/30 = 2/5"), dec, pct, linha ("12/30 = 2/5 = 0,4 = 40%"), certo, impossivel }
  // favTxt/totTxt: como escrever favoráveis e possíveis (a roleta com partes decimais escreve "2,5 de 10").
  function textoP(fav, tot, favTxt, totTxt) {
    const f = fracao(fav, tot);
    const fT = favTxt || termoBig(fav), tT = totTxt || termoBig(tot);
    const dec = decimalDe(f), pc = pctDe(f);
    const inteiros = !favTxt || (!/,/.test(favTxt) && !/,/.test(totTxt));
    const bruta = inteiros ? fT + '/' + tT : fT + ' de ' + tT;
    const simples = fracTexto(f);
    const frac = bruta === simples ? simples : bruta + ' = ' + simples;
    const partes = [frac];
    if (f.d !== 1n) partes.push((dec.exato ? '= ' : '≈ ') + dec.txt);
    partes.push((pc.exato ? '= ' : '≈ ') + pc.txt);
    return { f, frac, simples, dec: (dec.exato ? '' : '≈ ') + dec.txt, pct: (pc.exato ? '' : '≈ ') + pc.txt, linha: partes.join(' '), certo: fav === tot && tot > 0n, impossivel: fav === 0n };
  }
  // Aposta da turma: "3/8", "0,375", "37,5%", "1" ou "0" → fração (BigInt), ou { erro }.
  function lerAposta(txt) {
    const t = String(txt == null ? '' : txt).trim().replace(/\s+/g, '');
    if (!t) return { erro: 'Digite a aposta: uma fração (3/8), um decimal (0,375) ou uma porcentagem (37,5%).' };
    let f = null;
    const m = /^([+\-\u2212]?\d+)\/(\d+)$/.exec(t);
    if (m) {
      const n = BigInt(m[1].replace(/[\u2212]/, '-')), d = BigInt(m[2]);
      if (d === 0n) return { erro: 'Uma fração com denominador 0 não existe: use, por exemplo, 3/8.' };
      f = fracao(n, d);
    } else {
      const pc = /%$/.test(t), js = numeroBR(t.replace(/%$/, ''));
      if (js === null) return { erro: `Não entendi “${String(txt).trim().slice(0, 16)}”: escreva uma fração (3/8), um decimal (0,375) ou uma porcentagem (37,5%).` };
      const r = escalaDeTexto(js);
      if (r.erro) return { erro: 'Use no máximo 4 casas decimais (ex.: 0,375 ou 37,5%).' };
      f = fracao(r.s, pc ? 100n * ESC : ESC);
    }
    if (f.n < 0n) return { erro: 'Probabilidade não é negativa: ela vai de 0 (impossível) a 1 (certo), ou de 0% a 100%.' };
    if (f.n > f.d) return { erro: 'Nenhuma probabilidade passa de 1 (100%): o evento certo tem P = 1.' };
    return { f };
  }
  // Quantas bolas da cor acrescentar (k > 0) ou tirar (k < 0) para P(cor) = alvo. fav: bolas da cor; tot: todas.
  function bolasParaMeta(fav, tot, alvo) {
    const a = alvo.n, b = alvo.d;
    if (a === b) return fav === tot ? { k: 0n } : { nunca: true }; // P = 1 só sem bolas de outras cores
    const num = a * tot - b * fav, den = b - a;
    if (num % den === 0n) { const k = num / den; return k < -fav ? { nunca: true } : { k }; }
    const k1 = num / den - (num < 0n ? 1n : 0n), k2 = k1 + 1n; // os dois inteiros em volta
    return { naoExato: true, k1: k1 < -fav ? -fav : k1, k2 };
  }
  // Índice sorteado: com pesos iguais, direto; com pesos (urna, roleta), pela soma acumulada.
  function sortearIndice(casos, tot, r) {
    const n = casos.length;
    if (casos.iguais) return Math.min(n - 1, Math.floor(r * n));
    let x = r * Number(tot);
    for (let i = 0; i < n; i++) { x -= Number(casos[i].peso); if (x < 0) return i; }
    for (let i = n - 1; i >= 0; i--) if (casos[i].peso > 0n) return i;
    return n - 1;
  }
  // Colunas do gráfico de frequências: uma por grupo (face, cor, parte, cartão; soma em "dois"), ou só
  // "favoráveis" e "não favoráveis" quando passam de PB_TETO_BARRAS ou misturam favoráveis e não favoráveis.
  function categoriasPb(E, marcas, ev) {
    const porChave = new Map();
    const chave = c => E.obj === 'dois' ? (E.somaPorCat ? 's' + String((c.a.v + c.b.v) / ESC) : c.grupo) : c.grupo;
    E.casos.forEach((c, i) => {
      const k = chave(c);
      let g = porChave.get(k);
      if (!g) {
        let rot = c.rot;
        if (E.obj === 'dois') rot = E.somaPorCat ? fmtEsc(c.a.v + c.b.v) : c.a.rot + '·' + c.b.rot;
        g = { chave: k, rot, peso: 0n, idx: [], fav: null, cor: c.cor, misto: false };
        porChave.set(k, g);
      }
      g.peso += c.peso; g.idx.push(i);
      const f = !!marcas[i];
      if (g.fav === null) g.fav = f; else if (g.fav !== f) g.misto = true;
    });
    let cats = [...porChave.values()];
    if (E.obj === 'dois' && E.somaPorCat) cats.sort((p, q) => Number(p.chave.slice(1)) - Number(q.chave.slice(1)));
    if (cats.length > PB_TETO_BARRAS || cats.some(c => c.misto) || cats.some(c => c.peso === 0n && E.obj !== 'urna')) {
      const fav = { chave: 'fav', rot: 'favorável', peso: 0n, idx: [], fav: true, cor: null }, nao = { chave: 'nao', rot: 'não favorável', peso: 0n, idx: [], fav: false, cor: null };
      E.casos.forEach((c, i) => { const g = marcas[i] ? fav : nao; g.peso += c.peso; g.idx.push(i); });
      cats = [fav, nao]; cats.resumo = true;
    }
    return cats;
  }
  // Eixo do gráfico em porcentagem: de 0 até o múltiplo do passo logo acima do maior valor.
  function eixoPct(maxPct) {
    if (!(maxPct > 0)) return { fim: 100, passo: 25 };
    const passos = [1, 2, 5, 10, 20, 25];
    for (const p of passos) { const fim = Math.ceil(maxPct / p - 1e-9) * p; if (fim / p <= 5) return { fim: Math.min(100, Math.max(fim, p)), passo: p }; }
    return { fim: 100, passo: 25 };
  }
  // Lista digitada de cartões: "2; 4; 6" ou "P I P O C A" (separadores ";" e espaço; vírgula seguida de espaço).
  function lerCartoes(txt) {
    const partes = String(txt == null ? '' : txt).replace(/,(?=\s)/g, ';').split(/[;\s]+/).map(s => s.trim()).filter(Boolean);
    const itens = [], ruins = [];
    partes.forEach(p => {
      if ([...p].length > PB_MAX_ROT) { ruins.push(p); return; }
      const js = /\d/.test(p) ? numeroBR(p) : null;
      if (js !== null) { const r = escalaDeTexto(js); if (r.erro) { ruins.push(p); return; } itens.push({ rot: fmtEsc(r.s), v: r.s }); }
      else itens.push({ rot: p, v: null });
    });
    return { itens, ruins };
  }
  // ======== FUNÇÕES PURAS (Probabilidade) — fim ========

  // ================= Aba 4: estado =================
  // Exemplos prontos (números diferentes dos da lista 9P4; a lista continua sendo treino).
  const EXEMPLOS_PB = {
    dado: { titulo: 'Dado comum', obj: 'dado', faces: 6, ev: { tipo: 'par' } },
    dado20: { titulo: 'Dado de 20 faces', obj: 'dado', faces: 20, ev: { tipo: 'multiplo', k: 4 } },
    certo: { titulo: 'Dado comum (evento certo)', obj: 'dado', faces: 6, ev: { tipo: 'menor', k: 10 } },
    impossivel: { titulo: 'Dado comum (evento impossível)', obj: 'dado', faces: 6, ev: { tipo: 'igual', k: 0 } },
    moeda: { titulo: 'Moeda', obj: 'moeda', ev: { tipo: 'escolha', esc: ['Coroa'] } },
    urna: { titulo: 'Urna da festa do padroeiro', obj: 'urna', urna: [['Verde', 2], ['Amarela', 6], ['Branca', 4]], ev: { tipo: 'escolha', esc: ['Amarela'] } },
    turma: { titulo: 'Sorteio do representante da turma', obj: 'urna', urna: [['Meninas', 14], ['Meninos', 11]], ev: { tipo: 'escolha', esc: ['Meninas'] } },
    roleta: { titulo: 'Roleta de 6 partes iguais', obj: 'roleta', roleta: [['Azul', 1], ['Verde', 1], ['Amarela', 1], ['Verde', 1], ['Azul', 1], ['Verde', 1]], ev: { tipo: 'escolha', esc: ['Verde'] } },
    roletaDif: { titulo: 'Roleta com partes de tamanhos diferentes', obj: 'roleta', roleta: [['Azul', 3], ['Verde', 2], ['Amarela', 1]], ev: { tipo: 'escolha', esc: ['Verde'] } },
    rifa: { titulo: 'Rifa beneficente da quermesse', obj: 'cartoes', faixa: [1, 100], ev: { tipo: 'menorIgual', k: 8 } },
    cajuina: { titulo: 'Cartões com as letras de CAJUÍNA', obj: 'cartoes', lista: 'C A J U Í N A', ev: { tipo: 'escolha', esc: ['A'] } },
    doisDados: { titulo: 'Dois dados', obj: 'dois', A: { tipo: 'dado', faces: 6 }, B: { tipo: 'dado', faces: 6 }, ev: { tipo: 'somaIgual', k: 6 } },
    moedaDado: { titulo: 'Moeda e dado', obj: 'dois', A: { tipo: 'moeda' }, B: { tipo: 'dado', faces: 6 }, ev: { tipo: 'par', x: 'Coroa', y: '5' } },
    quadrilha: { titulo: 'Par da quadrilha: 2 de 4 amigos', obj: 'dois', A: { tipo: 'lista', lista: 'Ana; Bia; Caio; Davi' }, B: { tipo: 'lista', lista: 'Ana; Bia; Caio; Davi' }, semRepor: true, ev: { tipo: 'algum', x: 'Ana' } },
  };
  const PB_NOME_OBJ = { dado: 'Dado', moeda: 'Moeda', urna: 'Urna com bolinhas', roleta: 'Roleta', cartoes: 'Cartões e números', dois: 'Dois de uma vez' };
  state.pb = {
    obj: 'dado', faces: 6,
    urnaTxt: [], urna: [],          // urna: o que está nas caixas { c, v } e a última urna válida [{ nome, n (BigInt) }]
    roletaTxt: [], roleta: [],      // roleta: { c, v } e [{ nome, s (BigInt, décimos de milésimo) }]
    cartoes: { modo: 'faixa', a: 1n, b: 20n, itens: [] },
    dois: { A: { tipo: 'dado', faces: 6, itens: [], txt: '' }, B: { tipo: 'dado', faces: 6, itens: [], txt: '' }, semRepor: false },
    ev: { tipo: 'par', k: null, x: null, y: null, esc: [], nao: false },
    titulo: '', revelado: false, aposta: null,
    sort: { n: 0, cont: new Map(), ultimos: [] },
    anim: null, rho: null, tirada: '', meta: null,
    chaveQuadro: '', versao: 0, cache: null,
  };
  function pbSt() { return state.pb; }
  let refsPb = null;
  // O experimento atual: casos, contagem do evento, colunas do gráfico e P (recalculado só quando muda).
  function expPb() {
    const st = pbSt();
    if (st.cache && st.cache.versao === st.versao) return st.cache;
    const E = { versao: st.versao, obj: st.obj, numerico: false };
    if (st.obj === 'dado') { E.casos = casosDado(st.faces); E.numerico = true; E.unid = ['face', 'faces']; }
    else if (st.obj === 'moeda') { E.casos = CASOS_MOEDA.map(c => Object.assign({}, c)); E.unid = ['lado', 'lados']; }
    else if (st.obj === 'urna') { E.casos = casosUrna(st.urna); E.unid = ['bola', 'bolas']; }
    else if (st.obj === 'roleta') { E.casos = casosRoleta(st.roleta); E.unid = ['parte', 'partes']; E.inteiras = st.roleta.every(s => inteiroEsc(s.s)); }
    else if (st.obj === 'cartoes') { E.casos = casosCartoes(st.cartoes); E.numerico = E.casos.length > 0 && E.casos.every(c => c.v !== null); E.unid = st.cartoes.modo === 'faixa' ? ['número', 'números'] : ['cartão', 'cartões']; }
    else {
      const D = st.dois, sem = D.semRepor && mesmaLista(D.A, D.B), r = casosDois(D.A, D.B, sem);
      E.casos = r.casos; E.ca = r.ca; E.cb = r.cb; E.semRepor = sem;
      E.numerico = r.ca.every(c => c.v !== null) && r.cb.every(c => c.v !== null); E.unid = ['resultado', 'resultados'];
    }
    E.casos.iguais = E.casos.every(c => c.peso === E.casos[0].peso);
    const ev = st.ev, r = contarPb(E.casos, ev, st.obj === 'dois');
    Object.assign(E, r);
    E.somaPorCat = st.obj === 'dois' && E.numerico && ['somaIgual', 'somaMaior', 'somaMenor'].includes(ev.tipo);
    E.cats = categoriasPb(E, r.marcas, ev);
    // a roleta conta em partes: com tamanhos inteiros, "4 de 8 partes"; com decimais, "2,5 de 10"
    if (st.obj === 'roleta' && E.tot > 0n) {
      if (E.inteiras) { E.favN = E.fav / ESC; E.totN = E.tot / ESC; E.favTxt = null; }
      else { E.favN = E.fav; E.totN = E.tot; E.favTxt = fmtEsc(E.fav); E.totTxt = fmtEsc(E.tot); }
    } else { E.favN = E.fav; E.totN = E.tot; }
    E.P = E.tot > 0n ? textoP(E.favN, E.totN, E.favTxt, E.totTxt) : null;
    if (ev.nao && E.P) { const base = Object.assign({}, ev, { nao: false }); E.Pbase = textoP(E.totN - E.favN, E.totN, E.favTxt ? fmtEsc(E.tot - E.fav) : null, E.totTxt); E.nomeBase = nomeCurtoEv(base, st.obj); }
    E.nome = nomeCurtoEv(ev, st.obj); E.frase = fraseEv(ev, st.obj);
    st.cache = E;
    return E;
  }
  // mudou o experimento (objeto, faces, urna…): os sorteios recomeçam; mudou só o evento: os sorteios ficam
  function mudouPb(experimento) {
    const st = pbSt();
    terminarAnimPb();
    st.versao++; st.meta = null;
    if (experimento) { st.sort = { n: 0, cont: new Map(), ultimos: [] }; st.rho = null; }
  }
  // Evento padrão de cada objeto.
  function eventoPadrao(st) {
    const ev = { tipo: 'escolha', k: null, x: null, y: null, esc: [], nao: false };
    if (st.obj === 'dado') { ev.tipo = 'par'; }
    else if (st.obj === 'moeda') ev.esc = ['Cara'];
    else if (st.obj === 'urna') ev.esc = st.urna.length ? [st.urna[0].nome] : [];
    else if (st.obj === 'roleta') ev.esc = st.roleta.length ? [st.roleta[0].nome] : [];
    else if (st.obj === 'cartoes') {
      const cs = casosCartoes(st.cartoes);
      if (cs.length && cs.every(c => c.v !== null)) ev.tipo = 'par'; else ev.esc = cs.length ? [cs[0].grupo] : [];
    } else {
      const A = partes2(st.dois.A), B = partes2(st.dois.B);
      const num = A.every(c => c.v !== null) && B.every(c => c.v !== null);
      if (num) { ev.tipo = 'somaIgual'; ev.k = A[A.length - 1].v + B[0].v; if (st.dois.A.tipo === 'dado' && st.dois.B.tipo === 'dado') ev.k = BigInt(Math.floor((st.dois.A.faces + 1 + st.dois.B.faces + 1) / 2)) * ESC; }
      else if (st.dois.A.tipo === 'moeda' && st.dois.B.tipo === 'moeda') { ev.tipo = 'ambos'; ev.x = 'Cara'; }
      else { ev.tipo = 'par'; ev.x = A[0].rot; ev.y = B[0].rot; }
    }
    return ev;
  }
  // O evento continua valendo para o experimento novo? (senão, volta ao padrão)
  function eventoServe(st, ev) {
    if (st.obj === 'dois') {
      if (!PB_DOIS_EV.includes(ev.tipo)) return false;
      const A = partes2(st.dois.A), B = partes2(st.dois.B), rots = new Set(A.concat(B).map(c => c.rot));
      const num = A.every(c => c.v !== null) && B.every(c => c.v !== null);
      if (['somaIgual', 'somaMaior', 'somaMenor'].includes(ev.tipo)) return num && ev.k !== null;
      if (ev.tipo === 'par') return (!!ev.x || !!ev.y) && (!ev.x || A.some(c => c.rot === ev.x)) && (!ev.y || B.some(c => c.rot === ev.y));
      if (ev.tipo === 'algum' || ev.tipo === 'ambos') return rots.has(ev.x);
      return true;
    }
    if (PB_DOIS_EV.includes(ev.tipo) && ev.tipo !== 'par') return false;
    const numerico = st.obj === 'dado' || (st.obj === 'cartoes' && casosCartoes(st.cartoes).every(c => c.v !== null));
    if (ev.tipo === 'escolha') { const cs = casosDoObj(st), gr = new Set(cs.map(c => c.grupo)); return ev.esc.length > 0 && ev.esc.every(x => gr.has(x)) && (!numerico || cs.length <= PB_TETO_FICHAS); }
    return numerico && PB_NUM_EV.includes(ev.tipo) && (!PB_COM_K.includes(ev.tipo) || ev.k !== null);
  }
  function casosDoObj(st) {
    if (st.obj === 'dado') return casosDado(st.faces);
    if (st.obj === 'moeda') return CASOS_MOEDA;
    if (st.obj === 'urna') return casosUrna(st.urna);
    if (st.obj === 'roleta') return casosRoleta(st.roleta);
    if (st.obj === 'cartoes') return casosCartoes(st.cartoes);
    return [];
  }
  function manterOuPadrao() { const st = pbSt(); if (!eventoServe(st, st.ev)) st.ev = eventoPadrao(st); }

  // ================= Aba 4: desenho =================
  const PB_COR = { favor: '#3ecf8e', favorTxt: '#06281a', ficha: 'rgba(22,58,114,0.94)', fichaTxt: '#ffffff', p: 'rgba(255,217,61,0.97)', pTxt: '#3a2900', dica: 'rgba(10,28,58,0.9)', saiu: 'rgba(253,249,241,0.97)', saiuTxt: '#0a1c3a' };
  const DIR_3D_PB = new THREE.Vector3(0.35, 0.5, 1);
  const AFASTA_3D_PB = 1.22;
  function pbTxt(t, op, larg, minimo) { return rotuloQueCabe(t, Object.assign({ fontSize: 40, bold: true, scale: escRot() }, op), larg, minimo); }
  function caixaDe(obj) { obj.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(obj); return { x0: b.min.x, x1: b.max.x, y0: b.min.y, y1: b.max.y }; }
  function matTextura(chave, desenhar, op) {
    let m = cacheMateriais.get('tx|' + chave);
    if (!m) {
      const cv = document.createElement('canvas'); cv.width = 128; cv.height = 128;
      desenhar(cv.getContext('2d'), 128);
      const t = new THREE.CanvasTexture(cv); t.minFilter = THREE.LinearFilter;
      m = compartilhar(new THREE.MeshStandardMaterial(Object.assign({ map: t, roughness: 0.5, metalness: 0.05 }, op || {})));
      cacheMateriais.set('tx|' + chave, m);
    }
    return m;
  }
  function faceDado(num, fav) {
    return matTextura('dado|' + num + '|' + !!fav, (c, s) => {
      c.fillStyle = fav ? '#c8f2dc' : '#fdf9f1'; c.fillRect(0, 0, s, s);
      c.strokeStyle = '#0a1c3a'; c.lineWidth = 6; c.strokeRect(3, 3, s - 6, s - 6);
      c.fillStyle = '#0a1c3a'; c.font = 'bold 76px Manrope, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(num), s / 2, s / 2 + 4);
    });
  }
  function faceMoeda(lado) {
    return matTextura('moeda|' + lado, (c, s) => {
      c.fillStyle = '#e8b923'; c.fillRect(0, 0, s, s);
      c.strokeStyle = '#8a6a00'; c.lineWidth = 5; c.beginPath(); c.arc(s / 2, s / 2, s * 0.42, 0, Math.PI * 2); c.stroke();
      // o mapa da tampa do cilindro corre ao longo de z e x: o texto vai girado para ficar de pé na moeda
      // de frente (conferido nas coordenadas de textura do CylinderGeometry r128)
      c.save(); c.translate(s / 2, s / 2); c.rotate(lado === 'Cara' ? -Math.PI / 2 : Math.PI / 2);
      c.fillStyle = '#4a3600'; c.font = 'bold 30px Manrope, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(lado.toUpperCase(), 0, 2);
      c.restore();
    }, { metalness: 0.35, roughness: 0.35 });
  }
  // Faces do cubo na ordem do BoxGeometry (+x, −x, +y, −y, +z, −z): faces opostas somam 7.
  const FACES_CUBO = [3, 4, 2, 5, 1, 6];
  const GIRO_FACE = { 1: [0, 0, 0], 6: [0, Math.PI, 0], 2: [Math.PI / 2, 0, 0], 5: [-Math.PI / 2, 0, 0], 3: [0, -Math.PI / 2, 0], 4: [0, Math.PI / 2, 0] };
  const INCLINA = new THREE.Euler(0.42, -0.55, 0, 'XYZ');
  function eulerDaFace(r) { // a face r de frente (para a câmera), inclinada para mostrar o topo e um lado
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(...GIRO_FACE[r], 'XYZ'));
    const qi = new THREE.Quaternion().setFromEuler(INCLINA);
    return new THREE.Euler().setFromQuaternion(qi.multiply(q), 'XYZ');
  }
  function geoSolido(n) {
    const k = 'solido|' + n;
    let g = cacheGeometrias.get(k);
    if (!g) {
      if (n === 4) g = new THREE.TetrahedronGeometry(1.35);
      else if (n === 8) g = new THREE.OctahedronGeometry(1.3);
      else if (n === 12) g = new THREE.DodecahedronGeometry(1.25);
      else if (n === 20) g = new THREE.IcosahedronGeometry(1.3);
      else { // bipirâmide: n faces com n par; ímpar, a mais próxima (desenho só ilustra)
        const lados = Math.max(3, Math.min(24, Math.round(n / 2)));
        const pts = [new THREE.Vector2(0, -1.3), new THREE.Vector2(1.15, 0), new THREE.Vector2(0, 1.3)];
        g = new THREE.LatheGeometry(pts, lados);
      }
      compartilhar(g); cacheGeometrias.set(k, g);
    }
    return g;
  }
  // Dado: cubo com os números (6 faces) ou sólido com o número sorteado em cima. resultado: número ou null.
  function criarDado(n, resultado, escala, favorito) {
    const g = new THREE.Group(), s = escala || 1;
    let malha;
    if (n === 6) {
      const r = resultado || 1;
      malha = new THREE.Mesh(geoCubo(), FACES_CUBO.map(f => faceDado(f, favorito && favorito(f))));
      malha.scale.set(2 * s, 2 * s, 2 * s);
      malha.rotation.copy(eulerDaFace(r));
      malha.userData.dadoFace = r;
    } else {
      malha = new THREE.Mesh(geoSolido(n), matCor(0x4fc3f7, { flatShading: true }));
      malha.scale.set(s, s, s);
      malha.rotation.set(0.5, 0.6, 0.1);
      const fio = new THREE.LineSegments(new THREE.EdgesGeometry(geoSolido(n)), new THREE.LineBasicMaterial({ color: 0x0a1c3a }));
      malha.add(fio);
    }
    g.add(malha);
    if (n !== 6 && resultado) {
      const l = makeTextSprite(fmtBig(BigInt(resultado)), { color: '#0a1c3a', bg: 'rgba(253,249,241,0.97)', fontSize: 64, scale: escRot() * s * 1.05 });
      l.position.set(0, 0, 1.6 * s); l.userData.resultadoObj = String(resultado); g.add(l);
    }
    malha.userData.base = malha.rotation.clone();
    return { g, malha };
  }
  const PB_ESPESSURA_MOEDA = 0.16;
  function geoMoeda() {
    let g = cacheGeometrias.get('moeda');
    if (!g) { g = compartilhar(new THREE.CylinderGeometry(1.25, 1.25, PB_ESPESSURA_MOEDA, 48)); cacheGeometrias.set('moeda', g); }
    return g;
  }
  function rotMoeda(lado) { return lado === 'Coroa' ? -Math.PI / 2 + 0.4 : Math.PI / 2 - 0.4; }
  function criarMoeda(lado, escala) {
    const g = new THREE.Group(), s = escala || 1;
    const malha = new THREE.Mesh(geoMoeda(), [matCor(0xc9a227, { metalness: 0.4, roughness: 0.35 }), faceMoeda('Cara'), faceMoeda('Coroa')]);
    malha.scale.set(s, s, s);
    malha.rotation.set(rotMoeda(lado || 'Cara'), 0, 0);
    malha.userData.moeda = lado || 'Cara';
    malha.userData.base = malha.rotation.clone();
    g.add(malha);
    return { g, malha };
  }
  // Posições das bolinhas na urna (camadas de baixo para cima, as da frente primeiro), feitas uma vez.
  const R_BOLA = 0.25, R_URNA = 1.55, H_URNA = 3.0;
  const POS_BOLAS = (() => {
    const out = [];
    for (let camada = 0; out.length < PB_TETO_BOLAS; camada++) {
      const y = -H_URNA / 2 + R_BOLA + 0.04 + camada * R_BOLA * 1.75, desloca = camada % 2 ? R_BOLA : 0;
      const linha = [];
      for (let z = -R_URNA + R_BOLA; z <= R_URNA - R_BOLA + 1e-9; z += R_BOLA * 2.05)
        for (let x = -R_URNA + R_BOLA + desloca; x <= R_URNA - R_BOLA + 1e-9; x += R_BOLA * 2.05)
          if (x * x + z * z <= (R_URNA - R_BOLA - 0.02) ** 2) linha.push([x, y, z]);
      linha.sort((a, b) => b[2] - a[2] || a[0] - b[0]);
      linha.forEach(p => { if (out.length < PB_TETO_BOLAS) out.push(p); });
    }
    return out;
  })();
  // Ordem das cores nas bolinhas: misturadas (a cor com mais "atraso" vai primeiro), sempre igual.
  function ordemBolas(qtds) {
    const tot = qtds.reduce((t, q) => t + q, 0), feitos = qtds.map(() => 0), out = [];
    for (let k = 0; k < tot; k++) {
      let melhor = -1, atraso = -Infinity;
      qtds.forEach((q, i) => { if (feitos[i] >= q) return; const a = (k + 1) * q / tot - feitos[i]; if (a > atraso + 1e-12) { atraso = a; melhor = i; } });
      feitos[melhor]++; out.push(melhor);
    }
    return out;
  }
  function geoBola() {
    let g = cacheGeometrias.get('bola');
    if (!g) { g = compartilhar(new THREE.SphereGeometry(R_BOLA, 18, 12)); cacheGeometrias.set('bola', g); }
    return g;
  }
  function matBola(css, apagada) { return matCor(parseInt(css.slice(1), 16), apagada ? { transparent: true, opacity: 0.28, roughness: 0.4 } : { roughness: 0.35 }); }
  function criarUrna(E, revelado, tipoSaiu) {
    const st = pbSt(), g = new THREE.Group(), corpo = new THREE.Group();
    corpo.rotation.x = 0.3;
    g.add(corpo);
    const vidro = new THREE.Mesh(new THREE.CylinderGeometry(R_URNA + 0.05, R_URNA + 0.05, H_URNA, 40, 1, true), new THREE.MeshStandardMaterial({ color: 0xbfe3ff, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }));
    corpo.add(vidro);
    const fundo = new THREE.Mesh(new THREE.CylinderGeometry(R_URNA + 0.08, R_URNA + 0.08, 0.12, 40), matCor(0x22406e));
    fundo.position.y = -H_URNA / 2 - 0.06; corpo.add(fundo);
    const aro = new THREE.Mesh(new THREE.TorusGeometry(R_URNA + 0.05, 0.05, 8, 48), matCor(0xa9c7ef));
    aro.rotation.x = Math.PI / 2; aro.position.y = H_URNA / 2; corpo.add(aro);
    const qtds = st.urna.map(t => Number(t.n)), tot = qtds.reduce((a, b) => a + b, 0);
    const bolas = [];
    if (tot <= PB_TETO_BOLAS) {
      ordemBolas(qtds).forEach((tipo, k) => {
        const c = E.casos[tipo], fav = !!E.marcas[tipo];
        const m = new THREE.Mesh(geoBola(), matBola(c.cor, revelado && !fav));
        m.position.set(...POS_BOLAS[k]); m.userData.bola = { tipo, fav }; corpo.add(m); bolas.push(m);
      });
    } else {
      // acima do teto: uma bolinha de cada cor, com a quantidade escrita
      const usados = E.casos.map((c, i) => i).filter(i => E.casos[i].peso > 0n);
      usados.forEach((i, k) => {
        const c = E.casos[i], fav = !!E.marcas[i];
        const ang = usados.length === 1 ? 0 : (k / usados.length) * Math.PI * 2;
        const m = new THREE.Mesh(geoBola(), matBola(c.cor, revelado && !fav));
        const p = [Math.sin(ang) * 0.85, -H_URNA / 2 + 0.6 + (k % 3) * 0.75, Math.cos(ang) * 0.85];
        m.position.set(...p); m.scale.setScalar(1.25); m.userData.bola = { tipo: i, fav }; corpo.add(m); bolas.push(m);
        const l = makeTextSprite('× ' + fmtBig(c.peso), { color: '#0a1c3a', bg: 'rgba(253,249,241,0.95)', fontSize: 34, scale: escRot() * 0.75 });
        l.position.set(p[0], p[1] + 0.48, p[2] + 0.3); l.userData.quantBola = c.rot; corpo.add(l);
      });
    }
    let saiu = null;
    if (tipoSaiu !== null && tipoSaiu !== undefined) {
      const c = E.casos[tipoSaiu];
      saiu = new THREE.Mesh(geoBola(), matBola(c.cor, false));
      saiu.scale.setScalar(1.55); saiu.position.set(0, H_URNA / 2 + 0.95, 0.4); saiu.userData.saiu = c.rot;
      g.add(saiu);
    }
    return { g, bolas, saiu };
  }
  // Roleta: cada parte de a a b graus (no sentido do relógio, a partir do alto); a seta fica no alto.
  const R_ROLETA = 2.0;
  function setoresRoleta(casos) {
    const tot = casos.reduce((t, c) => t + c.peso, 0n);
    let acum = 0n;
    return casos.map(c => { const a = fracao(360n * acum, tot); acum += c.peso; const b = fracao(360n * acum, tot); return { a: fracNum(a), b: fracNum(b), ang: fracao(360n * c.peso, tot) }; });
  }
  function criarRoleta(E, revelado, rho) {
    const g = new THREE.Group(), roda = new THREE.Group();
    g.add(roda);
    const sets = setoresRoleta(E.casos);
    const borda = [];
    E.casos.forEach((c, i) => {
      const s = sets[i], fav = !!E.marcas[i], comp = s.b - s.a;
      const geo = new THREE.CircleGeometry(R_ROLETA, Math.max(2, Math.ceil(comp / 4)), THREE.MathUtils.degToRad(90 - s.b), THREE.MathUtils.degToRad(comp));
      const cor = parseInt(c.cor.slice(1), 16);
      const m = new THREE.Mesh(geo, revelado && !fav ? matBasico(cor, { transparent: true, opacity: 0.32 }) : matBasico(cor));
      m.position.z = 0.02; m.userData.setor = { i, a: s.a, b: s.b, ang: s.ang, nome: c.rot, fav };
      roda.add(m);
      const t = THREE.MathUtils.degToRad(90 - s.a);
      borda.push(0, 0, 0.04, R_ROLETA * Math.cos(t), R_ROLETA * Math.sin(t), 0.04);
      const meio = THREE.MathUtils.degToRad(90 - (s.a + s.b) / 2);
      if (comp >= 22 && E.casos.length <= PB_TETO_SETORES) {
        const l = pbTxt((revelado && fav ? '✓ ' : '') + c.rot, { color: corClara(c.cor) ? '#0a1c3a' : '#ffffff', bg: 'rgba(0,0,0,0)', fontSize: 34, scale: escRot() * 0.72 }, R_ROLETA * 0.9, 0.45);
        if (l) { l.position.set(R_ROLETA * 0.62 * Math.cos(meio), R_ROLETA * 0.62 * Math.sin(meio), 0.08); l.userData.nomeSetor = c.rot; roda.add(l); }
      }
    });
    if (E.casos.length > 1) linhas(roda, borda, 0x0a1c3a, 1);
    const aro = new THREE.Mesh(new THREE.CylinderGeometry(R_ROLETA + 0.1, R_ROLETA + 0.1, 0.22, 64), matCor(0x22406e));
    aro.rotation.x = Math.PI / 2; aro.position.z = -0.12; g.add(aro);
    const eixo = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.2, 20), matCor(0xfdf9f1));
    eixo.rotation.x = Math.PI / 2; eixo.position.z = 0.12; g.add(eixo);
    const seta = new THREE.Shape(); seta.moveTo(-0.26, R_ROLETA + 0.42); seta.lineTo(0.26, R_ROLETA + 0.42); seta.lineTo(0, R_ROLETA - 0.22); seta.closePath();
    const sm = new THREE.Mesh(new THREE.ShapeGeometry(seta), matBasico(0xfdf9f1)); sm.position.z = 0.16; sm.userData.seta = true; g.add(sm);
    roda.rotation.z = rho;
    return { g, roda, sets };
  }
  // ângulo (radianos) em que a roda para para a seta cair na parte i (no meio dela, um pouco deslocado)
  function anguloDaParte(sets, i, k) { const s = sets[i], desloca = 0.5 + 0.28 * Math.sin(1.7 * (k + 1)); return THREE.MathUtils.degToRad(s.a + (s.b - s.a) * desloca); }
  function criarCartoes(E, revelado, saiu) {
    const st = pbSt(), g = new THREE.Group(), cartas = [];
    const n = E.casos.length;
    const W = 0.78, H = 1.02, gap = 0.12;
    if (n <= PB_TETO_FICHAS) {
      const cols = Math.min(n, Math.max(4, Math.ceil(Math.sqrt(n * 1.7)))), lin = Math.ceil(n / cols);
      E.casos.forEach((c, i) => {
        const col = i % cols, l = Math.floor(i / cols);
        const x = (col - (cols - 1) / 2) * (W + gap), y = ((lin - 1) / 2 - l) * (H + gap);
        const fav = revelado && !!E.marcas[i], sai = saiu === i;
        const card = new THREE.Group(); card.position.set(x, y, sai ? 0.35 : 0);
        const m = new THREE.Mesh(geoCubo(), matCor(fav ? 0xc8f2dc : 0xfdf9f1));
        m.scale.set(W, H, 0.05); card.add(m);
        if (sai) { const b = new THREE.Mesh(geoCubo(), matBasico(0xffd93d)); b.scale.set(W + 0.12, H + 0.12, 0.03); b.position.z = -0.03; card.add(b); }
        const t = pbTxt(c.rot, { color: '#0a1c3a', bg: 'rgba(0,0,0,0)', fontSize: 44, scale: escRot() * 0.8 }, W * 0.95, 0.3);
        if (t) { t.position.set(0, 0, 0.06); card.add(t); }
        card.userData.cartao = { i, rot: c.rot, fav };
        g.add(card); cartas.push(card);
      });
    } else {
      // muitos números: um monte de cartões e o último sorteado em cima
      for (let k = 0; k < 5; k++) { const m = new THREE.Mesh(geoCubo(), matCor(k === 4 ? 0xfdf9f1 : 0xdde6f3)); m.scale.set(W * 1.6, H * 1.6, 0.05); m.position.set(-k * 0.06, -k * 0.06, -k * 0.06); g.add(m); }
      const topo = new THREE.Group(); topo.position.set(0.06, 0.06, 0.06); g.add(topo); cartas.push(topo);
      const txt = saiu !== null && saiu !== undefined ? E.casos[saiu].rot : '?';
      const t = pbTxt(txt, { color: '#0a1c3a', bg: 'rgba(0,0,0,0)', fontSize: 56, scale: escRot() * 1.1 }, W * 1.5, 0.3);
      t.position.set(0, 0, 0.06); t.userData.resultadoObj = txt; topo.add(t);
      const leg = pbTxt(st.cartoes.modo === 'faixa' ? `de ${fmtBig(st.cartoes.a)} a ${fmtBig(st.cartoes.b)}` : `${fmtBig(BigInt(n))} cartões`, { color: '#ffffff', bg: PB_COR.dica, fontSize: 34, scale: escRot() * 0.8 });
      leg.position.set(0, -H * 0.8 - 0.45, 0.1); g.add(leg);
    }
    return { g, cartas };
  }
  // Uma parte de "dois de uma vez" (moeda, dado ou cartão com o item sorteado).
  function criarParte(P, rot, escala) {
    if (P.tipo === 'moeda') return criarMoeda(rot || 'Cara', escala);
    if (P.tipo === 'dado') return criarDado(P.faces, rot ? Number(rot.replace(/\./g, '')) : null, escala);
    const g = new THREE.Group(), card = new THREE.Group();
    const m = new THREE.Mesh(geoCubo(), matCor(0xfdf9f1)); m.scale.set(1.5 * escala, 1.9 * escala, 0.06); card.add(m);
    const t = pbTxt(rot || '?', { color: '#0a1c3a', bg: 'rgba(0,0,0,0)', fontSize: 48, scale: escRot() * 0.9 * escala }, 1.4 * escala, 0.25);
    if (t) { t.position.z = 0.06; t.userData.resultadoObj = rot || '?'; card.add(t); }
    g.add(card);
    return { g, malha: card };
  }

  // ---------- gráfico de frequências (2D, de frente): frequência relativa × probabilidade ----------
  const PB_GW = 6.4, PB_GH = 4.0;
  function contagemCats(E) {
    const s = pbSt().sort;
    return E.cats.map(c => c.idx.reduce((t, i) => t + (s.cont.get(i) || 0), 0));
  }
  function blocoGrafico(E, revelado) {
    const st = pbSt(), g = new THREE.Group(), s = st.sort, N = s.n, tx = escRot();
    const cnt = contagemCats(E), cats = E.cats, k = cats.length;
    const freq = cnt.map(c => (N ? c / N : 0));
    const teor = cats.map(c => (E.tot > 0n ? fracNum(fracao(c.peso, E.tot)) : 0));
    const maxPct = Math.max(...freq.map(f => f * 100), ...(revelado ? teor.map(f => f * 100) : [0]), 0);
    const ex = eixoPct(N || revelado ? maxPct : 0);
    const y = p => (p / ex.fim) * PB_GH;
    // grade e números do eixo (em %)
    const grade = [];
    for (let p = 0; p <= ex.fim + 1e-9; p += ex.passo) {
      grade.push(0, y(p), -0.02, PB_GW, y(p), -0.02);
      const l = makeTextSprite(String(p) + '%', { color: '#dbe8ff', bg: 'rgba(0,0,0,0)', fontSize: 34, scale: tx * 0.78 });
      l.position.set(-0.12 - l.scale.x / 2, y(p), 0.05); l.userData.marcaEixo = p; g.add(l);
    }
    linhas(g, grade, 0x8fa8d6, 0.35);
    linhas(g, [0, 0, 0, PB_GW, 0, 0, 0, 0, 0, 0, PB_GH, 0], 0xfdf9f1, 1);
    const slot = PB_GW / k, larg = Math.min(slot * 0.62, 1.1);
    const nomeMax = slot * 0.98;
    cats.forEach((c, i) => {
      const cx = slot * (i + 0.5);
      const fav = c.fav === true;
      // cores próprias (bolinhas, partes da roleta, moeda) ficam; sem cor, os favoráveis acendem em verde
      const corBarra = c.cor && !cats.resumo ? parseInt(c.cor.slice(1), 16) : revelado && fav ? 0x3ecf8e : (c.chave === 'nao' ? 0x8fa8d6 : 0x4fc3f7);
      const h = y(freq[i] * 100);
      const b = new THREE.Mesh(geoPlano(), matBasico(corBarra));
      b.scale.set(larg, Math.max(h, 1e-4), 1); b.position.set(cx, h / 2, 0.01);
      b.userData.freq = { cat: c.rot, k: cnt[i], n: N, i }; b.visible = h > 1e-4;
      g.add(b);
      if (revelado) {
        // probabilidade: tracejado amarelo na altura de P
        const yp = y(teor[i] * 100), tr = new THREE.Group();
        tracejada(tr, cx - slot * 0.46, cx + slot * 0.46, yp, 0xffd93d);
        tr.position.z = -Z_FRENTE + 0.04; tr.userData.teorica = { cat: c.rot, p: teor[i], i };
        tr.children.forEach(m => { m.userData.teorica = { cat: c.rot, p: teor[i], i }; });
        g.add(tr);
      }
      if (N && k <= 8) {
        const p = txtAte2(fracao(100n * BigInt(cnt[i]), BigInt(N)));
        const l = makeTextSprite((p.exato ? '' : '≈ ') + p.txt + '%', { color: '#ffffff', bg: 'rgba(10,28,58,0.85)', fontSize: 32, scale: tx * 0.66 });
        if (l.scale.x > slot * 0.98) l.scale.multiplyScalar(slot * 0.98 / l.scale.x);
        l.position.set(cx, h + 0.08 + l.scale.y / 2, 0.06); l.userData.valorBarra = cnt[i];
        g.add(l);
      }
      const nm = pbTxt((revelado && fav ? '✓ ' : '') + c.rot, { color: revelado && fav ? '#06281a' : '#fdf9f1', bg: revelado && fav ? PB_COR.favor : 'rgba(0,0,0,0)', fontSize: 34, scale: tx * 0.74 }, nomeMax, 0.3);
      if (nm) { nm.position.set(cx, -0.1 - nm.scale.y / 2, 0.05); nm.userData.categoria = c.rot; g.add(nm); }
    });
    const tit = pbTxt(N ? `Frequência relativa em ${fmtBig(BigInt(N))} sorteio${N === 1 ? '' : 's'}` : 'Frequência relativa (ainda sem sorteios)', { color: '#ffd93d', bg: 'rgba(0,0,0,0)', fontSize: 36, scale: tx * 0.8 }, PB_GW + 1.2, 0.4);
    tit.position.set(PB_GW / 2, PB_GH + 0.22 + tit.scale.y / 2, 0.05); tit.userData.tituloGrafico = true; g.add(tit);
    if (revelado) {
      const leg = pbTxt('┄ amarelo: a probabilidade', { color: '#ffd93d', bg: 'rgba(0,0,0,0)', fontSize: 30, scale: tx * 0.66 }, PB_GW, 0.4);
      leg.position.set(PB_GW / 2, tit.position.y + tit.scale.y / 2 + 0.05 + leg.scale.y / 2, 0.05); g.add(leg);
    }
    return { g, ex, freq, cnt };
  }
  // ---------- fichas do espaço amostral ----------
  function textosFichas(E, revelado) {
    const st = pbSt(), out = [];
    const ficha = (t, fav, cor) => out.push({ t: (revelado && fav ? '✓ ' : '') + t, fav: revelado && fav, cor });
    if (st.obj === 'urna') E.casos.forEach((c, i) => ficha(c.rot + ' × ' + fmtBig(c.peso), !!E.marcas[i], c.cor));
    else if (st.obj === 'roleta') {
      const porNome = new Map();
      E.casos.forEach((c, i) => { const k = c.grupo; const v = porNome.get(k) || { rot: c.rot, s: 0n, fav: !!E.marcas[i], cor: c.cor }; v.s += c.peso; porNome.set(k, v); });
      porNome.forEach(v => ficha(v.rot + (E.inteiras ? ' × ' + fmtBig(v.s / ESC) : ': ' + fmtEsc(v.s)), v.fav, v.cor));
    } else if (E.casos.length <= PB_TETO_FICHAS) E.casos.forEach((c, i) => ficha(c.rot, !!E.marcas[i], null));
    else {
      const c = E.casos, n = c.length;
      out.push({ t: `${c[0].rot}, ${c[1].rot}, ${c[2].rot}, …, ${c[n - 1].rot}  (${fmtBig(BigInt(n))} ${E.unid[1]})`, fav: false, cor: null, resumo: true });
      if (revelado) out.push({ t: `✓ favoráveis: ${fmtBig(BigInt(E.nFav))}` + (E.nFav && E.nFav <= 8 ? ' (' + c.filter((x, i) => E.marcas[i]).map(x => x.rot).join(', ') + ')' : ''), fav: true, cor: null, resumo: true });
    }
    return out;
  }
  function blocoFichas(E, revelado, largura) {
    const g = new THREE.Group(), tx = escRot(), fs = 36, sc = tx * 0.78;
    const itens = textosFichas(E, revelado);
    const cab = makeTextSprite('Espaço amostral:', { color: '#ffd93d', bg: 'rgba(0,0,0,0)', fontSize: fs, scale: sc });
    const hF = cab.scale.y, gap = 0.1;
    let x = 0, yLinha = -hF / 2;
    const pos = [];
    cab.position.set(cab.scale.x / 2, yLinha, 0.05); g.add(cab); x = cab.scale.x + gap;
    itens.forEach(it => {
      let bg = PB_COR.ficha, cor = PB_COR.fichaTxt;
      if (it.cor) { bg = it.cor; cor = corClara(it.cor) ? '#0a1c3a' : '#ffffff'; if (revelado && !it.fav) { bg = 'rgba(22,58,114,0.94)'; cor = '#b9c6de'; } }
      if (it.fav) { bg = PB_COR.favor; cor = PB_COR.favorTxt; }
      const l = rotuloQueCabe(it.t, { color: cor, bg, fontSize: fs, bold: true, scale: sc }, largura, null);
      if (x > 0 && x + l.scale.x > largura) { x = 0; yLinha -= hF + gap; }
      l.position.set(x + l.scale.x / 2, yLinha, 0.05); l.userData.ficha = it.t; l.userData.fav = it.fav;
      g.add(l); pos.push(l);
      x += l.scale.x + gap;
    });
    return { g, n: pos.length };
  }
  // ---------- linhas de P embaixo de tudo ----------
  function linhasP(E, revelado) {
    const st = pbSt(), out = [];
    if (!E.P) return [{ t: 'Sem casos possíveis: não dá para calcular a probabilidade.', est: 'aviso' }];
    if (!revelado) {
      out.push({ t: `P(${E.nome}) = ?`, est: 'p' });
      out.push({ t: `casos possíveis: ${fmtBig(E.totN)}${E.totTxt ? '' : ' ' + (E.totN === 1n ? E.unid[0] : E.unid[1])} · favoráveis: ? (toque em Mostrar)`, est: 'dica' });
      return out;
    }
    out.push({ t: `P(${E.nome}) = ${E.P.linha}`, est: 'p' });
    if (E.P.certo) out.push({ t: 'Evento certo: sempre acontece (P = 1 = 100%)', est: 'favor' });
    else if (E.P.impossivel) out.push({ t: 'Evento impossível: nunca acontece (P = 0 = 0%)', est: 'aviso' });
    if (st.ev.nao && E.Pbase) out.push({ t: `P(${E.nome}) = 1 ${MENOS} P(${E.nomeBase}) = 1 ${MENOS} ${E.Pbase.simples} = ${E.P.simples}`, est: 'dica' });
    return out;
  }
  function blocoLinhasP(E, revelado, largura) {
    const g = new THREE.Group(), tx = escRot();
    let y = 0;
    linhasP(E, revelado).forEach((l, k) => {
      const est = { p: [PB_COR.pTxt, PB_COR.p, 46, 0.95], favor: [PB_COR.favorTxt, PB_COR.favor, 36, 0.8], aviso: ['#3a0a0a', 'rgba(255,180,173,0.97)', 36, 0.8], dica: ['#ffffff', PB_COR.dica, 34, 0.76] }[l.est];
      const s = rotuloQueCabe(l.t, { color: est[0], bg: est[1], fontSize: est[2], bold: true, scale: tx * est[3] }, largura, null);
      s.position.set(0, y - s.scale.y / 2, 0.1); s.userData.linhaP = k; s.userData.est = l.est; g.add(s);
      y -= s.scale.y + 0.1;
    });
    return { g };
  }
  // ---------- tabela de "dois de uma vez" ----------
  function blocoTabelaDois(E, revelado) {
    const g = new THREE.Group(), tx = escRot(), ca = E.ca, cb = E.cb, n = ca.length, m = cb.length;
    if (n > PB_TETO_LADO || m > PB_TETO_LADO) {
      const l = pbTxt(`${fmtBig(BigInt(n))} × ${fmtBig(BigInt(m))} = ${fmtBig(BigInt(n * m))} pares: a tabela desenha até ${PB_TETO_LADO} × ${PB_TETO_LADO}`, { color: '#3a2900', bg: 'rgba(255,217,61,0.97)', fontSize: 36, scale: tx * 0.8 }, 7, null);
      l.position.set(0, 0, 0.05); l.userData.avisoTabela = true; g.add(l);
      return { g, celulas: [] };
    }
    const c = Math.min(0.78, 5.4 / Math.max(n + 1, m + 1)), soma = E.numerico;
    const porPar = new Map(); E.casos.forEach((cs, i) => porPar.set(cs.ia + '|' + cs.ib, i));
    const x0 = -((m + 1) * c) / 2, y0 = ((n + 1) * c) / 2;
    const fundo = []; const celulas = [];
    const cab = (t, x, y, cor) => { const l = pbTxt(t, { color: cor || '#ffd93d', bg: 'rgba(0,0,0,0)', fontSize: 40, scale: tx * 0.9 }, c * 0.98, 0.25); if (l) { l.position.set(x, y, 0.05); l.userData.cabTabela = t; g.add(l); } };
    cab(soma ? '+' : '1º \\ 2º', x0 + c / 2, y0 - c / 2, '#dbe8ff');
    cb.forEach((b, j) => cab(b.rot, x0 + c * (j + 1.5), y0 - c / 2));
    ca.forEach((a, i) => cab(a.rot, x0 + c / 2, y0 - c * (i + 1.5)));
    ca.forEach((a, i) => cb.forEach((b, j) => {
      const cx = x0 + c * (j + 1.5), cy = y0 - c * (i + 1.5), k = porPar.get(i + '|' + j);
      const fora = k === undefined, fav = !fora && !!E.marcas[k];
      const cor = fora ? 0x2a3550 : revelado && fav ? 0x3ecf8e : 0x163a72;
      const q = new THREE.Mesh(geoPlano(), matBasico(cor)); q.scale.set(c * 0.94, c * 0.94, 1); q.position.set(cx, cy, 0); g.add(q);
      q.userData.celula = { i, j, fav, fora }; celulas.push(q);
      const t = fora ? '✕' : soma ? fmtEsc(a.v + b.v) : revelado && fav ? '✓' : '';
      if (t) { const l = pbTxt(t, { color: revelado && fav ? '#06281a' : fora ? '#7d8aa6' : '#ffffff', bg: 'rgba(0,0,0,0)', fontSize: 40, scale: tx * 0.9 }, c * 0.92, 0.25); if (l) { l.position.set(cx, cy, 0.05); l.userData.celulaTxt = t; g.add(l); } }
    }));
    for (let k = 0; k <= m + 1; k++) fundo.push(x0 + k * c, y0, 0.02, x0 + k * c, y0 - (n + 1) * c, 0.02);
    for (let k = 0; k <= n + 1; k++) fundo.push(x0, y0 - k * c, 0.02, x0 + (m + 1) * c, y0 - k * c, 0.02);
    linhas(g, fundo, 0x8fa8d6, 0.6);
    return { g, celulas };
  }
  // ---------- o objeto (o que gira e cai) ----------
  function ultimoIdx() { const u = pbSt().sort.ultimos; return u.length ? u[u.length - 1] : null; }
  function blocoObjeto(E, revelado) {
    const st = pbSt(), g = new THREE.Group(), refs = {};
    const a = st.anim, emCurso = a ? a.fila[a.k] : null;
    const ult = ultimoIdx();
    const mostra = emCurso !== null ? emCurso : ult; // durante a animação, o objeto já vai para o resultado sorteado
    const favNum = f => revelado && E.marcas[f - 1];
    if (st.obj === 'dado') {
      const d = criarDado(st.faces, mostra !== null ? mostra + 1 : null, 1, st.faces === 6 ? favNum : null);
      g.add(d.g); refs.malha = d.malha; refs.tipo = 'dado';
      if (st.faces !== 6 && a) d.g.children.filter(o => o.isSprite).forEach(o => { o.visible = false; refs.rotulo = o; });
    } else if (st.obj === 'moeda') {
      const m = criarMoeda(mostra !== null ? E.casos[mostra].rot : 'Cara', 1);
      g.add(m.g); refs.malha = m.malha; refs.tipo = 'moeda';
    } else if (st.obj === 'urna') {
      const u = criarUrna(E, revelado, ult);
      g.add(u.g); refs.tipo = 'urna'; refs.saiu = u.saiu;
      if (a) {
        const c = E.casos[emCurso];
        const b = new THREE.Mesh(geoBola(), matBola(c.cor, false)); b.userData.bolaSaindo = c.rot; g.add(b); refs.bolaSaindo = b;
        if (u.saiu) u.saiu.visible = false;
      }
    } else if (st.obj === 'roleta') {
      const r = criarRoleta(E, revelado, st.rho === null ? anguloDaParte(setoresRoleta(E.casos), 0, -1) : st.rho);
      g.add(r.g); refs.roda = r.roda; refs.sets = r.sets; refs.tipo = 'roleta';
    } else if (st.obj === 'cartoes') {
      const c = criarCartoes(E, revelado, a ? (E.casos.length > PB_TETO_FICHAS ? emCurso : null) : ult);
      g.add(c.g); refs.cartas = c.cartas; refs.tipo = 'cartoes';
      if (a) { refs.carta = c.cartas.length === 1 ? c.cartas[0] : c.cartas[emCurso]; }
    } else {
      // dois de uma vez: as duas partes, lado a lado, em cima da tabela
      const D = st.dois, par = mostra !== null ? E.casos[mostra] : null;
      const pa = criarParte(D.A, par ? par.a.rot : null, 0.62), pb = criarParte(D.B, par ? par.b.rot : null, 0.62);
      pa.g.position.set(-1.05, 0, 0); pb.g.position.set(1.05, 0, 0);
      const cima = new THREE.Group(); cima.add(pa.g); cima.add(pb.g);
      const l1 = pbTxt('1º', { color: '#ffd93d', bg: 'rgba(0,0,0,0)', fontSize: 34, scale: escRot() * 0.7 }); l1.position.set(-1.05, -1.05, 0.2); cima.add(l1);
      const l2 = pbTxt('2º', { color: '#ffd93d', bg: 'rgba(0,0,0,0)', fontSize: 34, scale: escRot() * 0.7 }); l2.position.set(1.05, -1.05, 0.2); cima.add(l2);
      if (a && D.A.tipo === 'dado' && D.A.faces !== 6) pa.g.children.filter(o => o.isSprite).forEach(o => { o.visible = false; });
      if (a && D.B.tipo === 'dado' && D.B.faces !== 6) pb.g.children.filter(o => o.isSprite).forEach(o => { o.visible = false; });
      const T = blocoTabelaDois(E, revelado);
      const ct = caixaDe(T.g), cc = caixaDe(cima);
      cima.position.y = ct.y1 + 0.35 - cc.y0;
      g.add(cima); g.add(T.g);
      refs.tipo = 'dois'; refs.partes = [{ P: D.A, malha: pa.malha }, { P: D.B, malha: pb.malha }]; refs.celulas = T.celulas;
    }
    return { g, refs };
  }
  // ---------- cena da aba ----------
  // A área livre (em px): quando muda, a aba 4 se reenquadra e escolhe de novo o arranjo.
  function chaveRegiaoPb() { const r = ultimaRegiao; return [r.W, r.H, r.x0, r.x1, r.y0, r.y1].map(v => Math.round(v)).join('|'); }
  // Lado a lado ou um embaixo do outro: o que deixa a figura maior na área livre.
  function arranjoRetrato(cO, cG, extra) {
    const r = ultimaRegiao, wl = Math.max(1, r.x1 - r.x0), hl = Math.max(1, r.y1 - r.y0);
    const wO = cO.x1 - cO.x0, hO = cO.y1 - cO.y0, wG = cG.x1 - cG.x0, hG = cG.y1 - cG.y0;
    const lado = Math.min(wl / (wO + wG + 1.2), hl / (Math.max(hO, hG) + extra));
    const pe = Math.min(wl / Math.max(wO, wG, 6.5), hl / (hO + hG + 0.5 + extra));
    return pe > lado * 1.04;
  }
  // Enquadra a figura direto na área livre (a figura da aba 4 pode ser larga ou alta; o enquadrar das
  // outras abas supõe uma área de proporção REF_ASPECTO). Só quando a caixa ou a área livre mudam.
  function enquadrarPb(caixa, chave) {
    const st = pbSt();
    if (st.chaveQuadro === chave) return;
    st.chaveQuadro = chave;
    vista.afasta3D = AFASTA_3D_PB;
    const r = ultimaRegiao, wl = Math.max(1, r.x1 - r.x0), hl = Math.max(1, r.y1 - r.y0), tan = tanMeioFov();
    const cx = (caixa.x0 + caixa.x1) / 2, cy = (caixa.y0 + caixa.y1) / 2, hw = (caixa.x1 - caixa.x0) / 2, hh = (caixa.y1 - caixa.y0) / 2;
    const dist = Math.max(hh * r.H / (tan * hl), hw * r.H / (tan * wl)) * 1.08 / fatorCamera;
    const d = DIR_3D_PB.clone().normalize();
    posicionarCamera(cx + d.x * dist, cy + d.y * dist, d.z * dist, cx, cy, 0);
  }
  function buildPb() {
    const st = pbSt(), g = new THREE.Group(), E = expPb(), revelado = st.revelado;
    refsPb = { E, regiao: chaveRegiaoPb() };
    const O = blocoObjeto(E, revelado);
    Object.assign(refsPb, O.refs);
    if (st.anim) moverObjPb(performance.now(), true);
    const G = blocoGrafico(E, revelado);
    refsPb.grafico = G;
    // arranjo: objeto e gráfico lado a lado (ou um embaixo do outro, se a área livre for alta)
    const cO = caixaDe(O.g), cG = caixaDe(G.g);
    const retrato = arranjoRetrato(cO, cG, st.obj === 'dois' ? 1.2 : 2.4);
    refsPb.retrato = retrato;
    if (!retrato) {
      O.g.position.set(-cO.x1 - 0.6, (cG.y0 + cG.y1) / 2 - (cO.y0 + cO.y1) / 2, 0);
      G.g.position.set(-cG.x0 + 0.6, 0, 0);
    } else {
      O.g.position.set(-(cO.x0 + cO.x1) / 2, cG.y1 + 0.5 - cO.y0, 0);
      G.g.position.set(-(cG.x0 + cG.x1) / 2, 0, 0);
    }
    g.add(O.g); g.add(G.g);
    // o objeto em repouso define a caixa (durante a animação ele pula e gira, mas a câmera não mexe)
    let caixa = uniao(caixaDe(G.g), caixaFixaObj(O.g, cO));
    const largura = Math.max(caixa.x1 - caixa.x0, retrato ? 6.5 : 9);
    let yBase = caixa.y0 - 0.35;
    if (st.obj !== 'dois') {
      const F = blocoFichas(E, revelado, largura);
      F.g.position.set(caixa.x0, yBase, 0); g.add(F.g);
      caixa = uniao(caixa, caixaDe(F.g)); yBase = caixa.y0 - 0.3;
    }
    const L = blocoLinhasP(E, revelado, largura);
    L.g.position.set((caixa.x0 + caixa.x1) / 2, yBase, 0); g.add(L.g);
    caixa = uniao(caixa, caixaDe(L.g));
    refsPb.caixa = caixa;
    enquadrarPb(caixa, 'pb|' + chaveCaixa(caixa) + '|' + refsPb.regiao);
    atualizarTextosPb();
    return g;
  }
  // A caixa do objeto como fica parado (a animação não muda o enquadramento).
  function caixaFixaObj(gO, c0) { return { x0: c0.x0 + gO.position.x, x1: c0.x1 + gO.position.x, y0: c0.y0 + gO.position.y, y1: c0.y1 + gO.position.y }; }

  // ---------------- Animação do sorteio (só no de 1 e, rápida, no de 10) ----------------
  const PB_DUR = { dado: 1100, moeda: 1100, urna: 1000, roleta: 2200, cartoes: 800, dois: 1100 };
  const PB_DUR10 = { dado: 230, moeda: 230, urna: 220, roleta: 320, cartoes: 200, dois: 240 };
  function saida(t) { return 1 - Math.pow(1 - t, 3); }
  function moverObjPb(agora, soPosicionar) {
    const st = pbSt(), a = st.anim;
    if (!a || !refsPb) return;
    const p = a.dur > 0 ? Math.min(1, Math.max(0, (agora - a.t0) / a.dur)) : 1, e = saida(p), falta = 1 - e;
    const gira = (malha, voltas) => { if (!malha || !malha.userData.base) return; const b = malha.userData.base; malha.rotation.set(b.x + falta * voltas[0] * Math.PI * 2, b.y + falta * voltas[1] * Math.PI * 2, b.z + falta * voltas[2] * Math.PI * 2); };
    const pula = (obj, alt) => { if (obj) obj.position.y = (obj.userData.y0 !== undefined ? obj.userData.y0 : (obj.userData.y0 = obj.position.y)) + alt * Math.abs(Math.sin(Math.PI * 2 * p)) * (1 - p); };
    const vol = a.rapido ? 1 : 3;
    if (refsPb.tipo === 'dado') { gira(refsPb.malha, [vol, vol - 1 || 1, 1]); pula(refsPb.malha, a.rapido ? 0.3 : 0.9); }
    else if (refsPb.tipo === 'moeda') { gira(refsPb.malha, [vol + 1, 0, 0]); pula(refsPb.malha, a.rapido ? 0.4 : 1.1); }
    else if (refsPb.tipo === 'urna' && refsPb.bolaSaindo) { const b = refsPb.bolaSaindo; b.position.set(0, -0.4 + (H_URNA / 2 + 1.35) * e, 0.4 * e); b.scale.setScalar(1 + 0.55 * e); }
    else if (refsPb.tipo === 'roleta' && refsPb.roda) refsPb.roda.rotation.z = a.rho0 + (a.rhos[a.k] - a.rho0) * e;
    else if (refsPb.tipo === 'cartoes' && refsPb.carta) { refsPb.carta.rotation.y = Math.PI * falta; refsPb.carta.position.z = 0.35 * e; }
    else if (refsPb.tipo === 'dois') refsPb.partes.forEach(pp => { if (pp.P.tipo === 'moeda') gira(pp.malha, [vol + 1, 0, 0]); else if (pp.P.tipo === 'dado') gira(pp.malha, [vol, 1, 1]); else if (pp.malha) pp.malha.rotation.y = Math.PI * falta; });
    if (soPosicionar) return;
    pedirRender();
    if (p >= 1) proximoDaFila(agora);
  }
  function registrarPb(i) {
    const s = pbSt().sort;
    s.n++; s.cont.set(i, (s.cont.get(i) || 0) + 1); s.ultimos.push(i); if (s.ultimos.length > 10) s.ultimos.shift();
  }
  function proximoDaFila(agora) {
    const st = pbSt(), a = st.anim;
    registrarPb(a.fila[a.k]);
    if (a.rhos) { st.rho = a.rhos[a.k] % (Math.PI * 2); a.rho0 = st.rho; }
    a.k++;
    if (a.k < a.fila.length) a.t0 = agora;
    else st.anim = null;
    rebuild();
  }
  function terminarAnimPb() {
    const st = pbSt(), a = st.anim;
    if (!a) return;
    for (let k = a.k; k < a.fila.length; k++) { registrarPb(a.fila[k]); if (a.rhos) st.rho = a.rhos[k] % (Math.PI * 2); }
    st.anim = null;
  }
  // Sorteia n vezes com rnd() (a semente dos testes): registra os resultados e anima só o de 1 e o de 10.
  function sortearPb(n) {
    const st = pbSt();
    terminarAnimPb();
    const E = expPb(), av = document.getElementById('pbSortearAviso');
    av.textContent = ''; av.classList.remove('aviso-erro');
    if (!E.tot || E.tot <= 0n || !E.casos.length) { av.textContent = '⚠ Sem casos possíveis: ponha pelo menos uma bola, parte ou cartão.'; av.classList.add('aviso-erro'); return; }
    if (st.sort.n + n > PB_TETO_SORTEIOS) { av.textContent = `⚠ Já são ${fmtBig(BigInt(st.sort.n))} sorteios: o laboratório guarda até ${fmtBig(BigInt(PB_TETO_SORTEIOS))}. Toque em “Zerar os sorteios” para recomeçar.`; av.classList.add('aviso-erro'); return; }
    const fila = [];
    for (let k = 0; k < n; k++) fila.push(sortearIndice(E.casos, E.tot, rnd()));
    let rhos = null;
    if (st.obj === 'roleta') {
      const sets = setoresRoleta(E.casos);
      let atual = st.rho === null ? anguloDaParte(sets, 0, -1) : st.rho;
      rhos = fila.map((i, k) => { const alvo = anguloDaParte(sets, i, st.sort.n + k); let r = alvo; const voltas = n === 1 ? 4 : 1; while (r < atual + voltas * Math.PI * 2) r += Math.PI * 2; atual = r; return r; });
    }
    const anima = (n === 1 || n === 10) && !movimentoReduzido();
    if (!anima) {
      fila.forEach(i => registrarPb(i));
      if (rhos) st.rho = rhos[rhos.length - 1] % (Math.PI * 2);
      rebuild();
      return;
    }
    st.anim = { fila, k: 0, t0: performance.now(), dur: n === 1 ? PB_DUR[st.obj] : PB_DUR10[st.obj], rapido: n === 10, rhos, rho0: st.rho === null ? anguloDaParte(setoresRoleta(E.casos), 0, -1) : st.rho };
    rebuild();
  }
  function zerarSorteiosPb() { const st = pbSt(); terminarAnimPb(); st.sort = { n: 0, cont: new Map(), ultimos: [] }; rebuild(); }

  // ================= Aba 4: painel =================
  function nomeObjPb(E) {
    const st = pbSt();
    if (st.obj === 'dado') return st.faces === 6 ? 'Dado comum (6 faces)' : `Dado de ${fmtBig(BigInt(st.faces))} faces`;
    if (st.obj === 'moeda') return 'Moeda';
    if (st.obj === 'urna') return `Urna com ${fmtBig(E.tot)} bola${E.tot === 1n ? '' : 's'}`;
    if (st.obj === 'roleta') return E.casos.length && E.casos.iguais ? `Roleta de ${E.casos.length} partes iguais` : E.inteiras ? `Roleta: ${E.casos.length} setores, ${fmtBig(E.tot / ESC)} partes iguais` : `Roleta de ${E.casos.length} setores`;
    if (st.obj === 'cartoes') return st.cartoes.modo === 'faixa' ? `Números de ${fmtBig(st.cartoes.a)} a ${fmtBig(st.cartoes.b)}` : `${fmtBig(BigInt(E.casos.length))} cartões`;
    const D = st.dois, nm = P => P.tipo === 'moeda' ? 'moeda' : P.tipo === 'dado' ? (P.faces === 6 ? 'dado' : `dado de ${P.faces} faces`) : `lista de ${P.itens.length} ${P.itens.length === 1 ? 'item' : 'itens'}`;
    if (mesmaLista(D.A, D.B)) return `2 sorteados de ${D.A.itens.length} ${E.semRepor ? '(sem devolver)' : '(com devolução)'}`;
    const a = nm(D.A), b = nm(D.B);
    if (a === b && D.A.tipo !== 'lista') return a === 'moeda' ? 'Duas moedas' : a === 'dado' ? 'Dois dados' : `Dois dados de ${D.A.faces} faces`;
    return `${a[0].toUpperCase() + a.slice(1)} e ${b}`;
  }
  function contaPb(E, revelado) {
    const st = pbSt(), out = [];
    const listaCasos = (filtro, max) => {
      const t = []; let n = 0;
      E.casos.forEach((c, i) => { if (filtro(i)) { n++; if (t.length < max) t.push(st.obj === 'urna' ? `${c.rot}: ${fmtBig(c.peso)}` : c.rot); } });
      return t.join(', ') + (n > max ? `, … (mais ${fmtBig(BigInt(n - max))})` : '');
    };
    const unid = n => (n === 1n ? E.unid[0] : E.unid[1]);
    if (st.obj === 'urna') out.push(`Possíveis: as ${fmtBig(E.tot)} bolas (${E.casos.map(c => `${c.rot}: ${fmtBig(c.peso)}`).join('; ')}), todas com a mesma chance.`);
    else if (st.obj === 'roleta') out.push(E.inteiras ? `Possíveis: as ${fmtBig(E.totN)} partes iguais da roleta (${E.casos.length === Number(E.totN) ? 'cada setor é uma parte' : 'cada setor tem uma ou mais partes'}).` : `A roleta tem tamanho ${fmtEsc(E.tot)}: cada cor vale o tamanho da sua parte.`);
    else if (st.obj === 'dois') out.push(`Possíveis: ${E.semRepor ? `${E.ca.length} × ${E.cb.length - 1}` : `${E.ca.length} × ${E.cb.length}`} = ${fmtBig(BigInt(E.casos.length))} resultados (1º; 2º), todos com a mesma chance${E.semRepor ? ' (sem devolver: o 2º não pode ser o mesmo do 1º)' : ''}.`);
    else out.push(`Possíveis: ${E.casos.length <= 12 ? '{' + E.casos.map(c => c.rot).join(', ') + '}' : `${E.casos[0].rot}, ${E.casos[1].rot}, …, ${E.casos[E.casos.length - 1].rot}`}: ${fmtBig(BigInt(E.casos.length))} ${unid(BigInt(E.casos.length))}, com a mesma chance.`);
    if (!revelado) { out.push(`Evento: ${E.frase}. Favoráveis: ? (a turma conta; depois, toque em Mostrar).`); return out; }
    if (st.obj === 'dois') out.push(`Evento: ${E.frase}. Favoráveis: ${fmtBig(E.favN)}` + (E.nFav && E.nFav <= 12 ? ` — ${E.casos.filter((c, i) => E.marcas[i]).map(c => c.rot).join(', ')}` : '') + '.');
    else if (st.obj === 'roleta') out.push(`Evento: ${E.frase}. Favoráveis: ${E.inteiras ? fmtBig(E.favN) + ' ' + unid(E.favN) : 'tamanho ' + fmtEsc(E.fav)}.`);
    else out.push(`Evento: ${E.frase}. Favoráveis: ${fmtBig(E.favN)}${E.nFav ? ' (' + listaCasos(i => E.marcas[i], 12) + ')' : ''}.`);
    out.push(`P = favoráveis ÷ possíveis = ${E.P.linha}`);
    if (E.P.certo) out.push('Evento certo: acontece sempre. P = 1 (100%).');
    else if (E.P.impossivel) out.push('Evento impossível: nunca acontece. P = 0 (0%).');
    if (st.ev.nao && E.Pbase) out.push(`Evento contrário: P(${E.nome}) = 1 ${MENOS} P(${E.nomeBase}) = 1 ${MENOS} ${E.Pbase.simples} = ${E.P.simples}.`);
    return out;
  }
  function textoSorteios(E, revelado) {
    const st = pbSt(), s = st.sort, out = [];
    if (!s.n) return ['Ainda sem sorteios. Sorteie 1, 10, 100 ou 1.000 vezes: a frequência relativa vai para o gráfico.'];
    let favs = 0; s.cont.forEach((v, i) => { if (E.marcas[i]) favs += v; });
    const fr = txtAte2(fracao(100n * BigInt(favs), BigInt(s.n)));
    out.push(`${fmtBig(BigInt(s.n))} sorteio${s.n === 1 ? '' : 's'}: “${E.nome}” saiu ${fmtBig(BigInt(favs))} ${favs === 1 ? 'vez' : 'vezes'}.`);
    out.push(`Frequência relativa: ${fmtBig(BigInt(favs))}/${fmtBig(BigInt(s.n))} ${fr.exato ? '=' : '≈'} ${fr.txt}%` + (revelado && E.P ? ` · probabilidade: ${E.P.pct}` : ' · probabilidade: ?'));
    out.push('Quanto mais sorteios, mais perto a frequência relativa fica da probabilidade (mas não precisa ser igual).');
    const ult = s.ultimos.slice(-10).map(i => E.casos[i] ? E.casos[i].rot : '?');
    out.push(`Últimos: ${ult.join(', ')}`);
    return out;
  }
  function textoAposta(E) {
    const st = pbSt(), A = st.aposta;
    if (!A) return '';
    const pa = pctDe(A), fa = fracTexto(A);
    if (!st.revelado || !E.P) return `A turma apostou <b>${escHtml(fa)}</b> (${escHtml((pa.exato ? '' : '≈ ') + pa.txt)}). Toque em <b>Mostrar a probabilidade</b> para conferir.`;
    if (fracIgual(A, E.P.f)) return `<div class="resposta">✓ A turma acertou: P(${escHtml(E.nome)}) = ${escHtml(E.P.simples)} (${escHtml(E.P.pct)}).</div>`;
    const dif = fracao(100n * (A.n * E.P.f.d - E.P.f.n * A.d), A.d * E.P.f.d), d = txtAte2(dif.n < 0n ? fracao(-dif.n, dif.d) : dif);
    return `A turma apostou <b>${escHtml(fa)}</b> (${escHtml((pa.exato ? '' : '≈ ') + pa.txt)}); a probabilidade é <b>${escHtml(E.P.simples)}</b> (${escHtml(E.P.pct)}). A aposta ficou ${d.exato ? '' : 'cerca de '}${escHtml(d.txt)} ponto${d.txt === '1' ? '' : 's'} percentua${d.txt === '1' ? 'l' : 'is'} ${dif.n > 0n ? 'acima' : 'abaixo'}.`;
  }
  function atualizarTextosPb() {
    const st = pbSt(), d = document, E = expPb(), rev = st.revelado && !!E.P;
    d.getElementById('pbStatObj').textContent = nomeObjPb(E);
    d.getElementById('pbStatPossiveis').textContent = E.P ? (st.obj === 'roleta' && !E.inteiras ? 'tamanho ' + fmtEsc(E.tot) : fmtBig(E.totN) + ' ' + (E.totN === 1n ? E.unid[0] : E.unid[1])) : '0';
    d.getElementById('pbStatFav').textContent = rev ? (E.favTxt ? 'tamanho ' + E.favTxt : fmtBig(E.favN)) : '?';
    d.getElementById('pbStatP').textContent = rev ? E.P.linha : '?';
    d.getElementById('pbConta').innerHTML = (E.P ? contaPb(E, rev) : ['Sem casos possíveis: ponha pelo menos uma bola, parte ou cartão.']).map(t => `<div class="linha">${escHtml(t)}</div>`).join('');
    d.getElementById('pbSorteiosBox').innerHTML = textoSorteios(E, rev).map(t => `<div class="linha">${escHtml(t)}</div>`).join('');
    const ap = d.getElementById('pbApostaBox'), ta = textoAposta(E);
    ap.classList.toggle('hidden', !ta); ap.innerHTML = ta;
    atualizarControlesPb(E);
    updateShapeNameBanner((st.titulo || nomeObjPb(E)) + ' — evento: ' + E.frase);
  }
  // Opções do evento conforme o objeto.
  function opcoesEvento(E) {
    const st = pbSt();
    if (st.obj === 'dois') {
      const out = [];
      if (E.numerico) out.push('somaIgual', 'somaMaior', 'somaMenor');
      out.push('iguais', 'par', 'algum', 'ambos');
      return out;
    }
    if (st.obj === 'dado' || (st.obj === 'cartoes' && E.numerico)) return E.casos.length <= PB_TETO_FICHAS ? PB_NUM_EV : PB_NUM_EV.filter(t => t !== 'escolha');
    return ['escolha'];
  }
  function atualizarControlesPb(E) {
    const st = pbSt(), d = document, ev = st.ev;
    d.querySelectorAll('.pb-obj-btn').forEach(b => { const a = b.dataset.obj === st.obj; b.classList.toggle('active', a); b.setAttribute('aria-pressed', a ? 'true' : 'false'); });
    const grupos = { pbDadoGrupo: 'dado', pbUrnaGrupo: 'urna', pbRoletaGrupo: 'roleta', pbCartoesGrupo: 'cartoes', pbDoisGrupo: 'dois', pbMoedaGrupo: 'moeda' };
    Object.keys(grupos).forEach(id => d.getElementById(id).classList.toggle('hidden', grupos[id] !== st.obj));
    d.getElementById('pbComoTitulo').textContent = { dado: 'Como é o dado', moeda: 'A moeda', urna: 'Bolinhas na urna', roleta: 'Partes da roleta', cartoes: 'Cartões ou números', dois: 'Dois de uma vez' }[st.obj];
    d.getElementById('pbMetaGrupo').classList.toggle('hidden', st.obj !== 'urna');
    d.querySelectorAll('.pb-face-btn').forEach(b => { const a = +b.dataset.faces === st.faces; b.classList.toggle('active', a); b.setAttribute('aria-pressed', a ? 'true' : 'false'); });
    const fi = d.getElementById('pbFacesInput');
    if (!fi.classList.contains('campo-invalido') && d.activeElement !== fi) fi.value = String(st.faces);
    // evento
    const ops = opcoesEvento(E), sel = d.getElementById('pbEvTipo');
    const h = ops.map(t => `<option value="${t}">${escHtml(PB_NOME_EV[t])}</option>`).join('');
    if (sel._opcoes !== h) { sel.innerHTML = h; sel._opcoes = h; }
    sel.value = ev.tipo;
    d.getElementById('pbEvTipoGrupo').classList.toggle('hidden', ops.length <= 1);
    const comK = PB_COM_K.includes(ev.tipo);
    d.getElementById('pbEvKGrupo').classList.toggle('hidden', !comK);
    const ki = d.getElementById('pbEvK');
    if (comK && !ki.classList.contains('campo-invalido') && d.activeElement !== ki) ki.value = ev.k === null ? '' : fmtEsc(ev.k);
    const usaX = st.obj === 'dois' && ['par', 'algum', 'ambos'].includes(ev.tipo), usaY = st.obj === 'dois' && ev.tipo === 'par';
    d.getElementById('pbEvXGrupo').classList.toggle('hidden', !usaX);
    d.getElementById('pbEvYGrupo').classList.toggle('hidden', !usaY);
    if (usaX) {
      const rots = ev.tipo === 'par' ? E.ca.map(c => c.rot) : [...new Set(E.ca.concat(E.cb).map(c => c.rot))];
      const hx = (ev.tipo === 'par' ? '<option value="">qualquer</option>' : '') + [...new Set(rots)].map(r => `<option value="${escHtml(r)}">${escHtml(r)}</option>`).join('');
      const sx = d.getElementById('pbEvX'); if (sx._opcoes !== hx) { sx.innerHTML = hx; sx._opcoes = hx; } sx.value = ev.x || '';
      d.getElementById('pbEvXRot').textContent = ev.tipo === 'par' ? '1º:' : 'Qual:';
    }
    if (usaY) {
      const hy = '<option value="">qualquer</option>' + [...new Set(E.cb.map(c => c.rot))].map(r => `<option value="${escHtml(r)}">${escHtml(r)}</option>`).join('');
      const sy = d.getElementById('pbEvY'); if (sy._opcoes !== hy) { sy.innerHTML = hy; sy._opcoes = hy; } sy.value = ev.y || '';
    }
    const esc = d.getElementById('pbEscolhas');
    if (ev.tipo === 'escolha') {
      const gr = []; const vistos = new Set();
      E.casos.forEach(c => { if (!vistos.has(c.grupo)) { vistos.add(c.grupo); gr.push([c.grupo, c.rot]); } });
      const he = gr.map(([g, r]) => `<button class="ctrl-btn pb-esc" data-g="${escHtml(g)}" aria-pressed="${ev.esc.includes(g) ? 'true' : 'false'}">${escHtml(r)}</button>`).join('');
      if (esc._opcoes !== he) { esc.innerHTML = he; esc._opcoes = he; esc.querySelectorAll('.pb-esc').forEach(b => b.addEventListener('click', () => alternarEscolha(b.dataset.g))); }
      esc.querySelectorAll('.pb-esc').forEach(b => { const a = ev.esc.includes(b.dataset.g); b.classList.toggle('active', a); b.setAttribute('aria-pressed', a ? 'true' : 'false'); });
      esc.classList.remove('hidden');
    } else { esc.classList.add('hidden'); }
    d.getElementById('pbEscolhaDica').classList.toggle('hidden', ev.tipo !== 'escolha');
    const nao = d.getElementById('pbNaoBtn'); nao.classList.toggle('active', !!ev.nao); nao.setAttribute('aria-pressed', ev.nao ? 'true' : 'false');
    d.getElementById('pbEvFrase').textContent = 'Evento: ' + E.frase;
    // apostar, mostrar, sortear
    const mb = d.getElementById('pbMostrarBtn'); mb.classList.toggle('active', st.revelado); mb.setAttribute('aria-pressed', st.revelado ? 'true' : 'false');
    d.getElementById('pbEsconderBtn').disabled = !st.revelado;
    d.getElementById('pbZerarBtn').disabled = !st.sort.n;
    const semRep = d.getElementById('pbSemReporBtn'); semRep.classList.toggle('active', !!st.dois.semRepor); semRep.setAttribute('aria-pressed', st.dois.semRepor ? 'true' : 'false');
    ['A', 'B'].forEach(q => {
      const P = st.dois[q];
      d.getElementById('pbDois' + q).value = P.tipo;
      d.getElementById('pbDoisFaces' + q + 'Grupo').classList.toggle('hidden', P.tipo !== 'dado');
      d.getElementById('pbDoisLista' + q + 'Grupo').classList.toggle('hidden', P.tipo !== 'lista');
      const fq = d.getElementById('pbDoisFaces' + q); if (!fq.classList.contains('campo-invalido') && d.activeElement !== fq) fq.value = String(P.faces);
    });
    // tirar sem devolver e meta (urna)
    if (st.obj === 'urna') {
      const ht = st.urna.map((t, i) => `<option value="${i}">${escHtml(t.nome)} (${fmtBig(t.n)})</option>`).join('');
      ['pbTirarCor', 'pbMetaCor'].forEach(id => { const s = d.getElementById(id); const v = s.value; if (s._opcoes !== ht) { s.innerHTML = ht; s._opcoes = ht; } s.value = v && +v < st.urna.length ? v : '0'; });
      d.getElementById('pbTirarInfo').textContent = st.tirada;
      d.getElementById('pbUrnaLinhaBtn').disabled = st.urnaTxt.length >= PB_TETO_TIPOS;
    }
    if (st.obj === 'roleta') d.getElementById('pbRoletaLinhaBtn').disabled = st.roletaTxt.length >= PB_TETO_SETORES;
    const sorteando = !!st.anim;
    d.querySelectorAll('.pb-sortear-btn').forEach(b => { b.setAttribute('aria-busy', sorteando ? 'true' : 'false'); });
  }

  // ---------- caixas: urna e roleta (nome e quantidade) ----------
  function validarLinhasPb(tipo, linhasTxt) {
    const erros = linhasTxt.map(() => ({ c: '', v: '' })), linhas = [], vistos = new Map();
    linhasTxt.forEach((l, i) => {
      const c = String(l.c == null ? '' : l.c).trim();
      if (!c) erros[i].c = tipo === 'urna' ? 'Digite o nome da cor (ex.: Azul).' : 'Digite o nome da parte (ex.: Verde).';
      else if ([...c].length > PB_MAX_ROT) erros[i].c = `Use um nome curto (até ${PB_MAX_ROT} letras).`;
      else if (tipo === 'urna') { const k = c.toLocaleLowerCase('pt-BR'); if (vistos.has(k)) erros[i].c = 'Cor repetida: junte as duas linhas numa só.'; else vistos.set(k, i); }
      const vt = String(l.v == null ? '' : l.v).trim();
      const r = vt === '' && tipo === 'roleta' ? { s: ESC } : validarValor(vt);
      if (r.erro) erros[i].v = tipo === 'urna' ? 'Digite quantas bolas (0, 1, 2, …).' : r.erro;
      else if (tipo === 'urna' && (r.s < 0n || !inteiroEsc(r.s))) erros[i].v = 'O número de bolas é inteiro e não negativo (0, 1, 2, …).';
      else if (tipo === 'roleta' && r.s <= 0n) erros[i].v = 'O tamanho de cada parte é maior que 0.';
      linhas.push(tipo === 'urna' ? { nome: c, n: r.s !== undefined && !r.erro ? r.s / ESC : 0n } : { nome: c, s: r.s });
    });
    let ok = erros.every(e => !e.c && !e.v);
    let geral = '';
    if (ok && tipo === 'urna' && linhas.reduce((t, l) => t + l.n, 0n) === 0n) { ok = false; geral = 'A urna precisa de pelo menos 1 bola para sortear.'; }
    return { ok, erros, linhas, geral };
  }
  function renderLinhasPb(tipo) {
    const st = pbSt(), box = document.getElementById(tipo === 'urna' ? 'pbUrna' : 'pbRoleta'), txt = tipo === 'urna' ? st.urnaTxt : st.roletaTxt;
    const so1 = txt.length <= 1;
    box.innerHTML = txt.map((l, i) => `<div class="mmm-linha"><input type="text" class="campo pb-c" autocomplete="off" data-i="${i}" value="${escHtml(l.c)}" aria-label="${tipo === 'urna' ? 'Cor' : 'Nome da parte'} da linha ${i + 1}">` +
      `<input type="text" class="campo pb-v" inputmode="decimal" autocomplete="off" data-i="${i}" value="${escHtml(l.v)}" aria-label="${tipo === 'urna' ? 'Quantas bolas' : 'Tamanho da parte'} na linha ${i + 1}">` +
      `<button class="mmm-tirar pb-tirar" data-i="${i}" aria-label="Tirar a linha ${i + 1}" title="Tirar esta linha"${so1 ? ' disabled' : ''}>×</button></div>`).join('');
    const campos = () => [Array.from(box.querySelectorAll('.pb-c')), Array.from(box.querySelectorAll('.pb-v'))];
    const aplicar = final => {
      const [cs, vs] = campos();
      cs.forEach(inp => { txt[+inp.dataset.i].c = inp.value; });
      vs.forEach(inp => { txt[+inp.dataset.i].v = inp.value; });
      aplicarLinhasPb(tipo, final, cs, vs);
    };
    campos().forEach(lista => lista.forEach(inp => { inp.addEventListener('input', () => aplicar(false)); inp.addEventListener('change', () => aplicar(true)); }));
    box.querySelectorAll('.pb-tirar').forEach(b => b.addEventListener('click', () => {
      if (txt.length <= 1) return;
      txt.splice(parseInt(b.dataset.i, 10), 1);
      renderLinhasPb(tipo); aplicarLinhasPb(tipo, true);
    }));
  }
  function aplicarLinhasPb(tipo, final, cs, vs) {
    const st = pbSt(), txt = tipo === 'urna' ? st.urnaTxt : st.roletaTxt, box = document.getElementById(tipo === 'urna' ? 'pbUrna' : 'pbRoleta');
    cs = cs || Array.from(box.querySelectorAll('.pb-c')); vs = vs || Array.from(box.querySelectorAll('.pb-v'));
    const r = validarLinhasPb(tipo, txt);
    [[cs, 'c'], [vs, 'v']].forEach(([lista, k]) => lista.forEach(inp => { const e = r.erros[+inp.dataset.i][k]; if (!e) marcar(inp, ''); else if (final) marcar(inp, e); }));
    const aviso = document.getElementById(tipo === 'urna' ? 'pbUrnaAviso' : 'pbRoletaAviso');
    mostrarAvisos(aviso, cs.concat(vs), '');
    if (r.geral && final) { aviso.textContent = '⚠ ' + r.geral; aviso.classList.add('aviso-erro'); }
    if (!r.ok) return;
    if (final) vs.forEach(inp => { const l = r.linhas[+inp.dataset.i]; inp.value = tipo === 'urna' ? fmtBig(l.n) : fmtEsc(l.s); txt[+inp.dataset.i].v = inp.value; });
    const chave = x => JSON.stringify(x.map(l => [l.nome, String(tipo === 'urna' ? l.n : l.s)]));
    const velha = tipo === 'urna' ? st.urna : st.roleta;
    if (chave(r.linhas) !== chave(velha)) {
      if (tipo === 'urna') st.urna = r.linhas; else st.roleta = r.linhas;
      // o evento escolhido acompanha a troca de nome de uma cor
      if (st.ev.tipo === 'escolha') {
        const antes = velha.map(l => l.nome), agora = r.linhas.map(l => l.nome);
        st.ev.esc = st.ev.esc.map(x => { const k = antes.indexOf(x); return k >= 0 && agora.length === antes.length ? agora[k] : x; }).filter(x => agora.includes(x));
        st.ev.esc = [...new Set(st.ev.esc)];
      }
      st.tirada = '';
      manterOuPadrao(); mudouPb(true); limparExemploPb(); rebuildNoQuadro();
    }
  }
  function novaLinhaPb(tipo) {
    const st = pbSt(), txt = tipo === 'urna' ? st.urnaTxt : st.roletaTxt, teto = tipo === 'urna' ? PB_TETO_TIPOS : PB_TETO_SETORES;
    const aviso = document.getElementById(tipo === 'urna' ? 'pbUrnaAviso' : 'pbRoletaAviso');
    if (txt.length >= teto) {
      aviso.textContent = tipo === 'urna' ? `⚠ A urna tem no máximo ${teto} cores (com mais, as bolinhas e os nomes não cabem).` : `⚠ A roleta tem no máximo ${teto} partes (com mais, cada parte fica mais fina que 15° e os nomes não cabem).`;
      aviso.classList.add('aviso-erro'); return;
    }
    const sugestoes = tipo === 'urna' ? ['Azul', 'Vermelha', 'Verde', 'Amarela', 'Branca', 'Preta', 'Laranja', 'Rosa', 'Roxa', 'Cinza'] : ['Azul', 'Verde', 'Amarela', 'Vermelha', 'Laranja', 'Rosa', 'Roxa', 'Cinza'];
    const usados = new Set(txt.map(l => String(l.c).trim().toLocaleLowerCase('pt-BR')));
    const nome = sugestoes.find(s => !usados.has(s.toLocaleLowerCase('pt-BR'))) || (tipo === 'urna' ? 'Cor ' : 'Parte ') + (txt.length + 1);
    txt.push({ c: nome, v: '1' });
    renderLinhasPb(tipo); aplicarLinhasPb(tipo, true);
  }
  function usarTextoLinhasPb(tipo) {
    const st = pbSt(), el = document.getElementById(tipo === 'urna' ? 'pbUrnaTexto' : 'pbRoletaTexto'), aviso = document.getElementById(tipo === 'urna' ? 'pbUrnaTextoAviso' : 'pbRoletaTextoAviso');
    const teto = tipo === 'urna' ? PB_TETO_TIPOS : PB_TETO_SETORES;
    const itens = lerTabelaTexto(el.value).map(it => (tipo === 'roleta' && it.ruim && !it.v ? { c: it.c, v: '1', v2: null, ruim: false } : it));
    let erro = '';
    if (!itens.length) erro = tipo === 'urna' ? 'Escreva as cores e as quantidades, ex.: Azul: 3; Vermelha: 5' : 'Escreva as partes, ex.: Azul; Verde; Azul (partes iguais) ou Azul: 4; Verde: 2';
    else if (itens.length > teto) erro = tipo === 'urna' ? `No máximo ${teto} cores.` : `No máximo ${teto} partes.`;
    else if (itens.some(it => it.ruim || it.v2 !== null)) erro = tipo === 'urna' ? 'Use “cor: quantidade”, separados por ponto e vírgula (ex.: Azul: 3; Vermelha: 5).' : 'Use “nome” ou “nome: tamanho”, separados por ponto e vírgula (ex.: Azul: 4; Verde: 2).';
    let r = null;
    if (!erro) { r = validarLinhasPb(tipo, itens.map(it => ({ c: it.c, v: it.v }))); if (!r.ok) erro = r.geral || [...new Set([].concat(...r.erros.map(e => [e.c, e.v])).filter(Boolean))].join(' '); }
    marcar(el, erro); aviso.textContent = erro ? '⚠ ' + erro : ''; aviso.classList.toggle('aviso-erro', !!erro);
    if (erro) return;
    const txt = itens.map(it => ({ c: it.c, v: it.v }));
    if (tipo === 'urna') st.urnaTxt = txt; else st.roletaTxt = txt;
    renderLinhasPb(tipo); aplicarLinhasPb(tipo, true); rebuild();
  }
  function partesIguais() { const st = pbSt(); st.roletaTxt.forEach(l => { l.v = '1'; }); renderLinhasPb('roleta'); aplicarLinhasPb('roleta', true); rebuild(); }
  function tirarSemDevolver() {
    const st = pbSt(), i = +document.getElementById('pbTirarCor').value || 0, t = st.urna[i];
    if (!t || t.n <= 0n) { st.tirada = '⚠ Não há bola dessa cor para tirar.'; atualizarTextosPb(); return; }
    st.urnaTxt[i].v = fmtBig(t.n - 1n);
    renderLinhasPb('urna'); aplicarLinhasPb('urna', true);
    st.tirada = `Tirei 1 bola ${t.nome} e não devolvi: ficam ${fmtBig(pbSt().urna.reduce((s, x) => s + x.n, 0n))} bolas na urna.`;
    rebuild();
  }
  // ---------- dado, cartões, dois de uma vez ----------
  function lerFaces(txt, max) {
    const r = validarValor(txt);
    if (r.erro) return { erro: 'Digite o número de faces (ex.: 6, 12 ou 20).' };
    if (!inteiroEsc(r.s)) return { erro: 'O número de faces é inteiro (ex.: 6, 12 ou 20).' };
    const n = r.s / ESC;
    if (n < 4n) return { erro: 'Um dado tem pelo menos 4 faces (o sólido com menos faces é o tetraedro). Com 2 resultados, use a moeda; com 3, a roleta de 3 partes iguais.' };
    if (n > BigInt(max)) return { erro: `Use até ${fmtBig(BigInt(max))} faces (com mais, as contas ficariam lentas no celular).` };
    return { n: Number(n) };
  }
  function definirFaces(txt) {
    const st = pbSt(), inp = document.getElementById('pbFacesInput'), r = lerFaces(txt, PB_TETO_CASOS);
    marcarCampo(inp, document.getElementById('pbFacesAviso'), r.erro || '', r.n && ![4, 6, 8, 12, 20].includes(r.n) ? `Com ${fmtBig(BigInt(r.n))} faces o desenho é só uma ilustração (os sólidos de faces iguais são os de 4, 6, 8, 12 e 20 faces); as contas valem para os ${fmtBig(BigInt(r.n))} resultados.` : '');
    if (r.erro) return;
    if (r.n !== st.faces || st.obj !== 'dado') { st.obj = 'dado'; st.faces = r.n; manterOuPadrao(); mudouPb(true); limparExemploPb(); }
    rebuild();
  }
  function usarFaixa() {
    const st = pbSt(), ia = document.getElementById('pbDeInput'), ib = document.getElementById('pbAteInput'), aviso = document.getElementById('pbFaixaAviso');
    const ra = validarValor(ia.value), rb = validarValor(ib.value);
    let erro = '';
    if (ra.erro || rb.erro) erro = 'Digite o primeiro e o último número (ex.: de 1 a 20).';
    else if (!inteiroEsc(ra.s) || !inteiroEsc(rb.s)) erro = 'Use números inteiros nos cartões (ex.: de 1 a 20).';
    else {
      const a = ra.s / ESC, b = rb.s / ESC;
      if (a < -PB_MAX_NUM || b > PB_MAX_NUM || a > PB_MAX_NUM || b < -PB_MAX_NUM) erro = `Use números de ${MENOS}1.000.000 a 1.000.000.`;
      else if (a > b) erro = `O primeiro número tem de ser menor ou igual ao último (de ${fmtBig(b)} a ${fmtBig(a)}?).`;
      else if (b - a + 1n > BigInt(PB_TETO_CASOS)) erro = `De ${fmtBig(a)} a ${fmtBig(b)} são ${fmtBig(b - a + 1n)} números: o laboratório conta até ${fmtBig(BigInt(PB_TETO_CASOS))} (com mais, as contas ficariam lentas no celular).`;
      if (!erro) {
        [ia, ib].forEach(x => marcar(x, '')); aviso.textContent = ''; aviso.classList.remove('aviso-erro');
        st.obj = 'cartoes'; st.cartoes = { modo: 'faixa', a, b, itens: [] }; manterOuPadrao(); mudouPb(true); limparExemploPb(); rebuild();
        return;
      }
    }
    [ia, ib].forEach(x => marcar(x, erro)); aviso.textContent = '⚠ ' + erro; aviso.classList.add('aviso-erro');
  }
  function usarCartoes() {
    const st = pbSt(), el = document.getElementById('pbCartoesTexto'), aviso = document.getElementById('pbCartoesAviso');
    const r = lerCartoes(el.value);
    let erro = '';
    if (r.ruins.length) erro = `Não entendi “${r.ruins[0].slice(0, 16)}”: cada cartão tem até ${PB_MAX_ROT} letras ou um número (ex.: 2; 4; 6 ou P I P O C A).`;
    else if (r.itens.length < 2) erro = 'Escreva pelo menos 2 cartões, separados por espaço ou ponto e vírgula (ex.: 2; 4; 6 ou P I P O C A).';
    else if (r.itens.length > PB_TETO_CARTOES) erro = `Escreva até ${PB_TETO_CARTOES} cartões (para mais números, use “de … a …”).`;
    marcar(el, erro); aviso.textContent = erro ? '⚠ ' + erro : ''; aviso.classList.toggle('aviso-erro', !!erro);
    if (erro) return;
    st.obj = 'cartoes'; st.cartoes = { modo: 'lista', a: 0n, b: 0n, itens: r.itens }; manterOuPadrao(); mudouPb(true); limparExemploPb(); rebuild();
  }
  function definirParteDois(q, campo, valor) {
    const st = pbSt(), P = st.dois[q], aviso = document.getElementById('pbDoisAviso');
    const antes = { tipo: P.tipo, faces: P.faces, itens: P.itens, txt: P.txt };
    let erro = '';
    if (campo === 'tipo') { P.tipo = valor; if (valor === 'lista' && !P.itens.length) { P.itens = lerCartoes('A; B; C').itens; P.txt = 'A; B; C'; document.getElementById('pbDoisLista' + q).value = P.txt; } }
    else if (campo === 'faces') {
      const r = lerFaces(valor, 1000);
      marcar(document.getElementById('pbDoisFaces' + q), r.erro || '');
      if (r.erro) erro = r.erro; else P.faces = r.n;
    } else if (campo === 'lista') {
      const r = lerCartoes(valor), inp = document.getElementById('pbDoisLista' + q);
      if (r.ruins.length) erro = `Não entendi “${r.ruins[0].slice(0, 16)}”: cada item tem até ${PB_MAX_ROT} letras (ex.: Cajá; Goiaba; Maracujá).`;
      else if (r.itens.length < 1) erro = 'Escreva pelo menos 1 item (ex.: Pastel; Tapioca).';
      else if (r.itens.length > PB_TETO_LADO) erro = `Use até ${PB_TETO_LADO} itens em cada lista (a tabela desenha até ${PB_TETO_LADO} × ${PB_TETO_LADO}).`;
      marcar(inp, erro);
      if (!erro) { P.itens = r.itens; P.txt = valor; }
    }
    const tot = partes2(st.dois.A).length * partes2(st.dois.B).length;
    if (!erro && tot > PB_TETO_CASOS) {
      erro = `São ${fmtBig(BigInt(tot))} pares: o laboratório conta até ${fmtBig(BigInt(PB_TETO_CASOS))} (com mais, as contas ficariam lentas no celular).`;
      Object.assign(P, antes); // o experimento fica como estava
      if (campo === 'faces') marcar(document.getElementById('pbDoisFaces' + q), erro);
      if (campo === 'tipo') document.getElementById('pbDois' + q).value = P.tipo;
    }
    const bloqueia = !!erro; // valor que não serve: nada muda
    if (!erro && st.dois.semRepor && !mesmaLista(st.dois.A, st.dois.B)) erro = '“Sem devolver” só vale quando o 1º e o 2º saem da mesma urna: use a mesma lista nos dois.';
    aviso.textContent = erro ? '⚠ ' + erro : ''; aviso.classList.toggle('aviso-erro', bloqueia);
    if (bloqueia) return;
    st.obj = 'dois'; manterOuPadrao(); mudouPb(true); limparExemploPb(); rebuild();
  }
  function alternarSemRepor() { const st = pbSt(); st.dois.semRepor = !st.dois.semRepor; definirParteDois('A', 'nada'); }
  // ---------- evento ----------
  function escolherEvento(tipo) {
    const st = pbSt(), E = expPb(), ev = st.ev;
    if (!opcoesEvento(E).includes(tipo)) return;
    ev.tipo = tipo;
    if (PB_COM_K.includes(tipo) && ev.k === null) ev.k = tipo.startsWith('soma') ? (E.numerico ? E.ca[0].v + E.cb[E.cb.length - 1].v : null) : (tipo === 'multiplo' || tipo === 'divisor' ? 3n * ESC : E.casos[Math.min(E.casos.length - 1, 2)].v);
    if (tipo === 'escolha' && !ev.esc.length) ev.esc = E.casos.length ? [E.casos[0].grupo] : [];
    if (st.obj === 'dois' && ['algum', 'ambos'].includes(tipo) && !ev.x) ev.x = E.ca[0].rot;
    if (st.obj === 'dois' && tipo === 'par' && ev.x === null && ev.y === null) { ev.x = E.ca[0].rot; ev.y = E.cb[0].rot; }
    marcar(document.getElementById('pbEvK'), ''); document.getElementById('pbEvAviso').textContent = '';
    mudouPb(false); limparExemploPb(); rebuild();
  }
  function definirK(txt) {
    const st = pbSt(), inp = document.getElementById('pbEvK'), av = document.getElementById('pbEvAviso');
    const r = validarValor(txt);
    let erro = r.erro ? 'Digite o número do evento (ex.: 4).' : '';
    if (!erro && (st.ev.tipo === 'multiplo' || st.ev.tipo === 'divisor') && (!inteiroEsc(r.s) || r.s === 0n)) erro = st.ev.tipo === 'multiplo' ? 'Múltiplo de um número inteiro diferente de 0 (ex.: múltiplo de 3).' : 'Divisor de um número inteiro diferente de 0 (ex.: divisor de 12).';
    marcarCampo(inp, av, erro, '');
    if (erro) return;
    st.ev.k = r.s; mudouPb(false); limparExemploPb(); rebuild();
  }
  function alternarEscolha(gr) {
    const ev = pbSt().ev;
    ev.esc = ev.esc.includes(gr) ? ev.esc.filter(x => x !== gr) : ev.esc.concat([gr]);
    mudouPb(false); limparExemploPb(); rebuild();
  }
  function definirXY(qual, v) { const ev = pbSt().ev; ev[qual] = v || null; mudouPb(false); limparExemploPb(); rebuild(); }
  function alternarNao() { const ev = pbSt().ev; ev.nao = !ev.nao; mudouPb(false); rebuild(); }
  // ---------- apostar, mostrar ----------
  function apostarPb() {
    const st = pbSt(), inp = document.getElementById('pbApostaInput'), av = document.getElementById('pbApostaAviso');
    const r = lerAposta(inp.value);
    marcarCampo(inp, av, r.erro || '', r.erro ? '' : 'Aposta guardada. A probabilidade fica escondida até “Mostrar”.');
    if (r.erro) return;
    st.aposta = r.f; st.revelado = false; rebuild();
  }
  function mostrarPb() { pbSt().revelado = true; rebuild(); }
  function esconderPb() { const st = pbSt(); st.revelado = false; rebuild(); }
  // ---------- quantas bolas para chegar a uma probabilidade ----------
  function calcularMetaPb() {
    const st = pbSt(), inp = document.getElementById('pbMetaInput'), av = document.getElementById('pbMetaAviso'), btn = document.getElementById('pbMetaUsarBtn');
    const i = +document.getElementById('pbMetaCor').value || 0, t = st.urna[i];
    const r = lerAposta(inp.value);
    st.meta = null; btn.classList.add('hidden');
    if (r.erro || !t) { marcarCampo(inp, av, r.erro ? r.erro.replace('Digite a aposta', 'Digite a probabilidade desejada') : 'Escolha a cor.', ''); return; }
    marcar(inp, '');
    const tot = st.urna.reduce((s, x) => s + x.n, 0n), m = bolasParaMeta(t.n, tot, r.f), alvo = fracTexto(r.f);
    let txt;
    if (m.nunca) txt = r.f.n === r.f.d ? `P(${t.nome}) = 1 só se a urna tiver apenas bolas ${t.nome}: tire as outras cores.` : `Não dá para chegar a ${alvo} só acrescentando ou tirando bolas ${t.nome}.`;
    else if (m.naoExato) {
      const desc = k => { const f = fracao(t.n + k, tot + k); return `${k >= 0n ? 'com ' + fmtBig(k) + ' a mais' : 'com ' + fmtBig(-k) + ' a menos'}: ${fmtBig(t.n + k)}/${fmtBig(tot + k)} ${(() => { const p = pctDe(f); return (p.exato ? '= ' : '≈ ') + p.txt; })()}`; };
      txt = `Com bolas inteiras, não dá exatamente ${alvo}: ${desc(m.k1)}; ${desc(m.k2)}.`;
    } else if (m.k === 0n) txt = `Já está: ${fmtBig(t.n)}/${fmtBig(tot)} = ${alvo}.`;
    else {
      const k = m.k, f2 = fracao(t.n + k, tot + k);
      txt = `${k > 0n ? 'Acrescentar ' + fmtBig(k) : 'Tirar ' + fmtBig(-k)} bola${k === 1n || k === -1n ? '' : 's'} ${t.nome}: fica ${fmtBig(t.n + k)}/${fmtBig(tot + k)} = ${fracTexto(f2)}.`;
      st.meta = { i, k }; btn.classList.remove('hidden'); btn.textContent = k > 0n ? `+ Pôr ${fmtBig(k)} bola${k === 1n ? '' : 's'} ${t.nome} na urna` : `− Tirar ${fmtBig(-k)} bola${k === -1n ? '' : 's'} ${t.nome} da urna`;
    }
    av.textContent = txt; av.classList.toggle('aviso-erro', !!m.nunca);
  }
  function usarMetaPb() {
    const st = pbSt(), m = st.meta;
    if (!m) return;
    const t = st.urna[m.i]; st.urnaTxt[m.i].v = fmtBig(t.n + m.k);
    renderLinhasPb('urna'); aplicarLinhasPb('urna', true);
    if (st.ev.tipo !== 'escolha' || st.ev.esc.join() !== st.urna[m.i].nome) { st.ev = { tipo: 'escolha', k: null, x: null, y: null, esc: [st.urna[m.i].nome], nao: false }; mudouPb(false); }
    st.meta = null; document.getElementById('pbMetaUsarBtn').classList.add('hidden');
    rebuild();
  }
  // ---------- trocar de objeto, exemplos ----------
  function limparExemploPb() { document.getElementById('pbExemplo').value = ''; }
  function escolherObjeto(obj) {
    const st = pbSt();
    if (!PB_OBJS.includes(obj)) return;
    if (st.obj !== obj) {
      // urna e roleta que ainda não foram montadas começam com um exemplo simples
      if (obj === 'urna' && !st.urna.length) { st.urnaTxt = textoLinhas(PB_URNA_PADRAO); st.urna = PB_URNA_PADRAO.map(([c, v]) => ({ nome: c, n: BigInt(v) })); renderLinhasPb('urna'); }
      if (obj === 'roleta' && !st.roleta.length) { st.roletaTxt = textoLinhas(PB_ROLETA_PADRAO); st.roleta = PB_ROLETA_PADRAO.map(([c, v]) => ({ nome: c, s: escalaDeNumero(v) })); renderLinhasPb('roleta'); }
      st.obj = obj; st.ev = eventoPadrao(st); st.titulo = ''; document.getElementById('pbTitulo').value = ''; mudouPb(true); limparExemploPb();
    }
    rebuild();
  }
  const PB_URNA_PADRAO = [['Azul', 4], ['Vermelha', 6]], PB_ROLETA_PADRAO = [['Azul', 1], ['Verde', 1], ['Amarela', 1], ['Vermelha', 1]];
  function textoLinhas(linhas) { return linhas.map(([c, v]) => ({ c, v: fmtEsc(escalaDeNumero(v)) })); }
  function carregarPb(cfg) {
    const st = pbSt(), d = document;
    terminarAnimPb();
    st.obj = cfg.obj;
    if (cfg.faces) st.faces = cfg.faces;
    if (cfg.urna) { st.urnaTxt = textoLinhas(cfg.urna); st.urna = cfg.urna.map(([c, v]) => ({ nome: c, n: BigInt(v) })); }
    if (cfg.roleta) { st.roletaTxt = textoLinhas(cfg.roleta); st.roleta = cfg.roleta.map(([c, v]) => ({ nome: c, s: escalaDeNumero(v) })); }
    if (cfg.faixa) st.cartoes = { modo: 'faixa', a: BigInt(cfg.faixa[0]), b: BigInt(cfg.faixa[1]), itens: [] };
    if (cfg.lista) st.cartoes = { modo: 'lista', a: 0n, b: 0n, itens: lerCartoes(cfg.lista).itens };
    if (cfg.obj === 'dois') {
      const parte = p => ({ tipo: p.tipo, faces: p.faces || 6, itens: p.lista ? lerCartoes(p.lista).itens : [], txt: p.lista || '' });
      st.dois = { A: parte(cfg.A), B: parte(cfg.B), semRepor: !!cfg.semRepor };
      ['A', 'B'].forEach(q => { d.getElementById('pbDoisLista' + q).value = st.dois[q].txt; });
    }
    const e = cfg.ev || {};
    st.ev = eventoPadrao(st);
    if (e.tipo) st.ev.tipo = e.tipo;
    st.ev.k = e.k !== undefined ? escalaDeNumero(e.k) : (PB_COM_K.includes(st.ev.tipo) ? st.ev.k : null);
    if (e.esc) st.ev.esc = e.esc.slice();
    if (e.x !== undefined) st.ev.x = e.x;
    if (e.y !== undefined) st.ev.y = e.y;
    st.ev.nao = !!e.nao;
    st.titulo = cfg.titulo || ''; d.getElementById('pbTitulo').value = st.titulo;
    st.revelado = !!cfg.revelado; st.aposta = null; st.tirada = ''; st.meta = null;
    d.getElementById('pbApostaInput').value = ''; d.getElementById('pbMetaUsarBtn').classList.add('hidden');
    ['pbApostaInput', 'pbEvK', 'pbFacesInput', 'pbDeInput', 'pbAteInput', 'pbCartoesTexto', 'pbUrnaTexto', 'pbRoletaTexto', 'pbMetaInput', 'pbDoisFacesA', 'pbDoisFacesB', 'pbDoisListaA', 'pbDoisListaB'].forEach(id => marcar(d.getElementById(id), ''));
    ['pbApostaAviso', 'pbEvAviso', 'pbFacesAviso', 'pbFaixaAviso', 'pbCartoesAviso', 'pbUrnaAviso', 'pbRoletaAviso', 'pbUrnaTextoAviso', 'pbRoletaTextoAviso', 'pbMetaAviso', 'pbDoisAviso', 'pbSortearAviso'].forEach(id => { const a = d.getElementById(id); a.textContent = ''; a.classList.remove('aviso-erro'); });
    if (st.cartoes.modo === 'faixa') { d.getElementById('pbDeInput').value = fmtBig(st.cartoes.a); d.getElementById('pbAteInput').value = fmtBig(st.cartoes.b); }
    else d.getElementById('pbCartoesTexto').value = st.cartoes.itens.map(i => i.rot).join(' ');
    mudouPb(true);
    renderLinhasPb('urna'); renderLinhasPb('roleta');
    rebuild();
  }
  function carregarExemploPb(chave) {
    const ex = EXEMPLOS_PB[chave];
    if (!ex) return;
    carregarPb(ex);
    document.getElementById('pbExemplo').value = chave;
  }
  function sortearUrnaPb() {
    const st = pbSt(), k = 2 + Math.floor(rnd() * 3), cores = ['Azul', 'Vermelha', 'Verde', 'Amarela', 'Branca'];
    st.urnaTxt = cores.slice(0, k).map(c => ({ c, v: String(1 + Math.floor(rnd() * 9)) }));
    renderLinhasPb('urna'); aplicarLinhasPb('urna', true); rebuild();
  }
  // ---------- modo aula ----------
  function aulaPb(cfg) { carregarPb(Object.assign({ revelado: false }, cfg)); limparExemploPb(); }
  function aulaMostrarPb(op) {
    const st = pbSt();
    op = op || {};
    if (op.ev) { Object.assign(st.ev, op.ev); if (op.ev.k !== undefined) st.ev.k = escalaDeNumero(op.ev.k); mudouPb(false); }
    if (op.sortear) { terminarAnimPb(); for (let k = 0; k < op.sortear; k++) registrarPb(sortearIndice(expPb().casos, expPb().tot, rnd())); }
    st.revelado = true;
    rebuild();
  }

  // ---------- ligações dos controles da aba 4 ----------
  {
    const d = document, on = (id, ev, f) => d.getElementById(id).addEventListener(ev, f);
    d.querySelectorAll('.pb-obj-btn').forEach(b => b.addEventListener('click', () => escolherObjeto(b.dataset.obj)));
    on('pbExemplo', 'change', () => carregarExemploPb(d.getElementById('pbExemplo').value));
    on('pbTitulo', 'input', () => { pbSt().titulo = d.getElementById('pbTitulo').value.trim().slice(0, 60); atualizarTextosPb(); });
    d.querySelectorAll('.pb-face-btn').forEach(b => b.addEventListener('click', () => { d.getElementById('pbFacesInput').value = b.dataset.faces; definirFaces(b.dataset.faces); }));
    on('pbFacesInput', 'change', () => definirFaces(d.getElementById('pbFacesInput').value));
    on('pbUrnaLinhaBtn', 'click', () => novaLinhaPb('urna'));
    on('pbUrnaSortearBtn', 'click', sortearUrnaPb);
    on('pbUrnaTextoBtn', 'click', () => usarTextoLinhasPb('urna'));
    on('pbTirarBtn', 'click', tirarSemDevolver);
    on('pbRoletaLinhaBtn', 'click', () => novaLinhaPb('roleta'));
    on('pbRoletaIguaisBtn', 'click', partesIguais);
    on('pbRoletaTextoBtn', 'click', () => usarTextoLinhasPb('roleta'));
    on('pbFaixaBtn', 'click', usarFaixa);
    on('pbCartoesBtn', 'click', usarCartoes);
    ['A', 'B'].forEach(q => {
      on('pbDois' + q, 'change', () => definirParteDois(q, 'tipo', d.getElementById('pbDois' + q).value));
      on('pbDoisFaces' + q, 'change', () => definirParteDois(q, 'faces', d.getElementById('pbDoisFaces' + q).value));
      on('pbDoisLista' + q, 'change', () => definirParteDois(q, 'lista', d.getElementById('pbDoisLista' + q).value));
    });
    on('pbSemReporBtn', 'click', alternarSemRepor);
    on('pbEvTipo', 'change', () => escolherEvento(d.getElementById('pbEvTipo').value));
    on('pbEvK', 'change', () => definirK(d.getElementById('pbEvK').value));
    on('pbEvK', 'keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); definirK(d.getElementById('pbEvK').value); } });
    on('pbEvX', 'change', () => definirXY('x', d.getElementById('pbEvX').value));
    on('pbEvY', 'change', () => definirXY('y', d.getElementById('pbEvY').value));
    on('pbNaoBtn', 'click', alternarNao);
    on('pbApostarBtn', 'click', apostarPb);
    on('pbApostaInput', 'keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); apostarPb(); } });
    on('pbMostrarBtn', 'click', mostrarPb);
    on('pbEsconderBtn', 'click', esconderPb);
    d.querySelectorAll('.pb-sortear-btn').forEach(b => b.addEventListener('click', () => sortearPb(+b.dataset.n)));
    on('pbZerarBtn', 'click', zerarSorteiosPb);
    on('pbMetaBtn', 'click', calcularMetaPb);
    on('pbMetaUsarBtn', 'click', usarMetaPb);
  }

  function rebuild() {
    rebuildPendente = false;
    scene.remove(planeGroup);
    liberar(planeGroup);
    limparCacheRotulosSeGrande();
    planeGroup = new THREE.Group();
    planeGroup.add(state.tab === 'tg' ? buildTg() : state.tab === 'lg' ? buildLg() : state.tab === 'pb' ? buildPb() : buildMmm());
    scene.add(planeGroup);
    pedirRender();
  }

  // ================= Abas, endereço #aba= e Praticar =================
  const SUBTITULOS = { mmm: 'Média, moda e mediana — nivele as barras, ponha em ordem e ache o que mais se repete',
    tg: 'Tabela ↔ Gráfico — a mesma tabela em colunas, barras, linhas, setores e pictograma',
    lg: 'Ler gráficos e tabelas — linha-guia, diferença, total, porcentagem, maior e menor, subiu ou caiu',
    pb: 'Probabilidade — casos favoráveis ÷ casos possíveis, com dado, moeda, urna, roleta e sorteios' };
  const DICAS = { mmm: 'Mude os valores no painel · toque em Nivelar (média), Ordenar (mediana) ou Moda',
    tg: 'Mude a tabela no painel · escolha o tipo de gráfico · 🧩 Qual gráfico é este?',
    lg: 'Escolha uma ferramenta de leitura · toque nas colunas, pontos ou células · 🎲 Pergunta de leitura',
    pb: 'Escolha o objeto e o evento · a turma aposta · Mostrar · Sortear 1, 10, 100 ou 1.000' };
  const ROTULO_CENA = { mmm: 'Gráfico de colunas dos dados. As medidas aparecem no painel de resultados.',
    tg: 'Gráfico feito com a tabela do painel. A tabela, as porcentagens e as contas aparecem no painel de resultados.',
    lg: 'Tabela ou gráfico feito com a tabela do painel. A leitura de cada ferramenta aparece embaixo da figura; as contas, no painel de resultados.',
    pb: 'Objeto do sorteio (dado, moeda, urna, roleta ou cartões), o espaço amostral, a probabilidade e o gráfico da frequência relativa dos sorteios. As contas aparecem no painel de resultados.' };
  const DICA_VISTA = {
    '2d': ' · arraste o vazio para deslizar · pinça ou roda do mouse para zoom' + (Lab.toque ? '' : ' · V: ver em 3D'),
    '3d': ' · arraste o vazio para girar a câmera · pinça ou roda do mouse para zoom' + (Lab.toque ? '' : ' · V: ver em 2D'),
  };
  function atualizarDica() {
    const dica = DICAS[state.tab] + (DICA_VISTA[vista.anim ? vista.anim.para : vista.modo] || '');
    document.getElementById('hintText').innerHTML = '<span class="dot"></span> ' + dica;
    document.getElementById('hintGaveta').textContent = dica;
  }
  const NOMES_ABA = { mmm: 'Média, moda e mediana', tg: 'Tabela ↔ Gráfico', lg: 'Ler gráficos e tabelas', pb: 'Probabilidade' };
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
  const PRATICAR = { mmm: ['9P1'], tg: ['9P2'], lg: ['9P3'], pb: ['9P4'] };
  const TITULOS_LISTA = { '9P1': 'Média, moda e mediana', '9P2': 'Tabelas e gráficos', '9P3': 'Problemas com tabelas e gráficos', '9P4': 'Probabilidade' };
  const QUESTOES_POR_LISTA = 25;
  document.querySelectorAll('.praticar').forEach(bloco => {
    const lista = PRATICAR[bloco.dataset.praticar] || [];
    bloco.innerHTML = '<div class="group-title"><span class="num">✎</span> Praticar</div>' +
      lista.map(d => `<a class="ctrl-btn pratica-btn" data-descritor="${d}" href="${Lab.urlLista(d)}">` +
        `<b>${d}</b> · ${TITULOS_LISTA[d]} — ${QUESTOES_POR_LISTA} questões</a>`).join('');
  });
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      terminarAnimacao(); terminarAnimTg(); terminarAnimPb();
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
      controlsToggle.textContent = ctrlFechado ? '▴ Mostrar controles' : textoRecolherCel(); // Fase 7c: "▾ Recolher" com o "ⓘ" ao lado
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
  // Fase 6c: no celular, abrir os Resultados recolhe a gaveta (e abrir a gaveta fecha os Resultados): com os
  // dois abertos não sobrava faixa para a figura e o cartão cobria a cena.
  controlsToggle.addEventListener('click', () => {
    const abrir = controlsPanel.classList.contains('panel-collapsed');
    if (abrir && telaEstreita.matches && !statsPanel.classList.contains('panel-collapsed')) setStatsCollapsed(true);
    setControlsCollapsed(!abrir);
  });
  statsToggle.addEventListener('click', () => {
    const abrir = statsPanel.classList.contains('panel-collapsed');
    if (abrir && telaEstreita.matches && !controlsPanel.classList.contains('panel-collapsed')) setControlsCollapsed(true);
    setStatsCollapsed(!abrir);
  });
  // Fase 7c: o "ⓘ" do letreiro recolhido recolhe a gaveta (a cena cresce e o letreiro volta inteiro).
  document.getElementById('letreiroMini').addEventListener('click', () => {
    setControlsCollapsed(true);
    if (controlsToggle.focus) controlsToggle.focus(); // o "ⓘ" sumiu: o foco vai para "▴ Mostrar controles", na mesma faixa
  });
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
    if (conferirApertoLetreiro()) conferirFaixas(); // Fase 7c: aberta, a barra da caneta empurra "Ver em 3D" 58 px para cima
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
    moverObjPb(performance.now()); // sorteio de 1 (e de 10): o dado rola, a moeda gira, a roleta roda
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
    'probabilidade': [
      { id: 'pb-primo-dado',
        pergunta: 'Um dado comum vai ser lançado. Qual é a probabilidade de sair um <b>número primo</b>?',
        alternativas: ['1/6', '2/3', '1/2', '1/3'],
        correta: 2,
        preparar() { aulaPb({ titulo: 'Dado comum', obj: 'dado', faces: 6, ev: { tipo: 'primo' } }); },
        fazer() { aulaMostrarPb(); return 'Mostrei a probabilidade: os números primos acendem em verde no espaço amostral.'; },
        resposta: '1/2: são 3 primos (2, 3 e 5) em 6 faces, e 3/6 = 1/2.',
        porque: 'O 1 não é primo: um número primo tem exatamente dois divisores, e o 1 só tem um.' },
      { id: 'pb-urna-padroeiro',
        pergunta: 'Na festa do padroeiro, em Coreaú, a urna do bingo tem <b>4 bolinhas verdes, 6 amarelas e 10 brancas</b>. Tirando uma sem olhar, qual é a chance de sair <b>amarela</b>?',
        alternativas: ['30%', '6%', '≈ 33,3%', '60%'],
        correta: 0,
        preparar() { aulaPb({ titulo: 'Urna do bingo da festa do padroeiro', obj: 'urna', urna: [['Verde', 4], ['Amarela', 6], ['Branca', 10]], ev: { tipo: 'escolha', esc: ['Amarela'] } }); },
        fazer() { aulaMostrarPb(); return 'Mostrei a probabilidade: as bolinhas amarelas ficam acesas e as outras apagam.'; },
        resposta: '30%: 6 amarelas em 20 bolinhas, e 6/20 = 3/10 = 0,3.',
        porque: 'Os casos possíveis são as 4 + 6 + 10 = 20 bolinhas, e não as 3 cores: cada bolinha tem a mesma chance.' },
      { id: 'pb-soma-10',
        pergunta: 'Dois dados comuns são lançados juntos. Qual é a probabilidade de a <b>soma ser 10</b>?',
        alternativas: ['1/11', '1/18', '10/36', '1/12'],
        correta: 3,
        preparar() { aulaPb({ titulo: 'Dois dados', obj: 'dois', A: { tipo: 'dado', faces: 6 }, B: { tipo: 'dado', faces: 6 }, ev: { tipo: 'somaIgual', k: 10 } }); },
        fazer() { aulaMostrarPb(); return 'Acendi na tabela 6 × 6 as casas em que a soma dá 10.'; },
        resposta: '1/12: (4; 6), (5; 5) e (6; 4) são 3 dos 36 pares, e 3/36 = 1/12.',
        porque: '(4; 6) e (6; 4) são resultados diferentes. E as somas de 2 a 12 não têm a mesma chance: por isso 1/11 está errado.' },
      { id: 'pb-roleta-contrario',
        pergunta: 'Uma roleta tem <b>8 partes iguais</b>: 3 azuis, 3 verdes e 2 amarelas. Qual é a probabilidade de a seta <b>não</b> parar no azul?',
        alternativas: ['3/8', '5/8', '3/5', '1/2'],
        correta: 1,
        preparar() { aulaPb({ titulo: 'Roleta de 8 partes iguais', obj: 'roleta', roleta: [['Azul', 1], ['Verde', 1], ['Amarela', 1], ['Azul', 1], ['Verde', 1], ['Azul', 1], ['Amarela', 1], ['Verde', 1]], ev: { tipo: 'escolha', esc: ['Azul'], nao: true } }); },
        fazer() { aulaMostrarPb(); return 'Mostrei o evento contrário: as partes que não são azuis ficam acesas.'; },
        resposta: '5/8: são 5 partes que não são azuis, e 1 − 3/8 = 5/8.',
        porque: '“Não parar no azul” é o evento contrário de “parar no azul”: as duas probabilidades somam 1.' },
      { id: 'pb-mil-lancamentos',
        pergunta: 'Um dado comum vai ser lançado <b>1.000 vezes</b>. A frequência relativa do <b>6</b> deve ficar perto de quanto?',
        alternativas: ['Perto de 6%', 'Perto de 50%', 'Perto de 16,7%', 'Perto de 60%'],
        correta: 2,
        preparar() { aulaPb({ titulo: 'Dado comum: 1.000 lançamentos', obj: 'dado', faces: 6, ev: { tipo: 'igual', k: 6 } }); },
        fazer() { aulaMostrarPb({ sortear: 1000 }); return 'Sorteei 1.000 vezes: o gráfico mostra a frequência de cada face e, em amarelo, a probabilidade.'; },
        resposta: 'Perto de 16,7%: a probabilidade do 6 é 1/6 ≈ 16,7%, e com 1.000 lançamentos a frequência fica perto dela.',
        porque: 'Quanto mais lançamentos, mais perto a frequência fica da probabilidade, mas quase nunca fica exatamente igual.' },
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
      // Fase 7a: a cada desenho do cartão (passo, pergunta ou aba nova), a pergunta volta se estava escondida
      // pelos Resultados (celular baixo).
      pedirRender() { pedirRender(); vigiarTrocaAula(); if (conferirApertoLetreiro()) conferirFaixas(); }, // Fase 7c: passo 1 ↔ 2 (letreiro escondido ↔ à vista)
    });
  }
  // "↩ Ver a pergunta" no aviso do alto dos Resultados (modo aula do celular): fecha os Resultados.
  document.getElementById('verPerguntaBtn').addEventListener('click', () => setStatsCollapsed(true));

  // Para os testes em node (revisao/testes-dados).
  window.__dados = { state, PERGUNTAS_AULA, dados, refs: () => mmmRefs, EXEMPLOS, regiaoLivre: () => Object.assign({}, ultimaRegiao),
    TETO_VALORES, TETO_BARRAS, TETO_CAIXAS, TETO_LINHAS, TETO_UNIDADES, CW, CH, PROF,
    nivelar, ordenar, mostrarModa, mostrarTudo, esconderMedidas, carregarLista, carregarTabela, carregarExemplo, escalaDeNumero,
    tg: { state: state.tg, grafTg, refs: () => refsTg, EXEMPLOS_TG, carregarTabelaTg, carregarExemploTg, escolherTipo, definirPasso, definirVale, alternarTg,
      iniciarDesafio, escolherDesafio, revelarDesafio, sairDesafio, aulaTg, eixoTg, TG_TETO_LINHAS, TG_TETO_ICONES, TG_TETO_MARCAS,
      puras: { valeAuto, iconesDe, textoIcones, partesSetores, txtAte2, somaPctEscrita, escalaCortada, escalaComPasso, combinaTg, distratoresTg, diferencasTg, lerTabelaTexto, mesmaProporcao } },
    lg: { state: state.lg, grafLg, dadosLg, refs: () => refsLg, EXEMPLOS_LG, carregarTabelaLg, carregarExemploLg, escolherTipoLg, escolherFerramenta, definirGuia, moverGuia, tocarCelula, definirMult, definirPctTotal,
      definirPassoLg, definirValeLg, alternarLg, mudarColunasLg, novaPerguntaLg, escolherPerguntaLg, revelarPerguntaLg, fecharPerguntaLg, aulaLg, aulaFerramenta, celulaTocada, valorDaGuia, celulaNoMundo,
      calcPct, calcDois, difGrupos, resumoLg, LG_TETO_LINHAS, LG_TETO_SERIES, LG_TIPOS, LG_FERR,
      puras: { lerTabelaTextoN, validarTabelaN, contarGuia, variacoesLg, tendenciaLg, proximosNomes, pctLg, vezesPalavras, alternativasLg, gerarPerguntaLg, ferramentaServe } },
    pb: { state: state.pb, expPb, refs: () => refsPb, EXEMPLOS_PB, carregarPb, carregarExemploPb, escolherObjeto, definirFaces, usarFaixa, usarCartoes, definirParteDois, alternarSemRepor,
      escolherEvento, definirK, alternarEscolha, definirXY, alternarNao, apostarPb, mostrarPb, esconderPb, sortearPb, zerarSorteiosPb, terminarAnimPb, calcularMetaPb, usarMetaPb,
      tirarSemDevolver, partesIguais, novaLinhaPb, usarTextoLinhasPb, aulaPb, aulaMostrarPb, setoresRoleta,
      PB_TETO_CASOS, PB_TETO_FICHAS, PB_TETO_BOLAS, PB_TETO_TIPOS, PB_TETO_SETORES, PB_TETO_CARTOES, PB_TETO_LADO, PB_TETO_BARRAS, PB_TETO_SORTEIOS,
      puras: { casosDado, casosUrna, casosRoleta, casosCartoes, casosDois, serveCaso, contarPb, textoP, lerAposta, bolasParaMeta, sortearIndice, categoriasPb, eixoPct, lerCartoes, nomeCurtoEv, fraseEv, ehPrimo } } };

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
    ['shapeNameBanner', 'vistaBar', 'annotateToolbar', 'stats'].forEach(id => roTopo.observe(document.getElementById(id))); // Fase 6c: o cartão dos Resultados também (celular)
  }
  window.addEventListener('resize', () => { medirTopo(); aplicarProjecao(); });
  window.addEventListener('orientationchange', () => setTimeout(() => { medirTopo(); aplicarProjecao(); resizeAnnotateCanvas(); }, 250));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { cacheRotulos.forEach(v => { v.mat.map.dispose(); v.mat.dispose(); }); cacheRotulos.clear(); medirTopo(); rebuild(); });

  vistaDaAba();
  carregarExemplo('cajus');
  carregarExemploTg('frutas');
  carregarExemploLg('chuva');
  carregarExemploPb('dado');
  atualizarBarraVista();
  abrirAbaDoEndereco(); // dados.html#aba=media-moda-e-mediana abre direto na aba pedida
  animate();
})();
