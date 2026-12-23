---
id: surfaces-and-loops
title: Surfaces and the loops that detect them
part: 1
summary: After this chapter you can compute which loops on a surface shrink to a point, prove that the sphere is the only closed surface on which all of them do, and state the question Poincare asked one dimension higher.
needs: []
---

::: plain
Draw a loop on the surface of a ball and pull it tight. It always slides off and shrinks to a point. On the surface of a doughnut, a loop that goes around the hole gets stuck. The sphere is the only closed surface on which no loop ever gets stuck, and Poincare asked whether the same test singles out the sphere one dimension up.
:::

The whole page answers one question about three-dimensional spaces, and the question is copied from a fact about two-dimensional ones. This chapter proves that fact. On the way it fixes the vocabulary that every later chapter uses: manifold, closed, diffeomorphism, and fundamental group. Nothing is needed beyond point-set topology, and the two computations made here, for the sphere and for the torus, are used again in dimension 3 almost word for word.

## Spaces that look flat up close {#s-sl-manifolds}

An ant on a very large sphere sees a flat plane around it. The definition of a manifold keeps that property and drops everything else.

:::: definition {#d-sl-manifold title="closed manifold"}
An *$n$-dimensional manifold* is a Hausdorff space with a countable base in which every point has a neighborhood homeomorphic to an open set of $\RR^n$. Such a homeomorphism is a *chart*. The manifold is *smooth* if its charts are chosen so that every change of chart is infinitely differentiable. It is *closed* if it is compact and has no boundary.

A manifold is a space in its own right. It is not assumed to sit inside a larger $\RR^N$, and it carries no notion of length or angle until a metric is added in [[curvature-and-heat]].
::::

"Closed" here is not the word from point-set topology. The plane $\RR^2$ is a closed subset of itself, but it is not a closed manifold, because it is not compact. The disk $B^2$ is compact, but it has an edge. The sphere $S^2$ and the torus pass both tests.

A manifold is *orientable* if its charts can be chosen so that every change of chart has positive Jacobian determinant. On a surface this means that a small clock face carried around any loop comes back running in the same direction. The Mobius band fails. From here on, $M$ is closed, connected, and oriented unless the text says otherwise.

Two manifolds can be "the same" in two senses, and the last chapter of this page depends on the difference.

:::: definition {#d-sl-diffeomorphism title="homeomorphism and diffeomorphism"}
A *homeomorphism* is a continuous bijection with a continuous inverse. A *diffeomorphism* is a smooth bijection between smooth manifolds with a smooth inverse. We write $M \cong N$ when $M$ and $N$ are diffeomorphic, and we say "homeomorphic" in words.
::::

Every diffeomorphism is a homeomorphism. The converse fails for maps: $x \mapsto x^3$ is a homeomorphism of $\RR$ whose inverse has no derivative at $0$. That example says nothing about spaces, because $\RR$ is still diffeomorphic to itself by a different map. Whether two homeomorphic manifolds must be diffeomorphic is a real question. The answer is yes in dimensions 1, 2, and 3, and no in dimension 4 and in many higher dimensions. For the next eight chapters the two words can be exchanged safely, as [[s-wd-moise]] explains.

## All closed surfaces {#s-sl-classification}

In dimension 2 there is a complete list, and it was known in the 19th century. The list is indexed by one number.

:::: theorem {#t-sl-classification title="A closed oriented surface is determined by its genus" source="massey"}
Every closed, connected, oriented surface is diffeomorphic to exactly one surface $\Sigma$ of genus $g_\Sigma \in \{0, 1, 2, \dots\}$: the sphere with $g_\Sigma$ handles attached. Its Euler characteristic, the number of vertices minus edges plus faces in any triangulation, is
$$
\chi(\Sigma) = 2 - 2g_\Sigma.
$$ {#eq-sl-euler}
::::

Genus 0 is the sphere, genus 1 is the torus, and genus 2 is the surface of a two-holed doughnut. We use this theorem without proof, and [@massey, Chapter 1] gives one by cutting a triangulated surface into a polygon and simplifying the pattern of glued edges.

Test the formula on small cases. The boundary of a tetrahedron is a sphere with 4 vertices, 6 edges, and 4 faces, so $\chi = 4 - 6 + 4 = 2$. A torus is a square with opposite sides glued. After gluing, the four corners are one vertex and the four sides are two edges, so $\chi = 1 - 2 + 1 = 0$. Both agree with [[eq-sl-euler]].

The number $\chi$ controls more than counting. Give the surface any shape you like and add up its curvature over the whole surface. The total is always $2\pi\chi$. That is the Gauss-Bonnet theorem, proved in outline in [[t-ch-gauss-bonnet]], and it is the first sign that curvature knows about topology.

:::: figure {#f-sl-genus viz="pc3-genus-curvature" height="440"}
Denting a surface moves its curvature around, but the total stays at $2\pi\chi$, so it depends only on the number of handles.

```vizspec
Purpose: show the classification by genus, and that the total curvature is fixed by topology.
Scene: at left a closed surface with 0 to 3 handles, tinted by Gaussian curvature K (red negative, blue zero, teal positive, with a small signed color bar). At right a balance bar: the integral of the positive part of K drawn upward in teal, the integral of the negative part drawn downward in red, and the net total as a gold tick with its value printed as a multiple of pi.
Controls: genus stepper 0, 1, 2, 3. A "dent" slider from 0 to 1 that deforms the surface. Drag to orbit, elevation clamped to +-60 degrees, with a reset button.
Motion: under the dent slider the teal and red bars grow and shrink together while the gold tick stays still. Changing the genus moves the tick by -4 pi per handle. Reduced motion: genus 2, dent 0.5.
Reader takeaway: bending moves curvature around and never changes its total 2 pi chi.
Data: chi = 2 - 2 genus, so the totals are 4 pi, 0, -4 pi, and -8 pi. For genus 0 and 1 compute K from a surface of revolution. For genus 2 and 3 use a precomputed mesh with angle defects (2 pi minus the sum of the face angles at a vertex), whose sum is exact by the discrete Gauss-Bonnet theorem. Check each net total to three digits.
```
::::

## Loops and when two of them are the same {#s-sl-loops}

To use the classification we would have to recognize the genus of a surface that somebody hands us. Loops give a test that can be run from inside the surface, and that also makes sense in dimensions where no list exists.

:::: definition {#d-sl-fundamental-group title="fundamental group"}
Let $X$ be a path-connected space with a base point $x_0$. A *loop* is a continuous map $\gamma: [0, 1] \to X$ with $\gamma(0) = \gamma(1) = x_0$. Two loops are *homotopic* if one can be deformed continuously into the other with the base point held still, which means that there is a continuous $H: [0,1] \times [0,1] \to X$ with
$$
H(0, \cdot) = \gamma_0, \qquad H(1, \cdot) = \gamma_1, \qquad H(\cdot, 0) = H(\cdot, 1) = x_0.
$$
The *fundamental group* $\pi_1(X)$ is the set of homotopy classes of loops. The product of two classes is the class of the loop that runs through the first and then the second.
::::

It is a group: the constant loop is the identity, and running a loop backward gives its inverse. It need not be commutative. A different base point gives an isomorphic group, so the base point is usually left out of the notation [@hatcher, §1.1].

:::: definition {#d-sl-simply-connected title="simply connected"}
A path-connected space $X$ is *simply connected* if $\pi_1(X) = 0$, that is, if every loop can be deformed to a constant loop.
::::

::: warning
A loop is often pictured as a rubber band that pulls itself tight. The picture is good for finding the answer and wrong in two details. A band has tension, while a homotopy may stretch the loop as much as it likes before it shrinks. A band also cannot pass through itself, while a loop in a homotopy may. The second freedom matters in dimension 3: a knotted loop in $\RR^3$ is contractible, although a knotted rope cannot be undone.
:::

:::: figure {#f-sl-loops viz="pc3-loop-contraction" height="440"}
Every loop on the sphere tightens to a point, while a loop that goes around the torus settles on a shortest position and stops.

```vizspec
Purpose: show that every loop on a sphere shrinks to a point, and that some loops on a torus cannot.
Scene: a blue sphere at left and a blue torus (radii 2 and 0.8) at right, drawn as shaded surfaces with a sparse mesh, each carrying one gold loop. A small violet length readout sits under each surface. Hidden parts of a loop are drawn at a quarter of the front alpha.
Controls: a "tighten" slider from 0 to 1. A select for the torus loop: "small circle" (class (0,0)), "around the tube" (class (0,1)), "around the hole" (class (1,0)), and "once each way" (class (1,1)). Drag to orbit, with a reset button.
Motion: the sphere's loop slides over the pole to a dot. The small torus loop becomes a dot, and the other three settle on their straightest position and stop. Reduced motion: tighten at 0.7.
Reader takeaway: one stuck loop is enough to tell two surfaces apart.
Data: sphere loop, a parallel with polar angle 1.2 (1 - tighten), length 2 pi sin(polar angle) on the unit sphere. Torus loop, a straight-line homotopy in the universal cover R^2 from a wavy closed curve to the line of class (p, q), mapped by (a, b) -> ((2 + 0.8 cos b) cos a, (2 + 0.8 cos b) sin a, 0.8 sin b). Lengths are computed from the drawn polyline. For class (0,0) the homotopy ends at a point.
```
::::

## Every loop on a sphere shrinks {#s-sl-sphere}

The proof has one idea: a loop that misses a point of the sphere lives in a plane, and in a plane everything contracts. The only obstacle is that a continuous loop may pass through every point of the sphere, as a space-filling curve does. So first we push it off one point.

::::: card {#t-sl-sphere-loops kind="theorem" title="On a sphere of dimension at least 2, every loop shrinks to a point"}
:::: statement
$\pi_1(S^n) = 0$ for every $n \ge 2$.
::::
:::: plain
Any loop on the ordinary sphere, and on every higher-dimensional sphere, can be pulled together to a single point without leaving the sphere.
::::
:::: why
This is the property that Poincare proposed as a test for the three-sphere. The test would be useless if the three-sphere itself failed it. The case $n = 2$ gives half of the test for surfaces, and the case $n = 3$ is used in the last step of the proof on this page, where the final manifold is assembled from copies of $S^3$.
::::
:::: idea
Pick a point $p$ away from the base point. Each time the loop runs through a small ball around $p$, reroute it along the edge of the ball. Now the loop misses $p$, and the sphere without $p$ is a copy of $\RR^n$.
::::
:::: proof
Let $\gamma$ be a loop based at $x_0$, choose $p \ne x_0$, and let $B$ be an open ball in a chart around $p$ whose closure is a round closed ball and does not contain $x_0$.

*Finitely many passes.* The set $\gamma^{-1}(B)$ is open in $(0, 1)$, so it is a union of disjoint open intervals. The set $\gamma^{-1}(p)$ is compact and is covered by these intervals, so finitely many of them, $(a_1, b_1), \dots, (a_k, b_k)$, contain all of it.

*Reroute each pass.* On $[a_i, b_i]$ the loop stays in the closed ball $\bar B$, and it enters and leaves through the boundary sphere $\partial B \cong S^{n-1}$. Since $n \ge 2$, this boundary is path-connected, so there is a path in $\partial B$ from $\gamma(a_i)$ to $\gamma(b_i)$. The closed ball is convex in the chart, so the straight-line homotopy deforms $\gamma$ on $[a_i, b_i]$ to this path with its endpoints fixed. After $k$ such steps the loop is homotopic to a loop that misses $p$.

*Contract.* Stereographic projection from $p$ is a homeomorphism $S^n \setminus \{p\} \to \RR^n$. In $\RR^n$ the homotopy $(s, u) \mapsto (1 - s)\gamma(u) + s x_0$ contracts any loop $\gamma$ to its base point. Hence $\gamma$ is homotopic to the constant loop.
::::
:::: example
For $n = 1$ the argument breaks at exactly one place. The boundary of an interval is two points, which is not path-connected, so a pass through $p$ cannot be rerouted. The conclusion fails too: $\pi_1(S^1) \cong \ZZ$, where the integer counts how often the loop winds around the circle [@hatcher, §1.1].
::::
:::: used
- The surface test below, [[t-sl-surface-test]].
- The three-sphere passes the loop test, [[s-ts-definition]].
- The handling of cut-off balls in [[t-wd-prime-reduction]].
::::
:::::

## Some loops on a torus do not {#s-sl-torus}

To show that a loop cannot be contracted, we need a quantity that every homotopy preserves. For the torus it is a pair of winding numbers, and it comes from unrolling the torus into the plane.

:::: proposition {#t-sl-torus title="The loops on a torus are counted by two integers"}
Let $T^2 = \RR^2/\ZZ^2$. Then $\pi_1(T^2) \cong \ZZ^2$. The class $(p, q)$ is the class of the straight loop $u \mapsto (pu, qu)$ modulo $\ZZ^2$.
::::

::: proof
The quotient map $\RR^2 \to T^2$ is a covering: over a small disk it is a stack of disjoint copies of that disk. Therefore a loop $\gamma$ based at the image of $0$ lifts to a unique path $\tilde\gamma$ in $\RR^2$ that starts at $0$, and a homotopy of $\gamma$ lifts to a homotopy of $\tilde\gamma$ [@hatcher, §1.3].

*The invariant.* Since $\gamma$ closes up, the endpoint $\tilde\gamma(1)$ lies in $\ZZ^2$. Under a homotopy the endpoint moves continuously inside the discrete set $\ZZ^2$, so it does not move. This gives a well-defined map $\pi_1(T^2) \to \ZZ^2$, and concatenating loops adds the endpoints, so it is a homomorphism.

*It is onto.* The straight loop of slope $(p, q)$ has endpoint $(p, q)$.

*It is one-to-one.* If $\tilde\gamma(1) = 0$, then $\tilde\gamma$ is a loop in the plane, which contracts to $0$ along straight lines. Projecting the contraction to $T^2$ contracts $\gamma$.
:::

The loop $(1, 0)$ goes around the hole, the loop $(0, 1)$ goes around the tube, and neither can be shrunk. The proof also shows the pattern that will unmask an impostor in [[t-ts-homology-sphere]]: lift the loop to a larger space, and look at whether the lift closes up.

## The sphere is the only surface that passes {#s-sl-test}

Now combine the two computations with the classification.

::::: card {#t-sl-surface-test kind="theorem" title="A closed simply connected surface is the two-sphere"}
:::: statement
Let $\Sigma$ be a closed, connected, oriented surface with $\pi_1(\Sigma) = 0$. Then $\Sigma \cong S^2$.
::::
:::: plain
If no loop on a closed surface ever gets stuck, the surface is a sphere, perhaps a bent one. A statement about all loops pins down the whole shape.
::::
:::: why
This is the two-dimensional case of the theorem that this page proves. It shows what the answer in dimension 3 should be. It also shows what is missing there, because the proof reads the answer from a complete list of surfaces, and Poincare had no such list for three-dimensional manifolds.
::::
:::: idea
By the classification it is enough to find, on every surface of genus at least 1, one loop that cannot be contracted. A handle provides it. Crush everything except that handle, and what remains is a torus with a loop around its hole.
::::
:::: proof
By [[t-sl-classification]], $\Sigma$ has some genus $g_\Sigma$. Suppose $g_\Sigma \ge 1$.

*Crush all handles but one.* A surface of genus $g_\Sigma$ is a torus with a disk removed, glued along a circle to a surface $\Sigma'$ of genus $g_\Sigma - 1$ with a disk removed. Let $c: \Sigma \to T^2$ be the map that is the identity on the punctured torus, away from a collar of its edge, and that stretches the collar so that all of $\Sigma'$ goes to the center of the missing disk. This map is continuous.

*A loop survives.* Choose a loop $\gamma$ in the punctured torus that goes once around the hole and stays away from the collar. Then $c \circ \gamma$ is the loop $(1, 0)$ of [[t-sl-torus]], which is not contractible. If $\gamma$ were contractible in $\Sigma$, applying $c$ to the contraction would contract $c \circ \gamma$. So $\gamma$ is not contractible, and $\pi_1(\Sigma) \ne 0$.

Hence $\pi_1(\Sigma) = 0$ forces $g_\Sigma = 0$, and the surface of genus 0 is $S^2$. Conversely, $\pi_1(S^2) = 0$ by [[t-sl-sphere-loops]].
::::
:::: example
Genus 0: $\pi_1 = 0$, and the test accepts. Genus 1: $\pi_1 \cong \ZZ^2$, and the test rejects. Genus 2: $\pi_1$ is infinite and not commutative, and the test rejects because of either handle. The orientation hypothesis is not needed in the end, since a simply connected manifold is automatically orientable. A loop that reverses the clock face cannot be contracted.
::::
:::: used
- The model for the question in [[c-sl-poincare]].
- A second proof of a sharper statement, by flowing the metric, appears in [[t-hp-surfaces]].
::::
:::::

## The question of 1904 {#s-sl-question}

Henri Poincare introduced the fundamental group, and at the end of a paper of 1904 he asked whether the last theorem holds one dimension higher [@poincare-1904]. Milnor states it for a modern reader as follows [@milnor-clay, §1].

> If a compact three-dimensional manifold $M^3$ has the property that every simple closed curve within the manifold can be deformed continuously to a point, does it follow that $M^3$ is homeomorphic to the sphere $S^3$?

Two small translations connect this to our vocabulary. "Compact" means closed here, because the ball $B^3$ also has the property and is excluded. "Every simple closed curve" can be replaced by "every loop": in a 3-manifold, a small push removes the self-crossings of a loop. So the hypothesis is that $M$ is simply connected.

:::: theorem {#c-sl-poincare title="The Poincare Conjecture, now a theorem" source="perelman-extinction"}
Every closed simply connected 3-manifold is diffeomorphic to $S^3$.
::::

This is the goal of the page. We write "diffeomorphic" where the question has "homeomorphic", which is allowed because the two agree in dimension 3 ([[s-wd-moise]]). The theorem is due to Grigori Perelman, in three papers of 2002 and 2003 [@perelman-entropy; @perelman-surgery; @perelman-extinction] that complete a program begun by Richard Hamilton. Poincare himself did not claim an answer. He wrote only that the question would lead too far: "Mais cette question nous entrainerait trop loin."

::: aside
It led a long way. The Clay Mathematics Institute named the question a Millennium Prize Problem in 2000 and awarded the prize to Perelman in 2010. He declined it.
:::

Why not copy the proof for surfaces? That proof had two parts, a list and a test. The test survives in dimension 3, but there is no elementary list to read from. The eventual proof does not use loops until almost the end. It uses the one hint that [[f-sl-genus]] gives: curvature knows about topology.

::: recap
- A closed manifold is compact and has no edge. Diffeomorphic manifolds are the same as smooth spaces, and we write $\cong$.
- Closed oriented surfaces are listed by genus, with $\chi = 2 - 2g_\Sigma$ ([[t-sl-classification]]).
- $\pi_1$ records loops up to deformation. It vanishes for every sphere of dimension at least 2 ([[t-sl-sphere-loops]]), and it is $\ZZ^2$ for the torus ([[t-sl-torus]]).
- A closed simply connected surface is $S^2$ ([[t-sl-surface-test]]). The same statement for $S^3$ is the theorem of this page ([[c-sl-poincare]]).

The next chapter builds $S^3$ so that it can be seen, and shows why Poincare had to ask about loops and not about a simpler invariant.
:::
