// Показ формул: экранирование, рендер KaTeX и перенос широких формул на узком экране.
const Formulas = (() => {
  const all = (s, r) => [...r.querySelectorAll(s)];
  // Внутри формул знаки < и & экранируем, иначе браузер примет их за разметку
  // Короткую формулу внутри строки не разрываем и не отрываем от скобок и знаков препинания
  const esc = m => m.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const safe = html => html.replace(/(\$\$[\s\S]+?\$\$)|([(«]?)(\$[^$]+?\$)([),.;:»]*)/g, (m, block, a, f, z) =>
    block ? esc(block) : f.length < 26 ? `<span class="nw">${a}${esc(f)}${z}</span>` : a + esc(f) + z);
  const over = d => d.scrollWidth - d.clientWidth > 1;

  function draw(d, tex) {
    const box = document.createElement('div');
    katex.render(tex, box, { displayMode: true, throwOnError: false });
    if (box.querySelector('.katex-error')) return;
    d.replaceChildren(...box.firstElementChild.childNodes);
  }

  // Места верхнего уровня (вне скобок и окружений): переводы строк и точки возможного переноса
  function scan(s) {
    const nl = [], bp = [];
    let dep = 0, i = 0;
    while (i < s.length) {
      const t = s.slice(i), hit = /^\\([a-zA-Z]+|.)/.exec(t);
      if (hit) {
        const cmd = hit[0], before = s.slice(0, i);
        if (cmd === '\\begin' || cmd === '\\left') dep++;
        else if (cmd === '\\end' || cmd === '\\right') dep--;
        else if (dep === 0) {
          if (cmd === '\\\\') { const o = /^\\\\(\[[^\]]*\])?/.exec(t)[0]; nl.push([i, i + o.length]); i += o.length; continue; }
          if (cmd === '\\quad' || cmd === '\\qquad') bp.push([i, i + cmd.length, 1]);
          else if (cmd === '\\overset') bp.push([i, i, 1]);
          else if (cmd === '\\Rightarrow' || cmd === '\\Leftrightarrow') { if (!before.endsWith('}') || !before.includes('\\overset')) bp.push([i, i, 1]); }
          else if (cmd === '\\text' && /^\\text\{ /.test(t)) bp.push([i, i, 2]);
          else if (cmd === '\\le' || cmd === '\\ge') bp.push([i, i, 2]);
          else if (cmd === '\\ ' && /[,;.:]$/.test(before)) bp.push([i, i + 2, 1]);
        }
        i += cmd.length;
        continue;
      }
      const c = s[i];
      if (c === '{') dep++;
      else if (c === '}') dep--;
      else if (dep === 0) {
        if (t.startsWith('&&')) { nl.push([i, i + 2]); i += 2; continue; }
        if (c === '=' || c === '<' || c === '>') bp.push([i, i, 2]);
        else if (c === '+' || (c === '-' && !/(^|[=<>&,;:]|\\[a-zA-Z]+)\s*$/.test(s.slice(0, i)))) bp.push([i, i, 3]);
      }
      i++;
    }
    return { nl, bp };
  }

  function wrap(d) {
    let src = d.tex.trim();
    const m = /^\\begin\{aligned\}([\s\S]*)\\end\{aligned\}$/.exec(src);
    if (m) src = m[1];
    if (src.startsWith('\\begin{cases}')) return;
    const probe = document.createElement('span');
    probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;left:0;top:0';
    d.append(probe);
    const width = t => {
      katex.render('\\displaystyle ' + t, probe, { throwOnError: false });
      return all('.katex-html > .base', probe).reduce((a, x) => a + x.getBoundingClientRect().width, 0);
    };
    const max = d.clientWidth - 4, lines = [], out = [];
    let p = 0;
    for (const [a, b] of scan(src).nl) { lines.push(src.slice(p, a)); p = b; }
    lines.push(src.slice(p));
    for (let ln of lines) {
      ln = ln.trim().replace(/^&/, '');
      if (!ln) continue;
      let pre = '';
      for (let g = 0; g < 9 && ln; g++) {
        if (width(pre + ln) <= max) break;
        const fits = scan(ln).bp.filter(b => b[0] > 3 && b[1] < ln.length - 1)
          .map(b => ({ b, w: width(pre + ln.slice(0, b[0])) })).filter(x => x.w <= max && x.w > 24);
        if (!fits.length) break;
        let best = null;
        for (const tier of [1, 2, 3]) {
          const x = fits.filter(q => q.b[2] <= tier).pop();
          if (x && (tier === 3 || x.w > max * .38)) { best = x; break; }
        }
        best = best || fits[fits.length - 1];
        out.push(pre + ln.slice(0, best.b[0]));
        ln = ln.slice(best.b[1]).trim();
        pre = '\\quad ';
      }
      if (ln) out.push(pre + ln);
    }
    probe.remove();
    draw(d, '\\begin{aligned}' + out.map(x => '&' + x).join('\\\\') + '\\end{aligned}');
  }

  // Широкая формула: немного уменьшаем, потом переносим, в крайнем случае остаётся прокрутка
  function fit(el) {
    all('.katex-display', el).forEach(d => {
      if (!d.clientWidth) return;
      if (d.wrapped) { draw(d, d.tex); d.wrapped = false; }
      d.style.fontSize = '';
      if (!over(d)) return;
      const r = d.clientWidth / d.scrollWidth;
      d.style.fontSize = Math.max(.84, r * .985) + 'em';
      if (over(d)) {
        const an = d.querySelector('annotation');
        d.tex = d.tex || (an ? an.textContent : '');
        if (d.tex) { wrap(d); d.wrapped = true; }
      }
      if (over(d)) d.style.fontSize = Math.max(.66, .84 * d.clientWidth / d.scrollWidth * .985) + 'em';
    });
  }

  function render(el) {
    renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false });
    fit(el);
  }
  return { safe, fit, render };
})();
