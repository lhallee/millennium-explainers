# Source digest

Section and theorem numbers, formulas, and exact scope, taken from the local copies in `sources/poincare/` and read
on 2026-12-22. "I", "II", and "III" are Perelman's three papers. Items marked **ours** are derived or checked here
and do not appear in the sources. Perelman's Paper I sections 8 to 10 were read for statements, not line by line.

## Milnor, official problem description

- **Section 1.** Closed oriented surfaces are classified by genus. The question of 1904: if every simple closed curve
  in a compact 3-manifold can be deformed continuously to a point, is the manifold homeomorphic to $S^3$? Poincare's
  comment: "Mais cette question nous entrainerait trop loin" (accent omitted here).
- **Section 2.** Poincare first claimed in 1900 that homology suffices. The 1904 counterexample is the space of regular
  icosahedra inscribed in the unit sphere, $\SO(3)/I_{60}$. Its fundamental group is perfect of order 120. A
  noncontractible loop rotates an icosahedron about a vertex through $0 \le \theta \le 2\pi/5$. Whitehead's false proof
  of 1934 led to his contractible open 3-manifold that is not $\RR^3$.
- **Section 3.** For $n > 3$ the hypothesis must be "homotopy sphere", because $S^2 \times S^2$ is simply connected.
  Stallings and Zeeman, then Smale, treat $n \ge 5$. Freedman treats $n = 4$ topologically. Verbatim: "It is not known
  whether every smooth homotopy 4-sphere is diffeomorphic to $S^4$" (text of 2004). In dimension 3 the topological,
  piecewise linear, and smooth theories agree.
- **Section 4.** Thurston's geometrization conjecture and the eight geometries. Elliptization: finite $\pi_1$ implies
  $S^3/G$. Poincare is the case of trivial $G$.
- **Section 5.** Round $S^3$ of radius $r$: $R_{ij} = 2g_{ij}/r^2$ and $R = 6/r^2$. Ricci flow "behaves much like the
  heat equation". The analogy of a cold rod is Milnor's.

## Paper I: the entropy formula

### Sections 1 and 2, the functional $\cF$

- (1.1) $\cF(g, f) = \int_M (R + \abs{\nabla f}^2)\, e^{-f}\,\dd V$.
- With the measure $\dd m = e^{-f}\dd V$ fixed, the gradient flow is
  $\partial_t g_{ij} = -2(R_{ij} + \nabla_i\nabla_j f)$, which is Ricci flow up to diffeomorphism.
- (1.3) $\partial_t g_{ij} = -2R_{ij}$ and $\partial_t f = -\Delta f + \abs{\nabla f}^2 - R$.
- (1.4) $\partial_t \cF = 2\int_M \abs{R_{ij} + \nabla_i\nabla_j f}^2 e^{-f}\,\dd V$.
- Section 2: $\lambda(g) = \inf \cF$ is the lowest eigenvalue of $-4\Delta + R$ and is nondecreasing. No nontrivial
  steady or expanding breathers on closed manifolds.

### Section 3, the entropy $\cW$

- (3.1) $\cW(g, f, \tau) = \int_M [\tau(\abs{\nabla f}^2 + R) + f - n]\,(4\pi\tau)^{-n/2} e^{-f}\,\dd V$, with
  (3.2) $\int_M (4\pi\tau)^{-n/2} e^{-f}\,\dd V = 1$.
- (3.3) $\partial_t f = -\Delta f + \abs{\nabla f}^2 - R + \tfrac{n}{2\tau}$ and $\partial_t \tau = -1$. Equivalently
  $\boxstar u = 0$ for $u = (4\pi\tau)^{-n/2} e^{-f}$.
- (3.4) $\partial_t \cW = \int_M 2\tau\,\bigl|R_{ij} + \nabla_i\nabla_j f - \tfrac{1}{2\tau} g_{ij}\bigr|^2
  (4\pi\tau)^{-n/2} e^{-f}\,\dd V$.
- $\mu(g, \tau) = \inf_f \cW$. Along the flow $\mu(g(t), t_0 - t)$ is nondecreasing in $t$.

### Section 4, no local collapsing I

- Theorem 4.1: if $M$ is closed and $T < \infty$, then $g(t)$ is not locally collapsing at $T$.
- Mechanism: suppose $\abs{\Rm} \le r_k^{-2}$ on $B_k = B(p_k, r_k)$ and $r_k^{-n}\Vol B_k \to 0$. A cutoff of $B_k$ as
  test function gives $\mu(g(t_k), r_k^2) \to -\infty$. Monotonicity gives
  $\mu(g(t_k), r_k^2) \ge \mu(g(0), t_k + r_k^2)$, which is bounded below for bounded $t_k$. Contradiction.
- Definition 4.2: $g$ is $\kappa$-noncollapsed on the scale $\rho$ if every ball of radius $r < \rho$ with
  $\abs{\Rm} \le r^{-2}$ on it has volume at least $\kappa r^n$. Corollary: blow-up limits are $\kappa$-noncollapsed
  ancient solutions.

### Section 7, $\cL$-length and reduced volume

- (7.1) $\cL(\gamma) = \int_{\tau_1}^{\tau_2} \sqrt\tau\,(R(\gamma(\tau)) + \abs{\dot\gamma(\tau)}^2)\,\dd\tau$ for the
  backward flow $\partial_\tau g = 2\Ric$.
- (7.2) geodesic equation $\nabla_X X - \tfrac12\nabla R + \tfrac{1}{2\tau}X + 2\Ric(X, \cdot) = 0$.
- $\ell(q, \tau) = L(q, \tau)/(2\sqrt\tau)$, and $\Vred(\tau) = \int_M \tau^{-n/2} e^{-\ell(q, \tau)}\,\dd q$ is
  nonincreasing in $\tau$, strictly unless the solution is a gradient shrinking soliton.
- (7.13) $\ell_\tau - \Delta\ell + \abs{\nabla\ell}^2 - R + \tfrac{n}{2\tau} \ge 0$.
- (7.15) gives $\min_q \ell(q, \tau) \le n/2$ for every $\tau$.
- Section 7.3: second, local proof of noncollapsing. Section 8.2: no local collapsing II.
- (11.2) the Euclidean value of $\Vred$ is $(4\pi)^{n/2}$.

### Sections 11 and 12, ancient solutions and canonical neighborhoods

- 11.1: standing assumptions for ancient $\kappa$-solutions, with the trace Harnack inequality
  $R_t + 2\langle X, \nabla R\rangle + 2\Ric(X, X) \ge 0$.
- 11.2: rescaled backward limits exist and are nonflat gradient shrinking solitons.
- 11.3: the only oriented two-dimensional ancient $\kappa$-solution is the round sphere. This removes the cigar.
  The word "cigar" does not occur in the paper.
- 11.4: asymptotic volume ratio zero. 11.7: compactness modulo scaling in dimension 3. 11.8: necks. 11.9: a universal
  $\kappa_0$ for solutions that are not round quotients.
- 12.1: with almost nonnegative curvature and noncollapsing, every point of sufficiently high curvature has a large
  parabolic neighborhood close to an ancient $\kappa$-solution.
- 12.2: misstated, and corrected in II.6.2. Section 13 is a sketch, and its claim on horn volume is retracted in II.

## Paper II: Ricci flow with surgery

- **Definitions.** $\varepsilon$-neck: after rescaling, $\varepsilon$-close to $S^2 \times I$ with scalar curvature 1
  and length $2\varepsilon^{-1}$. Strong $\varepsilon$-neck: the same along a parabolic neighborhood in time.
  $\varepsilon$-cap: $B^3$ or $\RR P^3 \setminus \bar B^3$. Also $\varepsilon$-tube, $\varepsilon$-horn, double horn, and
  capped horn.
- **1.5, canonical neighborhoods.** (a) strong $\varepsilon$-neck, (b) $\varepsilon$-cap, (c) closed and diffeomorphic to
  $S^3$ or $\RR P^3$, (d) closed of constant positive curvature. (1.3): $\abs{\nabla R} < \eta R^{3/2}$ and
  $\abs{R_t} < \eta R^2$.
- **Section 2, standard solution.** Starts from a capped half-cylinder, exists on $[0, 1)$, is unique, rotationally
  symmetric, and has $\Rmin \ge \mathrm{const}\,(1 - t)^{-1}$.
- **Section 3, first singular time.** If $\Omega = \varnothing$ then $M$ is $S^3$, $\RR P^3$, $S^2 \times S^1$, or
  $\RR P^3 \csum \RR P^3$. Otherwise $M$ is a connected sum of the capped components of $\Omega$ that meet $\Omega_\rho$,
  with finitely many copies of $S^2 \times S^1$ and $\RR P^3$.
- **Section 4, the cut.** Lemma 4.3 finds, for $\rho = \delta r$, a radius $h < \delta\rho$ such that a point of a horn
  with $R \ge h^{-2}$ is the center of a strong $\delta$-neck. 4.4: cut along the middle sphere and glue a cap. Surgery
  removes volume at least of order $h^3$, so surgery times are discrete. 4.5: after surgery the metric near the cap
  follows the standard solution.
- **Section 5, the induction.** Proposition 5.1: there are decreasing sequences $r_j$, $\kappa_j$, $\bar\delta_j$ such
  that the flow with surgery exists for all time (it may become empty), is $\kappa_j$-noncollapsed, and satisfies the
  canonical neighborhood assumption with parameter $r_j$ on the $j$-th interval. Lemma 5.2: persistence of
  noncollapsing. Lemma 5.3: a barely admissible curve has large $\cL$.
- **Section 6.1.** If $R \ge a > 0$ initially, the flow is extinct by time $3/(2a)$.
- **Section 7.** (7.2), for a normalized initial metric: $\Rmin(t) \ge -\tfrac32\,(t + \tfrac14)^{-1}$. Sections 6 to 8
  serve long-time behavior and geometrization.

## Paper III: finite extinction

- **Theorem 1.1.** If $M$ is closed and oriented and no prime factor is aspherical, then for every initial metric the
  flow with surgery becomes extinct in finite time.
- **The quantity.** $\Lambda M$ is the space of contractible $C^1$ loops. $A(c, g)$ is the infimum of areas of Lipschitz
  disks bounded by $c$. For a family $\Gamma$ of loops, $A(\Gamma, g) = \sup_{c \in \Gamma} A(c, g)$. For a nontrivial
  $\alpha \in \pi_*(\Lambda M, M)$, $A(\alpha, g) = \inf_{\Gamma \in \alpha} A(\Gamma, g)$. Here $\Gamma$ is Perelman's
  letter; the page speaks of "the family".
- **Lemma 1.2.** $\dfrac{\dd}{\dd t} A(t) \le -2\pi - \tfrac12 \Rmin(t)\,A(t)$, in the sense of the limsup of forward
  difference quotients.
- **Mechanism.** On a minimal disk $D$ with boundary $c$ moving by curve shortening, the area changes at rate
  $\int_D (-\tr \Ric^T) + \int_c (-k_g)$. By the Gauss equation the first integrand is
  $-\tfrac12 R - (K - \det \mathrm{II})$ with $\det \mathrm{II} \le 0$. Gauss-Bonnet turns the $K$ and $k_g$ terms into
  $-2\pi$.
- **1.3.** With $\Rmin \ge -\tfrac32\,(t + \mathrm{const})^{-1}$, the ratio $\hat A = A/(t + \mathrm{const})$ satisfies
  $\hat A' \le -2\pi/(t + \mathrm{const})$. The right side is not integrable, so $A$ cannot stay nonnegative forever.
  Surgeries do not increase $A$ in the limit, because of maps with Lipschitz constant near 1.
- **1.4, Remark.** Elliptization follows from I, II sections 1 to 5, and Kneser's theorem. For homotopy spheres
  even Kneser's theorem can be avoided. **1.5** treats general $M$ by prime decomposition.
- **Sections 2 and 3.** Rigor for curve shortening through singularities: ramps in $M \times S^1_\lambda$, after
  Altschuler and Grayson.

### Explicit extinction bounds (ours)

Write $A_0 = A(0)$ and $c_0$ for the constant. Integrating the two forms of the inequality gives

- weak: $T \le c_0\,(e^{A_0/(2\pi c_0)} - 1)$, from Perelman's $\hat A$;
- sharp for the differential inequality: $A(t) \le (t + c_0)^{3/4}\bigl[A_0 c_0^{-3/4} - 8\pi((t + c_0)^{1/4} -
  c_0^{1/4})\bigr]$, so $T \le \bigl(c_0^{1/4} + A_0 c_0^{-3/4}/(8\pi)\bigr)^4 - c_0$.

With $c_0 = 1/4$: $A_0 = 2$ gives $0.505$ (weak $0.643$), $A_0 = 5$ gives $2.350$ (weak $5.780$), and $A_0 = 10$ gives
$11.03$ (weak $145.2$).

## Family 381: the smooth 4-dimensional case

### Scope of the formalization

- Verbatim: "The smooth four-dimensional Poincaré conjecture is false. The formalized proof differs from the arguments in
  the accompanying papers."
- The Lean construction uses torus fillings to build a smooth manifold homeomorphic to $S^4$, and a count of nonabelian
  monopoles rules out a diffeomorphism without computing the Yamabe invariant.
- The one linked comparator statement is the negation of the smooth conjecture
  (`ComparatorChallenges/SmoothPoincare.lean`, lines 35 to 42). The page may say "formalized in Lean" for that
  statement only. We have read the scope file, not checked the Lean build.
- The release lists six papers. Four READMEs are local. "Gluing, sweep operators and skein width in dimension four" and
  "A smoothly knotted two-sphere with infinite cyclic knot group" are known here by title only, so no claim rests on them.

### Results by paper

- **Khovanov homology.** Pairs of parallel, oppositely oriented copies of a fixed torus give linearly independent classes
  in the rational skein lasagna module, while for the standard sphere the empty surface spans it. Every handle
  decomposition of each example needs both 1-handles and 3-handles. Removing an open ball gives an exotic 4-ball that does
  not embed smoothly in the standard $S^4$. Both persist under connected sum with any smooth homotopy 4-sphere.
- **Exact Yamabe invariant.** A smooth homotopy 4-sphere has Yamabe invariant exactly $-8\sqrt2\,\pi \approx -35.54$, and
  every conformal class has Yamabe constant strictly below it. The standard sphere has a positive invariant. Metrics
  built from a complete Kahler-Einstein metric on an open surface approach the value.
- **Polynomial monopole degrees.** $S^4$ has infinitely many pairwise nondiffeomorphic smooth structures with Yamabe
  invariant at most $-8\sqrt2\,\pi$. A signed count of nonabelian monopoles extends to a rational-valued invariant of
  oriented rational homology 4-spheres with $H_1$ of odd order, and is polynomial in the multiplicities of the summands.
- **Connected-sum monoid.** Oriented smooth homotopy 4-spheres under $\csum$ contain a free cyclic submonoid and are not
  finitely generated. The connected-sum powers of the sphere with negative Yamabe invariant are pairwise
  nondiffeomorphic. A second infinite family, detected by Khovanov-type invariants, has the property that finite sums
  with no common member, at least one nonempty, are distinguished. This holds after forgetting orientation.

## Other dimensions, standard facts

- $\Theta_5 = \Theta_6 = 0$, $\Theta_7$ has order 28, $\Theta_8$ has order 2, and $\Theta_{12} = 0$ (Kervaire and Milnor).
  $\Theta_{61} = 0$ is Wang and Xu, whose paper also records the case 56. "False for all $n \ge 7$" is therefore wrong.
- For $n \ge 5$ a homotopy sphere is two standard balls glued by a diffeomorphism of $S^{n-1}$ (for $n = 5$ this uses
  $\Theta_5 = 0$). In dimension 4 a sphere glued from two standard balls is standard by Cerf's theorem, which is
  consistent with the need for 1- and 3-handles.

## Numbers checked here for figures (ours)

| Quantity | Value |
| --- | --- |
| $\cW$ of the Gaussian on $\RR^3$ | $0$ |
| $\cW$ of the shrinking round $S^3$, constant $f$ | $\log(2\sqrt\pi) - \tfrac32 = -0.2345$ |
| $\cW$ of the shrinking cylinder $S^2 \times \RR$ | $\log 2 - 1 = -0.3069$ |
| Euclidean $\Vred$, $n = 3$ | $(4\pi)^{3/2} = 44.547$ |
| $\Vred$ of the round $S^3$ as $\tau \to \infty$ | $16\pi^2 e^{-3/2} = 35.235$ |
| Volume ratio of a ball of radius $r \ge \pi$ in $S^1 \times \RR^2$, circle length $2\pi$ | $2\pi^2/r - 2\pi^4/(3r^3)$ |
| Yamabe invariant of the standard $S^4$ | $8\sqrt6\,\pi = 61.56$ |

The limit $35.235$ equals $(4\pi)^{3/2} e^{-0.2345}$, which ties the two monotone quantities together on the shrinking
sphere.
