---
id: one-side-enough
title: An upper bound suffices
part: 1
summary: Replace the staircase of primes by a smoother sum and prove that an upper bound on its error, with no lower bound, already excludes zeros of zeta.
needs: [zeta-and-zeros]
---

::: plain
To show that the error in counting primes is small, it seems that we must stop it from being too large and also from being too negative. In fact stopping it from being too large is enough. A forbidden zero would make the error swing both ways without end, so if it never swings far up, the zero is not there. The proof only ever bounds the error from above.
:::

The method of this proof compares the size of a number with its divisibility, and that method gives inequalities in one direction only. If the hypothesis needed a bound on both sides, the method could not reach it. This chapter shows that it does not. We first smooth the staircase, then write the error as a sum over zeros, and then prove Landau's lemma, a short argument about functions of one sign. The ramp count, Landau's lemma, and the one-sided theorem are proved in full. The formula over zeros is sketched.

## Replace the staircase with ramps {#ose-ramp}

The staircase $\psi(x)$ jumps at each prime power, and its formula over zeros converges badly near the jumps. We replace each jump by a ramp. In $\psi$ a prime power $n$ contributes $\Lambda(n)$ as soon as $x \ge n$. In the new count it contributes $\Lambda(n)(x/n - 1)$, which is 0 at $x = n$ and grows from there. We write $(u)_+ = \max(u, 0)$ for such a *ramp*.

The choice is not only for comfort. When we differentiate theta functions in Part III, the primes will divide the result with exactly these ramps as exponents.

::::: card {#d-rh2-ramp-count kind="definition" title="The ramp count $S(x)$ is an average of $\psi$, and $G(x)$ is its error"}
:::: statement
For $x \ge 1$ let
$$
S(x) = \sum_{n \le x}\Lambda(n)\Bigl(\frac xn - 1\Bigr), \qquad G(x) = S(x) - x\log x + (1 + \gamma_E)\,x,
$$ {#eq-rh2-ramp}
where $\gamma_E = 0.5772\ldots$ is Euler's constant. The function $S$ is continuous, and
$$
S(x) = x\int_1^x \frac{\psi(u)}{u^2}\,\dd u.
$$ {#eq-rh2-ramp-average}
::::
:::: plain
Instead of a step, every prime power now starts a ramp. The total is a running average of the old staircase, so it is smoother and carries the same information.
::::
:::: why
This error is the one we can bound. Its formula over zeros converges absolutely, and the numbers built in Part III see primes through ramps and not through steps.
::::
:::: idea
The ramp of $n$ is what you get by integrating the step of $n$ against $x/u^2$ from $n$ to $x$. The terms subtracted in $G$ are the contribution of the pole of $\zeta$ at $s = 1$.
::::
:::: proof
For $n \le x$ we have $x\int_n^x u^{-2}\,\dd u = x\bigl(\tfrac1n - \tfrac1x\bigr) = \tfrac xn - 1$. Multiply by $\Lambda(n)$ and sum over $n \le x$. Exchanging the finite sum with the integral gives $x\int_1^x u^{-2}\sum_{n \le u}\Lambda(n)\,\dd u$, which is [[eq-rh2-ramp-average]]. An integral of a bounded function is continuous in its upper limit, so $S$ is continuous. The proof of [[t-rh2-one-sided-zeta]] shows that the terms subtracted in $G$ are the right ones, because they remove the pole at $s = 1$ exactly.
::::
:::: example
At $x = 10$ the prime powers 2, 3, 4, 5, 7, 8, and 9 have ramps $4$, $2.333$, $1.5$, $1$, $0.4286$, $0.25$, and $0.1111$. Weighted by $\Lambda$, they add up to $S(10) = 9.1145$. Then $G(10) = 9.1145 - 23.0259 + 15.7722 = 1.861$.
::::
:::: used
In [[t-rh2-explicit]] and [[t-rh2-one-sided-zeta]]. Dividing $G(x)$ by $x$ gives the normalization of the prime error in [[d-rh2-remainder]].
::::
:::::

Since $\psi(x) - x$ has size about $\sqrt x$ and $S$ is $x$ times an average of $\psi(u)/u^2$, we expect $G(x)$ to have size about $\sqrt x$ as well, with a smaller constant because averaging damps fast waves.

## The error as a sum over zeros {#ose-explicit}

The next formula is the counterpart of [[eq-rh2-von-mangoldt]] for ramps. The factor $1/\rho$ is replaced by $1/(\rho(\rho-1))$. The heights of the zeros grow, and the number of zeros up to height $T$ is about $\tfrac{T}{2\pi}\log T$, so the sum of $1/\lvert\rho\rvert^2$ converges while the sum of $1/\lvert\rho\rvert$ does not. That is the gain from smoothing.

::::: card {#t-rh2-explicit kind="theorem" title="The ramp error is a constant minus one wave for each zero" source="rubinstein-2026"}
:::: statement
As $x \to \infty$,
$$
G(x) = \log 2\pi - \sum_\rho \frac{x^\rho}{\rho(\rho-1)} + O(x^{-2}),
$$ {#eq-rh2-explicit}
where the sum is over the nontrivial zeros of $\zeta$, repeated according to their order, and converges absolutely.
::::
:::: plain
Take away the smooth part and the constant $\log 2\pi = 1.838$, and what remains is a chorus of waves, one for each zero of zeta.
::::
:::: why
It shows what an off-line zero would do to $G$, and it gives a sharp numerical prediction to test. The proof itself does not use the formula. The logical step from a bound on $G$ to zeros is [[t-rh2-one-sided-zeta]].
::::
:::: idea
Write $S(x)$ as a contour integral of $-\zeta'/\zeta$ against $x^s/(s(s-1))$ and move the contour to the left. Each pole that it crosses leaves one term.
::::
:::: sketch {source="davenport" loc="§17"}
For $c > 1$ and $y > 0$, closing the contour gives $\frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}\frac{y^s}{s(s-1)}\,\dd s = (y - 1)_+$. Put $y = x/n$, multiply by $\Lambda(n)$, and sum to get
$$
S(x) = \frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}\Bigl(-\frac{\zeta'(s)}{\zeta(s)}\Bigr)\frac{x^s}{s(s-1)}\,\dd s.
$$
Now move the line of integration far to the left. At $s = 1$ there is a double pole with residue $x\log x - (1 + \gamma_E)x$, which is the part subtracted in $G$. At $s = 0$ we have $\zeta'(0)/\zeta(0) = \log 2\pi$, and the residue is $\log 2\pi$. At a zero $\rho$ the residue of $-\zeta'/\zeta$ is $-1$ for each unit of order, which gives $-x^\rho/(\rho(\rho-1))$. The trivial zeros $-2k$ give $-x^{-2k}/(2k(2k+1))$, and their sum is $O(x^{-2})$. The integrals along horizontal segments at well chosen heights tend to 0, as in the classical case.
::::
:::: example
At $x = 10{,}000$ the count gives $G = 1.749$, which is close to $\log 2\pi = 1.838$. The waves contribute $-0.089$ in total, although the envelope of the first pair alone is $2 \cdot 100/200.0 = 1.00$. They largely cancel at this $x$.
::::
:::: used
As the picture behind [[ose-landau]], and for the numbers in [[ose-numbers]].
::::
:::::

On the hypothesis every wave has $\lvert x^\rho\rvert = \sqrt x$, so the whole sum is at most $\sqrt x\sum_\rho 1/\lvert\rho(\rho-1)\rvert$. For $\rho = \tfrac12 + i\gamma$ the product $\rho(1-\rho) = \tfrac14 + \gamma^2$ is positive, and the sum has a closed form [@rubinstein-2026],
$$
\sum_\rho \frac1{\rho(1-\rho)} = 2 + \gamma_E - \log 4\pi = 0.0461\ldots
$$ {#eq-rh2-funnel}
So if the hypothesis holds, $G(x)$ stays within $0.0462\sqrt x$ of $\log 2\pi$, up to the small last term.

:::: figure {#f-rh2-ramp-error viz="rh2-ramp-error" height="440"}
Ramps smooth the staircase, and on the hypothesis their error never leaves a funnel of half-width $0.0462\sqrt x$ around $\log 2\pi$, up to a term that vanishes.

```vizspec
Purpose: show the ramp count S(x) and the size of its error G(x) against the funnel that the hypothesis allows.
Scene: upper panel, for x in [1, 40], gold ramps Lambda(n) (x/n - 1)_+ fanning out from the axis at each prime
  power n, and their sum S(x) as a brighter gold curve. Lower panel, x from 10 to 2,000,000 on a log scale:
  G(x) in red, the level log(2 pi) = 1.838 as a thin muted line, and a violet funnel with edges
  log(2 pi) +- 0.0462 sqrt(x). The vertical scale follows the current x.
Controls: drag x along the lower axis. The readout gives x, G(x), and the half-width of the funnel. A toggle
  switches the upper panel between jumps (the terms of psi) and ramps (the terms of S).
Motion: toggling bends every jump into a ramp.
Reader takeaway: G wanders up and down inside the funnel and never touches its edges.
Data: a sieve to 2,000,000 with cumulative sums of Lambda(n) and Lambda(n)/n, so that S(x) = x A(x) - psi(x).
  Check G(10^4) = 1.749, G(10^5) = 3.671, G(10^6) = 11.040, G(2 * 10^6) = -12.268.
```
::::

## Why one side is enough {#ose-landau}

Suppose there were a zero with real part $\beta > \tfrac12$. Its wave in [[eq-rh2-explicit]] has height about $x^\beta$ and changes sign forever. It is tempting to say that $G$ must then exceed $x^\alpha$ for some large $x$ whenever $\alpha < \beta$. The trouble is that infinitely many other waves are present, and they might conspire to fill in the crests while leaving the troughs. Landau's lemma says that no such conspiracy exists.

The lemma concerns a transform. For a function $H$ on $[1, \infty)$ consider $\Phi(s) = \int_1^\infty H(x)\,x^{-s-1}\,\dd x$. If it converges absolutely at a point $\sigma_0$, it does so at every $s$ with $\Re s \ge \sigma_0$. So there is a boundary $\sigma_c$, the *abscissa of convergence*, with convergence to its right and none to its left. The function $\Phi$ is analytic for $\Re s > \sigma_c$, and it may extend further. The geometric series was an example of a function that outlives its sum.

For a general $H$ the integral can stop converging for no visible reason. The function $\Phi$ may be analytic all along the line $\Re s = \sigma_c$. For a function of one sign this cannot happen.

::::: card {#t-rh2-landau kind="lemma" title="The transform of an eventually nonnegative function is singular at the real point of its abscissa" source="landau1905"}
:::: statement
Let $H$ be a real function on $[1, \infty)$, bounded and measurable on bounded intervals, with $H(x) \ge 0$ for all large $x$. Let $\sigma_c$ be the abscissa of convergence of
$$
\Phi(s) = \int_1^\infty H(x)\,x^{-s-1}\,\dd x,
$$ {#eq-rh2-transform}
and suppose that $\sigma_c$ is finite. Then $\Phi$ has no analytic continuation to a neighborhood of the real point $s = \sigma_c$. If $\Phi$ continues to a function with a simple pole at $\sigma_c$, its residue there is positive.
::::
:::: plain
When everything being added is positive, the first obstacle you meet coming from the right is on the real axis. If the real axis is clear, there is no obstacle at all.
::::
:::: why
This is the reason that an upper bound suffices. The zeros we want to exclude are off the real axis. The lemma lets us exclude them by looking only at real points, where we have control.
::::
:::: idea
A power series in $c - s$ with nonnegative coefficients converges as far as the function is analytic. If the function were analytic at $\sigma_c$, its Taylor series about a point $c$ to the right would converge a little beyond $\sigma_c$. Since all terms are nonnegative, the series can be summed back into the integral, which would then converge to the left of $\sigma_c$.
::::
:::: proof
Changing $H$ on a bounded interval $[1, X]$ changes $\Phi$ by a function that is analytic everywhere, so we may assume $H \ge 0$ on all of $[1, \infty)$.

Suppose that $\Phi$ is analytic in a neighborhood of $\sigma_c$. Let $c = \sigma_c + 1$. The closed disc of radius 1 about $c$ lies in the half-plane $\Re s > \sigma_c$ except for the one point $\sigma_c$, and $\Phi$ is analytic there too. By compactness $\Phi$ is analytic on a slightly larger disc of radius $1 + \delta$ about $c$, so its Taylor series about $c$ converges at the real point $s = \sigma_c - \delta/2$. Differentiating [[eq-rh2-transform]] under the integral at $c$, where convergence is absolute, gives
$$
\Phi^{(k)}(c) = (-1)^k\int_1^\infty H(x)(\log x)^k\,x^{-c-1}\,\dd x.
$$
The Taylor series at $s$ is therefore
$$
\sum_{k \ge 0}\frac{(c - s)^k}{k!}\int_1^\infty H(x)(\log x)^k\,x^{-c-1}\,\dd x.
$$
Every term is nonnegative because $c - s > 0$. Sum and integral may then be exchanged, and $\sum_k ((c-s)\log x)^k/k! = x^{c-s}$. The result is $\int_1^\infty H(x)\,x^{-s-1}\,\dd x < \infty$ at a point $s < \sigma_c$. This contradicts the definition of $\sigma_c$, so $\Phi$ is not analytic at $\sigma_c$.

For the last claim, $\Phi(\sigma) \ge 0$ for real $\sigma > \sigma_c$ after our change of $H$. If $\Phi(s) = r/(s - \sigma_c) + (\text{analytic})$, then letting $\sigma$ decrease to $\sigma_c$ shows $r \ge 0$, and $r = 0$ would make $\Phi$ analytic at $\sigma_c$. So $r > 0$, and undoing the change of $H$ does not affect the residue.
::::
:::: example
For $H(x) = x^\alpha$ the transform is $1/(s - \alpha)$, with $\sigma_c = \alpha$ and a pole of residue 1 at the real point. For $H(x) = \cos(\gamma\log x)$ the transform is $s/(s^2 + \gamma^2)$, with $\sigma_c = 0$ and poles at $\pm i\gamma$ but none at 0. The cosine changes sign, so the lemma does not apply. Adding 1 makes it nonnegative, and the pole at the real point duly appears, since the transform of $1$ is $1/s$.
::::
:::: lean {decl="IsPolar.landau" file="src/Lib/Analytic/Landau.lean"}
The Lean version is stated for functions $E(v)$ of $v = \log x$ whose transform has only simple poles, which is the form that the final criterion needs.
::::
:::: used
In [[t-rh2-one-sided-zeta]] below and in the criterion [[t-rh2-criterion]].
::::
:::::

To use the lemma we need the transform of $G$ and a look at the real axis.

::::: card {#t-rh2-one-sided-zeta kind="theorem" title="If $G(x) \le x^\alpha$ for all large $x$, then $\zeta$ has no zero to the right of $\alpha$" source="montgomeryvaughan"}
:::: statement
Let $\tfrac12 \le \alpha < 1$. Suppose that $G(x) \le x^\alpha$ for all large $x$. Then $\zeta(s) \ne 0$ for $\Re s > \alpha$. In particular, if for every $\varepsilon > 0$ we have $G(x) \le x^{1/2+\varepsilon}$ for all large $x$, then the Riemann Hypothesis holds.
::::
:::: plain
If the error in the ramp count never rises above a certain power of $x$, then no zero lies to the right of that power. Nothing needs to be known about how low the error falls.
::::
:::: why
It turns the hypothesis into one inequality in one direction. That is the kind of statement that a comparison of size with divisibility can prove.
::::
:::: idea
The gap $x^\alpha - G(x)$ is eventually nonnegative, so the first singularity of its transform is on the real axis. Zeta has no real zeros between 0 and 1, so there is no singularity to the right of $\alpha$ at all, on the axis or off it.
::::
:::: proof
*The transform of $G$.* For $\Re s > 1$ and each $n$,
$$
\int_n^\infty\Bigl(\frac xn - 1\Bigr)x^{-s-1}\,\dd x = \frac{n^{-s}}{s-1} - \frac{n^{-s}}{s} = \frac{n^{-s}}{s(s-1)}.
$$
Multiply by $\Lambda(n)$ and sum, and subtract the transforms of $x\log x$ and $x$, which are $1/(s-1)^2$ and $1/(s-1)$. The result is
$$
F(s) = \int_1^\infty G(x)\,x^{-s-1}\,\dd x = -\frac{\zeta'(s)}{\zeta(s)}\cdot\frac1{s(s-1)} - \frac1{(s-1)^2} + \frac{1 + \gamma_E}{s-1}.
$$ {#eq-rh2-F}
Since $-\zeta'/\zeta(s) = \tfrac1{s-1} - \gamma_E + \cdots$ and $\tfrac1{s(s-1)} = \tfrac1{s-1} - 1 + \cdots$ near $s = 1$, the poles at $s = 1$ cancel, and $F$ is analytic there. For $\Re s > 0$ the only singularities of $F$ are simple poles at the zeros of $\zeta$. This follows from [[t-rh2-log-derivative]].

*The real axis.* For $0 < \sigma < 1$ grouping terms in pairs gives
$$
\bigl(1 - 2^{1-\sigma}\bigr)\zeta(\sigma) = 1 - \frac1{2^\sigma} + \frac1{3^\sigma} - \frac1{4^\sigma} + \cdots > 0,
$$ {#eq-rh2-eta}
because the terms decrease in size. The first factor is not zero, so $\zeta(\sigma) \ne 0$. For $\sigma > 1$ the Euler product shows that $\zeta(\sigma) \ne 0$. So $F$ is analytic at every real point $\sigma > 0$.

*Landau's lemma.* Let $H(x) = x^\alpha - G(x)$. It is nonnegative for large $x$ by assumption, and its transform is
$$
\Phi(s) = \frac1{s - \alpha} - F(s).
$$
This is analytic at every real point $\sigma > \alpha$. If the abscissa $\sigma_c$ of $\Phi$ were larger than $\alpha$, then [[t-rh2-landau]] would give a singularity at the real point $\sigma_c > \alpha$, and there is none. So $\sigma_c \le \alpha$. The integral converges for $\Re s > \alpha$, and $\Phi$ and $F$ are analytic there. Every zero of $\zeta$ is a pole of $F$, so $\zeta$ has no zero with $\Re s > \alpha$.

*The hypothesis.* If the bound holds with $\alpha = \tfrac12 + \varepsilon$ for every small $\varepsilon > 0$, then there are no zeros with $\Re s > \tfrac12$. By the functional equation [[eq-rh2-functional]] there are none with $0 < \Re s < \tfrac12$ either.
::::
:::: example
How large would $x$ have to be before one wave breaks the ceiling? Take a hypothetical zero at $0.8 + 20i$. Its wave in $G$ has amplitude $2x^{0.8}/\lvert\rho(\rho-1)\rvert$, and $\lvert\rho(\rho-1)\rvert$ is about 400. It overtakes the ceiling $x^{0.6}$ when $x^{0.2} > 200$, which means $x > 3.2 \cdot 10^{11}$. The theorem speaks about all large $x$, and the example shows why it must.
::::
:::: used
Its version for characters is [[t-rh2-criterion]], where real zeros cannot be ruled out in advance and the sign of a residue takes their place.
::::
:::::

:::: figure {#f-rh2-offline-push viz="rh2-offline-push" height="460"}
A zero to the right of $\alpha$ makes waves that rise faster than $x^\alpha$, so an upper bound on the error alone forbids it.

```vizspec
Purpose: show that a zero with real part beta > alpha creates a wave that breaks through the ceiling x^alpha.
Scene: left third, the strip 0 < Re s < 1 with heights from -40 to 40, the critical line in violet, and a
  hypothetical zero rho = beta + i gamma in red with its three mirror images 1 - rho, conj(rho), and
  1 - conj(rho) as fainter red dots. A blue vertical line marks Re s = alpha. Right two thirds, a log axis for x
  from 10 to 10^16 and a signed log-like vertical scale. The wave
  w(x) = -2 Re(x^rho / (rho (rho - 1))) in red and the ceiling x^alpha in blue.
Controls: drag the red zero anywhere with 1/2 <= beta < 1 and 5 <= gamma <= 40 (default 0.8 + 20i). A slider
  sets alpha from 0.5 to 0.9 (default 0.6).
Motion: where the wave first breaks the ceiling the crossing glows, and its x is marked. If beta <= alpha no
  crossing appears.
Reader takeaway: the wave always wins in the end when beta > alpha, and it crosses the ceiling from below.
Data: formulas only. Check that for rho = 0.8 + 20i and alpha = 0.6 the envelope meets the ceiling near
  x = 3.2 * 10^11. The page says that a single wave is an illustration and that Landau's lemma handles all of them.
```
::::

::: warning
The theorem needs the bound for all large $x$ and for a fixed $\alpha$. An upper bound that holds up to some finite $x$ proves nothing about zeros, since a zero with real part barely above $\alpha$ may stay hidden until much later.
:::

For $\zeta$ alone the argument works equally well with a lower bound, since its only input about the real axis is that there are no real zeros. For Dirichlet characters, which the proof cannot avoid, real zeros are not known to be absent. There the direction matters, and the upper bound is the right one. [[landau-windows]] explains why.

## What the numbers look like {#ose-numbers}

Here are values of $G$ beside the half-width of the funnel in [[eq-rh2-funnel]].

| $x$ | $G(x)$ | $G(x) - \log 2\pi$ | $0.0462\sqrt x$ |
| ---: | ---: | ---: | ---: |
| 10,000 | 1.749 | -0.089 | 4.620 |
| 100,000 | 3.671 | 1.834 | 14.610 |
| 1,000,000 | 11.040 | 9.203 | 46.200 |
| 2,000,000 | -12.268 | -14.106 | 65.337 |

Two things stand out. The error is tiny. At $x = 10^6$ the sum $S(x)$ is $12{,}238{,}306$, and the smooth prediction misses it by 11. And the funnel is not close to being touched, because the waves would all have to peak together to reach its edge.

The table is evidence and not proof. What we take from this chapter is the shape of the target. We need a bound for a prime error, from above, for all large $x$, with exponent $\tfrac12 + \varepsilon$. Everything in Part III is directed at one inequality of this shape.

::: recap
- $S(x) = \sum_{n \le x}\Lambda(n)(x/n - 1)$ counts primes with ramps, and $G(x)$ is its error.
- $G(x)$ is $\log 2\pi$ minus one wave $x^\rho/(\rho(\rho-1))$ for each zero, up to $O(x^{-2})$.
- Landau's lemma says that the transform of an eventually nonnegative function meets its first singularity on the real axis.
- If $G(x) \le x^{1/2+\varepsilon}$ for all large $x$ and every $\varepsilon > 0$, the Riemann Hypothesis follows. No lower bound is needed.
- [[stepanov-blueprint]] looks at a setting where such a one-sided bound comes from counting zeros of a function, and [[landau-windows]] adapts this chapter to the prime error that Part III controls.
:::
