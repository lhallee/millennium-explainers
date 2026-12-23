---
id: scaling-and-supercriticality
title: Why energy is not enough
part: 2
summary: Use the zoom symmetry of the equations to sort every norm as subcritical, critical, or supercritical, and see why the energy bound weakens at small scales.
needs: [energy-and-enstrophy]
---

::: plain
Take a film of a fluid, shrink the picture, and play it faster by the right amount. The result is again a film of a fluid obeying the same law. Small fast swirls are therefore just as legal as large slow ones. The small copy carries less energy than the original, so a limit on energy becomes a weaker and weaker limit as one zooms in. That is the reason why energy alone has not settled the problem.
:::

[[energy-and-enstrophy]] left a gap of one power between what the energy bound gives and what a proof of smoothness would need. This chapter shows that the gap is forced by a symmetry and does not come from a poor estimate. The same symmetry tells us which quantities must become infinite in an unforced blow-up, and it prepares the zoom lens of [[self-similar-blow-up]].

## The zoom symmetry {#scale-symmetry}

Let $\mu>0$ and define
$$
u_\mu(x,t)=\mu\,u(\mu x,\mu^2t),\qquad p_\mu(x,t)=\mu^2p(\mu x,\mu^2t),\qquad f_\mu(x,t)=\mu^3f(\mu x,\mu^2t).
$$ {#eq-scale-zoom}
For $\mu>1$ the copy is smaller by the factor $\mu$, faster by the factor $\mu$, and over sooner by the factor $\mu^2$.

::: steps
1. A time derivative brings out $\mu^2$, so $\partial_tu_\mu=\mu^3(\partial_tu)(\mu x,\mu^2t)$.
2. The nonlinear term has two factors of $u$ and one derivative, so it also carries $\mu\cdot\mu\cdot\mu=\mu^3$.
3. The Laplacian gives $\mu\cdot\mu^2=\mu^3$, and the pressure gradient gives $\mu^2\cdot\mu=\mu^3$.
4. Every term is multiplied by the same $\mu^3$. So $u_\mu$ solves the Navier-Stokes equations with the same viscosity and the force $f_\mu$. An unforced flow stays unforced.
:::

The viscosity fixes the exponents. With $\nu=0$ space and time may be scaled independently, so the Euler equation has a larger family of zooms.

## Three kinds of quantity {#scale-kinds}

::: definition {#d-scale-critical title="Subcritical, critical, supercritical"}
Suppose that a nonnegative quantity satisfies $Q(u_\mu)=\mu^\sigma Q(u)$ for every $\mu>0$. It is **subcritical** if $\sigma>0$, **critical** if $\sigma=0$, and **supercritical** if $\sigma<0$.
:::

A bound on a subcritical quantity becomes stronger under zooming. If $Q(u)\le M$ and a structure of unit size with $Q=1$ is shrunk by $\mu$, the copy has $Q=\mu^\sigma$, which exceeds $M$ when $\mu$ is large. So the bound forbids very fine structures. A bound on a supercritical quantity does the opposite, since fine copies cost almost nothing.

::::: card {#t-scale-table kind="proposition" title="How the standard norms change under zooming"}
:::: statement
Let $u$ be a field on $\RR^d$, and let $u_\mu$ be the zoomed copy at corresponding times. Then
$$
\norm{u_\mu}_{L^p}=\mu^{1-d/p}\norm{u}_{L^p},\qquad
\norm{u_\mu}_{\Hdot^s}=\mu^{s+1-d/2}\norm{u}_{\Hdot^s}.
$$ {#eq-scale-norms}
In three dimensions the energy is multiplied by $\mu^{-1}$, the enstrophy by $\mu$, and the total dissipation $\iint\abs{\nabla u}^2\dd x\,\dd t$ by $\mu^{-1}$. The norms $L^3$ and $\Hdot^{1/2}$ and the integral $\int\norm{\omega}_{L^\infty}\dd t$ are unchanged.
::::
:::: plain
Zooming in makes speeds larger and volumes smaller. For each way of measuring a flow one of the two wins, or they balance. For energy the loss of volume wins.
::::
:::: why
The two quantities controlled by [[t-en-energy]] are both supercritical in three dimensions. No quantity that is known to stay bounded for every unforced flow is critical or subcritical.
::::
:::: idea
Change variables in each integral and count powers.
::::
:::: proof {collapsed}
For $L^p$, put $z=\mu x$:
$$
\int\abs{\mu u(\mu x)}^p\,\dd x=\mu^{p-d}\int\abs{u(z)}^p\,\dd z ,
$$
and take the root of order $p$. For $\Hdot^s$, the Fourier transform of $\mu u(\mu\,\cdot)$ is $\mu^{1-d}\hat u(\xi/\mu)$. With $\eta=\xi/\mu$,
$$
\int\abs{\xi}^{2s}\mu^{2-2d}\abs{\hat u(\xi/\mu)}^2\,\dd\xi=\mu^{2s+2-d}\int\abs{\eta}^{2s}\abs{\hat u(\eta)}^2\,\dd\eta .
$$
The energy is half the square of the $L^2$ norm, so its exponent is $2-d$, which is $-1$ for $d=3$. The enstrophy is half the square of the $\Hdot^1$ norm, with exponent $4-d=1$. The dissipation gains a further $\mu^{-2}$ from $\dd t$. Setting the exponents in [[eq-scale-norms]] to zero for $d=3$ gives $p=3$ and $s=\frac12$. Finally $\omega_\mu=\mu^2\omega(\mu x,\mu^2t)$, and the factor $\mu^2$ cancels against $\dd t$.
::::
:::: example
Take $\mu=4$ in three dimensions. The copy has speeds four times larger in a region with $\frac1{64}$ of the volume, so its energy is $\frac{16}{64}=\frac14$ of the original. Its enstrophy is four times larger. One can place the copy, then a copy of the copy, and so on forever, with total energy $1+\frac14+\frac1{16}+\cdots=\frac43$.
::::
:::: used
The invariance of $\int\norm{\omega}_{L^\infty}\dd t$ is what [[t-vort-bkm]] would lead one to expect of a sharp criterion for an unforced Euler flow. The critical norm $L^3$ returns in [[t-scale-l3]] and in [[self-similar-blow-up]].
::::
:::::

Here is the short list for three dimensions, with $\sigma$ as in the definition.

| Quantity | $\sigma$ | Kind |
|---|---:|---|
| Energy | $-1$ | supercritical |
| Total dissipation | $-1$ | supercritical |
| $L^3$ norm | $0$ | critical |
| $\Hdot^{1/2}$ norm | $0$ | critical |
| Time integral of peak vorticity | $0$ | critical |
| Enstrophy | $1$ | subcritical |

Data that are small in a critical norm give unforced solutions that are smooth for all time [@fujita-kato-1964; @kato-1984]. That is consistent with the symmetry, since smallness in a critical norm is not affected by zooming.

## Changing the dimension or the friction {#scale-plane}

The balance shifts if friction is made stronger. Replace $-\nu\Delta$ by the fractional power $\nu(-\Delta)^a$, which damps frequency $k$ at a rate proportional to $\abs{k}^{2a}$. The zoom that keeps this equation is
$$
u_\mu(x,t)=\mu^{2a-1}u(\mu x,\mu^{2a}t),\qquad E(u_\mu)=\mu^{4a-2-d}E(u).
$$ {#eq-scale-fractional}
The energy is critical exactly on the line
$$
a=\frac{d+2}{4}.
$$ {#eq-scale-line}
For $d=2$ this is $a=1$, the ordinary Laplacian. For $d=3$ it is $a=\frac54$. On and above the line the energy bound controls fine scales, and smooth flows stay smooth, forced or unforced. In three dimensions this range $a\ge\frac54$ goes back to Lions [@lions-1969]. The Navier-Stokes equations in three dimensions sit at $a=1$, below the line.

::: figure {#f-scale-phase viz="ns-scaling-phase" height="500"}
Below the dotted line a shrunken copy of a vortex costs less energy than the original, so the energy bound does not stop fine structure.

```vizspec
Purpose: place 2D, 3D, and stronger friction in one picture and show what the energy bound can control.
Scene: a plane with dimension d in [1.5, 4.5] across and friction exponent a in [0.5, 1.75] up. Dotted violet
  line a = (d+2)/4. Blue wash above it (energy controls small scales). Red wash below it, with alpha growing
  with the distance from the line. Integer dimensions as hairlines. One draggable gold point (d, a).
  Inset: a unit vortex and its copy shrunk by mu, each with a disk whose area is its energy. The ratio of the
  areas is mu^(4a - 2 - d).
Controls: drag the point. Snap buttons (2, 1), (3, 1), (3, 5/4), and (3, 501/500). Slider mu in [1, 16].
Motion: as mu grows the disk of the copy shrinks below the line, keeps its size on the line, and grows above it.
Reader takeaway: in three dimensions with ordinary friction, fine structure is cheap in energy.
Data: closed form, exact exponents. The vortex drawing is schematic.
Still: (d, a) = (3, 1), mu = 4, energy ratio 1/4. Phone: a smaller plane with the inset still at its right.
```
:::

::: aside
The line is a statement about what the energy bound can do. It does not say that flows below the line break, forced or unforced. That needs a construction, forced or unforced.
:::

## What must become infinite {#scale-l3}

The energy stays bounded even at a singular time. The critical norm $L^3$ does not.

::::: card {#t-scale-l3 kind="theorem" title="At an unforced blow-up the critical L3 norm is unbounded" source="escauriaza-seregin-sverak-2003"}
:::: statement
Let $u$ be a Leray-Hopf solution of the unforced Navier-Stokes equations on $\RR^3\times(0,T)$ with
$$
\sup_{0<t<T}\norm{u(t)}_{L^3}<\infty .
$$ {#eq-scale-l3}
Then $u$ is smooth on $\RR^3\times(0,T]$. So if a smooth unforced solution of this class blows up at time $T$, then $\limsup_{t\uparrow T}\norm{u(t)}_{L^3}=\infty$.
::::
:::: plain
There is a way of measuring a flow that does not notice zooming. If that measurement stays finite, an unforced flow cannot break.
::::
:::: why
It is a sharp test for proposed unforced singularities. A profile that keeps its shape while it shrinks has a constant $L^3$ norm if that norm is finite, so the theorem rules it out at once.
::::
:::: idea
Zoom in at the supposed singular point. The bound survives the zoom because it is critical. The limit is a flow that has died out completely at the final time, and an equation of heat type cannot reach zero exactly unless it was zero before.
::::
:::: sketch {source="escauriaza-seregin-sverak-2003"}
1. Suppose that $(x_0,T)$ is singular. Apply [[eq-scale-zoom]] around this point with $\mu\to0$, which magnifies ever smaller neighborhoods. The bound [[eq-scale-l3]] gives compactness, and a subsequence converges to a limit solution.
2. For the unzoomed flow, $u(T)$ lies in $L^3$, so its $L^3$ norm on small balls around $x_0$ tends to zero. Hence the limit vanishes at its final time.
3. Far from the origin the limit is smooth and its vorticity satisfies $\abs{\partial_t\omega-\Delta\omega}\le C(\abs{\omega}+\abs{\nabla\omega})$. Backward uniqueness for this inequality gives $\omega=0$ there.
4. Unique continuation carries $\omega=0$ inward, and the limit is zero.
5. The local regularity criterion behind [[t-en-ckn]] then says that $(x_0,T)$ was regular, a contradiction.
::::
:::: used
[[self-similar-blow-up]] uses it to see how slowly the profile of an unforced singularity must decay.
::::
:::::

## Why the energy identity cannot be the whole proof {#scale-barrier}

One could hope that a cleverer use of the energy identity settles the unforced problem. The next theorem shows that some new ingredient is needed.

::::: card {#t-scale-tao kind="theorem" title="An averaged, unforced equation with the same energy identity blows up" source="tao-2016"}
:::: statement
Write the unforced Navier-Stokes equations with $\nu=1$ as $\partial_tu=\Delta u+B(u,u)$, where $B(u,u)=-\Leray(u\cdot\nabla)u$. There is an averaged version $\tilde B$ of $B$, built by averaging over rotations, dilations, and Fourier multipliers of order zero, with
$$
\langle\tilde B(u,u),u\rangle=0\quad\text{for all Schwartz divergence-free }u,
$$ {#eq-scale-tao}
and a Schwartz divergence-free datum for which the unforced equation $\partial_tu=\Delta u+\tilde B(u,u)$ has no global smooth solution.
::::
:::: plain
There is a close relative of the fluid equation that conserves energy in the same way and is no harder to estimate, and it breaks while unforced. So a proof that real unforced fluids never break has to use something that the relative does not share.
::::
:::: why
It rules out a whole family of proofs of (A) and (B). An argument that uses only the energy identity and standard size estimates for $B$ would apply to $\tilde B$ as well, and there the conclusion is false.
::::
:::: idea
Design the averaged nonlinearity so that it acts as a machine. It stores energy at one scale, waits, and then passes nearly all of it to a scale half as large in a shorter time.
::::
:::: sketch {source="tao-2016"}
1. Reduce the averaged equation to an infinite chain of ordinary differential equations, one small group of modes for each dyadic scale.
2. Couple the modes in each group so that they act as a delayed switch. The energy stays at one scale until the transfer to the next is ready, and then it moves abruptly.
3. The delay keeps the energy from spreading over many scales, where friction would win.
4. The transfer times form a convergent series, so the energy reaches arbitrarily fine scales in finite time.
5. Show that the chain is realized by an averaged operator that satisfies [[eq-scale-tao]].
::::
:::: used
It is a statement about a modified equation and proves none of Clay's four alternatives. It explains why the constructions on this page work with the structure of the true nonlinearity.
::::
:::::

::: recap
- The zoom [[eq-scale-zoom]] turns solutions into smaller and faster solutions, and it keeps unforced flows unforced.
- In three dimensions the energy and the total dissipation are supercritical. A copy smaller by $\mu$ costs only $1/\mu$ of the energy.
- $L^3$, $\Hdot^{1/2}$, and $\int\norm{\omega}_{L^\infty}\dd t$ are critical. At an unforced blow-up of a Navier-Stokes flow the $L^3$ norm is unbounded.
- Energy is critical on the line $a=(d+2)/4$. Two dimensions with ordinary friction lie on it, and three dimensions lie below it.
- Tao's averaged unforced equation shows that the energy identity alone cannot prove smoothness.
- Next, [[self-similar-blow-up]] follows an unforced singularity with a lens that zooms at exactly the rate of this symmetry.
:::
