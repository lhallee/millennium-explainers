# Riemann Hypothesis: outline of the compressed page

The main session owns this file. It fixes the curriculum for chapters 31 to 43. Written 2026-12-22, before the chapters.

**The page in one sentence.** One covolume is squeezed from both sides, the main terms cancel exactly, and a chain of
$m \approx \sqrt x$ theta lifts leaves an error of $1/m = x^{-1/2}$ in the count of primes.

## Rules for every chapter

- Facts, numbers, and citations come from `notes/source-digest.md`, symbols from `NOTATION.md`, and figures from `notes/figure-brief.md`. Anything that is ours goes in `notes/framing.md`.
- A chapter opens with a `plain` box and closes with `recap`. Each theorem card gives statement, plain, why, idea, proof or sketch, and used.
- Published inputs are stated, credited, and illustrated, not proved. A chapter says which of its cards are proved in full (F), sketched (S), or stated (I).
- Lean names are from the readable edition and paths start at `src/`. Zhou's `Data.` names belong to the compact edition and are labeled so.
- Card ids start with `t-rh2-`, `d-rh2-`, or `l-rh2-`. Figure ids start with `f-rh2-`.
- Masullo's draft appears in chapter 43 only.
- Chapter files 01 to 26 stay in the repository as retired material. New chapters do not link to their ids.

## Curriculum at a glance

| Slug | Id | Part | Needs | Figures |
| --- | --- | ---: | --- | ---: |
| `31-the-error-in-counting-primes` | `prime-count-error` | 1 | none | 1 |
| `32-zeta-and-its-zeros` | `zeta-and-zeros` | 1 | `prime-count-error` | 2 |
| `33-one-side-is-enough` | `one-side-enough` | 1 | `zeta-and-zeros` | 2 |
| `34-stepanov-over-finite-fields` | `stepanov-blueprint` | 2 | `zeta-and-zeros` | 2 |
| `35-landau-endgame-in-windows` | `landau-windows` | 2 | `one-side-enough` | 1 |
| `36-one-integer-two-sizes` | `two-sizes` | 2 | `prime-count-error`, `stepanov-blueprint` | 2 |
| `37-the-squeeze` | `the-squeeze` | 3 | `landau-windows`, `two-sizes` | 2 |
| `38-spaces-lattices-theta` | `theta-spaces` | 3 | `the-squeeze` | 2 |
| `39-derivatives-that-count-primes` | `prime-derivatives` | 3 | `two-sizes`, `theta-spaces` | 3 |
| `40-the-chain-of-lifts` | `lift-chain` | 3 | `prime-derivatives` | 3 |
| `41-integral-forms-are-long` | `integral-long` | 3 | `lift-chain` | 1 |
| `42-cancellation-and-assembly` | `assembly` | 3 | `landau-windows`, `integral-long` | 2 |
| `43-compression-and-history` | `compression-history` | 4 | `assembly` | 1 |

## Part I: The question and the classical hinge

### 31-the-error-in-counting-primes: How far do the primes stray?

- **Sections.** `pce-staircase` The staircase of primes. `pce-weights` Why each prime is weighted by $\log p$. `pce-error` What square-root accuracy means. `pce-plan` The proof in one picture.
- **Cards.** `d-rh2-psi`, von Mangoldt weights and $\psi$ (F). `t-rh2-pnt`, prime number theorem (I, `Lib/Analytic/PrimeNumberTheorem`). `t-rh2-rh-error`, the hypothesis is equivalent to $\psi(x) - x = O(x^{1/2+\varepsilon})$ (S, finished in chapter 33).
- **Figure.** `f-rh2-prime-climb`.
- **Hands on.** The target, an error of size $\sqrt x$, and the one-paragraph plan: size against divisibility, repeated $m$ times.

### 32-zeta-and-its-zeros: The function that hears the primes

- **Sections.** `zaz-euler` One product, all primes. `zaz-continue` Past the line where the series stops. `zaz-strip` Zeros in the strip. `zaz-chorus` Zeros rebuild the staircase.
- **Cards.** `t-rh2-euler`, Euler product (F). `t-rh2-continuation`, continuation and functional equation from the theta series (S). `t-rh2-log-derivative`, a zero of order $n$ is a simple pole of $-\zeta'/\zeta$ with residue $-n$ (F). `t-rh2-statement`, the hypothesis itself (I, `riemannZeta_eq_zero_re` in `src/Main.lean`, `RiemannZetaZerosOnLine` in `src/Statements.lean`).
- **Figures.** `f-rh2-zeta-helix`, `f-rh2-zero-chorus`.
- **Hands on.** Zeros are poles, and a zero at $\beta + i\gamma$ contributes a wave of height about $x^\beta$.

### 33-one-side-is-enough: An upper bound suffices

- **Sections.** `ose-ramp` Replace the staircase with ramps. `ose-explicit` The error as a sum over zeros. `ose-landau` Why one side is enough. `ose-numbers` What the numbers look like.
- **Cards.** `d-rh2-ramp-count`, $S(x)$ and $G(x)$ (F). `t-rh2-explicit`, $G(x) = \log 2\pi - \sum_\rho x^\rho/(\rho(\rho-1)) + O(x^{-2})$ (S). `t-rh2-landau`, Landau's lemma: the transform of an eventually nonnegative function has a singularity at the real point of its abscissa (F). `t-rh2-one-sided-zeta`, if $G(x) \le x^\alpha$ for all large $x$ then $\zeta(s) \ne 0$ for $\Re s > \alpha$ (F).
- **Figures.** `f-rh2-ramp-error`, `f-rh2-offline-push`.
- **Hands on.** RH follows from an upper bound on one error. No lower bound is needed.

## Part II: The function-field blueprint and the windowed endgame

### 34-stepanov-over-finite-fields: Where this idea already worked

- **Sections.** `sbp-dictionary` Integers and polynomials. `sbp-frobenius` Points are fixed points. `sbp-stepanov` Vanish to high order, stay low in degree. `sbp-gap` What the integers lack.
- **Cards.** `t-rh2-hasse-weil`, $\lvert \#C(\FF_q) - q - 1\rvert \le 2g\sqrt q$ (I). `t-rh2-stepanov-count`, a nonzero function of degree $D$ that vanishes to order $\mu$ at $N$ points has $N \le D/\mu$ (F). `t-rh2-frobenius-free`, $h(\Frob P) = h(P)^q$ for $h$ over $\FF_q$, so conditions on $h(\Frob P)$ cost little degree (F).
- **Figures.** `f-rh2-frobenius-points`, `f-rh2-stepanov-dial`.
- **Hands on.** The budget $q/\mu + g\mu$, minimized at order about $\sqrt q$, and three missing parts: a Frobenius, a derivative, and a degree.

### 35-landau-endgame-in-windows: From a prime error to a zero-free half-plane

- **Sections.** `lew-remainder` The error for a class of primes. `lew-auxiliary` Choosing $\mathsf d$ to silence the twists. `lew-real-axis` Signs on the real axis. `lew-scales` Two scales, $x$ and $x_1$.
- **Cards.** `d-rh2-remainder`, $R_q(x)$ (F, `primeRemainder` in `New/Reduction/Zeros/PrimeError.lean`). `t-rh2-criterion`, the one-sided criterion: if for every prime $\mathsf d$ of a fixed class $R_{q_0}(x) \le x^{\alpha-1}$ for all large $x$, then no $L(s, \chi)$ modulo $q_0$ has a zero other than $s = 1$ with $\Re s > \alpha$ (F given the inputs, `LFunction_ne_zero_of_primeRemainder_le` in `New/Reduction/Zeros/Criterion.lean`). `t-rh2-twist-choice`, zero density gives a $\mathsf d$ with no twisted zero in the needed box (I, `Lib/Analytic/QuadraticTwist`). `t-rh2-pnt-window`, $R_q(y)$ is at most a negative power of $\log y$ (I, `eventually_abs_primeRemainder_le`).
- **Figure.** `f-rh2-landau-wall`.
- **Key step to spell out.** With the twists silent, the residue at $s$ is $n(s)/(\varphi(q_0)\,s(1-s))$, where $n(s)$ is the total order of the zeros there. At a real point between $\alpha$ and 1 it is nonnegative, and the upper bound allows only the opposite sign.
- **Hands on.** The single target of Part III, $R_{q_0}(x) \le x^{-1/2+\varepsilon}$ for all large $x$.

### 36-one-integer-two-sizes: Chebyshev's budget

- **Sections.** `ots-binomial` One number, two readings. `ots-divide-more` Divide $m$ times, save $m$ times. `ots-defects` Three defects of the factorial. `ots-wishes` What a better number must do.
- **Cards.** `t-rh2-chebyshev`, $\sum_{n < p \le 2n}\log p \le \log\binom{2n}{n} \le 2n\log 2$ (F). `l-rh2-multiplicity`, if a positive integer $N$ is divisible by $p^\mu$ for every prime of a set of weight $W$, then $\mu W \le \log N$ (F). `t-rh2-legendre`, $\log n! = \sum_r \Lambda(r)\lfloor n/r\rfloor$ (F).
- **Figures.** `f-rh2-binomial-tower`, `f-rh2-floor-ramp`.
- **Hands on.** The three defects: floors instead of ramps, only non-split primes seen, and a size that must match to the last main term.

## Part III: The compressed proof

### 37-the-squeeze: One covolume, two bounds

- **Sections.** `sqz-toy` Vectors in the plane. `sqz-three` Three theorems. `sqz-inequality` The main inequality. `sqz-map` Seven boxes.
- **Cards.** `l-rh2-hadamard-toy`, for independent integral vectors divisible by $c$, $c^{2n} \le \det(\text{Gram}) \le \prod_i \lvert v_i\rvert^2$ (F). `t-rh2-short`, Short forms (I here, chapters 39 and 40, `D.span_short_integralRamified_eq_top`, `D.indexLe_normalizedPoincare`). `t-rh2-enough`, Enough forms (I here, chapter 40, `D.enough_forms`). `t-rh2-long`, Integral forms are long (I here, chapter 41, `D.integral_forms_long`). `t-rh2-main`, $m\,\Rem \le n_E\,a\,(\log b)^5$ (F given the three, `star_inequality` in `New/Reduction/MainInequality.lean`).
- **Figures.** `f-rh2-hadamard-box`, `f-rh2-squeeze-press`.
- **Key step to spell out.** $\hmain - \text{errors} \le (\covol + 2\idx)/D_T \le \hmain - (n_F/D_T)\,m\,\Rem + \text{errors}$. The remainder lowers the ceiling, the floor does not move, and $n_F \ge D_T/2$.
- **Hands on.** The seven-box roadmap (credited to `zhou-2026`), used as the map for chapters 38 to 42.

### 38-spaces-lattices-theta: Where the lattice lives

- **Sections.** `tsp-hermitian` Spaces with finitely many symmetries. `tsp-classes` Finitely many lattices up to rotation. `tsp-theta` A theta series remembers a lattice. `tsp-lift` A lift is a matrix.
- **Cards.** `d-rh2-definite`, definite hermitian spaces over $E$ and their unitary groups (F). `t-rh2-class-number`, a genus has finitely many classes (I). `d-rh2-theta-lift`, the theta lift from $\UU(X)$ to $\UU(Y)$ as a finite matrix of theta derivatives (F in the model case). `t-rh2-algebraic`, the entries are algebraic after division by a power of the period (I, `Lib/CM/ChowlaSelberg` for the period).
- **Figures.** `f-rh2-theta-landscape`, `f-rh2-lift-matrix`.
- **Hands on.** Forms are vectors in a finite-dimensional space, and a lift is a matrix with number-theoretic entries.

### 39-derivatives-that-count-primes: Divisibility without floors

- **Sections.** `pdr-frobenius` A Frobenius for theta functions. `pdr-ramp` Ramps in place of floors. `pdr-lemniscate` Seeing it in a table. `pdr-size` The size of a long derivative.
- **Cards.** `t-rh2-frobenius-congruence`, $\theta(\pi_p z) \equiv \theta(z)^{q_p} \pmod{\pi_p}$ at a non-split prime (S, `exists_rescale_theta_eq_pow_mul_one_add_smul` in `New/Derivatives/FormalGroup/FrobeniusCongruence.lean`). `t-rh2-divisibility`, the long derivative is divisible to total depth $\sfin(a, \tau)$ (S, `New/Derivatives/Divisibility/Count.lean`). `t-rh2-size`, its size is at most $\sinf(a)$ (S). `t-rh2-slope`, the slope $p/(p^2-1)$ is attained (I, `New/Derivatives/Sharpness/BoundAttained.lean`).
- **Figures.** `f-rh2-frobenius-cells`, `f-rh2-lemniscate-ladder`, `f-rh2-fock-rings`.
- **Hands on.** One derivative repairs all three defects of chapter 36, but saves only once.

### 40-the-chain-of-lifts: Saving $m$ times

- **Sections.** `lch-tower` Climb by lifting. `lch-seesaw` The seesaw. `lch-short` Short forms. `lch-enough` Enough forms. `lch-length` Why the chain stops at $\sqrt x$.
- **Cards.** `t-rh2-seesaw`, the seesaw identity between the two chains (S, `D.seesaw_identity` in `New/UpperBound/Seesaw/SeesawIdentity.lean`). `t-rh2-short-proof`, Short forms, where divisibility accumulates once per lift (S). `t-rh2-enough-proof`, Enough forms, where a greedy choice of translates fills at least $1 - 4/b^2$ of the target (S, `New/Spanning`). `t-rh2-length`, the gain $x/m$ and the per-lift checks allow $m$ up to about $2\sqrt x$ (S, after `zhou-2026`).
- **Figures.** `f-rh2-lift-tower`, `f-rh2-seesaw-square`, `f-rh2-greedy-fill`.
- **Caution.** State the reason for $\sqrt x$ as the corrected one in the digest: two size checks inside Theorem 4, not a crude bound at the level prime.
- **Hands on.** The ceiling of the squeeze, with $m\,\Rem$ in it.

### 41-integral-forms-are-long: The floor

- **Sections.** `ilg-product` Every nonzero number balances. `ilg-twist` A good twist for each prime. `ilg-split` Splitting the volume lift by lift. `ilg-cost` What one lift costs.
- **Cards.** `t-rh2-product-formula`, $\sum_v \log\lvert \alpha\rvert_v = 0$ for nonzero $\alpha$ in a number field (F for $\QQ$, `HeightLe.nonneg_of_one`). `t-rh2-lattice-inequality`, covolume plus index is nonnegative when each prime has a twist with a unit determinant (S, `TwistedLattice.covolume_add_index_nonneg`). `t-rh2-volume-split`, the volume of the chain is the product of the volumes of its lifts (S, `D.heightLe_liftDeterminant_ratio` in `New/OneLift/LiftVolumeHeight.lean`). `t-rh2-denominators`, Selmer bounds of Ribet type clear the denominators of one lift (I). `t-rh2-long-proof`, Integral forms are long (S, `New/Determinant/Twist/LongForms.lean`).
- **Figure.** `f-rh2-place-balance`.
- **Hands on.** The floor of the squeeze, with the same $\hmain$ as the ceiling.

### 42-cancellation-and-assembly: Nothing left but the error

- **Sections.** `asm-ledger` Every main term meets its twin. `asm-half` Where the one half comes from. `asm-back` Back to the count at $x$. `asm-inputs` What is borrowed. `asm-theorems` Five theorems.
- **Cards.** `t-rh2-period-cancels`, $c_1$ cancels between the period and the expected divisibility (F as algebra, `jetSize_sub_mainPrimeSum_le`). `t-rh2-excess-cancels`, the $m$ excesses cancel against $a\log\mathsf N$ up to $32\,a\log b$ (F as algebra, `mul_jetSize_sub_mainPrimeSum_sub_le`). `t-rh2-remainder-bound`, $R_{q_0}(x) \le (64\varphi(q_0)+3)\,x^{-1/2+6\varepsilon}$ (F given `t-rh2-main`, `New/Reduction/OneSidedBound.lean`). `t-rh2-five`, the five theorems (F given the rest, `src/Main.lean`).
- **Figures.** `f-rh2-cancel-ledger`, `f-rh2-half-balance`.
- **Hands on.** The theorem, with a table that credits every published input to its authors.

## Part IV: Proof compression, verification, and historical context

### 43-compression-and-history: From seventeen million lines to seven boxes

- **Sections.** `cph-ladder` The same proof at five sizes. `cph-reader` Compressing for a reader. `cph-checks` What was checked, and by what. `cph-masullo` The other announcement of 2026-11-20. `cph-open` What the proof does not explain.
- **Cards.** `d-rh2-rate-distortion`, reader-relative compression (I, `zhou-2026`). No theorem of the proof is stated here.
- **Figure.** `f-rh2-compression-zoom`.
- **Compression.** About 17 million lines to about 300,000 (57 to 1) and about 76,000 (224 to 1), then 29,836 declarations to 113 theorems in 10 levels, then 7 boxes in 650 words. The last two describe the compact edition.
- **Checks.** Only those in the digest, each with who reports it. The digest's section 7 lists claims that need a source first.
- **Masullo.** Three or four paragraphs: the 940-page draft, its trace formula and its aim, its state by the author's own account, and the difference in kind, an identity there and an inequality here. No step of this page depends on it.
- **Open.** No Frobenius eigenvalue, no cohomological reading of the zeros, and general automorphic L-functions out of reach of the five theorems.

## Coverage of the seven boxes

| Box | Chapter |
| --- | --- |
| Short forms | 39 and 40 |
| Enough forms | 40 |
| Integral forms are long | 41 |
| The comparison | 37 and 42 |
| The number of layers | 40 and 42 |
| Back to the count at $x$ | 42 |
| One-sided criterion | 33 and 35 |
