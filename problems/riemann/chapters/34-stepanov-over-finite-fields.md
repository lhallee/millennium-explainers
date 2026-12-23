---
id: stepanov-blueprint
title: Where this idea already worked
part: 2
summary: Count points on a curve over a finite field by building one function that vanishes to high order at all of them, and list what the integers would need to copy the argument.
needs: [zeta-and-zeros]
---

::: plain
There is a second world, made of polynomials over a finite field, in which the counterpart of the Riemann Hypothesis has been a theorem since the 1940s. One of its proofs is short. It builds a single function that vanishes many times over at every point we want to count, and then observes that a function cannot vanish more often than its degree allows.
:::

The proof in Part III is a descendant of this argument, and its authors say so [@alpoge-note]. So it pays to see the argument first where every step can be checked by hand. We set up the dictionary between integers and polynomials, turn the counting of points into the counting of fixed points, and run Stepanov's method. The two cards that carry the method are proved in full. The theorem that it leads to is stated for all curves, with a sketch that contains the whole construction for its upper bound. At the end we list the three ingredients that the integers seem to lack.

## Integers and polynomials {#sbp-dictionary}

Let $\FF_q$ be the field with $q$ elements, where $q$ is a power of a prime $p$. In this chapter only, $q$ has this meaning. The polynomials $\FF_q[T]$ behave much like the integers. We can divide with remainder, and every monic polynomial is a product of monic irreducible ones in exactly one way. The size of an integer $n$ is $\log n$, and the size of a polynomial is its degree. Both turn products into sums.

| Integers | Polynomials over $\FF_q$ |
| --- | --- |
| positive integer $n$ | monic polynomial $f$ |
| prime $p$ | monic irreducible polynomial |
| $\log n$ | $\deg f$ |
| $\zeta(s)$ | $\sum_f q^{-s\deg f} = 1/(1 - q^{1-s})$ |

The zeta function in the last row has no zeros at all, because there are exactly $q^d$ monic polynomials of degree $d$ and the sum is a geometric series. Zeros appear when we replace the line by a curve $C$, a set given by polynomial equations and having dimension 1. We assume that $C$ is smooth (it has a tangent line at each point) and projective (its points at infinity are included). Its *genus* $g$ is a nonnegative integer that measures its complexity. A line has $g = 0$, and a curve $y^2 = \text{cubic}$ with three distinct roots has $g = 1$.

Such a curve has a zeta function too. It is built from the numbers of points of $C$ over $\FF_q$ and over its extensions, and it has $2g$ zeros, counted in the variable $q^{-s}$. The statement that they all satisfy $\Re s = \tfrac12$ is equivalent to a bound on the number of points.

::::: card {#t-rh2-hasse-weil kind="theorem" title="A curve has $q + 1$ points, up to an error of at most $2g\sqrt q$" source="weil1948"}
:::: statement
Let $C$ be a smooth projective curve of genus $g$ over $\FF_q$, irreducible over every extension of $\FF_q$. Then
$$
\bigl\lvert \#C(\FF_q) - q - 1\bigr\rvert \le 2g\sqrt q.
$$ {#eq-rh2-hasse-weil}
::::
:::: plain
A curve has about as many points as a line does. The possible excess or deficit is of the order of the square root, and the genus sets the constant.
::::
:::: why
This is the Riemann Hypothesis for curves. The square root here and the square root in [[t-rh2-rh-error]] are the same phenomenon, and here we know how to prove it.
::::
:::: idea
Bound the number of points from above with one well chosen function. Then use a symmetry to turn upper bounds into a lower bound.
::::
:::: sketch {source="bombieri1974"}
Hasse proved the case $g = 1$ [@hasse1936] and Weil the general case [@weil1948]. Stepanov found an elementary route for curves $y^2 = f(x)$ [@stepanov1969], and Bombieri shaped it into the short argument that we follow [@bombieri1974]. A full account is in the appendix of [@rosen2002].

The construction in [[sbp-stepanov]] gives $\#C(\FF_q) \le q + (2g+1)\sqrt q$ when $q$ is a large enough square. For a lower bound, consider a curve $y^2 = f(x)$ with $f$ a cubic and $q$ odd, and choose $c \in \FF_q$ that is not a square. The curve $cy^2 = f(x)$ is its *twist*. For each $x$ with $f(x) \ne 0$, exactly one of the two curves has two points above $x$, and the other has none. If $f(x) = 0$, each has one. Together with one point at infinity on each, the two counts add up to $2q + 2$. An upper bound for the twist is therefore a lower bound for the curve. General curves are handled by a covering that plays the same role.

Finally, the bounds hold over every large extension $\FF_{q^k}$ of even degree, with an error of at most a constant times $q^{k/2}$. The error over $\FF_{q^k}$ is a sum of $k$-th powers of $2g$ fixed complex numbers $\omega_i$, and such a bound for all these $k$ forces $\lvert\omega_i\rvert \le \sqrt q$. Taking $k = 1$ gives the stated constant $2g$.
::::
:::: used
As the model for Part III. No step of the proof for $\zeta$ depends on it.
::::
:::::

Here is the theorem at work on the curve $y^2 = x^3 - x + 1$, which has genus 1 modulo each of these primes.

| $p$ | points | points $- \,(p+1)$ | $2\sqrt p$ |
| ---: | ---: | ---: | ---: |
| 5 | 8 | 2 | 4.47 |
| 7 | 12 | 4 | 5.29 |
| 11 | 10 | -2 | 6.63 |
| 13 | 19 | 5 | 7.21 |

## Points are fixed points {#sbp-frobenius}

How does one get hold of the points with coordinates in $\FF_q$, among the infinitely many points with coordinates in larger fields? There is a map that recognizes them. The *Frobenius map* $\Frob$ raises every coordinate to the power $q$. An element $a$ of a larger field satisfies $a^q = a$ exactly when $a \in \FF_q$, because the polynomial $X^q - X$ has at most $q$ roots and every element of $\FF_q$ is one. So the points of $C$ over $\FF_q$ are the points that $\Frob$ leaves in place.

:::: figure {#f-rh2-frobenius-points viz="rh2-frobenius-points" height="460"}
Frobenius moves every element except those of $\FF_p$, so counting points means counting what stands still.

```vizspec
Purpose: show that the points over F_p are exactly the fixed points of the Frobenius map.
Scene: first view, the field F_{p^2} as a p by p grid of glowing cells, the element a + b w at column b and row a,
  where w^2 is a fixed non-square c. Muted arcs join each element to its image a - b w. The column b = 0, which is
  F_p, is gold. Second view, the points of y^2 = x^3 - x + 1 with both coordinates in F_p on a p by p grid in
  gold, with one point at infinity drawn above the grid, and a readout of the count beside p + 1.
Controls: buttons for p = 5, 7, 11, 13. A play button applies Frobenius once. A toggle changes the view.
Motion: on play the elements of the grid swap along their arcs while the gold column stays still. A second press
  brings everything home.
Reader takeaway: a point has coordinates in F_p exactly when Frobenius does not move it.
Data: arithmetic modulo p. Use c = 2, 3, 2, 2 for p = 5, 7, 11, 13. Check the counts 8, 12, 10, 19, with the point
  at infinity included.
```
::::

The second property of Frobenius is the engine of the method.

::::: card {#t-rh2-frobenius-free kind="lemma" title="Composing with Frobenius is the same as taking a $q$-th power"}
:::: statement
Let $h$ be a polynomial, or a quotient of polynomials, with coefficients in $\FF_q$. Then at every point $P$ where $h$ is defined,
$$
h(\Frob P) = h(P)^q.
$$ {#eq-rh2-frobenius}
In particular $h(\Frob P) = h(P)$ if $P$ has coordinates in $\FF_q$.
::::
:::: plain
Moving the point by Frobenius and then evaluating gives the same answer as evaluating first and then raising to a power.
::::
:::: why
A $q$-th power has two faces. As a function it has very high order of vanishing wherever it vanishes at all. At the points we count, it equals the function $h$ itself, whose degree is $q$ times smaller. So we can impose conditions on the small function and collect the reward from the large one.
::::
:::: idea
In characteristic $p$, taking $q$-th powers respects addition, and it does not move the coefficients.
::::
:::: proof
In a field of characteristic $p$ we have $(u + v)^p = u^p + v^p$, because the binomial coefficients $\binom pi$ with $0 < i < p$ are divisible by $p$. Repeating this gives $(u + v)^q = u^q + v^q$. For a polynomial $h = \sum_i a_i X^i$ with $a_i \in \FF_q$ we have $a_i^q = a_i$, so
$$
h(X)^q = \sum_i a_i^q X^{iq} = \sum_i a_i (X^q)^i = h(X^q).
$$
The same computation works in several variables, and for quotients we divide. If $P$ has coordinates in $\FF_q$, then $\Frob P = P$, which gives the last claim.
::::
:::: example
Over $\FF_3$ take $h(X) = X^2 + 2$. Then $h(X)^3 = X^6 + 8 = X^6 + 2 = h(X^3)$.
::::
:::: used
In the construction below. For theta functions its counterpart is a congruence modulo a prime, which Part III proves.
::::
:::::

## Vanish to high order, stay low in degree {#sbp-stepanov}

A polynomial of degree $D$ has at most $D$ roots. If we know that each root is repeated $\mu$ times, it has at most $D/\mu$ distinct roots. We say that a function *vanishes to order* $\mu$ at a point if it behaves there like the $\mu$-th power of a local coordinate, or vanishes even faster.

::::: card {#t-rh2-stepanov-count kind="theorem" title="Vanishing to order $\mu$ divides the possible number of zeros by $\mu$"}
:::: statement
Let $f$ be a nonzero polynomial of degree $D$ in one variable over a field, or a nonzero rational function on a smooth projective curve whose poles, counted with multiplicity, number $D$. If $f$ vanishes to order at least $\mu \ge 1$ at $N$ distinct points, then
$$
N \le \frac D\mu.
$$ {#eq-rh2-stepanov-count}
::::
:::: plain
A function has a fixed supply of zeros, set by its degree. If it must spend $\mu$ of them at each point, it can afford only $D/\mu$ points.
::::
:::: why
It converts the existence of one good function into an upper bound for a count. The count never has to be examined point by point.
::::
:::: idea
Zeros, counted with their orders, cannot exceed the degree.
::::
:::: proof
For a polynomial, let the points be $r_1, \dots, r_N$. Vanishing to order $\mu$ at $r_i$ means that $(X - r_i)^\mu$ divides $f$. These $N$ factors are pairwise coprime, so their product divides $f$. The product has degree $\mu N$ and $f \ne 0$, so $\mu N \le D$.

On a smooth projective curve, a nonzero rational function has as many zeros as poles when both are counted with multiplicity [@hartshorne1977, II.6]. The $N$ points account for at least $\mu N$ zeros, and there are $D$ poles, so $\mu N \le D$.
::::
:::: example
The polynomial $f = (X^5 - X)^3$ over $\FF_5$ has degree 15 and vanishes to order 3 at each of the 5 elements of $\FF_5$. The bound $15/3 = 5$ is attained.
::::
:::: used
In the construction that follows. The counterpart for integers is [[l-rh2-multiplicity]].
::::
:::::

Both conditions on $f$ are necessary. The function must not be 0, and its degree must be small compared with $\mu$ times the number of points. If we impose vanishing by brute force, each condition costs one degree of freedom, and nothing is gained. Frobenius is what makes the conditions cheap. Here is Bombieri's construction, for $q = r^2$ a square with $q > (g+1)^4$. (In this chapter $r = \sqrt q$. In Part III the letter $r$ is a rank.)

::: steps
1. Fix a point $P_0$ of $C$ over $\FF_q$. (If there is none, there is nothing to bound.) For an integer $A \ge 0$ let $\mathcal L(A)$ be the space of functions over $\FF_q$ whose only pole is at $P_0$, of order at most $A$. The Riemann-Roch theorem says that its dimension is at least $A + 1 - g$, with equality when $A \ge 2g - 1$ [@hartshorne1977, IV.1].
2. Put $A = r - 1$ and $B = r + 2g$, and choose a basis $s_1, s_2, \dots$ of $\mathcal L(B)$ whose members have distinct pole orders at $P_0$.
3. Look for functions $a_i \in \mathcal L(A)$, not all zero, with
   $$
   \sum_i a_i^{\,r}\,s_i = 0.
   $$ {#eq-rh2-bombieri-condition}
4. Define the function
   $$
   f = \sum_i a_i^{\,r}\,(s_i \circ \Frob) = \sum_i a_i^{\,r}\,s_i^{\,q}.
   $$ {#eq-rh2-bombieri-function}
:::

*The functions $a_i$ exist.* The unknowns form a space of dimension at least $(r - g)(r + g + 1)$. The left side of [[eq-rh2-bombieri-condition]] lies in $\mathcal L(rA + B)$, of dimension $r^2 + g + 1$. The surplus is
$$
(r - g)(r + g + 1) - (r^2 + g + 1) = r - (g+1)^2 > 0.
$$
The map from $(a_i)$ to $\sum_i a_i^r s_i$ is additive, because $r$ is a power of $p$. It goes from a finite group to a smaller one, so two different inputs have the same image, and their difference is the solution we want.

*It is not zero.* The term $a_i^r s_i^q$ has a pole at $P_0$ of order $q$ times the pole order of $s_i$, plus a number between 0 and $rA$. Since $rA < q$, different terms have different pole orders, and they cannot cancel.

*It vanishes to high order.* At a point $P \ne P_0$ over $\FF_q$ we have $\Frob P = P$, so $f(P) = \sum_i a_i(P)^r s_i(P) = 0$ by [[eq-rh2-bombieri-condition]]. And $f$ is the $r$-th power of $\sum_i a_i s_i^{\,r}$. An $r$-th power that vanishes at a point vanishes there to order at least $r$.

*Its degree is small.* The only pole is at $P_0$, of order at most $rA + qB$. By [[t-rh2-stepanov-count]],
$$
\#C(\FF_q) \le 1 + \frac{rA + qB}{r} = 1 + A + rB = q + (2g+1)\sqrt q.
$$ {#eq-rh2-bombieri-bound}

One condition was imposed, that a single function be zero. It bought $r = \sqrt q$ orders of vanishing at every rational point at once.

::: example
Take $g = 1$ and $q = 25$, so that $r = 5$. There are at least $4 \cdot 7 = 28$ unknown coefficients and $25 + 2 = 27$ equations, which leaves a surplus of 1. The bound is $25 + 15 = 40$. The true maximum for genus 1 over $\FF_{25}$ is $36 = 25 + 1 + 10$, as [[eq-rh2-hasse-weil]] predicts.
:::

Why is the square root the natural answer? We can see it in a model that keeps only the shape of the trade and drops the constants. Vanishing to order $\mu$ lets a budget of size about $q$ be shared by $\mu$, and the genus adds a cost that grows with $\mu$. The excess behaves like
$$
\frac q\mu + g\mu.
$$ {#eq-rh2-model-budget}
The first term falls and the second rises. They are equal at $\mu = \sqrt{q/g}$, where the sum has its minimum, $2\sqrt{gq}$. For $q = 121$ and $g = 1$ the best order is 11 and the cost is 22. For $q = 10{,}000$ it is 100 and the cost is 200. This model is ours, for orientation. The proof is the construction above.

:::: figure {#f-rh2-stepanov-dial viz="rh2-stepanov-dial" height="440"}
Higher contact at each point saves degree, higher degree costs it back, and the best trade has order near $\sqrt{q/g}$. This is a model.

```vizspec
Purpose: show the trade between the order of vanishing and the degree in Stepanov's method.
Scene: left, the graph of a function that touches a horizontal axis at five gold points, flatter as mu grows (draw
  the product of (x - r_i) raised to an even power, rescaled to unit height). Right, axes with mu from 1 to 60
  horizontally: the falling curve q/mu in gold, the rising line g mu in blue, their sum in red, and a violet
  vertical line at mu = sqrt(q/g) with a violet dot at the minimum.
Controls: drag the point on the red curve to set mu. Sliders for q (25 to 1000) and g (1 to 4).
Motion: as mu grows the graph on the left flattens at its contact points, and the readout gives q/mu, g mu, and
  the sum.
Reader takeaway: the minimum of the sum is 2 sqrt(g q), so a square root comes from balancing two costs.
Data: formulas only. Check that q = 121, g = 1 gives mu = 11 and sum 22. Label the figure as a model.
```
::::

Keep this picture in mind. In Part III the order of vanishing becomes a number $m$ of repetitions, the quantity $q$ becomes the length $x$ of a sum over primes, and the balance point is again a square root, $m = \sqrt x$.

## What the integers lack {#sbp-gap}

To copy the argument for $\zeta$ we want one integer in place of one function, and prime powers in place of points. A function that vanishes to order $\mu$ at a point becomes an integer that is divisible by $p^\mu$. Three parts are missing.

- *A Frobenius.* There is no map on the integers whose fixed points are the primes, and nothing that raises to a $p$-th power for all primes $p$ at once.
- *A derivative.* The order of vanishing of a function is read off from its derivatives. An integer is a constant, and there is no variable to differentiate in.
- *A degree.* The number of zeros of a function is bounded by its degree. For an integer we need a size that bounds its divisors.

The third part is the easiest. A nonzero integer has absolute value at least 1, and if many prime powers divide it, it is at least as large as their product. So $\log$ of the size plays the role of the degree. In a number field one adds the logarithms over all the ways to embed the field in the complex numbers. This is the *product formula*, and it is exact.

The first two come from theta functions, series such as $\sum_\lambda e^{-\pi\lvert\lambda\rvert^2 + \lambda z}$ over a lattice. They have a variable $z$, so we can differentiate. For lattices with complex multiplication, which means that multiplication by certain complex numbers maps the lattice into itself, there is a Frobenius for each prime $p$ of a suitable kind. In place of [[eq-rh2-frobenius]] one has a congruence between $\theta(\pi_p z)$ and a power of $\theta(z)$ modulo a prime above $p$, where $\pi_p$ is a complex number attached to $p$. It holds for all these primes simultaneously, for one and the same series. This is what replaces the missing map.

| Curves | This proof |
| --- | --- |
| function $f$ | algebraic number made from derivatives of theta functions |
| point of $C$ | prime power $p^h$ |
| vanishing to order $\mu$ | divisibility, gained once for each of $m$ lifts |
| degree | logarithm of the size |
| $\Frob$ | multiplication by $\pi_p$ |
| zeros $\le$ degree | product formula |

::: warning
The table is a guide to the roles that the pieces play. It is not a theorem that carries one proof to the other, and the constructions behind the right column are quite different from those on the left. In particular the genus has no exact counterpart.
:::

One more difference deserves a sentence. On a curve the bound from above was completed by a twist, which gave the bound from below. For $\zeta$ we do not need that step, because [[one-side-enough]] shows that the upper bound suffices.

::: recap
- For curves over $\FF_q$ the Riemann Hypothesis is the bound $\lvert\#C(\FF_q) - q - 1\rvert \le 2g\sqrt q$, and it is a theorem.
- Points over $\FF_q$ are the fixed points of $\Frob$, and composing with $\Frob$ is taking a $q$-th power.
- A nonzero function of degree $D$ that vanishes to order $\mu$ at $N$ points has $N \le D/\mu$. Frobenius makes order $\sqrt q$ affordable.
- The integers need substitutes for Frobenius, the derivative, and the degree. Theta functions supply the first two, and the logarithm of the size supplies the third.
- [[landau-windows]] states the exact inequality about primes that we need, and [[two-sizes]] runs the integer version of the counting argument in its oldest form.
:::
