---
id: clays-four-alternatives
title: Clay's four alternatives
part: 1
summary: State the four Clay alternatives with their exact hypotheses, prove how they imply one another, and mark what a force does and does not decide.
needs: [the-equations, energy-and-enstrophy]
---

::: plain
The prize problem is a list of four statements, and a proof of any one of them would settle it. Two say that a fluid left alone always stays smooth, one for all of space and one for a repeating box. The other two say that some smooth fluid breaks, and there you are allowed to push on the fluid with a smooth force. If an unforced fluid breaks, with no push at all, then the statements that allow a push are also true. The reverse does not follow.
:::

The two results described on this page differ in whether they use a force. The official wording decides what each of them would prove. We therefore state the problem with every hypothesis, following the description written by Charles Fefferman for the Clay Mathematics Institute [@clay-navier-stokes, pp. 1-2].

## The conditions {#clay-conditions}

The equations are [[eq-momentum]], [[eq-incompressible]], and [[eq-initial]] with $\nu>0$ in three space dimensions. Clay numbers them (1), (2), and (3). The other conditions come in two families, one for each domain.

**On the whole space $\RR^3$.** The data and the force decay faster than any power, with all their derivatives. For all multi-indices $\alpha$, all $m$, and all $K$,
$$
\abs{\partial_x^\alpha u_0(x)}\le C_{\alpha K}(1+\abs{x})^{-K},\qquad
\abs{\partial_x^\alpha\partial_t^mf(x,t)}\le C_{\alpha mK}(1+\abs{x}+t)^{-K}.
$$ {#eq-clay-decay}
These are conditions (4) and (5). A solution is accepted if it is smooth up to the initial time and has bounded energy:
$$
p,u\in C^\infty(\RR^3\times[0,\infty)),\qquad \int_{\RR^3}\abs{u(x,t)}^2\,\dd x<C\quad\text{for all }t\ge0 .
$$ {#eq-clay-accept}
These are conditions (6) and (7).

**On the torus $\TT^3=\RR^3/\ZZ^3$.** The data and the force have period one in each coordinate, which is condition (8), and the force decays in time:
$$
\abs{\partial_x^\alpha\partial_t^mf(x,t)}\le C_{\alpha mK}(1+t)^{-K},
$$ {#eq-clay-periodic}
which is condition (9). A solution is accepted if $u$ is periodic, condition (10), and $p,u$ are smooth on $\RR^3\times[0,\infty)$, condition (11). The errata add that the pressure must be periodic too [@clay-navier-stokes, p. 6].

## The four statements {#clay-statements}

::::: card {#t-clay-four kind="definition" title="The four alternatives: unforced smoothness in (A) and (B), breakdown with a force allowed in (C) and (D)" source="clay-navier-stokes"}
:::: statement
Let $\nu>0$ and let the dimension be three.

- **(A) Existence and smoothness on $\RR^3$, unforced.** Let $u_0$ be any smooth divergence-free field satisfying (4), and take $f\equiv0$. Then there exist smooth functions $p,u$ on $\RR^3\times[0,\infty)$ that satisfy (1), (2), (3), (6), and (7).
- **(B) Existence and smoothness on $\TT^3$, unforced.** Let $u_0$ be any smooth divergence-free field satisfying (8), and take $f\equiv0$. Then there exist smooth functions $p,u$ on $\RR^3\times[0,\infty)$ that satisfy (1), (2), (3), (10), and (11).
- **(C) Breakdown on $\RR^3$, force allowed.** There exist a smooth divergence-free field $u_0$ and a smooth force $f$ satisfying (4) and (5) for which there is no solution $(p,u)$ of (1), (2), (3), (6), and (7).
- **(D) Breakdown on $\TT^3$, force allowed.** There exist a smooth divergence-free field $u_0$ and a smooth force $f$ satisfying (8) and (9) for which there is no solution $(p,u)$ of (1), (2), (3), (10), and (11).

The prize asks for a proof of one of the four.
::::
:::: plain
Statements (A) and (B) are promises about every smooth start with nobody pushing. Statements (C) and (D) ask for one bad example, and in that example you may choose a smooth push as well as the start.
::::
:::: why
The word "force" appears on one side only. A result about a forced flow can prove (C) or (D), and it can never disprove (A) or (B).
::::
:::: idea
Read each statement as a sentence with quantifiers. The first two say "for every datum there is a solution". The last two say "there is a pair of datum and force with no solution".
::::
:::: sketch {source="clay-navier-stokes" loc="pp. 1-2"}
A definition has nothing to prove, so we record how each statement would be established.

1. For (A) or (B), bound the solution for every admissible datum and every finite time.
2. For (C) or (D), exhibit one pair $(u_0,f)$, show that its smooth solution becomes singular at a finite time, and use uniqueness to exclude any other global smooth solution. The last step is explained in [[clay-breakdown]].

The Euler equation, with $\nu=0$, appears in none of the four.
::::
:::: used
The relations among the four are in [[t-clay-logic]]. The chapters after Part II return to this list for the forced and the unforced constructions.
::::
:::::

One value of $\nu$ is as good as another. If $u,p$ solve the equations with viscosity $1$ and force $f$, then
$$
u'(x,t)=\nu u(x,\nu t),\qquad p'(x,t)=\nu^2p(x,\nu t),\qquad f'(x,t)=\nu^2f(x,\nu t)
$$ {#eq-clay-viscosity}
solve them with viscosity $\nu$. Space is not rescaled, so the period is kept.

## What implies what {#clay-logic}

::::: card {#t-clay-logic kind="proposition" title="An unforced counterexample also settles the statements that allow a force"}
:::: statement
If (A) is false, then (C) is true. If (B) is false, then (D) is true.
::::
:::: plain
Suppose that some unforced fluid breaks, with nobody pushing. Then it is also an example of a fluid that breaks under an allowed push, because a push of zero is allowed.
::::
:::: why
It ranks the possible results. An unforced breakdown is the stronger one, since it decides (A) and (C) together, or (B) and (D) together.
::::
:::: idea
The zero function is a smooth force that decays as fast as anyone could ask.
::::
:::: proof {collapsed}
A datum that refutes (A), or (B), taken with $f\equiv0$, which satisfies (5) and (9), is a pair of the kind that (C), or (D), asks for.
::::
:::: example
At least one of (A) and (C) is true, because if (A) fails then (C) holds. Nothing here prevents both from being true: every unforced flow could stay smooth while some special smooth force breaks another flow.
::::
:::: used
This is why an unforced construction claims all of "not (A)", "not (B)", (C), and (D), while a forced one claims (C) and (D) only.
::::
:::::

::: warning {title="The converse fails: forced breakdown does not refute (A) or (B)"}
From (C) one cannot conclude that (A) is false. The pair $(u_0,f)$ in (C) may need its force, and removing the force gives a different flow that may stay smooth forever. So a proof of forced breakdown settles the prize question as Clay worded it and leaves open whether an unforced fluid can break. The same holds for (D) and (B).
:::

::: figure {#f-clay-grid viz="ns-clay-grid" height="500"}
A forced breakdown lights only (C) and (D), and an unforced breakdown lights them too while it crosses out (A) and (B).

```vizspec
Purpose: show which of Clay's four statements each kind of result decides.
Scene: a 2 x 2 board. Columns R^3 and T^3. Top row, "smooth for all data, f = 0", holds (A) and (B) with a
  decaying swirl glyph. Bottom row, "breaks for some data and force", holds (C) and (D) with a collapsing swirl
  glyph and a hollow red arrow for the force that is allowed. Curved connectors run from (A) to (C) and from
  (B) to (D), labeled f = 0.
Controls: buttons "force breaks it", "no force breaks it", and "all smooth". Toggle "claimed" / "Lean checked".
Motion: "force breaks it" lights (C) and (D) gold and leaves (A) and (B) neutral with a muted question mark.
  "no force breaks it" lights (C) and (D) and crosses out (A) and (B), with the light running along the
  connectors. "all smooth" lights (A) and (B) only and leaves (C) and (D) with a question mark. With the
  toggle on "Lean checked", a filled badge marks an unconditional Lean theorem (forced button) and a hollow
  badge marks a Lean implication whose hypothesis is not supplied (unforced button).
Reader takeaway: no force is the stronger result, and forced breakdown says nothing about (A) or (B).
Data: the four statements of the Clay problem description and the two one-line implications.
Still: the "no force breaks it" state. Phone: shorter row labels, same board.
```
:::

## Why bounded energy is required {#clay-energy}

Condition (7) looks like a technical detail, but without it the question on $\RR^3$ would be badly posed. Take any smooth function $g:[0,\infty)\to\RR^3$ with $g(0)=0$ and set
$$
u(x,t)=g(t),\qquad p(x,t)=-\dot g(t)\cdot x .
$$ {#eq-clay-galilean}
The velocity does not depend on $x$, so $(u\cdot\nabla)u=0$ and $\Delta u=0$, and the pressure gradient balances $\partial_tu$. This is a smooth unforced solution with zero initial velocity, for every choice of $g$. A fluid at rest could start to move for no reason, and could even reach infinite speed in finite time. The energy of [[eq-clay-galilean]] is infinite unless $g\equiv0$, so (7) excludes it.

On the torus the energy of this field is finite, and $u=g(t)$ is periodic. Its pressure is linear in $x$ and is not periodic. That is why the errata ask for a periodic pressure explicitly.

## From blow-up to breakdown, forced or unforced {#clay-breakdown}

A construction gives a solution that becomes singular at a finite time. Statements (C) and (D) say more, that no global smooth solution exists at all. Uniqueness closes the gap. Let $u$ and $\tilde u$ be two smooth solutions with the same datum and the same force, and let $w=\tilde u-u$. Subtract the equations and take the inner product with $w$. The terms that contain $\tilde u\cdot\nabla w$ and the pressure vanish, and
$$
\tfrac12\frac{\dd}{\dd t}\norm{w}^2\le-\nu\norm{\nabla w}^2+\norm{\nabla u}_{L^\infty}\norm{w}^2 .
$$ {#eq-clay-uniqueness}
Since $w(0)=0$, Gronwall's inequality gives $w=0$ for as long as $\nabla u$ is bounded. On $\RR^3$ the integrations by parts need the cutoff argument of [[t-en-energy]] and the bounded energy of both solutions.

::: steps
1. Let $u$ be a smooth solution on $[0,T)$ whose velocity is unbounded as $t\uparrow T$.
2. Suppose that a global solution $\tilde u$ of the kind Clay accepts exists for the same $u_0$ and $f$.
3. By uniqueness $\tilde u=u$ on $[0,T)$.
4. But $\tilde u$ is smooth at time $T$, so it is bounded near the singular point. This is a contradiction, and no such $\tilde u$ exists.
:::

The argument is the same for forced and unforced flows.

## Which result aims at which statement {#clay-routes}

Two results from 2026 are the subject of the later parts of this page. The table lists what each one claims.

| Result | Force | Statements claimed |
|---|---|---|
| Route one [@openai-ns-2026] | smooth, not zero | (C), (D) |
| Route two [@alpoge-buckmaster-2026] | none | not (A), not (B), (C), (D) |
| Euler theorem of [[unforced-euler]] | none, $\nu=0$ | none of the four |

Their status differs as well. Route one, the forced one, comes with a complete Lean theorem that its authors assess themselves. In the sources we read, no referee and no decision by Clay is recorded. Route two, the unforced one, comes with a Lean proof of an implication. The implication starts from a numerical certificate, and neither the certificate nor its checker is in the repository that we read [@alpoge-buckmaster-lean].

Some cases of (A) and (B) are known. Unforced solutions are smooth for all time if the datum is small enough in a suitable norm, and for every datum they are smooth for a short time that depends on it [@fujita-kato-1964; @clay-navier-stokes, p. 2]. The open part of the question concerns large data over long times.

::: recap
- (A) and (B) are about all smooth data with $f\equiv0$. (C) and (D) ask for one datum and one smooth force with no global smooth solution.
- By [[t-clay-logic]], not (A) implies (C) and not (B) implies (D), because $f\equiv0$ is an allowed force.
- The converse fails. Forced breakdown leaves unforced smoothness undecided.
- Bounded energy on $\RR^3$ and periodic pressure on $\TT^3$ exclude the solutions [[eq-clay-galilean]] that start by themselves.
- Uniqueness turns a finite-time blow-up, forced or unforced, into the breakdown that (C) and (D) describe.
- Next, [[scaling-and-supercriticality]] explains why the energy bound does not already prove (A).
:::
