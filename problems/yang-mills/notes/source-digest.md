# Source digest

What the five local sources say, read on 2026-12-22. Block quotes are verbatim, except that dashes are set as single
hyphens, line breaks and extraction artifacts are repaired, and a formula that the extraction broke is described in
the text around the quote. Text outside block quotes is our paraphrase. Chapter writers may quote from here, but should
open the PDF before quoting a formula.

| Digest section | File under `sources/yang-mills/` |
| --- | --- |
| 1 | `extracted/clay_yang_mills_jaffe_witten.txt` (14 pages, complete) |
| 2 | `extracted/assessment_1.txt` (30 of 35 pages, the end of the Lean glossary is missing) |
| 3 | `ym-committee/submissions/openai-20261028/docs/checks.md` |
| 4 | `extracted/november_4_assessment.txt` (1 page, complete) |
| 5 | `extracted/ym4_assembly_overview.txt` (24 pages, complete) |
| 6 | `sussman-alpoge-ym/README.md` and the manuscript `RPM1.tex` (statement and proof sketch only) |

## 1. Jaffe and Witten, the official problem

**The problem** (p. 6).

> Prove that for any compact simple gauge group G, a non-trivial quantum Yang-Mills theory exists on R4 and has a mass
> gap ∆ > 0. Existence includes establishing axiomatic properties at least as strong as those cited in [45, 35].

Reference 45 is Streater and Wightman. Reference 35 is Osterwalder and Schrader, both papers.

**What existence means** (p. 6).

> To establish existence of four-dimensional quantum gauge theory with gauge group G, one should define a quantum field
> theory (in the above sense) with local quantum field operators in correspondence with the gauge-invariant local
> polynomials in the curvature F and its covariant derivatives

> Correlation functions of the quantum field operators should agree at short distances with the predictions of
> asymptotic freedom and perturbative renormalization theory, as described in textbooks. Those predictions include among
> other things the existence of a stress tensor and an operator product expansion, having prescribed local singularities
> predicted by asymptotic freedom.

**What the mass gap means** (p. 6).

> A quantum field theory has a mass gap ∆ if H has no spectrum in the interval (0, ∆) for some ∆ > 0. The supremum of
> such ∆ is the mass m, and we require m < ∞.

Here $m$ is their mass. On our page $m$ is the size of the matrices, so the mass is written "the largest gap".

**The compactness footnote** (p. 12, footnote 2). This matters for a subsequential limit.

> We specifically exclude weak-existence (compactness) as the solution to the existence part of the Millennium problem,
> unless one also uses other techniques to establish properties of the limit (such as the existence of a mass gap and the
> axioms).

**Why the gap matters twice** (pp. 6 and 12).

> In addition the existence of a uniform gap for finite-volume approximations may play a fundamental role in the proof of
> existence of the infinite-volume limit.

> New ideas are needed to prove the existence of a mass gap that is uniform in the volume of space-time.

**The state of the art they describe** (pp. 7 and 11).

> In fact, at present we do not know any non-trivial relativistic field theory that satisfies the Wightman (or any other
> reasonable) axioms in four dimensions.

> While this work in three dimensions is important in its own right, a qualitative breakthrough came with Balaban's
> extension of this analysis to four dimensions [3]. This includes an analysis of asymptotic freedom to control the
> renormalization group flow as well as obtaining quantitative estimates on effects arising from large values of the gauge
> field.

> Reflection positivity holds for the Wilson approximation [36], a major advantage; few methods exist to recover reflection
> positivity in case it is lost through regularization

Confinement is not part of the prize. It is listed among "natural extensions" (p. 6), together with an isolated
one-particle state.

## 2. The first assessment, 10 November 2026

### The judgment (p. 1)

> In our judgment the submission proves that a relativistic quantum field theory satisfying the Wightman axioms can be
> constructed as a scaling limit of four-dimensional Wilson lattice gauge theory for any simple compact gauge group. It
> does not prove that the infinite-volume limit is unique or that there is a mass gap.

> Subsequential convergence to an infinite-volume limit is then proven using compactness, and this limit is not proven to be
> unique. Any chosen subsequential limit admits a decomposition into component theories (pure phases), each proven to
> satisfy the Osterwalder-Schrader axioms.

> OpenAI's construction does not certify the full Jaffe-Witten problem: no mass gap is claimed. Uniqueness across volume
> subsequences and agreement of the component theories are also unresolved.

> We believe that the failure to prove uniqueness of the large volume limit and of the vacuum is not inconsistent with the
> general expectation that the infinite-volume limit and the true Yang-Mills vacuum are unique.

> We do not claim to fully understand the proof yet.

The assessment uses the Lean sources and "does not draw on the separate informal proof manuscript". It was prepared by
Michael R. Douglas, Arthur Jaffe, Ron Nissim, and Fred Rajasekaran, with contributions from other group members and
consultants, and approved by the entire group (p. 22). The group says it has no present connection to the Clay
Mathematics Institute. On the date, see the last section of `OUTLINE.md`.

### The four requirements (section 1, p. 3)

A nontrivial theory satisfying the axioms, Yang-Mills local fields, the predicted short-distance behavior, and a
positive mass gap, stated as $\spec(H) \subset \{0\} \cup [\Delta, \infty)$ with a finite supremum of such gaps. On the last
one, the submission "provides no evidence for or against a mass gap in the theory" (section 2).

### The ultraviolet limit (section 4, Theorem 4.1)

The lattice law is $Z^{-1}\exp[-\beta_{N,p}\sum_{\plaq}(1 - \tfrac1m\Re\Tr U_{\plaq})]\prod_e \dd h(U_e)$. Theorem 4.1
gives spacings $a_N \to 0$ with

$$\sup_p\left\lvert \frac{\beta_{N,p}}{\log(a_N^{-1})} - \frac{11\Cg}{24\pi^2}\right\rvert \to 0,$$

and the limit $S_p(v;f)$ exists along the entire chosen spacing sequence for each volume. The kernels are smooth away from
coincident points.

> The proof defines an explicit RG map for the leading (marginal) terms in the action, following the general approach of
> Balaban but with many improvements such as a gauge fixing invariant under discrete lattice symmetries. This agrees with the
> standard one-loop RG, and bounds on the irrelevant terms are shown to propagate through this map. This leads to parametric
> bounds on the irrelevant terms in the UV and control of the RG trajectory.

There is "no universality result for the types of sequences of spacings", and convergence is proved for smooth compactly
supported tests away from coincidences. The construction gives correlation functions and reconstructed fields. It does
not give a continuum probability measure. The assessment text we read does not describe a treatment of large fields.

### The infinite-volume limit (section 5, Theorem 5.1)

Every increasing sequence of volumes has a refinement along which all correlations converge at once. The proof is an
Arzela-Ascoli argument from local boundedness and equicontinuity.

> These general mechanisms are not specific to Yang-Mills; the construction-specific input is control of the renormalized
> lattice observables, uniformly in the spacing.

> The conclusion is subsequential infinite-volume existence, and it remains unresolved whether the limiting correlations
> depend on the chosen subsequence. Jaffe-Witten's formulation of the Millennium Prize Problem regards a subsequential limit
> obtained via compactness as insufficient, unless additional arguments establish the requisite properties of the limit. The
> OpenAI reconstruction and local-field theorems supply substantial information beyond compactness.

### Phases and reconstruction (section 6, Theorem 6.1)

The limit is an average $\Smix(v;f) = \int \Sph(v;f)\,\dd\nu(\xi)$ of components. Each component clusters. The mixture is
not proved to. Each component reconstructs to a theory with these properties: translation spectrum, positive energy, and
vacuum uniqueness; common domain, regularity, adjoints, and cyclicity; Poincare covariance; local commutativity; analytic
continuation and recovery of correlations; and faithfulness of the fields.

> The source proves that an OS reconstruction theorem can also be applied to the original infinite-volume theory
> corresponding to any particular subsequential limit; however, the reconstructed Wightman theory is not proven to have a
> unique vacuum state.

> Finally, one must show that the Euclidean invariance is not spontaneously broken in the limiting state. This follows if the
> flux of stress-energy falls off sufficiently rapidly at infinity. This is shown by an intricate argument using reflection
> positivity in multiple orthogonal planes.

### Evidence that it is Yang-Mills (section 7)

- **Theorem 7.1.** In a selected phase the centered stress trace satisfies
  $\lim_{r \downarrow 0} r^8\log^2(1/r)\,S_{\Theta,\Theta}(-\tfrac r2e_0, \tfrac r2e_0) = 3\dim_{\RR}\lieg/\pi^4$. The Lean name is
  `YangMills.Hierarchy.Properties.nonfree`, and this is the source of nontriviality.
- **Theorem 7.2.** $\log(1/r)\,\gW(r)^2 \to 1/(2b_0)$ with $b_0 = 11\Cg/(48\pi^2)$. The submission does not prove that $\gW$ is
  independent of the subsequence.
- **Free-field comparison.** Along one common sequence $r_k \downarrow 0$, averaged stress-tensor correlations converge
  to those of $\dim_{\RR}\lieg$ independent free Maxwell fields.
- **Operator product expansion.** The remainder after labels of degree at most $D$ is at most $r^{D+1-w-\varepsilon}$, with
  $w$ the total degree of the fields brought together. The coefficients do not depend on the other fields or the phase.
  Their independence of the subsequence is not proved.

> The theorem excludes the specified finite free-field descriptions but does not rule out every description in terms of
> composites of Gaussian fields.

> The cutoff D counts local observable label degrees, not loop orders. Perturbative agreement to all orders remains unproved.

### Open questions (section 8, p. 13)

> 1. Establish convergence (rather than finding convergent subsequences) and uniqueness of the infinite-volume limit.
> 2. Define a probability measure for the continuum theory on an appropriate space, leading to the Schwinger functions of the
> OpenAI construction.
> 3. Establish a uniform mass gap, giving exponential decay of corresponding correlations and a spectral gap in the
> Osterwalder-Schrader Hamiltonian.
> 4. Construct Wilson loop observables and relate them to the local observables in the OpenAI construction. Establish the area
> law for Wilson loops.
> 5. Construct single-particle states and analyze their energy-momentum spectrum.

### Lean verification (section 9)

> Lean kernel acceptance determines whether the proof follows from its formal definitions and permitted axioms. It does not
> settle whether those definitions express the intended natural language problem. For that reason, we did extensive (but not
> exhaustive) human review of the Lean definitions in the glossary below

The group rebuilt 9,470 modules in about 184 minutes with Lean 4.32.0 and no errors. There are 250,319 project
declarations, of which 100,168 are used by the 17 principal results. The only axioms are `propext`, `Classical.choice`, and
`Quot.sound`. Comparator accepted three targets: `YangMills.jointExistence` on 30 October,
`YMReview.Acceptance.combined_acceptance` on 3 November, and `YMReview.OPE.constructed` on 5 November. The recorded runs used
macOS without process isolation and without a second, external kernel.

> Universality, infrared uniqueness and full perturbative agreement remain open (Section 8).

## 3. What the formal checks cover

> A successful build establishes those formal propositions. Human review is still needed to establish that the definitions
> and statements express the intended physics and mathematics.

> The combined theorem does not assert uniqueness of the large-volume limit, a mass gap, confinement, or all-orders
> perturbative matching. It asserts full fixed-volume UV convergence and the submitted form of IR extraction. Neither a unique
> phase nor a unique thermodynamic limit is inferred.

| Check | Formal interface | Its stated limit |
| --- | --- | --- |
| A1 | `PhaseAndOS` | the independent axiom check concerns the scalar stress-trace family, not all fields |
| A2 | `OperatorContent` | no comparison with an independently built Hilbert space |
| A3 | `LatticeAndScale` | relates finite lattice law, ultraviolet limit, and extracted infrared limit on one family |
| A4 | `LeadingTrace` | leading short-distance law only |
| A5 | `TwoPointScale.MassLimit` | does not establish a nonzero intrinsic continuum reference mass |
| A6 | `TranslationWard` | translation Ward identity for every central field and every phase |
| A7 | `SourceConclusions` | bundling does not by itself validate every source definition |
| A8 | `YMReview.OPE.constructed` | a separate endpoint, not identified with the combined witness |

> This is not all-orders perturbative matching.

> They do not establish a nonzero intrinsic continuum reference mass.

> The November submission and its additional perturbative matching claims are also outside its scope.

## 4. The November assessment, 25 November 2026

> OpenAI's November submission strengthens the checks that the construction has the intended Yang-Mills fields and
> short-distance behavior. Its principal addition is matching to a specified perturbative reference at every finite order.
> Agreement of that reference with conventional Yang-Mills perturbation theory remains under review; human review so far is
> limited.

> Both releases construct a Wightman theory from four-dimensional Wilson lattice gauge theory for the stated simple groups,
> taking a full ultraviolet limit at fixed volume and then a subsequential infinite-volume limit.

> Both combined targets passed Comparator with standard Lean axioms only. Neither release establishes a mass gap or a unique
> infinite-volume limit.

**The matching bound.** For every finite order $K$, the correlation at scale $r$ differs from the first $K+1$ terms of the
reference series by at most a constant times $\lvert g_X(r)\rvert^{K+1}$, uniformly on compact sets of separated shapes.
The constant depends on the order. The assessment writes the order as $N$, which our page keeps for the cutoff.

> The proof compares the continuum limit of lattice coefficients with continuum flow solutions, matching sums at each order.
> It does not assert convergence of the series.

**What is still being compared.** Renormalization, dimensional continuation, composite operators, flow and uniqueness, and
the expansion's scope. One finite diagram check is also incomplete.

> The four-leg ghost box has analytic, structural Lean and numerical checks; its final evaluator equality remains unproved in
> Lean.

> Separated-point bounds do not establish contact identities or an off-shell operator algebra.

The release also extends the free Maxwell comparison to every phase and all sufficiently small scales.

## 5. The YM4 assembly outline of Sussman and Alpöge

**The target** (p. 2). It is $\SU(2)$ only, and one scalar field, the action density.

> For sufficiently small reference coupling, a volume-first subsequential continuum limit of the renormalized scalar action
> density has a nontrivial phase whose correlations satisfy the Osterwalder-Schrader properties on Schwartz tests flat on
> coincidence diagonals.

The outline calls this "Target, conditional on the estimates below".

> At every fixed spacing we first choose an infinite-volume Gibbs state. We then let the spacing tend to zero along the
> first-passage sequence constructed in RT.

**Status of the fifteen boxes** (pp. 1, 19, and 20). Page counts are from the 1,394-page source.

| Box | Topic | Pages | Status |
| --- | --- | ---: | --- |
| LP | lattice states and reflection positivity | 19 | complete |
| BA | block averaging and gauge geometry | 43 | complete |
| MB | linear lattice PDE | 192 | complete |
| NB | nonlinear lattice PDE | 166 | not closed |
| GI | Gaussian block integration | 23 | complete |
| RS | one small-field step | 92 | not closed |
| EM | iteration of regular interactions | 11 | complete |
| B | boundary terms and retained integrals | 112 | not closed |
| LF | the R-operation for large fields | 89 | not closed |
| RC | counterterm calculations | 40 | not closed |
| RT | full trajectory and partition stability | 28 | complete |
| SI | scalar sources and insertion bounds | 51 | complete |
| CP | conditional laws and Gaussian comparison | 109 | not closed |
| FP | short-distance asymptotics | 18 | complete |
| CL | scalar continuum assembly | 18 | complete |

"Complete" is weaker than it sounds.

> Green means the deduction from its stated inputs is complete, including when those inputs remain unproved. Amber means part
> of the box's own argument remains unfinished.

> The green target records the final conditional deduction; the full construction still requires the open input boxes.

> The classification uses the supplied arguments and explicit remaining tasks; it does not claim a new independent proof audit
> of the entire manuscript.

**On Balaban** (p. 13 for the first quotation, p. 11 for the second). Chapter 6 needs this.

> Bałaban's effective-density and stability arguments supply the renormalization framework. His large-field paper leaves
> physical observable expectations for further analysis

> the perturbative tuning theorem is announced with proof deferred in [Ba87, Theorem 2, p. 259], and [Ba89, p. 355] explicitly
> retains the running-coupling hypothesis.

**Its nontriviality** (p. 17). For small $d$ the connected two-point function lies between positive constants times
$d^{-8}/[\log(1/d)]^2$. This is the same power and logarithm as Theorem 7.1 of the assessment.

## 6. The repository and the rotation theorem

> This repository contains work-in-progress, written largely by LLM. Its content has not been satisfactorily vetted. All
> claims should be understood as tentative, pending verification.

The README lists QED3 at 242 pages, YM3 at 857 and 1,201 pages, and a YM4 manuscript that is unfinished. The Yang-Mills group
lists the submission of 15 November 2026 with the assessment entry "work in progress".

**The rotation theorem** (abstract of `RPM1.tex`).

> For tensor representations with planar weights of absolute value at most two, we prove that reflection positivity across the
> coordinate and diagonal hyperplanes implies

covariance of the correlation functions under $\OO(d)$, away from coincidences. The hypotheses are an exponential moment
bound, translation invariance, and reflection positivity across $\{x_j = 0\}$ and $\{x_j \pm x_k = 0\}$. The sketch proves
three facts about the largest angular frequency $M_n$ of an $n$-point function: $M_n \le 3n$,
$2M_{a+b} \le M_{2a} + M_{2b}$, and $M_{2a} \in 8\ZZ$. Together with $M_0 = 0$ they force every $M_n$ to vanish.

> Reflection positivity must still be proved for the lattice measure. The symmetry of the lattice identifies the relevant
> hyperplanes; it does not by itself imply the positivity inequality.

The manuscript shows that contact terms can break the symmetry at coincident points, and that the weight limit of two
cannot be raised to three uniformly. We have read the statement and the sketch. We have not checked the proof.
