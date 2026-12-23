---
id: energy-and-enstrophy
title: Energy and enstrophy
part: 1
summary: Prove the energy identity, find the enstrophy identity that fails to close in three dimensions, and see what weak solutions and partial regularity still give.
needs: [vorticity-and-stretching]
---

::: plain
The total energy of motion in a fluid cannot grow unless something pushes on it. That is good news, but it leaves a gap. A fixed amount of energy can sit in one large slow swirl or in a tiny fast one, and the total does not tell the two apart. A second quantity, enstrophy, does tell them apart. In two dimensions it is also kept under control, which solves the problem there. In three dimensions nobody knows how to stop it from growing.
:::

[[vorticity-and-stretching]] ended with a pointwise test. This chapter turns to totals, because totals are what the equation controls for all time. We prove the one bound that holds for every solution, forced or unforced, and then show the exact place where the next bound breaks down in three dimensions.

## The energy identity {#en-energy}

Write $\norm{\cdot}$ for the norm in $L^2$ over the whole domain. The kinetic energy and the enstrophy are
$$
E(t)=\tfrac12\norm{u(t)}^2,\qquad Z(t)=\tfrac12\norm{\omega(t)}^2 .
$$ {#eq-en-definitions}
For a divergence-free field that decays or is periodic, integration by parts gives $\norm{\nabla u}^2=\norm{\omega}^2=2Z$. So enstrophy also measures the total size of the velocity gradient.

::::: card {#t-en-energy kind="theorem" title="Energy changes only through friction and the work of the force"}
:::: statement
Let $u,p$ be a smooth solution of the Navier-Stokes equations with force $f$ on $[0,T)$. Assume that the domain is $\TT^3$ with periodic pressure, or that it is $\RR^3$ and all derivatives of $u$ and $f$ lie in $L^2$, locally uniformly in time. Then
$$
\frac{\dd E}{\dd t}=-\nu\norm{\nabla u}^2+\int f\cdot u\,\dd x .
$$ {#eq-en-energy}
With $F(t)=\norm{u_0}+\int_0^t\norm{f(t')}\,\dd t'$, it follows that
$$
\norm{u(t)}^2+2\nu\int_0^t\norm{\nabla u(t')}^2\,\dd t'\le F(t)^2 .
$$ {#eq-en-bound}
::::
:::: plain
Swirling motion can pass energy from place to place and from large swirls to small ones, and pressure can push it around. Neither creates any. The only entries in the account are the loss to friction and the work done by an outside push.
::::
:::: why
This is the basic bound on a general three-dimensional flow, and it holds for as long as the flow is smooth and for data of any size. Every global result about the equations starts from it, for forced and unforced flows alike.
::::
:::: idea
Multiply the equation by $u$ and integrate. The nonlinear term and the pressure term both become integrals of a divergence, so they vanish.
::::
:::: proof {collapsed}
Take the inner product of the momentum equation [[eq-momentum]] with $u$ and integrate over the domain. There are four terms to compute.

1. **Nonlinear term.** Since $u\cdot(u\cdot\nabla)u=u\cdot\nabla\tfrac12\abs{u}^2=\Div(\tfrac12\abs{u}^2u)$ when $\Div u=0$, its integral is zero.
2. **Pressure.** Likewise $u\cdot\nabla p=\Div(pu)$, with integral zero.
3. **Viscosity.** Integration by parts gives $\nu\int u\cdot\Delta u=-\nu\norm{\nabla u}^2$.
4. **Force.** This term is $\int f\cdot u$.

On $\TT^3$ no boundary appears. On $\RR^3$, multiply first by a cutoff $\chi(x/R)$ that is $1$ for $\abs{x}\le R$ and $0$ for $\abs{x}\ge2R$. The derivative of the cutoff is at most $C/R$, so the errors are at most
$$
\frac CR\bigl(\norm{u}_{L^3}^3+\norm{p}\,\norm{u}+\nu\norm{\nabla u}\,\norm{u}\bigr).
$$
All norms are finite, where $p$ is the decaying pressure, which lies in $L^2$ because it is a combination of Riesz transforms of $u_iu_j$ and an inverse derivative of $f$ that can be treated through its divergence-free part. Letting $R\to\infty$ proves [[eq-en-energy]].

For the bound, [[eq-en-energy]] and the Cauchy-Schwarz inequality give $\frac{\dd}{\dd t}\norm{u}^2\le2\norm{f}\,\norm{u}$, so $\norm{u(t)}\le F(t)$. Insert this once more:
$$
\frac{\dd}{\dd t}\norm{u}^2+2\nu\norm{\nabla u}^2\le2\norm{f}F=2F'F=\frac{\dd}{\dd t}F^2 .
$$
Integrate from $0$ to $t$ and use $F(0)=\norm{u_0}$.
::::
:::: example
In an unforced flow $F$ is constant, so $E(t)\le E(0)$ and the total enstrophy over time satisfies $\int_0^\infty Z\,\dd t\le E(0)/(2\nu)$. With $E(0)=1$ and $\nu=0.01$ the bound is $50$. It allows $Z$ to be enormous, as long as it is enormous only for a short time.
::::
:::: used
The bound [[eq-en-bound]] produces the weak solutions of [[t-en-leray]]. In [[scaling-and-supercriticality]] the same bound is measured under zooming, and it turns out to weaken at small scales.
::::
:::::

## The identity that does not close {#en-enstrophy}

Now do the same with the vorticity equation [[eq-vort-evolution]]. Multiply by $\omega$ and integrate. Transport drops out as before, and stretching stays:
$$
\frac{\dd Z}{\dd t}=\int\omega\cdot(\omega\cdot\nabla)u\,\dd x-\nu\norm{\nabla\omega}^2+\int\omega\cdot\curl f\,\dd x .
$$ {#eq-en-enstrophy}
The first term has three factors of the size of $\omega$, while $Z$ has two. The best general estimate uses Hölder's inequality and the Sobolev inequality in three dimensions,
$$
\Bigl|\int\omega\cdot(\omega\cdot\nabla)u\,\dd x\Bigr|\le C\norm{\omega}^{3/2}\norm{\nabla\omega}^{3/2}\le\frac\nu2\norm{\nabla\omega}^2+\frac{C}{\nu^3}\norm{\omega}^6 .
$$ {#eq-en-stretch-bound}
Viscosity absorbs the first piece. For an unforced flow the rest is
$$
\frac{\dd Z}{\dd t}\le\frac{c}{\nu^3}Z^3 .
$$ {#eq-en-cubic}

This inequality controls $Z$ for a short time and no longer, since the solution of $Z'=Z^3$ becomes infinite in finite time. To rule that out one would like to know that $\int Z^2\,\dd t$ is finite, because $Z'\le(c\nu^{-3}Z^2)Z$ would then bound $Z$ by Gronwall's inequality. The energy identity supplies only $\int Z\,\dd t$. The gap is one power of $Z$.

::: proposition {#t-en-rate title="An unforced blow-up needs a minimum rate of gradient growth"}
Suppose that a smooth unforced Navier-Stokes solution in the class of [[t-en-energy]] has $Z(t)\to\infty$ as $t\uparrow T<\infty$. Then
$$
Z(t)\ge\frac{\nu^{3/2}}{\sqrt{2c\,(T-t)}},\qquad\text{so}\qquad \norm{\nabla u(t)}\ge c'(T-t)^{-1/4}.
$$ {#eq-en-rate}
:::

::: proof
By [[eq-en-cubic]], $\frac{\dd}{\dd t}Z^{-2}=-2Z^{-3}Z'\ge-2c\nu^{-3}$. Integrate from $t$ to $T$, where $Z^{-2}$ tends to $0$. This gives $Z(t)^{-2}\le2c\nu^{-3}(T-t)$, which is the claim.
:::

The rate $(T-t)^{-1/4}$ is consistent with a finite energy budget, since $(T-t)^{-1/2}$ has a finite integral up to $T$. It is also the rate of the claimed unforced Navier-Stokes blow-up, as [[self-similar-blow-up]] computes.

## Two dimensions are solved {#en-two-d}

In two dimensions the first term of [[eq-en-enstrophy]] is zero, and the picture changes completely.

::::: card {#t-en-two-d kind="theorem" title="In two dimensions smooth flows stay smooth, forced or unforced" source="ladyzhenskaya-1969"}
:::: statement
Let $\nu>0$, let $u_0$ be a smooth divergence-free field on $\TT^2$, and let $f$ be smooth on $\TT^2\times[0,\infty)$. Then the Navier-Stokes equations have a smooth solution for all $t\ge0$. The same holds on $\RR^2$ for data and forces that decay rapidly.
::::
:::: plain
On a flat sheet of fluid there is no way to pull a spinning patch longer, so spin cannot be amplified. A push from outside can add spin only at a limited rate. Friction smooths the rest, and the flow never breaks, forced or unforced.
::::
:::: why
The theorem shows that the difficulty lies in dimension three and in the stretching term. It also explains why the Clay problem is posed only in three dimensions.
::::
:::: idea
Without stretching, enstrophy can grow only through the force. A bound on enstrophy is one derivative better than a bound on energy, and in two dimensions it is enough to control everything else.
::::
:::: sketch {source="ladyzhenskaya-1969"}
1. With no stretching, [[eq-en-enstrophy]] gives $\frac{\dd}{\dd t}\norm{\omega}\le\norm{\curl f}$. So $\norm{\omega}$ is bounded on every finite interval, and it is nonincreasing when the flow is unforced.
2. The scalar vorticity obeys $\partial_t\omega+u\cdot\nabla\omega=\nu\Delta\omega+\curl f$. The maximum principle bounds $\norm{\omega}_{L^\infty}$ by its initial value plus $\int\norm{\curl f}_{L^\infty}\dd t$.
3. Differentiate the equation and repeat the energy estimate. Each new norm grows at a rate set by norms that are already bounded.
4. A local solution whose norms stay bounded on every finite interval can be continued for all time.
::::
:::: example
On a square of side $2\pi$, take $u=(-\cos x_1\sin x_2,\ \sin x_1\cos x_2)\,e^{-2\nu t}$. The nonlinear term is a gradient and is balanced by pressure. This is an exact unforced solution, and its energy and enstrophy both decay as $e^{-4\nu t}$.
::::
:::: used
The two-dimensional case is the critical point $(d,a)=(2,1)$ in the diagram of [[scaling-and-supercriticality]].
::::
:::::

Two conserved budgets also constrain where energy can go. Suppose that a swirl at frequency $k$ gives a fraction $a$ of its energy to frequency $k/2$ and a fraction $b$ to $2k$. Energy asks for $a+b=1$, and enstrophy, which weights energy by frequency squared, asks for $\frac14a+4b=1$. The solution is $a=\frac45$ and $b=\frac15$. Most of the energy must move to larger swirls. This is the simplest form of the two-dimensional inverse cascade [@kraichnan-1967]. In three dimensions the second budget is absent, and all of the energy may move to finer scales.

::: example
Here is a toy with exact arithmetic. Put energy $1$ at frequency $k=4$, so that $\sum k^2e=16$. In each three-dimensional step every shell passes a quarter of its energy one shell up. The energy stays $1$. The weighted sum is multiplied by $\frac34+\frac14\cdot4=1.75$ in each step, so after four steps it is $16\cdot1.75^4\approx150.1$.
:::

::: figure {#f-en-shells viz="ns-energy-enstrophy" height="480"}
In this toy transfer between scales the energy budget is exact, and it does not limit how fine the motion becomes.

```vizspec
Purpose: show that a fixed energy budget says nothing about scale, and that 2D has a second budget.
Scene: bars over the shells k = 2^n, n = 0..7. Blue bar = energy e_n. Teal bar behind it = k^2 e_n on its own
  log scale. Two gauges at the right show the sums of e_n and of k^2 e_n. All energy starts in shell n = 2.
Controls: toggle 3D / 2D. Button "step". Slider nu in [0, 0.01], which removes 2 nu k^2 e_n per unit time.
  Player that repeats the step.
Motion: in 3D each step moves a quarter of every shell's energy one shell up, drawn as a stream of dots.
  In 2D the moved energy splits 4/5 one shell down and 1/5 one shell up, which keeps both sums. At the end
  shells n = 0 and n = 7 transfers that would leave the range are switched off.
Reader takeaway: energy limits how much motion there is and says nothing about how fine it is.
Data: toy transfer rule with an exact budget. With nu = 0 the 3D enstrophy sum is multiplied by 1.75 per step
  until shell 7 is reached.
Still: 3D after four steps, nu = 0, with the starting bars as outlines. Phone: the same eight shells, with slimmer bars and gauges.
```
:::

## Solutions that may not be smooth {#en-weak}

The energy bound is strong enough to produce a solution for all time, at the price of a weaker notion of solution. Multiply the equations by a smooth test field and integrate by parts until no derivative falls on $u$.

::: definition {#d-en-weak title="Weak solution"}
A field $u$ with $\int\!\int\abs{u}^2<\infty$ on bounded time intervals, together with a pressure $p$, is a weak solution if for every smooth vector field $\theta$ and scalar $\phi$ with compact support in $\RR^3\times(0,\infty)$
$$
-\iint u\cdot\partial_t\theta-\sum_{i,j}\iint u_iu_j\,\partial_j\theta_i=\nu\iint u\cdot\Delta\theta+\iint f\cdot\theta+\iint p\,\Div\theta,\qquad \iint u\cdot\nabla\phi=0 .
$$ {#eq-en-weak}
The initial value is attained in a suitable averaged sense.
:::

The sign of the pressure term here is the one in the errata to the Clay statement [@clay-navier-stokes, p. 6].

::::: card {#t-en-leray kind="theorem" title="Weak solutions exist for all time, forced or unforced" source="leray-1934"}
:::: statement
Let $u_0\in L^2(\RR^3)$ be divergence-free and let $f\in L^1(0,T;L^2)$ for every $T$. Then there is a weak solution on $[0,\infty)$ with initial value $u_0$ that satisfies, for every $t\ge0$,
$$
\tfrac12\norm{u(t)}^2+\nu\int_0^t\norm{\nabla u}^2\,\dd t'\le\tfrac12\norm{u_0}^2+\int_0^t\!\!\int f\cdot u\,\dd x\,\dd t' .
$$ {#eq-en-inequality}
::::
:::: plain
If we agree to test the equation only on averages, then a flow can be followed forever from any start with finite energy. We no longer know that it is smooth. We also do not know that it is the only one.
::::
:::: why
The theorem separates two questions. Existence in a weak sense has been known since 1934. What the Clay problem asks about unforced flows is whether smoothness survives.
::::
:::: idea
Blur the equation slightly so that it has smooth global solutions, and note that the energy bound does not depend on the blur. A bounded family with bounded gradients has a convergent subsequence, and the limit solves the original equation.
::::
:::: sketch {source="leray-1934"}
1. Replace $(u\cdot\nabla)u$ by $(u^{\eps}\cdot\nabla)u$, where $u^\eps$ is $u$ averaged over a ball of radius $\eps$. The cancellation behind [[t-en-energy]] survives, and the blurred problem has a smooth global solution.
2. The bound [[eq-en-bound]] holds for each $\eps$ with the same constant.
3. Bounds on $\nabla u$ in space and on $\partial_tu$ in a weak norm give compactness, so a subsequence converges strongly in $L^2$ on bounded sets.
4. Strong convergence lets the product $u^\eps_iu_j$ pass to the limit. The norms can only drop in the limit, so the energy identity becomes the inequality [[eq-en-inequality]].

The periodic and bounded-domain cases are due to Hopf [@hopf-1951].
::::
:::: used
Solutions of this kind are called Leray-Hopf solutions. They are the setting of the $L^3$ criterion in [[scaling-and-supercriticality]].
::::
:::::

As long as a smooth solution with the same data exists, every Leray-Hopf solution agrees with it. After a possible singular time the known theory gives no uniqueness.

## How small a singular set must be {#en-partial}

Weak solutions are smooth except on a small set. To state how small, cover sets in space and time by cylinders $Q_r$ that have radius $r$ in space and length $r^2$ in time. The one-dimensional parabolic measure $P^1(S)$ is the limit, as the cylinders shrink, of the smallest possible sum of their radii.

::::: card {#t-en-ckn kind="theorem" title="The singular set of a weak solution, forced or unforced, has zero parabolic length" source="caffarelli-kohn-nirenberg-1982"}
:::: statement
Let $u$ be a suitable weak solution, meaning one that also satisfies a localized form of the energy inequality, with a smooth force. Let $S$ be the set of points $(x,t)$ near which $u$ is unbounded. Then $P^1(S)=0$.
::::
:::: plain
If the flow is singular anywhere, it is singular on a set so thin that it cannot contain even a short piece of a curve running through space and time. Isolated points are allowed.
::::
:::: why
It is the strongest general restriction known on where forced or unforced singularities may sit. Any construction of a forced or unforced singularity has to respect it, and one at a single point in space and time does.
::::
:::: idea
If the dissipation inside a small cylinder is small compared with its radius, the flow is regular at the center. Around a singular point each cylinder therefore costs a definite amount of dissipation, and the total dissipation is finite.
::::
:::: sketch {source="caffarelli-kohn-nirenberg-1982"}
1. **Local regularity.** There is an $\eps_0>0$ such that $\limsup_{r\to0}r^{-1}\iint_{Q_r}\abs{\nabla u}^2\le\eps_0$ implies that $u$ is bounded near the center of $Q_r$.
2. **Cost.** So every singular point has arbitrarily small cylinders with $r<\eps_0^{-1}\iint_{Q_r}\abs{\nabla u}^2$.
3. **Covering.** Vitali's lemma selects disjoint cylinders whose fivefold enlargements cover $S$. The sum of their radii is at most $C\eps_0^{-1}\iint_{V}\abs{\nabla u}^2$, where $V$ is a small neighborhood of $S$.
4. **Conclusion.** The set $S$ has volume zero and the dissipation is integrable, so the last integral tends to $0$ as $V$ shrinks.

A shorter proof of the first step is in [@lin-1998].
::::
:::: used
Both Navier-Stokes routes on this page, the forced one and the unforced one, place the singularity at one point of space and one time. This has $P^1=0$ and does not conflict with the theorem.
::::
:::::

::: recap
- Energy obeys [[eq-en-energy]]. For an unforced flow it can only fall, and $\int Z\,\dd t\le E(0)/(2\nu)$.
- Enstrophy obeys [[eq-en-enstrophy]]. In three dimensions the stretching term gives only $Z'\le c\nu^{-3}Z^3$, which is a bound for a short time.
- In two dimensions stretching is absent and smooth flows stay smooth, forced or unforced.
- Weak solutions exist for all time, and their singular set has zero parabolic length. Uniqueness is not known.
- Next, [[clays-four-alternatives]] states exactly what the prize problem asks.
:::
