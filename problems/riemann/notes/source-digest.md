# Source digest for the compressed proof (chapters 31 to 43)

Written 2026-12-22. Every fact below was read in the named file. Chapter writers take names, numbers, and citations
from here and do not restate a number from memory. Section 7 lists claims that no file in `sources/riemann/` supports.

## 1. The compressed Lean proof, `grh-lean`

Repository `lsernau/grh-lean`, commit `72fead102f663d5c7a407964a13dc0cf9d977207` of 2026-11-25, Lean v4.35.0, Mathlib
`56a005855ea17e0b0958f73ec801ae140b0a1679`, Apache 2.0, Copyright 2026 Anthropic, PBC. The proof is Levent Alpöge's,
with Claude, and the rewrite follows its method. `Statements.lean` and the names and types of the five theorems are
unchanged from his proof.

| Edition | Lines of code | Files |
| --- | ---: | --- |
| `grh`, readable | about 300,000 | `Lib` 495, `New` with `Main` and `Statements` 308 |
| `grh-compact` | about 76,000 | `Lib` 573, `New` 219 |

The five theorems, in `src/Main.lean`, with their propositions in `src/Statements.lean`:

1. `riemannHypothesis : RiemannHypothesis`
2. `riemannZeta_eq_zero_re : RiemannZetaZerosOnLine`
3. `LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf`
4. `LFunction_eq_zero_re : DirichletLZerosOnLine`
5. `LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine`

They cover every modulus $N \ge 1$ and every character. The last three say nothing about zeros with real part at most 0.

### The spine (readable edition, paths under `src/`)

| Step | Declaration | File |
| --- | --- | --- |
| Short forms | `D.span_short_integralRamified_eq_top`, `D.indexLe_normalizedPoincare` | `New/Reduction/ShortAndEnough.lean` |
| Enough forms | `D.enough_forms` | `New/Reduction/ShortAndEnough.lean` |
| Long forms | `D.integral_forms_long` | `New/Determinant/Twist/LongForms.lean` |
| Lattice inequality | `TwistedLattice.covolume_add_index_nonneg` | `New/Reduction/Lattices/TwistedLattice.lean` |
| Hadamard | `TwistedLattice.covolumeLe_of_normSqAt_le` | `New/Reduction/Lattices/` |
| Product formula | `HeightLe.nonneg_of_one` | `New/Reduction/Lattices/Heights` |
| Main inequality | `star_inequality` | `New/Reduction/MainInequality.lean` |
| Back to $x$ | `eventually_primeRemainder_le_rpow`, `grh` | `New/Reduction/OneSidedBound.lean` |
| Criterion | `LFunction_ne_zero_of_primeRemainder_le` | `New/Reduction/Zeros/Criterion.lean` |
| Seesaw | `D.seesaw_identity` | `New/UpperBound/Seesaw/SeesawIdentity.lean` |
| Frobenius congruence | `exists_rescale_theta_eq_pow_mul_one_add_smul` | `New/Derivatives/FormalGroup/FrobeniusCongruence.lean` |

### The squeeze

$$\hmain - \text{errors} \;\le\; \frac{\covol + 2\idx}{D_T} \;\le\; \hmain - \frac{n_F}{D_T}\,m\,\Rem + \text{errors}, \qquad n_F \ge D_T/2.$$

The remainder enters the upper bound. Integral forms being long gives the lower one. The result is `star_inequality`,
$m\,\Rem \le n_E\,a\,(\log b)^5$. Errors per dimension are $n_E a\log^4 b$ for size, $20\log(1+2b^2)\,n_E a\log^3 b$ for
the doubled index, and $3\,n_E a\log^4 b$ for the covolume.

What cancels, each with its declaration where it has one:

- the main amount, between the two bounds
- the gains at the primes $\ell$ against the logarithm of the normalizing constant
- $c_1$ between the period and the expected divisibility (`jetSize_sub_mainPrimeSum_le`)
- the excesses of the $m$ lifts against $a\log\mathsf N$, up to $32\,a\log b$ (`mul_jetSize_sub_mainPrimeSum_sub_le`)
- $\log x$, $\log x_1$, and $c_1$ in the return to $x$ (`totalRemainder_eq`)

### Data and sizes

- $q_0$ is a multiple of $18480 = 16\cdot3\cdot5\cdot7\cdot11$, and $\mathsf d \equiv q_0/2 - 1 \pmod{q_0}$, so $\mathsf d \equiv 7 \pmod 8$.
- $m$ is the least power of 2 with $m \ge \sqrt x$, so $m \le 2\sqrt x$. $r \in [x^5, 3x^5]$, $N_0 = r+1-m$, $t = 5r$.
- $(\log b)^{100} \le x$, $x^{10^6} \le x_1$, $x_1^{10^6} \le b$, $\log b \in [x^\varepsilon, x^\varepsilon + 1]$.
- Final bound: $R_{q_0}(x) \le (64\varphi(q_0) + 3)\,x^{-1/2 + 6\varepsilon}$. The exponent comes from $(\log b)^6/m$ with $\log b \le 2x^\varepsilon$.
- The code's letters `k, f, M, N, d, rem` are this page's $N_0, n_E, \mathsf M, \mathsf N, \mathsf d, \Rem$.

### Derivatives and divisibility

$\theta(\pi_p z) \equiv \theta(z)^{q_p} \pmod{\pi_p}$ at a non-split prime, with $q_p = p^2$ for inert $p$. If $p = \mathsf d$ then
$\pi_p = \sqrt{-\mathsf d}$. The slope of divisibility $p/(p^2-1)$ is attained (`New/Derivatives/Sharpness/BoundAttained`).

### Published inputs, from `Lib`

Artin reciprocity (`artin_reciprocity`), the holomorphic Lefschetz formula (`woods_hole`), Siegel-Weil and Rallis
(`Lib/SiegelWeil`), a trace formula (`Lib/Adelic/TraceFormula`), Chowla-Selberg (`Lib/CM/ChowlaSelberg`), Galois
representations of definite unitary groups (`Variety.Model.exists_galois_rep`), a bound for odd Tate-Shafarevich
length (`exists_length_shaOdd_le`), crystalline and linear Frobenius comparison
(`isCrystalline_and_linearFrob_rel`), and the prime number theorem (`Lib/Analytic/PrimeNumberTheorem`). Behrend's
theorem on sets without three-term progressions is in `New/Reduction/Data/Existence`.

### Checks its README reports

Both editions compile without `sorry` and use only `propext`, `Classical.choice`, and `Quot.sound`. The readable
export is accepted by the checkers nanoda, con-leche, and con-ron. Comparator accepted both editions. The compact edition
was replayed through the Lean kernel. The README also says "The proof has passed machine checks only" and that no
mathematician has read it through. Under Logan's decision of 2026-11-20 the page presents the proof as correct, and
chapter 43 states exactly which checks ran and who reports them.

## 2. Zhou, Terzopoulos, and Wu, arXiv:2612.13303

Our copy is version 2, stamped 16 Dec 2026, 39 pages. It analyzes the **compact** edition. Reader-facing material:
https://josephzz.github.io/Understanding-the-Riemann-Hypothesis-Proof/

### The seven boxes of the root roadmap

1. **Short forms** (Theorem 2, `Data.short_forms`). An upper bound. Divisibility accumulates once per lift, which brings the remainder in.
2. **Enough forms** (Theorem 3, `Data.enough_forms`). The short forms fill almost the whole target space.
3. **Integral forms are long** (Theorem 4, `Data.integral_forms_long`). A lower bound from the product formula.
4. **The comparison.** Hadamard against the lower bound. The main terms cancel.
5. **The number of layers, about $\sqrt x$.** The gain improves like $1/m$ and the per-lift costs of Theorem 4 grow like $m^2$ in the size checks, so $m$ is at most about $2\sqrt x$.
6. **Back to the count at $x$.** A two-scale identity and a window lemma.
7. **The one-sided criterion** (Theorem 1, `entireL_ne_zero_of_primeError_le`). Zero density picks $\mathsf d$, and Landau's lemma finishes.

### Compression

| Object | Size |
| --- | ---: |
| Declarations in the root closure | 29,836 |
| Theorems in the Breakdown | 113 |
| Levels | 10 |
| Detailed Proof, main text, words | 384,024 |
| Breakdown, words | 55,107 |
| Plain-words paragraphs, words | 7,266 |
| Root roadmap, words | 650 |

- The ratio 29,836 to 113 is about 264 to 1. The subtrees hold 1, 26, 18, and 67 theorems, plus the root.
- They pose the task as rate-distortion: minimize $\lvert c\rvert$ subject to $d(\mathrm{Dec}_B(c), x) \le \varepsilon$ for a reader $B$ (their letters, used only in chapter 43). The Breakdown has $\varepsilon = 0$ and the Roadmap has $\varepsilon > 0$.
- Checks on the Breakdown: 113 of 113 summaries sufficient, 113 of 113 rebuilt in Lean, 866 of 886 propositions and lemmas sufficient, 1,320 definitions match. On the roadmap: 168 items, 0 wrong, 57 loose.
- The readers were simulated by AI models. The paper says the result is not yet tested with people.
- 32 issues were found in names and docstrings, 6 of them load-bearing, none a logical error.
- Their own rerun: nanoda on 209,630 declarations without a type-checker error in 4.5 h, and leanchecker on all 794 modules in 3.1 h. They did not rerun Comparator.
- Their first explanation of why the chain stops near $\sqrt x$ was wrong, and they corrected it. The binding constraints are two per-lift checks inside Theorem 4.
- They mark as interpretation that the proof gives no Frobenius eigenvalue and no cohomological reading of the zeros.

### Units a chapter may cite (compact names)

`Data.seesaw` (2.1), `Data.weylNormSq_Bmu_le` (2.2), `Data.exists_indexDvd_Bmu_divisible` (2.3), `norm_schurJet_le`
(2.3.2.1), `exists_isFitFamily` (4.1), `denominatorLe_rowBudget` (4.1.3), `Data.volume_iota_eq_prod_liftVolume` (4.2),
`one_square` (4.2.1.1), `Data.heightLe_liftVolume_ratio` (4.3), `Data.crude_rows` (4.4).

## 3. The Rubinstein guide

"The Alpöge-Claude proof of the Riemann hypothesis explained for the Riemann zeta function", working draft of 21
November 2026, 164 pages, by Claude Fable 5.2, Codex Astra 6.2, and Gemini Carbon, at the behest of Michael O.
Rubinstein. It quotes its main inequality from the Lean proof and does not prove it.

| The guide | This page | Note |
| --- | --- | --- |
| $S(x)$, $G(x)$ | the same | $S(x) = \sum_{n\le x}\Lambda(n)(x/n-1)$ |
| $G(x) \le x^{1/2+\varepsilon}$ | $R_q(x) \le x^{-1/2+\varepsilon}$ | divide by $x$ |
| $\gamma$ | $\gamma_E$ | Euler's constant |
| $n$, $k$ | $r$, $N_0$ | ranks, by role only, since the sizes differ |
| two primes $q \equiv 3 \pmod 8$, $d \equiv 7 \pmod{16}$ | one prime $\mathsf d$ | different designs |
| window $[Y, Y^{3/2}]$ | an eventual bound in $x$ | different endgames |

**Do not merge the two designs.** The guide follows the original Lean proof. Chapters 35 to 42 follow `grh-lean`.

Numbers safe to print:

- $G(10^4) = 1.749$, $G(10^5) = 3.671$, $G(10^6) = 11.040$, $G(2\cdot10^6) = -12.268$, and $\log 2\pi = 1.838$.
- $G(x) = \log 2\pi - \sum_\rho x^\rho/(\rho(\rho-1)) + O(x^{-2})$, and $\sum_\rho 1/(\rho(1-\rho)) = 2 + \gamma_E - \log 4\pi = 0.0461\ldots$. On the hypothesis, $\lvert G(x) - \log 2\pi\rvert \le 0.0462\sqrt x$ up to the small last term.
- Lemniscate sine coefficients: $A_1 = 1$, $A_5 = -12$, $A_9 = 3024$, $A_{13} = -4390848$, $A_{17} = 21224560896 = 2^8\cdot3^6\cdot7^2\cdot11\cdot211$.

| $n$ | $p=3$ | predicted | $p=7$ | predicted | $p=11$ | predicted |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 17 | 6 | 6.4 | 2 | 2.5 | 1 | 1.6 |
| 49 | 19 | 18.4 | 7 | 7.1 | 4 | 4.5 |
| 101 | 37 | 37.9 | 14 | 14.7 | 9 | 9.3 |
| 201 | 75 | 75.4 | 29 | 29.3 | 18 | 18.4 |

The prediction is $np/(p^2-1)$. The exponent at the split primes 5 and 13 is 0 in all four rows.

- Ramp identity: $(a/p^h - w)_+ = w\,(x/p^h - 1)_+$ with $x = a/w$. For $a = 81$, $p = 3$, $w = 2$ the ramps sum to $25 + 7 + 1 = 33$ over all $h$, and to $26$ over the odd $h$ that an inert prime uses.
- $\sum_{p\ \mathrm{inert}} 2(a/p)\log p = a\log a + O(a)$, which matches $\log a!$.
- If the cost per lift stayed quadratic after normalization, the balance would be $m = x^{1/3}$ and the zero-free line would be $2/3$.

## 4. Alpöge's remark and the original Lean proof

- Four pages, released 2026-11-20. It calls the argument a "descendant of Stepanov's" and gives a timeline of 20 steps. On the chain length $\sqrt X$ it says "(And yet, what else could it be?)", and item 14 says "one would stop at 2/3 a priori".
- Item 8 is the iterated theta lift. Item 9 is the cancellation through Chowla-Selberg, Weyl, and the Siegel mass formula. Item 20 (2026-11-16) is the step to Dirichlet L-functions.
- The archive holds 175,187 Lean files (Lean 4.33.1). The Rubinstein guide gives "about 17 million lines".
- **Compression ratios.** 17,000,000 to 76,000 is about 224 to 1 (compact edition), and 17,000,000 to 300,000 is about 57 to 1 (readable edition). Write "about 220 times" only for the compact edition.

## 5. Holtz

O. Holtz, "The Riemann Hypothesis for humans", arXiv:2612.03144, 6 pages, 2026-11-30. We hold no copy. Zhou et al. report
that its plan agrees with theirs, and that it leaves its estimate (A) open and is conditional on it.

## 6. Masullo's draft

- "The Music of the Primes", draft of 2026-11-20, 940 pages. It aims at GRH for all number fields and unitary Hecke characters through a trace formula on the idele class group.
- The author says the introduction is unfinished and that writing is missing in several parts, and "The math is complete" (p. 6). Chapter 13, meant to state and prove the main theorem, is a stub.
- Theorem 5.2.1.1 is on p. 230. The Trace Formula, Theorem 12.5.1.1, is stated on p. 519 with its proof on p. 520.
- It proves an identity, not an inequality, and does not use Weil's criterion. See `masullo-digest.md`.

## 7. Claims with no source file here

These came with Logan's brief of 2026-12-22. A search of `sources/riemann/` found no support, so no chapter may print
one until a source is added and cited.

Update, 2026-12-22: `sources/riemann/verification_and_audit_notes.md` was added after that search. It supports three of
these claims, namely Andrew Sutherland's check, the lean4lean check, and the community audit of Masullo's Theorems
5.2.1.1 and 12.5.1.1. The other claims below still have no source.

- Checks of the Lean proof by the Lean FRO, the Mathlib community, Andrew Sutherland at MIT, and a group at Waterloo.
- A check with lean4lean. The files name nanoda, con-leche, con-ron, Comparator, and leanchecker.
- A community Lean audit that found gaps in Masullo's Theorems 5.2.1.1 and 12.5.1.1. The files confirm only what those theorems are and where they stand.
- 8 December 2026 as the date of arXiv:2612.13303. Our copy, version 2, is stamped 16 December 2026.
