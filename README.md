# millennium-explainers

Step-by-step explainers of the Millennium Prize Problems for readers with an undergraduate mathematics
degree. Each one is a single self-contained web page that starts from first principles and goes to the end
of the proof or to the current frontier, with rendered math and interactive 3Blue1Brown-style figures.

| Problem | Page | Status |
| --- | --- | --- |
| Riemann Hypothesis | [riemann](https://lhallee.github.io/millennium-explainers/riemann/) (`docs/riemann/index.html`) | compressed proof explainer (2026-12-22) |
| Birch and Swinnerton-Dyer Conjecture | [bsd](https://lhallee.github.io/millennium-explainers/bsd/) (`docs/bsd/index.html`) | rank proved, Lean-checked; leading term open (2026-12-22) |
| Navier-Stokes Existence and Smoothness | [navier-stokes](https://lhallee.github.io/millennium-explainers/navier-stokes/) (`docs/navier-stokes/index.html`) | forced proved; unforced pending certificate (2026-12-22) |
| Yang-Mills Existence and Mass Gap | [yang-mills](https://lhallee.github.io/millennium-explainers/yang-mills/) (`docs/yang-mills/index.html`) | existence proved; mass gap open (2026-12-22) |
| Poincare Conjecture | [poincare](https://lhallee.github.io/millennium-explainers/poincare/) (`docs/poincare/index.html`) | 3D solved (2003); smooth 4D disproved (2026-12-22) |

Two Millennium Prize Problems remain open and appear as status cards on the landing page:

- **Hodge Conjecture:** partial results for CM abelian varieties and related loci exist, while the general
  conjecture over all smooth projective complex varieties remains open.
- **P vs NP:** adjacent separations were released with Lean formalizations in late 2026 (algebraic
  VP != VNP and refutation of the Exponential Time Hypothesis), while Boolean P vs NP itself remains open.

## Reading

Read online at https://lhallee.github.io/millennium-explainers/, which GitHub Pages serves from `docs/` on
`main`. Or download the page for any problem and open it in any browser: each page is one self-contained
file that needs no network, no server, and no install. The section index stays open beside the text, and
every figure can be played or dragged.

## What every explainer must be

- Understandable, as far as the mathematics allows, to someone with an undergraduate mathematics degree.
- Complete from simple starting assumptions to the end of the proof or to the open boundary.
- Technical, with the intuition and the reason for each step in natural prose.
- One static page: scroll from start to finish, or jump between sections.
- Light: at most 6 MB, quick to open, and smooth on ordinary hardware.
- Math rendered as in LaTeX, and interactive canvas visuals in the 3Blue1Brown style.
- Sourced: known results cite the literature, and new results cite the proof they come from.

The full requirements, the working rules for agents, and the model guide are in [AGENTS.md](AGENTS.md). The
chapter and figure format is in [AUTHORING.md](AUTHORING.md).

## Building

```
npm install
npm run build          # every problem, into docs/
npm run build riemann  # one problem
npm run check riemann  # size, overflow, console errors, scroll budgets, and screenshots
```

Content lives in `problems/<problem>/`: chapters in Markdown with LaTeX math, one JavaScript file per
figure, and YAML for the glossary and the references. The shared template, styles, and figure kit are in
`shared/`, and the build scripts are in `build/`. Adding a problem means adding a folder.

## Primary sources

### Riemann Hypothesis (compressed exposition)

Rewritten around the compressed Alpoge-Claude proof and its human-readable reorganization, with
Alessandro Maria Masullo's unfinished 940-page draft covered concisely in Chapter 43 alongside audit notes.

- Levent Alpoge with Claude, four-page remark (2026-11-20): https://alpo.ge/remark.pdf
- Compressed Lean 4 rewrite (`lsernau/grh-lean`, 2026-11-25): https://github.com/lsernau/grh-lean
- Zhou, Terzopoulos, and Wu, compressing the Lean proof (arXiv:2612.13303):
  https://arxiv.org/abs/2612.13303
- Alessandro Maria Masullo, "The Music of the Primes" draft (2026-11-20):
  https://math216.wordpress.com/2026/11/20/hurried-announcement-alessandro-masullo-grh/

### Birch and Swinnerton-Dyer Conjecture

Covers the rank equality over Q, finiteness of Shafarevich-Tate groups for abelian varieties over number
fields, elliptic-curve RH, full BSD over global function fields, and arithmetic tensor geometry. The exact
leading-term formula over Q in rank 2 and higher remains open.

- OpenAI Math, BSD rank over Q (2026-12-19):
  https://github.com/openai/math/blob/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf
- OpenAI Math, finiteness of Tate-Shafarevich groups (2026-12-19):
  https://github.com/openai/math/blob/main/preprints/Finiteness-of-Tate-Shafarevich-groups-of-abelian-varieties-over-number-fields-December-19-2026/paper.pdf
- OpenAI Math, elliptic-curve RH and symmetric powers (2026-12-19):
  https://github.com/openai/math/blob/main/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/paper.pdf
- OpenAI Math, Tate conjecture for divisors in positive characteristic (2026-12-19):
  https://github.com/openai/math/blob/main/preprints/The-Tate-conjecture-for-divisors-in-positive-characteristic-December-19-2026/paper.pdf
- OpenAI Math, arithmetic tensor geometry (2026-12-11):
  https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf
- OpenAI Math, exact BSD from low Selmer corank (2026-10-07):
  https://github.com/openai/math/blob/main/preprints/Exact-Birch-Swinnerton-Dyer-Formula-from-Low-Selmer-Corank-October-7-2026/exact-bsd-low-selmer-corank.pdf
- Lean documentation for family 386: https://github.com/openai/math/blob/main/lean/docs/386.md

### Navier-Stokes Existence and Smoothness

Contrasts OpenAI's Lean-verified forced 3D breakdown (Clay options C and D) plus unforced 3D Euler blow-up
against Alpoge and Buckmaster's unforced 3D Navier-Stokes paper and Lean package (still conditional on the
unpublished 128-bit Arb/FLINT certificate and unrebuilt Nov 20 patch).

- Clay Mathematics Institute problem statement:
  https://www.claymath.org/wp-content/uploads/2022/06/navierstokes.pdf
- OpenAI, `NavierStokesAndEuler` repository (2026-09-08): https://github.com/openai/NavierStokesAndEuler
- OpenAI, forced 3D Navier-Stokes paper:
  https://cdn.openai.com/pdf/32d9f210-8b73-45e0-91bc-82a30aef8a9a/navier-stokes.pdf
- OpenAI, unforced 3D Euler paper:
  https://cdn.openai.com/pdf/315b36cd-ec98-4023-8342-93345194ece1/euler.pdf
- Alpoge and Buckmaster, unforced 3D Navier-Stokes repository (2026-11-20):
  https://github.com/tristanbuckmaster/navier-stokes

### Yang-Mills Existence and Mass Gap

Covers OpenAI's 4D continuum existence construction and the independent Yang-Mills Group assessments
alongside Sussman and Alpoge's work in progress. Infinite-volume uniqueness, mass gap, and confinement
remain open.

- Clay Mathematics Institute problem page:
  https://www.claymath.org/millennium/yang-mills-the-maths-gap/
- OpenAI, first submission (received 2026-10-27, archived 2026-10-28):
  https://github.com/yang-mills-group/OpenAI-YM-20261028
- OpenAI, second submission (2026-11-04): https://github.com/yang-mills-group/OpenAI-YM-20261104
- Yang-Mills Group assessments and formal check notes: https://github.com/yang-mills-group/YM
- Yang-Mills Group November assessment PDF:
  https://github.com/yang-mills-group/submissions/blob/main/docs/assessments/november-4-assessment.pdf
- Sussman and Alpoge, Yang-Mills LLM experiment (work in progress):
  https://github.com/ethanwsussman/Yang--Mills-LLM-experiment

### Poincare Conjecture

Follows Perelman's solved 3D proof (2002-2003, Clay Prize 2010), then closes with a dimension-4 epilogue
contrasting topological 4D (Freedman 1982) against OpenAI's smooth 4D disproof (2026-12-04, family 381).

- Clay Mathematics Institute problem statement:
  https://www.claymath.org/wp-content/uploads/2022/06/poincare.pdf
- Grigori Perelman, Ricci flow entropy formula (2002): https://arxiv.org/abs/math/0211159
- Grigori Perelman, Ricci flow with surgery (2003): https://arxiv.org/abs/math/0303109
- Grigori Perelman, finite extinction time (2003): https://arxiv.org/abs/math/0307245
- Michael Freedman, topology of four-dimensional manifolds (1982):
  https://doi.org/10.1090/S0273-0979-1982-15003-0
- OpenAI Math, connected-sum monoid of smooth homotopy four-spheres (2026-12-04):
  https://github.com/openai/math/blob/main/preprints/The-connected-sum-monoid-of-smooth-homotopy-four-spheres-December-4-2026/paper.pdf
