# Outline: The Birch and Swinnerton-Dyer Conjecture

Twelve chapters in four parts. The reader knows undergraduate mathematics: groups, linear algebra, complex functions
at the level of a first course, and modular arithmetic. Results that predate the 2026 papers get a statement, the
intuition, and a pointer. The 2026 arguments get the space.

Source tags such as [BSD Thm 1.2, p. 2] refer to `notes/source-digest.md`, which holds the exact statements.
Figure slugs refer to `notes/figure-brief.md`. There are twenty figures.

## The claim of the page

1. The official problem asks for one equality, $\ralg=\ran$, for every elliptic curve over $\QQ$. The OpenAI manuscript of
   2026-12-19 proves it, and the statement is checked in Lean.
2. The refined formula for the leading coefficient over $\QQ$ is a stronger statement. It is proved when the Selmer
   corank is 0 or 1. **It is open in rank two or more.**
3. Over global function fields both statements are proved for every abelian variety.

These three sentences appear in this order in the opening of the page, in chapter 04, and in chapter 12.

## The logic of the 2026 proof, stated once

The three theorems over number fields share tools. They do not form a chain.

- The rank equality is two inequalities, proved independently. **Neither proof uses finiteness of $\Sha$** [BSD p. 11].
- The rank paper takes from the elliptic RH paper its arithmetic lattices, its restriction families, the triangular
  average, and the bound $T_L=\ran+O_E(1/L)$.
- The rank paper takes from the $\Sha$ paper two general tools, simultaneous interpolation and packing of flags.
- The $\Sha$ paper needs no information about the L-function of $A$.
- Selmer corank equals rank follows from finiteness of $\Sha$. Combined with the rank equality it gives
  $\corank\Sel_{\ell^\infty}(E/\QQ)=\ord_{s=1}L(E,s)$ [BSD Cor 16.5].

Every chapter of Part III keeps this picture. No sentence may say that finiteness of $\Sha$ implies the rank equality.

---

## Part I. Elliptic curves and their two counts

### 01-rational-points. A group made of chords

- **Question.** How can finitely many rational points generate infinitely many?
- **Path.** Rational points on a line and on a conic, and why a cubic is different. The chord-tangent law on
  $y^2=x^3-16x+16$ with $P=(0,4)$: $2P=(4,4)$, $3P=(-4,-4)$, $4P=(8,-20)$. Mordell's theorem
  $E(\QQ)\cong\ZZ^{\ralg}\oplus E(\QQ)_{\tors}$, by weak Mordell-Weil and heights. The height as a squared length, so that
  $E(\QQ)$ modulo torsion is a lattice in $\RR^{\ralg}$.
- **Definitions.** Elliptic curve, group law, rank, torsion, canonical height, height pairing.
- **Old results, cited.** Mordell 1922, Weil 1929, Silverman VIII.
- **Figures.** `bsd-chord-tangent-lab`, `bsd-height-lattice`.
- **Hands over.** The rank is the dimension of a Euclidean space. Chapter 10 needs an orthonormal basis of it.
- **Warning block.** Mordell's proof does not compute the rank. Nothing bounds the search for generators.

### 02-counting-mod-p. The second count

- **Question.** What does a curve look like modulo a prime, and how far can its count stray from $p+1$?
- **Path.** Count by quadratic residues. $a_p=p+1-\#E(\FF_p)$. Hasse's bound $\abs{a_p}\le2\sqrt p$ from Frobenius as an
  endomorphism of degree $p$. The angle $\theta_p$ and $A(p^j)=2p^{j/2}\cos(j\theta_p)$. Worked example from the source:
  $y^2=x^3-34^2x$ at $p=5$ has 8 points, so $A(5)=-2$ and $A(25)=(-2)^2-2\cdot5=-6$ [BSD Example 16.2].
- **Definitions.** Good and bad reduction, trace of Frobenius, Frobenius angle.
- **Figures.** `bsd-point-count-mod-p`, `bsd-hasse-circle`.
- **Hands over.** The recurrence $a_{j+2}=2\cos\theta_p\,a_{j+1}-a_j$ for normalized traces, which returns in chapter 10 as the
  correlation of flags.

### 03-l-function. All primes in one function

- **Question.** How can all the counts be stored in one function, and why does it make sense at $s=1$?
- **Path.** The Euler product, convergent for $\Re s>3/2$. At $s=1$ the reciprocal factor at $p$ is $\#E(\FF_p)/p$, but the
  product does not converge there. Modularity supplies the continuation and $\Lambda(E,s)=\varepsilon\Lambda(E,2-s)$. The sign
  fixes the parity of the order at $s=1$.
- **Definitions.** Conductor, complete L-function, sign, center.
- **Old results, cited.** Wiles 1995, Taylor-Wiles 1995, Breuil-Conrad-Diamond-Taylor 2001.
- **Figures.** `bsd-euler-product`, `bsd-l-near-one`.
- **Warning block.** Substituting $s=1$ in the Euler product is a heuristic, not a definition.

---

## Part II. The conjecture and the rank-one wall

### 04-the-conjecture. What was conjectured, in two strengths

- **Question.** Which statement is the prize problem, and which statement is stronger?
- **Path.** The computations of the 1960s: $\prod_{p\le x}\#E(\FF_p)/p$ against a power of $\log x$. The rank conjecture as Wiles
  states it. The refined formula
  $$\frac{L^{(r)}(E,1)}{r!}=\frac{\Omega_E\,\Reg_E\,\#\Sha(E/\QQ)\,\prod_p c_p}{(\#E(\QQ)_{\tors})^2}.$$
  Each factor read as a volume or a count. Goldfeld's theorem: the product asymptotic implies the rank equality and
  also the Riemann hypothesis for $L(E,s)$, so it is stronger than the official problem.
- **Example thread.** Conductors 11, 37, 389, and 5077, with ranks 0, 1, 2, and 3.
- **Figures.** `bsd-rank-slope`, `bsd-leading-term-ledger`.
- **Used block.** Congruent numbers and Tunnell's criterion, stated here and settled in chapter 12.

### 05-selmer-and-sha. The gap between local and global

- **Question.** Why is the rank hard to compute, and what does $\Sha$ measure?
- **Path.** Halving a point leads to auxiliary curves (torsors). Those with points over every completion form the Selmer
  group, which is finite and computable. Those with local points and no rational point give $\Sha$. The exact sequence
  $$0\to E(\QQ)/n\to\Sel_n(E/\QQ)\to\Sha(E/\QQ)[n]\to0.$$
  Passing to $n=\ell^k$ gives $s_\ell=\ralg+\corank_{\ZZ_\ell}\Sha[\ell^\infty]$. So finiteness of $\Sha$ makes every $s_\ell$ equal to the rank.
- **Definitions.** Torsor, period, local condition, Selmer group, $\Sha$, corank.
- **Figures.** `bsd-selmer-descent`.
- **Warning block.** $s_\ell=\ralg$ says nothing about $\ran$. The analytic side enters only through a separate theorem.

### 06-rank-one-wall. What was known for 40 years

- **Question.** Why did the proof for order 0 and 1 stop there?
- **Path.** Coates-Wiles for complex multiplication. Heegner points: Gross-Zagier gives $L'(E/K,1)$ as a multiple of
  $\hhat(y_K)$. Kolyvagin turns a nontorsion $y_K$ into an upper bound for the rank and into finiteness of $\Sha$. With a
  nonvanishing theorem for twists this settles $\ran\le1$. Then the wall: if $\ran\ge2$, then $L'(E/K,1)=0$ for every admissible
  $K$, so every Heegner point in this construction is torsion [BSD section 1.2].
- **Also.** Selmer converses, and the companion paper on Selmer coranks 0 and 1 (details in chapter 12).
- **Figures.** `bsd-rank-one-wall`.
- **Hands over.** One canonical point cannot produce two independent ones. The new proof does not construct a canonical
  point. It counts directions.

---

## Part III. Arithmetic tensor geometry and the 2026 proof

### 07-tensor-geometry. What it costs to share a label

- **Question.** How can an inequality about tensors constrain an arithmetic object?
- **Path.** (a) Restriction, direct sum, and tensor product, and Strassen's spectral points. (b) The Euclidean theorem: a shared bit
  on a set $S$ costs its normalized mean width, so a triangle costs half its perimeter while three separate wires cost the
  whole perimeter [ETG Thm 1.1]. (c) Why averaging ranks over cuts is not enough: two values $\sqrt2$ against 3. (d) The
  arithmetic version: the lower bound survives an approximation with two errors, one small in norm and one divisible by a
  high power of 2 [ATG Thm 1.1]. (e) Flags, their joint law and pairing, and the common quotient of two
  evaluations: $u$ and $u+pv$ agree modulo $p$ [BSD Def 1.6].
- **Definitions.** Spectral point, price, mean width, flag, joint law, common quotient, arithmetic degree.
- **Figures.** `bsd-mean-width`, `bsd-common-quotient`.
- **Pattern to name.** Assume a forbidden object, build from it something too cheap, and contradict a lower bound.
- **Honest compression.** The spectral flats are quoted with a sketch of the contradiction argument. The chapter says so.

### 08-elliptic-rh. Every zero of $L(E,s)$ on the line

- **Question.** How can a height inequality exclude a zero?
- **Path.** Over $\FF_p$, intersect graphs of Frobenius on $C\times C$. Over $\QQ$ there is no such surface, so the paper keeps one
  copy and records sections and evaluation maps on it. Frequencies $s=e^x$ replace the powers $p^i$. Overlapping two
  windows of length $L$ gives the weight $(L-\abs u)_+$. A global height inequality bounds a degree from below, local
  intersections bound the same degree from above, and varying a sign makes the bound two-sided. The
  result is a uniform bound on a weighted prime-power sum [RH (1.2), (1.3)], whose Laplace transform rules out zeros
  with $\Re s>1$. The functional equation reflects this to $\Re s<1$.
- **Statement.** [RH Thm 1.1, p. 1]. Symmetric powers [RH Thm 1.3, p. 2] are proved in the paper and lie outside Lean.
- **Output for chapter 10.** $T_L=\ran+O_E(1/L)$ from [RH Cor 1.4, p. 3].
- **Figures.** `bsd-zero-line-explorer`.

### 09-sha-is-finite. No class of large order

- **Question.** How can a torsor with points everywhere locally be shown to have bounded order?
- **Path.** Finite $\Sha[n]$ is classical, so an infinite $\Sha$ would contain classes of arbitrarily large order $M$. Take $n=2^{m_0}$
  multiples of one such class. Reductions of points on the torsors label each multiple by torsion, and the labels give
  flags. **Upper bound:** packing finds two different multiples with close flags, so $\abs{\delta_e}\le P^{-4}$ for some $e\ne0$.
  **Lower bound:** the large period forces low-height points whose conjugates hit two prescribed marks modulo $p$, so
  $\delta_e\ge c_{A,K}/P$ for every $e\ne0$. For large $P$ the two are incompatible [Sha (1.3), p. 8].
- **Statement.** [Sha Thm 1.1, p. 1], for every abelian variety over a number field.
- **Consequence.** $\corank\Sel_{\ell^\infty}(A/K)=\rank A(K)$ for every prime $\ell$.
- **Figures.** `bsd-sha-two-bounds`.
- **Warning block.** The proof is by contradiction and gives finiteness. It does not give the order of $\Sha$.

### 10-rank-equals-order. Two inequalities

- **Question.** How does each side bound the other?
- **First half: points force zeros,** $\ralg\le\ran$ [BSD Thm 1.2]. Take $m=\ralg$ orthonormal directions. Translate flags of
  sections by $t$ in each direction. The rows give $2m\le\mathcal W$ and the columns give $\mathcal W\le m+\mathcal Q$, so $\mathcal Q\ge m$. The
  mean of $\mathcal Q$ is $T_L$, because the common quotient contributes $\log p/p^{j/2}$ and the Frobenius recurrence
  contributes $p^{-j/2}A(p^j)$. By chapter 08, $T_L\to\ran$.
- **Second half: zeros force points,** $\ran\le\ralg$ [BSD Thm 1.3]. (1) The order $r=\ran$ enters a dimension count as $w_1w_2-r\abs q^2$.
  (2) A second-moment estimate shows that a Gram matrix has the full rank $4r$, which gives $r$ orthonormal directions.
  (3) Translation in each direction nearly returns to the origin at one prime. (4) At other primes $\ell$, the relation
  $u(Z)=u(Z)^\ell$ and the divergence of $\sum(\log\ell)/\ell$ force a kernel supported at one point $P_i$. (5) Splitting of
  primes shows that $P_i$ is rational. (6) Orthogonality shows that $P_1,\dots,P_r$ are independent.
- **Statement.** [BSD Thm 1.1, p. 1].
- **Figures.** `bsd-height-versus-count`, `bsd-gram-directions`, `bsd-proof-map`.
- **Aside.** An existence proof. It does not give a formula for the points, as Heegner points do in rank one.

---

## Part IV. Verification, function fields, and the leading-term frontier

### 11-function-fields. Where the full formula is a theorem

- **Question.** What changes when $\QQ$ is replaced by the function field of a curve over $\FF_q$?
- **Path.** An elliptic curve over $\FF_q(B)$ is a surface over $\FF_q$. Points become curves on the surface, $\Sha$ becomes a Brauer group,
  and the rank equality becomes the Tate conjecture for divisors. The four steps of the proof: a
  nonalgebraic class gives Brauer classes of growing order, a nonzero Brauer class lowers a rank, tensor powers amplify
  the drop, and the resulting algorithm exchanges two messages too cheaply [Tate pp. 2-7]. Then the full formula for every
  abelian variety, with the $p$-primary part of $\Sha$ included [Tate Thm 1.2, p. 2].
- **Figures.** `bsd-tensor-amplifier`.
- **Compare.** Chapter 09 uses the same translation idea, but detects one digit instead of exchanging two messages.

### 12-verification-and-frontier. What is checked, and what is open

- **Verification.** What a Comparator statement is: a short trusted statement that a large Lean proof must match. The six
  rows in five files [Lean 386]. The results in the Lean scope without a row of their own (elliptic RH, and Selmer corank equals rank). The results outside Lean (symmetric powers, and
  Tate for divisors beyond dimension two). Sutherland's report of 48 passed checks out of 48 and the three standard
  axioms, from the note on file. The link to the log is still missing.
- **Status sentence.** "The manuscripts were released on 2026-12-19 as raw research results. The listed statements are
  checked in Lean. Peer review is beginning, and the Clay rules ask for publication and a two-year waiting period."
- **Consequences.** Tunnell's criterion without a hypothesis [BSD Cor 16.7]. A terminating algorithm for the rank, the torsion, and a basis of $E(\QQ)$
  [BSD Cor 16.9, p. 892]. Selmer coranks [BSD Cor 16.5].
- **The leading coefficient.** Proved for Selmer corank 0 and 1 at one prime [Low corank Thm 1.1, p. 3]. Open over $\QQ$ in rank
  two or more, although both sides are now known to be well defined, with $\Sha$ finite and the order equal to the rank.
- **Figures.** `bsd-check-matrix`, `bsd-scope-map`.
- **Last line of the page.** The question that remains is a number, not an order of vanishing.

---

## Figure allocation

| Chapter | Figures |
| --- | --- |
| 01 | `bsd-chord-tangent-lab`, `bsd-height-lattice` |
| 02 | `bsd-point-count-mod-p`, `bsd-hasse-circle` |
| 03 | `bsd-euler-product`, `bsd-l-near-one` |
| 04 | `bsd-rank-slope`, `bsd-leading-term-ledger` |
| 05 | `bsd-selmer-descent` |
| 06 | `bsd-rank-one-wall` |
| 07 | `bsd-mean-width`, `bsd-common-quotient` |
| 08 | `bsd-zero-line-explorer` |
| 09 | `bsd-sha-two-bounds` |
| 10 | `bsd-height-versus-count`, `bsd-gram-directions`, `bsd-proof-map` |
| 11 | `bsd-tensor-amplifier` |
| 12 | `bsd-check-matrix`, `bsd-scope-map` |

## Rules for chapter authors

- Every chapter opens with a `plain` block and closes with a `recap` block.
- A theorem block names its source, theorem number, and page. A `lean` block is used only for a declaration listed in
  the digest.
- Attribute a step to a paper only if the digest records it. If a step is missing there, read the paper and extend
  the digest first.
- Use `r` alone only where both ranks are equal or the text has said which one is meant.
