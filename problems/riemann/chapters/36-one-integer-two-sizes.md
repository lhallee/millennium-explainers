---
id: two-sizes
title: Chebyshev's budget
part: 2
summary: Bound a sum over primes by the size of one integer, see how repeated divisibility would sharpen the bound, and list what the factorial gets wrong.
needs: [prime-count-error, stepanov-blueprint]
---

::: plain
A whole number has a size, and it has prime factors, and the factors have to fit inside the size. If we build a number whose size we know and which many primes must divide, we learn that there cannot be too many primes. This idea is from 1852, and the proof in Part III is a far more elaborate use of it.
:::

We now have a target, an upper bound for a weighted count of primes, and a blueprint, the counting of zeros by degree. This chapter joins them in the simplest case, Chebyshev's use of binomial coefficients [@chebyshev1852]. It gives the right order of magnitude and nothing close to a square-root error, and the interest lies in seeing exactly why. All three cards are proved in full. The discussion that follows them, about what a better number would have to do, is our way of organizing Part III and is not a theorem.

## One number, two readings {#ots-binomial}

Take the central binomial coefficient $\binom{2n}n = \tfrac{(2n)!}{n!\,n!}$. It is an integer, since it counts the ways to choose $n$ things out of $2n$. We can read it in two ways. As a real number it has a size, which is a little less than $4^n$. As an integer it has a factorization, and every prime between $n$ and $2n$ must appear in it.

::::: card {#t-rh2-chebyshev kind="theorem" title="The primes between $n$ and $2n$ fit inside $\binom{2n}{n}$" source="chebyshev1852"}
:::: statement
For every $n \ge 1$,
$$
\sum_{n < p \le 2n}\log p \;\le\; \log\binom{2n}n \;\le\; 2n\log 2.
$$ {#eq-rh2-chebyshev}
::::
:::: plain
Multiply together all the primes between $n$ and $2n$. The product divides a number that is at most $4^n$, so it is itself at most $4^n$.
::::
:::: why
It bounds a sum over primes without finding a single prime. The left side is about divisibility, the right side is about size, and the integer in the middle ties them together.
::::
:::: idea
A prime in the window divides the numerator $(2n)!$ and not the denominator.
::::
:::: proof
Let $p$ be a prime with $n < p \le 2n$. Then $p$ divides $(2n)!$, since it is one of the factors. It does not divide $n!$, since all factors there are smaller than $p$. From $(2n)! = \binom{2n}n\,n!\,n!$ it follows that $p$ divides $\binom{2n}n$. Different primes are coprime, so the product of all primes in the window divides $\binom{2n}n$. A divisor of a positive integer is at most that integer, and taking logarithms gives the first inequality.

For the second, $\binom{2n}n$ is one of the terms in $\sum_k\binom{2n}k = (1+1)^{2n} = 4^n$, and all terms are positive.
::::
:::: example
For $n = 10$ we have $\binom{20}{10} = 184756 = 2^2\cdot11\cdot13\cdot17\cdot19$. All four primes between 10 and 20 are there. Their logarithms add up to 10.740, the logarithm of the integer is 12.127, and $20\log 2 = 13.863$. The gap between the first two is $\log 4$, which comes from the factor $2^2$.
::::
:::: used
As the pattern for the comparison of size with divisibility in Part III, where an algebraic number takes the place of the binomial coefficient.
::::
:::::

The table shows the three quantities for larger $n$.

| $n$ | primes in $(n, 2n]$ | $\log\binom{2n}n$ | $2n\log 2$ |
| ---: | ---: | ---: | ---: |
| 10 | 10.740 | 12.127 | 13.863 |
| 50 | 42.768 | 66.784 | 69.315 |
| 100 | 104.835 | 135.753 | 138.629 |

Adding [[eq-rh2-chebyshev]] over $n = 1, 2, 4, 8, \dots$ shows that the primes up to a power $N$ of 2 have $\sum_{p \le N}\log p \le 2N\log 2$. The true value is close to $N$. So the bound has the right order, with a constant that is too large by about 39%. No refinement of the size estimate helps, because the size of $\binom{2n}n$ is known very precisely. The loss is in the divisibility. Primes below $n$ also divide the number, and the bound does not account for them.

:::: figure {#f-rh2-binomial-tower viz="rh2-binomial-tower" height="460"}
The factors of one integer must fit under its size, and primes that divided it $\mu$ times would have $\mu$ times less room.

```vizspec
Purpose: show the factorization of C(2n, n) as a tower of slabs under the ceiling 2n log 2.
Scene: a tower of gold slabs, one for each prime p dividing C(2n, n), with thickness v_p log p, beside a blue
  column of height 2n log 2. The slabs of primes in (n, 2n] glow. A thin blue line on the column marks
  log C(2n, n), which is the exact height of the tower.
Controls: drag the top of the blue column to change n from 2 to 200. A slider sets mu from 1 to 6.
Motion: slabs drop into place in increasing order of p. For mu > 1 the glowing slabs are repeated mu times in red
  on top of the tower, as a hypothetical, and those above the ceiling flash.
Reader takeaway: the true tower always fits, and repeated divisibility would run out of room at once.
Data: v_p(C(2n, n)) by Legendre's formula. Check n = 10: slabs 2^2, 11, 13, 17, 19, total 12.127, ceiling 13.863,
  glowing part 10.740.
```
::::

## Divide $m$ times, save $m$ times {#ots-divide-more}

Stepanov's method had one more idea. It arranged that the function vanishes to high order at each point, and the count was divided by that order. For integers this is even simpler to state. For a set of primes we call $W = \sum\log p$, summed over the set, its *weight*.

::::: card {#l-rh2-multiplicity kind="lemma" title="Divisibility by $p^\mu$ divides the bound by $\mu$"}
:::: statement
Let $N$ be a positive integer and let $W$ be the weight of a finite set of primes. If $p^\mu$ divides $N$ for every prime $p$ of the set, then
$$
\mu\,W \le \log N.
$$ {#eq-rh2-multiplicity}
::::
:::: plain
If each prime has to fit into the number $\mu$ times, there is room for $\mu$ times fewer primes.
::::
:::: why
It is the counterpart of [[t-rh2-stepanov-count]], with $\log N$ as the degree and $\mu$ as the order of vanishing. It says where a saving could come from.
::::
:::: idea
Powers of different primes are coprime, so their product divides $N$.
::::
:::: proof
The numbers $p^\mu$ for $p$ in the set are pairwise coprime, and each divides $N$. So their product divides $N$, and since $N \ge 1$ the product is at most $N$. Its logarithm is $\sum\mu\log p = \mu W$.
::::
:::: example
The number $\binom{10}5 = 252 = 2^2\cdot3^2\cdot7$ is divisible by $2^2$ and $3^2$. With $\mu = 2$ and the set $\{2, 3\}$ the lemma says $2\log 6 = 3.584 \le \log 252 = 5.529$.
::::
:::: used
As the model for the $m$ lifts of Part III, which multiply the divisibility by $m$.
::::
:::::

A high power is not a gain by itself. If we replace $N$ by $N^\mu$, then the divisibility grows by the factor $\mu$, and so does $\log N$. We need a number whose divisibility is multiplied while the *error* in our knowledge of its size is not. Suppose that we have an integer $N$ and an error bound $E$ (a number here, not the field $E$ of Part III) with
$$
\log N \le m\,(\text{main term}) + E, \qquad \text{divisibility} \ge m\,(\text{main term} + \text{prime error}).
$$
Comparing the two and dividing by $m$ gives
$$
\text{prime error} \le \frac Em.
$$ {#eq-rh2-saving}
This is the whole strategy in one line. The main terms must cancel exactly, and the number $E$, which collects everything that is not repeated, is divided by $m$. With $E$ a small power of $x$ and $m$ about $\sqrt x$, we get the bound [[eq-rh2-target]].

::: warning
The displayed pair of inequalities is a description of what we want, not of any number that we have seen so far. For binomial coefficients there is nothing to repeat. Making it real takes a family of numbers in place of one, and determinants to handle the family.
:::

## Three defects of the factorial {#ots-defects}

To see what a better number should look like, we go one step deeper into the factorial, where the divisibility is known exactly.

::::: card {#t-rh2-legendre kind="theorem" title="The logarithm of $n!$ counts prime powers with floors" source="apostol" loc="§3.12"}
:::: statement
For every $n \ge 1$,
$$
\log n! = \sum_{r \le n}\Lambda(r)\Bigl\lfloor\frac nr\Bigr\rfloor,
$$ {#eq-rh2-legendre}
where $\lfloor u\rfloor$ is the largest integer that is at most $u$.
::::
:::: plain
The prime power $r$ divides exactly $\lfloor n/r\rfloor$ of the numbers from 1 to $n$, and each time it contributes one more factor of its prime.
::::
:::: why
It is an exact ledger, with size on the left and divisibility on the right. Since we know $\log n!$ very well from Stirling's formula, the ledger is a statement about primes. We can ask what it says and what it hides.
::::
:::: idea
Write each $\log k$ as a sum of $\Lambda$ over the divisors of $k$, and count how often each $r$ occurs.
::::
:::: proof
By [[eq-rh2-lambda-divisors]] we have $\log k = \sum_{r \mid k}\Lambda(r)$. Sum over $k$ from 1 to $n$. The left side becomes $\log n!$. On the right, a given $r$ occurs once for each multiple of $r$ among $1, \dots, n$, and there are $\lfloor n/r\rfloor$ of these.
::::
:::: example
For $n = 10$ the prime powers 2, 3, 4, 5, 7, 8, and 9 have floors 5, 3, 2, 2, 1, 1, and 1. So
$$
\log 10! = (5 + 2 + 1)\log 2 + (3 + 1)\log 3 + 2\log 5 + \log 7 = 15.104,
$$
which says that $10! = 2^8\cdot3^4\cdot5^2\cdot7$.
::::
:::: used
In the comparison of floors with ramps below.
::::
:::::

(In this section $r$ runs over prime powers. In Part III it is a rank.) Compare [[eq-rh2-legendre]] with the ramp count $S(n) = \sum_{r \le n}\Lambda(r)(n/r - 1)$ of [[d-rh2-ramp-count]]. Both weigh prime powers by about $n/r$. The size $\log n!$ is $n\log n - n$ up to a multiple of $\log n$, so if floors were as good as ramps we would have an excellent bound for the primes. They are not, and there are three separate reasons that $n!$ does not do what we need.

**First, floors have teeth.** The difference between $n/r$ and $\lfloor n/r\rfloor$ jumps between 0 and 1 as $r$ varies. Summed over prime powers, these teeth add up to
$$
\sum_{r \le n}\Lambda(r)\Bigl(\frac nr - \Bigl\lfloor\frac nr\Bigr\rfloor\Bigr) \approx (1 - \gamma_E)\,n.
$$ {#eq-rh2-teeth}

| $n$ | sum of the teeth | $(1 - \gamma_E)\,n$ |
| ---: | ---: | ---: |
| 100 | 34.82 | 42.28 |
| 1,000 | 416.62 | 422.78 |
| 10,000 | 4,237.47 | 4,227.84 |

The sum of the teeth is as large as the linear term, and its own fluctuations depend on how primes are distributed. From the definitions, $\log n! - S(n) = \psi(n) - (\text{sum of the teeth})$. So the formula for $\log n!$ is an identity between two unknown prime sums. It tells us about a combination and not about the error $G$ alone.

:::: figure {#f-rh2-floor-ramp viz="rh2-floor-ramp" height="420"}
A factorial counts multiples with floors, whose teeth hide the error in the primes, and ramps have no teeth.

```vizspec
Purpose: compare the floor weights of log n! with the ramp weights of S(n).
Scene: horizontal axis r from 1 to n. Gold steps show floor(n/r), a blue hyperbola shows n/r, and the gaps between
  them are filled in red as teeth. Below, a horizontal red bar shows the Lambda-weighted total of the teeth beside a
  blue mark at (1 - gamma_E) n.
Controls: drag n from 10 to 400. A slider morphs the floors into the ramps n/r - 1 for r <= n.
Motion: on load the red area is swept down into the bar. During the morph the teeth shrink to nothing while the
  steps settle on the smooth curve n/r - 1.
Reader takeaway: the teeth are as large in total as the linear term, and the ramp has none.
Data: sieve for Lambda. Check n = 100: teeth 34.82, mark 42.28. Vertical scale logarithmic or cut at n/r = 12.
```
::::

**Second, some primes will not be seen.** This defect belongs less to the factorial than to its replacement. In $n!$ all primes occur on an equal footing. The numbers that we build in Part III from theta functions gain divisibility only at primes that do not split in the field $K$, and at an inert prime they gain it twice. The weight is $1 - \chi_K$ in place of 1, as in [[d-rh2-remainder]]. We have already paid for this in [[landau-windows]], where a good choice of $\mathsf d$ kept the character from doing harm. We list it here so that all the differences are in one place.

**Third, the size has to match to the last main term.** The bound $2n\log 2$ in Chebyshev's argument is larger than the weight of the primes in the window by a constant factor. For [[eq-rh2-saving]] that is fatal. Any loss proportional to $m$ times the main term survives the division by $m$. So the size and the divisibility must have the same main terms, including the linear one, and only quantities that are not multiplied by $m$ may be estimated roughly.

### The ramps to come

Here is a preview of how the first defect disappears. Let $a$ be a large integer, the order of a derivative, and let $w$ be a small positive integer, called a weight. A derivative of order $a$ of a suitable theta function will be divisible, for each inert $p$, to a depth built from the numbers $(a/p^h - w)_+$. With $x = a/w$,
$$
\Bigl(\frac a{p^h} - w\Bigr)_+ = w\Bigl(\frac x{p^h} - 1\Bigr)_+.
$$ {#eq-rh2-ramp-identity}
The right side is $w$ times the ramp that $p^h$ contributes to $S(x)$. No floors appear, so there are no teeth.

::: example
Take $a = 81$, $p = 3$, and $w = 2$, so that $x = 40.5$. For $h = 1, 2, 3$ the left side of [[eq-rh2-ramp-identity]] is $27 - 2 = 25$, then $9 - 2 = 7$, then $3 - 2 = 1$, and it is 0 from $h = 4$ on. The total over all $h$ is 33. If 3 is inert, then $\chi_K(3^h) = (-1)^h$, so only odd $h$ count, and those give $25 + 1 = 26$, with weight 2.
:::

Does the size have a chance of matching? The size of a derivative of order $a$ is governed by $\log a!$, which is $a\log a$ in its first main term. On the other side, the inert primes contribute $\sum 2\cdot\tfrac ap\log p$. Half of all primes are inert, and $\sum_{p \le y}\tfrac{\log p}p$ is $\log y$ up to a bounded error, so this is $a\log a + O(a)$. The first main terms agree. Making the terms of order $a$ agree as well is one of the main tasks of Part III.

## What a better number must do {#ots-wishes}

We can now write the specification for the number that replaces $\binom{2n}n$.

1. *Ramps.* It should be divisible by prime powers with ramps as exponents, so that its divisibility is the count $S$ and not a count with teeth.
2. *Repetition.* It should collect this divisibility $m$ times, while the uncertain part of its size is collected only once.
3. *Exact main terms.* Its size and its divisibility should have the same main terms, down to the linear one.
4. *It should not be zero.* The number 0 is divisible by everything and gives no bound. This was a separate step in Stepanov's argument, and it will be one here.

Each wish has its answer in Part III. Ramps come from derivatives of theta functions. Repetition comes from $m$ lifts, one after the other, along two chains of lattices. Exact main terms come from placing one of these lattices with great care and from computing with the product formula. And the number is shown to be nonzero by a determinant, since the lifts of independent objects remain independent.

It may help to see the three arguments as steps on one ladder. The word *budget* is ours.

| | Chebyshev | Stepanov | This proof |
| --- | --- | --- | --- |
| object | one integer | one function | Gram determinant of a family |
| budget | $\log$ of the size | degree | $\log$ of the size |
| spent on | primes in $(n, 2n]$ | points over $\FF_q$ | non-split prime powers |
| repeated | once | $\sqrt q$ times | $m \approx \sqrt x$ times |
| result | right order | square-root error | square-root error, up to $x^\varepsilon$ |

A *Gram determinant* is the determinant of the table of all inner products between the members of a family of vectors. It is 0 exactly when the family is linearly dependent, and it is a single number that has both a size and a divisibility.

::: recap
- The primes in $(n, 2n]$ divide $\binom{2n}n \le 4^n$, so their weight is at most $2n\log 2$. One integer, read in two ways, bounds a sum over primes.
- If every prime divided an integer $\mu$ times, the bound would improve by the factor $\mu$. A gain needs the divisibility to be repeated while the uncertainty in the size is not.
- $\log n! = \sum\Lambda(r)\lfloor n/r\rfloor$ is exact, but its floors have teeth whose total is about $(1 - \gamma_E)n$, as large as the linear term.
- The replacement must have ramps as exponents, repeat them $m \approx \sqrt x$ times, match all main terms, and not be zero.
- Part III builds it, beginning with an overview of the whole proof.
:::
