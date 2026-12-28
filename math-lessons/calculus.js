Object.assign(window.MATH_LESSONS, {
  "c:limits-and-continuity": {
    intro: "A function assigns an output to each allowed input. A limit asks what the outputs approach as the input gets close to a point, even if the point itself is missing. Continuity means the left and right limits exist, agree, and match the function's value.",
    formula: String.raw`\lim_{x\to a^-} f(x)=\lim_{x\to a^+} f(x)=f(a)\quad\text{for continuity at }a.`,
    visual: {kind:"plot",x:"input x",y:"output",series:[{label:"ReLU",points:[[-2,0],[-1,0],[0,0],[1,1],[2,2]]}],caption:"Both branches meet at zero even though the slope changes abruptly."},
    examples: [
      {
        tag: "Interview · quant research",
        title: "Evaluate a 0/0 limit exactly, then see why the naive floating-point formula fails",
        problem: String.raw`An interviewer asks for $\lim_{x\to0}\dfrac{\sqrt{x+9}-3}{x}$. After you give it, they ask: "If I code this literally in double precision and evaluate at $x=10^{-15}$, what do I get, and how would you fix it?"`,
        steps: [
          "Substituting $x=0$ gives $0/0$, which is indeterminate, so the limit needs work. The numerator and denominator both go to zero, so we look for a common factor of $x$.",
          String.raw`Multiply the top and bottom by the conjugate $\sqrt{x+9}+3$. The numerator becomes $(x+9)-9=x$, so for $x\ne0$ $$\frac{\sqrt{x+9}-3}{x}=\frac{x}{x(\sqrt{x+9}+3)}=\frac1{\sqrt{x+9}+3}.$$ The cancellation of $x$ is valid because a limit as $x\to0$ never uses the value at $x=0$.`,
          String.raw`The right side is continuous at 0, so the limit is $1/(3+3)=1/6\approx0.16667$.`,
          String.raw`Sanity check: this limit is the derivative of $f(x)=\sqrt{x+9}$ at 0, namely $f'(0)=\frac1{2\sqrt9}=\frac16$. Numerical values agree: $x=0.1$ gives $0.16621$, $x=0.01$ gives $0.166620$ and $x=0.001$ gives $0.1666620$.`,
          String.raw`Floating point: $\sqrt{x+9}$ is computed as a number near 3 with an absolute error of about $4\times10^{-16}$ (half a unit in the last place). Dividing by a tiny $x$ amplifies that error by $1/x$. At $x=10^{-12}$ the literal formula gives $0.16653$, with an error of $1.3\times10^{-4}$, and at $x=10^{-15}$ it returns $0.444$, completely wrong.`,
          String.raw`The fix is the algebra above: the rationalized form $1/(\sqrt{x+9}+3)$ has no subtraction of nearly equal numbers and returns $0.16667$ for every $x$. This is catastrophic cancellation, and it is the reason finite-difference derivatives need a well-chosen step.`
        ],
        result: String.raw`The limit is $1/6$. Evaluating the original formula in double precision at $x=10^{-15}$ yields about $0.444$, because the subtraction $\sqrt{x+9}-3$ cancels almost all significant digits. The algebraically equivalent rationalized form is stable.`
      },
      {
        tag: "Real world · options hedging",
        title: "A digital option is a limit of call spreads, and its hedge blows up",
        problem: String.raw`A digital option pays 1 if the stock ends above the strike $K=100$ and 0 otherwise. A desk replicates it with a call spread: long $1/w$ calls struck at $K-w/2$ and short $1/w$ calls at $K+w/2$. Describe the payoff, what happens as $w\to0$, and how big the hedge position is for $w=2$ and $w=0.2$.`,
        steps: [
          String.raw`The payoff of the spread at expiry is a ramp: $0$ for $S\le K-w/2$, then $(S-K+w/2)/w$ for $S$ in the middle band, then $1$ for $S\ge K+w/2$. It is continuous for every $w>0$ (the two kinks meet the flat parts without a jump).`,
          String.raw`At $S=K$ exactly, every ramp pays $0.5$, regardless of $w$. For $S<K$ the payoff is eventually 0 as $w\to0$, and for $S>K$ eventually 1.`,
          String.raw`So the pointwise limit as $w\to0$ is a function that is 0 to the left of $K$, 1 to the right, and (for the ramps) 0.5 at $K$. It has a jump discontinuity at $K$ even though each ramp is continuous: a limit of continuous functions need not be continuous.`,
          "The slope of the ramp is $1/w$. For $w=2$ it is $0.5$ per unit of price, and for $w=0.2$ it is $5$ per unit of price. That slope is the delta-like sensitivity near the strike: a 0.1 move in the stock near the strike changes the payoff by $0.05$ (for $w=2$) or $0.5$ (for $w=0.2$), and, in the limit, by a full unit.",
          "The position size is $1/w$ calls on each strike: 0.5 contracts per digital at $w=2$ but 5 at $w=0.2$. Hedging error, transaction costs and gap risk all scale like $1/w$, so desks price the digital off the spread, with the strikes shifted in the conservative direction, rather than trusting the idealized limit."
        ],
        result: String.raw`The call spread has a continuous ramp payoff with slope $1/w$. As $w\to0$ it converges pointwise to the discontinuous digital payoff, and the replicating position grows like $1/w$ (0.5 per digital at $w=2$, 5 at $w=0.2$). A discontinuity cannot be hedged smoothly, which is why near-strike digital risk is managed with a finite width.`
      }
    ],
    takeaway: String.raw`Continuity does not require a smooth slope. ReLU, the function $\max(0,x)$, is continuous at zero even though its left slope is 0 and its right slope is 1.`,
    practice: [
      {
        tag: "Interview · data science",
        title: "Choose parameters so a piecewise function is continuous, then check differentiability",
        question: String.raw`Let $f(x)=x^2$ for $x\le1$, $f(x)=ax+b$ for $1<x<3$, and $f(x)=2x+3$ for $x\ge3$. Find $a,b$ so that $f$ is continuous everywhere. Is $f$ then differentiable at $x=1$ and $x=3$? Why does this matter for activation functions?`,
        hint: "Match the one-sided limits at each junction, then compare the one-sided slopes.",
        answer: [
          "At $x=1$: the left limit is $1^2=1$ and the right limit is $a+b$. At $x=3$: the left limit is $3a+b$ and the right value is $2(3)+3=9$. So $a+b=1$ and $3a+b=9$.",
          "Subtract: $2a=8$, so $a=4$ and $b=-3$. Check: at $x=1$, $4(1)-3=1$, and at $x=3$, $4(3)-3=9$, both matching.",
          "Slopes: at $x=1$ the left derivative is $2x=2$ and the right derivative is $a=4$. They differ, so $f$ is continuous but not differentiable there (a kink). At $x=3$ the left slope is 4 and the right slope is 2, another kink.",
          "Continuity is necessary for differentiability but not sufficient. Piecewise linear activations (ReLU, leaky ReLU, hard tanh) are continuous with kinks, and training works because kinks have measure zero and frameworks assign a subgradient (PyTorch uses 0 for ReLU at exactly 0).",
          "Trap: matching only the function values and then assuming a smooth transition. If you also want a differentiable ($C^1$) join, you need an extra parameter per junction to match slopes, as in cubic splines."
        ]
      },
      {
        tag: "Real world · numerical computing",
        title: "log1p: the limit that protects tiny returns",
        question: String.raw`The limit $\lim_{x\to0}\ln(1+x)/x=1$ underlies the approximation $\ln(1+x)\approx x$. In float64, compute $\ln(1+x)$ naively for $x=10^{-10}$ and $x=10^{-16}$ and compare with log1p. Explain the error and when it matters.`,
        hint: String.raw`Think about what $1+x$ is stored as when $x$ is below the spacing of floating-point numbers near 1 (about $2.2\times10^{-16}$).`,
        answer: [
          String.raw`The exact value is $\ln(1+10^{-10})=10^{-10}-\tfrac12\cdot10^{-20}+\ldots\approx9.9999999995\times10^{-11}$. The naive evaluation gives $1.00000008269\times10^{-10}$, with relative error $8.3\times10^{-8}$, about 8 correct digits lost. log1p returns $9.9999999995\times10^{-11}$.`,
          String.raw`Reason: the sum $1+10^{-10}$ is rounded to the nearest representable number near 1, whose spacing is $2.2\times10^{-16}$, so the stored value carries an absolute error of up to $1.1\times10^{-16}$, a relative error of $10^{-6}$ in the part we care about ($10^{-10}$). The log then faithfully reports that damaged input.`,
          "For $x=10^{-16}$, $1+x$ rounds to exactly 1, so the naive result is $0$, while log1p returns $10^{-16}$. The information was destroyed before the logarithm was called.",
          String.raw`log1p evaluates the function without forming $1+x$ (for example by using the series $x-x^2/2+\ldots$ for small $x$), and expm1 does the same for $e^x-1$. They matter for log returns of tiny price moves, for softplus and log-likelihoods of rare events (probabilities like $10^{-12}$), and for the stable form of binary cross-entropy.`,
          "Lesson: the limit being 1 tells you the value to expect; correct code must also avoid the cancellation hidden in the expression."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Squeeze, oscillation and a function continuous at exactly one point",
        question: String.raw`(a) Does $\lim_{x\to0}\sin(1/x)$ exist? (b) Find $\lim_{x\to0}x\sin(1/x)$. (c) Let $f(x)=x^2$ for rational $x$ and $f(x)=0$ for irrational $x$. At which points is $f$ continuous? Prove your claim at the interesting point.`,
        hint: String.raw`For (a), exhibit two sequences going to 0 with different limits of the function values. For (b), bound $|x\sin(1/x)|$. For (c), use $\epsilon$-$\delta$ at $0$ and density of rationals and irrationals elsewhere.`,
        answer: [
          String.raw`(a) No. Take $x_n=1/(2\pi n)\to0$, where $\sin(1/x_n)=\sin(2\pi n)=0$, and $y_n=1/(2\pi n+\pi/2)\to0$, where $\sin(1/y_n)=1$. Two sequences to the same point with different limits means the limit does not exist: the function oscillates infinitely often in every neighborhood of 0.`,
          String.raw`(b) Since $|\sin(1/x)|\le1$, we have $-|x|\le x\sin(1/x)\le|x|$. Both bounds go to 0, so by the squeeze theorem the limit is 0. Multiplying a bounded oscillation by a vanishing factor tames it.`,
          String.raw`(c) At $x=0$: given $\epsilon>0$ take $\delta=\sqrt\epsilon$. If $|x|<\delta$ then $|f(x)-f(0)|\le x^2<\epsilon$ (whether $x$ is rational or not). So $f$ is continuous at 0.`,
          String.raw`At any $a\ne0$: every neighborhood contains rationals, where $f$ is near $a^2>0$, and irrationals, where $f=0$. Along rationals $f\to a^2\ne0=\lim$ along irrationals, so no limit exists and $f$ is discontinuous. Therefore $f$ is continuous at exactly one point, $x=0$.`,
          "Why interviewers like it: \"continuous\" is a pointwise statement that can hold at a single point, and \"the limit exists\" requires all approach paths to agree. In multiple dimensions the same issue appears: a function can have limits along every line through a point and still have no limit there."
        ]
      }
    ]
  },
  "c:the-derivative-as-rate-of-change-and-slope": {
    intro: "Divide the change in output by the change in input to get an average rate. Geometrically that is the slope of a secant, a line through two points on a curve. The derivative is the limit of these slopes and gives the instantaneous rate, or tangent slope.",
    formula: String.raw`f'(a)=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}.`,
    visual: {kind:"plot",x:"x",y:"y",series:[{label:"x squared",points:[[0,0],[0.5,0.25],[1,1],[1.5,2.25],[2,4]]},{label:"Tangent at x = 1",points:[[0,-1],[1,1],[2,3]]},{label:"Secant from 1 to 2",points:[[1,1],[2,4]]}],caption:"The secant has slope 3; the tangent has slope 2."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Differentiate from the definition, and say what the derivative of ReLU at 0 means",
        problem: String.raw`Using only the limit definition, compute the derivative of $f(x)=\sqrt x$ at $x=4$ and use it to estimate $\sqrt{4.4}$. Then the follow-up: "ReLU has no derivative at $0$. What does PyTorch return there, and does it matter?"`,
        steps: [
          String.raw`Write the difference quotient: $\dfrac{\sqrt{4+h}-2}{h}$. It is $0/0$ at $h=0$, so rationalize: multiply top and bottom by $\sqrt{4+h}+2$ to get $\dfrac{(4+h)-4}{h(\sqrt{4+h}+2)}=\dfrac1{\sqrt{4+h}+2}$.`,
          String.raw`Let $h\to0$: the limit is $1/(2+2)=1/4$. So $f'(4)=1/4$, matching the power rule $\frac1{2\sqrt4}$. Numerical check with $h=0.01$: $(\sqrt{4.01}-2)/0.01=0.24984$.`,
          String.raw`Tangent-line estimate: $\sqrt{4.4}\approx f(4)+f'(4)(0.4)=2+0.25\times0.4=2.1$. The true value is $2.0976$, an error of $0.0024$. The error is second order in $h$ and has the sign of $f''<0$: a concave function lies below its tangent.`,
          String.raw`For ReLU, $f(x)=\max(x,0)$: the right difference quotient at 0 is $\dfrac{h-0}{h}=1$ and the left one is $\dfrac{0-0}{h}=0$. The one-sided limits differ, so the derivative does not exist at 0.`,
          String.raw`Frameworks must pick a value; PyTorch's convention is $\mathrm{ReLU}'(0)=0$ (any value in $[0,1]$ is a valid subgradient). It rarely matters because exact zeros are measure-zero events for continuous inputs, but it can matter when many pre-activations are exactly 0 (zero-initialized biases with zero inputs, padding, or low-precision arithmetic), where the convention decides whether the unit receives gradient.`
        ],
        result: String.raw`$f'(4)=1/4$, giving the estimate $\sqrt{4.4}\approx2.1$ (true 2.0976). ReLU has left slope 0 and right slope 1 at the origin, so it is not differentiable there, and PyTorch returns 0 by convention; the choice only matters when many inputs are exactly zero.`
      },
      {
        tag: "Real world · fixed income",
        title: "Bond price sensitivity: DV01 and modified duration from a derivative",
        problem: String.raw`A 5-year zero-coupon bond pays 100 at maturity and is priced as $P(y)=100(1+y)^{-5}$ with an annual yield $y$. At $y=4\%$ find the price, the derivative $dP/dy$, the price change for a 1 basis point move (DV01), the modified duration, and how good the linear estimate is for a 100 basis point jump.`,
        steps: [
          "Price: $P(0.04)=100/1.04^5=82.193$. A zero-coupon bond is the cleanest case because there is a single cash flow, so all the rate sensitivity comes from one discount factor.",
          "Derivative by the chain rule: $P'(y)=-500(1+y)^{-6}$, so $P'(0.04)=-500/1.04^6=-395.16$ price units per unit of yield (that is, per 100%).",
          String.raw`DV01 is the change for 1 bp $=0.0001$: $-395.16\times0.0001=-0.03952$. Direct repricing at $y=4.01\%$ gives $P(0.0401)-P(0.04)=-0.039504$, agreeing to four digits.`,
          String.raw`Modified duration is $-P'/P=395.16/82.193=4.808$ (which also equals $5/1.04$). It says the price falls about $4.81\%$ for a $1\%$ rise in yield.`,
          String.raw`For a 100 bp jump the linear estimate is $-395.16\times0.01=-3.952$. The exact change is $P(0.05)-P(0.04)=78.353-82.193=-3.840$. The tangent over-predicts the loss by $0.11$, because the price curve is convex in the yield (the second derivative is positive) and lies above its tangent.`
        ],
        result: "Price 82.19, DV01 about $-0.0395$ per basis point, modified duration 4.81. The first derivative predicts a 100 bp loss of 3.95 against an actual loss of 3.84; the 0.11 gap is the convexity effect, which is why risk reports show both duration and convexity."
      }
    ],
    takeaway: "The derivative describes change per unit of input, not the output itself or the total change across a large interval.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Average versus instantaneous rate and the mean value theorem",
        question: "A strategy's cumulative profit is $V(t)=t^3$ (in arbitrary units, $t$ in days). What is the average rate of change of profit between day 1 and day 3? At what time is the instantaneous rate equal to that average? How does this relate to a claim such as \"the average speed was 13, so at some moment you were going exactly 13\"?",
        hint: "Average rate is $(V(3)-V(1))/2$. Then solve $V'(c)=$ that value for $c$ in the open interval $(1,3)$.",
        answer: [
          "Average rate: $(27-1)/(3-1)=13$ per day.",
          String.raw`Instantaneous rate: $V'(t)=3t^2$. Set $3c^2=13$, so $c=\sqrt{13/3}\approx2.082$, which indeed lies in $(1,3)$. At that moment the instantaneous rate equals the average.`,
          "This is the mean value theorem: if $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, there is $c$ with $f'(c)=(f(b)-f(a))/(b-a)$. For the speed claim, the position is continuous and differentiable, so at some moment the speed is exactly the average.",
          String.raw`Note that $c\ne$ the midpoint 2 here (where the rate is $12$). The point where the instantaneous rate matches the average is generally not the midpoint, because the rate is changing nonlinearly.`,
          String.raw`The hypotheses matter: if $V$ has a jump (a gap in the price series) or a kink without a defined slope, the theorem can fail. For example, $f(x)=|x|$ on $[-1,2]$ has average slope $1/3$, yet $f'(x)\in\{-1,+1\}$ wherever it exists, never $1/3$. Differentiability on the open interval is part of the statement.`
        ]
      },
      {
        tag: "Real world · scaling laws",
        title: "What a power-law loss curve says about the cost of improvement",
        question: String.raw`Suppose test loss follows $L(N)=(N_c/N)^{\alpha}$ in the number of parameters $N$, with an illustrative exponent $\alpha=0.076$. Show that the relative sensitivity $d\ln L/d\ln N$ is $-\alpha$. By what factor does loss fall when $N$ doubles, and how much larger must the model be to halve the loss?`,
        hint: String.raw`Take logs first: $\ln L=\alpha\ln N_c-\alpha\ln N$, then differentiate. For doubling use $L(2N)/L(N)=2^{-\alpha}$.`,
        answer: [
          String.raw`$\ln L=\alpha\ln N_c-\alpha\ln N$, so $d\ln L/d\ln N=-\alpha=-0.076$. Equivalently $dL/dN=-\alpha L/N$: the marginal gain per parameter shrinks as $N$ grows.`,
          String.raw`Doubling $N$ multiplies $L$ by $2^{-0.076}\approx0.9487$, a $5.1\%$ reduction. Ten times the parameters gives $10^{-0.076}\approx0.839$, a $16.1\%$ reduction.`,
          String.raw`To halve the loss: $N'^{-\alpha}/N^{-\alpha}=1/2$ means $N'/N=2^{1/\alpha}=2^{13.16}\approx9{,}140$. So halving the loss needs about 9,000 times more parameters.`,
          String.raw`The derivative viewpoint is the elasticity: a straight line on a log-log plot has constant slope $-\alpha$, and extrapolating it is how labs budget compute. The risks are the assumptions: the exponent is empirical and holds only over a regime of scales, there is usually an irreducible loss term (so $L=L_\infty+(N_c/N)^\alpha$ is more realistic), and the data and compute must grow along with $N$.`,
          "The exponent here is illustrative; published fits differ by model family, data set and what is held fixed."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Differentiable at a point, yet the derivative is not continuous there",
        question: String.raw`Let $f(x)=x^2\sin(1/x)$ for $x\ne0$ and $f(0)=0$. Show that $f$ is differentiable at 0 with $f'(0)=0$, compute $f'(x)$ for $x\ne0$, and show that $f'$ is not continuous at 0. What does this say about the relationship between differentiability and smoothness?`,
        hint: String.raw`At 0 use the definition. Away from 0 use the product and chain rules, then look at $\lim_{x\to0}\cos(1/x)$.`,
        answer: [
          String.raw`At 0 the difference quotient is $\dfrac{h^2\sin(1/h)-0}{h}=h\sin(1/h)$. Since $|h\sin(1/h)|\le|h|\to0$, the limit exists and equals 0: $f'(0)=0$.`,
          String.raw`For $x\ne0$, the product rule and chain rule give $f'(x)=2x\sin(1/x)+x^2\cos(1/x)\cdot(-1/x^2)=2x\sin(1/x)-\cos(1/x)$.`,
          String.raw`As $x\to0$ the first term goes to 0 (squeeze), but $\cos(1/x)$ oscillates between $-1$ and $1$ without a limit. So $\lim_{x\to0}f'(x)$ does not exist, while $f'(0)=0$. The derivative exists at every point but is discontinuous at 0: $f$ is differentiable, but not $C^1$.`,
          "Lessons: (1) differentiable implies continuous but not the reverse (for example $|x|$ at 0), and (2) differentiable everywhere does not imply the derivative is continuous. Many optimization theorems (convergence rates of gradient descent, descent lemma) assume a Lipschitz gradient, which is stronger than differentiability. Here $f'$ stays bounded near 0 but keeps oscillating between about $-1$ and $1$."
        ]
      }
    ]
  },
  "c:rules-power-product-quotient": {
    intro: "Derivative rules let you reuse known slopes rather than take a fresh limit. Use the power rule on a power of the input, the product rule to count the change from each factor, and the quotient rule when a changing denominator rescales a changing numerator.",
    formula: String.raw`(x^n)'=nx^{n-1}\ (n\ge1\text{ integer}),\qquad (uv)'=u'v+uv',\qquad (u/v)'=\frac{u'v-uv'}{v^2}\quad(v\ne0).`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Find the extreme values of a rational saturating function with the quotient rule",
        problem: String.raw`A response curve is $f(x)=\dfrac{x}{1+x^2}$ for real $x$. Differentiate it, find its maximum and minimum values, and describe its behavior for large $|x|$. The interviewer then asks you to confirm the result with a second method.`,
        steps: [
          String.raw`Apply the quotient rule with $u=x$ and $v=1+x^2$: $u'=1$, $v'=2x$. Then $$f'(x)=\frac{u'v-uv'}{v^2}=\frac{(1)(1+x^2)-x(2x)}{(1+x^2)^2}=\frac{1-x^2}{(1+x^2)^2}.$$ The denominator is always positive, so the sign of $f'$ is the sign of $1-x^2$.`,
          String.raw`Critical points: $1-x^2=0$ gives $x=\pm1$. For $|x|<1$, $f'>0$ (increasing); for $|x|>1$, $f'<0$ (decreasing). So $x=1$ is a maximum with $f(1)=1/2$, and $x=-1$ is a minimum with $f(-1)=-1/2$.`,
          String.raw`End behavior: $|f(x)|\le\dfrac{|x|}{x^2}=\dfrac1{|x|}\to0$, so $f\to0$ as $x\to\pm\infty$. Since the function is continuous and vanishes at infinity, the values $\pm\frac12$ are global extremes, not just local ones.`,
          String.raw`Second method: write $f=x\cdot(1+x^2)^{-1}$ and use the product rule with the chain rule. $f'=(1)(1+x^2)^{-1}+x\cdot(-1)(1+x^2)^{-2}(2x)=\dfrac{(1+x^2)-2x^2}{(1+x^2)^2}$, the same result.`,
          String.raw`Sanity checks: $f$ is odd, so $f'$ must be even, and $\frac{1-x^2}{(1+x^2)^2}$ is even. Also $f'(0)=1$ matches the small-$x$ behavior $f(x)\approx x$. A direct evaluation at $x=1.01$ gives $f'(1.01)=-0.0201/4.0808\approx-0.0049$, a small negative slope just past the peak.`
        ],
        result: String.raw`$f'(x)=\dfrac{1-x^2}{(1+x^2)^2}$. The function peaks at $x=1$ with value $1/2$, bottoms out at $x=-1$ with value $-1/2$, and decays like $1/x$. Computing the derivative by two routes and checking symmetry and small-$x$ behavior is a strong way to catch algebra slips.`
      },
      {
        tag: "Real world · pricing",
        title: "Revenue-maximizing price from the product rule, and the elasticity rule",
        problem: "An online store estimates demand $D(p)=1000-20p$ units per week at a price of $p$ USD. Find the revenue-maximizing price, check that elasticity equals $-1$ there, then redo the problem with a marginal cost of 10 USD per unit and with a supply cap of 400 units.",
        steps: [
          String.raw`Revenue is $R(p)=p\,D(p)$. The product rule gives $R'(p)=D+pD'=(1000-20p)+p(-20)=1000-40p$.`,
          String.raw`Set $R'=0$: $p^*=25$ USD. Then $D=1000-500=500$ units and $R=25\times500=12{,}500$ USD. The second derivative is $-40<0$, confirming a maximum.`,
          String.raw`Rewrite the first-order condition as $D+pD'=0$, that is $\dfrac{pD'}{D}=-1$. The left side is the price elasticity of demand. At $p=25$ it is $\dfrac{25\times(-20)}{500}=-1$, as required. Revenue is maximized exactly where elasticity is $-1$: raising the price loses as much from volume as it gains from margin.`,
          String.raw`With marginal cost $c=10$, maximize profit $\pi=(p-c)D$. Then $\pi'=D+(p-c)D'=1000-20p-20(p-10)=1200-40p$, so $p^*=30$ USD, $D=400$ and profit $=20\times400=8{,}000$ USD. The general rule is the markup $\dfrac{p-c}{p}=\dfrac1{|\varepsilon|}$: at $p=30$ the elasticity is $-20\times30/400=-1.5$ and $(30-10)/30=0.667=1/1.5$, as the rule predicts.`,
          String.raw`With a cap of 400 units and no marginal cost, revenue is $p\min(D(p),400)$. For $p<30$ demand exceeds the cap, so revenue is $400p$ and rises with $p$. For $p>30$ revenue is $pD(p)$, which is decreasing beyond $p=25$. So the optimum is $p=30$ USD with revenue $12{,}000$ USD, lower than the unconstrained 12,500 but achievable.`
        ],
        result: String.raw`Revenue is maximized at 25 USD (12,500 USD per week) where elasticity is $-1$. With a 10 USD unit cost the optimal price moves up to 30 USD (profit 8,000 USD), where the markup equals $1/|\varepsilon|$. The product rule turns pricing into the elasticity rule, and constraints such as capacity can change which condition binds.`
      }
    ],
    takeaway: "Multiplying the individual derivatives leaves out changes from one factor while the other keeps its current value.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Differentiate a product-quotient and use the log-derivative shortcut",
        question: String.raw`Let $f(x)=\dfrac{x^3e^x}{1+x}$. Compute $f'(1)$ twice: once with the product and quotient rules, once with logarithmic differentiation. Which one is less error prone for long products?`,
        hint: String.raw`For the shortcut, $\dfrac{f'}{f}=\dfrac{d}{dx}\ln|f|$. The log turns products into sums and quotients into differences.`,
        answer: [
          String.raw`Direct: let $u=x^3e^x$ and $v=1+x$. Then $u'=3x^2e^x+x^3e^x=e^x(3x^2+x^3)$ and $v'=1$. At $x=1$: $u=e$, $u'=4e$, $v=2$, $v'=1$. So $f'(1)=\dfrac{u'v-uv'}{v^2}=\dfrac{8e-e}{4}=\dfrac{7e}{4}\approx4.757$.`,
          String.raw`Logarithmic: $\ln f=3\ln x+x-\ln(1+x)$, so $\dfrac{f'}{f}=\dfrac3x+1-\dfrac1{1+x}$. At $x=1$ this is $3+1-0.5=3.5$. With $f(1)=e/2\approx1.3591$, $f'(1)=3.5\times1.3591=4.757$, the same value.`,
          "A numerical check with a centered difference with step $10^{-6}$ gives $4.75699$, agreeing to six digits.",
          String.raw`The logarithmic form is easier and less error prone when there are many factors: $f'/f=\sum_i f_i'/f_i$ for a product (with signs flipped for factors in the denominator). It is also the principle behind log-likelihoods, where a product of independent densities becomes a sum of per-sample terms.`,
          "Trap: dropping the $-uv'$ term in the quotient rule or using $(u/v)'=u'/v'$. The quotient is not the quotient of derivatives."
        ]
      },
      {
        tag: "Real world · systems engineering",
        title: "Why latency explodes near saturation",
        question: String.raw`A server with service rate $\mu=100$ requests per second has mean time in system $W(\lambda)=1/(\mu-\lambda)$ (the M/M/1 model) at arrival rate $\lambda$. Compute $W$ and $dW/d\lambda$ at $\lambda=50,90,99$. What do the numbers say about capacity planning?`,
        hint: String.raw`Write $W=(\mu-\lambda)^{-1}$ and use the power rule with the chain rule, or the quotient rule on $1/(\mu-\lambda)$.`,
        answer: [
          String.raw`$W'(\lambda)=\dfrac{d}{d\lambda}(\mu-\lambda)^{-1}=(\mu-\lambda)^{-2}$ (the inner derivative $-1$ cancels the sign from the power rule). The quotient rule gives the same: $\dfrac{0\cdot(\mu-\lambda)-1\cdot(-1)}{(\mu-\lambda)^2}$.`,
          String.raw`At $\lambda=50$: $W=1/50=20$ ms and $W'=1/2500$ s per (req/s), that is $0.4$ ms of extra latency for each additional req/s.`,
          String.raw`At $\lambda=90$: $W=100$ ms and $W'=1/100$ s per (req/s) $=10$ ms per req/s, which is 25 times steeper. At $\lambda=99$: $W=1$ s and $W'=1$ s per (req/s) $=1000$ ms.`,
          String.raw`Planning implication: latency is convex and blows up as utilization $\rho=\lambda/\mu\to1$. A 10% traffic spike at 90% utilization costs far more than the same spike at 50%. That is why services are provisioned for 50 to 70% peak utilization and use autoscaling, load shedding and timeouts.`,
          "Caveat: M/M/1 assumes Poisson arrivals and exponential service times. Real tail latency (p99) degrades even earlier, and bursty traffic or head-of-line blocking make the derivative larger."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Differentiate $x^x$ and find its minimum",
        question: String.raw`Differentiate $g(x)=x^x$ for $x>0$ and find its minimum. A candidate writes $x\cdot x^{x-1}$ using the power rule, another writes $x^x\ln x$ using the exponential rule. Explain why both are incomplete, and show how they combine.`,
        hint: String.raw`Write $x^x=e^{x\ln x}$ and apply the chain and product rules.`,
        answer: [
          String.raw`$g(x)=e^{x\ln x}$, so $g'(x)=e^{x\ln x}\cdot\dfrac{d}{dx}(x\ln x)=x^x(\ln x+1)$, where the product rule gave $\dfrac{d}{dx}(x\ln x)=\ln x+x\cdot\frac1x=\ln x+1$.`,
          String.raw`The power rule treats the exponent as a constant and gives $x\cdot x^{x-1}=x^x$. The exponential rule treats the base as a constant and gives $x^x\ln x$. The truth is the sum of the two partial effects: $x^x+x^x\ln x=x^x(1+\ln x)$. (This is the multivariable chain rule in disguise: vary the base and the exponent separately and add.)`,
          String.raw`Critical point: $g'=0$ requires $\ln x=-1$, so $x=1/e\approx0.368$. For $x<1/e$, $g'<0$; for $x>1/e$, $g'>0$. So it is a minimum.`,
          String.raw`The minimum value is $g(1/e)=(1/e)^{1/e}=e^{-1/e}\approx0.6922$. Check: at $x=0.5$, $g=0.7071$; at $x=0.3$, $g=0.6968$; both exceed 0.6922. Also $g(x)\to1$ as $x\to0^+$ (since $x\ln x\to0$), so the function dips below 1 and returns.`,
          String.raw`The power rule $(x^n)'=nx^{n-1}$ extends to every real $n$ via $x^n=e^{n\ln x}$, which gives $e^{n\ln x}\cdot n/x=nx^{n-1}$.`
        ]
      }
    ]
  },
  "c:the-chain-rule": {
    intro: "When one function consumes the output of another, a small input change first changes the inner value, which then changes the final output. Multiply the rates along that path and evaluate each rate at the input that function actually sees.",
    formula: String.raw`h(x)=f(g(x))\quad\Longrightarrow\quad h'(x)=f'(g(x))\,g'(x).`,
    visual: {kind:"flow",steps:["Change input","Scale by inner slope","Scale by outer slope"],caption:"Successive rates multiply along the composition."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Backpropagate by hand through a two-neuron network and verify numerically",
        problem: String.raw`A scalar network computes $h=\sigma(w_1x)$, $p=\sigma(w_2h)$ and loss $L=(p-y)^2$, with $x=1$, $w_1=0.5$, $w_2=-1$, $y=1$. Compute $\partial L/\partial w_2$ and $\partial L/\partial w_1$ with the chain rule, and describe a numerical check that would catch an error.`,
        steps: [
          String.raw`Forward pass: $z_1=0.5$, $h=\sigma(0.5)=0.6225$, $z_2=w_2h=-0.6225$, $p=\sigma(-0.6225)=0.3492$, $L=(0.3492-1)^2=0.4235$.`,
          String.raw`Work backward, one local derivative per step. $\dfrac{\partial L}{\partial p}=2(p-y)=-1.3016$. The sigmoid slope is $\dfrac{\partial p}{\partial z_2}=p(1-p)=0.2273$, so $\dfrac{\partial L}{\partial z_2}=-1.3016\times0.2273=-0.2958$.`,
          String.raw`For $w_2$: $\dfrac{\partial z_2}{\partial w_2}=h=0.6225$, so $\dfrac{\partial L}{\partial w_2}=-0.2958\times0.6225=-0.1841$.`,
          String.raw`Continue to the first layer: $\dfrac{\partial z_2}{\partial h}=w_2=-1$, so $\dfrac{\partial L}{\partial h}=-0.2958\times(-1)=0.2958$. Then $\dfrac{\partial h}{\partial z_1}=h(1-h)=0.2350$, so $\dfrac{\partial L}{\partial z_1}=0.0695$, and $\dfrac{\partial z_1}{\partial w_1}=x=1$ gives $\dfrac{\partial L}{\partial w_1}=0.0695$.`,
          String.raw`The full product for $w_1$ is $$\frac{\partial L}{\partial w_1}=2(p-y)\cdot p(1-p)\cdot w_2\cdot h(1-h)\cdot x.$$ Notice the two sigmoid slopes $(0.2273,\ 0.2350)$: each is at most $1/4$, so this path shrinks the gradient.`,
          String.raw`Gradient check: perturb each weight by $\pm10^{-6}$ and form $(L_+-L_-)/(2\times10^{-6})$. The numerical values are $0.069514$ for $w_1$ and $-0.184123$ for $w_2$, matching the analytic values to 5 or more digits. A mismatch beyond about $10^{-6}$ relative signals a bug.`
        ],
        result: String.raw`$\partial L/\partial w_2\approx-0.1841$ and $\partial L/\partial w_1\approx0.0695$. Both match finite differences. The gradient of an early weight is a product of local slopes along the path, so it is smaller than that of the last layer (0.0695 versus 0.1841), a small illustration of why deep sigmoid networks train slowly.`
      },
      {
        tag: "Real world · language-model training",
        title: "Softmax cross-entropy gradient: why the logit gradient is p minus y",
        problem: String.raw`A language model emits logits $z=(2,\,1,\,0.1)$ for three candidate tokens and the true token is the first one. Compute the probabilities, the loss, and the gradient of the loss with respect to each logit, deriving it with the chain rule. Then say what the gradient looks like when the model is confidently wrong.`,
        steps: [
          String.raw`Softmax: $p_i=e^{z_i}/\sum_je^{z_j}$. Here $e^{2}=7.389$, $e^1=2.718$, $e^{0.1}=1.105$ with sum $11.212$, so $p=(0.6590,\,0.2424,\,0.0986)$.`,
          String.raw`The loss for the true token 0 is $L=-\ln p_0=0.4170$.`,
          String.raw`Write the loss in terms of the logits: $L=-z_0+\ln\sum_je^{z_j}$. Differentiating the logarithm with the chain rule gives $\dfrac{\partial}{\partial z_k}\ln\sum_je^{z_j}=\dfrac{e^{z_k}}{\sum_je^{z_j}}=p_k$. So $\dfrac{\partial L}{\partial z_k}=p_k-\mathbb 1[k=0]$.`,
          String.raw`Numerically, the gradient is $(0.6590-1,\ 0.2424,\ 0.0986)=(-0.3410,\ 0.2424,\ 0.0986)$. The components sum to 0, as they must: adding the same constant to all logits does not change the softmax or the loss.`,
          String.raw`Gradient descent pushes the true logit up and the others down in proportion to their probability. If the model is confidently wrong, say $p_0=0.01$ and a wrong class has $p=0.98$, the gradient is $(-0.99,\ 0.98,\ 0.01)$. It is bounded by 1 in absolute value per component, so the loss does not produce exploding gradients, which is a practical advantage of cross-entropy over mean squared error on probabilities.`
        ],
        result: "$p=(0.659,0.242,0.099)$, loss $0.417$, and gradient $p-y=(-0.341,0.242,0.099)$. The chain rule through the log-sum-exp collapses the whole softmax Jacobian into the simple residual $p-y$, which is what training code computes."
      }
    ],
    takeaway: "A derivative of the outer function alone misses how strongly the actual input moves the inner value.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Log-cosh loss: derivative, bounded gradient and robustness",
        question: String.raw`Let $h(x)=\ln\cosh x$ be used as a loss on residuals $x$. Show $h'(x)=\tanh x$ and $h''(x)=\operatorname{sech}^2x$. Evaluate $h,h',h''$ at $x=0.5$, compare $h(5)$ with the squared loss $\tfrac12x^2$, and explain why this loss is more robust to outliers than squared error.`,
        hint: String.raw`$\cosh'=\sinh$, and $\tanh=\sinh/\cosh$. Use the chain rule on $\ln(\cdot)$. For large $x$, $\cosh x\approx e^{x}/2$.`,
        answer: [
          String.raw`Chain rule: $h'(x)=\dfrac1{\cosh x}\cdot\sinh x=\tanh x$. Then $h''(x)=\operatorname{sech}^2x=1-\tanh^2x$.`,
          String.raw`At $x=0.5$: $h=0.1201$, $h'=\tanh0.5=0.4621$, $h''=1-0.4621^2=0.7864$. Compare squared loss: $\tfrac12(0.25)=0.125$, almost identical because for small $x$, $\ln\cosh x\approx x^2/2$.`,
          String.raw`At $x=5$: $\ln\cosh5=5-\ln2+\ln(1+e^{-10})\approx4.3069$, against $\tfrac12(25)=12.5$ for the squared loss. For large $|x|$, $h(x)\approx|x|-\ln2$, linear growth.`,
          String.raw`The gradient $\tanh x$ is bounded in $(-1,1)$, so a single outlier contributes at most 1 to the gradient while squared error contributes the residual itself, which can be arbitrarily large. The loss behaves like squared error for small residuals (efficient on clean data) and like absolute error for large ones (robust), similar to the Huber loss but with a smooth second derivative that never vanishes (it equals $\operatorname{sech}^2x>0$, though it decays toward 0 in the tails).`,
          String.raw`Numerical caveat: $\cosh x$ overflows for $|x|\gtrsim710$ in float64. Use $\ln\cosh x=|x|+\ln(1+e^{-2|x|})-\ln2$ instead.`
        ]
      },
      {
        tag: "Real world · model calibration",
        title: "Temperature scaling: differentiate the loss with respect to T",
        question: String.raw`A binary classifier outputs probability $p=\sigma(z/T)$ with logit $z=3$ and temperature $T=1.5$. Compute $dp/dT$ and the derivative of the negative log-likelihood with respect to $T$ for (a) a positive example ($y=1$) and (b) a negative example ($y=0$). What do the signs tell you about calibrating $T$ on validation data?`,
        hint: String.raw`Chain rule: $\dfrac{d}{dT}\sigma(z/T)=\sigma'(z/T)\cdot\left(-\dfrac z{T^2}\right)$, where $\sigma'=\sigma(1-\sigma)$.`,
        answer: [
          String.raw`$z/T=2$, so $p=\sigma(2)=0.8808$ and $\sigma'(2)=p(1-p)=0.1050$. Then $\dfrac{dp}{dT}=-0.1050\times\dfrac{3}{2.25}=-0.1400$: raising the temperature lowers the confidence.`,
          String.raw`(a) $y=1$: $L=-\ln p$, so $\dfrac{dL}{dT}=-\dfrac1p\dfrac{dp}{dT}=\dfrac{0.1400}{0.8808}=0.1589$. (Equivalently $(1-p)z/T^2=0.1192\times3/2.25=0.1589$.) Raising $T$ increases the loss for this correct example.`,
          String.raw`(b) $y=0$ with the same logit: $L=-\ln(1-p)$, so $\dfrac{dL}{dT}=\dfrac1{1-p}\dfrac{dp}{dT}=\dfrac{-0.1400}{0.1192}=-1.174$. Raising $T$ reduces the loss, and the magnitude is much larger.`,
          "Fitting $T$ means finding where the sum of such terms over the validation set is zero: confident correct predictions push $T$ down (sharper), confident wrong ones push it up (softer). Because wrong confident predictions have much larger gradients (1.17 versus 0.16 here), a modest fraction of them is enough to produce $T>1$, which is the usual finding for overconfident deep networks.",
          "Temperature scaling does not change the ranking of examples, only their confidence, so it leaves accuracy and AUC unchanged and improves calibration metrics such as expected calibration error."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "The derivative of an inverse function: why log-odds blow up near 0 and 1",
        question: String.raw`Use the chain rule on $\sigma(\operatorname{logit}(p))=p$ to derive $\operatorname{logit}'(p)$. Evaluate it at $p=0.5,0.9,0.99$. If a probability estimate has an error of $\pm0.005$, what is the corresponding error in log-odds at $p=0.5$ and at $p=0.99$? What does this imply for calibration and for clipping probabilities?`,
        hint: String.raw`Differentiate both sides of $\sigma(g(p))=p$ and use $\sigma'=\sigma(1-\sigma)$ evaluated at $g(p)$, where $\sigma(g(p))=p$.`,
        answer: [
          String.raw`Differentiate $\sigma(g(p))=p$: $\sigma'(g(p))\,g'(p)=1$. Since $\sigma(g(p))=p$, $\sigma'(g(p))=p(1-p)$, so $g'(p)=\dfrac1{p(1-p)}$, matching direct differentiation of $\ln p-\ln(1-p)$. This is the general inverse-function rule $(f^{-1})'(y)=1/f'(x)$.`,
          String.raw`Values: $p=0.5$ gives $1/0.25=4$; $p=0.9$ gives $1/0.09=11.1$; $p=0.99$ gives $1/0.0099\approx101$.`,
          String.raw`A probability error $\Delta p=0.005$ maps to a log-odds error of about $\Delta p/(p(1-p))$: $\approx0.02$ at $p=0.5$ but $\approx0.505$ at $p=0.99$. A tiny absolute error in a near-certain probability is a large error in log-odds, 25 times larger than at 0.5.`,
          String.raw`Consequences: (1) calibration should be assessed in log-odds or with log-loss, not only with absolute probability error, because decisions and Bayesian updates work in log-odds; (2) near-certain predictions are fragile, and label noise or tiny shifts move them a lot; (3) probabilities should be clipped to $[\epsilon,1-\epsilon]$ before applying logit (typically $\epsilon\approx10^{-6}$ or so, depending on precision), otherwise the logit is infinite at exactly 0 or 1.`
        ]
      }
    ]
  },
  "c:derivatives-of-exp-log-and-the-sigmoid": {
    intro: "The exponential grows at a rate equal to its current value. Its inverse, the natural logarithm, changes more slowly for large positive inputs. The sigmoid uses an exponential to compress any real score into a number between zero and one.",
    formula: String.raw`(e^x)'=e^x,\qquad (\ln x)'=1/x\ (x>0),\qquad \sigma(x)=\frac1{1+e^{-x}},\quad \sigma'(x)=\frac{e^{-x}}{(1+e^{-x})^2}=\sigma(x)(1-\sigma(x)).`,
    visual: {kind:"plot",x:"score",y:"value",series:[{label:"Sigmoid",points:[[-4,0.018],[-2,0.119],[-1,0.269],[0,0.5],[1,0.731],[2,0.881],[4,0.982]]},{label:"Sigmoid slope",points:[[-4,0.018],[-2,0.105],[-1,0.197],[0,0.25],[1,0.197],[2,0.105],[4,0.018]]}],caption:"The derivative peaks at the middle of the sigmoid and shrinks in both tails."},
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Why log returns add and simple returns do not",
        problem: String.raw`A stock goes from 100 to 110 and then to 99. Compute the simple and log returns for each period and for the whole path. Why do desks model log returns? Use the derivative of $\ln(1+r)$ to explain how close the two are for small moves, and say what is wrong with averaging the two simple returns.`,
        steps: [
          String.raw`Simple returns: $+10\%$ then $99/110-1=-10\%$. Over the whole path $99/100-1=-1\%$, not $0$.`,
          String.raw`Log returns: $\ln1.1=0.09531$ and $\ln0.9=-0.10536$. Their sum is $-0.01005$, which equals $\ln0.99$ exactly. Log returns add over time because $\ln\prod_t(1+r_t)=\sum_t\ln(1+r_t)$.`,
          String.raw`The derivative $\dfrac{d}{dr}\ln(1+r)=\dfrac1{1+r}$ equals 1 at $r=0$, so $\ln(1+r)\approx r$ for small $r$. The next term uses the second derivative $-1/(1+r)^2=-1$ at 0, giving $\ln(1+r)\approx r-r^2/2$. At $r=0.1$ this is $0.1-0.005=0.095$, versus the exact $0.0953$, so a 10% move already differs from its log return by about 0.5 points.`,
          String.raw`Averaging simple returns, $(10\%-10\%)/2=0\%$, suggests no gain, but the investor lost 1%. The mean log return $-0.00503$ per period, exponentiated over two periods, reproduces the $-1\%$. This is the volatility drag: an alternating $\pm10\%$ path loses about $\sigma^2/2$ per period.`,
          "Practical reasons for log returns: they are additive across time (multi-period variance and aggregation are easy), symmetric in up and down moves of the same ratio (a rise to 110 and a fall back from 110 have log returns of equal size), and cannot take a price below zero when modeled as normal. A disadvantage is that they are not additive across assets in a portfolio, where simple returns aggregate linearly with weights."
        ],
        result: String.raw`Simple returns $+10\%,-10\%$ compound to $-1\%$; log returns $+0.0953,-0.1054$ sum to $-0.0101=\ln0.99$. Since $\frac{d}{dr}\ln(1+r)=\frac1{1+r}$, the two agree to first order, with a gap of about $r^2/2$. Use log returns across time and simple returns across assets.`
      },
      {
        tag: "Real world · credit risk",
        title: "Constant hazard rate: convert a 5-year default probability to 1-year and 3-year",
        problem: String.raw`A credit analyst estimates a 10% cumulative probability of default over 5 years for a borrower and assumes a constant hazard rate, so the survival probability is $S(t)=e^{-\lambda t}$. Find $\lambda$, the 1-year and 3-year default probabilities, and compare with the naive "10% divided by 5". What would be the credit spread, if the recovery rate is 40%?`,
        steps: [
          String.raw`Survival to 5 years is $e^{-5\lambda}=0.90$, so $\lambda=-\ln(0.9)/5=0.10536/5=0.02107$ per year.`,
          String.raw`The defining property of the exponential is $\dfrac{d}{dt}\ln S(t)=-\lambda$: the instantaneous default intensity does not depend on the age of the loan. The default density is $f(t)=-S'(t)=\lambda e^{-\lambda t}$.`,
          String.raw`One-year default probability: $1-e^{-0.02107}=0.02085$, i.e. $2.085\%$. Equivalent exact form: $1-0.9^{1/5}$. The naive linear split gives $2.0\%$, a small underestimate, because later years draw their defaults from a shrinking pool of survivors, the unconditional default probability falls from year to year, so the first year carries slightly more than the 5-year average of 2%.`,
          String.raw`Three-year default probability: $1-e^{-3\times0.02107}=1-0.9^{0.6}=6.13\%$, not $6\%$. The error of the linear rule grows with the horizon and with the hazard rate.`,
          String.raw`A common approximation for the credit spread is $s\approx\lambda(1-R)=0.02107\times0.6=0.01264$, about 126 basis points per year. The derivation uses expected loss per unit time, intensity times loss given default.`,
          "Limitations: a constant hazard is an assumption. Real hazards vary with age (structured, term-structure of credit curves), and risk-neutral intensities implied by spreads exceed historical (real-world) intensities because they price in risk premia."
        ],
        result: String.raw`$\lambda\approx0.0211$ per year, a 1-year default probability of $2.085\%$ (not exactly 2%), a 3-year probability of $6.13\%$, and a spread of roughly 126 bp for 40% recovery. The exponential's constant log-derivative $-\lambda$ is what turns a multi-year probability into per-year numbers consistently.`
      }
    ],
    takeaway: "Sigmoid saturation means a score far from zero can have very little effect on probability even when the probability itself is close to one.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Maximum likelihood for a Bernoulli rate, and its curvature",
        question: String.raw`In 50 trials there are 12 successes. Write the log-likelihood $\ell(p)$, find $\hat p$ with calculus, check it is a maximum, compute the second derivative at $\hat p$, and use it to get a standard error and approximate 95% interval. Why is working with the log of the likelihood legitimate?`,
        hint: String.raw`$\ell(p)=k\ln p+(n-k)\ln(1-p)$. The curvature at the maximum is the observed Fisher information, and $\mathrm{se}\approx1/\sqrt{-\ell''}$.`,
        answer: [
          String.raw`$\ell'(p)=\dfrac kp-\dfrac{n-k}{1-p}$ using $(\ln x)'=1/x$ and the chain rule on $\ln(1-p)$. Setting it to 0: $k(1-p)=(n-k)p$, so $\hat p=k/n=12/50=0.24$.`,
          String.raw`Second derivative: $\ell''(p)=-\dfrac k{p^2}-\dfrac{n-k}{(1-p)^2}<0$ for all $p\in(0,1)$, so $\ell$ is strictly concave and $\hat p$ is the global maximum. At $\hat p=0.24$: $-(12/0.0576+38/0.5776)=-(208.33+65.79)=-274.1$.`,
          String.raw`The observed information is $274.1$, so $\mathrm{se}\approx1/\sqrt{274.1}=0.0604$. This matches the textbook $\sqrt{\hat p(1-\hat p)/n}=\sqrt{0.24\times0.76/50}=0.0604$.`,
          String.raw`The approximate 95% interval is $0.24\pm1.96\times0.0604=(0.122,\,0.358)$. With only 50 trials this Wald interval can be poor near 0 or 1, where Wilson or exact intervals are preferred.`,
          String.raw`Taking logs is legitimate because $\ln$ is strictly increasing: it does not move the location of the maximum, and it converts a product over independent trials into a sum, which is numerically stable and has convenient derivatives.`
        ]
      },
      {
        tag: "Real world · volatility estimation",
        title: "EWMA weights are an exponential decay: half-life and effective window",
        question: String.raw`A risk system estimates variance with exponentially weighted weights $w_k=(1-\lambda)\lambda^k$ on returns $k$ days ago, with decay $\lambda=0.94$. Show that the weights sum to 1, compute the half-life, the weight left after 60 days, and the half-life for $\lambda=0.97$. What is the effective window?`,
        hint: String.raw`Write $\lambda^k=e^{k\ln\lambda}$ so the decay rate is $-\ln\lambda$. Half-life solves $\lambda^k=1/2$. The weights form a geometric series.`,
        answer: [
          String.raw`The sum is the geometric series $(1-\lambda)\sum_{k\ge0}\lambda^k=(1-\lambda)\cdot\dfrac1{1-\lambda}=1$.`,
          String.raw`The decay rate is $-\ln0.94=0.06188$ per day, because $\lambda^k=e^{-0.06188k}$. Half-life: $k=\ln2/0.06188=11.2$ days. For $\lambda=0.97$ the rate is $0.03046$ and the half-life is $22.8$ days.`,
          String.raw`Remaining relative weight after 60 days: $0.94^{60}=e^{-3.713}=0.0244$, so a 60-day-old return counts about $2.4\%$ as much as today's. The total weight of all returns older than 60 days is also $\lambda^{60}=2.4\%$.`,
          String.raw`The effective window, in the sense of the mean age of the data, is $\lambda/(1-\lambda)=15.7$ days, and a common rule of thumb quotes $1/(1-\lambda)=16.7$ days.`,
          String.raw`Trade-off: a lower $\lambda$ reacts faster to volatility spikes but estimates are noisier. Because $\frac{d}{dk}\lambda^k=\lambda^k\ln\lambda<0$, the influence declines smoothly with age, whereas a rolling window drops a large observation abruptly after exactly $N$ days, which causes artificial jumps in the risk numbers.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Log-sum-exp: derivative, bounds and the stable computation",
        question: String.raw`Let $\operatorname{LSE}(x)=\ln\sum_ie^{x_i}$. Show $\partial\operatorname{LSE}/\partial x_i=\operatorname{softmax}(x)_i$ and that $\max_ix_i\le\operatorname{LSE}(x)\le\max_ix_i+\ln n$. Compute LSE and the softmax for $x=(1000,1001,1002)$ without overflow, and explain the shift identity you used.`,
        hint: String.raw`Factor out $e^{m}$ with $m=\max_ix_i$. Each remaining exponent is $\le0$.`,
        answer: [
          String.raw`By the chain rule, $\dfrac{\partial}{\partial x_i}\ln\sum_je^{x_j}=\dfrac{e^{x_i}}{\sum_je^{x_j}}$, which is the softmax probability of $i$. The gradient of LSE is a probability vector, a point in the simplex.`,
          String.raw`Bounds: with $m=\max x_i$, $e^m\le\sum_je^{x_j}\le ne^m$. Taking logs gives $m\le\operatorname{LSE}\le m+\ln n$. LSE is a smooth upper approximation of the max, tight to within $\ln n$.`,
          String.raw`Shift identity: $\operatorname{LSE}(x)=m+\ln\sum_je^{x_j-m}$, because $\sum_je^{x_j}=e^m\sum_je^{x_j-m}$. For $x=(1000,1001,1002)$, $m=1002$ and the shifted exponents are $(-2,-1,0)$. The sum is $e^{-2}+e^{-1}+1=1.5032$, so $\operatorname{LSE}=1002+\ln1.5032=1002.4076$.`,
          String.raw`Softmax is the shifted weights divided by their sum: $(0.1353,0.3679,1)/1.5032=(0.0900,\ 0.2447,\ 0.6652)$. Evaluating $e^{1002}$ directly overflows double precision (maximum about $e^{709.78}$) and returns infinity, giving NaN.`,
          String.raw`Because softmax is shift invariant (adding $c$ to every logit leaves it unchanged), subtracting the max is exact in real arithmetic and protects against overflow in floating point. The same trick is used in attention, in cross-entropy, and in the forward algorithm for hidden Markov models in log space. It also shows LSE is convex, since its Hessian $\operatorname{diag}(p)-pp^T$ is positive semidefinite.`
        ]
      }
    ]
  },
  "c:finding-minima-and-maxima": {
    intro: "An extremum is a minimum or maximum. On a closed, bounded interval, a continuous function reaches both. Check endpoints and interior critical points, where the derivative is zero or does not exist. For a local classification, look at which way the slope changes sign.",
    formula: String.raw`\text{Candidates on }[a,b]:\ \{a,b\}\cup\{x\in(a,b): f'(x)=0\text{ or }f'(x)\text{ is undefined}\}.`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Kelly sizing: maximize expected log growth and see why over-betting hurts",
        problem: "A strategy wins an even-money bet with probability $p=0.55$ and loses with probability $0.45$. You bet a fraction $f$ of your bankroll each time. An interviewer asks: \"What fraction maximizes the long-run growth rate of capital, what is that growth rate, and what happens if you bet twice as much?\"",
        steps: [
          String.raw`Over many bets the bankroll grows like $e^{ng(f)}$, where the expected log growth per bet is $$g(f)=0.55\ln(1+f)+0.45\ln(1-f),\qquad 0\le f<1.$$ Maximizing long-run growth means maximizing $g$. Logs turn the product of random growth factors into a sum, which is why we differentiate $g$ rather than the expected wealth.`,
          String.raw`Differentiate with the chain rule: $g'(f)=\dfrac{0.55}{1+f}-\dfrac{0.45}{1-f}$. Setting this to zero gives $0.55(1-f)=0.45(1+f)$, so $0.10=1.00f$ and $f^*=0.10$. In general $f^*=2p-1$ for even-money bets: bet your edge.`,
          String.raw`Check it is a maximum: $g''(f)=-\dfrac{0.55}{(1+f)^2}-\dfrac{0.45}{(1-f)^2}<0$ for every $f$ in $[0,1)$, so $g$ is strictly concave and the critical point is the global maximum. At $f^*=0.1$, $g''=-0.55/1.21-0.45/0.81=-1.010$.`,
          String.raw`Growth rate at the optimum: $g(0.1)=0.55\ln1.1+0.45\ln0.9=0.55(0.09531)+0.45(-0.10536)=0.05242-0.04741=0.00501$. That is about $0.50\%$ per bet, which compounds to a factor of $e^{0.501}\approx1.65$ over 100 bets.`,
          String.raw`Over-betting: at $f=0.2$ (twice Kelly), $g(0.2)=0.55\ln1.2+0.45\ln0.8=0.10028-0.10041=-0.00014$. Growth is slightly negative, even though every single bet has positive expected profit. The growth curve crosses zero near $f\approx0.1987$, roughly double Kelly, and beyond that capital shrinks in the long run.`
        ],
        result: String.raw`The growth-optimal fraction is $f^*=0.10$ with growth about $0.50\%$ per bet. Betting double Kelly gives zero growth, which is why practitioners size at half Kelly or less: you give up little growth and gain a large reduction in risk, and your edge estimate $p$ is itself uncertain.`
      },
      {
        tag: "Real world · operations / supply chain",
        title: "Economic order quantity: balance ordering cost against holding cost",
        problem: "A retailer sells $D=10{,}000$ units per year at a steady rate. Each order costs $S=50$ USD to place, and holding one unit in stock for a year costs $H=2$ USD. Choose the order size $Q$ to minimize total yearly cost, and report the optimal cost and the number of orders per year.",
        steps: [
          String.raw`Model the cost. Orders are placed $D/Q$ times a year at $S$ each, so ordering cost is $SD/Q$. Inventory falls steadily from $Q$ to 0, so average stock is $Q/2$ and holding cost is $HQ/2$. Total cost: $$C(Q)=\dfrac{SD}{Q}+\dfrac{HQ}{2}.$$ The first term falls with $Q$, the second rises, so there is an interior minimum.`,
          String.raw`Differentiate using the power rule on $Q^{-1}$: $C'(Q)=-\dfrac{SD}{Q^2}+\dfrac H2$. Setting this to zero gives $Q^2=\dfrac{2SD}{H}$, so $$Q^*=\sqrt{\dfrac{2SD}{H}}=\sqrt{\dfrac{2\times50\times10000}{2}}=\sqrt{500{,}000}\approx707.1.$$`,
          String.raw`It is a minimum: $C''(Q)=\dfrac{2SD}{Q^3}>0$ for all $Q>0$, so $C$ is convex and the critical point is the global minimum. Also notice that at $Q^*$ the two cost terms are equal: ordering $=50\times10000/707.1=707.1$ and holding $=2\times707.1/2=707.1$.`,
          String.raw`Optimal total cost: $C(Q^*)=707.1+707.1=1414.2$ USD per year, which equals $\sqrt{2SDH}=\sqrt{2\times50\times10000\times2}=\sqrt{2{,}000{,}000}=1414.2$. Number of orders: $D/Q^*=10000/707.1\approx14.1$ per year, about one every 26 days.`,
          String.raw`Sensitivity: the minimum is flat. Ordering $Q=500$ gives $C=1000+500=1500$ USD and $Q=1000$ gives $500+1000=1500$ USD, only $6\%$ above the optimum, because $C'(Q^*)=0$ means errors enter only at second order. That is why planners round to convenient pack sizes.`
        ],
        result: String.raw`The best order size is about 707 units, costing about 1414 USD per year with roughly 14 orders. The optimal cost grows only like $\sqrt{D}$, and the flat bottom of the curve means rounding to 500 or 1000 units costs just 6% extra.`
      }
    ],
    takeaway: "A horizontal tangent alone proves neither a minimum nor a maximum, and a grid can miss the best point between samples.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Global versus local extrema on a closed interval",
        question: "Find all critical points of $f(x)=x^3-3x$ on the interval $[-3,3]$, classify each with the second derivative, and then determine the global maximum and minimum. Explain why a local maximum need not be the global maximum on a closed interval.",
        hint: "Solve $f'(x)=0$, then compare $f$ at the critical points and at both endpoints. The extreme value theorem guarantees a global max and min exist on a closed interval.",
        answer: [
          String.raw`$f'(x)=3x^2-3=3(x-1)(x+1)$, so the critical points are $x=\pm1$. Second derivative: $f''(x)=6x$, so $f''(-1)=-6<0$ gives a local maximum and $f''(1)=6>0$ gives a local minimum.`,
          "Values at the critical points: $f(-1)=-1+3=2$ and $f(1)=1-3=-2$.",
          "Values at the endpoints: $f(-3)=-27+9=-18$ and $f(3)=27-9=18$.",
          String.raw`Compare all four candidates $\{-18,\,2,\,-2,\,18\}$. The global maximum is $18$ at $x=3$ and the global minimum is $-18$ at $x=-3$, both at endpoints where $f'\neq0$.`,
          "So the local maximum $f(-1)=2$ is not the global maximum. Local statements compare only to nearby points; on a closed interval you must always check the boundary, and in optimization with constraints the answer often sits exactly on the boundary."
        ]
      },
      {
        tag: "Real world · ad tech",
        title: "Bid shading in a first-price auction",
        question: String.raw`In a first-price ad auction your value for an impression is $v=0.8$ (in dollars of expected revenue). The highest competing bid is uniform on $[0,1]$, so a bid $b\in[0,1]$ wins with probability $b$. You pay your own bid when you win. Find the bid that maximizes expected profit, and the profit. Then generalize to any $v$.`,
        hint: String.raw`Expected profit is (value minus bid) times the probability of winning: $\pi(b)=(v-b)\,b$. Differentiate and check concavity.`,
        answer: [
          String.raw`If you win you earn $v-b$, and you win with probability $b$, so $\pi(b)=(v-b)b=vb-b^2$.`,
          String.raw`$\pi'(b)=v-2b=0$ gives $b^*=v/2$. Since $\pi''(b)=-2<0$, this is the global maximum on $[0,1]$.`,
          String.raw`For $v=0.8$: $b^*=0.4$, win probability $0.4$, profit per win $0.4$, so expected profit $=0.4\times0.4=0.16$.`,
          "Compare with truthful bidding $b=v=0.8$: you win with probability $0.8$ but profit per win is $0$, so expected profit is $0$. Shading the bid to half your value trades a lower win rate for a positive margin.",
          "This is why platforms run bid-shading models: in a first-price auction the optimal bid is the value minus a margin that depends on the competition's bid distribution, and the maximization above is the one-line version of that model."
        ]
      },
      {
        tag: "Interview · data science",
        title: "Why the mean minimizes squared error and the median minimizes absolute error",
        question: String.raw`For the data $1,2,3,10,100$, find the constant $c$ minimizing $\sum(x_i-c)^2$ and the constant minimizing $\sum|x_i-c|$. Compute both losses at both candidates. Explain why the second problem cannot be solved by setting a derivative to zero, and which loss is robust to the outlier $100$.`,
        hint: String.raw`For squared loss differentiate and set to zero. For absolute loss, the slope of $|x-c|$ in $c$ is $\pm1$, so count how many points lie on each side of $c$.`,
        answer: [
          String.raw`Squared loss: $L(c)=\sum(x_i-c)^2$ has $L'(c)=-2\sum(x_i-c)=0$, giving $c=\bar x=116/5=23.2$. Since $L''=2n>0$ this is the global minimum.`,
          String.raw`Losses: at $c=23.2$ the squared deviations are $492.84,\,449.44,\,408.04,\,174.24,\,5898.24$, summing to $7422.8$. At the median $c=3$ they are $4,1,0,49,9409$, summing to $9463$.`,
          String.raw`Absolute loss: $A(c)=\sum|x_i-c|$ is piecewise linear with a kink at every data point, so it is not differentiable there. Away from the kinks $A'(c)=\#\{x_i<c\}-\#\{x_i>c\}$, which changes sign from negative to positive exactly at the median $c=3$.`,
          "Losses: at $c=3$, $A=2+1+0+7+97=107$. At the mean $c=23.2$, $A=22.2+21.2+20.2+13.2+76.8=153.6$. So each candidate wins under its own loss.",
          "The outlier $100$ drags the mean to 23.2, far from the bulk of the data, while the median stays at 3. The absolute loss grows linearly in the outlier and the squared loss grows quadratically, so L1 is robust and L2 is not. This is the reason to use median absolute deviation, Huber loss, or L1 regression when data have heavy tails."
        ]
      }
    ]
  },
  "c:taylor-series-and-local-approximation": {
    intro: "A Taylor polynomial replaces a smooth function with powers of the distance from a center. The constant matches its value, the linear term matches its slope, and the quadratic term matches its bending. A Taylor series continues this process; using more terms is helpful only where the approximation behaves well.",
    formula: String.raw`f(a+h)\approx f(a)+f'(a)h+\tfrac12f''(a)h^2,\qquad e^h=1+h+\tfrac12h^2+O(h^3)\quad(h\to0).`,
    visual: {kind:"plot",x:"offset h",y:"absolute error",series:[{label:"Linear approximation of exp",points:[[-0.5,0.10653],[-0.25,0.0288],[0,0],[0.25,0.03403],[0.5,0.14872]]},{label:"Quadratic approximation of exp",points:[[-0.5,0.01847],[-0.25,0.00245],[0,0],[0.25,0.00278],[0.5,0.02372]]}],caption:"Both errors shrink near the center, and keeping the quadratic term improves these approximations."},
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Delta-gamma approximation of an option price move",
        problem: String.raw`A three-month at-the-money call has spot $S=100$, strike $K=100$, maturity $T=0.25$, volatility $20\%$ and zero rates. Its Black-Scholes price is $V=3.9878$ with delta $0.5199$ and gamma $0.03984$. The stock jumps to $103$. Use a Taylor expansion to estimate the new price with delta only and with delta plus gamma, and compare with the exact repricing of $5.7230$.`,
        steps: [
          String.raw`Taylor expand the price in the spot: $$V(S+\Delta S)\approx V+\Delta\cdot\Delta S+\tfrac12\Gamma\,\Delta S^2+\cdots,$$ where delta is $V'(S)$ and gamma is $V''(S)$. Here $\Delta S=3$, so $\Delta S^2=9$.`,
          String.raw`Delta only: $\Delta\cdot\Delta S=0.5199\times3=1.5598$, so the predicted move is $+1.5598$ and the new price $5.5476$. The actual move is $5.7230-3.9878=1.7352$, so first order undershoots by $0.1754$.`,
          String.raw`Add the gamma term: $\tfrac12\Gamma\Delta S^2=0.5\times0.03984\times9=0.1793$. The delta-gamma estimate of the move is $1.5598+0.1793=1.7391$, against the actual $1.7352$. The remaining error is $0.0039$, a $98\%$ reduction in error versus delta only.`,
          String.raw`Interpret the leftover. It is the third-order term $\tfrac16V'''\,\Delta S^3$, plus higher terms. For a $3\%$ move it is tiny, but it grows like $\Delta S^3$, so for a 10% shock a risk system needs full revaluation instead of a Taylor estimate.`,
          "Why gamma has the sign it has: a long option is convex in the spot, so the quadratic term is always positive. The delta-only hedge loses money for a move in either direction, because the true price curve lies above its tangent line. This is the \"long gamma\" profit that is paid for by time decay."
        ],
        result: "Delta alone misses $0.175$ of a $1.735$ move, while delta-gamma misses only $0.004$. Taylor polynomials are the basis of Greeks-based risk: each extra order buys accuracy for moves of moderate size and nothing beyond the radius where the series is a good model."
      },
      {
        tag: "Real world · machine learning optimization",
        title: "Newton's method as a quadratic Taylor model of the loss",
        problem: String.raw`Minimize the one-dimensional convex loss $L(w)=e^w-2w$ starting from $w_0=0$. Derive the Newton update from the second-order Taylor expansion, run four iterations, and compare against the exact minimizer $w^*=\ln2$.`,
        steps: [
          String.raw`Expand the loss around the current point $w$: $$L(w+s)\approx L(w)+L'(w)s+\tfrac12L''(w)s^2.$$ This is a parabola in the step $s$. Its minimum is where the derivative in $s$ vanishes: $L'(w)+L''(w)s=0$, so $s=-L'(w)/L''(w)$. That is the Newton step $w\leftarrow w-L'/L''$.`,
          String.raw`For this loss $L'(w)=e^w-2$ and $L''(w)=e^w>0$. The exact minimizer solves $e^w=2$, so $w^*=\ln2=0.693147$.`,
          "Iteration 1 from $w_0=0$: $L'=1-2=-1$ and $L''=1$, so $w_1=0-(-1)/1=1$. Iteration 2: $L'(1)=e-2=0.71828$ and $L''(1)=2.71828$, so $w_2=1-0.26424=0.73576$.",
          "Iteration 3: $e^{0.73576}=2.08706$, so $L'=0.08706$ and $w_3=0.73576-0.08706/2.08706=0.73576-0.04172=0.69404$. Iteration 4: $e^{0.69404}=2.00179$, so $w_4=0.69404-0.00179/2.00179=0.693147$, correct to six digits.",
          String.raw`The errors $|w_k-w^*|$ are $0.693,\ 0.0424,\ 0.00089,\ 4\times10^{-7}$: each is roughly the square of the previous one (times a constant near $1/2$), which is quadratic convergence. Gradient descent with a fixed step would shrink the error by a constant factor each time instead.`
        ],
        result: String.raw`Newton reaches $\ln2$ to six digits in four steps because each step minimizes the local quadratic Taylor model. The cost is the second derivative: in $d$ dimensions the Hessian has $d^2$ entries, which is why deep learning uses first-order methods or Hessian approximations such as Adam and L-BFGS instead.`
      }
    ],
    takeaway: "The notation $O(h^3)$ means the error is bounded by a constant times $|h|^3$ close to zero. The bound is local: a series for the natural logarithm near 1 need not work at every positive input.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Taylor polynomial of e^x with the Lagrange error bound",
        question: "Use the degree-2 Taylor polynomial of $e^x$ about 0 to approximate $e^{0.5}$. Compare it with the true value $1.64872$, and use the Lagrange remainder to produce a guaranteed error bound. Is the bound consistent with the actual error?",
        hint: String.raw`The remainder after degree $n$ is $\dfrac{f^{(n+1)}(\xi)}{(n+1)!}x^{n+1}$ for some $\xi$ between 0 and $x$. Bound $e^\xi$ by its largest possible value on $[0,0.5]$.`,
        answer: [
          "The polynomial is $1+x+x^2/2$. At $x=0.5$ this is $1+0.5+0.125=1.625$.",
          "The actual error is $1.64872-1.625=0.02372$.",
          String.raw`Lagrange remainder with $n=2$: $R_2=\dfrac{e^\xi}{3!}(0.5)^3$ for some $\xi\in(0,0.5)$. Since $e^\xi\le e^{0.5}=1.6487$, we get $|R_2|\le1.6487\times0.125/6=0.03435$.`,
          String.raw`The actual error $0.02372$ is below the bound $0.03435$, as it must be. The bound is not tight because it uses the worst case $\xi=0.5$, while the true value of $e^\xi$ needed is $0.02372\times6/0.125=1.139$, corresponding to $\xi=0.130$.`,
          String.raw`Practical lesson: an error bound tells you how many terms are needed without knowing the answer. Four terms give an error below $1.6487\times0.0625/24=0.0043$, and the next term's size is a good error estimate for fast-converging series.`
        ]
      },
      {
        tag: "Real world · portfolio management",
        title: "Volatility drag: why the geometric return is below the arithmetic mean",
        question: String.raw`A portfolio's yearly return is $+30\%$ or $-10\%$ with equal probability. Compute the arithmetic mean and standard deviation, then the long-run compound (geometric) growth rate. Show with the Taylor expansion of $\ln(1+r)$ that the geometric return is approximately $\mu-\sigma^2/2$ and check this against the exact value.`,
        hint: String.raw`The geometric growth rate is $\exp(E\ln(1+r))-1$. Expand $\ln(1+r)\approx r-r^2/2$ around $r=0$ and take expectations.`,
        answer: [
          String.raw`Arithmetic mean: $\mu=0.5(0.30)+0.5(-0.10)=0.10$. Deviations are $\pm0.20$, so $\sigma^2=0.04$ and $\sigma=0.20$.`,
          String.raw`Exact geometric growth: over two years with one up and one down, wealth multiplies by $1.3\times0.9=1.17$, so the per-year factor is $\sqrt{1.17}=1.08167$ and the compound return is $8.167\%$ per year.`,
          String.raw`Taylor expansion: expand $\ln(1+r)$ around the mean return $\mu$: $\ln(1+r)\approx\ln(1+\mu)+\dfrac{r-\mu}{1+\mu}-\dfrac{(r-\mu)^2}{2(1+\mu)^2}$. Taking expectations kills the linear term, leaving $E\ln(1+r)\approx\ln(1+\mu)-\dfrac{\sigma^2}{2(1+\mu)^2}$. Dropping the small $\mu$ corrections gives the standard rule of thumb: geometric return $\approx\mu-\sigma^2/2$.`,
          String.raw`Check the numbers: the refined formula gives $\ln1.1-0.04/(2\times1.21)=0.09531-0.01653=0.07878$, which is a return of $8.196\%$. The rule of thumb gives $0.10-0.04/2=0.08$. The exact value is $8.167\%$ (from $E\ln(1+r)=0.5(\ln1.3+\ln0.9)=0.0785$). The quadratic Taylor term correctly predicts the size of the drag: about $2\%$ per year, a fifth of the arithmetic mean.`,
          "Takeaway: you do not earn the arithmetic mean over time. A strategy with 10% mean and 20% volatility compounds near 8%. Cutting volatility at the same mean raises the compound return, which is the logic behind risk-parity and volatility targeting."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Radius of convergence: when a Taylor series is not an approximation",
        question: String.raw`The Taylor series of $\dfrac1{1+x^2}$ about 0 is $1-x^2+x^4-x^6+\cdots$. Evaluate the partial sums at $x=0.5$ and at $x=1.5$ and compare them with the true values. Explain why the series fails at 1.5 even though the function is perfectly smooth on the whole real line, and give the radius of convergence.`,
        hint: "This is a geometric series with ratio $-x^2$. The function has poles at complex points, and those limit the radius even when the real graph looks harmless.",
        answer: [
          String.raw`It is a geometric series with first term 1 and ratio $-x^2$, so it converges to $\dfrac1{1+x^2}$ exactly when $|x^2|<1$, that is $|x|<1$. The radius of convergence is $R=1$.`,
          String.raw`At $x=0.5$ the ratio is $-0.25$. Partial sums: $1,\ 0.75,\ 0.8125,\ 0.7969,\ \ldots$, converging to the true value $1/1.25=0.8$.`,
          String.raw`At $x=1.5$ the ratio is $-2.25$ and the terms are $1,-2.25,5.0625,-11.39,\ldots$. Partial sums: $1,\ -1.25,\ 3.8125,\ -7.578,\ 18.05,\ -39.6$, growing in size and alternating in sign. The true value is $1/3.25=0.3077$. Adding more terms makes things worse.`,
          String.raw`Why: the function $1/(1+x^2)$ has poles where $1+x^2=0$, at $x=\pm i$ in the complex plane, at distance 1 from the origin. A power series converges on the largest disk avoiding all singularities, so the radius is 1 even though nothing bad happens on the real axis.`,
          String.raw`Contrast: $\ln(1+x)$ has radius 1 because of the singularity at $x=-1$, and $e^x$ has infinite radius. Practical rule: a low-order Taylor model is trustworthy only well inside the radius, which is the same reason Greeks-based approximations and quadratic loss models break down for large steps.`
        ]
      }
    ]
  },
  "c:integrals-and-the-fundamental-theorem": {
    intro: "An integral adds contributions over an interval, like summing the heights of many thin rectangles times their widths. The fundamental theorem connects this accumulation to differentiation: find an antiderivative, a function whose slope is the integrand, and subtract its endpoint values.",
    formula: String.raw`F'=f\quad\Longrightarrow\quad \int_a^b f(x)\,dx=F(b)-F(a),\qquad \frac{d}{dx}\int_a^x f(t)\,dt=f(x)\quad(f\text{ continuous}).`,
    examples: [
      {
        tag: "Interview · quant risk",
        title: "Value at Risk and Expected Shortfall from integrating a loss density",
        problem: String.raw`A desk's daily loss, in millions of USD, is modeled as exponential with rate $\lambda=0.5$ (density $f(x)=\lambda e^{-\lambda x}$ for $x\ge0$). An interviewer asks: "Compute the median loss, the 95% VaR, and the 95% Expected Shortfall using integrals, and explain why ES exceeds VaR."`,
        steps: [
          String.raw`The cumulative distribution function is the integral of the density: $$F(x)=\int_0^x\lambda e^{-\lambda t}\,dt=\Big[-e^{-\lambda t}\Big]_0^x=1-e^{-\lambda x}.$$ By the fundamental theorem, differentiating $F$ gives back $f$. The tail probability is $P(X>x)=e^{-\lambda x}$.`,
          String.raw`Median: solve $1-e^{-\lambda x}=0.5$, so $x=\ln2/\lambda=0.6931/0.5=1.3863$ million USD. VaR at 95%: solve $e^{-\lambda x}=0.05$, so $x=-\ln0.05/\lambda=2.9957/0.5=5.9915$ million USD. Losses exceed this on only 5% of days.`,
          String.raw`Expected Shortfall is the average loss given that the loss exceeds VaR: $$\mathrm{ES}=\dfrac{1}{0.05}\int_{\mathrm{VaR}}^\infty x\,\lambda e^{-\lambda x}\,dx.$$ Integrate by parts with $u=x$ and $dv=\lambda e^{-\lambda x}dx$: $\int x\lambda e^{-\lambda x}dx=-xe^{-\lambda x}-\dfrac1\lambda e^{-\lambda x}$.`,
          String.raw`Evaluate between VaR and infinity. The upper limit contributes 0 because $xe^{-\lambda x}\to0$. The lower limit gives $e^{-\lambda\mathrm{VaR}}\left(\mathrm{VaR}+\dfrac1\lambda\right)=0.05\times(5.9915+2)$. Divide by $0.05$: $\mathrm{ES}=5.9915+2=7.9915$ million USD.`,
          String.raw`The result $\mathrm{ES}=\mathrm{VaR}+1/\lambda$ reflects the memoryless property of the exponential: given you are past the VaR, the excess loss is again exponential with mean $1/\lambda=2$. ES exceeds VaR because VaR is the entry point of the tail and ES averages over the whole tail, including its far end. VaR is silent about how bad the tail is; ES is not.`
        ],
        result: "Median loss $1.386$, 95% VaR $5.99$ and 95% ES $7.99$ million USD. Regulators moved from VaR to ES (Basel FRTB) precisely because ES sees the shape of the tail, and the calculation above is the model-based version of that average."
      },
      {
        tag: "Real world · machine learning evaluation",
        title: "ROC AUC is an integral, and trapezoids underestimate concave curves",
        problem: String.raw`A fraud model's true ROC curve is $\mathrm{TPR}=\sqrt{\mathrm{FPR}}$. The evaluation harness only records the operating points at FPR $=0,\ 0.1,\ 0.3,\ 1$, with TPR $=0,\ 0.3162,\ 0.5477,\ 1$. Compute the exact AUC by integration, then the trapezoid estimate from the four points, and explain the gap.`,
        steps: [
          String.raw`The area under the curve is $\mathrm{AUC}=\int_0^1\sqrt x\,dx$. An antiderivative of $x^{1/2}$ is $\tfrac23x^{3/2}$, so by the fundamental theorem $\mathrm{AUC}=\tfrac23(1)-\tfrac23(0)=0.6667$.`,
          String.raw`Trapezoid rule on each interval: area $=\text{width}\times\text{average of the two heights}$. Interval $[0,0.1]$: $0.1\times(0+0.3162)/2=0.01581$.`,
          String.raw`Interval $[0.1,0.3]$: $0.2\times(0.3162+0.5477)/2=0.08640$. Interval $[0.3,1]$: $0.7\times(0.5477+1)/2=0.54170$.`,
          String.raw`Sum: $0.01581+0.08640+0.54170=0.64391$. The estimate is $0.6439$ against the exact $0.6667$, an underestimate of $0.0228$, or $3.4\%$.`,
          "Why it underestimates: the curve is concave, so every chord lies below the curve. The error is largest on the wide last interval $[0.3,1]$, where the curve bends the most. In practice sklearn computes AUC with exactly this trapezoid rule over the observed thresholds, so a coarse set of thresholds biases AUC low for concave ROC curves, and the bias vanishes as the grid gets finer."
        ],
        result: "Exact AUC $=2/3$ versus the trapezoid estimate $0.6439$. When comparing models by AUC, use the same threshold grid for both, and report the integration method, otherwise differences of a few thousandths may just be discretization error."
      }
    ],
    takeaway: "A density height is not a probability; probability is the accumulated area across the interval.",
    practice: [
      {
        tag: "Interview · quant risk",
        title: "Mean and tail of an exponential waiting time by integration",
        question: String.raw`The time between trades in an illiquid bond is exponential with rate $\lambda=2$ per minute, density $2e^{-2t}$. Compute the probability of waiting more than 1 minute, the mean waiting time by integration by parts, and the probability of waiting more than 1.5 minutes given you have already waited 0.5 minutes.`,
        hint: String.raw`The tail integral is $\int_a^\infty\lambda e^{-\lambda t}dt=e^{-\lambda a}$. For the mean, use $\int_0^\infty te^{-\lambda t}dt=1/\lambda^2$ via integration by parts.`,
        answer: [
          String.raw`$P(T>1)=\int_1^\infty2e^{-2t}dt=\Big[-e^{-2t}\Big]_1^\infty=0-(-e^{-2})=e^{-2}=0.1353$, so about 13.5% of gaps between trades exceed one minute.`,
          String.raw`Mean: $E[T]=\int_0^\infty t\cdot2e^{-2t}dt$. Integration by parts with $u=t$, $dv=2e^{-2t}dt$ gives $\Big[-te^{-2t}\Big]_0^\infty+\int_0^\infty e^{-2t}dt=0+\dfrac12=0.5$ minutes.`,
          String.raw`Conditional probability: $P(T>1.5\mid T>0.5)=\dfrac{P(T>1.5)}{P(T>0.5)}=\dfrac{e^{-3}}{e^{-1}}=e^{-2}=0.1353$.`,
          "This equals $P(T>1)$: the exponential is memoryless, the waiting time already spent gives no information. In a trading context it is the assumption behind a Poisson order-arrival model, and it can be tested by checking whether the hazard rate of real inter-arrival times is constant."
        ]
      },
      {
        tag: "Real world · corporate finance",
        title: "Present value of a continuous cash flow stream",
        question: String.raw`A project pays a continuous dividend stream of 5 million USD per year for 10 years. With continuous discount rate $r=4\%$, compute the present value by integration, and compare with a perpetuity paying the same rate forever. What fraction of the perpetuity value is the 10-year stream worth?`,
        hint: String.raw`PV $=\int_0^T5e^{-rt}dt$. The antiderivative of $e^{-rt}$ is $-e^{-rt}/r$. For the perpetuity let $T\to\infty$.`,
        answer: [
          String.raw`$\mathrm{PV}=\int_0^{10}5e^{-0.04t}dt=5\left[\dfrac{-e^{-0.04t}}{0.04}\right]_0^{10}=\dfrac{5}{0.04}\left(1-e^{-0.4}\right)$.`,
          String.raw`$e^{-0.4}=0.67032$, so $1-e^{-0.4}=0.32968$ and $\mathrm{PV}=125\times0.32968=41.21$ million USD.`,
          String.raw`Perpetuity: let $T\to\infty$, so $e^{-rT}\to0$ and $\mathrm{PV}=5/0.04=125$ million USD.`,
          String.raw`The 10-year stream is worth $41.21/125=33\%$ of the perpetuity. Equivalently, the cash flows after year 10 are worth $e^{-0.4}=67\%$ of the perpetuity, since the tail is a perpetuity discounted back 10 years. Total payouts are only 50 million USD, but the discounted value of the first decade is 41.2.`,
          "The same integral, with $r$ replaced by the discount-plus-growth rate, is the Gordon growth model that underlies terminal values in a DCF."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Fundamental theorem with variable limits, and an improper integral trap",
        question: String.raw`Let $G(x)=\int_x^{x^2}e^{-t^2}\,dt$. Find $G'(x)$ and evaluate it at $x=1$, then confirm numerically with a difference quotient. Also explain what goes wrong if someone writes $\int_{-1}^{1}x^{-2}\,dx=\left[-x^{-1}\right]_{-1}^{1}=-2$.`,
        hint: String.raw`Use the fundamental theorem with the chain rule on the upper limit: $\frac{d}{dx}\int_{a(x)}^{b(x)}f(t)dt=f(b)b'-f(a)a'$. The integrand $x^{-2}$ is unbounded at 0.`,
        answer: [
          String.raw`With $a(x)=x$ and $b(x)=x^2$: $G'(x)=e^{-(x^2)^2}\cdot2x-e^{-x^2}\cdot1=2xe^{-x^4}-e^{-x^2}$.`,
          "At $x=1$: $G'(1)=2e^{-1}-e^{-1}=e^{-1}=0.3679$.",
          "Numerical check: $G(1)=0$ because the limits coincide. For $h=10^{-4}$, the difference quotient $(G(1+h)-G(1))/h$ evaluates to about $0.3679$, matching the formula. Always test a derivative formula against a difference quotient before relying on it.",
          String.raw`The trap: $x^{-2}$ is positive everywhere, so its integral over $[-1,1]$ cannot be negative. The fundamental theorem requires an antiderivative continuous on the whole interval, and $-1/x$ blows up at 0. The integral near 0 is $\int_0^1x^{-2}dx=\infty$, so the integral diverges.`,
          String.raw`The same care is needed in machine learning when integrals of densities or KL terms involve $\log$ or reciprocals that blow up at a boundary: check integrability before applying antiderivative formulas.`
        ]
      }
    ]
  },
  "c:numerical-differentiation": {
    intro: "If you can evaluate a function but do not know its derivative, use finite differences, slopes formed from nearby evaluations. A centered slope uses values on both sides so the leading error cancels for smooth functions.",
    formula: String.raw`D_+f(x)=\frac{f(x+h)-f(x)}{h},\qquad D_0f(x)=\frac{f(x+h)-f(x-h)}{2h},\qquad \text{smooth-case errors: }O(h),\ O(h^2).`,
    examples: [
      {
        tag: "Interview · machine learning engineering",
        title: "Gradient checking: forward versus centered differences and the optimal step size",
        problem: String.raw`You are asked to unit-test a hand-written backprop by comparing with finite differences. For $f(x)=e^x$ at $x=1$ (true derivative $e=2.718281828\ldots$), analyze the error of forward and centered differences, explain why shrinking $h$ eventually makes things worse, and choose $h$ in double precision.`,
        steps: [
          String.raw`Taylor expand: $f(x+h)=f+hf'+\tfrac{h^2}{2}f''+\tfrac{h^3}{6}f'''+\cdots$. The forward difference $\dfrac{f(x+h)-f(x)}{h}=f'+\tfrac h2f''+\cdots$ has truncation error $\approx\tfrac h2f''$, first order in $h$. Subtracting $f(x-h)$ from $f(x+h)$ cancels the even terms, so the centered difference $\dfrac{f(x+h)-f(x-h)}{2h}=f'+\tfrac{h^2}{6}f'''+\cdots$ has error second order in $h$.`,
          String.raw`Numbers at $h=10^{-5}$: the forward error is about $\tfrac h2e=1.359\times10^{-5}$. The centered error is about $\tfrac{h^2}6e=4.5\times10^{-11}$, measured $5.9\times10^{-11}$ once rounding is included. Centered differences are about five orders of magnitude better at the same step.`,
          String.raw`Now shrink $h$ further. Rounding error: each function value has relative error near $\varepsilon\approx1.1\times10^{-16}$, and the subtraction divides that error by $h$, so rounding error scales like $\varepsilon|f|/h$. The total error is truncation plus rounding, giving a U-shaped curve.`,
          String.raw`Measured centered errors for $e^x$ at $x=1$: $5.9\times10^{-11}$ at $h=10^{-5}$ and $10^{-7}$, but $-6.6\times10^{-9}$ at $h=10^{-9}$ and $1.0\times10^{-5}$ at $h=10^{-11}$. The forward errors are $2.2\times10^{-7}$ at $h=10^{-9}$ and $3.3\times10^{-5}$ at $h=10^{-11}$, so at very small $h$ both blow up.`,
          String.raw`Balance the two terms. Forward: $\tfrac h2f''\approx\varepsilon f/h$ gives $h\approx\sqrt\varepsilon\approx1.5\times10^{-8}$. Centered: $\tfrac{h^2}{6}f'''\approx\varepsilon f/h$ gives $h\approx\varepsilon^{1/3}\approx6\times10^{-6}$. So use centered differences with $h\approx10^{-5}$ to $10^{-6}$ in float64, and compare with a relative tolerance near $10^{-7}$ rather than demanding equality.`
        ],
        result: String.raw`Use a centered difference with $h\approx10^{-5}$ for gradient checks in float64: it reaches about $10^{-10}$ accuracy. Smaller steps lose accuracy to rounding, and in float32 (precision about $10^{-7}$) the best step is around $10^{-2}$ with accuracy near $10^{-5}$ at best.`
      },
      {
        tag: "Real world · derivatives pricing",
        title: "Bump-and-reprice Greeks: finite-difference delta and gamma",
        problem: String.raw`A pricing library only exposes a price function $V(S)$ (a black box, perhaps a Monte Carlo or PDE engine). For a call with $S=100$, $K=100$, $T=0.25$, $\sigma=20\%$, $r=0$, estimate delta and gamma by bumping the spot by $h=1$, and compare with the analytic values $0.51994$ and $0.039844$.`,
        steps: [
          String.raw`Price three scenarios with the same engine: $V(99)$, $V(100)=3.9878$, $V(101)$. The centered delta is $$\Delta\approx\dfrac{V(101)-V(99)}{2h},$$ which has error of order $h^2V'''/6$, because the even terms cancel.`,
          String.raw`The gamma is a second difference: $$\Gamma\approx\dfrac{V(101)-2V(100)+V(99)}{h^2}.$$ Adding the Taylor expansions at $\pm h$ gives $V(S+h)+V(S-h)-2V(S)=h^2V''+\tfrac{h^4}{12}V''''+\cdots$, so the error is again second order.`,
          String.raw`With $h=1$ the bumped delta is $0.51984$ against the analytic $0.51994$, an error of $10^{-4}$, and the bumped gamma is $0.039812$ against $0.039844$, an error of $0.08\%$. Both are accurate enough for hedging.`,
          String.raw`Practical caveat for Monte Carlo engines: use the same random numbers for all bumped prices (common random numbers). Otherwise the noise in each price, divided by $h$ for delta and by $h^2$ for gamma, swamps the signal: with price noise $\sigma_V$ the gamma noise is about $\sqrt6\,\sigma_V/h^2$.`,
          "Choose $h$ as a balance: large enough that price noise or rounding does not dominate, small enough that truncation error (which grows like $h^2$) is small. For payoffs with kinks (digital options), the bump must be wider than the kink-smoothing scale or the Greeks will be wild."
        ],
        result: String.raw`Bump-and-reprice gives delta $0.5198$ and gamma $0.03981$, within $0.02\%$ and $0.08\%$ of the analytic values. It is the universal fallback when no closed form exists, with the step size and common random numbers being the two things that make it work.`
      }
    ],
    takeaway: "Making the step extremely small can erase the difference between rounded function values; a symmetric estimate can also hide a corner.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Predicting the error of a centered difference",
        question: String.raw`Estimate $f'(1)$ for $f(x)=\sin x$ using the centered difference with $h=0.1$. Compute the estimate, the actual error against $\cos1=0.540302$, and the predicted error $-\tfrac{h^2}{6}f'''(1)$. What happens to the error if $h$ is halved?`,
        hint: String.raw`$\sin1=0.841471$ and $\sin0.9=0.783327$, $\sin1.1=0.891207$. Note $f'''=-\cos x$.`,
        answer: [
          String.raw`Estimate: $\dfrac{\sin1.1-\sin0.9}{0.2}=\dfrac{0.891207-0.783327}{0.2}=0.539402$.`,
          "Actual error: $0.539402-0.540302=-0.000900$.",
          String.raw`Predicted: the Taylor expansion says the estimate equals $f'+\tfrac{h^2}{6}f'''$. With $f'''(1)=-\cos1=-0.5403$ this is $\tfrac{0.01}{6}(-0.5403)=-0.000900$. The prediction matches the measured error to the digits shown.`,
          "Halving $h$ to $0.05$ scales the error by $(1/2)^2=1/4$, to about $-0.000225$. This factor of 4 is how you verify the order of a scheme numerically: halve $h$ and see how the error shrinks.",
          String.raw`The same experiment with a forward difference would give an error near $-\tfrac h2\sin1=-0.042$, about 47 times larger, which is why centered differences are preferred when the extra evaluation is affordable.`
        ]
      },
      {
        tag: "Real world · deep learning frameworks",
        title: "Gradient checking in float32: why the best step is surprisingly large",
        question: String.raw`You gradient-check a float32 layer, mimicked here by $f(x)=\tanh x$ at $x=0.5$, where $f'(0.5)=1-\tanh^20.5=0.78645$. Centered-difference errors observed in float32 are about $-9.4\times10^{-4}$ at $h=0.1$, $-7.7\times10^{-6}$ at $0.01$, $5.7\times10^{-6}$ at $10^{-3}$, $1.8\times10^{-4}$ at $10^{-4}$ and $1.8\times10^{-2}$ at $10^{-6}$. Explain the pattern and choose $h$.`,
        hint: String.raw`Float32 has about 7 significant digits, so $\varepsilon\approx6\times10^{-8}$. Rounding error scales like $\varepsilon/h$ and truncation like $h^2$.`,
        answer: [
          String.raw`Truncation error of the centered difference is $\tfrac{h^2}6f'''$. For $\tanh$ at 0.5, $f'''=(1-t^2)(6t^2-2)=-0.565$ with $t=\tanh0.5$, so the truncation error is about $-0.094h^2$. This matches the measured $-9.4\times10^{-4}$ at $h=0.1$, and it falls by a factor of 100 for each tenfold reduction in $h$.`,
          String.raw`Rounding error: each function value carries relative error near $6\times10^{-8}$, so the difference quotient has error about $\varepsilon f/h$. At $h=10^{-6}$ this is $6\times10^{-8}\times0.46/10^{-6}\approx3\times10^{-2}$, consistent with the observed $1.8\times10^{-2}$. At $h=10^{-4}$ the rounding term is about $3\times10^{-4}$, consistent with $1.8\times10^{-4}$.`,
          String.raw`The two terms cross where $\tfrac{h^2}{6}|f'''|\approx\varepsilon|f|/h$,           which gives $h\approx(6\varepsilon|f|/|f'''|)^{1/3}\approx0.007$ in float32. The observed error at $h=0.01$ is only $7.7\times10^{-6}$, and the minimum lies near $0.005$, where the error is about $2\times10^{-7}$.`,
          String.raw`Choose $h\approx5\times10^{-3}$ to $10^{-2}$ in float32, or, much better, run gradient checks in float64 where $h\approx10^{-5}$ gives errors near $10^{-10}$. Test with relative error $|g_{\text{fd}}-g|/\max(|g_{\text{fd}}|,|g|)$ and accept values below about $10^{-4}$ in float32 and $10^{-7}$ in float64.`
        ]
      },
      {
        tag: "Interview · scientific computing",
        title: "Complex-step differentiation: no subtraction, no cancellation",
        question: String.raw`Show that $f'(x)\approx\operatorname{Im}f(x+ih)/h$ for a real-analytic $f$, apply it to $f(x)=e^x$ at $x=1$ with $h=10^{-20}$, and compare it with a forward difference at $h=10^{-8}$. Why can $h$ be that tiny?`,
        hint: String.raw`Expand $f(x+ih)=f(x)+ihf'(x)-\tfrac{h^2}{2}f''(x)-\cdots$ and take the imaginary part.`,
        answer: [
          String.raw`Expansion: $f(x+ih)=f(x)+ihf'(x)-\tfrac{h^2}2f''(x)-i\tfrac{h^3}6f'''(x)+\cdots$. The imaginary part is $hf'(x)-\tfrac{h^3}6f'''+\cdots$, so $\operatorname{Im}f(x+ih)/h=f'(x)-\tfrac{h^2}{6}f'''(x)+\cdots$, a second-order error with no subtraction anywhere.`,
          String.raw`For $e^x$ at 1 with $h=10^{-20}$: $e^{1+ih}=e(\cos h+i\sin h)$, so the imaginary part over $h$ is $e\sin h/h=2.718281828459045\ldots$, which equals $e$ to all printed digits. The truncation error is $h^2/6\sim10^{-41}$, far below machine precision.`,
          String.raw`The forward difference at $h=10^{-8}$ has error $-6.6\times10^{-9}$ in a typical run, which is only 8 or 9 correct digits, as predicted by the rounding-versus-truncation balance.`,
          "The step can be tiny because the derivative information sits in the imaginary part, which is never combined with a nearly equal real number, so there is no cancellation. The cost: the function must accept complex arguments, which excludes functions using abs, comparisons, or non-analytic operations without care. Automatic differentiation gets the same accuracy for general code, which is why frameworks use it."
        ]
      }
    ]
  },
  "c:convex-and-concave-functions-in-1d": {
    intro: "For a convex function, the straight segment joining two graph points lies on or above the function between them. A concave function reverses that rule. When two derivatives exist on an interval, a nonnegative second derivative tests convexity by showing that slopes never decrease.",
    formula: String.raw`f((1-t)x+ty)\le(1-t)f(x)+tf(y)\quad(0\le t\le1),\qquad f''\ge0\ \Longrightarrow\ f\text{ convex on an interval}.`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Jensen's inequality: why options have value and why diversification matters",
        problem: String.raw`A stock is worth 80 or 120 with equal probability, so its mean price is 100. An interviewer asks: "A call struck at 100 has payoff $\max(S-100,0)$. Compare the expected payoff with the payoff at the expected price, and use that to explain why volatility has value to option holders. Then do the same for $\ln$ and for $x^2$."`,
        steps: [
          String.raw`Jensen's inequality: if $f$ is convex, then $E[f(X)]\ge f(E[X])$; if $f$ is concave the inequality reverses. A function is convex when its second derivative is nonnegative, or when every chord lies above the graph.`,
          String.raw`The call payoff $\max(S-100,0)$ is convex, with a kink at the strike. Expected payoff: $0.5\times\max(80-100,0)+0.5\times\max(120-100,0)=0.5\times0+0.5\times20=10$. Payoff at the mean price: $\max(100-100,0)=0$. So $10\ge0$, as Jensen predicts.`,
          "Interpretation: the holder keeps the upside and walks away from the downside. A convex payoff gains more from up moves than it loses from down moves, so more dispersion in $S$ raises the value. That is why option prices increase with volatility (positive vega) and why a long option is \"long gamma\".",
          String.raw`For the concave $\ln$: take $X\in\{50,150\}$, mean 100. $E\ln X=0.5(\ln50+\ln150)=0.5(3.9120+5.0106)=4.4613$, while $\ln100=4.6052$. The gap is $0.1438$: for concave utility, a gamble is worth less than its mean. This is the volatility drag from Taylor expansion, and the reason a risk-averse investor pays for insurance.`,
          String.raw`For $x^2$: $E[X^2]=0.5(2500+22500)=12500$ and $(EX)^2=10000$. The gap is $2500$, which is exactly $\operatorname{Var}(X)=50^2$. Indeed $E[X^2]-(EX)^2=\operatorname{Var}(X)\ge0$ is Jensen's inequality for $x^2$.`
        ],
        result: String.raw`Convex payoffs gain from randomness (call: $10$ versus $0$), concave ones lose from it ($\ln$: gap $0.144$), and for $x^2$ the gap is the variance. Jensen's inequality is the single most reusable convexity fact in quant interviews.`
      },
      {
        tag: "Real world · machine learning",
        title: "Logistic loss is convex, but with separable data the minimum runs off to infinity",
        problem: String.raw`A logistic regression has one feature and two training points: $x=-1$ with label $-1$ and $x=+1$ with label $+1$. The loss for weight $w$ is $L(w)=2\ln\left(1+e^{-w}\right)$. Show it is convex, find the minimizer, then add the L2 penalty $0.05w^2$ and find the new minimizer and loss.`,
        steps: [
          String.raw`Differentiate: $L'(w)=\dfrac{-2e^{-w}}{1+e^{-w}}=-2\sigma(-w)=-\dfrac{2}{1+e^{w}}$. This is negative for every $w$, so $L$ is strictly decreasing.`,
          String.raw`Second derivative: $L''(w)=2\sigma(w)\bigl(1-\sigma(w)\bigr)>0$ for all $w$, with a maximum of $0.5$ at $w=0$. So $L$ is strictly convex, but it is not strongly convex: the curvature decays like $e^{-|w|}$ in the tails.`,
          String.raw`Because $L'<0$ everywhere, there is no stationary point. As $w\to\infty$, $L(w)\to0$ without ever reaching it: the infimum is not attained. Gradient descent keeps growing $\|w\|$ forever, at only a logarithmic rate. That is what happens in practice on separable data: the classifier gets steadily more confident and the weights diverge.`,
          String.raw`Add the penalty: $R(w)=2\ln(1+e^{-w})+0.05w^2$. Now $R''(w)=L''(w)+0.1\ge0.1$, so $R$ is strongly convex and has exactly one minimizer. Setting $R'(w)=-\dfrac{2}{1+e^{w}}+0.1w=0$ gives $0.1w=\dfrac{2}{1+e^w}$.`,
          String.raw`Solve numerically. At $w=2$: right side is $2/8.389=0.2384$ against $0.2$, so $R'<0$. At $w=2.2$: $2/10.025=0.1995$ against $0.22$, so $R'>0$. Refining gives $w^*=2.128$, where both sides equal $0.2128$. The loss there is $2\ln(1+e^{-2.128})+0.05(2.128)^2=0.2250+0.2264=0.4514$.`
        ],
        result: String.raw`Without regularization the logistic loss on separable data is convex but has no minimizer. With L2 regularization the loss is strongly convex and has a unique minimizer $w^*\approx2.13$ with loss $0.451$. Convexity guarantees gradient descent finds it, and regularization guarantees it exists.`
      }
    ],
    takeaway: "The second derivative need not be strictly positive to get convexity. A convex function can even have a corner, as absolute value does.",
    practice: [
      {
        tag: "Interview · machine learning engineering",
        title: "Checking convexity with the second derivative",
        question: String.raw`Decide where each function is convex: (a) $x^4$ on $\mathbb R$, (b) $x^3$ on $[0,\infty)$ and on $\mathbb R$, (c) $\ln(1+e^x)$ (softplus), (d) $xe^x$. Give the second derivative and the region of convexity in each case.`,
        hint: String.raw`A twice-differentiable function is convex on an interval exactly when $f''\ge0$ throughout that interval.`,
        answer: [
          String.raw`(a) $f''=12x^2\ge0$ for all $x$, so $x^4$ is convex on $\mathbb R$. It is convex even though $f''(0)=0$, and strictly convex since $f''$ vanishes at only one point.`,
          String.raw`(b) $f''=6x$ is nonnegative on $[0,\infty)$, so $x^3$ is convex there, but negative for $x<0$, so it is not convex on $\mathbb R$: it is concave on $(-\infty,0]$ with an inflection point at 0.`,
          String.raw`(c) Softplus: $f'=\sigma(x)$ and $f''=\sigma(x)(1-\sigma(x))>0$. It is strictly convex everywhere, a smooth version of ReLU, which is why it appears in convex losses.`,
          String.raw`(d) $f'=(x+1)e^x$ and $f''=(x+2)e^x$. This is nonnegative exactly for $x\ge-2$, so $xe^x$ is convex on $[-2,\infty)$ and concave to the left of $-2$.`,
          String.raw`Rule of thumb: sums of convex functions and positive multiples of convex functions are convex, and a maximum of convex functions is convex. That is why hinge loss, $\max(0,1-yz)$, and the log-sum-exp used in softmax cross-entropy are convex in the scores.`
        ]
      },
      {
        tag: "Real world · execution trading",
        title: "Convex market impact: why large orders are sliced",
        question: "A trader must buy $Q=10{,}000$ shares. Executing $q$ shares in one slice costs $kq^2$ in impact, with $k=10^{-5}$ USD per share squared. Compute the cost of one slice and of 4 equal slices, derive the cost of $n$ equal slices, and use convexity to explain why equal slices are optimal.",
        hint: String.raw`With $n$ slices of size $Q/n$ the cost is $n\cdot k(Q/n)^2$. Jensen's inequality applied to $q^2$ shows equal slices minimize the sum of squares.`,
        answer: [
          String.raw`One slice: $kQ^2=10^{-5}\times10^8=1000$ USD.`,
          String.raw`Four slices of 2500 shares: each costs $10^{-5}\times2500^2=62.5$ USD, so the total is $4\times62.5=250$ USD, one quarter of the single-slice cost.`,
          String.raw`General case: $n\cdot k(Q/n)^2=kQ^2/n$. The cost falls like $1/n$, so splitting into 10 slices gives 100 USD.`,
          String.raw`Why equal slices are best: for a convex cost $c(q)=kq^2$ with total fixed at $Q$, Jensen's inequality gives $\frac1n\sum c(q_i)\ge c\left(\frac1n\sum q_i\right)=c(Q/n)$, with equality only when all slices are equal.`,
          "Real execution does not reduce cost to zero by slicing: spreading trades over time exposes you to price risk and alpha decay. Almgren-Chriss optimal execution balances the impact cost, which falls as $1/n$, against the price-risk cost, which rises with $n$, and the balance gives a finite optimal speed."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Local minima of convex versus nonconvex functions",
        question: String.raw`Prove that for a convex function on $\mathbb R$ any local minimum is a global minimum. Then show that $f(x)=x^4-2x^2+0.5x$ is not convex by locating two different local minima and comparing their values. What does this imply for gradient descent started at $x_0=1$ versus $x_0=-1$?`,
        hint: "Suppose $a$ is a local minimum but $f(b)<f(a)$, and consider points on the chord from $a$ to $b$. For the second part solve $f'(x)=4x^3-4x+0.5=0$ numerically.",
        answer: [
          String.raw`Suppose $a$ is a local minimum and $f(b)<f(a)$ for some $b$. For $t\in(0,1)$ convexity gives $f((1-t)a+tb)\le(1-t)f(a)+tf(b)<f(a)$. Taking $t$ small, these points are as close to $a$ as we like yet have strictly smaller value, contradicting that $a$ is a local minimum. Hence no such $b$ exists.`,
          "For the nonconvex example: $f'(x)=4x^3-4x+0.5$ has three real roots, near $x=-1.0575$, $0.1270$ and $0.9304$. The middle one is a local maximum, since $f''(x)=12x^2-4$ is negative at $0.127$.",
          "Values: $f(-1.0575)=1.2506-2.2366-0.5288=-1.5148$ and $f(0.9304)=0.7494-1.7313+0.4652=-0.5167$. Both are local minima ($f''>0$ there) with different values, so $f$ cannot be convex.",
          "Gradient descent started at $x_0=1$ slides into the shallow minimum at $0.9304$ with loss $-0.517$, while starting at $x_0=-1$ reaches the deeper one at $-1.0575$ with loss $-1.515$. The final answer depends on the initialization, and a local minimum is not guaranteed to be global.",
          "This contrast is the reason convex objectives (linear and logistic regression, SVMs, LASSO) are reliable, while neural-network losses are nonconvex and rely on random restarts, good initialization, and noise from SGD to find good minima."
        ]
      }
    ]
  },
  "c:functions-of-several-variables-and-level-sets": {
    intro: "A function can consume an ordered list of inputs and return one number. For two inputs, imagine the output as height over a map. A level set or contour is the collection of input locations at the same height.",
    formula: String.raw`\mathcal C_c=\{(x,y)\in\mathbb R^2:f(x,y)=c\},\qquad x^2+4y^2=c\ \Longrightarrow\ \frac{x^2}{c}+\frac{y^2}{c/4}=1\ (c>0).`,
    visual: {kind:"plot",x:"x",y:"y",series:[{label:"Loss 1",points:[[-1,0],[-0.7071,0.3536],[0,0.5],[0.7071,0.3536],[1,0],[0.7071,-0.3536],[0,-0.5],[-0.7071,-0.3536],[-1,0]]},{label:"Loss 4",points:[[-2,0],[-1.4142,0.7071],[0,1],[1.4142,0.7071],[2,0],[1.4142,-0.7071],[0,-1],[-1.4142,-0.7071],[-2,0]]}],caption:"Two nested contours of one quadratic loss, sampled along each ellipse."},
    examples: [
      {
        tag: "Interview · quant research",
        title: "Read the 10% volatility contour of a two-asset portfolio",
        problem: String.raw`Two assets have volatilities 20% and 10% and correlation 0.5, so $\Sigma=\begin{pmatrix}0.04&0.01\\0.01&0.01\end{pmatrix}$. An interviewer asks: "Describe the set of weights $(w_1,w_2)$ whose portfolio volatility is exactly 10%. Where does it cross the axes, how long are its principal axes, and what does the shape tell you about diversification?"`,
        steps: [
          String.raw`Portfolio variance is a function of two inputs: $f(w)=w^\top\Sigma w=0.04w_1^2+0.02w_1w_2+0.01w_2^2$. A volatility of 10% means variance $0.01$, so the set we want is the level set $f(w)=0.01$. Because $\Sigma$ is positive definite, $f$ is a bowl and its level sets for $c>0$ are nested ellipses.`,
          String.raw`Axis crossings: with $w_2=0$ we get $0.04w_1^2=0.01$, so $w_1=\pm0.5$. With $w_1=0$ we get $0.01w_2^2=0.01$, so $w_2=\pm1$. Sanity check: 50% in an asset with 20% volatility, or 100% in the asset with 10% volatility, both give 10%.`,
          String.raw`Principal axes: the eigenvalues of $\Sigma$ are $\lambda_1\approx0.00697$ and $\lambda_2\approx0.04303$. For $w^\top\Sigma w=c$ the semi-axis along an eigenvector is $\sqrt{c/\lambda}$, giving $\sqrt{0.01/0.00697}\approx1.198$ along $(0.290,-0.957)$ and $\sqrt{0.01/0.04303}\approx0.482$ along $(0.957,0.290)$.`,
          "Interpretation: the long axis is a long-short direction (long asset 1, short asset 2). Positively correlated assets partly cancel in that direction, so large positions are needed to reach 10% volatility. The short axis is the \"same-way\" direction, where risk accumulates fastest.",
          String.raw`Area check: the ellipse area is $\pi c/\sqrt{\det\Sigma}=\pi(0.01)/\sqrt{0.0003}\approx1.814$, and $\pi\cdot1.198\cdot0.482\approx1.814$ agrees. A test point $w=(0.3,0.5)$ gives $0.0036+0.0030+0.0025=0.0091<0.01$, so it lies inside the contour (volatility about 9.54%).`
        ],
        result: String.raw`The 10% volatility contour is a thin tilted ellipse with intercepts $(\pm0.5,0)$ and $(0,\pm1)$ and semi-axes about 1.198 and 0.482. A risk limit is therefore a region in weight space, not a per-asset cap: hedged long-short books can hold very large gross positions inside the same volatility budget, which is exactly why desks limit portfolio variance rather than notional.`
      },
      {
        tag: "Real world · ML training",
        title: "Why unscaled features give elongated loss contours and slow gradient descent",
        problem: String.raw`A linear model has two uncorrelated, centered features: one standardized (variance 1) and one measured in units that make its standard deviation 100. The training loss is $L(w)=\tfrac12\left(w_1^2+10^4w_2^2\right)$. Describe the contours, and estimate how many gradient descent steps are needed to shrink the error by a factor of 1000 before and after standardizing.`,
        steps: [
          String.raw`The contour $L=c$ is $\dfrac{w_1^2}{2c}+\dfrac{w_2^2}{2c/10^4}=1$, an axis-aligned ellipse with semi-axes $\sqrt{2c}$ and $\sqrt{2c}/100$. For $c=0.5$ that is 1 and 0.01: a ratio of 100 to 1, so the valley is a long thin canyon.`,
          String.raw`The gradient is $(w_1,\,10^4w_2)$, so a step of size $\eta$ updates $w_1\leftarrow(1-\eta)w_1$ and $w_2\leftarrow(1-10^4\eta)w_2$. Stability in the steep coordinate needs $|1-10^4\eta|<1$, that is $\eta<2\times10^{-4}$.`,
          String.raw`The best fixed step balances the two multipliers: $\eta=2/(10^4+1)\approx1.9998\times10^{-4}$. Both coordinates then contract by $(\kappa-1)/(\kappa+1)=9999/10001\approx0.9998$ per step, where $\kappa=10^4$ is the ratio of curvatures.`,
          String.raw`To shrink the error by 1000 we need $0.9998^k\le10^{-3}$, so $k\ge\ln(10^{-3})/\ln(0.9998)\approx34{,}539$ steps.`,
          String.raw`After standardizing the second feature its curvature becomes 1, the contours become circles, $\kappa=1$, and the choice $\eta=1$ lands on the minimum in a single step for this quadratic.`
        ],
        result: String.raw`Elongated contours with aspect ratio 100 give curvature ratio $\kappa=10^4$ and roughly 34,500 steps to gain three digits, versus one step after standardization. Level-set shape is the geometric picture of conditioning, which is why feature scaling, normalization layers and preconditioned optimizers such as Adam matter in practice.`
      }
    ],
    takeaway: "A contour plots input coordinates, not output versus input. Changing the level changes the set of inputs that are plotted.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Maximize a product on a budget line using level sets",
        question: String.raw`A trader splits a budget of 10 units between two legs, $x+y=10$ with $x,y\ge0$, and the payoff is $f(x,y)=xy$. Without calculus on the constraint, use the level sets of $f$ to find the maximizing split. Then explain what the level curve $xy=24$ does to the budget line.`,
        hint: "Level curves of xy are hyperbolas. Raise c until the curve just touches the line, and use the fact that at a touching point the gradient of f is parallel to the line's normal.",
        answer: [
          "The level set $xy=c$ is a hyperbola branch in the positive quadrant. Larger $c$ means a curve farther from the axes. The best split is the largest $c$ whose level curve still meets the line $x+y=10$.",
          String.raw`At the last touching point the curve and the line are tangent, so their normals are parallel. The gradient of $f$ is $(y,x)$ and the line's normal is $(1,1)$, so $(y,x)=\lambda(1,1)$ forces $x=y=5$ and $f=25$.`,
          String.raw`Check by substitution: on the line $xy=x(10-x)=25-(x-5)^2\le25$, with equality only at $x=5$. The curve $xy=25$ meets the line in a double root, which is what tangency means algebraically.`,
          "For $xy=24$ the equation $x(10-x)=24$ has roots $x=4$ and $x=6$, so the curve crosses the line at $(4,6)$ and $(6,4)$ and the segment between them has $f>24$. A level curve that cuts the line twice is not yet at the optimum.",
          "Trap: tangency is a first-order condition. Here it is a maximum because $f$ restricted to the line is a downward parabola, so check the second-order behavior or the endpoints, where the payoff is 0."
        ]
      },
      {
        tag: "Real world · classification",
        title: "Where are the 0.5 and 0.9 probability contours of a logistic model?",
        question: "A logistic regression uses logit $z=2x_1-x_2-3$. Describe the contours of predicted probability, find the line where $p=0.9$ and how far it sits from the decision boundary $p=0.5$, and explain what happens to that distance if all weights are doubled.",
        hint: String.raw`Level sets of a linear function are parallel lines. The distance between $a^\top x=c_1$ and $a^\top x=c_2$ is $|c_1-c_2|/\|a\|$.`,
        answer: [
          String.raw`Since $p=\sigma(z)$ is monotone in $z$, each probability contour is a level set of $z$, which is a line. All contours are parallel with normal $w=(2,-1)$, and $\|w\|=\sqrt5\approx2.236$.`,
          String.raw`The boundary $p=0.5$ is $z=0$, that is $2x_1-x_2=3$. The contour $p=0.9$ needs $z=\ln(0.9/0.1)=\ln9\approx2.197$, that is $2x_1-x_2=5.197$.`,
          String.raw`The distance between the lines is $2.197/\sqrt5\approx0.983$ feature units. Check with the point $(3,1)$: $z=6-1-3=2$, $p=\sigma(2)\approx0.881$, and its distance to the boundary is $2/\sqrt5\approx0.894=z/\|w\|$.`,
          "Doubling all weights and the bias keeps the decision boundary but halves the distance to the 0.9 contour, about 0.491. The model becomes more confident at the same location, which is why confidence and calibration depend on the scale of $w$, not just its direction."
        ]
      },
      {
        tag: "Interview · ML research",
        title: "When are the level sets of a quadratic form ellipses?",
        question: String.raw`For $f(x)=x^\top Ax$ with $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, find the semi-axes and area of the contour $f=6$. Then explain what the contours look like if $A$ is indefinite, and if $A$ is positive semidefinite but singular, and why that matters for optimization.`,
        hint: String.raw`Diagonalize $A$. In the eigenbasis $f=\lambda_1u_1^2+\lambda_2u_2^2$, so the semi-axis along each eigenvector is $\sqrt{c/\lambda}$.`,
        answer: [
          String.raw`The eigenvalues are $\lambda=1$ (eigenvector $(1,-1)/\sqrt2$) and $\lambda=3$ (eigenvector $(1,1)/\sqrt2$). For $c=6$ the semi-axes are $\sqrt{6/1}\approx2.449$ and $\sqrt{6/3}\approx1.414$.`,
          String.raw`Check on the axes: the point $(1,1)$ gives $2+2+2=6$ and has length $\sqrt2\approx1.414$. The point $(\sqrt3,-\sqrt3)$ gives $6-6+6=6$ and has length $\sqrt6\approx2.449$. The area is $\pi c/\sqrt{\det A}=6\pi/\sqrt3\approx10.88$.`,
          String.raw`Indefinite $A$, such as $\operatorname{diag}(1,-1)$ with $c=1$: the contour $x^2-y^2=1$ is a hyperbola, which is unbounded. Along the asymptotes $f$ stays near 0, and $f$ is unbounded below, so the stationary point at the origin is a saddle rather than a minimum.`,
          String.raw`Singular positive semidefinite $A$, such as $\operatorname{diag}(1,0)$: the contour $x^2=c$ is a pair of parallel lines, so sublevel sets are unbounded slabs. This is exactly the flat valley created by collinear features in least squares, where minimizers are not unique.`,
          "Takeaway: sublevel sets are bounded ellipsoids if and only if the matrix is positive definite, and the aspect ratio of the ellipsoid is the square root of the condition number."
        ]
      }
    ]
  },
  "c:partial-derivatives": {
    intro: "A partial derivative measures the rate from changing just one coordinate. Freeze all the other inputs and apply ordinary one-variable differentiation along that coordinate line.",
    formula: String.raw`\partial_x f(a,b)=\lim_{h\to0}\frac{f(a+h,b)-f(a,b)}{h},\qquad \partial_y f(a,b)=\lim_{h\to0}\frac{f(a,b+h)-f(a,b)}{h}.`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Compute option delta and vega as partial derivatives and hedge a book",
        problem: String.raw`A European call has spot $S=100$, strike $K=100$, maturity $T=1$ year, rate $r=5\%$ and volatility $\sigma=20\%$. Its Black-Scholes price is about 10.45. Using partial derivatives, estimate the change in price if spot rises by 1, and separately if implied volatility rises by one point. How many shares hedge 10,000 contracts of 100 shares each?`,
        steps: [
          String.raw`Compute the inputs: $d_1=\dfrac{\ln(S/K)+(r+\sigma^2/2)T}{\sigma\sqrt T}=\dfrac{0+0.05+0.02}{0.2}=0.35$ and $d_2=d_1-\sigma\sqrt T=0.15$. The price is $C=S\,N(d_1)-Ke^{-rT}N(d_2)$.`,
          String.raw`Delta is the partial derivative with respect to $S$ with $K,T,r,\sigma$ frozen. The terms that come from differentiating $d_1$ and $d_2$ cancel because $S\varphi(d_1)=Ke^{-rT}\varphi(d_2)$, leaving $\Delta=\partial C/\partial S=N(d_1)=N(0.35)\approx0.6368$.`,
          String.raw`Vega is the partial derivative with respect to $\sigma$: $\mathcal V=\partial C/\partial\sigma=S\varphi(d_1)\sqrt T=100(0.3752)(1)\approx37.52$ per unit of volatility, which is about 0.375 per volatility point.`,
          String.raw`Validate with finite differences, the standard check for any Greek: bumping $S$ by $\pm10^{-4}$ gives 0.63683 and bumping $\sigma$ gives 37.524, both matching. Full repricing at $S=101$ moves the price by 0.6461 (the gap to 0.6368 is the curvature $\tfrac12\Gamma\approx0.0094$), and at $\sigma=21\%$ by 0.3757 versus 0.3752 predicted.`,
          String.raw`The book is long 10,000 contracts, so the share-equivalent exposure is $10{,}000\times100\times0.6368\approx636{,}800$ shares. Selling that many shares makes the book first-order insensitive to spot.`
        ],
        result: "Delta is 0.637 and vega is 37.5 per unit of volatility, so a spot rise of 1 adds about 0.637 and a one-point volatility rise adds about 0.375 to each option. Sell about 636,800 shares to be delta neutral. A partial derivative only measures one input with the others frozen, so the hedge still carries vega risk, and delta itself changes as spot moves."
      },
      {
        tag: "Real world · pricing analytics",
        title: "Read price and advertising sensitivities from a demand model",
        problem: String.raw`A retailer fits demand $q(p,a)=1000\,p^{-1.5}a^{0.3}$ units, where $p$ is the price in USD and $a$ is advertising spend in thousands of USD. Revenue is $R=pq$. At $p=20$ and $a=50$, find the revenue and both partial derivatives, and decide whether a small price increase or a small advertising increase helps revenue.`,
        steps: [
          String.raw`At $(20,50)$: $q=1000(20)^{-1.5}(50)^{0.3}\approx36.15$ units, so $R=pq\approx723.06$ (in USD).`,
          String.raw`Revenue simplifies to $R=1000\,p^{-0.5}a^{0.3}$. Freezing $a$ gives $\partial R/\partial p=-0.5R/p=-0.5(723.06)/20\approx-18.08$ per USD of price.`,
          String.raw`Freezing $p$ gives $\partial R/\partial a=0.3R/a=0.3(723.06)/50\approx4.338$ per thousand USD of advertising. A finite-difference check on $p$ gives $-18.0766$ against the analytic $-18.0766$.`,
          String.raw`The exponents are elasticities, that is partial derivatives of logs: $\partial\ln q/\partial\ln p=-1.5$ and $\partial\ln q/\partial\ln a=0.3$. Because $|-1.5|>1$ demand is elastic, so raising price loses more units than the extra margin gains, and revenue exponent $-0.5<0$ confirms it.`,
          String.raw`Linear predictions are good for small moves: raising price from 20 to 21 changes revenue by $-17.43$ versus the linear $-18.08$, and raising ads from 50 to 51 changes it by $+4.31$ versus $+4.34$. In percentage terms a 1% price rise costs about $0.5\%\times723\approx3.6$ and a 1% ad increase adds about $0.3\%\times723\approx2.2$.`
        ],
        result: "Do not raise price: the revenue slope is about $-18.1$ USD per USD of price. Extra advertising is worth about 4.34 USD of revenue per extra thousand USD spent, so it pays only if the marginal revenue is worth more than the marginal cost after accounting for the product margin. Partial derivatives answer \"what if one lever moves\"; a joint decision needs the cost side as well."
      }
    ],
    takeaway: "Hold the other coordinates fixed only for a partial derivative. When several inputs depend on the same control, use the chain rule to combine their effects.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Partial derivatives of log-sum-exp are softmax probabilities",
        question: String.raw`Let $f(x,y)=\ln(e^x+e^y)$. Compute both partial derivatives at $(1,0)$, show that they always sum to 1, and bound $f$ between $\max(x,y)$ and $\max(x,y)+\ln2$. Why does this function appear in machine learning?`,
        hint: "Differentiate the log using the chain rule, then notice that each partial is a fraction of the denominator.",
        answer: [
          String.raw`By the chain rule $\partial_x f=\dfrac{e^x}{e^x+e^y}=\sigma(x-y)$ and $\partial_y f=\dfrac{e^y}{e^x+e^y}=\sigma(y-x)$. At $(1,0)$ the first is $\dfrac{e}{e+1}\approx0.7311$ and the second is $0.2689$.`,
          String.raw`The two fractions share a denominator and their numerators add to it, so the partials sum to 1. Equivalently $f(x+c,y+c)=f(x,y)+c$, and differentiating in $c$ gives $\partial_xf+\partial_yf=1$.`,
          String.raw`Bounds: $f(1,0)=\ln(e+1)\approx1.3133$, between $\max=1$ and $1+\ln2\approx1.693$. In general $e^{\max}\le e^x+e^y\le2e^{\max}$, so $\max\le f\le\max+\ln2$.`,
          "This is the smooth maximum used for softmax normalization and cross-entropy. Its gradient is the softmax probability vector, which is why a classifier's loss gradient with respect to logits is simply probabilities minus targets."
        ]
      },
      {
        tag: "Real world · ML training",
        title: "Two partial derivatives, one gradient step of a line fit",
        question: String.raw`Fit $\hat y=wx+b$ to the points $(1,2),(2,3),(3,5)$ with loss $L=\tfrac1{2n}\sum_i(wx_i+b-y_i)^2$. At $(w,b)=(1,0)$ compute $\partial L/\partial w$ and $\partial L/\partial b$, take one step with learning rate 0.1, and check that the loss fell. Why is the first partial larger?`,
        hint: "Each partial is the average of the residual times the derivative of the prediction with respect to that parameter: $x_i$ for $w$, and 1 for $b$.",
        answer: [
          "The residuals $wx_i+b-y_i$ are $(-1,-1,-2)$ and the loss is $(1+1+4)/6=1$.",
          String.raw`$\partial L/\partial w=\tfrac13[(-1)(1)+(-1)(2)+(-2)(3)]=-3$ and $\partial L/\partial b=\tfrac13(-1-1-2)=-1.333$. Both are negative, so increasing the parameters lowers the loss.`,
          String.raw`The step gives $w=1-0.1(-3)=1.3$ and $b=0-0.1(-1.333)=0.1333$. The new residuals are $(-0.567,-0.267,-0.967)$ and the loss is $\approx0.2211$, a large drop from 1.`,
          "The $w$ partial is larger because $x$ takes values up to 3, so each residual is amplified by its feature. Features on bigger scales produce bigger gradient components, which is the root cause of ill-conditioning when features are not standardized."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Mixed partials need not commute without continuity",
        question: String.raw`Let $f(x,y)=\dfrac{xy(x^2-y^2)}{x^2+y^2}$ for $(x,y)\ne(0,0)$ and $f(0,0)=0$. Compute $f_x(0,y)$ and $f_y(x,0)$ from the definition, then the two mixed partials $\partial_y\partial_xf$ and $\partial_x\partial_yf$ at the origin. What condition fails?`,
        hint: String.raw`Use $\partial_xf(0,y)=\lim_{h\to0}f(h,y)/h$ for fixed $y\ne0$, and the same idea for the other partial. Then differentiate those results at 0.`,
        answer: [
          String.raw`For fixed $y\ne0$: $f(h,y)/h=\dfrac{y(h^2-y^2)}{h^2+y^2}\to-y$ as $h\to0$. So $f_x(0,y)=-y$, and at $y=0$ it is $0$ too, consistent with the formula.`,
          String.raw`For fixed $x\ne0$: $f(x,h)/h=\dfrac{x(x^2-h^2)}{x^2+h^2}\to x$, so $f_y(x,0)=x$.`,
          String.raw`Differentiate $f_x(0,y)=-y$ in $y$ to get $\partial_y\partial_xf(0,0)=-1$. Differentiate $f_y(x,0)=x$ in $x$ to get $\partial_x\partial_yf(0,0)=+1$. The two mixed partials disagree.`,
          "Schwarz's (Clairaut's) theorem requires the second partials to be continuous near the point. Here they are bounded but not continuous at the origin, so symmetry of the Hessian is not guaranteed.",
          "Practical consequence: the Hessian is symmetric for every $C^2$ loss used in machine learning, but non-smooth pieces such as ReLU kinks or max operators can break the assumptions, so code that relies on symmetry should be validated."
        ]
      }
    ]
  },
  "c:the-gradient-and-steepest-ascent": {
    intro: "The gradient stacks the partial derivatives into a vector. At a differentiable point it gives the direction that increases the function fastest per unit of Euclidean distance. A level curve has no change along its tangent, so a nonzero gradient points across it at a right angle.",
    formula: String.raw`\nabla f=(\partial_1 f,\ldots,\partial_n f)^\top,\qquad \max_{\|u\|_2=1}\nabla f^\top u=\|\nabla f\|_2.`,
    visual: {kind:"plot",x:"x",y:"y",series:[{label:"Level x squared + y squared = 1",points:[[-1,0],[-0.7071,0.7071],[0,1],[0.7071,0.7071],[1,0],[0.7071,-0.7071],[0,-1],[-0.7071,-0.7071],[-1,0]]},{label:"Outward gradient direction at (1,0)",points:[[1,0],[2,0]]},{label:"Tangent at (1,0)",points:[[1,-0.7],[1,0.7]]}],caption:"The gradient direction is perpendicular to the tangent of this level curve."},
    examples: [
      {
        tag: "Interview · AI research",
        title: "Steepest ascent depends on the norm: L2, L1 and sign gradients",
        problem: String.raw`For $f(x,y)=x^2+10y^2$ at $(1,1)$, an interviewer asks you to prove that the gradient is the steepest ascent direction, give the direction and rate under the Euclidean norm, then say what the best unit step is if the budget is measured in the $\ell_\infty$ norm (as in FGSM adversarial attacks) or the $\ell_1$ norm.`,
        steps: [
          String.raw`The gradient is $g=(2x,20y)=(2,20)$. For a unit step $u$ the first-order change rate is $g^\top u$. By Cauchy-Schwarz $g^\top u\le\|g\|_2\|u\|_2$, with equality only when $u=g/\|g\|_2$.`,
          String.raw`Here $\|g\|_2=\sqrt{4+400}\approx20.10$, so the Euclidean steepest ascent direction is $(0.0995,\,0.9950)$ and the rate is 20.10 per unit length. Almost all of the step goes to the steep coordinate $y$.`,
          String.raw`Under $\|u\|_\infty\le1$ the maximizer of $g^\top u=2u_1+20u_2$ is $u=\operatorname{sign}(g)=(1,1)$ and the rate is $\|g\|_1=22$ (Hölder duality: the dual of $\ell_\infty$ is $\ell_1$). This is the FGSM direction: every pixel moves by the same amount.`,
          String.raw`Under $\|u\|_1\le1$ the best choice puts all budget on the largest-magnitude coordinate, $u=(0,1)$, with rate $\|g\|_\infty=20$. That is the greedy coordinate step.`,
          String.raw`Check with the exact function: moving to $(1.1,1.1)$ raises $f$ from 11 to $13.31$, an increase of $2.31$, close to the predicted $0.1\times22=2.2$. The small gap is the curvature term, which is why gradient-based attacks use small steps or iterate.`
        ],
        result: String.raw`The gradient is steepest only relative to the Euclidean norm: rate $\|g\|_2\approx20.10$ along $g/\|g\|_2$. Changing the geometry changes the best direction: sign gradient for $\ell_\infty$ (rate 22) and a single coordinate for $\ell_1$ (rate 20). This is why FGSM, signSGD-style updates and coordinate descent differ from plain gradient ascent.`
      },
      {
        tag: "Real world · portfolio risk",
        title: "Marginal contribution to risk is the gradient of portfolio volatility",
        problem: "A portfolio holds 60% in asset A (volatility 20%) and 40% in asset B (volatility 10%) with correlation 0.5. A risk manager asks: how much does portfolio volatility respond to a small increase in each weight, what share of risk does each asset contribute, and what happens if 1% of capital moves from B to A?",
        steps: [
          String.raw`The covariance matrix is $\Sigma=\begin{pmatrix}0.04&0.01\\0.01&0.01\end{pmatrix}$. With $w=(0.6,0.4)$: $\sigma^2=w^\top\Sigma w=0.0208$, so $\sigma\approx14.42\%$.`,
          String.raw`Because $\sigma=\sqrt{w^\top\Sigma w}$, the chain rule gives the gradient $\nabla_w\sigma=\dfrac{\Sigma w}{\sigma}$. Compute $\Sigma w=(0.028,\,0.010)$, so $\nabla\sigma\approx(0.1942,\,0.0693)$: the marginal contributions to risk.`,
          String.raw`Risk is homogeneous of degree 1 in the weights, so Euler's theorem gives $\sum_iw_i\,\partial\sigma/\partial w_i=\sigma$. The contributions are $0.6(0.1942)=0.1165$ and $0.4(0.0693)=0.0277$, which sum to $0.1442$, as they must.`,
          String.raw`In percentage terms A contributes $80.8\%$ of risk and B $19.2\%$ even though capital is split 60/40. A finite-difference gradient (bumping each weight by $10^{-6}$) returns $0.19415$ and $0.06934$, matching.`,
          String.raw`Moving 1% of capital from B to A changes the weights by $(+0.01,-0.01)$, so $\Delta\sigma\approx\nabla\sigma\cdot(0.01,-0.01)=(0.1942-0.0693)(0.01)\approx0.00125$, an increase of about 12.5 basis points of volatility.`
        ],
        result: String.raw`The gradient $\Sigma w/\sigma=(0.194,0.069)$ ranks the levers: adding to A raises risk about 2.8 times faster than adding to B. Asset A drives 81% of risk despite a 60% weight, and shifting 1% of capital to A adds roughly 0.125 percentage points of volatility. Risk budgeting and risk-parity portfolios use exactly this decomposition.`
      }
    ],
    takeaway: "The gradient is a local direction, not a destination. Near a zero gradient there is no preferred steepest direction at first order.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Tangent line to a level curve from the gradient",
        question: "The point $(2,1)$ lies on the ellipse $x^2+4y^2=8$. Find the equation of the tangent line there, the unit direction of steepest ascent, and verify that the line touches the ellipse only once.",
        hint: "The gradient of the defining function is perpendicular to the level curve, so the tangent line is the set of points whose displacement from (2,1) is orthogonal to the gradient.",
        answer: [
          String.raw`Let $f=x^2+4y^2$. Then $\nabla f=(2x,8y)=(4,8)$ at $(2,1)$, and $f(2,1)=4+4=8$ confirms the point is on the curve.`,
          String.raw`The tangent line satisfies $\nabla f\cdot(x-2,y-1)=0$, that is $4(x-2)+8(y-1)=0$, which simplifies to $x+2y=4$.`,
          String.raw`The steepest ascent direction is $(4,8)/\|(4,8)\|=(1,2)/\sqrt5\approx(0.447,0.894)$, perpendicular to the tangent direction $(2,-1)/\sqrt5$.`,
          "Verify tangency: substitute $x=4-2y$ into the ellipse: $(4-2y)^2+4y^2=16-16y+8y^2=8$, which gives $8y^2-16y+8=0$, so $(y-1)^2=0$. A double root means the line touches the ellipse at one point only.",
          "Trap: do not solve for $y(x)$ and differentiate at points where the tangent is vertical. The gradient method works everywhere the gradient is nonzero."
        ]
      },
      {
        tag: "Real world · computer vision",
        title: "Edge strength and direction from image gradients",
        question: "At a pixel the intensity of the left and right neighbors is 20 and 100, and the neighbor above and below is 30 and 70 (rows increase downward). Using central differences, find the gradient, its magnitude and angle, and say whether it is an edge for a threshold of 30. How does pixel noise of standard deviation 5 affect the estimate?",
        hint: "Central difference is (right - left)/2 horizontally and (below - above)/2 vertically. The edge itself runs perpendicular to the gradient.",
        answer: [
          "$G_x=(100-20)/2=40$ and $G_y=(70-30)/2=20$, so the gradient is $(40,20)$ intensity units per pixel.",
          String.raw`The magnitude is $\sqrt{40^2+20^2}\approx44.7$ and the angle is $\arctan(20/40)\approx26.6^\circ$ (measured with $y$ pointing down). Since $44.7>30$, the pixel is declared an edge.`,
          "The edge direction is perpendicular to the gradient, along $(-20,40)$ up to normalization. Non-maximum suppression compares this pixel with neighbors along the gradient direction to keep only thin ridges of $|G|$.",
          String.raw`Noise: each central difference is $(a-b)/2$ with independent noise, so its standard deviation is $5\sqrt2/2\approx3.54$ per component. Differentiation amplifies high-frequency noise, so detectors smooth the image first (Gaussian derivative filters, as in Canny).`
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Gradient flow trajectories are not straight lines",
        question: String.raw`Continuous steepest ascent follows $\dot x=\nabla f(x)$. For $f(x,y)=x^2+4y^2$ starting at $(1,0.1)$, solve for the path, show that it is a curve $y=Cx^4$, find where it crosses $x=2$, and explain why the path crosses every level curve at a right angle.`,
        hint: "The two coordinates decouple: each is an exponential. Eliminate time by dividing the two equations.",
        answer: [
          String.raw`The gradient is $(2x,8y)$, so $\dot x=2x$ and $\dot y=8y$. Hence $x=x_0e^{2t}$ and $y=y_0e^{8t}$ with $x_0=1,\ y_0=0.1$.`,
          String.raw`Eliminate $t$: $\dfrac{dy}{dx}=\dfrac{8y}{2x}=\dfrac{4y}{x}$, which integrates to $y=Cx^4$. The initial point gives $C=0.1$, so $y=0.1x^4$.`,
          "At $x=2$, $y=0.1(16)=1.6$. The path bends sharply toward the steep $y$ direction because the steep coordinate grows at rate 8 versus 2.",
          String.raw`The path's tangent is $(\dot x,\dot y)=\nabla f$, and the gradient is normal to level curves, so the path crosses each contour at a right angle. Along it $\dfrac{df}{dt}=\|\nabla f\|^2>0$; at the start this is $4+0.64=4.64$.`,
          "This is the continuous limit of gradient ascent. Discrete steps on elongated contours overshoot across the canyon, which is why the zigzag appears and why conditioning matters."
        ]
      }
    ]
  },
  "c:directional-derivatives": {
    intro: "A directional derivative asks how fast a function changes as you move in a chosen direction. Work with a unit vector to measure rate per unit distance; otherwise you are measuring rate for a path that may travel faster or slower.",
    formula: String.raw`D_u f(x)=\left.\frac{d}{dt}f(x+tu)\right|_{t=0}=\nabla f(x)^\top u,\qquad \|u\|_2=1\quad(f\text{ differentiable}).`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Exact line search along the negative gradient for a quadratic loss",
        problem: String.raw`A model has loss $f(w)=\tfrac12w^\top Aw-b^\top w$ with $A=\begin{pmatrix}4&1\\1&2\end{pmatrix}$ and $b=(1,1)$. Starting at $w=0$ you step along $d=-\nabla f(0)$. Find the directional derivative there, the best step length $t^*$ along $d$, and the loss at that point. What goes wrong with a step of 1?`,
        steps: [
          String.raw`At $w=0$ the gradient is $\nabla f(0)=-b=(-1,-1)$, so $d=(1,1)$. The slope of the loss along $d$ at $t=0$ is $\nabla f^\top d=-2$ per unit of $t$, or $-2/\|d\|=-\sqrt2\approx-1.414$ per unit distance when $d$ is normalized.`,
          String.raw`Restrict to the line: $\varphi(t)=f(td)=\tfrac12t^2\,d^\top Ad-t\,b^\top d$. Compute $d^\top Ad=4+2\cdot1+2=8$ and $b^\top d=2$, so $\varphi(t)=4t^2-2t$.`,
          String.raw`The minimum satisfies $\varphi'(t)=8t-2=0$, so $t^*=0.25$ and $\varphi(t^*)=0.25-0.5=-0.25$. In general $t^*=-\dfrac{\nabla f^\top d}{d^\top Ad}$, the ratio of slope to curvature along the direction.`,
          "Check optimality: the new gradient is $A(0.25d)-b=(1.25,0.75)-(1,1)=(0.25,-0.25)$, and its dot product with $d$ is $0$. Exact line search always ends where the new gradient is orthogonal to the old direction, which causes the zigzag of steepest descent.",
          String.raw`A step of $t=1$ gives $\varphi(1)=2>0=f(0)$, so the loss is worse than where we started. The step is more than twice the optimal one, and any $t>0.5$ makes $\varphi(t)>0$.`
        ],
        result: "The slope along $d$ is $-2$, the optimal step is $t^*=1/4$ and the loss falls to $-0.25$. A step of 1 overshoots into a region of higher loss. The key formula is slope divided by directional curvature, which is why the learning rate must shrink when the loss curves sharply along the direction of travel."
      },
      {
        tag: "Real world · LLM training",
        title: "Interpolating between two checkpoints: good direction, bad destination",
        problem: String.raw`A fine-tuned checkpoint $\theta_1$ differs from the base weights $\theta_0$ by $\Delta=\theta_1-\theta_0=(1,2)$ in a toy two-parameter model. At $\theta_0$ the gradient is $g=(0.5,-1)$ and the Hessian is $\operatorname{diag}(2,6)$. A teammate proposes averaging the checkpoints ($\alpha=0.5$). Use the directional derivative and curvature along $\Delta$ to say what happens to the loss.`,
        steps: [
          String.raw`Define $\varphi(\alpha)=L(\theta_0+\alpha\Delta)$. The directional derivative at $\alpha=0$ is $g^\top\Delta=0.5(1)+(-1)(2)=-1.5$. It is negative, so moving toward $\theta_1$ initially lowers the loss.`,
          String.raw`Curvature along the direction is $\Delta^\top H\Delta=2(1)^2+6(2)^2=26$. With a quadratic model, $\varphi(\alpha)=\varphi(0)-1.5\alpha+13\alpha^2$.`,
          String.raw`The best interpolation coefficient is $\alpha^*=1.5/26\approx0.0577$ with an improvement of $1.5^2/(2\cdot26)\approx0.0433$. The loss returns to its starting value at $\alpha=1.5/13\approx0.1154$ and rises beyond that.`,
          String.raw`At the proposed midpoint $\alpha=0.5$: $-0.75+13(0.25)=+2.5$, so the loss is worse by 2.5. At the endpoint $\alpha=1$: $-1.5+13=+11.5$.`,
          String.raw`The direction is a descent direction locally, but the quadratic model says it is only trustworthy for a short distance. Large curvature along $\Delta$ means the checkpoint sits across a ridge: the slope is mild (1.5) while the curvature term grows as $13\alpha^2$, so it overtakes the linear gain after a small fraction of the path.`
        ],
        result: String.raw`Locally the direction helps (slope $-1.5$), but with curvature 26 the useful range is $0<\alpha<0.115$, best near $\alpha\approx0.058$, and plain averaging at $\alpha=0.5$ raises the loss by 2.5. Directional derivative plus directional curvature tells you both the direction and how far to trust it. Real model merging works only when the loss along the path stays low (linear mode connectivity), which should be measured rather than assumed.`
      }
    ],
    takeaway: "Normalize a direction for a per-distance rate, but do not normalize a velocity when the question asks for a per-time rate.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Directional derivative of a three-variable payoff, and the normalization trap",
        question: "A payoff is $f(x,y,z)=xyz$. At $(1,2,3)$, compute the directional derivative toward $(1,1,1)$ and toward the origin. Verify the origin direction using a one-variable restriction along the ray.",
        hint: String.raw`Normalize the direction first. For the ray to the origin, restrict to $s\mapsto f(s(1,2,3))$ and convert the rate in $s$ to a rate per unit length.`,
        answer: [
          "The gradient is $(yz,xz,xy)=(6,3,2)$ at $(1,2,3)$.",
          String.raw`Toward $(1,1,1)$ the unit vector is $(1,1,1)/\sqrt3$, so $D_uf=(6+3+2)/\sqrt3=11/\sqrt3\approx6.351$. The trap is to use the unnormalized $(1,1,1)$ and report 11, which measures rate per unit of $t$ for a path moving at speed $\sqrt3$.`,
          String.raw`Toward the origin the unit vector is $-(1,2,3)/\sqrt{14}$, so $D_uf=-(6+6+6)/\sqrt{14}=-18/\sqrt{14}\approx-4.811$.`,
          String.raw`Check: along the ray $f(s(1,2,3))=6s^3$, whose derivative at $s=1$ is 18 per unit of $s$. One unit of $s$ is a distance $\sqrt{14}$, so the rate per unit distance is $18/\sqrt{14}$. Moving toward the origin reverses the sign.`
        ]
      },
      {
        tag: "Real world · ML engineering",
        title: "Directional gradient checks in a model with a million parameters",
        question: "You must verify a hand-written backward pass for a model with $n=10^6$ parameters. A full coordinate-by-coordinate finite-difference check needs $2n$ evaluations. Explain a check using a random unit direction $u$, what it costs, how to interpret the relative error, and when it can fail.",
        hint: String.raw`Compare $g^\top u$ with $\big(f(\theta+\varepsilon u)-f(\theta-\varepsilon u)\big)/(2\varepsilon)$, and think about the size of the error vector's component along $u$.`,
        answer: [
          String.raw`The directional derivative along unit $u$ is $g^\top u$. A central difference estimates it as $\dfrac{f(\theta+\varepsilon u)-f(\theta-\varepsilon u)}{2\varepsilon}$ with error $O(\varepsilon^2)$. It costs 2 forward evaluations instead of $2\times10^6$.`,
          String.raw`If the analytic gradient has error vector $e$, the check measures $e^\top u$. For a random unit $u$, both $|g^\top u|$ and $|e^\top u|$ are typically about their norms divided by $\sqrt n=10^3$, so the relative error is about $\|e\|/\|g\|$, independent of $n$. A bug that corrupts 1% of the gradient norm shows up as a relative error near $10^{-2}$.`,
          String.raw`Use float64 and $\varepsilon\approx10^{-6}$ to $10^{-5}$: float32 carries about 7 digits, so differences of nearby losses would be pure rounding noise.`,
          "Failure modes: one direction can be nearly orthogonal to $e$ by chance, so repeat with 3 to 5 directions. Kinks (ReLU at 0, max-pooling ties) make the central difference wrong even when the code is right. Also test layer by layer if you need to localize a bug, since a single combined number does not say which layer is wrong."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "All directional derivatives exist, yet the function is not differentiable",
        question: String.raw`Let $f(x,y)=\dfrac{x^2y}{x^2+y^2}$ with $f(0,0)=0$. Show that every directional derivative at the origin exists, compute $D_uf(0,0)$ for $u=(1,1)/\sqrt2$, compare with $\nabla f(0,0)\cdot u$, and conclude what this says about the formula $D_uf=\nabla f\cdot u$.`,
        hint: "Write $f(tu)$ for a unit vector $u=(u_1,u_2)$ and take the limit directly from the definition. Compute the two partial derivatives separately.",
        answer: [
          String.raw`For unit $u$: $f(tu)=\dfrac{t^3u_1^2u_2}{t^2}=t\,u_1^2u_2$, so $D_uf(0,0)=\lim_{t\to0}f(tu)/t=u_1^2u_2$. Every directional derivative exists.`,
          String.raw`The partials are the directional derivatives along the axes: $f(x,0)=0$ and $f(0,y)=0$, so $\nabla f(0,0)=(0,0)$ and $\nabla f\cdot u=0$ for every $u$.`,
          String.raw`For $u=(1,1)/\sqrt2$: $D_uf=(1/2)(1/\sqrt2)\approx0.354\ne0$. The dot-product formula fails.`,
          String.raw`The map $u\mapsto u_1^2u_2$ is not linear in $u$, which is exactly what differentiability would require. So $f$ is continuous (since $|f|\le|y|$) but not differentiable at the origin.`,
          String.raw`Lesson: the formula $D_uf=\nabla f\cdot u$ needs differentiability, for example continuous partial derivatives in a neighborhood. Existence of all directional derivatives is not enough. Piecewise-defined activations can have this kind of behavior at kinks.`
        ]
      }
    ]
  },
  "c:the-multivariable-chain-rule": {
    intro: "Several intermediate values can depend on the same input. To differentiate a final output, multiply local rates along each path and add the results. A Jacobian is the matrix of those local rates, with a row for each output and a column for each input.",
    formula: String.raw`J_{F\circ G}(x)=J_F(G(x))J_G(x),\qquad \nabla_x L(G(x))=J_G(x)^\top\nabla_z L(z)\big|_{z=G(x)}.`,
    visual: {kind:"flow",steps:["Input t","Build a from t","Mix a into z","Turn z into loss"],caption:"Moving forward computes values. To differentiate, multiply along each path from input to loss and add across paths."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Backpropagate through a two-layer tanh network with the multivariable chain rule",
        problem: String.raw`A network computes $z=Wx$, $a=\tanh z$, $\hat y=v^\top a$ and loss $L=\tfrac12(\hat y-y)^2$, with $x=(1,2)$, $W=\begin{pmatrix}0.5&-0.3\\0.2&0.4\end{pmatrix}$, $v=(1,-1)$ and target $y=0.5$. An interviewer asks for $\partial L/\partial W$ in matrix form, with every intermediate value, and how you would verify it.`,
        steps: [
          String.raw`Forward pass: $z=Wx=(0.5-0.6,\ 0.2+0.8)=(-0.1,\ 1.0)$. Then $a=\tanh z\approx(-0.0997,\ 0.7616)$, $\hat y=a_1-a_2\approx-0.8613$, and $L=\tfrac12(-0.8613-0.5)^2\approx0.9265$.`,
          String.raw`The loss depends on $W$ through a chain $W\to z\to a\to\hat y\to L$. Each link contributes a Jacobian, and we multiply them from the output backward: $\dfrac{\partial L}{\partial\hat y}=\hat y-y\approx-1.3613$.`,
          String.raw`Through the dot product $\hat y=v^\top a$ we get $\nabla_aL=(\hat y-y)\,v=(-1.3613,\ 1.3613)$. Through the elementwise tanh the Jacobian is diagonal, so $\nabla_zL=\nabla_aL\odot(1-a^2)$ with $1-a^2\approx(0.9901,\ 0.4200)$, which gives $(-1.3477,\ 0.5717)$.`,
          String.raw`Each $W_{ij}$ affects only $z_i$, by an amount $x_j$, so $\dfrac{\partial L}{\partial W_{ij}}=(\nabla_zL)_i\,x_j$. In matrix form $$\nabla_WL=(\nabla_zL)\,x^\top=\begin{pmatrix}-1.3477&-2.6955\\0.5717&1.1434\end{pmatrix}.$$`,
          String.raw`Verification by central finite differences on each entry (step $10^{-6}$) reproduces these four numbers to six digits. Sanity check on signs: the output is too low ($\hat y<y$), and row 1 of $W$ feeds $a_1$ with weight $+1$ in $\hat y$, so increasing $W_{11}$ should raise $\hat y$ and lower the loss. The gradient entry for that weight is negative, as it should be.`
        ],
        result: String.raw`$\nabla_WL=\begin{pmatrix}-1.348&-2.695\\0.572&1.143\end{pmatrix}$. The general pattern is upstream gradient times local Jacobian at every node, the outer product with the layer input for the weights, and a finite-difference check as the unit test for any new backward code.`
      },
      {
        tag: "Real world · A/B testing",
        title: "Standard error of a ratio metric with the delta method",
        problem: String.raw`An experiment has $n=10{,}000$ users in an arm. Per user, mean clicks are $\bar x=0.2$ and mean impressions are $\bar y=4$, with variances $0.6$ and $9$ and covariance $1.5$ (per-user quantities). The metric is click-through rate $R=\bar x/\bar y$. Find its standard error and a 95% confidence interval, and explain why treating impressions as fixed gives the wrong answer.`,
        steps: [
          String.raw`The metric is a function of two random means: $R=g(\bar x,\bar y)=\bar x/\bar y=0.05$. The multivariable chain rule linearizes it: $R-R_0\approx\nabla g^\top(\bar z-\mu)$, so $\operatorname{Var}(R)\approx\nabla g^\top\,\operatorname{Cov}(\bar z)\,\nabla g$.`,
          String.raw`The gradient is $\nabla g=\left(\dfrac1{\bar y},\ -\dfrac{\bar x}{\bar y^2}\right)=(0.25,\ -0.0125)$. The covariance matrix of the two sample means is the per-user covariance divided by $n$.`,
          "Expand the quadratic form (per-user scale): $0.25^2(0.6)+0.0125^2(9)+2(0.25)(-0.0125)(1.5)=0.0375+0.001406-0.009375=0.029531$.",
          String.raw`Divide by $n$: $\operatorname{Var}(R)\approx2.953\times10^{-6}$, so the standard error is $\approx0.001718$, that is 0.172 percentage points. The 95% interval is $0.05\pm1.96(0.001718)\approx(0.04663,\ 0.05337)$.`,
          String.raw`If impressions were treated as constant, only the first term survives and the standard error becomes $\sqrt{0.0375/10^4}\approx0.001936$, about 12.7% too large here. The cross term matters: clicks and impressions are positively correlated, and that correlation partly cancels in the ratio. With a negative covariance the naive error would be too small.`
        ],
        result: "CTR is 5.00% with standard error about 0.172 points and 95% interval about (4.66%, 5.34%). Using the delta method, a first-order Taylor expansion built from the chain rule, keeps the variance correct for ratio metrics. Ignoring the denominator's variance or covariance miscalibrates p-values and either wastes power or inflates false positives. It needs large $n$ and a denominator mean far from zero."
      }
    ],
    takeaway: "Evaluate each Jacobian at the input of its own function and keep the matrix order; nonlinear local derivatives generally change with that input.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Descent step as a one-variable chain rule: slope, curvature and the right step size",
        question: String.raw`For $f(x,y)=x^2+3y^2$ at $(2,1)$, define $\varphi(t)=f\big((2,1)-t\nabla f\big)$. Use the chain rule to compute $\varphi'(0)$ and $\varphi''(0)$, find the exact line-search step, and test steps $t=0.1,\ 0.2097,\ 0.5$. Why does $t=0.5$ fail?`,
        hint: String.raw`$\varphi'(t)=-\nabla f(x-tg)^\top g$ and $\varphi''=g^\top Hg$. Here $H=\operatorname{diag}(2,6)$ is constant.`,
        answer: [
          String.raw`$\nabla f=(2x,6y)=(4,6)$ and $f(2,1)=7$. The chain rule gives $\varphi'(0)=-\nabla f\cdot g=-\|g\|^2=-(16+36)=-52$.`,
          String.raw`The second derivative is $g^\top Hg=2(16)+6(36)=248$, so $\varphi(t)=7-52t+124t^2$ exactly (the function is quadratic).`,
          String.raw`The minimizer is $t^*=52/248\approx0.2097$ with $\varphi(t^*)=7-52^2/(4\cdot124)\approx1.548$.`,
          String.raw`Test values: $t=0.1$ gives $3.04$, $t=0.2097$ gives $1.548$, $t=0.5$ gives $12.0$. The step $0.5$ is worse than the start (7) because it exceeds the break-even $2\cdot52/248\approx0.419$ along this direction.`,
          "Note the safe global rule is t < 2/L with L = 6 the largest curvature, which gives 0.333. A direction-specific analysis can allow a bit more, but the global bound is what guarantees descent from every point."
        ]
      },
      {
        tag: "Real world · capacity planning",
        title: "Latency sensitivity to server count, and why the derivative lies near a cliff",
        question: String.raw`A service receives $\lambda=900$ requests per second spread over $c$ identical servers, each an M/M/1 queue with service rate $\mu=100$ per second. Mean time in system per server is $W=1/(\mu-\lambda/c)$. Find $dW/dc$ at $c=10$, compare its prediction to the actual change from adding one server, and comment on $c=9$.`,
        hint: String.raw`Write $W=g(h(c))$ with $h=\mu-\lambda/c$ and $g=1/h$, then multiply the two derivatives.`,
        answer: [
          String.raw`At $c=10$: $\lambda/c=90$, $h=10$ and $W=0.1$ s. The derivatives are $h'=\lambda/c^2=9$ and $g'=-1/h^2=-0.01$, so $dW/dc=(-0.01)(9)=-0.09$ s per server.`,
          "Actual change: $c=11$ gives $h=100-81.82=18.18$ and $W=0.055$ s, a change of $-0.045$ s, only half of the derivative's $-0.09$. Because $W$ is convex in $c$, the tangent line overstates the benefit of the first extra server. Two extra servers ($c=12$) give $W=0.04$ s, a change of $-0.06$.",
          String.raw`At $c=9$ the load per server is exactly $\mu$, so $h=0$ and $W$ is infinite. The derivative at $c=10$ says nothing about the cliff 1 server below, because a local linearization cannot see a singularity at finite distance.`,
          "Practice: capacity planners use derivatives for local sensitivity, but size to a utilization target (for example 70% to 75%) with exact queue formulas or load tests, never by extrapolating a slope."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Why the gradient of a scale-invariant loss is orthogonal to the weights",
        question: String.raw`Let $L(x)=-u^\top x/\|x\|$ (negative cosine similarity) with $u=(1,0)$ and $x=(3,4)$. Derive $\nabla_xL$ with the chain rule, evaluate it, show it is orthogonal to $x$, and explain what gradient descent does to $\|x\|$. Why does this matter for normalized networks?`,
        hint: String.raw`Write $L=-u^\top y$ with $y=x/\|x\|$ and use the Jacobian of normalization, $(I-yy^\top)/\|x\|$.`,
        answer: [
          String.raw`The chain rule gives $\nabla_xL=J_y^\top(-u)$ with $J_y=\dfrac{1}{\|x\|}(I-yy^\top)$. So $\nabla_xL=-\dfrac{1}{\|x\|}\big(u-(u^\top y)y\big)$.`,
          String.raw`Numbers: $\|x\|=5$, $y=(0.6,0.8)$, $u^\top y=0.6$, so $u-0.6y=(0.64,-0.48)$ and $\nabla_xL=(-0.128,\ 0.096)$. Finite differences return the same values.`,
          String.raw`Orthogonality: $(I-yy^\top)$ removes the component along $y$, so $x^\top\nabla_xL=3(-0.128)+4(0.096)=0$. This is expected because $L$ does not change when $x$ is scaled.`,
          String.raw`A gradient step $x\leftarrow x-\eta g$ with $g\perp x$ gives $\|x_{\text{new}}\|^2=\|x\|^2+\eta^2\|g\|^2$. With $\eta=1$: $\sqrt{25+0.0256}\approx5.0026$. The norm only grows.`,
          String.raw`In networks with normalization layers, weights before a normalization are scale invariant, so SGD steadily inflates their norm and shrinks the effective learning rate $\eta/\|x\|^2$. This interaction is why weight decay and normalization behave differently from what simple intuition predicts.`
        ]
      }
    ]
  },
  "c:the-jacobian-matrix": {
    intro: "The Jacobian collects the partial derivatives of every output of a vector-valued function. Multiplying it by an input displacement estimates the output displacement. When there are more outputs than inputs it has more rows than columns.",
    formula: String.raw`J_{ij}=\frac{\partial f_i}{\partial x_j},\quad J\in\mathbb R^{m\times n},\qquad p_i=\frac{e^{z_i}}{\sum_k e^{z_k}}\ \Longrightarrow\ J_{ij}=p_i(\delta_{ij}-p_j),\ \delta_{ij}=\begin{cases}1&i=j\\0&i\ne j.\end{cases}`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Prove Box-Muller gives independent normals using the Jacobian determinant",
        problem: String.raw`Let $U_1,U_2$ be independent uniform on $(0,1)$ and define $Z_1=\sqrt{-2\ln U_1}\cos(2\pi U_2)$, $Z_2=\sqrt{-2\ln U_1}\sin(2\pi U_2)$. An interviewer asks you to derive the joint density of $(Z_1,Z_2)$ using the Jacobian and to say what a unit of area in $U$-space becomes when $U_1=0.5$.`,
        steps: [
          String.raw`Split the map in two steps: $(U_1,U_2)\mapsto(R,\Theta)=\big(\sqrt{-2\ln U_1},\,2\pi U_2\big)$ and then the polar map $(R,\Theta)\mapsto(R\cos\Theta,R\sin\Theta)$. The Jacobian of a composition is the product of Jacobians, so determinants multiply.`,
          String.raw`For the polar map, $\partial(z_1,z_2)/\partial(R,\Theta)=\begin{pmatrix}\cos\Theta&-R\sin\Theta\\\sin\Theta&R\cos\Theta\end{pmatrix}$, with determinant $R\cos^2\Theta+R\sin^2\Theta=R$.`,
          String.raw`For the first map the Jacobian is diagonal: $\partial R/\partial U_1=-\dfrac{1}{U_1R}$ and $\partial\Theta/\partial U_2=2\pi$. So the determinant magnitude is $\dfrac{1}{U_1R}\cdot2\pi$.`,
          String.raw`Multiply: $|\det J|=R\cdot\dfrac{2\pi}{U_1R}=\dfrac{2\pi}{U_1}$. The density transforms by dividing by this determinant: $f_Z(z)=f_U\big/|\det J|=\dfrac{U_1}{2\pi}$ since $f_U=1$ on the unit square.`,
          String.raw`Express $U_1$ through $z$: $R^2=-2\ln U_1$ means $U_1=e^{-R^2/2}=e^{-(z_1^2+z_2^2)/2}$. Hence $f_Z(z)=\dfrac{1}{2\pi}e^{-(z_1^2+z_2^2)/2}$, the product of two standard normal densities. The map is one-to-one from the open unit square onto the plane minus a null set, so no sum over preimages is needed.`
        ],
        result: String.raw`$|\det J|=2\pi/U_1$ and $f_Z(z_1,z_2)=\dfrac1{2\pi}e^{-(z_1^2+z_2^2)/2}$, so $Z_1,Z_2$ are independent standard normals. At $U_1=0.5$ the determinant is $4\pi\approx12.57$, so a tiny unit square in $U$-space becomes a region 12.57 times larger in $Z$-space, with density divided by the same factor. The Jacobian determinant is the local volume scaling factor in every change of variables.`
      },
      {
        tag: "Real world · classification",
        title: "How a bump in one logit moves all three softmax probabilities",
        problem: String.raw`A three-class model outputs logits $z=(2,\ 1,\ 0.1)$. A calibration team wants to know how the probabilities respond if the first logit increases by 0.5, and whether the Jacobian of softmax carries any redundancy. Compute the Jacobian, the linear prediction, and compare with the exact result.`,
        steps: [
          String.raw`Softmax gives $p\approx(0.6590,\ 0.2424,\ 0.0986)$. The Jacobian entries are $J_{ij}=p_i(\delta_{ij}-p_j)$, that is $J=\operatorname{diag}(p)-pp^\top$.`,
          String.raw`Numerically $J\approx\begin{pmatrix}0.2247&-0.1598&-0.0650\\-0.1598&0.1837&-0.0239\\-0.0650&-0.0239&0.0889\end{pmatrix}$. Diagonal entries are positive (raising a logit raises its own probability), off-diagonals negative (it steals from the others).`,
          String.raw`Every row sums to zero, because the outputs always sum to 1 and so $\mathbf 1^\top J=0$. By symmetry the columns also sum to zero. So $J\mathbf 1=0$: adding the same constant to all logits changes nothing, and $J$ has rank 2 with eigenvalues $0,\ 0.128,\ 0.369$.`,
          String.raw`Linear prediction for $\Delta z=(0.5,0,0)$: half of the first column, $\Delta p\approx(0.1124,\ -0.0799,\ -0.0325)$. Exact softmax at $z+\Delta z$ gives $(0.1021,\ -0.0726,\ -0.0295)$.`,
          "The linear estimate overshoots by about 10% because the step is not infinitesimal: softmax saturates as $p_1$ grows, so the slope shrinks along the path. Both vectors sum to zero as required."
        ],
        result: String.raw`The Jacobian is $\operatorname{diag}(p)-pp^\top$, with zero row and column sums and rank $K-1$. A 0.5 bump in one logit raises its probability by about 0.10 (linear estimate 0.11) and the other two share the loss. Because of the built-in redundancy, one logit can be fixed to zero with no loss of expressiveness, and sensitivity analyses should work with logit differences.`
      }
    ],
    takeaway: "A vector output does not generally have a single gradient vector. Softmax outputs are coupled: raising one score changes all class probabilities.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Linearize a vector function and read the error",
        question: String.raw`For $F(x,y)=(x e^{y},\ x+y^2)$, compute the Jacobian at $(1,0)$, use it to approximate $F(1.05,-0.1)$, compare with the exact value, and explain the source of the larger error. Is $F$ locally invertible near $(1,0)$?`,
        hint: String.raw`$F(a+d)\approx F(a)+J(a)d$. The error of each component is governed by its own second derivatives.`,
        answer: [
          String.raw`$F(1,0)=(1,1)$ and $J=\begin{pmatrix}e^y&xe^y\\1&2y\end{pmatrix}=\begin{pmatrix}1&1\\1&0\end{pmatrix}$ at $(1,0)$.`,
          String.raw`With $d=(0.05,-0.1)$: $Jd=(0.05-0.1,\ 0.05)=(-0.05,\ 0.05)$ and so $F\approx(0.95,\ 1.05)$.`,
          String.raw`Exact values: $1.05e^{-0.1}\approx0.9501$ and $1.05+0.01=1.06$. The errors are about $0.0001$ and $0.01$.`,
          String.raw`The second component has second derivative $\partial^2/\partial y^2(y^2)=2$, so its error is $\tfrac12(2)(0.1)^2=0.01$, exactly the observed gap. Linearization error scales like $\|d\|^2$ times the curvature of each output.`,
          String.raw`$\det J=-1\ne0$, so by the inverse function theorem $F$ is locally invertible near $(1,0)$ and the inverse has Jacobian $J^{-1}$.`
        ]
      },
      {
        tag: "Real world · robotics",
        title: "Two-link arm: the Jacobian, joint velocities and the singularity",
        question: String.raw`A planar arm has links $l_1=l_2=1$ and tip position $p=(\cos\theta_1+\cos(\theta_1+\theta_2),\ \sin\theta_1+\sin(\theta_1+\theta_2))$. At $\theta=(30^\circ,60^\circ)$, find the Jacobian and its determinant, the joint velocities needed for a tip velocity of $(0.1,0)$, and repeat for $\theta_2=5^\circ$. What happens at $\theta_2=0$?`,
        hint: String.raw`The determinant of this Jacobian is $l_1l_2\sin\theta_2$. Solve $J\dot\theta=v$ for the joint rates.`,
        answer: [
          String.raw`At $(30^\circ,60^\circ)$ the tip is at $(0.866,\ 1.5)$ and $J=\begin{pmatrix}-1.5&-1\\0.866&0\end{pmatrix}$, with $\det J=0.866=\sin60^\circ$.`,
          String.raw`Solving $J\dot\theta=(0.1,0)$ gives $\dot\theta=(0,\ -0.1)$ rad/s: only the elbow moves. The tip speed is 0.1 and the joint speed norm is also 0.1.`,
          String.raw`At $\theta_2=5^\circ$ (arm nearly straight) $\det J=\sin5^\circ\approx0.0872$. The same tip velocity now requires $\dot\theta\approx(0.940,\ -1.934)$ rad/s, a joint speed norm of 2.15, which is 21 times larger.`,
          String.raw`At $\theta_2=0$ the determinant is 0: the arm is fully extended and cannot move its tip along the arm's own direction. The inverse $J^{-1}$ blows up like $1/\sin\theta_2$.`,
          String.raw`Controllers use damped least squares, $J^\top(JJ^\top+\lambda^2I)^{-1}v$, to trade tracking accuracy for bounded joint speeds near singularities.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Log-determinant of an affine coupling layer in a normalizing flow",
        question: String.raw`A flow layer splits $x=(x_a,x_b)$ and sets $y_a=x_a$, $y_b=x_b\odot e^{s(x_a)}+t(x_a)$, where $s,t$ are arbitrary neural networks. Show that the Jacobian is block triangular, find $\log|\det J|$, evaluate it for $s(x_a)=(0.3,-0.1,0.2)$, and compare the cost with a dense $d\times d$ determinant for $d=12{,}288$.`,
        hint: String.raw`Write the four blocks $\partial y_a/\partial x_a$, $\partial y_a/\partial x_b$, $\partial y_b/\partial x_a$, $\partial y_b/\partial x_b$ and see which one is zero.`,
        answer: [
          String.raw`The blocks are $\partial y_a/\partial x_a=I$, $\partial y_a/\partial x_b=0$, $\partial y_b/\partial x_b=\operatorname{diag}(e^{s(x_a)})$, and $\partial y_b/\partial x_a$ is a dense matrix involving the Jacobians of $s$ and $t$. The zero block makes $J$ block lower triangular.`,
          String.raw`The determinant of a block triangular matrix is the product of its diagonal block determinants: $\det J=\det I\cdot\prod_ie^{s_i}=e^{\sum_is_i}$. So $\log|\det J|=\sum_is_i(x_a)$.`,
          String.raw`For $s=(0.3,-0.1,0.2)$: $\log|\det J|=0.4$, and volumes expand by $e^{0.4}\approx1.492$. The dense block never matters, so $s$ and $t$ can be arbitrarily complex networks.`,
          String.raw`Cost: summing $d/2$ numbers is $O(d)$. A dense LU determinant for $d=12{,}288$ (a $64\times64\times3$ image) costs about $\tfrac23d^3\approx1.2\times10^{12}$ operations, which is why coupling and autoregressive layers were invented.`,
          String.raw`Invertibility is also cheap: $x_b=(y_b-t(y_a))\odot e^{-s(y_a)}$. The trade-off is expressiveness per layer, so flows alternate which half is held fixed.`
        ]
      }
    ]
  },
  "c:the-hessian-matrix-and-curvature": {
    intro: "The Hessian records how the gradient changes when each input changes. A diagonal entry measures bending along one coordinate; an off-diagonal entry measures how a slope changes when a different coordinate moves. For a smooth function it is symmetric, and its eigenvectors and eigenvalues are principal directions and their curvatures.",
    formula: String.raw`H_{ij}=\partial_j\partial_i f,\qquad \left.\frac{d^2}{dt^2}f(x+tu)\right|_{t=0}=u^\top H u.`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Hessian of the logistic loss is positive semidefinite and bounds the step size",
        problem: String.raw`For logistic regression with mean loss $\ell(w)=\tfrac1n\sum_i\big[\ln(1+e^{z_i})-y_iz_i\big]$ and $z_i=w^\top x_i$, an interviewer asks: derive the Hessian, show the loss is convex, and compute it at $w=0$ for the rows $x=(1,0),(1,1),(1,2)$ (bias and one feature). What step size is safe?`,
        steps: [
          String.raw`The gradient is $\nabla\ell=\tfrac1nX^\top(p-y)$ with $p_i=\sigma(z_i)$. Differentiating again uses $\partial p_i/\partial w=p_i(1-p_i)x_i$, so $$H=\tfrac1nX^\top S\,X,\qquad S=\operatorname{diag}\big(p_i(1-p_i)\big).$$`,
          String.raw`For any direction $u$: $u^\top Hu=\tfrac1n\sum_ip_i(1-p_i)(x_i^\top u)^2\ge0$. A sum of nonnegative terms means $H\succeq0$ everywhere, so the loss is convex. It is strictly convex when $X$ has full column rank, because every $p_i(1-p_i)>0$.`,
          String.raw`At $w=0$ every $p_i=0.5$, so $S=0.25I$. Then $X^\top X=\begin{pmatrix}3&3\\3&5\end{pmatrix}$ and $H=\dfrac{0.25}{3}X^\top X=\begin{pmatrix}0.25&0.25\\0.25&0.4167\end{pmatrix}$.`,
          String.raw`The eigenvalues are $\lambda_{\min}\approx0.0698$ and $\lambda_{\max}\approx0.5969$, a condition number of about 8.55. The loss bends 8.5 times more sharply along one direction than the other.`,
          String.raw`Since $p(1-p)\le\tfrac14$ for every point, $\lambda_{\max}(H)\le\lambda_{\max}(X^\top X)/(4n)$ for all $w$, which is exactly attained here at $w=0$. Gradient descent is guaranteed to decrease the loss for any step $\eta<2/\lambda_{\max}\approx3.35$, and $\eta=1/\lambda_{\max}\approx1.675$ is the standard safe choice.`
        ],
        result: String.raw`$H=\tfrac1nX^\top\operatorname{diag}(p(1-p))X\succeq0$, so logistic loss is convex, with eigenvalues $0.070$ and $0.597$ at $w=0$ and a safe step $1/\lambda_{\max}\approx1.68$. As the model fits the data and probabilities approach 0 or 1, the diagonal weights shrink and the Hessian flattens, which explains why convergence slows and why separable data has no finite maximum-likelihood solution.`
      },
      {
        tag: "Real world · LLM training",
        title: "Learning-rate limit from sharpness: why training diverges above 2 over lambda-max",
        problem: String.raw`Near a minimum a training loss looks like $\tfrac12(100x^2+y^2)$: sharpness (the top Hessian eigenvalue) is 100 and the flattest direction has curvature 1. A team tries learning rates 0.01, 0.0198 and 0.0205 with plain gradient descent. Predict which converge, how fast, and what this means for learning-rate schedules.`,
        steps: [
          String.raw`The gradient step is $x\leftarrow(1-100\eta)x$ and $y\leftarrow(1-\eta)y$. Each coordinate is multiplied by its own factor, and convergence needs both $|1-100\eta|<1$ and $|1-\eta|<1$, that is $\eta<2/100=0.02$.`,
          String.raw`At $\eta=0.01$ the factors are $0$ and $0.99$. The sharp direction is solved in one step, but $y$ decays slowly: after 100 steps $0.99^{100}\approx0.366$, and reaching $10^{-3}$ takes $\ln(10^{-3})/\ln(0.99)\approx687$ steps.`,
          String.raw`The best fixed rate balances the two factors: $\eta^*=2/(100+1)\approx0.0198$ gives factors $\pm0.98$ for both coordinates and needs about 345 steps for $10^{-3}$, twice as fast as 0.01.`,
          String.raw`At $\eta=0.0205$ the factor on $x$ is $1-2.05=-1.05$. The magnitude grows as $1.05^k$: about 2.65 after 20 steps and about 131 after 100, so training diverges along the sharp direction even though the flat direction is stable.`,
          String.raw`The condition is $\eta<2/\lambda_{\max}$. In large models sharpness changes during training, which is why warmup (start with a small $\eta$ while sharpness is large and unknown), decay, and gradient clipping are standard, and why estimating $\lambda_{\max}$ with Hessian-vector products is a useful diagnostic.`
        ],
        result: String.raw`Rates 0.01 and 0.0198 converge (in about 687 and 345 steps for three digits), while 0.0205 diverges because $0.0205>2/100$. The largest curvature caps the learning rate, while the smallest curvature sets the speed, so the condition number $\kappa=100$ controls how many steps are needed. Reducing $\kappa$ through normalization or preconditioning is worth more than tuning $\eta$.`
      }
    ],
    takeaway: "Positive diagonal entries are not enough to conclude positive curvature in every direction; check eigenvalues or the full directional quadratic form.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "An impossible correlation matrix produces negative variance",
        question: String.raw`Three assets with unit volatility have correlations $\rho_{12}=\rho_{13}=0.9$ and $\rho_{23}=-0.9$. Show that this matrix is not positive semidefinite, find a portfolio with negative variance, and say what the Hessian of the variance tells an optimizer. What is the smallest feasible $\rho_{23}$?`,
        hint: String.raw`Find the smallest eigenvalue of $C$ and use its eigenvector (scaled so the weights sum to 1). For the bound, $\rho_{23}\ge\rho_{12}\rho_{13}-\sqrt{(1-\rho_{12}^2)(1-\rho_{13}^2)}$.`,
        answer: [
          String.raw`The eigenvalues of $C=\begin{pmatrix}1&0.9&0.9\\0.9&1&-0.9\\0.9&-0.9&1\end{pmatrix}$ are $-0.8,\ 1.9,\ 1.9$. A negative eigenvalue means $C$ is not positive semidefinite, so it is not a valid correlation matrix.`,
          String.raw`The eigenvector is proportional to $(-1,1,1)$, whose entries already sum to 1. Compute $Cw=(0.8,-0.8,-0.8)$, so $w^\top Cw=-0.8-0.8-0.8=-2.4$. Long assets 2 and 3 and short asset 1 has negative variance, which is nonsense.`,
          String.raw`The variance's Hessian is $2C$, which is indefinite. An optimizer minimizing $w^\top Cw$ has no minimum, since scaling $w$ makes the variance arbitrarily negative. Solvers return huge leveraged positions or fail outright.`,
          String.raw`Feasibility bound: $\rho_{23}\ge0.81-\sqrt{0.19\cdot0.19}=0.62$. Assigning $-0.9$ contradicts the other two correlations.`,
          "This happens in practice when correlations are estimated pairwise on different samples or stress-tested by hand. Fix it by projecting to the nearest correlation matrix (clip negative eigenvalues and rescale, or use Higham's algorithm) before optimizing."
        ]
      },
      {
        tag: "Real world · model diagnostics",
        title: "Estimate the top Hessian eigenvalue with Hessian-vector products",
        question: String.raw`You cannot store the Hessian of a model with $10^6$ parameters. Show how power iteration finds $\lambda_{\max}$ using only Hessian-vector products. Run it on $H=\begin{pmatrix}3&1\\1&2\end{pmatrix}$ from $v=(1,0)$, giving the first six Rayleigh quotients, and show how a Hessian-vector product is formed from gradients.`,
        hint: String.raw`Iterate $v\leftarrow Hv/\|Hv\|$ and track $v^\top Hv$. A finite difference of gradients, $(\nabla f(x+\varepsilon v)-\nabla f(x-\varepsilon v))/(2\varepsilon)$, gives $Hv$.`,
        answer: [
          String.raw`Size: $10^6\times10^6$ entries is $10^{12}$ numbers, about 4 TB in float32. Power iteration needs only the action $v\mapsto Hv$, which costs about two gradient evaluations.`,
          String.raw`Hessian-vector product: $Hv\approx\dfrac{\nabla f(x+\varepsilon v)-\nabla f(x-\varepsilon v)}{2\varepsilon}$, or exactly by differentiating $\nabla f(x)^\top v$ a second time (double backward). On the example, the finite-difference product at $v=(1,0)$ returns $(3,1)$, the first column of $H$.`,
          String.raw`Rayleigh quotients $v^\top Hv$ for six iterations: $3.000,\ 3.500,\ 3.600,\ 3.615,\ 3.6176,\ 3.6180$. The true value is $(5+\sqrt5)/2\approx3.6180$.`,
          String.raw`The eigenvector error shrinks by $\lambda_2/\lambda_1=1.382/3.618\approx0.382$ per iteration, and the Rayleigh quotient error shrinks by its square, about 0.146. Tens of iterations suffice, a few hundred gradient evaluations for the whole job.`,
          String.raw`Use the estimate to set the learning rate ($\eta<2/\lambda_{\max}$) or to track sharpness during training. Power iteration finds the largest magnitude eigenvalue; to see negative curvature, use Lanczos or shift the matrix.`
        ]
      },
      {
        tag: "Interview · ML research",
        title: "A valley of minima with a zero Hessian eigenvalue, and a saddle at the origin",
        question: "Consider $f(a,b)=(ab-1)^2$, the loss of a two-layer linear network with one weight per layer fitting a target slope of 1. Find all critical points and classify them using the Hessian. What does the zero eigenvalue at $(1,1)$ mean, and what fails for Newton's method?",
        hint: String.raw`The gradient is $2(ab-1)(b,a)$. Either $ab=1$ or both $a,b$ vanish. Compute $H=\begin{pmatrix}2b^2&2(2ab-1)\\2(2ab-1)&2a^2\end{pmatrix}$.`,
        answer: [
          String.raw`Critical points: either $ab=1$ (the hyperbola, $f=0$) or $a=b=0$. The hyperbola consists of global minima since $f\ge0$.`,
          String.raw`At $(0,0)$ the Hessian is $\begin{pmatrix}0&-2\\-2&0\end{pmatrix}$ with eigenvalues $\pm2$, and $f(0,0)=1$. It is a saddle: moving along $(1,1)$ lowers $f$ to $(t^2-1)^2$ for small $t$.`,
          String.raw`At $(1,1)$ the Hessian is $\begin{pmatrix}2&2\\2&2\end{pmatrix}$ with eigenvalues $4$ and $0$. The zero eigenvector $(1,-1)$ is tangent to the hyperbola, the direction in which the minimum is not strict.`,
          "Along that direction, $(1+t,1-t)$ gives $f=(1-t^2-1)^2=t^4$, a quartic. That agrees with a zero second derivative: the valley is flat to second order, while moving off the hyperbola costs curvature 4 in the other direction.",
          String.raw`Newton's method needs $H^{-1}$, which does not exist at $(1,1)$ and is ill-conditioned near the valley. Use damping, $(H+\lambda I)^{-1}g$, or a trust region. The rescaling symmetry $(a,b)\to(ca,b/c)$ is what creates the valley, and it appears in all homogeneous networks.`
        ]
      }
    ]
  },
  "c:second-order-taylor-expansion": {
    intro: "For a small vector displacement, a second-order Taylor approximation adds a curvature correction to the linear change predicted by the gradient. The Hessian accounts for bending along the step and interaction between its coordinates.",
    formula: String.raw`f(x+d)=f(x)+\nabla f(x)^\top d+\tfrac12d^\top H(x)d+o(\|d\|_2^2)\quad(d\to0,\ f\in C^2).`,
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Delta-gamma approximation of option P&L, and where it breaks",
        problem: String.raw`A call with $S=100$, $K=100$, $T=1$, $r=5\%$, $\sigma=20\%$ is worth 10.4506 with $\Delta=0.6368$ and $\Gamma=0.018762$. Estimate the price change when spot moves by $\pm5$ and $\pm10$ with delta alone and with delta plus gamma, and compare with full repricing. Explain what the error pattern says about convexity.`,
        steps: [
          String.raw`Expand the price in spot: $C(S+\Delta S)\approx C+\Delta\,\Delta S+\tfrac12\Gamma\,(\Delta S)^2$. Here $\Gamma=\varphi(d_1)/(S\sigma\sqrt T)=0.37524/20=0.018762$.`,
          String.raw`For $\Delta S=+5$: delta alone gives $3.184$, gamma adds $\tfrac12(0.018762)(25)=0.2345$, so delta-gamma gives $3.419$. Full repricing gives $3.407$. The error falls from $-0.223$ to about $+0.012$.`,
          String.raw`For $\Delta S=-5$: delta alone gives $-3.184$, delta-gamma gives $-2.950$, and full repricing gives $-2.940$. Delta alone overstates the loss by $0.244$; delta-gamma is off by only $0.010$.`,
          String.raw`For $\pm10$ the exact changes are $+7.212$ and $-5.359$; delta-gamma gives $+7.306$ and $-5.430$ (errors $+0.094$ and $-0.071$) while delta alone is off by $-0.844$ and $-1.009$. Doubling the move raised the delta-gamma error roughly 7 to 9 times, close to the factor 8 expected from an $O(\Delta S^3)$ remainder.`,
          String.raw`The sign pattern shows convexity: the true price curve lies above its tangent line on both sides, so the delta-hedged position gains about $\tfrac12\Gamma\Delta S^2$ whichever way spot moves. For a 5-point move that is $0.23$. The owner of that convexity pays for it through time decay.`
        ],
        result: String.raw`Delta alone misses 0.22 to 1.0 in P&L, while delta-gamma cuts the error to 0.01 to 0.09 for moves up to 10%. The price is a convex function of spot, so a delta-hedged long option position makes money from large moves in either direction ($\tfrac12\Gamma\Delta S^2$), and risk systems report both delta and gamma for exactly this reason. Third-order terms and vega matter for very large moves.`
      },
      {
        tag: "Real world · experimentation",
        title: "Wald confidence intervals are a second-order Taylor expansion of the log-likelihood",
        problem: String.raw`In a test, 30 of 100 users convert. The log-likelihood of the conversion rate is $\ell(p)=30\ln p+70\ln(1-p)$. Use a second-order expansion at the maximum to derive the standard error and a 95% interval, then judge how accurate the quadratic approximation is compared with the true likelihood.`,
        steps: [
          String.raw`The maximizer is $\hat p=30/100=0.3$. The second derivative is $\ell''(p)=-\dfrac{30}{p^2}-\dfrac{70}{(1-p)^2}$, which at $\hat p$ equals $-333.3-142.9=-476.2=-\dfrac{n}{\hat p(1-\hat p)}$.`,
          String.raw`Because $\ell'(\hat p)=0$, the Taylor expansion is $\ell(p)\approx\ell(\hat p)-\tfrac12(476.2)(p-\hat p)^2$, a Gaussian shape with precision $476.2$. The standard error is $1/\sqrt{476.2}\approx0.0458$.`,
          String.raw`The Wald interval is $0.3\pm1.96(0.0458)=(0.210,\ 0.390)$.`,
          String.raw`Test the quadratic against the exact log-likelihood drop $\ell(p)-\ell(\hat p)$: at $p=0.4$ exact $-2.160$ vs quadratic $-2.381$; at $p=0.25$ exact $-0.640$ vs $-0.595$; at $p=0.2$ exact $-2.817$ vs $-2.381$. The true curve is skewed: steeper on the low side, flatter on the high side.`,
          String.raw`The exact (Clopper-Pearson) interval is about $(0.212,\ 0.400)$, shifted to the right relative to the symmetric Wald interval, as the skew predicts. The approximation is adequate at $n=100$, $p=0.3$, but degrades for small $n$ or rates near 0 or 1.`
        ],
        result: String.raw`The second derivative at the optimum, $-n/(\hat p(1-\hat p))$, gives standard error 0.0458 and the Wald interval (21.0%, 39.0%), against an exact interval of about (21.2%, 40.0%). Information equals curvature of the log-likelihood. For small samples or extreme rates prefer Wilson or likelihood-ratio intervals, which use higher-order structure that the quadratic expansion drops.`
      }
    ],
    takeaway: String.raw`The $o(\|d\|_2^2)$ error becomes negligible relative to the squared step length as the step shrinks. In the curvature term, a symmetric off-diagonal entry appears twice in the quadratic form before the factor of one half.`,
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "Softplus Taylor expansion and the 1/4 quadratic upper bound",
        question: String.raw`Expand the softplus $s(z)=\ln(1+e^z)$ to second order at 0 and evaluate it at $z=0.5$ and $z=2$. Then prove that $s(z+d)\le s(z)+\sigma(z)d+\tfrac18d^2$ for all $d$ and explain why this makes logistic regression easy to optimize.`,
        hint: String.raw`$s'(z)=\sigma(z)$ and $s''(z)=\sigma(z)(1-\sigma(z))\le1/4$. Use Taylor's theorem with the Lagrange remainder.`,
        answer: [
          String.raw`At 0: $s(0)=\ln2$, $s'(0)=\tfrac12$, $s''(0)=\tfrac14$, so $s(z)\approx\ln2+\tfrac z2+\tfrac{z^2}{8}$.`,
          String.raw`At $z=0.5$: $0.6931+0.25+0.03125=0.9744$ versus exact $0.9741$. At $z=2$: $2.1931$ versus exact $2.1269$; the error 0.066 comes from the next term $-z^4/192\approx-0.083$, so the approximation is only good near zero.`,
          String.raw`Bound: by Taylor with remainder, $s(z+d)=s(z)+s'(z)d+\tfrac12s''(\xi)d^2$ for some $\xi$ between $z$ and $z+d$. Since $s''\le\tfrac14$ everywhere, the remainder is at most $\tfrac18d^2$, which holds globally. Check at $z=0,d=2$: $2.1269\le0.6931+1+0.5=2.1931$.`,
          String.raw`Consequence: the gradient is $1/4$-Lipschitz in each score, so for logistic regression $L\le\lambda_{\max}(X^\top X)/(4n)$ and a step $\eta=1/L$ guarantees descent at every iteration. The quadratic majorizer is also the basis of fast Newton-like (IRLS-type) algorithms.`
        ]
      },
      {
        tag: "Real world · fixed income",
        title: "Duration and convexity as a second-order Taylor expansion of a bond price",
        question: String.raw`A 10-year zero-coupon bond (annual compounding, face 100) has yield 4%, so $P=100/(1.04)^{10}\approx67.556$. Compute modified duration and convexity, then compare the first- and second-order estimates of the price change for yield moves of $+1\%$, $+2\%$ and $-2\%$ with the exact changes.`,
        hint: String.raw`$\Delta P/P\approx-D\,\Delta y+\tfrac12C\,\Delta y^2$ with $D=T/(1+y)$ and $C=T(T+1)/(1+y)^2$ for a zero-coupon bond.`,
        answer: [
          String.raw`$D=10/1.04\approx9.615$ and $C=10\cdot11/1.04^2\approx101.70$. These are the first and second logarithmic derivatives of $P(y)$ with respect to $y$.`,
          String.raw`For $+1\%$: duration gives $-9.615\%$, adding convexity gives $-9.615\%+\tfrac12(101.70)(0.0001)=-9.107\%$, and the exact change is $-9.126\%$.`,
          String.raw`For $+2\%$: duration $-19.23\%$, duration plus convexity $-17.20\%$, exact $-17.34\%$. For $-2\%$: duration $+19.23\%$, with convexity $+21.26\%$, exact $+21.43\%$.`,
          "The convexity term is always positive, so rates falling raise the price by more than rates rising lowers it. Duration alone underestimates gains and overestimates losses, as in the option case.",
          String.raw`Hedging a book on duration only is safe for small moves but leaves second-order P&L proportional to $\Delta y^2$, which at $\pm200$ bp is about 2 percentage points of price on this bond.`
        ]
      },
      {
        tag: "Interview · ML research",
        title: "Newton's method from the quadratic model, and when it diverges",
        question: String.raw`Newton's method minimizes the second-order model at each step. For $f(x)=\ln\cosh x$ (smooth, convex, minimum at 0) derive the update, then run it from $x_0=1$ and from $x_0=1.2$. Find the threshold beyond which it diverges, and explain why a convex function can still break Newton.`,
        hint: String.raw`$f'=\tanh x$ and $f''=\operatorname{sech}^2x$. The update is $x-f'/f''$. At the threshold the iteration maps $x$ to $-x$, so solve $x-\tfrac12\sinh2x=-x$.`,
        answer: [
          String.raw`Minimizing $f(x)+f'(x)d+\tfrac12f''(x)d^2$ over $d$ gives $d=-f'/f''$. Here $f'/f''=\tanh x\cosh^2x=\sinh x\cosh x=\tfrac12\sinh2x$, so $x_{k+1}=x_k-\tfrac12\sinh(2x_k)$.`,
          String.raw`From $x_0=1$: $x_1=-0.8134$, $x_2=0.4094$, $x_3=-0.0473$, $x_4\approx7\times10^{-5}$, then $10^{-13}$. It converges, and quickly.`,
          "From $x_0=1.2$: $x_1=-1.533$, $x_2=3.820$, $x_3=-516.6$, then overflow. Each iterate overshoots by more than the previous distance, so the iteration diverges.",
          String.raw`Threshold: the boundary between the two behaviors is a 2-cycle $x\to-x$, which needs $\sinh(2x)=4x$. With $u=2x$ this reads $\sinh u=2u$, so $u\approx2.177$ and $|x_0|\approx1.0887$ is the critical start.`,
          String.raw`Reason: the quadratic model assumes constant curvature, but $f''=\operatorname{sech}^2x$ decays in the tails, so the model underestimates the curvature along the step and takes a step that is too large. The fix is damping or a line search (accept a step only if the loss decreases), or a trust region. This is why practical second-order methods never use the raw Newton step.`
        ]
      }
    ]
  },
  "c:critical-points-minima-maxima-and-saddles": {
    intro: "At an interior smooth local optimum, no direction has a nonzero initial slope, so the gradient vanishes. At such a stationary point, curvature can distinguish a bowl, an upside-down bowl, or a saddle that rises along some directions and falls along others.",
    formula: String.raw`\nabla f=0:\quad \lambda_i(H)>0\ \forall i\Rightarrow\text{strict local min};\quad \lambda_i(H)<0\ \forall i\Rightarrow\text{strict local max};\quad \lambda_{\min}<0<\lambda_{\max}\Rightarrow\text{saddle}.`,
    examples: [
      {
        tag: "Interview · ML research",
        title: "Find and classify every critical point of a cubic, then ask whether the minimum is global",
        problem: "Consider $f(x,y)=x^3+y^3-3xy$. An interviewer asks you to find all critical points, classify each with the Hessian, give the direction of escape at any saddle, and say whether the local minimum is also a global minimum. Show your work in a way you could code as a checker.",
        steps: [
          String.raw`Set $\nabla f=(3x^2-3y,\ 3y^2-3x)=0$. The first equation gives $y=x^2$. Substituting into the second gives $3x^4-3x=0$, so $x(x^3-1)=0$ and $x=0$ or $x=1$ (the only real root of $x^3=1$). The critical points are $(0,0)$ and $(1,1)$.`,
          String.raw`The Hessian is $H=\begin{pmatrix}6x&-3\\-3&6y\end{pmatrix}$. At $(0,0)$ it equals $\begin{pmatrix}0&-3\\-3&0\end{pmatrix}$ with eigenvalues $\pm3$, which are of mixed sign, so $(0,0)$ is a saddle. The determinant $-9<0$ confirms it.`,
          String.raw`At $(1,1)$: $H=\begin{pmatrix}6&-3\\-3&6\end{pmatrix}$ has trace 12 and determinant $27$, so eigenvalues $9$ and $3$. Both are positive, so $(1,1)$ is a strict local minimum with $f(1,1)=1+1-3=-1$.`,
          String.raw`The escape direction at the saddle is the eigenvector for the negative eigenvalue, $(1,1)/\sqrt2$. Along it $f(t,t)=2t^3-3t^2<0$ for small $t>0$, while along $(1,-1)$ we get $f(t,-t)=3t^2>0$, so $f$ rises.`,
          String.raw`The minimum is not global: $f(-1,-1)=-1-1-3\cdot1=-5<-1$, and $f(t,t)=2t^3-3t^2\to-\infty$ as $t\to-\infty$. A positive definite Hessian at a critical point certifies only a local minimum, since the second-order test sees an arbitrarily small neighborhood.`
        ],
        result: String.raw`Critical points are $(0,0)$ (saddle, Hessian eigenvalues $\pm3$) and $(1,1)$ (local minimum with $f=-1$, eigenvalues 9 and 3), and the function is unbounded below, so there is no global minimum. The recipe is solve $\nabla f=0$, evaluate the Hessian eigenvalues at each solution, and then check globally by other means (convexity, growth at infinity, or explicit comparison).`
      },
      {
        tag: "Real world · deep learning",
        title: "How long gradient descent lingers at a saddle before escaping",
        problem: String.raw`A loss behaves like $f(x,y)=x^2-y^2$ near a saddle. Gradient descent with learning rate $\eta=0.1$ starts at $(x,y)=(1,\,y_0)$ with a tiny $y_0$ because the initialization was almost symmetric. Predict the dynamics, and how many steps escape takes when $y_0=10^{-6}$ versus $10^{-3}$. What does this suggest for training?`,
        steps: [
          String.raw`The gradient is $(2x,\ -2y)$, so one step gives $x\leftarrow(1-2\eta)x=0.8x$ and $y\leftarrow(1+2\eta)y=1.2y$. The stable direction contracts by 0.8 per step, and the unstable direction expands by 1.2 per step.`,
          String.raw`The iterates satisfy $y_k=1.2^ky_0$. Escape (reaching $|y|\approx1$) takes $k=\ln(1/y_0)/\ln1.2$ steps. For $y_0=10^{-6}$ that is $13.8155/0.18232\approx75.8$, so 76 steps. For $y_0=10^{-3}$ it is $6.908/0.18232\approx37.9$, so 38 steps.`,
          String.raw`Meanwhile $x_{76}=0.8^{76}\approx4.3\times10^{-8}$. By the time $y$ has grown to size 1, the stable coordinate has essentially vanished, so the path hugs the unstable manifold: the plateau looks like a stall in the loss, then a sudden drop.`,
          String.raw`The wait scales with $\ln(1/y_0)$, so it is logarithmic in the initial asymmetry. Exact symmetry ($y_0=0$) never escapes at all, which is why zero or constant initialization of hidden units traps training, and why small random initialization, stochastic gradient noise, or momentum is enough to leave a saddle.`,
          String.raw`The expansion factor is $1+\eta|\lambda_{\min}|$, which depends on the negative curvature: a flatter negative direction, $f=x^2-0.01y^2$, gives factor $1.002$ per step and takes about 6900 steps for $y_0=10^{-6}$. Long plateaus come from small negative curvature.`
        ],
        result: String.raw`With $y_0=10^{-6}$ gradient descent needs about 76 steps to leave the saddle, against 38 for $y_0=10^{-3}$, and it escapes exactly along the negative-curvature direction. Saddles slow training rather than stop it, in proportion to $\ln(1/\text{asymmetry})/\ln(\text{expansion rate})$, so breaking symmetry at initialization and gentle noise are cheap protections against long plateaus.`
      }
    ],
    takeaway: "With a zero Hessian eigenvalue and no mixed positive and negative signs, the test can be inconclusive. Inspect higher-order terms or evaluate nearby paths.",
    practice: [
      {
        tag: "Interview · data science",
        title: "A degenerate critical point where the second-derivative test is silent",
        question: "For $f(x,y)=x^2+y^3$ find the critical point and the Hessian there. Decide whether it is a minimum, maximum or saddle by evaluating $f$ along a convenient line. Why can the Hessian test not decide this, and what does the test say for $g(x,y)=x^2+y^4$ and $h(x,y)=x^2-y^4$?",
        hint: "When the Hessian has a zero eigenvalue the quadratic term is flat in that direction, and higher-order terms decide.",
        answer: [
          String.raw`$\nabla f=(2x,\ 3y^2)=0$ gives the single point $(0,0)$. The Hessian is $\operatorname{diag}(2,\ 6y)$, which at the origin equals $\operatorname{diag}(2,0)$: one positive eigenvalue and one zero.`,
          "Test along the $y$-axis: $f(0,y)=y^3$, which is negative for $y<0$ and positive for $y>0$. So the origin is not a local minimum or maximum, and it is a saddle (in the sense of mixed behavior), for example $f(0,-0.1)=-0.001$.",
          "The Hessian test is inconclusive because the zero eigenvalue gives no information about curvature in the $y$-direction, where the cubic term governs. Positive semidefinite is a necessary condition for a minimum, not a sufficient one.",
          String.raw`For $g=x^2+y^4$ the Hessian at the origin is the same $\operatorname{diag}(2,0)$ but the origin is a strict global minimum. For $h=x^2-y^4$ it is a saddle. Three functions with the same Hessian show three behaviors, so you must go to higher-order terms.`
        ]
      },
      {
        tag: "Real world · economics",
        title: "Cournot duopoly: the Hessian certifies that the equilibrium is a maximum",
        question: String.raw`Two firms face price $P=100-q_1-q_2$ with marginal cost 10, so profit is $\pi_i=q_i(90-q_i-q_j)$. Find the Nash equilibrium from the first-order conditions, check the second-order condition, and compare with a monopolist who controls both quantities.`,
        hint: String.raw`Solve $\partial\pi_i/\partial q_i=0$ for both firms. For the monopolist maximize total profit $Q(90-Q)$.`,
        answer: [
          String.raw`First-order conditions: $90-2q_1-q_2=0$ and $90-2q_2-q_1=0$. By symmetry $3q=90$, so $q_1=q_2=30$, price $P=100-60=40$ and profit $\pi_i=30\cdot30=900$ for each firm.`,
          String.raw`Second-order check: each firm's own curvature is $\partial^2\pi_i/\partial q_i^2=-2<0$, so each quantity is a maximizer given the rival. The Jacobian of the first-order system is $\begin{pmatrix}-2&-1\\-1&-2\end{pmatrix}$, with eigenvalues $-3$ and $-1$ (negative definite), so the equilibrium is unique and stable under best-response dynamics.`,
          "The monopolist maximizes $Q(90-Q)$, giving $Q=45$, price $55$ and total profit $2025$ (that is $1012.5$ per firm if shared). Competition produces total profit $1800$ at price 40 and quantity 60.",
          "Moral: a critical point of each player's objective is an equilibrium, and negative definiteness of the Hessian matrix of the profits system guarantees it is a maximum. The firms are individually rational, so both do worse than the cartel and consumers do better."
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Ridge regression turns a flat valley into a strict minimum",
        question: String.raw`Take $X=\begin{pmatrix}1&1\\2&2\end{pmatrix}$, $y=(2,4)$ and loss $\tfrac12\|Xw-y\|^2$. Find the Hessian and its eigenvalues, describe the set of minimizers, then add $\tfrac12\lambda\|w\|^2$ with $\lambda=1$ and recompute the minimizer, the Hessian eigenvalues and the fitted values.`,
        hint: String.raw`The Hessian is $X^\top X$ (plus $\lambda I$). The ridge minimizer solves $(X^\top X+\lambda I)w=X^\top y$.`,
        answer: [
          String.raw`$X^\top X=\begin{pmatrix}5&5\\5&5\end{pmatrix}$ with eigenvalues $10$ and $0$. The Hessian is positive semidefinite but singular, so there is no unique minimizer.`,
          String.raw`Minimizers satisfy $X^\top Xw=X^\top y=(10,10)$, which reduces to $w_1+w_2=2$. Every point on that line achieves zero loss, so the minimum is a flat valley, and $(1,1)$ is only one choice among infinitely many.`,
          String.raw`With $\lambda=1$ the Hessian becomes $X^\top X+I=\begin{pmatrix}6&5\\5&6\end{pmatrix}$ with eigenvalues $11$ and $1$, which is positive definite. The unique minimizer solves $\begin{pmatrix}6&5\\5&6\end{pmatrix}w=(10,10)$, giving $w=(10/11,\ 10/11)\approx(0.909,\ 0.909)$.`,
          String.raw`The fitted values are $Xw=(1.818,\ 3.636)$ instead of $(2,4)$, so ridge pays a small fitting error for uniqueness and stability. It also picks the minimum-norm solution among the valley, splitting the weight equally between the two duplicate features. The condition number becomes $11$ instead of infinity.`
        ]
      }
    ]
  },
  "c:multiple-integrals-and-change-of-variables": {
    intro: "A double integral sums a quantity over area rather than length. Change coordinates to simplify the region or the integrand. Multiply by the absolute Jacobian determinant of the coordinate transformation to convert each small new-coordinate cell into its actual area.",
    formula: String.raw`\iint_R f(x,y)\,dx\,dy=\iint_{T^{-1}(R)} f(T(u,v))\,|\det J_T(u,v)|\,du\,dv,\qquad dx\,dy=r\,dr\,d\theta\ \text{in polar coordinates}.`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Sum and fraction of two exponentials via a change of variables",
        problem: "Let $X,Y$ be independent exponential(1) waiting times, for example the arrival times of two independent events. Define $S=X+Y$ and $W=X/(X+Y)$. Use a change of variables to find the joint density of $(S,W)$, state what it implies about independence, and compute $P(X>2Y)$ and $P(S<2)$.",
        steps: [
          "The inverse map is $x=sw$ and $y=s(1-w)$ with $s>0$ and $0<w<1$. This maps the quadrant $x,y>0$ one-to-one onto that strip, so the change of variables is valid.",
          String.raw`The Jacobian matrix of $(x,y)$ with respect to $(s,w)$ is $\begin{pmatrix}w&s\\1-w&-s\end{pmatrix}$. Its determinant is $-ws-s(1-w)=-s$, so $|\det|=s$: a small rectangle $ds\,dw$ in the new coordinates has area $s\,ds\,dw$ in the old ones.`,
          String.raw`The original joint density is $e^{-x-y}=e^{-s}$. Multiplying by the determinant gives $f_{S,W}(s,w)=s\,e^{-s}\cdot1$ on $s>0$, $0<w<1$.`,
          "This factors into $se^{-s}$ (a Gamma(2,1) density in $S$) times 1 (the uniform density in $W$), so $S$ and $W$ are independent, and $W$ is uniform on $(0,1)$ regardless of the scale of the sum.",
          String.raw`Probabilities: $X>2Y$ means $w>2/3$, which has probability $1/3$. For the sum, $P(S<2)=\int_0^2se^{-s}\,ds=1-3e^{-2}\approx0.594$.`
        ],
        result: String.raw`The Jacobian determinant is $s$, the joint density is $se^{-s}\cdot\mathbf 1_{(0,1)}(w)$, so $S\sim\text{Gamma}(2,1)$ and the fraction $W$ is uniform and independent of $S$. Therefore $P(X>2Y)=1/3$ and $P(S<2)\approx0.594$. Changing to coordinates in which the integrand factors turns a double integral into two one-dimensional ones, and the Jacobian is the price of the change.`
      },
      {
        tag: "Real world · anomaly detection",
        title: "Choosing an alert radius for a Gaussian monitor, and how dimension wrecks it",
        problem: String.raw`A monitoring system tracks two standardized, independent Gaussian metrics and alerts when the distance $r=\sqrt{x^2+y^2}$ from normal exceeds a threshold. Choose the threshold for a 1% false-alarm rate with polar coordinates, compare it with a naive "3 sigma" rule, and see what happens with 100 metrics instead of 2.`,
        steps: [
          String.raw`In polar coordinates $dx\,dy=r\,dr\,d\theta$. The density is $\tfrac1{2\pi}e^{-r^2/2}$, so $P(r\le a)=\int_0^{2\pi}\int_0^a\tfrac1{2\pi}e^{-r^2/2}r\,dr\,d\theta=1-e^{-a^2/2}$.`,
          String.raw`For the naive radius $a=3$: $P(r\le3)=1-e^{-4.5}=0.98889$, so the false-alarm rate is $1.11\%$. A one-dimensional 3-sigma rule alarms only 0.27% of the time, so the same number means different things in different dimensions.`,
          String.raw`For a 1% false-alarm rate we need $e^{-a^2/2}=0.01$, so $a=\sqrt{2\ln100}=3.035$. The radius is a quantile of the chi distribution, not a count of sigmas.`,
          String.raw`With 100 independent standardized metrics the squared radius is chi-squared with 100 degrees of freedom. The probability that $r\le3$ is about $1.8\times10^{-34}$, so a 3-sigma radius would alarm on essentially every observation. The median radius is $9.97$ and the 99% radius is $11.65$.`,
          String.raw`The radius of typical points grows like $\sqrt d$ because mass lives in a thin shell where the volume element $r^{d-1}\,dr$ dominates the density's decay. Thresholds must therefore be taken from the chi-squared quantile for the actual dimension (or from a calibrated empirical quantile).`
        ],
        result: String.raw`In 2 dimensions the 1% false-alarm radius is $\sqrt{2\ln100}\approx3.035$, while radius 3 would give 1.11%. In 100 dimensions the corresponding radius is about 11.65, and a radius of 3 would flag everything. Polar (or radial) integration is the way to turn a $d$-dimensional Gaussian region probability into a one-dimensional calculation, and it makes visible that dimension changes what a standard deviation means.`
      }
    ],
    takeaway: "Use the Jacobian of the map from the new coordinates to the old ones. An orientation reversal changes the sign of its determinant, but not the cell area.",
    practice: [
      {
        tag: "Interview · quant trading",
        title: "Expected distance and maximum of two uniform prices",
        question: String.raw`Let $X,Y$ be independent uniform on $(0,1)$. Compute $E|X-Y|$ with a double integral, deduce $E[\max(X,Y)]$, and compute $P(|X-Y|<1/4)$ using areas. Which identity links the maximum, the minimum and the absolute difference?`,
        hint: String.raw`Split the square at the diagonal and use symmetry. The identity is $\max=(X+Y+|X-Y|)/2$.`,
        answer: [
          String.raw`By symmetry $E|X-Y|=2\int_0^1\int_0^x(x-y)\,dy\,dx=2\int_0^1\tfrac{x^2}{2}\,dx=\tfrac13$.`,
          String.raw`Since $\max(X,Y)=\tfrac12(X+Y+|X-Y|)$, we get $E[\max]=\tfrac12(1+\tfrac13)=\tfrac23$, and likewise $E[\min]=\tfrac12(1-\tfrac13)=\tfrac13$. Check: the sum $\tfrac23+\tfrac13$ equals $E[X+Y]=1$.`,
          String.raw`The event $|X-Y|<\tfrac14$ is the band around the diagonal. Its complement is two right triangles with legs $\tfrac34$, with total area $2\cdot\tfrac12\cdot\tfrac9{16}=\tfrac9{16}$. So the probability is $1-\tfrac9{16}=\tfrac7{16}=0.4375$.`,
          String.raw`These computations are the discrete skeleton of order-statistics results: for $n$ uniforms the expected maximum is $n/(n+1)$, which for $n=2$ is $\tfrac23$, in agreement. The same trick prices a best-of-two option: if the two assets are independent and uniform, the payoff $\max(X,Y)$ has mean $\tfrac23$, bigger than either asset's mean $\tfrac12$.`
        ]
      },
      {
        tag: "Real world · embeddings",
        title: "Volume of a ball and why nearly all points of a high-dimensional cloud sit near the surface",
        question: String.raw`The volume of the unit ball in $d$ dimensions is $V_d=\pi^{d/2}/\Gamma(d/2+1)$. Compute $V_2,V_3,V_{10},V_{100}$, then find the fraction of the volume in the outer shell of relative thickness 1% for $d=2,10,100$. What does it imply for nearest-neighbor search in embedding spaces?`,
        hint: "Volume scales like $r^d$, so the inner ball of radius $0.99$ has fraction $0.99^d$.",
        answer: [
          String.raw`$V_2=\pi\approx3.1416$, $V_3=\tfrac43\pi\approx4.1888$, $V_{10}\approx2.5502$, and $V_{100}\approx2.37\times10^{-40}$. The unit ball's volume peaks near $d=5$ and then collapses toward zero.`,
          String.raw`Shell fraction $=1-0.99^d$: $d=2$ gives $1.99\%$, $d=10$ gives $9.56\%$ and $d=100$ gives $63.4\%$. A shell of 5% thickness at $d=100$ already holds $1-0.95^{100}=99.4\%$ of the volume.`,
          "So uniformly spread points in 100 dimensions are almost all near the boundary, and the distances between them concentrate around one value: the nearest neighbor is barely closer than the average point.",
          "Implication: exact nearest-neighbor search gets no help from distance pruning in high dimensions, while approximate methods (HNSW, product quantization) accept some recall loss for speed. Embeddings are useful because real data lie on low-dimensional structure, not because they fill the space uniformly."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Normalizing constant of a multivariate Gaussian by change of variables",
        question: String.raw`Show that $\int_{\mathbb R^n}e^{-x^\top Ax}\,dx=\pi^{n/2}/\sqrt{\det A}$ for symmetric positive definite $A$. Evaluate it for $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, then give the normalizing constant of $N(0,\Sigma)$ for $\Sigma=\begin{pmatrix}1&0.8\\0.8&1\end{pmatrix}$ and compare it with the independent case.`,
        hint: String.raw`Rotate with the eigenvector matrix ($|\det|=1$), then the integral splits into $n$ one-dimensional Gaussians with variances $1/\lambda_i$.`,
        answer: [
          String.raw`Write $A=Q\Lambda Q^\top$ and set $u=Q^\top x$. The Jacobian determinant is $|\det Q|=1$, so $\int e^{-x^\top Ax}\,dx=\int e^{-\sum\lambda_iu_i^2}\,du=\prod_i\sqrt{\pi/\lambda_i}=\pi^{n/2}/\sqrt{\det A}$.`,
          String.raw`For $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ the eigenvalues are 3 and 1, so $\det A=3$ and the integral equals $\pi/\sqrt3\approx1.8138$.`,
          String.raw`A Gaussian density $\tfrac12 x^\top\Sigma^{-1}x$ in the exponent corresponds to $A=\tfrac12\Sigma^{-1}$, so the normalizing constant is $\big((2\pi)^{n/2}\sqrt{\det\Sigma}\big)^{-1}$. For $\Sigma$ above, $\det\Sigma=1-0.64=0.36$, so the constant is $1/(2\pi\cdot0.6)=0.2653$.`,
          String.raw`The independent case ($\det=1$) has constant $1/(2\pi)=0.1592$. Correlation concentrates the mass into a thinner ellipse of smaller area, so the density peak is higher by the factor $1/\sqrt{\det\Sigma}=1.667$. The same determinant appears in the log-likelihood as $-\tfrac12\ln\det\Sigma$.`
        ]
      }
    ]
  },
  "c:derivatives-of-scalar-functions-of-vectors": {
    intro: "When a vector goes in and a scalar comes out, assemble one derivative per input coordinate into a gradient. A differential is the output's first-order change; rewriting it as a dot product with the input change exposes the gradient without differentiating each coordinate by hand.",
    formula: String.raw`df=(\nabla_x f)^\top dx,\qquad \nabla_x(w^\top x)=w,\qquad \nabla_x\|Ax-b\|_2^2=2A^\top(Ax-b).`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Derive the least-squares gradient with matrix calculus and check it on a small dataset",
        problem: String.raw`For $f(x)=\|Ax-b\|^2$ with $A=\begin{pmatrix}1&1\\1&2\\1&3\end{pmatrix}$ and $b=(1,2,2)$, derive $\nabla f$ in matrix form, evaluate it at $x=0$ and at $x=(1,0)$, and solve the normal equations. An interviewer will ask how you would catch a sign or transpose error.`,
        steps: [
          String.raw`Expand: $f=x^\top A^\top Ax-2b^\top Ax+b^\top b$. The identities $\nabla(x^\top Mx)=(M+M^\top)x$ and $\nabla(c^\top x)=c$ give $\nabla f=2A^\top Ax-2A^\top b=2A^\top(Ax-b)$.`,
          String.raw`The residual form is the one to remember: gradient equals $2A^\top r$ with $r=Ax-b$. Each column of $A$ is dotted with the residual, so the gradient entry for a feature says how the loss changes as its weight changes.`,
          String.raw`At $x=0$: $r=-b$, so $\nabla f=-2A^\top b=-2(5,11)=(-10,-22)$ and $f=1+4+4=9$. At $x=(1,0)$: $Ax=(1,1,1)$, $r=(0,-1,-1)$, $A^\top r=(-2,-5)$, so $\nabla f=(-4,-10)$ and $f=2$.`,
          String.raw`Set the gradient to zero: $A^\top Ax=A^\top b$ with $A^\top A=\begin{pmatrix}3&6\\6&14\end{pmatrix}$ and $A^\top b=(5,11)$. The determinant is $42-36=6$, so $x^*=\tfrac16\begin{pmatrix}14&-6\\-6&3\end{pmatrix}(5,11)=\tfrac16(4,3)=(2/3,\ 1/2)$.`,
          String.raw`Check: the residual at $x^*$ is $(1/6,-1/3,1/6)$ and $A^\top r=(0,0)$, so the residual is orthogonal to every column of $A$. The minimum value is $\|r\|^2=1/6$. To catch errors, compare the formula with central differences: a missing factor 2 or a transposed $A$ shows up immediately.`
        ],
        result: String.raw`$\nabla f=2A^\top(Ax-b)$, with values $(-10,-22)$ at the origin and $(-4,-10)$ at $(1,0)$, and the minimizer $x^*=(2/3,1/2)$ with $f_{\min}=1/6$. At the optimum the gradient vanishes exactly when the residual is orthogonal to the column space of $A$, the geometric content of the normal equations.`
      },
      {
        tag: "Real world · portfolio construction",
        title: "Minimum-variance portfolio from the gradient of a quadratic form",
        problem: String.raw`Three assets have volatilities $10\%$, $20\%$, $30\%$ and all pairwise correlations $0.3$. Find the fully invested minimum-variance weights by setting the gradient of the variance to zero under the budget constraint, then compare its volatility with the equal-weight portfolio.`,
        steps: [
          String.raw`The variance is $w^\top\Sigma w$ with gradient $2\Sigma w$ (the covariance matrix is symmetric). With the budget constraint $\mathbf 1^\top w=1$ the Lagrangian is $w^\top\Sigma w-\lambda(\mathbf 1^\top w-1)$, so $2\Sigma w=\lambda\mathbf 1$.`,
          String.raw`Solve: $w\propto\Sigma^{-1}\mathbf 1$, and the budget fixes the scale: $w=\dfrac{\Sigma^{-1}\mathbf 1}{\mathbf 1^\top\Sigma^{-1}\mathbf 1}$. Here $\mathbf 1^\top\Sigma^{-1}\mathbf 1=104.41$.`,
          String.raw`The weights are $w\approx(0.8979,\ 0.1069,\ -0.0048)$. The low-volatility asset takes almost everything, and the highest-volatility asset gets a small short position because it is correlated with the others but adds more risk than it diversifies.`,
          String.raw`Variance: $w^\top\Sigma w=1/104.41=0.009577$, so the volatility is $9.79\%$. Check the stationarity condition: $\Sigma w=0.009577$ in every component, so all marginal risk contributions are equal, as optimality requires.`,
          String.raw`The equal-weight portfolio has variance $\tfrac19(0.14+0.066)=0.02289$, which is $15.13\%$ volatility. Minimum variance cuts risk by about 35%. The caveat is that the solution leans on the estimated $\Sigma$, and $\Sigma^{-1}$ amplifies estimation error, so practitioners shrink the covariance estimate or add constraints.`
        ],
        result: String.raw`Minimum-variance weights are about $(89.8\%,\ 10.7\%,\ -0.5\%)$ with volatility $9.79\%$, versus $15.13\%$ for equal weights, and the optimum equalizes every asset's marginal risk contribution $(\Sigma w)_i$. The vector gradient $2\Sigma w$ turns portfolio optimization into one linear solve, and every sensitivity (risk budgets, hedge ratios) is a component of that gradient.`
      }
    ],
    takeaway: "The residual lives in output space and the gradient in input space. The transpose maps the residual back to the input dimensions.",
    practice: [
      {
        tag: "Interview · data science",
        title: "The gradient of a quadratic form with a non-symmetric matrix",
        question: String.raw`Let $f(x)=x^\top Ax$ with $A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$ and $x=(1,1)$. Compute $f$ and the gradient by expanding the sum, then show that the commonly quoted $2Ax$ is wrong for this $A$ and state when it is correct.`,
        hint: String.raw`Write $f=x_1^2+2x_1x_2+3x_2^2$ and differentiate directly. Then compare with $(A+A^\top)x$.`,
        answer: [
          "Expanding gives $f=x_1^2+2x_1x_2+3x_2^2$, which equals $1+2+3=6$ at $(1,1)$.",
          String.raw`The partial derivatives are $\partial_1f=2x_1+2x_2=4$ and $\partial_2f=2x_1+6x_2=8$, so $\nabla f=(4,8)$.`,
          String.raw`The formula $(A+A^\top)x=\begin{pmatrix}2&2\\2&6\end{pmatrix}(1,1)=(4,8)$ agrees. The shortcut $2Ax=(6,6)$ does not, because it silently assumes $A=A^\top$.`,
          String.raw`The reason is that the quadratic form only sees the symmetric part $\tfrac12(A+A^\top)$: the off-diagonal entries $2$ and $0$ contribute as the average $1$ twice. The shortcut is correct for symmetric matrices such as covariance matrices and Hessians, which is why it usually works and sometimes silently fails on a general weight matrix.`
        ]
      },
      {
        tag: "Real world · classification",
        title: "Gradient and Hessian of log-sum-exp, the building block of softmax losses",
        question: String.raw`Let $f(x)=\ln\sum_{i=1}^3e^{a_i^\top x}$ with $a_1=(1,0)$, $a_2=(0,1)$, $a_3=(1,1)$. At $x=(1,0)$ find $f$, the softmax weights, the gradient and the Hessian. Show $\max_i a_i^\top x<f<\max_i a_i^\top x+\ln3$, and evaluate the gradient at $x=0$.`,
        hint: String.raw`The gradient is $\sum_ip_ia_i$ with $p=\operatorname{softmax}(Ax)$, and the Hessian is $A^\top(\operatorname{diag}(p)-pp^\top)A$.`,
        answer: [
          String.raw`The scores are $Ax=(1,0,1)$, so $f=\ln(2e+1)\approx1.862$ and the softmax weights are $p\approx(0.4223,\ 0.1554,\ 0.4223)$.`,
          String.raw`Gradient $=A^\top p=\sum_ip_ia_i=(0.4223+0.4223,\ 0.1554+0.4223)=(0.8446,\ 0.5777)$, a probability-weighted average of the feature vectors. It always lies in their convex hull.`,
          String.raw`Hessian $=A^\top(\operatorname{diag}(p)-pp^\top)A\approx\begin{pmatrix}0.1312&-0.0656\\-0.0656&0.2440\end{pmatrix}$, which is the covariance of $a_I$ when $I\sim p$, so it is positive semidefinite and $f$ is convex.`,
          String.raw`Bounds: the maximum score is 1, and $1<1.862<1+\ln3=2.099$. At $x=0$ all scores are equal, $f=\ln3=1.0986$ and the gradient is the plain average $(2/3,2/3)$.`,
          "This convexity is why cross-entropy training with a linear model is a convex problem, and why the log-sum-exp is also the smooth maximum used for temperature-scaled objectives."
        ]
      },
      {
        tag: "Real world · recommendation systems",
        title: "Gradient of a regularized matrix-factorization loss for one rating",
        question: String.raw`A recommender predicts a rating as $u^\top v$ and uses loss $\ell=(r-u^\top v)^2+\lambda(\|u\|^2+\|v\|^2)$. For user vector $u=(0.5,0.1)$, item vector $v=(1,2)$, rating $r=4$ and $\lambda=0.1$, compute the prediction, loss, $\nabla_u\ell$ and $\nabla_v\ell$, then take one gradient step of size $0.01$ and report the new prediction and loss.`,
        hint: String.raw`With error $e=r-u^\top v$, the gradient is $\nabla_u\ell=-2ev+2\lambda u$ and $\nabla_v\ell=-2eu+2\lambda v$.`,
        answer: [
          "The prediction is $0.5+0.2=0.7$, the error is $e=3.3$, and the loss is $3.3^2+0.1(0.26+5)=10.89+0.526=11.416$.",
          String.raw`The gradients are $\nabla_u\ell=-6.6(1,2)+0.2(0.5,0.1)=(-6.5,\ -13.18)$ and $\nabla_v\ell=-6.6(0.5,0.1)+0.2(1,2)=(-3.1,\ -0.26)$.`,
          String.raw`One step of size $0.01$ gives $u=(0.565,\ 0.2318)$ and $v=(1.031,\ 2.0026)$. The new prediction is $0.5825+0.4642=1.0467$ and the loss falls to $9.2665$.`,
          "Observe the coupling: the update to $u$ is proportional to $v$ and the update to $v$ to $u$. When both start near zero the gradients are small too, which is why factorization models need a sensible random initialization, and why alternating least squares, which solves for one side exactly, is a common alternative."
        ]
      }
    ]
  },
  "c:derivatives-of-vector-functions-jacobians-in-pra": {
    intro: "An elementwise activation applies a scalar function to each coordinate independently. Its Jacobian is diagonal: an output reacts only to the matching input. A later mixing operation can make the Jacobian dense, with cross-coordinate interactions.",
    formula: String.raw`y_i=\phi(x_i)\quad\Longrightarrow\quad J_y(x)=\operatorname{diag}(\phi'(x_1),\ldots,\phi'(x_n)).`,
    visual: {kind:"flow",steps:["Read each input coordinate","Evaluate its local slope","Scale the matching change"],caption:"An elementwise Jacobian acts by coordinatewise scaling."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "The Jacobian of LayerNorm is a rank-one projection, and what that means for gradients",
        problem: String.raw`LayerNorm maps $x\in\mathbb R^3$ to $y=(x-\mu)/\sigma$ with $\mu$ the mean and $\sigma$ the standard deviation of the entries (ignore the small epsilon). At $x=(0,3,6)$ compute $y$, the Jacobian $\partial y/\partial x$, its eigenvalues, and explain what invariances it encodes.`,
        steps: [
          String.raw`The mean is 3, the variance is $(9+0+9)/3=6$, so $\sigma=\sqrt6\approx2.449$ and $y=(-1.2247,\ 0,\ 1.2247)$.`,
          String.raw`Differentiating $y_i=(x_i-\mu)/\sigma$ and using $\partial\mu/\partial x_j=1/n$ and $\partial\sigma/\partial x_j=y_j/(n\sigma)$ gives $$J=\frac1\sigma\Big(I-\tfrac1n\mathbf 1\mathbf 1^\top-\tfrac1ny\,y^\top\Big).$$`,
          String.raw`Numerically $J=\dfrac1\sigma\begin{pmatrix}1/6&-1/3&1/6\\-1/3&2/3&-1/3\\1/6&-1/3&1/6\end{pmatrix}\approx\begin{pmatrix}0.0680&-0.1361&0.0680\\-0.1361&0.2722&-0.1361\\0.0680&-0.1361&0.0680\end{pmatrix}$.`,
          String.raw`The eigenvalues are $0,\ 0,\ 1/\sigma\approx0.408$, so $J$ has rank 1. Two directions are annihilated: $J\mathbf 1=0$ (adding a constant to $x$ does not change $y$) and $Jy=0$ (rescaling $x$ about its mean does not change $y$ either), so $Jx=0$ for this $x$.`,
          String.raw`The consequence for backpropagation is that the gradient flowing back through LayerNorm has no component along $\mathbf 1$ or along $y$. Also $J$ scales like $1/\sigma$, so inputs with a small spread receive large gradients, which is one reason a tiny epsilon in the denominator needs care.`
        ],
        result: String.raw`The Jacobian is $\tfrac1\sigma(I-\tfrac1n\mathbf 1\mathbf 1^\top-\tfrac1nyy^\top)$ with eigenvalues $(0,0,0.408)$, which is a rank-one projector scaled by $1/\sigma$. LayerNorm removes shift and scale, so the backward pass removes those directions of the upstream gradient. Knowing the structure lets you write the backward pass in closed form and verify it by finite differences.`
      },
      {
        tag: "Real world · LLM training",
        title: "Why elementwise activations never store a dense Jacobian",
        problem: "A transformer feed-forward block applies GELU to a hidden vector of width 4096 for each of 8192 tokens in a batch. Describe the Jacobian of GELU, compute the memory and compute a dense Jacobian would need compared with the elementwise approach, and evaluate the derivative at a few points.",
        steps: [
          String.raw`GELU acts on each coordinate separately, $y_i=g(x_i)$, so $\partial y_i/\partial x_j=0$ for $i\ne j$. The Jacobian is diagonal, $J=\operatorname{diag}\big(g'(x_i)\big)$, and a vector-Jacobian product is just $\bar x=\bar y\odot g'(x)$.`,
          String.raw`The derivative is $g'(x)=\Phi(x)+x\varphi(x)$. At $x=(-3,-0.5,0.5,2)$ it equals $(-0.0120,\ 0.1325,\ 0.8675,\ 1.0852)$, whereas ReLU would give $(0,0,1,1)$. GELU is not monotone, so its derivative is slightly negative on the far left and exceeds 1 on the right.`,
          String.raw`A dense Jacobian for one token has $4096^2=16.78$ million entries, which is $67.1$ MB in float32, against $4096$ entries ($16$ KB) for the diagonal. That is a $4096\times$ saving.`,
          "Across 8192 tokens a dense Jacobian would take about $550$ GB, more than the memory of most accelerators, and multiplying by it costs $O(d^2)$ per token instead of $O(d)$.",
          "Frameworks therefore register derivative rules per operation and never form Jacobians explicitly. The same reasoning applies to layer-wise structure: any operation with a diagonal, banded, Kronecker or low-rank Jacobian should be implemented through its structure."
        ],
        result: String.raw`The GELU Jacobian is diagonal with entries $g'(x_i)$, such as $-0.012,\ 0.1325,\ 0.8675,\ 1.085$, needing 16 KB per token rather than 67 MB (about 550 GB versus 134 MB for the whole batch). Exploiting Jacobian structure is the difference between feasible and impossible training, and it is why backward passes cost about as much as forward ones.`
      }
    ],
    takeaway: "You usually store the diagonal as a vector instead of building a matrix. At an exact ReLU kink a library may choose a convention even though no ordinary derivative exists.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "Zero initialization with ReLU: which gradients vanish and which do not",
        question: String.raw`A network has $h=\operatorname{ReLU}(W_1x+b_1)$, $\hat y=w_2^\top h+b_2$ and loss $\tfrac12(\hat y-y)^2$. All of $W_1,b_1,b_2$ are zero, $w_2=(1,1)$, input $x=(1,2)$ and target $y=3$. Compute the forward pass and every gradient with the convention $\operatorname{ReLU}'(0)=0$, and say what training does next.`,
        hint: String.raw`Backpropagate through each Jacobian. The ReLU Jacobian is diagonal with entries $\mathbf 1[z>0]$, which is 0 when $z=0$.`,
        answer: [
          String.raw`Forward: $z=0$, $h=\operatorname{ReLU}(0)=0$, $\hat y=0$ and the loss is $\tfrac12\cdot9=4.5$. The upstream gradient is $\partial L/\partial\hat y=\hat y-y=-3$.`,
          String.raw`Output layer: $\partial L/\partial b_2=-3$, and $\partial L/\partial w_2=-3\,h=0$ because $h=0$.`,
          String.raw`Hidden layer: $\partial L/\partial h=-3w_2=(-3,-3)$, but the ReLU Jacobian at $z=0$ is $\operatorname{diag}(0,0)$, so $\partial L/\partial z=0$ and therefore $\partial L/\partial W_1=0$ and $\partial L/\partial b_1=0$. The framework default $\operatorname{ReLU}'(0)=0$ was verified in PyTorch.`,
          "Only $b_2$ moves: the model learns the average target, but the hidden layer is dead and stays dead since $h$ remains zero. With a tanh activation the derivative at 0 equals 1, so the weights would receive gradients, but both hidden units would still receive identical updates (symmetry), which is why random initialization is needed in any case."
        ]
      },
      {
        tag: "Real world · sequence modeling",
        title: "The product of Jacobians through time in a recurrent network",
        question: String.raw`In a tanh RNN $h_{t}=\tanh(Wh_{t-1})$ each step has Jacobian $J_t=\operatorname{diag}(1-h_t^2)\,W$, and the gradient across 20 steps is multiplied by $\prod_tJ_t$. For $h_0=(0.3,-0.2)$ and $W=cI$, the product norm is 0.525 for $c=1$, $9.9\times10^{-14}$ for $c=2$ and $7.7\times10^{-28}$ for $c=3$. Explain these numbers and what practitioners do about them.`,
        hint: String.raw`Look at the factor $1-h^2$. For large $c$ the state saturates near $\pm1$ and the derivative of tanh is small.`,
        answer: [
          String.raw`With $c=1$ the state decays toward zero (it stays in the linear region) and each step multiplies by about $1-h^2\approx0.9$ to $1$, so over 20 steps the product norm is about 0.5, which is mild shrinkage.`,
          String.raw`With $c=2$ the state is pushed to about $\pm0.96$, where $\tanh'\approx0.083$. The per-step factor is about $2\times0.083\approx0.166$ once saturated, and $0.166^{20}\approx10^{-16}$. The first few steps, while the state is still small, have a factor near 2, which lifts the observed total to about $10^{-13}$.`,
          "With $c=3$ the state saturates harder, the derivative falls further, and the 20-step product collapses to $10^{-28}$. Larger recurrent weights make gradients vanish in a saturating network, the opposite of the intuition from linear systems where large weights explode.",
          "Remedies: gating (LSTM and GRU) creates paths with Jacobian close to the identity, orthogonal or unitary initialization keeps singular values near 1, gradient clipping handles the rare explosions, and attention shortens the path between distant positions to one step."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Log-determinant of a residual flow via a trace series",
        question: String.raw`A residual layer $y=x+f(x)$ has Jacobian $I+J_f$. At a point $J_f=\begin{pmatrix}0.2&0.1\\0&0.3\end{pmatrix}$. Compute $\ln\det(I+J_f)$ exactly, then with the series $\sum_{k\ge1}(-1)^{k+1}\operatorname{tr}(J_f^k)/k$ using the first four partial sums. When is the series valid, and how can it be estimated for large $d$?`,
        hint: String.raw`$\ln\det(I+J)=\operatorname{tr}\ln(I+J)$, and the logarithm series converges when the spectral radius of $J$ is below 1.`,
        answer: [
          String.raw`Exactly: $I+J_f=\begin{pmatrix}1.2&0.1\\0&1.3\end{pmatrix}$ has determinant $1.56$, so $\ln\det=0.44469$.`,
          String.raw`The traces are $\operatorname{tr}J=0.5$, $\operatorname{tr}J^2=0.04+0.09=0.13$, $\operatorname{tr}J^3=0.035$, $\operatorname{tr}J^4=0.0097$. The partial sums are $0.5$, then $0.5-0.065=0.435$, then $0.44667$, then $0.44424$, which oscillate around and converge to $0.44469$.`,
          "The series is valid when the spectral radius of $J_f$ is below 1. Enforcing a Lipschitz constant below 1 on $f$ (spectral normalization) guarantees this and also makes the layer invertible by fixed-point iteration.",
          String.raw`For large $d$ the traces are estimated with Hutchinson's trick, $\operatorname{tr}(J^k)=E[v^\top J^kv]$ with random vectors $v$, which costs $k$ Jacobian-vector products per sample and avoids the $O(d^3)$ determinant. The result is an unbiased estimator if the number of terms is itself randomized.`
        ]
      }
    ]
  },
  "c:gradients-of-common-losses": {
    intro: "A loss scores prediction errors. Mean squared error averages squared residuals, useful for real-valued predictions. Binary logistic loss is the negative log probability given to the correct outcome. Differentiate first with respect to predictions or scores, then through the model to its parameters.",
    formula: String.raw`\ell_{\mathrm{mse}}=\frac1n\sum_i(\hat y_i-y_i)^2,\quad \partial_{\hat y_i}\ell_{\mathrm{mse}}=\frac2n(\hat y_i-y_i),\qquad \ell_{\log}=-y\ln p-(1-y)\ln(1-p),\quad \partial_z\ell_{\log}=p-y,\ p=\sigma(z).`,
    examples: [
      {
        tag: "Interview · data science",
        title: "Which constant minimizes a loss: mean, median or Huber location",
        problem: String.raw`The latency samples $1,2,3,100$ (in milliseconds) need one summary number $c$. Compare the minimizers of squared loss, absolute loss and Huber loss with threshold $\delta=5$ by writing each loss's gradient with respect to $c$ and explaining how an outlier influences each. Compute each minimizer.`,
        steps: [
          String.raw`Squared loss $\tfrac12\sum(c-x_i)^2$ has gradient $\sum(c-x_i)=4c-106$. Setting it to zero gives the mean $c=26.5$. The influence of each point is linear in its distance, so the single outlier at 100 drags the answer to 26.5, far above three of the four points.`,
          String.raw`Absolute loss $\sum|c-x_i|$ has gradient $\sum\operatorname{sign}(c-x_i)$. It vanishes when half the points lie on each side, so any $c\in[2,3]$ is optimal, conventionally the median $2.5$. Each point votes with a fixed weight regardless of distance, so the outlier has influence 1.`,
          String.raw`Huber loss has gradient $\sum\psi(c-x_i)$ with $\psi(r)=\operatorname{clip}(r,-\delta,\delta)$: linear near zero and constant beyond $\pm5$. Set $c=11/3\approx3.667$: the clipped terms are $(-2.667)+(-1.667)+(-0.667)+(+5)$, which sum to zero, so it is the minimizer.`,
          String.raw`Check consistency at the mean: the squared-loss gradient contributions $(c-x_i)$ at $c=26.5$ are $(25.5,\ 24.5,\ 23.5,\ -73.5)$. The outlier produces the largest individual push, while Huber would cap it at 5.`,
          "The ordering of the three answers $2.5<3.67<26.5$ reflects the gradient's shape: bounded influence (absolute, Huber) is robust, unbounded influence (squared) is efficient on clean Gaussian data but fragile. Huber interpolates and has a continuous gradient, which suits gradient-based training."
        ],
        result: String.raw`The minimizers are the mean $26.5$ (squared), the median $2.5$ (absolute) and $3.67$ (Huber, $\delta=5$). The gradient of a loss is the influence function of the estimator, so choosing a loss means choosing how much a single bad point can push. For heavy-tailed data such as latencies, bounded-influence losses give summaries that track typical behavior.`
      },
      {
        tag: "Real world · fraud detection",
        title: "Initializing the output bias from the base rate removes a large wasted gradient",
        problem: String.raw`A fraud model's logit is $z=b+\text{(features)}$ and only 1% of transactions are fraud. With the features' contribution at zero, compare the loss and the bias gradient when $b=0$ and when $b=\ln(0.01/0.99)$. Then see what happens when positives are weighted 99 to 1 for class balance.`,
        steps: [
          String.raw`The cross-entropy gradient with respect to the bias is the mean of $(p-y)$. With $b=0$ the model predicts $p=0.5$ for everything, so the gradient is $0.5-0.01=0.49$, and the loss is $\ln2=0.693$ per example.`,
          "The first steps of training then do nothing except drag the bias down, with large gradients (0.49) that can destabilize other weights through shared optimizer state such as Adam's moments.",
          String.raw`Initialize with the prior log-odds, $b=\ln(0.01/0.99)=-4.595$. Then $p=0.01$, the mean gradient is $0.01-0.01=0$, and the loss starts at the entropy of the base rate, $0.0560$ nats, rather than $0.693$.`,
          String.raw`With class weights of 99 on positives and 1 on negatives the bias gradient becomes $0.01\cdot99(p-1)+0.99\,p=0.99(2p-1)$. At $p=0.01$ this equals $-0.970$, so the loss now pushes the bias up until $p=0.5$: the weighting re-centers the model to predict as if the classes were balanced.`,
          String.raw`This is the right choice when the goal is ranking or recall at a fixed threshold, but the model's outputs are no longer calibrated probabilities. To recover them, apply the log-odds correction $-\ln99$ after training or calibrate on unweighted held-out data.`
        ],
        result: "Prior-based bias initialization starts the loss at $0.056$ with zero bias gradient, compared with $0.693$ and a gradient of $0.49$ at $b=0$. Reweighting changes the stationary point: the gradient is $0.99(2p-1)$ and vanishes at $p=0.5$, so scores must be recalibrated before being read as probabilities. Reading a loss through its gradient predicts both training behavior and what the fitted output means."
      }
    ],
    takeaway: "The logistic shortcut is for the raw score, not the probability. For squared error, check whether the objective averages residuals and includes a factor of one half.",
    practice: [
      {
        tag: "Interview · AI research",
        title: "Gaussian negative log-likelihood with a learned variance",
        question: String.raw`A regression head predicts a mean $\mu$ and log-variance $s=\ln\sigma^2$, and minimizes $\tfrac12\big(s+(y-\mu)^2e^{-s}\big)$. For a residual $d=y-\mu=3$ compute the gradients with respect to $\mu$ and $s$ and the loss for $\sigma^2=1,\ 9,\ 0.25$. What variance minimizes the loss, and why is the loss trained on $s$ rather than $\sigma^2$?`,
        hint: String.raw`$\partial/\partial\mu=-d/\sigma^2$ and $\partial/\partial s=\tfrac12(1-d^2/\sigma^2)$.`,
        answer: [
          String.raw`For $\sigma^2=1$: $\partial_\mu=-3$, $\partial_s=\tfrac12(1-9)=-4$ and the loss is $4.5$. The negative $s$-gradient says to increase the variance.`,
          String.raw`For $\sigma^2=9$: $\partial_\mu=-1/3$, $\partial_s=\tfrac12(1-1)=0$ and the loss is $\tfrac12(\ln9+1)=1.5986$. For $\sigma^2=0.25$: $\partial_\mu=-12$, $\partial_s=\tfrac12(1-36)=-17.5$ and the loss is $17.31$.`,
          String.raw`The loss is minimized at $\sigma^2=d^2=9$, where the $s$-gradient is zero: the model's variance matches the squared residual.`,
          String.raw`Note how the variance reweights the mean's gradient: a large predicted variance shrinks the $\mu$-gradient by $1/\sigma^2$, so the model can ignore hard examples by claiming high uncertainty, and the $\tfrac12 s$ term is the price that stops it from doing so everywhere. Parameterizing by $s$ keeps $\sigma^2=e^s$ positive and the gradients well scaled.`
        ]
      },
      {
        tag: "Real world · LLM training",
        title: "Token-weighted gradient accumulation across uneven micro-batches",
        question: "Two micro-batches contribute to one optimizer step. Micro-batch A has 100 tokens with mean loss 2.0 and B has 300 tokens with mean loss 1.0. What is the correct global mean loss, what does averaging the two means give, and how should the loss be scaled before each backward call so the accumulated gradient equals the global-mean gradient?",
        hint: "The global loss is the sum over tokens divided by the total token count. Gradient is linear in the loss.",
        answer: [
          String.raw`The token-weighted mean is $(100\cdot2.0+300\cdot1.0)/400=500/400=1.25$. Averaging the two micro-batch means gives $1.5$, which overweights the short batch by a factor of three.`,
          String.raw`Since gradients are linear, the global gradient is $\tfrac1{400}\sum_{\text{tokens}}\nabla\ell=\tfrac{100}{400}\bar g_A+\tfrac{300}{400}\bar g_B$, where $\bar g$ denotes each micro-batch's mean gradient.`,
          "So scale micro-batch A's mean loss by $0.25$ and B's by $0.75$ before calling backward, or sum token losses and divide once by the total token count (also across data-parallel workers, which requires an all-reduce of the token count).",
          "Getting this wrong biases training toward sequences in short micro-batches, a known subtle bug in padded or packed batches. The bias is invisible in the loss curve but changes which examples dominate the update."
        ]
      },
      {
        tag: "Real world · risk",
        title: "Quantile (pinball) loss: why its gradient balances counts, not magnitudes",
        question: String.raw`The pinball loss for quantile $\tau$ is $\rho_\tau(r)=\tau\,r$ for $r\ge0$ and $(\tau-1)\,r$ for $r<0$, with $r=y-q$. Derive the gradient of $\sum\rho_\tau(y_i-q)$ with respect to $q$, and show that for $\tau=0.9$ and 10 observations the optimum has 9 below and 1 above. Why is this useful for value-at-risk style forecasts?`,
        hint: String.raw`The derivative with respect to $q$ is $\mathbf 1[y_i<q]-\tau$ for each observation.`,
        answer: [
          String.raw`For $r>0$ (observation above $q$) the loss is $\tau(y-q)$, with derivative $-\tau$ in $q$. For $r<0$ it is $(\tau-1)(y-q)$, with derivative $1-\tau$. So the gradient is $\sum_i\big(\mathbf 1[y_i<q]-\tau\big)$.`,
          String.raw`With $\tau=0.9$ and $q$ between the 9th and 10th sorted observations: nine points lie below, each giving $+0.1$, and one lies above, giving $-0.9$. The total is $0.9-0.9=0$, so $q$ is stationary there.`,
          String.raw`The gradient depends only on how many points lie on each side, not on how far they are. A single extreme loss cannot move the estimate by more than the weight $\tau$ or $1-\tau$, which makes it robust.`,
          "Risk teams train models directly on this loss to forecast a quantile such as a 99% loss threshold. Its minimizer is the true quantile by construction, so a backtest should find about 1% exceedances, which is a transparent check that the forecast is calibrated."
        ]
      }
    ]
  },
  "c:the-softmax-and-cross-entropy-gradient": {
    intro: "Softmax converts raw class scores, called logits, to probabilities that sum to one. Cross-entropy measures how much of the predicted distribution lands on target classes by averaging their negative log probabilities under the target distribution.",
    formula: String.raw`p_i=\frac{e^{z_i}}{\sum_j e^{z_j}},\qquad L=-\sum_i y_i\ln p_i=\ln\sum_i e^{z_i}-y^\top z,\qquad \nabla_z L=p-y\quad(\textstyle\sum_i y_i=1).`,
    examples: [
      {
        tag: "Interview · AI research",
        title: "Stable softmax cross-entropy and its gradient p minus y",
        problem: String.raw`A classifier produces logits $z=(1000,\ 1001,\ 1002)$ and the true class is the first. An interviewer asks you to compute the loss and gradient without overflow, derive why the gradient is simply $p-y$, and say how large the logits can get before float32 and float64 fail if you compute $e^{z}$ directly.`,
        steps: [
          String.raw`Direct evaluation fails: float64 overflows at $e^{709.8}$ and float32 at $e^{88.7}$, so $e^{1000}=\infty$ in both. The stable form subtracts the maximum: $\operatorname{softmax}(z)=\operatorname{softmax}(z-\max z)$, which holds because the common factor $e^{-\max z}$ cancels.`,
          String.raw`With the shifted logits $(-2,-1,0)$ the exponentials are $(0.1353,\ 0.3679,\ 1)$ with sum $1.5032$, so $p=(0.0900,\ 0.2447,\ 0.6652)$ and $\ln\sum e^{z}=1002+\ln1.5032=1002.4076$.`,
          String.raw`The loss for class 0 is $-z_0+\operatorname{lse}(z)=-1000+1002.4076=2.4076$. Always compute it as logsumexp minus the true logit rather than $-\ln p_0$, which can lose precision when $p_0$ is tiny.`,
          String.raw`Gradient: $L=-z_y+\ln\sum_je^{z_j}$, so $\partial L/\partial z_k=-\mathbf 1[k=y]+e^{z_k}/\sum_je^{z_j}=p_k-y_k$. Numerically $(0.0900-1,\ 0.2447,\ 0.6652)=(-0.9100,\ 0.2447,\ 0.6652)$.`,
          "Sanity checks that interviewers like: the gradient sums to zero ($-0.91+0.2447+0.6652=0$), the true-class entry is negative, and the others are positive and bounded by 1. The Jacobian of softmax cancels against the derivative of the log, which is why the combined gradient is so clean and so well behaved."
        ],
        result: String.raw`Loss $=2.4076$ and gradient $=p-y=(-0.910,\ 0.245,\ 0.665)$, computed stably by subtracting the maximum logit and using logsumexp. Fused softmax-cross-entropy kernels exist for exactly this reason: they avoid the overflow, preserve precision in the loss, and use the $p-y$ gradient directly instead of multiplying by an explicit Jacobian.`
      },
      {
        tag: "Real world · LLM training",
        title: "Label smoothing changes the cross-entropy gradient and the optimal logit gap",
        problem: String.raw`A four-token classifier has logits $(2,\ 1,\ 0.1,\ -1)$ and the first token is correct. Compare hard-label cross-entropy with label smoothing $\varepsilon=0.1$ (target $0.925$ on the true class and $0.025$ on each other class): loss, gradient, and what the optimal logit gap becomes.`,
        steps: [
          String.raw`Softmax gives $p=(0.6381,\ 0.2347,\ 0.0954,\ 0.0318)$. The hard loss is $-\ln0.6381=0.4493$ with gradient $p-y=(-0.3619,\ 0.2347,\ 0.0954,\ 0.0318)$ and norm $0.443$.`,
          String.raw`The smoothed target is $q=(1-\varepsilon)y+\varepsilon/K=(0.925,\ 0.025,\ 0.025,\ 0.025)$. The smoothed loss is $-\sum q_k\ln p_k=0.5968$, higher than the hard loss because $p$ is now compared with a less extreme target.`,
          String.raw`The gradient is still $p-q=(-0.2869,\ 0.2097,\ 0.0704,\ 0.0068)$, with norm $0.362$, about 18% smaller. The gradient on the true class is weaker and every wrong class receives a push toward at least $0.025$.`,
          String.raw`At the optimum $p=q$, so the optimal gap between the true logit and each other logit is $\ln(0.925/0.025)=3.61$. With hard labels the optimum is infinite, and reaching $p_y=0.99$ already needs a gap of $\ln(0.99/0.00333)=5.69$, growing without bound as $p_y\to1$.`,
          "Capping the logit gap limits the norm of the final layer's weights, reduces overconfidence, and improves calibration. The cost is that smoothed models carry less information about the relative similarity of wrong classes, a known effect on distillation."
        ],
        result: String.raw`Smoothing raises the loss from $0.449$ to $0.597$, shrinks the gradient norm from $0.443$ to $0.362$, and replaces an unbounded target logit gap with the finite $\ln(0.925/0.025)=3.61$. The gradient formula $p-q$ makes it easy to see exactly how any change to the target distribution affects training.`
      }
    ],
    takeaway: "Adding the same number to all scores leaves the probabilities unchanged. Subtracting their maximum before computing exponentials helps avoid floating-point overflow.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "Why cross-entropy, not mean squared error, on softmax outputs",
        question: String.raw`Logits are $z=(5,0,0)$ and the true class is the third. Compute $p$, the cross-entropy loss and its gradient with respect to $z$, then the same for $\tfrac12\|p-y\|^2$ using the softmax Jacobian. Compare the gradient norms and explain what this says about training with confident wrong predictions.`,
        hint: String.raw`Cross-entropy gradient is $p-y$. The MSE gradient is $J^\top(p-y)$ with $J=\operatorname{diag}(p)-pp^\top$, so component $k$ is $p_k\big((p-y)_k-p^\top(p-y)\big)$.`,
        answer: [
          String.raw`$p=(0.9867,\ 0.00665,\ 0.00665)$, so the third class has tiny probability. Cross-entropy loss is $-\ln0.00665=5.013$.`,
          String.raw`Cross-entropy gradient: $p-y=(0.9867,\ 0.00665,\ -0.99335)$, with norm about $1.40$. It is large exactly because the prediction is confidently wrong.`,
          String.raw`MSE value: $\tfrac12(0.9867^2+0.00665^2+0.99335^2)=0.9802$. Its gradient is $(0.0194,\ -0.0064,\ -0.0130)$ with norm $0.0242$, which is 58 times smaller than the cross-entropy gradient.`,
          String.raw`The factor $p_k$ in the Jacobian multiplies the error, and the saturated softmax has $p_3\approx0.007$, so the MSE gradient nearly vanishes where the error is largest. Cross-entropy has the logarithm's $1/p$ cancel the Jacobian's factor $p$, so the signal stays at full strength. That is the main reason cross-entropy is the loss of choice for classification.`
        ]
      },
      {
        tag: "Real world · transformers",
        title: "Why attention scores are divided by the square root of the key dimension",
        question: String.raw`In attention, scores $q^\top k$ between random unit-variance vectors have standard deviation $\sqrt{d_k}$. A simulation with 10 keys gives mean maximum softmax weight $0.868$ and Jacobian spectral norm $0.149$ at $d_k=64$ without scaling, and $0.321$ and $0.251$ with scaling by $1/\sqrt{d_k}$. Explain the numbers and what happens at $d_k=512$.`,
        hint: String.raw`A softmax with large score spread is nearly one-hot, and the softmax Jacobian $\operatorname{diag}(p)-pp^\top$ is almost zero for one-hot $p$.`,
        answer: [
          String.raw`Without scaling, scores have standard deviation $\sqrt{64}=8$. One key usually dominates, so the mean maximum weight is $0.868$, near one-hot. With scaling the standard deviation is 1 and the weights stay spread out (maximum weight $0.32$ against $0.1$ for uniform).`,
          String.raw`The Jacobian $\operatorname{diag}(p)-pp^\top$ is small when $p$ is near one-hot: for $p=(1,0,\dots)$ it is exactly zero. The unscaled spectral norm is $0.149$, versus $0.251$ when scaled, so gradients to queries and keys are roughly 40% weaker.`,
          "At $d_k=512$ the unscaled version is worse: the maximum weight is $0.952$ and the spectral norm drops to $0.064$. The scaled version barely changes ($0.317$ and $0.252$), which is the point: scaling makes the behavior independent of the head dimension.",
          String.raw`So the factor $1/\sqrt{d_k}$ is a variance normalization that keeps softmax in its sensitive region at initialization. Without it, learning stalls because the softmax saturates, and larger heads would train worse.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Gradient of cross-entropy when the target is not normalized",
        question: String.raw`A multi-hot target $y=(1,1,0)$ is used with $L=-\sum_ky_k\ln p_k$ and predictions $p=(0.5,0.3,0.2)$ from a softmax. Derive the gradient with respect to the logits when $\sum y\ne1$, evaluate it, and explain the consequence for multi-label problems.`,
        hint: String.raw`Differentiate $L=-\sum y_kz_k+(\sum y_k)\,\operatorname{lse}(z)$.`,
        answer: [
          String.raw`Write $L=-\sum_ky_kz_k+\big(\sum_ky_k\big)\ln\sum_je^{z_j}$. Then $\partial L/\partial z_k=-y_k+\big(\sum y\big)p_k$.`,
          String.raw`With $\sum y=2$: gradient $=2p-y=(1,0.6,0.4)-(1,1,0)=(0,\ -0.4,\ 0.4)$. The sum of the gradient entries is $2-2=0$.`,
          "The first class has zero gradient because $p_1=0.5$ is exactly half of the total target mass; the model wants probability $0.5$ on each of the two positive classes, and the second class is under that value ($0.3$) while the third is over ($0.2$ should be $0$).",
          String.raw`The consequence is that softmax forces the positive classes to compete for one unit of probability, so they can never both be near 1. For multi-label problems use independent sigmoids with binary cross-entropy, whose gradient is $p_k-y_k$ per label, or normalize the target (divide by $\sum y$) if you want a distribution.`
        ]
      }
    ]
  },
  "c:computational-graphs": {
    intro: "A computational graph breaks a function into small operations. Each node is a stored value or operation output, and an arrow records a dependency. Compute node values forward; for gradients, propagate sensitivities backward and add them where the same value was used more than once.",
    formula: String.raw`\bar v=\frac{\partial L}{\partial v}=\sum_{u:\ v\text{ feeds }u}\bar u\,\frac{\partial u}{\partial v}\quad\text{for scalar nodes},\qquad \bar L=1.`,
    visual: {kind:"flow",steps:["Input x","First affine score","ReLU activation","Second affine score","Squared loss"],caption:"This two-layer network evaluates left to right; loss sensitivities travel in the opposite order."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Draw the graph for logistic loss and backpropagate every node by hand",
        problem: String.raw`A logistic model has inputs $x=(2,-1)$, weights $w=(0.5,1)$, bias $b=0.1$ and label $y=1$. The graph is $z=w^\top x+b$, $p=\sigma(z)$, $L=-\ln p$. Run the forward pass, then the reverse pass, listing the adjoint (derivative of $L$) at every node, and check it against a single formula.`,
        steps: [
          String.raw`Forward: $z=0.5\cdot2+1\cdot(-1)+0.1=0.1$, $p=\sigma(0.1)=0.52498$, and $L=-\ln0.52498=0.6444$. We store $x$, $w$, $z$ and $p$ because the backward pass needs them.`,
          String.raw`Reverse sweep, starting with $\bar L=1$. Node $p$: $\bar p=-1/p=-1.9048$. Node $z$: $\bar z=\bar p\cdot p(1-p)=-1.9048\cdot0.24938=-0.4750$.`,
          String.raw`Node $b$: the sum $z=\dots+b$ passes the adjoint through, so $\bar b=\bar z=-0.4750$. Node $w$: $z$ depends on $w_i$ with slope $x_i$, so $\bar w=\bar z\,x=(-0.9500,\ 0.4750)$.`,
          String.raw`Node $x$: by the same rule $\bar x=\bar z\,w=(-0.2375,\ -0.4750)$. Each adjoint is the upstream adjoint times the local derivative, summed over all outgoing edges of the node.`,
          String.raw`Closed-form check: for logistic loss with label 1, $\partial L/\partial z=p-1=-0.47502$, which matches $\bar z$. Multiplying by $x$ and $w$ gives the same $\bar w$ and $\bar x$. Note how the two chain-rule factors $-1/p$ and $p(1-p)$ collapsed into $p-1$, which a fused implementation exploits for stability.`
        ],
        result: String.raw`Adjoints: $\bar p=-1.905$, $\bar z=\bar b=-0.475$, $\bar w=(-0.950,\ 0.475)$ and $\bar x=(-0.2375,\ -0.475)$, matching $p-1$ times the local factors. A computational graph turns the chain rule into bookkeeping: store forward values, then visit nodes in reverse topological order and accumulate adjoints.`
      },
      {
        tag: "Real world · LLM training",
        title: "Activation memory and checkpointing: trading recomputation for memory",
        problem: "A 48-layer network stores 1.5 GB of activations per layer for one batch, so the backward pass would need 72 GB. With gradient checkpointing you save the input of every 7th layer and recompute the layers in a segment while backpropagating through it. Estimate memory and extra compute, and find the best segment length.",
        steps: [
          String.raw`Without checkpointing every layer's activations must stay alive until its backward step: $48\times1.5=72$ GB.`,
          String.raw`With segments of length $s=7$ there are about $48/7\approx7$ saved checkpoints ($10.5$ GB) plus one segment of $7$ layers recomputed at a time ($10.5$ GB), for a total of about $21$ GB.`,
          String.raw`The cost is one additional forward pass: forward costs 1 unit, backward about 2, so training goes from 3 to 4 units, which is $+33\%$ compute.`,
          String.raw`General model: memory $=(L/s+s)\cdot m$ where $m=1.5$ GB. This is minimized when $L/s=s$, that is $s=\sqrt L=\sqrt{48}\approx6.9$, giving $2\sqrt{48}\cdot1.5\approx20.8$ GB.`,
          String.raw`So memory falls from $O(L)$ to $O(\sqrt L)$, 3.5 times smaller here, in exchange for 33% more compute. In practice teams checkpoint selectively (recompute cheap operations such as activations and normalization, keep expensive matrix products), which recovers most of the savings with a smaller recompute cost.`
        ],
        result: String.raw`Activation memory drops from 72 GB to about 21 GB (best case $\approx20.8$ GB at $s\approx\sqrt{48}$) at about 33% more compute. Seeing training as a graph with stored intermediate values makes this trade visible, and it is why long-context training depends on checkpointing, offloading, or both.`
      }
    ],
    takeaway: "If one node is used twice, its gradient is the sum of contributions from both uses, not the contribution from the path visited last.",
    practice: [
      {
        tag: "Real world · reinforcement learning",
        title: "Cutting the graph: why the bootstrap target must be detached",
        question: String.raw`A value model is $Q(s)=\theta s$. For a transition with $s=1$, $s'=2$, $r=1$, $\gamma=0.9$ and $\theta=0.5$, the loss is $\tfrac12\big(Q(s)-(r+\gamma Q(s'))\big)^2$. Compute the TD error and the gradient with respect to $\theta$ when the target is treated as a constant and when it is not. Which one is the intended algorithm?`,
        hint: String.raw`Without detaching, the target also depends on $\theta$ through $Q(s')=\theta s'$, so the derivative of the bracket is $s-\gamma s'$ rather than $s$.`,
        answer: [
          String.raw`Prediction $Q(s)=0.5$, target $=1+0.9\cdot0.5\cdot2=1.9$, so the TD error is $\delta=0.5-1.9=-1.4$.`,
          String.raw`With the target detached (a constant), $\partial L/\partial\theta=\delta\cdot s=-1.4$. The negative sign says to raise $\theta$, which moves the prediction toward the target.`,
          String.raw`Without detaching, the bracket is $\theta s-r-\gamma\theta s'$, whose derivative is $s-\gamma s'=1-1.8=-0.8$, so the gradient is $-1.4\cdot(-0.8)=+1.12$. The sign flips: the update now lowers $\theta$, because raising $\theta$ would raise the target faster than the prediction.`,
          "Semi-gradient TD (detach) is the intended algorithm. The sign flip shows what happens if the graph is not cut: the optimizer chases a moving target and training can diverge, which is why deep Q-learning uses stop-gradient and often a slowly updated target network."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "A node used twice: accumulating adjoints over multiple paths",
        question: String.raw`Let $a=x^2$, $b=3x$, $s=a+b$ and $L=s\cdot a$. At $x=2$ compute every forward value, then the adjoints $\bar s,\bar a,\bar b$ and $\bar x$ by reverse accumulation. Verify with the closed-form derivative of $L(x)$.`,
        hint: "Node $a$ feeds two nodes, $s$ and $L$, so its adjoint is the sum of two contributions.",
        answer: [
          "Forward: $a=4$, $b=6$, $s=10$, $L=40$.",
          String.raw`Reverse: $\bar L=1$. For $L=s\cdot a$ the direct adjoints are $\bar s=a=4$ and a direct contribution $s=10$ to $\bar a$.`,
          String.raw`The node $a$ also feeds $s=a+b$, so it receives $\bar s\cdot1=4$ more. Therefore $\bar a=10+4=14$ and $\bar b=\bar s=4$.`,
          String.raw`Finally $x$ feeds both $a$ and $b$: $\bar x=\bar a\cdot2x+\bar b\cdot3=14\cdot4+4\cdot3=68$.`,
          String.raw`Check: $L(x)=x^4+3x^3$, so $L'(x)=4x^3+9x^2$, which at $x=2$ is $32+36=68$. Forgetting to sum over both edges of $a$ gives $\bar a=10$ and a wrong answer $52$, the most common bug when implementing autodiff by hand.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Shared subexpressions: why reverse accumulation is linear and path enumeration is exponential",
        question: String.raw`Consider the chain $x_{i+1}=\sin x_i+\cos x_i$ starting from $x_0=0.5$, where each $x_i$ is used twice. Compute $x_1,x_2,x_3$, the local factors $\cos x_i-\sin x_i$, and the derivative $\partial x_3/\partial x_0$. How many paths does a naive sum-over-paths enumerate for $k$ steps?`,
        hint: String.raw`The derivative is the product of local factors. Each step has two paths (through $\sin$ and through $\cos$).`,
        answer: [
          "The values are $x_1=1.3570$, $x_2=1.1894$, $x_3=1.3004$.",
          String.raw`The local factors $\cos x_i-\sin x_i$ at $x_0,x_1,x_2$ are $0.3982$, $-0.7651$ and $-0.5559$. Each combines the two paths of that step into one number.`,
          String.raw`The derivative is the product $0.3982\cdot(-0.7651)\cdot(-0.5559)=0.1694$, which agrees with a finite-difference check.`,
          String.raw`Enumerating paths separately gives $2^k$ terms: $8$ for $k=3$, but $2^{30}\approx1.07\times10^9$ for 30 steps. Reverse accumulation visits each node once and merges the two edges immediately, so the cost is linear in the number of steps.`,
          "This is dynamic programming on a DAG, and the reason backpropagation is practical in deep networks with skip connections, where the number of distinct paths is astronomical but the number of nodes is not."
        ]
      }
    ]
  },
  "c:forward-mode-versus-reverse-mode-autodiff": {
    intro: "Automatic differentiation, or autodiff, uses exact local derivative rules up to floating-point arithmetic. Forward mode pushes an input tangent through the computation and finds how all outputs respond to one input direction. Reverse mode pulls one output sensitivity backward to all inputs.",
    formula: String.raw`\text{forward mode: }v\mapsto Jv,\qquad \text{reverse mode: }u\mapsto J^\top u.`,
    visual: {kind:"flow",steps:["Input directions move forward","Local derivative rules","Output sensitivities move backward"],caption:"Forward and reverse sweeps use the same local derivatives but propagate opposite kinds of information in opposite directions."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Compute the same gradient in forward mode and reverse mode, and count the sweeps",
        problem: String.raw`For $f(x_1,x_2)=\ln x_1+x_1x_2-\sin x_2$ at $(2,5)$, compute $f$ and the gradient by forward mode (dual numbers) and by reverse mode, and explain how many passes each needs for a function with $n$ inputs and $m$ outputs.`,
        steps: [
          String.raw`Forward values: $v_3=\ln2=0.6931$, $v_4=x_1x_2=10$, $v_5=\sin5=-0.9589$, so $f=v_3+v_4-v_5=11.652$.`,
          String.raw`Forward mode with seed $\dot x=(1,0)$ propagates tangents alongside values: $\dot v_3=1/x_1=0.5$, $\dot v_4=\dot x_1x_2+x_1\dot x_2=5$, $\dot v_5=\cos5\cdot0=0$, so $\dot f=0.5+5-0=5.5=\partial f/\partial x_1$. One sweep gives one column of the Jacobian, so a second sweep with seed $(0,1)$ is needed for $\partial f/\partial x_2$.`,
          String.raw`Reverse mode seeds the output, $\bar f=1$, and sweeps backward: $\bar v_3=1$, $\bar v_4=1$, $\bar v_5=-1$. Then $\bar x_1=\bar v_3/x_1+\bar v_4x_2=0.5+5=5.5$ and $\bar x_2=\bar v_4x_1+\bar v_5\cos5=2-0.2837=1.7163$.`,
          String.raw`The reverse sweep produced both partials at once: $\nabla f=(5.5,\ 1.7163)$, which matches finite differences. One reverse sweep gives one row of the Jacobian (one output's full gradient).`,
          String.raw`So forward mode costs about $n$ sweeps (one per input) and reverse mode about $m$ sweeps (one per output), each at a small constant multiple of the function's cost. Reverse mode wins for $n\gg m$, such as one scalar loss with millions of parameters, while forward mode wins for few inputs and many outputs.`
        ],
        result: String.raw`$f=11.652$ and $\nabla f=(5.5,\ 1.7163)$ from both modes. Reverse mode needed one sweep for the whole gradient and forward mode two, but reverse mode must store the intermediate values. The choice is governed by the Jacobian's shape: $n$ sweeps forward, $m$ sweeps reverse.`
      },
      {
        tag: "Real world · quant finance",
        title: "Adjoint differentiation for risk on thousands of inputs",
        problem: "A bank's valuation adjustment (XVA) run depends on 5000 market inputs such as curve points and volatilities, and one revaluation takes 2 seconds. Compare central bump-and-reprice with adjoint algorithmic differentiation (AAD), assuming a gradient costs about 5 times a revaluation, and name one caveat.",
        steps: [
          String.raw`Bump-and-reprice with central differences needs two revaluations per input plus the base: $2\times5000+1=10{,}001$ runs of 2 seconds each, so $20{,}002$ s, about $5.56$ hours.`,
          "Forward-mode AD is similar in spirit: it needs one sweep per input, so about 5000 sweeps at a small multiple of the base cost, which is no better in scaling.",
          "Reverse mode (adjoint) produces the gradient of one scalar output with respect to all 5000 inputs in one backward sweep. Published experience puts the cost at roughly 3 to 10 times a revaluation, so with a factor of 5 it is about 10 s.",
          String.raw`The speedup is $20{,}002/10\approx2000\times$, and the sensitivities are exact derivatives of the program, not finite-difference approximations with step-size error. That moves risk from an overnight batch to near real time.`,
          "Caveats: reverse mode stores the whole computation (memory grows with path count, mitigated by checkpointing), the code must be differentiable end to end, and pathwise derivatives of discontinuous payoffs are zero almost everywhere (a digital option's pathwise delta is 0), so those need smoothing or likelihood-ratio methods."
        ],
        result: "Bump-and-reprice takes about 5.6 hours; one adjoint sweep takes about 10 seconds, roughly 2000 times faster under the stated cost model, with exact (not bumped) sensitivities. The advantage scales with the number of inputs because one reverse sweep returns all partials of a scalar output, which is why AAD became standard for large derivative books."
      }
    ],
    takeaway: "One reverse pass can get a scalar loss's full gradient, but it typically needs saved intermediate values or recomputation. Mode choice depends on which derivative products you need.",
    practice: [
      {
        tag: "Interview · ML research",
        title: "Matrix-chain ordering: forward and reverse mode multiply the same Jacobians in different orders",
        question: String.raw`A network's Jacobian is $J=J_3J_2J_1$ with shapes $J_3:2\times1000$, $J_2:1000\times1000$, $J_1:1000\times5$. Count the multiply-adds to compute $J$ by forward mode (starting with $J_2J_1$) and by reverse mode (starting with $J_3J_2$). Which is better and when would the other win?`,
        hint: String.raw`A product of an $a\times b$ and $b\times c$ matrix costs $abc$ multiply-adds.`,
        answer: [
          String.raw`Forward order: $J_2J_1$ costs $1000\cdot1000\cdot5=5\times10^6$, then $J_3(J_2J_1)$ costs $2\cdot1000\cdot5=10^4$. Total $5.01\times10^6$.`,
          String.raw`Reverse order: $J_3J_2$ costs $2\cdot1000\cdot1000=2\times10^6$, then $(J_3J_2)J_1$ costs $2\cdot1000\cdot5=10^4$. Total $2.01\times10^6$, which is $2.49\times$ cheaper.`,
          "Reverse wins because the output dimension (2) is smaller than the input dimension (5): carrying a $2$-row matrix backward is cheaper than carrying a $5$-column matrix forward through the wide layer. With 5 outputs and 2 inputs the ordering would flip.",
          "Real networks have one scalar loss and millions of inputs, so reverse mode is far ahead. Optimal bracketing of a general chain is the matrix-chain-ordering problem, but forward and reverse are the two practical extremes."
        ]
      },
      {
        tag: "Real world · system identification",
        title: "Fitting 3 parameters to 10,000 residuals: forward mode is the right choice",
        question: String.raw`A Gauss-Newton fit has 3 parameters and 10,000 residuals, so the Jacobian is $10{,}000\times3$. How many sweeps does forward mode need versus reverse mode, how much memory does the Jacobian take in float64, and which mode would you pick? Compare with a neural network with $10^7$ parameters and one loss.`,
        hint: "Forward mode costs one sweep per input (parameter), reverse mode one sweep per output (residual).",
        answer: [
          "Forward mode: one sweep per parameter, so 3 sweeps, each returning a whole column of 10,000 sensitivities. Reverse mode: one sweep per residual, so 10,000 sweeps.",
          String.raw`The Jacobian has $30{,}000$ entries, which is $30{,}000\times8=240$ kB in float64, tiny. Gauss-Newton then solves $(J^\top J)\Delta=-J^\top r$ with a $3\times3$ system.`,
          "Choose forward mode: about 3 function-cost sweeps, with no tape to store, against about 10,000 sweeps for reverse mode, a roughly 3000-fold difference in the opposite direction from the usual deep-learning case.",
          "For a network with $10^7$ parameters and one scalar loss the counts flip: forward mode would need $10^7$ sweeps and reverse mode only one. The rule is to count the smaller side of the Jacobian and sweep along it."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Gradient of a product of n numbers with prefix and suffix products",
        question: String.raw`For $f(x)=\prod_{i=1}^nx_i$, a common shortcut is $\partial f/\partial x_i=f/x_i$. Show that it fails when some $x_i=0$ using $x=(2,3,0,5)$. Then compute the gradient with prefix and suffix products, and compare the multiplication counts for $n=1000$.`,
        hint: String.raw`Define $P_i=x_1\cdots x_i$ and $S_i=x_i\cdots x_n$. Then $\partial f/\partial x_i=P_{i-1}S_{i+1}$.`,
        answer: [
          "With $x=(2,3,0,5)$, $f=0$. The shortcut $f/x_3$ gives $0/0$ for the third entry, and the other entries give $0$, so it fails exactly where the true gradient is nonzero.",
          String.raw`Prefixes: $P=(2,6,0,0)$ and suffixes $S=(0,0,0,5)$ (with $P_0=S_5=1$). Then $\partial f/\partial x_3=P_2S_4=6\cdot5=30$, and every other entry contains a factor of the zero, so $\nabla f=(0,0,30,0)$.`,
          "Cost: computing each partial as a separate product takes about $n-2$ multiplications, so about $n(n-2)=998{,}000$ for $n=1000$. Prefix and suffix products take about $n$ each and one combination per entry, about $3n=3000$ in total.",
          "This is exactly what reverse mode does automatically: the stored prefix products are the forward values and the suffix products are the adjoints accumulating backward. It is also numerically safer than dividing, which breaks on zeros and amplifies rounding when an $x_i$ is tiny."
        ]
      }
    ]
  },
  "c:backpropagation-through-a-linear-layer": {
    intro: "A linear layer in machine learning usually includes a bias, making it affine. Backpropagation starts with the loss sensitivity at the layer output and distributes it to the bias, the weights, and the incoming features. Each weight affects one output through one input feature.",
    formula: String.raw`y=Wx+b,\quad g=\nabla_yL,\qquad \nabla_WL=gx^\top,\quad \nabla_bL=g,\quad \nabla_xL=W^\top g.`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Backward pass of a batched linear layer with explicit numbers",
        problem: String.raw`A linear layer computes $Y=XW^\top+b$ for a batch $X=\begin{pmatrix}1&2&3\\0&-1&2\end{pmatrix}$, weights $W=\begin{pmatrix}1&0&2\\-1&1&0\end{pmatrix}$ and bias $b=(0.5,-0.5)$. The upstream gradient is $G=\partial L/\partial Y=\begin{pmatrix}1&2\\3&-1\end{pmatrix}$. Compute $Y$, $\partial L/\partial W$, $\partial L/\partial b$ and $\partial L/\partial X$, and show the shape logic you use to avoid transpose errors.`,
        steps: [
          String.raw`Forward: row 1 of $X$ gives $(1+0+6+0.5,\ -1+2+0-0.5)=(7.5,\ 0.5)$ and row 2 gives $(0+0+4+0.5,\ 0-1+0-0.5)=(4.5,\ -1.5)$, so $Y=\begin{pmatrix}7.5&0.5\\4.5&-1.5\end{pmatrix}$ with shape $2\times2$ (batch by outputs).`,
          String.raw`Weights: $\partial L/\partial W=G^\top X$. Shapes: $G^\top$ is $2\times2$ (outputs by batch) and $X$ is $2\times3$, so the result is $2\times3$, the shape of $W$. Numerically row 1 is $1\cdot(1,2,3)+3\cdot(0,-1,2)=(1,-1,9)$ and row 2 is $2\cdot(1,2,3)-1\cdot(0,-1,2)=(2,5,4)$.`,
          String.raw`Bias: the bias is added to every row, so its gradient sums the upstream gradient over the batch: $\partial L/\partial b=\sum_{\text{rows}}G=(1+3,\ 2-1)=(4,\ 1)$.`,
          String.raw`Inputs: $\partial L/\partial X=GW$, with shapes $(2\times2)(2\times3)=2\times3$. Row 1 is $1\cdot(1,0,2)+2\cdot(-1,1,0)=(-1,2,2)$ and row 2 is $3\cdot(1,0,2)-1\cdot(-1,1,0)=(4,-1,6)$.`,
          String.raw`Verification: central finite differences on every entry of $W$, $b$ and $X$ reproduce these values. The shape rule is a reliable guard: every gradient has the shape of its variable, and each product must contract the batch dimension for parameters (so $G^\top X$) and the output dimension for inputs ($GW$).`
        ],
        result: String.raw`$\partial L/\partial W=\begin{pmatrix}1&-1&9\\2&5&4\end{pmatrix}$, $\partial L/\partial b=(4,1)$ and $\partial L/\partial X=\begin{pmatrix}-1&2&2\\4&-1&6\end{pmatrix}$. The backward pass of a linear layer is two matrix multiplications plus a column sum, so it costs twice the forward matmul, and the shape-matching rule catches almost every transpose mistake before any numbers are computed.`
      },
      {
        tag: "Real world · LLM training",
        title: "Counting FLOPs for backpropagation: where the factor 6 in 6ND comes from",
        problem: String.raw`A transformer layer has a $4096\times4096$ weight matrix and processes 8192 tokens per batch. Count the FLOPs of the forward and backward passes of this one matmul, derive the $6ND$ rule for training cost, and estimate the GPU time to train a 7-billion-parameter model on $10^{12}$ tokens with A100-class accelerators.`,
        steps: [
          String.raw`The forward matmul multiplies $8192\times4096$ by $4096\times4096$. Each output element needs 4096 multiply-adds, which is $2\times4096$ FLOPs, so the total is $2\cdot8192\cdot4096^2\approx2.75\times10^{11}$ FLOPs.`,
          String.raw`The backward pass has two matrix products of identical size, $\partial L/\partial W=G^\top X$ and $\partial L/\partial X=GW$, so it costs $2\times2.75\times10^{11}$. Forward plus backward is three matmuls: $8.25\times10^{11}$ FLOPs per layer per batch.`,
          String.raw`Per parameter per token, forward costs 2 FLOPs and backward 4, so training costs about $6$ FLOPs per parameter per token: $C\approx6ND$. For $N=7\times10^9$ and $D=10^{12}$ this is $4.2\times10^{22}$ FLOPs.`,
          String.raw`An A100 sustains about $312$ TFLOP/s in bf16 at peak, and typical training reaches 40% utilization, so $1.25\times10^{14}$ FLOP/s. Time is $4.2\times10^{22}/1.25\times10^{14}\approx3.4\times10^8$ GPU-seconds, about $93{,}500$ GPU-hours.`,
          "On 1024 GPUs that is about $91$ hours, or 3.8 days, ignoring failures, restarts and evaluation. Gradient checkpointing would add roughly a third more compute to the forward part, raising the factor from 6 toward 8."
        ],
        result: String.raw`One linear layer costs about $2.75\times10^{11}$ FLOPs forward and $5.5\times10^{11}$ backward, so training is about $6ND$ FLOPs: $4.2\times10^{22}$ for 7B parameters on $10^{12}$ tokens, around 93,500 A100-hours (3.8 days on 1024 GPUs at 40% utilization). Counting the backward matmuls explains why training costs three times inference per token and lets you budget a run in advance.`
      }
    ],
    takeaway: "For shared weights and bias, add contributions across examples. If the loss is a batch average, divide by batch size only if the upstream gradients have not already been averaged.",
    practice: [
      {
        tag: "Real world · mixed precision",
        title: "Gradient underflow in half precision and how loss scaling fixes it",
        question: String.raw`The smallest positive subnormal in fp16 is $5.96\times10^{-8}$ and the smallest normal is $6.10\times10^{-5}$. A gradient entry of $2\times10^{-8}$ flows backward through a linear layer in fp16. What is stored, what happens with a loss scale of 1024, and why must the scaled gradients be unscaled in float32 before the optimizer step?`,
        hint: "Gradients scale linearly with the loss, since backward is a linear map of the upstream gradient. Quantize to multiples of the subnormal spacing.",
        answer: [
          String.raw`The value $2\times10^{-8}$ is below half the smallest subnormal ($2.98\times10^{-8}$), so it rounds to exactly 0 and the information is lost.`,
          String.raw`With loss scale $S=1024$ every gradient is multiplied by 1024, so the entry becomes $2.048\times10^{-5}$. It is now a representable subnormal; the nearest value is $344\times5.96\times10^{-8}=2.0504\times10^{-5}$.`,
          String.raw`Unscaling divides by 1024 in float32: $2.0504\times10^{-5}/1024=2.0023\times10^{-8}$, within 0.12% of the true value, instead of a zero.`,
          "The unscale must happen before clipping, weight decay and the optimizer update, otherwise the update is 1024 times too large. Large scale risks overflow (fp16 maximum is 65504), so dynamic loss scaling lowers the scale when an infinity or NaN appears and raises it periodically. With bf16, which has the exponent range of float32, loss scaling is unnecessary."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Per-example gradient norms of a linear layer without materializing the gradients",
        question: String.raw`For one example a linear layer has input $x=(2,-1)$ and upstream gradient $g=(1,2)$, so its weight gradient is the outer product $gx^\top$. Show that its Frobenius norm equals $\|g\|\,\|x\|$. Then compare the memory for 32 per-example gradients of a $4096\times4096$ layer with storing only the vectors for 8192-dimensional pairs, and say why this is useful.`,
        hint: String.raw`$\|gx^\top\|_F^2=\sum_{i,j}g_i^2x_j^2=\|g\|^2\|x\|^2$.`,
        answer: [
          String.raw`The outer product is $\begin{pmatrix}2&-1\\4&-2\end{pmatrix}$ with squared Frobenius norm $4+1+16+4=25$, so the norm is 5. And $\|g\|\|x\|=\sqrt5\cdot\sqrt5=5$. In general the double sum factors into $(\sum g_i^2)(\sum x_j^2)$.`,
          String.raw`Materializing 32 per-example gradients of a $4096^2$ layer needs $32\times4096^2\times4$ bytes $=2.15$ GB. Storing the vectors $x$ and $g$ (4096 entries each) for 32 examples takes $32\times8192\times4\approx1$ MB, about 2000 times less.`,
          "This is the \"ghost norm\" trick: it gives each example's gradient norm from quantities the backward pass already computes, with no per-example weight gradient. For sequences the identity needs a sum over positions, but the same principle applies.",
          String.raw`It makes per-example gradient clipping, as used in differentially private training, affordable for large models, and the same norms serve to detect outlier examples or compute influence-style diagnostics. Note the batch gradient $G^\top X$ has rank at most the batch size, which is why low-rank structure appears in fine-tuning updates.`
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Mean versus sum reduction changes gradients by the batch size",
        question: String.raw`A linear unit $\hat y=w^\top x+b$ gets a batch $X=\begin{pmatrix}1&2\\3&1\end{pmatrix}$ with per-example upstream gradients $\partial\ell_i/\partial\hat y_i=(2,-1)$. Compute $\nabla_w$ and $\nabla_b$ when the loss is the sum over the batch and when it is the mean. How does this affect learning-rate choice when you change the batch size?`,
        hint: String.raw`The weight gradient is $X^\top g$ and the bias gradient is $\sum g_i$. The mean reduction divides every upstream gradient by $B=2$.`,
        answer: [
          String.raw`Sum reduction: $\nabla_w=X^\top g=\begin{pmatrix}1&3\\2&1\end{pmatrix}\begin{pmatrix}2\\-1\end{pmatrix}=(2-3,\ 4-1)=(-1,\ 3)$ and $\nabla_b=2-1=1$.`,
          String.raw`Mean reduction: the upstream gradients become $(1,-0.5)$, so $\nabla_w=(1-1.5,\ 2-0.5)=(-0.5,\ 1.5)$ and $\nabla_b=0.5$. Everything is exactly halved.`,
          "With a sum, the gradient scale grows in proportion to the batch size, so a learning rate tuned at one batch size is effectively multiplied by $B$ at another. With a mean, the gradient has a stable scale (and lower variance as $B$ grows).",
          "That is why the common practice is mean reduction plus the linear scaling rule (multiply the learning rate with the batch size, with warmup) for large-batch training. The reduction convention must match across data-parallel workers, or all-reduced gradients will be off by the world size."
        ]
      }
    ]
  },
  "c:vector-jacobian-products": {
    intro: "A vector-Jacobian product, or VJP, computes a weighted sum of the Jacobian rows. The weights are upstream output sensitivities. Reverse-mode systems compute this product directly, so they do not have to allocate every entry of a large Jacobian.",
    formula: String.raw`\operatorname{VJP}_F(x;u)=J_F(x)^\top u=\nabla_x\big(u^\top F(x)\big)\quad(u\text{ fixed}).`,
    examples: [
      {
        tag: "Interview · ML",
        title: "Apply the softmax Jacobian-transpose to a vector without forming the Jacobian",
        problem: String.raw`For logits $z=(1,2,3)$ the softmax output is $p=(0.0900,\ 0.2447,\ 0.6652)$. An upstream gradient $u=(1,0,0)$ arrives. Compute the vector-Jacobian product $J^\top u$ with the formula $p\odot(u-p^\top u)$, verify it against the explicit Jacobian, and discuss the cost for a vocabulary of 50{,}000 tokens.`,
        steps: [
          String.raw`The softmax Jacobian is $J=\operatorname{diag}(p)-pp^\top$, which is symmetric, so $J^\top u=Ju=p\odot u-p\,(p^\top u)$.`,
          String.raw`Compute the scalar $p^\top u=0.0900$. Then $u-p^\top u\,\mathbf 1=(0.9100,\ -0.0900,\ -0.0900)$.`,
          String.raw`Multiply elementwise by $p$: $J^\top u=(0.0900\cdot0.9100,\ 0.2447\cdot(-0.0900),\ 0.6652\cdot(-0.0900))=(0.0819,\ -0.0220,\ -0.0599)$.`,
          String.raw`Check with the explicit matrix: the first column of $J$ is $(p_1(1-p_1),\ -p_2p_1,\ -p_3p_1)=(0.0819,\ -0.0220,\ -0.0599)$, which matches. The entries sum to zero, as they must since softmax outputs always sum to 1.`,
          String.raw`Cost: the explicit Jacobian for a 50{,}000-token vocabulary has $2.5\times10^9$ entries, which is $10$ GB in float32, per position. The VJP formula needs one dot product and one elementwise product, $O(V)$ work and memory ($200$ KB). The same trick is why softmax backward is cheap in a language model.`
        ],
        result: String.raw`$J^\top u=p\odot(u-p^\top u)=(0.0819,\ -0.0220,\ -0.0599)$, equal to the explicit calculation. A VJP delivers the product of the Jacobian with a vector at the cost of the function itself, so autodiff never builds the Jacobian, which for a 50,000-way softmax would cost 10 GB per position.`
      },
      {
        tag: "Real world · adversarial robustness",
        title: "One VJP gives the gradient of a logit margin, and the attack that follows",
        problem: String.raw`A linear classifier has logits $z=Wx$ with $W=\begin{pmatrix}1&2\\0&1\\-1&1\end{pmatrix}$ and input $x=(1,1)$, so $z=(3,1,0)$ and class 0 wins. A security team wants the smallest perturbation that makes class 1 win. Use a vector-Jacobian product to get the direction and compute the required size in L2 and L-infinity norms.`,
        steps: [
          String.raw`The margin to attack is $m(x)=z_1-z_0$, currently $1-3=-2$. We need $m\ge0$.`,
          String.raw`The gradient of the margin is one VJP with the seed vector $u=e_1-e_0=(-1,1,0)$: $\nabla_xm=W^\top u=(1\cdot(-1)+0+0,\ 2\cdot(-1)+1)=(-1,\ -1)$.`,
          String.raw`Since the model is linear, moving along $\delta=t\,\nabla_xm$ raises the margin by $t\|\nabla_xm\|^2=2t$. Setting $-2+2t=0$ gives $t=1$, so $\delta=(-1,-1)$ with L2 size $\sqrt2=1.414$. Equivalently the L2 distance to the boundary is $|m|/\|\nabla m\|=2/\sqrt2$.`,
          String.raw`Under an L-infinity budget the best perturbation is $\varepsilon\cdot\operatorname{sign}(\nabla m)$, which raises the margin by $\varepsilon\|\nabla m\|_1=2\varepsilon$. So $\varepsilon=1$ suffices: the same $\delta=(-1,-1)$, landing on $x=(0,0)$, where all logits are 0 (a tie).`,
          String.raw`For a real image model the Jacobian is $1000\times150{,}528$ (about $602$ MB), but one reverse pass gives $W^\top u$ for the chosen seed at the cost of one backward pass. That is how adversarial examples are generated at scale.`
        ],
        result: String.raw`The margin gradient from one VJP is $(-1,-1)$, so the smallest L2 perturbation has size $\sqrt2\approx1.414$ and the smallest L-infinity perturbation has $\varepsilon=1$. Reverse mode with a one-hot-difference seed yields the gradient of any logit margin without forming the full Jacobian, which makes both attacks and certified-robustness checks computationally feasible.`
      }
    ],
    takeaway: "Some texts write the VJP as the row vector u transpose times J. Here it is stored as the equivalent transposed column, with one component per input.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Compute a VJP for a map from R3 to R2",
        question: String.raw`Let $F(x)=\big(x_1+x_2+x_3,\ x_1^2+x_2^2+x_3^2\big)$ at $x=(1,2,3)$. Write the Jacobian, compute $J^\top u$ for $u=(2,-1)$, and explain the cost relative to forming $J$ when $x$ has $10^6$ entries.`,
        hint: String.raw`Row 1 of $J$ is $(1,1,1)$ and row 2 is $2x^\top$. The VJP is the combination $u_1\cdot\text{row}_1+u_2\cdot\text{row}_2$.`,
        answer: [
          String.raw`The Jacobian is $J=\begin{pmatrix}1&1&1\\2&4&6\end{pmatrix}$ (rows are outputs, columns inputs).`,
          String.raw`$J^\top u=u_1(1,1,1)+u_2(2,4,6)=(2,2,2)-(2,4,6)=(0,\ -2,\ -4)$.`,
          String.raw`Interpretation: $u$ is the gradient of a downstream scalar loss with respect to $F$, so $J^\top u$ is that loss's gradient with respect to $x$. It is computed in one pass through the function with $u$ as the seed.`,
          String.raw`With $10^6$ inputs and 2 outputs, $J$ has $2\times10^6$ entries, which is small here, but for $10^6$ inputs and $10^6$ outputs it would have $10^{12}$ entries. The VJP costs about as much as one evaluation of $F$ regardless, which is why frameworks expose VJPs rather than Jacobians.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Getting a Jacobian-vector product from two VJPs (the double-backward trick)",
        question: String.raw`Let $F(x)=(x_1x_2,\ x_1^2)$ at $x=(2,3)$. Compute $J$, then $J^\top u$ as a function of $u=(u_1,u_2)$. Differentiate $v^\top J^\top u$ with respect to $u$ for $v=(1,1)$ to get $Jv$, and verify it. Why is this useful when only reverse mode is available?`,
        hint: String.raw`The expression $v^\top(J^\top u)=u^\top(Jv)$ is linear in $u$, so its gradient with respect to $u$ is $Jv$.`,
        answer: [
          String.raw`$J=\begin{pmatrix}x_2&x_1\\2x_1&0\end{pmatrix}=\begin{pmatrix}3&2\\4&0\end{pmatrix}$ at $(2,3)$.`,
          String.raw`$J^\top u=(3u_1+4u_2,\ 2u_1)$. Contract with $v=(1,1)$: $v^\top J^\top u=3u_1+4u_2+2u_1=5u_1+4u_2$.`,
          String.raw`The gradient with respect to $u$ is $(5,4)$. Directly, $Jv=(3+2,\ 4+0)=(5,4)$. They agree.`,
          String.raw`So a forward-mode product can be built from two reverse passes: one to form $J^\top u$ as a function of $u$ (kept differentiable), one to differentiate its contraction with $v$. This is how forward-mode quantities such as Jacobian-vector products and tangent propagation are obtained in frameworks that only implement reverse mode, at about twice the cost.`
        ]
      },
      {
        tag: "Real world · optimization diagnostics",
        title: "Hessian-vector product as the gradient of a directional derivative",
        question: String.raw`For $f(x_1,x_2)=x_1^2x_2+x_2^3$ at $(1,2)$ compute the gradient and the Hessian. Then compute $Hv$ for $v=(1,-1)$ as the gradient of $g(x)^\top v$ with $v$ held constant, without forming $H$. Why do second-order tools use this form?`,
        hint: String.raw`Define $h(x)=\nabla f(x)\cdot v$ and take its gradient with $v$ constant.`,
        answer: [
          String.raw`$\nabla f=(2x_1x_2,\ x_1^2+3x_2^2)=(4,13)$ at $(1,2)$. The Hessian is $H=\begin{pmatrix}2x_2&2x_1\\2x_1&6x_2\end{pmatrix}=\begin{pmatrix}4&2\\2&12\end{pmatrix}$.`,
          String.raw`Direct product: $Hv=(4-2,\ 2-12)=(2,\ -10)$.`,
          String.raw`Via the trick: $h(x)=\nabla f\cdot v=2x_1x_2-x_1^2-3x_2^2$. Then $\nabla h=(2x_2-2x_1,\ 2x_1-6x_2)=(2,\ -10)$ at $(1,2)$, the same vector.`,
          "The cost is a gradient of a gradient, roughly two to three times one gradient evaluation, with memory proportional to the number of parameters instead of its square. This is how methods such as conjugate-gradient Newton, Lanczos spectrum estimation, and curvature-aware optimizers work with models whose Hessian could never be stored."
        ]
      }
    ]
  },
  "c:autograd-in-pytorch": {
    intro: "PyTorch records operations on tensors that require gradients. A scalar tensor's backward method sends a sensitivity of one through that graph and adds the resulting derivatives into the gradient buffers of leaf tensors, such as model parameters.",
    formula: String.raw`L(w)=(wx-y)^2\qquad\Longrightarrow\qquad \frac{dL}{dw}=2(wx-y)x.`,
    visual: {kind:"flow",steps:["Track leaf tensors","Compute a scalar loss","Call backward","Read leaf gradients","Clear gradients before the next independent step"],caption:"Backward fills leaf gradient buffers; it does not update parameters by itself."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Predict what PyTorch gives for detach, a second backward, and retain_graph",
        problem: String.raw`With $w=3$ as a leaf tensor that requires gradients, you compute $a=w\cdot w$ and $b=a\cdot w$, then call backward on $b$. Predict the gradient, what changes if you use a detached copy of $a$, what happens on a second backward call, and what happens when the first call keeps the graph. These are standard autograd probes.`,
        steps: [
          String.raw`Autograd records operations as they run. Here $b=w^3$, so $\partial b/\partial w=3w^2=27$. Internally it adds two paths: $a\cdot1$ through the direct factor $w$ (value 9) and $w\cdot\partial a/\partial w=3\cdot6=18$ through $a$, total 27.`,
          String.raw`If $a$ is replaced by its detached copy, the graph no longer connects $a$ to $w$, so $b=\bar a\,w$ with constant $\bar a=9$. Only the direct path remains and the gradient is $9$. Detach is a deliberate cut of the chain rule, as in target networks and stop-gradient.`,
          "A second call to backward on the same graph raises a RuntimeError (\"Trying to backward through the graph a second time\"), because the first call freed the saved intermediate tensors to save memory.",
          "With retain_graph set to true in the first call the buffers survive, so a second call works, but the gradients accumulate into the same field: $27+27=54$. Gradients are added, not overwritten, which is why training loops zero them every step.",
          "Verify by finite differences or a manual derivative: $d(w^3)/dw=27$ and the detached variant $d(9w)/dw=9$. Good interview habits are to say the answers and also explain why: graph recording, freed buffers, and accumulation semantics."
        ],
        result: "The gradient is 27 normally and 9 with the detached $a$; a second backward fails unless the graph is retained, in which case the leaf's gradient accumulates to 54. Autograd builds a dynamic graph during the forward pass, frees it after backward by default, and sums gradients into the leaf's stored field, so knowing these three rules explains most surprising behavior."
      },
      {
        tag: "Real world · LLM fine-tuning",
        title: "Gradient accumulation and clipping with correct scaling",
        problem: String.raw`Fine-tuning needs an effective batch of three micro-batches because memory allows only one at a time. For a toy parameter, the three micro-batch gradients are $0.9,\ 1.1,\ 1.0$. Show what the stored gradient is after three backward calls with and without scaling the loss by $1/3$, and what clip-by-norm does to a gradient of $(3,4)$ with threshold 1.`,
        steps: [
          "Each backward call adds into the parameter's gradient field. After three calls without scaling the stored gradient is $0.9+1.1+1.0=3.0$, the sum of the micro-batch gradients.",
          "The full-batch gradient is the mean, $1.0$, so the unscaled result is three times too large. That inflates the effective learning rate threefold, which can cause divergence that looks unrelated to the accumulation code.",
          "Scaling each micro-batch loss by $1/3$ before backward gives $0.3+0.3667+0.3333=1.0$, exactly the mean. With unequal token counts per micro-batch the weights should be token fractions, as in the loss-gradient lesson, not $1/3$.",
          String.raw`Clipping acts on the total norm, after all accumulation and after any loss-scale unscaling. For a gradient $(3,4)$ the norm is 5, so with threshold 1 every entry is multiplied by $1/5$, giving $(0.6,\ 0.8)$, which keeps the direction and bounds the step size. The function returns the pre-clip norm (5), which is the number to log.`,
          "The optimizer step then happens once per accumulated group and the gradients are zeroed. A typical order is: accumulate with scaled losses, unscale if using loss scaling, clip, step, zero gradients. Mistakes in this ordering produce silent training differences rather than errors."
        ],
        result: "Without scaling the accumulated gradient is $3.0$; with $1/3$ scaling it is $1.0$, the correct mean. Clipping $(3,4)$ to norm 1 gives $(0.6,0.8)$ and reports the original norm 5. Because autograd accumulates by addition, scaling and ordering are the engineer's responsibility, and getting them right keeps small-memory training equivalent to a large batch."
      }
    ],
    takeaway: "Gradients accumulate across backward calls. Clear them before an independent update, and recompute the forward graph for a new call unless the previous graph was intentionally retained.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "Backward on a non-scalar output: what the gradient argument means",
        question: "For $x=(1,2,3)$ with gradients enabled and $y=x^2$ (elementwise), calling backward on $y$ with no argument raises an error. Explain why, and compute the gradients obtained by calling backward with the vector $v=(1,0.5,0)$ and by calling backward on the sum of $y$.",
        hint: String.raw`Backward on a non-scalar needs a vector $v$ and computes $J^\top v$, a vector-Jacobian product. For elementwise squaring, $J=\operatorname{diag}(2x)$.`,
        answer: [
          "The error (\"grad can be implicitly created only for scalar outputs\") appears because the gradient of a vector with respect to a vector is a Jacobian, which is a matrix, not a unique vector. Autograd only seeds a scalar with the implicit value 1.",
          String.raw`Passing $v$ asks for the VJP $J^\top v$. With $J=\operatorname{diag}(2,4,6)$ the result is $(2\cdot1,\ 4\cdot0.5,\ 6\cdot0)=(2,\ 2,\ 0)$.`,
          "The call on the sum uses the seed $v=(1,1,1)$ internally, giving $2x=(2,4,6)$. Summing is therefore the same as choosing the all-ones vector.",
          String.raw`The lesson is that every backward call computes one VJP, and the seed defines which scalar objective you are differentiating: $v^\top y$. To get the whole Jacobian of a 3-vector function you need three backward calls with the basis vectors (or a vectorized Jacobian utility).`
        ]
      },
      {
        tag: "Real world · numerical stability",
        title: "NaN gradients from a masked square root and the double-where fix",
        question: String.raw`A model computes $y=\sqrt x$ where $x>0$ and $0$ elsewhere, written as a conditional select between $\sqrt x$ and a zero tensor. The forward value is correct for $x=0$ and $x=-1$, yet the gradient is NaN there. Explain why, give the fix, and report the gradients at $x=-1,0,4$ after the fix.`,
        hint: String.raw`Autograd differentiates both branches and multiplies the unused branch's derivative by zero, but $0\cdot\infty$ and $0\cdot\text{NaN}$ are NaN.`,
        answer: [
          String.raw`The derivative of $\sqrt x$ is $1/(2\sqrt x)$. At $x=0$ it is infinite and at $x=-1$ the square root itself is NaN. The select node sends a zero gradient to the unselected branch, but the chain rule then multiplies $0$ by $\infty$ (or NaN), which gives NaN.`,
          String.raw`Fix: sanitize the input before the unsafe function with a second select, $x_{\text{safe}}=\operatorname{where}(x>0,\ x,\ 1)$, compute $\sqrt{x_{\text{safe}}}$, then do the outer select with the original mask. Now the unselected branch is evaluated at 1, where the derivative is finite ($0.5$), and $0\times0.5=0$.`,
          String.raw`Results: gradient 0 at $x=-1$ and $x=0$, and $1/(2\cdot2)=0.25$ at $x=4$. Forward values are unchanged.`,
          String.raw`The same pattern appears with $\log$ of masked probabilities, division by a possibly zero norm, and $\operatorname{arccos}$ near the endpoints. Always keep the unused branch's inputs inside the function's safe domain, and test gradients (not just values) at boundary points, for example with an anomaly-detection mode.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Using gradcheck to catch a wrong hand-written backward",
        question: String.raw`A custom function computes $f(x)=x^2$ in forward but its hand-written backward returns $g\cdot x$ instead of $2g\,x$. At $x=3$ in double precision, what analytic and numerical gradients does a gradient check compare, what does it report, and why is double precision used?`,
        hint: "The numerical Jacobian comes from central differences, $(f(x+h)-f(x-h))/(2h)$, with $h$ around $10^{-6}$.",
        answer: [
          String.raw`The analytic gradient from the custom backward with upstream gradient 1 is $1\cdot x=3$. The numerical gradient is $(f(3+h)-f(3-h))/(2h)=6$.`,
          "The check reports a Jacobian mismatch for output 0 with respect to input 0, with numerical $6.0$ and analytical $3.0$. A missing factor of 2 is the classic error when differentiating a square by hand.",
          String.raw`Double precision is required because finite differences with $h\sim10^{-6}$ subtract nearly equal numbers. Float32 has about 7 digits, so the roundoff error would be around $10^{-7}/10^{-6}=0.1$, large enough to hide or mimic bugs.`,
          "Good practice is to run the check on small random inputs for every new custom operation, including edge cases (zeros, negative values, broadcasting shapes), and to check second derivatives if the function must support higher-order gradients. It costs a handful of forward passes and catches most backward bugs before training."
        ]
      }
    ]
  },
  "c:gradient-descent-and-the-learning-rate": {
    intro: "Gradient descent repeatedly moves against the gradient to reduce a differentiable loss. The learning rate is the multiplier controlling step size. Small steps can make slow progress; large ones can cross the minimum and even increase the loss.",
    formula: String.raw`x_{k+1}=x_k-\eta\nabla f(x_k),\qquad f(x)=\tfrac12 a x^2\ \Longrightarrow\ x_{k+1}=(1-\eta a)x_k.`,
    visual: {kind:"plot",x:"x coordinate",y:"y coordinate",series:[{label:"Rate 0.1",points:[[1,1],[0.8,0.6],[0.64,0.36],[0.512,0.216]]},{label:"Rate 0.2",points:[[1,1],[0.6,0.2],[0.36,0.04],[0.216,0.008]]},{label:"Rate 0.6",points:[[1,1],[-0.2,-1.4],[0.04,1.96],[-0.008,-2.744]]}],caption:"Parameter paths from the same point for the example loss. The largest rate crosses the valley with growing vertical error."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Find the stable and the optimal learning rate on a two-curvature quadratic",
        problem: String.raw`Minimize $f(x,y)=\tfrac12(x^2+10y^2)$ with gradient descent from $(1,1)$. For which step sizes $\eta$ does the iteration converge, which $\eta$ is fastest, and roughly how many steps does $\eta=0.1$ need compared with the best choice to push every coordinate below $10^{-3}$?`,
        steps: [
          String.raw`The gradient is $(x,\,10y)$, so one step is $x\leftarrow(1-\eta)x$ and $y\leftarrow(1-10\eta)y$. The two coordinates decouple, and each is multiplied by a fixed factor per step. The curvatures are $1$ and $10$.`,
          String.raw`Convergence needs both factors to have magnitude below one: $|1-\eta|<1$ gives $0<\eta<2$ and $|1-10\eta|<1$ gives $0<\eta<0.2$. The stiffest direction sets the limit, so $\eta<2/L=0.2$ with $L=10$.`,
          String.raw`The slowest coordinate decides the speed, so minimize $\max(|1-\eta|,|1-10\eta|)$. The best point is where the two factors have equal magnitude and opposite sign: $1-\eta=-(1-10\eta)$ gives $\eta=2/11\approx0.1818$, and both multipliers are $\pm9/11\approx\pm0.818$.`,
          String.raw`At $\eta=0.1$ the multipliers are $0.9$ and $0$. The $y$ coordinate dies in one step, but $x$ shrinks by only $0.9$ per step, so $0.9^k<10^{-3}$ needs $k\ge66$. At $\eta=2/11$ the rate is $0.818$ and $k=35$ steps suffice, since $0.818^{35}=8.6\times10^{-4}$. A simulation confirms 66 and 35 steps.`,
          String.raw`Just over the edge is catastrophic. At $\eta=0.21$ the $y$ multiplier is $-1.1$, so $|y|$ grows by 10% per step with alternating sign, and after 200 steps the iterate has norm about $1.9\times10^{8}$. At exactly $\eta=0.2$ the $y$ multiplier is $-1$ and the iterate oscillates forever.`
        ],
        result: String.raw`Gradient descent converges for $\eta<2/L=0.2$ and is fastest at $\eta=2/(\mu+L)=2/11$, with rate $(L-\mu)/(L+\mu)=9/11$. The default-looking choice $\eta=0.1$ already costs 66 steps instead of 35, and nudging $\eta$ to 0.21 turns convergence into divergence. The fast direction pays for the slow one because there is only one learning rate.`
      },
      {
        tag: "Real world · logistic regression feature scaling",
        title: "Why an unscaled age column forces a tiny learning rate",
        problem: String.raw`A credit model is logistic regression on a bias column and a raw age feature with mean 40 and standard deviation 12. For the logistic loss the Hessian is bounded by $\tfrac14\,X^\top X/n$. Estimate the largest safe learning rate with the raw age, then with a standardized age, and compare the number of iterations that gradient descent needs on a simulated dataset.`,
        steps: [
          String.raw`The sigmoid derivative is at most $1/4$, so the Hessian satisfies $H\preceq\tfrac14\,X^\top X/n$, and the smoothness constant is $L\le\tfrac14\lambda_{\max}(X^\top X/n)$. Gradient descent with $\eta\le1/L$ is then guaranteed to decrease the loss.`,
          String.raw`The second-moment matrix of $(1,\text{age})$ is $\begin{pmatrix}1&40\\40&40^2+12^2\end{pmatrix}=\begin{pmatrix}1&40\\40&1744\end{pmatrix}$. Its eigenvalues are about $0.083$ and $1744.9$, so $L\le1744.9/4\approx436$ and the safe step is $\eta\le1/L\approx0.0023$. The condition number of this matrix is about $21{,}000$.`,
          String.raw`After standardizing, the age column has mean 0 and variance 1, so the second-moment matrix is the identity. Then $L\le\tfrac14$, the safe step is $\eta\le4$, and the matrix has condition number 1, which is the best case.`,
          String.raw`Run both on 3,000 synthetic customers with $\eta=1/L$ computed from the data and stop when the gradient norm is below $10^{-3}$. The raw version needed about 121,000 iterations and the standardized version needed 5. The ratio of roughly 24,000 matches the condition number of 21,000, which is not an accident: the number of iterations scales like $\kappa$.`,
          String.raw`The raw model has a second problem. The intercept and the age coefficient are tightly coupled, because $b+w\cdot\text{age}$ with age near 40 means the direction that changes the intercept also changes the prediction at typical ages. Centering removes that coupling.`
        ],
        result: String.raw`Raw age forces $\eta\lesssim0.0023$ and takes about 121,000 iterations, whereas standardized features allow $\eta$ up to 4 and converge in 5. The cost of a badly scaled feature is paid in learning rate and in iteration count at once. In practice always center and scale inputs, or use a method that adapts per coordinate.`
      }
    ],
    takeaway: "A negative multiplier flips the error's sign but can still converge. On a quadratic axis it is the multiplier's absolute value that must be less than one.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "Recover the curvature from three gradient descent iterates",
        question: String.raw`You minimize a one-dimensional quadratic $f(x)=\tfrac{a}{2}x^2$ with gradient descent and a fixed step $\eta=0.25$, and you observe the iterates $8,\,-4,\,2$. Find the curvature $a$, write $f$, say what the next two iterates are, and decide which step sizes would converge.`,
        hint: String.raw`One step is $x_{k+1}=(1-\eta a)\,x_k$, so the ratio of consecutive iterates is the multiplier.`,
        answer: [
          String.raw`The ratio is $-4/8=-0.5$ and $2/(-4)=-0.5$, so the multiplier is $1-\eta a=-0.5$. With $\eta=0.25$ this gives $\eta a=1.5$ and $a=6$, so $f(x)=3x^2$.`,
          String.raw`The next iterates are $2\times(-0.5)=-1$ and then $0.5$. The function values are $f=192,\,48,\,12,\,3$ for the iterates $8,-4,2,-1$, a factor of $0.25$ per step because the loss is the square of the multiplier.`,
          String.raw`The multiplier is negative, so the iterate overshoots the minimum each step and flips sign, but it still converges because $|1-\eta a|=0.5<1$. Convergence for this $a$ needs $0<\eta<2/a=1/3$.`,
          String.raw`The fastest step is $\eta=1/a=1/6$, which lands on the minimum in one step. Sign flipping in the iterates is a sign that the step is above $1/a$ but below $2/a$, which is a useful diagnostic in a real run.`
        ]
      },
      {
        tag: "Real world · mixed-precision training",
        title: "How long until a too-large learning rate overflows fp16 loss?",
        question: String.raw`In a half-precision run the largest finite value is $65504$. A mode of the loss has curvature $a=400$ and you use $\eta=0.01$. The loss in that mode starts at $1.0$. Find the multiplier, the growth of the loss per step, and the step at which the loss exceeds $65504$.`,
        hint: String.raw`Check $|1-\eta a|$ against one. The loss is proportional to the square of the error.`,
        answer: [
          String.raw`The multiplier is $1-\eta a=1-0.01\times400=-3$. Its magnitude is above one, so this mode diverges, and the stability limit for this curvature is $\eta<2/a=0.005$. The learning rate is twice the stability limit.`,
          String.raw`The error is multiplied by $-3$ each step, so the loss, which is quadratic in the error, is multiplied by $9$. The loss after $k$ steps is $9^k$: $9,\,81,\,729,\,6561,\,59049,\,531441$.`,
          "Since $9^5=59{,}049<65{,}504<9^6=531{,}441$, the loss overflows to infinity at step 6. A run would show a loss that grows by roughly a decade per step and then becomes NaN within a handful of steps.",
          String.raw`The same arithmetic explains why a warm-up is used: early in training the curvature is at its largest and the safe step is smallest, so starting at a lower $\eta$ avoids this blow-up. Loss scaling in fp16 is a separate issue, which addresses underflow of small gradients and does not cure divergence.`
        ]
      },
      {
        tag: "Interview · optimization theory",
        title: "A quartic has no global smoothness constant, so no fixed safe step",
        question: String.raw`Run gradient descent on $f(x)=x^4$, so $x\leftarrow x-4\eta x^3$. Show that the iteration diverges when $\eta x_0^2>1/2$, describe what happens for $x_0=1$ at $\eta=0.5$ and $\eta=0.6$, and estimate $x_{100}$ for $\eta=0.1$.`,
        hint: String.raw`Write the update as $x\leftarrow x(1-4\eta x^2)$ and ask when the factor has magnitude above one. For the slow case, treat the update as a differential equation.`,
        answer: [
          String.raw`The factor is $1-4\eta x^2$. Its magnitude exceeds one when $4\eta x^2>2$, that is $\eta x^2>1/2$. The curvature is $12x^2$, which grows without bound as $|x|$ grows, so no single $\eta$ is safe for all starting points. This is why a global $L$-smoothness assumption fails for polynomials of degree above two.`,
          String.raw`For $x_0=1$ and $\eta=0.5$ the factor is $1-2=-1$ exactly, so the iterates are $1,-1,1,-1,\dots$ forever, a two-cycle. For $\eta=0.6$ the factor is $-1.4$, and the iterates are $1,\,-1.4,\,5.19,\,-329.5,\,8.6\times10^{7}$, which diverges extremely fast because the growth compounds with the cube.`,
          String.raw`For $\eta=0.1$ the iterates are $1,\,0.6,\,0.514,\,0.459$. Near zero the update is $x\leftarrow x-0.4x^3$, which in continuous time reads $\dot x=-0.4x^3$ and gives $x^{-2}=x_0^{-2}+0.8k$. So $x_{100}\approx(1+80)^{-1/2}=0.111$ and a simulation gives $0.109$.`,
          String.raw`The convergence is sublinear, about $1/\sqrt{k}$, because the curvature vanishes at the minimum, which makes the gradient tiny near the optimum. Quadratics converge geometrically; flat minima converge only polynomially, so fast loss decay in a tail phase should not be expected.`
        ]
      }
    ]
  },
  "c:convergence-and-the-condition-number": {
    intro: "For a positive-definite quadratic, every principal direction has positive curvature. The condition number is the largest curvature divided by the smallest. When it is large, the steep direction limits the learning rate while the shallow direction still needs many steps.",
    formula: String.raw`\kappa=\lambda_{\max}/\lambda_{\min},\qquad e_{k+1,i}=(1-\eta\lambda_i)e_{k,i},\qquad 0<\eta<2/\lambda_{\max}\ \text{contracts every axis}.`,
    visual: {kind:"plot",x:"shallow coordinate",y:"steep coordinate",series:[{label:"Iterates at rate 0.06",points:[[1,1],[0.94,-0.5],[0.8836,0.25],[0.830584,-0.125],[0.780749,0.0625],[0.733904,-0.03125]]}],caption:"Updates zig-zag across the steep direction while progressing slowly along the shallow direction."},
    examples: [
      {
        tag: "Interview · optimization theory",
        title: "What a condition number of 100 costs, and what momentum and CG buy back",
        problem: String.raw`A quadratic has Hessian eigenvalues between $\mu=1$ and $L=100$, so $\kappa=100$. Compute how many iterations gradient descent with the best constant step needs to reduce the error by $10^{-6}$, compare with heavy ball momentum, and say how many steps conjugate gradient needs if the Hessian has only two distinct eigenvalues.`,
        steps: [
          String.raw`Gradient descent with $\eta=2/(\mu+L)=2/101$ contracts the error by $\rho=(\kappa-1)/(\kappa+1)=99/101\approx0.980$ per step. To reduce by $10^{-6}$ we need $k=\ln(10^{-6})/\ln(99/101)\approx690.8$, so about 691 steps. A simulation on $\operatorname{diag}(1,100)$ from $(1,1)$ stops at exactly 691.`,
          String.raw`Heavy ball with $\eta=4/(\sqrt L+\sqrt\mu)^2=4/121$ and $\beta=\big((\sqrt\kappa-1)/(\sqrt\kappa+1)\big)^2=(9/11)^2=0.669$ has a per-step rate of $\sqrt\beta=9/11\approx0.818$ in every mode. The naive count is $\ln(10^{-6})/\ln(0.818)\approx69$ steps.`,
          String.raw`The simulation takes 93 steps, not 69, because the characteristic roots are repeated: both modes have a double root at $\pm0.818$, which adds a factor linear in $k$ in front of $0.818^k$, like $k\,0.818^k$. The asymptotic rate is exact and the constant in front is not.`,
          String.raw`So momentum replaces $\kappa$ by $\sqrt\kappa$ in the iteration count: the rate is $1-2/\sqrt\kappa$ instead of $1-2/\kappa$, and $\sqrt{100}=10$ explains the speedup of $691/93\approx7.4$ more or less.`,
          String.raw`Conjugate gradient on a quadratic builds the best polynomial of the Hessian over the Krylov space and terminates in as many steps as there are distinct eigenvalues. With two distinct eigenvalues, it is exact after 2 steps, independent of $\kappa$. In general its error rate is $(\sqrt\kappa-1)/(\sqrt\kappa+1)$ per step, the same as heavy ball without needing the constants.`
        ],
        result: String.raw`Plain gradient descent needs about 691 steps, heavy ball about 93, and conjugate gradient 2 for a two-eigenvalue Hessian. The iteration count scales as $\kappa$ for gradient descent and $\sqrt\kappa$ for accelerated methods, so each reduction of the condition number or the use of momentum is worth far more than tuning the learning rate.`
      },
      {
        tag: "Real world · regression with correlated features",
        title: "Squaring of the condition number in normal equations on house-price features",
        problem: String.raw`A house-price model uses a bias, square footage with mean 2000 and standard deviation 500, and a bedroom count correlated with square footage. On a synthetic dataset of 500 houses compute the condition number of the design matrix $X$ and of $X^\top X$, before and after standardizing, and explain what that does to gradient descent and to a normal-equations solve.`,
        steps: [
          String.raw`The condition number of $X^\top X$ equals $\kappa(X)^2$, because its eigenvalues are the squared singular values of $X$. This is why solving the normal equations loses twice as many digits as a QR or SVD solve.`,
          String.raw`With raw features the design matrix has $\kappa(X)\approx11{,}214$, and $\kappa(X^\top X)\approx1.26\times10^{8}$, which equals $11{,}214^2$ to the printed precision. The huge ratio arises because the square footage column has size about 2000 while the bias column has size 1.`,
          String.raw`In double precision, $\log_{10}\kappa(X^\top X)\approx8.1$ means about 8 of the 16 digits are gone in a normal-equations solve, versus about 4 digits lost with $\kappa(X)$. That is tolerable in float64 and fatal in float32, which has only about 7 digits.`,
          String.raw`After centering and scaling each column, $\kappa(X)\approx1.62$ and $\kappa(X^\top X)\approx2.63$. The remaining condition number reflects only the correlation between square footage and bedrooms, which is about $0.45$.`,
          String.raw`Gradient descent on least squares needs a number of iterations proportional to $\kappa(X^\top X)$, so standardizing changes the count from about $10^{8}\ln(1/\epsilon)$ to about $2.6\ln(1/\epsilon)$. The same effect hits polynomial features: a degree-7 Vandermonde matrix on 50 points has $\kappa(X)\approx1.1\times10^{5}$ and $\kappa(X^\top X)\approx1.2\times10^{10}$.`
        ],
        result: String.raw`Standardizing drops $\kappa(X^\top X)$ from about $1.3\times10^{8}$ to about 2.6 on this dataset, which is the difference between gradient descent that never finishes and one that converges in a few dozen steps. It also removes about 8 digits of numerical error from a normal-equations solve. Feature scaling is a conditioning fix first and a convenience second.`
      }
    ],
    takeaway: "A well-chosen change of coordinates can reduce the curvature ratio. It is not enough to rescale the whole loss uniformly, since that leaves the ratio unchanged.",
    practice: [
      {
        tag: "Interview · optimization theory",
        title: "Optimal step for eigenvalues 2 and 50, and the step that never converges",
        question: String.raw`A quadratic has Hessian eigenvalues 2 and 50. Find the optimal constant step size and the resulting rate, estimate the error reduction after 100 steps, and show what happens at $\eta=0.04$.`,
        hint: String.raw`The multipliers are $1-2\eta$ and $1-50\eta$. Equalize their magnitudes with opposite signs.`,
        answer: [
          String.raw`The optimum solves $1-2\eta=-(1-50\eta)$, giving $\eta=2/52=1/26\approx0.0385$. The multipliers are $1-2/26=24/26$ and $1-50/26=-24/26$, so the rate is $24/26\approx0.923=(\kappa-1)/(\kappa+1)$ with $\kappa=25$.`,
          String.raw`After 100 steps the error is multiplied by $0.923^{100}\approx3.3\times10^{-4}$. About 29 steps give a factor of ten, since $\ln10/\ln(26/24)\approx29$.`,
          String.raw`At $\eta=0.04$ the multipliers are $1-0.08=0.92$ and $1-2.0=-1$. The second multiplier has magnitude exactly one, so the stiff mode never shrinks: it flips sign each step with constant amplitude, and the error does not go to zero if that mode is excited.`,
          String.raw`The stability boundary is $\eta=2/L=0.04$, which is slightly above the optimum $1/26=0.0385$. The optimum sits just 4% under the edge of divergence, which is why safe settings pick a step below it in practice.`
        ]
      },
      {
        tag: "Real world · preconditioning",
        title: "A Jacobi preconditioner on a badly scaled 2 by 2 Hessian",
        question: String.raw`The Hessian of a model is $H=\begin{pmatrix}100&9\\9&1\end{pmatrix}$. Compute its condition number, apply the diagonal (Jacobi) scaling $D^{-1/2}HD^{-1/2}$ with $D=\operatorname{diag}(H)$, compute the new condition number, and say how the gradient descent iteration count changes.`,
        hint: String.raw`Divide entry $(i,j)$ by $\sqrt{H_{ii}H_{jj}}$ to get a unit diagonal matrix with correlations off the diagonal.`,
        answer: [
          String.raw`The eigenvalues of $H$ are $50.5\pm\sqrt{49.5^2+81}\approx0.188$ and $100.81$, so $\kappa(H)\approx534.9$. The coordinates differ in scale by a factor of 100, and that mismatch is what drives the condition number.`,
          String.raw`The scaled matrix has entries $100/100=1$, $1/1=1$ and $9/\sqrt{100\cdot1}=0.9$, so it is $\begin{pmatrix}1&0.9\\0.9&1\end{pmatrix}$ with eigenvalues $1\pm0.9$, that is $0.1$ and $1.9$.`,
          String.raw`The new condition number is $1.9/0.1=19$, a reduction by a factor of $534.9/19\approx28.2$. Gradient descent iterations scale like $\kappa$, so the step count falls by about 28 times.`,
          String.raw`Jacobi scaling can only fix scale mismatch, not correlation. The remaining 19 comes entirely from the $0.9$ correlation: $\kappa=(1+r)/(1-r)$ for correlation $r$. This is what Adam's per-coordinate normalization approximates, which is why it helps on badly scaled problems and less on correlated ones.`
        ]
      },
      {
        tag: "Interview · optimization theory",
        title: "The zigzag of exact line search steepest descent",
        question: String.raw`Run steepest descent with exact line search on $f=\tfrac12(x^2+\kappa y^2)$ with $\kappa=10$ from $(\kappa,1)=(10,1)$. Compute the first steps, find the closed form of the iterates, the step length, and the per-step decrease in $f$.`,
        hint: String.raw`At $(\kappa,1)$ the gradient is $(\kappa,\kappa)$. Use $\eta=g^\top g/g^\top Hg$ and look for a pattern in the iterates.`,
        answer: [
          String.raw`At $(10,1)$ the gradient is $g=(10,10)$, and $g^\top g=200$, $g^\top Hg=10^2+10\cdot10^2=1100$, so $\eta=200/1100=2/11=2/(1+\kappa)$. The next point is $(10,1)-\tfrac{2}{11}(10,10)=(8.18,-0.818)$.`,
          String.raw`Repeating gives $(6.694,\,0.669)$, $(5.477,\,-0.548)$, $(4.481,\,0.448)$. The simulation confirms that the exact step is $2/11=0.1818$ at every iteration, not just the first one.`,
          String.raw`The closed form is $x_k=\kappa\rho^k$ and $y_k=(-\rho)^k$ with $\rho=(\kappa-1)/(\kappa+1)=9/11$. The $y$ coordinate alternates sign every step, which is the zigzag, and the $x$ coordinate decays monotonically.`,
          String.raw`The function value falls by $\rho^2=0.669$ per step: $55,\ 36.82,\ 24.65,\ 16.50,\ 11.04$. For large $\kappa$ the factor $\rho^2\approx1-4/\kappa$ is close to one, so the zigzag crawls across the narrow valley. Conjugate directions are built to remove exactly this behavior.`
        ]
      }
    ]
  },
  "c:stochastic-and-minibatch-gradient-descent": {
    intro: "The full training gradient averages all examples' gradients. Stochastic gradient descent, or SGD, instead uses a randomly selected example or a small group called a minibatch. This makes each step cheaper at the cost of sampling noise.",
    formula: String.raw`g_B=\frac1{|B|}\sum_{i\in B}\nabla\ell_i(w),\qquad w^+=w-\eta g_B,\qquad \mathbb E[g_B]=\nabla L(w)\ \text{for uniform sampling}.`,
    examples: [
      {
        tag: "Interview · machine learning",
        title: "Variance of a minibatch gradient, with and without replacement",
        problem: String.raw`Per-example gradients (one coordinate) have mean $g$ and variance $\sigma^2=4$ across a dataset of $N=1000$ examples. Compute the standard deviation of the minibatch average for $B=32$ when sampling with replacement, then without replacement, and then for $B=128$. By how much does quadrupling the batch size reduce the noise?`,
        steps: [
          String.raw`With replacement the batch members are independent, so the variance of their average is $\sigma^2/B=4/32=0.125$, and the standard deviation is $\sqrt{0.125}=0.354$.`,
          String.raw`Without replacement the members are negatively correlated, since taking one example out of a finite pool changes what is left. The variance picks up the finite population correction $(N-B)/(N-1)$. Here that is $968/999=0.969$, so the variance is $0.125\times0.969=0.1211$ and the standard deviation is $0.348$.`,
          "A simulation of 20,000 batches from a fixed population of 1,000 values with variance 4 gave variances of $0.1221$ without replacement and $0.1253$ with replacement, matching $0.1211$ and $0.125$ up to Monte Carlo error. For small $B/N$ the correction is negligible, which is why deep learning ignores it. The correction matters when $B$ is a large fraction of $N$: with $N=10$ and $B=5$ it is $5/9$.",
          "For $B=128$ the variance is $4/128=0.03125$ and the standard deviation is $0.177$. Quadrupling $B$ divides the variance by 4, and the standard deviation by only 2.",
          String.raw`The noise falls like $1/\sqrt B$ while the compute grows like $B$, so each doubling of the batch size buys only a 29% drop in standard deviation ($1-1/\sqrt2$) at twice the cost. Large batches give diminishing returns in gradient quality, unless the noise is already smaller than the signal.`
        ],
        result: String.raw`The minibatch gradient has standard deviation $0.354$ at $B=32$ and $0.177$ at $B=128$ (about $0.348$ without replacement at $B=32$). Gradient noise falls as $1/\sqrt B$, so four times the compute buys only half the noise, which is the root of the trade-off between batch size and step count.`
      },
      {
        tag: "Real world · LLM pretraining",
        title: "Pick a batch size from the gradient noise scale",
        problem: String.raw`An empirical model of large-batch training says the steps needed to reach a target loss are $S=S_{\min}(1+B_{\text{noise}}/B)$, and the examples consumed are $E=E_{\min}(1+B/B_{\text{noise}})$. Suppose $S_{\min}=1000$, $B_{\text{noise}}=2000$ sequences and $E_{\min}=2$ million. Compute steps and total samples for $B=500$, $2000$ and $8000$, and recommend a batch size.`,
        steps: [
          String.raw`The model captures the two regimes. When $B\ll B_{\text{noise}}$, gradient noise dominates, so doubling $B$ halves the steps and the cost in samples stays flat. When $B\gg B_{\text{noise}}$ the gradient is already accurate and extra samples are wasted, so steps stop falling and samples grow linearly.`,
          String.raw`At $B=500$: $S=1000(1+2000/500)=5000$ steps and $E=2\text{M}\times(1+500/2000)=2.5$ million samples (also $500\times5000$).`,
          String.raw`At $B=2000=B_{\text{noise}}$: $S=2000$ steps and $E=4$ million samples. The batch is exactly twice the minimum number of steps and twice the minimum number of samples, the standard compromise point.`,
          String.raw`At $B=8000$: $S=1000(1+0.25)=1250$ steps and $E=2\text{M}\times5=10$ million samples. Going from 2000 to 8000 saves only 750 steps (a 37.5% reduction in wall-clock if there are enough accelerators) and costs 2.5 times as many samples.`,
          String.raw`The decision depends on the bottleneck. If hardware is the limit and samples are cheap, a batch near $B_{\text{noise}}$ is efficient. If wall-clock matters and hardware scales out, a larger batch is justified up to about $4\,B_{\text{noise}}$. The noise scale itself grows as the loss falls, so late training tolerates much larger batches than early training.`
        ],
        result: "The table is $B=500$: 5,000 steps and 2.5M samples, $B=2000$: 2,000 steps and 4M samples, $B=8000$: 1,250 steps and 10M samples. A batch near the noise scale spends twice the minimum compute for twice the minimum steps. Many large-model runs therefore increase the batch size during training as the noise scale grows."
      }
    ],
    takeaway: "Bigger independent batches reduce gradient variance, but they cost more per step. An unbiased gradient can still point uphill for a particular minibatch.",
    practice: [
      {
        tag: "Real world · LLM pretraining",
        title: "Gradient accumulation with unequal token counts per micro-batch",
        question: "You accumulate two micro-batches into one optimizer step. The first has 100 non-padding tokens with mean loss 2.0, and the second has 300 tokens with mean loss 1.0. Compare the average of the two micro-batch means with the true per-token mean, and compute the weight each token gets in both versions.",
        hint: "The true per-token loss is the total loss divided by the total number of tokens.",
        answer: [
          String.raw`The average of means is $(2.0+1.0)/2=1.5$. The true per-token mean is $(100\times2.0+300\times1.0)/400=500/400=1.25$. The average of means is 20% too high.`,
          String.raw`Each token in the first micro-batch carries weight $1/(2\times100)=0.005$ under the naive average, and each token in the second carries $1/(2\times300)\approx0.00167$. The true per-token weight is $1/400=0.0025$ for every token.`,
          String.raw`So tokens in the short micro-batch are overweighted by a factor $0.005/0.0025=2$ and tokens in the long one are underweighted by $0.00167/0.0025\approx0.67$. Short sequences get three times the gradient influence per token compared with long ones: $0.005/0.00167=3$.`,
          "The fix is to sum token losses in every micro-batch and divide by the total token count of the whole accumulated batch, which is known before the step. This bias is systematic when sequence length correlates with difficulty, so it can shift model behavior toward short examples."
        ]
      },
      {
        tag: "Interview · optimization theory",
        title: "The noise ball of constant-step SGD on a quadratic",
        question: String.raw`SGD on $f(x)=\tfrac a2x^2$ uses gradients $ax+\xi$ with noise variance $s^2$. Derive the stationary variance of the iterate, evaluate it for $a=1$, $s^2=1$ at $\eta=0.1$ and $\eta=0.01$, and compute the excess loss at each.`,
        hint: String.raw`Write $x'=(1-\eta a)x-\eta\xi$ and take the variance of both sides at stationarity.`,
        answer: [
          String.raw`The update is $x'=(1-\eta a)\,x-\eta\xi$. Setting $\operatorname{Var}(x')=\operatorname{Var}(x)=V$ gives $V=(1-\eta a)^2V+\eta^2s^2$, hence $V=\dfrac{\eta s^2}{a(2-\eta a)}$.`,
          String.raw`For $a=s^2=1$: $\eta=0.1$ gives $V=0.1/1.9=0.0526$ and $\eta=0.01$ gives $V=0.01/1.99=0.005025$. A simulation of $4\times10^5$ steps gave $0.0526$ and $0.0050$.`,
          String.raw`The excess loss is $\tfrac a2V=\dfrac{\eta s^2}{2(2-\eta a)}$: $0.0263$ at $\eta=0.1$ and $0.00251$ at $\eta=0.01$. Cutting the step by 10 cuts the floor by about 10.5, because for small $\eta$ the variance is linear in $\eta$.`,
          String.raw`This is why constant-step SGD stalls at a noise ball whose size is proportional to the learning rate, and why decaying the learning rate (or averaging the iterates) is needed to reach the minimum. The price of a lower step is slower progress, at rate $1-\eta a$ per step.`
        ]
      },
      {
        tag: "Interview · deep learning",
        title: "Derive the linear learning-rate scaling rule for large batches",
        question: String.raw`You scale the batch size from $B$ to $kB$ for SGD. Derive why the learning rate should be multiplied by $k$, check it for $B=256$, $\eta=0.1$ and $k=32$ using the per-step update variance $\eta^2\sigma^2/B$, and say what changes for Adam.`,
        hint: "Compare the total noise injected per epoch, not per step. Count steps as well as variance per step.",
        answer: [
          String.raw`Per step, the update noise has variance $\eta^2\sigma^2/B$. Over one epoch there are $N/B$ steps, so the noise injected per epoch is $(N/B)\,\eta^2\sigma^2/B$, which is proportional to $\eta^2/B^2$ for fixed $N$ and $\sigma$.`,
          String.raw`The relevant quantity for the dynamics is the noise per unit of progress, $\eta\sigma^2/B$, since progress per step is proportional to $\eta$. Keeping this fixed when $B\to kB$ means $\eta\to k\eta$, which is the linear scaling rule.`,
          String.raw`Numerically, the baseline per-step update variance is $0.1^2/256=3.9\times10^{-5}\,\sigma^2$. With $\eta=3.2$ and $B=8192$ it is $3.2^2/8192=1.25\times10^{-3}\,\sigma^2$, which is 32 times larger. But there are 32 times fewer steps, so the total variance after one epoch is identical, and the ratio $\eta/B=3.9\times10^{-4}$ is unchanged.`,
          String.raw`The rule breaks when $\eta$ becomes too large for stability, which is why a warm-up is used, and when $B$ passes the noise scale. For Adam the update is normalized by the gradient scale, and the common heuristic is to scale $\eta$ by $\sqrt k$ instead of $k$.`
        ]
      }
    ]
  },
  "c:momentum-and-nesterov-momentum": {
    intro: "Momentum carries part of the previous parameter step into the next update. Steps that agree can build speed, while alternating updates can partly cancel. Nesterov momentum evaluates the gradient at a lookahead point suggested by the carried step.",
    formula: String.raw`v^+=\beta v-\eta \nabla f(q),\qquad x^+=x+v^+,\qquad q=x\ \text{(momentum)},\quad q=x+\beta v\ \text{(Nesterov)}.`,
    examples: [
      {
        tag: "Interview · optimization theory",
        title: "Tune heavy ball momentum for curvature range 1 to 100",
        problem: String.raw`Heavy ball runs $x_{k+1}=x_k-\eta\nabla f(x_k)+\beta(x_k-x_{k-1})$. On a quadratic whose curvatures lie in $[\mu,L]=[1,100]$, choose $\eta$ and $\beta$ to get the best worst-case rate, verify the rate on the two extreme modes, and compare with plain gradient descent.`,
        steps: [
          String.raw`For a mode with curvature $a$ the error obeys $e_{k+1}=(1+\beta-\eta a)\,e_k-\beta\,e_{k-1}$. The characteristic polynomial is $z^2-(1+\beta-\eta a)z+\beta$. If its roots are complex, both have modulus $\sqrt\beta$ regardless of $a$, so the rate is $\sqrt\beta$ for every mode in that regime.`,
          String.raw`Complex roots need the discriminant $(1+\beta-\eta a)^2-4\beta\le0$, i.e. $|1+\beta-\eta a|\le2\sqrt\beta$. We want this to hold for all $a\in[\mu,L]$ with $\beta$ as small as possible, so we place the two ends exactly on the boundary: $1+\beta-\eta\mu=2\sqrt\beta$ and $1+\beta-\eta L=-2\sqrt\beta$.`,
          String.raw`Subtracting gives $\eta(L-\mu)=4\sqrt\beta$, and adding gives $2(1+\beta)=\eta(L+\mu)$. Solving: $\sqrt\beta=\dfrac{\sqrt L-\sqrt\mu}{\sqrt L+\sqrt\mu}=\dfrac{9}{11}$, so $\beta=0.6694$ and $\eta=\dfrac{4}{(\sqrt L+\sqrt\mu)^2}=\dfrac{4}{121}=0.03306$.`,
          String.raw`Check numerically. For $a=1$: $1+\beta-\eta a=1.6694-0.0331=1.6364$, and the discriminant is $1.6364^2-4(0.6694)=2.6777-2.6777\approx0$, a double root at $0.818$. For $a=100$: $1.6694-3.3058=-1.6364$, again a double root, now at $-0.818$. Both extremes sit at rate $0.818=9/11$.`,
          String.raw`Plain gradient descent at its best has rate $(L-\mu)/(L+\mu)=99/101=0.9802$. The ratio of log rates is $\ln(0.9802)/\ln(0.818)\approx0.099$, so heavy ball is about ten times faster in iteration count, which is $\sqrt\kappa=10$. A simulation from $(1,1)$ reaches a $10^{-6}$ reduction in 93 steps against 691 for GD.`
        ],
        result: String.raw`With $\eta=4/121\approx0.033$ and $\beta=(9/11)^2\approx0.669$, every mode contracts at the rate $9/11\approx0.818$, against $0.980$ for gradient descent. Momentum turns the $\kappa$ dependence into $\sqrt\kappa$. Caveat: this tuning is for quadratics, and on general convex functions heavy ball can fail to converge, which is why Nesterov's variant is preferred in theory.`
      },
      {
        tag: "Real world · deep learning training",
        title: "Why raising beta from 0.9 to 0.99 needs a smaller learning rate",
        problem: String.raw`A team moves SGD momentum from $\beta=0.9$ to $\beta=0.99$ without changing the learning rate $\eta=0.1$, and training becomes unstable. Use a constant gradient $g=1$ to compute the steady-state velocity for both settings, the number of steps for the velocity to build up, and the learning-rate change that restores the old effective step.`,
        steps: [
          String.raw`The velocity update is $v\leftarrow\beta v-\eta g$. With constant $g$ the fixed point solves $v=\beta v-\eta g$, so $v_\infty=-\eta g/(1-\beta)$. Momentum multiplies the effective step by $1/(1-\beta)$.`,
          String.raw`For $\beta=0.9$ and $g=1$: $v_\infty=-0.1/0.1=-1.0$, an effective step of $10\eta$. For $\beta=0.99$: $v_\infty=-0.1/0.01=-10$, an effective step of $100\eta$. Same $\eta$, ten times the effective step.`,
          String.raw`That is the instability. A step of $100\eta$ in a consistent-gradient direction exceeds the stability threshold when $\eta/(1-\beta)>2/L$ for a curvature $L$. A setting that was safe at $10\eta$ may not be at $100\eta$, and the loss shows oscillation or divergence.`,
          String.raw`The build-up time scale is $1/(1-\beta)$ steps. Starting from rest, after $k$ steps the velocity is $v_\infty(1-\beta^k)$. At $\beta=0.99$, $k=50$ gives $1-0.99^{50}=0.395$, that is $-3.95$, and $k=100$ gives $0.634$, that is $-6.34$. The simulation confirms these. At $\beta=0.9$, 50 steps reach $0.995$ of the limit.`,
          String.raw`To keep the same effective step, scale $\eta$ by $(1-\beta_{\text{new}})/(1-\beta_{\text{old}})=0.01/0.1=0.1$, so use $\eta=0.01$. The slower build-up of velocity also means gradient directions are averaged over about 100 steps instead of 10, which smooths noise but delays response when the gradient direction changes.`
        ],
        result: String.raw`Steady-state speed is $-\eta g/(1-\beta)$: $-1$ at $\beta=0.9$ and $-10$ at $\beta=0.99$, a tenfold jump. Dividing $\eta$ by ten restores the old effective step. Always retune $\eta$ when $\beta$ changes, and remember that momentum memory lasts about $1/(1-\beta)$ steps, which has to be shorter than the time scale over which the gradient direction changes.`
      }
    ],
    takeaway: "Momentum uses a state that must persist across steps. The convention here stores a signed step; implementations storing a gradient-like buffer use different signs and scaling.",
    practice: [
      {
        tag: "Interview · optimization theory",
        title: "Momentum versus Nesterov, four iterates by hand",
        question: String.raw`Minimize $f(x)=x^2/2$ from $x_0=3$ with $\eta=0.1$ and $\beta=0.9$. Compute two steps of classical momentum ($v\leftarrow\beta v-\eta\nabla f(x)$, $x\leftarrow x+v$) and two steps of Nesterov momentum (the gradient is taken at $x+\beta v$). Where do the methods differ?`,
        hint: String.raw`Here $\nabla f(x)=x$. For Nesterov evaluate the gradient at the look-ahead point $x+\beta v$ before updating the velocity.`,
        answer: [
          String.raw`Step 1 for both: $v=0$, so the look-ahead point equals $x$ and the gradient is 3. Then $v_1=0.9\cdot0-0.1\cdot3=-0.3$ and $x_1=2.7$. The methods agree because there is no velocity yet.`,
          String.raw`Classical step 2: gradient at $x_1=2.7$, $v_2=0.9(-0.3)-0.1\cdot2.7=-0.27-0.27=-0.54$, $x_2=2.7-0.54=2.16$.`,
          "Nesterov step 2: look-ahead $2.7+0.9(-0.3)=2.43$, gradient 2.43, $v_2=-0.27-0.243=-0.513$, $x_2=2.7-0.513=2.187$.",
          "Nesterov's velocity is smaller because it already sees that the look-ahead point is closer to the minimum, so it brakes earlier. Two more steps: classical goes to $x_3=1.458$ and $x_4=0.680$, and Nesterov goes to $x_3=1.553$ and $x_4=0.884$, so classical is further along but heading for a larger overshoot. The look-ahead gradient is a correction that reduces overshoot, which is the reason for the better worst-case guarantee."
        ]
      },
      {
        tag: "Real world · neural network training",
        title: "Momentum when one mode is stiff and another is flat",
        question: String.raw`A loss has two curvature modes $a=1$ and $a=100$. You train with $\eta=0.01$ and momentum $\beta=0.9$. Find the characteristic roots for each mode, the per-step contraction, and compare the error left after 100 steps with plain gradient descent at the same $\eta$.`,
        hint: String.raw`The polynomial is $z^2-(1+\beta-\eta a)z+\beta$. Complex roots have modulus $\sqrt\beta$.`,
        answer: [
          String.raw`For $a=1$ the middle coefficient is $1.9-0.01=1.89$ and the roots are $0.945\pm0.084i$. For $a=100$ it is $1.9-1=0.9$ and the roots are $0.45\pm0.835i$. Both pairs have modulus $\sqrt{0.9}=0.9487$, so the modes decay at the same rate.`,
          String.raw`The $a=100$ mode rotates by about $62^\circ$ per step, which is an oscillation with a period of about six steps, while the $a=1$ mode rotates by only $5^\circ$ and decays almost monotonically. Momentum has turned the stiff direction into a ringing mode that is damped at $0.9487$ per step.`,
          String.raw`After 100 steps momentum leaves $0.9487^{100}=0.0052$ of the error in either mode. Plain gradient descent at $\eta=0.01$ kills the $a=100$ mode in one step (multiplier $1-1=0$) but leaves the $a=1$ mode at $0.99^{100}=0.366$.`,
          String.raw`The slow mode wins by a factor of about 70 with momentum. The cost is that the stability limit is $\eta<2(1+\beta)/L=0.038$ for $\beta=0.9$, nearly twice the plain limit $2/L=0.02$, so momentum also allows a larger step. The trade-off is overshoot and oscillation in stiff directions.`
        ]
      },
      {
        tag: "Interview · optimization theory",
        title: "What the accelerated rate means in iteration counts",
        question: String.raw`For an $L$-smooth convex function, gradient descent has $f(x_k)-f^\star\le L\|x_0-x^\star\|^2/(2k)$ while Nesterov's method has $f(x_k)-f^\star\le 2L\|x_0-x^\star\|^2/(k+1)^2$. If $L\|x_0-x^\star\|^2=1$, how many steps does each need to get the gap below $10^{-3}$, and what does that say about the scaling in the target accuracy?`,
        hint: String.raw`Solve each bound for $k$ and compare how $k$ depends on the accuracy $\epsilon$.`,
        answer: [
          String.raw`Gradient descent: $1/(2k)\le10^{-3}$ gives $k\ge500$.`,
          String.raw`Nesterov: $2/(k+1)^2\le10^{-3}$ gives $(k+1)^2\ge2000$, so $k+1\ge44.7$ and $k\ge44$ steps. The ratio is about $11$ in favor of Nesterov.`,
          String.raw`In terms of the accuracy $\epsilon$, gradient descent needs $O(1/\epsilon)$ steps and Nesterov needs $O(1/\sqrt\epsilon)$. Tightening the target by $100\times$ costs gradient descent $100\times$ more steps but Nesterov only $10\times$ more.`,
          String.raw`Both bounds are worst-case, and Nesterov's rate is optimal for first-order methods on smooth convex functions. On strongly convex problems the same idea gives the $\sqrt\kappa$ dependence. These bounds are upper bounds, so a real run on a benign problem can be much faster, and the bound says nothing about non-convex deep nets.`
        ]
      }
    ]
  },
  "c:adaptive-methods-adagrad-rmsprop-and-adam": {
    intro: "Adaptive methods assign each coordinate a scale based on past gradients. AdaGrad accumulates all squared gradients; RMSProp keeps a moving average that favors recent squared gradients. Adam adds a moving average of signed gradients and corrects both averages for their zero initialization.",
    formula: String.raw`m_t=\beta_1m_{t-1}+(1-\beta_1)g_t,\quad v_t=\beta_2v_{t-1}+(1-\beta_2)g_t^2,\quad \Delta w_t=-\eta\,\frac{m_t/(1-\beta_1^t)}{\sqrt{v_t/(1-\beta_2^t)}+\epsilon}\quad\text{(elementwise Adam)}.`,
    visual: {kind:"flow",steps:["Read gradient","Update signed and squared averages","Correct zero initialization","Scale the signed average","Update each parameter"],caption:"Adam uses both a direction estimate and a coordinatewise scale estimate."},
    examples: [
      {
        tag: "Interview · AI research",
        title: "Three Adam steps by hand, with bias correction",
        problem: String.raw`Run Adam with $\eta=0.1$, $\beta_1=0.9$, $\beta_2=0.999$, $\epsilon=10^{-8}$ on a single parameter that receives gradients $4,\,2,\,-1$ in successive steps. Compute the moments, the bias-corrected moments, and the update for each step, and explain why the first update has size $\eta$.`,
        steps: [
          String.raw`Step 1 with $g_1=4$: $m_1=0.1\cdot4=0.4$ and $v_1=0.001\cdot16=0.016$. Bias corrections divide by $1-\beta_1=0.1$ and $1-\beta_2=0.001$, so $\hat m_1=4$ and $\hat v_1=16$. The update is $-\eta\hat m_1/(\sqrt{\hat v_1}+\epsilon)=-0.1\cdot4/4=-0.1$.`,
          String.raw`Without bias correction the first step would be $0.4/\sqrt{0.016}=3.16$ times the learning rate instead of 1, because the zero-initialized moments are not on the scale of the gradient. The corrections rescale each moment to the correct size: $m$ by 10 and $v$ by 1000.`,
          String.raw`Step 2 with $g_2=2$: $m_2=0.9(0.4)+0.1(2)=0.56$ and $v_2=0.999(0.016)+0.001(4)=0.019984$. Corrections divide by $1-0.81=0.19$ and $1-0.999^2=0.001999$, giving $\hat m_2=2.947$ and $\hat v_2=9.997$. The update is $-0.1\cdot2.947/3.162=-0.0932$.`,
          String.raw`Step 3 with $g_3=-1$: $m_3=0.9(0.56)+0.1(-1)=0.404$ and $v_3=0.999(0.019984)+0.001=0.020964$. Corrections divide by $1-0.729=0.271$ and $1-0.999^3=0.002997$, giving $\hat m_3=1.491$ and $\hat v_3=6.995$. The update is $-0.1\cdot1.491/2.645=-0.0564$.`,
          String.raw`The updates are $0.1,\,0.0932,\,0.0564$ in magnitude, all at most $\eta$ and far from the raw gradient sizes of $4,\,2,\,1$. At step 3 the gradient flips sign but the update still points in the same direction because $m$ remembers earlier gradients, and the magnitude shrinks because $\hat m$ is averaging a positive and a negative term.`
        ],
        result: String.raw`The three updates are $-0.1,\,-0.0932,\,-0.0564$. The first is exactly $-\eta\,\operatorname{sign}(g_1)$ because $\hat m_1/\sqrt{\hat v_1}=g_1/|g_1|$, which means Adam's first step is independent of the gradient scale. In general the update size is bounded by about $\eta$ when gradients are steady, which is what makes the learning rate a direct measure of parameter movement per step.`
      },
      {
        tag: "Real world · LLM pretraining",
        title: "A gradient spike after quiet steps: why beta2 matters for loss spikes",
        problem: String.raw`A parameter has had tiny gradients of about $g=0.01$ for a long time, so its moments sit at $m=0.01$ and $v=10^{-4}$. A batch of bad data suddenly produces $g=1$. Compute the Adam update ratio $m/\sqrt v$ right after the spike for $\beta_2=0.999$ and for $\beta_2=0.95$, and for the next several steps if the large gradient persists.`,
        steps: [
          String.raw`In the quiet regime $m/\sqrt v=0.01/0.01=1$, so the update is the usual size $\eta$. Now the spike arrives, with $\beta_1=0.9$ in both cases, so the first moment becomes $m=0.9(0.01)+0.1(1)=0.109$ for both settings.`,
          String.raw`For $\beta_2=0.999$ the second moment becomes $v=0.999\cdot10^{-4}+0.001\cdot1=0.0011$, so $\sqrt v=0.0332$ and the update ratio is $0.109/0.0332=3.29$. The update is 3.3 times the normal step, because $v$ barely noticed the spike (it grew by 11 times, but its square root only by 3.3 times) while $m$ jumped 11 times.`,
          String.raw`If the large gradient persists, the ratio keeps climbing: $3.29,\,4.32,\,5.00,\,5.48,\,5.82,\,6.08,\,6.26,\,6.39,\,6.48,\,6.53$ over ten steps. The step stays several times larger than normal for as long as $v$ is still catching up, and $v$ needs about $1/(1-\beta_2)=1000$ steps to fully adapt.`,
          String.raw`For $\beta_2=0.95$: $v=0.95\cdot10^{-4}+0.05=0.0501$ and $\sqrt v=0.224$, so the ratio is $0.109/0.224=0.487$. The next ratios are $0.487,\,0.634,\,0.737,\,0.814,\,0.873,\,0.921,\,0.958,\,0.989,\,1.014,\,1.034$. The update is smaller than normal at first and by step ten reaches only about $1.03$.`,
          String.raw`This is the mechanism behind a commonly reported recipe. Several published large-model setups use $\beta_2=0.95$ instead of the default $0.999$, so that the second moment adapts within about 20 steps and an isolated spike cannot cause a multi-$\eta$ update. The price is a noisier $v$ estimate in steady state.`
        ],
        result: String.raw`After a spike following quiet gradients the update is 3.3 times the normal step with $\beta_2=0.999$ and growing to 6.5 by step ten, but about 0.49 times with $\beta_2=0.95$ and never above about 1.03. A slow second-moment average amplifies bad batches into loss spikes, which is why lower $\beta_2$, gradient clipping and skipping bad batches are standard in large-scale training.`
      }
    ],
    takeaway: "The small positive epsilon keeps division defined and matters for very small gradients. Bias correction here fixes the weighting of a zero-initialized moving average, not bias in the data.",
    practice: [
      {
        tag: "Interview · optimization",
        title: "What epsilon does to tiny gradients",
        question: String.raw`Adam's update is $\eta\,\hat m/(\sqrt{\hat v}+\epsilon)$ with $\epsilon=10^{-8}$. For a parameter with a constant gradient of $g=10^{-9}$, $10^{-8}$ and $10^{-6}$, compute the update in units of $\eta$ and say when $\epsilon$ matters.`,
        hint: String.raw`With constant $g$ we have $\hat m=g$ and $\sqrt{\hat v}=|g|$, so the ratio is $|g|/(|g|+\epsilon)$.`,
        answer: [
          String.raw`For $g=10^{-9}$ the ratio is $10^{-9}/(10^{-9}+10^{-8})=1/11=0.0909$, so the parameter moves only $0.09\,\eta$ instead of $\eta$.`,
          String.raw`For $g=10^{-8}$ the ratio is exactly $0.5$, and for $g=10^{-6}$ it is $10^{-6}/(10^{-6}+10^{-8})=0.990$. So $\epsilon$ is invisible for gradients above about $10^{-6}$ and halves the step at $g=\epsilon$.`,
          String.raw`The effect matters when gradients are very small, as in deep layers in low precision, or with large models where per-parameter gradients are around $10^{-8}$. Then Adam behaves like SGD with step $\eta/\epsilon$ on those parameters, rather than sign-like descent.`,
          String.raw`Practical consequence: in large models people raise $\epsilon$ to $10^{-6}$ or tune it as a hyperparameter, and note that implementations add $\epsilon$ outside the square root. Changing the loss scale shifts which parameters fall below $\epsilon$.`
        ]
      },
      {
        tag: "Real world · recommender systems",
        title: "AdaGrad on a frequent feature and a rare feature",
        question: String.raw`In a sparse model a frequent feature's weight has received 10,000 gradients of magnitude 1, while a rare feature's weight receives its first gradient of magnitude 1 now. AdaGrad uses $\eta/\sqrt{\sum g^2}$. Compare the step on each weight and what happens after $10^6$ gradients.`,
        hint: "The accumulated sum of squares is the count of gradients when each has magnitude one.",
        answer: [
          String.raw`For the frequent weight the sum of squares is $10{,}000$, so its step is $\eta\cdot1/\sqrt{10{,}000}=\eta/100=0.01\,\eta$.`,
          String.raw`For the rare weight the sum is $1$, so its step is $\eta\cdot1/1=\eta$. The rare feature moves 100 times as far per gradient as the frequent one, which is exactly what makes AdaGrad strong for sparse data such as ad-click or text bag-of-words features.`,
          String.raw`After $10^6$ gradients the frequent weight's step shrinks to $\eta/1000$. Because the denominator never decreases, AdaGrad's effective learning rate decays monotonically, and for long training on dense features it stalls.`,
          String.raw`RMSprop and Adam fix this by replacing the sum with an exponential average, with a memory of $1/(1-\beta_2)$ steps, so the effective rate recovers when gradients get small. The cost is losing AdaGrad's convergence guarantees for convex problems.`
        ]
      },
      {
        tag: "Interview · deep learning",
        title: "Scale invariance of Adam and fp16 loss scaling",
        question: String.raw`You multiply the loss by 1000. Compare the update of SGD with $\eta=10^{-3}$ and of Adam with $\eta=10^{-3}$ for a parameter with gradient $0.02$, and then explain why loss scaling for fp16 is safe with Adam provided the gradients are unscaled before the optimizer step.`,
        hint: String.raw`Adam's update divides the average gradient by the root of the average squared gradient, so a common factor cancels apart from $\epsilon$.`,
        answer: [
          String.raw`SGD: the step is $\eta g=10^{-3}\cdot0.02=2\times10^{-5}$ before scaling, and $10^{-3}\cdot20=0.02$ after, which is 1000 times larger. SGD is not scale invariant, and a scaled loss requires a rescaled learning rate.`,
          String.raw`Adam: the update is $\eta\hat m/(\sqrt{\hat v}+\epsilon)$. With $g=0.02$ it is $10^{-3}\cdot0.02/(0.02+10^{-8})=9.999995\times10^{-4}$, and with $g=20$ it is $9.999999995\times10^{-4}$. Both equal $\eta$ to six digits, since $\epsilon$ is negligible relative to both gradient sizes.`,
          String.raw`So the scale of the loss drops out of Adam and AdamW, up to the $\epsilon$ effect. This is also why Adam hyperparameters transfer between loss normalizations (mean versus sum) and why the gradient magnitude does not set the step size.`,
          String.raw`Loss scaling in fp16 multiplies the loss by a large constant so that tiny gradients are not flushed to zero. The scaled gradients must be divided back before gradient clipping and before $\epsilon$ and weight decay come into play, because clipping thresholds and $\epsilon$ are defined on the true scale. If the unscale is skipped, clipping silently clips everything and $\epsilon$ is effectively tiny.`
        ]
      }
    ]
  },
  "c:decoupled-weight-decay-adamw": {
    intro: "Weight decay shrinks a parameter toward zero. Adding a squared-weight penalty to the loss sends its gradient through Adam's momentum and adaptive scaling. AdamW instead computes those quantities from the data gradient only and applies a separate shrinkage to the current parameter.",
    formula: String.raw`w^+=(1-\eta\lambda)w-\eta A(g_{\mathrm{data}})\quad\text{(AdamW)},\qquad w^+=w-\eta A(g_{\mathrm{data}}+\lambda w)\quad\text{(coupled L2)}.`,
    examples: [
      {
        tag: "Interview · deep learning",
        title: "Why L2 regularization inside Adam is not weight decay",
        problem: String.raw`Compare two ways of regularizing a weight $w=1$ with coefficient $\lambda=0.1$ under Adam: coupled L2 (add $\lambda w$ to the gradient before the Adam moments) and decoupled AdamW (shrink $w$ directly by $\eta\lambda w$). Suppose the data gradient has magnitude scale $s=1$ for one weight and $s=0.001$ for another. How strongly does each method shrink the weights?`,
        steps: [
          String.raw`Coupled L2 feeds $g+\lambda w$ into Adam. The update is about $\eta\,\mathbb E[g+\lambda w]/\sqrt{\mathbb E[(g+\lambda w)^2]}$, and the part that comes from the regularizer is its share: $\eta\,\lambda w/\sqrt{s^2+(\lambda w)^2}$, where $s^2$ is the variance of the data gradient.`,
          String.raw`For $s=1$: the shrink is $\eta\cdot0.1/\sqrt{1+0.01}=0.0995\,\eta$. A simulation of $3\times10^5$ steps gave about $0.097\,\eta$, close enough given sampling noise in the moments.`,
          String.raw`For $s=0.001$: $\eta\cdot0.1/\sqrt{10^{-6}+0.01}=0.99995\,\eta$, a simulation gives $0.99995\,\eta$. The weight with tiny gradients is shrunk about ten times harder, because Adam divides by the small gradient scale and the regularizer dominates the normalized signal.`,
          String.raw`AdamW applies $\eta\lambda w=0.1\,\eta$ to both weights, independent of gradient scale. Coupled L2 therefore regularizes different weights by wildly different amounts, up to a $10\times$ spread here and unbounded in general, and in the extreme it acts like sign decay of size $\eta$ for weights with small gradients.`,
          String.raw`The conceptual point: L2 regularization is weight decay for plain SGD because the gradient of $\tfrac\lambda2\|w\|^2$ is $\lambda w$ and SGD applies it linearly. Adaptive scaling breaks that equivalence, so the decay has to be decoupled from the preconditioner.`
        ],
        result: String.raw`Coupled L2 shrinks the weights by $0.0995\,\eta$ and $0.99995\,\eta$ in the two cases, while AdamW shrinks both by exactly $0.1\,\eta$. In adaptive optimizers, decoupled weight decay gives a uniform, predictable shrinkage proportional to $w$, whereas L2 gives a decay that depends on the gradient history of each weight.`
      },
      {
        tag: "Real world · LLM pretraining",
        title: "The weight decay time scale of a pretraining run",
        problem: String.raw`An LLM is trained with AdamW at peak $\eta=3\times10^{-4}$ and $\lambda=0.1$ for 100,000 steps. Compute the per-step shrink factor, the time scale of decay, the total shrink if $\eta$ stayed constant, and the total shrink under a cosine schedule that decays to 10% of the peak.`,
        steps: [
          String.raw`Each step multiplies the weight by $1-\eta\lambda=1-3\times10^{-5}$, a tiny change of $0.003\%$. After $k$ steps with no gradient the weight has shrunk to $(1-\eta\lambda)^k\approx e^{-\eta\lambda k}$.`,
          String.raw`The time scale is $\tau=1/(\eta\lambda)=1/(3\times10^{-5})=33{,}333$ steps. It is the number of steps for an $e$-fold decay, and it is the memory length of the weights, i.e. how many steps back the weights still carry the gradients.`,
          String.raw`With constant $\eta$ over 100,000 steps the shrink is $(1-3\times10^{-5})^{100000}=0.04978$, which matches $e^{-3}=0.04979$. The initial weights are shrunk by a factor of about 20 and, once combined with the gradient updates, the weights are effectively an average of the last $\sim33{,}000$ steps of updates.`,
          String.raw`For a cosine schedule to 10% the learning rate averages $0.55$ of the peak, so the sum $\sum\eta_t\lambda$ is $1.650$. Computing the exact product over the schedule gives $0.1920\approx e^{-1.65}$. With a 2000-step warm-up added, it is $0.1926$.`,
          String.raw`The decay time scale therefore depends on the whole schedule, not just the peak. A longer run or a larger peak rate shortens the memory in terms of the fraction of training, and $\eta\lambda T$ (here 3 or 1.65) is the dimensionless quantity that should be kept fixed when scaling up a run.`
        ],
        result: String.raw`The decay time scale is $1/(\eta\lambda)\approx33{,}000$ steps, constant learning rate leaves $5.0\%$ of the initial weights, and a cosine schedule to 10% leaves about $19\%$. The practically useful number is the dimensionless product $\eta\lambda T$, which controls how much of the initialization and early updates survive to the end of training.`
      }
    ],
    takeaway: "The shrinkage fraction in AdamW is the learning rate times the decay coefficient. Decoupling protects the shrinkage from the adaptive denominator, not from changes to the global rate.",
    practice: [
      {
        tag: "Real world · fine-tuning",
        title: "Swapping Adam with weight_decay for AdamW with the same number",
        question: String.raw`A fine-tuning script uses Adam with weight decay $0.01$ at $\eta=10^{-3}$. You change only the class name to AdamW. Compute the per-step shrink under AdamW, and the shrink under coupled L2 for a weight $w=1$ whose data gradients have scale $s=10^{-3}$. How different are the two settings?`,
        hint: String.raw`Coupled shrink is $\eta\lambda w/\sqrt{s^2+(\lambda w)^2}$ and AdamW's is $\eta\lambda w$.`,
        answer: [
          String.raw`AdamW decays the weight by $\eta\lambda w=10^{-3}\cdot0.01\cdot1=10^{-5}$ per step, i.e. a factor $0.99999$.`,
          String.raw`Coupled L2: $\lambda w=0.01$ and $s=0.001$, so the shrink is $10^{-3}\cdot0.01/\sqrt{10^{-6}+10^{-4}}=10^{-5}/0.01005=9.95\times10^{-4}\approx0.995\,\eta$.`,
          "The coupled version decays this weight by about $10^{-3}$ per step, which is $99.5$ times the AdamW value. Over 1,000 steps that is a factor $e^{-1}$ of shrinkage versus $0.99$ for AdamW (for a weight with no counteracting gradient).",
          "So the two optimizers behave very differently at the same nominal coefficient, and a coefficient tuned for one must be retuned for the other. Typical AdamW values are larger, such as $0.01$ to $0.1$, which would be harmful in coupled Adam where small-gradient weights are crushed to zero."
        ]
      },
      {
        tag: "Interview · deep learning",
        title: "Zero data gradient: AdamW decays geometrically, coupled L2 decays linearly",
        question: String.raw`With $\eta=0.1$, $\lambda=0.5$ and no data gradient, track a weight starting at $w=2$ and at $w=4$ for five steps under AdamW and under coupled Adam (fresh moments, bias correction on). Describe the difference.`,
        hint: String.raw`AdamW: $w\leftarrow w(1-\eta\lambda)$. Coupled: the gradient is $\lambda w$, so Adam's normalized update is close to $\eta\,\operatorname{sign}$ while the sign is stable.`,
        answer: [
          String.raw`AdamW multiplies by $1-0.05=0.95$ each step. From $2$: $1.9,\,1.805,\,1.715,\,1.629,\,1.548$. From $4$: $3.8,\,3.61,\,3.430,\,3.258,\,3.095$.`,
          String.raw`Coupled Adam's first step has $\hat m/\sqrt{\hat v}=\pm1$ exactly, so $w$ drops by $\eta=0.1$: $2\to1.9$ and $4\to3.9$. The two methods coincide at $w=2$ only for the first step, because $\eta\lambda w=0.1$ there, so the match is a numerical coincidence.`,
          String.raw`Later coupled steps stay near $\eta$ because the gradient $\lambda w$ varies slowly. From $2$: $1.9,\,1.800,\,1.701,\,1.602,\,1.503$. From $4$: $3.9,\,3.800,\,3.700,\,3.601,\,3.501$. The weights decay almost linearly at about $0.1$ per step.`,
          "So AdamW's shrink is proportional to $w$ (a large weight loses more, so the weights stay in a compact range), while coupled Adam removes a fixed amount regardless of $w$ and so does nothing about relative size. Which of the two is true weight decay is therefore decided by whether the shrink is proportional to $w$, and only AdamW has that property."
        ]
      },
      {
        tag: "Interview · deep learning",
        title: "Weight decay on scale-invariant weights sets the angular learning rate",
        question: String.raw`A weight vector $w$ feeds into a normalization layer, so the loss ignores its scale and the gradient is orthogonal to $w$ with $\|g\|=c/\|w\|$. With $w=(3,4)$, $g=(0.4,-0.3)$, $\eta=0.5$ verify the norm growth of one plain step. Then, with weight decay $\lambda$, find the equilibrium norm and the angular update per step for $\eta=0.01$, $\lambda=0.1$, $c=1$.`,
        hint: String.raw`Use $\|w'\|^2=(1-\eta\lambda)^2\|w\|^2+\eta^2\|g\|^2$ when $g\perp w$.`,
        answer: [
          String.raw`Plain step: $g\cdot w=1.2-1.2=0$, so $g\perp w$. Then $\|w'\|^2=\|w\|^2+\eta^2\|g\|^2=25+0.25\cdot0.25=25.0625$, and indeed $w'=(2.8,4.15)$ has $7.84+17.2225=25.0625$. Without decay the norm grows monotonically, and the effective angular step shrinks.`,
          String.raw`With decay the stationary condition $\|w\|^2=(1-\eta\lambda)^2\|w\|^2+\eta^2\|g\|^2$ gives $\|w\|^2=\dfrac{\eta^2\|g\|^2}{\eta\lambda(2-\eta\lambda)}\approx\dfrac{\eta\|g\|^2}{2\lambda}$.`,
          String.raw`Using $\|g\|^2=c^2/\|w\|^2$ gives $\|w\|^4=\eta c^2/(2\lambda)=0.01/0.2=0.05$, so $\|w\|=0.05^{1/4}=0.473$. A simulation in 50 dimensions with random orthogonal gradients gives $0.4729$.`,
          String.raw`The angular update per step is $\eta\|g\|/\|w\|=\eta c/\|w\|^2=0.01/0.2236=0.0447=\sqrt{2\eta\lambda}$. The equilibrium angular speed depends only on $\eta\lambda$, not on the gradient scale, which explains why the product $\eta\lambda$ is the tuned quantity for normalized networks.`
        ]
      }
    ]
  },
  "c:learning-rate-schedules-and-warm-up": {
    intro: "A schedule sets the learning rate as training advances. Warm-up raises the rate gradually from a small starting value. Afterward a constant schedule keeps the peak, a step schedule drops it at milestones, and cosine decay tapers it smoothly toward a floor.",
    formula: String.raw`\eta(t)=\begin{cases}\eta_{\max}t/T_w&0\le t\le T_w\\ \eta_{\min}+\tfrac{\eta_{\max}-\eta_{\min}}2\big[1+\cos(\pi(t-T_w)/(T-T_w))\big]&T_w<t\le T.\end{cases}`,
    visual: {kind:"plot",x:"step",y:"learning rate",series:[{label:"Warm-up then constant",points:[[0,0],[1,0.05],[2,0.1],[6,0.1]]},{label:"Warm-up then step drop at 4",points:[[0,0],[1,0.05],[2,0.1],[4,0.1],[4,0.02],[6,0.02]]},{label:"Warm-up then cosine",points:[[0,0],[1,0.05],[2,0.1],[3,0.08536],[4,0.05],[5,0.01464],[6,0]]}],caption:"The three schedules share a warm-up but differ in how quickly and smoothly they reduce the peak rate."},
    examples: [
      {
        tag: "Interview · deep learning",
        title: "Evaluate a warm-up plus cosine schedule at specific steps",
        problem: String.raw`A schedule uses linear warm-up from 0 to a peak of $3\times10^{-4}$ over 2,000 steps, then cosine decay to a floor of $3\times10^{-5}$ at step 100,000. Compute the learning rate at steps 1,000, 2,000, 26,500, 51,000, 75,500 and 100,000, and find where the cosine part passes the midpoint of peak and floor.`,
        steps: [
          String.raw`During warm-up the rate is $\eta_t=\eta_{\max}\,t/T_w$. At $t=1000$ this is $3\times10^{-4}\times0.5=1.5\times10^{-4}$, and at $t=2000$ it reaches the peak $3\times10^{-4}$.`,
          String.raw`After warm-up the schedule is $\eta_t=\eta_{\min}+\tfrac12(\eta_{\max}-\eta_{\min})\big(1+\cos(\pi s)\big)$ where $s=(t-T_w)/(T-T_w)$ is the progress through the decay phase. The decay phase has $98{,}000$ steps.`,
          String.raw`At $t=26{,}500$ the progress is $s=24{,}500/98{,}000=0.25$ and $\cos(\pi/4)=0.7071$, so $\eta=3\times10^{-5}+0.5\times2.7\times10^{-4}\times1.7071=2.605\times10^{-4}$. At $t=51{,}000$, $s=0.5$ and $\cos(\pi/2)=0$, so $\eta=3\times10^{-5}+1.35\times10^{-4}=1.65\times10^{-4}$, exactly the midpoint of peak and floor.`,
          String.raw`At $t=75{,}500$ the progress is $s=0.75$ and $\cos(3\pi/4)=-0.7071$, giving $\eta=3\times10^{-5}+1.35\times10^{-4}\times0.2929=6.95\times10^{-5}$. At $t=100{,}000$, $s=1$, $\cos\pi=-1$, and the rate is exactly the floor $3\times10^{-5}$.`,
          String.raw`The shape is informative. Cosine decays slowly at the start, since its slope is zero at $s=0$, fastest in the middle, and slowly again at the end. By 25% of the decay the rate has fallen only 15% of the way to the floor ($2.60\times10^{-4}$ against $3\times10^{-4}$), whereas by 75% it is at $6.95\times10^{-5}$, so 85% of the way.`
        ],
        result: String.raw`The rates are $1.5\times10^{-4},\ 3\times10^{-4},\ 2.605\times10^{-4},\ 1.65\times10^{-4},\ 3\times10^{-5}$ at steps 1,000, 2,000, 26,500, 51,000 and 100,000, and $6.95\times10^{-5}$ at step 75,500. The midpoint rate is reached at the middle of the decay phase. The schedule has to be a function of the planned total step count, which is why changing the run length means rebuilding the schedule.`
      },
      {
        tag: "Real world · LLM pretraining",
        title: "Convert a token budget to steps, and see what stopping early costs",
        problem: String.raw`A model is trained on 300 billion tokens with $2^{22}=4{,}194{,}304$ tokens per batch, warm-up of 2,000 steps, peak $3\times10^{-4}$ and a cosine decay to $3\times10^{-5}$. How many steps is that, what fraction is warm-up, and what learning rate does the run have if it is stopped at 50%, 80% and 90% of the schedule?`,
        steps: [
          String.raw`The number of steps is $3\times10^{11}/4{,}194{,}304=71{,}525.6$, which we round to 71,526. The warm-up of 2,000 steps covers $2000\times4{,}194{,}304=8.39$ billion tokens, which is $2.8\%$ of the budget.`,
          String.raw`At 50% of the schedule (step 35,763) the rate is $1.711\times10^{-4}$, which is $57\%$ of the peak. Half the tokens are consumed with an average rate that is still high.`,
          String.raw`At 80% (step 57,220) the rate is $5.72\times10^{-5}$, which is 1.91 times the floor of $3\times10^{-5}$. At 90% it is $3.70\times10^{-5}$, 23% above the floor.`,
          "This matters because the final low-rate phase is where the loss drops most steeply: the noise floor of SGD-like updates is proportional to the learning rate, so cooling the rate removes gradient noise and the loss falls sharply near the end. A model stopped at 80% of a long schedule never gets that drop, and its loss is typically noticeably worse than a model whose schedule was set to end at the same token count.",
          String.raw`The practical rules follow. Set the schedule from the final token budget, do not evaluate intermediate checkpoints of a long run as if they were finished models, and if the budget changes, restart the decay from a checkpoint instead of stretching the cosine mid-run. Warm-up length in steps (not tokens) matters because it is tied to how quickly the moment estimates in Adam are reliable, about $1/(1-\beta_2)$ steps.`
        ],
        result: String.raw`The run is 71,526 steps, with warm-up of 2.8%. Stopping at 80% leaves the learning rate at $5.7\times10^{-5}$, nearly twice the floor, and at 50% it is $1.7\times10^{-4}$. Intermediate checkpoints of a cosine run are therefore not comparable to a run that was scheduled to finish at the same step.`
      }
    ],
    takeaway: "Warm-up end and training end are iteration counts. Decide whether the schedule advances per optimizer update or once per epoch, especially when accumulating gradients.",
    practice: [
      {
        tag: "Interview · deep learning",
        title: "Cosine decay by hand between steps 10 and 30",
        question: "A schedule decays by cosine from a peak of $0.2$ at step 10 to a floor of $0.02$ at step 30. Compute the rate at steps 15, 20 and 25, and state how much of the total drop has happened by step 15.",
        hint: String.raw`Use $\eta=\eta_{\min}+\tfrac12(\eta_{\max}-\eta_{\min})(1+\cos\pi s)$ with $s=(t-10)/20$.`,
        answer: [
          String.raw`The range is $0.2-0.02=0.18$, so $\eta=0.02+0.09\,(1+\cos\pi s)$. At step 15 we have $s=0.25$ and $\cos(\pi/4)=0.7071$, so $\eta=0.02+0.09\times1.7071=0.1736$.`,
          String.raw`At step 20, $s=0.5$ and $\cos(\pi/2)=0$, so $\eta=0.02+0.09=0.11$, the midpoint of $0.2$ and $0.02$. At step 25, $s=0.75$ and $\cos(3\pi/4)=-0.7071$, so $\eta=0.02+0.09\times0.2929=0.0464$.`,
          String.raw`By step 15 the rate has fallen from $0.2$ to $0.1736$, which is $0.0264/0.18=14.6\%$ of the total drop in 25% of the time. The curve is flat at both ends, so a cosine schedule spends a lot of time near the peak and near the floor.`,
          "The same calculation with linear decay would give $0.155$ at step 15 and $0.065$ at step 25. Cosine stays higher early and lower late, which is a mild preference for exploration early and a long low-noise tail at the end."
        ]
      },
      {
        tag: "Real world · distributed training",
        title: "Scheduler stepped per micro-batch instead of per optimizer update",
        question: "A training script uses gradient accumulation of 4 micro-batches per optimizer update and plans 1,000 optimizer updates with a cosine schedule built for 1,000 scheduler steps and 20 warm-up steps. By mistake the scheduler is stepped once per micro-batch. At which update does warm-up end, at which update does the schedule hit its floor, and what fraction of training runs at the floor?",
        hint: "Four scheduler steps happen for every optimizer update, so the schedule runs four times too fast in update units.",
        answer: [
          "The scheduler advances 4 steps per update. Warm-up lasts 20 scheduler steps, so it ends after $20/4=5$ updates instead of 20. The model reaches the peak rate with a quarter of the intended warm-up, and early instability is more likely.",
          "The cosine reaches its end at scheduler step 1,000, which happens at update $1000/4=250$. After that the scheduler holds the floor (or restarts, depending on the implementation).",
          String.raw`Training has 1,000 updates in total, so $750$ of them, which is $75\%$ of the run, take place at the floor rate. Most of the compute goes to training at the lowest rate, and the effective peak phase lasts only 245 updates.`,
          "The symptoms are an early loss that drops quickly and then plateaus slowly, with a smooth decreasing learning-rate trace that ends far too early. Defend against it by logging the learning rate against the optimizer step and asserting that the schedule's last step equals the planned total update count."
        ]
      },
      {
        tag: "Interview · optimization theory",
        title: "Why decaying the step produces a cliff in the loss",
        question: String.raw`For SGD on a quadratic with curvature $a=1$ and gradient noise variance $s^2=1$ the stationary excess loss is $\eta s^2/(2(2-\eta a))$. Compute it for $\eta=0.1$ and $\eta=0.01$, state the ratio, and explain how this relates to the sudden loss drop when a step-decay schedule divides the learning rate by 10.`,
        hint: String.raw`Use the stationary variance $\eta s^2/(a(2-\eta a))$ and multiply by $a/2$.`,
        answer: [
          String.raw`At $\eta=0.1$: $0.1/(2\times1.9)=0.0263$. At $\eta=0.01$: $0.01/(2\times1.99)=0.00251$. The ratio is $10.5$, since the dependence is almost linear in $\eta$ for small $\eta$.`,
          String.raw`While the rate is constant the loss sits at the noise floor, which is proportional to $\eta$. When the rate is divided by 10, the floor moves down by about a factor of 10, and the loss relaxes to the new floor on a time scale of $1/(\eta a)$ steps, about 100 steps for the new rate. This is a rapid drop followed by a plateau.`,
          "This is the cliff seen in step-decay curves for image classifiers at the epochs where the rate is cut. The remaining loss reduction is the noise component, not further optimization progress.",
          "In deep nets the floor is not the full story because the curvature spectrum is wide, so flat directions are still converging slowly while sharp ones sit at their floors. Cosine and linear decay spread the same effect smoothly, and averaging the iterates (EMA of weights) lowers the floor without changing the rate."
        ]
      }
    ]
  },
  "c:second-order-methods-newton-and-quasi-newton": {
    intro: "Newton's method minimizes a local quadratic model built from the gradient and Hessian. Strongly curved directions get smaller steps than flat directions with the same slope. Quasi-Newton methods such as L-BFGS approximate the needed curvature action from recent differences in gradients and parameters.",
    formula: String.raw`H(x)d=-\nabla f(x),\qquad x^+=x+d\qquad\text{(Newton step when the Hessian is invertible)}.`,
    examples: [
      {
        tag: "Interview · optimization theory",
        title: "Quadratic convergence of Newton's method on a one-dimensional function",
        problem: String.raw`Minimize $f(x)=e^x-2x$, whose minimizer is $x^\star=\ln2\approx0.6931$. Run Newton's method from $x_0=0$ for four steps, show the errors, and compare with gradient descent at $\eta=0.1$ on the number of steps to reach an error of $10^{-6}$.`,
        steps: [
          String.raw`The derivatives are $f'(x)=e^x-2$ and $f''(x)=e^x$, so the Newton step is $x\leftarrow x-(e^x-2)/e^x=x-1+2e^{-x}$.`,
          String.raw`From $x_0=0$: $x_1=0-(1-2)/1=1$. Then $x_2=1-(e-2)/e=1-0.2642=0.7358$, $x_3=0.7358-(2.0872-2)/2.0872=0.6940$, and $x_4=0.693148$, so $x_4$ matches $\ln2=0.693147$ to six digits.`,
          String.raw`The errors $|x_k-\ln2|$ are $0.693,\ 0.307,\ 0.0426,\ 8.95\times10^{-4},\ 4.0\times10^{-7},\ 8\times10^{-14}$.           Each error is roughly half the square of the previous one, so the number of correct digits roughly doubles, from 1 to 3 to 6 to 13.`,
          String.raw`The constant is $f'''(x^\star)/(2f''(x^\star))=1/2$ here, because $f'''=f''=e^x$. So $e_{k+1}\approx\tfrac12e_k^2$: $\tfrac12(0.0426)^2=9.1\times10^{-4}$, which matches the observed $8.95\times10^{-4}$.`,
          String.raw`Gradient descent with $\eta=0.1$ moves at the rate $1-\eta f''(x^\star)=1-0.1\times2=0.8$ near the optimum, and it needs 63 steps to reach $10^{-6}$ in a simulation. Newton needed 4. Larger steps help GD here ($\eta=0.3$ takes 16 and $\eta=0.5$ takes 4) but need the curvature to be known in advance.`
        ],
        result: String.raw`Newton gives $x=1,\,0.7358,\,0.6940,\,0.693148$ with errors that square at each step, reaching $10^{-6}$ in 4 steps compared with 63 for gradient descent at $\eta=0.1$. Quadratic convergence only holds near the minimizer where the Hessian is positive definite and the Hessian is Lipschitz, and each step costs a Hessian solve.`
      },
      {
        tag: "Real world · credit scoring",
        title: "Newton (IRLS) on logistic regression, and why it does not scale to LLMs",
        problem: String.raw`A credit model fits logistic regression with an intercept and one feature $x=(-2,-1,0,1,2,3)$ and labels $y=(0,0,1,0,1,1)$. Run Newton from $w=0$, report the loss and gradient norm at each step, and compare with gradient descent at $\eta=1/L$. Then estimate memory for a Hessian and for L-BFGS with history 10 on a 7-billion-parameter model.`,
        steps: [
          String.raw`The gradient is $X^\top(p-y)$ and the Hessian is $X^\top\!\operatorname{diag}\big(p(1-p)\big)X$. At $w=0$ every $p=0.5$. The gradient is $(0,\,-3.5)$ because $\sum(0.5-y_i)=0$ and $\sum x_i(0.5-y_i)=1.5-5=-3.5$. The Hessian is $0.25\,X^\top X=\begin{pmatrix}1.5&0.75\\0.75&4.75\end{pmatrix}$.`,
          String.raw`The Newton step solves $Hd=-g$, giving $d=(-0.4,\,0.8)$, so $w_1=(-0.4,0.8)$. The loss drops from $4.1589$ to $2.6065$ in one step. This is iteratively reweighted least squares (IRLS): each step is a weighted least-squares fit with weights $p(1-p)$.`,
          String.raw`The sequence is $w=(-0.555,1.110)$, $(-0.603,1.206)$, $(-0.607,1.214)$, $(-0.607014,1.214028)$ with gradient norms $3.5,\ 0.69,\ 0.136,\ 0.0095,\ 5.7\times10^{-5},\ 2\times10^{-9}$. The loss converges to $2.47799$ in five steps, and the gradient norm falls roughly quadratically in the last steps.`,
          String.raw`Gradient descent with $\eta=1/L=0.2035$, where $L=\tfrac14\lambda_{\max}(X^\top X)=4.91$, needs 104 steps to get within $10^{-6}$ of the optimum, about twenty times the Newton count. The gap grows with the condition number, which here is modest.`,
          String.raw`At LLM scale the picture reverses. A 7B-parameter model in float32 takes $28$ GB for one vector. L-BFGS with history 10 stores 20 vectors, about 560 GB. A full Hessian has $(7\times10^9)^2=4.9\times10^{19}$ entries, about $196$ exabytes. That is why large models use first-order methods, with diagonal curvature estimates (Adam's $v$) or structured approximations (Shampoo, K-FAC) as the compromise.`
        ],
        result: String.raw`Newton converges in 5 iterations to $w=(-0.607,\,1.214)$ and the loss $2.478$, against 104 for gradient descent, and each iteration costs a 2 by 2 solve. For a 7B model the same step would need 196 exabytes for the Hessian alone, so second-order information has to be approximated, not formed.`
      }
    ],
    takeaway: "Solve the linear system rather than forming an explicit inverse. Negative curvature can make an unmodified Newton step point uphill; damping or a trust region can help control steps.",
    practice: [
      {
        tag: "Interview · optimization theory",
        title: "Newton is invariant to the scaling that cripples gradient descent",
        question: String.raw`Take $f(x,y)=\tfrac12(x^2+100y^2)$ and start at $(1,1)$. Run one Newton step, and compare with gradient descent at $\eta=0.01$ after 100 steps. Explain what affine invariance says about conditioning.`,
        hint: String.raw`For a quadratic the Newton step $x-H^{-1}\nabla f$ lands on the minimizer exactly.`,
        answer: [
          String.raw`The gradient at $(1,1)$ is $(1,100)$ and the Hessian is $\operatorname{diag}(1,100)$. The Newton step is $(1,1)-\operatorname{diag}(1,0.01)(1,100)=(1,1)-(1,1)=(0,0)$, the exact minimizer after one step.`,
          String.raw`Gradient descent with $\eta=0.01$ has multipliers $1-0.01=0.99$ in $x$ and $1-1=0$ in $y$. After 100 steps $x=0.99^{100}=0.366$, so $63\%$ of the initial error in the flat direction is gone but over a third remains.`,
          String.raw`Newton's method is affine invariant: changing variables $x=Az$ changes the gradient and Hessian in a way that cancels in $H^{-1}g$, so the iterates correspond exactly. The condition number of the problem does not enter the iteration count at all, in contrast with first-order methods whose cost is proportional to $\kappa$ or $\sqrt\kappa$.`,
          String.raw`The price is the cost per iteration: forming and factoring an $n\times n$ Hessian costs $O(n^3)$, and for non-quadratic $f$ the Newton step is only a local model, so a line search or trust region is needed far from the minimum.`
        ]
      },
      {
        tag: "Real world · scientific computing",
        title: "Compare quasi-Newton and conjugate gradient solvers on Rosenbrock",
        question: "Minimize the Rosenbrock function from $(-1.2,1)$ with SciPy using BFGS, L-BFGS-B, Newton-CG with an exact Hessian and nonlinear CG, all with analytic gradients and tolerance $10^{-8}$. Report the iterations and function-evaluation counts, and interpret them.",
        hint: "Compare iteration counts, then the number of gradient evaluations, which dominates the cost in practice.",
        answer: [
          "Measured with SciPy at tolerance $10^{-8}$: BFGS took 34 iterations with 41 function and 41 gradient evaluations. L-BFGS-B took 36 iterations with 44 evaluations. Nonlinear CG took 37 iterations with 80 function and 79 gradient evaluations. Newton-CG took 85 iterations, 107 function and gradient evaluations and 85 Hessian evaluations.",
          String.raw`All four reach $(1,1)$, with BFGS and Newton-CG at $f\approx10^{-25}$ and $10^{-19}$. BFGS builds an approximation to the inverse Hessian from gradient differences, so after tens of steps it behaves like Newton without ever forming a Hessian.`,
          "Newton-CG, despite exact Hessians, needed more outer iterations (85). Exact second derivatives do not guarantee fewer iterations on non-quadratic functions, especially when the inner CG solve is truncated.",
          String.raw`For comparison, plain gradient descent at $\eta=10^{-3}$ is only at $(1,1)$ after $10^{5}$ steps on this function. In practice L-BFGS is the default for medium-scale smooth problems because it stores only $2m$ vectors, and BFGS is better when the dimension is below a few thousand and gradients are expensive.`
        ]
      },
      {
        tag: "Interview · optimization theory",
        title: "Newton at an indefinite Hessian goes uphill, and damping fixes it",
        question: String.raw`Let $f(x,y)=x^2-y^2+y^4$ and consider the point $(0,0.1)$. Compute the gradient and Hessian, the raw Newton step and its directional derivative $g^\top d$, then a Levenberg-damped step with $\lambda=2.5$ added to the Hessian, and compare $f$ after each step.`,
        hint: String.raw`Here $f_y=-2y+4y^3$ and $f_{yy}=-2+12y^2$. A descent direction needs $g^\top d<0$.`,
        answer: [
          String.raw`At $(0,0.1)$: $g=(0,\,-0.196)$ and $H=\operatorname{diag}(2,\,-1.88)$, so $H$ is indefinite. $f=-0.01+0.0001=-0.0099$.`,
          String.raw`The raw Newton step solves $Hd=-g$: $d_y=-(-0.196)/(-1.88)=-0.1043$. Then $g^\top d=(-0.196)(-0.1043)=+0.0204>0$, an uphill direction. The step lands at $y=-0.0043$, where $f=-1.8\times10^{-5}$, higher than $-0.0099$. Newton is attracted to the saddle point at the origin.`,
          String.raw`Add $\lambda=2.5$ to the Hessian: $H+\lambda I=\operatorname{diag}(4.5,\,0.62)$ is positive definite. Then $d_y=0.196/0.62=0.316$ and $g^\top d=-0.196\times0.316=-0.062<0$, a descent direction. The new point is $y=0.416$ with $f=-0.1432$.`,
          String.raw`The damped step moves away from the saddle in the direction of negative curvature (increasing $|y|$), and the function value drops from $-0.0099$ to $-0.1432$. A larger damping such as $\lambda=3$ gives $d_y=0.175$ and $f=-0.0699$, so damping controls the trade-off between step length and safety. Trust-region and modified-Newton methods choose $\lambda$ adaptively.`
        ]
      }
    ]
  },
  "c:non-convex-landscapes-and-saddle-points": {
    intro: "A non-convex loss can have several valleys or saddle points, so a zero gradient does not prove optimality. At a strict saddle, at least one Hessian eigenvalue is negative and a small move in that direction can lower the loss. An exact deterministic gradient step does not leave a stationary point by itself.",
    formula: String.raw`f(x,y)=x^2-y^2:\qquad x^+=(1-2\eta)x,\qquad y^+=(1+2\eta)y.`,
    examples: [
      {
        tag: "Interview · AI research",
        title: "How long does gradient descent take to escape a saddle?",
        problem: String.raw`Consider $f(x,y)=x^2-y^2$ with gradient descent at $\eta=0.1$ started at $(1,\,10^{-6})$. Find the per-step multipliers, the number of steps until $|y|$ reaches 1, the value of $x$ at that point, and a general formula for the escape time.`,
        steps: [
          String.raw`The gradient is $(2x,\,-2y)$, so one step is $x\leftarrow(1-2\eta)x=0.8x$ and $y\leftarrow(1+2\eta)y=1.2y$. The $x$ direction contracts and the $y$ direction, which has negative curvature $-2$, expands.`,
          String.raw`Starting from $y_0=10^{-6}$ we need $1.2^k\times10^{-6}\ge1$, so $k\ge\ln(10^{6})/\ln(1.2)=13.82/0.1823=75.8$. After 75 steps $y=0.868$ and after 76 steps $y=1.042$, so 76 steps are needed.`,
          String.raw`Meanwhile $x=0.8^{76}=4.3\times10^{-8}$, so the iterate has been squeezed onto the unstable manifold of the saddle. The trajectory first converges toward the saddle along $x$ and then leaves along $y$, which is the typical shape of an optimization plateau followed by a sudden drop.`,
          String.raw`The general escape time is $k\approx\ln(1/\epsilon)/\ln(1+2\eta|\lambda_{\min}|)$ with $\epsilon$ the initial distance along the escaping direction and $\lambda_{\min}$ the most negative eigenvalue. It depends only logarithmically on $\epsilon$, so even a $10^{-6}$ start escapes in about 76 steps.`,
          String.raw`If $\epsilon$ were exactly zero, gradient descent would converge to the saddle and stay there. Random initialization and minibatch noise make the exact-zero case probability zero, and this is the sense in which gradient descent avoids strict saddles almost surely.`
        ],
        result: String.raw`Gradient descent takes 76 steps to escape with $x\approx4\times10^{-8}$ at that point, since the escape time is $\ln(1/\epsilon)/\ln(1+2\eta|\lambda|)$. Strict saddles delay training by a number of steps that grows only logarithmically with the inverse distance to the stable manifold, so they matter less than their name suggests, but they create plateaus.`
      },
      {
        tag: "Real world · deep network training",
        title: "A loss plateau from a saddle at small initialization",
        problem: String.raw`A two-layer scalar network $f(a,b)=\tfrac12(1-ab)^2$ has a saddle at the origin, where the Hessian has eigenvalues $\pm1$. Train it with gradient descent at $\eta=0.1$ from $a=b=\varepsilon$ with $\varepsilon=0.1,\,0.01,\,0.001$. How many steps until $ab>0.5$ for each initialization, and what does it say about small initialization?`,
        steps: [
          String.raw`The gradient is $\partial_a f=-(1-ab)\,b$ and $\partial_b f=-(1-ab)\,a$. Near the origin $ab\approx0$, so $a\leftarrow a+\eta b$ and $b\leftarrow b+\eta a$. With $a=b$ this multiplies both by $1+\eta=1.1$ each step, i.e. the negative eigenvalue direction $a=b$ grows at rate $1.1$.`,
          String.raw`The product $ab=\varepsilon^2\cdot1.1^{2k}=\varepsilon^2\cdot1.21^k$. Setting this to 0.5 gives $k\approx\ln(0.5/\varepsilon^2)/\ln1.21$: about $20.5$ for $\varepsilon=0.1$, $44.7$ for $0.01$ and $68.7$ for $0.001$.`,
          String.raw`Simulation gives $24,\ 48$ and $72$ steps. The linear prediction undershoots by three or four steps because the factor $(1-ab)$ starts to bite before $ab$ reaches $0.5$, which slows the growth.`,
          String.raw`Each factor of 10 in initialization adds about $\ln(100)/\ln(1.21)=24$ steps. So the plateau length is logarithmic in $1/\varepsilon$ with a coefficient set by the negative curvature, and the loss sits at $f\approx0.5$ for all of it.`,
          "This is the picture behind the long initial loss plateaus in deep linear networks and in some transformer training runs, where loss stays flat before a sudden drop. Small initialization lengthens the plateau but makes the final solution closer to a minimum-norm solution, while larger initialization shortens the plateau. Not every long plateau is a saddle: it can also be a flat region with small gradients."
        ],
        result: String.raw`The plateau lasts 24, 48 and 72 steps for $\varepsilon=0.1,\,0.01,\,0.001$, with each tenfold smaller initialization adding about 24 steps, matching the prediction $\ln(1/\varepsilon^2)/\ln(1.21)$ up to a three-step correction. The cost of a smaller initialization is a longer plateau that grows with the logarithm of $1/\varepsilon$.`
      }
    ],
    takeaway: "Noise can help if it has a component in an escaping direction. It does not guarantee that arbitrary non-convex training finds a global minimum.",
    practice: [
      {
        tag: "Interview · optimization theory",
        title: "Classify the critical points of a double well and watch gradient descent leave the saddle",
        question: String.raw`Let $f(x,y)=x^4-2x^2+y^2$. Find all critical points and classify them with the Hessian. Run gradient descent at $\eta=0.1$ from $(0.01,0)$ and estimate how many steps it takes to get near a minimum.`,
        hint: String.raw`Gradient is $(4x^3-4x,\,2y)$ and the Hessian is $\operatorname{diag}(12x^2-4,\,2)$.`,
        answer: [
          String.raw`The gradient vanishes when $y=0$ and $4x(x^2-1)=0$, so the critical points are $(0,0)$ and $(\pm1,0)$. The Hessian is $\operatorname{diag}(12x^2-4,\,2)$.`,
          String.raw`At $(0,0)$ the Hessian is $\operatorname{diag}(-4,2)$, indefinite, so it is a saddle. At $(\pm1,0)$ it is $\operatorname{diag}(8,2)$, positive definite, so both are local (and global) minima with $f=-1$.`,
          String.raw`Near the origin the update in $x$ is $x\leftarrow x-0.1(4x^3-4x)\approx1.4\,x$. From $x=0.01$ the iterates are $0.0140,\ 0.0196,\ 0.0537$ (step 5), $0.282$ (step 10), $0.817$ (step 14), $0.979$ (step 16) and $0.99996$ (step 20).`,
          String.raw`The linear estimate $\ln(1/0.01)/\ln1.4=13.7$ steps predicts the crossing of order one, and the simulation reaches $0.82$ at step 14. The $y$ coordinate decays by $0.8$ per step and is irrelevant. Because the start has $y=0$ exactly, the iterate stays on the axis and picks one of the two minima according to the sign of the initial $x$.`
        ]
      },
      {
        tag: "Real world · stochastic training",
        title: "Minibatch noise as the engine that leaves a saddle",
        question: String.raw`Near a saddle the unstable coordinate follows $y\leftarrow1.2\,y+\sigma\xi$ with standard normal noise $\xi$ and $\sigma=10^{-3}$, starting from $y=0$. Find the root-mean-square value of $y$ after $k$ steps and the step at which it reaches $0.1$.`,
        hint: String.raw`The variance obeys $v_{k+1}=1.44\,v_k+\sigma^2$, a geometric sum.`,
        answer: [
          String.raw`The variance recursion starting from $v_0=0$ gives $v_k=\sigma^2\dfrac{1.44^k-1}{0.44}$, so the root-mean-square is $\sigma\sqrt{(1.44^k-1)/0.44}$.`,
          String.raw`Setting this to $0.1$: $(1.44^k-1)/0.44=10^{4}$, so $1.44^k\approx4401$ and $k=\ln4401/\ln1.44=8.39/0.3646=23.0$. The values are $0.0092$ at $k=10$, $0.0578$ at $k=20$, $0.0999$ at $k=23$ and $0.120$ at $k=24$.`,
          "A simulation of 2,000 trajectories gives a mean first time to reach $|y|=0.1$ of $27$ steps (median 26), a bit later than 23 because a single path does not follow the rms. The order of magnitude is what matters: noise of size $10^{-3}$ is enough to leave a saddle in a few dozen steps.",
          "This is why SGD escapes strict saddles without any explicit perturbation, and why the theory of perturbed gradient descent adds noise to guarantee escape in time polynomial in the dimension. The noise is a feature at saddles and a nuisance at minima, which is the argument for decaying the learning rate at the end of training."
        ]
      },
      {
        tag: "Interview · optimization theory",
        title: "A saddle with a positive semidefinite Hessian",
        question: String.raw`The function $f(x,y)=x^2-y^4$ has Hessian $\operatorname{diag}(2,0)$ at the origin, which is positive semidefinite. Show that the origin is not a minimum, run gradient descent $y\leftarrow y+4\eta y^3$ at $\eta=0.1$, and estimate the escape time from $y_0=0.1$ and $y_0=0.01$.`,
        hint: String.raw`Look at $f(0,y)$. For the dynamics, treat $y_{k+1}-y_k=4\eta y^3$ as $dy/dt=4y^3$ in the time $t=\eta k$.`,
        answer: [
          String.raw`Along the $y$-axis $f(0,y)=-y^4<0=f(0,0)$, so every neighborhood of the origin contains lower points, and the origin is a saddle even though the second-order test (Hessian $\succeq0$) does not detect it. Second-order necessary conditions are met but the fourth-order term decides.`,
          String.raw`Solve $dy/dt=4y^3$: $y^{-2}=y_0^{-2}-8t$, which blows up at $t^\star=1/(8y_0^2)$. With $t=\eta k$ the number of steps is $k\approx1/(8\eta y_0^2)$.`,
          String.raw`For $y_0=0.1$ and $\eta=0.1$ this is $1/(8\cdot0.1\cdot0.01)=125$ steps, and the simulation until $y\ge1$ gives 128. For $y_0=0.01$ it is $12{,}500$ steps (simulated: 12,506).`,
          "The escape time grows like $1/y_0^2$, which is polynomial and not logarithmic as with a negative eigenvalue. Degenerate saddles with zero curvature are much slower to leave, and the Hessian alone can hide them. This is the reason theory results about escaping saddles assume strict saddles, where the smallest Hessian eigenvalue is strictly negative."
        ]
      }
    ]
  },
  "c:convex-sets-and-convex-functions": {
    intro: "A set is convex if the whole segment between any two of its points stays inside. A function on a convex set is convex if its value at a blend never exceeds the same blend of the endpoint values. These two ideas let you interpolate between allowable decisions without creating a worse-than-averaged objective.",
    formula: String.raw`x,y\in C,\ 0\le t\le1\ \Longrightarrow\ (1-t)x+ty\in C,\qquad f((1-t)x+ty)\le(1-t)f(x)+tf(y).`,
    visual: {kind:"plot",x:"x",y:"y",series:[{label:"Boundary of |x| + |y| ≤ 1",points:[[-1,0],[0,1],[1,0],[0,-1],[-1,0]]},{label:"Segment between two boundary points",points:[[-0.5,0.5],[0.5,0.5]]}],caption:"Every point of the horizontal segment stays inside or on the diamond-shaped unit ball."},
    examples: [
      {
        tag: "Interview · quant research",
        title: "Why a hand-built correlation matrix produces negative portfolio variance",
        problem: String.raw`A junior quant fills a 3-asset correlation matrix entry by entry from separate pairwise studies: $\rho_{12}=0.9$, $\rho_{23}=0.9$ and $\rho_{13}=-0.9$, with unit volatilities. A minimum-variance optimizer then returns enormous leveraged positions and a negative risk number. Use convexity to explain what went wrong and how to repair it.`,
        steps: [
          String.raw`Portfolio variance is the quadratic $f(w)=w^\top\Sigma w$. For any two portfolios $x,y$ and $z=(1-t)x+ty$, expanding the square gives the exact identity $$(1-t)f(x)+t\,f(y)-f(z)=t(1-t)\,(x-y)^\top\Sigma\,(x-y).$$ So $f$ satisfies the convexity inequality for every pair exactly when $\Sigma\succeq0$.`,
          String.raw`Test the matrix. Its eigenvalues are $-0.8,\ 1.9,\ 1.9$ (checked numerically), and the negative one belongs to the direction $(1,-1,1)/\sqrt3$. A covariance matrix cannot have a negative eigenvalue, so this is not a valid correlation matrix.`,
          String.raw`Evaluate the portfolio $w=(1,-1,1)$: $w^\top\Sigma w=3+2(\rho_{12}w_1w_2+\rho_{13}w_1w_3+\rho_{23}w_2w_3)=3+2(-0.9-0.9-0.9)=-2.4$. Dividing by $\|w\|^2=3$ recovers the eigenvalue $-0.8$.`,
          String.raw`Scaling makes the problem unbounded: $f(cw)=-2.4\,c^2\to-\infty$. The optimizer is not misbehaving; the objective is genuinely concave along that ray, so the minimum does not exist.`,
          String.raw`The entries are mutually inconsistent. If assets 1 and 2 are 0.9 correlated and so are 2 and 3, then $\rho_{13}$ must lie in $0.81\pm\sqrt{(1-0.81)^2}=[0.62,\,1]$. The value $-0.9$ is far outside, and even $\rho_{13}=0.6$ gives a smallest eigenvalue of about $-0.008$.`,
          String.raw`Repair: the set of positive semidefinite matrices is a convex cone, so the nearest valid correlation matrix is itself a convex projection problem (alternating projections or an SDP). Shrinking toward the identity, $(1-\lambda)\Sigma+\lambda I$, also restores positive definiteness once $\lambda>0.8/1.8\approx0.44$.`
        ],
        result: String.raw`The objective $w^\top\Sigma w$ is convex if and only if $\Sigma\succeq0$, and the matrix here has eigenvalue $-0.8$, so risk can be driven to $-\infty$. Always check eigenvalues (or attempt a Cholesky factorization) before handing an assembled matrix to a risk engine, and repair it with a PSD projection or shrinkage.`
      },
      {
        tag: "Real world · ML engineering",
        title: "Check that a logistic regression loss is convex and when its minimizer is not unique",
        problem: "A team trains logistic regression with an intercept and one numeric feature on three rows with feature values 0, 1, 2. A reviewer asks: is the training loss convex, is it strictly convex at the zero initialization, and what changes if someone accidentally adds a second feature that is always equal to twice the intercept column?",
        steps: [
          String.raw`The loss is $L(w)=\sum_i\ln\!\bigl(1+e^{-y_i w^\top x_i}\bigr)$. The scalar function $\ln(1+e^{-u})$ is convex (its second derivative is $\sigma(u)\sigma(-u)>0$), and composing a convex function with the linear map $w\mapsto y_iw^\top x_i$ preserves convexity. A sum of convex functions is convex.`,
          String.raw`The Hessian is $\nabla^2L(w)=X^\top DX$ with $D=\operatorname{diag}\bigl(\sigma_i(1-\sigma_i)\bigr)$, each entry in $(0,\tfrac14]$. For any $v$, $v^\top X^\top DXv=\sum_i d_i(x_i^\top v)^2\ge0$, which confirms positive semidefiniteness directly.`,
          String.raw`At $w=0$ every $\sigma_i=1/2$, so $D=\tfrac14 I$. With rows $(1,0),(1,1),(1,2)$ we get $X^\top X=\begin{pmatrix}3&3\\3&5\end{pmatrix}$ and $$\nabla^2L(0)=\begin{pmatrix}0.75&0.75\\0.75&1.25\end{pmatrix},$$ whose eigenvalues are $1\pm\sqrt{0.625}\approx0.209$ and $1.791$. Both are positive, so the loss is strictly convex there (and everywhere, since $D$ stays positive definite and $X$ has full column rank).`,
          String.raw`The condition number is $1.791/0.209\approx8.6$. That is mild here, but it is the quantity that controls how fast plain gradient descent converges, so badly scaled features (values in the thousands next to values near 1) make it far worse.`,
          String.raw`Now make the second column constant at 2, so every row is $(1,2)$. Then $X^\top X=3\begin{pmatrix}1&2\\2&4\end{pmatrix}$ and the Hessian at 0 is $0.75\begin{pmatrix}1&2\\2&4\end{pmatrix}$, with eigenvalues $0$ and $3.75$. The direction $v=(2,-1)$ satisfies $x_i^\top v=0$ for every row, so the loss is exactly flat along it.`,
          String.raw`The loss is still convex but no longer strictly convex: minimizers, if they exist, form a line. An L2 penalty adds $\lambda I$ to the Hessian and restores a unique minimizer.`
        ],
        result: "The logistic loss is convex for any data. It is strictly convex when the design matrix has full column rank (here with eigenvalues near 0.21 and 1.79 at the origin), and it has a flat direction when columns are collinear. Convexity guarantees that gradient methods find a global minimum, while uniqueness is a separate condition that regularization or feature cleaning restores."
      }
    ],
    takeaway: "Being convex is not the same as being smooth or strictly convex. The absolute-value norm has corners, and segments can run along the boundary of a convex set.",
    practice: [
      {
        tag: "Real world · portfolio optimization",
        title: "Shrinking a singular covariance estimate",
        question: String.raw`With a single return observation, the standardized sample covariance of two assets is $S=\begin{pmatrix}1&1\\1&1\end{pmatrix}$. Show that $S$ is positive semidefinite but cannot separate portfolios with $w_1+w_2=1$. Then blend it as $\Sigma_\lambda=(1-\lambda)S+\lambda I$ with $\lambda=0.2$. Prove the blend is valid, find its eigenvalues and the minimum-variance weights.`,
        hint: String.raw`Write $w^\top Sw$ as a square. For the blend, use the fact that the set of PSD matrices is closed under convex combinations.`,
        answer: [
          String.raw`$w^\top Sw=(w_1+w_2)^2\ge0$, so $S\succeq0$, but it has rank one (eigenvalues 2 and 0). Every fully invested portfolio has $w_1+w_2=1$ and therefore variance exactly 1: the estimate says all allocations are equally risky, and any hedge $w=(1,-1)$ looks free.`,
          String.raw`For the blend, take any $v$: $v^\top\Sigma_\lambda v=(1-\lambda)v^\top Sv+\lambda\|v\|^2\ge\lambda\|v\|^2>0$. So a convex combination of a PSD matrix and a positive definite one is positive definite. This is the same fact that the PSD cone is convex.`,
          String.raw`With $\lambda=0.2$ the eigenvalues are $0.8\cdot2+0.2=1.8$ (direction $(1,1)$) and $0.8\cdot0+0.2=0.2$ (direction $(1,-1)$). The condition number is $9$, finite and benign.`,
          String.raw`The variance becomes $0.8(w_1+w_2)^2+0.2(w_1^2+w_2^2)=0.8+0.2(w_1^2+w_2^2)$ on the budget line. This is minimized by $w=(0.5,0.5)$ with variance $0.8+0.2\cdot0.5=0.9$. Shrinkage turned an indifferent objective into one with a unique, diversified answer.`,
          "Trap: shrinking toward the identity is arbitrary about scale. In practice the target should match the average variance of the assets (for example Ledoit-Wolf shrinkage), otherwise the shrinkage intensity silently changes the overall risk level."
        ]
      },
      {
        tag: "Interview · quant research",
        title: "Why CVaR is convex and VaR is not",
        question: String.raw`For a vector of scenario losses $x\in\mathbb R^n$, let $f_k(x)$ be the sum of its $k$ largest entries. Show $f_k$ is convex and verify the inequality on $x=(3,-1,5,2)$, $y=(1,4,0,6)$ with $k=2$. Then show that the $k$-th largest entry alone (a VaR-style quantile) is not convex.`,
        hint: "Write $f_k(x)$ as a maximum over all subsets of size $k$ of a linear function.",
        answer: [
          String.raw`For a fixed subset $S$ with $|S|=k$, the map $x\mapsto\sum_{i\in S}x_i$ is linear, hence convex. Then $f_k(x)=\max_{|S|=k}\sum_{i\in S}x_i$ is a pointwise maximum of convex functions, and the pointwise maximum of convex functions is convex.`,
          String.raw`Numbers: $f_2(x)=5+3=8$ and $f_2(y)=6+4=10$, so the average of the values is $9$. The midpoint is $(2,\,1.5,\,2.5,\,4)$ with $f_2=4+2.5=6.5\le9$, as required.`,
          "For a quantile, take $k=2$ and the single entry \"second largest\", $q(x)$. With $x=(1,0)$ and $y=(0,1)$ we get $q(x)=0$ and $q(y)=0$, but the midpoint $(0.5,0.5)$ has $q=0.5>0$. The inequality fails, so the second largest entry is not convex.",
          "This is why CVaR (the average of the worst tail scenarios, proportional to $f_k$) can be minimized with a convex solver, in fact as a linear program via the Rockafellar-Uryasev formulation, while VaR minimization is non-convex and combinatorial. VaR also fails the subadditivity requirement that CVaR satisfies, so it can penalize diversification."
        ]
      },
      {
        tag: "Interview · data science",
        title: "Show that x squared over y is jointly convex and use it to allocate a survey",
        question: String.raw`Show that $g(x,y)=x^2/y$ is jointly convex on $y>0$. Then a pollster has three strata with $N_i\sigma_i=(10,20,30)$ and 120 interviews to split. The variance of the combined estimate is proportional to $\sum_i a_i^2/n_i$ with $a_i=N_i\sigma_i$. Find the best allocation and compare it with equal allocation.`,
        hint: "Compute the Hessian of $g$ and see that it is a rank-one PSD matrix. For the allocation, use a Lagrange multiplier or the Cauchy-Schwarz inequality.",
        answer: [
          String.raw`The partial derivatives are $g_{xx}=2/y$, $g_{xy}=-2x/y^2$, $g_{yy}=2x^2/y^3$. Factor the Hessian as $\dfrac{2}{y^3}\begin{pmatrix}y\\-x\end{pmatrix}\begin{pmatrix}y&-x\end{pmatrix}$, a positive multiple of a rank-one PSD matrix. So $g$ is convex jointly in $(x,y)$ for $y>0$, not just in each variable separately.`,
          String.raw`Hence $\sum_i a_i^2/n_i$ is convex in $n$ and the budget $\sum n_i=120$ is linear, so any stationary point is the global optimum. Stationarity $-a_i^2/n_i^2+\lambda=0$ gives $n_i\propto a_i$ (Neyman allocation): $n=(20,40,60)$.`,
          String.raw`The variance factor is $\sum a_i^2/n_i=100/20+400/40+900/60=5+10+15=30$. Cauchy-Schwarz confirms it as the lower bound $(\sum a_i)^2/120=3600/120=30$.`,
          String.raw`Equal allocation, $n_i=40$, gives $(100+400+900)/40=35$. The optimal split lowers the variance by $5/35\approx14\%$ for the same 120 interviews, equivalent to a sample about $17\%$ larger.`,
          String.raw`Trap: this treats $n_i$ as continuous and the $\sigma_i$ as known. Real designs round to integers, enforce a minimum per stratum, and use pilot estimates of $\sigma_i$.`
        ]
      },
      {
        tag: "Real world · portfolio optimization",
        title: "Maximizing the Sharpe ratio is not convex, but a rescaling makes it so",
        question: String.raw`Two assets have expected returns $\mu=(0.08,0.12)$ and independent returns with variances $(0.04,0.09)$. The objective $S(w)=\mu^\top w/\sqrt{w^\top\Sigma w}$ (zero risk-free rate) is not concave. Show how to find the maximizer with a convex program, and compute the optimal weights and Sharpe ratio.`,
        hint: String.raw`$S(cw)=S(w)$ for $c>0$, so you may fix the scale by demanding $\mu^\top y=1$ and minimize the variance.`,
        answer: [
          String.raw`Scale invariance means $S(cw)=S(w)$. A nonconstant scale-invariant function cannot be concave: along $s\mapsto S(w+sw')$ concavity would force the values to be nondecreasing, while the limit $s\to\infty$ equals $S(w')$, so $S(w)\le S(w')$ for every pair, which makes $S$ constant. So $S$ is only quasi-concave: its superlevel sets $\{\mu^\top w\ge s\sqrt{w^\top\Sigma w}\}$ are second-order cones, which are convex.`,
          String.raw`Fix the scale with $\mu^\top y=1$ and solve the convex quadratic program $\min_y y^\top\Sigma y$ subject to that equality. Then $S=1/\sqrt{y^\top\Sigma y}$ and the weights are $w=y/\mathbf 1^\top y$.`,
          String.raw`Stationarity gives $y\propto\Sigma^{-1}\mu=(0.08/0.04,\ 0.12/0.09)=(2,\ 1.333)$. Imposing $\mu^\top y=1$ means $c(0.16+0.16)=1$, so $c=3.125$ and $y=(6.25,\,4.167)$. Then $w=y/10.417=(0.6,\,0.4)$.`,
          String.raw`Check: $y^\top\Sigma y=0.04\cdot39.06+0.09\cdot17.36=3.125$, so $S=1/\sqrt{3.125}\approx0.566$. Direct evaluation at $w=(0.6,0.4)$ gives return $0.096$, volatility $0.1697$ and ratio $0.566$. The alternatives are lower: equal weights give $0.555$, and either asset alone gives $0.40$.`,
          String.raw`Trap: with a long-only constraint add $y\ge0$, which keeps the problem convex. Dropping the rescaling and maximizing the ratio directly with a generic nonconvex solver can get stuck, and the answer is only defined up to leverage.`
        ]
      }
    ]
  },
  "c:why-convex-problems-are-easy": {
    intro: "For a convex objective on a convex feasible set, a local minimum is global. If a better feasible point existed elsewhere, mixing in a tiny portion of that point would already improve the objective nearby. This simplifies verification, not necessarily the cost of computing a solution.",
    formula: String.raw`f(y)<f(x)\ \Longrightarrow\ f((1-t)x+ty)\le(1-t)f(x)+tf(y)<f(x)\qquad(0<t\le1).`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Prove that local minima of convex functions are global, then count gradient descent steps",
        problem: String.raw`An interviewer asks you to prove that every local minimum of a convex function on a convex set is global. Then: for $f(x)=\tfrac12(x_1^2+10x_2^2)$ started at $(1,1)$ with step size $\eta=0.15$, how many gradient descent steps guarantee $\|x_k\|\le10^{-6}$, and what limits the speed?`,
        steps: [
          String.raw`Suppose $x$ is a local minimum but some feasible $y$ has $f(y)<f(x)$. The segment $z_t=(1-t)x+ty$ is feasible by convexity of the set, and convexity of $f$ gives $f(z_t)\le(1-t)f(x)+tf(y)=f(x)-t\,(f(x)-f(y))<f(x)$ for every $t\in(0,1]$.`,
          String.raw`As $t\to0$ the points $z_t\to x$ while all having strictly smaller value than $f(x)$. That contradicts local minimality, so no such $y$ exists and $x$ is a global minimum.`,
          String.raw`Now the computation. The gradient is $(x_1,\,10x_2)$, so one step is $x_1\leftarrow(1-\eta)x_1$ and $x_2\leftarrow(1-10\eta)x_2$. With $\eta=0.15$ the contraction factors are $0.85$ and $|1-1.5|=0.5$. The first iterates are $(0.85,-0.5)$, $(0.7225,0.25)$, $(0.614,-0.125)$.`,
          String.raw`The slow coordinate dominates: $\|x_k\|\approx0.85^k$. Solving $0.85^k\le10^{-6}$ gives $k\ge\ln(10^{-6})/\ln(0.85)\approx85.0$, and direct simulation of the iteration confirms that 86 steps are needed.`,
          String.raw`The step size must satisfy $\eta<2/L=0.2$, where $L=10$ is the largest curvature, or the fast coordinate diverges. The best fixed step is $2/(L+\mu)=2/11\approx0.182$ (with smallest curvature $\mu=1$), giving rate $(L-\mu)/(L+\mu)=9/11$ and 71 steps. The choice $\eta=1/L=0.1$ kills coordinate 2 immediately but leaves $0.9^k$ on coordinate 1, taking 132 steps.`
        ],
        result: String.raw`Any local minimum of a convex problem is global, so first-order methods cannot get trapped. Here 86 steps suffice at $\eta=0.15$, and the speed is set by the condition number $\kappa=L/\mu=10$ rather than by the dimension. Preconditioning or feature scaling reduces $\kappa$ and hence iteration counts.`
      },
      {
        tag: "Real world · portfolio risk",
        title: "Certify a minimum-variance portfolio without running a solver",
        problem: String.raw`A risk team has three uncorrelated assets with variances $0.04$, $0.09$ and $0.16$ and must choose fully invested weights $w$ with $\mathbf 1^\top w=1$ (shorting allowed) to minimize variance. A candidate is $w=(0.590,\,0.262,\,0.148)$. Show that it is globally optimal using only the gradient, and quantify the gain over equal weights.`,
        steps: [
          String.raw`The objective $f(w)=w^\top\Sigma w$ with $\Sigma=\operatorname{diag}(0.04,0.09,0.16)$ is convex, and the feasible set is an affine plane, hence convex. For convex differentiable $f$ the tangent lower bound holds: $f(y)\ge f(w)+\nabla f(w)^\top(y-w)$ for all $y$.`,
          String.raw`Compute the gradient at the candidate: $\nabla f=2\Sigma w=(2\cdot0.04\cdot0.590,\ 2\cdot0.09\cdot0.262,\ 2\cdot0.16\cdot0.148)\approx(0.0472,\,0.0472,\,0.0472)$. All three components are equal.`,
          String.raw`For any other feasible $y$, $y-w$ sums to zero, so $\nabla f^\top(y-w)=0.0472\cdot\mathbf 1^\top(y-w)=0$. The lower bound then says $f(y)\ge f(w)$. This is a complete proof of global optimality, and it also shows the minimizer is unique because $\Sigma\succ0$ makes $f$ strictly convex.`,
          String.raw`The closed form agrees: weights proportional to $1/\sigma_i^2=(25,\,11.1,\,6.25)$ normalized by their sum $42.36$ give $(0.590,0.262,0.148)$ and minimum variance $1/42.36\approx0.02361$, a volatility of $15.4\%$.`,
          String.raw`Equal weights have variance $(0.04+0.09+0.16)/9\approx0.03222$, or $17.95\%$ volatility. The optimum cuts variance by $27\%$.`
        ],
        result: "The candidate is the unique global minimizer, with variance $0.0236$ (volatility 15.4%) against $0.0322$ for equal weights. The key insight is operational: for a convex problem, a point with a zero gradient along the feasible directions is a certificate, so production systems can verify optimizer output cheaply without trusting the solver."
      }
    ],
    takeaway: "Plain convexity does not ensure a unique or attained minimum. A boundary solution need not have zero gradient, and an open feasible set can exclude the best limit.",
    practice: [
      {
        tag: "Real world · ML engineering",
        title: "Separable data: convex loss, no minimizer",
        question: String.raw`A one-weight logistic model has two training points, $x=-1$ with $y=-1$ and $x=1$ with $y=1$, no intercept. The loss is $L(w)=2\ln(1+e^{-w})$. Is it convex? Does it attain a minimum? Add the penalty $\tfrac{\lambda}{2}w^2$ with $\lambda=0.1$ and find the new minimizer.`,
        hint: String.raw`Look at what $L$ does as $w\to\infty$. For the penalized version set the derivative $-2\sigma(-w)+\lambda w$ to zero and solve numerically.`,
        answer: [
          String.raw`$L''(w)=2\sigma(w)\sigma(-w)>0$, so $L$ is strictly convex. Yet $L$ is strictly decreasing and tends to 0 without reaching it: $L(1)=0.627$, $L(2)=0.254$, $L(5)=0.0134$, $L(10)\approx9\times10^{-5}$. The infimum is not attained.`,
          "Convexity guarantees that a local minimum is global when one exists. It does not guarantee existence. With separable data, gradient descent keeps growing the weight (logarithmically in the number of steps) and the model becomes arbitrarily confident.",
          String.raw`Add the ridge term. The stationarity condition $-2/(1+e^{w})+0.1\,w=0$ has the unique solution $w\approx2.128$, with penalized value $0.2250+0.2264=0.4514$. Strong convexity (from the penalty) guarantees existence and uniqueness.`,
          "Practical consequence: in separable or nearly separable problems (rare classes, many features), regularization, early stopping or a weight cap is required, and unregularized coefficients should not be interpreted as estimates."
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Which of many minimizers does gradient descent pick?",
        question: String.raw`Minimize $f(x)=\tfrac12(x_1+x_2-2)^2$, an underdetermined least-squares problem. Describe the solution set, say whether $f$ is strictly convex, and find where gradient descent ends when started at $(0,0)$ and when started at $(3,0)$. Explain the pattern.`,
        hint: "Compute the gradient and notice which direction every update lies in.",
        answer: [
          String.raw`$f=0$ exactly on the line $x_1+x_2=2$, so every point of the line is a global minimizer. The Hessian is $\begin{pmatrix}1&1\\1&1\end{pmatrix}$ with eigenvalues 2 and 0, so $f$ is convex but not strictly convex, and uniqueness fails (if strictly convex, two minimizers would have a strictly better midpoint).`,
          String.raw`The gradient is $(x_1+x_2-2)\,(1,1)$, always a multiple of $(1,1)$. So gradient descent only moves along $(1,1)$ and the final point is $x_0+c(1,1)$ for some $c$ with sum $x_{0,1}+x_{0,2}+2c=2$.`,
          "From $(0,0)$: $2c=2$, $c=1$, giving $(1,1)$, which is the minimum-norm solution. From $(3,0)$: $3+2c=2$, $c=-0.5$, giving $(2.5,-0.5)$, the projection of the start point onto the solution line.",
          "General pattern: gradient descent on least squares from $x_0$ converges to the closest solution to $x_0$. Starting from zero yields the minimum-norm interpolant $A^+b$. This implicit bias is one reason overparameterized models can generalize, and it disappears if you start from a random large initialization or use a non-Euclidean optimizer."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "A nonconvex loss with no bad local minima",
        question: "The loss of a tiny two-layer linear network fitting a target of 1 is $f(a,b)=(ab-1)^2$. Find all critical points and classify them. Show that $f$ is not convex even though gradient descent will not get stuck at a spurious local minimum. What does this say about the claim \"convex means easy, nonconvex means hard\"?",
        hint: "Set both partial derivatives to zero, then evaluate the Hessian at the origin and look at the segment between two global minima.",
        answer: [
          String.raw`$\partial_af=2(ab-1)b$ and $\partial_bf=2(ab-1)a$. Both vanish when $ab=1$ (loss 0, the global minima) or when $a=b=0$.`,
          String.raw`The Hessian is $\begin{pmatrix}2b^2&4ab-2\\4ab-2&2a^2\end{pmatrix}$. At the origin it is $\begin{pmatrix}0&-2\\-2&0\end{pmatrix}$ with eigenvalues $\pm2$: a saddle with $f=1$. On the hyperbola $ab=1$ it is $\begin{pmatrix}2b^2&2\\2&2a^2\end{pmatrix}$, positive semidefinite with one zero eigenvalue (the valley direction).`,
          "Nonconvexity: $(1,1)$ and $(-1,-1)$ are both global minimizers with $f=0$, but the midpoint $(0,0)$ has $f=1>0$. The set of minimizers of a convex function is convex, and this set (two branches of a hyperbola) is not.",
          "Every critical point is either a global minimum or a strict saddle, so gradient descent with a little noise escapes the saddle and reaches a global minimum. The same benign structure is known for matrix factorization and deep linear networks.",
          "So convexity is sufficient but not necessary for easy optimization. The relevant properties are the absence of spurious local minima and a tractable saddle structure, and these are exactly the properties people try to establish (or empirically observe) for neural networks."
        ]
      }
    ]
  },
  "c:lagrange-multipliers": {
    intro: "An equality constraint restricts motion to a surface, so an optimum can have a nonzero objective gradient. At a regular constrained optimum the objective gradient is a linear combination of constraint gradients. Introduce coefficients called Lagrange multipliers and solve for them alongside the variables.",
    formula: String.raw`\mathcal L(x,\lambda)=f(x)+\lambda^\top h(x),\qquad \nabla_x\mathcal L=0,\quad h(x)=0\quad\text{when constraint gradients are independent}.`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Minimum-variance portfolio by Lagrange multipliers, and what the multiplier means",
        problem: String.raw`Three assets have covariance matrix $\Sigma=\begin{pmatrix}0.04&0.01&0\\0.01&0.09&0.02\\0&0.02&0.16\end{pmatrix}$. Minimize $\tfrac12w^\top\Sigma w$ subject to $\mathbf 1^\top w=1$ (shorting allowed). Find the weights and volatility, then interpret the multiplier and equal marginal risks.`,
        steps: [
          String.raw`Form $\mathcal L=\tfrac12w^\top\Sigma w+\lambda(\mathbf 1^\top w-1)$. Stationarity in $w$ gives $\Sigma w+\lambda\mathbf 1=0$, so $w=-\lambda\Sigma^{-1}\mathbf 1$. The problem is convex ($\Sigma\succ0$) with a linear constraint, so this stationary point is the global minimum.`,
          String.raw`Solve $\Sigma z=\mathbf 1$ to get $z\approx(23.16,\,7.353,\,5.331)$, whose sum is $\mathbf 1^\top\Sigma^{-1}\mathbf 1\approx35.85$. Check one row: $0.04(23.16)+0.01(7.353)=0.9265+0.0735=1$.`,
          String.raw`The constraint $\mathbf 1^\top w=1$ gives $-\lambda\cdot35.85=1$, so $\lambda\approx-0.02790$, and $$w=\frac{\Sigma^{-1}\mathbf 1}{\mathbf 1^\top\Sigma^{-1}\mathbf 1}\approx(0.646,\ 0.205,\ 0.149).$$`,
          String.raw`The minimum variance is $w^\top\Sigma w=-\lambda\,\mathbf 1^\top w=-\lambda=1/35.85\approx0.02790$, a volatility of $16.7\%$. Each asset's volatility ($20\%$, $30\%$, $40\%$) is larger than this, a diversification benefit.`,
          String.raw`Interpretation of the stationarity condition: $(\Sigma w)_i=-\lambda=0.0279$ for every $i$. The marginal contribution of each asset to risk is equal; if one were higher, moving money out of it would reduce variance.`,
          String.raw`The multiplier is a shadow price. If the budget were $b$ instead of 1, scaling gives $\tfrac12\sigma^2_{\min}b^2$, whose derivative at $b=1$ is $0.0279=-\lambda$.`
        ],
        result: String.raw`Weights $(0.646,\,0.205,\,0.149)$, variance $0.0279$, volatility $16.7\%$. The multiplier equals minus the minimum variance and prices the budget constraint. The condition "equal marginal risk contributions" is the intuition interviewers want, and it also shows why a long-only version needs inequality (KKT) conditions.`
      },
      {
        tag: "Real world · statistical modeling",
        title: "The maximum-entropy loaded die: why exponential families (and softmax) appear",
        problem: "A die is known only to have long-run average 4.5 (a fair die gives 3.5). Among all distributions on faces 1 to 6 with mean 4.5, which is the least committal, meaning the one with maximum entropy? Compute its probabilities and entropy and explain the link to softmax with a temperature.",
        steps: [
          String.raw`Maximize $H(p)=-\sum_ip_i\ln p_i$ subject to $\sum_ip_i=1$ and $\sum_iip_i=4.5$. The Lagrangian is $H+\alpha(\sum p_i-1)+\beta(\sum ip_i-4.5)$.`,
          String.raw`Stationarity: $-\ln p_i-1+\alpha+\beta i=0$, so $p_i=e^{\alpha-1}e^{\beta i}$. Normalizing, $p_i=e^{\beta i}/Z(\beta)$ with $Z=\sum_je^{\beta j}$. Entropy is strictly concave and the constraints are linear, so this stationary point is the unique maximizer.`,
          String.raw`Only $\beta$ remains. The mean $\sum ip_i(\beta)$ increases strictly with $\beta$ (its derivative is the variance), so a one-dimensional root finder works. Solving mean $=4.5$ gives $\beta\approx0.3710$ (so $e^\beta\approx1.449$).`,
          String.raw`The probabilities are $p\approx(0.0544,\,0.0788,\,0.1142,\,0.1654,\,0.2398,\,0.3475)$. Check: the mean is 4.5 and the sum is 1. Each face is $1.449$ times as likely as the one below it, a geometric tilt.`,
          String.raw`The entropy is $1.6136$ nats, compared with $\ln6=1.7918$ for the fair die. The constraint costs $0.178$ nats, the least information consistent with the stated mean.`,
          String.raw`This is exactly a softmax over the scores $s_i=i$ with inverse temperature $\beta$: $p_i=\operatorname{softmax}(\beta s)_i$. Maximum entropy under moment constraints always gives an exponential family, which is why softmax and logistic regression are the natural models for categorical outputs.`
        ],
        result: String.raw`The maximum-entropy distribution is $p_i\propto e^{0.371\,i}$, with entropy 1.614 nats. It adds no assumption beyond the mean. The same derivation explains Boltzmann distributions in physics and the softmax output layer in neural networks, where $\beta$ plays the role of the inverse temperature.`
      }
    ],
    takeaway: "Stationarity produces candidates, not a classification. Check endpoints, inequalities, and points where constraint gradients fail to be independent if they are relevant.",
    practice: [
      {
        tag: "Real world · resource allocation",
        title: "Split a fixed server budget to minimize total latency",
        question: "Three services have latency $c_i/x_i$ when given $x_i$ units of capacity, with $c=(1,4,9)$. The total capacity is 12 units. Find the allocation minimizing total latency, the multiplier, and the benefit of one more unit of capacity. Verify the benefit with a closed form.",
        hint: String.raw`Stationarity of $\sum c_i/x_i+\lambda(\sum x_i-12)$ gives $-c_i/x_i^2+\lambda=0$.`,
        answer: [
          String.raw`From $\lambda=c_i/x_i^2$ we get $x_i=\sqrt{c_i/\lambda}\propto\sqrt{c_i}$. With $\sqrt c=(1,2,3)$ and total 12, $x=(2,4,6)$.`,
          String.raw`The latency is $1/2+4/4+9/6=0.5+1+1.5=3$. The multiplier is $\lambda=c_i/x_i^2=0.25$ for each service (all three agree, as they must).`,
          String.raw`Minimum latency as a function of the budget $B$ is $(\sum\sqrt{c_i})^2/B=36/B$ (by Cauchy-Schwarz, or by redoing the calculation). So at $B=12$ it equals 3, and $\mathrm d/\mathrm dB(36/B)=-36/B^2=-0.25$, matching $-\lambda$. One extra unit of capacity reduces latency by about $0.25$ (exactly $36/13-3\approx-0.231$ since the marginal value declines).`,
          "Interpretation: allocation proportional to the square root of the load, not proportional to the load. This is the classic square-root staffing rule and it equalizes marginal latency benefit across services."
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "PCA as a constrained optimization",
        question: String.raw`Maximize the variance $x^\top Ax$ of a projection onto a unit vector, with $\|x\|=1$ and $A=\begin{pmatrix}2&1\\1&3\end{pmatrix}$. Use Lagrange multipliers to find the stationary points, their values, and say which is the maximizer. Why do the other critical points not matter?`,
        hint: String.raw`The gradient of $x^\top Ax-\lambda(x^\top x-1)$ is $2Ax-2\lambda x$.`,
        answer: [
          String.raw`Stationarity gives $Ax=\lambda x$: critical points are the unit eigenvectors of $A$, and the objective there is $x^\top Ax=\lambda\|x\|^2=\lambda$. The multiplier is the eigenvalue.`,
          String.raw`The eigenvalues satisfy $\lambda^2-5\lambda+5=0$, so $\lambda=(5\pm\sqrt5)/2\approx3.618$ and $1.382$. The corresponding unit eigenvectors are about $(0.526,\,0.851)$ and $(-0.851,\,0.526)$ (up to sign).`,
          "The maximizer is the top eigenvector, with variance $3.618$. The other critical point is the minimizer (value $1.382$). Because the unit circle is compact, the maximum exists, so comparing critical-point values is enough.",
          "Trap: this problem is not convex (maximizing a convex function over a sphere), so stationarity alone proves nothing and there is no simple duality-based certificate. Yet every critical point other than the top and bottom eigenvectors is a saddle when eigenvalues are distinct, so power iteration still converges. With repeated top eigenvalues the maximizer is not unique."
        ]
      },
      {
        tag: "Interview · quant trading",
        title: "Kelly allocation across mutually exclusive outcomes",
        question: "A race has three mutually exclusive outcomes with true probabilities $p=(0.5,0.3,0.2)$ and decimal payout odds $o=(2.5,4,6)$ (a unit bet on outcome $i$ returns $o_i$ if it wins). You must split all your wealth across the three outcomes. Maximize the expected log growth. What fractions do you bet, what is the growth rate, and why do the odds not affect the answer?",
        hint: String.raw`Maximize $\sum_ip_i\ln(o_ib_i)$ subject to $\sum_ib_i=1$ and use Lagrange multipliers.`,
        answer: [
          String.raw`The objective is concave in $b$. Stationarity: $p_i/b_i=\lambda$. Multiply by $b_i$ and sum to get $\lambda=1$, so $b_i=p_i$: bet $(0.5,0.3,0.2)$.`,
          String.raw`The odds enter the objective only through the additive constant $\sum p_i\ln o_i$, which does not depend on $b$, so they do not move the maximizer. Growth: $\sum p_i\ln(o_ip_i)=0.5\ln1.25+0.3\ln1.2+0.2\ln1.2\approx0.2027$ nats per round (wealth multiplied by about $e^{0.2027}=1.225$).`,
          String.raw`Comparison: equal bets $(1/3,1/3,1/3)$ give $0.1338$; betting $(0.6,0.2,0.2)$ gives $0.1723$. Both are lower, as concavity says. Note also that going all-in on the highest-edge outcome (outcome 1, expected return $1.25$) gives $-\infty$ log growth, because an unlikely outcome ruins you.`,
          String.raw`Caveat: the "bet everything" structure holds here because all outcomes are favorable ($p_io_i>1$ and $\sum1/o_i\approx0.82<1$). With a cash option and typical bookmaker margins, the optimum skips outcomes without an edge, which requires KKT inequality conditions.`
        ]
      },
      {
        tag: "Interview · optimization theory",
        title: "When Lagrange multipliers fail: a cusp",
        question: String.raw`Minimize $f(x,y)=x$ subject to $h(x,y)=y^2-x^3=0$. Find the minimizer directly, then show that no multiplier $\lambda$ satisfies $\nabla f=-\lambda\nabla h$ there. What condition was violated, and how should you detect the problem in practice?`,
        hint: String.raw`Which points satisfy $y^2=x^3$? Evaluate $\nabla h$ at the minimizer.`,
        answer: [
          String.raw`The constraint forces $x^3=y^2\ge0$, so $x\ge0$ and the smallest feasible $x$ is 0, attained only at the origin. The minimizer is $(0,0)$ with $f=0$.`,
          String.raw`Here $\nabla f=(1,0)$ and $\nabla h=(-3x^2,\,2y)=(0,0)$ at the origin. The equation $(1,0)=-\lambda(0,0)$ has no solution, so the stationarity condition cannot hold at the true minimizer.`,
          "The theorem requires a constraint qualification: the constraint gradients must be linearly independent at the point (LICQ). At the cusp the gradient vanishes and the feasible set is not a smooth manifold, so the tangent cone is not captured by the linearization.",
          String.raw`A solver using the Lagrangian would never certify this optimum. In practice, check the rank of the constraint Jacobian at candidate points, reformulate the constraint (for example, parameterize the curve), or use the Fritz John form, which allows a multiplier on the objective itself: $\mu_0\nabla f+\lambda\nabla h=0$ with $\mu_0=0$ here.`
        ]
      }
    ]
  },
  "c:kkt-conditions": {
    intro: "Karush–Kuhn–Tucker conditions extend Lagrange multipliers to inequalities. For minimization, write each inequality as a function less than or equal to zero and give it a nonnegative multiplier. An inactive constraint has slack and therefore contributes nothing to stationarity.",
    formula: String.raw`\mathcal L=f+\lambda^\top g+\nu^\top h,\qquad \nabla_x\mathcal L=0,\quad g_i\le0,\quad h=0,\quad \lambda_i\ge0,\quad \lambda_i g_i=0.`,
    visual: {kind:"flow",steps:["Write inequalities as g ≤ 0","Mark tight bounds","Set inactive multipliers to zero","Solve stationarity and check signs"],caption:"For a convex problem, a feasible stationary candidate with valid multipliers is a global solution."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Derive sparsemax by projecting onto the simplex with KKT",
        problem: String.raw`Attention logits are $v=(1.2,\,0.5,\,-0.3)$. Instead of softmax, a model uses the Euclidean projection onto the probability simplex: minimize $\tfrac12\|x-v\|^2$ subject to $x\ge0$ and $\mathbf 1^\top x=1$ (the sparsemax rule). Derive the solution from the KKT conditions and compute it.`,
        steps: [
          String.raw`Write $\mathcal L=\tfrac12\|x-v\|^2+\tau(\mathbf 1^\top x-1)-\mu^\top x$ with $\mu\ge0$. The problem is strongly convex with linear constraints, so KKT is necessary and sufficient and the solution is unique.`,
          String.raw`Stationarity: $x_i-v_i+\tau-\mu_i=0$, so $x_i=v_i-\tau+\mu_i$. Complementary slackness says $\mu_ix_i=0$. If $x_i>0$ then $\mu_i=0$ and $x_i=v_i-\tau$. If $x_i=0$ then $\mu_i=\tau-v_i\ge0$, which requires $v_i\le\tau$. Together: $x_i=\max(v_i-\tau,0)$.`,
          String.raw`The threshold $\tau$ is fixed by $\sum_i\max(v_i-\tau,0)=1$. The left side is continuous, piecewise linear and decreasing in $\tau$, so a unique root exists. Guess a support and verify.`,
          String.raw`Support $\{1,2\}$: $(1.2-\tau)+(0.5-\tau)=1$ gives $\tau=0.35$. Then $x_1=0.85$ and $x_2=0.15$ are positive, and $v_3-\tau=-0.65<0$ confirms $x_3=0$. The multiplier is $\mu_3=\tau-v_3=0.65\ge0$. All KKT conditions hold.`,
          String.raw`Other supports fail: support $\{1\}$ gives $\tau=0.2$ and $x_2=0.3>0$, a contradiction; support $\{1,2,3\}$ gives $\tau=0.133$ and $x_3=-0.433<0$. So $x=(0.85,\,0.15,\,0)$ is the unique answer.`,
          String.raw`Compare with softmax: $e^{v}=(3.320,\,1.649,\,0.741)$, which normalizes to $(0.581,\,0.289,\,0.130)$, dense by construction. Sparsemax assigns exactly zero weight to the third entry, so those positions receive no attention.`
        ],
        result: String.raw`The sparsemax output is $(0.85,\,0.15,\,0)$ with threshold $\tau=0.35$. KKT produced the closed form $x=\max(v-\tau,0)$, the multipliers identify which coordinates are clipped to zero, and the threshold is found by a sort and a cumulative sum in $O(n\log n)$. The same projection is used for simplex-constrained mixture weights and portfolio weights.`
      },
      {
        tag: "Real world · communications",
        title: "Water-filling: allocate transmit power across noisy channels",
        problem: String.raw`A transmitter splits total power $P=2$ over three parallel channels with noise levels $\alpha=(0.5,\,1,\,2)$ to maximize total capacity $\sum\ln(\alpha_i+x_i)$ with $x_i\ge0$ and $\sum x_i=P$ (up to constants, the Gaussian channel capacity). Use KKT to find the allocation and explain which channel is switched off.`,
        steps: [
          String.raw`Minimize $-\sum\ln(\alpha_i+x_i)$, which is convex, subject to the linear constraints. Use the Lagrangian $-\sum\ln(\alpha_i+x_i)+\nu(\sum x_i-P)-\sum\mu_ix_i$ with $\mu\ge0$.`,
          String.raw`Stationarity: $-1/(\alpha_i+x_i)+\nu-\mu_i=0$. For an active channel ($x_i>0$) slackness forces $\mu_i=0$, so $\alpha_i+x_i=1/\nu$: the level $1/\nu$ is a common "water level" and $x_i=1/\nu-\alpha_i$. For an off channel, $x_i=0$ and $\mu_i=\nu-1/\alpha_i\ge0$ requires $\alpha_i\ge1/\nu$.`,
          String.raw`So $x_i=\max(L-\alpha_i,0)$ with $L=1/\nu$ determined by $\sum x_i=P$. Try all three channels: $L=(2+3.5)/3=1.833$, but then $x_3=1.833-2<0$, a contradiction.`,
          String.raw`Try channels 1 and 2: $L=(2+0.5+1)/2=1.75$, giving $x=(1.25,\,0.75,\,0)$. Check channel 3: $\alpha_3=2\ge L=1.75$, so it stays off, and its multiplier is $\mu_3=\nu-1/\alpha_3=0.5714-0.5=0.0714\ge0$.`,
          String.raw`Sanity check: the allocation sums to 2, each active channel satisfies $\alpha_i+x_i=1.75$, and the multiplier on the budget is $\nu=0.571$, the marginal capacity per unit of extra power.`
        ],
        result: String.raw`Allocate $(1.25,\,0.75,\,0)$: pour power into the quietest channels until they reach a common water level $1.75$, and give nothing to channel 3, whose noise floor of 2 sits above the water. The multiplier $\mu_3>0$ certifies that adding power to the noisy channel would be less valuable than keeping it with the others.`
      }
    ],
    takeaway: "An inactive bound must have multiplier zero, but the reverse is false: a tight bound may have multiplier zero. KKT necessity generally needs a constraint qualification.",
    practice: [
      {
        tag: "Real world · SVM",
        title: "Read the support vectors off a soft-margin SVM using KKT",
        question: "A trained soft-margin SVM has $w=(2,-1)$, $b=0.5$ and penalty $C$. For each point, decide whether its dual variable is $0$, strictly between $0$ and $C$, or equal to $C$: A $(1,1)$ with $y=+1$; B $(0,0.5)$ with $y=+1$; C $(0.25,0)$ with $y=+1$; D $(-1,0)$ with $y=-1$; E $(1,3)$ with $y=-1$; F $(2,5)$ with $y=+1$. Which points could be deleted without changing the solution?",
        hint: String.raw`Compute the margin $m_i=y_i(w^\top x_i+b)$. KKT: $\alpha_i=0\Rightarrow m_i\ge1$; $0<\alpha_i<C\Rightarrow m_i=1$; $\alpha_i=C\Rightarrow m_i\le1$.`,
        answer: [
          String.raw`Scores $f=w^\top x+b$ and margins: A: $f=1.5$, $m=1.5$. B: $f=0$, $m=0$. C: $f=1$, $m=1$. D: $f=-1.5$, $m=1.5$. E: $f=-0.5$, $m=0.5$. F: $f=-0.5$, $m=-0.5$.`,
          String.raw`A and D have $m>1$, outside the margin, so $\alpha=0$. C has $m=1$ exactly, so it sits on the margin with $0<\alpha<C$ (a free support vector).`,
          String.raw`B, E and F have $m<1$, so $\alpha=C$ (bounded support vectors). B lies on the decision boundary, E is correctly classified but inside the margin, and F is misclassified ($m<0$).`,
          String.raw`Points A and D can be deleted with no change to the solution, because they have $\alpha=0$ and do not appear in $w=\sum\alpha_iy_ix_i$. The geometric margin is $1/\|w\|=1/\sqrt5\approx0.447$.`,
          String.raw`Trap: the number of support vectors counts every point with a positive dual variable, including those with $\alpha=C$. A model with many bounded support vectors is a sign that $C$ is too small or the classes overlap heavily, and it makes prediction slow.`
        ]
      },
      {
        tag: "Real world · portfolio optimization",
        title: "Why a long-only optimizer drops an asset: read the multiplier",
        question: String.raw`Three assets have covariance $\Sigma=\begin{pmatrix}0.04&0.054&0\\0.054&0.09&0\\0&0&0.16\end{pmatrix}$ (assets 1 and 2 have correlation 0.9). Without sign limits the minimum-variance weights are $(1.370,-0.533,0.163)$. With $w\ge0$ and $\mathbf 1^\top w=1$, show using KKT that the answer is $(0.8,0,0.2)$ and interpret the multiplier for asset 2.`,
        hint: String.raw`Guess that asset 2 is at zero, solve the two-asset problem, then check the sign of the multiplier $\mu_2=(\Sigma w)_2+\nu$.`,
        answer: [
          String.raw`Use $\mathcal L=\tfrac12w^\top\Sigma w+\nu(\mathbf 1^\top w-1)-\mu^\top w$: stationarity $(\Sigma w)_i+\nu-\mu_i=0$. Assume $w_2=0$ and solve assets 1 and 3: $w\propto\Sigma^{-1}\mathbf 1=(25,\,6.25)$, so $w=(0.8,0.2)$ and variance $0.04(0.64)+0.16(0.04)=0.032$.`,
          String.raw`The gradient at $w=(0.8,0,0.2)$ is $\Sigma w=(0.032,\,0.0432,\,0.032)$. For the active assets $\mu_1=\mu_3=0$ gives $\nu=-0.032$.`,
          String.raw`For asset 2: $\mu_2=(\Sigma w)_2+\nu=0.0432-0.032=0.0112\ge0$. The sign is right, so all KKT conditions hold, and by convexity this is the global optimum (a numerical solver returns the same weights).`,
          String.raw`Interpretation: adding a small amount of asset 2 would raise risk, because its marginal contribution $0.0432$ exceeds the common marginal level $0.032$ of the held assets. It is too correlated with asset 1 (0.9) and more volatile, so it is dominated. The multiplier $0.0112$ is the rate at which the objective $\tfrac12\text{variance}$ would worsen per unit of forced weight.`
        ]
      },
      {
        tag: "Interview · optimization theory",
        title: "KKT points that are not minima",
        question: String.raw`Consider $\min f(x)=-x^2$ on $[-1,2]$. Write the constraints as $g_1=-1-x\le0$ and $g_2=x-2\le0$. Find every KKT point with its multipliers and objective value. Which are global minima? What does this tell you about the sufficiency of KKT?`,
        hint: String.raw`Stationarity is $-2x-\mu_1+\mu_2=0$. Enumerate which constraints are active.`,
        answer: [
          String.raw`Both inactive: $\mu_1=\mu_2=0$ and $-2x=0$, so $x=0$. It is feasible, all multipliers are $\ge0$, so it is a KKT point with $f=0$.`,
          String.raw`Only $g_2$ active ($x=2$): $-4+\mu_2=0$ gives $\mu_2=4\ge0$. KKT point with $f=-4$.`,
          String.raw`Only $g_1$ active ($x=-1$): $2-\mu_1=0$ gives $\mu_1=2\ge0$. KKT point with $f=-1$.`,
          "So there are three KKT points, with values $0,-4,-1$. Only $x=2$ is the global minimum, $x=-1$ is a local (boundary) minimum and $x=0$ is actually the global maximum (second derivative $-2<0$). Both active constraints cannot hold together because they contradict each other.",
          "KKT conditions are necessary (under a constraint qualification, here satisfied since constraints are linear) but sufficient only for convex problems. Here $f$ is concave, so KKT points include maxima and local minima. For nonconvex problems one must also check second-order conditions or compare values."
        ]
      }
    ]
  },
  "c:duality-and-the-dual-problem": {
    intro: "The primal is the original constrained problem. Its Lagrangian combines the objective and weighted constraints. Minimizing that expression over the variables gives a lower bound for each admissible set of multipliers. The dual tries to make that lower bound as high as possible.",
    formula: String.raw`\max_{\lambda\ge0,\,\nu}\ q(\lambda,\nu),\qquad q(\lambda,\nu)=\inf_x\{f(x)+\lambda^\top g(x)+\nu^\top h(x)\}\le p^\star.`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Dual of minimum-norm interpolation and the gap certificate",
        problem: String.raw`Minimize $\tfrac12\|x\|^2$ subject to $Ax=b$ with $A=\begin{pmatrix}1&1&0\\0&1&1\end{pmatrix}$ and $b=(2,1)$. Derive the dual function, solve the dual, recover the primal solution, and use weak duality to bound the optimum when you only have a feasible point $x=(2,0,1)$.`,
        steps: [
          String.raw`The Lagrangian is $\tfrac12\|x\|^2+\nu^\top(Ax-b)$. Minimizing over $x$ (a convex quadratic) gives $x=-A^\top\nu$. Substituting, the dual function is $$q(\nu)=-\tfrac12\nu^\top AA^\top\nu-b^\top\nu.$$ It is concave in $\nu$ no matter what, and there are only 2 dual variables against 3 primal ones.`,
          String.raw`Here $AA^\top=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. Setting $\nabla q=0$ gives $AA^\top\nu=-b$, so $\nu^\star=-(1,0)$ because $\begin{pmatrix}2&1\\1&2\end{pmatrix}\begin{pmatrix}1\\0\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}$.`,
          String.raw`Recover $x^\star=-A^\top\nu^\star=A^\top(1,0)=(1,1,0)$. It is feasible ($Ax=(2,1)$), and its value is $\tfrac12\cdot2=1$. The dual value is $q(\nu^\star)=\tfrac12b^\top(AA^\top)^{-1}b=\tfrac12\cdot2=1$. The two values match, so strong duality holds (convex with linear constraints).`,
          String.raw`Weak duality: for any $\nu$, $q(\nu)\le p^\star$. Take $\nu=(-1,-1)$: $q=-\tfrac12(6)+3=0$, so $p^\star\ge0$. The feasible point $x=(2,0,1)$ has value $2.5$, so $p^\star\in[0,2.5]$ with a gap of 2.5.`,
          String.raw`Pairing $x^\star$ with $\nu^\star$ closes the gap to exactly 0, which is a proof of optimality. Solvers stop when the gap between a feasible primal and a feasible dual falls below a tolerance.`
        ],
        result: String.raw`The minimum norm solution is $x^\star=A^\top(AA^\top)^{-1}b=(1,1,0)$ with optimal value 1, and the dual certifies this. Duality gives both a lower bound at every step and a stopping rule. Because the dual lives in the number of constraints, it is cheap for wide problems (kernel regression and SVMs exploit this).`
      },
      {
        tag: "Real world · GPU capacity planning",
        title: "Read shadow prices from an LP dual",
        problem: String.raw`A platform schedules fine-tuning jobs ($x$) and inference batches ($y$), earning 3 and 5 revenue units each. Limits: at most 4 fine-tuning slots ($x\le4$), memory for at most 6 inference batches ($2y\le12$), and 18 GPU-hours with usage $3x+2y\le18$. Solve the plan, find the dual prices, and decide which resource to buy more of.`,
        steps: [
          String.raw`The primal is $\max3x+5y$ over the three constraints and $x,y\ge0$. Candidate vertex: the memory and GPU constraints active, $y=6$ and $3x+12=18$ giving $x=2$. Revenue is $6+30=36$. The slot constraint is slack ($2<4$).`,
          String.raw`Dual: minimize $4u_1+12u_2+18u_3$ with $u\ge0$ and $u_1+3u_3\ge3$, $2u_2+2u_3\ge5$ (one constraint per primal variable). Complementary slackness: $x>0$ makes the first dual constraint tight, $y>0$ makes the second tight, and the slack slot constraint forces $u_1=0$.`,
          "With $u_1=0$: $3u_3=3$ gives $u_3=1$, and $2u_2+2=5$ gives $u_2=1.5$. Dual objective: $0+12(1.5)+18(1)=36$, equal to the primal revenue, which certifies optimality.",
          "Meaning: one extra GPU-hour is worth 1 revenue unit, one extra memory unit is worth 1.5 and an extra slot is worth 0. Check by raising GPU hours to 19: $y=6$, $x=7/3$ and revenue $7+30=37$, an increase of exactly 1.",
          "The price is valid only locally. Raising GPU-hours beyond 24 makes $x=4$ bind, after which the slot limit becomes the bottleneck and the GPU price drops to 0."
        ],
        result: String.raw`Run $(x,y)=(2,6)$ for revenue 36. Duals $(0,\,1.5,\,1)$ say the best marginal investment is memory (1.5 units per unit), then GPU-hours (1 per hour), and never more slots. Shadow prices turn an LP solution into a purchasing and capacity-planning decision.`
      }
    ],
    takeaway: "Weak duality always gives the lower bound for minimization. Equality of optimal values, or strong duality, needs additional conditions; a matching feasible primal value certifies optimality.",
    practice: [
      {
        tag: "Interview · optimization theory",
        title: "Prove weak duality and use it to bound a problem",
        question: String.raw`Prove that $q(\lambda)\le f(x)$ for every feasible $x$ and every $\lambda\ge0$. Apply it to $\min x_1^2+x_2^2$ subject to $x_1+x_2\ge2$: compute $q(\lambda)$, evaluate $q(1)$, and combine it with the feasible point $(1.2,0.8)$ to bracket the optimal value.`,
        hint: String.raw`For feasible $x$, the penalty term $\lambda g(x)$ is $\le0$, and the infimum is at most the value at $x$.`,
        answer: [
          String.raw`Let $g(x)=2-x_1-x_2\le0$ be the constraint. For feasible $x$ and $\lambda\ge0$: $q(\lambda)=\inf_z\{f(z)+\lambda g(z)\}\le f(x)+\lambda g(x)\le f(x)$, because $\lambda g(x)\le0$. This holds with no convexity assumption.`,
          String.raw`Here $\mathcal L=x_1^2+x_2^2+\lambda(2-x_1-x_2)$ is minimized at $x_1=x_2=\lambda/2$, giving $q(\lambda)=\lambda^2/2+2\lambda-\lambda^2=2\lambda-\lambda^2/2$.`,
          String.raw`$q(1)=1.5$, so $p^\star\ge1.5$. The feasible point $(1.2,0.8)$ has value $1.44+0.64=2.08$, so $p^\star\in[1.5,\,2.08]$, a gap of at most $0.58$.`,
          String.raw`Maximizing $q$: $q'(\lambda)=2-\lambda=0$ gives $\lambda=2$ and $q=2$. The primal point $(1,1)$ is feasible with value 2, closing the gap, so $p^\star=2$. The multiplier $\lambda=2$ equals the sensitivity of the optimum to the right-hand side.`
        ]
      },
      {
        tag: "Real world · SVM",
        title: "Solve an SVM dual with a non-support vector",
        question: "A training set has $x_1=(2,2)$ with $y=+1$, $x_2=(0,0)$ with $y=-1$ and $x_3=(-1,-1)$ with $y=-1$. Write the hard-margin dual using the Gram matrix, solve it, and recover $w$, $b$, the margin, and confirm that point 3 is not a support vector.",
        hint: String.raw`The Gram matrix has $K_{22}=0$ and $K_{23}=0$. The constraint $\sum\alpha_iy_i=0$ gives $\alpha_1=\alpha_2+\alpha_3$.`,
        answer: [
          String.raw`The dual is $\max_\alpha\sum\alpha_i-\tfrac12\sum_{i,j}\alpha_i\alpha_jy_iy_jK_{ij}$ subject to $\alpha\ge0$ and $\alpha_1-\alpha_2-\alpha_3=0$. The Gram matrix is $K=\begin{pmatrix}8&0&-4\\0&0&0\\-4&0&2\end{pmatrix}$. Only inner products are needed, which is what allows kernels.`,
          String.raw`Try $\alpha_3=0$ and $\alpha_1=\alpha_2=a$. The objective is $2a-\tfrac12\cdot8a^2=2a-4a^2$, maximized at $a=1/4$ with value $0.25$.`,
          String.raw`Recover $w=\sum\alpha_iy_ix_i=0.25(2,2)-0.25(0,0)=(0.5,0.5)$. Use the support vector 1 on the margin: $b=y_1-w^\top x_1=1-2=-1$. The margin is $1/\|w\|=1/0.7071=\sqrt2\approx1.414$, and the primal value $\tfrac12\|w\|^2=0.25$ equals the dual value.`,
          String.raw`Check point 3: $f(x_3)=0.5(-1)+0.5(-1)-1=-2$, so $y_3f=2>1$. It is strictly outside the margin, so $\alpha_3=0$ is consistent with complementary slackness. A numerical optimizer agrees with $\alpha=(0.25,0.25,0)$.`
        ]
      },
      {
        tag: "Interview · optimization theory",
        title: "A duality gap in a frustrated triangle",
        question: String.raw`Let $W=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$ and minimize $x^\top Wx$ subject to $x_i^2=1$ (each $x_i=\pm1$). Compute the primal optimum. Derive the dual $\max\,-\mathbf 1^\top\nu$ subject to $W+\operatorname{diag}(\nu)\succeq0$, solve it, and explain the gap. How does this relate to max-cut?`,
        hint: String.raw`Note that $x^\top Wx=(\sum x_i)^2-3$. For the dual, symmetrize $\nu$ over the three assets and check the eigenvalues of $W+tI$.`,
        answer: [
          String.raw`$x^\top Wx=(\sum_ix_i)^2-\sum x_i^2=(\sum x_i)^2-3$. The sum of three signs is odd, so its square is at least 1, and $p^\star=1-3=-2$ (for example $x=(1,1,-1)$). Brute force over the eight sign vectors agrees.`,
          String.raw`The Lagrangian $x^\top Wx+\sum\nu_i(x_i^2-1)$ is bounded below in $x$ only when $W+\operatorname{diag}(\nu)\succeq0$, and then the infimum is $-\mathbf 1^\top\nu$. So $q(\nu)=-\mathbf 1^\top\nu$ on that set.`,
          String.raw`The feasible set and objective are invariant under permuting coordinates, and the PSD constraint is convex, so averaging a feasible $\nu$ over the permutations gives $\nu=t\mathbf 1$ with the same objective. Eigenvalues of $W+tI$ are $2+t$ and $t-1$ (twice), so we need $t\ge1$. The best is $t=1$: $q=-3$.`,
          String.raw`So $d^\star=-3<-2=p^\star$ and there is a duality gap of 1. The problem is nonconvex (equality constraints $x_i^2=1$ are not affine), so strong duality is not guaranteed.`,
          String.raw`The triangle is "frustrated": three pairwise-opposed spins cannot all disagree. With cut value $(3-\tfrac12x^\top Wx)/2$, the primal gives max-cut 2 and the dual gives the semidefinite bound $2.25$. This relaxation is the basis of the Goemans-Williamson algorithm.`
        ]
      }
    ]
  },
  "c:linear-and-quadratic-programming": {
    intro: "A linear program minimizes a linear objective with linear constraints. A quadratic program adds pairwise products and squares to the objective. It is convex when its symmetric quadratic matrix has no negative curvature, meaning all of its eigenvalues are nonnegative.",
    formula: String.raw`\min_x\ \tfrac12 x^\top Qx+c^\top x\quad\text{subject to }Ax\le b,\ Ex=d,\qquad Q\succeq0\ \text{for convexity};\quad Q=0\ \text{for an LP}.`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Least absolute deviations as a linear program",
        problem: String.raw`You need a robust constant prediction for the data $b=(1,2,3,10)$ that minimizes $\sum_i|x-b_i|$. Write it as a linear program, solve it, compare it with least squares, and say what happens if the outlier 10 becomes 100.`,
        steps: [
          String.raw`The absolute value is not linear, but it has an epigraph form. Introduce $t_i\ge|x-b_i|$, i.e. the two linear constraints $x-b_i\le t_i$ and $b_i-x\le t_i$, and minimize $\sum_it_i$. At the optimum each $t_i$ equals $|x-b_i|$, so the LP is equivalent.`,
          String.raw`The objective is piecewise linear in $x$ with kinks at the data points, and an LP attains its optimum at a vertex. So only $x\in\{1,2,3,10\}$ need testing.`,
          "Values: $x=1$: $0+1+2+9=12$. $x=2$: $1+0+1+8=10$. $x=3$: $2+1+0+7=10$. $x=10$: $9+8+7+0=24$. The optimum 10 is attained at both 2 and 3, hence on the whole segment $[2,3]$ (for example $x=2.5$ gives $1.5+0.5+0.5+7.5=10$).",
          "The slope check confirms this: for $2<x<3$ two points lie below and two above, so the slope of the objective is $2-2=0$. The solution set is the median interval.",
          "Least squares gives the mean $x=4$ with absolute deviation $3+2+1+6=12$ and is dragged toward the outlier. Replace 10 by 100: the median interval stays $[2,3]$, the mean becomes $26.5$."
        ],
        result: String.raw`The LAD fit is any $x\in[2,3]$ with total error 10, versus the mean $x=4$ with error 12. Being an LP, it solves with simplex or interior-point methods, and the solution has robustness to outliers (median-like behavior). Changing the weights on the two sides of the kink gives quantile regression, the same LP with a pinball loss.`
      },
      {
        tag: "Real world · portfolio risk",
        title: "Solve a Markowitz quadratic program with one KKT linear system",
        problem: String.raw`Three assets have expected returns $\mu=(5\%,8\%,14\%)$ and covariance $\Sigma=\begin{pmatrix}0.04&0.006&0.002\\0.006&0.09&0.012\\0.002&0.012&0.25\end{pmatrix}$. Find the minimum-variance fully invested portfolio with expected return exactly 8%, its volatility, and the price of the return constraint.`,
        steps: [
          String.raw`The problem is $\min\tfrac12w^\top\Sigma w$ subject to $\mathbf 1^\top w=1$ and $\mu^\top w=0.08$. The eigenvalues of $\Sigma$ are about $0.039,\,0.090,\,0.251$, all positive, so the QP is strictly convex.`,
          String.raw`With equality constraints only, KKT is a single linear system in $(w,\nu,\gamma)$: $\Sigma w+\nu\mathbf 1+\gamma\mu=0$, $\mathbf 1^\top w=1$, $\mu^\top w=0.08$. That is a $5\times5$ solve, with no iterations.`,
          String.raw`Solving gives $w\approx(0.454,\,0.319,\,0.227)$. Check the constraints: the weights sum to 1 and $0.05(0.454)+0.08(0.319)+0.14(0.227)=0.0227+0.0255+0.0318=0.080$.`,
          String.raw`The variance is $w^\top\Sigma w\approx0.03417$, so the volatility is $18.5\%$. The multipliers are $\nu\approx0.00223$ and $\gamma\approx-0.455$.`,
          String.raw`The return multiplier is a price: raising the target return from 8% to 9% (a re-solve) increases variance from $0.0342$ to $0.0465$. The first-order estimate $-2\gamma\,\Delta R=0.0091$ understates this because variance is quadratic in the target.`,
          String.raw`All weights are positive, so adding $w\ge0$ would not change the answer. If one were negative, the inequality constraints would turn the problem into an active-set or interior-point QP.`
        ],
        result: String.raw`The 8% target portfolio is about $(45\%,\,32\%,\,23\%)$ with 18.5% volatility. Equality-constrained QPs reduce to linear algebra, the multipliers price each constraint, and moving along the target return traces the efficient frontier.`
      }
    ],
    takeaway: "Linear constraints alone do not make an objective linear or convex. When using a convex solver, verify the quadratic matrix and your constraint signs.",
    practice: [
      {
        tag: "Real world · production planning",
        title: "Solve a small LP and read the prices",
        question: String.raw`A plant earns 5 per unit of product X and 4 per unit of product Y. Resource A allows $6x+4y\le24$, resource B allows $x+2y\le6$, demand imposes $y-x\le1$ and $y\le2$, with $x,y\ge0$. Find the optimum, which constraints bind, and the shadow price of each resource.`,
        hint: "An LP optimum sits at a vertex. Intersect the two most likely binding constraints, check the others, then solve for the dual prices from the objective gradient.",
        answer: [
          String.raw`Try resources A and B: $6x+4y=24$ and $x+2y=6$ give $x=3$, $y=1.5$. Check the rest: $y-x=-1.5\le1$ and $y=1.5\le2$. The point is feasible, with revenue $15+6=21$.`,
          "Prove optimality with prices: the objective gradient $(5,4)$ must be a nonnegative combination of the binding constraint normals: $u(6,4)+v(1,2)=(5,4)$. Solving gives $u=0.75$ and $v=0.5$, both nonnegative.",
          "Dual value: $24(0.75)+6(0.5)=18+3=21$, equal to the primal revenue, which certifies optimality. A further unit of resource A is worth $0.75$ and of resource B is worth $0.5$.",
          "The demand constraints are slack and have zero shadow price. The value of the prices holds only for small changes; larger changes alter which vertex is optimal."
        ]
      },
      {
        tag: "Real world · portfolio rebalancing",
        title: "A turnover budget as an LP",
        question: String.raw`The current weights are $w_0=(0.5,0.3,0.2)$ with expected returns $\mu=(6\%,8\%,12\%)$. Maximize expected return subject to $\mathbf 1^\top w=1$, $w\ge0$ and total turnover $\sum_i|w_i-w_{0,i}|\le0.2$. Formulate it as an LP, solve it, and interpret the dual price of the turnover limit.`,
        hint: String.raw`Introduce $t_i\ge|w_i-w_{0,i}|$. Think about which asset to sell and which to buy, and how many units of turnover each unit moved consumes.`,
        answer: [
          String.raw`Variables $w_i,t_i$; maximize $\mu^\top w$ subject to $t_i\ge w_i-w_{0,i}$, $t_i\ge w_{0,i}-w_i$, $\sum t_i\le0.2$, $\sum w_i=1$, $w\ge0$. Everything is linear.`,
          String.raw`Moving weight $\delta$ from asset $i$ to asset $j$ uses $2\delta$ of turnover and gains $\delta(\mu_j-\mu_i)$. The best trade sells the lowest return asset (1) and buys the highest (3). With $2\delta=0.2$ we get $\delta=0.1$.`,
          String.raw`The solution is $w=(0.4,0.3,0.3)$ with return $0.024+0.024+0.036=8.4\%$, against $7.8\%$ initially: a gain of $0.6$ percentage points. A solver gives the same vertex.`,
          String.raw`The dual price of the turnover constraint is $0.03$: each extra unit of turnover (that is, of $\sum|\Delta w|$) buys $0.03$ of return, because one unit of turnover moves $0.5$ units of weight across a $6\%$ return spread. If trading costs per unit of $|\Delta w|$ are below 3%, trading further is worthwhile. The price stays constant until asset 1 is exhausted (turnover $1.0$).`
        ]
      },
      {
        tag: "Interview · optimization theory",
        title: "An indefinite quadratic that is still a convex program",
        question: String.raw`Let $Q=\begin{pmatrix}1&2\\2&1\end{pmatrix}$, which has eigenvalues $3$ and $-1$. Consider $\min\tfrac12x^\top Qx$ subject to $x_1-x_2=1$. Is the problem convex and bounded? Find the minimizer. What goes wrong if the constraint becomes $x_1-x_2\le1$?`,
        hint: "Parameterize the feasible line as $x=(t+1,t)$ and look at the curvature in $t$.",
        answer: [
          "Without constraints the objective is unbounded below, because $Q$ has a negative eigenvalue ($-1$, direction $(1,-1)$). Convexity of a QP is really about the curvature on the feasible directions, not on the whole space.",
          String.raw`On the line $x=(t+1,t)$, $\tfrac12x^\top Qx=\tfrac12\bigl[(t+1)^2+4t(t+1)+t^2\bigr]=\tfrac12(6t^2+6t+1)$. Its curvature is $6>0$ (it equals $d^\top Qd$ for the feasible direction $d=(1,1)$), so the restricted problem is strictly convex.`,
          String.raw`The minimum is at $t=-1/2$, so $x=(0.5,-0.5)$ with value $\tfrac12(1.5-3+1)=-0.25$.`,
          String.raw`Replacing the equality by $x_1-x_2\le1$ makes the feasible region contain the direction $d=(-1,1)$ (it decreases $x_1-x_2$), and $d^\top Qd=1+1-4=-2<0$. Moving along $d$ drives the objective to $-\infty$, so the problem becomes unbounded.`,
          String.raw`General rule: with equality constraints $Ex=d$ and nullspace basis $Z$, the problem is convex when the reduced Hessian $Z^\top QZ\succeq0$. Solvers check this and report "unbounded" or "nonconvex" otherwise, a common source of confusing failures in quant code.`
        ]
      }
    ]
  },
  "c:regularisation-as-constrained-optimisation": {
    intro: "Regularisation discourages complex or large parameter choices. You can add a size penalty to the fit loss, or constrain the allowed size directly. The L1 size sums absolute coordinates; its feasible ball has axis-aligned corners where an optimal fit can leave some coordinates zero.",
    formula: String.raw`\min_w f(w)+\lambda\|w\|_1,\qquad \min_{\|w\|_1\le t} f(w),\qquad \|w\|_1=\sum_i|w_i|.`,
    visual: {kind:"plot",x:"weight x",y:"weight y",series:[{label:"L1 unit boundary",points:[[-1,0],[0,1],[1,0],[0,-1],[-1,0]]},{label:"Euclidean unit boundary",points:[[-1,0],[-0.7071,0.7071],[0,1],[0.7071,0.7071],[1,0],[0.7071,-0.7071],[0,-1],[-0.7071,-0.7071],[-1,0]]}],caption:"The L1 boundary has a sharp corner on each axis; the Euclidean boundary is smooth and only looks segmented because it is sampled."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Match a lasso penalty to a budget and compare it with ridge",
        problem: String.raw`With an orthonormal design the fit loss is $\tfrac12\|w-z\|^2$, where $z=(3,1)$ is the unregularized solution. Find the L1-constrained solution with budget $\|w\|_1\le1.5$ and the penalty $\lambda$ that gives it. Then find the ridge solution with $\|w\|_2\le1.5$ and its $\lambda$. Which one produces exact zeros?`,
        steps: [
          String.raw`For the penalized form $\tfrac12\|w-z\|^2+\lambda\|w\|_1$ the solution is soft thresholding, $w_i=\operatorname{sign}(z_i)(|z_i|-\lambda)_+$. For the constrained form we project $z$ onto the L1 ball, which is the same operation with the threshold chosen so that the size equals the budget.`,
          String.raw`Try both coordinates active: $(3-\tau)+(1-\tau)=1.5$ gives $\tau=1.25$, but then $1-\tau<0$, a contradiction. Try one coordinate: $3-\tau=1.5$ gives $\tau=1.5$, and $1-1.5<0$ confirms the second coordinate is zero. So $w=(1.5,0)$.`,
          String.raw`The matching penalty is $\lambda=\tau=1.5$. Check using the budget curve: the fit loss as a function of the budget is $\tfrac12[(3-t)^2+1]$ with slope $-(3-t)=-1.5$ at $t=1.5$, so the multiplier on the constraint equals $1.5$.`,
          String.raw`Ridge penalty: $\min\tfrac12\|w-z\|^2+\tfrac\lambda2\|w\|^2$ gives $w=z/(1+\lambda)$, a uniform shrink. To get $\|w\|_2=1.5$, with $\|z\|_2=\sqrt{10}=3.162$, we need $1+\lambda=3.162/1.5$, so $\lambda\approx1.108$ and $w\approx(1.423,\,0.474)$.`,
          "Geometry: the L1 ball has corners on the axes and the nearest point to $z$ lands on a corner, giving an exact zero. The L2 ball is smooth, so the nearest point is the radial projection and no coordinate is zeroed."
        ],
        result: String.raw`Constrained L1 gives $w=(1.5,0)$ with $\lambda=1.5$ and one exact zero, while the L2 ball gives $(1.42,0.47)$ with $\lambda\approx1.11$ and no zeros. The multiplier of the constraint is the price of the budget. This is the origin of sparsity for feature selection and of the corner geometry that interviewers sketch.`
      },
      {
        tag: "Real world · credit risk modeling",
        title: "Ridge as a Gaussian prior: set the penalty from prior and noise",
        problem: String.raw`A credit model fits $y\approx wx$ on three accounts: $x=(1,2,3)$ and $y=(1.1,1.9,3.2)$. Noise has standard deviation $\sigma=1$, and domain experts believe the slope is small, $w\sim\mathcal N(0,0.5^2)$. Compute the ordinary least squares slope, the ridge estimate implied by that prior, and the posterior spread of each.`,
        steps: [
          String.raw`OLS: $\hat w=\sum xy/\sum x^2$. We have $\sum xy=1.1+3.8+9.6=14.5$ and $\sum x^2=14$, so $\hat w=1.0357$. Its standard error is $\sigma/\sqrt{14}=0.267$.`,
          String.raw`The MAP estimate under noise variance $\sigma^2$ and prior variance $\tau^2$ minimizes $\tfrac1{2\sigma^2}\sum(y-wx)^2+\tfrac1{2\tau^2}w^2$. Multiply by $\sigma^2$: it is the ridge problem with $\tfrac\lambda2w^2$ and $\lambda=\sigma^2/\tau^2=1/0.25=4$.`,
          String.raw`Ridge: $\hat w_\lambda=\sum xy/(\sum x^2+\lambda)=14.5/18=0.8056$. The shrink factor is $14/18=0.778$.`,
          String.raw`The posterior is Gaussian with variance $\sigma^2/(\sum x^2+\lambda)=1/18$, a standard deviation of $0.236$ (versus $0.267$ for OLS): shrinkage reduces variance at the cost of bias toward 0.`,
          String.raw`Constrained view: the same estimate solves least squares under $|w|\le0.8056$, and the multiplier of that constraint equals $\lambda\hat w\approx3.22$ for the squared-error objective. As data accumulate, $\sum x^2\gg\lambda$ and the prior fades.`
        ],
        result: String.raw`The OLS slope is $1.036$ and the prior-implied ridge slope is $0.806$ with penalty $\lambda=\sigma^2/\tau^2=4$. This is how weight decay should be interpreted: a statement about prior scale relative to noise. Choosing $\lambda$ by cross-validation is an empirical way to learn that ratio.`
      }
    ],
    takeaway: "A penalized minimizer also minimizes the fit under a size cap equal to its own size. The mapping from penalty to cap need not be one-to-one, and L1 need not make every fitted model sparse.",
    practice: [
      {
        tag: "Real world · feature selection",
        title: "Where does the first feature enter the lasso path?",
        question: String.raw`A lasso with an orthonormal design has OLS coefficients $z=(5,-8,3)$ for three features, objective $\tfrac12\|y-Xw\|^2+\lambda\|w\|_1$. Give the coefficients at $\lambda=8,6,4,2$ and say which feature enters first. For a general (non-orthonormal) design, what is the smallest $\lambda$ giving $w=0$?`,
        hint: "Soft threshold each coefficient. For the general case, write the optimality condition at $w=0$.",
        answer: [
          String.raw`With orthonormal columns $X^\top y=z$ and the solution is $S_\lambda(z)$. At $\lambda=8$: $(0,0,0)$. At $\lambda=6$: $(0,-2,0)$. At $\lambda=4$: $(1,-4,0)$. At $\lambda=2$: $(3,-6,1)$.`,
          String.raw`Feature 2 enters first, at $\lambda=8$, because it has the largest absolute correlation with the response. Features enter in the order $|z|=8,5,3$ (features 2, 1, 3).`,
          String.raw`For a general design, $w=0$ is optimal iff $0\in-X^\top y+\lambda\,\partial\|0\|_1$, i.e. $\|X^\top y\|_\infty\le\lambda$. So $\lambda_{\max}=\|X^\top y\|_\infty$, and path algorithms start there and decrease $\lambda$.`,
          "Trap: the order of entry depends on feature scaling. Standardize columns first, otherwise a feature measured in large units is penalized less. With strongly correlated features the soft-threshold rule no longer applies coordinatewise and the path can have features entering and leaving."
        ]
      },
      {
        tag: "Interview · data science",
        title: "Duplicate features: ridge splits, lasso does not choose",
        question: String.raw`Two identical feature columns $x$ with $\|x\|^2=1$ and $x^\top y=2$ are used in $\tfrac12\|y-(w_1+w_2)x\|^2+\text{penalty}$. With penalty $\tfrac\lambda2(w_1^2+w_2^2)$ and with $\lambda(|w_1|+|w_2|)$ at $\lambda=1$, find the solutions. What does this reveal about uniqueness and the elastic net?`,
        hint: "Let $s=w_1+w_2$. For a given $s$, which split minimizes each penalty?",
        answer: [
          String.raw`Fit loss: $\tfrac12\|y\|^2-2s+\tfrac12s^2$ with $x^\top y=2$. It depends on the weights only through $s$.`,
          String.raw`Ridge: for fixed $s$, $w_1^2+w_2^2$ is smallest at the equal split $w_1=w_2=s/2$, giving penalty $\tfrac\lambda4s^2$. Then $s-2+\tfrac\lambda2s=0$ gives $s=2/(1+\lambda/2)=4/3$ and $w=(0.667,0.667)$: a unique solution that shares the weight.`,
          String.raw`Lasso: for same-sign weights, $|w_1|+|w_2|=|s|$ regardless of the split. The objective in $s$ is $-2s+\tfrac12s^2+\lambda s$, giving $s=2-\lambda=1$. Any $(a,1-a)$ with $a\in[0,1]$ is optimal, so the solution is not unique.`,
          String.raw`Reason: the L1 penalty is not strictly convex, so with collinear features the minimizer is a set, and solvers return an arbitrary corner. Adding $\tfrac{\lambda_2}2\|w\|^2$ (elastic net) restores strict convexity and spreads weight across correlated features, which is why it is preferred for correlated predictors such as one-hot encodings of overlapping categories.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "When penalized and constrained forms are not equivalent",
        question: String.raw`A model-selection problem has three candidate points on the loss-versus-size frontier: size 0 with loss 10, size 1 with loss 9, size 2 with loss 2. The constrained problem with budget 1 picks the middle point. Show that no penalty $\lambda$ in $\text{loss}+\lambda\,\text{size}$ selects it. What convexity condition guarantees equivalence in general, and where does it fail in practice?`,
        hint: String.raw`Write the penalized cost of each point as a function of $\lambda$ and see when the middle one is cheapest.`,
        answer: [
          String.raw`Penalized costs: size 0 costs $10$, size 1 costs $9+\lambda$, size 2 costs $2+2\lambda$. The middle point wins over the first when $9+\lambda\le10$, i.e. $\lambda\le1$, and over the third when $9+\lambda\le2+2\lambda$, i.e. $\lambda\ge7$. No $\lambda$ satisfies both.`,
          "The line joining the other two points has height $6$ at size 1, while the middle point has loss 9, above the line. So the middle point is not on the lower convex hull of the frontier, and penalization can only reach points on that hull.",
          "If the loss is convex and the size measure is convex, the frontier is convex and every frontier point is reached by some penalty (for points with a supporting multiplier under Slater's condition). That is the usual Lagrangian equivalence for ridge and lasso.",
          String.raw`It fails for best-subset selection (size is the count $\|w\|_0$, nonconvex), for neural network pruning and for nonconvex fit losses. There, constraint-based methods (iterative hard thresholding, magnitude pruning at fixed sparsity) can reach solutions that no penalty path contains. A fixed budget is also easier to deploy when a memory limit must be met.`
        ]
      }
    ]
  },
  "c:proximal-methods-and-soft-thresholding": {
    intro: "A proximal step balances getting close to an input point with paying a possibly nonsmooth penalty. In proximal gradient descent you first step along the smooth loss gradient, then apply the penalty's proximal map. For L1 regularisation the map is soft thresholding, which subtracts a fixed amount from each magnitude and stops at zero.",
    formula: String.raw`S_\tau(z)_i=\operatorname{sign}(z_i)\max(|z_i|-\tau,0),\qquad w^+=S_{\eta\lambda}(w-\eta\nabla f(w))\quad\text{(ISTA)}.`,
    visual: {kind:"plot",x:"input z",y:"soft-thresholded output",series:[{label:"Threshold 1",points:[[-3,-2],[-2,-1],[-1,0],[0,0],[1,0],[2,1],[3,2]]}],caption:"Inputs in the entire interval from negative one to one map to an exact zero."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Run ISTA on a small lasso problem and verify the solution",
        problem: String.raw`Minimize $\tfrac12\|Aw-b\|^2+\lambda\|w\|_1$ with $A=\begin{pmatrix}1&1\\0&1\\1&0\end{pmatrix}$, $b=(1.5,-0.5,1.5)$, $\lambda=1$. Here $A^\top A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ and $A^\top b=(3,1)$. Derive the proximal step, run ISTA from $w=0$ with step $1/L$, and check the limit against the optimality conditions.`,
        steps: [
          String.raw`The prox of $\tau|\cdot|$ solves $\min_u\tfrac12(u-z)^2+\tau|u|$. The optimality condition is $0\in u-z+\tau\,\partial|u|$. If $u>0$: $u=z-\tau$ (valid when $z>\tau$). If $u<0$: $u=z+\tau$ (valid when $z<-\tau$). If $u=0$ it holds when $|z|\le\tau$. This is soft thresholding $S_\tau(z)$.`,
          String.raw`ISTA alternates a gradient step on the smooth part, $z=w-\eta\nabla f(w)$ with $\nabla f=A^\top Aw-A^\top b$, and the prox of $\eta\lambda\|\cdot\|_1$. The Lipschitz constant is $L=\lambda_{\max}(A^\top A)=3$, so $\eta=1/3$ and the threshold is $\eta\lambda=1/3$.`,
          String.raw`Iteration 1 from $w=0$: $\nabla f=(-3,-1)$, $z=(1,\,0.333)$, so $w=S_{1/3}(z)=(0.667,\,0)$ (the second coordinate sits exactly at the threshold).`,
          String.raw`Iteration 2: $\nabla f=(2(0.667)-3,\ 0.667-1)=(-1.667,-0.333)$, $z=(0.667+0.556,\ 0+0.111)=(1.222,0.111)$, and $w=(0.889,\,0)$. Iteration 3 gives $(0.963,0)$. The first coordinate follows $w_1\leftarrow w_1/3+2/3$, so the error shrinks by a factor 3 per step and converges to 1.`,
          String.raw`Check the limit $w^\star=(1,0)$ against the lasso KKT conditions: $\nabla f(w^\star)=(2-3,\ 1-1)=(-1,0)$. For the nonzero coordinate we need $\nabla_1f=-\lambda\operatorname{sign}(w_1)=-1$, which holds. For the zero coordinate we need $|\nabla_2f|=0\le\lambda$, which also holds.`
        ],
        result: String.raw`ISTA converges to $w^\star=(1,0)$, which satisfies the optimality conditions, so the second feature is excluded exactly. Each iteration costs one gradient and one elementwise shrink, which is why proximal gradient scales to millions of features. The step $1/L$ guarantees descent, and acceleration (FISTA) improves the rate from $O(1/k)$ to $O(1/k^2)$.`
      },
      {
        tag: "Real world · ad click prediction",
        title: "FTRL-proximal: how L1 produces a sparse production model",
        problem: String.raw`A large-scale click model uses the FTRL-proximal update with $\alpha=0.1$, $\beta=1$, $\lambda_1=1$ and $\lambda_2=1$. After some training, three features have accumulated gradient states $z=(0.6,-2.5,1.8)$ and squared-gradient sums $n=(4,9,1)$. Compute the weights and explain why most features can be exactly zero.`,
        steps: [
          String.raw`For each coordinate FTRL solves $\min_w\ z\,w+\lambda_1|w|+\tfrac c2w^2$ with the per-coordinate curvature $c=(\beta+\sqrt n)/\alpha+\lambda_2$. The optimality condition is $z+\lambda_1\operatorname{sign}(w)+cw=0$.`,
          String.raw`The solution is $w=-S_{\lambda_1}(z)/c$: exactly zero when $|z|\le\lambda_1$, otherwise $w=-(z-\operatorname{sign}(z)\lambda_1)/c$. This is the prox of the L1 term applied with a per-coordinate scale.`,
          "Curvatures: $c_1=(1+2)/0.1+1=31$, $c_2=(1+3)/0.1+1=41$, $c_3=(1+1)/0.1+1=21$. Features with more accumulated gradient energy $n$ get larger $c$ and therefore smaller steps (an AdaGrad-style rate).",
          String.raw`Feature 1: $|0.6|\le1$, so $w_1=0$. Feature 2: $w_2=-(-2.5+1)/41=1.5/41\approx0.0366$. Feature 3: $w_3=-(1.8-1)/21\approx-0.0381$.`,
          String.raw`Sparsity: a feature needs cumulative evidence $|z|>\lambda_1$ before it gets any weight. Rare features that rarely fire never cross the threshold, so the production model stores far fewer coefficients and saves memory for billions of candidate features.`
        ],
        result: String.raw`The weights are $(0,\,0.0366,\,-0.0381)$: one of three features is exactly zero. Soft thresholding in the FTRL update gives true sparsity, unlike plain SGD with an L1 subgradient, which hovers around zero without ever reaching it. A larger $\lambda_1$ trades accuracy for a smaller model.`
      }
    ],
    takeaway: "The threshold is the step size times the penalty coefficient. Hard thresholding would leave magnitudes above the threshold unchanged; soft thresholding shrinks them too.",
    practice: [
      {
        tag: "Interview · ML engineering",
        title: "The prox of an elastic net penalty",
        question: String.raw`Compute $\operatorname{prox}_{\tau g}(z)$ for $g(u)=|u|+\tfrac\mu2u^2$ with $\tau=0.5$ and $\mu=1$, applied to $z=(2,-0.7,0.2)$. Derive the closed form and compare it with pure L1 soft thresholding.`,
        hint: String.raw`Differentiate $\tfrac12(u-z)^2+\tau|u|+\tfrac{\tau\mu}2u^2$ on the side where $u>0$.`,
        answer: [
          String.raw`The objective is $\tfrac12(u-z)^2+\tau|u|+\tfrac{\tau\mu}2u^2$. For $u>0$ its derivative is $(u-z)+\tau+\tau\mu u=0$, so $u=(z-\tau)/(1+\tau\mu)$, valid when $z>\tau$. The negative side is symmetric. Otherwise $u=0$.`,
          String.raw`So $\operatorname{prox}(z)=S_\tau(z)/(1+\tau\mu)$: soft thresholding followed by a uniform shrink by $1/(1+\tau\mu)=1/1.5$.`,
          String.raw`Apply: $S_{0.5}(z)=(1.5,\,-0.2,\,0)$ and dividing by 1.5 gives $(1,\,-0.133,\,0)$. Pure L1 gives $(1.5,-0.2,0)$.`,
          "The elastic net keeps the exact zeros (same threshold) but shrinks the survivors more. Ridge-type shrinkage reduces the variance of large coefficients, which stabilizes selection among correlated features."
        ]
      },
      {
        tag: "Real world · neural network pruning",
        title: "Soft versus hard thresholding of weights",
        question: String.raw`A layer has weights $(0.9,-0.4,0.25,-0.05,0.6)$. Apply hard thresholding (zero all weights with magnitude at most 0.3) and soft thresholding with $\tau=0.3$. Compare sparsity, squared error to the original and the energy retained $\|w\|^2$. When is each appropriate?`,
        hint: String.raw`Hard thresholding keeps survivors unchanged; soft thresholding subtracts $\tau$ from their magnitudes.`,
        answer: [
          "Hard: $(0.9,-0.4,0,0,0.6)$. Soft: $(0.6,-0.1,0,0,0.3)$. Both zero 2 of 5 weights (40% sparsity).",
          "Squared error to the original: hard $0.25^2+0.05^2=0.065$. Soft: $0.3^2+0.3^2+0.25^2+0.05^2+0.3^2=0.335$.",
          "Energy: the original is $1.395$. Hard keeps $1.33$ (95%). Soft keeps $0.46$ (33%), because every survivor is shrunk by 0.3 and small survivors lose most of their value.",
          "Use hard thresholding (magnitude pruning, optionally followed by fine-tuning) when the goal is sparsity at minimal damage to the surviving weights. Soft thresholding is the exact solution of an L1-penalized problem, so it appears inside optimizers (ISTA) and gives shrinkage that reduces overfitting, but its bias can hurt prediction unless the penalty is relaxed or the model refit on the selected support."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Derive the prox of the group lasso (block soft thresholding)",
        question: String.raw`Show that $\operatorname{prox}_{\tau\|\cdot\|_2}(v)=\max\bigl(1-\tau/\|v\|,\,0\bigr)\,v$. Evaluate it at $v=(3,4)$ for $\tau=2$ and $\tau=6$. Why is this used to prune whole neurons or channels?`,
        hint: "Argue that the minimizer points along $v$, then solve the resulting one-dimensional problem for the length.",
        answer: [
          String.raw`The objective $\tfrac12\|u-v\|^2+\tau\|u\|$. For fixed $\|u\|=r$, the first term is smallest when $u$ points in the direction of $v$ (Cauchy-Schwarz), so $u=r\,v/\|v\|$ with $r\ge0$.`,
          String.raw`The problem reduces to $\min_{r\ge0}\tfrac12(r-\|v\|)^2+\tau r$. Its minimizer is $r=\max(\|v\|-\tau,0)$, so $u=\max(1-\tau/\|v\|,0)\,v$.`,
          String.raw`With $\|v\|=5$: for $\tau=2$ the factor is $1-0.4=0.6$ and $u=(1.8,2.4)$. For $\tau=6$ the factor is $\max(-0.2,0)=0$ and $u=(0,0)$.`,
          String.raw`The operator shrinks the whole group's length and removes the group entirely once its norm falls below $\tau$. Applying it per neuron, per attention head or per convolution channel produces structured sparsity: entire units vanish, so the model really gets smaller and faster on hardware, unlike scattered zeros from elementwise L1.`
        ]
      }
    ]
  }
});
