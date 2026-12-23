---
id: self-similar-blow-up
title: A singularity seen through a zoom lens
part: 2
summary: Rewrite the unforced equations in a frame that zooms in on the singular point, rule out a profile that stands still, and define one that repeats.
needs: [scaling-and-supercriticality]
---

::: plain
Suppose that an unforced flow is about to break at one point. Watch that point through a lens that zooms in faster and faster, so that the shrinking swirl always fills the view. The simplest unforced singularity would look completely still through the lens. That has been ruled out. The next simplest one repeats: after each fixed amount of zoom the view returns to the same picture, perhaps turned by some angle.
:::

[[scaling-and-supercriticality]] found the symmetry that turns flows into smaller, faster flows. A forced or unforced singularity that uses this symmetry at every scale can be studied as a steady or periodic object in a moving frame. This chapter sets up the frame, which later parts use for both the unforced and the forced construction, and records which profiles are excluded in the unforced case.

## The zooming frame {#self-frame}

Let the singular time be $T$, let the singular point be $x=0$, and write $\tau=T-t$ for the time left. We take $\nu=1$ in this chapter, which [[eq-clay-viscosity]] allows. By the symmetry, a structure that lives for a time $\tau$ has size $\sqrt\tau$ and speed $1/\sqrt\tau$. So put
$$
y=\frac{x}{\sqrt\tau},\qquad s=\log\frac T\tau,\qquad
u(x,t)=\tau^{-1/2}\,W(s,y),\qquad p(x,t)=\tau^{-1}q(s,y).
$$ {#eq-self-frame}
The new clock $s$ runs from $0$ to $\infty$ as $t$ runs from $0$ to $T$. The field $W$ is the velocity profile and $q$ is the profile pressure.

::: steps
1. From $\tau=Te^{-s}$ we get $\frac{\dd s}{\dd t}=\frac1\tau$ and, at fixed $x$, $\partial_ty=\frac{y}{2\tau}$.
2. The chain rule gives
$$
\partial_tu=\tau^{-3/2}\bigl(\partial_sW+\tfrac12W+\tfrac12(y\cdot\nabla)W\bigr).
$$
3. Each $x$ derivative brings out $\tau^{-1/2}$, so $\Delta u$, $(u\cdot\nabla)u$, and $\nabla p$ all carry the same factor $\tau^{-3/2}$.
4. Divide by it. The unforced Navier-Stokes equations become
$$
\partial_sW+\tfrac12W+\tfrac12(y\cdot\nabla)W-\Delta W+(W\cdot\nabla)W+\nabla q=0,\qquad\Div W=0 .
$$ {#eq-self-profile}
:::

The two extra terms come from the motion of the lens. The question about an unforced singularity at a finite time has become a question about the behavior of $W$ for all $s\ge0$. If $W$ neither dies out nor grows as $s\to\infty$, then the unforced flow $u$ blows up at the rate $\tau^{-1/2}$.

The change of variables also gives the size of every norm:
$$
\norm{u}_{L^p}=\tau^{-\frac12+\frac3{2p}}\norm{W}_{L^p},\qquad
\norm{\nabla u}_{L^2}=\tau^{-1/4}\norm{\nabla W}_{L^2},\qquad
\int_{\abs{x}\le\sqrt\tau}\abs{u}^2\,\dd x=\tau^{1/2}\int_{\abs{y}\le1}\abs{W}^2\,\dd y .
$$ {#eq-self-norms}
The velocity becomes infinite, and the gradient grows at the minimum rate found in [[eq-en-rate]]. The energy inside the shrinking region tends to zero, which is why the energy bound does not object.

::: figure {#f-self-zoom viz="ns-self-similar-zoom" height="480"}
In this toy a swirl that shrinks and speeds up in physical space does not change at all in the zooming frame.

```vizspec
Purpose: show the change of variables to the zooming frame as a lens.
Scene: two square stages. Left, physical space with |x| <= 1, colored by the speed of
  u = tau^(-1/2) W(x / sqrt(tau)). Right, the zooming frame with |y| <= 6, colored by |W|.
  Toy planar profile W(y) = (-y2, y1) / (1 + |y|^2). A violet square of side sqrt(tau) on the left is joined by
  two violet rays to the right stage, so it reads as the window of the lens.
Controls: player for s in [0, 8] with tau = exp(-s). Toggle "exponents", which adds a log plot against s of the
  peak speed (exponent -1/2 in tau), the gradient norm (-1/4), and the local energy (+1/2) for three dimensions.
Motion: the left spot shrinks and brightens. The right stage does not change.
Reader takeaway: a self-similar singularity is a steady picture seen through a lens that zooms at the right rate.
Data: closed form. The profile is a toy and does not solve the equations.
Still: s = 2, with ghost squares at s = 0 and s = 4. Phone: the same two stages, smaller, side by side.
```
:::

## A profile that stands still {#self-exact}

Leray proposed the simplest case in 1934 [@leray-1934, §20]: a profile $W=W(y)$ that does not depend on $s$. Then $u=\tau^{-1/2}W(x/\sqrt\tau)$ is an exactly self-similar unforced solution with a singularity at $t=T$.

How fast may such a profile decay? For $x\ne0$ fixed, $y=x/\sqrt\tau$ goes to infinity as $\tau\to0$. If the velocity away from the singular point has a finite limit, then
$$
W(y)\approx\frac{1}{\abs{y}}\,g\!\left(\frac{y}{\abs{y}}\right)\qquad\text{as }\abs{y}\to\infty .
$$ {#eq-self-tail}
The function $\abs{y}^{-1}$ just fails to be in $L^3$, since $\int r^{-3}r^2\,\dd r$ diverges as a logarithm. It lies in $L^p$ at infinity for every $p>3$. This is what [[t-scale-l3]] leads us to expect, because an unforced profile in $L^3$ would keep the $L^3$ norm of $u$ constant up to the singular time.

::::: card {#t-self-none kind="theorem" title="No exactly self-similar unforced blow-up with a decaying profile" source="necas-ruzicka-sverak-1996"}
:::: statement
Let $W=W(y)$ be a solution of the steady form of [[eq-self-profile]] on $\RR^3$. If $W\in L^3(\RR^3)$, then $W=0$ [@necas-ruzicka-sverak-1996]. The same conclusion holds if $W\in L^p(\RR^3)$ for some $3<p<\infty$, or if the unforced flow $u$ defined by $W$ satisfies local energy estimates near the singular point [@tsai-1998, Theorems 1 and 2].
::::
:::: plain
A swirl that nobody pushes cannot collapse while it keeps exactly the same shape. The only shape with that property is no motion at all.
::::
:::: why
It closes the most direct way to an unforced singularity, including profiles with the natural decay [[eq-self-tail]]. A construction has to let the profile change with $s$, or leave exact similarity in some other way.
::::
:::: idea
One combination of speed, pressure, and position obeys a maximum principle. It has to be constant, and then the vorticity is zero.
::::
:::: sketch {source="necas-ruzicka-sverak-1996"}
1. Put $\Pi=\tfrac12\abs{W}^2+q+\tfrac12\,y\cdot W$. The steady equation gives
$$
-\Delta\Pi+\bigl(W+\tfrac12y\bigr)\cdot\nabla\Pi=-\abs{\curl W}^2\le0 .
$$ {#eq-self-head}
2. Estimates for $W$ and $q$ show that $\Pi$ is controlled at infinity. This is the step where the integrability of $W$ enters, and it is the harder part of the proof.
3. The strong maximum principle then makes $\Pi$ constant.
4. By [[eq-self-head]], $\curl W=0$. With $\Div W=0$ this makes $W$ harmonic.
5. A harmonic field in $L^p(\RR^3)$ with $p<\infty$ is zero.
::::
:::: used
It explains why the unforced route on this page looks for the repeating profiles of [[t-self-dss]].
::::
:::::

::: aside
The time direction matters. Unforced self-similar flows that expand from a singular start at $t=0$ do exist, even for large data [@jia-sverak-2014]. They describe smoothing, and they are not singularities that form from smooth data.
:::

## A profile that repeats {#self-discrete}

If the picture in the lens cannot stand still, it may still return. Fix a period $S>0$ in the clock $s$ and an isometry $R\in O(3)$, that is, a rotation or a rotation combined with a reflection.

::::: card {#t-self-dss kind="definition" title="Discretely self-similar profile of an unforced flow" source="alpoge-buckmaster-2026"}
:::: statement
A **discretely self-similar profile** with period $S$ and isometry $R$ is a smooth solution $W\not\equiv0$ of [[eq-self-profile]] with
$$
W(s+S,y)=R\,W(s,R^{-1}y),
$$ {#eq-self-dss}
and, for some constant $C_W$,
$$
\abs{W(s,y)}\le\frac{C_W}{1+\abs{y}},\qquad \abs{\nabla W(s,y)}\le\frac{C_W}{(1+\abs{y})^2}.
$$ {#eq-self-decay}
With $\lambda=e^{-S}<1$, the unforced flow $u$ given by [[eq-self-frame]] then satisfies
$$
u(x,T-\lambda\tau)=\lambda^{-1/2}\,R\,u\bigl(\lambda^{-1/2}R^{-1}x,\;T-\tau\bigr).
$$ {#eq-self-copy}
::::
:::: plain
Wait until the time left has dropped by a fixed factor. The flow is then an exact copy of what it was, smaller, faster, and possibly turned. The same happens again and again, infinitely often before the last moment.
::::
:::: why
It is the simplest behavior that [[t-self-none]] leaves open for unforced flows. It also turns an infinite cascade into a problem on one period, which a computer can treat.
::::
:::: idea
Moving the clock forward by $S$ multiplies the time left by $\lambda$. The periodicity of $W$ then reads as a relation between $u$ at two times.
::::
:::: proof {collapsed}
Let $t=T-\tau$ have clock $s$. The time $T-\lambda\tau$ has clock $\log\frac{T}{\lambda\tau}=s+S$. By [[eq-self-frame]] and [[eq-self-dss]],
$$
u(x,T-\lambda\tau)=(\lambda\tau)^{-1/2}\,W\!\left(s+S,\frac{x}{\sqrt{\lambda\tau}}\right)
=\lambda^{-1/2}\,\tau^{-1/2}\,R\,W\!\left(s,\frac{R^{-1}\lambda^{-1/2}x}{\sqrt\tau}\right),
$$
and the right side is $\lambda^{-1/2}R\,u(\lambda^{-1/2}R^{-1}x,T-\tau)$.
::::
:::: example
For the period $S\approx0.36$ reported in the unforced construction, each period multiplies lengths by $e^{-0.18}\approx0.84$ and speeds by about $1.20$. After ten periods lengths are about $0.165$ of their first value, and the time left is about $0.027$ of its first value.
::::
:::: used
The definition does not say that such a profile exists. Existence was listed as an open problem in [@bradshaw-tsai-2017, Open Problem 5.1]. The unforced route [@alpoge-buckmaster-2026] claims it, given a numerical certificate.
::::
:::::

Infinitely many periods fit into a finite time because their lengths in $t$ form a geometric series. The first takes $T(1-\lambda)$, the next $T(1-\lambda)\lambda$, and the sum is $T$.

The decay [[eq-self-decay]] translates into
$$
\abs{u(x,t)}\le\frac{C}{\abs{x}+\sqrt{T-t}} ,
$$ {#eq-self-type-one}
a bound of Type I. The right side has bounded weak $L^3$ norm, and its $L^3$ norm grows without limit as $t\uparrow T$. So a flow of this kind passes the test of [[t-scale-l3]] by the smallest possible margin.

Some repeating profiles are excluded too. For $R=I$, the period of an unforced profile with the bound [[eq-self-decay]] cannot be arbitrarily small. It is bounded below by a positive number that depends only on $C_W$ [@chae-wolf-2017, Theorems 1.1 and 1.3]. An extension to rotations is in [@pineau-vicol-2026]. A short period has to be paid for with a large profile.

::: figure {#f-self-discrete viz="ns-discrete-self-similar" height="500"}
In this toy pattern the unforced profile returns after each period, turned by a fixed angle and smaller by a fixed factor.

```vizspec
Purpose: show what repeats, what turns, and what shrinks in a discretely self-similar profile.
Scene: top view along the y3 axis. Toy vorticity ring
  Omega = rho^2 exp(-rho^2) [1 + eps cos(19 phi - 2 pi s / S)], eps = 0.35.
  Left stage: physical space, the ring shrinking as exp(-s/2), with faint outlines of the rings one, two, and
  three periods earlier. Right stage: the zooming frame at fixed size, with a violet clock ring around it whose
  hand marks s mod S.
Controls: player in s. Slider S in [0.2, 1] with a mark at 0.36. Toggle "continuous", which sets eps = 0.
  Button "advance half a period".
Motion: the lobes on the right turn steadily. Half a period turns the pattern by pi/19. On the left each period
  repeats the picture at the scale exp(-S/2), about 0.84 for S = 0.36.
Reader takeaway: the picture in the lens is periodic, so the physical flow is a cascade of shrinking copies.
Data: the numbers 19, pi/19, and 0.36 are from Alpoge and Buckmaster 2026. The lobe shape is a toy.
Still: right stage with s = 0 in gold over s = S/2 in teal. Phone: right stage only, with a toggle to the left.
```
:::

## Two ways past the obstacle {#self-two-ways}

Both Navier-Stokes constructions on this page use the frame of this chapter, and they avoid [[t-self-none]] in different ways.

- **Unforced.** Route two keeps the exact rate $\tau^{-1/2}$ and lets the profile be periodic in $s$. No force is needed. The difficulty moves into proving that a profile exists.
- **Forced.** Route one leaves exact similarity. Its swirl has width $\lr\asymp\tau^{1/2}$ across the axis and the slightly larger height $\lz\asymp\tau^{1/2-h}$ along it, with speed about $\tau^{-1/2-h}$ for a small $h>0$. A smooth force makes up for what the unforced equation does not balance.

::: recap
- In the frame [[eq-self-frame]] an unforced singularity becomes the long-time behavior of a profile $W$ that solves [[eq-self-profile]].
- The velocity grows as $\tau^{-1/2}$ and the gradient norm as $\tau^{-1/4}$, while the energy near the point tends to zero.
- By [[t-self-none]] there is no nonzero profile that stands still, under the natural decay conditions and without a force.
- A discretely self-similar profile returns after a period $S$, up to an isometry. The definition does not assert that one exists.
- Next, [[unforced-euler]] turns to the equation without friction, where a different cascade has been built without a force.
:::
