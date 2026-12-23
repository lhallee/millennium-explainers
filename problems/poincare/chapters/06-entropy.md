---
id: entropy
title: A quantity that only goes up
part: 3
summary: After this chapter you can write down Perelman's functionals, explain why they increase along Ricci flow, prove that a singularity cannot collapse, and see why this removes the cigar.
needs: [hamiltons-program]
---

::: plain
Perelman's first discovery is a number attached to a shape and a scale. As the space moves under Ricci flow, this number can only rise. A ball with very little volume for its size would force the number far down. Since the number started at some finite value and never falls, such thin balls cannot form. The cigar, which was the wall at the end of the last chapter, contains arbitrarily thin balls, so it never shows up under the microscope.
:::

The maximum principle watches curvature one point at a time. What went wrong with the cigar was not its curvature but its volume. To rule it out, we need a quantity that sees volume and that the flow can move in one direction only. This chapter builds two such quantities, from sections 1 to 4 of Perelman's first paper [@perelman-entropy], and then uses the second one to take down the wall.

::: warning
Two letters change their meaning here. In the last chapter $\lambda \ge \mu \ge \nu$ were curvature eigenvalues at a point. From now on $\lambda(g)$ and $\mu(g, \tau)$ are single numbers attached to a whole metric, defined by minimizing a functional. Both uses are standard, and Perelman uses both. When the eigenvalues return, we will say so.
:::

## A first quantity: the energy {#s-en-energy}

Begin with a question that seems to have nothing to do with volume. Many equations of physics and geometry are *gradient flows*: there is a functional, and the equation moves in the direction in which the functional increases fastest. The heat equation is one, for the energy $-\int\abs{\nabla u}^2$. A gradient flow comes with a free monotone quantity, namely the functional itself. Is Ricci flow a gradient flow?

The natural functional is $\int R\,\dd V$, and it fails. Its gradient leads to an equation that cannot be solved forward in time. Perelman's remedy is to add one more unknown, a function $f$ on $M$, and to weigh the space with the density $e^{-f}$.

:::: definition {#d-en-energy title="the energy functional and its minimum"}
For a metric $g$ and a function $f$ on a closed manifold $M$ let
$$
\cF(g, f) = \int_M \bigl(R + \abs{\nabla f}^2\bigr)\,e^{-f}\,\dd V.
$$ {#eq-en-energy}
Let $\lambda(g)$ be the minimum of $\cF(g, f)$ over all smooth $f$ with $\int_M e^{-f}\,\dd V = 1$.
::::

The minimum is less mysterious than it looks. Put $w = e^{-f/2}$. Then $\abs{\nabla f}^2e^{-f} = 4\abs{\nabla w}^2$, so
$$
\cF = \int_M \bigl(4\abs{\nabla w}^2 + Rw^2\bigr)\dd V, \qquad \int_M w^2\,\dd V = 1,
$$
and $\lambda(g)$ is the lowest eigenvalue of the operator $-4\Delta + R$. This is the ground state energy of a particle that moves on $M$ in the potential $R$. If $R$ is a constant, as on a round sphere, then $w$ is constant and $\lambda(g) = R$. In general $\Rmin \le \lambda(g)$, and $\lambda(g)$ is at most the average of $R$.

How does $\cF$ respond to a change of $g$ and $f$? The answer explains the choice.

:::: lemma {#t-en-variation title="The first variation of the energy contains the Ricci tensor" source="perelman-entropy"}
Let $g$ change at the rate $h$ and $f$ at the rate $\varphi$. Then $\cF$ changes at the rate
$$
\int_M e^{-f}\Bigl[-\bigl\langle h,\ \Ric + \nabla^2 f\bigr\rangle + \bigl(\tfrac12\tr h - \varphi\bigr)\bigl(2\Delta f - \abs{\nabla f}^2 + R\bigr)\Bigr]\dd V.
$$ {#eq-en-variation}
::::

::: proof {collapsed}
Three rates are needed. The scalar curvature changes at the rate $-\Delta\tr h + \nabla^i\nabla^jh_{ij} - \langle h, \Ric\rangle$. The term $\abs{\nabla f}^2$ changes at the rate $-h(\nabla f, \nabla f) + 2\langle\nabla f, \nabla\varphi\rangle$, because the inverse metric changes at the rate $-h$. The weighted volume $e^{-f}\dd V$ changes at the rate $(\tfrac12\tr h - \varphi)e^{-f}\dd V$.

Now integrate by parts, with
$$
\Delta e^{-f} = \bigl(\abs{\nabla f}^2 - \Delta f\bigr)e^{-f}, \qquad \nabla_i\nabla_j e^{-f} = \bigl(\nabla_if\nabla_jf - \nabla_i\nabla_jf\bigr)e^{-f}.
$$
The term $-\Delta\tr h$ becomes $\tr h\,(\Delta f - \abs{\nabla f}^2)$. The term $\nabla^i\nabla^jh_{ij}$ becomes $h(\nabla f, \nabla f) - \langle h, \nabla^2f\rangle$, and its first part cancels $-h(\nabla f, \nabla f)$. The term $2\langle\nabla f, \nabla\varphi\rangle$ becomes $-2\varphi\,(\Delta f - \abs{\nabla f}^2)$. The sum of these is
$$
-\langle h, \Ric + \nabla^2f\rangle + \bigl(\tfrac12\tr h - \varphi\bigr)\bigl(2\Delta f - 2\abs{\nabla f}^2\bigr),
$$
and the change of the weighted volume contributes $(\tfrac12\tr h - \varphi)(R + \abs{\nabla f}^2)$. Adding the two gives the formula.
:::

Suppose we let $g$ and $f$ move so that the weighted volume $e^{-f}\dd V$ stays fixed at every point. Then $\varphi = \tfrac12\tr h$ and the second term is gone. What remains says that the direction of steepest increase is $h = -(\Ric + \nabla^2f)$. With a factor of $2$ the gradient flow is
$$
\partial_t g = -2(\Ric + \nabla^2 f), \qquad \partial_t f = -R - \Delta f,
$$ {#eq-en-gradient-flow}
and along it
$$
\frac{\dd\cF}{\dd t} = 2\int_M\abs{\Ric + \nabla^2f}^2e^{-f}\,\dd V \ge 0.
$$ {#eq-en-energy-rate}

This is almost Ricci flow. The extra term $-2\nabla^2f$ is the rate at which a metric changes when the points of $M$ slide along the vector field $-\nabla f$. Sliding points around relabels the space and does not change its geometry. If we undo the sliding, the pair becomes
$$
\partial_t g = -2\Ric, \qquad \partial_t f = -\Delta f + \abs{\nabla f}^2 - R.
$$ {#eq-en-coupled}
So Ricci flow is a gradient flow, up to relabeling, once the auxiliary function $f$ is allowed. Since $\cF$ does not notice a relabeling, [[eq-en-energy-rate]] still holds.

The equation for $f$ runs backward, with $-\Delta f$ in place of $+\Delta f$. A backward heat equation cannot be solved from an initial value, but it can be solved from a final value toward the past. That is how it is used. Fix a later time $t_1$, take the minimizer $f$ there, and solve back to an earlier time $t_0$. Then $\lambda(g(t_0)) \le \cF(t_0) \le \cF(t_1) = \lambda(g(t_1))$. So $\lambda(g(t))$ never decreases under Ricci flow.

As a check, take the round three-sphere with $r^2 = r_0^2 - 4t$. There $\lambda = R = 6/r^2$, and it increases to infinity as $r \to 0$.

## The scale enters: the entropy {#s-en-entropy}

The number $\lambda(g)$ has the units of curvature, which is one over length squared. It cannot tell a thin ball from a thick one at a prescribed size. To test the space at a given length scale, a second parameter is needed. Perelman introduces a number $\tau > 0$, the square of the scale at which we look, and lets it shrink with time. The model is a point heat source.

On flat $\RR^n$ the function $(4\pi\tau)^{-n/2}e^{-\abs{x}^2/(4\tau)}$ is a bell curve of width about $\sqrt\tau$ and total mass $1$. On a general manifold write any positive density of mass $1$ in the same form,
$$
u = (4\pi\tau)^{-n/2}e^{-f}, \qquad \int_M u\,\dd V = 1.
$$ {#eq-en-density}

:::: definition {#d-en-entropy title="the entropy functional and its minimum"}
For a metric $g$, a function $f$, and a number $\tau > 0$ let
$$
\cW(g, f, \tau) = \int_M \Bigl[\tau\bigl(R + \abs{\nabla f}^2\bigr) + f - n\Bigr]u\,\dd V, \qquad u = (4\pi\tau)^{-n/2}e^{-f}.
$$ {#eq-en-entropy}
Let $\mu(g, \tau)$ be the infimum of $\cW(g, f, \tau)$ over all $f$ that satisfy [[eq-en-density]].
::::

Two features matter. First, $\cW$ has no units. If all lengths are multiplied by $\sqrt Q$ and $\tau$ by $Q$, it stays the same, so $\mu(Qg, Q\tau) = \mu(g, \tau)$. Second, it contains the term $\int f\,u\,\dd V$, which is up to constants $-\int u\log u\,\dd V$, the entropy of the density $u$. The gradient term resists concentration, and the entropy term resists spreading.

::: example
On flat $\RR^3$ with $f = \abs{x}^2/(4\tau)$ we have $\abs{\nabla f}^2 = \abs{x}^2/(4\tau^2)$. The mean of $\abs{x}^2$ under $u$ is $6\tau$. So $\cW = \tfrac32 + \tfrac32 - 3 = 0$. Flat space with a bell curve is the zero of the scale.

On a round $S^3$ of radius squared $4\tau$, with $f$ constant, $R = 6/(4\tau) = 3/(2\tau)$. The volume is $2\pi^2(4\tau)^{3/2} = 16\pi^2\tau^{3/2}$, so mass $1$ forces $e^f = 2\sqrt\pi$. Then $\cW = \tfrac32 + \log(2\sqrt\pi) - 3 \approx -0.2345$.
:::

The logarithmic Sobolev inequality says that on flat space the bell curve is the best choice and the infimum is exactly $0$. On a closed manifold, for each fixed $\tau$, a minimizer exists, by work of Rothaus [@rothaus-1981].

## The formula {#s-en-monotone}

Now couple everything. The metric follows Ricci flow. The scale shrinks at unit speed, $\tau = t_0 - t$, so that it reaches zero at a chosen time $t_0$. The density follows the *conjugate heat equation*
$$
\boxstar u = -\partial_t u - \Delta u + Ru = 0.
$$ {#eq-en-conjugate}
It is the heat equation run toward the past, with a correction $Ru$ that compensates for the change of volume. Since $\dd V$ changes at the rate $-R\,\dd V$, the mass changes at the rate $\int(\partial_tu - Ru)\,\dd V = -\int\Delta u\,\dd V = 0$, so it stays $1$. In terms of $f$ the equation reads
$$
\partial_t f = -\Delta f + \abs{\nabla f}^2 - R + \frac{n}{2\tau}.
$$ {#eq-en-f}

::::: card {#t-en-monotone kind="theorem" title="Perelman's entropy never decreases along Ricci flow" source="perelman-entropy"}
:::: statement
Let $g(t)$ be a Ricci flow on a closed manifold $M$ of dimension $n$, let $\tau = t_0 - t > 0$, and let $u = (4\pi\tau)^{-n/2}e^{-f}$ be a positive solution of $\boxstar u = 0$ with mass $1$. Then
$$
\frac{\dd\cW}{\dd t} = \int_M 2\tau\,\Bigl\lvert\Ric + \nabla^2f - \frac{g}{2\tau}\Bigr\rvert^2u\,\dd V \ge 0.
$$ {#eq-en-monotone}
Consequently $\mu(g(t), t_0 - t)$ is nondecreasing in $t$ for $t < t_0$.
::::
:::: plain
Follow a cloud of heat backward in time on the moving space, and score the cloud together with the shape. Forward in time the score only rises. It pauses only if the space is a shape that shrinks without changing its form.
::::
:::: why
Hamilton's estimates bound curvature at a point. This is a statement about a whole region at a chosen scale, and it holds in every dimension with no assumption on the sign of curvature. It carries information from the initial metric, which we know, to the last moment before a singularity, which we do not.
::::
:::: idea
Slide the points along $-\nabla f$ so that the measure $u\,\dd V$ stands still. With the measure fixed, the energy part increases at a rate given by a square, by [[t-en-variation]]. The remaining terms, which come from the changing scale, are exactly what is needed to move the center of that square from $0$ to $g/(2\tau)$.
::::
:::: proof
$\cW$ is unchanged when the points of $M$ are relabeled. So we may let the points slide along $-\nabla f$, which turns the pair of equations into
$$
\partial_tg = -2D, \qquad D = \Ric + \nabla^2f, \qquad \partial_tf = -R - \Delta f + \frac{n}{2\tau}, \qquad \tau' = -1.
$$
*The measure $\dd m = u\,\dd V$ is constant in time.* Its relative rate of change is
$$
\tfrac12\tr(\partial_tg) - \partial_tf - \frac n2\cdot\frac{\tau'}{\tau} = -R - \Delta f + R + \Delta f - \frac{n}{2\tau} + \frac{n}{2\tau} = 0.
$$

*The energy part.* Since $\dd m$ is fixed, and since adding a constant to $f$ does not change $R + \abs{\nabla f}^2$, the computation behind [[eq-en-energy-rate]] applies and gives
$$
\frac{\dd}{\dd t}\int(R + \abs{\nabla f}^2)\,\dd m = 2\int\abs{D}^2\,\dd m.
$$

*The sum.* Now differentiate $\cW = \int[\tau(R + \abs{\nabla f}^2) + f - n]\,\dd m$:
$$
\frac{\dd\cW}{\dd t} = 2\tau\int\abs{D}^2\dd m - \int(R + \abs{\nabla f}^2)\,\dd m + \int\Bigl(-R - \Delta f + \frac{n}{2\tau}\Bigr)\dd m.
$$
Because $\int\Delta(e^{-f})\,\dd V = 0$, we have $\int\abs{\nabla f}^2\dd m = \int\Delta f\,\dd m$. With $\tr D = R + \Delta f$ this gives
$$
\frac{\dd\cW}{\dd t} = \int\Bigl(2\tau\abs{D}^2 - 2\tr D + \frac{n}{2\tau}\Bigr)\dd m = \int 2\tau\,\Bigl\lvert D - \frac{g}{2\tau}\Bigr\rvert^2\dd m,
$$
since $\abs{D - g/(2\tau)}^2 = \abs{D}^2 - \tfrac1\tau\tr D + \tfrac{n}{4\tau^2}$.

*The minimum.* Let $t_1 < t_2 < t_0$. Take the minimizer $f$ of $\cW$ for $g(t_2)$ at the scale $t_0 - t_2$, and solve $\boxstar u = 0$ backward from it. The solution stays positive and keeps mass $1$. So $\mu(g(t_1), t_0 - t_1) \le \cW(t_1) \le \cW(t_2) = \mu(g(t_2), t_0 - t_2)$.
::::
:::: example
On the shrinking three-sphere with $r^2 = 4\tau$ and $f$ constant, $\Ric = \frac{2}{r^2}g = \frac{g}{2\tau}$ and $\nabla^2f = 0$. The square vanishes, and $\cW = -0.2345$ at every time, in agreement with the value found above.
::::
:::: used
- [[t-en-no-collapse]], where the starting value of $\mu$ limits how thin a ball can become.
- The choice of what to look for in the past of a blow-up limit, in the next chapter.
::::
:::::

The equality case has a name. A metric with $\Ric + \nabla^2f = g/(2\tau)$ is a *gradient shrinking soliton*: under Ricci flow it only shrinks and slides. The round sphere is one, flat space with the bell curve is one, and so is the cylinder $S^2 \times \RR$ with $f = z^2/(4\tau) + \log 2$, for which $\cW = \log 2 - 1 \approx -0.3069$. These are the shapes at which the climb can stop, so they are natural candidates for what a singularity looks like.

The next figure shows the mechanism in the simplest setting, where nothing is curved and everything can be computed.

:::: figure {#f-en-climb viz="pc3-entropy-climb" height="480"}
On a fixed flat line, a density that sharpens from one hill into two spikes raises $\cW$ from near $0$ toward $\log 2$, and the rate is never negative. The line is not a curved flow. It shows the formula with $\Ric = 0$, for densities that decay like a bell curve.

```vizspec
Purpose: show that W only rises along the coupled evolution, and that the rate is a square.
Scene: at top a density u on a line, made of two bumps, in blue. In the middle W against t in violet. At the bottom the rate of change as a filled area that never dips below zero.
Controls: a time player. A bump separation slider a from 0 to 2. A toggle that adds three horizontal reference levels: flat space, shrinking S^3, and shrinking cylinder.
Motion: as t rises, tau falls, the density sharpens from one hill into two spikes, and W climbs from near 0 toward log 2. With a = 0 the curve is flat. Reduced motion: tau = 0.25.
Reader takeaway: the climb stops only on a shrinking soliton, where Hess f + Ric = g/(2 tau).
Data: flat line, n = 1. u is the average of two Gaussians centered at +a and -a with variance 2 tau, and W = integral of (tau f_x^2 + f - 1) u dx. For a = 1: 0.6788 at tau = 0.05, 0.5626 at 0.1, 0.2691 at 0.25, 0.1120 at 0.5, and 0.0389 at 1. Rate: 2 tau times the integral of (f_xx - 1/(2 tau))^2 u dx, which must match the slope. Reference levels in dimension 3: 0, -0.2345, and -0.3069. They belong to different spaces, so draw them in a separate narrow strip. Tabulate on a grid in (a, log tau) in a job.
```
::::

::: aside
Why "entropy"? In section 5 of the paper Perelman gives an analogy with statistical mechanics, in which $\tau$ plays the role of temperature and $\cW$ is minus an entropy. Nothing in the proof depends on it. We prefer to think of $\mu$ as a *ratchet*, a wheel that turns one way. The picture is ours.
:::

## No local collapsing {#s-en-collapse}

Now to volume. A ball of radius $r$ in flat space has volume $\tfrac{4\pi}{3}r^3$. If the curvature on a ball is at most $r^{-2}$, the ball is only mildly curved at its own scale, and one expects a volume of the same order $r^3$. A much smaller volume means that the ball is wrapped around some short direction. The following definition puts a number on this.

:::: definition {#d-en-noncollapsed title="noncollapsed on a range of scales"}
Let $\kappa > 0$ and $\rho > 0$. A metric on an $n$-manifold is *$\kappa$-noncollapsed on scales less than $\rho$* if every ball $B$ of radius $r < \rho$ with $\abs{\Rm} \le r^{-2}$ on $B$ has $\Vol(B) \ge \kappa r^n$.
::::

The condition on curvature is part of the test. A ball on which curvature is larger than $r^{-2}$ is not examined at that radius. The test has no units, so it survives magnification, and this is what makes it useful with a microscope.

::: example
Flat $\RR^3$ has ratio $\tfrac{4\pi}{3} \approx 4.19$ at every scale. The cylinder $S^2 \times \RR$ with sphere radius $1$ is examined only for $r \le 1$, up to a constant that depends on how $\abs{\Rm}$ is normalized, and there its balls are nearly flat. A larger ball would have a small ratio, but its curvature exceeds $r^{-2}$, so the cylinder passes. The flat tube $S^1 \times \RR^2$ has no curvature, so it is examined at every scale. A ball of radius $r$ has volume at most $2\pi\cdot\pi r^2$, and the ratio tends to $0$. It fails for every $\kappa$.
:::

::::: card {#t-en-no-collapse kind="theorem" title="A Ricci flow cannot collapse in finite time" source="perelman-entropy"}
:::: statement
Let $g(t)$, $0 \le t < T$ with $T < \infty$, be a Ricci flow on a closed manifold $M$. For every $\rho > 0$ there is $\kappa > 0$, depending on $g(0)$, $T$, and $\rho$, such that every metric $g(t)$ is $\kappa$-noncollapsed on scales less than $\rho$.
::::
:::: plain
If a ball has gentle curvature for its size, then it has a fair amount of volume for its size. One constant works for all balls and all times until the flow stops.
::::
:::: why
This is the missing hypothesis in Hamilton's compactness theorem [[t-hp-compactness]]. A lower bound on volume, together with a bound on curvature, gives a lower bound on the injectivity radius. So the microscope can now be focused at every singularity.
::::
:::: idea
Use the entropy as a detector. Put all the mass on the thin ball. A probability density confined to a tiny volume has very negative entropy, so $\mu$ at the scale of the ball is very negative. But $\mu$ cannot fall below where it started.
::::
:::: proof
*A thin ball makes $\mu$ very negative.* Let $B(r)$ be a ball of radius $r$ with $\abs{\Rm} \le r^{-2}$, and write $V = \Vol B(r)$ and $V' = \Vol B(r/2)$. With $w = e^{-f/2}$ and $\tau = r^2$ the functional is
$$
\cW = (4\pi r^2)^{-n/2}\int_M\Bigl[r^2\bigl(4\abs{\nabla w}^2 + Rw^2\bigr) - w^2\log w^2 - nw^2\Bigr]\dd V,
$$ {#eq-en-w-form}
under the condition $(4\pi r^2)^{-n/2}\int w^2\,\dd V = 1$. Take $w = A\varphi$, where $\varphi$ is a function of the distance from the center. It equals $1$ on $B(r/2)$, equals $0$ outside $B(r)$, and has slope at most $3/r$. (To have $w > 0$ everywhere one uses a value very close to $0$ outside, and passes to the limit.) The constant is fixed by $A^2\int\varphi^2 = (4\pi r^2)^{n/2}$. Since $V' \le \int\varphi^2 \le V$, we can bound each term.

- The gradient term is at most $r^2 \cdot 4 \cdot \frac{9}{r^2} \cdot \frac{V}{V'} = 36\,\frac{V}{V'}$.
- The curvature term is at most $r^2\max_B\abs{R} \le C(n)$.
- Since $-x\log x \le 1/e$ for $x \in [0, 1]$, the entropy term is at most $-\log A^2 + \frac{V}{eV'}$, and
$$
-\log A^2 = \log\frac{\int\varphi^2}{(4\pi r^2)^{n/2}} \le \log\frac{V}{r^n} - \frac n2\log 4\pi.
$$

Because $\Ric \ge -C(n)r^{-2}$ on the ball, the Bishop-Gromov comparison theorem bounds $V/V'$ by a constant $C(n)$. Altogether
$$
\mu(g, r^2) \le \log\frac{V}{r^n} + C(n).
$$ {#eq-en-detector}

*But $\mu$ is bounded below.* Suppose the ball lies in $(M, g(t))$. Apply [[t-en-monotone]] with $t_0 = t + r^2$, so that $\tau$ equals $r^2$ at time $t$ and equals $t + r^2$ at time $0$:
$$
\mu(g(t), r^2) \ge \mu(g(0), t + r^2).
$$ {#eq-en-ratchet}
For $t \geq T/2$ and $r < \rho$ the number $t + r^2$ lies in the interval $[T/2, T + \rho^2]$. On a compact interval of scales in $(0, \infty)$, the function $\mu(g(0), \cdot)$ is bounded below by some number $-B$. In dimension 3 this follows from the Sobolev inequality. If $\int v^2 = 1$, Jensen's inequality gives $\int v^2\log v^2 \le \tfrac12\log\int v^6 \le \tfrac32\log\bigl(C(1 + \int\abs{\nabla v}^2)\bigr)$, and this logarithm cannot beat the term $4\tau\int\abs{\nabla v}^2$.

*Conclusion.* The two bounds give $\log(V/r^n) \ge -B - C(n)$, so $V \ge \kappa r^n$ with $\kappa = e^{-B - C(n)}$. For $t < T/2$ the metrics $g(t)$ form a compact smooth family, and a constant $\kappa$ exists for them directly.
::::
:::: example
The estimate [[eq-en-detector]] is easy to test on a flat torus $S^1_\ell \times S^1 \times S^1$ whose first circle has small length $\ell$, at a fixed radius $r$ less than half the length of the other circles. Here $V$ is at most a constant times $\ell r^2$. So $\mu(g, r^2) \le \log(\ell/r) + C$, which goes to $-\infty$ as $\ell \to 0$. Thinner by a factor of $e$ costs one unit of $\mu$.
::::
:::: used
- [[t-en-no-cigar]], and every later use of the microscope.
- The existence of limits in the next chapter, through [[t-hp-compactness]].
::::
:::::

The slogan is that *collapse is expensive*, and the initial metric has set the budget. The price in [[eq-en-detector]] is a logarithm, so the budget $B$ allows a very small $\kappa$. No matter. What counts is that $\kappa$ is positive and does not change as the singularity approaches.

::: aside
Perelman states the theorem for a sequence: there is no sequence of times $t_k \to T$ and balls of radius $r_k$, with $r_k^2/t_k$ bounded and $\abs{\Rm} \le r_k^{-2}$ on them, whose volume ratios tend to $0$. It is his Theorem 4.1. The statement with $\kappa$ is the same fact read backward. A second proof, by a different monotone quantity, opens the next chapter.
:::

## The wall comes down {#s-en-cigar}

Magnify a singularity by a factor $Q_k$. A ball of radius $r$ in the magnified space is a ball of radius $r/\sqrt{Q_k}$ in the original, and its volume ratio is the same number. For each fixed $r$ the original radius tends to $0$, so it is eventually below $\rho$. The constant $\kappa$ passes to the limit, and the restriction on scales disappears.

:::: proposition {#t-en-limits title="Blow-up limits exist and are noncollapsed on all scales"}
Let $g(t)$ be a Ricci flow on a closed 3-manifold that becomes singular at time $T < \infty$, and let $g_k$ be rescaled flows as in [[d-hp-blow-up]]. A subsequence converges to a blow-up limit. The limit is an ancient solution, has bounded nonnegative curvature, is not flat, and is $\kappa$-noncollapsed on all scales for some $\kappa > 0$.
::::

::: proof
The rescaled curvature is bounded by the choice of points, and [[t-en-no-collapse]] with the curvature bound gives a lower bound on the injectivity radius. So [[t-hp-compactness]] provides a limit on each finite time interval, and a diagonal argument provides one on $(-\infty, 0]$. Curvature is nonnegative by [[t-hp-hamilton-ivey]]. It equals $1$ in norm at the base point, so the limit is not flat. A ball in the limit that passes the curvature test is approximated by balls in $g_k$, whose original radii tend to $0$. Their volume ratios are at least $\kappa$, up to an error that tends to zero.
:::

Now bring in the cigar.

::::: card {#t-en-no-cigar kind="proposition" title="The cigar times a line is not a blow-up limit"}
:::: statement
For every $\kappa > 0$ the product of the cigar [[eq-hp-cigar]] with a line fails to be $\kappa$-noncollapsed on all scales. So it is not a blow-up limit of a Ricci flow on a closed 3-manifold at a finite singular time.
::::
:::: plain
Far from its tip the cigar is an almost flat tube of fixed thickness. A large ball there wraps around the tube, meets itself, and has far less volume than its radius suggests.
::::
:::: why
This was the one shape that Hamilton's estimates could not exclude, and the reason that the program had stopped. A singularity that looked like this would offer no two-sphere to cut.
::::
:::: idea
Go so far out that the curvature is tiny even for a huge ball. The volume bound $2\pi^2r^2$ from [[t-hp-cigar]] then does the rest.
::::
:::: proof
Let $r \ge 1$, and center a ball of radius $r$ at distance $2r + 2$ from the tip. Every point of the ball has $s \ge r + 2$. There the only nonzero principal sectional curvature is
$$
K = \frac{2}{\cosh^2 s} \le \frac{8}{e^{2(r + 2)}} \le \frac{1}{r^2},
$$
with room to spare for any normalization of $\abs{\Rm}$. So the ball passes the curvature test. By part 3 of [[t-hp-cigar]] its volume is at most $2\pi^2r^2$, and the ratio is
$$
\frac{\Vol B}{r^3} \le \frac{2\pi^2}{r}.
$$
This is below $\kappa$ as soon as $r > 2\pi^2/\kappa$. By [[t-en-limits]] a blow-up limit has some $\kappa > 0$ that works at all scales, so the cigar times a line is not one.
::::
:::: example
For $\kappa = 2.5$ the bound fails for every $r > 7.9$. The exact ratio far from the tip is $4.189$ for $r \le \pi$, then $3.428$ at $r = 5$, $1.909$ at $r = 10$, and $0.979$ at $r = 20$.
::::
:::: used
- The list of possible limits in the next chapter, from which every shape without a neck, a cap, or a round piece is now absent.
::::
:::::

:::: figure {#f-en-cigar viz="pc3-cigar-ratio" height="460"}
For every floor $\kappa > 0$, a large enough ball far out on the cigar times a line falls below it, while the ratio in flat space stays constant.

```vizspec
Purpose: show what noncollapsing measures, and why it excludes the cigar.
Scene: at left the cigar, a blue half-infinite tube with a rounded tip, and a gold ball region far from the tip. At right the volume ratio Vol B(r)/r^3 against r on a log axis, for flat R^3 and for cigar times R. A violet line is a movable floor kappa.
Controls: a radius slider from 0.5 to 40. A kappa slider.
Motion: as r grows the ball wraps around the tube, meets itself, and from then on gains volume only like r^2. Its curve falls through the floor and turns red. Reduced motion: r = 10 with kappa = 2.5.
Reader takeaway: for every kappa > 0 a large enough ball on the cigar breaks the bound, so the cigar never appears as a limit of a noncollapsed flow.
Data: cigar metric ds^2 + tanh^2(s) dtheta^2 with R = 4 sech^2(s). The definition needs |Rm| <= r^-2 on the ball, so center the ball at distance 2r + 2 from the tip. There the space is a flat S^1 x R^2 up to an exponentially small error. Ratio 4 pi/3 = 4.189 for r <= pi, and 2 pi^2/r - 2 pi^4/(3 r^3) beyond. Checks: 3.428 at 5, 1.909 at 10, and 0.979 at 20.
```
::::

::: aside
A note on names. The word "cigar" does not occur in Perelman's first paper. The paper proves the general theorem, and later, in section 11, it shows that in dimension 2 the round sphere is the only oriented ancient solution of the relevant kind. Either statement removes Hamilton's shape. The short computation above is the way in which most expositions explain it [@kleiner-lott; @morgan-tian].
:::

What has been gained, and what has not? We know that every singularity has a limit, and that the limit is not thin. We do not yet have a list of the limits. We also have information only at points where curvature is about as large as it has ever been. Surgery needs to know the shape at every point of high curvature. Both gaps are filled in the next chapter.

::: recap
- With an auxiliary function $f$, Ricci flow is a gradient flow of the energy [[eq-en-energy]], up to relabeling of points. Its minimum $\lambda(g)$ is the lowest eigenvalue of $-4\Delta + R$ and never decreases.
- The entropy [[eq-en-entropy]] adds a scale $\tau$. Its rate of change is an integral of a square ([[t-en-monotone]]), so $\mu(g(t), t_0 - t)$ never decreases. The rate is zero only on a gradient shrinking soliton.
- A ball with little volume and gentle curvature makes $\mu$ very negative ([[eq-en-detector]]). So a flow does not collapse in finite time ([[t-en-no-collapse]]).
- Every finite-time singularity in dimension 3 has a blow-up limit that is ancient, nonnegatively curved, and noncollapsed on all scales ([[t-en-limits]]). The cigar times a line is not ([[t-en-no-cigar]]).

The next chapter lists the shapes that remain, and shows that every point of high curvature looks like one of them.
:::
