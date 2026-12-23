# Figure brief: Yang-Mills existence and mass gap

Twenty figures, one module each, in `problems/yang-mills/viz/<module>.js`. The module name is the slug, and the figure's
anchor is the slug with `f-` in front, so `ym-beta-flow` appears on the page as `{#f-ym-beta-flow viz="ym-beta-flow"}`.

## Read first

1. `shared/viz/README.md`, for the kit's interface and its frame budget.
2. The color table and the symbols in `NOTATION.md`. The kit's color names carry other meanings on other pages, and on this page the
   table wins.
3. The claims table in `OUTLINE.md`. A drawing can overstate a theorem as easily as a sentence can.
4. The entry for your figure in `notes/framing.md`, where the "Breaks" line says what the picture must not suggest.
5. Two finished modules for house style, `problems/riemann/viz/prime-staircase.js` and `problems/riemann/viz/zero-wave.js`.

## The bar

- **Geometry carries the idea.** Each figure is an object that the reader can push: a square of arrows, a lattice, a landscape,
  a ladder. Labels are symbols or one to three words, and the caption says the rest. No box holds a sentence, and no
  figure has a title inside the canvas.
- **One gesture, one consequence.** The main object is draggable on the stage where that is possible, and a slider is the second
  choice. The opening view already shows the takeaway before anything is touched.
- **Light and depth.** Each frame has one bright object, and everything else sits at 35% opacity or less. Main curves are 2.5 px
  and secondary curves 1.25 px. Fills use 12% to 18% opacity with a 2 px edge, and draggable points have a soft halo.
  Three-dimensional scenes use one fixed camera (azimuth 35 degrees, elevation 25 degrees) and painter's order, with depth
  shown by opacity and line weight.
- **Motion explains a change.** Moves are eased, last 400 to 900 ms, and morph one object into the next. Nothing loops without being
  asked. With reduced motion, the figure shows the end state.
- **Color never works alone.** Proved is teal, solid, and filled. Not proved is red, dashed, and hollow. The same pair of cues
  is used in every figure that shows status.
- **Numbers are computed.** Each entry lists checks. The module evaluates them once at startup and logs an error on a
  mismatch.
- **Models are named as models.** An entry marked *model* or *schematic* does not show data from a proof. Its caption must keep the
  words that say so.
- **Canvas text.** The canvas font covers ASCII, Latin-1, Greek, and basic operators. Script and double-struck letters go in
  the `tex` field.

## Shared pieces

Several figures draw the same objects, and they should look the same each time.

- **Gauge edge.** A gold segment between two muted sites with a small arrowhead at its middle. The group element is shown by a gold dial on the
  edge for $\UU(1)$, and by a small orthogonal frame that turns along the edge for $\SU(2)$.
- **SU(2) arithmetic.** Unit quaternions, with $\tfrac12\Re\Tr U$ equal to the real part $\cos\theta$. The rotation seen
  in space has angle $2\theta$.
- **Trust fade.** A one-loop curve is solid blue while $g^2 \le 4$. Beyond that it turns red, dashed, and fades to 20% opacity. The
  threshold is a display choice of ours, and the caption never quotes it as a physical boundary.
- **One-loop constant.** $2b_0 = 11\Cg/(24\pi^2)$, which is 0.0929 for $\SU(2)$ and 0.1393 for $\SU(3)$.

## Part I. Non-abelian gauge theory and the axioms

### 1. `ym-plaquette-holonomy`
- **Chapter, height.** 1, 480.
- **Purpose.** Show that a round trip can turn what it carries, and that for a non-abelian group the order of the turns matters.
- **Scene.** One large square with corners at $(\pm1, \pm1)$ and four gold edges. A bright traveler carries a frame around it. A faint copy of
  the starting frame stays at the first corner, and a gold arc between the two shows the holonomy. A small inset sphere shows the
  rotation axis and angle in the $\SU(2)$ mode.
- **Controls.** Drag the traveler along the path. Drag the dial on any edge to change its element. A toggle switches between $\UU(1)$ and
  $\SU(2)$. A button swaps two edge elements. A slider applies a change of frame $h$ at one corner, from 0 to 180 degrees.
- **Motion.** The carried frame turns continuously along each edge. After a swap, the final frame moves in the $\SU(2)$ mode and
  stays still in the $\UU(1)$ mode. During the frame change, two edge elements move while the angle of the round trip holds still.
- **Checks.** In the $\UU(1)$ mode the final angle is the sum of the four signed phases. In both modes the rotation angle of
  $\Hol$ is unchanged by $h$ to $10^{-12}$.
- **Caption.** Carried around a square, the arrow comes home turned, and in a non-abelian theory the amount depends on the order of the
  turns.

### 2. `ym-loop-to-curvature`
- **Chapter, height.** 1, 460.
- **Purpose.** Let curvature appear as what is left of a shrinking loop.
- **Scene.** Left, a square of side $a$ in a field of small gold frames, with its holonomy drawn as a vector in $\lieg = \RR^3$. The
  vector is divided by $a^2$, so it settles instead of vanishing. A muted target arrow is $F_{12}$ at the corner, with its derivative
  part and its commutator part drawn head to tail. Right, a log-log plot of the error
  $\lVert U_{\plaq} - I - a^2F_{12}\rVert$ against $a$.
- **Controls.** Drag the far corner to set $a$ from 1 down to 0.02 (log scale). A toggle removes the commutator from the target.
- **Motion.** The loop shrinks, the arrow swings onto its target, and a point slides down the error line. Without the commutator the arrow
  settles beside the target, and the error line has slope 2.
- **Data.** $A_1 = 0.7X - 0.4x_2Z$ and $A_2 = 0.6Y + 0.3x_1Z$, with $X, Y, Z$ the anti-Hermitian generators
  $-\tfrac{i}{2}$ times the Pauli matrices. Each edge element is $\exp(aA)$ at the edge's midpoint, and the product is read from left to right.
- **Checks.** $[X, Y] = Z$, so the target is $F_{12} = (0.3 + 0.4 + 0.42)Z = 1.12Z$. The fitted slope for $a \le 0.1$ is 3 within 0.05.
- **Caption.** Divide the turn around a small loop by its area and the curvature remains, commutator included.

### 3. `ym-reflection-positivity`
- **Chapter, height.** 2, 460. *Model.*
- **Purpose.** Show that a mirror in time tests whether a correlation comes from a Hilbert space.
- **Scene.** A violet vertical mirror at $t = 0$. Two gold points sit at times $s$ and $t$ on the right, and their images sit on the left.
  Arcs join each point to each image, with thickness $K$ of the separation. Below, two bars compare $K(2s)K(2t)$ with $K(s+t)^2$, and the
  difference is teal and filled when it is nonnegative and red and hatched when it is negative.
- **Controls.** Drag either point from 0.1 to 3. A slider sets the second weight $c_2$ from $-0.4$ to 1, with $c_1 = 1$, $E_1 = 0.6$,
  and $E_2 = 1.8$.
- **Motion.** As $c_2$ crosses 0, the difference bar passes through zero, changes from filled to hatched, and the mirror dims.
- **Checks.** $K(2s)K(2t) - K(s+t)^2 = c_1c_2(e^{-E_1s-E_2t} - e^{-E_1t-E_2s})^2$ to $10^{-12}$ on a grid.
- **Caption.** In this two-level model the mirror test passes exactly when both weights are nonnegative, which is when the weights can be
  squared lengths.

### 4. `ym-os-bridge`
- **Chapter, height.** 2, 460. *Model.*
- **Purpose.** Show one spectrum read in two ways, as decay in Euclidean time and as oscillation in real time.
- **Scene.** Left, a violet column of energy levels with lengths equal to their weights. Center, a quarter-circle dial for the direction of time,
  $z = \tau e^{i\varphi}$. Right, a ribbon $\sum_j c_je^{-E_jz}$ in perspective, with real and imaginary parts as height and depth.
- **Controls.** Drag the dial from $\varphi = 0$ to 90 degrees. Drag a level to change its energy from 0 to 4.
- **Motion.** The flat decaying curve lifts out of its plane and winds into a coil. The levels do not move while the dial turns, which is
  the point.
- **Checks.** At $\varphi = 0$ the imaginary part is zero. At 90 degrees a single level has constant modulus.
- **Caption.** The same energies that make Euclidean correlations decay make real-time ones oscillate, and reconstruction is the passage from
  one to the other.

### 5. `ym-clay-ledger`
- **Chapter, height.** 3, 440. Chapter 12 links back to it.
- **Purpose.** Fix the boundary of the page in one picture.
- **Scene.** Two columns of thick slabs in light perspective, headed "existence" and "mass gap". The first holds three slabs and the second one.
  Each slab carries a drawn emblem and no sentence: a forward cone (axioms), a cluster of smeared dots (local fields), a curve that falls toward
  short distance (short-distance behavior), and a spectrum with a gap. The first three are teal, solid, and filled. The fourth is red,
  dashed, and hollow. Beneath the first column, a thin forked line marks the subsequence as an open choice.
- **Controls.** Select a slab to raise it and open a panel with its status word and a link to its chapter. A toggle switches between the date of
  the problem, 2000, and November 2026.
- **Motion.** Moving to 2026 fills the three slabs one at a time. The fourth lifts, shows that it is empty, and settles back.
- **Data.** Four features and their statuses from the claims table in `OUTLINE.md`. The panel's words are the fixed status words.
- **Checks.** In the 2026 view exactly three slabs are filled, and in the 2000 view none is.
- **Caption.** Of the four features the prize text describes, the 2026 construction addresses three, each within its stated scope, and the mass gap remains open. Whether a
  subsequential limit meets the official wording is for others to decide.

## Part II. The lattice, asymptotic freedom, and Balaban's wall

### 6. `ym-wilson-lattice`
- **Chapter, height.** 4, 480.
- **Purpose.** Show a smooth field sampled on edges, and the plaquette action turning into the continuum density.
- **Scene.** A tilted slab of lattice with gold edges over a smooth surface whose height is the density
  $\tfrac12\lvert F_{12}\rvert^2_{\lieg}$. Each plaquette is a flat tile at height $a^{-4}(1 - \tfrac1m\Re\Tr U_{\plaq})$. One tile
  is bright, with its four edge elements shown.
- **Controls.** A stepped slider sets $a$ to $1/4$, $1/8$, $1/16$, $1/32$, or $1/64$ on the unit square. Tap a tile to select it.
- **Motion.** Each tile splits into four, and the tiles settle onto the surface. At the coarsest setting the flat tiles
  cut through the curved surface.
- **Data.** The $\SU(2)$ field $A_1 = 0$ and $A_2 = (2x_1 + \tfrac{1}{2\pi}\sin 2\pi x_1\cos 2\pi x_2)\,Z$. It is a sample field of
  ours, abelian by choice, so each plaquette angle is a line integral that can be computed exactly.
- **Checks.** The largest gap between tile centers and the surface falls by a factor near 4 at each of the last two halvings.
- **Caption.** On each plaquette the lattice action measures how far a round trip is from doing nothing, and as the mesh shrinks it becomes
  the curvature squared.

### 7. `ym-beta-flow`
- **Chapter, height.** 5, 500. This is the central figure of the page.
- **Purpose.** Show one curve that explains both the proved half and the open half.
- **Scene.** The horizontal axis is $\log(1/r)$, with short distance on the right. The vertical axis is $g^2$. The Yang-Mills curve is
  $g^2(r) = 1/(2b_0\log(1/(r\Lambda)))$, bright blue as it sinks to the right, with the trust fade as it climbs to the left. The
  electrodynamic curve is muted and rises gently to the right. Two lenses sit at the ends, and each contains a plaquette frame that
  trembles in proportion to $g$.
- **Controls.** Drag the probe along the curve. A selector chooses $\SU(2)$, $\SU(3)$, or electrodynamics. A slider sets the coupling at the
  reference length.
- **Motion.** As the probe moves right, the frame in its lens calms down. As it moves left, the curve breaks into dashes and the lens
  clouds over.
- **Data.** One loop only. For electrodynamics with one Dirac fermion of charge 1,
  $\dd e^{-2}/\dd\log(1/r) = -1/(6\pi^2)$.
- **Checks.** $\dd g^{-2}/\dd\log(1/r)$ is 0.0929 for $\SU(2)$ and 0.1393 for $\SU(3)$. The electrodynamic slope is $-0.0169$.
- **Caption.** Toward short distance the coupling weakens and a proof can hold on. Toward long distance the same formula grows until it can no
  longer be trusted.

### 8. `ym-tuned-limit`
- **Chapter, height.** 5, 460. *Model: one-loop scaling.*
- **Purpose.** Show why the coupling must move with the lattice.
- **Scene.** Two square windows of the same physical size, each with a lattice of spacing $a$ and a gold disc for a physical length. Left,
  $\beta$ is fixed and the disc keeps the same number of lattice steps. Right, $\beta$ is tuned and the disc keeps its physical size. A dial
  under each window shows $\beta$.
- **Controls.** Drag a shared handle to set $a$ from $1/4$ to $1/64$. A selector chooses the group.
- **Motion.** The left disc shrinks to a point as the mesh refines. The right disc stands still while its dial creeps upward.
- **Data.** The one-loop length is $a\,e^{\beta/(2b_0)}$ up to a constant, held fixed by $\beta = 2b_0\log(1/(a\Lambda))$.
- **Checks.** Halving $a$ raises the tuned $\beta$ by $2b_0\log 2$, which is 0.0644 for $\SU(2)$ and 0.0966 for $\SU(3)$.
- **Caption.** Refine the grid with the coupling fixed and the physics shrinks to a point. A slow logarithmic change of the coupling keeps it in
  view.

### 9. `ym-blockspin-grid`
- **Chapter, height.** 6, 480. *Schematic.*
- **Purpose.** Show integration one scale at a time.
- **Scene.** A stack of three lattice sheets in perspective, with $27^2$, $9^2$, and $3^2$ sites and block factor $b_k = 3$. A soft violet
  frustum joins one $3 \times 3$ block to the site above it. Edges carry gold frames. The active sheet is bright.
- **Controls.** A play button performs one step. A slider scrubs through the steps. Tap a block to follow its parent and children.
- **Motion.** Within a block the small frames swing toward their average, the average is put back into the group, and the coarse edge appears one
  sheet higher. Fast ripples fade on the fine sheet while the broad pattern survives on the coarse one.
- **Data.** Unit quaternions with a long-wave part and seeded short-wave noise. The drawn average is the normalized quaternion mean after
  transport to the block center. It is a visual stand-in and not Balaban's averaging operation.
- **Checks.** Every averaged element has unit norm to $10^{-12}$. No block mean has norm below 0.3 before normalization.
- **Caption.** Each step integrates out the finest ripples and hands a coarser field to the next step.

### 10. `ym-small-large-field`
- **Chapter, height.** 6, 500. *Model.*
- **Purpose.** Show that a rare event wins when there are enough places for it to happen.
- **Scene.** Top, the one-plaquette density as a ridge over $\theta \in [0, \pi]$, blue below the threshold $\theta_c$ and red with hatching
  above it. Bottom, a field of plaquettes seen from above, mostly calm blue, with red spikes where the field is large. Beside it, two columns on a
  logarithmic scale compare the number of plaquettes with the inverse of the tail's probability.
- **Controls.** Drag $\theta_c$ from $\pi/6$ to $5\pi/6$. A slider sets $\beta$ from 0.5 to 40. A toggle ties the spacing to $\beta$ by
  $\log(1/a) = \beta/(2b_0)$ or holds the number of plaquettes fixed.
- **Motion.** With the number fixed, raising $\beta$ empties the red tail and the spikes vanish. With the spacing tied, the count column outruns the
  rarity column and spikes return as the view zooms out.
- **Data.** Density $\sin^2\theta\,e^{\beta\cos\theta}$ divided by $\pi I_1(\beta)/\beta$, for $\SU(2)$. The spike field is drawn with a
  fixed seed and thinned for display.
- **Checks.** The density integrates to 1 within $10^{-6}$. The leading tail rate is at most $2\beta$, while the logarithm of the count grows
  like $4\beta/(2b_0) \approx 43.1\beta$.
- **Caption.** In this one-plaquette model a large field is rare at any one place, but the number of places grows faster, so large fields cannot be
  ignored.

### 11. `ym-gauge-slice`
- **Chapter, height.** 6, 440. *Schematic.*
- **Purpose.** Show gauge fixing as choosing one point on each orbit, and how the choice can fail to be unique.
- **Scene.** Concentric muted circles are the orbits. A bright gold curve leaves the center and crosses them. Crossings are filled teal when an orbit is met
  once and hollow red when it is met more than once. A violet dashed loop marks the region around the center where the choice is unique.
- **Controls.** Drag two handles to bend the curve. Drag a circle's radius to follow one orbit. A button sends a point around its orbit until it
  returns to the slice.
- **Motion.** As the curve bends back, one filled crossing splits into three hollow ones, and the violet region shrinks.
- **Data.** A cubic curve in polar form. Crossings are the roots of radius equal to a constant.
- **Checks.** A transversal curve that runs from the center to the outer circle meets each orbit an odd number of times.
- **Caption.** Near the center the slice picks one representative of each orbit, and farther out it can meet the same orbit again.

## Part III. The 2026 existence proof and its verification

### 12. `ym-rg-trajectory`
- **Chapter, height.** 7, 480. *Schematic.*
- **Purpose.** Show finer lattices aimed so that they all land on the same coupling.
- **Scene.** A plane with $1/g^2$ across and one irrelevant direction upward. Trajectories for $N = 2, \ldots, 12$ start far to the right at
  height 1 and step leftward to the violet vertical line at $\bar\beta$. Each step is a bead. An inset shows the landing points for successive
  $N$ closing in on one teal point.
- **Controls.** Drag $N$. Drag a starting point off its tuned value and watch it miss. A selector sets $b_k$ to 3 or 5.
- **Motion.** Beads run down the trajectory. A detuned start lands beside $\bar\beta$ and turns red and dashed.
- **Data.** $1/g^2_{k+1} = 1/g^2_k - 2b_0\log b_k$ and $w_{k+1} = b_k^{-2}w_k + 0.3\,g_k^4$, a toy map with one irrelevant
  coordinate $w$, drawn with $\bar\beta = 1$.
- **Checks.** The tuned start is $\bar\beta + 2b_0N\log b_k$, so with $b_k = 3$ each step costs 0.1531 for $\SU(3)$. The landing heights
  form a Cauchy sequence, and successive differences shrink by a factor below 0.12.
- **Caption.** A finer lattice starts farther away and is aimed so that it arrives at the same coupling, while the irrelevant terms die along the way.
  The map drawn here is a toy.

### 13. `ym-volume-subsequences`
- **Chapter, height.** 8, 440. *Model.*
- **Purpose.** Show what a subsequence gives and what it does not.
- **Scene.** Dots at heights $s_p = 0.5 + 0.35\cos p$ for boxes $p = 1, \ldots, 400$, inside a muted band. A bright horizontal line marks a chosen
  height. Dots within a shrinking tolerance of it light up in teal, joined by a thin line. Growing boxes along the axis show the volume.
- **Controls.** Drag the chosen height. A play button walks through the boxes and picks the next one that fits. A toggle compares two chosen
  heights.
- **Motion.** The picked dots funnel toward the line. With two heights, two different funnels form from the same boxes.
- **Data.** The $j$-th pick is the first unused $p$ with $\lvert s_p - s\rvert < 0.3/j$.
- **Checks.** At least 12 picks are found for every height in $[0.17, 0.83]$ with $p \le 400$. If the search falls short, extend $p$ and do not loosen the
  tolerance.
- **Caption.** Bounded values always contain a convergent subsequence, but this toy sequence contains many, with different limits. Nothing suggests
  that Yang-Mills correlations behave this way, and uniqueness remains unproved.

### 14. `ym-phase-mixture`
- **Chapter, height.** 8, 460. *Model.*
- **Purpose.** Show why a mixture must be split into phases before the vacuum is unique.
- **Scene.** Two sharp textured panes, one per phase, and between them their blend. Below, connected correlations against distance. The two phase curves fall to
  zero in teal. The mixture's curve levels off on a red plateau.
- **Controls.** A slider sets the weight $w$ from 0 to 1. Drag the distance probe. A toggle makes the two phases identical.
- **Motion.** The panes slide over each other as $w$ changes, and the plateau rises and falls. When the phases are identical the plateau vanishes
  for every weight.
- **Data.** Phase averages $\pm1$, and connected correlation $e^{-r}$ in each phase, so the mixture has $e^{-r} + 4w(1-w)$.
- **Checks.** The plateau is 1 at $w = \tfrac12$ and 0 at both ends.
- **Caption.** Each phase forgets at long distance, and a mixture of different phases does not. The theorem allows for several phases and does not
  say that there is more than one.

### 15. `ym-trace-law`
- **Chapter, height.** 9, 460.
- **Purpose.** Show the squared logarithm as something a pure power cannot imitate.
- **Scene.** The horizontal axis is $\log(1/r)$ from 2 to 40, with $r$ in units of the scale in the logarithm. In the first view the vertical axis is
  $r^8$ times the two-point function of $\Theta$. The trace law sinks slowly in gold, and the closest pure power is a flat blue line.
  In the second view everything is also multiplied by $\log^2(1/r)$.
- **Controls.** Drag the blue line to match the gold curve at any point. A toggle changes the view. A selector chooses $\SU(2)$ or $\SU(3)$.
- **Motion.** Wherever the reader makes the two agree, they part again on both sides. In the second view the gold curve lies flat and the blue one
  bends upward.
- **Data.** Only the leading form $\dfrac{3\dim_{\RR}\lieg}{\pi^4}\,\dfrac{1}{r^8\log^2(1/r)}$ from Theorem 7.1. No correction terms
  are drawn, because the theorem's constants for them are not numbers we have.
- **Checks.** The level in the second view is $9/\pi^4 = 0.0924$ for $\SU(2)$ and $24/\pi^4 = 0.2464$ for $\SU(3)$.
- **Caption.** A pure power can touch the trace law at one distance and never follow it, and this rules out the class of free-field expressions
  named in the theorem.

### 16. `ym-verification-map`
- **Chapter, height.** 9, 520.
- **Purpose.** Show what a machine accepted, what people examined, and what neither covers.
- **Scene.** A path of drawn objects from left to right: a lattice, a box with a smooth field, a larger box, and a light cone with a field inside.
  Eight small lenses, A1 to A8, hover over the parts they examine. A7 is a ring around the other lenses, and A8 stands apart on its own short branch.
  Three seals on the lower edge stand for the Comparator targets, dated 30 October, 3 November, and 5 November 2026. The November
  submission is a second, thinner path with its perturbative reference as a half-filled disc. Past the cone, two hollow red shapes, a gapped spectrum
  and a single merged box, have no lens.
- **Controls.** Select a lens to light its object and open a panel with the formal name and its stated limit. A toggle shows "kernel" or
  "people", which lights the seals or the lenses.
- **Motion.** The chosen lens glides down and magnifies its object. The two hollow shapes never light in either mode.
- **Data.** The table of checks in `notes/source-digest.md`, section 3, and the target dates in section 2. The objects are: A1 the phase and its
  axioms, A2 the operators on the cone, A3 the path from lattice to large volume, A4 the short-distance curve, A5 the scale ruler, A6 a translation arrow,
  A7 the bundle, and A8 the operator product expansion.
- **Checks.** Eight lenses, three seals, and no line from A8 to the combined seal.
- **Caption.** The kernel checks that proofs follow from definitions, and people must judge whether the definitions mean what we think. No check
  reaches the mass gap or a unique infinite-volume limit.

### 17. `ym-rp-mirrors`
- **Chapter, height.** 10, 480.
- **Purpose.** Show how two tilted mirrors bound momentum by energy.
- **Scene.** Left, a square lattice with two violet mirror lines, one along an axis and one along a diagonal, meeting at 45 degrees. A gold pattern and
  its images fill the wedges around the crossing. Right, the plane of $P$ across and $H$ upward. Each diagonal mirror contributes one half-plane,
  $H + P \ge 0$ or $H - P \ge 0$, and their overlap is the cone $H \ge \lvert P\rvert$ in teal.
- **Controls.** Drag the pattern. Toggle each mirror. Drag a red trial state in the right panel.
- **Motion.** Reflecting in one mirror and then the other turns the pattern by 90 degrees. Adding a mirror sweeps its half-plane into place, and a
  trial state outside the cone is pushed to the edge.
- **Checks.** The composition of the two reflections is a rotation by twice the angle between them. The lattice maps to itself under both.
- **Caption.** A square lattice has diagonal mirrors as well as straight ones, and positivity across both diagonals confines the spectrum to a cone.
  The manuscript behind this argument has not been independently verified.

### 18. `ym-integer-ladder`
- **Chapter, height.** 10, 480.
- **Purpose.** Let the reader watch arithmetic remove every nonzero angular frequency.
- **Scene.** The horizontal axis is an even number $n$ of fields, and the vertical axis is $M_n$. Rungs lie at the multiples of 8. The ceiling
  $3n$ is a violet slope. Teal discs start at $M_0 = M_2 = 0$, and the later discs are the smallest values that convexity permits.
- **Controls.** Drag the first nonzero disc to choose where the trouble starts, at $n = 4$, 6, 8, or 10. A play button climbs the ladder.
- **Motion.** Each disc is lifted by a taut line through the previous two and snaps to a rung. When a disc must pass through the ceiling, it turns red and
  hollow, the chain collapses, and all discs fall to zero.
- **Data.** $M_n \le 3n$, $2M_{a+b} \le M_{2a} + M_{2b}$, and $M_{2a} \in 8\ZZ$. With $M_{2j} = 0$ up to the start, the least chain is
  $8, 16, 24, \ldots$.
- **Checks.** Starting at $n = 4$, the values are 8, 16, 24, and 32 at $n = 4, 6, 8, 10$. The ceiling there is 12, 18, 24, and 30, so the
  contradiction arrives at $n = 10$. Starting at $n = 2j$, it arrives by $n = 8j - 6$.
- **Caption.** Each step up the ladder costs at least 8 while the ceiling rises by 6, so the only ladder that fits is flat.

## Part IV. The open half: uniqueness and the mass gap

### 19. `ym-spectrum-gap`
- **Chapter, height.** 11, 480. *Model: a free scalar field.*
- **Purpose.** Show what the missing statement says, and that a unique vacuum does not supply it.
- **Scene.** Left, the energy axis drawn vertically, with one bright violet point at 0 for the vacuum. Above it lies a violet continuum that begins at
  $\Delta$, with the empty interval marked by a bracket. Right, the correlation in Euclidean time on logarithmic axes, with a blue guide line of slope
  $-2$.
- **Controls.** Drag the bottom of the continuum from $\Delta = 0$ to 3. Drag the time probe from 0.1 to 20.
- **Motion.** As $\Delta$ rises, the curve peels away from the power law and dives. At $\Delta = 0$ the continuum touches the vacuum point, which
  stays single and bright.
- **Data.** Spectral weight $\sqrt{E^2 - \Delta^2}\,\dd E$, which gives $(\Delta/t)K_1(\Delta t)$ for $\Delta > 0$ and $1/t^2$ at
  $\Delta = 0$.
- **Checks.** At $\Delta = t = 1$ the value is $K_1(1) = 0.6019$.
- **Caption.** A gap makes correlations decay exponentially, and without one a power law survives even though the vacuum is unique. These curves belong to a
  free field, and for the constructed Yang-Mills theory the question is open.

### 20. `ym-area-perimeter`
- **Chapter, height.** 11, 480. *Model.*
- **Purpose.** Separate the area law from the perimeter law by the shape of a loop.
- **Scene.** A gold rectangular loop with sides $R$ and $T$ on a grid. In one mode its inside fills with a soft red membrane, and in the other a blue ribbon
  hugs its edge. Right, $-\log W(C)$ against $R$ for square loops, one curve bending upward and the other straight.
- **Controls.** Drag a corner to set $R$ and $T$ from 1 to 12. A toggle changes the mode. A slider sets $\beta$ from 0.5 to 8, and another
  sets $\kappa$ from 0.05 to 0.5.
- **Motion.** Doubling both sides stretches four membranes but only two ribbons, and the bars beside the loop count them.
- **Data.** The area mode is the exact two-dimensional $\SU(2)$ formula $(I_2(\beta)/I_1(\beta))^{RT}$. The perimeter mode is the comparison
  form $e^{-2\kappa(R+T)}$.
- **Checks.** $I_2/I_1$ is 0.2402 at $\beta = 1$, 0.6580 at $\beta = 4$, and 0.8192 at $\beta = 8$.
- **Caption.** Under an area law a loop pays for what it encloses, and under a perimeter law only for its edge. The area law drawn here is exact in two
  dimensions, and in four it remains unproved.

## How to test

Run these from the repository root, with `<scratch>` a folder outside the repository.

```
node build/build.mjs yang-mills --draft --out <scratch>/out
node build/check.mjs --file <scratch>/out/yang-mills/index.html --figures --out <scratch>/shots
```

Then look at every screenshot, at 400 px and at 1,920 px, in both themes. A figure is finished when all of these hold.

1. The opening view shows the takeaway with no interaction.
2. Every control works by mouse, touch, and keyboard, and has a label.
3. A frame takes about 4 ms, and the 95th percentile stays under 16 ms with the processor slowed four times. No setup task runs longer than
   50 ms, and anything heavier goes through `fig.job`.
4. The console shows no errors, and the startup checks pass.
5. The reduced-motion state is complete and not an empty first frame.
6. In grayscale, a reader can still tell proved from not proved.
7. Nothing on the canvas is a sentence, and no two labels overlap.

## What a figure must not imply

- That the infinite-volume limit is unique, or that several phases exist.
- That the constructed theory has a gap, an area law, or a known particle mass.
- That the one-loop curve holds at strong coupling.
- That a toy map or a sample field comes from the submission. The assessment does not describe how the submission treats large fields, so figures 9
  to 12 belong to Balaban's program or to our models.
- That the Sussman-Alpöge program is verified.
