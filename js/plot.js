// Маленькая рисовалка графиков в SVG. Координаты математические: x вправо, y вверх.
function Plot(xr, yr, o = {}) {
  const W = o.w || 460, eq = o.eq !== false, m = 26;
  const kx = (W - 2 * m) / (xr[1] - xr[0]);
  let H = o.h || Math.round(kx * (yr[1] - yr[0]) + 2 * m);
  let ky = (H - 2 * m) / (yr[1] - yr[0]), sx = kx;
  if (eq) { if (!o.h && H > 440) H = 440; ky = Math.min(kx, (H - 2 * m) / (yr[1] - yr[0])); sx = ky; }
  const w = eq ? Math.max(260, Math.round(sx * (xr[1] - xr[0]) + 2 * m)) : W;
  const off = (w - sx * (xr[1] - xr[0])) / 2;
  const X = x => +(off + (x - xr[0]) * sx).toFixed(1), Y = y => +(H - m - (y - yr[0]) * ky).toFixed(1);
  const out = [], top = [];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const path = pts => 'M' + pts.map(p => X(p[0]) + ' ' + Y(p[1])).join('L');
  const samp = (f, a, b, n = 90) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));
  const head = (p, q, c) => { // стрелка в точке q, направление p→q
    const x1 = X(p[0]), y1 = Y(p[1]), x2 = X(q[0]), y2 = Y(q[1]), a = Math.atan2(y2 - y1, x2 - x1), s = 9;
    const pt = d => (x2 - s * Math.cos(a + d)).toFixed(1) + ',' + (y2 - s * Math.sin(a + d)).toFixed(1);
    top.push(`<polygon class="hd ${c}" points="${x2},${y2} ${pt(.42)} ${pt(-.42)}"/>`);
  };
  const P = {
    X, Y, w, H,
    axes(xt = 1, yt = 1, xn = 'x', yn = 'y') {
      const y0 = Math.min(Math.max(0, yr[0]), yr[1]), x0 = Math.min(Math.max(0, xr[0]), xr[1]);
      let g = '';
      if (xt) for (let i = Math.ceil(xr[0] / xt - 1e-9); i * xt <= xr[1] + 1e-9; i++) { const v = +(i * xt).toFixed(4); g += `<path class="gr" d="M${X(v)} ${Y(yr[0])}V${Y(yr[1])}"/>`; if (v) top.push(`<text class="tk" x="${X(v)}" y="${Y(y0) + 15}" text-anchor="middle">${String(v).replace('.', ',').replace('-', '−')}</text>`); }
      if (yt) for (let i = Math.ceil(yr[0] / yt - 1e-9); i * yt <= yr[1] + 1e-9; i++) { const v = +(i * yt).toFixed(4); g += `<path class="gr" d="M${X(xr[0])} ${Y(v)}H${X(xr[1])}"/>`; if (v) top.push(`<text class="tk" x="${X(x0) - 6}" y="${Y(v) + 4}" text-anchor="end">${String(v).replace('.', ',').replace('-', '−')}</text>`); }
      out.unshift(g);
      out.push(`<path class="ax" d="M${X(xr[0]) - 8} ${Y(y0)}H${X(xr[1]) + 14}M${X(x0)} ${Y(yr[0]) + 8}V${Y(yr[1]) - 14}"/>`);
      top.push(`<polygon class="axh" points="${X(xr[1]) + 18},${Y(y0)} ${X(xr[1]) + 9},${Y(y0) - 4} ${X(xr[1]) + 9},${Y(y0) + 4}"/><polygon class="axh" points="${X(x0)},${Y(yr[1]) - 18} ${X(x0) - 4},${Y(yr[1]) - 9} ${X(x0) + 4},${Y(yr[1]) - 9}"/>`);
      top.push(`<text class="an" x="${X(xr[1]) + 12}" y="${Y(y0) - 8}" text-anchor="middle">${xn}</text><text class="an" x="${X(x0) + 9}" y="${Y(yr[1]) - 9}">${yn}</text>`);
      return P;
    },
    poly(pts, c = 'fill') { out.push(`<path class="${c}" d="${path(pts)}Z"/>`); return P; },
    area(a, b, lo, hi, c = 'fill') { return P.poly([...samp(x => [x, lo(x)], a, b), ...samp(x => [x, hi(x)], b, a)], c); },
    areaX(c0, d, l, r, c = 'fill') { return P.poly([...samp(y => [l(y), y], c0, d), ...samp(y => [r(y), y], d, c0)], c); },
    sector(al, be, r1, r2, c = 'fill') { return P.poly([...samp(t => [r1(t) * Math.cos(t), r1(t) * Math.sin(t)], al, be), ...samp(t => [r2(t) * Math.cos(t), r2(t) * Math.sin(t)], be, al)], c); },
    fn(f, a = xr[0], b = xr[1], c = 'c1') { // там, где f(x) = NaN, линия прерывается
      let d = '', on = false; samp(x => [x, f(x)], a, b, 280).forEach(p => { if (Number.isNaN(p[1])) { on = false; return; } d += (on ? 'L' : 'M') + X(p[0]) + ' ' + Y(p[1]); on = true; });
      out.push(`<path class="ln ${c}" d="${d}"/>`); return P;
    },
    fx(g, a = yr[0], b = yr[1], c = 'c1') { out.push(`<path class="ln ${c}" d="${path(samp(y => [g(y), y], a, b, 140))}"/>`); return P; },
    par(fx, fy, a, b, c = 'c1', arrows = 0) {
      const f = t => [fx(t), fy(t)]; out.push(`<path class="ln ${c}" d="${path(samp(f, a, b, 160))}"/>`);
      for (let i = 1; i <= arrows; i++) { const t = a + (b - a) * (i - .45) / arrows, e = (b - a) / 200; head(f(t - e), f(t), c); }
      return P;
    },
    seg(x1, y1, x2, y2, c = 'c1') { out.push(`<path class="ln ${c}" d="M${X(x1)} ${Y(y1)}L${X(x2)} ${Y(y2)}"/>`); return P; },
    arrow(x1, y1, x2, y2, c = 'c1', at = 1) { P.seg(x1, y1, x2, y2, c); head([x1, y1], [x1 + (x2 - x1) * at, y1 + (y2 - y1) * at], c); return P; },
    dot(x, y, s = '', dx = 8, dy = -8, c = '') { top.push(`<circle class="dt ${c}" cx="${X(x)}" cy="${Y(y)}" r="4.5"/>`); if (s) P.txt(x, y, s, dx, dy); return P; },
    hole(x, y) { top.push(`<circle class="ho" cx="${X(x)}" cy="${Y(y)}" r="5.5"/>`); return P; },
    txt(x, y, s, dx = 0, dy = 0, c = '', an = 'start') { top.push(`<text class="lb ${c}" x="${X(x) + dx}" y="${Y(y) + dy}" text-anchor="${an}">${esc(s)}</text>`); return P; },
    raw(s) { out.push(s); return P; },
    svg(label = 'Рисунок к задаче') { return `<svg viewBox="0 0 ${w} ${H}" style="max-width:${w}px" role="img" aria-label="${esc(label)}">${out.join('')}${top.join('')}</svg>`; }
  };
  return P;
}
