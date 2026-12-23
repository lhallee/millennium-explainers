# Poincare Conjecture: notation

One meaning per symbol for the whole page. The main session owns this file. If you need a symbol that is not
here, use the standard one, and list it in your report so it can be added. The macros are in `macros.yml`.

## Spaces and topology

| Symbol | Meaning |
| --- | --- |
| $M$ | a closed (compact, without boundary), connected, oriented smooth manifold, of dimension 3 unless a chapter says otherwise |
| $n$ | the dimension of $M$ |
| $S^n$, $B^n$ | the unit sphere in $\RR^{n+1}$ and the closed unit ball in $\RR^n$ |
| $\cong$ | diffeomorphic, or isomorphic for groups; homeomorphic is always written in words |
| $\pi_1(M)$ | the fundamental group: loops at a base point up to continuous deformation |
| $\pi_k(M)$ | the $k$-th homotopy group |
| $H_k(M)$ | homology with integer coefficients |
| $\chi(\Sigma)$ | the Euler characteristic of a closed surface $\Sigma$, equal to $2 - 2g_\Sigma$ |
| $g_\Sigma$ | the genus of $\Sigma$ (plain $g$ is always the metric) |
| $M \csum N$ | connected sum: remove a ball from each and glue along the boundary spheres |
| $G$ | a finite group acting freely on $S^3$ by rotations, $G \subset \SO(4)$ |
| $P^3$ | the Poincare homology sphere, $S^3/G$ with $G$ of order 120 |
| $\Theta_n$ | the group of oriented smooth homotopy $n$-spheres up to h-cobordism, $n \ge 5$ |
| homotopy sphere | a closed manifold homotopy equivalent to $S^n$ |

## Metric and curvature

| Symbol | Meaning |
| --- | --- |
| $g$, $g(t)$ | a Riemannian metric, and a family of metrics depending on time |
| $g_{ij}$, $R_{ij}$ | components of the metric and of the Ricci curvature |
| $\nabla$, $\Delta$ | the covariant derivative and the Laplacian of $g$, with $\Delta = \tr \nabla^2$ (a nonpositive operator) |
| $K$ | Gaussian curvature of a surface, or the sectional curvature of a plane |
| $\Rm$, $\Ric$, $R$ | the Riemann tensor, the Ricci tensor, and the scalar curvature; the round $S^3$ of radius $r$ has $\Ric = 2g/r^2$ and $R = 6/r^2$ |
| $\Rmin(t)$ | the minimum of $R$ over $M$ at time $t$ |
| $B(x, r)$ | the metric ball of radius $r$ about $x$; $B_t(x, r)$ at time $t$ |
| $\dd V$, $\Vol$, $\Area$ | the volume element, volume, and area |
| $\lambda \ge \mu \ge \nu$ in chapter 5 | twice the principal sectional curvatures, so $R = \lambda + \mu + \nu$; from chapter 6 on, $\lambda(g)$ and $\mu(g, \tau)$ are entropy quantities |
| $\lambda_1, \lambda_2, \lambda_3$ | the eigenvalues of $\Ric$ in chapter 4 |
| $K_0$, $K_1$ | the two sectional curvatures of a rotationally symmetric metric in chapter 5: planes that contain the axis, and planes tangent to the cross-section |
| $h$ in chapters 4 and 6 | the rate of change of the metric in a variation formula; in chapter 8 it is the neck radius |
| $k_g$ | the geodesic curvature of a curve in a surface |
| $\mathrm{II}$ | the second fundamental form of a surface in $M$ |
| $\psi(s, t)$ | the radius of the cross-sectional sphere at arc length $s$ in a rotationally symmetric metric $\dd s^2 + \psi^2 g_{S^2}$ |

## Flow, entropy, and reduced volume

| Symbol | Meaning |
| --- | --- |
| $t$, $T$ | forward time, and the first singular time |
| $\tau$ | backward time, $\tau = t_0 - t$ for a chosen $t_0$ |
| $f$ | the potential function in $\cF$ and $\cW$ |
| $\cF(g, f)$ | $\int_M (R + \abs{\nabla f}^2)\, e^{-f}\,\dd V$ |
| $\lambda(g)$ | the infimum of $\cF$ over $f$ with $\int_M e^{-f}\,\dd V = 1$, the lowest eigenvalue of $-4\Delta + R$ |
| $\cW(g, f, \tau)$ | $\int_M [\tau(\abs{\nabla f}^2 + R) + f - n]\,(4\pi\tau)^{-n/2} e^{-f}\,\dd V$ |
| $u$ | $(4\pi\tau)^{-n/2} e^{-f}$, a density of total mass 1 |
| $\boxstar$ | the conjugate heat operator $-\partial_t - \Delta + R$ |
| $\mu(g, \tau)$ | the infimum of $\cW(g, f, \tau)$ over $f$ with $\int_M u\,\dd V = 1$ |
| $\kappa$ | the noncollapsing constant: $\Vol B(x, r) \ge \kappa r^n$ whenever $\abs{\Rm} \le r^{-2}$ on $B(x, r)$ |
| $\cL(\gamma)$ | $\int_{\tau_1}^{\tau_2} \sqrt{\tau}\,(R(\gamma(\tau)) + \abs{\dot\gamma(\tau)}^2)\,\dd\tau$ |
| $L(q, \tau)$ | the least $\cL$ of a curve from the base point to $(q, \tau)$ |
| $\ell(q, \tau)$ | the reduced distance $L(q, \tau)/(2\sqrt\tau)$ (Perelman writes a plain $l$) |
| $X$, $H(X)$, $K$, $J$ in the sketch of chapter 7 | $X = \dot\gamma$ along an $\cL$-geodesic, Hamilton's Harnack expression, its integral $\int_0^\tau \sigma^{3/2} H(X)\,\dd\sigma$ (not a curvature), and the Jacobian of the $\cL$-exponential map |
| $Q$, $Q_k$ | the curvature at a base point, used as the factor of a blow-up |
| $\Vred(\tau)$ | the reduced volume $\int_M \tau^{-n/2} e^{-\ell(q, \tau)}\,\dd V(q)$ |

## Necks, caps, and surgery

| Symbol | Meaning |
| --- | --- |
| $\varepsilon$ | a small fixed accuracy for necks and caps |
| $\varepsilon$-neck | a region that, rescaled so that $R = 1$ at its center, is $\varepsilon$-close to a round cylinder $S^2 \times I$ of length $2/\varepsilon$ |
| $\varepsilon$-cap | an open ball, or $\RR P^3$ minus a closed ball, whose end is an $\varepsilon$-neck |
| $\varepsilon$-horn | a tube of $\varepsilon$-necks along which $R$ goes from a bounded value to infinity |
| $r$ in chapters 7 and 8 | the canonical neighborhood scale: every point with $R \ge r^{-2}$ has a standard neighborhood |
| $\delta$, $\rho$, $h$ | the surgery accuracy, the scale $\rho = \delta r$ of the part that is kept, and the neck radius $h < \delta\rho$ at which the cut is made |
| $h_{\min}$ | a positive lower bound for the scale of every surgery on a bounded time interval, which bounds the number of surgeries |
| $\rho$ outside chapter 8 | the radial coordinate of the cigar in chapter 5, and the scale of a ball in chapter 6 |
| $\Omega$, $\Omega_\rho$ | the points where the metric stays smooth at the singular time, and those with $R \le \rho^{-2}$ |

## Extinction

| Symbol | Meaning |
| --- | --- |
| $\Lambda M$ | the space of contractible $C^1$ loops in $M$ |
| $\alpha$ | a nontrivial class in $\pi_2(\Lambda M, M) \cong \pi_3(M)$ |
| $A(c, g)$ | the least area of a disk with boundary the loop $c$ |
| $A(t)$ | the min-max area of $\alpha$ at time $t$: over all families in the class, the least possible value of the largest $A(c, g(t))$ |
| $T_*$ | the explicit time at which the upper bound for $A$ reaches zero, so no component is left at any later time |
| $M^i$, $M_j$ | the manifold just before the surgery time $T_i$, and the pieces after a surgery |
| $\lambda$ in the ramp argument | the length of the small extra circle |
| $W$ | the width of Colding and Minicozzi in chapter 9 (not $\cW$); in chapter 10, an h-cobordism |
| $c_0$ | the positive constant in $\Rmin(t) \ge -\tfrac32\,(t + c_0)^{-1}$ |

## Dimension four

| Symbol | Meaning |
| --- | --- |
| $X$ | a smooth homotopy 4-sphere, so homeomorphic to $S^4$ by Freedman |
| standard, exotic | diffeomorphic to $S^4$, and homeomorphic but not diffeomorphic to $S^4$ |
| $\Yam(X)$ | the Yamabe invariant: the supremum over conformal classes of the Yamabe constant |
| $kX$ | the connected sum of $k$ copies of $X$ |
| $Y_1, Y_2, \dots$ | the members of the second infinite family of exotic 4-spheres (the Yamabe invariant is always written $\Yam$) |
| $Z_1, \dots, Z_m$ | supposed generators of the monoid |

## Colors in figures

The same color means the same thing in every figure of the page.

| Color | Meaning |
| --- | --- |
| `blue` | the space itself: the manifold, its metric, its mesh, and flat or low curvature |
| `gold` | the object the reader holds: a loop, a disk, a marked point, or a chosen ball |
| `teal` | round and standard: positive curvature, a neck or cap that matches its model, a statement that is true |
| `red` | trouble: curvature blowing up, negative curvature, a cut, collapse, a statement that is false |
| `violet` | a monotone quantity: $\cF$, $\cW$, $\Vred$, or $A(t)$, and the bounds drawn against it |
| `muted` | scaffolding: axes, reference shapes, earlier states, and side inputs |

In a curvature map the scale runs `red` (negative), `blue` (zero), `teal` (positive), and a printed sign or value
accompanies the color, so that no reading depends on hue alone.
