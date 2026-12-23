# Figure brief

Twenty interactive figures for the Navier-Stokes page. Each entry is a specification for one module and can be built without reading the papers. Formulas marked **exact** are solutions or theorems. Formulas marked **toy** are ours, chosen to show a mechanism, and the caption must say so.

## Visual direction

**One idea per scene.** Every figure has one hero object, drawn largest and brightest, and at most two supporting objects. If a control changes something that the reader cannot see move, remove the control.

**Depth without clutter.** Fluid scenes use three layers: a dim `stage` with a hairline `grid`, a translucent field at alpha 0.15 to 0.35, and crisp tracers or curves on top. Tracers are short tapered streaks of 12 to 20 past positions whose alpha fades to zero, not arrows on a lattice. Use arrows only when direction at a point is the message.

**Color is meaning.** `gold` is the exact flow or profile, `blue` the smooth background or viscosity, `teal` vorticity and waves, `red` residual, force, and blow-up, `violet` scaling and critical lines, `muted` geometry. A second cue always backs the color: solid, thin, striped, dashed, dotted, hairline, in that order.

**Motion explains.** State changes ease in and out over 400 to 700 ms. Time that runs toward a singularity uses the logarithmic clock $s=-\log\tau$, so that each second of animation shows the same factor of zoom. Never fade a divergent quantity out. Let it cross the top of the frame and mark the crossing with a red caret.

**Text stays outside.** Inside the drawing there are only KaTeX symbols, axis names, tick numbers, and labels of at most three words. No title, no sentence. Numbers that change go in the readout panel, with fixed width so that they do not jitter. The caption holds the one claim.

**Shared grammar.** 3D scenes use one camera: azimuth 35 degrees, elevation 20 degrees, slow drag to orbit, double-click to reset. Tubes are drawn as sorted ribbons with a light edge and a dark core. The vortex axis is always vertical.

**Accessibility and cost.** With `reduced` set, each figure opens in the static state given under "Still". On a phone, controls stack below the stage and the secondary panel goes under the first or is dropped as stated. Per-frame work stays under 4 ms at 1x. Anything longer than 2 ms at setup runs as a job, with the first still drawn at once.

## Index

| # | Slug | Chapter | Status of the mathematics |
|---|---|---|---|
| 1 | `ns-leray-projection` | 1 | exact |
| 2 | `ns-vortex-stretching` | 2 | exact |
| 3 | `ns-bkm-clock` | 2 | exact integrals, two marked rates |
| 4 | `ns-energy-enstrophy` | 3 | exact budget, toy transfer |
| 5 | `ns-clay-grid` | 4 | exact logic |
| 6 | `ns-scaling-phase` | 5 | exact |
| 7 | `ns-self-similar-zoom` | 6 | exact scaling, toy profile |
| 8 | `ns-discrete-self-similar` | 6 | exact symmetry, toy profile |
| 9 | `ns-packet-amplifier` | 7 | exact ODE |
| 10 | `ns-parent-child` | 7 | toy |
| 11 | `ns-naive-force` | 8 | exact for the chosen flow |
| 12 | `ns-collapsing-core` | 8 | exact exponents |
| 13 | `ns-stress-cone` | 9 | exact algebra, toy vectors |
| 14 | `ns-pulse-life` | 9 | toy |
| 15 | `ns-residual-ladder` | 9 | exact exponents, toy constants |
| 16 | `ns-monodromy-spectrum` | 10 | exact radii, toy eigenvalues |
| 17 | `ns-harmonic-cells` | 11 | exact coordinates, toy field |
| 18 | `ns-interval-enclosure` | 11 | exact, on a model inequality |
| 19 | `ns-three-routes` | 12 | exact exponents |
| 20 | `ns-lean-spine` | 12 | exact names |

## 1. `ns-leray-projection`

- **Purpose:** Show what pressure does. It removes the part of a field that would compress the fluid.
- **Scene:** The torus $[0,1]^2$. A field $a(x)=\sum_{k}\hat a(k)e^{2\pi ik\cdot x}$ with eight fixed modes, $1\le|k|\le3$. Its split is $\hat a=\hat a_\perp+\hat a_\parallel$ with $\hat a_\parallel=k(k\cdot\hat a)/|k|^2$. The drawn field is $a_\sigma=a_\perp+(1-\sigma)a_\parallel$. Layer 1 is the divergence $\Div a_\sigma$ as a soft field, `red` for sources and `blue` for sinks. Layer 2 is 400 gold tracers. An inset at the right shows the chosen mode in frequency space: $k$ in `violet`, $\hat a$ in `gold`, and its two components.
- **Controls:** Slider $\sigma\in[0,1]$, "projection". Buttons for the mode in the inset. A draggable end point for $\hat a$ of that mode.
- **Motion:** Tracers always flow. As $\sigma$ rises, tracers stop piling up in the blue wells and the colored field drains to nothing. The inset arrow swings to a right angle with $k$.
- **Reader takeaway:** Projection keeps the part of each wave that is perpendicular to its wave vector.
- **Data:** None. Fields come from a 96 by 96 table rebuilt when a mode changes.
- **Still:** $\sigma=0.5$ with full streaks. **Phone:** the inset stays at the right of a smaller stage.

## 2. `ns-vortex-stretching`

- **Purpose:** Show the one mechanism that 3D has and 2D lacks.
- **Scene:** A vertical vortex tube in the strain $(-\tfrac a2x,-\tfrac a2y,az)$, an exact solution (the Burgers vortex family): $\omega_z(r,t)=\frac{\Gamma}{\pi\delta^2}e^{-r^2/\delta^2}$ with $\frac{d}{dt}\delta^2=4\nu-a\delta^2$. The left stage is the 3D tube of radius $\delta$ with twelve helical teal filaments and a pale blue material slab that is pulled along $z$. The right panel plots peak vorticity $\Gamma/(\pi\delta^2)$ on a log axis, with the inviscid law $e^{at}$ dashed red and the steady value $a\Gamma/(4\pi\nu)$ dotted violet.
- **Controls:** Slider strain $a\in[0,3]$. Slider $\nu\in[0,0.2]$. Toggle "2D" which sets $a=0$ and flattens the scene to a disk. Player for $t\in[0,3]$, with $\delta(0)=1$ and $\Gamma=\pi$.
- **Motion:** The tube thins and lengthens, and the filaments turn faster as $\Gamma/\delta^2$ grows. With $\nu>0$ the tube settles at $\delta^2=4\nu/a$. In 2D it only spreads.
- **Reader takeaway:** Stretching makes a vortex thinner and faster, and in 2D there is nothing to stretch along.
- **Data:** Closed form.
- **Still:** $t=1.5$, $a=1$, $\nu=0.03$, with the initial tube as an outline. **Phone:** the plot stays at the right of a narrower stage.

## 3. `ns-bkm-clock`

- **Purpose:** Make the Beale-Kato-Majda criterion a quantity that the reader watches fill up.
- **Scene:** Top, the curve $\norm{\omega}_{L^\infty}=\tau^{-\gamma}$ on $0\le t<1$, with the area up to $t$ filled in teal. Bottom, a round dial whose hand shows $I(t)=\int_0^t(1-t')^{-\gamma}dt'$. For $\gamma\ne1$, $I=\frac{1-\tau^{1-\gamma}}{1-\gamma}$, and for $\gamma=1$, $I=-\log\tau$. When $\gamma<1$ the dial has a gold stop at $1/(1-\gamma)$. When $\gamma\ge1$ there is no stop, and the hand laps while a red counter shows full turns.
- **Controls:** Slider $\gamma\in[0.5,1.3]$ with snap marks at $1$ and $1.01$. Player on the logarithmic clock, $s=-\log\tau\in[0,12]$.
- **Motion:** The hand slows and stops for $\gamma<1$, turns at a steady speed for $\gamma=1$, and speeds up for $\gamma>1$.
- **Reader takeaway:** A smooth solution can end only if this clock runs forever before the last moment.
- **Data:** Closed form. The mark at 1 is the Type I rate of route two. The mark above 1 is $1+h$, our reading of route one from $|u_\theta|\asymp\tau^{-1/2-h}$ over $\lr\asymp\tau^{1/2}$. The true $h$ is below $1/100$.
- **Still:** $\gamma=1$, $s=6$. **Phone:** the dial sits right of a shorter curve.

## 4. `ns-energy-enstrophy`

- **Purpose:** Show that energy can stay fixed while enstrophy grows, and why 2D forbids this.
- **Scene:** Bars over frequency shells $k=2^{n}$, $n=0,\dots,7$. Each blue bar is the energy $e_n$. A teal bar behind it is $k^2e_n$, on its own log scale. Two horizontal gauges above show $\sum e_n$ and $\sum k^2e_n$. All energy starts in shell $n=2$.
- **Controls:** Toggle 3D or 2D. Button "step". Slider $\nu\in[0,10^{-2}]$, which removes $2\nu k^2e_n$ per unit time. Player.
- **Motion:** In 3D mode, a step moves a quarter of the energy of each shell one shell up, as a stream of dots. The energy gauge holds and the enstrophy gauge climbs. In 2D mode both sums are kept, so when energy leaves shell $k$ for $k/2$ and $2k$, the shares are exactly $\tfrac45$ down and $\tfrac15$ up. The dots split in that ratio.
- **Reader takeaway:** Energy limits how much motion there is, and says nothing about how fine it is.
- **Data:** Toy transfer. The 2D shares follow from $a+b=1$ and $\tfrac14a+4b=1$. With $\nu=0$ both conservation laws hold to rounding, and the readout shows it.
- **Still:** 3D after four steps, start state as outline. **Phone:** the same eight shells, slimmer.

## 5. `ns-clay-grid`

- **Purpose:** Fix the difference between forced and unforced breakdown.
- **Scene:** A two by two board. Columns are $\RR^3$ and $\TT^3$. The rows are "smooth for all data, $f\equiv0$" with (A) and (B), and "breaks for some data and force" with (C) and (D). Each tile holds a small glyph: a decaying swirl for A and B, a collapsing swirl for C and D. A hollow red arrow marks an allowed force in C and D. Links between tiles are drawn as curved connectors.
- **Controls:** Three buttons: "force breaks it", "no force breaks it", and "all smooth". A second toggle, "claimed" or "Lean checked".
- **Motion:** "Force breaks it" lights C and D in gold and leaves A and B neutral with a muted question mark. "No force breaks it" lights C and D and also crosses out A and B, with the crossing drawn along the connector $f\equiv0$. "All smooth" lights A and B only. In "Lean checked" mode a filled badge means an unconditional Lean theorem and a hollow badge means a Lean implication with an unmet hypothesis.
- **Reader takeaway:** A forced breakdown proves C and D but leaves A and B untouched, while an unforced one settles all four.
- **Data:** Logic of the Clay statement. Badges: filled for the forced button, hollow for the unforced button.
- **Still:** The unforced state. **Phone:** the same board with shorter labels.

## 6. `ns-scaling-phase`

- **Purpose:** Place Navier-Stokes on the map where energy control stops being enough.
- **Scene:** The plane with dimension $d\in[1.5,4.5]$ across and dissipation exponent $a\in[0.5,1.75]$ up, for the term $\nu(-\Delta)^{a}u$. The scaling $u_\mu=\mu^{2a-1}u(\mu x,\mu^{2a}t)$ multiplies energy by $\mu^{4a-2-d}$. The dotted violet line is $a=(d+2)/4$. Above it is a calm blue wash (energy controls small scales) and below it a red wash whose alpha grows with the distance. A gold point is draggable. A side inset shows a unit vortex and its rescaled copy, with areas proportional to their energies.
- **Controls:** Drag the point. Snap buttons: $(2,1)$, $(3,1)$, $(3,\tfrac54)$, $(3,\tfrac{501}{500})$. Slider $\mu\in[1,16]$.
- **Motion:** As $\mu$ rises, the copy shrinks. Its energy disk shrinks below the line, stays the same on it, and grows above it.
- **Reader takeaway:** In 3D a smaller, faster copy of a flow costs less energy, so the energy bound cannot forbid it.
- **Data:** Closed form. Draw integer dimensions as hairlines because only those have a PDE behind them.
- **Still:** $(3,1)$, $\mu=4$, energy ratio $1/4$. **Phone:** the inset stays at the right.

## 7. `ns-self-similar-zoom`

- **Purpose:** Show that a self-similar blow-up is one still picture seen through a moving lens.
- **Scene:** Two stages. Left, physical space, a fixed window $|x|\le1$, with the speed of $u=\tau^{-1/2}W(x/\sqrt\tau)$. Right, the frame $y=x/\sqrt\tau$, window $|y|\le6$. Toy profile in the plane: $W(y)=\frac{y^\perp}{1+|y|^2}$, which obeys the decay $|W|\le C(1+|y|)^{-1}$. A violet square of side $\sqrt\tau$ on the left maps to the full right stage by two violet rays.
- **Controls:** Player for $s\in[0,8]$. Toggle "exponents", which overlays a small table of slopes for $\norm{u}_{L^\infty}\sim\tau^{-1/2}$, $\norm{\nabla u}_{L^2}\sim\tau^{-1/4}$, and local energy $\sim\tau^{1/2}$ in 3D.
- **Motion:** The left bright spot shrinks and brightens. The right picture does not change at all.
- **Reader takeaway:** The singularity is a fixed shape in the right frame.
- **Data:** Toy profile. It is not a solution, and the page says that no exact nonzero one exists in the classes ruled out in 1996 and 1998.
- **Still:** $s=2$, with ghost squares at $s=0$ and $s=4$. **Phone:** the two stages stay side by side, smaller.

## 8. `ns-discrete-self-similar`

- **Purpose:** Show the escape from the 1996 and 1998 theorems: a shape that beats like a heart while it shrinks.
- **Scene:** A top view along the $y_3$ axis. A ring with 19 lobes, $\Omega(y,s)=\rho^2e^{-\rho^2}\,[1+\eps\cos(19\varphi-2\pi s/\Per)]$, $\rho=|y|$. The left stage is physical space with rings from past periods left as faint outlines, which form a nested spiral. The right stage is the self-similar frame. A violet clock ring around the right stage marks $s$ modulo $\Per$.
- **Controls:** Player in $s$. Slider $\Per\in[0.2,1]$ with a mark at $0.36$. Toggle "continuous", which sets $\eps=0$. Button "advance half a period".
- **Motion:** On the right the lobes turn and return after one period. Half a period turns the pattern by exactly $\pi/19$. On the left each full period repeats the picture at length scale $e^{-\Per/2}$, about $0.84$ at $\Per=0.36$.
- **Reader takeaway:** The flow repeats itself exactly, but only at a discrete list of scales.
- **Data:** The symmetry numbers 19, $\pi/19$, and $0.36$ are from the paper. The lobe shape is a toy, and the paper's field is three-dimensional.
- **Still:** $s=0$ in gold over $s=\Per/2$ in teal. **Phone:** the right stage only, with a toggle.

## 9. `ns-packet-amplifier`

- **Purpose:** Show how a parent flow amplifies a small wave carried inside it.
- **Scene:** A cube of fluid at the origin with a wave packet drawn as stacked teal sheets perpendicular to $m$, with arrows $v$ inside the sheets. The parent gradient is $M=\mathrm{diag}(-1,-b,1+b)$. The exact equations are $\dot m=-M^{T}m$ and $\dot v=-Mv+\frac{2m(m\cdot Mv)}{|m|^2}$, with $m(0)=e_1$ and $v(0)=e_2$. Then $|m|=e^{t}$, $|v|=e^{bt}$, and $|m||v|=e^{(1+b)t}$. A log plot at the right shows the three curves.
- **Controls:** Slider $b\in[-1,1]$, with a snap at $-1$ labeled "2D". Player $t\in[0,3]$. Slider frequency $k\in\{10,10^2,10^3\}$ for the readout: velocity $|v|/k$ beside gradient $|v||m|$.
- **Motion:** The sheets crowd together as $|m|$ grows. For $b>0$ the arrows grow too. At $b=-1$ the crowding and the shrinking arrows cancel.
- **Reader takeaway:** A wave can be tiny as a velocity and huge as a gradient.
- **Data:** Closed form for this $M$. If a general $M$ is offered later, use RK4 with step $0.01$.
- **Still:** $b=1$, $t=1$. **Phone:** plot below.

## 10. `ns-parent-child`

- **Purpose:** Show how infinitely many generations fit into finite time and smooth initial data.
- **Scene:** Nested boxes in the manner of a zoom ladder: box $j$ sits at the center of box $j-1$ and is filled with stripes at the angle of generation $j$. Below is a time line with marks $t_j=1-2^{-j}$. At the right, two bar rows on log axes. The top row is the gradient $2^{j}$ at time $t_j$. The bottom row is the initial cost $c_j(m)=k_j^{m}e^{-\sqrt{k_j}}$ with $k_j=4^{j}$.
- **Controls:** Step buttons for $j=0,\dots,7$. Slider $m\in\{0,\dots,6\}$, the number of derivatives.
- **Motion:** Each step zooms into the center box, and the child stripes grow from invisible to full contrast. Raising $m$ lifts the bottom row, whose peak moves right and always falls again.
- **Reader takeaway:** The children start small in every norm and still each one ends steeper than its parent.
- **Data:** Toy laws throughout. The paper's scales are more extreme, so the caption calls the bars a cartoon.
- **Still:** $j=3$, $m=2$. **Phone:** the boxes above, one bar row at a time.

## 11. `ns-naive-force`

- **Purpose:** Show that any flow is a forced solution, and that the hard part is a smooth force.
- **Scene:** The swirl $u_\theta=\tau^{-1/2-h}E_{\mathrm{prof}}(\xi)$ with $\xi=r/\sqrt\tau$ and $E_{\mathrm{prof}}=\xi e^{-\xi^2}$. Its azimuthal residual is exactly $\tau^{-3/2-h}\,\xi e^{-\xi^2}\,(9+h-5\xi^2)$. The left stage shows the swirl from above with gold tracers and, around it, red arrows for the residual. The right panel plots peak speed and peak residual against $s=-\log\tau$ on log axes.
- **Controls:** Player $s\in[0,8]$. Slider $h\in[0,0.2]$. Toggle "force" to show or hide the arrows.
- **Motion:** The swirl tightens. The red arrows must grow by a further factor $1/\tau$, and their curve leaves the frame.
- **Reader takeaway:** Choosing the flow first is easy, and the price is a force that usually blows up too.
- **Data:** Closed form. The residual is $\partial_tu_\theta-(\partial_r^2+\tfrac1r\partial_r-\tfrac1{r^2})u_\theta$. The radial part is balanced by a pressure and needs no force.
- **Still:** $s=2$, $h=0.01$. **Phone:** plot below.

## 12. `ns-collapsing-core`

- **Purpose:** Let the reader check the energy ledger of the route one vortex.
- **Scene:** A cylinder with radius $\tau^{1/2}$ and height $\tau^{1/2-h}$. Gold streamlines spiral inward and leave along the axis, up and down. A faint blue sleeve outside is the heat exterior, and a teal striped shell between is the annulus. The right panel is a ledger of five lines in log-log form with slopes: speed $-\tfrac12-h$, volume $\tfrac32-h$, core energy $\tfrac12-3h$, dissipation rate $-\tfrac12-3h$, and swirl Reynolds number $-h$.
- **Controls:** Player $s\in[0,10]$. Slider $h$ with two ranges chosen by a toggle: "paper" $(0,0.01)$ and "exaggerated" $(0,0.25)$, with a violet mark at $1/6$.
- **Motion:** The core shrinks and becomes slender in units of its radius, since $\lz/\lr=\tau^{-h}$. For $h>1/6$ the energy line tips upward, and the area under the dissipation curve no longer converges. Both lines turn red at the same moment.
- **Reader takeaway:** The speed goes to infinity while the energy inside the core goes to zero.
- **Data:** Exponents from the paper. The threshold $1/6$ is where $\tfrac12-3h=0$.
- **Still:** $s=3$, with the outline at $s=0$. **Phone:** ledger below with three lines.

## 13. `ns-stress-cone`

- **Purpose:** Explain why the leftover stress must point the right way before waves can cancel it.
- **Scene:** The plane with axes $T_{r\theta}$ and $T_{rz}$. Two teal rays $v_1,v_2$ from the origin bound a translucent wedge. A red draggable point is the needed stress $T$. The gold parallelogram shows $T=c_1v_1+c_2v_2$. Beside it are two small rings of waves whose thickness is proportional to $\sqrt{c_1}$ and $\sqrt{c_2}$.
- **Controls:** Drag $T$. Drag the angle of each ray, kept between 10 and 170 degrees apart. Button "loop", which moves $T$ along a closed curve in the wedge, as when the radius crosses the annulus.
- **Motion:** Inside the wedge both rings glow. As $T$ crosses an edge, one ring thins to nothing, then turns into a dashed red outline because its weight would be negative.
- **Reader takeaway:** A wave family can only add a positive amount of its own stress.
- **Data:** Two by two linear solve. The rays are toy vectors. The wedge is the admissible cone of Section 4 of the paper.
- **Still:** $T$ inside, both weights positive. **Phone:** rings below.

## 14. `ns-pulse-life`

- **Purpose:** Follow one pulse from an exponentially small seed to its work and its death.
- **Scene:** Top, a shear flow in `blue` with a teal wave whose crests tilt with time. Middle, the log amplitude $A(\zeta)=-N+g\zeta-\tfrac{\nu}{3}\zeta^3$ for pulse age $\zeta$. Bottom, the averaged product $\langle w_rw_\theta\rangle\propto e^{2A}$ as a filled bump, with overlapping bumps of the neighboring pulses adding to a nearly flat gold line.
- **Controls:** Slider $g\in[1,4]$. Slider $\nu\in[0.05,0.5]$. Slider "pulses" from 1 to 12. Player.
- **Motion:** Crests tilt and crowd. The amplitude rises, peaks at $\zeta=\sqrt{g/\nu}$, and falls. When more pulses are added the sum fills in.
- **Reader takeaway:** Each pulse is brief, but a relay of them supplies a steady stress.
- **Data:** Toy amplitude law, with $N=\tfrac23g\sqrt{g/\nu}$ so that every peak has $A=0$. The three phases (seed, shear growth, viscous decay) are from the paper.
- **Still:** One pulse at its peak and the full sum. **Phone:** the top panel is dropped.

## 15. `ns-residual-ladder`

- **Purpose:** Show how repeated correction turns a bad force into a smooth one.
- **Scene:** A log-log plot. The horizontal axis is $\log_{10}(1/q)$ from 0 to a chosen maximum. Line $j$ is the bound $q^{h\sigma_j-K_m}$ with $\sigma_j=\tfrac15+\tfrac j{10}$. The current line is thick red and earlier ones fade. A dotted violet level marks slope zero. A ladder at the right has a rung for each $\sigma_j$, and four small icons on each rung for the four operations of the cycle: wave amplitudes, signed increments, auxiliary time, radial moments.
- **Controls:** Button "correct once" and "correct ten times". Slider $m\in\{0,1,2,3\}$ for the number of derivatives, which raises the toy loss $K_m=1+m$. Slider $h$ in $[0.05,0.5]$, labeled "exaggerated".
- **Motion:** Each click rotates the line downward by a fixed angle. After $j>10(K_m/h)-2$ clicks it slopes down and turns from red to gold.
- **Reader takeaway:** Every derivative loses a fixed power, and enough rounds win back any power.
- **Data:** The exponents are from Proposition 9.6. $K_m$ and the range of $h$ are toys. The condition follows from $h\sigma_j>K_m$.
- **Still:** $m=0$, $h=0.5$, and $j\in\{0,10,20,30\}$. **Phone:** ladder hidden.

## 16. `ns-monodromy-spectrum`

- **Purpose:** Explain "stable up to finitely many directions" without assuming anything about the eigenvalues.
- **Scene:** The complex plane with a muted unit circle. A blue disk of radius $e^{-\Per/4}$ holds the essential spectrum. Twelve draggable dots are toy eigenvalues in conjugate pairs. A violet circle has radius $\Theta$. Dots outside are gold with a ring, and dots inside are muted. At the right, a strip shows the size of each mode over the periods $n=0,\dots,40$, that is $|z|^n$.
- **Controls:** Slider $\Theta$ between $e^{-\Per/4}$ and 1. Slider $\Per\in[0.2,2]$ with a mark at $0.36$, where the disk has radius about $0.914$. Drag dots. Toggle "steer", which removes the modes outside $\Theta$ from the initial data.
- **Motion:** With steering off, a dot outside the unit circle makes its strip run off the top. With steering on, every remaining strip lies under the violet envelope $\Theta^n$. The readout shows the number of steered directions and $\kappa=-\log\Theta/\Per$.
- **Reader takeaway:** Only finitely many directions need steering, whatever their eigenvalues are.
- **Data:** The disk radius, $\Theta$, and $\kappa$ are exact. The dots are toys because the paper does not list its eigenvalues.
- **Still:** $\Theta=0.96$, steering on. **Phone:** strip below.

## 17. `ns-harmonic-cells`

- **Purpose:** Show how a field on all of space becomes a finite list of numbers.
- **Scene:** Left, the quarter plane $(r,|y_3|)$ cut into muted rectangular cells $Q=[r_1,r_2]\times[z_1,z_2]$ that widen with distance. A blue field fills the cells. Center, a ring at the chosen cell with the harmonic $\cos(2\pi(2\iota_2-\iota_1)\theta-19\iota_1\varphi)$ wrapped on it in teal, where $\theta=s/\Per$. Right, a lattice of $\iota=(\iota_1,\iota_2)$ with dot size for amplitude. The compactified radius is $\sigma=\frac{|y|}{|y|+L}$.
- **Controls:** Pick a cell. Pick a lattice dot. Slider "harmonics kept" from 1 to 6. Toggle between the plain and compactified radius. Player for $\theta$.
- **Motion:** The ring turns. Adding harmonics sharpens the field. In compactified view infinity slides in to the edge $\sigma=1$.
- **Reader takeaway:** Cells handle position, harmonics handle angle and time, and what is left is a finite table.
- **Data:** Toy amplitudes $e^{-|\iota_1|-|\iota_2|}$ and a toy envelope $\sigma(1-\sigma)$. The coordinates and the harmonic form are from Appendix B. The actual tables have not been released, so the caption says that the field is not the paper's.
- **Still:** Three harmonics. **Phone:** cells and ring only.

## 18. `ns-interval-enclosure`

- **Purpose:** Show how a finite computation can prove an inequality at every real point.
- **Scene:** The curve $g(x)=x^2-x+0.3$ on $[0,1]$, whose true minimum is $0.05$. The interval is cut into $n$ equal cells $[a,b]$. Over each, interval arithmetic gives the box $[a^2-b+0.3,\;b^2-a+0.3]$. Boxes above zero are gold and closed. Boxes that touch or cross zero are red and dashed. A magnifier shows one box with its lower edge rounded down and its upper edge rounded up.
- **Controls:** Slider $n\in[1,64]$. Toggle "sample points", which shows dots on the curve in place of boxes. Slider for the rounding grid in the magnifier, from 3 to 12 bits.
- **Motion:** Boxes split and tighten. At $n=20$ one still touches zero. At $n=21$ every box is above zero and a gold baseline draws itself across the axis.
- **Reader takeaway:** Dots suggest that the curve is positive, and boxes prove it.
- **Data:** Exact. The lower edge is $g(a)-1/n$. The 128 bits of the paper's checker belong in the caption, not in this model.
- **Still:** $n=12$, mixed boxes. **Phone:** magnifier hidden.

## 19. `ns-three-routes`

- **Purpose:** Compare the three singular flows on one screen.
- **Scene:** Three columns that share one clock. Column 1, Euler: nested striped packets at the origin, no viscosity, no force. Column 2, forced Navier-Stokes: the spiral core with teal pulses in the annulus, and red force arrows that stay finite. Column 3, unforced Navier-Stokes: the 19-lobed ring that repeats as it shrinks. Under each column are three lamps: viscosity, force, and exact repetition.
- **Controls:** One player on the clock $s$. Buttons to isolate a column. Toggle "core slenderness", which overlays $\lz/\lr$: $\tau^{-h}$ for column 2 and constant for column 3.
- **Motion:** All three run toward the same final instant. Each core is held at the same size on screen by the zoom, so that only the shape of the change differs: more generations, a slowly thinning core, or a beating pattern.
- **Reader takeaway:** These are three different equations or settings, and three different ways to become singular.
- **Data:** Reuses the drawings of figures 8, 10, and 12. Each lamp has an on and an off shape. The Euler clock is a toy.
- **Still:** $s=3$ in all columns. **Phone:** one column at a time with tabs.

## 20. `ns-lean-spine`

- **Purpose:** Show what Lean proves in each repository, and what sits outside Lean.
- **Scene:** Two vertical chains, root at the bottom. Left chain: "stress cone", "local field", "smooth force", then `navier_stokes_breakdown_R3` and `navier_stokes_breakdown_periodic`. All links are solid gold down to a base of three axiom chips: `propext`, `Classical.choice`, `Quot.sound`. Right chain: `breakdown_on_space` and `breakdown_on_torus` on top, `extended_certificate_orbit` below them, and `CellSystemCondition` below that. The base of the right chain is a dashed red socket labeled "data", with a hollow plug beside it labeled "checker". The same axiom chips sit under the Lean part.
- **Controls:** Hover or tap a node for its file and statement in the panel. Toggle "remove Lean", which leaves only what lies outside. Buttons: "R3" and "T3" to trace one path.
- **Motion:** Tracing sends a gold pulse from the base to the root. On the left it arrives. On the right it starts above the socket, and the socket blinks once in red.
- **Reader takeaway:** The left chain reaches the axioms, and the right chain is a proved implication that waits for its data.
- **Data:** Names and files from `source-digest.md`. The three upper left labels are chapter ideas and not declarations, so they use a rounded shape and the declarations use a square one. We did not rebuild either package.
- **Still:** All nodes, no pulse. **Phone:** chains as tabs.

## Build order

Build 2, 5, 6, and 8 first because they set the tube, board, phase-plane, and shrinking-ring styles that the others reuse. Then 12, 11, 7, and 9. Figure 19 comes last. Before a figure is accepted, check it in light and dark themes, at 400 and 1440 pixels, with reduced motion on, and with a grayscale filter.
