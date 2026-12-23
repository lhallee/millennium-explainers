---
id: from-profile-to-blow-up
title: From a repeating profile to a real flow
part: 4
summary: Given a repeating profile, cut it down to finite energy and choose the starting data so that the unforced flow still blows up at time one.
needs: [clays-four-alternatives, self-similar-blow-up]
---

::: plain
Suppose that somebody hands us a perfect repeating singularity of the unforced equations. It is not yet an answer to Clay's question, because it fills all of space and has infinite energy. We can cut off its far part, but then it is no longer an exact solution, and a small mistake might grow and destroy the unforced blow-up. This chapter shows that only finitely many kinds of mistake can grow. Each of them can be canceled by a small adjustment of the starting data.
:::

[[self-similar-blow-up]] ended with discretely self-similar flows, which repeat in the zooming frame and are not excluded by the known theorems. Route two, the work of Alpöge and Buckmaster [@alpoge-buckmaster-2026], builds an unforced blow-up on such a flow. The argument has two halves. This chapter explains the second half, which goes from a profile to a real flow. It is a complete proof with a stated hypothesis, and the authors have checked it in Lean. The first half, the existence of the profile, is the subject of [[the-certificate]].

## What we assume {#prof-hypothesis}

Everything in this chapter depends on one object. We put it in a box so that it cannot be missed.

::: definition {#d-prof-profile title="The hypothesis of this chapter: a periodic similarity profile"}
A *periodic similarity profile* is a smooth pair $(W,q)$ on $\RR\times\RR^3$, not identically zero, that solves the unforced profile equations [[eq-self-profile]] and for which there are a period $\Per>0$ and a linear isometry $R$ of $\RR^3$ with
$$
W(s+\Per,y)=R\,W(s,R^{-1}y).
$$ {#eq-prof-periodic}
It also decays in space, $\abs{\nabla^jW}\le C(1+\abs{y})^{-1-j}$ for $j=0,1,2$ and $\abs{\nabla q}\le C(1+\abs{y})^{-3}$.
:::

Here $W$ is the velocity profile and $q$ is the profile pressure. In physical variables the profile gives an unforced flow with singular time one,
$$
u^*(x,t)=(1-t)^{-1/2}\,W\Bigl(\log\frac1{1-t},\frac{x}{\sqrt{1-t}}\Bigr).
$$ {#eq-prof-star}
With $\lambda=e^{-\Per}$, the flow repeats at the times $t_n=1-\lambda^n$, each time smaller by the factor $\lambda^{1/2}$ and turned by $R$.

::: warning {title="A hypothesis, not a result of this chapter"}
Nothing in this chapter shows that a periodic similarity profile exists. Every statement below about unforced blow-up begins with "given a profile", and it should be read that way.
:::

The decay $\abs{W}\sim\abs{y}^{-1}$ is the natural one, and it has two consequences. The energy $\int\abs{u^*}^2$ is infinite, so $u^*$ does not meet Clay's conditions. But the gradient decays like $\abs{y}^{-2}$, so $\norm{\nabla u^*(t)}_{L^2}$ is finite. The space $\Hdot^1$, with norm $\norm{v}_{\Hdot^1}=\norm{\nabla v}_{L^2}$, is therefore the right place to compare flows.

::::: card {#t-prof-blowup kind="theorem" title="Given a profile, unforced flows blow up on space and on the torus" source="alpoge-buckmaster-2026"}
:::: statement
Suppose that a periodic similarity profile exists, and let $\nu=1$. Then there is a divergence-free $u_0\in C_c^\infty(\RR^3)$ whose unforced solution $u$ is smooth with finite energy on $[0,1)$ and satisfies, for some $0<\kappa<\frac14$,
$$
c\,(1-t)^{-1/4}\le\norm{\nabla u(t)}_{L^2}\le C\,(1-t)^{-1/4},\qquad
\norm{\nabla(u-u^*)(t)}_{L^2}\le C\,(1-t)^{\kappa-\frac14}.
$$ {#eq-prof-rate}
There is also a smooth unforced flow on $\TT^3$ that blows up at a time $T\in(0,1]$ with the same rate.
::::
:::: plain
A perfect repeating singularity can be trimmed to a flow that starts smooth, with finite energy and compact support, and whose unforced evolution still blows up. Near the end the trimmed flow and the perfect one agree better and better, relative to their size.
::::
:::: why
With the profile, both Clay breakdown alternatives would follow in unforced form, since $f=0$ is allowed. It would also refute the global regularity statements (A) and (B). All of this rests on the hypothesis.
::::
:::: idea
Look at the difference between the trimmed flow and the perfect flow once per period, in the zooming frame. The zoom shrinks almost every difference. The few that grow are removed by a choice of the starting data.
::::
:::: sketch {source="alpoge-buckmaster-2026" loc="Theorem 1.1, Propositions 2.1, 2.2, 4.3, Lemma 4.8"}
Cut $u^*(0)$ to a large ball by [[t-prof-cutoff]], which makes a small error in $\Hdot^1$. Linearize the unforced equations around $u^*$ and follow the error over one period. [[t-prof-spectrum]] shows that only finitely many directions fail to shrink. [[prof-steering]] solves the linear problem with a decaying solution after a correction $\gamma$ of the data in a finite-dimensional space. A contraction argument adds the quadratic term. The solution starts from $u_0=\bar u+\gamma$, which is smooth with compact support, and stays within $C(1-t)^{\kappa-1/4}$ of $u^*$. Since $\norm{\nabla u^*}_{L^2}$ is exactly of order $(1-t)^{-1/4}$, the rate follows. The torus is treated in [[prof-torus]].
::::
:::: lean {decl="Breakdown.breakdown_on_space" file="Solution.lean"}
Lean proves that a profile gives breakdown. The theorem has the form `breakdown_on_space (h : PeriodicSimilarityProfileExists) : BreakdownOnSpace`, so the profile enters as an assumption. The conclusion covers every $\nu>0$, has no force term, and does not record the rate. The companion `Breakdown.breakdown_on_torus` in the same file has the same hypothesis and concludes unforced breakdown on the torus.
::::
:::: used
[[t-cert-corollary]] combines this theorem with a certificate for the profile. [[two-routes-and-the-record]] lists what the Lean part does and does not establish.
::::
:::::

## Cutting to finite energy {#prof-cutoff}

A velocity field cannot simply be multiplied by a cutoff, since the product would no longer be divergence-free. The remedy is the one used in route one. Write the field as a curl and cut the potential.

::: lemma {#t-prof-cutoff title="Cutting a profile without creating divergence"}
Let $v=u^*(\cdot,0)$, let $\eta$ be a smooth cutoff that equals one on $\abs{x}\le\frac12$ and zero for $\abs{x}\ge1$, and put
$$
A(x)=\int_0^1\sigma\,v(\sigma x)\times x\,\dd\sigma,\qquad \bar u=\curl\bigl(\eta(x/r)A\bigr).
$$ {#eq-prof-potential}
Then $\bar u$ is smooth and divergence-free, equals $v$ on $\abs{x}\le r/2$, and vanishes for $\abs{x}\ge r$. For $r\ge1$,
$$
\norm{\bar u-v}_{\Hdot^1}\le C\,r^{-1/2},\qquad \norm{\bar u}_{L^2}\le C\,r^{1/2}.
$$ {#eq-prof-cutoff}
:::

::: proof
For divergence-free $v$ one checks that $\curl A=\int_0^1\frac{\dd}{\dd\sigma}\bigl(\sigma^2v(\sigma x)\bigr)\dd\sigma=v$. This gives the first three properties. From $\abs{v}\le C(1+\abs{x})^{-1}$ we get $\abs{A}\le C$ and, with the bounds on derivatives, $\abs{\nabla(\bar u-v)}\le C\abs{x}^{-2}$ for $\abs{x}\ge r/2$, while the difference is zero inside. Hence
$$
\norm{\bar u-v}_{\Hdot^1}^2\le C\int_{r/2}^\infty\rho^{-4}\rho^2\,\dd\rho\le\frac{C}{r},\qquad
\norm{\bar u}_{L^2}^2\le C\int_0^r\frac{\rho^2\,\dd\rho}{(1+\rho)^2}\le C\,r .
$$
:::

So the energy is finite for every $r$, and the error in $\Hdot^1$ is as small as we like. The energy grows with $r$, which does no harm. Clay's conditions ask for finite energy and set no limit on it.

## A frame in which errors shrink {#prof-frame}

Small at time zero is not enough. The error must remain small compared with $u^*$, whose size grows like $(1-t)^{-1/4}$. Let $v=u-u^*$. Subtracting the two unforced equations gives
$$
\partial_tv-\Delta v+\Leray\bigl[(u^*\cdot\nabla)v+(v\cdot\nabla)u^*+(v\cdot\nabla)v\bigr]=0 .
$$ {#eq-prof-perturbation}
To compare the error with the size of $u^*$, magnify it after each period by the zoom
$$
(D_\lambda v)(x)=\lambda^{1/2}\,v(\lambda^{1/2}x).
$$ {#eq-prof-zoom}

::: steps
1. The gradient of $D_\lambda v$ is $\lambda\,(\nabla v)(\lambda^{1/2}x)$.
2. Square, integrate, and change variables. The volume contributes $\lambda^{-3/2}$, so
$$
\norm{D_\lambda v}_{\Hdot^1}^2=\lambda^2\lambda^{-3/2}\norm{v}_{\Hdot^1}^2=\lambda^{1/2}\norm{v}_{\Hdot^1}^2 .
$$
3. Therefore
$$
\norm{D_\lambda v}_{\Hdot^1}=\lambda^{1/4}\norm{v}_{\Hdot^1}=e^{-\Per/4}\norm{v}_{\Hdot^1}.
$$ {#eq-prof-contract}
:::

This is the gain that drives the proof. An error that only diffused would lose the factor $e^{-\Per/4}$ in each period of the zooming frame, because its $\Hdot^1$ norm does not grow while that of $u^*$ does. In the paper's data $\Per\approx0.36$, so the factor is about $0.914$. Lengths shrink by $e^{-\Per/2}\approx0.84$ in each period, which is our arithmetic.

## The return map {#prof-return}

Errors do more than diffuse. The flow $u^*$ stretches and carries them. To see the total effect of one period, drop the quadratic term in [[eq-prof-perturbation]], start from $\chi\in\Hdot^1$, solve up to $t_1=1-\lambda$, and return to the original picture by zooming and turning back. This defines the *return map*
$$
\Mono\chi=\rho_R^{-1}D_\lambda\,h_\chi(t_1),
$$ {#eq-prof-return}
where $h_\chi$ is the solution of the linear equation and $\rho_R$ is the action of $R$ on vector fields. Because $u^*$ repeats, the same map describes every later period. After $n$ periods the rescaled error is $\Mono^n\chi$, up to the quadratic term.

::::: card {#t-prof-spectrum kind="lemma" title="Given a profile, only finitely many directions fail to shrink" source="alpoge-buckmaster-2026"}
:::: statement
Let $\Mono$ be the return map of a periodic similarity profile for the unforced equations. Then
$$
\Mono=\rho_R^{-1}D_\lambda e^{t_1\Delta}+\text{a compact operator on }\Hdot^1 ,
$$ {#eq-prof-compact}
and the first term has norm at most $e^{-\Per/4}$. For every $\Theta\in(e^{-\Per/4},1)$ only finitely many eigenvalues of $\Mono$ satisfy $\abs{z}\ge\Theta$. Each has finite multiplicity, and there is no other spectrum there.
::::
:::: plain
After one period of the zooming frame almost every small error is smaller than before. The exceptions form a space of finite dimension.
::::
:::: why
A finite list of dangerous directions can be handled by a finite list of parameters in the data. An infinite list could not, and the trimmed flow might then leave the singular one.
::::
:::: idea
A compact operator behaves almost like a matrix. Adding one to a contraction can create only finitely many large eigenvalues.
::::
:::: proof {collapsed}
**The free part.** The heat flow does not increase the $\Hdot^1$ norm, and $\rho_R$ preserves it. By [[eq-prof-contract]] the norm of $\rho_R^{-1}D_\lambda e^{t_1\Delta}$ is at most $\lambda^{1/4}=e^{-\Per/4}$.

**The difference is compact.** By Duhamel's formula the difference applied to $\chi$ equals
$$
2\rho_R^{-1}D_\lambda\int_0^{t_1}K(t_1-t')\bigl(u^*(t'),h_\chi(t')\bigr)\,\dd t',
$$ {#eq-prof-duhamel}
where $K(t_1-t')$ is the heat flow over the time $t_1-t'$ applied to the symmetric quadratic term, with norm at most $C(t_1-t')^{-3/4}$ as a bilinear map on $\Hdot^1$. Let $\chi_k$ converge weakly to zero in $\Hdot^1$. The linear flow is continuous, so $h_{\chi_k}(t')$ converges weakly to zero for each $t'$. For fixed $t'<t_1$ the operator $K(t_1-t')(u^*(t'),\cdot)$ is compact, since $u^*$ decays at infinity and the heat flow smooths. A compact operator turns weak convergence into strong convergence, so the integrand tends to zero in $\Hdot^1$ for each $t'<t_1$. It is bounded by $C(t_1-t')^{-3/4}$, which is integrable. By dominated convergence the integral tends to zero in norm. An operator on a Hilbert space that sends weakly null sequences to null sequences is compact.

**The spectrum.** The essential spectrum does not change when a compact operator is added, by Weyl's theorem in the form that suits operators which need not be self-adjoint. The free part has spectral radius at most $e^{-\Per/4}$. So outside that disk the spectrum of $\Mono$ consists of isolated eigenvalues of finite multiplicity, which can only accumulate at the circle $\abs{z}=e^{-\Per/4}$. Since $\Mono$ is bounded, only finitely many lie in $\abs{z}\ge\Theta$.
::::
:::: used
Choose $\Theta$ so that no eigenvalue has $\abs{z}=\Theta$. The Riesz projection onto the part $\abs{z}>\Theta$ then has finite rank, and [[prof-steering]] treats that part separately.
::::
:::::

::: figure {#f-prof-spectrum viz="ns-monodromy-spectrum" height="500"}
Given a profile, all but finitely many errors of the trimmed unforced flow shrink in each period, and steering the initial data removes the rest. The eigenvalues shown are a toy.

```vizspec
Purpose: show why a finite number of adjustments is enough.
Scene: left, the complex plane with a thin unit circle, a solid blue disk of radius exp(-S/4) for the essential
  part, and a violet circle of radius Theta. Twelve toy eigenvalues in conjugate pairs are drawn as dots, teal
  when inside the violet circle and red when outside. Right, a strip of curves |z|^n for n = 0..40 on a log axis,
  one per eigenvalue, with the violet envelope Theta^n above the decaying ones.
Controls: sliders Theta in (exp(-S/4), 1) and S in [0.2, 2], with a mark at 0.36 where the disk has radius 0.914.
  Drag a dot and its partner follows. Toggle "steer".
Motion: a marker moves along n and the curves draw themselves. With "steer" off the red curves decay too slowly
  or grow. With "steer" on they fade to thin outlines and only curves below the envelope remain.
Reader takeaway: the zoom handles infinitely many directions, and the data handle the few that are left.
Data: toy eigenvalues. Readout of the number of steered directions and of kappa = -log(Theta) / S.
Still: Theta = 0.96, S = 0.36, and steering on. Phone: the strip moves below the plane.
```
:::

## Steering the few that grow {#prof-steering}

Some growing directions are always present. Shifting the singular point or the singular time of $u^*$ gives another exact solution, and in the zooming frame of the original one the difference grows. The proof does not need to know the list. It is like steering a car along a ridge, except that all the steering happens once, in the initial data, and never during the flow.

::: example
Take one direction with factor $\mu$, $\abs{\mu}>1$, and a known disturbance $f_n$ with $\abs{f_n}\le\Theta^n$ where $\Theta<1$. The errors obey
$$
\chi_{n+1}=\mu\chi_n+f_n .
$$ {#eq-prof-toy}
From a general start $\chi_n$ grows like $\mu^n$. Solve backward from $n=\infty$ instead,
$$
\chi_n=-\sum_{k\ge n}\mu^{n-k-1}f_k,\qquad \abs{\chi_n}\le\frac{\Theta^n}{\abs{\mu}-\Theta}.
$$ {#eq-prof-backward}
This solution decays. It belongs to exactly one starting value $\chi_0=-\sum_k\mu^{-k-1}f_k$. One bad direction costs one condition on the data.
:::

The full proof does the same with $\Mono$. On the part with $\abs{z}<\Theta$ the recursion is solved forward. On the finite-dimensional part it is solved backward. The adjustment of the data is a vector $\gamma$ in a fixed finite-dimensional space of smooth, compactly supported, divergence-free fields, which can be chosen because such fields are dense. The result is measured in the norm
$$
\norm{v}_\kappa=\sup_{0\le t<1}(1-t)^{\frac14-\kappa}\norm{v(t)}_{\Hdot^1},\qquad \lambda^\kappa=\Theta .
$$ {#eq-prof-weighted}
A finite value says that $v$ is smaller than $u^*$ by the factor $(1-t)^\kappa$. Since $\Theta>\lambda^{1/4}$, we have $\kappa<\frac14$.

::: symbols
| Symbol | What it is | Kind | Where it lives |
|---|---|---|---|
| $\Per$ | period of the profile in $s$ | number | $(0,\infty)$ |
| $\lambda$ | $e^{-\Per}$, the time ratio of one period | number | $(0,1)$ |
| $R$ | turn after one period | isometry | $O(3)$ |
| $\Mono$ | return map | bounded linear operator | $\Hdot^1\to\Hdot^1$ |
| $\Theta$ | decay factor per period that we ask for | number | $(e^{-\Per/4},1)$ |
| $\kappa$ | gain over the size of $u^*$ | exponent | $(0,\frac14)$ |
| $\gamma$ | correction of the initial data | vector field | finite-dimensional space |
:::

## Adding the quadratic term {#prof-fixed-point}

The linear problem now has a solution operator that is bounded in the norm $\norm{\cdot}_\kappa$. Put the quadratic term on the right side and iterate.

::: proposition {#t-prof-space title="Given a profile, the trimmed unforced flow on space"}
Suppose that a periodic similarity profile exists. For every sufficiently large $r$ there is a correction $\gamma$ in the finite-dimensional space, with norm at most $Cr^{-1/2}$, such that the unforced flow from $u_0=\bar u+\gamma$ satisfies [[eq-prof-rate]].
:::

::: sketch {source="alpoge-buckmaster-2026" loc="Proposition 2.1, Lemma 4.8"}
Let $G$ be the linear solution operator, including the choice of $\gamma$, with bound $C_R$. We look for a fixed point of $v\mapsto G(\text{data error})+G(\text{quadratic term of }v)$. The quadratic term is small in the weighted norm when $v$ is, since a product of two factors $(1-t)^{\kappa-\frac14}$ is better than one such factor paired with $(1-t)^{-\frac14}$. So the map sends a small ball into itself and is a contraction there once the data error $Cr^{-1/2}$ is below a fixed threshold. The fixed point $v$ gives $u=u^*+v$. Its initial value is $\bar u+\gamma$. Before time one the $\Hdot^1$ norm of $u$ stays bounded on each interval $[0,T]$, which keeps the unforced flow smooth there, and its energy is at most the initial energy by [[eq-en-bound]].
:::

At time one the lower bound in [[eq-prof-rate]] is what makes this a singularity. The growth $(1-t)^{-1/4}$ is also the slowest that any singular flow can have, by [[eq-en-rate]]. The construction is stable in a limited sense. Data near $u_0$ also lead to unforced blow-up, provided that they satisfy finitely many conditions.

## The torus is a large box {#prof-torus}

On the torus the profile meets its own periodic copies. The trick is to make the box so large that the copies hardly matter.

::: proposition {#t-prof-torus title="Given a profile, unforced blow-up on the torus"}
Suppose that a periodic similarity profile exists. For every sufficiently small $T>0$ there is a smooth unforced flow on $\TT^3$ that blows up at time $T$ at the rate $(T-t)^{-1/4}$ in $\Hdot^1$.
:::

::: sketch {source="alpoge-buckmaster-2026" loc="Proposition 2.2, Lemmas 6.1 and 6.2"}
Work first on a torus of side $L=T^{-1/2}$ with singular time one. Cut the profile flow at radius $L/8$ as in [[eq-prof-potential]] and repeat it periodically. The result solves the unforced periodic equations up to an error of order $L^{-1/2}$, which comes from the cut and from the pressure of the distant copies. The return map on the large torus is close to the one on $\RR^3$, so the same finite set of directions can be steered. The contraction argument gives an unforced flow that is singular at time one. The zoom symmetry then shrinks the side $L$ to $1$ and the singular time from $1$ to $L^{-2}=T$.
:::

::: aside
The Lean theorem for the torus excludes even a smooth periodic velocity whose pressure is not periodic. This is stronger than what the corrected Clay statement asks for. See [[eq-clay-galilean]] for the reason why the pressure matters.
:::

::: recap
- A periodic similarity profile gives an exact unforced flow $u^*$ that blows up at time one, but its energy is infinite.
- Cutting the vector potential gives compactly supported data with an error $O(r^{-1/2})$ in $\Hdot^1$.
- In the zooming frame the $\Hdot^1$ norm of an error shrinks by $e^{-\Per/4}$ per period, up to a compact effect of the flow. Only finitely many directions fail to shrink.
- A finite-dimensional correction of the data removes those directions, and a contraction argument handles the quadratic term.
- Given a profile, there is unforced blow-up on $\RR^3$ and on $\TT^3$ with $\norm{\nabla u}_{L^2}$ of order $(1-t)^{-1/4}$. Lean checks this implication.
- Whether the profile exists is a separate question, and the next chapter takes it up.
:::
