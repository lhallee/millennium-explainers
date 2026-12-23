# Yang-Mills existence and mass gap: outline

Status on 2026-12-22: architecture, notation, sources, framing, and figure briefs are written. No chapter, glossary
file, or figure module exists yet.

## The one idea of the page

A quantum field theory is a limit, and a limit can fail in two directions. Going to short distances, asymptotic
freedom makes the coupling weaker at each step, and that is what a renormalization group proof can hold on to. The
2026 construction does this and gets a theory. Going to long distances, the same formula makes the coupling
stronger, the method loses its grip, and that is where the mass gap lives. One curve, the running coupling, explains
both why existence could be proved and why the gap was not. Chapter 5 draws the curve, and every later chapter
points back to it.

## The boundary, stated once

Every chapter must be consistent with this table. If a sentence blurs it, the sentence is wrong.

| Claim | Status | Where |
| --- | --- | --- |
| A 4D Wightman theory as a scaling limit of Wilson lattice theory, any compact simple $G$ | proved | Assessment 1, p. 1 |
| Ultraviolet limit at fixed volume, along the whole chosen spacing sequence | proved | Theorem 4.1 |
| Infinite-volume limit along a subsequence | proved | Theorem 5.1 |
| Each phase satisfies the Wightman axioms, with a unique vacuum | proved | Theorem 6.1 |
| Nontrivial two-point function of the stress trace, in a selected phase | proved | Theorem 7.1 |
| Asymptotic freedom with the expected one-loop coefficient | proved | Theorem 7.2 |
| Matching to a specified perturbative reference at every finite order | proved in Lean | November submission |
| That reference is conventional Yang-Mills perturbation theory | under review | November assessment, section 3 |
| Independence of the subsequence, uniqueness of the infinite-volume limit | open | Assessment 1, section 8 |
| Mass gap $\Delta > 0$ | open | Assessment 1, sections 2 and 8 |
| Area law, confinement | open | Assessment 1, section 8 |
| Single-particle states, any lower bound on the glueball spectrum | open | Assessment 1, section 8 |
| The Sussman-Alpöge YM4 construction | conditional, work in progress | Overview, section 13 |

The official statement adds a subtlety that chapters 3 and 8 must face. A footnote of Jaffe and Witten excludes
existence by compactness alone, "unless one also uses other techniques to establish properties of the limit". The
group addresses this directly and says that the reconstruction and local-field theorems "supply substantial
information beyond compactness". The page reports both sentences and does not rule on the prize.

## Part I. Non-abelian gauge theory and the axioms

**1. Parallel transport on a grid** (`01-parallel-transport-on-a-grid`). Needs linear algebra and partial
derivatives.
- Carry an arrow from site to site, with a rotation on every edge. The gauge field is the rule for the carrying, and
  a change of local frame changes the rule but not what a closed trip does.
- The bundle and the connection, introduced as names for what the reader has just done.
- Around one small square the product is $U_{\plaq} = I + a^2F_{\mu\nu} + O(a^3)$, so $F = \dd A + A \wedge A$ comes
  out of the calculation. The commutator is the new term, and it is the reason the field interacts with itself.
- The Yang-Mills action and the classical equations, and the fact that classical waves are massless.
- Figures: `ym-plaquette-holonomy`, `ym-loop-to-curvature`.

**2. From a path integral to axioms** (`02-from-path-integral-to-axioms`). Needs chapter 1.
- The weight $\exp(-\text{action})$ on all fields, and why the formula is not yet a definition.
- Imaginary time turns oscillation into decay. Correlations of a Euclidean theory are averages.
- Reflection positivity, derived in a two-level example where one line of algebra shows it is the positivity of a
  Hilbert space norm.
- The Osterwalder-Schrader and Wightman axioms in plain words, and the reconstruction theorem between them.
- Figures: `ym-reflection-positivity`, `ym-os-bridge`.

**3. What the prize asks** (`03-what-the-prize-asks`). Needs chapter 2.
- The statement of Jaffe and Witten, quoted, then unpacked into the four features listed in Assessment 1.
- Existence and the mass gap are separate requirements. The table above appears here in the reader's language.
- The compactness footnote, the condition that the mass be finite, and what "non-trivial" rules out.
- Figure: `ym-clay-ledger`.

## Part II. The lattice, asymptotic freedom, and Balaban's wall

**4. Wilson's lattice** (`04-wilsons-lattice`). Needs chapters 1 and 2.
- Group elements on edges and the plaquette action. On a finite lattice the integral is over a compact space, so it
  exists with no gauge fixing.
- The naive continuum limit of the action, with the assessment's normalization.
- Reflection positivity survives the lattice, while rotation symmetry does not. This debt is paid in chapters 8 and 10.
- Figure: `ym-wilson-lattice`.

**5. Asymptotic freedom** (`05-asymptotic-freedom`). Needs chapter 4.
- What a running coupling is. The one-loop law $\dd g^{-2}/\dd\log(1/r) = 2b_0$ with $b_0 = 11\Cg/(48\pi^2)$, and the
  opposite sign in quantum electrodynamics. The coefficient is quoted, and the chapter says so.
- Why the naive limit fails: with $\beta$ held fixed the physical size of everything shrinks with the lattice. The
  bare coupling must be tuned as $\beta \approx 2b_0\log(1/a)$.
- The same curve read toward long distance, as a warning for Part IV.
- Figures: `ym-beta-flow`, `ym-tuned-limit`.

**6. Balaban's wall** (`06-balabans-wall`). Needs chapter 5.
- Block averaging as integration a few scales at a time, and gauge fixing inside a block.
- The papers of 1984 to 1989, with what they prove and what they assume. The 1987 to 1989 stability theorems keep a
  hypothesis on the running couplings, and observable expectations were left for later work.
- Small fields and large fields. Large fields are rare at each plaquette, but the number of plaquettes grows like
  $a^{-4}$ and wins, so they cannot be thrown away. The one-plaquette calculation is ours and is labeled as such.
- Figures: `ym-blockspin-grid`, `ym-small-large-field`, `ym-gauge-slice`.

## Part III. The 2026 existence proof and its verification

**7. The limit in a fixed box** (`07-the-limit-in-a-fixed-box`). Needs chapter 6.
- Renormalized lattice observables attached to gauge-invariant polynomials.
- Theorem 4.1 with its two halves: the tuning law for $\beta_{N,p}$, and convergence of every correlation along the
  whole spacing sequence, for tests away from coincident points.
- The mechanism as the assessment describes it: an explicit renormalization map for the leading terms, in the general
  approach of Balaban, with a gauge fixing that respects the lattice symmetries, and bounds on irrelevant terms that
  propagate. The correlations are Cauchy in $N$.
- Not claimed: a continuum probability measure, or independence of the choice of spacings.
- Figure: `ym-rg-trajectory`.

**8. Infinite volume and its phases** (`08-infinite-volume-and-its-phases`). Needs chapter 7.
- Theorem 5.1. Uniform bounds and equicontinuity, then Arzela-Ascoli. One subsequence serves all correlations.
- Why a subsequence is weaker than a limit, and the footnote of chapter 3 again.
- The limit splits into phases, each of which clusters. Reconstruction gives each phase a Wightman theory.
- Euclidean invariance in three parts: symmetric gauge fixing, a conserved stress tensor with Ward identities, and an
  argument with several mirrors that excludes spontaneous breaking.
- Figures: `ym-volume-subsequences`, `ym-phase-mixture`.

**9. Is it Yang-Mills?** (`09-is-it-yang-mills`). Needs chapter 8.
- Nontriviality comes from the trace law of Theorem 7.1: a squared logarithm that no finite free-field expression of
  the stated class can imitate. The running coupling of Theorem 7.2 and the operator product expansion are separate
  evidence of identity.
- The November submission: matching at every finite order to a specified reference, and the five comparisons that the
  group still lists.
- What Lean and Comparator certify, and what they cannot. The four remaining kinds of doubt: whether the definitions
  say what we mean, the limits of the recorded setup, code that is hard to read, and a group that says "We do not
  claim to fully understand the proof yet."
- Figures: `ym-trace-law`, `ym-verification-map`.

**10. Rotations from mirrors** (`10-rotations-from-mirrors`). Needs chapters 2 and 8.
- The independent program of Sussman and Alpöge: QED3 and YM3 manuscripts, and an unfinished YM4 assembly. The scope of
  the YM4 outline is $\SU(2)$ and the scalar action density, with volume taken first and the spacing second. Six of its
  fifteen boxes are not closed, and its authors ask for caution.
- The reflection trick as a self-contained piece of mathematics. Two mirrors at 45 degrees give $H \ge \lvert P\rvert$,
  that bounds the angular frequencies, and then arithmetic removes them all.
- The chapter proves the arithmetic step in full and sketches the analytic one. The manuscript is not independently
  verified, and the chapter says so.
- Figures: `ym-rp-mirrors`, `ym-integer-ladder`.

## Part IV. The open half: uniqueness and the mass gap

**11. The mass gap** (`11-the-mass-gap`). Needs chapters 5 and 9.
- The spectral condition, and what it means for correlations: a gap gives exponential decay, and massless waves give a
  power law. A unique vacuum is not a gap.
- Wilson loops, area against perimeter, and confinement. The exact two-dimensional formula is used as a model and is
  labeled as one. Confinement and the gap are related but distinct.
- Why the engine of Part III stops: each step toward long distance raises the coupling, so the small parameter is gone
  after finitely many steps.
- Figures: `ym-spectrum-gap`, `ym-area-perimeter`.

**12. What would close the prize** (`12-what-would-close-the-prize`). Needs chapter 11.
- The five open questions of Assessment 1, in order, with what each would add.
- A gap that is uniform in the volume would do double duty, since Jaffe and Witten suggest that it may also be the key
  to the infinite-volume limit.
- The final ledger. The chapter links back to the figure of chapter 3 and adds no new one.

## Figure count

Twenty figures. The authoring guide plans two to four per chapter, and the brief caps the page at twenty, so chapters
3, 4, and 7 carry one each and chapter 12 carries none.

## Sources

| Key | Used for |
| --- | --- |
| `jaffe-witten` | the problem, its two requirements, the compactness footnote, the state of the art in 2000 |
| `ymg-assessment-1` | the October construction, Theorems 4.1 to 7.2, Lean verification, open questions |
| `ymg-checks` | the exact scope of checks A1 to A8 |
| `ymg-assessment-nov` | the November submission and the comparisons still to be made |
| `sussman-alpoge-repo`, `sussman-alpoge-ym4`, `sussman-alpoge-rp1` | chapter 10 |
| `balaban-1984a` to `balaban-1989b` | chapter 6, cited as described in the YM4 outline |

## Where the sources corrected the plan

- Nontriviality rests on the trace law, `YangMills.Hierarchy.Properties.nonfree`. It does not rest on the operator product
  expansion.
- "Large-field suppression" is Balaban's language and that of the YM4 outline. The assessment does not describe how the
  submission treats large fields, so chapter 7 must not claim a mechanism there.
- The first submission has two dates. The group received it on 27 October, and the archive and the assessment say
  28 October. The page says "October 2026" and gives both dates once, in chapter 9.
- The two programs take their limits in opposite orders. OpenAI removes the lattice first, and the YM4 outline takes the
  infinite volume first.
- The sources name four preparers of the first assessment. They do not list the group's full membership, so the page
  writes "the Yang-Mills group" and names no other member.
- Pages 31 to 35 of the first assessment, the end of its Lean glossary, are missing from the extracted text. Read them in
  the PDF before quoting a glossary entry.
- Gribov's paper on gauge copies is not among the local sources. Chapter 6 may explain gauge copies, but it needs a
  verified reference before it attributes them.
