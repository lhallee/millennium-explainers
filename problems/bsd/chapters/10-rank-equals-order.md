---
id: rank-equals-order
title: Two inequalities
part: 3
summary: Show that independent points force the L-function to vanish and that vanishing forces independent points, by two separate arguments that never use finiteness of the Tate-Shafarevich group.
needs: [sha-is-finite]
---

::: plain
We want to show that two whole numbers are equal, the number of independent points and the order of the zero. The proof shows that neither can be larger than the other. First, every independent point costs height, and this cost has to be paid by the average over primes. Second, every order of vanishing leaves an empty direction in a certain space, and in every empty direction there is a point.
:::

This is the main theorem of the page. Chapter [[elliptic-rh]] gave us the order at the center as a limit, $T_L\to\ran$. Chapter [[sha-is-finite]] introduced packing and points with prescribed reductions. The manuscript [@openai-bsd] combines these tools in two independent halves.

| | first half | second half |
| :--- | :--- | :--- |
| statement | $\ralg\le\ran$ | $\ran\le\ralg$ |
| given | independent points | a zero of order $r$ |
| produced | a lower bound for $T_L$ | $r$ independent points |
| source | Theorem 1.2 | Theorem 1.3 |

Neither half uses the other, and neither uses finiteness of $\Sha$ [@openai-bsd, p. 11].

## First half: what independent points cost {#re-directions}

Let $m=\ralg$ for this half. If $m=0$ there is nothing to prove, so let $m\ge1$. The canonical height makes $E(\QQ)\otimes\RR$ a Euclidean space of dimension $m$.

A remark on scale is needed. In this chapter the pairing carries a factor $\frac12$, so that $\norm P^2=\langle P,P\rangle=\hhat(P)$. The pairing of chapter [[rational-points]] satisfies $\langle P,P\rangle=2\hhat(P)$. The choice does not affect the number of directions.

Choose an orthonormal basis $e_1,\ldots,e_m$. These vectors are usually not points. They are real combinations of points, and they can be approximated by $P/k$ with $P\in E(\QQ)$ and $k$ a positive integer. Division points $P/k$ exist over number fields, and one may work with them there.

Now consider sections of a line bundle on $E$, filtered by their order of vanishing at a point $Q$. This is a flag in the sense of [[d-tg-flag]], and each of its steps is a lattice with an arithmetic degree. For a plane cubic, the linear forms that vanish at $Q=(x:y:z)$ form a lattice of height $\frac12\log(x^2+y^2+z^2)$, as in [[eq-tg-point]]. If we translate $Q$ by a point, the flag moves, and its height
changes. Take one variable for each direction, and translate the $i$-th variable by $te_i$. For a suitable reference flag the height rises in the limit by
$$
\sum_{i=1}^m\norm{te_i}^2=mt^2
$$ {#eq-re-height}
[@openai-bsd, Corollary 7.32]. Divide by $t^2$, and the result is $m$. So the number of independent points can be read from a height, if we can measure it in a setting that also sees the primes.

## Rows and columns {#re-table}

Take the interval $I$ of length $L$ from [[eq-er-overlap]], where $x\in I$ stands for the frequency $e^x$. Cut it into short intervals. Make a table with one row for each short interval and one column for each round of translation. Each entry records how much the height of a flag on that interval drops in that round, with a penalty for moving far from the reference flag. A weighted sum of all entries is called $\mathcal W$
[@openai-bsd, (7.22)]. It can be estimated by rows and by columns.

**By rows.** Along a row one keeps an extra copy of the flag. The total height of all copies can only rise by a small error, while the extra copy gains height by [[eq-re-height]]. So the other copies must lose at least as much. Each direction contributes one unit. The weights have average $2/L$ on an interval of length $L$, so they add up to $2$, and
$$
2m\le\mathcal W .
$$ {#eq-re-rows}

**By columns.** Down a column the flags on all short intervals are compared with one flag on the global space of sections. Translating that global flag contributes $m$. The rest is a correction $\mathcal Q$. It arises because conditions on different intervals are not independent. Where two evaluations have a common quotient, [[d-tg-common]], counting them separately counts something twice. So
$$
\mathcal W\le m+\mathcal Q .
$$ {#eq-re-columns}

Both estimates suppress error terms. They have to hold for the same flags, and arranging this is a main difficulty. It is solved by the interpolation and packing theorems of the paper on $\Sha$ [@openai-sha, Theorems 17.5 and 18.5]. These are general tools, and they do not involve finiteness. Together,
$$
2m\le\mathcal W\le m+\mathcal Q,\qquad\text{hence}\qquad\mathcal Q\ge m .
$$ {#eq-re-squeeze}

The lower bound $m$ holds for every position and every subdivision of the intervals, up to errors that vanish in the limit (Proposition 3.1). There is an auxiliary parameter $\lambda$, and the order of the limits matters: first $L\to\infty$ with $\lambda$ fixed, and then $\lambda\to\infty$.

## The mean of the correction is an average over primes {#re-mean}

If $\mathcal Q$ is at least $m$ in every position, then its mean is at least $m$ too. The mean can be computed, and this is where the L-function appears.

The correction is a sum over pairs of frequencies $s$ and $p^js$. For each pair there are two factors. The first is the size of the common quotient. In the natural scale it is
$$
\frac{\log p}{p^{j/2}}
$$ {#eq-re-size}
[@openai-bsd, Lemma 3.87]. The second factor says how strongly the two flags move together on it. Let $U_i$ be the normalized rate of change of a level at the frequency $p^is$. Frobenius satisfies a quadratic equation, and the $U_i$ inherit it:
$$
U_{i+2}-2\cos\theta_p\,U_{i+1}+U_i=0 .
$$ {#eq-re-recurrence}
This is the recurrence [[eq-cm-normalized]] of chapter [[counting-mod-p]], now for a random quantity with mean $0$ and variance $2$.

:::: proposition {#p-re-correlation title="The correlation of the rates is the normalized point count"}
Let $U_i$ satisfy [[eq-re-recurrence]], with $\EE[U_i^2]=2$ for all $i$ and $\cos\theta_p\ne0$. Then $\EE[U_iU_{i+j}]=2\cos(j\theta_p)=p^{-j/2}A(p^j)$ for all $j\ge0$.
::::

::: proof
Write $c=\cos\theta_p$ and $\kappa_i=\EE[U_iU_{i+1}]$. Square the relation $U_{i+2}=2cU_{i+1}-U_i$ and take expectations. This gives $2=8c^2-4c\,\kappa_i+2$, so $\kappa_i=2c$ because $c\ne0$. Now fix $i$ and put $k_j=\EE[U_iU_{i+j}]$. Then $k_0=2$, $k_1=2c$, and multiplying [[eq-re-recurrence]] by $U_i$ gives $k_{j+2}=2c\,k_{j+1}-k_j$. The sequence $2\cos(j\theta_p)$ has the same first two terms and the same recurrence. The last
equality is [[eq-cm-cosine]].
:::

If $a_p=0$, then $\cos\theta_p=0$, and the sequence is $A,B,-A,-B,\ldots$. The paper then averages over two starting positions, which gives the same formula (Definition 2.12).

Now collect the factors. The pair enters $\mathcal Q$ with $-\frac12$, each end of the pair has weight $2/L$, and the pair fits into the interval for a set of positions of length $L-j\log p$. So its share of the mean is
$$
-\frac12\Bigl(\frac2L\Bigr)^2(L-j\log p)\cdot\frac{\log p}{p^{j/2}}\cdot\frac{A(p^j)}{p^{j/2}}
=-\frac2{L^2}(L-j\log p)\,\frac{A(p^j)\log p}{p^j}.
$$ {#eq-re-share}
This is exactly the term of $T_L$ in [[eq-er-tl]]. The factor $p^j$ in the denominator has two halves, one from the size of the common quotient and one from the correlation.

::::: card {#t-re-points kind="theorem" title="Independent points force the L-function to vanish" source="openai-bsd"}
:::: statement
For every elliptic curve $E/\QQ$, $\ralg\le\ran$.
::::
:::: plain
If a curve has $m$ independent rational points, its L-function vanishes at the center to order at least $m$.
::::
:::: why
This direction was known only for $\ran\le1$. In rank two or more there was no general upper bound for the number of points in terms of the L-function.
::::
:::: idea
Independent points raise a height. The rise has to be paid for by coincidences modulo primes, and the average of these coincidences is the order of vanishing.
::::
:::: sketch {loc="Theorem 1.2, p. 2, and Section 1.3, pp. 6-8"}
By [[eq-re-squeeze]] the correction is at least $m$, for every choice of positions, in the limit. A quantity that is always at least $m$ has a mean of at least $m$. By [[eq-re-share]] the mean is $T_L$, up to errors controlled by the paper on zeros [@openai-elliptic-rh, Theorem 12.3]. And $T_L\to\ran$ by [[t-er-average]]. In one line,
$$
m\ \le\ \liminf_{L\to\infty}\ \inf\mathcal Q\ \le\ \lim_{L\to\infty}\EE\,\mathcal Q\ =\ \lim_{L\to\infty}T_L\ =\ \ran .
$$ {#eq-re-first}
We have suppressed the truncation of the rates, the auxiliary interval, and all error terms.
::::
:::: example
For conductor 389 the points $(0,0)$ and $(-1,1)$ are independent, so $m=2$. The theorem gives $\ran\ge2$ without any computation of $L(E,1)$ or $L'(E,1)$. For conductor 5077 the three known points give $\ran\ge3$.
::::
:::: used
One half of [[t-re-equality]].
::::
:::::

:::: figure {#f-re-count viz="bsd-height-versus-count" height="420"}
Counting height by rows and by columns forces the average over primes to be at least the number of independent points, up to an error of order $1/L$.

```vizspec
Purpose: connect the double count with numbers that can be computed.
Scene: left, a schematic glass table. Rows are short intervals, columns are directions. The row totals add to a gold bar of height 2m. The column totals add to a gold bar of height m with a blue piece Q on top.
  Right, the computed average T_L as a function of L, with a violet line at the limit.
Math: 2m <= W <= m + Q gives Q >= m, and the mean of Q is T_L = -(2/L^2) * sum over good p, p^j < e^L of (L - j log p) A(p^j) log p / p^j.
Controls: m from 1 to 3, which selects conductor 37, 389, or 5077. Slider for L from 2 to log(10^5). Toggle "Remove first correction", which subtracts (2/L)(log(2 pi / sqrt(N)) + gamma).
Motion: with changing m, the rows refill and the blue piece grows until both bars have equal height. The point on the right moves with L.
Colors: gold heights and points, blue average and Q, violet limit.
Default state: m = 2, conductor 389, L = log(10^4) = 9.210, T_L = 1.859.
Data: a_p for p <= 10^5 for the three curves, computed offline with PARI and stored with the figure. The table on the left is schematic and carries no data.
Checks: at L = log(10^4) the raw values are 1.103, 1.859, 2.582, and the corrected values are 0.970, 1.982, 2.984.
Reader takeaway: the primes have to pay for every independent point.
```
::::

## Second half: what a zero leaves free {#re-dimension}

Now start from the other side. Let $r=\ran\ge1$. We have no point at all, and we must find $r$ independent ones.

The order of vanishing first appears in a count of dimensions. Take two spaces of sections with limiting dimensions $w_1$ and $w_2$. Their tensor product has dimension $w_1w_2$. Now couple the two variables: impose vanishing along pairs of evaluations at related frequencies. How much dimension is lost? One can couple with a parameter $q$, a mixed degree. In the paper $q$ is a quaternion, because Frobenius at the
frequencies acts through phases, and the phases are unit quaternions. A step from $s$ to $ps$ multiplies the phase by a unit quaternion with real part $a_p/2\sqrt p=\cos\theta_p$. For curves with complex multiplication the phases lie in a smaller group.

The result is that, for $w_1w_2\ge r^2\abs q^2$ and no further conditions, the dimension that remains is
$$
w_1w_2-r\abs q^2
$$ {#eq-re-dimension}
[@openai-bsd, (8.0)]. The coefficient is $r$, the order of the zero. It enters through the uniform degree estimate of the paper on zeros [@openai-elliptic-rh, Theorem 11.4]. This is another form of the fact that the order at the center is an average over primes.

If $r=0$, coupling costs nothing in the limit. If $r>0$, the loss is quadratic in $q$, as if $q$ were multiplied by $r$ orthogonal unit vectors. Are there really $r$ such vectors?

## Seeing the directions {#re-gram}

A quadratic form alone does not show its directions. The paper therefore couples many pairs of variables at once, and lets the couplings vary independently. The losses then define inner products, and we obtain a random Gram matrix. Each quaternion has four real coordinates, so its rank is at most $4r$. The question is whether the rank is really $4r$.

The mean of the matrix cannot decide this, and a small example shows why.

:::: proposition {#p-re-signs title="The mean of a random matrix does not determine its rank"}
Let $\xi_1,\ldots,\xi_n$ be independent fair signs $\pm1$. The matrix $(\xi_i\xi_j)$ has mean equal to the identity matrix, of rank $n$. But it always has rank one.
::::

::: proof
For $i\ne j$ we have $\EE[\xi_i\xi_j]=\EE[\xi_i]\EE[\xi_j]=0$, and $\xi_i^2=1$. The matrix is $\xi\xi^{T}$ for the nonzero vector $\xi$, so its rank is one.
:::

The second moment does decide it. Let $\lambda_1\ge\cdots\ge\lambda_{4r}$ be the largest eigenvalues of the Gram matrix of $n$ rows, divided by $n$. The estimate is
$$
\EE\sum_{i=1}^{4r}\Bigl(\lambda_i-\frac14\Bigr)^2=O\Bigl(\frac1n\Bigr)
$$ {#eq-re-moment}
[@openai-bsd, Lemma 10.80].

:::: proposition {#p-re-rank title="A small second moment leaves no missing direction"}
If the left side of [[eq-re-moment]] is less than $\frac1{16}$, then the Gram matrix has rank at least $4r$ with positive probability.
::::

::: proof
If the rank is less than $4r$, then $\lambda_{4r}=0$, and the sum is at least $(0-\frac14)^2=\frac1{16}$. If this happened with probability 1, the expectation would be at least $\frac1{16}$.
:::

So for large $n$ all $4r$ directions are present. The value $\frac14$ is the natural one, since a uniform unit vector in $\RR^4$ has second moment $\frac14$ in each coordinate. For $r=2$ we get eight real directions.

They come in groups of four. The space has two commuting actions of the quaternions, one from the left and one from the right. Together they act as the full algebra of real $4\times4$ matrices, so the space splits into four isometric copies of one space. In one copy there are $r$ orthonormal vectors
$$
e_1,\ldots,e_r
$$
along which one can translate, compatibly with Frobenius (Theorem 12.1).

:::: figure {#f-re-gram viz="bsd-gram-directions" height="420"}
The mean of a random matrix can hide a missing direction, while the second moment shows that all $4r$ directions are present.

```vizspec
Purpose: explain why a second moment is computed, and where the r directions come from.
Scene: 4r glass columns whose heights are the top eigenvalues of a random Gram matrix divided by n. A violet plane marks the level 1/4. A small heat map of the matrix is shown beside them.
Math: a row consists of r independent uniform unit vectors in R^4, so it is a vector in R^(4r) with covariance I/4. The Gram matrix of n rows has rank at most 4r, and its eigenvalues divided by n tend to 1/4.
  Contrast: the matrix (xi_i xi_j) with random signs has mean I and rank one.
Controls: r from 1 to 3. Slider for n from 4r to 2000. Toggle "Random signs". Button "New sample".
Motion: as n grows, the columns settle at the violet plane. Then they group into four sets of r, and one set turns gold.
Colors: blue columns, violet level 1/4, gold chosen directions, red for the missing directions in the sign example.
Default state: r = 2, n = 200, fixed seed. Eight columns near 1/4.
Data: simulated in the browser from a seeded generator. The rows are a model and are not data from the proof, and the figure says so in its legend by the word "model".
Checks: for the model with n >= 4r the rank is 4r. In the sign example exactly one column is nonzero, and its height is 1. The sum of the squared deviations falls like 1/n.
Reader takeaway: a missing direction would leave a gap of 1/16, and the second moment leaves no room for it.
```
::::

These vectors are only real directions in an auxiliary space. They have no coordinates on the curve. How does a direction become a point?

## From a direction to a point {#re-point}

The paper finds a point by the traces it leaves on sections. Suppose that a linear functional on the sections of a line bundle depends only on the first few Taylor coefficients at some unknown point. Then it can belong to only one point.

:::: proposition {#p-re-recognize title="A few Taylor coefficients identify the point"}
Let $\mathcal L$ be a line bundle of degree $b$ on $E$, and let $\phi$ be a nonzero linear functional on $H^0(E,\mathcal L)$. If $\phi$ depends only on the first $k$ Taylor coefficients at a point $P$, and $2k<b$, then no other point has this property.
::::

::: proof
Suppose that $\phi$ also depends only on the first $k$ coefficients at $Q\ne P$. The bundle $\mathcal L(-kP-kQ)$ has degree $b-2k>0$, so by Riemann-Roch its first cohomology is zero. Hence the Taylor coefficients at $P$ and at $Q$ can be prescribed independently by a section. Let $f$ be any section. Choose $g$ with the coefficients of $f$ at $P$ and with zero coefficients at $Q$. Then
$\phi(f)=\phi(g)$ by the property at $P$, and $\phi(g)=0$ by the property at $Q$. So $\phi=0$, a contradiction.
:::

To produce such a functional, the paper goes through four steps for each direction $e_i$. We describe them without their estimates.

**Near return.** Translate by an integer $t_i$ in the direction $e_i$. In a formula for a slope, which is a degree divided by a rank, this replaces a quadratic form $w\norm Z^2$ by $w\norm{Z-t_ie_i}^2$ (Theorem 13.6). There are many translations but few different actions on torsion at one prime $p$. So by packing, some translation with large $t_i$ nearly returns to the origin when it is viewed modulo $p$
(Theorem 14.3, with [@openai-sha, Theorem 4.4]). The depth of this return is proportional to a parameter $R$, and one can achieve $t_i^2/R\to\infty$. So the translation is far in the real picture and near in the $p$-adic one.

**Other primes.** Now look at a different large prime $\ell$. Frobenius at $\ell$ relates a coordinate $u$ to its $\ell$-th power. Comparing with the diagonal gives
$$
u(Z)=u(Z)^\ell ,
$$ {#eq-re-frobenius}
so $u(Z)$ lies in $\FF_\ell$. Only $\ell$ values are possible, and a polynomial test kills at least 98% of the local length (Lemma 15.12).

**A divergent sum.** Apply multiplication by a fixed section again and again, for all large primes up to a bound. If all these maps were injective in characteristic zero, the kernels modulo $\ell$ would push the slope up, and the total would grow like
$$
\sum_\ell\frac{\log\ell}\ell .
$$ {#eq-re-divergent}
This sum diverges, by a theorem of Mertens [@mertens1874]. The slope is bounded. So some map is not injective, and its kernel is supported at one point $P_i$ of the curve (Lemma 15.14). By [[p-re-recognize]] this point is determined, and it does not depend on the primes that were used.

**Rationality.** The point $P_i$ has coordinates in some number field $K$ of degree $d$. The 98% bound shows that over every large prime $\ell$ at least $0.98\,d$ places of $K$ have degree one (Lemma 15.15). If $d\ge2$ there would be at least two such places over every large prime.

:::: proposition {#p-re-rational title="Two places of degree one over every large prime are too many"}
Let $K$ be a number field such that over every large prime $\ell$ there are at least two places of degree one. Such a field does not exist.
::::

::: proof
The Dedekind zeta function $\zeta_K(s)$ is a product over the primes of $K$. A place of degree one over $\ell$ contributes the factor $(1-\ell^{-s})^{-1}$. So for real $s>1$ we have $\zeta_K(s)\ge c\,\zeta(s)^2$ with a constant $c>0$ that accounts for the finitely many small primes. As $s\to1$ the right side grows like $(s-1)^{-2}$. But $\zeta_K$ has a simple pole at $s=1$, so it grows only like $(s-1)^{-1}$.
:::

For a quadratic field this is familiar: about half of the primes stay prime. The paper uses the equivalent count of ideals of norm at most $X$, which is $O_K(X)$ (Section 15.7). So $d=1$, and $P_i$ is rational.

**Independence.** Finally suppose that $\sum_iv_iP_i=O$ with integers $v_i$, not all zero. The comparison of slopes then gives
$$
\Bigl\lVert\sum_iv_it_ie_i\Bigr\rVert^2=\sum_iv_i^2t_i^2\ \ll_r\ R\sum_iv_i^2 .
$$ {#eq-re-independent}
The equality uses that the $e_i$ are orthonormal. But every $t_i^2/R$ can be made as large as we like. This is a contradiction, and $P_1,\ldots,P_r$ are independent.

::::: card {#t-re-zeros kind="theorem" title="Vanishing of the L-function forces independent points" source="openai-bsd"}
:::: statement
For every elliptic curve $E/\QQ$, $\ran\le\ralg$.
::::
:::: plain
If the L-function vanishes to order $r$ at the center, there are at least $r$ independent rational points.
::::
:::: why
For $r\ge2$ no general method had ever produced points from a zero, since all Heegner points are torsion there by [[p-ro-wall]].
::::
:::: idea
The order $r$ appears as a loss of dimension. The loss has $r$ orthogonal directions, and along each of them a translation leads to a rational point.
::::
:::: sketch {loc="Theorem 1.3, p. 2, and Section 1.3, pp. 8-11"}
1. The order $r$ is the coefficient of the loss in [[eq-re-dimension]].
2. The second moment [[eq-re-moment]] and the quaternion actions give orthonormal $e_1,\ldots,e_r$.
3. In each direction a large translation nearly returns to the origin modulo one prime.
4. Comparison at many other primes forces a kernel, supported at a point $P_i$.
5. The splitting of primes shows that $P_i$ is rational.
6. Orthogonality shows that the points are independent, by [[eq-re-independent]].
::::
:::: example
For conductor 389 one checks numerically that $L''(E,1)\ne0$, and the order is 2. The theorem then guarantees two independent points. It does not say that they are $(0,0)$ and $(-1,1)$. Those are found by a search.
::::
:::: used
The other half of [[t-re-equality]].
::::
:::::

## The rank conjecture over $\QQ$ {#re-equality}

::::: card {#t-re-equality kind="theorem" title="The rank of an elliptic curve over the rationals is the order of vanishing of its L-function" source="openai-bsd"}
:::: statement
For every elliptic curve $E$ over $\QQ$,
$$
\rank E(\QQ)=\ord_{s=1}L(E,s).
$$ {#eq-re-equality}
::::
:::: plain
Counting points modulo primes tells us exactly how many independent rational points there are.
::::
:::: why
This is the statement of the official problem, [[c-tc-rank]]. The manuscript is dated 2026-12-19, and the statement is checked in Lean. Chapter [[verification-and-frontier]] says what that means and what is still ahead.
::::
:::: idea
Two whole numbers that bound each other are equal.
::::
:::: proof
By [[t-re-points]] we have $\ralg\le\ran$, and by [[t-re-zeros]] we have $\ran\le\ralg$. We quote both theorems with sketches of their proofs.
::::
:::: lean {decl="WeierstrassCurve.Affine.Rat.weakBSD" file="OAI/NumberTheory/BSD/WeakBSD.lean"}
The Comparator statement for this declaration is `BSD.lean`, lines 53 to 56.
::::
:::: example
The four reference curves with conductors 11, 37, 389, and 5077 have ranks 0, 1, 2, and 3, and these are the orders at the center. For them the equality was known before. The theorem covers all other curves as well, whatever their rank is.
::::
:::: used
Used in chapter [[verification-and-frontier]] for congruent numbers, for Selmer coranks, and for an algorithm that computes the rank.
::::
:::::

From now on we may write $r$ for both numbers when $E$ is defined over $\QQ$.

::: aside
This is an existence proof. In rank one the Heegner point has a formula, and one can compute it. Here the points $P_i$ come from a kernel whose existence follows from a divergent sum, and there is no formula for their coordinates. If you want to see the points, you still have to search. What the theorem provides is the certainty that the search will end.
:::

## How the pieces depend on each other {#re-map}

It is easy to draw the wrong map. The theorem on $\Sha$ came before this one on the page, and it shares its tools. But no arrow leads from the finiteness of $\Sha$ to either inequality.

:::: figure {#f-re-map viz="bsd-proof-map" height="420"}
The two inequalities rest on the zeros and on packing, and neither of them uses finiteness of the Tate-Shafarevich group.

```vizspec
Purpose: show which result uses which, and make the absence of one arrow visible.
Scene: a river map seen at an angle. Streams run from sources at the top to lakes at the bottom.
Nodes: Tensor geometry, Adelic comparison, RH for Dedekind zeta, Elliptic RH, Packing and interpolation, Sha finite, r_alg <= r_an, r_an <= r_alg, r_alg = r_an, Selmer corank = r_an.
Edges: Tensor geometry, Adelic comparison, and RH for Dedekind zeta to Elliptic RH. RH for Dedekind zeta and Packing and interpolation to Sha finite. Elliptic RH and Packing and interpolation to each inequality.
  Both inequalities to r_alg = r_an. r_alg = r_an and Sha finite to Selmer corank = r_an. There is no edge from Sha finite to either inequality.
Math: none beyond the labels.
Controls: tap a node to light everything it depends on. Button "Is finiteness of Sha used?", which lights the ancestors of the two inequalities and leaves Sha finite dark.
Motion: light flows along the streams for one second and then rests.
Colors: teal tools and Sha, blue analytic nodes, gold inequalities about points, violet equality.
Default state: all nodes at rest, r_alg = r_an highlighted.
Data: the list of edges above, taken from the introductions of the manuscripts.
Checks: the set of ancestors of r_alg = r_an does not contain Sha finite. The set of ancestors of Selmer corank = r_an does.
Reader takeaway: three theorems share a toolkit, and they do not form a chain.
```
::::

::: warning
Do not read this chapter as "finiteness of $\Sha$ gives the rank equality". Finiteness of $\Sha$ identifies the rank with the Selmer coranks, [[t-sf-corank]]. The equality with $\ran$ is proved here by other means. Only the statement that a Selmer corank equals $\ran$ uses both theorems.
:::

::: recap
With $m=\ralg$ independent directions, a double count of heights gives $\mathcal Q\ge m$, and the mean of $\mathcal Q$ is $T_L$, which tends to $\ran$. So $\ralg\le\ran$. In the other direction, the order $r=\ran$ is the coefficient of a loss of dimension. A second moment shows $r$ orthonormal directions, and each direction leads through a near return, a divergent sum, and the splitting of primes to a rational point. Orthogonality makes
these points independent, so $\ran\le\ralg$. Hence $\rank E(\QQ)=\ord_{s=1}L(E,s)$ for every elliptic curve over $\QQ$. Chapter [[function-fields]] visits a setting where even more is a theorem, and chapter [[verification-and-frontier]] takes stock.
:::
