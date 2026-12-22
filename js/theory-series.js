// Теория: ряды.
const SUM = T`\sum\limits_{n=1}^{\infty}`;

/* ---------- С доказательством ---------- */
THEORY.push({
  id: 'd5', n: 5, proof: true, part: 'ser', title: 'Интегральный признак Коши', viz: 'integral', src: 'Пособие по рядам, § 2.2',
  full: [
    thm(T`<p>Пусть функция $f(x)$ на промежутке $[1;+\infty)$</p><ol><li>непрерывна;</li><li>положительна: $f(x)>0$;</li><li>монотонно убывает;</li><li>$f(n)=a_n$ для всех $n\in\mathbb N$.</li></ol>
      <p>Тогда ряд $\sum\limits_{n=1}^\infty a_n$ и несобственный интеграл $\displaystyle\int_1^{+\infty}f(x)\,dx$ сходятся или расходятся <b>одновременно</b>.</p>`, 'Интегральный признак (Маклорена–Коши)'),
    h('Доказательство'),
    steps(
      step(T`Рассмотрим криволинейную трапецию под графиком $y=f(x)$ на $[1;n+1]$: $S_{\text{тр}}=\int_1^{n+1}f(x)dx$. Разобьём отрезок точками $x=1,2,\dots,n+1$ и построим ступенчатые фигуры с основаниями длины 1:
        $$S'=f(1)+f(2)+\dots+f(n)=a_1+\dots+a_n=S_n,$$ $$S''=f(2)+f(3)+\dots+f(n+1)=a_2+\dots+a_{n+1}=S_{n+1}-a_1.$$`, T`на отрезке $[k;k+1]$ высота большего прямоугольника $f(k)$, меньшего $f(k+1)$.`),
      step(T`Так как $f$ убывает, $S''<S_{\text{тр}}<S'$, т.е. $$S_{n+1}-a_1<\int_1^{n+1}f(x)\,dx<S_n\qquad(*)$$`, T`на $[k;k+1]$ выполнено $f(k+1)\le f(x)\le f(k)$. Это видно на графике выше.`),
      step(T`<b>1) Интеграл сходится</b>: $\int_1^{+\infty}f(x)dx=A<\infty$. Из левой части $(*)$: $$S_{n+1}<a_1+\int_1^{n+1}f(x)dx\le a_1+A\quad\forall n.$$ Частичные суммы ограничены сверху, значит, ряд сходится.`, T`у положительного ряда суммы $S_n$ возрастают, а возрастающая ограниченная сверху последовательность имеет предел.`),
      step(T`<b>2) Интеграл расходится</b>: $\int_1^{n+1}f(x)dx\to+\infty$. Из правой части $(*)$: $$S_n>\int_1^{n+1}f(x)dx\to+\infty\ \Rightarrow\ S_n\to\infty,$$ ряд расходится.`, T`так как $f>0$, интеграл возрастает по $n$, и расходиться он может только к $+\infty$.`)
    ), end,
    note(T`Если условия выполнены лишь при $n\ge k$, рассматривают $\int_k^{+\infty}f(x)dx$: отбрасывание конечного числа членов не влияет на сходимость.`)
  ].join(''),
  brief: T`<p>$f$ на $[1;+\infty)$: 1) непр.; 2) $f>0$; 3) $f\searrow$; 4) $f(n)=a_n\ \forall n\in\mathbb N$. Тогда</p>$$\sum_{n=1}^\infty a_n\ \text{и}\ \int_1^{+\infty}f(x)dx$$<p>сх. или расх. одновременно.</p>
    <p><b>Док-во.</b> (рисунок: ступеньки над и под графиком на $[1;n+1]$)</p>
    $$\begin{aligned}&f\searrow\ \Rightarrow\ f(k+1)\le f(x)\le f(k),\ x\in[k;k+1];\ \text{сложим по }k=1..n:\\
    &f(2)+\dots+f(n+1)<\int_1^{n+1}\!f\,dx<f(1)+\dots+f(n)\\
    &S_{n+1}-a_1<\int_1^{n+1}\!f\,dx<S_n\quad(*)\\
    &1)\ \int_1^\infty\!f\,dx=A<\infty\overset{(*)}\Rightarrow S_{n+1}<a_1+A\ \forall n;\ S_n\nearrow,\text{ огр. сверху}\Rightarrow\exists\lim S_n\Rightarrow\text{сх.}\\
    &2)\ \int_1^{n+1}\!f\,dx\to+\infty\overset{(*)}\Rightarrow S_n\to+\infty\Rightarrow\text{расх.}\ \blacksquare\end{aligned}$$`
});

THEORY.push({
  id: 'd6', n: 6, proof: true, part: 'ser', title: 'Признак Даламбера', viz: 'dalembert', src: 'Лекция 11, пособие § 2.4',
  full: [
    thm(T`<p>Пусть дан ряд $\sum\limits_{n=1}^\infty a_n$, $a_n>0$, и существует $\lim\limits_{n\to\infty}\dfrac{a_{n+1}}{a_n}=l$. Тогда</p><ol><li>при $l<1$ ряд сходится;</li><li>при $l>1$ ряд расходится;</li><li>при $l=1$ признак не даёт ответа.</li></ol>`, 'Признак Даламбера'),
    h('Доказательство'),
    steps(
      step(T`<b>1) Пусть $0\le l<1$.</b> Возьмём число $q$: $l<q<1$. По определению предела для $\varepsilon=q-l>0$ найдётся номер $N$, что при всех $n\ge N$ $$\Big|\frac{a_{n+1}}{a_n}-l\Big|<q-l\ \Rightarrow\ \frac{a_{n+1}}{a_n}<q\ \Rightarrow\ a_{n+1}<q\,a_n.$$`, T`между $l$ и $1$ всегда есть место для $q$. Прибавив $l$ к обеим частям, получаем оценку сверху числом $q$.`),
      step(T`Берём $n=N,\ N+1,\ N+2,\dots$: $$a_{N+1}<q\,a_N,\quad a_{N+2}<q\,a_{N+1}<q^2a_N,\ \dots,\ a_{N+k}<q^k a_N.$$`),
      step(T`Ряд $\sum\limits_{k=1}^\infty a_Nq^k$ — геометрическая прогрессия с $0<q<1$, он сходится. По I признаку сравнения сходится ряд $\sum\limits_{k=1}^\infty a_{N+k}$, а с ним и исходный ряд.`, T`$\sum a_{N+k}$ получается из исходного ряда отбрасыванием конечного числа членов, это не влияет на сходимость.`),
      step(T`<b>2) Пусть $l>1$.</b> Возьмём $q$: $1<q<l$, $\varepsilon=l-q>0$. Тогда при всех $n\ge N$ $$\frac{a_{n+1}}{a_n}>l-\varepsilon=q>1\ \Rightarrow\ a_{n+1}>a_n>0.$$ Члены ряда возрастают, поэтому $\lim\limits_{n\to\infty}a_n\ne0$, и ряд расходится.`, T`не выполнен необходимый признак сходимости.`),
      step(T`<b>3) При $l=1$</b> возможны оба случая: $\sum\frac1n$ расходится, $\sum\frac1{n^2}$ сходится, а $l=1$ у обоих. Нужен другой признак.`)
    ), end,
    note(T`Признак удобен, когда в $a_n$ есть факториалы $n!$ и степени $c^n$. Если $l=+\infty$, ряд расходится.`, 'Когда применять')
  ].join(''),
  brief: T`$$\sum_{n=1}^\infty a_n,\ a_n>0,\ \exists\lim_{n\to\infty}\frac{a_{n+1}}{a_n}=l:\quad l<1\Rightarrow\text{сх.};\ \ l>1\Rightarrow\text{расх.};\ \ l=1\Rightarrow\ ?$$
    <p><b>Док-во.</b></p>
    $$\begin{aligned}&\mathbf{1)}\ l<1.\ \exists q:\ l<q<1,\ \varepsilon=q-l>0\\
    &\exists N\ \forall n\ge N:\ \Big|\tfrac{a_{n+1}}{a_n}-l\Big|<q-l\Rightarrow\tfrac{a_{n+1}}{a_n}<q\Rightarrow a_{n+1}<qa_n\\
    &a_{N+1}<qa_N,\ a_{N+2}<q^2a_N,\ \dots,\ a_{N+k}<q^ka_N\\
    &\textstyle\sum_k a_Nq^k\text{ — геом. прогр., }0<q<1\Rightarrow\text{сх.}\overset{\text{I пр. сравн.}}\Rightarrow\sum_k a_{N+k}\text{ сх.}\Rightarrow\sum a_n\text{ сх.}\\
    &\mathbf{2)}\ l>1.\ \exists q:\ 1<q<l,\ \varepsilon=l-q\\
    &\exists N\ \forall n\ge N:\ \tfrac{a_{n+1}}{a_n}>q>1\Rightarrow a_{n+1}>a_n>0\Rightarrow a_n\not\to0\Rightarrow\text{расх.}\\
    &\mathbf{3)}\ l=1:\ \textstyle\sum\frac1n\text{ расх.},\ \sum\frac1{n^2}\text{ сх.}\ \blacksquare\end{aligned}$$`
});

THEORY.push({
  id: 'd7', n: 7, proof: true, part: 'ser', title: 'Признаки сравнения знакоположительных рядов', viz: 'compare', src: 'Лекция 11, пособие § 2.3',
  full: [
    note(T`По условию вопроса надо <b>сформулировать оба</b> признака и <b>доказать один на выбор</b>. Проще доказывать первый.`, 'Что требуется'),
    thm(T`<p>Пусть даны ряды $\sum a_n$ и $\sum b_n$ с положительными членами, и, начиная с некоторого номера $N$, $\ a_n\le b_n$. Тогда</p><ol><li>если сходится $\sum b_n$, то сходится $\sum a_n$;</li><li>если расходится $\sum a_n$, то расходится $\sum b_n$.</li></ol>`, 'I признак сравнения'),
    thm(T`<p>Пусть $a_n>0,\ b_n>0$ и существует $\lim\limits_{n\to\infty}\dfrac{a_n}{b_n}=C$, где $C\ne0,\ C\ne\infty$. Тогда ряды $\sum a_n$ и $\sum b_n$ сходятся или расходятся <b>одновременно</b>.</p>`, 'II признак сравнения (предельный)'),
    h('Доказательство I признака'),
    steps(
      step(T`Можно считать, что $a_n\le b_n$ при всех $n\ge1$. Обозначим частичные суммы $A_n=\sum\limits_{k=1}^n a_k,\ B_n=\sum\limits_{k=1}^n b_k$. Тогда $A_n\le B_n$.`, T`отбрасывание конечного числа членов не влияет на сходимость.`),
      step(T`1) Пусть $\sum b_n$ сходится. Тогда $\{B_n\}$ ограничена сверху, значит, $A_n\le B_n\le B$, и $\{A_n\}$ ограничена сверху. Ряд $\sum a_n$ сходится.`, T`положительный ряд сходится $\Leftrightarrow$ его частичные суммы ограничены сверху.`),
      step(T`2) Пусть $\sum a_n$ расходится. Тогда $\{A_n\}$ не ограничена, и так как $B_n\ge A_n$, то $\{B_n\}$ тоже не ограничена. Ряд $\sum b_n$ расходится.`)
    ), end,
    h('Доказательство II признака'),
    steps(
      step(T`Так как $a_n,b_n>0$ и $C\ne0$, то $C>0$. Возьмём $\varepsilon>0$ такое, что $C-\varepsilon>0$. Найдётся $N$, что при всех $n\ge N$ $$C-\varepsilon<\frac{a_n}{b_n}<C+\varepsilon\ \Rightarrow\ (C-\varepsilon)b_n<a_n<(C+\varepsilon)b_n.$$`, T`определение предела; умножили на $b_n>0$.`),
      step(T`Если $\sum b_n$ сходится, то сходится $\sum(C+\varepsilon)b_n$, и по I признаку сходится $\sum a_n$, так как $a_n<(C+\varepsilon)b_n$.`),
      step(T`Если $\sum b_n$ расходится, то расходится $\sum(C-\varepsilon)b_n$, и по I признаку расходится $\sum a_n$, так как $a_n>(C-\varepsilon)b_n$.`)
    ), end,
    note(T`Обычно сравнивают с рядом Дирихле $\sum\frac1{n^p}$ (сходится при $p>1$) или с геометрической прогрессией $\sum q^n$ (сходится при $|q|<1$).`, 'С чем сравнивать')
  ].join(''),
  brief: T`<p>$a_n>0,\ b_n>0$.</p>
    <p><b>I.</b> $a_n\le b_n\ \forall n\ge N$: $\ \sum b_n$ сх. $\Rightarrow\sum a_n$ сх.; $\ \sum a_n$ расх. $\Rightarrow\sum b_n$ расх.</p>
    <p><b>II (предельный).</b> $\exists\lim\limits_{n\to\infty}\frac{a_n}{b_n}=C,\ C\ne0,\infty$ $\Rightarrow$ $\sum a_n,\ \sum b_n$ сх. или расх. одновременно.</p>
    <p><b>Док-во I.</b> Конечное число членов не влияет $\Rightarrow$ считаем $a_n\le b_n\ \forall n\ge1$.</p>
    $$\begin{aligned}&A_n=\textstyle\sum_{k=1}^n a_k\le\sum_{k=1}^n b_k=B_n\\&1)\ \textstyle\sum b_n\text{ сх.}\Rightarrow B_n\le B\Rightarrow A_n\le B,\ A_n\nearrow\Rightarrow\exists\lim A_n\Rightarrow\sum a_n\text{ сх.}\\&2)\ \textstyle\sum a_n\text{ расх.}\Rightarrow A_n\to\infty,\ B_n\ge A_n\Rightarrow B_n\to\infty\Rightarrow\sum b_n\text{ расх.}\ \blacksquare\end{aligned}$$
    <p><b>Док-во II.</b> $a_n,b_n>0,\ C\ne0\Rightarrow C>0$; $\ \varepsilon:\ C-\varepsilon>0$; $\ \exists N\ \forall n\ge N$:</p>
    $$\begin{aligned}&C-\varepsilon<\tfrac{a_n}{b_n}<C+\varepsilon\Rightarrow(C-\varepsilon)b_n<a_n<(C+\varepsilon)b_n\\&\textstyle\sum b_n\text{ сх.}\Rightarrow\sum(C+\varepsilon)b_n\text{ сх.}\overset{I}\Rightarrow\sum a_n\text{ сх.}\\&\textstyle\sum b_n\text{ расх.}\Rightarrow\sum(C-\varepsilon)b_n\text{ расх.}\overset{I}\Rightarrow\sum a_n\text{ расх.}\ \blacksquare\end{aligned}$$`
});

THEORY.push({
  id: 'd8', n: 8, proof: true, part: 'ser', title: 'Признак Лейбница', viz: 'leibniz', src: 'Пособие по рядам, § 3.1',
  full: [
    def(T`<p>Ряд называется <b>знакочередующимся</b>, если любые два соседних члена имеют противоположные знаки: $\ \sum\limits_{n=1}^\infty(-1)^{n-1}a_n=a_1-a_2+a_3-a_4+\dots$ или $\ \sum\limits_{n=1}^\infty(-1)^na_n=-a_1+a_2-a_3+\dots$, где $a_n>0$.</p>`, 'Знакочередующийся ряд'),
    thm(T`<p>Пусть для ряда $\sum\limits_{n=1}^\infty(-1)^{n-1}a_n$, $a_n>0$, выполнено:</p><ol><li>$\lim\limits_{n\to\infty}a_n=0$;</li><li>$a_1>a_2>a_3>\dots>a_n>a_{n+1}>\dots$ (монотонное убывание).</li></ol><p>Тогда ряд сходится, и его сумма $0<S<a_1$.</p>`, 'Признак Лейбница'),
    h('Доказательство'),
    steps(
      step(T`<b>Чётные суммы возрастают.</b> $$S_{2m}=(a_1-a_2)+(a_3-a_4)+\dots+(a_{2m-1}-a_{2m})>0,$$ каждая скобка положительна, поэтому $0<S_2<S_4<\dots<S_{2m}<\dots$`, T`по условию 2) $a_{k}>a_{k+1}$. Каждая следующая чётная сумма получает ещё одну положительную скобку.`),
      step(T`<b>Чётные суммы ограничены.</b> Перегруппируем: $$S_{2m}=a_1-(a_2-a_3)-(a_4-a_5)-\dots-(a_{2m-2}-a_{2m-1})-a_{2m}<a_1.$$`, T`из $a_1$ вычитаются только положительные числа.`),
      step(T`Последовательность $\{S_{2m}\}$ возрастает и ограничена сверху, значит, $\exists\lim\limits_{m\to\infty}S_{2m}=S$.`, T`теорема Вейерштрасса о монотонной ограниченной последовательности.`),
      step(T`<b>Нечётные суммы.</b> $S_{2m-1}=S_{2m}+a_{2m}$, и по условию 1) $$\lim_{m\to\infty}S_{2m-1}=\lim_{m\to\infty}S_{2m}+\lim_{m\to\infty}a_{2m}=S+0=S.$$ Чётные и нечётные суммы имеют один предел, поэтому $\lim\limits_{n\to\infty}S_n=S$ — ряд сходится.`),
      step(T`<b>Оценка суммы.</b> Нечётные суммы убывают: $S_{2m+1}=S_{2m-1}-(a_{2m}-a_{2m+1})<S_{2m-1}$, поэтому $S\le S_3<S_1=a_1$. Чётные возрастают, поэтому $S\ge S_2=a_1-a_2>0$. Итак, $0<S<a_1$.`)
    ), end,
    note(T`Остаток такого ряда по модулю меньше первого отброшенного члена: $|r_N|=|S-S_N|<a_{N+1}$. Это используют в приближённых вычислениях.`, 'Следствие об остатке'),
    note(T`Признак работает и когда условия выполнены, начиная с некоторого номера.`)
  ].join(''),
  brief: T`<p>Знакочередующийся ряд: $\ \sum\limits_{n=1}^\infty(-1)^{n-1}a_n,\ a_n>0$ (соседние члены разных знаков).</p>
    $$\begin{cases}1)\ \lim\limits_{n\to\infty}a_n=0\\2)\ a_n>a_{n+1}\ \forall n\end{cases}\Rightarrow\ \text{ряд сх.},\ \ 0<S<a_1$$
    <p><b>Док-во.</b></p>
    $$\begin{aligned}&1)\ S_{2m}=(a_1-a_2)+\dots+(a_{2m-1}-a_{2m}),\ (\,\cdot\,)>0\Rightarrow S_{2m}>0,\ S_{2m}\nearrow\\
    &2)\ S_{2m}=a_1-(a_2-a_3)-\dots-(a_{2m-2}-a_{2m-1})-a_{2m}<a_1\\
    &\Rightarrow S_{2m}\nearrow,\text{ огр. сверху}\Rightarrow\exists\lim_{m\to\infty}S_{2m}=S\\
    &3)\ S_{2m-1}=S_{2m}+a_{2m}\to S+0=S\ \Rightarrow\ \lim_{n\to\infty}S_n=S\Rightarrow\text{ряд сх.}\\
    &4)\ S_{2m+1}=S_{2m-1}-(a_{2m}-a_{2m+1})<S_{2m-1}\Rightarrow S\le S_3<S_1=a_1\\
    &\quad S_{2m}\nearrow\ \Rightarrow S\ge S_2=a_1-a_2>0\ \Rightarrow\ 0<S<a_1\ \blacksquare\end{aligned}$$
    <p>Остаток: $|r_N|<a_{N+1}$.</p>`
});

THEORY.push({
  id: 'd9', n: 9, proof: true, part: 'ser', title: 'Достаточный признак сходимости знакопеременных рядов', viz: 'absconv', src: 'Пособие по рядам, § 3.2',
  full: [
    def(T`<p>Ряд $\sum\limits_{n=1}^\infty u_n$, содержащий как положительные, так и отрицательные члены, называется <b>знакопеременным</b>.</p>`, 'Знакопеременный ряд'),
    thm(T`<p>Знакопеременный ряд $\sum\limits_{n=1}^\infty u_n$ сходится, если сходится ряд из абсолютных величин его членов $\sum\limits_{n=1}^\infty|u_n|$.</p>`, 'Достаточный признак'),
    h('Доказательство'),
    steps(
      step(T`Обозначим частичные суммы $$S_n=u_1+u_2+\dots+u_n,\qquad\sigma_n=|u_1|+|u_2|+\dots+|u_n|.$$`),
      step(T`Пусть $S'_n$ — сумма всех положительных членов, входящих в $S_n$, а $S''_n$ — сумма модулей всех отрицательных. Тогда $$S_n=S'_n-S''_n,\qquad\sigma_n=S'_n+S''_n.$$`, T`в $S_n$ отрицательные члены входят с минусом, в $\sigma_n$ все берутся по модулю.`),
      step(T`По условию $\sum|u_n|$ сходится: $\exists\lim\limits_{n\to\infty}\sigma_n=\sigma$. Так как $\{\sigma_n\}$ не убывает, $\sigma_n\le\sigma$. Поэтому $$S'_n\le\sigma_n\le\sigma,\qquad S''_n\le\sigma_n\le\sigma.$$`, T`$S'_n\ge0$ и $S''_n\ge0$, каждая не больше их суммы $\sigma_n$.`),
      step(T`Последовательности $\{S'_n\}$ и $\{S''_n\}$ не убывают и ограничены сверху, значит, имеют конечные пределы $S'$ и $S''$.`, T`при росте $n$ в каждую сумму добавляются только неотрицательные слагаемые.`),
      step(T`Тогда $$\lim_{n\to\infty}S_n=\lim_{n\to\infty}S'_n-\lim_{n\to\infty}S''_n=S'-S''=S,$$ т.е. ряд $\sum u_n$ сходится.`)
    ), end,
    note(T`Обратное неверно: ряд $\sum\frac{(-1)^{n-1}}n$ сходится по признаку Лейбница, а ряд из модулей $\sum\frac1n$ расходится.`, 'Признак только достаточный'),
    def(T`<ul><li>$\sum|u_n|$ сходится $\Rightarrow$ ряд $\sum u_n$ сходится <b>абсолютно</b>.</li><li>$\sum u_n$ сходится, а $\sum|u_n|$ расходится $\Rightarrow$ ряд сходится <b>условно</b>.</li></ul>`, 'Абсолютная и условная сходимость')
  ].join(''),
  brief: T`<p>$\sum u_n$ — знакопеременный (есть члены обоих знаков).</p>$$\sum_{n=1}^\infty|u_n|\text{ сх.}\ \Rightarrow\ \sum_{n=1}^\infty u_n\text{ сх.}$$
    <p><b>Док-во.</b> $S_n=\sum_{k=1}^n u_k,\ \sigma_n=\sum_{k=1}^n|u_k|$; $\ S'_n$ — сумма положит. членов, $S''_n$ — сумма модулей отрицат.</p>
    $$\begin{aligned}&1)\ S_n=S'_n-S''_n,\quad\sigma_n=S'_n+S''_n,\quad S'_n,S''_n\ge0\\
    &2)\ \textstyle\sum|u_n|\text{ сх.}\Rightarrow\exists\lim\sigma_n=\sigma,\ \sigma_n\nearrow\Rightarrow\sigma_n\le\sigma\\
    &3)\ S'_n\le\sigma_n\le\sigma,\ S''_n\le\sigma_n\le\sigma;\ \ S'_n\nearrow,\ S''_n\nearrow\Rightarrow\exists\lim S'_n=S',\ \lim S''_n=S''\\
    &4)\ \lim S_n=\lim S'_n-\lim S''_n=S'-S''=S\Rightarrow\textstyle\sum u_n\text{ сх.}\ \blacksquare\end{aligned}$$
    <p>Обратное неверно: $\sum\frac{(-1)^{n-1}}n$ сх., $\sum\frac1n$ расх. $\ \sum|u_n|$ сх. — <b>абсолютная</b>; $\sum u_n$ сх., $\sum|u_n|$ расх. — <b>условная</b>.</p>`
});

THEORY.push({
  id: 'd10', n: 10, proof: true, part: 'ser', title: 'Теорема Абеля', viz: 'abel', src: 'Пособие по рядам, § 4.2',
  full: [
    thm(T`<ol><li>Если степенной ряд $\sum\limits_{n=0}^\infty a_nx^n$ сходится в точке $x=\alpha$ $(\alpha\ne0)$, то он <b>абсолютно</b> сходится при всех $x$, для которых $|x|<|\alpha|$.</li><li>Если степенной ряд расходится при $x=\beta$, то он расходится при всех $x$, для которых $|x|>|\beta|$.</li></ol>`, 'Теорема Абеля'),
    h('Доказательство части 1'),
    steps(
      step(T`Ряд $\sum a_n\alpha^n$ сходится, поэтому $\lim\limits_{n\to\infty}a_n\alpha^n=0$. Значит, существует $M>0$: $$|a_n\alpha^n|\le M,\quad n=0,1,2,\dots$$`, T`необходимый признак сходимости; любая последовательность, имеющая конечный предел, ограничена.`),
      step(T`Возьмём любое $x$ с $|x|<|\alpha|$ и оценим модуль общего члена: $$|a_nx^n|=\Big|a_n\alpha^n\cdot\frac{x^n}{\alpha^n}\Big|=|a_n\alpha^n|\cdot\Big|\frac x\alpha\Big|^n\le M\Big|\frac x\alpha\Big|^n.$$`, T`умножили и разделили на $\alpha^n\ne0$.`),
      step(T`Ряд $\sum M\left|\frac x\alpha\right|^n$ — геометрическая прогрессия со знаменателем $q=\left|\frac x\alpha\right|<1$, он сходится. По I признаку сравнения сходится $\sum|a_nx^n|$, т.е. степенной ряд сходится абсолютно.`)
    ),
    h('Доказательство части 2'),
    steps(
      step(T`От противного. Пусть ряд расходится при $x=\beta$, но сходится в некоторой точке $x_1$, где $|x_1|>|\beta|$.`),
      step(T`Тогда по части 1 он сходится при всех $|x|<|x_1|$, в том числе при $x=\beta$. Это противоречит условию. Значит, при всех $|x|>|\beta|$ ряд расходится.`)
    ), end,
    note(T`Существует число $R\ge0$ (радиус сходимости): ряд абсолютно сходится при $|x|<R$ и расходится при $|x|>R$. На концах $x=\pm R$ сходимость проверяют отдельно.`, 'Следствие')
  ].join(''),
  brief: T`$$\begin{aligned}&1)\ \textstyle\sum\limits_{n=0}^\infty a_nx^n\text{ сх. при }x=\alpha\ne0\Rightarrow\text{абс. сх. }\forall x:|x|<|\alpha|\\&2)\ \text{расх. при }x=\beta\Rightarrow\text{расх. }\forall x:|x|>|\beta|\end{aligned}$$
    <p><b>Док-во 1).</b></p>
    $$\begin{aligned}&\textstyle\sum a_n\alpha^n\text{ сх.}\Rightarrow a_n\alpha^n\to0\Rightarrow\exists M>0:\ |a_n\alpha^n|\le M\ \forall n\\
    &|x|<|\alpha|:\ |a_nx^n|=|a_n\alpha^n|\cdot\Big|\frac x\alpha\Big|^n\le M\Big|\frac x\alpha\Big|^n\\
    &\textstyle\sum M\big|\frac x\alpha\big|^n\text{ — геом. прогр., }q=\big|\frac x\alpha\big|<1\Rightarrow\text{сх.}\overset{\text{I пр. сравн.}}\Rightarrow\sum|a_nx^n|\text{ сх.}\Rightarrow\text{абс. сх.}\end{aligned}$$
    <p><b>Док-во 2)</b> (от противного).</p>
    $$\text{Пусть }\exists x_1:|x_1|>|\beta|,\ \text{ряд сх. в }x_1\overset{1)}\Rightarrow\text{сх. }\forall|x|<|x_1|\Rightarrow\text{сх. при }x=\beta\text{ — противоречие}\ \blacksquare$$`
});

/* ---------- Без доказательства ---------- */
THEORY.push({
  id: 'b11', n: 11, part: 'ser', title: 'Числовые ряды: сумма и сходимость. Свойства сходящихся рядов', viz: 'geom', src: 'Лекция 10',
  full: [
    def(T`<p><b>Числовым рядом</b> называется выражение $\ a_1+a_2+\dots+a_n+\dots=\sum\limits_{n=1}^\infty a_n$, где $a_n$ — числа (члены ряда), $a_n$ как функция номера — <b>общий член</b>.</p>`, 'Числовой ряд'),
    def(T`<p>Сумма первых $n$ членов $S_n=a_1+a_2+\dots+a_n=\sum\limits_{k=1}^n a_k$ называется <b>$n$-й частичной суммой</b>.</p>`, 'Частичная сумма'),
    def(T`<p>Если существует конечный предел $\lim\limits_{n\to\infty}S_n=S$, то ряд называется <b>сходящимся</b>, а число $S$ — его <b>суммой</b>: $\sum\limits_{n=1}^\infty a_n=S$. Если предел бесконечен или не существует, ряд <b>расходится</b>.</p>`, 'Сходимость и сумма'),
    h('Пример: геометрическая прогрессия'),
    T`<p>$$\sum_{n=1}^\infty bq^{n-1}:\quad S_n=\frac{b(1-q^n)}{1-q}\ (q\ne1).$$ При $|q|<1$ ряд сходится и $S=\dfrac b{1-q}$, при $|q|\ge1$ расходится $(b\ne0)$.</p>`,
    h('Свойства сходящихся рядов'),
    T`<ol><li>Отбрасывание или присоединение <b>конечного числа</b> членов не влияет на сходимость ряда (сумма при этом может измениться).</li>
      <li>Если $\sum a_n=S$ и $C=\text{const}$, то ряд $\sum Ca_n$ сходится и $\sum Ca_n=C\cdot S$.</li>
      <li>Если $\sum a_n=A$ и $\sum b_n=B$, то ряды $\sum(a_n\pm b_n)$ сходятся и $\sum(a_n\pm b_n)=A\pm B$.</li></ol>`,
    note(T`Остаток ряда $r_n=\sum\limits_{k=n+1}^\infty a_k=S-S_n$. Ряд сходится $\Leftrightarrow$ $r_n\to0$.`, 'Остаток ряда')
  ].join(''),
  brief: T`$$\sum_{n=1}^\infty a_n=a_1+a_2+\dots+a_n+\dots,\quad a_n\text{ — общий член},\quad S_n=\sum_{k=1}^n a_k\text{ — частичная сумма}$$
    $$\exists\lim_{n\to\infty}S_n=S\ne\infty\Rightarrow\text{ряд сх., }S\text{ — сумма};\quad\lim S_n=\infty\text{ или }\nexists\Rightarrow\text{расх.}$$
    <p><b>Свойства:</b></p>
    <ol><li>Отбрасывание или присоединение конечного числа членов не влияет на сходимость.</li><li>$\sum a_n=S\Rightarrow\sum Ca_n=C\cdot S$.</li><li>$\sum a_n=A,\ \sum b_n=B\Rightarrow\sum(a_n\pm b_n)=A\pm B$.</li></ol>
    <p>Пример: $\sum\limits_{n=1}^\infty bq^{n-1}=\frac b{1-q}$ при $|q|<1$; при $|q|\ge1$ расх.</p>`
});

THEORY.push({
  id: 'b12', n: 12, part: 'ser', title: 'Необходимый признак сходимости', viz: 'necessary', src: 'Лекция 10',
  full: [
    thm(T`<p>Если ряд $\sum\limits_{n=1}^\infty a_n$ сходится, то его общий член стремится к нулю: $\lim\limits_{n\to\infty}a_n=0$.</p>`, 'Необходимый признак'),
    T`<p><b>Пояснение</b> (для запаса): $a_n=S_n-S_{n-1}\to S-S=0$.</p>`,
    thm(T`<p>Если $\lim\limits_{n\to\infty}a_n\ne0$ или предел не существует, то ряд <b>расходится</b>.</p>`, 'Следствие: достаточный признак расходимости'),
    note(T`Обратное неверно: из $a_n\to0$ сходимость <b>не следует</b>. Пример: $\sum\frac1{\sqrt n}$, где $\frac1{\sqrt n}\to0$, но $$S_n=1+\frac1{\sqrt2}+\dots+\frac1{\sqrt n}\ge n\cdot\frac1{\sqrt n}=\sqrt n\to\infty.$$ Так же ведёт себя гармонический ряд $\sum\frac1n$.`, 'Признак только необходимый'),
    T`<p><b>Примеры.</b> $\sum\frac{2n+1}{3n+8}$: $a_n\to\frac23\ne0$, расходится. $\sum\big(\frac{n+4}{n+6}\big)^{3n}$: $a_n\to e^{-6}\ne0$, расходится.</p>`
  ].join(''),
  brief: T`$$\sum_{n=1}^\infty a_n\text{ сх.}\Rightarrow\lim_{n\to\infty}a_n=0\qquad(a_n=S_n-S_{n-1}\to S-S=0)$$
    <p><b>Следствие:</b> $\lim a_n\ne0$ или $\nexists\ \Rightarrow$ ряд расх.</p>
    <p><b>Обратное неверно:</b> $a_n=\frac1{\sqrt n}\to0$, но $S_n\ge n\cdot\frac1{\sqrt n}=\sqrt n\to\infty$ — расх.</p>`
});

THEORY.push({
  id: 'b13', n: 13, part: 'ser', title: 'Ряды Дирихле и их сходимость. Гармонический ряд', viz: 'dirichlet', src: 'Лекция 11',
  full: [
    def(T`<p>Ряд $\sum\limits_{n=1}^\infty\dfrac1{n^p}$, $p\in\mathbb R$, называется <b>рядом Дирихле</b> (обобщённым гармоническим) с показателем $p$. При $p=1$ получаем <b>гармонический ряд</b> $\sum\limits_{n=1}^\infty\dfrac1n$.</p>`),
    thm(T`$$\sum_{n=1}^\infty\frac1{n^p}\ \text{ сходится при }p>1,\ \text{ расходится при }p\le1.$$<p>В частности, гармонический ряд <b>расходится</b>.</p>`, 'Сходимость'),
    h('Обоснование'),
    steps(
      step(T`$p\le0$: $\ a_n=n^{-p}\not\to0$ — расходится по необходимому признаку.`),
      step(T`$p>0$: функция $f(x)=\frac1{x^p}$ непрерывна, положительна и убывает на $[1;+\infty)$ — применим интегральный признак Коши.`),
      step(T`$p\ne1$: $$\int_1^{+\infty}\frac{dx}{x^p}=\lim_{b\to\infty}\frac{x^{1-p}}{1-p}\Big|_1^b=\begin{cases}\dfrac1{p-1},&p>1\ \text{(сходится)}\\[2mm]+\infty,&0<p<1\ \text{(расходится)}\end{cases}$$`),
      step(T`$p=1$: $\displaystyle\int_1^{+\infty}\frac{dx}x=\lim_{b\to\infty}\ln b=+\infty$ — гармонический ряд расходится.`)
    ),
    note(T`Ряд Дирихле — главный эталон для признаков сравнения: сравниваем старшие степени $n$ в числителе и знаменателе.`, 'Зачем нужен')
  ].join(''),
  brief: T`$$\sum_{n=1}^\infty\frac1{n^p}\text{ — ряд Дирихле};\quad p>1:\text{ сх.};\quad p\le1:\text{ расх.}\qquad p=1:\ \sum\frac1n\text{ — гармонический, расх.}$$
    $$\begin{aligned}&p\le0:\ a_n\not\to0\Rightarrow\text{расх.}\\&p>0:\ f(x)=x^{-p}\text{ непр., }>0,\searrow\text{ на }[1;\infty)\Rightarrow\text{инт. признак}\\&p\ne1:\ \int_1^\infty\!x^{-p}dx=\lim_{b\to\infty}\frac{b^{1-p}-1}{1-p}=\begin{cases}\frac1{p-1},&p>1\ (\text{сх.})\\\infty,&p<1\ (\text{расх.})\end{cases}\\&p=1:\ \int_1^\infty\frac{dx}x=\lim_{b\to\infty}\ln b=\infty\ (\text{расх.})\end{aligned}$$`
});

THEORY.push({
  id: 'b14', n: 14, part: 'ser', title: 'Радикальный признак Коши', viz: 'radical', src: 'Лекция 12, пособие § 2.5',
  full: [
    thm(T`<p>Пусть дан ряд $\sum\limits_{n=1}^\infty a_n$ с неотрицательными членами и существует предел $\lim\limits_{n\to\infty}\sqrt[n]{a_n}=l$. Тогда</p><ol><li>при $l<1$ ряд сходится;</li><li>при $l>1$ (в том числе $l=+\infty$) ряд расходится;</li><li>при $l=1$ признак не даёт ответа, нужен другой.</li></ol>`, 'Радикальный признак Коши'),
    T`<p><b>Идея</b> (доказательство не требуется): при $l<q<1$ с некоторого номера $\sqrt[n]{a_n}<q$, т.е. $a_n<q^n$, и ряд сходится по сравнению с геометрической прогрессией. При $l>1$ имеем $a_n>1$ с некоторого номера, $a_n\not\to0$.</p>`,
    h('Когда применять'),
    T`<p>Когда общий член — $n$-я степень целиком: $a_n=(\dots)^n$. Полезные пределы: $\lim\limits_{n\to\infty}\sqrt[n]n=1,\ \lim\limits_{n\to\infty}\sqrt[n]C=1\ (C>0),\ \lim\limits_{n\to\infty}\big(1+\frac kn\big)^n=e^k$.</p>`,
    T`<p><b>Пример.</b> $\sum\limits_{n=1}^\infty\Big(\dfrac n{2n+1}\Big)^n$: $\ \sqrt[n]{a_n}=\dfrac n{2n+1}\to\dfrac12<1$ — сходится.</p>`
  ].join(''),
  brief: T`$$\sum_{n=1}^\infty a_n,\ a_n\ge0,\ \exists\lim_{n\to\infty}\sqrt[n]{a_n}=l:\quad l<1\Rightarrow\text{сх.};\quad l>1\Rightarrow\text{расх.};\quad l=1\Rightarrow\ ?$$
    <p>Применять, если $a_n=(\dots)^n$. $\ \sqrt[n]n\to1,\ \sqrt[n]C\to1\ (C>0)$.</p>
    <p>Пример: $\sum\big(\frac n{2n+1}\big)^n$, $\ \sqrt[n]{a_n}=\frac n{2n+1}\to\frac12<1\Rightarrow$ сх.</p>`
});

THEORY.push({
  id: 'b15', n: 15, part: 'ser', title: 'Свойства абсолютно и условно сходящихся рядов. Теорема Римана', viz: 'riemann', src: 'Пособие по рядам, § 3.2–3.3',
  full: [
    def(T`<ul><li>Ряд $\sum u_n$ сходится <b>абсолютно</b>, если сходится ряд $\sum|u_n|$.</li><li>Ряд $\sum u_n$ сходится <b>условно</b>, если он сходится, а ряд $\sum|u_n|$ расходится.</li></ul>`, 'Абсолютная и условная сходимость'),
    h('Свойства абсолютно сходящихся рядов'),
    T`<ol><li>Если ряд $\sum u_n$ сходится абсолютно, то он абсолютно сходится и при <b>любой перестановке</b> членов, причём сумма не меняется. Если $S'$ — сумма всех положительных членов, а $S''$ — сумма модулей всех отрицательных, то $S=S'-S''$.</li>
      <li>Если $\sum u_n$ сходится абсолютно и $C=\text{const}$, то $\sum Cu_n$ тоже сходится абсолютно.</li>
      <li>Если $\sum u_n$ и $\sum v_n$ сходятся абсолютно, то $\sum(u_n\pm v_n)$ тоже сходятся абсолютно.</li></ol>`,
    h('Условно сходящиеся ряды'),
    thm(T`<p>Если ряд сходится <b>условно</b>, то для любого числа $A$ можно так переставить его члены, что сумма полученного ряда станет равна $A$. Более того, можно так переставить члены, что ряд станет расходящимся.</p>`, 'Теорема Римана'),
    T`<p><b>Почему так:</b> у условно сходящегося ряда расходятся и ряд из положительных членов, и ряд из отрицательных. Поэтому можно набирать положительные члены, пока сумма не превысит $A$, затем отрицательные, пока не станет меньше $A$, и так далее. Члены стремятся к нулю, поэтому колебания вокруг $A$ затухают.</p>`,
    note(T`Главный вывод: в абсолютно сходящихся рядах от перестановки слагаемых сумма не меняется, в условно сходящихся — может измениться.`)
  ].join(''),
  brief: T`<p>$\sum|u_n|$ сх. — <b>абс. сходимость</b>; $\ \sum u_n$ сх., $\sum|u_n|$ расх. — <b>условная</b>.</p>
    <p><b>Свойства абс. сх. рядов:</b></p>
    <ol><li>Любая перестановка членов: ряд абс. сх., сумма та же. $S=S'-S''$ ($S'$ — сумма полож. членов, $S''$ — сумма модулей отриц.).</li><li>$\sum u_n$ абс. сх. $\Rightarrow\sum Cu_n$ абс. сх.</li><li>$\sum u_n,\ \sum v_n$ абс. сх. $\Rightarrow\sum(u_n\pm v_n)$ абс. сх.</li></ol>
    <p><b>Т. Римана:</b> $\sum u_n$ сх. условно $\Rightarrow\forall A\in\mathbb R\ \exists$ перестановка членов, при которой сумма $=A$; $\ \exists$ перестановка, при которой ряд расх.</p>`
});

THEORY.push({
  id: 'b16', n: 16, part: 'ser', title: 'Степенные ряды: основные понятия и свойства', viz: 'power', src: 'Пособие по рядам, § 4.2–4.3',
  full: [
    def(T`<p><b>Степенным рядом</b> называется функциональный ряд $\ \sum\limits_{n=0}^\infty a_n(x-x_0)^n=a_0+a_1(x-x_0)+a_2(x-x_0)^2+\dots$, где $a_n$ — коэффициенты, $x_0$ — центр. При $x_0=0$: $\sum\limits_{n=0}^\infty a_nx^n$.</p>`, 'Степенной ряд'),
    def(T`<p><b>Областью сходимости</b> называется множество всех $x$, при которых ряд сходится.</p>`, 'Область сходимости'),
    thm(T`<p>Если ряд сходится при $x=\alpha\ne0$, то он абсолютно сходится при $|x|<|\alpha|$; если расходится при $x=\beta$, то расходится при $|x|>|\beta|$.</p>`, 'Теорема Абеля'),
    def(T`<p>Число $R\ge0$ называется <b>радиусом сходимости</b>, а $(x_0-R;x_0+R)$ — <b>интервалом сходимости</b>, если внутри этого интервала ряд абсолютно сходится, а вне отрезка $[x_0-R;x_0+R]$ расходится. На концах сходимость исследуют отдельно.</p>`, 'Радиус и интервал сходимости'),
    T`<p>Формулы для радиуса (если пределы существуют и все $a_n\ne0$):</p>$$R=\lim_{n\to\infty}\left|\frac{a_n}{a_{n+1}}\right|,\qquad R=\frac1{\lim\limits_{n\to\infty}\sqrt[n]{|a_n|}}.$$<p>$R=0$ — ряд сходится только в точке $x_0$; $R=\infty$ — на всей оси.</p>`,
    h('Свойства степенных рядов'),
    T`<p>Пусть $S(x)=\sum\limits_{n=0}^\infty a_nx^n$, $x\in(-R;R)$.</p>
      <ol><li>На любом отрезке $[a;b]\subset(-R;R)$ ряд сходится абсолютно, а его сумма $S(x)$ — <b>непрерывная</b> функция.</li>
      <li>Ряд можно <b>почленно интегрировать</b> на $[a;b]\subset(-R;R)$; в частности $$\int_0^x S(t)\,dt=\sum_{n=0}^\infty\frac{a_n}{n+1}x^{n+1}.$$</li>
      <li>Ряд можно <b>почленно дифференцировать</b> внутри интервала сходимости: $$S'(x)=\sum_{n=1}^\infty na_nx^{n-1}.$$</li>
      <li>При почленном интегрировании и дифференцировании радиус сходимости <b>не меняется</b> (сходимость на концах может измениться).</li></ol>`
  ].join(''),
  brief: T`$$\sum_{n=0}^\infty a_n(x-x_0)^n\text{ — степенной ряд};\quad\text{область сх.}=\{x:\text{ряд сх.}\}$$
    <p><b>Абель:</b> сх. при $x=\alpha\ne0\Rightarrow$ абс. сх. $\forall|x|<|\alpha|$; расх. при $x=\beta\Rightarrow$ расх. $\forall|x|>|\beta|$ (для $x_0=0$).</p>
    <p><b>$R$ — радиус сх.:</b> $|x-x_0|<R$ — абс. сх., $|x-x_0|>R$ — расх., $x=x_0\pm R$ — отдельно. $(x_0-R;x_0+R)$ — интервал сх.</p>
    $$R=\lim_{n\to\infty}\Big|\frac{a_n}{a_{n+1}}\Big|=\frac1{\lim\limits_{n\to\infty}\sqrt[n]{|a_n|}}$$
    <p><b>Свойства</b> ($S(x)=\sum a_nx^n$ на $(-R;R)$):</p>
    $$\begin{aligned}&1)\ S(x)\text{ непрерывна на }(-R;R),\ \text{сх. абс. на }[a;b]\subset(-R;R)\\&2)\ \int_0^x S(t)dt=\sum_{n=0}^\infty\frac{a_n}{n+1}x^{n+1}\qquad3)\ S'(x)=\sum_{n=1}^\infty na_nx^{n-1}\\&4)\ R\text{ при этом не меняется}\end{aligned}$$`
});

THEORY.push({
  id: 'b17', n: 17, part: 'ser', title: 'Разложение функций в степенные ряды. Ряды Тейлора и Маклорена', viz: 'taylor', src: 'Пособие по рядам, § 5.1–5.3',
  full: [
    def(T`<p>Пусть $f(x)$ имеет в окрестности точки $x_0$ производные любого порядка. Ряд</p>$$\sum_{n=0}^\infty\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n=f(x_0)+\frac{f'(x_0)}{1!}(x-x_0)+\frac{f''(x_0)}{2!}(x-x_0)^2+\dots$$<p>называется <b>рядом Тейлора</b> функции $f$ в точке $x_0$. При $x_0=0$ — <b>рядом Маклорена</b>: $\sum\limits_{n=0}^\infty\dfrac{f^{(n)}(0)}{n!}x^n$.</p>`, 'Ряд Тейлора и ряд Маклорена'),
    T`<p><b>Формула Тейлора:</b> $f(x)=P_n(x)+R_n(x)$, где $P_n(x)=\sum\limits_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$, а остаточный член в форме Лагранжа $R_n(x)=\dfrac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}$, $\xi$ между $x_0$ и $x$.</p>`,
    thm(T`<p>Ряд Тейлора функции $f$ сходится к самой $f(x)$ на интервале $(x_0-R;x_0+R)$ <b>тогда и только тогда</b>, когда $\lim\limits_{n\to\infty}R_n(x)=0$ для всех $x$ из этого интервала.</p>`, 'Необходимый и достаточный признак'),
    thm(T`<p>Если все производные ограничены одним числом: $|f^{(n)}(x)|\le M$ на $(-R;R)$ для всех $n$, то $f(x)=\sum\limits_{n=0}^\infty\dfrac{f^{(n)}(0)}{n!}x^n$ на $(-R;R)$.</p>`, 'Достаточное условие'),
    h('Основные разложения'),
    T`$$e^x=\sum_{n=0}^\infty\frac{x^n}{n!}=1+x+\frac{x^2}{2!}+\dots,\quad x\in\mathbb R$$
      $$\sin x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{(2n+1)!}=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\dots,\quad x\in\mathbb R$$
      $$\cos x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n)!}=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\dots,\quad x\in\mathbb R$$
      $$(1+x)^m=1+\sum_{n=1}^\infty\frac{m(m-1)\dots(m-n+1)}{n!}x^n,\quad|x|<1$$
      $$\frac1{1-x}=\sum_{n=0}^\infty x^n,\quad|x|<1$$
      $$\ln(1+x)=\sum_{n=1}^\infty\frac{(-1)^{n-1}x^n}n=x-\frac{x^2}2+\frac{x^3}3-\dots,\quad x\in(-1;1]$$
      $$\operatorname{arctg}x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{2n+1}=x-\frac{x^3}3+\frac{x^5}5-\dots,\quad x\in[-1;1]$$
      $$\arcsin x=x+\sum_{n=1}^\infty\frac{(2n-1)!!}{(2n)!!}\cdot\frac{x^{2n+1}}{2n+1},\quad x\in[-1;1]$$`,
    h('Как раскладывать на практике'),
    T`<p>Подставить в готовое разложение нужное выражение вместо $x$, умножить на степень $x$, почленно проинтегрировать или продифференцировать. Пример: $e^{-x^2}=\sum\limits_{n=0}^\infty\dfrac{(-1)^nx^{2n}}{n!}$, $x\in\mathbb R$.</p>`
  ].join(''),
  brief: T`<p>$f$ бесконечно дифф. в окрестности $x_0$:</p>
    $$f(x)\sim\sum_{n=0}^\infty\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n\text{ — ряд Тейлора};\quad x_0=0:\ \sum_{n=0}^\infty\frac{f^{(n)}(0)}{n!}x^n\text{ — ряд Маклорена}$$
    $$f(x)=\text{сумма ряда на }(x_0-R;x_0+R)\Leftrightarrow\lim_{n\to\infty}R_n(x)=0,\quad R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}$$
    <p>Достаточно: $|f^{(n)}(x)|\le M\ \forall n$ на $(-R;R)$.</p>
    $$\begin{aligned}&e^x=\sum_{n=0}^\infty\frac{x^n}{n!}\ (\mathbb R)&&\sin x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{(2n+1)!}\ (\mathbb R)\\&\cos x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n)!}\ (\mathbb R)&&\ln(1+x)=\sum_{n=1}^\infty\frac{(-1)^{n-1}x^n}n\ (-1;1]\\&\frac1{1-x}=\sum_{n=0}^\infty x^n\ (|x|<1)&&\operatorname{arctg}x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{2n+1}\ [-1;1]\\&(1+x)^m=1+mx+\frac{m(m-1)}{2!}x^2+\dots\ (|x|<1)&&\arcsin x=x+\sum_{n=1}^\infty\frac{(2n-1)!!}{(2n)!!}\frac{x^{2n+1}}{2n+1}\ [-1;1]\end{aligned}$$`
});
THEORY.sort((a, b) => (b.proof ? 1 : 0) - (a.proof ? 1 : 0) || a.n - b.n);
