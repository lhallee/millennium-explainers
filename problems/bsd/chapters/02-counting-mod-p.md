---
id: counting-mod-p
title: The second count
part: 1
summary: Count the points of an elliptic curve modulo a prime, prove that the count stays within twice the square root of p of its expected value, and turn it into an angle.
needs: [rational-points]
---

::: plain
Replace the rational numbers by the remainders on division by a prime. The equation of the curve still makes sense, but now there are finitely many
candidates, so the solutions can be counted by hand. The count is always close to the prime itself. The small difference is different for each prime, and
those differences are the raw data from which the conjecture was found.
:::

Finding rational points is a search without an end. Counting points modulo a prime is a finite task. The conjecture says that the
finite tasks, taken together, know the answer to the infinite one. This chapter defines the count, proves the one inequality that controls it, and
derives the recurrence that reappears in the 2026 proof.

## A curve modulo a prime {#cm-reduction}

Take an elliptic curve $E:y^2=x^3+ax+b$ with integer coefficients and a prime $p$. We may read the equation in the field $\FF_p$ of remainders modulo $p$. The solutions no longer form
a curve that can be drawn. They are a scatter of cells on a $p\times p$ board. The chord-tangent formulas [[eq-rp-addition]] involve only field operations, so the
solutions, together with $O$, still form a group.

One thing can go wrong. The cubic $x^3+ax+b$ may acquire a repeated root modulo $p$ although it has none over $\QQ$.

:::: definition {#d-cm-good title="Good and bad reduction"}
A prime $p$ is good for $E$ if some equation of $E$ with integer coefficients still defines an elliptic curve over $\FF_p$. Otherwise $p$ is bad. An odd prime that does not divide the
discriminant $\Delta$ of an integral equation is good. There are finitely many bad primes. Being good is a property of the curve and not of one equation: the equation $y^2=x^3-16x+16$ has $\Delta=2^{12}\cdot37$, but
the equivalent equation $Y^2+Y=X^3-X$ shows that 2 is good, and 37 is the only bad prime.
::::

:::: definition {#d-cm-trace title="The count and the trace of Frobenius"}
For a good prime $p$, let $\#E(\FF_p)$ be the number of solutions modulo $p$ with the point $O$ included. The trace of Frobenius is
$$
a_p=p+1-\#E(\FF_p).
$$ {#eq-cm-ap}
It is an integer that may be positive, negative, or zero. It measures how far the count falls short of $p+1$. **A negative $a_p$ means extra points.**
::::

Wiles counts only the affine solutions, writes $N_p$ for their number, and sets $a_p=p-N_p$ [@wiles-clay, p. 1]. Since $\#E(\FF_p)=N_p+1$, the two definitions agree.

Why compare with $p+1$? For each of the $p$ values of $x$, the number $f(x)=x^3+ax+b$ is either zero, which gives one $y$, or a nonzero square, which gives two, or a nonsquare, which gives none. Half of the
nonzero elements of $\FF_p$ are squares. So each column holds one point on average, the columns contribute about $p$, and $O$ adds one. In symbols, with the Legendre symbol $\bigl(\tfrac{\cdot}{p}\bigr)$ equal to $1$, $-1$, or $0$ for squares, nonsquares, and zero,
$$
\#E(\FF_p)=1+\sum_{x\in\FF_p}\left(1+\Bigl(\frac{f(x)}p\Bigr)\right),\qquad a_p=-\sum_{x\in\FF_p}\Bigl(\frac{f(x)}p\Bigr)
$$ {#eq-cm-legendre}
for odd $p$. The number $a_p$ is the outcome of $p$ coin tosses that are not random but look it.

::: example
Take $E:y^2=x^3-34^2x$ and $p=5$, the example worked in the source paper [@openai-bsd, Example 16.2]. Since $34^2=1156\equiv1$ modulo 5, the equation reads $y^2=x^3-x$. The squares modulo 5 are 0, 1, and 4.

| $x$ | $x^3-x$ | $y$ | points |
| ---: | ---: | --- | ---: |
| 0 | 0 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 2 | 1 | 1 and 4 | 2 |
| 3 | 4 | 2 and 3 | 2 |
| 4 | 0 | 0 | 1 |

That is seven affine points, and $O$ makes eight. So $\#E(\FF_5)=8$ and $a_5=5+1-8=-2$. As a group it is $\ZZ/2\times\ZZ/4$: the three points with $y=0$ have order 2, and the other four have order 4.

For the curve $y^2=x^3-16x+16$ of chapter 01 the count modulo 5 is also 8. There the multiples of $(0,4)$ run through $(0,4),(4,4),(1,1),(3,0),(1,4),(4,1),(0,1)$, and $O$, so that group is cyclic. The infinite list of rational points folds onto a cycle of length 8.
:::

:::: figure {#f-cm-board viz="bsd-point-count-mod-p" height="420"}
Each column holds zero, one, or two points, and the total differs from $p+1$ by $a_p$.

```vizspec
Purpose: show what "a curve modulo p" is, and that its count stays near p+1.
Scene: a p by p board of soft rounded cells, x to the right and y upward, both from 0 to p-1. Solutions of y^2 = f(x) mod p are blue discs.
  Below the board a histogram shows 0, 1, or 2 solutions for each column. A ruler on the right marks p+1 (violet) and the actual count (blue).
Math: #E(F_p) = 1 + sum over x of (1 + Legendre(f(x), p)) for odd p. Default f(x) = x^3 - 34^2 x. a_p = p + 1 - #E(F_p).
Controls: prime from 5 to 97, skipping bad primes (17 for the default curve). Choice of curve: x^3 - 34^2 x, x^3 - 16x + 16, and x^3 - x.
  Hover over a column to see f(x) and its square roots.
Motion: a scan line crosses the columns and drops points on the board while the live count runs.
Colors: blue solutions, muted board, violet mark at p+1.
Default state: p = 5 on the default curve, all points shown, count 8.
Checks: p = 5 on the default curve has 8 points and a_5 = -2. On x^3 - 16x + 16 the counts at p = 3, 5, 7, 11, 13 are 7, 8, 9, 17, 16.
Reader takeaway: the columns average one point each, and a_p is the deviation.
```
::::

For the same curve $y^2=x^3-34^2x$, the counts at $p=3,7,11$ are $4$, $8$, and $12$. Each equals $p+1$, so $a_p=0$. This is a rule, and the reason is a symmetry.

:::: proposition {#p-cm-congruent title="On $y^2=x^3-n^2x$ the count is exactly $p+1$ when $p\equiv3$ modulo 4"}
Let $p\equiv3\pmod 4$ be a prime that does not divide $n$. Then $y^2=x^3-n^2x$ has exactly $p+1$ points over $\FF_p$.
::::

::: proof
Put $f(x)=x^3-n^2x$, so $f(-x)=-f(x)$. For $p\equiv3$ modulo 4 the number $-1$ is not a square. So for each $x$ with $f(x)\neq0$, exactly one of $f(x)$ and $f(-x)$ is a square. The columns $x$ and $-x$ together hold two points. The three columns
$x=0,\pm n$ hold one point each. The total is $p$, and $O$ adds one.
:::

## Hasse's bound {#cm-hasse}

If the $p$ terms of [[eq-cm-legendre]] were independent coin tosses, then $a_p$ would typically have size $\sqrt p$. Now and then it would be much larger. Hasse proved that it never is.

::::: card {#t-cm-hasse kind="theorem" title="The count never strays from $p+1$ by more than $2\sqrt p$" source="hasse1936"}
:::: statement
For every elliptic curve $E$ over $\FF_p$,
$$
\abs{a_p}=\abs{p+1-\#E(\FF_p)}\le2\sqrt p.
$$ {#eq-cm-hasse}
::::
:::: plain
Modulo a prime with a hundred digits, the first half of the digits of the number of solutions is known in advance. Only the second half depends on the curve.
::::
:::: why
The bound decides where the product over all primes in chapter 03 converges. It is also a Riemann hypothesis in miniature: it puts two complex numbers on a circle, as the hypothesis for $L(E,s)$ puts all zeros on a line.
::::
:::: idea
A point has coordinates in $\FF_p$ exactly when raising its coordinates to the power $p$ changes nothing. So the points we count are the solutions of $\varphi(P)=P$ for a map $\varphi$ from the curve to itself. The number of solutions of such an equation is a degree, and degrees are
never negative. A quadratic expression that is never negative has a discriminant that is never positive, and that is the bound.
::::
:::: proof
We use three standard facts about maps from an elliptic curve to itself that respect addition, called endomorphisms [@silverman2009, Chapter III]. Each has a degree, a whole number that is 0 only for the zero map. The degree is a quadratic form, so for endomorphisms $\alpha$ and $\beta$ and integers $m$ and $n$,
$$
\deg(m\alpha+n\beta)=m^2\deg\alpha+mn\,c+n^2\deg\beta
$$
for some integer $c$ that depends on $\alpha$ and $\beta$. And a separable endomorphism has exactly as many points in its kernel, over the algebraic closure, as its degree.

Step 1. Let $\varphi(x,y)=(x^p,y^p)$. Because $a$ and $b$ lie in $\FF_p$, this map sends $E$ to itself. It is the Frobenius endomorphism, and its degree is $p$.

Step 2. An element $t$ of the algebraic closure lies in $\FF_p$ exactly when $t^p=t$. So $E(\FF_p)$ is the set of points with $\varphi(P)=P$, which is the kernel of $1-\varphi$. This map is separable, and so $\#E(\FF_p)=\deg(1-\varphi)$.

Step 3. Apply the quadratic form to $\alpha=1$, of degree 1, and $\beta=\varphi$. With $m=1$ and $n=-1$ we get $\#E(\FF_p)=1-c+p$. So $c=a_p$, and
$$
\deg(m-n\varphi)=m^2-a_pmn+pn^2\ge0\qquad\text{for all integers }m,n.
$$ {#eq-cm-form}

Step 4. Dividing by $n^2$, the polynomial $t^2-a_pt+p$ is nonnegative at every rational $t$, and by continuity at every real $t$. So its discriminant $a_p^2-4p$ is at most 0.
::::
:::: example
At $p=5$ the bound is $2\sqrt5=4.47$, so $a_5$ is one of $-4,\dots,4$ and an elliptic curve over $\FF_5$ has between 2 and 10 points. The curves of conductor 11, 37, 389, and 5077 have $5$, $8$, $9$, and $10$ points modulo 5. The curve of conductor 5077, which has rank 3, has
the largest number allowed.
::::
:::: used
Used to place the convergence of the Euler product in [[p-lf-converge]], and in the definition of the angle below.
::::
:::::

Hasse's proof is the pattern for the 2026 proof of the Riemann hypothesis for $L(E,s)$. In both, a quantity that is geometrically a degree or a height cannot be negative, and the inequality [[eq-cm-form]] is squeezed until it says something about location. Over $\FF_p$ the inequality takes
one line. Over $\QQ$ it takes a new theory, which is the subject of the chapter named "Every zero of $L(E,s)$ on the line".

## The Frobenius angle {#cm-angle}

By Hasse's bound the quotient $a_p/(2\sqrt p)$ lies between $-1$ and $1$, so it is a cosine.

:::: definition {#d-cm-angle title="Frobenius angle"}
For a good prime $p$, the Frobenius angle $\theta_p\in[0,\pi]$ is defined by
$$
a_p=2\sqrt p\,\cos\theta_p .
$$ {#eq-cm-angle}
It is a normalized form of the count. An angle above $\pi/2$ means more points than $p+1$, and an angle below $\pi/2$ means fewer.
::::

The same information can be written with complex numbers. The polynomial $t^2-a_pt+p$ has the two roots
$$
\alpha_p=\sqrt p\,e^{i\theta_p},\qquad\bar\alpha_p=\sqrt p\,e^{-i\theta_p}.
$$ {#eq-cm-roots}
Both lie on the circle of radius $\sqrt p$. They are the eigenvalues of Frobenius, and $a_p$ is their sum. That is why it is called a trace.

What does the angle buy? It controls the counts over all larger finite fields at once. For each $j\ge1$ there is a field $\FF_{p^j}$ with $p^j$ elements. Write
$$
A(p^j)=p^j+1-\#E(\FF_{p^j})
$$ {#eq-cm-apj}
for the deviation there, so that $A(p)=a_p$. We want a formula for all of these numbers in terms of the first.

:::: proposition {#p-cm-recurrence title="One count determines all the others"}
For every good prime $p$ and $j\ge1$,
$$
A(p^j)=\alpha_p^j+\bar\alpha_p^j=2p^{j/2}\cos(j\theta_p).
$$ {#eq-cm-cosine}
With $A(p^0)=2$ these numbers satisfy $A(p^{j+2})=a_p\,A(p^{j+1})-p\,A(p^j)$ for $j\ge0$.
::::

::: proof
The points over $\FF_{p^j}$ are those fixed by $\varphi^j$, so $\#E(\FF_{p^j})=\deg(1-\varphi^j)$. The endomorphism $\varphi$ satisfies $\varphi^2-a_p\varphi+p=0$, and by [[eq-cm-form]] the degree of $m-n\varphi$ is $(m-n\alpha_p)(m-n\bar\alpha_p)$. So on the ring $\ZZ[\varphi]$ the degree is the product of the two values obtained by putting
$\alpha_p$ and $\bar\alpha_p$ in place of $\varphi$. Every power $\varphi^j$ equals $u+v\varphi$ with integers $u$ and $v$, so this applies to $1-\varphi^j$ and gives
$\deg(1-\varphi^j)=(1-\alpha_p^j)(1-\bar\alpha_p^j)=1-(\alpha_p^j+\bar\alpha_p^j)+p^j$. This is the first formula. Both $\alpha_p$ and $\bar\alpha_p$ satisfy $t^2=a_pt-p$. Multiplying by $t^j$ and adding the two equations gives the recurrence.
:::

Test it on the source example. For $y^2=x^3-34^2x$ at $p=5$ we found $A(5)=-2$. The recurrence gives
$$
A(25)=(-2)\cdot(-2)-5\cdot2=-6 .
$$
So there should be $25+1+6=32$ points over the field with 25 elements. A direct enumeration over $\FF_{25}$ gives 32. The next values are $A(125)=22$ and $A(625)=-14$, so the counts are 104 and 640. Here $\cos\theta_5=-1/\sqrt5$ and $\theta_5=116.57$ degrees.

Divide by $p^{j/2}$ to remove the size. The normalized traces $u_j=p^{-j/2}A(p^j)=2\cos(j\theta_p)$ satisfy
$$
u_{j+2}=2\cos\theta_p\;u_{j+1}-u_j .
$$ {#eq-cm-normalized}
This is the equation of a point that turns by the same angle at every step. **Keep this recurrence in mind.** In the second half of this page it comes back in another place: as the law that links the pairings of flags attached to neighboring powers of $p$. It is the way in which the
counts modulo $p$ enter the proof that points force zeros.

:::: figure {#f-cm-circle viz="bsd-hasse-circle" height="420"}
Hasse's bound says that every normalized count is the cosine of an angle.

```vizspec
Purpose: turn a_p into an angle and show the recurrence over the fields with p^j elements.
Scene: left panel, a muted unit circle with the conjugate pair exp(+i j theta_p) and exp(-i j theta_p) as blue discs and their projection
  cos(j theta_p) on the horizontal axis. Right panel, a strip of blue dots a_p/(2 sqrt p) for the good primes up to 5,000, prime on a
  horizontal axis, value on [-1.1, 1.1], with violet lines at +1 and -1 and a histogram on the right edge.
Math: a_p = 2 sqrt(p) cos(theta_p). A(p^j) = 2 p^(j/2) cos(j theta_p), A(p^(j+2)) = a_p A(p^(j+1)) - p A(p^j), A(p^0) = 2.
Controls: prime. Power j from 1 to 12. Choice of curve (y^2 = x^3 - 34^2 x, and conductors 11, 37, 389, 5077).
Motion: as j increases, both points rotate by theta_p and the projection traces a cosine under the circle.
Colors: blue angle and dots, violet boundary, muted circle.
Default state: p = 5, j = 1 on y^2 = x^3 - 34^2 x.
Checks: p = 5 on the default curve: A(5) = -2, A(25) = -6, A(125) = 22, A(625) = -14, theta_5 = 116.565 degrees. No dot leaves the band. On the default curve
  the dots at primes congruent to 3 modulo 4 lie at 0.
Reader takeaway: one prime is one angle, and higher powers only turn it further.
```
::::

::: aside
How are the angles distributed as $p$ varies? For the curve $y^2=x^3-34^2x$, half of all primes give exactly $90$ degrees by [[p-cm-congruent]]. This curve has complex multiplication, meaning extra endomorphisms: $(x,y)\mapsto(-x,iy)$ is one. For curves without complex
multiplication the density of angles is $\tfrac2\pi\sin^2\theta$. This was the Sato-Tate conjecture, and it is now a theorem [@blght2011]. For these curves the angle of exactly $90$ degrees is rare, but Elkies proved that it still occurs at infinitely many primes [@elkies1987].
:::

## What one prime does not say {#cm-one-prime}

A single count says little about $E(\QQ)$. Reduction maps rational points to points modulo $p$, but most points modulo $p$ do not come from rational points in any visible way. The hope of Birch and Swinnerton-Dyer was statistical. If $E$ has many rational points, their reductions should make the groups $E(\FF_p)$ a little larger
on average. The size of the effect is far below the noise at any one prime.

The curves of ranks 0, 1, 2, and 3 already hint at it. Here are their first traces.

| conductor | rank | $a_2$ | $a_3$ | $a_5$ | $a_7$ | $a_{13}$ | $a_{17}$ | $a_{19}$ |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 11 | 0 | $-2$ | $-1$ | $1$ | $-2$ | $4$ | $-2$ | $0$ |
| 37 | 1 | $-2$ | $-3$ | $-2$ | $-1$ | $-2$ | $0$ | $0$ |
| 389 | 2 | $-2$ | $-2$ | $-3$ | $-5$ | $-3$ | $-6$ | $5$ |
| 5077 | 3 | $-2$ | $-3$ | $-4$ | $-4$ | $-4$ | $-4$ | $-7$ |

The last row is negative throughout, and negative means extra points. To turn this impression into mathematics we need a way to weigh all primes together. That is what the L-function does.

::: recap
For each good prime $p$ the curve has $\#E(\FF_p)=p+1-a_p$ points, and $\abs{a_p}\le2\sqrt p$. The proof is one positivity statement about degrees. The count is an angle $\theta_p$, and the counts over all fields $\FF_{p^j}$ are the cosines of its multiples, linked by the recurrence [[eq-cm-normalized]]. Chapter
[[l-function]] puts one factor for each prime into a single function. The numbers $A(p^j)$ return in the chapter on the Riemann hypothesis for $L(E,s)$, and the recurrence returns in the proof that the rank is at most the order of vanishing.
:::
