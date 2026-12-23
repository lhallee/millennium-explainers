# Riemann Hypothesis: notation

One meaning per symbol for the whole page. This table covers chapters 31 to 43, the compressed proof. If a chapter
needs a symbol that is not here, use the standard one and list it in the report so it can be added. The macros are in
`macros.yml`.

## Primes and counts

| Symbol | Meaning |
| --- | --- |
| $p$ | a prime number |
| $n$ | a positive integer |
| $\log$ | natural logarithm |
| $\Lambda(n)$ | von Mangoldt function, $\log p$ if $n$ is a power of the prime $p$, and 0 otherwise |
| $\psi(x)$ | Chebyshev's count $\sum_{n \le x} \Lambda(n)$ |
| $v_p(N)$ | the exponent of the prime $p$ in the number $N$ |
| $\varphi(q)$ | Euler's totient, the number of residues modulo $q$ that are coprime to $q$ |
| $\gamma_E$ | Euler's constant $0.5772\ldots$ (plain $\gamma$ is the height of a zero) |
| $S(x)$ | the ramp-weighted count $\sum_{n \le x} \Lambda(n)(x/n - 1)$ |
| $G(x)$ | its error, $S(x) - x\log x + (1 + \gamma_E)x$ |
| $f(x) = O(g(x))$ | $\lvert f(x)\rvert \le C g(x)$ for a constant $C$ and all large $x$ |
| $(u)_+$ | the ramp $\max(u, 0)$ |
| $\varepsilon$ | a small positive number, fixed before $x$ grows |

## Zeta, characters, and zeros

| Symbol | Meaning |
| --- | --- |
| $s = \sigma + it$ | the complex variable |
| $\zeta(s)$ | the Riemann zeta function |
| $\chi$, $L(s, \chi)$ | a Dirichlet character and its L-function |
| $\rho = \beta + i\gamma$ | a nontrivial zero of $\zeta$ or of $L(s, \chi)$ |
| $\alpha$ | the abscissa in the one-sided criterion, a real number in $[1/2, 1)$ |
| $F(s)$ | the transform $\int_1^\infty G(x)\,x^{-s-1}\,\dd x$ |
| $\sigma_c$ | the abscissa of convergence of a transform |
| $\Xi(s)$ | the completed zeta function $\pi^{-s/2}\,\Gamma(s/2)\,\zeta(s)$, with $\Xi(s) = \Xi(1-s)$ |
| $\omega(u)$ | the theta sum $\sum_{n \ge 1} e^{-\pi n^2 u}$ |
| $n_\rho$ | the order of the zero $\rho$ |
| $H(x)$, $\Phi(s)$ | in Landau's lemma, a function that is eventually nonnegative and its transform (with no index, so it is never $\Phi_a$) |
| $D(s)$ | the Dirichlet series of $\Lambda(n)(1 - \chi_K(n))$ over $n \equiv 1 \pmod q$ |
| $n(s)$, $n'(s)$ | the total order of vanishing at $s$ of the functions $L(s, \chi)$, and of the twists $L(s, \chi\chi_K)$, over $\chi$ modulo $q$ |
| $d_0$ | the residue class modulo $q_0$ from which $\mathsf d$ is chosen |

## The function-field blueprint

| Symbol | Meaning |
| --- | --- |
| $\FF_q$ | the field with $q$ elements ($q$ is a prime power in chapter 34 only) |
| $C$ | a smooth projective curve over $\FF_q$ |
| $g$ | the genus of $C$ |
| $\#C(\FF_q)$ | the number of points of $C$ with coordinates in $\FF_q$ |
| $\Frob$ | the Frobenius map, which raises coordinates to the power $q$ |
| $\mu$ | the order of vanishing in Stepanov's argument |
| $\mathcal L(A)$ | the functions on $C$ whose only pole is at one fixed point, of order at most $A$ |

## The data of the proof

| Symbol | Meaning |
| --- | --- |
| $x$ | the length of the prime sum, the scale at which primes are counted |
| $m$ | the number of theta lifts, a power of 2 with $\sqrt x \le m \le 2\sqrt x$ |
| $x_1$, $b$ | two larger scales, $x \ll x_1 \ll b$, with $\log b$ about $x^{\varepsilon}$ |
| $a = xb$ | the long order of the derivatives |
| $q$ | the modulus of the characters, with $q = 1$ for $\zeta$ |
| $q_0$ | a multiple of $18480$, the modulus that fixes the class of $\mathsf d$ (a multiple of $q$) |
| $\mathsf d$ | the auxiliary prime, $\mathsf d \equiv q_0/2 - 1 \pmod{q_0}$ |
| $K$ | the imaginary quadratic field $\QQ(\sqrt{-\mathsf d})$ |
| $\chi_K$ | the quadratic character of $K$, equal to $1$ at split primes and $-1$ at inert primes |
| $E$ | the CM field $K(\zeta_{q_1})$, cyclotomic over $K$, where $\zeta_{q_1}$ is a root of unity |
| $n_E$ | the number of complex places of $E$ |
| $\tau$, $\kappa_\tau$ | a complex place of $E$ and its weight, equal to $a/x$ on the $b$-places and $a/x_1$ at all others ($a$ itself is a derivative order, not a weight) |
| $\mathrm{rd}_E$ | the root discriminant of $E$ |
| $E^+$ | the maximal totally real subfield of $E$ |
| $\Phi_a$, $\Phi_b$ | the set of $a$-places, where the derivative order is $a$, and the set of $b$-places, where the weight is $a/x = b$ |
| $\bar\kappa$ | the geometric mean of the weights $\kappa_\tau$ |
| $\mathsf N$ | the prime level of the target forms, with $\log \mathsf N$ between $m\log b$ and $30\,m\log b$ |
| $\mathsf M = p_0 p_1$ | the product of two auxiliary primes, between $b^{20}$ and $b^{22}$ |

## Spaces, forms, and lifts

| Symbol | Meaning |
| --- | --- |
| $X_j$ | the definite hermitian spaces of the first chain, of rank $N_0 + j(t+1)$, for $0 \le j \le m$ |
| $Y_j$ | the definite hermitian spaces of the second chain, of rank $r + jt$ |
| $N_0$, $r$, $t$ | the rank of $X_0$, the rank of $Y_0$, and the step, with $N_0 = r + 1 - m$ and $t = 5r$ |
| $\UU(X)$ | the unitary group of the space $X$, the rotations that preserve its hermitian form |
| $\Lambda_i$ | a lattice in a definite space (always with an index, so it is never the function $\Lambda(n)$) |
| $\Theta(z)$ | the theta series $\sum_{\lambda} e^{-\pi\lvert\lambda\rvert^2 + \lambda z}$ of a lattice |
| $\vartheta$ | a twist, a finite-order character that multiplies the terms of a lift |
| $\pi_p$ | the element of $K$ that carries Frobenius at a non-split prime $p$ |
| $y_i$ | a member of the family of target forms |
| $n_F$ | the number of members of the family |
| $D_T$ | the dimension of the space of target forms |
| $\operatorname{Cl}(V, K_f)$ | the finite set of lattice classes of $V$ at level $K_f$ |
| $\Gamma_i$ | the finite symmetry group of the lattice $\Lambda_i$ |
| $\Lambda'_j$ | a lattice in the target space of a lift |
| $\Theta_{ij}$ | the theta kernel for the pair $\Lambda_i$, $\Lambda'_j$ |
| $\Theta_\vartheta$ | the chain of $m$ lifts $Y_0 \to \dots \to Y_m$ with twist $\vartheta$ |
| $W_j$, $V_j$ | the source and target spaces of a single lift in the lower bound |
| $\mathcal P$, $e_0$ | the Poincaré series map from $\UU(X_0)$ to $\UU(Y_0)$, and the projection onto good forms |
| $\mathfrak p$ | the normalized Poincaré series $c_B\,c_{\mathrm{ss}}^{-1}\,\#\overline G\cdot e_0\mathcal P$ |
| $c_{\mathrm{ss}}$ | the nonzero constant of the seesaw identity, the same for every twist |
| $\Delta$ | the shift of the weight in each lift, $2r^8$ |
| $\varrho$ | the number of hyperbolic planes added to $X_0$ to form $Y_0$, with $m = 2\varrho + 2$ |
| $q_p$ | the size of the residue field at a non-split prime, $p^2$ if $p$ is inert and $\mathsf d$ if $p = \mathsf d$ |
| $\varpi$ | an element with $v(\varpi) = v(\pi_p)/(q_p - 1)$, used to rescale $\theta$ |

## The ledger

| Symbol | Meaning |
| --- | --- |
| $\covol$ | the covolume, a bound for the logarithm of the Gram determinant of the lifted family |
| $\idx$ | the index, a bound for the logarithm of the denominators that make the lifted family integral |
| $\hmain$ | the main amount per dimension, the same number in both bounds |
| $\Omega$ | the period, $e^{\gamma_E - \Re (L'/L)(1, \chi_K)}\cdot 2\pi/\mathrm{rd}_E$ |
| $\sinf(j)$ | the size of a derivative of order $j$, equal to $\log j! + j\log(\mathsf M/\Omega)$ |
| $\sfin(y, \tau)$ | the divisibility, $\sum_{\nu \le a} \Lambda(\nu)(1 - \chi_K(\nu))\,(y/\nu - \kappa_{-\nu\tau})_+$ |
| $c_1$ | the constant $-1 - \gamma_E + \Re (L'/L)(1, \chi_K)$ |
| $\Rem$ | the total remainder, the sum over the $a$-places of actual minus expected divisibility, $\sum_{\tau \in \Phi_a}(\sfin(a, \tau) - s_{\mathrm{main}})$ |
| $R_q(x)$ | the prime error $\sum_{n \le x,\ n \equiv 1\,(q)} \Lambda(n)(1 - \chi_K(n))\big(\tfrac1n - \tfrac1x\big) - \tfrac{\log x}{\varphi(q)} - c_q$ |
| $c_q$ | the constant that makes $R_q(x)$ tend to 0 |
| $s_{\mathrm{main}}$ | the expected divisibility at an $a$-place, $a(\log(a/\bar\kappa) + c_1)$ |
| $\covol_{\mathrm{short}}$, $\idx_{\mathrm{short}}$ | the covolume and index of the short family |
| $\ell$ | a prime at which divisibility is measured in the lattice argument |
| $g_\ell$, $c_B$ | the gain exponent at $\ell$, and the normalizing constant $\prod_\ell \ell^{-g_\ell}$ |
| $\mathrm{Gram}(\vartheta)$ | the Gram determinant of the lifts of a basis with twist $\vartheta$ |
| $Z(\vartheta)$, $Z_j$ | the factor by which the chain multiplies volume, and the factor of the lift number $j$ |
| $n'$ | the number of further forms that complete the short family to a basis (with no argument, so it is never $n'(s)$) |
| $B_1$, $B_2$, $B_3$ | the bounds for the size and denominators of one further form, and for the volume ratio |
| $h_{\mathrm{dir}}$ | the main amount for one lift and one direction, $\hmain/(mN_0)$ |

## Local reuse

A few letters carry a second meaning inside one chapter. The chapter says so where the letter first appears.

| Chapter | Symbol | Local meaning |
| --- | --- | --- |
| 34 | $r$, $r_i$, $A$ | the number $\sqrt q$, the points of contact, and a bound for the order of a pole |
| 36 | $r$, $E$ | a prime power in $\log n! = \sum_r \Lambda(r)\lfloor n/r\rfloor$, and an error term |
| 37 | $G$ | the Gram matrix of a toy lattice |
| 39 | $\operatorname{sl}(z)$, $A_n$ | the lemniscate sine and its Taylor coefficients times $n!$ |
| 42 | $G$, $w$, $E(m)$ | $\log(\mathsf M\,\mathrm{rd}_E/2\pi)$, $\log\bar\kappa$, and the model cost $x/m + m$ |

## Colors in figures

One color carries one meaning in every figure, in both themes.

| Color | Meaning |
| --- | --- |
| `gold` | a true arithmetic object: primes, prime powers, $\psi$, divisibility |
| `blue` | a smooth estimate or main term: archimedean size, $\hmain$, Hadamard's box |
| `teal` | zeros and what they contribute, and in Part III the lattice and its lifted vectors |
| `red` | an error, a difference, or a hypothetical object |
| `violet` | the critical line, the value $1/2$, and the balance point $m = \sqrt x$ that produces it |
| `muted` | axes, grids, and supporting geometry |
