---
id: canonical-neighborhoods
title: What a singularity looks like
part: 3
summary: After this chapter you can define reduced distance and reduced volume, list the ancient solutions that can appear in dimension three, and state precisely what the space looks like near every point of high curvature.
needs: [entropy]
---

::: plain
We now know that a magnified singularity is never too thin. Here Perelman turns this into a complete description. He measures the cost of traveling backward in time through the moving space, and from that cost he builds a second quantity with one direction. It leads to a short list of possible limits. The conclusion is that wherever curvature is high, the space looks like a round tube, like the rounded end of a tube, or like a small closed piece whose topology is known.
:::

Surgery is a local operation. To cut a neck, one must know that there is a neck, and one must know it at every place where the curvature is about to blow up, not only at the worst point. This chapter follows sections 7, 8, 11, and 12 of the first paper [@perelman-entropy], together with the first section of the second [@perelman-surgery].

## The cost of going back in time {#s-cn-length}

Fix a point $p$ and a time $t_0$. Let $\tau = t_0 - t$ measure time backward from there. In a fixed space the distance from $p$ to $q$ is the length of the cheapest path. In a space that moves, a path should be allowed to use time as well. How much should it cost?

:::: definition {#d-cn-length title="L-length, reduced distance, and reduced volume"}
For a curve $\gamma(\tau)$, $0 \le \tau \le \bar\tau$, with $\gamma(0) = p$, let
$$
\cL(\gamma) = \int_0^{\bar\tau}\sqrt\tau\,\Bigl(R(\gamma(\tau), \tau) + \abs{\dot\gamma(\tau)}^2\Bigr)\dd\tau,
$$ {#eq-cn-length}
where $R$ and the norm are those of the metric at backward time $\tau$. Let $L(q, \bar\tau)$ be the infimum over curves that end at $q$. The *reduced distance* and the *reduced volume* are
$$
\ell(q, \tau) = \frac{L(q, \tau)}{2\sqrt\tau}, \qquad \Vred(\tau) = \int_M\tau^{-n/2}\,e^{-\ell(q, \tau)}\,\dd V_\tau(q).
$$ {#eq-cn-reduced-volume}
::::

The integrand charges for speed, and it charges for passing through regions of high scalar curvature. The weight $\sqrt\tau$ makes the start free, in the sense that a curve may leave $p$ at infinite speed. It also gives $\ell$ no units, so that $\ell$ and $\Vred$ do not change under magnification.

::: example
In flat $\RR^n$ the cheapest curve to $q$ is $\gamma(\tau) = 2\sqrt\tau\,v$, where $v$ is a fixed vector. It has $\abs{\dot\gamma}^2 = \abs{v}^2/\tau$, so $\cL = \int_0^{\bar\tau}\abs{v}^2\tau^{-1/2}\,\dd\tau = 2\sqrt{\bar\tau}\,\abs{v}^2$ and
$$
\ell(q, \tau) = \abs{v}^2 = \frac{\abs{q}^2}{4\tau}.
$$
This is the exponent of the heat kernel. The integral of a bell curve gives $\Vred(\tau) = (4\pi)^{n/2}$ for every $\tau$. In dimension 3 this number is $44.547$.
:::

So $\tau^{-n/2}e^{-\ell}$ is a stand-in for the heat kernel on a moving space. It is made from paths alone. That makes it local in a way in which the entropy was not, and it can be used on a space that is not closed.

## A second quantity with one direction {#s-cn-volume}

::::: card {#t-cn-reduced-volume kind="theorem" title="Looking further back never increases the reduced volume" source="perelman-entropy"}
:::: statement
Let $g$ be a Ricci flow on a closed $n$-manifold, or a complete one with bounded curvature, and let $\tau = t_0 - t$. For each base point $p$ the reduced volume $\Vred(\tau)$ is nonincreasing in $\tau$. It tends to $(4\pi)^{n/2}$ as $\tau \to 0$. If it is constant on an interval, the flow there is a gradient shrinking soliton. Moreover, for every $\tau$ there is a point $q$ with
$$
\ell(q, \tau) \le \frac n2.
$$ {#eq-cn-half-n}
::::
:::: plain
Stand at one moment and look into the past. The amount of space that can be reached cheaply, measured in the right units, gets smaller or stays equal the further back you look. Yet at every past moment there is some place that is cheap to reach.
::::
:::: why
It gives a second proof that flows do not collapse, and unlike the first proof it survives surgery. It also shows what an ancient solution looks like in its distant past.
::::
:::: idea
This is the Bishop-Gromov comparison theorem, moved to space and time. There one follows geodesics from a point and shows that the volume they sweep, divided by the flat volume, falls. Here one follows the cheapest space-time curves. The term $R$ in the cost is chosen so that all error terms cancel.
::::
:::: sketch {source="perelman-entropy" loc="section 7"}
*The curves.* Let $X = \dot\gamma$. A minimizer of [[eq-cn-length]] satisfies the geodesic equation
$$
\nabla_XX - \tfrac12\nabla R + \tfrac{1}{2\tau}X + 2\Ric(X, \cdot) = 0,
$$
and $\sqrt\tau X$ has a limit $v$ as $\tau \to 0$. So the curves are labeled by vectors $v$ in the tangent space at $p$. Let $J(v, \tau)$ be the Jacobian of the map that sends $v$ to $\gamma_v(\tau)$. In flat space $J = (2\sqrt\tau)^n$.

*The two rates.* Put
$$
H(X) = -R_\tau - \frac R\tau - 2\langle\nabla R, X\rangle + 2\Ric(X, X), \qquad K = \int_0^{\tau}\sigma^{3/2}H(X)\,\dd\sigma.
$$
Differentiating $R + \abs{X}^2$ along the curve with the geodesic equation gives an exact rate for $\ell$. The second variation of $\cL$ gives a bound for $J$. They are
$$
\frac{\dd\ell}{\dd\tau} = -\tfrac12\tau^{-3/2}K, \qquad \frac{\dd}{\dd\tau}\log J \le \frac{n}{2\tau} - \tfrac12\tau^{-3/2}K.
$$ {#eq-cn-rates}

*The cancellation.* Therefore
$$
\frac{\dd}{\dd\tau}\log\bigl(\tau^{-n/2}\,e^{-\ell}\,J\bigr) \le -\frac{n}{2\tau} + \tfrac12\tau^{-3/2}K + \frac{n}{2\tau} - \tfrac12\tau^{-3/2}K = 0.
$$
Now $\Vred(\tau)$ is the integral of $\tau^{-n/2}e^{-\ell}J$ over those vectors $v$ whose curve is still minimizing at $\tau$. This set of vectors only shrinks as $\tau$ grows, and the integrand falls for each of them. As $\tau \to 0$ the integrand tends to $2^ne^{-\abs{v}^2}$, whose integral is $(4\pi)^{n/2}$.

*The cheap point.* The function $4\tau\ell$ satisfies $(\partial_\tau + \Delta)(4\tau\ell) \le 2n$ in a weak sense. By the maximum principle $\min_q(4\tau\ell) - 2n\tau$ does not increase, and it starts at $0$. So $\min_q\ell \le n/2$.
::::
:::: example
For a round $S^3$ whose radius is $1$ at the base time, $r^2 = 1 + 4\tau$. The formula gives $\Vred = 44.42$ at $\tau = 0.1$, then $42.21$ at $1$, $38.18$ at $10$, and $36.23$ at $100$. It starts at the flat level $44.547$ and settles at $35.235$. That number is $(4\pi)^{3/2}e^{-0.2345}$, so the limit remembers the entropy of the shrinking sphere from the last chapter.
::::
:::: used
- [[t-cn-local]], which is the second proof of no local collapsing.
- [[t-cn-list]], through the distant past of an ancient solution.
- The bound [[eq-cn-half-n]] in the next chapter, where it lets the argument pass around the scars of surgery.
::::
:::::

:::: figure {#f-cn-reduced viz="pc3-reduced-volume" height="460"}
On a shrinking round three-sphere the reduced volume leaves the flat level $44.547$ and falls to $35.235$ as one looks further back.

```vizspec
Purpose: show the reduced distance as a cost, and the reduced volume as a quantity with one direction.
Scene: at left a shrinking round S^3 drawn backward as a widening cone of spheres, with a fan of gold L-geodesics from the base point. At right the reduced volume in violet on a log axis between two dashed levels.
Controls: a tau slider on a log scale from 0.001 to 1000. A drag of the endpoint q around the sphere, with a readout of l(q, tau).
Motion: the fan follows q. The curve leaves the Euclidean level and settles on the lower one. Reduced motion: tau = 1.
Reader takeaway: looking further back never increases the reduced volume, so a noncollapsed past is inherited.
Data: base time radius r_0 = 1, r^2 = 1 + 4 tau, and A = arctan(2 sqrt(tau)). For angular distance theta: l = (3 (sqrt(tau) - A/2) + theta^2/A) / (2 sqrt(tau)). Then the reduced volume is the integral over theta from 0 to pi of tau^(-3/2) e^(-l) 4 pi r^3 sin^2(theta). Checks: 44.42 at tau = 0.1, 42.21 at 1, 38.18 at 10, and 36.23 at 100. Levels 44.547 and 35.235. Along a geodesic the angle covered by backward time tau' is theta arctan(2 sqrt(tau'))/A.
```
::::

Here is how the reduced volume detects thin places. The test ball now needs gentle curvature for a short time into the past as well.

:::: theorem {#t-cn-local title="A second proof of noncollapsing, from the reduced volume" source="perelman-entropy"}
Let $g(t)$, $0 \le t < T < \infty$, be a Ricci flow on a closed manifold. There is $\kappa > 0$ such that every ball of radius $r \le \sqrt{T}/2$ at a time $t_0 \ge T/2$ on which $\abs{\Rm} \le r^{-2}$ holds throughout the time interval $[t_0 - r^2, t_0]$ has volume at least $\kappa r^n$.
::::

::: sketch {source="perelman-entropy" loc="section 7.3"}
Let $\varepsilon = \Vol(B)^{1/n}/r$, and suppose that it is very small. Compute $\Vred$ from the center of the ball at the short backward time $\tau = \varepsilon r^2$. Curves with $\abs{v} \le \tfrac12\varepsilon^{-1/2}$ are still in the ball. Together they contribute at most about $\tau^{-n/2}\Vol(B) = \varepsilon^{-n/2}\varepsilon^n = \varepsilon^{n/2}$. The faster curves contribute at most the tail of a bell curve, which is smaller still. So $\Vred(\varepsilon r^2) < 3\varepsilon^{n/2}$.

Now look back much further, to a fixed early time. By [[eq-cn-half-n]] there is a point at time about $T/4$ that is reached with $\ell \le n/2$. From there, all points of a small ball at time $0$ are reached at bounded cost. So $\Vred$ at time $0$ is at least a constant $c > 0$ that depends only on $g(0)$ and $T$. By monotonicity $c \le \Vred(t_0) \le \Vred(\varepsilon r^2) < 3\varepsilon^{n/2}$, which bounds $\varepsilon$ from below.
:::

## The list of ancient solutions {#s-cn-kappa}

By [[t-en-limits]] every blow-up limit in dimension 3 belongs to the following class. The rest of the chapter depends on understanding it.

:::: definition {#d-cn-kappa title="ancient kappa-solution"}
An *ancient $\kappa$-solution* is a Ricci flow on $(-\infty, 0]$ such that each metric is complete, is not flat, has bounded nonnegative curvature, and is $\kappa$-noncollapsed on all scales.
::::

For an ancient solution with nonnegative curvature, a theorem of Hamilton, the *Harnack inequality*, says that for every vector field $X$
$$
R_t + 2\langle\nabla R, X\rangle + 2\Ric(X, X) \ge 0.
$$ {#eq-cn-harnack}
With $X = 0$ it says that $R$ never decreases at a point [@hamilton-harnack]. So curvature today bounds curvature at all earlier times. This one fact makes the past of these solutions tame.

What was such a solution like long ago? Choose for each large $\tau$ a point $q(\tau)$ with $\ell \le n/2$, and rescale the metric at that moment by $1/\tau$. Perelman shows that a subsequence converges, as $\tau \to \infty$, to a gradient shrinking soliton that is not flat [@perelman-entropy, §11.2]. The reduced volume is what drives this. It is monotone and bounded, so in the distant past it is almost constant, and constancy means a soliton. The limit is called the *asymptotic soliton*. In dimension 3 there are three kinds: the round $S^3$ and its quotients, the round cylinder $S^2 \times \RR$, and the quotient of the cylinder by a reflection.

From these ancestors the shapes themselves can be described. A last definition fixes the vocabulary. Rescale so that $R = 1$. The round cylinder with $R = 1$ has a two-sphere of radius $\sqrt2$, since $R = 2/r^2$ there.

:::: definition {#d-cn-neck title="neck, strong neck, and cap"}
Let $\varepsilon > 0$ be small. An *$\varepsilon$-neck* is a region that, after scaling to $R = 1$ at its center, is within $\varepsilon$ of the round cylinder $S^2 \times (-\tfrac1\varepsilon, \tfrac1\varepsilon)$ with $S^2$ of radius $\sqrt2$, together with many derivatives. It is a *strong* neck if the same is true for the evolving metrics over a unit of rescaled time before the present. An *$\varepsilon$-cap* is a region diffeomorphic to an open three-ball, or to $\RR P^3$ with a closed ball removed, in which every point outside some compact part is the center of an $\varepsilon$-neck.
::::

::: example
With $\varepsilon = 0.1$ the neck has length $20$ and sphere radius $1.41$, so it is about 7 diameters long. Half a unit of rescaled time ago its radius squared was $2 + 2\cdot\tfrac12 = 3$. A strong neck has $R(t) = 1/(1 - t)$ for $-1 \le t \le 0$, up to the error $\varepsilon$.
:::

:::: theorem {#t-cn-list title="Every point of a three-dimensional kappa-solution lies in a neck, a cap, or a closed piece" source="perelman-surgery"}
For every small $\varepsilon > 0$ there are constants $C_1$ and $C_2$ such that the following holds for every oriented three-dimensional ancient $\kappa$-solution, for every $\kappa$. Each point $x$ at each time has a neighborhood $B$ whose radius is at most $C_1R(x)^{-1/2}$ and which is one of the following.

1. A strong $\varepsilon$-neck with center $x$.
2. An $\varepsilon$-cap.
3. A closed manifold diffeomorphic to $S^3$ or $\RR P^3$.
4. A closed manifold of constant positive curvature.

In the first three cases $R$ on $B$ lies between $C_2^{-1}R(x)$ and $C_2R(x)$, and $\Vol B \ge C_2^{-1}R(x)^{-3/2}$. In all cases $\abs{\nabla R} \le \eta R^{3/2}$ and $\abs{R_t} \le \eta R^2$ with a universal constant $\eta$.
::::

::: sketch {source="perelman-surgery" loc="section 1; see also section 11 of the first paper"}
Suppose first that the solution is not compact. If some sectional curvature vanishes, Hamilton's strong maximum principle splits off a line locally, and the other factor is a two-dimensional $\kappa$-solution. The round shrinking $S^2$ is the only oriented one. So the solution is the cylinder or its quotient by a reflection. If all curvatures are positive, the space is diffeomorphic to $\RR^3$. Perelman proves that its *asymptotic volume ratio* is zero, which means that $\Vol B(r)/r^3 \to 0$ as $r \to \infty$. From this he derives that the set of all $\kappa$-solutions with $R = 1$ at the base point is compact, for a fixed $\kappa$. A sequence of points that goes to infinity then has a limit that splits off a line. So far out every point is the center of a neck, and what is left in the middle is a cap.

If the solution is compact, its asymptotic soliton is either round, and then the solution itself is round, or it is a cylinder. In the second case the solution is long in the past. It is made of necks and two caps, or it is a small closed piece, with topology $S^3$ or $\RR P^3$.

Finally the constants do not depend on $\kappa$, because one universal $\kappa_0$ works for all solutions except the round quotients. The estimates on derivatives follow from compactness, since at points with $R = 1$ a continuous quantity on a compact set is bounded.
:::

::: aside
The compact case with a cylinder in its past is not in the first paper. Perelman says in section 1 of the second paper that it was overlooked there, and he adds it. Examples exist: a long capsule that has been shrinking forever, more and more elongated in the past.
:::

Compare the list with Hamilton's. The cigar times a line is gone. In every remaining case we know how to act. A neck can be cut. A cap is a ball or a punctured $\RR P^3$. The closed pieces have known topology, and only $S^3$ among them is simply connected.

## Every point of high curvature {#s-cn-canonical}

The list describes limits. We need a statement about the flow itself, before the singularity, at every point where curvature is large and not only at a point where it is nearly the largest. This is the main theorem of the first paper as far as our problem is concerned.

::::: card {#t-cn-canonical kind="theorem" title="Where scalar curvature is high, the flow looks like a kappa-solution" source="perelman-entropy"}
:::: statement
Fix $\varepsilon > 0$, $\kappa > 0$, and a function $\varphi$ that controls negative curvature as in [[t-hp-hamilton-ivey]]. There is $r_0 > 0$ with the following property. Let $g(t)$, $0 \le t \le T$, be a Ricci flow on a closed 3-manifold with $T \geq 1$ that has curvature pinched by $\varphi$ and is $\kappa$-noncollapsed on scales less than $r_0$. If $t_0 \ge 1$ and $Q = R(x_0, t_0) \ge r_0^{-2}$, then the region
$$
\bigl\{(x, t) : \operatorname{dist}_{t_0}(x, x_0)^2 < (\varepsilon Q)^{-1},\ \ t_0 - (\varepsilon Q)^{-1} \le t \le t_0\bigr\},
$$ {#eq-cn-region}
after scaling by $Q$, is $\varepsilon$-close to the corresponding region of an ancient $\kappa$-solution.
::::
:::: plain
There is a threshold. At any point where curvature exceeds it, zoom in until the curvature there looks like $1$. You will see one of the shapes on the list, in the present and for a while into the past.
::::
:::: why
It turns a statement about limits into a map of the actual space. Combined with [[t-cn-list]] it says that every point with $R \ge r_0^{-2}$ is in a neck, in a cap, or in a closed piece of known type. That is what the surgeon needs to see.
::::
:::: idea
Argue by contradiction, and choose the bad point well. If the theorem fails, there are bad points with higher and higher curvature. Among them choose one such that all points nearby with much higher curvature are good. Zoom in there. The good points control the surroundings, so a limit exists and is a $\kappa$-solution, and then the bad point was good after all.
::::
:::: sketch {source="perelman-entropy" loc="section 12.1"}
Take flows and bad points $(x_k, t_k)$ with $Q_k = R(x_k, t_k) \to \infty$, chosen so that points with $R \ge 2Q_k$ in a large region of space-time before $(x_k, t_k)$ satisfy the conclusion. Rescale by $Q_k$.

*Step 1. Control for a short time and distance.* At good points the derivative estimates of [[t-cn-list]] hold. They imply that around any point curvature stays below a fixed multiple of its value there plus $Q_k$, in a small region of space and time.

*Step 2. Bounded curvature at bounded distance.* Suppose that in the rescaled metrics curvature became unbounded at a finite distance from $x_k$. Along a shortest path toward that place all points are good and are centers of necks, and the necks become thinner and thinner. In the limit one finds a nonnegatively curved space with a point at which it looks like a cone. A piece of a cone that is not flat cannot be the final moment of a Ricci flow with nonnegative curvature, by Hamilton's strong maximum principle. So this does not happen.

*Step 3. A limit at the last moment.* Curvature is bounded on each ball. Noncollapsing gives a lower bound on the injectivity radius, so the rescaled spaces converge to a complete space, which has nonnegative curvature by pinching. If its curvature were unbounded, it would contain a sequence of thinner and thinner necks going to infinity. An open manifold of nonnegative curvature cannot contain them.

*Step 4. The limit extends to the past.* By step 1 it extends for a short time. The Harnack inequality [[eq-cn-harnack]] bounds curvature backward, and distances change in a controlled way, so the extension never has to stop. The limit is an ancient $\kappa$-solution. For large $k$ this contradicts the choice of $x_k$ as bad.
::::
:::: example
On the dumbbell of the last part, let the waist have radius $a = 0.01$, so that $R \approx 2/a^2 = 20000$. With $\varepsilon = 0.1$, the region in [[eq-cn-region]] reaches a distance of $(0.1 \cdot 20000)^{-1/2} \approx 0.022$ and goes back in time by $0.0005$. In this small region the tube looks like a cylinder. On the bells, where $R$ may be about $6$, the theorem says nothing.
::::
:::: used
- The cutting of necks in the next chapter.
- The claim there that each piece that is thrown away is known.
::::
:::::

:::: figure {#f-cn-neck viz="pc3-neck-and-cap" height="460"}
Near a point of high curvature the space is a tube or the rounded end of a tube, and a smaller $\varepsilon$ asks for a longer match. The drawing tests only the radius of the tube, in place of the full definition.

```vizspec
Purpose: teach the two shapes that high-curvature regions can have, and what epsilon means.
Scene: a long tube with a rounded end. A gold probe point moves along it. Its neighborhood lights up in teal when it matches the neck model, and a bracket shows the cap when the point is near the end. A second, rescaled view at right always shows the probe point with R = 1.
Controls: drag the probe. An epsilon slider from 0.05 to 0.5. A toggle for the cap type, B^3 or punctured RP^3.
Motion: a smaller epsilon asks for a longer matching cylinder, so fewer points count as neck centers. Reduced motion: epsilon = 0.2, probe on the neck.
Reader takeaway: near high curvature the space is a tube, the end of a tube, or a small closed piece.
Data: model neck: S^2 of radius sqrt(2) (so R = 1) and length 2/epsilon. The tube profile is a smooth capped cylinder. A point is a neck center when the profile stays within epsilon of the model over the whole length. This is a radius test in place of the full definition, and the caption says so. The RP^3 cap is drawn with a cross-cap symbol at its tip.
```
::::

Every hypothesis of the theorem has been earned. Pinching comes from [[t-hp-hamilton-ivey]], and noncollapsing comes from [[t-en-no-collapse]]. Before the first singular time the theorem applies to any closed 3-manifold. After a surgery the hypotheses must be proved again, because the past is no longer smooth. That is the difficulty of the next chapter.

::: warning
The section that follows this theorem in the first paper contains a statement, Theorem 12.2, that is not correct as printed. Perelman says so in the second paper and gives a corrected version there [@perelman-surgery, §6.2]. It extends a curvature bound from one ball to larger distances, and it is used for the behavior of the flow as $t \to \infty$, which matters for geometrization. The proof of the Poincare conjecture does not need it. Detailed expositions of all of these steps are in [@kleiner-lott] and [@morgan-tian].
:::

::: recap
- The reduced distance $\ell$ is the cost of the cheapest path back in time, and it plays the part of $\abs{q}^2/(4\tau)$ ([[d-cn-length]]).
- The reduced volume never increases as one looks further back, and at every past time some point has $\ell \le n/2$ ([[t-cn-reduced-volume]]). This gives a second proof of noncollapsing ([[t-cn-local]]).
- An ancient $\kappa$-solution is what a blow-up limit must be ([[d-cn-kappa]]). In dimension 3 each of its points lies in a neck, a cap, or a closed piece of known topology ([[t-cn-list]]).
- The same is true in the flow itself at every point where $R$ exceeds a threshold ([[t-cn-canonical]]).

The space can now be cut. The next chapter shows how, and why the cutting ends.
:::
