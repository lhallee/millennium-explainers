# Brief for figure authors

Twenty interactive figures, two per chapter. Each entry below is written so that a figure can be built without
reading its chapter. The chapter author copies the entry into the `vizspec` block and may tighten it. One JavaScript
module per figure goes in `problems/poincare/viz/<slug>.js`, on the shared figure kit.

## Read first

1. `AGENTS.md`, especially "Hard limits on the built page", and all of `shared/viz/README.md`.
2. `problems/poincare/NOTATION.md`, section "Colors in figures". The kit's README describes colors for the Riemann
   page, and this page's meanings replace them.
3. Two finished modules for house style: `problems/riemann/viz/prime-staircase.js` for plots, and
   `problems/riemann/viz/tg-route-map.js` for graphs.
4. `notes/source-digest.md`, for every formula and check number.

## Art direction

The look is 3Blue1Brown: a calm stage, one bright object, smooth eased motion, and nothing decorative. Most figures here
show surfaces, so these rules bind all of them.

- **One hero per figure.** The manifold is `blue` and quiet, and the object under discussion is `gold` and bright. At
  most three palette colors carry meaning at once.
- **Surfaces read as solid.** The kit has a 2D canvas, so project by hand. Draw a surface as sorted quads with a soft
  Lambert shade from one light at upper left, then a sparse latitude and longitude mesh at low alpha. Hidden lines are
  drawn at about a quarter of the front alpha, never dropped, so that depth is legible.
- **Silhouette last.** A 1.7 px outline in `fg` at reduced alpha separates the body from the stage in both themes.
- **Glow means curvature.** High curvature is a `red` tint that grows with $R$, on a fixed scale with a small color bar.
  It is never an unexplained halo.
- **Ghosts show change.** The initial shape stays as a thin `muted` outline whenever a shape evolves.
- **Motion has a cause.** Players start paused on a telling frame, ease in and out, and loop only when the process does.
  Rotation follows a drag, and nothing spins unprompted.
- **Few words.** Labels are symbols or one to three words. No title, sentence, or disclaimer is drawn inside the figure.
  The caption carries the explanation, including whatever is schematic.
- **Shared camera.** Drag to orbit, with the elevation clamped to $\pm 60$ degrees and a reset button. The default view is
  a three-quarter view at about 20 degrees of elevation.

## Limits for every figure

- First frame within 50 ms and frames within 16 ms at the 95th percentile, both at 4x CPU slowdown. Aim for 4 ms of
  drawing. A mesh has at most about 1,200 quads, and 500 under 640 px.
- A differential equation is solved once in a `fig.job` and stored as a table of frames. A slider reads the table and
  never integrates.
- Works at 400 px and 1,920 px, in both themes, by touch, mouse, and keyboard. Below 640 px two panels stack.
- With reduced motion the figure opens on the state named under Motion, and every control still works.
- Color never carries a reading alone. Pair it with a label, a sign, a dash pattern, or a shape.

## The twenty figures

| # | Slug | Chapter | Kind of data |
| --- | --- | --- | --- |
| 1 | `pc3-loop-contraction` | 01-surfaces-and-loops | exact |
| 2 | `pc3-genus-curvature` | 01-surfaces-and-loops | exact totals |
| 3 | `pc3-three-sphere` | 02-the-three-sphere | exact |
| 4 | `pc3-homology-sphere` | 02-the-three-sphere | exact |
| 5 | `pc3-room-to-move` | 03-why-dimension-three | exact counts |
| 6 | `pc3-prime-decomposition` | 03-why-dimension-three | schematic |
| 7 | `pc3-curvature-circles` | 04-curvature-and-heat | exact |
| 8 | `pc3-round-clock` | 04-curvature-and-heat | exact |
| 9 | `pc3-surface-smoothing` | 05-hamiltons-program | numerical |
| 10 | `pc3-neckpinch` | 05-hamiltons-program | numerical |
| 11 | `pc3-cigar-ratio` | 06-entropy | exact with limit |
| 12 | `pc3-entropy-climb` | 06-entropy | exact quadrature |
| 13 | `pc3-reduced-volume` | 07-canonical-neighborhoods | exact quadrature |
| 14 | `pc3-neck-and-cap` | 07-canonical-neighborhoods | exact model, schematic cap |
| 15 | `pc3-surgery-steps` | 08-surgery | schematic |
| 16 | `pc3-surviving-curves` | 08-surgery | schematic |
| 17 | `pc3-width-to-zero` | 09-finite-extinction | exact bound |
| 18 | `pc3-proof-graph` | 09-finite-extinction | sourced graph |
| 19 | `pc3-dimension-ledger` | 10-across-dimensions | sourced table |
| 20 | `pc3-exotic-sums` | 10-across-dimensions | sourced values, schematic pieces |

A caption says "schematic" wherever the last column does.

### 1. `pc3-loop-contraction`

- **Purpose.** Show that every loop on a sphere shrinks to a point, and that some loops on a torus cannot.
- **Scene.** A `blue` sphere at left and a `blue` torus at right, each carrying one `gold` loop. A small `violet` length
  readout sits under each surface.
- **Controls.** A "tighten" slider from 0 to 1. A select for the torus loop: small circle, around the tube, around the
  hole, and once each way. Drag to orbit.
- **Motion.** The sphere's loop slides over the pole to a dot. The small torus loop becomes a dot, and the other three
  settle on their straightest position and stop. Reduced motion: tighten at 0.7.
- **Reader takeaway.** One stuck loop is enough to tell two surfaces apart.
- **Data.** Sphere loop: a parallel with polar angle going from 1.2 to 0. Torus loop: straight-line homotopy in the
  universal cover from a wavy curve to the line of class $(p, q)$, mapped to the torus of radii 2 and 0.8.

### 2. `pc3-genus-curvature`

- **Purpose.** Show the classification by genus, and that the total curvature is fixed by topology.
- **Scene.** A surface with 0 to 3 handles, tinted by $K$ (`red` negative, `teal` positive). Beside it a balance bar has
  positive curvature above the axis, negative below, and the net total as a `gold` tick.
- **Controls.** Genus stepper 0 to 3. A "dent" slider that deforms the surface.
- **Motion.** The two bars grow and shrink together under the slider while the tick stays still. Reduced motion: genus 2,
  dent 0.5.
- **Reader takeaway.** Bending moves curvature around and never changes its total $2\pi\chi$.
- **Data.** Totals $4\pi$, $0$, $-4\pi$, and $-8\pi$. For genus 0 and 1 compute $K$ from a surface of revolution. For
  genus 2 and 3 use a precomputed mesh with angle defects, whose sum is exact by the discrete Gauss-Bonnet theorem. Check
  each net total to three digits.

### 3. `pc3-three-sphere`

- **Purpose.** Make $S^3$ visible in two ways: two balls glued along a sphere, and a family of linked circles.
- **Scene.** View A: two translucent `blue` balls side by side, with a `gold` point and its partner on the two boundaries.
  View B: stereographic projection of nested Hopf tori, with 24 fiber circles colored by lightness of `blue` and two
  chosen fibers in `gold` and `teal`. A small base sphere at the corner holds the two chosen points.
- **Controls.** A toggle between "two balls" and "Hopf circles". View A: a slice slider for the fourth coordinate $w$.
  View B: drag either point on the base sphere.
- **Motion.** In view A the slice grows from a point to the equator sphere in one ball and shrinks in the other. In view B
  the fibers follow the dragged points and stay linked. Reduced motion: view B with the points a third of a turn apart.
- **Reader takeaway.** $S^3$ is closed up in every direction, and it is filled by circles, any two of them linked once.
- **Data.** The slice at $w$ has radius $\sqrt{1 - w^2}$. Fiber over a base point with angles $(2\eta, \varphi)$:
  $(e^{i\theta}\cos\eta,\ e^{i(\theta + \varphi)}\sin\eta)$, projected by $(x, y, z)/(1 - w)$. Clip a fiber that passes
  near the projection point, and draw it as a line through the stage.

### 4. `pc3-homology-sphere`

- **Purpose.** Show how the Poincare homology sphere is built, and that a change of twist gives a different manifold.
- **Scene.** A `blue` wireframe dodecahedron with one pair of opposite faces filled in `gold` and `teal`, and matching arrows
  on both. One class of identified edges is highlighted. A panel lists the cell counts, $H_1$, and the geometry.
- **Controls.** A twist select: 1/10, 3/10, or 5/10 of a turn. A stepper through the 6 face pairs. A tap on an edge
  highlights its class.
- **Motion.** The gold face lifts off, turns by the twist, and travels to the opposite face. Reduced motion: twist 1/10
  with one edge class lit.
- **Reader takeaway.** With the smallest twist, homology sees a sphere although loops do not.
- **Data.** Vertices, edges, faces, and cells after gluing: 1/10 gives 5, 10, 6, 1 with edge classes of size 3,
  $H_1 = 0$, and spherical geometry. 3/10 gives 1, 6, 6, 1 with classes of size 5, $H_1 = (\ZZ/5)^3$, and hyperbolic
  geometry. 5/10 gives 10, 15, 6, 1 with classes of size 2, $H_1 = \ZZ/2$, and $\RR P^3$. Compute the classes by
  union-find from the gluing, and assert these counts.

### 5. `pc3-room-to-move`

- **Purpose.** Explain why dimension 3 resisted the methods that settled dimension 5 and above.
- **Scene.** Two `gold` and `blue` disks. A strip at the bottom marks dimensions 3 to 8 and the number $4 - n$. The
  intersection is `red`.
- **Controls.** Dimension stepper. A "push" slider that tries to separate the disks.
- **Motion.** For $n = 3$ the disks cross in an arc that slides and does not vanish. For $n = 4$ the crossing is one or
  more dots. For $n \ge 5$ a small push separates them. Reduced motion: $n = 3$, push 0.5.
- **Reader takeaway.** Two disks generically miss each other only from dimension 5 on.
- **Data.** The expected intersection dimension $2 + 2 - n$. For $n \ge 4$ the drawing is a shadow of the real picture:
  show the extra coordinate as lightness, with a "height" readout on each disk at the crossing. The caption says so.

### 6. `pc3-prime-decomposition`

- **Purpose.** Show connected sum, its unit $S^3$, and unique decomposition.
- **Scene.** A chain of rounded `blue` blobs joined by thin tubes, each labeled by its prime: $S^2 \times S^1$,
  $\RR P^3$, $P^3$, or $S^3$. A `gold` sphere marks the selected tube. The formula line is below.
- **Controls.** Buttons to add a summand. A tap on a tube cuts it. A toggle "simply connected".
- **Motion.** A cut closes both sides with `teal` balls, and the pieces drift apart. An $S^3$ summand melts into its
  neighbor. With "simply connected" on, every summand with $\pi_1 \ne 0$ is struck out. Reduced motion: a chain of
  four, one tube cut.
- **Reader takeaway.** To identify $M$, identify its prime pieces. If $\pi_1(M) = 0$, each piece has $\pi_1 = 0$ too.
- **Data.** $\pi_1$ of a sum is the free product. Labels: $\ZZ$, $\ZZ/2$, order 120, and trivial. Schematic shapes.

### 7. `pc3-curvature-circles`

- **Purpose.** Define curvature by measuring a circle from inside.
- **Scene.** Three patches side by side: a spherical cap, a flat disk, and a saddle. On each a `gold` geodesic circle of
  radius $r$. Below, one plot of circumference against $r$ with three curves.
- **Controls.** A radius slider from 0 to 1.5. A curvature slider $K$ from $-1$ to 1 that morphs a fourth, large view on
  wide screens.
- **Motion.** The three circles grow together, and their markers move along the curves. Reduced motion: $r = 1.2$.
- **Reader takeaway.** Positive curvature makes circles too short, and negative curvature makes them too long.
- **Data.** Circumference $2\pi\sin(\sqrt K\,r)/\sqrt K$, $2\pi r$, and $2\pi\sinh(\sqrt{-K}\,r)/\sqrt{-K}$. At $r = 1.2$
  and $K = 1, 0, -1$: 5.856, 7.540, and 9.484. For small $r$ the deficit is $\tfrac{\pi}{3} K r^3$. The saddle is drawn
  as a small patch only, and the circle on it is a computed geodesic circle or is declared schematic in the caption.

### 8. `pc3-round-clock`

- **Purpose.** Show the flow on the spaces where it is one line of algebra.
- **Scene.** Four shapes in a row: round $S^3$ (drawn as a sphere), the cylinder $S^2 \times \RR$, flat space (a grid), and
  hyperbolic space (a disk with a tiling). Below, $r^2$ against $t$, with a straight line for each.
- **Controls.** Time player. Initial radius slider $r_0$ from 0.5 to 2.
- **Motion.** The sphere vanishes at $r_0^2/4$ and the cylinder at $r_0^2/2$. The grid stays, and the disk's scale grows.
  Curvature tint rises as the radius falls. Reduced motion: $t = 0.15$ with $r_0 = 1$.
- **Reader takeaway.** Positive curvature runs on a countdown, and rounder means sooner.
- **Data.** $r^2 = r_0^2 - 4t$, $r_0^2 - 2t$, constant, and $r_0^2 + 4t$. Scalar curvatures $6/r^2$, $2/r^2$, $0$, and
  $-6/r^2$.

### 9. `pc3-surface-smoothing`

- **Purpose.** Show curvature spreading like heat on a bumpy sphere.
- **Scene.** At left a surface of revolution with bumps, tinted by $K$, and its `muted` initial outline. At right the
  profile of $K$ against normalized arc length, with a horizontal `teal` line at the average.
- **Controls.** Time player. A select of three starting shapes. A toggle "keep area fixed".
- **Motion.** Peaks of $K$ fall, valleys rise, and the profile flattens onto the line. With the toggle off the surface
  also shrinks. Reduced motion: the middle frame.
- **Reader takeaway.** In dimension 2 the flow irons a sphere round.
- **Data.** For $\dd s^2 + \psi^2\dd\theta^2$ solve $\psi_t = \psi_{ss}$ with $K = -\psi_{ss}/\psi$, where arc length also
  evolves by $\partial_t \dd s = -K\,\dd s$. Start with $\abs{\psi_s} \le 1$, a condition the flow keeps, so that every
  frame embeds as a surface of revolution. Checks: the total of $K$ is $4\pi$, and the area falls at rate $8\pi$.

### 10. `pc3-neckpinch`

- **Purpose.** Show how a singularity forms, and that it depends on the shape.
- **Scene.** A dumbbell: a surface of revolution standing for a rotationally symmetric 3-sphere, each cross-circle being a
  2-sphere. Tint by $R$. An inset plots neck radius squared against time.
- **Controls.** A waist slider with 5 preset widths. Time player. A "zoom to the neck" toggle that rescales by $R$.
- **Motion.** A thin waist closes while both bells survive. A thick waist fills out, and the shape shrinks to a round
  point. In the zoomed view the neck converges to a cylinder. Reduced motion: thin waist, 90% of the way to the pinch.
- **Reader takeaway.** A neck is a small sphere, and a small sphere shrinks faster than a big one.
- **Data.** For $\dd s^2 + \psi^2 g_{S^2}$ solve $\psi_t = \psi_{ss} - (1 - \psi_s^2)/\psi$ with
  $\partial_t \dd s = 2(\psi_{ss}/\psi)\,\dd s$. Curvatures $K_0 = -\psi_{ss}/\psi$ and $K_1 = (1 - \psi_s^2)/\psi^2$, and
  $R = 4K_0 + 2K_1$. Start from radius $\sqrt{1 - z^2}\,(a + (1 - a)z^2)$ for 5 values of $a$. Find by computation which
  values pinch, and do not assume a threshold. Checks: the round case follows $r^2 = r_0^2 - 4t$, and near a pinch the
  neck radius squared approaches $2(T - t)$. One job builds 5 tables of about 120 frames.

### 11. `pc3-cigar-ratio`

- **Purpose.** Show what noncollapsing measures, and why it excludes the cigar.
- **Scene.** At left the cigar, a `blue` half-infinite tube with a rounded tip, and a `gold` ball region far from the tip.
  At right the volume ratio $\Vol B(r)/r^3$ against $r$ on a log axis, for flat $\RR^3$ and for cigar $\times\,\RR$. A
  `violet` line is a movable floor $\kappa$.
- **Controls.** Radius slider from 0.5 to 40. A $\kappa$ slider.
- **Motion.** As $r$ grows the ball wraps around the tube, meets itself, and from then on gains volume only like $r^2$. Its
  curve falls through the floor and turns `red`. Reduced motion: $r = 10$ with $\kappa = 2.5$.
- **Reader takeaway.** For every $\kappa > 0$ a large enough ball on the cigar breaks the bound, so the cigar never appears
  as a limit of a noncollapsed flow.
- **Data.** Cigar metric $\dd s^2 + \tanh^2 s\,\dd\theta^2$ with $R = 4\operatorname{sech}^2 s$. The definition needs
  $\abs{\Rm} \le r^{-2}$ on the ball, so center the ball at distance $2r + 2$ from the tip. There the space is a flat
  $S^1 \times \RR^2$ up to an exponentially small error. Ratio $4\pi/3 = 4.189$ for $r \le \pi$, and
  $2\pi^2/r - 2\pi^4/(3r^3)$ beyond. Checks: 3.428 at 5, 1.909 at 10, and 0.979 at 20.

### 12. `pc3-entropy-climb`

- **Purpose.** Show that $\cW$ only rises along the coupled evolution, and that the rate is a square.
- **Scene.** At top a density $u$ on a line, made of two bumps, in `blue`. In the middle $\cW$ against $t$ in `violet`. At
  the bottom the rate of change as a filled area that never dips below zero.
- **Controls.** Time player. Bump separation slider $a$ from 0 to 2. A toggle that adds three horizontal reference levels:
  flat space, shrinking $S^3$, and shrinking cylinder.
- **Motion.** As $t$ rises, $\tau$ falls, the density sharpens from one hill into two spikes, and $\cW$ climbs from near 0
  toward $\log 2$. With $a = 0$ the curve is flat. Reduced motion: $\tau = 0.25$.
- **Reader takeaway.** The climb stops only on a shrinking soliton, where $\nabla^2 f + \Ric = g/(2\tau)$.
- **Data.** Flat line, $n = 1$: $u$ is the average of two Gaussians centered at $\pm a$ with variance $2\tau$, and
  $\cW = \int [\tau f_x^2 + f - 1]\,u\,\dd x$. For $a = 1$: 0.6788 at $\tau = 0.05$, 0.5626 at 0.1, 0.2691 at 0.25, 0.1120
  at 0.5, and 0.0389 at 1. Rate: $2\tau\int (f_{xx} - \tfrac{1}{2\tau})^2 u\,\dd x$, which must match the slope. Reference
  levels in dimension 3: $0$, $-0.2345$, and $-0.3069$. They belong to different spaces, so draw them in a separate
  narrow strip. Tabulate on a grid in $(a, \log\tau)$ in a job.

### 13. `pc3-reduced-volume`

- **Purpose.** Show the reduced distance as a cost, and the reduced volume as a quantity with one direction.
- **Scene.** At left a shrinking round $S^3$ drawn backward as a widening cone of spheres, with a fan of `gold`
  $\cL$-geodesics from the base point. At right $\Vred(\tau)$ in `violet` on a log axis between two dashed levels.
- **Controls.** A $\tau$ slider on a log scale from 0.001 to 1000. A drag of the endpoint $q$ around the sphere, with a
  readout of $\ell(q, \tau)$.
- **Motion.** The fan follows $q$. The curve leaves the Euclidean level and settles on the lower one. Reduced motion:
  $\tau = 1$.
- **Reader takeaway.** Looking further back never increases the reduced volume, so a noncollapsed past is inherited.
- **Data.** Base time radius $r_0 = 1$, $r^2 = 1 + 4\tau$, and $A = \arctan(2\sqrt\tau)$. For angular distance $\vartheta$:
  $\ell = \bigl(3(\sqrt\tau - \tfrac12 A) + \vartheta^2/A\bigr)/(2\sqrt\tau)$. Then
  $\Vred = \int_0^\pi \tau^{-3/2} e^{-\ell}\,4\pi r^3 \sin^2\vartheta\,\dd\vartheta$. Checks: 44.42 at $\tau = 0.1$, 42.21
  at 1, 38.18 at 10, and 36.23 at 100. Levels 44.547 and 35.235. Along a geodesic the angle covered by backward time
  $\tau'$ is $\vartheta\arctan(2\sqrt{\tau'})/A$.

### 14. `pc3-neck-and-cap`

- **Purpose.** Teach the two shapes that high-curvature regions can have, and what $\varepsilon$ means.
- **Scene.** A long tube with a rounded end. A `gold` probe point moves along it. Its neighborhood lights up in `teal`
  when it matches the neck model, and a bracket shows the cap when the point is near the end. A second, rescaled view at
  right always shows the probe point with $R = 1$.
- **Controls.** Drag the probe. An $\varepsilon$ slider from 0.05 to 0.5. A toggle for the cap type, $B^3$ or punctured
  $\RR P^3$.
- **Motion.** Smaller $\varepsilon$ asks for a longer matching cylinder, so fewer points count as neck centers. Reduced
  motion: $\varepsilon = 0.2$, probe on the neck.
- **Reader takeaway.** Near high curvature the space is a tube, the end of a tube, or a small closed piece.
- **Data.** Model neck: $S^2$ of radius $\sqrt2$ (so $R = 1$) and length $2/\varepsilon$. The tube profile is a smooth
  capped cylinder. A point is a neck center when the profile stays within $\varepsilon$ of the model over the whole
  length. This is a radius test in place of the full definition, and the caption says so. The $\RR P^3$ cap is drawn
  with a cross-cap symbol at its tip.

### 15. `pc3-surgery-steps`

- **Purpose.** Walk through one surgery in the order in which Paper II performs it.
- **Scene.** A singular space: two bells joined by a double horn, a third bell that ends in a horn, and a small separate
  component. Horizontal reference marks give the scales $r$, $\rho$, and $h$.
- **Controls.** A stepper with 6 stops: singular time, keep $\Omega_\rho$, find the neck, cut, cap, resume. A slider for
  $\delta$.
- **Motion.** Stop 2 fades the components that miss $\Omega_\rho$. Stop 3 slides a `teal` neck down each horn to radius
  $h$. Stop 4 draws a `red` cut along the middle sphere. Stop 5 brings in `teal` caps. Stop 6 lets the bells round out.
  A readout names the topological effect. Reduced motion: stop 5.
- **Reader takeaway.** The cut is made where the space is almost exactly a round cylinder, so its effect on the topology is
  known.
- **Data.** Schematic, with the order $h < \delta\rho$, $\rho = \delta r$ drawn on a broken log scale. Topology readout: a
  tube cut undoes a connected sum or an $S^2 \times S^1$ handle, and a discarded piece is on the known list. Volume
  removed is at least of order $h^3$.

### 16. `pc3-surviving-curves`

- **Purpose.** Show why noncollapsing persists after surgery.
- **Scene.** Space across and time upward. A `blue` region narrows at several surgery times, each with a `red` scar.
  `gold` curves run backward from a base point at the top. A `violet` bar shows the reduced length of the selected curve
  against the threshold $n/2$.
- **Controls.** Drag the lower end of the curve. A $\delta$ slider.
- **Motion.** A curve that stays clear is solid. A curve that grazes a scar gets a long bar, and as $\delta$ falls the bar
  grows. Curves below the threshold always remain clear. Reduced motion: two curves, one of each kind.
- **Reader takeaway.** Near a scar the toll is so high that the shortest curves avoid it, and the monotonicity argument
  still works.
- **Data.** Schematic cost: a base length plus a penalty that increases without bound as $\delta \to 0$ for curves that
  come within a fixed multiple of $h$ of a scar. Threshold $3/2$, from $\min \ell \le n/2$. No printed value other than
  the threshold.

### 17. `pc3-width-to-zero`

- **Purpose.** Show that a min-max area must reach zero in finite time.
- **Scene.** At left a sphere swept by a family of `gold` loops, with the largest spanning disk filled. At right $A(t)$ in
  `violet`: the sharp bound, the weaker bound from the paper, and the axis at 0. A `red` mark at the crossing.
- **Controls.** $A_0$ slider from 1 to 10. $c_0$ slider from 0.1 to 1. Time player.
- **Motion.** The disk shrinks with the curve and disappears at the crossing. Reduced motion: $A_0 = 5$, $c_0 = 0.25$,
  half of the extinction time.
- **Reader takeaway.** The bound becomes negative at a finite time, and an area cannot, so the space is already gone.
- **Data.** Sharp: $(t + c_0)^{3/4}\bigl[A_0 c_0^{-3/4} - 8\pi((t + c_0)^{1/4} - c_0^{1/4})\bigr]$. Weak:
  $(t + c_0)\bigl[A_0/c_0 - 2\pi\log((t + c_0)/c_0)\bigr]$. For $c_0 = 1/4$ and $A_0 = 2, 5, 10$ the sharp crossings are
  0.505, 2.350, and 11.03, and the weak ones are 0.643, 5.780, and 145.2. Use a log time axis. The loops at left are
  schematic, and the bounds are ours, by integration of III.1.2.

### 18. `pc3-proof-graph`

- **Purpose.** Show the whole proof as one graph of uses.
- **Scene.** Rounded nodes in five columns: flow, monotone quantities, shapes, surgery, and conclusion. The final node is
  $M \cong S^3$. The main path is solid, and side inputs are dashed and `muted`. Follow the style of `tg-route-map.js`.
- **Controls.** Tap a node to light everything it uses and everything that uses it. A select of "all", "why no cigar", and
  "why it ends". A node links to its chapter with `fig.goTo`.
- **Motion.** On selection the used nodes light up in order of dependency. Reduced motion: the final node selected.
- **Reader takeaway.** Two monotone quantities control the shapes, and a third one ends the flow.
- **Data.** Nodes: Ricci flow; $\Rmin$ bound; Hamilton-Ivey pinching; Hamilton compactness; $\cW$ monotone (I.3); no
  collapse (I.4); $\Vred$ monotone (I.7); $\kappa$-solutions (I.11); canonical neighborhoods (I.12.1); standard
  solution (II.2); surgery (II.4); flow for all time (II.5); $\pi_3 \cong \ZZ$; $A(t)$ inequality (III.1.2); extinction
  (III.1.1); backward topology (II.3); van Kampen; result. Edges: flow to every monotone quantity; $\cW$ to no collapse;
  $\Vred$ and no collapse to $\kappa$-solutions; $\kappa$-solutions, pinching, and compactness to canonical neighborhoods;
  canonical neighborhoods and standard solution to surgery; surgery and $\Vred$ to flow for all time; $\pi_3$ and $\Rmin$
  to the $A(t)$ inequality; that inequality and flow for all time to extinction; extinction, backward topology, and van
  Kampen to the result.

### 19. `pc3-dimension-ledger`

- **Purpose.** Compare the topological and smooth questions in each dimension.
- **Scene.** A two-row strip for $n = 1$ to $13$: topological above, smooth below. Each cell has a mark and a color,
  `teal` check for true and `red` cross for false. Column 4 is outlined in `gold`. A detail card shows the source, the
  year, and the number of smooth structures where it is known.
- **Controls.** Tap or arrow keys to select a column. A year slider from 1900 to 2026 that fills cells as they were
  settled.
- **Motion.** Under the year slider the high dimensions fill first, then 4 topologically in 1982, then 3 in 2003, then
  the smooth cell of 4 in 2026. Reduced motion: year 2026, column 4.
- **Reader takeaway.** The rows split in several dimensions, and only in dimension 4 are there infinitely many smooth
  structures.
- **Data.** Topological: true throughout. Smooth: true for 1, 2, 3, 5, 6, and 12, and false for 4, 7, 8, 9, 10, 11, and
  13. Orders of $\Theta_n$ for $n = 5$ to $13$: 1, 1, 28, 2, 8, 6, 992, 1, 3 (Kervaire and Milnor). Years: 1961 for the
  topological cells with $n \ge 5$, 1982, 2003, 2026 for smooth 4, 1956 for smooth 7, and 1963 for the rest from 5 on.
  Cells for $n \le 2$ are shown as classical at every year. For $n = 4$ write "infinitely many", with the source
  `openai-monopole`.

### 20. `pc3-exotic-sums`

- **Purpose.** Show what family 381 says about exotic 4-spheres under connected sum.
- **Scene.** At top a number line for the Yamabe invariant with the standard sphere at $8\sqrt6\,\pi$ in `teal`, and a `red`
  region at or below $-8\sqrt2\,\pi$. Below it a tray of rounded chips: copies of $X$ in one row, and members
  $Y_1, Y_2, \dots$ of the second family in another. All chips have the same outline, because all are homeomorphic to
  $S^4$.
- **Controls.** A stepper for the number $k$ of copies of $X$. Taps that place $Y_i$ in a left sum or a right sum. A
  toggle between the two families.
- **Motion.** Chips join by a short tube. For the first family a counter shows that every $kX$ is new. For the second, a
  verdict says "distinguished" when the two sums share no member and at least one is nonempty, and "not covered"
  otherwise. Reduced motion: $k = 3$.
- **Reader takeaway.** The failure is not a single accident. The exotic spheres form an infinite system under sum.
- **Data.** Values 61.56 and $-35.54$. Only $X$ has a point on the line, at exactly $-8\sqrt2\,\pi$. The infinite list of
  the monopole paper is an interval mark, "at most". Do not place $kX$ on the line, because no local source gives its
  value. Do not print a polynomial or its degree. The chips are schematic.

## Division of work

Figures 1, 2, 9, 10, 14, and 15 share a surface-of-revolution renderer, so one author should build them in sequence, or
the main session should add the renderer to the kit first. Figures 12, 13, and 17 are plots with exact tables and can be
built independently. Figures 18 and 19 are graph and table figures. Figures 3 and 4 need their own 3D code.
