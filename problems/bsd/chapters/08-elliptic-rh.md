---
id: elliptic-rh
title: Every zero on the line
part: 3
summary: Learn from intersections of Frobenius graphs over a finite field how positivity controls point counts, and see how an arithmetic version of the argument puts all zeros of the L-function on the center line.
needs: [tensor-geometry]
---

::: plain
A sum over primes can be read as a sound. Each zero of the L-function adds one tone. If all zeros lie on one line, all tones have constant loudness. If a single zero were off the line, its tone would grow louder forever. This chapter explains how a geometric inequality keeps the total volume bounded, so that no such zero can exist.
:::

Chapter [[tensor-geometry]] prepared the tools. The first target is the L-function itself. The rank equality needs an average over primes that converges to $\ran$, with an error we can control, and a zero far from the line would destroy it. So the zeros come first, and the ranks follow in chapter [[rank-equals-order]].

## What a zero does to a sum over primes {#er-tones}

Recall from [[eq-lf-fe]] that the completed function $\Lambda(E,s)$ is symmetric about the center $s=1$. The Riemann hypothesis for $E$ says that all its zeros have real part 1. To see the consequence for primes, consider
$$
S(x)=\sum_{p^j\le e^x}(x-j\log p)\,\frac{A(p^j)\log p}{p^j}.
$$ {#eq-er-sum}
Here $A(p^j)$ is the power sum of the two Frobenius roots from [[eq-cm-apj]], and at the finitely many bad primes $A(p^j)=a_p^j$. The weight $x-j\log p$ goes to zero at the edge, so no term appears abruptly.

The logarithmic derivative of the Euler product contains exactly these coefficients. Shifting a contour turns the sum into a list of poles, and the result is an explicit formula:
$$
-S(x)=\frac{\ran}2x^2+\Bigl(\log\frac{2\pi}{\sqrt N}+\gamma\Bigr)x+\sum_{\rho\ne1}\frac{e^{(\rho-1)x}}{(\rho-1)^2}+O_E(1).
$$ {#eq-er-explicit}
The sum runs over the zeros $\rho$ of $\Lambda(E,s)$ other than the center, with multiplicity, and $\gamma=0.5772\ldots$ is Euler's constant.

Each term has a clear role. The zero at the center gives the quadratic term. A pair of zeros $1\pm iu$ on the line gives $-2\cos(ux)/u^2$, an oscillation that never grows. A zero $\rho=\beta+i\tau$ with $\beta>1$ gives a term of size $e^{(\beta-1)x}/\abs{\rho-1}^2$. For $\beta=1.25$ and $x=\log10^4$ the exponential factor is already $10$. For $x=\log10^8$ it is $100$, and it soon exceeds every polynomial in $x$.

So there is a clean test. If $S(x)$ grows at most like $x^2$, there can be no such zero. The next proposition proves this without the explicit formula.

::::: card {#t-er-test kind="proposition" title="A polynomial bound for the prime sum puts all zeros on the line"}
:::: statement
Suppose there is a constant $C$ with $\abs{S(x)}\le C(1+x^2)$ for all $x\ge0$. Then every zero of $\Lambda(E,s)$ has real part 1.
::::
:::: plain
If the total volume of the sound stays moderate at all times, no tone in it can be growing.
::::
:::: why
It converts a statement about complex zeros into a single inequality about real sums over primes. The rest of the chapter is about proving such an inequality.
::::
:::: idea
Integrate $S(x)$ against $e^{-zx}$. The result is the logarithmic derivative of the L-function, and a zero to the right of the line would be a pole of it. A sum that grows slowly has no pole there.
::::
:::: proof
For $u\ge0$ and $\Re z>0$ we have
$$
\int_u^\infty(x-u)\,e^{-zx}\,\dd x=\frac{e^{-uz}}{z^2}.
$$
Apply this with $u=j\log p$ to each term of [[eq-er-sum]]. For $\Re z>\frac12$ everything converges absolutely by Hasse's bound, and
$$
\int_0^\infty S(x)\,e^{-zx}\,\dd x=\frac1{z^2}\sum_{p,j}\frac{A(p^j)\log p}{p^{j(1+z)}}=-\frac1{z^2}\,\frac{L'}L(E,1+z).
$$ {#eq-er-laplace}
By hypothesis the integral on the left converges for all $z$ with $\Re z>0$, and it is a holomorphic function there. So the right side has no poles with $\Re z>0$. A zero of $L(E,s)$ at $s=1+z$ would be a pole of $L'/L$. Hence $L(E,s)\ne0$ for $\Re s>1$.

The factor $(\sqrt N/2\pi)^s\Gamma(s)$ has no zeros and no poles for $\Re s>1$, so $\Lambda(E,s)\ne0$ there. The functional equation maps $s$ to $2-s$, and so $\Lambda(E,s)\ne0$ for $\Re s<1$ as well.
::::
:::: example
For conductor 389 and $x=\log10^4=9.210$ we have $-2S(x)/x^2$ equal to about $1.86$, up to the terms at $p=389$. The quadratic term with $\ran=2$ dominates, and there is no sign of growth beyond it.
::::
:::: used
Used at the end of [[t-er-rh]]. The paper works with a sliding window in place of [[eq-er-sum]], and the argument is the same.
::::
:::::

Hasse's bound alone does not suffice. It gives $\abs{A(p^j)}\le2p^{j/2}$, and then terms near $p\approx e^x$ could add up to order $e^{x/2}$. The bound we need asks for cancellation between different primes.

## The model over a finite field {#er-model}

Where can cancellation come from? Over a finite field there is a perfect answer, found by Hasse for elliptic curves and by Weil for all curves [@weil1948]. It uses the geometry of a surface.

Let $E$ be an elliptic curve over $\FF_p$. On the surface $E\times E$ consider the graph $\Gamma_j$ of the map $F^j$, where $F$ is Frobenius. The graph $\Gamma_0$ is the diagonal. The intersection number $\Gamma_0\cdot\Gamma_j$ counts the fixed points of $F^j$, which are the points over $\FF_{p^j}$. Let $H$ and $V$ be a horizontal and a vertical copy of $E$, and remove the parts of the graph
that they explain:
$$
\gamma_j=\Gamma_j-p^jH-V.
$$
Then $\gamma_j$ meets $H$ and $V$ in $0$, and the intersection numbers become
$$
\gamma_i\cdot\gamma_{i+j}=-p^i\,A(p^j)\quad(j\ge1),\qquad \gamma_i\cdot\gamma_i=-2p^i.
$$ {#eq-er-graphs}
For $i=0$ this is [@openai-bsd, Example 1.5, pp. 5-6]. The geometric input is the Hodge index theorem. It says that every divisor $D$ that meets $H$ and $V$ in $0$ satisfies $D\cdot D\le0$.

:::: proposition {#p-er-model title="Positivity on the surface controls all point counts at once"}
Let $c_j=p^{-j/2}A(p^j)$. For every $M\ge1$ and each sign $\eta=\pm1$,
$$
M+\sum_{j=1}^{M-1}(M-j)\,\eta^j\,c_j\ge0 .
$$ {#eq-er-fejer}
In particular $\abs{a_p}\le2\sqrt p$.
::::

::: proof
Take $D=\sum_{i=0}^{M-1}\eta^ip^{-i/2}\gamma_i$. By [[eq-er-graphs]] its self-intersection is
$$
D\cdot D=-2M-2\sum_{j=1}^{M-1}(M-j)\,\eta^j\,p^{-j/2}A(p^j),
$$
because $M-j$ pairs of indices differ by $j$. The Hodge index theorem gives $D\cdot D\le0$. For the last claim take $M=2$. The inequality reads $2+\eta\,a_p/\sqrt p\ge0$ for both signs.
:::

Write $c_j=2\cos(j\theta_p)$. Then the left side with $\eta=1$ equals $\abs{\sum_{k<M}e^{ik\theta_p}}^2$, which cannot be negative. The geometry supplies the inequality before we know that $\theta_p$ is real.

Three features of this small proof will survive the passage to $\QQ$.

1. A window of $M$ consecutive graphs is used. Two copies of the window, shifted by $j$, overlap in $M-j$ places. That is the origin of the weights.
2. One global inequality, a sign, controls many local numbers.
3. A sign $\eta$ is varied, and the freedom to vary it makes a one-sided inequality useful on both sides.

## What replaces the surface {#er-synthetic}

Over $\QQ$ the curve is replaced by $\Spec\ZZ$, and the surface would have to be a product of $\Spec\ZZ$ with itself over a base that does not exist. The proof does not invent this product. It keeps one copy of the curve and records only what intersections were needed for, namely spaces of sections and evaluation maps on them. The authors call this synthetic intersection theory [@openai-elliptic-rh, Section 1].

The dictionary looks like this.

| over $\FF_p$ | over $\QQ$ |
| :--- | :--- |
| graph of $F^j$ | evaluation of a section at a frequency |
| powers $p^i$ | frequencies $e^x$ with $x$ real |
| window of $M$ graphs | interval of length $L$ |
| overlap $M-j$ | overlap $(L-\abs u)_+$ |
| intersection number | logarithm of a common quotient |
| degree of a divisor | arithmetic degree of a lattice |

Consider the row about overlaps. If $I$ is an interval of length $L$, then $I$ and its shift by $u$ have a common part of length
$$
\abs{I\cap(I-u)}=(L-\abs u)_+ .
$$ {#eq-er-overlap}
With $u=j\log p$ this is the weight $x-j\log p$ in [[eq-er-sum]] for $L=x$.

And the row about intersections is the common quotient of chapter [[tensor-geometry]]. Take evaluations at the frequencies $s$ and $p^js$. Modulo $p$ they are related by $F^j$. Over a finite field one can compute directly what they share: the joint evaluation $f\mapsto(f(Y),f(F^jY))$ misses exactly the pairs forced apart by the points with $F^jY=Y$, and the length of what it misses is the number of points
over $\FF_{p^j}$ [@openai-elliptic-rh, Example 1.6, p. 8]. By [[p-tg-common]] a common quotient modulo $p$ is worth $\log p$. This is how each prime power contributes a multiple of $A(p^j)\log p$ to one and the same degree.

## A degree squeezed from two sides {#er-squeeze}

The argument assigns to a window of frequencies one real number, an arithmetic degree. It is estimated in two ways.

**From one side, globally.** A lattice of sections with a very large degree would have too many short vectors. Such sections could be used to share labels too cheaply. The tensor price with two errors, [[t-tg-errors]], excludes this. Here the real error comes from analysis at the infinite place and the divisible error from congruences. So the global inequality bounds the cost of the evaluations from below.

**From the other side, locally.** At each prime power the evaluations have a common quotient, and each common quotient is a saving. Adding all savings gives an estimate that contains the sum over primes, with the weights of [[eq-er-overlap]].

Comparing the two bounds the total saving in one direction. That is an inequality for $S(x)$ from one side only. Now the third feature of the model enters. The orders to which sections vanish at the different frequencies can be varied, and by this variation the term with $A(p^j)$ changes sign while the main cost stays under control. The same global inequality then bounds the sum from the other side.

The outcome is stated for a sliding window. With $h>0$ fixed and $a_{p,j}=A(p^j)$ at good primes,
$$
S_h(d)=\sum_{p,j}\frac{\log p}{p^j}\,a_{p,j}\,\bigl(h-\abs{d-j\log p}\bigr)_+=O_{E,h}(1)
$$ {#eq-er-window}
uniformly in $d$ [@openai-elliptic-rh, (1.2), p. 4]. Hasse's bound alone would allow $e^{d/2}$.

::::: card {#t-er-rh kind="theorem" title="All zeros of the L-function of an elliptic curve lie on the center line" source="openai-elliptic-rh"}
:::: statement
Let $E$ be an elliptic curve over $\QQ$. Every zero of $\Lambda(E,s)$ has real part 1.
::::
:::: plain
The fluctuations in the numbers of points modulo $p$ are as small as they can be. No hidden trend grows in them, beyond the one that the center produces.
::::
:::: why
It gives the average in [[t-er-average]], which turns the order at the center into a limit of finite sums over primes. In chapter [[rank-equals-order]] both halves of the rank equality rely on this paper.
::::
:::: idea
A zero away from the line makes a prime sum grow exponentially. The sum is also a degree in arithmetic geometry, and an inequality for degrees keeps it bounded.
::::
:::: sketch {loc="Theorem 1.1, p. 1, and Section 1"}
The proof has 988 pages, and what follows is its outline. A product formula turns common quotients into terms of a degree (Theorem 2.34). An adelic comparison for tensors relates the infinite place and the finite places (Theorem 3.5), and it rests on earlier work [@openai-adelic]. Ranks, heights, and reductions are then controlled at the same time (Theorem 4.41), inside a category built
for these lattices (Theorem 5.29). The phases of Frobenius at different frequencies are described by rotations (Theorem 9.1), and the saving at each prime power is computed (Theorem 9.46). Symmetry gives the global bound for the degree (Theorem 10.19). Together these prove [[eq-er-window]].

The end is short. As in [[eq-er-laplace]], the Laplace transform of $S_h$ is
$$
-\Bigl(\frac{2\sinh(hz/2)}z\Bigr)^2\,\frac{L'}L(E,1+z),
$$ {#eq-er-transform}
up to a harmless function from the bad primes and the edge of the window. The first factor has zeros only for $\Re z=0$, so it cannot hide a pole with $\Re z>0$. A bounded $S_h$ has a holomorphic transform for $\Re z>0$. So there is no zero with $\Re s>1$, and the functional equation excludes $\Re s<1$.
::::
:::: example
The first zeros of $L(E,s)$ for conductor 37 are at the center, with order 1, and then in pairs $1\pm iu$. If one zero moved to $1.25+iu$, its mirror images would be $1.25-iu$ and $0.75\pm iu$. [[f-er-zeros]] shows how quickly such a set of four becomes audible. Its horizontal axis is $x=\log X$, where the sum runs over all prime powers $p^j\le X$.
::::
:::: used
Used in [[t-er-average]].
::::
:::::

The paper also uses the Riemann hypothesis for Dedekind zeta functions, which is the subject of another manuscript in the same release [@openai-dedekind-erh]. This dependence runs through its inputs.

::: aside
What does the computer check cover? The elliptic Riemann hypothesis is proved in the Lean library as part of the rank argument, but it has no statement of its own in the comparison table [@openai-lean-386]. Chapter [[verification-and-frontier]] explains the difference. The paper proves more on its own: for every $m\ge1$, all zeros of the completed L-function of $\Sym^mE$ have real part $(m+1)/2$
[@openai-elliptic-rh, Theorem 1.3, p. 2]. That result is outside the scope of the Lean files.
:::

:::: figure {#f-er-zeros viz="bsd-zero-line-explorer" height="420"}
A zero away from the line would make the remainder grow exponentially, and the height inequality keeps it bounded.

```vizspec
Purpose: let the reader hear, as a curve, what one misplaced zero would do to a sum over primes.
Scene: left, the strip 0 < Re s < 2 with a violet line at Re s = 1 and teal zeros on it. One draggable red ghost zero with its three mirror images. Right, the remainder of the prime sum as a function of x, inside
  a pale horizontal band.
Math: -S(x) = (r_an/2) x^2 + (log(2 pi / sqrt(N)) + gamma) x + sum over zeros rho != 1 of exp((rho-1)x)/(rho-1)^2 + O_E(1), where S(x) = sum over p^j <= e^x of A(p^j) (log p / p^j) (x - j log p).
  The plotted remainder is -S(x) minus the two polynomial terms. A ghost beta +- i tau, 2-beta +- i tau adds 2 Re[exp((beta-1+i tau)x)/(beta-1+i tau)^2] and the same with 1-beta in place of beta-1.
Controls: drag the ghost. Slider for the cutoff X = e^x up to 10^5, labeled by X. The axis is labeled x = log X. Choice of the curve with conductor 37 or 389. Button "Return to the line".
Motion: the curve on the right is redrawn while the ghost moves. The button slides the ghost to Re s = 1, and the curve settles in the band.
Colors: teal true zeros, violet line, blue remainder, red ghost and its contribution.
Default state: conductor 37, ghost at 1.25 + 5i, x up to log(10^4).
Data: a_p for p <= 10^5, and the zeros with ordinate up to 30, both computed offline and stored with the figure, the zeros with mpmath. No ordinate is typed from memory.
Checks: with the ghost switched off, the remainder stays bounded over the full range. At beta = 1 the ghost pair adds an oscillation of constant amplitude. The four ghost zeros are symmetric about both axes through s = 1.
Reader takeaway: being on the line and staying bounded are the same property.
```
::::

## The order at the center as an average over primes {#er-average}

With all zeros on the line, the explicit formula becomes precise. The sum over $\rho=1+iu$ is bounded by $\sum u^{-2}$, which converges. What remains is quadratic and linear.

::::: card {#t-er-average kind="corollary" title="The order at the center is the limit of an average over primes" source="openai-elliptic-rh"}
:::: statement
For every elliptic curve $E/\QQ$,
$$
-S(x)=\frac{\ran}2x^2+\Bigl(\log\frac{2\pi}{\sqrt N}+\gamma\Bigr)x+O_E(1).
$$ {#eq-er-precise}
Define
$$
T_L=-\frac2{L^2}\sum_{\substack{p\nmid N\\ p^j<e^L}}(L-j\log p)\,\frac{A(p^j)\log p}{p^j}.
$$ {#eq-er-tl}
Then $T_L=\ran+O_E(1/L)$.
::::
:::: plain
Add up the point counts modulo many primes with suitable weights. The result settles on a whole number, and this number is the order of vanishing.
::::
:::: why
The order of vanishing is defined through a derivative at one point of an analytic function. Here it is a limit of finite sums of integers with weights. Geometry can estimate such sums, and in the next chapters it will compute the same average as a count of directions.
::::
:::: idea
Only the zero at the center produces a term of size $x^2$. Dividing by $x^2/2$ leaves its multiplicity.
::::
:::: proof
By [[t-er-rh]] all zeros in [[eq-er-explicit]] are $1+iu$ with $u$ real. The number of zeros with $\abs u\le T$ grows like $T\log T$, so $\sum u^{-2}$ converges, and the sum over zeros is $O_E(1)$. This gives [[eq-er-precise]], which is Corollary 1.4 on p. 3 of the paper. Now multiply by $2/L^2$ with $x=L$. The main term becomes $\ran$, the linear term becomes $O_E(1/L)$, and the remainder is $O_E(1/L^2)$. The
sum $T_L$ leaves out the finitely many bad primes. For each of them $\abs{A(p^j)}\le1$, so their terms add up to $O_E(L)$ and change the average by $O_E(1/L)$.
::::
:::: example
Take $L=\log10^4=9.210$. The computed averages are

| conductor | $\ran$ | $T_L$ | after removing the linear term |
| ---: | ---: | ---: | ---: |
| 11 | 0 | 0.232 | $-0.032$ |
| 37 | 1 | 1.103 | 0.970 |
| 389 | 2 | 1.859 | 1.982 |
| 5077 | 3 | 2.582 | 2.984 |

The last column subtracts $\frac2L\bigl(\log\frac{2\pi}{\sqrt N}+\gamma\bigr)$. For 389 this correction is $-0.123$. These are our own computations, and they illustrate the statement without proving anything.
::::
:::: used
Used in [[t-re-points]], where $T_L$ appears as the mean of a geometric count.
::::
:::::

Compare this with the original computations of Birch and Swinnerton-Dyer in chapter [[the-conjecture]]. They plotted a product over primes and looked for a slope. The average $T_L$ uses the same data with weights that make it converge. And [[t-tc-goldfeld]] showed that their asymptotic law for the product would imply the Riemann hypothesis for $L(E,s)$. This implication now has a true conclusion, but
the law itself is a stronger statement, and we do not claim it here.

::: warning
This chapter does not say how many zeros there are at the center. Zeros on the line may coincide at $s=1$ in any number, and [[t-er-rh]] has nothing to say about it. It makes $\ran$ accessible as a limit. To compare the limit with the number of independent points is a separate task.
:::

::: recap
A zero to the right of the center line would make a weighted prime sum grow exponentially. Over a finite field, the Hodge index theorem on a surface bounds all such sums. Over $\QQ$ the surface is replaced by lattices of sections, evaluations at real frequencies, and common quotients modulo $p$, and the tensor price supplies the inequality. The result is the Riemann hypothesis for $L(E,s)$, and with
it the average $T_L=\ran+O_E(1/L)$. Chapter [[sha-is-finite]] applies the same style of argument to a different object, and chapter [[rank-equals-order]] returns to $T_L$.
:::
