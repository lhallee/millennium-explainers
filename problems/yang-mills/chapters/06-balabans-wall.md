---
id: balabans-wall
title: Balaban's wall
part: 2
summary: Integrate the lattice one scale at a time, see why gauge fixing and rare large fields make this hard, and record what the papers of 1984 to 1989 proved and what they left for later.
needs: [asymptotic-freedom]
---

::: plain
To control a very fine grid, average it into a slightly coarser one, and repeat. Each step is manageable when the field is calm. But a fine grid has so many squares that somewhere the field is wild, and those places cannot be ignored. In the 1980s Tadeusz Balaban built the machinery for this. He controlled the total weight of the theory and left its observables for later work.
:::

Chapter [[asymptotic-freedom]] says which path to follow. This chapter is about the difficulty of following it. We describe the method, the two obstacles, and then the papers. "Balaban's wall" is our phrase for the place where the published program stopped. It is not a criticism, and it is not a term from the literature.

## One scale at a time {#bw-blocking}

A lattice with spacing $a$ in a box of side $1$ has about $a^{-4}$ sites, and the fluctuations at all lengths between $a$ and $1$ are coupled. Integrating over everything at once is hopeless. The renormalization group integrates over the shortest fluctuations first.

:::: definition {#d-bw-blocking title="Block averaging"}
Let $b \ge 3$ be an odd integer. Divide the lattice into blocks of $b^4$ sites. A block-averaging map $Q$ sends a fine configuration $U$ to a coarse configuration $V = Q(U)$ on the lattice of block centers, where each coarse edge carries an element of $G$ built from the fine edges near it. It is required to respect gauge transformations: transforming $U$
transforms $Q(U)$ by the values at the block centers.
::::

Two things in this definition take work. The average of several unitary matrices is not unitary, so it must be put back into the group. And arrows at different sites cannot be averaged before they are carried to a common site. Balaban devoted a paper to such averages [@balaban-1985a].

:::: proposition {#p-bw-exact title="Block averaging loses nothing about coarse observables"}
Let the fine configurations have the probability law $\mu$, and let $\mu'$ be the law of $V = Q(U)$. For every bounded measurable function $f$ of coarse configurations, $\int f(V)\,\dd\mu'(V) = \int f(Q(U))\,\dd\mu(U)$. Repeating with $Q_1, \ldots, Q_k$ gives the law of $Q_k(\cdots Q_1(U))$.
::::

::: proof
The law of $V$ is by definition $\mu'(B) = \mu(Q^{-1}(B))$. The identity holds when $f$ is the indicator function of a set $B$, then for finite linear combinations, and then for bounded measurable functions by uniform limits. Applying it $k$ times gives the last claim.
:::

The step is exact, and that is both its strength and its cost. The new law can be written as $e^{-S'}$, but the new action $S'$ is no longer a sum over single plaquettes. It contains every gauge-invariant term one can write, at all distances. The method lives or dies by showing that all but one of them stay small.

Counting dimensions explains why that is plausible. Measure lengths in units of the current lattice spacing. A local term with degree $d$, where $F$ counts as degree $2$ and a derivative as degree $1$, has its coefficient multiplied by about $b^{4-d}$ in one step.

- Degree $4$, the action $\norm F^2$ itself: the factor is $1$. Such a term is called marginal, and its slow change is the running coupling.
- Degree $6$ and higher: the factor is at most $b^{-2}$, which is $\tfrac19$ for $b = 3$. These terms are called irrelevant because repeated steps suppress them.

So one number has to be followed with care. After $k$ steps the lattice spacing is $b^ka$, and to go from $a$ to $1$ takes $\log(1/a)/\log b$ steps. By the one-loop law each step with $b = 3$ lowers $1/g^2$ by $2b_0\log 3$, which is $0.1020$ for $\SU(2)$ and $0.1531$ for $\SU(3)$. The coupling grows from step to step but stays small if it started small enough, and [[eq-af-tuning]] says where to start.

:::: figure {#f-ym-blockspin-grid viz="ym-blockspin-grid" height="480"}
Each step integrates out the finest ripples and hands a coarser field to the next step. The drawing is schematic, and its average is a visual stand-in for the operation used in the proofs.

```vizspec
Purpose: show integration one scale at a time.
Scene: a stack of three lattice sheets in perspective with 27 by 27, 9 by 9, and 3 by 3 sites and block factor 3. A soft violet
  frustum joins one 3 by 3 block to the site above it. Edges carry gold frames. The active sheet is bright.
Controls: a play button performs one step. A slider scrubs through the steps. Tap a block to follow its parent and children.
Motion: within a block the small frames swing toward their average, the average is put back into the group, and the coarse edge
  appears one sheet higher. Fast ripples fade on the fine sheet while the broad pattern survives on the coarse one.
Data: unit quaternions with a long-wave part and seeded short-wave noise. The drawn average is the normalized quaternion mean after
  transport to the block center, a stand-in and not Balaban's averaging operation.
Checks: every averaged element has unit norm to 1e-12, and no block mean has norm below 0.3 before normalization.
Reader takeaway: a hard integral over all scales is replaced by many similar steps, each over one scale.
```
::::

## The first obstacle: choosing a gauge {#bw-gauge}

On a finite lattice no gauge fixing was needed, by [[t-wl-exists]]. A renormalization step wants one anyway. To integrate the short fluctuations we expand around a minimum of the action, and along gauge orbits the action is flat. A Gaussian integral with flat directions has no finite covariance. So we pick one representative from each orbit, at least inside each block.

The crudest choice always works.

:::: lemma {#l-bw-tree title="Edges on a tree can be set to the identity"}
Let $T$ be a set of edges without closed loops. For every gauge-invariant function $f$, the average $\expect f$ is unchanged if $U_e$ is replaced by $I$ for all $e \in T$ and the integral runs over the remaining edges only.
::::

::: proof
Remove the edges of $T$ one at a time. A finite forest with an edge has a leaf, a site $x$ that meets exactly one edge $e$ of $T$. For a fixed value of $U_e$, the gauge transformation that acts only at $x$, by $U_e^{-1}$ or $U_e$ according to the orientation, sets $U_e = I$. It changes only edges that meet $x$, and among the edges of $T$ only $e$. It preserves Haar measure on the others and does
not change $f$ or the action. So the integral over the other edges does not depend on $U_e$, and we may put $U_e = I$. The remaining edges of $T$ form a smaller forest, and we repeat.
:::

A block of $3^4$ sites has $81$ sites and $216$ internal edges. A tree that reaches all its sites has $80$ edges, so $136$ edges remain.

The tree is not gentle. It treats edges of the same block very differently, it breaks the symmetry of the grid, and long paths in the tree give poor bounds on the field. For estimates one wants a balanced condition, such as making the sum of the squared sizes of the edge variables as small as possible within each orbit. Balanced conditions have a new problem: they may have several solutions on
one orbit. These extra solutions are called gauge copies.

::: example {title="Copies on a ring"}
This example is ours. Take a ring of $n$ edges with group $\UU(1)$ and the trivial field, all edges equal to $1$. Measure the size of a representative by $\sum_e(1 - \Re U_e)$. The transformations $h_j = e^{2\pi ikj/n}$ with integer $k$ close up around the ring and turn every edge into $e^{-2\pi ik/n}$.

All edges are equal, so a small change of the $h_j$ changes the sum only at second order, and the second-order term is $\cos(2\pi k/n)$ times a sum of squares. Whenever $\abs{2\pi k/n} < \pi/2$ this is a local minimum, up to a common rotation of all $h_j$. For $n = 12$ and $k = 1$ its value is $12(1 - \cos 30^{\circ}) = 1.608$, while the true minimum is $0$. The same trivial field therefore has several
locally best representatives.
:::

For non-abelian fields the same phenomenon occurs for smooth gauges and is well known. The remedy used in proofs is to stay close to a regular background, where the choice is unique. That works only if the field is regular.

:::: figure {#f-ym-gauge-slice viz="ym-gauge-slice" height="440"}
Near the center the slice picks one representative of each orbit, and farther out it can meet the same orbit again. The drawing is schematic, since the real orbits have a very large dimension.

```vizspec
Purpose: show gauge fixing as choosing one point on each orbit, and how the choice can fail to be unique.
Scene: concentric muted circles are the orbits. A bright gold curve leaves the center and crosses them. Crossings are filled teal
  when an orbit is met once and hollow red when it is met more than once. A violet dashed loop marks the region around the center
  where the choice is unique.
Controls: drag two handles to bend the curve. Drag a circle's radius to follow one orbit. A button sends a point around its orbit
  until it returns to the slice.
Motion: as the curve bends back, one filled crossing splits into three hollow ones and the violet region shrinks.
Data: a cubic curve in polar form. Crossings are the roots of radius equal to a constant.
Checks: a transversal curve from the center to the outer circle meets each orbit an odd number of times.
Reader takeaway: a gauge condition is reliable near a calm field and can be ambiguous far from it.
```
::::

## The second obstacle: rare but numerous {#bw-large}

Call a plaquette calm when its holonomy is near $I$, and large when it is not. Where everything is calm, the field is nearly Gaussian and the step can be computed as a convergent expansion. With $\beta$ large, a large plaquette is very unlikely. It is tempting to discard those configurations.

The following calculation shows why that fails. It is our own, in the one-plaquette model of [[d-wl-one-plaquette]], and it is not taken from Balaban's papers.

::::: card {#t-bw-count kind="proposition" title="In the one-plaquette model, large fields are rare at one place and numerous overall"}
:::: statement
Let $p(\beta)$ be the probability that $\theta > \theta_c$ in the $\SU(2)$ one-plaquette model, with a fixed $0 < \theta_c < \pi$. For $\beta \ge 1$
$$
c\,e^{-2\beta} \le p(\beta) \le 20\,\beta^{3/2}\,e^{-\beta(1 - \cos\theta_c)}, \qquad c = \frac2\pi\int_{\theta_c}^{\pi}\sin^2\theta\,\dd\theta .
$$ {#eq-bw-tail}
If $\beta = 2b_0\log(1/a) + O(1)$ as $a \to 0$, then the expected number $6a^{-4}p(\beta)$ among $6a^{-4}$ plaquettes, each following the model, is at least a constant times $a^{-(4 - 4b_0)}$ and tends to infinity.
::::
:::: plain
Turning up $\beta$ makes a wild plaquette less likely. But the tuning law turns $\beta$ up only logarithmically, so the probability falls like a small power of the spacing. The number of plaquettes grows like the fourth power. The fourth power wins.
::::
:::: why
This is energy against entropy. A large field pays in energy and gains in the number of places where it can happen. Any proof must control the wild regions together with their surroundings and cannot simply drop them.
::::
:::: idea
Bound the density by its largest and smallest values. Then insert the tuning law, which converts $e^{-2\beta}$ into $a^{4b_0}$.
::::
:::: proof
Write $p = n/d$ with $n = \int_{\theta_c}^\pi\sin^2\theta\,e^{\beta\cos\theta}\,\dd\theta$ and $d = \int_0^\pi\sin^2\theta\,e^{\beta\cos\theta}\,\dd\theta$.

**Upper bound.** Since $\cos\theta \le \cos\theta_c$ on the tail, $n \le \tfrac\pi2e^{\beta\cos\theta_c}$. For $d$ keep only $\theta \le \beta^{-1/2} \le 1$. There $\cos\theta \ge 1 - \tfrac{\theta^2}2$ gives $e^{\beta\cos\theta} \ge e^{\beta - 1/2}$, and $\sin\theta \ge \tfrac{2\theta}\pi$. So
$$
d \ge e^{\beta - 1/2}\int_0^{\beta^{-1/2}}\frac{4\theta^2}{\pi^2}\,\dd\theta = \frac4{3\pi^2}\,\beta^{-3/2}e^{\beta - 1/2} .
$$
The quotient is at most $\tfrac{3\pi^3}8e^{1/2}\beta^{3/2}e^{-\beta(1 - \cos\theta_c)}$, and $\tfrac{3\pi^3}8e^{1/2} < 19.2$.

**Lower bound.** Since $\cos\theta \ge -1$, $n \ge e^{-\beta}\int_{\theta_c}^\pi\sin^2\theta\,\dd\theta$. Since $\cos\theta \le 1$, $d \le \tfrac\pi2e^\beta$. Divide.

**Counting.** With the tuned $\beta$, $e^{-2\beta}$ is at least a constant times $e^{-4b_0\log(1/a)} = a^{4b_0}$. For $\SU(2)$, $4b_0 = 0.186 < 4$. So $6a^{-4}p(\beta)$ is at least a constant times $a^{-4 + 4b_0}$, which tends to infinity.
::::
:::: example
At $\theta_c = \pi/2$ the probability is $0.2994$ for $\beta = 1$, $0.0302$ for $\beta = 4$, $1.2 \times 10^{-4}$ for $\beta = 10$, and $7.5 \times 10^{-9}$ for $\beta = 20$. That looks safe. Now take $a = 2^{-10}$ in a unit box, so there are $6 \cdot 2^{40} \approx 6.6 \times 10^{12}$ plaquettes. Starting from $\bar\beta = 1$ at length $1$, the tuned value is only $\beta = 1.64$.
::::
:::: used
It motivates the split into small-field and large-field regions in the program described next.
::::
:::::

In four dimensions neighboring plaquettes constrain each other, so [[t-bw-count]] is a picture and not an estimate for the lattice theory. The comparison of a small power with the fourth power is the point.

:::: figure {#f-ym-small-large-field viz="ym-small-large-field" height="500"}
In this one-plaquette model a large field is rare at any one place, but the number of places grows faster, so large fields cannot be ignored.

```vizspec
Purpose: show that a rare event wins when there are enough places for it to happen.
Scene: top, the one-plaquette density as a ridge over theta in [0, pi], blue below the threshold theta_c and red with hatching above
  it. Bottom, a field of plaquettes seen from above, mostly calm blue, with red spikes where the field is large. Beside it, two
  columns on a logarithmic scale compare the number of plaquettes with the inverse of the tail's probability.
Controls: drag theta_c from pi/6 to 5 pi/6. A slider sets beta from 0.5 to 40. A toggle ties the spacing to beta by
  log(1/a) = beta/(2 b0) or holds the number of plaquettes fixed.
Motion: with the number fixed, raising beta empties the red tail and the spikes vanish. With the spacing tied, the count column
  outruns the rarity column and spikes return as the view zooms out.
Data: a model for SU(2). The density is sin^2(theta) e^(beta cos theta) divided by pi I_1(beta)/beta. The spike field uses a fixed
  seed and is thinned for display.
Checks: the density integrates to 1 within 1e-6. The leading tail rate is at most 2 beta, while the logarithm of the count grows
  like 4 beta/(2 b0), about 43.1 beta.
Reader takeaway: rarity at one place does not mean absence everywhere.
```
::::

The two obstacles reinforce each other. Where the field is large there is no regular background, so the balanced gauge is unsafe, and the expansion that computes the step is unavailable.

## What Balaban proved {#bw-papers}

Between 1984 and 1989 Balaban published a sequence of papers that builds the method for lattice gauge theory. We describe them as they are used and summarized in a later outline [@sussman-alpoge-ym4, p. 11-13] and by their titles.

**Tools.** Two papers construct the propagators, the covariances of the short fluctuations, and the block transformations [@balaban-1984a; @balaban-1984b]. Others treat averaging of group elements [@balaban-1985a], regular configurations and gauge conditions [@balaban-1985b], propagators in a background field [@balaban-1985c], and the variational problem that defines the background [@balaban-1985e].

**Three dimensions.** The tools gave ultraviolet stability of the pure gauge theory in three dimensions [@balaban-1985d]. There the coupling has a dimension and weakens by a power at short distance, which leaves more room.

**Four dimensions, small fields.** The paper of 1987 generates the effective actions in the small-field approximation and treats the renormalization of the coupling in four dimensions [@balaban-1987]. Cluster expansions and convergent expansions followed [@balaban-1988a; @balaban-1988b].

**Four dimensions, large fields.** Two papers of 1989 introduce an operation for the regions of large field and prove the bounds it needs [@balaban-1989a; @balaban-1989b].

The outcome is a stability theorem.

:::: definition {#d-bw-stability title="Ultraviolet stability"}
A lattice theory in a fixed box is ultraviolet stable when, after a constant for the energy of the vacuum is removed, its partition function and the densities produced by the renormalization steps have upper and lower bounds that do not depend on the spacing $a$.
::::

Jaffe and Witten call the extension to four dimensions "a qualitative breakthrough", with "an analysis of asymptotic freedom to control the renormalization group flow as well as obtaining quantitative estimates on effects arising from large values of the gauge field" [@jaffe-witten, p. 11].

## Where the wall stands {#bw-wall}

Three things separate this from a continuum theory.

**A hypothesis on the couplings.** The bounds assume that the running couplings stay small along all steps. The outline notes that the perturbative tuning theorem was announced in 1987 "with proof deferred", and that the final paper "explicitly retains the running-coupling hypothesis" [@sussman-alpoge-ym4, p. 11]. The archer of the last chapter is assumed to hit the target.

**No observables.** Stability controls the total weight $Z$. A quantum field theory consists of correlations, which are ratios of integrals with a field inserted. The outline says that the large-field paper "leaves physical observable expectations for further analysis" [@sussman-alpoge-ym4, p. 13].

**Bounds are not limits.** A quantity bounded above and below uniformly in $a$ may still oscillate as $a \to 0$. The bounded sequence of [[wp-compactness]] is a reminder. Convergence requires comparing one lattice with the next.

There is also the size of the box. All of this happens in a fixed volume, where the coupling at the largest scale is still under control. Removing the box and proving a mass gap are further questions, and Balaban's papers do not claim them.

What would it take to climb the wall? One needs bare couplings that provably lead to a chosen value $\bar\beta$, renormalized fields inserted into the integral and followed through every step, and estimates strong enough to show that successive lattices give nearly the same correlations. The group writes that the October 2026 submission does this "following the general approach of Balaban but with many improvements such as
a gauge fixing invariant under discrete lattice symmetries" [@ymg-assessment-1, section 4]. The assessment does not describe how the submission treats large fields, so this page makes no claim about that.

::: recap
- The renormalization group replaces one integral over all scales by many steps over one scale each. The steps are exact for coarse observables ([[p-bw-exact]]).
- One marginal number, the coupling, must be followed. Terms of higher degree shrink at each step.
- Gauge fixing on a tree is always possible ([[l-bw-tree]]). Balanced gauges are better for estimates and can have copies.
- In a one-plaquette model, large fields are rare at one place and numerous on the whole lattice ([[t-bw-count]]). They must be controlled and cannot be discarded.
- Balaban proved ultraviolet stability in four dimensions under a hypothesis on the running couplings. Correlations of observables were left for later work.

Part III begins on the other side. The next chapter, "The limit in a fixed box", follows the correlations through the steps.
:::
