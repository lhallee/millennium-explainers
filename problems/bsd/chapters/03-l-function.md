---
id: l-function
title: All primes in one function
part: 1
summary: Multiply one factor per prime into the L-function of an elliptic curve, see why modularity gives it a value at the center, and read the parity of its order of vanishing from a sign.
needs: [counting-mod-p]
---

::: plain
The counts modulo all primes can be stored in a single function of one variable. For large values of the variable the function is a product with one factor for each prime. The
interesting value is at a point where that product no longer settles down. A deep theorem about symmetry extends the function to that point, and what the function does there is what the
conjecture is about.
:::

We have one integer $a_p$ for each prime and no way yet to combine them. This chapter builds the combination, the function $L(E,s)$, and answers a question that is easy to overlook. The conjecture speaks about $L(E,s)$ at $s=1$. Why
does the function exist there at all?

## One factor for each prime {#lf-euler}

At a good prime the count is encoded by the polynomial $1-a_pT+pT^2=(1-\alpha_pT)(1-\bar\alpha_pT)$, with the numbers $\alpha_p$ of [[eq-cm-roots]]. Substituting $T=p^{-s}$ and taking reciprocals gives a factor that depends on a complex variable $s$. The choice of $T=p^{-s}$ is Euler's: it makes the
product over all primes multiply out into a series over all positive integers.

At a bad prime the reduced curve has one singular point, and its other points form a simpler group. There $a_p$ is $1$, $-1$, or $0$. It is 1 or $-1$ if the singular point is a crossing of two branches, according to whether the two tangent slopes lie in $\FF_p$, and 0 if it is a cusp. The quadratic term is dropped.

:::: definition {#d-lf-l title="The Hasse-Weil L-function"}
For $\Re s>3/2$,
$$
L(E,s)=\prod_{p\ \text{good}}\frac1{1-a_pp^{-s}+p^{1-2s}}\ \prod_{p\ \text{bad}}\frac1{1-a_pp^{-s}}=\sum_{n=1}^\infty\frac{a_n}{n^s}.
$$ {#eq-lf-euler}
It is a function of a complex variable $s$, and the integers $a_n$ are defined by multiplying out the product. It is not yet defined at $s=1$.
::::

For the curve $y^2+y=x^3-x$ of conductor 37 we have $a_2=-2$, $a_3=-3$, and $a_5=-2$. The factor at 2 multiplies out to $1+a_22^{-s}+(a_2^2-2)4^{-s}+\cdots$, so $a_4=2$. Products of coprime indices multiply, so $a_6=6$. The series starts
$$
L(E,s)=1-\frac2{2^s}-\frac3{3^s}+\frac2{4^s}-\frac2{5^s}+\frac6{6^s}-\frac1{7^s}+\cdots .
$$

How far left can $s$ go? Hasse's bound answers this.

:::: proposition {#p-lf-converge title="The product converges for $\Re s>3/2$"}
The product and the series in [[eq-lf-euler]] converge absolutely for $\Re s>3/2$. In particular $L(E,s)\ne0$ there.
::::

::: proof
Write $\sigma=\Re s$. By [[eq-cm-roots]] a good factor is $(1-\alpha_pp^{-s})^{-1}(1-\bar\alpha_pp^{-s})^{-1}$ with $\abs{\alpha_pp^{-s}}=p^{1/2-\sigma}$. A product $\prod(1-z_p)^{-1}$ with all $\abs{z_p}<1$ converges absolutely to a nonzero number when $\sum\abs{z_p}$ converges. Here
$\sum_p2p^{1/2-\sigma}$ converges because $\sigma-\tfrac12>1$. The finitely many bad factors are finite and nonzero because $\abs{a_pp^{-s}}<1$. Absolute convergence allows us to multiply out, which gives the series.
:::

At $s=2$ the convergence is quick. For conductor 37 the product over $p\le97$ is $0.38253$, and over $p\le997$ it is $0.38166$. The limit is $L(E,2)=0.38158$.

## What the product suggests at the center {#lf-heuristic}

Now substitute $s=1$ in a good factor. The result is the reason for the whole subject:
$$
\frac1{1-a_pp^{-1}+p^{-1}}=\frac p{p+1-a_p}=\frac p{\#E(\FF_p)} .
$$ {#eq-lf-heuristic}
So the reciprocal of the factor at $s=1$ is $\#E(\FF_p)/p$, the number of points measured against $p$. If a curve has more points than usual modulo many primes, the factors $p/\#E(\FF_p)$ are small, and the product wants to be small. A curve with many rational points ought to have an L-function that is small at $s=1$, perhaps
zero, and perhaps zero to a high order.

::: warning
This is a heuristic and not a definition. The product [[eq-lf-euler]] converges for $\Re s>3/2$, and $s=1$ lies outside. For the curve of conductor 11 the product of the numbers $\#E(\FF_p)/p$ over good primes is $6.49$ up to 97, $5.73$ up to 997, and $6.24$ up to 9,973. It wanders. Before
"the value at $s=1$" means anything, the function must be extended by other means.
:::

:::: figure {#f-lf-euler viz="bsd-euler-product" height="420"}
Every prime contributes one factor, and at the center the product alone does not settle.

```vizspec
Purpose: show where the Euler product converges and where it does not.
Scene: axes s in [0.8, 3] (real), value in [-0.5, 1.5]. The curve L(E,s) in a wide pale blue stroke. The partial product over primes p <= X in
  a thin bright blue stroke. The half-line s > 3/2 is softly shaded (muted). The line s = 1 is violet. A small side strip shows the last 100 partial
  values at the chosen s as a trail.
Math: partial product over p <= X of 1/(1 - a_p p^(-s) + e_p p^(1-2s)), with e_p = 1 at good primes and 0 at bad ones. The reference curve is computed as in the
  figure bsd-l-near-one.
Controls: X from 2 to 10,000 on a logarithmic slider. Curve: conductor 11, 37, 389, 5077. Drag s to see the trail there.
Motion: each new prime nudges the thin curve. The trail settles for s > 3/2 and wanders at s = 1.
Colors: blue L-function, violet center, muted region of absolute convergence.
Default state: conductor 37, X = 100, s = 1.
Checks: at s = 2 for conductor 37 the partial products are 0.382526 (p <= 97) and 0.381664 (p <= 997), limit 0.381575. At s = 2 the limits for conductors
  11, 389, 5077 are 0.546048, 0.360093, 0.305637.
Reader takeaway: the function exists at s = 1 although its product does not.
```
::::

## Modularity supplies the continuation {#lf-modularity}

A series $\sum a_nn^{-s}$ with arbitrary integers $a_n$ has no reason to extend past its region of convergence. The extension must come from hidden order among the $a_n$. That order is modularity. The idea is to use the same coefficients in a different series,
$$
f(\tau)=\sum_{n=1}^\infty a_ne^{2\pi in\tau},\qquad\Im\tau>0,
$$ {#eq-lf-form}
and to find that this new function has symmetries that nobody put in.

:::: definition {#d-lf-conductor title="Conductor"}
The conductor $N$ of $E$ is a positive integer whose prime factors are exactly the bad primes. A bad prime where the singular point is a crossing divides $N$ exactly once. A bad prime where it is a cusp divides $N$ at least twice, and exactly twice if $p\ge5$ [@silverman1994, Chapter IV, Section 10]. The conductor is not the discriminant. For $y^2=x^3-16x+16$ the
discriminant is $2^{12}\cdot37$ and the conductor is 37.
::::

:::: theorem {#t-lf-modularity title="Every elliptic curve over $\QQ$ is modular" source="bcdt2001"}
Let $E$ be an elliptic curve over $\QQ$ of conductor $N$, with coefficients $a_n$. Then $f(\tau)=\sum a_ne^{2\pi in\tau}$ is a cusp form of weight 2 for the group $\Gamma_0(N)$. In particular
$$
f\left(\frac{a\tau+b}{c\tau+d}\right)=(c\tau+d)^2f(\tau)\qquad\text{for all integers with }ad-bc=1\text{ and }N\mid c .
$$
Moreover $f(-1/(N\tau))=-\varepsilon N\tau^2f(\tau)$ for a sign $\varepsilon\in\{1,-1\}$.
::::

Wiles proved this for a large class of curves, with a key step by Taylor and Wiles [@wiles1995] [@taylor-wiles1995]. Breuil, Conrad, Diamond, and Taylor completed the proof for all curves over $\QQ$ [@bcdt2001]. The page uses it as a black box. A proof would need a page of its own, and the reader who wants the dictionary between curves and forms can find it
in [@diamondshurman2005].

::: example
For conductor 11 the form is an explicit infinite product. With $q=e^{2\pi i\tau}$,
$$
q\prod_{n=1}^\infty(1-q^n)^2(1-q^{11n})^2=q-2q^2-q^3+2q^4+q^5+2q^6-2q^7-2q^9-2q^{10}+q^{11}-2q^{12}+4q^{13}+\cdots .
$$
Compare with the point counts of $y^2+y=x^3-x^2-10x-20$ in chapter 02: $a_2=-2$, $a_3=-1$, $a_5=1$, $a_7=-2$, and $a_{13}=4$. They agree, and they agree for every prime. A product that never mentions the curve counts its points.
:::

The second symmetry in the theorem exchanges the top and the bottom of the upper half-plane. That is what we need to reach $s=1$. The next result shows how, and its proof is a computation we can do in full.

::::: card {#t-lf-continuation kind="theorem" title="$L(E,s)$ extends to the whole plane and is symmetric about $s=1$" source="diamondshurman2005"}
:::: statement
Define the complete L-function
$$
\Lambda(E,s)=\left(\frac{\sqrt N}{2\pi}\right)^s\Gamma(s)\,L(E,s).
$$ {#eq-lf-complete}
It extends to a holomorphic function on all of $\CC$, and
$$
\Lambda(E,s)=\varepsilon\,\Lambda(E,2-s),\qquad\varepsilon\in\{1,-1\}.
$$ {#eq-lf-fe}
Consequently $L(E,s)$ is holomorphic on $\CC$.
::::
:::: plain
Multiply the L-function by a simple correction factor, and the result is defined everywhere. Its graph is either a perfect mirror image of itself about the center or a mirror image with the sign flipped.
::::
:::: why
Without this theorem the order of vanishing at $s=1$ would have no meaning, and the conjecture could not be stated. For general elliptic curves over $\QQ$ this was not known until 2001, some 35 years after the conjecture.
::::
:::: idea
Integrating $f$ along the imaginary axis against a power of the height reproduces the series term by term. The integral has trouble only near height 0. The symmetry of $f$ folds the part below height 1 onto the part above, where $f$ decays exponentially, and all trouble is gone.
::::
:::: proof
Put $F(y)=f(iy/\sqrt N)=\sum_na_ne^{-2\pi ny/\sqrt N}$ for $y>0$. Setting $\tau=i/(\sqrt Ny)$ in the second symmetry of [[t-lf-modularity]], or directly from it, we get
$$
F(1/y)=\varepsilon\,y^2F(y).
$$ {#eq-lf-fold}
Indeed $-1/(N\tau)=iy/\sqrt N$, and $-\varepsilon N\tau^2=\varepsilon/y^2$, so $F(y)=\varepsilon y^{-2}F(1/y)$, which is the same equation.

Step 1. For $\Re s>3/2$ we integrate term by term, which absolute convergence allows. Since $\int_0^\infty e^{-cy}y^{s-1}\,\dd y=c^{-s}\Gamma(s)$,
$$
\int_0^\infty F(y)\,y^{s-1}\,\dd y=\sum_na_n\left(\frac{2\pi n}{\sqrt N}\right)^{-s}\Gamma(s)=\Lambda(E,s).
$$

Step 2. Split the integral at $y=1$. In the part from 0 to 1 replace $y$ by $1/y$ and use [[eq-lf-fold]]:
$$
\int_0^1F(y)\,y^{s-1}\,\dd y=\int_1^\infty F(1/y)\,y^{-s-1}\,\dd y=\varepsilon\int_1^\infty F(y)\,y^{1-s}\,\dd y .
$$
Together,
$$
\Lambda(E,s)=\int_1^\infty F(y)\left(y^{s-1}+\varepsilon\,y^{1-s}\right)\dd y .
$$ {#eq-lf-integral}

Step 3. For $y\ge1$ the function $F(y)$ decays like $e^{-2\pi y/\sqrt N}$, so the last integral converges for every complex $s$ and is holomorphic in $s$. This is the extension. Replacing $s$ by $2-s$ exchanges the two powers of $y$, and since $\varepsilon^2=1$ this multiplies the integral by $\varepsilon$.

Step 4. The function $1/\Gamma(s)$ is holomorphic on $\CC$, so $L(E,s)=(2\pi/\sqrt N)^s\Lambda(E,s)/\Gamma(s)$ is holomorphic as well.
::::
:::: example
For conductor 11 the sign is $1$, and [[eq-lf-integral]] at $s=1$ gives $\Lambda(E,1)=2\int_1^\infty F(y)\,\dd y=\dfrac{\sqrt{11}}{\pi}\displaystyle\sum_n\frac{a_n}ne^{-2\pi n/\sqrt{11}}$. Hence $L(E,1)=2\sum_n\frac{a_n}ne^{-2\pi n/\sqrt{11}}=0.25384$. Ten terms suffice for five digits.
::::
:::: used
Used to define the analytic rank in [[d-tc-ran]] and to fix its parity in [[p-lf-parity]].
::::
:::::

The line $\Re s=1$ is the axis of symmetry. We call $s=1$ the center, and we never shift the variable to move it to $1/2$. All zeros of $\Lambda(E,s)$ lie in the strip $\tfrac12\le\Re s\le\tfrac32$, by [[p-lf-converge]] and the symmetry. The Riemann hypothesis for $L(E,s)$ says that they all lie on the line $\Re s=1$. It is one of the
theorems of December 2026 [@openai-elliptic-rh, Theorem 1.1, p. 1], and it has its own chapter in Part III.

## The sign decides the parity {#lf-sign}

The functional equation says something about the point $s=1$ itself, where the two sides meet.

:::: definition {#d-lf-sign title="Sign and order of vanishing"}
The number $\varepsilon$ in [[eq-lf-fe]] is the sign of $E$, also called the root number. The order of vanishing of $L(E,s)$ at $s=1$, written $\ord_{s=1}L(E,s)$, is the exponent $k\ge0$ of the first nonzero term $c_k(s-1)^k$ in the Taylor expansion at $s=1$.
::::

:::: proposition {#p-lf-parity title="The order at the center is even for sign $1$ and odd for sign $-1$"}
We have $(-1)^{\ord_{s=1}L(E,s)}=\varepsilon$.
::::

::: proof
The factor $(\sqrt N/2\pi)^s\Gamma(s)$ is finite and nonzero at $s=1$, so $\Lambda(E,s)$ and $L(E,s)$ have the same order $k$ there. Put $g(t)=\Lambda(E,1+t)$. The functional equation reads $g(t)=\varepsilon g(-t)$. Comparing the leading terms $ct^k$ and $\varepsilon c(-t)^k$ with $c\ne0$ gives $1=\varepsilon(-1)^k$.
:::

If the sign is $-1$, then $L(E,1)=0$ without any computation. If the conjecture is true, such a curve has a rational point of infinite order. For conductor 37 the sign is $-1$, and the point is $(0,0)$.

The four reference curves show orders 0, 1, 2, and 3. The following values were computed for this page from [[eq-lf-integral]].

| conductor | sign | order at $s=1$ | first nonzero Taylor coefficient |
| ---: | ---: | ---: | ---: |
| 11 | $1$ | 0 | 0.253842 |
| 37 | $-1$ | 1 | 0.306000 |
| 389 | $1$ | 2 | 0.759317 |
| 5077 | $-1$ | 3 | 1.731850 |

A caution about the third column. A computer can show that $L(E,1)$ is within $10^{-20}$ of zero. It cannot show by approximation alone that the value is zero. For conductors 37 and 389 the sign and one nonzero derivative do the rest, once $L(E,1)=0$ is known exactly for 389, and that follows because $L(E,1)$ divided by the real period is a rational number with a bounded
denominator. For conductor 5077 the vanishing of the first derivative was first proved through the Gross-Zagier formula of chapter 06 [@bgz1985].

:::: figure {#f-lf-near-one viz="bsd-l-near-one" height="420"}
The flatter the L-function is at $s=1$, the more independent points the curve has.

```vizspec
Purpose: let the reader see orders of vanishing 0, 1, 2, and 3.
Scene: main panel, the graph of L(E,s) for real s in [0.2, 1.8] in blue, with the violet line s = 1. A round lens around s = 1 enlarges the curve and overlays the leading
  monomial c_r (s-1)^r in gold, labeled with the exponent r. A small second plot shows Lambda(E,s) with its symmetry or antisymmetry about s = 1.
Math: with c = 2 pi / sqrt(N), Lambda(E,s) = sum over n of a_n [ (c n)^(-s) Gamma(s, c n) + eps (c n)^(s-2) Gamma(2-s, c n) ], and
  L(E,s) = Lambda(E,s) c^s / Gamma(s).
Controls: conductor 11, 37, 389, or 5077. Zoom from 1 to 100.
Motion: while the lens zooms, the curve and the monomial merge. Changing the curve morphs one graph into the next.
Colors: blue L-function, violet center, gold leading monomial.
Default state: conductor 389, zoom 10.
Data: a_n from point counts, truncated at n about 6 sqrt(N) or later.
Checks: signs +, -, +, -. Leading coefficients 0.253842, 0.306000, 0.759317, 1.731850.
Reader takeaway: order 0 crosses the center line at a height, order 1 crosses zero, order 2 touches it, order 3 crosses it flat.
```
::::

::: aside
Two versions of $L(E,s)$ are in use. The official problem description omits the factors at primes dividing $2\Delta$ [@wiles-clay, p. 2]. Those factors are finite and nonzero at $s=1$, so the order of vanishing is the same for both. The first nonzero coefficient is not the same. This page uses the complete product.
:::

::: recap
The L-function $L(E,s)$ is a product of one factor for each prime, and it converges for $\Re s>3/2$. At $s=1$ the reciprocal factor is $\#E(\FF_p)/p$, which suggests that many points make the function small, but the product does not converge there. Modularity folds an integral at height 1 and gives a function on all of $\CC$ with
$\Lambda(E,s)=\varepsilon\Lambda(E,2-s)$, and the sign fixes the parity of the order at the center. Both sides of the conjecture are now defined: the rank from chapter [[rational-points]] and the order of vanishing from this chapter. Chapter [[the-conjecture]] puts an equals sign between them.
:::
