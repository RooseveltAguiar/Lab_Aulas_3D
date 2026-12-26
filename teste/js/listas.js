/* Listas para projetar: escolha da lista e projeção de uma questão por vez. */
(function () {
  'use strict';
  const LISTAS = (window.LISTAS || []).slice();
  const LETRAS = ['A', 'B', 'C', 'D'];
  const $ = id => document.getElementById(id);
  const ORDEM_EIXO = { 'Números': 1, 'Álgebra': 2, 'Geometria': 3, 'Grandezas e medidas': 4, 'Probabilidade e estatística': 5 };

  // Ordena por eixo e pelo primeiro ano indicado.
  // Ordena pelo código do descritor: 9N, 9A, 9G, 9M, 9P e, dentro de cada um, pelo número (9A9 antes de 9A10).
  const ORDEM_LETRA = { N: 1, A: 2, G: 3, M: 4, P: 5 };
  const chave = l => { const m = /^9([A-Z])(\d+)/.exec(l.descritores[0] || '') || ['', 'Z', '99']; return (ORDEM_LETRA[m[1]] || 9) * 100 + +m[2]; };
  LISTAS.sort((a, b) => chave(a) - chave(b) || (ORDEM_EIXO[a.eixo] || 9) - (ORDEM_EIXO[b.eixo] || 9));

  const estado = { ano: 0, eixo: '', lista: null, q: 0, nivel: 'todas', marcada: null, revelada: false, passos: 0, vistas: new Set() };
  const NOMES_NIVEL = { exemplo: 'Exemplos', 1: 'Fáceis', 2: 'Médias', 3: 'Desafios' };
  const ROTULO_Q = x => x.tipo === 'exemplo' ? 'exemplo' : ['fácil', 'média', 'desafio'][x.nivel - 1];

  // Índices das questões que passam no filtro de nível.
  function visiveis() {
    const l = estado.lista, n = estado.nivel;
    return l.questoes.map((x, i) => i).filter(i => {
      const x = l.questoes[i];
      if (n === 'todas') return true;
      if (n === 'exemplo') return x.tipo === 'exemplo';
      return x.tipo === 'pratica' && String(x.nivel) === n;
    });
  }

  // ---------- Tema ----------
  function aplicarTema(t) {
    document.body.classList.toggle('tema-claro', t !== 'escuro');
    document.body.classList.toggle('tema-escuro', t === 'escuro');
    try { localStorage.setItem('lab3d-tema-listas', t); } catch (e) { /* sem armazenamento */ }
  }
  function trocarTema() { aplicarTema(document.body.classList.contains('tema-escuro') ? 'claro' : 'escuro'); }
  let temaSalvo = 'claro';
  try { temaSalvo = localStorage.getItem('lab3d-tema-listas') || 'claro'; } catch (e) { /* ok */ }
  aplicarTema(temaSalvo);

  // ---------- Tela inicial ----------
  function anosTexto(anos) { return anos.map(a => a + 'º').join(', ').replace(/, ([^,]*)$/, ' e $1') + ' ano'; }

  function desenharGrade() {
    const grade = $('gradeListas');
    const visiveis = LISTAS.filter(l => (!estado.ano || l.anos.includes(estado.ano)) && (!estado.eixo || l.eixo === estado.eixo));
    grade.innerHTML = '';
    if (!visiveis.length) { grade.innerHTML = '<p class="vazio">Nenhuma lista com esse filtro.</p>'; return; }
    visiveis.forEach(l => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cartao';
      b.innerHTML = '<span class="eixo"></span><h2></h2><p></p><span class="meta"></span>';
      b.querySelector('.eixo').textContent = l.descritores.join(' · ') + ' · ' + l.eixo;
      b.querySelector('h2').textContent = l.titulo;
      b.querySelector('p').textContent = l.objetivo;
      const meta = b.querySelector('.meta');
      [anosTexto(l.anos), l.questoes.length + ' questões', l.lab ? 'com laboratório' : 'sem laboratório'].forEach(t => {
        const s = document.createElement('span'); s.textContent = t; meta.appendChild(s);
      });
      b.addEventListener('click', () => abrirLista(l.id, 0));
      grade.appendChild(b);
    });
  }

  document.querySelectorAll('[data-ano]').forEach(b => b.addEventListener('click', () => {
    estado.ano = +b.dataset.ano;
    document.querySelectorAll('[data-ano]').forEach(x => x.classList.toggle('ativo', x === b));
    desenharGrade();
  }));
  document.querySelectorAll('[data-eixo]').forEach(b => b.addEventListener('click', () => {
    estado.eixo = b.dataset.eixo;
    document.querySelectorAll('[data-eixo]').forEach(x => x.classList.toggle('ativo', x === b));
    desenharGrade();
  }));

  // ---------- Projeção ----------
  function abrirLista(id, q, nivel) {
    const l = LISTAS.find(x => x.id === id);
    if (!l) { mostrarInicio(); return; }
    if (estado.lista !== l) { estado.vistas = new Set(); estado.nivel = 'todas'; }
    if (nivel) estado.nivel = nivel;
    estado.lista = l;
    $('telaInicio').hidden = true;
    $('telaQuestao').hidden = false;
    $('tituloLista').textContent = l.descritores.join(', ') + ' · ' + l.titulo;
    $('infoLista').textContent = anosTexto(l.anos) + ' · ' + l.eixo;
    const lab = $('btnLab');
    lab.hidden = !l.lab;
    if (l.lab) {
      lab.href = l.lab.pagina + (l.lab.aba ? '#aba=' + window.Lab.slug(l.lab.aba) : '');
      lab.title = 'Abrir o laboratório' + (l.lab.aba ? ' (aba ' + l.lab.aba + ')' : '');
    }
    const fn = $('filtroNivel');
    fn.innerHTML = '';
    [['todas', 'Todas'], ['exemplo', NOMES_NIVEL.exemplo], ['1', NOMES_NIVEL[1]], ['2', NOMES_NIVEL[2]], ['3', NOMES_NIVEL[3]]].forEach(([v, t]) => {
      const n = v === 'todas' ? l.questoes.length : l.questoes.filter(x => v === 'exemplo' ? x.tipo === 'exemplo' : (x.tipo === 'pratica' && String(x.nivel) === v)).length;
      if (!n) return;
      const o = document.createElement('option');
      o.value = v; o.textContent = t + ' (' + n + ')';
      fn.appendChild(o);
    });
    fn.value = estado.nivel;
    const vis = visiveis();
    irPara(vis.includes(q) ? q : vis[0]);
  }

  function desenharSeletor() {
    const l = estado.lista, sel = $('seletorQuestao');
    sel.innerHTML = '';
    visiveis().forEach(i => {
      const o = document.createElement('option');
      o.value = String(i);
      o.textContent = 'Questão ' + (i + 1) + ' · ' + ROTULO_Q(l.questoes[i]) + (estado.vistas.has(i) ? ' ✓' : '');
      sel.appendChild(o);
    });
    sel.value = String(estado.q);
  }

  // Anda dentro das questões do nível escolhido.
  function andar(passo) {
    const vis = visiveis(), k = vis.indexOf(estado.q);
    const alvo = vis[k + passo];
    if (alvo !== undefined) irPara(alvo);
  }

  function irPara(i) {
    const l = estado.lista;
    estado.q = Math.max(0, Math.min(l.questoes.length - 1, i || 0));
    estado.marcada = null; estado.revelada = false; estado.passos = 0;
    desenharQuestao();
    atualizarEndereco();
    $('palco').scrollTop = 0;
    window.scrollTo(0, 0);
  }

  function desenharQuestao() {
    const l = estado.lista, x = l.questoes[estado.q];
    $('etqTipo').textContent = x.tipo === 'exemplo' ? 'Exemplo resolvido' : 'Para a turma resolver';
    $('etqTipo').className = 'etiqueta' + (x.tipo === 'exemplo' ? ' exemplo' : '');
    $('etqNivel').textContent = 'Nível ' + ['fácil', 'médio', 'desafio'][x.nivel - 1];
    const vis = visiveis(), pos = vis.indexOf(estado.q);
    $('etqNum').textContent = 'Questão ' + (estado.q + 1) + ' de ' + l.questoes.length +
      (estado.nivel !== 'todas' ? ' · ' + (pos + 1) + ' de ' + vis.length + ' ' + NOMES_NIVEL[estado.nivel].toLowerCase() : '');
    $('enunciado').innerHTML = x.enunciado;   // conteúdo próprio do site (js/listas/*.js), validado por revisao/testes-listas
    const alts = $('alternativas');
    alts.innerHTML = '';
    x.alternativas.forEach((a, k) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'alt';
      b.innerHTML = '<span class="letra">' + LETRAS[k] + '</span><span class="txt"></span>';
      b.querySelector('.txt').innerHTML = a;
      b.setAttribute('aria-label', 'Alternativa ' + LETRAS[k]);
      b.addEventListener('click', () => marcar(k));
      alts.appendChild(b);
    });
    $('feedback').innerHTML = '';
    $('passos').innerHTML = '';
    desenharSeletor();
    caberNaTela();
    $('btnAnterior').disabled = pos <= 0;
    $('btnProxima').disabled = pos === vis.length - 1;
    atualizarBotoes();
  }

  // Diminui a letra e a figura, em passos de 5%, até a questão inteira caber acima da barra de controles.
  // Na TV e no notebook vai até 70%; no celular, até 85% (ali o aluno pode rolar).
  function caberNaTela() {
    const palco = $('palco'), alts = $('alternativas'), ctrl = $('controles');
    if (!palco || !alts || !ctrl || !alts.getBoundingClientRect) return;
    const minimo = window.innerWidth <= 760 ? 0.85 : 0.7;
    let escala = 1;
    palco.style.setProperty('--escala', '1');
    for (let tentativa = 0; tentativa < 7; tentativa++) {
      const fim = alts.getBoundingClientRect().bottom, limite = ctrl.getBoundingClientRect().top - 8;
      if (!(fim > limite) || escala <= minimo + 1e-9) break;
      escala = Math.max(minimo, Math.round((escala - 0.05) * 100) / 100);
      palco.style.setProperty('--escala', String(escala));
    }
  }
  window.addEventListener('resize', () => { if (estado.lista) caberNaTela(); });

  function atualizarBotoes() {
    const x = estado.lista.questoes[estado.q];
    $('btnRevelar').textContent = estado.revelada ? 'Esconder resposta' : 'Revelar resposta';
    const restam = x.resolucao.length - estado.passos;
    $('btnPasso').textContent = restam > 0 ? 'Passo a passo (' + estado.passos + '/' + x.resolucao.length + ')' : 'Esconder passos';
  }

  function marcar(k) {
    estado.marcada = estado.marcada === k ? null : k;
    if (estado.revelada) mostrarResposta();
    else document.querySelectorAll('#alternativas .alt').forEach((b, i) => b.classList.toggle('marcada', i === estado.marcada));
  }

  function mostrarResposta() {
    const x = estado.lista.questoes[estado.q];
    document.querySelectorAll('#alternativas .alt').forEach((b, i) => {
      b.classList.toggle('certa', estado.revelada && i === x.correta);
      b.classList.toggle('errada', estado.revelada && i === estado.marcada && i !== x.correta);
      b.classList.toggle('marcada', !estado.revelada && i === estado.marcada);
    });
    const fb = $('feedback');
    fb.innerHTML = '';
    if (!estado.revelada) return;
    const p = document.createElement('p');
    if (estado.marcada === null) {
      p.innerHTML = '<span class="msg-certo">Resposta: ' + LETRAS[x.correta] + '</span>';
    } else if (estado.marcada === x.correta) {
      p.innerHTML = '<span class="msg-certo">Isso! A resposta é ' + LETRAS[x.correta] + '.</span>';
    } else {
      p.innerHTML = '<span class="msg-errado">A turma marcou ' + LETRAS[estado.marcada] + ', mas a resposta é ' + LETRAS[x.correta] + '.</span>' +
        (x.erros && x.erros[estado.marcada] ? ' <span class="erro-tipico"></span>' : '');
      const et = p.querySelector('.erro-tipico');
      if (et) et.innerHTML = x.erros[estado.marcada];
    }
    fb.appendChild(p);
  }

  function revelar() {
    estado.revelada = !estado.revelada;
    if (estado.revelada) estado.vistas.add(estado.q);
    mostrarResposta();
    atualizarBotoes();
    desenharSeletor();
  }

  function proximoPasso() {
    const x = estado.lista.questoes[estado.q];
    const ol = $('passos');
    if (estado.passos >= x.resolucao.length) { estado.passos = 0; ol.innerHTML = ''; atualizarBotoes(); return; }
    const li = document.createElement('li');
    li.innerHTML = x.resolucao[estado.passos];
    ol.appendChild(li);
    estado.passos++;
    // O último passo traz a resposta: mostra também nas alternativas.
    if (estado.passos === x.resolucao.length && !estado.revelada) revelar();
    atualizarBotoes();
    li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function mostrarInicio() {
    estado.lista = null;
    $('telaQuestao').hidden = true;
    $('telaInicio').hidden = false;
    atualizarEndereco();
    desenharGrade();
  }

  // ---------- Endereço (#lista=id&q=3), para guardar a aula ou voltar depois ----------
  let mudandoEndereco = false;
  function atualizarEndereco() {
    const h = estado.lista ? '#lista=' + estado.lista.id + '&q=' + (estado.q + 1) + (estado.nivel !== 'todas' ? '&nivel=' + estado.nivel : '') : '';
    if (location.hash !== h) {
      mudandoEndereco = true;
      history.replaceState(null, '', h || location.pathname + location.search);
      mudandoEndereco = false;
    }
  }
  function lerEndereco() {
    const m = location.hash.match(/lista=([a-z0-9-]+)(?:&q=(\d+))?(?:&nivel=(todas|exemplo|[123]))?/);
    if (m) abrirLista(m[1], m[2] ? +m[2] - 1 : 0, m[3]); else mostrarInicio();
  }
  window.addEventListener('hashchange', () => { if (!mudandoEndereco) lerEndereco(); });

  // ---------- Tela cheia ----------
  function telaCheia() {
    const d = document;
    if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
    else { const el = d.documentElement; const f = el.requestFullscreen || el.webkitRequestFullscreen; if (f) f.call(el); }
  }

  // ---------- Botões ----------
  $('btnSair').addEventListener('click', mostrarInicio);
  $('btnAnterior').addEventListener('click', () => andar(-1));
  $('btnProxima').addEventListener('click', () => andar(1));
  // Depois de escolher no menu, o foco sai dele: assim as teclas de atalho (N, R, setas) voltam a funcionar.
  $('filtroNivel').addEventListener('change', e => { estado.nivel = e.target.value; e.target.blur(); irPara(visiveis()[0]); });
  $('seletorQuestao').addEventListener('change', e => { e.target.blur(); irPara(+e.target.value); });
  function proximoNivel() {
    const ops = [...$('filtroNivel').options].map(o => o.value);
    estado.nivel = ops[(ops.indexOf(estado.nivel) + 1) % ops.length];
    $('filtroNivel').value = estado.nivel;
    irPara(visiveis()[0]);
  }
  $('btnRevelar').addEventListener('click', revelar);
  $('btnPasso').addEventListener('click', proximoPasso);
  $('btnTema').addEventListener('click', trocarTema);
  $('btnTemaInicio').addEventListener('click', trocarTema);
  $('btnTela').addEventListener('click', telaCheia);

  // ---------- Teclado (passador de slides e teclado do notebook) ----------
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === 't' || k === 'T') { trocarTema(); return; }
    if (k === 'f' || k === 'F') { telaCheia(); return; }
    if (!estado.lista) return;
    const t = e.target;
    const emBotao = t && t.tagName === 'BUTTON';
    // Num menu aberto pelo teclado, as setas e o Enter são do menu; as letras de atalho continuam valendo.
    if (t && t.tagName === 'SELECT') {
      if (k.length !== 1 || ' '.indexOf(k) === 0) return;
      e.preventDefault();
      t.blur();
    }
    if (k === 'ArrowRight' || k === 'PageDown') { e.preventDefault(); andar(1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); andar(-1); }
    else if (k === 'n' || k === 'N') { e.preventDefault(); proximoNivel(); }
    else if (k === ' ' && !emBotao) { e.preventDefault(); proximoPasso(); }
    else if (k === 'r' || k === 'R') revelar();
    else if (k === 'Escape' && !(document.fullscreenElement || document.webkitFullscreenElement)) mostrarInicio();
    else { const i = 'abcd'.indexOf(k.toLowerCase()); if (i >= 0 && k.length === 1) marcar(i); }
  });

  // ---------- Deslizar o dedo (celular, tablet, lousa) ----------
  let toqueX = null, toqueY = null;
  $('palco').addEventListener('touchstart', e => { if (e.touches.length === 1) { toqueX = e.touches[0].clientX; toqueY = e.touches[0].clientY; } }, { passive: true });
  $('palco').addEventListener('touchend', e => {
    if (toqueX === null) return;
    const dx = e.changedTouches[0].clientX - toqueX, dy = e.changedTouches[0].clientY - toqueY;
    toqueX = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy)) andar(dx < 0 ? 1 : -1);
  }, { passive: true });

  desenharGrade();
  lerEndereco();

  // Para testes automáticos.
  window.__listas = { listas: LISTAS, estado, abrirLista, irPara, andar, visiveis, revelar, proximoPasso, marcar, mostrarInicio };
})();
