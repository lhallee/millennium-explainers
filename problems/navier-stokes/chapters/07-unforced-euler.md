---
id: unforced-euler
title: Euler without a force
part: 2
summary: State the unforced Euler singularity theorem, say what it does not claim, and follow the cascade of wave packets that drives it.
needs: [vorticity-and-stretching]
---

::: plain
Remove friction from a fluid and leave it alone. A theorem from 2026 says that a smooth, well-confined motion of such a fluid can still break down in finite time, with no force. The construction hides a tiny ripple inside a flow, lets the flow stretch the ripple until it is steeper than the flow itself, and then hides a tinier ripple inside that one. This is a result about fluids with no friction at all. It is not one of the Millennium Prize statements, and it is not used in either of the two results about fluids with friction.
:::

[[vorticity-and-stretching]] showed that stretching can amplify rotation and gave the test that an unforced Euler singularity must pass. This chapter describes a construction that passes it. We include it because it answers the frictionless version of our question with no force, and because it shows in a clean setting how a flow can feed ever smaller copies of itself.

## What is claimed and what is not {#euler-claim}

::: warning {title="Not a Clay statement, and not a step toward one here"}
The Clay problem concerns $\nu>0$, and the unforced Euler equation has $\nu=0$. The theorem below proves none of the four alternatives of [[clays-four-alternatives]]. It is also not used in the proof of either Navier-Stokes result on this page, the forced one or the unforced one. It says nothing about what happens to its flow when a small viscosity is added.
:::

::::: card {#t-euler-blowup kind="theorem" title="A smooth, compactly supported, unforced Euler flow that breaks down in finite time" source="openai-euler-2026"}
:::: statement
There is a divergence-free field $u_0\in C_c^\infty(\RR^3)$ whose smooth solution $u$ of the unforced Euler equation has a finite maximal time $0<T_*<\infty$, with
$$
\limsup_{t\uparrow T_*}\norm{\nabla u(t)}_{L^\infty}=\infty,\qquad
\int_0^{T_*}\norm{\curl u(t)}_{L^\infty}\,\dd t=\infty .
$$ {#eq-euler-blowup}
This is Theorem 1.1 of [@openai-euler-2026].
::::
:::: plain
Start a frictionless fluid with a perfectly smooth motion that is confined to a bounded region. Do nothing to it. After a finite time its velocity changes infinitely sharply from one point to the next.
::::
:::: why
Earlier unforced results needed something extra, either a starting velocity that is not fully smooth or a wall. Here the data are smooth, the fluid fills all of space, and there is no force.
::::
:::: idea
Build a sequence of exact smooth unforced flows. Each one adds to the last a very fine wave packet that starts almost invisible and is amplified by the flow around it. The starting data converge, while the gradients at later and later times grow without bound.
::::
:::: sketch {source="openai-euler-2026"}
The proof builds odd exact solutions $U_j$ and times $t_j\uparrow T_\infty<\infty$ with
$$
\abs{\nabla U_j(0,t_j)}\to\infty,\qquad \sum_j\norm{U_j(\cdot,0)-U_{j-1}(\cdot,0)}_{H^m}<\infty\quad\text{for every }m.
$$ {#eq-euler-scheme}

1. **Correct the wave.** A high-frequency packet solves the equation only approximately. Corrections in powers of the inverse frequency reduce the error (Section 3, Lemma 3.2).
2. **Make it exact.** A stability argument replaces the approximate flow by an exact unforced one (Proposition 3.1 and Lemma 3.3).
3. **Amplify and hand over.** The parent flow amplifies the packet until the packet has a steeper gradient, and near the center the packet has the shape needed to act as the next parent (Proposition 4.1).
4. **Iterate.** The frequencies are chosen to grow so fast that the initial sizes are summable in every $H^m$, while the time steps are summable too (Section 5).
5. **Pass to the limit.** The data converge to a smooth $u_0$. If its solution stayed smooth past $T_\infty$, stability in $H^3$ would make $U_j$ converge to it with bounded gradients, against [[eq-euler-scheme]]. So $T_*\le T_\infty$, and the continuation criteria, including [[t-vort-bkm]], give [[eq-euler-blowup]] (Section 6).
::::
:::: lean {decl="Euler.exists_compact_smooth_euler_singularity" file="Euler/Solution.lean"}
The Lean theorem states more than the display above. The datum is nonzero, smooth, and compactly supported, and $0<T_*\le1$. The solution has bounded energy, and a solution on $[0,T]$ in the class with all Sobolev norms exists exactly when $T<T_*$. The $C^1$ norm and the vorticity integral are finite before $T_*$ and infinite in the limit, and no global smooth solution exists. The repository [@openai-lean] lists the axioms `propext`, `Classical.choice`, and `Quot.sound` and reports no `sorry` in its solution libraries. That assessment is by its authors, and we have not rebuilt it.
::::
:::: used
No later chapter depends on this theorem. It is the companion result for $\nu=0$.
::::
:::::

Two earlier lines of work give the context. Elgindi constructed an unforced Euler singularity on $\RR^3$ from data whose velocity gradient is only Hölder continuous, with a small exponent [@elgindi-2021]. Chen and Hou treated smooth data for the unforced equation in a domain with a boundary, where the wall takes part in the mechanism [@chen-hou-2022]. With a force, Euler singularities were built by layered constructions that have features in common with the one here [@cordoba-martinez-zoroa-2023].

## Small in velocity, large in gradient {#euler-packet}

A wave packet is a rapid oscillation inside a smooth envelope. Take
$$
w(x)=\frac{1}{k}\,v\,\chi(x)\sin(k\,m\cdot x),\qquad v\cdot m=0,
$$ {#eq-euler-wave}
with a large frequency $k$. Its size is about $\abs{v}/k$, and its gradient is about $\abs{v}\abs{m}$ for every $k$. A packet can therefore be negligible as a velocity and important as a gradient.

Place the packet at the center of a smooth unforced flow $U$ with $U(0,t)=0$. Near the origin $U(x,t)\approx M(t)x$ with $M=\nabla U(0,t)$ in the sense $M_{ij}=\partial_jU_i$. We ask how $m$ and $v$ evolve.

::: steps
1. The phase is carried by the flow, $\partial_t(m\cdot x)+(Mx)\cdot m=0$. This gives
$$
\dot m=-M^Tm .
$$ {#eq-euler-phase}
2. The amplitude feels the term $(w\cdot\nabla)U$, which contributes $-Mv$, and a pressure gradient, which at high frequency points along $m$. So $\dot v=-Mv+c\,m$ for some scalar $c$.
3. The flow must stay divergence-free, so $v\cdot m=0$ for all time. Differentiate this relation and solve for $c$:
$$
\dot v=-Mv+2\,\frac{m\cdot Mv}{\abs{m}^2}\,m .
$$ {#eq-euler-amplitude}
4. The packet acts on itself through $(w\cdot\nabla)w$. Its leading part contains the factor $v\cdot m$, which is zero. So these linear equations stay accurate even when the gradient of the packet is large.
:::

The last step is the reason why the method can work. The system [[eq-euler-phase]], [[eq-euler-amplitude]] is also the basis of the theory of short-wave instabilities in unforced fluids [@lifschitz-hameiri-1991; @friedlander-vishik-1991].

::: example
Let $M=\operatorname{diag}(-1,-b,1+b)$, with $m(0)=e_1$ and $v(0)=e_2$. Then $m\cdot Mv=0$, and the solution is $\abs{m}=e^t$ and $\abs{v}=e^{bt}$. The gradient of the packet grows as
$$
\abs{m}\abs{v}=e^{(1+b)t}.
$$
The vorticity of the packet points along $m\times v$, which is the direction $e_3$, and $M$ stretches that direction at the rate $1+b$. So this is vortex stretching once more. For $b=-1$ the flow is two-dimensional and nothing grows. With $b=1$, $k=1000$, and $t=3$ the velocity of the packet is about $e^3/1000\approx0.020$, and its gradient is about $e^6\approx403$.
:::

::: figure {#f-euler-packet viz="ns-packet-amplifier" height="480"}
An unforced background strain can make a wave huge as a gradient while it stays tiny as a velocity.

```vizspec
Purpose: show a wave packet amplified by a background strain, with velocity and gradient told apart.
Scene: left, a cube at the origin with teal sheets perpendicular to m, spaced in proportion to 1/|m|, and
  arrows along v inside the sheets. Background M = diag(-1, -b, 1+b), m(0) = e1, v(0) = e2, evolved by
  m' = -M^T m and v' = -M v + 2 (m.Mv) m / |m|^2, which gives |m| = exp(t) and |v| = exp(b t).
  Right, a log plot against t of |m|, |v|, and the product |m||v|.
Controls: slider b in [-1, 1] with a snap at -1 labeled "2D". Player for t in [0, 3]. Choice of
  k = 10, 100, 1000. Readout of |v|/k (velocity) beside |v||m| (gradient).
Motion: the sheets crowd together and the arrows lengthen for b > 0. At b = -1 the product stays at 1.
Reader takeaway: a wave can be tiny as a velocity and huge as a gradient.
Data: closed form, the exact leading-order equations for this background.
Still: b = 1, t = 1, k = 100. Phone: plot below the cube.
```
:::

## The pressure obstacle {#euler-pressure}

Growth of one packet is not enough. The packet must serve as the background for the next one, and there the pressure can interfere. Let $F$ be the deformation matrix at the center. Differentiating the particle equation $\ddot X=-\nabla p(X)$ in the starting point gives
$$
\ddot F=-HF,\qquad H=\nabla^2p(0,t).
$$ {#eq-euler-hessian}
If $H$ has a large positive eigenvalue, nearby particles are pulled back like masses on stiff springs. They oscillate, and the steady stretching is lost. The construction needs an upper bound $H\le K_+I$ with $K_+$ under control. A large negative part of $H$ does no harm, because it pushes particles apart.

A packet with a symmetric wave would change $H$ by large amounts of both signs. The remedy is to choose the shape of the wave. Replace the sine by a profile $f_\delta$ whose slope is large and positive at the center and nowhere very negative:
$$
f'_\delta(0)=\delta^{-1},\qquad f'_\delta\ge-C .
$$ {#eq-euler-shape}
For a packet with amplitude factor $\alpha$ and envelope $\chi_1$, the leading change of the pressure Hessian is
$$
\Delta H=-2\alpha\,\chi_1\,(m\cdot Mv)\,\frac{m\otimes m}{\abs{m}^2}\,f'_\delta .
$$ {#eq-euler-hessian-change}
The construction arranges $m\cdot Mv>0$. Then the large part of $\Delta H$, where $f'_\delta\approx\delta^{-1}$, is negative and harmless, and the positive part is at most a constant times $\alpha(m\cdot Mv)$. In the example above $m\cdot Mv=0$, so this effect is absent there. The actual packets are tilted slightly to obtain the favorable sign.

::: idea
The gradient of the packet at the center is $\alpha\delta^{-1}\,v\otimes m$. Small $\delta$ makes it steep without making the harmful part of the pressure large. One parameter controls steepness and another controls the obstacle.
:::

## Handing over to the next generation {#euler-handover}

At the time $t_j$ the new packet is, near the center, itself a smooth flow with a gradient much larger than that of its parent. The numbers $\alpha$ and $\delta$ are tuned so that $\alpha\delta^{-1}\abs{v}\abs{m}$ equals the strength that the next step requires. Seen in units of its own length and time, the packet presents the same kind of background as the parent did, and the next, much finer packet is placed at its center. The symmetry $u(-x)=-u(x)$ keeps the center at rest in every generation.

::: symbols
| Symbol | What it is | Kind | Where it lives |
|---|---|---|---|
| $U_j$ | exact unforced flow after $j$ generations | vector field | $\RR^3\times[0,t_j]$ |
| $M(t)$ | velocity gradient of the current parent at the center | matrix with trace zero | $\RR^{3\times3}$ |
| $m$ | wave direction of the packet | vector | $\RR^3$ |
| $v$ | amplitude of the packet | vector with $v\cdot m=0$ | $\RR^3$ |
| $k$ | frequency of the packet | large number | $(0,\infty)$ |
| $T_\infty$ | limit of the hand-over times $t_j$ | time | $(0,\infty)$ |
:::

Each generation is steeper, so it works faster, and the time steps have a finite sum. This gives a finite $T_\infty$.

The remaining question is whether all the packets, which must be present from the start, add up to a smooth datum. At time zero the packet of generation $j$ has frequency $k_j$, and its $H^m$ norm is about $k_j^m$ times its amplitude. The amplitude at time zero can be taken much smaller than any power of $1/k_j$, since the parent will amplify it. The sum therefore converges for every $m$.

::: example
A toy version of the cost is $c_j(m)=k_j^m\,e^{-\sqrt{k_j}}$ with $k_j=4^j$. For $m=2$ the values for $j=0,1,2,3,4$ are about $0.37$, $2.17$, $4.69$, $1.37$, and $0.0074$. The cost first rises and then collapses. A larger $m$ delays the collapse and does not prevent it, so every Sobolev norm of the sum is finite.
:::

::: figure {#f-euler-generations viz="ns-parent-child" height="500"}
In this cartoon of the unforced cascade each child is tiny at the start in every norm and ends steeper than its parent.

```vizspec
Purpose: show how steepness can grow without bound while the starting data stay smooth.
Scene: left, a zoom ladder of nested boxes. Box j sits at the center of box j-1 and carries stripes at its own
  angle. Below, a time line with ticks t_j = 1 - 2^(-j). Right, two rows of bars on log axes: the gradient 2^j
  reached at time t_j, and the initial cost c_j(m) = k_j^m exp(-sqrt(k_j)) with k_j = 4^j.
Controls: step buttons for j = 0..7. Slider m in {0, ..., 6}, the number of derivatives.
Motion: each step zooms into the center box, moves the mark on the time line, and adds one bar to each row.
  Raising m lifts the early cost bars, and the late ones still collapse.
Reader takeaway: children start small in every norm, and each ends steeper than its parent.
Data: toy numbers, a cartoon of the scheme. The true frequencies grow much faster.
Still: j = 3, m = 2. Phone: boxes above, one row of bars at a time.
```
:::

## Why the unforced limit must break {#euler-limit}

It is worth seeing why the limit argument is short. The flows $U_j$ are smooth for as long as they are needed, and no single one of them is singular. Suppose that the limiting datum $u_0$ had a smooth unforced solution $u$ on $[0,T_\infty]$. The difference $y=\norm{U_j-u}_{H^3}$ obeys an inequality of the form
$$
\dot y\le C_uy+Cy^2,
$$ {#eq-euler-stability}
where $C_u$ depends on norms of the smooth flow $u$. Since $y(0)\to0$, the difference tends to zero uniformly on $[0,T_\infty]$. The $H^3$ norm controls the gradient, so $\nabla U_j(0,t_j)$ would stay bounded. The construction makes it unbounded. Hence $u$ does not stay smooth up to $T_\infty$, and $T_*\le T_\infty$.

The argument does not describe the singular flow at the time $T_*$. It gives no rate and no limiting profile, unlike the frame of [[self-similar-blow-up]].

::: recap
- [[t-euler-blowup]] gives a smooth, compactly supported, divergence-free datum whose unforced Euler flow breaks down at a finite time.
- It concerns $\nu=0$. It is not a Clay Millennium statement, and neither Navier-Stokes proof on this page uses it, whether forced or unforced.
- A packet of frequency $k$ has velocity $\abs{v}/k$ and gradient $\abs{v}\abs{m}$. The background amplifies it by [[eq-euler-phase]] and [[eq-euler-amplitude]].
- A one-sided wave shape keeps the harmful part of the pressure bounded, so each packet can become the parent of the next.
- The initial packets are summable in every $H^m$, and the gradients at the times $t_j$ are unbounded. By stability the unforced limit has to break.
- The next part returns to $\nu>0$ and to the forced construction for the Navier-Stokes equations.
:::
