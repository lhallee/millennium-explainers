---
id: lift-chain
title: "The chain of lifts: saving $m$ times"
part: 3
summary: After this chapter you can follow how a seesaw identity turns a chain of $m$ lifts into a composite lift carrying $m$ copies of the prime divisibility, prove that a greedy choice of translates spans almost the entire target space, and explain the exact reason the chain length $m$ stops near $2\sqrt x$.
needs: [prime-derivatives]
---

::: plain
One long derivative gave us the right prime sum with ramps instead of floors, but its error was still of size $1$, not $x^{-1/2}$. To divide the error by $m$, we compose $m$ theta lifts in a row, each enlarging the hermitian space by a fixed step and collecting one more copy of the same divisibility. A seesaw identity turns that chain into a composite lift we can bound directly, a second-moment argument guarantees that the short forms fill almost the whole target space, and two size checks in the lower bound set the ceiling $m \approx \sqrt x$.
:::

Remember the two-line trick in [[ots-divide-more]]: if one positive integer is divisible by $p^\mu$ instead of $p$ for every prime in a set of weight $W$, then $\mu W \le \log N$, so dividing by $\mu$ shrinks the bound by a factor of $\mu$. In chapter 39 we achieved $\mu = 1$ (with exact ramps and matching main terms). This chapter achieves $\mu = m$, completing boxes 1, 2, and 5 of Zhou, Terzopoulos, and Wu's roadmap [@zhou-2026].

## Climb by lifting {#lch-tower}

Recall the two chains of totally definite hermitian spaces over $E$ from [[notation]]:
- The *first chain* $X_0 \subset X_1 \subset \dots \subset X_m$, where $X_j$ has rank $n_j = N_0 + j(t + 1)$.
- The *second chain* $Y_0 \subset Y_1 \subset \dots \subset Y_m$, where $Y_j$ has rank $r + jt$.

Look at the ranks at the top ($j = m$) using $N_0 = r + 1 - m$ and $t = 5r$ from `grh-lean`:
$$
\rank X_m \;=\; (r + 1 - m) + m(t + 1) \;=\; r + mt + 1 \;=\; \rank Y_m + 1.
$$ {#eq-rh2-top-rank}
The top space $Y_m$ sits inside $X_m$ as a subspace of codimension $1$. (`grh/GUIDE.md` records that $Y_m \subset X_m$ is definite of rank $n_m - 1$, and that $Y_0$ is formed from $X_0$ by adding $\varrho$ hyperbolic planes and one line of norm $-\mathsf N$, with $m = 2\varrho + 2$.)

Start from a *source form* $f$ on $\UU(X_0)$ of weight $(a, 0, \dots, 0)$ at the $a$-places (and ramified at $\pi_{\mathsf N}$, meaning its average under scaling at each prime dividing $\pi_{\mathsf N}$ vanishes). There are two ways to carry $f$ to $\UU(Y_m)$:
1. **Bottom-then-climb:** Map $f$ from $X_0$ to the target space $Y_0$ via a Poincaré series $\mathcal{P}$ (projected onto good forms by $e_0$, and normalized by $c_B c_{\mathrm{ss}}^{-1} \#\overline G$), and then push up the $Y$-chain $Y_0 \to Y_1 \to \dots \to Y_m$ by $m$ theta lifts $\Theta_\vartheta$. This gives the family of lifted vectors whose covolume we want to bound.
2. **Climb-then-restrict:** Push $f$ up the $X$-chain $X_0 \to X_1 \to \dots \to X_m$ by $m$ theta lifts (each increasing the rank by $t + 1$ and differentiating at the $a$-places with weight shifting by $\Delta = 2r^8$ per lift), and then *restrict* the resulting form on $\UU(X_m)$ to the codimension-$1$ subspace $\UU(Y_m)$.

:::: figure {#f-rh2-lift-tower viz="rh2-lift-tower" height="500"}
Each lift enlarges the space by one step and collects the same divisibility once more, so $m$ lifts collect it $m$ times.

```vizspec
Purpose: show the ascending tower of definite hermitian spaces X_0 -> X_1 -> ... -> X_m accumulating one gold divisibility token per lift (model toy).
Scene: 3D stack of translucent teal lattice slabs rising in perspective, each wider than the slab beneath it by a constant step (representing +t+1 rank). A glowing beam travels from the base slab X_0 up through each slab to X_m. At every floor, one gold token drops off onto a side stack measuring total divisibility m * s_fin.
Controls: drag the top slab handle to set m from 1 to 16; play button sends the beam climbing floor by floor.
Motion: adding a floor unfolds the next slab upward, and the beam deposits tokens sequentially with eased timing.
Reader takeaway: stacking m lifts multiplies the prime divisibility by m.
```
::::

## The seesaw {#lch-seesaw}

The two paths from $X_0$ to $Y_m$ agree up to a constant because of a classical identity in the theta correspondence called a *seesaw*. Take one joint theta kernel on $X \otimes Y$. Integrating it first along one variable gives the composition through one corner of a square, and integrating first along the other variable gives the composition through the opposite corner. Fubini's theorem says that the two orders agree.

Think of a rectangular grid of spaces indexed by $0 \le i, j \le m$, with the $X$-side running along the bottom/right edge and the $Y$-side running along the left/top edge. Flipping one $1 \times 1$ square trades a step of lift followed by restriction (or transposed lift) for the same step in the opposite order, up to a fixed nonzero constant. Turning $m^2$ squares one by one (`D.exists_transfersPeriods_first_last`) carries one boundary path across the whole grid to the other.

::::: card {#t-rh2-seesaw kind="theorem" title="The iterated seesaw identity equates the two chains from $X_0$ to $Y_m$" source="grh-lean"}
:::: statement
On ramified source forms $f$ on $\UU(X_0)$, there is a single nonzero constant $c_{\mathrm{ss}}$ (independent of the twist $\vartheta$) such that
$$
\Theta_\vartheta \circ e_0 \mathcal{P}(f) \;=\; c_{\mathrm{ss}} \cdot \operatorname{CompositeLift}_\vartheta(f),
$$ {#eq-rh2-seesaw}
where $\Theta_\vartheta$ is the lower chain $Y_0 \to \dots \to Y_m$ and $\operatorname{CompositeLift}_\vartheta(f)$ is a finite linear combination of chains $X_0 \to \dots \to X_m$ restricted to $Y_m$ (and multiplied by conjugates of $\bar\pi_{\mathsf N}$).
::::
:::: plain
Instead of trying to measure the divisibility of a Poincaré series followed by $m$ lifts directly, the seesaw lets us replace it with a composite lift climbing $X_0 \to \dots \to X_m$ and restricting to $Y_m$. The conversion factor $c_{\mathrm{ss}}$ is the same nonzero number for every twist $\vartheta$.
::::
:::: why
On the right-hand side, each of the $m$ lifts is an ordinary theta-lift matrix of chapter 39, so its prime divisibility multiplies by $m$ and its Fock-space size is bounded directly. Dividing by $c_{\mathrm{ss}}$ in the normalized Poincaré series $\mathfrak p = c_B c_{\mathrm{ss}}^{-1} \#\overline G \cdot e_0\mathcal{P}$ cancels $c_{\mathrm{ss}}$.
::::
:::: idea
Apply Fubini's theorem to a dual pair inside a larger symplectic/unitary group $m^2$ times, flipping monotone paths across an $m \times m$ grid of spaces one square at a time.
::::
:::: sketch {source="grh-lean" loc="src/New/UpperBound/Seesaw/SeesawIdentity.lean"}
Proved as `D.seesaw_identity` in `src/New/UpperBound/Seesaw/SeesawIdentity.lean` (compact edition: `Data.seesaw`, section 2.1). As `grh/GUIDE.md` notes carefully, the seesaw theorem itself does not assert that either side is nonzero; nonvanishing comes from the spanning theorem [[t-rh2-enough-proof]] below.
::::
:::: lean {decl="D.seesaw_identity" file="src/New/UpperBound/Seesaw/SeesawIdentity.lean"}
Equates the lower chain applied to a Poincaré series with $c_{\mathrm{ss}}$ times the composite lift on ramified source forms, with a single $c_{\mathrm{ss}} \ne 0$ uniform across all twists $\vartheta$.
::::
:::: used
Turns the upper-bound problem of [[t-rh2-short]] into bounding the size and divisibility of the composite lift right below.
::::
:::::

:::: figure {#f-rh2-seesaw-square viz="rh2-seesaw-square" height="480"}
Turning one square at a time carries one chain of lifts into the other without changing the integral.

```vizspec
Purpose: show how flipping m^2 unit squares transforms the lower path (Poincare then Y-chain) into the upper path (X-chain then restrict) without changing the composite integral (model toy).
Scene: flat isometric m x m grid of nodes representing intermediate hermitian spaces. One path starts at bottom-left, moves along the left/top edges (teal), and the other along the bottom/right edges (gold). Flipped unit squares are softly shaded in violet. A numeric readout shows the conserved integral value and the turn count out of m^2.
Controls: drag any concave/convex corner vertex across its unit square to flip the cell; slider m from 2 to 8; auto-sweep button.
Motion: flipping a cell smoothly hinges like a turning page while the turn counter increments and the conserved value stays unchanged.
Reader takeaway: m^2 local seesaw commutations carry the Y-chain into the X-chain.
```
::::

## Short forms {#lch-short}

Once the seesaw hands us $\operatorname{CompositeLift}_\vartheta(f)$, we measure two numbers: how *divisible* it is by primes $p \le a$ (from `New/UpperBound/Divisibility/`, compact `Data.exists_indexDvd_Bmu_divisible`), and how *big* its squared norm is at every complex embedding (from `New/UpperBound/Size/ShortColumns.lean`, compact `Data.weylNormSq_Bmu_le` and `norm_schurJet_le`).

At each of the $m$ lifts $X_{j-1} \to X_j$, the theta kernel acts at the $a$-places with derivative order shifted by the gap $\Delta = 2r^8$ (so lift $j$ has weight $\kappa_j(\tau) = \kappa(\tau) + (j + 1/2)\Delta$). Applying [[t-rh2-divisibility]] at every lift collects $m$ copies of $\sfin(a, \tau)$, minus the tiny loss from the exceptional primes (inert primes $p \not\equiv \pm 1 \pmod m$ where a place $-p^e$ happens to be an $a$-place with odd $e$ and $p^{e-1} < m$, which are accounted for by `D.IsExceptional` and `D.IsMarked`).

To extract those prime powers cleanly across *all* twists simultaneously, we define the gain exponent at each prime $\ell$ as $g_\ell = \lfloor \text{gain}_\ell - \text{error}_\ell \rfloor$ (`D.gainExponent`) and multiply by the normalizing constant
$$
c_B \;=\; \prod_\ell \ell^{-g_\ell}.
$$ {#eq-rh2-cb}
Because we divide out every prime power $\ell^{g_\ell}$ that divides the composite lift, the normalized vector $\Theta_\vartheta(\mathfrak p f)$ remains integral at every prime $\ell$ (up to the small denominator index $\idx_{\mathrm{short}}$ controlled by `D.indexLe_normalizedPoincare`), while its archimedean squared norm is multiplied by $c_B^2$.

::::: card {#t-rh2-short-proof kind="theorem" title="The composite lift yields the upper bound with $-m\,\Rem$ inside" source="grh-lean"}
:::: statement
Normalizing by $c_B$ and multiplying by the $m$ copies of the derivative size $\sinf$ and divisibility $\sfin$ yields, for every short family of $n_F$ linearly independent normalized Poincaré forms,
$$
\frac{\covol_{\mathrm{short}} + 2\idx_{\mathrm{short}}}{D_T}
\;\le\; \hmain - \frac{n_F}{D_T}\,m\,\Rem + n_E a (\log b)^4 + 20\log(1 + 2b^2)\,n_E a (\log b)^3.
$$ {#eq-rh2-short-full}
Here $\Rem$ is the sum over all $a$-places $\tau$ of the actual prime sum $\sfin(a, \tau)$ minus its expected main value $s_{\mathrm{main}}$.
::::
:::: plain
Because $m$ lifts multiply the actual prime divisibility by $m$, dividing out the *expected* prime divisibility shrinks the short vectors by an extra factor of $e^{-m\,\Rem/2}$ each. Squaring those lengths and averaging over the $D_T$ dimensions pulls the covolume ceiling down by $(n_F/D_T)\,m\,\Rem$.
::::
:::: why
This proves [[t-rh2-short]], supplying the entire ceiling plate of the squeeze press ([[f-rh2-squeeze-press]]).
::::
:::: idea
Apply Hadamard's inequality to the Gram matrix of the short vectors (completed with auxiliary forms for the remaining $D_T - n_F$ dimensions). The $n_F$ short vectors carry the saving $-m\,\Rem$ from $c_B$, and the $D_T - n_F$ auxiliary vectors carry only the shared baseline $\hmain$.
::::
:::: sketch {source="grh-lean" loc="src/New/Reduction/ShortAndEnough.lean"}
Combines `Data.weylNormSq_Bmu_le`, `Data.exists_indexDvd_Bmu_divisible`, and `TwistedLattice.covolumeLe_of_normSqAt_le` (`New/Reduction/Lattices/`). The size error per dimension is $n_E a (\log b)^4$, and the doubled denominator index error is $20\log(1 + 2b^2)\,n_E a (\log b)^3$. Note that the prime-level factor $\log \mathsf N$ inside the size bound pays for the $m$ weight-shift excesses, as chapter 42 verifies line by line.
::::
:::: lean {decl="D.span_short_integralRamified_eq_top, D.indexLe_normalizedPoincare" file="src/New/Reduction/ShortAndEnough.lean"}
Together establish the spanning property of the short ramified source forms and the index bound for the normalized Poincaré series (compact edition: `Data.short_forms`).
::::
:::: used
Supplies the ceiling in [[t-rh2-main]] (chapter 37) and the exact terms cancelled in chapter 42.
::::
:::::

## Enough forms {#lch-enough}

How do we know that the normalized Poincaré series $e_0 \mathcal{P}(f)$ do not all land in a tiny subspace of the target forms (or even equal zero, since the seesaw alone did not prove nonvanishing)?

The answer comes from a *second moment*. Take a family of translates $\{v_g\}$ of Poincaré series in the target space, which has dimension $D_T$, indexed by elements $g$ of a finite group acting transitively on the local data. Suppose the family satisfies a Petersson-type second-moment bound, so that for every unit vector $u$ the average of $\lvert\langle u, v_g\rangle\rvert^2$ over the translates is the same number up to a small relative error. Then the vectors $v_g$ are nearly isotropic, meaning that no direction is favored or missed.

Now build a basis *greedily*. Start with the empty span $U_0 = \{0\}$. At step $k$, pick the translate $v_{g_k}$ whose projection onto the orthogonal complement $U_{k-1}^\perp$ has the largest squared norm, and add it to $U_{k-1}$. Suppose after choosing $n_F$ vectors, the remaining orthogonal subspace $U^\perp$ still had dimension $d_\perp = D_T - n_F$. Because every remaining vector $v_g$ has tiny projection onto $U^\perp$ (at most the average norm times a small overlap factor), summing the squared projection over an orthonormal basis of $U^\perp$ bounds $d_\perp$ from above.

::::: card {#t-rh2-enough-proof kind="theorem" title="Greedy selection of Poincaré translates fills at least $1 - 4/b^2$ of the target space" source="grh-lean"}
:::: statement
Using the Bessel-function and unfolding estimates for the second moment of Poincaré translates (`New/Spanning/`), the span of the short family has dimension $n_F$ satisfying
$$
n_F \;\ge\; \left(1 - \frac{4}{b^2}\right) D_T \;\ge\; \frac{D_T}{2}.
$$ {#eq-rh2-enough-full}
::::
:::: plain
Because translates of the Poincaré series point in nearly every direction with almost equal weight, picking them greedily fills all but a $4/b^2$ sliver of the target space. For large $b$, that is vastly more than the $1/2$ needed by the squeeze.
::::
:::: why
This proves [[t-rh2-enough]] and also defeats the nonvanishing worry left open by [[t-rh2-seesaw]]: a space filled to $1 - 4/b^2$ cannot be zero.
::::
:::: idea
Compare the trace of the projection onto the uncovered subspace $U^\perp$ against the maximum single-vector projection. If a unit vector $u \in U^\perp$ existed with large average overlap $\sum_g \lvert \langle u, v_g \rangle \rvert^2$, then by averaging some single $v_g$ would have large overlap with $u$, contradicting the greedy stop condition.
::::
:::: sketch {source="grh-lean" loc="src/New/Spanning/SecondMoment.lean"}
The unfolding computation writes the second moment as a diagonal main term plus off-diagonal orbital terms bounded via Bessel-function estimates (`New/Spanning/Bessel.lean`, `Unfolding.lean`, `RemainingTerms.lean`, `MainTerm.lean`). Those bounds show the translates are spread (`D.isSpread_goodPoincare`), yielding $n_F / D_T \ge 1 - 4/b^2$ (`D.enough_forms`).
::::
:::: lean {decl="D.enough_forms" file="src/New/Reduction/ShortAndEnough.lean"}
Certifies that the short family covers the required majority of the target space (compact edition: `Data.enough_forms`).
::::
:::: used
Supplies $n_F / D_T \ge 1/2$ in [[t-rh2-main]] (chapter 37).
::::
:::::

:::: figure {#f-rh2-greedy-fill viz="rh2-greedy-fill" height="460"}
Choosing each translate to add the most new directions fills almost the whole space after few steps.

```vizspec
Purpose: illustrate the greedy covering step inside Theorem t-rh2-enough-proof (model toy on S^2).
Scene: dark translucent sphere representing the unit sphere of the target space. Each chosen translate lights a soft teal equatorial band or spherical cap representing the span directions it captures. Beside the sphere, a small curve tracks the uncovered fraction (starting at 1 and dropping rapidly toward 0, with a dashed line marking the target bound).
Controls: tap anywhere on the sphere to place a translate manually; button "Pick best" runs one greedy step; drag empty space to rotate.
Motion: adding a translate sweeps out its teal band, flashing bright on the newly covered area while the uncovered fraction drops.
Reader takeaway: greedy selection rapidly covers nearly the entire target space.
```
::::

## Why the chain stops at $\sqrt x$ {#lch-length}

The length of the chain sets the exponent in the final bound, so its limit deserves an explanation. In Alpöge's remark of 2026-11-20 [@alpoge-note], he wrote beside the chain length $\sqrt X$: "(And yet, what else could it be?)" And in the first version of their compression study, Zhou, Terzopoulos, and Wu [@zhou-2026] guessed a wrong reason for why $m$ stops near $\sqrt x$ (blaming a crude bound at the level prime $\mathsf N$) before catching their mistake and tracing it to constraints in the code.

The gain comes from the main inequality [[eq-rh2-main]]:
$$
m\,\Rem \;\le\; n_E\,a\,(\log b)^5 \quad\Longrightarrow\quad \frac{\Rem}{n_E\,a} \;\le\; \frac{(\log b)^5}{m}.
$$
To make the prime error as small as possible, we want the chain length $m$ to be as *large* as possible. Something must stop us from choosing $m = x$ or even $m = x^{0.6}$, since zeta has zeros on $\Re s = 1/2$ and they rule out any saving better than $x^{-1/2}$.

Two separate mechanisms stop $m$ at order $\sqrt x$:
1. **The level size grows with $m$, while the base scales sit below $b$.** In the parameter table of `grh/GUIDE.md` (recorded in `source-digest.md`, section 3): $N_0 = r + 1 - m$, with $r \in [x^5, 3x^5]$, and $\log \mathsf N$ sits in $[m\log b, 30\,m\log b]$. Inside Theorem 4 (`D.integral_forms_long`, compact `Data.integral_forms_long`), the per-lift denominator clearing and volume bounds must fit inside the error budget `D.errorUnit` $= n_E a (\log b)^3$ divided by $m N_0$.
2. **Two per-lift size checks inside Theorem 4 grow like $m^2$ against $x$.** Specifically, as Zhou et al. [@zhou-2026] verified by reading the compact proof (box 5 of their root roadmap), the gain in the prime error improves like $1/m$, while the per-lift size conditions inside Theorem 4 require comparing terms of size proportional to $m^2$ against $x$ (so $m^2 \le 4x$, i.e., $m \le 2\sqrt x$). Choosing $m$ to be the least power of $2$ with $m \ge \sqrt x$ keeps $m \in [\sqrt x, 2\sqrt x]$, at the edge of what the checks allow.

::::: card {#t-rh2-length kind="theorem" title="The chain length $m$ is capped near $2\sqrt x$ by per-lift size checks in the lower bound" source="zhou-2026"}
:::: statement
Let $m$ be a power of $2$ satisfying $\sqrt x \le m \le 2\sqrt x$, with $r \in [x^5, 3x^5]$, $N_0 = r + 1 - m$, $t = 5r$, and $\log \mathsf N \in [m\log b, 30\,m\log b]$. Then all scale inequalities of `D.scale_inequalities` hold simultaneously, giving an error saving proportional to $1/m \le x^{-1/2}$. Raising $m$ beyond order $\sqrt x$ violates two per-lift size checks inside Theorem 4 (`Data.integral_forms_long`).
::::
:::: plain
You might wish to push the chain length $m$ past $\sqrt x$ to beat the Riemann Hypothesis, which is impossible because the zeros on the line $\Re s = 1/2$ forbid any error smaller than $x^{-1/2}$. Inside this proof, what halts $m$ at $\sqrt x$ is not a single obvious factor at the level prime $\mathsf N$, but two per-lift checks inside the lower-bound theorem whose costs grow like $m^2$ compared to $x$.
::::
:::: why
This is where the exponent $1/2$ comes from in this proof. The saving is $1/m$, evaluated at the largest permissible chain length $m \asymp \sqrt x$. (Chapter 42 plots the balance valley explicitly: a linear cost in $m$ balances at $m = \sqrt x$ and gives exponent $1/2$, while an unnormalized quadratic cost $m^2$ would stop at $m = x^{1/3}$ and give exponent $2/3$.)
::::
:::: idea
Track how $m$ enters every term of `star_inequality`. Each lift lowers the ceiling error share like $1/m$, while adding lifts forces the per-lift denominator and size budgets of Theorem 4 to clear larger $m$-dependent factors. Setting $m$ to the smallest power of $2$ above $\sqrt x$ maximizes the saving right up to the wall.
::::
:::: sketch {source="zhou-2026" loc="root roadmap, box 5"}
See `grh/GUIDE.md` section 3 (`D.scale_inequalities`, `New/Reduction/Data/Sizes.lean`) for the exact inequalities on $m, r, N_0, t, x, x_1, b, \mathsf M, \mathsf N$, and Zhou, Terzopoulos, and Wu [@zhou-2026] box 5 for the corrected identification of the two binding per-lift checks in Theorem 4.
::::
:::: used
Combined with the exact cancellation in chapter 42 to produce $R_{q_0}(x) \le (64\varphi(q_0) + 3)\,x^{-1/2 + 6\varepsilon}$.
::::
:::::

With the ceiling built ([[t-rh2-short-proof]]), the spanning fraction secured ([[t-rh2-enough-proof]]), and the chain length fixed at $m \in [\sqrt x, 2\sqrt x]$ ([[t-rh2-length]]), only one piece of the squeeze remains: the floor plate of [[t-rh2-long]]. That is chapter 41, "Integral forms are long."

::: recap
- Two chains of definite hermitian spaces climb to $Y_m \subset X_m$: $\rank X_m = \rank Y_m + 1$ ([[eq-rh2-top-rank]]).
- The iterated seesaw identity `D.seesaw_identity` ([[t-rh2-seesaw]]) swaps the Poincaré series plus $Y$-chain for a composite lift on the $X$-chain, with a single nonzero constant $c_{\mathrm{ss}}$ independent of the twist.
- The composite lift proves Short forms ([[t-rh2-short-proof]]), pulling the covolume ceiling down by $(n_F/D_T)\,m\,\Rem$.
- A second-moment estimate and greedy selection prove Enough forms ([[t-rh2-enough-proof]]), covering at least $1 - 4/b^2$ of the target space.
- Two per-lift size checks inside the lower-bound theorem stop $m$ near $2\sqrt x$ ([[t-rh2-length]]), fixing the saving $1/m = x^{-1/2}$.
:::
