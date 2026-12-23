---
id: prime-count-error
title: How far do the primes stray?
part: 1
summary: State the Riemann Hypothesis as a bound of size $\sqrt x$ on the error in a weighted count of primes, and see the plan of the proof in one picture.
needs: []
---

::: plain
Count the primes with the right weights and the count up to $x$ is almost exactly $x$. The Riemann Hypothesis says how small the leftover is, namely about the square root of $x$. A count of a million is then off by something like a thousand, and not by a hundred thousand. This page proves that by building numbers that the primes must divide many times, and then showing that such numbers cannot be too small.
:::

Everything on this page is about one error, so we begin by defining it and looking at it. The chapter fixes the weighted count $\psi(x)$, recalls the theorem that its main term is $x$, and says what the hypothesis claims about the difference. It ends with the plan of the proof, which already explains why the answer is a square root. The definition is worked out in full here. The prime number theorem is stated and credited. The link between the error and the hypothesis is sketched, and its harder half is finished in [[one-side-enough]].

## The staircase of primes {#pce-staircase}

Walk along the number line and climb one step at each prime. There are 4 primes up to 10, 25 up to 100, 168 up to 1,000, and 78,498 up to 1,000,000. The steps come at irregular moments. The gap after 23 is 6, the gap after 29 is 2, and no simple rule predicts the next one. Yet from far away the staircase looks like a smooth curve.

Gauss noticed that near a large number $t$ about one integer in $\log t$ is prime, where $\log$ is the natural logarithm. Near $t = 10^6$ that is about one in 14. The density falls slowly, so the smooth curve bends, and a bent curve is awkward to compare with. The first move is to straighten it.

## Why each prime is weighted by $\log p$ {#pce-weights}

If primes near $t$ have density $1/\log t$, give each prime $p$ the weight $\log p$. Rarity and weight then cancel, and the weighted count should grow by about 1 for each unit of length. Two people counting in this way should both get about $x$ after walking a distance $x$.

One small addition makes the count exact in a way that will matter. We also count the powers $p^2, p^3, \dots$ of each prime, again with weight $\log p$. The reason is unique factorization. The number 12 is $2 \cdot 2 \cdot 3$, so $\log 12 = \log 2 + \log 2 + \log 3$, and the two copies of $\log 2$ belong to the divisors 2 and 4 of 12.

::::: card {#d-rh2-psi kind="definition" title="The weighted count $\psi(x)$ gives every power of a prime $p$ the weight $\log p$"}
:::: statement
The *von Mangoldt function* is $\Lambda(n) = \log p$ if $n = p^k$ for a prime $p$ and an integer $k \ge 1$, and $\Lambda(n) = 0$ otherwise. *Chebyshev's count* is
$$
\psi(x) = \sum_{n \le x} \Lambda(n).
$$ {#eq-rh2-psi}
The weights satisfy, for every $n \ge 1$,
$$
\sum_{d \mid n} \Lambda(d) = \log n,
$$ {#eq-rh2-lambda-divisors}
and $\psi(x)$ is the logarithm of the least common multiple of the integers up to $x$.
::::
:::: plain
Each prime power is a step, and the height of the step is the logarithm of the prime behind it. The steps at the divisors of a number add up to the logarithm of that number.
::::
:::: why
All later chapters count primes through $\Lambda$. The identity over divisors is what turns a statement about divisibility, which we can prove for cleverly built numbers, into a statement about a sum over primes.
::::
:::: idea
The logarithm turns the factorization of $n$ into a sum, and each copy of $p$ in $n$ is matched to one of the powers $p, p^2, \dots$ that divide $n$.
::::
:::: proof
Write $v_p(n)$ for the exponent of $p$ in $n$. The powers of $p$ that divide $n$ are $p, p^2, \dots, p^{v_p(n)}$, so they contribute $v_p(n)\log p$ to the left side of [[eq-rh2-lambda-divisors]]. Summing over $p$ gives $\sum_p v_p(n)\log p = \log n$ by unique factorization.

For the second claim, the exponent of $p$ in the least common multiple of $1, \dots, \floor{x}$ is the largest $k$ with $p^k \le x$. This is also the number of powers of $p$ up to $x$. So the logarithm of the least common multiple is $\sum_{p^k \le x}\log p = \psi(x)$.
::::
:::: example
Up to 10 the prime powers are 2, 3, 4, 5, 7, 8, and 9. The weights are $\log 2$ three times, $\log 3$ twice, $\log 5$, and $\log 7$. Hence $\psi(10) = \log(2^3 \cdot 3^2 \cdot 5 \cdot 7) = \log 2520 = 7.832$, and 2520 is indeed the least number divisible by everything up to 10.
::::
:::: used
The Euler product turns [[eq-rh2-psi]] into a function of a complex variable in [[t-rh2-log-derivative]]. The divisor identity returns as Legendre's formula in [[t-rh2-legendre]].
::::
:::::

The first question about $\psi$ is whether the heuristic is right to leading order. It is, and this was the great theorem of the nineteenth century on the subject.

::::: card {#t-rh2-pnt kind="theorem" title="The weighted count of primes up to $x$ is $x$ to leading order" source="hadamard1896"}
:::: statement
As $x \to \infty$,
$$
\frac{\psi(x)}{x} \to 1.
$$ {#eq-rh2-pnt}
Equivalently, the number of primes up to $x$ divided by $x/\log x$ tends to 1.
::::
:::: plain
The straight line is the right line. In the long run the relative error in the weighted count goes to zero.
::::
:::: why
It names the main term, so that there is an error to talk about. A sharper form of the same theorem, for primes in a residue class, is also one of the published inputs of the proof. It handles a very distant scale in [[landau-windows]].
::::
:::: idea
The zeta function of the next chapter has no zero on the vertical line $\Re s = 1$. A zero there would create a wave in $\psi(x)$ as tall as a constant times $x$ itself, and excluding it makes the error smaller than the main term.
::::
:::: sketch {source="davenport" loc="§18"}
Hadamard and de la Vallée Poussin proved this independently in 1896 [@hadamard1896; @vallee1896]. Both show that $\zeta(1 + it) \ne 0$ for real $t \ne 0$ and then pass from $\zeta$ to $\psi$ by complex analysis. We use the theorem and do not reprove it.
::::
:::: lean {decl="eventually_abs_primeRemainder_le" file="src/New/Reduction/Zeros/PrimeNumberTheorem.lean"}
The proof uses the theorem in this stronger form, for a residue class and with an error below any fixed power of $1/\log y$. Its analytic part is in `src/Lib/Analytic/PrimeNumberTheorem`.
::::
:::: used
In [[lew-scales]], where a distant scale $x_1$ is compared with $x$.
::::
:::::

## What square-root accuracy means {#pce-error}

A relative error that tends to zero can still be large. If $\psi(x) - x$ were of size $x/\log x$, then the count at $10^{12}$ could be off by tens of billions and the theorem would still hold. The data say something much better.

| $x$ | $\psi(x)$ | $\psi(x) - x$ | $\sqrt x$ |
| ---: | ---: | ---: | ---: |
| 100 | 94.05 | -5.95 | 10.00 |
| 1,000 | 996.68 | -3.32 | 31.62 |
| 10,000 | 10,013.40 | 13.40 | 100.00 |
| 100,000 | 100,051.56 | 51.56 | 316.23 |
| 1,000,000 | 999,586.60 | -413.40 | 1,000.00 |

The error changes sign, and in every row it is smaller than $\sqrt x$. Between $x = 100$ and $x = 2 \cdot 10^6$ the ratio $\lvert\psi(x) - x\rvert/\sqrt x$ never exceeds 0.81.

A square root is what chance would produce. Toss a fair coin $x$ times and the number of heads typically differs from $x/2$ by about $\sqrt x$. The primes are not random, but the hypothesis says that their count is as accurate as if nothing conspired to push it one way.

:::: figure {#f-rh2-prime-climb viz="rh2-prime-climb" height="440"}
Seen from far away the primes climb a straight line, and what remains is an error that stays near the size of $\sqrt x$.

```vizspec
Purpose: show that psi(x) hugs the diagonal and that the difference has size about sqrt(x).
Scene: two stacked panels that share a horizontal axis from 0 to X. Upper panel (60% of the height), y in
  [0, X]: the diagonal y = x in blue, and the staircase psi(x) in gold, with a jump of log p at every prime
  power. Lower panel, y in [-1.3 sqrt(X), 1.3 sqrt(X)]: the difference psi(x) - x in red, and the curves
  +sqrt(x) and -sqrt(x) in violet with a pale violet fill between them.
Controls: drag the right edge of the stage to change X from 20 to 1,000,000 on a log scale (a slider is the
  keyboard fallback, default X = 100). A draggable probe at x reads x, psi(x), and psi(x) - x, and lights
  the nearest prime power behind it with its label p^k.
Motion: on zoom the staircase melts into the diagonal while the lower panel rescales and stays rough.
Reader takeaway: relative to x the error vanishes, and relative to sqrt(x) it keeps the same size at every zoom.
Data: a sieve to 1,000,000 with cumulative sums of the von Mangoldt function. Check psi(100) = 94.0453,
  psi(10,000) = 10013.397, and psi(1,000,000) = 999586.598.
```
::::

We write $f(x) = O(g(x))$ when $\lvert f(x)\rvert \le C\,g(x)$ for some constant $C$ and all large $x$. The letter $\varepsilon$ stands for a small positive number that is fixed before $x$ grows. An error of $O(x^{1/2+\varepsilon})$ for every $\varepsilon > 0$ is what we mean by *square-root accuracy*. The extra $\varepsilon$ is room for logarithms, because $(\log x)^2$ is eventually smaller than any fixed positive power of $x$.

The next statement says that square-root accuracy and the Riemann Hypothesis are the same thing. The hypothesis is about the zeros of the function $\zeta(s)$, which [[zeta-and-zeros]] introduces. For now, read a zero as a frequency that is present in the sequence of primes, and its real part as the rate at which that frequency grows.

::::: card {#t-rh2-rh-error kind="theorem" title="The Riemann Hypothesis holds exactly when the primes are counted with square-root accuracy" source="vonkoch1901"}
:::: statement
The following are equivalent.

1. Every zero of $\zeta(s)$ with $0 < \Re s < 1$ has $\Re s = \tfrac12$.
2. For every $\varepsilon > 0$,
$$
\psi(x) - x = O\bigl(x^{1/2+\varepsilon}\bigr).
$$ {#eq-rh2-rh-error}
::::
:::: plain
A statement about where a complex function vanishes and a statement about how evenly the primes are spread turn out to be one statement. Proving either proves both.
::::
:::: why
The proof on this page never looks at a zero directly. It bounds an error in a prime sum, and this equivalence, in a sharper one-sided form, is what turns the bound into the hypothesis.
::::
:::: idea
A zero with real part $\beta$ puts a wave of height about $x^\beta$ into $\psi(x) - x$. If all waves have height about $\sqrt x$, so does the error. If one zero has $\beta > \tfrac12$, its wave eventually stands out above $x^{1/2+\varepsilon}$.
::::
:::: sketch {source="davenport" loc="§17 and §18"}
From 1 to 2, the explicit formula writes $\psi(x) - x$ as minus the sum of $x^\rho/\rho$ over the zeros $\rho$, up to small terms. Cut the sum at height $T = x$. When $\Re\rho = \tfrac12$ each term has absolute value $\sqrt x/\lvert\rho\rvert$, and the sum of $1/\lvert\rho\rvert$ up to height $x$ is $O((\log x)^2)$. The total is $O(\sqrt x\,(\log x)^2)$, which is von Koch's bound [@vonkoch1901].

From 2 to 1, partial summation gives, for $\Re s > 1$,
$$
-\frac{\zeta'(s)}{\zeta(s)} = \frac{s}{s-1} + s\int_1^\infty \bigl(\psi(x) - x\bigr)\,x^{-s-1}\,\dd x.
$$
If [[eq-rh2-rh-error]] holds for every $\varepsilon$, the integral converges and is analytic for $\Re s > \tfrac12$. The right side then has no pole there except at $s = 1$, so $\zeta$ has no zero with $\Re s > \tfrac12$. The functional equation reflects zeros in the line $\Re s = \tfrac12$, so there are none on the left within the strip either. The one-sided version of this direction, which is the one we need, is proved in full in [[t-rh2-one-sided-zeta]].
::::
:::: used
[[one-side-enough]] weakens condition 2 to an upper bound on a smoother error. [[landau-windows]] then states the version for primes in a residue class that the proof supplies.
::::
:::::

At $x = 10^6$ the hypothesis is a statement about numbers near 1,000 inside a count of 1,000,000, and at $x = 10^{12}$ it is about numbers near $10^6$. No finite table settles it. A zero with real part slightly above $\tfrac12$ and large height would only show itself at values of $x$ far beyond any computation.

::: warning
The hypothesis does not say that the error is below $\sqrt x$ for all $x$. Littlewood showed that $\lvert\psi(x) - x\rvert/\sqrt x$ is unbounded, although it grows extremely slowly [@davenport]. The $\varepsilon$ in the exponent is there for a reason.
:::

## The proof in one picture {#pce-plan}

The strategy goes back to Chebyshev in 1852. Take a positive integer $N$. If you know its size, and you know which primes divide it, then those primes cannot weigh more than $N$ does. In symbols, if every prime in a set of total weight $W = \sum \log p$ divides $N$, then $W \le \log N$. *Size against divisibility* is a way to bound a count of primes from above.

Two things are needed to turn this into square-root accuracy.

The first is multiplicity. If every prime in the set divides $N$ not once but $m$ times, then $mW \le \log N$. An error in the estimate of $\log N$ is then divided by $m$ on its way to $W$. The proof builds its number so that each prime enters about $m \approx \sqrt x$ times, and the relative error drops to $1/m = x^{-1/2}$. That is where the one half in the hypothesis comes from.

The second is exactness. Dividing an error by $m$ is of no use if the main terms do not agree perfectly, since $m$ copies of a small mismatch are a large mismatch. In the proof the main term in the size and the main term in the divisibility are the same number, so they cancel, and only the error in the primes is left.

The number that does all this is not an integer written down by a formula. It is the *covolume* of a lattice of theta functions, a kind of volume that is large when its vectors are long and that arithmetic keeps from being too small. Part III builds it. The rewritten Lean proof describes the plan as one covolume that is bounded from both sides [@grh-lean], and an explanation written for human readers compresses it into seven boxes [@zhou-2026]. The rest of Parts I and II prepares the two ends of the argument. [[zeta-and-zeros]], [[one-side-enough]], and [[landau-windows]] explain why an upper bound on a prime error is enough. [[stepanov-blueprint]] and [[two-sizes]] explain where the idea of size against divisibility has worked before, and what it lacks for the integers.

::: recap
- $\Lambda(n)$ weights each power of a prime $p$ by $\log p$, and $\psi(x) = \sum_{n \le x}\Lambda(n)$ grows like $x$.
- The Riemann Hypothesis is the statement that $\psi(x) - x = O(x^{1/2+\varepsilon})$ for every $\varepsilon > 0$.
- The plan is to bound a prime sum by comparing the size of one number with its divisibility, and to repeat the divisibility $m \approx \sqrt x$ times so that the error is divided by $m$.
- Next, [[zeta-and-zeros]] introduces the function whose zeros are the waves in this error.
:::
