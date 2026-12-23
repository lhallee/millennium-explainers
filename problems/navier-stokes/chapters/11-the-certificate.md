---
id: the-certificate
title: The certificate
part: 4
summary: A computed approximate profile, together with a finite list of verified inequalities, would prove that a true profile lies nearby, and with it the unforced blow-up.
needs: [from-profile-to-blow-up]
---

::: plain
Nobody can write down the repeating profile with a formula. A computer can find something that almost solves the equations. Almost is not a proof, but it can become one. If the error is small enough and the equation is stiff enough, a true solution must sit close to the computed one. The list of numbers that shows this is called a certificate. This chapter explains what such a list has to contain, how a computer can check it without rounding errors, and which parts of it have been made public.
:::

[[from-profile-to-blow-up]] proved that a periodic similarity profile gives unforced blow-up. Here we ask where the profile comes from. The mathematics that turns a certificate into a profile is a theorem. The certificate itself is a large file of data together with a computation that verifies it. The chapter keeps the two apart and ends with the exact state of the release.

## Finding a candidate {#cert-candidate}

The search for the profile is done in ordinary floating point and proves nothing. According to the paper [@alpoge-buckmaster-2026, Appendix C], it starts from a steady flow that is symmetric about an axis and is kept going by a small force. Waves around the axis are placed on it, and parameters are changed slowly while the force is brought to zero. The result is improved by Newton's method through nine finer and finer discretizations.

The paper reports the following about the computed profile $\Wa$.

- Its period is $\Per\approx0.36$, and it is not symmetric about any axis.
- It is unchanged by a turn of $2\pi/19$ about the axis $y_3$ and by a half turn about the axis $y_1$.
- After half a period it returns turned by $\pi/19$. What repeats is thus a pattern of nineteen arms.
- The norm $\norm{\nabla\Wa}_{L^2}$ is of order $10^4$, and the true profile is claimed to lie within $0.017$ of $\Wa$ in $\Hdot^1$.

These are statements about data that we have not seen. From here on we ask what would make such a candidate into a proof.

## From a small residual to a true solution {#cert-newton}

The principle is already visible for one equation in one unknown.

::: proposition {#t-cert-newton title="A small residual and a stiff equation give a true solution"}
Let $G$ be twice continuously differentiable near $a\in\RR$, and suppose that
$$
\abs{G(a)}\le\eps,\qquad \abs{G'(a)^{-1}}\le c,\qquad \abs{G''}\le M,\qquad 4c^2M\eps\le1 .
$$ {#eq-cert-newton}
Then there is exactly one $x$ with $\abs{x-a}\le2c\eps$ and $G(x)=0$.
:::

::: proof
Put $N(x)=x-G'(a)^{-1}G(x)$, whose fixed points are the zeros of $G$. For $\abs{x-a}\le2c\eps$,
$$
\abs{N'(x)}=\abs{G'(a)^{-1}}\,\abs{G'(a)-G'(x)}\le cM\cdot2c\eps\le\tfrac12 .
$$
So $N$ is a contraction on this interval. It maps the interval into itself, because $\abs{N(x)-a}\le\abs{N(a)-a}+\frac12\abs{x-a}\le c\eps+c\eps$. The contraction principle gives exactly one fixed point.
:::

::: example
Take $G(x)=x^2-2$ and $a=1.4142$. The residual is about $3.84\cdot10^{-5}$, $c\approx0.354$, and $M=2$. The condition reads $3.84\cdot10^{-5}\le1$ and holds with room to spare. The proposition places a zero within $2.72\cdot10^{-5}$ of $a$. The true distance to $\sqrt2$ is about $1.36\cdot10^{-5}$.
:::

Three numbers do the work. The residual $\eps$ says how well the candidate solves the equation. The constant $c$ says how strongly the linearized equation resists a change. The constant $M$ measures the nonlinearity. No knowledge of the true solution enters.

## The same principle for the profile {#cert-certificate}

For the profile, the unknown is a field and not a number. Rescale the clock to $\theta=s/\Per$, so that every field has period one, and write the unforced profile equation as
$$
\mathcal T_\Per W+(W\cdot\nabla)W+\nabla q=0,\qquad
\mathcal T_\Per=\frac1\Per\partial_\theta+\frac12+\frac12\,y\cdot\nabla-\Delta .
$$ {#eq-cert-equation}
Put $W=\Wa+v$ and look for the correction $v$. There is one complication. The linearized equation cannot be inverted in every direction. For example, moving the profile along its own cycle costs nothing. The paper handles this with a bookkeeping device. It adds finitely many auxiliary fields $b_i$ with unknown coefficients $\beta_i$ to the equation and imposes equally many linear conditions $\ell(v)$ on the correction. At the end it varies a finite set of parameters, among them the period, until all the auxiliary coefficients vanish.

::: warning {title="The auxiliary terms are not a force"}
The fields $b_i$ appear only inside the search for a solution. The theorem requires that their total coefficient is zero for some choice of the parameters. The profile that comes out solves the unforced equations [[eq-cert-equation]] with nothing on the right side.
:::

::: definition {#d-cert-certificate title="Certificate"}
A *certificate* $\Cert$ consists of approximate profiles $\Wa$, periods, auxiliary fields, weights, and explicit constants, for which the following hold.

1. **Coercive estimate.** For the linearized equation with right side $F$,
$$
\norm{(v,\beta)}\le c_1\norm{F}+[F]+c_2\,\abs{\ell(v)}
$$ {#eq-cert-coercive}
   for every admissible $v$ and $\beta$, where $[F]$ measures finitely many components of $F$.
2. **Small residual.** The residual of $\Wa$ is below an explicit bound.
3. **Smallness.** The constants satisfy $2c_Lc_wM<1$, where $c_L$ comes from [[eq-cert-coercive]], $c_w$ bounds the quadratic term, and $M$ is the size allowed for $v$.
4. **Not zero.** The approximate profile is larger than the allowed correction, so the true one cannot be zero.
5. **Parameters.** Further inequalities ensure that the total auxiliary coefficients vanish for some choice of the parameters.
:::

The first three items match $c$, $\eps$, and $M$ in [[eq-cert-newton]]. The estimate [[eq-cert-coercive]] is the hardest, since it speaks about every perturbation and not only about the computed field.

::::: card {#t-cert-profile kind="theorem" title="Given a certificate, an unforced profile exists" source="alpoge-buckmaster-2026"}
:::: statement
Suppose that a certificate is given. Then there is a periodic similarity profile $(W,q)$ for the unforced equations whose period is one of the periods of the certificate and whose isometry is the identity. It lies within an explicit distance of the approximate profile and has the symmetries prescribed by the certificate.
::::
:::: plain
If the finite list of conditions holds, then the picture found by the computer has a true repeating solution close to it.
::::
:::: why
It reduces a question about a partial differential equation on all of space to a finite computation. This theorem does not claim that the computation has been done. The certificate is its hypothesis.
::::
:::: idea
Turn the equation for the correction into a fixed point problem on a small ball, as in [[t-cert-newton]], and solve for the correction and the parameters at the same time.
::::
:::: sketch {source="alpoge-buckmaster-2026" loc="Theorem 7.1, Propositions 7.10 and 7.11"}
The coercive estimate makes the linearized problem uniquely solvable, with a bound. Take a choice of the parameters and a guess $g$ for the quadratic term $(v\cdot\nabla)v$. Solve the linear problem with $g$ in place of that term, then return the new quadratic term and an improved choice of the parameters. The smallness condition keeps the quadratic term in a fixed ball. Unlike in [[t-cert-newton]], the paper does not use a contraction here. The map is continuous for the weak topology, in which the ball is compact, so the theorem of Schauder and Tychonoff gives a fixed point. There the guess is correct, and the parameter conditions make the total auxiliary coefficients zero. The resulting $W$ solves the unforced equation in a weak sense, with $v$ small in $\Hdot^1$ at every time. A regularity argument shows that $W$ is smooth and has the decay required in [[d-prof-profile]]. By the fourth condition it is not zero.
::::
:::: lean {decl="Breakdown.extended_certificate_orbit" file="Solution.lean"}
Lean proves that a certificate in a prescribed form gives a weak periodic similarity profile. The hypothesis `ExtendedCertificateHypothesis` says that such a certificate exists. The formal conclusion does not record how close the profile is to the approximate one. A separate theorem in the same development passes from weak profiles to smooth ones.
::::
:::: used
[[t-cert-corollary]] feeds the profile into [[t-prof-blowup]].
::::
:::::

::::: card {#t-cert-corollary kind="corollary" title="Given a certificate, unforced blow-up on space and on the torus" source="alpoge-buckmaster-2026"}
:::: statement
If a certificate exists, then the conclusions of [[t-prof-blowup]] hold. There is a divergence-free $u_0\in C_c^\infty(\RR^3)$ whose unforced flow blows up at time one with $\norm{\nabla u(t)}_{L^2}$ of order $(1-t)^{-1/4}$, and there is a smooth unforced flow on $\TT^3$ that blows up in finite time.
::::
:::: plain
A verified certificate would settle the unforced problem in the negative, both on space and on the torus.
::::
:::: why
This is the whole of route two in one line. The implication is proved on paper. The authors also checked in Lean that the certificate gives breakdown, without the rate.
::::
:::: idea
Join the two halves of route two.
::::
:::: proof {collapsed}
By [[t-cert-profile]] the certificate gives a periodic similarity profile for the unforced equations. This is the hypothesis of [[t-prof-blowup]], whose conclusions are the ones stated.
::::
:::: used
[[two-routes-and-the-record]] compares this conditional statement with the forced theorem of route one.
::::
:::::

## An estimate for every perturbation {#cert-coercive}

How can a computer prove [[eq-cert-coercive]] for infinitely many fields $v$? The paper cuts the problem into pieces in two ways.

**Harmonics.** The approximate profile is a sum of waves in the angle $\varphi$ around the axis and in the time $\theta$,
$$
E_\iota(\theta,\varphi)=\exp i\bigl[2\pi(2\iota_2-\iota_1)\theta+19\,\iota_1\varphi\bigr],\qquad \iota=(\iota_1,\iota_2)\in\ZZ^2 .
$$ {#eq-cert-harmonics}
The number $19$ builds in the nineteen-fold symmetry, and the form of the time frequency builds in the half-period turn. A perturbation is expanded in the same way. High harmonics are controlled by hand, since rapid oscillation makes the viscous term dominate (Lemmas B.5 and B.6). Finitely many low ones remain.

**Cells.** For the low harmonics only the radius $r$ and the height $\abs{y_3}$ are left. That quarter plane is divided into rectangular cells. The coefficients are piecewise polynomials in the variables
$$
\sigma=\frac{\abs{y}}{\abs{y}+L},\qquad \eta=\frac{y_3}{\abs{y}},
$$ {#eq-cert-compact}
so the last cells reach infinity. On each cell the estimate becomes a finite inequality between matrices, with explicit constants. The cells are then joined in pairs along a tree, from small pieces up to the whole quarter plane (Lemma B.7 and Proposition B.8).

::: figure {#f-cert-cells viz="ns-harmonic-cells" height="500"}
The candidate for the unforced profile is stored as polynomials on cells times waves in angle and time. The field shown here is a toy and not the paper's.

```vizspec
Purpose: show how a field in four variables becomes a finite table.
Scene: three linked panels. Left, the quarter plane (r, |y3|) with rectangular cells that widen with distance,
  filled by a soft toy envelope sigma (1 - sigma). Center, a ring seen from above that carries the pattern
  cos(2 pi (2 i2 - i1) theta - 19 i1 phi), summed over the chosen harmonics, in warm and cool colors around a
  neutral midtone. Right, the lattice of harmonics with dot size exp(-|i1| - |i2|). Fine lines join the picked
  cell and the picked dot to the ring.
Controls: click a cell or a dot. Slider for harmonics kept, 1 to 6. Toggle plain or compactified radius. Player
  for theta in [0, 1].
Motion: the nineteen-lobed pattern turns by half a lobe spacing as theta advances by one half. Adding harmonics
  sharpens the lobes.
Reader takeaway: symmetry and smoothness turn an infinite object into a finite one.
Data: toy envelope and weights. The number 19 and the frequency rule follow the paper, with the sign of phi
  reversed.
Still: three harmonics at theta = 0 with one cell picked. Phone: cells and ring only.
```
:::

::: proposition {#t-cert-cells title="Given cell data that pass the checks, a certificate exists"}
Suppose that data in the prescribed form of cells and harmonics satisfy the finite list of inequalities of Appendix B. Then they define a certificate in the sense of [[d-cert-certificate]] for the unforced profile equation.
:::

::: sketch {source="alpoge-buckmaster-2026" loc="Proposition B.14"}
The cell inequalities give local coercive bounds. The tree combines them into one bound for all low harmonics, and the hand estimates cover the high ones. This proves [[eq-cert-coercive]] with explicit constants. The residual, the size of $\Wa$, and the parameter conditions are integrals and maxima of piecewise polynomials, so they are finite computations as well. Propositions B.1 and B.4 are proved only in the formalization, as the paper says.
:::

## Arithmetic that cannot round the wrong way {#cert-interval}

The last step is to check inequalities between numbers. Ordinary floating point rounds, and it samples functions only at points. Interval arithmetic replaces every number by an interval that is guaranteed to contain it. Each operation returns an interval that contains all possible results, rounded outward.

::: example
We prove that $g(x)=x^2-x+0.3$ is positive on $[0,1]$. Its true minimum is $0.05$ at $x=\frac12$. Cut $[0,1]$ into $n$ cells. For $x\in[a,b]$ interval arithmetic gives
$$
g(x)\in[a^2-b+0.3,\;b^2-a+0.3].
$$ {#eq-cert-interval}
The lower end equals $g(a)-\frac1n$. With $n=20$ the cell that starts at $a=\frac12$ has lower end $0.05-0.05=0$, and the check fails. With $n=21$ the smallest lower end is about $0.0506-0.0476=0.0029$, and the check succeeds. A failed check does not mean that $g$ is negative. It means that the cells are too coarse. A successful check is a proof.
:::

::: figure {#f-cert-interval viz="ns-interval-enclosure" height="480"}
Interval arithmetic proves an inequality for all points at once, and finer cells can turn a failed check into a proof. The unforced certificate relies on the same idea with 128-bit numbers.

```vizspec
Purpose: show the difference between sampling a function and enclosing it.
Scene: the graph of g(x) = x^2 - x + 0.3 on [0, 1] in blue over a zero line. Each of n cells has a translucent
  box from a^2 - b + 0.3 to b^2 - a + 0.3. Boxes that touch or cross zero are red and the rest are teal. A small
  magnifier shows one box edge with its outward rounding.
Controls: slider n in [1, 64] with marks at 20 and 21. Toggle "sample points", which shows n dots instead of
  boxes. Slider for rounding from 3 to 12 bits.
Motion: boxes split and tighten as n grows. When the last red box turns teal, a gold line sweeps once along the
  graph.
Reader takeaway: dots suggest and boxes prove.
Data: exact formulas. The check fails at n = 20, where one lower edge is zero, and succeeds at n = 21.
Still: n = 12 with red boxes near the middle. Phone: the magnifier is hidden.
```
:::

The paper states that its inequalities were verified in this way, with 128-bit numbers and the Arb library, which is part of FLINT [@johansson-2017]. This verification runs outside Lean. Such computations have a long record in the study of fluid equations [@gomez-serrano-2019]. Their strength depends on the program and on the data, and both must be available before others can repeat them.

::: aside
The Lean development also treats equations with stronger viscosity $\nu(-\Delta)^a$ for $1<a<\frac54$. It proves unforced breakdown there from a rotating fractional profile, which is again a hypothesis. The upper limit $\frac54$ is the critical line of [[eq-scale-line]]. The connection to that line is our remark. A version with cells for $a=\frac{501}{500}$ is stated too, and the repository contains no data for it.
:::

## What has been released {#cert-release}

This section describes the public repository at the commit of November 20, 2026 that we read [@alpoge-buckmaster-lean].

::: warning {title="Two parts of the unforced proof are not public in the repository read here"}
**The certificate data are missing.** The paper prints the SHA-256 hash

`3f7a335b84b6c7631742cacc5343dfcd11cf72f5221ff79b2b9268790b4b22c5`

and says that the certificate will be released soon. The README says that the formalization contains no data.

**The checker is missing.** The 128-bit Arb/FLINT program that is reported to have verified the inequalities is not in the repository either.

**The patched Lean package was not rebuilt.** The files of November 20 include changes to the cell conditions, and the README says that the patched package was not rebuilt when the repository was assembled. We did not rebuild it.

So the existence of the profile, and with it the unforced blow-up, cannot be confirmed from the public material that we read. This does not show that the claim is false.
:::

What is public can be stated just as exactly. Lean contains proofs of two implications. A profile gives unforced breakdown, and a certificate in the prescribed form gives a weak profile, which is enough.

| Lean statement | Hypothesis | Conclusion |
|---|---|---|
| `breakdown_on_space` | `PeriodicSimilarityProfileExists` | unforced breakdown on $\RR^3$ |
| `breakdown_on_torus` | `PeriodicSimilarityProfileExists` | unforced breakdown on $\TT^3$ |
| `extended_certificate_orbit` | `ExtendedCertificateHypothesis` | a weak profile exists |
| `breakdownOnSpace_of_cell_system_condition` | cell data that meet `CellSystemCondition` | unforced breakdown on $\RR^3$ |

The first two are stated in `Challenge.lean` with an intentional `sorry` and proved in `Solution.lean`. The last is stated in `CellLayerTheorems.lean` in the same manner and also proved in `Solution.lean`. The condition `CellSystemCondition` is a list of fifteen requirements on the data. It is the interface between Lean and the missing file. Someone with the data could check those requirements and would then have the conclusion of the theorem.

::: idea
The formal proof is like a lock whose key has not been shown. The hash names one particular key, so a file released later can be compared with it. It does not tell us whether the key turns.
:::

::: recap
- A candidate profile for the unforced equations was found in floating point, which proves nothing by itself.
- A small residual, a coercive estimate, and a bound on the nonlinearity together give a true solution nearby.
- Given a certificate, there is an unforced profile, and hence unforced blow-up on $\RR^3$ and $\TT^3$. This implication is proved.
- Harmonics and cells reduce the estimate to finitely many inequalities, which interval arithmetic can prove.
- The certificate data and the 128-bit Arb/FLINT checker are not in the repository read here, and its patched Lean package was not rebuilt when it was assembled. The hypothesis is therefore not confirmed by public material.
:::
