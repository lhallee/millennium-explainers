---
id: why-dimension-three
title: Why dimension three is hard
part: 1
summary: After this chapter you can explain why disks separate in dimension 5 and not in dimension 3, reduce the conjecture to prime pieces, and derive it from Thurston's geometrization.
needs: [the-three-sphere]
---

::: plain
More dimensions give more room, and room makes topology easier. In five dimensions two disks that touch can be nudged apart, while in three dimensions they may cross along a line that no nudge removes. That is why the question was settled for high dimensions about forty years before it was settled for dimension 3. The way forward in dimension 3 was to stop pushing disks around and to look for the best geometry on the space.
:::

This chapter explains the choice of tools for the rest of the page. The methods that won in high dimensions need room that dimension 3 does not have, so the proof has to come from somewhere else. Two facts from three-dimensional topology survive and are used in the proof itself: smooth structures cause no trouble, and every 3-manifold splits into prime pieces. The last section states Thurston's picture of those pieces, which tells us that the "somewhere else" is geometry.

## Room to move {#s-wd-general-position}

Why do disks matter? If $\pi_1(M) = 0$, every loop bounds a map of a disk. High-dimensional proofs use such disks as guides: to simplify $M$, slide one part of it across a disk and cancel it against another part. The slide works if the disk is embedded and does not run into other disks. So the first question is whether two disks can be made to miss each other.

The answer is a count. Two planes in $\RR^3$ meet in a line, because each plane is one equation and two equations in three unknowns leave one free. In $\RR^n$ a plane is $n - 2$ equations, two planes are $2(n - 2)$ equations, and the solutions have dimension $n - 2(n - 2) = 4 - n$.

:::: proposition {#t-wd-general-position title="Two disks in general position meet in a set of dimension $4 - n$" source="milnor-hcob"}
Let $D_1$ and $D_2$ be smoothly immersed two-dimensional disks in an $n$-manifold. After an arbitrarily small perturbation, $D_1$ and $D_2$ meet transversally. The intersection is then empty if $n \ge 5$, a set of isolated points if $n = 4$, and a set of arcs and circles if $n = 3$.
::::

::: idea
Near a common point, transversality means that the two tangent planes together span as much as they can. For $n = 4$ they span everything and meet only in $0$. For $n \ge 5$ they cannot span $\RR^n$, since $2 + 2 < 5$, so transversality is possible only if there is no common point. The perturbation exists because the bad positions form a set of measure zero, which is Sard's theorem.
:::

The same count with one disk in place of two shows that for $n \ge 5$ a disk can be pushed off itself, so it can be made embedded. Test the borderline cases with coordinates. In $\RR^4$ the $xy$-plane and the $zw$-plane meet in the origin only, and a small shift of either plane moves the crossing without removing it. In $\RR^5$ shift one of them by $\eta > 0$ in the fifth direction, and they are disjoint.

:::: figure {#f-wd-room viz="pc3-room-to-move" height="440"}
Two disks generically miss each other only from dimension 5 on. For $n \ge 4$ the drawing is a three-dimensional shadow, and the readouts give the extra coordinate that the shadow hides.

```vizspec
Purpose: explain why dimension 3 resisted the methods that settled dimension 5 and above.
Scene: two disks, one gold and one blue, crossing at the center of the stage. A strip at the bottom marks dimensions n = 3 to 8 and the number 4 - n under each. The intersection is drawn in red. For n >= 4 each disk carries a small "height" readout with its extra coordinate at the crossing, and lightness encodes that coordinate over the disk.
Controls: a dimension stepper from 3 to 8. A "push" slider from 0 to 1 that tries to separate the disks. Drag to orbit, with a reset button.
Motion: for n = 3 the disks cross in an arc that slides under the push and does not vanish. For n = 4 the crossing is a dot that moves and does not vanish. For n >= 5 any push above 0 gives the disks different heights at the crossing in the shadow, the red dot goes out, and the disks separate. Reduced motion: n = 3, push 0.5.
Reader takeaway: two disks generically miss each other only from dimension 5 on.
Data: the expected intersection dimension is 2 + 2 - n, printed as 1, 0, -1, -2, -3, -4 for n = 3 to 8, with "empty" under every negative value. For n = 3 compute the intersection arc of the two drawn disks exactly. For n = 4 the disks are the unit disks of the xy-plane and the zw-plane, moved by the push. For n >= 5 the push moves the gold disk in the fifth coordinate.
```
::::

### What happened in each dimension

For $n \ge 5$ the count is negative, and the theorem came quickly. Smale proved that a smooth homotopy sphere of dimension $n \ge 5$ is homeomorphic to $S^n$ [@smale-1961]. He builds the manifold from standard pieces called handles and cancels them in pairs, with embedded disks as guides. Stallings gave a different proof for $n \ge 7$ [@stallings-1960], which Zeeman extended to dimensions 5 and 6 [@milnor-clay, §3]. Notice the conclusion: "homeomorphic", not "diffeomorphic". In dimension 7 the stronger word is false, as Milnor had already shown in 1956 [@milnor-1956].

For $n = 4$ the count is $0$, and disks meet in points that a small push cannot remove. Freedman showed in 1982 that those points can be removed after all, at a price [@freedman-1982]. Each repair creates new crossings, so he repeats it infinitely often, and the limit is a disk that is continuous but not smooth. His theorem says that a homotopy 4-sphere is homeomorphic to $S^4$. It says nothing about diffeomorphism, and the last chapter of this page shows that nothing of the kind could be said.

For $n = 3$ the count is $1$. Disks meet in whole arcs and circles, and even a single disk meets itself that way. There is a remarkable tool, Dehn's lemma, proved by Papakyriakopoulos in 1957, which trades some singular disks for embedded ones [@papakyriakopoulos]. It made three-dimensional topology a rich subject. It did not lead to a proof of the Poincare Conjecture.

::: warning
The count explains why one method fails in dimension 3. It does not prove that every topological method must fail. "Dimension 3 has too little room" is intuition, and it is ours.
:::

## A false proof and a strange space {#s-wd-whitehead}

The lack of room misleads experts too. In 1934 J. H. C. Whitehead published a proof of the conjecture that relied on a sharper claim: every contractible 3-manifold without boundary, compact or not, is homeomorphic to $\RR^3$. A space is *contractible* if the whole of it can be deformed to a point. He then found a counterexample to his own claim [@whitehead-1935; @milnor-clay, §2].

::: steps
1. Start with a solid torus $T_0$ inside $S^3$ that is unknotted. Place it inside a larger unknotted solid torus $T_1$ so that it clasps itself, going forward and then back around the hole. The net number of times that $T_0$ winds around $T_1$ is zero.
2. Choose a homeomorphism $h: S^3 \to S^3$ with $h(T_0) = T_1$, and repeat the pattern outward: $T_{j+1} = h(T_j)$.
3. Take the union of the increasing sequence, $W = \bigcup_j T_j$.
:::

Every loop in $W$ lies in some $T_j$. Because $T_j$ winds around $T_{j+1}$ zero times in total, the loop can be shrunk inside $T_{j+1}$, after it passes through itself. So $\pi_1(W) = 0$, and with a little more work $W$ is contractible.

But $W$ is not $\RR^3$. In $\RR^3$, any loop outside a large ball shrinks without entering the ball. In $W$, for every compact set $K$ that contains $T_0$, the complement $W \setminus K$ is not simply connected [@milnor-clay, §2]. Some loops far away can be shrunk only by coming back through the middle.

The space $W$ is not compact, so it is not a counterexample to Poincare's question. It is a warning about method. Any argument that uses only "loops shrink" and forgets compactness would prove something false. Perelman's proof uses compactness from the start: a closed manifold has a minimum of its curvature, a finite volume, and a finite initial entropy.

## One notion of sameness in dimension three {#s-wd-moise}

The question of 1904 asks for a homeomorphism. Ricci flow is a differential equation, so it needs a smooth manifold and gives a diffeomorphism. In dimension 3 this gap closes.

:::: theorem {#t-wd-moise title="Topological and smooth 3-manifolds are the same" source="moise-1977"}
Every topological 3-manifold has a smooth structure, and two smooth 3-manifolds that are homeomorphic are diffeomorphic.
::::

The result combines Moise's theorem that a 3-manifold can be triangulated in essentially one way with a smoothing theory for triangulated manifolds. Milnor's description of the problem records the agreement of the topological, piecewise linear, and smooth theories [@milnor-clay, §3].

It does two jobs. It lets us start: given a topological $M$, choose a smooth structure and a smooth metric. And it makes one theorem enough: to know that $M$ is diffeomorphic to $S^3$ is the same as to know that it is homeomorphic to $S^3$. In dimension 4 both jobs fail, and the two versions of the conjecture have opposite answers.

## Cutting along spheres {#s-wd-primes}

Three-manifolds can be added.

:::: definition {#d-wd-connected-sum title="connected sum and prime manifold"}
The *connected sum* $M \csum N$ of two oriented 3-manifolds is made by removing an open ball from each and gluing the two boundary spheres by an orientation-reversing diffeomorphism. The result does not depend on the choices, up to diffeomorphism.

A closed 3-manifold $M \not\cong S^3$ is *prime* if $M \cong M_1 \csum M_2$ is possible only when $M_1$ or $M_2$ is $S^3$.
::::

The three-sphere is the unit of this addition. Removing an open ball from $S^3$ leaves a closed ball, by [[eq-ts-two-balls]], and gluing it into the hole in $M$ puts back what was removed:
$$
M \csum S^3 \cong M.
$$ {#eq-wd-unit}

:::: theorem {#t-wd-prime title="Every closed oriented 3-manifold is a connected sum of primes in one way" source="milnor-1962"}
Every closed oriented 3-manifold $M \not\cong S^3$ can be written as $M \cong M_1 \csum \cdots \csum M_k$ with every $M_i$ prime. The $M_i$ are unique up to order and orientation-preserving diffeomorphism.
::::

Existence is due to Kneser [@kneser-1929] and uniqueness to Milnor [@milnor-1962]. The comparison with factoring integers is natural, with $S^3$ in the role of $1$. It has a limit: there is no second operation here that plays the role of adding integers.

The primes include $S^2 \times S^1$, the projective space $\RR P^3$, the Poincare sphere $P^3$, and the three-torus. With one exception, a prime 3-manifold is *irreducible*: every embedded two-sphere in it bounds a ball. The exception is $S^2 \times S^1$, where the sphere $S^2 \times \{\text{point}\}$ does not separate the manifold at all.

:::: figure {#f-wd-primes viz="pc3-prime-decomposition" height="440"}
Cutting along spheres splits a 3-manifold into prime pieces, and the three-sphere is the piece that changes nothing. The shapes are schematic.

```vizspec
Purpose: show connected sum, its unit S^3, and unique decomposition.
Scene: a chain of rounded blue blobs joined by thin tubes, each labeled by its prime, S^2 x S^1, RP^3, P^3, or S^3. A gold sphere, drawn as a ring around the tube, marks the selected tube. Under each blob is its fundamental group. The formula line M = M_1 # M_2 # ... is below the chain.
Controls: buttons that add a summand of each of the four types, up to six. A tap on a tube cuts it. A toggle "simply connected". A reset button.
Motion: a cut closes both sides with teal balls, and the pieces drift apart. An S^3 summand melts into its neighbor and leaves the formula line. With "simply connected" on, every summand with a nontrivial fundamental group is struck out in red. Reduced motion: a chain of four, one tube cut.
Reader takeaway: to identify M, identify its prime pieces. If pi_1(M) = 0, each piece has trivial pi_1 too.
Data: pi_1 of a sum is the free product of the pi_1 of the summands. Labels: Z for S^2 x S^1, Z/2 for RP^3, "order 120" for P^3, and "trivial" for S^3. The shapes are schematic.
```
::::

The decomposition is useful to us because it respects loops.

::::: card {#t-wd-prime-reduction kind="theorem" title="A connected sum is simply connected exactly when every summand is"}
:::: statement
Let $M \cong M_1 \csum \cdots \csum M_k$. Then $\pi_1(M)$ is the free product $\pi_1(M_1) * \cdots * \pi_1(M_k)$. In particular $\pi_1(M) = 0$ if and only if $\pi_1(M_i) = 0$ for every $i$. If moreover every $M_i \cong S^3$, then $M \cong S^3$.
::::
:::: plain
Gluing spaces together along spheres cannot kill a stuck loop. If the whole has no stuck loops, neither does any piece. And if every piece turns out to be a three-sphere, so is the whole.
::::
:::: why
Perelman's proof cuts $M$ along two-spheres many times, and the pieces are identified after they have been cut. This theorem carries the information both ways. It passes the hypothesis $\pi_1 = 0$ from $M$ down to every piece, and it passes the conclusion $S^3$ from the pieces back up to $M$.
::::
:::: idea
The neck of a connected sum is a sphere $S^2$, and $\pi_1(S^2) = 0$. A loop that crosses the neck can be cut there and closed up on each side at no cost, so it is a product of loops from the two sides, with no relations between them.
::::
:::: proof
By induction it is enough to treat $M = M_1 \csum M_2$. Let $M_i^\circ$ be $M_i$ with an open ball removed.

*Removing a ball does not change $\pi_1$.* The manifold $M_i$ is the union of $M_i^\circ$ and a closed ball $B^3$, thickened slightly so that they overlap in $S^2 \times (0, 1)$. All three spaces are path-connected, and the ball and the overlap are simply connected by [[t-sl-sphere-loops]]. Van Kampen's theorem [@hatcher, §1.2] gives $\pi_1(M_i) \cong \pi_1(M_i^\circ) * \pi_1(B^3) = \pi_1(M_i^\circ)$.

*Gluing gives the free product.* The manifold $M$ is the union of $M_1^\circ$ and $M_2^\circ$, again with overlap $S^2 \times (0, 1)$, which is simply connected. Van Kampen's theorem gives $\pi_1(M) \cong \pi_1(M_1^\circ) * \pi_1(M_2^\circ) \cong \pi_1(M_1) * \pi_1(M_2)$.

*Triviality.* Each factor of a free product embeds in it. So the product is trivial exactly when both factors are.

*The last claim.* If every $M_i \cong S^3$, apply [[eq-wd-unit]] $k - 1$ times.
::::
:::: example
Take $M = S^3 \csum P^3 \csum S^3$. Then $M \cong P^3$ and $\pi_1(M)$ has order 120. Take $M = \RR P^3 \csum \RR P^3$. Then $\pi_1(M) \cong \ZZ/2 * \ZZ/2$, which is infinite although both factors are finite: the products $ab$, $abab$, $ababab$, and so on are all different.
::::
:::: used
- The reduction to geometric pieces in [[t-wd-geometrization-poincare]].
- The bookkeeping of surgeries and the final assembly in Part III.
::::
:::::

So a counterexample to the conjecture, if there were one, could be taken prime. The prime $S^2 \times S^1$ is excluded because its $\pi_1$ is $\ZZ$. What remains is to show that no irreducible closed 3-manifold is simply connected except $S^3$ itself, which was left out of the primes by convention.

## Eight geometries and a new kind of question {#s-wd-geometrization}

On surfaces, topology chooses a geometry. A sphere carries a round metric, a torus carries a flat one, and every surface of genus at least 2 carries one of constant negative curvature. In 1982 William Thurston proposed that 3-manifolds behave in a similar way, if they are first cut into the right pieces [@thurston-1982].

A *geometry* here is a complete, simply connected three-dimensional space with a metric so symmetric that any point can be moved to any other by an isometry. We also ask that some manifold of finite volume is modeled on it, and that its symmetry group is as large as possible. Thurston showed that there are exactly eight [@scott-1983].

| Geometry | Curvature | A closed manifold with it | Compact |
| --- | --- | --- | --- |
| $S^3$ | constant, positive | $S^3$, $P^3$ | yes |
| $\RR^3$ | zero | three-torus | no |
| $H^3$ | constant, negative | dodecahedron with 3/10 twist | no |
| $S^2 \times \RR$ | mixed | $S^2 \times S^1$ | no |
| $H^2 \times \RR$ | mixed | (genus 2) $\times\, S^1$ | no |
| $\widetilde{\operatorname{SL}_2(\RR)}$ | mixed | unit tangents, genus 2 | no |
| Nil | mixed | twisted circle bundle over a torus | no |
| Sol | mixed | torus bundle with a stretching map | no |

:::: theorem {#t-wd-geometrization title="Geometrization: every closed 3-manifold is built from geometric pieces" source="kleiner-lott"}
Let $M$ be a closed oriented prime 3-manifold. Then $M$ can be cut along a finite collection, possibly empty, of disjoint embedded tori, each of which injects on $\pi_1$, so that the interior of every piece carries a complete metric of finite volume locally modeled on one of the eight geometries.
::::

Thurston conjectured this and proved it for large classes of manifolds. The general case follows from Perelman's work on the long-time behavior of Ricci flow, with later completions by several authors, and this page states it without proof. It is placed here because it explains the shape of the answer. The Poincare Conjecture is what geometrization says when there are no loops.

::::: card {#t-wd-geometrization-poincare kind="theorem" title="Geometrization implies the Poincare Conjecture"}
:::: statement
If [[t-wd-geometrization]] holds, then every closed simply connected 3-manifold is diffeomorphic to $S^3$.
::::
:::: plain
Suppose every space can be given a best geometry, piece by piece. A space without stuck loops has to be a single piece, and that piece must be its own geometric model. Only one of the eight models is finite in size, and it is the three-sphere.
::::
:::: why
It turns a question about loops into a question about metrics. To prove the conjecture, find a metric of constant positive curvature on $M$. This is the plan that the rest of the page carries out, although the final argument reaches $S^3$ by a shorter road that avoids most of geometrization.
::::
:::: idea
Each part of the hypothesis removes one possibility. No loops means no tori to cut along. It also means that $M$ equals its own universal covering, which is the model space. Compactness then selects the model.
::::
:::: proof
Let $M$ be closed with $\pi_1(M) = 0$, and suppose $M \not\cong S^3$. By [[t-wd-prime]] and [[t-wd-prime-reduction]] we may replace $M$ by one of its prime summands, which is again simply connected and not $S^3$.

*No tori.* A torus in the collection of [[t-wd-geometrization]] has $\pi_1 \cong \ZZ^2$, and this group injects into $\pi_1(M) = 0$. That is impossible, so the collection is empty. Hence $M$ itself carries a complete metric locally modeled on one geometry $E$.

*$M$ is the model.* A complete manifold locally modeled on $E$ has universal covering $E$. Since $\pi_1(M) = 0$, $M$ is its own universal covering, so $M \cong E$.

*Compactness.* $M$ is compact, and $S^3$ is the only compact space among the eight. So $M \cong S^3$, which contradicts the assumption.
::::
:::: example
Drop the hypothesis on loops to only "$\pi_1(M)$ is finite". Then the universal covering is still compact, so the model is still $S^3$, and $M \cong S^3/G$ for a finite group $G \subset \SO(4)$ that acts freely. This is Thurston's Elliptization Conjecture, also a theorem now. For $G$ of order 120 as in [[t-ts-homology-sphere]] it gives $P^3$, and for trivial $G$ it gives $S^3$ [@milnor-clay, §4].
::::
:::: used
- The search for a metric of constant curvature begins in [[curvature-and-heat]].
- The first case where the plan succeeds is [[t-hp-positive-ricci]].
::::
:::::

How do we find the best metric on a manifold that we know nothing about? Guessing is hopeless. Hamilton's idea was to start with any metric at all and let it improve itself.

::: recap
- Two disks meet in dimension $4 - n$ ([[t-wd-general-position]]). Methods that need disjoint disks work for $n \ge 5$, need infinite constructions for $n = 4$, and lack room for $n = 3$.
- Compactness is essential: Whitehead's open manifold is contractible and is not $\RR^3$ ([[s-wd-whitehead]]).
- In dimension 3, homeomorphic manifolds are diffeomorphic ([[t-wd-moise]]), so a smooth method is enough.
- $\pi_1$ of a connected sum is the free product, $S^3$ is the unit, and a sum of copies of $S^3$ is $S^3$ ([[t-wd-prime-reduction]]). This is used every time the proof cuts the manifold.
- Geometrization would settle the question by finding the best metric ([[t-wd-geometrization-poincare]]).

Part II builds the machine that looks for that metric.
:::
