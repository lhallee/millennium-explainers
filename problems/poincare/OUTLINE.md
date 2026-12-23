# Poincare Conjecture: outline and status

The main session owns this file. It fixes the curriculum, the facts each chapter must carry, and the boundaries
between chapters. Status on 2026-12-22: framing complete, no chapter or figure written.

## The claim of the page

1. **Dimension 3, true.** Every closed simply connected 3-manifold is diffeomorphic to $S^3$ (Perelman, 2002 and
   2003, completing Hamilton's program). The Clay Mathematics Institute awarded the prize in 2010 and Perelman
   declined it. The proof is presented as established mathematics.
2. **Dimension 4, topological, true.** Freedman, 1982.
3. **Dimension 4, smooth, false.** OpenAI family 381, 4 December 2026. The page names the source and the read date,
   and separates what the release formalized in Lean from what its papers state.

## Sources

| Key | What | Local copy |
| --- | --- | --- |
| `milnor-clay` | Official problem description, 8 pages | `sources/poincare/clay_poincare_milnor.pdf` |
| `perelman-entropy` | Paper I, 39 pages | `sources/poincare/perelman1.pdf` |
| `perelman-surgery` | Paper II, 22 pages | `sources/poincare/perelman2.pdf` |
| `perelman-extinction` | Paper III, 7 pages | `sources/poincare/perelman3.pdf` |
| `openai-381-scope` and four papers | Smooth dimension four | `sources/poincare/openai_4d_smooth_poincare_381.md`, `sources/poincare/family381/` |

Section numbers and formulas are in `notes/source-digest.md`. Machine-extracted text loses formula layout, so
check a formula against the PDF page before printing it.

## The proof in one paragraph

Give $M$ any metric and run Ricci flow. Curvature spreads like heat, but a thin neck can pinch in finite time.
Perelman's entropy shows that the space never collapses at the scale of its curvature, so every high-curvature
region looks like one of a short list of models, all built from round necks and caps. Each neck can then be cut and
capped, and the flow restarted, with only finitely many cuts in any finite time. When $M$ is simply connected, a
min-max area must fall to zero in finite time, so nothing is left. Reading the surgeries backward rebuilds $M$ as a
connected sum of spherical pieces and copies of $S^2 \times S^1$. Simple connectivity leaves only copies of $S^3$,
and a connected sum of copies of $S^3$ is $S^3$.

## Curriculum

Ten chapters, four parts, and 20 figures (two per chapter, specified in `notes/figure-brief.md`). A chapter opens
with a `plain` box and ends with a `recap`. Every main result is a card with its statement, a plain reading, why it
is needed, the idea, and a proof or sketch.

### Part I - Closed simply connected 3-manifolds

**01-surfaces-and-loops.** Loops detect shape. Needs nothing beyond point-set topology.

- Manifold, closed, orientable, and homeomorphism against diffeomorphism.
- Classification of closed oriented surfaces by genus, with $\chi = 2 - 2g_\Sigma$ (stated).
- $\pi_1$ defined, then computed: $\pi_1(S^2) = 0$ by pushing a loop off a point, and $\pi_1$ of the torus is
  $\ZZ^2$. Result card: a closed simply connected surface is $S^2$.
- Poincare's question of 1904, stated in Milnor's form.
- Figures: `pc3-loop-contraction`, `pc3-genus-curvature`.

**02-the-three-sphere.** Seeing $S^3$, and meeting its impostor. Needs chapter 1.

- $S^3$ as two balls glued along their boundary, by stereographic projection, and by Hopf circles (any two are
  linked once). Proof that $\pi_1(S^3) = 0$.
- Poincare's false theorem of 1900, that homology detects the sphere, and his 1904 counterexample
  $P^3 = \SO(3)/I_{60}$: $\pi_1$ is perfect of order 120, so $H_1 = 0$ although $\pi_1 \ne 0$. Milnor's explicit
  noncontractible loop is the rotation of an icosahedron about a vertex through angle $2\pi/5$.
- Result card: a closed simply connected 3-manifold is a homotopy sphere (Hurewicz, Poincare duality, Whitehead).
- Figures: `pc3-three-sphere`, `pc3-homology-sphere`.

**03-why-dimension-three.** Too much room is easy, too little is hard. Needs chapter 2.

- General position: two disks in an $n$-manifold meet in dimension $4 - n$. For $n \ge 5$ they can be separated,
  which powers Smale, Stallings, and Zeeman. In dimension 3 they meet in arcs that cannot be pushed away. In
  dimension 4 they meet in points, and Freedman needs infinite constructions that are only topological.
- Whitehead's false proof of 1934 and his contractible open 3-manifold.
- In dimension 3 the topological, piecewise linear, and smooth theories agree (Moise), so one statement suffices.
- Prime decomposition (Kneser, Milnor 1962) and $M \csum S^3 \cong M$. Reduction to irreducible pieces.
- Thurston's eight geometries: $S^3$, $\RR^3$, $H^3$, $S^2 \times \RR$, $H^2 \times \RR$, Nil, Sol, and the universal
  cover of $\operatorname{SL}_2(\RR)$. Geometrization implies elliptization, which implies Poincare. The moral that
  leads to Part II: look for the best metric.
- Figures: `pc3-room-to-move`, `pc3-prime-decomposition`.

### Part II - Curvature as heat: Hamilton's Ricci flow

**04-curvature-and-heat.** From measuring to moving. Needs multivariable calculus and chapter 1.

- Metric, geodesic ball, and $K$ as the deficit in the circumference of a small circle. Gauss-Bonnet.
- Sectional curvature, and $\Ric$ as an average that controls volume. The round $S^3$ has $R = 6/r^2$.
- The equation $\partial_t g = -2\Ric$, and why it is heat-like: in harmonic coordinates
  $-2R_{ij} = \Delta g_{ij}$ plus lower-order terms. State that this is the intuition and that the flow is only
  weakly parabolic, and name DeTurck's device.
- Exact solutions: round $S^3$ has $r^2 = r_0^2 - 4t$, the cylinder $S^2 \times \RR$ has $r^2 = r_0^2 - 2t$, flat space
  is fixed, and hyperbolic space has $r^2 = r_0^2 + 4t$.
- Scalar curvature evolves by $\partial_t R = \Delta R + 2\abs{\Ric}^2$, and the maximum principle gives
  $\Rmin(t) \ge -\tfrac32 (t + c_0)^{-1}$.
- Figures: `pc3-curvature-circles`, `pc3-round-clock`.

**05-hamiltons-program.** What the flow achieves and where it stopped. Needs chapter 4.

- Surfaces: the normalized flow reaches constant curvature, so uniformization appears as a limit. Credit the final
  removal of the circularity (Chen, Lu, and Tian) only after its reference is checked.
- Hamilton 1982: positive Ricci curvature in dimension 3 flows to constant positive curvature, so a simply connected
  such manifold is $S^3$. Give the idea (pinching of the curvature eigenvalues) and no full proof.
- Singularities: everything shrinks to a round point, or a neck pinches (Angenent and Knopf).
- Hamilton and Ivey: in dimension 3, blow-ups have nonnegative curvature. Hamilton's compactness theorem needs an
  injectivity radius bound.
- The wall: the cigar $\times\,\RR$ could not be excluded as a blow-up. It has no neck to cut.
- Figures: `pc3-surface-smoothing`, `pc3-neckpinch`.

### Part III - Perelman's proof

**06-entropy.** Paper I, sections 1 to 4. Needs chapters 4 and 5. In-depth chapter.

- $\cF$ and its first variation. With $e^{-f}\dd V$ held fixed, its gradient flow is Ricci flow up to diffeomorphism.
  Card with full proof: $\partial_t \cF = 2\int \abs{\Ric + \nabla^2 f}^2 e^{-f}\dd V$.
- $\cW$ adds a scale. Card: $\partial_t \cW = \int 2\tau \abs{\Ric + \nabla^2 f - \tfrac{1}{2\tau} g}^2\, u\,\dd V \ge 0$,
  with equality exactly on gradient shrinking solitons.
- No local collapsing (I.4.1), with the full contradiction argument: a collapsed ball forces
  $\mu(g(t_k), r_k^2) \to -\infty$, and monotonicity bounds it below by time 0.
- The cigar falls because of volume. Be exact: I.4.1 excludes cigar $\times\,\RR$ as a blow-up limit, and I.11.3 gives
  the round sphere as the only oriented two-dimensional $\kappa$-solution. Perelman does not use the word "cigar" in
  Paper I.
- Figures: `pc3-cigar-ratio`, `pc3-entropy-climb`.

**07-canonical-neighborhoods.** Paper I, sections 7, 8, 11, and 12. Needs chapter 6.

- $\cL$-length, reduced distance $\ell$, and $\Vred$. Card: $\Vred$ is nonincreasing in $\tau$. Its second proof of
  noncollapsing is local, and this version survives surgery.
- $\kappa$-solutions: ancient, nonflat, nonnegatively curved, bounded curvature, and $\kappa$-noncollapsed. Backward in
  time each has a shrinking soliton as an asymptotic limit (I.11.2). Compactness modulo scaling (I.11.7).
- Canonical neighborhoods (I.12.1, with the four-case list from II.1.5): a strong $\varepsilon$-neck, an
  $\varepsilon$-cap, a closed piece that is $S^3$ or $\RR P^3$, or a closed piece of constant positive curvature.
- Note that I.12.2 is misstated and corrected in II.6.2. The correction is not needed for Poincare.
- Figures: `pc3-reduced-volume`, `pc3-neck-and-cap`.

**08-surgery.** Paper II, sections 2 to 5. Needs chapter 7.

- The first singular time: $\Omega$, $\Omega_\rho$, tubes, caps, and horns. If $\Omega$ is empty the topology is known.
- The standard solution as the model of a fresh cap: it exists on $[0, 1)$ and is unique.
- The cut: find a $\delta$-neck of radius $h$ deep in each horn, cut along its middle sphere, glue in a cap, and discard
  the high-curvature remainder. Each surgery removes volume at least of order $h^3$, so the times do not accumulate.
- The induction (II.5.1): $r_j$, $\kappa_j$, and $\delta_j$ are chosen in order. Noncollapsing persists because a curve
  that passes near a surgery has large reduced length (II.5.2 and II.5.3).
- Topological bookkeeping: each step undoes a connected sum or discards a known piece.
- Figures: `pc3-surgery-steps`, `pc3-surviving-curves`.

**09-finite-extinction.** Paper III, then the assembly. Needs chapters 3, 4, and 8. In-depth chapter.

- For simply connected closed $M$, $\pi_2 = 0$ and $\pi_3 \cong \ZZ$, which gives a nontrivial class of families of loops.
- Card with proof sketch: $A'(t) \le -2\pi - \tfrac12 \Rmin(t)\,A(t)$, by minimal disk, curve shortening, and
  Gauss-Bonnet.
- With the bound on $\Rmin$, $A(t)/(t + c_0)$ falls at rate at least $2\pi/(t + c_0)$, whose integral diverges, so $A$
  would become negative. The flow must be extinct first. Our explicit extinction bound is recorded in
  `notes/framing.md`.
- The assembly: extinction, reading surgeries backward, van Kampen, $M \cong S^3$. Theorem card for the whole page.
- Route facts: the argument needs Paper I, Paper II sections 1 to 5, and Paper III. The long-time analysis in Paper II
  sections 6 to 8 is for geometrization (III.1.4).
- Name the Colding and Minicozzi width as a variant and do not attribute it to Perelman.
- Figures: `pc3-width-to-zero`, `pc3-proof-graph`.

### Part IV - Across dimensions: why smooth 4D Poincare falls

**10-across-dimensions.** One question, two categories, every dimension. Needs chapter 3.

- The ledger, with the reason for each row:

| $n$ | Topological | Smooth | Source |
| --- | --- | --- | --- |
| 2 | true | true | classical |
| 3 | true | true | Perelman, with Moise |
| 4 | true | false | Freedman, and family 381 |
| 5 | true | true | Smale, and Kervaire and Milnor |
| 6 | true | true | Smale, and Kervaire and Milnor |
| 7 | true | false, 28 oriented classes | Milnor, and Kervaire and Milnor |
| $\ge 8$ | true | depends on $n$ | Kervaire and Milnor |

- For $n \ge 8$ the smooth answer is not uniform: $\Theta_8$ has order 2, while $\Theta_{12}$, $\Theta_{56}$, and
  $\Theta_{61}$ are trivial.
- Milnor's 2004 text records the smooth 4-dimensional question as open. Quote it, then give the 2026 answer.
- Family 381, one card per result, each attributed to its paper: Khovanov-type detection and the need for 1- and
  3-handles; the Yamabe invariant exactly $-8\sqrt2\,\pi$; infinitely many smooth structures through a polynomial
  monopole degree; the connected-sum monoid is not finitely generated.
- A scope box: the Lean formalization states the negation of the smooth conjecture, by a proof that differs from the
  papers. The other results are paper results.
- Why Ricci flow does not contradict this: surgery in dimension 3 rests on a classification of singularity models that
  has no counterpart in dimension 4. Label this as our reading.
- Figures: `pc3-dimension-ledger`, `pc3-exotic-sums`.

## Boundaries

- The entropy proof and the extinction inequality get full detail. The proofs of I.11.7, I.12.1, and II.5.1 get
  their mechanism and a pointer to Morgan and Tian or to Kleiner and Lott.
- Geometrization is stated, not proved. Paper I sections 5, 6, 9, and 10 are named only.
- No chapter reproduces the internals of the family 381 constructions beyond what the local READMEs state.
- A chapter that introduces an analogy adds it to `notes/framing.md` through the main session.
