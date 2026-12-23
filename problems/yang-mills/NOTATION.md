# Yang-Mills: notation

One meaning per symbol for the whole page. The main session owns this file. The conventions follow the
Yang-Mills group's first assessment, so that formulas quoted from it need no translation. If you need a symbol
that is not here, use the standard one, and list it in your report so it can be added.

## The group and the gauge field

| Symbol | Meaning |
| --- | --- |
| $G$ | a compact simple gauge group, realized as a closed matrix group $G \subset \UU(m)$ |
| $m$ | the size of those matrices, so the running example is $\SU(m)$ with $m = 2$ or $3$ (never a mass) |
| $\lieg$ | the Lie algebra of $G$, made of anti-Hermitian matrices |
| $\dim_{\RR}\lieg$ | its real dimension: 3 for $\SU(2)$ and 8 for $\SU(3)$ |
| $\Cg$ | the adjoint Casimir constant, equal to $m$ for $\SU(m)$ |
| $\langle X, Y\rangle_{\lieg}$ | the inner product $-m^{-1}\,\Re\Tr(XY)$ on $\lieg$ |
| $x, y$ | points of Euclidean space-time $\RR^4$ |
| $\mu, \nu$ | the four coordinate directions, 0 to 3, with 0 the Euclidean time |
| $A_\mu(x)$ | the gauge field, or connection, with values in $\lieg$ |
| $F_{\mu\nu}$ | the curvature $\partial_\mu A_\nu - \partial_\nu A_\mu + [A_\mu, A_\nu]$, written $F = \dd A + A \wedge A$ without indices |
| $D_\mu X$ | the covariant derivative $\partial_\mu X + [A_\mu, X]$ |
| $h(x)$ | a gauge transformation, one group element at each point |
| $\Hol(\gamma)$ | the holonomy: the group element obtained by parallel transport around a closed path $\gamma$ |

## The lattice

| Symbol | Meaning |
| --- | --- |
| $a$, $a_N$ | the lattice spacing, and its value at cutoff index $N$, with $a_N \to 0$ |
| $N$ | the ultraviolet index: larger $N$ means a finer lattice |
| $p$, $L_p$ | the volume index, and the side of the periodic box, with $L_p \to \infty$ |
| $e$, $U_e$ | a lattice edge, and the element of $G$ that lives on it |
| $\plaq$, $U_{\plaq}$ | an elementary square, or plaquette, and the ordered product of its four edge elements |
| $\dd h(U)$ | Haar probability measure on $G$ |
| $g_0$, $\beta$ | the bare coupling, and $\beta = 1/g_0^2$ in the assessment's convention (many texts use $2m/g^2$) |
| $\beta_{N,p}$ | the value of $\beta$ used at cutoff $N$ in box $p$ |
| $Z$ | the normalizing constant of a lattice measure |
| $\expect{\cdot}$ | the average in a lattice measure or a vacuum state |
| $W(C)$ | a Wilson loop, $\tfrac1m\Re\Tr$ of the holonomy around the closed curve $C$ |

## The renormalization group

| Symbol | Meaning |
| --- | --- |
| $r$ | the length scale at which we look, with small $r$ the ultraviolet |
| $g(r)$ | the running coupling at length $r$ |
| $\gW(r)$ | the particular running coupling defined by blocking the Wilson action down to length $r$ |
| $b_0$ | the one-loop coefficient $11\Cg/(48\pi^2)$ |
| $b_k$ | the odd block factor, at least 3, of the $k$-th coarsening step |
| $k$ | the number of coarsening steps performed |
| $\bar\beta$ | the fixed reference value that $1/g^2$ reaches after all $N$ steps |
| $\Lambda$ | the length-independent energy scale carried by the running coupling |

## Correlations and axioms

| Symbol | Meaning |
| --- | --- |
| $v$ | a label for a gauge-invariant local field, such as $\Tr F_{\mu\nu}F_{\mu\nu}$, or a list of labels |
| $d$ | the degree of a label: each curvature counts 2 and each derivative counts 1 |
| $f$ | a smooth test function that vanishes near coinciding points |
| $S_p(v;f)$ | continuum Euclidean correlations in the box of side $L_p$ |
| $\Smix(v;f)$ | a subsequential infinite-volume limit of the $S_p$ |
| $\Sph(v;f)$ | the correlations of one component, or phase, labeled by $\xi$ |
| $\nu(\xi)$ | the probability measure that mixes the phases (elsewhere $\nu$ is a direction index) |
| $W_\xi$ | the real-time Wightman distributions of a phase; with a curve in the parentheses, $W(C)$ is a Wilson loop |
| $\refl$ | reflection of Euclidean time, $\refl(t, \mathbf x) = (-t, \mathbf x)$, or across another named hyperplane |
| $T_{\mu\nu}$ | the stress tensor |
| $\Theta$ | the centered trace of the stress tensor (never the reflection) |
| $\Hilb$ | the physical Hilbert space |
| $\vac$ | the vacuum vector in $\Hilb$ |
| $H$, $P$ | the Hamiltonian, and a component of the momentum |
| $\Phi_v(f)$ | the reconstructed quantum field with label $v$, smeared by $f$ |

## The open half

| Symbol | Meaning |
| --- | --- |
| $\spec(H)$ | the spectrum of the Hamiltonian |
| $\Delta$ | a mass gap: a number $\Delta > 0$ with $\spec(H) \subset \{0\} \cup [\Delta, \infty)$ |
| $\sigma$ | the string tension, the coefficient of area in a Wilson loop |
| $\kappa$ | the coefficient of perimeter in a Wilson loop |
| $R$, $T$ | the sides of a rectangular Wilson loop; with indices, $T_{\mu\nu}$ is the stress tensor |

## The rotation theorem of chapter 10

| Symbol | Meaning |
| --- | --- |
| $n$ | the number of fields in a correlation |
| $\ell$ | an angular frequency, an integer |
| $M_n$ | the largest $\lvert\ell\rvert$ with a nonzero coefficient near narrow configurations of $n$ points |

## Local symbols, chapter by chapter

These letters are used only inside the chapter named, and each is defined there at first use. The last column flags a
letter that means something else in the tables above.

### Chapter 6

| Symbol | Meaning | Elsewhere |
| --- | --- | --- |
| $b$ | a block factor that is the same at every step | |
| $Q$, $Q_k$ | the block-averaging map, and the one used at step $k$ | |
| $V = Q(U)$ | the coarse configuration | |
| $\mu$, $\mu'$ | the probability laws of the fine and coarse configurations | directions |
| $S'$ | the action of the coarse law | |
| $T$ | a tree of edges on which the gauge is fixed | a loop side |
| $h_j$, $n$ | the gauge transformation at site $j$ of a ring, and the number of sites | $n$ counts fields |
| $\theta$, $\theta_c$ | the angle of a plaquette, and the threshold between small and large | |
| $p(\beta)$ | the probability that a plaquette is large | $p$ indexes volumes |
| $c$ | the constant in the lower bound on that probability | |

### Chapter 7

| Symbol | Meaning | Elsewhere |
| --- | --- | --- |
| $D_N$ | the product of the first $N$ block factors | $D_\mu$ is a derivative |
| $L_{v_j}(x;U)$ | the lattice observable that stands for the label $v_j$ | $L_p$ is a box side |
| $c_j(N,p;v)$ | the coefficients that combine lattice observables | |
| $I_{N,p}(v,x;U)$ | the renormalized observable built from them | |
| $C_{N,p}(v;f)$ | its lattice correlation, smeared by $f$ | $C$ is a loop |
| $u$, $w$, $w^{(N)}$ | the variables of the one-dimensional toy flow, with $u = 1/g^2$ | |
| $c$, $\gamma$ | the constants of the toy flow, with $c = 2b_0\log b$ | $\gamma$ is a path |

### Chapter 8

| Symbol | Meaning | Elsewhere |
| --- | --- | --- |
| $K$, $M_K$, $\omega_K$ | a compact set, with the bound and the modulus of continuity that hold on it | |
| $p(j)$, $q(k)$ | sequences of volume indices | |
| $X$, $\xi$ | the compact metric space of phases, and a point of it | |
| $\Hilb_0$, $P_0$ | the space of translation-invariant vectors, and the projection onto it | $P$ is a momentum |
| $A$ | an observable | the gauge field |
| $\tau_s$ | the shift by $s$ | |
| $\chi$ | a smooth cutoff function | |
| $w$ | the weight of a phase in the two-phase model | |

### Chapter 9

| Symbol | Meaning | Elsewhere |
| --- | --- | --- |
| $D(r)$ | the two-point function of $\Theta$ at distance $r$ | $D_\mu$ is a derivative |
| $\xi_*$ | the selected phase | |
| $e_0$ | the unit vector in the time direction | $e$ is an edge |
| $F^2$, $F^\alpha_{\mu\nu}$ | the squared curvature summed over all indices, and its color components | |
| $K_{m,q,h}(r)$ | one term of a finite free-field expression, with mass $m$, integer $q$, and function $h$ | $m$ is the matrix size |
| $E$ | the energy variable inside that term | |
| $W(r)$, $V(r)$ | a finite sum of such terms, and its leading behavior | $W(C)$ is a loop |
| $a_\nu$, $\alpha_\nu$, $k_\nu$ | the coefficient, power, and logarithm power of term $\nu$ | $a$ is the spacing |
| $g_X(r)$ | a coupling measured in the constructed theory | |
| $K$, $C_k$, $A_K$ | a finite order, the reference coefficients, and the constant in the error bound | |

### Chapter 10

| Symbol | Meaning | Elsewhere |
| --- | --- | --- |
| $\alpha$, $\varphi$ | the angles of a mirror and of a line | |
| $z = s e^{i\theta}$ | a point of the rotated plane in polar form | |
| $\omega$, $p$ | the energy and momentum of a state | $p$ indexes volumes |
| $D_n(\theta)$ | the change of an $n$-field correlation under rotation by $\theta$ | $D_\mu$ is a derivative |
| $c_\ell$ | its Fourier coefficients | |
| $\beta$ | the size of an imaginary angle | the inverse coupling |
| $\delta_n$ | the step $M_{2n} - M_{2n-2}$ | |
| $s$ | the first positive step | |
| $d$ | the dimension of space in the claimed theorem | a degree |
| $\mu$, $F$, $\chi$ | a probability law, its random field, and a test function | $F$ is the curvature |

### Chapter 11

| Symbol | Meaning | Elsewhere |
| --- | --- | --- |
| $\mathcal D$, $C_\psi$ | a dense set of vectors, and a constant that depends on the vector $\psi$ | |
| $E_0$ | an energy below the proposed gap | |
| $Q$ | a spectral projection of $H$ | a blocking map |
| $V(R)$ | the energy of a static pair at separation $R$ | |
| $K_1$, $I_1$, $I_2$ | modified Bessel functions | |
| $w(\beta) = I_2/I_1$ | the average of one plaquette in two dimensions | |
| $U_{i,j}$, $P_{i,j}$ | edges and plaquettes, indexed by column and height | $P$ is a momentum |

## Status words

These words carry the page's honesty, so they have fixed meanings.

| Word | Meaning |
| --- | --- |
| proved | in the OpenAI submissions, compiled in Lean, and described as proved by the Yang-Mills group |
| checked | re-derived or restated by the group and accepted by Comparator |
| under review | claimed, but the group says that human comparison is still in progress |
| conditional | the deduction is complete once stated inputs are granted, and some inputs are not proved |
| open | nobody has claimed a proof that the group has accepted |

## Colors in figures

The same color means the same thing in every figure of the page. Color never carries a meaning alone: a second
cue, such as a dash pattern, a fill, or a short label, always repeats it.

| Color | Meaning |
| --- | --- |
| `gold` | the gauge field itself: edges, holonomies, plaquettes, curvature, and the measured value of a loop |
| `blue` | short distance and weak coupling: the small-field region, free Maxwell comparison, the perturbative curve |
| `teal` | proved or positive: a limit that exists, a check that passed, a nonnegative quantity (solid line, filled shape) |
| `red` | control lost or not proved: large fields, strong coupling, a failed positivity, an open claim (dashed line, hollow shape) |
| `violet` | mirrors and what they build: reflection planes, the Hilbert space, the vacuum, the spectrum |
| `muted` | scaffolding: lattice sites, axes, grids, and reference shapes |
