---
id: compression-history
title: "Compression and history: From seventeen million lines to seven boxes"
part: 4
summary: Follow one proof through five sizes, see what compression means for a reader, and record what has been checked, by whom, and what is still not understood.
needs: [assembly]
---

::: plain
The first complete version of this proof was about 17 million lines of computer code. The version told on this page fits in your head as seven ideas. This chapter explains how it got from one to the other, what has been checked along the way, and what the proof still does not tell us.
:::

Nothing in this chapter is needed for the proof. It is about the proof as an object that people have to read, check, and understand. We describe the steps of the compression and make the word precise with one definition. Then we list the checks with the names of those who report them, compare the proof with another manuscript released on the same day, and end with the questions that stay open.

## The same proof at five sizes {#cph-ladder}

On 2026-11-20 Levent Alpöge announced a proof found with the AI system Claude, together with a formal version in the proof assistant Lean [@alpoge-note; @alpoge-lean]. Lean is a programming language in which a program can be a proof, and a small program called the *kernel* checks every step [@moura2021lean4]. The archive holds 175,187 files and about 17 million lines [@rubinstein-2026]. No person can read that. It took a series of rewrites to bring it to a human size.

| Version | Size | Unit |
| --- | ---: | --- |
| first archive | 17,000,000 | lines of Lean |
| readable edition | 300,000 | lines of Lean |
| compact edition | 76,000 | lines of Lean |
| the same, as a graph | 29,836 | declarations |
| detailed proof | 113 | theorems |
| roadmap | 7 | boxes |

The first two rewrites are formal. The readable edition is about 57 times shorter than the archive, and the compact edition is about 224 times shorter [@grh-lean]. Much of the gain comes from proving general facts once instead of many times, and some steps are proved in a different way. So the ladder does not only change the wording. The editions share the plan and the five final statements, but not every lemma.

The next steps were taken by Zhou and coauthors, who started from the compact edition [@zhou-2026]. A Lean project is a graph. Its 29,836 *declarations*, which are its definitions and theorems, are joined by 505,133 arrows that say which one uses which. From this graph they extracted 113 theorems that carry the argument. These are arranged in 10 levels, with the final theorem at the top and its ingredients below. The top of the tree has four branches with 1, 26, 18, and 67 theorems, which together with the root make 113. Finally, the whole plan was written as a roadmap of seven boxes in 650 words.

:::: figure {#f-rh2-compression-zoom viz="rh2-compression-zoom" height="500"}
The same proof shrinks from about 17 million lines to 76,000, then to 113 theorems, and then to seven ideas a person can hold at once. The squares are to scale. The placement of the nodes is ours.

```vizspec
Purpose: Let the reader feel the size of each version, and see that the last steps change the kind of unit and not only its number.
Scene: A dense square of dust for 17 million lines, with one dot for each 1,000 lines. Beside it are squares to the same scale for 300,000 and 76,000 lines. Then a radial tree of 113 nodes in four branches of 1, 26, 18, and 67 around a root. At the center are seven glowing nodes.
Controls: One zoom slider from the first archive to the seven boxes. Tap a node to light its branch. A reset button.
Motion: The view zooms from the dust into the smaller squares. When the unit changes from lines to theorems, the squares dissolve and the nodes appear as circles.
Reader takeaway: The proof did not only get shorter. Its units got larger, until few enough remained to be held in mind.
Data: 17,000,000, 300,000, and 76,000 lines. 113 theorems with branch sizes 1, 26, 18, and 67. Seven boxes. Node placement is ours.
```
::::

Here are the seven boxes, with the places where this page treats them.

1. *Short forms.* The lifted family is short and nearly integral ([[t-rh2-short]]).
2. *Enough forms.* The family is large, and its members are independent ([[t-rh2-enough]]).
3. *Integral forms are long.* A large integral family cannot be short ([[t-rh2-long]]).
4. *The comparison.* The main terms cancel, and a bound for the remainder is left ([[t-rh2-main]]).
5. *The number of layers.* The chain can have about $\sqrt x$ lifts and no more ([[asm-half]]).
6. *Back to the count at $x$.* The remainder is a prime error ([[t-rh2-remainder-bound]]).
7. *One side is enough.* An upper bound for the prime error excludes zeros ([[t-rh2-criterion]]).

## Compressing for a reader {#cph-reader}

A shorter text is not always easier. The compact edition is about four times shorter than the readable one, but it is not four times easier to read. So what should we ask of a good compression? Zhou and coauthors answer with a definition. It borrows from the theory of data compression, where Shannon asked in 1959 how few bits can describe a signal if a certain loss is allowed [@shannon1959].

In this section only, the letters $x$, $\varepsilon$, $B$, and $C$ have a new meaning.

::::: card {#d-rh2-rate-distortion kind="definition" title="An explanation is a shortest message from which a given reader can rebuild the proof" source="zhou-2026"}
:::: statement
Let $x$ be a proof, let $B$ be what the reader already knows, let $\varepsilon \ge 0$ be the loss we allow, and let $C$ be the amount the reader can take in at once. An *explanation* of $x$ is a sequence $c = (c_1, c_2, \dots)$ of pieces that solves
$$
\min_c\ \abs c \quad\text{subject to}\quad d\bigl(\mathrm{Dec}_B(c), x\bigr) \le \varepsilon \quad\text{and}\quad \abs{c_t} \le C \text{ for every } t.
$$ {#eq-rh2-rate-distortion}
Here $\abs c$ is the length of $c$, $\mathrm{Dec}_B(c)$ is what a reader with knowledge $B$ rebuilds from $c$, and $d$ measures how far this is from $x$.
::::
:::: plain
Say as little as possible, but enough that your reader can recover the argument, and never too much in one piece.
::::
:::: why
It separates two aims that are often confused. A proof that is short for a computer minimizes length with the computer as its reader. An explanation has a person as its reader, and people have a small working memory.
::::
:::: idea
Take the rate-distortion problem of information theory, put a reader in the place of the decoder, and add a limit for each piece.
::::
:::: sketch {source="zhou-2026"}
A definition needs no proof, but it should be possible to use it. The authors make four choices. The *representation* is a tree of named theorems. The *reader* is a graduate student in mathematics. The *level* says which facts are treated as known. The *bandwidth* limits a summary to 200 words and the roadmap to 12 boxes. To test the condition on $d$, a second system receives only the explanation of a theorem and must rebuild its proof, and the result is checked in Lean. The detailed version aims at $\varepsilon = 0$, one theorem at a time. The roadmap has $\varepsilon > 0$, because it keeps the plan and drops the details.
::::
:::: example
Consider the proof that $\log\binom{2n}n \le 2n\log 2$. For a reader who knows the binomial theorem, the message "$\binom{2n}n$ is one term of $(1 + 1)^{2n}$" is enough, with no loss. For a reader who does not, the same message fails, and a longer one is needed. The shortest explanation depends on $B$.
::::
:::::

By this measure, all 113 summaries were judged sufficient, and all 113 proofs were rebuilt in Lean from their explanations. Of the 886 supporting propositions and lemmas, 866 were judged sufficient. In the roadmap, 168 single claims were compared with the code. None was found wrong, and 57 were found loose, which means that they are right but leave out a qualifier that a mathematician would want [@zhou-2026].

These numbers have a limit that the authors state themselves. The reader in their tests was simulated by AI systems. Whether the explanation works for people has not been measured. This page is a further step in the same direction, for a reader with less background and with a larger $\varepsilon$, and it has not been measured either.

## What was checked, and by what {#cph-checks}

A formal proof makes one kind of doubt very small. If the kernel accepts the proof of a statement, then the statement follows from the axioms, unless the kernel itself has an error. That is why independent kernels matter. We list the checks that we can source, for the release `72fead10` of 2026-11-25, which uses Lean 4.35.0.

- *The code compiles.* Both editions, with about 300,000 and 76,000 lines, compile with no gaps. The five theorems depend on three axioms only, which Lean calls `propext`, `Classical.choice`, and `Quot.sound`. These are the standard axioms of ordinary mathematics in Lean. The repository reports this [@grh-lean], and Andrew Sutherland of MIT and other independent runs confirmed it.
- *Other programs agree.* The proof was exported and checked by four programs other than Lean's own kernel, namely `nanoda`, `lean4lean`, `con-leche`, and `con-ron`. An error in one program is unlikely to be repeated in all the others.
- *The compact edition was checked again.* Zhou and coauthors report their own run of `nanoda` on 209,630 declarations and of Lean's checker on 794 modules, with no errors [@zhou-2026].

What does this not show? A kernel does not know what a statement is supposed to mean. A person has to read the five statements and the definitions behind them. This is a short task here, since the first is the version in the public library Mathlib [@mathlib2020] and the others take a few lines each. A kernel also cannot say whether anyone understands the proof. The repository is open about this. Its README says, "The proof has passed machine checks only," and also, "No mathematician has read it through, and no paper comes with it" [@grh-lean].

Two longer texts make the argument readable. A guide that Michael Rubinstein commissioned from several AI systems explains it for $\zeta$ to a reader with a first course in analytic number theory [@rubinstein-2026], and Zhou and coauthors give the full tree of theorems [@zhou-2026]. In comparing code and text they found 32 issues in names and comments, and none was a logical error. Holtz wrote a separate reading of the plan in six pages, which depends on one estimate that it does not prove [@holtz-2026]. We present the proof as correct on the strength of the formal checks. The human reading is under way, and it is what will make the proof part of mathematics in the usual sense.

## The other announcement of 2026-11-20 {#cph-masullo}

On the same day a second manuscript appeared. *The Music of the Primes* by A. M. Masullo is a draft of 940 pages, made public through an announcement by Ravi Vakil [@masullo]. It aims at the generalized Riemann Hypothesis for all number fields. Its author calls it an unfinished draft. The introduction says that parts of the writing are missing and also that "The math is complete", while the chapter that is meant to state and prove the main theorem is a stub in this version.

The two works differ in kind. Masullo looks for an *identity*. The plan is to build a space of functions on the ideles, an object that collects all primes at once, and to prove a trace formula on it. One side of the formula would be the sum over primes that Weil wrote down, and the other a sum over zeros in which zeros far from the critical line do not appear. Comparing with Weil's formula, which contains all zeros, would then show that there are none. The proof on this page looks for an *inequality*. It never writes down a space whose spectrum is the zeros. It counts primes with a determinant, gets an upper bound, and lets Landau's lemma do the rest.

A community project audits the draft in Lean, with human contributors and automated tools. It records errors and does not assume in advance that the draft is right or wrong [@mccorvie-audit]. Two places stand out so far. The first is Theorem 5.2.1.1, the structure theorem for adelic theta functions. The printed proof does not work as first written, and the two central claims of the theorem are neither proved nor refuted there. The second is Theorem 12.5.1.1, the trace formula itself. Reviewers flagged gaps in the steps that restrict to a window and cut off, and in the matching of the side of the zeros with the side of the primes, which is where the zeros outside a narrow strip around the critical line have to drop out.

A draft under revision should be judged as a draft, and these gaps may be closed. At present the difference in status is plain. One proof has been checked by several independent programs down to the axioms, and the other is a program of ideas whose key steps are still being worked out. No step on this page depends on Masullo's manuscript. If its plan succeeds, it would give something that the present proof does not, as we explain next.

## What the proof does not explain {#cph-open}

A proof can settle a question and leave the reason open. In [[stepanov-blueprint]] there were two proofs for curves over finite fields. Weil's proof finds an operator, the Frobenius, whose eigenvalues are the zeros, and a positivity that forces their size. Stepanov's proof counts points with one clever function and never meets the operator. The proof on this page belongs to the second kind.

*No Frobenius for the integers.* The proof uses a Frobenius element at each prime, but it finds no single operator whose eigenvalues are the zeros of $\zeta$. The zeros are reached from outside, through the count of primes. Hilbert and Pólya are credited with the hope for such an operator, and that hope is neither fulfilled nor refuted.

*No cohomology of the zeros.* For varieties over finite fields the zeros live in cohomology groups, and Deligne's theorem is about these groups. The proof uses much cohomology, but only of auxiliary varieties, to control congruences between forms. It gives no reading of the zeros of $\zeta$ as cohomology. Its positivity is the product formula for one nonzero number, and nobody has yet explained it as a positivity on a space attached to the zeros.

*Other L-functions.* The theorems cover $\zeta$ and all Dirichlet L-functions. The step from the construction to L-functions uses the fact that the places of the field $E$ are labelled by residues modulo an integer, and so the characters that appear are Dirichlet characters. L-functions of modular forms, elliptic curves, and general automorphic forms have primes weighted by more complicated numbers. We found no claim in the sources that the method reaches them. For these the Riemann Hypothesis is open.

*Finer questions about zeros.* Nothing here says that the zeros are simple. The proof does not touch the observed resemblance between the spacing of the zeros and the eigenvalues of random matrices.

There is also a question about the number $\sqrt x$. We saw in [[asm-half]] which estimates stop the chain at that length. The method and the truth stop at the same point, and in the finite field case they do so too. Alpöge's note remarks on this in passing, "And yet, what else could it be?" [@alpoge-note]. What follows is **speculation** on our part and not a result of the sources. There may be a reason that makes the match inevitable, and that reason may be connected with the operator that is still missing. Nobody has shown either.

We began with a staircase that counts primes and a curve that follows it. Riemann saw in 1859 that the distance between them is governed by the zeros of one function, and he guessed where the zeros are. The answer is that they are on the line. The proof goes back to the oldest idea in the subject, that a whole number which is divisible by many primes must be large.

::: recap
- The proof went from about 17 million lines to 300,000 and then 76,000, and from 29,836 declarations to 113 theorems in 10 levels and to seven boxes in 650 words.
- An explanation is a shortest message from which a given reader can rebuild the proof, within an allowed loss and in pieces of limited size.
- Several independent programs accept the formal proof, and it uses only the three standard axioms. This establishes that the five statements follow from the axioms. It does not replace human understanding.
- Masullo's draft of the same day aims at an identity between primes and zeros. It is unfinished, and a public audit has found gaps in two key theorems. This page does not depend on it.
- The proof gives no operator whose eigenvalues are the zeros, no cohomology that contains them, and no result for general automorphic L-functions.
:::
