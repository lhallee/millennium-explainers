---
id: rational-points
title: A group made of chords
part: 1
summary: Add rational points on an elliptic curve by drawing chords, prove that finitely many points generate all of them, and see the rank as the dimension of a lattice.
needs: []
---

::: plain
Some equations have solutions in fractions, and drawing a line through two known solutions produces a third. On a cubic curve
this trick turns the solutions into a system in which any two can be added. A theorem from 1922 says that a finite list of
solutions is enough to produce all the others. The length of the shortest such list, leaving aside the solutions that only go around in
circles, is called the rank.
:::

The conjecture of Birch and Swinnerton-Dyer is a statement about one whole number, the rank of an elliptic curve. This
chapter defines that number and gives it a shape. By the end, the rank is the dimension of a Euclidean space in which
rational points sit as a lattice. That picture is used again in Part III of this page, where independent rational points become
orthogonal directions of translation.

## Lines, conics, and why cubics differ {#rp-conics}

A rational point on a curve is a point whose coordinates are fractions. We want to describe all of them. For a straight line with
rational coefficients there is nothing to do: choose any rational $x$ and solve for $y$.

The circle $x^2+y^2=1$ takes one idea. Start from the rational point $(-1,0)$ and draw the line of slope $t$ through it. The line
meets the circle in one more point, and substituting $y=t(x+1)$ gives
$$
(x,y)=\left(\frac{1-t^2}{1+t^2},\ \frac{2t}{1+t^2}\right).
$$
If $t$ is rational, so is the point. If the point is rational, so is the slope. So the rational points of the circle, other than
$(-1,0)$ itself, correspond exactly to the rational numbers $t$. For $t=\tfrac12$ we get $(\tfrac35,\tfrac45)$, the triangle with sides 3, 4, and 5.

The reason this works is a fact about quadratic equations. A quadratic with rational coefficients and one rational root has a second
rational root, because the sum of the roots is a coefficient. A line meets a conic twice, so one known point gives the other.

A line meets a cubic three times. One known point leaves a quadratic, whose roots need not be rational. **Two** known points leave a
linear equation, and the third point is rational. So a cubic does not hand us a formula for its points. It hands us a rule for making new points out of
old ones, and the study of cubic equations is the study of what that rule can reach.

:::: definition {#d-rp-curve title="Elliptic curve"}
An elliptic curve over $\QQ$ is a curve
$$
E:\ y^2=x^3+ax+b,\qquad a,b\in\QQ,\qquad \Delta=-16(4a^3+27b^2)\ne0,
$$
together with one extra point $O$, the point at infinity, which lies on every vertical line. The set $E(\QQ)$ consists of $O$ and all
rational solutions $(x,y)$. The condition $\Delta\neq0$ says that the cubic $x^3+ax+b$ has no repeated root, so the curve has a tangent line at
every point. An elliptic curve is not an ellipse. The name comes from the integrals that measure arc length on an ellipse.
::::

Some curves have a nicer equation with extra terms, $y^2+a_1xy+a_3y=x^3+a_2x^2+a_4x+a_6$. A change of variables brings such an equation to the
form above. We use the longer form when it has smaller coefficients.

The running example of this chapter is
$$
y^2=x^3-16x+16,
$$ {#eq-rp-curve37}
which has the rational point $P=(0,4)$. Its discriminant is $\Delta=151552=2^{12}\cdot37$. The substitution $x=4X$, $y=8Y+4$ turns it into
$Y^2+Y=X^3-X$, whose discriminant is 37. That short equation will return under the name "the curve of conductor 37".

## Adding points {#rp-group-law}

We now turn the chord rule into an addition. The convention is that three points on a line add up to zero.

:::: definition {#d-rp-addition title="The chord-tangent law"}
Let $P$ and $Q$ be points of $E$. Draw the line through them, or the tangent line if $P=Q$. It meets $E$ in a third point $R$, counted with multiplicity.
The sum $P+Q$ is the mirror image of $R$ in the $x$-axis. The point $O$ is the zero, and $-(x,y)=(x,-y)$.
::::

In coordinates, let $\lambda$ be the slope of the line. For $P\ne\pm Q$ it is $\lambda=(y_Q-y_P)/(x_Q-x_P)$, and for $P=Q$ with $y_P\neq0$ it is
$\lambda=(3x_P^2+a)/(2y_P)$. Substituting the line into the equation gives a cubic in $x$ whose three roots add up to $\lambda^2$. So
$$
x_{P+Q}=\lambda^2-x_P-x_Q,\qquad y_{P+Q}=\lambda(x_P-x_{P+Q})-y_P.
$$ {#eq-rp-addition}
Only additions, multiplications, and divisions occur. The sum of two rational points is rational.

Try it on $P=(0,4)$. The tangent has slope $\lambda=-16/8=-2$, so $x_{2P}=4-0-0=4$ and $y_{2P}=-2(0-4)-4=4$. Hence $2P=(4,4)$. The
chord through $P$ and $2P$ is horizontal, $\lambda=0$, and it gives $3P=(-4,-4)$. Continuing,

| $n$ | $x(nP)$ | $y(nP)$ |
| ---: | ---: | ---: |
| 1 | $0$ | $4$ |
| 2 | $4$ | $4$ |
| 3 | $-4$ | $-4$ |
| 4 | $8$ | $-20$ |
| 5 | $1$ | $-1$ |
| 6 | $24$ | $116$ |
| 7 | $-20/9$ | $172/27$ |
| 8 | $84/25$ | $-52/125$ |
| 9 | $-80/49$ | $-2108/343$ |
| 10 | $161/4$ | $-2033/8$ |

One starting point has already produced ten, and nothing suggests that the list will close up.

:::: figure {#f-rp-chord viz="bsd-chord-tangent-lab" height="420"}
Three points on a line add to zero, so two rational points produce a third.

```vizspec
Purpose: show that a line through two rational points of a cubic returns a third rational point.
Scene: axes x in [-6, 10], y in [-24, 24]. The real curve E: y^2 = x^3 - 16x + 16 in the foreground color, thick and smooth,
  with its closed oval on the left and its open branch on the right. P and Q are gold discs. The chord (muted) runs through P and Q to the
  third intersection R, a small ring. A muted vertical line joins R to its mirror image P+Q, a gold disc.
Math: for P != +-Q, lambda = (y_Q - y_P)/(x_Q - x_P). For P = Q, lambda = (3 x_P^2 - 16)/(2 y_P). Then
  x_R = lambda^2 - x_P - x_Q and P+Q = (x_R, lambda (x_P - x_R) - y_P).
Controls: drag P and Q along the curve; they snap to the rational points (0,+-4), (4,+-4), (-4,+-4), (8,+-20), (1,+-1) when near.
  Button "Next multiple" builds P, 2P, 3P, 4P from P = (0,4). Toggle "Any real points" turns the snapping off.
Motion: the chord grows from P through Q, R lights up, then the vertical flip to P+Q follows. 500 to 900 ms with ease.
Colors: gold points, muted chord and flip, foreground curve.
Default state: P = (0,4), Q = (4,4), R = (-4,4), P+Q = (-4,-4).
Checks: 2P = (4,4), 3P = (-4,-4), 4P = (8,-20). If P = -Q the vertical line leaves the frame toward O.
Reader takeaway: rational input gives rational output, every time.
```
::::

The law is called an addition because it obeys the rules of one. Commutativity is visible, since the line through $P$ and $Q$ is the line through $Q$ and $P$. The
surprise is associativity.

:::: theorem {#t-rp-group title="The points of an elliptic curve form an abelian group" source="silverman2009"}
With the chord-tangent law, $E(\QQ)$ is an abelian group with zero $O$. The same formulas make $E(F)$ an abelian group for every field $F$ that contains $\QQ$.
::::

::: sketch {source="silverman2009" loc="Chapter III"}
The axioms other than associativity follow from the picture. For associativity, compare the two ways of building the third point on the line of $P+Q$ and $R$. Each uses three
lines, and three lines together form a cubic curve. The two cubics and $E$ share eight points, and a cubic that passes through eight of the nine intersection
points of two others passes through the ninth. A second proof identifies $E$ with a group of divisor classes, where addition is associative by
definition.
:::

The second sentence of the theorem matters as much as the first. The formulas also make sense modulo a prime, and chapter [[counting-mod-p]] uses them there. The reduction of
a sum is the sum of the reductions.

## Points of finite order {#rp-torsion}

Some points do come back to $O$. On $y^2=x^3-x$ the point $(1,0)$ has a vertical tangent, so $2(1,0)=O$.

:::: definition {#d-rp-torsion title="Torsion"}
A point $P$ is a torsion point if $nP=O$ for some $n\ge1$. The torsion points form a subgroup $E(\QQ)_{\tors}$. A point of infinite order is one that is not torsion.
::::

Torsion is the easy part of $E(\QQ)$. If $p$ is an odd prime that does not divide $\Delta$ and the equation has integer coefficients, then reduction modulo $p$ sends distinct torsion points to distinct
points [@silverman2009, Chapter VII]. So the order of $E(\QQ)_{\tors}$ divides the number of points modulo every such $p$. For the curve [[eq-rp-curve37]] there are 7 points modulo 3 and 8
points modulo 5. The only common divisor is 1, so there is no torsion except $O$, and therefore $P=(0,4)$ has infinite order. The ten points of the table are the start of an infinite list.

Mazur proved in 1977 that only fifteen groups occur as $E(\QQ)_{\tors}$, and the largest has 16 elements [@mazur1977].

## Finitely many points generate all {#rp-mordell}

Poincaré asked around 1900 whether a finite number of points suffices to generate $E(\QQ)$. Mordell answered yes. This theorem is what makes the rank a number.

::::: card {#t-rp-mordell kind="theorem" title="Finitely many rational points generate all of them" source="mordell1922"}
:::: statement
For every elliptic curve $E$ over $\QQ$, the group $E(\QQ)$ is finitely generated. Hence
$$
E(\QQ)\cong\ZZ^{\ralg}\oplus E(\QQ)_{\tors},
$$ {#eq-rp-mordell}
with a finite torsion group and a whole number $\ralg\ge0$, the algebraic rank of $E$.
::::
:::: plain
There is a finite list of solutions from which every other solution can be reached by drawing chords and tangents. The rank counts how many
starting points of infinite order are needed.
::::
:::: why
Without this theorem the conjecture would have no left side. An infinite rank could not equal the order of vanishing of a function at a point.
::::
:::: idea
Measure the size of a point by the number of digits in its $x$-coordinate. Doubling a point multiplies this size by about four. So if every point is a double of another point, up to
a finite list of corrections, then each point can be traced back to a much smaller one. The descent ends at points of bounded size, and there are finitely many of those.
::::
:::: sketch {source="silverman2009" loc="Chapter VIII"}
Two facts go in. The first is the weak Mordell-Weil theorem: the quotient $E(\QQ)/2E(\QQ)$ is finite. Chapter 05 explains why, since this quotient sits inside a Selmer group. The second is a height function
$\hhat$ with the three properties of [[t-rp-height]] below. Section [[rp-descent]] then gives the descent argument in full. The structure of finitely generated abelian groups gives the decomposition. Weil extended the theorem in 1929 to number fields and
to Jacobians of curves [@weil1929].
::::
:::: example
For the curve [[eq-rp-curve37]] the rank is 1, the torsion is trivial, and $P=(0,4)$ generates: every rational point is $nP$ for one integer $n$. For $y^2=x^3-x$ the rank is 0, and
$E(\QQ)$ consists of $O$, $(0,0)$, $(1,0)$, and $(-1,0)$. We prove the second statement in chapter 05.
::::
:::: used
The rank is one side of [[c-tc-rank]]. The finite quotient $E(\QQ)/2E(\QQ)$ is computed in [[t-ss-one]].
::::
:::::

::: warning
The theorem does not compute the rank. A search can find points, and each independent point raises the known lower bound. Nothing in the proof says when to stop. For a century the missing piece was an
upper bound that is guaranteed to meet the lower one.
:::

## The size of a point {#rp-height}

The numbers in the table grow slowly at first. Further along they do not. The larger of numerator and denominator in $x(20P)$ has 9 digits, in $x(40P)$ it has 36 digits, and in $x(100P)$ it has 222 digits. Doubling $n$
multiplies the number of digits by about four, so the number of digits grows like $n^2$.

:::: definition {#d-rp-height title="Naive and canonical height"}
For $P=(x,y)$ with $x=u/v$ in lowest terms, the naive height is $h_x(P)=\log\max(\abs u,\abs v)$, and $h_x(O)=0$. The canonical height is
$$
\hhat(P)=\frac12\lim_{n\to\infty}\frac{h_x(2^nP)}{4^n}.
$$ {#eq-rp-height}
It is a real number attached to a point. It measures arithmetic complexity, and not the distance from the origin in the drawing.
::::

The factor $\tfrac12$ is a convention. The associated pairing is
$$
\langle P,Q\rangle=\hhat(P+Q)-\hhat(P)-\hhat(Q),\qquad\text{so that}\qquad \langle P,P\rangle=2\hhat(P).
$$ {#eq-rp-pairing}
For $P=(0,4)$ the limit gives $\langle P,P\rangle=0.05111$, and $\hhat(P)$ is half of that. The prediction for $x(100P)$ is $0.05111\cdot100^2=511$, and the natural logarithm of its larger entry is
$511.1$.

::::: card {#t-rp-height kind="theorem" title="The canonical height is the square of a length" source="silverman2009"}
:::: statement
The limit [[eq-rp-height]] exists, and the difference $h_x(P)-2\hhat(P)$ is bounded by a constant that depends only on the equation of $E$. Moreover:

1. $\hhat(P+Q)+\hhat(P-Q)=2\hhat(P)+2\hhat(Q)$, and $\hhat(mP)=m^2\hhat(P)$ for every integer $m$.
2. For every $B$, only finitely many $P\in E(\QQ)$ have $\hhat(P)\le B$.
3. $\hhat(P)\ge0$, with equality exactly when $P$ is a torsion point.

The pairing $\langle\cdot,\cdot\rangle$ is bilinear, and it is positive definite on the real vector space $E(\QQ)\otimes\RR$ of dimension $\ralg$.
::::
:::: plain
Give each solution a size, roughly the number of digits needed to write it. After a small correction this size behaves exactly like the square of a length in ordinary geometry.
::::
:::: why
A group alone has no angles. The height gives the group $E(\QQ)$ lengths and right angles, and the leading-term formula of chapter 04 uses the volume that results. The new proof needs an orthonormal basis.
::::
:::: idea
The formula for $x(2P)$ is a quotient of polynomials of degree 4 in $x(P)$. So doubling multiplies the logarithm of the size by 4, with a bounded error. Dividing by $4^n$ makes the error disappear in the limit. The first rule
is the parallelogram law, which characterizes squared lengths.
::::
:::: sketch {loc="Chapter VIII"}
From $\abs{h_x(2P)-4h_x(P)}\le C$ the sequence $4^{-n}h_x(2^nP)$ changes by at most $C/4^{n+1}$ at each step, so it converges and stays within $C/3$ of $h_x(P)$. A similar estimate for $h_x(P+Q)+h_x(P-Q)$ becomes the exact
parallelogram law in the limit, and that law makes $\langle\cdot,\cdot\rangle$ bilinear. There are finitely many fractions with bounded numerator and denominator, which gives item 2. If $\hhat(P)=0$, then all multiples of $P$ have
height 0, so by item 2 there are finitely many of them, and $P$ is torsion. Positive definiteness on the real vector space uses item 2 once more, together with Minkowski's theorem on lattice points.
::::
:::: example
On the curve of conductor 37, $\hhat(P)=0.02556$, $\hhat(2P)=0.10222$, and $\hhat(3P)=0.23000$. The ratios are 4 and 9.
::::
:::: used
Used in the descent below, in the regulator of [[c-tc-leading]], and in the Gross-Zagier formula [[t-ro-gz]].
::::
:::::

### The descent {#rp-descent}

We can now finish the proof of Mordell's theorem from its two inputs. It is short, and it is the model for every later "descent".

:::: proposition {#p-rp-descent title="A finite quotient and a height give finite generation"}
Suppose $E(\QQ)/2E(\QQ)$ is finite. Then $E(\QQ)$ is finitely generated.
::::

::: proof
Choose representatives $Q_1,\dots,Q_k$ of the classes in $E(\QQ)/2E(\QQ)$, and let $C$ be the largest of the numbers $\hhat(Q_i)$. Let $G$ be the subgroup generated by all points with $\hhat\le C$. There are finitely many such points, and the
$Q_i$ are among them.

Suppose some point lies outside $G$. Since only finitely many points have height below any bound, there is a point $P\notin G$ of smallest height, and $\hhat(P)>C$. Write $P=2P'+Q_i$. By the parallelogram law and
$\hhat\ge0$,
$$
4\hhat(P')=\hhat(P-Q_i)\le2\hhat(P)+2\hhat(Q_i)\le2\hhat(P)+2C<4\hhat(P).
$$
So $P'$ has smaller height than $P$, and it lies in $G$. Then $P=2P'+Q_i$ lies in $G$ as well, a contradiction.
:::

The only step that is not effective is the first. To list the representatives $Q_i$ we must know which classes modulo 2 contain a rational point, and chapter 05 shows why that is hard.

## Rational points as a lattice {#rp-lattice}

Forget torsion and choose generators $P_1,\dots,P_{\ralg}$ of the rest. By [[t-rp-height]] the group $E(\QQ)/E(\QQ)_{\tors}$ sits in a Euclidean space of dimension $\ralg$ as the set of all integer combinations
$n_1P_1+\dots+n_{\ralg}P_{\ralg}$. This is a lattice. Its shape is recorded by the matrix of the numbers $\langle P_i,P_j\rangle$.

For the curve $y^2+y=x^3+x^2-2x$ of conductor 389 the points $P_1=(0,0)$ and $P_2=(-1,1)$ generate a group of rank 2. Their matrix is
$$
\begin{pmatrix}0.3270&-0.2685\\-0.2685&0.6867\end{pmatrix},
$$
with determinant $0.1525$. The two points have lengths $0.572$ and $0.829$, and the cosine of the angle between them is $-0.567$.

The rank can be read from a count. The next statement says how.

:::: proposition {#p-rp-count title="The rank is the growth rate of the number of points"}
Let $\ralg\ge1$, let $V$ be the volume of the unit ball in $\RR^{\ralg}$, and let $R=\det\langle P_i,P_j\rangle$. As $B\to\infty$,
$$
\#\{P\in E(\QQ):\langle P,P\rangle\le B\}\sim\#E(\QQ)_{\tors}\cdot\frac{V}{\sqrt R}\,B^{\ralg/2}.
$$
::::

::: proof
The left side counts lattice points in a ball of radius $\sqrt B$, each with weight $\#E(\QQ)_{\tors}$. Place at each lattice point a copy of the fundamental parallelepiped, which has volume $\sqrt R$. These copies tile the space, and their union for the points in the ball
differs from the ball only within a bounded distance of its boundary. So the count is the volume $VB^{\ralg/2}$ divided by $\sqrt R$, with an error of size $B^{(\ralg-1)/2}$.
:::

In rank 1 the count grows like $\sqrt B$. For the curve of conductor 37 it is about $2\sqrt{B/0.0511}$, which is 88 points for $B=100$. In rank 2 it grows like $B$. This is the first of two ways to see the rank by counting. The conjecture says that a
completely different count, over primes, sees it as well.

:::: figure {#f-rp-lattice viz="bsd-height-lattice" height="420"}
Up to torsion the rational points form a lattice, and the rank is its dimension.

```vizspec
Purpose: make the rank visible as a dimension.
Scene: left panel, the lattice of all n_1 v_1 + n_2 v_2 with v_i . v_j = G_ij for the height matrix G. Points inside a disc of squared
  radius B are gold, the others muted. The fundamental parallelogram is faintly filled. Right panel, the number of points in the
  disc against B on logarithmic axes, with a violet guide line of slope r/2.
Math: the count is asymptotic to 2 sqrt(B/G) in rank 1, to pi B / sqrt(det G) in rank 2, and to (4 pi/3) B^(3/2) / sqrt(det G) in rank 3.
Controls: rank 1, 2, or 3 (default 2). Slider for B.
Motion: the disc grows and points light up as it reaches them. The rank 3 lattice rotates slowly and stops on touch.
Colors: gold lattice, violet slope guide, muted disc.
Data: curves of conductor 37, generator (0,0); 389, generators (0,0) and (-1,1); 5077, generators (1,0), (2,0), (0,2), on the models
  y^2+y = x^3-x, y^2+y = x^3+x^2-2x, y^2+y = x^3-7x+6. Height matrices are computed offline and embedded, with <P,P> = 2 h(P).
Checks: G = 0.05111 for conductor 37; det G = 0.15246 for 389; det G = 0.41714 for 5077.
Reader takeaway: one more independent point means one more dimension, and a steeper count.
```
::::

::: recap
The rational points of an elliptic curve form a group under the chord-tangent law. By Mordell's theorem it is $\ZZ^{\ralg}$ together with a finite torsion group. The canonical height turns the free part into a lattice in a
Euclidean space of dimension $\ralg$, and we proved that a finite quotient $E(\QQ)/2E(\QQ)$ is enough for finite generation. The rank is therefore well defined, and no step so far computes it. Chapter [[counting-mod-p]] starts the second count. The height
pairing returns in chapter [[the-conjecture]] as the regulator, in chapter [[rank-one-wall]] as the height of a Heegner point, and in the proof of the rank conjecture as the source of orthonormal directions.
:::
