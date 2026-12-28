Object.assign(window.MATH_LESSONS, {
  "c:vectors-as-arrows-and-as-lists-of-numbers": {
    intro: "A vector is an ordered list of coordinates. With two coordinates you can picture it as an arrow: the entries tell you how far to move along each axis. Adding vectors combines moves; multiplying by a single number, or scalar, scales the move.",
    formula: String.raw`\mathbf u+\mathbf v=(u_1+v_1,\ldots,u_n+v_n),\qquad a\mathbf u=(au_1,\ldots,au_n)`,
    visual: {kind:"plot",x:"Horizontal move",y:"Vertical move",series:[{label:"Two moves, tip to tail",points:[[0,0],[2,1],[1,3]]},{label:"Resultant move",points:[[0,0],[1,3]]}],caption:"Both paths reach (1, 3); the straight segment represents the sum."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "The silent broadcasting bug in a gradient step",
        problem: "An interviewer shows theta = np.array([1., 2., 3.]) and g = np.array([[0.1], [0.2], [0.3]]), where g came out of a matrix operation as a column. The update line is theta = theta - 0.5 * g. \"What does this return, why is there no error, and how do you fix it?\"",
        steps: [
          String.raw`Check the shapes. theta has shape (3,), a plain one-dimensional vector with entries $\theta_j$. g has shape (3,1), a column matrix. These are different objects, even though both store three numbers.`,
          String.raw`NumPy broadcasting aligns shapes from the right, treating (3,) as (1,3). A (3,1) array and a (1,3) array broadcast to (3,3), so the result has entries $\theta_j-0.5g_i$ for every pair $(i,j)$.`,
          String.raw`The returned matrix is $\begin{pmatrix}0.95&1.95&2.95\\0.90&1.90&2.90\\0.85&1.85&2.85\end{pmatrix}$, nine numbers instead of three.`,
          String.raw`The intended vector update is $\theta_j-0.5g_j$, which is $(0.95,\,1.90,\,2.85)$. That is the diagonal of the matrix above, so the code looks plausible at a glance, and the bug survives because broadcasting is legal by design. Later code may even average over the 9 entries and carry on.`,
          "Fix: keep vectors one-dimensional (g.ravel() or g.reshape(-1)), or reshape theta to (3,1) consistently, and add shape assertions around updates. In plain Python, two lists with + concatenate to length 6 instead of adding entrywise, which is another reason to use arrays."
        ],
        result: String.raw`The code silently returns a $3\times3$ matrix whose diagonal $(0.95,1.90,2.85)$ is the intended update. As a mathematical object, a vector in $\mathbb R^3$ adds entrywise only to another vector of the same shape. Treat shape as part of the type of every tensor and assert it at the boundaries.`
      },
      {
        tag: "Real world · recommendation systems",
        title: "Update a user profile vector incrementally",
        problem: "A recommender represents a user as the mean of the embeddings of items they clicked. Three clicked items have 2-dimensional embeddings $(2,1)$, $(0,3)$ and $(4,2)$. The user then clicks a fourth item $(6,0)$. Update the profile without storing the click history, and compare it with an exponential moving average with weight 0.2.",
        steps: [
          String.raw`The current profile is the entrywise mean: $m=\frac13\big[(2,1)+(0,3)+(4,2)\big]=\frac13(6,6)=(2,2)$.`,
          "Treat the new click as an arrow from the profile to the item: $x-m=(6,0)-(2,2)=(4,-2)$.",
          String.raw`Running mean: $m_{\text{new}}=m+\dfrac{x-m}{n+1}=(2,2)+\dfrac{(4,-2)}{4}=(3,\,1.5)$. Check: the mean of all four vectors is $\frac14(12,6)=(3,1.5)$. Only $m$ and the count $n$ must be stored.`,
          String.raw`Exponential moving average with weight $\alpha=0.2$: $m'=m+0.2(x-m)=(2,2)+(0.8,-0.4)=(2.8,\,1.6)$. The profile moves 20% of the way toward the new item regardless of how many items came before.`,
          "Comparison: the running mean gives the new click weight $1/4=0.25$ now, but as history grows its weight falls like $1/(n+1)$ and the profile becomes stiff. The moving average keeps a constant responsiveness and forgets old clicks. Both updates use only vector subtraction, scaling and addition."
        ],
        result: "The updated profile is $(3,1.5)$ with the running mean and $(2.8,1.6)$ with the moving average. Choose the running mean for a stable long-term taste vector and the moving average when interests drift, such as session-based recommendations."
      }
    ],
    takeaway: "Coordinate order matters. A position is relative to an origin, but a displacement describes a move regardless of where it starts.",
    practice: [
      {
        tag: "Real world · robotics",
        title: "Return to base after a faulty move",
        question: "A robot starts at $(4,1)$ and executes the moves $(-2,3)$ and then $(5,-1)$. What single move takes it back to the start? Suppose the second move actually executes at 90% of the commanded size (wheel slip) while the robot believes it did the full move. Where does the robot end up, how far is it from the start after it executes the planned return, and what does this say about errors in a sum of vectors?",
        hint: "The return move is the negative of the total displacement. For the fault, replace the second move by 0.9 times itself and repeat the vector sum.",
        answer: [
          "The total displacement is $(-2,3)+(5,-1)=(3,2)$, so the robot ends at $(7,3)$. The return move is $-(3,2)=(-3,-2)$. Check: $(7,3)+(-3,-2)=(4,1)$.",
          "With the fault the second move is $0.9(5,-1)=(4.5,-0.9)$, so the robot is at $(4,1)+(-2,3)+(4.5,-0.9)=(6.5,3.1)$.",
          String.raw`It executes the planned return $(-3,-2)$ and lands at $(3.5,1.1)$. The miss vector is $(3.5,1.1)-(4,1)=(-0.5,0.1)$, a distance of $\sqrt{0.26}\approx0.51$ units.`,
          "The miss equals the error in the faulty leg: actual minus planned is $(4.5,-0.9)-(5,-1)=(-0.5,0.1)$. Errors in a vector sum add linearly, and nothing in dead reckoning corrects them, so the drift grows with the number of legs. This is why robots fuse in external measurements (GPS, landmarks, loop closure)."
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Gradient accumulation and the forgotten division",
        question: String.raw`Three micro-batches give gradient vectors $(2,-1)$, $(4,3)$ and $(0,5)$ for the same parameters. Compute their sum and mean. A training loop calls backward on each micro-batch loss (each already a mean over its own samples) and then takes one step with learning rate $\eta$, without dividing by 3. How does the effective learning rate compare with one large batch? What changes if the micro-batches have 8, 8 and 2 samples?`,
        hint: "Compare the sum with the mean as vectors. For unequal sizes, the correct large-batch gradient weights each micro-batch by its share of the samples.",
        answer: [
          "The sum is $(6,7)$ and the mean is $(2,2.333)$. With equal micro-batch sizes the large-batch gradient is the mean.",
          String.raw`The accumulated sum is exactly 3 times the mean, so the step $\eta\cdot\text{sum}$ equals $3\eta\cdot\text{mean}$: the effective learning rate is tripled. The gradient norm also rises from $3.07$ to $9.22$, which can trigger gradient clipping unexpectedly.`,
          String.raw`The bug is hard to spot with Adam because the update is invariant to gradient scale (apart from $\epsilon$ and clipping), but it changes behavior with SGD or momentum, so divide each loss by the number of accumulation steps.`,
          String.raw`With sizes 8, 8, 2 the correct combined gradient weights the micro-batches by $8/18$, $8/18$ and $2/18$: $\frac{8(2,-1)+8(4,3)+2(0,5)}{18}=\frac{(48,26)}{18}\approx(2.667,1.444)$. The unweighted mean $(2,2.333)$ over-weights the small batch, which has only 11% of the samples but 33% of the vote.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Why mean-pooled embeddings shrink with sentence length",
        question: "A sentence embedding is the mean of $n$ word vectors. Model each word vector as an independent random unit vector in 300 dimensions with a symmetric distribution (mean zero). Show that the expected squared norm of the mean is $1/n$, predict the norm for $n=4,25,100$, and explain what this implies for comparing sentences of different lengths.",
        hint: String.raw`Expand $\|\frac1n\sum_iu_i\|^2$ into diagonal terms $u_i\cdot u_i$ and cross terms $u_i\cdot u_j$, and find the mean of each.`,
        answer: [
          String.raw`$\Big\|\frac1n\sum_iu_i\Big\|^2=\frac1{n^2}\Big(\sum_i\|u_i\|^2+\sum_{i\ne j}u_i\cdot u_j\Big)$.`,
          String.raw`The diagonal terms are $\|u_i\|^2=1$ each, contributing $n$. For $i\ne j$, independence gives $\mathbb E[u_i\cdot u_j]=\mathbb E[u_i]\cdot\mathbb E[u_j]=0$. So $\mathbb E\|m\|^2=n/n^2=1/n$.`,
          String.raw`The norm is therefore about $1/\sqrt n$: $0.5$ for $n=4$, $0.2$ for $n=25$ and $0.1$ for $n=100$. A simulation in 300 dimensions gives $0.4997$, $0.1999$ and $0.0998$.`,
          "Implication: under a raw dot product, long sentences get small-norm vectors and therefore systematically lower scores, so retrieval would favor short text. Normalize the mean (use cosine) or compare after re-normalizing.",
          String.raw`Caveat: real word vectors share a common component, so they are positively correlated, the cross terms are not zero and the shrinkage is milder than $1/\sqrt n$. The independent case is the baseline that explains the trend.`
        ]
      }
    ]
  },
  "c:linear-combinations-and-span": {
    intro: "A linear combination adds scaled copies of given vectors. Their span is the set of all outputs you can build this way, allowing any real coefficients, including zero and negative numbers. Checking whether a target lies in a span means solving for those coefficients.",
    formula: String.raw`\operatorname{span}(v_1,\ldots,v_k)=\{a_1v_1+\cdots+a_kv_k:a_1,\ldots,a_k\in\mathbb R\}`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Replicate a put with a stock, a bond and a call",
        problem: "Consider three states at expiry (up, middle, down). A stock pays $(120,100,80)$, a zero-coupon bond pays $(1,1,1)$ per unit, and a 100-strike call pays $(20,0,0)$. Can you replicate the 100-strike put, which pays $(0,0,20)$, using these three? If so, find the weights, and say what breaks if the stock instead paid $(100,100,100)$.",
        steps: [
          "Replication asks whether the target payoff vector lies in the span of the three payoff vectors. Solve $a(120,100,80)+b(1,1,1)+c(20,0,0)=(0,0,20)$, where $a$, $b$, $c$ are units of stock, bond and call.",
          "Middle state: $100a+b=0$, so $b=-100a$. Down state: $80a+b=20$, so $80a-100a=20$ and $a=-1$, $b=100$. Up state: $120a+b+20c=0$ gives $-120+100+20c=0$, so $c=1$.",
          "Check all three states: up $-120+100+20=0$, middle $-100+100+0=0$, down $-80+100+0=20$. All match $(0,0,20)$. So the put equals call minus stock plus 100 bonds, which is put-call parity.",
          String.raw`The weights are unique because the $3\times3$ matrix of payoffs has determinant 400, nonzero. The three vectors are independent and span all of $\mathbb R^3$, which is what "complete market" means: every payoff can be replicated, in exactly one way.`,
          "If the stock paid $(100,100,100)$ it would be a multiple of the bond and the span would collapse to a plane. The middle and down equations would then require $100a+b=0$ and $100a+b=20$ at once, which is impossible. The put could not be replicated: an incomplete market."
        ],
        result: String.raw`Put $=$ call $-$ stock $+\,100\times$ bond, with unique weights $(-1,100,1)$. The cost of the portfolio gives the no-arbitrage put price. Span and independence are the linear algebra behind "can I hedge this payoff exactly with the instruments I have?"`
      },
      {
        tag: "Real world · factor hedging",
        title: "Hedge factor exposures with three ETFs",
        problem: String.raw`A portfolio has factor exposures (market, size, value) $=(0.90,\,0.30,\,-0.20)$. Three ETFs have exposure vectors $(1.00,0,0.05)$, $(1.10,0.80,0.10)$ and $(0.95,-0.10,0.60)$. Find ETF holdings that replicate the portfolio's exposures, so that shorting them hedges it. What happens if the third ETF were nearly a copy of a combination of the first two?`,
        steps: [
          "We need weights $a,b,c$ with $a(1,0,0.05)+b(1.1,0.8,0.1)+c(0.95,-0.1,0.6)=(0.9,0.3,-0.2)$. The three equations are market: $a+1.1b+0.95c=0.9$; size: $0.8b-0.1c=0.3$; value: $0.05a+0.1b+0.6c=-0.2$.",
          "Size gives $b=0.375+0.125c$. Put this into the value equation: $0.05a+0.0375+0.0125c+0.6c=-0.2$, so $a=-4.75-12.25c$.",
          String.raw`The market equation becomes $a+0.4125+0.1375c+0.95c=0.9$, so $a+1.0875c=0.4875$. Substituting $a$ gives $-4.75-11.1625c=0.4875$, so $c\approx-0.4692$. Then $b\approx0.3163$ and $a\approx0.9978$.`,
          String.raw`Check the market equation: $0.9978+1.1(0.3163)+0.95(-0.4692)=0.9978+0.3480-0.4457\approx0.900$. The hedge is to short 0.998 of the first ETF and 0.316 of the second, and to go long 0.469 of the third.`,
          String.raw`Stability: the determinant of the exposure matrix is $0.4465$ and its condition number is about 5.7, so small errors in the exposure estimates stay small. Replace the third ETF by $(1.05,0.01,0.06)$, close to a combination of the first two: the condition number jumps to about 395 and the weights become about $(39.6,\,0.85,\,-37.7)$, huge offsetting long and short positions.`
        ],
        result: String.raw`Holdings of about $(0.998,\,0.316,\,-0.469)$ replicate the exposures exactly. When the instruments are nearly dependent the span is nearly lower-dimensional and the solution amplifies exposure errors and transaction costs by hundreds of times, so check the conditioning of the hedge basket, not just whether a solution exists.`
      }
    ],
    takeaway: "A span is not limited to points between the given vectors. Arbitrarily large or negative weights are allowed.",
    practice: [
      {
        tag: "Real world · control systems",
        title: "Closest reachable response of two actuators",
        question: "Two actuators produce change vectors $(2,0,1)$ and $(0,3,1)$ across three sensors, scaled by any real settings. Can they produce $(4,3,4)$? If not, which setting pair gets closest in Euclidean distance, and how large is the miss?",
        hint: String.raw`Check whether the first two coordinates force the third. For the closest point, solve $A^\top A\,x=A^\top t$, and check that the residual is orthogonal to both columns.`,
        answer: [
          String.raw`A combination is $a(2,0,1)+b(0,3,1)=(2a,3b,a+b)$. Matching the first two coordinates forces $a=2$ and $b=1$, which makes the third coordinate 3, not 4. The target is not in the span, which is a plane in $\mathbb R^3$.`,
          String.raw`The closest point is the orthogonal projection. With $A=\begin{pmatrix}2&0\\0&3\\1&1\end{pmatrix}$ and $t=(4,3,4)$: $A^\top A=\begin{pmatrix}5&1\\1&10\end{pmatrix}$ and $A^\top t=(12,13)$.`,
          String.raw`Solving gives $a=107/49\approx2.184$ and $b=53/49\approx1.082$, producing $(4.367,3.245,3.265)$.`,
          String.raw`The residual is $(-18,-12,36)/49\approx(-0.367,-0.245,0.735)$. It is orthogonal to both columns: $2(-18)+36=0$ and $3(-12)+36=0$ (over 49). Its length is $42/49=6/7\approx0.857$.`,
          "Interpretation: the controls cannot hit the target exactly, and the best they can do misses by 0.857 in the direction orthogonal to the reachable plane. Adding a third actuator outside the plane would remove that miss."
        ]
      },
      {
        tag: "Interview · data science",
        title: "Dimension of a span and non-unique coefficients",
        question: "Let $v_1=(1,2,0,1)$, $v_2=(2,4,1,3)$, $v_3=(0,0,1,1)$. What is the dimension of their span? Is $w=(3,6,1,4)$ in the span, and if so what are all the coefficient vectors that produce it?",
        hint: "Look for a relation among the three vectors, and compare the rank of the vectors alone with the rank after adding w.",
        answer: [
          String.raw`Notice $v_2-2v_1=(0,0,1,1)=v_3$. So $2v_1-v_2+v_3=0$, the vectors are dependent, and the span equals $\operatorname{span}(v_1,v_3)$. Those two are not multiples of each other, so the dimension is 2.`,
          String.raw`Try $w=3v_1+v_3=(3,6,0,3)+(0,0,1,1)=(3,6,1,4)$. So $w$ is in the span. Equivalently $\operatorname{rank}[v_1\,v_2\,v_3]=2=\operatorname{rank}[v_1\,v_2\,v_3\,w]$, which is the consistency test for a linear system.`,
          "The coefficients are not unique. Adding any multiple of the dependency $(2,-1,1)$ gives another solution: $(3,0,1)+t(2,-1,1)$. For $t=-1$ we get $(1,1,0)$, so also $w=v_1+v_2$, which checks: $(1,2,0,1)+(2,4,1,3)=(3,6,1,4)$.",
          "Takeaway: span membership is a yes or no question, but the representation exists uniquely only when the vectors are independent. Dependent features give a family of equivalent coefficient vectors."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Can a linear model fit any labels? Span and overparameterization",
        question: String.raw`A linear model has $d$ parameters and is trained on $n$ examples with design matrix $X\in\mathbb R^{n\times d}$ and labels $y$. For generic data with $n=1000$ and $d=50$, can it fit arbitrary labels exactly? What about $n=20$ and $d=50$? In the second case, how many solutions exist, and which one does gradient descent from zero find?`,
        hint: String.raw`$Xw=y$ is solvable exactly when $y$ lies in the column span of $X$. Compare $\operatorname{rank}(X)$ with $n$. Gradient descent updates are of the form $X^\top(\text{residual})$.`,
        answer: [
          String.raw`$Xw=y$ says that $y$ is a linear combination of the $d$ columns of $X$, so it is solvable exactly when $y\in\operatorname{col}(X)$, a subspace of dimension $\operatorname{rank}(X)\le\min(n,d)$.`,
          String.raw`For $n=1000$ and $d=50$ the column span has dimension at most 50 inside $\mathbb R^{1000}$, so a generic $y$ lies outside it, with probability zero of being inside. Numerically, $\operatorname{rank}[X\,|\,y]=51>\operatorname{rank}X=50$. Least squares leaves a residual.`,
          String.raw`For $n=20$ and $d=50$ the rank is 20, so $\operatorname{col}(X)=\mathbb R^{20}$ and every $y$ is reachable. The solution set is an affine subspace of dimension $d-n=30$, so there are infinitely many exact fits.`,
          String.raw`Gradient descent from $w=0$ only adds vectors of the form $X^\top r$, so it never leaves the row space of $X$, and it converges to the minimum-norm interpolant $w=X^\top(XX^\top)^{-1}y$. In a random numerical test this solution fits the 20 labels to $4\times10^{-15}$.`,
          "Why it matters: overparameterized models can interpolate any labels, so zero training loss alone says nothing about generalization. Which of the infinitely many interpolants you land on (the implicit bias of the optimizer and the architecture) is what determines test performance."
        ]
      }
    ]
  },
  "c:linear-independence": {
    intro: "Vectors are linearly independent if no one can be made from the others. Equivalently, zero is produced by only the all-zero combination. Stack the vectors as columns and use elimination: a pivot is a leading entry marking an independent direction, and rank counts the pivots.",
    formula: String.raw`V=[v_1\ \cdots\ v_k],\qquad Vc=0\Rightarrow c=0\quad\Longleftrightarrow\quad\operatorname{rank}(V)=k`,
    examples: [
      {
        tag: "Interview · data science",
        title: "The dummy variable trap",
        problem: String.raw`A regression uses 5 customers with an intercept column and one-hot columns for three plan types. The customers' plans are A, B, C, A, B. An interviewer asks: "Is $X^\top X$ invertible? Show why or why not, give the rank, and say what happens to the coefficients if you fit it anyway."`,
        steps: [
          "Build the columns (intercept, A, B, C). The rows are $(1,1,0,0)$, $(1,0,1,0)$, $(1,0,0,1)$, $(1,1,0,0)$ and $(1,0,1,0)$.",
          String.raw`Every row has exactly one 1 among the three plan columns, so the three one-hot columns add up to the intercept column. In symbols, $1\cdot\text{intercept}-A-B-C=0$, so the nonzero vector $c=(1,-1,-1,-1)$ satisfies $Xc=0$.`,
          String.raw`The columns are dependent, so the rank is at most 3, and the plan columns A, B, C are independent, so the rank is exactly 3. The $4\times4$ matrix $X^\top X$ has rank 3 and is singular: $Xc=0$ implies $X^\top Xc=0$, so 0 is an eigenvalue. Numerically the eigenvalues are $0,\,1.17,\,2,\,6.83$.`,
          String.raw`Without an inverse, the normal equations have infinitely many solutions. If $\beta$ fits the data, so does $\beta+t(1,-1,-1,-1)$ for any $t$, because raising the intercept by $t$ and lowering every plan effect by $t$ leaves each prediction unchanged. The individual coefficients are not identifiable.`,
          "A solver may raise a singular-matrix error, return an arbitrary member of the family, or return huge canceling values driven by rounding. Fix it by dropping one dummy (a reference category, so each coefficient is a difference from that category), dropping the intercept, or adding a ridge penalty that picks the minimum-norm solution."
        ],
        result: String.raw`$X^\top X$ is singular, with rank 3 instead of 4, because intercept $=A+B+C$. Predictions are well defined but coefficients are not. With $k$ categories, include only $k-1$ dummies alongside an intercept.`
      },
      {
        tag: "Real world · portfolio risk",
        title: "A sample covariance matrix that is singular by construction",
        problem: "A team estimates the covariance of 4 assets from only 3 daily returns (in percent): day 1 $(2,1,0,3)$, day 2 $(0,3,1,-1)$, day 3 $(1,-1,2,1)$. Show that the sample covariance matrix is singular, find a portfolio with exactly zero in-sample variance, and explain why a minimum-variance optimizer would pick it.",
        steps: [
          String.raw`The mean of each asset over the 3 days is 1. The centered data matrix has rows $(1,0,-1,2)$, $(-1,2,0,-2)$ and $(0,-2,1,0)$. The sample covariance is $S=X_c^\top X_c/(T-1)=X_c^\top X_c/2$, a $4\times4$ matrix.`,
          String.raw`The three centered rows add to the zero vector, so they are dependent: $\operatorname{rank}(X_c)=2=T-1$, and $\operatorname{rank}(S)=\operatorname{rank}(X_c)=2<4$. The matrix is singular with a 2-dimensional null space. In general $\operatorname{rank}(S)\le T-1$, so 500 stocks with 250 days of data gives rank at most 249.`,
          "Find the null vectors by solving $X_cw=0$. The third row gives $w_3=2w_2$. The first row gives $w_1=w_3-2w_4=2w_2-2w_4$, and the second row then holds automatically. Taking $w_2=1,w_4=0$ gives $w=(2,1,2,0)$.",
          String.raw`Scale to a fully invested portfolio: $w=(0.4,0.2,0.4,0)$. Its daily returns are $0.8+0.2=1.0$, $0.6+0.4=1.0$ and $0.4-0.2+0.8=1.0$ percent, a constant 1% per day, so the in-sample variance $w^\top Sw$ is exactly 0.`,
          String.raw`A minimum-variance optimizer minimizes $w^\top Sw$ subject to $\sum w_i=1$, and this portfolio achieves the global minimum 0. The optimizer would concentrate on it even though the "riskless 1% per day" is an artifact of having fewer observations than assets. Fix it with $T\gg N$, shrinkage such as $S_\delta=(1-\delta)S+\delta\,\frac{\operatorname{tr}S}{N}I$ (full rank for $\delta>0$), a factor model, or position constraints.`
        ],
        result: "$S$ has rank 2 and a 2-dimensional null space, and $w=(0.4,0.2,0.4,0)$ has zero sample variance and a constant 1% return. Linear dependence among return series is not an academic point: whenever assets outnumber observations the optimizer will find fake arbitrages, so regularize the covariance estimate."
      }
    ],
    takeaway: "Pairwise non-parallel vectors can still be dependent when there are three or more of them.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "When do three vectors become dependent?",
        question: "For which values of $t$ are the vectors $(1,0,1)$, $(0,1,1)$ and $(1,1,t)$ linearly dependent? Find the dependency, and describe what happens to the matrix when $t$ is very close to that value.",
        hint: "Set $c_1v_1+c_2v_2+c_3v_3=0$, solve for the coefficients, and see when a nonzero solution exists. Equivalently, compute the determinant.",
        answer: [
          "Set $c_1(1,0,1)+c_2(0,1,1)+c_3(1,1,t)=0$. The first coordinate gives $c_1+c_3=0$, the second gives $c_2+c_3=0$, so $c_1=c_2=-c_3$.",
          String.raw`The third coordinate gives $c_1+c_2+tc_3=-2c_3+tc_3=(t-2)c_3=0$. A nonzero solution (so $c_3\ne0$) exists only if $t=2$, with the dependency $-v_1-v_2+v_3=0$, that is $v_3=v_1+v_2$.`,
          String.raw`Cross-check with the determinant: $\det\begin{pmatrix}1&0&1\\0&1&1\\1&1&t\end{pmatrix}=t-2$, which vanishes only at $t=2$. For $t=3$ the determinant is 1 and the vectors are independent.`,
          "Near $t=2$ the matrix is invertible but ill-conditioned: the determinant is tiny while the entries are of order 1, so solving a system with it amplifies small data errors. Independence is a yes or no property, but numerical trust is a matter of degree."
        ]
      },
      {
        tag: "Real world · revenue modeling",
        title: "Prepaid, postpaid and total accounts",
        question: "A model predicts store revenue from prepaid, postpaid and total account counts. Across three stores the columns are $(1,0,2)$, $(2,1,0)$ and $(3,1,2)$. Show that the columns are dependent, give two different coefficient vectors that produce identical predictions, and say what a regression library does with this design.",
        hint: "Look for a column that is the sum of the others, then add a multiple of the dependency to any coefficient vector.",
        answer: [
          "The third column is the sum of the first two: $(1,0,2)+(2,1,0)=(3,1,2)$. So $v_1+v_2-v_3=0$, and the null direction is $(1,1,-1)$.",
          "Coefficients $(4,3,1)$ give predictions $4(1,0,2)+3(2,1,0)+1(3,1,2)=(13,4,10)$. Coefficients $(5,4,0)$ also give $5(1,0,2)+4(2,1,0)=(13,4,10)$. In general $(a,b,c)$ and $(a+t,b+t,c-t)$ predict identically.",
          "So the data cannot separate the individual effects of prepaid, postpaid and total accounts. Predictions and estimable combinations (such as $a+c$ and $b+c$) are fine, but each separate coefficient has no unique value.",
          "numpy.linalg.lstsq and scikit-learn's LinearRegression return the minimum-norm solution, statsmodels warns about a singular design or a large condition number, and a naive normal-equation solve may fail or return huge canceling coefficients. Fix by removing the redundant column or constraining the coefficients, and use ridge if you must keep all of them."
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Independent in theory, dependent in float32",
        question: String.raw`The columns $(1,1)$ and $(1,\,1+10^{-10})$ are linearly independent. Show it, compute the determinant and the condition number, and explain what a float32 solver sees. How do you handle this in practice?`,
        hint: String.raw`The determinant is $\varepsilon=10^{-10}$. Compare $\varepsilon$ with the machine epsilon of float32, about $1.2\times10^{-7}$, and remember that the condition number of the normal equations is the square of the original.`,
        answer: [
          String.raw`The determinant is $1(1+\varepsilon)-1\cdot1=\varepsilon=10^{-10}\ne0$, so the columns are independent and the rank is 2 in exact arithmetic.`,
          String.raw`The singular values are approximately $2$ and $\varepsilon/2=5\times10^{-11}$ (their product is the determinant), so the condition number is about $4/\varepsilon=4\times10^{10}$. A numerical computation gives $4.0\times10^{10}$.`,
          String.raw`float32 has machine epsilon $1.19\times10^{-7}$, so $1+10^{-10}$ rounds to exactly 1 and the stored matrix has two identical columns: rank 1. float64 can represent the difference, but with a condition number of $4\times10^{10}$ you lose about 10 of its 16 digits.`,
          String.raw`Solving the normal equations $X^\top Xw=X^\top y$ squares the condition number to about $1.6\times10^{21}$, far beyond float64, so prefer QR or SVD solvers. Numerical rank uses a tolerance (about $\sigma_{\max}\cdot\max(m,n)\cdot\varepsilon_{\text{mach}}$), and in practice you report the condition number, drop or merge near-duplicate features and add ridge regularization.`
        ]
      }
    ]
  },
  "c:basis-and-dimension": {
    intro: "A basis is an independent set of vectors that spans a space. Every vector in the space has exactly one list of coefficients in that basis, called its coordinates. The number of basis vectors is the dimension, regardless of which basis you choose.",
    formula: String.raw`v=\sum_{i=1}^k c_i b_i,\qquad [v]_{\mathcal B}=(c_1,\ldots,c_k)^T,\qquad \dim\operatorname{span}(\mathcal B)=k\quad(\mathcal B\text{ independent})`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Dollar-neutral portfolios form a 2-dimensional space",
        problem: "A strategy trades 3 assets with weights $w=(w_1,w_2,w_3)$ that must be dollar neutral, so $w_1+w_2+w_3=0$. An interviewer asks: \"What is the dimension of the set of allowed portfolios, give a basis, and write the portfolio $(0.5,0.2,-0.7)$ in two different bases.\"",
        steps: [
          "The constraint is one independent linear equation on 3 unknowns, so the solution set is a subspace of dimension $3-1=2$. Eliminate $w_3=-w_1-w_2$ and the free parameters are $w_1$ and $w_2$.",
          "Write a general portfolio as $w=(w_1,w_2,-w_1-w_2)=w_1(1,0,-1)+w_2(0,1,-1)$. So $b_1=(1,0,-1)$ and $b_2=(0,1,-1)$ span the space, and they are independent (neither is a multiple of the other). They form a basis.",
          "Coordinates of $w=(0.5,0.2,-0.7)$ in this basis are just its first two entries, $(0.5,0.2)$. Check: $0.5(1,0,-1)+0.2(0,1,-1)=(0.5,0.2,-0.7)$.",
          String.raw`Another basis is $c_1=(1,-1,0)$ and $c_2=(0,1,-1)$, long one asset and short the next. Solve $w=\alpha c_1+\beta c_2=(\alpha,\,-\alpha+\beta,\,-\beta)$. Matching entries gives $\alpha=0.5$ and $\beta=0.7$, and the middle entry checks: $-0.5+0.7=0.2$.`,
          "The same portfolio has coordinates $(0.5,0.2)$ in one basis and $(0.5,0.7)$ in the other. The dimension (2) never changes but coordinates depend on the basis. Any three portfolios from this space are dependent, and any single one fails to span it."
        ],
        result: String.raw`The space has dimension 2, with bases such as $\{(1,0,-1),(0,1,-1)\}$ and $\{(1,-1,0),(0,1,-1)\}$. With $n$ assets and one neutrality constraint the dimension is $n-1$, and each added independent constraint (for example sector neutrality) removes one more dimension of freedom.`
      },
      {
        tag: "Real world · LLM fine-tuning",
        title: "Count the parameters of a low-rank adapter",
        problem: String.raw`A transformer layer has a $4096\times4096$ weight matrix. LoRA freezes it and learns an update $\Delta W=BA$ with $B\in\mathbb R^{4096\times r}$ and $A\in\mathbb R^{r\times4096}$ for rank $r=8$. Count the trainable parameters for one matrix, for a model that adapts 4 matrices in each of 32 layers, and the memory in 16-bit precision. Then relate the count to the dimension of the set of rank-8 matrices.`,
        steps: [
          "The full matrix has $4096^2=16{,}777{,}216$ entries (about 16.8 million). Fine-tuning all of them means that many trainable numbers per matrix.",
          String.raw`Each column of $\Delta W=BA$ is a combination of the $r=8$ columns of $B$, so the column space has a basis of at most 8 vectors: $\operatorname{rank}(\Delta W)\le8$. Parameters: $B$ has $4096\cdot8=32{,}768$ and $A$ has $8\cdot4096=32{,}768$, a total of $65{,}536$. That is $65{,}536/16{,}777{,}216=1/256\approx0.39\%$ of the matrix.`,
          String.raw`For 4 matrices in each of 32 layers: $128\times65{,}536=8{,}388{,}608$ trainable parameters. In 16-bit precision (2 bytes each) that is about 16.8 MB, small enough to ship one adapter per task.`,
          String.raw`The factorization has redundancy: $BA=(BG)(G^{-1}A)$ for any invertible $8\times8$ matrix $G$, which has 64 free numbers. The set of rank-8 matrices therefore has dimension $r(m+n-r)=8(8192-8)=65{,}472=65{,}536-64$.`,
          "Why it works: fine-tuning updates empirically have low effective rank, so a few basis directions capture most of the change. The method is only as expressive as the chosen rank: if the needed update has rank 50, a rank-8 adapter cannot represent it exactly."
        ],
        result: "A rank-8 adapter trains $65{,}536$ parameters per matrix (0.39% of the full matrix) and $8.39$ million in total, about 16.8 MB in 16 bits. The dimension of the family of rank-8 matrices is $65{,}472$, slightly smaller than the raw count because of the $GL(8)$ redundancy."
      }
    ],
    takeaway: "Changing the basis changes the coordinate list, not the vector. Reordering a basis also reorders its coordinates.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Coordinates in a non-standard basis",
        question: String.raw`Express $(5,6)$ in the basis $\{(1,0),(1,2)\}$. Then replace the second basis vector by $(1,c)$ and say when the set fails to be a basis and what happens to the coordinates as $c\to0$.`,
        hint: String.raw`Solve $\alpha(1,0)+\beta(1,2)=(5,6)$, starting with the second coordinate.`,
        answer: [
          String.raw`Set $\alpha(1,0)+\beta(1,2)=(\alpha+\beta,\,2\beta)=(5,6)$. The second entry gives $\beta=3$, and then $\alpha=5-3=2$. The coordinates are $(2,3)$. Check: $2(1,0)+3(1,2)=(5,6)$.`,
          String.raw`For $\{(1,0),(1,c)\}$ the coordinates solve $\alpha+\beta=5$ and $c\beta=6$, so $\beta=6/c$ and $\alpha=5-6/c$.`,
          "At $c=0$ the second vector is $(1,0)$, equal to the first. The pair is dependent, spans only the line along the first axis, and is not a basis (the system has no solution because the second coordinate cannot be matched).",
          String.raw`As $c\to0$ the coordinates $(5-6/c,\,6/c)$ blow up in size while their combination stays $(5,6)$. A nearly dependent basis gives huge coefficients that cancel, which is the same ill-conditioning that makes regression with collinear features unstable.`
        ]
      },
      {
        tag: "Real world · sensor validation",
        title: "A redundant sensor suite",
        question: String.raw`A device reports four readings $(x,\,y,\,x+y,\,x-y)$ built from two underlying signals $x,y$. What is the dimension of the set of valid reading vectors and a basis for it? Find the underlying signals for $(8,2,10,6)$, and explain how $(8,2,10,7)$ is detected as corrupted.`,
        hint: String.raw`Write a valid reading as $x\,u+y\,v$ for two fixed vectors $u,v\in\mathbb R^4$.`,
        answer: [
          String.raw`A valid reading is $x(1,0,1,1)+y(0,1,1,-1)$, so the valid set is the span of $u=(1,0,1,1)$ and $v=(0,1,1,-1)$. They are independent (look at the first two entries), so they form a basis and the dimension is 2, a plane inside $\mathbb R^4$.`,
          "The coordinates of $(8,2,10,6)$ in this basis are read from the first two entries, $(x,y)=(8,2)$. Check the others: $8+2=10$ and $8-2=6$. It is valid.",
          "For $(8,2,10,7)$ the first two entries again give $(8,2)$, which predicts $(10,6)$ for the last two. The observed fourth reading 7 differs from the predicted 6 by 1, so the vector is not in the span: at least one sensor is faulty.",
          "Redundancy gives error detection: $4-2=2$ spare dimensions of check equations ($r_3=r_1+r_2$ and $r_4=r_1-r_2$). With one inconsistent check the problem is detected but, from these two checks alone, not uniquely located; more redundancy is needed to correct as well as detect."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Free parameters of a covariance matrix",
        question: String.raw`How many free parameters does a symmetric $n\times n$ matrix have, and what is its dimension as a vector space? For $n=500$ assets with 250 daily observations, compare that number with the amount of data and explain what it implies for estimating a full covariance matrix.`,
        hint: "A symmetric matrix is determined by its diagonal and the entries above it. A basis is $E_{ii}$ and $E_{ij}+E_{ji}$.",
        answer: [
          String.raw`The diagonal has $n$ entries and the part above it has $n(n-1)/2$, so the dimension is $n+n(n-1)/2=n(n+1)/2$. A basis is $\{E_{ii}\}$ together with $\{E_{ij}+E_{ji}:i<j\}$, where $E_{ij}$ has a single 1 in position $(i,j)$.`,
          String.raw`For $n=500$: $500\cdot501/2=125{,}250$ free parameters.`,
          String.raw`The data has $250\times500=125{,}000$ numbers, fewer than the number of parameters. Even before the noise, there are more unknowns than equations, so the estimate is underdetermined.`,
          "Consistent with this, the sample covariance has rank at most $250-1=249$ and is singular. Practitioners reduce the effective dimension with a factor model (for example $k=5$ factors need about $nk+n$ parameters, 3,000 for $n=500$) or with shrinkage."
        ]
      }
    ]
  },
  "c:vector-spaces-and-subspaces": {
    intro: "A real vector space has vector addition and real scaling, with rules that make these operations behave as expected. A subspace lives inside one, contains zero, and is closed under combinations: combining two allowed vectors always gives another allowed vector.",
    formula: String.raw`W\leq\mathbb R^n\quad\Longleftrightarrow\quad 0\in W\ \text{ and }\ \alpha u+\beta v\in W\ \text{ for all }u,v\in W,\ \alpha,\beta\in\mathbb R`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Which portfolio sets are subspaces?",
        problem: String.raw`Three assets trade at prices $p=(100,50,20)$ and a portfolio $x$ holds $x_i$ units of asset $i$. Consider (a) zero-cost portfolios $p\cdot x=0$, (b) budget-one portfolios $p\cdot x=1$ and (c) long-only portfolios with $x\ge0$. Which of these are subspaces, and what is the dimension and a basis of the one that is?`,
        steps: [
          "A subspace must contain the zero vector and be closed under addition and scalar multiplication. Test each set against these three conditions.",
          String.raw`(a) The zero portfolio costs 0, so it is included. If $p\cdot x=0$ and $p\cdot y=0$, then $p\cdot(x+y)=0$ and $p\cdot(cx)=c\cdot0=0$. Closed under both operations, so it is a subspace.`,
          "(b) The zero vector has cost 0, not 1, so it is excluded. Doubling a budget-one portfolio costs 2. Not a subspace: it is a shifted plane (an affine set).",
          String.raw`(c) Closed under addition and under positive scaling but not under negative scaling: $-1\cdot(1,0,0)=(-1,0,0)$ is not long-only. It is a cone, not a subspace.`,
          "The zero-cost portfolios are exactly the trades a self-financing strategy can make. Dimension of (a): one equation in 3 unknowns, so dimension 2. A basis is $(1,-2,0)$ (long 1 of the first asset, short 2 of the second: $100-100=0$) and $(0,2,-5)$ ($100-100=0$). They are independent, and every zero-cost portfolio is a combination of them."
        ],
        result: String.raw`Only the zero-cost set is a subspace, with dimension 2 and basis $\{(1,-2,0),(0,2,-5)\}$. The budget-one set is an affine plane parallel to it and the long-only set is a cone. Self-financing trades live in the subspace, which is why portfolio optimization is done in the space of trades relative to a fixed starting portfolio.`
      },
      {
        tag: "Real world · embeddings",
        title: "Remove a bias direction from an embedding",
        problem: "Suppose a bias direction in an embedding space is $b=(1,2,2)$ (in practice estimated from word-pair differences). The vectors orthogonal to $b$ form a subspace. Project the embedding $x=(4,1,2)$ into that subspace, and verify the result.",
        steps: [
          String.raw`The set $\{z:z\cdot b=0\}$ is a subspace (a plane through the origin) of dimension $3-1=2$. Removing the bias means replacing $x$ by its component in this plane, $x'=x-\text{(component along }b)$.`,
          String.raw`The component along $b$ is $\dfrac{x\cdot b}{b\cdot b}\,b$. Compute $x\cdot b=4+2+4=10$ and $b\cdot b=1+4+4=9$, so the coefficient is $10/9\approx1.111$.`,
          String.raw`The component along $b$ is $\tfrac{10}{9}(1,2,2)=(1.111,2.222,2.222)$. This is the shadow of $x$ on the line spanned by the bias direction, and it is the part we want to delete from the embedding.`,
          "Subtract: $x'=(4,1,2)-(1.111,2.222,2.222)=(2.889,-1.222,-0.222)$, which equals $(26,-11,-2)/9$.",
          String.raw`Verify the result in two ways, first by orthogonality: $x'\cdot b=(26-22-4)/9=0$, so the debiased vector has no component left along the bias direction. Pythagoras also holds: $\|x'\|^2=(676+121+4)/81=9.889$ and the removed part has squared length $100/9=11.111$, which add to $21=\|x\|^2$.`
        ],
        result: String.raw`The debiased vector is $x'=(26,-11,-2)/9\approx(2.889,-1.222,-0.222)$, orthogonal to $b$, and it keeps $9.889/21=47\%$ of the squared length. A projection removes only the linear bias direction. Bias that is nonlinearly encoded, or spread over several directions, stays, so debiasing claims need to be tested downstream.`
      }
    ],
    takeaway: "A plane that misses the origin can be a translated subspace, but it is not itself a subspace.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Spot the subspaces",
        question: String.raw`Which of these subsets of $\mathbb R^2$ are subspaces: (a) $\{x+y=0\}$, (b) $\{xy=0\}$, (c) $\{x\ge0\}$, (d) $\{x+y=1\}$? Justify each answer by checking the three conditions or giving a counterexample.`,
        hint: "Test zero first, then try to add two specific members and scale a member by $-1$.",
        answer: [
          "(a) Contains $(0,0)$. If $x+y=0$ and $x'+y'=0$ then the sum also satisfies it, and scaling preserves it. A subspace (the line $y=-x$).",
          "(b) $xy=0$ is the union of the two axes. $(1,0)$ and $(0,1)$ are members but $(1,0)+(0,1)=(1,1)$ has $xy=1$. Not closed under addition, so not a subspace.",
          "(c) The half-plane contains zero and is closed under addition, but $(-1)(1,0)=(-1,0)$ has $x<0$. Not closed under scaling by negatives.",
          String.raw`(d) The zero vector has $x+y=0\ne1$. Not a subspace, just a line that misses the origin.`,
          "Rule of thumb: homogeneous linear equations define subspaces. Inhomogeneous equations, products, and inequalities do not."
        ]
      },
      {
        tag: "Real world · pricing models",
        title: "Constrained price adjustments",
        question: "A pricing team adjusts three regional prices by amounts $(a,b,c)$. Adjustments must net to zero, $a+b+c=0$. Show these form a subspace, find its dimension, and then add the rule that region 1's adjustment is twice region 2's, $a=2b$. What are the dimension and an explicit basis now?",
        hint: "Each independent homogeneous equation removes one dimension. Solve the two equations together.",
        answer: [
          String.raw`The set $\{a+b+c=0\}$ contains zero and is closed under addition and scaling, so it is a subspace of dimension $3-1=2$, with basis $(1,-1,0)$ and $(0,1,-1)$.`,
          "Adding $a=2b$ gives two independent homogeneous equations, so the dimension drops to $3-2=1$.",
          String.raw`Solve: $a=2b$ and $c=-a-b=-3b$. Every solution is $b(2,1,-3)$, so a basis is the single vector $(2,1,-3)$. Check: $2+1-3=0$ and $2=2\cdot1$.`,
          "The two constraints would be redundant if one implied the other (the dimension would stay 2). Here $(1,-1,0)$ satisfies the first but not the second, so they are independent."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Union and intersection of subspaces",
        question: String.raw`(a) Prove that the union $U\cup W$ of two subspaces is a subspace only if one of them contains the other. (b) State the formula for $\dim(U+W)$. (c) In $\mathbb R^5$, two subspaces each have dimension 3. What is the least possible dimension of $U\cap W$?`,
        hint: String.raw`For (a), assume neither contains the other and pick $u\in U\setminus W$ and $w\in W\setminus U$, then ask where $u+w$ lies. For (c), use the dimension formula with $\dim(U+W)\le5$.`,
        answer: [
          String.raw`(a) Suppose neither contains the other: pick $u\in U\setminus W$ and $w\in W\setminus U$. If $u+w\in U$ then $w=(u+w)-u\in U$, a contradiction. If $u+w\in W$ then $u\in W$, a contradiction. So $u+w$ lies in neither, hence the union is not closed under addition. Therefore a subspace union forces $U\subseteq W$ or $W\subseteq U$.`,
          String.raw`(b) $\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$, where $U+W$ is the set of all sums $u+w$.`,
          String.raw`(c) $U+W\subseteq\mathbb R^5$ so $\dim(U+W)\le5$, hence $\dim(U\cap W)=3+3-\dim(U+W)\ge6-5=1$. Two 3-dimensional subspaces of $\mathbb R^5$ always share at least a line.`,
          String.raw`Intuition: dimensions add up to more than the ambient space, so the subspaces must overlap, just as two planes through the origin in $\mathbb R^3$ always meet in a line.`
        ]
      }
    ]
  },
  "c:dot-product-and-its-geometry": {
    intro: "A dot product multiplies matching coordinates and sums the results into one number. For nonzero vectors it equals the product of their lengths times the cosine of the angle between them, so its sign tells whether they point generally together, across, or apart.",
    formula: String.raw`u^T v=\sum_{i=1}^n u_iv_i=\|u\|_2\|v\|_2\cos\theta`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Correlation is a dot product of centered vectors",
        problem: "Two assets have five daily returns (percent) $a=(1,3,-2,4,-1)$ and $b=(2,2,-1,5,-3)$. Both have mean 1. An interviewer asks: \"Show that the correlation is the cosine of the angle between the demeaned vectors, compute it, and say how it differs from the raw cosine.\"",
        steps: [
          String.raw`Subtract the mean 1 from each entry: $\tilde a=(0,2,-3,3,-2)$ and $\tilde b=(1,1,-2,4,-4)$.`,
          String.raw`The dot product is $\tilde a\cdot\tilde b=0\cdot1+2\cdot1+(-3)(-2)+3\cdot4+(-2)(-4)=0+2+6+12+8=28$.`,
          String.raw`The squared norms are $\|\tilde a\|^2=0+4+9+9+4=26$ and $\|\tilde b\|^2=1+1+4+16+16=38$.`,
          String.raw`Correlation is $\rho=\dfrac{\tilde a\cdot\tilde b}{\|\tilde a\|\|\tilde b\|}=\dfrac{28}{\sqrt{26\cdot38}}=\dfrac{28}{31.43}\approx0.8908$. The factor $1/(n-1)$ in the sample covariance and in each standard deviation cancels, so correlation equals the cosine of the angle between the centered vectors. The angle is about $27^\circ$.`,
          String.raw`The raw cosine uses the uncentered vectors: dot product $33$, squared norms $31$ and $43$, giving $33/\sqrt{1333}\approx0.9039$. It is higher here because both series share a positive common mean, which adds a shared component to the dot product. With larger means the gap grows, and the raw cosine of two price levels is near 1 even when their returns are unrelated.`
        ],
        result: String.raw`The correlation is about 0.891, an angle near $27^\circ$ between the centered return vectors. Always demean before measuring co-movement: the dot product (and cosine) of raw vectors mixes the shared level with the co-movement.`
      },
      {
        tag: "Real world · recommender systems",
        title: "Dot-product scores versus cosine scores in a two-tower model",
        problem: "A two-tower model scores items for a user with embedding $u=(1,2)$. Three items have embeddings $a=(2,1)$, $b=(4,2)$ and $c=(1,3)$. Rank them by dot product and by cosine similarity, and explain why the rankings differ and when each is appropriate.",
        steps: [
          String.raw`Dot products: $u\cdot a=2+2=4$, $u\cdot b=4+4=8$ and $u\cdot c=1+6=7$. The ranking is $b>c>a$.`,
          String.raw`Norms: $\|u\|=\sqrt5=2.236$, $\|a\|=\sqrt5=2.236$, $\|b\|=\sqrt{20}=4.472$ and $\|c\|=\sqrt{10}=3.162$.`,
          String.raw`Cosines: $\cos(u,a)=4/(2.236\cdot2.236)=0.8$, $\cos(u,b)=8/(2.236\cdot4.472)=0.8$ and $\cos(u,c)=7/(2.236\cdot3.162)=0.990$. The ranking is $c>a=b$.`,
          String.raw`Item $b$ points in exactly the same direction as $a$ ($b=2a$) and wins by dot product only because its vector is twice as long. The dot product multiplies the angle effect by the item norm: $u\cdot x=\|u\|\|x\|\cos\theta$. Item $c$ has the best direction match.`,
          "Practical guidance: if the norm carries meaning (such as popularity or confidence learned during training), dot product is a feature. If the norm is a nuisance (document length, frequency effects), use cosine, i.e. normalize. Either choice must match how the model was trained, because changing the score at inference changes the ranking the model learned."
        ],
        result: "By dot product the order is $b>c>a$, by cosine it is $c>a=b$. A larger norm can override a worse angle, so state which one you intend before building the index."
      }
    ],
    takeaway: "The dot product mixes direction and magnitude. An angle cannot be recovered from it alone unless you also know the lengths.",
    practice: [
      {
        tag: "Real world · navigation",
        title: "Progress along a heading",
        question: "A drone is displaced by $d=(8,6)$ meters and its planned heading is the unit vector $h=(0.6,0.8)$. How far has it progressed along the heading, and what is the vector and size of its sideways deviation?",
        hint: String.raw`The progress is $d\cdot h$ because $h$ has length 1. Subtract the along-heading component from $d$ for the deviation.`,
        answer: [
          String.raw`Since $\|h\|=\sqrt{0.36+0.64}=1$, the progress is $d\cdot h=8(0.6)+6(0.8)=4.8+4.8=9.6$ m. Because $h$ has unit length, no division by its length is needed. For a heading that is not a unit vector you would first divide by $\|h\|$.`,
          String.raw`The along-heading vector is $9.6\,h=(5.76,\,7.68)$. This is the projection of the displacement onto the heading line.`,
          String.raw`The sideways deviation vector is $d-9.6h=(8-5.76,\,6-7.68)=(2.24,\,-1.68)$. Its length is $\sqrt{5.0176+2.8224}=\sqrt{7.84}=2.8$ m.`,
          String.raw`Check with Pythagoras: $9.6^2+2.8^2=92.16+7.84=100=\|d\|^2$, and the deviation is orthogonal to $h$: $2.24(0.6)-1.68(0.8)=1.344-1.344=0$. The dot product with a unit vector is therefore a signed length: positive when the drone moves along the heading, negative when it moves against it, and zero when it moves exactly sideways.`
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Recover a dot product from norms",
        question: String.raw`Two vectors have $\|u\|=3$, $\|v\|=5$ and $\|u+v\|=7$. Find $u\cdot v$, the angle between them, and $\|u-v\|$. Explain the identity you used.`,
        hint: String.raw`Expand $\|u+v\|^2=(u+v)\cdot(u+v)$.`,
        answer: [
          String.raw`$\|u+v\|^2=\|u\|^2+2\,u\cdot v+\|v\|^2$. This is the law of cosines in vector form, obtained by expanding $(u+v)\cdot(u+v)$. So $49=9+25+2\,u\cdot v$, giving $u\cdot v=7.5$.`,
          String.raw`Then $\cos\theta=\dfrac{7.5}{3\cdot5}=0.5$, so $\theta=60^\circ$. The sign of the dot product tells us the angle is acute, which matches the fact that the sum is longer than either vector alone.`,
          String.raw`$\|u-v\|^2=\|u\|^2-2\,u\cdot v+\|v\|^2=9-15+25=19$, so $\|u-v\|=\sqrt{19}\approx4.359$.`,
          String.raw`Sanity check with the parallelogram law: $\|u+v\|^2+\|u-v\|^2=49+19=68=2(9+25)$. The dot product is determined by the lengths of sums and differences, which is why preserving all pairwise distances also preserves all inner products (up to centering).`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Random vectors are almost orthogonal in high dimension",
        question: String.raw`Two independent random Gaussian vectors in $\mathbb R^d$ have a cosine with mean 0 and standard deviation approximately $1/\sqrt d$. For $d=1000$, estimate the chance that $|\cos|>0.1$. For $d=768$, how many standard deviations is a cosine of 0.3? What does this say about interpreting cosine scores between embeddings?`,
        hint: String.raw`Use a normal approximation with standard deviation $1/\sqrt d$, and the two-sided tail $2\,P(Z>z)$.`,
        answer: [
          String.raw`For $d=1000$ the standard deviation is $1/\sqrt{1000}=0.0316$. A simulation of random pairs gives 0.0316 too. A cosine of 0.1 is $0.1/0.0316=3.16$ standard deviations.`,
          String.raw`Two-sided normal tail: $2\,P(Z>3.162)\approx2(0.000783)=0.00157$, about 0.16% of random pairs.`,
          String.raw`For $d=768$ the standard deviation is $1/\sqrt{768}=0.0361$, so a cosine of 0.3 is $0.3/0.0361\approx8.3$ standard deviations: essentially impossible by chance, so it indicates real shared structure.`,
          String.raw`Lesson: in high dimension unrelated vectors have cosines near 0, with spread shrinking like $1/\sqrt d$. The meaning of a cosine score depends on the dimension and the embedding model's baseline. Real embeddings from a trained model are not isotropic, so calibrate with the empirical distribution of random-pair cosines before choosing a threshold.`
        ]
      }
    ]
  },
  "c:norms-l1-l2-and-max": {
    intro: "A norm measures vector size. The L1 norm adds absolute entries, L2 is ordinary Euclidean length, and the max norm takes the largest absolute entry. A unit ball contains all vectors whose norm is at most one.",
    formula: String.raw`\|x\|_1=\sum_i |x_i|,\qquad \|x\|_2=\sqrt{\sum_i x_i^2},\qquad \|x\|_\infty=\max_i|x_i|`,
    visual: {kind:"plot",x:"First coordinate",y:"Second coordinate",series:[{label:"L1 boundary",points:[[1,0],[0,1],[-1,0],[0,-1],[1,0]]},{label:"L2 boundary samples",points:[[1,0],[0.7071,0.7071],[0,1],[-0.7071,0.7071],[-1,0],[-0.7071,-0.7071],[0,-1],[0.7071,-0.7071],[1,0]]},{label:"Max boundary",points:[[1,1],[-1,1],[-1,-1],[1,-1],[1,1]]}],caption:"The L1 ball is a diamond, the L2 ball is a disk, and the max-norm ball is a square."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Why L1 gives zeros and L2 does not",
        problem: String.raw`Fit a single vector $w\in\mathbb R^2$ to a target $a=(1.5,\,0.4)$ by minimizing $\tfrac12\|w-a\|^2$ plus a penalty: lasso $0.5\|w\|_1$, or ridge $\tfrac12\|w\|_2^2$ (strength 1). Compute both solutions and explain geometrically why one produces an exact zero.`,
        steps: [
          String.raw`The problem separates by coordinate. For lasso, minimize $\tfrac12(w_i-a_i)^2+0.5|w_i|$ for each $i$. The minimizer is the soft threshold $w_i=\operatorname{sign}(a_i)\max(|a_i|-0.5,\,0)$.`,
          String.raw`Lasso gives $w_1=1.5-0.5=1.0$ and $w_2=\max(0.4-0.5,0)=0$, so $w=(1,0)$. The penalty subtracts a fixed amount, so any coordinate whose magnitude is below 0.5 is set exactly to zero.`,
          String.raw`For ridge, minimize $\tfrac12(w_i-a_i)^2+\tfrac12w_i^2$. Setting the derivative to zero gives $(w_i-a_i)+w_i=0$, so $w_i=a_i/2$. The solution is $w=(0.75,\,0.20)$.`,
          "Ridge shrinks every coordinate by the same fraction (a proportional rule), so nothing becomes exactly zero. Lasso subtracts a constant amount, so small entries are eliminated.",
          String.raw`Geometry: the $L^1$ ball $\{|w_1|+|w_2|\le t\}$ is a diamond with corners on the axes, and the smooth loss contours typically touch it at a corner, where a coordinate is zero. The $L^2$ ball is round and has no corners, so the touching point is generic. Corners explain sparsity, which is why L1 is used for feature selection.`
        ],
        result: "Lasso returns $(1,0)$ and ridge returns $(0.75,0.20)$. Use L1 when you want a sparse, interpretable model and L2 when you want stable shrinkage of correlated features. Lasso also biases the surviving coefficients downward by 0.5."
      },
      {
        tag: "Real world · portfolio management",
        title: "Measure turnover and trading cost with L1 and max norms",
        problem: String.raw`A portfolio's weights change from $w_{\text{old}}$ to $w_{\text{new}}$ with change $\Delta w=(0.10,\,-0.20,\,0.10)$ (weights sum to zero, so the portfolio is self-financing). The fund has 500 million USD of NAV and pays 10 basis points on traded notional. Compute the L1 and max norms of the change, the turnover, and the trading cost.`,
        steps: [
          String.raw`The $L^1$ norm is the total absolute weight traded: $\|\Delta w\|_1=0.10+0.20+0.10=0.40$.`,
          "Turnover counts each dollar once (a sale funds a purchase), so it is half the $L^1$ norm: $0.40/2=0.20$, or 20% of NAV.",
          String.raw`The notional traded is $0.40\times500\text{ M}=200\text{ M}$ USD, since every buy and every sell incurs cost. At 10 basis points ($0.001$) the cost is $200\text{ M}\times0.001=200{,}000$ USD.`,
          String.raw`The max norm is $\|\Delta w\|_\infty=0.20$, the largest single position change. A per-name trade limit of 15% would be violated, even if the total turnover limit of 25% is satisfied.`,
          String.raw`Which norm for which control: $L^1$ for cost (cost is linear in absolute trade size), $L^\infty$ for per-name limits and $L^2$ for smooth penalties such as risk-like quadratic costs. In optimization, a penalty $\lambda\|\Delta w\|_1$ produces many unchanged positions (sparse trades), while a quadratic penalty spreads trades across many names.`
        ],
        result: String.raw`$\|\Delta w\|_1=0.40$, turnover 20% of NAV, $\|\Delta w\|_\infty=0.20$ and a cost of 200,000 USD. Be explicit about whether a limit is stated on one-way turnover (half of $L^1$) or gross trading ($L^1$): it is a common factor-of-two mistake.`
      }
    ],
    takeaway: "Take absolute values before adding in L1. Squared L2 is useful as a penalty but is not itself a norm.",
    practice: [
      {
        tag: "Real world · risk limits",
        title: "A max-norm limit does not bound the L2 norm",
        question: String.raw`A risk policy caps every position at 0.5 in absolute value, i.e. $\|x\|_\infty\le0.5$. Show that the vector $(0.4,-0.4,0.4)$ obeys it and compute its L2 norm. What is the largest L2 norm a vector in $\mathbb R^3$ can have under the cap, and in $\mathbb R^{100}$?`,
        hint: "The largest L2 norm under an entry cap is attained when every entry sits at the cap.",
        answer: [
          String.raw`The largest entry in absolute value is 0.4, so $\|x\|_\infty=0.4\le0.5$. The L2 norm is $\sqrt{3(0.16)}=\sqrt{0.48}=0.693$.`,
          String.raw`The maximum of $\|x\|_2$ under $\|x\|_\infty\le0.5$ is reached at a corner of the cube, all entries $\pm0.5$: $0.5\sqrt3=0.866$ in $\mathbb R^3$.`,
          String.raw`In $\mathbb R^{100}$ the same corner has $\|x\|_2=0.5\sqrt{100}=5.0$. In general $\|x\|_\infty\le\|x\|_2\le\sqrt d\,\|x\|_\infty$.`,
          String.raw`So a per-asset cap does not control total risk: with many assets at the cap, the L2 norm (and with equal-variance, uncorrelated assets, the volatility) is $\sqrt d$ times larger than one position's. Pair per-name caps with a norm limit on the whole vector.`
        ]
      },
      {
        tag: "Interview · data science",
        title: "Compute the three norms and bound L1 by L2",
        question: String.raw`For $x=(0,-6,8)$ compute $\|x\|_1$, $\|x\|_2$ and $\|x\|_\infty$. Then, for a vector in $\mathbb R^{10{,}000}$ with $\|x\|_2=1$, what range can $\|x\|_1$ take, and which vectors reach the ends?`,
        hint: "For the upper end use Cauchy-Schwarz with the all-ones vector. The lower end is a vector with one nonzero entry.",
        answer: [
          String.raw`$\|x\|_1=0+6+8=14$, $\|x\|_2=\sqrt{0+36+64}=10$ and $\|x\|_\infty=8$. They satisfy $\|x\|_\infty\le\|x\|_2\le\|x\|_1$, i.e. $8\le10\le14$, an ordering that holds for every vector.`,
          String.raw`For unit L2 norm, $\|x\|_1\ge\|x\|_2=1$, with equality when exactly one entry is nonzero (a maximally sparse vector).`,
          String.raw`By Cauchy-Schwarz with the all-ones vector, $\|x\|_1=\sum|x_i|\cdot1\le\sqrt n\,\|x\|_2=\sqrt{10000}=100$, with equality when all $|x_i|$ are equal (a maximally spread vector, $|x_i|=0.01$).`,
          String.raw`So $1\le\|x\|_1\le100$. The ratio $\|x\|_1/\|x\|_2$ is a sparsity measure: near 1 means concentrated, near $\sqrt n$ means spread out.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Why an $L^{p}$ with $p<1$ is not a norm",
        question: String.raw`Define $\|x\|_{0.5}=\big(\sum_i|x_i|^{0.5}\big)^{2}$. Show it violates the triangle inequality using the standard basis vectors $e_1,e_2$. Then explain the roles of the $L^0$ count and why L1 is used as its convex substitute.`,
        hint: String.raw`Compare $\|e_1+e_2\|_{0.5}$ with $\|e_1\|_{0.5}+\|e_2\|_{0.5}$.`,
        answer: [
          String.raw`$\|e_1\|_{0.5}=(1)^2=1$ and $\|e_2\|_{0.5}=1$, so the sum of norms is 2.`,
          String.raw`$e_1+e_2=(1,1,0,\dots)$ so $\|e_1+e_2\|_{0.5}=(1^{0.5}+1^{0.5})^2=2^2=4>2$. The triangle inequality fails, so this is not a norm. Its unit ball is also not convex (it is star-shaped and pinched toward the axes).`,
          String.raw`The "$L^0$ norm" counts nonzero entries. It is not homogeneous, since scaling by $c\ne0$ leaves it unchanged, so it is not a norm. Minimizing it is combinatorial (best subset selection).`,
          "The $L^1$ norm is the tightest convex relaxation of the count on a bounded box, which is why lasso and compressed sensing use it. Under conditions on the design (restricted isometry, incoherence) L1 minimization recovers the same sparse solution as the L0 problem."
        ]
      }
    ]
  },
  "c:cosine-similarity": {
    intro: "Cosine similarity compares the directions of two nonzero vectors. It is useful when an embedding's direction represents meaning and its length is not part of the comparison. Normalizing means dividing by the vector's length so it has length one.",
    formula: String.raw`s(u,v)=\frac{u^Tv}{\|u\|_2\|v\|_2},\qquad \|\hat u-\hat v\|_2^2=2-2s(u,v),\quad \hat u=\frac{u}{\|u\|_2}`,
    visual: {kind:"flow",steps:["Check for zero embeddings","Normalize query and documents","Rank by dot product"],caption:"After L2 normalization, one dot product per document gives the cosine score."},
    examples: [
      {
        tag: "Interview · AI research",
        title: "Three similarity measures, three rankings",
        problem: "A query embedding is $q=(1,2)$ and candidates are $A=(0.5,1.2)$, $B=(4,5)$ and $C=(4,0)$. Rank the candidates by dot product, by cosine similarity and by Euclidean distance, and explain which one you would use for retrieval and why.",
        steps: [
          "Dot products with $q$: $A$: $0.5+2.4=2.9$; $B$: $4+10=14$; $C$: $4+0=4$. The ranking is $B>C>A$.",
          String.raw`Norms: $\|q\|=\sqrt5=2.236$, $\|A\|=1.3$, $\|B\|=\sqrt{41}=6.403$ and $\|C\|=4$. Cosines: $A$: $2.9/(2.236\cdot1.3)=0.9976$; $B$: $14/(2.236\cdot6.403)=0.9778$; $C$: $4/(2.236\cdot4)=0.4472$. The ranking is $A>B>C$.`,
          String.raw`Euclidean distances to $q$: $A$: $\|(0.5,0.8)\|=0.943$; $B$: $\|(3,3)\|=4.243$; $C$: $\|(3,-2)\|=3.606$. The nearest-first ranking is $A,C,B$.`,
          "The three rankings differ because they weigh length differently. Dot product rewards large norm ($B$ wins on length). Cosine ignores norm entirely and compares direction only. Euclidean distance penalizes any difference, including length, so $B$ is far away even though it points roughly the same way.",
          String.raw`Connection: for unit vectors $\|\hat a-\hat b\|^2=2-2\cos\theta$, so cosine and Euclidean distance give the same ranking once the vectors are normalized. Pick the measure the embedding was trained for, and normalize at index time if you want direction-only matching.`
        ],
        result: "Dot product ranks $B>C>A$, cosine ranks $A>B>C$ and Euclidean distance ranks $A>C>B$ (nearest first). For text embeddings trained with a contrastive cosine objective, use cosine (or normalized dot product), and never mix a training similarity with a different serving similarity."
      },
      {
        tag: "Real world · retrieval-augmented generation",
        title: "Anisotropy: when every document looks similar",
        problem: "A small corpus has 3-dimensional embeddings $d_1=(2,1,0)$, $d_2=(2,0,1)$ and $d_3=(2,-1,-1)$. All share a large first component (a common offset). Compute the cosines of $d_1$ with $d_2$ and with $d_3$, then subtract the corpus mean and repeat. What does this say about thresholds in a retrieval pipeline?",
        steps: [
          String.raw`Norms: $\|d_1\|=\sqrt5$, $\|d_2\|=\sqrt5$ and $\|d_3\|=\sqrt6$.`,
          String.raw`Raw cosines: $d_1\cdot d_2=4$, so $\cos=4/5=0.8$. $d_1\cdot d_3=4-1=3$, so $\cos=3/(\sqrt5\sqrt6)=3/5.477=0.5477$. Both look strongly similar, mostly because of the shared first coordinate.`,
          String.raw`The corpus mean is $\mu=\tfrac13(6,0,0)=(2,0,0)$. The centered vectors are $d_1-\mu=(0,1,0)$, $d_2-\mu=(0,0,1)$ and $d_3-\mu=(0,-1,-1)$.`,
          String.raw`Centered cosines: $d_1,d_2$ give $0/(1\cdot1)=0$ and $d_1,d_3$ give $-1/(1\cdot\sqrt2)=-0.7071$. The content that actually distinguishes the documents is now visible: $d_1$ and $d_2$ are unrelated, and $d_1$ and $d_3$ point against each other.`,
          "Implication: if the embeddings have a dominant shared direction (common in transformer outputs, called anisotropy), all cosines are compressed into a narrow high band and a fixed threshold like 0.7 admits nearly everything. Choose thresholds from the empirical distribution of cosines on labeled relevant and irrelevant pairs, and test mean-centering or whitening."
        ],
        result: "Raw cosines 0.8 and 0.55 become 0 and $-0.71$ after centering. Cosine values are not comparable across models or corpora, so calibrate a threshold per embedding model and keep it with the index version."
      }
    ],
    takeaway: "Cosine similarity is undefined for a zero vector. Give empty or zero embeddings an explicit handling rule before normalization.",
    practice: [
      {
        tag: "Real world · search infrastructure",
        title: "Edge cases in a cosine threshold filter",
        question: "A search service returns documents whose cosine with the query $q=(0,2)$ is at least 0.8. Evaluate documents $(3,4)$, $(0,-1)$ and $(0,0)$. Which pass, and how should the code compare the values to avoid floating-point and zero-norm problems?",
        hint: String.raw`Compute $\cos=\dfrac{q\cdot x}{\|q\|\|x\|}$ and handle the zero vector separately. Cross-multiplying avoids division.`,
        answer: [
          String.raw`$(3,4)$: $q\cdot x=8$, $\|q\|=2$, $\|x\|=5$, so $\cos=8/10=0.8$. It sits exactly on the threshold, so an inclusive rule passes it. In floating point the computed value may be $0.7999999$, so allow a small tolerance or compare in cross-multiplied form: $q\cdot x\ge0.8\,\|q\|\|x\|$ with $8\ge8$.`,
          String.raw`$(0,-1)$: $q\cdot x=-2$ and $\|q\|\|x\|=2$, so $\cos=-1$: opposite direction, rejected. A negative cosine means actively dissimilar, not just unrelated.`,
          String.raw`$(0,0)$: the norm is 0, so the cosine is $0/0$, which has no value. The code must treat zero (or near-zero) vectors explicitly, for example rejecting them or adding a small $\epsilon$ to the norm, instead of letting not-a-number values propagate and silently fail every comparison.`,
          String.raw`Also clip the cosine into $[-1,1]$ before $\arccos$, since rounding can give 1.0000001. Normalizing vectors once at index time turns the cosine into a plain dot product and saves repeated norm computation.`
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Spurious similarity between two trending series",
        question: "Two price series, each simulated as a geometric random walk of 60 days with small positive drift, are completely independent. Their raw cosine similarity comes out above 0.999 in simulation. Explain why, say what the correlation of their daily returns should be, and give the right way to measure co-movement.",
        hint: "Raw cosine is dominated by the common positive level. Compare it with the cosine after removing the mean, and work with returns instead of price levels.",
        answer: [
          String.raw`Price levels are positive numbers that drift together in magnitude: each series is mostly a large positive level plus a small wander. The raw cosine is $\dfrac{p\cdot q}{\|p\|\|q\|}$, and the positive level makes the two vectors nearly parallel regardless of any real relationship.`,
          "In a simulation (daily drift 0.2% and 0.15%, volatility 1.0% and 1.2%, seeds 3, 4, 5) the raw cosines are $0.99965$, $0.99972$ and $0.99974$.",
          String.raw`The returns are independent by construction, and their sample correlations in those runs are $-0.14$, $0.02$ and $0.13$. With 60 observations the sampling standard deviation of a correlation is about $1/\sqrt{60}\approx0.13$, so values of this size are noise.`,
          "Correct approach: difference the prices to returns (log returns are closer to stationary), demean, and then use correlation (the cosine of centered vectors), with a confidence interval or a significance test. For long-term relationships between price levels use cointegration tests rather than raw similarity."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Maximum inner product search as nearest neighbor search",
        question: String.raw`Many vector indexes only support Euclidean nearest neighbor search, but you want maximum inner product (MIPS). (a) What Euclidean distance corresponds to a cosine threshold of 0.8 on unit vectors? (b) Give a transformation of the data and the query so that Euclidean nearest neighbors equal inner-product maximizers, and verify it on $X=\{(1,0),(3,4),(0,2)\}$ with $q=(1,1)$.`,
        hint: String.raw`For (a) use $\|a-b\|^2=2-2\cos\theta$. For (b) append one coordinate to each data point that equalizes the norms.`,
        answer: [
          String.raw`(a) For unit vectors $\|a-b\|^2=2-2\cos\theta=2-1.6=0.4$, so the corresponding distance is $\sqrt{0.4}=0.6325$. A cosine threshold is a distance threshold of 0.6325 on normalized vectors.`,
          String.raw`(b) Let $M\ge\max\|x\|$. Map each data point to $\tilde x=(x,\sqrt{M^2-\|x\|^2})$ and the query to $\tilde q=(q,0)$. All $\tilde x$ have norm exactly $M$, and $\|\tilde q-\tilde x\|^2=\|q\|^2+M^2-2\,q\cdot x$.`,
          String.raw`Because $\|q\|^2+M^2$ is the same for every $x$, minimizing the Euclidean distance is the same as maximizing $q\cdot x$.`,
          "Check with $M=5$ and $q=(1,1)$: the dot products are $1$, $7$, $2$ for $(1,0)$, $(3,4)$, $(0,2)$. The squared distances are $2+25-2=25$, $2+25-14=13$ and $2+25-4=23$. The ranking by dot product (max first: $(3,4)$, $(0,2)$, $(1,0)$) matches the ranking by distance (smallest first: 13, 23, 25).",
          "The cost is one extra dimension and a bound M that must hold for all data, so inserting a point with a larger norm requires rebuilding the index."
        ]
      }
    ]
  },
  "c:orthogonal-vectors-and-the-cauchy-schwarz-inequa": {
    intro: "Orthogonal vectors have dot product zero. Cauchy-Schwarz says that the magnitude of any dot product is at most the product of the two lengths. The key observation is that the squared length left after subtracting any multiple of a vector cannot be negative.",
    formula: String.raw`0\leq\left\|u-\frac{u^Tv}{v^Tv}v\right\|_2^2=\|u\|_2^2-\frac{(u^Tv)^2}{\|v\|_2^2}\quad(v\ne 0)\quad\Longrightarrow\quad |u^Tv|\leq\|u\|_2\|v\|_2`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Which correlations are possible?",
        problem: String.raw`Asset 1 and asset 2 have correlation 0.9, and asset 2 and asset 3 have correlation 0.9. What range of correlation between assets 1 and 3 is possible? Then decide whether $\rho_{13}=0.5$ is consistent, and whether a covariance of 5 between two assets with standard deviation 2 each can occur.`,
        steps: [
          String.raw`Think of centered return series as vectors, with correlation as the cosine of the angle between them. Angles between vectors obey the triangle inequality on the sphere: $\theta_{13}\le\theta_{12}+\theta_{23}$ and $\theta_{13}\ge|\theta_{12}-\theta_{23}|$.`,
          String.raw`With $\rho=0.9$, $\theta=\arccos0.9=25.84^\circ$. So $\theta_{13}\in[0^\circ,\,51.68^\circ]$ and the correlation satisfies $\rho_{13}\ge\cos(51.68^\circ)=0.62$ and $\rho_{13}\le1$. The smallest correlation occurs when the two angles add up, and the largest when they cancel.`,
          String.raw`The same bound in algebraic form: $\rho_{13}\ge\rho_{12}\rho_{23}-\sqrt{(1-\rho_{12}^2)(1-\rho_{23}^2)}=0.81-0.19=0.62$, and $\rho_{13}\le0.81+0.19=1.00$.`,
          String.raw`So $\rho_{13}=0.5$ is impossible. Confirm with the determinant of the correlation matrix, which must be at least 0 (positive semidefinite): $\det\begin{pmatrix}1&0.9&0.5\\0.9&1&0.9\\0.5&0.9&1\end{pmatrix}=-0.06<0$.`,
          String.raw`By Cauchy-Schwarz, $|\operatorname{Cov}(X,Y)|\le\sigma_X\sigma_Y=4$, because covariance is an inner product of centered variables. So a covariance of 5 is impossible. The matrix $\begin{pmatrix}4&5\\5&4\end{pmatrix}$ has determinant $16-25=-9<0$, so it is not a valid covariance matrix.`
        ],
        result: String.raw`$\rho_{13}$ must lie in $[0.62,\,1]$, so 0.5 is infeasible and a covariance of 5 for two assets with standard deviation 2 is impossible. Hand-edited or pairwise-estimated correlation matrices frequently violate these constraints, so check positive semidefiniteness (and repair, for example by clipping negative eigenvalues) before feeding them to an optimizer.`
      },
      {
        tag: "Real world · alpha research",
        title: "Neutralize a signal against a market factor",
        problem: "A signal across 5 stocks is $s=(3,1,1,-2,-3)$ and the market-beta exposure is $m=(2,1,0,-1,-2)$ (both demeaned). Remove the part of the signal explained by the market, check the residual is orthogonal to $m$, and report how much of the signal's variance was market exposure.",
        steps: [
          String.raw`Compute the needed dot products, one for each pair among the signal and the exposure: $s\cdot m=6+1+0+2+6=15$, $m\cdot m=4+1+0+1+4=10$ and $s\cdot s=9+1+1+4+9=24$.`,
          String.raw`The projection coefficient is $\beta=\dfrac{s\cdot m}{m\cdot m}=1.5$, so the market component of the signal is $1.5\,m=(3,1.5,0,-1.5,-3)$. This is a regression of the signal on the exposure, with no intercept because both are demeaned.`,
          String.raw`The neutralized signal is the leftover after removing that component: $r=s-1.5m=(0,\,-0.5,\,1,\,-0.5,\,0)$.`,
          String.raw`Check orthogonality: $r\cdot m=0(2)+(-0.5)(1)+1(0)+(-0.5)(-1)+0(-2)=-0.5+0.5=0$. The residual contains no market exposure.`,
          String.raw`Variance split: the residual has $\|r\|^2=0.25+1+0.25=1.5$ and the market part has $\|1.5m\|^2=22.5$, which add to $24=\|s\|^2$ (Pythagoras). So $R^2=22.5/24=93.75\%$ of the signal's variance was market exposure, and the correlation (cosine) between $s$ and $m$ is $\sqrt{0.9375}=0.968$.`
        ],
        result: "The neutralized signal is $(0,-0.5,1,-0.5,0)$, orthogonal to the market exposure, and 93.75% of the original signal was market beta. Such a signal looked like stock selection but was mostly a market bet, which is why factor neutralization (a projection onto the orthogonal complement) is a standard step before backtesting an alpha."
      }
    ],
    takeaway: "Equality means the pair is linearly dependent, which includes a zero vector. Only for two nonzero vectors can you infer a cosine of 1 or -1 from equality.",
    practice: [
      {
        tag: "Real world · data validation",
        title: "An impossible similarity report",
        question: "A dashboard reports that two vectors with lengths 3 and 4 have a dot product of 15. Is that possible? What is the largest possible dot product? And if a cosine is computed as 1.0000001 in floating point, what should the code do before taking the arccos?",
        hint: String.raw`Cauchy-Schwarz bounds $|u\cdot v|$ by the product of lengths.`,
        answer: [
          String.raw`By Cauchy-Schwarz $|u\cdot v|\le\|u\|\|v\|=3\cdot4=12$. A dot product of 15 is impossible and signals a bug (units, wrong vectors, a scale error or stale cached norms).`,
          "The maximum 12 is reached only when the vectors point in the same direction, and $-12$ when they are opposite. The implied cosine is $15/12=1.25$, outside $[-1,1]$.",
          String.raw`A cosine of 1.0000001 is a rounding artifact of two nearly parallel vectors. np.arccos on a value above 1 returns not-a-number (NaN), so clip first: $\cos\leftarrow\min(1,\max(-1,\cos))$.`,
          String.raw`A useful rule: invariants from the math (such as $|\cos|\le1$ or a positive semidefinite covariance) make cheap automatic data checks, and a persistent violation is better treated as an alarm than quietly clipped.`
        ]
      },
      {
        tag: "Interview · data science",
        title: "Equality in Cauchy-Schwarz",
        question: String.raw`Verify that $u=(1,-2)$ and $v=(-3,6)$ attain equality in $|u\cdot v|\le\|u\|\|v\|$. State the equality condition. For which $k$ does $(1,2,k)$ attain equality with $(2,4,6)$?`,
        hint: "Compute both sides, then ask whether one vector is a scalar multiple of the other.",
        answer: [
          String.raw`$u\cdot v=-3-12=-15$, so $|u\cdot v|=15$. The norms are $\|u\|=\sqrt5$ and $\|v\|=\sqrt{45}=3\sqrt5$, so $\|u\|\|v\|=15$. Equality holds.`,
          "Equality holds exactly when the vectors are linearly dependent (one is a scalar multiple of the other). Here $v=-3u$, and the cosine is $-1$: they point in opposite directions along the same line.",
          String.raw`For $(1,2,k)$ and $(2,4,6)$: $(2,4,6)=2(1,2,3)$, so equality requires $(1,2,k)$ to be a multiple of $(1,2,3)$, i.e. $k=3$. Check: the dot product is $2+8+6k$ and with $k=3$ it equals $28$, while $\sqrt{1+4+9}\sqrt{4+16+36}=\sqrt{14}\sqrt{56}=\sqrt{784}=28$.`,
          String.raw`For any other $k$ the inequality is strict: $k=0$ gives $10<\sqrt5\sqrt{56}=16.7$.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Prove Cauchy-Schwarz and use it to bound portfolio concentration",
        question: String.raw`(a) Prove $|u\cdot v|\le\|u\|\|v\|$ using the fact that $\|u-tv\|^2\ge0$ for every real $t$. (b) Portfolio weights $w_1,\dots,w_n$ sum to 1. Show $\sum w_i^2\ge1/n$ and find when equality holds. (c) Compute the effective number of holdings $1/\sum w_i^2$ for $w=(0.5,0.3,0.2)$.`,
        hint: String.raw`For (a) view $\|u-tv\|^2$ as a quadratic in $t$ and examine its discriminant. For (b) apply Cauchy-Schwarz to $w$ and the all-ones vector.`,
        answer: [
          String.raw`(a) Expand $\|u-tv\|^2=\|v\|^2t^2-2(u\cdot v)\,t+\|u\|^2\ge0$ for all real $t$. A quadratic that is never negative has discriminant $\le0$: $4(u\cdot v)^2-4\|u\|^2\|v\|^2\le0$, i.e. $(u\cdot v)^2\le\|u\|^2\|v\|^2$ (assuming $v\ne0$).`,
          String.raw`(b) Apply it to $w$ and $\mathbf 1=(1,\dots,1)$: $1=\big(\sum w_i\big)^2=(w\cdot\mathbf1)^2\le\|w\|^2\,\|\mathbf1\|^2=n\sum w_i^2$. Hence $\sum w_i^2\ge1/n$.`,
          String.raw`Equality holds exactly when $w$ is proportional to $\mathbf1$, i.e. $w_i=1/n$ for every $i$ (equal weights). Any concentration raises the sum of squares above $1/n$.`,
          String.raw`(c) $\sum w_i^2=0.25+0.09+0.04=0.38$, so the effective number of holdings is $1/0.38\approx2.63$, fewer than the 3 names actually held. The same quantity appears as the inverse Herfindahl index and as the "effective sample size" of weighted data.`
        ]
      }
    ]
  },
  "c:the-curse-of-dimensionality": {
    intro: "As the number of coordinates grows, a fixed dataset can become sparse, and distances may become less useful for separating neighbors. For independent coordinates uniformly distributed between zero and one, squared distance sums many small differences, so it concentrates relative to its average.",
    formula: String.raw`D=\|X-Y\|_2,\quad \mathbb E[D^2]=\frac{d}{6},\quad \frac{\operatorname{sd}(D^2)}{\mathbb E[D^2]}=\sqrt{\frac{7}{5d}}\qquad(X,Y\text{ independent uniform on }[0,1]^d)`,
    visual: {kind:"plot",x:"Number of dimensions",y:"Relative standard deviation of squared distance",series:[{label:"Independent uniform coordinates",points:[[1,1.1832],[4,0.5916],[16,0.2958],[64,0.1479],[256,0.074]]}],caption:"The relative spread halves each time the dimension quadruples in this model."},
    examples: [
      {
        tag: "Interview · machine learning",
        title: "Why a local neighborhood stops being local",
        problem: "Data are uniform in the unit cube $[0,1]^d$. To capture 1% of the data with a sub-cube around a query, how long must each side be for $d=2$, $10$, $100$ and $1000$? Also, what fraction of the volume lies within 0.05 of the boundary for $d=10$ and $d=100$? Explain what this means for k-nearest-neighbor methods.",
        steps: [
          String.raw`A sub-cube with side $\ell$ has volume $\ell^d$. Setting $\ell^d=0.01$ gives $\ell=0.01^{1/d}$.`,
          String.raw`Evaluate: $d=2$: $\ell=0.1$. $d=10$: $\ell=0.01^{0.1}=e^{-0.4605}=0.631$. $d=100$: $\ell=e^{-0.04605}=0.955$. $d=1000$: $\ell=e^{-0.004605}=0.9954$.`,
          "For $d=10$ a \"local\" box that holds 1% of the points must span 63% of the range in every coordinate. For $d=100$ it spans 95.5%, essentially the whole cube. The neighborhood is not local.",
          String.raw`The inner cube that stays at least 0.05 from every face has side 0.9, and volume $0.9^d$. The boundary shell therefore has fraction $1-0.9^d$: $d=10$ gives $1-0.3487=0.651$ and $d=100$ gives $1-2.66\times10^{-5}=0.99997$. In 100 dimensions almost every point is near some face, so typical data are on the boundary and extrapolation is the rule.`,
          "Consequence for k-NN, kernel smoothing and histograms: to keep a fixed number of neighbors inside a small radius you need a sample size that grows exponentially with $d$. Methods work in practice only because real data lie near a low-dimensional manifold or structure, so intrinsic dimension, not the number of columns, is what matters."
        ],
        result: "Side lengths of 0.10, 0.63, 0.955 and 0.995 for $d=2,10,100,1000$, and 65.1% (at $d=10$) and 99.997% (at $d=100$) of the volume within 0.05 of the boundary. Sample size requirements grow exponentially with dimension unless the data have low intrinsic dimension."
      },
      {
        tag: "Real world · vector search",
        title: "Distance concentration at 768 dimensions",
        problem: "Model 768-dimensional embeddings as points with independent coordinates uniform on $[0,1]$. For two independent points, find the mean and standard deviation of the squared distance $D^2$, and of $D$. How different is the farthest pair from the nearest pair, and what does that imply for an approximate nearest neighbor index?",
        steps: [
          String.raw`For one coordinate, let $W=X-Y$ with $X,Y$ independent uniform. Then $\mathbb E[W^2]=2\operatorname{Var}(X)=2\cdot\tfrac1{12}=\tfrac16$. The squared distance is a sum of $d$ independent such terms, so $\mathbb E[D^2]=d/6=128$ for $d=768$.`,
          String.raw`The variance of one term: $\operatorname{Var}(W^2)=\mathbb E[W^4]-(\tfrac16)^2=\tfrac1{15}-\tfrac1{36}=\tfrac7{180}$ (derived in the practice problem). So $\operatorname{Var}(D^2)=768\cdot7/180=29.87$ and the standard deviation is $5.47$.`,
          String.raw`The relative spread is $5.47/128=4.27\%$. In general it is $\sqrt{7/(5d)}$, which shrinks like $1/\sqrt d$. A simulation with 20,000 pairs gives mean 127.98 and standard deviation 5.46, in agreement.`,
          String.raw`Converting to $D$: $D\approx\sqrt{128}=11.31$ and, by the delta method, its standard deviation is $5.47/(2\cdot11.31)=0.24$, about 2.1% of the mean. Nearly all pairwise distances fall within a few percent of the same value.`,
          "Implication: the contrast between the nearest and the farthest neighbor is small, so a small perturbation (quantization, a lossy index, noise) can reorder the neighbors. Approximate search methods still work on real embeddings because real data are clustered with low intrinsic dimension, which breaks the independence assumption. Measure the actual distance distribution on your data instead of trusting the independent model."
        ],
        result: String.raw`Under the independent-coordinate model, $\mathbb E[D^2]=128$ with a standard deviation of 5.47, so $D\approx11.31\pm0.24$. Distances concentrate sharply with dimension, so meaningful neighbor structure must come from low-dimensional structure in the data.`
      }
    ],
    takeaway: "This is a statement about relative spread under a particular distribution, not a claim that raw distances shrink or that all high-dimensional features are useless.",
    practice: [
      {
        tag: "Interview · machine learning",
        title: "Scaling from 10 to 160 dimensions",
        question: String.raw`With independent uniform coordinates on $[0,1]$, the squared distance between two random points has mean $d/6$ and relative standard deviation $\sqrt{7/(5d)}$. Compute both for $d=10$ and $d=160$. By what factors do the mean squared distance, the relative spread and the distance $D$ itself change?`,
        hint: "Plug in directly. Quadrupling the dimension halves the relative spread.",
        answer: [
          String.raw`$d=10$: mean $D^2=10/6=1.667$ and relative spread $\sqrt{7/50}=\sqrt{0.14}=0.374$ (37%).`,
          String.raw`$d=160$: mean $D^2=160/6=26.67$ and relative spread $\sqrt{7/800}=\sqrt{0.00875}=0.0935$ (9.4%).`,
          String.raw`The dimension grows by 16, so the mean squared distance grows by 16 and the relative spread falls by $\sqrt{16}=4$.`,
          String.raw`The distance $D=\sqrt{D^2}$ goes from $\sqrt{1.667}=1.29$ to $\sqrt{26.67}=5.16$, a factor of 4. Distances grow like $\sqrt d$ while their spread stays roughly constant in absolute terms, so the relative contrast between near and far pairs vanishes. Thresholds on raw distance must therefore be re-tuned when dimension changes.`
        ]
      },
      {
        tag: "Real world · feature engineering",
        title: "Noise features drown a nearest-neighbor signal",
        question: "A matching system has 10 informative features and 90 pure-noise features, all uniform on $[0,1]$. A true match shares the informative features up to small noise (standard deviation 0.05 per feature), while a random candidate does not. Estimate how much the 90 noise features add to the squared distance, and how this affects the chance that a true match is closer than a random point. How would you verify it on real data?",
        hint: "Each noise coordinate contributes mean $1/6$ and variance $7/180$ to a squared distance, for a true match and for a random point alike.",
        answer: [
          String.raw`The 90 noise features add $90/6=15$ to the expected squared distance for both candidates, with standard deviation $\sqrt{90\cdot7/180}=\sqrt{3.5}=1.87$ each.`,
          String.raw`Informative features alone: the squared distance to a true match is about $10\cdot2\cdot0.05^2=0.025$, versus $10/6=1.665$ for a random point. A gap of about 1.64 with no noise features, so the true match is always closer (probability 1.0 in simulation).`,
          String.raw`With the noise the two distances differ by a random amount with standard deviation $\sqrt2\cdot1.87=2.65$, which is bigger than the gap 1.64. The probability that the true match is closer is about $\Phi(1.64/2.65)=\Phi(0.62)\approx0.73$, matching a simulated 0.74.`,
          "So adding 90 irrelevant features turns a perfect matcher into one that errs about a quarter of the time, and the signal is not lost, it is only buried. Verify on real data with a recall@k ablation on a labeled holdout: drop candidate feature groups, or reweight them, and measure recall. Use feature selection, metric learning or a learned embedding to remove noise dimensions."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Derive the concentration of squared distances",
        question: String.raw`Let $X,Y$ be independent uniform on $[0,1]$ and $W=X-Y$. Derive $\mathbb E[W^2]$, $\mathbb E[W^4]$ and $\operatorname{Var}(W^2)$, then the relative standard deviation of $D^2=\sum_{i=1}^dW_i^2$. State the assumption that makes the result a statement about high dimension in general, and give a case where distances do not concentrate.`,
        hint: "$W$ has a triangular density $1-|w|$ on $[-1,1]$. Integrate $w^2$ and $w^4$ against it.",
        answer: [
          String.raw`The density of $W$ is $f(w)=1-|w|$ on $[-1,1]$. Then $\mathbb E[W^2]=2\int_0^1w^2(1-w)\,dw=2\big(\tfrac13-\tfrac14\big)=\tfrac16$.`,
          String.raw`$\mathbb E[W^4]=2\int_0^1w^4(1-w)\,dw=2\big(\tfrac15-\tfrac16\big)=\tfrac1{15}$.`,
          String.raw`$\operatorname{Var}(W^2)=\tfrac1{15}-\tfrac1{36}=\tfrac{12-5}{180}=\tfrac7{180}$. The sum of $d$ independent copies has mean $d/6$ and variance $7d/180$.`,
          String.raw`The relative standard deviation is $\dfrac{\sqrt{7d/180}}{d/6}=\dfrac{6}{d}\sqrt{\dfrac{7d}{180}}=\sqrt{\dfrac{7}{5d}}$, which falls like $1/\sqrt d$.`,
          String.raw`The assumption is independent, identically distributed coordinates (a law-of-large-numbers effect). If the points lie on a line or a low-dimensional manifold in the ambient space, the squared distance is controlled by only a few degrees of freedom and does not concentrate: for example points on a line $x=t\mathbf1$ have $D^2=d(t-t')^2$, whose relative spread does not shrink with $d$. Real embeddings sit between the two extremes.`
        ]
      }
    ]
  },
  "c:matrices-as-linear-transformations": {
    intro: "A matrix describes a linear map: it preserves addition and scaling. Each column shows where one standard axis vector goes. The image of any input is the corresponding combination of those columns.",
    formula: String.raw`A=[Ae_1\ \cdots\ Ae_n],\qquad Ax=\sum_{j=1}^{n}x_jAe_j,\qquad A(au+bv)=aAu+bAv`,
    visual: {kind:"plot",x:"Horizontal coordinate",y:"Vertical coordinate",series:[{label:"Unit square",points:[[0,0],[1,0],[1,1],[0,1],[0,0]]},{label:"Sheared square",points:[[0,0],[1,0],[2,1],[1,1],[0,0]]},{label:"Quarter-turn",points:[[0,0],[0,1],[-1,1],[-1,0],[0,0]]}],caption:"The bottom edge stays fixed in the shear; the quarter-turn moves it onto the positive vertical axis."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Recover a linear map from its action on a non-standard basis",
        problem: String.raw`An interviewer says: "A linear map $T:\mathbb R^2\to\mathbb R^2$ satisfies $T(1,1)=(3,1)$ and $T(1,-1)=(1,3)$. Find its matrix, compute $T(2,5)$, and tell me what the determinant says about the map."`,
        steps: [
          String.raw`Linearity means the values on any basis determine the whole map. The vectors $(1,1)$ and $(1,-1)$ are independent, so they are a basis. Stack the inputs as the columns of $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ and the required outputs as the columns of $M=\begin{pmatrix}3&1\\1&3\end{pmatrix}$. The condition "$A$ sends each input to its output" is the single equation $AP=M$.`,
          String.raw`Since $\det P=-2\neq0$, $P^{-1}=\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ exists, and $A=MP^{-1}=\tfrac12\begin{pmatrix}4&2\\4&-2\end{pmatrix}=\begin{pmatrix}2&1\\2&-1\end{pmatrix}$.`,
          String.raw`Check against the data: $A(1,1)=(2+1,\,2-1)=(3,1)$ and $A(1,-1)=(2-1,\,2+1)=(1,3)$. Both match. The columns of $A$ are the images of $e_1$ and $e_2$: $T(e_1)=(2,2)$ and $T(e_2)=(1,-1)$.`,
          String.raw`Now $T(2,5)=2\,T(e_1)+5\,T(e_2)=(4,4)+(5,-5)=(9,-1)$. An independent cross-check writes $(2,5)=3.5\,(1,1)-1.5\,(1,-1)$ and applies $T$ to the basis vectors: $3.5(3,1)-1.5(1,3)=(10.5-1.5,\;3.5-4.5)=(9,-1)$.`,
          String.raw`The determinant is $\det A=2(-1)-1\cdot2=-4$. Areas are multiplied by 4 and orientation is reversed, so the map includes a reflection. Since $\det A\neq0$, no information is lost and the map can be undone.`
        ],
        result: String.raw`$A=\begin{pmatrix}2&1\\2&-1\end{pmatrix}$, $T(2,5)=(9,-1)$ and $\det A=-4$. The general lesson: a linear map is fully specified by its action on any basis, and the matrix in the standard basis is $M P^{-1}$ where $P$ holds the input basis and $M$ the outputs. Checking the answer on the given data is a cheap guard against a transposed matrix.`
      },
      {
        tag: "Real world · computer vision and robotics",
        title: "Rotate keypoints about a pivot with one homogeneous matrix",
        problem: String.raw`A vision pipeline must rotate image keypoints by 90 degrees counterclockwise about the pivot $p=(4,2)$, not about the origin. A colleague proposes a $2\times2$ matrix. Explain why that cannot work, build a single matrix that does, and apply it to the keypoint $(6,2)$.`,
        steps: [
          String.raw`Rotation about $p$ is $x\mapsto R(x-p)+p=Rx+(p-Rp)$ with $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$. Here $Rp=(-2,4)$, so the offset is $t=p-Rp=(6,-2)$. The origin is sent to $t\neq0$, but every linear map fixes the origin. So the pivot rotation is affine, not linear, and no $2\times2$ matrix can represent it.`,
          String.raw`Homogeneous coordinates fix this: append a 1 and use $\tilde x=(x,y,1)$. A block matrix $\begin{pmatrix}R&t\\0&1\end{pmatrix}$ then acts on $\tilde x$ as $(Rx+t,\,1)$, so an affine map in 2D becomes a linear map in 3D. $$H=\begin{pmatrix}0&-1&6\\1&0&-2\\0&0&1\end{pmatrix}.$$`,
          String.raw`Apply it to $(6,2,1)$: first entry $0\cdot6-1\cdot2+6=4$, second entry $1\cdot6+0\cdot2-2=4$, third entry $1$. The rotated keypoint is $(4,4)$.`,
          String.raw`Sanity checks. The pivot must be fixed: $H(4,2,1)=(-2+6,\;4-2,\;1)=(4,2,1)$. Geometrically, $(6,2)$ is 2 units to the right of the pivot, and a counterclockwise quarter turn puts it 2 units above the pivot, which is $(4,4)$.`,
          String.raw`The same $H$ equals the product $T(p)\,R\,T(-p)$ of "translate the pivot to the origin, rotate, translate back", read right to left. Because composition is matrix multiplication, a chain of 50 such steps collapses into one $3\times3$ matrix that costs 9 multiply-adds per keypoint, instead of 50 passes over the data.`
        ],
        result: String.raw`The keypoint $(6,2)$ goes to $(4,4)$ and the pivot stays fixed. Translations are not linear on $\mathbb R^2$, but they become linear on $\mathbb R^3$ in homogeneous coordinates. This is how graphics engines, SLAM systems and camera pipelines compose rotations, scalings and translations into a single matrix.`
      }
    ],
    takeaway: "A translation by a nonzero offset is not linear because it moves the origin.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Which of these maps are linear?",
        question: String.raw`Decide which maps $\mathbb R^2\to\mathbb R^2$ are linear: (a) $f(x,y)=(x+y,\,2x-y)$, (b) $g(x,y)=(x+1,\,y)$, (c) $h(x,y)=(xy,\,x)$, (d) $k(x,y)=(|x|,\,y)$. Justify each with a short test or a counterexample, and say whether "sends the origin to the origin" is a sufficient test.`,
        hint: "Linearity means T(u+v)=T(u)+T(v) and T(cu)=cT(u). Test the origin first, then look for one concrete failure of additivity or homogeneity.",
        answer: [
          String.raw`(a) Each output is a linear combination of $x$ and $y$, so $f(v)=\begin{pmatrix}1&1\\2&-1\end{pmatrix}v$. It is linear.`,
          String.raw`(b) $g(0,0)=(1,0)\neq(0,0)$. Every linear map must send $0$ to $0$ because $T(0)=T(0\cdot v)=0\cdot T(v)$. So $g$ is affine but not linear. A second witness: $g(2,0)=(3,0)$ but $2g(1,0)=(4,0)$.`,
          "(c) $h(0,0)=(0,0)$, so the origin test passes, yet $h(2,2)=(4,2)$ while $2h(1,1)=2(1,1)=(2,2)$. The product $xy$ breaks homogeneity.",
          String.raw`(d) $k(-1,0)=(1,0)$ and $k(1,0)=(1,0)$, so $k(-1,0)+k(1,0)=(2,0)$, but $k\big((-1,0)+(1,0)\big)=k(0,0)=(0,0)$. Additivity fails.`,
          "The origin test is necessary but not sufficient: (c) and (d) both pass it and are still nonlinear. A map is linear exactly when each output coordinate is a fixed weighted sum of the inputs, with no constants, products, absolute values or other nonlinear pieces."
        ]
      },
      {
        tag: "Real world · quant risk",
        title: "Read a factor-exposure matrix as a linear map",
        question: String.raw`A risk model gives asset returns $r=Bf$ for two factor shocks $f=(\text{market},\text{value})$ with $B=\begin{pmatrix}1.0&0.5\\0.8&-0.2\\1.2&0.9\end{pmatrix}$ (rows are three assets). What are the asset returns when the market moves $+2\%$ and value moves $-1\%$? Which combination of the three assets has zero exposure to both factors?`,
        hint: "Each column of B is the response to a unit shock of one factor. For the hedge, look for weights n with n^T B = 0.",
        answer: [
          String.raw`Column $j$ of $B$ is the vector of asset returns for a unit shock of factor $j$. By linearity $r=2\cdot(1.0,0.8,1.2)-1\cdot(0.5,-0.2,0.9)=(1.5,\,1.8,\,1.5)$ in percent.`,
          "Zero exposure to both factors means the portfolio weights $n$ satisfy $n^TB=0$: $n_1+0.8n_2+1.2n_3=0$ and $0.5n_1-0.2n_2+0.9n_3=0$.",
          String.raw`Set $n_3=1$. The first equation gives $n_1=-0.8n_2-1.2$. Substituting in the second gives $-0.4n_2-0.6-0.2n_2+0.9=0$, so $n_2=0.5$ and $n_1=-1.6$. The hedge is $n=(-1.6,\,0.5,\,1)$, up to scale.`,
          String.raw`Verify with the shock above: $-1.6(1.5)+0.5(1.8)+1(1.5)=-2.4+0.9+1.5=0$. The three asset returns can never be independent, because $B$ maps a 2-dimensional factor space into $\mathbb R^3$ and its image is only a plane.`,
          "Interpretation: this portfolio is factor-neutral, so it carries no market or value risk. Its remaining risk is idiosyncratic. A real model would add that residual term, so the hedge is exact only for the factor part."
        ]
      },
      {
        tag: "Real world · deep learning",
        title: "Why two linear layers without an activation are one layer",
        question: String.raw`A network maps $\mathbb R^{512}\to\mathbb R^{2048}\to\mathbb R^{512}$ with two dense layers and no activation between them. How many weights does it have, what single matrix is it equivalent to, and how many weights would that matrix need? What changes if each layer has a bias, and what if the hidden width is 64?`,
        hint: "Compose the maps as matrices: W2(W1 x + b1) + b2. Then count entries and compare ranks.",
        answer: [
          String.raw`The weights are $W_1\in\mathbb R^{2048\times512}$ and $W_2\in\mathbb R^{512\times2048}$, so $2\times512\times2048=2{,}097{,}152$ numbers.`,
          String.raw`The composition is $x\mapsto W_2W_1x$, and $W=W_2W_1$ is a $512\times512$ matrix with $262{,}144$ entries, 8 times fewer. The extra width adds no representational power: the network computes exactly the functions a single linear layer can.`,
          "With biases, $W_2(W_1x+b_1)+b_2=Wx+(W_2b_1+b_2)$. The result is affine and the two biases merge into one vector. Still no new capacity.",
          String.raw`If the hidden width is 64, then $\operatorname{rank}(W_2W_1)\le\min(\operatorname{rank}W_2,\operatorname{rank}W_1)\le64$. The product is a rank-64 matrix, which is exactly the factorization idea behind low-rank adapters such as LoRA: $2\times512\times64=65{,}536$ weights describe a restricted family of $512\times512$ maps.`,
          "Nonlinear activations such as ReLU or GELU are what make depth meaningful. Without them, any number of stacked layers collapses into one matrix."
        ]
      },
      {
        tag: "Interview · linear algebra",
        title: "When does a linear map with prescribed values exist?",
        question: String.raw`Is there a linear map $T:\mathbb R^3\to\mathbb R^2$ with $T(1,0,1)=(1,2)$, $T(0,1,1)=(0,1)$ and $T(1,1,2)=(2,5)$? If the last value is changed to $(1,3)$, is the map then unique? Describe all such maps.`,
        hint: "Check whether the third input vector is a combination of the first two. Linearity then forces its image.",
        answer: [
          "Notice $(1,1,2)=(1,0,1)+(0,1,1)$. Linearity forces $T(1,1,2)=T(1,0,1)+T(0,1,1)=(1,2)+(0,1)=(1,3)$.",
          String.raw`The requested value $(2,5)\neq(1,3)$, so no linear map exists. The data are inconsistent, a bit like contradictory training labels for an input that is a linear combination of two others in a linear model.`,
          "With the value changed to $(1,3)$ the three conditions are consistent but redundant: the three input vectors span only a plane, so they pin down $T$ on that plane and leave one direction free.",
          String.raw`Pick the free value $u=T(0,0,1)\in\mathbb R^2$. Then $T(1,0,0)=T(1,0,1)-u=(1-u_1,\,2-u_2)$ and $T(0,1,0)=(0,1)-u=(-u_1,\,1-u_2)$. The matrix has columns $(1-u_1,2-u_2)$, $(-u_1,1-u_2)$, $(u_1,u_2)$, a two-parameter family.`,
          String.raw`Check one member, $u=(0,0)$: columns $(1,2),(0,1),(0,0)$. Then $T(1,1,2)=(1,2)+(0,1)+2(0,0)=(1,3)$ as required. The trap is to treat three prescribed values as always enough to fix a map on $\mathbb R^3$: they do so only when the three inputs are independent.`
        ]
      }
    ]
  },
  "c:matrix-multiplication-and-composition": {
    intro: "A matrix product combines two linear maps. With column vectors, AB applies B first, then A. Each product entry is a dot product between a row of A and a column of B; the matching inner dimensions give both dot product vectors the same length.",
    formula: String.raw`A_{m\times k}B_{k\times n}=C_{m\times n},\qquad C_{ij}=\sum_{\ell=1}^k A_{i\ell}B_{\ell j},\qquad (AB)x=A(Bx)`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Choose the multiplication order for a matrix chain",
        problem: String.raw`You must compute $y=ABC$ where $A$ is $10\times1000$, $B$ is $1000\times1000$ and $C$ is $1000\times1$. The interviewer asks: "Does the parenthesization change the answer? Does it change the cost? Count the scalar multiplications for $(AB)C$ and $A(BC)$ and say what rule you would follow in code."`,
        steps: [
          String.raw`A product of an $m\times k$ matrix and a $k\times n$ matrix has $mn$ entries, each a dot product of length $k$. So it costs $mkn$ scalar multiplications (and about as many additions).`,
          String.raw`Order $(AB)C$. First $AB$ is $(10\times1000)(1000\times1000)$, costing $10\cdot1000\cdot1000=10{,}000{,}000$. The result is $10\times1000$. Then $(AB)C$ is $(10\times1000)(1000\times1)$, costing $10{,}000$. Total $10{,}010{,}000$.`,
          String.raw`Order $A(BC)$. First $BC$ is $(1000\times1000)(1000\times1)$, costing $1{,}000{,}000$, with a $1000\times1$ result. Then $A(BC)$ is $(10\times1000)(1000\times1)$, costing $10{,}000$. Total $1{,}010{,}000$.`,
          String.raw`The ratio is $10{,}010{,}000/1{,}010{,}000\approx9.9$. The answers agree, since $((AB)C)_{il}=\sum_j\sum_k A_{ik}B_{kj}C_{jl}=(A(BC))_{il}$: both are the same finite double sum with the terms grouped differently. Associativity is exact in real arithmetic. In floating point the results can differ in the last bits.`,
          "Rule: when a product ends in a vector, evaluate from the vector outward, so every intermediate is a vector and only matrix-vector products occur. For general chains the cheapest bracketing is found by dynamic programming over splits, which is what opt_einsum and similar path optimizers do for tensor networks."
        ],
        result: String.raw`The answer is identical but $A(BC)$ needs about $1.01\times10^6$ multiplications against $1.00\times10^7$, roughly 10 times fewer. Always associate toward the vector. Matrix multiplication is associative but not commutative, so the bracketing is free to choose and the order of the factors is not.`
      },
      {
        tag: "Real world · credit risk",
        title: "Multi-year default probabilities by squaring a transition matrix",
        problem: String.raw`A stylized credit model has three states: investment grade (IG), high yield (HY) and default (D, absorbing). One-year transitions (rows are "from") are IG: $0.90,\,0.08,\,0.02$; HY: $0.10,\,0.80,\,0.10$; D: $0,\,0,\,1$. What is the 2-year and 5-year probability that an IG bond has defaulted, and why does it exceed 2 or 5 times the one-year figure?`,
        steps: [
          String.raw`Write the one-year matrix $P=\begin{pmatrix}0.90&0.08&0.02\\0.10&0.80&0.10\\0&0&1\end{pmatrix}$. If the process is time-homogeneous, the two-year transition from $i$ to $k$ sums over the intermediate state $j$: $P^{(2)}_{ik}=\sum_jP_{ij}P_{jk}$. That is exactly the matrix product $P^2$ (the Chapman-Kolmogorov equation).`,
          String.raw`IG to D: $0.90\cdot0.02+0.08\cdot0.10+0.02\cdot1=0.018+0.008+0.020=0.046$. The three terms are "default now, stay IG then default", "move to HY then default" and "already defaulted".`,
          String.raw`The full rows of $P^2$ are IG: $(0.818,\,0.136,\,0.046)$; HY: $(0.170,\,0.648,\,0.182)$; D: $(0,0,1)$. Sanity check: every row of a transition matrix must sum to 1, and $0.818+0.136+0.046=1$.`,
          String.raw`Repeating the multiplication to $P^5$ gives the IG row $(0.643,\,0.215,\,0.142)$ and the HY row $(0.269,\,0.374,\,0.357)$. So the 5-year default probability is about $14.2\%$ for IG and $35.7\%$ for HY.`,
          String.raw`The naive estimate $5\times2\%=10\%$ is too low because bonds can drift down to HY, where the default rate is five times higher, before defaulting. Matrix powers capture this path dependence automatically. Note the model assumption: constant transition probabilities and no memory, which real rating dynamics violate in recessions.`
        ],
        result: String.raw`The 2-year IG default probability is $4.6\%$ and the 5-year figure is about $14.2\%$, against $10\%$ from naive scaling. Multiplying transition matrices composes one-step dynamics into multi-step dynamics. In practice this is how rating-migration tables are turned into term structures of default probability.`
      }
    ],
    takeaway: "Even when both orders are defined, BA can have a different shape or a different effect from AB.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Why the binomial expansion fails for matrices",
        question: String.raw`Take $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ and $B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$. Compute $(A+B)^2$ and $A^2+2AB+B^2$. Explain the difference exactly, and say under what condition the identity $(A+B)^2=A^2+2AB+B^2$ holds.`,
        hint: "Expand (A+B)(A+B) distributively and keep the order of each product. Then compare AB with BA.",
        answer: [
          "Distributing without commuting gives $(A+B)^2=A^2+AB+BA+B^2$. The usual formula needs $AB=BA$ so that $AB+BA=2AB$.",
          String.raw`Compute $AB=\begin{pmatrix}3&2\\1&1\end{pmatrix}$ and $BA=\begin{pmatrix}1&2\\1&3\end{pmatrix}$. These differ, so $A$ and $B$ do not commute.`,
          String.raw`$A+B=\begin{pmatrix}2&2\\1&2\end{pmatrix}$ and $(A+B)^2=\begin{pmatrix}6&8\\4&6\end{pmatrix}$. With $A^2=\begin{pmatrix}1&4\\0&1\end{pmatrix}$, $B^2=\begin{pmatrix}1&0\\2&1\end{pmatrix}$ and $2AB=\begin{pmatrix}6&4\\2&2\end{pmatrix}$, the sum $A^2+2AB+B^2=\begin{pmatrix}8&8\\4&4\end{pmatrix}$.`,
          String.raw`The gap is $(A+B)^2-(A^2+2AB+B^2)=BA-AB=\begin{pmatrix}-2&0\\0&2\end{pmatrix}$, as predicted. So the identity holds if and only if $AB=BA$.`,
          String.raw`Same trap elsewhere: $(AB)^2\ne A^2B^2$ in general, and $e^{A+B}\neq e^Ae^B$ unless $A$ and $B$ commute. The correction terms are commutators, which appear in Lie-Trotter splitting for simulation and in the Baker-Campbell-Hausdorff formula.`
        ]
      },
      {
        tag: "Real world · fraud detection and graphs",
        title: "Count two-step connections and triangles with powers of an adjacency matrix",
        question: String.raw`A payments graph has 4 accounts and undirected links 1-2, 1-3, 2-3 and 3-4. Let $A$ be its adjacency matrix. What do the entries of $A^2$ mean, how many two-step routes connect accounts 1 and 4, and how can $\operatorname{tr}(A^3)$ be used to count triangles (a common feature for detecting collusion rings)?`,
        hint: "A_ij is 1 when a link exists. Then (A^2)_ij = sum_k A_ik A_kj counts something.",
        answer: [
          String.raw`$A=\begin{pmatrix}0&1&1&0\\1&0&1&0\\1&1&0&1\\0&0&1&0\end{pmatrix}$. In $(A^2)_{ij}=\sum_kA_{ik}A_{kj}$, each term is 1 exactly when $k$ is linked to both $i$ and $j$. So the entry counts the walks of length 2 from $i$ to $j$.`,
          "Computing $A^2$: its rows are $(2,1,1,1)$, $(1,2,1,1)$, $(1,1,3,0)$, $(1,1,0,1)$. The diagonal holds the degrees $2,2,3,1$, because each walk out and back along one edge counts once.",
          String.raw`The entry $(A^2)_{14}=1$: the only two-step route is $1\to3\to4$. The entry $(A^2)_{34}=0$ since 4's only neighbor is 3 itself.`,
          String.raw`Similarly $(A^3)_{ii}$ counts closed walks of length 3 starting at $i$, which are triangles through $i$. Each triangle appears from its 3 vertices and in 2 directions, so the triangle count is $\operatorname{tr}(A^3)/6$. Here $\operatorname{tr}(A^3)=6$, giving exactly one triangle, $\{1,2,3\}$.`,
          "Caveat for scale: real graphs have millions of nodes and A^3 is far too dense to form. Production systems count triangles with sparse intersections of neighbor lists, or estimate traces with randomized methods. The matrix identity remains the correct specification."
        ]
      },
      {
        tag: "Real world · recommender systems",
        title: "Cost and memory of scoring a batch of users against all items",
        question: String.raw`A two-tower recommender has user embeddings $U_b$ of shape $256\times64$ for a batch and item embeddings $V$ of shape $1{,}000{,}000\times64$. Scores are $S=U_bV^T$. Give the shape of $S$, the number of multiply-adds, and the float32 memory for $S$. How would you serve this in practice?`,
        hint: "Use the m k n rule for the product cost and count 4 bytes per float32 entry.",
        answer: [
          String.raw`$S=U_bV^T$ is $(256\times64)(64\times1{,}000{,}000)=256\times1{,}000{,}000$. Entry $(u,i)$ is the dot product between user $u$ and item $i$.`,
          String.raw`The cost is $mkn=256\cdot64\cdot10^6=1.64\times10^{10}$ multiply-adds. That is trivial for a GPU but heavy for a CPU.`,
          String.raw`Memory: $256\times10^6$ entries $\times4$ bytes $\approx1.02$ GB just for the scores. For one request, forming it in full is wasteful because you only need the top 100 or so items.`,
          "Practical fix: process the item matrix in chunks, for example 100,000 items at a time, keep a running top-k per user, and discard each score block. The memory then stays small. At larger scale an approximate nearest-neighbor index replaces the exact product.",
          "A trap is quoting only the FLOPs and forgetting memory traffic. Large matrix products are often limited by moving V from memory, not by the arithmetic."
        ]
      },
      {
        tag: "Interview · linear algebra",
        title: "Can a left inverse of a rectangular matrix also be a right inverse?",
        question: String.raw`Let $A$ be $3\times2$ and $B$ be $2\times3$. Can $AB=I_3$? Can $BA=I_2$? Contrast with square matrices, where $AB=I$ implies $BA=I$. Give an explicit example for the case that is possible.`,
        hint: "Use rank(AB) <= min(rank A, rank B) and compare with the rank of an identity matrix.",
        answer: [
          String.raw`$AB$ is $3\times3$. Its rank is at most $\min(\operatorname{rank}A,\operatorname{rank}B)\le2$, because each of $A$ and $B$ has a dimension 2 side. But $I_3$ has rank 3. So $AB=I_3$ is impossible.`,
          String.raw`$BA$ is $2\times2$ and can have rank 2, so $BA=I_2$ is possible. Example: $A=\begin{pmatrix}1&0\\0&1\\0&0\end{pmatrix}$, $B=\begin{pmatrix}1&0&0\\0&1&0\end{pmatrix}$. Then $BA=I_2$, but $AB=\operatorname{diag}(1,1,0)$.`,
          String.raw`So $B$ is a left inverse of $A$ but not a right inverse. $A$ embeds $\mathbb R^2$ in $\mathbb R^3$ without losing information, while $B$ discards the third coordinate and so cannot be undone.`,
          String.raw`For square matrices of size $n$, $AB=I$ forces $\operatorname{rank}A=\operatorname{rank}B=n$, so both are invertible, and $B=A^{-1}$ makes $BA=I$ as well. This step uses finite dimension.`,
          String.raw`ML link: an encoder-decoder pair with a bottleneck can satisfy $\text{decode}\circ\text{encode}=I$ on the data subspace, but never $\text{encode}\circ\text{decode}=I$ on the full space. That is the left-inverse situation.`
        ]
      }
    ]
  },
  "c:transpose-and-symmetric-matrices": {
    intro: "Transposing swaps rows and columns: entry (i,j) becomes entry (j,i). A real matrix is symmetric if it is square and unchanged by transposing. When transposing a product, swap the order of the factors as well.",
    formula: String.raw`(A^T)_{ij}=A_{ji},\qquad (AB)^T=B^TA^T,\qquad A\text{ symmetric}\iff A^T=A`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Prove the transpose-of-a-product rule and show that X^T X is symmetric and positive semidefinite",
        problem: String.raw`An interviewer asks you to prove $(AB)^T=B^TA^T$ from the definition, then use it to show that for any real design matrix $X$ the matrix $X^TX$ is symmetric and positive semidefinite. Illustrate with $X=\begin{pmatrix}1&2\\3&4\\5&6\end{pmatrix}$ and say why one eigenvalue is so small.`,
        steps: [
          String.raw`Index proof: $\big((AB)^T\big)_{ij}=(AB)_{ji}=\sum_kA_{jk}B_{ki}=\sum_k(B^T)_{ik}(A^T)_{kj}=(B^TA^T)_{ij}$. A shape check agrees: if $A$ is $m\times k$ and $B$ is $k\times n$, then $(AB)^T$ is $n\times m$, $B^T$ is $n\times k$ and $A^T$ is $k\times m$. The order $A^TB^T$ is usually not even defined.`,
          String.raw`Symmetry: $(X^TX)^T=X^T(X^T)^T=X^TX$. Positive semidefiniteness: for any vector $v$, $v^TX^TXv=(Xv)^T(Xv)=\|Xv\|^2\ge0$.`,
          String.raw`For the example, the columns are $(1,3,5)$ and $(2,4,6)$, and $X^TX$ is their Gram matrix: $1+9+25=35$, $2+12+30=44$ and $4+16+36=56$. So $X^TX=\begin{pmatrix}35&44\\44&56\end{pmatrix}$.`,
          String.raw`Its determinant is $35\cdot56-44^2=1960-1936=24>0$ and its trace is 91, so both eigenvalues are positive. They are approximately $90.74$ and $0.2645$ (their product is $24$ and their sum is $91$).`,
          String.raw`The small eigenvalue says the two columns are nearly parallel: their cosine is $44/\sqrt{35\cdot56}\approx0.994$. Directions in coefficient space where $\|Xv\|$ is tiny are poorly determined by the data, so regression coefficients are unstable. This is the origin of multicollinearity problems and the motivation for ridge regularization.`
        ],
        result: String.raw`$(AB)^T=B^TA^T$, and $X^TX$ is always symmetric and positive semidefinite, with $v^TX^TXv=\|Xv\|^2$. In the example the eigenvalue ratio is about $90.74/0.2645\approx343$, which is already a warning sign. Anyone fitting least squares should inspect that ratio, not just the fit quality.`
      },
      {
        tag: "Real world · portfolio risk",
        title: "Build a sample covariance matrix as X^T X and price a portfolio's risk",
        problem: "Two assets have daily returns (in percent) over 5 days: asset A is $1,-1,2,0,-2$ and asset B is $2,-2,1,1,-2$. Both have mean 0. Compute the sample covariance matrix, the correlation, and the daily volatility of a portfolio holding 60% in A and 40% in B. Why is the covariance matrix necessarily symmetric?",
        steps: [
          String.raw`Stack the returns into $X\in\mathbb R^{5\times2}$, one column per asset. With zero means, the sample covariance is $\Sigma=\dfrac{1}{n-1}X^TX$ with $n=5$, so the divisor is 4.`,
          String.raw`The entries are sums of products: $\sum A^2=1+1+4+0+4=10$, $\sum B^2=4+4+1+1+4=14$ and $\sum AB=2+2+2+0+4=10$. Therefore $\Sigma=\begin{pmatrix}2.5&2.5\\2.5&3.5\end{pmatrix}$ in $\%^2$.`,
          String.raw`The off-diagonal entries are equal because $\sum_tA_tB_t=\sum_tB_tA_t$. In matrix terms $\Sigma^T=\frac{1}{n-1}X^T(X^T)^T=\Sigma$, the same fact as $(AB)^T=B^TA^T$.`,
          String.raw`The correlation is $2.5/\sqrt{2.5\cdot3.5}=2.5/2.958\approx0.845$.`,
          String.raw`For weights $w=(0.6,0.4)$, the variance is $$w^T\Sigma w=0.36(2.5)+0.16(3.5)+2(0.6)(0.4)(2.5)=0.90+0.56+1.20=2.66\ (\%^2),$$ so the volatility is $\sqrt{2.66}\approx1.63\%$ per day. Without the correlation term the variance would be just $1.46$, so ignoring the covariance understates the variance by about 45 percent (and the volatility by about 26 percent).`,
          String.raw`Caution: here $n=5$ observations with 2 assets is fine, but with $500$ assets and 5 observations $\Sigma$ would have rank at most 4 and be singular. Symmetry also halves storage: $500\cdot501/2=125{,}250$ distinct entries instead of $250{,}000$.`
        ],
        result: String.raw`$\Sigma=\begin{pmatrix}2.5&2.5\\2.5&3.5\end{pmatrix}$, correlation $\approx0.845$ and portfolio volatility $\approx1.63\%$ per day. Symmetry of $\Sigma$ is automatic, and the quadratic form $w^T\Sigma w$ turns the matrix into a single risk number. Without enough observations relative to assets, though, the estimate is rank deficient.`
      }
    ],
    takeaway: "Symmetric factors do not guarantee a symmetric product. For symmetric A and B, AB is symmetric exactly when AB equals BA.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "When is a product of two symmetric matrices symmetric?",
        question: String.raw`Let $S=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ and $T=\begin{pmatrix}1&0\\0&3\end{pmatrix}$. Both are symmetric. Is $ST$ symmetric? State and prove the general rule, then explain how to build a symmetric matrix from the two when they do not commute.`,
        hint: "Take the transpose of ST and use the reversal rule.",
        answer: [
          "$(ST)^T=T^TS^T=TS$ because both factors are symmetric. So $ST$ is symmetric if and only if $ST=TS$.",
          String.raw`Compute: $ST=\begin{pmatrix}2&3\\1&6\end{pmatrix}$ and $TS=\begin{pmatrix}2&1\\3&6\end{pmatrix}$. They differ, and indeed $ST$ is the transpose of $TS$, not symmetric itself. Symmetric inputs do not guarantee a symmetric output.`,
          String.raw`If you need a symmetric object, symmetrize: $\tfrac12(ST+TS)$ is symmetric. Another option is the congruence $S^{1/2}TS^{1/2}$ when $S$ is positive definite. It is symmetric, and it has the same eigenvalues as $ST$.`,
          "That similarity is why $ST$ has real eigenvalues when $S$ is positive definite and $T$ is symmetric, even though $ST$ itself is not symmetric. This shows up in generalized eigenproblems such as Fisher's discriminant and in preconditioned optimization."
        ]
      },
      {
        tag: "Real world · embeddings and retrieval",
        title: "Cosine similarities of all pairs from one Gram matrix",
        question: "Three embeddings are $e_1=(1,2,2)$, $e_2=(0,3,4)$ and $e_3=(2,0,0)$. Form the Gram matrix $G=EE^T$ (rows of $E$ are the embeddings), read off the norms, and compute all pairwise cosine similarities. Why is $G$ symmetric and positive semidefinite, and what goes wrong at scale?",
        hint: "G_ij is the dot product of embedding i and embedding j. Divide by the norms from the diagonal.",
        answer: [
          String.raw`$G_{ij}=e_i\cdot e_j$, so $G=\begin{pmatrix}9&14&2\\14&25&0\\2&0&4\end{pmatrix}$. For instance $e_1\cdot e_2=0+6+8=14$.`,
          String.raw`The diagonal entries are squared norms, so the norms are $3$, $5$ and $2$. Cosine similarity is $G_{ij}/\sqrt{G_{ii}G_{jj}}$: $\cos(e_1,e_2)=14/15\approx0.933$, $\cos(e_1,e_3)=2/6\approx0.333$ and $\cos(e_2,e_3)=0$.`,
          String.raw`$G$ is symmetric because $e_i\cdot e_j=e_j\cdot e_i$, equivalently $(EE^T)^T=EE^T$. It is positive semidefinite since $v^TGv=\|E^Tv\|^2\ge0$. Its rank equals $\operatorname{rank}E$, here 3.`,
          "At scale, N embeddings give an N by N matrix: with N equal to 100,000 that is 10 billion entries, about 40 GB in float32. In practice you normalize rows once, compute blocks of E times E transpose, and keep only the top neighbors of each row.",
          "A common bug is to take cosine of a Gram matrix computed from unnormalized embeddings by hand-dividing by the wrong norm. Always use the diagonal of the same Gram matrix, as above, so rows and columns are normalized consistently."
        ]
      },
      {
        tag: "Interview · data science",
        title: "What breaks when a feature is duplicated, and why ridge fixes it",
        question: String.raw`A regression has two columns $x_1=(1,2,3)$ and $x_2=(2,4,6)$ (the second is the first expressed in different units, scaled by 2). Compute $X^TX$ and its determinant, find the direction in coefficient space that the fit cannot determine, and show that $X^TX+\lambda I$ with $\lambda=1$ is invertible. Prove why this works for every $\lambda>0$.`,
        hint: "Look for a vector v with Xv = 0, then compute v^T(X^TX+lambda I)v.",
        answer: [
          String.raw`The columns have dot products $1+4+9=14$, $2+8+18=28$ and $4+16+36=56$, so $X^TX=\begin{pmatrix}14&28\\28&56\end{pmatrix}$ with determinant $14\cdot56-28^2=784-784=0$. It is singular.`,
          String.raw`Since $x_2=2x_1$, the vector $v=(2,-1)$ gives $Xv=2x_1-x_2=0$. Adding any multiple of $v$ to a solution $\hat\beta$ leaves every prediction unchanged, so ordinary least squares has infinitely many solutions along that line.`,
          String.raw`With $\lambda=1$, $X^TX+I=\begin{pmatrix}15&28\\28&57\end{pmatrix}$ with determinant $855-784=71>0$, so it is invertible.`,
          String.raw`General proof: for any $v\ne0$, $v^T(X^TX+\lambda I)v=\|Xv\|^2+\lambda\|v\|^2\ge\lambda\|v\|^2>0$. A symmetric matrix with $v^TMv>0$ for all $v\neq0$ is positive definite, hence invertible. Every eigenvalue is at least $\lambda$.`,
          "Trap: in real data the duplication is approximate, so X^T X is not exactly singular but has a tiny eigenvalue, and a plain solve returns huge, noisy coefficients with opposite signs. Ridge shrinks that direction, trading a little bias for a large drop in variance."
        ]
      }
    ]
  },
  "c:systems-of-equations-and-gaussian-elimination": {
    intro: "Gaussian elimination solves simultaneous linear equations by replacing a row with itself plus a multiple of another row, swapping rows if needed. A pivot is a leading nonzero entry used to clear entries below it. Once the system is triangular, work upward from the last equation.",
    formula: String.raw`[A\mid b]\longrightarrow[U\mid c],\qquad x_i=\frac{c_i-\sum_{j>i} U_{ij}x_j}{U_{ii}}\quad(U_{ii}\ne0)`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Replicate a put with a bond, a stock and a call (put-call parity from elimination)",
        problem: "At expiry there are three possible states with stock prices 80, 100 and 130. Available instruments: a zero-coupon bond paying 1 in every state, the stock, and a call struck at 100 (payoffs $0,0,30$). The interviewer asks you to find the holdings $(b,s,c)$ that replicate a put struck at 100 (payoffs $20,0,0$), using Gaussian elimination, and to say what the answer means.",
        steps: [
          String.raw`One equation per state, with payoff of the portfolio equal to the payoff of the put: $b+80s=20$, $b+100s=0$ and $b+130s+30c=0$. In matrix form the augmented system is $\left[\begin{array}{ccc|c}1&80&0&20\\1&100&0&0\\1&130&30&0\end{array}\right]$.`,
          String.raw`Clear the first column below the pivot: $R_2\leftarrow R_2-R_1$ gives $(0,\,20,\,0\mid-20)$ and $R_3\leftarrow R_3-R_1$ gives $(0,\,50,\,30\mid-20)$.`,
          String.raw`Clear the second column: $R_3\leftarrow R_3-2.5\,R_2$ gives $(0,\,0,\,30\mid-20+50)=(0,0,30\mid30)$. The system is now upper triangular with pivots $1,20,30$, all nonzero, so the solution is unique.`,
          "Back-substitute: $c=30/30=1$, then $s=-20/20=-1$, then $b=20-80s=20+80=100$.",
          "Check each state: at 80 the portfolio pays $100-80+0=20$; at 100 it pays $100-100+0=0$; at 130 it pays $100-130+30=0$. All three match the put.",
          String.raw`The result reads $\text{Put}=100\cdot\text{Bond}-\text{Stock}+\text{Call}$, which is put-call parity $P=K\,B-S+C$ with strike $K=100$ and a bond paying 1. With a bond price of 0.95, stock 98 and call 6.20, no-arbitrage requires $P=95-98+6.20=3.20$. Any other put quote can be traded against the replicating portfolio for risk-free profit.`
        ],
        result: "Holdings: long 100 bonds, short 1 share, long 1 call. Pivots $1,20,30$ are all nonzero, so the payoff matrix is invertible: with three independent instruments and three states the market is complete, so every payoff in those states can be replicated and priced by no-arbitrage. A singular payoff matrix would mean some payoffs are unhedgeable."
      },
      {
        tag: "Real world · fixed income",
        title: "Fit a quadratic yield curve through three quoted points",
        problem: "A rates desk has Treasury yields of 3.0% at 1 year, 3.4% at 2 years and 4.0% at 5 years. Fit $y(T)=a+bT+cT^2$ through the three points by elimination, estimate the 3-year yield, and decide whether the curve is safe to use at 10 years.",
        steps: [
          "Each quote gives one equation: $a+b+c=3.0$, $a+2b+4c=3.4$ and $a+5b+25c=4.0$. The coefficient matrix is a Vandermonde matrix, invertible whenever the maturities are distinct.",
          "Eliminate $a$: $R_2-R_1$ gives $b+3c=0.4$ and $R_3-R_1$ gives $4b+24c=1.0$.",
          "Eliminate $b$: $(4b+24c)-4(b+3c)=12c=1.0-1.6=-0.6$, so $c=-0.05$.",
          String.raw`Back-substitute: $b=0.4-3c=0.4+0.15=0.55$, then $a=3.0-b-c=3.0-0.55+0.05=2.50$. Check the 5-year point: $2.5+0.55\cdot5-0.05\cdot25=2.5+2.75-1.25=4.0$. Correct.`,
          String.raw`Interpolation: $y(3)=2.5+1.65-0.45=3.70\%$, a plausible value between 3.4% and 4.0%. A quick plausibility test for any fitted curve is that it should sit between its neighbors and be smooth, and this one passes both tests. Also note the fit is exact at the three knots by construction, so only interpolated points carry information.`,
          String.raw`Extrapolation: the parabola peaks at $T=-b/(2c)=5.5$ with $y\approx4.01\%$ and then falls: $y(10)=2.5+5.5-5.0=3.0\%$. A long-dated yield below the 1-year yield is an artifact of the model, not a market view.`
        ],
        result: String.raw`$y(T)=2.5+0.55T-0.05T^2$, giving $y(3)=3.70\%$. Interpolation inside the quoted range is reasonable, but the 10-year value of $3.0\%$ is unusable because a quadratic must turn downward. Production curves use monotone splines or parametric families such as Nelson-Siegel. Solving a Vandermonde system also becomes ill conditioned as the degree rises, which is another reason not to fit high-degree polynomials.`
      }
    ],
    takeaway: "Apply every row operation to the right-hand side too. A row of zeros with a nonzero right-hand side means no solution; a zero pivot alone may just call for a swap.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Classify the solutions of a parametric system",
        question: "Consider $x+y+z=3$, $x+2y+3z=6$ and $2x+3y+kz=m$. For which $(k,m)$ is there exactly one solution, no solution, or infinitely many? Describe the solution set in the last case and explain the answer geometrically.",
        hint: "Eliminate x from rows 2 and 3, then eliminate y. The last equation will have the form (something in k) times z equals (something in m).",
        answer: [
          "$R_2-R_1$: $y+2z=3$. $R_3-2R_1$: $y+(k-2)z=m-6$.",
          String.raw`Subtracting these two: $(k-2-2)z=m-6-3$, that is $(k-4)\,z=m-9$.`,
          String.raw`If $k\neq4$ the pivot is nonzero and the solution is unique for every $m$: $z=(m-9)/(k-4)$, then $y=3-2z$, then $x=3-y-z$.`,
          String.raw`If $k=4$ and $m\neq9$ the last row reads $0=m-9\neq0$, so there is no solution. If $k=4$ and $m=9$ the last equation is $0=0$ and $z$ is free: $z=t$, $y=3-2t$, $x=t$, so the solution set is the line $(t,\,3-2t,\,t)$. Check with $t=1$: $(1,1,1)$ gives $3,\,6,\,9$ as required.`,
          "Geometry: three planes. For $k=4$ the third row equals row 1 plus row 2 in the coefficients. The planes are then parallel to one common direction (a \"prism\"). If the right-hand side obeys the same relation ($m=3+6=9$) they share a line, otherwise they share no point."
        ]
      },
      {
        tag: "Real world · scientific computing",
        title: "A tiny pivot destroys the answer",
        question: String.raw`Solve $\begin{pmatrix}\varepsilon&1\\1&1\end{pmatrix}x=\begin{pmatrix}1\\2\end{pmatrix}$ with $\varepsilon=10^{-20}$ in double precision by elimination (a) without row exchange and (b) with partial pivoting. The exact solution is very close to $(1,1)$. What does each method return and why?`,
        hint: "In (a) the multiplier is 1/epsilon = 10^20. Think about what 1 - 10^20 and 2 - 10^20 round to.",
        answer: [
          String.raw`Without pivoting the multiplier is $\ell=1/\varepsilon=10^{20}$. The second row becomes $(0,\;1-10^{20})$ and the right side $2-10^{20}$.`,
          String.raw`In double precision (about 16 digits) both $1-10^{20}$ and $2-10^{20}$ round to $-10^{20}$, so the computed $x_2=1$. Back-substitution then gives $x_1=(1-1\cdot x_2)/\varepsilon=0/\varepsilon=0$. The method returns $(0,1)$ against the true $x_1\approx1$: a 100% error in one component, from an exactly solvable, well-conditioned system.`,
          String.raw`With partial pivoting we swap rows to use the larger entry 1 as the pivot: the system becomes $x_1+x_2=2$ and $\varepsilon x_1+x_2=1$. The multiplier is $\varepsilon$, the second row becomes $(0,\;1-\varepsilon)\to(0,1)$ with right side $1-2\varepsilon\to1$. So $x_2=1$ and $x_1=2-1=1$. The returned answer is $(1,1)$, correct to machine precision.`,
          "The problem is not ill conditioned. The instability comes from the algorithm: a small pivot produces a huge multiplier that swamps the other entries. Partial pivoting keeps every multiplier at most 1 in magnitude, which is why every serious library (LAPACK, NumPy, SciPy) pivots by default."
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Cost of solving many right-hand sides, and why you should not form an inverse",
        question: String.raw`You must solve $AX=B$ for a dense $1000\times1000$ matrix $A$ and $k=100$ right-hand sides. Using flop counts (a multiply and an add count as two flops), compare factoring $A$ once and doing triangular solves against computing $A^{-1}$ and multiplying. Give numbers and mention accuracy.`,
        hint: "Elimination on an n by n matrix costs about (2/3) n^3 flops, one pair of triangular solves costs about 2 n^2, and an explicit inverse costs about 2 n^3.",
        answer: [
          String.raw`Factor once: $\tfrac23n^3=\tfrac23\cdot10^9\approx6.7\times10^8$ flops.`,
          String.raw`Each right-hand side needs forward and back substitution, about $2n^2=2\times10^6$ flops, so 100 of them add $2\times10^8$. Total $\approx8.7\times10^8$ flops.`,
          String.raw`Explicit inverse: about $2n^3=2\times10^9$ flops (LU plus $n$ solves against the identity), then multiplying $A^{-1}B$ costs $2n^2k=2\times10^8$. Total $\approx2.2\times10^9$, about 2.5 times more than the factor-and-solve route.`,
          "The inverse is also usually less accurate: the computed residual of A times (inverse of A times b) is typically larger than from a direct solve, and errors are amplified by the condition number either way. The inverse is also dense even when A is sparse, so for sparse systems the memory cost explodes.",
          "The rule: solve, do not invert. Factor with pivoting once (LU or Cholesky for symmetric positive definite systems) and reuse it. The one legitimate reason for an explicit inverse is when the inverse entries themselves are the quantity of interest, such as a covariance matrix of coefficients."
        ]
      }
    ]
  },
  "c:rank-column-space-and-null-space": {
    intro: "The column space is the set of possible outputs Ax. Its dimension is the rank. The null space is the set of inputs sent to zero. Free input coordinates in the equation Ax=0 determine the null space, so each independent output direction leaves one fewer free input direction.",
    formula: String.raw`\operatorname{Col}(A)=\{Ax:x\in\mathbb R^n\},\qquad\ker A=\{x:Ax=0\},\qquad \operatorname{rank}A+\dim\ker A=n`,
    examples: [
      {
        tag: "Interview · data science",
        title: "Find rank, a column-space basis, a null-space basis and the solvability condition",
        problem: String.raw`Let $A=\begin{pmatrix}1&2&1&3\\2&4&0&2\\3&6&1&5\end{pmatrix}$. An interviewer asks for its rank, a basis for the column space, a basis for the null space, and then whether $Ax=b$ is solvable for $b=(1,2,3)$ and for $b=(1,2,4)$.`,
        steps: [
          String.raw`Eliminate: $R_2-2R_1=(0,0,-2,-4)$ and $R_3-3R_1=(0,0,-2,-4)$, then $R_3-R_2$ gives a zero row. The echelon form is $\begin{pmatrix}1&2&1&3\\0&0&-2&-4\\0&0&0&0\end{pmatrix}$. Pivots sit in columns 1 and 3, so $\operatorname{rank}A=2$.`,
          String.raw`The column space basis uses the pivot columns of the original matrix: $(1,2,3)$ and $(1,0,1)$. Row operations change the columns, so the reduced columns are not a basis of $\operatorname{Col}(A)$. The other columns are combinations: column 2 is $2\times$ column 1 and column 4 is column 1 plus 2 times column 3, since $(1,2,3)+2(1,0,1)=(3,2,5)$.`,
          "Null space: the free variables are $x_2$ and $x_4$ (nullity $4-2=2$, consistent with rank-nullity). The second row gives $x_3=-2x_4$ and the first gives $x_1=-2x_2-x_3-3x_4=-2x_2-x_4$. So $x=s(-2,1,0,0)+t(-1,0,-2,1)$.",
          String.raw`Verify the second basis vector: $A(-1,0,-2,1)=(-1-2+3,\;-2+0+2,\;-3-2+5)=(0,0,0)$. Correct.`,
          "Solvability: row 3 equals row 1 plus row 2 in $A$, so any reachable $b$ must satisfy $b_3=b_1+b_2$. For $b=(1,2,3)$ this holds ($3=1+2$) and indeed $b$ is column 1, so $x=(1,0,0,0)$ plus any null vector solves it. For $b=(1,2,4)$ it fails, so $Ax=b$ has no solution."
        ],
        result: String.raw`Rank 2, $\operatorname{Col}(A)=\operatorname{span}\{(1,2,3),(1,0,1)\}$, $\ker A=\operatorname{span}\{(-2,1,0,0),(-1,0,-2,1)\}$. $Ax=b$ is solvable exactly when $b_3=b_1+b_2$, and then it has a 2-parameter family of solutions. The two things to say out loud: the pivot columns come from the original matrix, and the null space explains non-uniqueness while the rank explains solvability.`
      },
      {
        tag: "Real world · regression feature engineering",
        title: "The dummy-variable trap: a design matrix with a hidden dependency",
        problem: "A churn model encodes plan type (Basic, Pro, Enterprise) with three indicator columns and also includes an intercept column. With 6 customers, two on each plan, the design matrix has 4 columns. Show that it is rank deficient, find the null vector, explain what this does to the normal equations, and give two fixes.",
        steps: [
          "The rows are $(1,1,0,0)$ twice, $(1,0,1,0)$ twice and $(1,0,0,1)$ twice. Every customer is on exactly one plan, so the three indicator columns add to the intercept column in every row.",
          String.raw`That dependency says $\text{col}_1-\text{col}_2-\text{col}_3-\text{col}_4=0$, so $v=(1,-1,-1,-1)$ satisfies $Xv=0$. The three indicator columns have disjoint supports, so they are independent. Therefore $\operatorname{rank}X=3<4$ and the null space is exactly $\operatorname{span}\{v\}$.`,
          String.raw`The normal equations $X^TX\beta=X^Ty$ then use a singular $4\times4$ matrix (since $\ker X^TX=\ker X$), so there are infinitely many solutions $\hat\beta+tv$: raise the intercept by $t$ and lower each plan effect by $t$.`,
          "Concrete check: intercept 10 with plan effects $(2,5,9)$ predicts $12,15,19$. Intercept 11 with effects $(1,4,8)$ predicts $11+1=12$, $15$ and $19$, which is identical. The data cannot distinguish the two parameterizations.",
          "Fix 1: drop one indicator (a reference category). The three remaining columns are independent, rank 3 equals 3 columns, and coefficients are read as differences from the baseline plan. Fix 2: drop the intercept, or add a ridge penalty, which makes the penalized problem well posed again."
        ],
        result: String.raw`$\operatorname{rank}X=3$ with null vector $(1,-1,-1,-1)$, so the coefficients are not identifiable even though predictions are. A linear solver may return an arbitrary member of the family or fail outright, so the individual coefficients cannot be interpreted. Always check the rank of the design matrix when mixing an intercept with a full set of dummies.`
      }
    ],
    takeaway: "Row reduction locates pivot column indices, but use columns of the original matrix for a basis of the original output space.",
    practice: [
      {
        tag: "Interview · linear algebra",
        title: "Rank-one matrices and sums of them",
        question: String.raw`Let $u=(1,2,3)$ and $v=(2,-1,4)$. Write out $uv^T$, give its rank, a basis of its column space and of its null space. How many free parameters does a general rank-1 $3\times3$ matrix have, and does the sum of two rank-1 matrices always have rank 2?`,
        hint: "Every column of uv^T is a multiple of u. For the null space, solve v^T x = 0.",
        answer: [
          String.raw`$uv^T=\begin{pmatrix}2&-1&4\\4&-2&8\\6&-3&12\end{pmatrix}$. Column $j$ equals $v_j\,u$, so every column is a multiple of $u$. The rank is 1, and $\operatorname{Col}=\operatorname{span}\{u\}$.`,
          String.raw`$(uv^T)x=u\,(v^Tx)$, which is zero exactly when $v^Tx=0$, that is $2x_1-x_2+4x_3=0$. A basis for this plane (nullity $3-1=2$) is $(1,2,0)$ and $(-2,0,1)$. Check the second: $2(-2)-0+4(1)=0$.`,
          String.raw`A rank-1 matrix is $uv^T$, which has $3+3=6$ numbers but the pair $(cu,v/c)$ gives the same matrix, so only $6-1=5$ degrees of freedom, against 9 for a general $3\times3$ matrix.`,
          String.raw`Rank satisfies $\operatorname{rank}(A+B)\le\operatorname{rank}A+\operatorname{rank}B$, so a sum of two rank-1 matrices has rank at most 2, not always exactly 2. Take $uv^T+uv^T=2uv^T$ (rank 1), or $uv^T-uv^T=0$ (rank 0). Rank 2 occurs only when both the $u$'s and the $v$'s are independent.`
        ]
      },
      {
        tag: "Real world · LLM fine-tuning",
        title: "What a LoRA update can and cannot do",
        question: String.raw`A frozen $4096\times4096$ attention weight $W$ is adapted with $W+BA$, where $B$ is $4096\times8$ and $A$ is $8\times4096$. Count the trainable parameters against full fine-tuning, give the largest possible rank of the update $\Delta W=BA$, and state the dimension of its null space. What kind of change can it not represent?`,
        hint: "rank(BA) is at most min(rank B, rank A). Use rank-nullity on the 4096 inputs.",
        answer: [
          String.raw`Trainable parameters: $4096\cdot8+8\cdot4096=65{,}536$. Full fine-tuning updates $4096^2=16{,}777{,}216$ entries, so LoRA trains $65{,}536/16{,}777{,}216\approx0.39\%$ of them (a $256\times$ reduction). With 4 such matrices in each of 32 layers that is about $8.4$ million trainable parameters.`,
          String.raw`$\operatorname{rank}(BA)\le\min(\operatorname{rank}B,\operatorname{rank}A)\le8$. The update's outputs lie in the 8-dimensional column space of $B$.`,
          String.raw`By rank-nullity, $\dim\ker(\Delta W)=4096-\operatorname{rank}(\Delta W)\ge4088$. The update ignores a 4088-dimensional subspace of inputs: it modifies the layer only along at most 8 input directions (the row space of $A$).`,
          "It cannot represent updates that need many independent directions, for example memorizing a large new knowledge base, or a full-rank shift of the weights. Empirically many task adaptations have low intrinsic rank, which is why small ranks work for style or format tuning. Heavy new-knowledge tuning may need a higher rank or full fine-tuning.",
          "Check the trap: rank is not the same as the number of parameters. A rank-8 update still touches every entry of W, since BA is a dense matrix, but its entries are tied together by the factorization."
        ]
      },
      {
        tag: "Interview · linear algebra",
        title: "Why rank(A^T A) equals rank(A) (and why it fails over the complex numbers)",
        question: String.raw`Prove that for a real matrix $A$, $\operatorname{rank}(A^TA)=\operatorname{rank}(A)$, and illustrate with $A=\begin{pmatrix}1&2\\3&4\\5&6\end{pmatrix}$. Then explain what goes wrong for the complex column vector $A=(1,\,i)^T$ if you use the plain transpose.`,
        hint: "Show that A^T A x = 0 and A x = 0 have the same solutions, by multiplying A^T A x = 0 on the left by x^T.",
        answer: [
          String.raw`If $Ax=0$ then $A^TAx=0$, so $\ker A\subseteq\ker A^TA$. Conversely, if $A^TAx=0$ then $0=x^TA^TAx=\|Ax\|^2$, which forces $Ax=0$ since a real vector with zero norm is zero. So $\ker A=\ker A^TA$.`,
          String.raw`Both matrices have the same number of columns $n$, so rank-nullity gives $\operatorname{rank}(A^TA)=n-\dim\ker A^TA=n-\dim\ker A=\operatorname{rank}A$.`,
          String.raw`Example: $A$ has independent columns, so $\operatorname{rank}A=2$. Then $A^TA=\begin{pmatrix}35&44\\44&56\end{pmatrix}$ has determinant $24\neq0$, hence rank 2.`,
          String.raw`Complex case: $A=(1,i)^T$ has rank 1, but $A^TA=1+i^2=0$ has rank 0. The key step $x^TA^TAx=\|Ax\|^2\ge0$ fails because $(Ax)^T(Ax)=\sum z_j^2$ can be zero or non-real for nonzero $z$. Using the conjugate transpose $A^*A$ restores $\|Ax\|^2$ and the identity.`,
          "Practical meaning: the normal equations matrix X^T X is invertible exactly when X has full column rank. This is the formal statement behind the duplicate-feature and dummy-variable problems."
        ]
      }
    ]
  },
  "c:the-four-fundamental-subspaces": {
    intro: "A matrix links two spaces: inputs and outputs. On the input side, the row space captures directions the matrix can detect, and the null space contains invisible directions. On the output side, the column space contains reachable directions and the left null space is its perpendicular complement.",
    formula: String.raw`A\in\mathbb R^{m\times n},\ r=\operatorname{rank}A:\quad \mathbb R^n=\operatorname{Col}(A^T)\oplus\ker A,\qquad \mathbb R^m=\operatorname{Col}(A)\oplus\ker A^T`,
    visual: {kind:"flow",steps:["Input: 2 detectable + 3 invisible dimensions","A maps detectable directions onto its column space","Output: 2 reachable + 1 perpendicular dimension"],caption:"A rank-2 matrix from five inputs to three outputs connects the two 2D spaces; it kills the input null space."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Compute all four subspaces of a 3x4 matrix and use them to test solvability",
        problem: String.raw`For $A=\begin{pmatrix}1&0&2&1\\0&1&1&1\\1&1&3&2\end{pmatrix}$, find the dimension and a basis of the row space, null space, column space and left null space. Then decide whether $Ax=b$ is solvable for $b=(1,2,3)$ and $b=(1,2,4)$, and give the closest reachable point for the second.`,
        steps: [
          "Row 3 equals row 1 plus row 2, so the rank is $r=2$. With $m=3$ rows and $n=4$ columns, the dimensions are: row space $2$, null space $n-r=2$, column space $2$, left null space $m-r=1$. The dimensions on the input side add to 4 and those on the output side add to 3.",
          "Row space basis: the nonzero rows $(1,0,2,1)$ and $(0,1,1,1)$. Column space basis: pivot columns 1 and 2 of the original matrix, $(1,0,1)$ and $(0,1,1)$.",
          "Null space: set $x_3=s$ and $x_4=t$. Rows 1 and 2 give $x_1=-2s-t$ and $x_2=-s-t$, so a basis is $(-2,-1,1,0)$ and $(-1,-1,0,1)$. Check the first: $-2+2=0$ in row 1 and $-1+1=0$ in row 2.",
          String.raw`Left null space: solve $y^TA=0$. The dependency row 1 + row 2 − row 3 = 0 gives $y=(1,1,-1)$. It is perpendicular to both columns: $(1,0,1)\cdot y=0$ and $(0,1,1)\cdot y=0$.`,
          String.raw`Solvability test: $Ax=b$ has a solution iff $b\perp y$. For $b=(1,2,3)$: $1+2-3=0$, solvable (in fact $b=\text{col}_1+2\,\text{col}_2$). For $b=(1,2,4)$: $1+2-4=-1\neq0$, not solvable.`,
          String.raw`The closest reachable point removes the left-null component: $b-\frac{b\cdot y}{y\cdot y}y=(1,2,4)+\tfrac13(1,1,-1)=\left(\tfrac43,\tfrac73,\tfrac{11}3\right)$. It satisfies $y\cdot p=\tfrac43+\tfrac73-\tfrac{11}3=0$, and the leftover error has length $1/\sqrt3\approx0.577$.`
        ],
        result: "Dimensions $(2,2,2,1)$. The system $Ax=b$ is consistent exactly when $b$ is orthogonal to the left null space, here $b_1+b_2=b_3$. This is the Fredholm alternative in practical form, and the projection step is precisely what least squares computes when the system is inconsistent."
      },
      {
        tag: "Real world · network flow and logistics",
        title: "Cycles, balance and indistinguishable flows from an incidence matrix",
        problem: String.raw`A supply network has 4 nodes and 5 directed links: $1\to2$, $1\to3$, $2\to3$, $2\to4$, $3\to4$. The node-link incidence matrix $A$ maps link flows $f$ to net inflow at each node (column $j$ has $-1$ at the tail and $+1$ at the head of link $j$). Which node balances are achievable, how many independent loops exist, and can you recover flows from node balances alone?`,
        steps: [
          String.raw`$A=\begin{pmatrix}-1&-1&0&0&0\\1&0&-1&-1&0\\0&1&1&0&-1\\0&0&0&1&1\end{pmatrix}$ with node rows and link columns. Each column has exactly one $-1$ and one $+1$.`,
          String.raw`Left null space: the all-ones vector satisfies $\mathbf 1^TA=0$, because each column sums to zero. So any achievable net-inflow vector $d$ must satisfy $\mathbf 1^Td=0$: total supply equals total demand, flow is conserved. For a connected graph the rank is $n-1=3$, so the left null space is exactly this one dimension.`,
          String.raw`Null space: its dimension is $5-3=2$, equal to the edges minus nodes plus one. A basis is the two loops $(1,-1,1,0,0)$ (go $1\to2\to3$ and return against link 2) and $(0,0,1,-1,1)$ (go $2\to3\to4$ and return against link 4). Check: $A(1,-1,1,0,0)=(-1+1,\;1-1,\;-1+1,\;0)=0$.`,
          String.raw`Example: node 1 supplies 5 units, node 3 absorbs 2 and node 4 absorbs 3, so $d=(-5,0,2,3)$ with $\sum d=0$. One solution is $f=(0,5,0,0,3)$. Another is $f=(1,4,1,0,3)$. The difference is the first loop, so the node balances are the same.`,
          "Conclusion: node balances determine flows only up to adding loops. The 2-dimensional null space is the ambiguity, and extra information is needed, such as link costs, capacities, or a voltage law."
        ],
        result: "Balances must sum to zero (left null space), flows are determined only up to 2 independent loops (null space), and the rank is 3. The same structure underlies Kirchhoff's laws in circuits, traffic estimation, and the graph Laplacian $AA^T$ used in spectral clustering. The dimensions follow the cycle count $E-V+1$."
      }
    ],
    takeaway: "The two null spaces usually have different dimensions; always identify which side of A the vectors live on.",
    practice: [
      {
        tag: "Interview · linear algebra",
        title: "Row space versus null space versus column space",
        question: String.raw`Prove that a vector that lies in both the row space and the null space of the same matrix must be zero. Then show with $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ that the analogous statement for the column space and null space is false.`,
        hint: "A vector in the row space has the form A^T y. Compute its squared length using the fact that A v = 0.",
        answer: [
          String.raw`Suppose $v=A^Ty$ for some $y$ (row space) and $Av=0$ (null space). Then $\|v\|^2=v^Tv=(A^Ty)^Tv=y^TAv=y^T\cdot0=0$, so $v=0$.`,
          String.raw`Equivalently, the row space is the orthogonal complement of the null space inside $\mathbb R^n$, and a vector orthogonal to itself is zero. Together they split $\mathbb R^n$ as a direct sum.`,
          String.raw`For $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$: the column space is $\operatorname{span}\{e_1\}$ because the columns are $(0,0)$ and $(1,0)$. The null space solves $x_2=0$, so it is also $\operatorname{span}\{e_1\}$. The nonzero vector $e_1$ lies in both.`,
          String.raw`The difference is that the column space is a subspace of the output space while the null space lives in the input space, and for a square matrix they happen to be the same $\mathbb R^n$ but are not orthogonal in general. Here $N^2=0$ (a nilpotent matrix) is the source of the overlap. For symmetric matrices the column space equals the row space, so the overlap cannot happen.`
        ]
      },
      {
        tag: "Real world · regression diagnostics",
        title: "Residuals live in the left null space",
        question: String.raw`Fit $y\approx\beta_0+\beta_1x$ to the points $(0,1)$, $(1,3)$, $(2,2)$. Write the design matrix $X$, find the left null space of $X$, and use it to get the residual vector without solving the normal equations. Confirm the fitted line and explain how many degrees of freedom the residuals have.`,
        hint: "Find n with n^T X = 0 (one dimension). The residual is the component of y along n.",
        answer: [
          String.raw`$X=\begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix}$ and $y=(1,3,2)$. A vector $n$ with $n^TX=0$ needs $n_1+n_2+n_3=0$ and $n_2+2n_3=0$, so $n=(1,-2,1)$. The left null space has dimension $3-2=1$.`,
          String.raw`The least squares residual $r=y-X\hat\beta$ is orthogonal to the columns of $X$, so it lies in the left null space. Since that space is one-dimensional, $r$ is the projection of $y$ onto $n$: $r=\frac{n\cdot y}{n\cdot n}n=\frac{1-6+2}{6}(1,-2,1)=(-0.5,\;1,\;-0.5)$.`,
          String.raw`Fitted values: $X\hat\beta=y-r=(1.5,\,2,\,2.5)$, which is the line $1.5+0.5x$, so $\hat\beta=(1.5,0.5)$. Check the normal equations: $X^Tr=(-0.5+1-0.5,\;0\cdot(-0.5)+1\cdot1+2\cdot(-0.5))=(0,0)$.`,
          String.raw`The residual vector has $n-p=3-2=1$ degrees of freedom, which is the dimension of the left null space. This is why unbiased variance estimates divide by $n-p$: $\hat\sigma^2=\|r\|^2/(n-p)=1.5/1=1.5$ here, since $\|r\|^2=0.25+1+0.25=1.5$.`
        ]
      },
      {
        tag: "Interview · quant research",
        title: "How many constraints must the data satisfy?",
        question: String.raw`A $5\times5$ matrix $A$ has rank 3. How many independent linear conditions must $b$ satisfy for $Ax=b$ to be solvable? When it is solvable, how large is the solution set? And what does the same rank imply for $A^Tz=c$? What happens with real noisy measurements?`,
        hint: "Use all four dimensions: the left null space gives conditions on b and the null space gives freedom in x.",
        answer: [
          String.raw`The column space has dimension 3 inside $\mathbb R^5$, so its orthogonal complement, the left null space, has dimension $5-3=2$. The system is solvable iff $b$ is orthogonal to a basis $y_1,y_2$ of that space: two independent linear conditions.`,
          "If solvable, the solutions form a particular solution plus the null space, which has dimension $5-3=2$. The solution set is a 2-dimensional affine plane, so the solution is never unique.",
          String.raw`For $A^Tz=c$, the matrix $A^T$ also has rank 3. Its solvability condition is $c\perp\ker A$, which has dimension $5-3=2$ conditions, and the solution set has dimension $\dim\ker A^T=2$. The ranks are equal but the roles of the two null spaces swap.`,
          "With real measurements, b is almost never exactly in a 3-dimensional subspace of R^5: noise puts a component in the left null space, so Ax = b has no exact solution with probability one. You must solve the least squares problem, which discards that component, and among the many minimizers pick the minimum-norm one (pseudoinverse) or regularize.",
          "Trap: calling the system underdetermined because the matrix is square. A square rank-deficient matrix is both over- and underdetermined at once: it has missing directions in the output (conditions on b) and free directions in the input (non-uniqueness)."
        ]
      }
    ]
  },
  "c:inverse-matrices-and-when-they-exist": {
    intro: "The inverse of a square matrix undoes its transformation in both directions. It exists only when the map loses no information and reaches every output. The identity matrix I leaves every vector unchanged.",
    formula: String.raw`A^{-1}A=AA^{-1}=I,\qquad A^{-1}\text{ exists}\iff Ax=b\text{ has a unique solution for every }b\iff\operatorname{rank}A=n\iff\ker A=\{0\}\iff\det A\ne0\quad(A\in\mathbb R^{n\times n})`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Invert I plus a rank-one matrix in closed form (Sherman-Morrison)",
        problem: "Let $M=I+uv^T$ with $u=(1,2)$ and $v=(3,1)$. Without Gaussian elimination, derive $M^{-1}$ in closed form, state when it exists, evaluate it, and explain why this identity matters for recursive least squares and Kalman filters.",
        steps: [
          String.raw`Since $(uv^T)(uv^T)=u(v^Tu)v^T=(v^Tu)\,uv^T$, products of rank-one terms stay rank one. This suggests the ansatz $M^{-1}=I+\alpha uv^T$.`,
          String.raw`Multiply: $(I+uv^T)(I+\alpha uv^T)=I+(1+\alpha+\alpha\,v^Tu)\,uv^T$. For this to equal $I$ the bracket must vanish, so $\alpha=-\dfrac{1}{1+v^Tu}$ and $$M^{-1}=I-\frac{uv^T}{1+v^Tu}.$$`,
          String.raw`Existence: $\det M=1+v^Tu$ (the eigenvalues are 1, repeated $n-1$ times, and $1+v^Tu$). So $M$ is invertible iff $1+v^Tu\neq0$. If $v^Tu=-1$, then $Mu=u+u(v^Tu)=0$, so $u$ is in the null space.`,
          String.raw`Numbers: $v^Tu=3+2=5$, $uv^T=\begin{pmatrix}3&1\\6&2\end{pmatrix}$ and $M=\begin{pmatrix}4&1\\6&3\end{pmatrix}$. Hence $M^{-1}=I-\tfrac16\begin{pmatrix}3&1\\6&2\end{pmatrix}=\begin{pmatrix}\tfrac12&-\tfrac16\\-1&\tfrac23\end{pmatrix}$.`,
          String.raw`Check with the $2\times2$ formula: $\det M=12-6=6=1+5$, and $\tfrac16\begin{pmatrix}3&-1\\-6&4\end{pmatrix}$ has the same entries. Good.`,
          String.raw`Why it matters: the general form $(A+uv^T)^{-1}=A^{-1}-\dfrac{A^{-1}uv^TA^{-1}}{1+v^TA^{-1}u}$ updates a known inverse in $O(n^2)$ instead of a fresh $O(n^3)$ factorization. Recursive least squares uses it each time a new observation arrives. In floating point, long chains of updates drift, so practical code uses stabilized forms (square-root or Cholesky updates).`
        ],
        result: String.raw`$M^{-1}=I-\dfrac{uv^T}{1+v^Tu}=\begin{pmatrix}1/2&-1/6\\-1&2/3\end{pmatrix}$, valid exactly when $1+v^Tu\neq0$. A rank-one change to a matrix changes its inverse by a rank-one correction, so streaming algorithms never need to refactor from scratch.`
      },
      {
        tag: "Real world · economic planning",
        title: "Leontief input-output model: how much must each sector produce?",
        problem: "A two-sector economy (manufacturing, services): each unit of manufacturing output uses $0.2$ units of manufacturing and $0.4$ of services; each unit of services output uses $0.3$ of manufacturing and $0.1$ of services. Final consumer demand is 100 units of manufacturing and 200 of services. What gross output must each sector produce, and why is it more than the final demand?",
        steps: [
          String.raw`Let $x$ be gross output and $A=\begin{pmatrix}0.2&0.3\\0.4&0.1\end{pmatrix}$ the matrix of intermediate use ($A_{ij}$ is the input from sector $i$ per unit of output of sector $j$). Output must cover intermediate use plus final demand: $x=Ax+d$, so $(I-A)x=d$.`,
          String.raw`$I-A=\begin{pmatrix}0.8&-0.3\\-0.4&0.9\end{pmatrix}$ with $\det=0.72-0.12=0.60\neq0$, so it is invertible. The inverse is $\dfrac1{0.6}\begin{pmatrix}0.9&0.3\\0.4&0.8\end{pmatrix}=\begin{pmatrix}1.5&0.5\\0.667&1.333\end{pmatrix}$.`,
          String.raw`Then $x=(I-A)^{-1}d=\big(1.5\cdot100+0.5\cdot200,\;0.667\cdot100+1.333\cdot200\big)\approx(250,\;333.3)$.`,
          String.raw`Check by plugging back: $Ax=(0.2\cdot250+0.3\cdot333.3,\;0.4\cdot250+0.1\cdot333.3)\approx(150,\;133.3)$, and $x-Ax\approx(100,\,200)=d$. Correct. In words, manufacturing ships 100 units to consumers and uses the other 150 units internally.`,
          String.raw`Interpretation as rounds of production: $d=(100,200)$ is round zero, $Ad=(80,60)$ is the extra output needed to supply it, $A^2d=(34,38)$ supplies that, and so on. The series $d+Ad+A^2d+\cdots$ converges to the same $(250,333.3)$ because the eigenvalues of $A$ are $0.5$ and $-0.2$, with magnitude below 1. This is the Neumann series $(I-A)^{-1}=\sum_kA^k$.`
        ],
        result: String.raw`Gross output is about $(250,\,333)$ to deliver $(100,\,200)$, so the economy must produce roughly 94% more than final demand because sectors feed each other. The entries of $(I-A)^{-1}$ are output multipliers. The model has a valid nonnegative solution when the spectral radius of $A$ is below 1, which is exactly when the inverse exists with nonnegative entries.`
      }
    ],
    takeaway: "Nonzero entries are not an invertibility test. To solve a numerical system, use a solver rather than explicitly computing the inverse.",
    practice: [
      {
        tag: "Interview · linear algebra",
        title: "Inverse of a product and the order of factors",
        question: String.raw`Let $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ and $B=\begin{pmatrix}1&0\\3&1\end{pmatrix}$. Compute $(AB)^{-1}$ directly and as $B^{-1}A^{-1}$, and show that $A^{-1}B^{-1}$ is wrong. Then prove that if $A$ and $B$ are square and $AB$ is invertible, both must be invertible.`,
        hint: "The inverse of a 2 by 2 matrix swaps the diagonal, negates the off-diagonal and divides by the determinant. For the proof, use determinants.",
        answer: [
          String.raw`$AB=\begin{pmatrix}1+6&2\\3&1\end{pmatrix}=\begin{pmatrix}7&2\\3&1\end{pmatrix}$ with $\det=7-6=1$, so $(AB)^{-1}=\begin{pmatrix}1&-2\\-3&7\end{pmatrix}$.`,
          String.raw`$A^{-1}=\begin{pmatrix}1&-2\\0&1\end{pmatrix}$ and $B^{-1}=\begin{pmatrix}1&0\\-3&1\end{pmatrix}$. Then $B^{-1}A^{-1}=\begin{pmatrix}1&-2\\-3&7\end{pmatrix}$, which matches. The other order gives $A^{-1}B^{-1}=\begin{pmatrix}7&-2\\-3&1\end{pmatrix}$, which is wrong.`,
          "The reason is \"socks and shoes\": to undo $AB$ (apply $B$ first, then $A$) you must undo $A$ first, then $B$. Algebraically $(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AA^{-1}=I$.",
          String.raw`Proof of the converse: $\det(AB)=\det A\det B\neq0$ forces both determinants to be nonzero. Equivalently, if $Bx=0$ for some $x\neq0$ then $ABx=0$, so $AB$ would have a null vector; hence $B$ is injective and therefore invertible, and then $A=(AB)B^{-1}$ is invertible. The statement needs square matrices: for rectangular factors a one-sided inverse can exist.`
        ]
      },
      {
        tag: "Real world · ML engineering",
        title: "An invertible but ill-conditioned system",
        question: String.raw`Let $M=\begin{pmatrix}1&1\\1&1.0001\end{pmatrix}$. It is invertible. Solve $Mx=(2,\,2.0001)$ and $Mx=(2,\,2.0002)$. A change of $10^{-4}$ in one measurement moves the solution how much? Relate this to the condition number and to a practical warning about computing inverses.`,
        hint: "Compute M^{-1} using the 2 by 2 formula. The determinant is tiny, so entries of the inverse are huge.",
        answer: [
          String.raw`$\det M=1.0001-1=10^{-4}$, so $M^{-1}=10^{4}\begin{pmatrix}1.0001&-1\\-1&1\end{pmatrix}=\begin{pmatrix}10001&-10000\\-10000&10000\end{pmatrix}$. The matrix exists, but the entries of its inverse are about $10^4$.`,
          "For $b=(2,2.0001)$: $x=(1,1)$ (check $1+1=2$ and $1+1.0001=2.0001$). For $b'=(2,2.0002)$: $x'=(0,2)$, since $0+2=2$ and $0+2.0002=2.0002$.",
          String.raw`A change of $10^{-4}$ in the second reading changes $x$ from $(1,1)$ to $(0,2)$, a 100% relative change. The relative change in $b$ is about $3.5\times10^{-5}$, so the amplification is about $2.8\times10^4$. The condition number of $M$ is about $4\times10^4$, which bounds this amplification.`,
          "Practical consequences: invertibility is a yes-or-no property but numerical stability is a matter of degree. Check the condition number (numpy.linalg.cond) before trusting a solve, regularize if it is large, and use solve rather than inv. The inverse inherits and displays the same blow-up, but a solver at least avoids adding extra rounding."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "When does I minus N have a finite series inverse?",
        question: String.raw`Let $N=\begin{pmatrix}0&1&2\\0&0&3\\0&0&0\end{pmatrix}$. Show that $(I-N)^{-1}=I+N+N^2$ and compute it. Then state the general condition for $(I-A)^{-1}=\sum_{k\ge0}A^k$, and name an RL application where this series appears.`,
        hint: "Compute N^3 and multiply (I - N)(I + N + N^2). For the general condition, think about eigenvalues.",
        answer: [
          String.raw`$N$ is strictly upper triangular, and $N^2=\begin{pmatrix}0&0&3\\0&0&0\\0&0&0\end{pmatrix}$, $N^3=0$. A matrix with $N^k=0$ is called nilpotent.`,
          String.raw`Telescoping: $(I-N)(I+N+N^2)=I+N+N^2-N-N^2-N^3=I-N^3=I$. So $(I-N)^{-1}=I+N+N^2=\begin{pmatrix}1&1&5\\0&1&3\\0&0&1\end{pmatrix}$, where the $5$ is $2+3$. The finite sum is the whole series since the later terms vanish.`,
          String.raw`General condition: the series $\sum_kA^k$ converges, and equals $(I-A)^{-1}$, iff the spectral radius $\rho(A)<1$ (all eigenvalues strictly inside the unit disk). A nilpotent matrix has all eigenvalues 0, so it qualifies automatically.`,
          String.raw`RL application: the value function of a policy with transition matrix $P$ and discount $\gamma<1$ satisfies $V=r+\gamma PV$, so $V=(I-\gamma P)^{-1}r=\sum_k\gamma^kP^kr$. Since $P$ is stochastic with $\rho(P)=1$, we have $\rho(\gamma P)=\gamma<1$ and the inverse always exists. This is also why discounting makes the problem well posed. For the same $P$ with $\gamma=1$, $I-P$ is singular because constants are in its null space.`
        ]
      }
    ]
  },
  "c:the-determinant-as-volume-scaling": {
    intro: "For a square matrix, the absolute determinant is the factor by which it scales area in two dimensions or volume in higher dimensions. Its sign records whether orientation is preserved or reversed. A zero determinant means the transformed space is squeezed into fewer dimensions.",
    formula: String.raw`\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc,\qquad \operatorname{vol}(A S)=|\det A|\operatorname{vol}(S)`,
    visual: {kind:"plot",x:"Horizontal coordinate",y:"Vertical coordinate",series:[{label:"Unit square",points:[[0,0],[1,0],[1,1],[0,1],[0,0]]},{label:"Transformed square",points:[[0,0],[2,0],[3,-3],[1,-3],[0,0]]}],caption:"The image has area six and its corners run in the opposite order around the boundary."},
    examples: [
      {
        tag: "Interview · AI research",
        title: "Change of variables: why a linear flow divides the density by |det A|",
        problem: String.raw`Let $z\sim\mathcal N(0,I_2)$ and $x=Az$ with $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$. An interviewer asks for the density of $x$ at the point $x_0=(3,3)$, by the change-of-variables formula, and wants you to confirm it against the Gaussian density with covariance $AA^T$. Why does a determinant appear at all?`,
        steps: [
          String.raw`$A$ maps the unit square to a parallelogram of area $|\det A|=|2\cdot3-1\cdot0|=6$. The same probability mass is spread over 6 times the area, so the density must shrink by that factor: $p_x(x)=p_z(A^{-1}x)\,/\,|\det A|$.`,
          String.raw`Invert the map at the test point: $A^{-1}x_0=(1,1)$, since $A(1,1)=(2+1,\,3)=(3,3)$. The standard normal density there is $p_z(1,1)=\dfrac{1}{2\pi}e^{-(1+1)/2}=0.15915\times0.36788\approx0.05855$.`,
          String.raw`Divide by the volume factor: $p_x(3,3)=0.05855/6\approx0.009758$. In log form, $\log p_x=-\ln(2\pi)-1-\ln6\approx-1.838-1-1.792=-4.630$.`,
          String.raw`Cross-check with the Gaussian formula. The covariance is $\Sigma=AA^T=\begin{pmatrix}5&3\\3&9\end{pmatrix}$ with $\det\Sigma=45-9=36=(\det A)^2$, because $\det(AA^T)=\det A\det A^T$. The Mahalanobis term is $x^T\Sigma^{-1}x=(A^{-1}x)^T(A^{-1}x)=2$, giving density $\dfrac{1}{2\pi\sqrt{36}}e^{-1}$, the same number. A numerical evaluation of the bivariate normal log-density gives $-4.6296$ as well.`,
          String.raw`Design lesson for normalizing flows: the log-likelihood is $\log p_z(f^{-1}(x))-\log|\det J_f|$. For a general $n\times n$ Jacobian the determinant costs $O(n^3)$. Here $A$ is triangular, so $\log|\det A|=\ln2+\ln3$ is just the sum of log diagonal entries, $O(n)$. Triangular, coupling and LU-structured layers are designed for exactly this reason.`
        ],
        result: String.raw`$p_x(3,3)\approx0.00976$, or $\log p_x\approx-4.630$. The determinant is the local volume scaling, and $1/|\det A|$ is the Jacobian correction that keeps total probability equal to 1. Dropping it would silently reward models that inflate space.`
      },
      {
        tag: "Real world · image processing",
        title: "How much does an affine warp stretch a patch?",
        problem: String.raw`An augmentation pipeline warps images with $W=1.5\,R\,S$, where $R=\begin{pmatrix}0.6&-0.8\\0.8&0.6\end{pmatrix}$ is a rotation and $S=\begin{pmatrix}1&0.4\\0&1\end{pmatrix}$ is a horizontal shear. A $40\times30$ pixel patch is transformed. By what factor does its area change, is the image mirrored, and what does the inverse map do?`,
        steps: [
          String.raw`The determinant is multiplicative, $\det(1.5\,RS)=1.5^2\det R\det S$ for $2\times2$ matrices, where the factor 1.5 enters squared because it scales both axes.`,
          String.raw`$\det R=0.36+0.64=1$ (a rotation preserves area) and $\det S=1$ (a shear slides rows without changing area). So $\det W=2.25$.`,
          String.raw`Direct check: $RS=\begin{pmatrix}0.6&-0.56\\0.8&0.92\end{pmatrix}$ and $W=\begin{pmatrix}0.9&-0.84\\1.2&1.38\end{pmatrix}$, so $\det W=0.9\cdot1.38-(-0.84)(1.2)=1.242+1.008=2.25$. It matches.`,
          String.raw`The patch area becomes $1200\times2.25=2700$ pixels. The sign is positive, so orientation is preserved and the image is not mirrored. The linear magnification is $\sqrt{2.25}=1.5$ on average, but note that the shear makes individual directions stretch differently.`,
          String.raw`The inverse map used for resampling (for each output pixel, find the source location) has determinant $1/2.25\approx0.444$. Each output pixel therefore reads from about 0.44 source pixels of area, which means upsampling: interpolation is needed. If the determinant were far below 1 for the forward map, source detail would be compressed and a blur before sampling would prevent aliasing.`
        ],
        result: String.raw`Area grows by a factor of 2.25 (a $40\times30$ patch becomes about 2700 pixels), orientation is preserved. In practice augmentation code often rejects warps with $|\det W|$ outside a sensible range, since $\det W\to0$ collapses the image onto a line and $\det W<0$ mirrors it.`
      }
    ],
    takeaway: "The determinant is a signed scale, not a length scale. A shear can move points substantially while keeping area unchanged.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Determinant identities under pressure",
        question: String.raw`A $4\times4$ matrix $A$ has $\det A=3$. Find $\det(2A)$, $\det(A^{-1})$, $\det(A^TA)$ and $\det(\operatorname{adj}A)$. Then show with a $2\times2$ example that $\det(A+B)=\det A+\det B$ is false.`,
        hint: "Scaling an n by n matrix by c multiplies the determinant by c^n. The adjugate satisfies A adj(A) = det(A) I.",
        answer: [
          String.raw`$\det(2A)=2^4\det A=16\cdot3=48$, because each of the four rows is scaled by 2 and the determinant is linear in each row. The common slip is answering $2\cdot3=6$.`,
          String.raw`$\det(A^{-1})=1/\det A=1/3$ from $\det(A)\det(A^{-1})=\det I=1$. And $\det(A^TA)=\det(A^T)\det A=3\cdot3=9$.`,
          String.raw`From $A\operatorname{adj}(A)=(\det A)\,I$, take determinants: $\det A\cdot\det\operatorname{adj}(A)=(\det A)^4$, so $\det\operatorname{adj}(A)=(\det A)^3=27$.`,
          String.raw`Counterexample: $A=B=I_2$. Then $\det(A+B)=\det(2I_2)=4$ but $\det A+\det B=2$. The determinant is multiplicative, $\det(AB)=\det A\det B$, but it is not additive.`,
          String.raw`Another useful consequence: $\det(A+B)$ has no simple formula, but the matrix determinant lemma gives $\det(A+uv^T)=\det A\,(1+v^TA^{-1}u)$ for rank-one updates.`
        ]
      },
      {
        tag: "Real world · portfolio risk",
        title: "Generalized variance as a collinearity alarm (and its unit trap)",
        question: String.raw`Two assets have volatilities 20% and 30%. Compute $\det\Sigma$ for correlations $\rho=0$, $0.9$ and $0.999$. How does the determinant relate to the volume of the risk ellipsoid? Why is the determinant of the covariance a misleading alarm on its own, and what would you track instead?`,
        hint: "For two assets det = sigma1^2 sigma2^2 (1 - rho^2). Compare with the determinant of the correlation matrix.",
        answer: [
          String.raw`$\det\Sigma=\sigma_1^2\sigma_2^2(1-\rho^2)=0.0036\,(1-\rho^2)$. For $\rho=0$ it is $0.0036$; for $\rho=0.9$ it is $0.0036\times0.19=6.84\times10^{-4}$; for $\rho=0.999$ it is $0.0036\times0.001999\approx7.2\times10^{-6}$.`,
          String.raw`The one-standard-deviation ellipsoid of $\Sigma$ has area proportional to $\sqrt{\det\Sigma}$ (a volume of that order in higher dimensions), so as correlation approaches 1 the cloud of returns collapses toward a line. The determinant measures this flattening.`,
          String.raw`The trap: $\det\Sigma$ also depends on units. Rescaling the volatilities (say, quoting in basis points) changes it by a huge factor without changing the diversification structure. With 500 assets of 1% daily volatility, $\det\Sigma\approx10^{-4\cdot500}=10^{-2000}$ underflows in double precision even for a healthy matrix.`,
          String.raw`Better diagnostics: the determinant of the correlation matrix, $1-\rho^2$ ($0.19$ versus $0.002$ here), which is scale free, and the condition number (the ratio of the largest to the smallest eigenvalue). When a log-determinant is needed, as in a Gaussian likelihood, compute it as a sum of logs of Cholesky diagonal entries rather than as a product.`
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Is this a valid correlation matrix? The equicorrelation trap",
        question: String.raw`A risk analyst sets all pairwise correlations among 5 assets equal to $\rho=-0.3$. Compute the determinant of the $5\times5$ correlation matrix, find its smallest eigenvalue, and show a portfolio with negative variance. What is the range of $\rho$ for which this matrix is valid, and why?`,
        hint: "Write C = (1 - rho) I + rho * 1 1^T. The all-ones vector is an eigenvector. Evaluate its quadratic form.",
        answer: [
          String.raw`$C=(1-\rho)I+\rho\,\mathbf 1\mathbf 1^T$. On the all-ones vector, $C\mathbf 1=(1-\rho+5\rho)\mathbf 1=(1+4\rho)\mathbf 1$. On any vector orthogonal to $\mathbf 1$, $Cv=(1-\rho)v$ (multiplicity 4). So the eigenvalues are $1+4\rho$ and $1-\rho$ (four times).`,
          String.raw`The determinant is the product of the eigenvalues: $\det C=(1-\rho)^4(1+4\rho)$. At $\rho=-0.3$: $1.3^4\cdot(1-1.2)=2.856\times(-0.2)\approx-0.571$. The smallest eigenvalue is $-0.2$.`,
          String.raw`A negative eigenvalue means the matrix is not positive semidefinite. The equal-weight portfolio $w=(1,1,1,1,1)$ has $w^TCw=5\cdot1+20\cdot(-0.3)=-1<0$, a negative variance, which is impossible for a real portfolio. So no joint distribution has these correlations.`,
          String.raw`Validity requires $1+4\rho\ge0$ and $1-\rho\ge0$, i.e. $-\tfrac14\le\rho\le1$, and strictly inside for invertibility. In general with $n$ assets the bound is $\rho\ge-1/(n-1)$: you cannot have many assets that are all substantially negatively correlated with each other.`,
          "Practical consequence: hand-edited stress matrices and pairwise-estimated correlations often fail this test. The standard repairs are to clip negative eigenvalues to a small positive floor, or to find the nearest correlation matrix (Higham), before feeding the matrix to an optimizer or a Cholesky routine."
        ]
      }
    ]
  },
  "c:lu-decomposition": {
    intro: "LU stores elimination as two triangular matrices: L stores elimination multipliers below its diagonal, while U is the remaining upper-triangular result. A permutation P records row swaps. Factoring once is useful when many systems share the same left-hand matrix.",
    formula: String.raw`PA=LU,\qquad Ly=Pb,\qquad Ux=y`,
    visual: {kind:"flow",steps:["Factor A once with row pivoting","For each b solve Ly=Pb","Solve Ux=y from bottom to top"],caption:"Only the two triangular solves need to be repeated when b changes."},
    examples: [
      {
        tag: "Interview · quant research",
        title: "Factor a 3x3 matrix, solve two systems, and read off the determinant",
        problem: String.raw`Factor $A=\begin{pmatrix}2&1&1\\4&3&3\\8&7&9\end{pmatrix}$ as $A=LU$ without pivoting. Use it to solve $Ax=(4,10,24)$ and then $Ax=(1,2,3)$, and compute $\det A$ from the factors. State what each triangular matrix stores.`,
        steps: [
          String.raw`Eliminate column 1 with multipliers $\ell_{21}=4/2=2$ and $\ell_{31}=8/2=4$. Row 2 becomes $(0,1,1)$ and row 3 becomes $(0,3,5)$.`,
          String.raw`Eliminate column 2 with multiplier $\ell_{32}=3/1=3$: row 3 becomes $(0,0,2)$. Therefore $U=\begin{pmatrix}2&1&1\\0&1&1\\0&0&2\end{pmatrix}$ and $L=\begin{pmatrix}1&0&0\\2&1&0\\4&3&1\end{pmatrix}$, where $L$ stores the multipliers.`,
          "Verify: row 3 of $LU$ is $4(2,1,1)+3(0,1,1)+1(0,0,2)=(8,7,9)$, which is row 3 of $A$. Rows 1 and 2 check the same way.",
          String.raw`Solve for $b=(4,10,24)$. Forward: $y_1=4$, $y_2=10-2\cdot4=2$, $y_3=24-4\cdot4-3\cdot2=2$. Backward: $x_3=2/2=1$, $x_2=2-1=1$, $x_1=(4-1-1)/2=1$. So $x=(1,1,1)$, consistent with the row sums $4,10,24$.`,
          String.raw`Reuse the factors for $b=(1,2,3)$: $y=(1,\,2-2,\,3-4-0)=(1,0,-1)$, then $x_3=-\tfrac12$, $x_2=0-(-\tfrac12)=\tfrac12$, $x_1=(1-\tfrac12+\tfrac12)/2=\tfrac12$. Check the first equation: $2\cdot\tfrac12+\tfrac12-\tfrac12=1$.`,
          String.raw`The determinant is multiplicative: $\det A=\det L\det U=1\cdot(2\cdot1\cdot2)=4$, because a triangular determinant is the product of its diagonal and $L$ has unit diagonal.`
        ],
        result: String.raw`$A=LU$ with the factors above, $x=(1,1,1)$ for the first right-hand side and $x=(\tfrac12,\tfrac12,-\tfrac12)$ for the second, and $\det A=4$. The expensive elimination ($\tfrac23n^3$ flops) happens once, while each new right-hand side costs only $2n^2$. Without pivoting this works only because every pivot ($2,1,2$) happened to be nonzero.`
      },
      {
        tag: "Real world · derivatives pricing",
        title: "Factor once, step 250 times: implicit finite differences",
        problem: String.raw`A pricing engine solves a time-stepping scheme where every step requires $Mu^{k+1}=u^k$ with the same matrix $M$ but a new right-hand side, for 250 steps. Estimate the saving from factoring once for a dense $1000\times1000$ $M$. Then show what LU looks like for the tridiagonal matrix $\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$ that real finite-difference schemes produce.`,
        steps: [
          String.raw`Refactoring at every step costs $250\times\tfrac23n^3=250\times6.67\times10^8\approx1.67\times10^{11}$ flops.`,
          String.raw`Factoring once costs $\tfrac23n^3\approx6.67\times10^8$, and each step then needs a forward and a back substitution costing $2n^2=2\times10^6$ flops, so $250$ steps add $5\times10^8$. The total is about $1.17\times10^9$ flops.`,
          String.raw`The ratio is $1.67\times10^{11}/1.17\times10^9\approx143$. The factorization cost is paid once and amortized, so the saving grows with the number of steps.`,
          String.raw`Now the real structure. For the tridiagonal matrix the multipliers are $\ell_{21}=-\tfrac12$, then the new pivot is $2-(-\tfrac12)(-1)=\tfrac32$, and $\ell_{32}=-1/(3/2)=-\tfrac23$ with last pivot $2-(-\tfrac23)(-1)=\tfrac43$. So $L=\begin{pmatrix}1&0&0\\-\tfrac12&1&0\\0&-\tfrac23&1\end{pmatrix}$ and $U=\begin{pmatrix}2&-1&0\\0&\tfrac32&-1\\0&0&\tfrac43\end{pmatrix}$.`,
          String.raw`Both factors stay banded (no fill-in), so for $n$ unknowns the factorization and each solve cost only $O(n)$ operations (the Thomas algorithm). The determinant is $2\cdot\tfrac32\cdot\tfrac43=4$. This is why practical solvers never treat the matrix as dense: exploit the band first, then factor once.`
        ],
        result: "Factoring once gives about 143 times fewer flops in the dense case, and for the actual tridiagonal system each step is $O(n)$. Reusing an LU factorization across right-hand sides is the standard way to price on grids, run implicit PDE solvers and solve many scenarios against a single system matrix. It is valid here because the matrix is constant between steps, which fails if the coefficients depend on the solution."
      }
    ],
    takeaway: "Numerical LU usually pivots to avoid small divisors. SciPy linalg.lu returns $A=PLU$, so use $P^Tb$ in its first triangular solve, rather than $Pb$ as in the convention above.",
    practice: [
      {
        tag: "Interview · numerical linear algebra",
        title: "When does an LU factorization exist without row swaps?",
        question: String.raw`Does $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ have an LU factorization with unit-diagonal $L$? Does $\begin{pmatrix}1&1\\1&1\end{pmatrix}$? State a general sufficient condition for $A=LU$ and explain how $PA=LU$ repairs the first case.`,
        hint: "Write A = LU with unknown entry l21 and compare the first column. For the condition, think about which pivots appear.",
        answer: [
          String.raw`Suppose $\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}1&0\\\ell&1\end{pmatrix}\begin{pmatrix}u_{11}&u_{12}\\0&u_{22}\end{pmatrix}$. The (1,1) entry forces $u_{11}=0$, and then the (2,1) entry gives $\ell u_{11}=0\neq1$, a contradiction. No LU factorization exists: the first pivot is zero.`,
          String.raw`For $\begin{pmatrix}1&1\\1&1\end{pmatrix}$ the pivot is 1, $\ell=1$, and $U=\begin{pmatrix}1&1\\0&0\end{pmatrix}$. So $LU$ exists. $U$ has a zero pivot, which only shows the matrix is singular. LU does not require invertibility.`,
          String.raw`A sufficient condition: all leading principal minors $\det A_{[1:k]}$ for $k=1,\dots,n-1$ are nonzero. Then every pivot encountered is nonzero, and with a unit diagonal $L$ the factorization is unique when $A$ is invertible.`,
          String.raw`Fix: swap rows first. For the first matrix $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ gives $PA=I=I\cdot I$. In general $PA=LU$ always exists for an invertible $A$: pick a row with a nonzero entry as pivot at each step. Libraries go further and pick the largest entry (partial pivoting) for numerical stability, not just existence.`
        ]
      },
      {
        tag: "Real world · probabilistic modeling",
        title: "Determinant sign from PA=LU, and why log-determinants are used",
        question: String.raw`Using partial pivoting on $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ one gets $PA=LU$ with $P$ swapping the rows, $L=\begin{pmatrix}1&0\\\tfrac13&1\end{pmatrix}$ and $U=\begin{pmatrix}3&4\\0&\tfrac23\end{pmatrix}$. Compute $\det A$ and explain the sign. Then explain why a Gaussian likelihood with a $1000\times1000$ covariance $0.01\,I$ must use $\log\det$.`,
        hint: "det(P) is -1 for one swap. For the second part, compute 0.01 raised to the 1000.",
        answer: [
          String.raw`From $PA=LU$: $\det P\det A=\det L\det U$. Here $\det P=-1$ (one row swap), $\det L=1$ and $\det U=3\cdot\tfrac23=2$. So $\det A=2/(-1)=-2$. Direct check: $1\cdot4-2\cdot3=-2$.`,
          String.raw`The sign comes from the permutation. If you multiply only the diagonal of $U$ and forget $\det P=\pm1$, you get $+2$, the wrong sign. Each row swap flips the sign, so the sign is $(-1)^{\#\text{swaps}}$.`,
          String.raw`For $\Sigma=0.01\,I_{1000}$ the determinant is $0.01^{1000}=10^{-2000}$, far below the smallest double ($\approx10^{-308}$), so it underflows to 0. A Gaussian log-density needs $-\tfrac12\ln\det\Sigma$, and $\ln0$ is $-\infty$.`,
          String.raw`The stable way is to accumulate logarithms of the pivots: $\ln|\det\Sigma|=\sum_i\ln|u_{ii}|=1000\ln0.01\approx-4605.2$. Keep the sign separately. numpy.linalg.slogdet does exactly this and returns both the sign and the log of the absolute value. For symmetric positive definite matrices, Cholesky gives $2\sum\ln L_{ii}$ at half the cost.`
        ]
      },
      {
        tag: "Interview · linear algebra",
        title: "Prove uniqueness of LU and explain why L stores the multipliers",
        question: String.raw`Let $A=\begin{pmatrix}2&1\\4&3\end{pmatrix}$. Find $L$ and $U$ with unit diagonal $L$. Show that the elimination matrix is $E=\begin{pmatrix}1&0\\-2&1\end{pmatrix}$ and that $L=E^{-1}$. Prove that if $A$ is invertible, the factorization $A=LU$ (with unit lower triangular $L$) is unique.`,
        hint: "For uniqueness, suppose L1 U1 = L2 U2 and move the factors to different sides to compare a lower triangular and an upper triangular matrix.",
        answer: [
          String.raw`Subtract $2\times$ row 1 from row 2: $\begin{pmatrix}2&1\\0&1\end{pmatrix}=U$. The elimination step is the matrix $E=\begin{pmatrix}1&0\\-2&1\end{pmatrix}$ with $EA=U$.`,
          String.raw`So $A=E^{-1}U$, and $E^{-1}=\begin{pmatrix}1&0\\2&1\end{pmatrix}=L$. Undoing "subtract 2 times" is "add 2 times", which is why the multiplier appears in $L$ with its sign flipped back to positive. For longer eliminations the individual $E_k^{-1}$ multiply without interference, so $L$ simply collects the multipliers in their positions.`,
          "Uniqueness: if $L_1U_1=L_2U_2$ with $A$ invertible, all four factors are invertible. Then $L_2^{-1}L_1=U_2U_1^{-1}$. The left side is unit lower triangular and the right side is upper triangular. A matrix that is both must be diagonal, and its diagonal is 1 from the left side. So both sides equal $I$, giving $L_1=L_2$ and $U_1=U_2$.",
          String.raw`Check numerically: $LU=\begin{pmatrix}1&0\\2&1\end{pmatrix}\begin{pmatrix}2&1\\0&1\end{pmatrix}=\begin{pmatrix}2&1\\4&3\end{pmatrix}$. Uniqueness matters in practice: it means different libraries (given the same pivoting rule) return the same factors, and the unit-diagonal convention is what lets the factors be stored together in a single array in place of $A$.`
        ]
      }
    ]
  },
  "c:trace-and-its-properties": {
    intro: "The trace of a square matrix is the sum of its main diagonal entries. You can cycle factors inside a trace when their shapes allow the products. This is useful for rewriting many scalar expressions without computing a full product.",
    formula: String.raw`\operatorname{tr}(A)=\sum_i A_{ii},\qquad \operatorname{tr}(AB)=\sum_i\sum_j A_{ij}B_{ji}=\operatorname{tr}(BA)`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Expected value of a quadratic form: E[x^T A x] = tr(A Sigma) + mu^T A mu",
        problem: String.raw`A random vector $x\in\mathbb R^2$ has mean $\mu=(1,-1)$ and covariance $\Sigma=\begin{pmatrix}2&1\\1&3\end{pmatrix}$. For $A=\begin{pmatrix}1&2\\2&5\end{pmatrix}$, derive and compute $\mathbb E[x^TAx]$. The interviewer wants the derivation to work for any distribution with these two moments, not only Gaussian ones.`,
        steps: [
          String.raw`The quantity $x^TAx$ is a $1\times1$ matrix, so it equals its own trace. By the cyclic property, $x^TAx=\operatorname{tr}(x^TAx)=\operatorname{tr}(Axx^T)$.`,
          String.raw`Expectation is linear and commutes with the trace and with multiplication by the constant $A$: $\mathbb E[x^TAx]=\operatorname{tr}\big(A\,\mathbb E[xx^T]\big)$. Since $\mathbb E[xx^T]=\Sigma+\mu\mu^T$, we get $$\mathbb E[x^TAx]=\operatorname{tr}(A\Sigma)+\operatorname{tr}(A\mu\mu^T)=\operatorname{tr}(A\Sigma)+\mu^TA\mu.$$ Only the first two moments were used, so the result holds for any distribution with finite second moments.`,
          String.raw`Compute $\operatorname{tr}(A\Sigma)=\sum_{i,j}A_{ij}\Sigma_{ji}$. For the symmetric matrices here that is $1\cdot2+2\cdot1+2\cdot1+5\cdot3=2+2+2+15=21$. This avoids forming the full product.`,
          String.raw`Compute $\mu^TA\mu$: $A\mu=(1-2,\;2-5)=(-1,-3)$ and $\mu\cdot A\mu=1\cdot(-1)+(-1)(-3)=2$.`,
          "The total is $21+2=23$. A Monte Carlo check with two million Gaussian samples gave $22.98$, within sampling error of 23.",
          String.raw`Special case $A=I$: $\mathbb E\|x\|^2=\operatorname{tr}\Sigma+\|\mu\|^2$, the sum of variances plus the squared mean. This is the algebra behind the bias-variance decomposition of squared error.`
        ],
        result: String.raw`$\mathbb E[x^TAx]=\operatorname{tr}(A\Sigma)+\mu^TA\mu=21+2=23$. The trace turns a scalar quadratic form into a matrix inner product, so expectations become second-moment calculations. The identity needs only the mean and covariance, with no Gaussian assumption.`
      },
      {
        tag: "Real world · large-scale ML",
        title: "Hutchinson's estimator: the trace of a matrix you cannot store",
        problem: String.raw`A training team wants the trace of a Hessian with $10^8$ parameters as a curvature diagnostic. The matrix is never formed, only Hessian-vector products $Hv$ are available. Show why $z^THz$ with random signs $z_i=\pm1$ estimates $\operatorname{tr}H$, and work the numbers for the toy matrix $A=\begin{pmatrix}4&1&0\\1&3&2\\0&2&5\end{pmatrix}$: the exact trace, the variance of one probe and the error after 100 probes.`,
        steps: [
          String.raw`For $z$ with independent entries $\pm1$ we have $\mathbb E[zz^T]=I$. So $\mathbb E[z^TAz]=\mathbb E\operatorname{tr}(Azz^T)=\operatorname{tr}(A\,\mathbb E[zz^T])=\operatorname{tr}A$. The estimator is unbiased.`,
          "The exact trace of the toy matrix is $4+3+5=12$.",
          String.raw`Variance: for symmetric $A$, $z^TAz=\sum_ia_{ii}+2\sum_{i<j}a_{ij}z_iz_j$. The diagonal terms are constant because $z_i^2=1$. The products $z_iz_j$ are uncorrelated with variance 1, so $\operatorname{Var}=4\sum_{i<j}a_{ij}^2=4(1^2+0^2+2^2)=20$. The standard deviation is about $4.47$.`,
          String.raw`Enumerate all 8 sign patterns to confirm: the values of $z^TAz$ are $6,\,10,\,14,\,18$ with mean 12 and variance 20. So a single probe can be far from 12, though it is right on average.`,
          String.raw`Averaging $k=100$ independent probes divides the standard deviation by $\sqrt{100}=10$: $4.47/10\approx0.447$, a relative error of about $3.7\%$ of 12. Each probe costs one Hessian-vector product (roughly the cost of a few gradient evaluations), and no $10^8\times10^8$ matrix is ever stored.`
        ],
        result: String.raw`The estimator is unbiased with variance $4\sum_{i<j}a_{ij}^2$, here 20, so 100 probes give roughly 3.7% error on a trace of 12. Random-sign probes beat Gaussian probes because the diagonal contributes no variance. The same idea estimates the divergence in continuous normalizing flows and the log-determinant in stochastic Lanczos methods.`
      }
    ],
    takeaway: "Cyclic shifts such as ABC to BCA are allowed; arbitrary factor swaps such as ABC to ACB need not preserve trace.",
    practice: [
      {
        tag: "Interview · linear algebra",
        title: "Cyclic shifts are allowed, arbitrary swaps are not",
        question: String.raw`Let $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $B=\begin{pmatrix}0&1\\1&1\end{pmatrix}$, $C=\begin{pmatrix}2&0\\1&1\end{pmatrix}$. Compute $\operatorname{tr}(ABC)$, $\operatorname{tr}(BCA)$ and $\operatorname{tr}(ACB)$. Which are equal and why? Also prove $\operatorname{tr}(AB)=\operatorname{tr}(BA)$ for a $2\times3$ matrix $A$ and a $3\times2$ matrix $B$.`,
        hint: "Cyclic shifts move the first factor to the end. ACB is not a cyclic shift of ABC.",
        answer: [
          String.raw`$ABC=\begin{pmatrix}7&3\\15&7\end{pmatrix}$ with trace $14$. $BCA$ also has trace $14$. $ACB=\begin{pmatrix}2&6\\4&14\end{pmatrix}$ with trace $16$.`,
          String.raw`$ABC\to BCA$ is a cyclic shift: $\operatorname{tr}(A\,(BC))=\operatorname{tr}((BC)\,A)$ using $\operatorname{tr}(XY)=\operatorname{tr}(YX)$ with $X=A$ and $Y=BC$. By contrast $ACB$ requires swapping two adjacent factors, and $\operatorname{tr}(ABC)\neq\operatorname{tr}(ACB)$ in general (14 against 16 here).`,
          String.raw`Proof of the rectangular case: $\operatorname{tr}(AB)=\sum_{i=1}^{2}\sum_{j=1}^{3}A_{ij}B_{ji}$ and $\operatorname{tr}(BA)=\sum_{j=1}^{3}\sum_{i=1}^{2}B_{ji}A_{ij}$. They are the same finite sum of the same products. So the trace of a $2\times2$ product equals the trace of a $3\times3$ product, even though the matrices differ in size.`,
          "The pattern only fails for non-cyclic reorderings. For three matrices there are two cyclic classes (ABC, BCA, CAB) and (ACB, CBA, BAC). Transposing links the two classes, since tr(M) equals tr(M transposed), but only when each factor is transposed as well."
        ]
      },
      {
        tag: "Real world · dimensionality reduction",
        title: "Total variance is the trace and is basis independent",
        question: String.raw`A covariance matrix is $\Sigma=\begin{pmatrix}4&2\\2&3\end{pmatrix}$. What is the total variance, why does rotating the axes by an orthogonal $Q$ not change it, and what fraction does the first principal component capture? (The eigenvalues are $(7\pm\sqrt{17})/2$.)`,
        hint: "Use tr(Q^T Sigma Q) and cycle the factors. The trace also equals the sum of eigenvalues.",
        answer: [
          String.raw`The total variance is $\operatorname{tr}\Sigma=4+3=7$.`,
          String.raw`For a rotation or reflection $Q$ (with $Q^TQ=I$), the covariance in the new coordinates is $Q^T\Sigma Q$, and $\operatorname{tr}(Q^T\Sigma Q)=\operatorname{tr}(\Sigma QQ^T)=\operatorname{tr}\Sigma=7$ by the cyclic property. Total variance is invariant under change of orthonormal basis.`,
          String.raw`The trace also equals the sum of the eigenvalues: $\frac{7+\sqrt{17}}2+\frac{7-\sqrt{17}}2=7$. Numerically the eigenvalues are $\approx5.562$ and $\approx1.438$.`,
          String.raw`The first principal component captures $5.562/7\approx79.5\%$ of the variance and the second captures $20.5\%$. In PCA, picking the top $k$ components loses exactly the sum of the discarded eigenvalues, which is why the "explained variance ratio" is computed from eigenvalue ratios to the trace.`,
          "Caveat: the identity requires an orthogonal change of basis. A general invertible P gives P^{-1} Sigma P with the same trace only because similarity also preserves trace, but then the new matrix is not a covariance of a standard rotated coordinate system and does not measure variance."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "No finite matrices satisfy AB - BA = I",
        question: String.raw`Prove that there are no $n\times n$ real matrices with $AB-BA=I$. Give a $2\times2$ example showing a commutator can have trace zero but be nonzero. Why does the position and momentum commutation relation of quantum mechanics escape this argument?`,
        hint: "Take the trace of both sides. Compare with the trace of the identity.",
        answer: [
          String.raw`Take traces: $\operatorname{tr}(AB-BA)=\operatorname{tr}(AB)-\operatorname{tr}(BA)=0$ by the cyclic property. But $\operatorname{tr}(I_n)=n\neq0$. So $AB-BA=I$ is impossible in any finite dimension (over any field of characteristic zero).`,
          String.raw`Every commutator has trace zero. Example: $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$ give $AB=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ and $BA=\begin{pmatrix}0&0\\0&1\end{pmatrix}$, so $AB-BA=\operatorname{diag}(1,-1)$ with trace $0$. The commutator is nonzero but traceless, as predicted.`,
          String.raw`The position and momentum operators satisfy $[x,p]=i\hbar I$. They must act on an infinite-dimensional space, where the trace is not defined for all operators, and the step $\operatorname{tr}(AB)=\operatorname{tr}(BA)$ fails. Concretely, on polynomials $x$ (multiplication) and $\frac{d}{dx}$ satisfy $\frac{d}{dx}x-x\frac{d}{dx}=I$.`,
          "The same argument is a quick sanity check in other settings: any claimed identity that equates a commutator to a multiple of the identity forces infinite dimension. It also shows why the trace of a Lie algebra element of a finite-dimensional matrix group, such as the special linear group, is zero."
        ]
      }
    ]
  },
  "c:change-of-basis": {
    intro: "Changing basis rewrites the same vector or transformation using new axes. Put the new basis vectors in the columns of P using old coordinates. Then P converts new coordinates to old, and its inverse converts back.",
    formula: String.raw`[x]_{\rm old}=P[x]_{\rm new},\qquad [A]_{\rm new}=P^{-1}[A]_{\rm old}P`,
    visual: {kind:"flow",steps:["Convert new input to old coordinates with P","Apply the old matrix A","Convert old output back with inverse P"],caption:"The transformation is the same throughout; only its coordinate description changes."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Diagonalize in a better basis to compute a matrix power",
        problem: String.raw`Let $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$. An interviewer asks you to compute $A^{10}$ without ten multiplications. You are told that $p_1=(1,1)$ and $p_2=(1,-2)$ are special directions. Express $A$ in the basis $\{p_1,p_2\}$ and use that to get $A^{10}$.`,
        steps: [
          String.raw`Apply $A$ to the basis vectors: $Ap_1=(4+1,\,2+3)=(5,5)=5p_1$ and $Ap_2=(4-2,\,2-6)=(2,-4)=2p_2$. Each basis vector is only stretched, so they are eigenvectors with eigenvalues 5 and 2. That is the reason this basis is worth switching to.`,
          String.raw`Put the new basis vectors, written in old coordinates, into the columns of $P=\begin{pmatrix}1&1\\1&-2\end{pmatrix}$. Then $[x]_{\text{old}}=P[x]_{\text{new}}$, and the matrix of the same map in the new basis is $P^{-1}AP$. Here $\det P=-3$, $P^{-1}=\tfrac13\begin{pmatrix}2&1\\1&-1\end{pmatrix}$, and $P^{-1}AP=\operatorname{diag}(5,2)=D$.`,
          String.raw`Powers telescope: $(P^{-1}AP)^{10}=P^{-1}A^{10}P$ because inner factors $PP^{-1}$ cancel. So $A^{10}=PD^{10}P^{-1}$ with $D^{10}=\operatorname{diag}(5^{10},2^{10})=\operatorname{diag}(9{,}765{,}625,\;1{,}024)$.`,
          String.raw`Multiply out: $A^{10}=\tfrac13\begin{pmatrix}2\cdot5^{10}+2^{10}&5^{10}-2^{10}\\2\cdot5^{10}-2\cdot2^{10}&5^{10}+2\cdot2^{10}\end{pmatrix}=\begin{pmatrix}6{,}510{,}758&3{,}254{,}867\\6{,}509{,}734&3{,}255{,}891\end{pmatrix}$.`,
          String.raw`Sanity check: the trace of $A^{10}$ must equal $5^{10}+2^{10}=9{,}766{,}649$, and $6{,}510{,}758+3{,}255{,}891=9{,}766{,}649$. Also $A^{10}\approx5^{10}\begin{pmatrix}2/3&1/3\\2/3&1/3\end{pmatrix}$ because $2^{10}$ is negligible next to $5^{10}$: $9{,}765{,}625\cdot\tfrac23\approx6{,}510{,}417$, close to the exact entry $6{,}510{,}758$.`
        ],
        result: String.raw`$A^{10}=\begin{pmatrix}6510758&3254867\\6509734&3255891\end{pmatrix}$. A change of basis makes the map diagonal, and powers of a diagonal matrix are just powers of its entries. The same trick gives closed forms for Fibonacci-type recurrences, and shows long-run behavior is controlled by the largest eigenvalue.`
      },
      {
        tag: "Real world · portfolio risk",
        title: "Risk in the principal-component basis",
        problem: String.raw`Two assets each have 20% volatility and correlation 0.75, so $\Sigma=\begin{pmatrix}0.04&0.03\\0.03&0.04\end{pmatrix}$. Rewrite the covariance in the basis $\frac1{\sqrt2}(1,1)$ and $\frac1{\sqrt2}(1,-1)$, and use it to compute the risk of the long-only portfolio $(0.5,0.5)$ and of the long-short portfolio $(0.5,-0.5)$.`,
        steps: [
          String.raw`Put the basis vectors in the columns: $P=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$. The columns are orthonormal, so $P^{-1}=P^T$ and the change of basis is a rotation (plus a reflection).`,
          String.raw`Covariances transform as $\Sigma'=P^T\Sigma P$. Using $\Sigma(1,1)=0.07(1,1)$ and $\Sigma(1,-1)=0.01(1,-1)$ gives $\Sigma'=\operatorname{diag}(0.07,\,0.01)$. In this basis the two factors are uncorrelated: the "market" mode has variance 0.07 and the "spread" mode has variance 0.01.`,
          String.raw`Long-only $w=(0.5,0.5)$: its new coordinates are $P^Tw=(0.7071,\,0)$. The variance is $0.07\times0.7071^2=0.035$, which matches the direct calculation $0.25(0.04)+0.25(0.04)+2(0.25)(0.03)=0.035$. The volatility is $\sqrt{0.035}\approx18.7\%$.`,
          String.raw`Long-short $w=(0.5,-0.5)$: new coordinates $(0,\,0.7071)$, variance $0.01\times0.7071^2=0.005$, volatility $\approx7.07\%$. It loads entirely on the low-variance spread mode.`,
          String.raw`In general $w^T\Sigma w=\sum_i\lambda_i\,(w'_i)^2$ with $w'=P^Tw$, so risk becomes a sum over independent components. A manager can see at a glance which factor dominates and hedge it.`
        ],
        result: String.raw`$\Sigma'=\operatorname{diag}(0.07,0.01)$, long-only risk $\approx18.7\%$ and long-short risk $\approx7.1\%$. The numbers are identical in either basis; only the description changes, but in the eigenbasis the correlation structure disappears. This is the idea behind principal-component risk models and factor hedging.`
      }
    ],
    takeaway: "Keep the direction of P explicit. When its columns are the new basis vectors, apply P first to get old coordinates, not its inverse.",
    practice: [
      {
        tag: "Interview · linear algebra",
        title: "Which side does P go on?",
        question: String.raw`The standard-basis map is $A=\operatorname{diag}(2,3)$. The new basis is $b_1=(1,0)$, $b_2=(2,1)$. Find the matrix of the map in the new basis, and show that the tempting formula $PAP^{-1}$ gives the wrong answer. Verify directly by applying the map to $b_2$.`,
        hint: "Columns of P are the new basis vectors in old coordinates, so P converts new coordinates to old. Apply the map to b2 and write the result in the new basis.",
        answer: [
          String.raw`$P=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ and $P^{-1}=\begin{pmatrix}1&-2\\0&1\end{pmatrix}$. The correct formula is $[A]_{\text{new}}=P^{-1}AP$: convert new input to old with $P$, apply $A$, convert the output back with $P^{-1}$.`,
          String.raw`$AP=\begin{pmatrix}2&4\\0&3\end{pmatrix}$, so $P^{-1}AP=\begin{pmatrix}1&-2\\0&1\end{pmatrix}\begin{pmatrix}2&4\\0&3\end{pmatrix}=\begin{pmatrix}2&-2\\0&3\end{pmatrix}$.`,
          "Direct check: $Ab_2=(4,3)$. Write it in the new basis: $(4,3)=c_1(1,0)+c_2(2,1)$ gives $c_2=3$ and $c_1=4-6=-2$. So column 2 should be $(-2,3)$, which matches.",
          String.raw`The wrong order gives $PAP^{-1}=\begin{pmatrix}2&2\\0&3\end{pmatrix}$, which has the sign of the off-diagonal entry flipped and fails the check on $b_2$. It would be correct if the columns of $P$ were the old basis written in new coordinates.`,
          "Memory aid: the matrix whose columns are the new basis vectors takes new coordinates to old. Read P inverse A P right to left as new to old, apply A, old to new. Note that the diagonal entries 2 and 3 survived because similar matrices share eigenvalues."
        ]
      },
      {
        tag: "Real world · transformer models",
        title: "Rotating a head's basis leaves attention unchanged",
        question: String.raw`In one attention head, scores are $s=(xW_Q)(yW_K)^T$. Show that replacing $W_Q\to W_QR$ and $W_K\to W_KR$ with any orthogonal $R$ leaves every score unchanged. Check with $x=(1,2)$, $y=(3,1)$, $W_Q=W_K=I$ and a quarter-turn $R$. How many redundant parameters per head does this create for head dimension 64, and what does it imply for comparing weights between trained models?`,
        hint: "Expand the new score and use R R^T = I. The set of orthogonal d by d matrices has d(d-1)/2 free parameters.",
        answer: [
          String.raw`New score: $(xW_QR)(yW_KR)^T=xW_QR\,R^TW_K^Ty^T=xW_Q(RR^T)W_K^Ty^T=xW_QW_K^Ty^T$, which is the old score. Only the product $W_QW_K^T$ matters, and a change of basis within the head space cancels.`,
          String.raw`Numerical check with $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$: $xR=(1,2)R=(2,-1)$ and $yR=(3,1)R=(1,-3)$. Then $(2,-1)\cdot(1,-3)=2+3=5$, which equals the original $x\cdot y=3+2=5$.`,
          String.raw`The group of orthogonal $d\times d$ matrices has dimension $d(d-1)/2$. For $d=64$ that is $64\cdot63/2=2016$ redundant degrees of freedom per head. Different training runs can land on different, functionally identical points related by such a rotation.`,
          "Implication: raw weight matrices of two networks that compute the same function can look completely different. Comparing weights, averaging models, or measuring similarity needs to account for this symmetry (alignment methods or basis-invariant metrics). Rotary position embeddings restrict the symmetry to rotations that commute with the positional rotation, a much smaller set.",
          "The identical argument explains why attention layers can be reparameterized or compressed (for example, folding W_Q W_K transpose into one matrix) without changing outputs."
        ]
      },
      {
        tag: "Interview · linear algebra",
        title: "Same eigenvalues, trace and determinant, yet not similar",
        question: String.raw`Let $A=\begin{pmatrix}2&0\\0&2\end{pmatrix}$ and $B=\begin{pmatrix}2&1\\0&2\end{pmatrix}$. Show they have the same characteristic polynomial, trace and determinant, but are not similar. What distinguishes them, and how does it show up in $B^k$?`,
        hint: "Compute P^{-1}(2I)P for any invertible P. Then compare rank(A - 2I) and rank(B - 2I).",
        answer: [
          String.raw`Both have characteristic polynomial $(\lambda-2)^2$, trace 4 and determinant 4.`,
          String.raw`For any invertible $P$, $P^{-1}(2I)P=2P^{-1}P=2I\neq B$. So $2I$ is similar only to itself, and $B$ is not similar to $A$.`,
          String.raw`The invariant that separates them is the dimension of the eigenspace: $\operatorname{rank}(A-2I)=0$ gives a 2-dimensional eigenspace, but $\operatorname{rank}(B-2I)=1$ gives only 1 independent eigenvector. $B$ is a Jordan block and is not diagonalizable.`,
          String.raw`Powers show the difference: $A^k=2^kI$, while $B^k=\begin{pmatrix}2^k&k2^{k-1}\\0&2^k\end{pmatrix}$. For $k=10$, $B^{10}=\begin{pmatrix}1024&5120\\0&1024\end{pmatrix}$. The extra factor $k$ is polynomial growth on top of the exponential.`,
          "Consequence for dynamics: a linear recurrence or RNN with a repeated eigenvalue can be non-diagonalizable and grow like k times lambda^k, even though all eigenvalues have the same magnitude. Eigenvalues alone do not determine similarity or transient behavior; you also need the eigenspace dimensions (the Jordan structure)."
        ]
      }
    ]
  },
  "c:broadcasting-and-batched-matrix-operations": {
    intro: "A batch is a stack of arrays processed with the same operation. For NumPy matmul with arrays of two or more axes, the last two axes are matrix rows and columns. Earlier axes are batch axes. Broadcasting matches them from the right, allowing equal sizes or size one, without requiring you to tile the inputs yourself.",
    formula: String.raw`(\ldots,m,k)\ @\ (\ldots,k,n)\ \longrightarrow\ (\text{broadcast batch shape},m,n)`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "All pairwise distances without a Python loop, and without a 51 GB tensor",
        problem: String.raw`Given $X$ of shape $(N,d)$ and $Y$ of shape $(M,d)$, compute all $N\times M$ Euclidean distances. With $N=M=10{,}000$ and $d=128$ in float32, compare the naive broadcast $X[:,\text{None},:]-Y[\text{None},:,:]$ with a matrix-multiplication formulation, in memory and in operation count. What numerical pitfall does the second version have?`,
        steps: [
          "Broadcasting aligns shapes from the right: $(N,1,d)$ minus $(1,M,d)$ gives $(N,M,d)$, since each axis must be equal or 1. Squaring and summing over the last axis yields an $(N,M)$ array. It is correct and loop free.",
          String.raw`Memory of the intermediate $(N,M,d)$ tensor: $10^4\cdot10^4\cdot128\cdot4$ bytes $=5.12\times10^{10}$ bytes, about 51 GB. The output alone is only $10^4\cdot10^4\cdot4=400$ MB. Vectorizing without thinking about intermediates turns a 400 MB problem into a 51 GB one.`,
          String.raw`Use the expansion $\|x-y\|^2=\|x\|^2+\|y\|^2-2\,x\cdot y$. Compute the row norms (shapes $(N,)$ and $(M,)$) and the cross term as one matrix product $XY^T$ of shape $(N,M)$. Combine by broadcasting $(N,1)+(1,M)-2\,(N,M)$. Memory is only the $(N,M)$ result, 400 MB.`,
          String.raw`Operations: the matmul costs $2NMd=2\times10^4\times10^4\times128=2.56\times10^{10}$ flops, which a GPU or a tuned BLAS runs at near peak speed. The naive version does comparable arithmetic but is limited by memory traffic over the 51 GB tensor.`,
          String.raw`Pitfall: when $x\approx y$ the three terms nearly cancel, and rounding can make the computed squared distance slightly negative, so the square root returns NaN. Clip with $\max(\cdot,0)$ before the root. Float32 also loses digits when the norms are large compared with the true distance. On small test data (shapes $5\times3$ and $4\times3$ in float64) both methods agreed to $4\times10^{-16}$.`
        ],
        result: String.raw`Use norms plus one matmul: about 400 MB of memory and $2.56\times10^{10}$ flops, instead of a 51 GB intermediate. In production you would also process $X$ in row blocks. The general lesson is that broadcasting is semantic sugar, not a memory optimization: always compute the shape and size of the intermediate that it creates.`
      },
      {
        tag: "Real world · LLM inference",
        title: "Shapes, memory and FLOPs of batched multi-head attention scores",
        problem: "A decoder processes a batch of 4 sequences of 1024 tokens with 32 heads of dimension 128. The queries and keys have shape $(B,H,T,d_k)=(4,32,1024,128)$. Give the shape of the score tensor $QK^T$, its size in fp16, the number of flops for this product, and explain how a causal mask of shape $(1,1,T,T)$ is applied.",
        steps: [
          String.raw`A batched matmul treats the last two axes as matrices and all earlier axes as batch axes. $Q$ is $(4,32,1024,128)$ and $K^T$ (transposing the last two axes of $K$) is $(4,32,128,1024)$. The inner dimension $128$ matches, so the result has shape $(4,32,1024,1024)$: one $1024\times1024$ score matrix per sequence and head, $4\times32=128$ matrices in all.`,
          String.raw`Size: $4\cdot32\cdot1024\cdot1024=134{,}217{,}728$ scores. In fp16 (2 bytes each) that is $268$ MB (exactly 256 MiB) for one layer, before softmax creates a second copy.`,
          String.raw`FLOPs: each score is a dot product of length 128 (128 multiplies and 128 adds), so the total is $2\cdot B\cdot H\cdot T^2\cdot d_k=2\cdot4\cdot32\cdot1024^2\cdot128\approx3.44\times10^{10}$. The product of the weights by $V$ costs the same again, about $6.9\times10^{10}$ per layer for attention matmuls.`,
          "Masking: a mask of shape $(1,1,T,T)$ is broadcast against $(4,32,T,T)$. Axes of size 1 are stretched (with stride 0 in NumPy or PyTorch), so no copy of the mask is made. The mask is added (or applied with a where) before softmax, which then runs over the last axis.",
          "Scaling: memory and compute for the score tensor grow as $T^2$. Doubling the context to 2048 multiplies the score tensor by 4, to about 1.07 GB. This quadratic cost is why fused kernels such as FlashAttention never materialize the full tensor."
        ],
        result: String.raw`Scores have shape $(4,32,1024,1024)$, about 268 MB in fp16 per layer, and the product costs about $3.4\times10^{10}$ flops. Broadcasting rules (match from the right, stretch size-1 axes) explain how the mask is applied for free, while the $T^2$ memory explains why attention is the bottleneck at long context.`
      }
    ],
    takeaway: "Only leading batch axes broadcast in a matrix product. The inner matrix dimensions must match exactly; elementwise multiply uses different rules.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Predict the shape, then find the silent bug",
        question: "What are the broadcast results of shapes $(8,1,6,1)$ with $(7,1,5)$, $(3,4)$ with $(4,)$, $(3,4)$ with $(3,1)$, and $(3,4)$ with $(3,)$? Then explain why subtracting predictions of shape $(N,1)$ from targets of shape $(N,)$ gives a silent bug, and quantify the damage for $N=50{,}000$.",
        hint: "Align the shapes from the right and pad the shorter shape with ones on the left. Each aligned pair must be equal or contain a 1.",
        answer: [
          "$(8,1,6,1)$ and $(7,1,5)$: pad to $(1,7,1,5)$. Aligned pairs are $(8,1)$, $(1,7)$, $(6,1)$, $(1,5)$, so the result is $(8,7,6,5)$.",
          "$(3,4)$ with $(4,)$ gives $(3,4)$ (row vector repeated for each row). $(3,4)$ with $(3,1)$ gives $(3,4)$ (column stretched across columns). $(3,4)$ with $(3,)$ fails: padded to $(1,3)$ it compares 4 with 3, which are neither equal nor 1, so NumPy raises an error.",
          String.raw`Silent bug: targets $y$ with shape $(N,)$ minus predictions $\hat y$ with shape $(N,1)$ pads $y$ to $(1,N)$ and broadcasts against $(N,1)$, producing an $(N,N)$ matrix of all pairwise differences $y_j-\hat y_i$. No error is raised.`,
          String.raw`For $N=50{,}000$ the matrix has $2.5\times10^9$ entries, about 10 GB in float32, so it either exhausts memory or runs slowly. If it fits (say $N=5$), the mean squared error computed from it is not the intended value, because it averages over all $N^2$ pairs rather than the $N$ matching pairs, with no warning.`,
          "Defenses: assert shapes at function boundaries, keep a convention (always column vectors or always flat vectors), use named-axis or typed tensor libraries, and write the shape of every tensor in comments or docstrings."
        ]
      },
      {
        tag: "Real world · classification at scale",
        title: "Batched softmax: keepdims and the max-subtraction trick",
        question: "A batch of $B$ logit rows has shape $(B,C)$. Why must softmax subtract the row max, and why must the max and the sum be computed with keepdims? For the row $(1000,1001,1002)$, compute the stable softmax by hand. What goes wrong if $B=C$ and you forget keepdims?",
        hint: "Softmax is unchanged when you subtract a constant from a row. Think about what exp(1000) is in float64, and what shape the row maximum has without keepdims.",
        answer: [
          String.raw`$e^{1000}$ overflows to infinity in float64, and $e^{89}$ already overflows float32. A naive softmax returns $\infty/\infty=\text{NaN}$. Softmax is shift invariant, $\text{softmax}(z)=\text{softmax}(z-c)$, so subtract the row maximum to make the largest exponent 0.`,
          String.raw`For $(1000,1001,1002)$ the shifted row is $(-2,-1,0)$, giving exponentials $(0.1353,\,0.3679,\,1)$ with sum $1.5032$. The softmax is $(0.0900,\,0.2447,\,0.6652)$, which sums to 1.`,
          String.raw`With batches, $z.\max(\text{axis}=-1)$ has shape $(B,)$. Subtracting it from $(B,C)$ aligns $(B,)$ with the last axis $C$ and, if $B\neq C$, raises a shape error. With keepdims the max has shape $(B,1)$, which broadcasts across each row as intended. The same applies to the denominator, $\sum e^{z}$ with keepdims.`,
          "If $B=C$ and keepdims is forgotten, the shapes line up and no error is raised, but the shift is applied per column instead of per row, so each row is shifted by the wrong values. Overflow may still occur and the probabilities are computed from mismatched shifts. Tests with square batches can hide this bug.",
          "In practice use the library softmax (it handles axes and stability) and for training use the fused log-softmax plus negative log likelihood loss, which also avoids taking the log of a tiny probability."
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "matmul versus dot on 3D arrays, and mismatched batch dimensions",
        question: "Let $A$ have shape $(2,3,4)$ and $B$ have shape $(2,4,5)$. What shapes do np.matmul and np.dot return? Which one is the batched product? Then, for $A$ of shape $(5,1,3,4)$ and $B$ of shape $(6,4,2)$, give the shape of A @ B and the number of multiply-adds.",
        hint: "matmul broadcasts leading batch axes. dot sums over the last axis of A and the second-to-last axis of B and takes all combinations of the remaining axes.",
        answer: [
          String.raw`np.matmul(A, B) treats the leading axis as a batch: it multiplies the matching pairs $A[i]\,B[i]$ and returns shape $(2,3,5)$. This is the product you almost always want.`,
          "np.dot(A, B) sums over the last axis of $A$ and the second-to-last axis of $B$, and keeps all other axes of both: the result has shape $(2,3,2,5)$, containing the products of every $A[i]$ with every $B[j]$. Only the entries with $i=j$ are the batched answer, so half of the work and memory is wasted, and the shape is wrong for downstream code.",
          String.raw`For $A$ of shape $(5,1,3,4)$ and $B$ of shape $(6,4,2)$: the matrix parts are $(3,4)\times(4,2)\to(3,2)$. The batch shapes $(5,1)$ and $(6,)$ pad to $(5,1)$ and $(1,6)$ and broadcast to $(5,6)$. The result is $(5,6,3,2)$.`,
          String.raw`The work is $5\cdot6$ batch pairs times $3\cdot4\cdot2=24$ multiply-adds each, total $720$. A common mistake is to count only $5\cdot3\cdot4\cdot2=120$ because $A$ has only 5 distinct batch entries; but each of the 30 pairs is a separate matrix product.`,
          "Practical takeaway: use matmul (the @ operator) or einsum with explicit subscripts for batched products, and treat dot on arrays with more than two dimensions as a red flag in review."
        ]
      }
    ]
  },
  "c:orthogonal-and-orthonormal-bases": {
    intro: "In an orthogonal basis, distinct basis vectors are perpendicular. In an orthonormal basis, they also have length one. Dotting a vector with a unit basis vector picks out that coordinate because the other basis vectors contribute zero.",
    formula: String.raw`q_i^Tq_j=\begin{cases}1&i=j\\0&i\ne j\end{cases},\qquad x=\sum_i c_iq_i\ \Longrightarrow\ c_i=q_i^Tx`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Coordinates in an orthogonal (not orthonormal) basis without solving a system",
        problem: "An interviewer gives you the mutually perpendicular vectors $v_1=(1,2,2)$, $v_2=(2,1,-2)$, $v_3=(2,-2,1)$ and the vector $x=(1,2,3)$. \"Find the coordinates of $x$ in this basis without solving a linear system, then prove your answer is right two different ways. Where do candidates usually slip?\"",
        steps: [
          String.raw`Confirm the basis first. $v_1\cdot v_2=2+2-4=0$, $v_1\cdot v_3=2-4+2=0$, $v_2\cdot v_3=4-2-2=0$. Each vector has squared length $9$. Nonzero, mutually orthogonal vectors are linearly independent (dot a vanishing combination with each $v_j$), so three of them form a basis of $\mathbb R^3$.`,
          String.raw`Write $x=\sum_j c_jv_j$ and dot both sides with $v_i$. Every cross term $v_i\cdot v_j$ with $j\ne i$ is zero, so $v_i\cdot x=c_i\,(v_i\cdot v_i)$ and $$c_i=\frac{v_i^Tx}{v_i^Tv_i}.$$ This is the whole trick: orthogonality turns a $3\times3$ solve into three independent divisions.`,
          String.raw`Compute the dot products: $v_1\cdot x=1+4+6=11$, $v_2\cdot x=2+2-6=-2$, $v_3\cdot x=2-4+3=1$. Divide by $9$: $c=(11/9,\,-2/9,\,1/9)\approx(1.222,\,-0.222,\,0.111)$.`,
          String.raw`Check 1, rebuild $x$: $\tfrac{11}{9}(1,2,2)-\tfrac29(2,1,-2)+\tfrac19(2,-2,1)=\tfrac19(11-4+2,\;22-2-2,\;22+4+1)=\tfrac19(9,18,27)=(1,2,3)$.`,
          String.raw`Check 2, the length identity (Parseval for an orthogonal basis): $\|x\|^2=\sum_i c_i^2\|v_i\|^2=9\cdot\frac{121+4+1}{81}=\frac{126}{9}=14=1+4+9$.`,
          String.raw`The usual slip is to use the raw dot products $(11,-2,1)$ as coordinates. That is only valid for unit vectors. Here it would rebuild $\sum_i(v_i\cdot x)v_i=9x=(9,18,27)$, off by exactly $\|v_i\|^2=9$. With the orthonormal basis $q_i=v_i/3$ the coordinates are $(11/3,-2/3,1/3)$ and no division is needed.`
        ],
        result: "The coordinates are $(11/9,-2/9,1/9)$. In an orthogonal basis divide each dot product by $v_i^Tv_i$; in an orthonormal basis the dot product is already the coordinate. Both checks (reconstruction and squared lengths summing to $14$) pass, and the same idea is why QR, PCA and Fourier coefficients cost only dot products."
      },
      {
        tag: "Real world · signal compression",
        title: "Compress four latency readings in the Haar basis",
        problem: String.raw`A monitoring service stores windows of four consecutive latency averages in milliseconds, here $x=(4,2,5,5)$. To save space it keeps only the largest coefficients in the orthonormal Haar basis $h_0=\tfrac12(1,1,1,1)$, $h_1=\tfrac12(1,1,-1,-1)$, $h_2=\tfrac1{\sqrt2}(1,-1,0,0)$, $h_3=\tfrac1{\sqrt2}(0,0,1,-1)$. Compute the coefficients, the energy each carries, and the error if the two smallest are dropped.`,
        steps: [
          String.raw`The basis is orthonormal: each vector has unit length (for example $\|h_2\|^2=\tfrac12+\tfrac12=1$) and the dot products vanish (for example $h_0\cdot h_1=\tfrac14(1+1-1-1)=0$). So each coefficient is simply $c_i=h_i^Tx$.`,
          String.raw`$c_0=\tfrac12(4+2+5+5)=8$, $c_1=\tfrac12(4+2-5-5)=-2$, $c_2=\tfrac1{\sqrt2}(4-2)=\sqrt2\approx1.414$, $c_3=\tfrac1{\sqrt2}(5-5)=0$. Read them as: overall level, first half versus second half, and the two within-half differences.`,
          String.raw`Parseval check: $\sum c_i^2=64+4+2+0=70$ and $\|x\|^2=16+4+25+25=70$. The transform loses no information and no energy, because the matrix of basis vectors is orthogonal.`,
          String.raw`Drop $c_2$ and $c_3$ and rebuild from the first two terms: $c_0h_0=8\cdot\tfrac12(1,1,1,1)=(4,4,4,4)$ and $c_1h_1=-2\cdot\tfrac12(1,1,-1,-1)=(-1,-1,1,1)$. Their sum is $\hat x=(3,3,5,5)$.`,
          String.raw`The error vector is $x-\hat x=(1,-1,0,0)$ with squared norm $2$. This equals the dropped energy $c_2^2+c_3^2=2+0$, exactly as Parseval predicts, so the relative squared error is $2/70\approx2.9\%$ without ever reconstructing.`
        ],
        result: String.raw`Keep $(c_0,c_1)=(8,-2)$ and store the window as $(3,3,5,5)$, a 2-for-4 reduction at about $2.9\%$ squared error. Because the basis is orthonormal, the error is just the sum of the squares of the discarded coefficients, so "keep the largest coefficients" is provably the best choice for any fixed budget.`
      }
    ],
    takeaway: "With an orthogonal but non-unit basis vector $v_i$, divide the dot product by $v_i^Tv_i$ to get the coordinate.",
    practice: [
      {
        tag: "Interview · data science",
        title: "How much of a vector can a missing direction hold?",
        question: String.raw`In $\mathbb R^5$ let $q_1,q_2$ be orthonormal. A vector $x$ has $\|x\|=5$, $x\cdot q_1=3$ and $x\cdot q_2=2$. (a) How much squared length lies outside $\operatorname{span}(q_1,q_2)$? (b) What is the largest possible $|x\cdot u|$ for a unit vector $u$ perpendicular to both $q_1$ and $q_2$? (c) Could a third orthonormal vector $q_3$ give $x\cdot q_3=4$?`,
        hint: "Pythagoras: split $x$ into its part in the span and a residual, then apply Cauchy-Schwarz to the residual.",
        answer: [
          String.raw`Write $x=3q_1+2q_2+r$ with $r\perp q_1,q_2$. Then $\|x\|^2=3^2+2^2+\|r\|^2$, so $\|r\|^2=25-9-4=12$. This is Bessel's inequality with the gap made explicit.`,
          String.raw`For any unit $u\perp q_1,q_2$, $u\cdot x=u\cdot r$ because the span part is perpendicular to $u$. Cauchy-Schwarz gives $|u\cdot x|\le\|r\|=\sqrt{12}\approx3.464$, with equality for $u=r/\|r\|$.`,
          String.raw`Part (c): $4>3.464$ (equivalently $16>12$), so it is impossible. Any orthonormal extension must satisfy $9+4+(x\cdot q_3)^2\le25$.`,
          "Trap: people check only that the first two coordinates are consistent with the length and forget that every added orthonormal coordinate spends part of a fixed budget. The same bookkeeping is the energy accounting behind PCA's explained-variance ratio."
        ]
      },
      {
        tag: "Real world · LLM quantization",
        title: "Rotate away an outlier before quantizing",
        question: String.raw`An activation vector $x=(1,-1,0,8)$ has one outlier, which forces a symmetric int4 quantizer (levels $-7,\dots,7$) to use step $\max|x_i|/7$. Apply the orthogonal Hadamard transform $H=\tfrac12\begin{pmatrix}1&1&1&1\\1&-1&1&-1\\1&1&-1&-1\\1&-1&-1&1\end{pmatrix}$. How do the largest entry, the norm and the quantization step change, and why is this allowed?`,
        hint: String.raw`Compute $Hx$, then compare $\|Hx\|$ with $\|x\|$ and think about what happens to $w^Tx$ if the weights are rotated too.`,
        answer: [
          String.raw`The coordinates of $x$ in the rows of $H$ are $\tfrac12(1-1+0+8)=4$, $\tfrac12(1+1+0-8)=-3$, $\tfrac12(1-1-0-8)=-4$, $\tfrac12(1+1-0+8)=5$, so $Hx=(4,-3,-4,5)$.`,
          String.raw`The norm is unchanged: $4^2+3^2+4^2+5^2=66=1+1+0+64$. The maximum entry falls from $8$ to $5$, so the quantization step falls from $8/7\approx1.143$ to $5/7\approx0.714$, about $37\%$ finer for the same bit width.`,
          "Why it is legal: $H$ is symmetric and orthogonal, so $H^TH=I$ and $(Hw)^T(Hx)=w^Tx$. Rotate the weights by the same $H$ (often folded into the adjacent weight matrix offline) and the layer output is exactly preserved before quantization error.",
          String.raw`The outlier energy is spread out: the ratio of the max entry to the norm drops from $8/\sqrt{66}\approx0.985$ to $5/\sqrt{66}\approx0.615$. This is the idea behind rotation-based quantization for large language models. The trap is rotating only the activations and forgetting the weights.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "How many nearly orthogonal directions fit in a vector space?",
        question: String.raw`(a) Prove that at most $d$ nonzero vectors in $\mathbb R^d$ can be mutually orthogonal. (b) For two independent random unit vectors in $\mathbb R^{1000}$, what are the typical size and spread of their cosine? (c) Why does this let a model store far more than 1000 features in a 1000-dimensional embedding, and what is the price?`,
        hint: "For (a) dot a vanishing linear combination with each vector. For (b) the cosine of a random unit vector with a fixed one has variance $1/d$.",
        answer: [
          String.raw`(a) Suppose $\sum_i a_iv_i=0$ with the $v_i$ nonzero and mutually orthogonal. Dot with $v_j$: $a_j\|v_j\|^2=0$, so every $a_j=0$. The vectors are linearly independent, hence at most $d$ of them exist.`,
          String.raw`(b) For independent random unit vectors in $\mathbb R^d$ the cosine has mean $0$ and variance $1/d$, so its standard deviation is $1/\sqrt{1000}\approx0.0316$. In a simulation of 200 such vectors in $\mathbb R^{1000}$ the sample standard deviation was $0.0316$ and the largest $|\cos|$ over $19{,}900$ pairs was about $0.124$, close to the extreme-value estimate $\sqrt{2\ln 19900/1000}\approx0.141$.`,
          String.raw`(c) Exact orthogonality caps the count at $d$, but allowing interference of size $\varepsilon$ the number of unit vectors with all pairwise $|\cos|\le\varepsilon$ grows exponentially in $\varepsilon^2d$. With $\varepsilon\approx0.1$ and $d=1000$ that is room for many thousands of directions.`,
          "The price is interference: reading out one feature with a dot product also picks up small contributions from the others. This works well only when features are sparse (rarely active together), which is the superposition picture used to explain how networks pack many concepts into few dimensions."
        ]
      }
    ]
  },
  "c:orthogonal-matrices": {
    intro: "A real square matrix is orthogonal when its columns form an orthonormal basis. Applying it preserves lengths and dot products, so it preserves angles as well. Rotations and reflections are examples.",
    formula: String.raw`Q^TQ=I,\qquad Q^{-1}=Q^T,\qquad (Qu)^T(Qv)=u^Tv,\qquad \|Qx\|_2=\|x\|_2`,
    examples: [
      {
        tag: "Interview · AI research",
        title: "Why orthogonal weights keep deep signals from exploding or vanishing",
        problem: String.raw`Show that an orthogonal matrix $Q$ preserves lengths and angles. Then consider a 50-layer linear network $h_{50}=W_{50}\cdots W_1x$ and compare three choices: $W_i=Q_i$, $W_i=1.05\,Q_i$ and $W_i=0.95\,Q_i$ with each $Q_i$ orthogonal. What happens to the forward signal and to the backpropagated gradient?`,
        steps: [
          String.raw`Length: $\|Qx\|^2=(Qx)^T(Qx)=x^TQ^TQx=x^Tx=\|x\|^2$. Angle: $(Qu)^T(Qv)=u^TQ^TQv=u^Tv$, so dot products, and therefore angles, are preserved.`,
          String.raw`A product of orthogonal matrices is orthogonal: $(Q_2Q_1)^T(Q_2Q_1)=Q_1^TQ_2^TQ_2Q_1=Q_1^TQ_1=I$. So the whole 50-layer product $M=Q_{50}\cdots Q_1$ has every singular value exactly $1$.`,
          String.raw`Forward pass: $\|h_{50}\|=\|x\|$ for any input. Backward pass: the gradient is $\nabla_xL=M^T\nabla_{h_{50}}L$, and $M^T$ is also orthogonal, so $\|\nabla_xL\|=\|\nabla_{h_{50}}L\|$. Nothing explodes or vanishes in either direction.`,
          String.raw`With the scaled choice $W_i=1.05\,Q_i$, each layer multiplies every length by exactly $1.05$ (since $\|1.05Qx\|=1.05\|x\|$), so the signal and gradient scale by $1.05^{50}\approx11.5$. With $0.95\,Q_i$ they scale by $0.95^{50}\approx0.077$. At depth $100$ the factors are $1.05^{100}\approx131.5$ and $0.95^{100}\approx0.0059$.`,
          "Sanity check: a 5% mismatch per layer is invisible in a single layer yet compounds geometrically, which is the exploding/vanishing problem in its cleanest form. Real networks add nonlinearities, so initialization uses an orthogonal $Q$ times a gain chosen to offset the average shrinkage of the activation."
        ],
        result: String.raw`Orthogonal layers are exact isometries, so forward and backward norms are preserved at any depth. A layer gain of $g\ne1$ gives $g^{L}$ growth or decay, which is why orthogonal initialization (and orthogonal or unitary recurrent weights) stabilizes very deep and very long-sequence models.`
      },
      {
        tag: "Real world · numerical linear algebra",
        title: "Build the Householder reflector that zeroes a column entry",
        problem: "A QR routine must zero the second entry of the column $x=(3,4)$ using an orthogonal transformation that is cheap to apply and does not amplify rounding errors. Construct the Householder reflector $H$ that maps $x$ to a multiple of $e_1$, verify it is orthogonal, and explain how it is applied in practice.",
        steps: [
          String.raw`An orthogonal map preserves length, so the image of $x$ must have norm $\|x\|=5$. The only multiples of $e_1$ of that length are $\pm(5,0)$. Choose $(5,0)$.`,
          String.raw`Take the reflection vector $v=x-\|x\|e_1=(3-5,\,4)=(-2,4)$, so $v^Tv=20$. The reflector is $H=I-2\dfrac{vv^T}{v^Tv}$ with $vv^T=\begin{pmatrix}4&-8\\-8&16\end{pmatrix}$, giving $$H=I-\tfrac1{10}\begin{pmatrix}4&-8\\-8&16\end{pmatrix}=\begin{pmatrix}0.6&0.8\\0.8&-0.6\end{pmatrix}.$$`,
          String.raw`Check the action: $Hx=(0.6\cdot3+0.8\cdot4,\;0.8\cdot3-0.6\cdot4)=(5,0)$, which is exactly the target, so the first column of the matrix is now triangular.`,
          String.raw`Check orthogonality: $H^T=H$ and $H^TH=H^2=\begin{pmatrix}0.36+0.64&0.48-0.48\\0.48-0.48&0.64+0.36\end{pmatrix}=I$. The determinant is $-0.36-0.64=-1$, so $H$ is a reflection (across the line perpendicular to $v$), not a rotation.`,
          String.raw`In practice nobody forms $H$. Apply it as $Hy=y-2v\,\dfrac{v^Ty}{v^Tv}$, which costs one dot product and one update. Libraries pick the sign $v=x+\operatorname{sign}(x_1)\|x\|e_1$ so that no cancellation occurs; with $x=(1,10^{-8})$ the naive choice computes $1-\|x\|\approx-5\times10^{-17}$ and loses all digits.`
        ],
        result: String.raw`$H=\begin{pmatrix}0.6&0.8\\0.8&-0.6\end{pmatrix}$ sends $(3,4)$ to $(5,0)$. Because every step of Householder QR applies an exactly orthogonal map, errors are not amplified (the method is backward stable), which is why LAPACK and NumPy use it for QR and least squares.`
      }
    ],
    takeaway: "A tall matrix can have orthonormal columns and preserve input lengths, but it is not a square orthogonal matrix and its transpose is only a left inverse.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Eigenvalues and determinant of an orthogonal matrix",
        question: String.raw`Let $Q$ be a real orthogonal matrix. (a) Show $\det Q=\pm1$. (b) Show every eigenvalue, real or complex, has modulus 1. (c) Explain why a real $3\times3$ orthogonal matrix with $\det Q=+1$ always has a fixed axis, and why this fails in $2$ dimensions.`,
        hint: String.raw`Take determinants of $Q^TQ=I$. For eigenvalues use $\|Qv\|=\|v\|$ with a complex eigenvector. For (c) count complex-conjugate pairs.`,
        answer: [
          String.raw`(a) $1=\det I=\det(Q^TQ)=\det(Q)^2$, so $\det Q=\pm1$.`,
          String.raw`(b) If $Qv=\lambda v$ with $v\in\mathbb C^n$ nonzero, then $\|v\|=\|Qv\|=|\lambda|\,\|v\|$ (the Euclidean norm of a complex vector is also preserved because $Q$ is real and $\bar v^TQ^TQv=\bar v^Tv$). Hence $|\lambda|=1$; real eigenvalues are $\pm1$.`,
          String.raw`(c) The eigenvalues of a real matrix come in conjugate pairs, so a $3\times3$ matrix has at least one real eigenvalue, which is $\pm1$. The product of all three is $\det Q=1$. The possibilities are $\{1,e^{i\theta},e^{-i\theta}\}$, $\{1,1,1\}$ or $\{1,-1,-1\}$, and each contains the eigenvalue $+1$. Its eigenvector is the rotation axis (Euler's rotation theorem).`,
          String.raw`In $2$ dimensions a rotation by $\theta\ne0,\pi$ has eigenvalues $e^{\pm i\theta}$ and no real eigenvector, so there is no fixed axis. The argument needs an odd dimension: an odd number of eigenvalues cannot all pair off into conjugate pairs.`
        ]
      },
      {
        tag: "Real world · robotics",
        title: "Repair rotation drift with the nearest orthogonal matrix",
        question: String.raw`A gyroscope integrator multiplies a rotation matrix every millisecond. Rounding makes the stored matrix $\tilde R=1.01\begin{pmatrix}0.6&-0.8\\0.8&0.6\end{pmatrix}$ after one update (a 1% scale error). (a) What happens to a lever arm of length 5 after $1000$ such updates if the error recurs each step? (b) Compute the nearest orthogonal matrix to $\tilde R$ using the SVD.`,
        hint: String.raw`Each multiplication scales lengths by the singular values. The nearest orthogonal matrix is $UV^T$ from $\tilde R=U\Sigma V^T$.`,
        answer: [
          String.raw`(a) $\tilde R=1.01R$ with $R$ orthogonal scales every length by $1.01$. After $1000$ updates the factor is $1.01^{1000}\approx2.1\times10^4$, so a lever arm of $5$ becomes about $1.0\times10^5$. Tiny per-step errors become a catastrophic drift.`,
          String.raw`(b) $\tilde R^T\tilde R=1.0201\,I$, so both singular values are $1.01$ and the SVD can be taken with $U=R$, $\Sigma=1.01I$, $V=I$. The nearest orthogonal matrix (in Frobenius norm) is $UV^T=R=\begin{pmatrix}0.6&-0.8\\0.8&0.6\end{pmatrix}$.`,
          String.raw`In general $\Sigma$ measures the drift (singular values far from 1 mean the matrix is no longer a rotation), and replacing $\Sigma$ by $I$ is the orthogonal Procrustes projection. A quaternion-based filter performs the same job by renormalizing to unit length.`,
          "Trap: renormalizing each column separately fixes the lengths but not the angles between columns, so the result can still shear. Re-orthogonalize the whole matrix, or periodically project with the SVD or a Gram-Schmidt pass."
        ]
      },
      {
        tag: "Interview · ML research",
        title: "Norm preservation forces orthogonality, but averaging does not preserve it",
        question: String.raw`(a) Prove that if $\|Ax\|=\|x\|$ for every $x$, then $A$ is orthogonal. (b) Is the average $\tfrac12(Q_1+Q_2)$ of two orthogonal matrices orthogonal? Test with $Q_1=I$ and $Q_2=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ and say what it implies for averaging model weights.`,
        hint: "For (a) the matrix $A^TA-I$ is symmetric and gives a zero quadratic form. Polarization: test $e_i$ and $e_i+e_j$.",
        answer: [
          "(a) The hypothesis says $x^T(A^TA-I)x=0$ for all $x$. Let $M=A^TA-I$, which is symmetric. Taking $x=e_i$ gives $M_{ii}=0$. Taking $x=e_i+e_j$ gives $M_{ii}+2M_{ij}+M_{jj}=0$, so $M_{ij}=0$. Hence $M=0$ and $A^TA=I$.",
          String.raw`(b) The average is $\tfrac12\begin{pmatrix}1&-1\\1&1\end{pmatrix}$. It sends $(1,0)$ to $(0.5,0.5)$ with length $0.707$, so it shrinks lengths by $\cos45^\circ$ and is not orthogonal.`,
          String.raw`The set of orthogonal matrices is a curved manifold, not a convex set: the midpoint of two points on it leaves it. In general $\|\tfrac12(Q_1+Q_2)x\|<\|x\|$ unless $Q_1x=Q_2x$.`,
          "Implication: averaging weights, exponential moving averages and model soups shrink orthogonal layers, so their norm-preserving property is lost. Re-project (polar decomposition or SVD) if exact isometry matters."
        ]
      }
    ]
  },
  "c:projection-onto-a-line-and-a-subspace": {
    intro: "An orthogonal projection replaces a vector by the nearest vector in a subspace. The difference, called the residual, is perpendicular to every vector in the subspace. A matrix whose columns form a basis for the subspace gives a formula for this map.",
    formula: String.raw`P=A(A^TA)^{-1}A^T,\quad P^2=P,\quad A^T(y-Py)=0\qquad(A\text{ has independent columns})`,
    visual: {kind:"plot",x:"First coordinate",y:"Second coordinate",series:[{label:"Projection line",points:[[-0.5,-1],[0,0],[1,2],[1.5,3]]},{label:"Input vector",points:[[0,0],[3,1]]},{label:"Residual segment",points:[[1,2],[3,1]]}],caption:"The residual from (1, 2) to (3, 1) meets the projection line at a right angle."},
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Find the variance-minimizing hedge ratio as a projection",
        problem: String.raw`Over five days the centered daily returns (in percent) of an index and a stock are $m=(2,-1,1,-3,1)$ and $s=(3,-1,2,-4,0)$. You hold the stock and short $\beta$ units of the index to minimize the sum of squares of the hedged returns $s-\beta m$. Find $\beta$, the hedged residual, and the fraction of variance removed. Why is the slope of the reverse regression not $1/\beta$?`,
        steps: [
          String.raw`Minimizing $\|s-\beta m\|^2$ over $\beta$ is the problem of finding the point on the line $\operatorname{span}(m)$ closest to $s$. That point is the orthogonal projection, and the residual must satisfy $m^T(s-\beta m)=0$, which gives $\beta=\dfrac{m^Ts}{m^Tm}$.`,
          String.raw`Dot products: $m\cdot s=6+1+2+12+0=21$, $m\cdot m=4+1+1+9+1=16$, $s\cdot s=9+1+4+16+0=30$. So $\beta=21/16=1.3125$.`,
          String.raw`Residual: $r=s-\beta m=(0.375,\,0.3125,\,0.6875,\,-0.0625,\,-1.3125)$. Check orthogonality: $r\cdot m=0.75-0.3125+0.6875+0.1875-1.3125=0$. The residuals also sum to $0$ because both series are centered.`,
          String.raw`Pythagoras: $\|s\|^2=\|\beta m\|^2+\|r\|^2$, with $\|\beta m\|^2=21^2/16=27.5625$ and $\|r\|^2=30-27.5625=2.4375$. The hedge removes $27.5625/30=91.9\%$ of the squared return, and the hedged position has $\sqrt{2.4375/30}\approx28.5\%$ of the original volatility.`,
          String.raw`Reverse regression of $m$ on $s$ has slope $m\cdot s/s\cdot s=21/30=0.7$, not $1/1.3125=0.762$. The two slopes multiply to $R^2=21^2/(16\cdot30)=0.91875$, so they are reciprocals only when the fit is perfect.`
        ],
        result: String.raw`Short $1.3125$ units of index per unit of stock. The hedge removes about $92\%$ of the squared return and leaves a residual orthogonal to the index. Use the stock-on-index slope for hedging (you hedge the thing you hold), and remember that regressing the other way answers a different question.`
      },
      {
        tag: "Real world · NLP embeddings",
        title: "Remove a two-dimensional nuisance subspace from a feature vector",
        problem: "A team wants to remove two nuisance directions $a_1=(1,1,0)$ and $a_2=(0,1,1)$ (say, a batch effect and a length effect) from the feature vector $y=(2,0,4)$. The directions are not perpendicular. Compute the projection onto their span, the cleaned vector, and show why projecting onto each direction separately and adding is wrong.",
        steps: [
          String.raw`Stack the directions as columns $A=\begin{pmatrix}1&0\\1&1\\0&1\end{pmatrix}$. Then $A^TA=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ with inverse $\tfrac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$, and $A^Ty=(2,4)$.`,
          String.raw`Coefficients: $c=(A^TA)^{-1}A^Ty=\tfrac13(2\cdot2-4,\;-2+8)=(0,2)$. So $Py=0\cdot a_1+2a_2=(0,2,2)$.`,
          String.raw`Cleaned vector: $y-Py=(2,-2,2)$. Verify it is perpendicular to both directions: $(2,-2,2)\cdot a_1=0$ and $(2,-2,2)\cdot a_2=0$. The full matrix is $P=\tfrac13\begin{pmatrix}2&1&-1\\1&2&1\\-1&1&2\end{pmatrix}$ with $\operatorname{tr}P=2$ (the subspace dimension) and $P^2=P$.`,
          String.raw`The shortcut: project on each line alone, $\tfrac{a_1\cdot y}{a_1\cdot a_1}a_1=1\cdot(1,1,0)$ and $\tfrac{a_2\cdot y}{a_2\cdot a_2}a_2=2\cdot(0,1,1)$, and add to get $(1,3,2)$. The residual is $(1,-3,2)$, and $(1,-3,2)\cdot a_1=-2\ne0$, so it still contains nuisance signal.`,
          String.raw`Why it fails: the coefficient on $a_2$ must account for what $a_1$ already explains. Adding separate line projections is valid only when $a_1\cdot a_2=0$ (here $a_1\cdot a_2=1$). Either use $A(A^TA)^{-1}A^T$ or first orthonormalize the columns (Gram-Schmidt or QR) and then add the separate projections.`
        ],
        result: "The cleaned vector is $(2,-2,2)$, exactly orthogonal to the nuisance subspace; the naive sum leaves a residual that is still correlated with it. Use $(I-P)y$ with $P=A(A^TA)^{-1}A^T$, or an orthonormal basis, for any removal of a multi-dimensional bias or batch subspace."
      }
    ],
    takeaway: "The vector of coefficients in the basis is not the projected vector itself. If the columns are dependent, the displayed inverse does not exist; choose a basis or use an orthonormal basis from a decomposition.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Expected residual sum of squares is a trace",
        question: String.raw`In $y=X\beta+\varepsilon$ with $X$ of size $100\times5$ and full column rank (intercept included), noise $\varepsilon\sim\mathcal N(0,\sigma^2I)$ and $\sigma=2$: (a) what is $\mathbb E[\mathrm{RSS}]$? (b) What divisor makes $\mathrm{RSS}/\text{divisor}$ an unbiased estimate of $\sigma^2$? (c) How biased is $\mathrm{RSS}/n$?`,
        hint: String.raw`The residual is $(I-P)\varepsilon$ where $I-P$ is itself a projection. Use $\mathbb E[\varepsilon^TM\varepsilon]=\sigma^2\operatorname{tr}M$.`,
        answer: [
          String.raw`The fitted residual is $r=(I-P)y=(I-P)\varepsilon$ because $(I-P)X\beta=0$. So $\mathrm{RSS}=\varepsilon^T(I-P)\varepsilon$, using $(I-P)^T(I-P)=I-P$.`,
          String.raw`Then $\mathbb E[\mathrm{RSS}]=\sigma^2\operatorname{tr}(I-P)=\sigma^2(n-p)=4\cdot95=380$. A projection has trace equal to its rank, and $I-P$ projects onto a $95$-dimensional space.`,
          String.raw`The unbiased estimator divides by $n-p=95$ and returns $380/95=4=\sigma^2$ on average. Dividing by $n$ gives an expectation of $380/100=3.8$, a $5\%$ underestimate: the fit uses $5$ dimensions of the noise to chase the data.`,
          String.raw`Similarly $\mathbb E\|P\varepsilon\|^2=\sigma^2p=20$, and the average leverage is $p/n=0.05$. Trap: using $n$ instead of $n-p$ matters little at $n=100$ but is badly wrong when $p$ is a sizeable fraction of $n$.`
        ]
      },
      {
        tag: "Real world · regression diagnostics",
        title: "Leverage: when one point controls its own fit",
        question: String.raw`A simple regression with an intercept has $x=1,2,\dots,9$ and one extra point at $x=30$ ($n=10$, $\bar x=7.5$, $S_{xx}=622.5$). The leverage of point $i$ is $h_{ii}=\tfrac1n+(x_i-\bar x)^2/S_{xx}$. Compute it for $x=5$ and $x=30$, state what leverage means, and explain why a high-leverage point can hide its own error.`,
        hint: String.raw`$h_{ii}$ is the diagonal of the projection ("hat") matrix $P$, so $\hat y_i=\sum_jh_{ij}y_j$, and the residual operator is $I-P$.`,
        answer: [
          String.raw`For $x=5$: $h=0.1+(2.5)^2/622.5=0.1+0.0100=0.110$. For $x=30$: $h=0.1+(22.5)^2/622.5=0.1+0.8133=0.913$. Check: the leverages sum to $\operatorname{tr}P=2$ (intercept plus slope).`,
          String.raw`$h_{ii}=\partial\hat y_i/\partial y_i$: the fraction of point $i$'s own response that appears in its fit. At $0.913$ the fitted line is pulled almost exactly through the outlier, regardless of where $y_{30}$ is.`,
          String.raw`Moving $y_{30}$ by $\delta$ moves its own residual by only $(1-h)\delta=0.087\,\delta$, so even a large error leaves a tiny residual. Residual plots look fine while the slope is dominated by one observation. Diagnose with $h_{ii}$, studentized residuals and Cook's distance, not residuals alone.`,
          "A common flag is $h_{ii}>2p/n=0.4$. Trap: assuming a point with a small residual is harmless. Leverage depends only on $X$, so it can be checked before looking at $y$ (and used to decide whether the design is safe)."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "When is a sum of projections a projection?",
        question: String.raw`Let $P_1$ project onto $e_1=(1,0)$ and $P_2$ project onto $u=(1,1)/\sqrt2$. Is $P_1+P_2$ a projection? State and prove the exact condition under which the sum of two orthogonal projections is again an orthogonal projection, and connect it to the "add the line projections" mistake.`,
        hint: "Expand $(P_1+P_2)^2$. For the converse, multiply the resulting identity on both sides by $P_1$.",
        answer: [
          String.raw`$P_1=\begin{pmatrix}1&0\\0&0\end{pmatrix}$, $P_2=\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$, so $P_1+P_2=\begin{pmatrix}1.5&0.5\\0.5&0.5\end{pmatrix}$. Its eigenvalues are $1\pm\sqrt{0.5}\approx1.707$ and $0.293$, not in $\{0,1\}$, so it is not a projection even though its trace is $2$.`,
          "In general $(P_1+P_2)^2=P_1+P_2+P_1P_2+P_2P_1$, so the sum is idempotent exactly when $P_1P_2+P_2P_1=0$.",
          String.raw`That forces $P_1P_2=0$: multiply by $P_1$ on the left and right to get $2P_1P_2P_1=0$, so $P_1P_2P_1=0$. Then $\|P_2P_1x\|^2=x^TP_1P_2P_1x=0$, so $P_2P_1=0$ and by transposition $P_1P_2=0$. The condition is that the ranges are orthogonal subspaces.`,
          "This is precisely why adding separate projections onto non-orthogonal directions double counts the shared component. When the ranges are orthogonal, $P_1+P_2$ is the projection onto the direct sum; otherwise use $A(A^TA)^{-1}A^T$ on the combined columns."
        ]
      }
    ]
  },
  "c:least-squares-and-the-normal-equations": {
    intro: "When equations cannot all be satisfied, least squares chooses the coefficients with the smallest sum of squared errors. At the optimum the residual, or observed value minus fitted value for each sample, is perpendicular to each feature column. These perpendicularity conditions are the normal equations.",
    formula: String.raw`\hat\beta\in\arg\min_\beta\|y-X\beta\|_2^2,\qquad X^TX\hat\beta=X^Ty`,
    examples: [
      {
        tag: "Interview · data science",
        title: "Derive the normal equations and fit a line by hand",
        problem: "You are given $x=(1,2,3,4,5)$ and $y=(2.1,2.9,4.2,4.8,6.1)$. Derive the normal equations from the squared-error objective, solve them for the line $y=a+bx$, verify that the residuals are orthogonal to the columns, and report $R^2$. Then show the shortcut formulas for $a$ and $b$.",
        steps: [
          String.raw`Let $J(\beta)=\|y-X\beta\|^2$ with $X=[\mathbf 1\;\;x]$ and $\beta=(a,b)$. The gradient is $-2X^T(y-X\beta)$. Setting it to zero gives $X^TX\beta=X^Ty$. The Hessian $2X^TX$ is positive semidefinite, so any stationary point is a global minimum.`,
          String.raw`Build the pieces: $X^TX=\begin{pmatrix}5&15\\15&55\end{pmatrix}$ (count, sum of $x$, sum of $x^2$) and $X^Ty=(20.1,\;70.2)$ (sum of $y$, sum of $xy$).`,
          String.raw`Solve the $2\times2$ system. The determinant is $5\cdot55-15^2=50$, so $a=\dfrac{55\cdot20.1-15\cdot70.2}{50}=1.05$ and $b=\dfrac{5\cdot70.2-15\cdot20.1}{50}=0.99$.`,
          String.raw`Residuals: $e=y-(1.05+0.99x)=(0.06,-0.13,0.18,-0.21,0.10)$. They sum to $0$ and $e\cdot x=0.06-0.26+0.54-0.84+0.50=0$, which is exactly $X^Te=0$.`,
          String.raw`Fit quality: $\mathrm{RSS}=e\cdot e=0.107$ and the total sum of squares about the mean is $9.908$, so $R^2=1-0.107/9.908\approx0.989$.`,
          String.raw`Shortcut: with $\bar x=3$, $\bar y=4.02$, $S_{xx}=10$ and $S_{xy}=9.9$, $b=S_{xy}/S_{xx}=0.99$ and $a=\bar y-b\bar x=4.02-2.97=1.05$. The line always passes through $(\bar x,\bar y)$ because the intercept column forces the residuals to sum to zero.`
        ],
        result: String.raw`The fitted line is $\hat y=1.05+0.99x$ with $R^2\approx0.989$. The normal equations say the residual vector is perpendicular to every column of $X$, so least squares is a projection. The shortcut $b=S_{xy}/S_{xx}$ is the same solution after centering.`
      },
      {
        tag: "Real world · demand forecasting",
        title: "Why the normal equations break on raw calendar years",
        problem: String.raw`An analyst fits a quadratic trend to annual sales for 2015 through 2024 using the columns $1$, year and year$^2$. In double precision, solving $X^TX\beta=X^Ty$ returns nonsense, while a QR-based solve gives sensible coefficients. Quantify the problem and show the fix.`,
        steps: [
          String.raw`The sensitivity of a least-squares solve is governed by the condition number $\kappa(X)=\sigma_{\max}/\sigma_{\min}$. Forming $X^TX$ squares it: $\kappa(X^TX)=\kappa(X)^2$. As a rule of thumb you lose about $\log_{10}\kappa$ digits, and double precision carries about $16$.`,
          String.raw`With raw years the columns $1$, $t$, $t^2$ are nearly parallel (they all look like "about 2000, 4 million"). Numerically $\kappa(X)\approx2.3\times10^{12}$, so a QR or SVD solve loses about 12 digits and keeps about 4.`,
          String.raw`For the normal equations $\kappa(X^TX)\approx1.0\times10^{23}$, far beyond $1/\varepsilon_{\text{mach}}\approx4.5\times10^{15}$. No digits are reliable, and the solver may even report the matrix as singular.`,
          String.raw`Center the input: $t=\text{year}-2019.5$. The columns now have symmetric structure and are nearly orthogonal, so $\kappa(X)\approx16.7$ and $\kappa(X^TX)\approx279$. Both approaches lose fewer than 3 digits.`,
          "The column space is unchanged (polynomials of degree 2 in year are polynomials of degree 2 in $t$), so the fitted values and forecasts are identical in exact arithmetic. Only the meaning of the coefficients changes: $a$ is the level at the center of the sample and $b$ is the slope there."
        ],
        result: "Center and scale inputs, and solve with QR or SVD (for example numpy.linalg.lstsq) rather than the normal equations. Squaring a condition number of $10^{12}$ to $10^{23}$ is what destroys the answer, not the model. Centering reduced the condition number by 11 orders of magnitude without changing a single fitted value."
      }
    ],
    takeaway: "Forming the normal equations squares the 2-norm condition number of a full-column-rank design. Prefer QR or a trusted least-squares routine when columns are nearly dependent.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Combine two noisy measurements with the right weights",
        question: "Two independent estimates of the same quantity are $10.2$ with standard deviation $1$ and $11.0$ with standard deviation $0.5$. Treat this as a weighted least-squares problem to find the best combined estimate and its standard error. Why is the plain average not optimal, and what is the common mistake with the weights?",
        hint: String.raw`Minimize $\sum_i w_i(m_i-\theta)^2$ with $w_i=1/\sigma_i^2$. The normal equation is $\sum_iw_i(m_i-\theta)=0$.`,
        answer: [
          String.raw`Weights are inverse variances: $w=(1,\,4)$. Minimizing $\sum w_i(m_i-\theta)^2$ gives $\theta=\dfrac{\sum w_im_i}{\sum w_i}=\dfrac{1\cdot10.2+4\cdot11.0}{5}=\dfrac{54.2}{5}=10.84$.`,
          String.raw`The variance of the combined estimate is $1/\sum w_i=1/5=0.2$, a standard error of $\sqrt{0.2}\approx0.447$. That is better than either input alone (the more precise one has $0.5$).`,
          "The plain average $10.6$ ignores that the second measurement is four times as informative, and its variance is $(1+0.25)/4=0.3125$, worse than $0.2$.",
          "The common mistake is to weight by the standard deviation instead of its inverse square. The same formula appears in meta-analysis, in combining alpha signals by their precision, and in the Kalman filter update, where the gain is a ratio of variances."
        ]
      },
      {
        tag: "Real world · sensor calibration",
        title: "What forgetting the intercept column costs",
        question: "A sensor's true response is $y=5+2x$ and three exact readings are $x=(10,20,30)$, $y=(25,45,65)$. An engineer fits $y=bx$ with no intercept. Find $b$ and the residuals, compare them with the fit that includes an intercept, and predict the output at $x=100$ with each.",
        hint: "Without an intercept the only normal equation is $x^T(y-bx)=0$. Check whether the residuals sum to zero.",
        answer: [
          String.raw`No-intercept slope: $b=\dfrac{x\cdot y}{x\cdot x}=\dfrac{250+900+1950}{100+400+900}=\dfrac{3100}{1400}\approx2.214$.`,
          String.raw`Residuals: $y-bx=(25-22.14,\;45-44.29,\;65-66.43)\approx(2.86,\,0.71,\,-1.43)$. They are orthogonal to $x$ (that is what the normal equation enforces) but sum to $2.14\ne0$, so the fit is systematically biased. $\mathrm{RSS}\approx10.7$.`,
          String.raw`With an intercept column the fit is exact: $a=5$, $b=2$, $\mathrm{RSS}=0$. The intercept lets the residual be orthogonal to $\mathbf 1$ as well as $x$.`,
          String.raw`At $x=100$ the no-intercept model predicts $221.4$ versus the true $205$, an $8\%$ error from extrapolating a wrong slope. Also beware that $R^2$ computed without an intercept uses an uncentered total and is not comparable to the usual one.`
        ]
      },
      {
        tag: "Interview · ML research",
        title: "Collinear columns: what does least squares return?",
        question: String.raw`Let $x=(1,2,3)$, $X=[x\;\;2x]$ (a duplicated, rescaled feature) and $y=(2,4,7)$. (a) Show $X^TX$ is singular. (b) Describe the set of least-squares solutions. (c) What does numpy.linalg.lstsq return, and what are the unique fitted values and RSS? (d) What does ridge regression do as its penalty tends to $0$?`,
        hint: String.raw`Both columns span the same line, so only the combination $\beta_1+2\beta_2$ is identified. The minimum-norm solution is the one perpendicular to the null space.`,
        answer: [
          String.raw`(a) $X^TX=\begin{pmatrix}14&28\\28&56\end{pmatrix}$ has determinant $14\cdot56-28^2=0$, so the normal equations have no unique solution.`,
          String.raw`(b) The fit depends on $\beta_1+2\beta_2$ only. Projecting $y$ on $x$ gives coefficient $x\cdot y/x\cdot x=31/14\approx2.214$, so every solution satisfies $\beta_1+2\beta_2=31/14$: an entire line of solutions.`,
          String.raw`(c) lstsq returns the minimum-norm solution $\beta=c(1,2)$ with $5c=31/14$, that is $\beta=(31/70,\,31/35)\approx(0.443,\,0.886)$. The fitted values $(2.214,4.429,6.643)$ are unique and $\mathrm{RSS}=69-31^2/14=5/14\approx0.357$.`,
          String.raw`(d) Ridge solves $(X^TX+\lambda I)\beta=X^Ty$, which is always invertible for $\lambda>0$, and converges to the same minimum-norm solution as $\lambda\to0$ (it gives $(0.44286,0.88571)$ at $\lambda=10^{-6}$).`,
          "Trap: calling a solver on the normal equations either raises a singular-matrix error or returns huge canceling coefficients. Individual coefficients of collinear features are not interpretable; only the identified combinations are."
        ]
      }
    ]
  },
  "c:gram-schmidt-orthogonalisation": {
    intro: "Gram-Schmidt converts independent vectors into an orthonormal basis for the same span. At each step subtract every component along the unit vectors already chosen, then normalize what remains. A zero remainder means the new vector added no direction.",
    formula: String.raw`r_j=a_j-\sum_{i<j}(q_i^Ta_j)q_i,\qquad q_j=\frac{r_j}{\|r_j\|_2}\quad(r_j\ne 0)`,
    visual: {kind:"flow",steps:["Take the next input vector","Subtract its components along previous unit vectors","Normalize the remainder or report dependence"],caption:"Each accepted remainder adds one new perpendicular direction without changing the span built so far."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Run Gram-Schmidt on the columns $1$, $x$, $x^2$ and read the structure of R",
        problem: "Apply Gram-Schmidt to $a_1=(1,1,1,1)$, $a_2=(1,2,3,4)$, $a_3=(1,4,9,16)$ (the columns $1$, $x$, $x^2$ at $x=1,2,3,4$). Produce $q_1,q_2,q_3$ and the matrix $R$ with $A=QR$, check orthonormality, and explain what the diagonal of $R$ and the shape of the $q_j$ mean.",
        steps: [
          String.raw`Step 1: the first column is just normalized. Its length is $r_{11}=\|a_1\|=2$, so $q_1=\tfrac12(1,1,1,1)$ and nothing needs to be subtracted yet.`,
          String.raw`Step 2: project $a_2$ onto $q_1$ to get $r_{12}=q_1\cdot a_2=10/2=5$. The remainder is $a_2-5q_1=a_2-2.5\cdot\mathbf 1=(-1.5,-0.5,0.5,1.5)$ with norm $\sqrt5$. So $r_{22}=\sqrt5\approx2.236$ and $q_2=\dfrac{(-3,-1,1,3)}{2\sqrt5}$.`,
          String.raw`Step 3: remove both earlier directions from $a_3$. We get $r_{13}=q_1\cdot a_3=30/2=15$ and $r_{23}=q_2\cdot a_3=\dfrac{-3-4+9+48}{2\sqrt5}=\dfrac{25}{\sqrt5}\approx11.18$. The remainder is $a_3-7.5\cdot\mathbf 1-5\,(a_2-2.5\cdot\mathbf 1)=(1,-1,-1,1)$ with norm $2$, so $r_{33}=2$ and $q_3=\tfrac12(1,-1,-1,1)$.`,
          String.raw`Assemble the factor: $$R=\begin{pmatrix}2&5&15\\0&\sqrt5&25/\sqrt5\\0&0&2\end{pmatrix}.$$ Sanity check the new vector against the old ones: $q_1\cdot q_3=\tfrac14(1-1-1+1)=0$ and $q_2\cdot q_3=\tfrac{-3+1-1+3}{4\sqrt5}=0$.`,
          String.raw`Meaning: each $r_{jj}$ is the length of what $a_j$ adds beyond the earlier columns. The $q_j$ are values of orthogonal polynomials: $q_2\propto x-2.5$ and $q_3\propto(x-2.5)^2-1.25=(1,-1,-1,1)$. The volume of the parallelepiped is $\prod r_{jj}=2\cdot\sqrt5\cdot2\approx8.944=\sqrt{\det(A^TA)}$.`
        ],
        result: String.raw`$A=QR$ with $R$ upper triangular and positive diagonal $(2,\sqrt5,2)$. The $q_j$ are the discrete orthogonal polynomials of degree 0, 1, 2. This is why orthogonalizing polynomial features removes their collinearity, and why a tiny $r_{jj}$ is the numerical warning that a column is nearly dependent on the earlier ones.`
      },
      {
        tag: "Real world · quant alpha research",
        title: "Orthogonalize a value signal against momentum",
        problem: "Across five stocks the standardized momentum signal is $m=(2,1,-1,-2,0)$ and the value signal is $v=(3,2,0,-3,-2)$ (both have mean zero). The two are correlated, so a portfolio manager wants the part of value that momentum does not already explain. Compute it, check it, and explain why the order of orthogonalization matters.",
        steps: [
          String.raw`Dot products: $m\cdot v=6+2+0+6+0=14$, $m\cdot m=10$, $v\cdot v=26$. The correlation is $14/\sqrt{260}\approx0.868$, so the signals overlap heavily.`,
          String.raw`Gram-Schmidt with $m$ first: the coefficient is $14/10=1.4$ and the residual is $v^\perp=v-1.4m=(0.2,\,0.6,\,1.4,\,-0.2,\,-2.0)$.`,
          String.raw`Check: $v^\perp\cdot m=0.4+0.6-1.4+0.4+0=0$. The new signal has zero correlation with momentum by construction, so any return it earns cannot be a repackaged momentum bet.`,
          String.raw`Information left: $\|v^\perp\|^2=26-14^2/10=6.4$, so only $6.4/26\approx24.6\%$ of value's squared magnitude is new, and its length falls from $5.10$ to $2.53$. Most of "value" was momentum in disguise.`,
          String.raw`Order matters. Orthogonalizing momentum against value instead uses coefficient $14/26\approx0.538$ and leaves $(0.385,-0.077,-1.0,-0.385,1.077)$, a different signal. Whichever factor goes first keeps all of its signal and receives credit for the shared part.`
        ],
        result: "The incremental value signal is $(0.2,0.6,1.4,-0.2,-2.0)$, orthogonal to momentum with about a quarter of the original strength. Fix the ordering by economic priority (for example market, then momentum, then value) and document it, because Gram-Schmidt attributes shared variance to the earlier signals."
      }
    ],
    takeaway: "Do not normalize a zero remainder. With floating-point data and near-dependent columns, a stable QR routine is preferable to implementing classical Gram-Schmidt directly.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Detect a dependent vector, mathematically and in floating point",
        question: "Run Gram-Schmidt on $a_1=(1,2,3)$, $a_2=(2,1,0)$ and $a_3=a_1+a_2=(3,3,3)$. What do the first two steps give, what happens at step three, and how should a numerical implementation decide that $a_3$ is dependent rather than normalizing a tiny remainder?",
        hint: "Compute the remainder of $a_3$ after removing both components. In floating point it will be tiny but not zero.",
        answer: [
          String.raw`$q_1=(1,2,3)/\sqrt{14}$. For $a_2$: $q_1\cdot a_2=4/\sqrt{14}$, so the remainder is $a_2-\tfrac{4}{14}a_1=\tfrac17(12,3,-6)$ with norm $\sqrt{189/49}\approx1.964$ (also $\sqrt{5-16/14}$). So $q_2=(12,3,-6)/\sqrt{189}$.`,
          "For $a_3=a_1+a_2$ the projections onto $q_1,q_2$ reproduce $a_3$ exactly, so the remainder is $0$ in exact arithmetic: the third vector adds no new direction and the rank is 2.",
          String.raw`In double precision the computed remainder has size about $3\times10^{-16}$ against $\|a_3\|=5.196$. Normalizing it would manufacture a spurious unit vector made of rounding noise, which then looks "orthogonal" to everything.`,
          String.raw`Use a relative threshold such as $\|r_j\|\le\tau\|a_j\|$ with $\tau\approx10^{-10}$ (or the singular values from an SVD or a rank-revealing pivoted QR) and report the column as dependent. Trap: testing $\|r_j\|=0$ exactly never fires in floating point.`
        ]
      },
      {
        tag: "Real world · numerical computing",
        title: "Classical versus modified Gram-Schmidt on a Lauchli matrix",
        question: String.raw`Take $A=\begin{pmatrix}1&1&1\\ \varepsilon&0&0\\0&\varepsilon&0\\0&0&\varepsilon\end{pmatrix}$ with $\varepsilon=10^{-8}$, so $\kappa(A)\approx1.7\times10^8$. Predict and explain the loss of orthogonality $\|Q^TQ-I\|$ for classical Gram-Schmidt, modified Gram-Schmidt and Householder QR in double precision.`,
        hint: String.raw`Known results: classical GS loses orthogonality like $\varepsilon_{\text{mach}}\kappa^2$, modified GS like $\varepsilon_{\text{mach}}\kappa$, Householder stays near $\varepsilon_{\text{mach}}$.`,
        answer: [
          String.raw`The columns are nearly identical: $a_i\cdot a_j=1$ for $i\ne j$, while $1+\varepsilon^2=1$ in double precision because $\varepsilon^2=10^{-16}$ is lost. The differences between columns live entirely in the small entries.`,
          String.raw`Predictions with $\varepsilon_{\text{mach}}\approx10^{-16}$: classical GS $\sim10^{-16}\cdot\kappa^2\approx3$, that is, order one (no orthogonality at all); modified GS $\sim10^{-16}\kappa\approx1.7\times10^{-8}$; Householder $\sim10^{-16}$.`,
          String.raw`Measured: classical GS gives $\|Q^TQ-I\|\approx0.71$ with $q_2\cdot q_3=0.5$; modified GS gives $\approx1.2\times10^{-8}$; Householder gives $\approx3.5\times10^{-16}$.`,
          "Mechanism: classical GS computes every coefficient $q_i^Ta_j$ from the original column, so cancellation errors in the first subtraction are never corrected. Modified GS subtracts one component at a time from the updated vector. Householder applies exactly orthogonal reflections.",
          "Practical rule: for least squares and rank decisions use Householder QR (the default in LAPACK and NumPy). If you must use Gram-Schmidt, orthogonalize twice (\"twice is enough\")."
        ]
      },
      {
        tag: "Interview · ML research",
        title: "The product of the diagonal of R is a volume",
        question: String.raw`For $a_1=(1,2,2)$ and $a_2=(3,0,4)$, run Gram-Schmidt and show that $r_{11}r_{22}$ equals both $\|a_1\times a_2\|$ and $\sqrt{\det(A^TA)}$. Then answer: does reversing the order of the columns change the $q_j$, the diagonal of $R$, or the volume?`,
        hint: String.raw`$r_{11}=\|a_1\|$ and $r_{22}$ is the length of $a_2$ minus its projection on $a_1$. Compare with the Gram matrix.`,
        answer: [
          String.raw`$r_{11}=\|a_1\|=3$ and $a_1\cdot a_2=11$. The remainder of $a_2$ has squared length $\|a_2\|^2-\dfrac{(a_1\cdot a_2)^2}{\|a_1\|^2}=25-\dfrac{121}{9}=\dfrac{104}{9}$, so $r_{22}=\sqrt{104}/3\approx3.399$.`,
          String.raw`Then $r_{11}r_{22}=\sqrt{104}\approx10.198$. The cross product is $a_1\times a_2=(8,2,-6)$ with norm $\sqrt{64+4+36}=\sqrt{104}$, the area of the parallelogram. Finally $A^TA=\begin{pmatrix}9&11\\11&25\end{pmatrix}$ has determinant $225-121=104$.`,
          String.raw`This is the identity $\det(A^TA)=\det(R^TR)=\prod_jr_{jj}^2$: the volume spanned by the columns is the product of the "new lengths".`,
          String.raw`Reversing the order changes the $q_j$ and the individual $r_{jj}$ (the first new length becomes $\|a_2\|=5$), but the product $\prod r_{jj}=\sqrt{104}$ is unchanged because the volume does not depend on ordering. This product (via log-determinants) is the quantity behind volume sampling and determinantal point processes for diverse subset selection.`
        ]
      }
    ]
  },
  "c:qr-decomposition": {
    intro: "QR factors a tall design matrix into Q with orthonormal columns and R with entries zero below its diagonal. Q describes an orthonormal basis for the column space when the design has independent columns, and R gives the original columns in that basis. For least squares, this reduces the problem to triangular substitution.",
    formula: String.raw`A=QR,\quad Q^TQ=I,\qquad R\hat x=Q^Tb\quad(A\text{ has independent columns})`,
    visual: {kind:"flow",steps:["Factor A into Q and R","Compute the coordinates Q transpose times b","Back-substitute in R"],caption:"The orthonormal basis exposes the reachable part of b without forming the normal equations."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Solve a least-squares fit with QR and verify it",
        problem: String.raw`Fit $y\approx a+bx$ to $x=(1,2,3,4)$, $y=(1,3,2,5)$ using a QR factorization of $A=[\mathbf 1\;\;x]$ rather than the normal equations. Show $Q$, $R$, the triangular solve and the residual, and state the condition numbers involved.`,
        steps: [
          String.raw`Gram-Schmidt on the columns gives $q_1=\tfrac12(1,1,1,1)$ and, after subtracting $5q_1$ from the second column, $q_2=\dfrac{(-3,-1,1,3)}{2\sqrt5}$. The coefficients form $$R=\begin{pmatrix}2&5\\0&\sqrt5\end{pmatrix}.$$`,
          String.raw`Reduce the problem. Because $Q$ has orthonormal columns, $\|y-Ax\|^2=\|Q^Ty-Rx\|^2+\|(I-QQ^T)y\|^2$. The second term does not depend on $x$, so minimize the first, which can be made zero by solving $Rx=Q^Ty$.`,
          String.raw`Compute $Q^Ty=(q_1\cdot y,\;q_2\cdot y)=\left(\tfrac{11}{2},\;\tfrac{11}{2\sqrt5}\right)\approx(5.5,\,2.4597)$.`,
          String.raw`Back-substitute: $\sqrt5\,b=2.4597$ gives $b=1.1$. Then $2a+5(1.1)=5.5$ gives $a=0$. The fit is $\hat y=1.1x$.`,
          String.raw`Residual: $y-1.1x=(-0.1,\,0.8,\,-1.3,\,0.6)$ with $\mathrm{RSS}=2.7$. Cross-check without forming it: $\|y\|^2-\|Q^Ty\|^2=39-(30.25+6.05)=2.7$. The residual is orthogonal to both columns.`,
          String.raw`Conditioning: $\kappa(A)=\kappa(R)\approx7.47$ while $\kappa(A^TA)=\kappa(A)^2\approx55.8$. QR never forms $A^TA$, so the problem is solved at the conditioning of $A$ itself, which matters a great deal when the columns are nearly collinear.`
        ],
        result: String.raw`$\hat y=1.1x$ (intercept $0$, slope $1.1$) with $\mathrm{RSS}=2.7$, identical to numpy.linalg.lstsq. QR turns least squares into one orthogonal transformation and one back-substitution, with error proportional to $\kappa(A)$ instead of $\kappa(A)^2$.`
      },
      {
        tag: "Real world · yield curve fitting",
        title: "A degree-10 fit: normal equations versus QR",
        problem: String.raw`A rates desk fits a degree-10 polynomial to 50 maturities scaled to $[0,1]$. The design is a Vandermonde matrix with $\kappa(A)\approx2.0\times10^{7}$. With exactly generated data $y=Ac_{\text{true}}$ (no noise) the true coefficients are known. Compare the coefficient error of the normal equations and of QR, and explain what the residuals reveal.`,
        steps: [
          String.raw`Forming the Gram matrix squares the conditioning: $\kappa(A^TA)\approx4.1\times10^{14}$, close to $1/\varepsilon_{\text{mach}}\approx10^{16}$. Expected relative errors are about $\varepsilon_{\text{mach}}\kappa(A)\approx2\times10^{-9}$ for QR and up to $\varepsilon_{\text{mach}}\kappa(A)^2\approx0.04$ for the normal equations.`,
          String.raw`Measured in this experiment (seeded random true coefficients): the normal equations recover the coefficients with relative error $1.7\times10^{-3}$, while QR achieves $3.7\times10^{-10}$, roughly 6 orders of magnitude better and in line with the bounds.`,
          String.raw`Residual check: both solutions fit the data. The normal-equation residual norm is $1.7\times10^{-9}$ and the QR residual norm is $1.4\times10^{-15}$. The normal-equation answer looks acceptable on the residual even though its coefficients are wrong in the third digit.`,
          "Lesson: a small residual does not certify the coefficients when columns are nearly dependent, because many coefficient vectors give nearly the same fit. Judge a solve by the condition number and by coefficient stability, not by the fit alone.",
          String.raw`The fix in practice: scale the inputs to $[-1,1]$, use an orthogonal polynomial basis or a spline basis, and call a QR or SVD least-squares routine. Higher degrees quickly make the problem worse, which is why degree 10 is already at $2\times10^7$ on this grid.`
        ],
        result: String.raw`QR recovered the coefficients to about 9 digits and the normal equations to about 3, from identical data. Use QR or SVD for curve fitting. The normal equations are acceptable only when $\kappa(A)$ is small (roughly below $10^4$ in double precision).`
      }
    ],
    takeaway: "In reduced QR for an m by n tall matrix, Q is m by n and R is n by n. If R has a zero diagonal due to rank deficiency, ordinary back substitution cannot select a unique solution.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "Cost of QR versus the normal equations",
        question: "For $m=10^6$ samples and $n=100$ features, compare the leading flop counts of forming $A^TA$ and solving by Cholesky versus Householder QR. When is the cheaper method still safe, and why do some big-data systems accumulate $A^TA$ anyway?",
        hint: String.raw`Forming $A^TA$ costs about $mn^2$ (using symmetry). Householder QR costs about $2mn^2-\tfrac23n^3$. Compare $\varepsilon_{\text{mach}}\kappa^2$ with the accuracy you need.`,
        answer: [
          String.raw`Normal equations: $mn^2=10^6\cdot10^4=10^{10}$ flops to form $A^TA$ plus $n^3/3\approx3.3\times10^5$ for Cholesky. Householder QR: $2mn^2-\tfrac23n^3\approx2.0\times10^{10}$. QR costs about twice as much, and both are dominated by touching the $10^6\times100$ matrix.`,
          String.raw`Accuracy: normal equations lose about $\kappa^2\varepsilon_{\text{mach}}$. If $\kappa(A)=10^3$ the relative error is about $10^{-10}$, perfectly fine. If $\kappa(A)=10^7$ it is about $10^{-2}$, useless. QR loses only $\kappa\varepsilon_{\text{mach}}$.`,
          String.raw`Decision rule: with well-scaled features and $\kappa(A)\lesssim10^4$, the cheaper normal equations are adequate (and add ridge to protect them). When features are nearly collinear, use QR or SVD.`,
          "Why people accumulate $A^TA$ anyway: it needs only $n^2$ memory and can be summed over data shards in one pass, so it works in MapReduce or streaming settings. Tall-skinny QR (TSQR) gives the stable alternative: factor each block, then QR the stacked small $R$ factors."
        ]
      },
      {
        tag: "Real world · regression inference",
        title: "Get standard errors from R without inverting $X^TX$",
        question: String.raw`A fit has $R=\begin{pmatrix}2&1\\0&3\end{pmatrix}$ from the QR factorization of $X$ and a residual standard deviation $\hat\sigma=0.5$. Find $\operatorname{Cov}(\hat\beta)=\hat\sigma^2(X^TX)^{-1}$ using only $R$, then the standard errors and the correlation between the two coefficient estimates.`,
        hint: "$X^TX=R^TR$, so $(X^TX)^{-1}=R^{-1}R^{-T}$, and the inverse of a triangular matrix is cheap.",
        answer: [
          "$X^TX=R^TR$ because $Q^TQ=I$. Therefore $(X^TX)^{-1}=R^{-1}R^{-T}$.",
          String.raw`$R^{-1}=\begin{pmatrix}1/2&-1/6\\0&1/3\end{pmatrix}$ (back-substitution). Then $(X^TX)^{-1}=R^{-1}R^{-T}=\begin{pmatrix}0.2778&-0.0556\\-0.0556&0.1111\end{pmatrix}$.`,
          String.raw`Standard errors: $\hat\sigma\sqrt{0.2778}=0.5\cdot0.527=0.2635$ and $\hat\sigma\sqrt{0.1111}=0.5\cdot0.333=0.1667$.`,
          String.raw`Correlation of the estimates: $-0.0556/\sqrt{0.2778\cdot0.1111}=-1/\sqrt{10}\approx-0.316$. The estimates are negatively correlated because the columns of $X$ are positively correlated (a larger slope is compensated by a smaller intercept).`,
          "Practical point: statistical packages compute inference from $R$ for exactly this reason, never from an explicit inverse of $X^TX$. It is cheaper (two triangular solves) and more accurate, and it reuses the factorization that already produced the coefficients."
        ]
      },
      {
        tag: "Interview · ML research",
        title: "R is the Cholesky factor of the Gram matrix, so it is unique",
        question: String.raw`Show that if $A=QR$ then $A^TA=R^TR$, and use uniqueness of the Cholesky factorization to argue that $R$ (with positive diagonal) is unique. Compute $R$ for $A=\begin{pmatrix}1&2\\1&0\\1&1\\1&-1\end{pmatrix}$ from its Gram matrix. Why is this not how a library computes QR?`,
        hint: "Cholesky of $A^TA$ gives a lower factor $L$ with $A^TA=LL^T$, and $R=L^T$.",
        answer: [
          "$A^TA=(QR)^T(QR)=R^TQ^TQR=R^TR$. A symmetric positive definite matrix has a unique Cholesky factor with positive diagonal, so any QR factor $R$ with positive diagonal must equal it. Flipping the signs of columns of $Q$ and rows of $R$ gives the other (equally valid) factorizations.",
          String.raw`Here $A^TA=\begin{pmatrix}4&2\\2&6\end{pmatrix}$. Cholesky: $r_{11}=2$, $r_{12}=2/2=1$, $r_{22}=\sqrt{6-1}=\sqrt5\approx2.236$. So $R=\begin{pmatrix}2&1\\0&2.236\end{pmatrix}$, which matches the factor from numpy.linalg.qr (up to the sign convention).`,
          String.raw`Why not do this in practice: it works through $A^TA$, so the computed $R$ is accurate only to $\varepsilon_{\text{mach}}\kappa(A)^2$, and then $Q=AR^{-1}$ has orthogonality error of the same order. This route (CholeskyQR) is the normal equations in disguise; Householder QR avoids it.`,
          String.raw`Useful consequence: when $A$ is huge, sum $A^TA$ in one pass and obtain $R$ cheaply, but run a second refinement pass (CholeskyQR2) if $\kappa(A)$ is moderately large.`
        ]
      }
    ]
  },
  "c:linear-regression-as-projection": {
    intro: "Linear regression fits a response vector by combining feature columns. The fit is its orthogonal projection onto the space of attainable predictions. The hat matrix maps observed responses to fitted values, while the residual has no component along any included feature.",
    formula: String.raw`\hat y=P_{\operatorname{Col}(X)}y,\qquad r=y-\hat y,\quad X^Tr=0,\qquad \|y\|_2^2=\|\hat y\|_2^2+\|r\|_2^2`,
    examples: [
      {
        tag: "Interview · data science",
        title: "Read R-squared as the squared cosine of an angle",
        problem: String.raw`For $x=(1,2,3,4)$ and $y=(1,3,2,5)$, fit a line with intercept. Decompose the centered response into fitted and residual parts, verify $\mathrm{TSS}=\mathrm{ESS}+\mathrm{RSS}$, and show that $R^2=\cos^2\theta$ for an angle $\theta$ between two vectors. What is $\theta$ here?`,
        steps: [
          "Center both vectors: $x_c=(-1.5,-0.5,0.5,1.5)$ and $y_c=(-1.75,0.25,-0.75,2.25)$. An intercept in the model means we project $y_c$ onto $x_c$ (the intercept column absorbs the means).",
          String.raw`$S_{xx}=x_c\cdot x_c=5$, $S_{xy}=x_c\cdot y_c=2.625-0.125-0.375+3.375=5.5$, so $b=1.1$. The fitted centered vector is $\hat y_c=1.1x_c$, and the residual is $e=y_c-\hat y_c=(-0.1,0.8,-1.3,0.6)$.`,
          String.raw`Pythagoras holds because $e\perp\hat y_c$: $\mathrm{TSS}=\|y_c\|^2=8.75$, $\mathrm{ESS}=\|\hat y_c\|^2=1.1^2\cdot5=6.05$, $\mathrm{RSS}=\|e\|^2=2.7$, and $6.05+2.7=8.75$.`,
          String.raw`The angle: in the triangle formed by $y_c$, its projection $\hat y_c$ and $e$, $\cos\theta=\|\hat y_c\|/\|y_c\|$, so $$R^2=\frac{\mathrm{ESS}}{\mathrm{TSS}}=\cos^2\theta=\frac{6.05}{8.75}\approx0.691.$$`,
          String.raw`So $\cos\theta=\sqrt{0.691}\approx0.8315$ and $\theta\approx33.7^\circ$. This is also the sample correlation $r$ between $x$ and $y$: for simple regression, $R^2=r^2$. When there are several regressors, $R^2$ is the squared cosine of the angle between $y_c$ and the whole column space, the multiple correlation.`
        ],
        result: String.raw`The line is $\hat y=1.1x$ (intercept $0$) with $R^2\approx0.691$. Geometrically $y_c$ sits about $33.7^\circ$ away from the line spanned by $x_c$. A better model is one that rotates the fitted vector closer to $y$, and $R^2=1$ means $y$ lies in the column space.`
      },
      {
        tag: "Real world · online experimentation",
        title: "CUPED variance reduction is a projection onto a pre-experiment covariate",
        problem: String.raw`An A/B test measures revenue per user with standard deviation $\sigma=40$ and wants to detect a lift of $1.0$ at 5% significance (two-sided) and 80% power. Each user also has a pre-experiment revenue $X$ with correlation $\rho=0.7$ to $Y$. Show how adjusting $Y$ by $X$ reduces variance and how many users per arm that saves.`,
        steps: [
          String.raw`Regress $Y$ on the centered covariate and subtract the fit: $Y'=Y-\theta(X-\bar X)$ with $\theta=\operatorname{Cov}(X,Y)/\operatorname{Var}(X)$. This removes the component of $Y$ that lies in the span of $X$, i.e. it keeps the residual of a projection.`,
          String.raw`It is unbiased for the treatment effect because $X$ is measured before assignment, so $\mathbb E[X-\bar X]$ is the same in both arms and subtracting it cannot shift the difference in means.`,
          String.raw`By the Pythagorean decomposition $\mathrm{Var}(Y)=\mathrm{Var}(\hat Y)+\mathrm{Var}(Y')$ with $\mathrm{Var}(\hat Y)=\rho^2\mathrm{Var}(Y)$, so $\mathrm{Var}(Y')=(1-\rho^2)\sigma^2=0.51\sigma^2$ and the standard deviation drops from $40$ to about $28.6$.`,
          String.raw`Sample size per arm: $n=\dfrac{2(z_{0.975}+z_{0.8})^2\sigma^2}{\delta^2}=\dfrac{2(1.960+0.842)^2\cdot1600}{1}\approx25{,}100$ for the raw metric.`,
          String.raw`With the adjusted metric multiply by $1-\rho^2=0.51$: about $12{,}800$ per arm, a $49\%$ reduction in users or in test duration.`
        ],
        result: String.raw`Using the pre-period covariate cuts the required sample from about $25{,}100$ to $12{,}800$ users per arm. The gain is exactly $\rho^2$ of the variance, so it is large for returning users with stable behavior and small for new users. Estimate $\theta$ pooled across arms and use only pre-assignment covariates.`
      }
    ],
    takeaway: "Predictions are unique even when coefficients are not. Residuals sum to zero if the design contains the constant vector in its column space.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Which things are the residuals uncorrelated with?",
        question: "After an OLS fit with an intercept to $x=(1,2,3,4)$, $y=(1,3,2,5)$, the residuals are $e=(-0.1,0.8,-1.3,0.6)$. A junior says: \"Residuals are uncorrelated with $x$, and $y=a+bx+e$, so they are uncorrelated with $y$.\" Evaluate the claim and say which plots are valid diagnostics.",
        hint: String.raw`$e\perp\hat y$ because $\hat y$ is in the column space, but $y=\hat y+e$ contains $e$ itself.`,
        answer: [
          String.raw`The residual is orthogonal to the column space: $e\cdot x_c=0$, $e\cdot\mathbf 1=0$ and $e\cdot\hat y_c=0$. It is therefore uncorrelated with the regressors and with the fitted values.`,
          String.raw`But $y_c=\hat y_c+e$, so $e\cdot y_c=e\cdot e=2.7>0$. The correlation is $\dfrac{\|e\|}{\|y_c\|}=\sqrt{2.7/8.75}=\sqrt{1-R^2}\approx0.555$.`,
          String.raw`The claim is false: the residuals are positively correlated with $y$ by exactly $\sqrt{1-R^2}$. A poor fit means a strong correlation with $y$. Plotting residuals against $y$ always shows an upward trend, which is not a model failure.`,
          "Use residuals versus fitted values (or versus each regressor) for diagnostics: those should look like noise with no trend if the model is adequate."
        ]
      },
      {
        tag: "Real world · ML engineering",
        title: "A training R-squared of 0.2 with 10 features and 50 rows",
        question: "A teammate reports a training $R^2=0.20$ for a model with 10 features, an intercept and $n=50$ rows, and proposes shipping it. If the target is pure noise independent of the features, what $R^2$ would you expect, and what does the adjusted $R^2$ say?",
        hint: "The fitted vector is the projection of the centered noise vector onto a random $p$-dimensional subspace of an $(n-1)$-dimensional space.",
        answer: [
          String.raw`Under pure noise the centered response is a random vector in an $(n-1)=49$ dimensional space, and the features span a $p=10$ dimensional subspace of it. A random vector has on average a fraction $p/(n-1)$ of its squared length in a fixed $p$-dimensional subspace, so $\mathbb E[R^2]=10/49\approx0.204$. A simulation of 4000 noise datasets gave $0.2047$.`,
          "So $R^2=0.20$ is exactly what noise produces. It is not evidence of signal.",
          String.raw`The adjusted value $R^2_{\text{adj}}=1-(1-R^2)\dfrac{n-1}{n-p-1}=1-0.8\cdot\dfrac{49}{39}\approx-0.005$, essentially zero. (The average over noise datasets is about $0.0008$.)`,
          "Always evaluate on held-out data or with cross-validation. Training $R^2$ can only rise when features are added, and for $p$ close to $n$ it approaches 1 even for noise."
        ]
      },
      {
        tag: "Interview · ML research",
        title: "Frisch-Waugh-Lovell: a coefficient is a simple regression on residuals",
        question: String.raw`With $n=8$, $x_1=(1,\dots,8)$, $x_2=(2,1,4,3,6,5,8,9)$ and $y=(3,4,8,7,12,10,16,17)$, a regression of $y$ on an intercept, $x_1$ and $x_2$ gives the coefficient $4/3$ on $x_2$. Reproduce it by regressing residuals on residuals, prove why it works, and say why the coefficient on $x_1$ changes when $x_2$ is added.`,
        hint: String.raw`Split the projection onto $[\mathbf 1,x_1,x_2]$ into the projection onto $[\mathbf 1,x_1]$ plus the projection onto the part of $x_2$ orthogonal to it.`,
        answer: [
          String.raw`Let $Z=[\mathbf 1,x_1]$. Regress $x_2$ on $Z$ and keep the residual $r_x=x_2-P_Zx_2$. Regress $y$ on $Z$ and keep $r_y=y-P_Zy$.`,
          String.raw`Numerically $r_x\cdot r_y=68/7\approx9.714$ and $r_x\cdot r_x=51/7\approx7.286$, so the slope of $r_y$ on $r_x$ is $\dfrac{68/7}{51/7}=\dfrac43\approx1.333$, the full-regression coefficient.`,
          String.raw`Proof sketch: the column space of $[Z,x_2]$ equals $\operatorname{Col}(Z)\oplus\operatorname{span}(r_x)$ with $r_x\perp Z$. Then $\hat y=P_Zy+\dfrac{r_x\cdot y}{r_x\cdot r_x}r_x$, and $r_x\cdot y=r_x\cdot r_y$ because $r_x\perp P_Zy$. The coefficient of $x_2$ is therefore $\dfrac{r_x\cdot r_y}{r_x\cdot r_x}$.`,
          "The coefficient on $x_1$ changes (from $2.012$ in the short regression to $0.583$) because $x_1$ and $x_2$ are correlated: the short regression credited $x_1$ with the part of $y$ that $x_2$ also explains. Each coefficient is the effect of the part of its feature not explained by the other columns.",
          "Use: controlling for confounders (double machine learning and fixed-effects regression are this identity with residualizing done by flexible models or by demeaning)."
        ]
      }
    ]
  },
  "c:polynomial-and-feature-expanded-regression": {
    intro: "A regression can be nonlinear in its raw input while staying linear in its coefficients. Add fixed feature columns such as powers of x, then fit their weights with least squares. High powers may become poorly scaled and nearly redundant, making coefficients sensitive to small changes.",
    formula: String.raw`\hat y(x)=\beta_0+\beta_1x+\cdots+\beta_dx^d,\qquad X_{ij}=x_i^{\,j}\quad(j=0,\ldots,d)`,
    examples: [
      {
        tag: "Interview · ML research",
        title: "Choose a polynomial degree by leave-one-out error, not training error",
        problem: "Six points are observed: $x=(-2,-1,0,1,2,3)$ and $y=(4.2,1.1,0.6,0.9,4.3,8.8)$. Fit polynomials of degree 1 to 5 by least squares. Report the training RSS and the leave-one-out cross-validation (LOOCV) error for each degree, explain how LOOCV is obtained without refitting, and pick the degree.",
        steps: [
          String.raw`The column spaces are nested: the degree-$d$ design is contained in the degree-$(d+1)$ design. Projecting onto a bigger space can only reduce the residual, so training RSS is non-increasing in $d$, and degree 5 (6 parameters, 6 points) interpolates exactly with $\mathrm{RSS}=0$.`,
          String.raw`Training RSS by degree: $34.49,\;0.2834,\;0.2814,\;0.2800,\;0$. Going from degree 1 to 2 removes $99\%$ of the error; degrees 3 and 4 gain only $0.002$ and $0.0014$.`,
          "Leave-one-out without refitting: for least squares the LOO residual is $e_i/(1-h_{ii})$ where $h_{ii}$ is the diagonal of the hat matrix $P$. This is exact, and was checked against explicit refits.",
          "LOOCV mean squared error: degree 1: $18.50$; degree 2: $0.139$; degree 3: $0.427$; degree 4: $24.7$; degree 5: not defined, because $h_{ii}=1$ (each point fits itself perfectly and has no held-out error).",
          String.raw`Why higher degrees explode: at degree 4 the end points have leverage $h\approx0.996$, so any residual there is amplified by $1/(1-h)\approx250$. The flexible fit is hypersensitive at the edge of the data. Degree 2 has leverage $0.82$ at the ends and the smallest LOOCV.`
        ],
        result: "Choose degree 2: its LOOCV error $0.139$ is 3 times lower than degree 3 and about 178 times lower than degree 4, although degrees 3 and 4 have slightly smaller training error. The fitted quadratic is $0.294-0.017x+0.957x^2$. Training error can never choose the model, because it is non-increasing in complexity by construction."
      },
      {
        tag: "Real world · energy load forecasting",
        title: "Scaling and basis choice for a degree-5 temperature curve",
        problem: "A utility fits electricity load as a degree-5 polynomial in outdoor temperature, using 41 readings from $0$ to $40$ degrees Celsius. The raw Vandermonde fit is numerically unreliable. Quantify the conditioning for the raw columns, for temperature rescaled to $[-1,1]$, and for a Chebyshev basis, and explain why predictions do not change.",
        steps: [
          String.raw`Raw columns $1,T,T^2,\dots,T^5$ with $T\in[0,40]$ range from $1$ to $40^5\approx10^8$ and become nearly parallel. The measured condition number is $\kappa(X)\approx1.8\times10^8$, so the normal equations see $\kappa^2\approx3\times10^{16}$, beyond double precision.`,
          String.raw`Rescale: $u=(T-20)/20\in[-1,1]$. Now all columns are $O(1)$ and the odd and even powers are partially orthogonal on a symmetric interval. The condition number drops to $\kappa(X)\approx40$.`,
          String.raw`Use a Chebyshev basis $T_0(u),\dots,T_5(u)$ (or Legendre). These polynomials are orthogonal under suitable weights on $[-1,1]$, so on 41 points the design is almost orthonormal: $\kappa(X)\approx2.3$ (Chebyshev) and $3.1$ (Legendre).`,
          "Invariance: each basis spans the same 6-dimensional space of polynomials of degree at most 5 in $T$. The least-squares fit is the projection onto that space, so fitted values and forecasts are identical in exact arithmetic. Only the numerical stability and the meaning of coefficients differ.",
          "Practical rule: always map inputs to $[-1,1]$ (or standardize), prefer an orthogonal basis or splines for degrees above about 4, and solve with QR or SVD. Extrapolating beyond the measured range is still dangerous for any polynomial, since the highest power dominates."
        ],
        result: String.raw`Rescaling alone cut the condition number from $1.8\times10^8$ to about $40$, and a Chebyshev basis to about $2.3$, with identical fitted curves. Condition number, not the model class, determines whether the coefficients are trustworthy, so scale before you fit.`
      }
    ],
    takeaway: "More powers cannot increase the optimal training squared error, but validation error can get worse. Centering and scaling inputs or choosing an orthogonal polynomial basis can improve numerical behavior.",
    practice: [
      {
        tag: "Real world · options volatility",
        title: "Fit a quadratic smile through three quotes and test extrapolation",
        question: String.raw`Implied volatilities (in percent) are $22$, $19$ and $21$ at strikes $90$, $100$ and $110$. Using moneyness $m=(K-100)/10$, fit $\sigma(m)=c_0+c_1m+c_2m^2$ exactly. Find the minimizing strike and its volatility. Then evaluate the fit at $K=70$ and $K=130$ and discuss whether to trust those values.`,
        hint: "Three points and three coefficients give an exact interpolation: solve for $c_0$ from the middle point, then add and subtract the other two equations.",
        answer: [
          "At $m=0$: $c_0=19$. At $m=-1$: $c_0-c_1+c_2=22$, so $c_2-c_1=3$. At $m=1$: $c_0+c_1+c_2=21$, so $c_1+c_2=2$. Adding gives $c_2=2.5$ and then $c_1=-0.5$.",
          String.raw`The smile is $\sigma(m)=19-0.5m+2.5m^2$. The minimum is at $m=-c_1/(2c_2)=0.1$, i.e. $K=101$, with $\sigma=19-0.05+0.025=18.975$. The slight skew to the downside comes from $c_1<0$ (the left wing is higher).`,
          "Extrapolation: at $K=70$ ($m=-3$) the fit gives $19+1.5+22.5=43.0$; at $K=130$ ($m=3$) it gives $19-1.5+22.5=40.0$. The $m^2$ term grows without bound, so these wing values are products of the functional form, not of any data.",
          "With 3 parameters and 3 points the residual is zero by construction, so there is no way to detect noise in a bad quote. Interpolate only inside the quoted range, add more strikes and regularize, or use a parametrization designed for the wings (for example SVI) and check the resulting prices for arbitrage."
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "How many features does a polynomial expansion create?",
        question: "You expand $p=100$ raw features to all monomials of total degree at most $d=3$. (a) How many columns result? (b) With $n=10{,}000$ rows, what goes wrong for ordinary least squares? (c) How does the polynomial kernel avoid building the columns, and what does it cost instead?",
        hint: "Count with stars and bars: monomials of degree at most $d$ in $p$ variables correspond to multisets of size $d$ from $p+1$ items (including a constant).",
        answer: [
          String.raw`(a) The number of monomials of degree at most $d$ in $p$ variables is $\binom{p+d}{d}$. For $p=100$, $d=3$: $\binom{103}{3}=\dfrac{103\cdot102\cdot101}{6}=176{,}851$ columns. (For $p=10$, $d=2$ it is only $\binom{12}{2}=66$.)`,
          String.raw`(b) Then $p'=176{,}851\gg n=10{,}000$, so $X^TX$ has rank at most $10{,}000$ and is singular. There are infinitely many exact interpolating solutions, no unique fit, and a dense $p'\times p'$ matrix of about $3\times10^{10}$ entries.`,
          String.raw`(c) The kernel $k(x,z)=(1+x^Tz)^3$ equals an inner product of the (weighted) monomial features, so kernel ridge regression works with the $n\times n$ Gram matrix ($10^8$ entries) and needs only $O(p)$ per entry to evaluate.`,
          "The price is $O(n^2)$ memory and $O(n^3)$ time to solve, so you trade feature explosion for sample-size scaling. Either way you need regularization (ridge) because the problem is underdetermined. Trap: using all cross-terms without scaling the inputs, which also makes the Gram matrix badly conditioned."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Training error is monotone in degree, but test error is not",
        question: "(a) Prove that the training RSS of least squares is non-increasing as nested features are added. (b) Explain why variance blows up when the number of features $p$ approaches the number of samples $n$, and why test error can fall again once $p>n$ with the minimum-norm solution (double descent).",
        hint: String.raw`For (a) compare distances to nested subspaces. For (b) use the smallest singular value of the design: coefficient variance scales like $\sigma^2/\sigma_{\min}^2$.`,
        answer: [
          String.raw`(a) If $\operatorname{Col}(X_d)\subseteq\operatorname{Col}(X_{d+1})$ then the closest point to $y$ in the larger set is at least as close as in the smaller one: $\mathrm{RSS}_{d+1}=\min_{v\in\operatorname{Col}(X_{d+1})}\|y-v\|^2\le\min_{v\in\operatorname{Col}(X_d)}\|y-v\|^2=\mathrm{RSS}_d$. In the six-point example the sequence is $34.49,0.2834,0.2814,0.2800,0$.`,
          String.raw`(b) With noise $\varepsilon$, $\hat\beta-\beta=(X^TX)^{-1}X^T\varepsilon$ has covariance $\sigma^2(X^TX)^{-1}$, whose largest eigenvalue is $\sigma^2/\sigma_{\min}(X)^2$. For a random $n\times p$ design, $\sigma_{\min}$ is about $|\sqrt n-\sqrt p|$ and collapses near $p=n$. Simulation with $n=20$ gave a mean $\sigma_{\min}$ of $1.64$ at $p=10$, $0.28$ at $p=19$, $0.14$ at $p=20$, $0.29$ at $p=21$ and $2.16$ at $p=40$.`,
          "At $p=n$ the model just interpolates and every noise direction is fit with a huge coefficient: the variance peak.",
          String.raw`(c) For $p>n$ there are many interpolators and the pseudoinverse picks the one with minimum $\|\beta\|$. As $p$ grows, $\sigma_{\min}$ of the $n\times p$ design rises again, so the minimum-norm interpolator spreads weight over many directions and its variance shrinks. This produces the second descent in test error, but only for benign data and with implicit regularization from the minimum-norm choice.`,
          String.raw`Practical message: never choose model size by training error, and do not evaluate at $p\approx n$ with an unregularized fit.`
        ]
      }
    ]
  },
  "c:eigenvalues-and-eigenvectors": {
    intro: "An eigenvector is a nonzero vector that a square matrix sends to a scalar multiple of itself. The multiplier is the eigenvalue. This includes negative multipliers, which flip direction, and zero, which sends the vector to zero.",
    formula: String.raw`Av=\lambda v,\quad v\ne 0,\qquad (A-\lambda I)v=0`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Find eigenpairs by hand and use them to compute a tenth power",
        problem: String.raw`Let $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$ be a one-step transition of a two-factor linear model. Find its eigenvalues and eigenvectors using the trace and determinant, check that they are consistent, and use them to compute $A^{10}x_0$ for $x_0=(3,0)$ without multiplying ten matrices.`,
        steps: [
          String.raw`The eigenvalues solve $\lambda^2-\operatorname{tr}(A)\lambda+\det A=0$. Here $\operatorname{tr}A=7$ and $\det A=12-2=10$, so $\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$ and $\lambda_1=5$, $\lambda_2=2$. Consistency checks: the sum is $7$ and the product is $10$.`,
          String.raw`For $\lambda=5$ solve $(A-5I)v=0$: $\begin{pmatrix}-1&1\\2&-2\end{pmatrix}v=0$, so $v_1=(1,1)$. For $\lambda=2$: $\begin{pmatrix}2&1\\2&1\end{pmatrix}v=0$, so $v_2=(1,-2)$. Verify one: $Av_2=(4-2,\,2-6)=(2,-4)=2v_2$.`,
          String.raw`The matrix is not symmetric, and the eigenvectors are not orthogonal: $v_1\cdot v_2=1-2=-1\ne0$. We can still use them as a basis because they are linearly independent.`,
          "Expand the start vector in the eigenbasis: $x_0=(3,0)=2v_1+v_2$, since $2(1,1)+(1,-2)=(3,0)$.",
          String.raw`Apply the power: $A^{10}x_0=2\cdot5^{10}v_1+2^{10}v_2$. With $5^{10}=9{,}765{,}625$ and $2^{10}=1024$ this is $(19{,}531{,}250+1024,\;19{,}531{,}250-2048)=(19{,}532{,}274,\;19{,}529{,}202)$.`,
          String.raw`Interpretation: the $5^{10}$ term dominates, so the direction of $A^{k}x_0$ converges to $v_1=(1,1)$ and the ratio of the two entries is already $1.00016$ at $k=10$. The long-run behavior is set by the largest $|\lambda|$.`
        ],
        result: String.raw`Eigenvalues $5$ and $2$ with eigenvectors $(1,1)$ and $(1,-2)$, and $A^{10}(3,0)=(19{,}532{,}274,\,19{,}529{,}202)$. Decompose into eigen-directions once, then powers become scalar powers. This is also the reason repeated application of a matrix aligns any generic vector with the dominant eigenvector.`
      },
      {
        tag: "Real world · time series",
        title: "Stationarity of an AR(2) model from the eigenvalues of its companion matrix",
        problem: String.raw`A quant fits $x_t=\varphi_1x_{t-1}+\varphi_2x_{t-2}+\varepsilon_t$ to a spread. Rewrite it as a one-step linear system, find the eigenvalues of the companion matrix for $(\varphi_1,\varphi_2)=(1.2,-0.35)$, $(1.2,-0.2)$ and $(1.5,-0.4)$, and decide which ones are stationary and what half-life to quote.`,
        steps: [
          String.raw`Stack the state $s_t=(x_t,x_{t-1})$. Then $s_t=Cs_{t-1}+(\varepsilon_t,0)$ with companion matrix $$C=\begin{pmatrix}\varphi_1&\varphi_2\\1&0\end{pmatrix}.$$ Without noise the state evolves as $s_t=C^ts_0$, so the long-run behavior is controlled by the eigenvalues of $C$.`,
          String.raw`The characteristic equation is $\lambda^2-\varphi_1\lambda-\varphi_2=0$. For $(1.2,-0.35)$ this is $\lambda^2-1.2\lambda+0.35=0$, with roots $0.7$ and $0.5$. Both have modulus below 1, so shocks die out and the series is stationary.`,
          String.raw`For $(1.2,-0.2)$ the equation is $\lambda^2-1.2\lambda+0.2=0$, with roots $1$ and $0.2$. A root exactly at $1$ is a unit root: shocks never decay and the series is a random walk in disguise. Regressions on levels are then spurious.`,
          String.raw`For $(1.5,-0.4)$ the roots are $1.153$ and $0.347$. The largest exceeds 1, so the model is explosive: after $k$ steps a shock is multiplied by $1.153^k$ (about $4\times$ after 10 steps).`,
          String.raw`The half-life of a shock in the stationary case is set by the dominant root: $\dfrac{\ln0.5}{\ln0.7}\approx1.94$ steps. After roughly two periods half the deviation from the mean has disappeared.`
        ],
        result: "Only the first parameter pair is mean-reverting, with half-life about 1.9 steps. The rule is simple: all eigenvalues of the companion matrix must lie strictly inside the unit circle. A fitted model whose largest root is $0.99$ or above is effectively non-stationary and should not be traded as mean-reverting without a test."
      }
    ],
    takeaway: "The zero vector is never an eigenvector. Any nonzero scaling of an eigenvector gives the same eigenvalue.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "Eigenvalue facts that save computation",
        question: String.raw`A $3\times3$ matrix $A$ has $\operatorname{tr}A=6$, $\det A=6$ and $\operatorname{tr}(A^2)=14$. Find its eigenvalues. Then compute $\det(A^2+I)$, $\operatorname{tr}(A^{-1})$, and the rank of $A^2-3A+2I$. Is $A$ guaranteed to be diagonalizable?`,
        hint: String.raw`Use $\sum\lambda_i=\operatorname{tr}A$, $\prod\lambda_i=\det A$ and $\sum\lambda_i^2=\operatorname{tr}(A^2)$ to find the elementary symmetric sums. Matrix functions act on the eigenvalues.`,
        answer: [
          String.raw`Let $e_1=\sum\lambda_i=6$ and $e_3=\prod\lambda_i=6$. From $\sum\lambda_i^2=14=e_1^2-2e_2$ we get $e_2=(36-14)/2=11$. The characteristic polynomial is $\lambda^3-6\lambda^2+11\lambda-6=(\lambda-1)(\lambda-2)(\lambda-3)$, so the eigenvalues are $1,2,3$.`,
          String.raw`$\det(A^2+I)=\prod(\lambda_i^2+1)=2\cdot5\cdot10=100$. For the inverse, $\operatorname{tr}(A^{-1})=\sum1/\lambda_i=1+\tfrac12+\tfrac13=\tfrac{11}{6}$.`,
          String.raw`The polynomial $p(\lambda)=\lambda^2-3\lambda+2=(\lambda-1)(\lambda-2)$ has values $0,0,2$ on the three eigenvalues. For a diagonalizable matrix the eigenvalues of $p(A)$ are these values, so $p(A)$ has rank $1$.`,
          "The eigenvalues are distinct, and eigenvectors for distinct eigenvalues are linearly independent, so $A$ is diagonalizable. Distinct eigenvalues are sufficient (not necessary) for diagonalizability, which is the property one checks first in an interview."
        ]
      },
      {
        tag: "Real world · optimization for deep learning",
        title: "Why the largest Hessian eigenvalue caps the learning rate",
        question: String.raw`Gradient descent on a quadratic loss with Hessian eigenvalues $1$ and $100$ updates each eigen-direction by a factor $1-\eta\lambda$. Find the range of stable learning rates, the step count to shrink the error by $10^{-3}$ at $\eta=0.01$ and at the best fixed rate, and explain what limits the speed.`,
        hint: String.raw`Along eigendirection $i$ the error is multiplied by $(1-\eta\lambda_i)$ each step. Convergence needs $|1-\eta\lambda_i|<1$ for every $i$.`,
        answer: [
          String.raw`Stability needs $|1-100\eta|<1$ and $|1-\eta|<1$, so $0<\eta<2/100=0.02$. At exactly $\eta=0.02$ the factor is $-1$ (the iterate oscillates forever) and at $\eta=0.0205$ it diverges, because the largest eigenvalue dictates the limit.`,
          String.raw`At $\eta=0.01$ the factors are $1-0.01=0.99$ (direction with $\lambda=1$) and $1-1=0$ (direction with $\lambda=100$). The slow direction needs $0.99^k\le10^{-3}$, i.e. $k=\ln10^{-3}/\ln0.99\approx687.3$, so about $688$ steps.`,
          String.raw`The best fixed rate equalizes the two extreme factors: $1-\eta=-(1-100\eta)$ gives $\eta=2/101\approx0.0198$ with factors $\pm0.9802$. Then $k=\ln10^{-3}/\ln0.9802\approx345$, so about $346$ steps, only twice as fast.`,
          String.raw`The best contraction factor is $\dfrac{\kappa-1}{\kappa+1}$ with $\kappa=\lambda_{\max}/\lambda_{\min}=100$, so the number of steps scales like $\kappa$. Conditioning, not the size of the problem, sets the speed, which motivates preconditioning, adaptive optimizers and momentum.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Spectral radius below 1 but the norm grows first",
        question: String.raw`Let $J=\begin{pmatrix}0.9&1\\0&0.9\end{pmatrix}$. Its spectral radius is $0.9<1$, so $J^k\to0$. Compute $J^k$ in closed form, find where the largest entry peaks and how large it gets, and explain why this matters for recurrent networks and for stability of linear dynamics.`,
        hint: "Write $J=0.9I+N$ with $N^2=0$ and expand with the binomial theorem.",
        answer: [
          String.raw`$J=0.9I+N$ with $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ and $N^2=0$, and $0.9I$ commutes with $N$, so $J^k=0.9^kI+k\,0.9^{k-1}N=\begin{pmatrix}0.9^k&k\,0.9^{k-1}\\0&0.9^k\end{pmatrix}$. $J$ has a single eigenvalue $0.9$ with one eigenvector, so it is not diagonalizable.`,
          String.raw`The off-diagonal entry $f(k)=k\,0.9^{k-1}$ increases while $f(k+1)/f(k)=0.9(k+1)/k>1$, i.e. while $k<9$. It peaks at $k=9$ and $k=10$ with value $\approx3.874$. The spectral-norm peak is $\|J^9\|_2\approx3.91$.`,
          String.raw`The norm only returns below $1$ much later (about $k=35$, where $\|J^{35}\|_2\approx0.97$), even though the eigenvalues are all $0.9$ and $0.9^{35}\approx0.025$. The decay rate is eventually $0.9^k$ but the transient is amplified by the non-normality of $J$.`,
          String.raw`Lesson: the spectral radius controls the asymptotic rate only. For non-normal matrices (weights in recurrent networks, control systems, Markov operators) the transient can be large, so check $\|J^k\|$ or the pseudospectrum, and prefer orthogonal or normal recurrences when you need stable gradients.`
        ]
      }
    ]
  },
  "c:characteristic-polynomial": {
    intro: "The characteristic polynomial of a square matrix turns the eigenvalue problem into finding roots of a polynomial. At any root, subtracting that scalar from the diagonal makes the matrix singular, leaving at least one nonzero vector in its null space.",
    formula: String.raw`p_A(\lambda)=\det(\lambda I-A),\qquad p_A(\lambda)=0\iff \lambda\text{ is an eigenvalue of }A`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Eigenvalues of an equicorrelation matrix and the valid range of correlation",
        problem: String.raw`A risk team models three assets with a common pairwise correlation $\rho$, so $R=(1-\rho)I+\rho\mathbf 1\mathbf 1^T$. Find the characteristic polynomial, the eigenvalues, the range of $\rho$ for which $R$ is a valid correlation matrix, and what fraction of the variance the market mode carries at $\rho=0.5$.`,
        steps: [
          String.raw`Write $\lambda I-R=(\lambda-1+\rho)I-\rho\mathbf 1\mathbf 1^T$. By the matrix determinant lemma for a rank-one update, $\det(sI-\rho\mathbf 1\mathbf 1^T)=s^{N-1}(s-N\rho)$ with $s=\lambda-1+\rho$ and $N=3$.`,
          String.raw`So $$\det(\lambda I-R)=(\lambda-1+\rho)^2(\lambda-1-2\rho).$$ The eigenvalues are $1+2\rho$ (eigenvector $\mathbf 1$, the market mode) and $1-\rho$ with multiplicity $2$ (every direction orthogonal to $\mathbf 1$).`,
          String.raw`Check at $\rho=0.5$: the eigenvalues are $2,\,0.5,\,0.5$. Their sum is $3=\operatorname{tr}R$ and their product is $0.5=\det R$, and the polynomial expands to $\lambda^3-3\lambda^2+2.25\lambda-0.5=(\lambda-2)(\lambda-0.5)^2$.`,
          String.raw`Validity requires all eigenvalues to be nonnegative: $1-\rho\ge0$ and $1+2\rho\ge0$, so $-\tfrac12\le\rho\le1$ (in general $-\tfrac1{N-1}\le\rho\le1$). At $\rho=-0.6$ the smallest eigenvalue is $1+2(-0.6)=-0.2<0$: three assets cannot all be pairwise correlated at $-0.6$.`,
          String.raw`At $\rho=0.5$ the market mode carries $2/3\approx67\%$ of the total variance $3$. A single common factor explains two thirds of the risk, so diversification across these assets is limited.`
        ],
        result: String.raw`Eigenvalues $1+2\rho$ (once) and $1-\rho$ (twice); valid for $-1/2\le\rho\le1$. A stress test that lowers the correlation below the bound produces a matrix that is not positive semidefinite, and any optimizer that uses it will report negative variances. The characteristic polynomial is the fastest way to find such bounds exactly.`
      },
      {
        tag: "Real world · population modeling",
        title: "Long-run growth rate of an age-structured population from its characteristic polynomial",
        problem: "A Leslie matrix models three age classes with fertility $1.5$ in class 2 and $1.0$ in class 3, and survival $0.6$ from class 1 to 2 and $0.5$ from class 2 to 3. Find the characteristic polynomial, the long-run growth rate, and the stable age distribution, and explain how an analyst would use them.",
        steps: [
          String.raw`The matrix is $$L=\begin{pmatrix}0&1.5&1\\0.6&0&0\\0&0.5&0\end{pmatrix}.$$ Expanding $\det(\lambda I-L)$ gives $\lambda^3-0.9\lambda-0.3=0$. The $0.9$ equals $1.5\cdot0.6$, the product of fertility and survival over one generation of length two, and the $0.3$ equals $1\cdot0.6\cdot0.5$ over a cycle of length three.`,
          String.raw`The polynomial has exactly one positive root, by Descartes' rule (one sign change). Test: $p(1)=1-0.9-0.3=-0.2<0$ and $p(1.1)=1.331-0.99-0.3=0.041>0$, so the root is in $(1,1.1)$; refining gives $\lambda\approx1.0847$.`,
          String.raw`The dominant eigenvalue is the asymptotic growth factor, so the population grows by about $8.5\%$ per period. If the root were below $1$ the population would be shrinking toward extinction.`,
          String.raw`The stable age distribution is the eigenvector for $\lambda=1.0847$. Solving $L v=\lambda v$ with $v_1$ unknown gives $v=(1,\;0.6/\lambda,\;0.5\cdot0.6/\lambda^2)$. Normalizing to sum $1$ gives about $(0.553,\,0.306,\,0.141)$.`,
          String.raw`Use: the distribution says which age class to monitor, and sensitivity of $\lambda$ to survival or fertility tells where an intervention (for example improving juvenile survival) has the most effect on growth.`
        ],
        result: String.raw`The long-run growth is $8.5\%$ per period with about $55\%$, $31\%$ and $14\%$ of the population in the three classes. The same structure (non-negative matrix, one dominant root) appears in customer cohort models and in PageRank, and the characteristic polynomial gives the growth rate without simulation.`
      }
    ],
    takeaway: "A repeated root does not guarantee the same number of independent eigenvectors. Compute the null space at that root to count them.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "Use Cayley-Hamilton to get high powers and the inverse",
        question: String.raw`For $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, find the characteristic polynomial, then use the Cayley-Hamilton theorem to express $A^2$, $A^3$ and $A^4$ as combinations of $A$ and $I$, and to find $A^{-1}$ without row reduction.`,
        hint: String.raw`Cayley-Hamilton says $p(A)=0$. For a $2\times2$ matrix this gives $A^2=\operatorname{tr}(A)\,A-\det(A)\,I$.`,
        answer: [
          String.raw`$\operatorname{tr}A=5$ and $\det A=4-6=-2$, so $p(\lambda)=\lambda^2-5\lambda-2$. Cayley-Hamilton: $A^2=5A+2I=\begin{pmatrix}7&10\\15&22\end{pmatrix}$ (check: $1\cdot1+2\cdot3=7$).`,
          String.raw`Multiply by $A$: $A^3=5A^2+2A=5(5A+2I)+2A=27A+10I=\begin{pmatrix}37&54\\81&118\end{pmatrix}$. Again: $A^4=27A^2+10A=27(5A+2I)+10A=145A+54I=\begin{pmatrix}199&290\\435&634\end{pmatrix}$. Each step reduces the degree back to at most one, so no multiplication of full matrices is needed after the first.`,
          String.raw`For the inverse rearrange $A^2-5A=2I$ into $A(A-5I)=2I$, so $A^{-1}=\tfrac12(A-5I)=\begin{pmatrix}-2&1\\1.5&-0.5\end{pmatrix}$.`,
          String.raw`Takeaway: every power of an $n\times n$ matrix is a combination of $I,A,\dots,A^{n-1}$. This is how recurrences and matrix functions are evaluated cheaply, and why the minimal polynomial bounds how many Krylov vectors are needed. Always sanity check with the trace: $\operatorname{tr}(A^2)=7+22=29=\operatorname{tr}(A)^2-2\det A=25+4$.`
        ]
      },
      {
        tag: "Real world · econometrics",
        title: "Complex roots mean oscillation: an AR(2) cycle",
        question: String.raw`A macro series follows $x_t=x_{t-1}-0.5x_{t-2}+\varepsilon_t$. Find the characteristic roots, show the process is stationary, and read off the length of the cycle and how fast a shock fades.`,
        hint: String.raw`Solve $\lambda^2-\lambda+0.5=0$. Write each root as $re^{\pm i\theta}$; the cycle has period $2\pi/\theta$ and the envelope decays like $r^k$.`,
        answer: [
          String.raw`$\lambda^2-\lambda+0.5=0$ has discriminant $1-2=-1$, so $\lambda=\dfrac{1\pm i}{2}=0.5\pm0.5i$. The roots are complex conjugates because the coefficients are real.`,
          String.raw`The modulus is $r=\sqrt{0.5^2+0.5^2}=0.7071<1$, so the process is stationary. The angle is $\theta=45^\circ=\pi/4$.`,
          String.raw`A complex pair makes the impulse response a damped oscillation $r^k\cos(k\theta+\phi)$. The period is $2\pi/\theta=8$ steps (for example 8 quarters, a two-year cycle).`,
          "The envelope halves when $0.7071^k=0.5$, i.e. $k=2$ steps. So shocks produce a visible cycle of period 8 that fades within a few cycles. Negative real roots would instead produce alternating signs with period 2, and a modulus near 1 would give a long-lived, persistent cycle."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "AB and BA have the same nonzero eigenvalues",
        question: String.raw`Let $A$ be $m\times n$ and $B$ be $n\times m$. Prove that $AB$ and $BA$ share the same nonzero eigenvalues, verify with $A=\begin{pmatrix}1\\2\end{pmatrix}$ and $B=\begin{pmatrix}1&1\end{pmatrix}$, and give a use in data science.`,
        hint: String.raw`If $ABv=\lambda v$ with $\lambda\ne0$, look at the vector $Bv$ and apply $BA$ to it.`,
        answer: [
          String.raw`Suppose $ABv=\lambda v$ with $\lambda\ne0$. Then $Bv\ne0$ (otherwise $\lambda v=ABv=0$), and $BA(Bv)=B(ABv)=\lambda(Bv)$. So $\lambda$ is also an eigenvalue of $BA$ with eigenvector $Bv$. The argument is symmetric.`,
          String.raw`Example: $AB=\begin{pmatrix}1&1\\2&2\end{pmatrix}$ has trace $3$ and determinant $0$, so eigenvalues $3$ and $0$. $BA=(1\cdot1+1\cdot2)=(3)$ is $1\times1$ with eigenvalue $3$. The nonzero eigenvalue matches and the extra eigenvalue of $AB$ is $0$.`,
          String.raw`Polynomial form: $\lambda^n\det(\lambda I_m-AB)=\lambda^m\det(\lambda I_n-BA)$, so the characteristic polynomials differ only by a power of $\lambda$ (extra zero eigenvalues).`,
          String.raw`Use: for $n$ samples and $p\gg n$ features, the covariance $X^TX/n$ is $p\times p$ but has the same nonzero eigenvalues as the $n\times n$ Gram matrix $XX^T/n$. PCA and kernel methods work with the small matrix and map eigenvectors back with $v=X^Tu$.`
        ]
      }
    ]
  },
  "c:diagonalisation-and-matrix-powers": {
    intro: "Diagonalization writes a matrix in a basis of independent eigenvectors. In this basis the matrix just scales each coordinate. Repeated application then raises the individual scaling factors to a power rather than multiplying full matrices repeatedly.",
    formula: String.raw`A=PDP^{-1},\qquad A^k=PD^kP^{-1},\qquad D^k=\operatorname{diag}(\lambda_1^k,\ldots,\lambda_n^k)`,
    visual: {kind:"flow",steps:["Express input in the eigenvector basis","Raise each eigenvalue to the desired power","Map the scaled coordinates back"],caption:"Intermediate changes of basis cancel, leaving independent scalar powers."},
    examples: [
      {
        tag: "Interview · quant developer",
        title: "Closed form for Fibonacci numbers by diagonalizing the step matrix",
        problem: String.raw`Write the Fibonacci recurrence as $\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=M\begin{pmatrix}F_n\\F_{n-1}\end{pmatrix}$ with $M=\begin{pmatrix}1&1\\1&0\end{pmatrix}$. Diagonalize $M$, derive Binet's formula, evaluate $F_{50}$, and explain how to compute $F_n$ exactly in $O(\log n)$ operations.`,
        steps: [
          String.raw`The characteristic polynomial is $\lambda^2-\lambda-1$, with roots $\varphi=\dfrac{1+\sqrt5}{2}\approx1.618$ and $\psi=\dfrac{1-\sqrt5}{2}\approx-0.618$. Eigenvectors are $(\varphi,1)$ and $(\psi,1)$, which are independent, so $M=PDP^{-1}$ with $D=\operatorname{diag}(\varphi,\psi)$.`,
          String.raw`Then $M^n=PD^nP^{-1}$ and, reading the top-right entry of $M^n$ (which equals $F_n$), $$F_n=\frac{\varphi^n-\psi^n}{\sqrt5}.$$ Check at $n=1$: $(\varphi-\psi)/\sqrt5=\sqrt5/\sqrt5=1$.`,
          String.raw`Evaluate $n=10$: $\varphi^{10}=122.992$ and $\psi^{10}=0.0081$, so $F_{10}=(122.992-0.008)/2.236=55$. For $n=20$ the same formula gives $6765$, matching the table of Fibonacci numbers.`,
          String.raw`For $n=50$, $|\psi|^{50}\approx3.6\times10^{-11}$ is negligible, so $F_{50}=\mathrm{round}(\varphi^{50}/\sqrt5)=12{,}586{,}269{,}025$. In floating point the rounding trick is reliable only for moderate $n$ because $\varphi^n$ is inexact.`,
          String.raw`For exact large values compute $M^n$ with integers by repeated squaring: write $n$ in binary and square $M$ about $\log_2n$ times. That is $O(\log n)$ matrix multiplications instead of $n$ additions, and no rounding.`
        ],
        result: String.raw`$F_n=(\varphi^n-\psi^n)/\sqrt5$ and $F_{50}=12{,}586{,}269{,}025$. Diagonalization turns a recurrence into scalar powers: the growth rate $\varphi\approx1.618$ is the dominant eigenvalue. For exact integers use binary exponentiation of the integer matrix, the standard fast approach.`
      },
      {
        tag: "Real world · volatility forecasting",
        title: "Multi-day variance forecast from a GARCH-type recursion",
        problem: String.raw`A volatility model gives expected daily variance $v_{k+1}=\omega+\beta v_k$ with $\beta=0.98$ and $\omega=2\times10^{-6}$. The long-run variance is $10^{-4}$ (1% daily volatility) and today's is $4\times10^{-4}$ (2%). Forecast volatility $k$ days out, the half-life of the gap, and a 20-day average annualized volatility.`,
        steps: [
          String.raw`Write the recursion as a matrix on $(v_k,1)$: $\begin{pmatrix}v_{k+1}\\1\end{pmatrix}=\begin{pmatrix}0.98&2\times10^{-6}\\0&1\end{pmatrix}\begin{pmatrix}v_k\\1\end{pmatrix}$. The eigenvalues are $0.98$ and $1$. The eigenvalue $1$ carries the long-run level and $0.98$ governs the decay.`,
          String.raw`Diagonalize to get $v_k=\bar v+\beta^k(v_0-\bar v)$ with $\bar v=\omega/(1-\beta)=10^{-4}$. With $v_0-\bar v=3\times10^{-4}$, $v_{10}=10^{-4}+0.98^{10}\cdot3\times10^{-4}=10^{-4}+0.8171\cdot3\times10^{-4}=3.451\times10^{-4}$.`,
          String.raw`Volatility forecasts (square roots): day 1 $1.985\%$, day 5 $1.927\%$, day 10 $1.858\%$, day 20 $1.733\%$, day 60 $1.376\%$. The volatility decays toward $1\%$ but slowly, so a high-volatility regime is persistent.`,
          String.raw`Half-life of the gap $v_k-\bar v$: $\dfrac{\ln0.5}{\ln0.98}\approx34.3$ days. After 34 trading days, half of today's excess variance has gone.`,
          String.raw`The 20-day average variance is $\bar v+(v_0-\bar v)\dfrac1{20}\sum_{k=0}^{19}0.98^k$, which equals about $3.443\times10^{-4}$. Annualize with $\sqrt{252\cdot3.443\times10^{-4}}\approx29.5\%$, below today's $2\sqrt{252}\approx31.7\%$ and well above the long-run $15.9\%$.`
        ],
        result: String.raw`Quote a 20-day volatility near $29.5\%$ annualized, not the spot $31.7\%$ and not the long-run $15.9\%$: the forecast term structure slopes down toward the mean at rate $0.98^k$. Use the term structure, not the current volatility, to price a one-month option or to size a position over a month.`
      }
    ],
    takeaway: "Do not raise each entry of A to the power. Only the diagonal entries in D are powered, and the formula requires a full eigenvector basis.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "A linear recurrence solved by diagonalization",
        question: "A sequence satisfies $a_n=3a_{n-1}-2a_{n-2}$ with $a_0=0$, $a_1=1$. Write it as a matrix power, diagonalize, give a closed form, compute $A^5$, and estimate $a_{50}$.",
        hint: String.raw`Use the state $(a_n,a_{n-1})$ and the matrix $A=\begin{pmatrix}3&-2\\1&0\end{pmatrix}$. The eigenvalues solve $\lambda^2-3\lambda+2=0$.`,
        answer: [
          String.raw`$\begin{pmatrix}a_n\\a_{n-1}\end{pmatrix}=A\begin{pmatrix}a_{n-1}\\a_{n-2}\end{pmatrix}$ with $A=\begin{pmatrix}3&-2\\1&0\end{pmatrix}$. The characteristic polynomial is $\lambda^2-3\lambda+2=(\lambda-1)(\lambda-2)$, so the eigenvalues are $2$ and $1$.`,
          String.raw`The general term is $a_n=c_12^n+c_21^n$. Use $a_0=0$ and $a_1=1$: $c_1+c_2=0$ and $2c_1+c_2=1$, so $c_1=1$ and $c_2=-1$. Hence $a_n=2^n-1$. Check: $a_2=3\cdot1-0=3=2^2-1$.`,
          String.raw`$A^5$: since $A^n=\begin{pmatrix}a_{n+1}&-2a_n\\a_n&-2a_{n-1}\end{pmatrix}$ and $a_n=2^n-1$ gives $a_6=63$, $a_5=31$, $a_4=15$, we get $A^5=\begin{pmatrix}63&-62\\31&-30\end{pmatrix}$.`,
          String.raw`$a_{50}=2^{50}-1\approx1.126\times10^{15}$. The dominant eigenvalue $2$ gives doubling at each step. Trap: a repeated eigenvalue would add a term $n\lambda^n$, so always check whether the roots are distinct.`
        ]
      },
      {
        tag: "Real world · deep learning",
        title: "Exploding and vanishing gradients in a linear recurrent network",
        question: "A linear RNN has recurrent weight matrix $W$ with eigenvalues $1.05$ and $0.9$ in two independent directions. Over a sequence of length $100$, how much is a signal or gradient component along each direction amplified or damped? What about length $200$ for the larger one, and what does this imply for training?",
        hint: String.raw`After $T$ steps a component along an eigenvector is multiplied by $\lambda^T$.`,
        answer: [
          String.raw`Along an eigen-direction with eigenvalue $\lambda$ the backpropagated signal after $T$ steps is $\lambda^T$ times the original (for a diagonalizable $W$ with no nonlinearity).`,
          String.raw`For $T=100$: $1.05^{100}\approx131.5$ (explodes) and $0.9^{100}\approx2.7\times10^{-5}$ (vanishes). For $T=200$: $1.05^{200}\approx17{,}293$.`,
          String.raw`So a single direction dominates by a factor of about $5\times10^6$ at $T=100$, the gradient mostly points along the unstable direction, and information along the decaying direction is effectively lost beyond a few dozen steps.`,
          "Remedies follow from the eigenvalue picture: gradient clipping for exploding values, orthogonal or unitary initialization (eigenvalue modulus exactly 1), gated units such as the LSTM, and state-space models that parametrize eigenvalues inside the unit circle. Trap: the nonlinearities in a real RNN change the numbers, but the exponential structure remains."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Idempotent matrices are always diagonalizable",
        question: "Suppose $A^2=A$ (a projection, not necessarily orthogonal). Show that the only possible eigenvalues are $0$ and $1$ and that $A$ is diagonalizable, and give an example where the eigenvectors are not orthogonal and the operator norm exceeds $1$.",
        hint: "Every $x$ splits as $x=Ax+(x-Ax)$. Check which space each part lies in.",
        answer: [
          String.raw`If $Av=\lambda v$ with $v\ne0$ then $A^2v=\lambda^2v$ and $A^2v=Av=\lambda v$, so $\lambda^2=\lambda$ and $\lambda\in\{0,1\}$.`,
          String.raw`For any $x$ write $x=Ax+(x-Ax)$. Then $Ax\in\operatorname{Col}(A)$ and $A(x-Ax)=Ax-A^2x=0$, so $x-Ax\in\operatorname{Null}(A)$. Also $\operatorname{Col}(A)\cap\operatorname{Null}(A)=\{0\}$ since $Ay=y$ on the column space. Therefore $\mathbb R^n=\operatorname{Col}(A)\oplus\operatorname{Null}(A)$ is a basis of eigenvectors for $1$ and $0$.`,
          String.raw`Example: $P=\begin{pmatrix}1&1\\0&0\end{pmatrix}$ satisfies $P^2=P$, with eigenvectors $(1,0)$ for $1$ and $(1,-1)$ for $0$. They are not orthogonal, so $P$ is an oblique projection, and $\|P\|_2=\sqrt2>1$.`,
          String.raw`Symmetric idempotents are the orthogonal projections ($\|P\|_2=1$), such as the hat matrix in regression. Oblique projections appear in instrumental variables and in instrumented-hedging constructions, where noise can be amplified by $\|P\|_2>1$.`
        ]
      }
    ]
  },
  "c:the-spectral-theorem-for-symmetric-matrices": {
    intro: "Every real symmetric matrix has a full orthonormal basis of eigenvectors and all its eigenvalues are real. This is the spectral theorem. In those axes the matrix is diagonal, so a symmetric transformation can be understood as independent scalings in perpendicular directions.",
    formula: String.raw`A=A^T\quad\Longrightarrow\quad A=Q\Lambda Q^T,\quad Q^TQ=I,\quad\Lambda=\operatorname{diag}(\lambda_1,\ldots,\lambda_n),\ \lambda_i\in\mathbb R`,
    examples: [
      {
        tag: "Interview · ML research",
        title: "PCA of a 2 by 2 covariance matrix by hand",
        problem: String.raw`A dataset has covariance $C=\begin{pmatrix}5&2\\2&2\end{pmatrix}$. Find the eigenvalues and orthonormal eigenvectors, the angle of the first principal axis, the share of variance it explains, and verify that the variance along the direction of angle $\theta$ is maximized there.`,
        steps: [
          String.raw`$\operatorname{tr}C=7$ and $\det C=10-4=6$, so $\lambda^2-7\lambda+6=(\lambda-6)(\lambda-1)$: $\lambda_1=6$ and $\lambda_2=1$. All eigenvalues are real, as the spectral theorem guarantees for a symmetric matrix.`,
          String.raw`For $\lambda=6$: $(C-6I)v=\begin{pmatrix}-1&2\\2&-4\end{pmatrix}v=0$ gives $v_1=(2,1)/\sqrt5$. For $\lambda=1$: $\begin{pmatrix}4&2\\2&1\end{pmatrix}v=0$ gives $v_2=(-1,2)/\sqrt5$. Then $v_1\cdot v_2=(-2+2)/5=0$: orthogonal automatically.`,
          String.raw`Write $C=Q\Lambda Q^T$ with $Q=[v_1\;v_2]$ and $\Lambda=\operatorname{diag}(6,1)$. In the new coordinates the features are uncorrelated and have variances $6$ and $1$.`,
          String.raw`The first axis makes angle $\arctan(1/2)\approx26.57^\circ$ with the $x$-axis. It explains $6/7\approx85.7\%$ of the total variance $7$.`,
          String.raw`Check by brute force: the variance along $u=(\cos\theta,\sin\theta)$ is $u^TCu=5\cos^2\theta+4\cos\theta\sin\theta+2\sin^2\theta$. At $\theta=26.57^\circ$ ($\cos=0.894$, $\sin=0.447$) this is $4+1.6+0.4=6.0$. At $\theta=0$ it is only $5$ and at $45^\circ$ it is $5.5$. The maximum of $u^TCu$ over unit vectors is $\lambda_{\max}$.`
        ],
        result: String.raw`Principal variances $6$ and $1$ along orthogonal axes at $26.57^\circ$ and $116.57^\circ$; the first component explains $85.7\%$ of the variance. The spectral theorem is what makes PCA well-defined: a real orthonormal eigenbasis always exists, so rotating to it decorrelates the data exactly.`
      },
      {
        tag: "Real world · portfolio risk",
        title: "Eigen-decomposition of a three-asset covariance matrix",
        problem: String.raw`Three assets have volatilities $20\%$, $25\%$, $30\%$ and correlations $0.7$ (assets 1-2), $0.5$ (1-3), $0.6$ (2-3). Build the covariance matrix, find its eigenvalues, interpret the top eigenvector, and bound the variance of the equal-weight portfolio using the spectrum.`,
        steps: [
          String.raw`Covariances are $\sigma_i\sigma_j\rho_{ij}$, giving $$\Sigma=\begin{pmatrix}0.04&0.035&0.03\\0.035&0.0625&0.045\\0.03&0.045&0.09\end{pmatrix}.$$ The trace is $0.1925$ (the total variance).`,
          String.raw`The eigenvalues are $0.1431$, $0.0351$ and $0.0143$, summing to $0.1925$. As shares of total variance: $74.3\%$, $18.2\%$ and $7.5\%$. The first mode dominates because all correlations are positive.`,
          String.raw`The top eigenvector has magnitudes $(0.402,\,0.573,\,0.714)$, all with the same sign. It is a "market" factor in which every asset moves together, with weights larger for the riskier assets. The other two eigenvectors have mixed signs (spreads between assets).`,
          String.raw`Equal weights $w=(1/3,1/3,1/3)$: variance $w^T\Sigma w=0.04583$, volatility $21.4\%$. With $\|w\|^2=1/3$ the Rayleigh bounds are $\lambda_{\min}\|w\|^2=0.00478\le w^T\Sigma w\le\lambda_{\max}\|w\|^2=0.0477$, so volatility lies between $6.9\%$ and $21.8\%$.`,
          String.raw`The equal-weight portfolio is almost entirely exposed to the market mode: $95\%$ of its variance comes from the top eigendirection. To really diversify one would tilt toward the lower-eigenvalue directions (long-short spreads), which is what risk-parity on principal components does.`
        ],
        result: String.raw`Equal weight gives $21.4\%$ volatility, close to the upper bound $21.8\%$, so the portfolio is nearly a pure bet on the market factor. The eigenvalues are variances of uncorrelated portfolios (the principal portfolios), whose square roots $0.120$, $0.187$, $0.378$ are their volatilities. Spectral thinking turns the correlation matrix into a list of independent risk sources.`
      }
    ],
    takeaway: "A repeated eigenvalue does not identify individual axes uniquely. You can choose any orthonormal basis within its eigenspace, the space of vectors it scales.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Why symmetric matrices have real eigenvalues and orthogonal eigenvectors",
        question: String.raw`Prove that a real symmetric matrix has real eigenvalues, and that eigenvectors for distinct eigenvalues are orthogonal. Check the $2\times2$ formula $\lambda=\tfrac{\operatorname{tr}}{2}\pm\sqrt{(\tfrac{a-d}{2})^2+b^2}$ on $\begin{pmatrix}5&2\\2&2\end{pmatrix}$ and give a nonsymmetric counterexample.`,
        hint: String.raw`Use the complex inner product: if $Av=\lambda v$ then $v^*Av=\lambda v^*v$, and the left side equals its own conjugate when $A$ is real symmetric.`,
        answer: [
          String.raw`If $Av=\lambda v$ with $v\ne0$ (possibly complex), then $v^*Av=\lambda v^*v$. For real symmetric $A$, $(v^*Av)^*=v^*A^*v=v^*Av$, so the left side is real. Since $v^*v>0$ is real, $\lambda$ is real.`,
          String.raw`If $Av=\lambda v$ and $Aw=\mu w$ with $\lambda\ne\mu$, then $\lambda\,w^Tv=w^TAv=(Aw)^Tv=\mu\,w^Tv$. So $(\lambda-\mu)w^Tv=0$ and $w^Tv=0$.`,
          String.raw`Check the formula for $\begin{pmatrix}5&2\\2&2\end{pmatrix}$: the mean of the diagonal is $3.5$ and the radius is $\sqrt{1.5^2+2^2}=\sqrt{6.25}=2.5$, giving $\lambda=6$ and $\lambda=1$, which matches the trace and determinant.`,
          String.raw`Counterexample without symmetry: the rotation $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ has characteristic polynomial $\lambda^2+1$, with eigenvalues $\pm i$ and no real eigenvector. Symmetry is what rules this out. With repeated eigenvalues one can still choose an orthonormal basis of the eigenspace.`
        ]
      },
      {
        tag: "Real world · ML preprocessing",
        title: "PCA versus ZCA whitening",
        question: String.raw`Features have covariance $C=\begin{pmatrix}4&2\\2&2\end{pmatrix}$. Find the eigenvalues, compute the ZCA whitening matrix $C^{-1/2}$, check that the whitened covariance is the identity, and explain how it differs from PCA whitening and why you add a small $\varepsilon$.`,
        hint: String.raw`With $C=Q\Lambda Q^T$, $C^{-1/2}=Q\Lambda^{-1/2}Q^T$ and PCA whitening is $\Lambda^{-1/2}Q^T$.`,
        answer: [
          String.raw`$\operatorname{tr}C=6$ and $\det C=8-4=4$, so $\lambda=3\pm\sqrt5\approx5.236$ and $0.764$. Both are positive, so $C$ is invertible.`,
          String.raw`ZCA: $C^{-1/2}=Q\Lambda^{-1/2}Q^T=\tfrac1{\sqrt{10}}\begin{pmatrix}2&-1\\-1&3\end{pmatrix}\approx\begin{pmatrix}0.6325&-0.3162\\-0.3162&0.9487\end{pmatrix}$. Check: its square is $\tfrac1{10}\begin{pmatrix}5&-5\\-5&10\end{pmatrix}=\begin{pmatrix}0.5&-0.5\\-0.5&1\end{pmatrix}=C^{-1}$, so $C^{-1/2}CC^{-1/2}=I$.`,
          String.raw`PCA whitening $W=\Lambda^{-1/2}Q^T$ also gives identity covariance, but it rotates into the eigenbasis, so the whitened coordinates are abstract components (up to sign). ZCA includes the rotation back, so the whitened data stay as close as possible to the original features. That matters for images, where neighboring pixels stay aligned.`,
          String.raw`The factor $\lambda^{-1/2}$ is huge for tiny eigenvalues (here $1/\sqrt{0.764}=1.14$, but with eigenvalues of $10^{-8}$ it would be $10^4$), which amplifies noise. So use $(\lambda+\varepsilon)^{-1/2}$ or drop directions with tiny variance.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "How much does a small perturbation rotate the eigenvectors?",
        question: String.raw`For the symmetric matrix $M=\begin{pmatrix}3&0.1\\0.1&2.95\end{pmatrix}$ the diagonal entries are almost equal. Find its eigenvalues and the rotation of its eigenvectors away from the coordinate axes, then compare with a matrix whose diagonal is $(3,1)$. State what this implies about the stability of principal components.`,
        hint: String.raw`For a symmetric $2\times2$ matrix the rotation angle satisfies $\tan2\theta=2b/(a-d)$. The Davis-Kahan bound is $\sin\theta\lesssim\|E\|/\text{gap}$.`,
        answer: [
          String.raw`Eigenvalues: mean $2.975$, radius $\sqrt{0.025^2+0.1^2}=0.1031$, so $\lambda=3.078$ and $2.872$. The gap is only $0.206$.`,
          String.raw`The angle is $\theta=\tfrac12\arctan\dfrac{2\cdot0.1}{0.05}=\tfrac12\arctan4\approx37.98^\circ$. An off-diagonal entry of only $0.1$ rotates the eigenvectors by $38^\circ$.`,
          String.raw`With diagonal $(3,1)$ and the same off-diagonal $0.1$: $\theta=\tfrac12\arctan\dfrac{0.2}{2}\approx2.86^\circ$. The eigenvalue gap is $2$, ten times bigger.`,
          String.raw`Eigenvalues are stable under small perturbations (Weyl: they move by at most $\|E\|$), but eigenvectors are only as stable as the gap allows: $\sin\theta\le\|E\|/\text{gap}$. When two principal-component variances are close, the individual components are not identifiable from a finite sample, so do not interpret them separately. Only the subspace spanned by the near-degenerate pair is stable.`
        ]
      }
    ]
  },
  "c:positive-definite-and-semidefinite-matrices": {
    intro: "A real symmetric matrix is positive definite if its quadratic score x transpose times A times x is positive for every nonzero x. It is positive semidefinite if the score cannot be negative but may be zero. The distinction tells you whether there are flat directions.",
    formula: String.raw`A\succ0\iff x^TAx>0\ (x\ne0)\iff \lambda_i>0\ \forall i,\qquad A\succeq0\iff x^TAx\ge0\ \forall x\iff \lambda_i\ge0\ \forall i`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Why an apparently reasonable correlation matrix is not valid, and how to repair it",
        problem: String.raw`A desk builds a nearest-neighbor correlation matrix for three tenors: $R=\begin{pmatrix}1&0.9&0\\0.9&1&0.9\\0&0.9&1\end{pmatrix}$. Test whether it is positive semidefinite with leading minors and eigenvalues, exhibit a portfolio with negative variance, find the feasible range of the $(1,3)$ entry, and repair it by shrinkage.`,
        steps: [
          String.raw`Sylvester's criterion: the leading principal minors are $1$, $1-0.81=0.19$ and $\det R=-0.62$. The determinant is negative, so $R$ is not positive definite.`,
          String.raw`Eigenvalues: $1$ and $1\pm0.9\sqrt2$, i.e. $2.273$, $1$ and $-0.273$. One eigenvalue is negative, which confirms the failure and shows where the badness lives.`,
          String.raw`The eigenvector for $-0.273$ is $w=(0.5,\,-0.707,\,0.5)$, a butterfly weighting. Its variance is $w^TRw=-0.273$: the model says this portfolio has negative variance, so any risk or optimization code will break (square root of a negative number, or an unbounded optimizer).`,
          String.raw`Feasible range: keep the two $0.9$ entries and let $R_{13}=r$. Then $\det R=-r^2+1.62r-0.62\ge0$, with roots $r=0.62$ and $r=1$. So the $(1,3)$ correlation must be at least $0.62$ (it cannot be $0$ when neighbors are correlated at $0.9$: correlation obeys a triangle-type inequality).`,
          String.raw`Repair by shrinkage toward the identity: $R_\alpha=(1-\alpha)R+\alpha I$ has eigenvalues $(1-\alpha)\lambda+\alpha$. Need $(1-\alpha)(-0.273)+\alpha\ge0$, so $\alpha\ge0.273/1.273=0.214$. With $\alpha=0.25$ the eigenvalues are $0.045$, $1$ and $1.955$, a valid matrix (but nearly singular).`,
          "The alternative is to clip negative eigenvalues to zero (or a small floor) and renormalize the diagonal back to $1$, which gives correlations of about $0.729$ for the neighbors and $0.064$ for the far pair, at a Frobenius distance of about $0.35$ from the original."
        ],
        result: String.raw`$R$ is indefinite (smallest eigenvalue $-0.273$) and the $(1,3)$ correlation must lie in $[0.62,1]$. Repair with shrinkage ($\alpha\ge0.214$) or eigenvalue clipping before using $R$ in risk, simulation or portfolio optimization. Always check the smallest eigenvalue, not just the diagonal and symmetry, after any manual edit of a correlation matrix.`
      },
      {
        tag: "Real world · Gaussian processes",
        title: "Near-duplicate inputs make a kernel matrix numerically singular",
        problem: String.raw`A Gaussian process regression uses the RBF kernel $k(x,x')=\exp(-(x-x')^2/2)$ at inputs $x=(0,\,10^{-4},\,2\times10^{-4},\,1)$. The kernel matrix is positive semidefinite in theory. Explain what its eigenvalues look like, why a Cholesky factorization is unreliable, and how jitter fixes it.`,
        steps: [
          String.raw`A kernel matrix is positive semidefinite for any inputs because $c^TKc=\|\sum c_i\phi(x_i)\|^2\ge0$ in feature space. It is only semidefinite (and numerically singular) if two points have nearly identical feature vectors.`,
          String.raw`Three of the four inputs are within $2\times10^{-4}$ of each other, so their rows of $K$ differ by about $10^{-8}$ (since $1-e^{-\delta^2/2}\approx\delta^2/2$). Numerically the eigenvalues are about $(0,\,0,\,0.55,\,3.45)$: two directions are essentially null and the three near-duplicate points act as one.`,
          String.raw`The condition number is on the order of $3\times10^{16}$, at the limit of double precision. Cholesky needs every pivot to stay positive, but rounding errors of size $10^{-16}$ in pivots that should be about $10^{-8}$ or smaller can turn them negative, so the factorization may fail or return garbage (behavior varies from machine to machine).`,
          String.raw`Add jitter: replace $K$ by $K+\sigma^2I$. This shifts every eigenvalue up by $\sigma^2$, so the smallest becomes $\ge\sigma^2$ and the condition number is at most $(\lambda_{\max}+\sigma^2)/\sigma^2$. With $\sigma^2=10^{-6}$ it is about $3.5\times10^{6}$; with $10^{-8}$, about $3.5\times10^{8}$.`,
          String.raw`The jitter has a statistical meaning: it is observation noise of variance $\sigma^2$. Choose it from the data noise when you know it, otherwise as the smallest value that makes the factorization succeed.`
        ],
        result: String.raw`The matrix is positive semidefinite in exact arithmetic but numerically singular. Adding $\sigma^2I$ (jitter or noise variance) restores positive definiteness and a condition number of about $10^{6}$, at the cost of a tiny bias. Always add jitter before Cholesky of a kernel matrix, and deduplicate near-identical inputs.`
      }
    ],
    takeaway: "Positive entries do not imply positive definiteness. Check symmetry and eigenvalues, or try a positive-definite Cholesky factorization when the matrix is symmetric.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "For which t is this matrix positive definite?",
        question: String.raw`For $M=\begin{pmatrix}4&2&0\\2&5&t\\0&t&3\end{pmatrix}$, find all $t$ for which $M$ is positive definite, using pivots, then confirm the boundary with the determinant and a numerical check on either side.`,
        hint: "A symmetric matrix is positive definite exactly when all pivots in Gaussian elimination without row exchanges are positive.",
        answer: [
          String.raw`The first pivot is $4>0$. Eliminating the $(2,1)$ entry: $5-\dfrac{2^2}{4}=4>0$ is the second pivot.`,
          String.raw`The third pivot is $3-\dfrac{t^2}{4}$ (the $(3,2)$ entry $t$ is eliminated using the second pivot $4$, so we subtract $t^2/4$). It is positive iff $t^2<12$, i.e. $|t|<2\sqrt3\approx3.464$.`,
          String.raw`Check with the determinant: $\det M=4\cdot4\cdot(3-t^2/4)=48-4t^2$, which vanishes at $t=\sqrt{12}$. At $t=3.4$ the smallest eigenvalue is about $0.057>0$, and at $t=3.5$ it is about $-0.032<0$, so the transition happens exactly where predicted.`,
          String.raw`At $|t|=2\sqrt3$ the matrix is positive semidefinite and singular. Note the limit is much tighter than "diagonally dominant" would suggest (row 2 has $5>2+t$ only for $t<3$), so dominance is sufficient but not necessary.`
        ]
      },
      {
        tag: "Real world · machine learning",
        title: "Convexity and step size for logistic regression",
        question: String.raw`The Hessian of the logistic loss is $H=X^TDX$ with $D=\operatorname{diag}(p_i(1-p_i))$ and $0<p_i(1-p_i)\le\tfrac14$. For $X=[\mathbf 1\;\;x]$ with $x=0,1,2,3$, compute the Hessian bound at $p=\tfrac12$, show it is positive definite, and give the safe gradient-descent step size and condition number.`,
        hint: String.raw`$v^THv=\sum_id_i(x_i^Tv)^2\ge0$ because $d_i>0$. The largest possible $D$ is $\tfrac14I$.`,
        answer: [
          String.raw`For any $v$, $v^TX^TDXv=\sum_id_i(x_i^Tv)^2\ge0$, so $H$ is positive semidefinite, and it is positive definite iff $X$ has full column rank. The logistic loss is therefore convex.`,
          String.raw`At $p=\tfrac12$, $D=\tfrac14I$ and $X^TX=\begin{pmatrix}4&6\\6&14\end{pmatrix}$, so $H=\begin{pmatrix}1&1.5\\1.5&3.5\end{pmatrix}$. Its eigenvalues solve $\lambda^2-4.5\lambda+1.25=0$: $\lambda=4.203$ and $0.297$, both positive.`,
          String.raw`Since $D\preceq\tfrac14I$, this is an upper bound on the curvature everywhere, so the gradient is $L$-Lipschitz with $L=4.203$ and gradient descent with $\eta=1/L=0.238$ is safe. The condition number is $\kappa=4.203/0.297\approx14.1$.`,
          String.raw`If the data were perfectly separable, $p_i(1-p_i)\to0$ as the weights grow, so $H\to0$: the loss is flat in that direction and the minimizer runs off to infinity. Adding an $L_2$ penalty $\lambda I$ restores strict convexity with $H\succeq\lambda I$, which is one reason regularized logistic regression is well posed.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "The elementwise product of two PSD matrices is PSD",
        question: String.raw`Prove the Schur product theorem: if $A,B\succeq0$ then $A\circ B\succeq0$. Verify numerically for $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ and $B=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$, contrast with the ordinary product, and name an application to kernels.`,
        hint: String.raw`Write $B=\sum_kb_kb_k^T$ and note $(uu^T)\circ(vv^T)=(u\circ v)(u\circ v)^T$.`,
        answer: [
          String.raw`Spectral decomposition: $A=\sum_ia_ia_i^T$ and $B=\sum_kb_kb_k^T$ with vectors scaled by $\sqrt\lambda$. Then $A\circ B=\sum_{i,k}(a_ia_i^T)\circ(b_kb_k^T)=\sum_{i,k}(a_i\circ b_k)(a_i\circ b_k)^T$, a sum of rank-one PSD matrices, hence PSD.`,
          String.raw`Example: $A\circ B=\begin{pmatrix}2&-1\\-1&4\end{pmatrix}$ has trace $6$ and determinant $8-1=7$, so its eigenvalues are $3\pm\sqrt2$ ($4.414$ and $1.586$), both positive. Both inputs are positive definite ($\det A=3$, $\det B=1$).`,
          String.raw`The ordinary product does not preserve symmetry: $AB=\begin{pmatrix}1&0\\-1&3\end{pmatrix}$ is not symmetric, so "positive definite" is not even defined for it (though its eigenvalues $1,3$ are positive).`,
          "Application: if $k_1$ and $k_2$ are valid kernels then so is $k_1k_2$, because the Gram matrix of the product kernel is the Schur product of the two Gram matrices. This is how polynomial kernels $(1+x^Tz)^d$ and products of kernels over different features are justified."
        ]
      }
    ]
  },
  "c:quadratic-forms-and-their-level-sets": {
    intro: "A quadratic form assigns a scalar to a vector by multiplying x transpose, a square matrix, and x. A level set contains points with the same score. For a symmetric matrix, the eigenvector axes turn that score into a weighted sum of squared coordinates.",
    formula: String.raw`f(x)=x^TAx=\sum_i\lambda_i z_i^2,\qquad z=Q^Tx,\qquad f(x)=c\ \text{on a level set}`,
    visual: {kind:"plot",x:"First coordinate",y:"Second coordinate",series:[{label:"Ellipse samples at level 4",points:[[1,0],[0.7071,1.4142],[0,2],[-0.7071,1.4142],[-1,0],[-0.7071,-1.4142],[0,-2],[0.7071,-1.4142],[1,0]]},{label:"Right hyperbola branch at level 1",points:[[2.2361,-2],[1.4142,-1],[1,0],[1.4142,1],[2.2361,2]]},{label:"Left hyperbola branch at level 1",points:[[-2.2361,-2],[-1.4142,-1],[-1,0],[-1.4142,1],[-2.2361,2]]}],caption:"Positive weights give a closed contour; opposite signs give two open branches."},
    examples: [
      {
        tag: "Interview · ML research",
        title: "Axes and area of the ellipse x^T A x = 1",
        problem: String.raw`For $A=\begin{pmatrix}6&2\\2&3\end{pmatrix}$ the level set $\{x:x^TAx=1\}$ is an ellipse. Find its principal axes and semi-axis lengths, its area, the maximum and minimum of $x^TAx$ on the unit circle, and verify a point on the long axis.`,
        steps: [
          String.raw`$\operatorname{tr}A=9$ and $\det A=18-4=14$, so $\lambda^2-9\lambda+14=0$ gives $\lambda=7$ and $\lambda=2$. Both are positive, so the level set is a bounded ellipse (it would be a hyperbola if the signs differed).`,
          String.raw`Eigenvectors: for $7$, $(A-7I)v=\begin{pmatrix}-1&2\\2&-4\end{pmatrix}v=0$ gives $v_1=(2,1)/\sqrt5$. For $2$: $v_2=(-1,2)/\sqrt5$. These are the axis directions.`,
          String.raw`In rotated coordinates $y=Q^Tx$ the equation is $7y_1^2+2y_2^2=1$. The semi-axes are $1/\sqrt{\lambda}$: $1/\sqrt7=0.378$ along $v_1$ and $1/\sqrt2=0.707$ along $v_2$. The ellipse is longest where the curvature of $f$ is smallest.`,
          String.raw`Area: $\pi\cdot\dfrac1{\sqrt7}\cdot\dfrac1{\sqrt2}=\dfrac{\pi}{\sqrt{14}}=\dfrac{\pi}{\sqrt{\det A}}\approx0.840$.`,
          String.raw`On the unit circle, $x^TAx$ ranges between the extreme eigenvalues: maximum $7$ at $v_1$ and minimum $2$ at $v_2$. Check on the long axis: the point $0.378\,v_1=(0.338,\,0.169)$ gives $6(0.1143)+4(0.0571)+3(0.0286)=0.686+0.229+0.086=1.00$, so it really lies on the level set.`
        ],
        result: String.raw`The ellipse has semi-axes $0.378$ (along $(2,1)$) and $0.707$ (along $(-1,2)$), area $0.840$, and $x^TAx\in[2,7]$ on the unit circle. Large eigenvalues mean short axes (steep directions). The same picture describes loss surfaces near a minimum and Mahalanobis distance contours.`
      },
      {
        tag: "Real world · anomaly detection",
        title: "Mahalanobis distance flags a point that Euclidean distance cannot",
        problem: String.raw`Two sensor readings have covariance $C=\begin{pmatrix}1&0.9\\0.9&1\end{pmatrix}$ and mean zero. Compare the Mahalanobis squared distance $d^2=x^TC^{-1}x$ for $x=(1,1)$ and $x=(1,-1)$, which have the same Euclidean length. Decide which is anomalous at the 99% level.`,
        steps: [
          String.raw`$C$ has eigenvalues $1+0.9=1.9$ (eigenvector $(1,1)/\sqrt2$, the sensors moving together) and $1-0.9=0.1$ (eigenvector $(1,-1)/\sqrt2$, the sensors disagreeing). The determinant is $0.19$ and $C^{-1}=\dfrac1{0.19}\begin{pmatrix}1&-0.9\\-0.9&1\end{pmatrix}$.`,
          String.raw`For $x=(1,1)$: this is the direction of the large variance, $x=\sqrt2\,u_1$ with $u_1=(1,1)/\sqrt2$, so $d^2=2/1.9=1.053$. Direct check with the inverse: $x^TC^{-1}x=\dfrac{1-0.9-0.9+1}{0.19}=\dfrac{0.2}{0.19}=1.053$, the same value.`,
          String.raw`For $x=(1,-1)$: $x=\sqrt2\,u_2$, so $d^2=2/0.1=20.0$. A disagreement of that size is very unusual because the sensors almost never disagree.`,
          String.raw`Under a Gaussian model $d^2\sim\chi^2_2$, whose survival function is $e^{-d^2/2}$. The tail probabilities are $e^{-0.526}=0.59$ for $(1,1)$ and $e^{-10}=4.5\times10^{-5}$ for $(1,-1)$. The 99% threshold is $9.21$, so only the second point is flagged.`,
          String.raw`Euclidean distance is $\sqrt2$ for both and cannot tell them apart. Mahalanobis divides each eigen-direction by its variance, so deviations along low-variance directions count more. The level sets $d^2=c$ are ellipses whose long axis follows the correlation.`
        ],
        result: String.raw`The point $(1,-1)$ has $d^2=20$ ($p\approx4.5\times10^{-5}$) and is an outlier, while $(1,1)$ with $d^2=1.05$ is perfectly ordinary. Use Mahalanobis distance (or the equivalent whitened Euclidean distance) for multivariate anomaly detection, and estimate $C$ robustly because small eigenvalues dominate $C^{-1}$.`
      }
    ],
    takeaway: "A larger positive eigenvalue means a shorter contour radius at the same score. Mixed signs indicate a saddle, not an ellipse.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Classify a quadratic form and find where it vanishes",
        question: "Classify $f(x,y)=x^2+4xy+y^2$ as positive definite, negative definite or indefinite. Find the lines where $f=0$, evaluate $f(1,-1)$, and say what the level sets $f=1$ and $f=-1$ look like.",
        hint: String.raw`Write $f=x^TAx$ with $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ and look at the eigenvalue signs.`,
        answer: [
          String.raw`The off-diagonal entries are half of the $xy$ coefficient: $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ with $\operatorname{tr}=2$ and $\det=1-4=-3$. The eigenvalues are $3$ and $-1$, so $f$ is indefinite.`,
          String.raw`Zero set: put $y=mx$ so $1+4m+m^2=0$, giving $m=-2\pm\sqrt3$, slopes $-0.268$ and $-3.732$. The form vanishes on two lines through the origin and changes sign across them.`,
          "$f(1,-1)=1-4+1=-2<0$ and $f(1,1)=6>0$, which confirms both signs occur.",
          String.raw`For an indefinite form the level sets $f=\pm1$ are hyperbolas, not ellipses: $3y_1^2-y_2^2=\pm1$ in the eigen-coordinates. Optimization consequence: the origin of such an $f$ is a saddle, not a minimum, which is the typical critical point in a neural-network loss surface.`
        ]
      },
      {
        tag: "Real world · optimization",
        title: "Steepest descent zig-zags on a stretched bowl",
        question: String.raw`Minimize $f(x)=\tfrac12x^THx$ with $H=\operatorname{diag}(1,25)$ using steepest descent with exact line search from $x_0=(25,1)$. The error in $f$ shrinks by at most $\left(\frac{\kappa-1}{\kappa+1}\right)^2$ per step. Compute the factor, the number of steps to reduce $f$ by $10^{-6}$, and the aspect ratio of the contours.`,
        hint: String.raw`Here $\kappa=\lambda_{\max}/\lambda_{\min}=25$. Solve $\rho^k=10^{-6}$.`,
        answer: [
          String.raw`The level sets $\tfrac12(x_1^2+25x_2^2)=c$ are ellipses with semi-axes $\sqrt{2c}$ and $\sqrt{2c/25}$, an aspect ratio of $\sqrt\kappa=5$. The gradient points across the narrow direction, not toward the minimizer.`,
          String.raw`The factor is $\rho=\left(\dfrac{24}{26}\right)^2=0.852$. The starting point $(25,1)$ is the worst case, where this bound is tight: successive search directions are orthogonal and the iterates zig-zag between the walls of the valley.`,
          String.raw`Steps needed: $k=\dfrac{\ln10^{-6}}{\ln0.852}=\dfrac{-13.82}{-0.160}\approx86.3$, so $87$ steps, which agrees with a simulation.`,
          String.raw`Cost scales like $\kappa$: with $\kappa=10^4$ the factor is $0.9996$ and you need tens of thousands of steps. Fixes: preconditioning or feature scaling (turns the ellipse into a circle), momentum, and conjugate gradient, whose rate depends on $\sqrt\kappa$.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Maximize one quadratic form subject to another",
        question: String.raw`Maximize $x^TAx$ subject to $x^TBx=1$ with $A=\begin{pmatrix}5&2\\2&2\end{pmatrix}$ and $B=\operatorname{diag}(2,1)$. Reduce it to a generalized eigenvalue problem, solve it, and compare with the unconstrained-by-$B$ answer.`,
        hint: String.raw`Lagrange conditions give $Ax=\lambda Bx$, so $\lambda$ solves $\det(A-\lambda B)=0$.`,
        answer: [
          String.raw`The Lagrangian condition is $Ax=\lambda Bx$ and the objective at a solution is $x^TAx=\lambda x^TBx=\lambda$. So the maximum is the largest generalized eigenvalue.`,
          String.raw`$\det(A-\lambda B)=(5-2\lambda)(2-\lambda)-4=2\lambda^2-9\lambda+6=0$, giving $\lambda=\dfrac{9\pm\sqrt{33}}{4}=3.686$ and $0.814$. The maximum is $3.686$.`,
          String.raw`The maximizer: solve $(A-3.686B)x=0$, i.e. $(5-7.372)x_1+2x_2=0$, so $x_2=1.186x_1$. Normalizing $2x_1^2+x_2^2=1$ gives $x\approx(0.542,\,0.643)$.`,
          String.raw`With $B=I$ the answer is $\lambda_{\max}(A)=6$. Changing the constraint ellipse to $2x_1^2+x_2^2=1$ changes both the value and the direction. The same structure is linear discriminant analysis ($A$ = between-class scatter, $B$ = within-class scatter) and canonical correlation analysis.`
        ]
      }
    ]
  },
  "c:cholesky-decomposition": {
    intro: "Cholesky factors a real symmetric positive-definite matrix into a lower-triangular factor and its transpose. It can solve systems through two triangular solves or turn independent standard Gaussian draws into correlated measurements.",
    formula: String.raw`C=LL^T,\qquad z\sim\mathcal N(0,I)\ \Longrightarrow\ \mu+Lz\sim\mathcal N(\mu,C)`,
    visual: {kind:"flow",steps:["Factor target covariance C into L times its transpose","Draw independent standard Gaussians","Mix with L and add the target mean"],caption:"The triangular mixing creates covariance by sharing draws across output coordinates."},
    examples: [
      {
        tag: "Interview · quant research",
        title: "Correlate random draws and compute a portfolio variance with Cholesky",
        problem: String.raw`Two assets have volatilities $20\%$ and $30\%$ and correlation $0.5$, so $C=\begin{pmatrix}0.04&0.03\\0.03&0.09\end{pmatrix}$. Compute the Cholesky factor, use it to turn independent normals into correlated returns, and verify the variance of a $60/40$ portfolio two ways.`,
        steps: [
          String.raw`Solve $C=LL^T$ column by column. $l_{11}=\sqrt{0.04}=0.2$. $l_{21}=0.03/0.2=0.15$. $l_{22}=\sqrt{0.09-0.15^2}=\sqrt{0.0675}=0.2598$. So $$L=\begin{pmatrix}0.2&0\\0.15&0.2598\end{pmatrix}.$$ Check: $LL^T$ has $(2,2)$ entry $0.0225+0.0675=0.09$.`,
          String.raw`To simulate, draw independent standard normals $z$ and set $r=Lz$. Then $\operatorname{Cov}(r)=L\,I\,L^T=C$. For $z=(1,-1)$: $r=(0.2,\;0.15-0.2598)=(0.2,\,-0.1098)$.`,
          String.raw`Direct portfolio variance for $w=(0.6,0.4)$: $0.36(0.04)+2(0.24)(0.03)+0.16(0.09)=0.0144+0.0144+0.0144=0.0432$, a volatility of $20.78\%$.`,
          String.raw`Via the factor: $w^TCw=\|L^Tw\|^2$. $L^Tw=(0.2\cdot0.6+0.15\cdot0.4,\;0.2598\cdot0.4)=(0.18,\,0.1039)$, and $0.18^2+0.1039^2=0.0324+0.0108=0.0432$. Same answer, and the second form needs no matrix square root of a variance.`,
          String.raw`Cost and failure: Cholesky takes $n^3/3$ flops, half of LU, and fails exactly when $C$ is not positive definite (a pivot $\le0$), so a failed factorization is a free positive-definiteness test. Both uses, simulation and testing validity, come from the same $2\times2$ computation above, and the factor can be reused for every new draw or every new weight vector.`
        ],
        result: String.raw`$L=\begin{pmatrix}0.2&0\\0.15&0.2598\end{pmatrix}$ and the $60/40$ portfolio has variance $0.0432$ (vol $20.78\%$). Cholesky is the standard way to generate correlated Monte Carlo paths and to evaluate quadratic forms $w^TCw$ stably. A negative pivot means the input covariance is invalid.`
      },
      {
        tag: "Real world · Gaussian process regression",
        title: "Cholesky solve and log-determinant for a small GP",
        problem: String.raw`A GP has kernel matrix $K=\begin{pmatrix}1&0.5&0.2\\0.5&1&0.5\\0.2&0.5&1\end{pmatrix}$ and noise $0.1$, so $A=K+0.1I$, with targets $y=(1,0,-1)$. Compute the Cholesky factor, solve $A\alpha=y$ with two triangular solves, get $\log\det A$ and the log marginal likelihood, and state the cost at $n=10{,}000$.`,
        steps: [
          String.raw`$A$ has diagonal $1.1$. $l_{11}=\sqrt{1.1}=1.0488$, $l_{21}=0.5/1.0488=0.4767$, $l_{31}=0.2/1.0488=0.1907$, $l_{22}=\sqrt{1.1-0.4767^2}=0.9342$, $l_{32}=(0.5-0.1907\cdot0.4767)/0.9342=0.4379$ and $l_{33}=\sqrt{1.1-0.1907^2-0.4379^2}=0.9337$.`,
          String.raw`Forward solve $Lt=y$ (substitute from the top): $t_1=0.9535$, $t_2=(0-0.4767\cdot0.9535)/0.9342=-0.4866$, $t_3=(-1-0.1907\cdot0.9535+0.4379\cdot0.4866)/0.9337=-1.0375$. Back solve $L^T\alpha=t$ (substitute from the bottom) gives $\alpha=(1.1111,\,0,\,-1.1111)$.`,
          String.raw`Check: the quadratic form is $y^T\alpha=1.1111+1.1111=2.2222$ and also $\|t\|^2=0.9091+0.2368+1.0764\approx2.2222$, consistent. Two independent computations of the same number is a good habit when coding triangular solves, because an indexing bug in either solve would break the agreement.`,
          String.raw`The determinant comes free: $\det A=\prod l_{ii}^2=(1.0488\cdot0.9342\cdot0.9337)^2=0.837$, so $\log\det A=2\sum\ln l_{ii}=-0.178$. No determinant routine on $A$ itself is needed.`,
          String.raw`Log marginal likelihood: $-\tfrac12y^T\alpha-\tfrac12\log\det A-\tfrac n2\log2\pi=-1.111+0.089-2.757=-3.779$. At $n=10{,}000$ the factorization costs $n^3/3\approx3.3\times10^{11}$ flops (versus $6.7\times10^{11}$ for LU) and $O(n^2)$ memory, which is why exact GPs stall around tens of thousands of points.`
        ],
        result: String.raw`$\alpha=(1.111,0,-1.111)$, $\log\det A=-0.178$ and log marginal likelihood $-3.779$, all from a single Cholesky factorization. Never form $A^{-1}$ explicitly: two triangular solves are cheaper and more accurate, and reusing $L$ gives predictions, determinant and likelihood together.`
      }
    ],
    takeaway: "For column-vector draws, multiply by L, not its transpose. If draws are stored as rows of a matrix Z, use Z times the transpose of L.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Recover C from L and find where Cholesky breaks",
        question: String.raw`Let $L=\begin{pmatrix}2&0&0\\1&3&0\\-1&2&1\end{pmatrix}$. Compute $C=LL^T$ and $\det C$. Then ask: if the $(3,3)$ entry of $C$ were lowered from $6$ to a smaller number, what would happen to the Cholesky algorithm, and at which value exactly?`,
        hint: String.raw`$\det C=(\det L)^2=(\prod l_{ii})^2$. The last pivot is $c_{33}-l_{31}^2-l_{32}^2$.`,
        answer: [
          String.raw`$C=LL^T$: row 1 is $(4,2,-2)$. Row 2 is $(2,\,1+9,\,-1+6)=(2,10,5)$. Row 3 is $(-2,5,\,1+4+1)=(-2,5,6)$. So $C=\begin{pmatrix}4&2&-2\\2&10&5\\-2&5&6\end{pmatrix}$.`,
          String.raw`$\det C=(\det L)^2=(2\cdot3\cdot1)^2=36$. The product of the squared pivots is the determinant, so a Cholesky factorization also yields it.`,
          "The last pivot is $l_{33}^2=c_{33}-l_{31}^2-l_{32}^2=c_{33}-1-4=c_{33}-5$. With $c_{33}=6$ it is $1$.",
          "If $c_{33}=5$ the pivot is $0$: $C$ is only positive semidefinite and the algorithm divides by zero later (or loses accuracy). Below $5$ the pivot is negative, $C$ is not even semidefinite, and the algorithm must take the square root of a negative number and aborts. This is the practical positive-definiteness test."
        ]
      },
      {
        tag: "Real world · portfolio construction",
        title: "A sample covariance with more assets than observations",
        question: String.raw`A team estimates a covariance matrix for 500 assets from 250 daily returns. What is the maximum rank of the sample covariance, what happens when you call Cholesky, and why can an optimizer exploit the result? Demonstrate the idea on a toy $4\times6$ data matrix and list fixes.`,
        hint: String.raw`The centered data matrix $X$ is $250\times500$ and the sample covariance is $X^TX/(n-1)$, so rank is at most $n-1$.`,
        answer: [
          "After centering, the 250 observations span at most $249$ dimensions, so the covariance has rank at most $249$ and at least $251$ zero eigenvalues. It is positive semidefinite but singular.",
          "Cholesky fails (or succeeds only through rounding noise). Toy example: 4 observations of 6 assets give rank $3$ with eigenvalues $(0,0,0,0.189,0.753,2.442)$, so Cholesky fails; adding jitter $10^{-6}I$ makes it succeed.",
          "The hazard is that the null directions are portfolios with exactly zero in-sample variance. A mean-variance optimizer will load on them and report fantastic Sharpe ratios with no real risk, while out of sample those portfolios are exposed to ordinary risk.",
          String.raw`Fixes: shrinkage (Ledoit-Wolf), a factor model $\Sigma=B\Sigma_fB^T+D$ with diagonal $D>0$, pivoted Cholesky or eigenvalue clipping with a floor, and more observations or lower dimension. Jitter alone avoids a crash but does not make the covariance meaningful.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Cholesky versus the symmetric square root",
        question: String.raw`Both the Cholesky factor $L$ and the symmetric square root $S=C^{1/2}$ satisfy $(\cdot)(\cdot)^T=C$. For $C=\begin{pmatrix}0.04&0.03\\0.03&0.09\end{pmatrix}$ show that they differ by an orthogonal matrix, and explain which one to choose for simulation and why the choice matters for quasi Monte Carlo.`,
        hint: "If $LL^T=SS^T$ then $Q=S^{-1}L$ satisfies $QQ^T=I$.",
        answer: [
          String.raw`The symmetric root is $S=C^{1/2}\approx\begin{pmatrix}0.1901&0.0620\\0.0620&0.2935\end{pmatrix}$ and the Cholesky factor is $L=\begin{pmatrix}0.2&0\\0.15&0.2598\end{pmatrix}$. Both satisfy $(\cdot)(\cdot)^T=C$.`,
          String.raw`$Q=S^{-1}L=\begin{pmatrix}0.951&0.310\\-0.310&0.951\end{pmatrix}$ is a rotation by about $18.1^\circ$, and $L=SQ$. Since $Qz$ is again a standard normal vector, $Lz$ and $Sz$ have exactly the same distribution.`,
          "They differ pathwise: with $L$, asset 1 depends only on $z_1$ (triangular structure), while with $S$ each asset mixes both noises. Cholesky is cheaper ($n^3/3$) and works for semidefinite matrices with pivoting, while $S$ needs an eigen-decomposition.",
          "Why it matters: in quasi Monte Carlo the first coordinates of a low-discrepancy sequence are the most uniform, so ordering assets by importance in the Cholesky factor (or using PCA ordering) improves accuracy. Pathwise Greeks and stratification also depend on which factor is used, even though the marginal distribution is the same."
        ]
      }
    ]
  },
  "c:power-iteration": {
    intro: "Power iteration repeatedly applies a matrix and normalizes the output to estimate the eigenvector with the largest absolute eigenvalue. It is useful for sparse matrices, which have many zero entries that need not be stored, because it needs matrix-vector products rather than a full factorization.",
    formula: String.raw`x_{k+1}=\frac{Ax_k}{\|Ax_k\|_2},\qquad \widehat\lambda_k=x_k^TAx_k\quad(\|x_k\|_2=1)`,
    visual: {kind:"plot",x:"Iteration",y:"Second to first coordinate ratio",series:[{label:"Start (1, 1) with eigenvalues 4 and 2",points:[[0,1],[1,0.5],[2,0.25],[3,0.125],[4,0.0625],[5,0.03125]]}],caption:"The smaller mode loses half its relative weight at each step."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Run power iteration by hand and predict its convergence rate",
        problem: String.raw`Apply power iteration to $A=\begin{pmatrix}2&1\\1&3\end{pmatrix}$ starting from $x_0=(1,0)$. Compute five iterates without normalizing, the Rayleigh quotient at each step, the true eigenvalues, and show that the eigenvector error shrinks by $|\lambda_2/\lambda_1|$ per step while the eigenvalue error shrinks by its square.`,
        steps: [
          String.raw`The eigenvalues are $\tfrac{5\pm\sqrt5}{2}=3.618$ and $1.382$, so the ratio is $\lambda_2/\lambda_1=0.382$ and its square is $0.146$. The dominant eigenvector is proportional to $(1,\,1.618)$.`,
          "Unnormalized iterates $x_{k+1}=Ax_k$: $(2,1)$, $(5,5)$, $(15,20)$, $(50,75)$, $(175,275)$. The entries grow like $3.618^k$, so in practice normalize each step to avoid overflow. The direction is settling: $275/175=1.571$ is already close to $1.618$.",
          String.raw`Rayleigh quotients $\dfrac{x^TAx}{x^Tx}$ at the five iterates: $3.000$, $3.500$, $3.600$, $3.6154$, $3.6176$. Absolute errors against $3.6180$: $0.618$, $0.118$, $0.0180$, $0.00265$, $0.000387$.`,
          String.raw`Error ratios: successive eigenvalue errors shrink by a factor of about $0.146=0.382^2$ (for example $0.000387/0.00265=0.146$). The angle between the iterate and the true eigenvector shrinks by about $0.382$ per step: $\tan\theta$ goes $0.618,\,0.236,\,0.090,\,0.034,\,0.013$.`,
          String.raw`Why: write $x_0=c_1v_1+c_2v_2$. Then $A^kx_0=c_1\lambda_1^k\left(v_1+\tfrac{c_2}{c_1}(\lambda_2/\lambda_1)^kv_2\right)$. The second term decays geometrically at the eigenvalue ratio. For a symmetric matrix the Rayleigh quotient is quadratic in the angle, which squares the rate.`
        ],
        result: String.raw`The method converges to $\lambda_1=3.618$ and $v_1\propto(1,1.618)$ at rate $|\lambda_2/\lambda_1|=0.382$ for the vector and $0.146$ for the symmetric eigenvalue. It needs only matrix-vector products, which is why it scales to huge sparse matrices, and it fails (or is slow) when the top two eigenvalues are nearly equal or when $x_0$ has no component along $v_1$.`
      },
      {
        tag: "Real world · web search ranking",
        title: "PageRank on a four-page web as power iteration",
        problem: String.raw`A four-page web has links $A\to B,C$; $B\to C$; $C\to A$; $D\to C$. With damping $d=0.85$, PageRank is the dominant eigenvector of the Google matrix. Start from the uniform vector, perform two iterations, state the stationary ranks, and estimate how many iterations a $10^{-6}$ accuracy needs.`,
        steps: [
          String.raw`One step is $r^{+}=\dfrac{1-d}{4}\mathbf 1+d\,Mr$, where $M$ splits each page's rank equally over its outlinks. The teleport term is $0.0375$ for each page. Start with $r_0=(0.25,0.25,0.25,0.25)$ for $(A,B,C,D)$.`,
          String.raw`Iteration 1: $A=0.0375+0.85\cdot0.25=0.25$. $B=0.0375+0.85\cdot0.125=0.14375$. $C=0.0375+0.85(0.125+0.25+0.25)=0.56875$. $D=0.0375$ (nobody links to it). Sum: $1$.`,
          String.raw`Iteration 2: $A=0.0375+0.85\cdot0.56875=0.5209$. $B=0.0375+0.85\cdot0.5\cdot0.25=0.14375$. $C=0.0375+0.85(0.125+0.14375+0.0375)=0.2978$. $D=0.0375$. The mass sloshes between $A$ and $C$ because they link in a cycle.`,
          String.raw`The converged ranks are $\pi=(0.3725,\,0.1958,\,0.3942,\,0.0375)$. Check one fixed-point equation: $\pi_A=0.0375+0.85\pi_C=0.0375+0.3350=0.3725$. Page $D$ gets only the teleport share since it has no inlinks.`,
          String.raw`Convergence: the second-largest eigenvalue modulus of this Google matrix is $0.601$ (the eigenvalue $1$ is dominant). The $L^1$ error is $0.349$ after 1 step, $5\times10^{-3}$ after 10, $2\times10^{-5}$ after 20 and $8\times10^{-10}$ after 40. The worst-case bound $|\lambda_2|\le d=0.85$ gives $\ln10^{-6}/\ln0.85\approx85$ iterations for any web.`
        ],
        result: "$C$ and $A$ rank highest (about $0.39$ and $0.37$), $B$ is third and $D$ gets only the teleport floor $0.0375$. Damping guarantees convergence at rate at most $0.85$ per iteration regardless of the size of the web, which is why a few dozen sparse matrix-vector products suffice for billions of pages."
      }
    ],
    takeaway: "The start must have a nonzero component in the dominant direction for a symmetric matrix. A close gap in eigenvalue magnitudes can mean slow convergence, and a negative dominant eigenvalue can flip signs between iterations.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "How many iterations does a small eigenvalue gap require?",
        question: String.raw`A symmetric matrix has top eigenvalues $100$ and $99$. Power iteration shrinks the vector error by $|\lambda_2/\lambda_1|$ per step. How many iterations to reduce the error by $10^{-6}$? Compare with eigenvalues $100$ and $50$, and explain what a Krylov method such as Lanczos buys you.`,
        hint: String.raw`Solve $\rho^k=10^{-6}$ with $\rho=\lambda_2/\lambda_1$.`,
        answer: [
          String.raw`For $(100,99)$: $\rho=0.99$ and $k=\dfrac{\ln10^{-6}}{\ln0.99}=\dfrac{13.82}{0.01005}\approx1375$ iterations.`,
          String.raw`For $(100,50)$: $\rho=0.5$ and $k=13.82/0.693\approx20$ iterations. The relative eigenvalue gap, not the size of the eigenvalues, controls the speed: a $1\%$ gap is about $70$ times slower than a $50\%$ gap.`,
          String.raw`With a small gap $g=1-\rho$, power iteration needs about $1/g$ steps. Krylov subspace methods (Lanczos, Arnoldi) use all previous iterates and need roughly $1/\sqrt g$ steps, so on the order of ten times fewer here (qualitative; the exact bound depends on the full spectrum).`,
          "Practical point: in an interview, say that power iteration is simple and needs only matrix-vector products, but for a clustered top spectrum use Lanczos (for example scipy's eigsh) or randomized SVD with a few power iterations."
        ]
      },
      {
        tag: "Real world · GAN and deep learning training",
        title: "Spectral normalization with one power step per training step",
        question: String.raw`Spectral normalization divides a weight matrix by its largest singular value $\sigma_{\max}$, estimated by power iteration on $W^TW$. For $W=\begin{pmatrix}3&0\\4&5\end{pmatrix}$ find the exact $\sigma_{\max}$, run power iteration from $v=(1,0)$ for a few steps, and explain why a single iteration per training step is enough.`,
        hint: String.raw`$\sigma_{\max}^2=\lambda_{\max}(W^TW)$. Iterate $v\leftarrow W^TWv/\|W^TWv\|$ and estimate $\sigma$ by $\|Wv\|$.`,
        answer: [
          String.raw`$W^TW=\begin{pmatrix}25&20\\20&25\end{pmatrix}$ has eigenvalues $45$ and $5$ (eigenvectors $(1,1)$ and $(1,-1)$), so $\sigma_{\max}=\sqrt{45}=6.7082$.`,
          String.raw`Start with $v=(1,0)$: $\|Wv\|=\|(3,4)\|=5$. One step: $W^TWv=(25,20)$, so $v_1=(0.781,0.625)$ and $\|Wv_1\|=6.672$. The next estimates are $6.7077$ and then $6.7082$. Each estimate is a lower bound that rises toward $\sigma_{\max}$.`,
          String.raw`The vector error shrinks by $\lambda_2/\lambda_1=5/45=0.111$ per step, so the estimate converges very fast here.`,
          String.raw`During training the weights change only slightly between steps, so the previous $v$ is already a good starting point. Keeping a persistent $v$ and doing one iteration per step tracks $\sigma_{\max}$ closely at negligible cost. Dividing $W$ by the estimate $\hat\sigma$ makes the layer approximately 1-Lipschitz, which stabilizes discriminators and bounds gradient growth.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "When power iteration fails and the shift fix",
        question: String.raw`Let $A=\begin{pmatrix}0&2\\2&0\end{pmatrix}$ with eigenvalues $\pm2$. Show that power iteration from $e_1$ never converges, then show how the shifted matrix $B=A+I$ fixes it and how many iterations it needs for $10^{-6}$. What if the dominant eigenvalues form a complex pair?`,
        hint: String.raw`The condition is that a single eigenvalue has strictly largest modulus. Shifting by $sI$ changes eigenvalues to $\lambda+s$ without changing eigenvectors.`,
        answer: [
          String.raw`$Ae_1=(0,2)$, $A(0,2)=(4,0)$, and so on: after normalization the iterates alternate $e_2,e_1,e_2,\dots$. The eigenvalues $+2$ and $-2$ have equal modulus, so neither dominates. The Rayleigh quotient of every iterate is exactly $0$, which is misleading: it is neither eigenvalue.`,
          String.raw`The shifted matrix $B=A+I$ has eigenvalues $3$ and $-1$ with the same eigenvectors $(1,1)$ and $(1,-1)$. The ratio is $|-1|/3=1/3$, so convergence needs $\ln10^{-6}/\ln3\approx12.6$, about $13$ iterations.`,
          String.raw`Run it from $e_1$ and compute the Rayleigh quotient of the original $A$ at the iterates of $B$: $1.6$, $1.951$, $1.9945$, $1.99939,\dots\to2$. Subtract the shift at the end: $\lambda_{\max}(A)=\lambda_{\max}(B)-1=2$.`,
          "If the dominant eigenvalues are a complex pair (a real matrix with a rotation-like part), the iterates rotate forever and never converge. Remedies: shift, use an Arnoldi or QR-based method, or look at the right singular vectors of the matrix via $A^TA$, which is symmetric with real nonnegative eigenvalues."
        ]
      }
    ]
  },
  "c:markov-chains-and-stationary-distributions": {
    intro: "A Markov chain describes transitions in which the next state depends only on the current state. With the column convention, each column of P gives the next-state probabilities from one current state. Its entries are nonnegative and each column sums to one, so P is called column-stochastic. A stationary distribution is a probability vector unchanged by one step.",
    formula: String.raw`p_{t+1}=Pp_t,\qquad P\pi=\pi,\qquad \sum_i\pi_i=1,\quad\pi_i\ge0`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Stationary distribution and mixing speed of a three-state chain",
        problem: String.raw`A regime chain has states Sunny, Cloudy, Rainy (think of three market regimes). In column convention, $p_{t+1}=Pp_t$ with $P=\begin{pmatrix}0.7&0.3&0.2\\0.2&0.4&0.3\\0.1&0.3&0.5\end{pmatrix}$ (each column sums to $1$). Find the stationary distribution by hand, the eigenvalues, and how fast the chain forgets its starting state.`,
        steps: [
          String.raw`Stationary means $P\pi=\pi$, i.e. $(P-I)\pi=0$. Rows 1 and 3 of $(P-I)\pi=0$, multiplied by $10$, are $-3a+3b+2c=0$ and $a+3b-5c=0$ for $\pi=(a,b,c)$. Subtracting gives $4a=7c$, so $a=\tfrac{21}{12}c$, and then $b=\tfrac{13}{12}c$.`,
          String.raw`Normalize with $a+b+c=1$: $\dfrac{21+13+12}{12}c=1$ gives $c=\dfrac{12}{46}$. So $\pi=\left(\dfrac{21}{46},\dfrac{13}{46},\dfrac{12}{46}\right)\approx(0.4565,\,0.2826,\,0.2609)$. Check row 3: $0.1\cdot21+0.3\cdot13+0.5\cdot12=2.1+3.9+6=12$ ✓.`,
          String.raw`Eigenvalues: one is $1$ (a stochastic matrix always has it). Trace $=1.6$ so the other two sum to $0.6$, and $\det P=0.06$ so they multiply to $0.06$. They solve $\lambda^2-0.6\lambda+0.06=0$: $\lambda=0.473$ and $0.127$.`,
          String.raw`The second-largest eigenvalue modulus $0.473$ is the contraction factor per step. From Sunny, $p_1=(0.7,0.2,0.1)$, $p_2=(0.57,0.25,0.18)$, $p_3=(0.51,0.268,0.222)$, closing in on $\pi$.`,
          String.raw`Total variation distance from $\pi$ when starting in Rainy: $0.2565,\,0.1265,\,0.0605,\,0.0287,\,0.0136,\,0.0064,\,0.0030,\,0.0014$ for steps $1$ to $8$, each about $0.473$ times the last. About $8$ steps gives $0.1\%$ accuracy.`
        ],
        result: String.raw`$\pi\approx(0.457,0.283,0.261)$, $\lambda_2=0.473$, and the chain is within $0.1\%$ of stationarity after about $8$ steps. The spectral gap $1-\lambda_2=0.527$ sets the mixing time, so the long-run share of time in each regime is $\pi$ regardless of the start.`
      },
      {
        tag: "Real world · credit risk (illustrative numbers)",
        title: "Cumulative default probability and expected time to default from a rating transition matrix",
        problem: "A simplified annual rating model has states Investment Grade (IG), High Yield (HY) and Default (D, absorbing). In column convention: from IG, $0.95$ stay, $0.045$ go to HY and $0.005$ default; from HY, $0.08$ go to IG, $0.87$ stay and $0.05$ default. Compute cumulative default probabilities and the expected years before default.",
        steps: [
          String.raw`The transient block is $Q=\begin{pmatrix}0.95&0.08\\0.045&0.87\end{pmatrix}$, and the default row accumulates. The one-year default probabilities are $0.5\%$ for IG and $5\%$ for HY.`,
          String.raw`Two years from IG by hand: default in year 1 ($0.005$), or survive year 1 in IG and default in year 2 ($0.95\cdot0.005$), or go to HY and default ($0.045\cdot0.05$). Total $0.005+0.00475+0.00225=1.2\%$.`,
          String.raw`Iterating the matrix gives cumulative default from IG: $0.5\%$ (1y), $1.2\%$ (2y), $4.2\%$ (5y), $10.6\%$ (10y), $24.3\%$ (20y). From HY: $5\%$, $9.4\%$, $19.8\%$, $31.3\%$, $45.2\%$. Default probabilities grow almost linearly at first and then flatten as survivors become rarer.`,
          String.raw`Expected time in transient states is the fundamental matrix: $I-Q=\begin{pmatrix}0.05&-0.08\\-0.045&0.13\end{pmatrix}$ with determinant $0.0029$, so $N=(I-Q)^{-1}=\dfrac1{0.0029}\begin{pmatrix}0.13&0.08\\0.045&0.05\end{pmatrix}=\begin{pmatrix}44.8&27.6\\15.5&17.2\end{pmatrix}$.`,
          "Column sums give the expected years before default: $44.8+15.5=60.3$ years starting in IG and $27.6+17.2=44.8$ years starting in HY. The eigenvalues of $Q$ are $0.982$ and $0.838$; the slow one controls the long tail of survival. The stationary distribution is $(0,0,1)$ because everything is eventually absorbed."
        ],
        result: String.raw`Ten-year default is about $10.6\%$ for IG and $31.3\%$ for HY, and the expected time to default is about $60$ and $45$ years. Absorbing chains are analyzed with $N=(I-Q)^{-1}$, not with a stationary distribution. These numbers are illustrative; real migration matrices are estimated per agency and are not time-homogeneous across the cycle.`
      }
    ],
    takeaway: "Stationarity does not imply convergence from every starting state. For example, a chain that always swaps states oscillates even though its uniform distribution is stationary.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Gambler's ruin with a biased coin",
        question: String.raw`You start with $i$ units and bet one unit per round on a coin that wins with probability $p=0.6$, stopping at $0$ or at $N=4$. Find the probability of reaching $4$ from $i=1,2,3$ using $h_i=\frac{1-r^i}{1-r^4}$ with $r=q/p$, compare with a fair game, and find the expected number of rounds from $2$.`,
        hint: "Here $r=0.4/0.6=2/3$. The expected duration $T_i$ satisfies $T_i=1+pT_{i+1}+qT_{i-1}$ with $T_0=T_4=0$.",
        answer: [
          String.raw`$r=2/3$ and $1-r^4=1-16/81=65/81$. Then $h_1=\dfrac{1-2/3}{65/81}=\dfrac{27}{65}\approx0.415$, $h_2=\dfrac{1-4/9}{65/81}=\dfrac{9}{13}\approx0.692$ and $h_3=\dfrac{1-8/27}{65/81}=\dfrac{57}{65}\approx0.877$.`,
          String.raw`In a fair game $h_i=i/N$, so $0.25,0.5,0.75$. The edge $p=0.6$ lifts each probability: from $2$ units the chance of reaching $4$ is $69\%$ instead of $50\%$.`,
          String.raw`Expected duration: solving the system $T_1=1+0.6T_2$, $T_2=1+0.6T_3+0.4T_1$, $T_3=1+0.4T_2$ gives $T_2=50/13\approx3.85$ rounds, with $T_1=43/13\approx3.31$ and $T_3\approx2.54$.`,
          String.raw`Check: the win probabilities satisfy the boundary conditions $h_0=0$ and $h_4=1$, and $h_i=0.6h_{i+1}+0.4h_{i-1}$ (for example $h_2=0.6\cdot0.877+0.4\cdot0.415=0.692$). This is the template for risk-of-ruin and barrier-hitting questions.`
        ]
      },
      {
        tag: "Real world · subscription analytics",
        title: "Customer lifetime from an engagement Markov chain",
        question: "Monthly states are Engaged, Casual, and Churned (absorbing). From Engaged: $0.80$ stay, $0.15$ become Casual, $0.05$ churn. From Casual: $0.10$ become Engaged, $0.70$ stay, $0.20$ churn. Find the expected number of active months from each state and the lifetime value at 10 USD per active month, and say why $1/0.05=20$ months is wrong.",
        hint: "With $t_E$ and $t_C$ the expected active months, $t_E=1+0.8t_E+0.15t_C$ and $t_C=1+0.1t_E+0.7t_C$.",
        answer: [
          String.raw`From the second equation, $0.3t_C=1+0.1t_E$, so $t_C=(1+0.1t_E)/0.3$. Substitute into the first: $0.2t_E=1+0.15\,t_C=1+0.5+0.05t_E$, so $0.15t_E=1.5$ and $t_E=10$. Then $t_C=2/0.3=6.67$.`,
          String.raw`The same result comes from the fundamental matrix: $N=(I-Q)^{-1}=\begin{pmatrix}6.67&2.22\\3.33&4.44\end{pmatrix}$ with column sums $10.0$ (Engaged) and $6.67$ (Casual). A simulation of $20{,}000$ customers gave $10.09$ months for Engaged.`,
          String.raw`Lifetime value at 10 USD per active month: $100$ USD for an Engaged customer and $66.7$ USD for a Casual one. (Discount the future if needed by using $(I-\delta Q)^{-1}$ with $\delta<1$.)`,
          String.raw`The shortcut $1/0.05=20$ months assumes a constant churn rate of $5\%$ every month, but a customer drifts to Casual with probability $15\%$ and then churns at $20\%$, so the true expected life is half as long. Ignoring state dynamics overstates LTV by a factor of two. The eigenvalues of $Q$ are $0.882$ and $0.618$, so the survival tail decays by about $12\%$ per month.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "When does a Markov chain converge to a unique stationary distribution?",
        question: "Show that every column-stochastic $P$ has eigenvalue $1$ and no eigenvalue of modulus above $1$. Then show with examples that convergence can fail: a periodic chain, and a reducible chain. Explain how PageRank's teleportation fixes this.",
        hint: String.raw`Use $\mathbf 1^TP=\mathbf 1^T$ for the eigenvalue, and the fact that $\|Px\|_1\le\|x\|_1$ for the bound.`,
        answer: [
          String.raw`Columns sum to $1$, so $\mathbf 1^TP=\mathbf 1^T$: $\mathbf 1$ is a left eigenvector with eigenvalue $1$, and $P$ has the same eigenvalues as $P^T$. Also $\|Px\|_1\le\sum_j|x_j|\sum_iP_{ij}=\|x\|_1$, so an eigenvalue $\lambda$ with $Pv=\lambda v$ satisfies $|\lambda|\|v\|_1\le\|v\|_1$, i.e. $|\lambda|\le1$.`,
          String.raw`Periodic: $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ has eigenvalues $+1$ and $-1$, and from $(1,0)$ the distribution alternates $(0,1),(1,0),\dots$ forever. The lazy chain $(I+P)/2$ has eigenvalues $1$ and $0$ and converges to $(1/2,1/2)$.`,
          String.raw`Reducible: $P=\begin{pmatrix}1&0&0.5\\0&1&0.5\\0&0&0\end{pmatrix}$ has eigenvalue $1$ twice, so every $(a,1-a,0)$ is stationary and the limit depends on the start (from state 3 it splits $50/50$). Uniqueness needs irreducibility, and convergence from every start also needs aperiodicity.`,
          String.raw`PageRank mixes the link matrix with uniform teleportation, $G=dM+(1-d)\frac1n\mathbf 1\mathbf 1^T$. All entries are positive, so the chain is irreducible and aperiodic, the stationary distribution is unique, and $|\lambda_2|\le d$ gives a guaranteed convergence rate. The same idea (add a small ergodic perturbation) is used in MCMC to ensure mixing.`
        ]
      }
    ]
  },
  "c:the-singular-value-decomposition": {
    intro: "The singular value decomposition, or SVD, describes any real matrix by input directions, nonnegative stretch factors, and output directions. The input and output directions each form orthonormal sets. A zero stretch means the corresponding input direction is lost.",
    formula: String.raw`A_{m\times n}=U_{m\times k}\operatorname{diag}(\sigma_1,\ldots,\sigma_k)V^T_{k\times n},\quad k=\min(m,n),\quad Av_i=\sigma_i u_i,\quad \sigma_1\ge\cdots\ge\sigma_k\ge0`,
    visual: {kind:"flow",steps:["Read coordinates along the rows of V transpose","Scale by the corresponding singular values","Combine output directions from columns of U"],caption:"The reduced SVD retains just enough directions and stretches to reconstruct the matrix."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Compute a full SVD by hand and verify it three ways",
        problem: String.raw`An interviewer hands you $A=\begin{pmatrix}4&0\\3&-5\end{pmatrix}$ and asks: "Find the singular values and the vectors $u_i,v_i$ without a computer. Then show me two quick checks that your answer is right, and tell me why NumPy may return different signs."`,
        steps: [
          String.raw`Start from the right singular vectors, which are eigenvectors of $A^TA$. Multiplying out gives $$A^TA=\begin{pmatrix}25&-15\\-15&25\end{pmatrix}.$$ Its trace is 50 and its determinant is $625-225=400$, so the eigenvalues solve $\lambda^2-50\lambda+400=0$, giving $\lambda=40$ and $\lambda=10$.`,
          String.raw`The singular values are the square roots: $\sigma_1=\sqrt{40}\approx6.325$ and $\sigma_2=\sqrt{10}\approx3.162$. The eigenvectors are $v_1=(1,-1)/\sqrt2$ (check: $A^TAv_1=40v_1$) and $v_2=(1,1)/\sqrt2$ (check: $A^TAv_2=10v_2$).`,
          String.raw`Get the left vectors from $u_i=Av_i/\sigma_i$. Here $Av_1=(4,8)/\sqrt2$, whose length is $\sqrt{40}$, so $u_1=(1,2)/\sqrt5$. Likewise $Av_2=(4,-2)/\sqrt2$ has length $\sqrt{10}$, so $u_2=(2,-1)/\sqrt5$. They are orthogonal: $u_1\cdot u_2=(2-2)/5=0$. This is automatic when $\sigma_1\neq\sigma_2$, and it is a useful check.`,
          String.raw`Check 1, the Frobenius norm: $\sum\sigma_i^2=40+10=50$ and $\sum a_{ij}^2=16+9+25=50$. Check 2, the determinant: $\sigma_1\sigma_2=\sqrt{400}=20=|\det A|=|-20|$.`,
          String.raw`Check 3, rebuild the matrix as a sum of rank-one pieces. $\sigma_1u_1v_1^T=\begin{pmatrix}2&-2\\4&-4\end{pmatrix}$ and $\sigma_2u_2v_2^T=\begin{pmatrix}2&2\\-1&-1\end{pmatrix}$. Adding them gives $\begin{pmatrix}4&0\\3&-5\end{pmatrix}=A$.`,
          String.raw`The signs are not unique. Replacing $(u_i,v_i)$ by $(-u_i,-v_i)$ leaves $u_iv_i^T$ unchanged, so any library may return either sign for each pair. In this case NumPy returns the negative of all four vectors, for example $u_1\approx(-0.447,-0.894)$ and $v_1\approx(-0.707,0.707)$. Compare decompositions through the products $u_iv_i^T$ or through $A$ itself, never through raw signs.`
        ],
        result: String.raw`$\sigma_1=2\sqrt{10}\approx6.325$, $\sigma_2=\sqrt{10}\approx3.162$, with $u_1=(1,2)/\sqrt5$, $u_2=(2,-1)/\sqrt5$, $v_1=(1,-1)/\sqrt2$, $v_2=(1,1)/\sqrt2$. The two norm checks and the rank-one reconstruction all agree, and each pair $(u_i,v_i)$ is determined only up to a joint sign flip.`
      },
      {
        tag: "Real world · image compression",
        title: "Storage break-even for a rank-k image",
        problem: String.raw`A video team stores a 1920 by 1080 grayscale frame as a matrix of 2,073,600 numbers. They want to keep only the top $k$ singular triplets $(\sigma_i,u_i,v_i)$. How many numbers does a rank-50 version store, how much smaller is it, and beyond which $k$ does the factored form stop saving space?`,
        steps: [
          String.raw`A rank-$k$ truncation $\sum_{i\le k}\sigma_iu_iv_i^T$ needs $k$ left vectors of length 1920, $k$ right vectors of length 1080, and $k$ singular values. The count is $k(1920+1080+1)=3001k$.`,
          String.raw`For $k=50$ this is $50\times3001=150{,}050$ numbers, which is $150{,}050/2{,}073{,}600\approx7.2\%$ of the original, a compression of about $13.8\times$.`,
          String.raw`The factored form saves space only while $3001k<2{,}073{,}600$, so the break-even rank is $k=2{,}073{,}600/3001\approx691$. At rank 691 the factors are as large as the picture, even though the matrix has at most 1080 nonzero singular values.`,
          String.raw`Storage is only half the story. The quality is controlled by the discarded tail: the squared Frobenius error is $\sum_{i>k}\sigma_i^2$, so you choose $k$ by looking at the cumulative sum of $\sigma_i^2$, not by looking at $\sigma_i$ itself.`,
          String.raw`The cost of getting the factors also matters. A full SVD of an $m\times n$ matrix costs on the order of $mn\min(m,n)$ operations, which is why large systems use truncated or randomized SVD, which compute only the top $k$ triplets, and why image codecs such as JPEG use the cheaper fixed DCT basis instead of a learned one.`
        ],
        result: String.raw`Rank 50 stores 150,050 numbers (about 7.2% of 2,073,600, roughly $14\times$ smaller). The factored form helps only for $k<691$. SVD gives the optimal basis for a given matrix, but the factors are part of the storage bill, so it pays off for matrices with fast spectral decay and for data shared across many items (embedding tables, weights), less for a single photograph.`
      }
    ],
    takeaway: "A pair of corresponding input and output directions can both flip sign without changing the reconstructed matrix. Do not compare individual signs across implementations.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Eigenvalues lie about stretching: the shear matrix",
        question: String.raw`The shear $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ has both eigenvalues equal to 1, so a candidate says it never stretches anything. Find its singular values, find a unit vector it stretches, and explain what happens to $A^n$.`,
        hint: "Singular values come from the eigenvalues of $A^TA$, not of $A$. Try the input $(0,1)$.",
        answer: [
          String.raw`$A^TA=\begin{pmatrix}1&1\\1&2\end{pmatrix}$ has trace 3 and determinant 1, so $\lambda=(3\pm\sqrt5)/2\approx2.618,\ 0.382$. The singular values are $\sigma\approx1.618$ and $0.618$, the golden ratio and its reciprocal.`,
          String.raw`Check: $\sigma_1\sigma_2=1=|\det A|$, and $\sigma_1^2+\sigma_2^2=3=\|A\|_F^2$.`,
          String.raw`The input $(0,1)$ maps to $(1,1)$, so a unit vector is stretched by $\sqrt2\approx1.414>1$ even though both eigenvalues are 1. The spectral norm is $\|A\|_2=1.618$.`,
          "The reason is that $A$ is not normal: its eigenvectors are not orthogonal (it has only one eigendirection). For normal matrices, singular values equal the absolute eigenvalues. For non-normal matrices they can be much larger.",
          String.raw`This shows up in repeated application. $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$ grows linearly, although the spectral radius is 1. Judging stability of a recurrent network or of an iterated system by eigenvalues alone misses this transient growth, whereas $\|A^n\|_2\le\sigma_1^n$ is a safe bound.`
        ]
      },
      {
        tag: "Real world · feature engineering",
        title: "Detect a redundant feature from the singular values",
        question: String.raw`A 1000 by 3 feature matrix $X$ has columns $x_1$, $x_2$ and $x_3=x_1+x_2$ (all standard normal draws for the first two). NumPy reports singular values 56.42, 30.65 and about $1.6\times10^{-14}$. What is the rank, what tolerance would a library use, and what does the right singular vector of the tiny value tell you? What if a 0.1% noise is added to $x_3$?`,
        hint: String.raw`Rank equals the number of singular values above a tolerance proportional to $\sigma_{\max}\cdot\max(m,n)\cdot\epsilon_{\rm mach}$. The right singular vector of a zero singular value spans the null space.`,
        answer: [
          String.raw`The default tolerance in NumPy is $\sigma_{\max}\cdot\max(m,n)\cdot\epsilon$ with $\epsilon\approx2.2\times10^{-16}$, here about $56.42\times1000\times2.2\times10^{-16}\approx1.3\times10^{-11}$. The third value, $1.6\times10^{-14}$, is below it, so the numerical rank is 2.`,
          String.raw`The right singular vector for the zero value is $\pm(1,1,-1)/\sqrt3$, which says $x_1+x_2-x_3=0$: it is exactly the linear relation that makes the columns dependent. That null vector tells you which combination to drop.`,
          String.raw`Consequence for regression: the normal equations matrix $X^TX$ is singular, OLS coefficients are not unique, and any $\beta+t(1,1,-1)$ fits equally well. Use a pseudo-inverse, ridge, or drop a column.`,
          String.raw`With noise of standard deviation 0.001 added to every entry, the smallest singular value in the same experiment became about 0.032, roughly $6\times10^{-4}$ of $\sigma_1$. It is far above the tolerance, so the library says rank 3, yet the direction is almost redundant. Coefficients along it are determined mostly by noise, and their variance is proportional to $1/\sigma_3^2$.`,
          String.raw`The trap is to treat rank as a binary property. In practice, look at the spectrum and the ratio $\sigma_1/\sigma_k$ and pick a domain-specific cutoff.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "How unique is an SVD? Repeated and zero singular values",
        question: String.raw`Let $A$ be a real $m\times n$ matrix. When are the singular vectors unique? Count the valid SVDs for $A=\operatorname{diag}(3,2)$, for $A=2I_2$ and for $A=\operatorname{diag}(3,0)$. Why does this matter when you compare PCA components across two training runs?`,
        hint: String.raw`If $Av=\sigma u$ then also $A(-v)=\sigma(-u)$. For repeated singular values, any orthonormal basis of the eigenspace of $A^TA$ works.`,
        answer: [
          String.raw`The singular values are always unique. If they are distinct and nonzero, each pair $(u_i,v_i)$ is unique up to a joint sign: $2^k$ choices for $k$ nonzero values. For $\operatorname{diag}(3,2)$ the SVDs are $U=V=\operatorname{diag}(\pm1,\pm1)$, which gives $2^2=4$ valid SVDs.`,
          "For $A=2I_2$ the eigenspace of $A^TA=4I$ is the whole plane, so $V$ can be any orthogonal $Q$ with $U=Q$: a continuum of SVDs. Only the subspace is unique, not the basis. The same holds for any cluster of equal singular values.",
          String.raw`For $\operatorname{diag}(3,0)$ the zero value has a one-dimensional null space and a one-dimensional orthogonal complement in the output, so $v_2$ and $u_2$ can be flipped independently of each other. Moreover, for $m>n$ the extra columns of a full $U$ are an arbitrary orthonormal completion. Thin SVD avoids that arbitrariness.`,
          "For PCA, two runs, or two library versions, can return loadings with opposite signs, so compare $|v_i^Tv_i'|$ or compare projectors $v_iv_i^T$. Libraries fix a convention (for example scikit-learn's sign flip) only for reproducibility.",
          String.raw`The deeper issue is near-ties. When $\sigma_k\approx\sigma_{k+1}$, a small perturbation $E$ can rotate the corresponding singular vectors by an angle of order $\|E\|/(\sigma_k-\sigma_{k+1})$. Individual components are then unstable; the span of the cluster is stable. Interpret or report subspaces, not single components, when the spectral gap is small.`
        ]
      }
    ]
  },
  "c:geometry-of-the-svd-rotate-stretch-rotate": {
    intro: "For a square real matrix, the SVD acts as an orthogonal change of input axes, then a nonnegative stretch along each coordinate, then an orthogonal map into the output axes. Orthogonal maps can be rotations or reflections. The image of a two-dimensional unit circle is an ellipse, possibly collapsed.",
    formula: String.raw`x\xrightarrow{V^T}z\xrightarrow{\Sigma}\Sigma z\xrightarrow{U}Ax,\qquad Av_i=\sigma_i u_i`,
    visual: {kind:"plot",x:"Horizontal coordinate",y:"Vertical coordinate",series:[{label:"Unit circle samples",points:[[0.7071,0.7071],[0,1],[-0.7071,0.7071],[-1,0],[-0.7071,-0.7071],[0,-1],[0.7071,-0.7071],[1,0],[0.7071,0.7071]]},{label:"Ellipse before final turn",points:[[3,0],[2.1213,0.7071],[0,1],[-2.1213,0.7071],[-3,0],[-2.1213,-0.7071],[0,-1],[2.1213,-0.7071],[3,0]]},{label:"Final ellipse",points:[[0,3],[-0.7071,2.1213],[-1,0],[-0.7071,-2.1213],[0,-3],[0.7071,-2.1213],[1,0],[0.7071,2.1213],[0,3]]}],caption:"The first input sample is a diagonal unit direction. It ends at (0, 3), the tip of the long semiaxis."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Where does the unit circle go? Ellipse axes, area and extreme stretch",
        problem: String.raw`Let $A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$ act on the unit circle. Find the longest and the shortest image vectors, the ellipse semi-axes and their directions, and the area of the ellipse. Then verify that an arbitrary unit input such as $(1,0)$ lands between the extremes.`,
        steps: [
          String.raw`The extreme stretches occur at the eigenvectors of $A^TA=\begin{pmatrix}25&20\\20&25\end{pmatrix}$. Its eigenvalues are $25\pm20$, that is $45$ and $5$, with eigenvectors $v_1=(1,1)/\sqrt2$ and $v_2=(1,-1)/\sqrt2$. So $\sigma_1=\sqrt{45}\approx6.708$ and $\sigma_2=\sqrt5\approx2.236$.`,
          String.raw`Push the two directions through $A$. $Av_1=(3,9)/\sqrt2\approx(2.121,6.364)$ has length $6.708$. $Av_2=(3,-1)/\sqrt2\approx(2.121,-0.707)$ has length $2.236$. These images are perpendicular: their dot product is $2.121^2-6.364\times0.707\approx4.5-4.5=0$.`,
          String.raw`The image directions are $u_1=(1,3)/\sqrt{10}\approx(0.316,0.949)$ and $u_2=(3,-1)/\sqrt{10}\approx(0.949,-0.316)$. The image of the circle is the ellipse with semi-axis 6.708 along $u_1$ and 2.236 along $u_2$.`,
          String.raw`The area scales by $|\det A|$, so the ellipse has area $\pi\sigma_1\sigma_2=\pi\sqrt{45\cdot5}=15\pi\approx47.12$. Compare $|\det A|=|3\cdot5-0|=15$. Another check: $\sigma_1^2+\sigma_2^2=50=\|A\|_F^2=9+16+25$.`,
          String.raw`Test the claim on $x=(1,0)$. $Ax=(3,4)$ has length 5, and $2.236\le5\le6.708$. In general $\sigma_2\|x\|\le\|Ax\|\le\sigma_1\|x\|$ for every $x$, which is the geometric content of the SVD.`
        ],
        result: String.raw`The longest image has length $\sigma_1=3\sqrt5\approx6.708$ (from $v_1$), the shortest has length $\sigma_2=\sqrt5\approx2.236$ (from $v_2$), the ellipse has area $15\pi$, and its aspect ratio $\sigma_1/\sigma_2=3$ is the condition number. Any unit input lands between the two extremes.`
      },
      {
        tag: "Real world · robotics",
        title: "Manipulability of a two-link arm near a singularity",
        problem: String.raw`A planar arm has two links of length 1 m. Its Jacobian maps joint velocities to tip velocity: $J=\begin{pmatrix}-\sin\theta_1-\sin(\theta_1+\theta_2)&-\sin(\theta_1+\theta_2)\\\cos\theta_1+\cos(\theta_1+\theta_2)&\cos(\theta_1+\theta_2)\end{pmatrix}$. With $\theta_1=0.3$ rad, compare the elbow angles 90 degrees and 10 degrees. How fast must the joints move to get 1 m/s along the weakest direction?`,
        steps: [
          "The unit ball of joint velocities maps to an ellipse of reachable tip velocities (the manipulability ellipse), with semi-axes equal to the singular values of $J$ along the columns of $U$.",
          String.raw`At $\theta_2=90^\circ$ numerical SVD gives $\sigma_1\approx1.618$ and $\sigma_2\approx0.618$, a condition number of $2.62$. The ellipse is fairly round, so the tip can move in every direction at reasonable joint speed.`,
          String.raw`At $\theta_2=10^\circ$ the singular values are $\sigma_1\approx2.228$ and $\sigma_2\approx0.0779$, a condition number of $28.6$. The determinant identity $\sigma_1\sigma_2=|\det J|=|\sin\theta_2|\approx0.1736$ explains why: with unit links, $\det J=\sin\theta_2$, which vanishes as the arm straightens. The product is a check on the numbers, $2.228\times0.0779\approx0.1736$.`,
          String.raw`The joint speed needed for a tip velocity $v$ along the weakest output direction $u_2$ is $\|\dot q\|=v/\sigma_2$. That is $1/0.618\approx1.62$ rad/s at 90 degrees but $1/0.0779\approx12.8$ rad/s at 10 degrees, almost eight times more.`,
          String.raw`At $\theta_2=2^\circ$, $\sigma_2\approx0.0156$ and the same tip velocity needs about 64 rad/s, which no actuator can give. Controllers therefore damp or truncate small singular values (damped least squares), the same idea as a pseudo-inverse with a cutoff.`
        ],
        result: String.raw`The arm is well conditioned at an elbow of 90 degrees ($\sigma_2\approx0.618$) and nearly singular at 10 degrees ($\sigma_2\approx0.078$), where the required joint speed for the weak direction is about 12.8 rad/s. The smallest singular value, not the largest, tells you how close the arm is to a singularity.`
      }
    ],
    takeaway: "Singular values are lengths of the output semiaxes, not generally eigenvalues. The most stretched input need not point in the same direction as its output.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Correlated shocks: variance along the principal directions",
        question: String.raw`You simulate two risk factors as $y=Ax$ with $x\sim\mathcal N(0,I_2)$ and $A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$. Find the covariance of $y$, the variance of $y$ along its principal directions, and the total variance. Why is any other $B$ with $BB^T=AA^T$ equally valid for simulation?`,
        hint: String.raw`$\operatorname{Cov}(Ax)=AA^T$. The eigenvalues of $AA^T$ are the squared singular values.`,
        answer: [
          String.raw`$\operatorname{Cov}(y)=AA^T=\begin{pmatrix}9&12\\12&41\end{pmatrix}$. Its trace is 50 and its determinant is $369-144=225=15^2=(\det A)^2$.`,
          String.raw`Eigenvalues solve $\lambda^2-50\lambda+225=0$, so $\lambda=45$ and $\lambda=5$. These are $\sigma_1^2$ and $\sigma_2^2$, with $\sigma_1\approx6.708$ and $\sigma_2\approx2.236$. The standard deviations along the principal axes are $\sigma_i$, not $\sigma_i^2$. Quoting 45 as a standard deviation is the usual slip.`,
          String.raw`The total variance is $\operatorname{tr}(AA^T)=50=\|A\|_F^2$. Of it, $45/50=90\%$ lies along $u_1\approx(0.316,0.949)$.`,
          String.raw`If $B=AQ$ for any orthogonal $Q$, then $BB^T=AQQ^TA^T=AA^T$. Since $Qx$ has the same distribution as $x$, the output distribution is unchanged. So the Cholesky factor, the symmetric square root $U\Sigma U^T$ and $U\Sigma$ are all valid ways to draw correlated shocks, and they give the same distribution but different draws for the same seed.`
        ]
      },
      {
        tag: "Real world · deep learning",
        title: "Power iteration for spectral normalization",
        question: String.raw`A GAN discriminator layer has $W=\begin{pmatrix}3&0\\4&5\end{pmatrix}$. Spectral normalization wants $W/\sigma_1(W)$ so that the layer is 1-Lipschitz. Starting from $v=(1,0)$, run two power iterations ($u\leftarrow Wv/\|Wv\|$, $v\leftarrow W^Tu/\|W^Tu\|$), estimate $\sigma_1$, and say how quickly the estimate converges.`,
        hint: String.raw`After each update the estimate is $\|W^Tu\|$ (equivalently $u^TWv$ after the $v$ update). The true value is $\sqrt{45}$.`,
        answer: [
          String.raw`Iteration 1: $Wv=(3,4)$, so $u=(0.6,0.8)$. Then $W^Tu=(3(0.6)+4(0.8),\,5(0.8))=(5,4)$, which has length $\sqrt{41}\approx6.403$, so $v\approx(0.781,0.625)$ and the first estimate is $6.403$.`,
          String.raw`Iteration 2: $Wv\approx(2.343,\,6.247)$, giving $u\approx(0.351,0.936)$.           Then $W^Tu\approx(4.80,\,4.68)$ has length $6.704$, so the second estimate is $6.704$. The true value is $\sqrt{45}=6.7082$, so two iterations are within 0.06%.`,
          String.raw`The error in the estimate shrinks by about a factor $(\sigma_1/\sigma_2)^4=3^4=81$ per iteration (observed errors: 0.305, 0.0041, 0.00005). A larger gap between the top two singular values means faster convergence, which is why one iteration per training step, reusing the previous $v$ as a warm start, is enough in practice.`,
          "The normalized layer $W/6.708$ has singular values $1$ and $0.333$. Its Lipschitz constant is exactly 1, and the whole network's constant is bounded by the product of layer constants (for 1-Lipschitz activations such as ReLU).",
          "Caveat: normalizing by the spectral norm shrinks all directions, even those that were already small. Some methods constrain only the largest singular values to avoid squashing useful low-energy directions."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Rotate, stretch, rotate: why reflections hide inside Sigma",
        question: String.raw`The swap matrix $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ has singular values $1,1$ and $\det P=-1$. Show that $P$ can be written as $R_1\operatorname{diag}(1,-1)R_2$ with $R_1,R_2$ proper rotations, and explain why singular values alone cannot detect orientation reversal. Where does this bite in practice?`,
        hint: String.raw`Try $R_1=R(45^\circ)$, $R_2=R(-45^\circ)$. For the practical angle, think about aligning two point clouds with a rotation.`,
        answer: [
          "$P^TP=I$, so both singular values equal 1. The ellipse image of the circle is the circle itself, so the stretch information is empty. What distinguishes $P$ from the identity is the sign of the determinant: it is a reflection across the line $y=x$.",
          String.raw`Take $R(\alpha)$ as counterclockwise rotation by $\alpha$. Direct multiplication gives $R(45^\circ)\operatorname{diag}(1,-1)R(-45^\circ)=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ (verified numerically). So the swap is "rotate by $-45^\circ$, flip the second axis, rotate by $45^\circ$".`,
          String.raw`In general, with $U,V$ orthogonal, $\det A=\det U\det V\prod\sigma_i$. If $\det A<0$ then exactly one of $U,V$ is an improper orthogonal matrix. To make both proper, absorb the sign into the last diagonal entry: $A=R_1\operatorname{diag}(\sigma_1,\ldots,-\sigma_n)R_2$. This is the "signed" SVD.`,
          String.raw`Practical consequence: the Kabsch algorithm aligns two point sets by taking the SVD of the cross-covariance $H=USV^T$ and returning $R=VU^T$. If $\det(VU^T)=-1$ the result is a mirror image, not a rotation, so you must multiply the last column of $V$ by $-1$, that is use $V\operatorname{diag}(1,\ldots,1,\det(VU^T))U^T$. Skipping this correction is a classic bug in pose estimation and molecular alignment code.`
        ]
      }
    ]
  },
  "c:low-rank-approximation-eckart-young": {
    intro: "A low-rank approximation keeps only the strongest singular directions. The Eckart-Young theorem says that keeping the top k singular values yields a best rank-at-most-k approximation in both spectral norm, the worst stretch, and Frobenius norm, the square root of summed squared entries.",
    formula: String.raw`A_k=\sum_{i=1}^k\sigma_i u_i v_i^T,\qquad \|A-A_k\|_2=\sigma_{k+1},\qquad \|A-A_k\|_F=\sqrt{\sum_{i>k}\sigma_i^2}`,
    visual: {kind:"plot",x:"Kept rank",y:"Reconstruction error",series:[{label:"Spectral error",points:[[0,8],[1,4],[2,2],[3,0]]},{label:"Frobenius error",points:[[0,9.1652],[1,4.4721],[2,2],[3,0]]}],caption:"With stretches 8, 4 and 2, the spectral error tracks the largest discarded stretch while Frobenius counts them all."},
    examples: [
      {
        tag: "Interview · AI research",
        title: "Best rank-1 approximation of a 2 by 3 matrix, with a competitor",
        problem: String.raw`Let $A=\begin{pmatrix}3&2&2\\2&3&-2\end{pmatrix}$. Find its best rank-1 approximation, the error in spectral and Frobenius norm, and show that the natural-looking rank-1 matrix "copy the first row into both rows" is strictly worse.`,
        steps: [
          String.raw`The left singular vectors are eigenvectors of $AA^T=\begin{pmatrix}17&8\\8&17\end{pmatrix}$, whose eigenvalues are $17\pm8=25$ and $9$. So $\sigma_1=5$, $\sigma_2=3$, with $u_1=(1,1)/\sqrt2$ and $u_2=(1,-1)/\sqrt2$.`,
          String.raw`Right vector: $v_1=A^Tu_1/\sigma_1=(5,5,0)/(\sqrt2\cdot5)=(1,1,0)/\sqrt2$. Then $$A_1=\sigma_1u_1v_1^T=5\cdot\tfrac12\begin{pmatrix}1&1&0\\1&1&0\end{pmatrix}=\begin{pmatrix}2.5&2.5&0\\2.5&2.5&0\end{pmatrix}.$$`,
          String.raw`The residual is $A-A_1=\begin{pmatrix}0.5&-0.5&2\\-0.5&0.5&-2\end{pmatrix}$. It is the single remaining term $\sigma_2u_2v_2^T$, so its spectral and Frobenius norms are both $\sigma_2=3$. Direct check: the squared entries sum to $4(0.25)+4(2)=9$.`,
          String.raw`Competitor: $B=\begin{pmatrix}3&2&2\\3&2&2\end{pmatrix}$ has rank 1. $A-B=\begin{pmatrix}0&0&0\\-1&1&-4\end{pmatrix}$, so $\|A-B\|_F=\sqrt{18}\approx4.243>3$, and $\|A-B\|_2=\sqrt{18}$ as well.`,
          String.raw`Energy retained is $\sigma_1^2/\sum\sigma_i^2=25/34\approx73.5\%$, and the relative Frobenius error is $3/\sqrt{34}\approx0.514$. Notice that keeping nearly three quarters of the energy still leaves a 51% relative error. This conversion matters in practice, as the next example shows, and it is the reason to report error rather than energy to stakeholders.`,
          "Why the competitor loses: copying a row forces both output rows to be identical, but the best rank-1 fit of two different rows should align with the direction they share, which is the sum $(5,5,0)$, not with either row alone. The SVD finds that shared direction automatically."
        ],
        result: String.raw`The best rank-1 approximation is $\begin{pmatrix}2.5&2.5&0\\2.5&2.5&0\end{pmatrix}$ with error $\sigma_2=3$ in both norms. The row-copy matrix has error $\sqrt{18}\approx4.24$. Eckart-Young guarantees that no rank-1 matrix can beat 3, in either norm.`
      },
      {
        tag: "Real world · embedding compression",
        title: "How many components keep 90% of the energy, and what error is that?",
        problem: String.raw`An embedding table has 50,000 rows and 768 columns (38.4 million numbers). Suppose its singular values decay like $\sigma_i\propto i^{-0.75}$ (an assumption for illustration). Find the smallest rank $k$ capturing 90% of the squared Frobenius norm, the storage of the rank-$k$ factors, and the relative reconstruction error.`,
        steps: [
          String.raw`Energy is $\sum_{i\le k}\sigma_i^2/\sum_{i\le768}\sigma_i^2$. With $\sigma_i^2\propto i^{-1.5}$ the cumulative energy is computed numerically; it first reaches 90% at $k=38$ (about 4.9% of the 768 directions).`,
          String.raw`Storage of the factors $U_k\Sigma_k$ (50,000 by $k$) and $V_k$ (768 by $k$) is $k(50{,}000+768)=38\times50{,}768\approx1.93$ million numbers, about 5.0% of 38.4 million, a $20\times$ reduction.`,
          String.raw`The relative Frobenius error is $\sqrt{\sum_{i>k}\sigma_i^2/\sum\sigma_i^2}=\sqrt{1-0.90}\approx0.316$ at most (the computed value is 0.314, because $k=38$ slightly overshoots 90%). So 90% energy means a 31% relative error in the table, not a 10% one.`,
          String.raw`To reach a 10% relative error you need 99% energy, because error is $\sqrt{1-\text{energy}}$. For this spectrum that takes a much higher rank (energy 95% needs $k=101$ with error 22%).`,
          String.raw`Whether 31% matrix error is acceptable depends on the task: retrieval quality is usually evaluated on the downstream metric, not on matrix error. Components with small $\sigma_i$ may carry rare but important token distinctions.`
        ],
        result: "Rank 38 keeps 90% of the energy, stores about 1.93 million numbers (5.0% of the table), and has a relative Frobenius error of about 31%. Always convert the energy fraction into error with a square root, and validate on the downstream metric before shipping."
      }
    ],
    takeaway: "A low Frobenius error guarantees low aggregate squared error, not that every visually or operationally important feature is preserved. At full rank, interpret the next singular value as zero.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Choose a rank from a singular value list",
        question: "A matrix has singular values $10,6,3,1$. Give the spectral and Frobenius error of the best rank-2 approximation, the relative Frobenius error, and the smallest rank whose relative Frobenius error is at most 10%.",
        hint: String.raw`Errors depend only on discarded singular values: $\sigma_{k+1}$ for spectral, $\sqrt{\sum_{i>k}\sigma_i^2}$ for Frobenius.`,
        answer: [
          String.raw`Total energy $\sum\sigma_i^2=100+36+9+1=146$, so $\|A\|_F=\sqrt{146}\approx12.08$.`,
          String.raw`Rank 2 discards $3$ and $1$. Spectral error is $\sigma_3=3$. Frobenius error is $\sqrt{9+1}=\sqrt{10}\approx3.162$.`,
          String.raw`Relative Frobenius error at rank 2 is $3.162/12.08\approx0.262$, even though rank 2 retains $136/146\approx93.2\%$ of the energy. Energy and error are related by a square root.`,
          String.raw`Rank 3 discards only $\sigma_4=1$: error $1$, relative error $1/12.08\approx0.083\le0.10$. The energy retained is $145/146\approx99.3\%$. So the smallest rank is 3.`,
          String.raw`Trap: using $\sigma_{k+1}/\sigma_1$ (0.3 at rank 2) as the relative error. That is the relative spectral error against the largest stretch, a different quantity from the Frobenius one.`
        ]
      },
      {
        tag: "Real world · portfolio risk",
        title: "Keep only the eigenvalues above the noise edge",
        question: String.raw`You estimate a 50 by 50 correlation matrix from 252 daily returns. The Marchenko-Pastur upper edge for pure noise with these dimensions is $(1+\sqrt{p/n})^2$. Compute it. If the largest sample eigenvalues are 12.4, 3.1, 2.4, 1.9, ..., how many factors do you keep, and what does Eckart-Young say about the denoised matrix?`,
        hint: "Here $p/n=50/252$. For a correlation matrix the eigenvalues sum to $p$.",
        answer: [
          String.raw`$q=p/n=50/252\approx0.198$ and $\sqrt q\approx0.445$, so the edges for unit-variance noise are $(1+0.445)^2\approx2.089$ and $(1-0.445)^2\approx0.308$. Pure noise would put all 50 eigenvalues in $[0.31,2.09]$ approximately.`,
          String.raw`Eigenvalues above 2.09 are unlikely to be noise: 12.4, 3.1 and 2.4. Keep $k=3$ factors. They explain $(12.4+3.1+2.4)/50=17.9/50\approx35.8\%$ of total variance. The market-like factor alone has $12.4/50\approx24.8\%$.`,
          "By Eckart-Young (applied to the symmetric matrix), the best rank-3 approximation in Frobenius norm keeps the top 3 eigenpairs. Practitioners then restore the diagonal (set the idiosyncratic variance so the diagonal equals 1) and often shrink the remaining 47 eigenvalues to their average, rather than set them to zero, so the cleaned matrix stays positive definite.",
          "Caveats: the edge assumes independent, identically distributed noise and finite-sample fluctuations of order $n^{-2/3}$ blur the cutoff. The 1.9 eigenvalue sits inside the bulk but could still hold weak structure; use out-of-sample risk forecasts to decide.",
          String.raw`Why it matters: with $q\approx0.2$, the smallest sample eigenvalue of a true identity matrix would be about 0.31, so unregularized mean-variance optimization loads heavily on directions that look low-risk only by chance.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "What breaks when the approximation must stay nonnegative?",
        question: String.raw`$M=\begin{pmatrix}1&1&2\\2&0&0\\2&2&0\end{pmatrix}$ is nonnegative with singular values 3.636, 1.821 and 1.208. Is its best rank-2 approximation nonnegative? What is the best possible error for any rank-2 approximation, including nonnegative ones, and why is the rank-1 case different?`,
        hint: String.raw`Eckart-Young gives a lower bound for every rank-2 matrix. Check the sign of the entries of $\sigma_1u_1v_1^T+\sigma_2u_2v_2^T$, and recall Perron-Frobenius for the top singular vectors.`,
        answer: [
          String.raw`The truncated SVD is $M_2=\sigma_1u_1v_1^T+\sigma_2u_2v_2^T$. Computed numerically, $M_2\approx\begin{pmatrix}0.903&1.170&1.943\\1.543&0.796&-0.267\\2.339&1.409&0.198\end{pmatrix}$, which has a negative entry, $-0.267$ at position (2,3). So the best rank-2 approximation is not nonnegative.`,
          String.raw`Its error is $\sigma_3=1.208$ in both norms (the Frobenius error was confirmed as $1.2079$). By Eckart-Young no rank-2 matrix, nonnegative or not, can have a smaller error. A nonnegative rank-2 factorization (NMF) has error at least 1.208, and typically strictly more because of the extra constraint.`,
          String.raw`The rank-1 case is special: $M^TM$ has nonnegative entries, so by Perron-Frobenius its top eigenvector $v_1$ can be chosen nonnegative, and then $u_1=Mv_1/\sigma_1\ge0$. So $\sigma_1u_1v_1^T\ge0$ entrywise, and rank-1 SVD is already the best nonnegative rank-1 fit.`,
          "Lesson for recommender and topic models: after truncation to rank 2 or more, predicted ratings or word weights may be negative. Either clip (which gives up optimality and may increase error), or fit NMF directly, accepting a larger reconstruction error in return for interpretable, additive parts."
        ]
      }
    ]
  },
  "c:principal-component-analysis": {
    intro: "Principal component analysis, or PCA, finds perpendicular directions of greatest variance in centered data. Centering subtracts each feature's mean. With samples as rows, the right singular vectors of the centered data are the component directions, and each sample's projected coordinates are its scores.",
    formula: String.raw`X_c=U\Sigma V^T,\qquad Z_k=X_cV_k,\qquad \mathrm{EVR}_i=\frac{\sigma_i^2}{\sum_j\sigma_j^2}`,
    visual: {kind:"plot",x:"Number of components kept",y:"Cumulative variance fraction",series:[{label:"Four centered samples",points:[[0,0],[1,0.8],[2,1]]}],caption:"Keeping only the horizontal component retains 80 percent of total variance in the example."},
    examples: [
      {
        tag: "Interview · data science",
        title: "Run PCA by hand on five points and read off scores and reconstruction error",
        problem: "Five samples of two features are $(1,2),(2,3),(3,5),(4,4),(5,6)$. Center them, find the first principal direction, the explained variance ratio, and the one-dimensional scores. Then say what the reconstruction error of keeping only one component is, and check it against the singular values.",
        steps: [
          "The column means are $(3,4)$, so the centered rows are $(-2,-2),(-1,-1),(0,1),(1,0),(2,2)$. Without this step the first singular vector would chase the mean instead of the spread.",
          String.raw`Form $X_c^TX_c$: the first column has sum of squares $4+1+0+1+4=10$, the second also $10$, and the cross term is $4+1+0+0+4=9$. So $X_c^TX_c=\begin{pmatrix}10&9\\9&10\end{pmatrix}$ with eigenvalues $10\pm9=19$ and $1$.`,
          String.raw`The singular values of $X_c$ are $\sigma_1=\sqrt{19}\approx4.359$ and $\sigma_2=1$. The first principal direction is $v_1=(1,1)/\sqrt2$ (the eigenvector for 19) and $v_2=(1,-1)/\sqrt2$.`,
          String.raw`Explained variance ratios: $\mathrm{EVR}_1=19/(19+1)=0.95$ and $\mathrm{EVR}_2=0.05$. Dividing by $n-1=4$ gives sample variances $4.75$ and $0.25$, the same ratio.`,
          String.raw`Scores on the first component are $X_cv_1=(x_1'+x_2')/\sqrt2=(-4,-2,1,1,4)/\sqrt2\approx(-2.828,-1.414,0.707,0.707,2.828)$. Their squared sum is $8+2+0.5+0.5+8=19=\sigma_1^2$, as it must be.`,
          String.raw`Keeping only PC1 throws away the scores $X_cv_2=(0,0,-1,1,0)/\sqrt2$, whose squared sum is $0.5+0.5=1=\sigma_2^2$. So the total squared reconstruction error is 1 out of a total of 20, which is $5\%$, the same as $1-\mathrm{EVR}_1$.`
        ],
        result: String.raw`PC1 points along $(1,1)/\sqrt2$, explains 95% of the variance, and the squared reconstruction error of the one-dimensional summary is $\sigma_2^2=1$ (5% of 20). The identities $\sum(\text{scores})^2=\sigma_i^2$ and $\text{error}=\sum_{i>k}\sigma_i^2$ are the quickest way to check any PCA computation.`
      },
      {
        tag: "Real world · interest-rate risk",
        title: "Level, slope and curvature from a yield-curve covariance matrix",
        problem: String.raw`A rates desk estimates the covariance of daily yield changes (in basis points squared) for the 2-year, 5-year and 10-year points as $\begin{pmatrix}36&30&24\\30&36&31\\24&31&49\end{pmatrix}$ (illustrative numbers). Find the principal components, what share of variance each explains, and what drives the risk of a 2s10s curve trade with exposure $d=(1,0,-1)$.`,
        steps: [
          String.raw`The total variance is the trace, $36+36+49=121$. The eigenvalues are $97.41,\ 18.84,\ 4.75$, which sum to 121, as a check.`,
          String.raw`Explained variance: $97.41/121\approx80.5\%$, $18.84/121\approx15.6\%$ and $4.75/121\approx3.9\%$. Two components already explain $96.1\%$, so three correlated tenors are effectively two risk factors.`,
          String.raw`The loadings (sign chosen so the first is positive) are $v_1\approx(0.526,0.574,0.628)$, all of the same sign: a parallel shift of the curve ("level"). $v_2\approx(0.633,0.230,-0.739)$ moves short and long rates in opposite directions: "slope". $v_3\approx(0.569,-0.786,0.242)$ moves the middle against the wings: "curvature".`,
          String.raw`Risk of the trade $d=(1,0,-1)$: its total variance is $d^TCd=36+49-2(24)=37$. By component it is $\lambda_i(d\cdot v_i)^2$, which gives $97.41(-0.102)^2\approx1.02$, $18.84(1.372)^2\approx35.5$ and $4.75(0.326)^2\approx0.50$. These sum to 37.`,
          String.raw`So $95.9\%$ of the steepener's variance comes from PC2 (slope), only $2.8\%$ from the level factor. That is why the trade is nearly immune to parallel shifts: the portfolio loads almost orthogonally to $v_1$.`
        ],
        result: String.raw`The first component (level) carries 80.5% of the variance and the second (slope) 15.6%. The 2s10s trade has daily risk $\sqrt{37}\approx6.1$ bp per unit of exposure, 96% of it from the slope factor. PCA turns a covariance matrix into a risk decomposition a trader can hedge factor by factor. The numbers here are illustrative, not market data.`
      }
    ],
    takeaway: "Fit the centering mean and axes on training data and reuse them on new points. Features with large measurement scales can dominate variance if you do not rescale first.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "Why standardize before PCA, and when not to",
        question: "Two features are uncorrelated. Feature A has variance 10,000 (for example a count in thousands) and feature B has variance 1. What does PCA return, and what explained variance ratio does it report?         Now standardize both features and consider the case where they have correlation 0.6. What are the eigenvalues and EVRs, and when is standardizing a bad idea?",
        hint: String.raw`PCA on a covariance matrix is not scale invariant. After standardizing, the covariance is the correlation matrix $\begin{pmatrix}1&\rho\\\rho&1\end{pmatrix}$.`,
        answer: [
          String.raw`The covariance matrix is $\operatorname{diag}(10000,1)$. PC1 is exactly feature A, with $\mathrm{EVR}_1=10000/10001\approx99.99\%$. PCA reports a "dominant direction" that is purely a units artifact. Rescaling A to units of 1000 would change everything.`,
          String.raw`After standardizing, the correlation matrix $\begin{pmatrix}1&0.6\\0.6&1\end{pmatrix}$ has eigenvalues $1\pm0.6$, that is $1.6$ and $0.4$, with eigenvectors $(1,1)/\sqrt2$ and $(1,-1)/\sqrt2$. The EVRs are $80\%$ and $20\%$. Both features now contribute equally, and the structure reflects correlation.`,
          "When not to standardize: if features share meaningful units and their relative scales carry information (pixel intensities, returns of comparable assets, log-prices), standardizing equalizes signal with noise and can amplify low-variance noise features. Also never fit the scaler and PCA on test data.",
          "A related trap is forgetting to center. Take the four points $(9,0),(11,0),(10,-1),(10,1)$ with mean $(10,0)$. Uncentered, the squared singular values are 402 and 2, so the first direction $(1,0)$ looks like 99.5% of the \"variance\" but is really the mean. Centered, the squared singular values are 2 and 2: the data are isotropic."
        ]
      },
      {
        tag: "Real world · fraud detection",
        title: "PCA reconstruction error as an anomaly score",
        question: String.raw`A payments model is trained on centered 3-feature transaction vectors. PCA on normal traffic keeps two components, spanning $(1,1,0)/\sqrt2$ and $(0,0,1)$, and the discarded third component $v_3=(1,-1,0)/\sqrt2$ has variance $\lambda_3=0.25$ (standard deviation 0.5). A new centered transaction is $x=(2,-2,0.5)$. Compute its reconstruction error and an alert score. What kind of anomaly would this score miss?`,
        hint: "Residual after projecting onto the kept subspace equals the component along the discarded directions. Compare it to the standard deviation of normal residuals.",
        answer: [
          String.raw`Project onto the discarded direction: $x\cdot v_3=(2+2)/\sqrt2=2.828$. The kept components are $x\cdot(1,1,0)/\sqrt2=0$ and $x\cdot(0,0,1)=0.5$, so the transaction looks ordinary inside the main subspace.`,
          String.raw`The squared reconstruction error (SPE, squared prediction error) is $\|x-P_kx\|^2=2.828^2=8.0$. Check by norms: $\|x\|^2=4+4+0.25=8.25$, and the kept part has squared length $0+0.25=0.25$, leaving $8.0$.`,
          String.raw`Normal residuals along $v_3$ have standard deviation $\sqrt{0.25}=0.5$, so the score is $2.828/0.5\approx5.66$ standard deviations. If the residual is roughly Gaussian, the chance of such a value is about $2\Phi(-5.66)\approx1.5\times10^{-8}$, far below any reasonable alert threshold.`,
          "What it misses: an extreme point that lies inside the principal subspace, for example a huge purchase whose features are all consistent with the usual pattern, has zero residual. Production systems therefore monitor both SPE and Hotelling's $T^2$ (the Mahalanobis distance within the kept components).",
          "Choose the number of kept components by the validation false-positive rate. Too many components absorb the anomaly into the model, because the discarded subspace is where anomalies are visible."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "PCA with more features than samples",
        question: "You have $n=5$ observations of $p=100$ features. How many principal components can have nonzero variance? Verify with a numerical experiment, say how to compute them cheaply, and explain why the explained variance ratios from such a fit are misleading.",
        hint: "Centering forces the rows of $X_c$ to sum to zero, so they are linearly dependent. Use the small matrix $X_cX_c^T$.",
        answer: [
          String.raw`Rank of $X_c$ is at most $\min(n-1,p)=4$, because the five centered rows sum to the zero vector. In a random experiment with a $5\times100$ Gaussian matrix, the singular values of the centered data were 11.10, 10.63, 9.73, 9.26 and 0 (to machine precision): exactly four nonzero.`,
          String.raw`Cheap computation: form the $5\times5$ Gram matrix $G=X_cX_c^T$, find its eigenpairs $G u_i=\sigma_i^2u_i$, and recover $v_i=X_c^Tu_i/\sigma_i$. The cost is about $O(n^2p)$ instead of $O(p^2n)$ or $O(p^3)$ for the $100\times100$ covariance. For $n=1000$ images with $p=10^6$ pixels this is the difference between feasible and impossible (this is the idea behind eigenfaces).`,
          "The ratios are misleading because in-sample, 4 components explain 100% of the variance by construction, so a high cumulative EVR says nothing. With pure noise and these dimensions the four values are almost equal (11.10 to 9.26), so each component explains roughly a quarter of the variance, even though there is no structure at all.",
          "Use cross-validation or a held-out reconstruction error to choose $k$, or compare your spectrum with the spectrum of permuted data (parallel analysis).",
          String.raw`Trap: sample eigenvectors in this regime are not consistent estimators of the population ones. The angle between the sample and true top eigenvector stays bounded away from zero when $p/n$ does not go to 0, unless the signal strength is large relative to $\sqrt{p/n}$.`
        ]
      }
    ]
  },
  "c:pca-as-the-eigendecomposition-of-the-covariance-": {
    intro: "Sample covariance measures how centered features vary together. When samples are rows, the covariance matrix is the product of centered data transposed with itself, divided by the sample count minus one. Its eigenvectors are the PCA axes, and its eigenvalues give their sample variances.",
    formula: String.raw`C=\frac{X_c^TX_c}{n-1}=V\frac{\Sigma^T\Sigma}{n-1}V^T,\qquad \lambda_i=\frac{\sigma_i^2}{n-1}\qquad(n>1,\ \text{full SVD})`,
    visual: {kind:"flow",steps:["Center each feature column","Use SVD of centered data or eigendecomposition of sample covariance","Match directions and scale squared singular values by n minus one"],caption:"Either route yields the same principal subspaces up to signs and arbitrary orthonormal choices for tied variances."},
    examples: [
      {
        tag: "Interview · ML research",
        title: "Show that the top eigenvector of the covariance maximizes projected variance",
        problem: String.raw`A sample covariance matrix from $n=101$ points is $C=\begin{pmatrix}4&2\\2&3\end{pmatrix}$. Find its eigen-decomposition, show that the variance of the data projected on a unit direction $u$ is $u^TCu$ and that it is maximized by the top eigenvector, and recover the singular values of the centered data matrix.`,
        steps: [
          String.raw`For centered data and unit $u$, the scores are $X_cu$ and their sample variance is $\frac1{n-1}\|X_cu\|^2=u^T\frac{X_c^TX_c}{n-1}u=u^TCu$. Maximizing it over $\|u\|=1$ is the Rayleigh quotient problem.`,
          String.raw`Eigenvalues: $\lambda^2-7\lambda+8=0$ gives $\lambda=(7\pm\sqrt{17})/2\approx5.562,\ 1.438$. Check: they sum to the trace 7 and multiply to the determinant 8.`,
          String.raw`The top eigenvector solves $(C-5.562I)v=0$, so $-1.562v_1+2v_2=0$, giving $v\propto(2,1.562)$ and after normalization $v_1\approx(0.788,0.615)$. The second is orthogonal: $v_2\approx(-0.615,0.788)$.`,
          String.raw`Test directions: $u=(1,0)$ gives $u^TCu=4$. $u=(1,1)/\sqrt2$ gives $(4+3+2\cdot2)/2=5.5$. $u=v_1$ gives 5.562. So the variance rises toward $v_1$ and no direction beats $\lambda_1$. In the eigenbasis $u=\sum c_iv_i$ with $\sum c_i^2=1$, so $u^TCu=\sum\lambda_ic_i^2\le\lambda_1$, with equality only at $c=(1,0)$.`,
          String.raw`Singular values of $X_c$: because $C=X_c^TX_c/(n-1)$, $\sigma_i^2=(n-1)\lambda_i=100\lambda_i$, so $\sigma_1\approx\sqrt{556.2}\approx23.58$ and $\sigma_2\approx\sqrt{143.8}\approx11.99$. As a sanity check, $\sigma_1^2+\sigma_2^2=700=100\operatorname{tr}C$, the total squared norm of the centered data.`
        ],
        result: String.raw`Eigenvalues $5.562$ and $1.438$ with directions $(0.788,0.615)$ and $(-0.615,0.788)$. The projected variance $u^TCu=\sum\lambda_ic_i^2$ is largest, $\lambda_1$, along $v_1$. The centered data matrix has singular values 23.58 and 11.99. Remember the factor $n-1$ in $\sigma_i^2=(n-1)\lambda_i$.`
      },
      {
        tag: "Real world · portfolio risk",
        title: "Decompose the risk of an equal-weight two-asset portfolio into principal factors",
        problem: "Two assets have annualized volatilities 20% and 30% and correlation 0.5. A portfolio holds 50% in each. Find the portfolio volatility, the eigen-decomposition of the covariance, and what share of the portfolio variance comes from each principal factor. Compare with the minimum-variance portfolio.",
        steps: [
          String.raw`The covariance matrix is $C=\begin{pmatrix}0.04&0.03\\0.03&0.09\end{pmatrix}$, because the covariance is $0.5\times0.2\times0.3=0.03$.`,
          String.raw`Portfolio variance is $w^TCw=0.25(0.04+0.09)+2(0.25)(0.03)=0.0325+0.015=0.0475$, so the volatility is $\sqrt{0.0475}\approx21.8\%$. A naive weighted average of volatilities would give 25%, so correlation below 1 diversifies $3.2$ points of volatility.`,
          String.raw`Eigenvalues: trace 0.13 and determinant $0.0036-0.0009=0.0027$ give $\lambda\approx0.1040$ and $0.0260$ (volatility-equivalents 32.3% and 16.1%). The top eigenvector is $\approx(0.424,0.906)$, mostly the more volatile asset.`,
          String.raw`The share from factor $i$ is $\lambda_i(w\cdot v_i)^2/(w^TCw)$. For the top factor, $w\cdot v_1=0.665$, so the share is $0.1040\times0.442/0.0475\approx96.8\%$. For the second, $w\cdot v_2\approx-0.241$ in magnitude, so the share is $3.2\%$. The two shares sum to 1, as a check.`,
          String.raw`Minimum variance: $w\propto C^{-1}\mathbf 1$ gives $w=(0.857,0.143)$ and variance $1/(\mathbf 1^TC^{-1}\mathbf 1)=0.0386$, a volatility of $19.6\%$, lower than either asset alone. Putting 86% into the less volatile asset reduces exposure to the dominant factor.`
        ],
        result: "The 50/50 portfolio has 21.8% volatility, and 97% of its variance comes from the dominant principal factor, so it is far less diversified than the 50/50 weights suggest. The minimum-variance weights (86% and 14%) cut volatility to 19.6%. Eigenvectors of the covariance tell you which combinations of assets actually carry the risk."
      }
    ],
    takeaway: "Forming the covariance matrix can lose numerical accuracy in small directions because it squares the singular-value ratio. SVD on the centered data avoids that product.",
    practice: [
      {
        tag: "Interview · data science",
        title: "n versus n minus 1: which numbers change?",
        question: "The centered data matrix of 5 samples has singular values 6 and 2. Give the covariance eigenvalues with the divisor $n-1$ and with the divisor $n$. Do the explained variance ratios or the principal directions change? What goes wrong if you centered with the wrong mean, or compute the covariance of a single observation?",
        hint: String.raw`$\lambda_i=\sigma_i^2/(n-1)$ for the sample (unbiased) covariance. Compare the ratio $\lambda_1/(\lambda_1+\lambda_2)$.`,
        answer: [
          String.raw`With $n-1=4$: $\lambda=(36/4,\,4/4)=(9,1)$. With $n=5$: $\lambda=(7.2,\,0.8)$. They differ by the constant factor $4/5$.`,
          "The EVRs are $36/40=0.9$ and $0.1$ in both cases, and the eigenvectors are identical, because a positive rescaling of a matrix does not change eigenvectors and cancels in ratios. Only absolute variances change.",
          "Library defaults differ: NumPy's cov and scikit-learn's explained_variance_ use $n-1$, while NumPy's var and a manual mean of squares use $n$. When you reconcile \"variance in PC1\" with a hand calculation, check the divisor before suspecting a bug.",
          "The $n-1$ comes from estimating the mean from the same data, which uses up one degree of freedom (Bessel's correction): the centered rows sum to zero. This is also why a single observation has no sample covariance ($n-1=0$), and why centered data have rank at most $n-1$.",
          "Trap: centering with the mean of a different set (for example a training mean applied to test data) is correct for out-of-sample projection. Centering test data with its own mean would shift scores and break the model."
        ]
      },
      {
        tag: "Real world · model training",
        title: "Whitening and the speed of gradient descent",
        question: String.raw`Linear regression features have covariance $C=\begin{pmatrix}5&3\\3&5\end{pmatrix}$, which is also the Hessian of the mean squared error loss up to a factor. How many gradient descent steps with the best fixed step size are needed to shrink the error by $10^{6}$? Then whiten with $W=\Lambda^{-1/2}V^T$ and redo the count. What can go wrong with whitening?`,
        hint: String.raw`For a quadratic with eigenvalues $\lambda_{\max},\lambda_{\min}$, the best fixed step is $2/(\lambda_{\max}+\lambda_{\min})$ and the per-step contraction is $(\kappa-1)/(\kappa+1)$.`,
        answer: [
          String.raw`Eigenvalues of $C$: $5\pm3=8$ and $2$ (eigenvectors $(1,1)/\sqrt2$ and $(1,-1)/\sqrt2$). So $\kappa=8/2=4$.`,
          String.raw`The best step is $\eta=2/(8+2)=0.2$, and the error contracts by $(\kappa-1)/(\kappa+1)=3/5=0.6$ per step. We need $0.6^k\le10^{-6}$, so $k\ge\ln(10^{6})/\ln(1/0.6)=13.82/0.511\approx27.05$, i.e. 28 steps.`,
          String.raw`After whitening, $WCW^T=\Lambda^{-1/2}V^T(V\Lambda V^T)V\Lambda^{-1/2}=I$, so $\kappa=1$ and the contraction factor is 0. With $\eta=1$, gradient descent lands on the minimizer in one step.`,
          String.raw`The same mechanism makes a $\kappa=100$ problem painful: the factor $99/101\approx0.980$ needs about 691 steps for the same accuracy. This is the motivation for feature normalization, preconditioning, Adam-style diagonal scaling and second-order methods.`,
          String.raw`Whitening can hurt: dividing by $\sqrt{\lambda_i}$ amplifies noise in low-variance directions (a direction with $\lambda=10^{-6}$ is scaled by 1000), and it costs an eigendecomposition. Practical remedies are to add a floor $\epsilon$, using $1/\sqrt{\lambda_i+\epsilon}$, or to whiten only the leading components.`
        ]
      },
      {
        tag: "Interview · quant research",
        title: "The sample covariance of white noise is not the identity",
        question: String.raw`True returns have covariance $I_p$ with $p=100$ assets, and you observe $n=200$ days. Using the Marchenko-Pastur edges $(1\pm\sqrt{p/n})^2$, what range of sample eigenvalues do you expect, and what is the sample condition number? Why does this wreck mean-variance optimization, and what are the standard fixes?`,
        hint: "Here $p/n=0.5$. Large sample eigenvalues are biased up and small ones down. Portfolio weights involve $C^{-1}$.",
        answer: [
          String.raw`With $p/n=0.5$, $\sqrt{0.5}\approx0.707$, the edges are $(1+0.707)^2\approx2.914$ and $(1-0.707)^2\approx0.0858$. A single simulated draw produced eigenvalues from about 0.086 to 2.71, close to this range (the top edge converges slowly).`,
          String.raw`The ratio of the edges is $2.914/0.0858\approx34$, so the sample covariance has condition number about 34 even though the truth has condition number 1. Every sample eigenvalue except by luck is wrong, and the spread is purely sampling noise.`,
          String.raw`Mean-variance optimization uses $C^{-1}$, whose largest eigenvalue is about $1/0.0858\approx11.7$ times the true one. The optimizer is attracted to the directions where noise made the variance look tiny and puts large long-short weights there: in-sample risk looks low, out-of-sample risk is much higher.`,
          "For $n<p$ the matrix is singular (rank at most $n-1$) and the inverse does not exist at all.",
          "Fixes: linear shrinkage toward a structured target (Ledoit-Wolf), nonlinear eigenvalue shrinkage (rotation-invariant estimators), a factor model with a few factors plus diagonal noise, longer histories or higher-frequency data, and constraints or ridge penalties on the weights. Always evaluate out of sample."
        ]
      }
    ]
  },
  "c:the-moore-penrose-pseudo-inverse": {
    intro: "The Moore-Penrose pseudoinverse generalizes the inverse to rectangular or singular matrices. It solves for the smallest Euclidean-length coefficient vector among all vectors with minimum residual. In SVD coordinates it reciprocates nonzero stretches and leaves zero stretches at zero.",
    formula: String.raw`A^+=V\Sigma^+U^T,\qquad (\Sigma^+)_{ii}=\begin{cases}1/\sigma_i&\sigma_i>0\\0&\sigma_i=0\end{cases},\qquad x_\star=A^+b`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Minimum-norm solution of an underdetermined system",
        problem: String.raw`Solve $Ax=b$ with $A=\begin{pmatrix}1&1&0\\0&1&1\end{pmatrix}$ and $b=(2,2)^T$. There are infinitely many solutions. Find the one the pseudo-inverse returns, describe all solutions, show that this one is shortest, and say which solution gradient descent from zero finds.`,
        steps: [
          String.raw`$A$ has full row rank 2, so $A^+=A^T(AA^T)^{-1}$. Compute $AA^T=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, with inverse $\frac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$.`,
          String.raw`Solve $(AA^T)y=b$: $y=\frac13(2\cdot2-2,\,-2+2\cdot2)=(2/3,\,2/3)$. Then $x_\star=A^Ty=(2/3,\ 4/3,\ 2/3)$. Check: $Ax_\star=(2/3+4/3,\ 4/3+2/3)=(2,2)$.`,
          String.raw`The null space is spanned by $n=(1,-1,1)$, because $An=(0,0)$. Every solution has the form $x_\star+tn$.`,
          String.raw`Since $x_\star$ is in the row space (it equals $A^Ty$), it is orthogonal to the null space: $x_\star\cdot n=2/3-4/3+2/3=0$. So $\|x_\star+tn\|^2=\|x_\star\|^2+3t^2$, which is smallest at $t=0$, with $\|x_\star\|^2=24/9=8/3\approx2.667$. For comparison, the solution $(2,0,2)$ (that is, $t=4/3$) has squared norm $8$.`,
          String.raw`Gradient descent on $\frac12\|Ax-b\|^2$ started at $x=0$ only ever adds multiples of rows of $A$ (the gradient is $A^T(Ax-b)$), so it never leaves the row space and converges to exactly this minimum-norm solution. This is an implicit bias that matters for overparameterized models.`
        ],
        result: String.raw`$x_\star=A^+b=(2/3,4/3,2/3)$, with squared norm $8/3$; all solutions are $x_\star+t(1,-1,1)$, each longer than $x_\star$. The pseudo-inverse picks the solution orthogonal to the null space, and so does gradient descent from zero.`
      },
      {
        tag: "Real world · factor regression",
        title: "Nearly collinear features: OLS, a truncated pseudo-inverse and ridge",
        problem: String.raw`A signal is regressed on two features $x_1=(1,2,3)$ and $x_2=x_1+(0.001,-0.002,0.001)$ with target $y=(2.1,3.9,6.0)$. The features are almost duplicates. Compare the OLS coefficients, the pseudo-inverse with a relative cutoff of $10^{-3}$, and ridge with $\lambda=0.01$, in-sample and on a new point $(4,\,4.01)$.`,
        steps: [
          String.raw`The singular values of $X=[x_1\ x_2]$ are $\sigma_1\approx5.2915$ and $\sigma_2\approx0.00173$, so $\kappa\approx3000$. The direction $x_1-x_2$ is almost null, and the least-squares solution divides noise along it by $\sigma_2$, an amplification of $1/\sigma_2\approx578$.`,
          String.raw`OLS (with the full pseudo-inverse) gives $w\approx(-48.0,\ 50.0)$ and a tiny residual sum of squares $0.0043$. The two huge coefficients cancel on the training points and fit the noise in $y$ along the nearly null direction.`,
          String.raw`The pseudo-inverse with a relative cutoff of $10^{-3}$ treats $\sigma_2<10^{-3}\sigma_1\approx0.0053$ as zero, so it drops that direction. It returns $w\approx(0.996,\ 0.996)$, splitting the weight evenly, with residual sum of squares $0.0187$, larger in-sample but still small.`,
          String.raw`Ridge with $\lambda=0.01$ shrinks every direction by $\sigma_i/(\sigma_i^2+\lambda)$ instead of $1/\sigma_i$ and gives $w\approx(0.981,\ 1.011)$. It is the smooth version of the truncation.`,
          String.raw`On the new point $(4,\,4.01)$ the targets follow $y\approx2x_1\approx8$. OLS predicts $-48.0(4)+50.0(4.01)\approx8.47$, truncated pseudo-inverse $7.98$, ridge $7.98$. A second test point $(4,\,3.998)$, which differs from the first only in the nearly null direction, shows OLS at 7.87 versus 7.97 for truncation: OLS reacts to noise-sized changes.`
        ],
        result: "OLS coefficients $(-48,50)$ fit the training noise and extrapolate worse (8.47 against an expected 8.0), whereas the truncated pseudo-inverse $(0.996,0.996)$ and ridge are stable. When a design matrix has a tiny singular value, choose a cutoff or a penalty (validated out of sample) instead of inverting everything."
      }
    ],
    takeaway: "Tiny nonzero singular values can amplify noise. Numerical pseudoinverses apply a cutoff, treating sufficiently small stretches as zero rather than blindly inverting them.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Pseudo-inverse of a single row, and the four Penrose conditions",
        question: String.raw`For $A=(1\ \ 2)$ find $A^+$ and check the four Penrose conditions. Describe $A^+A$ and $AA^+$ geometrically. What solution does $A^+$ give for $Ax=5$?`,
        hint: String.raw`For a nonzero row, $A^+=A^T/\|A\|^2$.`,
        answer: [
          String.raw`$\|A\|^2=5$, so $A^+=\frac15\begin{pmatrix}1\\2\end{pmatrix}$. Via the SVD: $\sigma=\sqrt5$, $v=(1,2)^T/\sqrt5$, $u=1$, so $A^+=v\sigma^{-1}u^T=(1,2)^T/5$.`,
          String.raw`Conditions: $AA^+=1\cdot(1+4)/5=1$, so $AA^+A=A$. $A^+AA^+=A^+$ (since $AA^+=1$). $AA^+=1$ is symmetric. $A^+A=\frac15\begin{pmatrix}1&2\\2&4\end{pmatrix}$ is symmetric. All four hold.`,
          "Geometry: $AA^+=1$ is the identity on the one-dimensional output space. $A^+A$ is the orthogonal projector onto the row space, the line through $(1,2)$. It has trace 1 (the rank) and squares to itself.",
          String.raw`For $Ax=5$: $x=A^+\cdot5=(1,2)$. Check $1+4=5$. All solutions are $(1,2)+t(-2,1)$, and the added part is orthogonal to $(1,2)$, so it only lengthens the vector.`
        ]
      },
      {
        tag: "Real world · sensor calibration",
        title: "Fit a line to three readings and inspect the projector",
        question: "A sensor reads 1, 2, 2 at times 0, 1, 2. Fit $y=a+bt$ by least squares using the pseudo-inverse. Show that the residual is orthogonal to the columns of the design matrix, and compute $XX^+$ and $X^+X$. Which reading has the largest leverage?",
        hint: String.raw`$X=\begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix}$ has full column rank, so $X^+=(X^TX)^{-1}X^T$.`,
        answer: [
          String.raw`$X^TX=\begin{pmatrix}3&3\\3&5\end{pmatrix}$ (determinant 6) and $X^Ty=(5,6)^T$. Solving gives $a=(25-18)/6=7/6\approx1.167$ and $b=(18-15)/6=0.5$.`,
          String.raw`Residual $r=y-Xw=(1-1.167,\ 2-1.667,\ 2-2.167)=(-1/6,\ 1/3,\ -1/6)$. Orthogonality: $r\cdot(1,1,1)=-1/6+1/3-1/6=0$ and $r\cdot(0,1,2)=1/3-1/3=0$. That is the normal equation $X^Tr=0$.`,
          String.raw`$X^+X=I_2$ because $X$ has full column rank. But $XX^+=\begin{pmatrix}5/6&1/3&-1/6\\1/3&1/3&1/3\\-1/6&1/3&5/6\end{pmatrix}\ne I_3$. It is the "hat matrix", the orthogonal projector onto the column space, with trace $2$ (the rank).`,
          String.raw`The diagonal entries are the leverages: $5/6,\,1/3,\,5/6$. The two end readings have leverage $0.833$, so each pulls the line strongly, and the middle one only $0.333$. A bad reading at either end distorts the fit most.`,
          "Trap: assuming $XX^+=I$ for a tall matrix (the pseudo-inverse is a left inverse, not a right inverse). The identity holds only if the system is exactly solvable, which here would need $y$ to lie in the column space."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "The pseudo-inverse is discontinuous and does not reverse products",
        question: String.raw`Let $A_\varepsilon=\operatorname{diag}(1,\varepsilon)$. Compute $A_\varepsilon^+$ and $\lim_{\varepsilon\to0}A_\varepsilon^+$ versus $(\lim A_\varepsilon)^+$. If measurement noise of size $10^{-4}$ enters the second coordinate of $b$ and $\varepsilon=10^{-8}$, how large is the error in $x$? Also show with $A=(1\ \ 1)$ and $B=(1,0)^T$ that $(AB)^+\neq B^+A^+$.`,
        hint: "Invert only nonzero singular values. For the product, compute each side as a number.",
        answer: [
          String.raw`For $\varepsilon>0$, $A_\varepsilon^+=A_\varepsilon^{-1}=\operatorname{diag}(1,1/\varepsilon)$, which diverges as $\varepsilon\to0$. But $A_0=\operatorname{diag}(1,0)$ has $A_0^+=\operatorname{diag}(1,0)$. So $A\mapsto A^+$ is not continuous when the rank changes: the limit of the pseudo-inverses is not the pseudo-inverse of the limit.`,
          String.raw`With $\varepsilon=10^{-8}$ and a noise of $10^{-4}$ in $b_2$, the solution error in $x_2$ is $10^{-4}/10^{-8}=10^{4}$. Without truncation you divide noise by a tiny number. The numerical remedy is a rank cutoff or Tikhonov regularization, which sets $1/\sigma\to\sigma/(\sigma^2+\lambda)$.`,
          "So the cutoff has to be chosen relative to the noise level: singular values below the noise floor should be treated as zero, not as information.",
          String.raw`Product: $AB=1\cdot1+1\cdot0=1$, so $(AB)^+=1$. $B^+=(1\ \ 0)$ and $A^+=(1/2,\,1/2)^T$, so $B^+A^+=1\cdot\frac12+0\cdot\frac12=\frac12\ne1$. The "shoe-sock" rule $(AB)^{-1}=B^{-1}A^{-1}$ holds for invertible matrices but fails for pseudo-inverses in general (it holds when, for example, $A$ has orthonormal columns or $B$ has orthonormal rows).`
        ]
      }
    ]
  },
  "c:matrix-norms-and-the-condition-number": {
    intro: "The spectral norm is the largest length a matrix produces from a unit input. The Frobenius norm measures aggregate size by squaring and summing entries, then taking a square root. For an invertible square matrix, the 2-norm condition number compares largest and smallest stretches; a high ratio signals a sensitive solve.",
    formula: String.raw`\|A\|_2=\sigma_{\max},\qquad \|A\|_F=\sqrt{\sum_i\sigma_i^2},\qquad \kappa_2(A)=\|A\|_2\|A^{-1}\|_2=\frac{\sigma_{\max}}{\sigma_{\min}}`,
    examples: [
      {
        tag: "Interview · numerical linear algebra",
        title: "A 0.0035% change in the data that changes the answer by 100%",
        problem: String.raw`Solve $Ax=b$ for $A=\begin{pmatrix}1&1\\1&1.0001\end{pmatrix}$, $b=(2,2.0001)$. Then change $b_2$ to $2.0002$. Compute the relative changes in $b$ and $x$, the singular values and condition number of $A$, and compare the observed amplification with the bound.`,
        steps: [
          "For $b=(2,2.0001)$ the solution is $x=(1,1)$: $1+1=2$ and $1+1.0001=2.0001$. For $b'=(2,2.0002)$, subtract the first equation from the second: $0.0001x_2=0.0002$, so $x_2=2$ and then $x_1=0$. So $x'=(0,2)$.",
          String.raw`Relative change in the data: $\|\Delta b\|/\|b\|=10^{-4}/2.8285\approx3.54\times10^{-5}$. Relative change in the solution: $\|\Delta x\|/\|x\|=\|(-1,1)\|/\|(1,1)\|=1$, that is 100%.`,
          String.raw`The amplification is $1/(3.54\times10^{-5})\approx2.8\times10^{4}$.`,
          String.raw`The singular values of $A$ are about $2.00005$ and $0.00005$: their product is $|\det A|=10^{-4}$ and the sum of their squares is $\|A\|_F^2=4.0002$. So $\kappa_2=2.00005/0.00005\approx40002$.`,
          String.raw`The general bound is $\dfrac{\|\Delta x\|}{\|x\|}\le\kappa(A)\dfrac{\|\Delta b\|}{\|b\|}$. Here $40002\times3.54\times10^{-5}\approx1.41\ge1$, so it holds. The perturbation happened to be almost along the worst direction: it is in the direction of the small singular vector $u_2$, which gets amplified by $1/\sigma_2$.`,
          String.raw`Rule of thumb: you lose about $\log_{10}\kappa\approx4.6$ digits. With 16 digits in double precision, a solve keeps about 11, but if your measurements carry only 4 digits, none of the solution digits are reliable.`
        ],
        result: String.raw`A $3.5\times10^{-5}$ relative change in $b$ moved $x$ from $(1,1)$ to $(0,2)$, an amplification of $2.8\times10^4$, consistent with $\kappa_2\approx4.0\times10^4$. Small determinants are a symptom, but the singular-value ratio is the measure of sensitivity.`
      },
      {
        tag: "Real world · regression numerics",
        title: "Why normal equations lose accuracy: squaring the condition number",
        problem: String.raw`A degree-7 polynomial regression on 50 points in $[0,1]$ has design matrix $X$ (Vandermonde) with true coefficients all equal to 1 and no noise. Compare solving the normal equations $X^TX\beta=X^Ty$ with a QR or SVD least-squares solve, in double precision and in single precision.`,
        steps: [
          String.raw`The condition numbers are $\kappa_2(X)\approx1.11\times10^5$ and $\kappa_2(X^TX)\approx1.23\times10^{10}$. Forming $X^TX$ squares the condition number because its singular values are $\sigma_i^2$.`,
          String.raw`Rule of thumb for the relative error: about $\kappa\cdot\epsilon_{\rm mach}$. In double precision ($\epsilon\approx1.1\times10^{-16}$) normal equations give about $1.2\times10^{10}\times1.1\times10^{-16}\approx10^{-6}$, so roughly 6 correct digits. The measured relative error was $1.9\times10^{-7}$.`,
          String.raw`QR and SVD solves work with $X$ itself and give errors about $\kappa(X)\epsilon\approx10^{-11}$. The measured errors were $3.8\times10^{-12}$ (QR) and $5.4\times10^{-12}$ (SVD-based least squares), about five orders of magnitude better.`,
          String.raw`In single precision ($\epsilon\approx6\times10^{-8}$) the normal equations have $\kappa\epsilon\approx10^{10}\times10^{-7}=10^3\gg1$: no digits survive. The measured relative error was 11.3, that is 1130%, so the solution is garbage.`,
          "Practical consequences: use library least-squares routines (QR or SVD), center and scale features, use orthogonal polynomial bases (Chebyshev, Legendre) instead of monomials, and be careful with low-precision training, where Gram-matrix-based methods (such as second-order optimizers) are most fragile."
        ],
        result: String.raw`Normal equations lose about twice as many digits as QR or SVD: relative error $\sim10^{-7}$ versus $\sim10^{-12}$ in double precision, and a useless answer in single precision. Never form $X^TX$ explicitly unless $\kappa(X)$ is modest, and check $\kappa$ before trusting a solve.`
      }
    ],
    takeaway: "A large matrix norm alone does not imply a bad condition number. Scaling all singular values equally leaves their ratio unchanged; a singular square matrix has infinite condition number.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "Spectral, Frobenius and nuclear norms of a small matrix",
        question: String.raw`For $A=\operatorname{diag}(3,4)$ compute $\|A\|_2$, $\|A\|_F$ and the nuclear norm $\|A\|_*=\sum\sigma_i$. Verify $\|A\|_2\le\|A\|_F\le\sqrt r\|A\|_2$. What are these norms for the $n\times n$ identity, and when does $\|A\|_2=\|A\|_F$?`,
        hint: "All three are functions of the singular values: max, root of sum of squares, and sum.",
        answer: [
          String.raw`Singular values are 4 and 3. So $\|A\|_2=4$, $\|A\|_F=\sqrt{16+9}=5$ and $\|A\|_*=7$.`,
          String.raw`Check: $4\le5\le\sqrt2\cdot4\approx5.657$. In general $\sigma_1^2\le\sum\sigma_i^2\le r\sigma_1^2$ with $r$ the rank.`,
          String.raw`For $I_n$: all singular values are 1, so $\|I\|_2=1$, $\|I\|_F=\sqrt n$ (31.6 for $n=1000$) and $\|I\|_*=n$. The Frobenius norm grows with dimension even though the matrix does not stretch anything.`,
          String.raw`$\|A\|_2=\|A\|_F$ exactly when $\sigma_2=\cdots=0$, i.e. rank 1 (or $A=0$), because then there is only one singular value.`,
          String.raw`Use in ML: weight decay penalizes the squared Frobenius norm, spectral norm controls the Lipschitz constant of a layer, and the nuclear norm is the convex surrogate for rank in matrix completion. Trap: computing the spectral norm as the largest absolute entry or largest row sum; those are different norms ($\|A\|_1$, $\|A\|_\infty$ and the max norm).`
        ]
      },
      {
        tag: "Real world · deep network stability",
        title: "Layer gains multiply: exploding and vanishing gradients",
        question: "A 50-layer network has layer Jacobians each with spectral norm 1.1 in the favorable direction (or 0.9). Estimate the product of gains at depth 20 and 50. If three layers have spectral norms 2, 1.5 and 0.8, what upper bound do you get for the whole stack, and is it attained? Why do residual connections help?",
        hint: String.raw`Submultiplicativity: $\|J_L\cdots J_1\|_2\le\prod\|J_i\|_2$. Compute $1.1^{n}$ and $0.9^{n}$.`,
        answer: [
          String.raw`With gain 1.1: $1.1^{20}\approx6.73$ and $1.1^{50}\approx117$. With gain 0.9: $0.9^{20}\approx0.122$ and $0.9^{50}\approx0.0052$. A modest 10% per-layer deviation yields two orders of magnitude of explosion or vanishing at depth 50.`,
          String.raw`For the three layers, $\|J_3J_2J_1\|_2\le2\times1.5\times0.8=2.4$. The bound is attained only if the top right singular vector of each layer maps onto the top right singular vector of the next. In general the stack's norm is smaller, because singular directions are not aligned.`,
          "The bound is conservative, but it is the right tool when you want a guarantee (for example certified robustness). Randomly initialized layers align on average much worse, so the typical gain differs from the worst case.",
          String.raw`Residual blocks compute $x+F(x)$ with Jacobian $I+J_F$. If $\|J_F\|$ is small, the gain stays near 1 and the product of many layers stays $\approx\prod(1+\epsilon_i)$ instead of drifting multiplicatively. Normalization layers and careful initialization (scaling by depth) serve the same purpose.`,
          "In practice: monitor gradient norms per layer, and use gradient clipping to guard against occasional explosions. Clipping addresses the symptom, not the vanishing side."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Determinant is not conditioning, and squaring the condition number",
        question: String.raw`Compare $A=10^{-10}I_2$ with $T=\begin{pmatrix}1&1000\\0&1\end{pmatrix}$. Which one is ill conditioned? Compute determinants and $\kappa_2$ for both. Then prove $\kappa_2(A^TA)=\kappa_2(A)^2$ for an invertible $A$ and say what it means for least squares.`,
        hint: String.raw`$\kappa_2=\sigma_{\max}/\sigma_{\min}$. For $T$, compute the eigenvalues of $T^TT$.`,
        answer: [
          String.raw`For $A=10^{-10}I$: $\det A=10^{-20}$, but all singular values are $10^{-10}$, so $\kappa_2=1$. Solving $Ax=b$ is perfectly well conditioned: a relative perturbation of $b$ is a relative perturbation of $x$. Scaling the matrix changes the determinant but not the conditioning.`,
          String.raw`For $T$: $\det T=1$, yet $T^TT=\begin{pmatrix}1&1000\\1000&1000001\end{pmatrix}$ has trace $1000002$ and determinant 1, so $\sigma_1\approx1000.001$ and $\sigma_2\approx0.001$. Then $\kappa_2\approx10^6$. A unit determinant matrix can be severely ill conditioned.`,
          String.raw`Proof of the squaring identity: if $A=U\Sigma V^T$ then $A^TA=V\Sigma^2V^T$, an SVD (and eigendecomposition) with singular values $\sigma_i^2$. So $\kappa_2(A^TA)=\sigma_{\max}^2/\sigma_{\min}^2=\kappa_2(A)^2$.`,
          String.raw`Meaning: the normal equations square sensitivity. With $\kappa(X)=10^{4}$, $\kappa(X^TX)=10^{8}$ and half the double-precision digits are gone. QR or SVD least squares avoids forming $X^TX$.`,
          String.raw`Trap: using $|\det|$ or the smallest entry as a "near-singularity" check. The right diagnostics are $\sigma_{\min}$ relative to $\sigma_{\max}$, or the reciprocal condition estimate from the factorization (for example LAPACK's rcond).`
        ]
      }
    ]
  },
  "c:low-rank-structure-in-ml-lora-and-matrix-factori": {
    intro: "A low-rank factorization stores a large matrix as two smaller matrices that share a short inner dimension. In low-rank adaptation, or LoRA, the original weights are frozen and only factors of a weight update are trained. In recommendation systems a similar factorization uses a small number of hidden features for users and items.",
    formula: String.raw`\Delta W=BA,\quad B\in\mathbb R^{m\times r},\quad A\in\mathbb R^{r\times n},\quad\operatorname{rank}(\Delta W)\le r,\qquad N_{\rm trainable}=r(m+n)`,
    visual: {kind:"flow",steps:["Feed input into the frozen base and the adapter","Compress adapter input to r coordinates, then expand to m","Add the two outputs"],caption:"The adapter can be applied as two smaller products without materializing the dense update."},
    examples: [
      {
        tag: "Interview · AI research",
        title: "Count the trainable parameters and optimizer memory of LoRA on a 7B-class model",
        problem: String.raw`A 7-billion-parameter transformer has 32 layers and hidden size $d=4096$. You apply LoRA of rank $r=16$ to the query and value projections (each $4096\times4096$) in every layer. How many trainable parameters is that, what fraction of the model, how does it compare to a dense update of those matrices, and how much Adam state does it need?`,
        steps: [
          String.raw`One adapted matrix has $B\in\mathbb R^{4096\times16}$ and $A\in\mathbb R^{16\times4096}$, so $r(m+n)=16\times8192=131{,}072$ trainable numbers.`,
          String.raw`There are $2\times32=64$ adapted matrices, so $64\times131{,}072=8{,}388{,}608\approx8.39$ million parameters, about $0.12\%$ of $7\times10^9$.`,
          String.raw`A full update of just those 64 matrices would be $64\times4096^2=1{,}073{,}741{,}824\approx1.07$ billion parameters. The ratio is $r(m+n)/(mn)=2r/d=32/4096=0.78\%$, i.e. $128\times$ fewer.`,
          String.raw`Adam keeps two fp32 moments per trainable parameter, 8 bytes per parameter. LoRA needs $8.39\text{M}\times8\approx67$ MB. Full fine-tuning of all 7B parameters needs $7\times10^9\times8=56$ GB for the optimizer state alone (before weights, gradients and activations).`,
          String.raw`Initialization matters: $A$ is random and $B=0$, so $\Delta W=BA=0$ at the start and the model begins exactly at the pretrained function. The update is usually scaled by $\alpha/r$, which makes the effective learning rate less sensitive to $r$.`
        ],
        result: "LoRA trains about 8.39 million parameters (0.12% of the model, 128 times fewer than a dense update of the same matrices) and needs about 67 MB of Adam state against 56 GB for full fine-tuning. The price is a restriction to updates of rank at most 16 per matrix, which works when the needed change is low rank."
      },
      {
        tag: "Real world · recommender systems",
        title: "Matrix factorization at scale and one SGD update by hand",
        problem: String.raw`A streaming service has 1,000,000 users and 100,000 titles and wants to predict ratings with $\hat r_{ij}=u_i\cdot v_j$ using $k=64$ latent factors. How many parameters is that versus a dense table? Then do one SGD update for a user with $u=(1.0,0.5)$, item $v=(0.8,-0.2)$, observed rating 4, step 0.01 and L2 penalty 0.1.`,
        steps: [
          String.raw`Parameters: $(10^6+10^5)\times64=70.4$ million. A dense user-by-title table has $10^{11}$ entries, so the factorization is about $1420\times$ smaller and, crucially, it generalizes to unseen pairs, because every prediction is a dot product.`,
          String.raw`Prediction for the example: $u\cdot v=1.0(0.8)+0.5(-0.2)=0.7$. The error is $e=r-\hat r=4-0.7=3.3$.`,
          String.raw`The loss per rating is $\tfrac12e^2+\tfrac\lambda2(\|u\|^2+\|v\|^2)$. Its gradient gives the updates $u\leftarrow u+\eta(ev-\lambda u)$ and $v\leftarrow v+\eta(eu-\lambda v)$, both computed from the old values.`,
          String.raw`$u'=(1.0,0.5)+0.01\,(3.3(0.8,-0.2)-0.1(1.0,0.5))=(1.0254,\ 0.4929)$ and $v'=(0.8,-0.2)+0.01\,(3.3(1.0,0.5)-0.1(0.8,-0.2))=(0.8322,\ -0.1833)$.`,
          String.raw`New prediction: $1.0254(0.8322)+0.4929(-0.1833)\approx0.763$, so the error fell from 3.30 to 3.24. The prediction moved toward the target, slowly, because the step is small.`,
          String.raw`Cost: one epoch touches only observed ratings, $O(|\Omega|k)$. This is why factorization with SGD or alternating least squares scales, whereas computing a dense SVD of a mostly missing matrix does not even make sense: missing entries are unknown, not zero.`
        ],
        result: String.raw`The model has 70.4 million parameters (about $1420\times$ fewer than a dense table), and one SGD step moves the prediction from 0.70 to 0.763 for a rating of 4. Low rank turns a sparse, huge matrix into two small embedding tables that can predict unseen pairs.`
      }
    ],
    takeaway: "Only the update has the rank bound; the frozen base plus update can remain full rank. A smaller parameter count does not guarantee the same task quality.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "Rank, parameter count and merging for an MLP projection",
        question: String.raw`An MLP layer has weight $W\in\mathbb R^{4096\times11008}$. You add a LoRA update $BA$ with $r=8$. Count the trainable parameters and the saving ratio, state the maximum rank of $\Delta W$, and explain how to remove the inference overhead.`,
        hint: "Columns of $BA$ are combinations of the $r$ columns of $B$. For merging, think of $W'=W+BA$.",
        answer: [
          String.raw`$B$ is $4096\times8$ and $A$ is $8\times11008$, so the parameters number $8\times(4096+11008)=8\times15104=120{,}832$. The dense update has $4096\times11008=45{,}088{,}768$ entries, a ratio of about $373$ to 1.`,
          String.raw`Every column of $BA$ is a linear combination of the 8 columns of $B$, so $\operatorname{rank}(BA)\le8$. The rank of the updated weight $W+BA$ can still be full, since $W$ itself is full rank. LoRA restricts the update, not the weight.`,
          String.raw`Merging: compute $W'=W+\frac\alpha rBA$ once after training and serve $W'$ as an ordinary dense layer. Inference then has exactly the original cost and latency. Keeping $B,A$ separate costs extra $2r(m+n)$ FLOPs per token for the adapter path.`,
          "Trade-off: merging loses the ability to swap or scale adapters on the fly (and merging into a quantized base needs care because of rounding). Multi-tenant serving usually keeps adapters separate."
        ]
      },
      {
        tag: "Real world · LLM serving",
        title: "Serve 1000 fine-tuned variants of one base model",
        question: String.raw`A company wants 1000 customer-specific fine-tunes of a 7B model (fp16 weights, 14 GB). Each uses the LoRA setup of 8,388,608 parameters stored in fp16. Compare the storage of 1000 full copies with one base plus 1000 adapters. What is the extra compute per token of an unmerged adapter on a $4096\times4096$ matrix at $r=16$? What new problem appears when batching requests?`,
        hint: "Two bytes per parameter in fp16. The adapter path costs two small matrix-vector products per token.",
        answer: [
          String.raw`One adapter is $8{,}388{,}608\times2$ bytes $\approx16.8$ MB. A thousand of them take $\approx16.8$ GB. Full copies need $1000\times14\ \text{GB}=14$ TB. Base plus adapters needs $14+16.8\approx31$ GB, so about 450 times less.`,
          String.raw`Per token and per adapted matrix, the base path costs about $2\cdot4096^2\approx33.5$ MFLOPs. The adapter path computes $A x$ (cost $2rn$) and then $B(Ax)$ (cost $2rm$), total $2r(m+n)=2\times16\times8192=262{,}144$ FLOPs, about $0.78\%$ of the base cost.`,
          "FLOP count understates the cost: the extra small matrix products have low arithmetic intensity, and launching extra kernels can add latency, so the measured overhead is often larger than 0.78% unless the kernels are fused.",
          "Batching problem: requests in a batch may need different adapters. The shared base product runs as one large matmul, but the adapter products differ per request, so serving systems use grouped or batched gather-matmul kernels and keep hot adapters in GPU memory, with others in CPU memory."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Why B starts at zero: gradients at initialization and factorization ambiguity",
        question: String.raw`In LoRA, $\Delta W=BA$ with loss gradient $G=\partial L/\partial W$ (an $m\times n$ matrix). Derive $\partial L/\partial A$ and $\partial L/\partial B$. What happens in the first step if $B=0$ and $A$ is random? What if both are zero? Show that the factorization is not unique and count the true degrees of freedom of a rank-$r$ matrix.`,
        hint: String.raw`Chain rule for $\Delta W=BA$: $\partial L/\partial B=GA^T$ and $\partial L/\partial A=B^TG$. For uniqueness, insert an invertible $M$.`,
        answer: [
          String.raw`From $\Delta W=BA$, $\partial L/\partial B=GA^T$ ($m\times r$) and $\partial L/\partial A=B^TG$ ($r\times n$). (Check shapes: $m\times n$ times $n\times r$, and $r\times m$ times $m\times n$.)`,
          String.raw`With $B=0$ the gradient for $A$ is $B^TG=0$ exactly, while the gradient for $B$ is $GA^T\ne0$. A numerical check with a random $5\times4$ matrix $G$ gave a maximum absolute entry of 0 for the $A$ gradient and 2.29 for the $B$ gradient. So the first step updates only $B$; $A$ starts learning once $B$ becomes nonzero.`,
          String.raw`If both are zero, both gradients vanish and training never starts, which is a saddle point of the factored objective. If both are large and random, $\Delta W\ne0$ at the start and the pretrained model is perturbed. The standard choice (random $A$, zero $B$) starts at the pretrained function with a nonzero gradient.`,
          String.raw`Non-uniqueness: for any invertible $M\in\mathbb R^{r\times r}$, $(BM)(M^{-1}A)=BA$. So the factorization has $r^2$ redundant degrees of freedom, and the set of rank-$r$ matrices has dimension $r(m+n-r)$. For $m=n=4096$ and $r=16$ that is $130{,}816$ versus $131{,}072$ parameters.`,
          String.raw`Consequence: optimizers that are not invariant to $M$ (Adam, weight decay on $A$ and $B$ separately) treat equivalent factorizations differently, which is why LoRA behavior depends on initialization scale and on the $\alpha/r$ scaling, and why variants rescale the learning rates of $A$ and $B$ differently.`
        ]
      }
    ]
  }
});
