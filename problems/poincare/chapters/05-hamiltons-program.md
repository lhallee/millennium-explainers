---
id: hamiltons-program
title: Hamilton's program and its wall
part: 2
summary: After this chapter you can explain why Ricci flow solves the problem on surfaces and for positive Ricci curvature, how a neck pinches in general, what a blow-up limit is, and which single shape stood between Hamilton and the conjecture.
needs: [curvature-and-heat]
---

::: plain
On a surface, Ricci flow irons out every bump and leaves a perfectly round shape. In dimension three it does the same if the space starts out positively curved in a suitable sense. Otherwise a thin neck can close before the rest has become round. Hamilton's plan was to look at such places under a microscope, cut the necks, and continue. One shape that the microscope might show, a long thin tube with no neck to cut, could not be ruled out.
:::

The last chapter gave us an equation and one inequality. This chapter asks what the equation does with a space that is not already symmetric. Between 1982 and 1999 Richard Hamilton answered enough of that question to have a complete strategy for the Poincare conjecture. We follow the strategy to the point where it stopped, because Perelman's first paper begins exactly there.

## Surfaces: the flow finishes the job {#s-hp-surfaces}

On a surface $\Ric = Kg$ and $R = 2K$, so Ricci flow is $\partial_t g = -2Kg$. The metric changes only by a scale factor at each point. The area element changes at the rate $-2K\,\dd A$, and Gauss-Bonnet [[eq-ch-gauss-bonnet]] gives the total:
$$
\frac{\dd}{\dd t}\operatorname{Area} = -\int_\Sigma 2K\,\dd A = -4\pi\chi(\Sigma).
$$ {#eq-hp-area}
The rate depends on the topology only. On a sphere, however bumpy, area falls at the constant rate $8\pi$, so a sphere of area $A_0$ is gone at time $A_0/(8\pi)$. A round unit sphere has $A_0 = 4\pi$ and lives for time $\tfrac12$. On a torus the area is constant, and on a surface of higher genus it grows forever.

To see the shape rather than the size, rescale at each moment so that the area stays fixed. This gives the *normalized flow*
$$
\partial_t g = (\bar R - R)\,g, \qquad \bar R = \frac{4\pi\chi(\Sigma)}{\operatorname{Area}},
$$ {#eq-hp-normalized}
where $\bar R$ is the average of $R$. Places more curved than average shrink, and places less curved than average grow. The flow stops only when $R = \bar R$ everywhere.

:::: theorem {#t-hp-surfaces title="On a closed surface the normalized flow converges to constant curvature" source="hamilton-surfaces"}
Let $\Sigma$ be a closed oriented surface with any smooth metric. The normalized flow [[eq-hp-normalized]] exists for all time and converges smoothly, as $t \to \infty$, to a metric of constant curvature.
::::

Hamilton proved this in 1988 for every surface except the sphere, and for the sphere when $K > 0$ at the start. Chow removed the last condition in 1991 by showing that the curvature of any sphere becomes positive after finite time [@chow-1991].

The theorem contains the *uniformization* theorem: every closed surface carries a metric of constant curvature. If $\Sigma$ is simply connected, the constant is positive, and a simply connected closed surface of constant positive curvature is a round sphere. So the flow could recognize the sphere among surfaces, without the list in [[t-sl-classification]]. One must watch for circular reasoning, since the original argument on the sphere used uniformization. Chen, Lu, and Tian later removed that step [@chen-lu-tian].

:::: figure {#f-hp-smoothing viz="pc3-surface-smoothing" height="460"}
In dimension 2 the flow irons a bumpy sphere round, and its curvature profile flattens onto the average.

```vizspec
Purpose: show curvature spreading like heat on a bumpy sphere.
Scene: at left a surface of revolution with bumps, tinted by K, with its initial outline as a thin muted line. At right the profile of K against normalized arc length, with a horizontal teal line at the average of K.
Controls: a time player. A select of three starting shapes. A toggle "keep area fixed".
Motion: peaks of K fall, valleys rise, and the profile flattens onto the teal line. With the toggle off the surface also shrinks. Reduced motion: the middle frame.
Reader takeaway: in dimension 2 the flow irons a sphere round.
Data: for ds^2 + psi^2 dtheta^2 solve psi_t = psi_ss with K = -psi_ss/psi, where arc length also evolves by d/dt(ds) = -K ds. Start with |psi_s| <= 1, a condition that the flow keeps, so that every frame embeds as a surface of revolution. Checks: the total of K is 4 pi, and the area falls at rate 8 pi.
```
::::

This is the model of success. The hope is that the same sentence, with one more dimension, proves the Poincare conjecture.

## Positive Ricci curvature: the first theorem in dimension three {#s-hp-positive}

Hamilton introduced the flow in order to prove the following result.

::::: card {#t-hp-positive-ricci kind="theorem" title="A closed 3-manifold with positive Ricci curvature flows to a round one" source="hamilton-1982"}
:::: statement
Let $M$ be a closed 3-manifold with a metric of positive Ricci curvature. Under Ricci flow $M$ shrinks to a point in finite time, and after rescaling to constant volume the metrics converge smoothly to a metric of constant positive sectional curvature. In particular, if $M$ is simply connected, then $M \cong S^3$.
::::
:::: plain
If the space is positively curved in every direction, in the sense of Ricci, the flow makes it rounder and rounder as it shrinks. Just before it vanishes it is almost perfectly round, so it was a sphere, or a quotient of one, from the start.
::::
:::: why
It is the Poincare conjecture with one extra assumption. It showed that the flow can recognize a manifold, and it set the goal for the next twenty years, which was to remove the assumption.
::::
:::: idea
At each point compare the largest curvature with the smallest. The part of the evolution that feeds on curvature pushes their ratio toward 1, and the part that spreads curvature does not spoil this. Since the curvature goes to infinity, the differences become negligible.
::::
:::: sketch {source="hamilton-1982" loc="the whole paper"}
Let $\lambda \ge \mu \ge \nu$ be twice the three principal sectional curvatures at a point, so that $R = \lambda + \mu + \nu$ and the eigenvalues of $\Ric$ are $\tfrac12(\lambda + \mu)$, $\tfrac12(\lambda + \nu)$, and $\tfrac12(\mu + \nu)$. In a suitable moving frame the full curvature obeys a heat equation with a quadratic source. Hamilton's maximum principle for such systems says that one may drop the Laplacian and study
$$
\lambda' = \lambda^2 + \mu\nu, \qquad \mu' = \mu^2 + \lambda\nu, \qquad \nu' = \nu^2 + \lambda\mu.
$$ {#eq-hp-reaction}
An inequality that defines a convex set of curvatures and is kept by this system is kept by the flow.

*Positive Ricci curvature is kept.* The smallest eigenvalue of $\Ric$ is $\tfrac12(\mu + \nu)$, and
$$
(\mu + \nu)' = \mu^2 + \nu^2 + \lambda(\mu + \nu),
$$
which is positive while $\mu + \nu > 0$.

*The ratio falls.* Suppose for simplicity that $\nu > 0$. Then
$$
\frac{\dd}{\dd t}\log\frac{\lambda}{\nu} = \frac{\lambda^2(\nu - \mu) + \nu^2(\mu - \lambda)}{\lambda\nu} \le 0,
$$ {#eq-hp-ratio}
because $\nu \le \mu \le \lambda$. Equality holds only when all three are equal.

*The limit is round.* Hamilton sharpens this to a *pinching estimate*: the differences between the curvatures are at most a constant times $R^{1 - \delta}$ for some $\delta > 0$. By [[t-ch-rmin]] the flow ends in finite time, and by [[t-ch-existence]] the curvature is then unbounded. A bound on the gradient of $R$ shows that $R$ becomes large everywhere at about the same rate. Divided by $R$, the differences tend to $0$, and the rescaled metrics converge to constant curvature.
::::
:::: example
For the round sphere $\lambda = \mu = \nu = 2/r^2$. The system gives $\lambda' = 2\lambda^2 = 8/r^4$, and differentiating $2/r^2$ with $r^2 = r_0^2 - 4t$ gives $8/r^4$ too. For the unequal values $(\lambda, \mu, \nu) = (3, 2, 1)$ the right side of [[eq-hp-ratio]] is $\frac{9(1 - 2) + 1(2 - 3)}{3} = -\frac{10}{3}$, so the ratio falls quickly.
::::
:::: used
- The model for what happens to a component that becomes positively curved, in Part III.
- The method behind [[t-hp-hamilton-ivey]], which studies the same system without a sign assumption.
::::
:::::

Why does this not settle the conjecture? A simply connected manifold comes with no curvature at all. We may choose a metric, but nobody knows how to choose one with positive Ricci curvature without knowing already that the manifold is a sphere. The flow must be started from an arbitrary metric, and then something else can happen.

## Necks pinch {#s-hp-neckpinch}

Take a three-sphere shaped like a dumbbell: two large round bells joined by a thin tube. Each cross-section of the tube is a two-sphere, small at the waist. Assume that the shape is rotationally symmetric, with metric $\dd s^2 + \psi(s, t)^2 g_{S^2}$, where $s$ is arc length along the axis and $\psi$ is the radius of the cross-sectional two-sphere. There are two sectional curvatures,
$$
K_0 = -\frac{\psi_{ss}}{\psi}, \qquad K_1 = \frac{1 - \psi_s^2}{\psi^2}, \qquad R = 4K_0 + 2K_1,
$$
where $K_0$ belongs to planes that contain the axis and $K_1$ to planes tangent to the cross-section. The flow becomes
$$
\psi_t = \psi_{ss} - \frac{1 - \psi_s^2}{\psi}.
$$ {#eq-hp-neck}

The two terms compete. The first is diffusion along the axis, which tries to fill the waist from the bells. The second is the wish of a small sphere to shrink. At the waist $\psi_s = 0$ and $\psi_{ss} \ge 0$, so
$$
\partial_t(\psi^2) = 2\psi\psi_{ss} - 2 \ge -2.
$$ {#eq-hp-waist}
The waist shrinks no faster than the exact cylinder of [[t-ch-exact]]. If the neck is long and nearly straight, $\psi_{ss}$ is small, and it shrinks almost that fast.

Now race the neck against the bells. A neck of radius $a$ closes after a time of about $a^2/2$. A bell of radius $b$, treated as a round three-sphere, lasts for a time of about $b^2/4$. If $a$ is well below $b/\sqrt2$, the neck should lose. This is a heuristic, since it ignores the exchange between the two parts, but the conclusion is a theorem: Angenent and Knopf proved that an open set of rotationally symmetric metrics on spheres develops a *neckpinch*, a singularity at the waist while the bells keep a positive size [@angenent-knopf].

:::: figure {#f-hp-neckpinch viz="pc3-neckpinch" height="460"}
A thin waist closes while both bells survive, and a thick waist fills out before the whole sphere shrinks to a round point.

```vizspec
Purpose: show how a singularity forms, and that it depends on the shape.
Scene: a dumbbell, a surface of revolution standing for a rotationally symmetric 3-sphere, where each cross-circle represents a 2-sphere. Tint by R. An inset plots neck radius squared against time.
Controls: a waist slider with 5 preset widths. A time player. A "zoom to the neck" toggle that rescales by R.
Motion: a thin waist closes while both bells survive. A thick waist fills out, and the shape shrinks to a round point. In the zoomed view the neck converges to a cylinder. Reduced motion: thin waist, 90% of the way to the pinch.
Reader takeaway: a neck is a small sphere, and a small sphere shrinks faster than a big one.
Data: for ds^2 + psi^2 g_{S^2} solve psi_t = psi_ss - (1 - psi_s^2)/psi with d/dt(ds) = 2 (psi_ss/psi) ds. Curvatures K_0 = -psi_ss/psi and K_1 = (1 - psi_s^2)/psi^2, and R = 4 K_0 + 2 K_1. Start from radius sqrt(1 - z^2) (a + (1 - a) z^2) for 5 values of a. Find by computation which values pinch, and do not assume a threshold. Checks: the round case follows r^2 = r_0^2 - 4t, and near a pinch the neck radius squared approaches 2(T - t). Precomputed tables of about 120 frames for each value of a.
```
::::

So the hope from surfaces fails: on a three-sphere with a thin neck, the flow stops before the space is round. On a surface the cross-section of a neck is a circle, which has no curvature of its own, and no such pinch occurs.

The repair is suggested by topology. A neck is $S^2$ times an interval. Cut it at the waist, glue a ball onto each open end, and start the flow again on the pieces. By [[eq-wd-unit]] and [[t-wd-prime-reduction]] this undoes a connected sum, which is harmless for our question. Hamilton called this process surgery, and in 1997 he carried it out for a class of positively curved 4-manifolds [@hamilton-1997]. For it to work, one must know that every place where curvature explodes looks like a neck, or like something equally well understood. The dumbbell was symmetric by assumption. A general metric is not.

## The microscope {#s-hp-blow-up}

To find out what a singularity looks like, magnify it. The flow has a scaling symmetry that makes this possible. If $g(t)$ is a Ricci flow and $Q > 0$, then $Q\,g(t/Q)$ is a Ricci flow too, because $\Ric$ does not change under scaling [[eq-ch-scaling]]. Lengths are multiplied by $\sqrt Q$, times by $Q$, and curvatures by $1/Q$.

:::: definition {#d-hp-blow-up title="blow-up limit and ancient solution"}
Let $g(t)$ be a Ricci flow on $M$ that becomes singular at time $T < \infty$. Choose points $x_k$ and times $t_k \to T$ such that $Q_k = \abs{\Rm}(x_k, t_k) \to \infty$ and $Q_k$ is, up to a fixed factor, the largest curvature reached by time $t_k$. The *rescaled flows* are
$$
g_k(t) = Q_k\,g\bigl(t_k + t/Q_k\bigr), \qquad -Q_k t_k \le t \le 0.
$$ {#eq-hp-blow-up}
If they converge smoothly near $x_k$, the limit is a *blow-up limit*. A Ricci flow defined for all $t \in (-\infty, 0]$ is an *ancient solution*.
::::

Each $g_k$ has curvature $1$ at its base point at time $0$, and bounded curvature before. Its starting time $-Q_k t_k$ goes to $-\infty$, so every blow-up limit is an ancient solution. This is a severe restriction. A heat equation forgets its past, so a solution with an infinite past should be very special. At a neckpinch the limit is the shrinking cylinder $S^2 \times \RR$, and at the end of [[t-hp-positive-ricci]] it is a shrinking round sphere or a quotient of one.

Two theorems turn the microscope into a tool. The first says that what it shows is never negatively curved.

:::: theorem {#t-hp-hamilton-ivey title="Hamilton-Ivey: where curvature is large, its negative part is comparatively small" source="hamilton-1999"}
Let $g(t)$ be a Ricci flow on a closed 3-manifold, scaled so that $\nu \ge -1$ everywhere at $t = 0$, where $\nu$ is twice the smallest sectional curvature. At every point and time with $\nu < 0$,
$$
R \ge \abs{\nu}\bigl(\log\abs{\nu} + \log(1 + t) - 3\bigr).
$$ {#eq-hp-hamilton-ivey}
::::

The estimate was found by Ivey and by Hamilton [@ivey-1993; @hamilton-1995], and this form with time in it is from Hamilton's 1999 paper. Read it with a number. If $\abs{\nu} = e^{13} \approx 4.4 \times 10^5$, then $R \ge 10\,\abs{\nu}$ already at $t = 0$. The factor grows without bound as $\abs{\nu} \to \infty$. After dividing by $Q_k$, the negative part tends to zero, so every blow-up limit in dimension 3 has nonnegative sectional curvature. The proof studies the system [[eq-hp-reaction]] once more. No such estimate holds in general in dimension 4 and above, and this is one of the gifts of dimension three.

The second theorem says when the microscope can be focused at all.

:::: theorem {#t-hp-compactness title="Bounded curvature and no thin directions give a convergent subsequence" source="hamilton-compactness"}
Let $g_k(t)$ be complete Ricci flows on a common time interval that contains $0$, with base points $x_k$. Suppose that $\abs{\Rm}$ is bounded by a constant independent of $k$, and that at time $0$ the injectivity radius at $x_k$ is at least some $\iota > 0$ independent of $k$. Then a subsequence converges smoothly, near the base points, to a complete Ricci flow.
::::

The *injectivity radius* at a point is the largest radius up to which the geodesics that leave the point do not run into each other. The hypothesis is needed. A flat tube $S^1_\ell \times \RR^2$ whose circle has length $\ell$ has zero curvature, yet its injectivity radius is $\ell/2$. As $\ell \to 0$ the tubes collapse to a plane, and a dimension is lost.

Rescaling provides the bound on curvature. It does not provide the bound on injectivity radius. Could a singularity form in which the space, seen at the scale of its own curvature, becomes thinner and thinner?

## The wall {#s-hp-wall}

Hamilton listed the possible blow-up limits in dimension 3. Round spheres and necks were welcome. One more candidate passed every test he had.

::::: card {#t-hp-cigar kind="proposition" title="The cigar times a line passes the curvature tests but contains no neck" source="hamilton-1995"}
:::: statement
On $\RR^2$ let $\rho^2 = x^2 + y^2$ and
$$
g(t) = \frac{\dd x^2 + \dd y^2}{e^{4t} + \rho^2}, \qquad -\infty < t < \infty.
$$ {#eq-hp-cigar}
1. $g(t)$ is a Ricci flow, and all the metrics $g(t)$ are isometric to $g(0)$. With $\rho = \sinh s$,
$$
g(0) = \dd s^2 + \tanh^2\! s\;\dd\theta^2, \qquad K = \frac{2}{\cosh^2 s}.
$$ {#eq-hp-cigar-profile}
2. The product with $\RR$ is an ancient solution in dimension 3 with bounded nonnegative curvature.
3. In that product every ball of radius $r$ has volume at most $2\pi^2 r^2$, so its volume divided by $r^3$ tends to $0$ as $r \to \infty$.
::::
:::: plain
The cigar is a round cap that opens into a long tube of circumference close to $2\pi$. Under the flow its points slide along it, but its shape never changes. Multiplied by a line, it becomes a three-dimensional shape that is thin in one direction and huge in two.
::::
:::: why
Surgery needs a two-sphere to cut along. Far from its tip the cigar times a line looks like a circle times a plane, which offers a circle and no sphere. If this shape could appear in a singularity, the program would have no move to make. The third part shows the weakness that Perelman found.
::::
:::: idea
On a surface the flow is a single equation for the scale factor, so checking a formula takes one line. Stretching the plane by $e^{2t}$ undoes the time dependence. The volume bound holds because no circle around the cigar is longer than $2\pi$.
::::
:::: proof
*Part 1.* Write $g(t) = e^{2u}(\dd x^2 + \dd y^2)$ with $u = -\tfrac12\log(e^{4t} + \rho^2)$. For a constant $c > 0$ one computes $(\partial_x^2 + \partial_y^2)\log(c + \rho^2) = \dfrac{4c}{(c + \rho^2)^2}$. With $c = e^{4t}$ the curvature is
$$
K = -e^{-2u}(u_{xx} + u_{yy}) = (c + \rho^2) \cdot \frac{2c}{(c + \rho^2)^2} = \frac{2e^{4t}}{e^{4t} + \rho^2}.
$$
On the other hand
$$
u_t = -\frac12 \cdot \frac{4e^{4t}}{e^{4t} + \rho^2} = -K.
$$
So $\partial_t g = 2u_t\,g = -2Kg$, which is Ricci flow on a surface.

Let $\phi_t(x, y) = (e^{2t}x, e^{2t}y)$. Pulling back replaces $\dd x^2 + \dd y^2$ by $e^{4t}(\dd x^2 + \dd y^2)$ and $\rho^2$ by $e^{4t}\rho^2$, so
$$
\phi_t^*\,g(t) = \frac{e^{4t}(\dd x^2 + \dd y^2)}{e^{4t} + e^{4t}\rho^2} = g(0).
$$
Hence $g(t)$ is isometric to $g(0)$. A solution of this kind is called a *steady soliton*.

In polar coordinates $g(0) = \dfrac{\dd\rho^2 + \rho^2\,\dd\theta^2}{1 + \rho^2}$. With $\rho = \sinh s$ we have $\dd\rho = \cosh s\,\dd s$ and $1 + \rho^2 = \cosh^2 s$, which gives $\dd s^2 + \tanh^2\! s\,\dd\theta^2$. The curvature becomes $2/(1 + \rho^2) = 2/\cosh^2 s$.

*Part 2.* The product of a Ricci flow with a fixed line is a Ricci flow. It exists for all $t$. The planes tangent to the cigar have curvature between $0$ and $2$, and the planes that contain the line direction have curvature $0$. Every other sectional curvature lies between these.

*Part 3.* By Part 1 it is enough to take $t = 0$. The metric is $\dd s^2 + \dd z^2 + \tanh^2\! s\,\dd\theta^2$, where $z$ is the coordinate on the line. A path is at least as long as its projection to the $(s, z)$ half-plane, so the ball of radius $r$ about a point projects into a flat disk of area at most $\pi r^2$. Over each point of that disk lies a circle of length $2\pi\tanh s < 2\pi$. So the volume is at most $2\pi \cdot \pi r^2 = 2\pi^2r^2$.
::::
:::: example
At the tip $K = 2$ and $R = 4$. At $s = 5$ the circle has length $2\pi\tanh 5 \approx 6.2826$, just below $2\pi \approx 6.2832$, and $K \approx 0.00036$. A ball of radius $100$ has volume at most $2\pi^2 \cdot 10^4 \approx 1.97 \times 10^5$. A flat ball of that radius has volume $\frac{4\pi}{3} \cdot 10^6 \approx 4.19 \times 10^6$, more than 21 times as much.
::::
:::: used
- The first section of Part III, where Perelman's entropy shows that a blow-up limit cannot have such small balls.
::::
:::::

Compare this candidate with the tests. It is ancient. It has nonnegative curvature, so [[t-hp-hamilton-ivey]] has no objection. It is a fixed complete solution with a positive injectivity radius, so [[t-hp-compactness]] would accept it as a limit. The maximum principle sees curvature at a point, and nothing is wrong with the curvature of the cigar. What is wrong is its volume, and no estimate that Hamilton had could see that.

He conjectured that the cigar does not occur [@hamilton-1995]. We call this obstacle the *wall*. Behind it lay a further task, to show that surgeries do not pile up in finite time, but the wall came first. It stood until November 2002.

::: recap
- On a surface the area falls at rate $4\pi\chi$, and after normalization the flow converges to constant curvature ([[t-hp-surfaces]]).
- A closed 3-manifold with $\Ric > 0$ becomes round, so a simply connected one is $S^3$ ([[t-hp-positive-ricci]]).
- For a general metric a neck $S^2 \times \RR$ can pinch first, with radius squared falling at a rate of at most $2$ ([[eq-hp-waist]]). Hamilton's answer is to cut and continue.
- Magnifying a singularity gives an ancient solution ([[d-hp-blow-up]]), and in dimension 3 it has nonnegative curvature ([[t-hp-hamilton-ivey]]). To take the limit one needs a lower bound on the injectivity radius ([[t-hp-compactness]]).
- The cigar times a line passes these tests and has no two-sphere to cut ([[t-hp-cigar]]). Its large balls have very little volume.

Part III opens with Perelman's answer, a quantity that increases along the flow and forbids balls with too little volume.
:::
