---
id: function-fields
title: Where the full formula is a theorem
part: 4
summary: Replace the rational numbers by the function field of a curve over a finite field, translate rank and Sha into geometry on a surface, and follow a four-step proof that gives the rank equality and the exact leading-term formula together.
needs: [rank-equals-order]
---

::: plain
There is a second world in which the same questions make sense. In it, whole numbers are replaced by polynomials whose coefficients come from a finite set. An elliptic curve then becomes a surface, and its rational points become curves drawn on that surface. In this world both parts of the conjecture are now theorems, the rank and the exact number.
:::

Chapter [[rank-equals-order]] proved the rank equality over $\QQ$ and left the leading coefficient aside. Is there any setting where the whole formula is known? There is, and it is an old testing ground. This chapter enters it, checks the formula on one example by hand, and then explains the proof. The proof does not use the papers on number fields. It uses the ideas of chapter [[tensor-geometry]] in a new way.

## Polynomials in place of integers {#ff-dictionary}

Let $\FF_q$ be a finite field with $q$ elements and characteristic $p$. The polynomial ring $\FF_q[t]$ behaves like $\ZZ$: it has division with remainder, unique factorization, and finite residue fields. Its field of fractions $\FF_q(t)$ plays the part of $\QQ$.

:::: definition {#d-ff-field title="Global function field"}
A global function field is the field $K=\FF_q(B)$ of rational functions on a smooth projective curve $B$ over a finite field $\FF_q$. Its places are the closed points $v$ of $B$. The residue field at $v$ has $q_v=q^{\deg v}$ elements.
::::

An elliptic curve $E$ over $K$ is given by an equation whose coefficients are functions on $B$. At almost every point $v$ of $B$ we can evaluate the coefficients and get an elliptic curve over a finite field. So $E$ has traces $a_v$ and an Euler product
$$
L(E/K,s)=\prod_{v\ \mathrm{good}}\bigl(1-a_vq_v^{-s}+q_v^{1-2s}\bigr)^{-1}\cdot\prod_{v\ \mathrm{bad}}(\ldots),
$$ {#eq-ff-l}
exactly as in chapter [[l-function]]. One thing is much better than over $\QQ$. This function is a rational function of the single variable $q^{-s}$. Its continuation to $s=1$ is not a difficulty here.

Now comes the change of view. As $v$ moves along $B$, the reduced curves sweep out a surface $S$ over $\FF_q$ with a map to $B$. A rational point of $E$ picks one point on each of these curves. So it draws a curve on $S$ that crosses every fiber once.

| over $K=\FF_q(B)$ | on the surface $S$ over $\FF_q$ |
| :--- | :--- |
| a place $v$ | a fiber of $S\to B$ |
| a rational point | a curve that meets each fiber once |
| the rank | number of independent curves, minus fibral ones |
| $\Sha(E/K)$ | the Brauer group $\Br(S)$ |
| $\ran$ | order of the pole of $\zeta(S,s)$ at $s=1$, with the same correction |

:::: definition {#d-ff-picard title="Picard number and Brauer group"}
Let $S$ be a smooth projective surface over $\FF_q$. The Picard number $\rho(S)$ is the rank of the group of divisors on $S$ up to numerical equivalence. The Brauer group $\Br(S)$ classifies families of matrix algebras over $S$ up to those of the form $\operatorname{End}(V)$ for a vector bundle $V$.
::::

The fourth line of the table is a theorem of Artin and Grothendieck: for the Jacobian of the generic fiber, and a surface with a section, $\Sha\cong\Br(S)$ [@tate1966]. An element of $\Sha$ is a torsor that is trivial near each point of $B$. An element of $\Br(S)$ is an algebra that is a matrix algebra near each point of $S$. Both are objects with no local defect and a global one.

## The rank equality becomes a statement about curves {#ff-tate}

The zeta function of $S$ counts its points over all extensions of $\FF_q$. Its pole at $s=1$ comes from the part of the cohomology $H^2$ on which Frobenius acts as multiplication by $q$. Every curve on $S$ contributes a class of this kind. So the order of the pole is at least $\rho(S)$. Tate asked whether curves account for all of it.

::::: card {#t-ff-tate kind="theorem" title="The pole of the zeta function of a surface counts its curves" source="openai-tate"}
:::: statement
Let $S$ be a smooth projective surface over a finite field. Then
$$
-\operatorname{ord}_{s=1}\zeta(S,s)=\rho(S).
$$ {#eq-ff-tate}
Equivalently, for every prime $\ell\ne p$, each class in $H^2$ of the surface with $\ell$-adic coefficients that Frobenius permits is a combination of classes of curves on $S$.
::::
:::: plain
If counting points suggests that a surface should carry a certain number of independent curves, then those curves exist.
::::
:::: why
For a surface that comes from an elliptic curve, this is the rank equality. As there, one side is a count made with finite fields, and the other side asks for objects that must be found.
::::
:::: idea
A permitted class without a curve would give a cheap way to exchange two messages, and such a way does not exist.
::::
:::: sketch {loc="Theorem 1.1, p. 1, and the outline on pp. 2-7"}
1. A permitted class that is not a combination of curves gives Brauer classes of growing order. This is [[p-ff-order]].
2. A nonzero Brauer class lowers the rank of a certain matrix by a fixed share.
3. Tensor powers amplify the loss until the error is negligible. This is [[p-ff-amplify]].
4. The resulting procedure exchanges two long messages with too little communication (Lemma 2.12).

The next three sections go through these steps.
::::
:::: lean {decl="OAI.ArithmeticGeometry.FunctionField.Comparator.tate_divisors_surface" file="OAI/AlgebraicGeometry/FunctionFieldBSD/Comparator.lean"}
This declaration covers divisors on varieties of dimension at most two with $\QQ_\ell$ coefficients, and its Comparator statement is `TateDivisorsSurface.lean`, lines 327 to 334.
::::
:::: used
Used for the full formula in [[t-ff-bsd]].
::::
:::::

A version with $\ZZ_\ell$ coefficients has its own declaration, `tate_divisors_surface_integral`, and its own row, lines 339 to 346 of the same file [@openai-lean-386]. The paper also proves the statement for divisors on smooth proper varieties of any dimension, and over any finitely generated field of characteristic $p$ [@openai-tate, Main Theorem, p. 1]. That more general form is in the paper only.

The link between the two halves is older. The order of vanishing is always at least the rank. For the Jacobian of the generic fiber, Tate showed in 1966 that equality holds exactly when the $\ell$-primary part of $\Sha$ is finite for one prime $\ell\ne p$ [@tate1966, Theorem 5.2]. Kato and Trihan proved that finiteness of a single primary part is enough for the whole formula [@kato-trihan2003, p. 541].

::: warning
The equivalence between finiteness of $\Sha$ and the rank equality belongs to function fields. Nothing like it is known over $\QQ$. In chapter [[rank-equals-order]] the rank equality was proved without the finiteness of $\Sha$, and in chapter [[sha-is-finite]] finiteness gave no information about the L-function.
:::

## One example by hand {#ff-example}

Let us test the full formula once, on the simplest kind of curve over a function field. Take $E_0:y^2=x^3-x$ over $\FF_5$. For $x=0,1,4$ the right side is 0, which gives one point each. For $x=2$ it is $6=1$, and for $x=3$ it is $24=4$. Both are squares and give two points each. With the point at infinity, $\#E_0(\FF_5)=8$, so $a=6-8=-2$. The roots of $X^2+2X+5$ are
$$
\alpha=-1+2i,\qquad\beta=-1-2i,\qquad\alpha\beta=5 .
$$

Now let $B=E_0$ and $K=\FF_5(E_0)$, and regard $E_0$ as an elliptic curve $E$ over $K$ with constant coefficients.

**The rank.** A point of $E$ over $K$ is a map $E_0\to E_0$. Up to translations by the 8 points of $E_0(\FF_5)$, this is an endomorphism. Over $\FF_5$ the curve has the endomorphism $(x,y)\mapsto(-x,2y)$, whose square is $-1$ because $2^2=-1$ in $\FF_5$. We call it $i$. The endomorphisms are the Gaussian integers $a+bi$, so $\ralg=2$.

**The order.** Write $u=5^{-s}$. Multiplying the Euler factors of the constant curve gives
$$
L(E/K,s)=\frac{(1-\alpha^2u)(1-\alpha\beta u)^2(1-\beta^2u)}{(1-\alpha u)(1-\beta u)(1-5\alpha u)(1-5\beta u)} .
$$ {#eq-ff-constant}
At $s=1$ we have $u=1/5$. The factor $1-\alpha\beta u=1-5u$ vanishes there, and it occurs twice. No other factor vanishes, since $\alpha^2=-3-4i$ is not 5. So $\ran=2=\ralg$.

**The leading coefficient.** Near $s=1$ we have $1-5^{1-s}\approx(s-1)\log5$. The other factors in the numerator give
$$
\Bigl|1-\frac{-3-4i}5\Bigr|^2=\frac{8^2+4^2}{25}=\frac{16}5 .
$$
In the denominator, $(1-\alpha/5)(1-\beta/5)=1+\tfrac25+\tfrac15=\tfrac85$ and $(1-\alpha)(1-\beta)=8$. Therefore
$$
\lim_{s\to1}\frac{L(E/K,s)}{(s-1)^2}=\frac{16/5}{(8/5)\cdot8}\,(\log5)^2=\frac{(\log5)^2}4 .
$$ {#eq-ff-lead}

**The other side.** The torsion subgroup has 8 elements. The height pairing of an endomorphism $\varphi$ with itself is $2\deg(\varphi)\log5$. The endomorphisms $1$ and $i$ both have degree 1 and are orthogonal, so the regulator is $(2\log5)^2=4(\log5)^2$. All reductions are good, and the volume factor is 1. The formula therefore asks for
$$
\frac{\#\Sha\cdot4(\log5)^2}{8\cdot8}=\frac{(\log5)^2}4,\qquad\text{so}\qquad\#\Sha(E/K)=4 .
$$ {#eq-ff-four}

We get a whole number, and even a square, as it should be. The factor $(\log5)^2$ has canceled. The number 4 also has a meaning. The Frobenius map is $\alpha=-1+2i$, and it generates the ring $\ZZ[2i]$, which has index 2 in $\ZZ[i]$. The square of this index is 4. For constant curves of this kind the formula was proved by Milne in 1968 [@milne1968].

## Step one: a missing curve makes Brauer classes {#ff-order}

We return to the proof. Suppose there is a permitted class that no combination of curves explains. What can we build from it?

Fix a prime $\ell\ne p$. The class can be taken as an element $\gamma$ of $H^2(S,\ZZ_\ell(1))$. For each $t$ there is an exact sequence
$$
0\to\Pic(S)/\ell^t\to H^2(S,\mu_{\ell^t})\to\Br(S)[\ell^t]\to0 .
$$ {#eq-ff-kummer}
It has the same shape as the descent sequence [[eq-ss-sequence]]. In the middle is something that can be computed. On the left is what comes from real curves, and on the right is the error. Let $b_t\in\Br(S)[\ell^t]$ be the image of $\gamma$ modulo $\ell^t$. These elements satisfy $\ell\,b_{t+1}=b_t$.

:::: proposition {#p-ff-order title="A class without a curve gives Brauer classes of growing order"}
If $\gamma$ is not in the $\ZZ_\ell$-span of the classes of curves, then there is an index $i$ such that $b_t$ has order $\ell^{t-i+1}$ for every $t\ge i$.
::::

::: proof
Suppose first that $b_t=0$ for all $t$. By [[eq-ff-kummer]] the class $\gamma$ is a combination of curves modulo $\ell^t$ for every $t$. The span of the curves is a finitely generated $\ZZ_\ell$-module, so it is closed, and $\gamma$ lies in it. This was excluded.

So let $i\ge1$ be the first index with $b_i\ne0$. For $t\ge i$ we have $\ell^{t-i}b_t=b_i\ne0$ and $\ell^{t-i+1}b_t=\ell b_i=b_{i-1}=0$, where $b_0=0$. Hence the order of $b_t$ is exactly $\ell^{t-i+1}$.
:::

In particular $\Br(S)$ would be infinite. This resembles the start of chapter [[sha-is-finite]], where an infinite $\Sha$ produced classes of large order. Again the plan is to show that an object of large order can do too much.

## Step two: a nonzero class lowers a rank {#ff-rank}

What can a Brauer class do? It can answer a question of the form "is $x$ equal to $j$?"

Take labels $x$ and $j$ modulo $\ell^t$, and a Brauer class $\beta_t$ of order between $c\,\ell^t$ and $\ell^t$. We ignore the small constant $c$ here. Then
$$
(x-j)\,\beta_t=0\quad\text{if and only if}\quad x=j .
$$ {#eq-ff-test}
A Brauer class can be used to twist vector bundles. A twisted bundle of rank one exists only if the class is zero. So on one side of [[eq-ff-test]] there are twisted line bundles, and on the other side there are none.

To turn this into a matrix, the paper takes two curves on the surface that meet in one point, and thickens their union. On it live two bundles with opposite twists. If both had a nonzero section, then their product would extend to the whole surface as a map of rank one, and its image would give a twisted line bundle (Lemma 5.5). For a nonzero class this is impossible. So certain sections are missing, and a matrix that records them has smaller rank.

The outcome is a square matrix $T(x,j)$ for each pair of labels. Its rank fraction, the rank divided by the size, satisfies
$$
\varrho\bigl(T(x,j)\bigr)\ge1-t^{-10}\ \text{ if }x=j,\qquad
\varrho\bigl(T(x,j)\bigr)\le1-\delta\ \text{ if }x\ne j,
$$ {#eq-ff-fraction}
with a constant $\delta>0$ that does not depend on $t$ [@openai-tate, pp. 4-5].

This is a test, but a poor one. A wrong guess loses only the share $\delta$. There are about $\ell^t$ wrong guesses, and together they outweigh the right one.

## Step three: repeat the test {#ff-amplify}

How does one improve a noisy test? By repeating it. For matrices, the repetition is a tensor product.

:::: proposition {#p-ff-amplify title="Tensor powers separate the right label from the wrong ones"}
Let $T_1,\ldots,T_k$ be nonzero square matrices and let $\varrho$ denote rank divided by size.

1. $\varrho(T_1\otimes\cdots\otimes T_k)=\varrho(T_1)\cdots\varrho(T_k)$.
2. If every $\varrho(T_i)\ge1-\epsilon$ with $0\le\epsilon\le1$, then the product is at least $1-k\epsilon$.
3. If for each of $N$ wrong labels every factor has $\varrho\le1-\delta$, then the $N$ products add up to at most $N(1-\delta)^k$.
::::

::: proof
For the first part, choose bases on both sides so that each $T_i$ is diagonal, with $\rank T_i$ ones followed by zeros. The tensor product is then diagonal too. Its entries are the products of the entries, and such a product is 1 exactly when every factor is 1. So ranks multiply. Sizes multiply as well, and so do the fractions.

The second part is Bernoulli's inequality $(1-\epsilon)^k\ge1-k\epsilon$. For the third part, each product is at most $(1-\delta)^k$ by the first part, and there are $N$ of them.
:::

With [[eq-ff-fraction]] the right label keeps at least the share $1-k\,t^{-10}$, and all wrong labels together have at most $\ell^t(1-\delta)^k$. Take $k$ of size $t^2$. Then the first quantity still tends to 1, and the second tends to 0, because the exponent $t^2$ beats the exponent $t$.

::: example
Take $\ell=2$, $t=20$, $\delta=0.1$, and $k=t^2=400$. There are about a million labels. The right one keeps at least $1-400\cdot20^{-10}$, which is less than $10^{-10}$ away from 1. The wrong ones add up to at most $2^{20}\cdot0.9^{400}\approx5\cdot10^{-13}$. With a single copy, $k=1$, the bound for the wrong ones would be about $940{,}000$.
:::

What do we do with the good test? For a label $j$ let $S_j$ be the shift that sends the basis vector $f_y$ to $f_{y+j}$. Let $P_j(x)$ be the tensor product of $k$ copies of the test. Then
$$
\sum_jP_j(x)\otimes S_j=P_x(x)\otimes S_x+\text{(an error of small rank fraction)} .
$$ {#eq-ff-shift}
The left side runs over all labels, and it does not single out $x$. The right side is, up to a small error, the shift by $x$. So we have performed the operation $y\mapsto y+x$ without ever sending $x$ as a whole.

:::: figure {#f-ff-amplifier viz="bsd-tensor-amplifier" height="420"}
Adding 3 modulo 5: each further tensor factor halves the wrong shifts and leaves the right shift untouched. The example follows [@openai-tate, Figure 1.3].

```vizspec
Purpose: show that a test with a constant loss becomes reliable after few repetitions.
Scene: five glass columns labeled with the shifts 0 to 4 modulo 5. The height of a column is the rank fraction of that shift. Beside them stands a gauge for the sum of the four wrong shifts. An inset plots the general
  bounds against k on a logarithmic axis.
Math: the right shift has fraction 1 for every k. Each wrong shift has fraction 2^(-k), so the wrong sum is 4 * 2^(-k). General bounds: right at least 1 - k t^(-10), wrong sum at most l^t (1 - delta)^k, with k near t^2.
Controls: slider for the number of factors k from 1 to 12. Selector for the right shift from 0 to 4. In the inset, selector for l in {2, 3, 5} and sliders for delta and t.
Motion: raising k splits each wrong column in half and removes one half. The right column keeps its height.
Colors: teal right shift, red wrong shifts and their sum, gray axes.
Default state: right shift 3, k = 1, wrong sum equal to 2.
Data: none. All values follow from the formulas.
Checks: k = 1 gives wrong sum 2. k = 5 gives 1/32 for each wrong shift and wrong sum 1/8. In the inset l = 2, t = 20, delta = 0.1, k = 400 gives about 5e-13.
Reader takeaway: ranks multiply, so a constant loss becomes a tiny remainder.
```
::::

## Step four: an exchange that is too cheap {#ff-exchange}

Why is a cheap shift forbidden? Because three shifts exchange two messages.

::: steps
1. Start with two labels $(a,y)$, one held at each of two sites.
2. Add the first to the second. This gives $(a,\,y+a)$.
3. Subtract the second from the first. This gives $(-y,\,y+a)$.
4. Add the first to the second. This gives $(-y,\,a)$.
5. Change the sign of the first. This gives $(y,\,a)$.
:::

Each site now holds what the other one had. This is the familiar trick for swapping two registers of a computer without a third one. If labels have $t\log_2\ell$ bits, then an exchange should cost about that much communication in each direction. It cannot be done with less, even when matrix multiplications and small errors are allowed. This is Lemma 2.12 of the paper, and its proof uses Strassen's asymptotic spectrum, which we met in [[d-tg-spectral]].

So where does the communication take place? The test matrices were built on the surface $S$, and the two sites are far apart on it. To connect them the paper uses a second surface, the Hermitian surface
$$
u_0^{a+1}+u_1^{a+1}+u_2^{a+1}+u_3^{a+1}=0
$$ {#eq-ff-hermitian}
in $\PP^3$, where $a$ is a power of $p$. It carries so many curves that every permitted class comes from them, and its Brauer group has no $\ell^t$-torsion. A pencil of surfaces joins it to a projection of $S$ together with some planes. On the Hermitian side there is no twist, and all pieces fit together freely. Moving along the pencil transports this to $S$.

The members of the pencil are glued from small blocks, and each block can be chosen from a short list. So a block costs only about $\log t$ bits, while a label has about $t$ bits. Interpolation along the pencil brings the result back to the member that we need. With messages made of about $t^4$ labels, the total is far below what an exchange requires.

This contradicts the lower bound. So the class $\gamma$ was a combination of curves after all, and [[t-ff-tate]] follows. We have compressed the geometry of the pencil into a paragraph. In the paper it takes a large part of the 79 pages.

::: aside
Compare this with chapter [[sha-is-finite]]. Both proofs begin with a class of large order, and both use a translation of labels. There, the translation revealed one digit, and the contradiction was between two distances. Here, it moves whole messages, and the contradiction is between two amounts of communication. In both cases the pattern of chapter [[tensor-geometry]] returns: a price that no construction can beat.
:::

## Both parts of the conjecture {#ff-formula}

For a surface over $B$, [[t-ff-tate]] gives the rank equality, and by the older theorems the leading term follows. The paper then goes from Jacobians to all abelian varieties. An abelian variety $A$ sits inside a Jacobian as a factor up to finite groups, and a correspondence cuts it out (Section 13, p. 62).

::::: card {#t-ff-bsd kind="theorem" title="Over global function fields the full Birch and Swinnerton-Dyer formula holds" source="openai-tate"}
:::: statement
Let $A$ be an abelian variety over a global function field $K=\FF_q(B)$ of characteristic $p$, with dual $A^\vee$ and Néron model $\mathcal A$. Then $\Sha(A/K)$ is finite, including its $p$-primary part. The order of vanishing of $L(A/K,s)$ at $s=1$ equals $r=\rank A(K)$, and
$$
\lim_{s\to1}\frac{L(A/K,s)}{(s-1)^r}=
\frac{\#\Sha(A/K)\,\Reg(A/K)}{\#A(K)_{\tors}\,\#A^\vee(K)_{\tors}}\;q^{\chi(B,\Lie\mathcal A)}\prod_vc_v .
$$ {#eq-ff-bsd}
::::
:::: plain
In this world the L-function knows the number of independent points, and its first nonzero coefficient is given exactly by the arithmetic of the abelian variety.
::::
:::: why
This is the analog of both [[c-tc-rank]] and [[c-tc-leading]], for all ranks and all dimensions. No other class of global fields has such a theorem.
::::
:::: idea
The class of a missing curve would allow too cheap an exchange. Without such classes the Brauer group is finite, and earlier work then supplies every factor.
::::
:::: sketch {loc="Theorem 1.2, p. 2, and Section 13, p. 62"}
Reduce to a Jacobian, and choose a surface over $B$ with that generic fiber. By [[t-ff-tate]] the pole of its zeta function counts curves, and by the theorem of Artin and Tate this is equivalent to finiteness of $\Sha$ and to $r=\operatorname{ord}_{s=1}L$. The formula with all primary parts follows by the theorem of Kato and Trihan [@kato-trihan2003].
::::
:::: example
In [[eq-ff-four]] the formula gave $\#\Sha=4$ for a constant curve over $\FF_5(E_0)$ with rank 2. All factors were computed by hand.
::::
:::: lean {decl="OAI.ArithmeticGeometry.FunctionField.Comparator.birch_swinnerton_dyer" file="OAI/AlgebraicGeometry/FunctionFieldBSD/Comparator.lean"}
This declaration contains finiteness, the rank equality, and the leading term, and its Comparator statement is `FunctionFieldBSD.lean`, lines 721 to 748.
::::
:::: used
Used in chapter [[verification-and-frontier]] as the one setting where nothing of the conjecture is left open.
::::
:::::

Each factor in [[eq-ff-bsd]] has a partner in [[eq-tc-leading]]. The power of $q$ takes the place of the real period, since a function field has no real place. The numbers $c_v$ are the Tamagawa numbers again. The logarithms in $\Reg$ are natural, and each of them carries a factor $\log q$, as in our example.

Why does the exact formula come along with the rank here, and not over $\QQ$? Over a function field, both sides of the formula are read from the cohomology of one surface. Once the order of the pole is known to come from curves, the leading coefficient is a comparison of determinants in that cohomology. Over $\QQ$ no such surface is available. The proof in chapter [[rank-equals-order]] compares ranks and growth rates. It is not sensitive to a constant factor, and the leading coefficient is exactly such a factor.

::: recap
Over $K=\FF_q(B)$ an elliptic curve is a surface, points are curves on it, and $\Sha$ is its Brauer group. A permitted class without a curve gives Brauer classes of growing order. Each nonzero class lowers a rank by a constant share, tensor powers make the loss overwhelming, and the resulting shift exchanges two messages too cheaply. So every permitted class comes from curves. Hence $\Sha(A/K)$ is finite, the rank is the order of vanishing, and the exact leading-term formula holds for every abelian variety over a global function field. Chapter [[verification-and-frontier]] returns to $\QQ$ and lists what is checked and what is open.
:::
