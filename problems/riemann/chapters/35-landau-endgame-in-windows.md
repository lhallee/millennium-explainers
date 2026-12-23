---
id: landau-windows
title: From a prime error to a zero-free half-plane
part: 2
summary: Define the prime error that the construction controls, and prove that an upper bound on it for every auxiliary prime of one class clears a half-plane of zeros.
needs: [one-side-enough]
---

::: plain
The construction in Part III does not see all primes equally. It sees some of them twice and others not at all, and which ones depends on an auxiliary prime that we are free to choose. This chapter shows that an upper bound on the resulting lopsided prime error is still enough to exclude zeros, as long as we have the bound for every auxiliary prime of one kind.
:::

In [[one-side-enough]] we proved the implication for the plain ramp count and $\zeta$. The method of Part III bounds a different error. It involves an auxiliary prime $\mathsf d$, and it treats Dirichlet characters together with $\zeta$. We define this error, choose $\mathsf d$ so that it does no harm, and rerun Landau's argument. The definition is complete, and the criterion is proved in full from two inputs that we state with their sources. One is a theorem on the density of zeros, which we sketch, and the other is the classical prime number theorem with an error term.

## The error for a class of primes {#lew-remainder}

We first recall some characters. A *Dirichlet character* modulo $q$ is a function $\chi$ on the integers with $\chi(mn) = \chi(m)\chi(n)$ that depends only on $n$ modulo $q$ and is 0 exactly when $n$ shares a factor with $q$. Its values are roots of unity or 0. There are $\varphi(q)$ of them, where $\varphi(q)$ counts the residues coprime to $q$. The *principal* character $\chi_0$ is 1 at every $n$ coprime to $q$. Each character has an *L-function*
$$
L(s, \chi) = \sum_{n \ge 1}\frac{\chi(n)}{n^s} = \prod_p\frac1{1 - \chi(p)p^{-s}} \qquad (\Re s > 1).
$$ {#eq-rh2-dirichlet}
It continues to the whole plane, and only the principal character has a pole, at $s = 1$. For $q = 1$ the L-function is $\zeta$. The *generalized Riemann Hypothesis* says that every zero of every $L(s, \chi)$ with $0 < \Re s < 1$ has real part $\tfrac12$.

Characters pick out residue classes. The average $\tfrac1{\varphi(q)}\sum_\chi\chi(n)$ is 1 if $n \equiv 1 \pmod q$ and 0 otherwise. This is called *orthogonality*.

The auxiliary prime enters through one more character. Let $\mathsf d$ be a prime with $\mathsf d \equiv 7 \pmod 8$, and let $K = \QQ(\sqrt{-\mathsf d})$ be the field of numbers $u + v\sqrt{-\mathsf d}$ with $u$ and $v$ rational. A prime $p \ne \mathsf d$ either *splits* in $K$ into a product of two factors or stays *inert*, which means that it remains prime. The character $\chi_K$ records this. It is the character modulo $\mathsf d$ with $\chi_K(p) = 1$ at split primes and $\chi_K(p) = -1$ at inert primes. For $\mathsf d = 7$ the primes 2 and 11 split, and 3, 5, and 13 are inert.

::::: card {#d-rh2-remainder kind="definition" title="The prime error $R_q(x)$ counts primes with weight $1 - \chi_K$"}
:::: statement
Let $q \ge 1$, and let $\mathsf d \equiv 7 \pmod 8$ be a prime that does not divide $q$. For $x \ge 1$ let
$$
R_q(x) = \sum_{\substack{n \le x \\ n \equiv 1\,(q)}}\Lambda(n)\bigl(1 - \chi_K(n)\bigr)\Bigl(\frac1n - \frac1x\Bigr) - \frac{\log x}{\varphi(q)} - c_q,
$$ {#eq-rh2-remainder}
where $c_q$ is the constant for which $R_q(x) \to 0$ as $x \to \infty$. The number $R_q(x)$ depends on $\mathsf d$ through $\chi_K$.
::::
:::: plain
We count primes that leave remainder 1 modulo $q$, with ramps. Primes that split in $K$ are ignored, and primes that stay inert are counted twice. Then we subtract the expected total.
::::
:::: why
This is exactly the prime sum that comes out of the construction in Part III. Theta functions with complex multiplication by $K$ gain divisibility only at primes that do not split, which explains the weight $1 - \chi_K$.
::::
:::: idea
The weight averages to 1, since half of the primes are inert. So the expected total is the same as for the plain count, up to a constant.
::::
:::: proof
We check that $c_q$ exists. The sum $\sum\Lambda(n)(\tfrac1n - \tfrac1x)$ over $n \le x$ with $n \equiv 1 \pmod q$ is $\tfrac{\log x}{\varphi(q)}$ plus a constant plus a quantity that tends to 0. This is the prime number theorem in arithmetic progressions with a classical error term [@davenport, §20]. The same sum with the extra factor $\chi_K(n)$ converges to a constant. By orthogonality it involves the characters $\chi\chi_K$, and none of them is principal because $\mathsf d$ does not divide $q$. The constant $c_q$ is the difference of the two constants.
::::
:::: example
For $q = 1$ we can compare with the error $G$ of [[d-rh2-ramp-count]]. Dividing [[eq-rh2-ramp]] by $x$ gives
$$
R_1(x) = \frac{G(x)}x - \Bigl[\,\sum_{n \le x}\Lambda(n)\chi_K(n)\Bigl(\frac1n - \frac1x\Bigr) + \frac{L'}L(1, \chi_K)\Bigr],
$$
with $c_1 = -1 - \gamma_E + \Re\tfrac{L'}L(1, \chi_K)$. The bracket tends to 0, because $\sum\Lambda(n)\chi_K(n)/n = -\tfrac{L'}L(1, \chi_K)$. So a bound $G(x) \le x^{1/2+\varepsilon}$ corresponds to a bound $R_1(x) \le x^{-1/2+\varepsilon}$, with one extra term from $\chi_K$.
::::
:::: lean {decl="primeRemainder" file="src/New/Reduction/Zeros/PrimeError.lean"}
The definition in Lean has the same three terms, with the constant characterized by the limit.
::::
:::: used
In [[t-rh2-criterion]] and [[t-rh2-pnt-window]], and as the quantity that Part III bounds.
::::
:::::

As in the previous part, we pass to a transform. For $n \ge 1$ and $\Re s > 1$ we have $\int_n^\infty(\tfrac1n - \tfrac1x)x^{-s}\,\dd x = \tfrac{n^{-s}}{s(s-1)}$. Summing over $n$ gives
$$
\int_1^\infty R_q(x)\,x^{-s}\,\dd x = \frac{D(s)}{s(s-1)} - \frac1{\varphi(q)(s-1)^2} - \frac{c_q}{s-1},
$$ {#eq-rh2-remainder-transform}
where, by orthogonality and [[t-rh2-log-derivative]],
$$
D(s) = \sum_{n \equiv 1\,(q)}\frac{\Lambda(n)(1 - \chi_K(n))}{n^s} = \frac1{\varphi(q)}\sum_{\chi}\Bigl[-\frac{L'}L(s, \chi) + \frac{L'}L(s, \chi\chi_K)\Bigr].
$$ {#eq-rh2-D}

At $s = 1$ the right side of [[eq-rh2-remainder-transform]] has no pole. The double poles cancel by inspection. A simple pole would contradict $R_q(x) \to 0$, because then $(s-1)\int_1^\infty R_q(x)x^{-s}\,\dd x$ tends to 0 as $s$ decreases to 1. For $\Re s > 0$ all other singularities are simple poles at zeros of L-functions. Let $n(s)$ be the total order of vanishing at $s$ of the $\varphi(q)$ functions $L(\cdot, \chi)$, and let $n'(s)$ be the same total for the twisted functions $L(\cdot, \chi\chi_K)$. The residue at $s$ is
$$
\frac{n(s) - n'(s)}{\varphi(q)\,s(1-s)}.
$$ {#eq-rh2-residue}

Two things have changed from the case of $\zeta$. The zeros of the twists enter with the opposite sign, and we no longer know that there are no zeros on the real axis. The next two sections deal with these in turn.

## Choosing $\mathsf d$ to silence the twists {#lew-auxiliary}

A zero of a twist could cancel a zero that we want to detect. If $n(s) = n'(s)$, the pole disappears and the error $R_q$ carries no sign of the zero. But the twists depend on $\mathsf d$, and the functions $L(s, \chi)$ that we care about do not. So we look for a $\mathsf d$ whose twists have no zeros near the place where we are looking. We do not know that the twists satisfy the Riemann Hypothesis, but we do know that violations are rare.

::::: card {#t-rh2-twist-choice kind="theorem" title="Some $\mathsf d$ in the class has no twisted zeros in a given box" source="grh-lean"}
:::: statement
Let $q_0$ be a positive multiple of 8, and let $d_0$ be a residue class modulo $q_0$, coprime to $q_0$, with $d_0 \equiv 7 \pmod 8$. For every $\alpha > \tfrac12$ and every $T \ge 0$ there is a prime $\mathsf d \equiv d_0 \pmod{q_0}$ such that none of the functions $L(s, \chi\chi_K)$, for $\chi$ modulo $q_0$, has a zero with $\Re s \ge \alpha$ and $\lvert\Im s\rvert \le T$.
::::
:::: plain
We can pick the auxiliary prime so that its own L-functions are quiet in any region of bounded height to the right of the critical line.
::::
:::: why
It removes the terms $n'(s)$ from [[eq-rh2-residue]] in the box, so that every zero of the functions we study shows up as a pole.
::::
:::: idea
Twisted L-functions with zeros far to the right are sparse. Primes in a fixed class are not sparse enough to all be exceptions.
::::
:::: sketch {source="heathbrown1995"}
Write $\alpha = \tfrac12 + 9\delta$. Call a prime $\mathsf d$ of the class bad if some twist has a zero in the box. A *zero-density theorem* bounds how many characters of a family can have a zero that far to the right. For families of real characters such results go back to Jutila [@jutila1975], and Heath-Brown proved a sharp mean value estimate [@heathbrown1995]. The version needed here says that at most a constant times $X^{1-\delta/2}$ of the primes up to $X$ are bad.

If every prime of the class were bad, the sum of $\tfrac{\log p}p$ over the class would converge, since a set with at most $CX^{1-\delta/2}$ members up to every $X$ is too thin. But Dirichlet's theorem, in the form that this sum over a coprime class diverges, says the opposite [@davenport, §4]. So a good prime exists.
::::
:::: lean {decl="exists_entireL_quadTwist_ne_zero" file="src/Lib/Analytic/QuadraticTwist.lean"}
The formal proof includes the density estimate. It is not assumed.
::::
:::: used
In the proof of [[t-rh2-criterion]].
::::
:::::

The choice of $\mathsf d$ depends on the box, so it depends on the zero that we try to exclude. That is why the bound in Part III has to be proved for every prime $\mathsf d$ of the class and not only for one convenient choice. The sizes that count as large may depend on $\mathsf d$, and this does no harm.

## Signs on the real axis {#lew-real-axis}

For $\zeta$ we used that there are no zeros at real points between 0 and 1. For a real character $\chi$ nobody could prove this in advance. A hypothetical real zero close to 1 is called a *Siegel zero*, and excluding it was a famous open problem in its own right. Landau's lemma can handle it, because it says more than that a pole must be there. The residue must also be positive.

::::: card {#t-rh2-criterion kind="theorem" title="An upper bound on $R_{q_0}$ for every $\mathsf d$ of a class clears the half-plane $\Re s > \alpha$" source="grh-lean"}
:::: statement
Let $q_0$ be a positive multiple of 8, let $d_0 \equiv 7 \pmod 8$ be a residue class modulo $q_0$ that is coprime to $q_0$, and let $\tfrac12 < \alpha < 1$. Suppose that for every prime $\mathsf d \equiv d_0 \pmod{q_0}$ we have
$$
R_{q_0}(x) \le x^{\alpha - 1} \qquad\text{for all large } x.
$$ {#eq-rh2-criterion}
Then $L(\rho, \chi) \ne 0$ for every character $\chi$ modulo $q_0$ and every $\rho \ne 1$ with $\Re\rho > \alpha$.
::::
:::: plain
If the lopsided prime error never rises above a certain power of $x$, whichever auxiliary prime we use, then no L-function modulo $q_0$ has a zero to the right of that power.
::::
:::: why
This is the bridge between the two halves of the proof. Part III produces the upper bound, and this theorem turns it into the Riemann Hypothesis.
::::
:::: idea
Choose $\mathsf d$ so that the twists are silent. A real zero to the right of $\alpha$ would then give the transform of $x^\alpha - xR_{q_0}(x)$ a pole of negative residue, and Landau allows only a positive one. With the real axis clear, the whole half-plane is clear.
::::
:::: proof
If $\Re s > 1$, the Euler product shows $L(s, \chi) \ne 0$. On $\Re s = 1$ zeros are excluded by the classical theory [@davenport, §4, §14], but the argument below covers them too. Suppose that $L(\rho, \chi) = 0$ for some $\chi$ modulo $q_0$, with $\rho \ne 1$ and $\Re\rho > \alpha$. We derive a contradiction.

*Silence the twists.* By [[t-rh2-twist-choice]] with $T = \lvert\Im\rho\rvert$ there is a prime $\mathsf d$ in the class such that $n'(s) = 0$ whenever $\Re s \ge \alpha$ and $\lvert\Im s\rvert \le \lvert\Im\rho\rvert$. This region contains $\rho$ and all real points from $\alpha$ on. In it the residue [[eq-rh2-residue]] is
$$
r(s) = \frac{n(s)}{\varphi(q_0)\,s(1-s)}.
$$

*A function of one sign.* Let $H(x) = x^\alpha - x\,R_{q_0}(x)$. By [[eq-rh2-criterion]] it is nonnegative for large $x$. Its transform in the sense of [[eq-rh2-transform]] is
$$
\Phi(s) = \frac1{s - \alpha} - \int_1^\infty R_{q_0}(x)\,x^{-s}\,\dd x.
$$
Since $R_{q_0}$ is bounded, the abscissa of convergence $\sigma_c$ is at most 1. By [[eq-rh2-remainder-transform]], $\Phi$ continues to $\Re s > 0$ with only simple poles. To the right of $\alpha$ its residue at $s$ is minus that of the second term.

*The real axis.* Suppose that $\sigma_c > \alpha$. Consider $\Phi$ at the real point $\sigma_c \le 1$. If $\sigma_c = 1$, then $\Phi$ is analytic there. If $\alpha < \sigma_c < 1$, its residue there is $-r(\sigma_c) \le 0$, because $n(\sigma_c) \ge 0$ and $\sigma_c(1 - \sigma_c) > 0$. So $\Phi$ is either analytic at $\sigma_c$ or has a simple pole with negative residue. [[t-rh2-landau]] excludes both. Therefore $\sigma_c \le \alpha$.

*The half-plane.* Now the integral for $\Phi$ converges for $\Re s > \alpha$, and $\Phi$ is analytic there. In particular it has no pole at $\rho$, so $n(\rho) = 0$. But $L(\rho, \chi) = 0$ means that $n(\rho) \ge 1$. This is the contradiction.
::::
:::: example
For the principal character modulo $q_0$ we have $L(s, \chi_0) = \zeta(s)\prod_{p \mid q_0}(1 - p^{-s})$. The product has no zeros with $\Re s > 0$. So the conclusion for $\chi_0$ is that $\zeta$ has no zeros with $\Re s > \alpha$. If the hypothesis of the theorem holds for every $\alpha > \tfrac12$, then the Riemann Hypothesis follows from the functional equation, exactly as in [[t-rh2-one-sided-zeta]].
::::
:::: lean {decl="LFunction_ne_zero_of_primeRemainder_le" file="src/New/Reduction/Zeros/Criterion.lean"}
The Lean statement has the same hypotheses, with the bound assumed for every prime of the class.
::::
:::: used
At the very end of Part III, where the ledger supplies the bound [[eq-rh2-target]].
::::
:::::

Now we can see why the direction of the inequality matters. Suppose that we had only a lower bound, $R_{q_0}(x) \ge -x^{\alpha-1}$. The function of one sign would be $x^\alpha + xR_{q_0}(x)$, and a real zero would give it a pole of positive residue $r(\sigma)$. That is just what Landau's lemma permits, so a Siegel zero could survive, and with it every other zero to its left. The upper bound gives the sign that excludes it. It is a fortunate match, because the upper bound is also the direction that a divisibility argument provides.

:::: figure {#f-rh2-landau-wall viz="rh2-landau-wall" height="480"}
For a one-signed function the first obstacle must lie on the real axis, and if none is there the whole half-plane is clear.

```vizspec
Purpose: show how Landau's lemma turns information on the real axis into a zero-free half-plane.
Scene: the complex plane with Re s from 0.3 to 1.2 and Im s from -30 to 30. The half-plane of convergence is a
  translucent blue region whose left edge is a glowing wall. Poles stand as spikes: two pairs of conjugate poles off
  the axis in red, and one real pole in teal. The line Re s = alpha is violet, at 0.6.
Controls: drag the wall left. Drag the real spike along the axis or off it. A toggle sets the sign of the real
  residue, allowed (positive) or forbidden (negative).
Motion: the wall slides left and stops at the first real pole of positive residue. It cannot stop at a red spike
  alone: if a red spike lies to the right of every real pole the picture is impossible, and the spike flickers and
  goes out. With the forbidden sign the real pole dissolves as well, and the wall runs to alpha, clearing all
  spikes on its way.
Reader takeaway: poles off the axis cannot be first, so clearing the real axis clears the half-plane.
Data: schematic positions, default real pole 0.8, off-axis poles 0.75 +- 14i and 0.9 +- 21i.
```
::::

## Two scales, $x$ and $x_1$ {#lew-scales}

It remains to say what Part III delivers and how it reaches the form [[eq-rh2-criterion]]. The construction works with two lengths. One is the length $x$ at which we want the bound. The other is a much larger length $x_1$, and it appears because the main terms in the construction are themselves sums over primes, taken up to $x_1$. The primes at the larger scale do not have to be controlled well. The classical theory is enough.

::::: card {#t-rh2-pnt-window kind="theorem" title="The prime error is smaller than any power of $1/\log y$" source="davenport" loc="§20, §22"}
:::: statement
Fix $q$ and $\mathsf d$. For every $B > 0$,
$$
\lvert R_q(y)\rvert \le (\log y)^{-B} \qquad\text{for all large } y.
$$ {#eq-rh2-pnt-window}
::::
:::: plain
The prime number theorem comes with a modest error term. It saves any power of the logarithm, though far less than a power of $y$ itself.
::::
:::: why
At the scale $x_1$ a saving of a power of $\log x_1$ is all we need, because $x_1$ is chosen so large that $\log x_1$ is itself a power of $x$.
::::
:::: idea
L-functions have no zeros in a thin region to the left of $\Re s = 1$, and the width of the region sets the quality of the error term.
::::
:::: sketch {source="davenport" loc="§20, §22"}
The classical zero-free region gives $\sum_{n \le y,\ n \equiv a\,(q)}\Lambda(n) = \tfrac{y}{\varphi(q)} + O\bigl(y\,e^{-c\sqrt{\log y}}\bigr)$ for fixed $q$ and $a$ coprime to $q$, with a constant $c > 0$ that depends on $q$. The same holds with the factor $\chi_K(n)$, without a main term. Since $\tfrac1n - \tfrac1y = \int_n^y u^{-2}\,\dd u$, the error $R_q(y)$ is an average of these errors, and what is left is the tail
$$
\int_y^\infty e^{-c\sqrt{\log u}}\,\frac{\dd u}u,
$$
together with a term of the same kind at $y$. With $v = \log u$ the integral is at most a constant times $\sqrt{\log y}\,e^{-c\sqrt{\log y}}$, which is smaller than every negative power of $\log y$ in the end.
::::
:::: lean {decl="eventually_abs_primeRemainder_le" file="src/New/Reduction/Zeros/PrimeNumberTheorem.lean"}
The Lean statement is the bound above for every fixed exponent.
::::
:::: used
In the computation that follows.
::::
:::::

Here is what the ledger of Part III will give. Let $m$ be the number of lifts, with $\sqrt x \le m \le 2\sqrt x$, and let $b$ be a third and still larger scale, with $\log b \le 2x^\varepsilon$. Then for all large $x$
$$
R_{q_0}(x) \le \varphi(q_0)\,\frac{(\log b)^6}m + \lvert R_{q_0}(x_1)\rvert + \log b\cdot\lvert R_1(x_1)\rvert.
$$ {#eq-rh2-ledger-bound}
The first term is the real cost of the construction. The other two are prime errors at the larger scale, and [[t-rh2-pnt-window]] disposes of them.

::: steps
1. The first term is a constant times a small power of $x$ divided by $\sqrt x$.
   $$
   \varphi(q_0)\frac{(\log b)^6}m \le 64\,\varphi(q_0)\,x^{-1/2+6\varepsilon}.
   $$
2. The scale $x_1$ satisfies $\log x_1 \ge x^{\varepsilon/12}$. We use [[eq-rh2-pnt-window]] with $B \ge 24/\varepsilon$.
   $$
   \lvert R_{q_0}(x_1)\rvert \le (\log x_1)^{-B} \le x^{-\varepsilon B/12} \le x^{-2}, \qquad\text{and also } \lvert R_1(x_1)\rvert \le x^{-2}.
   $$
3. The last two terms of [[eq-rh2-ledger-bound]] are then at most $x^{-2} + 2x^{\varepsilon-2}$, and the total is
   $$
   R_{q_0}(x) \le \bigl(64\,\varphi(q_0) + 3\bigr)\,x^{-1/2+6\varepsilon}.
   $$
:::

Since $\varepsilon$ was arbitrary, the constant and the factor 6 can be absorbed. The single target of Part III is therefore
$$
R_{q_0}(x) \le x^{-1/2+\varepsilon} \qquad\text{for all large } x,
$$ {#eq-rh2-target}
for every $\varepsilon > 0$ and every prime $\mathsf d$ of one class. Taking $\alpha = \tfrac12 + \varepsilon$ in [[t-rh2-criterion]] then finishes the proof.

Notice where the exponent $-\tfrac12$ comes from. It is $1/m$ with $m$ about $\sqrt x$. Everything else costs only small powers of $x$. The reason that $m$ cannot be taken larger is a story for Part III, and it is the same kind of balance as in [[eq-rh2-model-budget]].

One more word about the class. The proof takes $q_0$ to be a multiple of $18480 = 16\cdot3\cdot5\cdot7\cdot11$, and also a multiple of the modulus $q$ of the characters we care about, and it asks that $\mathsf d \equiv q_0/2 - 1 \pmod{q_0}$. Then $\mathsf d \equiv 7 \pmod 8$, as the criterion requires, and $\mathsf d \equiv -1$ modulo 3, 5, 7, and 11, which makes the primes 2, 3, 5, 7, and 11 all split in $K$. The small primes, which are the most troublesome ones in explicit constructions, then have weight 0. For $q_0 = 18480$ the smallest candidate is $q_0/2 - 1 = 9239$, and it is prime.

::: aside
The first formal proof used a different last step, with a bound on windows of the form $[Y, Y^{3/2}]$ [@alpoge-lean]. The shorter version that we follow works with bounds for all large $x$ and needs no windows [@grh-lean]. The two designs should not be mixed, since each has its own order of choosing the parameters.
:::

::: recap
- $R_q(x)$ is a ramp-weighted prime count in the class $1$ modulo $q$, with weight 2 at primes inert in $K$ and 0 at split primes, minus its expected value.
- Its transform has a pole at each zero $s$ of an L-function, with residue $(n(s) - n'(s))/(\varphi(q)\,s(1-s))$.
- For any box to the right of the critical line, some $\mathsf d$ of the class makes the twisted count $n'$ zero there.
- If $R_{q_0}(x) \le x^{\alpha-1}$ for all large $x$ and every $\mathsf d$ of the class, no $L(s, \chi)$ modulo $q_0$ has a zero other than possibly $s = 1$ with $\Re s > \alpha$. The sign of the bound is what excludes real zeros.
- The target of Part III is $R_{q_0}(x) \le x^{-1/2+\varepsilon}$. [[two-sizes]] shows, in the oldest example, how one integer can bound a sum over primes from above.
:::
