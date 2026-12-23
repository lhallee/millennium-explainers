---
id: asymptotic-freedom
title: Asymptotic freedom
part: 2
summary: Quote the one-loop law of the running coupling, compare its sign with electrodynamics, derive how the bare coupling has to be tuned, and read the same curve toward long distance.
needs: [wilsons-lattice]
---

::: plain
The strength of the force depends on the distance at which you look. For Yang-Mills it fades as you zoom in and grows as you zoom out. The fading is what allowed the existence proof. The growth is why the same method says nothing about the mass gap. One curve carries both messages.
:::

This chapter contains the central picture of the page. It has one quoted input, a number computed in 1973. Everything else here follows from it by calculus.

## A coupling that depends on distance {#af-running}

The number $g_0$ in the lattice weight is the coupling at the scale of one lattice step. An experiment at a larger distance $r$ sees the combined effect of all fluctuations between $a$ and $r$. Their net effect can be summarized, to a first approximation, by using the classical action with a different coupling $g(r)$. That is a running coupling.

:::: definition {#d-af-running title="Running coupling"}
A running coupling $g(r)$ is the strength of the interaction measured by a fixed kind of experiment carried out at distance $r$. Different experiments give different functions $g(r)$. They agree in the leading behavior at weak coupling.
::::

How does it change with $r$? In the weak-coupling expansion the first correction comes from diagrams with one closed loop, and it was computed by Gross and Wilczek and by Politzer [@gross-wilczek-1973; @politzer-1973]. We quote the result and do not derive it. In the normalization of the first assessment [@ymg-assessment-1, p. 11],
$$
\frac{\dd}{\dd\log(1/r)}\,\frac1{g(r)^2} = 2b_0, \qquad b_0 = \frac{11\,\Cg}{48\pi^2} .
$$ {#eq-af-one-loop}
Higher orders add corrections that are small when $g$ is small. The number $\Cg$ is the quadratic Casimir of the adjoint representation, which is $m$ for $\SU(m)$. So $2b_0 = 0.0929$ for $\SU(2)$ and $0.1393$ for $\SU(3)$. The law can be written as $\dd g/\dd\log(1/r) = -b_0g^3$, and the minus sign is the discovery.

Read the law in words. Each time the distance shrinks by a factor $e$, the inverse square of the coupling grows by the fixed amount $2b_0$. The inverse square is a straight line in $\log(1/r)$, and it goes up toward short distance. The coupling goes to zero. This is asymptotic freedom.

### The opposite sign in electrodynamics {#af-qed}

For electrodynamics with one Dirac fermion of charge $1$ the corresponding one-loop law is
$$
\frac{\dd}{\dd\log(1/r)}\,\frac1{e(r)^2} = -\frac1{6\pi^2} \approx -0.0169 .
$$ {#eq-af-qed}
The sign is reversed, and electric charge looks stronger from nearby. The usual picture is screening. A charge attracts opposite charges out of the vacuum fluctuations and hides behind them, and a closer probe sees more of the bare charge.

The Yang-Mills field differs because it is itself charged. The commutator in $F = \dd A + A \wedge A$ makes the field a source for itself, and its fluctuations spread the charge out instead of hiding it. This antiscreening is a picture. The sign comes from the calculation, and the factor $11$ with it.

:::: figure {#f-ym-beta-flow viz="ym-beta-flow" height="500"}
Toward short distance the coupling weakens and a proof can hold on. Toward long distance the same formula grows until it can no longer be trusted.

```vizspec
Purpose: show one curve that explains both the proved half and the open half.
Scene: horizontal axis log(1/r) with short distance on the right, vertical axis g^2. The Yang-Mills curve
  g^2(r) = 1 / (2 b0 log(1/(r Lambda))) is bright blue as it sinks to the right and fades into dashes as it climbs to the left.
  The electrodynamic curve is muted and rises gently to the right. A lens at each end holds a plaquette frame that trembles in
  proportion to g.
Controls: drag the probe along the curve. A selector chooses SU(2), SU(3), or electrodynamics. A slider sets the coupling at the
  reference length.
Motion: as the probe moves right the frame in its lens calms down. As it moves left the curve breaks into dashes and the lens
  clouds over.
Data: one loop only. The bright part ends at g^2 = 4, which is a display choice and not a theorem.
Checks: the slope of 1/g^2 in log(1/r) is 0.0929 for SU(2), 0.1393 for SU(3), and -0.0169 for electrodynamics with one Dirac
  fermion of charge 1.
Reader takeaway: one formula is safe on the right and unreliable on the left.
```
::::

## A length out of nowhere {#af-lambda}

The classical theory has no preferred length, by [[t-pt-scale]]. The law [[eq-af-one-loop]] creates one.

:::: proposition {#p-af-lambda title="The one-loop law contains a fixed length"}
Let $g(r)$ satisfy [[eq-af-one-loop]] exactly. Then
$$
\Lambda = \frac1r\exp\!\left(-\frac1{2b_0\,g(r)^2}\right)
$$ {#eq-af-lambda}
does not depend on $r$, and $g(r)^2 = \dfrac1{2b_0\log(1/(r\Lambda))}$ for $r < 1/\Lambda$.
::::

::: proof
Take the logarithm, $\log\Lambda = \log(1/r) - \frac1{2b_0g(r)^2}$. By [[eq-af-one-loop]] its derivative in $\log(1/r)$ is $1 - \frac{2b_0}{2b_0} = 0$. Solving for $g(r)^2$ gives the formula.
:::

So a theory is labeled by a length $1/\Lambda$ and not by a number $g$. Asking for "the" coupling makes sense only together with a distance. The table shows how slowly the coupling falls.

| $r\Lambda$ | $g^2$ for $\SU(2)$ | $g^2$ for $\SU(3)$ |
| ---: | ---: | ---: |
| $10^{-1}$ | 4.676 | 3.117 |
| $10^{-2}$ | 2.338 | 1.559 |
| $10^{-4}$ | 1.169 | 0.779 |
| $10^{-8}$ | 0.584 | 0.390 |
| $10^{-16}$ | 0.292 | 0.195 |

Halving $g^2$ requires squaring the small number $r\Lambda$. At $r = 1/\Lambda$ the formula divides by zero. Nothing in nature does. The formula has left the region where it means anything.

## Why the lattice must be tuned {#af-tuning}

Now return to the lattice. The natural first attempt is to fix $\beta$ and let $a \to 0$, as in the classical limit [[t-wl-naive]]. This fails, and the reason needs no quantum field theory.

::::: card {#t-af-fixed kind="proposition" title="With the coupling held fixed, every physical length shrinks to zero"}
:::: statement
Let $\xi$ be a length defined from the averages of the infinite lattice theory at inverse coupling $\beta$, such as the distance over which a correlation falls by a factor $e$. Suppose that it equals a finite number $n(\beta)$ of lattice steps. If $\beta$ is fixed and $a \to 0$, then $\xi \to 0$.
::::
:::: plain
The computer that evaluates the lattice average is never told the spacing. It returns a number of steps. If the steps shrink and the number of steps stays the same, the thing they measure shrinks to a point.
::::
:::: why
It shows that taking a limit is a choice of path. The bare coupling is not a constant of nature. It is a dial that must be turned as the grid is refined.
::::
:::: idea
The spacing does not appear in the Wilson weight.
::::
:::: proof
The measure [[eq-wl-measure]] involves the graph of sites, edges, and plaquettes, the group, and $\beta$. It does not contain $a$. Averages are therefore functions of $\beta$ and of positions counted in steps, and so is any length computed from them. The physical length is $\xi = a\,n(\beta)$, which tends to $0$ when $n(\beta)$ is a fixed finite number.
::::
:::: example
If $n(\beta) = 5$ at some $\beta$, then the correlation spans $5a$. At $a = 1/4$ of a unit this is $1.25$ units. At $a = 1/64$ it is $0.078$.
::::
:::: used
It forces the tuning law [[eq-af-tuning]], which the 2026 construction satisfies in the precise form [[eq-af-thm41]].
::::
:::::

To keep $\xi$ fixed, $n(\beta)$ must grow like $1/a$, so $\beta$ must move toward values where correlations are long. The one-loop law says how. The bare coupling is the running coupling at one lattice step, so $\beta = 1/g(a)^2$. Fix a physical reference length $\ell$ and the value $\bar\beta = 1/g(\ell)^2$ there. Integrating [[eq-af-one-loop]] from $\ell$ down to $a$ gives
$$
\beta = \bar\beta + 2b_0\log\frac{\ell}{a} \approx 2b_0\log\frac1a .
$$ {#eq-af-tuning}
Equivalently the one-loop length $a\,e^{\beta/(2b_0)}$ stays constant. This is a derivation from a quoted approximate law, so it tells us what to aim for and proves nothing by itself.

The required change is small. Halving $a$ raises $\beta$ by $2b_0\log 2$, which is $0.0644$ for $\SU(2)$ and $0.0966$ for $\SU(3)$. The table gives $\beta - \bar\beta$.

| $\ell/a$ | $\SU(2)$ | $\SU(3)$ |
| ---: | ---: | ---: |
| 4 | 0.1288 | 0.1931 |
| 64 | 0.3863 | 0.5794 |
| 1024 | 0.6438 | 0.9657 |
| $10^6$ | 1.2831 | 1.9247 |

An error in the bare coupling is not small, however. Changing $\beta$ by $\delta$ multiplies the physical length by $e^{\delta/(2b_0)}$. For $\SU(2)$ an error of $0.0644$ is a factor of $2$. Picture an archer who steps back from the target again and again and must hit the same point. That picture is ours, and the target is the value $\bar\beta$ at the fixed length.

:::: figure {#f-ym-tuned-limit viz="ym-tuned-limit" height="460"}
Refine the grid with the coupling fixed and the physics shrinks to a point. A slow logarithmic change of the coupling keeps it in view. The lengths follow a one-loop scaling model.

```vizspec
Purpose: show why the coupling must move with the lattice.
Scene: two square windows of the same physical size, each with a lattice of spacing a and a gold disc for a physical length. Left,
  beta is fixed and the disc keeps the same number of lattice steps. Right, beta is tuned and the disc keeps its physical size. A
  dial under each window shows beta.
Controls: drag a shared handle to set a from 1/4 to 1/64. A selector chooses SU(2) or SU(3).
Motion: the left disc shrinks to a point as the mesh refines. The right disc stands still while its dial creeps upward.
Data: one-loop scaling, a model. The length is a e^(beta/(2 b0)) up to a constant, held fixed by beta = 2 b0 log(1/(a Lambda)).
Checks: halving a raises the tuned beta by 2 b0 log 2, which is 0.0644 for SU(2) and 0.0966 for SU(3).
Reader takeaway: a very small, steady adjustment of the coupling is what keeps physical lengths alive.
```
::::

## What has been proved {#af-proved}

For decades the law [[eq-af-one-loop]] was a calculation in a series that nobody could show to describe an actual theory. The 2026 construction turns two forms of it into theorems. Both are due to the October submission, as described by the group.

The first concerns the dial. Let $N$ number the spacings $a_N \to 0$ and $p$ number the volumes. The construction uses bare couplings $\beta_{N,p}$ with
$$
\sup_p\left\lvert\frac{\beta_{N,p}}{\log(a_N^{-1})} - \frac{11\,\Cg}{24\pi^2}\right\rvert \longrightarrow 0
$$ {#eq-af-thm41}
as $N \to \infty$ [@ymg-assessment-1, section 4, Theorem 4.1]. The constant is $2b_0$, so this is [[eq-af-tuning]] to leading order, uniformly in the volume.

The second concerns the theory that comes out. The group describes a running coupling $\gW(r)$ defined by blocking the Wilson action. Start from the lattice theories, coarsen until the spacing first drops below $r$, and read the coupling from the coefficient of the resulting action, after the initial spacing has gone to zero and the volume to infinity along a subsequence. It satisfies
$$
\log(1/r)\,\gW(r)^2 \longrightarrow \frac1{2b_0} \qquad (r \downarrow 0)
$$ {#eq-af-thm72}
[@ymg-assessment-1, section 7, Theorem 7.2]. The limit is $10.77$ for $\SU(2)$ and $7.18$ for $\SU(3)$. It is not proved that the function $\gW$ is independent of the subsequence of volumes used to define the theory. The limit in [[eq-af-thm72]] is the same for all of them.

::: warning
Weak coupling at short distance is a reason to hope for a proof. It is not a proof. The bare theory becomes almost Gaussian on each edge, while the number of edges in a fixed box grows without bound, and small errors at each scale could add up. Chapter [[balabans-wall]] shows how serious this is.
:::

## The same curve toward long distance {#af-long}

Read [[eq-af-one-loop]] the other way. Each doubling of the distance lowers $1/g^2$ by $2b_0\log 2$. Start from $1/g^2 = 1$. For $\SU(3)$ the formula reaches $1/g^2 = 0$ after $1/0.0966 \approx 10.4$ doublings, and for $\SU(2)$ after $1/0.0644 \approx 15.5$. Well before that, $g$ is no longer small and the one-loop term is no longer the main one.

So a method that needs a small coupling has unlimited room in one direction and only finitely many steps in the other. This is a statement about the method. It does not show that the true coupling becomes infinite, that there is a mass gap, or that there is none.

The gap is a property of long distances. If $\Delta$ exists, dimensional analysis makes it a number times $\Lambda$, and $\Lambda = \tfrac1r e^{-1/(2b_0g^2)}$ has a Taylor series in $g$ that is identically zero. No finite order of the weak-coupling expansion can see it. That is why the curve explains both halves of the page: the construction works on the right, and the gap lives on the left.

::: recap
- The one-loop law [[eq-af-one-loop]] with $b_0 = 11\Cg/(48\pi^2)$ is quoted. It says that $1/g^2$ grows linearly in $\log(1/r)$. In electrodynamics the sign is opposite.
- The law trades a dimensionless coupling for a length $1/\Lambda$ ([[p-af-lambda]]).
- At fixed $\beta$ all physics shrinks to a point ([[t-af-fixed]]). The bare coupling must follow $\beta \approx 2b_0\log(1/a)$.
- The 2026 construction proves the tuning law [[eq-af-thm41]] and the short-distance law [[eq-af-thm72]].
- Toward long distance the coupling grows and the small parameter is used up. The mass gap lies in that direction and is open.

Chapter [[balabans-wall]] tries to turn the good direction into a proof and meets the obstacle that stood for more than thirty years.
:::
