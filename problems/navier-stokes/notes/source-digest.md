# Source digest

What each source states, in its own terms, with locations. Read on 2026-12-22. Chapters quote from here and check the source before they add a number. Neither Lean package was built for this digest. Statements about Lean come from reading and searching the files.

## 1. State of each claim

| Claim | Force | Paper | Lean | Outside Lean |
|---|---|---|---|---|
| Euler blow-up on $\RR^3$ | none | OpenAI Euler, Theorem 1.1 | unconditional theorem | nothing |
| (C) and (D) | smooth, compact support | OpenAI NS, Theorem 1.1 and Corollary 10.6 | unconditional theorems | nothing |
| Not (A), not (B) | none | Alpöge-Buckmaster, Theorems 1.1 and 7.1, Corollary 7.2 | implication from a profile or from cell data | certificate and its checker |

"Unconditional" describes the Lean statement. It does not mean that a referee or the Clay Mathematics Institute has accepted the result, and no source here says that either has. The OpenAI repository describes its own review status as "self-assessed" in `formalization.yaml`.

## 2. The Clay statement [clay-navier-stokes]

Equations (1) to (3) for $n=2,3$, with $\nu>0$:

$$\partial_tu_i+\sum_ju_j\partial_ju_i=\nu\Delta u_i-\partial_ip+f_i,\qquad \Div u=0,\qquad u(x,0)=u_0(x).$$

Conditions, by equation number:

- (4) $|\partial^\alpha u_0|\le C_{\alpha K}(1+|x|)^{-K}$ for all $\alpha,K$.
- (5) $|\partial_x^\alpha\partial_t^mf|\le C_{\alpha mK}(1+|x|+t)^{-K}$ for all $\alpha,m,K$.
- (6) $p,u\in C^\infty(\RR^n\times[0,\infty))$.
- (7) $\int|u(x,t)|^2dx<C$ for all $t\ge0$ (bounded energy).
- (8) to (11) are the periodic versions: periodic data, a force that decays in time, a periodic solution, and smoothness.

The four statements, with $n=3$. The prize asks for a proof of one of them.

- **(A)** $\RR^3$, $f\equiv0$: for every datum with (4) there is a solution with (1), (2), (3), (6), (7).
- **(B)** $\TT^3$, $f\equiv0$: for every periodic datum there is a solution with (1), (2), (3), (10), (11).
- **(C)** $\RR^3$: there are a datum and a force with (4) and (5) for which no solution with (1), (2), (3), (6), (7) exists.
- **(D)** $\TT^3$: the same for periodic data and force, with (8) and (9).

**Logic to state on the page.** The force in (C) and (D) may be zero. So not-(A) gives (C) and not-(B) gives (D). The converse fails: a forced breakdown says nothing about (A) or (B).

**Also there.** 2D is settled (Ladyzhenskaya). In 3D smooth solutions exist for small data or for short time. Page 3 states the Beale-Kato-Majda criterion for Euler: if the smooth solution stops at $T$ then $\int_0^T\sup_x|\omega|\,dt=\infty$. Caffarelli-Kohn-Nirenberg: the singular set of a suitable weak solution has parabolic one-dimensional measure zero. The Euler question is called open and is not part of the prize.

**Errata, page 6.** The periodicity of the pressure is to be read into (8), and the weak formulation is corrected. Use the corrected version.

**Date.** The text carries no date. 2000 is the customary year of the problem description, and the book reprint is 2006.

## 3. Route one: OpenAI, forced Navier-Stokes [openai-ns-2026]

**Theorem 1.1.** For every $\nu>0$ there are $f\in C_c^\infty(\RR^3\times(0,\infty);\RR^3)$, a compact $K\subset\RR^3$, and smooth $(u,p)$ on $\RR^3\times[0,1)$ that solve the forced equations with $u(\cdot,0)=0$, with $\supp u(t)\cup\supp p(t)\subset K$ for $0\le t<1$,
$$\sup_{t<1}\norm{u(t)}_{L^2}<\infty,\qquad \limsup_{t\uparrow1}\norm{u(t)}_{L^\infty}=\infty.$$
As a consequence no smooth $(u,P)$ on $\RR^3\times[0,\infty)$ has the same force and datum and uniformly bounded energy. This is (C). **Corollary 10.6** gives (D).

**Structure of the proof.**

| Step | Content | Location |
|---|---|---|
| Residual | the force equals $\Resid(u,p)$, and the task is to keep it smooth | (3.1) |
| Local field | the statement that the construction must reach | Theorem 3.1, (3.2), (3.6) |
| Moments | five radial integral conditions | Lemma 4.4 |
| Stress cone | leftover stress is $c_1v_1+c_2v_2$ with $c_i>0$ | Lemma 4.5, Proposition 7.5, Figure 4 |
| Leading profile | core, annulus, heat exterior | Theorem 4.6 |
| Corrected background | expansion in powers of $q^{2nh}$, flat remainder | Proposition 5.5, (5.41) |
| Pulse phases | an auxiliary torus separates overlapping pulses | Lemma 6.1 |
| Divergence-free pulses | $w=\curl A_{\mathrm{wave}}$ | Lemma 7.7 |
| Correction cycle | $\sigma_0=\tfrac15$, $\sigma_{j+1}=\sigma_j+\tfrac1{10}$, bound $q^{h\sigma_j-K_m}$ | Proposition 9.6 |
| Summation | one field with a flat residual | Proposition 9.9 |
| Localization | cutoff, then a force in $C_c^\infty$ | Proposition 10.1, Lemmas 10.2 and 10.3 |
| Energy | $\norm{u(t)}_2^2+2\int_0^t\norm{\nabla u}_2^2\le F(t)^2$, $F=\int_0^t\norm{f}_2$ | Lemma 10.4 |
| Comparison | a global smooth solution would equal $u$ before time 1 | Lemma 10.5 |

**Parameters.** $0<h<1/100$. With $\tau=1-t$: $\lr\asymp\tau^{1/2}$, $\lz\asymp\tau^{1/2-h}$, $|u_\theta|,|u_z|\asymp\tau^{-1/2-h}$, $|u_r|=O(\tau^{-1/2})$. Core volume $\asymp\tau^{3/2-h}$, core energy $\asymp\tau^{1/2-3h}$, core dissipation rate $\asymp\tau^{-1/2-3h}$, $\Rey_\theta\asymp\tau^{-h}$, $\Rey_r=O(1)$. Pulse amplitude of the potential $\asymp q^{-1/2-h/2}$ and wavelength $\asymp q^{1/2+h/2}$.

**Viscosity.** $u_\nu=\sqrt\nu\,u(x/\sqrt\nu,t)$, $p_\nu=\nu p(x/\sqrt\nu,t)$, $f_\nu=\sqrt\nu f(x/\sqrt\nu,t)$. The singular time stays at 1.

**Credits that the paper gives.** Córdoba and Martínez-Zoroa for amplification by layers, Daneri and Székelyhidi for a stress realized by oscillation, Craik and Criminale for waves in shear.

## 4. OpenAI, unforced Euler [openai-euler-2026]

**Theorem 1.1.** There is a divergence-free $u_0\in C_c^\infty(\RR^3)$ whose smooth Euler solution has $0<T_*<\infty$, $\limsup_{t\uparrow T_*}\norm{\nabla u}_{L^\infty}=\infty$, and $\int_0^{T_*}\norm{\curl u}_{L^\infty}dt=\infty$. There is no force and no viscosity.

**Mechanism.** Exact smooth odd solutions $U_j$ and times $t_j\uparrow T_\infty<\infty$ with $|\nabla U_j(t_j,0)|\to\infty$ and $\sum_j\norm{U_j(0)-U_{j-1}(0)}_{H^m}<\infty$ for every $m$, (2.1). Packets obey $\dot m=-M^Tm$ and $\dot v=-Mv+2m(m\cdot Mv)/|m|^2$, (2.4). Frequency $k$ divides the velocity and not the gradient, (2.5). The packet shape is chosen so that the pressure Hessian stays bounded above, (2.7). Proposition 3.1 builds an exact packet, Proposition 4.1 gives the growth and the hand-over to the next frame, and Section 6 passes to the limit by stability.

**Not a Clay statement.** Euler is not on the prize list, and this theorem says nothing about positive viscosity.

## 5. OpenAI Lean repository [openai-lean]

Lean 4.34.0-rc2 with Mathlib. By our count 2,659 Lean files and 641,332 lines, challenge files included. Commit f9e8bc5b, dated 2026-09-10.

| Declaration | File | Content |
|---|---|---|
| `NavierStokes.Comparator.navier_stokes_breakdown_R3` | `NavierStokes/ComparatorSolution.lean`, line 16 | (C) for every $\nu>0$ |
| `NavierStokes.Comparator.navier_stokes_breakdown_periodic` | same file, line 23 | (D) for every $\nu>0$ |
| `Euler.euler_breakdown_R3` | `Euler/Solution.lean`, line 33 | breakdown for Euler |
| `Euler.exists_compact_smooth_euler_singularity` | same file, line 43 | $0<T_*\le1$, $C^1$ norm and vorticity integral both infinite |

- **Comparator.** The statements live in `ComparatorChallenges/NavierStokes.lean` and `ComparatorChallenges/Euler.lean`, adapted from the Formal Conjectures project of Google DeepMind. Comparator checks that the solution proves the same statement and uses only the allowed axioms. The configuration has `enable_nanoda: true`, a second kernel.
- **Axioms.** `formalization.yaml` lists `propext`, `Classical.choice`, and `Quot.sound`, with `sorry_count` 0. Our search found no `sorry` in `NavierStokes/` or `Euler/`. The challenge files contain `sorry` on purpose, because they are statements to be filled. Say "zero `sorry` in the solution libraries".
- **Gap between paper and Lean.** The formal (C) says that a datum and a force exist. It does not record that the datum is zero or that the force has compact support.
- **Automation.** `formalization.yaml` says that an agent wrote it and names the model "GPT-6 Astra" and the framework Codex.

## 6. Route two: Alpöge and Buckmaster, unforced [alpoge-buckmaster-2026]

**Profile, (1.2) and (1.3).** A pair $(W,q)$ of smooth functions, $W\not\equiv0$, with
$$\partial_sW+\tfrac12W+\tfrac12(y\cdot\nabla)W-\Delta W+(W\cdot\nabla)W+\nabla q=0,\quad \Div W=0,\quad W(s+S,y)=R\,W(s,R^{-1}y),$$
and $|W|\le C_W(1+|y|)^{-1}$, $|\nabla W|\le C_W(1+|y|)^{-2}$. The physical field is $u_T^*(t,x)=(T-t)^{-1/2}W\big(\log\frac T{T-t},\frac x{\sqrt{T-t}}\big)$, (1.4).

**Theorem 1.1, conditional on a profile.** If a profile exists, then there are a divergence-free $u_0\in C_c^\infty(\RR^3)$ and a smooth finite-energy unforced solution on $[0,1)\times\RR^3$ with
$$c(1-t)^{-1/4}\le\norm{\nabla u(t)}_{L^2}\le C(1-t)^{-1/4},\qquad \norm{\nabla(u-u_1^*)(t)}_{L^2}\le C(1-t)^{\kappa-1/4},\quad 0<\kappa<\tfrac14.$$
There is also a solution on $\TT^3$ that blows up at some $T\in(0,1]$ at the same rate, close to $u_T^*$ on the ball $B_{1/16}$. The blow-up is stable in finite codimension.

**Theorem 7.1.** A certificate gives a profile $(W,q)$ with isometry the identity, near one of the approximate profiles, with an explicit distance (7.38). **Corollary 7.2.** A certificate gives the conclusions of Theorem 1.1.

**How the stability part works.** The norm $\Hdot^1$ is subcritical, and the free flow contracts it like $e^{-s/4}$. The return map $\Mono$, (4.10), differs from its free part by a compact operator (Lemma 4.4), so its essential spectral radius is at most $e^{-S/4}$. Only finitely many eigenvalues lie outside $|z|=\Theta$ (Lemma 4.5). A right inverse (Proposition 4.3) and a contraction (Lemma 4.8) then correct the data in finitely many directions. Propositions 2.1 and 2.2 cover $\RR^3$ and $\TT^3$. The torus uses a large period $L=T^{-1/2}$ with errors of order $L^{-1/2}$ (Lemmas 6.1 and 6.2).

**Why the profile must beat.** Exact self-similar solutions are excluded by Nečas, Růžička, and Šverák for profiles in $L^3$ and by Tsai for $L^p$ with $3<p<\infty$. A profile that repeats at discrete scales was Open Problem 5.1 of Bradshaw and Tsai.

**The certificate conditions.** Two kinds. Estimates for every perturbation, chiefly the a priori bound (7.18) $\norm{(v,\beta)}\le c_1\norm{F}_H+[F]+c_2|\ell(v)|$. Then explicit inequalities: small residual (7.23) and (7.24), the contraction condition (7.25) $2c_Lc_wM<1$, and a condition (7.28) that keeps the profile away from zero.

**Appendix B, cells and harmonics.** Fields are finite sums of $E_\iota(\theta,\varphi)=\exp i[2\pi(2\iota_2-\iota_1)\theta+19\iota_1\varphi]$, (B.2), with piecewise polynomial coefficients in $\sigma=|y|/(|y|+L)$ and $\eta=y_3/|y|$, (B.3). Weight exponent $39/50$. Cells $Q=[r_1,r_2]\times[z_1,z_2]$ in the $(r,|y_3|)$ quarter plane. The multiplier inequality (Proposition B.1) and the cell inequalities (Proposition B.4) are proved only in the formalization. Lemma B.7 and Proposition B.8 assemble the cells along a tree. Lemmas B.5 and B.6 treat the high harmonics. **Proposition B.14** says that data with these conditions are a certificate. The conditions are checked by interval arithmetic at 128 bits with Arb through FLINT, outside the formalization.

**Appendix C, how the candidate was found.** Newton's method with flexible GMRES, continued from a steady axisymmetric state with waves of azimuthal number 14 to 20, brought to 19, on nine successive discretizations in floating point. This finds the candidate and proves nothing.

**Numbers for the approximate profile.** Period about $0.36$. Not axisymmetric. Invariant under rotation by $2\pi/19$ about $y_3$ and by $\pi$ about $y_1$. Half a period acts as rotation by $\pi/19$. $\norm{\nabla\Wa}_{L^2}$ is of order $10^4$. The true profile lies within $0.017$ of it in $\Hdot^1$. Figure 1 shows vorticity levels 50 and 85, about $0.30$ and $0.51$ of the maximum.

**Methods statement, Section 1.6.** The authors used Claude models by Anthropic. They credit the discretely self-similar approach to earlier work of Buckmaster, Coiculescu, and Li. They mention an intermediate hyperdissipative result for $\nu(-\Delta)^{501/500}$.

## 7. Alpöge-Buckmaster Lean repository [alpoge-buckmaster-lean]

Lean 4.33.1 with Mathlib. By our count 2,271 Lean files and 616,060 lines. Commit ad53419d, dated 2026-11-20. Declarations sit in the namespace `Breakdown`.

| Declaration | Statement file | Hypothesis | Conclusion |
|---|---|---|---|
| `breakdown_on_space` | `Challenge.lean` | `PeriodicSimilarityProfileExists` | `BreakdownOnSpace` |
| `breakdown_on_torus` | `Challenge.lean` | `PeriodicSimilarityProfileExists` | `BreakdownOnTorus` |
| `breakdown_on_space_of_weak` | `Challenge.lean` | `WeakPeriodicSimilarityProfileExists` | `BreakdownOnSpace` |
| `certificate_orbit` | `CertificateChallenge.lean` | certificate data | weak profile |
| `extended_certificate_orbit` | `ExtendedCertificateChallenge.lean` | extended certificate data | weak profile |
| `CellLayerSystem.breakdownOnSpace_of_cell_system_condition` | `CellLayerChallenge.lean` | `CellSystemCondition` | `BreakdownOnSpace` |
| `fractional_breakdown_on_space` | `FractionalChallenge.lean` | `RotatingFractionalProfileExists` | fractional breakdown |

- The first three are proved in `Solution.lean`, lines 17, 20, and 23. The cell-layer theorem `breakdownOnSpace_of_cell_system_condition` is only stated in `CellLayerTheorems.lean`, with an intentional `sorry`, together with a torus version and a joint version. The same statements stand in `CellLayerChallenge.lean`. All three are proved in `Solution.lean`, lines 338, 344, and 350. `FarField.periodicLerayProfileExists_of_weak` in `Breakdown/CertTorus/Main.lean` passes from a weak profile to a smooth one.
- The conclusions are unforced. `IsSmoothSolution` has no force term.
- `CellSystemCondition` has fifteen conditions on seven kinds of data.
- **Fractional variant.** For $\nu(-\Delta)^a$ with $1<a<5/4$, breakdown follows from a rotating fractional profile. A cell version treats $a=501/500$ with twelve conditions. No data are given, and the paper does not use it.
- **Axioms.** The Comparator configurations allow `propext`, `Quot.sound`, and `Classical.choice`, with `enable_nanoda: false`. Statement files contain `sorry` by design. Our search found none in `Solution.lean` or `Breakdown/`.
- **Differences from the paper.** The formal version of Theorem 1.1 has no rate. The formal version of Theorem 7.1 gives a weak profile. The README lists 13 differences in the definition of a certificate.

## 8. What is missing, stated plainly

These facts belong in chapters 11 and 12 in these words or closer to the source.

1. **The certificate is not public in what we read.** The paper says that it "will be released soon" and prints the hash `3f7a335b84b6c7631742cacc5343dfcd11cf72f5221ff79b2b9268790b4b22c5`. The README says "The formalization contains no data".
2. **The interval checker is not in the repository.** So the 128-bit Arb and FLINT computation cannot be repeated from it.
3. **The patched Lean package was not rebuilt.** On November 20 some cell-layer statements were changed: the weight became $(|m|+\tfrac12)^2$ in place of $m^2+\tfrac14$, one constant of a cell may be zero, and the set of harmonics was restricted. The README says "The patched package was not rebuilt when this repository was assembled".
4. **The paper's source files are not in the repository.**

A hash commits the authors to a file. It does not tell a reader what the file contains or that it passes.

## 9. Dates found in the sources

| Date | Event | Evidence |
|---|---|---|
| 2026-09-08 | both OpenAI papers | PDF metadata |
| 2026-09-10 | OpenAI repository commit f9e8bc5b | git log of our copy |
| 2026-11-20 | Alpöge-Buckmaster paper | PDF metadata |
| 2026-11-20 | their repository commit ad53419d | git log of our copy |

The Alpöge-Buckmaster paper describes a "strictly-uncontaminated experiment producing unforced Euler and forced Navier-Stokes blow-up from our forced Euler and forced hypodissipative Navier-Stokes manuscripts" (Section 1.6), and it cites its authors' 2026 manuscripts on forced and unforced Euler. A text search found no citation of the OpenAI papers in it. None of the sources read here gives an account of a dispute over priority, so the page reports these dates and that quotation, and draws no conclusion about who was first.
