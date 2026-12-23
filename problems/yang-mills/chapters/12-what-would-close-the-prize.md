---
id: what-would-close-the-prize
title: What would close the prize
part: 4
summary: Go through the five open questions listed by the Yang-Mills group, say what each answer would add to the official requirements, and end with a ledger of what is proved, under review, conditional, and open.
needs: [the-mass-gap]
---

::: plain
The Yang-Mills group ends its assessment with five questions. One of them is the missing requirement of the prize, a mass gap. Another would remove the word "subsequence" from the existence result. The remaining three would make the theory more complete and more useful to physics. All five are open.
:::

The ledger drawn in [[f-ym-clay-ledger]] had three features on one side and one on the other. After eleven chapters we can say what the entries mean, and what an answer to each open question would change.

## Five questions {#wc-questions}

The assessment lists the following problems for future work [@ymg-assessment-1, section 8]. The wording is the group's.

> 1. Establish convergence (rather than finding convergent subsequences) and uniqueness of the infinite-volume limit.
> 2. Define a probability measure for the continuum theory on an appropriate space, leading to the Schwinger functions of the OpenAI construction.
> 3. Establish a uniform mass gap, giving exponential decay of corresponding correlations and a spectral gap in the Osterwalder-Schrader Hamiltonian.
> 4. Construct Wilson loop observables and relate them to the local observables in the OpenAI construction. Establish the area law for Wilson loops.
> 5. Construct single-particle states and analyze their energy-momentum spectrum. Such an analysis has been carried out for many constructive models in 2 and 3 space-time dimensions.

We group them by what they would add. The grouping is ours.

## The one the prize names {#wc-gap}

The official problem asks for existence and for a mass gap $\Delta > 0$, for every compact simple gauge group ([[wp-words]]). Question 3 is the second requirement.

A complete answer has several parts. The gap must be positive in the infinite volume, and not only in each box. It must hold for every compact simple $G$, since a proof for $\SU(2)$ alone would leave the other groups. And the theory must have excitations at all, so that the largest possible $\Delta$ is finite. An infinite gap would leave only the vacuum, by [[p-wp-finite]]. The trace law [[t-iy-trace]] excludes that case in the selected phase, because the vector created by $\Theta$ is not zero.

By [[t-mg-converse]] it would be enough to prove exponential decay of correlations at one rate, for enough observables. The correlations are constructed. The rate is missing.

## The one that bears on existence {#wc-unique}

Question 1 is about the existence result itself. The construction gives a limit along a subsequence of boxes, and possibly several phases. The footnote of Jaffe and Witten excludes a limit from compactness alone unless other techniques establish its properties ([[iv-footnote]]). The construction establishes the axioms and the short-distance behavior of each phase. Convergence and uniqueness would make the footnote irrelevant.

:::: proposition {#p-wc-unique title="Uniqueness of the limit would give convergence without a subsequence"}
Fix $v$ and $f$. Suppose that every convergent subsequence of the bounded sequence $S_p(v;f)$ has the same limit $s$. Then $S_p(v;f) \to s$ as $p \to \infty$.
::::

::: proof
Suppose not. Then there are $\eps > 0$ and infinitely many $p$ with $\abs{S_p(v;f) - s} \ge \eps$. These values are bounded, so some subsequence of them converges. Its limit is at distance at least $\eps$ from $s$, which contradicts the hypothesis.
:::

So the two halves of question 1 are the same question for each correlation. With the bounds of [[iv-bounds]] in hand, one needs only to show that no two subsequences disagree.

Here question 3 could help question 1. A gap that is uniform in the volume would make the interior of a large box insensitive to its walls. This is why Jaffe and Witten expected the gap to play a role in existence, and why a proof of a uniform gap would do double duty. It is a hope for a strategy and not an implication that anyone has proved here.

## Three that go beyond the prize {#wc-beyond}

Questions 2, 4, and 5 are not in the official sentence. They belong to a full understanding of the theory.

### A measure on fields {#wc-measure}

On the lattice there is a probability measure. In the continuum there are correlations at separated points ([[fb-unsaid]]). Question 2 asks for the object in between, a measure on a space of generalized fields or connections whose moments are these correlations. A measure would allow one to speak of a typical field, and to use probability directly in the continuum. The axioms do not require it, and the quantum theory was reconstructed without it.

### Loops {#wc-loops}

The constructed observables are local fields. A Wilson loop is spread along a curve, and in the continuum it needs its own renormalization. So question 4 has two stages. First the loops must be constructed and related to the local fields. Then one can ask whether they obey an area law with $\sigma > 0$. A positive answer would be a proof of confinement in the sense of Wilson. The exact result in two dimensions ([[t-mg-area]]) does not carry over.

### Particles {#wc-particles}

A gap leaves a finer question. What sits at the bottom of the spectrum? A particle of mass $M$ is a family of states whose energy and momentum satisfy
$$
H^2 - \abs{\mathbf P}^2 = M^2 .
$$ {#eq-wc-mass}
If $M$ is an isolated value of the mass operator $\sqrt{H^2 - \abs{\mathbf P}^2}$, the states are stable particles, and the theory of Haag and Ruelle builds their scattering [@jaffe-witten, p. 9].

The particles expected in Yang-Mills theory without quarks are called glueballs, since they would be made only of the gauge field. Numerical simulations on lattices estimate their masses. For the theory constructed here nothing is proved about them. Neither the existence of a single-particle state nor a positive lower bound on its mass is known.

## What each answer would change {#wc-changes}

| Question | Would add | Named by the prize |
| --- | --- | --- |
| 1. Unique limit | existence without a subsequence | through the footnote |
| 2. Continuum measure | a probability space of fields | no |
| 3. Uniform gap | the second requirement | yes |
| 4. Loops and area law | confinement | no |
| 5. Particles | masses and scattering | no |

There is also work that is not on the list because it concerns what has already been claimed. The perturbative reference of the November submission must be compared with textbook perturbation theory, and people must continue to read the definitions and the proof ([[iy-doubt]]). A mistake there would change the first column of the ledger.

## The ledger {#wc-ledger}

We close with every claim of the page and its status. The status words have the meanings fixed at the start. "Proved" means proved in the submissions, compiled in Lean, and so judged by the group.

| Claim | Status |
| --- | --- |
| A relativistic theory arises from Wilson's lattice in four dimensions, for every compact simple $G$ | proved |
| In a fixed box, correlations converge along the whole chosen sequence of spacings ([[t-fb-limit]]) | proved |
| Infinite volume is reached along a subsequence ([[t-iv-subsequence]]) | proved |
| Each phase satisfies the axioms, with a unique vacuum in that phase ([[t-iv-phases]]) | proved |
| The trace law holds and excludes a class of free-field expressions ([[t-iy-trace]]) | proved |
| The coupling runs at the one-loop rate ([[t-iy-running]]) | proved |
| Correlations match a specified reference at every finite order | proved |
| That reference is conventional perturbation theory | under review |
| The Sussman-Alpöge $\SU(2)$ theory exists | conditional |
| The infinite-volume limit is unique | open |
| There is a mass gap $\Delta > 0$ | open |
| Wilson loops obey an area law | open |
| There are single-particle states, with a lower bound on their masses | open |

What the ledger means for the prize is decided by the Clay Mathematics Institute and not by this page.

It is fair to say what has changed since 2000. The problem statement then had to say that "at present we do not know any non-trivial relativistic field theory that satisfies the Wightman (or any other reasonable) axioms in four dimensions" [@jaffe-witten, p. 7]. In the group's judgment one is now known. The coupling fades at short distance, and following it down to zero spacing turned out to be possible. Followed the other way the same coupling grows, and at the far end of that road lies the question of the lowest note above silence.

::: recap
- The group lists five open questions. One is the mass gap, which the prize requires.
- Uniqueness of the infinite-volume limit would strengthen the existence result. For bounded correlations it is equivalent to convergence ([[p-wc-unique]]).
- A continuum measure, Wilson loops with an area law, and single-particle states go beyond the wording of the prize.
- Some claims already made are still being read by people.
- No answer to any of the five is reported on this page.

To see the whole question again on one screen, return to the ledger in [[f-ym-clay-ledger]].
:::
