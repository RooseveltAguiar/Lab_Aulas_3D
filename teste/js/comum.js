/* Utilitários comuns dos Laboratórios 3D (carregar antes do script de cada laboratório).
   Tudo fica em window.Lab, para não colidir com o código de cada página. */
(function () {
  'use strict';

  const MENOS = '\u2212'; // sinal de menos tipográfico (−)

  // Arredonda sem o erro de ponto flutuante (ex.: 1.005 → 1.01).
  function arred(n, casas) {
    const f = Math.pow(10, casas);
    return Math.round((n + Number.EPSILON * Math.sign(n)) * f) / f;
  }

  /**
   * Formata um número em português do Brasil: vírgula decimal, ponto de milhar,
   * sinal de menos tipográfico e nunca "−0".
   * @param {number} n
   * @param {number} [casas=2] casas decimais
   * @param {object} [op] { enxuto: true } remove zeros finais (2,50 → 2,5; 3,00 → 3)
   */
  function fmt(n, casas, op) {
    if (casas === undefined) casas = 2;
    op = op || {};
    if (!isFinite(n)) return n > 0 ? '∞' : (n < 0 ? MENOS + '∞' : '—');
    let v = arred(n, casas);
    if (Object.is(v, -0) || v === 0) v = 0;
    let s = Math.abs(v).toLocaleString('pt-BR', {
      minimumFractionDigits: op.enxuto ? 0 : casas,
      maximumFractionDigits: casas,
      useGrouping: op.milhar !== false
    });
    return (v < 0 ? MENOS : '') + s;
  }

  // Igual a fmt, com zeros finais removidos.
  function fmtE(n, casas) { return fmt(n, casas === undefined ? 2 : casas, { enxuto: true }); }

  // Número com sinal explícito, para termos de expressão: "+ 3", "− 2,5".
  function termo(n, casas) {
    const s = fmtE(Math.abs(n), casas);
    return (n < 0 ? MENOS + ' ' : '+ ') + s;
  }

  // Número entre parênteses quando negativo, para substituições: (−2)², 3·(−1,5).
  function par(n, casas) {
    const s = fmtE(n, casas);
    return n < 0 ? '(' + s + ')' : s;
  }

  // Par ordenado no padrão brasileiro: (2,5; 3).
  function ponto(x, y, casas) {
    return '(' + fmtE(x, casas) + '; ' + fmtE(y, casas) + ')';
  }

  function pct(n, casas) { return fmtE(n, casas === undefined ? 2 : casas) + '%'; }

  function moeda(n) {
    return (n < 0 ? MENOS : '') + 'R$ ' + Math.abs(arred(n, 2)).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function mdc(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const t = b; b = a % b; a = t; } return a; }
  function mmc(a, b) { return a && b ? Math.abs(a * b) / mdc(a, b) : 0; }

  // Fração simplificada como texto: "3/4", "−1/2", "2" (quando inteira).
  function fracao(num, den) {
    if (den === 0) return 'indefinido';
    if (den < 0) { num = -num; den = -den; }
    const g = mdc(num, den) || 1;
    num /= g; den /= g;
    const sinal = num < 0 ? MENOS : '';
    return den === 1 ? sinal + Math.abs(num) : sinal + Math.abs(num) + '/' + den;
  }

  // Aparelho de toque (celular, tablet, lousa digital).
  const toque = window.matchMedia ? window.matchMedia('(pointer: coarse)').matches : false;

  // Resolução de renderização: limitada para não pesar em aparelho modesto.
  function pixelRatio() { return Math.min(window.devicePixelRatio || 1, toque ? 1.5 : 2); }

  // Nome de aba em forma de endereço: 'Função afim (1º grau)' → 'funcao-afim-1o-grau'.
  function slug(t) {
    return String(t).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  // Endereço da lista de questões de um descritor SAMAC (ex.: '9N1' → 'listas.html#lista=d-9n1').
  function urlLista(descritor) { return 'listas.html#lista=d-' + String(descritor).toLowerCase(); }
  // Lê a aba pedida no endereço da página (ex.: 'numeros.html#aba=mmc-e-mdc' → 'mmc-e-mdc').
  function abaDoEndereco() { const m = /(?:^|[#&])aba=([a-z0-9-]+)/.exec(location.hash || ''); return m ? m[1] : null; }

  window.Lab = { MENOS, arred, fmt, fmtE, termo, par, ponto, pct, moeda, mdc, mmc, fracao, toque, pixelRatio, slug, urlLista, abaDoEndereco };
})();
