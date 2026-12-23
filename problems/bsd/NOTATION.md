# Notation for the BSD page

One symbol, one meaning, in every chapter and every figure. The macros are in `macros.yml`. The shared macros of
`AUTHORING.md` (`\QQ`, `\ZZ`, `\FF`, `\RR`, `\CC`, `\abs`, `\norm`, `\dd`, `\eps`) are also available.

## The curve and its two counts

| Symbol | Source form | Meaning | First chapter |
| --- | --- | --- | --- |
| $E$ | `E` | Elliptic curve $y^2=x^3+ax+b$ over $\QQ$ with $\Delta\neq0$ | 01 |
| $O$ | `O` | Point at infinity, the zero of the group law | 01 |
| $E(\QQ)$ | `E(\QQ)` | Group of rational points, $E(\QQ)\cong\ZZ^{r}\oplus E(\QQ)_{\tors}$ | 01 |
| $\ralg$ | `\ralg` | Algebraic rank, $\rank E(\QQ)$ | 01 |
| $\hhat(P)$ | `\hhat(P)` | Canonical height, normalized as below | 01 |
| $\#E(\FF_p)$ | `\#E(\FF_p)` | Number of points modulo a good prime $p$, with $O$ included | 02 |
| $a_p$ | `a_p` | Trace of Frobenius, $a_p=p+1-\#E(\FF_p)$ | 02 |
| $\theta_p$ | `\theta_p` | Frobenius angle, $a_p=2\sqrt p\cos\theta_p$ with $0\le\theta_p\le\pi$ | 02 |
| $A(p^j)$ | `A(p^j)` | $p^j+1-\#E(\FF_{p^j})=2p^{j/2}\cos(j\theta_p)$ at a good prime | 02 |
| $N$ | `N` | Conductor of $E$ | 03 |
| $L(E,s)$ | `L(E,s)` | Hasse-Weil L-function with its Euler factors at bad primes | 03 |
| $\Lambda(E,s)$ | `\Lambda(E,s)` | $(\sqrt N/2\pi)^s\,\Gamma(s)\,L(E,s)$ | 03 |
| $\varepsilon$ | `\varepsilon` | Sign in $\Lambda(E,s)=\varepsilon\,\Lambda(E,2-s)$ | 03 |
| $\ran$ | `\ran` | Analytic rank, $\ord_{s=1}L(E,s)$ | 04 |

## Descent and the leading term

| Symbol | Source form | Meaning | First chapter |
| --- | --- | --- | --- |
| $\Sel_n(E/\QQ)$ | `\Sel_n(E/\QQ)` | $n$-Selmer group | 05 |
| $\Sha(E/\QQ)$ | `\Sha(E/\QQ)` | Tate-Shafarevich group | 05 |
| $s_\ell$ | `s_\ell` | $\corank_{\ZZ_\ell}\Sel_{\ell^\infty}(E/\QQ)$ | 05 |
| $\Omega_E$ | `\Omega_E` | Real period, all real components counted | 04 |
| $\Reg_E$ | `\Reg_E` | Regulator, the determinant of the height pairing on $E(\QQ)/E(\QQ)_{\tors}$ | 04 |
| $c_p$ | `c_p` | Tamagawa number at a bad prime | 04 |
| $A/K$ | `A/K` | Abelian variety over a number field, or over a global function field in chapter 11 | 09 |

## The proof

| Symbol | Source form | Meaning | First chapter |
| --- | --- | --- | --- |
| $\Delta_S(q)$ | `\Delta_S(q)` | Tensor that shares one $q$-valued label among the sites in $S$ | 07 |
| $W(S)$ | `W(S)` | Normalized mean width of the convex hull of $S$ | 07 |
| $H(T;x)$ | `H(T;x)` | Price of the tensor $T$ with its indices placed at $x$ | 07 |
| $x=\log s$ | `x` | Logarithm of a frequency $s>0$, used only inside chapters 08 and 10 | 08 |
| $T_L$ | `T_L` | Triangular average of the counts $A(p^j)$ over $p^j<e^L$ | 08 |
| $M$ | `M` | Order of a hypothetical class $\xi\in\Sha(A/K)$ | 09 |
| $P$ | `P` | $\log p$ for the auxiliary prime of chapter 09. Points are $P,Q$ everywhere else | 09 |
| $\delta_e$ | `\delta_e` | Increment of the pairing when one digit is revealed | 09 |
| $m,\ \mathcal W,\ \mathcal Q$ | `m`, `\mathcal W`, `\mathcal Q` | Block size, transferred weight, and arithmetic defect in $2m\le\mathcal W\le m+\mathcal Q$ | 10 |

## Conventions to state in the text

1. **$\Sha$ in Latin letters.** The KaTeX fonts have no Cyrillic, so the macro prints "Sha". The chapter that
   introduces it names the Cyrillic letter in words.
2. **Two definitions of $a_p$.** Wiles counts affine solutions $N_p$ and writes $a_p=p-N_p$. This page counts $O$ as
   well and writes $a_p=p+1-\#E(\FF_p)$. The two agree because $\#E(\FF_p)=N_p+1$.
3. **Incomplete and complete L-function.** Wiles omits the factors at primes dividing $2\Delta$. Those factors are
   finite and nonzero at $s=1$, so the order of vanishing is the same. The leading coefficient is different, and the
   refined formula of chapter 04 uses the complete L-function.
4. **Height normalization.** The BSD paper uses the $\hhat$ with $2\hhat(P)=\lim_n 4^{-n}h_x([2^n]P)$. The low-corank
   paper builds its regulator from $\lim_n 4^{-n}h_x([2^n]P)$, which is $2\hhat(P)$. The leading-term formula on this page uses the
   regulator built from the pairing $\langle P,Q\rangle=\hhat(P+Q)-\hhat(P)-\hhat(Q)$, so that
   $\langle P,P\rangle=2\hhat(P)$ and the two papers agree. In the first half of its proof the BSD paper uses half of this
   pairing, so there $\norm{P}^2=\hhat(P)$. Chapter 10 says so when it takes an orthonormal basis.
5. **Center of the strip.** The center is $s=1$ and the critical line is $\Re s=1$. No chapter shifts to $\Re s=1/2$.
6. **Rank.** The bare letter $r$ is used only after the text says which rank it is, or after they are known to be equal.
7. **Reserved letters.** The paper's $W$ and $Q$ of chapter 10 are printed $\mathcal W$ and $\mathcal Q$ here, because
   $W(S)$ is a width in chapter 07 and $Q$ is a point in chapter 01.

## Colors in figures

The same color means the same thing in all twenty figures.

| Color | Meaning | Examples |
| --- | --- | --- |
| `gold` | Rational points and what they generate: the arithmetic side | $P$, $Q$, $P+Q$, $\ralg$, the regulator |
| `blue` | Counts modulo $p$ and the L-function: the analytic side | $\#E(\FF_p)$, $a_p$, $L(E,s)$, $\ran$ |
| `teal` | Local-to-global objects and proved statements | Selmer classes, $\Sha$, proved cells |
| `red` | Obstruction, contradiction, and open statements | Zero off the line, missing global point, open cells |
| `violet` | The center: $s=1$, the line $\Re s=1$, and equalities there | Critical line, $\ralg=\ran$ |
| `muted` | Axes, grids, supports, and inactive objects | Lattice dots, chords, helper lines |

Color is never the only signal. An open cell is also hatched, a proved cell is also filled, and a zero off the line has
a ring. Figures carry no title inside the drawing.
