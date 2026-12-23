---
id: the-three-sphere
title: The three-sphere and its impostor
part: 1
summary: After this chapter you can picture the three-sphere in two ways, exhibit a manifold that homology cannot tell from it, and prove that a closed simply connected 3-manifold has the homotopy type of a sphere.
needs: [surfaces-and-loops]
---

::: plain
The three-sphere is a three-dimensional space that closes up on itself in every direction, the way the surface of a ball does in two. You can build it by gluing two solid balls together along their skins. Poincare first believed that a simple count of holes would recognize it, and then found a different space with the same count. In that space some loop gets stuck, which is why his question is about loops.
:::

Before proving that something must be $S^3$, we should know what $S^3$ looks like and what it can be confused with. This chapter supplies both. It also translates the hypothesis "every loop shrinks" into a stronger form, that $M$ is a homotopy sphere. The final step of the proof uses that form, since the argument that makes the Ricci flow stop needs $\pi_2(M) = 0$ and $\pi_3(M) \cong \ZZ$, not just $\pi_1(M) = 0$.

## What the three-sphere is {#s-ts-definition}

:::: definition {#d-ts-sphere title="three-sphere"}
The *three-sphere* is the set of points at distance 1 from the origin of $\RR^4$,
$$
S^3 = \{(x, y, z, w) \in \RR^4 : x^2 + y^2 + z^2 + w^2 = 1\}.
$$ {#eq-ts-sphere}
It is a closed 3-manifold. It is not the solid ball $B^3$, which has a boundary, and it is not the surface of an ordinary ball, which is $S^2$.
::::

The equation is short, but it asks us to see four dimensions. Two constructions bring it back to three.

### Two balls glued along their skins

Slice $S^3$ at a fixed height $w$. The slice is the set of $(x, y, z)$ with $x^2 + y^2 + z^2 = 1 - w^2$, a two-sphere of radius $\sqrt{1 - w^2}$. As $w$ runs from $-1$ to $1$ the slice starts as a point, grows to the unit sphere at $w = 0$, and shrinks back to a point.

The lower half $w \le 0$ is therefore a stack of concentric spheres of radius $0$ to $1$, which is a solid ball. The projection $(x, y, z, w) \mapsto (x, y, z)$ makes this exact: it maps the lower half one-to-one onto $B^3$. The upper half is another copy of $B^3$, and the two share the unit sphere $w = 0$. So
$$
S^3 = B^3 \cup_{S^2} B^3,
$$ {#eq-ts-two-balls}
two solid balls with each boundary point of one glued to the same boundary point of the other. This is the exact analog of $S^2$ as two disks, the hemispheres, glued along the equator. A traveler who walks out through the skin of one ball finds herself walking in through the skin of the other.

Now remove a single point instead of a half. Stereographic projection from $(0, 0, 0, 1)$,
$$
(x, y, z, w) \longmapsto \frac{(x, y, z)}{1 - w},
$$ {#eq-ts-stereographic}
is a homeomorphism from $S^3$ minus that point to $\RR^3$. So $S^3$ is ordinary space with one point added at infinity. All the pictures below are drawn in $\RR^3$ by this map.

One consequence is immediate. By [[t-sl-sphere-loops]] with $n = 3$, $\pi_1(S^3) = 0$. The three-sphere passes Poincare's test.

### A sphere filled with linked circles

The second picture uses complex numbers. Write a point of $\RR^4 = \CC^2$ as $(z_1, z_2)$, so that $S^3$ is given by $\abs{z_1}^2 + \abs{z_2}^2 = 1$. Multiplying both coordinates by $e^{i\theta}$ stays on $S^3$, so each point lies on a circle
$$
\{(e^{i\theta} z_1, e^{i\theta} z_2) : \theta \in [0, 2\pi]\}.
$$ {#eq-ts-hopf}
These are the *Hopf circles*. They fill $S^3$ without crossing. Two points are on the same circle exactly when the ratio $z_1/z_2 \in \CC \cup \{\infty\}$ is the same, and $\CC \cup \{\infty\}$ is a two-sphere. So $S^3$ is a family of circles with one circle for each point of $S^2$.

:::: proposition {#t-ts-hopf-linking title="Any two Hopf circles are linked exactly once"}
Two distinct Hopf circles in $S^3$ have linking number $\pm 1$.
::::

::: proof
Two distinct points of $\CC \cup \{\infty\}$ can be moved continuously, without ever meeting, to $0$ and $\infty$. The circles above them move along and stay disjoint, so their linking number does not change. It is enough to treat the circles $C_0 = \{z_1 = 0\}$ and $C_\infty = \{z_2 = 0\}$.

Write $z_1 = x + iy$ and $z_2 = z + iw$. On $C_\infty$ we have $z = w = 0$, so [[eq-ts-stereographic]] sends it to the unit circle in the $xy$-plane. On $C_0$ we have $x = y = 0$ and $z^2 + w^2 = 1$, so its image is the set of points $(0, 0, z/(1 - w))$, which is the whole $z$-axis together with the point at infinity. The unit disk in the $xy$-plane is bounded by the first circle, and the $z$-axis crosses it exactly once. The linking number counts such crossings with sign, so it is $\pm 1$.
:::

The circles are all contractible, because $\pi_1(S^3) = 0$, and yet no two of them can be pulled apart. Contracting a loop is allowed to push it through other loops. Dimension 3 is where circles can link, and this entanglement is a large part of what makes the subject hard.

:::: figure {#f-ts-three-sphere viz="pc3-three-sphere" height="480"}
The three-sphere is two solid balls glued along their boundary, and it is also filled by circles, any two of which are linked once.

```vizspec
Purpose: make S^3 visible in two ways, two balls glued along a sphere, and a family of linked circles.
Scene: view A, two translucent blue balls side by side, with a gold point on the boundary of one and its partner at the same position on the boundary of the other. A slice sphere is drawn inside the ball that contains it. View B, the stereographic projection of nested Hopf tori, with 24 fiber circles in shades of blue and two chosen fibers in gold and teal. A small base sphere at the corner holds the two chosen points in the same two colors.
Controls: a toggle between "two balls" and "Hopf circles". View A: a slider for the fourth coordinate w from -1 to 1. View B: drag either point on the base sphere. Drag the stage to orbit, elevation clamped to +-60 degrees, with a reset button.
Motion: in view A the slice grows from a point to the equator sphere in one ball for w from -1 to 0, then passes to the other ball and shrinks to a point for w from 0 to 1. In view B the two fibers follow the dragged points and stay linked. Reduced motion: view B with the points a third of a turn apart.
Reader takeaway: S^3 is closed up in every direction, and it is filled by circles, any two of them linked once.
Data: the slice at w has radius sqrt(1 - w^2). The fiber over the base point with angles (2 eta, phi) is (e^{i theta} cos eta, e^{i (theta + phi)} sin eta) for theta in [0, 2 pi], with real coordinates (x, y, z, w), projected by (x, y, z)/(1 - w). Clip a fiber that passes near the projection point and draw it as a line through the stage.
```
::::

## The false theorem of 1900 {#s-ts-false-theorem}

There is an older and coarser invariant than $\pi_1$. The *homology* group $H_k(M)$ is built from closed $k$-dimensional pieces of $M$, with two of them counted as equal when together they bound a $(k+1)$-dimensional piece. For $k = 1$ it relates to loops by a simple rule: $H_1(M)$ is $\pi_1(M)$ made commutative,
$$
H_1(M) \cong \pi_1(M) / [\pi_1(M), \pi_1(M)].
$$ {#eq-ts-abelianization}
Homology is easier to compute than $\pi_1$, because it is linear algebra over $\ZZ$. For $S^3$ it is $H_0 = H_3 = \ZZ$ and $H_1 = H_2 = 0$.

In 1900 Poincare stated that a closed manifold with the homology of a sphere is a sphere [@milnor-clay, §2]. Four years later he refuted this himself. The gap is visible in [[eq-ts-abelianization]]. A group can be far from trivial and still vanish when it is made commutative. A group that equals its own commutator subgroup is called *perfect*, and a manifold with a perfect fundamental group hides all its loops from homology.

:::: definition {#d-ts-homology-sphere title="Poincare homology sphere"}
Let $I_{60} \subset \SO(3)$ be the group of the 60 rotations that carry a fixed regular icosahedron to itself. The *Poincare homology sphere* is
$$
P^3 = \SO(3)/I_{60}.
$$
A point of $P^3$ is one regular icosahedron inscribed in the unit sphere of $\RR^3$, in some position. The space is three-dimensional because it takes two numbers to place a vertex on the sphere and one more to choose the direction to a neighboring vertex. It is a closed 3-manifold. It is not an icosahedron.
::::

::::: card {#t-ts-homology-sphere kind="theorem" title="The Poincare homology sphere has the homology of $S^3$ and a loop that cannot be contracted" source="poincare-1904"}
:::: statement
The manifold $P^3$ has $H_k(P^3) \cong H_k(S^3)$ for every $k$, and $\pi_1(P^3)$ is a perfect group of order 120. Fix an icosahedron and rotate it about one of its vertices through the angles $0 \le \theta \le 2\pi/5$. This is a simple closed curve in $P^3$ that cannot be deformed to a point.
::::
:::: plain
Turn an icosahedron by a fifth of a turn about a corner, and it lands exactly on itself. In the space of all positions, that motion is a closed loop. It cannot be undone, although every test that counts holes says the space is a sphere.
::::
:::: why
It shows that the hypothesis of the Poincare Conjecture is about the right thing. Homology is not enough, so any proof must use the vanishing of $\pi_1$ itself, and not only of $H_1$. The space also returns later: it has constant positive curvature, so the Ricci flow shrinks it to a point just as it shrinks $S^3$, and only the last step of the proof tells the two apart.
::::
:::: idea
The rotation group $\SO(3)$ is covered twice by $S^3$, the unit quaternions. So $P^3$ is $S^3$ divided by a group of 120 quaternions, and a loop in $P^3$ is contractible exactly when its lift to $S^3$ closes up. The lift of the fifth of a turn ends at a different quaternion from the one where it began.
::::
:::: proof
*Lift to $S^3$.* Identify $S^3$ with the unit quaternions, which form the group $\SU(2)$. A unit quaternion $q$ acts on the space $\RR^3$ of imaginary quaternions by $v \mapsto q v q^{-1}$, which is a rotation. For a unit vector $a \in \RR^3$, the quaternion
$$
q_\theta = \cos\tfrac{\theta}{2} + \sin\tfrac{\theta}{2}\, a
$$ {#eq-ts-quaternion}
gives the rotation about $a$ through the angle $\theta$. The map $S^3 \to \SO(3)$ is onto, and $q$ and $-q$ give the same rotation, so it is two-to-one. Let $G \subset S^3$ be the set of quaternions whose rotation lies in $I_{60}$. It is a group of order $2 \cdot 60 = 120$, and
$$
P^3 = \SO(3)/I_{60} = S^3/G.
$$
Here $G$ acts by multiplication on the right, which has no fixed points, since $xh = x$ forces $h = 1$. So $S^3 \to P^3$ is a covering with 120 sheets. Because $\pi_1(S^3) = 0$, it is the universal covering, and $\pi_1(P^3) \cong G$.

*The loop.* Let $a$ point to a vertex. The rotations about $a$ in $I_{60}$ are the multiples of $2\pi/5$. So the rotated icosahedra for $0 \le \theta < 2\pi/5$ are all different, and the one at $2\pi/5$ equals the first: the curve is closed and simple. Its lift to $S^3$ that starts at $1$ is $q_\theta$, and it ends at $q_{2\pi/5} = \cos\frac{\pi}{5} + \sin\frac{\pi}{5}\, a$. This has real part $0.809$, so it is not $1$. The lift does not close up, so the loop is not contractible.

*The group is perfect.* The group $I_{60}$ is isomorphic to the alternating group $A_5$, which is simple and not commutative, so it equals its own commutator subgroup. Therefore the commutator subgroup $G' = [G, G]$ maps onto $I_{60}$, and it has order 60 or 120. Suppose the order is 60. Then $G' \to I_{60}$ is an isomorphism. The group $I_{60}$ contains a half turn, an element of order 2, so $G'$ contains an element $q$ of order 2 as well. A unit quaternion with $q^2 = 1$ is $\pm 1$, so $q = -1$. But $-1$ maps to the identity, which contradicts the isomorphism. Hence $G' = G$.

*Homology.* By [[eq-ts-abelianization]], $H_1(P^3) = G/G' = 0$. The manifold is oriented, because multiplication by a unit quaternion is a rotation of $\RR^4$. By Poincare duality and the universal coefficient theorem, $H_2(P^3) \cong H^1(P^3) \cong \operatorname{Hom}(H_1(P^3), \ZZ) = 0$. Finally $H_0 = H_3 = \ZZ$, as for every closed connected oriented 3-manifold.
::::
:::: example
Repeat the loop five times. The icosahedron makes one full turn, $\theta = 2\pi$, and the lift ends at $q_{2\pi} = -1$. That is still not $1$, so the full turn is not contractible either. Repeat ten times, two full turns, and the lift ends at $q_{4\pi} = 1$. So the loop has order 10 in $\pi_1(P^3)$. The last fact, that two full turns can be undone and one cannot, is the well-known belt trick.
::::
:::: used
- The reason that [[c-sl-poincare]] is about $\pi_1$.
- An example of a spherical manifold in [[t-wd-geometrization-poincare]] and of a prime manifold in [[s-wd-primes]].
::::
:::::

Poincare's space has another classical description that can be drawn. Take a solid dodecahedron and glue each face to the opposite face. Opposite faces of a dodecahedron are turned against each other by a tenth of a full turn, so the gluing needs a twist of at least 1/10. The smallest twist gives $P^3$ [@kirby-scharlemann]. A twist of 3/10 or 5/10 also gives a closed 3-manifold, and neither is $P^3$ [@weber-seifert].

After the 1/10 gluing, the 20 vertices become 5, the 30 edges become 10, and the 12 faces become 6. With the one solid cell, the alternating count is $5 - 10 + 6 - 1 = 0$, as it must be for a closed 3-manifold. The other two gluings also give $0$: $1 - 6 + 6 - 1$ and $10 - 15 + 6 - 1$. That count cannot tell the three apart. Here $H_1$ can, since it is $0$, $(\ZZ/5)^3$, and $\ZZ/2$. What it cannot do is tell the first of them from $S^3$.

:::: figure {#f-ts-homology-sphere viz="pc3-homology-sphere" height="480"}
Gluing opposite faces of a dodecahedron with a 1/10 turn gives a manifold that homology cannot tell from $S^3$, and a different twist gives a different manifold.

```vizspec
Purpose: show how the Poincare homology sphere is built, and that a change of twist gives a different manifold.
Scene: a blue wireframe dodecahedron with one pair of opposite faces filled in gold and teal, and matching arrows on both. One class of identified edges is highlighted. A side panel lists the cell counts after gluing, H_1, and the geometry.
Controls: a twist select, 1/10, 3/10, or 5/10 of a turn. A stepper through the 6 face pairs. A tap on an edge highlights its class. Drag to orbit, with a reset button.
Motion: the gold face lifts off, turns by the twist, and travels through the solid to the opposite face. Reduced motion: twist 1/10 with one edge class lit.
Reader takeaway: with the smallest twist, homology sees a sphere although loops do not.
Data: vertices, edges, faces, and cells after gluing. Twist 1/10: 5, 10, 6, 1, edge classes of size 3, H_1 = 0, spherical geometry. Twist 3/10: 1, 6, 6, 1, edge classes of size 5, H_1 = (Z/5)^3, hyperbolic geometry. Twist 5/10: 10, 15, 6, 1, edge classes of size 2, H_1 = Z/2, the manifold is RP^3 with spherical geometry. Compute the classes by union-find from the gluing, and assert these counts.
```
::::

## Simply connected means homotopy sphere {#s-ts-homotopy-sphere}

The example shows that $H_1 = 0$ is too weak. In the other direction, $\pi_1 = 0$ is stronger than it looks. In dimension 3 it controls every higher homotopy and homology group at once.

:::: definition {#d-ts-homotopy-sphere title="homotopy sphere"}
Two spaces are *homotopy equivalent* if there are maps $f: X \to Y$ and $h: Y \to X$ such that $h \circ f$ and $f \circ h$ can be deformed to the identity maps. A *homotopy sphere* is a closed $n$-manifold that is homotopy equivalent to $S^n$. The definition does not say that it is homeomorphic to $S^n$. That is what the Poincare Conjecture asserts.
::::

We also need the higher homotopy groups. The group $\pi_k(M)$ consists of maps $S^k \to M$ with a fixed base point, up to deformation. The next theorem says that for simply connected $M$ there is nothing to see until $k = 3$, and that there the manifold itself is the only thing to see.

::::: card {#t-ts-homotopy-sphere kind="theorem" title="A closed simply connected 3-manifold is a homotopy sphere" source="hatcher"}
:::: statement
Let $M$ be a closed 3-manifold with $\pi_1(M) = 0$. Then $\pi_2(M) = 0$, $\pi_3(M) \cong \ZZ$, and there is a homotopy equivalence $S^3 \to M$.
::::
:::: plain
If loops cannot get stuck, then neither can two-dimensional spheres, and the space can be wrapped by a three-sphere exactly once. As far as flexible deformations can tell, the space is a three-sphere already.
::::
:::: why
The group $\pi_3(M) \cong \ZZ$ is what drives the end of the proof. It provides a family of loops that sweeps over $M$ and cannot be deformed away, and the area needed to fill those loops acts as a clock for the Ricci flow. Without this theorem there would be no such family, and no proof that the flow ends. The theorem also shows what the conjecture really asks: to upgrade a homotopy equivalence to a diffeomorphism.
::::
:::: idea
Poincare duality pairs dimension 1 with dimension 2, so if $M$ has no one-dimensional homology it has no two-dimensional homology. The first homology that is left is in dimension 3, where it comes from $M$ itself. For a simply connected space, the first nonzero homology group and the first nonzero homotopy group agree.
::::
:::: proof
*Homology.* A simply connected manifold is orientable. Since $H_1(M)$ is a quotient of $\pi_1(M)$, it is $0$. By Poincare duality and the universal coefficient theorem [@hatcher, §3.1 and §3.3],
$$
H_2(M) \cong H^1(M) \cong \operatorname{Hom}(H_1(M), \ZZ) = 0, \qquad H_3(M) \cong \ZZ.
$$

*Homotopy.* The Hurewicz theorem says that for a simply connected space the first nonzero $\pi_k$ with $k \ge 2$ is isomorphic to the first nonzero $H_k$ [@hatcher, §4.2]. So $\pi_2(M) \cong H_2(M) = 0$, and then $\pi_3(M) \cong H_3(M) \cong \ZZ$.

*The map.* Let $f: S^3 \to M$ represent a generator of $\pi_3(M)$. The Hurewicz isomorphism takes the class of $f$ to $f_*[S^3]$, so $f_*$ sends a generator of $H_3(S^3)$ to a generator of $H_3(M)$. All other positive-degree homology groups of both spaces vanish, so $f$ induces an isomorphism on every homology group. Whitehead's theorem says that a map between simply connected cell complexes with this property is a homotopy equivalence [@hatcher, §4.2]. Closed manifolds have the homotopy type of cell complexes, so $f$ is a homotopy equivalence.
::::
:::: example
In dimension 4 the argument stops working, because duality pairs dimension 2 with itself. The manifold $S^2 \times S^2$ is closed and simply connected, but $H_2(S^2 \times S^2) = \ZZ^2$, so it is not a homotopy sphere. This is why the conjecture in dimension 4 and above assumes "homotopy sphere" and not just "simply connected" [@milnor-clay, §3].
::::
:::: used
- The comparison of dimensions in [[s-wd-general-position]].
- The finite extinction argument of Part III, which uses $\pi_2(M) = 0$ and $\pi_3(M) \cong \ZZ$.
::::
:::::

A homotopy equivalence is a weak kind of sameness. A point is homotopy equivalent to $\RR^3$, and the map $f$ above may fold and crease the sphere badly. The step from there to a diffeomorphism is the whole problem.

::: recap
- $S^3$ is two balls glued along $S^2$ ([[eq-ts-two-balls]]), or $\RR^3$ with a point at infinity ([[eq-ts-stereographic]]), or a family of linked circles ([[t-ts-hopf-linking]]). It satisfies $\pi_1(S^3) = 0$.
- $P^3 = \SO(3)/I_{60}$ has the homology of $S^3$ but $\pi_1$ of order 120. The rotation of an icosahedron through $2\pi/5$ about a vertex is a loop that cannot be contracted ([[t-ts-homology-sphere]]).
- A closed simply connected 3-manifold is a homotopy sphere, with $\pi_2 = 0$ and $\pi_3 \cong \ZZ$ ([[t-ts-homotopy-sphere]]).

The next chapter asks why topologists could settle this question in dimension 5 and above long before they could settle it in dimension 3.
:::
