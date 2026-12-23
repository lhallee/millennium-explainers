---
id: the-equations
title: The equations of a moving fluid
part: 1
summary: Read the Navier-Stokes equations term by term, and compute the pressure from the velocity by a projection.
needs: []
---

::: plain
A fluid is described by an arrow at every point that says how fast the fluid there is moving, and in which direction. The Navier-Stokes equations are Newton's law for those arrows: each small piece of fluid is carried along by the flow, slowed by friction with its neighbors, pushed by pressure, and possibly pushed by an outside force. Water hardly compresses, so the equations also demand that no piece of fluid changes its volume. Pressure is whatever push is needed, everywhere at once, to keep that promise.
:::

The Millennium problem is a question about these equations and nothing else, so every later chapter depends on reading them correctly. Two points matter most. Pressure is not an independent unknown, because it can be computed from the velocity at the same instant. And the outside force is optional, which splits the problem into a forced version and an unforced version with different answers to defend.

## Velocity as a field {#eq-velocity}

We describe the fluid by its velocity field $u(x,t)\in\RR^3$, the velocity of whatever fluid is at the point $x$ at time $t$. The point $x$ stays put while fluid passes through it. The space is either all of $\RR^3$ or the unit torus $\TT^3=\RR^3/\ZZ^3$, where a field is the same thing as a field on $\RR^3$ with period 1 in each coordinate.

The equations are, for a constant viscosity $\nu>0$ [@clay-navier-stokes, eqs. (1) to (3)],
$$
\partial_t u+(u\cdot\nabla)u=\nu\Delta u-\nabla p+f,
$$ {#eq-momentum}
$$
\Div u=0,
$$ {#eq-incompressible}
$$
u(x,0)=u_0(x).
$$ {#eq-initial}

::: symbols
| Symbol | What it is | Kind | Where it lives |
| --- | --- | --- | --- |
| $u$ | velocity | unknown vector field | $\RR^3\times[0,\infty)$ or $\TT^3\times[0,\infty)$ |
| $p$ | pressure | unknown scalar, fixed up to a function of $t$ | same |
| $u_0$ | initial velocity | given, with $\Div u_0=0$ | $\RR^3$ or $\TT^3$ |
| $f$ | external force per unit mass | given vector field, possibly zero | same as $u$ |
| $\nu$ | viscosity | positive constant | $(0,\infty)$ |
:::

Written in components, the first equation is three equations, one for each $i$:
$$
\partial_t u_i+\sum_{j=1}^3 u_j\,\partial_j u_i=\nu\Delta u_i-\partial_i p+f_i .
$$
With the constraint, there are four scalar equations for four scalar unknowns, $u_1$, $u_2$, $u_3$, and $p$. Setting $\nu=0$ gives the Euler equation, which [[unforced-euler]] studies.

::: warning {title="Forced and unforced are different problems"}
A flow is **unforced** when $f\equiv0$ and **forced** when $f\not\equiv0$. An unforced flow evolves from its initial velocity alone. A forced flow can be pushed by an outside agent whose push is chosen in advance as a function of space and time. A theorem about one kind need not say anything about the other, so on this page every statement about breakdown carries one of the two words.
:::

## Following a particle {#eq-material}

The left side of [[eq-momentum]] is an acceleration. To see this, let a particle of fluid start at $a$ and follow the flow, so that its position $X(t)$ satisfies
$$
\dot X(t)=u(X(t),t),\qquad X(0)=a .
$$ {#eq-trajectory}
Its acceleration is the time derivative of $u(X(t),t)$. Both slots depend on $t$, so the chain rule gives two contributions:
$$
\ddot X_i=\partial_t u_i(X,t)+\sum_{j}\dot X_j\,\partial_j u_i(X,t)
=\bigl(\partial_t u_i+(u\cdot\nabla)u_i\bigr)(X,t).
$$ {#eq-acceleration}
The combination $\partial_t+u\cdot\nabla$ is called the material derivative. Its first part records that the flow changes at a fixed place, and its second part records that the particle moves to a new place. With the density set to 1, [[eq-momentum]] says that acceleration equals force per unit mass, which is Newton's law.

The term $(u\cdot\nabla)u$ is the only nonlinear one: doubling $u$ multiplies it by four. It is the reason that the problem is hard.

::: example
**A flow with no nonlinearity.** On $\TT^3$ take $u=(g(x_2,t),0,0)$. Then $\Div u=\partial_1 g=0$, and $(u\cdot\nabla)u=g\,\partial_1u=0$. With $p=0$ and $f\equiv0$ the equations reduce to the heat equation $\partial_t g=\nu\,\partial_2^2g$. For $g(x_2,0)=\sin2\pi x_2$ the solution is
$$
g(x_2,t)=e^{-4\pi^2\nu t}\sin2\pi x_2,
$$
a shear flow that dies out and stays smooth for all time.

**A flow with nonlinearity and pressure.** Take the unforced flow
$$
u=e^{-8\pi^2\nu t}\bigl(\sin2\pi x_1\cos2\pi x_2,\;-\cos2\pi x_1\sin2\pi x_2,\;0\bigr).
$$
At $t=0$ the first component of $(u\cdot\nabla)u$ is
$$
2\pi\sin2\pi x_1\cos2\pi x_1\,(\cos^22\pi x_2+\sin^22\pi x_2)=\pi\sin4\pi x_1 .
$$
This is not zero, but it is a gradient, and the pressure $p=\tfrac14e^{-16\pi^2\nu t}(\cos4\pi x_1+\cos4\pi x_2)$ cancels it exactly. What remains is again the heat equation, and $\Delta u=-8\pi^2u$ gives the decay rate.
:::

## Viscosity is local averaging {#eq-viscosity}

The Laplacian compares a function with its average nearby. For a smooth $g$ on $\RR^3$, let $\bar g_r(x)$ be the mean of $g$ over the sphere of radius $r$ about $x$. Taylor expansion to second order kills the odd terms and leaves
$$
\bar g_r(x)-g(x)=\frac{r^2}{6}\,\Delta g(x)+O(r^4).
$$ {#eq-mean-value}
So $\nu\Delta u$ pulls the velocity at each point toward the velocity of its surroundings, which is how friction between neighboring layers acts. On a wave of frequency $k$ the effect is exact: $\Delta e^{2\pi ik\cdot x}=-4\pi^2\abs{k}^2e^{2\pi ik\cdot x}$, so friction alone damps the wave at the rate $4\pi^2\nu\abs{k}^2$. A wave ten times finer is damped one hundred times faster.

This is the good term of the equation. The question of the whole page is whether the nonlinear term can create fine structure faster than viscosity removes it.

## Pressure comes from incompressibility {#eq-pressure}

[[eq-incompressible]] says that the flow keeps volumes. There is no evolution equation for $p$, and we now find out what determines it instead.

::: steps
1. Take the divergence of [[eq-momentum]]. Because $\Div u=0$ at every time, two terms vanish:
$$
\Div\partial_tu=\partial_t\Div u=0,\qquad \Div\Delta u=\Delta\Div u=0 .
$$
2. Rewrite the nonlinear term with the product rule, using $\Div u=0$ again:
$$
\Div\bigl((u\cdot\nabla)u\bigr)=\sum_{i,j}\partial_i(u_j\partial_ju_i)=\sum_{i,j}\partial_i\partial_j(u_iu_j).
$$
3. Collect what is left. The pressure solves a Poisson equation whose right side is known once $u$ and $f$ are known:
$$
-\Delta p=\sum_{i,j}\partial_i\partial_j(u_iu_j)-\Div f .
$$ {#eq-poisson}
:::

No time derivative appears in [[eq-poisson]]. The pressure at time $t$ depends on the velocity at time $t$ and has no memory. It does depend on the velocity everywhere: on $\RR^3$, when the right side decays, the solution that vanishes at infinity is
$$
p(x,t)=\int_{\RR^3}\frac{1}{4\pi\abs{x-y}}\Bigl(\sum_{i,j}\partial_i\partial_j(u_iu_j)-\Div f\Bigr)(y,t)\,\dd y .
$$ {#eq-newton-potential}
A change of the flow near one point changes the pressure at every other point in the same instant. An equation with this feature is called nonlocal. In a real fluid the news travels at the speed of sound, and incompressibility is the limit in which that speed is infinite.

## The Leray projection {#eq-leray}

There is a cleaner way to say what pressure does. Collect everything in [[eq-momentum]] except the pressure into one field $a=\nu\Delta u-(u\cdot\nabla)u+f$. The equation becomes $\partial_tu=a-\nabla p$, where the left side has divergence zero. So the pressure splits $a$ into a divergence-free part, which moves the fluid, and a gradient, which is canceled. The next result says that such a splitting exists and is unique. We prove it on the torus, where Fourier series turn it into a statement about one vector at a time.

::::: card {#t-eq-leray kind="theorem" title="Every smooth field on the torus is a divergence-free field plus a gradient, in exactly one way" source="majda-bertozzi-2002"}
:::: statement
Let $a:\TT^3\to\RR^3$ be smooth. There are a unique smooth field $v:\TT^3\to\RR^3$ and a unique smooth function $\varphi:\TT^3\to\RR$ of mean zero with
$$
a=v+\nabla\varphi,\qquad \Div v=0 .
$$ {#eq-helmholtz}
The two parts are orthogonal, $\int_{\TT^3}v\cdot\nabla\varphi\,\dd x=0$. The map $\Leray a=v$ is linear, satisfies $\Leray^2=\Leray$ and $\norm{\Leray a}_{L^2}\le\norm{a}_{L^2}$, and acts on Fourier coefficients by
$$
\widehat{\Leray a}(k)=\hat a(k)-\frac{k\,(k\cdot\hat a(k))}{\abs{k}^2}\quad(k\ne0),\qquad \widehat{\Leray a}(0)=\hat a(0).
$$ {#eq-leray-symbol}
::::
:::: plain
Any pattern of arrows can be separated into a part that only stirs the fluid and a part that only squeezes or spreads it. Pressure removes the second part. What is left is the closest incompressible motion to the one that was asked for.
::::
:::: why
Applying $\Leray$ to the momentum equation removes the pressure altogether, so the Navier-Stokes system becomes one evolution equation for $u$. Without this step one could not speak of the velocity as evolving from its initial value.
::::
:::: idea
On a single wave $\hat a\,e^{2\pi ik\cdot x}$ the divergence is $2\pi i\,(k\cdot\hat a)\,e^{2\pi ik\cdot x}$. It vanishes exactly when the arrow $\hat a$ is perpendicular to the wave vector $k$. A gradient, on the other hand, has its arrow along $k$. So the splitting is the splitting of one vector into its parts across and along $k$.
::::
:::: proof {collapsed}
1. Expand $a(x)=\sum_{k\in\ZZ^3}\hat a(k)e^{2\pi ik\cdot x}$. Since $a$ is smooth, $\abs{\hat a(k)}\le C_N(1+\abs{k})^{-N}$ for every $N$. Conversely, a series whose coefficients decay in this way defines a smooth field.
2. **Existence.** For $k\ne0$ put
$$
\hat\varphi(k)=\frac{k\cdot\hat a(k)}{2\pi i\abs{k}^2},\qquad \hat\varphi(0)=0,
$$
and define $\hat v$ by [[eq-leray-symbol]]. Both decay faster than any power of $\abs{k}$, so $\varphi$ and $v$ are smooth. The coefficient of $\nabla\varphi$ at $k$ is $2\pi ik\,\hat\varphi(k)=k(k\cdot\hat a(k))/\abs{k}^2$, so $v+\nabla\varphi=a$. Also $k\cdot\hat v(k)=k\cdot\hat a(k)-k\cdot\hat a(k)=0$, so $\Div v=0$.
3. The fields are real. Since $a$ is real, $\hat a(-k)=\overline{\hat a(k)}$, and the formulas for $\hat\varphi$ and $\hat v$ inherit the same symmetry.
4. **Orthogonality.** Integrating by parts, $\int v\cdot\nabla\varphi=-\int(\Div v)\varphi=0$.
5. **Uniqueness.** If $v+\nabla\varphi=v'+\nabla\varphi'$, then $g=v-v'=\nabla(\varphi'-\varphi)$ is both divergence-free and a gradient. By step 4 it is orthogonal to itself, so $g=0$. Then $\varphi-\varphi'$ is constant, and mean zero makes the constant zero.
6. **Projection.** If $a$ is divergence-free then $a=a+\nabla0$ is its splitting, so $\Leray a=a$ and $\Leray^2=\Leray$. By orthogonality $\norm{a}_{L^2}^2=\norm{v}_{L^2}^2+\norm{\nabla\varphi}_{L^2}^2\ge\norm{\Leray a}_{L^2}^2$.
::::
:::: example
Take the single wave vector $k=(1,1,0)$ with $\hat a=(2,0,0)$. Then $k\cdot\hat a=2$ and $\abs{k}^2=2$, so the part along $k$ is $(1,1,0)$ and the part across is $(1,-1,0)$. Their sum is $\hat a$, their product is $0$, and the lengths satisfy $4=2+2$.
::::
:::: used
The projected equation [[eq-projected]] is the form in which later chapters think of the flow. The same algebra, a vector kept perpendicular to a wave vector by a pressure term, drives the wave packets of [[unforced-euler]].
::::
:::::

On $\RR^3$ the same formula holds with the Fourier transform in place of the series. Applying $\Leray$ to [[eq-momentum]], and using that $\Leray\nabla p=0$ and $\Leray u=u$, gives
$$
\partial_tu=\nu\Delta u-\Leray\bigl((u\cdot\nabla)u\bigr)+\Leray f .
$$ {#eq-projected}
Pressure has gone, and the price is the nonlocal operator $\Leray$. A force that is a pure gradient has no effect on the velocity at all, since $\Leray\nabla\varphi=0$. Constant gravity in a fluid without a surface is the familiar case.

::: figure {#f-eq-leray viz="ns-leray-projection" height="460"}
Projection keeps the part of each wave that is perpendicular to its wave vector, and the divergence drains to zero as it does so.

```vizspec
Purpose: show what pressure does. It removes the part of a field that would compress the fluid.
Scene: the torus [0,1]^2. A field a(x) = sum over eight fixed modes k, 1 <= |k| <= 3, of ahat(k) e^{2 pi i k.x},
  made real by pairing k with -k. Split ahat = ahat_perp + ahat_par with ahat_par = k (k.ahat)/|k|^2.
  The drawn field is a_sigma = a_perp + (1 - sigma) a_par.
  Layer 1: div a_sigma as a soft color field, red for sources (positive) and blue for sinks (negative).
  Layer 2: 400 gold tracers with short tapered streaks, moved by a_sigma, wrapped on the torus.
  Inset at the right: the chosen mode in frequency space, with k as a violet arrow, ahat as a gold arrow, and
  its two components as thin arrows along and across k.
Controls: slider "projection" sigma in [0,1]. Buttons that choose the mode shown in the inset. The end point
  of ahat in the inset is draggable and changes that mode of the field.
Motion: tracers always flow. As sigma rises, tracers stop piling up in the blue wells and the colored field
  fades to nothing. The inset arrow swings until it is at a right angle with k.
Reader takeaway: projection keeps the part of each wave that is perpendicular to its wave vector.
Data: none. Fields come from a 96 by 96 table rebuilt when a mode changes. The mathematics is exact.
Still: sigma = 0.5 with full streaks. Phone: a smaller stage with the inset still at its right.
```
:::

## What counts as a solution {#eq-solution}

The problem asks about solutions that are smooth and have bounded energy, and both words need a precise meaning.

::: definition {#d-eq-smooth title="Smooth solution, and bounded energy"}
A **smooth solution** on a time interval $[0,T)$ is a pair $(u,p)$ of $C^\infty$ functions on $\RR^3\times[0,T)$, or on $\TT^3\times[0,T)$, that satisfies [[eq-momentum]], [[eq-incompressible]], and [[eq-initial]] at every point. It has **bounded energy** on $\RR^3$ when there is a constant $C$ with
$$
\int_{\RR^3}\abs{u(x,t)}^2\,\dd x<C\qquad\text{for all }t\text{ in the interval.}
$$ {#eq-bounded-energy}
It is not a weak solution, which only satisfies the equations after averaging against test functions and which [[energy-and-enstrophy]] introduces.
:::

For smooth data that decay, a smooth solution exists at least for a short time [@clay-navier-stokes, p. 2]. We write $T_*$ for the first time at which it stops being continuable, with $T_*=\infty$ when it never stops. For an unforced flow, the whole question is whether $T_*<\infty$ can happen. For a forced flow, the same question is asked with a smooth and decaying $f$.

One caution about $\RR^3$. Even if $u_0$ decays faster than every power, $\Leray$ generally destroys that decay, because the kernel in [[eq-newton-potential]] has a slow tail. So one asks for bounded energy at later times and not for rapid decay.

::: recap
- The momentum equation is Newton's law: material acceleration equals friction, minus the pressure gradient, plus the outside force.
- Pressure is computed from the velocity at the same instant, by the Poisson equation [[eq-poisson]] or by the projection of [[t-eq-leray]]. It acts at a distance.
- The nonlinear term creates fine structure, and viscosity damps a wave of frequency $k$ at the rate $4\pi^2\nu\abs{k}^2$.
- Forced means $f\not\equiv0$ and unforced means $f\equiv0$. The distinction decides which Clay statement a result settles, in [[clays-four-alternatives]].
- Next, [[vorticity-and-stretching]] takes the curl of the equation, removes the pressure in another way, and finds the term that can amplify rotation.
:::
