---
id: parallel-transport
title: Parallel transport on a grid
part: 1
summary: Carry an arrow around a small square, derive the curvature $F = \dd A + A \wedge A$ from the turn it picks up, and write down the Yang-Mills action and its classical equations.
---

::: plain
Imagine walking over a grid with an arrow in your hand, and a rule on every street that says how to turn the arrow as you
pass. Walk around one block and come home. If the arrow has turned, the rule has curvature. A gauge field is such a rule, and
the Yang-Mills energy measures how much the arrow turns around every small block.
:::

The prize problem asks for a quantum theory of a particular field, so the field comes first. This chapter builds it from
matrices and one Taylor expansion. The order is ours: most texts define the curvature by a formula and then interpret it by a
loop, and we go around the loop first and let the formula come out. We do so because the lattice theory of chapter
[[wilsons-lattice]], which the 2026 construction starts from, is made of exactly these loops.

## A rule on every edge {#pt-rule}

Take a grid of points with spacing $a$ in $\RR^4$. At every point $x$ there is a private copy of $\CC^m$, and a vector in it is
the arrow we carry. This is an internal space. It is not a set of directions in $\RR^4$, and in the drawings below the arrow
appears in ordinary space only because we cannot draw anything else.

Arrows at different points cannot be compared directly, because each point has chosen its own axes. Think of hikers who each
set their compass differently. To compare readings we need a conversion rule between neighbors. The rule is one matrix per edge, and the matrices come from a
fixed group.

:::: definition {#d-pt-group title="The gauge group and its Lie algebra"}
The gauge group $G$ is a compact simple group, realized as a closed group of unitary matrices $G \subset \UU(m)$. Its Lie algebra
$\lieg$ is the real vector space of matrices $X$ such that $e^{tX} \in G$ for all real $t$. Every $X \in \lieg$ is anti-Hermitian. We use
the inner product
$$
\langle X, Y \rangle_{\lieg} = -\frac1m \Re \Tr (XY).
$$
Simple means that $\lieg$ is not abelian and has no ideals except $0$ and itself. The circle group $\UU(1)$ of electromagnetism is not of this
kind. We use it only for comparison.
::::

The running example is $\SU(2)$, with $m = 2$. Its Lie algebra has dimension 3, with basis $X, Y, Z$ equal to $-\tfrac{i}{2}$ times the three
Pauli matrices. These satisfy $[X, Y] = Z$, $[Y, Z] = X$, and $[Z, X] = Y$, and each has $\langle X, X \rangle_{\lieg} = \tfrac14$. The inner product is
positive because an anti-Hermitian $X$ has $-\Tr(X^2) = \Tr(X^{*}X) \ge 0$, and it is unchanged when both arguments are conjugated by the same
group element.

:::: definition {#d-pt-connection-lattice title="A gauge field on a grid"}
A gauge field on the grid assigns to each oriented edge $e$ from $x$ to $y$ a group element $U_e = U_{xy} \in G$, with $U_{yx} = U_{xy}^{-1}$. It
converts a vector written in the axes at $y$ into the same vector written in the axes at $x$. It is a comparison rule and not a force or a
number that lives at a point.
::::

Conversions chain. If a path runs $x \to y \to z$, then a vector at $z$ is rewritten at $x$ by $U_{xy}U_{yz}$. The matrices are read from left to
right in the order in which the path is walked. A closed path gives a conversion from $x$ back to $x$.

:::: definition {#d-pt-holonomy title="Holonomy"}
The holonomy of a closed path $\gamma = (x_0, x_1, \ldots, x_n = x_0)$ is the ordered product
$$
\Hol(\gamma) = U_{x_0x_1}U_{x_1x_2}\cdots U_{x_{n-1}x_0} \in G.
$$
For the smallest closed path, one square $\plaq$ of the grid, we write $U_{\plaq}$. It is a group element attached to a loop and its starting
point.
::::

If every edge carries the identity, every holonomy is the identity. The converse fails, and the next section says why it has to.

::: warning
The words "carry the arrow around the loop" hide a direction. Because $U_{xy}$ converts from $y$ to $x$, the matrix product read left to right
follows the path outward, while applied to a vector its last factor acts first. Reversing the loop replaces $\Hol$ by its inverse. Nothing below
depends on which way you picture it, as long as the product order is kept.
:::

:::: figure {#f-ym-plaquette-holonomy viz="ym-plaquette-holonomy" height="480"}
Carried around a square, the arrow comes home turned, and in a non-abelian theory the amount depends on the order of the turns.

```vizspec
Purpose: show that a round trip can turn what it carries, and that for a non-abelian group the order of the turns matters.
Scene: one large square with corners at (-1,-1), (1,-1), (1,1), (-1,1) and four gold edges, each with a small arrowhead at its
  middle. A bright traveler carries a small orthogonal frame around the square. A faint copy of the starting frame stays at
  the first corner (-1,-1), and a gold arc between the two shows the holonomy. In SU(2) mode a small inset sphere shows the
  rotation axis and angle of the holonomy.
Controls: drag the traveler along the path. Drag the dial on any edge to change its element. A toggle switches between
  U(1) and SU(2). A button swaps two edge elements. A slider applies a change of frame h at one corner, 0 to 180 degrees.
Motion: the carried frame turns continuously along each edge. After a swap, the final frame moves in SU(2) mode and stays
  still in U(1) mode. During the frame change, two edge elements move while the round-trip angle holds still.
Data: SU(2) elements are unit quaternions; half the real trace is cos(theta), and the rotation seen in space has angle 2 theta.
  Product of the four edge elements read left to right: U1 U2 U3^-1 U4^-1.
Checks: in U(1) mode the final angle is the sum of the four signed phases. In both modes the rotation angle of the holonomy
  is unchanged by h to 1e-12.
Reader takeaway: the round trip has a net turn, a change of local frame does not alter its size, and order matters in SU(2).
```
::::

## Changing the axes changes the rule {#pt-gauge}

The axes at each point were an arbitrary choice. Suppose the person at $x$ turns theirs by $h(x) \in G$. Every conversion that starts or ends
at $x$ must be rewritten, and the new rule is
$$
U_{xy} \;\longmapsto\; h(x)\,U_{xy}\,h(y)^{-1}.
$$ {#eq-pt-gauge}
This is a gauge transformation. It has one free group element per point, so it moves an enormous number of matrices without changing any
physical fact. We want to know what survives it.

:::: proposition {#p-pt-covariance title="A round trip only changes by a change of axes at its starting point"}
Under a gauge transformation $h$, the holonomy of a closed path that starts at $x_0$ becomes
$h(x_0)\,\Hol(\gamma)\,h(x_0)^{-1}$. In particular the number $\Tr \Hol(\gamma)$ does not change.
::::

::: proof
Substitute [[eq-pt-gauge]] into the product. Between consecutive edges the factor $h(x_j)^{-1}h(x_j) = I$ appears and cancels. Only the first
factor $h(x_0)$ and the last factor $h(x_n)^{-1} = h(x_0)^{-1}$ remain. The trace is unchanged under conjugation.
:::

Test it on a field in which every edge carries $I$. After the change of axes, the edge from $x$ to $y$ carries $h(x)h(y)^{-1}$, which can look
complicated. Yet every closed loop still gives $h(x_0)h(x_0)^{-1} = I$. So a field can look busy and be nothing at all, and only loops can tell.

For $\UU(1)$ all matrices commute, and the holonomy is the exponential of the sum of the four signed phases. For $\SU(2)$ order matters. Take a square
whose opposite edges carry equal elements $u = e^{\frac{\pi}{2}X}$ and $v = e^{\frac{\pi}{2}Y}$, quarter turns about two perpendicular axes. In a commutative group the
contributions of opposite edges would cancel. Here $uvu^{-1}v^{-1}$ has half-trace $\tfrac12$, so it is a rotation by 120 degrees. A field that is the same at
every point has turned the arrow by a third of a full circle, through non-commutativity alone.

## From edges to a field {#pt-field}

To use calculus we let the grid be fine. A rule that varies smoothly must convert between very close neighbors by a matrix close to $I$. An
edge of length $a$ in direction $\mu$ then carries $I + aA_\mu(x) + \cdots$ for some matrix $A_\mu(x) \in \lieg$.

:::: definition {#d-pt-connection title="Gauge field, or connection"}
A gauge field on $\RR^4$ is a choice of four smooth functions $A_\mu : \RR^4 \to \lieg$, $\mu = 0, 1, 2, 3$. Parallel transport along a path $\gamma(s)$
is the solution of
$$
\frac{\dd U}{\dd s} = U(s) \sum_\mu A_\mu(\gamma(s))\,\dot\gamma_\mu(s), \qquad U(0) = I,
$$
and $U(s)$ converts from the axes at $\gamma(s)$ to those at $\gamma(0)$. The field $A$ is the infinitesimal conversion rule. It is not itself observable, since a change of axes alters it.
::::

Mathematicians call the family of internal spaces a bundle over $\RR^4$, and $A$ a connection on it. These are names for what we have already done:
the bundle is the collection of private copies of $\CC^m$, and the connection is the rule for comparing neighboring ones.

A field on $\RR^4$ gives a field on the grid. Transport along the edge from $x$ to $x + a\hat\mu$ is
$$
U_\mu(x) = \exp\!\left(a A_\mu\!\left(x + \tfrac a2 \hat\mu\right)\right) + O(a^3).
$$ {#eq-pt-edge}
The midpoint appears because the midpoint rule integrates a smooth function over a short interval with error $O(a^3)$. The failure of $A$ to commute
with itself at two points of the edge enters through $[A_\mu(s_1), A_\mu(s_2)]$, which is $O(a)$, integrated over an area of order $a^2$. That is also $O(a^3)$.

Gauge transformations become smooth functions $h(x)$, and expanding $h(x)(I + aA_\mu)h(x + a\hat\mu)^{-1}$ to first order in $a$ gives
$$
A_\mu \;\longmapsto\; hA_\mu h^{-1} + h\,\partial_\mu(h^{-1}).
$$

## Around one small square {#pt-square}

Now carry the arrow around a square of side $a$ in the plane of directions $\mu$ and $\nu$. Read left to right, the holonomy is
$$
U_{\plaq} = U_\mu(x)\,U_\nu(x + a\hat\mu)\,U_\mu(x + a\hat\nu)^{-1}\,U_\nu(x)^{-1}.
$$ {#eq-pt-plaquette}
Opposite edges are walked in opposite directions, so to leading order they cancel. We want the first thing that does not cancel.

::::: card {#t-pt-curvature kind="theorem" title="The turn around a small square is its area times the curvature"}
:::: statement
Let $A$ be a smooth gauge field and let $U_{\plaq}$ be the holonomy [[eq-pt-plaquette]] around the square of side $a$ at $x$ in the $\mu\nu$ plane. Then
$$
U_{\plaq} = I + a^2 F_{\mu\nu}(x) + O(a^3), \qquad
F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu + [A_\mu, A_\nu].
$$ {#eq-pt-curvature}
Without indices, $F = \dd A + A \wedge A$.
::::
:::: plain
Walk around a small square and the arrow turns by an amount proportional to the area. The factor in front has two parts. One says how the rule changes
from place to place, and the other says that turning in two different orders gives different results.
::::
:::: why
The Yang-Mills action is built from $F$, and the lattice action of chapter [[wilsons-lattice]] is built from $U_{\plaq}$. This identity is what makes them the same
theory at small spacing. Without it, the lattice model would be a model of nothing in particular.
::::
:::: idea
Expand each of the four matrices to second order in $a$. The first-order terms cancel between opposite edges. At second order two things are left: opposite
edges sit at slightly different places, which gives derivatives, and the matrices are multiplied in the order $A_\mu, A_\nu, -A_\mu, -A_\nu$, which gives a commutator.
::::
:::: proof
Write the four exponents, with every field evaluated at $x$ after a Taylor expansion of [[eq-pt-edge]]:
$$
\begin{aligned}
P &= aA_\mu + \tfrac{a^2}{2}\partial_\mu A_\mu, &
Q &= aA_\nu + \tfrac{a^2}{2}\partial_\nu A_\nu + a^2\partial_\mu A_\nu, \\
R &= aA_\mu + \tfrac{a^2}{2}\partial_\mu A_\mu + a^2\partial_\nu A_\mu, &
S &= aA_\nu + \tfrac{a^2}{2}\partial_\nu A_\nu,
\end{aligned}
$$
each up to $O(a^3)$. The holonomy is $e^{P}e^{Q}e^{-R}e^{-S}$.

Step 1. Expand each exponential as $I + P + \tfrac12P^2 + O(a^3)$ and multiply, keeping the order of the factors:
$$
U_{\plaq} = I + (P + Q - R - S) + \tfrac12(P^2 + Q^2 + R^2 + S^2) + (PQ - PR - PS - QR - QS + RS) + O(a^3).
$$

Step 2. The linear terms give the derivatives. The multiples of $a$ cancel, and so do the terms with $\tfrac{a^2}{2}$:
$$
P + Q - R - S = a^2(\partial_\mu A_\nu - \partial_\nu A_\mu) + O(a^3).
$$

Step 3. In the quadratic terms only the leading parts matter, $P = R = aA_\mu$ and $Q = S = aA_\nu$. The squares add to $a^2(A_\mu^2 + A_\nu^2)$. The cross terms are
$$
a^2\left(A_\mu A_\nu - A_\mu^2 - A_\mu A_\nu - A_\nu A_\mu - A_\nu^2 + A_\mu A_\nu\right) = a^2\left([A_\mu, A_\nu] - A_\mu^2 - A_\nu^2\right).
$$
The squares cancel against each other, and $a^2[A_\mu, A_\nu]$ is what remains.

Step 4. Adding steps 2 and 3 gives $U_{\plaq} = I + a^2F_{\mu\nu} + O(a^3)$.
::::
:::: example
Take $A_1 = 0.7X - 0.4x_2Z$ and $A_2 = 0.6Y + 0.3x_1Z$ in $\SU(2)$, at the origin. The derivative part is $(0.3 + 0.4)Z = 0.7Z$, and the commutator is
$0.42[X, Y] = 0.42Z$, so $F_{12} = 1.12Z$. Multiplying the four exponentials numerically at $a = 0.1$, the $Z$ component of $(U_{\plaq} - I)/a^2$ is $1.1174$, and at $a = 0.01$ it
is $1.11997$. A formula without the commutator would predict $0.7$.
::::
:::: used
The expansion turns the plaquette action into the continuum action in [[t-wl-naive]], and it is the reason a small plaquette angle means a small field in
[[balabans-wall]].
::::
:::::

The error of the full formula in that example falls by a factor of about 1,000 when $a$ falls by 10, as $O(a^3)$ should. With the commutator removed, the error falls only by
100, because a term of size $a^2$ has been left out. The commutator is therefore not a correction. It is the same size as the derivative part.

:::: figure {#f-ym-loop-to-curvature viz="ym-loop-to-curvature" height="460"}
Divide the turn around a small loop by its area and the curvature remains, commutator included.

```vizspec
Purpose: let curvature appear as what is left of a shrinking loop.
Scene: left, a square of side a at the origin in a field of small gold frames, with (holonomy - I)/a^2 drawn as a vector in
  the Lie algebra, viewed as R^3 with axes X, Y, Z. A muted target arrow is F12 at the corner, with its derivative part 0.7 Z
  and its commutator part 0.42 Z drawn head to tail. Right, a log-log plot of the error norm(U - I - a^2 F12) against a.
Controls: drag the far corner to set a from 1 down to 0.02 on a log scale. A toggle removes the commutator from the target.
Motion: the loop shrinks, the arrow swings onto its target, and a point slides down the error line. Without the commutator
  the arrow settles beside the target, and the error line has slope 2.
Data: A1 = 0.7 X - 0.4 x2 Z and A2 = 0.6 Y + 0.3 x1 Z, with X, Y, Z equal to -i/2 times the Pauli matrices. Each edge element
  is exp(a A) at the midpoint of the edge, and the product U1(0) U2(a e1) U1(a e2)^-1 U2(0)^-1 is read left to right.
Checks: [X, Y] = Z, so F12 = (0.3 + 0.4 + 0.42) Z = 1.12 Z. The fitted slope for a at most 0.1 is 3 within 0.05.
Reader takeaway: the turn divided by the area settles on F, and only if the commutator is included.
```
::::

### What the commutator does {#pt-commutator}

In electromagnetism $\lieg$ is commutative, the commutator vanishes, and $F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$ is linear in $A$. Two light waves pass through each other
because the sum of two solutions is a solution. In a non-abelian theory $F$ is quadratic in $A$, and two waves affect each other. The field
carries the charge that it responds to.

Under a gauge transformation the proposition above gives $F_{\mu\nu} \mapsto hF_{\mu\nu}h^{-1}$. So $F$ itself is not observable, and invariant combinations such as
$\Tr F_{\mu\nu}F_{\mu\nu}$ are. These combinations, with derivatives allowed, are the local fields that the prize asks for. The right derivative is the
covariant one,
$$
D_\mu X = \partial_\mu X + [A_\mu, X],
$$
because $D_\mu X \mapsto h(D_\mu X)h^{-1}$ whenever $X \mapsto hXh^{-1}$, while the plain derivative $\partial_\mu X$ picks up extra terms from the change of $h$.

## The Yang-Mills action {#pt-action}

We now have a quantity that vanishes exactly when small loops do nothing, and whose size does not depend on the choice of axes. Its square, added up over
space-time, is the action that Yang and Mills introduced [@yang-mills-1954], written here in the normalization of the first assessment [@ymg-assessment-1, p. 4].

:::: definition {#d-pt-action title="Yang-Mills action"}
For a gauge field $A$ on Euclidean $\RR^4$ and a coupling $g > 0$,
$$
S(A) = \frac{1}{2g^2}\int_{\RR^4} \sum_{\mu < \nu} \norm{F_{\mu\nu}(x)}_{\lieg}^2 \,\dd^4x .
$$ {#eq-pt-action}
It is a nonnegative number attached to a whole field configuration, and it is gauge invariant. It is not an energy at one moment of time.
::::

The coupling measures how expensive curvature is. With small $g$ even a slight curvature costs a lot, so the fields that matter are close to flat and the
commutator is a small perturbation. With large $g$ curvature is cheap, and nothing keeps the field near zero. That contrast organizes the whole page.

The classical field equations say that the action does not change to first order when the field is varied.

:::: proposition {#p-pt-equations title="Critical points of the action satisfy a nonlinear Maxwell equation"}
A smooth field $A$ is a critical point of $S$, for variations with compact support, exactly when
$$
\sum_\mu D_\mu F_{\mu\nu} = 0 \qquad \text{for each } \nu .
$$
::::

::: proof
Replace $A$ by $A + tB$ with $B$ of compact support. From the formula for $F$, the derivative at $t = 0$ is $\delta F_{\mu\nu} = D_\mu B_\nu - D_\nu B_\mu$. Summing over all ordered pairs and dividing by
two instead of summing over $\mu < \nu$,
$$
\delta S = \frac{1}{2g^2}\int \sum_{\mu,\nu}\langle F_{\mu\nu}, D_\mu B_\nu - D_\nu B_\mu\rangle_{\lieg}\,\dd^4x = \frac{1}{g^2}\int\sum_{\mu,\nu}\langle F_{\mu\nu}, D_\mu B_\nu\rangle_{\lieg}\,\dd^4x,
$$
using $F_{\nu\mu} = -F_{\mu\nu}$. Integrate by parts. The invariance of the inner product gives $\langle X, [A, Y]\rangle_{\lieg} = -\langle [A, X], Y\rangle_{\lieg}$, so the covariant derivative moves over with a minus
sign and $\delta S = -g^{-2}\int\sum_{\mu, \nu}\langle D_\mu F_{\mu\nu}, B_\nu\rangle_{\lieg}\,\dd^4x$. This vanishes for every $B$ exactly when the equation holds.
:::

For a commutative group these are Maxwell's equations without charges. For $\SU(2)$ they are nonlinear, and the next result shows that they still have no built-in length.

::::: card {#t-pt-scale kind="proposition" title="The classical theory has no length scale, and its waves are massless"}
:::: statement
For $\lambda > 0$ let $A^{(\lambda)}_\mu(x) = \lambda A_\mu(\lambda x)$. Then $S(A^{(\lambda)}) = S(A)$ in four dimensions, and if $A$ solves the Yang-Mills equations then so does $A^{(\lambda)}$. Moreover, for fixed
$Z \in \lieg$ and any solution $a_\mu(x)$ of Maxwell's equations, $A_\mu(x) = a_\mu(x)Z$ is an exact solution. In real time this includes plane waves whose frequency equals the length of their wave
vector, and so is as small as we like.
::::
:::: plain
Shrink or enlarge any classical solution and you get another one that is just as good. Light waves of any color survive inside the theory, down to the
lowest frequency.
::::
:::: why
A mass gap $\Delta > 0$ is a length scale, since $1/\Delta$ is a distance. The classical equations contain no such distance and they contain waves of arbitrarily low energy. So a
mass gap cannot be read off from the equations, and if it exists it is an effect of the quantum theory.
::::
:::: idea
In four dimensions the volume element scales in exactly the way that cancels the scaling of $\norm{F}^2$. For the waves, a field that points in one fixed direction of $\lieg$ commutes with itself,
so the nonlinear terms are absent.
::::
:::: proof
Both terms of the curvature pick up two powers: $\partial_\mu A^{(\lambda)}_\nu(x) = \lambda^2(\partial_\mu A_\nu)(\lambda x)$, and the commutator is a product of two factors of $\lambda$. So $F^{(\lambda)}(x) = \lambda^2F(\lambda x)$ and
$\norm{F^{(\lambda)}(x)}^2 = \lambda^4\norm{F(\lambda x)}^2$. Substituting $y = \lambda x$ turns $\lambda^4\dd^4x$ into $\dd^4y$, so the action is unchanged. In the same way $D_\mu F_{\mu\nu}$ is multiplied by $\lambda^3$, so it stays zero.

For $A_\mu = a_\mu Z$ all commutators vanish. Then $F_{\mu\nu} = (\partial_\mu a_\nu - \partial_\nu a_\mu)Z$, and $D_\mu F_{\mu\nu} = \partial_\mu(\partial_\mu a_\nu - \partial_\nu a_\mu)Z$ since $[a_\mu Z, Z] = 0$. This is zero, after summing over $\mu$, by Maxwell's equations. In real time Maxwell's
equations have plane waves with frequency $\abs{\mathbf k}$ for every wave vector $\mathbf k$.
::::
:::: used
The absence of a classical scale returns as the puzzle that asymptotic freedom answers in [[p-af-lambda]]. It is also why the prize treats the gap as a separate requirement in [[what-the-prize-asks]].
::::
:::::

Four is special here. In dimension $n$ the same substitution multiplies the action by $\lambda^{4-n}$, so in two or three dimensions the coupling carries units and becomes weak at short distance for that
reason alone. In four dimensions $g$ is a pure number, and whether the theory is easy or hard at short distance has to be computed. Chapter [[asymptotic-freedom]] reports the answer.

::: recap
- A gauge field is a rule for comparing vectors at neighboring points, one group element per edge or one matrix $A_\mu(x)$ per direction.
- Changing local axes changes the rule but changes a closed loop only by conjugation ([[p-pt-covariance]]).
- Around a small square $U_{\plaq} = I + a^2F_{\mu\nu} + O(a^3)$, with the commutator included ([[t-pt-curvature]]).
- The action [[eq-pt-action]] adds up curvature squared. Its classical theory has no scale and has massless waves ([[t-pt-scale]]).

Chapter [[path-integral-to-axioms]] asks what it means to make this field quantum, and chapter [[wilsons-lattice]] puts the action back on the grid.
:::
