// Экраны и прогресс. Прогресс хранится в браузере (localStorage), между устройствами переносится кодом.
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#main'), KEY = 'vyshmat';
const blank = () => ({ done: {}, solved: {}, cards: {}, exams: [] });
let st = blank();
try { st = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* хранилище недоступно */ }
const save = () => { track(); try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* без сохранения */ } };
const dstr = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => dstr(new Date());
const at = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const gap = (a, b) => Math.round((at(b) - at(a)) / 864e5);
const pl = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? b : c;
const MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'], WD = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
const nice = s => { const d = at(s); return d.getDate() + ' ' + MON[d.getMonth()]; };
const TH = Object.fromEntries(THEORY.map(t => [t.id, t])), PR = Object.fromEntries(PROBLEMS.map(p => [p.id, p])), TY = Object.fromEntries(TYPES.map(t => [t.id, t]));
const ofType = id => PROBLEMS.filter(p => p.type === id);
const training = id => ofType(id).slice(1).filter(p => !p.extra); // первая задача вида разобрана как пример, отметки у неё нет
const extra = id => ofType(id).filter(p => p.extra);
const extraName = (p, n) => `Дополнительная задача ${n}${p.src === 'Дополнительная задача' ? '' : '. ' + p.src}`;
const weak = () => PROBLEMS.filter(p => st.solved[p.id] === 'bad');

const { safe, fit, render } = Formulas;
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { fit(main); const h = $('.hero svg'); if (h) h.outerHTML = curve().svg; }, 150); });
const show = html => { main.innerHTML = safe(html); render(main); };

/* ---- План ---- */
const low = s => s[0].toLowerCase() + s.slice(1);
const item = i => Array.isArray(i) ? { k: i[0], label: i[1], href: i[2] } : i[0] === 't' ? { k: i, label: (TH[i.slice(2)].proof ? 'Доказательство: ' : 'Теория: ') + TH[i.slice(2)].title, href: i } : { k: i, label: 'Задачи: ' + low(TY[i.slice(2)].title), href: i };
const isDone = k => !!st.done[k] || (k.startsWith('k-') && training(k.slice(2)).every(p => st.solved[p.id] === 'ok'));
const row = i => `<label class="chk ${isDone(i.k) ? 'on' : ''}"><input type="checkbox" data-done="${i.k}" ${isDone(i.k) ? 'checked' : ''}><span>${i.label}</span></label><a class="go" href="#${i.href}" aria-label="Открыть: ${i.label}">Открыть</a>`;
const uses = id => USES[id] ? `Опирается на: ${USES[id].map(([k, s]) => `<a href="#t-${k}">${s}</a>`).join(', ')}.` : '';
const rows = a => `<ul class="todo">${a.map(i => `<li>${row(i)}${i.k[0] === 't' && uses(i.k.slice(2)) ? `<small class="uses">${uses(i.k.slice(2))}</small>` : ''}</li>`).join('')}</ul>`;
// Отметить или снять весь вид задач. Прежние отметки запоминаются: случайное нажатие их не сотрёт
function setType(id, on) {
  const a = ofType(id).slice(1), k = 'k-' + id; st.prev = st.prev || {};
  if (on) { st.prev[id] = Object.fromEntries(a.filter(p => st.solved[p.id]).map(p => [p.id, st.solved[p.id]])); st.done[k] = 1; a.forEach(p => st.solved[p.id] = 'ok'); }
  else { delete st.done[k]; (st.prev[id] ? a : training(id)).forEach(p => delete st.solved[p.id]); Object.assign(st.solved, st.prev[id]); delete st.prev[id]; }
}
// st.days: в какой день выполнен каждый пункт плана, по этим датам строится линия «вы»
function track() {
  const first = !st.days, td = today();
  if (first) { st.days = {}; TYPES.forEach(t => { if (!st.done['k-' + t.id]) return; const bad = weak().filter(p => p.type === t.id); setType(t.id, true); bad.forEach(p => st.solved[p.id] = 'bad'); }); }
  PLAN.forEach(d => d[2].map(item).forEach(({ k }) => { if (!isDone(k)) delete st.days[k]; else if (!st.days[k]) st.days[k] = first && d[0] < td ? d[0] : td; }));
}
function curve() {
  const W = Math.max(320, main.clientWidth), H = 230, l = 20, r = 20, b = 30, t = 28, n = PLAN.length, X = i => l + (W - l - r) * i / n, all = PLAN.reduce((s, d) => s + d[2].length, 0), Y = v => H - b - (H - b - t) * v / all;
  // Точка дня стоит ровно над его датой: день i находится в i + .5
  let s = 0; const plan = [[0, 0], ...PLAN.map((d, i) => [i + .5, s += d[2].length])];
  const dates = PLAN.flatMap(d => d[2]).map(item).filter(i => isDone(i.k)).map(i => st.days[i.k]), done = dates.length, now = Math.min(n - 1, gap(PLAN[0][0], today()));
  const me = [[0, 0]]; for (let i = 0; i <= now; i++) me.push([i + .5, i === now ? done : dates.filter(x => x <= PLAN[i][0]).length]);
  const pth = a => 'M' + a.map(p => X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('L');
  let g = ''; for (let x = 0; x <= W; x += 19) g += `<path class="bg" d="M${x} 0V${H}"/>`; for (let y = 1; y <= H; y += 19) g += `<path class="bg" d="M0 ${y}H${W}"/>`;
  const lab = PLAN.map((d, i) => i % 4 === 0 && i < n - 2 || i === n - 1 ? `<text x="${X(i + .5)}" y="${H - 9}" text-anchor="middle">${at(d[0]).getDate()}.${String(at(d[0]).getMonth() + 1).padStart(2, '0')}</text>` : '').join('');
  // Подпись «вы»: над линией, если план выполнен, иначе под ней
  const [mx, my] = me[me.length - 1], px = X(mx), py = Y(my), ahead = now < 0 || done >= plan[now + 1][1], right = !ahead && px < W - 60;
  const you = `<text class="hl" x="${px + (right ? 13 : -9)}" y="${py + (ahead ? -9 : right ? 5 : 22)}" text-anchor="${right || px < 40 && ahead ? 'start' : 'end'}">вы</text>`;
  const pi = now > n - 6 ? 9 : n, name = `<text class="hl" x="${X(plan[pi][0])}" y="${Y(plan[pi][1]) + 26}" text-anchor="end">план</text>`;
  return { all, done, svg: `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="График подготовки: выполнено ${done} из ${all}">${g}<path class="pa" d="${pth(plan)}L${X(n - .5)} ${Y(0)}Z"/><path class="pl" d="${pth(plan)}"/><path class="me" d="${pth(me)}"/><circle class="md" cx="${px}" cy="${py}" r="7"/>${lab}${name}${you}</svg>` };
}
function planView() {
  const td = today(), left = gap(td, EXAM_DAY), c = curve(), cur = PLAN.find(d => d[0] === td), late = PLAN.filter(d => d[0] < td).flatMap(d => d[2]).map(item).filter(i => !isDone(i.k)), next = PLAN.find(d => d[0] > td);
  const head = left > 0 ? `${left} ${pl(left, 'день', 'дня', 'дней')} до экзамена` : left === 0 ? 'Экзамен сегодня' : 'Экзамен прошёл';
  show(`<header class="hero"><div class="in"><h1>${head}</h1><p>12 января. Выполнено ${c.done} из ${c.all} ${pl(c.all, 'пункта', 'пунктов', 'пунктов')} плана.</p></div>${c.svg}</header>
  <div class="page two"><section>
    <h2>${cur ? 'Сегодня: ' + low(cur[1]) : left === 0 ? 'Перед экзаменом' : left < 0 ? 'План завершён' : 'До начала плана'}</h2>
    ${cur ? (cur[2].length ? rows(cur[2].map(item)) : '<p>Сегодня по плану отдых.</p>') : left === 0 ? '<p>Пролистайте <a href="#theory">краткие записи</a>. Удачи!</p>' : left > 0 && next ? `<p>План начинается ${nice(next[0])}. Можно начать раньше:</p>${rows(next[2].map(item))}` : ''}
    ${late.length ? `<h2>Догнать (${late.length})</h2><p class="mut">Из прошлых дней. Берите по одному-два пункта, когда есть время.</p>${rows(late)}` : ''}
    <h2>Повторение</h2><p>${dueCards().length ? `К повторению ${dueCards().length} ${pl(dueCards().length, 'карточка', 'карточки', 'карточек')}. <a href="#cards">Начать</a>` : 'Карточек к повторению сейчас нет. <a href="#cards">Открыть все карточки</a>'}</p>
    <h2>Слабые места${weak().length ? ` (${weak().length})` : ''}</h2>${weak().length ? `<ul class="weak">${weak().map(p => `<li><a href="#p-${p.id}">${TY[p.type].title}</a><small>${p.extra ? extraName(p, extra(p.type).indexOf(p) + 1) : `Задача ${training(p.type).indexOf(p) + 1}. ${p.src}`}</small></li>`).join('')}</ul><p class="mut">Решите задачу снова и нажмите «Решено верно», тогда она уйдёт из списка.</p>` : '<p class="mut">Здесь соберутся задачи, которые вы отметите «Повторить позже».</p>'}
  </section><section><h2>Весь план</h2><p class="mut">Сначала все 10 доказательств, потом 17 вопросов для собеседования. Часов нет специально: время решаете вы. Невыполненное само перейдёт в список «Догнать».</p>
    ${PLAN.map(d => { const it = d[2].map(item), k = it.filter(i => isDone(i.k)).length; return `<details class="day ${d[0] === td ? 'now' : ''}" ${d[0] === td ? 'open' : ''}><summary><b>${nice(d[0])}, ${WD[at(d[0]).getDay()]}</b><span>${d[1]}</span><i>${it.length ? k + '/' + it.length : ''}</i></summary>${it.length ? rows(it) : '<p class="mut">Ничего не запланировано.</p>'}</details>`; }).join('')}
    <div class="day last"><b>12 января, вт</b><span>Экзамен</span></div></section></div>`);
}

/* ---- Теория ---- */
const tstat = id => st.done['t-' + id] ? 'know' : st.cards[id] ? 'learn' : '';
function theoryView() {
  const li = t => `<li class="${tstat(t.id)}"><a href="#t-${t.id}"><b>${t.n}</b><span>${t.title}</span>${tstat(t.id) === 'know' ? '<em>знаю</em>' : ''}</a></li>`;
  const sec = (name, pr) => { const a = THEORY.filter(t => !!t.proof === pr), k = a.filter(t => st.done['t-' + t.id]).length; return `<section><h2>${name}</h2><p class="mut">Знаю ${k} из ${a.length}</p>${['int', 'ser'].map(p => `<h3>${p === 'int' ? 'Интегралы функций многих переменных' : 'Ряды'}</h3><ol class="qs">${a.filter(t => t.part === p).map(li).join('')}</ol>`).join('')}</section>`; };
  show(`<div class="page"><h1>Теория</h1><p class="lead">27 вопросов из перечня. В каждом полный ответ с пояснениями, краткая запись для запоминания и самопроверка.</p><p class="rule"><b>Без теории экзамен не сдать.</b> В билете два вопроса по ${MAX_PT} баллов, оба с доказательством, то есть из первых десяти. За них нужно набрать минимум ${PARTS[0].min} из ${PARTS[0].max}. Остальные 17 вопросов в билет не входят, но их могут задать на собеседовании.</p><div class="two">${sec('С доказательством: в билете', true)}${sec('Без доказательства: для собеседования', false)}</div></div>`);
}
function vizHtml(v) { return `<figure class="viz" data-viz="${v}"><div class="pic"></div><figcaption aria-live="polite"></figcaption><div class="ctl">${VIZ[v].ctl.map(c => c.opts ? `<fieldset><legend>${c.label}</legend>${c.opts.map((o, i) => `<label class="seg"><input type="radio" name="${v}-${c.k}" value="${o[0]}" data-k="${c.k}" ${i ? '' : 'checked'}><span>${o[1]}</span></label>`).join('')}</fieldset>` : `<label class="rg"><span>${c.label}: <output>${String(c.val).replace('.', ',')}</output></span><input type="range" id="${v}-${c.k}" data-k="${c.k}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.val}"></label>`).join('')}</div></figure>`; }
function vizRun(root) {
  $$('.viz', root).forEach(f => { const v = VIZ[f.dataset.viz], s = Object.fromEntries(v.ctl.map(c => [c.k, c.val])); const draw = () => { const r = v.draw(s); $('.pic', f).innerHTML = r.svg; $('figcaption', f).textContent = r.note; }; draw();
    f.addEventListener('input', e => { const k = e.target.dataset.k; if (!k) return; s[k] = e.target.type === 'range' ? +e.target.value : e.target.value; if (e.target.type === 'range') $('output', e.target.parentNode).textContent = e.target.value.replace('.', ','); draw(); }); });
}
let tab = 'full';
function questionView(id) {
  const t = TH[id], i = THEORY.indexOf(t), pv = THEORY[i - 1], nx = THEORY[i + 1], kn = !!st.done['t-' + id];
  const task = TYPES.filter(y => y.theory.includes(id));
  const body = tab === 'full' ? `${vizHtml(t.viz)}<div class="txt">${t.full}</div>` : tab === 'brief' ? `<p class="mut">Этой записи достаточно для ответа. Перепишите её по памяти, затем сверьте.</p><div class="brief">${t.brief}</div>`
    : `<div class="self"><p>Закройте тетрадь и ${t.proof ? 'запишите формулировку и доказательство' : 'запишите ответ'} по памяти. Потом сверяйтесь.</p>${t.proof ? `<div class="txt reveal">${t.full}</div><p><button class="btn" data-act="step">Показать формулировку</button></p>` : `<div class="brief" hidden>${t.brief}</div><p><button class="btn" data-act="answer">Показать ответ</button></p>`}</div>`;
  show(`<article class="page narrow"><p class="crumb"><a href="#theory">Теория</a> · ${t.proof ? 'с доказательством' : 'без доказательства'}, вопрос ${t.n}</p><h1>${t.title}</h1>${t.proof ? `<p class="mut">${uses(id)}</p>` : ''}
    <div class="tabs" role="tablist">${[['full', 'Полностью'], ['brief', 'Кратко'], ['self', 'Проверка']].map(([k, l]) => `<button role="tab" aria-selected="${tab === k}" data-tab="${k}">${l}</button>`).join('')}</div>
    ${body}
    ${task.length && tab !== 'self' ? `<p class="rel">Задачи на эту тему: ${task.map(y => `<a href="#k-${y.id}">${low(y.title)}</a>`).join('; ')}.</p>` : ''}
    <p class="mut">Источник: ${t.src}.</p>
    <div class="foot"><button class="btn ${kn ? 'ok' : 'pri'}" data-know="${id}">${kn ? 'Знаю ✓ (снять отметку)' : 'Отметить «знаю»'}</button><nav>${pv ? `<a href="#t-${pv.id}">← ${pv.proof ? 'Док-во' : 'Вопрос'} ${pv.n}</a>` : ''}${nx ? `<a href="#t-${nx.id}">${nx.proof ? 'Док-во' : 'Вопрос'} ${nx.n} →</a>` : ''}</nav></div></article>`);
  vizRun(main);
  if (tab === 'self' && t.proof) { const r = $('.reveal'), parts = []; [...r.children].forEach(c => c.classList.contains('steps') ? parts.push(...c.children) : parts.push(c)); parts.forEach(p => p.classList.add('hid')); }
}

/* ---- Задачи ---- */
const cnt = id => training(id).filter(p => st.solved[p.id] === 'ok').length;
function tasksView() {
  show(`<div class="page"><h1>Задачи</h1><p class="lead">В билете три задачи. В образце кафедры это двойной интеграл, криволинейный интеграл и ряд, по нему и указаны номера заданий. Основные задачи взяты из ваших контрольных, образца билета и двух прежних примеров. Для двойных интегралов и формулы Грина есть ещё дополнительные, в том же стиле. Сначала алгоритм и разбор, затем тренировка с пошаговыми подсказками.</p>
  <ol class="types">${TYPES.map(t => { const n = training(t.id).length, k = cnt(t.id); return `<li><a href="#k-${t.id}"><span>${t.title}</span><small>вероятно, задание ${t.slot} в билете</small><i class="bar"><u style="width:${100 * k / n}%"></u></i><em>${k} из ${n}</em></a></li>`; }).join('')}</ol></div>`);
}
const probHtml = (p, open, n) => `<section class="prob ${st.solved[p.id] || ''}" id="p-${p.id}"><p class="src">${p.extra ? extraName(p, n) : n ? 'Задача ' + n + '. ' : ''}${p.extra ? '' : p.src}</p><div class="q">${p.q}</div>${p.fig ? `<details class="fig" ${open ? 'open' : ''}><summary>Рисунок</summary>${p.fig()}</details>` : ''}
  <ol class="sol">${p.steps.map(s => `<li ${open ? '' : 'hidden'}>${s}</li>`).join('')}</ol><div class="ans" ${open ? '' : 'hidden'}><b>Ответ:</b> ${p.ans}</div>
  ${open ? '' : `<div class="acts"><button class="btn" data-act="hint">Подсказка: шаг 1 из ${p.steps.length}</button><button class="btn" data-act="all">Показать решение</button></div><div class="mark" hidden><span>Получилось?</span><button class="btn" data-mark="ok" data-p="${p.id}">Решено верно</button><button class="btn" data-mark="bad" data-p="${p.id}">Повторить позже</button></div>`}</section>`;
function typeView(id) {
  const t = TY[id], a = ofType(id), i = TYPES.indexOf(t), nx = TYPES[i + 1];
  show(`<article class="page narrow"><p class="crumb"><a href="#tasks">Задачи</a> · вероятно, задание ${t.slot} в билете</p><h1>${t.title}</h1>
    <h2>Как решать</h2><div class="txt">${t.algo.join('')}</div><p class="rel">Теория: ${t.theory.map(x => `<a href="#t-${x}">${low(TH[x].title)}</a>`).join('; ')}.</p>
    <h2>Разбор</h2>${probHtml(a[0], true)}
    <h2>Тренировка</h2><p class="mut">Решите на бумаге, затем открывайте шаги по одному.</p>${training(id).map((p, j) => probHtml(p, false, j + 1)).join('')}
    ${extra(id).length ? `<h2>Ещё задачи</h2><p class="mut">Здесь задачи из образца билета и задачи, составленные в том же стиле. На отметку о прохождении темы не влияют.</p>${extra(id).map((p, j) => probHtml(p, false, j + 1)).join('')}` : ''}
    <div class="foot"><button class="btn ${isDone('k-' + id) ? 'ok' : 'pri'}" data-typedone="k-${id}">${isDone('k-' + id) ? 'Пройдено ✓ (снять отметку)' : 'Отметить все задачи пройденными'}</button><nav>${nx ? `<a href="#k-${nx.id}">${nx.title} →</a>` : ''}</nav></div></article>`);
}

/* ---- Карточки ---- */
const DAYS = [0, 1, 2, 4, 7], dueCards = () => CARDS.filter(c => st.cards[c.id] && st.cards[c.id].due <= today());
let deck = [], group = '';
const pick = g => g === 'due' ? dueCards() : g === 'all' ? CARDS : CARDS.filter(c => c.g === g);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function cardsView() {
  if (!group || !deck.length) {
    const G = [['due', 'К повторению сегодня'], ['p', '10 доказательств'], ['q', '17 вопросов без доказательства'], ['f', 'Формулы'], ['all', 'Все вперемешку']], ended = group && !deck.length; group = '';
    return show(`<div class="page narrow"><h1>Карточки</h1><p class="lead">${ended ? 'Набор пройден. Выберите следующий.' : 'Вспомните ответ, переверните карточку и честно оцените себя. Что забыли, вернётся сегодня; что помните, вернётся через 1, 2, 4 и 7 дней.'}</p><ul class="decks">${G.map(([k, l]) => `<li><button data-deck="${k}" ${pick(k).length ? '' : 'disabled'}><span>${l}</span><em>${pick(k).length}</em></button></li>`).join('')}</ul></div>`);
  }
  const c = deck[0];
  show(`<div class="page narrow"><p class="crumb"><button class="lnk" data-deck="">К наборам</button> · осталось ${deck.length}</p><section class="card"><p class="mut">${c.sub}</p><h1>${c.front}</h1><div class="back" hidden>${c.back}</div></section>
    <div class="flip"><button class="btn pri big" data-act="flip">Показать ответ</button></div><div class="rate" hidden><button class="btn" data-rate="0">Не помню</button><button class="btn" data-rate="1">С трудом</button><button class="btn" data-rate="2">Помню</button></div></div>`);
}
function rate(r) {
  const c = deck.shift(), o = st.cards[c.id] || { box: 0 }, box = r === 0 ? 0 : r === 1 ? 1 : Math.min(4, o.box + 1), d = new Date(); d.setDate(d.getDate() + DAYS[box]);
  st.cards[c.id] = { box, due: dstr(d) }; if (r === 0) deck.splice(Math.min(4, deck.length), 0, c); save(); cardsView();
}

/* ---- Билеты ---- */
let ex = st.ex && st.ex.p.length === 3 ? st.ex : null, tick; // начатый билет переживает перезагрузку страницы; билеты старого формата (8 заданий) не продолжаем
const keep = () => { st.ex = ex; save(); };
const points = a => a.reduce((x, y) => x + (y || 0), 0);
const part = (s, p) => points(s.slice(p.from, p.to));
const threshold = s => PARTS.map(p => { const t = part(s, p), ok = t >= p.min, all = [...Array(p.to - p.from).keys()].every(i => s[p.from + i] != null); return `<span>${p.name}: <b>${t} из ${p.max}</b>. ${ok ? '<span class="pass">Порог пройден.</span>' : all ? `<span class="low">Порог не пройден: нужно минимум ${p.min}.</span>` : `Порог ${p.min}, поставьте баллы за все задания.`}</span>`; }).join('');
const rnd = a => a[Math.floor(Math.random() * a.length)];
function randomTicket() {
  const by = (...ids) => rnd(PROBLEMS.filter(p => ids.includes(p.type) && !(p.type === 'appl' && p.id === 'appl-2'))).id, proof = part => rnd(THEORY.filter(t => t.proof && t.part === part)).id; // один вопрос по интегралам, другой по рядам, как в образце
  return { name: 'Случайный билет', q: [proof('int'), proof('ser')], p: [by('order', 'dec', 'pol', 'area', 'appl'), by('line', 'green', 'free'), by('num', 'abs', 'pow')] };
}
const RULES = `<details class="rules"><summary>Как проходит экзамен</summary><ol>
  <li>Начало в 10:00 или 14:00, по расписанию группы. С собой зачётка или студенческий. Телефон и другие гаджеты должны лежать выключенными в сумке: за гаджет при себе удаляют с неудовлетворительной оценкой.</li>
  <li>Получив билет, можно 5 минут смотреть <b>свой рукописный конспект лекций</b>. Писать в это время нельзя, потом конспект сдают.</li>
  <li>До 45 минут на два вопроса с доказательством. Потом листы собирают.</li>
  <li>До 45 минут на три задачи.</li>
  <li>Собеседование после проверки. Могут попросить пояснить написанное, дать ещё пример или задать вопрос из общего списка, в том числе из вопросов без доказательства. Баллы после беседы могут и повысить, и понизить.</li></ol>
  <p>Нужны оба порога: ${PARTS[0].min} из ${PARTS[0].max} за теорию и ${PARTS[1].min} из ${PARTS[1].max} за задачи. Например, 4 + 16 или 14 + 6 — это «неудовлетворительно», хотя в сумме 20.</p>
  <p>Оценка считается по сумме баллов за семестр и экзамен: 50–69 «удовлетворительно», 70–84 «хорошо», 85–100 «отлично».</p>
  <p class="mut">Источник: правила кафедры, файл от октября 2025 года.</p></details>`;
const failed = e => e.th < PARTS[0].min || e.pr < PARTS[1].min;
function examView() {
  clearInterval(tick);
  if (!ex) return show(`<div class="page narrow"><h1>Пробный билет</h1><p class="lead">Пять заданий, как в образце кафедры: два вопроса с доказательством и три задачи. На теорию 45 минут, на задачи ещё 45. Решайте на бумаге, потом сверьтесь и поставьте себе от 0 до ${MAX_PT} баллов за каждое задание, всего 40.</p><p class="rule"><b>Два порога.</b> Чтобы сдать, нужно минимум ${PARTS[0].min} баллов из ${PARTS[0].max} за теорию и минимум ${PARTS[1].min} из ${PARTS[1].max} за задачи. Одна часть другую не заменяет.</p>${RULES}
    <ul class="decks">${Object.entries(TICKETS).map(([k, t]) => `<li><button data-ticket="${k}"><span>${t.name}</span><em>${t.from}</em></button></li>`).join('')}<li><button data-ticket="r"><span>Случайный билет</span><em>каждый раз новый</em></button></li></ul>
    ${st.exams.length ? `<h2>Ваши результаты</h2><ul class="hist">${[...st.exams].reverse().slice(0, 12).map(e => `<li><span>${nice(e.d)}, ${low(e.n)}</span><i class="bar"><u style="width:${e.s / .4}%"></u></i><b>${e.s} из 40</b>${e.pr === undefined ? '<small>Старый формат: 8 заданий по 5 баллов</small>' : `<small class="${failed(e) ? 'low' : ''}">Теория ${e.th} из ${PARTS[0].max}, задачи ${e.pr} из ${PARTS[1].max}${failed(e) ? ', порог не пройден' : ''}</small>`}</li>`).join('')}</ul>` : ''}</div>`);
  const T0 = ex.t0, q = ex.q.map((id, i) => ({ q: `<p>${ex.t ? ex.t[i] : TH[id].title + ' (с доказательством).'}</p>`, a: `<div class="brief">${TH[id].brief}</div><p><a href="#t-${id}">Полный ответ</a></p>` })).concat(ex.p.map(id => { const p = PR[id]; return { q: `<p class="src">${TY[p.type].title}</p><div>${p.q}</div>`, a: `${p.fig ? p.fig() : ''}<ol class="sol">${p.steps.map(s => `<li>${s}</li>`).join('')}</ol><div class="ans"><b>Ответ:</b> ${p.ans}</div>` }; }));
  show(`<div class="page narrow"><p class="crumb"><button class="lnk" data-act="askexit">Выйти из билета</button></p><div class="ask" hidden><p>Выйти? Время и баллы этого билета не сохранятся.</p><button class="btn" data-ticket="">Выйти</button><button class="btn pri" data-act="stay">Остаться</button></div><div class="exh"><h1>${ex.name}</h1><p id="clock"></p></div>
    <ol class="tk">${q.map((x, i) => `<li><div class="q">${x.q}</div>${ex.end ? `<details><summary>Решение</summary>${x.a}</details><fieldset class="pts"><legend>Баллы</legend>${[...Array(MAX_PT + 1).keys()].map(v => `<label class="seg"><input type="radio" name="s${i}" value="${v}" data-pt="${i}" ${ex.s[i] === v ? 'checked' : ''}><span>${v}</span></label>`).join('')}</fieldset>` : ''}</li>`).join('')}</ol>
    ${ex.end ? `<div class="foot"><p class="total">Итого: <b id="sum">${points(ex.s)}</b> из 40</p><p id="thr" role="status">${threshold(ex.s)}</p><button class="btn pri" data-act="saveex">Сохранить результат</button></div>` : '<button class="btn pri big" data-act="endex">Закончить и свериться</button>'}</div>`);
  const clock = () => { const s = Math.floor(((ex && ex.end || Date.now()) - T0) / 1000), e = $('#clock'); if (e) e.textContent = `Прошло ${Math.floor(s / 60)} мин из ${EXAM_MIN}`; };
  clock(); if (!ex.end) tick = setInterval(clock, 5000);
}

/* ---- Перенос прогресса ---- */
function syncView() {
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(st))));
  show(`<div class="page narrow"><h1>Перенос прогресса</h1><p>Отметки хранятся отдельно на каждом устройстве. Чтобы продолжить на другом, скопируйте код здесь и вставьте его там.</p><h2>Код этого устройства</h2><textarea id="code" readonly rows="4">${code}</textarea><p><button class="btn pri" data-act="copy">Скопировать код</button> <span id="cmsg" role="status"></span></p>
    <h2>Вставить код с другого устройства</h2><textarea id="incode" rows="4" aria-label="Код с другого устройства"></textarea><p><button class="btn" data-act="merge">Добавить к моему прогрессу</button> <span id="imsg" role="status"></span></p>
    <h2>Работа без интернета</h2><p id="off">${offText()}</p><p><b>Android:</b> откройте сайт в Chrome, меню «⋮», «Добавить на главный экран». <b>iPhone:</b> откройте в Safari, кнопка «Поделиться», «На экран „Домой“». <b>Ноутбук:</b> в Chrome или Edge значок установки в адресной строке. После установки один раз откройте сайт со значка при включённом интернете: он сохранится целиком.</p></div>`);
}
let offline = 'wait';
const offText = () => ({ wait: 'Сайт ещё не сохранён на этом устройстве. Подождите несколько секунд при включённом интернете.', ok: 'Готово: сайт сохранён на этом устройстве и откроется без интернета.', no: 'По этому адресу сайт работает только с интернетом. Офлайн-режим есть в версии на GitHub Pages.' })[offline];
const hadSite = 'serviceWorker' in navigator && !!navigator.serviceWorker.controller; // при самой первой установке предлагать обновление не нужно
if (hadSite) {
  navigator.serviceWorker.addEventListener('controllerchange', () => { $('#upd').hidden = false; });
  $('#upd button').addEventListener('click', () => location.reload());
  document.addEventListener('visibilitychange', () => { if (!document.hidden) navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => { /* нет сети */ }); });
}
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && window.top === window) navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => { offline = 'ok'; const o = $('#off'); if (o) o.textContent = offText(); }).catch(() => { offline = 'no'; }); else offline = 'no';

/* ---- Поиск ---- */
const strip = s => safe(s).replace(/<[^>]+>/g, ' ').toLowerCase().replace(/ё/g, 'е');
const IDX = [...THEORY.map(t => ({ h: 't-' + t.id, t: t.title, s: t.proof ? 'Теория, с доказательством' : 'Теория', x: strip(t.title + ' ' + t.full) })), ...TYPES.map(t => ({ h: 'k-' + t.id, t: t.title, s: 'Задачи', x: strip(t.title + ' ' + t.algo.join(' ')) }))];
const find = $('#find'), res = $('#res');
find.addEventListener('input', () => { const w = strip(find.value).split(/\s+/).filter(Boolean).map(s => s.length > 5 ? s.slice(0, -2) : s); if (!w.length) { res.hidden = true; return; }
  const r = IDX.map(i => ({ i, n: w.every(k => i.x.includes(k)) ? 1 + 5 * w.filter(k => strip(i.t).includes(k)).length : 0 })).filter(r => r.n).sort((a, b) => b.n - a.n).slice(0, 8);
  res.innerHTML = r.length ? r.map(({ i }) => `<a href="#${i.h}"><b>${i.t}</b><small>${i.s}</small></a>`).join('') : '<p>Ничего не нашлось. Попробуйте одно слово, например «Лейбниц».</p>'; res.hidden = false; });
document.addEventListener('click', e => { if (!e.target.closest('.search') || e.target.closest('#res a')) { res.hidden = true; if (e.target.closest('#res a')) find.value = ''; } });

/* ---- Маршруты и события ---- */
let last = '';
function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'plan', id = h.slice(2); clearInterval(tick);
  const pr = h.startsWith('p-') && PR[id]; // ссылка на отдельную задачу
  if (h !== last && h.startsWith('t-') && !last.startsWith('t-')) tab = 'full';
  const sec = h.startsWith('t-') ? 'theory' : h.startsWith('k-') || pr ? 'tasks' : h; $$('.nav a').forEach(a => a.setAttribute('aria-current', a.hash === '#' + sec ? 'page' : 'false'));
  if (h.startsWith('t-') && TH[id]) questionView(id); else if (h.startsWith('k-') && TY[id]) typeView(id); else if (pr) typeView(pr.type); else ({ theory: theoryView, tasks: tasksView, cards: cardsView, exam: examView, progress: syncView }[h] || planView)();
  if (pr) $('#p-' + id).scrollIntoView(); else if (h !== last) scrollTo(0, 0); last = h;
}
addEventListener('hashchange', route);
main.addEventListener('change', e => { const d = e.target.dataset; if (d.done) { if (d.done.startsWith('k-')) setType(d.done.slice(2), e.target.checked); else if (e.target.checked) st.done[d.done] = 1; else delete st.done[d.done]; save(); const y = scrollY; planView(); scrollTo(0, y); } if (d.pt) { ex.s[+d.pt] = +e.target.value; keep(); $('#sum').textContent = points(ex.s); $('#thr').innerHTML = threshold(ex.s); } });
main.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset, box = b.closest('.prob');
  if (d.tab) { tab = d.tab; const y = scrollY; route(); scrollTo(0, Math.min(y, $('.tabs').offsetTop - 80)); }
  if (d.know) { const k = 't-' + d.know; if (st.done[k]) delete st.done[k]; else { st.done[k] = 1; if (!st.cards[d.know]) { const n = new Date(); n.setDate(n.getDate() + 1); st.cards[d.know] = { box: 1, due: dstr(n) }; } } save(); const y = scrollY; route(); scrollTo(0, y); }
  if (d.typedone) { setType(d.typedone.slice(2), !isDone(d.typedone)); save(); const y = scrollY; route(); scrollTo(0, y); }
  if (d.act === 'step') { const n = $('.reveal .hid'); if (n) { let m = n; do { m.classList.remove('hid'); m = m.matches('h3') ? $('.reveal .hid') : null; } while (m); fit(main); } const more = $('.reveal .hid'); b.textContent = 'Следующий шаг'; if (!more) b.hidden = true; else b.scrollIntoView({ block: 'nearest' }); }
  if (d.act === 'answer') { $('.brief').hidden = false; b.hidden = true; fit(main); }
  if (d.act === 'hint') { const h = $$('.sol li[hidden]', box); if (h[0]) h[0].hidden = false; const n = $$('.sol li', box).length, left = h.length - 1; if (left > 0) b.textContent = `Подсказка: шаг ${n - left + 1} из ${n}`; else { $('.ans', box).hidden = false; $('.acts', box).hidden = true; $('.mark', box).hidden = false; } fit(box); }
  if (d.act === 'all') { $$('.sol li', box).forEach(x => x.hidden = false); $('.ans', box).hidden = false; $('.acts', box).hidden = true; $('.mark', box).hidden = false; const f = $('.fig', box); if (f) f.open = true; fit(box); }
  if (d.mark) { st.solved[d.p] = d.mark; save(); box.classList.remove('ok', 'bad'); box.classList.add(d.mark); $('.mark span', box).textContent = d.mark === 'ok' ? 'Засчитано.' : 'Добавлено в «Слабые места» на странице «План».'; const tb = $('[data-typedone]'); if (tb && isDone(tb.dataset.typedone)) { tb.textContent = 'Пройдено ✓ (снять отметку)'; tb.className = 'btn ok'; } }
  if (d.deck !== undefined) { group = d.deck; deck = group ? shuffle(pick(group)) : []; cardsView(); scrollTo(0, 0); }
  if (d.act === 'flip') { $('.back').hidden = false; $('.flip').hidden = true; $('.rate').hidden = false; fit(main); }
  if (d.rate) rate(+d.rate);
  if (d.ticket !== undefined) { ex = d.ticket ? { ...(d.ticket === 'r' ? randomTicket() : TICKETS[d.ticket]), t0: Date.now(), end: 0, s: [] } : null; keep(); examView(); scrollTo(0, 0); }
  if (d.act === 'askexit' || d.act === 'stay') { const q = d.act === 'askexit'; $('.ask').hidden = !q; $('.crumb').hidden = q; $(q ? '[data-act="stay"]' : '[data-act="askexit"]').focus(); }
  if (d.act === 'endex') { ex.end = Date.now(); keep(); examView(); scrollTo(0, 0); }
  if (d.act === 'saveex') { st.exams.push({ d: today(), n: ex.name, s: points(ex.s), th: part(ex.s, PARTS[0]), pr: part(ex.s, PARTS[1]) }); ex = null; keep(); examView(); scrollTo(0, 0); }
  if (d.act === 'copy') { const c = $('#code'); (navigator.clipboard ? navigator.clipboard.writeText(c.value) : Promise.reject()).then(() => { $('#cmsg').textContent = 'Скопировано'; }).catch(() => { c.select(); $('#cmsg').textContent = 'Выделено, скопируйте вручную'; }); }
  if (d.act === 'merge') { try { const o = JSON.parse(decodeURIComponent(escape(atob($('#incode').value.trim())))); if (!o.done) throw 0; Object.assign(st.done, o.done); for (const k in o.days) if (!st.days[k] || o.days[k] < st.days[k]) st.days[k] = o.days[k]; for (const k in o.solved) if (st.solved[k] !== 'ok') st.solved[k] = o.solved[k]; for (const k in o.cards) if (!st.cards[k] || o.cards[k].due > st.cards[k].due) st.cards[k] = o.cards[k]; const seen = new Set(st.exams.map(x => JSON.stringify(x))); (o.exams || []).forEach(x => seen.has(JSON.stringify(x)) || st.exams.push(x)); save(); $('#imsg').textContent = 'Прогресс добавлен'; $('#code').value = btoa(unescape(encodeURIComponent(JSON.stringify(st)))); } catch (err) { $('#imsg').textContent = 'Код не подошёл. Скопируйте его целиком.'; } }
});
main.addEventListener('toggle', e => { if (e.target.open) fit(e.target); }, true);
document.addEventListener('keydown', e => { if (e.target.matches('input,textarea')) return; const f = $('[data-act="flip"]'); if (e.code === 'Space' && f && !$('.flip').hidden) { e.preventDefault(); f.click(); } else if ('123'.includes(e.key) && $('.rate') && !$('.rate').hidden) rate(+e.key - 1); });
save();
route();
if (document.fonts) document.fonts.ready.then(() => fit(main));
}
