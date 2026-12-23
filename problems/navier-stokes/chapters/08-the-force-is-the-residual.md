---
id: the-force-is-the-residual
title: Choose the flow, then find the force
part: 3
summary: Pick a vortex that collapses at time one, define the force as whatever the equation leaves over, and see exactly where that forced breakdown would need a rough force.
needs: [clays-four-alternatives, scaling-and-supercriticality]
---

::: plain
Pushing a fluid until it breaks sounds like a search for a clever push. The forced breakdown theorem turns the search around. It first draws the motion it wants, a vortex that shrinks and spins faster until time one. It then reads off the push that such a motion would need. Any motion can be drawn this way, so the whole difficulty moves to one question. Is the push smooth, even at the moment when the motion breaks?
:::

[[clays-four-alternatives]] showed that alternative (C) allows a smooth external force, and that one forced flow that breaks down is enough to prove it. This chapter begins route one, the forced construction released by OpenAI [@openai-ns-2026]. We state the theorem, turn the equation into a definition of the force, watch a naive choice fail, and then follow the collapsing vortex that the paper uses instead. The repair of its last defect is the subject of [[pulses-and-a-smooth-force]].

## The equation read backwards {#res-definition}

The momentum equation [[eq-momentum]] usually takes a force $f$ and asks for a flow. Read it from the other side. Take any smooth divergence-free field $u$ and any smooth pressure $p$, set $\nu=1$, and compute
$$
\Resid(u,p)=\partial_tu+(u\cdot\nabla)u-\Delta u+\nabla p .
$$ {#eq-res-definition}
This vector field is the *residual* of the pair. The pair solves the forced Navier-Stokes equations with force $f$ exactly when $f=\Resid(u,p)$. So every divergence-free motion solves the forced equations for some force, and that force is found by differentiation alone.

::: why
Clay's alternative (C) does not ask for a natural force. It asks for a smooth one with rapid decay, given in advance as a function of space and time. A force that was found from a flow is still such a function once it is written down. The flow does not feed back into it.
:::

The freedom is large, and the price is just as large. If $u$ becomes infinite at time one, the four terms of [[eq-res-definition]] all become infinite there. The force must stay smooth through that moment. Each infinity must therefore cancel against the others, in the value of the residual and in every one of its derivatives.

::::: card {#t-res-main kind="theorem" title="Forced breakdown on all of space" source="openai-ns-2026"}
:::: statement
Let $\nu>0$. There are a force $f\in C_c^\infty(\RR^3\times(0,\infty))$, a compact set $K\subset\RR^3$, and smooth fields $u,p$ on $\RR^3\times[0,1)$ that solve the forced Navier-Stokes equations with viscosity $\nu$, force $f$, and $u(\cdot,0)=0$. At every time their supports lie in $K$. Moreover
$$
\sup_{0\le t<1}\norm{u(t)}_{L^2}<\infty,\qquad \limsup_{t\uparrow1}\norm{u(t)}_{L^\infty}=\infty .
$$ {#eq-res-main}
Consequently no smooth solution on $\RR^3\times[0,\infty)$ has the same force, the same initial velocity, and uniformly bounded energy.
::::
:::: plain
A fluid at rest is pushed by a smooth force that acts only in a bounded region and for a bounded time. It never holds more than a fixed amount of energy, yet its speed becomes infinite at time one. All of the motion comes from the force.
::::
:::: why
This is alternative (C) of [[t-clay-four]] in a strong form, with zero initial velocity and a force of compact support. It says nothing about alternatives (A) and (B), which concern unforced flows.
::::
:::: idea
Design a collapsing vortex, call its residual the force, and change the vortex until the residual is smooth at time one.
::::
:::: sketch {source="openai-ns-2026" loc="Theorem 1.1, Sections 3 to 10"}
It is enough to treat $\nu=1$. If $(u,p,f)$ is a forced solution with viscosity one, then
$$
u_\nu=\sqrt\nu\,u\Bigl(\frac{x}{\sqrt\nu},t\Bigr),\qquad p_\nu=\nu\,p\Bigl(\frac{x}{\sqrt\nu},t\Bigr),\qquad f_\nu=\sqrt\nu\,f\Bigl(\frac{x}{\sqrt\nu},t\Bigr)
$$
is a forced solution with viscosity $\nu$ and the same singular time. For $\nu=1$ there are three stages. A local field near the singular point has unbounded speed and a residual that vanishes to every order, as in [[t-res-local]]. Cutoffs then make its support compact, and the residual extends to a smooth force. Last, an energy comparison shows that any global competitor with bounded energy would have to equal $u$ before time one. [[pulses-and-a-smooth-force]] covers the last two stages.
::::
:::: lean {decl="NavierStokes.Comparator.navier_stokes_breakdown_R3" file="NavierStokes/ComparatorSolution.lean"}
Lean proves that for every $\nu>0$ there are an initial velocity and a force with Clay's decay for which no global smooth forced solution of bounded energy exists. The formal statement is alternative (C) itself. It does not record that the initial velocity is zero or that the force has compact support.
::::
:::: used
[[t-pulse-periodic]] carries the forced breakdown to the torus. [[two-routes-and-the-record]] compares this theorem with the unforced claim of route two.
::::
:::::

## A first attempt, and a force that explodes {#res-naive}

Here is the simplest try, which is our own example and is not in the paper. Take a swirl around the vertical axis that does not depend on height. In cylindrical coordinates, with $\tau=1-t$ and $\xi=r/\sqrt\tau$, set
$$
u_\theta=\tau^{-\frac12-h}\,\xi e^{-\xi^2},\qquad u_r=u_z=0,\qquad h>0 .
$$ {#eq-res-naive}
The peak speed grows like $\tau^{-1/2-h}$ while the swirl shrinks like $\tau^{1/2}$. Its divergence is zero. We can compute the force that it needs.

::: steps
1. The transport term of a pure swirl points inward and equals $-u_\theta^2/r$. A pressure with $\partial_rp=u_\theta^2/r$ cancels it. The radial residual is zero.
2. Put $g(\xi)=\xi e^{-\xi^2}$. Since $\partial_t=-\partial_\tau$ and $\xi$ also depends on $\tau$,
$$
\partial_tu_\theta=\tau^{-\frac32-h}\bigl[(\tfrac12+h)g+\tfrac12\xi g'\bigr]=\tau^{-\frac32-h}\,g\,(1+h-\xi^2).
$$
3. The Laplacian of a swirl acts on $u_\theta$ as $\partial_r^2+\frac1r\partial_r-\frac1{r^2}$, which gives
$$
\Delta u_\theta\ \longrightarrow\ \tau^{-\frac32-h}\,g\,(4\xi^2-8).
$$
4. Subtract. The azimuthal residual is
$$
\Resid_\theta=\tau^{-\frac32-h}\,\xi e^{-\xi^2}\,(9+h-5\xi^2).
$$ {#eq-res-explodes}
:::

The force blows up faster than the velocity, by a full factor $\tau^{-1}$. Near the axis it must spin the fluid up against viscosity, and outside $\xi^2=(9+h)/5$ it must hold the fluid back. Such a force is not smooth at time one, so this forced flow proves nothing about alternative (C).

::: figure {#f-res-naive viz="ns-naive-force" height="480"}
This forced toy swirl collapses as designed, but the force that drives it grows faster than the swirl itself.

```vizspec
Purpose: show that a flow can be chosen freely and that the cost appears in the force.
Scene: two panels on one baseline. Left, a top view of the swirl on a dark round stage. Speed is a smooth blue
  field, and about 40 gold tracers follow the circles with short fading trails. Red arrows show the azimuthal
  residual at eight radii and two circles deep, tangent to the circles, with length on a log scale. A thin
  violet circle marks the radius xi^2 = (9 + h) / 5 where the arrows change direction. Right, a log plot against
  s = -log(tau) with a blue line for the peak speed and a red line for the peak of the residual. A moving
  dot sits on each line and the gap between the dots is shaded red.
Controls: player for s in [0, 8]. Slider h in [0, 0.2]. Toggle "force" to hide or show the red arrows.
Motion: the swirl shrinks and brightens, the tracers speed up, and the arrows lengthen. The view keeps physical
  scale, with an inset ring that magnifies the core once it is smaller than 12 pixels.
Reader takeaway: naming a singular flow is free, and a naive one needs a singular force.
Data: closed form. u_theta = tau^(-1/2-h) xi exp(-xi^2) and residual tau^(-3/2-h) xi exp(-xi^2) (9 + h - 5 xi^2).
Still: s = 2 and h = 0.01 with arrows shown. Phone: the plot moves below the stage and tracers drop to 20.
```
:::

The failure is instructive. In the core the time derivative, the diffusion, and a missing inflow should have balanced each other. A vortex that spins faster needs spin carried in from outside, as in the Burgers vortex of [[t-vort-burgers]]. So the flow needs a spiral toward the axis and an outlet along it.

## A vortex with two lengths {#res-core}

The paper's vortex shrinks in radius and in height at slightly different rates. Fix a small number $h$ with $0<h<\frac1{100}$. At time $\tau$ before the singularity the core has radius and height
$$
\lr\asymp\tau^{1/2},\qquad \lz\asymp\tau^{1/2-h}.
$$ {#eq-res-lengths}
Here $\asymp$ means equal up to constant factors. The height is larger by the factor $\tau^{-h}$, which grows without bound but very slowly. The core turns into a thinner and thinner needle as it shrinks.

To describe the whole region with one set of variables, the paper uses coordinates $q$, $\eta$, and $X$ defined by
$$
\tau=q(1-\eta^2),\qquad z=q^{\frac12-h}\eta,\qquad X=\frac{r^2}{2q}.
$$ {#eq-res-coordinates}
In Part III the letter $q$ always means this distance scale and never a pressure. It is comparable to $\tau+\abs{z}^{1/(1/2-h)}$, so it goes to zero only at the singular point. The leading flow has the form
$$
u_\theta=q^{-\frac12-h}E_{\mathrm{prof}}(X,\eta),\qquad u_z=q^{-\frac12-h}U(X,\eta),\qquad p=q^{-1-2h}\,\Pi(X,\eta),
$$ {#eq-res-profile}
with a radial velocity that follows from $\Div u=0$. The pressure balances the rotation, $\partial_rp=u_\theta^2/r$ to leading order.

::: symbols
| Symbol | What it is | Kind | Where it lives |
|---|---|---|---|
| $\tau$ | time left, $1-t$ | number | $(0,1]$ |
| $h$ | slenderness exponent | constant | $(0,\frac1{100})$ |
| $q$ | distance scale to the singular point | function of $(z,\tau)$ | $(0,\infty)$ |
| $X$ | squared radius in units of $q$, halved | variable | $[0,\infty)$ |
| $E_{\mathrm{prof}},U,\Pi$ | profiles of swirl, axial flow, and pressure | functions | of $(X,\eta)$ |
| $\Resid(u,p)$ | the residual | vector field | $\RR^3\times[0,1)$ |
:::

Fluid spirals inward and leaves along the axis. The inflow is slower than the swirl, $\abs{u_r}=O(\tau^{-1/2})$. That is enough, because it crosses the radius $\tau^{1/2}$ in a time of order $\tau$, which is all the time that is left. Viscous diffusion across the same radius also takes a time of order $\tau$. Transport and diffusion therefore stay in balance down to the singular time.

::: aside
The Reynolds number of the swirl is $\abs{u_\theta}\lr\asymp\tau^{-h}$ for $\nu=1$, so it grows slowly. The Reynolds number of the inflow stays bounded. Viscosity is never negligible in this forced flow, and it is part of the leading balance in the core.
:::

## What the collapse costs {#res-budget}

Any flow, forced or unforced, that blows up while its energy stays bounded has to pass through the gap described in [[scaling-and-supercriticality]]. The exponents show how this one does it.

::: steps
1. The volume of the core is about $\lr^2\lz\asymp\tau^{\frac32-h}$.
2. The speed is about $\tau^{-\frac12-h}$, so the core energy is
$$
\abs{u}^2\cdot\text{volume}\asymp\tau^{-1-2h}\,\tau^{\frac32-h}=\tau^{\frac12-3h}.
$$ {#eq-res-energy}
3. The gradient is about the speed divided by the radius, $\tau^{-1-h}$, so the rate of dissipation is
$$
\abs{\nabla u}^2\cdot\text{volume}\asymp\tau^{-2-2h}\,\tau^{\frac32-h}=\tau^{-\frac12-3h}.
$$ {#eq-res-dissipation}
:::

The core loses energy as it shrinks, provided that $\frac12-3h>0$. The total dissipation $\int_0^1\tau^{-\frac12-3h}\,\dd\tau$ is finite when $\frac12+3h<1$.

::: proposition {#t-res-threshold title="Our remark on the two budgets of the forced core"}
For the forced core with the exponents [[eq-res-energy]] and [[eq-res-dissipation]], the core energy tends to zero if and only if $h<\frac16$, and the total dissipation is finite if and only if $h<\frac16$.
:::

::: proof
The first condition is $\frac12-3h>0$ and the second is $-\frac12-3h>-1$. Both say $3h<\frac12$. The two exponents differ by exactly one, because the core lives for a time of order $\tau$ at each stage, so the energy it dissipates in that time is comparable to the energy it holds.
:::

The paper takes $h<\frac1{100}$, far inside this range. The smaller bound serves later steps of the proof and not the energy budget. The core vorticity is about $\tau^{-1-h}$, just above the rate $\tau^{-1}$ of a flow with the zoom symmetry. This is consistent with [[t-vort-bkm]], since $\int\tau^{-1-h}\,\dd\tau$ diverges.

::: figure {#f-res-core viz="ns-collapsing-core" height="500"}
In the forced construction the core shrinks in radius faster than in height, its speed grows without bound, and its energy still tends to zero.

```vizspec
Purpose: show the three regions of the forced vortex and its budget at once.
Scene: left two thirds, a softly lit 3D view of a cylinder of radius tau^(1/2) and height tau^(1/2-h). Gold
  streamlines spiral inward and leave upward and downward along the axis, with brightness set by speed. Around
  the core is a translucent annulus with fine teal stripes, and around that a pale blue sleeve for the heat
  exterior where fluid only turns. A faint grey outline keeps the size at s = 0 for comparison. A small scale bar
  is marked sqrt(tau). Right third, a ledger of five log-log lines against s = -log(tau) with moving dots,
  labeled speed, volume, energy, dissipation, and Reynolds.
Controls: player for s in [0, 10]. Switch "paper" (h = 0.01) or "exaggerated" (h slider in [0, 0.25]) with a
  violet mark at 1/6. Drag to orbit. Buttons "core", "annulus", and "exterior" isolate one region.
Motion: the camera zooms with the core, so the needle becomes more slender while the grey outline grows away.
  When h passes 1/6 the energy and dissipation lines turn red together.
Reader takeaway: infinite speed fits inside a finite energy budget because the volume shrinks faster.
Data: exponents in tau of -1/2-h, 3/2-h, 1/2-3h, -1/2-3h, and -h. Streamlines are a toy field with these
  scales, not the paper's profile.
Still: s = 3 with the outline of s = 0. Phone: the ledger keeps speed, volume, and energy only.
```
:::

## Three regions {#res-regions}

The profiles must be chosen so that the residual vanishes wherever possible. The forced flow splits into three regions, each with its own way of meeting the equation.

1. **The core.** This is the spiral with axial outflow. The profiles solve the leading momentum balance, so the largest terms of the residual cancel.
2. **The heat exterior.** Far from the axis the flow only turns, $u=K(r,\tau)\,e_\theta$, and $K$ solves the heat equation for a swirl,
$$
-\partial_\tau K=\partial_r^2K+\frac1r\partial_rK-\frac1{r^2}K .
$$ {#eq-res-heat}
   With the matching pressure its residual is exactly zero. At each fixed $r>0$ it has smooth limits as $\tau\downarrow0$.
3. **The annulus.** Between them lies a ring where the core profile is joined to the exterior. The two do not match on their own, and a residual is left there. It becomes unbounded as $t\uparrow1$.

The heat exterior matters for a second reason. Away from the singular point the flow, the pressure, and all their derivatives stay bounded up to time one. Trouble can only gather at one point in space and time.

## The leftover is the divergence of a stress {#res-stress}

The annulus is where the naive idea would stop. The leftover there is as large as $\tau^{-\frac32-h}$, so it cannot be given to the force. But it has a structure that can be used. Write its tangential parts as
$$
\Resid_\theta=-\Bigl(\partial_r+\frac2r\Bigr)T_{r\theta},\qquad
\Resid_z=-\Bigl(\partial_r+\frac1r\Bigr)T_{rz}.
$$ {#eq-res-stress}
The functions $T_{r\theta}$ and $T_{rz}$ are components of a *stress*, a flux of azimuthal and axial momentum through cylinders around the axis.

::: lemma {#t-res-moments title="When the stress stays in the annulus"}
Suppose that $\Resid_\theta$ and $\Resid_z$ are smooth and vanish for $r\le r_1$ and for $r\ge r_2$. Then [[eq-res-stress]] has a solution that vanishes for $r\le r_1$ and for $r\ge r_2$ if and only if
$$
\int_0^\infty r^2\,\Resid_\theta\,\dd r=0,\qquad \int_0^\infty r\,\Resid_z\,\dd r=0 .
$$ {#eq-res-moments}
:::

::: proof
Multiply the first equation by $r^2$ and the second by $r$. They become $r^2\Resid_\theta=-\partial_r(r^2T_{r\theta})$ and $r\Resid_z=-\partial_r(rT_{rz})$. A solution that vanishes near the axis must be
$$
T_{r\theta}=-\frac1{r^2}\int_0^rs^2\,\Resid_\theta\,\dd s,\qquad
T_{rz}=-\frac1r\int_0^rs\,\Resid_z\,\dd s .
$$
Both vanish for $r\le r_1$. For $r\ge r_2$ the integrals no longer change and equal the full integrals in [[eq-res-moments]]. So the stresses vanish there exactly when those integrals are zero.
:::

The two integrals are the angular momentum and the axial momentum that the leftover would supply. The paper arranges its profiles so that a list of five such radial moments vanishes, which includes these two. The leftover then only moves momentum around inside the annulus. It does not need to come from outside.

::: idea
A force that only moves momentum around can be replaced by something that the fluid does by itself. Small rapid waves carry momentum on average, as wind waves and turbulence do. If waves in the annulus carry exactly the flux $T$, the leftover disappears without any force.
:::

This is the plan for the next chapter. Its result near the singular point is the following local statement.

::::: card {#t-res-local kind="theorem" title="A local forced flow with a flat residual" source="openai-ns-2026"}
:::: statement
There are $0<h<\frac1{100}$, a scale $q_*>0$, radii $0<X_a<X_{\mathrm{ext}}$, and smooth fields $u,p$ on the region $0<q<q_*$ with $\tau>0$ such that $\Div u=0$ exactly and

1. on each set $q\ge c>0$ all derivatives of $u$ and $p$ stay bounded up to $\tau=0$,
2. on each bounded range of $X$, every derivative of the residual obeys $\abs{\partial_x^\alpha\partial_t^b\Resid(u,p)}\le Cq^N$ for every $N$, and the residual is zero for $X\ge X_{\mathrm{ext}}$,
3. for one fixed $X_{\mathrm{in}}>0$ and some $e_0>0$,
$$
u_\theta\bigl(\sqrt{2X_{\mathrm{in}}\tau},0,0,1-\tau\bigr)=\tau^{-\frac12-h}\bigl(e_0+O(\tau^{2h})\bigr).
$$ {#eq-res-growth}
::::
:::: plain
Near the singular point there is a flow whose speed becomes infinite and whose required force goes to zero faster than any power of the distance to that point.
::::
:::: why
A function that is smaller than every power of $q$, together with all its derivatives, can be continued by zero through the singular point and stay smooth. The infinite speed is in the flow, and none of it is in the force.
::::
:::: idea
Expand the vortex in powers of $q^{2h}$ to improve the core, then add waves in the annulus to cancel the stress, then correct the result again and again.
::::
:::: sketch {source="openai-ns-2026" loc="Theorem 3.1, Theorem 4.6, Proposition 5.5, Proposition 9.9"}
Theorem 4.6 builds the leading profiles in the three regions, with vanishing radial moments and with a stress that waves are able to carry. Proposition 5.5 adds corrections in powers $q^{2nh}$ and leaves a residual equal to a stress in the annulus plus a term that is already flat. Sections 6 to 9 add the waves and cancel what they leave behind, order by order. Writing the velocity as a curl plus a swirl keeps $\Div u=0$ exact at every step. The growth [[eq-res-growth]] is read at a point of the core that the waves never reach.
::::
:::: used
[[t-pulse-cycle]] describes the correction steps. [[pulse-cutoff]] turns this local forced flow into the global one of [[t-res-main]].
::::
:::::

The word *flat* will be used in this sense from now on. A field is flat when it and all its derivatives in space and time are $O(q^N)$ for every $N$.

::: recap
- The residual of a chosen flow is the force that drives it, so every divergence-free motion solves the forced equations for some force.
- Forced breakdown in the sense of alternative (C) needs that force to be smooth at the singular time, and a naive collapsing swirl fails this test.
- The route one vortex has radius $\tau^{1/2}$ and height $\tau^{1/2-h}$. Its speed is unbounded, its core energy tends to zero, and its total dissipation is finite.
- The leading residual vanishes in the core and in the heat exterior. What is left sits in an annulus and is the divergence of a stress with zero total momentum.
- The next chapter lets small waves carry that stress, which leaves a flat residual and so a smooth force.
:::
