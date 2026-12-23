---
id: the-squeeze
title: "The squeeze: one covolume, two bounds"
part: 3
summary: After this chapter you can state the three theorems of the compressed proof, derive the main inequality by squeezing one covolume between Hadamard's bound and the product formula, and navigate the remaining chapters with the seven-box roadmap.
needs: [landau-windows, two-sizes]
---

::: plain
Here is the whole proof compressed to a single picture. A family of vectors spans a lattice of automorphic forms, and we measure the volume of that lattice in two ways. One bound pushes the volume down by multiplying the short lengths of the vectors, and the other pushes it up because the vectors are integral and cannot shrink past a floor. The two main terms sit at the exact same height, so they cancel and leave only the prime-counting error multiplied by $m$, the number of lifts.
:::

In [[two-sizes]] we met Chebyshev's bargain: pack many primes into one nonzero integer, compare the prime divisors against the archimedean size, and read off a bound on the primes. Three defects kept the binomial coefficient $\binom{2n}{n}$ from reaching $\sqrt x$: floors hid the error in its teeth, only non-split primes showed up in the right way, and its size missed the prime sum by a gap far wider than $x^{1/2}$.

Part III fixes all three defects by replacing the single integer $\binom{2n}{n}$ with the determinant of a Gram matrix of automorphic forms, called its covolume. This chapter lays out the skeleton before we build the parts. We test the squeeze on a toy lattice, state the three core theorems of `grh-lean`, deduce the main inequality in a few lines of algebra, and read the seven-box roadmap of Zhou, Terzopoulos, and Wu [@zhou-2026].

## Vectors in the plane {#sqz-toy}

Suppose you have $n$ linearly independent vectors $v_1, \dots, v_n$ in $\RR^n$ whose coordinates are all integers divisible by a positive integer $c$. Stack those vectors as the columns of an $n \times n$ matrix $V$, and form the Gram matrix $G = V^\mathsf{T} V$. Its determinant $\det G = (\det V)^2$ is the square of the volume of the parallelepiped spanned by $v_1, \dots, v_n$.

::::: card {#l-rh2-hadamard-toy kind="lemma" title="An integral lattice divisible by $c$ is caught between $c^{2n}$ and the product of its squared lengths"}
:::: statement
Let $v_1, \dots, v_n \in c\,\ZZ^n$ be linearly independent vectors, and let $G = (v_i \cdot v_j)_{1 \le i,j \le n}$ be their Gram matrix. Then
$$
c^{2n} \;\le\; \det G \;\le\; \prod_{i=1}^n \lvert v_i \rvert^2.
$$ {#eq-rh2-hadamard-toy}
Taking logarithms and dividing by $n$ gives
$$
2\log c \;\le\; \frac{1}{n}\log \det G \;\le\; \frac{1}{n}\sum_{i=1}^n \log \lvert v_i \rvert^2.
$$ {#eq-rh2-hadamard-log}
::::
:::: plain
Because every entry is an integer divisible by $c$, the determinant is a positive integer divisible by $c^n$, so its square is at least $c^{2n}$. Because a tilted box has less volume than a rectangular box with the same edge lengths, the determinant cannot exceed the product of the squared lengths.
::::
:::: why
This single double inequality is the entire engine of the proof. If the average of $\log \lvert v_i \rvert^2$ barely exceeds $2\log c$, then there is no room between the floor and the ceiling for any large extra factor.
::::
:::: idea
Compare arithmetic from below with geometry from above. Integrality forbids a nonzero determinant from slipping into $(0, c^{2n})$, and Hadamard's inequality forbids the volume of a parallelepiped from exceeding the product of its side lengths.
::::
:::: proof
Write $V = c\,W$, where $W$ is an $n \times n$ matrix with integer entries. Because $v_1, \dots, v_n$ are linearly independent, $\det W$ is a nonzero integer, so $\lvert \det W \rvert \ge 1$. Therefore
$$
\det G = (\det V)^2 = c^{2n} (\det W)^2 \ge c^{2n}.
$$
For the upper bound, apply Gram-Schmidt orthogonalization to obtain orthogonal vectors $u_1, \dots, u_n$ with $\det G = \prod_{i=1}^n \lvert u_i \rvert^2$. Each $u_i$ is the component of $v_i$ perpendicular to the span of $v_1, \dots, v_{i-1}$, so $\lvert u_i \rvert \le \lvert v_i \rvert$. Multiplying over $i$ yields $\det G \le \prod_{i=1}^n \lvert v_i \rvert^2$. Taking logarithms and dividing by $n$ produces [[eq-rh2-hadamard-log]].
::::
:::: example
Take $n = 2$, $c = 3$, and $v_1 = (6, 3)$, $v_2 = (3, 6)$. Then $\det V = 36 - 9 = 27$, so $\det G = 729$. The floor is $c^{2n} = 3^4 = 81$, and the ceiling is $\lvert v_1 \rvert^2 \lvert v_2 \rvert^2 = 45 \cdot 45 = 2025$. So $81 \le 729 \le 2025$, and dividing the logs by $2$ gives $2.197 \le 3.296 \le 3.807$.
::::
:::: used
This toy guides the proof of [[t-rh2-main]] directly below, and its two sides return in full dress in chapters 38 to 41.
::::
:::::

The dictionary from the toy to the real proof is short. The ambient space $\RR^n$ becomes the space of target automorphic forms, of dimension $D_T$. The vectors $v_1, \dots, v_n$ become $n_F$ lifted forms $y_1, \dots, y_{n_F}$, drawn from a family of source forms on a smaller space and pushed through $m$ theta lifts. The squared length $\lvert v_i \rvert^2$ is measured at every complex embedding (conjugate) $\sigma$ of the coefficient field, and the divisibility by $c$ is replaced by a normalizing constant $c_B = \prod_\ell \ell^{-g_\ell}$ that extracts prime powers dividing the derivatives.

One detail from the real setting does not appear in the integer toy: the lifted vectors are not automatically integral over $\ZZ$ at every prime $\ell$. Clearing their denominators multiplies the matrix by an integral transition matrix whose determinant has $\ell$-adic valuation at most $\delta_\ell$. Writing $\idx \ge \sum_\ell \delta_\ell \log \ell$ for this denominator cost, and $\covol$ for the upper bound on the logarithm of the Gram determinant at every conjugate, the product formula replaces $\det G \ge c^{2n}$ by
$$
\covol + 2\idx \;\ge\; 0
$$ {#eq-rh2-lattice-balance}
once the family spans the target space and is properly normalized. (The factor of $2$ matches $\det(V^\mathsf{T} V) = (\det V)^2$.)

:::: figure {#f-rh2-hadamard-box viz="rh2-hadamard-box" height="480"}
Independent integral vectors span at least one cell and at most the box of their lengths, so their volume is caught between arithmetic and size.

```vizspec
Purpose: visualize the 3D toy version of Lemma l-rh2-hadamard-toy.
Scene: 3D projection (azimuth 35 deg, elevation 25 deg, subtle drag orbit) showing a faint integer lattice, three teal vectors v_1, v_2, v_3 from the origin, the translucent teal parallelepiped they span, the wireframe blue rectangular box of their lengths, and one gold cube showing the minimal cell volume c^3. Side volume bar tracks log det G between gold floor 2n log c and blue ceiling sum log |v_i|^2.
Controls: draggable arrow tips snapping to lattice points; slider c from 1 to 3.
Motion: parallelepiped shears as a tip moves; if the three vectors become coplanar the solid flashes red because det G = 0.
Reader takeaway: volume is pinned between arithmetic divisibility and geometric length.
```
::::

## Three theorems {#sqz-three}

In the readable edition of `grh-lean` [@grh-lean], the entire analytic and algebraic machinery behind [[eq-rh2-lattice-balance]] is packaged into three theorems, called Theorems A, B, and C in `grh/GUIDE.md` (and Theorems 2, 3, and 4 in Zhou, Terzopoulos, and Wu [@zhou-2026]). We state them here as black boxes so that you can watch them combine before we open each one in chapters 38 to 41.

Let $\hmain$ denote the shared main amount per dimension, $\Rem$ the total prime-counting remainder summed over the $a$-places (defined precisely in chapter 39), $n_E$ the number of complex places of the CM field $E$, $a = xb$ the long derivative order, and $b$ the largest scale (with $\log b$ near $x^\varepsilon$).

::::: card {#t-rh2-short kind="theorem" title="Short forms: divisibility builds an upper bound with the remainder inside" source="grh-lean"}
:::: statement
For admissible data $D$ with $m$ lifts and long order $a = xb$, there exists a family of $n_F$ linearly independent normalized lifted forms $y_1, \dots, y_{n_F}$ in the target space, which has dimension $D_T$, such that their squared norms at every conjugate satisfy the archimedean bound and their denominator index is controlled, giving a covolume upper bound of the form
$$
\frac{\covol_{\mathrm{short}} + 2\idx_{\mathrm{short}}}{D_T} \;\le\; \hmain - \frac{n_F}{D_T}\,m\,\Rem + \text{error}_{\mathrm{size}} + \text{error}_{\mathrm{idx}}.
$$ {#eq-rh2-short}
In the readable edition, the size error per dimension is at most $n_E a (\log b)^4$ and the doubled-index error per dimension is at most $20\log(1 + 2b^2)\,n_E a (\log b)^3$.
::::
:::: plain
We can construct lifted forms whose sizes stay small while their derivatives collect the divisibility of $m$ lifts. When we normalize them by dividing out the expected prime powers, any extra actual divisibility (positive remainder $\Rem$) shrinks their norms even further, pulling the ceiling of the covolume down by $(n_F/D_T)\,m\,\Rem$.
::::
:::: why
This theorem supplies the upper bound of the squeeze, and it is the only place where the true primes enter with an inequality sign pointing in the direction we want.
::::
:::: idea
Each lift contributes one copy of the prime divisibility of a long theta derivative. A seesaw identity turns a chain of $m$ lifts of a Poincaré series into a composite lift on definite spaces where both size and divisibility can be computed directly.
::::
:::: sketch {source="grh-lean" loc="src/New/Reduction/ShortAndEnough.lean"}
The full proof lives in chapters 39 and 40. The composite lift satisfies the Frobenius congruence at non-split primes (chapter 39), collects one copy of the divisibility per lift via the seesaw identity (chapter 40), and has its archimedean size bounded by the Fock-space norm of a long derivative.
::::
:::: lean {decl="D.span_short_integralRamified_eq_top, D.indexLe_normalizedPoincare" file="src/New/Reduction/ShortAndEnough.lean"}
These two declarations establish the short family's spanning condition and the index bound of the normalized Poincaré series (compact edition: `Data.short_forms`).
::::
:::: used
Combined with [[t-rh2-enough]] and [[t-rh2-long]] in [[t-rh2-main]] below, and proved in chapters 39 and 40.
::::
:::::

In the toy lemma, the number of vectors equalled the dimension of the space. Here the family has $n_F$ members and the target space has dimension $D_T$, and the two numbers can differ. If the short forms filled only a tiny corner of the target space, we could not form a full-rank determinant from them. That is the job of the second theorem.

::::: card {#t-rh2-enough kind="theorem" title="Enough forms: the short family fills at least half the target space" source="grh-lean"}
:::: statement
The number $n_F$ of linearly independent short forms in the chosen family satisfies
$$
n_F \;\ge\; \frac{D_T}{2}.
$$ {#eq-rh2-enough}
In fact, the spanning argument fills at least a fraction $1 - 4/b^2$ of the target space, which is far more than $1/2$.
::::
:::: plain
Because each short form carries a factor of $-m\,\Rem$ in the upper bound, we need at least half of the basis vectors of the target space to come from this short family. This theorem proves that the short forms actually fill almost the entire space, leaving only a tiny corner to be padded out by auxiliary forms.
::::
:::: why
Without a lower bound on $n_F / D_T$, the factor $(n_F / D_T)\,m\,\Rem$ could shrink toward zero and erase the prime-counting bound.
::::
:::: idea
Compute a Petersson-type second moment of translates of Poincaré series. A greedy choice of translates covers almost all orthogonal directions in the target space, just as a handful of random caps cover most of a sphere.
::::
:::: sketch {source="grh-lean" loc="src/New/Reduction/ShortAndEnough.lean"}
Proved in chapter 40 using the second-moment and Bessel-function estimates in `src/New/Spanning/`.
::::
:::: lean {decl="D.enough_forms" file="src/New/Reduction/ShortAndEnough.lean"}
States that the short forms span a subspace covering at least the required fraction of the target space (compact edition: `Data.enough_forms`).
::::
:::: used
Supplies the coefficient $n_F / D_T \ge 1/2$ in [[t-rh2-main]].
::::
:::::

The third theorem supplies the floor. Even after dividing out the prime powers, any full basis of integral lifted forms has a determinant bounded below by the product formula across all places.

::::: card {#t-rh2-long kind="theorem" title="Integral forms are long: the product formula fixes the floor" source="grh-lean"}
:::: statement
When the short family is completed to a basis of the target space by auxiliary forms, the covolume and index satisfy the lower bound
$$
\frac{\covol + 2\idx}{D_T} \;\ge\; \hmain - \text{error}_{\mathrm{covol}},
$$ {#eq-rh2-long}
where the covolume error per dimension is at most $3\,n_E a (\log b)^4$ in the readable edition.
::::
:::: plain
Every nonzero algebraic number has the property that the product of its sizes over all primes and all complex embeddings equals $1$. Applying this to the determinant of the $m$-lift chain (twisted appropriately at each prime to keep local determinants unit-sized) forces the average log-volume per dimension to sit at least at $\hmain$, minus a small error.
::::
:::: why
This is the floor plate of the squeeze. It carries the exact same main term $\hmain$ as [[t-rh2-short]], and it does not depend on $\Rem$.
::::
:::: idea
Factor the determinant of the whole chain into the product of determinants of individual lifts $W_j \to V_j$. For each prime $\ell$, pick a family of twists that keeps the $\ell$-adic denominators small via Ribet-type Selmer bounds, then apply the product formula.
::::
:::: sketch {source="grh-lean" loc="src/New/Determinant/Twist/LongForms.lean"}
Proved in chapter 41 using the twisted lattice inequality, lift-volume splitting, and Selmer denominator bounds in `src/New/OneLift/` and `src/New/Congruences/`.
::::
:::: lean {decl="D.integral_forms_long" file="src/New/Determinant/Twist/LongForms.lean"}
Asserts the covolume lower bound for any completed basis of integral target forms (compact edition: `Data.integral_forms_long`).
::::
:::: used
Supplies the left-hand side of [[t-rh2-main]] below.
::::
:::::

## The main inequality {#sqz-inequality}

Put [[t-rh2-short]], [[t-rh2-enough]], and [[t-rh2-long]] side by side, and the entire squeeze closes in four lines.

::::: card {#t-rh2-main kind="theorem" title="The squeeze forces $m\,\Rem \le n_E\,a\,(\log b)^5$" source="grh-lean"}
:::: statement
For admissible data $D$ with sufficiently large scale $b$, Theorems [[t-rh2-short]], [[t-rh2-enough]], and [[t-rh2-long]] imply
$$
m\,\Rem \;\le\; n_E\,a\,(\log b)^5.
$$ {#eq-rh2-main}
::::
:::: plain
The floor and the ceiling sandwich the exact same normalized covolume between $\hmain - \text{errors}$ and $\hmain - (n_F/D_T)\,m\,\Rem + \text{errors}$. Subtracting $\hmain$ from both sides cancels the giant main term completely, leaving $m\,\Rem$ trapped below a modest logarithmic power.
::::
:::: why
Divide [[eq-rh2-main]] by $n_E a$: the left side is $m$ times the average excess prime sum per place, and the right side is $(\log b)^5$. Since $m \ge \sqrt x$ and $\log b \le 2x^\varepsilon$, dividing by $m$ gives a bound of order $x^{-1/2 + 5\varepsilon}$, which is the target of [[lew-scales]]!
::::
:::: idea
Match the two sides of one covolume, cancel $\hmain$, replace $n_F/D_T$ by $1/2$, and sum the three explicit error terms.
::::
:::: proof
Combining [[eq-rh2-long]] on the left with [[eq-rh2-short]] on the right yields the sandwich
$$
\hmain - 3\,n_E a (\log b)^4
\;\le\; \frac{\covol + 2\idx}{D_T}
\;\le\; \hmain - \frac{n_F}{D_T}\,m\,\Rem + n_E a (\log b)^4 + 20\log(1 + 2b^2)\,n_E a (\log b)^3.
$$ {#eq-rh2-sandwich}
Subtract $\hmain$ from both ends and rearrange to isolate $(n_F/D_T)\,m\,\Rem$:
$$
\frac{n_F}{D_T}\,m\,\Rem \;\le\; \bigl(4\log b + 20\log(1 + 2b^2)\bigr)\,n_E a (\log b)^3.
$$
By [[t-rh2-enough]], $n_F / D_T \ge 1/2$, so multiplying both sides by $2$ gives (whenever $\Rem \ge 0$; if $\Rem < 0$, [[eq-rh2-main]] holds because its right side is positive)
$$
m\,\Rem \;\le\; \bigl(8\log b + 40\log(1 + 2b^2)\bigr)\,n_E a (\log b)^3.
$$
For large $b$, $\log(1 + 2b^2) = 2\log b + O(1)$, so $8\log b + 40\log(1 + 2b^2) = 88\log b + O(1)$. The constant $88$ is less than $\log b$ once $\log b > 89$ (and the data satisfy $\log b \ge 10^{12}\log x$, because $x^{10^6} \le x_1$ and $x_1^{10^6} \le b$), so the whole bracket is at most $(\log b)^2$. Multiplying by $n_E a (\log b)^3$ produces
$$
m\,\Rem \;\le\; n_E\,a\,(\log b)^5.
$$
::::
:::: lean {decl="star_inequality" file="src/New/Reduction/MainInequality.lean"}
Combines the upper bound, spanning, and lower bound into the single inequality controlling $m\,\Rem$. Its header comment lists every input, every cancellation, and every error term.
::::
:::: used
Drives the final cancellation and return to $R_{q_0}(x)$ in chapter 42.
::::
:::::

Look closely at the factor of $1/m$ that just appeared. The main terms of the size, the period, and the expected divisibility all sit at height $m \cdot n_E a \log b$ (multiplied by constants of order $1$). The three error terms sit at height $n_E a (\log b)^4$ (up to a harmless extra $\log b$). When we divide by $m \cdot n_E a$, every main term vanishes and the error drops from $(\log b)^5$ to $(\log b)^5 / m$. Because $m \approx \sqrt x$ while $\log b \approx x^\varepsilon$, the ratio behaves like $x^{-1/2 + 5\varepsilon}$. That is where the $1/2$ in the Riemann Hypothesis comes from.

:::: figure {#f-rh2-squeeze-press viz="rh2-squeeze-press" height="520"}
The main terms hold both plates at the same height, so all that $m$ copies of the remainder can fill is the narrow gap of errors.

```vizspec
Purpose: the signature model figure of the entire explainer, turning inequality eq-rh2-sandwich into a physical press.
Scene: 3D press seen at azimuth 35 deg, elevation 25 deg. A fixed gold floor plate sits at h_main - error and a blue ceiling plate sits at h_main + error, closing on a glowing teal slab representing (V + 2I)/D_T. Red blocks hang beneath the ceiling, one per lift (m blocks total), each of height Rem (scaled by n_F/D_T = 1/2). Note: toy scale, labeled as a model in the caption.
Controls: drag the ceiling handle to adjust Rem; slider m from 1 to 64.
Motion: adding a lift inserts one more red block beneath the ceiling. If the stacked red blocks would push the ceiling through the gold floor, the press jams, flashes red, and clamps Rem back to the maximum allowed value error/m.
Reader takeaway: when the floor and ceiling share the same main height, stacking m copies of Rem squeezes Rem down like 1/m.
```
::::

## Seven boxes {#sqz-map}

Zhou, Terzopoulos, and Wu [@zhou-2026] compressed the 29,836 declarations of the compact edition of `grh-lean` down to a root roadmap of seven conceptual boxes. Every box corresponds directly to a chapter of this page, so you can keep the entire architecture in view while reading chapters 38 to 42:

| Box | Name in `zhou-2026` | Role in the squeeze | Where it lives here |
| ---: | --- | --- | --- |
| 1 | Short forms | Upper bound on covolume, bringing in $-m\,\Rem$ | Chapters 39 and 40 |
| 2 | Enough forms | Short family covers at least $D_T/2$ directions | Chapter 40 |
| 3 | Integral forms are long | Lower bound on covolume via the product formula | Chapter 41 |
| 4 | The comparison | Cancel $\hmain$ between boxes 1 and 3 | Chapters 37 and 42 |
| 5 | The number of layers | Why $m$ can grow to about $2\sqrt x$ | Chapters 40 and 42 |
| 6 | Back to the count at $x$ | Two-scale identity and window lemma | Chapter 42 |
| 7 | The one-sided criterion | Zero density picks $\mathsf d$; Landau finishes | Chapters 33 and 35 |

Boxes 7 and 4 are already in your hands. Chapters 38 to 41 open boxes 1, 2, 3, and 5, and chapter 42 finishes box 6 and closes the proof of all five theorems.

::: recap
- The toy bound $c^{2n} \le \det G \le \prod \lvert v_i \rvert^2$ ([[l-rh2-hadamard-toy]]) models the entire proof: integrality sets the floor, and Hadamard's inequality sets the ceiling.
- Three theorems supply the real squeeze: Short forms ([[t-rh2-short]]), Enough forms ([[t-rh2-enough]]), and Integral forms are long ([[t-rh2-long]]).
- Subtracting the shared main term $\hmain$ gives `star_inequality` ([[t-rh2-main]]): $m\,\Rem \le n_E\,a\,(\log b)^5$.
- The seven-box roadmap of Zhou, Terzopoulos, and Wu maps every remaining step onto chapters 38 to 42.
:::
