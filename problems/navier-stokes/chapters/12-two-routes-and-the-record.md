---
id: two-routes-and-the-record
title: Two routes and the record
part: 4
summary: Compare the forced and the unforced constructions side by side, list what has been checked and by whom, and say what would close the remaining gaps.
needs: [unforced-euler, pulses-and-a-smooth-force, the-certificate]
---

::: plain
We have now seen three flows that break. One has no viscosity. One is pushed by a smooth force. One is left entirely alone, and its proof still depends on a file that we could not read. They are easy to confuse. This last chapter puts them side by side, says which of Clay's four statements each would settle, and records what has been checked, by whom, and what is still missing.
:::

This chapter proves nothing new. It collects the results of [[unforced-euler]], [[pulses-and-a-smooth-force]], and [[the-certificate]], and adds the state of the evidence. "Route one" and "route two" are our names. They follow the dates of the papers and do not rank them.

## Three singular flows side by side {#rec-side-by-side}

The three constructions share one theme, which is that something small in one norm becomes large in another. They differ in almost everything else.

| | Unforced Euler | Route one | Route two |
|---|---|---|---|
| Viscosity | $\nu=0$ | $\nu>0$ | $\nu>0$ |
| External force | none | smooth, compact support | none |
| Initial velocity | smooth, compact support | zero | smooth, compact support |
| Mechanism | packets inside packets | needle-shaped vortex with waves | repeating profile |
| Self-similar | no | only roughly, with two lengths | discretely, up to a small error |
| Peak speed | not described | $(1-t)^{-1/2-h}$ | $(1-t)^{-1/2}$ |
| Peak vorticity | unbounded | about $(1-t)^{-1-h}$ | about $(1-t)^{-1}$ |
| Hypothesis | none | none | a certificate |

The rates of vorticity in the last two columns are our reading of the exponents. All three are consistent with [[t-vort-bkm]], in which the time integral of the peak vorticity must diverge.

::: figure {#f-rec-routes viz="ns-three-routes" height="500"}
Three singular flows on one clock. The first is unforced and has no viscosity, the second is forced, and the third is unforced and depends on a certificate.

```vizspec
Purpose: let the reader compare the three mechanisms at the same moment.
Scene: three columns of equal size on a dark ground with one shared clock s = -log(1 - t) below. Left, nested
  wave packets, each at its own angle, for Euler. Center, a slender vortex core with gold spirals, teal pulses in
  its annulus, and red force arrows of bounded length. Right, a ring with nineteen lobes that shrinks and turns.
  Under each column three small lamps for viscosity, force, and exact repetition. The right column carries a
  dashed outline as the mark of a hypothesis.
Controls: player for s in [0, 8]. Buttons isolate one column. Toggle "core slenderness", which plots height over
  radius, tau^(-h) for the center and a constant for the right.
Motion: each column zooms with its own singularity. Packets hand over in turn, pulses come and go, and the ring
  returns to itself after every period 0.36, turned by half a lobe spacing at each half period.
Reader takeaway: these are three different ways to break, under three different rules.
Data: toy drawings with the exponents of the papers, h exaggerated to 0.05. The Euler clock is a cartoon.
Still: s = 3 with all lamps visible. Phone: one column at a time with tabs.
```
:::

The central contrast is between the last two columns. Route one chooses the flow and solves for the force. Route two fixes the force at zero and solves for the flow. In both the hard work goes into a residual. Route one makes it flat and gives it to the force. Route two makes it so small that a true solution must lie nearby.

## Forced and unforced on Clay's list {#rec-clay}

[[t-clay-four]] lists four statements. (A) and (B) assert that every admissible unforced flow stays smooth, on space and on the torus. (C) and (D) assert that some smooth data, with a smooth force allowed, lead to breakdown.

- **Unforced Euler** is outside the list, because all four statements assume $\nu>0$.
- **Route one** proves (C) and (D) with a force that is not zero. It gives no information about (A) and (B). Every unforced Navier-Stokes flow could still be smooth for all time.
- **Route two**, given a certificate, proves (C) and (D) with $f=0$. It would therefore also show that (A) and (B) are false. See [[t-clay-logic]] for the logic.

Clay's text accepts a proof of any one of the four [@clay-navier-stokes]. By the letter of that text, forced breakdown is an answer. The question of whether an unforced flow can break is a different one, and only a result about unforced flows settles it. Both sentences are true, and one should not be used to hide the other.

::: idea
A forced theorem says that a smooth push can break a fluid. An unforced theorem would say that a fluid can break itself.
:::

## What each formal proof rests on {#rec-lean}

Both groups released Lean files with the same architecture. A short challenge file states the theorem, a solution file proves it, and Comparator checks that the two agree and that only three standard axioms are used. The difference lies in the hypotheses.

- For route one, `NavierStokes.Comparator.navier_stokes_breakdown_R3` and `NavierStokes.Comparator.navier_stokes_breakdown_periodic` have no hypothesis beyond $\nu>0$. They are the formal versions of (C) and (D). The formal (C) does not record that the fluid starts from rest [@openai-lean].
- For route two, `Breakdown.breakdown_on_space` and `Breakdown.breakdown_on_torus` assume `PeriodicSimilarityProfileExists`. Lean proves that a profile gives unforced breakdown. It does not prove that a profile exists [@alpoge-buckmaster-lean].

::: figure {#f-rec-spine viz="ns-lean-spine" height="500"}
The chain for forced breakdown reaches the axioms without a gap, while the chain for unforced breakdown ends at a socket where the certificate data belong.

```vizspec
Purpose: show at a glance where each formal chain ends.
Scene: two vertical chains on a quiet ground. Left, rounded nodes "stress cone", "local field", and "smooth
  force" lead to two square nodes for the declarations on R3 and T3, joined by solid gold lines and resting on
  three axiom chips. Right, square nodes breakdown_on_space and breakdown_on_torus rest on
  extended_certificate_orbit and CellSystemCondition, and below them is a dashed red socket "data" with a hollow
  plug "checker" beside it.
Controls: hover or tap a node for its file and a one-line meaning. Buttons "R3" and "T3" light the chain for
  that domain. Toggle "remove Lean" fades the formal nodes and leaves the parts that rest on paper.
Motion: a pulse of light climbs from the axioms. On the left it reaches the top. On the right it starts at the
  socket and stops there.
Reader takeaway: one chain is complete and self-assessed, and the other is an implication that waits for its data.
Data: names and files as read in the two repositories. Neither was rebuilt for this page.
Still: all nodes visible, no pulse. Phone: one chain at a time with tabs.
```
:::

A formal proof answers one question very well, which is whether the stated theorem follows from the axioms. It does not say whether the stated theorem is the one we care about. A reader must compare the challenge file with Clay's text, and that comparison is short enough to do by hand.

## The acceptance ledger {#rec-ledger}

The table lists the state of each item as we found it. "Not found" means that we did not find it in the material that we read.

| Item | Route one, forced | Route two, unforced |
|---|---|---|
| Paper | public | public |
| Statement in Lean | (C) and (D) | unforced breakdown, given a profile |
| `sorry` in the solution libraries | none | none |
| Extra hypotheses | none | profile or certificate |
| Certificate data | not needed | hash only |
| Checker for the data | not needed | not found |
| Lean build in the repository | build command given | patched package not rebuilt |
| Lean build by us | not done | not done |
| Assessment | by its authors | by its authors |
| Journal review | not found | not found |
| Decision by Clay | not found | not found |

::: warning {title="The state of route two in one paragraph"}
The certificate data, whose hash is printed in the paper, and the 128-bit Arb/FLINT checker are not in the public repository read here. The Lean package patched on November 20 was not rebuilt when that repository was assembled. The unforced claim therefore rests on a computation that readers of the public material cannot repeat yet. The full account is in [[cert-release]].
:::

The two columns should not be read as a score. Route one has a complete formal proof of a forced statement. Route two aims at the harder unforced statement and has a complete formal proof of an implication.

## Dates {#rec-dates}

Both OpenAI papers, on forced Navier-Stokes and on unforced Euler, are PDFs dated September 8, 2026, and the commit of the accompanying Lean repository that we read is dated September 10, 2026 [@openai-ns-2026; @openai-euler-2026]. The PDF by Alpöge and Buckmaster on unforced Navier-Stokes and the commit of its repository are dated November 20, 2026 [@alpoge-buckmaster-2026]. Its section on methods says that Claude models by Anthropic were used and mentions earlier manuscripts by the same authors on forced Euler and forced hypodissipative Navier-Stokes flows. A date on a PDF or a commit records when that version was made. It does not say when a result was first found, and we draw no conclusion about priority.

## What would close the gaps {#rec-gaps}

For route two the list is concrete.

::: steps
1. Release the certificate file, so that its hash can be compared with the printed one.
2. Release the checker, with the exact versions of its libraries.
3. Let others run the checker on the file, and ideally write a second checker.
4. Rebuild the patched Lean package from a clean copy and publish the log.
5. Have specialists compare the inequalities that the checker verifies with the conditions that Lean assumes.
:::

If all five succeed, the hypothesis of [[t-cert-corollary]] is met, and unforced blow-up follows from a proof that is already written. If one fails, the implication remains a theorem and the unforced question stays open.

For route one no data are missing. What remains is independent work by others. They can rebuild the Lean files, compare the formal statement with Clay's text, and review the paper, whose theorem says more than the formal one.

## What would still be open {#rec-open}

Even with both routes complete, much would remain unknown.

- **Typical flows.** Both constructions choose special data. Neither says that breakdown occurs for most flows, whether forced or unforced. The route two flow is stable only after finitely many conditions are imposed on its data.
- **After the singularity.** Leray's weak solutions continue past a singular time [@leray-1934]. Whether the continuation is unique is a separate question.
- **Weaker forces.** Route one uses a force that is designed for one flow. Which natural forces can lead to forced breakdown is not known from this work.
- **The size of the singular set.** The theorem of Caffarelli, Kohn, and Nirenberg [@caffarelli-kohn-nirenberg-1982] says that singularities of suitable weak solutions are rare in space and time. The constructed flows, forced and unforced, have to respect that bound.
- **Two dimensions.** Nothing changes there. Smooth flows in the plane stay smooth, because vortex stretching is absent.

The equations have been written down for two centuries. The question of whether a smooth fluid can break now has a precise answer under a smooth force, according to a paper and a Lean proof that its authors have assessed themselves. For a fluid left alone it has a precise claim, a proven implication, and a named file that has yet to be opened.

::: recap
- **Part I.** Pressure keeps the flow incompressible, vortex stretching drives growth in three dimensions, and the energy bound is too weak at small scales to prevent it. Clay asks for one of four statements, two about unforced flows and two that allow a force.
- **Part II.** Scaling explains the gap, repeating profiles are the simplest unforced singularities not ruled out, and unforced Euler flows without viscosity can break.
- **Part III.** Route one designs a collapsing vortex, lets waves carry its leftover stress, and obtains forced breakdown with a smooth force, on space and on the torus.
- **Part IV.** Route two proves unforced blow-up given a certificate. The certificate data and the checker are not in the repository read here, so the hypothesis is still to be confirmed.
:::
