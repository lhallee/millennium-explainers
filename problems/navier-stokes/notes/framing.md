# Framing that is ours

The sources do not say these things in this form. Each entry gives the idea, where it is used, what supports it, and where it stops being true. A chapter that uses one should make clear that it is this page's picture.

## Decisions about stance

**State the verification status in full.** The Riemann page works under the decision to treat its proof as correct. This page does not carry that decision over. The brief for this page asks for the exact state of every artifact, so route one is described as a theorem with a complete Lean proof that its authors have assessed themselves, and route two as a claim whose Lean part is an implication and whose data are not released in the sources we read. Mathematics inside route two is still explained at full strength, with "given a profile" or "given a certificate" where the hypothesis enters.

**Two routes, not two attempts at one theorem.** "Route one" and "route two" are our names. They are ordered by date and not by merit. Neither is a repair of the other.

**Say the word every time.** "Forced" or "unforced" appears in every theorem statement, caption, and heading that mentions breakdown.

## The central contrast

**Route one chooses the flow and solves for the force. Route two fixes the force at zero and solves for the flow.**
- *Used in:* chapters 4, 8, 10, and 12.
- *Support:* (3.1) of the OpenAI paper defines the force as a residual. (1.2) of the Alpöge-Buckmaster paper is an equation with no free term.
- *Limit:* Route one still solves hard equations, since the residual must be smooth to all orders at the singular time.

**In both, the enemy is a residual.** In route one it is made flat and handed to the force. In route two the residual of an approximate profile must be small enough that a true profile lies nearby.
- *Used in:* chapters 8 and 11.
- *Limit:* The two residuals live in different equations and are measured in different norms.

## Analogies

| Picture | Used in | What supports it | Where it stops |
|---|---|---|---|
| Pressure as a referee that instantly removes compression | 1 | Leray projection is exact and nonlocal | a referee acts on events, while pressure acts everywhere at once |
| Skater pulling in the arms, for vortex stretching | 2 | circulation around a thin tube is kept when $\nu=0$ | the skater does work with muscles, and the tube is stretched by the surrounding flow |
| Energy as money and enstrophy as small change | 3 | a fixed sum can be split into ever finer pieces | enstrophy weights each piece by $k^2$, not by count |
| The Beale-Kato-Majda integral as a clock | 2 | blow-up forces the integral to diverge | the criterion was proved for Euler, and the clock measures vorticity, not time |
| Scaling as a price list for small flows | 5 | $\norm{u_\mu}_2^2=\mu^{-1}\norm{u}_2^2$ in 3D | a low price allows a small fast flow, but does not say that one forms |
| A microscope that zooms at the speed of the collapse | 6 | the similarity variables $y,s$ | none for the profile, though the cut-off flow only follows it approximately |
| A beating heart that shrinks, for discrete self-similarity | 6, 10 | $W$ is periodic in $s$ up to an isometry | the paper's motion amounts to a turning pattern, not a pulsing size |
| Parent and child flows | 7 | the paper builds $U_j$ on $U_{j-1}$ | each $U_j$ is a complete exact solution, not a piece added to one flow |
| A relay of pulses | 9 | each pulse grows and decays while others overlap it | the pulses overlap in time and their phases must be separated |
| Paying a debt in installments, for the correction cycle | 9 | each round gains $h/10$ in the exponent | a fixed loss $K_m$ comes back for every derivative |
| Steering a car on a ridge, for finite codimension | 10 | finitely many unstable directions are corrected in the data | steering happens once, in the initial data, and never during the flow |
| A lock whose key has not been shown, for the missing data | 11, 12 | the Lean theorem needs data that are not in the repository | the paper gives a hash, so the key has been named though not shown |

Use at most one analogy per section, and follow it with the formula at once.

## Our calculations

These are simple consequences that the sources do not state in this form. Mark them as remarks and show the step.

1. **Vorticity rate in route one.** From $|u_\theta|\asymp\tau^{-1/2-h}$ over a radius $\asymp\tau^{1/2}$, the core vorticity has size about $\tau^{-1-h}$. This sits just above the rate $\tau^{-1}$ of route two, whose field has the scaling of a Type I singularity.
2. **One threshold for two budgets.** Core energy $\tau^{1/2-3h}$ tends to zero and the dissipation rate $\tau^{-1/2-3h}$ is integrable under the same condition, $h<1/6$. The paper's $h<1/100$ is far inside.
3. **The naive force.** For the swirl $\tau^{-1/2-h}\xi e^{-\xi^2}$ the azimuthal residual is $\tau^{-3/2-h}\xi e^{-\xi^2}(9+h-5\xi^2)$. It is our example and shows why the shape of the flow must be chosen with care.
4. **The critical line** $a=(d+2)/4$ for the term $\nu(-\Delta)^a$, with $5/4$ in three dimensions. This is standard. It explains the upper limit of the range $1<a<5/4$ in the fractional Lean theorems, though the files do not give that reason.
5. **The scale factor per period.** With $S\approx0.36$, lengths shrink by about $e^{-0.18}\approx0.84$ in each period.
6. **The 2D split.** Energy that leaves a shell $k$ for $k/2$ and $2k$ must go $\tfrac45$ down and $\tfrac15$ up if both energy and enstrophy are kept.
7. **The model inequality** $x^2-x+0.3>0$ for interval arithmetic, where 20 cells fail and 21 succeed.

## Order of explanation

- **Euler sits in Part II, before route one.** It has the cleanest amplification and no viscosity. It is not a step in the proof of either Navier-Stokes result, and chapter 7 says so in its opening and its recap.
- **Clay's statements come before any proof.** A reader who stops after chapter 4 should already know what each route would settle.
- **The 1996 and 1998 theorems come before route two.** They explain why the profile must depend on $s$.
- **The search for the candidate is separate from its proof.** Newton's method finds the profile and interval arithmetic is meant to certify it. Chapter 11 keeps the two apart.

## Phrases to use and avoid

| Use | Avoid |
|---|---|
| "a smooth force makes it break down" | "Navier-Stokes blows up" with no mention of force |
| "Lean proves that a profile gives breakdown" | "the unforced blow-up is verified in Lean" |
| "the certificate was not in the repository we read" | "there is no certificate" |
| "no `sorry` in the solution libraries" | "no `sorry` in the repository" |
| "self-assessed by its authors" | "peer reviewed" or "accepted" |
| "the PDF is dated" | "was first proved on" |

## History

One short paragraph in chapter 12, built only on the date table of the digest. It names both groups, gives the dates, and quotes the methods statement if needed. It says nothing about motive, influence, or credit beyond what each paper credits. The brief mentions a debate about priority on September 8. The sources we hold do not document one, so the page does not describe one.
