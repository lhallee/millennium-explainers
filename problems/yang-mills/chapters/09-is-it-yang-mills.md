---
id: is-it-yang-mills
title: Is it Yang-Mills?
part: 3
summary: Test the constructed theory at short distance with the trace of the stress tensor, exclude a class of free-field expressions, compare it with perturbation theory, and say what the Lean proof and the human review each establish.
needs: [infinite-volume-and-its-phases]
---

::: plain
A theory that satisfies the axioms could still be a disguised theory of particles that never interact. The test is a squared logarithm in one correlation at short distance. Free fields of a named class cannot produce it, and the constructed theory does. A computer has checked the proofs, and people are still checking what the statements mean.
:::

Axioms describe what any quantum field theory must satisfy. The free Maxwell field satisfies them too. So existence needs a second part, which shows that the limit is related to the Yang-Mills action and that it is not trivial.

## The record {#iy-record}

The dates matter for what follows, so we give them once. The Yang-Mills group received the first OpenAI submission [@openai-ym-oct] on October 27, 2026. The public archive and the assessment carry the date October 28. The group released its assessment on November 10 [@ymg-assessment-1]. It was prepared by Michael R. Douglas, Arthur Jaffe, Ron Nissim, and Fred Rajasekaran, and approved by the group. A second submission [@openai-ym-nov] followed on November 4, and a one-page assessment of it is dated November 25 [@ymg-assessment-nov].

We call the two submissions October and November. The group states that it has no present connection to the Clay Mathematics Institute.

## A quantity that vanishes classically {#iy-trace}

The classical Yang-Mills equations in four dimensions have no length scale ([[t-pt-scale]]). A field theory shows this through its stress tensor. When nothing changes under a change of scale, the trace $\sum_\mu T_{\mu\mu}$ is zero.

In the quantum theory the coupling runs, and scale invariance fails. The trace is then proportional to the rate at which the coupling runs. This is the trace anomaly.

:::: definition {#d-iy-theta title="The centered trace"}
In a phase $\xi$, let $\Theta = \sum_\mu T_{\mu\mu}$ minus its average in that phase. We study its two-point function at distance $r$, with one point the mirror image of the other,
$$
D(r) = \Sph\bigl(\Theta(-\tfrac r2e_0)\,\Theta(\tfrac r2e_0)\bigr) .
$$
::::

### What to expect {#iy-expect}

A short calculation tells us what $D(r)$ should be. It is a heuristic of ours that uses standard formulas from perturbation theory, and it is not the proof. With fields normalized so that the free part has no coupling in it, the anomaly reads $\Theta = \tfrac{1}{2g}\frac{\dd g}{\dd\log(1/r)}F^2$ up to sign, where $F^2 = \sum F^{\alpha}_{\mu\nu}F^{\alpha}_{\mu\nu}$. The one-loop law gives $\Theta \approx \mp\tfrac12b_0g^2F^2$.

For $\dim_\RR\lieg$ free Maxwell fields, Wick's rule gives $\expect{F^2(0)F^2(x)} = 48\dim_\RR\lieg/(\pi^4\abs{x}^8)$. So
$$
D(r) \approx \frac{b_0^2\,g(r)^4}{4}\cdot\frac{48\dim_\RR\lieg}{\pi^4r^8}
= \frac{12\,b_0^2\dim_\RR\lieg}{\pi^4r^8}\cdot\frac1{4b_0^2\log^2(1/r)}
= \frac{3\dim_\RR\lieg}{\pi^4}\cdot\frac1{r^8\log^2(1/r)} .
$$ {#eq-iy-heuristic}
In the middle we used $g(r)^2 \approx 1/(2b_0\log(1/r))$. The one-loop coefficient cancels. What remains depends only on the number of gluon colors. The power $r^{-8}$ comes from dimensional analysis, and the squared logarithm is the trace of a running coupling.

## The trace law {#iy-law}

::::: card {#t-iy-trace kind="theorem" title="In a selected phase the trace correlation has a squared logarithm that a class of free-field expressions cannot have" source="ymg-assessment-1"}
:::: statement
For every compact simple $G$ there is a phase $\xi_*$ of the constructed theory in which
$$
\lim_{r\downarrow0}\; r^8\log^2(1/r)\,D(r) = \frac{3\dim_\RR\lieg}{\pi^4} > 0 .
$$ {#eq-iy-trace}
Consequently, on no interval $(0,\delta)$ is $D(r)$ equal to a finite complex linear combination of finite products of the functions
$$
K_{m,q,h}(r) = \int_{\RR^3}\frac{E^q\,h(\mathbf p)}{2E}\,e^{-rE}\,\dd^3\mathbf p, \qquad E = \sqrt{m^2 + \abs{\mathbf p}^2},
$$ {#eq-iy-class}
where $m \ge 0$ here is a mass, $q \ge 0$ is an integer, and $h$ is a continuous real function that is homogeneous of nonnegative integer degree.
::::
:::: plain
The theory carries the mark of a coupling that weakens slowly at short distance. Fields without interaction, and finite polynomials built from them, have pure powers in their short-distance behavior or powers times positive powers of a logarithm. They never have an inverse squared logarithm.
::::
:::: why
This is the proof that the limit is not trivial in a precise sense. It is stronger evidence than a nonzero correlation, since a free theory also has nonzero correlations.
::::
:::: idea
Multiply by $r^8\log^2(1/r)$. For the constructed theory the result tends to a positive number. For anything in the free class the only finite limit it can have is zero.
::::
:::: sketch {source="ymg-assessment-1" loc="section 7, Theorem 7.1"}
**The limit.** The proof follows the trace observable through the renormalization group and uses the control of the running coupling from [[t-fb-limit]]. Its leading term is a free-field calculation with a coupling-dependent factor in front. The answer agrees with the perturbative prediction, and the one-loop coefficient cancels as in [[eq-iy-heuristic]].

**The exclusion.** Each function $K_{m,q,h}(r)$ has a short-distance expansion in integer powers of $r$ and nonnegative integer powers of $\log r$. Products and finite sums have the same form. So a finite combination $W$ of such products satisfies
$$
\Re W(r) = \sum_{\nu}a_\nu\,r^{\alpha_\nu}(\log r)^{k_\nu} + O(1),
$$ {#eq-iy-expansion}
a finite sum with integers $\alpha_\nu$ and $k_\nu \ge 0$. By [[l-iy-logs]] below, if $r^8\log^2(1/r)\,\Re W(r)$ has a finite limit, then the limit is zero. The limit in [[eq-iy-trace]] is positive, so $D \ne W$.
::::
:::: example
For $\SU(2)$ the limit is $9/\pi^4 = 0.0924$, and for $\SU(3)$ it is $24/\pi^4 = 0.2464$. The massless function with $q = 0$ and $h = 1$ is
$$
K_{0,0,1}(r) = 2\pi\int_0^\infty p\,e^{-rp}\,\dd p = \frac{2\pi}{r^2} .
$$
Its fourth power behaves like $r^{-8}$, the same power as $D$. Multiplied by $r^8\log^2(1/r)$ it goes to infinity.
::::
:::: lean {decl="YangMills.Hierarchy.Properties.nonfree" file="ChallengeSpec.lean"}
The declaration has fields for the centering, the positive amplitude, the short-distance limit, and the exclusion of the class.
::::
:::: used
It is the "not a free theory" line in the table of [[wp-status]], and the last chapter relies on it in the final ledger.
::::
:::::

The lemma is a short exercise in comparing growth rates, and we give it in full.

:::: lemma {#l-iy-logs title="Powers times nonnegative powers of a logarithm miss the trace law"}
Let $V(r) = \sum_\nu a_\nu r^{\alpha_\nu}(\log r)^{k_\nu} + O(1)$ as $r \downarrow 0$, a finite real sum with distinct pairs $(\alpha_\nu, k_\nu)$ of integers and $k_\nu \ge 0$. If $r^8\log^2(1/r)\,V(r)$ has a finite limit, then the limit is $0$.
::::

::: proof
The product with the $O(1)$ term tends to $0$. A term with $\alpha_\nu > -8$ gives $r^{\alpha_\nu+8}$ times a power of the logarithm, which also tends to $0$.

Suppose that some term with $\alpha_\nu \le -8$ has $a_\nu \ne 0$. Among these, take the smallest exponent $\alpha$, and among the terms with that exponent take the largest $k$. This term dominates all the others as $r \downarrow 0$. Its product with $r^8\log^2(1/r)$ has absolute value
$$
\abs{a}\,r^{\alpha+8}\,\abs{\log r}^{k+2} \longrightarrow \infty,
$$
because $\alpha + 8 \le 0$ and $k + 2 \ge 2$. Then the whole product has no finite limit, against the hypothesis. So there is no such term, and the limit is $0$.
:::

:::: figure {#f-ym-trace-law viz="ym-trace-law" height="460"}
A pure power can touch the trace law at one distance and never follow it, and this rules out the class of free-field expressions named in the theorem.

```vizspec
Purpose: make a squared logarithm visible as something that a power cannot imitate.
Scene: horizontal axis log(1/r) from 2 to 40. First view: r^8 times the two-point function, where a gold curve for the trace law sinks
  slowly and a blue line for a pure r^(-8) correlation is flat. Second view: both are multiplied also by log^2(1/r), so the gold curve
  becomes a level line and the blue one climbs without bound.
Controls: a toggle between the two views. Drag the blue line up or down to try to match the gold curve. A selector chooses SU(2) or
  SU(3).
Motion: the blue line meets the gold curve at one point, which slides as the line is dragged, and the two separate on both sides.
Data: only the leading form 3 dim(g) / (pi^4 r^8 log^2(1/r)) is drawn. The theorem concerns the limit of small r.
Checks: the level line sits at 0.0924 for SU(2) and at 0.2464 for SU(3).
Reader takeaway: the logarithm is a fingerprint of a running coupling.
```
::::

::: warning
The word "nontrivial" has a precise range here. The theorem excludes the class [[eq-iy-class]] and finite polynomials in it. The group notes that it "does not rule out every description in terms of composites of Gaussian fields" [@ymg-assessment-1, section 7]. Nontriviality on this page always means this theorem. It does not rest on the operator product expansion discussed below, since free theories have such expansions as well.
:::

## The coupling measured in the theory {#iy-coupling}

The construction also has a running coupling that belongs to the limit and not only to the bare lattice.

:::: theorem {#t-iy-running title="The blocked coupling runs at the one-loop rate" source="ymg-assessment-1"}
Let $\gW(r)$ be the coupling obtained by blocking the Wilson action up to the first lattice spacing of the block sequence below $r$, then removing the cutoff, and then taking the subsequential infinite-volume limit. Then $\gW(r) > 0$ for small $r$, and
$$
\log(1/r)\,\gW(r)^2 \longrightarrow \frac1{2b_0} \qquad (r \downarrow 0) .
$$
::::

This is Theorem 7.2 of the assessment, already quoted as [[eq-af-thm72]]. The coupling is defined through the blocked action. A second coupling is defined from correlations of the continuum theory at separated points, and the ratio of the two tends to $1$. So the number that runs on the lattice is visible in the finished theory. Whether $\gW$ depends on the subsequence of boxes is not proved.

## Comparison with free gluons and with perturbation theory {#iy-perturbation}

Asymptotic freedom suggests that at short distance the theory looks like $\dim_\RR\lieg$ free Maxwell fields, one for each color. October proves this for the correlations of the stress tensor of the mixture $\Smix$, along one sequence of scales. November extends it to every phase and all small scales.

### Short products of fields {#iy-ope}

When two fields come close, their product acts like a sum of single local fields with coefficients that depend on the separation. This is the operator product expansion. October proves such an expansion with a remainder that improves as more local fields are included. Its coefficients do not depend on the other fields present or on the state. The cutoff "counts local observable label degrees, not loop orders" [@ymg-assessment-1, section 7].

### Matching at every finite order {#iy-orders}

November compares correlations with a perturbative reference. Let $g_X(r)$ be a coupling measured in the theory. For every finite order $K$, and for configurations of a fixed compact set of shapes scaled down to size $r$,
$$
\left\lvert S - \sum_{k\le K}g_X(r)^k\,C_k\right\rvert \le A_K\,\abs{g_X(r)}^{K+1},
$$ {#eq-iy-orders}
with the correlation and the coefficients $C_k$ rescaled to size one. The November assessment notes that this "does not assert convergence of the series" [@ymg-assessment-nov]. The constant $A_K$ may grow quickly with $K$.

What are the coefficients $C_k$? They come from a reference built inside the submission, meant to be conventional perturbation theory in Landau gauge with minimal subtraction. The assessment is explicit about the status: "Agreement of that reference with conventional Yang-Mills perturbation theory remains under review; human review so far is limited." It lists five comparisons to be made, on renormalization, dimensional continuation, composite operators, the flow and its uniqueness, and the scope of the operator product expansion.

So [[eq-iy-orders]] is proved for the reference, and the identity of the reference is under review. It is an error to quote only the first half.

## What a proof assistant checks {#iy-lean}

The proofs are written in Lean, a language in which a small program, the kernel, accepts a proof only if every step follows from the definitions and a short list of axioms.

| Item | Recorded value |
| --- | ---: |
| Lean version | 4.32.0 |
| Modules built | 9,470 |
| Build time in minutes | 184 |
| Errors | 0 |
| Declarations in the project | 250,319 |
| Declarations used by 17 principal results | 100,168 |

The numbers are the group's [@ymg-assessment-1, section 9]. The proof uses only three standard axioms of Lean, named `propext`, `Classical.choice`, and `Quot.sound`. No unproved placeholder is among them.

The group went further than rebuilding. It wrote its own statements of the main results and used Comparator, a tool that checks that a submitted proof establishes a separately written statement. Runs passed on October 30, November 3, and November 5, with names `YangMills.jointExistence`, `YMReview.Acceptance.combined_acceptance`, and `YMReview.OPE.constructed`. Four control runs behaved as they should, with one acceptance and three rejections.

One weakness came to light this way. After submitting, OpenAI told the group that its original public statement, `YangMills.jointExistence`, omitted some of the connections to the lattice that its proof establishes. The group's combined statement requires them, and the assessment of those connections rests on it [@ymg-assessment-1, section 9].

:::: figure {#f-ym-verification-map viz="ym-verification-map" height="520"}
The kernel checks that proofs follow from definitions, and people must judge whether the definitions mean what we think. No check reaches the mass gap or a unique infinite-volume limit.

```vizspec
Purpose: show which part of the construction each formal check looks at, and where no check looks.
Scene: a path runs from a gold lattice to a box with a smooth field, to a larger box, to a violet light cone. Eight round lenses A1 to
  A8 sit on the parts they examine. A7 is a ring around the others and A8 sits on its own branch. Three seals carry the Comparator
  dates. A thinner path for November ends in a half-filled disc. Two hollow red shapes, a gapped spectrum and a single merged box,
  have no lens.
Controls: select a lens to light the part it covers and show one line on its scope. A toggle switches between what the kernel
  settles and what people must judge.
Motion: light travels along the path to the selected lens. In the second position of the toggle the outlines of the definitions glow
  and the proof steps fade.
Data: scopes from the group's document on the formal checks. A1 phases and axioms, A2 operator content, A3 lattice and scale, A4
  leading trace law, A5 two-point scale, A6 translation Ward identities, A7 combined bundle, A8 operator product expansion.
Checks: seals are dated 30 October, 3 November, and 5 November 2026. A8 is not joined to the combined bundle. The red shapes have no
  lens in any state.
Reader takeaway: acceptance by a kernel is strong evidence about a precise statement and no evidence about anything else.
```
::::

### The scope of the checks {#iy-scope}

Each of the group's eight checks covers less than its title may suggest, and the group says so [@ymg-checks]. The check of phases and axioms, A1, is written for the scalar family generated by the trace. The check of the trace, A4, concerns only the leading law. A5 does not establish a nonzero reference mass. A8, on the operator product expansion, is a separate result that is not identified with the witness of the combined statement. None of the eight mentions a mass gap, because the submission does not claim one.

### Four kinds of doubt {#iy-doubt}

What could still be wrong? We sort the group's own cautions into four kinds.

**Meaning.** "Lean kernel acceptance determines whether the proof follows from its formal definitions and permitted axioms. It does not settle whether those definitions express the intended natural language problem" [@ymg-assessment-1]. In our phrase, a proof assistant checks the contract and not the wording.

**Setup.** The recorded Comparator runs were made on macOS without the process isolation available on Linux, and no second, independent kernel has checked the proof.

**Readability.** The code was written by a machine. Among its names are `Farewell.dead`, `Cake`, and `anxiety`, which tell a reader nothing about their content.

**Understanding.** The group reports "extensive (but not exhaustive) human review" of the Lean definitions and adds, "We do not claim to fully understand the proof yet."

None of these is a known error. They are the reason why this page says that the group judged a theorem to be proved, and why it names who did the judging.

::: recap
- The trace of the stress tensor vanishes classically and measures the running of the coupling in the quantum theory.
- In a selected phase its two-point function follows $3\dim_\RR\lieg/(\pi^4r^8\log^2(1/r))$ ([[t-iy-trace]]). A named class of free-field expressions cannot do this ([[l-iy-logs]]).
- The blocked coupling runs at the one-loop rate ([[t-iy-running]]).
- At every finite order the correlations match a specified reference. Whether that reference is textbook perturbation theory is under review.
- Lean accepts the proofs. People have to judge the definitions, and that work continues.

Chapter [[rotations-from-mirrors]] is a detour with a complete small proof in it. It shows how mirrors alone might force rotation symmetry.
:::
