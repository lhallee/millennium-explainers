# Framing: what is ours and what is the sources'

This file records every analogy, simplification, and ordering that the page adds. A reader who compares the page with
the papers should find each difference listed here.

## Decisions that shape the page

1. **Two strengths, always separated.** The official problem is the rank equality. The leading-coefficient formula is a stronger
   statement. The page uses "the rank conjecture" for the first and "the leading-term formula" for the second, and
   never says "BSD is proved" without saying which.
2. **Shared tools, not a chain.** A first plan for Part III ran from the elliptic Riemann hypothesis to finiteness of $\Sha$ and
   then to the rank. The rank paper says on p. 11 that neither of its two proofs uses finiteness of $\Sha$. The page therefore presents
   three theorems that share a toolkit. The proof map in chapter 10 draws only dependencies that the papers state.
3. **RH before Sha before rank.** This is a teaching order. Chapter 08 introduces frequencies and the triangular weight, chapter 09
   introduces flags and packing, and chapter 10 needs all four.
4. **Function fields after the number field proof.** Historically and logically the function field case can come first. We place it in
   Part IV because it answers the question that chapter 10 leaves: where is the full formula a theorem?
5. **Confident about statements, exact about scope.** A statement with a Lean check is stated without hedging. Its status is given once, in chapter
   12, in one fixed sentence, and is not repeated as a disclaimer.

## Analogies that are ours

| Idea | Our picture | Where it breaks |
| --- | --- | --- |
| Rank | Number of independent directions in which one can walk on the curve | The walk is in $E(\QQ)\otimes\RR$, not along the drawn curve |
| Euler product at 1 | A running bet that each prime has more than its share of points | The product does not converge. The analogy ends at the slope |
| $\Sha$ | Locks that every local key opens and no global key does | The elements are torsors, and they form a group |
| Selmer group | A finite list of suspects that contains all real points | Some suspects are elements of $\Sha$, never points |
| Price of a tensor | Length of the cable needed to give several sites the same bit | A price is a logarithm of a spectral point, not a count of cable |
| Flag | A nested set of boxes with a score on each | Two flags always have a joint law. Three may have none |
| Common quotient | Two rulers that agree on every mark that is a multiple of $p$ apart | In the paper these are quotients of bundles of values |
| Packing | Many points in a room with few independent directions: two must be close | The room is a space of flags with nonpositive curvature, not a ball |
| Tensor powers | Repeating a noisy test until its error is negligible | Ranks multiply, not probabilities |
| Wall at rank one | One searchlight that goes dark when the order is two | It goes dark because a derivative vanishes for every admissible field |

The examples of cable, rulers, searchlights, and locks do not occur in the papers. The page introduces them with words
such as "picture" or "think of".

## Analogies that belong to the sources

- Graphs of Frobenius on $C\times C$ as the model for arithmetic intersections [BSD Example 1.5, RH section 1].
- Recovering a point from the plane of linear forms that vanish at it [BSD pp. 6 and 10].
- The first four multiples of a class as rows of a table, and the cube of multiples [Sha Figures 1 and 2].
- Adding 3 modulo 5 with rank fractions 1/2 and 1/32 [Tate Figure 1.3].
- A shared bit against three independent bits on a triangle [ETG Figure 1].
- Complexity as a refinement of the pigeonhole principle [Tate p. 3].

Chapters credit these where they appear.

## Example thread

- **Drawing curve:** $y^2=x^3-16x+16$, with $P=(0,4)$, $2P=(4,4)$, $3P=(-4,-4)$, and $4P=(8,-20)$. It is a model of the curve of conductor 37. Small
  integers make the chord law visible.
- **Rank ladder:** the curves of conductor 11, 37, 389, and 5077, with ranks 0, 1, 2, and 3. The numerical values in the figure brief were entered from
  standard tables and checked only for internal consistency. The figure author recomputes them before release.
- **Source example:** $y^2=x^3-34^2x$, with the point $(-2,48)$ and the triangle $24,\ 17/6,\ 145/6$ [BSD Examples 16.2 and 16.8]. It links chapters 02, 04, and 12.

## Compression notes

1. **Chapter 07** quotes the existence of spectral flats in every dimension and gives only the shape of the contradiction argument. The
   network compression in Parts II and III of the Euclidean paper is named, not explained.
2. **Chapter 08** presents one inequality in one direction, then says that a sign change gives the other. The construction of the
   category that holds the arithmetic lattices (Theorem 5.29 there) is described by its three operations: degree, restriction, and tensor
   product.
3. **Chapter 09** explains the case of a single digit $b\in\{0,1\}$, following the paper's Example 1.7. The proof needs many
   independent digits and base-$r$ expansions. The chapter says where they enter.
4. **Chapter 10, first half** suppresses the error terms in $2m\le\mathcal W\le m+\mathcal Q$, as the paper's own sketch does. The order of limits,
   first $L\to\infty$ and then $\lambda\to\infty$, is stated.
5. **Chapter 10, second half** describes the six steps with one picture for the second. Supersingular primes, complex multiplication, and
   the enlargement of the quaternion representation are mentioned in one sentence each.
6. **Chapter 11** proves the amplification step in full because it is elementary, and sketches the geometry of the pencil.

## Reconciling the brief with the sources

- **"Moment-ratio geometry."** This phrase does not occur in what we read of the two tensor papers. Chapter 07 and its figure use the
  paper's own notion, the normalized mean width, which is $\sqrt{2\pi}$ times the mean of a Gaussian maximum.
- **"Arithmetic height against spectral bound."** The figure shows the inequality $2m\le\mathcal W\le m+\mathcal Q$ of the rank paper, where
  $m$ comes from heights and $\mathcal Q$ is averaged into the prime-power sum $T_L$.
- **Six challenges.** The scope note lists six rows in five Lean files. The elliptic Riemann hypothesis and the Selmer corank statement are described as proved in Lean, but have no row.
- **48 of 48.** The record on file is `sources/bsd/sutherland_verification_notes.md`. It reports 48 checks passed across the six Comparator
  challenges on isolated machines, in December 2026. It gives no names for single checks and no count per challenge, so the 6 by 8 grid of
  Figure 12.1 is our layout, and the figure says so. The link to the public log is not on file.
- **Axioms.** The same record reports that the proofs use only `propext`, `Classical.choice`, and `Quot.sound`, and that the solution proofs
  contain no `sorry`. Chapter 12 lists these axioms and cites the log. The local `formalization.yaml` has no axiom fields, so the log is the
  only source for this statement.

## Sentences to avoid

- "BSD is solved." Say "the rank conjecture is proved" and name the paper.
- "Finiteness of $\Sha$ gives the rank equality." It gives equality of rank and Selmer corank.
- "The formula is proved for rank 0 and 1" without the hypothesis. The theorem assumes Selmer corank 0 or 1 at one prime. After the rank
  and $\Sha$ theorems this is equivalent to rank 0 or 1, and chapter 12 explains the step.
- "The algorithm is efficient." The paper proves that it terminates and gives no running time.
- "Peer reviewed" or "accepted". Neither is known on 2026-12-22.
