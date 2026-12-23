---
id: across-dimensions
title: The same question in every dimension
part: 4
summary: After this chapter you can say for each dimension whether the topological and the smooth Poincare conjecture hold, explain why the two can differ, and state what was announced about dimension four in December 2026 and in which form it was checked.
needs: [finite-extinction]
---

::: plain
Ask the same question in each dimension. Is a space that looks like a sphere to a topologist really a sphere? If "really" means up to a continuous change of coordinates, the answer is yes in every dimension. If it means up to a smooth change of coordinates, the answer changes with the dimension. In dimension three it is yes. In dimension seven it is no, and there are 28 different smooth spheres, counted with orientation. Dimension four resisted every method the longest, and in December 2026 the answer was announced to be no, with infinitely many exceptions.
:::

The proof of Part III belongs to dimension three. This chapter surveys the neighbors. It has two halves. The first is history that has been checked many times. The second reports results that are less than three weeks old at the time of writing, and we say at each step what they rest on.

## The right question {#s-ad-question}

In dimension three it was enough to ask that every loop contracts. In higher dimensions this is too weak. The product $S^2 \times S^2$ is closed and simply connected, and it is not a sphere, since it contains a two-sphere that cannot be contracted. The correct hypothesis is that of [[d-ts-homotopy-sphere]]: $M$ is a closed manifold homotopy equivalent to $S^n$. There are then two questions for each $n$.

:::: definition {#d-ad-questions title="the topological and the smooth Poincare conjecture in dimension n"}
The *topological* conjecture says that every closed topological $n$-manifold homotopy equivalent to $S^n$ is homeomorphic to $S^n$. The *smooth* conjecture says that every closed smooth $n$-manifold homotopy equivalent to $S^n$ is diffeomorphic to $S^n$. A smooth manifold that is homeomorphic but not diffeomorphic to $S^n$ is an *exotic sphere*.
::::

For $n \le 3$ the two questions have the same answer, because every topological manifold has exactly one smooth structure [[t-wd-moise]]. From dimension four on they separate.

## High dimensions: more room {#s-ad-high}

It is a surprise that the problem becomes easier in dimensions five and up. The reason was given in [[t-wd-general-position]]. There is room to push two-dimensional disks off each other, and so to simplify a manifold by moving its building blocks. Smale used this in 1961 [@smale-1961]. His main tool can be stated in one sentence. If a compact simply connected manifold $W$ of dimension at least $6$ has two boundary components, and $W$ contracts onto each of them, then $W$ is a product of one of them with an interval. This is the *h-cobordism theorem* [@milnor-hcob].

:::: theorem {#t-ad-smale title="In dimensions five and up a homotopy sphere is homeomorphic to the sphere" source="smale-1961"}
Let $n \ge 5$. Every closed manifold homotopy equivalent to $S^n$ is homeomorphic to $S^n$.
::::

::: sketch {source="milnor-hcob" loc="the h-cobordism theorem and its corollaries, for smooth manifolds of dimension at least 6"}
Remove two disjoint small balls from $M$. What is left has two boundary spheres $S^{n - 1}$ and contracts onto each of them. By the h-cobordism theorem it is $S^{n - 1} \times [0, 1]$. Put one ball back, and the result is a larger ball. So $M$ is made of two balls, glued along their boundary by some diffeomorphism $\phi$ of $S^{n - 1}$.

Extend $\phi$ to a homeomorphism of the whole ball by working on each concentric sphere separately, $\Phi(ru) = r\phi(u)$. This gives a homeomorphism from $M$ to the standard union of two balls [[eq-ts-two-balls]], which is $S^n$. Dimension $5$ needs a further argument.
:::

Smale assumed a smooth structure. Stallings gave another proof in the same period [@stallings-1960], and Newman removed the smoothness assumption in 1966 [@newman-1966].

Look at the last step again. The map $\Phi$ is continuous at the center of the ball, but it is not smooth there unless $\phi$ is linear. So the argument proves the topological statement and stops short of the smooth one. This is no weakness of the method. The gluing map $\phi$ is where an exotic sphere hides.

## Milnor's discovery {#s-ad-milnor}

In 1956 Milnor found smooth 7-manifolds that are homeomorphic to $S^7$ and not diffeomorphic to it [@milnor-1956]. They are bundles with fiber $S^3$ over $S^4$. Nobody had expected that a sphere could carry two different kinds of calculus.

With Kervaire he then organized the exotic spheres [@kervaire-milnor]. Two oriented smooth homotopy spheres can be added by connected sum. For $n \ge 5$ the diffeomorphism classes form a finite abelian group, called $\Theta_n$, whose zero is the standard sphere. Its order counts the smooth oriented homotopy spheres.

| $n$ | order of $\Theta_n$ |
|---:|---:|
| 5 | 1 |
| 6 | 1 |
| 7 | 28 |
| 8 | 2 |
| 9 | 8 |
| 10 | 6 |
| 11 | 992 |
| 12 | 1 |
| 13 | 3 |

It would be wrong to say that the smooth conjecture fails in every dimension from $7$ on. The group $\Theta_8$ has order $2$, so there is an exotic 8-sphere. But $\Theta_{12} = 0$, and also $\Theta_{56} = 0$ and $\Theta_{61} = 0$, so the smooth conjecture is true in dimensions $12$, $56$, and $61$. Wang and Xu proved in 2017 that the only odd dimensions in which the sphere has a unique smooth structure are $1$, $3$, $5$, and $61$ [@wang-xu]. In even dimensions the complete list is not known.

## Dimension four {#s-ad-four}

In dimension four, a disk and a disk meet in points, and there is no room to separate them. The high-dimensional method fails at exactly this place. In 1982 Freedman found a way to carry out the needed moves with continuous maps, by an infinite construction whose limit is not smooth [@freedman-1982]. In the same period Donaldson used gauge theory to show that smooth 4-manifolds obey restrictions that topological ones do not [@donaldson-1983], so in this dimension the two kinds of manifold had to be studied apart.

:::: theorem {#t-ad-freedman title="A homotopy four-sphere is homeomorphic to the four-sphere" source="freedman-1982"}
Every closed 4-manifold homotopy equivalent to $S^4$ is homeomorphic to $S^4$.
::::

So the topological conjecture holds in all dimensions, with $n = 3$ as the last case to be proved. The smooth question in dimension four remained. In the Clay problem description, in its revised text of 2004, Milnor wrote [@milnor-clay, §3]:

> It is not known whether every smooth homotopy 4-sphere is diffeomorphic to $S^4$.

That sentence was accurate for more than twenty years. Here is the full account as it stands now.

:::: theorem {#t-ad-ledger title="The Poincare conjecture in each dimension, as of December 2026"}
The topological conjecture is true for every $n$. For the smooth conjecture:

- $n = 1$ and $n = 2$: true, by the classification of curves and of surfaces.
- $n = 3$: true, by Perelman ([[t-fe-poincare]]).
- $n = 4$: false, by the results of OpenAI's family 381 described below.
- $n = 5$ and $n = 6$: true, since $\Theta_5 = \Theta_6 = 0$.
- $n = 7$: false. There are 28 oriented classes.
- $n \ge 8$: true exactly when $\Theta_n = 0$. It is false for $n = 8, 9, 10, 11, 13$, and it is true for $n = 12, 56, 61$.
::::

:::: figure {#f-ad-ledger viz="pc3-dimension-ledger" height="460"}
The topological row is true throughout, the smooth row is not, and only in dimension 4 is the number of smooth structures infinite.

```vizspec
Purpose: compare the topological and smooth questions in each dimension.
Scene: a two-row strip for n = 1 to 13: topological above, smooth below. Each cell has a mark and a color, teal check for true and red cross for false. Column 4 is outlined in gold. A detail card shows the source, the year, and the number of smooth structures where it is known.
Controls: tap or arrow keys to select a column. A year slider from 1900 to 2026 that fills cells as they were settled.
Motion: under the year slider the high dimensions fill first, then 4 topologically in 1982, then 3 in 2003, then the smooth cell of 4 in 2026. Reduced motion: year 2026, column 4.
Reader takeaway: the rows split in several dimensions, and only in dimension 4 are there infinitely many smooth structures.
Data: topological: true throughout. Smooth: true for 1, 2, 3, 5, 6, and 12, and false for 4, 7, 8, 9, 10, 11, and 13. Orders of Theta_n for n = 5 to 13: 1, 1, 28, 2, 8, 6, 992, 1, 3 (Kervaire and Milnor). Years: 1961 for the topological cells with n >= 5, 1982, 2003, 2026 for smooth 4, 1956 for smooth 7, and 1963 for the rest from 5 on. Cells for n <= 2 are shown as classical at every year. For n = 4 write "infinitely many", with the source openai-monopole.
```
::::

## December 2026: exotic four-spheres {#s-ad-exotic}

On 4 December 2026 OpenAI released a group of papers, numbered as family 381, together with a computer-checked proof [@openai-381-scope]. Its summary begins with the sentence "The smooth four-dimensional Poincaré conjecture is false." Four of the papers concern us. Each shows more than the bare existence of an exotic sphere, and they do so by different means.

We have read the released summaries of these four papers and the scope file of the formal proof. We have not checked the proofs in the papers. So each card below states what a paper claims and describes its method in outline.

The task has two halves. The first is to construct a smooth manifold that is homotopy equivalent to $S^4$. Freedman's theorem [[t-ad-freedman]] then says that it is homeomorphic to $S^4$. The second half is to find a quantity that depends on the smooth structure and that takes different values on the two. This is the hard half, because the classical invariants of 4-manifolds need a two-dimensional homology class to act on, and a homotopy sphere has none.

::::: card {#t-ad-khovanov kind="theorem" title="Khovanov homology detects an exotic four-sphere" source="openai-khovanov"}
:::: statement
There is a smooth homotopy 4-sphere $X$ with a smoothly embedded torus such that, for each $j$, one can take $j$ pairs of parallel copies of the torus with opposite orientations, and the resulting classes are linearly independent in the rational skein lasagna module of $X$. In the standard $S^4$ the empty surface alone spans this module. So $X$ is not diffeomorphic to $S^4$. Every handle decomposition of $X$ needs handles of index 1 and of index 3. Removing an open ball from $X$ leaves an exotic 4-ball that has no smooth embedding in the standard $S^4$.
::::
:::: plain
Draw surfaces in the space and count them up to certain rules. In the ordinary four-sphere every surface reduces to nothing, times a number. In $X$ there is a torus whose copies never reduce.
::::
:::: why
The invariant is made from combinatorial rules for knots, with no differential equation. It also gives information about how $X$ must be built.
::::
:::: idea
*Khovanov homology* attaches vector spaces to knots and links, and linear maps to surfaces between them. A *skein lasagna module* packs this into an invariant of a 4-manifold. Its elements are surfaces in the manifold, with small balls removed where links are filled in, up to the relations that Khovanov homology dictates. In the standard sphere a surface can always be moved into a ball and evaluated there. If a manifold carries surfaces that cannot be evaluated, it is not standard.
::::
:::: sketch {source="openai-khovanov" loc="as described in the released summary"}
The paper builds $X$ with an embedded torus, and it shows that the classes made of $j$ pairs of parallel tori are linearly independent, for all $j$ together. In $S^4$ the empty surface spans, so this cannot happen there. A gluing theory for framed Khovanov homology, developed in a companion paper, gives the statement about handles. The need for both kinds of handles and the exotic ball persist under connected sum with any smooth homotopy 4-sphere. So no such sum can cancel the exotic behavior.
::::
:::: example
Here is a check of our own on the statement about handles. Suppose that a homotopy 4-sphere were built from one 0-handle, $h_2$ handles of index 2, and one 4-handle, with none of index 1 or 3. The Euler characteristic is $1 + h_2 + 1 = 2$, so $h_2 = 0$. The manifold is then two balls glued along $S^3$. By a theorem of Cerf every orientation-preserving diffeomorphism of $S^3$ extends over the ball [@cerf-1968], so the manifold is the standard $S^4$. An exotic sphere therefore needs a handle of index 1 or 3. The theorem says that $X$ needs both.
::::
:::::

The second paper returns to a subject that we know well, scalar curvature. For a closed 4-manifold, the *Yamabe invariant* asks how positive scalar curvature can be made after the effect of size is removed.

:::: definition {#d-ad-yamabe title="Yamabe invariant of a closed 4-manifold"}
For a metric $g$ on a closed 4-manifold $M$ let $[g]$ be the set of metrics of the form $u^2g$ with $u > 0$. Then
$$
\Yam(M) = \sup_{[g]}\ \inf_{\tilde g \in [g]}\ \frac{\int_MR_{\tilde g}\,\dd V_{\tilde g}}{\Vol(\tilde g)^{1/2}}.
$$ {#eq-ad-yamabe}
::::

The exponent $\tfrac12$ makes the quotient independent of scale. The standard sphere has the largest value possible for any 4-manifold. With $R = 12$ and volume $\tfrac{8\pi^2}{3}$ for the unit sphere, it is
$$
\Yam(S^4) = 12\,\Bigl(\frac{8\pi^2}{3}\Bigr)^{1/2} = 8\sqrt6\,\pi \approx 61.56.
$$

::::: card {#t-ad-yamabe kind="theorem" title="There is an exotic four-sphere with Yamabe invariant exactly -8 sqrt(2) pi" source="openai-yamabe"}
:::: statement
There is a smooth homotopy 4-sphere $X$ with
$$
\Yam(X) = -8\sqrt2\,\pi \approx -35.54.
$$ {#eq-ad-yamabe-value}
The supremum is not attained: every conformal class on $X$ has a value strictly below $-8\sqrt2\,\pi$.
::::
:::: plain
The ordinary four-sphere can be round, with positive curvature everywhere. This one has the same shape to a topologist, but no metric on it has scalar curvature that is positive, or even zero, everywhere. The best possible average is negative, and it is known exactly.
::::
:::: why
It separates the two spheres by a number, with a wide gap between $61.56$ and $-35.54$. Curvature, which recognized the sphere in dimension three, here certifies that a manifold is not one.
::::
:::: idea
If a certain system of equations, the monopole equations, must have a solution for every metric, then scalar curvature must be negative somewhere, by a definite amount. This gives an upper bound. For a lower bound one needs metrics that come close to it, and they are built from a very symmetric metric on an open piece.
::::
:::: sketch {source="openai-yamabe" loc="as described in the released summary"}
*Upper bound.* A signed count of nonabelian monopoles, together with an argument about holonomy, gives the strict bound for every conformal class. The usual mechanism of such bounds, which the summary does not spell out, is this. If the count is nonzero, the equations have a solution for each metric, and a solution forces an integral bound on the negative part of scalar curvature.

*Lower bound.* A sequence of metrics on $X$ is built with the help of a complete Kahler-Einstein metric on an open complex surface. Their Yamabe values approach $-8\sqrt2\,\pi$.
::::
:::: example
Two consequences, by a computation of our own. Let $g$ be any metric on $X$. The value of its conformal class is the infimum over $u > 0$ of
$$
\frac{\int(6\abs{\nabla u}^2 + Ru^2)\,\dd V}{\bigl(\int u^4\,\dd V\bigr)^{1/2}}.
$$
If $R \ge 0$, this is at least $0$, which contradicts the theorem. So $\Rmin < 0$, and since $\int u^2 \le \Vol^{1/2}(\int u^4)^{1/2}$, the value is at least $\Rmin\Vol(g)^{1/2}$. Hence $\Rmin\Vol(g)^{1/2} < -8\sqrt2\,\pi$ for every metric on $X$.
::::
:::::

The third paper turns one exotic sphere into infinitely many.

::::: card {#t-ad-monopole kind="theorem" title="There are infinitely many smooth structures on the four-sphere" source="openai-monopole"}
:::: statement
There are infinitely many smooth homotopy 4-spheres, no two of them diffeomorphic, each with Yamabe invariant at most $-8\sqrt2\,\pi$. The signed monopole count extends to a rational-valued invariant of oriented rational homology 4-spheres whose first homology has odd order. On a connected sum, the value varies polynomially with the multiplicities of the homotopy 4-spheres that are added.
::::
:::: plain
Add one exotic sphere to itself again and again, and compute the invariant each time. It depends on the number of copies as a polynomial does. A polynomial that is not constant takes infinitely many values, so there are infinitely many different spheres.
::::
:::: why
In every other dimension the number of smooth structures on the sphere is finite. In dimension four it is not.
::::
:::: idea
Connected sum gives a family of new manifolds indexed by whole numbers, the numbers of copies. One controls the invariant on the whole family at once, instead of on one manifold at a time.
::::
:::: sketch {source="openai-monopole" loc="as described in the released summary"}
The paper extends the count to rational homology spheres and proves that it is polynomial in the multiplicities. A single homotopy sphere with a nonzero count, the one of [[t-ad-yamabe]], is enough to start. The polynomial dependence then yields infinitely many smooth structures. We add the elementary last step: a nonconstant polynomial takes each value only finitely often, so on infinitely many integers it takes infinitely many values. An invariant with infinitely many values distinguishes infinitely many manifolds. The paper proves the same for the spin of each lens space $L(n, 1)$ with $n$ odd, which is a rational homology 4-sphere.
::::
:::::

The fourth paper asks about structure. For $n \ge 5$ the homotopy spheres form a finite group under connected sum. In dimension four they form a commutative *monoid*, which is a set with an associative addition and a zero, but not necessarily with inverses.

::::: card {#t-ad-monoid kind="theorem" title="The connected-sum monoid of homotopy four-spheres is not finitely generated" source="openai-monoid"}
:::: statement
Consider the smooth homotopy 4-spheres up to diffeomorphism, with connected sum as addition.

1. For the sphere $X$ of [[t-ad-yamabe]] the sums $kX = X \csum \dots \csum X$ for $k = 0, 1, 2, \dots$ are pairwise not diffeomorphic.
2. There is an infinite family $Y_1, Y_2, \dots$ such that two finite sums of members, repetitions allowed, are never diffeomorphic if they share no member and at least one of them is nonempty.
3. The monoid is not finitely generated.

The distinctions in parts 1 and 2 remain valid if orientations are ignored.
::::
:::: plain
Glue copies of one exotic sphere together, and each further copy gives something new. And no finite set of building blocks is enough to make all exotic spheres.
::::
:::: why
It shows how different dimension four is. Elsewhere, enough copies of an exotic sphere always add up to the standard one, because the group is finite.
::::
:::: idea
The monopole count, which is polynomial in the number of copies, tells the sums $kX$ apart. To show that no finite set generates, one needs infinitely many spheres that are independent in a strong sense, and the second part provides them. There the detector is Khovanov homology.
::::
:::: proof
Parts 1 and 2 are the content of the paper, and we do not reproduce their proofs. We derive part 3 from part 2 by an argument of our own.

Suppose that $m$ spheres $Z_1, \dots, Z_m$ generate the monoid. Write each of $Y_1, \dots, Y_{m + 1}$ as a sum of these generators, and record the multiplicities as vectors $v_1, \dots, v_{m + 1} \in \NN^m$. These are $m + 1$ vectors in a space of dimension $m$, so they are linearly dependent over $\QQ$. Clear denominators and move the negative terms to the other side:
$$
\sum_{i \in I}a_iv_i = \sum_{j \in J}b_jv_j,
$$
with $I$ and $J$ disjoint, not both empty, and all $a_i, b_j$ positive integers. The sum of $a_i$ copies of $Y_i$ over $i \in I$ and the sum of $b_j$ copies of $Y_j$ over $j \in J$ then have the same multiplicities in the generators, so they are diffeomorphic. But they share no member. This contradicts part 2.
::::
:::: example
For $m = 1$ the argument is one line. If $Y_1 = 2Z$ and $Y_2 = 3Z$, then $3Y_1 = 6Z = 2Y_2$, and the sums $3Y_1$ and $2Y_2$ share no member.
::::
:::::

:::: figure {#f-ad-sums viz="pc3-exotic-sums" height="480"}
Every number of copies of $X$ gives a new four-sphere, and sums from a second family with no common member are always different. The chips are schematic, and they have one outline because all of these spaces are homeomorphic to $S^4$.

```vizspec
Purpose: show what family 381 says about exotic 4-spheres under connected sum.
Scene: at top a number line for the Yamabe invariant with the standard sphere at 8 sqrt(6) pi in teal, and a red region at or below -8 sqrt(2) pi. Below it a tray of rounded chips: copies of X in one row, and members Y_1, Y_2, ... of the second family in another. All chips have the same outline, because all are homeomorphic to S^4.
Controls: a stepper for the number k of copies of X. Taps that place Y_i in a left sum or a right sum. A toggle between the two families.
Motion: chips join by a short tube. For the first family a counter shows that every kX is new. For the second, a verdict says "distinguished" when the two sums share no member and at least one is nonempty, and "not covered" otherwise. Reduced motion: k = 3.
Reader takeaway: the failure is not a single accident. The exotic spheres form an infinite system under sum.
Data: values 61.56 and -35.54. Only the X of the Yamabe paper has a point on the line, at exactly -8 sqrt(2) pi. The infinite list of the monopole paper is an interval mark, "at most". Do not place kX on the line, because no local source gives its value. Do not print a polynomial or its degree. The chips are schematic.
```
::::

## What the computer checked {#s-ad-lean}

A formal proof in Lean was released together with the papers. It is important to be exact about what it covers.

::: warning
**The formal proof and the papers are not the same proof, and they do not state the same theorems.**

*What is formalized.* The checked statement is the negation of the smooth conjecture: not every smooth 4-manifold that is homotopy equivalent to $S^4$ is diffeomorphic to $S^4$. The scope file says: "The formalized proof differs from the arguments in the accompanying papers." It constructs a smooth manifold homeomorphic to $S^4$ by filling in tori, and it rules out a diffeomorphism directly by a nonabelian monopole count. It does not compute a Yamabe invariant.

*What is not formalized.* The exact value $-8\sqrt2\,\pi$, the linear independence in the skein lasagna module, the polynomial formula, the existence of infinitely many exotic spheres, and the statements about the monoid are theorems of the papers. The scope file does not list any of them as checked.

*What we did.* We read the scope file and the released summaries. We did not run the Lean build ourselves.
:::

So the two claims have different standing. That the smooth conjecture fails in dimension four rests on a formal proof as well as on the papers. The finer results rest on the papers, which are preprints.

## Why this does not touch dimension three {#s-ad-flow}

Does the failure in dimension four cast doubt on the method of Part III? It does not, and it is instructive to see where the method would stop. This section is our own reading.

Ricci flow exists in every dimension, and so do the entropy and the reduced volume. Several other steps do not carry over. The Hamilton-Ivey estimate [[t-hp-hamilton-ivey]] is special to dimension three, so blow-up limits in dimension four need not have nonnegative curvature. There is no list like [[t-cn-list]]. And even with a list, a cut in dimension four might be along a three-manifold other than $S^3$. Without a list there is no surgery, and without surgery there is no conclusion.

The Yamabe theorem lets us say more. Let $X$ be the sphere of [[t-ad-yamabe]], and let Ricci flow start from any metric on it. In dimension four, the argument of [[t-ch-rmin]] gives $\Rmin(t) \ge -\frac{2}{t + c_0}$. Combine this with the inequality $\Rmin\Vol^{1/2} < -8\sqrt2\,\pi$ from the example there. As long as the flow is smooth,
$$
\Vol(g(t)) > 32\pi^2(t + c_0)^2.
$$ {#eq-ad-volume}
The volume has a lower bound that grows. The exotic sphere cannot shrink smoothly to a round point, as a round $S^4$ does. The flow senses that this is not the standard sphere. In dimension three such a manifold does not exist, and Part III is the proof.

## Where the question stands {#s-ad-end}

Poincare asked in 1904 whether a simple test recognizes the three-sphere. The answer is yes, and the proof goes through heat, entropy, and surgery. The same question has a companion in each dimension, and the topological version is true in all of them. The smooth version is true in dimensions one, two, and three, false in dimension four, true in five and six, false in seven, and beyond that it depends on the dimension.

Three of these statements are easily confused, and they do not have the same standing.

- *Dimension three.* This is the Poincare conjecture itself and the Clay Millennium problem. It is true. Perelman proved it in 2002 and 2003, several groups checked the proof in detail, and the Clay Institute awarded him the prize in 2010, which he declined.
- *Dimension four, topological.* It is true. Freedman proved it in 1982, and it was never part of the Clay problem.
- *Dimension four, smooth.* This is a separate question, also outside the Clay problem. It was announced to be false on 4 December 2026. The negation has a formal proof in Lean, and the finer results are in preprints ([[s-ad-lean]]).

Some questions remain. Is the smooth conjecture true in any even dimension apart from those already known? The exotic sphere of [[t-ad-khovanov]] has no inverse under connected sum, since its obstructions survive every sum. Does any exotic 4-sphere have one? What do the exotic four-spheres look like, in a description that one could draw? We do not know of answers to these.

::: recap
- The right hypothesis in dimension $n$ is a homotopy sphere, and there are two questions, topological and smooth ([[d-ad-questions]]).
- The topological conjecture is true in every dimension: Smale for $n \ge 5$ ([[t-ad-smale]]), Freedman for $n = 4$ ([[t-ad-freedman]]), and Perelman for $n = 3$.
- The smooth conjecture depends on $n$ ([[t-ad-ledger]]). For $n \ge 5$ the finite group $\Theta_n$ decides. It has order $28$ for $n = 7$ and is trivial for $n = 5, 6, 12, 56, 61$.
- In dimension four the smooth conjecture is false. The December 2026 papers claim an exotic sphere seen by Khovanov homology ([[t-ad-khovanov]]), one with Yamabe invariant exactly $-8\sqrt2\,\pi$ ([[t-ad-yamabe]]), infinitely many ([[t-ad-monopole]]), and a monoid that is not finitely generated ([[t-ad-monoid]]).
- The Lean proof covers only the negation of the smooth conjecture, by an argument that differs from the papers.

In dimension three, loops are enough to know the sphere. That is the theorem of this book, and nothing in dimension four changes it.
:::
