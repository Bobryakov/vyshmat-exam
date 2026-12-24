// Теория: интегралы функций многих переменных. Формулы пишутся в LaTeX между $...$ и $$...$$.
const T = String.raw;
const box = (kind, title, html) => `<section class="bx ${kind}"><h4>${title}</h4>${html}</section>`;
const def = (html, title = 'Определение') => box('df', title, html);
const thm = (html, title = 'Теорема') => box('th', title, html);
const note = (html, title = 'Замечание') => box('nt', title, html);
const step = (html, why) => `<div class="st"><div>${html}</div>${why ? `<p class="why"><b>Почему:</b> ${why}</p>` : ''}</div>`;
const steps = (...a) => `<div class="steps">${a.join('')}</div>`;
const h = t => `<h3>${t}</h3>`;
const end = `<p class="qed">Теорема доказана.</p>`;
const THEORY = [];

/* ---------- С доказательством ---------- */
THEORY.push({
  id: 'd1', n: 1, proof: true, part: 'int', title: 'Теорема о среднем значении двойного интеграла', viz: 'mean', src: 'Лекция 1',
  full: [
    thm(T`<p>Если функция $z=f(x;y)$ непрерывна в замкнутой области $D$, то в области $D$ найдётся хотя бы одна точка $(x_0;y_0)$, в которой</p>
      $$\iint\limits_D f(x;y)\,dS=f(x_0;y_0)\cdot S_D,$$ <p>где $S_D$ — площадь области $D$.</p>`, 'Теорема о среднем'),
    h('Доказательство'),
    steps(
      step(T`Функция $f$ достигает в $D$ наименьшего значения $m$ и наибольшего $M$: $$m\le f(x;y)\le M\quad \forall (x;y)\in D.$$`, T`функция, непрерывная в замкнутой ограниченной области, достигает в ней своих наименьшего и наибольшего значений.`),
      step(T`Разобьём $D$ на части $D_1,\dots,D_n$ с площадями $\Delta S_i$ и возьмём точки $(x_i;y_i)\in D_i$. Тогда $$m\le f(x_i;y_i)\le M,\quad i=\overline{1;n}.$$`, T`неравенство верно во всех точках $D$, значит, и в выбранных.`),
      step(T`Умножим на $\Delta S_i>0$ и сложим все $n$ неравенств: $$\sum_{i=1}^n m\,\Delta S_i\le\sum_{i=1}^n f(x_i;y_i)\,\Delta S_i\le\sum_{i=1}^n M\,\Delta S_i.$$`, T`площадь положительна, поэтому знаки неравенств не меняются.`),
      step(T`Вынесем $m$ и $M$ за знаки сумм и перейдём к пределу при $n\to\infty$, $\max\Delta S_i\to0$ (части стягиваются в точку): $$m\iint\limits_D dS\le\iint\limits_D f(x;y)\,dS\le M\iint\limits_D dS.$$`, T`предел интегральной суммы по определению равен двойному интегралу, а нестрогие неравенства в пределе сохраняются.`),
      step(T`Так как $\iint_D dS=S_D$, то $$m\,S_D\le\iint\limits_D f\,dS\le M\,S_D\ \Big|:S_D>0\ \Rightarrow\ m\le\frac{\iint_D f\,dS}{S_D}\le M.$$`, T`интеграл от единицы равен площади области.`),
      step(T`Число между $m$ и $M$ функция принимает в некоторой точке $(x_0;y_0)\in D$: $$f(x_0;y_0)=\frac{\iint_D f\,dS}{S_D}\ \Rightarrow\ \iint\limits_D f\,dS=f(x_0;y_0)\,S_D.$$`, T`непрерывная в замкнутой (связной) области функция принимает все промежуточные значения между $m$ и $M$.`)
    ), end,
    note(T`Если $f\ge0$, то объём цилиндроида равен объёму прямого цилиндра с тем же основанием $D$ и высотой $f(x_0;y_0)$.`, 'Геометрический смысл')
  ].join(''),
  brief: T`$$f\in C(D),\ D\text{ — замкн.}\ \Rightarrow\ \exists (x_0;y_0)\in D:\ \iint_D f\,dS=f(x_0;y_0)\,S_D$$
    <p><b>Док-во.</b></p>
    $$\begin{aligned}&1)\ f\in C(D)\Rightarrow\exists\, m=\min_D f,\ M=\max_D f:\ m\le f\le M\ \ \forall(x;y)\in D\\
    &2)\ m\le f(x_i;y_i)\le M\ \big|\cdot\Delta S_i>0,\ \textstyle\sum_{i=1}^n\\
    &\quad m\textstyle\sum\Delta S_i\le\sum f(x_i;y_i)\Delta S_i\le M\sum\Delta S_i\\
    &3)\ n\to\infty,\ \max\Delta S_i\to0:\ \ m\,S_D\le\iint_D f\,dS\le M\,S_D\ \big|:S_D>0\\
    &4)\ m\le\frac{\iint_D f\,dS}{S_D}\le M,\ f\in C(D)\Rightarrow\exists(x_0;y_0)\in D:\ f(x_0;y_0)=\frac{\iint_D f\,dS}{S_D}\\
    &\Rightarrow\iint_D f\,dS=f(x_0;y_0)S_D\quad\blacksquare\end{aligned}$$
    <p>Геом. смысл ($f\ge0$): $V_{\text{цилиндроида}}=V_{\text{цилиндра}}$ с осн. $D$ и высотой $f(x_0;y_0)$.</p>`
});

THEORY.push({
  id: 'd2', n: 2, proof: true, part: 'int', title: 'Интеграл Эйлера–Пуассона', viz: 'euler', src: 'Лекция 3',
  full: [
    def(T`<p>Несобственный интеграл $\displaystyle\int_0^{+\infty}e^{-x^2}dx$ называется <b>интегралом Эйлера–Пуассона</b>.</p>`),
    thm(T`$$\int_0^{+\infty}e^{-x^2}dx=\frac{\sqrt\pi}{2}$$`, 'Что надо вывести'),
    h('Вывод'),
    `<p>${T`Первообразная $\int e^{-x^2}dx$ не выражается через элементарные функции, поэтому берём двойной интеграл от $e^{-(x^2+y^2)}$ по трём областям первой четверти ($x\ge0,\ y\ge0$):`}</p>`,
    T`<ul><li>$D_1$ — четверть круга радиуса $R$: $x^2+y^2\le R^2$;</li><li>$D_2$ — квадрат со стороной $R$: $0\le x\le R,\ 0\le y\le R$;</li><li>$D_3$ — четверть круга радиуса $R\sqrt2$: $x^2+y^2\le2R^2$.</li></ul>`,
    steps(
      step(T`По $D_1$ в полярных координатах ($dx\,dy=\rho\,d\rho\,d\varphi$): $$\iint\limits_{D_1}e^{-(x^2+y^2)}dxdy=\int_0^{\pi/2}\!d\varphi\int_0^R e^{-\rho^2}\rho\,d\rho=\frac\pi2\cdot\Big(-\frac12e^{-\rho^2}\Big)\Big|_0^R=\frac\pi4\big(1-e^{-R^2}\big).$$`, T`$\rho\,d\rho=-\tfrac12d(-\rho^2)$. Множитель $\rho$ (якобиан) и делает интеграл берущимся.`),
      step(T`По квадрату $D_2$: $$\iint\limits_{D_2}e^{-(x^2+y^2)}dxdy=\int_0^R e^{-x^2}dx\int_0^R e^{-y^2}dy=\Big(\int_0^R e^{-x^2}dx\Big)^2.$$`, T`$e^{-(x^2+y^2)}=e^{-x^2}e^{-y^2}$, пределы постоянны, а величина интеграла не зависит от обозначения переменной.`),
      step(T`По $D_3$ так же, как по $D_1$, но с радиусом $R\sqrt2$: $$\iint\limits_{D_3}e^{-(x^2+y^2)}dxdy=\frac\pi4\big(1-e^{-2R^2}\big).$$`),
      step(T`Так как $D_1\subset D_2\subset D_3$ и $e^{-(x^2+y^2)}>0$, то $$\frac\pi4\big(1-e^{-R^2}\big)<\Big(\int_0^R e^{-x^2}dx\Big)^2<\frac\pi4\big(1-e^{-2R^2}\big).$$`, T`для положительной функции интеграл по большей области больше.`),
      step(T`Извлечём корень (все части положительны): $$\frac{\sqrt\pi}2\sqrt{1-e^{-R^2}}<\int_0^R e^{-x^2}dx<\frac{\sqrt\pi}2\sqrt{1-e^{-2R^2}}.$$`),
      step(T`При $R\to\infty$ обе крайние части стремятся к $\frac{\sqrt\pi}2$, поэтому $$\int_0^{+\infty}e^{-x^2}dx=\lim_{R\to\infty}\int_0^R e^{-x^2}dx=\frac{\sqrt\pi}2.$$`, T`теорема о пределе трёх функций (о «двух милиционерах»).`)
    ), `<p class="qed">Что и требовалось доказать.</p>`,
    note(T`Функция $e^{-x^2}$ чётная, поэтому $$\int_{-\infty}^{+\infty}e^{-x^2}dx=2\int_0^{+\infty}e^{-x^2}dx=\sqrt\pi.$$ В конспекте 2025 года теорема сформулирована именно так, по всей оси. Вывод тот же, в конце добавьте эту строку.`, 'По всей оси')
  ].join(''),
  brief: T`$$\int_0^{\infty}e^{-x^2}dx=\frac{\sqrt\pi}2$$ <p><b>Вывод.</b> $x,y\ge0$: $\ D_1: x^2+y^2\le R^2;\ \ D_2: [0;R]\times[0;R];\ \ D_3: x^2+y^2\le 2R^2$</p>
    $$\begin{aligned}&1)\ \iint_{D_1}e^{-(x^2+y^2)}dxdy=\int_0^{\pi/2}\!\!d\varphi\int_0^R\! e^{-\rho^2}\rho d\rho=\tfrac\pi2\big(-\tfrac12e^{-\rho^2}\big)\big|_0^R=\tfrac\pi4(1-e^{-R^2})\\
    &2)\ \iint_{D_2}=\int_0^R\! e^{-x^2}dx\int_0^R\! e^{-y^2}dy=\Big(\int_0^R\! e^{-x^2}dx\Big)^2\\
    &3)\ \iint_{D_3}=\tfrac\pi4(1-e^{-2R^2})\ \ (R\to R\sqrt2)\\
    &4)\ D_1\subset D_2\subset D_3,\ e^{-(x^2+y^2)}>0\Rightarrow\iint_{D_1}<\iint_{D_2}<\iint_{D_3}\\
    &5)\ \tfrac{\sqrt\pi}2\sqrt{1-e^{-R^2}}<\int_0^R\! e^{-x^2}dx<\tfrac{\sqrt\pi}2\sqrt{1-e^{-2R^2}}\\
    &6)\ R\to\infty:\ \text{края}\to\tfrac{\sqrt\pi}2\ \Rightarrow\ \int_0^\infty e^{-x^2}dx=\tfrac{\sqrt\pi}2\ \text{(т. о трёх функциях)}\ \blacksquare\end{aligned}$$
    <p>По всей оси ($e^{-x^2}$ чётная): $\ \int_{-\infty}^{+\infty}e^{-x^2}dx=2\cdot\frac{\sqrt\pi}2=\sqrt\pi$.</p>`
});

THEORY.push({
  id: 'd3', n: 3, proof: true, part: 'int', title: 'Формула Грина (интеграл по замкнутому контуру)', viz: 'green', src: 'Лекция 7',
  full: [
    thm(T`<p>Пусть $C$ — граница замкнутой области $D\subset\mathbb R^2$ и функции $P(x;y),\ Q(x;y),\ \dfrac{\partial P}{\partial y},\ \dfrac{\partial Q}{\partial x}$ непрерывны в $D$. Тогда</p>
      $$\oint\limits_C P\,dx+Q\,dy=\iint\limits_D\Big(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Big)dxdy,$$<p>где контур $C$ обходится <b>против часовой стрелки</b>.</p>`, 'Формула Грина'),
    h('Доказательство'),
    T`<p>Пусть область $D$ правильная в направлениях $Ox$ и $Oy$. $A$ и $B$ — крайние левая и правая точки ($x=a$, $x=b$), $M$ и $N$ — нижняя и верхняя ($y=m$, $y=n$). Обозначим границы:</p>
      <ul><li>$AMB:\ y=y_1(x)$ — нижняя, $\ ANB:\ y=y_2(x)$ — верхняя;</li><li>$MAN:\ x=x_1(y)$ — левая, $\ MBN:\ x=x_2(y)$ — правая.</li></ul>`,
    steps(
      step(T`Вычислим интеграл от $\frac{\partial P}{\partial y}$, интегрируя сначала по $y$: $$\iint\limits_D\frac{\partial P}{\partial y}dxdy=\int_a^b dx\int_{y_1(x)}^{y_2(x)}\frac{\partial P}{\partial y}dy=\int_a^b P(x;y_2(x))dx-\int_a^b P(x;y_1(x))dx.$$`, T`по формуле Ньютона–Лейбница: первообразная для $\frac{\partial P}{\partial y}$ по $y$ — это $P$.`),
      step(T`Перейдём к криволинейным интегралам: $$=\int\limits_{ANB}P\,dx-\int\limits_{AMB}P\,dx=-\int\limits_{BNA}P\,dx-\int\limits_{AMB}P\,dx=-\oint\limits_C P\,dx.$$ $$\iint\limits_D\frac{\partial P}{\partial y}dxdy=-\oint\limits_C P\,dx\qquad(1)$$`, T`при смене направления интеграл II рода меняет знак, а $AMB$ и $BNA$ вместе дают обход $C$ против часовой стрелки.`),
      step(T`Аналогично, интегрируя сначала по $x$: $$\iint\limits_D\frac{\partial Q}{\partial x}dxdy=\int_m^n dy\int_{x_1(y)}^{x_2(y)}\frac{\partial Q}{\partial x}dx=\int_m^n Q(x_2(y);y)dy-\int_m^n Q(x_1(y);y)dy=$$ $$=\int\limits_{MBN}Q\,dy+\int\limits_{NAM}Q\,dy=\oint\limits_C Q\,dy\qquad(2)$$`, T`минус перед интегралом по $MAN$ «съедается» сменой направления на $NAM$.`),
      step(T`Вычтем (1) из (2): $$\iint\limits_D\Big(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Big)dxdy=\oint\limits_C P\,dx+Q\,dy.$$`)
    ), end,
    note(T`Если $D$ не является правильной, её разбивают на правильные части. Интегралы по общим границам проходятся дважды в противоположных направлениях и сокращаются.`),
    note(T`При $P=-y,\ Q=x$ получаем $\displaystyle S_D=\frac12\oint\limits_C x\,dy-y\,dx$.`, 'Площадь через контур'),
    note(T`Непрерывность нужна <b>во всей</b> области. Для $P=-\frac{y}{x^2+y^2},\ Q=\frac{x}{x^2+y^2}$ верно $Q'_x=P'_y$, но интеграл по окружности вокруг начала координат равен $2\pi$, а не $0$: в точке $(0;0)$ функции разрывны.`, 'Когда формулу применять нельзя')
  ].join(''),
  brief: T`<p>$C=\partial D$, обход $\circlearrowleft$; $\ P,Q,P'_y,Q'_x\in C(D)$ $\Rightarrow$</p> $$\oint_C Pdx+Qdy=\iint_D(Q'_x-P'_y)\,dxdy$$
    <p><b>Док-во.</b> $D$ — правильная по $Ox$ и $Oy$. $AMB: y_1(x)$ (низ), $ANB: y_2(x)$ (верх), $MAN: x_1(y)$ (лево), $MBN: x_2(y)$ (право).</p>
    $$\begin{aligned}&1)\ \iint_D P'_y\,dxdy=\int_a^b\!dx\int_{y_1}^{y_2}\!P'_y\,dy=\int_a^b\!P(x;y_2)dx-\int_a^b\!P(x;y_1)dx=\\&\quad=-\int_{BNA}\!Pdx-\int_{AMB}\!Pdx=-\oint_C Pdx\\
    &2)\ \iint_D Q'_x\,dxdy=\int_m^n\!dy\int_{x_1}^{x_2}\!Q'_x\,dx=\int_m^n\!Q(x_2;y)dy-\int_m^n\!Q(x_1;y)dy=\\&\quad=\int_{MBN}\!Qdy+\int_{NAM}\!Qdy=\oint_C Qdy\\
    &3)\ (2)-(1):\ \iint_D(Q'_x-P'_y)dxdy=\oint_C Pdx+Qdy\ \blacksquare\end{aligned}$$
    <p>$D$ не правильная $\Rightarrow$ разбить на правильные, $\oint$ по общим границам сокращаются.</p>`
});

THEORY.push({
  id: 'd4', n: 4, proof: true, part: 'int', title: 'Независимость криволинейного интеграла от пути и равенство ∂P/∂y = ∂Q/∂x', viz: 'indep', src: 'Лекция 7, лекция 8',
  full: [
    def(T`<p>Интеграл $\int_{AB}P\,dx+Q\,dy$ называется <b>не зависящим от пути</b>, если он одинаков для любого пути, соединяющего $A$ и $B$ в области $D$.</p>`),
    thm(T`<p>Пусть $P,\ Q,\ \dfrac{\partial P}{\partial y},\ \dfrac{\partial Q}{\partial x}$ непрерывны в <b>односвязной</b> области $D$. Чтобы $\int_{AB}P\,dx+Q\,dy$ не зависел от пути в $D$, необходимо и достаточно, чтобы</p>$$\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}\quad\forall(x;y)\in D.$$`, 'Критерий независимости'),
    h('Шаг 0. Связь с замкнутым контуром'),
    T`<p>Сначала покажем: интеграл не зависит от пути $\Leftrightarrow$ $\oint_C P\,dx+Q\,dy=0$ по любому замкнутому контуру $C\subset D$.</p>`,
    steps(
      step(T`Пусть $AmB$ и $AnB$ — два пути, $C=AmBnA$ — контур из них. Тогда $$\oint\limits_C=\int\limits_{AmB}+\int\limits_{BnA}=\int\limits_{AmB}-\int\limits_{AnB}.$$ Поэтому $\oint_C=0\ \Leftrightarrow\ \int_{AmB}=\int_{AnB}$.`, T`при смене направления интеграл II рода меняет знак. Пути и контур произвольны, поэтому рассуждение работает в обе стороны.`)
    ),
    h('Необходимость'),
    T`<p><b>Дано:</b> интеграл не зависит от пути, т.е. $\oint_C=0$ для любого $C\subset D$. <b>Доказать:</b> $P'_y=Q'_x$ в каждой точке.</p>`,
    steps(
      step(T`От противного: пусть в точке $M_0\in D$ равенство нарушено, например $$\frac{\partial Q}{\partial x}(M_0)-\frac{\partial P}{\partial y}(M_0)=2\sigma>0.$$`, T`если разность отрицательна, рассуждение то же с противоположным знаком.`),
      step(T`Возьмём круг $S$ малого радиуса $\rho$ с центром $M_0$ и границей $C$, во всех точках которого $\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}>\sigma$.`, T`частные производные непрерывны, поэтому рядом с $M_0$ разность близка к $2\sigma$.`),
      step(T`По формуле Грина $$\oint\limits_C P\,dx+Q\,dy=\iint\limits_S\Big(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Big)dxdy>\iint\limits_S\sigma\,dxdy=\sigma\pi\rho^2>0.$$ Нашёлся контур, интеграл по которому не равен нулю, — противоречие. Значит, $\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}$ всюду в $D$.`)
    ),
    h('Достаточность'),
    T`<p><b>Дано:</b> $P'_y=Q'_x$ всюду в $D$. <b>Доказать:</b> интеграл не зависит от пути.</p>`,
    steps(
      step(T`Возьмём любой контур $C\subset D$. Он ограничивает область $S\subset D$, и по формуле Грина $$\oint\limits_C P\,dx+Q\,dy=\iint\limits_S\Big(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Big)dxdy=\iint\limits_S0\,dxdy=0.$$`, T`здесь нужна односвязность: в области нет «дыр», поэтому всё, что внутри $C$, лежит в $D$.`),
      step(T`Контур произвольный, значит, по шагу 0 интеграл не зависит от пути.`)
    ), end
  ].join(''),
  brief: T`<p>$D$ — односвязная; $P,Q,P'_y,Q'_x\in C(D)$. Тогда</p>$$\int_{AB}Pdx+Qdy\ \text{не зависит от пути в }D\ \Leftrightarrow\ P'_y=Q'_x\ \ \forall(x;y)\in D$$
    <p><b>0)</b> $C=AmBnA$: $\ \oint_C=\int_{AmB}+\int_{BnA}=\int_{AmB}-\int_{AnB}$ $\Rightarrow$ (не зависит от пути $\Leftrightarrow\oint_C=0\ \forall C\subset D$).</p>
    <p><b>1) $\Rightarrow$</b> (от противного)</p>
    $$\begin{aligned}&\text{Дано: }\textstyle\oint_C=0\ \forall C\subset D.\ \text{Пусть }\exists M_0\in D:\ (Q'_x-P'_y)(M_0)=2\sigma>0\\
    &Q'_x,P'_y\in C(D)\Rightarrow\exists\text{ круг }S\text{ (центр }M_0,\text{ радиус }\rho):\ Q'_x-P'_y>\sigma\text{ в }S\\
    &\text{Грин: }\oint_{\partial S}Pdx+Qdy=\iint_S(Q'_x-P'_y)dxdy>\sigma\pi\rho^2>0\ \text{— противоречие}\end{aligned}$$
    <p><b>2) $\Leftarrow$</b></p>$$\begin{aligned}&\text{Дано: }P'_y=Q'_x\text{ в }D.\ \forall C\subset D,\ C=\partial S,\ S\subset D\ (D\text{ односвязна})\\
    &\text{Грин: }\oint_C Pdx+Qdy=\iint_S(Q'_x-P'_y)dxdy=\iint_S0\,dxdy=0\ \overset{0)}\Rightarrow\ \text{не зависит от пути}\ \blacksquare\end{aligned}$$`
});

/* ---------- Без доказательства ---------- */
THEORY.push({
  id: 'b1', n: 1, part: 'int', title: 'Двойной интеграл: определение, геометрический смысл, свойства. Приложения', viz: 'columns', src: 'Лекция 1, лекция 4.1',
  full: [
    h('Определение'),
    T`<p>Пусть $z=f(x;y)$ задана на замкнутой области $D$. Разобьём $D$ произвольно на части $D_1,\dots,D_n$ с площадями $\Delta S_1,\dots,\Delta S_n$, в каждой возьмём точку $M_i(x_i;y_i)\in D_i$.</p>`,
    def(T`<p>Сумма $\displaystyle\sum_{i=1}^n f(x_i;y_i)\Delta S_i$ называется <b>интегральной суммой</b> функции $f$ на области $D$.</p>`, 'Интегральная сумма'),
    def(T`<p><b>Двойным интегралом</b> от $f(x;y)$ по области $D$ называется предел интегральной суммы при $n\to\infty$, $\max\Delta S_i\to0$ (части стягиваются в точку), если он существует и не зависит ни от способа разбиения $D$, ни от выбора точек $M_i$:</p>$$\iint\limits_D f(x;y)\,dxdy=\lim_{\substack{n\to\infty\\ \max\Delta S_i\to0}}\sum_{i=1}^n f(x_i;y_i)\Delta S_i.$$`, 'Двойной интеграл'),
    thm(T`<p>Если $f(x;y)$ непрерывна в замкнутой области $D$, то двойной интеграл от неё по $D$ существует.</p>`, 'Достаточное условие существования'),
    h('Геометрический смысл'),
    T`<ol><li>Если $f\ge0$, то $\iint_D f\,dxdy=V$ — объём цилиндроида: снизу $D$, сверху поверхность $z=f(x;y)$, боковая поверхность параллельна $Oz$.</li><li>Если $f\le0$, интеграл равен $-V$. Если $f$ меняет знак, то $\iint_D f\,dS=V_1-V_2$ (объём над плоскостью минус объём под ней).</li><li>Если $f\equiv1$, то $\iint_D dxdy=S_D$ — площадь области.</li></ol>`,
    h('Основные свойства'),
    T`<ol><li><b>Аддитивность:</b> $D=D_1\cup D_2$ (без общих внутренних точек) $\Rightarrow\ \iint_D f\,dS=\iint_{D_1}f\,dS+\iint_{D_2}f\,dS$.</li>
      <li><b>Вынос множителя:</b> $\iint_D k f\,dS=k\iint_D f\,dS$.</li>
      <li><b>Линейность:</b> $\iint_D(f_1\pm f_2)\,dS=\iint_D f_1\,dS\pm\iint_D f_2\,dS$.</li>
      <li><b>Монотонность:</b> $f\le g$ в $D$ $\Rightarrow\ \iint_D f\,dS\le\iint_D g\,dS$.</li>
      <li><b>Теорема о среднем:</b> $f$ непрерывна в $D$ $\Rightarrow\ \exists(x_0;y_0)\in D:\ \iint_D f\,dS=f(x_0;y_0)S_D$.</li></ol>`,
    h('Приложения'),
    T`<ol><li>Площадь плоской области: $S_D=\iint_D dxdy$. Если $D:\ a\le x\le b,\ y_1(x)\le y\le y_2(x)$, то $S_D=\int_a^b dx\int_{y_1(x)}^{y_2(x)}dy=\int_a^b(y_2(x)-y_1(x))\,dx$.</li>
      <li>Объём цилиндрического тела: $V=\iint_D f(x;y)\,dxdy$.</li>
      <li>Площадь поверхности $z=f(x;y)$: $S=\iint_{D_{xy}}\sqrt{1+(f'_x)^2+(f'_y)^2}\,dxdy$.</li>
      <li>Масса пластинки с плотностью $\gamma(x;y)$: $M=\iint_D\gamma\,dxdy$.</li>
      <li>Статические моменты: $M_x=\iint_D y\gamma\,dxdy,\ M_y=\iint_D x\gamma\,dxdy$.</li>
      <li>Центр тяжести: $x_0=\dfrac{M_y}{M},\ y_0=\dfrac{M_x}{M}$.</li></ol>`,
    note(T`В прежнем примере билета вопрос звучал так: «Формула для вычисления площади области $D:\ a\le x\le b,\ y_1(x)\le y\le y_2(x)$». Ответ — первый пункт приложений.`, 'Как спрашивают')
  ].join(''),
  brief: T`<p>$D=\bigcup D_i$, $\Delta S_i$ — площади, $M_i(x_i;y_i)\in D_i$</p>$$\iint_D f\,dxdy=\lim_{\substack{n\to\infty\\\max\Delta S_i\to0}}\sum_{i=1}^n f(x_i;y_i)\Delta S_i,\quad\exists\text{ и не зависит от разбиения и выбора }M_i$$
    <p>$f\in C(D)$, $D$ замкн. $\Rightarrow\exists\iint_D f$.</p>
    <p><b>Геом. смысл:</b> $f\ge0:\ \iint_D f=V_{\text{цилиндроида}}$; $\ f\le0:\ -V$; $\ f\equiv1:\ \iint_D dxdy=S_D$.</p>
    <p><b>Свойства:</b></p>$$\begin{aligned}&1)\ D=D_1\cup D_2:\ \iint_D=\iint_{D_1}+\iint_{D_2}&&2)\ \iint_D kf=k\iint_D f\\&3)\ \iint_D(f_1\pm f_2)=\iint_D f_1\pm\iint_D f_2&&4)\ f\le g\Rightarrow\iint_D f\le\iint_D g\\&5)\ \exists(x_0;y_0)\in D:\iint_D f=f(x_0;y_0)S_D\end{aligned}$$
    <p><b>Приложения:</b></p>$$\begin{aligned}&S_D=\iint_D dxdy=\int_a^b(y_2-y_1)dx,\quad V=\iint_D f\,dxdy,\quad S_{\text{пов}}=\iint_{D_{xy}}\sqrt{1+f_x'^2+f_y'^2}\,dxdy\\&M=\iint_D\gamma\,dxdy,\quad M_x=\iint_D y\gamma,\ M_y=\iint_D x\gamma,\quad x_0=\tfrac{M_y}M,\ y_0=\tfrac{M_x}M\end{aligned}$$`
});

THEORY.push({
  id: 'b2', n: 2, part: 'int', title: 'Двойной интеграл в декартовых координатах. Сведение к повторному', viz: 'sweep', src: 'Лекция 2',
  full: [
    def(T`<p>Замкнутая область $D$ называется <b>правильной в направлении оси $Oy$</b> ($Ox$), если любая прямая, проходящая через внутреннюю точку $D$ параллельно этой оси, пересекает границу $D$ ровно в двух точках.</p>`, 'Правильная область'),
    h('Область правильная в направлении Oy'),
    T`<p>$D:\ a\le x\le b,\ \varphi_1(x)\le y\le\varphi_2(x)$, где $\varphi_1$ — нижняя, $\varphi_2$ — верхняя граница, обе непрерывны. Тогда</p>$$\iint\limits_D f\,dxdy=\int_a^b\Big(\int_{\varphi_1(x)}^{\varphi_2(x)}f(x;y)\,dy\Big)dx=\int_a^b dx\int_{\varphi_1(x)}^{\varphi_2(x)}f(x;y)\,dy.$$`,
    T`<p>Интеграл в скобках — <b>внутренний</b>, он берётся по $y$ при $x=\text{const}$ и даёт площадь сечения $S(x)$. Затем <b>внешний</b>: $\int_a^b S(x)\,dx$. Всё вместе — <b>повторный интеграл</b>.</p>`,
    h('Область правильная в направлении Ox'),
    T`<p>$D:\ c\le y\le d,\ \psi_1(y)\le x\le\psi_2(y)$, где $\psi_1$ — левая, $\psi_2$ — правая граница. Тогда</p>$$\iint\limits_D f\,dxdy=\int_c^d dy\int_{\psi_1(y)}^{\psi_2(y)}f(x;y)\,dx.$$`,
    h('Как расставить пределы'),
    T`<ol><li>Нарисовать область, найти точки пересечения границ.</li><li>Выбрать направление, при котором область не надо резать.</li><li>Провести внутри области прямую (стрелку) в этом направлении: где входит — нижний предел внутреннего интеграла, где выходит — верхний.</li><li>Крайние положения этой прямой дают <b>постоянные</b> пределы внешнего интеграла.</li></ol>`,
    note(T`Если область не является правильной или граница задана разными формулами на разных участках, $D$ разбивают на правильные части и складывают интегралы.`),
    note(T`Если $D$ — прямоугольник $a\le x\le b,\ c\le y\le d$ и $f=g(x)h(y)$, то $\iint_D f\,dxdy=\int_a^b g(x)dx\cdot\int_c^d h(y)dy$.`, 'Полезный частный случай')
  ].join(''),
  brief: T`<p>$D$ <b>правильная по $Oy$</b> $\Leftrightarrow$ $\forall$ прямая $\parallel Oy$ через внутр. точку $D$ пересекает $\partial D$ ровно в 2 точках (по $Ox$ — аналогично).</p>
    $$\begin{aligned}&D:\ a\le x\le b,\ \varphi_1(x)\le y\le\varphi_2(x):&&\iint_D f\,dxdy=\int_a^b\!dx\int_{\varphi_1(x)}^{\varphi_2(x)}\!f\,dy\\
    &D:\ c\le y\le d,\ \psi_1(y)\le x\le\psi_2(y):&&\iint_D f\,dxdy=\int_c^d\!dy\int_{\psi_1(y)}^{\psi_2(y)}\!f\,dx\end{aligned}$$
    <p>Внутренний: вторая переменная $=\text{const}$, $S(x)=\int_{\varphi_1}^{\varphi_2}f\,dy$; внешний: $\int_a^b S(x)dx$ (пределы — числа).</p>
    <p>$D$ не правильная $\Rightarrow D=\bigcup D_k$, $\iint_D=\sum\iint_{D_k}$.</p>`
});

THEORY.push({
  id: 'b3', n: 3, part: 'int', title: 'Замена переменных. Двойной интеграл в полярных координатах', viz: 'polar', src: 'Лекция 3',
  full: [
    thm(T`<p>Пусть $x=\varphi(u;v),\ y=\psi(u;v)$ — непрерывные дифференцируемые функции, взаимно однозначно отображающие область $D$ плоскости $Oxy$ на область $D^*$ плоскости $O^*uv$, и якобиан</p>$$J=\begin{vmatrix}\dfrac{\partial x}{\partial u}&\dfrac{\partial x}{\partial v}\\[2mm]\dfrac{\partial y}{\partial u}&\dfrac{\partial y}{\partial v}\end{vmatrix}$$<p>сохраняет знак в $D^*$. Тогда</p>$$\iint\limits_D f(x;y)\,dxdy=\iint\limits_{D^*}f(\varphi(u;v);\psi(u;v))\,|J|\,dudv.$$`, 'Замена переменных в двойном интеграле'),
    h('Полярные координаты'),
    T`<p>$\rho$ — расстояние от точки до полюса, $\varphi$ — угол с полярной осью:</p>$$x=\rho\cos\varphi,\quad y=\rho\sin\varphi,\quad x^2+y^2=\rho^2,\quad \tfrac yx=\operatorname{tg}\varphi.$$
      <p>Якобиан: $$J=\begin{vmatrix}\cos\varphi&-\rho\sin\varphi\\ \sin\varphi&\rho\cos\varphi\end{vmatrix}=\rho\cos^2\varphi+\rho\sin^2\varphi=\rho.$$</p>`,
    thm(T`$$\iint\limits_D f(x;y)\,dxdy=\iint\limits_{D^*}f(\rho\cos\varphi;\rho\sin\varphi)\,\rho\,d\rho\,d\varphi=\int_\alpha^\beta d\varphi\int_{\rho_1(\varphi)}^{\rho_2(\varphi)}f(\rho\cos\varphi;\rho\sin\varphi)\,\rho\,d\rho$$`, 'Формула в полярных координатах'),
    T`<p>Область должна быть <b>правильной в полярной системе</b>: любой луч из полюса, проходящий через внутреннюю точку $D$, пересекает границу в двух точках. $\alpha$ и $\beta$ — крайние лучи, $\rho_1(\varphi)$ — где луч входит в область, $\rho_2(\varphi)$ — где выходит.</p>
      <ul><li>Полюс <b>на границе</b> $D$: $\int_\alpha^\beta d\varphi\int_0^{\rho(\varphi)}\dots$</li><li>Полюс <b>внутри</b> $D$: $\int_0^{2\pi}d\varphi\int_0^{\rho(\varphi)}\dots$</li></ul>`,
    h('Когда переходить к полярным'),
    T`<p>Область — круг, кольцо, сектор, или под интегралом стоит $x^2+y^2$. Полезные уравнения:</p>
      <ul><li>$x^2+y^2=R^2\ \to\ \rho=R$;</li><li>$x^2+y^2=2ax\ \to\ \rho=2a\cos\varphi,\ -\frac\pi2\le\varphi\le\frac\pi2$;</li><li>$x^2+y^2=2ay\ \to\ \rho=2a\sin\varphi,\ 0\le\varphi\le\pi$;</li><li>$y=kx\ \to\ \varphi=\operatorname{arctg}k$.</li></ul>`,
    note(T`Главная ошибка — забыть множитель $\rho$: $dxdy=\rho\,d\rho\,d\varphi$.`, 'Не забыть')
  ].join(''),
  brief: T`<p>$x=\varphi(u;v),\ y=\psi(u;v)$ — дифф., $D\leftrightarrow D^*$ взаимно однозначно, $J$ не меняет знак:</p>
    $$\iint_D f\,dxdy=\iint_{D^*}f(\varphi(u;v);\psi(u;v))|J|\,dudv,\quad J=\begin{vmatrix}x'_u&x'_v\\y'_u&y'_v\end{vmatrix}$$
    <p><b>Полярные:</b> $x=\rho\cos\varphi,\ y=\rho\sin\varphi$</p>
    $$J=\begin{vmatrix}\cos\varphi&-\rho\sin\varphi\\\sin\varphi&\rho\cos\varphi\end{vmatrix}=\rho\ \Rightarrow\ \iint_D f\,dxdy=\int_\alpha^\beta\!d\varphi\int_{\rho_1(\varphi)}^{\rho_2(\varphi)}\!f(\rho\cos\varphi;\rho\sin\varphi)\,\rho\,d\rho$$
    <p>$O\in\partial D:\ \int_\alpha^\beta d\varphi\int_0^{\rho(\varphi)}$; $\quad O$ внутри $D:\ \int_0^{2\pi}d\varphi\int_0^{\rho(\varphi)}$.</p>
    <p>$x^2+y^2=R^2\to\rho=R$; $\ x^2+y^2=2ax\to\rho=2a\cos\varphi$; $\ x^2+y^2=2ay\to\rho=2a\sin\varphi$.</p>`
});

THEORY.push({
  id: 'b4', n: 4, part: 'int', title: 'Тройной интеграл: определение, свойства, вычисление, объём тела', viz: 'triple', src: 'Лекция 4.2',
  full: [
    def(T`<p>Пусть $u=f(x;y;z)$ задана на замкнутой области $D\subset\mathbb R^3$. Разобьём $D$ на части $D_1,\dots,D_n$ с объёмами $\Delta V_i$, выберем точки $(x_i;y_i;z_i)\in D_i$. <b>Тройным интегралом</b> называется предел интегральной суммы</p>$$\iiint\limits_D f(x;y;z)\,dv=\lim_{\substack{n\to\infty\\ \max\Delta V_i\to0}}\sum_{i=1}^n f(x_i;y_i;z_i)\Delta V_i,$$<p>если он существует и не зависит ни от способа разбиения, ни от выбора точек; $dv=dx\,dy\,dz$.</p>`),
    thm(T`<p>Если $f$ непрерывна в замкнутой области $D$, то тройной интеграл существует.</p>`, 'Достаточное условие существования'),
    h('Смысл'),
    T`<ul><li>$f\equiv1$: $\ V_D=\iiint_D dxdydz$ — <b>объём тела</b>.</li><li>$\gamma(x;y;z)$ — плотность: $\ m_D=\iiint_D\gamma\,dxdydz$ — <b>масса тела</b>.</li></ul>`,
    h('Основные свойства'),
    T`<ol><li>$D=D_1\cup D_2\Rightarrow\iiint_D f\,dv=\iiint_{D_1}f\,dv+\iiint_{D_2}f\,dv$.</li><li>$\iiint_D kf\,dv=k\iiint_D f\,dv$.</li><li>$\iiint_D(f_1\pm f_2)dv=\iiint_D f_1dv\pm\iiint_D f_2dv$.</li><li>$f_1\le f_2\Rightarrow\iiint_D f_1dv\le\iiint_D f_2dv$.</li><li>Теорема о среднем: $f$ непрерывна $\Rightarrow\exists(x_0;y_0;z_0)\in D:\ \iiint_D f\,dv=f(x_0;y_0;z_0)V_D$.</li></ol>`,
    h('Вычисление в декартовых координатах'),
    T`<p>Проецируем $D$ на плоскость $Oxy$, получаем область $G$. Пусть любая прямая, параллельная $Oz$ и проходящая через внутреннюю точку $D$, пересекает границу в двух точках; $z=z_1(x;y)$ — нижняя поверхность, $z=z_2(x;y)$ — верхняя. Тогда</p>
      $$\iiint\limits_D f\,dv=\iint\limits_G dxdy\int_{z_1(x;y)}^{z_2(x;y)}f\,dz=\int_a^b dx\int_{y_1(x)}^{y_2(x)}dy\int_{z_1(x;y)}^{z_2(x;y)}f(x;y;z)\,dz.$$
      <p>Сначала интегрируем по $z$ (считая $x,y$ постоянными), потом берём двойной интеграл по $G$.</p>`,
    thm(T`$$V_D=\iiint\limits_D dxdydz=\iint\limits_G\big(z_2(x;y)-z_1(x;y)\big)dxdy$$`, 'Объём тела'),
    h('Другие координаты'),
    T`<ul><li><b>Цилиндрические:</b> $x=\rho\cos\varphi,\ y=\rho\sin\varphi,\ z=z$; $\ dv=\rho\,d\rho\,d\varphi\,dz$.</li><li><b>Сферические:</b> $x=\rho\cos\varphi\sin\theta,\ y=\rho\sin\varphi\sin\theta,\ z=\rho\cos\theta$ $(0\le\varphi\le2\pi,\ 0\le\theta\le\pi)$; $\ dv=\rho^2\sin\theta\,d\rho\,d\varphi\,d\theta$.</li></ul>`
  ].join(''),
  brief: T`$$\iiint_D f\,dv=\lim_{\substack{n\to\infty\\\max\Delta V_i\to0}}\sum_{i=1}^n f(x_i;y_i;z_i)\Delta V_i,\quad\exists\text{ и не зависит от разбиения и выбора точек}$$
    <p>$f\in C(D)$, $D$ замкн. $\Rightarrow\exists$. $\ f\equiv1:\ \iiint_D dv=V_D$; $\ \gamma$ — плотность: $\iiint_D\gamma dv=m_D$.</p>
    <p><b>Свойства:</b> $\iiint_{D_1\cup D_2}=\iiint_{D_1}+\iiint_{D_2}$; $\ \iiint kf=k\iiint f$; $\ \iiint(f_1\pm f_2)=\iiint f_1\pm\iiint f_2$; $\ f_1\le f_2\Rightarrow\iiint f_1\le\iiint f_2$; $\ \iiint_D f=f(M_0)V_D,\ M_0\in D$.</p>
    <p><b>Вычисление:</b> $G=\text{пр}_{Oxy}D:\ a\le x\le b,\ y_1(x)\le y\le y_2(x)$; $\ z_1(x;y)\le z\le z_2(x;y)$</p>
    $$\iiint_D f\,dv=\int_a^b\!dx\int_{y_1(x)}^{y_2(x)}\!dy\int_{z_1(x;y)}^{z_2(x;y)}\!f\,dz,\qquad V_D=\iiint_D dv=\iint_G(z_2-z_1)\,dxdy$$
    <p>Цилиндр.: $dv=\rho\,d\rho d\varphi dz$; сферич.: $dv=\rho^2\sin\theta\,d\rho d\varphi d\theta$.</p>`
});

THEORY.push({
  id: 'b5', n: 5, part: 'int', title: 'Криволинейный интеграл по координатам. Работа в силовом поле', viz: 'work', src: 'Лекция 6',
  full: [
    h('Определение'),
    T`<p>На дуге $AB$ гладкой кривой задано поле $\vec F=P\,\vec i+Q\,\vec j+R\,\vec k$. Разобьём дугу точками на $n$ частей, концы соединим векторами $\overrightarrow{\Delta l_i}=(\Delta x_i;\Delta y_i;\Delta z_i)$, на каждой части возьмём точку $M_i$.</p>`,
    def(T`<p><b>Криволинейным интегралом II рода (по координатам)</b> называется предел интегральных сумм</p>$$\int\limits_{AB}\vec F\,d\vec l=\lim_{\substack{n\to\infty\\ \max|\overrightarrow{\Delta l_i}|\to0}}\sum_{i=1}^n\big(P(M_i)\Delta x_i+Q(M_i)\Delta y_i+R(M_i)\Delta z_i\big)=\int\limits_{AB}P\,dx+Q\,dy+R\,dz,$$<p>если он существует и не зависит ни от способа разбиения дуги, ни от выбора точек $M_i$. На плоскости: $\int_{AB}P(x;y)dx+Q(x;y)dy$.</p>`),
    thm(T`<p>Если $\vec F$ непрерывна на дуге $AB$ гладкой кривой, то интеграл существует.</p>`, 'Существование'),
    h('Физический смысл'),
    T`<p>$A=\int_{AB}P\,dx+Q\,dy$ — <b>работа</b> силы $\vec F=(P;Q)$ при перемещении материальной точки единичной массы из $A$ в $B$ по кривой.</p>`,
    h('Свойства'),
    T`<ol><li>При смене направления меняет знак: $\int_{AB}\vec F\,d\vec l=-\int_{BA}\vec F\,d\vec l$.</li><li>$\int_{AB}P\,dx+Q\,dy+R\,dz=\int_{AB}P\,dx+\int_{AB}Q\,dy+\int_{AB}R\,dz$.</li><li>Аддитивность: $\int_{AB}=\int_{AC}+\int_{CB}$, если $C\in AB$.</li><li>Линейность: постоянный множитель выносится, интеграл суммы равен сумме интегралов.</li></ol>`,
    h('Вычисление (в том числе работы)'),
    T`<ul><li>Кривая параметрическая $x=x(t),\ y=y(t)$, точке $A$ отвечает $t=\alpha$, точке $B$ — $t=\beta$: $$\int\limits_{AB}P\,dx+Q\,dy=\int_\alpha^\beta\big(P(x(t);y(t))x'(t)+Q(x(t);y(t))y'(t)\big)dt.$$</li>
      <li>Кривая $y=\varphi(x)$ от $x=a$ до $x=b$: $$\int\limits_{AB}P\,dx+Q\,dy=\int_a^b\big(P(x;\varphi(x))+Q(x;\varphi(x))\varphi'(x)\big)dx.$$</li>
      <li>Кривая $x=\psi(y)$ от $y=c$ до $y=d$: $\int_c^d\big(P(\psi(y);y)\psi'(y)+Q(\psi(y);y)\big)dy$.</li></ul>`,
    note(T`Нижний предел всегда отвечает <b>началу</b> пути, верхний — <b>концу</b>, даже если нижний предел больше верхнего.`, 'Пределы')
  ].join(''),
  brief: T`<p>$\vec F=(P;Q;R)$ на гладкой дуге $AB$; $\overrightarrow{\Delta l_i}=(\Delta x_i;\Delta y_i;\Delta z_i)$, $M_i$ — точка на $i$-й части:</p>
    $$\int_{AB}\!\vec Fd\vec l=\int_{AB}\!Pdx+Qdy+Rdz=\lim_{\substack{n\to\infty\\\max|\Delta l_i|\to0}}\sum_{i=1}^n\vec F(M_i)\cdot\overrightarrow{\Delta l_i}$$<p>($\exists$, не зависит от разбиения и выбора $M_i$)</p>
    <p>$\vec F\in C(AB)\Rightarrow\exists$. <b>Физ. смысл:</b> работа $A=\int_{AB}\vec F\,d\vec l$ силы $\vec F$ при перемещении точки ($m=1$) из $A$ в $B$.</p>
    <p><b>Свойства:</b> $\int_{AB}=-\int_{BA}$; $\ \int_{AB}=\int_{AC}+\int_{CB}$; $\ \int k\vec F=k\int\vec F$; $\ \int(\vec F_1\pm\vec F_2)=\int\vec F_1\pm\int\vec F_2$.</p>
    $$\begin{aligned}&x=x(t),y=y(t),\ A\!:t=\alpha,\ B\!:t=\beta:&&\int_{AB}Pdx+Qdy=\int_\alpha^\beta(Px'_t+Qy'_t)dt\\&y=\varphi(x),\ A\!:x=a,\ B\!:x=b:&&\int_{AB}Pdx+Qdy=\int_a^b\big(P(x;\varphi)+Q(x;\varphi)\varphi'\big)dx\end{aligned}$$`
});

THEORY.push({
  id: 'b6', n: 6, part: 'int', title: 'Потенциальное поле, потенциальная функция. Интеграл, не зависящий от пути', viz: 'paths', src: 'Лекция 8',
  full: [
    def(T`<p>Поле $\vec F=(P;Q)$ называется <b>потенциальным</b>, если существует функция $u(x;y)$, для которой $\vec F=\operatorname{grad}u$, т.е.</p>$$\frac{\partial u}{\partial x}=P,\qquad\frac{\partial u}{\partial y}=Q.$$<p>Функция $u(x;y)$ называется <b>потенциальной функцией</b> (потенциалом) поля. При этом $du=P\,dx+Q\,dy$ — полный дифференциал.</p>`, 'Потенциальное поле и потенциал'),
    thm(T`<p>Пусть $P,Q$ непрерывны вместе с частными производными в односвязной области. Следующие условия равносильны:</p><ol><li>$\dfrac{\partial P}{\partial y}=\dfrac{\partial Q}{\partial x}$;</li><li>поле $\vec F=(P;Q)$ потенциально;</li><li>$\int_L P\,dx+Q\,dy$ не зависит от пути $L$, а только от его начала и конца;</li><li>$\oint_C P\,dx+Q\,dy=0$ по любому замкнутому контуру $C$.</li></ol>`, 'Равносильные условия'),
    h('Вычисление потенциальной функции'),
    T`<p>По определению $u(x;y)=\displaystyle\int_{(x_0;y_0)}^{(x;y)}P\,dx+Q\,dy+C$. Путь берём ломаной из отрезков, параллельных осям:</p>
      $$u(x;y)=\int_{x_0}^x P(t;y_0)\,dt+\int_{y_0}^y Q(x;t)\,dt+C.$$
      <p><b>Второй способ</b> (удобен на экзамене):</p>
      <ol><li>$u=\int P\,dx+\varphi(y)$ (считая $y$ постоянной);</li><li>из $u'_y=Q$ находим $\varphi'(y)$;</li><li>$\varphi(y)=\int\varphi'(y)dy+C$.</li></ol>`,
    h('Вычисление интеграла, не зависящего от пути'),
    T`<p>Сначала проверяем $\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}$. Затем любой из способов, $A(x_0;y_0),\ B(x_1;y_1)$:</p>
      <ol><li>Ломаная $ADB$ через $D(x_1;y_0)$: $$\int_A^B P\,dx+Q\,dy=\int_{x_0}^{x_1}P(x;y_0)\,dx+\int_{y_0}^{y_1}Q(x_1;y)\,dy.$$</li>
      <li>Ломаная $ACB$ через $C(x_0;y_1)$: $$\int_A^B P\,dx+Q\,dy=\int_{y_0}^{y_1}Q(x_0;y)\,dy+\int_{x_0}^{x_1}P(x;y_1)\,dx.$$</li>
      <li>Через потенциал (аналог формулы Ньютона–Лейбница): $$\int_A^B P\,dx+Q\,dy=u(B)-u(A).$$</li></ol>`,
    note(T`Работа потенциального поля равна $u(B)-u(A)$: она не зависит от траектории, а по замкнутому пути равна нулю.`, 'Физический смысл')
  ].join(''),
  brief: T`$$\vec F=(P;Q)\text{ потенциально}\Leftrightarrow\exists u:\ \vec F=\operatorname{grad}u,\ \text{т.е. }u'_x=P,\ u'_y=Q\ \ (du=Pdx+Qdy);\quad u\text{ — потенциал}$$
    <p>В односвязной области, $P,Q\in C^1$: $\ P'_y=Q'_x\Leftrightarrow\vec F$ потенц. $\Leftrightarrow\int_L$ не зависит от пути $\Leftrightarrow\oint_C=0\ \forall C$.</p>
    $$u(x;y)=\int_{x_0}^x\!P(t;y_0)dt+\int_{y_0}^y\!Q(x;t)dt+C$$
    <p>или: $u=\int P\,dx+\varphi(y)\to u'_y=Q\to\varphi(y)$.</p>
    <p><b>Интеграл</b> ($P'_y=Q'_x$), $A(x_0;y_0),B(x_1;y_1)$:</p>
    $$\int_A^B\!Pdx+Qdy=\int_{x_0}^{x_1}\!P(x;y_0)dx+\int_{y_0}^{y_1}\!Q(x_1;y)dy=u(B)-u(A)$$`
});

THEORY.push({
  id: 'b7', n: 7, part: 'int', title: 'Поверхностный интеграл первого рода: определение, физический смысл', viz: 'surface', src: 'Лекция 9',
  full: [
    h('Определение'),
    T`<p>Пусть $S$ — гладкая поверхность, на ней задана непрерывная функция $g(x;y;z)$. Разобьём $S$ на части с площадями $\Delta S_i$, на каждой возьмём точку $M_i$.</p>`,
    def(T`<p><b>Поверхностным интегралом I рода</b> называется предел интегральных сумм</p>$$\iint\limits_S g(x;y;z)\,dS=\lim_{\substack{n\to\infty\\ \max\Delta S_i\to0}}\sum_{i=1}^n g(M_i)\,\Delta S_i,$$<p>если он существует и не зависит от способа разбиения и выбора точек.</p>`),
    h('Вычисление'),
    T`<ul><li>Поверхность задана явно $z=f(x;y)$, $D_{xy}$ — её проекция на $Oxy$: $$\iint\limits_S g(x;y;z)\,dS=\iint\limits_{D_{xy}}g(x;y;f(x;y))\sqrt{1+(f'_x)^2+(f'_y)^2}\,dxdy.$$</li>
      <li>Параметрически $\vec r=\vec r(u;v)$, $(u;v)\in D$: с обозначениями $A=\vec r\,'_u\cdot\vec r\,'_u,\ B=\vec r\,'_u\cdot\vec r\,'_v,\ C=\vec r\,'_v\cdot\vec r\,'_v$ $$\iint\limits_S g\,dS=\iint\limits_D g(x(u;v);y(u;v);z(u;v))\sqrt{AC-B^2}\,du\,dv.$$ Так определение дано в вашей лекции.</li></ul>`,
    h('Смысл'),
    T`<ul><li><b>Физический:</b> если $g$ — поверхностная плотность, то $\iint_S g\,dS$ — <b>масса</b> поверхности (если плотность заряда — то суммарный заряд).</li><li><b>Геометрический:</b> при $g\equiv1$ получаем <b>площадь</b> поверхности: $\iint_S dS$.</li></ul>`,
    note(T`Интеграл I рода не зависит от выбора стороны поверхности (в отличие от II рода).`)
  ].join(''),
  brief: T`<p>$S$ — гладкая, $g\in C(S)$, $S=\bigcup S_i$, $M_i\in S_i$:</p>$$\iint_S g\,dS=\lim_{\substack{n\to\infty\\\max\Delta S_i\to0}}\sum_{i=1}^n g(M_i)\Delta S_i\quad(\exists,\text{ не зависит от разбиения и }M_i)$$
    $$\begin{aligned}&z=f(x;y):&&\iint_S g\,dS=\iint_{D_{xy}}g(x;y;f)\sqrt{1+f_x'^2+f_y'^2}\,dxdy\\&\vec r=\vec r(u;v):&&\iint_S g\,dS=\iint_D g\,\sqrt{AC-B^2}\,dudv,\ \ A=\vec r_u'^{\,2},\ B=\vec r\,'_u\vec r\,'_v,\ C=\vec r_v'^{\,2}\end{aligned}$$
    <p><b>Физ. смысл:</b> $g$ — плотность $\Rightarrow\iint_S g\,dS=m$ (масса поверхности). $\ g\equiv1\Rightarrow$ площадь $S$. От стороны поверхности не зависит.</p>`
});

THEORY.push({
  id: 'b8', n: 8, part: 'int', title: 'Поверхностный интеграл второго рода. Поток вектора через поверхность', viz: 'flux', src: 'Лекция 9',
  full: [
    h('Ориентация поверхности'),
    T`<p>Единичная нормаль к поверхности $\vec r=\vec r(u;v)$: $\ \vec n=\dfrac{\vec r\,'_u\times\vec r\,'_v}{|\vec r\,'_u\times\vec r\,'_v|}=(\cos\alpha;\cos\beta;\cos\gamma)$. У <b>ориентируемой</b> (двусторонней) поверхности в каждой точке есть две единичные нормали: $\vec n$ и $-\vec n$. Выбор одной из них — выбор стороны.</p>`,
    def(T`<p>Пусть $\vec u=(P;Q;R)$ — векторное поле, $\vec n=(\cos\alpha;\cos\beta;\cos\gamma)$ — единичная нормаль выбранной стороны $S$. <b>Поверхностным интегралом II рода</b> называется</p>
      $$\iint\limits_S(P\cos\alpha+Q\cos\beta+R\cos\gamma)\,dS=\iint\limits_S\vec u\cdot\vec n\,dS.$$<p>Он же называется <b>потоком</b> векторного поля $\vec u$ через поверхность $S$.</p>`, 'Интеграл II рода, поток'),
    h('Координатная запись'),
    T`<p>Так как $\cos\alpha\,dS=dy\,dz,\ \cos\beta\,dS=dz\,dx,\ \cos\gamma\,dS=dx\,dy$, то</p>$$\Pi=\iint\limits_S P\,dy\,dz+Q\,dz\,dx+R\,dx\,dy.$$`,
    h('Физический смысл'),
    T`<p>Если $\vec u$ — скорость течения жидкости, то поток равен <b>количеству жидкости, протекающей за единицу времени через поверхность $S$</b> в сторону нормали $\vec n$.</p>`,
    h('Свойства и вычисление'),
    T`<ul><li>При смене стороны (ориентации) поверхности интеграл II рода меняет знак.</li><li>Для $z=f(x;y)$ и верхней стороны ($\cos\gamma>0$): $$\iint\limits_S\vec u\cdot\vec n\,dS=\iint\limits_{D_{xy}}\big(-P f'_x-Q f'_y+R\big)\Big|_{z=f(x;y)}dxdy.$$</li></ul>`
  ].join(''),
  brief: T`<p>$\vec u=(P;Q;R)$, $\vec n=(\cos\alpha;\cos\beta;\cos\gamma)$ — ед. нормаль выбранной стороны $S$, $\ \vec n=\pm\frac{\vec r\,'_u\times\vec r\,'_v}{|\vec r\,'_u\times\vec r\,'_v|}$</p>
    $$\Pi=\iint_S\vec u\cdot\vec n\,dS=\iint_S(P\cos\alpha+Q\cos\beta+R\cos\gamma)dS=\iint_S Pdydz+Qdzdx+Rdxdy$$
    <p>Это инт. II рода = <b>поток</b> $\vec u$ через $S$. Смена стороны ($\vec n\to-\vec n$) $\Rightarrow$ смена знака.</p>
    <p><b>Физ. смысл:</b> $\vec u$ — скорость жидкости $\Rightarrow\Pi$ — кол-во жидкости через $S$ в ед. времени.</p>
    <p>$z=f(x;y)$, верхняя сторона: $\ \Pi=\iint_{D_{xy}}(-Pf'_x-Qf'_y+R)\,dxdy$.</p>`
});

THEORY.push({
  id: 'b9', n: 9, part: 'int', title: 'Дивергенция векторного поля. Теорема Остроградского–Гаусса', viz: 'div', src: 'Лекция 9',
  full: [
    def(T`<p><b>Дивергенцией</b> дифференцируемого поля $\vec u=(P;Q;R)$ называется скалярная функция</p>$$\operatorname{div}\vec u=\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}=\vec\nabla\cdot\vec u,\qquad\vec\nabla=\Big(\frac\partial{\partial x};\frac\partial{\partial y};\frac\partial{\partial z}\Big).$$`, 'Дивергенция'),
    T`<p>Дивергенция показывает мощность источников поля в точке: $\operatorname{div}\vec u>0$ — источник, $\operatorname{div}\vec u<0$ — сток, $\operatorname{div}\vec u=0$ — нет ни источника, ни стока. Поле, у которого $\operatorname{div}\vec u=0$ всюду, называется <b>соленоидальным</b>.</p>`,
    thm(T`<p>Пусть $\Omega$ — замкнутая область (тело) в $\mathbb R^3$, правильная в направлении всех трёх осей, $S$ — её граница, $P,Q,R$ непрерывны вместе с частными производными в $\Omega$, $\vec n$ — <b>внешняя</b> нормаль. Тогда</p>
      $$\iiint\limits_\Omega\Big(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}\Big)dxdydz=\oiint\limits_S(P\cos\alpha+Q\cos\beta+R\cos\gamma)\,dS,$$
      <p>в векторной форме:</p>$$\iiint\limits_\Omega\operatorname{div}\vec u\,dv=\oiint\limits_S\vec u\cdot\vec n\,dS.$$`, 'Теорема Остроградского–Гаусса'),
    T`<p><b>Словами:</b> поток поля через замкнутую поверхность наружу равен тройному интегралу от дивергенции по телу, ограниченному этой поверхностью.</p>`,
    note(T`Если $\operatorname{div}\vec u=0$, то поток через замкнутую поверхность равен нулю: сколько жидкости вошло, столько и вышло.`, 'Следствие')
  ].join(''),
  brief: T`$$\vec u=(P;Q;R):\quad\operatorname{div}\vec u=P'_x+Q'_y+R'_z=\vec\nabla\cdot\vec u$$
    <p>$\operatorname{div}\vec u>0$ — источник, $<0$ — сток, $\equiv0$ — поле соленоидальное.</p>
    <p><b>Остроградский–Гаусс.</b> $\Omega\subset\mathbb R^3$ — замкн., правильная по 3 осям, $S=\partial\Omega$, $\vec n$ — внешняя, $P,Q,R\in C^1(\Omega)$:</p>
    $$\oiint_S\vec u\cdot\vec n\,dS=\iiint_\Omega\operatorname{div}\vec u\,dv,\quad\text{т.е. }\oiint_S(P\cos\alpha+Q\cos\beta+R\cos\gamma)dS=\iiint_\Omega(P'_x+Q'_y+R'_z)dxdydz$$
    <p>Следствие: $\operatorname{div}\vec u=0\Rightarrow$ вошло = вышло (поток $=0$).</p>`
});

THEORY.push({
  id: 'b10', n: 10, part: 'int', title: 'Ротор векторного поля. Формула Стокса', viz: 'rot', src: 'Лекция 9',
  full: [
    def(T`<p><b>Ротором</b> дифференцируемого поля $\vec u=(P;Q;R)$ называется вектор</p>$$\operatorname{rot}\vec u=\vec\nabla\times\vec u=\begin{vmatrix}\vec i&\vec j&\vec k\\[1mm] \dfrac\partial{\partial x}&\dfrac\partial{\partial y}&\dfrac\partial{\partial z}\\[2mm] P&Q&R\end{vmatrix}=\Big(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z};\ \frac{\partial P}{\partial z}-\frac{\partial R}{\partial x};\ \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Big).$$`, 'Ротор'),
    T`<p>Ротор характеризует вращение поля в точке. Для вращения с угловой скоростью $\vec\omega$ ротор поля скоростей равен $2\vec\omega$.</p>`,
    def(T`<p><b>Циркуляцией</b> поля $\vec u$ по замкнутому контуру $C$ называется $\displaystyle\oint_C P\,dx+Q\,dy+R\,dz=\oint_C\vec u\,d\vec l$.</p>`, 'Циркуляция'),
    thm(T`<p>Пусть $S$ — гладкая (дважды) поверхность без самопересечений, ограниченная замкнутым контуром $C$; поле $\vec u=(P;Q;R)$ непрерывно дифференцируемо на $S$; ориентации согласованы: с конца нормали $\vec n$ обход $C$ виден <b>против часовой стрелки</b>. Тогда</p>
      $$\oint\limits_C P\,dx+Q\,dy+R\,dz=\iint\limits_S\Big[\Big(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}\Big)\cos\alpha+\Big(\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}\Big)\cos\beta+\Big(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Big)\cos\gamma\Big]dS,$$
      <p>в векторной форме:</p>$$\oint\limits_C\vec u\,d\vec l=\iint\limits_S\operatorname{rot}\vec u\cdot\vec n\,dS.$$`, 'Формула Стокса'),
    T`<p><b>Словами:</b> циркуляция поля по замкнутому контуру равна потоку ротора через поверхность, натянутую на этот контур.</p>`,
    note(T`Формула Грина — частный случай формулы Стокса для плоской области: $\cos\alpha=\cos\beta=0,\ \cos\gamma=1,\ dz=0$.`, 'Связь с формулой Грина'),
    note(T`В односвязной области поле потенциально $\Leftrightarrow\operatorname{rot}\vec u=\vec0$.`, 'Критерий потенциальности в пространстве')
  ].join(''),
  brief: T`$$\operatorname{rot}\vec u=\vec\nabla\times\vec u=\begin{vmatrix}\vec i&\vec j&\vec k\\\partial_x&\partial_y&\partial_z\\P&Q&R\end{vmatrix}=(R'_y-Q'_z;\ P'_z-R'_x;\ Q'_x-P'_y)$$
    <p><b>Стокс.</b> $S$ — гладкая, без самопересечений, $C=\partial S$, $\vec u\in C^1(S)$, с конца $\vec n$ обход $C$ — $\circlearrowleft$:</p>
    $$\oint_C\vec u\,d\vec l=\iint_S\operatorname{rot}\vec u\cdot\vec n\,dS$$
    $$\oint_C\!Pdx+Qdy+Rdz=\iint_S\big[(R'_y-Q'_z)\cos\alpha+(P'_z-R'_x)\cos\beta+(Q'_x-P'_y)\cos\gamma\big]dS$$
    <p>Циркуляция по $C$ = поток ротора через $S$. $\ \cos\gamma=1,\ dz=0\Rightarrow$ формула Грина. $\ \operatorname{rot}\vec u=\vec0\Leftrightarrow$ поле потенц. (в односв. обл.).</p>`
});
