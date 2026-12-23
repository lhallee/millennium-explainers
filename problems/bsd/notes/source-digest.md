# Source digest

Read on 2026-12-22 from `sources/bsd/`. Page numbers are the printed pages of the PDFs, which agree with the page
markers in `sources/bsd/extracted/`. The extracts of the long papers cover their introductions, tables of contents, and
selected later pages. **Statements marked "intro" were read in the introduction and not checked against the full
proof.** LaTeX sources are in `sources/bsd/openai-math/preprints/*/build/main.tex`.

## 0. Status and gaps

| Item | Finding |
| --- | --- |
| Release | GitHub repository `openai/math`, local commit `25d68c0` of 2026-12-19. The README calls the manuscripts a form of raw research data rather than polished academic papers |
| Peer review | None recorded. The papers were three days old when read |
| Local clone | Sparse. The Comparator files and Lean sources are not on disk, so line ranges below come from the scope notes and `lean/formalization.yaml` |
| Family 002 | `lean/docs/002.md` holds only the text `404: Not Found`. No Lean scope is known here for the low-corank paper |
| Axioms | `propext`, `Classical.choice`, and `Quot.sound` only, with no `sorry`, as reported in `sources/bsd/sutherland_verification_notes.md`. `formalization.yaml` has no axiom fields |
| Sutherland, 48 of 48 | Reported in the same note, across 6 challenges. It names no single check, and the link to the log is not on file |

## 1. The official statement [`wiles-clay`]

Wiles, 5 pages in the web edition.

- **p. 1.** $C:y^2=x^3+ax+b$. $N_p$ counts affine solutions modulo $p$, and $a_p=p-N_p$. Mordell's theorem.
- **p. 2.** Incomplete L-function $L(C,s)=\prod_{p\nmid2\Delta}(1-a_pp^{-s}+p^{1-2s})^{-1}$, convergent for $\Re s>3/2$.
- **p. 2, Conjecture.** The Taylor expansion at $s=1$ is $c(s-1)^r+{}$higher order terms with $c\ne0$ and $r=\rank C(\QQ)$.
- **Remark 1.** Refined form for the leading coefficient:
  $c^*=\abs{\Sha}\,R_\infty w_\infty\prod_{p\mid2\Delta}w_p\,/\,\abs{C(\QQ)_{\tors}}^2$. This is a remark, not the problem.
- **Remark 2.** Versions for number fields and abelian varieties.
- **Remark 3.** Function fields: $\ord\ge r$ by Artin and Tate, with equality equivalent to finiteness of $\Sha$.
- **Remark 4.** The stronger form gives an effective way to find generators (Manin).
- **p. 3.** Congruent numbers, and Tunnell's test for odd squarefree $n$.
- **pp. 3-4.** History: Coates-Wiles 1976, Gross-Zagier 1983, and Kolyvagin 1990. The conjecture holds when the order is 0 or 1.

## 2. The rank conjecture over $\QQ$ [`openai-bsd`]

896 pages, 2026-12-19. Part I (chapters 2-7) goes from points to vanishing. Part II (chapters 8-16) goes from a zero to points.

### Theorems

- **Theorem 1.1 (p. 1).** For every elliptic curve $E/\QQ$, $\rank E(\QQ)=\ord_{s=1}L(E,s)$.
- **Theorem 1.2, Vanishing from points (p. 2).** $\ralg\le\ran$.
- **Theorem 1.3, Points from vanishing (p. 2).** $\ran\le\ralg$.
- The two are proved independently. "Neither proof uses finiteness of the Tate-Shafarevich group" (p. 11).
- The paper does not determine the leading coefficient in general (p. 1).

### Set-up

- $\Lambda(E,s)=(\sqrt N/2\pi)^s\Gamma(s)L(E,s)=\varepsilon\Lambda(E,2-s)$. The reciprocal Euler factor at $s=1$ is $\#E(\FF_p)/p$.
- **Section 1.2.** $\ran\le1$ by Gross-Zagier and Kolyvagin. If $\ran>1$, then $L'(E/K,1)=0$ for every twist used there.
  $s_\ell=\ralg+\corank\Sha[\ell^\infty]$.
- **Goldfeld.** The asymptotic $\prod_{p\le x}\#E(\FF_p)/p\sim C(\log x)^r$ implies the rank equality and the Riemann hypothesis for $L(E,s)$.
- **Average (p. 5).** $T_L=-\dfrac2{L^2}\displaystyle\sum_{p^j<e^L}(L-j\log p)\frac{A(p^j)\log p}{p^j}=\ran+O_E(1/L)$, from [RH Cor 1.4].
- **Triangular weight (p. 6).** $\abs{I\cap(I-u)}=(L-\abs u)_+$ for an interval $I$ of length $L$.
- **Definition 1.6, common quotient (p. 6).** A quotient of each of two targets, identified so that the two composites from the
  source agree. Example: $u$ and $u+pv$ on $\ZZ^2$ agree modulo $p$.
- **Example 1.5 (pp. 5-6).** On $C\times C$ over $\FF_p$, $(\Gamma_0-H-V)\cdot(\Gamma_j-p^jH-V)=-A(p^j)$.

### Points force vanishing (intro, pp. 6-8)

1. Take $m=\ralg>0$ and an orthonormal basis $e_1,\dots,e_m$ of $E(\QQ)\otimes\RR$. The pairing here carries a factor $1/2$, so
   $\langle P,P\rangle=\hhat(P)$. Rational combinations and division points approximate each $te_i$.
2. Filter sections by order of vanishing, $F^k_Q=H^0(E,\mathcal L(-k[Q]))$. The arithmetic height of a lattice subspace is $-\deg$. For the plane of linear forms vanishing at
   $Q=(x:y:z)$ in lowest terms it is $\tfrac12\log(x^2+y^2+z^2)$.
3. Translation by $te_i$ in separate variables raises the limiting height by $\sum_i\norm{te_i}^2=mt^2$ (Corollary 7.32).
4. Split $I$ into short intervals (rows) and use rounds of translation (columns). $W$ is a weighted sum of height drops, defined in (7.22).
   Rows give $2m$ by (7.24), since the weight has average $2/L$. Columns give $m+Q$. So $2m\le W\le m+Q$ with
   errors suppressed (p. 7).
5. Simultaneous interpolation and packing [Sha Thms 17.5 and 18.5] make both estimates hold for the same flags.
6. $\liminf_{L\to\infty}\inf Q\ge m$ (Proposition 3.1 and Theorem 2.8). First $L\to\infty$ with $\lambda$ fixed, then $\lambda\to\infty$.
7. **Mean of $Q$.** The common quotient at $s$ and $p^js$ contributes $\log p/p^{j/2}$ (Lemma 3.87). The normalized rates of change satisfy
   $U_{i+2}-2\cos\theta_p\,U_{i+1}+U_i=0$ (2.1), with mean 0 and variance 2, so $\EE[U_iU_{i+j}]=2\cos(j\theta_p)=p^{-j/2}A(p^j)$. With the
   weights $2/L$ and the factor $-1/2$ from (2.5), the mean is $T_L$.
8. $m\le\liminf\inf Q\le\lim\EE Q=\lim T_L=\ran$.

### Vanishing forces points (intro, pp. 8-11)

Assume $r=\ran>0$.

1. **Dimension count.** Frequencies carry phases, which are unit quaternions, or lie in the normalizer of a circle in the case of complex multiplication. For mixed degree $q$ and widths
   $w_1,w_2$ with $w_1w_2\ge r^2\abs q^2$, the limiting dimension is $w_1w_2-r\abs q^2$ (8.0). Definitions 8.6, 8.8, and 8.9. Input [RH Thm 11.4].
2. **Directions.** A random real Gram matrix has rank at most $4r$. Its top $4r$ eigenvalues, divided by $n$, satisfy
   $\EE\sum(\lambda_i-1/4)^2=O(1/n)$ (Lemma 10.80). A missing direction would contribute $1/16$, so the rank is $4r$ with positive probability. The mean
   matrix alone is not enough: random signs $(\xi_i\xi_j)$ have mean the identity and rank one. Two commuting quaternion
   actions split the space, giving orthonormal $e_1,\dots,e_r$ (Theorem 12.1).
3. **Recognizing a point.** A functional on $H^0(E,\mathcal L)$ that depends only on $k$ Taylor coefficients at some $P$, with $2k<\deg\mathcal L$, determines
   $P$, by Riemann-Roch (p. 10).
4. **Near return.** Translation by $t_i$ in direction $e_i$ changes $w\norm Z^2$ into $w\norm{Z-t_ie_i}^2$ in the slope formula (Theorem 13.6). Packing
   [Sha Thm 4.4] gives large $t_i$ that nearly return to the origin at one good prime $p$, with depth proportional to $R$ and
   $\min_it_i^2/R\to\infty$ (Theorem 14.3).
5. **Other primes.** At a second large prime $\ell$, Frobenius and the diagonal give $u(Z)=u(Z)^\ell$, so $u(Z)\in\FF_\ell$. The test kills at least 98% of the
   local length (Lemma 15.12). Were all maps injective, the slope would grow with $\sum(\log\ell)/\ell$, by (15.11) and (15.12). That sum diverges, while
   the slope is bounded. The kernel at the first failure is supported at a point $P_i$ (Lemma 15.14).
6. **Rationality.** If $K$ is the field of a coordinate of $P_i$ and $d=[K:\QQ]$, then at least $0.98d$ places over every large $\ell$ have degree one
   (Lemma 15.15). For $d>1$ this contradicts the count of ideals of norm at most $X$ (section 15.7).
7. **Independence.** A relation $\sum v_iP_i=O$ would give $\sum t_i^2v_i^2\ll_rR\sum v_i^2$, against $t_i^2/R\to\infty$ (proof of Theorem 15.1).

### Chapter 16, applications (pp. 889-892)

- **Corollary 16.1.** $-\displaystyle\sum_{p^j<e^T}\frac{A(p^j)\log p}{p^j}(T-j\log p)=\frac{\ralg}2T^2+\Bigl(\log\frac{2\pi}{\sqrt N}+\gamma\Bigr)T+O_E(1)$.
- **Example 16.2.** $y^2=x^3-34^2x$ at $p=5$: eight points, $A(5)=-2$, and $A(25)=-6$.
- **Corollary 16.3.** Ranks of sign components for twists. $\rank E(K)=\ord_{s=1}L(E/K,s)$ for multiquadratic $K/\QQ$.
- **Corollary 16.5, Selmer coranks.** For every prime $\ell$ and $K=\QQ$ or multiquadratic, $\corank\Sel_{\ell^\infty}(E/K)=\rank E(K)=\ord_{s=1}L(E/K,s)$.
  This is where finiteness of $\Sha$ is used.
- **Corollary 16.7, Tunnell.** For $n$ squarefree put $(m,t)=(n,2)$ if $n$ is odd and $(n/2,4)$ if $n$ is even, and
  $R_u=\#\{(x,y,z)\in\ZZ^3:x^2+ty^2+uz^2=m\}$. Then $n$ is congruent if and only if $R_8=2R_{32}$. No hypothesis.
- **Example 16.8.** $n=34$: $R_8=8$ and $R_{32}=4$. The point $(-2,48)$ gives the triangle $24,\ 17/6,\ 145/6$.
- **Corollary 16.9 (p. 892).** A terminating algorithm computes the rank, the torsion points, and a basis of the free quotient. No
  running time is given.

Numbering: corollary and example numbers other than 16.1 and 16.9 were obtained by following the shared counter in the LaTeX source.

## 3. Finiteness of $\Sha$ [`openai-sha`]

606 pages, 2026-12-19. Parts begin on pp. 16, 72, and 166.

- **Theorem 1.1 (p. 1).** $\Sha(A/k)$ is finite for every abelian variety $A$ over a number field $k$.
- **Definition 1.2 and (1.1) (p. 2).** $0\to A(k)/n\to\Sel_n(A/k)\to\Sha(A/k)[n]\to0$.
- **Lemma 1.3 (p. 3).** Reduction to geometrically simple, principally polarized $A$.
- **Corollary 1.10 (section 1.5, p. 14).** A torsor under $A/k$ has a rational point if and only if its Brauer-Manin set is
  nonempty. If it is everywhere locally soluble of period $m>1$, a single algebraic Brauer class obstructs, with the sum of invariants equal to $1/m$.

### Proof spine (intro, pp. 3-12)

1. Take $\xi\in\Sha(A/k)$ of large order $M$, and the multiples $0,\xi,\dots,(n-1)\xi$ with $n=2^{m_0}$. Each nonzero difference has order at least $M/n$ (p. 5).
   A cube indexes the multiples by binary digits (Figure 2).
2. A prime $p$ that splits completely in $k$, with $P=\log p\sim(\log M)^{1/102}$ and $m_0=\lfloor P^{100}\rfloor$ (p. 5).
3. Points $a_i$ on torsors of class $2^{i-1}\xi$ reduce to a local origin plus torsion in $\Gamma=A[D]$. These give a label $q_v(u)$ to each vertex at each place $v\mid p$ (p. 6).
4. **Definition 1.5 (p. 7).** The joint law and the pairing of two flags. Three distinct lines in a plane have no joint law.
5. **Definition 1.6 (p. 8).** The mean flag $Z_e$ and the increment $\delta_e=\langle Z_e,F[x,z,b]\rangle-\langle Z_e,F[x,z]\rangle$ on revealing one digit $b$.
6. **Upper bound (p. 9).** Packing (Theorem 4.4) gives two vertices with nearby flags. Theorem 22.2 gives
   $\abs{\delta_e}\le(2+11/P)\max(1,\log\abs\Gamma)\dfrac{\log r}{m_0\log2}\le P^{-4}$ for some $e\ne0$.
7. **Lower bound (pp. 6, 9-12).** Because the period is large, a low-height point $H_{e,\tau}$ on the torsor $T_e$ has conjugates reducing to
   both $s_e$ and $s_e+\tau$, each with frequency at least $f=P^{-2/5}$, and $\hhat(H_{e,\tau}-t_e)\ll1+Pf^{1+1/g}$ (Proposition 2.4). Repeated
   use with independent digits gives $\delta_e\ge c_{A,k}/P$ for every $e\ne0$.
8. **Contradiction (1.3), p. 8.** $c_{A,k}/P\le\delta_e\le P^{-4}$ fails for large $P$.

General tools reused by the rank paper: Theorem 4.4 (packing), Theorem 17.5 (interpolation), and Theorem 18.5 (packing, simultaneous form). Theorem 21.3 constructs the mean flags. The proof uses no
information about the L-function of $A$.

## 4. The elliptic Riemann hypothesis [`openai-elliptic-rh`]

988 pages, 2026-12-19.

- **Theorem 1.1 (p. 1).** Every zero of $\Lambda(E,s)$ has real part 1, for every $E/\QQ$.
- **Theorem 1.3 (p. 2).** For $m\ge1$, all zeros of the completed L-function of $\Sym^mE$ have real part $(m+1)/2$. Outside Lean.
- **Corollary 1.4 (p. 3).** $-\displaystyle\sum_{p^j\le e^x}(x-j\log p)(\log p)p^{-j/2}b(p^j)=\frac{\ran}2x^2+\Bigl(\log\frac{2\pi}{\sqrt N}+\gamma\Bigr)x+O_E(1)$, with
  $b(p^j)=p^{-j/2}A(p^j)$.
- **Theorem 1.10.** At finite width $L$, the degree satisfies $0\le-d_L-\ran\ll_E1/L$.

### Proof spine (intro)

1. Use the shape of the proof over finite fields: positivity on $C\times C$ bounds intersections of Frobenius graphs. Over $\QQ$ there is no such
   surface. The paper keeps one copy, with bundles and evaluation maps on it, and calls the result synthetic intersection theory.
2. Frequencies are $e^x$ with $x$ real. Examples 1.5 (p. 6) and 1.6 (p. 8).
3. The target is the uniform bound (1.2): $S_h(d)=\sum\dfrac{\log p}{p^j}a_{p,j}(h-\abs{d-j\log p})_+=O_{E,h}(1)$.
4. The Laplace transform (1.3) of $S_h$ is $-(2\sinh(hz/2)/z)^2\,\dfrac{L'}L(E,1+z)$. Boundedness excludes zeros with $\Re s>1$. The functional equation gives
   the rest.
5. A global height inequality bounds a degree below. Local intersections bound the same degree above. Varying a sign makes the bound
   two-sided.

Named steps in the paper's own guide: Theorem 2.34 (product formula for intersections), 3.5 (adelic comparison for tensors), 4.41 (simultaneous control of ranks,
heights, and reductions), 5.29 (a category realizing the arithmetic lattices), 9.1 (phase and Frobenius rotation), 9.46 (saving in degree at each prime power), 10.19 (global degree bound from symmetry), 11.4
(uniform degree estimate for the central order), 11.17 (symmetric powers), and 12.3 (truncated Gaussian tests).

## 5. Tate for divisors and full BSD over function fields [`openai-tate`]

79 pages, 2026-12-19.

- **Main Theorem (p. 1).** For $Y$ smooth and proper over a finitely generated field of characteristic $p$, and $\ell\ne p$, the divisor cycle map is
  surjective onto Galois invariants. With $\ZZ_\ell$ coefficients when the field is finite.
- **Theorem 1.1 (p. 1).** Surfaces over finite fields: $-\ord_{s=1}\zeta(S,s)$ equals the Picard number.
- **Theorem 1.2 (p. 2).** For every abelian variety $A$ over a global function field $K$, $\Sha(A/K)$ is finite, including its $p$-primary part, $\ord_{s=1}L(A,s)=r$, and
  $$\lim_{s\to1}\frac{L(A,s)}{(s-1)^r}=\frac{\#\Sha(A/K)\,\Reg(A/K)}{\#A(K)_{\tors}\,\#A^\vee(K)_{\tors}}\;q^{\chi(B,\Lie\mathcal A)}\prod_vc_v.$$

### Four steps (pp. 2-7)

1. **Obstruction.** A Tate class outside the span of divisors gives Brauer classes $b_t$ with $\mathrm{ord}(b_t)=\ell^{t-i+1}$, which tends to infinity.
2. **Rank drop.** A nonzero Brauer class prevents two twisted bundles from both having sections on a thickened cross (Lemma 5.5). The matrix $T(x,j)$ has rank
   fraction at least $1-t^{-10}$ if $j=x$ and at most $1-\delta$ if $j\ne x$ (p. 5).
3. **Amplification.** A tensor product of $r\sim t^2$ copies has rank fraction at least $1-rt^{-10}$ if $j=x$, and the wrong guesses sum to at most $\ell^t(1-\delta)^r\to0$. Figure 1.3: adding 3
   modulo 5, with $1/2$ falling to $1/32$ and the sum falling from 2 to $1/8$.
4. **Algorithm.** The weighted shifts add one label to another, and three additions exchange two labels. A pencil joins the surface to a Hermitian surface with trivial Brauer image, so each block
   needs only $O(\log t)$ bits to specify against $t\log_2\ell$ bits per label. This contradicts Lemma 2.12, a communication lower bound from the
   asymptotic spectrum.

From divisors to BSD: section 13, p. 62. The Main Theorem: section 14, p. 74.

## 6. Arithmetic tensor geometry [`openai-atg`]

104 pages. Release edition 2026-12-11. The title page is dated 2026-12-09.

- Tensor factors sit at points of the plane. A shared index of size $D$ costs half the perimeter of the convex hull of its sites times $\log_2D$.
- **Theorem 1.1 (pp. 2-3), Planar spectral functionals and a two-error bound.** A product $Y$ of shared indices is written $Y=Z+G+L$. The entries of $Z$
  lie in $2^{-b}\ZZ$ and those of $G$ in $2^q\ZZ$, while $L$ is small in Frobenius norm. So $q$ counts bits of congruence, and $b$ bounds the number of
  denominator bits. If $\alpha+\beta<1$, then (1.1):
  $(1-\alpha-\beta)(P(Y)-P(Z))\le(\alpha+\beta)\operatorname{diam}(S)\log D_Y+\Delta(S)\log3$, with $\alpha=\log(1+3\norm L_F/\norm Y_F)$ and
  $\beta=b/(b+q)$. Here $D_Y$ counts all entries of $Y$. The norm of $G$ can be arbitrarily large.
- **Corollary 1.2.** If $Y^{\otimes n}=Z_n+G_n+L_n$ with $b_n/q_n\to0$ and $\norm{L_n}_F/\norm Y_F^n\to0$, then $\liminf_nP(Z_n)/n\ge w(Y)$. For a unit equilateral triangle, copying $n$ bits at
  all three vertices needs at least $3n/2-o(n)$ bits of wire capacity in some summand.
- **p. 3.** An example that cut ranks do not detect.
- **Theorem 2.1 (p. 6).** Rank under a small error and a divisible error.
- **Theorem 5.8.** Used by the rank paper. **Theorem 8.1.** Each error treated separately. **Definition 16.1, Theorems 16.4 and 16.7 (p. 75).** Certificates, and transfer
  to number fields by the trace.

## 7. Euclidean geometry in the asymptotic spectrum [`openai-etg`]

86 pages, 2026-11-24. Parts begin on pp. 7, 29, and 54.

- **Theorem 1.1 (p. 2), Euclidean prices.** Over any field, a wire between $u$ and $v$ costs $\norm{u-v}$, and $H(\Delta_S(q))=W(S)\log_2q$, where
  $W(S)=\sqrt{2\pi}\,\EE\max_{s\in S}\langle g,s\rangle$. For planar sites $W(S)$ is half the perimeter of the hull.
- **Figure 1 (p. 2).** On a triangle of perimeter $P$, one common bit costs $P/2$ and three independent bits cost $P$.
- **pp. 2-3.** Two wires across a square have cut ranks $(2,1)$ and $(1,2)$. The geometric mean is $\sqrt2$ for each and 3 for the direct sum, but additivity would give
  $2\sqrt2$. So this average is not a spectral point.
- **Theorem 1.2 (p. 3).** Spectral flats of every finite dimension exist over every field. The proof is by contradiction from a largest flat, through compression of wire
  networks.
- **Later.** Theorem 3.1 (inserting a site), Theorem 4.3 (nonpositive curvature), Proposition 5.2 (copying a label), and Theorem 5.3 (the shared-label formula is forced).

## 8. The exact formula in low Selmer corank [`openai-low-corank`]

94 pages, 2026-10-07. An earlier version is dated 2026-10-03.

- **Theorem 1.1 (p. 3).** If $\corank\Sel_{q^\infty}(E/\QQ)=s\in\{0,1\}$ for some prime $q$, then $\ralg=\ran=s$, $\Sha(E/\QQ)$ is finite, and
  $$\frac{L^{(s)}(E,1)}{s!}=\frac{\Omega_E\,\Reg_E\,\#\Sha(E/\QQ)\,\prod_\ell c_\ell}{\#E(\QQ)_{\tors}^2}.\qquad(1.2)$$
  There is no further hypothesis.
- **New content.** The valuation at odd primes. The discrepancy (1.3) is $v_p$ of the quotient that should equal $\#\Sha$, minus $v_p(\#\Sha)$.
- **Inputs.** The Selmer converse at every prime [`openai-selmer-converse`] and a formula for the 2-primary part.
- **Normalization.** The regulator uses $\lim4^{-n}h_x([2^n]P)$, twice the $\hhat$ of the rank paper. See `NOTATION.md`.

**What this leaves open.** After sections 2 and 3, $\Sha(E/\QQ)$ is finite and $\ran=\ralg$ for all $E/\QQ$, so both sides of (1.2) are defined in every rank. Their equality is
proved only for rank 0 and 1.

## 9. How the results depend on one another

| Result | Uses | Does not use |
| --- | --- | --- |
| Elliptic RH | Arithmetic lattices, adelic comparison, arithmetic tensor geometry, and RH for Dedekind zeta functions through its inputs | Finiteness of $\Sha$ |
| Finiteness of $\Sha$ | Packing of flags, interpolation, and RH for Dedekind zeta functions for auxiliary fields | The L-function of $A$ |
| $\ralg\le\ran$ | Elliptic RH paper (Cor 1.4, Thm 12.3, Prop 9.23), $\Sha$ paper (Thms 17.5 and 18.5) | Finiteness of $\Sha$ |
| $\ran\le\ralg$ | Elliptic RH paper (Thms 9.1 and 11.4), $\Sha$ paper (Thm 4.4) | Finiteness of $\Sha$, and $\ralg\le\ran$ |
| Selmer corank equals $\ran$ | Rank equality and finiteness of $\Sha$ | |
| Function-field BSD | Tate for divisors, communication lower bound | The number field papers |
| Low-corank formula | Selmer converse, 2-primary formula, October 2026 | The December papers |

## 10. Lean scope [`openai-lean-386`]

The scope note `lean/docs/386.md` lists these Comparator statements. Yaml lines refer to `lean/formalization.yaml`.

| Statement | Challenge file and lines | Yaml line |
| --- | --- | --- |
| Rank conjecture over $\QQ$ | `ComparatorChallenges/BSD.lean#L53-L56` | 1200 |
| $\Sha(E/\QQ)$ finite | `ComparatorChallenges/ShaFiniteness.lean#L74` | 2104 |
| $\Sha(A/K)$ finite | `ComparatorChallenges/ShaAV.lean#L126-L127` | 2100 |
| Full BSD, function fields | `ComparatorChallenges/FunctionFieldBSD.lean#L721-L748` | 1584 |
| Tate, $\QQ_\ell$, dimension at most 2 | `ComparatorChallenges/TateDivisorsSurface.lean#L327-L334` | 2224 |
| Tate, $\ZZ_\ell$, dimension at most 2 | `ComparatorChallenges/TateDivisorsSurface.lean#L339-L346` | 2228 |

Declarations, in the same order:

1. `WeierstrassCurve.Affine.Rat.weakBSD` in `OAI/NumberTheory/BSD/WeakBSD.lean`
2. `WeierstrassCurve.Affine.Rat.finite_tateShafarevich` in `OAI/NumberTheory/ShaFiniteness/Comparator.lean`
3. `SAV.AbVar.finite_tateShafarevich` in `OAI/NumberTheory/ShaAV/Comparator.lean`
4. `OAI.ArithmeticGeometry.FunctionField.Comparator.birch_swinnerton_dyer` in `OAI/AlgebraicGeometry/FunctionFieldBSD/Comparator.lean`
5. `OAI.ArithmeticGeometry.FunctionField.Comparator.tate_divisors_surface` in the same file as item 4
6. `OAI.ArithmeticGeometry.FunctionField.Comparator.tate_divisors_surface_integral` in the same file as item 4

**In the Lean scope, without a row of their own.** The elliptic Riemann hypothesis, proved "as part of the rank argument", and the equality of $p$-primary Selmer
corank and Mordell-Weil rank for abelian varieties over number fields.

**Outside the scope of family 386.** Symmetric powers, and the Tate conjecture for divisors beyond dimension two or over finitely generated fields.

**Family 382** (`lean/docs/382.md`). The general tensor bounds of arithmetic tensor geometry and the adelic comparison have no Comparator statement.

**Family 379** (`lean/docs/379.md`). The finite-dimensional Euclidean theorem is formalized, at `lean/OAI/LinearAlgebra/SpectralBooks/SpectralFlatLaw.lean#L98-L104`. The extension to infinite-dimensional Hilbert space is
not.

**Independent run.** `sources/bsd/sutherland_verification_notes.md` reports that 48 checks passed across the 6 challenges, on isolated machines and with the three standard axioms only. Before the page is published, add the link,
the exact date, the commit, and the tool version.
