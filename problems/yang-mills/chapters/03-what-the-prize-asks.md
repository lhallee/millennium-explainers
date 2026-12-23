---
id: what-the-prize-asks
title: What the prize asks
part: 1
summary: Read the official problem sentence by sentence, split it into four features, and record which of them the 2026 construction addresses and which stay open.
needs: [path-integral-to-axioms]
---

::: plain
The prize asks for two things. First, show that the quantum theory exists. Second, show that its lightest excitation costs a definite amount of energy, so nothing in the theory is arbitrarily cheap to create. In 2026 the first
was proved, in a sense this chapter makes precise. The second is open.
:::

The whole problem fits in two sentences, and nearly every word carries a condition. We quote them, take them apart with the vocabulary of chapter [[path-integral-to-axioms]], and end with a table that the rest of the page has to respect.

## The official words {#wp-words}

The statement is by Arthur Jaffe and Edward Witten. We typeset their symbols, and their reference numbers 45 and 35 point to the book of Streater and Wightman and to the two papers of Osterwalder and Schrader.

> Prove that for any compact simple gauge group $G$, a non-trivial quantum Yang-Mills theory exists on $\RR^4$ and has a mass gap $\Delta > 0$. Existence includes establishing axiomatic properties at least as strong as those cited in [45, 35].

This is the official problem [@jaffe-witten, p. 6]. The text around it says what the words mean. On existence:

> To establish existence of four-dimensional quantum gauge theory with gauge group G, one should define a quantum field theory (in the above sense) with local quantum field operators in correspondence with the gauge-invariant local polynomials in the curvature F and its covariant derivatives

> Correlation functions of the quantum field operators should agree at short distances with the predictions of asymptotic freedom and perturbative renormalization theory, as described in textbooks.

Those predictions include a stress tensor and an operator product expansion, which describes what two fields look like when they come close together. On the gap [@jaffe-witten, p. 6]:

> A quantum field theory has a mass gap $\Delta$ if $H$ has no spectrum in the interval $(0, \Delta)$ for some $\Delta > 0$. The supremum of such $\Delta$ is the mass $m$, and we require $m < \infty$.

On this page the letter $m$ is the size of our matrices, so we call that supremum the largest gap.

Three phrases deserve a second look.

**"Any compact simple gauge group."** A proof for $\SU(2)$ alone would not be enough. The construction must work for all of them, although the numbers in it may depend on $G$.

**"On $\RR^4$."** A theory in a finite box is a step on the way. The box has to be removed.

**"Non-trivial."** Four-dimensional theories that satisfy every axiom have long been known, and they describe particles that pass through each other. Such free theories have Gaussian correlations: every correlation is built from the two-point functions by adding
products over pairings. A trivial limit is a real danger, since a careless limit of an interacting lattice model can lose its interaction. When the problem was posed, its authors wrote that "at present we do not know any non-trivial relativistic field theory that satisfies the Wightman (or any other reasonable) axioms in four dimensions" [@jaffe-witten, p. 7].

## Four features {#wp-four}

The first assessment splits the request into four features [@ymg-assessment-1, p. 3]. The split is the group's, and sorting them into two columns is ours.

1. **Axioms.** The theory is nontrivial and satisfies the Wightman axioms of [[d-pi-wightman]].
2. **Local fields.** There is a field operator for each gauge-invariant polynomial in the curvature and its covariant derivatives.
3. **Short distance.** Close together, the fields behave as asymptotic freedom predicts.
4. **Mass gap.** The spectrum of $H$ lies in $\{0\} \cup [\Delta, \infty)$ for some $\Delta > 0$, and the largest gap is finite.

The first three together are existence. The fourth is a separate requirement about the theory that exists.

:::: figure {#f-ym-clay-ledger viz="ym-clay-ledger" height="440"}
Of the four features the prize text describes, the 2026 construction addresses three, each within its stated scope, and the mass gap remains open. Whether a subsequential limit meets the official wording is for others to decide.

```vizspec
Purpose: fix the boundary between what is proved and what is open in one picture.
Scene: two columns of thick slabs in light perspective, headed "existence" and "mass gap". The first holds three slabs, the second
  one. Each slab carries a drawn emblem and no sentence: a forward cone (axioms), a cluster of smeared dots (local fields), a
  curve that falls toward short distance (short-distance behavior), and a spectrum with a gap. The first three are teal, solid,
  and filled. The fourth is red, dashed, and hollow. A thin forked line under the first column marks the subsequence as open.
Controls: select a slab to raise it and open a panel with its status word and a link to its chapter. A toggle switches between
  2000, the date of the problem, and November 2026.
Motion: moving to 2026 fills the three slabs one at a time. The fourth lifts, shows that it is empty, and settles back.
Data: the four features above, with status words proved, proved, proved, open in the 2026 view.
Checks: exactly three slabs are filled in the 2026 view, and none in the 2000 view.
Reader takeaway: existence and the mass gap are different columns, and only the first has been filled.
```
::::

## What a gap would say {#wp-gap}

The gap is a statement about energies, and chapter [[path-integral-to-axioms]] showed that energies are rates of decay. So a gap can be read off from correlations.

::::: card {#t-wp-decay kind="proposition" title="A mass gap makes correlations decay exponentially in Euclidean time"}
:::: statement
Suppose $\spec(H) \subset \{0\} \cup [\Delta, \infty)$ with $\Delta > 0$, and that $\vac$ is the only vector with $H\vac = 0$, up to a multiple. Let $\psi = \mathcal O\vac$ with $\langle\vac, \psi\rangle = 0$. Then for all $t \ge 0$
$$
0 \le \langle\psi, e^{-tH}\psi\rangle \le e^{-\Delta t}\norm{\psi}^2 .
$$ {#eq-wp-decay}
::::
:::: plain
If every excitation costs at least $\Delta$, then the memory of a disturbance fades at least as fast as $e^{-\Delta t}$. The inverse $1/\Delta$ is the longest distance over which the vacuum remembers anything.
::::
:::: why
It turns a statement about an operator on an unknown space into a statement about averages, which is what a construction produces. It also shows what a proof of the gap must deliver, a rate that does not depend on the box or on the grid.
::::
:::: idea
Decompose $\psi$ into energies. Its vacuum part is zero by assumption, so only energies of at least $\Delta$ are present, and each one decays at least that fast.
::::
:::: proof
By the spectral theorem there is a positive measure $\mu$ on $\spec(H)$ with $\langle\psi, e^{-tH}\psi\rangle = \int e^{-tE}\,\dd\mu(E)$ and total mass $\norm\psi^2$. The mass of the point $E = 0$ is the squared length of the projection of $\psi$ onto the vectors with $H = 0$. These are the multiples of $\vac$, so this mass is
$\abs{\langle\vac, \psi\rangle}^2/\norm\vac^2 = 0$. The measure therefore lives on $[\Delta, \infty)$, where $0 \le e^{-tE} \le e^{-t\Delta}$. Integrating gives [[eq-wp-decay]].
::::
:::: example
In the spin chain of the previous chapter at $\beta = 1$, the only energy above the vacuum is $E = 0.2723$. Its correlation $(0.7616)^t$ saturates the bound with $\Delta = 0.2723$. Over ten steps it falls to $0.0657$. A massless field in four dimensions behaves differently: its correlations fall like a power of the distance, which is
eventually larger than any exponential.
::::
:::: used
It explains what the open half of the prize would add to the correlations constructed in 2026, and it is the target that the last part of this page returns to.
::::
:::::

The requirement that the largest gap be finite looks odd. It excludes a degenerate answer.

:::: proposition {#p-wp-finite title="A theory with an infinite gap contains only the vacuum"}
Suppose a Wightman theory has no energy in $(0, \Delta)$ for every $\Delta > 0$. Then $\Hilb$ is one-dimensional.
::::

::: proof
The hypothesis leaves $\spec(H) = \{0\}$, and a self-adjoint operator with this spectrum is $H = 0$. The spectral condition gives $\abs{\mathbf P} \le H = 0$, so the momentum vanishes as well. Every space-time translation then acts as the identity, and every vector is translation invariant. In a Wightman theory the vacuum is the only translation-invariant vector up to a multiple. Therefore every vector is a multiple of $\vac$.
:::

The last step uses the usual form of the vacuum axiom, in which invariance under translations alone already singles out $\vac$.

A different property is sometimes folded into the prize. Confinement, the statement that quarks cannot be pulled apart, is not in the official sentence. Jaffe and Witten list it among natural extensions [@jaffe-witten, p. 6]. It is open too.

## The footnote on compactness {#wp-compactness}

One condition sits in a footnote on page 12, and it matters for what happened in 2026 [@jaffe-witten, p. 12]:

> We specifically exclude weak-existence (compactness) as the solution to the existence part of the Millennium problem, unless one also uses other techniques to establish properties of the limit (such as the existence of a mass gap and the axioms).

Compactness is the principle that a bounded sequence has a convergent subsequence. It is cheap, and it says little. Take the bounded sequence $s_p = (-1)^p + \tfrac1p$. It has a subsequence with limit $1$ and another with limit $-1$, and the principle does not say which one we have or that there are two. If $s_p$ were a correlation in a box of index $p$, we would have
"a theory" without knowing whether a different choice of boxes gives another.

The 2026 construction uses compactness at one of its two limits. The ultraviolet limit, at fixed volume, is an honest limit along the whole chosen sequence of grids. The infinite-volume limit is reached along a subsequence. The group reports that the official formulation regards such a limit as insufficient "unless additional arguments establish the
requisite properties of the limit", and then writes that the reconstruction and local-field theorems "supply substantial information beyond compactness" [@ymg-assessment-1, section 5]. Those theorems establish the axioms, the local fields, and the short-distance behavior of the limit. They do not establish a mass gap.

We report both sentences and do not rule on the prize.

## The state of the claims {#wp-status}

The group's judgment on the submission of October 2026 is short [@ymg-assessment-1, p. 1]:

> In our judgment the submission proves that a relativistic quantum field theory satisfying the Wightman axioms can be constructed as a scaling limit of four-dimensional Wilson lattice gauge theory for any simple compact gauge group. It does not prove that the infinite-volume limit is unique or that there is a mass gap.

In the table, "proved" means proved in the group's judgment, "under review" means that a comparison is still being made, and "open" means that nobody has claimed a proof that the group accepts.

| Claim | Status |
| --- | --- |
| Some quantum theory in four dimensions, for every compact simple $G$, arises from the lattice and satisfies the axioms | proved |
| In a fixed box, the grid can be refined along the whole chosen sequence | proved |
| The box can grow to infinity along a suitable subsequence | proved |
| Each phase of the limit has a unique vacuum | proved |
| The theory is not a free theory of the excluded kind | proved |
| The coupling weakens at short distance at the expected one-loop rate | proved |
| The short-distance theory matches a specified perturbative reference at every order | proved |
| That reference is textbook Yang-Mills perturbation theory | under review |
| Every way of growing the box gives the same theory | open |
| There is a mass gap | open |
| Wilson loops obey an area law, and quarks are confined | open |

The group adds that the submission "provides no evidence for or against a mass gap in the theory" [@ymg-assessment-1, section 2]. This is worth remembering whenever existence is announced. A proof of existence does not make the gap more likely.

::: warning
Three open statements are easy to confuse. **Uniqueness** asks whether different sequences of boxes lead to the same theory. The **mass gap** asks about the energies of the theory. **Confinement** asks about large Wilson loops. None is known to follow from existence, and this page never uses one as evidence for another.
:::

The requirements may still help each other. Jaffe and Witten write that "the existence of a uniform gap for finite-volume approximations may play a fundamental role in the proof of existence of the infinite-volume limit" [@jaffe-witten, p. 6]. A gap that is uniform in the volume makes the walls of a large box hard to feel from the middle, and one can hope to prove that the limit is unique.
The construction of 2026 had to do without it.

::: recap
- The prize has two requirements, existence and a mass gap $\Delta > 0$, for every compact simple $G$ on $\RR^4$.
- Existence contains three features: axioms, local fields, and the right short-distance behavior. The group judged that these are proved for a subsequential limit.
- A gap is the same information as exponential decay with a uniform rate ([[t-wp-decay]]), and an infinite gap would leave only the vacuum ([[p-wp-finite]]).
- A footnote excludes compactness alone. The group says that the 2026 theorems supply more than that. The page takes no position on the prize.
- Uniqueness of the infinite-volume limit, the mass gap, and confinement are open.

Part II starts the construction. Chapter [[wilsons-lattice]] replaces the undefined integral by one that exists.
:::
