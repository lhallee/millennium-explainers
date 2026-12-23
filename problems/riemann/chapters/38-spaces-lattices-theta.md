---
id: theta-spaces
title: "Where the lattice lives: definite spaces and theta lifts"
part: 3
summary: After this chapter you can describe a definite hermitian space over a CM field, explain why its unitary group gives finitely many lattice classes, picture a theta series as a sum of Gaussians over a lattice, and see a theta lift as a finite matrix whose entries become algebraic after dividing by a period.
needs: [the-squeeze]
---

::: plain
To run our lattice squeeze on primes, we need a space where vectors are easy to integrate and where every matrix has finite size. Definite hermitian spaces over a CM field have compact symmetry groups, so a genus holds only finitely many lattices up to rotation. Functions on those lattices form a finite-dimensional vector space, a theta series turns each lattice into a holomorphic function, and a theta lift between two such spaces is a finite matrix.
:::

In [[the-squeeze]] we treated the lifted forms $y_1, \dots, y_{n_F}$ as vectors in an abstract inner product space of dimension $D_T$. Now we build that space. The objects live inside algebraic modular forms on definite unitary groups, which require far less analysis than classical modular forms on the upper half-plane because their symmetry groups at infinity are compact.

## Spaces with finitely many symmetries {#tsp-hermitian}

Start with the imaginary quadratic field $K = \QQ(\sqrt{-\mathsf d})$, where $\mathsf d$ is the auxiliary prime from [[lew-auxiliary]] with $\mathsf d \equiv 7 \pmod 8$. Notice that $K$ has no real embeddings: complex conjugation sends $\sqrt{-\mathsf d}$ to $-\sqrt{-\mathsf d}$. Next adjoin a primitive $q_1$-th root of unity $\zeta_{q_1}$ to form the CM field $E = K(\zeta_{q_1})$. A CM field is a totally imaginary quadratic extension of a totally real field $E^+$ (here $E^+ = E \cap \RR$); complex conjugation acts canonically on $E$ as an involution $z \mapsto \bar z$ that fixes $E^+$ and commutes with every embedding $\tau : E \hookrightarrow \CC$.

The number of complex places of $E$ is $n_E = [E^+ : \QQ]$. In the data of `grh-lean`, $q_1 = q_0 T$ with $T = 3 l_0 2^s$ (a large degree growing like $x^{11}$), so $E$ carries a rich supply of infinite places $\tau$ (`D.aPlaces`, `D.bPlaces`, and the remaining places). Each place $\tau$ carries a positive integer weight $\kappa_\tau$, equal to $b = a/x$ on the $b$-places and to the smaller number $a/x_1$ everywhere else. The long order $a = xb$ is not one of the weights. It is the order of the derivatives taken at the $a$-places.

::::: card {#d-rh2-definite kind="definition" title="A definite hermitian space and its unitary group"}
:::: statement
Let $V$ be a finite-dimensional vector space over $E$ equipped with a hermitian form $\langle \cdot, \cdot \rangle : V \times V \to E$ (linear in the first slot, conjugate-linear in the second, with $\langle w, v \rangle = \overline{\langle v, w \rangle}$). The space $V$ is *totally definite* (positive definite) if at every complex place $\tau$ of $E$, the induced form on $V \otimes_{E,\tau} \CC$ satisfies $\langle v, v \rangle_\tau > 0$ for all nonzero $v$. Its *unitary group* $\UU(V)$ is the group of $E$-linear transformations preserving the form:
$$
\UU(V) = \{ g \in \GL(V) : \langle gv, gw \rangle = \langle v, w \rangle \text{ for all } v, w \in V \}.
$$ {#eq-rh2-unitary}
::::
:::: plain
A definite hermitian space is a complex vector space with a built-in notion of length that is strictly positive at every embedding of the number field. Its unitary group is the collection of all rotations and reflections that leave every length unchanged.
::::
:::: why
At every infinite place $\tau$, $\UU(V \otimes_{E,\tau} \CC)$ is the compact group $\UU(d)$ (where $d = \dim_E V$). Compactness makes integrals over $\UU(V)$ finite sums, with no cusps to truncate.
::::
:::: idea
Compare $\UU(2)$ with $\operatorname{SL}_2(\RR)$. The upper half-plane is noncompact, so classical modular forms need decay checks at $\infty$. On a compact sphere or unitary group, any continuous function is automatically bounded and square-integrable.
::::
:::: sketch {source="grh-lean" loc="src/New/Reduction/Data/FieldsAndPlaces.lean"}
The spaces $X_j$ (rank $N_0 + j(t+1)$) and $Y_j$ (rank $r + jt$) used in Part III are totally definite hermitian spaces over $E$ (`D.spaceY`, `D.n`). The auxiliary spaces $W_j$ have rank $r$ with $m - j$ minus signs at the infinite places, so they are indefinite when $j < m$, which allows them to carry the Hecke eigensystems matching $Y_0$.
::::
:::: used
The lattices, theta series, and lifts of both chains in chapters 38 to 41 live on spaces $X_j$ and $Y_j$ of this type.
::::
:::::

A definite hermitian space is not the same thing as a single Euclidean space: it has $n_E$ simultaneous complex embeddings $\tau$, and an element of $\UU(V)(E^+)$ must preserve lengths at all of them at once. Think of a rigid crystal lattice whose symmetry group must preserve distances under $n_E$ different cameras simultaneously. That rigidity forces every arithmetic subgroup of $\UU(V)(E^+)$, such as the group of symmetries of one lattice, to be finite.

## Finitely many lattices up to rotation {#tsp-classes}

Inside $V$ pick an $\OO_E$-lattice $\Lambda_0$ (a finitely generated $\OO_E$-submodule spanning $V$, where $\OO_E$ is the ring of integers of $E$). At each finite prime $\pp$ of $E^+$, we can act on $\Lambda_0 \otimes \OO_{E^+,\pp}$ by local unitary matrices $g_\pp \in \UU(V)(E^+_\pp)$. Changing $\Lambda_0$ by an adelic family $g = (g_\pp)$ (with $g_\pp$ fixing $\Lambda_0$ at almost all primes) produces a new lattice $\Lambda = g\Lambda_0$ in the same *genus* as $\Lambda_0$.

Two lattices in the same genus are isometric if a single global unitary rotation $\gamma \in \UU(V)(E^+)$ carries one onto the other. What remains after dividing by both global rotations on the left and a compact open level subgroup $K_f \subset \UU(V)(\AA_{E^+,f})$ on the right is the double-coset space
$$
\operatorname{Cl}(V, K_f) \;=\; \UU(V)(E^+) \backslash \UU(V)(\AA_{E^+,f}) / K_f.
$$ {#eq-rh2-double-coset}

::::: card {#t-rh2-class-number kind="theorem" title="A genus of definite hermitian lattices contains only finitely many isometry classes" source="grh-lean"}
:::: statement
For any totally definite hermitian space $V$ over $E$ and any compact open subgroup $K_f \subset \UU(V)(\AA_{E^+,f})$, the double-coset set $\operatorname{Cl}(V, K_f)$ is finite, and the stabilizer $\Gamma_i = \UU(V)(E^+) \cap g_i K_f g_i^{-1}$ of each representative lattice $\Lambda_i = g_i \Lambda_0$ is a finite group.
::::
:::: plain
Even though there are infinitely many primes at which you can deform a lattice, up to global rotation there are only finitely many distinct lattices of a fixed local shape and level. And each lattice has only finitely many symmetries.
::::
:::: why
This turns harmonic analysis on $\UU(V)$ into ordinary finite-dimensional linear algebra. An automorphic form on $\UU(V)$ is literally a finite tuple of vectors, one for each lattice class $\Lambda_i$, invariant under the finite group $\Gamma_i$.
::::
:::: idea
Because $\UU(V)(E^+ \otimes \RR)$ is compact, the global group $\UU(V)(E^+)$ sits as a discrete subgroup inside the product of a compact group and the finite adeles. A discrete set inside a compact set is finite, so the quotient (after fixing a compact open level $K_f$) breaks into finitely many finite-stabilizer orbits.
::::
:::: sketch {source="grh-lean" loc="src/New/UpperBound/Objects/"}
This is Borel's finiteness theorem for arithmetic quotients of groups compact at infinity (in `grh-lean`, algebraic modular forms are constructed directly as finite functions on class representatives via `Space.IsForm`).
::::
:::: used
Turns the theta lift of [[d-rh2-theta-lift]] into a finite matrix and makes the dimension $D_T$ of the target space finite.
::::
:::::

A concrete consequence makes the whole subject feel tangible. Fix an algebraic representation $W_\kappa$ of $\UU(V)$ determined by the weights $\kappa_\tau$ at each infinite place $\tau$. An *algebraic modular form* (in Gross's sense, used throughout `grh-lean`) is simply a function $F$ assigning to each class representative $\Lambda_i$ a vector $F(\Lambda_i) \in W_\kappa$ satisfying the symmetry rule $F(\gamma \cdot \Lambda_i) = \gamma \cdot F(\Lambda_i)$ for every $\gamma \in \Gamma_i$. There are no differential equations to solve on a curved manifold, because the real group is compact and its irreducible representations are finite-dimensional polynomials.

The *inner product* on two forms $F_1, F_2$ is the finite weighted sum over the lattice classes:
$$
\langle F_1, F_2 \rangle \;=\; \sum_{i=1}^{h} \frac{1}{\lvert \Gamma_i \rvert} \langle F_1(\Lambda_i), F_2(\Lambda_i) \rangle_{W_\kappa}.
$$ {#eq-rh2-petersson-finite}
That finite sum is the exact counterpart of the Petersson inner product on modular forms, and the weight $1/\lvert \Gamma_i \rvert$ is the same mass weight that appears in the Siegel mass formula. (Think of a weighted average over a finite catalog of crystals, where a highly symmetric crystal counts less because it repeats more often.)

## A theta series remembers a lattice {#tsp-theta}

How do you probe a lattice $\Lambda_i$ and extract number-theoretic information from it? You drop a Gaussian hill on every lattice point and add them up. For a one-dimensional complex lattice $\Lambda \subset \CC$ and a complex variable $z$ (plus the upper half-plane parameter $\tau_H$, which we specialize to a CM point), the classical Jacobi theta series with source variable $z$ is
$$
\Theta_\Lambda(z) \;=\; \sum_{\lambda \in \Lambda} e^{-\pi \lvert \lambda \rvert^2 + \lambda z}.
$$ {#eq-rh2-theta-def}
Look at the Taylor expansion of $\Theta_\Lambda(z)$ at $z = 0$:
$$
\Theta_\Lambda(z) \;=\; \sum_{n=0}^{\infty} \frac{z^n}{n!} \sum_{\lambda \in \Lambda} \lambda^n e^{-\pi \lvert \lambda \rvert^2}.
$$ {#eq-rh2-theta-taylor}
The $n$-th derivative at $z = 0$ is $\sum_{\lambda \in \Lambda} \lambda^n e^{-\pi \lvert \lambda \rvert^2}$, a polynomial moment of the lattice weighted by a Gaussian. Notice the competition between the two factors as $\lvert \lambda \rvert$ varies: the polynomial $\lvert \lambda \rvert^n$ pulls weight outward, while the Gaussian $e^{-\pi \lvert \lambda \rvert^2}$ pulls weight inward. Taking the log of $r^n e^{-\pi r^2}$ and differentiating with respect to $r$ gives $n/r - 2\pi r = 0$, so the dominant contribution comes from the thin ring of lattice vectors near radius
$$
r_n \;=\; \sqrt{\frac{n}{2\pi}}.
$$ {#eq-rh2-theta-radius}
For small $n$ the theta series sees only the shortest vectors of $\Lambda$. For large $n$ (like the long derivative order $a = xb$ in chapter 39), the ring expands outward and listens to lattice vectors at large radius.

:::: figure {#f-rh2-theta-landscape viz="rh2-theta-landscape" height="480"}
A theta series adds one Gaussian per lattice vector, and higher derivatives listen to vectors farther out.

```vizspec
Purpose: show how a theta series sums Gaussians over a lattice and how the n-th derivative shifts weight onto the radius sqrt(n / 2 pi).
Scene: 3D surface projection (azimuth 35 deg, elevation 25 deg, subtle orbit drag). Teal lattice points sit on a base plane, each carrying a Gaussian hill weighted by |lambda|^n exp(-pi |lambda|^2) (normalized so the peak stays fixed height). A bright gold ring lies on the base plane at radius r_n = sqrt(n / (2 pi)).
Controls: drag a basis vector of the 2D lattice on the base plane to reshape it; slider n from 0 to 24.
Motion: raising n carves down the central peak and raises an outward ripple of hills clustered along the expanding gold ring.
Reader takeaway: higher derivatives probe longer lattice vectors, while the Gaussian keeps every sum rapidly convergent.
```
::::

## A lift is a matrix {#tsp-lift}

Now take two definite hermitian spaces $X$ (of rank $n_X$) and $Y$ (of rank $n_Y$), with lattice classes $\Lambda_1, \dots, \Lambda_{h_X}$ in $X$ and $\Lambda'_1, \dots, \Lambda'_{h_Y}$ in $Y$. Given a lattice $\Lambda_i \subset X$ and a lattice $\Lambda'_j \subset Y$, their tensor product $\Lambda_i \otimes_{\OO_E} \Lambda'_j$ is a definite hermitian lattice inside $X \otimes_E Y$ (of rank $n_X n_Y$), equipped with the product form $\langle x_1 \otimes y_1, x_2 \otimes y_2 \rangle = \langle x_1, x_2 \rangle_X \langle y_1, y_2 \rangle_Y$.

In a theta lift from $\UU(X)$ to $\UU(Y)$, we attach a theta kernel $\Theta_{ij}$ (built from derivatives of the theta series of $\Lambda_i \otimes \Lambda'_j$, twisted by a finite-order anticyclotomic character $\vartheta$ of $\UU(1)$) to every pair $(i, j)$ of classes.

::::: card {#d-rh2-theta-lift kind="definition" title="The theta lift between definite unitary groups is a finite matrix"}
:::: statement
Let $F$ be an algebraic modular form on $\UU(X)$ represented by its values $F(\Lambda_i)$ across the $h_X$ classes of $X$. Given a theta kernel $\Theta(\Lambda_i, \Lambda'_j)$ matching the weights on $X$ and $Y$ (and a twist $\vartheta$), the *theta lift* $\operatorname{Lift}_\Theta(F)$ is the form on $\UU(Y)$ defined at each class $\Lambda'_j$ by
$$
(\operatorname{Lift}_\Theta F)(\Lambda'_j) \;=\; \sum_{i=1}^{h_X} \frac{1}{\lvert \Gamma_i \rvert} \, \Theta(\Lambda_i, \Lambda'_j) \, F(\Lambda_i).
$$ {#eq-rh2-theta-lift}
::::
:::: plain
Because each side holds only finitely many lattice classes, a theta lift needs no contour integral at all. It multiplies the list of values of $F$ on the $X$-lattices by a finite matrix whose $(j,i)$-entry comes from evaluating derivatives of the theta function on the joint lattice $\Lambda_i \otimes \Lambda'_j$.
::::
:::: why
This makes the theta lift completely algebraic and amenable to prime-by-prime divisibility estimates. You can ask directly whether a prime $\pp$ divides every entry of the lift matrix.
::::
:::: idea
Think of $\Theta(\Lambda_i, \Lambda'_j)$ as a similarity score between lattice $\Lambda_i$ and lattice $\Lambda'_j$, computed by summing a polynomial times a Gaussian over all linear maps $\Lambda_i \to \Lambda'_j$ (identifying $X^* \otimes Y$ with $\operatorname{Hom}(X, Y)$). The lift turns a weight function on source lattices into a weight function on target lattices.
::::
:::: sketch {source="grh-lean" loc="src/New/UpperBound/Kernels/"}
In `grh-lean`, the adelic theta lift (`Space.lift`, `Kernel.lift`) reduces to finite class sums of the shape [[eq-rh2-theta-lift]] after integrating over the compact archimedean groups. In the chain of lifts of chapter 40, the input space grows step by step from $X_0$ to $X_m$ and from $Y_0$ to $Y_m$.
::::
:::: used
Used in chapter 39 to compute prime divisibility of matrix entries, in chapter 40 to compose $m$ matrices in a chain, and in chapter 41 to take the determinant of a single lift $W_j \to V_j$.
::::
:::::

A raw theta derivative at a CM point is a transcendental complex number, so asking whether a prime divides it sounds nonsensical until you divide by a single universal period $\Omega$ (the Chowla-Selberg period attached to the CM field $E$).

::::: card {#t-rh2-algebraic kind="theorem" title="After dividing by a power of the Chowla-Selberg period, theta-lift matrix entries are algebraic" source="grh-lean"}
:::: statement
Let $E$ be a CM field containing the imaginary quadratic field $K = \QQ(\sqrt{-\mathsf d})$, and let $\Omega$ be the period constant
$$
\Omega \;=\; e^{\gamma_E - \Re (L'/L)(1, \chi_K)} \cdot \frac{2\pi}{\mathrm{rd}_E},
$$ {#eq-rh2-omega}
where $\mathrm{rd}_E$ is the root discriminant of $E$ and $\chi_K$ is the quadratic character of $K$. Dividing a homogeneous derivative of order $j$ of the CM theta series (at the appropriate weight) by the matching power of the CM period produces an algebraic number, whose denominator is uniformly controlled.
::::
:::: plain
The transcendental factor in every theta derivative is a fixed power of one single number, the period $\Omega$ of an elliptic curve with complex multiplication by $K$. Once you strip off that power, every entry of the lift matrix is an ordinary algebraic number, so we can measure both its complex size and its divisibility by every prime.
::::
:::: why
This bridges analysis and arithmetic. Without algebraicity, the product formula of chapter 41 could not even be stated, and divisibility by primes $p \le a$ would have no meaning.
::::
:::: idea
A CM elliptic curve has complex period $\Omega_{\mathrm{CM}}$ given by the Chowla-Selberg formula in terms of Gamma values at rational points, which translates directly into the logarithmic derivative $(L'/L)(1, \chi_K)$ by Lerch's/Kronecker's limit formula. Differentiating a modular form of weight $k$ in algebraic coordinates (the Gauss-Manin connection / Maass-Shimura operator) preserves algebraicity, and comparing algebraic derivatives with analytic derivatives introduces one factor of $\Omega$ per derivative.
::::
:::: sketch {source="grh-lean" loc="src/Lib/CM/ChowlaSelberg"}
The Chowla-Selberg formula relating the CM period to $(L'/L)(1, \chi_K)$ is proved in `src/Lib/CM/ChowlaSelberg`, and the integrality of the normalized derivatives (`jet`, `schurJet`) is handled in `src/New/Derivatives/Vacuum/` and `src/New/Derivatives/FormalGroup/`.
::::
:::: used
Supplies the constant $\Omega$ inside $\sinf(j) = \log j! + j\log(\mathsf M/\Omega)$ in chapter 39, and triggers the exact cancellation of $c_1 = -1 - \gamma_E + \Re(L'/L)(1, \chi_K)$ in chapter 42.
::::
:::::

The formula [[eq-rh2-omega]] has the term $-\Re(L'/L)(1, \chi_K)$ in the exponent. It returns in chapters 39 and 42, because the expected count of *non-split* primes, weighted by $1 - \chi_K$, contains the same constant. This is why the main terms of the ceiling and the floor cancel exactly.

:::: figure {#f-rh2-lift-matrix viz="rh2-lift-matrix" height="480"}
Up to rotation there are finitely many lattices on each side, so a theta lift is a finite matrix acting on a list of numbers.

```vizspec
Purpose: show a theta lift between definite spaces X and Y as a finite matrix of theta values (model toy).
Scene: two shelves of small geometric lattice tiles, h_X classes of X along the top and h_Y classes of Y down the side, with a glowing grid of matrix cells Theta(Lambda_i, Lambda'_j) between them. A bar chart of input values F(Lambda_i) sits above the top shelf, and the output bar chart (Lift F)(Lambda'_j) sits to the left of the side shelf.
Controls: tap any matrix cell to highlight its joined pair of lattices in a small inset and display the toy numeric value; drag the input bars F(Lambda_i) up and down.
Motion: pulses of light travel down each column, scale by the cell brightness, and sum across rows into the output bars.
Reader takeaway: compactness turns an adelic integral operator into ordinary matrix-vector multiplication.
```
::::

::: recap
- Definite hermitian spaces over the CM field $E = K(\zeta_{q_1})$ have compact unitary groups at every infinite place ([[d-rh2-definite]]).
- Each genus holds only finitely many lattice classes with finite stabilizers ([[t-rh2-class-number]]), turning automorphic forms into finite tuples of vectors.
- A theta series sums Gaussians over a lattice; its $n$-th derivative probes vectors near radius $\sqrt{n/2\pi}$ ([[eq-rh2-theta-radius]]).
- A theta lift is a finite matrix whose entries become algebraic after dividing by the Chowla-Selberg period $\Omega$ ([[d-rh2-theta-lift]], [[t-rh2-algebraic]]), and $\log \Omega$ carries the exact constant $\Re(L'/L)(1, \chi_K)$ that will cancel against the non-split primes.
:::
