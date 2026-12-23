---
id: rank-one-wall
title: What was known for 40 years
part: 2
summary: Construct one canonical point from modularity, use it to prove the rank conjecture when the order of vanishing is 0 or 1, and see why the same point is useless from order 2 on.
needs: [selmer-and-sha]
---

::: plain
In the 1980s mathematicians learned to build one special rational point on an elliptic curve, and to measure it with the L-function. When the L-function vanishes at most once at the center, this one point is enough to prove the rank conjecture. When it vanishes twice or more, the special point collapses and tells
us nothing. That was the state of the subject for about 40 years.
:::

Chapter [[selmer-and-sha]] ended with a missing link. The rank and the Selmer groups live on one side, and the L-function on the other. What could connect them? The first successful answer was to make a point out of the same modular form that continues the L-function. This chapter follows that answer to its natural end.

## The first bridge, in order zero {#ro-order-zero}

The simplest case of the rank conjecture says that if $L(E,1)\ne0$, then $E(\QQ)$ is finite. The first general result in this direction concerned curves with extra symmetry.

:::: definition {#d-ro-cm title="Complex multiplication"}
An elliptic curve has complex multiplication if, over the complex numbers, it has endomorphisms other than multiplication by integers. An example is $y^2=x^3-n^2x$, with the endomorphism $(x,y)\mapsto(-x,iy)$, whose square is multiplication by $-1$.
::::

:::: theorem {#t-ro-cw title="Coates and Wiles" source="coates-wiles1977"}
Let $E/\QQ$ have complex multiplication by the full ring of integers of an imaginary quadratic field. If $L(E,1)\ne0$, then $E(\QQ)$ is finite.
::::

This is the result that proves one half of the test for congruent numbers in [[t-tc-tunnell]]. If $E_n$ has a point of infinite order, then $L(E_n,1)=0$. For $n=1$ we have $L(E_1,1)\ne0$, which agrees with the descent in [[t-ss-one]].

The theorem excludes points. It cannot produce them. For the converse direction, from a zero of the L-function to a point, somebody has to construct a point.

## Passing to a quadratic field {#ro-twist}

The construction does not work over $\QQ$ directly. It works over an imaginary quadratic field $K=\QQ(\sqrt D)$, where $D<0$ is the discriminant. What happens to ranks and L-functions when we enlarge $\QQ$ to $K$?

:::: definition {#d-ro-twist title="Quadratic twist"}
For $E:y^2=x^3+Ax+B$, the twist $E^D$ is the curve $Dy^2=x^3+Ax+B$. A rational point $(x,y)$ on $E^D$ gives the point $(x,y\sqrt D)$ on $E$ with coordinates in $K$. Complex conjugation sends this point to its negative.
::::

Every point $P\in E(K)$ satisfies $2P=(P+\bar P)+(P-\bar P)$. The first summand is fixed by conjugation and lies in $E(\QQ)$. The second is negated and comes from $E^D(\QQ)$. So up to finite groups $E(K)$ is made of the two rational groups, and
$$
\rank E(K)=\rank E(\QQ)+\rank E^D(\QQ).
$$ {#eq-ro-rank}
The L-functions follow the same pattern:
$$
L(E/K,s)=L(E,s)\,L(E^D,s).
$$ {#eq-ro-product}
To see this at a good prime $p$ not dividing $D$, note that the twist has $a_p(E^D)=\pm a_p(E)$, with the sign $+$ if $p$ splits in $K$ and $-$ if it stays prime. In the first case we get the factor of $E$ twice, once for each prime of $K$ above $p$. In the second case the product of the two factors is
$$
(1-a_pT+pT^2)(1+a_pT+pT^2)=1-(a_p^2-2p)T^2+p^2T^4,\qquad T=p^{-s},
$$
and $a_p^2-2p$ is $a_{p^2}$ in the sense of [[p-cm-recurrence]], which counts points over $\FF_{p^2}$. By [[eq-ro-product]] the orders of vanishing at $s=1$ add.

Now we impose a condition on $K$ that makes the construction possible.

:::: definition {#d-ro-heegner title="Heegner hypothesis"}
The field $K$ satisfies the Heegner hypothesis for $E$ if every prime dividing the conductor $N$ splits in $K$.
::::

The hypothesis has a consequence for the sign. The function $L(E/K,s)$ has its own functional equation about $s=1$, and under the Heegner hypothesis its sign is $-1$ [@gross-zagier1986]. As in [[p-lf-parity]], the total order
$$
\ord_{s=1}L(E/K,s)=\ord_{s=1}L(E,s)+\ord_{s=1}L(E^D,s)
$$ {#eq-ro-total}
is odd. So it is at least 1, and $L(E/K,1)=0$ in every case. If the rank conjecture is true, $E(K)$ must contain a point of infinite order whenever the hypothesis holds. That is an invitation to look for one.

## A point that comes for free {#ro-heegner}

Heegner had the idea in 1952, in work on a different problem [@heegner1952]. The upper half-plane is full of special points, namely the solutions $\tau$ of quadratic equations with integer coefficients. Modular functions take algebraic values there. Feed such a $\tau$ into a map to an elliptic curve, and an algebraic point comes out.

Modularity supplies the map. The modular curve $X_0(N)$ is the upper half-plane, folded up by the group $\Gamma_0(N)$ and completed by finitely many points. Its points correspond to pairs of elliptic curves with a map between them whose kernel is cyclic of order $N$. The form of [[t-lf-modularity]] gives a map
$$
\pi:X_0(N)\to E
$$ {#eq-ro-param}
defined over $\QQ$, called the modular parametrization.

:::: definition {#d-ro-point title="Heegner point"}
Let $K$ satisfy the Heegner hypothesis. Then there is an ideal $\mathfrak n$ in the ring of integers $\mathcal O_K$ with $\mathcal O_K/\mathfrak n\cong\ZZ/N\ZZ$. The map $\CC/\mathcal O_K\to\CC/\mathfrak n^{-1}$ is a point of $X_0(N)$. It is defined over a finite extension $H$ of $K$, the Hilbert class field. The Heegner point is the sum of the conjugates of its image,
$$
y_K=\Tr_{H/K}\,\pi\left(\CC/\mathcal O_K\to\CC/\mathfrak n^{-1}\right)\in E(K).
$$ {#eq-ro-point}
::::

This is where the hypothesis enters. If each prime factor of $N$ splits, we can pick one of the two primes above it, and the product of the choices is $\mathfrak n$. No search is involved. We write down $y_K$ from $N$ and $D$, and all that remains is one question. Is it of infinite order, or is it torsion?

The canonical height of chapter [[rational-points]] is the right instrument, since $\hhat(y_K)=0$ exactly for torsion points, by [[t-rp-height]]. Gross and Zagier computed this height and found the L-function.

::::: card {#t-ro-gz kind="theorem" title="The derivative of the L-function is the height of the Heegner point" source="gross-zagier1986"}
:::: statement
Let $E/\QQ$ be an elliptic curve and let $K$ satisfy the Heegner hypothesis. Then
$$
L'(E/K,1)=\alpha\;\hhat(y_K)
$$ {#eq-ro-gz}
with an explicit number $\alpha>0$ that depends on $E$ and $K$. In particular $y_K$ has infinite order if and only if $L'(E/K,1)\ne0$.
::::
:::: plain
The slope of the L-function at the center is a positive multiple of the size of one specific point. If the slope is not zero, the point is not torsion, and the curve has infinitely many points over the quadratic field.
::::
:::: why
It was the first theorem that turned an analytic fact into a rational point. It also makes it possible to prove that a derivative is exactly zero, by checking that a point is torsion.
::::
:::: idea
Both sides are expanded into the coefficients of a modular form of weight 2 and level $N$. The analytic side comes from an integral formula for $L(E/K,s)$. The geometric side is a sum of intersection numbers of Heegner points, one for each prime and one for the real place. The two lists of coefficients agree.
::::
:::: sketch {loc="Theorem I.6.3"}
Rankin's method writes $L(E/K,s)$ as an integral of $f$ against a product of a theta series of $K$ and an Eisenstein series. Differentiating at $s=1$ and projecting gives a cusp form whose $m$-th coefficient is explicit. On the other side, one takes the height pairing of a Heegner point on $X_0(N)$ with its image under the $m$-th Hecke operator. Heights
decompose into local contributions, and each is computed. The results match for all $m$ prime to $N$, which determines the form. The contribution of $E$ is then isolated by projecting to $f$.
::::
:::: example
Take the curve of conductor 37 and $K=\QQ(\sqrt{-7})$. Since $-7\equiv30\equiv17^2\bmod37$, the prime 37 splits. We have $L'(E,1)=0.306000$ and $L(E^{-7},1)=1.853076$, so $L'(E/K,1)=0.567041$. The explicit constant is the area integral $\iint\abs{\omega\wedge\bar\omega}=14.67627$ divided by $\sqrt7$, where the height is taken over $K$ and in the scale of the
pairing. This gives the height $0.567041\cdot\sqrt7/14.67627=0.102223$. The pairing of the generator $P=(0,0)$ with itself is $0.0511114$ over $\QQ$, and twice that, $0.102223$, over $K$. So $y_K=\pm P$. The construction finds the generator.
::::
:::: used
Used in [[t-ro-low]] and, in the negative direction, in [[p-ro-wall]].
::::
:::::

Buhler, Gross, and Zagier used the formula in this second way for conductor 5077. A Heegner point is seen to be torsion there, and it follows that a derivative vanishes exactly. That is how $\ran=3$ was proved for this curve [@bgz1985].

## One point controls everything {#ro-kolyvagin}

A point of infinite order gives $\rank E(K)\ge1$. Why should there be no other independent points? Kolyvagin's answer was that $y_K$ is not alone.

::::: card {#t-ro-kolyvagin kind="theorem" title="If the Heegner point is not torsion, it is the only direction" source="kolyvagin1990"}
:::: statement
Let $K$ satisfy the Heegner hypothesis for $E/\QQ$. If $y_K$ has infinite order, then $\rank E(K)=1$ and $\Sha(E/K)$ is finite.
::::
:::: plain
One good point does more than exist. Its many relatives over larger fields obstruct every other candidate, so that no second independent point and no infinite family of hidden obstructions is possible.
::::
:::: why
It gives an upper bound for the rank from a single point, and with it the first proofs that $\Sha$ is finite for curves over $\QQ$, together with results of Rubin for complex multiplication [@rubin1987].
::::
:::: idea
There is a Heegner point $y_n$ for each suitable integer $n$, defined over a larger field, and the points are tied to each other by the numbers $a_\ell$. Each of them yields a class that is trivial at almost all primes. Pairing such a class with a Selmer class gives a relation, and there are enough relations to leave only one direction free.
::::
:::: sketch {source="gross1991"}
For a prime $\ell$ that stays prime in $K$ and does not divide $n$, the points satisfy the trace relation $\Tr(y_{n\ell})=a_\ell\,y_n$. A system of points with such relations is called an Euler system. Fix a large prime power $M$ and restrict to primes $\ell$ with $M\mid\ell+1$ and $M\mid a_\ell$. A combination of the conjugates of $y_n$ is then fixed by the Galois
group modulo $M$ and defines a class in $H^1(K,E[M])$. This class satisfies the Selmer conditions away from $n$. By global duality, the sum over all places of the local pairings between it and a Selmer class is zero, so the pairing at the primes dividing $n$ is constrained. Choosing the primes $\ell$ with Chebotarev's theorem bounds the Selmer group modulo the
class of $y_K$, with a bound that does not depend on $M$ [@kolyvagin1989].
::::
:::: example
For conductor 37 and $K=\QQ(\sqrt{-7})$ the point $y_K=\pm(0,0)$ has infinite order. So $\rank E(K)=1$. By [[eq-ro-rank]] the twist by $-7$ has rank 0, in agreement with $L(E^{-7},1)=1.853076\ne0$.
::::
:::: used
Used in [[t-ro-low]].
::::
:::::

We can now assemble the pieces. The rank conjecture is about $\QQ$ and the construction is about $K$, so we need a good choice of $K$.

::::: card {#t-ro-low kind="theorem" title="The rank conjecture holds when $L(E,s)$ vanishes to order at most 1" source="kolyvagin1990"}
:::: statement
Let $E/\QQ$ be an elliptic curve with $\ran\le1$. Then $\ralg=\ran$, and $\Sha(E/\QQ)$ is finite.
::::
:::: plain
If the L-function does not vanish at the center, there are finitely many rational points. If it vanishes exactly once, there is exactly one independent point.
::::
:::: why
From about 1990 until 2026 this was the strongest general result on the rank conjecture that started from the L-function. It covers all curves for which the central value or the central slope can be shown to be nonzero.
::::
:::: idea
Choose a quadratic field so that the twist adds as little vanishing as possible. Then the total order is exactly 1, the Heegner point has infinite order, and everything over $K$ is known. Complex conjugation decides whether the point belongs to $E$ or to its twist.
::::
:::: proof
We use the cited theorems as given.

Step 1. Let $\varepsilon$ be the sign of $E$. If $\ran=1$, then $\varepsilon=-1$, and by [[eq-ro-total]] every twist $E^D$ with the Heegner hypothesis has even order. There is such a $D$ with $L(E^D,1)\ne0$. If $\ran=0$, then every such twist has odd order, and there is one with $L'(E^D,1)\ne0$. Both existence statements are theorems on quadratic twists
[@bump-friedberg-hoffstein1990] [@murty-murty1991]. In both cases the total order is 1.

Step 2. So $L'(E/K,1)\ne0$. By [[t-ro-gz]] the point $y_K$ has infinite order, and by [[t-ro-kolyvagin]] $\rank E(K)=1$ and $\Sha(E/K)$ is finite.

Step 3. Complex conjugation maps $y_K$ to $-\varepsilon y_K$ up to torsion. If $\varepsilon=-1$, a multiple of $y_K$ is fixed and lies in $E(\QQ)$. Then $\rank E(\QQ)=1=\ran$. If $\varepsilon=1$, a multiple of $y_K$ is negated and comes from $E^D(\QQ)$. Then $\rank E^D(\QQ)=1$, and [[eq-ro-rank]] leaves $\rank E(\QQ)=0=\ran$.

Step 4. The kernel of $\Sha(E/\QQ)\to\Sha(E/K)$ is contained in $H^1(\Gal(K/\QQ),E(K))$, which is finite because $E(K)$ is finitely generated and the group is killed by 2. So $\Sha(E/\QQ)$ is finite.
::::
:::: example
For conductor 11 the value $L(E,1)=0.253842$ is not zero, so the rank is 0, and the five torsion points are all the rational points. For conductor 37 the order is 1, so the rank is 1. For conductors 389 and 5077 the theorem says nothing.
::::
:::: used
Contrasted with [[p-ro-wall]]. The new proof in Part III does not go through it.
::::
:::::

## The wall {#ro-wall}

It is tempting to hope that a better choice of $K$ handles order 2. It does not, and the reason takes three lines.

:::: proposition {#p-ro-wall title="From order two on, every Heegner point is torsion"}
Let $\ran\ge2$. Then for every $K$ that satisfies the Heegner hypothesis, $y_K$ is a torsion point.
::::

::: proof
By [[eq-ro-total]] the total order is at least $\ran\ge2$, and it is odd. Hence it is at least 3. So $L'(E/K,1)=0$, and [[t-ro-gz]] gives $\hhat(y_K)=0$. A point of height 0 is torsion.
:::

The curve of conductor 389 shows how sharp this is. It has two independent rational points, $(0,0)$ and $(-1,1)$. The method constructs infinitely many canonical points, one for each field $K$, and all of them are torsion. The curve is richer, and the construction sees less.

:::: figure {#f-ro-wall viz="bsd-rank-one-wall" height="420"}
When the order at the center is two or more, every Heegner point in this construction is torsion, so it finds no direction at all.

```vizspec
Purpose: show why the Heegner point method stops.
Scene: two stacks of blocks, one for the order of E and one for the order of its twist. Their sum feeds a needle that shows the height of y_K as a gold point above a floor.
  A tall violet wall stands after order 1 of E.
Math: L(E/K,s) = L(E,s) L(E^D,s), so orders add. Under the Heegner hypothesis the total k is odd. Gross-Zagier: L'(E/K,1) is a positive multiple of the height of y_K.
  So k = 1 gives a positive height, and k >= 3 gives height 0.
Controls: order of E from 0 to 4. Order of the twist, restricted to the parity that keeps the total odd.
Motion: when the total passes from 1 to 3, the point falls to the floor and turns into a hollow ring marked "torsion".
Colors: blue orders, gold Heegner point, red ring, violet wall.
Default state: order of E equal to 1, order of the twist equal to 0. The point is high, and the example is conductor 37 with K = Q(sqrt(-7)), height 0.102223 over K.
Checks: the pairs (1,0) and (0,1) give a point of infinite order. All pairs with order of E at least 2 give a torsion point. So does (0,3) and (1,2).
Reader takeaway: a single point can carry the case of order one and nothing beyond it.
```
::::

Here is a picture of our own for the situation. A Heegner point is a searchlight with one beam. If there is one direction to find, the beam finds it. If there are two, the construction would have to prefer one of them, and nothing in its symmetric definition does. The beam goes out. The picture is only a memory aid, and [[p-ro-wall]] is the actual reason.

::: aside
The table has gaps on the near side as well. If the twist has order 3 while $\ran=0$, the point is torsion too. That is why the nonvanishing theorems for twists in Step 1 were needed.
:::

## Coming from the other side {#ro-converse}

After 1990 progress came from the Selmer group. Suppose we do not know the order of vanishing but we have computed a Selmer corank. Can we get back to the L-function?

For small corank the answer was found to be yes in many cases. Results of this kind are called converse theorems, because they reverse the direction of Kolyvagin's argument. Skinner proved one for curves of rank 1 with finite $\Sha$, under technical conditions [@skinner2020], and Zhang proved one through a study of Kolyvagin's classes [@zhang2014]. Kato had earlier bounded Selmer
groups from the L-function by a different Euler system [@kato2004]. In 2026 the conditions were removed for coranks 0 and 1, and the leading-term formula was obtained along with them [@openai-low-corank, Theorem 1.1, p. 3].

All these theorems share the number 1. The list of what was known before December 2026 and the list of what remained unknown can be put side by side. An entry "unknown" means that no general theorem was available, although single curves such as conductor 389 could be treated by finding points.

| $\ran$ | $\ralg\le\ran$ | $\ran\le\ralg$ | canonical point |
| :--- | :--- | :--- | :--- |
| 0 | known | trivial | belongs to the twist |
| 1 | known | known | generates a subgroup of finite index |
| 2 or more | unknown | unknown | torsion |

How does one prove $\ralg=\ran$ in the last row if no point can be written down? The new proof gives up the search for a canonical point [@openai-bsd, Section 1.2]. It does not say where the points are. It compares how many directions there are on each side, by two separate inequalities, and Part III begins with the tools for that count.

::: recap
Over a quadratic field $K$ with the Heegner hypothesis, modularity gives a canonical point $y_K$, and Gross and Zagier showed that $L'(E/K,1)$ is a positive multiple of its height. Kolyvagin showed that a nontorsion $y_K$ is the only direction. Together with theorems on twists this proves $\ralg=\ran$ when $\ran\le1$. If $\ran\ge2$, the total order over
$K$ is at least 3, the derivative vanishes, and all these points are torsion. A proof in higher rank has to count directions without exhibiting them.
:::
