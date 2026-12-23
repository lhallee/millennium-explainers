---
id: the-mass-gap
title: The mass gap
part: 4
summary: Define the open half of the prize, prove that a gap and uniform exponential decay are the same thing, compute an exact area law in two dimensions, and see why the method of Part III does not reach the question.
needs: [is-it-yang-mills]
---

::: plain
A theory has a mass gap when no state other than the vacuum has energy below some fixed positive amount. Physicists are confident that Yang-Mills theory has one. No one has proved it. The construction of Part III works at short distances, and the gap is a fact about long ones.
:::

This chapter contains theorems, but none of them is about the gap of four-dimensional Yang-Mills theory. They explain what the question says, what would answer it, and which neighboring facts do not answer it.

## The question in one line {#mg-question}

Let $H$ be the Hamiltonian of a phase constructed in [[t-iv-phases]], with vacuum $\vac$ of energy $0$. The question is whether there is a number $\Delta > 0$ with
$$
\spec(H) \subset \{0\} \cup [\Delta, \infty) .
$$ {#eq-mg-gap}
The energies of the states above the vacuum would then begin at $\Delta$ or higher. A state with energy near zero would not exist.

Think of an instrument and its lowest note. A gapped theory has silence, and then a lowest note at a definite pitch. A massless theory can play notes as low as you like. The picture is ours, and it is about pitch only. It says nothing about loudness.

The question is **open**. The assessment says that the construction "provides no evidence for or against a mass gap in the theory" [@ymg-assessment-1, section 2].

### A unique vacuum is not a gap {#mg-vacuum}

Each phase has a unique vacuum. This means that $0$ is an energy of only one state. It does not say that the energies near $0$ are empty.

The free Maxwell field shows the difference. Its vacuum is unique, and it has photons of every positive energy. So $\spec(H) = [0, \infty)$ and there is no gap. Every axiom in the Wightman list holds for it. The axioms therefore cannot decide the question.

## Decay is the same as a gap {#mg-decay}

How could one ever see a gap from Euclidean correlations? Proposition [[t-wp-decay]] showed one direction. A gap $\Delta$ makes correlations decay at least as fast as $e^{-\Delta t}$. The converse is what a proof would use, since correlations are what a construction controls.

::::: card {#t-mg-converse kind="theorem" title="Uniform exponential decay on a dense set of states implies a mass gap"}
:::: statement
Let $H \ge 0$ be a self-adjoint operator with $H\vac = 0$. Let $\mathcal D$ be a dense set in the space of vectors orthogonal to $\vac$, and let $\Delta > 0$. Suppose that for every $\psi \in \mathcal D$ there is a constant $C_\psi$ with
$$
\langle\psi, e^{-tH}\psi\rangle \le C_\psi\,e^{-\Delta t} \qquad \text{for all } t \ge 0 .
$$ {#eq-mg-decay}
Then $\spec(H) \subset \{0\} \cup [\Delta, \infty)$, and $\vac$ is the only state of energy $0$ up to a factor.
::::
:::: plain
If every measurement on the vacuum is forgotten at the same exponential rate, then there is a lowest energy above the vacuum, and it is at least that rate. The constant in front may depend on the measurement. The rate may not.
::::
:::: why
It translates a statement about the spectrum, which no one can compute directly, into a statement about correlations. A construction that controls correlations at long distance would have its gap at once.
::::
:::: idea
A state with energy below $\Delta$ would decay more slowly than $e^{-\Delta t}$ and would give itself away at large $t$.
::::
:::: proof
Let $E_0 < \Delta$ and let $Q$ be the spectral projection of $H$ onto energies in $[0, E_0]$, restricted to the vectors orthogonal to $\vac$. For $\psi \in \mathcal D$ the spectral theorem gives
$$
e^{-tE_0}\norm{Q\psi}^2 \le \langle\psi, e^{-tH}\psi\rangle \le C_\psi\,e^{-\Delta t} .
$$
So $\norm{Q\psi}^2 \le C_\psi\,e^{-(\Delta - E_0)t}$ for all $t$. Letting $t \to \infty$ gives $Q\psi = 0$. This holds on a dense set and $Q$ is bounded, so $Q = 0$. No state orthogonal to $\vac$ has energy in $[0, E_0]$. Since $E_0 < \Delta$ was arbitrary, the claim follows.
::::
:::: example
Suppose that each $\psi$ decayed at its own rate $\Delta_\psi > 0$, with no positive lower bound on the rates. The theorem would not apply. This is the situation of a system with energies $1, \tfrac12, \tfrac13, \dots$, where every energy state decays exponentially and there is no gap.
::::
:::: used
It explains why the third question of [[wc-questions]] asks for a uniform gap and exponential decay together.
::::
:::::

### What the two cases look like {#mg-free}

For a free scalar field with lowest energy $\Delta$ everything can be computed. A simple correlation is
$$
\int_\Delta^\infty \sqrt{E^2 - \Delta^2}\;e^{-tE}\,\dd E = \frac{\Delta}{t}\,K_1(\Delta t),
$$ {#eq-mg-free}
where $K_1$ is a modified Bessel function. For large $\Delta t$ it behaves like $e^{-\Delta t}$ times a power of $t$. When $\Delta \to 0$ it becomes $1/t^2$, a power law.

| $t$ | $\Delta = 0$ | $\Delta = 1$ |
| ---: | ---: | ---: |
| 1 | 1.0000 | 0.6019 |
| 2 | 0.2500 | 0.0699 |
| 5 | 0.0400 | 0.0008 |

At short times the two columns are close. Only long times distinguish them. The same is true for Yang-Mills theory, and it is the reason why a complete knowledge of short distance does not help.

:::: figure {#f-ym-spectrum-gap viz="ym-spectrum-gap" height="480"}
A gap makes correlations decay exponentially, and without one a power law survives even though the vacuum is unique. These curves belong to a free field, and for the constructed Yang-Mills theory the question is open.

```vizspec
Purpose: connect the picture of a spectrum with the decay of a correlation.
Scene: left, a vertical energy axis with a violet point at zero for the vacuum and a shaded continuum that starts at Delta. A bracket
  marks the gap. Right, the correlation against Euclidean time on logarithmic axes, with a blue guide line of slope -2 for the massless
  case.
Controls: drag the lower edge of the continuum, with Delta from 0 to 3. Drag a time probe from 0.1 to 20.
Motion: as the edge drops to zero the bracket closes and the curve straightens onto the guide line. The vacuum point stays single
  throughout.
Data: model, a free scalar field. The spectral weight is sqrt(E^2 - Delta^2), and the correlation is (Delta / t) K_1(Delta t), which
  is 1 / t^2 at Delta = 0.
Checks: K_1(1) = 0.6019. At Delta = 0 the slope on logarithmic axes is -2.
Reader takeaway: the gap is read at long times, and a single vacuum does not guarantee it.
```
::::

## Large loops and confinement {#mg-loops}

A second long-distance question is often told together with the gap. Take a rectangular Wilson loop with sides $R$ and $T$. Physically it describes a heavy quark and antiquark held at distance $R$ for a Euclidean time $T$. If $V(R)$ is the energy of the pair, then $\expect{W}$ behaves like $e^{-V(R)T}$ for large $T$.

:::: definition {#d-mg-laws title="Area law and perimeter law"}
Large loops obey an area law if $\expect{W(C)}$ decays like $e^{-\sigma\cdot\text{area}}$ with $\sigma > 0$. They obey a perimeter law if it decays only like $e^{-\kappa\cdot\text{perimeter}}$. The number $\sigma$ is the string tension.
::::

Under an area law $V(R) = \sigma R$, and separating the pair costs energy without limit. This is confinement in the sense of Wilson [@wilson-1974]. Under a perimeter law the energy levels off and the pair can be pulled apart.

### An exact area law in two dimensions {#mg-two-d}

In two dimensions the lattice theory can be solved, and the answer is an area law at every coupling.

::::: card {#t-mg-area kind="theorem" title="In two dimensions Wilson loops obey an exact area law at every coupling"}
:::: statement
Consider the $\SU(2)$ lattice theory with weight $e^{\beta\cos\theta_\plaq}$ on each plaquette, on a finite rectangular piece of the square lattice in two dimensions with free boundary, where $\theta_\plaq$ is the angle of $U_\plaq$. For a rectangular loop of $R \times T$ plaquettes inside it,
$$
\expect{W(C)} = w(\beta)^{RT}, \qquad w(\beta) = \frac{I_2(\beta)}{I_1(\beta)} ,
$$ {#eq-mg-area}
where $I_1$ and $I_2$ are modified Bessel functions. For $\beta > 0$ this is $e^{-\sigma RT}$ with $\sigma = -\log w(\beta) > 0$.
::::
:::: plain
In a flat two-dimensional world the plaquettes do not know about each other. A loop multiplies one independent factor for every plaquette it encloses, so it pays for its area.
::::
:::: why
It is a case in which the area law is a computation. It also shows what makes four dimensions hard, since there the plaquettes are tied together.
::::
:::: idea
Fix the gauge so that the remaining edge variables can be traded for plaquette variables, one for one.
::::
:::: proof
**Gauge fixing.** The vertical edges, together with the horizontal edges of the row at the bottom of the loop, form a tree that reaches every site. By [[l-bw-tree]] all of them can be set to $1$ without changing the average of the loop. The other horizontal edges remain. Write $U_{i,j}$ for the one in column $i$ at height $j$ above the bottom of the loop, so $U_{i,0} = 1$.

**Independent plaquettes.** With vertical edges equal to $1$, the plaquette in column $i$ between heights $j$ and $j+1$ is $P_{i,j} = U_{i,j}U_{i,j+1}^{-1}$. Starting from $U_{i,0} = 1$ one can solve for the edges step by step, upward and downward. Haar measure is invariant under multiplication and inversion, so the $P_{i,j}$ are independent variables. Each has density proportional to $e^{\beta\cos\theta}$ with respect to Haar measure.

**The loop.** Its bottom and its sides are $1$. Its top consists of the factors $U_{i,T}^{-1} = P_{i,0}P_{i,1}\cdots P_{i,T-1}$, multiplied over the $R$ columns. The holonomy is therefore a product of $RT$ independent matrices.

**The average.** The mean matrix $\expect{P}$ commutes with every element of $\SU(2)$, because the density depends only on the angle. By Schur's lemma it is $w\cdot 1$ with $w = \tfrac12\expect{\Tr P} = \expect{\cos\theta}$. The mean of a product of independent matrices is the product of the means, $w^{RT}\cdot 1$. Taking $\tfrac12\Re\Tr$ gives $w^{RT}$. The value $w = I_2(\beta)/I_1(\beta)$ was computed in [[d-wl-one-plaquette]]. It lies strictly between $0$ and $1$ for $\beta > 0$.
::::
:::: example
At $\beta = 4$ we have $w = 0.6580$ and $\sigma = 0.4186$ per plaquette. A $3 \times 3$ loop has average $0.6580^9 = 0.0231$. A $6 \times 6$ loop, with twice the perimeter, has average $2.9 \times 10^{-7}$, the fourth power of the first.
::::
:::: used
It is the model in the figure below. No statement about four dimensions is derived from it.
::::
:::::

::: warning
Two-dimensional Yang-Mills theory has no waves that travel. Its area law comes from the absence of dynamics. In four dimensions neighboring plaquettes constrain each other through the cubes they bound, and the argument fails at its first step.
:::

:::: figure {#f-ym-area-perimeter viz="ym-area-perimeter" height="480"}
Under an area law a loop pays for what it encloses, and under a perimeter law only for its edge. The area law drawn here is exact in two dimensions, and in four it remains unproved.

```vizspec
Purpose: show the difference between paying for a surface and paying for an edge.
Scene: left, a gold rectangular loop with sides R and T on a lattice. In the area mode a red membrane fills it, and in the perimeter
  mode a blue ribbon runs along the edge. Right, -log W against R for the current T.
Controls: drag a corner of the loop, with R and T from 1 to 12. A toggle chooses area or perimeter. A slider sets beta from 0.5 to 8 in
  the area mode, or kappa from 0.05 to 0.5 in the perimeter mode.
Motion: enlarging the loop fills the membrane tile by tile or lengthens the ribbon, while the point on the right climbs its line.
Data: model. The area mode is the exact two-dimensional SU(2) formula W = (I_2(beta) / I_1(beta))^(R T). The perimeter mode is
  exp(-2 kappa (R + T)).
Checks: I_2 / I_1 is 0.2402 at beta = 1, 0.6580 at beta = 4, and 0.8192 at beta = 8.
Reader takeaway: doubling both sides multiplies the area cost by four and the edge cost by two.
```
::::

### Two open questions, not one {#mg-two-questions}

Confinement and the mass gap are different statements. The gap concerns the states made by local gauge-invariant fields. The area law concerns large loops, which describe heavy charges placed from outside. Physicists expect both in four-dimensional Yang-Mills theory without quarks. Neither has been derived from the other for the theory constructed here, and the construction does not yet contain Wilson loops of the continuum. Both are **open**.

The prize asks for the gap. Jaffe and Witten mention confinement among the natural extensions of the problem [@jaffe-witten, p. 6].

## Why the method stops {#mg-road}

The theorems of Part III rest on a small coupling. Each step of the renormalization group is an expansion in $g$, and it converges in a useful sense while $g$ is small. By [[af-long]], each doubling of the distance lowers $1/g^2$ by a fixed amount. Toward short distance this gives endless room. Toward long distance the small parameter is used up after finitely many steps. In a picture of our own, the engine runs out of road.

How then can the limit $L_p \to \infty$ exist at all? The infinite-volume limit used bounds from reflection positivity, which hold at any coupling. Such bounds say that correlations stay finite. They do not say that correlations decay at a uniform rate.

Three wrong conclusions should be avoided.

- The growth of the coupling does not prove a gap. It shows that one method loses its grip.
- The formula of one loop does not prove that the coupling becomes infinite. It stops being accurate before that.
- The absence of a proof is no evidence that the gap is absent.

### A gap uniform in the volume {#mg-uniform}

In a finite box one expects a gap for a simple reason, since waves must fit into the box. That gap may shrink to zero as the box grows, and then it says nothing about $\RR^4$. What is needed is a lower bound that does not depend on the size of the box.

Jaffe and Witten put it plainly in 2000: "New ideas are needed to prove the existence of a mass gap that is uniform in the volume of space-time" [@jaffe-witten, p. 12]. They also saw a second use. A uniform gap "may play a fundamental role in the proof of existence of the infinite-volume limit" [@jaffe-witten, p. 6]. If influences die off exponentially at a rate that does not depend on the box, the middle of a large box barely feels its walls, and one can hope to show that all ways of growing the box agree.

The construction of 2026 obtained a limit without a uniform gap, and the price is the word "subsequence". The two missing statements are related in this way, and both remain open.

::: recap
- A mass gap is a number $\Delta > 0$ with no energies between $0$ and $\Delta$. For the constructed theory its existence is open.
- A unique vacuum in each phase is not a gap. The free Maxwell field has the first and not the second.
- A gap is equivalent to exponential decay at a uniform rate ([[t-wp-decay]] and [[t-mg-converse]]).
- In two dimensions the area law is exact ([[t-mg-area]]). In four dimensions the area law and confinement are open, and they are separate from the gap.
- The method of Part III needs a small coupling. Toward long distance the coupling grows, and the method stops without deciding anything.

The last chapter, [[what-would-close-the-prize]], collects the open questions and says what each answer would add.
:::
