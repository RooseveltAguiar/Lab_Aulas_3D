/* Tela da Matriz de Referência de Matemática – Anos Finais do Ensino Fundamental (SAMAC 2026, item 4.8).
   As 5 unidades (N, A, G, M, P) e os 40 descritores, com os textos do PDF (revisao/MAPA_SAMAC_MATEMATICA.md).
   O laboratório e a aba de cada descritor vêm do campo `lab` das listas (window.LISTAS, js/listas/g*.js):
   é o mesmo vínculo que o botão "Abrir no laboratório" das listas e o bloco Praticar usam.
   Endereço: matriz.html#unidade=N (ou A, G, M, P). Teclas: setas/Home/End nas unidades, letras N A G M P
   ou 1 a 5 para escolher a unidade, F para tela cheia. */
(function () {
  'use strict';

  // ---------- Unidades e descritores (texto do PDF, letra por letra) ----------
  const UNIDADES = [
    { letra: 'N', nome: 'NÚMEROS', descritores: [
      ['9N1', 'Resolver situação-problema utilizando mínimo múltiplo comum ou máximo divisor comum com números naturais.'],
      ['9N2', 'Ordenar ou identificar a localização de números inteiros na reta numérica.'],
      ['9N3', 'Resolver problemas com números inteiros envolvendo suas operações.'],
      ['9N4', 'Identificar fração como representação que pode estar associadas a diferentes significados.'],
      ['9N5', 'Reconhecer as diferentes representações de um número racional, em situação-problema.'],
      ['9N6', 'Identificar frações equivalentes.'],
      ['9N7', 'Reconhecer as representações decimais dos números racionais como extensão do sistema decimal, identificando a existência de "ordens" como décimos, centésimos e milésimos.'],
      ['9N8', 'Ordenar ou identificar a localização de números racionais na reta numérica.'],
      ['9N9', 'Resolver problemas com números racionais envolvendo suas operações.'],
      ['9N10', 'Efetuar cálculos com números irracionais.'],
      ['9N11', 'Resolver problemas que envolvam porcentagens, incluindo os que lidam com acréscimos e decréscimos simples, aplicação de percentuais sucessivos e determinação das taxas percentuais.'],
      ['9N12', 'Resolver problemas envolvendo juros simples.'],
      ['9N13', 'Resolver problemas com números naturais e suas operações.'],
    ] },
    { letra: 'A', nome: 'ÁLGEBRA', descritores: [
      ['9A1', 'Resolver problema que envolva variação proporcional, direta ou inversa, entre grandezas.'],
      ['9A2', 'Identificar uma equação ou inequação do 1º grau que expressa um problema.'],
      ['9A3', 'Identificar a expressão algébrica que expressa uma regularidade observada em sequências de números ou figuras.'],
      ['9A4', 'Calcular o valor numérico de uma expressão algébrica.'],
      ['9A5', 'Resolver situação-problema que envolvam equação do 1º grau.'],
      ['9A6', 'Identificar um sistema de equações do 1º grau que expressa um problema.'],
      ['9A7', 'Resolver situação-problema envolvendo sistema de equações do 1º grau.'],
      ['9A8', 'Inferir uma equação do 2º grau que modela um problema.'],
      ['9A9', 'Resolver situação-problema que envolva equações do 2º grau.'],
      ['9A10', 'Fatorar e simplificar expressões algébricas.'],
    ] },
    { letra: 'G', nome: 'GEOMETRIA', descritores: [
      ['9G1', 'Identificar, representar e analisar a localização e a movimentação de objetos no espaço, utilizando pontos de referência, direções, sentidos e o plano cartesiano.'],
      ['9G2', 'Identificar propriedades entre figuras bidimensionais e tridimensionais relacionando com as suas planificações.'],
      ['9G3', 'Reconhecer ângulos como mudança de direção ou giros, identificando ângulos retos e não retos.'],
      ['9G4', 'Identificar e classificar figuras planas.'],
      ['9G5', 'Reconhecer a conservação ou modificação das propriedades e/ou medidas das figuras construídas por transformações homotéticas.'],
      ['9G6', 'Resolver problemas envolvendo as propriedades dos polígonos.'],
      ['9G7', 'Resolver problemas envolvendo semelhanças de figuras planas.'],
      ['9G8', 'Resolver problemas aplicando o Teorema de Pitágoras.'],
      ['9G9', 'Resolver problemas utilizando as relações métricas do triângulo retângulo.'],
    ] },
    { letra: 'M', nome: 'GRANDEZAS E MEDIDAS', descritores: [
      ['9M1', 'Resolver problema utilizando relações entre as diferentes unidades de medida.'],
      ['9M2', 'Resolver problema utilizando o cálculo do perímetro de figuras planas.'],
      ['9M3', 'Resolver problema envolvendo o cálculo da área de figuras planas.'],
      ['9M4', 'Resolver problemas envolvendo volume de prismas retos e cilindros retos.'],
    ] },
    { letra: 'P', nome: 'PROBABILIDADE E ESTATÍSTICA', descritores: [
      ['9P1', 'Resolver problemas usando média, moda e mediana.'],
      ['9P2', 'Associar informações apresentadas em listas e/ou tabelas aos gráficos que as representam e vice-versa.'],
      ['9P3', 'Resolver problemas envolvendo informações apresentadas em tabelas ou gráficos.'],
      ['9P4', 'Resolver e interpretar situações-problema que envolvam probabilidade de ocorrência simples, por meio da razão entre casos favoráveis e casos possíveis.'],
    ] },
  ];

  // Nome curto de cada laboratório, para dizer aonde o botão leva ("Números › MMC e MDC").
  const NOME_LAB = { 'numeros.html': 'Números', 'algebra.html': 'Álgebra', 'poligonos_3d.html': 'Geometria', 'dados.html': 'Dados e Chance' };

  const Lab = window.Lab || {};
  // (js/comum.js antigo em cache pode não ter slug/urlLista: cópias iguais seguram a página)
  const slug = Lab.slug || (t => String(t).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''));
  const urlLista = Lab.urlLista || (d => 'listas.html#lista=d-' + String(d).toLowerCase());

  // ---------- Vínculos: lidos das listas ----------
  // Para cada descritor: lista (id, título, nº de questões) e laboratório ({ pagina, aba, href, nome } ou null).
  // Se a lista do descritor não carregou, lab fica undefined (nem botão, nem a marca "só lista").
  function montar(listas) {
    const porDescritor = {};
    (listas || []).forEach(l => (l.descritores || []).forEach(d => { if (!porDescritor[d]) porDescritor[d] = l; }));
    return UNIDADES.map(u => {
      const descritores = u.descritores.map(([cod, texto]) => {
        const l = porDescritor[cod];
        let lab;
        if (l) {
          lab = l.lab && l.lab.pagina ? {
            pagina: l.lab.pagina, aba: l.lab.aba || '',
            href: l.lab.pagina + (l.lab.aba ? '#aba=' + slug(l.lab.aba) : ''),
            nome: (NOME_LAB[l.lab.pagina] || l.lab.pagina.replace(/\.html$/, '')) + (l.lab.aba ? ' › ' + l.lab.aba : ''),
          } : null;
        }
        return { cod, texto, lab, lista: { href: urlLista(cod), titulo: l ? l.titulo : '', questoes: l && l.questoes ? l.questoes.length : 0 } };
      });
      return { letra: u.letra, nome: u.nome, descritores, comLab: descritores.filter(d => d.lab).length };
    });
  }

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const plural = (n, um, varios) => n + ' ' + (n === 1 ? um : varios);

  function htmlAba(u, ativa) {
    const n = u.descritores.length;
    return `<button type="button" role="tab" class="unidade${ativa ? ' ativa' : ''}" id="aba-${u.letra}" data-unidade="${u.letra}" ` +
      `aria-selected="${ativa}" aria-controls="painelUnidade" tabindex="${ativa ? 0 : -1}">` +
      `<span class="letra" aria-hidden="true">${u.letra}</span>` +
      `<span class="nome">${esc(u.nome)}</span>` +
      `<span class="conta"><span class="conta-longa">${plural(n, 'descritor', 'descritores')} · ${u.comLab} com laboratório</span>` +
      `<span class="conta-curta" aria-hidden="true">${u.comLab} de ${n} no lab</span></span>` +
      `</button>`;
  }

  function htmlDescritor(d) {
    let acoes = '';
    if (d.lab) {
      acoes += `<a class="btn btn-lab" href="${esc(d.lab.href)}" data-descritor="${d.cod}" aria-label="Abrir no laboratório: ${esc(d.lab.nome)} (${d.cod})">` +
        `<span class="btn-titulo">Abrir no laboratório</span><span class="btn-sub">${esc(d.lab.nome)}</span></a>`;
    } else if (d.lab === null) {
      acoes += `<span class="so-lista">só lista de questões</span>`;
    }
    const sub = d.lista.questoes ? plural(d.lista.questoes, 'questão', 'questões') + (d.lista.titulo ? ' · ' + esc(d.lista.titulo) : '') : '';
    acoes += `<a class="btn btn-lista" href="${esc(d.lista.href)}" data-descritor="${d.cod}" aria-label="Lista de questões do ${d.cod}${d.lista.titulo ? ': ' + esc(d.lista.titulo) : ''}">` +
      `<span class="btn-titulo">Lista de questões</span>${sub ? `<span class="btn-sub">${sub}</span>` : ''}</a>`;
    return `<li class="descritor" id="d-${d.cod}">` +
      `<span class="codigo">${d.cod}</span>` +
      `<p class="texto">${esc(d.texto)}</p>` +
      `<div class="acoes">${acoes}</div></li>`;
  }

  function htmlPainel(u) {
    const n = u.descritores.length;
    return `<h2 class="titulo-unidade" id="tituloUnidade"><span class="letra-grande" aria-hidden="true">${u.letra}</span> ${esc(u.nome)}` +
      `<span class="resumo">${plural(n, 'descritor', 'descritores')} · ${u.comLab} com laboratório · ${n - u.comLab} só com lista</span></h2>` +
      `<ol class="descritores" id="listaDescritores">${u.descritores.map(htmlDescritor).join('')}</ol>`;
  }

  // ---------- Página ----------
  const dados = montar(window.LISTAS);
  const LETRAS = dados.map(u => u.letra);
  const CHAVE = 'lab3d.matriz48.unidade';
  const estado = { unidade: null };
  const $ = id => document.getElementById(id);

  function unidadeDoEndereco() {
    const m = /(?:^|[#&])unidade=([a-z])/i.exec((typeof location !== 'undefined' && location.hash) || '');
    const l = m ? m[1].toUpperCase() : null;
    return LETRAS.indexOf(l) >= 0 ? l : null;
  }
  function unidadeGuardada() {
    try { const l = localStorage.getItem(CHAVE); return LETRAS.indexOf(l) >= 0 ? l : null; } catch (e) { return null; }
  }

  function escolher(letra, op) {
    op = op || {};
    if (LETRAS.indexOf(letra) < 0) return;
    const u = dados[LETRAS.indexOf(letra)];
    const mudou = estado.unidade !== letra;
    estado.unidade = letra;
    LETRAS.forEach(l => {
      const b = $('aba-' + l); if (!b) return;
      const ativa = l === letra;
      b.classList.toggle('ativa', ativa);
      b.setAttribute('aria-selected', String(ativa));
      b.setAttribute('tabindex', ativa ? '0' : '-1');
    });
    const painel = $('painelUnidade');
    if (mudou || op.forcar) {
      painel.innerHTML = htmlPainel(u);
      painel.setAttribute('aria-labelledby', 'aba-' + letra);
    }
    if (op.focar) { const b = $('aba-' + letra); if (b) b.focus(); }
    try { localStorage.setItem(CHAVE, letra); } catch (e) { /* sem armazenamento: segue */ }
    if (op.endereco !== false) {
      const novo = '#unidade=' + letra;
      try { if (location.hash !== novo && history.replaceState) history.replaceState(null, '', novo); } catch (e) { /* arquivo local antigo */ }
    }
  }

  function telaCheia() {
    const d = document;
    if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
    else { const el = d.documentElement; const f = el.requestFullscreen || el.webkitRequestFullscreen; if (f) f.call(el); }
  }

  function iniciar() {
    const abas = $('unidades');
    const inicial = unidadeDoEndereco() || unidadeGuardada() || LETRAS[0];
    abas.innerHTML = dados.map(u => htmlAba(u, u.letra === inicial)).join('');
    // Sem #unidade= no endereço, não reescreve o endereço ao abrir (só ao escolher).
    escolher(inicial, { forcar: true, endereco: !!unidadeDoEndereco() });

    abas.addEventListener('click', e => {
      const b = e.target && e.target.closest ? e.target.closest('[data-unidade]') : null;
      if (b) escolher(b.dataset.unidade);
    });
    // Setas, Home e End movem entre as unidades (padrão de abas acessíveis).
    abas.addEventListener('keydown', e => {
      const i = LETRAS.indexOf(estado.unidade);
      let j = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % LETRAS.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + LETRAS.length) % LETRAS.length;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = LETRAS.length - 1;
      if (j < 0) return;
      e.preventDefault();
      escolher(LETRAS[j], { focar: true });
    });
    // Atalhos da página: letra da unidade ou 1 a 5; F = tela cheia (como nos laboratórios e nas listas).
    document.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = String(e.key || '');
      if (k.length !== 1) return;
      if (k === 'f' || k === 'F') { e.preventDefault(); telaCheia(); return; }
      let l = null;
      if (LETRAS.indexOf(k.toUpperCase()) >= 0) l = k.toUpperCase();
      else if (k >= '1' && k <= String(LETRAS.length)) l = LETRAS[+k - 1];
      if (!l) return;
      e.preventDefault();
      const foco = document.activeElement;
      escolher(l, { focar: !!(foco && foco.getAttribute && foco.getAttribute('role') === 'tab') });
    });
    window.addEventListener('hashchange', () => { const l = unidadeDoEndereco(); if (l && l !== estado.unidade) escolher(l, { endereco: false }); });
    const bt = $('btnTela'); if (bt) bt.addEventListener('click', telaCheia);
  }

  window.__matriz = { UNIDADES, NOME_LAB, montar, dados, estado, escolher, htmlPainel, htmlAba };
  iniciar();
})();
