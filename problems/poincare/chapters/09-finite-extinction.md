---
id: finite-extinction
title: The flow runs out of space
part: 3
summary: After this chapter you can explain why Ricci flow with surgery on a simply connected 3-manifold ends in finite time, and you can assemble the complete proof that the manifold is a three-sphere.
needs: [surgery]
---

::: plain
Wrap the space in a family of loops, and fill every loop with a film of least area, like a soap film on a wire. Some loop in the family needs the largest film. Under Ricci flow, that largest area is forced down at a definite rate, whatever family one starts with. After a finite time it would have to be negative, which is impossible for an area. So the space must be gone by then. Running the film of the whole process backward then shows that the space was a three-sphere at the start.
:::

We have a flow with surgery that never gets stuck. For the Poincare conjecture we need it to stop, and with nothing left. Perelman's third paper [@perelman-extinction] shows this in seven pages. A short time later Colding and Minicozzi gave a different argument to the same end [@colding-minicozzi]. We follow Perelman and come back to the variant below.

## Why simple connectivity must enter {#s-fe-why}

Up to now the argument has used no assumption about loops. It had better start to use one, because on a flat three-torus Ricci flow does nothing at all, for all time. Where does a simply connected manifold differ?

By [[t-ts-homotopy-sphere]] a closed simply connected 3-manifold $M$ is a homotopy sphere. So $\pi_2(M) = 0$ and $\pi_3(M) \cong \ZZ$. The second fact says that $M$ is wrapped once by a three-sphere, in a way that cannot be undone. A three-sphere can be sliced into a two-parameter family of loops. So $M$ is wrapped by a family of loops that cannot be shrunk to points all at the same time. This is the topological handle that the proof will hold on to.

::: example
Here is such a slicing of $S^3 \subset \RR^4$. For each point $z = (a, b)$ of the unit disk take the circle of all $(a, b, x, y)$ with $x^2 + y^2 = 1 - a^2 - b^2$. Over the boundary of the disk the circles are points. Every point of $S^3$ lies on exactly one of the circles. The largest one, over the center, is a great circle.
:::

Let $\Lambda M$ be the space of loops in $M$ that can be contracted, and regard $M$ as a subset of it, namely the constant loops. A family as in the example is a map of a disk into $\Lambda M$ that sends the boundary of the disk into $M$. Up to deformation, such families form the group
$$
\pi_2(\Lambda M, M) \cong \pi_3(M) \cong \ZZ.
$$ {#eq-fe-loops}

## An area that measures the space {#s-fe-area}

:::: definition {#d-fe-area title="spanning area and the min-max area of a class"}
For a contractible loop $c$ in $(M, g)$ let $A(c, g)$ be the infimum of the areas of all disks with boundary $c$. For a nontrivial class $\alpha \in \pi_2(\Lambda M, M)$ let
$$
A(\alpha, g) = \inf_{\gamma \in \alpha}\ \max_{z}\ A(\gamma(z), g),
$$ {#eq-fe-minmax}
where $\gamma$ runs over all families in the class and $z$ over the parameter disk. When $g = g(t)$ is a Ricci flow, write $A(t) = A(\alpha, g(t))$.
::::

So we take a family, find its loop with the most expensive film, and then choose the family that makes this worst film as small as possible. A film of least area exists for every reasonable loop in a closed manifold, by the solution of the Plateau problem [@morrey-1948].

The number $A(\alpha, g)$ is positive. If it were $0$, there would be a family in which every loop bounds a disk of tiny area. Such loops can all be contracted at the same time inside small regions, so the class would be trivial. That is the only place where nontriviality of $\alpha$ is used, but it is used at the decisive moment.

::: example
For the round $S^3$ of radius $r$ the family in the previous example has a great circle as its worst loop. Its film is a great hemisphere of a two-sphere, with area $2\pi r^2$. No family does better, so $A = 2\pi r^2$.
:::

## The inequality {#s-fe-inequality}

What does Ricci flow do to a least-area film whose boundary loop we are free to move? We move each loop by *curve shortening*: each point moves in the direction in which the curve bends, with speed equal to the curvature. In the plane this makes every convex curve round and shrinks it to a point [@gage-hamilton].

::::: card {#t-fe-inequality kind="theorem" title="The min-max area falls at a definite rate" source="perelman-extinction"}
:::: statement
Let $g(t)$ be a smooth Ricci flow on a closed oriented 3-manifold $M$ with $\pi_2(M) = 0$, and let $\alpha$ be a nontrivial class in $\pi_2(\Lambda M, M)$. Then, as an upper bound for forward difference quotients,
$$
A'(t) \le -2\pi - \tfrac12\Rmin(t)\,A(t).
$$ {#eq-fe-rate}
::::
:::: plain
The worst film loses area at the constant rate $2\pi$, plus a correction that is under control because the least scalar curvature is under control. The constant does not depend on the space.
::::
:::: why
All earlier estimates allow the flow to run forever. This one does not. It is also the only place at which a topological number, the $2\pi$ of the Gauss-Bonnet theorem for a disk, sets a clock for the space.
::::
:::: idea
The film loses area in two ways. The metric under it shrinks, and its boundary moves inward. Each effect separately is hard to control. In the sum, the parts that we cannot control combine into the total curvature of a disk, and Gauss-Bonnet turns this into $2\pi$.
::::
:::: sketch {source="perelman-extinction" loc="sections 1 to 3"}
*The rate for one film.* Let $D$ be a least-area disk with boundary $c$, let $c$ move by curve shortening, and let the metric move by Ricci flow. The disk itself gives an upper bound for later films. The area element on $D$ changes at the rate $-\tr(\Ric|_D)$. The boundary moves inward with speed equal to its curvature vector, and the part tangent to $D$ is the geodesic curvature $k_g$. Since $D$ is minimal, other motions do not change its area to first order. So
$$
\frac{\dd}{\dd t}\Area(D) = -\int_D\tr(\Ric|_D)\,\dd A - \int_ck_g\,\dd s.
$$

*Rewrite the first term.* Let $e_1, e_2$ be tangent to $D$ and $e_3$ normal to it, and let $K_{12}$ be the sectional curvature of $M$ in the plane of $D$. Then
$$
\Ric(e_1, e_1) + \Ric(e_2, e_2) = 2K_{12} + K_{13} + K_{23} = \tfrac12R + K_{12}.
$$
The Gauss equation gives the intrinsic curvature of $D$ as $K = K_{12} + \det\mathrm{II}$, where $\mathrm{II}$ is the second fundamental form. It has trace $0$ on a minimal surface, so $\det\mathrm{II} \le 0$ and $K_{12} \ge K$. Therefore
$$
\frac{\dd}{\dd t}\Area(D) \le -\int_D\tfrac12R\,\dd A - \Bigl(\int_DK\,\dd A + \int_ck_g\,\dd s\Bigr) \le -\tfrac12\Rmin\Area(D) - 2\pi.
$$
The bracket is $2\pi$ by the Gauss-Bonnet theorem for a disk.

*From one film to the family.* Start with a family that is nearly optimal at time $t$, and move all its loops together. A loop whose film is well below the maximum does not matter for a short time. A loop near the maximum obeys the inequality. So the maximum obeys it, and $A(t)$, being an infimum over families, does too.

*The difficulty.* Curve shortening in a 3-manifold can develop singularities, and then the family would break. Perelman follows an idea of Altschuler and Grayson [@altschuler-grayson]. Multiply $M$ by a circle of tiny length $\lambda$, and replace each loop by a *ramp*, a curve that also winds once around the small circle. Ramps stay ramps and flow smoothly for all time. As $\lambda \to 0$ they project to families of loops in $M$, and the bounds pass to the limit. Loops that become very short cause no trouble, since a very short loop bounds a disk of very small area.
::::
:::: example
On the round $S^3$ with $r^2 = r_0^2 - 4t$ we have $A = 2\pi r^2$, so $A' = -8\pi$. The right side of [[eq-fe-rate]] is $-2\pi - \tfrac12 \cdot \frac{6}{r^2} \cdot 2\pi r^2 = -8\pi$. The inequality is an equality here, since the hemisphere has $\mathrm{II} = 0$.
::::
:::: used
- [[t-fe-extinction]], where the inequality is integrated.
::::
:::::

## Integrating to zero {#s-fe-zero}

Now use the one estimate that we have carried since [[t-ch-rmin]], namely $\Rmin(t) \ge -\frac{3}{2(t + c_0)}$. It gives
$$
A'(t) \le -2\pi + \frac{3}{4(t + c_0)}\,A(t).
$$ {#eq-fe-ode}
The first term pulls down at a constant rate. The second pushes up, but with a coefficient that fades with time. Which one wins? Multiply by $(t + c_0)^{-3/4}$ and integrate:
$$
A(t) \le (t + c_0)^{3/4}\Bigl[A(0)\,c_0^{-3/4} - 8\pi\bigl((t + c_0)^{1/4} - c_0^{1/4}\bigr)\Bigr].
$$ {#eq-fe-sharp}
Since $(t + c_0)^{1/4}$ grows without bound, the bracket is negative after a finite time. But $A(t)$ is positive as long as the space exists. So the space cannot exist beyond
$$
T_* = \Bigl(c_0^{1/4} + \frac{A(0)\,c_0^{-3/4}}{8\pi}\Bigr)^4 - c_0.
$$ {#eq-fe-time}

::: example
A metric with sectional curvatures at least $-1$ has $R \ge -6$, which corresponds to $c_0 = \tfrac14$. If $A(0) = 5$, then $T_* \approx 2.350$. If $A(0) = 2$, then $T_* \approx 0.505$, and if $A(0) = 10$, then $T_* \approx 11.03$.
:::

::: aside
Perelman divides by $t + c_0$ instead, and finds that $\frac{A(t)}{t + c_0}$ has derivative at most $-\frac{2\pi}{t + c_0}$. This suffices, because $\int\frac{\dd t}{t + c_0}$ diverges. It gives the larger bound $c_0\bigl(e^{A(0)/(2\pi c_0)} - 1\bigr)$, which is $5.780$ for $A(0) = 5$. The explicit bounds in this section are our integration of his inequality. His paper states only that the time is finite.
:::

:::: figure {#f-fe-width viz="pc3-width-to-zero" height="480"}
The upper bound for the min-max area crosses zero at a finite time, and an area cannot be negative, so the space is gone by then. The sweeping loops at left are schematic.

```vizspec
Purpose: show that a min-max area must reach zero in finite time.
Scene: at left a sphere swept by a family of gold loops, with the largest spanning disk filled. At right A(t) in violet: the sharp bound, the weaker bound from the paper, and the axis at 0. A red mark at the crossing.
Controls: an A_0 slider from 1 to 10. A c_0 slider from 0.1 to 1. A time player.
Motion: the disk shrinks with the curve and disappears at the crossing. Reduced motion: A_0 = 5, c_0 = 0.25, half of the extinction time.
Reader takeaway: the bound becomes negative at a finite time, and an area cannot, so the space is already gone.
Data: sharp: (t + c_0)^(3/4) [A_0 c_0^(-3/4) - 8 pi ((t + c_0)^(1/4) - c_0^(1/4))]. Weak: (t + c_0) [A_0/c_0 - 2 pi log((t + c_0)/c_0)]. For c_0 = 1/4 and A_0 = 2, 5, 10 the sharp crossings are 0.505, 2.350, and 11.03, and the weak ones are 0.643, 5.780, and 145.2. Use a log time axis. The loops at left are schematic, and the bounds are ours, by integration of III.1.2.
```
::::

One more point must be checked. The flow is interrupted by surgeries. Does the bound survive them?

:::: theorem {#t-fe-extinction title="On a simply connected 3-manifold the flow with surgery ends in finite time" source="perelman-extinction"}
Let $M$ be a closed oriented 3-manifold whose prime decomposition contains no aspherical factor, which means no factor with contractible universal cover. Then every Ricci flow with surgery on $M$, with the parameters of [[t-su-existence]] chosen small enough, becomes extinct in finite time. This holds in particular if $M$ is simply connected.
::::

::: sketch {source="perelman-extinction" loc="sections 1.3 and 1.4"}
We treat the simply connected case. Consider a surgery that turns $M$ into components $M_1, \dots, M_k$, all of them simply connected by [[t-su-topology]]. For each $j$ there is a map $M \to M_j$ which is the identity on the part that $M_j$ keeps and squeezes the rest into the new caps. Because the necks are long and thin and the caps are small, the map can be chosen to increase lengths by a factor of at most $1 + \xi$, with $\xi$ as small as we like if $\delta$ is small. The map has degree $1$, so it carries a generator of $\pi_3(M) \cong \ZZ$ to a generator of $\pi_3(M_j) \cong \ZZ$. A family of loops in $M$ thus becomes a nontrivial family in $M_j$ whose films are at most $(1 + \xi)^2$ times larger. So for *every* component the min-max area just after the surgery is at most $(1 + \xi)^2$ times the value for $M$ just before.

The surgeries in the time interval $[0, T_* + 1]$ are finite in number, and the factors can be made to multiply to a number as close to $1$ as we like. So each component that is alive at time $t$ obeys [[eq-fe-sharp]] up to a small error. At a time slightly larger than $T_*$ no component is left.
:::

We can think of the family of loops as a *net* around the space. Ricci flow tightens the net at a rate that no shape can resist, and no surgery can let the space slip out, because each piece inherits a net of its own. The picture is ours.

::: aside
The variant of Colding and Minicozzi replaces loops and films by two-spheres [@colding-minicozzi]. Since $\pi_3(M) \ne 0$, one can sweep $M$ by a one-parameter family of two-spheres. The least possible energy of the worst sphere is called the *width* of $M$. They prove that the width $W$ satisfies $W' \le -4\pi + \frac{3}{4(t + C)}W$. The constant is $4\pi$ rather than $2\pi$, as Gauss-Bonnet gives for a sphere instead of a disk. On a round three-sphere of radius $r$ the inequality without its error term is an equality: the widest sphere has $W = 4\pi r^2$, and since $(r^2)' = -4$, both $W'$ and $-4\pi - \tfrac12\cdot\tfrac{6}{r^2}\cdot 4\pi r^2$ are $-16\pi$. No boundary is present, so curve shortening and ramps are not needed. Perelman does not use the word width for his quantity, and the two should not be mixed up.
:::

## The proof, assembled {#s-fe-assembly}

Every part is on the table. Here is the theorem of this book.

::::: card {#t-fe-poincare kind="theorem" title="Every closed simply connected 3-manifold is a three-sphere" source="perelman-extinction"}
:::: statement
Let $M$ be a closed simply connected smooth 3-manifold. Then $M$ is diffeomorphic to $S^3$. Consequently, every closed simply connected topological 3-manifold is homeomorphic to $S^3$.
::::
:::: plain
A finite three-dimensional space without boundary, in which every loop can be shrunk to a point, is the three-sphere. This is [[c-sl-poincare]], asked in 1904 and settled in 2003.
::::
:::: why
It is the question of the first chapter. It is also the first of the Clay Institute's Millennium problems to be solved.
::::
:::: idea
Give the space any metric and let the flow with surgery run until nothing is left. The last pieces are three-spheres, because they are of known type and have no loops that catch. Then go back in time. Each surgery, seen backward, glues three-spheres to each other, and this makes a three-sphere.
::::
:::: proof
We use the results that were established or cited in Parts II and III.

*Step 1. Start.* $M$ is orientable, since it is simply connected. Choose any smooth metric and scale it so that it is normalized.

*Step 2. Run.* By [[t-su-existence]] Ricci flow with surgery exists for all $t \ge 0$. By [[t-fe-extinction]] it is extinct at some time $T < \infty$. By [[t-su-finite]] there are finitely many surgery times $T_1 < T_2 < \dots < T_m = T$. At $T_m$ everything that is left is discarded.

*Step 3. All pieces are simply connected.* Let $M^i$ be the manifold just before time $T_i$. It is a finite disjoint union of closed manifolds, and $M^1 = M$. By [[t-su-topology]], applied to each component, all components of all $M^i$ are simply connected.

*Step 4. The last pieces are three-spheres.* A component that is discarded as a whole is of one of the known types: a quotient of the round $S^3$, or $S^2 \times S^1$, or a sum of copies of $\RR P^3$. The groups of these manifolds are trivial only for $S^3$ itself. If a component was discarded because it had become positively curved, [[t-hp-positive-ricci]] gives the same conclusion. So every component of $M^m$ is diffeomorphic to $S^3$.

*Step 5. Backward.* Suppose that every component of $M^{i + 1}$ is $S^3$. Let $N$ be a component of $M^i$. By [[t-su-topology]] it is a connected sum of the components that come from it at time $T_i$. Each of these either was discarded at $T_i$, and is $S^3$ by the argument of Step 4, or flows smoothly to a component of $M^{i + 1}$, and is $S^3$ by assumption. By [[eq-wd-unit]]
$$
N \cong S^3 \csum S^3 \csum \dots \csum S^3 \cong S^3.
$$
After $m - 1$ steps we reach $M^1 = M$, so $M \cong S^3$.

*Step 6. Without smoothness.* By [[t-wd-moise]] every topological 3-manifold carries a smooth structure. So a closed simply connected topological 3-manifold is homeomorphic to a smooth one, and that one is diffeomorphic to $S^3$.
::::
:::: example
For the dumbbell the record is short. There is one surgery time at which one tube is cut, then two round three-spheres that shrink and are discarded, and backward $S^3 \csum S^3 \cong S^3$. If the start were the homology sphere of [[t-ts-homology-sphere]], the flow would also end in finite time. But the last piece would be a round quotient with a group of order $120$. Step 4 is where simple connectivity decides the matter.
::::
:::: used
- The next chapter, which asks the same question in every other dimension.
::::
:::::

:::: figure {#f-fe-graph viz="pc3-proof-graph" height="520"}
Two monotone quantities control the shapes that can occur, and a third one ends the flow.

```vizspec
Purpose: show the whole proof as one graph of uses.
Scene: rounded nodes in five columns: flow, monotone quantities, shapes, surgery, and conclusion. The final node is M = S^3 up to diffeomorphism. The main path is solid, and side inputs are dashed and muted. Follow the style of tg-route-map.js.
Controls: tap a node to light everything it uses and everything that uses it. A select of "all", "why no cigar", and "why it ends". A node links to its chapter with fig.goTo.
Motion: on selection the used nodes light up in order of dependency. Reduced motion: the final node selected.
Reader takeaway: two monotone quantities control the shapes, and a third one ends the flow.
Data: nodes: Ricci flow; R_min bound; Hamilton-Ivey pinching; Hamilton compactness; W monotone (I.3); no collapse (I.4); reduced volume monotone (I.7); kappa-solutions (I.11); canonical neighborhoods (I.12.1); standard solution (II.2); surgery (II.4); flow for all time (II.5); pi_3 = Z; A(t) inequality (III.1.2); extinction (III.1.1); backward topology (II.3); van Kampen; result. Edges: flow to every monotone quantity; W to no collapse; reduced volume and no collapse to kappa-solutions; kappa-solutions, pinching, and compactness to canonical neighborhoods; canonical neighborhoods and standard solution to surgery; surgery and reduced volume to flow for all time; pi_3 and R_min to the A(t) inequality; that inequality and flow for all time to extinction; extinction, backward topology, and van Kampen to the result.
```
::::

## What each part did {#s-fe-review}

It is worth looking back at how the work was divided. Ricci flow supplied the motion. The scalar maximum principle gave one bound, on $\Rmin$, that was used three times: for the end of the flow under positive curvature, for the volume count, and in the clock [[eq-fe-ode]]. The entropy removed the cigar. The reduced volume did the same job in a form that surgery cannot spoil. The canonical neighborhood theorem turned these facts into a map, surgery used the map, and the min-max area brought the process to an end.

Topology entered in only two places. The group $\pi_3(M) \cong \ZZ$ gave the net, and the free product decomposition of $\pi_1$ kept the pieces simply connected.

The route through the papers is shorter than their reputation suggests. One needs sections 1 to 4, 7, 8, 11, and 12.1 of the first paper, sections 1 to 5 of the second, and the third. The remaining sections of the second paper study the flow as $t \to \infty$. They lead to [[t-wd-geometrization]], which contains the Poincare conjecture as a special case and which does not need the third paper. The shortcut exists because a simply connected space does not live long enough for the long-time behavior to matter.

Perelman posted the three papers on the arXiv between November 2002 and July 2003, and did not submit them to a journal. Several groups checked and expanded the argument over the next years, among them Kleiner and Lott [@kleiner-lott] and Morgan and Tian [@morgan-tian]. In 2010 the Clay Institute awarded him the Millennium Prize, and he declined it.

::: recap
- A closed simply connected 3-manifold has $\pi_3 \cong \ZZ$, so it is wrapped by a family of loops that cannot be contracted all at once ([[eq-fe-loops]]).
- The min-max area $A(t)$ of such a family satisfies $A' \le -2\pi - \tfrac12\Rmin A$ ([[t-fe-inequality]]). The $2\pi$ comes from Gauss-Bonnet on a disk.
- With the bound on $\Rmin$, this forces $A$ to zero by the finite time [[eq-fe-time]]. Every component after a surgery inherits the bound, so the flow becomes extinct ([[t-fe-extinction]]).
- Backward in time, three-spheres are glued to three-spheres. So $M \cong S^3$ ([[t-fe-poincare]]).

The proof used dimension three at nearly every step. The last chapter asks what is true in the other dimensions, and ends with an answer from December 2026.
:::
