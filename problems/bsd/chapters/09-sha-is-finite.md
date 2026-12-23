---
id: sha-is-finite
title: No class of large order
part: 3
summary: Turn the multiples of one hypothetical class of large order into points of a metric space, show that two of them must be close and that no two of them can be, and conclude that the Tate-Shafarevich group is finite.
needs: [elliptic-rh]
---

::: plain
Imagine a huge family of equations, all made from one of them, that pass every local test and still have no rational solution. This chapter shows that such a family cannot be too large. There are so many members that two of them must look almost alike. But each two members differ by an equation that is itself very hard to solve, and this forces them to look different. Both cannot be true.
:::

Chapter [[selmer-and-sha]] introduced $\Sha(E/\QQ)$, the group of torsors with points over every completion and no rational point, together with the trivial class. We used there that it is finite. Here we explain why, for every abelian variety over every number field. The method is the pattern of chapter [[tensor-geometry]]: assume a forbidden object, build something from it, and contradict a bound.

This theorem stands beside the rank equality. It is not a step toward it. The rank paper says so in one sentence: "Neither proof uses finiteness of the Tate-Shafarevich group" [@openai-bsd, p. 11]. The two results share tools, and this chapter introduces those tools in their simplest setting.

## From an infinite group to one class of large order {#sf-order}

Let $A$ be an abelian variety over a number field $k$. An elliptic curve over $\QQ$ is the case $\dim A=1$ and $k=\QQ$. As in chapter [[selmer-and-sha]], for each $m\ge1$ there is an exact sequence
$$
0\to A(k)/m\to\Sel_m(A/k)\to\Sha(A/k)[m]\to0,
$$
and the Selmer group is finite. This is classical, and a general form is due to Lang and Tate [@lang-tate1958].

:::: proposition {#p-sf-order title="An infinite Sha contains classes of arbitrarily large order"}
If $\Sha(A/k)$ is infinite, then for every bound $B$ it contains an element of order greater than $B$.
::::

::: proof
Suppose all orders are at most $B$. Then every element is killed by $m=B!$. So $\Sha(A/k)=\Sha(A/k)[m]$, which is a quotient of the finite group $\Sel_m(A/k)$.
:::

So assume that $\Sha(A/k)$ is infinite, and take a class $\xi$ of a very large order $M$. By [@openai-sha, Lemma 1.3, p. 3] we may also assume that $A$ is geometrically simple and principally polarized, after a finite extension of $k$.

A single class is hard to grasp, because it is trivial at every completion. The idea is to compare many of its multiples:
$$
0,\ \xi,\ 2\xi,\ \ldots,\ (n-1)\xi,\qquad n=2^{m_0}.
$$ {#eq-sf-multiples}
In this chapter $n$ is the number of multiples, and $m_0$ is the number of binary digits. How different are two of them? For $0\le j<i<n$ the difference $(i-j)\xi$ has order
$$
\frac M{\gcd(M,i-j)}\ \ge\ \frac Mn .
$$ {#eq-sf-difference}
If $n$ is small compared with $M$, then every difference is again a class of large order. This is stronger than being nonzero. For example, with $M=2^{100}$ and $n=2^{10}$, every difference has order at least $2^{90}$.

The sizes are chosen as follows. Take a prime $p$ that splits completely in $k$, and write $P=\log p$, in this chapter only. The paper lets $P$ grow like $(\log M)^{1/102}$ and puts $m_0=\lfloor P^{100}\rfloor$ [@openai-sha, p. 5]. So $P$ tends to infinity with $M$, the number of multiples is enormous compared with $p$, and the loss $\log n$ is still negligible compared with $\log M$.

## Labels at one prime {#sf-labels}

How can we attach geometry to a multiple of $\xi$? By looking at reductions modulo $p$, after a global choice.

For each binary digit $i$ let $T_i$ be a torsor of class $2^{i-1}\xi$. It has no point over $k$, but it has points over finite extensions. Choose one such point $a_i$ on each $T_i$. Over $k_w$ with $w\mid p$ the torsor does have a point, and we use one as a local origin $s_i$. After reduction the difference between $a_i$ and $s_i$ is a point of the reduced abelian variety. The choice can be made so that for
almost all places $v$ above $p$ this difference is a torsion point $\gamma_{v,i}$ from a fixed finite group $\Gamma=A[D]$, where $D$ is a power of 2.

A multiple is given by its digits $u=(u_1,\ldots,u_{m_0})$, that is $\xi_u=\sum_iu_i2^{i-1}\xi$. Its label at the place $v$ is
$$
q_v(u)=\sum_iu_i\,\gamma_{v,i}\in\Gamma .
$$ {#eq-sf-label}

Here is the smallest table, from [@openai-sha, Figure 1, p. 4]. The point $t$ has order 2, and there are two places.

| multiple | label at $v_1$ | label at $v_2$ |
| :--- | :---: | :---: |
| $0$ | $0$ | $0$ |
| $\xi$ | $t$ | $0$ |
| $2\xi$ | $0$ | $t$ |
| $3\xi$ | $t$ | $t$ |

In each column there are fewer labels than multiples, so some multiples agree. Yet no two rows are equal. More columns make the rows more different, and this is why a simple count of labels does not lead to a contradiction. The multiples sit on the corners of a cube, and each column joins some of the corners. We need two corners that are close on average over all columns.

## Close means close as flags {#sf-flags}

To measure closeness, the labels are turned into flags. At each place, a label imposes congruences on a common space of sections. The more that is known at a place, the finer the flag. The flags at all places are combined into one mean flag $Z_u$ for each corner $u$ (Theorem 21.3). The distance between flags is the one from [[d-tg-flag]], the root mean square difference of levels.

The comparison is made with a test digit. Let $x$ be a random vector of digits, $z$ a random element of $\Gamma$, and $b$ a random digit. The paper takes $b$ from $\{0,1,\ldots,r-1\}$ for a power of two $r\le P$. We describe the case $r=2$, a single bit, and say later where many digits are needed. For a difference $e=u-u'$ of two corners the reading at $v$ is
$$
z_v(e)=q_v(x+be)+z=q_v(x)+z+b\,q_v(e).
$$ {#eq-sf-reading}
Someone who knows $x$ and $z$ can subtract $q_v(x)+z$, and is left with $b\,q_v(e)$. If $q_v(e)\ne0$ this reveals the bit. If $q_v(e)=0$ it reveals nothing. So the readings know the bit $b$ exactly at those places where the two corners have different labels.

:::: definition {#d-sf-increment title="The increment of a difference"}
Let $Z_e$ be the mean flag of the readings $z_v(e)$ over all $v\mid p$, and let $F[\,\cdot\,]$ be the flag of the data in the brackets. The increment is
$$
\delta_e=\langle Z_e,F[x,z,b]\rangle-\langle Z_e,F[x,z]\rangle .
$$ {#eq-sf-delta}
It measures how much better the flag $Z_e$ fits when the digit $b$ is revealed [@openai-sha, Definition 1.6, p. 8].
::::

For $e=0$ the readings do not contain $b$, and $\delta_0=0$. If two corners $u$ and $u'$ have flags at distance $d$, then the increment is at most about $d\sqrt{\log r}$. So a close pair has a small increment.

## Too many corners: two must be close {#sf-upper}

The first bound is a pigeonhole principle for a metric space. The paper calls it "a metric form of the pigeonhole principle" (p. 3).

In a finite-dimensional ball only boundedly many points can keep a fixed distance from each other. Here the dimension is not bounded, and the ordinary principle fails. A plane with many lines shows this: over an infinite field the flags of infinitely many lines in a plane all have distance 1 from each other. What saves the argument is a second quantity. At each place there are at most $\#\Gamma$ different
readings, so the spaces they generate together are not much larger than each one. This controls the span of all flags at once. Moreover the bound is an average over places with weights that add up to 1, so the number of places does not enter.

The packing theorem (Theorem 4.4) turns this into a statement about two corners. There are $2^{m_0}$ corners, and the available room has logarithmic size about $\log\#\Gamma$. So there are two different corners with
$$
\abs{\delta_e}\le\Bigl(2+\frac{11}P\Bigr)\max(1,\log\#\Gamma)\,\frac{\log r}{m_0\log2}\ \le\ P^{-4},\qquad e=u-u'\ne0,
$$ {#eq-sf-upper}
for large $P$ [@openai-sha, Theorem 22.2, p. 9]. The denominator $m_0$ is about $P^{100}$, while $\log\#\Gamma$ and $\log r$ are of order $\log P$. The exponent 4 is generous.

We have no control over which pair is close. So the opposite bound must hold for every pair.

## Too much order: no two can be close {#sf-lower}

Fix any $e\ne0$. The torsor $T_e$ belongs to the class $c_e\xi$, where $c_e=\sum_ie_i2^{i-1}$. For the diagonal $e=(-1,1,1)$ of a cube with three digits we get $c_e=-1+2+4=5$, and $T_e$ belongs to $5\xi$. By [[eq-sf-difference]] its order is at least $M/n$, so it is huge.

What good is a large order? It says that $T_e$ has no point over any field of small degree.

:::: proposition {#p-sf-degree title="A point of degree $d$ on a torsor kills its class $d$ times"}
Let $T$ be a torsor under $A$ over $k$. If $T$ has a point over an extension of degree $d$, then $d\,[T]=0$. So the order of $[T]$ divides $d$.
::::

::: proof
Let $K$ be the extension, of degree $d$. Restricting the class to $K$ gives $0$, since $T$ has a point there. The corestriction from $K$ to $k$ maps this $0$ to $d\,[T]$, because restriction followed by corestriction is multiplication by $d$.
:::

This is used in a surprising direction. We want to cut out points on $T_e$ by equations with small coefficients that satisfy conditions modulo $p$. The construction could fail if all available equations had a common zero. But the common zeros would then contain a point of small degree, bounded by a power of $P$. By [[p-sf-degree]] the order of $T_e$ would be bounded by a power of $P$, and it is not. So the equations
have no common zero, and there is enough freedom to choose them.

The result is a point with two prescribed faces (Proposition 2.4). For every $e\ne0$ and every $\tau\in\Gamma$ there is an algebraic point $H_{e,\tau}$ on $T_e$ such that

- its height, measured from a suitable origin $t_e$, is at most a constant times $1+P\,f^{1+1/g}$, where $g=\dim A$,
- among its conjugates, a share of at least $f$ reduces to the mark $s_e$ modulo $p$, and a share of at least $f$ reduces to the mark $s_e+\tau$, where $f=P^{-2/5}$.

The height is small compared with $Pf$, and this is what makes the point useful. Two conjugates that reduce to $s_e$ and $s_e+\tau$ differ by $\tau$ modulo $p$. Hence the same global point lets us compare a reading $y$ with a reading $y+b\tau$, at a cost that is small compared with the depth $\log p=P$ at which we look.

Why does such a translation reveal the bit? The smallest case can be proved in two lines.

:::: proposition {#p-sf-bit title="A translation by one bit carries information"}
Let $y$ and $b$ be independent fair bits, and let $y'=y+b$ modulo 2. Then $y$ and $y'$ are independent fair bits, and together they determine $b$.
::::

::: proof
The map $(y,b)\mapsto(y,y+b)$ is a bijection on pairs of bits. So $(y,y')$ is uniform on four values, which means that $y$ and $y'$ are independent and fair. And $b=y'-y$.
:::

Suppose now that a flag $U$ fits the reading $y$ with a positive pairing, and that, up to a small error, it fits $y'$ equally well. Since $y$ and $y'$ are independent, the two pairings add:
$$
\langle U,F[y,b]\rangle=\langle U,F[y,y']\rangle\ \ge\ \langle U,F[y]\rangle+\langle U,F[y']\rangle .
$$ {#eq-sf-super}
So revealing $b$ increases the pairing by at least $\langle U,F[y']\rangle$, a definite positive amount [@openai-sha, Example 1.7, p. 11]. The two faces of $H_{e,\tau}$ provide exactly the equality of the two fits, because one algebraic point cannot treat its conjugates differently.

This is where the full proof needs more than one bit. A single $b\tau$ may lie in a small subgroup of $\Gamma$. So the paper uses independent digits $b_i\in\{0,\ldots,r-1\}$ and elements $\tau_i$ such that $\sum b_i\tau_i$ is uniform on $\Gamma$, by the uniqueness of expansions in base $r$. It repeats this in many blocks and averages. The outcome is a constant $c_{A,k}>0$, independent of $M$, with
$$
\delta_e\ \ge\ \frac{c_{A,k}}P\qquad\text{for every }e\ne0 .
$$ {#eq-sf-lower}

## The collision {#sf-collision}

Now put the two bounds side by side. By [[eq-sf-upper]] some $e\ne0$ has $\abs{\delta_e}\le P^{-4}$. By [[eq-sf-lower]] every $e\ne0$ has $\delta_e\ge c_{A,k}/P$. Together
$$
\frac{c_{A,k}}P\ \le\ \delta_e\ \le\ \frac1{P^4},\qquad\text{so}\qquad P^3\le\frac1{c_{A,k}} .
$$ {#eq-sf-collision}
But $P$ tends to infinity with $M$, and an infinite group would supply arbitrarily large $M$. This is a contradiction.

:::: figure {#f-sf-bounds viz="bsd-sha-two-bounds" height="420"}
Schematic. Packing produces two multiples with nearly equal flags, while the large order keeps every two multiples apart, and for large $P$ both cannot hold.

```vizspec
Purpose: show the two bounds on one quantity and the point where they stop being compatible.
Scene: left, a glass cube whose eight corners carry the multiples 0, xi, 2xi, ..., 7xi. Edges join corners that have equal labels in all selected columns. Right, a plot with two logarithmic axes, P horizontal and
  delta vertical, with the falling curves P^(-4) and c/P.
Math: some nonzero e has |delta_e| <= P^(-4), and every nonzero e has delta_e >= c/P. The curves meet at P = c^(-1/3). To the right of this point no value of delta_e is possible.
Controls: tap the label columns to select or drop them. Slider for P. Slider for an illustrative constant c between 0.001 and 1.
Motion: when P passes the crossing, the teal overlap shrinks to zero, and a red gap opens. The edges of the cube appear and fade with the selected columns.
Colors: teal multiples and overlap, gold lower bound c/P, blue upper bound P^(-4), red contradiction.
Default state: two columns selected, given by the lowest two digits, c = 0.01, P = 3. The curves still overlap, and the crossing is at 4.64.
Data: none. The constant c is illustrative, and the paper gives no numerical value.
Checks: with no column selected all corners are joined. With the three digit columns selected no edge remains. At P = c^(-1/3) both bounds are equal.
Reader takeaway: a finite group is what remains when both bounds have to hold.
```
::::

::::: card {#t-sf-finite kind="theorem" title="The Tate-Shafarevich group of an abelian variety over a number field is finite" source="openai-sha"}
:::: statement
For every number field $k$ and every abelian variety $A$ over $k$, the group $\Sha(A/k)$ is finite.
::::
:::: plain
Only finitely many torsors of a given abelian variety can have points everywhere locally and none globally.
::::
:::: why
Before this theorem, finiteness was known over $\QQ$ mainly for elliptic curves with $\ran\le1$, by [[t-ro-low]], and for certain families in higher dimension. In the leading-term formula the order $\#\Sha$ is a factor, and it is now known to be a number in every rank.
::::
:::: idea
The multiples of a class of large order would be too many to stay apart and too different to come together.
::::
:::: sketch {loc="Theorem 1.1, p. 1, and Section 1.3, pp. 3-12"}
1. By [[p-sf-order]] an infinite group gives $\xi$ of arbitrarily large order $M$. Choose $p$ and $m_0$ as above, and form $2^{m_0}$ multiples.
2. Labels at the places above $p$ give a mean flag for each multiple (Theorem 21.3). This needs an arithmetic square, a synthetic substitute for a product of two curves. Its existence uses simultaneous interpolation (Theorem 17.5) and packing in a simultaneous form (Theorem 18.5).
3. Packing gives the upper bound [[eq-sf-upper]] for one difference $e\ne0$.
4. The large order gives points with two prescribed reductions and small height, and the translation between the reductions gives the lower bound [[eq-sf-lower]] for every $e\ne0$.
5. The bounds contradict each other by [[eq-sf-collision]].

The full argument takes 606 pages. We have left out how the flags are built from spaces of sections and how the errors are controlled. To find sections with local conditions, the paper applies the Riemann hypothesis for Dedekind zeta functions to auxiliary fields [@openai-dedekind-erh]. It uses no information about the L-function of $A$.
::::
:::: example
For $E:y^2=x^3-17^2x$ we found in chapter [[selmer-and-sha]] that $\Sha[2]$ has order 4. The theorem says that the whole group is finite. It does not say that the order is 4.
::::
:::: lean {decl="SAV.AbVar.finite_tateShafarevich" file="OAI/NumberTheory/ShaAV/Comparator.lean"}
This declaration covers abelian varieties over number fields, and its Comparator statement is `ShaAV.lean`, lines 126 to 127.
::::
:::: used
Used in [[t-sf-corank]], and through it in chapter [[verification-and-frontier]].
::::
:::::

The case of elliptic curves over $\QQ$ has its own row, `ShaFiniteness.lean`, line 74, with the declaration that we cited in [[t-ss-finite]] [@openai-lean-386].

::: warning
This is a proof by contradiction, and what it gives is finiteness. It does not give the order of $\Sha(A/k)$, no practical bound for it, and no list of its elements. The order is what the leading-term formula predicts, and that formula is a separate question.
:::

## What finiteness gives {#sf-consequence}

The first consequence is about Selmer groups. Recall that $\Sel_{\ell^\infty}$ is the union of the Selmer groups for the powers of a prime $\ell$, and that its corank counts full directions.

::::: card {#t-sf-corank kind="corollary" title="At every prime, the Selmer corank is the rank" source="openai-sha"}
:::: statement
Let $A$ be an abelian variety over a number field $k$. For every prime $\ell$,
$$
\corank_{\ZZ_\ell}\Sel_{\ell^\infty}(A/k)=\rank A(k).
$$ {#eq-sf-corank}
::::
:::: plain
Descent sees the rank correctly at every prime, once we count only the directions that persist.
::::
:::: why
Before, the Selmer coranks at different primes were not known to be equal. Now they are all equal to one number.
::::
:::: idea
A finite group contributes nothing to a corank.
::::
:::: proof
The proof of [[t-ss-corank]] applies to $A$ over $k$ without change and gives
$$
\corank_{\ZZ_\ell}\Sel_{\ell^\infty}(A/k)=\rank A(k)+\corank_{\ZZ_\ell}\Sha(A/k)[\ell^\infty].
$$
By [[t-sf-finite]] the last group is finite, so its corank is 0. This is part of Corollary 1.8 on p. 14 of the paper.
::::
:::: example
For conductor 389 the rank is 2. So $\Sel_{\ell^\infty}$ has corank 2 for $\ell=2,3,5$, and for every other prime.
::::
:::: used
Used in chapter [[verification-and-frontier]], where it is combined with the rank equality.
::::
:::::

This equality is part of the Lean library, but it has no comparison row of its own. It lives on the arithmetic side. Neither the rank nor the Selmer corank mentions an L-function, and finiteness of $\Sha$ creates no link to one.

There is a second consequence, about single equations. When a torsor has local points everywhere and no global point, can we see a reason?

:::: corollary {#c-sf-brauer title="The obstruction is always a Brauer class" source="openai-sha"}
A torsor under $A$ over $k$ has a rational point if and only if its Brauer-Manin set is nonempty. If it has points everywhere locally and its class has order $m>1$, then a single algebraic Brauer class obstructs. Its local invariants are constant and add up to $1/m$.
::::

This is Corollary 1.10 on p. 14. In Lind's example [[t-ss-lind]] we saw such a reason by hand, with a reciprocity law in the role of the Brauer class. The corollary says that for torsors under abelian varieties there is always a reason of this type.

::: aside
The same pattern will return in chapter [[function-fields]] with a different ending. There, a hypothetical object lets two parties exchange two whole messages too cheaply. Here, one digit is detected, and the contradiction is between two distances. The translation $y\mapsto y+b\tau$ plays the same role in both.
:::

::: recap
If $\Sha(A/k)$ were infinite, it would contain a class of huge order. Its first $2^{m_0}$ multiples become points of a metric space of flags. Packing makes two of them close, with $\abs{\delta_e}\le P^{-4}$. The large order of every difference produces points with two prescribed reductions, and these force $\delta_e\ge c_{A,k}/P$ for every pair. For large $P$ this is impossible, so $\Sha(A/k)$ is finite,
and every Selmer corank equals the rank. None of this concerns the L-function. Chapter [[rank-equals-order]] takes up that question with the same tools.
:::
