---
id: prime-derivatives
title: "Derivatives that count primes: divisibility without floors"
part: 3
summary: After this chapter you can state the Frobenius congruence for theta functions at non-split primes, derive the ramp divisibility formula without floor teeth, verify it on the classical lemniscate sine table, and match the Cauchy derivative size $\log a! + a\log(\mathsf M/\Omega)$ against the inert prime sum.
needs: [two-sizes, theta-spaces]
---

::: plain
Over finite fields, Stepanov's proof got high divisibility for free because raising a function to the power $q$ matches the Frobenius map. Over the integers there is no exact power law, only a congruence modulo each prime that does not split in $K$. That congruence makes the high derivatives of a theta series automatically divisible by inert and ramified primes, with ramps instead of floor teeth, at a rate that matches $\log a!$ down to its leading constant.
:::

In [[two-sizes]] we listed three things that $\binom{2n}{n}$ lacks: a ramp count in place of floors, a way to account for the primes that are not seen, and a size that matches the prime sum in every main term. One derivative of a CM theta function repairs all three defects at once. It still gives only one factor of divisibility (saving once, not $m$ times), which chapter 40 fixes by stacking $m$ lifts in a chain.

## A Frobenius for theta functions {#pdr-frobenius}

In [[stepanov-blueprint]], every function $h$ over $\FF_q$ obeyed $h(\Frob P) = h(P)^q$. Now move to the CM field $E = K(\zeta_{q_1})$, where $K = \QQ(\sqrt{-\mathsf d})$. Primes $p$ of $\QQ$ fall into three types in $K$: *split* ($\chi_K(p) = +1$, factoring into two distinct primes), *inert* ($\chi_K(p) = -1$, remaining prime with residue field $\FF_{p^2}$), and *ramified* ($\chi_K(p) = 0$, here $p = \mathsf d$, where the ideal $(\mathsf d)$ is the square of $(\pi_{\mathsf d})$ with $\pi_{\mathsf d} = \sqrt{-\mathsf d}$).

The primes that we want in [[d-rh2-remainder]] carry the weight $1 - \chi_K(p)$, which is $0$ at split primes, $2$ at inert primes, and $1$ at $p = \mathsf d$. So exactly the *non-split* primes count. At every such prime, the formal group of an elliptic curve with complex multiplication by $K$ has an endomorphism $\pi_p$ that reduces to Frobenius. In a suitable coordinate $z$ it satisfies $\pi_p(z) \equiv z^{q_p} \pmod{\pi_p}$, where $q_p = p^2$ for inert $p$ (so $\pi_p = p$) and $q_{\mathsf d} = \mathsf d$ for ramified $p = \mathsf d$ (so $\pi_{\mathsf d} = \sqrt{-\mathsf d}$).

::::: card {#t-rh2-frobenius-congruence kind="theorem" title="At a non-split prime, rescaling a theta series raises it to a power modulo $\pi_p$" source="grh-lean"}
:::: statement
Let $p$ be a prime that does not split in $K$, with uniformizer $\pi_p$ and residue cardinality $q_p$ ($q_p = p^2$ if $p$ is inert, $q_p = \mathsf d$ if $p = \mathsf d$). After a suitable rescaling of the formal coordinate $z$ and normalization of the integral theta series $\theta(z)$ attached to the CM lattice, there is a power series $h(z)$ with integral coefficients such that
$$
\theta(\pi_p z) \;=\; \theta(z)^{q_p}\bigl(1 + \pi_p\,h(z)\bigr), \qquad\text{and so}\qquad \theta(\pi_p z) \;\equiv\; \theta(z)^{q_p} \pmod{\pi_p}
$$ {#eq-rh2-theta-frob}
in the ring of formal power series over the local integers at $\pi_p$.
::::
:::: plain
Over a finite field, multiplying the argument by Frobenius raises a function to the power $q$ identically. Over the integers, at every prime that stays inert or ramifies in $K$, multiplying the theta coordinate by $\pi_p$ raises the theta series to the power $q_p$ modulo $\pi_p$.
::::
:::: why
This is what replaces [[t-rh2-frobenius-free]] over the integers. Used again and again, the congruence forces high derivatives to be divisible by high powers of $\pi_p$.
::::
:::: idea
Consider the formal group law of the CM elliptic curve (a supersingular formal group at inert primes $p$, because $p$ does not split in $K$). Over $\FF_{q_p}$, the multiplication-by-$\pi_p$ map equals the $q_p$-power Frobenius map. Because the theta function is the coordinate / canonical lift section evaluated along this formal group (times an exponential factor that vanishes identically mod $\pi_p$ after rescaling), pulling back along multiplication by $\pi_p$ turns $\theta$ into $\theta^{q_p}$ modulo $\pi_p$.
::::
:::: sketch {source="grh-lean" loc="src/New/Derivatives/FormalGroup/FrobeniusCongruence.lean"}
The formal proof establishes `exists_rescale_theta_eq_pow_mul_one_add_smul`, expressing $\theta(\pi_p z) = \theta(z)^{q_p}(1 + \pi_p \cdot (\text{integral series}))$ in the integral formal-group coordinate. Here $\theta$ is the integral vacuum series normalized at the finite places in `src/New/Derivatives/Vacuum/`.
::::
:::: lean {decl="exists_rescale_theta_eq_pow_mul_one_add_smul" file="src/New/Derivatives/FormalGroup/FrobeniusCongruence.lean"}
Proves the multiplicative Frobenius congruence at every non-split prime $p$ (with $p \ge 13$ guaranteed by the choice of $q_0$ divisible by $18480$, since all primes dividing $q_0$ split in $K$).
::::
:::: used
Supplies the prime-power divisibility formula [[t-rh2-divisibility]] right below.
::::
:::::

Because each of the primes $2, 3, 5, 7, 11$ divides $q_0$ (as $18480 = 16 \cdot 3 \cdot 5 \cdot 7 \cdot 11$) and $\mathsf d \equiv q_0/2 - 1 \pmod{q_0}$, every prime $p \le 11$ splits in $K$ (`Parameters.thirteen_le_of_chiK_ne_one`). So every non-split prime in `grh-lean` satisfies $p \ge 13$, and the special behavior of very small primes never has to be discussed.

It remains to see how primes act on the $n_E$ infinite places $\tau$ of $E = K(\zeta_{q_1})$. Each prime $p \nmid q_1$ acts as a Frobenius automorphism on the roots of unity $\zeta_{q_1}$ by sending $\zeta_{q_1} \mapsto \zeta_{q_1}^p$, which shifts the embedding $\tau$ to $p\tau$ (or $-p\tau$ when complex conjugation swaps the two halves of the CM type, because $p$ is inert in $K$). That is why the place index inside $\sfin(y, \tau)$ in [[notation]] reads $\kappa_{-\nu\tau}$: multiplying by a prime power $\nu = p^h$ permutes the places, which are labelled by the group $(\ZZ/q_1\ZZ)^\times$.

:::: figure {#f-rh2-frobenius-cells viz="rh2-frobenius-cells" height="460"}
A prime acts by moving the places, so its residue class decides which weight it is compared with.

```vizspec
Purpose: visualize how a prime p permutes the infinite places (modeled as the ring (Z/24Z)^*) and shifts weights across cells.
Scene: circular ring of 8 cells representing the units modulo 24 ({1, 5, 7, 11, 13, 17, 19, 23}). Gold dots sit at primes below 100 in their residue cell. Selecting a prime p draws curved teal arrows from each cell tau to p*tau mod 24. A vertical blue bar stands on each cell representing its weight kappa_tau.
Controls: tap any prime p below 100 (or step buttons); slider to raise the weight of one highlighted cell.
Motion: the ring rotates by multiplication by p and the weight columns glide smoothly to their destination cells, highlighting the comparison between old and new weights.
Reader takeaway: Frobenius permutes the places by multiplication by p, so divisibility at place tau depends on the weights at places -p^h tau.
```
::::

## Ramps in place of floors {#pdr-ramp}

How does the congruence make derivatives divisible? We follow one inert prime $p$, so that $\pi_p = p$ and $q_p = p^2$, and one variable without weights. Write $v$ for the $p$-adic valuation with $v(p) = 1$, and choose an element $\varpi$ of an extension field with
$$
v(\varpi) = \frac{v(\pi_p)}{q_p - 1} = \frac1{p^2 - 1}.
$$
The congruence [[eq-rh2-theta-frob]], iterated, controls how fast denominators can grow in the expansion of $\theta$. The outcome is that $\theta(\varpi z)$ has integral coefficients up to a bounded factor (`src/New/Derivatives/FormalGroup/Exponent.lean`). The coefficient of $z^y$ in $\theta$ is $\theta^{(y)}(0)/y!$, so its valuation is at least $-y/(p^2 - 1)$, up to a constant. Now multiply by $y!$. By Legendre's formula $v(y!)$ is $y/(p - 1)$ up to a term of size $\log y$. Together,
$$
v\bigl(\theta^{(y)}(0)\bigr) \;\ge\; \frac y{p-1} - \frac y{p^2-1} - O(\log y) \;=\; \frac{p\,y}{p^2-1} - O(\log y).
$$
The factorial alone would give the slope $\tfrac1{p-1} = \tfrac1p + \tfrac1{p^2} + \tfrac1{p^3} + \cdots$. The denominators take away the even powers, and $\tfrac1p + \tfrac1{p^3} + \tfrac1{p^5} + \cdots = \tfrac p{p^2-1}$ remains. These are the powers with $1 - \chi_K(p^h) \ne 0$.

The bound is linear in the order $y$, and the ramps have the same slopes. The weights at the other places enter through a comparison. The prime power $\nu = p^h$ offers $y/\nu$ at the place $\tau$, the weight $\kappa_{-\nu\tau}$ at the place to which $\nu$ moves $\tau$ is subtracted, and a negative difference counts as zero. The gain is
$$
\left(\frac{y}{\nu} - \kappa_{-\nu\tau}\right)_+.
$$
This describes the shape of the argument and does not prove it. The count with weights is in `src/New/Derivatives/Divisibility/Count.lean`.

::::: card {#t-rh2-divisibility kind="theorem" title="A long theta derivative is divisible by non-split primes to total ramp depth $\sfin(y, \tau)$" source="grh-lean"}
:::: statement
Let $y \le a$ be a derivative order at an infinite place $\tau$ of $E$, where the other places carry weights $\kappa_{\tau'}$. After stripping the expected exponential factor from the normalized integral theta derivative (`schurJet`), the total prime-power divisibility across all non-split primes $p \le a$ is at least
$$
\sfin(y, \tau) \;=\; \sum_{\nu \le a} \Lambda(\nu)\bigl(1 - \chi_K(\nu)\bigr)\!\left(\frac{y}{\nu} - \kappa_{-\nu\tau}\right)_+,
$$ {#eq-rh2-sfin}
where the sum runs over prime powers $\nu = p^h \le a$ and $(u)_+ = \max(u, 0)$.
::::
:::: plain
Instead of jumping like Legendre's floor $\lfloor y/\nu \rfloor$, the prime-power valuation of a long theta derivative climbs in ramps $(y/\nu - \kappa_{-\nu\tau})_+$. The factor $1 - \chi_K(\nu)$ keeps only the non-split primes (with weight $2$ for inert primes and $1$ for $\mathsf d$), matching the exact prime sum inside $R_{q_0}(x)$.
::::
:::: why
Recall the ramp identity from [[ots-defects]]. When $\kappa_{-\nu\tau} = w$ is constant, $(a/\nu - w)_+ = w\,(x/\nu - 1)_+$ with $x = a/w$. Setting $w = b$ on the $b$-places and $w = a/x_1$ elsewhere produces the ramps inside $R_{q_0}(x)$ and $R_{q_0}(x_1)$ of [[d-rh2-remainder]].
::::
:::: idea
Iterate the Frobenius congruence [[eq-rh2-theta-frob]] across powers of $\pi_p$. Each time the residual series passes through one more power of Frobenius, the local valuation adds another ramp term, weighted by $\Lambda(\nu)(1 - \chi_K(\nu))$.
::::
:::: sketch {source="grh-lean" loc="src/New/Derivatives/Divisibility/Count.lean"}
The local valuation bound combines `exists_rescale_theta_eq_pow_mul_one_add_smul` with the divided-power bookkeeping in `src/New/Derivatives/Divisibility/Count.lean` and the place-weight shifts at $-\nu\tau$. The *$b$-places* have weight $b$, which gives the cut-off $a/b = x$, and all other places have weight $a/x_1$, which gives the cut-off $x_1$. The derivative of long order $a = xb$ is taken at the *$a$-places*.
::::
:::: used
Used in chapter 40 to accumulate $m$ copies of $\sfin$ across the chain of lifts, and in chapter 42 where $\sfin$ splits into the expected main term plus the prime remainder $\Rem$.
::::
:::::

For an inert prime $p$ the even powers drop out of [[eq-rh2-sfin]], because $\chi_K(p^{2k}) = 1$. For the odd powers $\chi_K = -1$, and the factor is $1 - \chi_K = 2$. A small example shows the count. Take order 81, the prime $p = 3$, and the constant weight 2.

| $\nu$ | $(81/\nu - 2)_+$ | $1 - \chi_K(\nu)$ |
| ---: | ---: | ---: |
| 3 | 25 | 2 |
| 9 | 7 | 0 |
| 27 | 1 | 2 |
| 81 | 0 | 0 |

All four ramps add up to 33. The odd powers, which an inert prime keeps, add up to 26, and the contribution to $\sfin$ is $26 \cdot 2\log 3$. (The prime 3 is only an illustration. In the proof it splits.)

## Seeing it in a table {#pdr-lemniscate}

The divisibility is already visible in a classical function. Take the classical lemniscate sine $\operatorname{sl}(z)$, defined by the differential equation $(\operatorname{sl}'(z))^2 = 1 - \operatorname{sl}(z)^4$ with $\operatorname{sl}(0) = 0$ and $\operatorname{sl}'(0) = 1$ (it is the elliptic function parametrizing the figure-eight lemniscate, with complex multiplication by $\ZZ[i]$, so $K = \QQ(i)$ and $\chi_K(p) = (-1)^{(p-1)/2}$ for odd $p$).

Expand $\operatorname{sl}(z)$ as an exponential power series $\operatorname{sl}(z) = \sum_{n \ge 1} A_n z^n / n!$, where $A_n$ vanishes unless $n \equiv 1 \pmod 4$. Differentiating the defining equation gives $\operatorname{sl}'' = -2\operatorname{sl}^3$, which computes exact integers $A_n$ (the Hurwitz-type coefficients):
$$
A_1 = 1, \quad A_5 = -12, \quad A_9 = 3024, \quad A_{13} = -4{,}390{,}848, \quad A_{17} = 21{,}224{,}560{,}896 = 2^8 \cdot 3^6 \cdot 7^2 \cdot 11 \cdot 211.
$$
In $\QQ(i)$, the primes $p \equiv 3 \pmod 4$ (like $3, 7, 11$) are *inert*, while the primes $p \equiv 1 \pmod 4$ (like $5, 13$) are *split*. Because the formal group of the lemniscate curve satisfies a Frobenius congruence at every inert prime, the exponent $v_p(A_n)$ should grow linearly with slope $p/(p^2 - 1)$, which is the sum $\tfrac1p + \tfrac1{p^3} + \tfrac1{p^5} + \cdots$ over the odd powers of $p$. Here are the exact exponents $v_p(A_n)$ beside the prediction $np/(p^2 - 1)$.

| $n$ | $v_3(A_n)$ | $3n/8$ | $v_7(A_n)$ | $7n/48$ | $v_{11}(A_n)$ | $11n/120$ | $v_5(A_n)$ | $v_{13}(A_n)$ |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 17 | 6 | 6.4 | 2 | 2.5 | 1 | 1.6 | 0 | 0 |
| 49 | 19 | 18.4 | 7 | 7.1 | 4 | 4.5 | 0 | 0 |
| 101 | 37 | 37.9 | 14 | 14.7 | 9 | 9.3 | 0 | 0 |
| 201 | 75 | 75.4 | 29 | 29.3 | 18 | 18.4 | 0 | 0 |

In every row the inert primes stay within $1$ of the line $np/(p^2-1)$, while the split primes $5$ and $13$ do not divide $A_n$ at all. (The proof of `grh-lean` uses the same phenomenon for $K = \QQ(\sqrt{-\mathsf d})$ instead of $\QQ(i)$.)

::::: card {#t-rh2-slope kind="theorem" title="The non-split divisibility slope $p/(p^2-1)$ is attained" source="grh-lean"}
:::: statement
For an inert prime $p$ in $K$, the sum of the geometric odd-power series of ramp slopes is
$$
\sum_{k=0}^{\infty} \frac{1}{p^{2k+1}} \;=\; \frac{1}{p}\cdot \frac{1}{1 - p^{-2}} \;=\; \frac{p}{p^2 - 1}.
$$ {#eq-rh2-slope}
The formalization proves that this exact divisibility slope is sharp (attained), not merely a loose lower bound.
::::
:::: plain
You cannot squeeze more divisibility out of the Frobenius congruence at an inert prime than the slope $p/(p^2 - 1)$, and the formalization verifies that this slope is reached.
::::
:::: why
Sharpness guarantees that the expected value of $\sfin(a, \tau)$ can match the main term of the archimedean size $\sinf(a)$ with nothing lost.
::::
:::: idea
Compare the odd powers $p^{-1} + p^{-3} + p^{-5} + \dots = p/(p^2-1)$ directly against the empirical exponents of $A_{201}$ in the lemniscate table above: $75$ vs $75.4$, $29$ vs $29.3$, $18$ vs $18.4$.
::::
:::: sketch {source="grh-lean" loc="src/New/Derivatives/Sharpness/BoundAttained.lean"}
The sharpness result lives in `src/New/Derivatives/Sharpness/BoundAttained.lean` (see `source-digest.md`, section 1).
::::
:::: used
Confirms that the main term of [[t-rh2-divisibility]] matches the exact leading rate of [[t-rh2-size]] below, leaving only the prime error $\Rem$ after cancellation in chapter 42.
::::
:::::

:::: figure {#f-rh2-lemniscate-ladder viz="rh2-lemniscate-ladder" height="460"}
High derivatives of the lemniscate sine are divisible by inert primes at a steady rate, while the split primes 5 and 13 stay on the ground.

```vizspec
Purpose: make the Frobenius divisibility theorem visually undeniable on the classical lemniscate sine sl(z).
Scene: left side shows the figure-eight lemniscate curve with a glowing dot tracing it as n advances. Right side shows integer exponent ladders v_p(A_n) for the inert primes 3 (gold), 7 (teal), and 11 (blue) rising beside dashed lines of slope p/(p^2 - 1), while split primes 5 and 13 sit flat at 0 in muted red.
Controls: drag n through 1, 5, 9, ..., 201 (step 4); tap a prime badge to highlight its ladder and predicted slope.
Motion: rungs light up one by one as n advances, with exact markers checked at n = 17, 49, 101, 201.
Data: precomputed exact integer valuations (for n = 17, 49, 101, 201: p=3 -> 6,19,37,75; p=7 -> 2,7,14,29; p=11 -> 1,4,9,18; p=5,13 -> 0). Compute the intermediate n = 1..201 in a small exact table or fig.job BigInt recurrence sl'' = -2 sl^3!
Reader takeaway: inert primes divide A_n at rate n p/(p^2-1) while split primes do not divide it at all.
```
::::

## The size of a long derivative {#pdr-size}

Now to the other side of the ledger. How *large* is the $j$-th derivative of the algebraic theta series (after multiplying by $\mathsf M^j$ to clear level denominators at $\mathsf M = p_0 p_1$ and dividing by $\Omega^j$ to make it algebraic)?

In Fock space (the Bargmann space of holomorphic functions with Gaussian weight $e^{-\lvert z \rvert^2}$), the squared norm of the monomial $z^j$ is proportional to $\int_{\CC} \lvert z \rvert^{2j} e^{-\lvert z \rvert^2} \dd A(z) = \pi\,j!$. Equivalently, by Cauchy's integral formula on a circle of radius $\Omega/\mathsf M$, dividing a bounded function by $(\Omega/\mathsf M)^j$ and multiplying by $j!$ gives a derivative bound of $j!\,(\mathsf M/\Omega)^j$. (Reading $\sinf(j)$ as the logarithm of Cauchy's estimate is our framing, recorded in `notes/framing.md`.)

::::: card {#t-rh2-size kind="theorem" title="The archimedean size of a derivative of order $j$ is at most $\log j! + j\log(\mathsf M/\Omega)$" source="grh-lean"}
:::: statement
At every complex embedding, the logarithmic size (`D.jetSize`) of the normalized $j$-th theta derivative is bounded above by
$$
\sinf(j) \;=\; \log j! + j \log\!\left(\frac{\mathsf M}{\Omega}\right),
$$ {#eq-rh2-sinf}
where $\mathsf M = p_0 p_1$ is the product of the two auxiliary level primes (between $b^{20}$ and $b^{22}$) and $\Omega = e^{\gamma_E - \Re(L'/L)(1,\chi_K)} \cdot 2\pi / \mathrm{rd}_E$ is the Chowla-Selberg period from [[eq-rh2-omega]].
::::
:::: plain
Differentiating $j$ times multiplies a function by roughly $j!$, and converting from analytic coordinates to integral algebraic coordinates multiplies by $\mathsf M/\Omega$ per derivative. Taking logarithms gives $\log j! + j\log(\mathsf M/\Omega)$.
::::
:::: why
The constant matters. Take $j = a$. By Stirling's formula, $\log a! = a\log a - a + O(\log a)$. Subtracting $a\log \Omega$ gives
$$
a\bigl(\log a - 1 - \gamma_E + \Re(L'/L)(1, \chi_K) + \log\mathrm{rd}_E - \log 2\pi\bigr)
$$
up to $O(\log a)$. The part $-1 - \gamma_E + \Re(L'/L)(1, \chi_K)$ is the constant $c_1$ of [[notation]].
::::
:::: idea
The monomial $z^a$ in Fock space concentrates on a ring of radius $\sqrt a$, giving squared norm $\pi a!$. Rescaling the variable by $\mathsf M/\Omega$ gives the extra factor $(\mathsf M/\Omega)^a$.
::::
:::: sketch {source="grh-lean" loc="src/New/UpperBound/Size/ShortColumns.lean"}
`D.jetSize` records this logarithmic upper bound across all complex conjugates $\sigma$, combined with the Fock-space estimates in `src/New/Derivatives/Vacuum/` and the Chowla-Selberg period bound of [[t-rh2-algebraic]].
::::
:::: used
Paired directly against [[t-rh2-divisibility]] inside chapter 42, where the main terms $a\log a$ and $c_1 a$ cancel.
::::
:::::

Compare $\sinf(a)$ with the prime sum on the other side. By Mertens's theorem for primes in arithmetic progressions,
$$
\sum_{\substack{p \le a \\ p\text{ inert}}} 2\,\frac{a}{p}\log p \;=\; a\log a + O(a),
$$ {#eq-rh2-inert-sum}
so the first main terms agree. The ramp count is more precise. Take all weights equal to 1, fix $\mathsf d$, and let $a$ grow. The three sums $\sum_{\nu \le a}\Lambda(\nu)/\nu = \log a - \gamma_E + o(1)$, $\sum_{\nu \le a}\Lambda(\nu)\chi_K(\nu)/\nu = -(L'/L)(1, \chi_K) + o(1)$, and $\sum_{\nu \le a}\Lambda(\nu)(1 - \chi_K(\nu)) = a + o(a)$ give
$$
\sum_{\nu \le a}\Lambda(\nu)\bigl(1 - \chi_K(\nu)\bigr)\Bigl(\frac a\nu - 1\Bigr) \;=\; a\log a + c_1 a + o(a), \qquad c_1 = -1 - \gamma_E + \Re\frac{L'}L(1, \chi_K).
$$
This is the constant that we found in $\log a! - a\log\Omega$. The period of a CM elliptic curve and the average count of non-split primes contain the same number.

:::: figure {#f-rh2-fock-rings viz="rh2-fock-rings" height="440"}
The size of a long derivative and the primes that divide it grow at the same leading rate, $a\log a$.

```vizspec
Purpose: show Fock-space concentration of |z|^{2a} exp(-|z|^2) alongside the matching growth of log(a!) and the inert prime sum.
Scene: left side shows the 3D radial density ring |z|^{2a} exp(-|z|^2) in blue (normalized peak) with its cross-section slice below, expanding outward with sqrt(a). Right side shows two vertical bars growing side by side on a shared log-value scale: log(a!) in blue and sum_{p <= a, p=3 mod 4} 2(a/p) log p in gold (using K = Q(i) as the concrete model).
Controls: drag the ring outward (or use slider a from 1 to 200; log scale up to 10^4 for the bars).
Motion: as a increases, the ring expands like sqrt(a) and both bars climb almost in lockstep, illustrating the shared a log a leading rate.
Reader takeaway: archimedean derivative size and non-split prime divisibility grow at the same leading rate.
```
::::

::: recap
- At every non-split prime $p$ ($p \ge 13$ here), the normalized theta series obeys the Frobenius congruence $\theta(\pi_p z) \equiv \theta(z)^{q_p} \pmod{\pi_p}$ ([[t-rh2-frobenius-congruence]]).
- That congruence produces divisibility in ramps $\sfin(y, \tau) = \sum_{\nu \le a} \Lambda(\nu)(1-\chi_K(\nu))(y/\nu - \kappa_{-\nu\tau})_+$ ([[t-rh2-divisibility]]) with sharp slope $p/(p^2-1)$ at inert primes ([[t-rh2-slope]]), visibly mirrored in the lemniscate sine table.
- The Cauchy / Fock-space size bound is $\sinf(j) = \log j! + j\log(\mathsf M/\Omega)$ ([[t-rh2-size]]), whose constant matches the expected non-split prime sum.
- One derivative repairs all three defects of $\binom{2n}{n}$, but it saves only once. Next, chapter 40 stacks $m$ theta lifts to save $m$ times.
:::
