---
id: assembly
title: "Cancellation and assembly: Nothing left but the error"
part: 3
summary: Watch every large term meet its twin, see why about the square root of x lifts give the exponent one half, and assemble the five theorems.
needs: [landau-windows, integral-long]
---

::: plain
The ceiling and the floor are both enormous numbers, and we care about a tiny difference between them. This chapter checks that every large term on one side meets an equal term on the other. What survives is an upper bound for the error in counting primes, and it is strong enough to finish the proof.
:::

[[the-squeeze]] announced that the main amounts cancel and used the result. We owe the reader the details, because a proof of this kind fails if a single large term is left over. We prove the two cancellations that are not just a comparison of equal symbols. Then we explain the number $\tfrac12$, return from the remainder $\Rem$ to the prime error $R_{q_0}(x)$, and prove the final theorems from the results of the earlier chapters. The chapter ends with a table of the published theorems that the proof stands on.

## Every main term meets its twin {#asm-ledger}

Recall the two amounts attached to a derivative of order $j$ at a place $\tau$. Its size is $\sinf(j) = \log j! + j\log(\mathsf M/\Omega)$, from [[t-rh2-size]], and its divisibility is $\sfin(j, \tau)$, from [[t-rh2-divisibility]]. The long order is $a = xb$. It occurs only at the places of one class, the *$a$-places*. We write $\Phi_a$ for this set and $\#\Phi_a$ for its number of elements. The amount of divisibility we expect at an $a$-place is
$$
s_{\mathrm{main}} = a\Bigl(\log\frac a{\bar\kappa} + c_1\Bigr), \qquad \log\bar\kappa = \frac1{n_E}\sum_\tau\log\kappa_\tau,
$$ {#eq-rh2-expected}
where $\kappa_\tau$ is the weight at $\tau$ and $\bar\kappa$ is the geometric mean of the weights. The remainder is the total of actual minus expected divisibility,
$$
\Rem = \sum_{\tau \in \Phi_a}\bigl(\sfin(a, \tau) - s_{\mathrm{main}}\bigr).
$$ {#eq-rh2-rem-definition}

The construction collects $\Rem$ a total of $m$ times. Everything else in the ledger must go away, and here is how.

| Large term | Where it comes from | What cancels it |
| --- | --- | --- |
| $\hmain$ | derivatives in the idle directions | the volume of the lifts |
| gains at single primes | [[t-rh2-frobenius-congruence]] | a normalizing constant of the forms |
| $a\log a$ and $a\,c_1$ | size of the long derivative | expected divisibility |
| $m$ excesses of order $a\log b$ | what is left of size minus divisibility | the prime level $\mathsf N$ |
| $\log x$, $\log x_1$, $c_1$ | expected divisibility | main terms of the prime sums |

The first line was the subject of [[integral-long]]. The second is bookkeeping, since the constant was introduced to record the gains. The last line is the identity [[eq-rh2-rem-identity]] below. We now prove the third and the fourth.

::::: card {#t-rh2-period-cancels kind="theorem" title="Size minus expected divisibility has no term $a\log a$ and no constant $c_1$" source="grh-lean"}
:::: statement
Let $a \ge 1$. Then
$$
\sinf(a) - s_{\mathrm{main}} \le a\log\Bigl(\bar\kappa\,\frac{\mathsf M\,\mathrm{rd}_E}{2\pi}\Bigr) + 1 + \tfrac12\log a.
$$ {#eq-rh2-period-cancels}
::::
:::: plain
The size and the expected divisibility of one long derivative agree in their two main terms. The difference is $a$ times the logarithm of quantities that we chose ourselves.
::::
:::: why
The constant $c_1$ contains $L'(1, \chi_K)/L(1, \chi_K)$, which depends on the auxiliary prime $\mathsf d$ and for which no sufficiently precise value is known. It has to cancel exactly, and it does.
::::
:::: idea
The period $\Omega$ is known in closed form by the Chowla-Selberg formula. The same logarithmic derivative that appears in the period appears as the constant term in the sum over inert primes.
::::
:::: proof
From the definition of the period, $\log\Omega = \gamma_E - \Re\tfrac{L'}L(1, \chi_K) + \log\tfrac{2\pi}{\mathrm{rd}_E}$. Since $c_1 = -1 - \gamma_E + \Re\tfrac{L'}L(1, \chi_K)$, this says
$$
\log\frac{\mathsf M}\Omega = 1 + c_1 + \log\frac{\mathsf M\,\mathrm{rd}_E}{2\pi}.
$$ {#eq-rh2-period-constant}
Stirling's bound gives $\log a! \le a\log a - a + 1 + \tfrac12\log a$. Therefore
$$
\sinf(a) \le a\log a - a + 1 + \tfrac12\log a + a + a\,c_1 + a\log\frac{\mathsf M\,\mathrm{rd}_E}{2\pi}.
$$
The two terms $\pm a$ cancel. Now subtract $s_{\mathrm{main}} = a\log a - a\log\bar\kappa + a\,c_1$. The terms $a\log a$ and $a\,c_1$ cancel, and [[eq-rh2-period-cancels]] is what remains.
::::
:::: lean {decl="jetSize_sub_mainPrimeSum_le" file="src/New/UpperBound/Size/ArchimedeanSize.lean"}
The Lean proof is the same computation.
::::
:::: used
In the next theorem.
::::
:::::

This is the third wish of [[ots-wishes]], that size and divisibility have the same main terms down to the linear one. For binomial coefficients the linear terms did not match, and Chebyshev could not reach the prime number theorem. Here they match because the size of the derivative and the density of inert primes are governed by the same L-function.

What remains in [[eq-rh2-period-cancels]] is still large. It is about $a\log b$, and each of the $m$ lifts adds one copy, so it would drown the remainder. The prime level $\mathsf N$ of the target forms was put in to pay for it. Raising the level helps the bound by $a\log\mathsf N$, once.

::::: card {#t-rh2-excess-cancels kind="theorem" title="The $m$ excesses cancel against $a\log\mathsf N$" source="grh-lean"}
:::: statement
In this card only, write $w = \log\bar\kappa$ and $G = \log(\mathsf M\,\mathrm{rd}_E/2\pi)$, so $G$ is not the error $G(x)$ of Part I. Suppose that $G \le 23\log b$, that $m(1 + \tfrac12\log a) \le a\log b$, and that
$$
\log\mathsf N \ge m(w + G) - G - \tfrac{15}2\log b.
$$ {#eq-rh2-level-choice}
Then
$$
m\bigl(\sinf(a) - s_{\mathrm{main}}\bigr) - a\log\mathsf N \le 32\,a\log b.
$$ {#eq-rh2-excess-cancels}
::::
:::: plain
We choose the level so that its logarithm is $m$ times the excess of one lift. Then $m$ copies of the excess cost no more than a fixed number of copies of $a\log b$, whatever $m$ is.
::::
:::: why
Without this step the uncertain part of the size would grow with $m$, just as the divisibility does, and the repetition would gain nothing.
::::
:::: idea
The excess is linear in $m$ with a known coefficient, so one free parameter can absorb it.
::::
:::: proof
Multiply [[eq-rh2-period-cancels]] by $m$. The left side of [[eq-rh2-excess-cancels]] is at most
$$
a\,m(w + G) + m\bigl(1 + \tfrac12\log a\bigr) - a\log\mathsf N.
$$
By [[eq-rh2-level-choice]] the first and the third term together are at most $a\,(G + \tfrac{15}2\log b) \le (23 + \tfrac{15}2)\,a\log b$. The second term is at most $a\log b$. The sum is at most $31.5\,a\log b$.
::::
:::: lean {decl="mul_jetSize_sub_mainPrimeSum_sub_le" file="src/New/UpperBound/Size/ArchimedeanSize.lean"}
The three assumptions are properties of the parameters, which are proved to exist.
::::
:::: used
In the ceiling [[t-rh2-short]], and through it in [[t-rh2-main]].
::::
:::::

The level cannot be chosen as large as we like. The dimension of the space of target forms and the bounds at $\mathsf N$ depend on it, and the proof keeps $\log\mathsf N$ within $\sqrt{\log b}$ of its target. This is the great care in placing one lattice that we promised in [[ots-wishes]].

:::: figure {#f-rh2-cancel-ledger viz="rh2-cancel-ledger" height="500"}
Each large term meets an equal one from the other side, and the only thing left to read is the error in the primes. This is a schematic model, and the heights are not to scale.

```vizspec
Purpose: Show that the proof lives in the difference of two huge numbers, and that every large term has a named twin.
Scene: Model. Two facing towers of slabs. Ceiling terms are blue and floor terms are gold. The pairs are the main amount, the gains at single primes, the constant c_1, and the excess against a log N. A thin red sliver lies at the base.
Controls: Drag a slab onto its twin. A play button cancels all pairs in order. A zoom slider magnifies the red sliver. A reset button.
Motion: Matching slabs move together, brighten, and vanish, and the towers drop by one level. Slabs that do not match slide back.
Reader takeaway: No large term survives, and the red sliver is the prime error.
Data: Schematic heights, marked as a model. The labels are the terms of the table in this section.
```
::::

After all cancellations, [[t-rh2-main]] says
$$
m\,\Rem \le n_E\,a(\log b)^5.
$$ {#eq-rh2-star}
The right side is a sum of small losses, each at most a constant times $n_E\,a(\log b)^4$. The fifth logarithm absorbs the constants. The left side has the factor $m$, and the right side does not.

## Where the one half comes from {#asm-half}

Dividing [[eq-rh2-star]] by $m$ gives a better bound when $m$ is larger. So why not take $m = x$, or more? The size of an error would then be smaller than what the zeros on the critical line allow, by [[t-rh2-rh-error]]. Something must stop $m$ near $\sqrt x$, and we can see what.

Start with a model. Suppose that counting primes up to $x$ with $m$ lifts leaves two costs, one of size $x/m$ that is shared among the lifts, and one of size $m$ that each additional lift adds. The total is
$$
E(m) = \frac xm + m.
$$ {#eq-rh2-balance}
It is smallest when both costs are equal, at $m = \sqrt x$, and there $E(m) = 2\sqrt x$. (The cost $E(m)$ is used only in this section and is unrelated to the field $E$.) Relative to $x$ this is $2x^{-1/2}$. If the second cost were $m^2$ instead, the balance would be at $m = x^{1/3}$, and the error would be about $x^{2/3}$. That would clear the half-plane $\Re s > \tfrac23$ and no more. So $\tfrac12$ is the exponent that belongs to a cost that grows like the first power of $m$.

:::: figure {#f-rh2-half-balance viz="rh2-half-balance" height="460"}
With a cost that grows like $m$ the best chain has $\sqrt x$ lifts and the exponent is $\tfrac12$, while a cost of $m^2$ would stop at $\tfrac23$. This is a model. In the proof, the limit on $m$ comes from two size checks inside [[t-rh2-long]].

```vizspec
Purpose: Show that the exponent 1/2 is the balance point of a falling and a rising cost.
Scene: Model. Logarithmic axes with the number of lifts m across and the cost up. A gold falling line x/m, a blue rising line m, and a red valley for the sum. A ball lies in the valley. A dial shows the exponent of x at the ball. The balance point is violet.
Controls: Drag the ball along the valley. A slider sets x from 10^2 to 10^12. A toggle changes the blue cost from m to m^2.
Motion: When released, the ball rolls to the minimum. When the toggle is switched, the blue line steepens, the valley moves, and the dial goes from 1/2 to 2/3.
Reader takeaway: One half is where a cost of x/m meets a cost of m.
Data: Exact values of x/m + m and x/m + m^2. The constants in the true proof are left out.
```
::::

In the proof the limit on $m$ is less visible. The bound for one lift, [[eq-rh2-lift-cost]], allows an error of $n_E\,a(\log b)^4/m$ for each dimension. Among the errors that must fit there is one from the determinant of the comparison map, and it is $3\,n_E\,m\,b(\log b)^2$. Since $a = xb$, the condition
$$
3\,n_E\,m\,b(\log b)^2 \le \frac{n_E\,xb\,(\log b)^4}m
$$ {#eq-rh2-size-check}
says that $m^2$ is at most $x$, up to logarithms. This reading of the inequality is ours. Zhou and coauthors traced the limit through the whole proof and found that two checks of this kind, both inside the floor, are the only binding ones [@zhou-2026]. Rubinstein's guide discusses the same balance and the exponent $\tfrac23$ [@rubinstein-2026].

The checks explain why *this* argument stops at $\sqrt x$. They do not explain why the method lands exactly on the true value. We know from [[t-rh2-rh-error]] that no argument can do better, so a method that gives a clean power of $x$ and reaches $\tfrac12$ has reached the end of the road.

## Back to the count at $x$ {#asm-back}

The quantity $\Rem$ is a sum over places of the field $E$. We have to turn it into a sum over primes up to $x$. The weights $\kappa_\tau$ were chosen for this purpose. They take two values. On a set $\Phi_b$ of places, the *$b$-places*, the weight is $b = a/x$. At all other places it is the smaller number $a/x_1$. The places are labelled by residues, the $a$-places lie in the class of 1 modulo $q_0$, and the $b$-places lie in the class of $-1$.

At an $a$-place $\tau$ the divisibility is $\sfin(a, \tau) = \sum_{\nu \le a}\Lambda(\nu)(1 - \chi_K(\nu))(a/\nu - \kappa_{-\nu\tau})_+$. A weight $a/z$ gives the ramp $(a/\nu - a/z)_+$, which is zero once $\nu \ge z$. So a weight is a cut-off. The weight $a/x_1$ counts primes up to $x_1$, and the weight $a/x$ counts them up to $x$. Which cut-off applies to $\nu$ depends on the place $-\nu\tau$. If $\nu \equiv 1 \pmod{q_0}$, then $-\nu\tau$ runs through every $b$-place exactly once as $\tau$ varies over $\Phi_a$, and the remaining values of $\tau$ give other places. If $\nu$ is in any other class, then $-\nu\tau$ is never a $b$-place. Hence only primes that are 1 modulo $q_0$ are ever cut off at $x$.

Counting this way, we find
$$
\Rem = a\Bigl(\#\Phi_b\bigl(R_{q_0}(x) - R_{q_0}(x_1)\bigr) + \#\Phi_a\,R_1(x_1)\Bigr).
$$ {#eq-rh2-rem-identity}

::: why
*Main terms.* The ramp sum over $\nu \equiv 1 \pmod q$ with cut-off $z$ is $a\bigl(R_q(z) + \tfrac{\log z}{\varphi(q)} + c_q\bigr)$, directly from [[eq-rh2-remainder]]. Start with cut-off $x_1$ for all $\nu$ and all $\tau \in \Phi_a$, and then correct the class of 1 for $\#\Phi_b$ values of $\tau$. The constant $c_{q_0}$ occurs with both signs and cancels. The main terms add up to
$$
a\Bigl(\#\Phi_a(\log x_1 + c_1) + \#\Phi_b\,\frac{\log x - \log x_1}{\varphi(q_0)}\Bigr).
$$
On the other side, $\log(a/\bar\kappa) = \log x_1 + \tfrac{\#\Phi_b}{n_E}(\log x - \log x_1)$, because $\#\Phi_b$ of the $n_E$ weights are $a/x$. Since $n_E = \#\Phi_a\cdot\varphi(q_0)$, the number $\#\Phi_a\,s_{\mathrm{main}}$ from [[eq-rh2-expected]] is the same expression. The difference consists of the prime errors alone.
:::

::::: card {#t-rh2-remainder-bound kind="theorem" title="For every $\mathsf d$ of the class, $R_{q_0}(x) \le x^{-1/2+\varepsilon}$ for all large $x$" source="grh-lean"}
:::: statement
Let $q_0$ be a multiple of $18480$, let $\mathsf d$ be a prime with $\mathsf d \equiv q_0/2 - 1 \pmod{q_0}$, and let $\varepsilon > 0$. Then for all sufficiently large $x$
$$
R_{q_0}(x) \le x^{-1/2+\varepsilon}.
$$ {#eq-rh2-remainder-bound}
::::
:::: plain
The error in the count of primes, weighted by the auxiliary prime, is never much larger than $1/\sqrt x$. It may be very negative as far as this theorem knows.
::::
:::: why
This is the target [[eq-rh2-target]], the hypothesis of the criterion that excludes zeros.
::::
:::: idea
Divide the comparison by $m$, use the identity for $\Rem$, and note that the scale $x_1$ is so large that its errors are negligible.
::::
:::: proof
We use [[t-rh2-main]]. By [[eq-rh2-star]] and [[eq-rh2-rem-identity]],
$$
R_{q_0}(x) \le \frac{n_E(\log b)^5}{m\,\#\Phi_b} + R_{q_0}(x_1) - \frac{\#\Phi_a}{\#\Phi_b}R_1(x_1).
$$
The data satisfy $\#\Phi_a \le \#\Phi_b\log b$, and $n_E = \#\Phi_a\cdot\varphi(q_0)$, so $n_E/\#\Phi_b \le \varphi(q_0)\log b$. This gives
$$
R_{q_0}(x) \le \varphi(q_0)\frac{(\log b)^6}m + \abs{R_{q_0}(x_1)} + \log b\cdot\abs{R_1(x_1)},
$$
which is [[eq-rh2-ledger-bound]]. We evaluated it in [[lew-scales]], with the prime number theorem at $x_1$ from [[t-rh2-pnt-window]]. For integers $x$ and small $\varepsilon$ the result is $R_{q_0}(x) \le (64\,\varphi(q_0) + 3)\,x^{-1/2+6\varepsilon}$. Starting from $\varepsilon/12$ in place of $\varepsilon$, the constant is absorbed for large $x$. For real $y$ with integer part $x$, the difference $R_{q_0}(y) - R_{q_0}(x)$ is at most $26/y$, which is negligible.
::::
:::: lean {decl="eventually_primeRemainder_le_rpow" file="src/New/Reduction/OneSidedBound.lean"}
The intermediate bound with three terms is `Data.primeRemainder_le` in the same file.
::::
:::: used
In [[t-rh2-five]], through [[t-rh2-criterion]].
::::
:::::

The bound is one-sided, and that is all we get. The construction shows that there cannot be too many primes with weight 2, because they would make a nonzero number too divisible. It says nothing against there being too few. Landau's lemma turns the one-sided bound into a statement about zeros, and the zeros then control the error in both directions.

## What is borrowed {#asm-inputs}

The new part of the proof is the construction with $m$ lifts and its bookkeeping. It stands on a large body of earlier theorems, and it is right to name them. The table lists the main ones. In the formal proof they are not assumed. Each is proved from the axioms in a form that is sufficient, which is often weaker than the published theorem [@grh-lean].

| Input | Source | What it does here |
| --- | --- | --- |
| Artin reciprocity | Artin, see [@neukirch-ant] | Frobenius acts on CM points |
| Chowla-Selberg formula | [@chowlaselberg1967] | the period $\Omega$ |
| Holomorphic Lefschetz formula | [@atiyahbott1967] | fixed points on Shimura varieties |
| Seesaw pairs | [@kudla1984] | the two chains of lifts |
| Siegel-Weil formula | [@siegel1935; @weil1965] | averages of theta functions |
| Inner product formula | [@rallis1984] | the length of a lift |
| Simple trace formula | Selberg and Arthur | multiplicities of forms |
| Galois representations | [@shin2011; @chenevier-harris2013] | congruences between forms |
| Ribet's method | [@ribet1976] | a congruence gives an extension |
| Class groups | [@mazur-wiles1984; @washington-cyclotomic] | good twists have few extensions |
| $p$-adic comparison | [@bhatt-morrow-scholze2018] | the condition at $\ell$ |
| Kisin modules | [@kisin2006] | integral forms of the same |
| Sets without progressions | [@behrend1946] | existence of the data |
| Zeros of twisted L-functions | [@jutila1975; @heathbrown1995] | the choice of $\mathsf d$ |
| Prime number theorem | [@hadamard1896; @vallee1896; @davenport] | the scale $x_1$ |
| Landau's lemma | [@landau1905] | from one side to zeros |

The names in the middle column are those of the original or standard sources. Some of the formal proofs take shorter routes to the special case they need. The choice of $\mathsf d$, for example, uses the Pólya-Vinogradov inequality in place of the sharper estimates of Jutila and Heath-Brown.

## Five theorems {#asm-theorems}

We can now finish. The formal proof ends with a file of about twenty lines that states five theorems. The first is the Riemann Hypothesis in the words of Mathlib, the public library of formal mathematics.

::::: card {#t-rh2-five kind="theorem" title="All nontrivial zeros of $\zeta$ and of every Dirichlet L-function have real part $\tfrac12$" source="grh-lean"}
:::: statement
1. The Riemann Hypothesis holds, as stated in Mathlib. If $\zeta(s) = 0$, $s \ne 1$, and $s$ is not one of $-2, -4, -6, \dots$, then $\Re s = \tfrac12$.
2. The same statement again, with the exceptions written out in plain terms instead of through Mathlib's definition.
3. Let $\chi$ be a Dirichlet character of any modulus. If $\Re s > \tfrac12$, and if $s \ne 1$ or $\chi$ is not principal, then $L(s, \chi) \ne 0$.
4. If $L(s, \chi) = 0$ and $0 < \Re s < 1$, then $\Re s = \tfrac12$.
5. The same as the fourth statement, for primitive characters.
::::
:::: plain
No zero lies to the right of the critical line. The functional equation then forbids zeros to its left, and what remains is the line itself.
::::
:::: why
These are the statements the whole page was built for. The third is the strongest, and the other four follow from it.
::::
:::: idea
Suppose there is a zero to the right of the line. Choose the parameters so that the criterion applies to it, and get a contradiction.
::::
:::: proof
*Statement 3.* Let $\chi$ have modulus $q$, and suppose $L(\rho, \chi) = 0$ with $\Re\rho > \tfrac12$ and $\rho \ne 1$. Since the Euler product has no zeros for $\Re s > 1$ and $L(1 + it, \chi) \ne 0$ for real $t \ne 0$, we have $\Re\rho < 1$. Let $q_0 = 18480\,q$, and choose $\alpha$ with $\tfrac12 < \alpha < \Re\rho$. Regard $\chi$ as a character modulo $q_0$. This multiplies its L-function by finitely many factors $1 - \chi(p)p^{-s}$, so $\rho$ is still a zero. By [[t-rh2-remainder-bound]] with $\varepsilon = \alpha - \tfrac12$, we have $R_{q_0}(x) \le x^{\alpha-1}$ for all large $x$ and for every prime $\mathsf d$ of the class $q_0/2 - 1$. By [[t-rh2-criterion]] there is no zero with $\Re s > \alpha$ other than possibly $s = 1$. This is a contradiction. The remaining case is $\rho = 1$ with $\chi$ not principal, and there $L(1, \chi) \ne 0$ is Dirichlet's theorem.

*Statements 4 and 5.* Let $\chi$ be primitive. The functional equation relates $L(s, \chi)$ to $L(1 - s, \bar\chi)$ by factors without zeros in the strip. So a zero with $0 < \Re s < \tfrac12$ would give a zero of $L(s, \bar\chi)$ with real part greater than $\tfrac12$, against statement 3. If $\chi$ is not primitive, its L-function is that of a primitive character times finitely many factors $1 - \chi(p)p^{-s}$. These vanish only when $\Re s = 0$, so they add no zeros in the open strip.

*Statements 1 and 2.* The case $q = 1$ is $\zeta$, so statement 4 covers all zeros of $\zeta$ in the open strip. Outside it the only zeros are $-2, -4, -6, \dots$, by [[eq-rh2-functional]] and the results on the line $\Re s = 1$. This gives both statements.
::::
:::: lean {decl="riemannHypothesis" file="src/Main.lean"}
The five names are `riemannHypothesis`, `riemannZeta_eq_zero_re`, `LFunction_ne_zero_of_half_lt_re`, `LFunction_eq_zero_re`, and `LFunction_eq_zero_re_of_isPrimitive`. The statements are in `src/Statements.lean`, and they can be read without reading any proof.
::::
:::: used
[[compression-history]] says what has been checked about these five statements, and by whom.
::::
:::::

The five statements leave some things out. They locate the zeros and say nothing else about them. Whether every zero is simple, and how the zeros are spaced along the line, are separate questions. The case of $\zeta$ is also not easier than the general one. Even for $q = 1$ the proof works with a modulus $q_0 \ge 18480$, with the auxiliary prime $\mathsf d$, and with the full chain of lifts.

::: recap
- Every large term has a twin. The main amount meets the volume of the lifts, the constant $c_1$ meets itself through the period, and the $m$ excesses meet $a\log\mathsf N$.
- What survives is $m\,\Rem \le n_E\,a(\log b)^5$. The factor $m$ stands on one side only.
- A cost $x/m$ and a cost $m$ balance at $m = \sqrt x$, which gives the exponent $\tfrac12$. In the proof the limit comes from two size checks for a single lift.
- $\Rem$ is a combination of prime errors, and only the one at $x$ matters. So $R_{q_0}(x) \le x^{-1/2+\varepsilon}$ for all large $x$ and every $\mathsf d$ of the class.
- With the criterion from Part II and the functional equation, all zeros of $\zeta$ and of every Dirichlet L-function in the open critical strip lie on the critical line.
:::
