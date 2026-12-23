---
id: the-limit-in-a-fixed-box
title: The limit in a fixed box
part: 3
summary: Refine the lattice inside a box of fixed size, insert renormalized fields, aim the coupling at a fixed target, and see why the correlations of successive lattices form a Cauchy sequence.
needs: [balabans-wall]
---

::: plain
Keep the size of the box and make the grid finer and finer. The October construction proves that the correlations of suitably rescaled fields settle down to definite values. They do so along the whole chosen sequence of grids, with no selection of a lucky subsequence. This is the step at which the lattice disappears.
:::

Chapter [[balabans-wall]] ended with three missing pieces: couplings that provably hit their target, fields inserted into the integral, and convergence in place of bounds. This chapter describes how the October submission [@openai-ym-oct] supplies them, as reported by the Yang-Mills group.

## Two knobs, turned in order {#fb-order}

The construction has two indices. The number $N$ controls the spacing $a_N$, and $p$ controls the side $L_p$ of a periodic box. For each pair there is a finite lattice and an honest probability measure, the Wilson measure [[eq-wl-measure]] with inverse coupling $\beta_{N,p}$.

The order of the limits matters for the method. The spacing goes first. The box stays fixed while $N \to \infty$, and only afterward does $p \to \infty$, in chapter [[infinite-volume-and-its-phases]]. In a fixed box there is a largest length, so the running coupling never travels far into the region where it is strong. The expansion parameter stays small at every step.

The construction chooses both sequences. In units where the reference length is $1$, the spacing is
$$
a_N = \frac1{D_N}, \qquad D_N = \text{the product of the first } N \text{ block factors}.
$$ {#eq-fb-spacing}
A block factor is an odd number, at least $3$, that says how many lattice steps are merged in one coarsening step. After $N$ steps of block averaging, the lattice of spacing $a_N$ has become a lattice of spacing $1$, and its coupling is required to be the fixed number $\bar\beta$.

::: warning
The theorem is about these sequences of spacings. The group notes that there is no universality result saying that every sequence $a \to 0$ gives the same limit [@ymg-assessment-1, section 4].
:::

## Fields that survive the limit {#fb-fields}

A correlation needs something to correlate. On the lattice the natural gauge-invariant quantities are traces of small loops. In the continuum we want local fields such as $\Tr(F_{\mu\nu}F_{\rho\sigma})$.

### From loops to labels {#fb-labels}

The group organizes local fields by degree. Each curvature counts $2$ and each covariant derivative counts $1$. So $-\Tr(F_{\mu\nu}F_{\rho\sigma})$ has degree $4$, and $-\Tr(D_\lambda F_{\mu\nu}\,D_\kappa F_{\rho\sigma})$ has degree $6$. A label $v$ names a gauge-invariant polynomial of this kind.

For smooth fields, finding a lattice version is Taylor expansion. Theorem [[t-wl-naive]] gave an example,
$$
a^{-4}\left(1 - \tfrac1m\Re\Tr U_{\mu\nu}\right) \longrightarrow -\tfrac1{2m}\Tr(F_{\mu\nu}^2) .
$$
This is only a candidate. Typical fields in the measure are not smooth, and fluctuations between the scale $a_N$ and the scale $1$ change what the lattice expression means.

:::: definition {#d-fb-observable title="Renormalized observable and smeared correlation"}
A renormalized observable for the label $v$ is a finite combination of lattice observables
$$
I_{N,p}(v,x;U) = \sum_j c_j(N,p;v)\,L_{v_j}(x;U),
$$
with coefficients chosen so that averages have limits. The coefficients include powers of the spacing and may diverge as $N \to \infty$. For a list $v = (v_1,\dots,v_n)$ of labels and a test function $f$, the smeared correlation is
$$
C_{N,p}(v;f) = a_N^{4n}\sum_{x_1,\dots,x_n} f(a_Nx_1,\dots,a_Nx_n)\,\expect{I_{N,p}(v_1,x_1)\cdots I_{N,p}(v_n,x_n)} .
$$ {#eq-fb-smeared}
::::

The factor $a_N^{4n}$ turns the sum into a Riemann sum for an integral over $n$ points. The test function is smooth, has compact support inside the box, and vanishes near configurations where two points coincide. The restriction is essential, because correlations of local fields blow up when points meet.

### Where the coefficients come from {#fb-coefficients}

Divergent coefficients sound like a way to hide a problem. What makes them legitimate is that they are fixed by one requirement. Prescribe the field at the reference scale, where the lattice has spacing $1$ and nothing is singular. Then carry the prescription backward through the $N$ steps of the renormalization group to the fine lattice. The construction gives the coefficients by a formula involving this transport, and not as explicit sums [@ymg-assessment-1, section 4].

So the dial for the fields works like the dial for the coupling. In both cases the condition is set at the fixed physical scale, and the fine lattice adapts.

## Aiming at the target {#fb-aiming}

The renormalization group map acts on the coupling, on the irrelevant terms, and on the inserted fields. We can see the reason for convergence in a toy with only two numbers. The toy is ours and it is not an approximation to the estimates in the proof.

Let $u = 1/g^2$ be the inverse coupling and let $w$ stand for the size of all irrelevant terms. Take a constant block factor $b \ge 3$ and set $c = 2b_0\log b$. One step is
$$
u_{k+1} = u_k - c, \qquad w_{k+1} = b^{-2}w_k + \gamma\,u_k^{-2} .
$$ {#eq-fb-toy}
The first rule is the one-loop law [[eq-af-one-loop]] for one factor $b$. In the second, the old irrelevant term shrinks by $b^{-2}$ and a new one of size $\gamma g_k^4$ is created. Start with $u_0 = \bar\beta + cN$, so that $u_N = \bar\beta$ exactly, and with $w_0 = 1$. Write $w^{(N)}$ for the final value $w_N$.

:::: proposition {#p-fb-toy title="In the toy, the landing points form a Cauchy sequence"}
Let $\bar\beta > 0$, $c > 0$, $\gamma \ge 0$, and $b \ge 3$. Then
$$
w^{(N)} = b^{-2N} + \gamma\sum_{j=1}^{N}\frac{b^{-2(j-1)}}{(\bar\beta + cj)^2},
\qquad
\abs{w^{(N+1)} - w^{(N)}} \le \left(1 + \frac{\gamma}{\bar\beta^2}\right)b^{-2N} .
$$
In particular $w^{(N)}$ converges as $N \to \infty$, along the whole sequence.
::::

::: proof
At step $k$ there are $j = N-k$ steps left and $u_k = \bar\beta + cj$. The term $\gamma u_k^{-2}$ created there is multiplied by $b^{-2}$ in each of the remaining $j-1$ steps. Summing over $j$ from $1$ to $N$ and adding the start $w_0 = 1$, contracted $N$ times, gives the formula.

Passing from $N$ to $N+1$ replaces $b^{-2N}$ by $b^{-2N-2}$ and adds the one term $\gamma b^{-2N}(\bar\beta + c(N+1))^{-2}$. The first change is at most $b^{-2N}$ in size and the second at most $\gamma\bar\beta^{-2}b^{-2N}$. These bounds have a finite sum, so the sequence is Cauchy and it converges.
:::

The mechanism is worth saying in words. A finer lattice adds one more step at the far end of the path, where the coupling is weakest. Whatever that step creates is then contracted by all the steps that follow. The end of the path hardly notices.

For $\SU(3)$ with $b = 3$, $\bar\beta = 1$, and $\gamma = 0.3$ the landing values are these.

| $N$ | start $u_0$ | landing $w^{(N)}$ |
| ---: | ---: | ---: |
| 1 | 1.1531 | 0.33675 |
| 2 | 1.3061 | 0.25753 |
| 3 | 1.4592 | 0.24829 |
| 4 | 1.6122 | 0.24723 |
| 6 | 1.9183 | 0.24710 |

The start moves away without bound while the landing point settles.

:::: figure {#f-ym-rg-trajectory viz="ym-rg-trajectory" height="480"}
A finer lattice starts farther away and is aimed so that it arrives at the same coupling, while the irrelevant terms die along the way. The map drawn here is a toy.

```vizspec
Purpose: show that a tuned family of trajectories lands at one point, which is the picture behind convergence in a fixed box.
Scene: horizontal axis 1/g^2, vertical axis w for the irrelevant terms. A violet vertical line marks the target beta-bar = 1. For
  each N from 2 to 12 a blue path starts far to the right at height 1 and steps left to the line. A small inset magnifies the
  landing points, which close in on a teal point.
Controls: drag N. Drag the starting point sideways off its tuned value. A selector chooses block factor 3 or 5.
Motion: the path plays step by step, falling quickly at first and then gliding along a low curve to the target line. A start off
  the tuned value misses the line and its last segment turns red and dashed.
Data: toy map, schematic. 1/g^2 drops by 2 b0 log b per step and w becomes w / b^2 + 0.3 g^4. The group is SU(3).
Checks: the tuned start is 1 + 2 b0 N log b, with step 0.1531 for SU(3) and b = 3. For b = 3 the ratio of successive differences of
  landing heights is below 0.12.
Reader takeaway: aim correctly, and the extra steps of a finer lattice leave no trace at the end.
```
::::

The real map is far harder. The irrelevant terms are functions of a gauge field with infinitely many components, the coupling receives corrections from them, and each step must respect gauge symmetry. The tuned start cannot be written down in advance, and it must be shown to exist.

## The theorem {#fb-theorem}

::::: card {#t-fb-limit kind="theorem" title="In a fixed box, renormalized correlations converge along the whole chosen sequence of spacings" source="ymg-assessment-1"}
:::: statement
For every compact simple gauge group $G$, the construction chooses spacings $a_N \downarrow 0$, box sides $L_p \uparrow \infty$, inverse couplings $\beta_{N,p}$, and renormalized observables with the following properties.

1. The couplings obey $\displaystyle\sup_p\left\lvert\frac{\beta_{N,p}}{\log(1/a_N)} - \frac{11\,\Cg}{24\pi^2}\right\rvert \to 0$ as $N \to \infty$.
2. For each $p$, each finite list $v$ of labels, and each smooth $f$ with compact support inside the box and away from coinciding points, the limit
$$
S_p(v;f) = \lim_{N\to\infty} C_{N,p}(v;f)
$$
exists along the entire sequence $N = 1, 2, 3, \dots$
3. The limit is given by integrating $f$ against a function that is smooth wherever the points are distinct, periodic in the box.
::::
:::: plain
Fix a box. Measure the same rescaled quantities on finer and finer grids, with the coupling turned up slowly as the one-loop law demands. The measured numbers approach a definite value, and the values fit together into smooth functions of the positions.
::::
:::: why
Balaban's bounds said that nothing blows up. This says that something converges, and it includes the fields that a quantum theory is made of. It is the ultraviolet half of the existence problem.
::::
:::: idea
Change the lattice from $N$ to $N+1$ and follow both through the renormalization group to the reference scale. The two arrive at the same coupling with nearly the same irrelevant terms, so their correlations nearly agree.
::::
:::: sketch {source="ymg-assessment-1" loc="section 4"}
The submission defines an explicit renormalization group map for the marginal terms of the action. In the group's words, it follows "the general approach of Balaban but with many improvements such as a gauge fixing invariant under discrete lattice symmetries". The map agrees with the standard one-loop calculation.

Next come the irrelevant terms. Bounds on them are shown to propagate through the map, which gives control of the whole trajectory of couplings. The bare coupling is then selected so that $\beta$ equals $\bar\beta$ after $N$ steps, and the tuning law of part 1 follows.

The observables are carried along the same trajectory. Comparing consecutive cutoffs shows that $C_{N,p}(v;f)$ is a Cauchy sequence in $N$, and part 2 follows because the real and complex numbers are complete.

The assessment does not describe how the submission controls regions of large field. We record that as a gap in our account and make no guess.
::::
:::: example
For $\SU(3)$ the constant in part 1 is $33/(24\pi^2) = 0.1393$. A lattice with $a_N = 10^{-6}$ therefore has $\beta_{N,p}$ close to $0.1393 \times 13.8 = 1.92$ plus a bounded or slowly varying correction, which the law does not specify.
::::
:::: lean {decl="YangMills.Hierarchy.Properties.wilson" file="ChallengeSpec.lean"}
The convergence in part 2 is recorded under this name in the submission. The tuning law of part 1 is `YangMills.WilsonRegularity.running`.
::::
:::: used
The functions $S_p$ are the input of [[t-iv-subsequence]], which lets the box grow.
::::
:::::

Two readings of the word "limit" should be kept apart. For each fixed $p$, part 2 is ordinary convergence. No subsequence is chosen, and the footnote on compactness in [[wp-compactness]] has nothing to object to at this stage.

## What the theorem leaves unsaid {#fb-unsaid}

**There is no continuum measure in the statement.** The lattice theories are probability measures. One might expect the limit to be a probability measure on some space of continuum gauge fields. The group writes that this is not what the submission asserts [@ymg-assessment-1, section 4]. What converges are the correlations of the listed fields. To build a measure from them is one of the open questions of chapter [[what-would-close-the-prize]].

**The points stay apart.** Test functions vanish near coincidences. The theorem does not define products of fields at the same point.

**The box is still there.** The function $S_p$ is periodic with period $L_p$. A periodic box is not invariant under general rotations, and its Hamiltonian describes a world of finite size. The axioms of [[pi-axioms]] ask for all of $\RR^4$.

::: recap
- The spacing is removed first, in a box of fixed side $L_p$. The coupling at the largest scale stays under control.
- Local fields need renormalized lattice versions, with coefficients fixed at the reference scale and carried back to the fine lattice ([[d-fb-observable]]).
- In a two-number toy, a tuned trajectory lands at points that form a Cauchy sequence ([[p-fb-toy]]).
- The October construction proves this for the actual theory, along its whole sequence of spacings ([[t-fb-limit]]).
- It gives correlations at separated points. It does not give a measure on continuum fields, and it does not say that other sequences of spacings lead to the same limit.

Chapter [[infinite-volume-and-its-phases]] removes the box. There the convergence becomes weaker, and the word "subsequence" enters.
:::
