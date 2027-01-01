/* Modo aula (projetor) + "Pergunte à turma" — parte compartilhada dos Laboratórios 3D (Fase 2).
   Carregar DEPOIS de js/comum.js e ANTES do script do laboratório; junto com css/aula.css.
   Nada de dependência externa. Não cria laço de desenho: só pede render quando algo muda.

   ============================== API (window.Lab.aula) ==============================

   Lab.aula.iniciar({
     perguntas: {                      // por aba, com a chave = Lab.slug(nome da aba no botão)
       'reta-numerica': [
         { id: 'reta-1',               // único na página
           pergunta: 'HTML curto',     // passo 1 (o que a turma tenta prever)
           alternativas: ['…', '…'],   // opcional: 2 a 4 textos curtos (HTML), letras A–D
           correta: 1,                 // índice da alternativa certa (obrigatório se houver alternativas)
           preparar() {},              // deixa o laboratório no estado de partida (passo 1; também ao voltar do 2 para o 1)
           fazer() { return 'Mudei a de 1 para 2.'; },  // muda o laboratório (passo 2); devolve o texto do que mudou (HTML curto)
           resposta: 'HTML curto',     // passo 3
           porque: 'HTML curto' }      // passo 3, 1–2 frases
       ] },
     abaAtual: () => 'reta-numerica',  // slug da aba aberta agora
     aoEntrar() {},                    // ex.: guardar e recolher painéis/gaveta (opcional)
     aoSair() {},                      // ex.: devolver os painéis como estavam (opcional)
     pedirRender() {},                 // desenho sob demanda do laboratório (opcional)
     botaoEm: elemento ou seletor      // onde pôr o botão "🎓 Modo aula" (padrão: fim de '.topbar .brand')
   });
   Lab.aula.trocouAba()   // o laboratório chama ao trocar de aba: no modo aula, volta à pergunta 1, passo 1 da aba nova
   Lab.aula.ativo         // true enquanto o modo aula está ligado (o laboratório pode desligar o uso próprio das setas)
   Lab.aula.entrar() / sair() / alternar()
   Lab.aula.avancar() / voltar() / revelar()    // o mesmo que ▶ / ◀ / Revelar
   Lab.aula.estado()      // { ativo, aba, indice, total, passo, id, mudou } — para testes e depuração
   Lab.aula.cronometro    // { alternar(), zerar(), definir(min) (0 = livre, progressivo), segundos(), correndo(), acabou(), modo() }
   Lab.aula.sorteio       // { sortear() → número, recomecar(), definirN(n), estado() → { n, sorteados } }

   Teclas (fora de campos de texto; com Ctrl/Alt/Cmd nada acontece):
     A liga/desliga o modo aula · F liga/desliga a tela cheia (como nas listas) · Esc fecha o menu/número aberto ou sai · → PageDown Espaço avançam um passo ·
     ← PageUp voltam · Enter = Revelar. Espaço/Enter num botão focado ficam com o botão.
     O ouvinte é de captura no document e para a propagação das teclas que usa: os ouvintes do
     laboratório em document (fase de bolha) não recebem essas teclas. Mesmo assim, se o laboratório
     usa setas, confira Lab.aula.ativo no ouvinte dele (alguns ambientes de teste não param a propagação).

   Passos de cada pergunta: 1 Pergunta → 2 Faça (roda fazer()) → 3 Resposta. Revelar pula para o 3
   (rodando fazer() se ainda não rodou). Voltar do 2 para o 1 roda preparar() de novo; voltar do 1
   vai ao passo 3 da pergunta anterior (preparar() + fazer()). Entrar numa pergunta roda preparar().

   Classes no <body>: modo-aula; aula-passo-1 | aula-passo-2 | aula-passo-3; aula-sem-perguntas.
   Variáveis de CSS (css/aula.css): --aula-escala (1,5), --aula-cartao-h (altura reservada ao cartão),
   --aula-barra-h (altura da barra), --aula-base (distância da barra até o pé da tela; o laboratório
   põe a altura da gaveta do celular aqui). O css/aula.css já reduz #scene-container para a faixa
   entre o cartão e a barra, sobe #annotateToolbar acima da barra, desce #shapeNameBanner para baixo
   do cartão e, em tela larga (> 900 px), termina #controls acima da barra.

   Sorteio: números de chamada de 1 a N (N padrão 35), sem repetir até todos saírem; N e a lista dos
   que já saíram ficam em localStorage['lab3d.aula.chamada'] = {"n":35,"sorteados":[…]}. Sem nomes.

   Como integrar num laboratório (o de Números, numeros.html + js/numeros.js, é o exemplo pronto):
   1. No <head>, DEPOIS do <style> da página: <link rel="stylesheet" href="css/aula.css?v=…">.
      Scripts: comum.js → aula.js → <lab>.js (todos com o mesmo ?v=).
   2. No fim do <lab>.js (com o estado e as funções prontos): Lab.aula.iniciar({...}) se Lab.aula existir.
      aoEntrar: guarde se cada painel estava recolhido e recolha os dois; aoSair: devolva como estavam.
   3. No clique de troca de aba (depois de refazer a cena): if (Lab.aula) Lab.aula.trocouAba();
   4. Se o laboratório usa setas/PageUp/PageDown/Espaço/Enter/F/Esc no document: não use quando Lab.aula.ativo.
   5. CSS do próprio laboratório, se precisar: no celular, body.modo-aula { --aula-base: <altura da gaveta> };
      suba o que fica embaixo (+ var(--aula-barra-h)) e desça o que fica no topo
      (+ var(--aula-cartao-h)); para não estragar a previsão, esconda no passo 1 o que já mostraria a
      resposta (ex.: body.modo-aula.aula-passo-1 #shapeNameBanner { visibility: hidden; }).
   6. Perguntas: preparar() e fazer() usam as funções do próprio laboratório (as mesmas dos botões);
      teste em node que, depois de fazer(), o que o laboratório mostra é a resposta e a alternativa certa.
*/
(function () {
  'use strict';
  const Lab = window.Lab = window.Lab || {};
  const doc = document;

  const CHAVE = 'lab3d.aula.chamada';
  const N_PADRAO = 35, N_MIN = 2, N_MAX = 99;

  let op = null;          // opções de iniciar()
  let ativo = false;
  let lista = [];         // perguntas da aba atual
  let aba = null;
  let indice = 0, passo = 1;
  let feito = false;      // fazer() já rodou nesta pergunta (passo 2 ou 3)
  let mudou = '';         // texto devolvido por fazer()
  const ui = {};

  // ---------------- utilitários ----------------
  function agora() { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); }
  function limparTempo(id) { if (typeof clearTimeout === 'function') clearTimeout(id); }
  function esperar(f, ms) { return typeof setTimeout === 'function' ? setTimeout(f, ms) : 0; }
  function elem(tag, opcoes, filhos) {
    const e = doc.createElement(tag);
    opcoes = opcoes || {};
    if (opcoes.id) e.id = opcoes.id;
    (opcoes.cls || '').split(/\s+/).filter(Boolean).forEach(c => e.classList.add(c));
    if (opcoes.attrs) for (const k in opcoes.attrs) e.setAttribute(k, opcoes.attrs[k]);
    if (opcoes.texto !== undefined) e.textContent = opcoes.texto;
    if (tag === 'button') e.setAttribute('type', 'button');
    (filhos || []).forEach(f => e.appendChild(f));
    return e;
  }
  function botao(id, texto, rotulo, cls) {
    const b = elem('button', { id, cls: 'aula-btn ' + (cls || ''), texto, attrs: rotulo ? { 'aria-label': rotulo, title: rotulo } : {} });
    return b;
  }
  // Clique de mouse/toque tira o foco do botão (assim Espaço e Enter voltam a ser da barra da aula);
  // pelo teclado (detail = 0) o foco fica onde está.
  function aoClicar(b, f) {
    b.addEventListener('click', (e) => { f(e); if (e && e.detail && b.blur) b.blur(); });
  }
  function rotular(b, txt) { b.setAttribute('aria-label', txt); b.setAttribute('title', txt); }
  function pedirRender() { if (op && typeof op.pedirRender === 'function') op.pedirRender(); }
  function seguro(f, oque) {
    try { return f(); } catch (err) { if (typeof console !== 'undefined') console.error('Modo aula: erro em ' + oque, err); return undefined; }
  }
  function letra(i) { return 'ABCD'.charAt(i); }

  // ---------------- interface ----------------
  function montar() {
    // Botão de entrar (mesmo lugar nos três laboratórios: depois do título, na barra do topo).
    ui.entrar = elem('button', { id: 'aulaEntrar', cls: 'aula-entrar', attrs: { 'aria-pressed': 'false', 'aria-label': 'Modo aula (tecla A)', title: 'Modo aula (tecla A)' } });
    ui.entrarTexto = elem('span', { cls: 'aula-entrar-txt', texto: 'Modo aula' });
    ui.entrar.appendChild(elem('span', { texto: '🎓', attrs: { 'aria-hidden': 'true' } }));
    ui.entrar.appendChild(ui.entrarTexto);
    aoClicar(ui.entrar, () => alternar());
    let onde = op.botaoEm;
    if (typeof onde === 'string') onde = doc.querySelector(onde);
    if (!onde) onde = doc.querySelector('.topbar .brand') || doc.querySelector('.topbar') || doc.body;
    onde.appendChild(ui.entrar);

    // Cartão "Pergunte à turma" (no topo da área livre).
    ui.cartao = elem('section', { id: 'aulaCartao', cls: 'aula-cartao', attrs: { 'aria-live': 'polite', 'aria-label': 'Pergunte à turma' } });
    ui.cartao.hidden = true;
    ui.passos = elem('ol', { id: 'aulaPassos', cls: 'aula-passos', attrs: { 'aria-label': 'Passos da pergunta' } });
    ui.passoItens = ['Pergunta', 'Faça', 'Resposta'].map((t, i) => elem('li', { cls: 'aula-passo', texto: (i + 1) + ' ' + t }));
    ui.passoItens.forEach(li => ui.passos.appendChild(li));
    ui.pergunta = elem('p', { id: 'aulaPergunta', cls: 'aula-pergunta' });
    ui.alts = elem('ol', { id: 'aulaAlternativas', cls: 'aula-alts' });
    ui.mudou = elem('p', { id: 'aulaMudou', cls: 'aula-mudou' });
    ui.resposta = elem('div', { id: 'aulaResposta', cls: 'aula-resposta' });
    ui.cartao.appendChild(elem('div', { cls: 'aula-cartao-topo' }, [elem('span', { cls: 'aula-etiqueta', texto: 'Pergunte à turma' }), ui.passos]));
    ui.cartao.appendChild(elem('div', { cls: 'aula-cartao-corpo' }, [
      elem('div', { cls: 'aula-col-q' }, [ui.pergunta, ui.alts]),
      elem('div', { cls: 'aula-col-r' }, [ui.mudou, ui.resposta]),
    ]));
    doc.body.appendChild(ui.cartao);

    // Barra da aula (fixa embaixo).
    ui.barra = elem('div', { id: 'aulaBarra', cls: 'aula-barra', attrs: { role: 'toolbar', 'aria-label': 'Modo aula' } });
    ui.barra.hidden = true;
    ui.anterior = botao('aulaAnterior', '◀', 'Passo anterior (← ou PageUp)', 'aula-icone');
    ui.proxima = botao('aulaProxima', '▶', 'Próximo passo (→, PageDown ou Espaço)', 'aula-icone');
    ui.contador = elem('span', { id: 'aulaContador', cls: 'aula-contador', attrs: { 'aria-live': 'polite' } });
    ui.revelar = botao('aulaRevelar', 'Revelar', 'Revelar a resposta (Enter)', 'aula-revelar');
    aoClicar(ui.anterior, () => voltar());
    aoClicar(ui.proxima, () => avancar());
    aoClicar(ui.revelar, () => revelar());
    const nav = elem('div', { cls: 'aula-grupo aula-nav' }, [ui.anterior, ui.contador, ui.proxima, ui.revelar]);

    // Cronômetro
    ui.relogio = botao('aulaRelogio', '', '', 'aula-relogio');
    ui.relogioZerar = botao('aulaRelogioZerar', '↺', 'Zerar o cronômetro', 'aula-icone aula-pequeno');
    ui.relogioMenuBtn = botao('aulaRelogioMenuBtn', '▾', 'Escolher o tempo do cronômetro', 'aula-icone aula-pequeno');
    ui.relogioMenuBtn.setAttribute('aria-expanded', 'false');
    ui.relogioMenuBtn.setAttribute('aria-controls', 'aulaRelogioMenu');
    ui.relogioMenu = elem('div', { id: 'aulaRelogioMenu', cls: 'aula-menu', attrs: { 'aria-label': 'Tempo do cronômetro' } });
    ui.relogioMenu.hidden = true;
    ui.relogioOpcoes = [[1, '1 min'], [3, '3 min'], [5, '5 min'], [0, 'Livre (conta para cima)']].map(([m, t]) => {
      const b = botao('aulaTempo' + m, t, '', 'aula-opcao');
      b.dataset.min = String(m);
      b.setAttribute('aria-pressed', 'false');
      aoClicar(b, () => { cronometro.definir(m); fecharMenus(); });
      ui.relogioMenu.appendChild(b);
      return b;
    });
    aoClicar(ui.relogio, () => { if (ui.longo) { ui.longo = false; return; } cronometro.alternar(); });
    // toque longo (0,7 s) zera
    ui.relogio.addEventListener('pointerdown', () => {
      limparTempo(ui.timerLongo); ui.longo = false;
      ui.timerLongo = esperar(() => { ui.longo = true; cronometro.zerar(); }, 700);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => ui.relogio.addEventListener(t, () => limparTempo(ui.timerLongo)));
    aoClicar(ui.relogioZerar, () => cronometro.zerar());
    aoClicar(ui.relogioMenuBtn, () => alternarMenu(ui.relogioMenu, ui.relogioMenuBtn));
    const caixaRelogio = elem('div', { cls: 'aula-caixa' }, [ui.relogio, ui.relogioZerar, ui.relogioMenuBtn, ui.relogioMenu]);

    // Sorteio
    ui.sorteio = botao('aulaSorteio', '🎲 Nº', 'Sortear um número de chamada', 'aula-sorteio');
    ui.sorteioMenuBtn = botao('aulaSorteioMenuBtn', '▾', 'Ajustar o sorteio', 'aula-icone aula-pequeno');
    ui.sorteioMenuBtn.setAttribute('aria-expanded', 'false');
    ui.sorteioMenuBtn.setAttribute('aria-controls', 'aulaSorteioMenu');
    ui.sorteioMenu = elem('div', { id: 'aulaSorteioMenu', cls: 'aula-menu', attrs: { 'aria-label': 'Sorteio de números de chamada' } });
    ui.sorteioMenu.hidden = true;
    ui.sorteioN = elem('input', { id: 'aulaSorteioN', cls: 'aula-campo', attrs: { type: 'number', min: String(N_MIN), max: String(N_MAX), step: '1', inputmode: 'numeric' } });
    ui.sorteioInfo = elem('p', { id: 'aulaSorteioInfo', cls: 'aula-info', attrs: { 'aria-live': 'polite' } });
    ui.sorteioRecomecar = botao('aulaSorteioRecomecar', 'Recomeçar', 'Recomeçar o sorteio (todos os números voltam)', 'aula-opcao');
    ui.sorteioMenu.appendChild(elem('label', { cls: 'aula-rotulo', texto: 'Números de chamada de 1 a', attrs: { for: 'aulaSorteioN' } }));
    ui.sorteioMenu.appendChild(ui.sorteioN);
    ui.sorteioMenu.appendChild(ui.sorteioInfo);
    ui.sorteioMenu.appendChild(ui.sorteioRecomecar);
    aoClicar(ui.sorteio, () => sorteio.sortear());
    aoClicar(ui.sorteioMenuBtn, () => alternarMenu(ui.sorteioMenu, ui.sorteioMenuBtn));
    aoClicar(ui.sorteioRecomecar, () => sorteio.recomecar());
    ui.sorteioN.addEventListener('change', () => sorteio.definirN(ui.sorteioN.value));
    const caixaSorteio = elem('div', { cls: 'aula-caixa' }, [ui.sorteio, ui.sorteioMenuBtn, ui.sorteioMenu]);

    const ferramentas = elem('div', { cls: 'aula-grupo aula-ferramentas' }, [caixaRelogio, caixaSorteio]);
    // Tela cheia só onde existe (no iPhone não existe: o botão não aparece).
    const raiz = doc.documentElement;
    if (raiz && (raiz.requestFullscreen || raiz.webkitRequestFullscreen)) {
      ui.telaCheia = botao('aulaTelaCheia', '⛶', 'Tela cheia (tecla F)', 'aula-icone');
      aoClicar(ui.telaCheia, telaCheia);
      ferramentas.appendChild(ui.telaCheia);
    }
    ui.sair = botao('aulaSair', '✕', 'Sair do modo aula (Esc)', 'aula-icone aula-sair');
    aoClicar(ui.sair, () => sair());
    ui.barra.appendChild(nav);
    ui.barra.appendChild(ferramentas);
    ui.barra.appendChild(ui.sair);
    doc.body.appendChild(ui.barra);

    // Número sorteado, grande no centro (3 s ou até tocar).
    ui.sorteado = elem('div', { id: 'aulaSorteado', cls: 'aula-sorteado', attrs: { role: 'status', 'aria-live': 'assertive' } });
    ui.sorteado.hidden = true;
    ui.sorteadoRot = elem('span', { cls: 'aula-sorteado-rot', texto: 'Número de chamada' });
    ui.sorteadoNum = elem('span', { id: 'aulaSorteadoNum', cls: 'aula-sorteado-num' });
    ui.sorteadoNota = elem('span', { id: 'aulaSorteadoNota', cls: 'aula-sorteado-nota' });
    ui.sorteado.appendChild(ui.sorteadoRot);
    ui.sorteado.appendChild(ui.sorteadoNum);
    ui.sorteado.appendChild(ui.sorteadoNota);
    ui.sorteado.addEventListener('click', esconderSorteado);
    doc.body.appendChild(ui.sorteado);

    // Toque fora de um menu aberto fecha o menu.
    doc.addEventListener('pointerdown', (e) => {
      [[ui.relogioMenu, ui.relogioMenuBtn], [ui.sorteioMenu, ui.sorteioMenuBtn]].forEach(([m, b]) => {
        if (m.hidden || !m.contains || !e || !e.target) return;
        if (!m.contains(e.target) && !(b.contains && b.contains(e.target))) fecharMenu(m, b);
      });
    });
    doc.addEventListener('keydown', aoTeclar, true);
    const fsMudou = () => { if (ui.telaCheia) rotular(ui.telaCheia, emTelaCheia() ? 'Sair da tela cheia (tecla F)' : 'Tela cheia (tecla F)'); };
    doc.addEventListener('fullscreenchange', fsMudou);
    doc.addEventListener('webkitfullscreenchange', fsMudou);
    // ao girar o celular, mudar a janela ou entrar em tela cheia, o cartão volta a caber
    let tCaber = null;
    if (typeof window.addEventListener === 'function') window.addEventListener('resize', () => {
      if (!ativo) return;
      if (tCaber) clearTimeout(tCaber);
      tCaber = setTimeout(() => { tCaber = null; caberCartao(); }, 150);
    });
  }

  function alternarMenu(m, b) {
    const abrir = m.hidden;
    fecharMenus();
    if (abrir) {
      m.hidden = false; b.setAttribute('aria-expanded', 'true');
      if (m === ui.sorteioMenu) sorteio.mostrarInfo();
      if (m === ui.relogioMenu) cronometro.mostrar();
    }
  }
  function fecharMenu(m, b) { m.hidden = true; b.setAttribute('aria-expanded', 'false'); }
  function fecharMenus() { fecharMenu(ui.relogioMenu, ui.relogioMenuBtn); fecharMenu(ui.sorteioMenu, ui.sorteioMenuBtn); }
  function algumMenuAberto() { return !ui.relogioMenu.hidden || !ui.sorteioMenu.hidden; }

  function podeTelaCheia() { const r = doc.documentElement; return !!(r && (r.requestFullscreen || r.webkitRequestFullscreen)); }
  function emTelaCheia() { return !!(doc.fullscreenElement || doc.webkitFullscreenElement); }
  function telaCheia() {
    const raiz = doc.documentElement;
    if (emTelaCheia()) { (doc.exitFullscreen || doc.webkitExitFullscreen || function () {}).call(doc); return; }
    const f = raiz.requestFullscreen || raiz.webkitRequestFullscreen;
    if (f) { const p = f.call(raiz); if (p && p.catch) p.catch(() => {}); }
  }

  // ---------------- perguntas e passos ----------------
  function pergunta() { return lista[indice]; }
  function prepararAtual() { const q = pergunta(); if (q && q.preparar) seguro(() => q.preparar(), 'preparar ' + q.id); feito = false; mudou = ''; }
  function fazerAtual() {
    const q = pergunta();
    if (!q || feito) return;
    const t = q.fazer ? seguro(() => q.fazer(), 'fazer ' + q.id) : '';
    mudou = t == null ? '' : String(t);
    feito = true;
  }
  function carregarAba() {
    aba = op.abaAtual ? seguro(() => op.abaAtual(), 'abaAtual') : null;
    lista = (op.perguntas && op.perguntas[aba]) || [];
    indice = 0; passo = 1; feito = false; mudou = '';
    if (lista.length) prepararAtual();
    desenhar();
  }
  function irPara(i, p) {
    indice = i; passo = 1;
    prepararAtual();
    if (p === 3) { fazerAtual(); passo = 3; }
    desenhar();
  }
  function avancar() {
    if (!ativo || !lista.length) return;
    if (passo === 1) { fazerAtual(); passo = 2; }
    else if (passo === 2) { fazerAtual(); passo = 3; }
    else if (indice < lista.length - 1) { irPara(indice + 1, 1); return; }
    else return;
    desenhar();
  }
  function voltar() {
    if (!ativo || !lista.length) return;
    if (passo === 3) passo = 2;
    else if (passo === 2) { passo = 1; prepararAtual(); }
    else if (indice > 0) { irPara(indice - 1, 3); return; }
    else return;
    desenhar();
  }
  function revelar() {
    if (!ativo || !lista.length || passo === 3) return;
    fazerAtual(); passo = 3;
    desenhar();
  }

  function desenhar() {
    const body = doc.body;
    [1, 2, 3].forEach(n => body.classList.toggle('aula-passo-' + n, ativo && lista.length > 0 && passo === n));
    body.classList.toggle('aula-sem-perguntas', ativo && lista.length === 0);
    const tem = lista.length > 0;
    ui.anterior.hidden = !tem; ui.proxima.hidden = !tem; ui.revelar.hidden = !tem;
    ui.cartao.hidden = !ativo || !tem;
    if (!tem) {
      ui.contador.textContent = 'Sem perguntas nesta aba';
      pedirRender();
      return;
    }
    ui.contador.innerHTML = '<span class="aula-c1">Pergunta ' + (indice + 1) + ' de ' + lista.length + '</span>' +
      '<span class="aula-c-sep" aria-hidden="true"> · </span><span class="aula-c2">Passo ' + passo + ' de 3</span>';
    ui.anterior.disabled = indice === 0 && passo === 1;
    ui.proxima.disabled = indice === lista.length - 1 && passo === 3;
    ui.revelar.disabled = passo === 3;
    ui.passoItens.forEach((li, i) => {
      const atual = i + 1 === passo;
      li.classList.toggle('atual', atual);
      li.classList.toggle('feito', i + 1 < passo);
      if (atual) li.setAttribute('aria-current', 'step'); else li.setAttribute('aria-current', 'false');
    });
    const q = pergunta();
    ui.pergunta.innerHTML = q.pergunta || '';
    const alts = q.alternativas || [];
    ui.alts.hidden = alts.length === 0;
    // Fase 8b: alternativas curtas (até 18 letras: números, equações) ficam em 2 colunas também no celular (css/aula.css):
    // no teste da 8a (celular, passo 2), a alternativa D só se via rolando o cartão.
    const curtas = alts.length > 0 && alts.every(a => String(a).replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '_').length <= 18);
    if (ui.alts.classList) ui.alts.classList.toggle('aula-alts-curtas', curtas);
    ui.alts.innerHTML = alts.map((a, i) => {
      const certa = passo === 3 && i === q.correta;
      const cls = 'aula-alt' + (passo === 3 ? (certa ? ' aula-alt-certa' : ' aula-alt-outra') : '');
      return '<li class="' + cls + '"><span class="aula-letra" aria-hidden="true">' + letra(i) + '</span><span class="aula-alt-txt">' +
        '<span class="sr-only">Alternativa ' + letra(i) + ': </span>' + a + (certa ? ' <b class="aula-selo">✓ certa</b>' : '') + '</span></li>';
    }).join('');
    ui.mudou.hidden = passo !== 2 || !mudou; // no passo 3, o espaço fica para a resposta e o porquê
    ui.mudou.innerHTML = passo >= 2 && mudou ? '<span class="aula-mudou-ico" aria-hidden="true">↻</span> ' + mudou : '';
    ui.resposta.hidden = passo < 3;
    ui.resposta.innerHTML = passo === 3
      ? '<p class="aula-resp"><b>Resposta:</b> ' + (alts.length && q.correta !== undefined ? letra(q.correta) + ') ' : '') + (q.resposta || '') + '</p>' +
        (q.porque ? '<p class="aula-porque"><b>Por quê:</b> ' + q.porque + '</p>' : '')
      : '';
    caberCartao();
    pedirRender();
  }

  // Cartão sem rolagem: com alternativas longas, a letra diminui em passos de 5% até tudo caber
  // (mínimo 70% na TV/notebook; no celular, 80%; e nunca abaixo de 14 px; o que sobrar rola dentro do cartão).
  function caberCartao() {
    const c = ui.cartao;
    if (!c || c.hidden || !c.style || !c.style.setProperty) return;
    let minimo = (window.innerWidth || 1920) <= 760 ? 0.8 : 0.7;
    let ajuste = 1;
    c.style.setProperty('--aula-ajuste', '1');
    // Fase 8b (teste): a letra do cartão nunca fica abaixo de 14 px (no celular, com 0,7–0,8, caía para ~10 px);
    // o que não couber rola dentro do cartão.
    const cs = window.getComputedStyle ? window.getComputedStyle(c) : null, base = cs ? parseFloat(cs.fontSize) : NaN;
    if (base > 0) minimo = Math.min(1, Math.max(minimo, 14 / base));
    for (let i = 0; i < 8 && ajuste > minimo + 1e-9; i++) {
      const sh = c.scrollHeight, ch = c.clientHeight;
      if (!(sh > ch + 1)) break;
      ajuste = Math.max(minimo, Math.round((ajuste - 0.05) * 100) / 100);
      c.style.setProperty('--aula-ajuste', String(ajuste));
    }
  }

  // ---------------- entrar / sair ----------------
  let telaCheiaAntes = false;
  function entrar() {
    if (!op || ativo) return;
    ativo = true;
    telaCheiaAntes = emTelaCheia(); // se o professor já estava em tela cheia, sair da aula não a desliga
    doc.body.classList.add('modo-aula');
    ui.entrar.setAttribute('aria-pressed', 'true');
    ui.entrarTexto.textContent = 'Sair da aula';
    rotular(ui.entrar, 'Sair do modo aula (tecla A ou Esc)');
    ui.barra.hidden = false;
    if (op.aoEntrar) seguro(() => op.aoEntrar(), 'aoEntrar');
    carregarAba();
    cronometro.mostrar();
  }
  function sair() {
    if (!ativo) return;
    ativo = false;
    fecharMenus();
    esconderSorteado();
    cronometro.pausar();
    ['modo-aula', 'aula-passo-1', 'aula-passo-2', 'aula-passo-3', 'aula-sem-perguntas'].forEach(c => doc.body.classList.remove(c));
    ui.entrar.setAttribute('aria-pressed', 'false');
    ui.entrarTexto.textContent = 'Modo aula';
    rotular(ui.entrar, 'Modo aula (tecla A)');
    ui.barra.hidden = true;
    ui.cartao.hidden = true;
    if (emTelaCheia() && !telaCheiaAntes) telaCheia();
    if (op.aoSair) seguro(() => op.aoSair(), 'aoSair');
    pedirRender();
  }
  function alternar() { if (ativo) sair(); else entrar(); }

  // ---------------- teclado ----------------
  function aoTeclar(e) {
    if (!op || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    const t = e.target || {};
    const tag = t.tagName || '';
    const parar = () => { if (e.preventDefault) e.preventDefault(); if (e.stopPropagation) e.stopPropagation(); };
    // Slider, caixa de marcar e afins não recebem texto: com o modo aula ligado, as teclas da aula
    // (passador de slides: PageUp/PageDown/setas) valem também com o foco neles; o foco sai do
    // controle para a próxima tecla não mexer nele. Em campo de texto/número só PageUp/PageDown.
    const tipo = String(t.type || '').toLowerCase();
    const semTexto = tag === 'INPUT' && /^(range|checkbox|radio|color|button|submit|reset)$/.test(tipo);
    const pagina = k === 'PageDown' || k === 'PageUp';
    // Teclas iguais em todas as páginas: F = tela cheia (como nas listas), A = modo aula.
    const ehA = k === 'a' || k === 'A', ehF = k === 'f' || k === 'F';
    const daAula = pagina || (semTexto && (k === 'ArrowRight' || k === 'ArrowLeft' || ehA || ehF));
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t.isContentEditable) {
      if (k === 'Escape' && ativo && algumMenuAberto()) { fecharMenus(); parar(); return; }
      if (!(ativo && daAula) && !(semTexto && (ehA || ehF))) return;
      if (typeof t.blur === 'function') t.blur();
    }
    if (ehA) { alternar(); parar(); return; }
    if (ehF) { if (podeTelaCheia()) { telaCheia(); parar(); } return; }
    if (!ativo) return;
    // Botão da própria aula (barra, cartão, menus) fica com Enter/Espaço; botão do laboratório que só
    // guardou o foco do clique do mouse (ex.: a aba recém-clicada) não: a tecla é do passador.
    const daUiAula = [ui.barra, ui.cartao, ui.relogioMenu, ui.sorteioMenu, ui.sorteado]
      .some(el => el && typeof el.contains === 'function' && el.contains(t));
    let emBotao = (tag === 'BUTTON' || tag === 'A') && daUiAula;
    if ((tag === 'BUTTON' || tag === 'A') && !daUiAula && (k === 'Enter' || k === ' ' || k === 'Spacebar') && typeof t.blur === 'function') t.blur();
    if (k === 'Escape') {
      if (!ui.sorteado.hidden) esconderSorteado();
      else if (algumMenuAberto()) fecharMenus();
      else sair();
      parar();
    } else if (k === 'ArrowRight' || k === 'PageDown') { avancar(); parar(); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { voltar(); parar(); }
    else if (k === ' ' || k === 'Spacebar') { if (emBotao) return; avancar(); parar(); }
    else if (k === 'Enter') { if (emBotao) return; revelar(); parar(); }
  }

  // ---------------- cronômetro ----------------
  // Usa setInterval de 1 s só enquanto corre. O tempo vem do relógio (performance.now), não da
  // contagem de ticks, para não atrasar se o navegador espaçar os ticks.
  const cronometro = (function () {
    let minutos = 0;      // 0 = livre (progressivo); 1, 3 ou 5 = regressivo
    let acumulado = 0;    // ms já contados antes do início atual
    let inicio = 0;
    let intervalo = null;
    let acabou = false;
    function decorrido() { return acumulado + (intervalo ? agora() - inicio : 0); }
    function segundos() {
      const s = Math.floor(decorrido() / 1000 + 1e-6);
      return minutos ? Math.max(0, minutos * 60 - s) : s;
    }
    function texto(s) { const m = Math.floor(s / 60), r = s % 60; return m + ':' + (r < 10 ? '0' : '') + r; }
    function mostrar() {
      if (!ui.relogio) return;
      const s = segundos();
      const correndo = !!intervalo;
      ui.relogio.textContent = (acabou ? '⏰ ' : (correndo ? '⏸ ' : '▶ ')) + texto(s);
      ui.relogio.classList.toggle('aula-correndo', correndo);
      ui.relogio.classList.toggle('aula-acabou', acabou);
      ui.relogio.setAttribute('aria-pressed', correndo ? 'true' : 'false');
      const tipo = minutos ? 'contagem regressiva de ' + minutos + ' min' : 'livre';
      rotular(ui.relogio, acabou ? 'Tempo esgotado. Toque para recomeçar a contagem'
        : 'Cronômetro (' + tipo + '): ' + texto(s) + (correndo ? ', correndo. Toque para pausar' : ', parado. Toque para iniciar') + '; toque longo zera');
      ui.relogioOpcoes.forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.min) === minutos ? 'true' : 'false'));
    }
    function tique() {
      if (minutos && decorrido() >= minutos * 60000 - 1) {
        acumulado = minutos * 60000; parar(); acabou = true;
      }
      mostrar();
    }
    function parar() { if (intervalo) { acumulado += agora() - inicio; clearInterval(intervalo); intervalo = null; } }
    function iniciar() {
      if (intervalo) return;
      if (acabou) zerar();
      inicio = agora();
      intervalo = setInterval(tique, 1000);
      mostrar();
    }
    function pausar() { parar(); mostrar(); }
    function zerar() { parar(); acumulado = 0; acabou = false; mostrar(); }
    return {
      alternar() { if (intervalo) pausar(); else iniciar(); },
      iniciar, pausar, zerar, mostrar,
      definir(m) { m = Number(m); minutos = [1, 3, 5].indexOf(m) >= 0 ? m : 0; zerar(); },
      segundos, texto: () => texto(segundos()),
      correndo: () => !!intervalo, acabou: () => acabou, modo: () => minutos,
    };
  })();

  // ---------------- sorteio ----------------
  const sorteio = (function () {
    function ler() {
      let d = null;
      try { d = JSON.parse(window.localStorage.getItem(CHAVE) || 'null'); } catch (err) { d = null; }
      const n = d && Number.isInteger(d.n) && d.n >= N_MIN && d.n <= N_MAX ? d.n : N_PADRAO;
      const s = d && Array.isArray(d.sorteados) ? d.sorteados.filter((v, i, a) => Number.isInteger(v) && v >= 1 && v <= n && a.indexOf(v) === i) : [];
      return { n, sorteados: s };
    }
    let dados = ler();
    function gravar() { try { window.localStorage.setItem(CHAVE, JSON.stringify(dados)); } catch (err) { /* sem localStorage: fica só nesta página */ } }
    function mostrarInfo() {
      if (!ui.sorteioInfo) return;
      ui.sorteioN.value = String(dados.n);
      const s = dados.sorteados;
      ui.sorteioInfo.textContent = s.length
        ? 'Já saíram (' + s.length + ' de ' + dados.n + '): ' + s.join(', ')
        : 'Nenhum número saiu ainda (de 1 a ' + dados.n + ').';
    }
    function sortear() {
      let nota = '';
      if (dados.sorteados.length >= dados.n) { dados.sorteados = []; nota = 'Todos já tinham saído: nova rodada.'; }
      const livres = [];
      for (let v = 1; v <= dados.n; v++) if (dados.sorteados.indexOf(v) < 0) livres.push(v);
      const v = livres[Math.floor(Math.random() * livres.length)];
      dados.sorteados.push(v);
      gravar();
      mostrarInfo();
      if (!nota && dados.sorteados.length === dados.n) nota = 'Foi o último: todos já saíram.';
      mostrarSorteado(v, nota);
      return v;
    }
    return {
      sortear, mostrarInfo,
      recomecar() { dados.sorteados = []; gravar(); mostrarInfo(); },
      definirN(n) {
        n = parseInt(n, 10);
        if (isNaN(n)) n = dados.n;
        n = Math.max(N_MIN, Math.min(N_MAX, n));
        dados.n = n;
        dados.sorteados = dados.sorteados.filter(v => v <= n);
        gravar(); mostrarInfo();
      },
      estado: () => ({ n: dados.n, sorteados: dados.sorteados.slice() }),
      recarregar() { dados = ler(); mostrarInfo(); },
    };
  })();
  function mostrarSorteado(v, nota) {
    ui.sorteadoNum.textContent = String(v);
    ui.sorteadoNota.textContent = nota || '';
    ui.sorteado.hidden = false;
    limparTempo(ui.timerSorteado);
    ui.timerSorteado = esperar(esconderSorteado, 3000);
  }
  function esconderSorteado() { if (ui.sorteado) ui.sorteado.hidden = true; limparTempo(ui.timerSorteado); }

  // ---------------- API ----------------
  const aula = {
    iniciar(opcoes) {
      if (op) return aula; // uma vez por página
      op = opcoes || {};
      montar();
      cronometro.mostrar();
      sorteio.mostrarInfo();
      return aula;
    },
    trocouAba() { if (ativo) carregarAba(); },
    entrar, sair, alternar, avancar, voltar, revelar,
    estado() {
      const q = pergunta();
      return { ativo, aba, indice, total: lista.length, passo, id: q ? q.id : null, mudou };
    },
    cronometro, sorteio,
  };
  Object.defineProperty(aula, 'ativo', { get: () => ativo, enumerable: true });
  Lab.aula = aula;
})();
