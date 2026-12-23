---
id: the-conjecture
title: What was conjectured, in two strengths
part: 2
summary: State the rank conjecture and the stronger leading-term formula, check both on four curves, and keep track of which one is proved and where.
needs: [l-function]
---

::: plain
Two numbers belong to every elliptic curve. One counts independent rational points, and the other measures how flat the L-function is at its center. The conjecture says that they are equal. A stronger version also predicts the
exact size of the first nonzero coefficient of the L-function. The first statement is now proved over the rational numbers. The second is proved only for part of the curves.
:::

The rank counts something global that is hard to find. The order of vanishing is built from counts modulo primes, which a computer produces by the million. This chapter puts an equals sign between them, and then asks a second question: if the orders agree, what is the number in front?

Three sentences frame the whole page, and we state them before anything else.

1. The official Millennium problem asks for the equality $\ralg=\ran$ for every elliptic curve over $\QQ$. It is proved in the OpenAI manuscript of 2026-12-19 [@openai-bsd], and the final statement has been checked in Lean.
2. The refined formula for the leading coefficient over $\QQ$ is a stronger statement. It is proved when a certain number attached to the curve, the Selmer corank of chapter [[selmer-and-sha]], is 0 or 1 [@openai-low-corank]. In rank two or more it is open.
3. Over global function fields, where curves over a finite field play the part of $\QQ$, both statements are proved for every abelian variety [@openai-tate, Theorem 1.2, p. 2].

## The computation that started it {#tc-computation}

Around 1960 Birch and Swinnerton-Dyer computed the products
$$
C_E(x)=\prod_{\substack{p\le x\\ p\ \text{good}}}\frac{\#E(\FF_p)}p
$$ {#eq-tc-product}
for curves whose rank they could determine [@birch-sd1963] [@birch-sd1965]. By [[eq-lf-heuristic]] this is the reciprocal of the Euler product at $s=1$, stopped at $x$. A curve with many rational points should have many points modulo most primes, so the product should grow. They asked how fast.

We can repeat the experiment. The values below were computed for this page by counting points.

| conductor | rank | $C_E(97)$ | $C_E(997)$ | $C_E(9973)$ |
| ---: | ---: | ---: | ---: | ---: |
| 11 | 0 | 6.49 | 5.73 | 6.24 |
| 37 | 1 | 30.57 | 45.69 | 74.75 |
| 389 | 2 | 151.43 | 328.63 | 637.89 |
| 5077 | 3 | 435.74 | 1829.6 | 3096.5 |

The first row wanders around a constant. The others grow, and faster for higher rank. The growth is slow because the right scale is $\log x$. If $C_E(x)$ behaves like $C(\log x)^r$ for some exponent $r$, then $\log C_E(x)$ is close to a straight line of slope $r$ in the variable $\log\log x$. Between $x=97$ and
$x=9973$ that variable moves only from $1.520$ to $2.220$. The measured slopes over this stretch are $-0.06$, $1.28$, $2.06$, and $2.80$. They are not integers, but nobody would guess a different order from them.

:::: figure {#f-tc-slope viz="bsd-rank-slope" height="420"}
Curves with more independent points collect points modulo primes faster, and the slope suggests the rank. The convergence is slow and erratic, and the asymptotic law behind the picture is stronger than the rank conjecture.

```vizspec
Purpose: repeat the computation that led to the conjecture.
Scene: one plane with horizontal axis log log x and vertical axis log C_E(x). Four curves fan out by rank. Behind each lies a faint straight guide of slope 0, 1, 2, or 3,
  fitted only in its intercept.
Math: C_E(x) = product over good primes p <= x of #E(F_p)/p, for x up to 10,000.
Curves: conductor 11: y^2+y = x^3-x^2-10x-20. 37: y^2+y = x^3-x. 389: y^2+y = x^3+x^2-2x. 5077: y^2+y = x^3-7x+6.
Controls: slider for x on a logarithmic scale. Tap a curve to isolate it. Toggle between single factors #E(F_p)/p and the running product.
Motion: the four products draw from left to right together and separate.
Colors: blue products, from light to saturated by rank. Gold slope guides labeled r = 0, 1, 2, 3.
Default state: all four curves, x = 10,000.
Checks: C(97), C(997), C(9973) are 6.4878, 5.7345, 6.2358 for conductor 11; 30.573, 45.685, 74.746 for 37; 151.43, 328.63, 637.89 for 389;
  435.74, 1829.6, 3096.5 for 5077. log log x at these x is 1.520, 1.932, 2.220.
Reader takeaway: the slope follows the rank, slowly and with noise.
```
::::

## The rank conjecture {#tc-rank}

A statement about products that wander is hard to use. Chapter [[l-function]] gave us something better behaved. If the reciprocal product grows like $(\log x)^r$, then $L(E,s)$ should vanish at $s=1$ to order $r$. That order is an exact integer, so we give it a name.

:::: definition {#d-tc-ran title="Algebraic and analytic rank"}
The algebraic rank $\ralg$ of $E$ is the rank of the group $E(\QQ)$ in [[eq-rp-mordell]]. The analytic rank is
$$
\ran=\ord_{s=1}L(E,s),
$$ {#eq-tc-ran}
the order of vanishing defined in [[d-lf-sign]]. It is finite because $L(E,s)$ is not the zero function, and it is defined for every $E/\QQ$ because of [[t-lf-continuation]].
::::

The two ranks have different characters. A lower bound for $\ralg$ comes from exhibiting points, and an upper bound is hard. An upper bound for $\ran$ comes from exhibiting a nonzero derivative, and a lower bound is hard. The conjecture is that these two one-sided numbers meet.

::::: card {#c-tc-rank kind="conjecture" title="The rank conjecture, which is the official problem" source="wiles-clay"}
:::: statement
For every elliptic curve $E$ over $\QQ$,
$$
\ralg=\ran .
$$ {#eq-tc-rank}
Equivalently, $L(E,s)=c\,(s-1)^{\ralg}+\text{higher order terms}$ with $c\ne0$.
::::
:::: plain
The number of independent rational points on the curve equals the number of times its L-function vanishes at the center.
::::
:::: why
It turns a search with no known stopping point into a question about one function that can be computed. In its simplest case it says that the curve has infinitely many rational points exactly when $L(E,1)=0$.
::::
:::: idea
Each independent point produces extra points modulo almost every prime. These extra points push every factor of the L-function at $s=1$ slightly down, and the accumulated push is one zero for each independent direction.
::::
:::: sketch {source="openai-bsd" loc="Theorem 1.1, p. 1"}
The card keeps the name "conjecture" because that is how the statement is known. It is now a theorem. The proof establishes the two inequalities $\ralg\le\ran$ and $\ran\le\ralg$ by separate arguments, and neither of them uses the finiteness of $\Sha$ [@openai-bsd, p. 11]. Part III explains both.
::::
:::: example
For conductor 37 the group $E(\QQ)$ is generated by $(0,0)$, so $\ralg=1$. The sign is $-1$, so $L(E,1)=0$, and $L'(E,1)=0.306000$ is not zero, so $\ran=1$.
::::
:::: lean {decl="WeierstrassCurve.Affine.Rat.weakBSD" file="OAI/NumberTheory/BSD/WeakBSD.lean"}
The Lean statement is the equality of the two ranks for every elliptic curve over $\QQ$. It does not contain the leading-term formula.
::::
:::: used
Used for the congruent number problem in [[t-tc-tunnell]] and as the target of chapters [[selmer-and-sha]] and [[rank-one-wall]].
::::
:::::

The official description uses an L-function without the factors at primes dividing $2\Delta$ [@wiles-clay, p. 2]. We saw at the end of chapter [[l-function]] that this does not change the order at $s=1$, so it does not change the conjecture.

## The number in front {#tc-leading}

When two functions vanish to the same order, the next question is about the coefficient. Here $L(E,s)=c(s-1)^{\ran}+\cdots$, and $c=L^{(r)}(E,1)/r!$ with $r=\ran$. Is this number arbitrary?

Birch and Swinnerton-Dyer found that it is not. In rank 0 they saw $L(E,1)$ divided by a period come out as a rational number, again and again with a square as its main part. The final form collects everything that is known to measure an elliptic curve. We list the ingredients first.

- The real period $\Omega_E=\int_{E(\RR)}\abs\omega$, where $\omega=\dd x/(2y+a_1x+a_3)$ is the invariant differential of a minimal integral equation. If the real curve has two components, both are included.
- The regulator $\Reg_E=\det\langle P_i,P_j\rangle$ for a basis $P_1,\dots,P_{\ralg}$ of $E(\QQ)$ modulo torsion, with the pairing of [[eq-rp-pairing]], so that $\langle P,P\rangle=2\hhat(P)$. In rank 0 it is 1. It measures how large the generators are.
- The Tamagawa number $c_p$ for each bad prime. It is the index in $E(\QQ_p)$ of the points whose reduction modulo $p$ is not the singular point.
- The order of the torsion subgroup $E(\QQ)_{\tors}$, which enters as a square.
- The order of the Tate-Shafarevich group $\Sha(E/\QQ)$. This group is the subject of chapter [[selmer-and-sha]]. For now it is enough that it measures how badly local solutions fail to give rational ones.

::::: card {#c-tc-leading kind="conjecture" title="The leading-term formula" source="birch-sd1965"}
:::: statement
Let $E$ be an elliptic curve over $\QQ$, and let $r=\ralg$. Then $r=\ran$, the group $\Sha(E/\QQ)$ is finite, and
$$
\frac{L^{(r)}(E,1)}{r!}=\frac{\Omega_E\;\Reg_E\;\#\Sha(E/\QQ)\;\prod_pc_p}{\left(\#E(\QQ)_{\tors}\right)^2}.
$$ {#eq-tc-leading}
Here $L(E,s)$ is the complete product of [[eq-lf-euler]], with the factors at the bad primes.
::::
:::: plain
The first nonzero coefficient of the L-function is a product of the measurable sizes of the curve: its real length, the size of its generators, the count of its hidden obstructions, and a correction for each bad prime, divided by the square of the number of torsion points.
::::
:::: why
It predicts an exact number, not only an exponent. Given the other factors, it predicts the order of $\Sha$, a group that is hard to reach in any other way.
::::
:::: idea
The formula resembles the class number formula, where the leading coefficient of the zeta function of a number field is a regulator times the order of a finite class group. Points play the part of units, and $\Sha$ plays the part of the class group.
::::
:::: sketch {source="openai-low-corank" loc="Theorem 1.1, p. 3"}
The formula is proved if for one prime $\ell$ the Selmer corank $s_\ell$ of $E$ is 0 or 1. Then the rank is that same number. For $\ralg\ge2$ the first two assertions are now theorems, the equality of ranks by [@openai-bsd] and the finiteness of $\Sha$ by [@openai-sha]. Both sides of [[eq-tc-leading]] are therefore
well-defined numbers. Their equality is open.
::::
:::: example
For conductor 11 the period is $\Omega_E=1.269209$, the only bad prime has $c_{11}=5$, there are 5 torsion points, and $\Sha$ is trivial. The right side is $1.269209\cdot5/25=0.253842$. This is the value of $L(E,1)$ computed in chapter [[l-function]].
::::
:::: used
Compared with numbers in the table below, and compared with the rank conjecture throughout Parts III and IV.
::::
:::::

The same check works for all four reference curves. Each number in the last two columns was computed on its own, the first from the curve and the second from the L-function.

| conductor | $\Omega_E$ | $\Reg_E$ | $\prod c_p$ | torsion | right side, $\#\Sha=1$ | $L^{(r)}(E,1)/r!$ |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 11 | 1.269209 | 1 | 5 | 5 | 0.253842 | 0.253842 |
| 37 | 5.986917 | 0.051111 | 1 | 1 | 0.306000 | 0.306000 |
| 389 | 4.980425 | 0.152460 | 1 | 1 | 0.759317 | 0.759317 |
| 5077 | 4.151688 | 0.417144 | 1 | 1 | 1.731850 | 1.731850 |

The last two rows need a careful reading. For conductors 389 and 5077 the entry $\#\Sha=1$ is not an independent measurement. It is the value that the formula predicts, and what the numbers show is that this prediction is a positive integer and a perfect square to six digits. That is striking evidence. It is not a proof, because no known theorem connects the two sides in rank 2 or 3.

:::: figure {#f-tc-ledger viz="bsd-leading-term-ledger" height="420"}
The refined formula predicts the number in front, and in rank two or more that prediction is still open.

```vizspec
Purpose: separate the two strengths of the conjecture, and give each factor a face.
Scene: a balance. On the left a blue block for L^(r)(E,1)/r!. On the right five chips multiply into one block: an oval for Omega, a lattice cell for Reg, a small
  lock grid for Sha, tiles for the c_p, and torsion dots below the bar. An equals sign sits at the pivot.
Math: L^(r)(E,1)/r! = Omega * Reg * #Sha * prod c_p / (#torsion)^2.
Controls: choice of curve, conductor 11, 37, 389, or 5077. Tap a chip to remove it and watch the balance tilt.
Motion: chips slide into the product and the beam levels.
Colors: blue left, gold period and regulator, teal Sha. For ranks 2 and 3 the equals sign is red and hatched, because the equality is supported by numbers and not proved.
Data: Omega 1.269209, 5.986917, 4.980425, 4.151688. Reg 1, 0.051111, 0.152460, 0.417144. Product of c_p 5, 1, 1, 1. Torsion 5, 1, 1, 1. #Sha 1 in all four, a predicted
  value for 389 and 5077.
Default state: conductor 11, all chips in place.
Checks: right sides 0.253842, 0.306000, 0.759317, 1.731850, equal to the left sides to the digits shown.
Reader takeaway: the formula fits, and the hatched sign marks where fitting is all we have.
```
::::

::: warning
The phrase "the Birch and Swinnerton-Dyer conjecture" is used for both statements. The Clay problem is the equality of ranks, and the refined formula appears in the official description as a remark [@wiles-clay]. On this page "the rank conjecture" always means [[c-tc-rank]], and "the leading-term formula" always means [[c-tc-leading]].
:::

## Is the original product law the same thing? {#tc-goldfeld}

Birch and Swinnerton-Dyer first observed the growth of $C_E(x)$, and only later was the conjecture phrased with $L(E,s)$. It is natural to think that the two versions are equivalent. They are not, and Goldfeld found the surprising reason.

::::: card {#t-tc-goldfeld kind="theorem" title="The product law contains a Riemann hypothesis" source="goldfeld1982"}
:::: statement
Suppose that for some $C>0$ and some real $r$,
$$
C_E(x)\sim C\,(\log x)^r\qquad\text{as }x\to\infty .
$$ {#eq-tc-goldfeld}
Then $r=\ord_{s=1}L(E,s)$, and all zeros of $L(E,s)$ with $\Re s>0$ lie on the line $\Re s=1$.
::::
:::: plain
If the products of the 1960s really grow at a regular rate, then the rate is the order of vanishing, and in addition the L-function has all its nontrivial zeros on one line.
::::
:::: why
It explains why the official problem is stated through the L-function. The product law is a stronger assertion, and a proof of the rank conjecture does not give it.
::::
:::: idea
A zero to the right of the center would act as a wave of growing height in the logarithm of the product. The product can settle into a regular law only if there are no such waves.
::::
:::: sketch
Taking logarithms turns $C_E(x)$ into a sum over primes. Partial summation expresses $\log L(E,s)$ for $\Re s>1$ through this sum, up to a function that is holomorphic near the line. The assumed law keeps the resulting integral convergent for all $\Re s>1$, so $\log L(E,s)$ has no singularity there, which
means no zeros. The functional equation then excludes zeros with $0<\Re s<1$. Letting $s\to1$ identifies the exponent.
::::
:::: used
Used to interpret [[f-tc-slope]]. The Riemann hypothesis for $L(E,s)$ has its own chapter in Part III.
::::
:::::

There is a second surprise. In rank 0 the product does not tend to the value one reads off by setting $s=1$. It should tend to that value times $\sqrt2$. For conductor 11 the omitted factor at 11 is $1/(1-1/11)=1.1$, so the naive limit is $1.1/0.253842=4.33$, and the corrected one is $6.13$. The computed product up to 9,973 is $6.24$.

::: aside
Where does $\sqrt2$ come from? The logarithm of the Euler product contains a sum over primes and a sum over squares of primes. At the center the squares with $p\le x$ and those with $p^2\le x$ are different sets, and the primes between $\sqrt x$ and $x$ contribute $-\tfrac12\log2$ in the limit. The effect occurs for a wide class of L-functions
[@conrad2005]. Kuo and Murty studied exactly how strong the product law is [@kuomurty2005].
:::

## A test with right triangles {#tc-congruent}

The rank conjecture settles an old question that mentions no curve. A positive integer $n$ is a congruent number if it is the area of a right triangle with rational sides. The number 6 is one, from the triangle with sides 3, 4, and 5. Is 1? Is 34?

:::: proposition {#p-tc-triangle title="Triangles are points"}
Let $E_n$ be the curve $y^2=x^3-n^2x$. Rational right triangles with area $n$ exist if and only if $E_n$ has a rational point with $y\ne0$, and this holds if and only if $\ralg(E_n)\ge1$.
::::

::: proof
Let $a^2+b^2=c^2$ and $ab=2n$ with positive rational sides. Put $x=n(a+c)/b$ and $y=2n^2(a+c)/b^2$. Then
$$
x^3-n^2x=\frac{n^3(a+c)}{b^3}\left((a+c)^2-b^2\right)=\frac{2an^3(a+c)^2}{b^3}=\frac{4n^4(a+c)^2}{b^4}=y^2,
$$
where we used $(a+c)^2-b^2=2a(a+c)$ and then $a=2n/b$. So $(x,y)$ is a point with $y\ne0$. Conversely, a point with $y\ne0$ gives the sides
$$
a=\frac{\abs{n^2-x^2}}{\abs y},\qquad b=\frac{2n\abs x}{\abs y},\qquad c=\frac{n^2+x^2}{\abs y},
$$ {#eq-tc-triangle}
which satisfy $a^2+b^2=c^2$, and $ab/2=n\,\abs{x(x^2-n^2)}/y^2=n$.

It remains to see that a point with $y\ne0$ has infinite order. For a prime $p\equiv3\bmod4$ not dividing $2n$, the substitution $x\mapsto-x$ changes the sign of $x^3-n^2x$, and $-1$ is not a square modulo $p$. Hence $\#E_n(\FF_p)=p+1$. The torsion subgroup injects into $E_n(\FF_p)$, so its order divides $p+1$ for all
these $p$. By Dirichlet's theorem on primes in arithmetic progressions, the only common divisors are the divisors of 4. The four points $O$, $(0,0)$, and $(\pm n,0)$ are therefore all the torsion.
:::

For $n=34$ the point $(-2,48)$ lies on $E_{34}$, since $-8+2\cdot1156=2304=48^2$. By [[eq-tc-triangle]] it gives the sides $24$, $17/6$, and $145/6$. The area is $\tfrac12\cdot24\cdot\tfrac{17}6=34$. So 34 is a congruent number.

For $n=1$ no search will ever end. The rank conjecture supplies a test that does.

::::: card {#t-tc-tunnell kind="theorem" title="A finite test for congruent numbers" source="tunnell1983"}
:::: statement
Let $n$ be a squarefree positive integer. Put $(m,t)=(n,2)$ if $n$ is odd and $(m,t)=(n/2,4)$ if $n$ is even. For $u\in\{8,32\}$ let $R_u$ be the number of integer triples with
$$
x^2+t\,y^2+u\,z^2=m .
$$
Then $n$ is a congruent number if and only if $R_8=2R_{32}$.
::::
:::: plain
To decide whether a number is the area of a rational right triangle, count the solutions of two simple equations in whole numbers and compare. All solutions are small, so the count ends.
::::
:::: why
It is the best known consequence of the rank conjecture. A question that is about a thousand years old becomes a short loop in a computer program.
::::
:::: idea
The value $L(E_n,1)$ is, up to a positive factor, the square of the difference $R_8-2R_{32}$. The test therefore asks whether $L(E_n,1)=0$, and the rank conjecture turns that into the existence of points.
::::
:::: sketch {source="openai-bsd" loc="Corollary 16.7"}
Tunnell proved the formula for $L(E_n,1)$. If $n$ is congruent, then $\ralg(E_n)\ge1$, and the theorem of Coates and Wiles in chapter [[rank-one-wall]] gives $L(E_n,1)=0$, so $R_8=2R_{32}$. This direction has been known since 1983. The converse needs a point from the vanishing of $L(E_n,1)$, which is the inequality $\ran\le\ralg$.
It is now a theorem.
::::
:::: example
For $n=1$ the equations are $x^2+2y^2+8z^2=1$ and $x^2+2y^2+32z^2=1$, each with the two solutions $x=\pm1$. Since $2\ne4$, the number 1 is not congruent. For $n=34$ the counts are $R_8=8$ and $R_{32}=4$, and the test says yes, in agreement with the triangle above.
::::
:::: used
The values for 1, 5, 17, and 34 return in the table at the end of chapter [[selmer-and-sha]].
::::
:::::

A few more cases show the test at work.

| $n$ | $R_8$ | $R_{32}$ | congruent |
| ---: | ---: | ---: | :--- |
| 1 | 2 | 2 | no |
| 2 | 2 | 2 | no |
| 3 | 4 | 4 | no |
| 5 | 0 | 0 | yes |
| 6 | 0 | 0 | yes |
| 7 | 0 | 0 | yes |
| 17 | 16 | 4 | no |
| 34 | 8 | 4 | yes |
| 41 | 32 | 16 | yes |

The row for 17 deserves a second look. The number 17 is not congruent, although we will see that every local test suggests it could be. That gap is the subject of the next chapter.

::: recap
The rank conjecture says $\ralg=\ran$. It is the official problem, and it is proved over $\QQ$ in [@openai-bsd]. The leading-term formula also predicts the coefficient, from the period, the regulator, the Tamagawa numbers, the torsion, and $\#\Sha$. It is proved when a Selmer corank is 0 or 1, it is open over $\QQ$ in rank two or more, and
it is proved over global function fields. The growth law for $C_E(x)$ that started the subject is stronger than the rank conjecture. We have used the group $\Sha$ without defining it. Chapter [[selmer-and-sha]] does that.
:::
