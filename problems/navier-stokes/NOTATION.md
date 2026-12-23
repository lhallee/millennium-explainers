# Notation for the Navier-Stokes page

One symbol, one meaning, on the whole page, except for the local letters listed under "Local letters". Where a source uses a different letter, the last column or a note says so. The macros in `macros.yml` are the only problem macros. Shared macros such as `\RR`, `\norm{x}`, and `\eps` come from `AUTHORING.md`.

## Flow

| Symbol | Meaning |
|---|---|
| $x\in\RR^3$, $t\ge 0$ | position and time |
| $\TT^3=\RR^3/\ZZ^3$ | the unit torus, that is, period 1 in each coordinate |
| $u(x,t)\in\RR^3$ | velocity |
| $p(x,t)$ | pressure, fixed up to a function of $t$ |
| $f(x,t)$ | external force. "Unforced" always means $f\equiv 0$ |
| $\nu>0$ | viscosity. Set to 1 in both proofs and restored by scaling. $\nu=0$ is the Euler equation |
| $u_0$ | initial velocity (Fefferman writes $u^\circ$) |
| $\omega=\curl u$ | vorticity |
| $\nabla u$ | velocity gradient, with $(\nabla u)_{ij}=\partial_j u_i$ |
| $D=\tfrac12(\nabla u+\nabla u^{T})$ | rate of strain |
| $\Leray$ | Leray projection onto divergence-free fields |
| $\hat u(k)$ | Fourier coefficient at frequency $k$ |
| $T_*$ | first time at which the smooth solution stops |

## Norms and budgets

| Symbol | Meaning |
|---|---|
| $\norm{u}_{L^p}$, $\norm{u}_{L^\infty}$ | Lebesgue norm and maximum size, in space at one time |
| $\norm{u}_{\Hdot^1}=\norm{\nabla u}_{L^2}$ | the norm in which route two proves convergence |
| $E(t)=\tfrac12\norm{u}_{L^2}^2$ | kinetic energy |
| $Z(t)=\tfrac12\norm{\omega}_{L^2}^2$ | enstrophy |
| $C_c^\infty$ | smooth with compact support |

The letter $E$ also names an azimuthal profile in the OpenAI paper. On this page that profile is written $E_{\mathrm{prof}}$.

## Scaling and similarity

| Symbol | Meaning |
|---|---|
| $\mu$ | scaling factor: $u_\mu(x,t)=\mu\,u(\mu x,\mu^2t)$, and $\mu>1$ makes the flow smaller and faster |
| $\tau$ | time left before the singularity, $T-t$. In route one $T=1$ |
| $y=x/\sqrt{T-t}$ | self-similar position |
| $s=\log\frac{T}{T-t}$ | self-similar time. Blow-up is $s\to\infty$ |
| $\Per$ | period of the profile in $s$ |
| $\lambda=e^{-\Per}$ | factor by which the remaining time shrinks in one period. Lengths shrink by $\lambda^{1/2}$ |

Most texts write $\lambda$ for the scaling factor. Here $\lambda$ is kept for the Alpöge-Buckmaster factor, which is less than 1, so the free scaling factor is $\mu$.

## Route one, the forced flow

| Symbol | Meaning |
|---|---|
| $(r,\theta,z)$ | cylindrical coordinates |
| $h$ | small exponent, $0<h<1/100$ |
| $\lr\asymp\tau^{1/2}$, $\lz\asymp\tau^{1/2-h}$ | radius and height of the core |
| $q,\eta,X$ | similarity coordinates: $\tau=q(1-\eta^2)$, $z=q^{1/2-h}\eta$, $X=r^2/(2q)$ |
| $\Resid(u,p)=\partial_tu+(u\cdot\nabla)u-\Delta u+\nabla p$ | residual, equal to the force that the flow needs |
| $\uB,\pB$ | background flow and pressure, before the pulses |
| $T_{r\theta},T_{rz}$ | components of the stress left over in the annulus |
| $v_1,v_2$ | the two directions that a pulse family can supply, with weights $c_1,c_2>0$ |
| $w$ | the pulses, $w=\curl A_{\mathrm{wave}}$ |
| $\sigma_j=\tfrac15+\tfrac j{10}$ | exponent reached after $j$ correction steps |
| $\Rey_\theta\asymp\tau^{-h}$ | Reynolds number of the swirl |

## Unforced Euler

| Symbol | Meaning |
|---|---|
| $U_j$ | the exact smooth solution of generation $j$. $U_{j-1}$ is the parent and $U_j$ the child |
| $M(t)$ | parent velocity gradient along the path of the origin |
| $m(t)$, $v(t)$ | wave vector and velocity direction of a packet, with $m\cdot v=0$ |
| $k$ | packet frequency |

## Route two, the unforced flow

| Symbol | Meaning |
|---|---|
| $(W,q)$ | profile: velocity and pressure in $(s,y)$ variables |
| $R\in O(3)$ | isometry of the profile, $W(s+\Per,y)=R\,W(s,R^{-1}y)$. In Theorem 7.1 it is the identity |
| $\Wa$ | computed approximate profile |
| $u^*_T$ | the field built from $W$ that blows up at time $T$ |
| $\Mono$ | return map: the linearized flow over one period $\Per$ |
| $\Theta$ | radius with $e^{-\Per/4}<\Theta<1$ that separates kept from discarded modes |
| $\kappa$ | convergence rate, $\lambda^{\kappa}=\Theta$, so $0<\kappa<1/4$ |
| $\Cert$ | a certificate in the sense of Section 7.3 |
| $\alpha\in K$ | finite parameter vector of the approximate profiles, a symbol of the paper that the chapters do not use |
| $E_\iota(\theta,\varphi)$ | harmonic in the period and the angle, $\iota=(\iota_1,\iota_2)\in\ZZ^2$ |

Three clashes to avoid. In route one $q$ is a similarity coordinate and in route two it is the pressure of the profile, so chapters 8 and 9 never write a profile pressure as $q$ and chapters 10 and 11 say "profile pressure" at first use. The paper of Alpöge and Buckmaster uses $\kappa$ for a harmonic number in Appendix B, which this page writes as 19 because that is its value. The fractional exponent, also $\alpha$ in the Lean code, is written $a$ here.

## Local letters

These letters are reused. Each use stays inside one chapter, or inside one figure, and is defined where it appears. No chapter uses the same letter in two of these ways.

| Letter | Where | Meaning |
|---|---|---|
| $\alpha$ | chapters 4 and 8 | multi-index of a space derivative, only in $\partial_x^\alpha$ and in constants such as $C_{\alpha K}$ |
| $\alpha$ | chapter 7 | amplitude factor of a packet, as in $\alpha\delta^{-1}v\otimes m$ |
| $\alpha$ | sources only | parameter vector in the paper of route two, which the chapters call "the parameters" |
| $\alpha$ | sources only | fractional exponent in the Lean code, which this page writes $a$ |
| $\sigma$ | chapter 1, figure | strength of the projection, from 0 to 1 |
| $\sigma$ | chapter 5 | scaling exponent, $Q(u_\mu)=\mu^\sigma Q(u)$ |
| $\sigma_j$ | chapter 9 | exponent after $j$ correction steps, always with an index |
| $\sigma$ | chapter 10 | integration variable in the vector potential |
| $\sigma$ | chapter 11 | compactified radius, $\sigma=\abs{y}/(\abs{y}+L)$ |

## Words

| Word | Use |
|---|---|
| breakdown | the Clay word: no global smooth solution with the required properties exists |
| blow-up | some norm of a smooth solution goes to infinity at a finite time |
| forced, unforced | $f\not\equiv0$, $f\equiv0$. Never drop the word when a theorem is stated |
| Lean proves | the statement is a theorem in the named file. For route two always add what the hypothesis is |
| certificate | data that satisfy the conditions of Section 7.3 of the paper, and nothing else |

## Palette

Each color keeps one role in formulas, figures, and captions. The text never relies on color alone, so every colored object also has a label, a shape, or a line style.

| Color | Role | Second cue |
|---|---|---|
| `gold` | the exact flow or exact profile, and anything proved about it | thick solid line |
| `blue` | the smooth part: viscosity, background, approximate profile | thin solid line or soft fill |
| `teal` | vorticity, pulses, waves, and packets | striped or oscillating texture |
| `red` | residual, force, growth to infinity, and missing items | dashed line or hollow marker |
| `violet` | scaling, critical lines, the self-similar frame | dotted line |
| `muted` | axes, cells, grids, and geometry | hairline |
