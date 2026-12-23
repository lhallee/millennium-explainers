---
id: zeta-and-zeros
title: The function that hears the primes
part: 1
summary: Define zeta from the primes, extend it past the line where its series stops, and read each of its zeros as a wave in the count of primes.
needs: [prime-count-error]
---

::: plain
There is a single function, zeta, that is built out of all the primes at once. It extends to the whole plane of complex numbers, and it vanishes at certain points there. Each of those points adds one wave to the count of primes, and how far right the point lies decides how fast the wave grows. The Riemann Hypothesis says that all the interesting points lie on one vertical line, so that no wave grows faster than the others.
:::

The proof ends by excluding zeros of $\zeta$, so we need to know what a zero is and how a prime sum can feel it. Three facts carry the chapter. Zeta is a product over primes, it extends past the region where that product makes sense, and its zeros become poles once we take a logarithmic derivative. The first and third are proved here in full. The extension is sketched with its source. The hypothesis itself is stated in the last card, and the rest of the page proves it.

## One product, all primes {#zaz-euler}

Throughout, $s = \sigma + it$ is a complex number with real part $\sigma$ and imaginary part $t$. Recall that $n^{-s} = e^{-s\log n}$ has absolute value $n^{-\sigma}$, because $e^{-it\log n}$ lies on the unit circle. The size of $n^{-s}$ depends on $\sigma$ alone, and $t$ only turns it.

For $\sigma > 1$ define
$$
\zeta(s) = \sum_{n=1}^\infty \frac1{n^s}.
$$ {#eq-rh2-zeta}
The sum converges absolutely, since $\sum n^{-\sigma}$ does. It treats all integers alike and seems to know nothing about primes. Euler saw that it factors.

::::: card {#t-rh2-euler kind="theorem" title="Zeta is a product with one factor for each prime" source="euler1737"}
:::: statement
For $\Re s > 1$,
$$
\zeta(s) = \prod_p \frac1{1 - p^{-s}},
$$ {#eq-rh2-euler}
where the product runs over all primes and converges to a nonzero number.
::::
:::: plain
Adding over all whole numbers gives the same answer as multiplying over all primes, because every whole number is built from primes in exactly one way.
::::
:::: why
This is the only place where the primes enter $\zeta$. It also shows that $\zeta$ has no zeros with $\Re s > 1$, so any zero must lie where the product no longer converges.
::::
:::: idea
Each factor is a geometric series $1 + p^{-s} + p^{-2s} + \cdots$. Multiplying the series for several primes and expanding picks one power of each prime, which is one integer, and unique factorization says that each integer appears once.
::::
:::: proof
Fix $P$ and multiply the factors for $p \le P$. Finitely many absolutely convergent series may be multiplied term by term, so
$$
\prod_{p \le P}\frac1{1 - p^{-s}} = \sum_{n \in A_P}\frac1{n^s},
$$
where $A_P$ is the set of integers whose prime factors are all at most $P$. Each such integer occurs exactly once by unique factorization. Every $n \le P$ is in $A_P$, so the difference from $\zeta(s)$ is at most $\sum_{n > P}n^{-\sigma}$, which tends to 0 as $P \to \infty$.

The limit is not zero. For $\sigma > 1$ we have $\lvert 1 - p^{-s}\rvert \le 1 + p^{-\sigma} \le e^{p^{-\sigma}}$. Every partial product therefore has absolute value at least $\exp\bigl(-\sum_p p^{-\sigma}\bigr)$, which is a positive number that does not depend on $P$.
::::
:::: example
At $s = 2$ the sum is $\pi^2/6 = 1.6449\ldots$. The product over the primes 2, 3, 5, 7, and 11 is already $1.6083$, while the first ten terms of the sum give $1.5498$.
::::
:::: used
The logarithm of [[eq-rh2-euler]] gives the link between $\zeta$ and $\Lambda$ in [[t-rh2-log-derivative]].
::::
:::::

## Past the line where the series stops {#zaz-continue}

The zeros that matter lie to the left of $\Re s = 1$, where the series [[eq-rh2-zeta]] diverges. We need the function there, and there is only one reasonable candidate. An *analytic continuation* of $\zeta$ is a complex differentiable function on a larger connected region that agrees with $\zeta$ where the series converges. If one exists it is unique, because two analytic functions that agree on a disc agree everywhere on a connected region.

A model is the geometric series. The sum $1 + z + z^2 + \cdots$ only converges for $\lvert z\rvert < 1$, yet it equals $1/(1-z)$ there, and that formula makes sense at $z = -1$. The series stops, and the function does not.

For zeta the formula that survives comes from a *theta series*, a sum of Gaussians over the integers. The proof in Part III is built from the higher-dimensional relatives of this very object, so it is worth meeting it now. The Gamma function $\Gamma(s) = \int_0^\infty u^{s-1}e^{-u}\,\dd u$ appears because it is the integral that turns a Gaussian into a power.

::::: card {#t-rh2-continuation kind="theorem" title="Zeta extends to the whole plane with one pole at $s = 1$, and it is symmetric about the line $\Re s = \tfrac12$" source="riemann1859"}
:::: statement
The function $\zeta(s)$ has an analytic continuation to all $s \ne 1$, with a simple pole of residue 1 at $s = 1$. The completed function
$$
\Xi(s) = \pi^{-s/2}\,\Gamma(s/2)\,\zeta(s)
$$
satisfies the *functional equation*
$$
\Xi(s) = \Xi(1-s).
$$ {#eq-rh2-functional}
::::
:::: plain
The function lives far beyond the region where its series adds up, and it looks the same from both sides of a central vertical line. Whatever happens at a distance to the right of that line also happens at the same distance to the left.
::::
:::: why
The hypothesis is about a region the series cannot reach, so without the extension it could not even be stated. The symmetry saves half the work. To put all zeros on the line it is enough to exclude them on the right.
::::
:::: idea
The theta series $\sum_n e^{-\pi n^2u}$ has a symmetry of its own, $u \leftrightarrow 1/u$. Zeta is an integral of the theta series against a power of $u$, and the symmetry of the integrand becomes the symmetry $s \leftrightarrow 1 - s$.
::::
:::: sketch {source="titchmarsh" loc="§2.6"}
Put $\omega(u) = \sum_{n \ge 1}e^{-\pi n^2u}$. Substituting in the Gamma integral gives $\pi^{-s/2}\Gamma(s/2)\,n^{-s} = \int_0^\infty u^{s/2}e^{-\pi n^2u}\,\dd u/u$. Summing over $n$ gives $\Xi(s) = \int_0^\infty u^{s/2}\omega(u)\,\dd u/u$ for $\Re s > 1$. Poisson summation says that $1 + 2\omega(1/u) = \sqrt u\,\bigl(1 + 2\omega(u)\bigr)$. Use it to fold the part of the integral with $u < 1$ onto $u > 1$, and the result is
$$
\Xi(s) = \int_1^\infty \bigl(u^{s/2} + u^{(1-s)/2}\bigr)\,\omega(u)\,\frac{\dd u}u - \frac1s - \frac1{1-s}.
$$ {#eq-rh2-xi}
Since $\omega(u)$ decays exponentially, the integral converges for every $s$, and the right side does not change when $s$ becomes $1 - s$. The pole of $-1/s$ at $s = 0$ is absorbed by the pole of $\Gamma(s/2)$ there, so only the pole at $s = 1$ is left for $\zeta$.
::::
:::: example
The continuation gives finite values where the series diverges. For instance $\zeta(0) = -\tfrac12$, $\zeta(-1) = -\tfrac1{12}$, and $\zeta(\tfrac12) = -1.4604$ to four decimals. The value at $-1$ is not the sum $1 + 2 + 3 + \cdots$, which has no sum. It is the value of the function that the series defines elsewhere.
::::
:::: used
The symmetry reduces the hypothesis to the half-plane $\Re s > \tfrac12$ in [[t-rh2-statement]]. Theta series return in Part III as vectors in the lattice whose covolume is squeezed.
::::
:::::

## Zeros in the strip {#zaz-strip}

Where can $\zeta$ vanish? Not for $\Re s > 1$, by the Euler product. The Gamma function has no zeros and has poles at $0, -2, -4, \dots$. In [[eq-rh2-functional]] the poles of $\Gamma(s/2)$ at the negative even integers must be cancelled, so $\zeta(-2) = \zeta(-4) = \cdots = 0$. These are the *trivial zeros*, and they are the only zeros with $\Re s < 0$. On the line $\Re s = 1$ there are none, which is the content of [[t-rh2-pnt]], and by symmetry there are none on $\Re s = 0$.

Everything else lies in the *critical strip* $0 < \Re s < 1$. A zero there is called *nontrivial* and written $\rho = \beta + i\gamma$. Zeros come in sets. If $\rho$ is a zero, so is its complex conjugate, because $\zeta$ is real on the real axis, and so are the reflections $1 - \rho$ and $1 - \bar\rho$. The line $\Re s = \tfrac12$ in the middle is the *critical line*. A zero on it is its own mirror image, and one off it would bring three companions.

The first three zeros above the real axis are at $\tfrac12 + 14.1347i$, $\tfrac12 + 21.0220i$, and $\tfrac12 + 25.0109i$. Computers have checked that every zero with height up to $3 \cdot 10^{12}$ lies on the line [@platt2021-3e12].

:::: figure {#f-rh2-zeta-helix viz="rh2-zeta-helix" height="480"}
On the critical line the curve of zeta threads its own axis again and again, and each crossing is a zero.

```vizspec
Purpose: show zeros of zeta on the critical line as points where a space curve meets its axis.
Scene: a 3D scene in the fixed camera of the brief. The long axis is t from 0 to 60, drawn muted. The curve
  (t, Re zeta(sigma + it), Im zeta(sigma + it)) is a teal ribbon wound around it, with depth shown by
  opacity. Beads in bright teal mark the points where the curve meets the axis, which happens only at
  sigma = 1/2. An inset at the top right shows the current value zeta(sigma + it) as a point in the complex
  plane with a short trail and a cross at 0.
Controls: slider sigma from 0.2 to 1.2 (default 0.5, the tick at 1/2 in violet). Drag along the axis to move
  the current t. Dragging empty stage orbits the camera within 25 degrees.
Motion: as sigma leaves 1/2 the ribbon relaxes away from the axis and the beads fade. They return at 1/2.
Reader takeaway: on the line the curve passes exactly through its axis many times, and off the line it misses.
Data: zeta by the kit's evaluator on a grid of t. The first zeros are at t = 14.1347, 21.0220, 25.0109.
```
::::

A sum over primes cannot see a zero directly. What it can see is a pole, since a pole is where a sum blows up. The logarithmic derivative turns the first into the second. For a function $f$, the *logarithmic derivative* is $f'/f$, which is the derivative of $\log f$ wherever a logarithm exists. The *residue* of a function with a simple pole at $s_0$ is the coefficient $r$ in its leading term $r/(s - s_0)$.

::::: card {#t-rh2-log-derivative kind="theorem" title="The sum of $\Lambda(n)n^{-s}$ is $-\zeta'/\zeta$, and every zero of $\zeta$ is a pole of it"}
:::: statement
For $\Re s > 1$,
$$
-\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}.
$$ {#eq-rh2-log-derivative}
The left side extends to a meromorphic function on the plane. At a zero of $\zeta$ of order $n_\rho$ it has a simple pole with residue $-n_\rho$. At $s = 1$ it has a simple pole with residue $1$. It has no other poles.
::::
:::: plain
Divide the slope of zeta by its value and you get a function whose coefficients are the weights of the primes. It is infinite exactly where zeta is zero, and also at the point 1, where zeta itself is infinite.
::::
:::: why
This is the hinge between primes and zeros. Bounds on sums of $\Lambda(n)$ say where the right side can be extended without meeting a pole, and that says where $\zeta$ has no zero. The final step of the proof has this form.
::::
:::: idea
The logarithm of a product is a sum, so the Euler product becomes a sum over primes. Near a zero of order $n_\rho$ the function behaves like $(s - \rho)^{n_\rho}$, and the logarithmic derivative of that is $n_\rho/(s - \rho)$.
::::
:::: proof
For $\Re s > 1$ the sum of the logarithms of the factors in [[eq-rh2-euler]] converges absolutely and uniformly on compact sets, so we may differentiate it term by term. One factor gives
$$
-\frac{\dd}{\dd s}\bigl(-\log(1 - p^{-s})\bigr) = \frac{(\log p)\,p^{-s}}{1 - p^{-s}} = \sum_{k \ge 1}\frac{\log p}{p^{ks}}.
$$
The sum over $p$ is a sum over prime powers $p^k$ with weight $\log p$, which is [[eq-rh2-log-derivative]].

Now let $s_0$ be any point and write $\zeta(s) = (s - s_0)^k h(s)$ with $h$ analytic and nonzero near $s_0$. The integer $k$ is the order of a zero if it is positive, minus the order of a pole if it is negative, and 0 otherwise. The product rule gives
$$
\frac{\zeta'(s)}{\zeta(s)} = \frac{k}{s - s_0} + \frac{h'(s)}{h(s)},
$$
and the last term is analytic near $s_0$. So $-\zeta'/\zeta$ has a simple pole with residue $-k$ if $k \ne 0$ and is analytic otherwise. At a zero $k = n_\rho$. At $s = 1$, where [[t-rh2-continuation]] gives a simple pole, $k = -1$.
::::
:::: example
Take $s = 2$. The terms $\Lambda(2)/4$, $\Lambda(3)/9$, $\Lambda(4)/16$, and $\Lambda(5)/25$ are $0.1733$, $0.1221$, $0.0433$, and $0.0644$. All terms are nonnegative. This sign is a small fact with large consequences, because Landau's lemma in the next chapter is about functions of one sign.
::::
:::: used
In the explicit formula [[t-rh2-explicit]], and in [[t-rh2-one-sided-zeta]] and [[t-rh2-criterion]], where the absence of poles gives the absence of zeros.
::::
:::::

We can now state the theorem that the page proves.

::::: card {#t-rh2-statement kind="theorem" title="The Riemann Hypothesis: every nontrivial zero of $\zeta$ has real part $\tfrac12$" source="alpoge-note"}
:::: statement
If $\zeta(s) = 0$ and $s$ is not one of the trivial zeros $-2, -4, -6, \dots$, then
$$
\Re s = \tfrac12.
$$ {#eq-rh2-rh}
::::
:::: plain
All the interesting zeros of zeta are on one vertical line.
::::
:::: why
It is the goal. In the language of [[t-rh2-rh-error]] it says that the primes are counted with square-root accuracy.
::::
:::: idea
By the symmetry [[eq-rh2-functional]] it is enough to show that $\zeta(s) \ne 0$ for $\Re s > \tfrac12$. So we need to exclude waves that grow faster than $\sqrt x$, and one good upper bound on a prime sum does that.
::::
:::: sketch {source="grh-lean"}
Riemann stated the hypothesis in 1859 [@riemann1859]. The proof followed here was announced on 2026-11-20 [@alpoge-note], and this page follows its shorter Lean version [@grh-lean]. Parts I and II reduce the statement to the bound $R_{q_0}(x) \le x^{-1/2+\varepsilon}$ on a prime error, defined in [[d-rh2-remainder]]. Part III proves that bound.
::::
:::: lean {decl="riemannZeta_eq_zero_re" file="src/Main.lean"}
The proposition is `RiemannZetaZerosOnLine` in `src/Statements.lean`. It says that a zero of `riemannZeta` that is not of the form $-2(n+1)$ and is not the point $1$ has real part $1/2$. The point $1$ is set aside because Lean assigns a value there by convention.
::::
:::: used
[[one-side-enough]] reduces it to an upper bound, and [[landau-windows]] to the exact bound that Part III supplies.
::::
:::::

## Zeros rebuild the staircase {#zaz-chorus}

Zeros become poles, and poles become waves. Here is the last link. A contour integral recovers $\psi(x)$ from the series [[eq-rh2-log-derivative]], and moving the contour to the left picks up one term for each pole. The result, proved by von Mangoldt in 1895 [@vonmangoldt1895-formula], is that for $x > 1$ not a prime power
$$
\psi(x) = x - \sum_\rho \frac{x^\rho}{\rho} - \log 2\pi - \tfrac12\log\bigl(1 - x^{-2}\bigr).
$$ {#eq-rh2-von-mangoldt}
The pole at $s = 1$ gives the main term $x$, and each nontrivial zero gives one term of the sum, which is taken in order of increasing height. The next chapter derives a smoother relative of this formula that converges without special care.

Look at one zero $\rho = \beta + i\gamma$ and its conjugate together. Since $x^\rho = x^\beta e^{i\gamma\log x}$,
$$
\frac{x^\rho}{\rho} + \frac{x^{\bar\rho}}{\bar\rho} = \frac{2x^\beta}{\lvert\rho\rvert}\cos\bigl(\gamma\log x - \arg\rho\bigr).
$$ {#eq-rh2-wave}
This is a wave in the variable $\log x$. Its frequency is the height $\gamma$ of the zero, and its amplitude is a constant times $x^\beta$. Zeros high up sing at high pitch and softly, because of the factor $1/\lvert\rho\rvert$. The real part $\beta$ is the volume control, and it acts through the exponent.

The first zero has $\beta = \tfrac12$ and $\lvert\rho\rvert = 14.14$. At $x = 100$ its wave has amplitude $2 \cdot 10/14.14 = 1.41$, and at $x = 10^6$ it has amplitude 141, against a count of a million. A zero at the same height with $\beta = 0.9$ would have amplitude about 35,500 at $x = 10^6$.

:::: figure {#f-rh2-zero-chorus viz="rh2-zero-chorus" height="460"}
Every zero adds one wave, and together the waves sharpen into the steps at the prime powers.

```vizspec
Purpose: show psi(x) being rebuilt from the zeros of zeta, one wave for each conjugate pair.
Scene: left quarter, a vertical violet critical line with teal dots at the heights of the first 200 zeros
  (scrolls when needed). Right, axes x in [2, 60] and y in [0, 60]. The true staircase psi(x) in pale gold.
  In front, a bright teal curve for the partial formula x - sum over the first N pairs of
  2 Re(x^rho / rho) - log(2 pi) - (1/2) log(1 - x^-2). Behind it, receding in depth, the individual waves of
  up to the 12 most recent lit zeros as thin teal curves at low opacity.
Controls: drag a bracket up the critical line to include N = 0 to 200 zeros (default 20). A play button adds
  them one by one. The keyboard moves N by 1.
Motion: each new wave slides forward from the back of the stack and merges with the front curve.
Reader takeaway: smooth waves add up to a staircase, and the steps form at the prime powers.
Data: the first 200 zero heights from the kit. Check that with N = 0 the curve is the line x - log(2 pi) up
  to the small last term.
```
::::

The hypothesis now has an audible meaning. All voices in the chorus grow at the same rate $\sqrt x$, and none of them drowns out the rest. To prove it we must show that no voice grows faster. The next chapter shows that we only need to listen in one direction.

::: recap
- $\zeta(s) = \sum n^{-s} = \prod_p (1 - p^{-s})^{-1}$ for $\Re s > 1$, and $\zeta$ extends to the plane with a pole at $1$ and a symmetry $s \leftrightarrow 1 - s$.
- $-\zeta'/\zeta(s) = \sum \Lambda(n)n^{-s}$, and a zero of order $n_\rho$ is a simple pole of residue $-n_\rho$.
- A zero $\beta + i\gamma$ adds a wave of height about $x^\beta$ and frequency $\gamma$ in $\log x$.
- The Riemann Hypothesis is $\beta = \tfrac12$ for all nontrivial zeros, and by symmetry it is enough to exclude $\beta > \tfrac12$.
- Next, [[one-side-enough]] shows that an upper bound on one prime error does this.
:::
