Object.assign(window.MATH_LESSONS, {
  "c:vectors-as-arrows-and-as-lists-of-numbers": {
    intro: "A vector is an ordered list of coordinates. With two coordinates you can picture it as an arrow: the entries tell you how far to move along each axis. Adding vectors combines moves; multiplying by a single number, or scalar, scales the move.",
    formula: String.raw`\mathbf u+\mathbf v=(u_1+v_1,\ldots,u_n+v_n),\qquad a\mathbf u=(au_1,\ldots,au_n)`,
    example: String.raw`Take $\mathbf u=(2,1)$ and $\mathbf v=(-1,2)$. Walk along $\mathbf u$, then along $\mathbf v$ from its tip: the total move is $(2-1,1+2)=(1,3)$. Scaling $\mathbf u$ by $-2$ gives $(-4,-2)$, which points in the opposite direction and is twice as long. In NumPy, use one-dimensional arrays for u and v so that u + v adds entries; Python lists would concatenate instead.`,
    takeaway: "Coordinate order matters. A position is relative to an origin, but a displacement describes a move regardless of where it starts.",
    visual: {kind: "plot", x: "Horizontal move", y: "Vertical move", series: [{label: "Two moves, tip to tail", points: [[0, 0], [2, 1], [1, 3]]}, {label: "Resultant move", points: [[0, 0], [1, 3]]}], caption: "Both paths reach (1, 3); the straight segment represents the sum."},
    practice: [
      {title: "Calculate a difference", question: "If u=(3,-2) and v=(1,4), what is u-2v?", hint: "Double both entries of v before subtracting.", answer: "2v=(2,8), so u-2v=(3-2,-2-8)=(1,-10)."},
      {title: "Return to base", question: "A robot starts at (4,1), then moves by (-2,3) and (5,-1). What move takes it back to its starting point?", hint: "The return move cancels the sum of the two displacements.", answer: "The net move was (3,2), giving position (7,3). The return move is (-3,-2), bringing it to (4,1)."}
    ]
  },
  "c:linear-combinations-and-span": {
    intro: "A linear combination adds scaled copies of given vectors. Their span is the set of all outputs you can build this way, allowing any real coefficients, including zero and negative numbers. Checking whether a target lies in a span means solving for those coefficients.",
    formula: String.raw`\operatorname{span}(v_1,\ldots,v_k)=\{a_1v_1+\cdots+a_kv_k:a_1,\ldots,a_k\in\mathbb R\}`,
    example: "For v=(1,0,1) and w=(0,1,1), a v+b w=(a,b,a+b). The target (2,-1,1) is reachable using a=2 and b=-1. The target (2,-1,0) is not: those same first two coordinates force the third to equal 1.",
    takeaway: "A span is not limited to points between the given vectors. Arbitrarily large or negative weights are allowed.",
    practice: [
      {title: "Solve for coefficients", question: "Is (5,1) in the span of (1,1) and (1,-1)? If so, show how.", hint: "Write a+b=5 and a-b=1.", answer: "Add the equations to get 2a=6, so a=3 and b=2. The combination is (3+2,3-2)=(5,1)."},
      {title: "Check sensor capabilities", question: "Two controls produce changes (2,0,1) and (0,3,1) across three sensors. Can they produce a change of (4,3,4)?", hint: "The first two sensors fix both control settings.", answer: "The first setting must be 4/2=2 and the second 3/3=1. The third change is 2+1=3, not 4, so the target is outside the span."}
    ]
  },
  "c:linear-independence": {
    intro: "Vectors are linearly independent if no one can be made from the others. Equivalently, zero is produced by only the all-zero combination. Stack the vectors as columns and use elimination: a pivot is a leading entry marking an independent direction, and rank counts the pivots.",
    formula: String.raw`V=[v_1\ \cdots\ v_k],\qquad Vc=0\Rightarrow c=0\quad\Longleftrightarrow\quad\operatorname{rank}(V)=k`,
    example: String.raw`Use $v_1=(1,0,1)$, $v_2=(0,1,1)$, and $v_3=(1,1,2)$. The rows of $V$ are $(1,0,1),(0,1,1),(1,1,2)$. Subtract rows one and two from row three to get a zero row. There are two pivots, and $v_1+v_2-v_3=0$ exhibits dependence.`,
    takeaway: "Pairwise non-parallel vectors can still be dependent when there are three or more of them.",
    practice: [
      {title: "Find the third pivot", question: "Are (1,0,1), (0,1,1), and (1,1,3) independent?", hint: "Subtract rows one and two from the third row of the column matrix.", answer: "The new third row is (0,0,1). The first two rows have leading entries in columns one and two, so the rank is three and the vectors are independent."},
      {title: "Find a duplicate feature direction", question: "A model uses separate features for prepaid, postpaid, and total accounts. Across three stores the columns are (1,0,2), (2,1,0), and (3,1,2). Can these coefficients be estimated uniquely without constraints?", hint: "Can the third column be expressed with the first two?", answer: "The third column is the sum of the first two. Adding t to both original-feature coefficients and subtracting t from the total coefficient gives identical predictions, so least squares cannot identify them uniquely."}
    ]
  },
  "c:basis-and-dimension": {
    intro: "A basis is an independent set of vectors that spans a space. Every vector in the space has exactly one list of coefficients in that basis, called its coordinates. The number of basis vectors is the dimension, regardless of which basis you choose.",
    formula: String.raw`v=\sum_{i=1}^k c_i b_i,\qquad [v]_{\mathcal B}=(c_1,\ldots,c_k)^T,\qquad \dim\operatorname{span}(\mathcal B)=k\quad(\mathcal B\text{ independent})`,
    example: String.raw`The vector $(4,2)$ has standard coordinates $(4,2)$. In the ordered basis $((1,1),(1,-1))$, solve $a+b=4$ and $a-b=2$. This gives $a=3,b=1$. The arrow has not moved; its coordinates are now $(3,1)$.`,
    takeaway: "Changing the basis changes the coordinate list, not the vector. Reordering a basis also reorders its coordinates.",
    practice: [
      {title: "Read a new coordinate system", question: "Find the coordinates of (5,6) in the ordered basis ((1,0),(1,2)).", hint: "Only the second basis vector contributes to the second coordinate.", answer: "The second coefficient is 6/2=3. The first is 5-3=2. The basis coordinates are (2,3)."},
      {title: "Store a constrained signal", question: "Signals have the form (x,y,x+y,x-y). Give a basis and the stored coordinates of (8,2,10,6) in it.", hint: "Generate the signals for (x,y)=(1,0) and (0,1).", answer: "Use (1,0,1,1) and (0,1,1,-1). Their first two entries establish independence, and every signal is x times the first plus y times the second. The dimension is two and the stored coordinates are (8,2)."}
    ]
  },
  "c:vector-spaces-and-subspaces": {
    intro: "A real vector space has vector addition and real scaling, with rules that make these operations behave as expected. A subspace lives inside one, contains zero, and is closed under combinations: combining two allowed vectors always gives another allowed vector.",
    formula: String.raw`W\leq\mathbb R^n\quad\Longleftrightarrow\quad 0\in W\ \text{ and }\ \alpha u+\beta v\in W\ \text{ for all }u,v\in W,\ \alpha,\beta\in\mathbb R`,
    example: String.raw`The plane $W=\{(x,y,z):z=x+y\}$ contains zero. For two vectors in $W$, the third entry of $\alpha u+\beta v$ is $\alpha(u_1+u_2)+\beta(v_1+v_2)$, which is the sum of its first two entries. Hence this is a subspace. The plane $z=x+y+1$ fails at zero.`,
    takeaway: "A plane that misses the origin can be a translated subspace, but it is not itself a subspace.",
    practice: [
      {title: "Line or subspace?", question: "Is the line y=2x-4 a subspace of the plane?", hint: "Test the simplest required member.", answer: "At x=0 the line has y=-4, so (0,0) is absent. The line is not a subspace."},
      {title: "Conserved adjustments", question: "Triples of proposed inventory adjustments must sum to zero. Are they a subspace, and can you give a basis?", hint: "Solve for the third adjustment in terms of the first two.", answer: "Every allowable triple is (a,b,-a-b)=a(1,0,-1)+b(0,1,-1). This is a span, hence a subspace. The displayed vectors are independent from their first two entries and form a basis."}
    ]
  },
  "c:dot-product-and-its-geometry": {
    intro: "A dot product multiplies matching coordinates and sums the results into one number. For nonzero vectors it equals the product of their lengths times the cosine of the angle between them, so its sign tells whether they point generally together, across, or apart.",
    formula: String.raw`u^T v=\sum_{i=1}^n u_iv_i=\|u\|_2\|v\|_2\cos\theta`,
    example: String.raw`For $u=(2,0)$ and $v=(1,1)$, the dot product is $2\cdot1+0\cdot1=2$. The lengths are $2$ and $\sqrt{2}$, so $\cos\theta=1/\sqrt{2}$ and $\theta=45^\circ$. The dot product would be bigger if we doubled $u$, but the angle would stay the same.`,
    takeaway: "The dot product mixes direction and magnitude. An angle cannot be recovered from it alone unless you also know the lengths.",
    practice: [
      {title: "Recognize a right angle", question: "Find the dot product of (3,4) and (-4,3). What angle do they make?", hint: "Multiply matching entries and sum.", answer: String.raw`The dot product is $-12+12=0$. Both vectors are nonzero, so the angle is $90^\circ$.`},
      {title: "Measure forward travel", question: "A worker walks along displacement (8,6) meters. An aisle points along the unit vector (0.6,0.8). How much of the displacement is along the aisle?", hint: "Dot the displacement with the unit direction.", answer: "The signed forward component is 8(0.6)+6(0.8)=9.6 meters. The full displacement is 10 meters, so there is also motion across the aisle."}
    ]
  },
  "c:norms-l1-l2-and-max": {
    intro: "A norm measures vector size. The L1 norm adds absolute entries, L2 is ordinary Euclidean length, and the max norm takes the largest absolute entry. A unit ball contains all vectors whose norm is at most one.",
    formula: String.raw`\|x\|_1=\sum_i |x_i|,\qquad \|x\|_2=\sqrt{\sum_i x_i^2},\qquad \|x\|_\infty=\max_i|x_i|`,
    example: "For (3,-4), L1 is 3+4=7, L2 is the square root of 9+16=5, and max is 4. Lasso penalizes the L1 norm of model weights; ridge penalizes the squared L2 norm. They discourage large weights in different ways.",
    takeaway: "Take absolute values before adding in L1. Squared L2 is useful as a penalty but is not itself a norm.",
    visual: {kind: "plot", x: "First coordinate", y: "Second coordinate", series: [{label: "L1 boundary", points: [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 0]]}, {label: "L2 boundary samples", points: [[1, 0], [0.7071, 0.7071], [0, 1], [-0.7071, 0.7071], [-1, 0], [-0.7071, -0.7071], [0, -1], [0.7071, -0.7071], [1, 0]]}, {label: "Max boundary", points: [[1, 1], [-1, 1], [-1, -1], [1, -1], [1, 1]]}], caption: "The L1 ball is a diamond, the L2 ball is a disk, and the max-norm ball is a square."},
    practice: [
      {title: "Check three sizes", question: "Compute L1, L2, and max norms for (0,-6,8).", hint: "Use the absolute nonzero entries 6 and 8.", answer: "L1=6+8=14, L2 is the square root of 36+64=10, and max=8."},
      {title: "Choose an error budget", question: "A sensor spec limits every coordinate error to 0.5 units. Which norm describes the spec? Do errors (0.4,-0.4,0.4) pass?", hint: "The rule applies to the worst coordinate, not their sum.", answer: "Use the max norm. The largest absolute error is 0.4, so the vector passes, even though its L1 error is 1.2."}
    ]
  },
  "c:cosine-similarity": {
    intro: "Cosine similarity compares the directions of two nonzero vectors. It is useful when an embedding's direction represents meaning and its length is not part of the comparison. Normalizing means dividing by the vector's length so it has length one.",
    formula: String.raw`s(u,v)=\frac{u^Tv}{\|u\|_2\|v\|_2},\qquad \|\hat u-\hat v\|_2^2=2-2s(u,v),\quad \hat u=\frac{u}{\|u\|_2}`,
    example: String.raw`For a query $q=(1,0)$, compare $a=(3,0)$ and $b=(1,1)$. Their cosine similarities are $1$ and $1/\sqrt{2}$, so cosine ranks $a$ first. Raw Euclidean distances are $2$ and $1$, so distance ranks $b$ first. If you normalize all three vectors, both methods give the same ranking.`,
    takeaway: "Cosine similarity is undefined for a zero vector. Give empty or zero embeddings an explicit handling rule before normalization.",
    visual: {kind: "flow", steps: ["Check for zero embeddings", "Normalize query and documents", "Rank by dot product"], caption: "After L2 normalization, one dot product per document gives the cosine score."},
    practice: [
      {title: "Score opposite directions", question: "What is the cosine similarity of (2,4) and (-1,-2)?", hint: "One vector is a negative rescaling of the other.", answer: "The dot product is -10 and the product of lengths is 10, so the similarity is -1."},
      {title: "Apply a retrieval threshold", question: "For a query (0,2), which candidates pass a cosine threshold of 0.8: (3,4), (0,-1), and (0,0)? Use an inclusive threshold and exclude undefined scores.", hint: "Normalize by each candidate's length.", answer: "The first score is 8/(2 times 5)=0.8 and passes. The second score is -1 and fails. The zero candidate has no cosine score and is excluded."}
    ]
  },
  "c:orthogonal-vectors-and-the-cauchy-schwarz-inequa": {
    intro: "Orthogonal vectors have dot product zero. Cauchy-Schwarz says that the magnitude of any dot product is at most the product of the two lengths. The key observation is that the squared length left after subtracting any multiple of a vector cannot be negative.",
    formula: String.raw`0\leq\left\|u-\frac{u^Tv}{v^Tv}v\right\|_2^2=\|u\|_2^2-\frac{(u^Tv)^2}{\|v\|_2^2}\quad(v\ne 0)\quad\Longrightarrow\quad |u^Tv|\leq\|u\|_2\|v\|_2`,
    example: String.raw`For $u=(2,1)$ and $v=(1,2)$, the coefficient in the formula is $4/5$. Subtracting gives $(6/5,-3/5)$, whose dot product with $v$ is zero. The remaining squared length is $9/5=5-16/5$. The bound is $4\leq 5$, and dividing by both lengths gives cosine $4/5$. If either vector is zero the dot product bound holds directly.`,
    takeaway: "Equality means the pair is linearly dependent, which includes a zero vector. Only for two nonzero vectors can you infer a cosine of 1 or -1 from equality.",
    practice: [
      {title: "Check equality", question: "Does the Cauchy-Schwarz bound hold with equality for (1,-2) and (-3,6)?", hint: "Compare directions and check the absolute dot product.", answer: "The second vector is -3 times the first. The dot product is -15; its magnitude equals the product of lengths, 15."},
      {title: "Catch a score bug", question: "A library reports a dot product of 15 for two vectors whose Euclidean lengths are 3 and 4. Can the inputs and calculations all be correct?", hint: "Compute the largest possible magnitude of the dot product.", answer: "The bound is 3 times 4=12. A value of 15 would imply cosine 1.25, so at least one reported quantity is wrong; check that the same vector pairs and norm definition were used."}
    ]
  },
  "c:the-curse-of-dimensionality": {
    intro: "As the number of coordinates grows, a fixed dataset can become sparse, and distances may become less useful for separating neighbors. For independent coordinates uniformly distributed between zero and one, squared distance sums many small differences, so it concentrates relative to its average.",
    formula: String.raw`D=\|X-Y\|_2,\quad \mathbb E[D^2]=\frac{d}{6},\quad \frac{\operatorname{sd}(D^2)}{\mathbb E[D^2]}=\sqrt{\frac{7}{5d}}\qquad(X,Y\text{ independent uniform on }[0,1]^d)`,
    example: String.raw`On one coordinate the squared difference has mean $1/6$ and variance $7/180$. Independence lets you add means and variances across dimensions. At $d=56$ the squared distance has mean $56/6$ and relative standard deviation $\sqrt{7/280}\approx 0.158$, down from about $0.5$ at $d=6$. To check by simulation, sample fresh independent pairs at each dimension, sum their squared coordinate differences, and divide sample standard deviation by sample mean.`,
    takeaway: "This is a statement about relative spread under a particular distribution, not a claim that raw distances shrink or that all high-dimensional features are useless.",
    visual: {kind: "plot", x: "Number of dimensions", y: "Relative standard deviation of squared distance", series: [{label: "Independent uniform coordinates", points: [[1, 1.1832], [4, 0.5916], [16, 0.2958], [64, 0.1479], [256, 0.0740]]}], caption: "The relative spread halves each time the dimension quadruples in this model."},
    practice: [
      {title: "Scale up the dimension", question: "Going from 10 to 160 independent uniform coordinates, how do the mean squared distance and its relative standard deviation change?", hint: "Mean scales with dimension; relative spread scales with its inverse square root.", answer: "Dimension grows by a factor of 16. Mean squared distance grows by 16, but relative standard deviation is divided by 4."},
      {title: "Audit a retrieval feature set", question: "A neighbor search adds 90 independent, uniformly distributed noise features in [0,1] to 10 useful features. What is the expected extra squared distance between independent examples? How would you test whether to keep the new features?", hint: "Each noise coordinate contributes 1/6 on average.", answer: "Expected squared distance increases by 90/6=15. Compare held-out neighbor quality with and without the new features under the same preprocessing; if no benefit appears, remove the noise rather than scoring it equally."}
    ]
  },
  "c:matrices-as-linear-transformations": {
    intro: "A matrix describes a linear map: it preserves addition and scaling. Each column shows where one standard axis vector goes. The image of any input is the corresponding combination of those columns.",
    formula: String.raw`A=[Ae_1\ \cdots\ Ae_n],\qquad Ax=\sum_{j=1}^{n}x_jAe_j,\qquad A(au+bv)=aAu+bAv`,
    example: String.raw`A shear $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ sends $(x,y)$ to $(x+y,y)$. The unit square corners $(0,0),(1,0),(1,1),(0,1)$ become $(0,0),(1,0),(2,1),(1,1)$. A quarter-turn instead sends $(x,y)$ to $(-y,x)$; a projection onto the horizontal axis sends it to $(x,0)$. Applying those two rules to the same corners yields a rotated square and a collapsed segment.`,
    takeaway: "A translation by a nonzero offset is not linear because it moves the origin.",
    visual: {kind: "plot", x: "Horizontal coordinate", y: "Vertical coordinate", series: [{label: "Unit square", points: [[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]]}, {label: "Sheared square", points: [[0, 0], [1, 0], [2, 1], [1, 1], [0, 0]]}, {label: "Quarter-turn", points: [[0, 0], [0, 1], [-1, 1], [-1, 0], [0, 0]]}], caption: "The bottom edge stays fixed in the shear; the quarter-turn moves it onto the positive vertical axis."},
    practice: [
      {title: "Rebuild a map", question: "A linear map takes (1,0) to (2,1) and (0,1) to (0,3). What does it do to (-1,2)?", hint: "Use the input coordinates as weights on the two image vectors.", answer: "-1 times (2,1) plus 2 times (0,3) gives (-2,5)."},
      {title: "Design a collapse", question: "A dashboard needs a map that records the sum of two readings in the first output and always shows zero in the second. Give the matrix rows and describe the image of the unit square.", hint: "The outputs are x+y and 0.", answer: "The rows are (1,1) and (0,0). Since the sum on the unit square ranges from 0 through 2, its image is the horizontal segment from (0,0) to (2,0)."}
    ]
  },
  "c:matrix-multiplication-and-composition": {
    intro: "A matrix product combines two linear maps. With column vectors, AB applies B first, then A. Each product entry is a dot product between a row of A and a column of B; the matching inner dimensions give both dot product vectors the same length.",
    formula: String.raw`A_{m\times k}B_{k\times n}=C_{m\times n},\qquad C_{ij}=\sum_{\ell=1}^k A_{i\ell}B_{\ell j},\qquad (AB)x=A(Bx)`,
    example: String.raw`Let $A=\begin{pmatrix}1&2&0\\0&-1&3\end{pmatrix}$ and $B=\begin{pmatrix}1&0\\2&1\\0&2\end{pmatrix}$. The first row of $AB$ is $(1+4+0,0+2+0)=(5,2)$; the second is $(0-2+0,0-1+6)=(-2,5)$. Each of the four entries uses three products.`,
    takeaway: "Even when both orders are defined, BA can have a different shape or a different effect from AB.",
    practice: [
      {title: "Check both orders", question: "A is 4 by 2 and B is 2 by 3. Which of AB and BA exist, and what is the result shape?", hint: "Compare inner dimensions for each order separately.", answer: "AB has matching inner dimension 2 and shape 4 by 3. BA would match 3 against 4, so it is undefined."},
      {title: "Order a graphics pipeline", question: "For input (1,2), compare doubling the horizontal coordinate and then swapping coordinates with swapping first and doubling second. Which order is represented by SD if S swaps and D doubles horizontally?", hint: "Apply the rightmost map first to a column vector.", answer: "SD gives (1,2) to (2,2) to (2,2). DS gives (1,2) to (2,1) to (4,1). The order changes the result."}
    ]
  },
  "c:transpose-and-symmetric-matrices": {
    intro: "Transposing swaps rows and columns: entry (i,j) becomes entry (j,i). A real matrix is symmetric if it is square and unchanged by transposing. When transposing a product, swap the order of the factors as well.",
    formula: String.raw`(A^T)_{ij}=A_{ji},\qquad (AB)^T=B^TA^T,\qquad A\text{ symmetric}\iff A^T=A`,
    example: String.raw`For $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ and $B=\begin{pmatrix}2&0\\3&1\end{pmatrix}$, $AB$ has rows $(8,2),(3,1)$, so its transpose has rows $(8,3),(2,1)$. For $B^TA^T$, dot the rows $(2,3),(0,1)$ of $B^T$ with the columns $(1,2),(0,1)$ of $A^T$. The result has rows $(2+6,3)$ and $(2,1)$, exactly the transpose of $AB$.`,
    takeaway: "Symmetric factors do not guarantee a symmetric product. For symmetric A and B, AB is symmetric exactly when AB equals BA.",
    practice: [
      {title: "Fill a reflected entry", question: "A symmetric 3 by 3 matrix has entries A(1,2)=7 and A(3,1)=-2. What are A(2,1) and A(1,3)?", hint: "Reflect across the main diagonal.", answer: "A(2,1)=A(1,2)=7 and A(1,3)=A(3,1)=-2."},
      {title: "Build a feature Gram matrix", question: "A design matrix X has columns (1,2,0) and (2,0,1). Find the rows of X transpose times X and explain why the result is symmetric.", hint: "Each result entry dots a pair of feature columns.", answer: "The squared column lengths are both 5; the two cross products both equal 2. The rows are (5,2) and (2,5). Reversing a dot product does not change its value."}
    ]
  },
  "c:systems-of-equations-and-gaussian-elimination": {
    intro: "Gaussian elimination solves simultaneous linear equations by replacing a row with itself plus a multiple of another row, swapping rows if needed. A pivot is a leading nonzero entry used to clear entries below it. Once the system is triangular, work upward from the last equation.",
    formula: String.raw`[A\mid b]\longrightarrow[U\mid c],\qquad x_i=\frac{c_i-\sum_{j>i} U_{ij}x_j}{U_{ii}}\quad(U_{ii}\ne0)`,
    example: String.raw`Start with $x+y+z=6$, $2x+3y+z=11$, and $x-y+2z=5$. Subtract twice the first row from the second and once from the third to get $y-z=-1$ and $-2y+z=-1$. Add twice the new second row to the third: $-z=-3$. Thus $z=3,y=2,x=1$. Substitution gives $6,11,5$. NumPy linalg.solve gives the same solution when passed the original coefficient matrix and right-hand side.`,
    takeaway: "Apply every row operation to the right-hand side too. A row of zeros with a nonzero right-hand side means no solution; a zero pivot alone may just call for a swap.",
    practice: [
      {title: "Spot an inconsistent row", question: "Do x+2y=5 and 2x+4y=11 have a common solution?", hint: "Subtract twice the first equation from the second.", answer: "The result is 0=1, which is impossible, so no common solution exists."},
      {title: "Recover component volumes", question: "Three stream volumes satisfy a+b+c=10, 2a+b+3c=21, and a+2b+c=13. Find a, b, c.", hint: "Eliminate a from the last two equations.", answer: "Subtract the first equation from the third to get b=3. Subtract twice the first from the second to get -b+c=1, so c=4. Then a=10-3-4=3."}
    ]
  },
  "c:rank-column-space-and-null-space": {
    intro: "The column space is the set of possible outputs Ax. Its dimension is the rank. The null space is the set of inputs sent to zero. Free input coordinates in the equation Ax=0 determine the null space, so each independent output direction leaves one fewer free input direction.",
    formula: String.raw`\operatorname{Col}(A)=\{Ax:x\in\mathbb R^n\},\qquad\ker A=\{x:Ax=0\},\qquad \operatorname{rank}A+\dim\ker A=n`,
    example: String.raw`Let $A$ have rows $(1,0,1),(0,1,1),(1,1,2)$. The last row is the sum of the first two. Two pivot columns give rank 2, and setting $z=t$ in $Ax=0$ gives $x=y=-t$. Thus the null space has basis $(-1,-1,1)$, and the first two original columns form a column-space basis.`,
    takeaway: "Row reduction locates pivot column indices, but use columns of the original matrix for a basis of the original output space.",
    practice: [
      {title: "Read a null direction", question: "Find the rank and a null-space basis for the matrix with rows (1,2,0) and (0,0,1).", hint: "The equations fix x in terms of y and set z=0.", answer: "There are two pivot columns, so rank is two. Set y=t to get x=-2t and z=0; the null space has basis (-2,1,0)."},
      {title: "Diagnose ambiguous measurements", question: "A device maps (a,b,c) to (a+b,b+c). Can it produce any pair (p,q)? If so, how do indistinguishable inputs differ?", hint: "Solve for a and c in terms of p, q, and a free b.", answer: "Take b=t, then a=p-t and c=q-t, so every pair is attainable. Inputs giving the same pair differ by a multiple of (-1,1,-1)."}
    ]
  },
  "c:the-four-fundamental-subspaces": {
    intro: "A matrix links two spaces: inputs and outputs. On the input side, the row space captures directions the matrix can detect, and the null space contains invisible directions. On the output side, the column space contains reachable directions and the left null space is its perpendicular complement.",
    formula: String.raw`A\in\mathbb R^{m\times n},\ r=\operatorname{rank}A:\quad \mathbb R^n=\operatorname{Col}(A^T)\oplus\ker A,\qquad \mathbb R^m=\operatorname{Col}(A)\oplus\ker A^T`,
    example: String.raw`For a $3\times5$ matrix of rank 2, the input space splits into a 2D row space and 3D null space. The output space splits into a 2D column space and 1D left null space. The direct sum symbol $\oplus$ means each vector splits uniquely into the two parts. The parts are perpendicular: each row dots to zero with a null vector, and each column dots to zero with a left-null vector.`,
    takeaway: "The two null spaces usually have different dimensions; always identify which side of A the vectors live on.",
    visual: {kind: "flow", steps: ["Input: 2 detectable + 3 invisible dimensions", "A maps detectable directions onto its column space", "Output: 2 reachable + 1 perpendicular dimension"], caption: "A rank-2 matrix from five inputs to three outputs connects the two 2D spaces; it kills the input null space."},
    practice: [
      {title: "Count all four dimensions", question: "A 7 by 4 matrix has rank 3. Give the dimensions of its row, null, column, and left null spaces in that order.", hint: "Subtract rank from the input size for the null space and from the output size for the left null space.", answer: "Row space: 3; null space: 4-3=1; column space: 3; left null space: 7-3=4."},
      {title: "Find an unreachable output", question: "A maps (x,y,z) to (x+y,2x+2y). Give a left-null direction and use it to check if (1,3) is reachable.", hint: "Find a vector perpendicular to (1,2).", answer: "(2,-1) is perpendicular to (1,2), so it lies in the left null space. Its dot product with (1,3) is 2-3=-1. Because every reachable vector has zero dot product with it, (1,3) is not reachable."}
    ]
  },
  "c:inverse-matrices-and-when-they-exist": {
    intro: "The inverse of a square matrix undoes its transformation in both directions. It exists only when the map loses no information and reaches every output. The identity matrix I leaves every vector unchanged.",
    formula: String.raw`A^{-1}A=AA^{-1}=I,\qquad A^{-1}\text{ exists}\iff Ax=b\text{ has a unique solution for every }b\iff\operatorname{rank}A=n\iff\ker A=\{0\}\iff\det A\ne0\quad(A\in\mathbb R^{n\times n})`,
    example: String.raw`The map $(x,y)\mapsto(2x+y,y)=(p,q)$ can be undone by setting $y=q$ and $x=(p-q)/2$. Thus $A=\begin{pmatrix}2&1\\0&1\end{pmatrix}$ and $A^{-1}=\begin{pmatrix}1/2&-1/2\\0&1\end{pmatrix}$. Multiplying gives diagonal entries 1 and off-diagonal entries 0.`,
    takeaway: "Nonzero entries are not an invertibility test. To solve a numerical system, use a solver rather than explicitly computing the inverse.",
    practice: [
      {title: "List five equivalent tests", question: "For a square n by n matrix, list five criteria for invertibility besides having an inverse.", hint: "Think about elimination, kernel, determinants, columns, and solutions.", answer: "Rank is n, the null space is only zero, the determinant is nonzero, the columns span the output space, and every right-hand side has exactly one solution."},
      {title: "Undo a redundant sensor map", question: "Two sensors report p=a+b and q=3a+3b. Can you recover both a and b? Show why using a specific reading.", hint: "Try two inputs with the same sum.", answer: "(a,b)=(2,0) and (0,2) both give (p,q)=(2,6). Since the map hides the difference between the inputs, no inverse can recover both."}
    ]
  },
  "c:the-determinant-as-volume-scaling": {
    intro: "For a square matrix, the absolute determinant is the factor by which it scales area in two dimensions or volume in higher dimensions. Its sign records whether orientation is preserved or reversed. A zero determinant means the transformed space is squeezed into fewer dimensions.",
    formula: String.raw`\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc,\qquad \operatorname{vol}(A S)=|\det A|\operatorname{vol}(S)`,
    example: String.raw`The matrix $\begin{pmatrix}2&1\\0&-3\end{pmatrix}$ maps the unit square to a parallelogram spanned by $(2,0)$ and $(1,-3)$. Its base is 2 and its height is 3, so the area becomes 6. The determinant is $2(-3)-1(0)=-6$: area scales by 6 and orientation reverses.`,
    takeaway: "The determinant is a signed scale, not a length scale. A shear can move points substantially while keeping area unchanged.",
    visual: {kind: "plot", x: "Horizontal coordinate", y: "Vertical coordinate", series: [{label: "Unit square", points: [[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]]}, {label: "Transformed square", points: [[0, 0], [2, 0], [3, -3], [1, -3], [0, 0]]}], caption: "The image has area six and its corners run in the opposite order around the boundary."},
    practice: [
      {title: "Identify the collapse", question: "Find the determinant of the matrix with rows (2,4) and (1,2). What happens to a unit square?", hint: "Check whether the two columns point in distinct directions.", answer: "The determinant is 2 times 2 minus 4 times 1=0. Both columns are multiples of (2,1), so the map sends the square to a line segment with zero area."},
      {title: "Track a calibration area", question: "A coordinate conversion scales horizontal lengths by 2, vertical lengths by 0.5, then swaps the axes. What happens to an area of 12 and to orientation?", hint: "Multiply signed determinant factors for the three operations.", answer: "The signed factor is 2 times 0.5 times -1=-1. Area stays 12, and the swap reverses orientation."}
    ]
  },
  "c:lu-decomposition": {
    intro: "LU stores elimination as two triangular matrices: L stores elimination multipliers below its diagonal, while U is the remaining upper-triangular result. A permutation P records row swaps. Factoring once is useful when many systems share the same left-hand matrix.",
    formula: String.raw`PA=LU,\qquad Ly=Pb,\qquad Ux=y`,
    example: String.raw`For $A=\begin{pmatrix}2&1\\4&3\end{pmatrix}$, factor by hand without pivoting: subtract twice row one from row two. This gives $L=\begin{pmatrix}1&0\\2&1\end{pmatrix}$ and $U=\begin{pmatrix}2&1\\0&1\end{pmatrix}$. With $b=(3,7)$, the two solves give $y=(3,1)$ and $x=(1,1)$. With $b=(4,10)$ the same factors give $y=(4,2)$ and $x=(1,2)$.`,
    takeaway: String.raw`Numerical LU usually pivots to avoid small divisors. SciPy linalg.lu returns $A=PLU$, so use $P^Tb$ in its first triangular solve, rather than $Pb$ as in the convention above.`,
    visual: {kind: "flow", steps: ["Factor A once with row pivoting", "For each b solve Ly=Pb", "Solve Ux=y from bottom to top"], caption: "Only the two triangular solves need to be repeated when b changes."},
    practice: [
      {title: "Recover the elimination multiplier", question: "Without swapping rows, factor the matrix with rows (3,1) and (6,5) as LU.", hint: "How many times must you subtract the first row to clear 6?", answer: "Subtract twice row one from row two to get (0,3). U has rows (3,1),(0,3); L has rows (1,0),(2,1). Multiplying gives back (3,1),(6,5)."},
      {title: "Handle a failed first pivot", question: "Solve Ax=(5,3) when A has rows (0,1) and (2,1), using PA=LU. What changes before substitution?", hint: "Swap the rows of the right-hand side along with A.", answer: "Swap both rows of A and b. The new matrix U has rows (2,1),(0,1) and L is identity. The reordered right-hand side is (3,5); the solves give x2=5 and x1=(3-5)/2=-1."}
    ]
  },
  "c:trace-and-its-properties": {
    intro: "The trace of a square matrix is the sum of its main diagonal entries. You can cycle factors inside a trace when their shapes allow the products. This is useful for rewriting many scalar expressions without computing a full product.",
    formula: String.raw`\operatorname{tr}(A)=\sum_i A_{ii},\qquad \operatorname{tr}(AB)=\sum_i\sum_j A_{ij}B_{ji}=\operatorname{tr}(BA)`,
    example: String.raw`Let $A=\begin{pmatrix}1&2&0\\0&1&3\end{pmatrix}$ and $B=\begin{pmatrix}1&0\\2&1\\0&1\end{pmatrix}$. The diagonal of $AB$ is $(5,4)$; the diagonal of $BA$ is $(1,5,3)$. Both traces are 9 even though the product shapes are different.`,
    takeaway: "Cyclic shifts such as ABC to BCA are allowed; arbitrary factor swaps such as ABC to ACB need not preserve trace.",
    practice: [
      {title: "Count only the diagonal", question: "The rows of A are (2,9) and (-4,-1). What is trace(3A)?", hint: "Only the values 2 and -1 matter.", answer: "The diagonal of 3A is (6,-3), so the trace is 3. This also follows by multiplying trace(A)=1 by 3."},
      {title: "Combine feature variances", question: "A covariance matrix has rows (4,1) and (1,9). What is the total variance, and would rotating the axes with an orthogonal matrix Q change it?", hint: "The rotated covariance is Q transpose times C times Q; cycle the factors.", answer: "The total variance is the trace, 4+9=13. Cycling moves the last Q next to its transpose, where their product is the identity, so the trace remains 13."}
    ]
  },
  "c:change-of-basis": {
    intro: "Changing basis rewrites the same vector or transformation using new axes. Put the new basis vectors in the columns of P using old coordinates. Then P converts new coordinates to old, and its inverse converts back.",
    formula: String.raw`[x]_{\rm old}=P[x]_{\rm new},\qquad [A]_{\rm new}=P^{-1}[A]_{\rm old}P`,
    example: String.raw`Let $A$ swap coordinates, and use the basis $p_1=(1,1)$, $p_2=(1,-1)$. In the old coordinates $Ap_1=p_1$ and $Ap_2=-p_2$. Express these outputs in the new basis: the new columns are $(1,0)$ and $(0,-1)$. Thus a swap in the original axes is just a sign flip of the second new coordinate.`,
    takeaway: "Keep the direction of P explicit. When its columns are the new basis vectors, apply P first to get old coordinates, not its inverse.",
    visual: {kind: "flow", steps: ["Convert new input to old coordinates with P", "Apply the old matrix A", "Convert old output back with inverse P"], caption: "The transformation is the same throughout; only its coordinate description changes."},
    practice: [
      {title: "Convert a vector", question: "The new basis vectors are (1,0) and (2,1). What are the new coordinates of (5,2)?", hint: "Write (a+2b,b)=(5,2).", answer: "The second coordinate gives b=2; then a=5-4=1. The new coordinates are (1,2)."},
      {title: "Express scaling in oblique axes", question: "A maps (x,y) to (2x,3y). Write its matrix in the ordered basis ((1,0),(1,1)).", hint: "Apply A to each basis vector, then express each result in the new basis.", answer: "The first image is (2,0), with new coordinates (2,0). The second is (2,3), written as -(1,0)+3(1,1), with new coordinates (-1,3). The new matrix rows are (2,-1) and (0,3)."}
    ]
  },
  "c:broadcasting-and-batched-matrix-operations": {
    intro: "A batch is a stack of arrays processed with the same operation. For NumPy matmul with arrays of two or more axes, the last two axes are matrix rows and columns. Earlier axes are batch axes. Broadcasting matches them from the right, allowing equal sizes or size one, without requiring you to tile the inputs yourself.",
    formula: String.raw`(\ldots,m,k)\ @\ (\ldots,k,n)\ \longrightarrow\ (\text{broadcast batch shape},m,n)`,
    example: String.raw`A tensor $X$ of shape $(8,5,3)$ holds 8 sequences of 5 rows, each with 3 features. A shared weight matrix $W$ of shape $(3,2)$ transforms each row to 2 outputs, giving shape $(8,5,2)$. If one row is $(2,1,0)$ and the columns of $W$ are $(1,0,1)$ and $(0,2,1)$, that row becomes $(2,2)$.`,
    takeaway: "Only leading batch axes broadcast in a matrix product. The inner matrix dimensions must match exactly; elementwise multiply uses different rules.",
    practice: [
      {title: "Predict the output shape", question: "What is the shape of (4,1,6,3) matmul (1,5,3,2)?", hint: "Broadcast (4,1) with (1,5), then multiply 6 by 3 with 3 by 2.", answer: "The batch shape becomes (4,5). Each product is 6 by 2, so the result is (4,5,6,2)."},
      {title: "Share or specialize weights", question: "X has shape (16,12,64): batches, tokens, features. You need eight outputs per token with a different weight matrix for each batch item. What shape should W have, and where can you add one bias shared across all outputs of the same channel?", hint: "Use a matching batch axis and a bias with one entry per output channel.", answer: "W has shape (16,64,8). X matmul W gives (16,12,8). A bias of shape (8,) broadcasts across the batch and token axes when added to this output."}
    ]
  },
  "c:orthogonal-and-orthonormal-bases": {
    intro: "In an orthogonal basis, distinct basis vectors are perpendicular. In an orthonormal basis, they also have length one. Dotting a vector with a unit basis vector picks out that coordinate because the other basis vectors contribute zero.",
    formula: String.raw`q_i^Tq_j=\begin{cases}1&i=j\\0&i\ne j\end{cases},\qquad x=\sum_i c_iq_i\ \Longrightarrow\ c_i=q_i^Tx`,
    example: String.raw`Use $q_1=(1,1)/\sqrt{2}$ and $q_2=(-1,1)/\sqrt{2}$. They have unit length and zero dot product. For $x=(3,1)$, the coordinates are $4/\sqrt{2}$ and $-2/\sqrt{2}$. Multiplying each by its own basis vector and adding gives $(2,2)+(1,-1)=(3,1)$.`,
    takeaway: String.raw`With an orthogonal but non-unit basis vector $v_i$, divide the dot product by $v_i^Tv_i$ to get the coordinate.`,
    practice: [
      {title: "Spot the missing normalization", question: "Are (2,0) and (0,-3) orthonormal? Give an orthonormal basis in the same directions.", hint: "Perpendicularity is only half the test.", answer: "Their dot product is zero, but their norms are 2 and 3. Divide each by its norm to obtain (1,0) and (0,-1)."},
      {title: "Read travel along rotated axes", question: "A displacement (5,0) meters is reported in unit axes (0.6,0.8) and (-0.8,0.6). What are the coordinates, and do they preserve total length?", hint: "Take the dot product with each unit direction.", answer: "The coordinates are (3,-4). Their length is the square root of 9+16=5 meters, the same as the original displacement."}
    ]
  },
  "c:orthogonal-matrices": {
    intro: "A real square matrix is orthogonal when its columns form an orthonormal basis. Applying it preserves lengths and dot products, so it preserves angles as well. Rotations and reflections are examples.",
    formula: String.raw`Q^TQ=I,\qquad Q^{-1}=Q^T,\qquad (Qu)^T(Qv)=u^Tv,\qquad \|Qx\|_2=\|x\|_2`,
    example: String.raw`Let $Q=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$. Each column has length one and their dot product is zero, so $Q^TQ=I$. It sends $(3,4)$ to $(-4,3)$, preserving length 5, and $Q^T$ undoes this quarter-turn.`,
    takeaway: "A tall matrix can have orthonormal columns and preserve input lengths, but it is not a square orthogonal matrix and its transpose is only a left inverse.",
    practice: [
      {title: "Rotation or reflection?", question: "Q has rows (0,1) and (1,0). Is Q orthogonal, and does it reverse orientation?", hint: "Check the column dot products, then compute the determinant.", answer: "The columns are perpendicular and unit length, so Q is orthogonal. Its determinant is -1, so it reverses orientation by reflecting across y=x."},
      {title: "Audit a frame conversion", question: "A proposed calibration matrix has columns (0.8,0.6) and (0.6,0.8). Does it preserve all distances?", hint: "Unit columns must also be perpendicular.", answer: "The dot product is 0.48+0.48=0.96, so the columns are not orthogonal. For example (1,-1) maps to (0.2,-0.2), whose length is one fifth of the input length."}
    ]
  },
  "c:projection-onto-a-line-and-a-subspace": {
    intro: "An orthogonal projection replaces a vector by the nearest vector in a subspace. The difference, called the residual, is perpendicular to every vector in the subspace. A matrix whose columns form a basis for the subspace gives a formula for this map.",
    formula: String.raw`P=A(A^TA)^{-1}A^T,\quad P^2=P,\quad A^T(y-Py)=0\qquad(A\text{ has independent columns})`,
    example: String.raw`Take $A$ to be the single column $(1,2)^T$. Then $A^TA=5$ and $P=\frac15\begin{pmatrix}1&2\\2&4\end{pmatrix}$. For $y=(3,1)$ this gives $Py=(1,2)$. The residual $(2,-1)$ dots to zero with the basis vector. Applying $P$ again does nothing because $(1,2)$ is already on the line, illustrating $P^2=P$.`,
    takeaway: "The vector of coefficients in the basis is not the projected vector itself. If the columns are dependent, the displayed inverse does not exist; choose a basis or use an orthonormal basis from a decomposition.",
    visual: {kind: "plot", x: "First coordinate", y: "Second coordinate", series: [{label: "Projection line", points: [[-0.5, -1], [0, 0], [1, 2], [1.5, 3]]}, {label: "Input vector", points: [[0, 0], [3, 1]]}, {label: "Residual segment", points: [[1, 2], [3, 1]]}], caption: "The residual from (1, 2) to (3, 1) meets the projection line at a right angle."},
    practice: [
      {title: "Project onto a diagonal", question: "Project (3,5) onto the span of (1,1). What is the residual?", hint: "Divide the dot product by the squared direction length.", answer: "The coefficient is (3+5)/2=4. The projection is (4,4) and the residual is (-1,1), which is perpendicular to (1,1)."},
      {title: "Remove a normal component", question: "A velocity is (2,3,4). You can move only in the plane spanned by (1,0,0) and (0,1,1). Find the closest allowed velocity.", hint: "The two basis vectors are perpendicular. Project onto each separately and add.", answer: "The first coefficient is 2 and the second is (3+4)/2=3.5. The allowed velocity is (2,3.5,3.5). The residual (0,-0.5,0.5) dots to zero with both basis vectors."}
    ]
  },
  "c:least-squares-and-the-normal-equations": {
    intro: "When equations cannot all be satisfied, least squares chooses the coefficients with the smallest sum of squared errors. At the optimum the residual, or observed value minus fitted value for each sample, is perpendicular to each feature column. These perpendicularity conditions are the normal equations.",
    formula: String.raw`\hat\beta\in\arg\min_\beta\|y-X\beta\|_2^2,\qquad X^TX\hat\beta=X^Ty`,
    example: String.raw`Fit $y=a+bx$ to $(0,1),(1,2),(2,2)$. The normal equations are $3a+3b=5$ and $3a+5b=6$. Subtract to get $b=1/2$ and then $a=7/6$. The residuals are $(-1/6,1/3,-1/6)$, which sum to zero and have zero dot product with $(0,1,2)$. Calling NumPy linalg.lstsq on the design with columns of ones and x returns the same coefficients without forming the normal equations.`,
    takeaway: "Forming the normal equations squares the 2-norm condition number of a full-column-rank design. Prefer QR or a trusted least-squares routine when columns are nearly dependent.",
    practice: [
      {title: "Fit a constant", question: "What constant minimizes squared error for observations 2, 4, and 9?", hint: "The residual must be perpendicular to the column of ones.", answer: "Set (2-c)+(4-c)+(9-c)=0. The equation gives c=15/3=5; the residuals (-3,-1,4) sum to zero."},
      {title: "Calibrate without an intercept", question: "A sensor model is y=b x. The three calibration pairs are (1,2), (2,5), and (3,5). Find the least-squares gain b.", hint: "For one feature, divide its dot product with the responses by its squared length.", answer: "The cross product is 2+10+15=27, and the squared feature length is 1+4+9=14. Thus the gain is 27/14, about 1.93."}
    ]
  },
  "c:gram-schmidt-orthogonalisation": {
    intro: "Gram-Schmidt converts independent vectors into an orthonormal basis for the same span. At each step subtract every component along the unit vectors already chosen, then normalize what remains. A zero remainder means the new vector added no direction.",
    formula: String.raw`r_j=a_j-\sum_{i<j}(q_i^Ta_j)q_i,\qquad q_j=\frac{r_j}{\|r_j\|_2}\quad(r_j\ne 0)`,
    example: String.raw`Start with $a_1=(1,1,0),a_2=(1,-1,1),a_3=(0,0,1)$. The first two are perpendicular, so take $q_1=a_1/\sqrt2$ and $q_2=a_2/\sqrt3$. The third has zero projection on $q_1$ and projection $(1,-1,1)/3$ on $q_2$. Its remainder is $(-1,1,2)/3$, giving $q_3=(-1,1,2)/\sqrt6$.`,
    takeaway: "Do not normalize a zero remainder. With floating-point data and near-dependent columns, a stable QR routine is preferable to implementing classical Gram-Schmidt directly.",
    visual: {kind: "flow", steps: ["Take the next input vector", "Subtract its components along previous unit vectors", "Normalize the remainder or report dependence"], caption: "Each accepted remainder adds one new perpendicular direction without changing the span built so far."},
    practice: [
      {title: "Find the independent remainder", question: "Apply Gram-Schmidt to (2,0) and (3,4). What are the two unit vectors?", hint: "Subtract only the horizontal component of the second vector.", answer: "Normalize (2,0) to (1,0). The projection of (3,4) onto that direction is (3,0), leaving (0,4). Its normalized version is (0,1)."},
      {title: "Audit a repeated signal", question: "Process signals (1,1,0), (0,0,2), and (3,3,4) in order. Which signals add new directions?", hint: "Express the third as a combination of the first two before computing its remainder.", answer: "The first two are nonzero and perpendicular, so both add directions. The third equals three times the first plus twice the second. The projections subtract it completely, so it adds no direction."}
    ]
  },
  "c:qr-decomposition": {
    intro: "QR factors a tall design matrix into Q with orthonormal columns and R with entries zero below its diagonal. Q describes an orthonormal basis for the column space when the design has independent columns, and R gives the original columns in that basis. For least squares, this reduces the problem to triangular substitution.",
    formula: String.raw`A=QR,\quad Q^TQ=I,\qquad R\hat x=Q^Tb\quad(A\text{ has independent columns})`,
    example: String.raw`Take $A$ with columns $(1,1,0)^T$ and $(1,1,2)^T$. Unit columns for $Q$ are $(1,1,0)^T/\sqrt2$ and $(0,0,1)^T$, so $R=\begin{pmatrix}\sqrt2&\sqrt2\\0&2\end{pmatrix}$. For $b=(1,3,2)$, $Q^Tb=(2\sqrt2,2)$. Solve upward to get $\hat x_2=1$ and $\hat x_1=1$. The fit is $(2,2,2)$ and the residual $(-1,1,0)$ is perpendicular to both columns, so NumPy linalg.lstsq gives the same solution.`,
    takeaway: "In reduced QR for an m by n tall matrix, Q is m by n and R is n by n. If R has a zero diagonal due to rank deficiency, ordinary back substitution cannot select a unique solution.",
    visual: {kind: "flow", steps: ["Factor A into Q and R", "Compute the coordinates Q transpose times b", "Back-substitute in R"], caption: "The orthonormal basis exposes the reachable part of b without forming the normal equations."},
    practice: [
      {title: "Check reduced factor shapes", question: "A has shape (120,5) with independent columns. What are the reduced QR shapes and the shape of Q transpose times a 120-entry target?", hint: "Use one unit basis vector per design column.", answer: "Q is (120,5), R is (5,5), and Q transpose is (5,120), so the product is a vector of length 5."},
      {title: "Reuse a calibration factor", question: "A precomputed R has rows (2,1) and (0,3). For two responses the projected coordinates are (5,3) and (5,6). Find both coefficient pairs.", hint: "For each response first divide the second coordinate by 3.", answer: "The second coefficients are 1 and 2, respectively. The first are (5-1)/2=2 and (5-2)/2=1.5, giving (2,1) and (1.5,2) without another factorization."}
    ]
  },
  "c:linear-regression-as-projection": {
    intro: "Linear regression fits a response vector by combining feature columns. The fit is its orthogonal projection onto the space of attainable predictions. The hat matrix maps observed responses to fitted values, while the residual has no component along any included feature.",
    formula: String.raw`\hat y=P_{\operatorname{Col}(X)}y,\qquad r=y-\hat y,\quad X^Tr=0,\qquad \|y\|_2^2=\|\hat y\|_2^2+\|r\|_2^2`,
    example: String.raw`Use an intercept column $(1,1,1)$ and a centered feature $x=(-1,0,1)$, with $y=(2,1,6)$. The columns are perpendicular, so their projection coefficients are $(2+1+6)/3=3$ and $(-2+6)/2=2$. The fit is $(1,3,5)$ and the residual $(1,-2,1)$ dots to zero with both columns.`,
    takeaway: "Predictions are unique even when coefficients are not. Residuals sum to zero if the design contains the constant vector in its column space.",
    practice: [
      {title: "Check a claimed least-squares fit", question: "A fit with an intercept gives residuals (2,-1,0). Could this be an ordinary least-squares solution?", hint: "Dot the residual with the intercept column.", answer: "The sum is 1, so the residual is not perpendicular to the all-ones column. Shifting the intercept would reduce the error; this is not the least-squares fit."},
      {title: "Judge a new feature on training data", question: "Residuals from an intercept-only fit are (1,-2,1). A proposed feature is (-1,0,1). Will it reduce training squared error?", hint: "This feature already has sum zero, so test its dot product with the residual.", answer: "The dot product is -1+1=0. The residual has no component along the new direction, so the projection does not change. Training squared error stays 1+4+1=6."}
    ]
  },
  "c:polynomial-and-feature-expanded-regression": {
    intro: "A regression can be nonlinear in its raw input while staying linear in its coefficients. Add fixed feature columns such as powers of x, then fit their weights with least squares. High powers may become poorly scaled and nearly redundant, making coefficients sensitive to small changes.",
    formula: String.raw`\hat y(x)=\beta_0+\beta_1x+\cdots+\beta_dx^d,\qquad X_{ij}=x_i^{\,j}\quad(j=0,\ldots,d)`,
    example: String.raw`Fit a quadratic to $(-1,4),(0,1),(1,2)$. At $x=0$ get $\beta_0=1$. The other rows give $-\beta_1+\beta_2=3$ and $\beta_1+\beta_2=1$, so $\beta_2=2$ and $\beta_1=-1$. This gives $\hat y(2)=1-2+8=7$. To compare degrees 1 through 10, use the same train-validation split for every degree, fit each via least squares, and track both validation error and the singular-value ratio of each design.`,
    takeaway: "More powers cannot increase the optimal training squared error, but validation error can get worse. Centering and scaling inputs or choosing an orthogonal polynomial basis can improve numerical behavior.",
    practice: [
      {title: "Build the quadratic rows", question: "For x=2 and x=-1, write the design rows for an intercept and degree-two expansion. What predictions do coefficients (1,2,-1) give?", hint: "Each row is (1,x,x squared).", answer: "The rows are (1,2,4) and (1,-1,1). Dotting them with the coefficients gives 1+4-4=1 and 1-2-1=-2."},
      {title: "Select a demand curve", question: "On the same split, a degree-2 model has training and validation root mean squared errors of 4 and 5, while degree 9 has 1 and 9. Which is better supported for new predictions, and how could you stabilize a high-degree fit?", hint: "Use held-out error for the decision; think about powers of large inputs.", answer: "Degree 2 is better supported: 5 is lower held-out error than 9 despite worse training fit. Scale x to a small range or use an orthogonal polynomial basis, then retest on held-out data. Better conditioning alone does not guarantee better prediction."}
    ]
  },
  "c:eigenvalues-and-eigenvectors": {
    intro: "An eigenvector is a nonzero vector that a square matrix sends to a scalar multiple of itself. The multiplier is the eigenvalue. This includes negative multipliers, which flip direction, and zero, which sends the vector to zero.",
    formula: String.raw`Av=\lambda v,\quad v\ne 0,\qquad (A-\lambda I)v=0`,
    example: String.raw`For $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$, requiring a nonzero solution gives $(3-\lambda)^2-1=0$, hence $\lambda=4$ or $2$. For 4 the coordinates must match, yielding $v=(1,1)$. For 2 they must be opposite, yielding $v=(1,-1)$. Multiplication gives $(4,4)$ and $(2,-2)$ respectively. NumPy linalg.eigh on this symmetric matrix returns the same eigenvalues with unit-length eigenvector columns, possibly with opposite signs.`,
    takeaway: "The zero vector is never an eigenvector. Any nonzero scaling of an eigenvector gives the same eigenvalue.",
    practice: [
      {title: "Check an eigenpair", question: "A has rows (2,1) and (0,4). Are (1,0) and (1,1) eigenvectors? If so, with what values?", hint: "Multiply by each vector and compare coordinate ratios.", answer: "(1,0) maps to (2,0), so it is an eigenvector with value 2. (1,1) maps to (3,4), whose entries do not match, so it is not an eigenvector."},
      {title: "Separate persistent and flipped modes", question: "A signal step swaps two readings. Find two eigenvectors and use them to explain what happens to (5,1) after two steps.", hint: "Split (5,1) into equal-coordinate and opposite-coordinate parts.", answer: "(1,1) has eigenvalue 1 and (1,-1) has eigenvalue -1. Write (5,1)=3(1,1)+2(1,-1). One step changes the second coefficient to -2; the next restores it to 2. The output is again (5,1)."}
    ]
  },
  "c:characteristic-polynomial": {
    intro: "The characteristic polynomial of a square matrix turns the eigenvalue problem into finding roots of a polynomial. At any root, subtracting that scalar from the diagonal makes the matrix singular, leaving at least one nonzero vector in its null space.",
    formula: String.raw`p_A(\lambda)=\det(\lambda I-A),\qquad p_A(\lambda)=0\iff \lambda\text{ is an eigenvalue of }A`,
    example: String.raw`Let $A$ have rows $(2,5,1),(0,-1,3),(0,0,2)$. The matrix $\lambda I-A$ is triangular, so its determinant is the product of its diagonal entries: $(\lambda-2)^2(\lambda+1)$. The eigenvalue 2 occurs twice as a root, so its algebraic multiplicity is 2; the eigenvalue -1 occurs once.`,
    takeaway: "A repeated root does not guarantee the same number of independent eigenvectors. Compute the null space at that root to count them.",
    practice: [
      {title: "Compute a nontriangular case", question: "Find the characteristic polynomial and eigenvalues for the matrix with rows (0,2) and (1,1).", hint: "The off-diagonal product in the determinant is (-2) times (-1).", answer: "The determinant is lambda times (lambda-1) minus 2, which factors as (lambda-2)(lambda+1). The eigenvalues are 2 and -1."},
      {title: "Check a repeated update mode", question: "A state update has rows (2,1) and (0,2). What is its characteristic polynomial, and how many independent eigenvectors can it have?", hint: "At lambda=2, solve for the second coordinate in (A-2I)v=0.", answer: "The polynomial is (lambda-2) squared. At 2 the first row becomes (0,1), forcing the second coordinate to zero. All eigenvectors are nonzero multiples of (1,0), so only one is independent."}
    ]
  },
  "c:diagonalisation-and-matrix-powers": {
    intro: "Diagonalization writes a matrix in a basis of independent eigenvectors. In this basis the matrix just scales each coordinate. Repeated application then raises the individual scaling factors to a power rather than multiplying full matrices repeatedly.",
    formula: String.raw`A=PDP^{-1},\qquad A^k=PD^kP^{-1},\qquad D^k=\operatorname{diag}(\lambda_1^k,\ldots,\lambda_n^k)`,
    example: String.raw`Let $A=\frac12\begin{pmatrix}3&1\\1&3\end{pmatrix}$. The sum direction $(1,1)$ scales by 2 and the difference direction $(1,-1)$ by 1. Since these directions form a basis, $A^{50}=\frac12\begin{pmatrix}2^{50}+1&2^{50}-1\\2^{50}-1&2^{50}+1\end{pmatrix}$. For instance, $(2,0)=(1,1)+(1,-1)$ becomes $(2^{50}+1,2^{50}-1)$.`,
    takeaway: "Do not raise each entry of A to the power. Only the diagonal entries in D are powered, and the formula requires a full eigenvector basis.",
    visual: {kind: "flow", steps: ["Express input in the eigenvector basis", "Raise each eigenvalue to the desired power", "Map the scaled coordinates back"], caption: "Intermediate changes of basis cancel, leaving independent scalar powers."},
    practice: [
      {title: "Compute a power by inspection", question: "A swaps the two coordinates. What is A to the 51st power?", hint: "In the sum and difference directions the eigenvalues are 1 and -1.", answer: "Their 51st powers are still 1 and -1. Thus the powered map has the same action on the entire basis and equals A."},
      {title: "Predict long-run mixing", question: "An update leaves (1,1) unchanged and multiplies (1,-1) by 0.5. An initial state is (8,2). What is it after three steps, and where does it converge?", hint: "Write the initial vector as a sum of the two modes.", answer: "(8,2)=5(1,1)+3(1,-1). After three steps the second coefficient is 3/8, giving (5.375,4.625). Eventually it goes to zero, leaving (5,5)."}
    ]
  },
  "c:the-spectral-theorem-for-symmetric-matrices": {
    intro: "Every real symmetric matrix has a full orthonormal basis of eigenvectors and all its eigenvalues are real. This is the spectral theorem. In those axes the matrix is diagonal, so a symmetric transformation can be understood as independent scalings in perpendicular directions.",
    formula: String.raw`A=A^T\quad\Longrightarrow\quad A=Q\Lambda Q^T,\quad Q^TQ=I,\quad\Lambda=\operatorname{diag}(\lambda_1,\ldots,\lambda_n),\ \lambda_i\in\mathbb R`,
    example: String.raw`The covariance matrix $C=\begin{pmatrix}4&2\\2&4\end{pmatrix}$ has eigenvectors $(1,1)$ and $(1,-1)$: applying $C$ multiplies them by 6 and 2. Their dot product is zero. Divide both by $\sqrt2$ to get $Q$. In the rotated coordinates $Q^TCQ=\operatorname{diag}(6,2)$, so cross-covariance is zero.`,
    takeaway: "A repeated eigenvalue does not identify individual axes uniquely. You can choose any orthonormal basis within its eigenspace, the space of vectors it scales.",
    practice: [
      {title: "Explain orthogonality", question: "Why must eigenvectors of a symmetric matrix with distinct eigenvalues be perpendicular?", hint: "Evaluate the scalar u transpose times A times v two ways.", answer: String.raw`For $Au=\lambda u$ and $Av=\mu v$, $u^TAv=\mu u^Tv$. Symmetry also gives $u^TAv=(Au)^Tv=\lambda u^Tv$. With $\lambda\ne\mu$, the only possibility is $u^Tv=0$.`},
      {title: "Change measurement axes", question: "Two channels have covariance with rows (5,-4) and (-4,5). Which unit direction has variance 9, and what is its covariance with the perpendicular unit direction?", hint: "Test the sum and difference axes.", answer: String.raw`The unit difference direction $(1,-1)/\sqrt2$ has eigenvalue 9, so its projected variance is 9. The unit sum direction $(1,1)/\sqrt2$ has eigenvalue 1 and is perpendicular, so the cross-covariance is zero.`}
    ]
  },
  "c:positive-definite-and-semidefinite-matrices": {
    intro: "A real symmetric matrix is positive definite if its quadratic score x transpose times A times x is positive for every nonzero x. It is positive semidefinite if the score cannot be negative but may be zero. The distinction tells you whether there are flat directions.",
    formula: String.raw`A\succ0\iff x^TAx>0\ (x\ne0)\iff \lambda_i>0\ \forall i,\qquad A\succeq0\iff x^TAx\ge0\ \forall x\iff \lambda_i\ge0\ \forall i`,
    example: String.raw`The matrix with rows $(2,1),(1,2)$ acts on the sum and difference directions with eigenvalues 3 and 1, so it is positive definite. Its Cholesky factor has rows $(\sqrt2,0)$ and $(1/\sqrt2,\sqrt{3/2})$, and multiplying by its transpose recovers $A$. Replace the diagonals by 1 and the eigenvalues become 2 and 0. The new matrix is only semidefinite, and a standard positive-definite Cholesky routine fails on its zero pivot.`,
    takeaway: "Positive entries do not imply positive definiteness. Check symmetry and eigenvalues, or try a positive-definite Cholesky factorization when the matrix is symmetric.",
    practice: [
      {title: "Check a flat direction", question: "Classify the symmetric matrix with rows (4,2) and (2,1) as positive definite, positive semidefinite but not definite, or neither.", hint: "Complete the square in 4x squared + 4xy + y squared.", answer: "The score is (2x+y) squared, never negative, but it vanishes for (1,-2). The matrix is positive semidefinite but not definite."},
      {title: "Regularize a covariance matrix", question: "A symmetric sample covariance has eigenvalues 0, 2, and 7. What happens if you add 0.1 times the identity, and why might that help?", hint: "The identity scales every eigenvector the same way.", answer: "The eigenvalues become 0.1, 2.1, and 7.1. The result is positive definite, so its inverse and positive-definite Cholesky factor exist. This fixes singularity at the cost of changing the covariance model."}
    ]
  },
  "c:quadratic-forms-and-their-level-sets": {
    intro: "A quadratic form assigns a scalar to a vector by multiplying x transpose, a square matrix, and x. A level set contains points with the same score. For a symmetric matrix, the eigenvector axes turn that score into a weighted sum of squared coordinates.",
    formula: String.raw`f(x)=x^TAx=\sum_i\lambda_i z_i^2,\qquad z=Q^Tx,\qquad f(x)=c\ \text{on a level set}`,
    example: String.raw`With diagonal entries 4 and 1, the level $c=4$ is $4x^2+y^2=4$. It meets the horizontal axis at $\pm1$ and the vertical axis at $\pm2$, making an ellipse. Change the diagonal entries to 1 and -1: $x^2-y^2=1$ now gives two hyperbola branches, because growth along the y-axis can cancel growth along the x-axis.`,
    takeaway: "A larger positive eigenvalue means a shorter contour radius at the same score. Mixed signs indicate a saddle, not an ellipse.",
    visual: {kind: "plot", x: "First coordinate", y: "Second coordinate", series: [{label: "Ellipse samples at level 4", points: [[1, 0], [0.7071, 1.4142], [0, 2], [-0.7071, 1.4142], [-1, 0], [-0.7071, -1.4142], [0, -2], [0.7071, -1.4142], [1, 0]]}, {label: "Right hyperbola branch at level 1", points: [[2.2361, -2], [1.4142, -1], [1, 0], [1.4142, 1], [2.2361, 2]]}, {label: "Left hyperbola branch at level 1", points: [[-2.2361, -2], [-1.4142, -1], [-1, 0], [-1.4142, 1], [-2.2361, 2]]}], caption: "Positive weights give a closed contour; opposite signs give two open branches."},
    practice: [
      {title: "Find contour intercepts", question: "Where does x squared + 9 y squared = 9 meet each axis?", hint: "Set one coordinate to zero at a time.", answer: "At y=0, x squared=9, giving (3,0) and (-3,0). At x=0, y squared=1, giving (0,1) and (0,-1)."},
      {title: "Locate a flat penalty direction", question: "A penalty has the matrix with rows (2,2) and (2,2). What are the zero-score inputs, and will the penalty penalize a change of (1,-1)?", hint: "Factor the score as a squared sum.", answer: "The score is 2(x+y) squared, so it is zero along y=-x. A change of (1,-1) preserves x+y and thus leaves the penalty unchanged from any starting point."}
    ]
  },
  "c:cholesky-decomposition": {
    intro: "Cholesky factors a real symmetric positive-definite matrix into a lower-triangular factor and its transpose. It can solve systems through two triangular solves or turn independent standard Gaussian draws into correlated measurements.",
    formula: String.raw`C=LL^T,\qquad z\sim\mathcal N(0,I)\ \Longrightarrow\ \mu+Lz\sim\mathcal N(\mu,C)`,
    example: String.raw`For $C=\begin{pmatrix}4&2\\2&2\end{pmatrix}$, write $L$ with unknowns $l_{11},l_{21},l_{22}$. Matching entries gives $l_{11}=2$, $l_{21}=2/2=1$, and $l_{22}=\sqrt{2-1}=1$. For independent standard Gaussian draws $z_1,z_2$, output $(2z_1,z_1+z_2)$. The shared draw gives covariance 2, and the variances are 4 and 2.`,
    takeaway: "For column-vector draws, multiply by L, not its transpose. If draws are stored as rows of a matrix Z, use Z times the transpose of L.",
    visual: {kind: "flow", steps: ["Factor target covariance C into L times its transpose", "Draw independent standard Gaussians", "Mix with L and add the target mean"], caption: "The triangular mixing creates covariance by sharing draws across output coordinates."},
    practice: [
      {title: "Read a Cholesky factor", question: "What covariance comes from L with rows (3,0) and (-1,2)?", hint: "Dot each pair of rows of L.", answer: "The variances are 9 and 1+4=5. The cross-covariance is -3, so the covariance rows are (9,-3) and (-3,5)."},
      {title: "Transform a simulation draw", question: "Use the factor with rows (2,0) and (1,1), target mean (10,20), and standard draw (-1,3). What output is produced?", hint: "First compute the mixed deviation Lz, then add the mean.", answer: "Lz=(-2,-1+3)=(-2,2). Adding (10,20) gives the simulated measurement (8,22)."}
    ]
  },
  "c:power-iteration": {
    intro: "Power iteration repeatedly applies a matrix and normalizes the output to estimate the eigenvector with the largest absolute eigenvalue. It is useful for sparse matrices, which have many zero entries that need not be stored, because it needs matrix-vector products rather than a full factorization.",
    formula: String.raw`x_{k+1}=\frac{Ax_k}{\|Ax_k\|_2},\qquad \widehat\lambda_k=x_k^TAx_k\quad(\|x_k\|_2=1)`,
    example: String.raw`With $A=\operatorname{diag}(4,2)$ and a starting direction $(1,1)$, applying $A$ gives directions proportional to $(1,1/2)$ and then $(1,1/4)$. Normalization changes scale but not either ratio. The second component halves relative to the first at every step, so the estimate approaches $(1,0)$ and its eigenvalue estimate approaches 4.`,
    takeaway: "The start must have a nonzero component in the dominant direction for a symmetric matrix. A close gap in eigenvalue magnitudes can mean slow convergence, and a negative dominant eigenvalue can flip signs between iterations.",
    visual: {kind: "plot", x: "Iteration", y: "Second to first coordinate ratio", series: [{label: "Start (1, 1) with eigenvalues 4 and 2", points: [[0, 1], [1, 0.5], [2, 0.25], [3, 0.125], [4, 0.0625], [5, 0.03125]]}], caption: "The smaller mode loses half its relative weight at each step."},
    practice: [
      {title: "Recognize a bad starting vector", question: "A is diagonal with entries 5 and 1. What does power iteration do if x starts at (0,1)?", hint: "A diagonal map cannot create a nonzero entry from a zero entry.", answer: "The start already has eigenvalue 1 and maps to itself. The magnitude-5 direction never appears, so the estimate is stuck at the wrong mode."},
      {title: "Plan a sparse solver budget", question: "A sparse symmetric matrix has dominant eigenvalues by magnitude 10 and 9. If the initial second-to-first coefficient ratio is 1, about how many iterations reduce it below 0.1?", hint: "Each step multiplies the ratio by 0.9, so solve a scalar inequality.", answer: "Require 0.9 to the k below 0.1. Taking logs gives k greater than about 21.85. Use 22 steps for this ratio; the residual should still be checked before accepting the full eigenpair."}
    ]
  },
  "c:markov-chains-and-stationary-distributions": {
    intro: "A Markov chain describes transitions in which the next state depends only on the current state. With the column convention, each column of P gives the next-state probabilities from one current state. Its entries are nonnegative and each column sums to one, so P is called column-stochastic. A stationary distribution is a probability vector unchanged by one step.",
    formula: String.raw`p_{t+1}=Pp_t,\qquad P\pi=\pi,\qquad \sum_i\pi_i=1,\quad\pi_i\ge0`,
    example: String.raw`Let $P=\begin{pmatrix}0.8&0.4\\0.2&0.6\end{pmatrix}$. Writing $\pi=(a,b)$ gives $a=0.8a+0.4b$, or $a=2b$. With $a+b=1$, the result is $(2/3,1/3)$. The two directed flows $0.2(2/3)$ and $0.4(1/3)$ are equal, so neither state's mass changes.`,
    takeaway: "Stationarity does not imply convergence from every starting state. For example, a chain that always swaps states oscillates even though its uniform distribution is stationary.",
    practice: [
      {title: "Take one transition step", question: "A column-stochastic transition matrix has columns (0.9,0.1) and (0.3,0.7). Starting at (0,1), what are the next two distributions?", hint: "The first step lands on column two; the second combines the columns.", answer: "The first step gives (0.3,0.7). The next first entry is 0.9(0.3)+0.3(0.7)=0.48, so the next vector is (0.48,0.52)."},
      {title: "Estimate steady customer status", question: "Each month 10 percent of Active customers become Inactive, and 30 percent of Inactive customers become Active. What fraction is Active at stationarity if these rates are constant?", hint: "Set the flow out of Active equal to the flow in.", answer: "For active fraction a, require 0.1a=0.3(1-a). Thus 0.4a=0.3, so the stationary Active fraction is 0.75."}
    ]
  },
  "c:the-singular-value-decomposition": {
    intro: "The singular value decomposition, or SVD, describes any real matrix by input directions, nonnegative stretch factors, and output directions. The input and output directions each form orthonormal sets. A zero stretch means the corresponding input direction is lost.",
    formula: String.raw`A_{m\times n}=U_{m\times k}\operatorname{diag}(\sigma_1,\ldots,\sigma_k)V^T_{k\times n},\quad k=\min(m,n),\quad Av_i=\sigma_i u_i,\quad \sigma_1\ge\cdots\ge\sigma_k\ge0`,
    example: String.raw`Let $A$ have rows $(0,2),(3,0),(0,0)$. Its two columns are perpendicular and have norms 3 and 2 in that order. Take $V=I$, $u_1=(0,1,0)$, $u_2=(1,0,0)$, and singular values 3 and 2. Scaling the two columns of $U$ gives exactly the original columns; multiplying by $V^T=I$ preserves them. NumPy linalg.svd with full_matrices=False returns $U$, the one-dimensional vector of singular values, and $V^T$ in that order.`,
    takeaway: "A pair of corresponding input and output directions can both flip sign without changing the reconstructed matrix. Do not compare individual signs across implementations.",
    visual: {kind: "flow", steps: ["Read coordinates along the rows of V transpose", "Scale by the corresponding singular values", "Combine output directions from columns of U"], caption: "The reduced SVD retains just enough directions and stretches to reconstruct the matrix."},
    practice: [
      {title: "Check reduced SVD shapes", question: "A is 4 by 7. What shapes does NumPy return with full_matrices=False?", hint: "There are min(4,7) singular values, stored as a vector.", answer: "U has shape (4,4), the singular-value vector has shape (4,), and V transpose has shape (4,7). Multiplying the scaled U by V transpose reconstructs a (4,7) matrix."},
      {title: "Read a rectangular calibration", question: "A maps (x,y,z) to (4z,x). Find the two positive singular values with their input and output directions, and identify the lost direction.", hint: "Apply A to the standard input axes and note which images are nonzero.", answer: "The z-axis maps to (4,0), giving stretch 4 and output direction (1,0). The x-axis maps to (0,1), giving stretch 1 and output direction (0,1). The y-axis maps to zero and spans the null space."}
    ]
  },
  "c:geometry-of-the-svd-rotate-stretch-rotate": {
    intro: "For a square real matrix, the SVD acts as an orthogonal change of input axes, then a nonnegative stretch along each coordinate, then an orthogonal map into the output axes. Orthogonal maps can be rotations or reflections. The image of a two-dimensional unit circle is an ellipse, possibly collapsed.",
    formula: String.raw`x\xrightarrow{V^T}z\xrightarrow{\Sigma}\Sigma z\xrightarrow{U}Ax,\qquad Av_i=\sigma_i u_i`,
    example: String.raw`Let $V$ turn points $45^\circ$ counterclockwise, use stretches 3 and 1, and let $U$ turn points $90^\circ$ counterclockwise. For the input $v_1=(1,1)/\sqrt2$, the first factor $V^T$ turns it back to $(1,0)$. Stretching gives $(3,0)$, and the last turn gives $(0,3)$. The perpendicular input $v_2=(-1,1)/\sqrt2$ similarly goes to $(0,1)$, stays there through the stretch, and ends at $(-1,0)$. The final ellipse has axes in the directions of the columns of $U$.`,
    takeaway: "Singular values are lengths of the output semiaxes, not generally eigenvalues. The most stretched input need not point in the same direction as its output.",
    visual: {kind: "plot", x: "Horizontal coordinate", y: "Vertical coordinate", series: [{label: "Unit circle samples", points: [[0.7071, 0.7071], [0, 1], [-0.7071, 0.7071], [-1, 0], [-0.7071, -0.7071], [0, -1], [0.7071, -0.7071], [1, 0], [0.7071, 0.7071]]}, {label: "Ellipse before final turn", points: [[3, 0], [2.1213, 0.7071], [0, 1], [-2.1213, 0.7071], [-3, 0], [-2.1213, -0.7071], [0, -1], [2.1213, -0.7071], [3, 0]]}, {label: "Final ellipse", points: [[0, 3], [-0.7071, 2.1213], [-1, 0], [-0.7071, -2.1213], [0, -3], [0.7071, -2.1213], [1, 0], [0.7071, 2.1213], [0, 3]]}], caption: "The first input sample is a diagonal unit direction. It ends at (0, 3), the tip of the long semiaxis."},
    practice: [
      {title: "Draw a collapsed image", question: "V and U are both identity, and the two singular values are 2 and 0. What is the image of the unit circle?", hint: "The output retains only twice the first coordinate.", answer: "The first coordinate runs from -1 to 1 around the circle, so the image is the full segment from (-2,0) to (2,0), with second coordinate zero."},
      {title: "Infer a worst direction", question: "A measuring device has right singular vectors (0,1) and (1,0), with stretches 5 and 0.2 in that order. Which unit input is amplified most, and which could be hardest to measure reliably?", hint: "Associate each stretch with its corresponding input direction.", answer: "The vertical unit input (0,1), or its opposite, produces a length-5 output, the largest. The horizontal unit input (1,0), or its opposite, produces length 0.2, the smallest, so fixed-size output noise can obscure it more easily."}
    ]
  },
  "c:low-rank-approximation-eckart-young": {
    intro: "A low-rank approximation keeps only the strongest singular directions. The Eckart-Young theorem says that keeping the top k singular values yields a best rank-at-most-k approximation in both spectral norm, the worst stretch, and Frobenius norm, the square root of summed squared entries.",
    formula: String.raw`A_k=\sum_{i=1}^k\sigma_i u_i v_i^T,\qquad \|A-A_k\|_2=\sigma_{k+1},\qquad \|A-A_k\|_F=\sqrt{\sum_{i>k}\sigma_i^2}`,
    example: String.raw`For $A=\operatorname{diag}(8,4,2)$, keeping two components gives $A_2=\operatorname{diag}(8,4,0)$. The discarded part is $\operatorname{diag}(0,0,2)$, so both errors equal 2. At rank 1, the discarded stretches are 4 and 2, giving spectral error 4 and Frobenius error $\sqrt{20}$. For a grayscale image, apply the same truncation to its pixel matrix and reconstruct by scaling U columns before multiplying by the kept rows of V transpose.`,
    takeaway: "A low Frobenius error guarantees low aggregate squared error, not that every visually or operationally important feature is preserved. At full rank, interpret the next singular value as zero.",
    visual: {kind: "plot", x: "Kept rank", y: "Reconstruction error", series: [{label: "Spectral error", points: [[0, 8], [1, 4], [2, 2], [3, 0]]}, {label: "Frobenius error", points: [[0, 9.1652], [1, 4.4721], [2, 2], [3, 0]]}], caption: "With stretches 8, 4 and 2, the spectral error tracks the largest discarded stretch while Frobenius counts them all."},
    practice: [
      {title: "Choose a rank by error", question: "A matrix has singular values 9, 4, 3, and 1. What is the smallest rank that gives Frobenius error at most 3.2?", hint: "Compare the squared sums of the remaining tails.", answer: "Keeping only one leaves squared error 16+9+1=26, which is too large. Keeping two leaves squared error 9+1=10, with square root about 3.162. Rank two is the smallest that passes."},
      {title: "Budget an image factorization", question: "A 100 by 80 image uses one number per pixel. Ignoring metadata, how many numbers do reduced rank-5 SVD factors require, and what fraction of the original is that?", hint: "Count five columns of U, five singular values, and five rows of V transpose.", answer: "The factors store 100 times 5 + 5 + 80 times 5=905 numbers. The original uses 8000, so the factorization uses about 11.31 percent as many numbers. Actual bytes depend on the number format."}
    ]
  },
  "c:principal-component-analysis": {
    intro: "Principal component analysis, or PCA, finds perpendicular directions of greatest variance in centered data. Centering subtracts each feature's mean. With samples as rows, the right singular vectors of the centered data are the component directions, and each sample's projected coordinates are its scores.",
    formula: String.raw`X_c=U\Sigma V^T,\qquad Z_k=X_cV_k,\qquad \mathrm{EVR}_i=\frac{\sigma_i^2}{\sum_j\sigma_j^2}`,
    example: String.raw`Use samples $(-2,0),(2,0),(0,-1),(0,1)$. The mean is already zero; the columns are perpendicular and have squared lengths 8 and 2. The first component is horizontal, with scores $(-2,2,0,0)$ and explained variance ratio $8/(8+2)=0.8$. The second is vertical and accounts for the remaining 0.2.`,
    takeaway: "Fit the centering mean and axes on training data and reuse them on new points. Features with large measurement scales can dominate variance if you do not rescale first.",
    visual: {kind: "plot", x: "Number of components kept", y: "Cumulative variance fraction", series: [{label: "Four centered samples", points: [[0, 0], [1, 0.8], [2, 1]]}], caption: "Keeping only the horizontal component retains 80 percent of total variance in the example."},
    practice: [
      {title: "Use squared singular values", question: "A centered dataset has singular values 6, 3, and 2. What fraction of its variance do the first two components explain?", hint: "Use squares of the singular values for both numerator and denominator.", answer: "The fraction is (36+9)/(36+9+4)=45/49, about 91.84 percent."},
      {title: "Encode a production sample", question: "Training PCA stored the mean (10,20) and a unit first axis (0.6,0.8). What score is assigned to a new sample (13,24), and what is its one-axis reconstruction?", hint: "Subtract the stored mean, take the dot product, then add the mean after reconstructing the deviation.", answer: "The centered sample is (3,4). Its score is 3(0.6)+4(0.8)=5. Multiplying the axis by 5 gives (3,4), so the reconstruction after adding the mean is exactly (13,24)."}
    ]
  },
  "c:pca-as-the-eigendecomposition-of-the-covariance-": {
    intro: "Sample covariance measures how centered features vary together. When samples are rows, the covariance matrix is the product of centered data transposed with itself, divided by the sample count minus one. Its eigenvectors are the PCA axes, and its eigenvalues give their sample variances.",
    formula: String.raw`C=\frac{X_c^TX_c}{n-1}=V\frac{\Sigma^T\Sigma}{n-1}V^T,\qquad \lambda_i=\frac{\sigma_i^2}{n-1}\qquad(n>1,\ \text{full SVD})`,
    example: String.raw`For rows $(2,1),(0,0),(-2,-1)$ the covariance has rows $(4,2),(2,1)$. It multiplies $(2,1)$ by 5 and sends $(-1,2)$ to zero. The centered data has squared singular values 10 and 0, since $X_c^TX_c=2C$. Dividing by $3-1$ gives the same variances 5 and 0, and the right singular vectors point along those same two axes.`,
    takeaway: "Forming the covariance matrix can lose numerical accuracy in small directions because it squares the singular-value ratio. SVD on the centered data avoids that product.",
    visual: {kind: "flow", steps: ["Center each feature column", "Use SVD of centered data or eigendecomposition of sample covariance", "Match directions and scale squared singular values by n minus one"], caption: "Either route yields the same principal subspaces up to signs and arbitrary orthonormal choices for tied variances."},
    practice: [
      {title: "Convert to sample variances", question: "A centered 5-row dataset has singular values 4 and 2. What are the corresponding sample covariance eigenvalues?", hint: "Square each singular value and divide by 5 minus 1.", answer: "The variances are 16/4=4 and 4/4=1. The first component accounts for 4/5 of their sum."},
      {title: "Compare pipeline outputs", question: "Two PCA implementations on 11 centered observations report first-axis training variance 9 from covariance, and first singular value about 9.49 from direct SVD. Are they consistent? What if the returned axes have opposite signs?", hint: "Convert 9.49 to sample variance, then remember eigenaxis sign ambiguity.", answer: "9.49 squared divided by 10 is about 9.01, consistent with 9 given rounding. Opposite unit directions describe the same axis; their scores flip signs but reconstruct the same projected points."}
    ]
  },
  "c:the-moore-penrose-pseudo-inverse": {
    intro: "The Moore-Penrose pseudoinverse generalizes the inverse to rectangular or singular matrices. It solves for the smallest Euclidean-length coefficient vector among all vectors with minimum residual. In SVD coordinates it reciprocates nonzero stretches and leaves zero stretches at zero.",
    formula: String.raw`A^+=V\Sigma^+U^T,\qquad (\Sigma^+)_{ii}=\begin{cases}1/\sigma_i&\sigma_i>0\\0&\sigma_i=0\end{cases},\qquad x_\star=A^+b`,
    example: String.raw`For the row $A=(1,2)$ and target $b=5$, the only nonzero singular value is $\sqrt5$ and the unit input direction is $(1,2)/\sqrt5$. The pseudoinverse solution is $(1,2)$ because it scales that unit direction by $5/\sqrt5$. Adding any null-space vector $t(-2,1)$ leaves the target unchanged but increases squared length by $5t^2$.`,
    takeaway: "Tiny nonzero singular values can amplify noise. Numerical pseudoinverses apply a cutoff, treating sufficiently small stretches as zero rather than blindly inverting them.",
    practice: [
      {title: "Solve a rank-deficient fit", question: "A has rows (2,0) and (0,0), and b=(6,4). What is the minimum-norm least-squares solution and its residual?", hint: "Only the first axis is reachable; reciprocate its stretch.", answer: "The solution is (3,0). Its fit is (6,0) and its residual is (0,4). Any nonzero second coefficient would increase the coefficient length without improving the fit."},
      {title: "Split a redundant control", question: "Two controls produce total gain 2a+b, and the requested gain is 10. Find the control settings that minimize squared control effort a squared plus b squared.", hint: "The least-length setting must lie along the visible direction (2,1).", answer: "Write (a,b)=t(2,1), so 2a+b=5t=10 and t=2. The result is (4,2). All other solutions add a perpendicular null vector and cost strictly more."}
    ]
  },
  "c:matrix-norms-and-the-condition-number": {
    intro: "The spectral norm is the largest length a matrix produces from a unit input. The Frobenius norm measures aggregate size by squaring and summing entries, then taking a square root. For an invertible square matrix, the 2-norm condition number compares largest and smallest stretches; a high ratio signals a sensitive solve.",
    formula: String.raw`\|A\|_2=\sigma_{\max},\qquad \|A\|_F=\sqrt{\sum_i\sigma_i^2},\qquad \kappa_2(A)=\|A\|_2\|A^{-1}\|_2=\frac{\sigma_{\max}}{\sigma_{\min}}`,
    example: String.raw`For $A=\operatorname{diag}(10,0.1)$, the spectral norm is 10, the Frobenius norm is $\sqrt{100.01}$, and $\kappa_2=100$. Solving $Ax=(10,0)$ gives $(1,0)$. Adding 0.01 to the second entry of the right-hand side gives $(1,0.1)$: a 0.1 percent relative change in the right-hand side becomes a 10 percent relative change in the solution.`,
    takeaway: "A large matrix norm alone does not imply a bad condition number. Scaling all singular values equally leaves their ratio unchanged; a singular square matrix has infinite condition number.",
    practice: [
      {title: "Separate size from conditioning", question: "Compare 2-norm condition numbers for diagonal matrices with entries (100,100) and (2,0.02). Which one has the larger spectral norm?", hint: "Take the largest stretch for size and the ratio for conditioning.", answer: "The first has condition number 100/100=1 and spectral norm 100. The second has condition number 2/0.02=100 and spectral norm 2. The first is larger in spectral norm but better conditioned."},
      {title: "Evaluate a noise specification", question: "An invertible calibration system has singular values 20 and 0.1. With fixed A, can the usual 2-norm condition bound guarantee under 1 percent solution error if right-hand-side noise is at most 0.02 percent relative?", hint: "Multiply the relative data error by the singular-value ratio.", answer: "The condition number is 200. The bound is 200 times 0.02 percent=4 percent, so it cannot guarantee under 1 percent. Some noise directions may give much smaller errors."}
    ]
  },
  "c:low-rank-structure-in-ml-lora-and-matrix-factori": {
    intro: "A low-rank factorization stores a large matrix as two smaller matrices that share a short inner dimension. In low-rank adaptation, or LoRA, the original weights are frozen and only factors of a weight update are trained. In recommendation systems a similar factorization uses a small number of hidden features for users and items.",
    formula: String.raw`\Delta W=BA,\quad B\in\mathbb R^{m\times r},\quad A\in\mathbb R^{r\times n},\quad\operatorname{rank}(\Delta W)\le r,\qquad N_{\rm trainable}=r(m+n)`,
    example: String.raw`For a $4096\times4096$ weight matrix and rank $r=8$, each factor holds $4096\cdot8=32768$ entries, so the update trains 65536 parameters. A dense update trains $4096^2=16777216$ parameters. The adapter alone therefore has $1/256$ as many trainable parameters, ignoring optional biases or other separately trained values.`,
    takeaway: "Only the update has the rank bound; the frozen base plus update can remain full rank. A smaller parameter count does not guarantee the same task quality.",
    visual: {kind: "flow", steps: ["Feed input into the frozen base and the adapter", "Compress adapter input to r coordinates, then expand to m", "Add the two outputs"], caption: "The adapter can be applied as two smaller products without materializing the dense update."},
    practice: [
      {title: "Check factor shapes and counts", question: "For a 1024 by 512 weight matrix and rank 4, give the factor shapes and parameter count.", hint: "The output-side factor has 1024 rows and the input-side factor has 512 columns.", answer: "Use B of shape (1024,4) and A of shape (4,512). They store 4(1024+512)=6144 trainable entries, instead of 524288 for a dense update."},
      {title: "Pick a recommender rank", question: "A recommender has 3000 users and 2000 items. Ignoring biases, what is the largest factor rank fitting a 100000-parameter budget, and how many parameters would a dense score table use?", hint: "Each hidden feature contributes one value for every user and every item.", answer: "Each rank contributes 3000+2000=5000 entries, so rank 20 exactly fits. A dense score table uses 3000 times 2000=6000000 entries. Check ranking quality before choosing the largest affordable rank."}
    ]
  }
});
