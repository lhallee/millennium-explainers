---
id: curvature-and-heat
title: Curvature that moves like heat
part: 2
summary: After this chapter you can compute the curvature of the standard three-dimensional spaces, solve the Ricci flow on each of them by hand, and prove the lower bound on scalar curvature that later makes the flow end.
needs: [surfaces-and-loops, why-dimension-three]
---

::: plain
Curvature can be measured from inside a space: draw a small circle and see whether its edge is shorter or longer than flat geometry predicts. Hamilton's Ricci flow lets a space reshape itself according to its own curvature, shrinking where it is positively curved and stretching where it is negatively curved. A round sphere shrinks steadily and vanishes at a time we can compute. In general the curvature spreads out like heat, but it also feeds on itself.
:::

We want the best metric on a manifold that is known only through its loops. This chapter introduces the equation that searches for it. It defines curvature by measurement, writes down the flow, solves it exactly on four spaces, and proves one inequality for every closed 3-manifold: the scalar curvature is never far below zero for long. That inequality looks modest here. In Part III it is the reason that a simply connected space must vanish in finite time.

## Measuring curvature from inside {#s-ch-inside}

:::: definition {#d-ch-metric title="Riemannian metric"}
A *Riemannian metric* $g$ on $M$ is an inner product on every tangent space, varying smoothly from point to point. In coordinates it is a symmetric positive definite matrix $g_{ij}$. It gives a path $\gamma$ the length $\int \abs{\dot\gamma}_g\,\dd s$ and gives $M$ a distance and a volume element $\dd V = \sqrt{\det g_{ij}}\,\dd x^1 \cdots \dd x^n$.

A metric is extra structure on $M$. It is not part of the topology, and every closed manifold has infinitely many.
::::

A *geodesic* is a path that is locally shortest. The *geodesic circle* of radius $r$ about a point $p$ of a surface is the set of points at distance $r$ from $p$. An ant can draw it with a taut string of length $r$ and measure its circumference $C(r)$ by walking.

On a sphere of radius $1$, put $p$ at the north pole. The points at distance $r$ lie on a parallel of Euclidean radius $\sin r$, so
$$
C(r) = 2\pi \sin r = 2\pi r - \tfrac{\pi}{3} r^3 + \cdots.
$$
The circle is too short. The defect at order $r^3$ is what we call curvature.

:::: definition {#d-ch-gauss title="Gaussian curvature"}
The *Gaussian curvature* of a surface at $p$ is the number $K$ in
$$
C(r) = 2\pi r - \frac{\pi}{3} K r^3 + O(r^4) \qquad (r \to 0).
$$ {#eq-ch-circle}
It is measured inside the surface and does not depend on how the surface sits in space.
::::

The unit sphere has $K = 1$, and a sphere of radius $r_0$ has $K = 1/r_0^2$. The plane has $K = 0$. A cylinder also has $K = 0$, because it unrolls onto the plane without stretching. The hyperbolic plane $H^2$ has $C(r) = 2\pi\sinh r$, so $K = -1$, and its circles are too long.

::: example
At $r = 1.2$ the circumference is $5.856$ for $K = 1$, $7.540$ for $K = 0$, and $9.484$ for $K = -1$. For small $r$ the leading term is accurate: at $r = 0.1$ on the unit sphere the exact deficit $2\pi(0.1 - \sin 0.1)$ is $0.0010467$, and $\frac{\pi}{3}(0.1)^3$ is $0.0010472$.
:::

:::: figure {#f-ch-circles viz="pc3-curvature-circles" height="460"}
Positive curvature makes geodesic circles too short, and negative curvature makes them too long.

```vizspec
Purpose: define curvature by measuring a circle from inside.
Scene: three patches side by side, a spherical cap (teal), a flat disk (blue), and a saddle (red), each labeled by the sign of K. On each a gold geodesic circle of radius r about the center, with one radial string drawn. Below, one plot of circumference (0 to 14) against r (0 to 1.5) with three curves in the same colors and a gold marker on each.
Controls: a radius slider from 0 to 1.5. A curvature slider K from -1 to 1 that morphs a fourth, large view on wide screens.
Motion: the three circles grow together, and their markers move along the curves. Reduced motion: r = 1.2.
Reader takeaway: positive curvature makes circles too short, and negative curvature makes them too long.
Data: circumference 2 pi sin(sqrt(K) r)/sqrt(K) for K > 0, 2 pi r for K = 0, and 2 pi sinh(sqrt(-K) r)/sqrt(-K) for K < 0. At r = 1.2 and K = 1, 0, -1 the values are 5.856, 7.540, and 9.484. For small r the deficit is (pi/3) K r^3. The saddle is drawn as a small patch only. Its circle is a computed geodesic circle, scaled so that the patch stays small.
```
::::

Local measurements add up to a global fact.

:::: theorem {#t-ch-gauss-bonnet title="Gauss-Bonnet: the total curvature of a closed surface is $2\pi\chi$" source="docarmo-surfaces"}
For every metric on a closed oriented surface $\Sigma$,
$$
\int_\Sigma K\,\dd A = 2\pi\chi(\Sigma) = 4\pi(1 - g_\Sigma).
$$ {#eq-ch-gauss-bonnet}
If $D$ is a disk with smooth boundary and $k_g$ is the geodesic curvature of the boundary, then $\int_D K\,\dd A + \int_{\partial D} k_g\,\dd s = 2\pi$.
::::

::: sketch {source="docarmo-surfaces" loc="Chapter 4"}
For a small geodesic triangle with interior angles $\alpha_1, \alpha_2, \alpha_3$, the integral of $K$ equals the angle excess $\alpha_1 + \alpha_2 + \alpha_3 - \pi$. Triangulate $\Sigma$ with $V$ vertices, $E$ edges, and $F$ faces, and add. The angles around each vertex sum to $2\pi$, so the total is $2\pi V - \pi F$. Each face has three edges and each edge lies on two faces, so $3F = 2E$ and $\pi F = 2\pi(E - F)$. The total is $2\pi(V - E + F) = 2\pi\chi$.
:::

Check it on the sphere of radius $r_0$: $K$ times area is $\frac{1}{r_0^2} \cdot 4\pi r_0^2 = 4\pi$. The radius drops out. Both forms return later. The first controls the flow on surfaces, and the disk form supplies the constant $-2\pi$ in Perelman's extinction argument.

## Three curvatures in dimension three {#s-ch-ricci}

In dimension 3 there is a circle to draw in every plane, so curvature becomes a function of directions. Three versions matter, and each is a sum of values of the one before.

:::: definition {#d-ch-ricci title="sectional, Ricci, and scalar curvature"}
Let $p \in M$.

- The *sectional curvature* $K(P)$ of a plane $P$ in the tangent space at $p$ is the Gaussian curvature at $p$ of the surface swept out by the geodesics that leave $p$ in directions of $P$.
- The *Ricci curvature* in the direction of a unit vector $v$ is the sum $\Ric(v, v) = \sum_i K(v, e_i)$ over an orthonormal basis $e_1, \dots, e_{n-1}$ of the directions perpendicular to $v$. It extends to a symmetric bilinear form $\Ric$, with components $R_{ij}$, so it is the same kind of object as the metric.
- The *scalar curvature* $R$ is the trace of $\Ric$. It is one number at each point.
::::

In dimension 3 choose an orthonormal basis in which $\Ric$ is diagonal, and let $K_{12}$, $K_{13}$, and $K_{23}$ be the sectional curvatures of the coordinate planes. Then
$$
\Ric(e_1, e_1) = K_{12} + K_{13}, \qquad R = 2(K_{12} + K_{13} + K_{23}).
$$ {#eq-ch-ricci-sum}
These equations can be inverted, for example $K_{12} = \tfrac12\bigl(\Ric(e_1, e_1) + \Ric(e_2, e_2) - \Ric(e_3, e_3)\bigr)$. So in dimension 3, and not above, the Ricci curvature knows the whole curvature. That is one reason why the flow by Ricci curvature is so effective here.

What does $\Ric$ measure directly? It measures volume. Send out a thin cone of geodesics from $p$ in the direction $v$. At distance $s$ the cross-section, compared with the flat one, is
$$
1 - \tfrac16 \Ric(v, v)\, s^2 + O(s^3).
$$ {#eq-ch-ricci-volume}
Where $\Ric$ is positive, light rays from a point are focused, and volume is smaller than in flat space.

We need four examples, and each is read off from [[eq-ch-ricci-sum]]. We write $r$ for the radius of the round factor, or for the scale of the hyperbolic metric.

| Space | $K_{12}$ | $K_{13}$ | $K_{23}$ | $R$ |
| --- | --- | --- | --- | --- |
| round $S^3$ | $1/r^2$ | $1/r^2$ | $1/r^2$ | $6/r^2$ |
| $S^2 \times \RR$ | $1/r^2$ | $0$ | $0$ | $2/r^2$ |
| flat $\RR^3$ | $0$ | $0$ | $0$ | $0$ |
| hyperbolic $H^3$ | $-1/r^2$ | $-1/r^2$ | $-1/r^2$ | $-6/r^2$ |

For the round sphere all sectional curvatures equal $1/r^2$, so $\Ric = \frac{2}{r^2}\, g$ and $R = \frac{6}{r^2}$, the values quoted by Milnor [@milnor-clay, §5]. For the cylinder only the plane tangent to $S^2$ is curved. A plane that contains the $\RR$ direction sweeps out a flat strip.

One scaling rule is used constantly. If all lengths are multiplied by $\sqrt{c}$, that is $g$ becomes $cg$, then sectional and scalar curvature are divided by $c$, while the tensor $\Ric$ does not change:
$$
\Ric(cg) = \Ric(g), \qquad R(cg) = \tfrac1c R(g).
$$ {#eq-ch-scaling}
The reason for the first equality is that $\Ric(v, v)$ for a fixed vector $v$ is a curvature times $\abs{v}^2$, and the two factors of $c$ cancel.

## The equation {#s-ch-flow}

Both $g$ and $\Ric$ are symmetric bilinear forms, so one can be the rate of change of the other. In 1982 Hamilton proposed exactly that [@hamilton-1982].

:::: definition {#d-ch-flow title="Ricci flow"}
A family of metrics $g(t)$ on $M$ is a *Ricci flow* if
$$
\partial_t g = -2\Ric(g(t)).
$$ {#eq-ch-ricci-flow}
Only the metric changes. The manifold $M$, as a smooth space, is fixed for as long as the solution exists.
::::

The sign says that lengths shrink in directions of positive Ricci curvature and grow in directions of negative Ricci curvature. The factor 2 is a convention that makes later formulas neater.

:::: theorem {#t-ch-existence title="The flow starts from any metric, and stops only when curvature blows up" source="hamilton-1982"}
Let $M$ be closed and let $g_0$ be a smooth metric. There is a unique maximal solution $g(t)$, $0 \le t < T$, of [[eq-ch-ricci-flow]] with $g(0) = g_0$. If $T < \infty$, then $\max_M \abs{\Rm}$ is unbounded as $t \to T$, where $\Rm$ is the full curvature tensor.
::::

### Why it is a heat equation, nearly

The heat equation $\partial_t u = \Delta u$ replaces a function by its local averages, so hot spots cool and cold spots warm. Milnor's comparison is a rod heated at one end, which reaches an even temperature [@milnor-clay, §5]. In what sense does [[eq-ch-ricci-flow]] do this to a metric?

On a surface the statement is exact. Write the metric as $g = e^{2u}(\dd x^2 + \dd y^2)$. Its curvature is
$$
K = -e^{-2u}(u_{xx} + u_{yy}) = -\Delta u,
$$
where $\Delta$ is the Laplacian of $g$ itself. In dimension 2, $\Ric = K g$, so the flow says $2u_t\, g = -2Kg$, that is
$$
u_t = \Delta u.
$$ {#eq-ch-conformal-heat}
The logarithm of the scale of the metric obeys the heat equation. The equation is nonlinear, since $\Delta = e^{-2u}(\partial_x^2 + \partial_y^2)$ depends on the solution.

In higher dimensions the same thing happens in well-chosen coordinates. In *harmonic coordinates*, where each coordinate function satisfies $\Delta x^i = 0$,
$$
-2R_{ij} = \Delta(g_{ij}) + (\text{terms with at most first derivatives of } g),
$$ {#eq-ch-harmonic}
where $\Delta$ acts on each component $g_{ij}$ as on a function. So in such coordinates Ricci flow reads "$\partial_t g_{ij} = \Delta g_{ij}$ plus lower order".

::: warning
[[eq-ch-harmonic]] is the intuition and not a proof that solutions exist. Harmonic coordinates at one time do not stay harmonic. In fixed coordinates the equation is only weakly parabolic: any change of coordinates turns a solution into another solution, so there are directions in which nothing is smoothed. Hamilton first dealt with this by a hard inverse function theorem. DeTurck then found a short way, which adds a term that moves the coordinates along with the flow, solves the resulting parabolic equation, and undoes the motion at the end [@deturck-1983].
:::

## Four exact solutions {#s-ch-exact}

On a homogeneous space the flow can only change the scale, and the partial differential equation becomes one line of algebra.

::::: card {#t-ch-exact kind="theorem" title="On the four model spaces the flow moves $r^2$ at constant speed"}
:::: statement
Under Ricci flow each of these spaces keeps its shape, and its scale $r(t)$ with $r(0) = r_0$ is
$$
\begin{aligned}
\text{round } S^3: &\quad r^2 = r_0^2 - 4t, \\
S^2 \times \RR: &\quad r^2 = r_0^2 - 2t, \\
\text{flat } \RR^3: &\quad \text{the metric does not change}, \\
\text{hyperbolic } H^3: &\quad r^2 = r_0^2 + 4t.
\end{aligned}
$$ {#eq-ch-exact}
The sphere vanishes at $t = r_0^2/4$, and the cylinder at $t = r_0^2/2$.
::::
:::: plain
A round three-sphere shrinks on a schedule and is gone at a known time. A tube with a round cross-section also closes up, but takes twice as long for the same radius. Flat space does not move, and hyperbolic space expands forever.
::::
:::: why
These are the models for everything that follows. The shrinking sphere is how a component of the manifold disappears. The shrinking cylinder is how a neck pinches, and it is the only place where the proof cuts. The hyperbolic solution shows that the lower bound proved below cannot be improved.
::::
:::: idea
The Ricci tensor does not feel scale, by [[eq-ch-scaling]]. So the right side of the flow equation is a constant tensor, and the metric changes at a constant rate. The metric is proportional to $r^2$, so $r^2$ is linear in $t$.
::::
:::: proof
*Round $S^3$.* Let $\bar g$ be the metric of the unit three-sphere, so $\Ric(\bar g) = 2\bar g$. Try $g(t) = r(t)^2\,\bar g$. The left side of [[eq-ch-ricci-flow]] is
$$
\partial_t g = \frac{\dd (r^2)}{\dd t}\,\bar g.
$$
By [[eq-ch-scaling]] the right side is
$$
-2\Ric(r^2 \bar g) = -2\Ric(\bar g) = -4\bar g.
$$
So the equation holds exactly when $\frac{\dd (r^2)}{\dd t} = -4$, which integrates to $r^2 = r_0^2 - 4t$.

*Cylinder.* Let $\bar g_{S^2}$ be the metric of the unit two-sphere, and try $g(t) = r(t)^2\,\bar g_{S^2} + \dd x^2$. The Ricci tensor of a product is the sum of those of the factors. The line contributes $0$. The unit two-sphere has $K = 1$, so it contributes $\Ric(\bar g_{S^2}) = \bar g_{S^2}$. The equation becomes
$$
\frac{\dd (r^2)}{\dd t}\,\bar g_{S^2} = -2\,\bar g_{S^2},
$$
so $r^2 = r_0^2 - 2t$, and the length of the cylinder does not change.

*Flat space.* $\Ric = 0$, so $\partial_t g = 0$.

*Hyperbolic space.* Let $\bar g$ have constant sectional curvature $-1$, so $\Ric(\bar g) = -2\bar g$. With $g = r^2\bar g$, the same computation as for $S^3$ gives $\frac{\dd (r^2)}{\dd t} = +4$, so $r^2 = r_0^2 + 4t$.

By the uniqueness in [[t-ch-existence]], a closed manifold that starts with one of these metrics follows the solution given here. The same formulas hold on every quotient, such as $P^3$ or a closed hyperbolic manifold, because the computation is local.
::::
:::: example
Take $r_0 = 1$ and $t = 0.15$. The sphere has $r^2 = 0.4$ and $R = 6/0.4 = 15$, up from $6$. The cylinder has $r^2 = 0.7$ and $R = 2/0.7 = 2.86$, up from $2$. The hyperbolic metric has $r^2 = 1.6$ and $R = -3.75$, up from $-6$. In all three cases $R$ increased. In general $R$ can fall at some points, but its minimum over $M$ never decreases, as [[eq-ch-scalar]] below will show.
::::
:::: used
- The sharpness of [[t-ch-rmin]].
- The round limit in [[t-hp-positive-ricci]] and the neck in [[s-hp-neckpinch]].
- The models for canonical neighborhoods and for surgery in Part III.
::::
:::::

The sphere closes faster than the cylinder because it is curved in every plane, while the cylinder is curved in one of three. The Ricci curvature in a direction tangent to the two-sphere factor is $2/r^2$ on $S^3$ and $1/r^2$ on $S^2 \times \RR$.

:::: figure {#f-ch-clock viz="pc3-round-clock" height="460"}
On each model space $r^2$ is a straight line in time, so positive curvature runs on a countdown.

```vizspec
Purpose: show the flow on the spaces where it is one line of algebra.
Scene: four shapes in a row, the round S^3 (drawn as a sphere), the cylinder S^2 x R (drawn as a tube), flat space (a grid), and hyperbolic space (a disk with a tiling). Each is tinted by scalar curvature R, red negative, blue zero, teal positive, with the value of R printed under it. Below, r^2 (0 to 6) against t (0 to 2) with one straight line for each shape and a moving marker. The initial outline of each shape stays as a thin muted ghost.
Controls: a time player from t = 0 to 2. An initial radius slider r_0 from 0.5 to 2.
Motion: the sphere vanishes at r_0^2/4 and the cylinder at r_0^2/2. The grid stays, and the scale of the disk grows. The curvature tint rises as the radius falls. Reduced motion: t = 0.15 with r_0 = 1.
Reader takeaway: positive curvature runs on a countdown, and rounder means sooner.
Data: r^2 = r_0^2 - 4t, r_0^2 - 2t, constant, and r_0^2 + 4t. Scalar curvatures 6/r^2, 2/r^2, 0, and -6/r^2. At t = 0.15 and r_0 = 1 the values of R are 15, 2.86, 0, and -3.75.
```
::::

## Curvature feeds itself {#s-ch-reaction}

On a general manifold there is no formula for $g(t)$. We can still ask how the curvature evolves.

:::: proposition {#t-ch-scalar title="Scalar curvature obeys a heat equation with a nonnegative source" source="hamilton-1982"}
Under Ricci flow in any dimension,
$$
\partial_t R = \Delta R + 2\abs{\Ric}^2.
$$ {#eq-ch-scalar}
::::

::: proof
If a metric changes at the rate $\partial_t g = h$, its scalar curvature changes at the rate
$$
\partial_t R = -\Delta(\tr h) + \nabla^i\nabla^j h_{ij} - \langle h, \Ric\rangle.
$$
This is a standard variation formula, obtained by differentiating the coordinate expression for $R$ [@chow-knopf, Chapter 3]. Put $h = -2\Ric$. The first term becomes $2\Delta R$, and the last becomes $2\abs{\Ric}^2$. For the middle term use the contracted Bianchi identity $\nabla^i R_{ij} = \tfrac12\nabla_j R$, which gives
$$
\nabla^i\nabla^j(-2R_{ij}) = -\nabla^j\nabla_j R = -\Delta R.
$$
The sum is $\Delta R + 2\abs{\Ric}^2$.
:::

Test it on the round sphere. Here $R = 6/r^2$ with $r^2 = r_0^2 - 4t$, so $\partial_t R = 24/r^4$. The sphere is homogeneous, so $\Delta R = 0$. The three eigenvalues of $\Ric$ are $2/r^2$, so $2\abs{\Ric}^2 = 2 \cdot 3 \cdot 4/r^4 = 24/r^4$. The two sides agree.

The two terms on the right pull in different directions. The Laplacian spreads curvature out, as heat spreads. The source $2\abs{\Ric}^2$ is never negative and grows with the square of the curvature. An equation like $y' = y^2$ reaches infinity in finite time, and so can this one. The heat comparison therefore has a limit: heat only spreads, while curvature also ignites. All the difficulties of the next five chapters come from that term. So does the next theorem, which is good news.

## The lower bound {#s-ch-maximum}

To turn [[eq-ch-scalar]] into an estimate we use the maximum principle. At a point where a function is smallest, its Laplacian is at least $0$. So the minimum of $R$ is pushed only by the source, and it can be compared with an ordinary differential equation.

:::: lemma {#t-ch-max-principle title="The minimum of a heat-type equation stays above the matching ordinary differential equation"}
Let $M$ be closed, let $g(t)$ be a smooth family of metrics for $0 \le t \le t_1$, and let $R(x, t)$ be a smooth function with $\partial_t R \ge \Delta R + F(R)$, where $F$ is continuously differentiable. Let $\varphi$ solve $\varphi' = F(\varphi)$ on $[0, t_1]$ with $\varphi(0) \le \min_M R(\cdot, 0)$. Then $R(x, t) \ge \varphi(t)$ for all $x \in M$ and $0 \le t \le t_1$.
::::

::: proof
Let $w = R - \varphi$, so $w \ge 0$ at $t = 0$. The values of $R$ and $\varphi$ stay in a bounded interval, on which $F$ has a Lipschitz constant $L > 0$. Hence
$$
\partial_t w \ge \Delta w + F(R) - F(\varphi) \ge \Delta w - L\abs{w}.
$$
Fix $\eta > 0$ and let $w_\eta = w + \eta e^{2Lt}$. We claim $w_\eta > 0$ everywhere. It is positive at $t = 0$. If the claim fails, there is a first time $t > 0$ at which $w_\eta(x, t) = 0$ for some $x$. At that point $w = -\eta e^{2Lt}$. The function $w_\eta(\cdot, t)$ has its minimum at $x$, so $\Delta w \ge 0$ there. Since $w_\eta$ was positive before, $\partial_t w_\eta \le 0$ there. But
$$
\partial_t w_\eta \ge -L\abs{w} + 2L\eta e^{2Lt} = L\eta e^{2Lt} > 0,
$$
a contradiction. So $w > -\eta e^{2Lt}$ for every $\eta > 0$, and $w \ge 0$.
:::

::::: card {#t-ch-rmin kind="theorem" title="On any closed 3-manifold the scalar curvature is at least $-\tfrac32(t + c_0)^{-1}$" source="hamilton-1999"}
:::: statement
Let $g(t)$, $0 \le t < T$, be a Ricci flow on a closed 3-manifold, and let $\Rmin(t) = \min_M R(\cdot, t)$. Choose $c_0 > 0$ with $\Rmin(0) \ge -\frac{3}{2c_0}$. Then for all $t \in [0, T)$
$$
\Rmin(t) \ge -\frac32 \cdot \frac{1}{t + c_0}.
$$ {#eq-ch-rmin}
If $\Rmin(0) = a > 0$, then moreover $\Rmin(t) \ge \dfrac{a}{1 - \frac23 a t}$, so $T \le \dfrac{3}{2a}$.
::::
:::: plain
However negative the curvature is at the start, at time $t$ the scalar curvature is above $-3/(2t)$ at every point. If it is positive everywhere at the start, the space cannot last longer than a time that we can compute in advance.
::::
:::: why
In Part III a positive area $A(t)$ is shown to satisfy $A'(t) \le -2\pi - \tfrac12\Rmin(t) A(t)$. Negative $\Rmin$ could keep that area alive. The bound proved here says that $\Rmin$ rises toward zero at the rate $1/t$, which is just fast enough for the constant $-2\pi$ to win. Without it the flow might never end.
::::
:::: idea
The source in [[eq-ch-scalar]] is at least $\tfrac23 R^2$, because three numbers with a given sum have the smallest sum of squares when they are equal. So the minimum of $R$ rises at least as fast as the solution of $\varphi' = \tfrac23\varphi^2$, which can be written down.
::::
:::: proof
*Step 1, Cauchy-Schwarz.* At a point, let $\lambda_1, \lambda_2, \lambda_3$ be the eigenvalues of $\Ric$ with respect to $g$. Then $R = \lambda_1 + \lambda_2 + \lambda_3$ and $\abs{\Ric}^2 = \lambda_1^2 + \lambda_2^2 + \lambda_3^2$. The Cauchy-Schwarz inequality for $(\lambda_1, \lambda_2, \lambda_3)$ and $(1, 1, 1)$ gives
$$
R^2 = (\lambda_1 \cdot 1 + \lambda_2 \cdot 1 + \lambda_3 \cdot 1)^2 \le 3\,(\lambda_1^2 + \lambda_2^2 + \lambda_3^2) = 3\abs{\Ric}^2,
$$
so $\abs{\Ric}^2 \ge \tfrac13 R^2$, with equality when all three eigenvalues are equal.

*Step 2, a scalar inequality.* Insert this in [[eq-ch-scalar]]:
$$
\partial_t R \ge \Delta R + \tfrac23 R^2.
$$ {#eq-ch-scalar-ineq}

*Step 3, the ordinary differential equation.* Let $\varphi(t) = -\frac32 (t + c_0)^{-1}$. Then
$$
\varphi'(t) = \frac32 \cdot \frac{1}{(t + c_0)^2}, \qquad \tfrac23\,\varphi(t)^2 = \frac23 \cdot \frac94 \cdot \frac{1}{(t + c_0)^2} = \frac32 \cdot \frac{1}{(t + c_0)^2}.
$$
So $\varphi' = \tfrac23\varphi^2$, and $\varphi(0) = -\frac{3}{2c_0} \le \Rmin(0)$ by the choice of $c_0$.

*Step 4, comparison.* Apply [[t-ch-max-principle]] with $F(y) = \tfrac23 y^2$ on every interval $[0, t_1]$ with $t_1 < T$. It gives $R(x, t) \ge \varphi(t)$, which is [[eq-ch-rmin]].

*Positive start.* If $\Rmin(0) = a > 0$, use instead the solution with $\varphi(0) = a$. From $(1/\varphi)' = -\varphi'/\varphi^2 = -\tfrac23$ we get $1/\varphi = 1/a - \tfrac23 t$, which is the stated formula. It tends to infinity as $t \to \frac{3}{2a}$, and $R$ is finite for $t < T$, so $T \le \frac{3}{2a}$.
::::
:::: example
Both bounds are attained. For the round $S^3$ with $r_0 = 1$ we have $a = 6$, so $T \le \frac{3}{12} = \frac14$, which is the exact lifetime. For a closed hyperbolic manifold with $r_0 = 1$ we have $\Rmin(0) = -6$, so $c_0 = \frac14$. The bound is $-\frac32(t + \frac14)^{-1} = -\frac{6}{1 + 4t}$, which is the exact curvature $-6/r^2$. These are the cases where all eigenvalues of $\Ric$ are equal, so Cauchy-Schwarz loses nothing.
::::
:::: used
- The volume bound [[t-ch-volume]] below.
- The finite extinction argument of Part III, where $c_0$ enters the final inequality.
::::
:::::

A larger $c_0$ gives a weaker bound that is also true, so there is no harm in choosing it generously. If $\Rmin(0) \ge 0$, compare with the constant solution $\varphi = 0$ instead. The result is $\Rmin(t) \ge 0$ for as long as the flow exists, so nonnegative scalar curvature is preserved.

A first application controls volume.

:::: corollary {#t-ch-volume title="Volume grows at most like $t^{3/2}$"}
Under Ricci flow on a closed 3-manifold,
$$
\frac{\dd}{\dd t}\Vol(M, g(t)) = -\int_M R\,\dd V, \qquad \Vol(M, g(t)) \le \Vol(M, g(0))\Bigl(\frac{t + c_0}{c_0}\Bigr)^{3/2}.
$$
::::

::: proof
Since $\dd V = \sqrt{\det g_{ij}}\,\dd x$, we have $\partial_t \log\sqrt{\det g_{ij}} = \tfrac12\tr(\partial_t g) = -R$, which gives the first formula. By [[eq-ch-rmin]] the derivative of $\log\Vol$ is at most $\frac32(t + c_0)^{-1}$. Integrate from $0$ to $t$.
:::

A finite volume at every finite time is what makes surgery a finite process: each cut removes a definite amount, so only finitely many cuts fit in a bounded time. The hyperbolic solution attains this bound too, since $r^3 = (1 + 4t)^{3/2}$ when $r_0 = 1$.

::: recap
- Curvature is the deficit in the circumference of a small circle ([[eq-ch-circle]]). On a closed surface its total is $2\pi\chi$ ([[t-ch-gauss-bonnet]]).
- $\Ric$ averages sectional curvature, and in dimension 3 it determines all of it. The round $S^3$ has $\Ric = 2g/r^2$ and $R = 6/r^2$.
- Ricci flow is $\partial_t g = -2\Ric$. It behaves like a heat equation for the metric, and it exists until curvature blows up ([[t-ch-existence]]).
- Exact solutions: $r^2 = r_0^2 - 4t$ on $S^3$, $r_0^2 - 2t$ on $S^2 \times \RR$, constant on $\RR^3$, and $r_0^2 + 4t$ on $H^3$ ([[t-ch-exact]]).
- $\partial_t R = \Delta R + 2\abs{\Ric}^2$ and the maximum principle give $\Rmin(t) \ge -\tfrac32(t + c_0)^{-1}$ ([[t-ch-rmin]]). This bound powers the extinction argument.

The next chapter follows Hamilton as he turns this equation into a program for 3-manifolds, up to the obstacle that stopped it.
:::
