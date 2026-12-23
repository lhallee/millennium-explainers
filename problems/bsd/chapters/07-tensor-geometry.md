---
id: tensor-geometry
title: What it costs to share a label
part: 3
summary: Put the factors of a tensor at points of a plane, find the price of a label they share, and carry the resulting lower bound over to lattices, flags, and reductions modulo primes.
needs: [rank-one-wall]
---

::: plain
Suppose three people stand at the corners of a triangle and all need to know the same secret bit. How much wire does it take to tell them? This chapter gives a precise answer, half the perimeter of the triangle, and shows that no clever scheme can do it for less. A bound that no scheme can beat is a powerful tool. If a strange object would let us beat it, then the strange object does not exist.
:::

Chapter [[rank-one-wall]] ended with a demand. In higher rank we need to count directions without exhibiting points. The proofs of December 2026 do this with inequalities, and the inequalities come from a part of algebra that has no elliptic curves in it. We need five ideas from there: tensors and their restrictions, prices, a version that tolerates errors, flags, and common quotients. Each one is first tested on a small case.

One pattern will return in chapters [[elliptic-rh]], [[sha-is-finite]], and [[function-fields]]. Assume that a forbidden object exists. Build from it something that is too cheap. Contradict a lower bound for the cost.

## Tensors as shared labels {#tg-tensors}

Let $S$ be a finite set of sites, and give each site $s$ a vector space $V_s$ over a field. A tensor on $S$ is an element of $\bigotimes_{s\in S}V_s$. With two sites this is a matrix. With three it is a cube of numbers.

The most important tensor for us is the one that shares a label. If the label takes $q$ values, it is
$$
\Delta_S(q)=\sum_{i=1}^{q}\ \bigotimes_{s\in S}e_i .
$$ {#eq-tg-label}
Every site holds the same basis index $i$. With two sites $u$ and $v$ this is the identity matrix of size $q$, and we call it a wire from $u$ to $v$. It carries $\log_2q$ bits.

There are three operations. The direct sum $T\oplus T'$ places two tensors in separate blocks. The tensor product $T\otimes T'$ makes each site hold both, so labels multiply: $\Delta_S(q)\otimes\Delta_S(q')=\Delta_S(qq')$. The third operation is a comparison.

:::: definition {#d-tg-restriction title="Restriction"}
The tensor $T$ restricts to $T'$, written $T\ge T'$, if $T'$ can be obtained from $T$ by applying one linear map at each site.
::::

Restriction means that the sites work without talking to each other. Whatever they can make from $T$ by local processing is at most as valuable as $T$. For matrices this is familiar, since $T'=ATB$ implies $\rank T'\le\rank T$.

Strassen asked for all quantities that behave as rank does [@strassen1988].

:::: definition {#d-tg-spectral title="Spectral point"}
A spectral point is a function $F$ from tensors on $S$ to nonnegative real numbers with $F(0)=0$ and $F(1)=1$, where $1=\Delta_S(1)$, that is additive for $\oplus$, multiplicative for $\otimes$, and does not increase under restriction.
::::

:::: proposition {#p-tg-rank title="With two sites there is only one spectral point, the rank"}
If $S$ has two elements, then $F(T)=\rank T$ for every spectral point $F$.
::::

::: proof
A matrix of rank $r$ restricts to the identity matrix of size $r$, and the identity matrix restricts back to it. So both have the same value under $F$. The identity matrix of size $r$ is a direct sum of $r$ copies of $1$, and additivity gives the value $r$.
:::

With three or more sites there are many spectral points, and finding them is hard. The same argument still fixes one value. Since $\Delta_S(q)$ is a direct sum of $q$ copies of $1$, every spectral point on $S$ gives it the value $q$.

## Why averaging cuts fails {#tg-cuts}

There is a tempting way to make a spectral point. Cut the set of sites in two, read the tensor as a matrix, and take the rank. Then average over several cuts, geometrically, because ranks multiply under $\otimes$. Does this work?

Test it on a square with one vertical and one horizontal cut. Let $T_1$ be a one-bit wire across the first cut only, and $T_2$ a one-bit wire across the second cut only. Their ranks over the two cuts are
$$
T_1:(2,1),\qquad T_2:(1,2),\qquad T_1\oplus T_2:(3,3).
$$
The geometric means are $\sqrt2$, $\sqrt2$, and $3$. Additivity would require $2\sqrt2=2.828\ldots$ in place of $3$. So the average over two cuts is not a spectral point [@openai-etg, pp. 2-3]. The paper has to find functions for which addition holds exactly, and these depend on the positions of the sites in a more subtle way.

## The price of a shared label {#tg-price}

Place the sites at points of the plane. We want a price $H(T)$, measured in bits times length, that charges a one-bit wire its length. What must a label shared by all of $S$ cost? The answer involves the width of $S$.

:::: definition {#d-tg-width title="Mean width"}
For a finite set $S$ in the plane, let $w_S(\varphi)$ be the length of its shadow on a line of direction $\varphi$. The normalized mean width is
$$
W(S)=\frac12\int_0^{\pi}w_S(\varphi)\,\dd\varphi .
$$ {#eq-tg-width}
For a set in $\RR^d$ it is $W(S)=\sqrt{2\pi}\,\EE\max_{s\in S}\langle g,s\rangle$, where $g$ is a standard Gaussian vector.
::::

The factor is chosen so that a segment gets its length. A segment of length $d$ has shadow $d\abs{\cos\varphi}$, and $\frac12\int_0^\pi d\abs{\cos\varphi}\,\dd\varphi=d$.

:::: proposition {#p-tg-triangle title="A triangle has mean width equal to half its perimeter"}
If $S$ is the set of corners of a triangle with perimeter $P$, then $W(S)=P/2$.
::::

::: proof
Project the triangle to a line. One corner lands between the other two, so the longest of the three projected edges is the sum of the other two. The shadow is the longest one, hence it is half the sum of the three projected edges. Integrate over $\varphi$. Each edge contributes its own length, so $W(S)$ is half the sum of the edge lengths.
:::

The triangle with sides 3, 4, and 5 has $W=6$. If a corner moves onto the opposite edge, then $W$ becomes the length of that edge. A third site on the straight wire between two others gets the label for free. For any finite planar set, $W$ is half the perimeter of the convex hull.

::::: card {#t-tg-euclid kind="theorem" title="The price of a shared label is its mean width" source="openai-etg"}
:::: statement
Over every field there are prices $H$, one for each finite set $S$ of sites in a Euclidean space and compatible with each other, such that a wire with $q$ values between $u$ and $v$ costs $\norm{u-v}\log_2q$, and
$$
H(\Delta_S(q))=W(S)\log_2q .
$$ {#eq-tg-price}
For each $S$ with $W(S)>0$ there is a spectral point $F_S$ with $H=W(S)\log_2F_S$ on the tensors on $S$.
::::
:::: plain
Once we agree that wire is paid by length, the cost of telling everyone the same thing is determined by the shape of the group.
::::
:::: why
The price cannot increase under restriction. So any procedure that starts from given wires and ends with a shared label must have used wires of at least that price. This is the lower bound that later chapters contradict.
::::
:::: idea
A set of sites on which such prices exist is called a spectral flat. One shows that flats of every dimension exist. If there were a largest one, networks of wires could be compressed so well that a simple count on a grid fails.
::::
:::: sketch {loc="Theorems 1.1 and 1.2, pp. 2-3"}
We quote this theorem, and give only the outline of its proof. On a line, prices exist. Assume that $k$ is the largest dimension of a spectral flat. Then the corners of a cube of dimension $k+1$ cannot carry compatible prices. Strassen's duality turns this absence into a construction: some network of wires can be simulated by a cheaper one. Repeating the construction, with
borrowed wires that are returned at the end, compresses networks on a large grid. A trace computed on the grid then contradicts the compression. So flats of every finite dimension exist. The formula for shared labels is forced afterwards. Copying a label along a segment costs nothing (Proposition 5.2), a site can be inserted (Theorem 3.1), and distances satisfy a condition of nonpositive
curvature (Theorem 4.3). Theorem 5.3 combines them.
::::
:::: example
Take an equilateral triangle with side 1. Three separate one-bit wires along the edges cost $3$. One bit shared by all three corners costs $3/2$. So for the price of three wires we could hope for two shared bits. Strassen had shown that this rate is reached in the limit of many copies [@strassen1987], so the price is exact here.
::::
:::: used
The version with errors, [[t-tg-errors]], builds on it, and chapter [[elliptic-rh]] depends on that version.
::::
:::::

The finite-dimensional Euclidean theorem is formalized in Lean. The scope note for its family points to `SpectralFlatLaw.lean`, lines 98 to 104 [@openai-lean-379].

:::: figure {#f-tg-width viz="bsd-mean-width" height="420"}
Sharing one bit among three sites costs half the perimeter of their triangle, which is half the cost of three separate wires.

```vizspec
Purpose: show that the price of a shared label is an average shadow, and compare it with separate wires.
Scene: left, a triangle with three draggable glass sites. Parallel light falls in direction phi and casts the shadow of the triangle on a line. A small plot below shows w_S(phi) for phi from 0 to pi,
  and the area under it fills as phi moves. Right, two glass bars labeled "one bit" with height P/2 and "three wires" with height P.
Math: W(S) = (1/2) * integral from 0 to pi of w_S(phi) d phi = P/2, where P is the perimeter. In each direction the shadow is half the sum of the three projected edges.
Controls: drag the three sites. Slider for phi. Button "Two cuts" that replaces the bars by the values sqrt(2), sqrt(2), and 3, with a mark at 2*sqrt(2) = 2.828.
Motion: phi sweeps once on load, and the area fills. The bars follow the triangle without delay. The fill of the upper bar is the running integral up to phi and is labeled as such. The outline is the full W(S), and its value does not change with phi.
Colors: teal shared label and area, blue wires, red for the mismatch between 3 and 2.828.
Default state: the triangle with sides 3, 4, and 5, so W = 6 and the wires cost 12.
Data: none. All values are computed from the positions.
Checks: sides 3, 4, 5 give W = 6. Numerical integration agrees with P/2 to 0.001. If the sites are collinear, W is the longest distance.
Reader takeaway: one label for everyone is cheaper than all pairs of wires, and its cost is a definite geometric number.
```
::::

## A bound that survives two kinds of error {#tg-errors}

In arithmetic the objects are never exact. We will build a tensor that approximates a shared label, with an error that is small as a real number and another error that is large but divisible by a high power of 2. Does the lower bound survive?

Look first at matrices. Suppose the ideal object is the identity matrix $I$ of size $n$, and we hold a matrix $Z$ that is only close to it.

:::: proposition {#p-tg-errors title="Neither kind of error alone can lower the rank of the identity"}
If $Z=I-L$ with a real matrix $L$ of operator norm less than 1, then $\rank Z=n$. If $Z=I-2G$ with an integer matrix $G$, however large, then $\rank Z=n$.
::::

::: proof
In the first case $Zx=0$ gives $x=Lx$, so $\norm x\le\norm L\norm x$ and $x=0$. In the second case $Z$ reduces to the identity modulo 2. So $\det Z$ is odd, and it is not zero.
:::

The two arguments use different absolute values, the real one and the 2-adic one. The difficulty is to use both at once, and to do it for tensors with prices in place of matrices with ranks. The next theorem does this. It writes $P(Y)$ for the price of a tensor, now in natural logarithms.

::::: card {#t-tg-errors kind="theorem" title="The price survives a small error and a divisible error together" source="openai-atg"}
:::: statement
Let $Y\ne0$ be a tensor product of shared labels on a planar set $S$, and let $Y=Z+G+L$. Let the entries of $Z$ lie in $2^{-b}\ZZ$ and those of $G$ in $2^q\ZZ$, and put
$$
\alpha=\log\Bigl(1+\frac{3\norm L_F}{\norm Y_F}\Bigr),\qquad \beta=\frac b{b+q}.
$$ {#eq-tg-alpha}
If $\alpha+\beta<1$, then
$$
(1-\alpha-\beta)\bigl(P(Y)-P(Z)\bigr)\le(\alpha+\beta)\operatorname{diam}(S)\log D_Y+\Delta(S)\log3 .
$$ {#eq-tg-errors}
Here $D_Y$ is the number of entries of $Y$, and $\Delta(S)$ is a constant that depends only on $S$. No bound on the size of $G$ is assumed.
::::
:::: plain
If something looks like a shared label up to small noise and up to multiples of a large power of 2, then it costs almost as much as the shared label.
::::
:::: why
Arithmetic constructions produce exactly these two errors. Real analysis controls sizes, and congruences control divisibility. The theorem lets both kinds of information count in one inequality.
::::
:::: idea
Interpolate between the real and the 2-adic absolute value. The loss on each side is measured by $\alpha$ and $\beta$, and the sum of the losses must stay below 1.
::::
:::: sketch {loc="Theorem 1.1, pp. 2-3"}
The model is a bound for the rank of a matrix under both errors (Theorem 2.1, p. 6), a joint version of [[p-tg-errors]]. The paper then builds planar prices from ranks in a way that keeps such bounds. Taking high tensor powers removes constant factors, since prices add under $\otimes$ and constants do not grow. We quote the general bound. It has no Comparator statement of its own
[@openai-lean-382].
::::
:::: example
Take the unit equilateral triangle and try to copy $n$ bits to all three corners up to relative errors with $\norm{L_n}_F/\norm{Y}_F^{n}\to0$ and $b_n/q_n\to0$. Then $\alpha$ and $\beta$ tend to 0. After division by $n$ the right side of [[eq-tg-errors]] tends to 0, so the exact part still needs at least $3n/2-o(n)$ bits of wire capacity (Corollary 1.2).
::::
:::: used
The proof for the zeros in chapter [[elliptic-rh]] uses the arithmetic form of this bound. It is transferred to number fields by the trace (Theorems 16.4 and 16.7, p. 75).
::::
:::::

## Lattices and arithmetic degree {#tg-degree}

The remaining tools translate geometry into arithmetic. The first is a notion of size for spaces of sections. Over $\QQ$ such a space is a free $\ZZ$-module $\Lambda$ of finite rank with a norm on $\Lambda\otimes\RR$.

:::: definition {#d-tg-degree title="Arithmetic degree"}
The arithmetic degree of a normed lattice $\Lambda$ is $\deg\Lambda=-\log\operatorname{covol}(\Lambda)$.
::::

A lattice with short vectors has a small covolume and a large degree. A sublattice of index $n$ has covolume $n$ times larger, so its degree is smaller by $\log n$. For a small example let $v=(x,y,z)$ be an integer vector without common factor. The lattice $\ZZ v$ has covolume $\norm v$, and
$$
-\deg\ZZ v=\tfrac12\log(x^2+y^2+z^2).
$$ {#eq-tg-point}
This is a height of the point $(x:y:z)$, of the same kind as the logarithmic height in chapter [[rational-points]]. The lattice of integer linear forms that vanish at $(x:y:z)$ has the same covolume. The rank paper uses this as its first example of how points enter through degrees [@openai-bsd, p. 6].

## Flags and their joint law {#tg-flags}

Sections of a line bundle can vanish at a point to order 0, 1, 2, and so on. The sections that vanish to order at least $u$ form a subspace, and the subspaces decrease. That is a flag.

:::: definition {#d-tg-flag title="Flag, joint law, and pairing"}
A flag $F$ on a finite-dimensional space $V$ is a decreasing family of subspaces $F^uV$ that starts at $V$ and ends at $0$. For two flags $F$ and $G$ there are random levels $X$ and $Y$ with
$$
\Pr(X\ge u,\ Y\ge v)=\frac{\dim(F^uV\cap G^vV)}{\dim V}.
$$ {#eq-tg-law}
This is their joint law. The pairing is $\langle F,G\rangle=\EE[XY]$, and the distance is $\norm{F-G}=\sqrt{\EE(X-Y)^2}$.
::::

The law exists because any two flags have a common adapted basis: each level of both flags is spanned by some of the basis vectors. Pick one basis vector at random, and read off its two levels. The distance is the root mean square difference of the levels [@openai-bsd, Definition 2.1, p. 13].

Three flags are different, and one small example is worth remembering. In a plane $V$ take three distinct lines, and let each define a flag with $F^0V=V$, $F^1V$ equal to the line, and $F^2V=0$. Two distinct lines meet in $0$, so for each pair the levels are $(1,0)$ or $(0,1)$ with probability $\frac12$ each. In each pair exactly one level equals 1. If a joint law for all three
existed, then $X_1+X_2=X_2+X_3=X_1+X_3=1$, and the sum $X_1+X_2+X_3$ would be $\frac32$. That is impossible for integers. So flags behave like vectors in pairs, and arguments with three or more need care.

Why do flags matter for points on curves? If two points are close, or if two families of sections see the same data, then their flags are close. Distances between flags become a geometry in which we can pack, average, and count.

## What two evaluations have in common {#tg-common}

The last tool is the source of all primes in the following chapters. Suppose we impose two conditions on a lattice, each of index $p$. Together they usually have index $p^2$. When is it less?

:::: proposition {#p-tg-common title="Evaluations that agree modulo $p$ cost only one factor of $p$"}
Let $u$ and $v$ be integers and $p$ a prime. The pairs $(u,v)$ for which both $u$ and $u+pv$ are divisible by $p$ form a sublattice of $\ZZ^2$ of index $p$. The pairs for which both $u$ and $v$ are divisible by $p$ form a sublattice of index $p^2$.
::::

::: proof
Since $u+pv\equiv u\bmod p$, the two conditions of the first case are the same condition. It holds for one residue of $u$ out of $p$. In the second case the conditions are independent.
:::

:::: definition {#d-tg-common title="Common quotient"}
Let two evaluation maps on a lattice be given, each with values in its own finite group. If both values determine the same element of a finite group $Q$, then $Q$ is a common quotient of the two evaluations. It lowers the joint index by the factor $\#Q$.
::::

In terms of covolumes the first sublattice of [[p-tg-common]] costs $\log p$ and the second costs $2\log p$. The difference $\log p$ is the information that the two evaluations share [@openai-bsd, Definition 1.6, p. 6].

This is where the points modulo $p$ enter a global inequality. Two maps on a curve that agree modulo $p$ at some points have a common quotient there, and its size is $p$ to the number of such points. Frobenius is the best source of such maps. So the numbers $A(p^j)$ will appear with the weight $\log p$, and that is the shape of the sums we want to control.

:::: figure {#f-tg-common viz="bsd-common-quotient" height="420"}
Two evaluations that agree modulo $p$ carry less joint information, by exactly $\log p$.

```vizspec
Purpose: make the common quotient of two evaluations visible as a missing factor p in an index.
Scene: left, the lattice of integer pairs (u,v). Middle, its image under (u,v) -> (u, u+pv), drawn as gold sites on a faint grid of all pairs. Right, two rings of p beads each, for the residues of the
  two values. The two rings are joined by a teal axle and turn together.
Math: u + pv = u mod p. The image has index p in Z^2, so its density is 1/p. The joint condition "both values are 0 mod p" has index p instead of p^2.
Controls: p in {2, 3, 5, 7, 11}. Drag the point (u,v). Toggle "Unrelated forms", which replaces u+pv by v, separates the rings, and fills all sites.
Motion: dragging the point turns the rings by the residues. The toggle slides the axle out.
Colors: teal common quotient, gold lattice sites, red impossible sites.
Default state: p = 5, (u,v) = (2,1), values (2,7), both rings at residue 2. The live number reads log 5 = 1.609.
Data: none.
Checks: the density of gold sites in a window whose sides are multiples of p is exactly 1/p. With unrelated forms the density is 1 and the live number is 0.
Reader takeaway: agreement modulo p is a quantity of information, and it is measured by log p.
```
::::

::: warning
The theorems on prices are statements about tensors over a field. They do not mention elliptic curves. The arithmetic enters through constructions that turn sections, reductions, and Frobenius maps into tensors, and these constructions fill most of the pages of the source papers. In the following chapters we explain what is built and what it contradicts, and say where we compress.
:::

::: recap
A label shared by a set of sites costs its normalized mean width, and for a triangle this is half the perimeter. Averages of ranks over cuts do not have this property, and the existence of prices that do is a theorem. The bound survives a small error and a highly divisible error at the same time. Arithmetic degree measures lattices, flags have a joint law in pairs, and two evaluations
that agree modulo $p$ share $\log p$ of information. Chapter [[elliptic-rh]] uses these tools for the first time, against a zero of $L(E,s)$ in the wrong place.
:::
