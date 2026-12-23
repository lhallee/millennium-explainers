---
id: rotations-from-mirrors
title: Rotations from mirrors
part: 3
summary: See how reflection positivity across straight and diagonal mirrors could force full rotation symmetry, prove the integer step completely, and keep the status of the surrounding manuscript in view.
needs: [infinite-volume-and-its-phases]
---

::: plain
A square lattice has straight mirrors and diagonal ones. A manuscript by Sussman and Astra argues that if a limit theory passes the positivity test in all of them, it must be symmetric under every rotation. The last step is a puzzle about whole numbers, and we solve it here in full. The manuscript as a whole has not been independently verified.
:::

The October construction recovers rotations with a symmetric gauge fixing and a conserved stress tensor ([[iv-rotations]]). This chapter looks at another idea for the same problem. Nothing in the rest of the page depends on it. We include it because the idea is short, surprising, and partly provable on one page.

## Where the idea comes from {#rm-status}

Ethan Sussman and Levent Alpöge keep a public repository of an experiment in which large language models write constructive field theory [@sussman-alpoge-repo]. Its README says: "This repository contains work-in-progress, written largely by LLM. Its content has not been satisfactorily vetted. All claims should be understood as tentative, pending verification." The rotation manuscript is described there as half written by Sussman and completed by Astra, an AI model [@sussman-alpoge-rp1].

The same repository contains the outline of a four-dimensional $\SU(2)$ theory that we met in [[iv-order]] [@sussman-alpoge-ym4]. Its target is stated as "conditional on the estimates below", and six of its fifteen boxes are not closed. It follows one scalar density, takes the infinite volume first, and needs a way to recover rotations. That is where the manuscript enters.

::: warning
In this chapter only [[l-rm-integers]] and [[p-rm-mirrors]] are proved on the page. The theorem [[t-rm-rotations]] is reported as a claim of its authors. It has not been independently verified, and we do not call it proved.
:::

## Mirrors at half a right angle {#rm-mirrors}

Look at one plane of the lattice, with coordinates $t$ and $x$. Reflection in the line $t = 0$ sends the square lattice to itself, and so does reflection in $x = 0$. The two diagonals $t = x$ and $t = -x$ are mirrors as well, since they only exchange coordinates and signs. Neighboring mirrors meet at $45^\circ$.

:::: proposition {#p-rm-mirrors title="Two mirrors make a rotation by twice their angle"}
Let two lines through the origin meet at angle $\alpha$. Reflection in the first followed by reflection in the second is the rotation by $2\alpha$.
::::

::: proof
Write a point of the plane as $z = se^{i\theta}$. Reflection in the line at angle $\varphi$ sends $\theta$ to $2\varphi - \theta$. Reflecting in the line at angle $\varphi_1$ and then in the line at angle $\varphi_2 = \varphi_1 + \alpha$ sends $\theta$ to $2\varphi_2 - (2\varphi_1 - \theta) = \theta + 2\alpha$.
:::

So mirrors at $45^\circ$ generate rotations by $90^\circ$ and nothing finer. As symmetries they give only the symmetry of the square. The new information has to come from positivity.

Reflection positivity across a mirror is a stronger statement than symmetry. It says that $\expect{(\refl F)F} \ge 0$ for every function $F$ of the fields on one side ([[pi-mirror]]). The manuscript is careful about the difference: "Reflection positivity must still be proved for the lattice measure. The symmetry of the lattice identifies the relevant hyperplanes; it does not by itself imply the positivity inequality" [@sussman-alpoge-rp1].

### Two mirrors squeeze the spectrum {#rm-cone}

Positivity across $t = 0$ builds a Hilbert space with a Hamiltonian $H$ and a momentum $P$ in the direction $x$. It gives $H \ge 0$ and says nothing about the relation of $H$ to $P$.

The diagonal mirrors add that relation. According to the manuscript, comparing the mirror $t = 0$ with the mirrors $t \pm x = 0$ gives
$$
H + P \ge 0, \qquad H - P \ge 0, \qquad\text{so}\qquad H \ge \abs{P} .
$$ {#eq-rm-cone}
In a relativistic theory this is the statement that nothing moves faster than light. Here it appears before any rotation symmetry is known. If $\omega$ and $p$ are the energy and momentum of a state, then $\abs{p} \le \omega$, and for complex $t$ and $x$
$$
\abs{e^{-t\omega + ixp}} = e^{-\omega\,\Re t - p\,\Im x} \le e^{-\omega(\Re t - \abs{\Im x})} .
$$ {#eq-rm-continuation}
So correlations extend to complex positions as long as $\Re t > \abs{\Im x}$. That extension is the lever of the argument, because a rotation by an imaginary angle is a move to complex positions.

:::: figure {#f-ym-rp-mirrors viz="ym-rp-mirrors" height="480"}
A square lattice has diagonal mirrors as well as straight ones, and positivity across both diagonals confines the spectrum to a cone. The manuscript behind this argument has not been independently verified.

```vizspec
Purpose: connect the mirrors of a square lattice with a cone in the plane of momentum and energy.
Scene: left, a patch of square lattice with two straight and two diagonal violet mirrors through the center, 45 degrees apart. A small
  gold pattern sits in one wedge and its mirror images in the others. Right, the plane of momentum P and energy H, with the half-planes
  H + P >= 0 and H - P >= 0 shaded. Their overlap is a teal cone.
Controls: drag the gold pattern. A toggle chooses straight mirrors, diagonal mirrors, or both. Drag a red trial state in the right
  panel.
Motion: images follow the pattern. A trial state outside the cone snaps red with a dashed line to the half-plane it violates, and
  inside the cone it turns teal.
Data: exact plane geometry. The cone is the inequality H >= |P|.
Checks: reflection in one mirror and then in its neighbor is a rotation by 90 degrees, twice the angle between them. Each mirror maps
  the lattice to itself.
Reader takeaway: mirrors in two tilted directions control energy and momentum together.
```
::::

## Angles as whole numbers {#rm-frequencies}

To test rotation symmetry in a plane, rotate all $n$ points of a correlation by an angle $\theta$ and look at the change. The result is periodic in $\theta$, so it has a Fourier series
$$
D_n(\theta) = S_n(\text{rotated by }\theta) - S_n = \sum_{\ell\in\ZZ} c_\ell\,e^{i\ell\theta} .
$$ {#eq-rm-fourier}
The correlation is rotation invariant exactly when $c_\ell = 0$ for all $\ell \ne 0$. For tensor fields, rotated means that the components are rotated as well.

:::: definition {#d-rm-mn title="The largest frequency"}
Consider configurations that are narrow, which means that the time differences between successive points are larger than their differences in $x$. $M_n$ is the largest $\abs\ell$ for which some $n$-point correlation has $c_\ell \ne 0$ near narrow configurations. If there is none, $M_n = 0$. Also $M_0 = 0$.
::::

Rotation symmetry has become the statement that every $M_n$ is zero. The manuscript derives four facts about these integers. We sketch where each comes from.

**A ceiling, $M_n \le 3n$.** Rotate by an imaginary angle of size $\beta$. By [[eq-rm-continuation]] the correlation still makes sense, and it grows at most like $e^{n\beta}$ from the singularities of the fields and $e^{2n\beta}$ from the tensor components, since each field has planar weight at most $2$. Moving the integral for $c_\ell$ to the imaginary direction gives $\abs{c_\ell} \le \text{const}\cdot e^{(3n - \abs\ell)\beta}$. When $\abs\ell > 3n$, letting $\beta \to \infty$ gives $c_\ell = 0$. (In this section $\beta$ is an angle and not the inverse coupling.)

**Convexity, $2M_{a+b} \le M_{2a} + M_{2b}$.** Reflection positivity gives a Cauchy-Schwarz inequality. A correlation of $a$ fields on one side of the mirror with $b$ on the other is bounded by the geometric mean of the correlations of $a$ with $a$ and of $b$ with $b$. Applied at imaginary angle $\beta$, it compares growth rates, $e^{2M_{a+b}\beta} \le \text{const}\cdot e^{M_{2a}\beta}e^{M_{2b}\beta}$.

**Quarter turns.** The lattice is symmetric under rotation by $90^\circ$. So $e^{i\ell\pi/2} = 1$ whenever $c_\ell \ne 0$, and every frequency is a multiple of $4$.

**Divisibility by eight, $M_{2n} \in 8\ZZ$.** For a correlation of a configuration with its own mirror image, positivity makes the coefficient of the leading frequency strictly positive for some choice. Now rotate the whole theory by $45^\circ$. This only permutes the four mirrors, so the rotated theory is reflection positive too, and its leading coefficient must also be positive. But the rotation multiplied it by $e^{\pm iM_{2n}\pi/4} = (-1)^{M_{2n}/4}$. So $M_{2n}/4$ is even.

The last fact is the clever one. The quarter turn is a symmetry and gives $4$. The eighth of a turn is not a symmetry, but it preserves positivity, and that is enough to give $8$. The manuscript adapts this from work of Streater published in 1972.

## The integer ladder {#rm-ladder}

Now forget the field theory. Four facts about a list of whole numbers remain, and they leave no room.

:::: lemma {#l-rm-integers title="The only ladder that fits is flat"}
Let $M_0, M_1, M_2, \dots$ be nonnegative integers with $M_0 = 0$ such that, for all $n, a, b \ge 0$,

1. $M_n \le 3n$,
2. $2M_{a+b} \le M_{2a} + M_{2b}$,
3. $M_{2n}$ is a multiple of $8$.

Then $M_n = 0$ for every $n$.
::::

::: proof
**Start.** By 1, $M_2 \le 6$. By 3, it is a multiple of $8$. So $M_2 = 0$.

**Steps do not shrink.** For $n \ge 1$ let $\delta_n = M_{2n} - M_{2n-2}$. Take $a = n-1$ and $b = n+1$ in 2. This gives $2M_{2n} \le M_{2n-2} + M_{2n+2}$, which says $\delta_n \le \delta_{n+1}$. Since $\delta_1 = M_2 - M_0 = 0$, all $\delta_n$ are nonnegative. By 3 they are multiples of $8$.

**A single step is fatal.** Suppose that some $\delta_n$ is positive, and let $s$ be the first such index. Then $\delta_s \ge 8$, and all later steps are at least as large. For $j \ge s$,
$$
M_{2j} = \delta_s + \delta_{s+1} + \cdots + \delta_j \ge 8(j - s + 1) .
$$
By 1, $M_{2j} \le 6j$. Together these give $8(j-s+1) \le 6j$, or $j \le 4(s-1)$. This fails for $j = 4s - 3$, which is at least $s$. So no $\delta_n$ is positive, and $M_{2n} = 0$ for all $n$.

**Odd indices.** Take $a = 0$ and $b = n$ in 2. Then $2M_n \le M_0 + M_{2n} = 0$, so $M_n = 0$.
:::

In a picture of our own, the even indices are the feet of a ladder with rungs $8$ apart. Every step after the first is at least one full rung, while the ceiling rises only $6$ per step. Suppose that the first nonzero value is at $n = 4$.

| $n$ | least $M_n$ | ceiling $3n$ | fits |
| ---: | ---: | ---: | :--- |
| 4 | 8 | 12 | yes |
| 6 | 16 | 18 | yes |
| 8 | 24 | 24 | yes, exactly |
| 10 | 32 | 30 | no |

A later start buys more time and changes nothing. If the first nonzero value is at $n = 2s$, the contradiction arrives at the latest at $n = 8s - 6$.

:::: figure {#f-ym-integer-ladder viz="ym-integer-ladder" height="480"}
Each step up the ladder costs at least 8 while the ceiling rises by 6, so the only ladder that fits is flat.

```vizspec
Purpose: turn the last step of the argument into something the reader can try to break.
Scene: horizontal axis even n from 0 to 40, vertical axis the integer M_n with rungs at the multiples of 8. A violet line marks the
  ceiling 3n. Discs at n = 0 and n = 2 rest at zero.
Controls: drag the first nonzero disc to n = 4, 6, 8, or 10. A play control continues the ladder.
Motion: from the chosen disc each later disc rises by at least as much as the step before it. The discs climb toward the ceiling, and
  the first one to pass it turns red and hollow. Then all discs fall back to zero and turn teal.
Data: exact integers, using the least values that the rules allow.
Checks: a first nonzero value at n = 4 gives 8, 16, 24, 32 at n = 4, 6, 8, 10 against ceilings 12, 18, 24, 30. A first nonzero value
  at n = 2s breaks the ceiling at n = 8s - 6.
Reader takeaway: a slope of 8 rungs cannot stay under a slope of 6.
```
::::

## The theorem as claimed {#rm-theorem}

::::: card {#t-rm-rotations kind="theorem" title="Claimed: positivity in straight and diagonal mirrors implies rotation covariance at separated points" source="sussman-alpoge-rp1"}
:::: statement
The manuscript claims the following. Let $\mu$ be the law of a random tensor-valued distribution on $\RR^d$, $d \ge 2$, whose components have weight at most $2$ under rotations of each coordinate plane. Assume

1. an exponential moment bound $\displaystyle\int e^{F(\chi)}\,\dd\mu(F) \le e^{C(\norm{\chi}_{L^1} + \norm{\chi}_{L^2}^2)}$ for test functions $\chi$,
2. invariance under translations,
3. reflection positivity across every mirror $x_j = 0$ and $x_j \pm x_k = 0$.

Then the correlations of $\mu$ at separated points are covariant under all rotations and reflections in $\OO(d)$.
::::
:::: plain
A field that is not too rough, looks the same everywhere, and passes the positivity test in the mirrors of a cubic lattice cannot remember the directions of the lattice.
::::
:::: why
Lattice theories come with these mirrors. If the claim holds, rotations in the limit would follow from positivity and a moment bound, with no stress tensor.
::::
:::: idea
Failure of symmetry shows up as nonzero whole-number frequencies. Positivity makes them grow by at least $8$ for every two extra fields, and the moment bound does not let them grow by more than $6$.
::::
:::: sketch {source="sussman-alpoge-rp1"}
Rotations in coordinate planes generate all rotations, so one plane is enough. The moment bound controls the singularities of an $n$-point correlation, and positivity across $t = 0$ and $t \pm x = 0$ gives the cone [[eq-rm-cone]]. The resulting continuation to complex positions yields the four facts of [[rm-frequencies]]. By [[l-rm-integers]] all frequencies vanish near narrow configurations. Analytic continuation spreads the result to all configurations of distinct points.

We have reproduced the integer step completely. We have not checked the analytic steps, and no independent verification of them is known to us.
::::
:::: example
The restriction to separated points is needed. Take white noise with one variance for one tensor component in the plane and a different variance for the other. Its correlations vanish at separated points, so they are symmetric there. At coinciding points they are not.
::::
:::: used
The outline of the $\SU(2)$ theory in [[iv-order]] plans to use it for rotations. The October construction does not use it.
::::
:::::

The bound on the weight matters as well. For fields of weight $3$ the ceiling would be $4n$, which rises by $8$ for every two fields. A ladder with rungs $8$ apart then fits underneath. The manuscript gives an example in the plane, made from the first derivatives of a massive free field and declared to have weight $3$, for which $M_2 = 8$.

## Two ways to pay one debt {#rm-two-ways}

A lattice borrows from the symmetry of space, and the debt must be paid in the limit. The October construction pays with a gauge fixing that keeps the lattice symmetries, a stress tensor, and an estimate at infinity that itself uses positivity in several orthogonal planes. The manuscript would pay with tilted mirrors. The first has been checked in Lean as part of the whole construction. The second is a manuscript waiting for readers.

::: recap
- The mirrors of a square lattice meet at $45^\circ$. As symmetries they give only quarter turns ([[p-rm-mirrors]]).
- Positivity in the diagonal mirrors is reported to give $H \ge \abs P$, and with it a continuation to imaginary angles.
- Rotation symmetry becomes a statement about integers $M_n$. A ceiling of slope $6$ per two fields, convexity, and divisibility by $8$ force all of them to vanish ([[l-rm-integers]]).
- The integer step is proved here. The full theorem [[t-rm-rotations]] is a claim that has not been independently verified.

Part III is complete. What exists is a theory at every distance, understood at short ones. Chapter [[the-mass-gap]] turns to long distances, where the page has no theorem to report.
:::
