// Виды задач (TYPES) и сами задачи (PROBLEMS). Задачи взяты из присланных КР, образца билета и прежних примеров; добавленные через more составлены в том же стиле.
const PI = Math.PI, sq = Math.sqrt;
const TYPES = [
  { id: 'order', slot: 3, title: 'Изменить порядок интегрирования', algo: [
    T`<ol><li>Выпишите неравенства области по данным пределам. Для $\int_a^b dx\int_{\varphi_1(x)}^{\varphi_2(x)}f\,dy$ это $a\le x\le b,\ \varphi_1(x)\le y\le\varphi_2(x)$.</li><li>Нарисуйте область и найдите точки пересечения границ.</li><li>Выразите границы через другую переменную: из $y=\varphi(x)$ получите $x=\psi(y)$. Следите за знаком корня: левая ветвь с минусом, правая с плюсом.</li><li>Проведите стрелку в новом направлении: где вошла и где вышла — новые внутренние пределы.</li><li>Если граница, через которую стрелка входит или выходит, меняет формулу, разбейте область на части.</li></ol>`,
    note(T`Внешние пределы всегда числа. Если во внешнем интеграле осталась переменная, порядок сменён неверно.`, 'Проверка')], theory: ['b2'] },
  { id: 'dec', slot: 3, title: 'Двойной интеграл в декартовых координатах', algo: [
    T`<ol><li>Нарисуйте линии, найдите точки пересечения и заштрихуйте $D$.</li><li>Выберите порядок, при котором область не придётся делить.</li><li>Запишите $\iint_D f\,dxdy=\int_a^b dx\int_{\varphi_1(x)}^{\varphi_2(x)}f\,dy$.</li><li>Возьмите внутренний интеграл (вторая переменная — константа), подставьте пределы, упростите.</li><li>Возьмите внешний интеграл.</li></ol>`,
    note(T`Для $f\ge0$ ответ должен быть неотрицательным.`, 'Проверка')], theory: ['b1', 'b2'] },
  { id: 'pol', slot: 3, title: 'Двойной интеграл в полярных координатах', algo: [
    T`<ol><li>Признак: область — круг, кольцо, сектор, или в функции есть $x^2+y^2$.</li><li>Замена: $x=\rho\cos\varphi,\ y=\rho\sin\varphi,\ x^2+y^2=\rho^2,\ dxdy=\rho\,d\rho d\varphi$.</li><li>Найдите крайние лучи $\alpha\le\varphi\le\beta$ и границы $\rho_1(\varphi)\le\rho\le\rho_2(\varphi)$.</li><li>Посчитайте $\int_\alpha^\beta d\varphi\int_{\rho_1}^{\rho_2}f\cdot\rho\,d\rho$.</li></ol>`,
    note(T`Множитель $\rho$ забывают чаще всего. Если $f$ распадается на $g(\varphi)h(\rho)$ и пределы — числа, интеграл равен произведению двух определённых.`, 'Важно')], theory: ['b3'] },
  { id: 'area', slot: 3, title: 'Площадь области', algo: [
    T`<ol><li>$S_D=\iint_D dxdy$.</li><li>Найдите точки пересечения линий.</li><li>Если удобнее идти по $y$ (границы вида $x=\dots$): $S=\int_c^d(x_{\text{прав}}(y)-x_{\text{лев}}(y))dy$. Если по $x$: $S=\int_a^b(y_{\text{верх}}(x)-y_{\text{низ}}(x))dx$.</li></ol>`], theory: ['b1'] },
  { id: 'appl', slot: 3, title: 'Прикладные задачи: средняя температура, тепло, заряд', algo: [
    T`<ul><li><b>Среднее значение</b> по области: $\overline T=\dfrac1{S_D}\iint_D T(x;y)\,dxdy$ (теорема о среднем).</li><li><b>Масса</b> пластинки: $m=\iint_D\delta(x;y)\,dxdy$.</li><li><b>Количество тепла:</b> $Q=c\,(t_2-t_1)\,m=c\,(t_2-t_1)\iint_D\delta\,dxdy$.</li><li><b>Заряд на поверхности</b> $z=f(x;y)$: $q=\iint_{D_{xy}}\sigma\,\sqrt{1+(f'_x)^2+(f'_y)^2}\,dxdy$.</li></ul>`], theory: ['b1', 'd1', 'b7'] },
  { id: 'line', slot: 4, title: 'Криволинейный интеграл. Работа силы', algo: [
    T`<ol><li>Запишите кривую: $y=\varphi(x)$, $x=\psi(y)$ или параметрически.</li><li>Найдите $dy=\varphi'(x)dx$ (или $dx$, $dy$ через $dt$).</li><li>Подставьте всё под интеграл — останется одна переменная.</li><li>Пределы: нижний — начало пути $A$, верхний — конец $B$.</li></ol>`,
    T`<p>Работа силы $\vec F=P\vec i+Q\vec j$: $\ A=\int_{AB}P\,dx+Q\,dy$. Прямая через две точки: $\dfrac{x-x_1}{x_2-x_1}=\dfrac{y-y_1}{y_2-y_1}$. Эллипс $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$: $x=a\cos t,\ y=b\sin t$.</p>`,
    note(T`Сначала проверьте $P'_y=Q'_x$. Если равенство верно, путь можно заменить ломаной или взять потенциал — так быстрее.`, 'Совет')], theory: ['b5'] },
  { id: 'green', slot: 4, title: 'Интеграл по формуле Грина', algo: [
    T`<ol><li>Выпишите $P$ (множитель при $dx$) и $Q$ (множитель при $dy$). Порядок слагаемых в условии может быть любым!</li><li>Найдите $\dfrac{\partial Q}{\partial x}-\dfrac{\partial P}{\partial y}$.</li><li>Нарисуйте область $D$ внутри контура.</li><li>Посчитайте $\iint_D\Big(\dfrac{\partial Q}{\partial x}-\dfrac{\partial P}{\partial y}\Big)dxdy$. Для круга удобны полярные координаты.</li></ol>`,
    note(T`Контур обходится против часовой стрелки. Если в условии обход по часовой, поставьте минус.`, 'Направление'),
    note(T`Если область симметрична относительно оси $Oy$, а функция нечётна по $x$, интеграл равен нулю. То же для $Ox$ и $y$.`, 'Симметрия')], theory: ['d3'] },
  { id: 'free', slot: 4, title: 'Интеграл, не зависящий от пути', algo: [
    T`<ol><li>Проверьте $\dfrac{\partial P}{\partial y}=\dfrac{\partial Q}{\partial x}$ и <b>запишите это</b> в решении.</li><li>Найдите потенциал $u$: $u=\int P\,dx+\varphi(y)$, затем $\varphi$ из $u'_y=Q$. Ответ $u(B)-u(A)$.</li><li>Или идите ломаной: $\int_{x_0}^{x_1}P(x;y_0)dx+\int_{y_0}^{y_1}Q(x_1;y)dy$.</li></ol>`], theory: ['d4', 'b6'] },
  { id: 'num', slot: 5, title: 'Сходимость числового ряда', algo: [
    T`<ol><li>Проверьте необходимый признак: если $a_n\not\to0$, ряд расходится, и задача решена.</li><li>Дробь со степенями $n$ — предельный признак сравнения с $\sum\frac1{n^p}$, где $p$ = (степень знаменателя) − (степень числителя).</li><li>Факториалы или $c^n$ — признак Даламбера.</li><li>Всё в степени $n$ — радикальный признак Коши.</li><li>Есть $\ln n$ или $\operatorname{arcctg}$ и рядом их производная — интегральный признак Коши.</li></ol>`,
    note(T`Эталоны: $\sum\frac1{n^p}$ сходится при $p>1$; $\sum q^n$ сходится при $|q|<1$.`, 'Помнить')], theory: ['b12', 'd5', 'd6', 'd7', 'b13', 'b14'] },
  { id: 'abs', slot: 5, title: 'Абсолютная и условная сходимость', algo: [
    T`<ol><li>Составьте ряд из модулей $\sum|u_n|$ и исследуйте его как положительный.</li><li>Сходится — исходный ряд сходится <b>абсолютно</b>, конец.</li><li>Расходится — проверьте признак Лейбница: $a_n\to0$ и $a_n$ монотонно убывает.</li><li>Лейбниц выполнен — ряд сходится <b>условно</b>. Если $a_n\not\to0$ — ряд расходится.</li></ol>`,
    note(T`Монотонность показывают через $a_{n+1}<a_n$ или через $f'(x)<0$ для $f(n)=a_n$. Без неё решение неполное.`, 'За что снимают баллы')], theory: ['d8', 'd9', 'b15'] },
  { id: 'pow', slot: 5, title: 'Область сходимости степенного ряда', algo: [
    T`<ol><li>Составьте $\lim\limits_{n\to\infty}\left|\dfrac{u_{n+1}(x)}{u_n(x)}\right|$ (признак Даламбера для ряда из модулей).</li><li>Решите неравенство «предел $<1$» — это интервал сходимости.</li><li>Подставьте <b>каждый конец</b> интервала в ряд и исследуйте числовой ряд отдельно.</li><li>Запишите область сходимости со скобками: сходится на конце — квадратная, расходится — круглая.</li></ol>`,
    note(T`Без проверки концов ответ считается неполным.`, 'Важно')], theory: ['d10', 'b16'] }
];

const PROBLEMS = [];
const add = (type, src, q, st, ans, fig) => PROBLEMS.push({ id: type + '-' + (PROBLEMS.filter(p => p.type === type).length + 1), type, src, q, steps: st, ans, fig });
// Дополнительная задача: видна в разделе «Ещё задачи», на зачёт темы не влияет.
const more = (type, ...rest) => { add(type, 'Дополнительная задача', ...rest); PROBLEMS[PROBLEMS.length - 1].extra = true; };

/* ===== Порядок интегрирования ===== */
add('order', 'Прежний пример билета 1, № 3', T`$$\int_{-1}^0dx\int_{-2x}^2f(x;y)\,dy$$`, [
  T`Область: $-1\le x\le0,\ -2x\le y\le2$. Это треугольник с вершинами $(0;0),\ (0;2),\ (-1;2)$.`,
  T`Из $y=-2x$ выражаем $x=-\frac y2$ — это левая граница, правая граница $x=0$.`,
  T`По $y$ область занимает отрезок $0\le y\le2$. Стрелка по $x$ входит через $x=-\frac y2$, выходит через $x=0$ — делить область не надо.`],
  T`$$\int_0^2dy\int_{-y/2}^0f(x;y)\,dx$$`,
  () => Plot([-1.6, .8], [-.4, 2.6]).axes().area(-1, 0, x => -2 * x, () => 2).fn(x => -2 * x, -1.2, .15).seg(-1.5, 2, .5, 2, 'c2').arrow(-.6, 1.2, 0, 1.2, 'c3').txt(-1.45, 1.2, 'y = −2x').txt(.1, 2, 'y = 2', 0, -8).svg());
add('order', 'Прежний пример билета 2, № 3', T`$$\int_0^1dx\int_0^xf\,dy+\int_1^2dx\int_0^{2-x}f\,dy$$`, [
  T`Первая часть: $0\le x\le1,\ 0\le y\le x$. Вторая: $1\le x\le2,\ 0\le y\le2-x$. Вместе — треугольник с вершинами $(0;0),\ (2;0),\ (1;1)$.`,
  T`Левая граница: $y=x\Rightarrow x=y$. Правая: $y=2-x\Rightarrow x=2-y$.`,
  T`По $y$: $0\le y\le1$. Стрелка по $x$ входит через $x=y$, выходит через $x=2-y$, поэтому два интеграла превращаются в один.`],
  T`$$\int_0^1dy\int_y^{2-y}f(x;y)\,dx$$`,
  () => Plot([-.4, 2.5], [-.4, 1.5]).axes().poly([[0, 0], [2, 0], [1, 1]]).fn(x => x, -.2, 1.35).fn(x => 2 - x, .65, 2.2, 'c2').arrow(.5, .5, 1.5, .5, 'c3').txt(.25, .75, 'x = y').txt(1.6, .7, 'x = 2 − y').svg());
add('order', 'КР1, вариант 1, № 1', T`$$\int_{-1}^1dx\int_{-\sqrt{1-x^2}}^{1-x^2}f(x;y)\,dy$$`, [
  T`Снизу область ограничена полуокружностью $y=-\sqrt{1-x^2}$, сверху параболой $y=1-x^2$. Они пересекаются в точках $(\pm1;0)$.`,
  T`По $y$: от $-1$ до $1$. При $y<0$ стрелка по $x$ идёт между ветвями окружности: $x=\pm\sqrt{1-y^2}$.`,
  T`При $y>0$ — между ветвями параболы: $x=\pm\sqrt{1-y}$. Формула границы меняется при $y=0$, значит, делим область.`],
  T`$$\int_{-1}^0dy\int_{-\sqrt{1-y^2}}^{\sqrt{1-y^2}}f\,dx+\int_0^1dy\int_{-\sqrt{1-y}}^{\sqrt{1-y}}f\,dx$$`,
  () => Plot([-1.5, 1.5], [-1.3, 1.4]).axes().area(-1, 1, x => -sq(Math.max(0, 1 - x * x)), x => 1 - x * x).fn(x => 1 - x * x, -1, 1).par(Math.cos, Math.sin, PI, 2 * PI, 'c2').arrow(-sq(.5), .5, sq(.5), .5, 'c3').arrow(-sq(.75), -.5, sq(.75), -.5, 'c3').svg());
add('order', 'КР1, вариант 2, № 1', T`$$\int_{-1}^1dy\int_{y^2-1}^{1-y^2}f(x;y)\,dx$$`, [
  T`Область: $-1\le y\le1$, слева парабола $x=y^2-1$ (вершина $(-1;0)$), справа $x=1-y^2$ (вершина $(1;0)$). Пересечение в $(0;\pm1)$.`,
  T`При $-1\le x\le0$ верх и низ даёт левая парабола: $y=\pm\sqrt{1+x}$.`,
  T`При $0\le x\le1$ — правая: $y=\pm\sqrt{1-x}$. Делим область прямой $x=0$.`],
  T`$$\int_{-1}^0dx\int_{-\sqrt{1+x}}^{\sqrt{1+x}}f\,dy+\int_0^1dx\int_{-\sqrt{1-x}}^{\sqrt{1-x}}f\,dy$$`,
  () => Plot([-1.5, 1.5], [-1.4, 1.4]).axes().areaX(-1, 1, y => y * y - 1, y => 1 - y * y).fx(y => y * y - 1, -1, 1).fx(y => 1 - y * y, -1, 1, 'c2').arrow(-.5, -sq(.5), -.5, sq(.5), 'c3').arrow(.5, -sq(.5), .5, sq(.5), 'c3').svg());
add('order', 'КР1, вариант 3, № 1', T`$$\int_0^1dx\int_x^{2-x^2}f(x;y)\,dy$$`, [
  T`Область: $0\le x\le1$, снизу прямая $y=x$, сверху парабола $y=2-x^2$. Пересечение: $x=2-x^2\Rightarrow x=1,\ y=1$.`,
  T`При $0\le y\le1$ стрелка по $x$ идёт от $x=0$ до прямой $x=y$.`,
  T`При $1\le y\le2$ — от $x=0$ до параболы $x=\sqrt{2-y}$.`],
  T`$$\int_0^1dy\int_0^yf\,dx+\int_1^2dy\int_0^{\sqrt{2-y}}f\,dx$$`,
  () => Plot([-.6, 1.8], [-.4, 2.4]).axes().area(0, 1, x => x, x => 2 - x * x).fn(x => x, -.3, 1.5).fn(x => 2 - x * x, -.4, 1.45, 'c2').seg(0, 1, 1, 1, 'dash').arrow(0, .6, .6, .6, 'c3').arrow(0, 1.5, sq(.5), 1.5, 'c3').svg());
add('order', 'КР1, вариант 4, № 1', T`$$\int_0^2dy\int_{2-y}^{4-y^2}f(x;y)\,dx$$`, [
  T`Область: $0\le y\le2$, слева прямая $x=2-y$, справа парабола $x=4-y^2$. Общая точка $(0;2)$, на оси $Ox$ — точки $(2;0)$ и $(4;0)$.`,
  T`При $0\le x\le2$ низ — прямая $y=2-x$, верх — парабола $y=\sqrt{4-x}$.`,
  T`При $2\le x\le4$ низ — ось $y=0$, верх — та же парабола.`],
  T`$$\int_0^2dx\int_{2-x}^{\sqrt{4-x}}f\,dy+\int_2^4dx\int_0^{\sqrt{4-x}}f\,dy$$`,
  () => Plot([-.5, 4.6], [-.5, 2.6]).axes().areaX(0, 2, y => 2 - y, y => 4 - y * y).fn(x => 2 - x, -.3, 2.4).fx(y => 4 - y * y, 0, 2.1, 'c2').seg(2, 0, 2, sq(2), 'dash').arrow(1, 1, 1, sq(3), 'c3').arrow(3, 0, 3, 1, 'c3').svg());
more('order', T`$$\int_0^2dx\int_{x^2}^{2x}f(x;y)\,dy$$`, [
  T`Область: $0\le x\le2$, снизу парабола $y=x^2$, сверху прямая $y=2x$. Общие точки $(0;0)$ и $(2;4)$.`,
  T`Из $y=2x$ получаем $x=\frac y2$, из $y=x^2$ при $x\ge0$ получаем $x=\sqrt y$.`,
  T`По $y$: $0\le y\le4$. Стрелка по $x$ входит через прямую $x=\frac y2$, выходит через параболу $x=\sqrt y$. Делить область не надо.`],
  T`$$\int_0^4dy\int_{y/2}^{\sqrt y}f(x;y)\,dx$$`,
  () => Plot([-.6, 2.6], [-.5, 4.6], { eq: false, h: 300, w: 380 }).axes().area(0, 2, x => x * x, x => 2 * x).fn(x => 2 * x, -.2, 2.25).fn(x => x * x, -.6, 2.13, 'c2').arrow(1, 2, sq(2), 2, 'c3').txt(.45, 2, 'y = 2x', -14, 0).txt(1.6, 2, 'y = x²', 8, 4).svg());
more('order', T`$$\int_1^e dx\int_0^{\ln x}f(x;y)\,dy$$`, [
  T`Область: $1\le x\le e$, снизу ось $y=0$, сверху кривая $y=\ln x$. Она начинается в $(1;0)$ и доходит до $(e;1)$.`,
  T`Из $y=\ln x$ получаем $x=e^y$. Это левая граница, правая граница $x=e$.`,
  T`По $y$: от $0$ до $\ln e=1$.`],
  T`$$\int_0^1dy\int_{e^y}^e f(x;y)\,dx$$`,
  () => Plot([-.4, 3.3], [-.6, 1.6]).axes().area(1, Math.E, () => 0, Math.log).fn(Math.log, .6, 3.2).seg(Math.E, -.4, Math.E, 1.5, 'c2').arrow(Math.exp(.5), .5, Math.E, .5, 'c3').txt(1.1, .75, 'y = ln x', -14, 0).txt(Math.E, 1.4, 'x = e', 6, 0).svg());

/* ===== Декартовы ===== */
const tri = f => () => Plot([-.3, 2.6], [-.4, 2.5]).axes().poly([[1, 1], [2, 0], [2, 2]]).fn(x => x, -.2, 2.4).fn(x => 2 - x, -.2, 2.3, 'c2').seg(2, -.3, 2, 2.4, 'c4').arrow(1.6, .4, 1.6, 1.6, 'c3').txt(.45, .75, 'y = x').txt(.2, 1.9, 'y = 2 − x').dot(1, 1).svg();
add('dec', 'Прежний пример билета 1, № 4', T`$$\iint\limits_D(2-x)\,dxdy,\quad D:\ y+x=2,\ y=x,\ x=2$$`, [
  T`Прямые $y=2-x$ и $y=x$ пересекаются в $(1;1)$. Область: $1\le x\le2,\ 2-x\le y\le x$.`,
  T`$\displaystyle\int_1^2dx\int_{2-x}^x(2-x)\,dy=\int_1^2(2-x)\big(x-(2-x)\big)dx=\int_1^2(2-x)(2x-2)\,dx$`,
  T`$\displaystyle=\int_1^2(-2x^2+6x-4)\,dx=\Big(-\frac{2x^3}3+3x^2-4x\Big)\Big|_1^2=-\frac{14}3+9-4$`], T`$\dfrac13$`, tri());
add('dec', 'Прежний пример билета 2, № 4', T`$$\iint\limits_D(x+1)\,dxdy,\quad D:\ y+x=2,\ y=x,\ x=2$$`, [
  T`Та же область: $1\le x\le2,\ 2-x\le y\le x$.`,
  T`$\displaystyle\int_1^2(x+1)(2x-2)\,dx=\int_1^2(2x^2-2)\,dx$`,
  T`$\displaystyle=\Big(\frac{2x^3}3-2x\Big)\Big|_1^2=\frac{14}3-2$`], T`$\dfrac83$`, tri());
add('dec', 'КР1, вариант 1, № 2', T`$$\iint\limits_D(2x-y)\,dxdy,\quad D:\ y=x^2,\ y=x,\ x=2$$`, [
  T`Линии $y=x^2$ и $y=x$ пересекаются при $x=1$, справа область закрывает $x=2$: $\ 1\le x\le2,\ x\le y\le x^2$.`,
  T`$\displaystyle\int_x^{x^2}(2x-y)\,dy=\Big(2xy-\frac{y^2}2\Big)\Big|_x^{x^2}=2x^3-\frac{x^4}2-2x^2+\frac{x^2}2=2x^3-\frac{x^4}2-\frac{3x^2}2$`,
  T`$\displaystyle\int_1^2\Big(2x^3-\frac{x^4}2-\frac{3x^2}2\Big)dx=\Big(\frac{x^4}2-\frac{x^5}{10}-\frac{x^3}2\Big)\Big|_1^2=0{,}8-(-0{,}1)$`], T`$0{,}9$`,
  () => Plot([-.4, 2.6], [-.4, 4.4], { eq: false, h: 300, w: 380 }).axes().area(1, 2, x => x, x => x * x).fn(x => x, -.3, 2.5).fn(x => x * x, -.4, 2.08, 'c2').seg(2, -.3, 2, 4.3, 'c4').arrow(1.6, 1.6, 1.6, 2.56, 'c3').svg());
add('dec', 'КР1, вариант 2, № 2', T`$$\iint\limits_D(x-y)\,dxdy,\quad D:\ y=2-x^2,\ y=2x-1,\ x\ge0$$`, [
  T`Пересечение: $2-x^2=2x-1\Rightarrow x^2+2x-3=0\Rightarrow x=1$ (второй корень $-3<0$). Область: $0\le x\le1,\ 2x-1\le y\le2-x^2$.`,
  T`$\displaystyle\int_{2x-1}^{2-x^2}(x-y)\,dy=x(3-2x-x^2)-\frac{(2-x^2)^2-(2x-1)^2}2$`,
  T`Раскроем: $3x-2x^2-x^3-\dfrac{x^4-8x^2+4x+3}2=-\dfrac{x^4}2-x^3+2x^2+x-\dfrac32$.`,
  T`$\displaystyle\int_0^1\Big(-\frac{x^4}2-x^3+2x^2+x-\frac32\Big)dx=-\frac1{10}-\frac14+\frac23+\frac12-\frac32$`], T`$-\dfrac{41}{60}$`,
  () => Plot([-.6, 1.7], [-1.4, 2.5]).axes().area(0, 1, x => 2 * x - 1, x => 2 - x * x).fn(x => 2 * x - 1, -.15, 1.6).fn(x => 2 - x * x, -.5, 1.6, 'c2').arrow(.5, 0, .5, 1.75, 'c3').svg());
add('dec', 'КР1, вариант 3, № 2', T`$$\iint\limits_D(x+2y)\,dxdy,\quad D:\ y=x,\ 2y=x,\ x=2$$`, [
  T`Область: $0\le x\le2,\ \frac x2\le y\le x$.`,
  T`$\displaystyle\int_{x/2}^x(x+2y)\,dy=(xy+y^2)\Big|_{x/2}^x=2x^2-\frac{3x^2}4=\frac{5x^2}4$`,
  T`$\displaystyle\int_0^2\frac{5x^2}4dx=\frac{5x^3}{12}\Big|_0^2=\frac{40}{12}$`], T`$\dfrac{10}3$`,
  () => Plot([-.4, 2.6], [-.4, 2.4]).axes().poly([[0, 0], [2, 1], [2, 2]]).fn(x => x, -.3, 2.3).fn(x => x / 2, -.3, 2.4, 'c2').seg(2, -.3, 2, 2.3, 'c4').arrow(1.4, .7, 1.4, 1.4, 'c3').svg());
add('dec', 'КР1, вариант 4, № 2', T`$$\iint\limits_D(x+y)\,dxdy,\quad D:\ y=x,\ y+x=4,\ x=0$$`, [
  T`Прямые пересекаются в $(2;2)$. Область: $0\le x\le2,\ x\le y\le4-x$.`,
  T`$\displaystyle\int_x^{4-x}(x+y)\,dy=x(4-2x)+\frac{(4-x)^2-x^2}2=4x-2x^2+8-4x=8-2x^2$`,
  T`$\displaystyle\int_0^2(8-2x^2)\,dx=16-\frac{16}3$`], T`$\dfrac{32}3$`,
  () => Plot([-.6, 3], [-.4, 4.4]).axes().poly([[0, 0], [2, 2], [0, 4]]).fn(x => x, -.3, 2.8).fn(x => 4 - x, -.3, 2.9, 'c2').arrow(1, 1, 1, 3, 'c3').svg());
more('dec', T`$$\iint\limits_Dxy\,dxdy,\quad D:\ y=x^2,\ y=\sqrt x$$`, [
  T`Пересечение: $x^2=\sqrt x\Rightarrow x=0,\ x=1$. Область: $0\le x\le1,\ x^2\le y\le\sqrt x$ (внутри отрезка корень больше квадрата).`,
  T`$\displaystyle\int_{x^2}^{\sqrt x}xy\,dy=\frac{xy^2}2\Big|_{x^2}^{\sqrt x}=\frac{x(x-x^4)}2=\frac{x^2-x^5}2$`,
  T`$\displaystyle\int_0^1\frac{x^2-x^5}2dx=\frac12\Big(\frac13-\frac16\Big)$`], T`$\dfrac1{12}$`,
  () => Plot([-.3, 1.5], [-.3, 1.4]).axes().area(0, 1, x => x * x, sq).fn(sq, 0, 1.45).fn(x => x * x, -.3, 1.17, 'c2').arrow(.4, .16, .4, sq(.4), 'c3').txt(.15, .75, 'y = √x').txt(.8, .5, 'y = x²', 4, 8).svg());
more('dec', T`$$\iint\limits_Dx\,dxdy,\quad D:\ y=x^2,\ y=x+2$$`, [
  T`Пересечение: $x^2=x+2\Rightarrow x^2-x-2=0\Rightarrow x=-1,\ x=2$. Область: $-1\le x\le2,\ x^2\le y\le x+2$.`,
  T`$\displaystyle\int_{x^2}^{x+2}x\,dy=x(x+2-x^2)=x^2+2x-x^3$`,
  T`$\displaystyle\int_{-1}^2(x^2+2x-x^3)\,dx=\Big(\frac{x^3}3+x^2-\frac{x^4}4\Big)\Big|_{-1}^2=\frac83-\frac5{12}$`], T`$\dfrac94$`,
  () => Plot([-1.8, 2.6], [-.5, 4.6]).axes().area(-1, 2, x => x * x, x => x + 2).fn(x => x + 2, -1.7, 2.5).fn(x => x * x, -1.75, 2.13, 'c2').arrow(.7, .49, .7, 2.7, 'c3').svg());
more('dec', T`$$\iint\limits_Dy\,dxdy,\quad D:\ x=y^2,\ x+y=2,\ y=0\quad(y\ge0)$$`, [
  T`Парабола $x=y^2$ и прямая $x=2-y$ при $y\ge0$ встречаются в точке $(1;1)$: $y^2+y-2=0\Rightarrow y=1$.`,
  T`Если сначала идти по $y$, область придётся делить прямой $x=1$. Поэтому внутренний интеграл берём по $x$: $\ 0\le y\le1,\ y^2\le x\le2-y$.`,
  T`$\displaystyle\int_0^1y\,dy\int_{y^2}^{2-y}dx=\int_0^1y(2-y-y^2)\,dy$`,
  T`$\displaystyle=\Big(y^2-\frac{y^3}3-\frac{y^4}4\Big)\Big|_0^1=1-\frac13-\frac14$`], T`$\dfrac5{12}$`,
  () => Plot([-.4, 2.5], [-.5, 1.6]).axes().areaX(0, 1, y => y * y, y => 2 - y).fx(y => y * y, 0, 1.45).fx(y => 2 - y, -.4, 1.5, 'c2').arrow(.25, .5, 1.5, .5, 'c3').txt(.3, 1, 'x = y²', -14, 0).txt(1.5, .85, 'x = 2 − y').svg());
more('dec', T`$$\iint\limits_De^{y^2}dxdy,\quad D:\ y=x,\ y=1,\ x=0$$`, [
  T`Область — треугольник $(0;0),\ (0;1),\ (1;1)$.`,
  T`Первообразная $e^{y^2}$ по $y$ не выражается через элементарные функции, поэтому начинать с $dy$ нельзя. Берём внутренний интеграл по $x$: $\ 0\le y\le1,\ 0\le x\le y$.`,
  T`$\displaystyle\int_0^1e^{y^2}dy\int_0^ydx=\int_0^1y\,e^{y^2}dy=\frac12e^{y^2}\Big|_0^1$`], T`$\dfrac{e-1}2$`,
  () => Plot([-.4, 1.5], [-.3, 1.4]).axes().poly([[0, 0], [1, 1], [0, 1]]).fn(x => x, -.25, 1.3).seg(-.3, 1, 1.4, 1, 'c2').arrow(0, .6, .6, .6, 'c3').txt(.75, .6, 'y = x', 4, 0).svg());

/* ===== Полярные ===== */
add('pol', 'КР1, вариант 1, № 3', T`$$\iint\limits_D\Big(1+\frac{y^2}{x^2}\Big)dxdy,\quad D:\ \pi\le x^2+y^2\le4\pi,\ y\ge0,\ y\le x$$`, [
  T`Кольцо: $\sqrt\pi\le\rho\le2\sqrt\pi$. Из $y\ge0$ и $y\le x$: $0\le\varphi\le\frac\pi4$.`,
  T`$1+\dfrac{y^2}{x^2}=1+\operatorname{tg}^2\varphi=\dfrac1{\cos^2\varphi}$`,
  T`$\displaystyle\int_0^{\pi/4}\frac{d\varphi}{\cos^2\varphi}\cdot\int_{\sqrt\pi}^{2\sqrt\pi}\rho\,d\rho=\operatorname{tg}\varphi\Big|_0^{\pi/4}\cdot\frac{\rho^2}2\Big|_{\sqrt\pi}^{2\sqrt\pi}=1\cdot\frac{4\pi-\pi}2$`], T`$\dfrac{3\pi}2$`,
  () => Plot([-.6, 4.1], [-.6, 3.3]).axes().sector(0, PI / 4, () => sq(PI), () => 2 * sq(PI)).par(t => sq(PI) * Math.cos(t), t => sq(PI) * Math.sin(t), -.15, 1.2).par(t => 2 * sq(PI) * Math.cos(t), t => 2 * sq(PI) * Math.sin(t), -.12, 1.05, 'c2').fn(x => x, -.3, 3.1, 'c4').arrow(1.64, .68, 3.27, 1.36, 'c3').txt(3, 3, 'y = x', -48, 6).svg());
add('pol', 'КР1, вариант 2, № 3', T`$$\iint\limits_D\frac{dxdy}{x^2+y^2+1},\quad D:\ x^2+y^2\le1,\ x\ge0$$`, [
  T`Правый полукруг: $-\frac\pi2\le\varphi\le\frac\pi2,\ 0\le\rho\le1$.`,
  T`$\displaystyle\int_{-\pi/2}^{\pi/2}d\varphi\int_0^1\frac{\rho\,d\rho}{\rho^2+1}=\pi\cdot\frac12\ln(\rho^2+1)\Big|_0^1$`], T`$\dfrac{\pi\ln2}2$`,
  () => Plot([-.7, 1.5], [-1.3, 1.3]).axes().sector(-PI / 2, PI / 2, () => 0, () => 1).par(Math.cos, Math.sin, -PI / 2, PI / 2).arrow(0, 0, Math.cos(.6), Math.sin(.6), 'c3').svg());
add('pol', 'КР1, вариант 3, № 3', T`$$\iint\limits_D(x^2+y^2)\,dxdy,\quad D:\ x^2+y^2\le2x$$`, [
  T`Круг $(x-1)^2+y^2\le1$. В полярных: $\rho^2\le2\rho\cos\varphi\Rightarrow0\le\rho\le2\cos\varphi$, $\ -\frac\pi2\le\varphi\le\frac\pi2$.`,
  T`$\displaystyle\int_{-\pi/2}^{\pi/2}d\varphi\int_0^{2\cos\varphi}\rho^3d\rho=\int_{-\pi/2}^{\pi/2}4\cos^4\varphi\,d\varphi=8\int_0^{\pi/2}\cos^4\varphi\,d\varphi$`,
  T`$\cos^4\varphi=\Big(\dfrac{1+\cos2\varphi}2\Big)^2=\dfrac38+\dfrac{\cos2\varphi}2+\dfrac{\cos4\varphi}8$, поэтому $\displaystyle\int_0^{\pi/2}\cos^4\varphi\,d\varphi=\frac{3\pi}{16}$.`], T`$\dfrac{3\pi}2$`,
  () => Plot([-.5, 2.5], [-1.3, 1.3]).axes().sector(-PI / 2, PI / 2, () => 0, t => 2 * Math.cos(t)).par(t => 1 + Math.cos(t), Math.sin, 0, 2 * PI).arrow(0, 0, 2 * Math.cos(.5) * Math.cos(.5), 2 * Math.cos(.5) * Math.sin(.5), 'c3').txt(1.75, .95, 'ρ = 2cos φ').svg());
add('pol', 'КР1, вариант 4, № 3', T`$$\iint\limits_D\sqrt{x^2+y^2}\,dxdy,\quad D:\ 1\le x^2+y^2\le4$$`, [
  T`Кольцо: $0\le\varphi\le2\pi,\ 1\le\rho\le2$, под интегралом $\sqrt{x^2+y^2}=\rho$.`,
  T`$\displaystyle\int_0^{2\pi}d\varphi\int_1^2\rho\cdot\rho\,d\rho=2\pi\cdot\frac{\rho^3}3\Big|_1^2=2\pi\cdot\frac73$`], T`$\dfrac{14\pi}3$`,
  () => Plot([-2.4, 2.4], [-2.3, 2.3]).axes().sector(0, 2 * PI, () => 1, () => 2).par(Math.cos, Math.sin, 0, 2 * PI).par(t => 2 * Math.cos(t), t => 2 * Math.sin(t), 0, 2 * PI, 'c2').arrow(Math.cos(.7), Math.sin(.7), 2 * Math.cos(.7), 2 * Math.sin(.7), 'c3').svg());
more('pol', T`$$\iint\limits_De^{-x^2-y^2}dxdy,\quad D:\ x^2+y^2\le1,\ x\ge0,\ y\ge0$$`, [
  T`Четверть круга: $0\le\varphi\le\frac\pi2,\ 0\le\rho\le1$, под интегралом $e^{-\rho^2}$.`,
  T`$\displaystyle\int_0^{\pi/2}d\varphi\int_0^1e^{-\rho^2}\rho\,d\rho=\frac\pi2\cdot\Big(-\frac12e^{-\rho^2}\Big)\Big|_0^1=\frac\pi2\cdot\frac{1-e^{-1}}2$`,
  T`Множитель $\rho$ здесь помогает: $\rho\,d\rho=-\frac12d(-\rho^2)$. По той же идее считают интеграл Эйлера–Пуассона.`], T`$\dfrac\pi4\Big(1-\dfrac1e\Big)$`,
  () => Plot([-.4, 1.5], [-.4, 1.4]).axes().sector(0, PI / 2, () => 0, () => 1).par(Math.cos, Math.sin, 0, PI / 2).arrow(0, 0, Math.cos(.8), Math.sin(.8), 'c3').svg());
more('pol', T`$$\iint\limits_Dy\,dxdy,\quad D:\ x^2+y^2\le2y$$`, [
  T`Круг $x^2+(y-1)^2\le1$. В полярных: $\rho^2\le2\rho\sin\varphi\Rightarrow0\le\rho\le2\sin\varphi$. Круг лежит выше оси $Ox$, поэтому $0\le\varphi\le\pi$.`,
  T`$\displaystyle\int_0^\pi\sin\varphi\,d\varphi\int_0^{2\sin\varphi}\rho^2d\rho=\int_0^\pi\sin\varphi\cdot\frac{8\sin^3\varphi}3d\varphi=\frac83\int_0^\pi\sin^4\varphi\,d\varphi$`,
  T`$\sin^4\varphi=\Big(\dfrac{1-\cos2\varphi}2\Big)^2=\dfrac38-\dfrac{\cos2\varphi}2+\dfrac{\cos4\varphi}8$, поэтому $\displaystyle\int_0^\pi\sin^4\varphi\,d\varphi=\frac{3\pi}8$.`], T`$\pi$`,
  () => Plot([-1.5, 1.7], [-.4, 2.4]).axes().sector(0, PI, () => 0, t => 2 * Math.sin(t)).par(Math.cos, t => 1 + Math.sin(t), 0, 2 * PI).arrow(0, 0, 2 * Math.sin(1) * Math.cos(1), 2 * Math.sin(1) * Math.sin(1), 'c3').txt(.75, 1.85, 'ρ = 2sin φ').svg());
more('pol', T`$$\iint\limits_Dxy\,dxdy,\quad D:\ 1\le x^2+y^2\le9,\ y\ge x,\ x\ge0$$`, [
  T`Кольцо $1\le\rho\le3$. Из $y\ge x$ и $x\ge0$: $\ \frac\pi4\le\varphi\le\frac\pi2$.`,
  T`$xy=\rho^2\cos\varphi\sin\varphi$, вместе с множителем $\rho$ получается $\rho^3$.`,
  T`$\displaystyle\int_{\pi/4}^{\pi/2}\sin\varphi\cos\varphi\,d\varphi\cdot\int_1^3\rho^3d\rho=\frac{\sin^2\varphi}2\Big|_{\pi/4}^{\pi/2}\cdot\frac{\rho^4}4\Big|_1^3=\frac14\cdot20$`], T`$5$`,
  () => Plot([-.6, 3.5], [-.5, 3.4]).axes().sector(PI / 4, PI / 2, () => 1, () => 3).par(Math.cos, Math.sin, 0, PI / 2).par(t => 3 * Math.cos(t), t => 3 * Math.sin(t), 0, PI / 2, 'c2').fn(x => x, -.4, 2.9, 'c4').arrow(Math.cos(1.15), Math.sin(1.15), 3 * Math.cos(1.15), 3 * Math.sin(1.15), 'c3').txt(2.5, 2.5, 'y = x', 8, 6).svg());
more('pol', T`$$\iint\limits_D\sqrt{4-x^2-y^2}\,dxdy,\quad D:\ x^2+y^2\le4,\ y\ge0$$`, [
  T`Верхний полукруг: $0\le\varphi\le\pi,\ 0\le\rho\le2$, под интегралом $\sqrt{4-\rho^2}$.`,
  T`$\displaystyle\int_0^2\sqrt{4-\rho^2}\,\rho\,d\rho=-\frac12\int_0^2(4-\rho^2)^{1/2}d(4-\rho^2)=-\frac13(4-\rho^2)^{3/2}\Big|_0^2=\frac83$`,
  T`Умножаем на $\displaystyle\int_0^\pi d\varphi=\pi$.`,
  T`Проверка: это четверть шара радиуса $2$, её объём $\frac14\cdot\frac43\pi\cdot8=\frac{8\pi}3$.`], T`$\dfrac{8\pi}3$`,
  () => Plot([-2.5, 2.6], [-.5, 2.5]).axes().sector(0, PI, () => 0, () => 2).par(t => 2 * Math.cos(t), t => 2 * Math.sin(t), 0, PI).arrow(0, 0, 2 * Math.cos(.8), 2 * Math.sin(.8), 'c3').svg());

/* ===== Площадь ===== */
add('area', 'КР1, вариант 1, № 4', T`Найти площадь области, ограниченной линиями $x+y^2=1$ и $y+2x+1=0$.`, [
  T`Выражаем $x$: парабола $x=1-y^2$, прямая $x=-\frac{y+1}2$.`,
  T`Пересечение: $1-y^2=-\frac{y+1}2\Rightarrow2y^2-y-3=0\Rightarrow y=-1,\ y=\frac32$.`,
  T`$\displaystyle S=\int_{-1}^{3/2}dy\int_{-(y+1)/2}^{1-y^2}dx=\int_{-1}^{3/2}\Big(\frac32+\frac y2-y^2\Big)dy=\Big(\frac{3y}2+\frac{y^2}4-\frac{y^3}3\Big)\Big|_{-1}^{3/2}$`,
  T`$=\dfrac{27}{16}-\Big(-\dfrac{11}{12}\Big)=\dfrac{81+44}{48}$`], T`$\dfrac{125}{48}$`,
  () => Plot([-1.7, 1.5], [-1.5, 2]).axes().areaX(-1, 1.5, y => -(y + 1) / 2, y => 1 - y * y).fx(y => 1 - y * y, -1.5, 1.62).fx(y => -(y + 1) / 2, -1.4, 1.95, 'c2').arrow(-.75, .5, .75, .5, 'c3').svg());
add('area', 'КР1, вариант 2, № 4', T`Найти площадь области, ограниченной линиями $x+y=1,\ x-1=0,\ y=e^x$.`, [
  T`Кривая $y=e^x$ и прямая $y=1-x$ встречаются в $(0;1)$. Область: $0\le x\le1,\ 1-x\le y\le e^x$.`,
  T`$\displaystyle S=\int_0^1(e^x-1+x)\,dx=\Big(e^x-x+\frac{x^2}2\Big)\Big|_0^1=e-1+\frac12-1$`], T`$e-\dfrac32\approx1{,}22$`,
  () => Plot([-.6, 1.6], [-.4, 3]).axes().area(0, 1, x => 1 - x, Math.exp).fn(Math.exp, -.6, 1.08).fn(x => 1 - x, -.5, 1.35, 'c2').seg(1, -.3, 1, 2.95, 'c4').arrow(.5, .5, .5, Math.exp(.5), 'c3').svg());
add('area', 'КР1, вариант 3, № 4', T`Найти площадь области, ограниченной линиями $y^2=1+x$ и $y-x+1=0$.`, [
  T`$x=y^2-1$ (слева) и $x=y+1$ (справа). Пересечение: $y^2-y-2=0\Rightarrow y=-1,\ y=2$.`,
  T`$\displaystyle S=\int_{-1}^2\big(y+1-(y^2-1)\big)dy=\int_{-1}^2(2+y-y^2)\,dy=\Big(2y+\frac{y^2}2-\frac{y^3}3\Big)\Big|_{-1}^2$`,
  T`$=\dfrac{10}3-\Big(-\dfrac76\Big)=\dfrac{27}6$`], T`$\dfrac92$`,
  () => Plot([-1.5, 3.5], [-1.6, 2.5]).axes().areaX(-1, 2, y => y * y - 1, y => y + 1).fx(y => y * y - 1, -1.5, 2.1).fx(y => y + 1, -1.5, 2.4, 'c2').arrow(-.75, .5, 1.5, .5, 'c3').svg());
add('area', 'КР1, вариант 4, № 4', T`Найти площадь области, ограниченной линиями $y=2-x^2,\ y=x,\ x\ge0$.`, [
  T`Пересечение: $2-x^2=x\Rightarrow x^2+x-2=0\Rightarrow x=1$. Область: $0\le x\le1,\ x\le y\le2-x^2$.`,
  T`$\displaystyle S=\int_0^1(2-x^2-x)\,dx=2-\frac13-\frac12$`], T`$\dfrac76$`,
  () => Plot([-.6, 1.8], [-.4, 2.4]).axes().area(0, 1, x => x, x => 2 - x * x).fn(x => x, -.3, 1.6).fn(x => 2 - x * x, -.5, 1.45, 'c2').arrow(.5, .5, .5, 1.75, 'c3').svg());
more('area', T`Найти площадь области, ограниченной линиями $y=x^2$ и $y=4x-x^2$.`, [
  T`Пересечение: $x^2=4x-x^2\Rightarrow2x^2-4x=0\Rightarrow x=0,\ x=2$. Между ними выше $y=4x-x^2$ (при $x=1$: $3>1$).`,
  T`$\displaystyle S=\int_0^2dx\int_{x^2}^{4x-x^2}dy=\int_0^2(4x-2x^2)\,dx=\Big(2x^2-\frac{2x^3}3\Big)\Big|_0^2=8-\frac{16}3$`], T`$\dfrac83$`,
  () => Plot([-.8, 3], [-.6, 4.6]).axes().area(0, 2, x => x * x, x => 4 * x - x * x).fn(x => x * x, -.75, 2.12).fn(x => 4 * x - x * x, -.12, 3, 'c2').arrow(1, 1, 1, 3, 'c3').svg());
more('area', T`Найти площадь области, ограниченной линиями $x^2+y^2=2x,\ x^2+y^2=4x,\ y=0,\ y=x$.`, [
  T`Обе окружности проходят через начало координат, поэтому переходим к полярным: $\rho=2\cos\varphi$ и $\rho=4\cos\varphi$. Лучи $y=0$ и $y=x$ дают $0\le\varphi\le\frac\pi4$.`,
  T`$\displaystyle S=\int_0^{\pi/4}d\varphi\int_{2\cos\varphi}^{4\cos\varphi}\rho\,d\rho=\int_0^{\pi/4}\frac{16\cos^2\varphi-4\cos^2\varphi}2d\varphi=6\int_0^{\pi/4}\cos^2\varphi\,d\varphi$`,
  T`$\displaystyle=3\int_0^{\pi/4}(1+\cos2\varphi)\,d\varphi=3\Big(\varphi+\frac{\sin2\varphi}2\Big)\Big|_0^{\pi/4}=3\Big(\frac\pi4+\frac12\Big)$`], T`$\dfrac{3\pi}4+\dfrac32$`,
  () => Plot([-.6, 4.4], [-.7, 2.6]).axes().sector(0, PI / 4, t => 2 * Math.cos(t), t => 4 * Math.cos(t)).par(t => 1 + Math.cos(t), Math.sin, -.7, PI).par(t => 2 + 2 * Math.cos(t), t => 2 * Math.sin(t), -.3, PI, 'c2').fn(x => x, -.4, 2.5, 'c4').arrow(2 * Math.cos(.35) ** 2, 2 * Math.cos(.35) * Math.sin(.35), 4 * Math.cos(.35) ** 2, 4 * Math.cos(.35) * Math.sin(.35), 'c3').svg());

/* ===== Прикладные ===== */
add('appl', 'КР1, вариант 1, № 5', T`Температура пластины $T(x;y)=100-4x^2-y^2$ (°C, $x$ и $y$ в см). Найти среднюю температуру по области $D$ между параболами $x=y^2$ и $x=3-y^2$.`, [
  T`Пересечение: $y^2=3-y^2\Rightarrow y=\pm c,\ c=\sqrt{\frac32}$. Область: $-c\le y\le c,\ y^2\le x\le3-y^2$.`,
  T`Площадь: $\displaystyle S=2\int_0^c(3-2y^2)\,dy=2\Big(3c-\frac{2c^3}3\Big)=2(3c-c)=4c=2\sqrt6$ (так как $c^3=\frac32c$).`,
  T`Внутренний интеграл: $\displaystyle\int_{y^2}^{3-y^2}(100-4x^2-y^2)dx=(100-y^2)(3-2y^2)-\frac43\big((3-y^2)^3-y^6\big)$ $=264-167y^2-10y^4+\frac83y^6$.`,
  T`$\displaystyle\iint_DT\,dxdy=2\Big(264c-\frac{167c^3}3-2c^5+\frac{8c^7}{21}\Big)$. При $c^2=\frac32$: $\ 2c\Big(264-83{,}5-4{,}5+\frac97\Big)=\dfrac{2482}7c$.`,
  T`$\overline T=\dfrac{2482c}{7\cdot4c}=\dfrac{1241}{14}$`], T`$\overline T=\dfrac{1241}{14}\approx88{,}6\ {}^\circ\text{C}$`,
  () => Plot([-.5, 3.5], [-1.6, 1.7]).axes().areaX(-sq(1.5), sq(1.5), y => y * y, y => 3 - y * y).fx(y => y * y, -1.5, 1.5).fx(y => 3 - y * y, -1.5, 1.5, 'c2').arrow(.36, .6, 2.64, .6, 'c3').svg());
add('appl', 'КР1, вариант 2, № 5', T`Пластинка — круговое кольцо с центром $O(0;0)$ и радиусами 20 см и 40 см. Найти количество тепла при нагревании от 20 °C до 100 °C, если теплоёмкость $0{,}385$ кДж, а плотность $\delta(x;y)=xy$.`, [
  T`$Q=c\,\Delta t\iint_D\delta\,dxdy,\ \ \Delta t=80$.`,
  T`Плотность не бывает отрицательной, а $xy<0$ во II и IV четвертях. Если посчитать формально, $\displaystyle\iint_Dxy\,dxdy=\int_0^{2\pi}\sin\varphi\cos\varphi\,d\varphi\int_{20}^{40}\rho^3d\rho=0$ и $Q=0$.`,
  T`Физический смысл получается при $\delta=|xy|$. По симметрии берём четыре первые четверти: $\displaystyle m=4\int_0^{\pi/2}\sin\varphi\cos\varphi\,d\varphi\int_{20}^{40}\rho^3d\rho=4\cdot\frac12\cdot\frac{40^4-20^4}4=1\,200\,000$.`,
  T`$Q=0{,}385\cdot80\cdot1\,200\,000$`], T`При $\delta=|xy|$: $\ Q=36\,960\,000$ (единицы как в условии, $x$ и $y$ в см). Буквально по условию $\iint_Dxy\,dxdy=0$. На экзамене уточните у преподавателя.`,
  () => Plot([-46, 46], [-46, 46], { w: 360 }).axes(20, 20).sector(0, PI / 2, () => 20, () => 40).sector(PI, 1.5 * PI, () => 20, () => 40).sector(PI / 2, PI, () => 20, () => 40, 'fill2').sector(1.5 * PI, 2 * PI, () => 20, () => 40, 'fill2').txt(20, 22, 'xy > 0', -10, 0).txt(-36, 22, 'xy < 0', 0, 0).svg());
add('appl', 'КР1, вариант 3, № 5', T`Пластинка — круглый диск с центром $O(0;0)$ и радиусом 20 см. Найти количество тепла при нагревании от 20 °C до 100 °C, если теплоёмкость $0{,}385$ кДж, а плотность $\delta(x;y)=1/r$.`, [
  T`Здесь $r$ — расстояние до центра, т.е. $\delta=\dfrac1\rho$. $\ Q=c\,\Delta t\iint_D\delta\,dxdy$.`,
  T`$\displaystyle m=\int_0^{2\pi}d\varphi\int_0^{20}\frac1\rho\cdot\rho\,d\rho=2\pi\cdot20=40\pi$`,
  T`$Q=0{,}385\cdot80\cdot40\pi=1232\pi$`], T`$Q=1232\pi\approx3870$ (в единицах условия)`,
  () => Plot([-24, 24], [-24, 24], { w: 340 }).axes(10, 10).sector(0, 2 * PI, () => 0, () => 20).par(t => 20 * Math.cos(t), t => 20 * Math.sin(t), 0, 2 * PI).arrow(0, 0, 14.1, 14.1, 'c3').svg());
add('appl', 'КР1, вариант 4, № 5', T`Определить суммарный заряд на части параболоида $2az=x^2+y^2$, вырезаемой цилиндром $x^2+y^2=a^2$, если плотность заряда $k\sqrt z$. Принять $a=3,\ k=1$.`, [
  T`$z=\dfrac{x^2+y^2}{2a},\ z'_x=\dfrac xa,\ z'_y=\dfrac ya$, поэтому $dS=\sqrt{1+\dfrac{x^2+y^2}{a^2}}\,dxdy$.`,
  T`Проекция — круг $x^2+y^2\le a^2$. В полярных координатах $\sqrt z=\dfrac\rho{\sqrt{2a}}$: $$q=\frac k{\sqrt{2a}}\int_0^{2\pi}d\varphi\int_0^a\rho^2\sqrt{1+\frac{\rho^2}{a^2}}\,d\rho.$$`,
  T`Замена $\rho=at$: $\displaystyle q=\frac{2\pi ka^3}{\sqrt{2a}}\int_0^1t^2\sqrt{1+t^2}\,dt$.`,
  T`$\displaystyle\int_0^1t^2\sqrt{1+t^2}\,dt=\frac18\Big(t(2t^2+1)\sqrt{1+t^2}-\ln(t+\sqrt{1+t^2})\Big)\Big|_0^1=\frac{3\sqrt2-\ln(1+\sqrt2)}8$`,
  T`При $a=3,\ k=1$: $\ q=\dfrac{54\pi}{\sqrt6}\cdot\dfrac{3\sqrt2-\ln(1+\sqrt2)}8$`], T`$q=\dfrac{9\sqrt6\,\pi}8\big(3\sqrt2-\ln(1+\sqrt2)\big)\approx29{,}1$`);

/* ===== Криволинейный ===== */
add('line', 'Прежний пример билета 1, № 5', T`Вычислить работу силы $\vec F=(2y-x)\vec i+(2y+x)\vec j$ при перемещении точки по прямой от $A(0;3)$ до $B(1;5)$.`, [
  T`Прямая: $\dfrac{x-0}{1-0}=\dfrac{y-3}{5-3}\Rightarrow y=2x+3,\ dy=2dx,\ 0\le x\le1$.`,
  T`$\displaystyle A=\int_0^1\big(2(2x+3)-x\big)dx+\big(2(2x+3)+x\big)\cdot2\,dx=\int_0^1(3x+6+10x+12)\,dx$`,
  T`$\displaystyle=\int_0^1(13x+18)\,dx=\frac{13}2+18$`], T`$24{,}5$`,
  () => Plot([-.6, 1.8], [-.4, 5.5], { eq: false, h: 280, w: 320 }).axes().par(t => t, t => 2 * t + 3, 0, 1, 'c1', 1).dot(0, 3, 'A(0; 3)', 10, 16).dot(1, 5, 'B(1; 5)').svg());
add('line', 'Прежний пример билета 2, № 5', T`Вычислить работу силы $\vec F=(3y-2x)\vec i+(x+2y)\vec j$ при перемещении точки вдоль параболы $y=5x-2x^2+1$ от $A(0;1)$ до $B(1;4)$.`, [
  T`$dy=(5-4x)dx,\ 0\le x\le1$.`,
  T`$\displaystyle\int P\,dx=\int_0^1\big(3(5x-2x^2+1)-2x\big)dx=\int_0^1(13x-6x^2+3)\,dx=\frac{13}2-2+3=\frac{15}2$`,
  T`$\displaystyle\int x\,dy=\int_0^1x(5-4x)\,dx=\frac52-\frac43=\frac76$, $\quad\displaystyle\int2y\,dy=y^2\Big|_1^4=15$`,
  T`$A=\dfrac{15}2+\dfrac76+15$`], T`$\dfrac{71}3\approx23{,}7$`,
  () => Plot([-.6, 1.8], [-.4, 4.6], { eq: false, h: 260, w: 320 }).axes().par(t => t, t => 5 * t - 2 * t * t + 1, 0, 1, 'c1', 2).dot(0, 1, 'A(0; 1)', 10, 14).dot(1, 4, 'B(1; 4)').svg());
add('line', 'КР2, вариант 1, № 1', T`Вычислить $\displaystyle\int_l(x^2-y^2)dx+xy\,dy$, $\ l$ — прямая $AB$, $A(1;1),\ B(3;4)$.`, [
  T`Прямая: $\dfrac{x-1}2=\dfrac{y-1}3\Rightarrow y=\dfrac{3x-1}2,\ dy=\dfrac32dx,\ 1\le x\le3$.`,
  T`$x^2-y^2+\frac32xy=x^2-\dfrac{9x^2-6x+1}4+\dfrac{9x^2-3x}4=x^2+\dfrac{3x-1}4$`,
  T`$\displaystyle\int_1^3\Big(x^2+\frac{3x-1}4\Big)dx=\frac{26}3+\frac{12-2}4=\frac{26}3+\frac52$`], T`$\dfrac{67}6$`,
  () => Plot([-.4, 3.8], [-.4, 4.5]).axes().par(t => t, t => 1.5 * t - .5, 1, 3, 'c1', 1).dot(1, 1, 'A', 8, 14).dot(3, 4, 'B').svg());
add('line', 'КР2, вариант 1, № 3', T`Вычислить $\displaystyle\int_l(x^2-2xy)dx+(y^2-2xy)dy$, $\ l$ — дуга параболы $y=x^2$ от $A(-1;1)$ до $B(1;1)$.`, [
  T`$dy=2x\,dx$. Подставляем: $x^2-2x^3+(x^4-2x^3)\cdot2x=x^2-2x^3+2x^5-4x^4$.`,
  T`По симметричному отрезку нечётные степени дают ноль: $\displaystyle2\int_0^1(x^2-4x^4)\,dx=2\Big(\frac13-\frac45\Big)$`], T`$-\dfrac{14}{15}$`,
  () => Plot([-1.5, 1.5], [-.3, 1.5]).axes().par(t => t, t => t * t, -1, 1, 'c1', 2).dot(-1, 1, 'A', -18, -8).dot(1, 1, 'B').svg());
add('line', 'КР2, вариант 1, № 4', T`Поле скоростей $\vec V=4y\,\vec i-x\,\vec j$. Найти работу поля по перемещению частицы вдоль дуги эллипса $x^2+4y^2=1$ из $A\big(0;\frac12\big)$ в $B(1;0)$.`, [
  T`$x=\cos t,\ y=\frac12\sin t$. Точке $A$ отвечает $t=\frac\pi2$, точке $B$ — $t=0$.`,
  T`$dx=-\sin t\,dt,\ dy=\frac12\cos t\,dt$: $\ 4y\,dx-x\,dy=\Big(-2\sin^2t-\dfrac{\cos^2t}2\Big)dt$`,
  T`$\displaystyle A=\int_{\pi/2}^0\Big(-2\sin^2t-\frac{\cos^2t}2\Big)dt=\int_0^{\pi/2}\Big(2\sin^2t+\frac{\cos^2t}2\Big)dt=2\cdot\frac\pi4+\frac12\cdot\frac\pi4$`], T`$\dfrac{5\pi}8$`,
  () => Plot([-1.3, 1.4], [-.8, .9]).axes(1, .5).par(Math.cos, t => Math.sin(t) / 2, 0, 2 * PI, 'dash').par(Math.cos, t => Math.sin(t) / 2, PI / 2, 0, 'c1', 1).dot(0, .5, 'A', 8, -10).dot(1, 0, 'B').svg());
add('line', 'КР2, вариант 2, № 1', T`Вычислить $\displaystyle\int_l2xy\,dx-x^2dy$, $\ l:\ x=2y^2$ от $O(0;0)$ до $A(2;1)$.`, [
  T`Удобно взять переменную $y$: $dx=4y\,dy,\ 0\le y\le1$.`,
  T`$2\cdot2y^2\cdot y\cdot4y-(2y^2)^2=16y^4-4y^4=12y^4$`,
  T`$\displaystyle\int_0^112y^4dy$`], T`$\dfrac{12}5$`,
  () => Plot([-.4, 2.5], [-.4, 1.4]).axes().par(t => 2 * t * t, t => t, 0, 1, 'c1', 1).dot(0, 0, 'O', -16, -8).dot(2, 1, 'A').svg());
add('line', 'КР2, вариант 2, № 3', T`Вычислить $\displaystyle\int_l\frac{dx}{y^2}+x^2dy$, $\ l:\ y=\frac1x$ от $A(1;1)$ до $B\big(4;\frac14\big)$.`, [
  T`$dy=-\dfrac{dx}{x^2},\ \dfrac1{y^2}=x^2$.`,
  T`$\displaystyle\int_1^4\Big(x^2+x^2\cdot\Big(-\frac1{x^2}\Big)\Big)dx=\int_1^4(x^2-1)\,dx=21-3$`], T`$18$`,
  () => Plot([-.4, 4.6], [-.4, 1.8]).axes().fn(x => 1 / x, .56, 4.5, 'dash').par(t => t, t => 1 / t, 1, 4, 'c1', 1).dot(1, 1, 'A').dot(4, .25, 'B').svg());
add('line', 'КР2, вариант 2, № 4', T`Поле скоростей $\vec V=8x\,\vec i-8y\,\vec j$. Найти работу поля вдоль кривой $y=\frac2x$ от $A(1;2)$ до $B\big(4;\frac12\big)$.`, [
  T`$P'_y=0=Q'_x$ — поле потенциально, путь не важен.`,
  T`$u=\int8x\,dx+\varphi(y)=4x^2+\varphi(y)$; $\ \varphi'(y)=-8y\Rightarrow u=4x^2-4y^2$.`,
  T`$A=u(B)-u(A)=(64-1)-(4-16)=63+12$`], T`$75$`,
  () => Plot([-.4, 4.6], [-.4, 2.5]).axes().fn(x => 2 / x, .82, 4.5, 'dash').par(t => t, t => 2 / t, 1, 4, 'c1', 1).dot(1, 2, 'A').dot(4, .5, 'B').svg());
add('line', 'КР2, вариант 3, № 1', T`Вычислить $\displaystyle\int_lx^2dx+\frac{dy}{y^2}$, $\ l:\ y=\frac1x$ от $A(1;1)$ до $B\big(5;\frac15\big)$.`, [
  T`$dy=-\dfrac{dx}{x^2},\ \dfrac1{y^2}=x^2\Rightarrow\dfrac{dy}{y^2}=-dx$.`,
  T`$\displaystyle\int_1^5(x^2-1)\,dx=\frac{124}3-4$`], T`$\dfrac{112}3$`,
  () => Plot([-.4, 5.6], [-.4, 1.8]).axes().fn(x => 1 / x, .56, 5.5, 'dash').par(t => t, t => 1 / t, 1, 5, 'c1', 1).dot(1, 1, 'A').dot(5, .2, 'B').svg());
add('line', 'КР2, вариант 3, № 3', T`Вычислить $\displaystyle\int_l\cos^3x\,dx+y\,dy$, $\ l:\ y=\sin x$ от $A(0;0)$ до $B\big(\frac\pi2;1\big)$.`, [
  T`Слагаемые разделяются: первое зависит только от $x$, второе только от $y$.`,
  T`$\displaystyle\int_0^{\pi/2}\cos^3x\,dx=\int_0^{\pi/2}(1-\sin^2x)\,d(\sin x)=1-\frac13=\frac23$`,
  T`$\displaystyle\int_0^1y\,dy=\frac12$`], T`$\dfrac76$`,
  () => Plot([-.4, 2.1], [-.3, 1.4]).axes().par(t => t, Math.sin, 0, PI / 2, 'c1', 1).dot(0, 0, 'A', -16, -8).dot(PI / 2, 1, 'B').svg());
add('line', 'КР2, вариант 3, № 4', T`Поле скоростей $\vec V=x\,\vec i-2y\,\vec j$. Найти работу поля вдоль кривой $x=2\sqrt y$ из $A(4;4)$ в $B(2;1)$.`, [
  T`$P'_y=0=Q'_x$ — поле потенциально: $u=\dfrac{x^2}2-y^2$.`,
  T`$A=u(2;1)-u(4;4)=(2-1)-(8-16)=1+8$`], T`$9$`,
  () => Plot([-.4, 4.6], [-.4, 4.5]).axes().par(t => 2 * sq(t), t => t, 4, 1, 'c1', 2).par(t => 2 * sq(t), t => t, 0, 1, 'dash').dot(4, 4, 'A').dot(2, 1, 'B', 10, 12).svg());
add('line', 'КР2, вариант 4, № 1', T`Вычислить $\displaystyle\int_lx^2y\,dy+(xy-1)\,dx$, $\ l:\ x=\cos t,\ y=2\sin t$ от $A(1;0)$ до $B(0;2)$.`, [
  T`$dx=-\sin t\,dt,\ dy=2\cos t\,dt,\ 0\le t\le\frac\pi2$.`,
  T`$x^2y\,dy=\cos^2t\cdot2\sin t\cdot2\cos t\,dt=4\cos^3t\sin t\,dt$, интеграл равен $-\cos^4t\Big|_0^{\pi/2}=1$.`,
  T`$(xy-1)dx=(2\sin t\cos t-1)(-\sin t)dt=(-2\sin^2t\cos t+\sin t)dt$, интеграл равен $-\dfrac23+1=\dfrac13$.`], T`$\dfrac43$`,
  () => Plot([-.5, 1.5], [-.4, 2.4]).axes().par(Math.cos, t => 2 * Math.sin(t), 0, PI / 2, 'c1', 1).dot(1, 0, 'A', 6, -10).dot(0, 2, 'B', 10, -4).svg());
add('line', 'КР2, вариант 4, № 3', T`Вычислить работу силы $\vec F=(3y+x)\vec i+(3x-y)\vec j$ вдоль дуги параболы $y=1-x^2$ от $A(0;1)$ до $B(1;0)$.`, [
  T`$P'_y=3=Q'_x$ — поле потенциально.`,
  T`$u=3xy+\dfrac{x^2}2-\dfrac{y^2}2$ (проверка: $u'_x=3y+x,\ u'_y=3x-y$).`,
  T`$A=u(1;0)-u(0;1)=\dfrac12-\Big(-\dfrac12\Big)$`], T`$1$`,
  () => Plot([-.5, 1.5], [-.4, 1.4]).axes().par(t => t, t => 1 - t * t, 0, 1, 'c1', 1).dot(0, 1, 'A', 8, -8).dot(1, 0, 'B', 6, -10).svg());

/* ===== Грин ===== */
add('green', 'Прежний пример билета 1, № 6', T`$$\oint\limits_C(5x+2xy)\,dx+(4y-2x^2)\,dy,\quad C:\ x=0,\ y=1,\ y=x$$`, [
  T`$P=5x+2xy,\ Q=4y-2x^2$. $\ Q'_x-P'_y=-4x-2x=-6x$.`,
  T`$D$ — треугольник $(0;0),\ (1;1),\ (0;1)$: $\ 0\le y\le1,\ 0\le x\le y$.`,
  T`$\displaystyle\iint_D(-6x)\,dxdy=-6\int_0^1dy\int_0^yx\,dx=-6\int_0^1\frac{y^2}2dy=-6\cdot\frac16$`], T`$-1$`,
  () => Plot([-.4, 1.5], [-.3, 1.4]).axes().poly([[0, 0], [1, 1], [0, 1]]).arrow(0, 0, 1, 1, 'c1', .55).arrow(1, 1, 0, 1, 'c1', .55).arrow(0, 1, 0, 0, 'c1', .55).txt(.6, .45, 'y = x').svg());
add('green', 'КР2, вариант 1, № 2', T`$$\oint\limits_Cxy\,dx+y^2dy,\quad C:\ x^2+y^2=4$$`, [
  T`$P=xy,\ Q=y^2$: $\ Q'_x-P'_y=0-x=-x$.`,
  T`$\displaystyle-\iint_Dx\,dxdy=-\int_0^{2\pi}\cos\varphi\,d\varphi\int_0^2\rho^2d\rho=0$, так как $\displaystyle\int_0^{2\pi}\cos\varphi\,d\varphi=0$.`], T`$0$`,
  () => Plot([-2.5, 2.5], [-2.4, 2.4], { w: 340 }).axes().sector(0, 2 * PI, () => 0, () => 2).par(t => 2 * Math.cos(t), t => 2 * Math.sin(t), 0, 2 * PI, 'c1', 3).svg());
add('green', 'КР2, вариант 2, № 2', T`$$\oint\limits_C2xy\,dy-y^2dx,\quad C:\ x^2+y^2=R^2$$`, [
  T`Внимание на порядок: при $dx$ стоит $P=-y^2$, при $dy$ — $Q=2xy$.`,
  T`$Q'_x-P'_y=2y-(-2y)=4y$`,
  T`$\displaystyle\iint_D4y\,dxdy=4\int_0^{2\pi}\sin\varphi\,d\varphi\int_0^R\rho^2d\rho=0$`], T`$0$`,
  () => Plot([-2.5, 2.5], [-2.4, 2.4], { w: 340 }).axes(0, 0).sector(0, 2 * PI, () => 0, () => 2).par(t => 2 * Math.cos(t), t => 2 * Math.sin(t), 0, 2 * PI, 'c1', 3).txt(2, 0, 'R', 5, -6).svg());
add('green', 'КР2, вариант 3, № 2', T`$$\oint\limits_C2(x^2+y^2)\,dx+(x+y)^2dy,$$ $C$ — контур треугольника $A(1;1),\ B(2;2),\ C(1;3)$.`, [
  T`$P=2(x^2+y^2),\ Q=(x+y)^2$: $\ Q'_x-P'_y=2(x+y)-4y=2x-2y$.`,
  T`Стороны: $AB:\ y=x$; $\ BC:\ y=4-x$; $\ AC:\ x=1$. Область: $1\le x\le2,\ x\le y\le4-x$.`,
  T`$\displaystyle\int_x^{4-x}(2x-2y)\,dy=2x(4-2x)-\big((4-x)^2-x^2\big)=16x-4x^2-16$`,
  T`$\displaystyle\int_1^2(16x-4x^2-16)\,dx=24-\frac{28}3-16$`], T`$-\dfrac43$`,
  () => Plot([-.3, 2.7], [-.3, 3.5]).axes().poly([[1, 1], [2, 2], [1, 3]]).arrow(1, 1, 2, 2, 'c1', .55).arrow(2, 2, 1, 3, 'c1', .55).arrow(1, 3, 1, 1, 'c1', .55).dot(1, 1, 'A', -16, 14).dot(2, 2, 'B').dot(1, 3, 'C', -16, -6).svg());
add('green', 'КР2, вариант 4, № 2', T`$$\oint\limits_C-x^2y\,dx+xy^2dy,\quad C:\ y=1-x,\ y=x+1,\ x=1$$`, [
  T`$P=-x^2y,\ Q=xy^2$: $\ Q'_x-P'_y=y^2+x^2$.`,
  T`Область: $0\le x\le1,\ 1-x\le y\le1+x$.`,
  T`$\displaystyle\int_{1-x}^{1+x}(x^2+y^2)\,dy=2x^3+\frac{(1+x)^3-(1-x)^3}3=2x^3+\frac{6x+2x^3}3=\frac{8x^3}3+2x$`,
  T`$\displaystyle\int_0^1\Big(\frac{8x^3}3+2x\Big)dx=\frac23+1$`], T`$\dfrac53$`,
  () => Plot([-.5, 1.6], [-.3, 2.4]).axes().poly([[0, 1], [1, 0], [1, 2]]).arrow(0, 1, 1, 0, 'c1', .55).arrow(1, 0, 1, 2, 'c1', .55).arrow(1, 2, 0, 1, 'c1', .55).svg());
add('green', 'КР2, вариант 4, № 4', T`Поле скоростей $\vec V=-(y+1)\vec i+x\,\vec j$. Найти работу поля вдоль окружности $x^2+(y+1)^2=9$.`, [
  T`Контур замкнут — применяем формулу Грина: $P=-(y+1),\ Q=x$, $\ Q'_x-P'_y=1+1=2$.`,
  T`$\displaystyle A=\iint_D2\,dxdy=2S_D=2\cdot\pi\cdot3^2$ (обход против часовой стрелки).`], T`$18\pi$`,
  () => Plot([-3.6, 3.6], [-4.4, 2.6], { w: 340 }).axes().poly(Array.from({ length: 60 }, (_, i) => [3 * Math.cos(i * PI / 30), -1 + 3 * Math.sin(i * PI / 30)])).par(t => 3 * Math.cos(t), t => -1 + 3 * Math.sin(t), 0, 2 * PI, 'c1', 3).dot(0, -1, '(0; −1)').svg());
more('green', T`$$\oint\limits_C-x^2y\,dx+xy^2dy,\quad C:\ x^2+y^2=4$$`, [
  T`$P=-x^2y,\ Q=xy^2$: $\ Q'_x-P'_y=y^2+x^2$.`,
  T`$D$ — круг радиуса $2$, в полярных $x^2+y^2=\rho^2$.`,
  T`$\displaystyle\iint_D(x^2+y^2)\,dxdy=\int_0^{2\pi}d\varphi\int_0^2\rho^2\cdot\rho\,d\rho=2\pi\cdot\frac{\rho^4}4\Big|_0^2=2\pi\cdot4$`], T`$8\pi$`,
  () => Plot([-2.5, 2.5], [-2.4, 2.4], { w: 340 }).axes().sector(0, 2 * PI, () => 0, () => 2).par(t => 2 * Math.cos(t), t => 2 * Math.sin(t), 0, 2 * PI, 'c1', 3).svg());
more('green', T`$$\oint\limits_C(x+y)^2dx-(x^2+y^2)\,dy,$$ $C$ — контур треугольника $O(0;0),\ A(1;0),\ B(0;1)$, обход против часовой стрелки.`, [
  T`$P=(x+y)^2,\ Q=-(x^2+y^2)$: $\ Q'_x-P'_y=-2x-2(x+y)=-4x-2y$.`,
  T`Гипотенуза $AB$: $y=1-x$. Область: $0\le x\le1,\ 0\le y\le1-x$.`,
  T`$\displaystyle\int_0^{1-x}(-4x-2y)\,dy=-4x(1-x)-(1-x)^2=3x^2-2x-1$`,
  T`$\displaystyle\int_0^1(3x^2-2x-1)\,dx=1-1-1$`], T`$-1$`,
  () => Plot([-.4, 1.5], [-.3, 1.4]).axes().poly([[0, 0], [1, 0], [0, 1]]).arrow(0, 0, 1, 0, 'c1', .55).arrow(1, 0, 0, 1, 'c1', .55).arrow(0, 1, 0, 0, 'c1', .55).dot(1, 0, 'A', 4, -10).dot(0, 1, 'B', 8, -4).svg());
more('green', T`$$\oint\limits_Cy^2dx+(x+y)^2dy,\quad C:\ y=x^2,\ y=x$$`, [
  T`$P=y^2,\ Q=(x+y)^2$: $\ Q'_x-P'_y=2(x+y)-2y=2x$.`,
  T`Линии пересекаются в $(0;0)$ и $(1;1)$. Область: $0\le x\le1,\ x^2\le y\le x$.`,
  T`$\displaystyle\iint_D2x\,dxdy=\int_0^12x(x-x^2)\,dx=\frac23-\frac12$`], T`$\dfrac16$`,
  () => Plot([-.4, 1.5], [-.3, 1.4]).axes().area(0, 1, x => x * x, x => x).par(t => t, t => t * t, 0, 1, 'c1', 1).arrow(1, 1, 0, 0, 'c1', .5).txt(.2, .55, 'y = x').txt(.8, .5, 'y = x²', 4, 8).svg());
more('green', T`$$\oint\limits_C(e^x-y^3)\,dx+(x^3+\cos y)\,dy,$$ $C$ — окружность $x^2+y^2=1$, обход <b>по часовой стрелке</b>.`, [
  T`$P=e^x-y^3,\ Q=x^3+\cos y$. Слагаемые $e^x$ и $\cos y$ при дифференцировании исчезают: $\ Q'_x-P'_y=3x^2+3y^2$.`,
  T`При обходе против часовой стрелки: $\displaystyle\iint_D3(x^2+y^2)\,dxdy=3\int_0^{2\pi}d\varphi\int_0^1\rho^3d\rho=3\cdot2\pi\cdot\frac14=\frac{3\pi}2$.`,
  T`По условию обход по часовой стрелке, поэтому меняем знак.`], T`$-\dfrac{3\pi}2$`,
  () => Plot([-1.4, 1.4], [-1.3, 1.3], { w: 340 }).axes().sector(0, 2 * PI, () => 0, () => 1).par(t => Math.cos(t), t => -Math.sin(t), 0, 2 * PI, 'c1', 3).svg());
more('green', T`$$\oint\limits_C(x-y^2)\,dx+2xy\,dy,$$ $C$ — граница верхнего полукруга $x^2+y^2\le4,\ y\ge0$, обход против часовой стрелки.`, [
  T`$P=x-y^2,\ Q=2xy$: $\ Q'_x-P'_y=2y+2y=4y$.`,
  T`Полукруг: $0\le\varphi\le\pi,\ 0\le\rho\le2$. Круг здесь не полный, поэтому интеграл от $\sin\varphi$ не равен нулю.`,
  T`$\displaystyle\iint_D4y\,dxdy=4\int_0^\pi\sin\varphi\,d\varphi\int_0^2\rho^2d\rho=4\cdot2\cdot\frac83$`], T`$\dfrac{64}3$`,
  () => Plot([-2.5, 2.6], [-.5, 2.5]).axes().sector(0, PI, () => 0, () => 2).par(t => 2 * Math.cos(t), t => 2 * Math.sin(t), 0, PI, 'c1', 2).arrow(-2, 0, 2, 0, 'c1', .7).svg());
more('green', T`$$\int\limits_{AB}(x^2-y)\,dx+(x+y^2)\,dy,$$ $AB$ — верхняя полуокружность $x^2+y^2=1$ от $A(1;0)$ до $B(-1;0)$. Решить с помощью формулы Грина.`, [
  T`Кривая не замкнута, а формула Грина работает только для замкнутого контура. Замкнём её отрезком $BA$ оси $Ox$: получится граница полукруга с обходом против часовой стрелки.`,
  T`$Q'_x-P'_y=1-(-1)=2$, значит, по всему контуру $\displaystyle\oint=\iint_D2\,dxdy=2S_D=2\cdot\frac\pi2=\pi$.`,
  T`На отрезке $BA$: $y=0,\ dy=0$, $x$ идёт от $-1$ до $1$: $\ \displaystyle\int_{BA}=\int_{-1}^1x^2dx=\frac23$.`,
  T`$\displaystyle\int_{AB}=\oint-\int_{BA}=\pi-\frac23$`], T`$\pi-\dfrac23$`,
  () => Plot([-1.4, 1.5], [-.4, 1.4]).axes().sector(0, PI, () => 0, () => 1).par(Math.cos, Math.sin, 0, PI, 'c1', 2).arrow(-1, 0, 1, 0, 'c2', .7).dot(1, 0, 'A', 8, -8).dot(-1, 0, 'B', -20, -8).svg());

/* ===== Не зависит от пути ===== */
const br = (a, b, xr, yr, o) => () => Plot(xr, yr, o).axes().arrow(a[0], a[1], b[0], a[1], 'c1', .6).arrow(b[0], a[1], b[0], b[1], 'c1', .6).seg(a[0], a[1], b[0], b[1], 'dash').dot(...a, 'A', -16, 14).dot(...b, 'B').svg('Путь интегрирования по ломаной');
add('free', 'Прежний пример билета 2, № 6', T`$$\int\limits_{A(1;0)}^{B(3;2)}(6x-2y)\,dx+(3y-2x)\,dy$$`, [
  T`$P'_y=-2=Q'_x$ — интеграл не зависит от пути.`,
  T`$u=\int(6x-2y)dx=3x^2-2xy+\varphi(y)$; $\ u'_y=-2x+\varphi'(y)=3y-2x\Rightarrow\varphi=\dfrac{3y^2}2$.`,
  T`$u(3;2)-u(1;0)=(27-12+6)-3$`,
  T`Проверка ломаной через $(3;0)$: $\displaystyle\int_1^36x\,dx+\int_0^2(3y-6)\,dy=24+(6-12)=18$.`], T`$18$`, br([1, 0], [3, 2], [-.4, 3.6], [-.5, 2.5]));
add('free', 'КР2, вариант 1, № 5', T`$$\int\limits_{(0;0)}^{(2;2)}(y^2+2xy)\,dx+(2xy+x^2)\,dy$$`, [
  T`$P'_y=2y+2x=Q'_x$ — не зависит от пути.`,
  T`$u=xy^2+x^2y$ (проверка: $u'_x=y^2+2xy,\ u'_y=2xy+x^2$).`,
  T`$u(2;2)-u(0;0)=8+8$`], T`$16$`, br([0, 0], [2, 2], [-.6, 2.6], [-.5, 2.5]));
add('free', 'КР2, вариант 2, № 5', T`$$\int\limits_{(1;2)}^{(3;4)}\frac yx\,dx+(y+\ln x)\,dy$$`, [
  T`$P'_y=\dfrac1x=Q'_x$ при $x>0$ — не зависит от пути.`,
  T`$u=\int\dfrac yxdx=y\ln x+\varphi(y)$; $\ u'_y=\ln x+\varphi'(y)=y+\ln x\Rightarrow\varphi=\dfrac{y^2}2$.`,
  T`$u(3;4)-u(1;2)=(4\ln3+8)-(0+2)$`], T`$6+4\ln3\approx10{,}4$`, br([1, 2], [3, 4], [-.4, 3.6], [-.4, 4.5]));
add('free', 'КР2, вариант 3, № 5', T`$$\int\limits_{(2;3)}^{(3;4)}(6xy^2+2x^3)\,dx+(6x^2y+3y^2)\,dy$$`, [
  T`$P'_y=12xy=Q'_x$ — не зависит от пути.`,
  T`$u=3x^2y^2+\dfrac{x^4}2+y^3$`,
  T`$u(3;4)=432+40{,}5+64=536{,}5$; $\ u(2;3)=108+8+27=143$`], T`$393{,}5$`, br([2, 3], [3, 4], [-.4, 3.8], [-.4, 4.5]));
add('free', 'КР2, вариант 4, № 5', T`$$\int\limits_{(0;2)}^{(1;4)}ye^xdx+e^xdy$$`, [
  T`$P'_y=e^x=Q'_x$ — не зависит от пути.`, T`$u=ye^x$`, T`$u(1;4)-u(0;2)=4e-2$`], T`$4e-2\approx8{,}87$`, br([0, 2], [1, 4], [-.6, 1.8], [-.4, 4.5], { eq: false, h: 280, w: 320 }));

/* ===== Числовые ряды ===== */
add('num', 'Прежний пример билета 2, № 7', T`$$\sum_{n=1}^\infty\frac{n+1}{7+3n}$$`, [
  T`Проверяем необходимый признак: $\lim\limits_{n\to\infty}\dfrac{n+1}{3n+7}=\dfrac13\ne0$.`, T`Необходимое условие сходимости не выполнено.`], 'Расходится');
add('num', 'КР3, вариант 1, № 1', T`$$\sum_{n=1}^\infty\frac{\sqrt[4]{n^3}}{\sqrt{n^3+3}}$$`, [
  T`Старшие степени: $\dfrac{n^{3/4}}{n^{3/2}}=\dfrac1{n^{3/4}}$. Сравниваем с $b_n=\dfrac1{n^{3/4}}$.`,
  T`$\lim\limits_{n\to\infty}\dfrac{a_n}{b_n}=\lim\limits_{n\to\infty}\dfrac{n^{3/2}}{\sqrt{n^3+3}}=1\ne0,\infty$ — ряды ведут себя одинаково.`,
  T`$\sum\frac1{n^{3/4}}$ — ряд Дирихле, $p=\frac34<1$, расходится.`], 'Расходится');
add('num', 'КР3, вариант 1, № 2', T`$$\sum_{n=1}^\infty\frac1{(3n+2)\ln^2(3n+2)}$$`, [
  T`$f(x)=\dfrac1{(3x+2)\ln^2(3x+2)}$ на $[1;+\infty)$ непрерывна, положительна, убывает — интегральный признак.`,
  T`$\displaystyle\int_1^{+\infty}\frac{dx}{(3x+2)\ln^2(3x+2)}=\frac13\int_1^{+\infty}\frac{d\ln(3x+2)}{\ln^2(3x+2)}=-\frac1{3\ln(3x+2)}\Big|_1^{+\infty}=\frac1{3\ln5}$`,
  T`Интеграл сходится, значит, сходится и ряд.`], 'Сходится');
add('num', 'КР3, вариант 2, № 1', T`$$\sum_{n=1}^\infty\frac{4n-3}{\sqrt{2n^3+1}}$$`, [
  T`Сравниваем с $b_n=\dfrac n{n^{3/2}}=\dfrac1{\sqrt n}$.`, T`$\lim\limits_{n\to\infty}\dfrac{a_n}{b_n}=\lim\limits_{n\to\infty}\dfrac{(4n-3)\sqrt n}{\sqrt{2n^3+1}}=\dfrac4{\sqrt2}\ne0,\infty$`, T`$\sum\frac1{\sqrt n}$ расходится ($p=\frac12<1$).`], 'Расходится');
add('num', 'КР3, вариант 2, № 2', T`$$\sum_{n=1}^\infty\frac{10n+1}{(3n+2)!}$$`, [
  T`Факториал — признак Даламбера. $a_{n+1}=\dfrac{10n+11}{(3n+5)!}$, $\ (3n+5)!=(3n+2)!(3n+3)(3n+4)(3n+5)$.`,
  T`$l=\lim\limits_{n\to\infty}\dfrac{10n+11}{10n+1}\cdot\dfrac1{(3n+3)(3n+4)(3n+5)}=1\cdot0=0<1$`], 'Сходится');
add('num', 'КР3, вариант 3, № 1', T`$$\sum_{n=1}^\infty\frac{4n+7}{3n^3+n}$$`, [
  T`Сравниваем с $b_n=\dfrac1{n^2}$.`, T`$\lim\limits_{n\to\infty}\dfrac{(4n+7)n^2}{3n^3+n}=\dfrac43\ne0,\infty$`, T`$\sum\frac1{n^2}$ сходится ($p=2>1$).`], 'Сходится');
add('num', 'КР3, вариант 3, № 2', T`$$\sum_{n=1}^\infty\frac1{(8n-3)\sqrt{\ln(8n-3)}}$$`, [
  T`$f(x)=\dfrac1{(8x-3)\sqrt{\ln(8x-3)}}$ на $[1;+\infty)$ непрерывна, положительна, убывает.`,
  T`$\displaystyle\int_1^{+\infty}f(x)dx=\frac18\int_1^{+\infty}\frac{d\ln(8x-3)}{\sqrt{\ln(8x-3)}}=\frac14\sqrt{\ln(8x-3)}\Big|_1^{+\infty}=+\infty$`], 'Расходится');
add('num', 'КР3, вариант 4, № 1', T`$$\sum_{n=1}^\infty\frac{4^{n-1}}{5n-2}$$`, [
  T`Признак Даламбера: $l=\lim\limits_{n\to\infty}\dfrac{4^n}{5n+3}\cdot\dfrac{5n-2}{4^{n-1}}=4\lim\limits_{n\to\infty}\dfrac{5n-2}{5n+3}=4>1$.`], 'Расходится');
add('num', 'КР3, вариант 4, № 2', T`$$\sum_{n=1}^\infty\frac{\sqrt{\operatorname{arcctg}(3n+2)}}{1+(3n+2)^2}$$`, [
  T`Рядом с $\operatorname{arcctg}$ стоит его производная — интегральный признак. $f(x)=\dfrac{\sqrt{\operatorname{arcctg}(3x+2)}}{1+(3x+2)^2}$ непрерывна, положительна, убывает.`,
  T`$d\operatorname{arcctg}(3x+2)=-\dfrac{3\,dx}{1+(3x+2)^2}$, поэтому $\displaystyle\int_1^{+\infty}f\,dx=-\frac13\cdot\frac23\operatorname{arcctg}^{3/2}(3x+2)\Big|_1^{+\infty}=\frac29\operatorname{arcctg}^{3/2}5$`,
  T`Интеграл сходится ($\operatorname{arcctg}x\to0$ при $x\to+\infty$).`], 'Сходится');

/* ===== Абсолютная и условная ===== */
add('abs', 'Прежний пример билета 1, № 7', T`$$\sum_{n=1}^\infty\frac{(-1)^{n+1}}{4^n+1}$$`, [
  T`Ряд из модулей: $\sum\dfrac1{4^n+1}$. Оценка: $\dfrac1{4^n+1}<\dfrac1{4^n}$.`, T`$\sum\frac1{4^n}$ — геометрическая прогрессия, $q=\frac14<1$, сходится. По I признаку сравнения сходится и ряд из модулей.`], 'Сходится абсолютно');
add('abs', 'КР3, вариант 1, № 3', T`$$\sum_{n=1}^\infty(-1)^n\frac n{(n+1)(n+2)(n+3)}$$`, [
  T`Модули: $\dfrac n{(n+1)(n+2)(n+3)}\sim\dfrac1{n^2}$.`, T`$\lim\limits_{n\to\infty}\dfrac{n\cdot n^2}{(n+1)(n+2)(n+3)}=1$, а $\sum\frac1{n^2}$ сходится.`], 'Сходится абсолютно');
add('abs', 'КР3, вариант 1, № 4', T`$$\sum_{n=1}^\infty(-1)^{n+1}\frac{2n+1}{n^2+1}$$`, [
  T`Модули: сравнение с $\frac1n$: $\lim\limits_{n\to\infty}\dfrac{(2n+1)n}{n^2+1}=2$, $\sum\frac1n$ расходится — абсолютной сходимости нет.`,
  T`Лейбниц, 1): $\lim\limits_{n\to\infty}\dfrac{2n+1}{n^2+1}=0$.`,
  T`Лейбниц, 2): $f(x)=\dfrac{2x+1}{x^2+1},\ f'(x)=\dfrac{2(x^2+1)-2x(2x+1)}{(x^2+1)^2}=\dfrac{2-2x-2x^2}{(x^2+1)^2}<0$ при $x\ge1$ — убывает.`], 'Сходится условно');
add('abs', 'КР3, вариант 2, № 3', T`$$\sum_{n=1}^\infty(-1)^n\frac{2n+1}{2^n}$$`, [
  T`Модули, признак Даламбера: $l=\lim\limits_{n\to\infty}\dfrac{2n+3}{2^{n+1}}\cdot\dfrac{2^n}{2n+1}=\dfrac12<1$ — сходится.`], 'Сходится абсолютно');
add('abs', 'КР3, вариант 2, № 4', T`$$\sum_{n=2}^\infty(-1)^{n+1}\frac2{n\ln n}$$`, [
  T`Модули, интегральный признак: $\displaystyle\int_2^{+\infty}\frac{2\,dx}{x\ln x}=2\ln\ln x\Big|_2^{+\infty}=+\infty$ — расходится.`,
  T`Лейбниц: $\dfrac2{n\ln n}\to0$; $\ n\ln n$ возрастает, значит, $a_n$ убывает. Оба условия выполнены.`], 'Сходится условно');
add('abs', 'КР3, вариант 3, № 3', T`$$\sum_{n=1}^\infty(-1)^n\frac{3n+2}{5^n}$$`, [
  T`Модули, признак Даламбера: $l=\lim\limits_{n\to\infty}\dfrac{3n+5}{5^{n+1}}\cdot\dfrac{5^n}{3n+2}=\dfrac15<1$.`], 'Сходится абсолютно');
add('abs', 'КР3, вариант 3, № 4', T`$$\sum_{n=1}^\infty(-1)^n\frac{5n+1}{\sqrt{4n^3+7}}$$`, [
  T`Модули: сравнение с $\frac1{\sqrt n}$: $\lim\limits_{n\to\infty}\dfrac{(5n+1)\sqrt n}{\sqrt{4n^3+7}}=\dfrac52$, $\sum\frac1{\sqrt n}$ расходится.`,
  T`Лейбниц, 1): $a_n\to0$.`,
  T`Лейбниц, 2): для $f(x)=\dfrac{5x+1}{\sqrt{4x^3+7}}$ знак $f'(x)$ совпадает со знаком $5(4x^3+7)-6x^2(5x+1)=-10x^3-6x^2+35$, при $x\ge2$ он отрицателен. С номера $n=2$ члены убывают, этого достаточно.`], 'Сходится условно');
add('abs', 'КР3, вариант 4, № 3', T`$$\sum_{n=1}^\infty(-1)^n\frac{7n+3}{n(9n+2)}$$`, [
  T`Модули: сравнение с $\frac1n$: $\lim\limits_{n\to\infty}\dfrac{7n+3}{9n+2}=\dfrac79$, $\sum\frac1n$ расходится.`,
  T`Лейбниц, 1): $a_n\to0$.`,
  T`Лейбниц, 2): $f(x)=\dfrac{7x+3}{9x^2+2x}$, знак $f'(x)$ совпадает со знаком $7(9x^2+2x)-(7x+3)(18x+2)=-63x^2-54x-6<0$ при $x\ge1$ — убывает.`], 'Сходится условно');
add('abs', 'КР3, вариант 4, № 4', T`$$\sum_{n=1}^\infty(-1)^n\frac1{\ln(n+1)}$$`, [
  T`Модули: $\ln(n+1)<n+1\Rightarrow\dfrac1{\ln(n+1)}>\dfrac1{n+1}$, а $\sum\frac1{n+1}$ расходится. По I признаку сравнения ряд из модулей расходится.`,
  T`Лейбниц: $\dfrac1{\ln(n+1)}\to0$, и так как логарифм возрастает, $a_n$ убывает.`], 'Сходится условно');

/* ===== Степенные ряды ===== */
const iv = (a, b, la, lb, ca, cb) => () => { const d = b - a, p = Plot([a - d * .55, b + d * .55], [-1, 1], { eq: false, h: 96, w: 440 });
  p.raw(`<path class="ax" d="M${p.X(a - d * .5)} ${p.Y(0)}H${p.X(b + d * .55)}"/>`).seg(a, 0, b, 0, 'thick');
  [[a, la, ca], [b, lb, cb]].forEach(([x, l, c]) => { c ? p.dot(x, 0) : p.hole(x, 0); p.txt(x, 0, l, 0, 26, '', 'middle'); });
  return p.txt((a + b) / 2, 0, 'сходится', 0, -14, '', 'middle').txt(a - d * .3, 0, 'расходится', 0, -14, 'mut', 'middle').txt(b + d * .3, 0, 'расходится', 0, -14, 'mut', 'middle').svg('Область сходимости на числовой оси'); };
add('pow', 'Прежний пример билета 1, № 8', T`$$\sum_{n=1}^\infty\frac{(x+1)^n}{\sqrt[3]{2n+1}}$$`, [
  T`$\lim\limits_{n\to\infty}\left|\dfrac{u_{n+1}}{u_n}\right|=|x+1|\lim\limits_{n\to\infty}\sqrt[3]{\dfrac{2n+1}{2n+3}}=|x+1|<1\Rightarrow-2<x<0$.`,
  T`$x=0$: $\sum\dfrac1{\sqrt[3]{2n+1}}$ — сравнение с $\sum\frac1{n^{1/3}}$, расходится.`,
  T`$x=-2$: $\sum\dfrac{(-1)^n}{\sqrt[3]{2n+1}}$ — признак Лейбница: $\dfrac1{\sqrt[3]{2n+1}}\to0$ и убывает, так как $2n+1$ растёт. Сходится (условно).`], T`$[-2;0)$`, iv(-2, 0, '−2', '0', 1, 0));
add('pow', 'Прежний пример билета 2, № 8', T`$$\sum_{n=1}^\infty\frac{(-1)^{n+1}(x-2)^n}{\sqrt{n+11}}$$`, [
  T`$\lim\limits_{n\to\infty}\left|\dfrac{u_{n+1}}{u_n}\right|=|x-2|\lim\limits_{n\to\infty}\sqrt{\dfrac{n+11}{n+12}}=|x-2|<1\Rightarrow1<x<3$.`,
  T`$x=3$: $\sum\dfrac{(-1)^{n+1}}{\sqrt{n+11}}$ — признак Лейбница: $\dfrac1{\sqrt{n+11}}\to0$ и убывает, так как $n+11$ растёт. Сходится (условно).`,
  T`$x=1$: $\sum\dfrac{(-1)^{n+1}(-1)^n}{\sqrt{n+11}}=-\sum\dfrac1{\sqrt{n+11}}$ — расходится (сравнение с $\sum\frac1{\sqrt n}$).`], T`$(1;3]$`, iv(1, 3, '1', '3', 0, 1));
add('pow', 'КР3, вариант 1, № 5', T`$$\sum_{n=1}^\infty\frac{(x-7)^{2n}}{4^n\sqrt{n(n+1)}}$$`, [
  T`Степень $2n$: $\lim\limits_{n\to\infty}\left|\dfrac{u_{n+1}}{u_n}\right|=\dfrac{(x-7)^2}4\lim\limits_{n\to\infty}\sqrt{\dfrac n{n+2}}=\dfrac{(x-7)^2}4<1\Rightarrow|x-7|<2\Rightarrow5<x<9$.`,
  T`$x=5$ и $x=9$: $(x-7)^{2n}=4^n$, получаем $\sum\dfrac1{\sqrt{n(n+1)}}$ — сравнение с $\sum\frac1n$, расходится на обоих концах.`], T`$(5;9)$`, iv(5, 9, '5', '9', 0, 0));
add('pow', 'КР3, вариант 2, № 5', T`$$\sum_{n=1}^\infty\frac{(x+5)^n}{(n+1)\ln(n+1)}$$`, [
  T`$\lim\limits_{n\to\infty}\left|\dfrac{u_{n+1}}{u_n}\right|=|x+5|\lim\limits_{n\to\infty}\dfrac{(n+1)\ln(n+1)}{(n+2)\ln(n+2)}=|x+5|<1\Rightarrow-6<x<-4$.`,
  T`$x=-4$: $\sum\dfrac1{(n+1)\ln(n+1)}$ — интегральный признак: $\ln\ln(x+1)\to\infty$, расходится.`,
  T`$x=-6$: $\sum\dfrac{(-1)^n}{(n+1)\ln(n+1)}$ — признак Лейбница: $\dfrac1{(n+1)\ln(n+1)}\to0$ и убывает, так как знаменатель растёт. Сходится (условно).`], T`$[-6;-4)$`, iv(-6, -4, '−6', '−4', 1, 0));
add('pow', 'КР3, вариант 3, № 5', T`$$\sum_{n=1}^\infty\frac{(-1)^n(x-3)^n}{5^n(n+1)}$$`, [
  T`$\lim\limits_{n\to\infty}\left|\dfrac{u_{n+1}}{u_n}\right|=\dfrac{|x-3|}5\lim\limits_{n\to\infty}\dfrac{n+1}{n+2}=\dfrac{|x-3|}5<1\Rightarrow-2<x<8$.`,
  T`$x=8$: $\sum\dfrac{(-1)^n}{n+1}$ — признак Лейбница: $\dfrac1{n+1}\to0$ и убывает. Сходится (условно).`,
  T`$x=-2$: $(-1)^n(-5)^n=5^n$, получаем $\sum\dfrac1{n+1}$ — расходится.`], T`$(-2;8]$`, iv(-2, 8, '−2', '8', 0, 1));
add('pow', 'КР3, вариант 4, № 5', T`$$\sum_{n=1}^\infty\frac{(x+2)^n}{(4n+1)\cdot4^n}$$`, [
  T`$\lim\limits_{n\to\infty}\left|\dfrac{u_{n+1}}{u_n}\right|=\dfrac{|x+2|}4\lim\limits_{n\to\infty}\dfrac{4n+1}{4n+5}=\dfrac{|x+2|}4<1\Rightarrow-6<x<2$.`,
  T`$x=2$: $\sum\dfrac1{4n+1}$ — сравнение с $\sum\frac1n$, расходится.`,
  T`$x=-6$: $\sum\dfrac{(-1)^n}{4n+1}$ — признак Лейбница: $\dfrac1{4n+1}\to0$ и убывает. Сходится (условно).`], T`$[-6;2)$`, iv(-6, 2, '−6', '2', 1, 0));

/* ===== Образец билета кафедры =====
   Задачи, добавленные позже, пишем в конец (номера остальных не сдвигаются) и на зачёт темы не считаем: иначе пройденная тема снова станет непройденной. */
const later = (...a) => { add(...a); PROBLEMS[PROBLEMS.length - 1].extra = true; };
later('order', 'Образец билета, № 3', T`$$\int_1^2dy\int_0^{2/y}f(x;y)\,dx$$`, [
  T`Область: $1\le y\le2,\ 0\le x\le\frac2y$. Слева ось $x=0$, справа гипербола $x=\frac2y$, снизу $y=1$, сверху $y=2$.`,
  T`Из $x=\frac2y$ получаем $y=\frac2x$. Гипербола проходит через точки $(1;2)$ и $(2;1)$, значит, по $x$ область занимает отрезок $0\le x\le2$.`,
  T`При $0\le x\le1$ стрелка по $y$ идёт от $y=1$ до прямой $y=2$.`,
  T`При $1\le x\le2$ — от $y=1$ до гиперболы $y=\frac2x$. Верхняя граница меняется при $x=1$, поэтому область делим.`],
  T`$$\int_0^1dx\int_1^2f(x;y)\,dy+\int_1^2dx\int_1^{2/x}f(x;y)\,dy$$`,
  () => Plot([-.4, 2.6], [-.3, 2.6]).axes().areaX(1, 2, () => 0, y => 2 / y).fn(x => 2 / x, .8, 2.5).seg(0, 1, 2.4, 1, 'c2').seg(0, 2, 1.4, 2, 'c2').seg(1, 1, 1, 2, 'dash').arrow(.5, 1, .5, 2, 'c3').arrow(1.4, 1, 1.4, 2 / 1.4, 'c3').txt(1.65, 1.35, 'y = 2/x', 4, -6).svg());
later('green', 'Образец билета, № 4', T`Используя формулу Грина, вычислить $$\oint\limits_{\triangle ABC}(\sin x-y^2)\,dx+(\operatorname{tg}y+xy)\,dy,$$ где $A(0;0),\ B(1;1),\ C(2;0)$.`, [
  T`$P=\sin x-y^2,\ Q=\operatorname{tg}y+xy$. $\ Q'_x-P'_y=y-(-2y)=3y$. Слагаемые $\sin x$ и $\operatorname{tg}y$ при дифференцировании исчезли. В треугольнике $0\le y\le1<\frac\pi2$, поэтому $\operatorname{tg}y$ непрерывен и формулу применять можно.`,
  T`Стороны: $AB:\ y=x\Rightarrow x=y$; $\ BC:\ y=2-x\Rightarrow x=2-y$; $\ AC:\ y=0$. Область: $0\le y\le1,\ y\le x\le2-y$.`,
  T`$\displaystyle\iint_D3y\,dxdy=\int_0^13y\,dy\int_y^{2-y}dx=\int_0^13y(2-2y)\,dy=\big(3y^2-2y^3\big)\Big|_0^1=3-2$`,
  T`Направление обхода в условии не указано, поэтому берём положительное, против часовой стрелки: $A\to C\to B\to A$. Напишите это в решении. При обходе $A\to B\to C\to A$ (по часовой стрелке) ответ был бы $-1$.`], T`$1$ (обход против часовой стрелки)`,
  () => Plot([-.4, 2.5], [-.4, 1.5]).axes().poly([[0, 0], [2, 0], [1, 1]]).arrow(0, 0, 2, 0, 'c1', .55).arrow(2, 0, 1, 1, 'c1', .55).arrow(1, 1, 0, 0, 'c1', .55).dot(0, 0, 'A', -18, -6).dot(1, 1, 'B').dot(2, 0, 'C', 6, -10).txt(.2, .6, 'x = y').txt(1.55, .6, 'x = 2 − y').svg());
later('pow', 'Образец билета, № 5', T`$$\sum_{n=1}^\infty\frac{(x+4)^n}{\sqrt[4]{n^2+5}\cdot2^n}$$`, [
  T`$\lim\limits_{n\to\infty}\left|\dfrac{u_{n+1}}{u_n}\right|=\dfrac{|x+4|}2\lim\limits_{n\to\infty}\sqrt[4]{\dfrac{n^2+5}{(n+1)^2+5}}=\dfrac{|x+4|}2<1\Rightarrow|x+4|<2\Rightarrow-6<x<-2$.`,
  T`$x=-2$: $(x+4)^n=2^n$, получаем $\sum\dfrac1{\sqrt[4]{n^2+5}}$. Сравним с $\sum\dfrac1{\sqrt n}$ $\left(p=\frac12<1,\text{ расходится}\right)$: $\lim\limits_{n\to\infty}\dfrac{\sqrt n}{\sqrt[4]{n^2+5}}=1$, значит, ряд расходится.`,
  T`$x=-6$: $(x+4)^n=(-2)^n$, получаем $\sum\dfrac{(-1)^n}{\sqrt[4]{n^2+5}}$ — признак Лейбница: $\dfrac1{\sqrt[4]{n^2+5}}\to0$ и убывает, так как $n^2+5$ растёт. Сходится (условно).`], T`$[-6;-2)$`, iv(-6, -2, '−6', '−2', 1, 0));
