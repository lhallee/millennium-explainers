---
id: path-integral-to-axioms
title: From a path integral to axioms
part: 1
summary: Explain why the path integral is a recipe and not yet a definition, prove reflection positivity in a two-level model, and state what a quantum field theory has to satisfy.
needs: [parallel-transport]
---

::: plain
Physicists describe a quantum field by averaging over every possible field, with likely fields weighted more. No one can define that average directly in four
dimensions, so mathematicians ask instead what the resulting averages must look like. One of the requirements is a test with a mirror in time. Passing the test is what turns a table of averages into an actual quantum theory with states and
energies.
:::

Chapter [[parallel-transport]] ended with a classical action. The prize asks for a quantum theory, so we need to know what would count as one. This chapter gives the two standard lists of requirements and the
theorem that connects them. The 2026 construction works on the first list, where it can use averages, and is judged on the second, where energy and the mass gap live.

## The recipe {#pi-recipe}

In quantum mechanics a system has a Hilbert space $\Hilb$ and a Hamiltonian $H$, and a state evolves by the unitary operators $e^{-itH}$. Feynman's recipe computes the same evolution as a sum over all histories,
each weighted by $e^{i \cdot \text{action}}$. For fields the histories are all fields on space-time.

Weights of modulus one oscillate, and an integral of a pure oscillation over an infinite range converges badly if at all. The standard remedy is to replace the time $t$ by $-i\tau$. The operators
become $e^{-\tau H}$, which decay when $H \ge 0$. The space-time metric changes sign in the time direction, so Minkowski space becomes Euclidean $\RR^4$. The weight becomes $e^{-S}$ with $S \ge 0$. For the Yang-Mills field the recipe reads
$$
\expect{\mathcal O} = \frac1Z\int \mathcal O(A)\,\exp\!\left(-\frac{1}{2g^2}\int_{\RR^4}\sum_{\mu<\nu}\norm{F_{\mu\nu}}_{\lieg}^2\,\dd^4x\right)\mathcal{D}A .
$$ {#eq-pi-formal}
The symbol $\mathcal DA$ stands for "$\dd A$ at every point". The first assessment writes the same expression and calls it formal [@ymg-assessment-1, p. 4]. The average on the left is what a statistician would call an expectation: a Euclidean quantum field theory looks like a theory of random fields.

### Why it is not a definition {#pi-not-definition}

Three things go wrong, and each one shapes a later chapter.

First, $\mathcal DA$ does not exist. It is supposed to be the uniform measure on an infinite-dimensional space.

:::: lemma {#l-pi-no-lebesgue title="Infinite-dimensional space has no uniform measure"}
Let $V$ be an infinite-dimensional separable Hilbert space. A Borel measure on $V$ that is invariant under translations and finite on some ball is identically zero.
::::

::: proof
Suppose the ball of radius $\rho$ has finite measure. By translation the center does not matter. Let $e_1, e_2, \ldots$ be orthonormal. The balls of radius $\rho/4$ centered at $\tfrac{\rho}{2}e_j$ all lie inside the ball of radius $\rho$ at the origin, since $\tfrac12 + \tfrac14 < 1$.
They are disjoint, since the centers are $\rho/\sqrt2 > \rho/2$ apart. They all have the same measure, and infinitely many of them fit in a set of finite measure, so that measure is $0$. Because $V$ is separable, countably many balls of radius $\rho/4$ cover it, and $V$ has measure $0$.
:::

So $\mathcal DA$ can only have a meaning together with the weight, as the limit of something finite. The Gaussian case shows that such limits can exist. It also shows the price, since the typical field in the limit is
rough, a distribution and not a function.

Second, products of rough fields are infinite. The square $\norm{F}^2$ in [[eq-pi-formal]] multiplies distributions at the same point. The coupling $g$ must be adjusted while the approximation is removed, and this adjustment is
renormalization. It is the subject of chapter [[asymptotic-freedom]].

Third, the integrand is constant along gauge transformations. Each configuration comes with an infinite family of copies that carry the same information, so the integral contains an infinite redundant volume. Chapter [[wilsons-lattice]] avoids this
problem and chapter [[balabans-wall]] meets it again.

The formula is thus an instruction: approximate, compute averages, take a limit. A definition must say when the limit deserves to be called a quantum field theory. That is the role of axioms.

## Euclidean averages remember energies {#pi-energies}

Before the axioms, look at what a Euclidean average knows. Let $\vac$ be the vacuum, the state with $H\vac = 0$, and let $\mathcal O$ be an observable at one time with $\psi = \mathcal O\vac$. The average of $\mathcal O$ at time $0$ with $\mathcal O$ at time $t$ is
$$
K(t) = \langle \psi, e^{-tH}\psi\rangle = \sum_j c_j e^{-E_jt}, \qquad c_j = \abs{\langle \psi_j, \psi\rangle}^2 \ge 0,
$$ {#eq-pi-decay}
when $H$ has eigenvectors $\psi_j$ with energies $E_j$. For a continuous spectrum the sum becomes an integral against a positive measure. Energies appear as rates of decay, and the weights $c_j$ are squared lengths. A long correlation means a low energy.

A system that shows both sides of this is a chain of spins $\sigma_t = \pm1$, one for each integer time, with weight $\exp(\beta\sum_t\sigma_t\sigma_{t+1})$. The transfer matrix
$$
\begin{pmatrix} e^{\beta} & e^{-\beta} \\ e^{-\beta} & e^{\beta}\end{pmatrix}
$$
has eigenvalues $2\cosh\beta$ and $2\sinh\beta$, and the average is $\expect{\sigma_0\sigma_t} = (\tanh\beta)^{t}$. Here is a random system with no quantum mechanics in its definition, and its correlation is $e^{-Et}$ with $E = -\log\tanh\beta$.
At $\beta = 1$, $\tanh\beta = 0.7616$ and $E = 0.2723$. The two eigenvectors span a Hilbert space of dimension 2. We recovered a two-level quantum system from averages.

The recovery used $\beta > 0$. For $\beta < 0$ the correlation is $(-\abs{\tanh\beta})^t$, which changes sign, and no real energy produces that. So not every random system comes from quantum mechanics. We need a test.

:::: figure {#f-ym-os-bridge viz="ym-os-bridge" height="460"}
The same energies that make Euclidean correlations decay make real-time ones oscillate, and reconstruction is the passage from one to the other. The curve is a model with a few discrete levels.

```vizspec
Purpose: show one spectrum read in two ways, as decay in Euclidean time and as oscillation in real time.
Scene: left, a violet column of energy levels with lengths equal to their weights c_j. Center, a quarter-circle dial for the
  direction of time, z = tau e^(i phi). Right, a ribbon sum_j c_j e^(-E_j z) for tau in [0, 6], in perspective, with real and
  imaginary parts as height and depth.
Controls: drag the dial from phi = 0 to 90 degrees. Drag a level to change its energy from 0 to 4.
Motion: the flat decaying curve lifts out of its plane and winds into a coil. The levels do not move while the dial turns.
Data: three levels, default energies 0.6, 1.4, 2.6 with weights 1, 0.6, 0.3 (a model of ours).
Checks: at phi = 0 the imaginary part is zero. At 90 degrees a single level has constant modulus.
Reader takeaway: turning the direction of time changes decay into oscillation without touching the energies.
```
::::

## The mirror test {#pi-mirror}

Fix the hyperplane $t = 0$ in Euclidean space and let $\refl$ be the reflection $\refl(t, \mathbf x) = (-t, \mathbf x)$. Take any function $f$ of the field that looks only at positive times. Its mirror image $\refl f$ looks only at negative times and is complex conjugated. The test asks whether
$$
\expect{(\refl f)\,f} \ge 0 \qquad \text{for every such } f .
$$ {#eq-pi-rp}
This is reflection positivity. It looks like a technical inequality, and the smallest example shows what it is about.

Take a model that is nothing but a correlation with two levels, $K(t) = c_1e^{-E_1t} + c_2e^{-E_2t}$, with real weights $c_1, c_2$ whose signs we do not assume. This small model is ours. An observable placed at time $t_j > 0$ has its image at $-t_j$, so the image of the $i$-th point and the $j$-th point are separated by $t_i + t_j$. A combination
$f = \sum_j z_j\,\mathcal O(t_j)$ then has $\expect{(\refl f)f} = \sum_{i,j}\bar z_iz_jK(t_i + t_j)$.

::::: card {#t-pi-two-level kind="theorem" title="In the two-level model the mirror test passes exactly when both weights are squared lengths"}
:::: statement
Let $K(t) = c_1e^{-E_1t} + c_2e^{-E_2t}$ with $E_1 \ne E_2$ and real $c_1, c_2$. Then
$$
\sum_{i,j}\bar z_iz_jK(t_i + t_j) = c_1\Bigl\lvert\sum_jz_je^{-E_1t_j}\Bigr\rvert^2 + c_2\Bigl\lvert\sum_jz_je^{-E_2t_j}\Bigr\rvert^2
$$ {#eq-pi-one-line}
for all times $t_j > 0$ and all complex $z_j$. This is nonnegative for every choice exactly when $c_1 \ge 0$ and $c_2 \ge 0$.
::::
:::: plain
The mirror average is a sum of two squares with the weights in front. If both weights are positive it is the squared length of a vector. If one is negative, some choice of observations exposes it.
::::
:::: why
A Hilbert space needs an inner product in which no vector has negative squared length. Formula [[eq-pi-one-line]] says that the mirror average is that inner product. A theory that fails the test has states of negative probability.
::::
:::: idea
The exponential turns the sum of two times into a product, $e^{-E(t_i + t_j)} = e^{-Et_i}e^{-Et_j}$. The double sum therefore factors into a number times its conjugate, once for each energy.
::::
:::: proof
Insert $e^{-E(t_i + t_j)} = e^{-Et_i}e^{-Et_j}$ and factor the double sum. This is [[eq-pi-one-line]], and it shows that nonnegative weights suffice.

For the converse take two points at times $s \ne t$. The two-by-two matrix with entries $K(2s)$, $K(s+t)$, $K(s+t)$, $K(2t)$ must have nonnegative diagonal and determinant. Multiplying out,
$$
K(2s)K(2t) - K(s+t)^2 = c_1c_2\left(e^{-E_1s - E_2t} - e^{-E_1t - E_2s}\right)^2 .
$$ {#eq-pi-det}
The square is positive because $(E_1 - E_2)(s - t) \ne 0$. So $c_1c_2 < 0$ makes the determinant negative and the test fails. If $c_1c_2 \ge 0$ and one weight is negative, then neither is positive, and $K(2s) < 0$, which also fails.
::::
:::: example
Take $c_1 = 1$, $E_1 = 0.6$, $E_2 = 1.8$, $s = 0.5$, and $t = 1.5$. With $c_2 = 0.5$ the determinant is $0.00667$. With $c_2 = -0.3$ it is $-0.00400$, although $K$ itself is positive and decreasing at the three times used: $0.4992$, $0.2930$, and $0.1639$. The mirror sees what the graph of $K$ hides.
::::
:::: used
It is the model for the general construction in [[t-pi-reconstruction]] and for the lattice statement [[t-wl-rp]].
::::
:::::

The formula even builds the Hilbert space. Send the observation $f$ to the pair of numbers $v_f = \bigl(\sum_jz_je^{-E_1t_j}, \sum_jz_je^{-E_2t_j}\bigr) \in \CC^2$, with squared length $c_1\abs{v_1}^2 + c_2\abs{v_2}^2$. Two observations with the same pair are the same state. Waiting for a time $\tau$ shifts every $t_j$ by $\tau$ and multiplies the
two components by $e^{-E_1\tau}$ and $e^{-E_2\tau}$. So the shift is $e^{-\tau H}$ with $H = \operatorname{diag}(E_1, E_2)$. Averages went in, and states, an inner product, and a Hamiltonian came out. "A mirror that manufactures a Hilbert space" is our phrase for this.

:::: figure {#f-ym-reflection-positivity viz="ym-reflection-positivity" height="460"}
In this two-level model the mirror test passes exactly when both weights are nonnegative, which is when the weights can be squared lengths.

```vizspec
Purpose: show that a mirror in time tests whether a correlation comes from a Hilbert space.
Scene: a violet vertical mirror at t = 0. Two gold points sit at times s and t on the right, and their images sit at -s and -t
  on the left. Arcs join each point to each image, with thickness proportional to |K| of the separation. Below, two bars
  compare K(2s)K(2t) with K(s+t)^2, and the difference is teal and filled when nonnegative and red and hatched when negative.
Controls: drag either point from 0.1 to 3 (defaults s = 0.5, t = 1.5). A slider sets the second weight c2 from -0.4 to 1
  (default 0.5).
Motion: as c2 crosses 0, the difference bar passes through zero, changes from filled to hatched, and the mirror dims.
Data: K(t) = c1 e^(-E1 t) + c2 e^(-E2 t) with c1 = 1, E1 = 0.6, E2 = 1.8.
Checks: K(2s)K(2t) - K(s+t)^2 = c1 c2 (e^(-E1 s - E2 t) - e^(-E1 t - E2 s))^2 to 1e-12 on a grid of s and t.
Reader takeaway: the sign of the second weight decides the test, whatever the two times are.
```
::::

The model simplifies in two ways. A field theory has infinitely many levels, usually a continuum of them, and in [[eq-pi-rp]] the function $f$ may involve any number of observations spread over the whole half-space.

## Two lists of axioms {#pi-axioms}

A quantum field theory is described by its correlations, the averages of products of local fields at several points. There are two versions, one for each kind of time. We state both lists in words, for gauge-invariant local fields that are bosonic, since these are all we need.

:::: definition {#d-pi-os title="Osterwalder-Schrader axioms"}
A family of Euclidean correlations, one distribution $S(v; \cdot)$ for each finite list $v$ of field labels, satisfies the Osterwalder-Schrader axioms when it has these properties.

1. **Regularity.** The correlations are distributions with controlled growth in the number of fields.
2. **Euclidean covariance.** Translating and rotating all points together changes nothing, apart from the rotation of tensor indices.
3. **Reflection positivity.** The mirror average [[eq-pi-rp]] is nonnegative.
4. **Symmetry.** The order in which fields are listed does not matter.
5. **Clustering.** Correlations of two groups of fields factor as the groups move apart.

They constrain a list of functions of Euclidean points. They do not mention a Hilbert space or an operator.
::::

:::: definition {#d-pi-wightman title="Wightman axioms"}
A Wightman theory consists of a Hilbert space $\Hilb$, a vacuum vector $\vac$, and field operators $\Phi_v(f)$ smeared with test functions on real space-time, with these properties.

1. **Relativity.** The Poincare group acts on $\Hilb$ by unitary operators, and the fields transform accordingly.
2. **Positive energy.** The joint spectrum of energy and momentum lies in the forward cone, $H \ge \abs{\mathbf P}$.
3. **Vacuum.** $\vac$ is invariant, and it is the only invariant vector up to a phase.
4. **Common domain.** All fields act on one dense set of vectors, which includes $\vac$.
5. **Locality.** Fields smeared in regions that light cannot connect commute.
6. **Completeness.** Products of fields applied to $\vac$ span a dense subspace of $\Hilb$.

They describe a relativistic quantum theory. They do not require a mass gap [@streater-wightman; @jaffe-witten, p. 5].
::::

The first list is what an average can be checked against. The second is what a physicist wants. Clustering on the first list corresponds to uniqueness of the vacuum on the second. A mixture of two different theories passes the other tests and fails that one, a situation that Part III of this page has to handle.

::: warning
"Unique vacuum" and "mass gap" are different statements. The first says that only one state has energy zero and full symmetry. The second says that every state orthogonal to it has energy at least $\Delta > 0$. The free
electromagnetic field has a unique vacuum and photons of arbitrarily low energy, so it has no gap.
:::

## The bridge {#pi-bridge}

::::: card {#t-pi-reconstruction kind="theorem" title="Euclidean correlations that pass the tests come from a relativistic quantum theory" source="osterwalder-schrader-1975"}
:::: statement
A family of Euclidean correlations that satisfies the Osterwalder-Schrader axioms, with a suitable bound on its growth with the number of fields, determines a Wightman theory. The Euclidean correlations are the analytic continuations of its real-time correlations to
imaginary time, and the theory is unique up to unitary equivalence [@osterwalder-schrader-1973; @osterwalder-schrader-1975].
::::
:::: plain
Build the averages, check the list, and the quantum theory follows. Nobody has to guess its space of states.
::::
:::: why
Constructing averages as limits is possible with today's methods. Constructing operators on an unknown Hilbert space directly is much harder. Every step of the 2026 proof that concerns states, energies, or locality passes through this bridge.
::::
:::: idea
Reflection positivity supplies the inner product. Shifting in Euclidean time supplies $e^{-tH}$ with $H \ge 0$. Because $e^{-tH}$ makes sense for complex $t$ with positive real part, time can be turned from imaginary to real. Euclidean rotations turn into Lorentz boosts.
::::
:::: sketch {source="osterwalder-schrader-1975"}
Take the functions $f$ of the fields at positive times. Define $\langle f, g\rangle = \expect{(\refl f)g}$, which is nonnegative on the diagonal by axiom 3. Divide by the functions of length zero and complete. This is $\Hilb$, and the constant function $1$ is $\vac$.

Let $T_\tau$ shift by $\tau > 0$ in time. Translation invariance gives $\langle f, T_\tau g\rangle = \langle T_\tau f, g\rangle$. By the Cauchy-Schwarz inequality,
$\norm{T_\tau f}^2 = \langle f, T_{2\tau}f\rangle \le \norm{f}\,\norm{T_{2\tau}f}$. Repeating this $n$ times bounds $\norm{T_\tau f}$ by $\norm{f}^{1 - 2^{-n}}\norm{T_{2^n\tau}f}^{2^{-n}}$. The growth of the last factor is controlled, so its $2^{-n}$-th power tends to at most $1$ and
$\norm{T_\tau f} \le \norm f$. A symmetric semigroup of contractions has the form $e^{-\tau H}$ with $H \ge 0$.

The remaining work is the continuation in all time variables at once with bounds that survive. The growth condition enters there. The second paper gives the condition and the complete argument.
::::
:::: used
Chapter [[what-the-prize-asks]] uses it to accept either list as "existence". [[t-wl-rp]] supplies its main hypothesis on the lattice.
::::
:::::

Look at what is hard and what is not. Reflection positivity is an inequality between averages, so it survives limits: if $\expect{(\refl f)f}_N \ge 0$ for every approximation $N$ and the averages converge, the limit is nonnegative. Rotation invariance does not behave this way when the approximation breaks it, as a grid does. A cutoff that keeps positivity and a
separate argument for rotations is the bargain that the lattice offers, and chapter [[wilsons-lattice]] accepts it.

::: recap
- The path integral [[eq-pi-formal]] is an instruction to approximate and take a limit. The uniform measure in it does not exist ([[l-pi-no-lebesgue]]).
- In Euclidean time, energies are rates of decay and weights are squared lengths.
- Reflection positivity is the positivity of a Hilbert space inner product. In the two-level model it is one line of algebra ([[t-pi-two-level]]).
- The Osterwalder-Schrader axioms are checked on averages, and [[t-pi-reconstruction]] turns them into a Wightman theory.

Chapter [[what-the-prize-asks]] now has the vocabulary to state the prize problem exactly.
:::
