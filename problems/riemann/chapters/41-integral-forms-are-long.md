---
id: integral-long
title: "Integral forms are long: The floor"
part: 3
summary: Use the balance of a nonzero number across all primes to show that a large independent family of integral forms cannot be short, with the same main amount as in the upper bound.
needs: [lift-chain]
---

::: plain
A whole number that is not zero has size at least 1. This chapter uses that fact, in a grown-up form, to show that a large family of forms with nearly integral coefficients cannot be short. The minimum length it finds has the same main amount as the maximum length found for the lifted family, and that match is what makes the squeeze work.
:::

The argument of [[the-squeeze]] needs a ceiling and a floor. The ceiling is [[t-rh2-short]], which says that the lifted family is short and nearly integral. The floor is [[t-rh2-long]], which says that no family of that number of independent target forms can be shorter than a certain amount. We prove the floor here. The tool is the product formula, which we prove in full for the rational numbers. The lattice inequality, the splitting of the volume, and the final assembly are given as sketches that show every term. One input is only stated with its idea, a bound on denominators that comes from the arithmetic of Galois representations.

## Every nonzero number balances {#ilg-product}

We need a way to measure a number at a prime. For a nonzero rational number $\alpha$ and a prime $p$, let $v_p(\alpha)$ be the exponent of $p$ in $\alpha$, counted as negative when $p$ sits in the denominator. The *size of $\alpha$ at $p$* is
$$
\abs{\alpha}_p = p^{-v_p(\alpha)}.
$$ {#eq-rh2-padic-size}
A number that is very divisible by $p$ is small at $p$, and a number with $p$ in its denominator is large at $p$. The ordinary absolute value $\abs\alpha$ is called the size at the infinite place. A *place* is any one of these ways to measure, one for each prime and one for the ordinary size. In this chapter $\alpha$ is a nonzero number of a field.

::::: card {#t-rh2-product-formula kind="theorem" title="The sizes of a nonzero number at all places multiply to 1" source="bombieri-gubler2006" loc="ch. 1"}
:::: statement
Let $\alpha$ be a nonzero rational number. Then
$$
\log\abs\alpha + \sum_p\log\abs{\alpha}_p = 0,
$$ {#eq-rh2-product}
where all but finitely many terms of the sum are 0. In particular, if $\alpha$ is a nonzero integer, then $\log\abs\alpha \ge 0$.
::::
:::: plain
What a number gains in ordinary size it loses at the primes. A number that is small in the ordinary sense must have something in its denominator.
::::
:::: why
This is the only source of positivity in the proof. Every lower bound in this part comes from applying it to one well-chosen nonzero number, a determinant.
::::
:::: idea
Factor the numerator and the denominator into primes. Each prime appears once in the ordinary size and once, with the opposite sign, in its own size.
::::
:::: proof
By unique factorization $\alpha = \pm\prod_pp^{v_p(\alpha)}$, with only finitely many nonzero exponents. Hence $\log\abs\alpha = \sum_pv_p(\alpha)\log p$. By [[eq-rh2-padic-size]] we have $\log\abs{\alpha}_p = -v_p(\alpha)\log p$. The two sums cancel, which is [[eq-rh2-product]]. If $\alpha$ is an integer, then every $v_p(\alpha)$ is at least 0, so every $\log\abs{\alpha}_p$ is at most 0, and $\log\abs\alpha = -\sum_p\log\abs{\alpha}_p \ge 0$.
::::
:::: example
Take $\alpha = 20/9$. Its size at 2 is $2^{-2}$, at 5 it is $5^{-1}$, at 3 it is $3^2$, and at every other prime it is 1. The product over all places is $\tfrac{20}9\cdot\tfrac14\cdot\tfrac15\cdot9 = 1$.
::::
:::: lean {decl="HeightLe.nonneg_of_one" file="src/New/Reduction/Lattices/Heights.lean"}
This is the version that the proof uses, for numbers in a number field. The case of $\QQ$ is proved by the factorization above, and a general number is reduced to it by taking its norm.
::::
:::: used
It is the last step of [[t-rh2-lattice-inequality]]. The weaker statement for polynomials, that a nonzero polynomial has at most as many zeros as its degree, played the same part in [[t-rh2-stepanov-count]].
::::
:::::

:::: figure {#f-rh2-place-balance viz="rh2-place-balance" height="460"}
The sizes of a nonzero number at all places cancel, so a nonzero integer cannot be small, and that is the floor of the squeeze.

```vizspec
Purpose: Let the reader feel the product formula as a beam that always returns to level, and see that integrality removes the only way to be small.
Scene: A balance beam in perspective. One pan holds a blue weight for log|alpha|. The other pan holds gold weights, one for each prime power in alpha. Primes in the denominator are gold balloons that pull up on the same pan.
Controls: Drag the primes 2, 3, 5, 7, and 11 onto the numerator or the denominator of the fraction alpha, or off it. A toggle requires alpha to be an integer. A reset button.
Motion: After each change the beam swings and settles level. When the toggle is switched on, the balloons drop off, and the blue weight cannot go below zero.
Reader takeaway: A nonzero number can be small only by having denominators, so a nonzero integer has size at least 1.
Data: Exact arithmetic. log|alpha| and v_p(alpha) log p are computed from the chosen factorization.
```
::::

Two extensions are needed. The first is to number fields, where $\alpha$ has several ordinary sizes, one for each way to embed the field in the complex numbers. The second is more subtle, and it is what makes the argument of this chapter possible. We attach to a number a *height*, an upper bound for the total of its logarithmic sizes at all places. Heights add when numbers are multiplied, and a height may be negative for a quantity that is not one fixed number. For a fixed nonzero number the product formula says that every height is at least 0.

The freedom is in the words "one fixed number". Suppose we have a quantity $y$ that comes in several versions, and we measure the version $y_\ell$ at the prime $\ell$. The versions need not agree, and then nothing forces the total to be nonnegative. We may use a different version at each prime while we do the bookkeeping, as long as the product of everything at the end is a single nonzero number.

## A good twist for each prime {#ilg-twist}

We now set up the determinant. Start with $n$ independent target forms $y_1, \dots, y_n$ that are nearly integral, where $n$ is almost the full dimension $D_T$. Lift them through the whole chain of the previous chapter. If we lift with no twist, the inner products of the lifts form a Gram determinant, which we call $\mathrm{Gram}(1)$. It is a fixed number, and it is not zero because lifting is injective. So the product formula applies to it. Its ordinary size is controlled by the lengths of the lifted forms, which are what we want to bound from below. We therefore need to show that $\mathrm{Gram}(1)$ is very divisible.

A lift multiplies volume. Write $Z(1)$ for the factor by which the untwisted chain multiplies the volume of the space of target forms. Then $\mathrm{Gram}(1)$ is $Z(1)$ times the Gram determinant of the forms before the lift, and the divisibility we are after is that of $Z(1)$. It is hard to read off directly, because it comes from the values of L-functions at special points, and these can share factors with $\ell$ in ways that we cannot predict.

The way out is to compare with a twisted chain. A *twist* $\vartheta$ is a character of finite order that multiplies the terms of a lift by roots of unity. The $j$th lift uses $\vartheta^j$. Let $Z(\vartheta)$ be the volume factor of the twisted chain. The same special values appear with $\vartheta$ inserted, and there are many twists to choose from. For each prime $\ell$ we choose a twist that is *good at $\ell$*, which means roughly that nothing about it is accidentally divisible by $\ell$. In the ideal case, the volume factor at a good twist would be a unit at $\ell$, a number that $\ell$ does not divide after the predictable powers from factorials are removed.

The twist may depend on $\ell$. This is where the freedom of heights is used. At $\ell$ we measure the lattice through its good twist, and the untwisted determinant is recovered from the ratio $Z(1)/Z(\vartheta)$.

::::: card {#t-rh2-lattice-inequality kind="theorem" title="An integral family is at least as long as the volume ratio is divisible" source="grh-lean"}
:::: statement
Let $y_1, \dots, y_n$ be independent target forms whose lifts have covolume at most $c$ and index at most $\delta$. Complete them to a basis with $n'$ further forms. For each prime $\ell$ let $\vartheta_\ell$ be a twist, and suppose the following.

1. The squared lengths of the lifts of the further forms have logarithms at most $B_1$, and denominators that cost at most $B_2$ for each form.
2. The ratios $Z(1)/Z(\vartheta_\ell)$, measured at $\ell$ for every $\ell$, have height at most $B_3$.

Then
$$
c + 2\delta + n'(B_1 + B_2) + B_3 \ge 0.
$$ {#eq-rh2-lattice-inequality}
::::
:::: plain
The length of the family, its denominators, and the cost of the missing forms together pay for the divisibility of the volume. If the ratio is very divisible, then $B_3$ is very negative, and the family must be long.
::::
:::: why
It turns a statement about all integral families into a computation of one ratio of volumes, in which the forms $y_i$ no longer appear.
::::
:::: idea
The untwisted Gram determinant is the twisted one times the ratio of volumes. The twisted one is nearly integral, and the untwisted one is a fixed nonzero number.
::::
:::: sketch {source="grh-lean"}
*Step 1. One determinant, two factors.* For any twist $\vartheta$ let $\mathrm{Gram}(\vartheta)$ be the Gram determinant of the lifts of the whole basis. A linear map multiplies a Gram determinant by a factor that does not depend on the basis, so $\mathrm{Gram}(\vartheta) = Z(\vartheta)\cdot\mathrm{Gram}_0$, where $\mathrm{Gram}_0$ belongs to the basis before the lift. Dividing two such equations gives
$$
\mathrm{Gram}(1) = \mathrm{Gram}(\vartheta_\ell)\cdot\frac{Z(1)}{Z(\vartheta_\ell)}.
$$ {#eq-rh2-gram-ratio}

*Step 2. At a prime.* The lifts of the $y_i$ have index at most $\delta$. A Gram determinant is made of products of two vectors, so its denominators cost at most $2\delta$. The further forms add at most $n'B_2$.

*Step 3. At infinity.* The Gram determinant of a family is at most the product of the Gram determinants of two parts of it. The part from the $y_i$ contributes at most $c$, and the $n'$ further forms contribute at most $n'B_1$ by Hadamard's inequality.

*Step 4. Add up.* Heights add in products, so $\mathrm{Gram}(1)$ has height at most the left side of [[eq-rh2-lattice-inequality]]. It is a fixed number. It is not zero, because the forms are independent and lifting is injective. By [[t-rh2-product-formula]] its height is at least 0.
::::
:::: example
Here is a toy case of our own with $n = 1$. The space is $\QQ$, the form is a nonzero integer $y$, the untwisted lift is multiplication by an integer $D$, and every good twist has volume factor 1. Then $Z(1) = D^2$, and the ratio has height $-2\log D$, because $D^2$ is that divisible in total. The theorem gives $c \ge 2\log D$. Directly, the lifted form has squared length $D^2y^2 \ge D^2$, which is the same bound.
::::
:::: lean {decl="TwistedLattice.covolume_add_index_nonneg" file="src/New/Reduction/Lattices/TwistedLattice.lean"}
The Lean theorem has the same four terms. It keeps track of conjugates and of the choice of an embedding at each prime, which we have left out.
::::
:::: used
[[t-rh2-long-proof]] applies it with $c = \covol$ and $\delta = \idx$.
::::
:::::

The number of further forms is tiny. The comparison starts with at least $(1 - 4/b^2)D_T$ independent forms, so $n' \le 4D_T/b^2$. The further forms are chosen with crude bounds, and each costs at most about $2x_1^2b^2 + b$. Since $b$ is far larger than $x_1$, the total is at most $D_Tb$, which is negligible beside the main amount.

## Splitting the volume lift by lift {#ilg-split}

It remains to bound the height of $Z(1)/Z(\vartheta_\ell)$. The chain has $m$ lifts, and a volume factor of a composition is a product of volume factors, once we know the volume of each intermediate space.

::::: card {#t-rh2-volume-split kind="theorem" title="Each lift contributes its share of the main amount to the volume ratio" source="grh-lean"}
:::: statement
Write $h_{\mathrm{dir}} = \hmain/(mN_0)$. The ratio $Z(1)/Z(\vartheta)$ is a product of $m$ factors $Z_j(1)/Z_j(\vartheta^j)$, one for each lift, and of a scalar whose height is at most $b$ for each dimension of the target. With a good twist at every prime, each of the $m$ factors has height at most
$$
D_T\Bigl(\frac{n_E\,a(\log b)^4}m - N_0h_{\mathrm{dir}}\Bigr).
$$ {#eq-rh2-lift-cost}
::::
:::: plain
Every one of the $m$ lifts makes the volume divisible by the same large amount. The error for one lift is $m$ times smaller than what we can afford for the whole chain.
::::
:::: why
Summed over the $m$ lifts, the second term gives exactly $-D_T\hmain$. This is the same number $\hmain$ as in the bound for the lifted family, and it is the reason why main terms will cancel.
::::
:::: idea
The volume of a lifted space is known up to values of L-functions. Compare the lifts, at a good twist, with integral forms, and use the fact that derivatives of theta functions are exactly as divisible as predicted.
::::
:::: sketch {source="grh-lean"}
*Splitting.* The composition of the lifts has a square length that is computed one lift at a time, by the inner product formula for theta lifts. Each step contributes $Z_j$ and a ratio of values of L-functions. There are at most $m^2t$ of these values, and a good twist keeps the height of each below $x_1$. Since $m^2tx_1 \le b$, they form the scalar factor.

*One lift.* Fix $j$. The projection of an integral form onto the space of lifts would be integral if there were no congruences between lifts and other forms. Its denominators are bounded by [[t-rh2-denominators]]. Up to those denominators, $Z_j(\vartheta^j)$ times the determinant of a comparison map depends on the twist only through values that a good twist controls. The comparison map at the trivial twist has bounded size, and at the good twist its determinant is nearly a unit.

*The gain.* A lift of form $y$ to a larger space differentiates in about $N_0$ further directions. The size of each such derivative is at most $\sinf(\kappa_\tau)$ at the place $\tau$, by [[t-rh2-size]], and it is divisible by at least $\sfin(\kappa_\tau, \tau)$, by [[t-rh2-divisibility]]. The difference, summed over the places, is
$$
h_{\mathrm{dir}} = \sum_\tau\bigl(\sinf(\kappa_\tau) - \sfin(\kappa_\tau, \tau)\bigr).
$$ {#eq-rh2-direction}
By [[t-rh2-slope]] the divisibility is attained by some coefficient, so at a good twist this is the true amount and not only a bound. The $N_0$ directions give $N_0h_{\mathrm{dir}}$ for each dimension.
::::
:::: lean {decl="D.heightLe_liftDeterminant_ratio" file="src/New/OneLift/LiftVolumeHeight.lean"}
This is the bound [[eq-rh2-lift-cost]] for a single lift.
::::
:::: used
[[t-rh2-long-proof]] adds the $m$ bounds.
::::
:::::

It is worth pausing on the sign. In the upper bound, each of the $m$ lifts charged the lifted family for derivatives in $N_0$ directions, at their full size less their guaranteed divisibility. The family uses only one of these directions in an interesting way, and the others look like waste. The volume of the lifted space contains the same waste, because the lift of *every* form pays it. So the floor rises by exactly what the ceiling was charged. We never need to know the number $\hmain$, only that it is the same on both sides.

## What one lift costs {#ilg-cost}

The denominators in one lift are the deepest arithmetic in this chapter. We explain first where a denominator comes from.

::: example
Take the integral vectors $f = (1, 1)$ and $g = (1, -1)$ in the plane. They are orthogonal, and they are congruent modulo 2, since $f - g = (0, 2)$. Project the integral vector $(1, 0)$ onto the line through $f$. The result is $\tfrac12(1, 1)$, with denominator 2. If $f$ and $g$ were not congruent modulo any prime, the projection of every integral vector would be integral.
:::

The same happens with forms. The lifts span one part of the space of forms on the larger group, and the other forms span an orthogonal part. The projection onto the lifts can have $\ell$ in its denominator only if some lift is congruent modulo $\ell$ to a form that is not a lift. So we have to show that such congruences are rare.

::::: card {#t-rh2-denominators kind="theorem" title="At a good twist, congruences between lifts and other forms are rare" source="grh-lean"}
:::: statement
For every prime $\ell$ there is a twist $\vartheta$ that is good at $\ell$, and the good twists can be chosen so that the following holds for each lift $j \le m$. The denominators of the projection from integral forms to lifts are cleared by an operator whose determinant costs, for each dimension, $\beta_\ell$ at $\ell$ in each direction, and over all primes
$$
\sum_\ell\beta_\ell \le \frac{n_E\,a(\log b)^3}{m\,N_0}.
$$ {#eq-rh2-denominator-budget}
::::
:::: plain
The projection onto the lifts has denominators, but their total is small, about $m$ times smaller than the scale of the error that the proof allows.
::::
:::: why
The bound for one lift must hold $m$ times. If it were not divided by $m$, the total error would be $m$ times too large, and the gain from repeating the divisibility $m$ times would be lost.
::::
:::: idea
A congruence between a lift and another form creates an extension of Galois representations, and hence a nonzero element of a Selmer group. For a good twist this group is small.
::::
:::: sketch {source="grh-lean"}
*A congruence gives an extension.* An eigenform has a Galois representation, a way for the symmetries of algebraic numbers to act on a vector space. That of a lift is a direct sum of smaller pieces, because the form comes from a smaller group. If another form is congruent to the lift modulo $\ell$, its representation reduces to the same pieces but need not split. From this Ribet built, in 1976, a nontrivial extension of one piece by another [@ribet1976]. The proof uses his method for unitary groups. The representations exist by published work on definite unitary groups [@shin2011; @chenevier-harris2013].

*Extensions are few.* Such extensions are counted by a *Selmer group*, a finite group of classes with conditions at each prime. The relevant pieces are characters of a field that is cyclotomic over $K$. The size of the groups for all characters together is bounded by class numbers and Stickelberger's theorem [@washington-cyclotomic, ch. 6 and ch. 15]. The forms were given weights for which the condition at $\ell$ can be checked by comparing cohomology theories.

*Average over twists.* The total over all twists is bounded, and there are many twists. So some twist has a small share, and it is taken as good. The bound counts lengths of modules, and a determinant turns a length into the cost $\beta_\ell$.
::::
:::: lean {decl="exists_isRegularFamily" file="src/New/Congruences/FitTwistsExist.lean"}
Good twists are called regular families in the code. The bound on the denominators is proved in the folder `New/Congruences`.
::::
:::: used
It is the input to the bound for one lift in [[t-rh2-volume-split]].
::::
:::::

We do not try to do justice to this theorem in a page. For the shape of the argument it matters that it has a cost for each lift, that the cost carries a factor $1/m$, and that nothing in it involves the forms $y_i$. If the budget [[eq-rh2-denominator-budget]] is multiplied by the $N_0$ directions and by one more factor $\log b$, we get the first term in [[eq-rh2-lift-cost]].

We can now assemble the floor.

::::: card {#t-rh2-long-proof kind="theorem" title="Any large independent family has $\covol + 2\,\idx$ at least $D_T\hmain$, up to a small error" source="grh-lean"}
:::: statement
Let $y_1, \dots, y_n$ be independent target forms with $n \ge (1 - 4/b^2)D_T$. If their index is at most $\idx$ and their covolume is at most $\covol$, then
$$
\covol + 2\,\idx \ge D_T\bigl(\hmain - 3\,n_E\,a(\log b)^4\bigr).
$$ {#eq-rh2-floor}
::::
:::: plain
A family that fills almost the whole space and has few denominators cannot be shorter than the main amount.
::::
:::: why
This is [[t-rh2-long]], the third of the three bounds that enter the comparison [[t-rh2-main]].
::::
:::: idea
Put the bounds for the $m$ lifts and for the further forms into the lattice inequality.
::::
:::: proof
We use [[t-rh2-volume-split]] and [[t-rh2-denominators]] as given. Adding [[eq-rh2-lift-cost]] over the $m$ lifts and including the scalar, the ratios $Z(1)/Z(\vartheta_\ell)$ have height at most
$$
B_3 = D_T\bigl(b + n_E\,a(\log b)^4 - mN_0h_{\mathrm{dir}}\bigr) = D_T\bigl(b + n_E\,a(\log b)^4 - \hmain\bigr).
$$ {#eq-rh2-total-volume}
The further forms cost at most $D_Tb$ in total, as we saw after [[t-rh2-lattice-inequality]]. So [[eq-rh2-lattice-inequality]] gives
$$
\covol + 2\,\idx \ge -D_Tb - B_3 = D_T\bigl(\hmain - 2b - n_E\,a(\log b)^4\bigr).
$$
Since $a = xb$, we have $b \le n_E\,a(\log b)^4$. Replacing each of the two terms $b$ by this larger number gives [[eq-rh2-floor]].
::::
:::: lean {decl="D.integral_forms_long" file="src/New/Determinant/Twist/LongForms.lean"}
The Lean statement has the same constant 3, which is one part from the lifts and two parts from the terms $b$.
::::
:::: used
[[t-rh2-main]] combines it with [[t-rh2-short]] and [[t-rh2-enough]]. In [[assembly]] we follow the main terms as they cancel.
::::
:::::

The two sides of the squeeze are now complete. The upper bound says that the lifted family is at most as long as $\hmain$ minus the divisibility that repeats, plus the size that does not. The lower bound says that it is at least as long as $\hmain$, up to an error with four logarithms. The main amount drops out, and what is left is an inequality about primes.

::: recap
- For a nonzero number, the ordinary size and the sizes at all primes multiply to 1. A nonzero integer therefore has size at least 1, and this is the only source of positivity.
- The untwisted Gram determinant is a fixed nonzero number. At each prime we may measure it through a different twist, one that has no accidental divisibility there.
- The volume ratio splits into $m$ factors. Each is divisible by $N_0h_{\mathrm{dir}}$ for each dimension, and together they give exactly $\hmain$.
- The denominators in one lift come from congruences between forms. Ribet's method turns a congruence into a Selmer class, and at a good twist there are few of these.
- The result is $\covol + 2\,\idx \ge D_T(\hmain - 3\,n_E\,a(\log b)^4)$, with the same $\hmain$ as in the ceiling.
:::
