---
id: pulses-and-a-smooth-force
title: Pulses that make the force smooth
part: 3
summary: Short-lived waves carry the stress that the collapsing vortex cannot, a correction cycle removes what they leave behind, and the forced breakdown theorem follows on space and on the torus.
needs: [the-force-is-the-residual]
---

::: plain
The collapsing vortex of the last chapter almost works. In one ring around it, momentum has to be moved, and only a violent force could do it. But fluids move momentum by themselves when they are full of small waves. So the construction fills the ring with ripples that grow, carry their share, and fade, while the next ripples take over. What the ripples get wrong is corrected by smaller changes, again and again. In the end the force that remains is smooth, even at the moment when the forced flow breaks down.
:::

[[the-force-is-the-residual]] left us with a stress $T=(T_{r\theta},T_{rz})$ in an annulus, too large to be paid for by a smooth force. This chapter removes it. We follow the proof of the forced breakdown theorem to its end, including the passage to the torus and the Lean check [@openai-ns-2026; @openai-lean].

## Averages of waves act as a stress {#pulse-average}

Let $(\uB,\pB)$ be the vortex of the last chapter, the *background*, and add a small rapid field $w$ with its own pressure $\pi$. Because the equation is quadratic, the new residual can be written out exactly.

::: proposition {#t-pulse-identity title="Residual of a background plus waves"}
For divergence-free $\uB$ and $w$,
$$
\Resid(\uB+w,\pB+\pi)=\Resid(\uB,\pB)+L_{\uB}(w,\pi)+\Div(w\otimes w),
$$ {#eq-pulse-identity}
where $L_{\uB}(w,\pi)=\partial_tw+(\uB\cdot\nabla)w+(w\cdot\nabla)\uB-\Delta w+\nabla\pi$.
:::

::: proof
Expand $((\uB+w)\cdot\nabla)(\uB+w)$ into four products. The product of $\uB$ with itself belongs to $\Resid(\uB,\pB)$, and the two mixed products belong to $L_{\uB}$. The last one is $(w\cdot\nabla)w=\Div(w\otimes w)$, since $\Div w=0$. All other terms are linear.
:::

The middle term asks the waves to obey the linear equation around the vortex. The last term is the useful one. A wave $w=a\cos\Phi$ with a fast phase averages to zero, but its square does not, since $\cos^2\Phi$ has average $\frac12$. So $\Div(w\otimes w)$ has a slow part, the divergence of the averaged products $\langle w_iw_j\rangle$. If
$$
\langle w_rw_\theta\rangle=T_{r\theta}+\cdots,\qquad \langle w_rw_z\rangle=T_{rz}+\cdots,
$$ {#eq-pulse-match}
then by [[eq-res-stress]] the slow part cancels the leftover of the background. The dots stand for smaller terms.

The sizes fit. The waves have amplitude $q^{-\frac12-\frac h2}$, which is smaller than the swirl, and wavelength about $q^{\frac12+\frac h2}$, which is shorter than the radius. Their averaged square divided by the radius is $q^{-1-h}/q^{1/2}=q^{-\frac32-h}$, exactly the size of the leftover.

::: aside
Averages of quadratic terms are called Reynolds stresses. The paper credits related uses of oscillations to several earlier constructions, among them forced blow-up results of Córdoba, Martínez-Zoroa, and Zheng [@cordoba-martinez-zoroa-2023; @cordoba-martinez-zoroa-zheng-2026] and convex integration [@daneri-szekelyhidi-2017]. Waves of this type in shear flows go back to Craik and Criminale [@craik-criminale-1986].
:::

## Which stresses waves can carry {#pulse-cone}

A wave family cannot carry every stress. A pulse gains energy only by moving momentum down the slope of the background shear, so the direction of the flux it produces is tied to that shear. One family of pulses produces positive multiples of one direction $v_1$ in the plane of $(T_{r\theta},T_{rz})$. A second family, tilted differently, produces positive multiples of $v_2$. Squares are positive, so there is no negative multiple.

::::: card {#t-pulse-cone kind="lemma" title="The stress cone for the forced vortex" source="openai-ns-2026"}
:::: statement
On the radial intervals of the annulus where waves are needed, the leading stress of the forced background can be written
$$
T=c_1v_1+c_2v_2,\qquad c_1>0,\quad c_2>0,
$$ {#eq-pulse-cone}
where $v_1$ and $v_2$ are the directions of flux of two families of pulses.
::::
:::: plain
The flux that is needed points between the two fluxes that the waves can supply. So a mixture of both families, in the right amounts, supplies it.
::::
:::: why
If $T$ pointed outside the wedge, one amplitude squared would have to be negative. No choice of waves could then remove the leftover, and the force would stay singular.
::::
:::: idea
Change the shear of the background with a very fine radial ripple. The ripple is too small to matter for the velocity, but its slope is large enough to turn the directions $v_1$ and $v_2$ until $T$ lies between them.
::::
:::: sketch {source="openai-ns-2026" loc="Lemma 4.5, Proposition 7.5, Propositions C.2 and C.3"}
Solving [[eq-pulse-cone]] is a two by two linear system, and its solution is positive exactly when $T$ lies strictly inside the wedge. The profile is modified by an oscillation in $N\log X$ of size $O(1/N)$. Its values tend to zero as $N$ grows while its first derivative does not, so the shear changes by a fixed amount. A choice of the oscillation puts $T$ in the open wedge on each interval, and small corrections restore the vanishing radial moments of [[t-res-moments]].
::::
:::: used
The amplitudes of the pulses are $\sqrt{c_1}$ and $\sqrt{c_2}$ up to known factors. [[t-pulse-cycle]] uses the strict inequalities, since they survive small changes of $T$.
::::
:::::

::: figure {#f-pulse-cone viz="ns-stress-cone" height="480"}
In this toy version of the forced construction, two families of waves can supply a stress only while it lies between their two directions.

```vizspec
Purpose: make the positivity condition c1 > 0 and c2 > 0 visible and draggable.
Scene: left, a plane with axes T_r-theta and T_rz. Two teal rays v1 and v2 leave the origin and the wedge between
  them is softly filled. A red handle marks T, with a gold parallelogram whose sides are c1 v1 and c2 v2.
  Right, a top view of the annulus with two sets of ring waves that tilt in opposite senses. Their line thickness
  is proportional to sqrt(c1) and sqrt(c2).
Controls: drag T. Drag either ray, with the opening kept between 10 and 170 degrees. Button "loop" moves T on a
  smooth path that crosses one edge and returns.
Motion: the waves drift slowly along the ring. As T nears an edge, one set thins out. Outside the wedge that set
  becomes a dashed red outline and its side of the parallelogram turns red.
Reader takeaway: amplitudes are square roots, so the needed stress must lie inside the wedge.
Data: toy vectors. c1 and c2 come from a two by two linear solve.
Still: T inside the wedge with unequal sides. Phone: the ring view moves below the plane.
```
:::

## The life of one pulse {#pulse-life}

A wave in a shear flow does not last. The shear tilts its crests and packs them closer together, so its radial wavenumber grows with time. At first the wave draws energy from the shear. Later the wavelength is so short that viscosity wins, and the wave dies.

::: example
A toy version has growth rate $g-\nu\zeta^2$, where $\zeta$ is time measured from the middle of the growth and $\nu\zeta^2$ is damping at a wavenumber that grows like $\zeta$. The logarithm of the amplitude is then $A(\zeta)=A_0+g\zeta-\frac\nu3\zeta^3$. It rises until $\zeta=\sqrt{g/\nu}$ and then falls without limit. The total gain between $\zeta=0$ and the peak is $\frac23g\sqrt{g/\nu}$.
:::

In the paper each pulse is confined in $r$, $z$, and $t$ but runs all the way around the axis, with a nonzero whole number of waves around the circle. It starts from an exponentially small seed supplied by the force. It is cut off only where it is again exponentially small, so the cuts cost almost nothing (Lemmas 7.1 and 7.4). Long before one pulse has faded the next has grown, as in a relay. The sum of their averaged fluxes is the steady stress that [[eq-pulse-match]] asks for.

::: figure {#f-pulse-life viz="ns-pulse-life" height="500"}
In this toy each pulse of the forced construction grows by feeding on the shear, dies by viscosity, and hands its task to the next, so that the sum of the fluxes is nearly constant.

```vizspec
Purpose: show growth, decay, and the relay that turns short pulses into a steady flux.
Scene: three stacked strips on a shared time axis. Top, a shear flow drawn as horizontal arrows with the crests of
  one pulse, which tilt and crowd together. Middle, the log amplitude A(z) = -N + g z - (nu / 3) z^3 as a teal arc
  with a gold dot at its peak. Bottom, the fluxes exp(2A) of successive pulses as overlapping teal bumps and
  their sum as a gold line that is nearly level.
Controls: player for time. Sliders g in [1, 4], nu in [0.05, 0.5], and number of pulses from 1 to 12.
Motion: crests tilt and fade as the dot passes over the arc. New bumps enter from the left.
Reader takeaway: each wave is brief, and the relay is not.
Data: closed form with N = (2/3) g sqrt(g / nu), so the peak is at zero. The peak time is sqrt(g / nu). Spacing is
  set so that the sum is nearly level. A toy, not the paper's amplitude equation.
Still: one pulse at its peak in the top strip and the complete sum below. Phone: the top strip is dropped.
```
:::

Two pulses that overlap would also interact with each other. The paper gives their phases independent fast variables on an auxiliary torus $\TT^2$ (Lemma 6.1). The products of different pulses then average to zero, and only the square of each pulse contributes to the mean stress.

The waves must also be exactly divergence-free, since an error in $\Div u$ cannot be moved into the force. This is done by construction. The paper builds a vector potential $A_{\mathrm{wave}}$ with fast phases and sets $w=\curl A_{\mathrm{wave}}$ (Lemma 7.7). Since $\Div\curl=0$, no correction is ever needed for incompressibility.

## Paying off the error {#pulse-cycle}

After the first pulses, the residual is smaller but not flat. The averages in [[eq-pulse-match]] were right only to leading order. The paper now repeats four operations. The debt is paid in installments, and each installment has a fixed relative size.

1. Remove the part of the residual that oscillates around the axis, by adding wave amplitudes at each nonzero angular frequency.
2. Remove the averaged stress that remains, by changing the amplitudes of the leading pulses a little. The change may have either sign, because it multiplies an amplitude that is already there.
3. Remove the part that has no angular oscillation but varies in the auxiliary variables, by an integration in those variables.
4. Restore the five vanishing radial moments with a small change of the background.

The pressure is recomputed after each operation.

::::: card {#t-pulse-cycle kind="proposition" title="One round of the correction cycle for the forced flow" source="openai-ns-2026"}
:::: statement
Let $\sigma_0=\frac15$ and $\sigma_{j+1}=\sigma_j+\frac1{10}$. After $j$ rounds, the derivatives of order at most $m$ of the residual of the forced flow are bounded by
$$
C_{j,m}\,q^{h\sigma_j-K_m}
$$ {#eq-pulse-cycle}
up to powers of $\log\frac1q$, where $K_m$ depends on $m$ and not on $j$.
::::
:::: plain
Each round multiplies the error by a further factor $q^{h/10}$. Taking derivatives makes the error larger by a fixed power of $1/q$, the same power in every round.
::::
:::: why
Because the loss $K_m$ does not grow with $j$, enough rounds overcome it. For any $m$ and any $N$ there is a $j$ with $h\sigma_j-K_m>N$. This is what flat means.
::::
:::: idea
Each operation solves a linear problem for a small correction. What it leaves behind is a product of two small terms or a term with a slow derivative in place of a fast one, and both are smaller by a power of $q^h$.
::::
:::: sketch {source="openai-ns-2026" loc="Proposition 9.6"}
The four operations are applied in the order listed. The first uses the solution of the amplitude equations for nonzero angular modes (Proposition 9.1). The second uses the strict inequalities of [[t-pulse-cone]] to solve for signed increments (Proposition 7.6). The third inverts a derivative on functions with zero auxiliary average. The fourth solves five linear equations. Tracking the powers of $q$ through each step gives a gain of at least $\frac h{10}$ in the exponent. The number of derivatives lost depends on $m$ alone, since each round uses the same operators.
::::
:::: used
Proposition 9.9 sums all rounds, with the $j$-th correction cut off to a region $q\le q_j$ that shrinks fast enough for the sum to converge. The result is the flat residual of [[t-res-local]].
::::
:::::

::: figure {#f-pulse-ladder viz="ns-residual-ladder" height="480"}
Every round of corrections in the forced construction lowers the growth exponent of the residual bound by the same amount, so any fixed loss from derivatives is overcome.

```vizspec
Purpose: show why a gain that is small but constant beats a loss that is large but fixed.
Scene: left, a log-log plot with log10(1/q) across and the bound on the residual up. Line j has slope
  -(h sigma_j - K_m) and enters in teal. The newest line is bright and older ones fade. A dashed violet horizontal
  line marks slope zero. Right, a ladder whose rungs are rounds. Four small icons on each rung show wave,
  amplitude, torus, and moment.
Controls: buttons "correct once", "correct ten times", and "reset". Choice m in {0, 1, 2, 3} for derivatives.
  Slider h in [0.05, 0.5], labeled "exaggerated".
Motion: pressing a button lights the four icons in turn, then the next line swings down from the last one. When
  the slope becomes negative the line turns gold.
Reader takeaway: enough equal steps beat any fixed debt.
Data: sigma_j = 1/5 + j/10 and toy K_m = 1 + m. A line turns gold when j > 10 K_m / h - 2.
Still: m = 0 and h = 0.5 with j = 0, 10, 20, 30. Round 18 has slope zero. Phone: the ladder is hidden.
```
:::

## Cutting off, and the smooth force {#pulse-cutoff}

The flow so far lives near one point. Let $\chi_x$ and $\chi_t$ be smooth cutoffs in space and time that equal one near the singular point, and put $c=\chi_x\chi_t$. The local velocity has the form $\curl A+Be_\theta$. The global one is
$$
u=\curl(cA)+cB\,e_\theta,\qquad p=c\,p_{\mathrm{loc}} .
$$ {#eq-pulse-cutoff}
It is still exactly divergence-free, and it vanishes for $t\le1-\tau_0$. The fluid therefore starts at rest. Now define $f=\Resid(u,p)$ for $t<1$.

::: steps
1. Near the singular point $c=1$, so $f$ is the flat residual of [[t-res-local]]. It tends to zero there with all its derivatives.
2. Away from the singular point $u$ and $p$ have smooth limits as $t\uparrow1$, also where $c$ varies. So does $f$.
3. The two statements together say that every derivative of $f$ has a continuous limit at $t=1$. The paper extends $f$ smoothly beyond that time and cuts it off (Lemma 10.3).
:::

The result is a force $f\in C_c^\infty(\RR^3\times(0,\infty))$. For $t<1$ it drives the chosen flow. It passes through $t=1$ without any sign of the event.

## Bounded energy and no way around {#pulse-energy}

Alternative (C) needs two more facts. The forced flow must have bounded energy, and no other flow with the same force may survive.

::::: card {#t-pulse-energy kind="lemma" title="Energy of the forced flow" source="openai-ns-2026"}
:::: statement
Let $F(t)=\int_0^t\norm{f(s)}_{L^2}\,\dd s$. Then $F(1)<\infty$, and for $0\le t<1$
$$
\norm{u(t)}_{L^2}^2+2\int_0^t\norm{\nabla u(s)}_{L^2}^2\,\dd s\le F(t)^2 .
$$ {#eq-pulse-energy}
::::
:::: plain
The energy in the forced flow can never exceed what the force has put in, and the force is smooth and limited in space and time.
::::
:::: why
This gives the first half of [[eq-res-main]] without any use of the profiles. The scaling count of [[res-budget]] suggested the bound, and this lemma proves it.
::::
:::: idea
This is the energy bound of [[t-en-energy]] with $\nu=1$ and zero initial velocity.
::::
:::: proof {collapsed}
For $t<1$ the fields are smooth with support in a fixed compact set. Pairing the equation with $u$ gives
$$
\frac12\frac{\dd}{\dd t}\norm{u}_{L^2}^2+\norm{\nabla u}_{L^2}^2=\int f\cdot u\,\dd x .
$$ {#eq-pulse-balance}
Let $\eps>0$ and divide by $(\norm{u}_{L^2}^2+\eps^2)^{1/2}$. Drop the dissipation and use the Cauchy-Schwarz inequality to get
$$
\frac{\dd}{\dd t}\bigl(\norm{u}_{L^2}^2+\eps^2\bigr)^{1/2}\le\norm{f}_{L^2}.
$$
Integrate from $u(0)=0$ and let $\eps\to0$. This gives $\norm{u(t)}_{L^2}\le F(t)$. Put this into [[eq-pulse-balance]], whose right side is then at most $F'(t)F(t)$. Integrating and multiplying by two gives
$$
\norm{u(t)}_{L^2}^2+2\int_0^t\norm{\nabla u}_{L^2}^2\,\dd s\le2\int_0^tF'(s)F(s)\,\dd s=F(t)^2 .
$$
Since $f$ is smooth with compact support, $F(1)$ is finite.
::::
:::: used
[[t-res-main]] uses the bound directly. [[t-pulse-comparison]] uses the boundedness of the energy of both flows.
::::
:::::

::::: card {#t-pulse-comparison kind="lemma" title="Any competitor agrees with the forced flow" source="openai-ns-2026"}
:::: statement
Let $T<1$, and let $(v,P)$ be a smooth solution on $\RR^3\times[0,T]$ with the same force $f$, zero initial velocity, and $\sup_{t\le T}\norm{v(t)}_{L^2}<\infty$. Then $v=u$ on $[0,T]$.
::::
:::: plain
Two smooth forced flows that start from rest under the same force and have bounded energy are the same flow.
::::
:::: why
Without it, some other smooth solution with the same force might exist for all time. The forced breakdown of $u$ would then say nothing about alternative (C).
::::
:::: idea
The force cancels in the equation for the difference. An energy estimate for the difference then closes, because $u$ is smooth and bounded before time $T$.
::::
:::: sketch {source="openai-ns-2026" loc="Lemma 10.5"}
Put $w=v-u$. Formally, pairing the difference equation with $w$ gives
$$
\frac12\frac{\dd}{\dd t}\norm{w}_{L^2}^2+\norm{\nabla w}_{L^2}^2\le\norm{\nabla u}_{L^\infty}\norm{w}_{L^2}^2,
$$
and [[eq-clay-uniqueness]] shows how Gronwall's inequality then forces $w=0$. The work lies in the word formally. Nothing is assumed about how $v$ or $P$ behaves far away, so the integrals are taken over a ball of radius $R$. The paper first recovers the gradient of the pressure difference from $w$ by Riesz transforms. It then bounds the pressure flux through the boundary by dissipation and a remainder $O(1/R)$, and lets $R\to\infty$.
::::
:::: used
A global smooth forced solution with bounded energy would agree with $u$ on every $[0,T]$ with $T<1$. Its speed would then be unbounded near the singular point as $t\uparrow1$, which is impossible for a function that is smooth at $t=1$. This finishes [[t-res-main]].
::::
:::::

## The same forced breakdown on the torus {#pulse-torus}

Because the forced flow has compact support, it fits inside one cell of a periodic pattern.

::::: card {#t-pulse-periodic kind="corollary" title="Forced breakdown on the torus" source="openai-ns-2026"}
:::: statement
For every $\nu>0$ there is a smooth force on $\TT^3\times[0,\infty)$, compactly supported in time, for which the forced periodic flow that starts from rest is smooth on $[0,1)$ and satisfies $\limsup_{t\uparrow1}\norm{u(t)}_{L^\infty(\TT^3)}=\infty$. No global smooth periodic solution has the same force and initial velocity.
::::
:::: plain
The forced breakdown also happens in a periodic box. This is Clay's alternative (D).
::::
:::: why
Alternatives (C) and (D) are separate statements, and a proof of one does not automatically give the other.
::::
:::: idea
Shrink the flow until it fits into the unit cube, then repeat it in every cube.
::::
:::: proof {collapsed}
Take the forced flow of [[t-res-main]] at viscosity $\nu$. For $\rho>1$ put $t_0=1-\rho^{-2}$ and, for $t\ge t_0$,
$$
\tilde u(x,t)=\rho\,u(\rho x,\rho^2(t-t_0)),\quad
\tilde p(x,t)=\rho^2p(\rho x,\rho^2(t-t_0)),\quad
\tilde f(x,t)=\rho^3f(\rho x,\rho^2(t-t_0)),
$$
with zero for $t<t_0$. Every term of the equation is multiplied by $\rho^3$, so this is again a forced solution with viscosity $\nu$, and its singular time is again $1$. It is smooth across $t_0$, since the original flow and force vanish for a while after time zero.

For $\rho$ large the support lies inside the open unit cube. Sum all translates by vectors of $\ZZ^3$. Different translates have disjoint supports, so the nonlinear term of the sum is the sum of the nonlinear terms. The sum solves the forced periodic equations, and its pressure is periodic. The speed is still unbounded as $t\uparrow1$.

If a global smooth periodic solution existed with this force and initial velocity, its difference $w$ from the constructed flow would satisfy $\frac12\frac{\dd}{\dd t}\norm{w}_{L^2}^2\le\norm{\nabla u}_{L^\infty}\norm{w}_{L^2}^2$ on each $[0,T]$ with $T<1$. There are no boundary terms on the torus. Gronwall's inequality gives $w=0$ there, and the competitor would be unbounded near $t=1$, a contradiction.
::::
:::: lean {decl="NavierStokes.Comparator.navier_stokes_breakdown_periodic" file="NavierStokes/ComparatorSolution.lean"}
Lean proves alternative (D) for every $\nu>0$, with a periodic pressure as the errata to Clay's statement require. As in the case of all space, the formal statement does not record that the initial velocity is zero.
::::
:::: used
[[two-routes-and-the-record]] places this result in the table of what each route would settle.
::::
:::::

## What the Lean check covers {#pulse-lean}

The authors released a Lean proof of both forced theorems [@openai-lean]. It is built around a tool called Comparator, which separates the statement from the proof.

- A short *challenge* file states the two theorems, each with an intentional `sorry` in place of a proof. The statements are adapted from the public Formal Conjectures collection. A reader has to check only this file against Clay's text.
- The *solution* file `NavierStokes/ComparatorSolution.lean` proves theorems with the same names.
- Comparator confirms that the solution proves exactly the stated theorems and uses only the three standard axioms `propext`, `Quot.sound`, and `Classical.choice`. The configuration also asks for a second, independent kernel.

There is no `sorry` in the solution libraries. The repository describes its status as self-assessed by its authors. We read the statements and the configuration, and we did not rebuild the 2,659 Lean files.

::: warning {title="What the formal statement leaves out"}
The formal version of (C) says that some initial velocity and some force with Clay's decay admit no global smooth forced solution of bounded energy. It does not say that the initial velocity is zero, that the force has compact support, or how fast the speed grows. Those facts are in the paper. They are not needed for Clay's alternative.
:::

::: recap
- Small waves carry momentum on average, and in the forced construction their averaged products cancel the stress in the annulus.
- Two families of pulses suffice because the needed stress lies strictly inside the wedge that they span.
- Each pulse grows on the shear and dies by viscosity, and overlapping pulses keep the flux steady.
- A cycle of four corrections gains a fixed power of $q$ in each round, which leaves a flat residual and a force that is smooth through time one.
- The energy stays bounded and any competitor agrees with the flow, which proves forced breakdown on $\RR^3$ and, after periodic repetition, on $\TT^3$.
- Lean checks alternatives (C) and (D). Neither statement concerns unforced flows, and the next part turns to those.
:::
