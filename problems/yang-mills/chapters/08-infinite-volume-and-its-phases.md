---
id: infinite-volume-and-its-phases
title: Infinite volume and its phases
part: 3
summary: Let the box grow, extract a convergent subsequence from uniform bounds, split the limit into phases that each have a unique vacuum, and recover rotations from local Ward identities.
needs: [the-limit-in-a-fixed-box]
---

::: plain
Now the box grows. Bounds that do not depend on its size guarantee that some sequence of boxes gives a limit, and they do not guarantee that all sequences give the same one. The limit may be a blend of several worlds. It can be separated into pure worlds, and each of them satisfies the axioms and has its own unique vacuum.
:::

The correlations $S_p$ of [[t-fb-limit]] live on a torus of side $L_p$. The axioms concern $\RR^4$. This chapter follows the step $p \to \infty$, says what kind of limit it is, and explains where the full rotation symmetry comes from.

## Bounds that ignore the walls {#iv-bounds}

Take a compact set $K$ of configurations of $n$ distinct points. Once the box is large enough to contain $K$, the submission proves two bounds for each list $v$ of labels [@ymg-assessment-1, section 5]:
$$
\sup_{K}\abs{S_p(v;\cdot)} \le M_K, \qquad
\abs{S_p(v;x) - S_p(v;y)} \le \omega_K(\abs{x-y}) \quad (x, y \in K).
$$ {#eq-iv-bounds}
The number $M_K$ and the function $\omega_K$, which tends to zero at zero, are the same for all large $p$. The first bound says that the correlations stay finite. The second says that they cannot wiggle faster and faster. A family with a common $\omega_K$ is called equicontinuous.

The bounds come from reflection positivity, chessboard estimates, transfer operators, and Cauchy estimates. The group comments that "these general mechanisms are not specific to Yang-Mills; the construction-specific input is control of the renormalized lattice observables, uniformly in the spacing" [@ymg-assessment-1, section 5].

## A subsequence that works for everything {#iv-subsequence}

::::: card {#t-iv-subsequence kind="theorem" title="Every sequence of growing boxes has a subsequence along which all correlations converge" source="ymg-assessment-1"}
:::: statement
Let $p(1) < p(2) < \cdots$ be any increasing sequence of volume indices. There are an increasing sequence $q(1) < q(2) < \cdots$ and functions $\Smix(v;\cdot)$, smooth away from coinciding points, such that
$$
S_{p(q(k))}(v;f) \longrightarrow \int f(x)\,\Smix(v;x)\,\dd x \qquad (k \to \infty)
$$
for every list $v$ of labels and every smooth $f$ with compact support away from coinciding points. The same $q$ serves all $v$ and all $f$.
::::
:::: plain
However you let the box grow, you can skip some sizes so that every measurable correlation settles down at once. The theorem does not say that skipping was unnecessary.
::::
:::: why
It produces candidates for the theory on all of $\RR^4$. It is also the place where uniqueness is lost, and everything that the page says about "a" limit instead of "the" limit starts here.
::::
:::: idea
Bounded and equicontinuous families of functions have convergent subsequences. There are countably many cases to handle, and a diagonal choice handles them together.
::::
:::: sketch {source="ymg-assessment-1" loc="section 5, Theorem 5.1"}
We grant the bounds [[eq-iv-bounds]] and give the rest of the argument for continuous limits.

There are countably many lists $v$. For each list, the configurations of distinct points are a union of countably many compact sets. So there are countably many pairs $(v, K)$. Number them $1, 2, 3, \dots$

For the first pair, choose a countable dense set of points in $K$. At each point the values $S_{p(j)}(v;x)$ are bounded, so a subsequence converges there. The diagonal of these successive subsequences converges at all points of the dense set. By the second bound in [[eq-iv-bounds]] it converges uniformly on $K$: cover $K$ by finitely many small balls, and compare each point with a dense point in the same ball. This is the Arzela-Ascoli theorem.

Pass to a further subsequence for the second pair, then the third, and so on. The diagonal sequence $q$ is eventually a subsequence of each of these, so it converges uniformly on every $K$ for every $v$. Uniform convergence on the support of $f$ gives convergence of the integrals.

Smoothness of the limit uses the same kind of bound for derivatives, which the Cauchy estimates supply.
::::
:::: example
Chapter [[what-the-prize-asks]] used $s_p = (-1)^p + 1/p$. The even indices converge to $1$ and the odd ones to $-1$. Both selections are legitimate, and they disagree.
::::
:::: used
The limit $\Smix$ is decomposed in [[t-iv-phases]].
::::
:::::

:::: figure {#f-ym-volume-subsequences viz="ym-volume-subsequences" height="440"}
Bounded values always contain a convergent subsequence, but this toy sequence contains many, with different limits. Nothing suggests that Yang-Mills correlations behave this way, and uniqueness remains unproved.

```vizspec
Purpose: show what a compactness argument gives and what it leaves open.
Scene: volume index p from 1 to 400 on the horizontal axis and bounded values s_p on the vertical axis as muted points. A teal
  horizontal line marks the chosen limit height s. The picked points light up and approach the line.
Controls: drag the height s. A play control picks the subsequence. A toggle keeps two selections on screen at once.
Motion: picks appear from left to right inside a band around s that narrows as 0.3 / j.
Data: model. s_p = 0.5 + 0.35 cos(p). The j-th pick is the first unused p, larger than the last pick, with |s_p - s| < 0.3 / j.
Checks: there are at least 12 picks for every height between 0.17 and 0.83.
Reader takeaway: a subsequence always exists, and its limit can depend on the choice.
```
::::

### Is a subsequence good enough? {#iv-footnote}

Jaffe and Witten foresaw this question. Their footnote excludes "weak-existence (compactness) as the solution to the existence part of the Millennium problem, unless one also uses other techniques to establish properties of the limit (such as the existence of a mass gap and the axioms)" [@jaffe-witten, p. 12].

The group states where this leaves the construction: "The conclusion is subsequential infinite-volume existence, and it remains unresolved whether the limiting correlations depend on the chosen subsequence." It adds that the "reconstruction and local-field theorems supply substantial information beyond compactness" [@ymg-assessment-1, section 5]. Those theorems are the subject of the rest of this chapter and of the next. Whether the result meets the wording of the prize is for others to decide.

## A limit can be a blend {#iv-phases}

A limit of theories with one vacuum can have several. Statistical mechanics has familiar examples. Below its critical temperature a magnet can settle with its spins up or down, and an average over both possibilities is again a legitimate limit.

How would one notice? In a pure world, distant measurements become independent. This is clustering. In a blend, a measurement here tells you which world you are in, and so it says something about a measurement arbitrarily far away.

:::: example
Take two worlds in which a field $A$ has average $+1$ and $-1$, and in both of which the connected correlation at distance $r$ is $e^{-r}$. Then the average of $A(0)A(r)$ is $e^{-r} + 1$ in each. Blend them with weights $w$ and $1-w$. The average of $A$ becomes $2w - 1$, and the connected correlation is
$$
e^{-r} + 1 - (2w-1)^2 = e^{-r} + 4w(1-w) .
$$ {#eq-iv-mixture}
As $r \to \infty$ it tends to $4w(1-w)$, which is zero only for $w = 0$ or $w = 1$. At $w = \tfrac12$ the plateau is $1$. This two-world model is ours.
::::

:::: figure {#f-ym-phase-mixture viz="ym-phase-mixture" height="460"}
Each phase forgets at long distance, and a mixture of different phases does not. The theorem allows for several phases and does not say that there is more than one.

```vizspec
Purpose: show why a mixture fails to cluster and why it must be split into phases.
Scene: two window panes hold two sharp textures, one for each phase, and a third pane holds their blend. Below, connected
  correlation against distance r: a teal curve for a single phase falls to zero, and a gold curve for the blend levels off.
Controls: slider for the weight w. A distance probe moves along r. A toggle makes the two phases identical.
Motion: as w moves to 0 or 1 the blended pane sharpens into one texture and the plateau sinks to zero. With identical phases the
  plateau vanishes for every w.
Data: model. The phase averages are +1 and -1, the connected correlation in each phase is exp(-r), and in the mixture it is
  exp(-r) + 4 w (1 - w).
Checks: the plateau is 1 at w = 1/2 and 0 at w = 0 and w = 1. It is 0 for identical phases.
Reader takeaway: correlation that never dies is a sign of a blend.
```
::::

The remedy is to undo the blending. That this can be done, and that the pieces are full quantum field theories, is the central theorem of the reconstruction.

::::: card {#t-iv-phases kind="theorem" title="The infinite-volume limit splits into phases, each satisfying the axioms with a unique vacuum" source="ymg-assessment-1"}
:::: statement
Let $\Smix$ be a limit from [[t-iv-subsequence]]. There are a compact metric space $X$, a probability measure $\nu$ on $X$, and for each $\xi \in X$ a family of correlations $\Sph$ with
$$
\Smix(v;f) = \int_X \Sph(v;f)\,\dd\nu(\xi) .
$$ {#eq-iv-decomposition}
Each family $\Sph$ clusters, and it reconstructs to a relativistic quantum field theory: a Hilbert space with a representation of the Poincaré group, nonnegative energy, a vacuum that is unique in that phase, and local fields that commute at spacelike separation and generate the space from the vacuum.
::::
:::: plain
The limit is an average over pure worlds. Pick any one of them and you have a quantum field theory that passes the full list of tests.
::::
:::: why
This is the information beyond compactness. A bare limit of functions has no reason to describe particles or observers in relative motion. The theorem supplies the Hilbert space, the symmetry, and the locality.
::::
:::: idea
The vectors that do not change in time form a space of vacuum states. Observables act on that space as commuting operators. Commuting operators can be diagonalized together, and the joint eigenvalues label the phases.
::::
:::: sketch {source="ymg-assessment-1" loc="sections 5 and 6, Theorem 6.1"}
Reflection positivity turns $\Smix$ into a Hilbert space with a Hamiltonian $H \ge 0$, as in [[t-pi-reconstruction]]. Let $\Hilb_0$ be the space of vectors with energy zero and $P_0$ the projection onto it. If $\Hilb_0$ were one-dimensional there would be nothing to split.

For each observable $A$ consider the operator on $\Hilb_0$ that inserts $A$ and projects back with $P_0$. These operators commute, and they generate a commutative algebra. By the theorem of Gelfand such an algebra is the algebra of continuous functions on a compact space $X$. The vacuum vector assigns a number to each function, and by the Riesz-Markov theorem that assignment is integration against a probability measure $\nu$. This gives [[eq-iv-decomposition]]. Every open part of $X$ has positive measure.

At a fixed $\xi$ all zero-energy information has been given a definite value, so distant observables become independent. The phase $\Sph$ clusters, and its vacuum is unique up to a factor.

It remains to show the axioms for each phase. Rotation covariance is the hard one, and it is discussed below. The continuation to real time and the commutation of fields at spacelike separation then follow the pattern of Osterwalder and Schrader.
::::
:::: example
In [[eq-iv-mixture]] the space $X$ has two points, with $\nu$-weights $w$ and $1-w$. The field $A$ acts on $\Hilb_0$ as the diagonal matrix with entries $+1$ and $-1$.
::::
:::: lean {decl="YangMills.Hierarchy.Reconstructed.axioms" file="ChallengeSpec.lean"}
This is the bundle of axioms for a phase. The decomposition is built in the namespace `YangMills.Hierarchy.Character`.
::::
:::: used
Chapter [[is-it-yang-mills]] selects one phase and measures its short-distance behavior. Chapter [[the-mass-gap]] asks about the energies above its vacuum.
::::
:::::

Three cautions belong here. The mixture $\Smix$ itself also reconstructs, but its vacuum is not proved unique. Nobody has shown that there is more than one phase. And a unique vacuum in each phase is not a mass gap, as [[t-pi-reconstruction]] already warned.

### If the blend happened to cluster {#iv-cluster}

:::: proposition {#p-iv-cluster title="A limit that clusters is made of a single phase"}
Suppose that $\Smix$ clusters. Then $\Sph(A) = \Smix(A)$ for $\nu$-almost every $\xi$, for every real observable $A$ of finitely many fields.
::::

::: proof
Let $\tau_sA$ be $A$ moved a distance $s$ away. Clustering of $\Smix$ gives $\Smix(A\,\tau_sA) \to \Smix(A)^2$. Clustering of each phase gives $\Sph(A\,\tau_sA) \to \Sph(A)^2$, with bounds that allow the limit under the integral. By [[eq-iv-decomposition]],
$$
\int_X \Sph(A)^2\,\dd\nu(\xi) = \left(\int_X\Sph(A)\,\dd\nu(\xi)\right)^2 .
$$
So the variance of $\xi \mapsto \Sph(A)$ is zero, and the function is constant almost everywhere.
:::

Even this would not settle uniqueness. It would show that one subsequence leads to one phase. A different subsequence of boxes could still lead to a different theory. The group remarks that the lack of a proof is not inconsistent with the general expectation that the limit is unique [@ymg-assessment-1, section 5].

Different phases are not an exotic worry in this subject. Jaffe and Witten recall that a scalar field with a quartic interaction in two dimensions has, at strong coupling, two phases that each satisfy the axioms [@jaffe-witten, p. 10].

## Getting the rotations back {#iv-rotations}

A cubic lattice has $384$ rotations and reflections ([[wl-rotations]]). The axioms demand all rotations of $\RR^4$. As $a \to 0$ one expects the grid directions to be forgotten. Expectation is not proof, and the submission does this in three parts [@ymg-assessment-1, section 6].

**Do not break the symmetry by hand.** Fixing a gauge usually prefers some directions. An axial gauge, for example, singles out one axis. The submission uses a gauge fixing that respects the lattice symmetries, by averaging over the choices that would break them. The limit then has at least the symmetry of the cube.

**Find a conserved stress tensor.** A continuous symmetry corresponds to a conserved current. The submission constructs a stress tensor $T_{\mu\nu}$ among its local fields. It satisfies local Ward identities. Let $\chi$ be a smooth function that is $1$ near $x_0$ and vanishes near the other points. Then
$$
-\sum_\mu\int \partial_\mu\chi(y)\;\Sph\bigl(T_{\mu\nu}(y),\,v_0(x_0),\,\dots\bigr)\,\dd^4y = \partial^{x_0}_\nu\,\Sph\bigl(v_0(x_0),\,\dots\bigr) .
$$ {#eq-iv-ward}
In words, the flux of $T$ through a shell around $x_0$ moves the field at $x_0$. A weighted flux rotates it in the same way.

**Show that nothing leaks at infinity.** To rotate all fields together, the shell must enclose them all and move out to infinity. The symmetry would be broken if some flux survived there. The submission proves that the flux falls off fast enough. The group describes this as "an intricate argument using reflection positivity in multiple orthogonal planes".

Chapter [[rotations-from-mirrors]] describes a different route to the same symmetry, proposed in a separate program and not yet checked.

## The other order of limits {#iv-order}

The October construction removes the spacing first and the box second. One can also reverse the order. In the outline by Sussman and Alpöge for a four-dimensional $\SU(2)$ theory, "at every fixed spacing we first choose an infinite-volume Gibbs state. We then let the spacing tend to zero" [@sussman-alpoge-ym4].

| | October construction | Sussman-Alpöge outline |
| --- | --- | --- |
| First limit | spacing $a \to 0$ | volume $L \to \infty$ |
| Second limit | volume, subsequence | spacing, subsequence |
| Gauge group | every compact simple $G$ | $\SU(2)$ |
| Fields | all local labels | one scalar density |
| Status | proved | conditional |

The outline describes work in progress, and six of its fifteen boxes are marked as not closed. We list the two side by side because they show that the order of limits is a design choice. Nothing is known about whether they would produce the same theory.

::: recap
- Bounds that do not depend on the box give a subsequence of boxes along which every correlation converges ([[t-iv-subsequence]]). Uniqueness of the limit is open.
- A limit may be a mixture. Mixtures of different phases fail to cluster ([[eq-iv-mixture]]).
- The October construction splits its limit into phases. Each satisfies the axioms and has a unique vacuum in that phase ([[t-iv-phases]]). It is not known whether there is more than one.
- Full rotation symmetry comes from symmetric gauge fixing, a conserved stress tensor with Ward identities, and control of the flux at infinity.
- A unique vacuum is not a mass gap.

We now have a relativistic quantum field theory. Chapter [[is-it-yang-mills]] asks whether it deserves the name Yang-Mills.
:::
