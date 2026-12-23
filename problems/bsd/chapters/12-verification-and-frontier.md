---
id: verification-and-frontier
title: What is checked, and what is open
part: 4
summary: See what a machine check of these theorems does and does not establish, collect three consequences of the rank equality, and locate the part of the conjecture that is still open.
needs: [function-fields]
---

::: plain
A computer has checked the main theorems of this page, line by line. This chapter explains what such a check means and which statements it covers. Then it collects what we can now do that we could not do before. At the end one question is left. We know how fast the L-function vanishes, but for most curves of higher rank we cannot yet prove the exact size of what remains.
:::

The previous chapters stated theorems and sketched proofs of hundreds of pages. Why should a reader believe them? And what exactly has been proved, for which curves? This chapter takes stock. It is the place where the page records the status of each statement.

## What a machine check says {#vf-lean}

Lean is a programming language in which definitions, theorems, and proofs are written as code. A small program, the kernel, reads each proof and accepts it only if every step follows from the axioms by the rules of logic. The kernel does not know what an elliptic curve is. It does not judge whether a step is natural or interesting. It only checks.

This removes one kind of doubt and leaves another. If the kernel accepts a proof, then the theorem as written in Lean follows from the axioms. But does the theorem as written say what we think it says? A proof of many thousand lines uses many definitions. If one of them were wrong, a correct proof could prove the wrong statement.

:::: definition {#d-vf-comparator title="Comparator statement"}
A Comparator statement is a short Lean file that states a theorem with standard definitions, separately from the proof. A program then compares this statement with the theorem at the end of the large proof, checks that they are the same, and checks which axioms the proof uses.
::::

So a human reader has to read the short file only. The long proof is read by the machine. For the rank equality the statement takes four lines, `BSD.lean`, lines 53 to 56. It says that for an elliptic curve over $\QQ$ the rank of the group of points equals the order of vanishing of the L-function at 1.

There are six such statements in five files [@openai-lean-386].

| statement | file | lines |
| :--- | :--- | :---: |
| $\ralg=\ran$ for $E/\QQ$ | `BSD.lean` | 53-56 |
| $\Sha(E/\QQ)$ is finite | `ShaFiniteness.lean` | 74 |
| $\Sha(A/k)$ is finite, $k$ a number field | `ShaAV.lean` | 126-127 |
| full formula, $K$ a function field | `FunctionFieldBSD.lean` | 721-748 |
| Tate for divisors, $\QQ_\ell$ | `TateDivisorsSurface.lean` | 327-334 |
| Tate for divisors, $\ZZ_\ell$ | `TateDivisorsSurface.lean` | 339-346 |

The two statements on divisors cover varieties of dimension at most two.

::: lean {decl="WeierstrassCurve.Affine.Rat.weakBSD" file="OAI/NumberTheory/BSD/WeakBSD.lean"}
This is the declaration for the first row, the rank equality of [[t-re-equality]].
:::

::: example
The second and third rows overlap. An elliptic curve over $\QQ$ is an abelian variety over a number field, so the third statement contains the second in mathematical content. They are still two rows, because the short file for elliptic curves can be read without the definition of an abelian variety.
:::

## Four kinds of status {#vf-status}

Not every statement on this page has the same status. We distinguish four kinds.

**Proved, with a Comparator statement.** These are the six rows of the table.

**Proved in the Lean library, without a row of its own.** The Riemann hypothesis for the L-function of an elliptic curve over $\QQ$, [[t-er-rh]], is in this group. So is the equality of Selmer corank and rank, [[t-sf-corank]]. The kernel has checked these proofs too. But there is no short separate statement to compare them with, so a reader must check the definitions in the library itself.

**Proved in a paper only.** The Riemann hypothesis for higher symmetric powers belongs here, as does Tate's conjecture for divisors in arbitrary dimension and over finitely generated fields [@openai-tate, Main Theorem, p. 1]. The leading-term theorem for low Selmer corank, which we state below, is also cited from its paper. We make no claim about Lean for it.

**Open.** The leading-term formula over $\QQ$ for curves of rank two or more is open. It has neither a proof nor a check.

:::: figure {#f-vf-matrix viz="bsd-check-matrix" height="420"}
Six statements in five files can be compared by machine with the proofs behind them. The other results stand on the library or on the papers alone.

```vizspec
Purpose: show which statements have a Comparator row, which are in the Lean library without a row, and which are in papers only.
Scene: a board of glass tiles. The upper part has six rows, one for each Comparator statement. A gap follows, and then four rows: Riemann hypothesis for E, Selmer corank equals rank, symmetric powers, and Tate for divisors beyond dimension 2.
Math: 6 statements, 5 files, 48 checks in total.
Controls: tap a row for its statement, its file, its line range, and its declaration. Toggle between the views "by file" and "by theorem".
Motion: in the view "by file" the two rows for divisors slide together into one file.
Colors: filled teal for a row whose checks passed, teal outline for the library without a row, muted hatching for paper only.
Default state: the view by theorem, with the first row selected: BSD.lean, lines 53 to 56, declaration weakBSD.
Data: the six file names, line ranges, and declarations of the scope note for family 386, and the total of 48 checks from the verification log. The log on file gives no names for single checks and no count per row. The tiles are therefore drawn as an unnamed 6 by 8 grid, and a note on the figure says that this layout is ours.
Checks: six filled rows, five distinct files, two rows with a teal outline, two hatched rows. No tile carries a check name.
Reader takeaway: a check covers a precise statement, and not every theorem has one.
```
::::

### An independent run {#vf-run}

A check is most useful when someone else can repeat it. Andrew V. Sutherland of MIT did so and keeps a public verification log. It reports that in December 2026 all 48 checks passed, 48 out of 48, across the 6 Comparator challenges [@sutherland-log2026]. The runs took place on isolated checking machines. The proofs use only the three standard axioms of Lean, `propext`, `Classical.choice`, and `Quot.sound`. The solution proofs contain no `sorry`, which is the word that Lean uses for a gap.

What do the three axioms say? The first says that two statements that imply each other are equal. The second is the axiom of choice. The third allows the construction of quotients. Ordinary mathematics uses all three, and nearly every larger Lean library does as well. An extra axiom would be a warning sign, since any statement can be proved by assuming it.

::: warning
The run confirms formal consistency: the stated theorems follow from the stated axioms, with the definitions in the short files. It is not a review of the manuscripts. It does not say that the exposition is complete, that the credit is right, or that the methods have been understood by others. For that, people have to read the 896 pages of the rank paper.
:::

The status in one paragraph is this. The manuscripts were released on 2026-12-19 as raw research results. The listed statements are checked in Lean. Peer review is beginning, and the Clay rules ask for publication and a two-year waiting period.

## Congruent numbers without a hypothesis {#vf-congruent}

What does the rank equality give us? The oldest question comes first. Which whole numbers are areas of right triangles with rational sides?

In [[t-tc-tunnell]] we saw a finite test. One direction was proved in 1983, and the other needed the inequality $\ran\le\ralg$. That inequality is now [[t-re-zeros]], so the test is a theorem in both directions [@openai-bsd, Corollary 16.7].

::: example
Take $n=34$. It is even, so we use $t=4$ and the target $34/2=17$. We count integer triples.

1. For $x^2+4y^2+8z^2=17$, the case $z=0$ gives $x=\pm1$, $y=\pm2$, four triples. The case $z=\pm1$ leaves $x^2+4y^2=9$, so $x=\pm3$, $y=0$, again four triples. Hence $R_8=8$.
2. For $x^2+4y^2+32z^2=17$ only $z=0$ is possible, and $R_{32}=4$.

Since $8=2\cdot4$, the number 34 is congruent. And there is a triangle: the sides $24$, $\tfrac{17}6$, and $\tfrac{145}6$ have area $\tfrac12\cdot24\cdot\tfrac{17}6=34$. The corresponding point on $y^2=x^3-34^2x$ is $(-2,48)$ [@openai-bsd, Example 16.8].
:::

The test decides, and the triangle is a separate matter. If the counts say yes, we know that a triangle exists. The test does not produce it, and its sides may be enormous.

There is no circularity here. Tunnell's counts compute $L(E_n,1)$ up to a positive factor [@tunnell1983]. The rank equality turns the vanishing of this one value into a point.

## All coranks agree {#vf-coranks}

The second consequence combines two theorems of Part III. This is one of the few places where both are used together.

:::: corollary {#c-vf-corank title="Three ranks are one number" source="openai-bsd"}
Let $E$ be an elliptic curve over $\QQ$. For every prime $\ell$,
$$
\corank_{\ZZ_\ell}\Sel_{\ell^\infty}(E/\QQ)=\rank E(\QQ)=\operatorname{ord}_{s=1}L(E,s).
$$ {#eq-vf-three}
::::

::: proof
The first equality is [[t-sf-corank]], which rests on the finiteness of $\Sha$. The second is [[t-re-equality]], which does not use it.
:::

The paper proves this also over multiquadratic fields, that is, fields generated by square roots of rational numbers [@openai-bsd, Corollaries 16.3 and 16.5]. The reason is that over such a field the rank and the L-function split into those of quadratic twists over $\QQ$, as in [[eq-ro-rank]] and [[eq-ro-product]].

The left side of [[eq-vf-three]] is about descent at one prime. The right side is an analytic function that is made from all primes. In chapter [[rank-one-wall]] such a link was available only up to order one.

## An algorithm that always stops {#vf-algorithm}

Can we now compute the rank of any given curve? Before, there was a method that worked in practice, but nobody could prove that it always ends. Now it does.

::::: card {#t-vf-algorithm kind="theorem" title="There is an algorithm that computes the rank of every elliptic curve over the rationals" source="openai-bsd"}
:::: statement
There is an algorithm that takes an elliptic curve $E$ over $\QQ$, always terminates, and returns the rank, the torsion subgroup, and a basis of $E(\QQ)$ modulo torsion.
::::
:::: plain
Two searches run side by side. One looks for points and pushes the rank up from below. The other looks at the L-function and pushes it down from above. They must meet.
::::
:::: why
Mordell's theorem [[t-rp-mordell]] says that finitely many points generate the group, but its proof does not tell us when we have found them all. This algorithm knows when to stop.
::::
:::: idea
A lower bound and an upper bound for the same integer, each of which becomes sharp after finite time.
::::
:::: proof
We prove the claim for the rank. Let $r=\rank E(\QQ)$.

**From below.** List all rational points in order of height. For any finite set of points compute the determinant of the height pairing to growing precision. If the interval for the determinant excludes 0, then the points are independent. After finite time the list contains $r$ independent points, and their determinant is not 0, so the lower bound $r$ is found and certified.

**From above.** Compute the Taylor coefficients of $L(E,s)$ at $s=1$ with rigorous error bounds. If the interval for the $j$-th coefficient excludes 0, then $\operatorname{ord}_{s=1}L(E,s)\le j$. By [[t-re-equality]] the order is $r$, so the coefficient with $j=r$ is not 0. After finite time this is detected, and the upper bound $r$ is certified.

Run both searches at the same time, and stop when the bounds agree. The result is $r$.

The torsion subgroup is computed by known methods. From $r$ independent points one reaches a basis by a finite search, because the index of the subgroup that they generate is bounded with the help of heights [@openai-bsd, Corollary 16.9, p. 892].
::::
:::: example
For the curve of conductor 389 a search finds two independent points with small coordinates. The second Taylor coefficient of $L(E,s)$ is about $0.76$, and this is safely away from 0. So the lower and the upper bound are both 2, and the algorithm stops.
::::
:::::

Look at what the algorithm never does. It never tries to prove that a derivative is equal to 0. No numerical computation could do this, since a tiny number looks the same as zero. It only waits until some coefficient is visibly different from 0. That the first such coefficient has the right index is the content of the rank equality.

The theorem says nothing about the running time. The points of a basis can have a huge height, and then the search is very long. An algorithm that always stops is not the same as a fast one.

## The leading coefficient {#vf-leading}

We come to the part of the conjecture that remains. Chapter [[the-conjecture]] stated the leading-term formula [[eq-tc-leading]]:
$$
\frac{L^{(r)}(E,1)}{r!}=\frac{\Omega_E\,\Reg_E\,\#\Sha(E/\QQ)\,\prod_\ell c_\ell}{\#E(\QQ)_{\tors}^2} .
$$ {#eq-vf-leading}
In 1974 Tate described it as relating the behavior of a function at a point where it was not known to be defined to the order of a group that was not known to be finite [@tate1974]. Both gaps are now closed. The function is defined at 1 by modularity, the group is finite by [[t-sf-finite]], and the number $r$ is the same on both sides by [[t-re-equality]]. So the formula is a precise claim about two positive real numbers, for every curve. When is it a theorem?

::::: card {#t-vf-low kind="theorem" title="The exact formula holds when one Selmer corank is 0 or 1" source="openai-low-corank"}
:::: statement
Let $E$ be an elliptic curve over $\QQ$. Suppose that for some prime $q$ the group $\Sel_{q^\infty}(E/\QQ)$ has corank $s\in\{0,1\}$. Then $\ralg=\ran=s$, the group $\Sha(E/\QQ)$ is finite, and the leading-term formula [[eq-vf-leading]] holds exactly with $r=s$.
::::
:::: plain
If descent at a single prime leaves room for at most one direction, then the whole conjecture is true for this curve, including the exact number.
::::
:::: why
No other condition on the curve or on the prime is needed. Earlier results on the exact formula left out certain primes or required conditions on the reduction.
::::
:::: idea
A corank of at most one brings us below the wall of chapter [[rank-one-wall]]. There the ratio of the two sides is known to be a rational number, and it can be examined one prime at a time.
::::
:::: sketch {loc="Theorem 1.1, p. 3, and Section 1.3, pp. 4-5"}
A converse theorem at every prime turns the corank $s\le1$ into $\ran=s$ [@openai-selmer-converse]. Then [[t-ro-low]] gives $\ralg=s$ and the finiteness of $\Sha$. The ratio of the two sides of [[eq-vf-leading]] is a positive rational number. It remains to show that no prime divides it, above or below the line. The prime 2 is settled in a companion paper. For an odd prime $p$ the paper proves two facts when $E$ has no complex multiplication: the power of $p$ in the ratio has a fixed sign, and for $E$ and a suitable quadratic twist the two powers add up to 0. So both are 0. Curves with complex multiplication need a separate input in rank 0. In the end the ratio is 1.
::::
:::: example
The curve of conductor 37 has rank 1, with $\Sha$ trivial, no torsion, and Tamagawa number 1. The formula then reads $L'(E,1)=\Omega_E\,\Reg_E$, as in the ledger of [[f-tc-ledger]]. This is now an exact equality and not only a numerical match.
::::
:::::

The paper is dated 2026-10-07, before the theorems of December. With those theorems the hypothesis becomes simpler. By [[c-vf-corank]] every Selmer corank is equal to the rank, so the hypothesis holds exactly for the curves of rank 0 and 1. For them the leading-term formula is proved.

What happens in rank two? Take the curve of conductor 389. Both sides of [[eq-vf-leading]] can be computed to many digits, and they agree if $\#\Sha=1$. We know that $\Sha$ is finite. But we have no proof that the two sides are equal, and in fact no proof that their ratio is a rational number. The method for rank one relied on the Heegner point, which gives a formula for $L'(E,1)$ in terms of a height. No such formula is known for the second derivative of $L(E,s)$ over $\QQ$. The proof in chapter [[rank-equals-order]] does not help either, since it compares orders of growth and is blind to constant factors.

:::: figure {#f-vf-scope viz="bsd-scope-map" height="420"}
In rank two or more over $\QQ$ the order of vanishing is proved and the exact leading coefficient is open.

```vizspec
Purpose: show at a glance for which objects each part of the conjecture is proved.
Scene: a relief map with four rows and three columns of glass tiles. Rows: elliptic curves over Q of rank 0 or 1, elliptic curves over Q of rank 2 or more, abelian varieties over a number field, abelian varieties over a global function field. Columns:
  rank equality, Sha finite, leading-term formula. Proved tiles are raised, and open tiles are recessed.
Math: row 1: proved 1986-1990, proved 1990, proved October 2026. Row 2: proved December 2026, proved December 2026, open. Row 3: open in general, proved December 2026, open in general. Row 4: proved December 2026 in all three columns.
Controls: time slider with the stops 1977, 1990, October 2026, and December 2026. Tap a tile for its theorem, its hypothesis, and its source.
Motion: tiles rise when the slider passes their date.
Colors: teal proved, muted open, gold for partial results, violet outline around the rank column over Q, which is the official problem.
Default state: December 2026, with the open tile of rank 2 or more and leading term highlighted.
Data: dates and hypotheses as in the text. Notes on the tiles: 1977 is partial (complex multiplication and L(E,1) not 0). In 1990 the rows mean analytic rank. October 2026 assumes Selmer corank 0 or 1 at one prime, which is
  equivalent to rank 0 or 1 since December. "Open in general" allows special cases, such as an elliptic curve over Q regarded over a multiquadratic field.
Checks: in December 2026 exactly three tiles are not fully raised: the leading term for rank 2 or more over Q, the rank equality over number fields, and the leading term over number fields.
Reader takeaway: over Q one tile is left, and it is about a number.
```
::::

The map shows one more gap. Over number fields other than $\QQ$ the group $\Sha$ is finite for every abelian variety, but the rank equality is open in general. For many abelian varieties we do not even know that the L-function continues to $s=1$. This is another reminder that finiteness of $\Sha$ and the rank equality are separate theorems. For elliptic curves over a number field, finiteness does give the parity of the rank. By a theorem of T. Dokchitser and V. Dokchitser, the rank is then even or odd according to the root number [@dokchitser2011] [@openai-sha, p. 14].

The elliptic Riemann hypothesis, the finiteness of $\Sha$, and the rank equality share one toolkit, the arithmetic tensor geometry of chapter [[tensor-geometry]] with its normalized mean width. They do not form a chain. The proof of the rank equality uses the zeros, and neither of its two inequalities uses finiteness of $\Sha$ [@openai-bsd, p. 11].

## Three sentences to keep {#vf-three}

Here is the whole page in three statements. They are easy to mix up, so we give them in order.

1. **The official problem is the rank equality.** For every elliptic curve over $\QQ$, the rank is the order of vanishing of the L-function at 1. This is proved in the OpenAI manuscript of 2026-12-19 and checked in Lean. It is the statement that the Clay Mathematics Institute asks for [@wiles-clay].
2. **The leading-term formula is stronger.** It is proved when one Selmer corank is 0 or 1. In rank two or more it is open.
3. **Over global function fields both are proved.** This holds for every abelian variety, with every primary part of $\Sha$ included.

What could a proof of the open part look like? We can only say what it must do. It has to produce the regulator, which is a determinant of heights of several points at once, from the $r$-th derivative of one function. It has to detect the order of $\Sha$ exactly, and not only that it is finite. The function field case shows that both can come from one geometric object. Over $\QQ$ nobody has found such an object.

Chapter [[rational-points]] began with a line through two points on a cubic curve. Birch and Swinnerton-Dyer counted points modulo primes on an early computer, and saw that the counts seemed to know how many directions there are [@birch-sd1965]. That they do is now a theorem.

::: recap
Six statements in five files can be compared by machine with the proofs behind them, and an independent log reports 48 of 48 checks passed. The check covers precise statements under standard axioms, and peer review is a separate process that is beginning. The rank equality makes Tunnell's test unconditional, joins the Selmer coranks to the L-function, and gives an algorithm for the rank that always stops. The leading-term formula is proved for Selmer corank 0 or 1 over $\QQ$ and for every abelian variety over a global function field. For rank two or more over $\QQ$ it is open.

The question that remains is a number, not an order of vanishing.
:::
