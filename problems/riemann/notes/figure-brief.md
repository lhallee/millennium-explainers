# Figure brief: the compressed page (chapters 31 to 43)

Twenty-four figures, one module each, in `problems/riemann/viz/<module>.js`. This brief replaces the one for the
retired chapters. Read `shared/viz/README.md` and the color table in `NOTATION.md` first, then two finished modules for
house style, `viz/prime-staircase.js` and `viz/zero-wave.js`.

## The bar

- **Geometry carries the idea.** Every figure is a drawn object that the reader can push: a surface, a lattice, a box, a wave, a press. No box holds a sentence. Labels are symbols or one to three words, and the caption says the rest.
- **One gesture, one consequence.** The main object is draggable on the stage where that is possible, and a slider is the second choice. The default view already shows the takeaway.
- **Depth.** Three-dimensional scenes are projected onto the 2D canvas with one fixed camera (azimuth 35 degrees, elevation 25 degrees), painter's order, and depth shown by opacity and line weight. Dragging empty stage orbits the camera within 25 degrees, and a double tap resets it.
- **Light.** Each frame has one bright object. Everything else sits at 35% opacity or less. Filled regions use 12% to 18% opacity with a 2 px edge, main curves are 2.5 px, and secondary curves are 1.25 px. Draggable points have a soft halo.
- **Motion.** Eased, 400 to 900 ms, and only to show a change of state. Morph objects instead of swapping them. With reduced motion, show the end state.
- **Numbers.** Compute from the kit or from the digest. A figure that reproduces a printed number checks it once at startup and logs an error on a mismatch.
- **Schematic scale.** Figures marked *model* use toy numbers, because the proof's own parameters cannot be drawn. The caption says so.
- **Limits.** Under 4 ms per frame, heavy work in `fig.job`, usable at 400 px and 1,920 px, in both themes, by touch and keyboard. No title in the canvas.

Colors are named as in `NOTATION.md`: gold arithmetic, blue main term, teal zeros or lattice vectors, red error or
hypothetical, violet the value 1/2, muted support.

## Part I

### 1. `f-rh2-prime-climb`
- **Module, chapter, height.** `rh2-prime-climb`, chapter 31, 440.
- **Draws.** The gold staircase $\psi(x)$ climbing along a blue diagonal. Below, on a shared axis, the difference in red inside a violet envelope $\pm\sqrt x$.
- **Controls.** Drag the right edge to zoom from $x = 20$ to $10^6$ (log scale). A probe lights the prime power behind a step.
- **Motion.** On zoom, the staircase melts into the diagonal while the lower panel rescales and stays rough.
- **Caption.** Seen from far away the primes climb a straight line, and what remains is an error that stays near the size of $\sqrt x$.

### 2. `f-rh2-zeta-helix`
- **Module, chapter, height.** `rh2-zeta-helix`, chapter 32, 480.
- **Draws.** The curve $(t, \Re\zeta, \Im\zeta)$ for $s = \sigma + it$, a 3D ribbon wound around a muted axis. Teal beads mark where it pierces the axis. An inset shows the current point in the plane.
- **Controls.** A slider moves $\sigma$ from 0.2 to 1.2, violet at $1/2$. Drag along the axis to move $t$ up to 60.
- **Motion.** The ribbon relaxes away from the axis as $\sigma$ leaves $1/2$, and the beads fade.
- **Caption.** On the critical line the curve of zeta threads its own axis again and again, and each crossing is a zero.

### 3. `f-rh2-zero-chorus`
- **Module, chapter, height.** `rh2-zero-chorus`, chapter 32, 460.
- **Draws.** Left, a vertical violet line with teal zeros. Each lit zero sends a teal wave to the right, stacked in depth. In front, the sum of the waves forms a curve over the gold staircase.
- **Controls.** Drag a bracket up the line to include 0 to 200 zeros. A play button adds them one by one.
- **Motion.** Each new wave slides forward and merges with the sum.
- **Caption.** Every zero adds one wave, and together the waves sharpen into the steps at the prime powers.

### 4. `f-rh2-ramp-error`
- **Module, chapter, height.** `rh2-ramp-error`, chapter 33, 440.
- **Draws.** Upper panel, gold ramps $\Lambda(n)(x/n-1)_+$ fanning out from the axis at each prime power, with their sum. Lower panel, $G(x)$ in red around the level $\log 2\pi$, in a violet funnel of half-width $0.0462\sqrt x$.
- **Controls.** Drag $x$ along the axis (log scale, 10 to $2\cdot10^6$). A toggle switches between jumps and ramps.
- **Motion.** Toggling bends every jump into a ramp.
- **Checks.** $G(10^4) = 1.749$, $G(10^5) = 3.671$, $G(10^6) = 11.040$, $G(2\cdot10^6) = -12.268$.
- **Caption.** Ramps smooth the staircase, and on the hypothesis their error never leaves a funnel of half-width $0.0462\sqrt x$ around $\log 2\pi$, up to a term that vanishes.

### 5. `f-rh2-offline-push`
- **Module, chapter, height.** `rh2-offline-push`, chapter 33, 460.
- **Draws.** Left, the strip with a hypothetical red zero and its three mirror images. Right, on a log axis, the wave $x^\beta$ it creates against the ceiling $x^\alpha$ in blue.
- **Controls.** Drag the red zero anywhere in the right half of the strip. A slider sets $\alpha$ from 0.5 to 0.9.
- **Motion.** Where the wave breaks the ceiling, the crossing glows and the first such $x$ is marked.
- **Caption.** A zero to the right of $\alpha$ makes waves that rise faster than $x^\alpha$, so an upper bound on the error alone forbids it.

## Part II

### 6. `f-rh2-frobenius-points`
- **Module, chapter, height.** `rh2-frobenius-points`, chapter 34, 460.
- **Draws.** The set $\FF_{p^2}$ as a glowing $p \times p$ grid. Muted arcs join each element to its Frobenius image, and the gold column of fixed points is $\FF_p$. A second view shows the points of $y^2 = x^3 - x + 1$ over $\FF_p$.
- **Controls.** Choose $p$ from 5, 7, 11, 13. A play button applies Frobenius. A toggle changes the view.
- **Motion.** Elements swap along their arcs while the gold ones stay still.
- **Caption.** Frobenius moves every element except those of $\FF_p$, so counting points means counting what stands still.

### 7. `f-rh2-stepanov-dial`
- **Module, chapter, height.** `rh2-stepanov-dial`, chapter 34, 440. *Model.*
- **Draws.** A function's graph touching the axis at gold points, flatter as the order $\mu$ grows. Beside it, the falling cost $q/\mu$ in gold, the rising cost $g\mu$ in blue, and their red sum with a violet minimum.
- **Controls.** Drag the point on the red curve to change $\mu$. A slider sets $q$, another sets $g$ from 1 to 4.
- **Motion.** The contacts flatten as $\mu$ increases.
- **Caption.** Higher contact at each point saves degree, higher degree costs it back, and the best trade has order near $\sqrt{q/g}$.

### 8. `f-rh2-landau-wall`
- **Module, chapter, height.** `rh2-landau-wall`, chapter 35, 480.
- **Draws.** The complex plane with a half-plane of convergence shaded blue. Its edge is a wall that slides left until a pole on the real axis stops it. Poles off the axis are red spikes in perspective, and the real one is teal.
- **Controls.** Drag the wall. Drag a red spike onto or off the real axis. A toggle switches the sign of the real residue.
- **Motion.** With the forbidden sign, the real pole dissolves and the wall runs through to $\alpha$, wiping out the red spikes.
- **Caption.** For a one-signed function the first obstacle must lie on the real axis, and if none is there the whole half-plane is clear.

### 9. `f-rh2-binomial-tower`
- **Module, chapter, height.** `rh2-binomial-tower`, chapter 36, 460.
- **Draws.** The number $\binom{2n}{n}$ as a tower of gold slabs of thickness $v_p\log p$, one per prime, beside a blue column of height $2n\log 2$. Primes in $(n, 2n]$ glow.
- **Controls.** Drag the top of the blue column to change $n$ from 2 to 200. A slider asks "what if each prime divided $\mu$ times", for $\mu$ from 1 to 6.
- **Motion.** Slabs drop into place in order of $p$. For $\mu > 1$ the glowing slabs repeat in red as hypothetical and press on the ceiling.
- **Caption.** The factors of one integer must fit under its size, and primes that divided it $\mu$ times would have $\mu$ times less room.

### 10. `f-rh2-floor-ramp`
- **Module, chapter, height.** `rh2-floor-ramp`, chapter 36, 420.
- **Draws.** The descending gold steps $\lfloor n/r\rfloor$ over the blue hyperbola $n/r$, with the red teeth between them. Below, the red area is swept into a bar.
- **Controls.** Drag $n$ from 10 to 400. A slider morphs floors into ramps $(n/r - 1)_+$.
- **Motion.** The teeth flatten during the morph while the bar changes to the smooth difference.
- **Caption.** A factorial counts multiples with floors, whose teeth hide the error in the primes, and ramps have no teeth.

## Part III

### 11. `f-rh2-hadamard-box`
- **Module, chapter, height.** `rh2-hadamard-box`, chapter 37, 480.
- **Draws.** Three teal vectors on a faint integer lattice in 3D, the solid they span, and the blue rectangular box with the same edge lengths. One gold cell shows the least volume.
- **Controls.** Drag each arrow tip, which snaps to the lattice. A slider sets the common divisor $c$ from 1 to 3.
- **Motion.** The solid shears as a tip moves, and two bars at the side track its volume between floor and ceiling. A flat solid turns red because the vectors are dependent.
- **Caption.** Independent integral vectors span at least one cell and at most the box of their lengths, so their volume is caught between arithmetic and size.

### 12. `f-rh2-squeeze-press`
- **Module, chapter, height.** `rh2-squeeze-press`, chapter 37, 520. *Model, the signature figure.*
- **Draws.** A press seen in 3D. A fixed gold floor plate and a blue ceiling plate close on a glowing teal slab, the covolume per dimension. Red blocks hang under the ceiling, one per lift, each of height $\Rem$. The gap between the plates is the error.
- **Controls.** Drag the ceiling to change $\Rem$. A slider sets $m$ from 1 to 64.
- **Motion.** Each added lift lowers the ceiling by one block. When the plates would cross, the press jams, flashes red, and pushes $\Rem$ back to the largest value allowed.
- **Caption.** The main terms hold both plates at the same height, so all that $m$ copies of the remainder can fill is the narrow gap of errors.

### 13. `f-rh2-theta-landscape`
- **Module, chapter, height.** `rh2-theta-landscape`, chapter 38, 480.
- **Draws.** Teal lattice points in the plane, each carrying a Gaussian hill, as a 3D surface. A gold ring passes through the points that dominate the $n$-th derivative, at radius near $\sqrt{n/2\pi}$.
- **Controls.** Drag a basis vector to reshape the lattice. A slider sets $n$ from 0 to 24.
- **Motion.** The weight $\lvert\lambda\rvert^n$ raises a rim that moves outward like a ripple.
- **Caption.** A theta series adds one Gaussian per lattice vector, and higher derivatives listen to vectors farther out.

### 14. `f-rh2-lift-matrix`
- **Module, chapter, height.** `rh2-lift-matrix`, chapter 38, 480. *Model.*
- **Draws.** Two shelves of small lattice tiles, the classes of $X$ along the top and of $Y$ down the side, with a matrix of glowing cells between them. An input bar chart on top flows through to an output at the side.
- **Controls.** Tap a cell to see its two lattices joined and its theta value. Drag the input bars.
- **Motion.** Light runs down columns and collects along rows.
- **Caption.** Up to rotation there are finitely many lattices on each side, so a theta lift is a finite matrix acting on a list of numbers.

### 15. `f-rh2-frobenius-cells`
- **Module, chapter, height.** `rh2-frobenius-cells`, chapter 39, 460.
- **Draws.** A ring of cells, the units modulo 24. Gold primes sit in the cell of their residue. The chosen prime draws an arrow from every cell $\tau$ to $p\tau$, and weights stand on the cells as columns.
- **Controls.** Tap a prime below 100. A slider raises the weight of one cell.
- **Motion.** The ring turns by multiplication by $p$, and columns glide to their new cells.
- **Caption.** A prime acts by moving the places, so its residue class decides which weight it is compared with.

### 16. `f-rh2-lemniscate-ladder`
- **Module, chapter, height.** `rh2-lemniscate-ladder`, chapter 39, 460.
- **Draws.** Left, a lemniscate with a point moving along it. Right, the exponents of 3, 7, and 11 in the Taylor coefficient $A_n$ as gold ladders against blue lines $np/(p^2-1)$. The ladders of 5 and 13 stay flat at the digest's four values of $n$ (compute the others before drawing them flat).
- **Controls.** Drag $n$ through 1, 5, 9, up to 201. Tap a prime to focus on it.
- **Motion.** Rungs appear as $n$ advances.
- **Checks.** The four rows of the digest's table. Precompute exponents with exact integers in a job, or ship them as a table.
- **Caption.** High derivatives of the lemniscate sine are divisible by inert primes at a steady rate, while the split primes 5 and 13 stay on the ground.

### 17. `f-rh2-fock-rings`
- **Module, chapter, height.** `rh2-fock-rings`, chapter 39, 440.
- **Draws.** The weight $\lvert z\rvert^{2a}e^{-\lvert z\rvert^2}$ as a blue 3D ring that widens with $a$, with its cross-section. Beside it, $\log a!$ in blue and the inert prime sum $\sum 2(a/p)\log p$ in gold climb together.
- **Controls.** Drag the ring outward to raise $a$ from 1 to 200 (log scale for the prime sum up to $10^4$).
- **Motion.** The ring expands and both columns grow at nearly the same rate.
- **Caption.** The size of a long derivative and the primes that divide it grow at the same leading rate, $a\log a$.

### 18. `f-rh2-lift-tower`
- **Module, chapter, height.** `rh2-lift-tower`, chapter 40, 500. *Model.*
- **Draws.** Teal lattice slabs rising in perspective, each wider than the one below by the same step. A beam climbs from the small base. At each floor it drops one gold token, and the tokens stack beside the tower.
- **Controls.** Drag the tower's top to add or remove lifts, 1 to 16. A play button sends the beam.
- **Motion.** A new slab unfolds from the one below as the beam arrives.
- **Caption.** Each lift enlarges the space by one step and collects the same divisibility once more, so $m$ lifts collect it $m$ times.

### 19. `f-rh2-seesaw-square`
- **Module, chapter, height.** `rh2-seesaw-square`, chapter 40, 480. *Model.*
- **Draws.** An $m \times m$ grid with the first chain along one edge and the second along the other. Two paths with the same ends, one per chain, and a sheet of turned cells between them.
- **Controls.** Drag a corner of the path across a cell. A slider sets $m$ from 2 to 8.
- **Motion.** The cell flips like a page and the path hops over it, while a readout keeps the same value and counts turns up to $m^2$.
- **Caption.** Turning one square at a time carries one chain of lifts into the other without changing the integral.

### 20. `f-rh2-greedy-fill`
- **Module, chapter, height.** `rh2-greedy-fill`, chapter 40, 460. *Model.*
- **Draws.** The target space as a dark sphere. Each translate of the small source space lights a teal band. A side curve shows the unlit share falling.
- **Controls.** Tap the sphere to place a translate, or press a button to place the best one. Drag to rotate.
- **Motion.** New bands sweep on, and only the newly lit area flashes.
- **Data.** Measure lit area on a fixed grid of sample points.
- **Caption.** Choosing each translate to add the most new directions fills almost the whole space after few steps.

### 21. `f-rh2-place-balance`
- **Module, chapter, height.** `rh2-place-balance`, chapter 41, 460.
- **Draws.** A balance beam in perspective. One pan holds the blue weight $\log\lvert\alpha\rvert$ and the other holds gold weights for the primes of $\alpha$, with denominators hanging as balloons.
- **Controls.** Drag primes onto or off a fraction $\alpha$ built from 2, 3, 5, 7, and 11. A toggle requires $\alpha$ to be an integer.
- **Motion.** The beam swings and settles level every time. With the toggle on, balloons drop off and the blue weight cannot go below zero.
- **Caption.** The sizes of a nonzero number at all places cancel, so a nonzero integer cannot be small, and that is the floor of the squeeze.

### 22. `f-rh2-cancel-ledger`
- **Module, chapter, height.** `rh2-cancel-ledger`, chapter 42, 500. *Model.*
- **Draws.** Two facing towers of slabs, ceiling terms in blue and floor terms in gold: the main amount, the gains, the constant $c_1$, and the excess against $a\log\mathsf N$. A thin red sliver sits at the base.
- **Controls.** Drag a slab onto its twin. A play button cancels in order. A zoom slider magnifies the sliver.
- **Motion.** Matching slabs meet in the middle, brighten, and vanish, and the towers drop.
- **Caption.** Each large term meets an equal one from the other side, and the only thing left to read is the error in the primes.

### 23. `f-rh2-half-balance`
- **Module, chapter, height.** `rh2-half-balance`, chapter 42, 460. *Model.*
- **Draws.** On log axes, the gold cost $x/m$, the blue cost $m$, and their red sum as a valley. A dial shows the resulting exponent of $x$. A ball rests at the violet minimum.
- **Controls.** Drag the ball along the valley. A slider sets $x$ from $10^2$ to $10^{12}$. A toggle changes the blue cost to $m^2$.
- **Motion.** On release the ball rolls to the minimum. With $m^2$ the valley shifts and the dial moves from $1/2$ to $2/3$.
- **Caption.** With a cost that grows like $m$ the best chain has $\sqrt x$ lifts and the exponent is $1/2$, while a cost of $m^2$ would stop at $2/3$.

## Part IV

### 24. `f-rh2-compression-zoom`
- **Module, chapter, height.** `rh2-compression-zoom`, chapter 43, 500.
- **Draws.** A field of 17 million lines as a dense square of dust, one dot per 1,000 lines. Inside it, to scale, the squares for 300,000 and 76,000. Then a radial tree of 113 nodes in four colored branches (1, 26, 18, and 67 theorems around the root), and at the center seven glowing nodes.
- **Controls.** One zoom slider from the dust to the seven nodes. Tap one of the seven to light its branch.
- **Motion.** A continuous zoom in which each level resolves into the next.
- **Data.** The digest, sections 1, 2, and 4. The change of unit, from lines to theorems, is marked by a change of shape. The placement of nodes within a branch is ours.
- **Caption.** The same proof shrinks from about 17 million lines to 76,000, then to 113 theorems, and then to seven ideas a person can hold at once.

## Build and test

```
node build/build.mjs riemann --draft --out <scratch>/out
node build/check.mjs --file <scratch>/out/riemann/index.html --figures <module> --skip-scroll --out <scratch>/shots
```

`<scratch>` is your own folder under the temp directory. Open every capture (400 px and 1,920 px, both themes) and fix
clipped labels, weak contrast, and empty space before reporting. Run one check at a time.

If a specification is mathematically wrong, follow the chapter and say so in the report. Write only your own modules.
Never delete anything in the repository, and do not commit.
