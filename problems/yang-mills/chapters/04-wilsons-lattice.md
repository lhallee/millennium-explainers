---
id: wilsons-lattice
title: Wilson's lattice
part: 2
summary: Put one group element on every edge of a grid, check that the resulting integral exists without gauge fixing, recover the classical action for small spacing, and prove reflection positivity.
needs: [parallel-transport, path-integral-to-axioms]
---

::: plain
Space-time is replaced by a finite grid, and the field by one rotation on each edge. The average over all fields becomes an ordinary integral over finitely many rotations, so it exists. The grid keeps the mirror test exactly. It gives up smooth rotations of space, and that has to be repaired at the end.
:::

Chapter [[path-integral-to-axioms]] left us with an instruction: approximate, average, take a limit. Kenneth Wilson's approximation from 1974 [@wilson-1974] uses the picture of chapter [[parallel-transport]] literally. The holonomies are the variables, and there is no field $A$ at all.

## The lattice measure {#wl-measure}

Take a grid of spacing $a$ in a box, with opposite sides identified. It has finitely many sites, edges, and small squares, or plaquettes. A configuration $U$ assigns an element $U_e \in G$ to every edge, and the reversed edge carries $U_e^{-1}$.

To average we need a uniform measure on $G$. A compact group has exactly one probability measure $\dd h$ that is unchanged when the group is multiplied by a fixed element on either side. This is Haar measure. For $\UU(1)$ it is $\dd\theta/2\pi$ on the circle.

:::: definition {#d-wl-measure title="Wilson's lattice gauge theory"}
The Wilson average of a function $f$ of the edge variables at inverse coupling $\beta > 0$ is
$$
\expect{f} = \frac1Z\int f(U)\,\exp\!\left(-\beta\sum_{\plaq}\Bigl(1 - \frac1m\Re\Tr U_{\plaq}\Bigr)\right)\prod_e\dd h(U_e), \qquad \beta = \frac1{g_0^2} .
$$ {#eq-wl-measure}
The sum runs over plaquettes, each counted once, $U_{\plaq}$ is the holonomy around the plaquette, and $Z$ makes $\expect 1 = 1$. The number $g_0$ is the bare coupling.
::::

This is the normalization of the first assessment [@ymg-assessment-1, p. 4]. Many texts put $2m/g^2$ in place of our $\beta$, so numerical values of $\beta$ cannot be compared without checking the convention.

Each plaquette pays a price between $0$, when the round trip does nothing, and at most $2$. A large $\beta$ makes turning expensive and the field calm. A small $\beta$ lets the edges do almost anything.

:::: definition {#d-wl-loop title="Wilson loop"}
For a closed path $C$ of edges with holonomy $U_C$, the Wilson loop is $W(C) = \tfrac1m\Re\Tr U_C$.
::::

The trace does not see a change of frame at the starting point, by [[p-pt-covariance]], so $W(C)$ is gauge invariant. The action itself is a sum of the smallest Wilson loops.

::::: card {#t-wl-exists kind="proposition" title="On a finite lattice the average exists, with no gauge fixing"}
:::: statement
On a finite lattice, $0 < Z \le 1$, and [[eq-wl-measure]] defines a probability measure for every $\beta > 0$. It is invariant under all gauge transformations $U_{xy} \mapsto h_xU_{xy}h_y^{-1}$.
::::
:::: plain
The infinite redundancy that troubled the formal integral costs nothing here. The space of redundant copies is a finite product of compact groups, so its volume is finite, and with our normalization it is $1$.
::::
:::: why
It supplies a true starting point. Everything said later about limits is a statement about these finite integrals.
::::
:::: idea
A continuous function on a compact space can be integrated, and Haar measure does not notice multiplication by a group element.
::::
:::: proof
The configuration space is a product of finitely many copies of the compact group $G$, and the product of Haar measures is a probability measure on it. The trace of a unitary $m \times m$ matrix has real part at most $m$, so each term in the action is nonnegative and the weight lies in $(0, 1]$. It is continuous and positive. Therefore $0 < Z \le 1$.

A gauge transformation multiplies each $U_e$ on the left and on the right by fixed elements, which preserves $\dd h(U_e)$. It conjugates each $U_{\plaq}$ and leaves the trace alone. So both the weight and the measure are unchanged.
::::
:::: example
A box with $8$ sites in each direction has $8^4 = 4096$ sites, $4 \cdot 4096 = 16{,}384$ edges, and $6 \cdot 4096 = 24{,}576$ plaquettes. For $\SU(3)$, whose dimension is $8$, the integral has $131{,}072$ dimensions. It is large and completely ordinary.
::::
:::: used
Every later statement about lattice averages rests on it. Chapter [[balabans-wall]] will fix a gauge anyway, for a different reason.
::::
:::::

## Small squares give back the classical action {#wl-naive}

Does [[eq-wl-measure]] have anything to do with Yang-Mills? Sample a smooth field $A$ on the edges, as in chapter [[parallel-transport]], and let the spacing shrink.

::::: card {#t-wl-naive kind="theorem" title="For a smooth field the plaquette price is the curvature squared" source="wilson-1974"}
:::: statement
Let $A$ be a smooth field and $\plaq$ a square of side $a$ in the $\mu\nu$ plane at $x$. Then
$$
1 - \frac1m\Re\Tr U_{\plaq} = \frac{a^4}2\norm{F_{\mu\nu}(x)}_{\lieg}^2 + O(a^5) .
$$ {#eq-wl-naive}
Summed over the plaquettes in a fixed box and multiplied by $\beta = 1/g_0^2$, this converges to the Yang-Mills action $\frac1{2g_0^2}\int\sum_{\mu<\nu}\norm{F_{\mu\nu}}_{\lieg}^2\,\dd^4x$ over the box.
::::
:::: plain
A tiny round trip turns the arrow by the area times the curvature. The price depends on the square of the turn, which gives the fourth power of the spacing. A box contains about $a^{-4}$ squares, so the total stays finite.
::::
:::: why
It identifies the lattice weight as an approximation of the formal weight, and it fixes the meaning of $\beta$. Four dimensions are special here: the factor $a^4$ in the price cancels the count $a^{-4}$ exactly, and no power of $a$ is left over in front of the action.
::::
:::: idea
Write the holonomy as $e^Y$ with $Y$ in the Lie algebra. The linear term of the exponential has no real trace. The quadratic term is the first one that counts.
::::
:::: proof
By [[t-pt-curvature]], $U_{\plaq} = I + a^2F_{\mu\nu}(x) + O(a^3)$. For small $a$ this is $e^Y$ with $Y \in \lieg$ and $Y = a^2F_{\mu\nu}(x) + O(a^3)$. Matrices in $\lieg$ are anti-Hermitian. So $\Tr Y$ and $\Tr Y^3$ are imaginary, because $(Y^k)^{\dagger} = (-1)^kY^k$, and
$$
1 - \frac1m\Re\Tr e^Y = -\frac1{2m}\Tr Y^2 + O(\norm Y^4) = \frac12\norm{Y}_{\lieg}^2 + O(a^8) .
$$
Here $\norm Y_{\lieg}^2 = -\tfrac1m\Tr Y^2$ is the norm of chapter [[parallel-transport]]. Inserting $Y$ gives $\tfrac{a^4}2\norm{F_{\mu\nu}}_{\lieg}^2 + O(a^5)$. In a fixed box the error is uniform, and there are $O(a^{-4})$ plaquettes, so the errors add up to $O(a)$. The main terms form a Riemann sum for the integral.
::::
:::: example
For the sample field worked out in chapter [[parallel-transport]], the limit of $a^{-4}(1 - \tfrac1m\Re\Tr U_{\plaq})$ is $0.1568$. The holonomy gives $0.1409$ at $a = 1$, $0.1530$ at $a = 0.5$, $0.15665$ at $a = 0.1$, and $0.156799$ at $a = 0.01$.
::::
:::: used
Chapter [[asymptotic-freedom]] explains why this classical limit is not the quantum one.
::::
:::::

:::: figure {#f-ym-wilson-lattice viz="ym-wilson-lattice" height="480"}
On each plaquette the lattice action measures how far a round trip is from doing nothing, and as the mesh shrinks it becomes the curvature squared.

```vizspec
Purpose: show a smooth field sampled on edges, and the plaquette action turning into the continuum density.
Scene: a tilted slab of lattice over the unit square with gold edges, above it a smooth surface whose height is the density
  (1/2)|F_12|^2. Each plaquette is a flat tile at height a^(-4) (1 - (1/m) Re Tr U). One tile is bright, with its four edge
  elements shown.
Controls: a stepped slider sets a to 1/4, 1/8, 1/16, 1/32, or 1/64. Tap a tile to select it.
Motion: each tile splits into four and the tiles settle onto the surface. At the coarsest setting the flat tiles cut through it.
Data: the SU(2) field A_1 = 0, A_2 = (2 x1 + (1/(2 pi)) sin(2 pi x1) cos(2 pi x2)) Z, a sample of ours and abelian by choice, so
  each plaquette angle is an exact line integral. The surface is (2 + cos(2 pi x1) cos(2 pi x2))^2 / 8, from 0.125 to 1.125.
Checks: the largest gap between tiles and surface at tile centers falls by a factor near 4 at each of the last two halvings.
Reader takeaway: the plaquette price divided by a^4 is the curvature squared once the squares are small.
```
::::

## The mirror survives {#wl-mirror}

A grid damages the symmetries of $\RR^4$. It could also have damaged reflection positivity, and then no Hilbert space would come out. Wilson's choice does not. Jaffe and Witten call this "a major advantage", since "few methods exist to recover reflection positivity in case it is lost through regularization" [@jaffe-witten, p. 11].

Place the mirror halfway between two layers of sites, at time $\tfrac12$ in lattice units, so that it cuts edges and passes through no site. On a periodic box the reflection has a second mirror on the opposite side. The two mirrors split the sites into a right half and a left half. For a function $f$ of the edges in the right half, $\refl f$ is the
complex conjugate of $f$ evaluated on the reflected configuration.

::::: card {#t-wl-rp kind="theorem" title="Wilson's lattice theory is reflection positive" source="osterwalder-seiler-1978"}
:::: statement
Let the box have an even number of at least $4$ sites in the time direction, and let $\beta > 0$. For every gauge-invariant function $f$ of the edges in the right half,
$$
\expect{(\refl f)f} \ge 0 .
$$ {#eq-wl-rp}
::::
:::: plain
The lattice passes the mirror test exactly, at every spacing and every coupling. No limit is needed.
::::
:::: why
Inequalities survive limits. Since [[eq-wl-rp]] holds on every lattice, any limit of lattice averages inherits it, and [[t-pi-reconstruction]] can use it.
::::
:::: idea
The two halves speak to each other only through the plaquettes that cross a mirror. Each of those gives a sum of terms of the form (function of the right) times (its mirror image) with positive weights. Then the integral over everything is a sum of squares.
::::
:::: proof
**Remove the crossing edges.** No two edges that cross a mirror share a site. Gauge invariance therefore lets us set all of them to $I$: transform at one endpoint of each. Every gauge-invariant average is unchanged, because Haar measure is invariant.

**Split the action.** Let $U$ denote the edges on the right and $U'$ the reflections of the edges on the left, so $U$ and $U'$ are independent and range over the same space. Plaquettes inside the right half contribute $\beta S_+(U)$, and those inside the left half contribute $\beta S_+(U')$, because reflection reverses a plaquette and $\Re\Tr U_{\plaq}^{-1} = \Re\Tr U_{\plaq}$.
A crossing plaquette has two sides equal to $I$. Its holonomy is $VW^{\dagger}$, where $V$ is an edge on the right and $W$ is the reflected edge.

**Expand the crossing terms.** We have
$$
\Re\Tr(VW^{\dagger}) = \frac12\sum_{i,j}\left(V_{ij}\overline{W_{ij}} + \overline{V_{ij}}W_{ij}\right),
$$
a sum of terms $k(U)\overline{k(U')}$ with positive coefficients. Products and sums with positive coefficients keep this form, so the exponential of $\tfrac\beta m$ times the sum over crossing plaquettes is a convergent series $\sum_n c_nk_n(U)\overline{k_n(U')}$ with all $c_n \ge 0$. This step uses $\beta > 0$.

**Integrate.** The constant from the terms $1$ in the action is a positive factor $c$. The function $\refl f$ becomes $\overline{f(U')}$, and
$$
\expect{(\refl f)f} = \frac cZ\sum_nc_n\left\lvert\int f(U)\,k_n(U)\,e^{-\beta S_+(U)}\,\dd h(U)\right\rvert^2 \ge 0 .
$$
::::
:::: example
The spin chain of chapter [[path-integral-to-axioms]] is the same argument in miniature. Its crossing term is $e^{\beta\sigma\sigma'} = \cosh\beta + \sigma\sigma'\sinh\beta$, a sum of products of a function with its mirror image. The coefficients are nonnegative exactly when $\beta \ge 0$.
::::
:::: used
It is the source of the Hilbert space in the 2026 construction, by way of [[t-pi-reconstruction]].
::::
:::::

### What the grid loses {#wl-rotations}

A hypercubic grid can be turned by quarter turns and reflected, and by nothing else. Its symmetries that fix a site form a group of $2^4 \cdot 4! = 384$ elements, where $\RR^4$ has the full continuous group $\OO(4)$. The Osterwalder-Schrader axioms require the full rotation group, because rotations become Lorentz boosts.

This is a debt. No lattice average is rotation invariant, and an inequality cannot help, since invariance is an equality that is false at every stage. It must emerge in the limit and it must be proved. The chapters "Infinite volume and its phases" and "Rotations from mirrors" explain two ways to pay.

## One plaquette as a model {#wl-one-plaquette}

A single plaquette can be computed completely, and we will use it twice. For $\SU(2)$ every element is conjugate to a diagonal matrix with entries $e^{\pm i\theta}$, $0 \le \theta \le \pi$, and $\tfrac12\Re\Tr U = \cos\theta$. Haar measure gives the angle $\theta$ the density $\tfrac2\pi\sin^2\theta$.

:::: definition {#d-wl-one-plaquette title="One-plaquette model"}
The one-plaquette model for $\SU(2)$ is the probability density on $[0, \pi]$ proportional to $\sin^2\theta\,e^{\beta\cos\theta}$. Its normalizing integral is $\pi I_1(\beta)/\beta$, and $\expect{\cos\theta} = I_2(\beta)/I_1(\beta)$, where $I_1$ and $I_2$ are modified Bessel functions.
::::

The model is ours, as a picture. In four dimensions neighboring plaquettes share edges and constrain each other, so its numbers are not estimates for the lattice theory.

| $\beta$ | mean of $\cos\theta$ |
| ---: | ---: |
| 0.5 | 0.1237 |
| 1 | 0.2402 |
| 2 | 0.4331 |
| 4 | 0.6580 |
| 8 | 0.8192 |
| 16 | 0.9078 |
| 40 | 0.9627 |

At small $\beta$ the angle is spread over the whole group. At large $\beta$ it stays near $0$, and $\expect{1 - \cos\theta}$ is close to $\tfrac{3}{2\beta}$, one half of $1/\beta$ for each of the three directions of $\SU(2)$. At $\beta = 40$ the two numbers are $0.0373$ and $0.0375$. In that regime the group looks flat and the field is almost Gaussian, and calculations are possible.

Which regime does the continuum need? The next chapter answers: ever larger $\beta$, at a very particular rate.

::: recap
- Wilson's theory [[eq-wl-measure]] is an integral over finitely many group elements. It exists and is gauge invariant with no gauge fixing ([[t-wl-exists]]).
- For a smooth field the plaquette price is $\tfrac{a^4}2\norm F^2$, so the lattice action tends to the classical one ([[t-wl-naive]]).
- Reflection positivity holds exactly on every lattice ([[t-wl-rp]]), and rotation invariance fails on every lattice.
- Large $\beta$ means a calm field and weak coupling. Small $\beta$ means a disordered field and strong coupling.

Chapter [[asymptotic-freedom]] asks how $\beta$ has to move when the grid is refined.
:::
