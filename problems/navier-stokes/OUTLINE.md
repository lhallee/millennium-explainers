# Outline

The main session owns this file. It fixes the argument of the page, what each chapter must prove or report, and which figure carries which idea. Chapter authors follow `AUTHORING.md` for blocks and front matter, `NOTATION.md` for symbols, `notes/source-digest.md` for statements, `notes/framing.md` for pictures that are ours, and `notes/figure-brief.md` for figures.

## The page in one paragraph

A viscous fluid in three dimensions can stretch its own vortices, and its energy is too weak a quantity to stop that at small scales. The Clay problem asks whether this ever ends a smooth flow, and it allows an answer with a force, (C) and (D), or without one, against (A) and (B). Route one chooses a collapsing vortex, computes the force that it needs, and corrects the flow until that force is smooth. Route two uses no force. It looks for a flow that repeats itself at smaller and smaller scales, and shows that if one such pattern exists then smooth, finite-energy data follow it to a singularity. The first is a complete Lean theorem. For the second, Lean proves the implication, and the data that should feed it are not in the sources we read.

## Sources

| Key | What | Where | Read |
|---|---|---|---|
| `clay-navier-stokes` | Problem statement | `sources/navier-stokes/clay_navier_stokes_fefferman.pdf` | all 6 pages |
| `openai-ns-2026` | Forced Navier-Stokes, 166 pages | `sources/navier-stokes/openai_navier_stokes.pdf` | main theorem, strategy, localization, and statements cited here |
| `openai-euler-2026` | Unforced Euler, 57 pages | `sources/navier-stokes/openai_euler.pdf` | main theorem, Sections 1 and 2, and statements cited here |
| `openai-lean` | Lean proofs of both | `sources/navier-stokes/openai-ns` | README, metadata, final theorems, challenges |
| `alpoge-buckmaster-2026` | Unforced Navier-Stokes, 79 pages | `sources/navier-stokes/buckmaster-alpoge-ns/paper` | main theorems, Sections 1 to 7, and Appendices B and C as cited here |
| `alpoge-buckmaster-lean` | Lean implications | `sources/navier-stokes/buckmaster-alpoge-ns/lean` | READMEs, statement files, final theorems |

## The two routes

| | Route one | Route two |
|---|---|---|
| Authors | OpenAI | Alpöge and Buckmaster |
| Date on PDF | 2026-09-08 | 2026-11-20 |
| Force | smooth, compact support | none |
| Settles | (C) and (D) | not (A), not (B), so (C) and (D) too |
| Singular shape | collapsing vortex, slowly more slender | pattern that repeats at discrete scales |
| Speed | $\tau^{-1/2-h}$, $0<h<1/100$ | $\tau^{-1/2}$ |
| Main device | pulses that cancel the leftover stress | certified profile, then stability in $\Hdot^1$ |
| Lean | (C) and (D) outright | profile or cell data imply breakdown |
| Outside Lean | nothing | certificate and interval checker |

## Curriculum

All chapters are outlined and none is written.

| # | File | Chapter | Part | Needs | Figures |
|---|---|---|---|---|---|
| 1 | `01-the-equations` | The equations of a moving fluid | 1 | none | `ns-leray-projection` |
| 2 | `02-vorticity-and-stretching` | Vorticity and stretching | 1 | 1 | `ns-vortex-stretching`, `ns-bkm-clock` |
| 3 | `03-energy-and-enstrophy` | Energy and enstrophy | 1 | 2 | `ns-energy-enstrophy` |
| 4 | `04-clays-four-alternatives` | Clay's four alternatives | 1 | 1, 3 | `ns-clay-grid` |
| 5 | `05-scaling-and-supercriticality` | Why energy is not enough | 2 | 3 | `ns-scaling-phase` |
| 6 | `06-self-similar-blow-up` | A singularity seen through a zoom lens | 2 | 5 | `ns-self-similar-zoom`, `ns-discrete-self-similar` |
| 7 | `07-unforced-euler` | Euler without a force | 2 | 2 | `ns-packet-amplifier`, `ns-parent-child` |
| 8 | `08-the-force-is-the-residual` | Choose the flow, then find the force | 3 | 4, 5 | `ns-naive-force`, `ns-collapsing-core` |
| 9 | `09-pulses-and-a-smooth-force` | Pulses that make the force smooth | 3 | 8 | `ns-stress-cone`, `ns-pulse-life`, `ns-residual-ladder` |
| 10 | `10-from-profile-to-blow-up` | From a repeating profile to a real flow | 4 | 4, 6 | `ns-monodromy-spectrum` |
| 11 | `11-the-certificate` | The certificate | 4 | 10 | `ns-harmonic-cells`, `ns-interval-enclosure` |
| 12 | `12-two-routes-and-the-record` | Two routes and the record | 4 | 7, 9, 11 | `ns-three-routes`, `ns-lean-spine` |

The chapter `id` is the file name without its number, for example `the-equations`. Anchors start with the prefix given below. The brief fixes the figure count at 18 to 20, so chapters 1, 3, 4, 5, and 10 carry one figure each where `AUTHORING.md` asks for two to four. If a second is wanted there, add a static view of an existing module before inventing a new one.

**Reading paths.** The question only: 1 to 4. Route one: 1 to 5, 8, 9, 12. Route two: 1 to 6, 10 to 12. Euler: 1, 2, 7.

---

## Part I. The equations and Clay's four alternatives

### 1. The equations of a moving fluid

- **Prefix:** `eq-`. **Claim:** The equation is Newton's law for a fluid that cannot be compressed, and pressure is whatever keeps it so.
- **Sections:** velocity as a field; following a particle, $\partial_t+u\cdot\nabla$; viscosity as local averaging; pressure from $\Div u=0$; Leray projection and why pressure is nonlocal; what smooth and finite energy mean.
- **Results:** Card, Helmholtz-Leray splitting, with a proof by Fourier series on $\TT^3$. Pressure equation $-\Delta p=\sum_{i,j}\partial_i\partial_j(u_iu_j)-\Div f$, derived in steps.
- **Warning block:** A forced flow has $f\not\equiv0$. The word matters from here on.
- **Sources:** [clay-navier-stokes, eqs. (1) to (3)], [majda-bertozzi-2002].

### 2. Vorticity and stretching

- **Prefix:** `vort-`. **Claim:** In three dimensions a flow can amplify its own rotation, and if a smooth Euler flow ends, the amplification must be unbounded.
- **Sections:** curl as local spin; $\partial_t\omega+(u\cdot\nabla)\omega=(\omega\cdot\nabla)u+\nu\Delta\omega$ derived in steps; why $(\omega\cdot\nabla)u$ vanishes in 2D; the strained tube as an exact example; the criterion.
- **Results:** Card, Beale-Kato-Majda, with a `sketch`: the vorticity integral bounds $\nabla u$ up to a logarithm, and a Gronwall argument closes. Stated for Euler as in the source.
- **Careful:** Stretching can grow vorticity. It does not by itself prove blow-up.
- **Sources:** [beale-kato-majda-1984], [clay-navier-stokes, p. 3], [majda-bertozzi-2002].

### 3. Energy and enstrophy

- **Prefix:** `en-`. **Claim:** Energy is controlled for all time and enstrophy is not, and that gap is the whole difficulty.
- **Sections:** the energy identity $\frac{dE}{dt}=-\nu\norm{\nabla u}_2^2+\int f\cdot u$; the enstrophy identity $\frac{dZ}{dt}=\int\omega\cdot(\omega\cdot\nabla)u-\nu\norm{\nabla\omega}_2^2$; 2D as the solved case; weak solutions; how small a singular set must be.
- **Results:** Card, energy identity, with `proof`. Card, 2D regularity, with `sketch`. Card, Leray's weak solutions, with `sketch`. Card, partial regularity, statement and `sketch`.
- **Careful:** A singular set of parabolic one-dimensional measure zero may still contain a point, and both routes blow up at a point.
- **Sources:** [leray-1934], [ladyzhenskaya-1969], [caffarelli-kohn-nirenberg-1982].

### 4. Clay's four alternatives

- **Prefix:** `clay-`. **Claim:** A forced breakdown proves (C) and (D). An unforced one also refutes (A) and (B).
- **Sections:** the data and force conditions; (A) and (B); (C) and (D); why bounded energy is part of (A) and (C); the logic between the four; which route aims at which.
- **Results:** Card, the four statements, quoted closely. Card, "not (A) implies (C), and not (B) implies (D)", with a one-line `proof` by taking $f\equiv0$. `warning`: the converse fails.
- **Aside:** The errata of the problem statement on periodic pressure.
- **Sources:** [clay-navier-stokes, pp. 1-2 and 6].

---

## Part II. Scaling, supercriticality, and unforced Euler

### 5. Why energy is not enough

- **Prefix:** `scale-`. **Claim:** In 3D, zooming in makes a flow cheaper in energy, so the energy bound gives no control at small scales.
- **Sections:** the symmetry $u_\mu=\mu u(\mu x,\mu^2t)$ checked term by term; energy scales as $\mu^{2-d}$; critical, subcritical, and supercritical; critical norms $L^3$ and $\Hdot^{1/2}$; stronger dissipation and the line $a=(d+2)/4$; Tao's averaged equation as a warning.
- **Results:** Card, scaling table, with `proof` by change of variables. Card, $L^3$ criterion, with `sketch`. Card, Tao's averaged blow-up, with `sketch`: an equation that keeps the energy identity and still blows up, so a proof of smoothness must use more than that identity.
- **Sources:** [tao-2016], [escauriaza-seregin-sverak-2003].

### 6. A singularity seen through a zoom lens

- **Prefix:** `self-`. **Claim:** A flow that is still in the moving frame is a singularity in ours, but the frame cannot be completely still.
- **Sections:** Leray's proposal; the profile equation derived from the ansatz in steps; decay of the profile and Type I bounds; why exact self-similarity fails; one scale factor in place of all; the same frame with a slightly slender core.
- **Results:** Card, no self-similar blow-up in $L^3$ or in $L^p$, $3<p<\infty$, with `sketch`. Card, discretely self-similar profile, definition with its symmetry.
- **Hand-off:** Route one leaves exact self-similarity by the exponent $h$ and by a force. Route two leaves it through periodic motion in $s$.
- **Sources:** [leray-1934, §20], [necas-ruzicka-sverak-1996], [tsai-1998, Theorems 1 and 2], [chae-wolf-2017], [bradshaw-tsai-2017, Open Problem 5.1], [alpoge-buckmaster-2026, §1.1].

### 7. Euler without a force

- **Prefix:** `euler-`. **Claim:** With no viscosity and no force, waves inside waves can make smooth data singular in finite time.
- **Sections:** what is and is not claimed; a high-frequency packet has small velocity and large gradient; the packet equations; the pressure obstacle and the one-sided shape; handing the frame to the child; summing the generations.
- **Results:** Card, Euler blow-up, with an account of the proof in five steps. Example: $M=\mathrm{diag}(-1,-b,1+b)$ solved by hand.
- **Lean:** `Euler.exists_compact_smooth_euler_singularity`, `Euler/Solution.lean`.
- **Careful:** This is not a Clay statement and is not used by either Navier-Stokes proof on this page.
- **Sources:** [openai-euler-2026, Theorem 1.1, §2, Propositions 3.1 and 4.1], [elgindi-2021], [cordoba-martinez-zoroa-2023].

---

## Part III. Route one: breakdown with a smooth force

### 8. Choose the flow, then find the force

- **Prefix:** `res-`. **Claim:** Any flow solves the forced equation, so the problem becomes one of making the required force smooth.
- **Sections:** the residual; a naive swirl and its exploding force; the collapsing vortex and its two lengths; the budget of speed, volume, energy, and dissipation; three regions, core, annulus, and heat exterior; where a stress is left over.
- **Results:** Card, Theorem 1.1, stated in full with the word "forced". Card, Theorem 3.1, the local field, in words and symbols. Remark, the threshold $h<1/6$, marked as ours.
- **Careful:** The fluid starts at rest. All of the motion comes from the force.
- **Sources:** [openai-ns-2026, Theorem 1.1, §3, Theorem 4.6].

### 9. Pulses that make the force smooth

- **Prefix:** `pulse-`. **Claim:** Short-lived waves supply the missing stress, and repeated correction leaves a force that is smooth through the singular time.
- **Sections:** averages of oscillations act as a stress; the cone of stresses that waves can supply; the life of a pulse; pulses that are exactly divergence-free; the four-step correction cycle; cutting off in space and time; bounded energy; comparison with a supposed global solution; the torus; the Lean check and Comparator.
- **Results:** Card, stress cone, with `sketch`. Card, correction cycle, Proposition 9.6, with `sketch`. Card, energy bound, Lemma 10.4, with `proof`. Card, comparison, Lemma 10.5, with `sketch`. Card, Corollary 10.6, statement (D).
- **Lean:** `NavierStokes.Comparator.navier_stokes_breakdown_R3` and `NavierStokes.Comparator.navier_stokes_breakdown_periodic`, `NavierStokes/ComparatorSolution.lean`. Say what Comparator compares, that a second kernel is enabled, and that the formal (C) does not record the zero datum.
- **Sources:** [openai-ns-2026, §§4-10], [openai-lean], [daneri-szekelyhidi-2017], [craik-criminale-1986], [cordoba-martinez-zoroa-zheng-2026].

---

## Part IV. Route two: blow-up without a force, and the road to acceptance

### 10. From a repeating profile to a real flow

- **Prefix:** `prof-`. **Claim:** If one repeating profile exists, then some smooth, compactly supported, unforced flow follows it to a singularity.
- **Sections:** the hypothesis, in a visible box; cutting the profile to finite energy; the frame in which $\Hdot^1$ contracts; the return map over one period; finitely many directions to steer; the fixed-point argument; the torus as a very large box; the rate $(1-t)^{-1/4}$.
- **Results:** Card, Theorem 1.1, headed "Given a profile". Card, spectrum of the return map, Lemmas 4.4 and 4.5, with `proof` of the compact-perturbation step. Card, Propositions 2.1 and 2.2, with `sketch`.
- **Lean:** `Breakdown.breakdown_on_space` and `Breakdown.breakdown_on_torus`, stated in `Challenge.lean` and proved in `Solution.lean`. Show the hypothesis `PeriodicSimilarityProfileExists` beside the name.
- **Sources:** [alpoge-buckmaster-2026, §§1-6].

### 11. The certificate

- **Prefix:** `cert-`. **Claim:** A good enough approximate profile forces a true one nearby, and "good enough" can be checked by a finite computation.
- **Sections:** finding a candidate in floating point; from small residual to true solution, in one dimension and then for the profile; the coercive estimate; harmonics in angle and time; cells in the quarter plane; assembling cells along a tree; interval arithmetic; the fractional variant; what has been released.
- **Results:** Card, Theorem 7.1, with `sketch`. Card, Corollary 7.2, headed "Given a certificate". Card, Proposition B.14, with `sketch`. Example, the interval proof that $x^2-x+0.3>0$.
- **Lean:** `Breakdown.extended_certificate_orbit`, stated in `ExtendedCertificateChallenge.lean`, and `Breakdown.CellLayerSystem.breakdownOnSpace_of_cell_system_condition`, stated in `CellLayerTheorems.lean`. Both files carry an intentional `sorry`, and both proofs are in `Solution.lean`. Propositions B.1 and B.4 are proved only in the formalization.
- **Warning block, required:** The certificate and the 128-bit Arb and FLINT checker are not in the public repository that we read. The paper prints a hash. The Lean package patched on November 20 was not rebuilt when the repository was assembled.
- **Sources:** [alpoge-buckmaster-2026, §7 and Appendices B and C], [alpoge-buckmaster-lean], [johansson-2017], [gomez-serrano-2019].

### 12. Two routes and the record

- **Prefix:** `rec-`. **Claim:** The two results answer different questions, and they stand at different points on the road to acceptance.
- **Sections:** three singular flows side by side; forced against unforced, once more, with (A) to (D); what each Lean chain rests on; a ledger of what is checked, by whom, and what is missing; dates; what would close the gap; what remains to be asked.
- **Results:** No new theorem. A comparison table and a ledger built from Sections 1 and 8 of the digest.
- **What would close the gap for route two:** release of a file with the printed hash, release of the checker, an independent run, a rebuild of the patched Lean package, and review by specialists. For route one, independent review of the statement and of the paper.
- **Dates:** One neutral paragraph from Section 9 of the digest. No account of priority.
- **Recap:** Four lines, one per Part.
- **Sources:** all six primary sources.

---

## Rules for every chapter

1. Open with `plain` and end with `recap`. A reader of the `plain` blocks alone should be able to retell the page.
2. Write "forced" or "unforced" in every statement about breakdown.
3. In route two, put the hypothesis in the heading of the card and not in a note below it.
4. New results get a `proof` or the most complete account that we can support, plus the Lean name. Earlier results get a `sketch` and a citation.
5. Cite a theorem, section, or page only if the digest lists it or the author has opened the source.
6. Every caption makes one claim. A toy model is called a toy in its caption.

## Acceptance checks

- The build passes with no broken citation, anchor, or `needs` entry.
- A search for "blow-up" and "breakdown" finds "forced", "unforced", or an equation name in the same sentence or the one before.
- The warning of chapter 11 also appears in short form in chapter 12 and in the lede.
- Each figure passes the checks at the end of the figure brief.
- Before release, open both repositories again and update the ledger if the certificate, the checker, or a rebuild has appeared.
