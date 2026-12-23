---
id: surgery
title: Cutting and continuing
part: 3
summary: After this chapter you can describe one surgery step by step, say what it does to the topology, and explain why only finitely many surgeries happen in finite time and why the flow can always go on.
needs: [canonical-neighborhoods]
---

::: plain
When a thin tube is about to close, stop the flow. Cut the tube where it is almost perfectly round, sew a rounded cap onto the open end, throw away the tiny pieces whose shape is already known, and let the flow run again. Each cut undoes a gluing of a kind we understand. Each cut also removes a definite amount of volume, so in a finite time there can be only finitely many. The hard part is to show that after a cut everything we knew about the flow is still true.
:::

The idea of surgery is Hamilton's. He carried it out in 1997 for a class of 4-manifolds [@hamilton-1997]. Perelman's second paper [@perelman-surgery] carries it out for every closed oriented 3-manifold. It also notes that an argument in the 1997 paper contains an unjustified statement, and Perelman's construction avoids that point by the use of two scales. We follow sections 2 to 5 of the second paper. This is the most technical part of the proof, and our account is a map of it, with full proofs where they are short.

## The space at the first singular time {#s-su-singular}

Let $g(t)$ be a Ricci flow on a closed oriented 3-manifold $M$ that becomes singular at time $T$. In many places nothing happens at that time. Let $\Omega$ be the set of points at which curvature stays bounded as $t \to T$. It is an open set, and on it the metrics converge smoothly to a limit metric $\bar g$. Outside $\Omega$ curvature goes to infinity.

If $\Omega$ is empty, curvature is high everywhere just before $T$. By [[t-cn-canonical]] and [[t-cn-list]] every point then lies in a neck, a cap, or a closed piece. Such neighborhoods can only be strung together in a few ways, and the result is that $M$ is a quotient of the round $S^3$, or $S^2 \times S^1$, or $\RR P^3 \csum \RR P^3$. In this case we know the manifold and stop.

If $\Omega$ is not empty, look at the part where curvature is moderate. Choose a small number $\rho > 0$ and let
$$
\Omega_\rho = \{x \in \Omega : \bar R(x) \le \rho^{-2}\}.
$$ {#eq-su-omega}
This set is compact. Every point of $\Omega$ outside it is in a neck or a cap. Follow the necks from one to the next, and only the following shapes can arise.

:::: definition {#d-su-horn title="tube, horn, and capped horn"}
An *$\varepsilon$-tube* is a region diffeomorphic to $S^2 \times (0, 1)$ in which every point is the center of an $\varepsilon$-neck and curvature stays bounded at both ends. An *$\varepsilon$-horn* is such a region in which curvature stays bounded at one end and tends to infinity at the other. A *double $\varepsilon$-horn* has curvature tending to infinity at both ends. A *capped $\varepsilon$-horn* is a cap whose end has curvature tending to infinity.
::::

Think of a horn as the bell of a trumpet read backward. It starts at the wide end, on the boundary of $\Omega_\rho$, and narrows to radius zero. Volume considerations show that only finitely many components of $\Omega$ meet $\Omega_\rho$, and each of them has finitely many horns. The other components are double horns, capped horns, or closed pieces. All of those have high curvature throughout, and none contains topology that we do not know.

::: example
In the dumbbell of [[s-hp-neckpinch]] the set $\Omega$ at the pinch is the sphere without its waist sphere. It has two components, one for each bell. Each is an open ball that ends in one horn. Give each horn a cap, and there are two three-spheres.
:::

## Where to cut {#s-su-cut}

A horn consists of $\varepsilon$-necks. But an $\varepsilon$-neck with a fixed $\varepsilon$ is not good enough to cut. Every cut introduces an error, and there may be many cuts, so the errors must be made as small as we like. Perelman's observation is that a horn becomes more perfect as one goes further in.

:::: lemma {#t-su-horn title="Deep in a horn there are necks as perfect as desired" source="perelman-surgery"}
For every $\delta > 0$ there is $h$ with $0 < h < \delta\rho$ such that the following holds. Let $x$ be a point in an $\varepsilon$-horn whose wide end lies in $\Omega_\rho$, and suppose that $\bar R(x) \geq h^{-2}$. Then $x$ is the center of a strong $\delta$-neck. The number $h$ depends on $\delta$, $\rho$, and the pinching function only.
::::

::: sketch {source="perelman-surgery" loc="section 4.3"}
If not, there are horns with points $x_k$ where $\bar R(x_k) \to \infty$ and which are not centers of strong $\delta$-necks. Rescale so that $R = 1$ at $x_k$. As in the proof of [[t-cn-canonical]], curvature is bounded at bounded distance, so there is a limit. It has nonnegative curvature. From $x_k$ one can travel a long way in both directions, toward the wide end and toward the narrow end, and the rescaled distance to each tends to infinity. So the limit has two ends. A complete space of nonnegative curvature with two ends contains a line, and by the splitting theorem it is a product $N \times \RR$. The limit extends to an ancient solution, so $N$ is the round $S^2$. Hence $x_k$ is the center of a strong $\delta$-neck for large $k$.
:::

There are now three scales. Canonical neighborhoods exist where $R \ge r^{-2}$. The set that we keep is defined by $\rho = \delta r$. The cut is made at the curvature $R = h^{-2}$, so that the sphere we cut along has radius about $\sqrt2\,h$, and
$$
h < \delta\rho = \delta^2r.
$$ {#eq-su-scales}
We call $h$ the *surgery scale*. With $\delta = 0.01$, the cut sphere is more than $7000$ times smaller than the scale $r$ at which necks begin to form.

## The cap {#s-su-cap}

What should be sewn on? The best cap is one whose future we can compute. Take a half-infinite round cylinder with $R = 1$ and close its end with a smooth, rotationally symmetric cap of positive curvature. This is a fixed metric on $\RR^3$. The Ricci flow that starts from it is called the *standard solution*.

:::: theorem {#t-su-standard title="The capped half-cylinder has a unique flow, and it lasts for unit time" source="perelman-surgery"}
The standard solution exists for $0 \le t < 1$ and no longer. It is unique among complete solutions with bounded curvature on closed subintervals, and it is rotationally symmetric. There is a constant $c > 0$ with
$$
\Rmin(t) \ge \frac{c}{1 - t}.
$$ {#eq-su-standard}
Every point with large enough curvature or late enough time has a canonical neighborhood, a neck or a cap.
::::

The lifetime has an easy explanation. Far from the cap, the space is a cylinder of radius $\sqrt2$. A cylinder has $r^2 = 2 - 2t$ and is gone at $t = 1$. That a flow starts at all from a complete metric with bounded curvature is a theorem of Shi [@shi-1989]. Perelman shows that the cap neither dies earlier than the cylinder nor outlives it. After a surgery at scale $h$ the new cap behaves for a time of about $h^2$ like this standard solution, scaled down.

## One surgery {#s-su-step}

:::: definition {#d-su-surgery title="surgery with parameter delta at a singular time"}
Given $\Omega$ with its limit metric $\bar g$ at a singular time, and scales $r$, $\rho = \delta r$, and $h$ as in [[t-su-horn]], do the following.

1. Discard every component of $\Omega$ that contains no point of $\Omega_\rho$.
2. In every horn of the remaining components, find the center $x$ of a strong $\delta$-neck with $\bar R(x) = h^{-2}$.
3. Cut along the middle two-sphere of that neck, and remove the narrow side.
4. Glue in a cap that is close to the cap of the standard solution, scaled by $h$. Bend the metric slightly near the cut, so that the pinching inequality [[eq-hp-hamilton-ivey]] still holds.
5. Discard every component that is now close to a round quotient of $S^3$, since its future is known. Restart Ricci flow on what is left.

If $\Omega_\rho$ is empty, everything is discarded, and we say that the flow *becomes extinct*.
::::

:::: figure {#f-su-steps viz="pc3-surgery-steps" height="480"}
A surgery cuts each horn where it is almost exactly a round cylinder, so its effect on the topology is known. The drawing is schematic, and the scales are not in proportion.

```vizspec
Purpose: walk through one surgery in the order in which Paper II performs it.
Scene: a singular space: two bells joined by a double horn, a third bell that ends in a horn, and a small separate component. Horizontal reference marks give the scales r, rho, and h.
Controls: a stepper with 6 stops: singular time, keep Omega_rho, find the neck, cut, cap, resume. A slider for delta.
Motion: stop 2 fades the components that miss Omega_rho. Stop 3 slides a teal neck down each horn to radius h. Stop 4 draws a red cut along the middle sphere. Stop 5 brings in teal caps. Stop 6 lets the bells round out. A readout names the topological effect. Reduced motion: stop 5.
Reader takeaway: the cut is made where the space is almost exactly a round cylinder, so its effect on the topology is known.
Data: schematic, with the order h < delta rho, rho = delta r drawn on a broken log scale. Topology readout: a tube cut undoes a connected sum or an S^2 x S^1 handle, and a discarded piece is on the known list. The volume removed is at least of order h^3.
```
::::

We sum this up as *trim, cap, resume*. Notice that the cap is glued to the side that we keep. The narrow end of the horn is thrown away. Between the horn and its continuation before time $T$ there was a tube, and it is gone too.

## What a surgery does to the manifold {#s-su-topology}

The topological record is as important as the geometry. If we lose track of what was cut, extinction at the end tells us nothing about the beginning.

::::: card {#t-su-topology kind="proposition" title="The manifold before a surgery is a connected sum of the pieces after it" source="perelman-surgery"}
:::: statement
Let $M$ be the closed oriented manifold before a surgery, and let $M_1, \dots, M_k$ be the components after step 4, before any round component is discarded. Then $M$ is diffeomorphic to a connected sum of $M_1, \dots, M_k$, of finitely many copies of $S^2 \times S^1$ and $\RR P^3$, and of closed pieces from the list: quotients of the round $S^3$.

If $M$ is simply connected, so is every $M_j$, and every discarded piece is $S^3$. Then $M \cong M_1 \csum \dots \csum M_k$.
::::
:::: plain
Every cut undoes a gluing. Nothing is lost except pieces that we can name. If the space had no loops that catch on something, then none of the pieces has any, and every piece that was thrown away was a sphere.
::::
:::: why
It lets us run the film backward. If all the pieces are three-spheres at the end, then the space was a three-sphere at the start.
::::
:::: idea
Just before the singular time, the part of $M$ outside $\Omega_\rho$ is a union of tubes, caps, and small closed pieces. Replace each tube between two kept pieces by two caps, and you have undone a connected sum. A tube from a piece to itself is a handle $S^2 \times S^1$.
::::
:::: proof
*The general statement.* Shortly before time $T$, the complement of $\Omega_\rho$ in $M$ has high curvature, so it is covered by canonical neighborhoods. By the discussion in the first section it consists of finitely many regions of three kinds: tubes $S^2 \times [0, 1]$, caps, and entire closed components. The surgery removes these regions, up to collars of the form $S^2 \times [0, 1]$, and glues a ball onto each two-sphere that is left.

- *A cap that is a ball.* Removing a ball and gluing in a ball changes nothing. This uses the fact that every diffeomorphism of $S^2$ extends over the ball.
- *A cap that is $\RR P^3$ without a ball.* Replacing it by a ball splits off a summand $\RR P^3$.
- *A tube between two different pieces.* Replacing it by two balls undoes a connected sum, by [[d-wd-connected-sum]].
- *A tube that joins a piece to itself.* Replacing it by two balls splits off a summand $S^2 \times S^1$.
- *An entire closed component.* It is in the list for $\Omega$ empty, and those manifolds are sums of the listed pieces.

*The simply connected case.* The fundamental group of a connected sum is the free product of the groups of its summands. If the product is trivial, each factor is trivial. The groups of $S^2 \times S^1$ and $\RR P^3$ are $\ZZ$ and $\ZZ/2$, so these do not occur. A round quotient with trivial group is $S^3$, and by [[eq-wd-unit]] it may be dropped from the sum.
::::
:::: example
For the dumbbell, $M = S^3$ and there is one tube between two bells. The surgery gives $M_1 = M_2 = S^3$, and $S^3 \csum S^3 \cong S^3$. For a ring made of one bell and one tube from the bell to itself, the surgery gives $S^3$, and the record says $M \cong S^3 \csum (S^2 \times S^1) \cong S^2 \times S^1$.
::::
:::: used
- The last step of the proof, in the next chapter, where the film runs backward.
::::
:::::

## Only finitely many {#s-su-finite}

Could surgeries happen at times $T_1 < T_2 < \dots$ that pile up at a finite time? The answer is a volume count.

::::: card {#t-su-finite kind="proposition" title="In a finite time interval only finitely many surgeries occur" source="perelman-surgery"}
:::: statement
Let a Ricci flow with surgery be given on $[0, T]$, and suppose that every surgery in this interval has scale at least $h_{\min} > 0$. Then there is a constant $c > 0$ such that the number $N$ of cuts satisfies
$$
N \le \frac{\Vol(g(0))}{c\,h_{\min}^3}\Bigl(\frac{T + c_0}{c_0}\Bigr)^{3/2},
$$ {#eq-su-count}
where $c_0$ is the constant in the bound [[eq-ch-rmin]] for the initial metric.
::::
:::: plain
Each cut takes a bite of at least a fixed size out of the volume. The flow itself can make volume grow, but only at a limited rate. So the food runs out after finitely many bites.
::::
:::: why
Without it, the flow with surgery might never get past some finite time, and we could not say that the space becomes extinct.
::::
:::: idea
Multiply volume by a factor that offsets the largest possible growth. The product never increases, and each cut lowers it by a definite amount.
::::
:::: proof
Between surgeries $\frac{\dd}{\dd t}\Vol = -\int R\,\dd V \le -\Rmin\Vol$. By [[t-ch-rmin]] we have $\Rmin(t) \ge -\frac{3}{2(t + c_0)}$. A surgery does not harm this bound. The points that stay keep their curvature, and on a new cap $R$ is about $h^{-2}$ or larger, which is positive. So the bound holds for the whole flow with surgery, and
$$
\frac{\dd}{\dd t}\Bigl[(t + c_0)^{-3/2}\Vol\Bigr] \le 0
$$
at every time without surgery.

A cut at scale $h$ removes at least half of a $\delta$-neck, which has length about $h/\delta$ and cross-sections of area about $8\pi h^2$. The cap that is added has volume at most a constant times $h^3$. For small $\delta$ the first is much larger. So the volume drops by at least $c\,h^3$ for a universal $c > 0$, and $(t + c_0)^{-3/2}\Vol$ drops by at least $c\,h_{\min}^3(T + c_0)^{-3/2}$. The quantity starts at $c_0^{-3/2}\Vol(g(0))$ and stays nonnegative, so
$$
N \cdot c\,h_{\min}^3(T + c_0)^{-3/2} \le c_0^{-3/2}\Vol(g(0)).
$$
::::
:::: example
Take $\Vol(g(0)) = 100$, $c_0 = 1$, $T = 1$, $c = 1$, and $h_{\min} = 0.01$. The bound is $100 \cdot 10^6 \cdot 2^{3/2} \approx 2.8 \times 10^8$. This is not a realistic count. All that matters is that it is finite.
::::
:::: used
- [[t-su-existence]], which must also show that $h$ does not tend to $0$ in finite time.
- The induction backward in time, in the next chapter.
::::
:::::

## Why the flow can go on {#s-su-existence}

The volume count needs a positive lower bound for $h$ on each finite interval. By [[t-su-horn]] this follows if $\delta$ and $r$ stay bounded below. The number $r$ is the scale of canonical neighborhoods, and it came from [[t-cn-canonical]], which was proved for smooth flows that are noncollapsed. After a surgery the flow is not smooth, and the proof of noncollapsing has to be repeated. Here is the full statement.

:::: theorem {#t-su-existence title="Ricci flow with surgery exists for all time" source="perelman-surgery"}
Let $\varepsilon > 0$ be small. There are decreasing sequences $r_j > 0$, $\kappa_j > 0$, and $\bar\delta_j > 0$ such that the following holds. Start from any closed oriented 3-manifold with a normalized metric, and choose any function $\delta(t)$ with $0 < \delta(t) \le \bar\delta_j$ on the time interval $[2^{j - 1}\varepsilon, 2^j\varepsilon]$. Then Ricci flow with $\delta(t)$-surgery is defined for all $t \ge 0$, where it may become extinct and be empty from then on. On the $j$th interval it is $\kappa_j$-noncollapsed on scales less than $\varepsilon$, and points with $R \ge r_j^{-2}$ have canonical neighborhoods.
::::

A metric is *normalized* here if its curvature is at most $1$ in norm and every unit ball has at least half the volume of a flat one. Every metric on a closed manifold becomes normalized after scaling by a large constant.

The proof is an induction on $j$, and it is the heart of the second paper. Two things have to be shown on a new interval.

*Noncollapsing survives.* The entropy is of no use here, since it changes at a surgery in a way that is hard to control. The reduced volume is better suited. It is built from paths that run into the past, and a path can avoid a scar. Perelman calls a curve *admissible* if it stays away from the regions changed by surgery. For admissible curves the computation in [[t-cn-reduced-volume]] is unchanged. The danger is that the cheapest curve to some point passes through a scar.

:::: lemma {#t-su-detour title="A path that touches a fresh cap is expensive" source="perelman-surgery"}
For every number $L$ there is $\delta_0 > 0$ such that the following holds, with $r$ and the time interval fixed. If all surgeries have $\delta \le \delta_0$, then every curve that runs back in time from a base point with $R \le r^{-2}$ and enters the region changed by a surgery has
$$
\int\sqrt{t_0 - t}\,\bigl(R_+ + \abs{\dot\gamma}^2\bigr)\,\dd t \ge L, \qquad R_+ = \max(R, 0).
$$ {#eq-su-detour}
::::

::: sketch {source="perelman-surgery" loc="sections 4.6 and 5.3"}
Follow the path forward from the cap at the surgery time. There are two ways to live near a cap. The path may stay close to it for almost the whole life of the standard solution. Then it pays for curvature. By [[eq-su-standard]], in rescaled time,
$$
\int_0^\theta R\,\dd t \ge \int_0^\theta\frac{c}{1 - t}\,\dd t = -c\log(1 - \theta),
$$
which is as large as desired if $\theta$ is close to $1$. Or the path leaves the neighborhood of the cap, of rescaled radius $A$, before the rescaled time $\theta$. Then it pays for speed. It covers a distance of about $A$ in a time less than $1$, and this costs at least a constant times $A^2$. These integrals do not change under scaling. For small $\delta$ the region around the cap agrees with the standard solution up to radius $A$ and time $\theta$, so both choices are open only at a cost of at least $L$. The weight $\sqrt{t_0 - t}$ is bounded below, because a base point with moderate curvature cannot be too close to a scar in time.
:::

By [[eq-cn-half-n]], at every past time some point has $\ell \le 3/2$. If $\delta$ is small, every path that touches a scar has $\ell > 3/2$. So the cheapest paths to the cheap points are admissible, and the maximum principle that led to [[eq-cn-half-n]] is not disturbed. From there the argument of [[t-cn-local]] goes through. *Detours are possible, and crossings are too expensive.*

:::: figure {#f-su-curves viz="pc3-surviving-curves" height="460"}
A path that touches a scar has reduced length above $3/2$ once $\delta$ is small, so the cheap paths all stay clear and the monotonicity argument still works. The costs are schematic.

```vizspec
Purpose: show why noncollapsing persists after surgery.
Scene: space across and time upward. A blue region narrows at several surgery times, each with a red scar. Gold curves run backward from a base point at the top. A violet bar shows the reduced length of the selected curve against the threshold n/2.
Controls: drag the lower end of the curve. A delta slider.
Motion: a curve that stays clear is solid. A curve that grazes a scar gets a long bar, and as delta falls the bar grows. Curves below the threshold always remain clear. Reduced motion: two curves, one of each kind.
Reader takeaway: near a scar the toll is so high that the shortest curves avoid it, and the monotonicity argument still works.
Data: schematic cost: a base length plus a penalty that increases without bound as delta tends to 0 for curves that come within a fixed multiple of h of a scar. Threshold 3/2, from min l <= n/2. No printed value other than the threshold.
```
::::

*Canonical neighborhoods survive.* Suppose that on the new interval no choice of $r_{j + 1}$ works. As in [[t-cn-canonical]], take bad points with higher and higher curvature and zoom in. If no surgery is visible in the magnified past, the old argument gives a $\kappa$-solution. If a surgery is visible, the point is near a fresh cap, and the picture is that of the standard solution. By [[t-su-standard]] it has a canonical neighborhood there too. Either way the bad points were good.

::: warning
The order in which the constants are chosen is delicate. The new $\kappa_{j + 1}$ must not depend on $r_{j + 1}$, since $r_{j + 1}$ is chosen after it. The bound $\bar\delta_{j + 1}$ depends on both. It must also be imposed on the *previous* interval, because a path from the new interval may run back into the old one and meet scars there. So the induction lowers $\bar\delta_j$ once more when it passes to $j + 1$, and never again after that. The order is
$$
\kappa_{j + 1} \longrightarrow r_{j + 1} \longrightarrow \bar\delta_{j + 1} \text{ (used on the intervals } j \text{ and } j + 1).
$$
:::

With $r$ and $\delta$ bounded below on every finite interval, $h$ is too. Then [[t-su-finite]] says that surgeries do not accumulate, and the induction never stops. This proves [[t-su-existence]], up to the many estimates that we have only named. They are written out in full in [@kleiner-lott] and [@morgan-tian].

The flow now exists forever, or until nothing is left. For a general 3-manifold it runs forever, and what is seen as $t \to \infty$ leads to geometrization. For a simply connected one, we want to see it end.

::: recap
- At a singular time the space that remains is a compact part of moderate curvature with finitely many horns attached, and further pieces of known type ([[d-su-horn]]).
- Deep in a horn there are almost perfect necks ([[t-su-horn]]). A surgery cuts there, glues in a cap, and discards the known pieces ([[d-su-surgery]]).
- Before the surgery the manifold was a connected sum of the pieces after it. In the simply connected case every piece is simply connected, and only spheres are discarded ([[t-su-topology]]).
- Each cut costs a fixed amount of volume, so there are finitely many in finite time ([[t-su-finite]]).
- Paths into the past avoid scars, so noncollapsing and canonical neighborhoods persist, and the flow with surgery exists for all time ([[t-su-existence]]).

The next chapter shows that on a simply connected manifold the flow runs out of space in finite time, and then puts the whole proof together.
:::
