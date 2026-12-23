---
id: vorticity-and-stretching
title: Vorticity and stretching
part: 1
summary: Derive the vorticity equation, see why three dimensions can amplify rotation and two cannot, and use the Beale-Kato-Majda criterion.
needs: [the-equations]
---

::: plain
Vorticity measures how fast a small speck of fluid is spinning, and about which axis. In three dimensions a flow can pull a spinning tube of fluid longer and thinner, and the tube then spins faster, as a skater does when the arms come in. In two dimensions there is no direction to pull along, so this cannot happen. If a smooth, unforced flow without friction ever breaks down, the spin must have grown so violently that its total over time is infinite.
:::

The forced and the unforced singular Navier-Stokes flows on this page and the unforced singular Euler flow of [[unforced-euler]] are all flows whose vorticity goes to infinity. This chapter isolates the one term of the equation that can make vorticity grow. It also supplies the test that any claimed singularity of the unforced Euler equation must pass.

## Curl as local spin {#vort-curl}

Near a point, a velocity field is its value there plus a linear part, $u(x+\xi)\approx u(x)+\nabla u(x)\,\xi$, where $(\nabla u)_{ij}=\partial_ju_i$. Split the matrix into its symmetric and antisymmetric parts:
$$
\nabla u=D+A,\qquad D=\tfrac12(\nabla u+\nabla u^{T}),\qquad A=\tfrac12(\nabla u-\nabla u^{T}).
$$ {#eq-vort-split}
The antisymmetric part is a rotation. A short computation with the entries gives
$$
A\,\xi=\tfrac12\,\omega\times\xi,\qquad
\omega=\curl u=(\partial_2u_3-\partial_3u_2,\;\partial_3u_1-\partial_1u_3,\;\partial_1u_2-\partial_2u_1).
$$ {#eq-vort-curl}
So a small speck of fluid turns with angular velocity $\tfrac12\omega$ while the symmetric part $D$, the rate of strain, stretches it along some axes and squeezes it along others. Since $\operatorname{tr}D=\Div u=0$, stretching in one direction must be paid for by squeezing in another.

::: definition {#d-vort-vorticity title="Vorticity"}
The vorticity of a velocity field $u$ is the vector field $\omega=\curl u$. Its direction is the local axis of rotation, and its length is twice the local rate of rotation. It is not a measure of whether particles travel in circles: the shear $u=(x_2,0,0)$ has straight trajectories and $\omega=(0,0,-1)$, while the flow $u=r^{-1}e_\theta$ moves in circles and has $\omega=0$ away from the axis.
:::

On $\RR^3$ a divergence-free field that decays can be recovered from its vorticity, since $\curl\omega=-\Delta u$. The inverse of the Laplacian is an integral over all of space, so this recovery, the Biot-Savart law, is nonlocal in the same way as the pressure.

## The vorticity equation {#vort-equation}

Pressure is a gradient, and the curl of a gradient is zero. Taking the curl of the momentum equation [[eq-momentum]] therefore removes the pressure at once.

::: steps
1. Rewrite the nonlinear term so that a gradient splits off:
$$
(u\cdot\nabla)u=\omega\times u+\nabla\tfrac12\abs{u}^2 .
$$
2. Take the curl. The gradient disappears, and the standard identity for the curl of a cross product gives
$$
\curl(\omega\times u)=(u\cdot\nabla)\omega-(\omega\cdot\nabla)u+\omega\,\Div u-u\,\Div\omega .
$$
3. Both divergences are zero, the first by [[eq-incompressible]] and the second because every curl is divergence-free. The curl commutes with $\partial_t$ and $\Delta$, so
$$
\partial_t\omega+(u\cdot\nabla)\omega=(\omega\cdot\nabla)u+\nu\Delta\omega+\curl f .
$$ {#eq-vort-evolution}
:::

Read from left to right, [[eq-vort-evolution]] says that vorticity is carried along by the flow, changed by the term $(\omega\cdot\nabla)u$, smoothed by viscosity, and fed by the curl of the force. In an unforced flow the last term is absent.

The new term is the vortex stretching term. In matrix form it is $(\nabla u)\,\omega$, and since $A\omega=\tfrac12\omega\times\omega=0$, only the strain contributes:
$$
(\omega\cdot\nabla)u=D\,\omega .
$$ {#eq-vort-stretching}
When $\omega$ points along an axis that $D$ stretches, it grows. When it points along an axis that $D$ squeezes, it shrinks. The size of $\omega$ changes at the rate $\omega\cdot D\omega/\abs{\omega}$ along a particle path, apart from viscosity and force.

Without viscosity and force the equation can be solved along trajectories. Let $X(t,a)$ be the particle path from $a$, and let $F=\nabla_aX$ be the deformation matrix, which obeys $\partial_tF=(\nabla u)F$. Then $F\omega_0$ satisfies the same linear equation as $\omega$ with the same initial value, so
$$
\omega(X(t,a),t)=F(t,a)\,\omega_0(a).
$$ {#eq-vort-cauchy}
This is Cauchy's formula. Vorticity is stretched exactly as a short piece of dyed thread placed along it would be.

## Why two dimensions are different {#vort-two-d}

A two-dimensional flow is a three-dimensional flow with $u=(u_1,u_2,0)$ that does not depend on $x_3$. Its vorticity is vertical, $\omega=(0,0,\omega_3)$, so
$$
(\omega\cdot\nabla)u=\omega_3\,\partial_3u=0 .
$$ {#eq-vort-2d}
The stretching term is gone. For an unforced flow, [[eq-vort-evolution]] becomes $\partial_t\omega_3+(u\cdot\nabla)\omega_3=\nu\Delta\omega_3$, an equation that carries and smooths but never creates. By the maximum principle $\norm{\omega_3(t)}_{L^\infty}\le\norm{\omega_3(0)}_{L^\infty}$ for all time. The two-dimensional problem was solved on the strength of this fact, and [[energy-and-enstrophy]] returns to it. In three dimensions no such bound is available.

## The strained tube, an exact example {#vort-tube}

One exact solution shows stretching, squeezing, and viscosity together. Put a vertical vortex tube into a background flow that pulls along $z$ and pushes in from the sides with strain rate $a\ge0$:
$$
u=\bigl(-\tfrac a2x,\;-\tfrac a2y,\;az\bigr)+u_\theta(r,t)\,e_\theta .
$$ {#eq-vort-strain}
The swirl $u_\theta$ is chosen to have the vorticity
$$
\omega_z(r,t)=\frac{\Gamma}{\pi\delta(t)^2}\,e^{-r^2/\delta(t)^2},
$$ {#eq-vort-burgers}
where $\delta$ is the radius of the tube and $\Gamma$ is its circulation, the integral of $\omega_z$ over a horizontal plane. This is the family of the Burgers vortex [@burgers-1948].

::: proposition {#t-vort-burgers title="A strained vortex tube thins, and viscosity stops it at a fixed radius"}
The field above solves the unforced vorticity equation exactly when
$$
\frac{\dd}{\dd t}\delta^2=4\nu-a\delta^2 .
$$ {#eq-vort-radius}
For $a>0$ this gives $\delta^2(t)=\frac{4\nu}{a}+\bigl(\delta(0)^2-\frac{4\nu}{a}\bigr)e^{-at}$.
:::

::: proof
For this flow [[eq-vort-evolution]] has only a vertical component, and it reads
$$
\partial_t\omega_z-\tfrac a2r\,\partial_r\omega_z=a\,\omega_z+\nu\bigl(\partial_r^2+\tfrac1r\partial_r\bigr)\omega_z .
$$
Write $g=\delta^2$ and divide every term by $\omega_z$. The left side becomes $-\frac{g'}g+\frac{r^2g'}{g^2}+\frac{ar^2}{g}$ and the right side becomes $a+\nu\bigl(\frac{4r^2}{g^2}-\frac4g\bigr)$. The terms without $r$ agree when $-g'/g=a-4\nu/g$, that is, when $g'=4\nu-ag$. The terms with $r^2$ agree when $g'+ag=4\nu$, which is the same condition. Solving this linear equation gives the formula.
:::

The three regimes are the point of the example.

- **No viscosity.** With $\nu=0$ the radius shrinks as $\delta^2=\delta(0)^2e^{-at}$ and the peak vorticity $\Gamma/(\pi\delta^2)$ grows as $e^{at}$. The circulation stays fixed while the area goes to zero.
- **Viscosity.** With $\nu>0$ the tube settles at $\delta^2=4\nu/a$, with peak vorticity $a\Gamma/(4\pi\nu)$. Stretching and smoothing are in balance.
- **No strain.** With $a=0$ the tube only spreads, $\delta^2=\delta(0)^2+4\nu t$. This is the two-dimensional case.

::: example
Take $\Gamma=\pi$, $\delta(0)=1$, $a=1$, and $\nu=0.03$. The peak starts at $1$. At $t=1.5$ the radius satisfies $\delta^2=0.12+0.88\,e^{-1.5}\approx0.316$, so the peak is about $3.16$. Without viscosity it would be $e^{1.5}\approx4.48$. As $t\to\infty$ the peak tends to $1/0.12\approx8.33$ and goes no higher.
:::

::: figure {#f-vort-stretching viz="ns-vortex-stretching" height="480"}
Stretching makes a vortex tube thinner and faster until viscosity balances it, and in two dimensions there is nothing to stretch along.

```vizspec
Purpose: show the one mechanism that 3D has and 2D lacks.
Scene: a vertical vortex tube in the strain (-a x/2, -a y/2, a z). Vorticity
  omega_z(r,t) = Gamma/(pi delta^2) exp(-r^2/delta^2) with d(delta^2)/dt = 4 nu - a delta^2, so
  delta^2(t) = 4nu/a + (delta(0)^2 - 4nu/a) exp(-a t), and delta^2 = delta(0)^2 + 4 nu t when a = 0.
  Left stage: the 3D tube of radius delta with twelve helical teal filaments, and a pale blue material slab
  pulled along z by the factor exp(a t). Camera azimuth 35 degrees, elevation 20 degrees, drag to orbit.
  Right panel: peak vorticity Gamma/(pi delta^2) against t on a log axis, with the inviscid law exp(a t)
  dashed red and the steady value a Gamma/(4 pi nu) dotted violet.
Controls: slider strain a in [0,3]. Slider nu in [0,0.2]. Toggle "2D", which sets a = 0 and flattens the
  scene to a disk. Player for t in [0,3], with delta(0) = 1 and Gamma = pi.
Motion: the tube thins and lengthens, and the filaments turn faster as Gamma/delta^2 grows. With nu > 0 the
  tube settles at delta^2 = 4 nu/a. In 2D it only spreads.
Reader takeaway: stretching makes a vortex thinner and faster, and in 2D there is nothing to stretch along.
Data: closed form, an exact solution.
Still: t = 1.5, a = 1, nu = 0.03, with the initial tube as an outline. Phone: a narrower stage with the plot still at its right.
```
:::

::: warning {title="Stretching is not yet unforced breakdown"}
The tube shows that vorticity can grow, and it does not show a finite-time singularity of an unforced flow. Even without viscosity its growth is exponential, which is finite at every time. Its strain is also imposed from infinity, so the total flow has infinite energy. A real flow must produce its own strain, and for an unforced singularity the strain has to grow together with the vorticity that it stretches.
:::

A model equation shows what would be needed. The strain $D$ has the dimensions of $\omega$ and is computed from it. If the two were of the same size and stayed aligned, the peak $\Omega$ would obey something like $\dot\Omega=\Omega^2$, with solution $\Omega(t)=\Omega_0/(1-\Omega_0t)$ and a singularity at $t=1/\Omega_0$. This is a model and not a theorem. Whether alignment can be sustained is exactly the difficulty, and control of the direction of vorticity is known to prevent singularities of unforced Navier-Stokes flows [@constantin-fefferman-1993].

## The clock that must run forever {#vort-criterion}

We now turn the picture into a test. The next theorem says that for the unforced Euler equation one number controls everything: the time integral of the largest vorticity.

::::: card {#t-vort-bkm kind="theorem" title="A smooth unforced Euler flow can end only if its peak vorticity has infinite time integral" source="beale-kato-majda-1984"}
:::: statement
Let $u_0\in C_c^\infty(\RR^3)$ be divergence-free, and let $u$ be the smooth finite-energy solution of the unforced Euler equation with this datum, on its maximal interval $[0,T_*)$. If $T_*<\infty$, then
$$
\int_0^{T_*}\norm{\omega(t)}_{L^\infty}\,\dd t=\infty .
$$ {#eq-vort-bkm}
Equivalently, if the integral up to a finite time $T$ is finite, then the solution continues smoothly past $T$.
::::
:::: plain
Imagine a clock whose hand moves at the speed of the fastest spin anywhere in the fluid. If an unforced flow is going to break, this clock must turn infinitely many times before the last moment. As long as it shows a finite number, the flow is still smooth and goes on.
::::
:::: why
An unforced singularity could hide in any derivative of any order. The criterion says that it cannot hide from the vorticity. It rules out slow growth and tells a constructor what must be achieved, so the unforced Euler singularity of [[unforced-euler]] is stated together with this integral.
::::
:::: idea
High derivatives of $u$ grow at a rate set by the largest velocity gradient. The gradient is almost controlled by the vorticity: the bound fails only by a logarithm of the high derivatives. A quantity that grows at a rate proportional to its own size times a logarithm grows like a double exponential, which is large and finite.
::::
:::: sketch {source="beale-kato-majda-1984"}
Work in the Sobolev space $H^3$, whose norm bounds $\nabla u$ and controls whether a solution continues.

1. An energy estimate for derivatives of order up to three gives
$$
\frac{\dd}{\dd t}\norm{u}_{H^3}\le C\norm{\nabla u}_{L^\infty}\norm{u}_{H^3}.
$$
2. Write $\nabla u$ as a singular integral of $\omega$ by the Biot-Savart law. Near the singular point use the smoothness of $\omega$, at middle distances integrate $\abs{z}^{-3}$ to get a logarithm, and far away use the energy. The result is
$$
\norm{\nabla u}_{L^\infty}\le C\bigl[1+\norm{u_0}_{L^2}+\norm{\omega}_{L^\infty}\log(e+\norm{u}_{H^3})\bigr].
$$ {#eq-vort-log}
3. Put $Y(t)=\log(e+\norm{u(t)}_{H^3})$. Steps 1 and 2 combine to
$$
Y'\le C(1+\norm{u_0}_{L^2})+C\norm{\omega}_{L^\infty}Y .
$$
4. If $\int_0^{T}\norm{\omega}_{L^\infty}\dd t<\infty$, Gronwall's inequality bounds $Y$ on $[0,T)$. Then $\norm{u}_{H^3}$ is bounded, and the local existence theorem restarts the flow just before $T$ and carries it past $T$.

The same argument with these constants is written out in [@openai-euler-2026, §6.3].
::::
:::: example
Suppose the peak vorticity were exactly $\tau^{-\gamma}$ with $\tau=1-t$. For $\gamma=\tfrac12$ the integral up to $t=1$ is $2$, so the theorem says that no unforced singularity occurs at $t=1$. For $\gamma=1$ the integral up to time $t$ is $-\log\tau$, which is $6$ when $\tau=e^{-6}\approx0.0025$ and grows without bound. The rate $1/\tau$ is the slowest pure power that an unforced singularity allows.
::::
:::: used
The conclusion [[eq-vort-bkm]] is one of the two assertions of the unforced Euler theorem [[t-euler-blowup]]. In [[scaling-and-supercriticality]] the same integral turns out to be exactly invariant under zooming.
::::
:::::

The theorem was stated for Euler, and we keep it there. The first step also works with viscosity, since the viscous term has a favorable sign in the energy estimate, and a smooth decaying force adds bounded terms. For Navier-Stokes flows more is known: if a forced or unforced solution has a finite blow-up time, the velocity itself becomes unbounded [@clay-navier-stokes, pp. 2-3]. The forced and the unforced Navier-Stokes singularities described in the later parts of this page both have vorticity that grows at least as fast as $\tau^{-1}$.

::: figure {#f-vort-bkm viz="ns-bkm-clock" height="460"}
A smooth unforced Euler solution can end only if this clock runs forever before the last moment.

```vizspec
Purpose: make the Beale-Kato-Majda criterion a quantity that the reader watches fill up.
Scene: top, the curve ||omega||_inf = tau^(-gamma) with tau = 1 - t on 0 <= t < 1, with the area up to t
  filled in teal. Bottom, a round dial whose hand shows I(t) = integral_0^t (1-t')^(-gamma) dt'.
  For gamma != 1, I = (1 - tau^(1-gamma))/(1-gamma). For gamma = 1, I = -log tau.
  When gamma < 1 the dial has a gold stop at 1/(1-gamma). When gamma >= 1 there is no stop, and the hand laps
  while a red counter shows full turns.
Controls: slider gamma in [0.5, 1.3] with snap marks at 1 and 1.01. Player on the logarithmic clock,
  s = -log tau in [0, 12].
Motion: the hand slows and stops for gamma < 1, turns at a steady speed for gamma = 1, and speeds up for
  gamma > 1.
Reader takeaway: a smooth solution can end only if this clock runs forever before the last moment.
Data: closed form. The mark at 1 is the rate of the unforced Navier-Stokes route. The mark above 1 is 1 + h,
  this page's reading of the forced route from a swirl speed tau^(-1/2-h) over a radius tau^(1/2). The true h
  is below 1/100.
Still: gamma = 1, s = 6. Phone: the dial sits right of a shorter curve.
```
:::

::: recap
- Vorticity $\omega=\curl u$ is twice the local rate of rotation. Its equation [[eq-vort-evolution]] has no pressure in it.
- The stretching term $(\omega\cdot\nabla)u=D\omega$ amplifies vorticity that points along a stretched axis. It is absent in two dimensions.
- In the exact strained tube, stretching wins without viscosity and is stopped at $\delta^2=4\nu/a$ with it. This is growth and not a singularity.
- By [[t-vort-bkm]], a smooth unforced Euler flow can end at $T_*$ only if $\int_0^{T_*}\norm{\omega}_{L^\infty}\dd t=\infty$.
- Next, [[energy-and-enstrophy]] asks what the conserved and dissipated quantities can say about vorticity in total.
:::
