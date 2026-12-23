# Figure brief: twenty interactive figures

One module per figure at `problems/bsd/viz/<slug>.js`, on the shared kit. Read `shared/viz/README.md` and the section "Colors in
figures" of `NOTATION.md` first.

## The common look

- **One idea, one hero.** Each figure has one object that the eye goes to first. It gets the full color and the thickest stroke. Everything else is at most
  60% as strong.
- **Stage.** Dark by default and correct in the light theme. Faint grid, rounded caps and joins, and at least 24 px of empty margin inside the frame.
- **Glow with a purpose.** Only the hero has a soft halo: a second stroke at 3 times the width and 15% opacity.
- **Motion.** Ease in and out over 500 to 900 ms. Objects move from where they were to where they go. Nothing blinks. With reduced motion, show the final state.
- **Words.** Axis symbols, point names, and one live number. No title, sentence, or explanation inside the drawing. The caption does that.
- **Sizes.** Default height 420 px. At a width of 400 px, two panels stack and labels stay at 12 px or more.
- **Default state.** Before any interaction the figure already shows the claim of its caption.
- **Labels.** Canvas text is limited to ASCII, Latin, and Greek. Use the `tex` field for $\QQ$, $\Sha$, and fractions.
- **Budget.** At most 4 ms per frame. Tables are computed once in a job or embedded. No network access.
- **Honesty.** A schematic says "schematic" in its caption, and no axis of a schematic carries numbers that look measured.

Color roles: `gold` arithmetic side, `blue` analytic side, `teal` local-to-global objects and proved statements, `red` obstruction and open statements,
`violet` the center $s=1$, `muted` support.

## Shared data

Curves used in several figures. All have trivial $\Sha$ in the standard tables, where for rank two or more this is a predicted value.

| Conductor | Model | Rank | $L^{(r)}(E,1)/r!$ | $\Omega_E$ | $\Reg_E$ | $\prod c_p$ | Torsion |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 11 | $y^2+y=x^3-x^2-10x-20$ | 0 | 0.253842 | 1.269209 | 1 | 5 | 5 |
| 37 | $y^2+y=x^3-x$ | 1 | 0.306000 | 5.986917 | 0.051111 | 1 | 1 |
| 389 | $y^2+y=x^3+x^2-2x$ | 2 | 0.759317 | 4.980425 | 0.152460 | 1 | 1 |
| 5077 | $y^2+y=x^3-7x+6$ | 3 | 1.731850 | 4.151688 | 0.417144 | 1 | 1 |

These values were entered from standard tables, not from the papers. **Recompute every one** with mpmath or PARI before use, and keep the script's output in the module's report.
Count points on the general Weierstrass model with a table of squares modulo $p$, and treat $p=2$ and $p=3$ by direct enumeration.

---

## Part I

### 1. `bsd-chord-tangent-lab` (chapter 01)

- **Purpose.** Show that a line through two rational points returns a third one.
- **Math.** $E:y^2=x^3-16x+16$. For $P\ne\pm Q$, $\lambda=(y_Q-y_P)/(x_Q-x_P)$. For $P=Q$, $\lambda=(3x_P^2-16)/(2y_P)$. Then $x_R=\lambda^2-x_P-x_Q$ and $P+Q=(x_R,\ \lambda(x_P-x_R)-y_P)$.
- **Scene.** The real curve in `fg`, thick and smooth, with its oval and its open branch. $P$ and $Q$ are gold discs. The chord extends to the third intersection, which
  drops along a muted vertical line to $P+Q$.
- **Controls.** Drag $P$ and $Q$, which snap to small rational points when near. Button "Next multiple" builds $P,2P,3P,4P$ from $P=(0,4)$. Toggle "Any real points".
- **Motion.** The chord grows from $P$ through $Q$, the third point lights up, and the vertical flip follows.
- **Colors.** `gold` points, `muted` chord and flip, `fg` curve.
- **Checks.** $2P=(4,4)$, $3P=(-4,-4)$, $4P=(8,-20)$. If $P=-Q$ the vertical line leaves the frame toward $O$.
- **Caption claim.** Three points on a line add to zero, so two rational points produce a third.

### 2. `bsd-height-lattice` (chapter 01)

- **Purpose.** Make the rank visible as a dimension.
- **Math.** For a Gram matrix $G$ of $\langle\cdot,\cdot\rangle$, plot $n_1v_1+n_2v_2$ with $v_i\cdot v_j=G_{ij}$. The number of lattice points in a disc of squared radius $B$ is asymptotic to
  $\pi B/\sqrt{\det G}$ in rank 2, to $2\sqrt{B/G}$ in rank 1, and to $\tfrac{4\pi}3B^{3/2}/\sqrt{\det G}$ in rank 3.
- **Scene.** Left: the lattice, with points inside a growing disc in gold and the fundamental parallelogram faintly filled. Right: the count against $B$ on logarithmic axes, with a guide
  line of slope $r/2$.
- **Controls.** Rank 1, 2, or 3. Slider for $B$.
- **Motion.** The disc grows and points light up as it reaches them. Rank 3 rotates slowly and stops on touch.
- **Colors.** `gold` lattice, `violet` slope guide, `muted` disc.
- **Data.** Generators of the curves of conductor 37, 389, and 5077, with height matrices computed offline and embedded.
- **Caption claim.** Up to torsion the rational points form a lattice, and the rank is its dimension.

### 3. `bsd-point-count-mod-p` (chapter 02)

- **Purpose.** Show what "a curve modulo $p$" is, and that its count stays near $p+1$.
- **Math.** $\#E(\FF_p)=1+\sum_{x}\bigl(1+(\tfrac{f(x)}p)\bigr)$ for odd $p$, with $f(x)=x^3-34^2x$ as the default. $a_p=p+1-\#E(\FF_p)$.
- **Scene.** A $p\times p$ board of soft rounded cells. Solutions are blue. Below it a histogram gives 0, 1, or 2 solutions for each column. A ruler marks $p+1$ and the actual count.
- **Controls.** Prime from 5 to 97, skipping bad primes. Choice of curve. Hover over a column to see $f(x)$ and its square roots.
- **Motion.** A scan line crosses the columns and drops points on the board while the count runs.
- **Colors.** `blue` solutions, `muted` board, `violet` mark at $p+1$.
- **Checks.** At $p=5$ the default curve has 8 points and $a_5=-2$.
- **Caption claim.** Each column holds zero, one, or two points, and the total differs from $p+1$ by $a_p$.

### 4. `bsd-hasse-circle` (chapter 02)

- **Purpose.** Turn $a_p$ into an angle and show the recurrence over $\FF_{p^j}$.
- **Math.** $a_p=2\sqrt p\cos\theta_p$. $A(p^j)=2p^{j/2}\cos(j\theta_p)$, so $A(p^{j+2})=a_pA(p^{j+1})-pA(p^j)$ with $A(p^0)=2$.
- **Scene.** Left: a unit circle with the conjugate pair $e^{\pm i\theta_p}$ and its projection to the axis. Right: a strip of dots $a_p/(2\sqrt p)$ for primes up to 5,000, always inside $[-1,1]$, with a
  histogram on the right edge.
- **Controls.** Prime. Power $j$ from 1 to 12. Choice of curve.
- **Motion.** As $j$ increases, both points rotate by $\theta_p$ and the projection traces a cosine.
- **Colors.** `blue` angle and dots, `violet` boundary $\pm1$, `muted` circle.
- **Checks.** $p=5$ on the default curve: $A(5)=-2$ and $A(25)=-6$. No dot leaves the band.
- **Caption claim.** Hasse's bound says that every normalized count is the cosine of an angle.

### 5. `bsd-euler-product` (chapter 03)

- **Purpose.** Show where the Euler product converges and where it does not.
- **Math.** $\prod_{p\le X}(1-a_pp^{-s}+\epsilon_pp^{1-2s})^{-1}$ for real $s$ from 0.8 to 3, with $\epsilon_p=1$ at good primes and 0 at bad ones. The reference curve is $L(E,s)$ from figure 6.
- **Scene.** The curve $L(E,s)$ in a wide pale blue stroke. Partial products in a thin bright stroke. The half-line $s>3/2$ is softly shaded, and $s=1$ is a violet line.
- **Controls.** $X$ from 2 to 10,000 on a logarithmic slider. Curve. Drag $s$ to see the last 100 partial values as a trail.
- **Motion.** Each new prime nudges the thin curve. The trail settles for $s>3/2$ and wanders at $s=1$.
- **Colors.** `blue` L-function, `violet` center, `muted` region of absolute convergence.
- **Caption claim.** Every prime contributes one factor, and at the center the product alone does not settle.

### 6. `bsd-l-near-one` (chapter 03)

- **Purpose.** Let the reader see orders of vanishing 0, 1, 2, and 3.
- **Math.** With $c=2\pi/\sqrt N$, $\Lambda(E,s)=\sum_na_n\bigl[(cn)^{-s}\Gamma(s,cn)+\varepsilon(cn)^{s-2}\Gamma(2-s,cn)\bigr]$ and $L=\Lambda\,(2\pi/\sqrt N)^s/\Gamma(s)$. Leading model $c_r(s-1)^r$.
- **Scene.** Graph of $L(E,s)$ on $[0.2,1.8]$. A lens around $s=1$ enlarges the curve and overlays the leading monomial. A small second plot shows $\Lambda$ with its symmetry or
  antisymmetry about the center.
- **Controls.** Conductor 11, 37, 389, or 5077. Zoom from 1 to 100.
- **Motion.** While the lens zooms, the curve and the monomial merge. Changing the curve morphs one graph into the next.
- **Colors.** `blue` L-function, `violet` center, `gold` leading monomial with the exponent $r$.
- **Checks.** Signs $+,-,+,-$. Leading values from the shared table. Truncate at $n\approx6\sqrt N$ or later, and verify against PARI at five points.
- **Caption claim.** The flatter the L-function is at $s=1$, the more independent points the curve has.

---

## Part II

### 7. `bsd-rank-slope` (chapter 04)

- **Purpose.** Repeat the computation that led to the conjecture.
- **Math.** $C_E(x)=\prod_{p\le x}\#E(\FF_p)/p$ over good primes, plotted as $\log C_E(x)$ against $\log\log x$, for $x\le10^4$ and longer if precomputed.
- **Scene.** Four curves on one plane, fanned out by rank. Behind each is a faint line of slope $r$ for $r=0,1,2,3$, fitted only in its intercept.
- **Controls.** Slider for $x$. Tap a curve to isolate it. Toggle between factors at single primes and the running product.
- **Motion.** The four products draw from left to right together and separate.
- **Colors.** `blue` products, from light to saturated by rank. `gold` slope guides with labels $r=0,1,2,3$.
- **Warning for the caption.** Convergence is slow and erratic. The asymptotic is stronger than the rank conjecture and implies the Riemann hypothesis for $L(E,s)$.
- **Caption claim.** Curves with more independent points collect points modulo primes faster, and the slope suggests the rank.

### 8. `bsd-leading-term-ledger` (chapter 04)

- **Purpose.** Separate the two strengths of the conjecture, and give each factor a face.
- **Math.** $\dfrac{L^{(r)}(E,1)}{r!}$ against $\dfrac{\Omega_E\Reg_E\#\Sha\prod c_p}{\#E(\QQ)_{\tors}^2}$ with the shared table.
- **Scene.** A balance. On the left a blue block for the L-value. On the right five chips multiply into one block: an oval for $\Omega_E$, a lattice cell for $\Reg_E$, a small lock grid
  for $\Sha$, tiles for $c_p$, and torsion dots below the bar.
- **Controls.** Choice of curve. Tap a chip to remove it and watch the balance tilt.
- **Motion.** Chips slide into the product and the beam levels.
- **Colors.** `blue` left, `gold` period and regulator, `teal` $\Sha$. For ranks 2 and 3 the equals sign is `red` and hatched, because the equality is supported by numbers but not proved.
- **Checks.** $1.269209\cdot5/25=0.253842$. $5.986917\cdot0.051111=0.306000$. $4.980425\cdot0.152460=0.759317$. $4.151688\cdot0.417144=1.731850$. Agreement to five digits.
- **Caption claim.** The refined formula predicts the number in front, and in rank two or more that prediction is still open.

### 9. `bsd-selmer-descent` (chapter 05)

- **Purpose.** Show the Selmer group as the computable group between points and $\Sha$.
- **Math.** $0\to E(\QQ)/2\to\Sel_2\to\Sha[2]\to0$ for $E_n:y^2=x^3-n^2x$. Here $\dim\Sel_2=2+r+\dim\Sha[2]$, since $E_n(\QQ)[2]$ has dimension 2.
- **Scene.** Three stacked rounded slabs joined by two arrows. The cells of $\Sel_2$ are the elements of a vector space over $\FF_2$. Each cell has small lamps for $\RR$, $\QQ_2$, and the bad primes. All
  local lamps are lit in $\Sel_2$. A global lamp is gold when a rational point exists and red when none does.
- **Controls.** $n$ among 1, 5, 17, 34. Tap a class to see its lamps. Button "Forget points" collapses the image of $E(\QQ)/2$ and leaves $\Sha[2]$.
- **Motion.** Classes from points fold onto one cell, the zero of $\Sha[2]$.
- **Colors.** `gold` classes of points, `teal` Selmer group and $\Sha$, `red` missing global point.
- **Data.** Expected ranks 0, 1, 0, 2 and dimensions of $\Sha[2]$ equal to 0, 0, 2, 0. Verify with a 2-descent in PARI before embedding.
- **Caption claim.** A Selmer class passes every local test, and $\Sha$ holds the classes that pass and still have no rational point.

### 10. `bsd-rank-one-wall` (chapter 06)

- **Purpose.** Show why the Heegner point method stops.
- **Math.** $L(E/K,s)=L(E,s)L(E^D,s)$, so orders add. Under the Heegner hypothesis the total order $k$ is odd. Gross-Zagier: $L'(E/K,1)$ is a nonzero multiple of $\hhat(y_K)$. So $k=1$ gives $\hhat(y_K)>0$, and
  $k\ge3$ gives $\hhat(y_K)=0$.
- **Scene.** Two stacks of blocks, one for the order of $E$ and one for its twist. Their sum feeds a needle that shows the height of $y_K$ as a gold point above a floor. A tall
  violet wall stands after order 1.
- **Controls.** Order of $E$ from 0 to 4. Order of the twist, restricted to the parity that keeps the total odd.
- **Motion.** When the total passes from 1 to 3, the point falls to the floor and turns into a hollow ring marked "torsion".
- **Colors.** `blue` orders, `gold` Heegner point, `red` ring, `violet` wall.
- **Caption claim.** When the order at the center is two or more, every Heegner point in this construction is torsion, so it finds no direction at all.

---

## Part III

### 11. `bsd-mean-width` (chapter 07)

- **Purpose.** Show why a shared label costs half a perimeter, and why averaging cuts is not enough.
- **Math.** For planar $S$, $W(S)=\dfrac12\displaystyle\int_0^{\pi}w_S(\varphi)\,d\varphi=\tfrac12\operatorname{per}(\operatorname{conv}S)$, where $w_S(\varphi)$ is the width of the projection to direction $\varphi$. For two points this is their
  distance. One shared bit costs $W(S)$. Three wires cost $P=2W(S)$.
- **Scene.** Left: a draggable triangle. Parallel light in direction $\varphi$ casts its shadow $w_S(\varphi)$ on a rotating screen, and the width is plotted as $\varphi$ turns, with the area filled. Right: two glass
  bars, "one bit" at $P/2$ and "three wires" at $P$.
- **Controls.** Drag the three corners. Play or drag the angle. Button "Two cuts": the square example, with values $\sqrt2$, $\sqrt2$, and 3, against $2\sqrt2$.
- **Motion.** One half-turn fills the area, which then pours into the "one bit" bar.
- **Colors.** `teal` shared label and area, `blue` wires, `red` mismatch $3\ne2\sqrt2$, `muted` light.
- **Checks.** Triangle with sides 3, 4, 5: $W=6$. Degenerate triangle: $W$ is the length of the longest side.
- **Caption claim.** Sharing one bit among three sites costs half the perimeter of their triangle, which is half the cost of three separate wires.

### 12. `bsd-common-quotient` (chapter 07)

- **Purpose.** Show how two different measurements can agree modulo $p$, and that the agreement has size $\log p$.
- **Math.** On $\ZZ^2$ with coordinates $(u,v)$, the forms $u$ and $u+pv$ agree modulo $p$. The map $(u,v)\mapsto(u,u+pv)$ has an image of index $p$ in $\ZZ^2$, so the pair misses $\log p$ of the volume.
- **Scene.** Left: the lattice of $(u,v)$. Middle: its image in the plane of value pairs, on a background of all integer pairs. Only one pair in $p$ is hit. Right: two rings of $p$ beads, one for each
  form modulo $p$, that turn together.
- **Controls.** $p$ among 2, 3, 5, 7, 11. Drag a lattice point. Toggle "Unrelated forms" to replace $u+pv$ by $v$, whose image is everything.
- **Motion.** The left lattice shears into its image. The empty sites fade to small red dots.
- **Colors.** `teal` common quotient, `gold` lattice, `red` sites that cannot occur, `muted` background.
- **Checks.** The density of the image is exactly $1/p$. The live number is $\log p$.
- **Caption claim.** Two evaluations that agree modulo $p$ carry less joint information than two unrelated ones, by exactly $\log p$.

### 13. `bsd-zero-line-explorer` (chapter 08)

- **Purpose.** Show why a bounded prime sum leaves no room for a zero off the line.
- **Math.** From the explicit formula, with the sum over nontrivial zeros $\rho\ne1$,
  $$-\sum_{p^j\le e^x}\frac{A(p^j)\log p}{p^j}(x-j\log p)=\frac{\ran}2x^2+\Bigl(\log\frac{2\pi}{\sqrt N}+\gamma\Bigr)x+\sum_{\rho}\frac{e^{(\rho-1)x}}{(\rho-1)^2}+O_E(1).$$
  A hypothetical quadruple $\beta\pm i\tau,\ 2-\beta\pm i\tau$ adds $2\Re\bigl[e^{(\beta-1+i\tau)x}/(\beta-1+i\tau)^2\bigr]$ and its mirror term.
- **Scene.** Left: the strip $0<\Re s<2$ with true zeros in teal on the violet line. A ghost zero in red can be pulled off it, and three partners follow by symmetry. Right: the remainder after
  the quadratic and linear terms, inside a band that stands for the proved bound.
- **Controls.** Drag the ghost zero. Slider for $x$ up to $\log10^5$, computed, then an extension drawn from the formula. Choice of curve. Button "Return to the line".
- **Motion.** As soon as $\beta\ne1$, the red wave swells like $e^{\abs{\beta-1}x}$ and breaks out of the band. On release the zero springs back and the wave settles.
- **Colors.** `teal` true zeros, `violet` line, `blue` true remainder, `red` ghost zero and its wave.
- **Data.** Zeros with height up to 30, computed offline with PARI and embedded. Do not type them from memory.
- **Caption claim.** A zero away from the line would make the remainder grow exponentially, and the height inequality keeps it bounded.

### 14. `bsd-sha-two-bounds` (chapter 09)

- **Purpose.** Show the contradiction between a close pair and a gap for every pair.
- **Math.** Upper bound $\min_{e\ne0}\abs{\delta_e}\le P^{-4}$. Lower bound $\delta_e\ge c/P$ for all $e\ne0$. They meet at $P=c^{-1/3}$ and are incompatible beyond it. The constant $c$ is not explicit in the paper.
- **Scene.** Left: a glowing cube whose eight vertices are the multiples $0,\xi,\dots,7\xi$. An edge appears between two vertices with equal labels in every selected column. With one column
  many edges appear, and with all three columns none. Right: two curves on logarithmic axes, $c/P$ and $P^{-4}$, with the overlap shaded teal before the crossing and the gap shaded red after it.
- **Controls.** Tap columns (places) on the left. Slider for $P$, and a second slider for the illustrative $c$.
- **Motion.** $P$ moves right, the allowed corridor pinches shut at the crossing, and the cube dims.
- **Colors.** `teal` classes and allowed corridor, `gold` forced gap $c/P$, `blue` packing bound $P^{-4}$, `red` contradiction.
- **Label.** "Schematic" in the caption, because $c$ is illustrative.
- **Caption claim.** Packing makes one pair of multiples nearly equal, the large period keeps every pair apart, and for a class of large order both cannot hold.

### 15. `bsd-height-versus-count` (chapter 10)

- **Purpose.** Show how $m$ independent points force $\ran\ge m$.
- **Math.** $2m\le\mathcal W\le m+\mathcal Q$, so $\mathcal Q\ge m$. The mean of $\mathcal Q$ is $T_L=-\frac2{L^2}\sum_{p^j<e^L}(L-j\log p)\frac{A(p^j)\log p}{p^j}\to\ran$. The first correction is $\dfrac2L\Bigl(\log\dfrac{2\pi}{\sqrt N}+\gamma\Bigr)$.
- **Scene.** Left: a table of glass blocks. Rows are short intervals and columns are directions. Row totals stack to $2m$ in gold. Column totals stack to $m$ in gold plus $\mathcal Q$ in blue. Right: $T_L$ computed
  from true counts, raw and with the first correction removed, approaching the rank.
- **Controls.** $m$ from 1 to 3, which selects the curve. Slider for $L$ up to $\log10^5$. Toggle "Remove first correction".
- **Motion.** The gold stack of height $2m$ slides beside the column stack. The part of $\mathcal Q$ that is needed fills in blue. Then the same height becomes a line across the right panel.
- **Colors.** `gold` height contributions, `blue` $\mathcal Q$ and $T_L$, `violet` limit $\ran$.
- **Checks.** For conductor 389 at $L=\log10^4$ the main terms give $2-1.134/L\approx1.88$, up to $O(1/L^2)$. Computed on 2026-12-22 at
  $L=\log10^4$: raw $T_L$ is 0.232, 1.103, 1.859, and 2.582 for conductors 11, 37, 389, and 5077. After removing the first correction it is
  $-0.032$, 0.970, 1.982, and 2.984. The left panel is schematic and the right panel is computed.
- **Caption claim.** Counting the same height by rows and by columns forces the prime sum to be at least the number of independent points.

### 16. `bsd-gram-directions` (chapter 10)

- **Purpose.** Show how a zero of order $r$ becomes $r$ independent directions.
- **Math.** Rank at most $4r$, and $\EE\sum_{i=1}^{4r}(\lambda_i-\tfrac14)^2=O(1/n)$ for the top eigenvalues of a Gram matrix divided by $n$. Model: $n$ independent rows, each made of $r$ independent uniform unit vectors in
  $\RR^4$. The covariance is $I/4$. Contrast: $\xi_i\xi_j$ with random signs has mean the identity and rank one.
- **Scene.** Left: a cloud of rows as short needles, flattened when a direction is missing. Right: $4r$ vertical bars for the eigenvalues, which settle at the height $1/4$.
- **Controls.** $r$ from 1 to 3. $n$ from $4r$ to 2,000. Toggle "Random signs", which gives one tall bar and no others.
- **Motion.** New rows arrive and the bars calm down like a settling liquid. Then the $4r$ bars group into four sets of $r$, and one set turns gold.
- **Colors.** `blue` rows and eigenvalues, `violet` level $1/4$, `gold` the $r$ chosen directions, `red` missing direction.
- **Label.** The rows are a model with the same covariance, not data from the proof.
- **Caption claim.** A second-moment estimate rules out a missing direction, so a zero of order $r$ yields $r$ orthonormal directions.

### 17. `bsd-proof-map` (chapter 10)

- **Purpose.** Show what depends on what, including what does not.
- **Nodes.** Tensor geometry. Adelic comparison. RH for Dedekind zeta functions. Elliptic RH. Packing and interpolation. $\Sha$ finite. $\ralg\le\ran$. $\ran\le\ralg$. $\ralg=\ran$. Selmer corank equals $\ran$.
- **Edges.** Tensor geometry, adelic comparison, and Dedekind RH to elliptic RH. Dedekind RH and packing to $\Sha$ finite. Elliptic RH and packing to each of the two inequalities. The two inequalities to
  the equality. The equality and $\Sha$ finite to the Selmer statement. **No edge from $\Sha$ finite to either inequality.**
- **Scene.** A river map, left to right, in four columns. Nodes are small emblems: a triangle of wires, a line of zeros, a pair of near flags, a lock, a lattice, and an equals sign. Edges are smooth ribbons.
- **Controls.** Tap a node to light its ancestors and jump to its chapter. Button "Is finiteness of Sha used?" lights the empty space between the two routes.
- **Motion.** Light runs along the ribbons from the toolkit to $\ralg=\ran$.
- **Colors.** `teal` tools and $\Sha$, `blue` analytic results, `gold` results on points, `violet` the equality, `muted` inactive ribbons.
- **Data.** Section 9 of the digest. Follow the layout code of `problems/riemann/viz/tg-route-map.js`.
- **Caption claim.** The rank equality and the finiteness of $\Sha$ share tools, but neither inequality for the rank uses finiteness.

---

## Part IV

### 18. `bsd-tensor-amplifier` (chapter 11)

- **Purpose.** Show how a small rank drop becomes a contradiction with a lower bound.
- **Math.** Rank fractions multiply. The right shift keeps at least $1-kt^{-10}$. The wrong shifts sum to at most $\ell^t(1-\delta)^k$ after $k$ tensor factors. With $k\sim t^2$ the sum tends to 0. Toy case modulo 5 with $\delta=1/2$: the sum
  is $4\cdot2^{-k}$.
- **Scene.** Five glass columns on a circle modulo 5, for the shifts $y,\dots,y+4$. The column of the correct shift stands at full height. Each new tensor factor halves the other four. An inset plots
  $\log\bigl(\ell^t(1-\delta)^{t^2}\bigr)$ against $t$, which rises at first when $\delta$ is small and then falls.
- **Controls.** $k$ from 1 to 12. Correct shift from 0 to 4. In the inset, $\ell$ and $\delta$.
- **Motion.** Copies of the panel stack behind one another and collapse into the product. The four wrong columns sink together.
- **Colors.** `teal` correct shift, `red` wrong shifts, `muted` factors.
- **Checks.** $k=1$ gives the sum 2. $k=5$ gives $1/32$ each and the sum $1/8$, as in Figure 1.3 of the paper.
- **Caption claim.** Tensor powers leave the right guess almost untouched and make all wrong guesses together negligible.

### 19. `bsd-check-matrix` (chapter 12)

- **Purpose.** Show exactly which statements have a trusted Lean statement, and which do not.
- **Rows.** The six rows of digest section 10. Below a gap, four more rows: elliptic RH and Selmer corank, marked "in Lean scope, no row". Symmetric powers and Tate beyond dimension two, marked "paper only".
- **Scene.** A calm grid of rounded tiles on the left edge of each row's name in `tex`. Eight small tiles per challenge row. A row opens to show its declaration and its file with lines.
- **Controls.** Tap a row. Toggle "Scope" and "Checks".
- **Motion.** Tiles turn over row by row in a wave of 600 ms.
- **Colors.** `teal` filled for a passed check, `teal` outline for in scope without a row, `muted` hatched for paper only.
- **Data rule.** The record on file gives the total of 48 passed checks across 6 challenges, without names or a count per challenge. The tiles are filled but unnamed, and a note on the figure says that the 6 by 8 layout is ours.
  If a record with single checks is added, redraw the grid to match it. Never invent a check name.
- **Caption claim.** Six statements in five files can be compared by machine with the Lean proofs, and the remaining results rest on the scope note or on the papers.

### 20. `bsd-scope-map` (chapter 12)

- **Purpose.** End the page with a map of what is proved and what is open.
- **Columns.** Rank equality. $\Sha$ finite. Leading coefficient.
- **Rows and cells.**

| Setting | Rank equality | $\Sha$ finite | Leading coefficient |
| --- | --- | --- | --- |
| $E/\QQ$, rank 0 or 1 | Proved, 1986-1990 | Proved, 1990 | Proved, October 2026 |
| $E/\QQ$, rank 2 or more | Proved, December 2026 | Proved, December 2026 | **Open** |
| $A$ over a number field | Open in general | Proved, December 2026 | Open in general |
| $A$ over a global function field | Proved, December 2026 | Proved, December 2026 | Proved, December 2026 |

- **Scene.** Twelve large rounded tiles seen slightly from above, like a relief map. Proved tiles are raised and lit. Open tiles are sunken and hatched. The tile for rank two or more and leading coefficient is the hero.
- **Controls.** A time slider with the stops 1977, 1990, October 2026, and December 2026. Tap a tile for the theorem, the source, and the page.
- **Motion.** Tiles rise as time passes. At the last stop the camera eases toward the one open tile over $\QQ$.
- **Colors.** `teal` proved, `red` open, `violet` outline around the official prize problem, which is the rank column over $\QQ$.
- **Notes.** "Open in general" allows special cases, such as base change of $E/\QQ$ to multiquadratic fields. In 1977 the first tile is partly lit, for complex multiplication and $L(E,1)\ne0$ only. "Rank 0 or 1" in
  1990 means analytic rank. The October 2026 theorem assumes Selmer corank 0 or 1, which the December theorems make equivalent to rank 0 or 1.
- **Caption claim.** Over the rationals the official problem is settled in the December manuscripts, while the leading coefficient in rank two or more remains open.

---

## Acceptance check for every module

1. The caption claim is visible in the default state, at 400 px and at 1,280 px, in both themes.
2. Every number in "Checks" is reproduced by a separate script.
3. Colors match `NOTATION.md`, and no meaning depends on color alone.
4. No title or sentence appears inside the drawing.
5. The median frame time while dragging is below 4 ms on a laptop.
6. Keyboard focus reaches every control, and reduced motion shows the final state.
