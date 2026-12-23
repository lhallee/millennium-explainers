---
id: selmer-and-sha
title: The gap between local and global
part: 2
summary: Halve points to get equations, test the equations over the real and p-adic numbers, and meet the group Sha of those that pass every test without a rational solution.
needs: [the-conjecture]
---

::: plain
Finding rational points is hard, but there is a finite list of equations such that every rational point leaves a mark on one of them. Each equation can be tested with real numbers and with remainders modulo powers of primes. The equations that pass all these tests form the Selmer group, which a
computer can find. Some of them pass every test and still have no rational solution. They form a group called Sha.
:::

How do we prove that a curve has no more points than those we found? A search can only find points. To bound the rank from above we need an argument that ends. The method is Fermat's descent. We first carry it out on one curve with bare hands, and then name the parts.

## Halving a point leaves a mark {#ss-halving}

Take $E_n:y^2=x(x-n)(x+n)$, the curve of congruent numbers. Let $P=(x,y)$ be a rational point with $y\ne0$. The product of the three numbers $x$, $x-n$, and $x+n$ is a square. Is each of them a square? Usually not, and the failure is what we record. Write
$$
x=d_1u^2,\qquad x-n=d_2v^2,\qquad x+n=d_3w^2,
$$ {#eq-ss-torsor}
with squarefree integers $d_1,d_2,d_3$ and rational $u,v,w$. Since the product is a square, $d_3$ is $d_1d_2$ up to a square. The pair $(d_1,d_2)$ is the mark of $P$. We regard its entries as elements of $\QQ^\times$ modulo squares.

For the points with $y=0$ one of the three numbers is zero, and we fill the gap with the product of the other two. This gives the marks
$$
(0,0)\mapsto(-1,-n),\qquad(n,0)\mapsto(n,2),\qquad(-n,0)\mapsto(-n,-2n),\qquad O\mapsto(1,1).
$$ {#eq-ss-torsion}

:::: proposition {#p-ss-mark title="The mark sees points up to doubles"}
The map $P\mapsto(d_1,d_2)$ is a homomorphism from $E_n(\QQ)$ to pairs of classes modulo squares, and its kernel is $2E_n(\QQ)$. Only the prime divisors of $2n$ and the sign can occur in $d_1$ and $d_2$. In particular $E_n(\QQ)/2E_n(\QQ)$ is finite.
::::

::: sketch {source="silverman2009" loc="Chapter X, Section 1"}
If three points lie on a line $y=kx+m$, their $x$-coordinates are the roots of $x(x-n)(x+n)-(kx+m)^2$. At $x=0$ the product of the roots equals $m^2$, a square, and the same works at $x=\pm n$. So the marks of three collinear points multiply to 1, which is the homomorphism property. If all three numbers are squares, one can solve for a point $Q$ with $2Q=P$
explicitly. For the last assertion let $q$ be a prime not dividing $2n$. If $q$ divides the denominator of $x$, then the three numbers have equal $q$-adic valuation, three times it is even, and so it is even. If not, $q$ divides at most one of the three, and its valuation there is even because the product is a square.
:::

This is the weak Mordell-Weil theorem that chapter [[rational-points]] borrowed. Each mark comes with the pair of equations [[eq-ss-torsor]] in the unknowns $u,v,w$. A mark belongs to a rational point if and only if its equations have a rational solution. That solves nothing yet, but there are finitely many marks, and each can be tested.

::::: card {#t-ss-one kind="theorem" title="The number 1 is not congruent" source="silverman2009"}
:::: statement
The curve $E_1:y^2=x^3-x$ has rank 0, and its only rational points are $O$, $(0,0)$, $(1,0)$, and $(-1,0)$. No right triangle with rational sides has area 1.
::::
:::: plain
There are 16 possible marks. Half of them fail because of signs. The rest come in two families, one from the known points and one that fails when tested with powers of 2. So there are no further points.
::::
:::: why
It is Fermat's theorem, and it shows a complete rank computation. Every step of the general theory is already present: finitely many candidates, a test at the real numbers, and a test at a prime.
::::
:::: idea
A new point would leave a new mark, and a new mark would give a solution of its equations in every number system that contains $\QQ$. One system in which there is no solution is enough to exclude it.
::::
:::: proof
Step 1. By [[p-ss-mark]] the entries $d_1$ and $d_2$ lie in $\{1,-1,2,-2\}$. This gives 16 pairs.

Step 2. We test signs. If $x(x-1)(x+1)>0$, then either $x>1$, and $x$ and $x-1$ are both positive, or $-1<x<0$, and both are negative. So $d_1$ and $d_2$ have the same sign, and 8 pairs remain.

Step 3. By [[eq-ss-torsion]] with $n=1$, the four torsion points have the marks $(1,1)$, $(-1,-1)$, $(1,2)$, and $(-1,-2)$. They form a subgroup of order 4 inside the group of 8. The marks of all points form a subgroup in between. If it is larger, it is everything, and it contains $(2,1)$.

Step 4. We exclude $(2,1)$. It is not a mark of a torsion point, so a point with this mark has $y\ne0$ and gives rational numbers with
$$
x=2u^2,\qquad x-1=v^2,\qquad x+1=2w^2 .
$$ {#eq-ss-bad}
Subtracting, $w^2-u^2=\tfrac12$, which has 2-adic valuation $-1$. If $u$ and $w$ have different valuations, the valuation of $w^2-u^2$ is even, a contradiction. So both have the same valuation $k$. The squares of two odd 2-adic integers differ by a multiple of 8, hence $w^2-u^2$ has valuation at least $2k+3$. This forces $2k+3\le-1$, so $k\le-2$. Then
$v^2=2u^2-1$ has valuation $2k+1$, which is odd. A square has even valuation, a contradiction.

Step 5. So $E_1(\QQ)/2E_1(\QQ)$ has 4 elements. For $E_1(\QQ)\cong\ZZ^{\ralg}\oplus T$ with $T$ the torsion of order 4 and all of it killed by 2, the quotient has $2^{\ralg}\cdot4$ elements. Hence $\ralg=0$. The torsion was determined in [[p-tc-triangle]], and the statement about triangles follows from the same proposition.
::::
:::: used
Used as the model for the definitions below. It confirms the entry $n=1$ in the table of [[t-tc-tunnell]].
::::
:::::

The case $n=34$ shows the opposite outcome. The points $(-2,48)$ and $(-16,120)$ give the triples
$$
(-2,-36,32)\quad\text{and}\quad(-16,-50,18),
$$
so their marks are $(-2,-1)$ and $(-1,-2)$. The torsion points $(0,0)$ and $(34,0)$ have the marks $(-1,-34)$ and $(34,2)$. The four marks are independent. Indeed 17 occurs in the second entry of only one of them and in the first entry of only one other, and the remaining two differ from each other and from 1. So the quotient has at least 16 elements. The local
tests leave exactly 16 marks, by a computation for this page. Hence $2^{\ralg}\cdot4=16$, and the rank is 2.

## Naming the parts {#ss-names}

The equations [[eq-ss-torsor]] define a curve in space. It is not $E_n$, but over the complex numbers it looks the same, and the choice of the pair $(d_1,d_2)$ twists it. The general notion is the following.

:::: definition {#d-ss-torsor title="Torsor"}
A torsor of $E$ over $\QQ$ is a smooth curve $C$ over $\QQ$ on which $E$ acts so that, over the algebraic closure, any point of $C$ is carried to any other by exactly one point of $E$. The torsor is trivial if $C$ has a rational point. Then choosing that point as origin identifies $C$ with $E$.
::::

Think of a torsor as a copy of $E$ whose origin has been erased. If a rational point can be found, it serves as a new origin. If not, the copy can never be identified with $E$ over $\QQ$. The isomorphism classes of torsors form a group, and the class with a rational point is its zero.

Testing a torsor over $\QQ$ is hard. Testing it over the real numbers is a matter of signs. Testing it over the $p$-adic numbers $\QQ_p$ is a finite computation modulo a power of $p$, because Hensel's lemma lifts a smooth solution modulo $p$ to a $p$-adic one. All but finitely many primes pass automatically.

:::: definition {#d-ss-selmer title="Selmer group"}
Let $m\ge2$. The Selmer group $\Sel_m(E/\QQ)$ consists of the marks for division by $m$, formally the classes in the Galois cohomology group $H^1(\QQ,E[m])$, whose torsor has a point over $\RR$ and over $\QQ_p$ for every prime $p$. These requirements are called local conditions.
::::

For $E_n$ and $m=2$ the marks are the pairs $(d_1,d_2)$. The proof of [[t-ss-one]] computed $\Sel_2(E_1/\QQ)$: it has the four elements that come from torsion.

:::: definition {#d-ss-sha title="The Tate-Shafarevich group"}
The group $\Sha(E/\QQ)$ consists of the classes of torsors of $E$ over $\QQ$ that have a point over $\RR$ and over $\QQ_p$ for every prime $p$. Its elements of order dividing $m$ are written $\Sha(E/\QQ)[m]$.
::::

The symbol is the Cyrillic letter Sha, the first letter of Shafarevich's name in Russian. This page prints it in Latin letters. A nonzero element of $\Sha$ is an equation that has solutions everywhere locally and none globally.

::::: card {#t-ss-sequence kind="theorem" title="The Selmer group sits between the points and Sha" source="silverman2009"}
:::: statement
For every $m\ge2$ there is an exact sequence
$$
0\to E(\QQ)/mE(\QQ)\to\Sel_m(E/\QQ)\to\Sha(E/\QQ)[m]\to0,
$$ {#eq-ss-sequence}
and the group in the middle is finite and can be computed.
::::
:::: plain
Every equation that passes all local tests is of one of two kinds. Either it comes from a rational point, or it represents a true obstruction. The computer finds the total number, and not how it splits.
::::
:::: why
It gives an upper bound for the rank that a finite computation delivers. If $\Sha[m]$ is not zero, the bound is too large, and this is the reason why computing ranks is hard.
::::
:::: idea
A point $P$ gives the equation "$mQ=P$". Its solutions are a torsor. If $P$ is $m$ times a rational point, the equation is solved and the mark is trivial. A local solution always exists for a mark that comes from a point, because the point itself is one.
::::
:::: sketch {loc="Theorem X.4.2"}
Multiplication by $m$ is surjective on $E(\bar\QQ)$ with kernel $E[m]$. Galois cohomology turns this into the exact sequence $0\to E(\QQ)/m\to H^1(\QQ,E[m])\to H^1(\QQ,E)[m]\to0$. The last group classifies torsors killed by $m$. The same sequence exists over $\RR$ and each $\QQ_p$. Keeping only the classes that become trivial in
every local group on the right gives [[eq-ss-sequence]]. Finiteness holds because a Selmer class is unramified outside $m$ and the bad primes, as in [[p-ss-mark]].
::::
:::: example
For $E_n$ and $m=2$ all groups are vector spaces over $\FF_2$, and $E_n(\QQ)/2$ has dimension $2+\ralg$. So $\dim\Sel_2=2+\ralg+\dim\Sha[2]$. For $n=34$ this reads $4=2+2+0$.
::::
:::: used
Used for the table below and, for all powers of a prime at once, in [[t-ss-corank]].
::::
:::::

Four values of $n$ show the possible outcomes. The sizes of the Selmer groups were computed for this page.

| $n$ | $\#\Sel_2$ | $\ralg$ | $\dim\Sha[2]$ |
| ---: | ---: | ---: | ---: |
| 1 | 4 | 0 | 0 |
| 5 | 8 | 1 | 0 |
| 17 | 16 | 0 | 2 |
| 34 | 16 | 2 | 0 |

The rows for 17 and 34 have the same Selmer group size. Local tests at the prime 2 cannot tell the two curves apart. For 34 the four dimensions are filled by two torsion classes and two points. For 17 we know from [[t-tc-tunnell]] that 17 is not congruent, so the rank is 0 and two dimensions are left over. They belong to $\Sha$.

:::: figure {#f-ss-descent viz="bsd-selmer-descent" height="420"}
A Selmer class passes every local test, and $\Sha$ holds the classes that pass and still have no rational point.

```vizspec
Purpose: show the Selmer group as the computable group between points and Sha.
Scene: three stacked rounded slabs joined by two arrows, for E(Q)/2, Sel_2, and Sha[2]. The cells of Sel_2 are the elements of a vector space over F_2. Each cell has small
  lamps for R, Q_2, and the odd primes dividing n. All local lamps are lit in Sel_2. A global lamp is gold when a rational point exists and red when none does.
Math: 0 -> E(Q)/2 -> Sel_2 -> Sha[2] -> 0 for E_n: y^2 = x^3 - n^2 x, and dim Sel_2 = 2 + r + dim Sha[2].
Controls: n among 1, 5, 17, 34. Tap a class to see its lamps. Button "Forget points" collapses the image of E(Q)/2 and leaves Sha[2].
Motion: classes from points fold onto one cell, the zero of Sha[2].
Colors: gold classes of points, teal Selmer group and Sha, red missing global point.
Data: #Sel_2 = 4, 8, 16, 16. Ranks 0, 1, 0, 2. dim Sha[2] = 0, 0, 2, 0. For n = 34 the marks (-2,-1), (-1,-2), (-1,-34), (34,2) form a basis. For n = 5 the point (-4,6)
  is a generator modulo torsion.
Default state: n = 34, then invite a switch to n = 17.
Checks: the numbers of cells in the three slabs are 4, 4, 1 for n = 1; 8, 8, 1 for n = 5; 4, 16, 4 for n = 17; 16, 16, 1 for n = 34.
Reader takeaway: n = 17 and n = 34 have Selmer groups of the same size and very different points.
```
::::

## An equation that passes every test {#ss-lind}

Is it really possible that an equation has solutions over the real numbers and modulo every power of every prime, but no rational solution? For conics it is not, as chapter [[rational-points]] recalled. For curves of genus one it is, and Lind and Reichardt found the first example [@lind1940] [@reichardt1942]. We can prove it completely.

::::: card {#t-ss-lind kind="theorem" title="A curve with points everywhere locally and none globally" source="reichardt1942"}
:::: statement
The equation
$$
2y^2=x^4-17z^4
$$ {#eq-ss-lind}
has a solution with $(x,z)\ne(0,0)$ in $\RR$ and in $\QQ_p$ for every prime $p$, and it has none in $\QQ$. It defines a nonzero element of order 2 in $\Sha(E/\QQ)$ for $E:y^2=x^3+17x$.
::::
:::: plain
No local test detects that this equation has no rational solution. The reason lies in how the primes interact with each other.
::::
:::: why
It shows that $\Sha$ is not an artifact of a definition. The local tests have a real blind spot, and descent alone does not compute the rank.
::::
:::: idea
Quadratic reciprocity links a condition at the unknown prime factors of $y$ to a condition modulo 17. All factors of $y$ conspire to make $y$ a square modulo 17, and then the equation asks 2 to be a fourth power modulo 17, which it is not.
::::
:::: proof
No rational solution. Scale so that $x$ and $z$ are coprime integers. Then $2y^2$ is an integer, so $y$ is an integer, and $y\ne0$ because 17 is not a fourth power in $\QQ$.

Let $q$ be an odd prime dividing $y$. If $q=17$, then 17 divides $x$, so $17^2$ divides $2y^2$ and $x^4$, so 17 divides $z$, a contradiction. If $q\ne17$, then $x^4\equiv17z^4\bmod q$. Here $q$ does not divide $z$, since otherwise it would divide $x$ too. So 17 is a square modulo $q$. Since $17\equiv1\bmod4$, quadratic
reciprocity says that $q$ is a square modulo 17. The numbers $2\equiv6^2$ and $-1\equiv4^2$ are squares modulo 17 as well. Therefore $y$, a product of such factors, is a square modulo 17, say $y\equiv t^2$ with $t\not\equiv0$.

The equation modulo 17 becomes $2t^4\equiv x^4$, so 2 is a fourth power modulo 17. But the nonzero fourth powers modulo 17 are $1$, $4$, $13$, and $16$. This is a contradiction.

Local solutions. Over $\RR$ take $x=1$, $z=0$, and $y=1/\sqrt2$. Over $\QQ_2$ take $y=4$ and $z=1$. Then $x^4=17+32=49$, and $49\equiv1\bmod16$. Every 2-adic integer that is 1 modulo 16 is a fourth power, so $x$ exists. Over $\QQ_{17}$ take $x=1$ and $z=1$. The equation $2y^2=-16$ has the solution $y\equiv3$ modulo 17, and it lifts by Hensel's lemma because the
derivative $4y$ is not zero modulo 17.
For any other $p$ the equation defines a smooth curve of genus one over $\FF_p$. Hasse's bound [[t-cm-hasse]] applies to it and gives at least $p+1-2\sqrt p>0$ points. A smooth point lifts to $\QQ_p$ by Hensel's lemma.

The group. The curve is a torsor of $y^2=x^3+17x$ that arises in a descent by 2 [@silverman2009, Chapter X, Section 6]. It has local points everywhere, so its class lies in $\Sha$. It has no rational point, so the class is not zero.
::::
:::: used
An example for [[d-ss-sha]]. No later proof depends on it.
::::
:::::

## All powers of a prime at once {#ss-corank}

The 2-Selmer group mixes points and $\Sha[2]$. Perhaps division by 4, 8, 16, and so on separates them. A point of infinite order leaves a new mark at every stage. An element of a finite group does not. We therefore fix a prime $\ell$ and pass to the limit over all $m=\ell^k$.

:::: definition {#d-ss-corank title="Selmer corank"}
Let $\Sel_{\ell^\infty}(E/\QQ)$ be the union of the groups $\Sel_{\ell^k}(E/\QQ)$ under the natural maps. It is isomorphic to $(\QQ_\ell/\ZZ_\ell)^{s}$ plus a finite group. The number $s=s_\ell$ is its corank, called the $\ell$-Selmer corank of $E$. The same definition applies to $\Sha(E/\QQ)[\ell^\infty]$, the elements of $\Sha$ killed by some power of $\ell$.
::::

The group $\QQ_\ell/\ZZ_\ell$ consists of the fractions with $\ell$-power denominator, modulo integers. Think of it as one full direction, divided ever more finely. The corank counts the full directions and ignores finite pieces.

::::: card {#t-ss-corank kind="proposition" title="The Selmer corank is the rank plus the infinite part of Sha"}
:::: statement
For every prime $\ell$,
$$
s_\ell=\ralg+\corank_{\ZZ_\ell}\Sha(E/\QQ)[\ell^\infty].
$$ {#eq-ss-corank}
In particular $\ralg\le s_\ell$. If $\Sha(E/\QQ)[\ell^\infty]$ is finite, then $\ralg=s_\ell$.
::::
:::: plain
In the limit each independent point fills one full direction of the Selmer group. Any further full direction must come from an infinite Sha. If Sha is finite, there is none.
::::
:::: why
It states precisely what finiteness of $\Sha$ buys: the rank can be read from Selmer groups, for any prime we like.
::::
:::: idea
Finite groups become invisible when we count full directions. So a finite $\Sha$ drops out of the exact sequence, and only the points remain.
::::
:::: proof
Take the union of the sequences [[eq-ss-sequence]] over $m=\ell^k$. Unions of this kind preserve exactness, so
$$
0\to E(\QQ)\otimes\QQ_\ell/\ZZ_\ell\to\Sel_{\ell^\infty}(E/\QQ)\to\Sha(E/\QQ)[\ell^\infty]\to0 .
$$
Write $E(\QQ)\cong\ZZ^{\ralg}\oplus T$ with $T$ finite. The tensor product of $T$ with the divisible group $\QQ_\ell/\ZZ_\ell$ is zero, so the first group is $(\QQ_\ell/\ZZ_\ell)^{\ralg}$, of corank $\ralg$. Coranks add in exact sequences, which gives [[eq-ss-corank]]. A finite group has corank 0.
::::
:::: example
For $n=17$ we found $\dim\Sel_2=4$ and rank 0. Since $\Sha$ is finite, $s_2=0$. The two extra dimensions at the first stage do not grow into full directions.
::::
:::: used
Used in chapter [[rank-one-wall]] to state what is known for small corank, and in Part III.
::::
:::::

For a long time the finiteness of $\Sha$ was itself a conjecture. It is part of [[c-tc-leading]], where $\#\Sha$ would otherwise have no meaning. In December 2026 it became a theorem.

::::: card {#t-ss-finite kind="theorem" title="Sha is finite" source="openai-sha"}
:::: statement
Let $A$ be an abelian variety over a number field $k$. Then $\Sha(A/k)$ is finite. In particular $\Sha(E/\QQ)$ is finite for every elliptic curve $E$ over $\QQ$.
::::
:::: plain
On a given curve only finitely many equations can pass every local test without having a rational solution.
::::
:::: why
The order of $\Sha$ in the leading-term formula is now a number for every curve, and $\ralg=s_\ell$ holds for every prime $\ell$. Descent over higher and higher powers of a prime is certain to find the rank eventually.
::::
:::: idea
The chapter on this theorem in Part III develops the idea. It bounds the possible classes by geometry and does not construct any point.
::::
:::: sketch {loc="Theorem 1.1, p. 1"}
We treat this result as given here. The proof takes 606 pages, and its structure is explained in its own chapter.
::::
:::: lean {decl="WeierstrassCurve.Affine.Rat.finite_tateShafarevich" file="OAI/NumberTheory/ShaFiniteness/Comparator.lean"}
The Lean statement covers elliptic curves over $\QQ$.
::::
:::: used
Used with [[t-ss-corank]] to identify $\ralg$ and $s_\ell$, and in the statement of [[c-tc-leading]].
::::
:::::

Cassels had shown much earlier that if $\Sha(E/\QQ)$ is finite, its order is a perfect square [@cassels1962]. The proof uses an alternating pairing of the group with itself. For $n=17$ the group $\Sha[2]$ has order $4$, as it should. The orders that the leading-term formula predicts for the four reference curves are all $1$, which is a square too.

::: warning
Finiteness of $\Sha$ gives $\ralg=s_\ell$. It does not give $\ralg=\ran$. Both $\ralg$ and $s_\ell$ belong to the arithmetic side, and nothing in this chapter mentions the L-function. The rank conjecture still needs a bridge from $s_\ell$ or $\ralg$ to $\ran$.
:::

::: recap
Dividing a point by $m$ leaves a mark, and each mark is a torsor, an equation that can be tested locally. The marks that pass all local tests form the finite, computable group $\Sel_m$. It contains $E(\QQ)/m$, and the quotient is $\Sha[m]$, the equations with local solutions everywhere and no rational one. In the limit over powers of $\ell$ we get
$s_\ell=\ralg+\corank\Sha[\ell^\infty]$, and since $\Sha$ is finite, $s_\ell=\ralg$. What is missing is a link to the L-function. Chapter [[rank-one-wall]] presents the first such link, and shows where it ends.
:::
