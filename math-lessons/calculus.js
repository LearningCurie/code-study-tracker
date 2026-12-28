Object.assign(window.MATH_LESSONS, {
  "c:limits-and-continuity": {
    intro: "A function assigns an output to each allowed input. A limit asks what the outputs approach as the input gets close to a point, even if the point itself is missing. Continuity means the left and right limits exist, agree, and match the function's value.",
    formula: String.raw`\lim_{x\to a^-} f(x)=\lim_{x\to a^+} f(x)=f(a)\quad\text{for continuity at }a.`,
    example: String.raw`For $x\ne 2$, $(x^2-4)/(x-2)=x+2$, so both sides approach 4 at 2. The original expression has no value there. Defining its value at 2 to be 4 fills the hole.`,
    takeaway: String.raw`Continuity does not require a smooth slope. ReLU, the function $\max(0,x)$, is continuous at zero even though its left slope is 0 and its right slope is 1.`,
    visual: { kind: "plot", x: "input x", y: "output", series: [{ label: "ReLU", points: [[-2, 0], [-1, 0], [0, 0], [1, 1], [2, 2]] }], caption: "Both branches meet at zero even though the slope changes abruptly." },
    practice: [
      { title: "Fill a hole", question: String.raw`What value at $x=1$ makes $(x^3-1)/(x-1)$ continuous?`, hint: "Factor the difference of cubes.", answer: String.raw`For $x\ne1$ the quotient is $x^2+x+1$. Both sides tend to 3, so assign 3.` },
      { title: "Check a billing threshold", question: "A ride costs 5 USD plus 2 USD/km up to 3 km, then 3 USD/km for the entire distance plus a base fee. The shorter rule applies at exactly 3 km. What base fee makes the price continuous, and does it remove the corner?", hint: "Match the bills at 3 km, then compare the per-km rates.", answer: "The left bill is 11 USD; the long-trip limit is base plus 9 USD. A base of 2 USD matches, but the left and right slopes remain 2 and 3 USD/km." }
    ]
  },
  "c:the-derivative-as-rate-of-change-and-slope": {
    intro: "Divide the change in output by the change in input to get an average rate. Geometrically that is the slope of a secant, a line through two points on a curve. The derivative is the limit of these slopes and gives the instantaneous rate, or tangent slope.",
    formula: String.raw`f'(a)=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}.`,
    example: String.raw`For $f(x)=x^2$ at $a=3$, the quotient is $((3+h)^2-9)/h=6+h$ for nonzero $h$. Its limit is 6, so near 3 a tiny input increase of 0.01 raises the output by about 0.06.`,
    takeaway: "The derivative describes change per unit of input, not the output itself or the total change across a large interval.",
    visual: { kind: "plot", x: "x", y: "y", series: [{ label: "x squared", points: [[0, 0], [0.5, 0.25], [1, 1], [1.5, 2.25], [2, 4]] }, { label: "Tangent at x = 1", points: [[0, -1], [1, 1], [2, 3]] }, { label: "Secant from 1 to 2", points: [[1, 1], [2, 4]] }], caption: "The secant has slope 3; the tangent has slope 2." },
    practice: [
      { title: "Slope from the definition", question: String.raw`Find the slope of $f(x)=x^2$ at $x=-2$ using a difference quotient.`, hint: "Expand the square before dividing by the step.", answer: String.raw`The quotient is $((-2+h)^2-4)/h=-4+h$, which tends to $-4$.` },
      { title: "Instantaneous versus average speed", question: String.raw`A cart travels $s(t)=3t^2+t$ meters in $t$ seconds. Compare its speed at 2 seconds with its average speed from 2 to 3 seconds.`, hint: "The short-interval quotient at 2 simplifies to a linear expression in the interval length.", answer: String.raw`The quotient is $(s(2+h)-s(2))/h=13+3h$. The speed is 13 m/s as $h\to0$; for $h=1$ the average is 16 m/s.` }
    ]
  },
  "c:rules-power-product-quotient": {
    intro: "Derivative rules let you reuse known slopes rather than take a fresh limit. Use the power rule on a power of the input, the product rule to count the change from each factor, and the quotient rule when a changing denominator rescales a changing numerator.",
    formula: String.raw`(x^n)'=nx^{n-1}\ (n\ge1\text{ integer}),\qquad (uv)'=u'v+uv',\qquad (u/v)'=\frac{u'v-uv'}{v^2}\quad(v\ne0).`,
    example: String.raw`For $f(x)=(x^2+1)e^x$, the first factor has slope $2x$ and the second has slope $e^x$. The product rule gives $2xe^x+(x^2+1)e^x=e^x(x+1)^2$.`,
    takeaway: "Multiplying the individual derivatives leaves out changes from one factor while the other keeps its current value.",
    practice: [
      { title: "Differentiate a ratio", question: String.raw`Find the slope of $x^2/(x+1)$ at $x=1$.`, hint: "Use the quotient rule; the denominator derivative is 1.", answer: String.raw`The derivative is $(2x(x+1)-x^2)/(x+1)^2$. At 1 this is $(4-1)/4=3/4$.` },
      { title: "Marginal ad revenue", question: String.raw`A campaign spends $x$ units. Its clicks are $10x$ and each click returns $r(x)=8/(x+2)$ units. Find the marginal total return at $x=2$.`, hint: "Total return is clicks times return per click. Include both factors' slopes.", answer: String.raw`At 2, $r=2$ and $r'=-8/16=-1/2$. Therefore $(10xr)'=10(2)+20(-1/2)=10$ return units per spending unit.` }
    ]
  },
  "c:the-chain-rule": {
    intro: "When one function consumes the output of another, a small input change first changes the inner value, which then changes the final output. Multiply the rates along that path and evaluate each rate at the input that function actually sees.",
    formula: String.raw`h(x)=f(g(x))\quad\Longrightarrow\quad h'(x)=f'(g(x))\,g'(x).`,
    example: String.raw`In a logistic neuron $p=\sigma(wx+b)$ with $\sigma(z)=1/(1+e^{-z})$, changing $w$ changes the score by $x$ per unit. The sigmoid has slope $\sigma(z)(1-\sigma(z))$, so $\partial p/\partial w=p(1-p)x$. At $x=2,w=b=0$, this is $1/2$.`,
    takeaway: "A derivative of the outer function alone misses how strongly the actual input moves the inner value.",
    visual: { kind: "flow", steps: ["Change input", "Scale by inner slope", "Scale by outer slope"], caption: "Successive rates multiply along the composition." },
    practice: [
      { title: "Two nested functions", question: String.raw`What is the slope of $(3x+1)^4$ at $x=1$?`, hint: "The inner slope is 3 and the outer slope at an input of 4 is four times its cube.", answer: String.raw`Apply the chain rule: $4(3x+1)^3\cdot3$. At 1 this is $4\cdot64\cdot3=768$.` },
      { title: "Sensor calibration", question: String.raw`A sensor converts voltage $v$ to temperature $T=2v+1$; a downstream controller reports $s=\ln T$. Find the sensitivity to voltage at $v=2$ and estimate the effect of adding 0.05 V.`, hint: "The natural logarithm's slope is the reciprocal of its input.", answer: String.raw`At $v=2$, $T=5$, so $ds/dv=(1/5)2=0.4$ per volt. The first-order change is $0.4(0.05)=0.02$.` }
    ]
  },
  "c:derivatives-of-exp-log-and-the-sigmoid": {
    intro: "The exponential grows at a rate equal to its current value. Its inverse, the natural logarithm, changes more slowly for large positive inputs. The sigmoid uses an exponential to compress any real score into a number between zero and one.",
    formula: String.raw`(e^x)'=e^x,\qquad (\ln x)'=1/x\ (x>0),\qquad \sigma(x)=\frac1{1+e^{-x}},\quad \sigma'(x)=\frac{e^{-x}}{(1+e^{-x})^2}=\sigma(x)(1-\sigma(x)).`,
    example: String.raw`Differentiate $(1+e^{-x})^{-1}$: the outer derivative is $-(1+e^{-x})^{-2}$ and the inner derivative is $-e^{-x}$. Their product is positive. Since $1-\sigma(x)=e^{-x}/(1+e^{-x})$, this is $\sigma(x)(1-\sigma(x))$.`,
    takeaway: "Sigmoid saturation means a score far from zero can have very little effect on probability even when the probability itself is close to one.",
    visual: { kind: "plot", x: "score", y: "value", series: [{ label: "Sigmoid", points: [[-4, 0.018], [-2, 0.119], [-1, 0.269], [0, 0.5], [1, 0.731], [2, 0.881], [4, 0.982]] }, { label: "Sigmoid slope", points: [[-4, 0.018], [-2, 0.105], [-1, 0.197], [0, 0.25], [1, 0.197], [2, 0.105], [4, 0.018]] }], caption: "The derivative peaks at the middle of the sigmoid and shrinks in both tails." },
    practice: [
      { title: "Known score", question: String.raw`Find $\sigma(\ln3)$ and its slope.`, hint: String.raw`Use $e^{-\ln3}=1/3$.`, answer: String.raw`The probability is $1/(1+1/3)=3/4$. Its slope is $(3/4)(1/4)=3/16$.` },
      { title: "Sensitivity of a classifier", question: "Two customers have predicted probabilities 0.50 and 0.99. A feature edit increases each raw score by 0.02. Estimate each probability increase and say which ranking of sensitivities to expect.", hint: "Use each current probability to get its sigmoid slope.", answer: String.raw`At 0.50 the increase is about $0.02(0.25)=0.005$; at 0.99 it is about $0.02(0.0099)=0.000198$. The near-boundary prediction is about 25 times as sensitive.` }
    ]
  },
  "c:finding-minima-and-maxima": {
    intro: "An extremum is a minimum or maximum. On a closed, bounded interval, a continuous function reaches both. Check endpoints and interior critical points, where the derivative is zero or does not exist. For a local classification, look at which way the slope changes sign.",
    formula: String.raw`\text{Candidates on }[a,b]:\ \{a,b\}\cup\{x\in(a,b): f'(x)=0\text{ or }f'(x)\text{ is undefined}\}.`,
    example: String.raw`For $f(x)=(x-3)^2+2$ on $[0,4]$, solve $2(x-3)=0$ to get 3. The values at 0, 3 and 4 are 11, 2 and 3, so the minimum is 2 and the maximum is 11. A numerical grid of integer inputs also finds the minimum in this case because 3 lies on it.`,
    takeaway: "A horizontal tangent alone proves neither a minimum nor a maximum, and a grid can miss the best point between samples.",
    practice: [
      { title: "Check both endpoints", question: String.raw`Find the minimum and maximum of $x^2-4x$ on $[0,3]$.`, hint: "Try the endpoints and the zero of the derivative.", answer: String.raw`The slope $2x-4$ vanishes at 2. Values at 0, 2 and 3 are 0, $-4$ and $-3$; the maximum is 0 and the minimum is $-4$.` },
      { title: "Fit with a limit", question: String.raw`A calibration loss is $(a-5)^2+(a-9)^2$, but hardware permits $0\le a\le6$. Find the best allowed setting and loss.`, hint: "The unconstrained stationary point may lie outside the interval.", answer: String.raw`The derivative is $4a-28$, zero at the infeasible value 7 and negative throughout the interval. The loss decreases up to 6, giving $(6-5)^2+(6-9)^2=10$.` }
    ]
  },
  "c:taylor-series-and-local-approximation": {
    intro: "A Taylor polynomial replaces a smooth function with powers of the distance from a center. The constant matches its value, the linear term matches its slope, and the quadratic term matches its bending. A Taylor series continues this process; using more terms is helpful only where the approximation behaves well.",
    formula: String.raw`f(a+h)\approx f(a)+f'(a)h+\tfrac12f''(a)h^2,\qquad e^h=1+h+\tfrac12h^2+O(h^3)\quad(h\to0).`,
    example: String.raw`For $f(x)=\ln(1+x)$, the value, slope and second derivative at zero are $0,1,-1$. With $h=0.1$, the linear approximation is 0.1 and the quadratic one is 0.095. The true value is roughly 0.09531.`,
    takeaway: String.raw`The notation $O(h^3)$ means the error is bounded by a constant times $|h|^3$ close to zero. The bound is local: a series for the natural logarithm near 1 need not work at every positive input.`,
    visual: { kind: "plot", x: "offset h", y: "absolute error", series: [{ label: "Linear approximation of exp", points: [[-0.5, 0.10653], [-0.25, 0.02880], [0, 0], [0.25, 0.03403], [0.5, 0.14872]] }, { label: "Quadratic approximation of exp", points: [[-0.5, 0.01847], [-0.25, 0.00245], [0, 0], [0.25, 0.00278], [0.5, 0.02372]] }], caption: "Both errors shrink near the center, and keeping the quadratic term improves these approximations." },
    practice: [
      { title: "Approximate an exponential", question: String.raw`Use a quadratic Taylor polynomial at zero to approximate $e^{-0.2}$.`, hint: "The value and both derivatives of the exponential at zero are one.", answer: String.raw`Use $1-0.2+(-0.2)^2/2=0.82$, compared with approximately 0.81873.` },
      { title: "Estimate temperature scaling", question: String.raw`A sensor gain follows $G(t)=\sqrt{1+t}$ near $t=0$. Estimate $G(0.2)$ with both linear and quadratic terms. Which is closer to 1.09545?`, hint: String.raw`Use $G'(0)=1/2$ and $G''(0)=-1/4$.`, answer: String.raw`The linear estimate is $1+0.2/2=1.10$. The quadratic correction is $-(0.2)^2/8=-0.005$, yielding 1.095, which is closer.` }
    ]
  },
  "c:integrals-and-the-fundamental-theorem": {
    intro: "An integral adds contributions over an interval, like summing the heights of many thin rectangles times their widths. The fundamental theorem connects this accumulation to differentiation: find an antiderivative, a function whose slope is the integrand, and subtract its endpoint values.",
    formula: String.raw`F'=f\quad\Longrightarrow\quad \int_a^b f(x)\,dx=F(b)-F(a),\qquad \frac{d}{dx}\int_a^x f(t)\,dt=f(x)\quad(f\text{ continuous}).`,
    example: String.raw`A density is $2x$ on $[0,1]$ and zero elsewhere. The antiderivative is $x^2$, so the probability on $[1/4,3/4]$ is $(3/4)^2-(1/4)^2=1/2$.`,
    takeaway: "A density height is not a probability; probability is the accumulated area across the interval.",
    practice: [
      { title: "Signed accumulation", question: String.raw`Compute $\int_0^3(2x-2)\,dx$.`, hint: String.raw`An antiderivative is $x^2-2x$.`, answer: String.raw`Subtract endpoint values: $(9-6)-0=3$. The negative part below $x=1$ cancels some positive area.` },
      { title: "Water tank", question: String.raw`A tank initially holds 10 liters. The inflow is $2+t$ L/min and the drain is 1 L/min. How much water is there after four minutes, assuming ample capacity?`, hint: "Integrate net flow, then add the initial volume.", answer: String.raw`Net rate is $1+t$. The accumulated change is $[t+t^2/2]_0^4=12$ liters, for a final volume of 22 liters.` }
    ]
  },
  "c:numerical-differentiation": {
    intro: "If you can evaluate a function but do not know its derivative, use finite differences, slopes formed from nearby evaluations. A centered slope uses values on both sides so the leading error cancels for smooth functions.",
    formula: String.raw`D_+f(x)=\frac{f(x+h)-f(x)}{h},\qquad D_0f(x)=\frac{f(x+h)-f(x-h)}{2h},\qquad \text{smooth-case errors: }O(h),\ O(h^2).`,
    example: String.raw`For $f(x)=x^3$ at 1, the true slope is 3. With $h=0.1$ the forward estimate is $(1.331-1)/0.1=3.31$. Centering gives $(1.331-0.729)/0.2=3.01$.`,
    takeaway: "Making the step extremely small can erase the difference between rounded function values; a symmetric estimate can also hide a corner.",
    practice: [
      { title: "Compare step sizes", question: String.raw`For $f(x)=x^3$ at 1, compare centered estimates for $h=0.2$ and $h=0.1$.`, hint: "Expand the two cubes; the estimate is three plus the step squared.", answer: String.raw`The estimates are $3+0.04=3.04$ and $3+0.01=3.01$. Halving the step divides the error by four in exact arithmetic.` },
      { title: "Gradient check at a kink", question: String.raw`For $f(x)=|x|$ at zero, a centered check reports 0 for every positive $h$. Would you accept 0 as the derivative?`, hint: "Compare a forward slope to a backward slope.", answer: String.raw`The forward slope is $(h-0)/h=1$, and the backward slope is $(0-h)/h=-1$. Their disagreement means no derivative exists; symmetry caused the centered value 0.` }
    ]
  },
  "c:convex-and-concave-functions-in-1d": {
    intro: "For a convex function, the straight segment joining two graph points lies on or above the function between them. A concave function reverses that rule. When two derivatives exist on an interval, a nonnegative second derivative tests convexity by showing that slopes never decrease.",
    formula: String.raw`f((1-t)x+ty)\le(1-t)f(x)+tf(y)\quad(0\le t\le1),\qquad f''\ge0\ \Longrightarrow\ f\text{ convex on an interval}.`,
    example: String.raw`For the squared error $f(w)=(w-3)^2$, $f''=2$ everywhere. At $w=1,5$ the errors are both 4; at their midpoint $w=3$ the error is 0, below the chord height of 4.`,
    takeaway: "The second derivative need not be strictly positive to get convexity. A convex function can even have a corner, as absolute value does.",
    practice: [
      { title: "Classify a logarithm", question: String.raw`Is $\ln x$ convex or concave on $(0,\infty)$? Compare its midpoint at 2 with the chord between 1 and 3.`, hint: String.raw`Differentiate $1/x$ and compare $\ln 2$ with $\ln\sqrt3$.`, answer: String.raw`The second derivative is $-1/x^2<0$, so the function is strictly concave. Also $\ln2>\ln\sqrt3=(\ln1+\ln3)/2$.` },
      { title: "Blend two predictions", question: String.raw`For a target of 4, models predict 0 and 6. With squared error, compare the error of their equal blend to the mean of their errors.`, hint: "Average the predictions first for the blend; average the squared distances separately for the other number.", answer: String.raw`The blend predicts 3 and has error $(3-4)^2=1$. The mean of the individual errors is $(16+4)/2=10$. Convexity guarantees the blend error is no larger than that mean, not that it always beats the better model.` }
    ]
  },
  "c:functions-of-several-variables-and-level-sets": {
    intro: "A function can consume an ordered list of inputs and return one number. For two inputs, imagine the output as height over a map. A level set or contour is the collection of input locations at the same height.",
    formula: String.raw`\mathcal C_c=\{(x,y)\in\mathbb R^2:f(x,y)=c\},\qquad x^2+4y^2=c\ \Longrightarrow\ \frac{x^2}{c}+\frac{y^2}{c/4}=1\ (c>0).`,
    example: String.raw`For $f(x,y)=x^2+4y^2$, the contour at 4 meets the horizontal axis at $\pm2$ and the vertical axis at $\pm1$. Equal-cost changes can be twice as large in the first coordinate as in the second.`,
    takeaway: "A contour plots input coordinates, not output versus input. Changing the level changes the set of inputs that are plotted.",
    visual: { kind: "plot", x: "x", y: "y", series: [{ label: "Loss 1", points: [[-1, 0], [-0.7071, 0.3536], [0, 0.5], [0.7071, 0.3536], [1, 0], [0.7071, -0.3536], [0, -0.5], [-0.7071, -0.3536], [-1, 0]] }, { label: "Loss 4", points: [[-2, 0], [-1.4142, 0.7071], [0, 1], [1.4142, 0.7071], [2, 0], [1.4142, -0.7071], [0, -1], [-1.4142, -0.7071], [-2, 0]] }], caption: "Two nested contours of one quadratic loss, sampled along each ellipse." },
    practice: [
      { title: "Read an ellipse", question: String.raw`Find the axis intercepts of $9x^2+y^2=9$ and say which direction is wider.`, hint: "Set one coordinate to zero at a time.", answer: String.raw`The intercepts are $(\pm1,0)$ and $(0,\pm3)$, so the contour extends farther in the vertical direction.` },
      { title: "Calibration tolerance", question: String.raw`An acceptance rule is $(x-1)^2+4(y+2)^2\le1$. Find the range of acceptable $y$ values when $x=1.6$, and say whether $(1.6,-1.5)$ passes.`, hint: "Spend the remaining loss budget after substituting the first coordinate.", answer: String.raw`The first term consumes 0.36, so $4(y+2)^2\le0.64$ gives $|y+2|\le0.4$ and $-2.4\le y\le-1.6$. The proposed point fails.` }
    ]
  },
  "c:partial-derivatives": {
    intro: "A partial derivative measures the rate from changing just one coordinate. Freeze all the other inputs and apply ordinary one-variable differentiation along that coordinate line.",
    formula: String.raw`\partial_x f(a,b)=\lim_{h\to0}\frac{f(a+h,b)-f(a,b)}{h},\qquad \partial_y f(a,b)=\lim_{h\to0}\frac{f(a,b+h)-f(a,b)}{h}.`,
    example: String.raw`For $f(x,y)=x^2y+3y$, holding $y$ fixed gives $\partial_x f=2xy$. Holding $x$ fixed gives $\partial_y f=x^2+3$. At $(2,1)$ the partials are 4 and 7. For the first partial, the centered check $(f(2.1,1)-f(1.9,1))/0.2=(7.41-6.61)/0.2=4$.`,
    takeaway: "Hold the other coordinates fixed only for a partial derivative. When several inputs depend on the same control, use the chain rule to combine their effects.",
    practice: [
      { title: "Freeze one input", question: String.raw`Find both partial derivatives of $xy^2+2x$ at $(3,2)$.`, hint: "For the second slope, 3 acts as the coefficient of the square.", answer: String.raw`The partials are $y^2+2$ and $2xy$. At $(3,2)$ they are 6 and 12.` },
      { title: "Compare adjustment knobs", question: String.raw`A simulator score is $s(a,b)=ab+b^2$. At $(2,3)$, estimate the increase from raising either knob by 0.01, separately. Which has the bigger effect?`, hint: "Evaluate both partial slopes at the starting point.", answer: String.raw`The slopes are $s_a=b=3$ and $s_b=a+2b=8$. The predicted increases are 0.03 and 0.08 respectively, so raising $b$ has the larger effect.` }
    ]
  },
  "c:the-gradient-and-steepest-ascent": {
    intro: "The gradient stacks the partial derivatives into a vector. At a differentiable point it gives the direction that increases the function fastest per unit of Euclidean distance. A level curve has no change along its tangent, so a nonzero gradient points across it at a right angle.",
    formula: String.raw`\nabla f=(\partial_1 f,\ldots,\partial_n f)^\top,\qquad \max_{\|u\|_2=1}\nabla f^\top u=\|\nabla f\|_2.`,
    example: String.raw`For $f=x^2+4y^2$ at $(2,0)$, the gradient is $(4,0)$. The contour through that point has a vertical tangent, orthogonal to $(4,0)$. Walking one unit in the positive x direction gives the greatest initial increase rate, 4 per unit.`,
    takeaway: "The gradient is a local direction, not a destination. Near a zero gradient there is no preferred steepest direction at first order.",
    visual: { kind: "plot", x: "x", y: "y", series: [{ label: "Level x squared + y squared = 1", points: [[-1, 0], [-0.7071, 0.7071], [0, 1], [0.7071, 0.7071], [1, 0], [0.7071, -0.7071], [0, -1], [-0.7071, -0.7071], [-1, 0]] }, { label: "Outward gradient direction at (1,0)", points: [[1, 0], [2, 0]] }, { label: "Tangent at (1,0)", points: [[1, -0.7], [1, 0.7]] }], caption: "The gradient direction is perpendicular to the tangent of this level curve." },
    practice: [
      { title: "Unit ascent vector", question: String.raw`For $f(x,y)=3x+4y$, find the unit steepest-ascent direction and rate.`, hint: "Normalize the gradient to length one.", answer: String.raw`The gradient is $(3,4)$ with norm 5. Dividing by 5 gives $(3/5,4/5)$, and the dot product with the gradient is 5.` },
      { title: "Temperature contour walk", question: String.raw`At a site the temperature gradient is $(2,-1)$ degrees/km. Name a unit walking direction that initially keeps temperature unchanged and a unit direction that cools fastest.`, hint: "The first direction has zero dot product; the second opposes the gradient.", answer: String.raw`Since $2(1)-2=0$, $(1,2)/\sqrt5$ is tangent to the contour. The cooling direction is $(-2,1)/\sqrt5$, with initial rate $-\sqrt5$ degrees/km.` }
    ]
  },
  "c:directional-derivatives": {
    intro: "A directional derivative asks how fast a function changes as you move in a chosen direction. Work with a unit vector to measure rate per unit distance; otherwise you are measuring rate for a path that may travel faster or slower.",
    formula: String.raw`D_u f(x)=\left.\frac{d}{dt}f(x+tu)\right|_{t=0}=\nabla f(x)^\top u,\qquad \|u\|_2=1\quad(f\text{ differentiable}).`,
    example: String.raw`For $f(x,y)=xy$ at $(2,3)$, the gradient is $(3,2)$. The direction $(1,-1)$ has unit vector $(1,-1)/\sqrt2$, so the rate along it is $(3-2)/\sqrt2=1/\sqrt2$.`,
    takeaway: "Normalize a direction for a per-distance rate, but do not normalize a velocity when the question asks for a per-time rate.",
    practice: [
      { title: "Head northeast", question: String.raw`At $(1,1)$, find the directional derivative of $x^2+3y$ toward $(4,5)$.`, hint: "Subtract the current location from the destination, then normalize.", answer: String.raw`The displacement is $(3,4)$, with norm 5. The gradient is $(2,3)$, giving $(2\cdot3+3\cdot4)/5=18/5$.` },
      { title: "Compare routes for a robot", question: String.raw`The local energy-demand gradient is $(3,4)$ units/m. A robot travels at velocity $(0,-2)$ m/s or $(-1,0)$ m/s. Compare rates per second and per meter.`, hint: "Dot the gradient with velocity, then divide by speed for a per-meter rate.", answer: String.raw`The rates per second are $-8$ and $-3$. Speeds are 2 and 1 m/s, respectively, so the per-meter rates are $-4$ and $-3$. The first route decreases demand faster on both measures.` }
    ]
  },
  "c:the-multivariable-chain-rule": {
    intro: "Several intermediate values can depend on the same input. To differentiate a final output, multiply local rates along each path and add the results. A Jacobian is the matrix of those local rates, with a row for each output and a column for each input.",
    formula: String.raw`J_{F\circ G}(x)=J_F(G(x))J_G(x),\qquad \nabla_x L(G(x))=J_G(x)^\top\nabla_z L(z)\big|_{z=G(x)}.`,
    example: String.raw`Let $a=(t,2t)$, $z=(a_1+a_2,a_1-a_2)$ and $L=z_1^2+z_2^2$. At $t=1$, $z=(3,-1)$ and $dL/dz=(6,-2)$. The rates of the two coordinates of $z$ are 3 and $-1$, so the combined rate is $6(3)+(-2)(-1)=20$.`,
    takeaway: "Evaluate each Jacobian at the input of its own function and keep the matrix order; nonlinear local derivatives generally change with that input.",
    visual: { kind: "flow", steps: ["Input t", "Build a from t", "Mix a into z", "Turn z into loss"], caption: "Moving forward computes values. To differentiate, multiply along each path from input to loss and add across paths." },
    practice: [
      { title: "One input, two paths", question: String.raw`If $u=t^2$, $v=2t$ and $L=uv$, what is $dL/dt$ at $t=3$?`, hint: "The partial with respect to each factor equals the other factor.", answer: String.raw`At 3, $(u,v)=(9,6)$ and $(u',v')=(6,2)$. The sum is $6\cdot6+9\cdot2=54$.` },
      { title: "Shared control", question: String.raw`A tuning change $t$ alters scores $(s_1,s_2)=(1+t,2-t)$. They form features $(q_1,q_2)=(s_1+s_2,s_1s_2)$ and loss $q_1^2+q_2^2$. Find the loss derivative at zero.`, hint: "One feature's two paths cancel; use the product rule for the other.", answer: String.raw`At zero, $(q_1,q_2)=(3,2)$ and their slopes are $(1-1,2-1)=(0,1)$. The derivative is $2(3)(0)+2(2)(1)=4$.` }
    ]
  },
  "c:the-jacobian-matrix": {
    intro: "The Jacobian collects the partial derivatives of every output of a vector-valued function. Multiplying it by an input displacement estimates the output displacement. When there are more outputs than inputs it has more rows than columns.",
    formula: String.raw`J_{ij}=\frac{\partial f_i}{\partial x_j},\quad J\in\mathbb R^{m\times n},\qquad p_i=\frac{e^{z_i}}{\sum_k e^{z_k}}\ \Longrightarrow\ J_{ij}=p_i(\delta_{ij}-p_j),\ \delta_{ij}=\begin{cases}1&i=j\\0&i\ne j.\end{cases}`,
    example: String.raw`Two equal softmax scores give $p=(1/2,1/2)$. The first output's own-score derivative is $1/4$; its other-score derivative is $-1/4$. By symmetry the two rows are $(1/4,-1/4)$ and $(-1/4,1/4)$, giving a $2\times2$ Jacobian.`,
    takeaway: "A vector output does not generally have a single gradient vector. Softmax outputs are coupled: raising one score changes all class probabilities.",
    practice: [
      { title: "Rows are outputs", question: String.raw`For $F(x,y)=(xy,x+y^2,3x)$, give the Jacobian at $(2,1)$ and its shape.`, hint: "Differentiate each of the three outputs with respect to both inputs.", answer: String.raw`The rows are $(y,x)$, $(1,2y)$ and $(3,0)$. At $(2,1)$ they are $(1,2)$, $(1,2)$ and $(3,0)$, making a $3\times2$ matrix.` },
      { title: "Perturb a class score", question: String.raw`For softmax probabilities $(0.2,0.3,0.5)$, estimate the vector change if only the third score increases by 0.1.`, hint: "Use the third Jacobian column and multiply it by 0.1.", answer: String.raw`The column is $(-0.2\cdot0.5,-0.3\cdot0.5,0.5(1-0.5))=(-0.1,-0.15,0.25)$. The change is about $(-0.01,-0.015,0.025)$, which sums to zero.` }
    ]
  },
  "c:the-hessian-matrix-and-curvature": {
    intro: "The Hessian records how the gradient changes when each input changes. A diagonal entry measures bending along one coordinate; an off-diagonal entry measures how a slope changes when a different coordinate moves. For a smooth function it is symmetric, and its eigenvectors and eigenvalues are principal directions and their curvatures.",
    formula: String.raw`H_{ij}=\partial_j\partial_i f,\qquad \left.\frac{d^2}{dt^2}f(x+tu)\right|_{t=0}=u^\top H u.`,
    example: String.raw`For $f=x^2+xy+y^2$, the gradient is $(2x+y,x+2y)$ and the Hessian has rows $(2,1)$ and $(1,2)$. Multiplying by $(1,1)$ or $(1,-1)$ gives that vector scaled by 3 or 1, so the same length step bends more along the first direction.`,
    takeaway: "Positive diagonal entries are not enough to conclude positive curvature in every direction; check eigenvalues or the full directional quadratic form.",
    practice: [
      { title: "Find the principal curvatures", question: String.raw`Find the Hessian and curvatures of $f(x,y)=x^2+5y^2$.`, hint: "There is no cross term and a diagonal matrix scales the coordinate directions independently.", answer: String.raw`The gradient is $(2x,10y)$. The Hessian is diagonal with entries 2 and 10; those are also its eigenvalues and the curvatures along the coordinate axes.` },
      { title: "Detect hidden negative curvature", question: String.raw`A local loss Hessian has rows $(2,3)$ and $(3,2)$. Both diagonal entries are positive. Find a unit direction with negative curvature.`, hint: "Try moving the two coordinates equally in opposite directions.", answer: String.raw`The Hessian maps $(1,-1)$ to $(-1,1)$, so $u=(1,-1)/\sqrt2$ has $u^\top Hu=-1$. The cross term outweighs the two positive diagonal contributions.` }
    ]
  },
  "c:second-order-taylor-expansion": {
    intro: "For a small vector displacement, a second-order Taylor approximation adds a curvature correction to the linear change predicted by the gradient. The Hessian accounts for bending along the step and interaction between its coordinates.",
    formula: String.raw`f(x+d)=f(x)+\nabla f(x)^\top d+\tfrac12d^\top H(x)d+o(\|d\|_2^2)\quad(d\to0,\ f\in C^2).`,
    example: String.raw`For $f(x,y)=x^2+xy+2y^2$ at $(1,0)$, the value is 1, gradient $(2,1)$ and Hessian rows $(2,1)$ and $(1,4)$. For $d=(0.1,0.2)$ the linear change is 0.4 and the curvature term is $0.01+0.02+0.08=0.11$. The estimate 1.51 is exact because the original function is quadratic.`,
    takeaway: String.raw`The $o(\|d\|_2^2)$ error becomes negligible relative to the squared step length as the step shrinks. In the curvature term, a symmetric off-diagonal entry appears twice in the quadratic form before the factor of one half.`,
    practice: [
      { title: "Use local measurements", question: String.raw`At a point $f=4$, $\nabla f=(2,-1)$ and $H=\operatorname{diag}(2,6)$. Estimate the value after a step $(0.1,0.1)$.`, hint: "Add the linear change and half the Hessian quadratic form.", answer: String.raw`The linear term is $0.2-0.1=0.1$. The quadratic term is $(2\cdot0.01+6\cdot0.01)/2=0.04$. The estimate is 4.14.` },
      { title: "Choose a safe step", question: String.raw`A local model has gradient $(0,2)$ and Hessian $\operatorname{diag}(1,10)$. Compare predicted loss changes for steps $(0,-0.2)$ and $(0,-0.5)$.`, hint: "The linear contribution likes both steps, but their curvature penalties scale quadratically.", answer: String.raw`The changes are $-0.4+5(0.2)^2=-0.2$ and $-1+5(0.5)^2=0.25$. The shorter step is predicted to help; the larger one is not.` }
    ]
  },
  "c:critical-points-minima-maxima-and-saddles": {
    intro: "At an interior smooth local optimum, no direction has a nonzero initial slope, so the gradient vanishes. At such a stationary point, curvature can distinguish a bowl, an upside-down bowl, or a saddle that rises along some directions and falls along others.",
    formula: String.raw`\nabla f=0:\quad \lambda_i(H)>0\ \forall i\Rightarrow\text{strict local min};\quad \lambda_i(H)<0\ \forall i\Rightarrow\text{strict local max};\quad \lambda_{\min}<0<\lambda_{\max}\Rightarrow\text{saddle}.`,
    example: String.raw`For $f=x^2-y^2$, the gradient $(2x,-2y)$ vanishes at the origin. The Hessian has eigenvalues 2 and $-2$: along the x-axis the value rises above zero, while along the y-axis it falls below zero. The origin is a saddle.`,
    takeaway: "With a zero Hessian eigenvalue and no mixed positive and negative signs, the test can be inconclusive. Inspect higher-order terms or evaluate nearby paths.",
    practice: [
      { title: "Classify a peak", question: String.raw`Classify the stationary point of $f(x,y)=-(x-1)^2-2(y+3)^2$.`, hint: "Read the zero of each gradient component and the two axis curvatures.", answer: String.raw`The gradient is $(-2(x-1),-4(y+3))$, which vanishes at $(1,-3)$. Eigenvalues $-2,-4$ give a strict local maximum, also global since both square terms are nonpositive.` },
      { title: "Flat curvature, different outcomes", question: String.raw`Two losses $x^4+y^2$ and $-x^4+y^2$ have zero gradient and the same Hessian at the origin. Which origin is a minimum and which is a saddle?`, hint: "The Hessian cannot decide the behavior on the x-axis; plug in nonzero x directly.", answer: String.raw`The first loss is positive at every nonzero point, so the origin is a strict minimum. The second is negative for nonzero $x$ on the x-axis and positive for nonzero $y$ on the y-axis, so it is a saddle.` }
    ]
  },
  "c:multiple-integrals-and-change-of-variables": {
    intro: "A double integral sums a quantity over area rather than length. Change coordinates to simplify the region or the integrand. Multiply by the absolute Jacobian determinant of the coordinate transformation to convert each small new-coordinate cell into its actual area.",
    formula: String.raw`\iint_R f(x,y)\,dx\,dy=\iint_{T^{-1}(R)} f(T(u,v))\,|\det J_T(u,v)|\,du\,dv,\qquad dx\,dy=r\,dr\,d\theta\ \text{in polar coordinates}.`,
    example: String.raw`The isotropic Gaussian density is $(2\pi)^{-1}e^{-(x^2+y^2)/2}$. In polar coordinates the angular integral contributes $2\pi$, canceling the prefactor. The remaining integral $\int_0^\infty re^{-r^2/2}\,dr$ equals $\int_0^\infty e^{-s}\,ds=1$ after substituting $s=r^2/2$.`,
    takeaway: "Use the Jacobian of the map from the new coordinates to the old ones. An orientation reversal changes the sign of its determinant, but not the cell area.",
    practice: [
      { title: "Area scaling", question: String.raw`Find the area of the image of the unit square under $(x,y)=(2u,3v)$.`, hint: "Integrate the constant area factor over the original unit square.", answer: String.raw`The Jacobian is diagonal with entries 2 and 3, so the absolute determinant is 6. Integrating 6 over a unit-area region gives 6.` },
      { title: "Gaussian radius", question: String.raw`For independent standard normal $X,Y$, find the probability that $X^2+Y^2\le2$.`, hint: String.raw`Use $0\le r\le\sqrt2$ in the polar integral and substitute $s=r^2/2$.`, answer: String.raw`The full angular integral cancels the density prefactor. The radial integral becomes $\int_0^1 e^{-s}\,ds=1-e^{-1}\approx0.6321$.` }
    ]
  },
  "c:derivatives-of-scalar-functions-of-vectors": {
    intro: "When a vector goes in and a scalar comes out, assemble one derivative per input coordinate into a gradient. A differential is the output's first-order change; rewriting it as a dot product with the input change exposes the gradient without differentiating each coordinate by hand.",
    formula: String.raw`df=(\nabla_x f)^\top dx,\qquad \nabla_x(w^\top x)=w,\qquad \nabla_x\|Ax-b\|_2^2=2A^\top(Ax-b).`,
    example: String.raw`Set $r=Ax-b$. Since the change in the residual is $dr=A\,dx$, the squared norm has differential $d(r^\top r)=2r^\top A\,dx$. With $A=\operatorname{diag}(2,3)$, $x=(1,1)$ and $b=(1,2)$, the residual is $(1,1)$ and the gradient is $(4,6)$.`,
    takeaway: "The residual lives in output space and the gradient in input space. The transpose maps the residual back to the input dimensions.",
    practice: [
      { title: "Differentiate a dot product", question: String.raw`What is $\nabla_x(w^\top x)$ when $w=(3,-2,5)$ is fixed?`, hint: "Expand the dot product and read the coefficient of each input.", answer: String.raw`The scalar is $3x_1-2x_2+5x_3$, so the gradient is $(3,-2,5)$.` },
      { title: "A rectangular regression", question: String.raw`Matrix $A$ has rows $(1,2),(2,0),(0,1)$, target $b=(0,1,2)$, and $x=(1,0)$. Compute the squared-error gradient and report its shape.`, hint: "The residual has three entries, but only two input coordinates change.", answer: String.raw`The residual is $(1,1,-2)$. The two column dot products are $1+2=3$ and $2-2=0$, so the gradient is $(6,0)$, a two-entry vector.` }
    ]
  },
  "c:derivatives-of-vector-functions-jacobians-in-pra": {
    intro: "An elementwise activation applies a scalar function to each coordinate independently. Its Jacobian is diagonal: an output reacts only to the matching input. A later mixing operation can make the Jacobian dense, with cross-coordinate interactions.",
    formula: String.raw`y_i=\phi(x_i)\quad\Longrightarrow\quad J_y(x)=\operatorname{diag}(\phi'(x_1),\ldots,\phi'(x_n)).`,
    example: String.raw`For $x=(-1,2)$, applying ReLU to each entry gives $(0,2)$. Its slopes for negative and positive inputs are 0 and 1, so the Jacobian is diagonal with entries $(0,1)$. An input change $(0.1,-0.2)$ produces output change $(0,-0.2)$ without crossing a kink.`,
    takeaway: "You usually store the diagonal as a vector instead of building a matrix. At an exact ReLU kink a library may choose a convention even though no ordinary derivative exists.",
    visual: { kind: "flow", steps: ["Read each input coordinate", "Evaluate its local slope", "Scale the matching change"], caption: "An elementwise Jacobian acts by coordinatewise scaling." },
    practice: [
      { title: "Squared features", question: String.raw`Find the shape and entries of the Jacobian of $(x_1^2,x_2^2,x_3^2)$ at $(1,-2,3)$.`, hint: "Only an input with the same index can affect an output.", answer: String.raw`Each coordinate contributes slope $2x_i$. The Jacobian is $3\times3$ and diagonal with entries $(2,-4,6)$.` },
      { title: "Activation followed by mixing", question: String.raw`Compute the Jacobian of $(a_1+a_2,2a_2)$ with $a_i=\operatorname{ReLU}(x_i)$ at $x=(-1,4)$. Which input is locally blocked?`, hint: "Multiply the mixing matrix by the activation diagonal.", answer: String.raw`The activation diagonal is $(0,1)$, so the product has rows $(0,1)$ and $(0,2)$. The zero first column means $x_1$ is locally blocked.` }
    ]
  },
  "c:gradients-of-common-losses": {
    intro: "A loss scores prediction errors. Mean squared error averages squared residuals, useful for real-valued predictions. Binary logistic loss is the negative log probability given to the correct outcome. Differentiate first with respect to predictions or scores, then through the model to its parameters.",
    formula: String.raw`\ell_{\mathrm{mse}}=\frac1n\sum_i(\hat y_i-y_i)^2,\quad \partial_{\hat y_i}\ell_{\mathrm{mse}}=\frac2n(\hat y_i-y_i),\qquad \ell_{\log}=-y\ln p-(1-y)\ln(1-p),\quad \partial_z\ell_{\log}=p-y,\ p=\sigma(z).`,
    example: String.raw`For binary logistic loss, differentiating with respect to $p$ gives $-y/p+(1-y)/(1-p)$. Multiplication by $dp/dz=p(1-p)$ simplifies it to $p-y$. With $p=0.8$ and target $y=0$, the score gradient is 0.8, so lowering the score initially decreases the loss.`,
    takeaway: "The logistic shortcut is for the raw score, not the probability. For squared error, check whether the objective averages residuals and includes a factor of one half.",
    practice: [
      { title: "Average the residual slopes", question: String.raw`For predictions $(4,1)$ and targets $(2,3)$, compute the MSE and its gradient with respect to the predictions.`, hint: "There are two predictions; apply the factor two divided by two.", answer: String.raw`The residuals are $(2,-2)$, so the loss is $(4+4)/2=4$. The prediction gradient is $(2,-2)$.` },
      { title: "One logistic weight update", question: String.raw`A binary model uses score $z=wx$ with feature $x=3$ and positive label. Starting from $w=0$, make one gradient descent update with step size 0.2.`, hint: "The initial probability is one half; multiply the score gradient by the feature.", answer: String.raw`The weight gradient is $(0.5-1)3=-1.5$. The update is $0-0.2(-1.5)=0.3$, which raises the positive-example score.` }
    ]
  },
  "c:the-softmax-and-cross-entropy-gradient": {
    intro: "Softmax converts raw class scores, called logits, to probabilities that sum to one. Cross-entropy measures how much of the predicted distribution lands on target classes by averaging their negative log probabilities under the target distribution.",
    formula: String.raw`p_i=\frac{e^{z_i}}{\sum_j e^{z_j}},\qquad L=-\sum_i y_i\ln p_i=\ln\sum_i e^{z_i}-y^\top z,\qquad \nabla_z L=p-y\quad(\textstyle\sum_i y_i=1).`,
    example: String.raw`Replace each $\ln p_i$ with $z_i-\ln\sum_j e^{z_j}$. The sum of target weights is one, so differentiation of the shared log-sum produces $p$ and the linear term produces $-y$. For $p=(0.5,0.3,0.2)$ and target class two, the gradient is $(0.5,-0.7,0.2)$.`,
    takeaway: "Adding the same number to all scores leaves the probabilities unchanged. Subtracting their maximum before computing exponentials helps avoid floating-point overflow.",
    practice: [
      { title: "Tied scores", question: String.raw`Three logits are zero and class one is correct. What are the loss and logit gradient?`, hint: "Softmax is uniform when all logits agree.", answer: String.raw`Each probability is $1/3$, so the loss is $\ln3$. Subtracting the one-hot target gives $(-2/3,1/3,1/3)$.` },
      { title: "Tune with soft labels", question: String.raw`A model predicts $(0.70,0.20,0.10)$ against target weights $(0.10,0.80,0.10)$. With learning rate 0.5 applied directly to logits, what logit changes result?`, hint: "Subtract target weights from probabilities, then take a negative half step.", answer: String.raw`The gradient is $(0.60,-0.60,0)$. The step is $(-0.30,0.30,0)$. The third logit stays fixed, but its probability can still change because the denominator changes.` }
    ]
  },
  "c:computational-graphs": {
    intro: "A computational graph breaks a function into small operations. Each node is a stored value or operation output, and an arrow records a dependency. Compute node values forward; for gradients, propagate sensitivities backward and add them where the same value was used more than once.",
    formula: String.raw`\bar v=\frac{\partial L}{\partial v}=\sum_{u:\ v\text{ feeds }u}\bar u\,\frac{\partial u}{\partial v}\quad\text{for scalar nodes},\qquad \bar L=1.`,
    example: String.raw`For a two-layer scalar network take $z_1=2x+1$, $a_1=\operatorname{ReLU}(z_1)$, $z_2=3a_1-1$ and $L=(z_2-4)^2/2$. At $x=1$ the nodes are $3,3,8,8$. The reverse sensitivities at $z_2,a_1,z_1,x$ are $4,12,12,24$ in that order.`,
    takeaway: "If one node is used twice, its gradient is the sum of contributions from both uses, not the contribution from the path visited last.",
    visual: { kind: "flow", steps: ["Input x", "First affine score", "ReLU activation", "Second affine score", "Squared loss"], caption: "This two-layer network evaluates left to right; loss sensitivities travel in the opposite order." },
    practice: [
      { title: "Trace a shared intermediate", question: String.raw`With $u=x^2$, $v=3u$ and $L=u+v$, find all forward values and $dL/dx$ at $x=2$.`, hint: "The loss uses u directly and through v.", answer: String.raw`The values are $u=4,v=12,L=16$. Both uses give $\bar u=1+3=4$, and the input slope is $4(2x)=16$.` },
      { title: "Find a blocked learning signal", question: String.raw`Use $z_1=2x+1$, $a_1=\operatorname{ReLU}(z_1)$, $z_2=3a_1-1$ and $L=(z_2-4)^2/2$ at $x=-1$. Which gradients at $a_1$ and $z_1$ are nonzero?`, hint: "The residual can reach the activation output even if the local activation slope is zero.", answer: String.raw`The forward values are $(-1,0,-1,12.5)$. The score sensitivity is $-5$, so $\bar a_1=-15$. ReLU is flat for $z_1=-1$, giving $\bar z_1=0$ and also blocking the input gradient.` }
    ]
  },
  "c:forward-mode-versus-reverse-mode-autodiff": {
    intro: "Automatic differentiation, or autodiff, uses exact local derivative rules up to floating-point arithmetic. Forward mode pushes an input tangent through the computation and finds how all outputs respond to one input direction. Reverse mode pulls one output sensitivity backward to all inputs.",
    formula: String.raw`\text{forward mode: }v\mapsto Jv,\qquad \text{reverse mode: }u\mapsto J^\top u.`,
    example: String.raw`For $F(x,y)=(xy,x+y)$ at $(2,3)$, the Jacobian rows are $(3,2)$ and $(1,1)$. Forward mode seeded by $(1,0)$ returns $(3,1)$, one column. Reverse mode seeded by $(1,0)$ at the output returns $(3,2)$, the first row transposed.`,
    takeaway: "One reverse pass can get a scalar loss's full gradient, but it typically needs saved intermediate values or recomputation. Mode choice depends on which derivative products you need.",
    visual: { kind: "flow", steps: ["Input directions move forward", "Local derivative rules", "Output sensitivities move backward"], caption: "Forward and reverse sweeps use the same local derivatives but propagate opposite kinds of information in opposite directions." },
    practice: [
      { title: "Choose a mode for training", question: "A model has 10,000 inputs to differentiate and one scalar loss. How many coordinate-seeded forward sweeps or reverse sweeps recover its full gradient?", hint: "A forward sweep supplies one column; a reverse sweep supplies one row.", answer: "The loss Jacobian has one row and 10,000 columns. It takes 10,000 forward coordinate sweeps or one reverse sweep seeded by 1." },
      { title: "Push two calibration directions", question: "A simulation takes 2 controls and outputs 500 readings. For a dense full Jacobian, compare coordinate-seeded sweep counts. If you need only the gradient of the average reading, which sweep count is smallest?", hint: "A single output vector can seed reverse mode with equal weights.", answer: "The full matrix needs 2 forward sweeps or 500 reverse sweeps. For the average, one reverse sweep seeded with 1/500 in each output computes both control sensitivities." }
    ]
  },
  "c:backpropagation-through-a-linear-layer": {
    intro: "A linear layer in machine learning usually includes a bias, making it affine. Backpropagation starts with the loss sensitivity at the layer output and distributes it to the bias, the weights, and the incoming features. Each weight affects one output through one input feature.",
    formula: String.raw`y=Wx+b,\quad g=\nabla_yL,\qquad \nabla_WL=gx^\top,\quad \nabla_bL=g,\quad \nabla_xL=W^\top g.`,
    example: String.raw`Let $W$ have rows $(1,2)$ and $(3,4)$, $x=(2,-1)$ and $g=(1,2)$. The weight gradient has rows $(2,-1)$ and $(4,-2)$ from multiplying each output sensitivity by $x^\top$. The bias gradient is $(1,2)$ and the input gradient is $(7,10)$.`,
    takeaway: "For shared weights and bias, add contributions across examples. If the loss is a batch average, divide by batch size only if the upstream gradients have not already been averaged.",
    practice: [
      { title: "Check the shapes", question: "A layer maps 5 input features to 3 outputs. What are the shapes of its weight, bias and input gradients for one example?", hint: "Weight gradients have the same shape as the weights, with one row per output.", answer: String.raw`The outer product has shape $3\times5$. The bias gradient has 3 entries, and the input gradient has 5 entries after multiplying by $W^\top$.` },
      { title: "Sum a batch update", question: String.raw`A shared single-output layer sees $x_1=(1,2)$ and $x_2=(3,1)$ with upstream sensitivities $2$ and $-1$, already scaled for the batch objective. Compute weight and bias gradients.`, hint: "Add both output sensitivity times feature vector contributions; do not divide again.", answer: String.raw`The weight gradient is $2(1,2)-(3,1)=(-1,3)$. The bias gradient is $2-1=1$.` }
    ]
  },
  "c:vector-jacobian-products": {
    intro: "A vector-Jacobian product, or VJP, computes a weighted sum of the Jacobian rows. The weights are upstream output sensitivities. Reverse-mode systems compute this product directly, so they do not have to allocate every entry of a large Jacobian.",
    formula: String.raw`\operatorname{VJP}_F(x;u)=J_F(x)^\top u=\nabla_x\big(u^\top F(x)\big)\quad(u\text{ fixed}).`,
    example: String.raw`For $F(x,y)=(xy,y^2)$ at $(2,3)$ with seed $u=(4,-1)$, differentiate $4xy-y^2$. The gradient is $(4y,4x-2y)=(12,2)$. In torch.autograd.grad, supply $F$ as outputs and $u$ as grad_outputs to compute this product.`,
    takeaway: "Some texts write the VJP as the row vector u transpose times J. Here it is stored as the equivalent transposed column, with one component per input.",
    practice: [
      { title: "Select an output", question: String.raw`For $F(x,y)=(x^2+y,xy)$ at $(2,4)$, find the VJP with seed $(0,1)$.`, hint: "The seed chooses the second output alone.", answer: String.raw`Differentiate $xy$ to get $(y,x)$. The product is $(4,2)$.` },
      { title: "Composite metric sensitivity", question: String.raw`A model reports $F(a,b)=(a+b,a^2,b^2)$. Downstream sensitivities are $(2,-1,3)$ at $(1,2)$. Find the gradients of the metric with respect to both controls.`, hint: "Differentiate the fixed weighted sum without forming the full matrix.", answer: String.raw`The weighted output is $2(a+b)-a^2+3b^2$. Its gradient is $(2-2a,2+6b)$, which is $(0,14)$ at the stated point.` }
    ]
  },
  "c:autograd-in-pytorch": {
    intro: "PyTorch records operations on tensors that require gradients. A scalar tensor's backward method sends a sensitivity of one through that graph and adds the resulting derivatives into the gradient buffers of leaf tensors, such as model parameters.",
    formula: String.raw`L(w)=(wx-y)^2\qquad\Longrightarrow\qquad \frac{dL}{dw}=2(wx-y)x.`,
    example: String.raw`Create a floating-point scalar tensor $w=1$ with requires_grad enabled; take $x=2,y=3$ and form loss as the squared residual. Calling loss.backward() gives w.grad equal to $2(2-3)2=-4$. The loss itself is 1.`,
    takeaway: "Gradients accumulate across backward calls. Clear them before an independent update, and recompute the forward graph for a new call unless the previous graph was intentionally retained.",
    visual: { kind: "flow", steps: ["Track leaf tensors", "Compute a scalar loss", "Call backward", "Read leaf gradients", "Clear gradients before the next independent step"], caption: "Backward fills leaf gradient buffers; it does not update parameters by itself." },
    practice: [
      { title: "Predict a gradient buffer", question: String.raw`For a fresh leaf $w=2$, compute the loss and w.grad after one backward call on $(3w-1)^2$.`, hint: "The residual is 5 and its derivative is 3.", answer: String.raw`The loss is $5^2=25$ and the chain rule gives w.grad equal to $2(5)3=30$.` },
      { title: "Debug accumulated gradients", question: String.raw`A leaf $w=1$ receives backward calls on two separately computed losses $(2w-3)^2$ and $(w+2)^2$ without being updated or cleared. What gradient is stored after both?`, hint: "Compute each backward contribution at the same leaf value.", answer: String.raw`The first call contributes $2(-1)2=-4$, the second contributes $2(3)1=6$, and accumulation gives 2. Clearing before the second call would leave 6 instead.` }
    ]
  },
  "c:gradient-descent-and-the-learning-rate": {
    intro: "Gradient descent repeatedly moves against the gradient to reduce a differentiable loss. The learning rate is the multiplier controlling step size. Small steps can make slow progress; large ones can cross the minimum and even increase the loss.",
    formula: String.raw`x_{k+1}=x_k-\eta\nabla f(x_k),\qquad f(x)=\tfrac12 a x^2\ \Longrightarrow\ x_{k+1}=(1-\eta a)x_k.`,
    example: String.raw`For $f(x,y)=x^2+2y^2$ from $(1,1)$, the gradient is $(2,4)$. With $\eta=0.2$, the new point is $(0.6,0.2)$ and loss drops from 3 to 0.44. With $\eta=0.6$, the new point is $(-0.2,-1.4)$ and loss rises to 3.96 because the steeper axis is unstable.`,
    takeaway: "A negative multiplier flips the error's sign but can still converge. On a quadratic axis it is the multiplier's absolute value that must be less than one.",
    visual: { kind: "plot", x: "x coordinate", y: "y coordinate", series: [{ label: "Rate 0.1", points: [[1, 1], [0.8, 0.6], [0.64, 0.36], [0.512, 0.216]] }, { label: "Rate 0.2", points: [[1, 1], [0.6, 0.2], [0.36, 0.04], [0.216, 0.008]] }, { label: "Rate 0.6", points: [[1, 1], [-0.2, -1.4], [0.04, 1.96], [-0.008, -2.744]] }], caption: "Parameter paths from the same point for the example loss. The largest rate crosses the valley with growing vertical error." },
    practice: [
      { title: "Check stability", question: String.raw`For $f(x)=3x^2$ and $\eta=0.25$, what are the first two iterates from $x_0=4$? Does the process converge?`, hint: "Every step multiplies the iterate by the same number.", answer: String.raw`The multiplier is $1-6(0.25)=-0.5$. The iterates are $-2$ and 1, and repeated halving in magnitude converges to zero.` },
      { title: "Tune for two sensitivities", question: String.raw`A calibration loss is $\tfrac12(2u^2+20v^2)$. Compare $\eta=0.05$ and $0.12$ from $(1,1)$ after one step and over many steps.`, hint: "Get a separate multiplier for each coordinate.", answer: String.raw`At 0.05 the multipliers are 0.9 and 0, giving $(0.9,0)$ and convergence. At 0.12 they are 0.76 and $-1.4$, giving $(0.76,-1.4)$; the second coordinate diverges in magnitude.` }
    ]
  },
  "c:convergence-and-the-condition-number": {
    intro: "For a positive-definite quadratic, every principal direction has positive curvature. The condition number is the largest curvature divided by the smallest. When it is large, the steep direction limits the learning rate while the shallow direction still needs many steps.",
    formula: String.raw`\kappa=\lambda_{\max}/\lambda_{\min},\qquad e_{k+1,i}=(1-\eta\lambda_i)e_{k,i},\qquad 0<\eta<2/\lambda_{\max}\ \text{contracts every axis}.`,
    example: String.raw`With Hessian diagonal $(1,25)$ and rate 0.06, the multipliers are 0.94 and $-0.5$. The second coordinate flips sign and shrinks quickly, while the first moves only 6 percent of its remaining distance per step.`,
    takeaway: "A well-chosen change of coordinates can reduce the curvature ratio. It is not enough to rescale the whole loss uniformly, since that leaves the ratio unchanged.",
    visual: { kind: "plot", x: "shallow coordinate", y: "steep coordinate", series: [{ label: "Iterates at rate 0.06", points: [[1, 1], [0.94, -0.5], [0.8836, 0.25], [0.830584, -0.125], [0.780749, 0.0625], [0.733904, -0.03125]] }], caption: "Updates zig-zag across the steep direction while progressing slowly along the shallow direction." },
    practice: [
      { title: "Read the curvature ratio", question: String.raw`A Hessian has eigenvalues 2 and 50. Compute its condition number and the multipliers at $\eta=0.03$.`, hint: "Divide the curvatures, then subtract the rate times each curvature from one.", answer: String.raw`The ratio is $50/2=25$; the multipliers are $1-0.06=0.94$ and $1-1.5=-0.5$. Both converge but the shallow mode is slower.` },
      { title: "Rescale mismatched features", question: String.raw`For $f(x,y)=\tfrac12(x^2+100y^2)$, change coordinates to $u=x,v=10y$. What happens to the condition number, and what step size solves the transformed quadratic in one step?`, hint: "Substitute $y=v/10$ and inspect both curvatures.", answer: String.raw`The new objective is $(u^2+v^2)/2$, so the ratio drops from 100 to 1. Its gradient is $(u,v)$, and a unit step sends both coordinates to zero.` }
    ]
  },
  "c:stochastic-and-minibatch-gradient-descent": {
    intro: "The full training gradient averages all examples' gradients. Stochastic gradient descent, or SGD, instead uses a randomly selected example or a small group called a minibatch. This makes each step cheaper at the cost of sampling noise.",
    formula: String.raw`g_B=\frac1{|B|}\sum_{i\in B}\nabla\ell_i(w),\qquad w^+=w-\eta g_B,\qquad \mathbb E[g_B]=\nabla L(w)\ \text{for uniform sampling}.`,
    example: String.raw`Suppose two examples have scalar gradients 2 and $-4$. A single uniform draw gives one of those values, with mean $-1$ and variance 9. Taking both examples gives exactly $-1$; with two independent draws with replacement, the mean stays $-1$ and variance becomes $9/2$.`,
    takeaway: "Bigger independent batches reduce gradient variance, but they cost more per step. An unbiased gradient can still point uphill for a particular minibatch.",
    practice: [
      { title: "Average a minibatch", question: String.raw`For example gradients $(2,4)$ and $(0,-2)$, what update does their minibatch give from $w=(1,1)$ at rate 0.1?`, hint: "Average each coordinate independently before taking the step.", answer: String.raw`The mean is $(1,1)$. Subtracting $0.1(1,1)$ gives $(0.9,0.9)$.` },
      { title: "Reduce regression noise", question: String.raw`For scalar predictions $w$ with loss $(w-y)^2/2$, half the targets are 1 and half are 5. At $w=2$, compare the variance of batch gradients for 1 and 4 independent draws.`, hint: "The example gradient is prediction minus target.", answer: String.raw`The possible gradients are 1 and $-3$ with equal chances, mean $-1$ and variance 4. Averaging four independent draws keeps the mean but divides the variance by four, to 1.` }
    ]
  },
  "c:momentum-and-nesterov-momentum": {
    intro: "Momentum carries part of the previous parameter step into the next update. Steps that agree can build speed, while alternating updates can partly cancel. Nesterov momentum evaluates the gradient at a lookahead point suggested by the carried step.",
    formula: String.raw`v^+=\beta v-\eta \nabla f(q),\qquad x^+=x+v^+,\qquad q=x\ \text{(momentum)},\quad q=x+\beta v\ \text{(Nesterov)}.`,
    example: String.raw`For $f(x)=x^2/2$ at $x=1$, with previous step $v=-0.4$, $\beta=0.5$ and $\eta=0.2$, ordinary momentum gives step $-0.2-0.2(1)=-0.4$. Nesterov evaluates at $0.8$ and gives $-0.2-0.2(0.8)=-0.36$, adjusting because the lookahead is nearer the minimum.`,
    takeaway: "Momentum uses a state that must persist across steps. The convention here stores a signed step; implementations storing a gradient-like buffer use different signs and scaling.",
    practice: [
      { title: "Start from rest", question: String.raw`With $x=3,v=0,\eta=0.1,\beta=0.9$ and $f(x)=x^2/2$, compare the first ordinary and Nesterov steps.`, hint: "With zero previous step, both methods evaluate the gradient at the same point.", answer: String.raw`Both see gradient 3, so $v^+=-0.3$ and $x^+=2.7$ for both. Differences can appear on later steps.` },
      { title: "Compare progress along a valley", question: String.raw`Along a quadratic valley's shallow axis modeled by $f(x)=x^2/2$, start from $x=4,v=0$. At rate 0.1 and $\beta=0.5$, compare plain descent, ordinary momentum, and Nesterov after two steps.`, hint: "All reach 3.6 first; the carried step for the second momentum update is half of negative 0.4.", answer: String.raw`Plain descent reaches $3.6-0.36=3.24$. Momentum reaches $3.6-0.2-0.36=3.04$. Nesterov looks ahead at 3.4 and reaches $3.6-0.2-0.34=3.06$. In this two-step comparison both momentum variants cover more distance.` }
    ]
  },
  "c:adaptive-methods-adagrad-rmsprop-and-adam": {
    intro: "Adaptive methods assign each coordinate a scale based on past gradients. AdaGrad accumulates all squared gradients; RMSProp keeps a moving average that favors recent squared gradients. Adam adds a moving average of signed gradients and corrects both averages for their zero initialization.",
    formula: String.raw`m_t=\beta_1m_{t-1}+(1-\beta_1)g_t,\quad v_t=\beta_2v_{t-1}+(1-\beta_2)g_t^2,\quad \Delta w_t=-\eta\,\frac{m_t/(1-\beta_1^t)}{\sqrt{v_t/(1-\beta_2^t)}+\epsilon}\quad\text{(elementwise Adam)}.`,
    example: String.raw`For a fresh Adam run and scalar gradient $g_1=4$, the corrected moments are 4 and 16 regardless of the two decay rates as long as they are below one. At $\eta=0.1$, the first step is $-0.4/(4+\epsilon)$, approximately $-0.1$.`,
    takeaway: "The small positive epsilon keeps division defined and matters for very small gradients. Bias correction here fixes the weighting of a zero-initialized moving average, not bias in the data.",
    visual: { kind: "flow", steps: ["Read gradient", "Update signed and squared averages", "Correct zero initialization", "Scale the signed average", "Update each parameter"], caption: "Adam uses both a direction estimate and a coordinatewise scale estimate." },
    practice: [
      { title: "First Adam update", question: String.raw`With fresh moments, $g=(-2,8)$ and $\eta=0.01$, approximate the Adam update when epsilon is negligible.`, hint: "Each corrected square root is the absolute gradient on the first step.", answer: String.raw`The corrected numerator is $(-2,8)$ and denominator is $(2,8)$. The update is approximately $(0.01,-0.01)$.` },
      { title: "React to a quiet period", question: String.raw`After a large gradient, both AdaGrad's sum of squares and RMSProp's moving average are 16. If the next two gradients are zero and RMSProp uses decay 0.5, what are the next denominators' square-root parts? Which method is more responsive if a small signal resumes?`, hint: "AdaGrad retains the old sum; RMSProp halves the previous average each quiet step.", answer: String.raw`AdaGrad remains at 16 under the square root, so its scale divisor is 4. RMSProp goes from 16 to 8 to 4, giving divisor 2. A subsequent small gradient enters with less historical damping under RMSProp.` }
    ]
  },
  "c:decoupled-weight-decay-adamw": {
    intro: "Weight decay shrinks a parameter toward zero. Adding a squared-weight penalty to the loss sends its gradient through Adam's momentum and adaptive scaling. AdamW instead computes those quantities from the data gradient only and applies a separate shrinkage to the current parameter.",
    formula: String.raw`w^+=(1-\eta\lambda)w-\eta A(g_{\mathrm{data}})\quad\text{(AdamW)},\qquad w^+=w-\eta A(g_{\mathrm{data}}+\lambda w)\quad\text{(coupled L2)}.`,
    example: String.raw`Let $w=2$, $\eta=0.1$, $\lambda=0.5$ and the data gradient be zero. With fresh moments, AdamW only shrinks the parameter to 1.9. Coupled L2 supplies Adam with gradient 1; if epsilon is negligible its normalized first step is about $-0.1$, also landing near 1.9 here. At $w=4$, the corresponding points are 3.8 and about 3.9, so the match at 2 was accidental.`,
    takeaway: "The shrinkage fraction in AdamW is the learning rate times the decay coefficient. Decoupling protects the shrinkage from the adaptive denominator, not from changes to the global rate.",
    practice: [
      { title: "Apply separate shrinkage", question: String.raw`If $w=5$, $\eta=0.02$, $\lambda=0.1$ and Adam's normalized data direction equals 3, what is the AdamW update?`, hint: "Shrink the old weight and subtract the data step separately.", answer: String.raw`Decay removes $0.02(0.1)(5)=0.01$ and the data step removes $0.02(3)=0.06$. The new weight is $5-0.01-0.06=4.93$.` },
      { title: "Compare equal weights", question: String.raw`Two coordinates each have $w=10$, $\eta=0.1$, $\lambda=0.2$. In a simplified no-momentum step with frozen divisors 2 and 10, compare the penalty-only shrinkage in coupled L2 and AdamW.`, hint: "Coupled L2 divides its penalty gradient by each coordinate's divisor; AdamW does not.", answer: String.raw`The penalty gradient is 2 in both coordinates. Coupled L2 removes $0.1(2)/2=0.1$ and $0.1(2)/10=0.02$. AdamW removes $0.1(0.2)(10)=0.2$ from both.` }
    ]
  },
  "c:learning-rate-schedules-and-warm-up": {
    intro: "A schedule sets the learning rate as training advances. Warm-up raises the rate gradually from a small starting value. Afterward a constant schedule keeps the peak, a step schedule drops it at milestones, and cosine decay tapers it smoothly toward a floor.",
    formula: String.raw`\eta(t)=\begin{cases}\eta_{\max}t/T_w&0\le t\le T_w\\ \eta_{\min}+\tfrac{\eta_{\max}-\eta_{\min}}2\big[1+\cos(\pi(t-T_w)/(T-T_w))\big]&T_w<t\le T.\end{cases}`,
    example: String.raw`With peak 0.1, floor 0, warm-up through step 2 and final step 6, linear warm-up gives 0.05 at step 1. The cosine phase is halfway through at step 4 where $\cos(\pi/2)=0$, giving 0.05 again.`,
    takeaway: "Warm-up end and training end are iteration counts. Decide whether the schedule advances per optimizer update or once per epoch, especially when accumulating gradients.",
    visual: { kind: "plot", x: "step", y: "learning rate", series: [{ label: "Warm-up then constant", points: [[0, 0], [1, 0.05], [2, 0.1], [6, 0.1]] }, { label: "Warm-up then step drop at 4", points: [[0, 0], [1, 0.05], [2, 0.1], [4, 0.1], [4, 0.02], [6, 0.02]] }, { label: "Warm-up then cosine", points: [[0, 0], [1, 0.05], [2, 0.1], [3, 0.08536], [4, 0.05], [5, 0.01464], [6, 0]] }], caption: "The three schedules share a warm-up but differ in how quickly and smoothly they reduce the peak rate." },
    practice: [
      { title: "Read the midpoint rate", question: "A cosine phase spans steps 10 through 30, with peak 0.2 and floor 0.02. What's the rate at step 20?", hint: "The phase fraction is one half, so the cosine contribution vanishes.", answer: "The rate is the midpoint of the peak and floor: 0.02 plus half of 0.18 gives 0.11." },
      { title: "Count optimizer updates", question: "A trainer accumulates gradients over 4 minibatches before each optimizer update. Warm-up should last 20 updates. If the scheduler was accidentally advanced every minibatch, after how many actual updates would it end, and how do you fix it?", hint: "The scheduler reaches its target count after 20 minibatches, not 20 optimizer updates.", answer: "It ends after 20 minibatches, which is only 5 actual updates. Advance it on optimizer updates so the intended warm-up ends after 80 minibatches." }
    ]
  },
  "c:second-order-methods-newton-and-quasi-newton": {
    intro: "Newton's method minimizes a local quadratic model built from the gradient and Hessian. Strongly curved directions get smaller steps than flat directions with the same slope. Quasi-Newton methods such as L-BFGS approximate the needed curvature action from recent differences in gradients and parameters.",
    formula: String.raw`H(x)d=-\nabla f(x),\qquad x^+=x+d\qquad\text{(Newton step when the Hessian is invertible)}.`,
    example: String.raw`For $f(x,y)=(x-3)^2+4(y+1)^2$ at $(0,0)$, the gradient is $(-6,8)$ and the Hessian is diagonal with entries 2 and 8. Solving gives $d=(3,-1)$, which lands exactly at the minimum because the quadratic model is exact.`,
    takeaway: "Solve the linear system rather than forming an explicit inverse. Negative curvature can make an unmodified Newton step point uphill; damping or a trust region can help control steps.",
    practice: [
      { title: "Scale two axes", question: String.raw`At a point, $g=(4,4)$ and $H=\operatorname{diag}(2,8)$. What Newton step follows?`, hint: "Each component is the negative slope divided by its curvature.", answer: String.raw`Solving the diagonal equations gives $d=(-4/2,-4/8)=(-2,-0.5)$.` },
      { title: "Spot an uphill Newton step", question: String.raw`For $f(x,y)=x^2-y^2+y^4$ at $(0,0.1)$, does the raw Newton direction pass the descent check $\nabla f^\top d<0$?`, hint: "The y-axis gradient is negative and the y-axis curvature is also negative at the given point.", answer: String.raw`Here $g_y=-0.196$ and $H_{yy}=-1.88$, so $d_y=-g_y/H_{yy}\approx-0.1043$ and $d_x=0$. The dot product is about 0.0204, positive, so this direction fails the check.` }
    ]
  },
  "c:non-convex-landscapes-and-saddle-points": {
    intro: "A non-convex loss can have several valleys or saddle points, so a zero gradient does not prove optimality. At a strict saddle, at least one Hessian eigenvalue is negative and a small move in that direction can lower the loss. An exact deterministic gradient step does not leave a stationary point by itself.",
    formula: String.raw`f(x,y)=x^2-y^2:\qquad x^+=(1-2\eta)x,\qquad y^+=(1+2\eta)y.`,
    example: String.raw`For the displayed saddle with $\eta=0.25$, the x coordinate halves and the y coordinate grows by a factor of 1.5 per step. Starting at $(1,0)$ moves toward the saddle because y stays zero. A perturbation of y to 0.01 gives y-values 0.015 and 0.0225 in the next two steps, showing the unstable direction.`,
    takeaway: "Noise can help if it has a component in an escaping direction. It does not guarantee that arbitrary non-convex training finds a global minimum.",
    practice: [
      { title: "Predict a stalled trajectory", question: String.raw`For $f(x,y)=x^2-y^2$, what happens after two gradient steps at rate 0.1 starting from $(0,0)$ and from $(1,0)$?`, hint: "The y-coordinate gets no change if it starts at zero.", answer: String.raw`The origin remains fixed. From $(1,0)$ the x-coordinate is multiplied by 0.8 each step, giving $(0.64,0)$ and continued approach to the saddle.` },
      { title: "Choose a perturbation", question: String.raw`At the origin of $f(x,y)=x^2-y^2+y^4$, compare perturbations $(0.1,0)$ and $(0,0.1)$. Which reduces the loss, and what is the new value?`, hint: "Compare the signed square term and the fourth-power correction.", answer: String.raw`The x perturbation gives $0.01$. The y perturbation gives $-0.01+0.0001=-0.0099$, reducing the loss and leaving the saddle in a useful direction.` }
    ]
  },
  "c:convex-sets-and-convex-functions": {
    intro: "A set is convex if the whole segment between any two of its points stays inside. A function on a convex set is convex if its value at a blend never exceeds the same blend of the endpoint values. These two ideas let you interpolate between allowable decisions without creating a worse-than-averaged objective.",
    formula: String.raw`x,y\in C,\ 0\le t\le1\ \Longrightarrow\ (1-t)x+ty\in C,\qquad f((1-t)x+ty)\le(1-t)f(x)+tf(y).`,
    example: String.raw`For any norm, the triangle inequality and nonnegative scaling give $\|(1-t)x+ty\|\le(1-t)\|x\|+t\|y\|$. This proves the norm is convex. If both norms are at most 1, the bound is at most $(1-t)+t=1$, proving its unit ball is convex as well.`,
    takeaway: "Being convex is not the same as being smooth or strictly convex. The absolute-value norm has corners, and segments can run along the boundary of a convex set.",
    visual: { kind: "plot", x: "x", y: "y", series: [{ label: "Boundary of |x| + |y| ≤ 1", points: [[-1, 0], [0, 1], [1, 0], [0, -1], [-1, 0]] }, { label: "Segment between two boundary points", points: [[-0.5, 0.5], [0.5, 0.5]] }], caption: "Every point of the horizontal segment stays inside or on the diamond-shaped unit ball." },
    practice: [
      { title: "Disprove convexity", question: String.raw`Is $\{x\in\mathbb R:|x|\ge1\}$ convex? Use two values and their midpoint.`, hint: "Choose a value from each of the two separated pieces.", answer: String.raw`Both $-1$ and 1 are allowed. Their midpoint is 0 and is not allowed, so the set is not convex.` },
      { title: "Blend two allocations", question: String.raw`Budgets $x,y\ge0$ must satisfy $x+2y\le10$. Show why the blend with 25 percent of $(8,1)$ and 75 percent of $(2,4)$ is feasible. For $f=(x-3)^2+(y-3)^2$, compare its loss with the blended endpoint losses.`, hint: "Blend coordinates before evaluating the blended allocation's loss.", answer: String.raw`The blend is $(3.5,3.25)$, using $3.5+2(3.25)=10$. Its loss is $0.5^2+0.25^2=0.3125$. Endpoint losses are 29 and 2, giving a weighted loss of $0.25(29)+0.75(2)=8.75$, which bounds the blend's loss from above.` }
    ]
  },
  "c:why-convex-problems-are-easy": {
    intro: "For a convex objective on a convex feasible set, a local minimum is global. If a better feasible point existed elsewhere, mixing in a tiny portion of that point would already improve the objective nearby. This simplifies verification, not necessarily the cost of computing a solution.",
    formula: String.raw`f(y)<f(x)\ \Longrightarrow\ f((1-t)x+ty)\le(1-t)f(x)+tf(y)<f(x)\qquad(0<t\le1).`,
    example: String.raw`Minimize $(x-3)^2$ over $[0,2]$. At $x=2$ the slope is $-2$, but no increase in x is allowed. Every feasible displacement is nonpositive, so the tangent lower bound is $f(x)\ge1-2(x-2)\ge1$. The boundary point is a global minimum without having zero slope.`,
    takeaway: "Plain convexity does not ensure a unique or attained minimum. A boundary solution need not have zero gradient, and an open feasible set can exclude the best limit.",
    practice: [
      { title: "More than one minimizer", question: String.raw`Give two global minimizers of $f(x,y)=x^2$ on $[-1,1]^2$. Is the function strictly convex there?`, hint: "The function ignores the second coordinate.", answer: String.raw`Both $(0,-1)$ and $(0,1)$ have loss zero and no point has negative loss. The midpoint also has zero loss, equal to the endpoint average, so strict convexity fails.` },
      { title: "Improve a purported local optimum", question: "A convex feasible dispatch problem has cost 20 at allocation A and 8 at allocation B. Give a guaranteed upper bound on cost when only 1 percent of B is mixed into A. Can A be a local minimum given these values?", hint: "The segment remains feasible and the same argument works for arbitrarily small nonzero weights.", answer: "The cost is at most 0.99 times 20 plus 0.01 times 8, or 19.88. Every sufficiently small positive fraction of B also improves the cost, so A cannot be a local minimum." }
    ]
  },
  "c:lagrange-multipliers": {
    intro: "An equality constraint restricts motion to a surface, so an optimum can have a nonzero objective gradient. At a regular constrained optimum the objective gradient is a linear combination of constraint gradients. Introduce coefficients called Lagrange multipliers and solve for them alongside the variables.",
    formula: String.raw`\mathcal L(x,\lambda)=f(x)+\lambda^\top h(x),\qquad \nabla_x\mathcal L=0,\quad h(x)=0\quad\text{when constraint gradients are independent}.`,
    example: String.raw`For two probabilities $p,q$ with sum one, maximize entropy $-p\ln p-q\ln q$. At an interior candidate, stationarity gives $-\ln p-1+\lambda=0=-\ln q-1+\lambda$, so $p=q=1/2$. Entropy along the feasible segment has negative second derivative in the interior, and endpoints have entropy zero, so the uniform distribution is the maximum.`,
    takeaway: "Stationarity produces candidates, not a classification. Check endpoints, inequalities, and points where constraint gradients fail to be independent if they are relevant.",
    practice: [
      { title: "Closest point on a line", question: String.raw`Minimize $x^2+y^2$ subject to $x+y=6$. Find the point and multiplier with the displayed sign convention.`, hint: "Both stationarity equations contain the same multiplier.", answer: String.raw`The equations $2x+\lambda=2y+\lambda=0$ imply $x=y=3$ and $\lambda=-6$. The strictly convex objective on the line has its global minimum there, with value 18.` },
      { title: "Allocate a fixed budget", question: String.raw`Split 12 units between $x,y\ge0$ to minimize $x^2+2y^2$. Find the allocation and compare the two marginal costs.`, hint: "At an interior optimum the marginal costs match because shifting one unit changes the two coordinates oppositely.", answer: String.raw`Stationarity gives $2x=4y$, so $x=8,y=4$. Both marginal costs equal 16. This interior feasible point minimizes the strictly convex objective and has cost $64+32=96$.` }
    ]
  },
  "c:kkt-conditions": {
    intro: "Karush–Kuhn–Tucker conditions extend Lagrange multipliers to inequalities. For minimization, write each inequality as a function less than or equal to zero and give it a nonnegative multiplier. An inactive constraint has slack and therefore contributes nothing to stationarity.",
    formula: String.raw`\mathcal L=f+\lambda^\top g+\nu^\top h,\qquad \nabla_x\mathcal L=0,\quad g_i\le0,\quad h=0,\quad \lambda_i\ge0,\quad \lambda_i g_i=0.`,
    example: String.raw`Minimize $(x-3)^2/2$ over $[0,2]$. Write the constraints as $-x\le0$ and $x-2\le0$. At $x=2$ the lower bound is inactive so $\lambda_{\rm low}=0$. Stationarity is $2-3-0+\lambda_{\rm up}=0$, giving $\lambda_{\rm up}=1$. All KKT conditions hold, which certifies optimality here because the problem is convex.`,
    takeaway: "An inactive bound must have multiplier zero, but the reverse is false: a tight bound may have multiplier zero. KKT necessity generally needs a constraint qualification.",
    visual: { kind: "flow", steps: ["Write inequalities as g ≤ 0", "Mark tight bounds", "Set inactive multipliers to zero", "Solve stationarity and check signs"], caption: "For a convex problem, a feasible stationary candidate with valid multipliers is a global solution." },
    practice: [
      { title: "Check the lower bound", question: String.raw`Minimize $(x+2)^2/2$ on $[0,5]$. Find the active bound and both KKT multipliers.`, hint: "At zero the objective slope is positive and the lower-bound gradient is negative.", answer: String.raw`The minimum is $x=0$ with the lower bound active. The upper multiplier is zero by slackness. Stationarity is $2-\lambda_{\rm low}=0$, so the lower multiplier is 2.` },
      { title: "Clip two predictions", question: String.raw`Minimize $\big((x-4)^2+(y-1)^2\big)/2$ with each coordinate in $[0,3]$. Find the point and explain which bounds exert force.`, hint: "Check the nearest feasible value for each independent coordinate, then inspect its stationarity equation.", answer: String.raw`The solution is $(3,1)$. The gradient is $(-1,0)$, so the multiplier for $x-3\le0$ is 1. All other bounds are slack and have zero multipliers.` }
    ]
  },
  "c:duality-and-the-dual-problem": {
    intro: "The primal is the original constrained problem. Its Lagrangian combines the objective and weighted constraints. Minimizing that expression over the variables gives a lower bound for each admissible set of multipliers. The dual tries to make that lower bound as high as possible.",
    formula: String.raw`\max_{\lambda\ge0,\,\nu}\ q(\lambda,\nu),\qquad q(\lambda,\nu)=\inf_x\{f(x)+\lambda^\top g(x)+\nu^\top h(x)\}\le p^\star.`,
    example: String.raw`For the hard-margin support vector machine, minimize $\|w\|^2/2$ with $1-y_i(w^\top x_i+b)\le0$ and class labels $y_i\in\{-1,1\}$. Stationarity in $w$ sets $w=\sum_i\lambda_i y_i x_i$; the infimum over the free bias $b$ is finite only if $\sum_i\lambda_i y_i=0$. Substituting leaves the dual objective $\sum_i\lambda_i-\|\sum_i\lambda_i y_i x_i\|^2/2$ to maximize under that equality and $\lambda_i\ge0$.`,
    takeaway: "Weak duality always gives the lower bound for minimization. Equality of optimal values, or strong duality, needs additional conditions; a matching feasible primal value certifies optimality.",
    practice: [
      { title: "Find a matching bound", question: String.raw`For $\min_{x\ge1} x^2/2$, form the dual function and find a multiplier whose bound matches the primal value.`, hint: "Use the constraint $1-x$ and minimize the Lagrangian over all real x.", answer: String.raw`The Lagrangian is $x^2/2+\lambda(1-x)$ and its minimum is at $x=\lambda$, yielding $q(\lambda)=\lambda-\lambda^2/2$. At $\lambda=1$, the bound is $1/2$, matching the feasible point $x=1$.` },
      { title: "Two support vectors", question: String.raw`An SVM has one-dimensional examples $(x_1,y_1)=(1,1)$ and $(x_2,y_2)=(-1,-1)$. Find the maximizing dual multipliers and recover the separating weight.`, hint: "The bias constraint forces the multipliers to match.", answer: String.raw`Write both multipliers as $a\ge0$. Then $w=2a$ and the dual objective is $2a-2a^2$, maximized at $a=1/2$. Thus $w=1$; the primal constraints then force $b=0$ and its loss $1/2$ matches the dual value.` }
    ]
  },
  "c:linear-and-quadratic-programming": {
    intro: "A linear program minimizes a linear objective with linear constraints. A quadratic program adds pairwise products and squares to the objective. It is convex when its symmetric quadratic matrix has no negative curvature, meaning all of its eigenvalues are nonnegative.",
    formula: String.raw`\min_x\ \tfrac12 x^\top Qx+c^\top x\quad\text{subject to }Ax\le b,\ Ex=d,\qquad Q\succeq0\ \text{for convexity};\quad Q=0\ \text{for an LP}.`,
    example: String.raw`For a fully invested two-asset portfolio with zero covariance, minimize $x^2+4y^2$ with $x+y=1$ and nonnegative weights. Substituting $x=1-y$ yields $1-2y+5y^2$ on $[0,1]$. Its slope vanishes at $y=0.2$, so the minimum-risk weights are $(0.8,0.2)$ with variance 0.8.`,
    takeaway: "Linear constraints alone do not make an objective linear or convex. When using a convex solver, verify the quadratic matrix and your constraint signs.",
    practice: [
      { title: "Budget a linear purchase", question: String.raw`Choose nonnegative $x,y$ with $x+y\le5$ to maximize $2x+3y$. Find the allocation.`, hint: "Both items use one unit of capacity; one pays more per unit.", answer: String.raw`Since $2x+3y\le3(x+y)\le15$, a value of 15 is a global upper bound. Choosing $(0,5)$ attains it.` },
      { title: "Require a minimum return", question: String.raw`In the example portfolio, asset x returns 2 percent and asset y returns 8 percent. Require a blended return of at least 5 percent. Find the minimum-variance weights and variance.`, hint: "Turn the return constraint into a lower bound on y and compare it with the unconstrained best y.", answer: String.raw`The return is $0.02+0.06y$, so $y\ge0.5$. Variance $1-2y+5y^2$ increases for $y>0.2$. The best feasible choice is $(0.5,0.5)$ with variance $0.25+4(0.25)=1.25$.` }
    ]
  },
  "c:regularisation-as-constrained-optimisation": {
    intro: "Regularisation discourages complex or large parameter choices. You can add a size penalty to the fit loss, or constrain the allowed size directly. The L1 size sums absolute coordinates; its feasible ball has axis-aligned corners where an optimal fit can leave some coordinates zero.",
    formula: String.raw`\min_w f(w)+\lambda\|w\|_1,\qquad \min_{\|w\|_1\le t} f(w),\qquad \|w\|_1=\sum_i|w_i|.`,
    example: String.raw`Minimize squared distance to $(3,1)$ under $|x|+|y|\le1$. Flipping negative coordinates cannot improve on the best nonnegative choice, and the best point uses the full budget. On $x=1-y$ the objective is $(2+y)^2+(1-y)^2=5+2y+2y^2$, minimized at $y=0$. Thus the fit hits the corner $(1,0)$.`,
    takeaway: "A penalized minimizer also minimizes the fit under a size cap equal to its own size. The mapping from penalty to cap need not be one-to-one, and L1 need not make every fitted model sparse.",
    visual: { kind: "plot", x: "weight x", y: "weight y", series: [{ label: "L1 unit boundary", points: [[-1, 0], [0, 1], [1, 0], [0, -1], [-1, 0]] }, { label: "Euclidean unit boundary", points: [[-1, 0], [-0.7071, 0.7071], [0, 1], [0.7071, 0.7071], [1, 0], [0.7071, -0.7071], [0, -1], [-0.7071, -0.7071], [-1, 0]] }], caption: "The L1 boundary has a sharp corner on each axis; the Euclidean boundary is smooth and only looks segmented because it is sampled." },
    practice: [
      { title: "Translate a penalty into a budget", question: String.raw`A minimizer of $f(w)+2\|w\|_1$ is $w=(2,0,-1)$. What size cap makes it a constrained fit minimizer, and why?`, hint: "A competing point with no larger norm and strictly smaller fit loss would also win the penalized comparison.", answer: String.raw`Use $t=|2|+0+|-1|=3$. A point with norm at most 3 and smaller $f$ would have strictly smaller penalized objective, a contradiction.` },
      { title: "Compare sparse and smooth shrinkage", question: String.raw`Find the closest point to $(3,1)$ inside the Euclidean unit disk, and compare its nonzero coordinates with the L1 solution $(1,0)$.`, hint: "The dot product with the target is largest at fixed radius when the point is parallel to it.", answer: String.raw`For any fixed radius the closest point lies along $(3,1)$; the target is outside the disk, so use the full radius one. The point $(3,1)/\sqrt{10}$ has two nonzero coordinates, whereas the L1 projection has only one.` }
    ]
  },
  "c:proximal-methods-and-soft-thresholding": {
    intro: "A proximal step balances getting close to an input point with paying a possibly nonsmooth penalty. In proximal gradient descent you first step along the smooth loss gradient, then apply the penalty's proximal map. For L1 regularisation the map is soft thresholding, which subtracts a fixed amount from each magnitude and stops at zero.",
    formula: String.raw`S_\tau(z)_i=\operatorname{sign}(z_i)\max(|z_i|-\tau,0),\qquad w^+=S_{\eta\lambda}(w-\eta\nabla f(w))\quad\text{(ISTA)}.`,
    example: String.raw`For a scalar, soft thresholding minimizes $(u-z)^2/2+\tau|u|$. Solving on the positive side gives $u=z-\tau$ when $z>\tau$, and on the negative side gives $u=z+\tau$ when $z<-\tau$. Otherwise the one-sided slopes meet at a minimum of zero. Applied to $(2,-0.7,0.2)$ at threshold 0.5 this gives $(1.5,-0.2,0)$.`,
    takeaway: "The threshold is the step size times the penalty coefficient. Hard thresholding would leave magnitudes above the threshold unchanged; soft thresholding shrinks them too.",
    visual: { kind: "plot", x: "input z", y: "soft-thresholded output", series: [{ label: "Threshold 1", points: [[-3, -2], [-2, -1], [-1, 0], [0, 0], [1, 0], [2, 1], [3, 2]] }], caption: "Inputs in the entire interval from negative one to one map to an exact zero." },
    practice: [
      { title: "Threshold signs and ties", question: String.raw`Apply soft thresholding with $\tau=0.4$ to $(-1,0.4,0.7)$.`, hint: "Subtract from absolute values, clamp at zero, and restore the sign.", answer: String.raw`The surviving magnitudes are 0.6 and 0.3 for the first and third coordinates. The result is $(-0.6,0,0.3)$.` },
      { title: "Take an ISTA regression step", question: String.raw`Let $f(w)=\|Aw-b\|_2^2/2$ with $A=\operatorname{diag}(2,1)$ and $b=(3,0.4)$. From $w=(0,0)$ take one ISTA step with $\eta=0.25$ and $\lambda=1$.`, hint: "The smooth gradient is $A^\top(Aw-b)$; threshold only after taking the smooth step.", answer: String.raw`The gradient is $(-6,-0.4)$, so the smooth step gives $(1.5,0.1)$. The threshold is 0.25, yielding $(1.25,0)$.` }
    ]
  }
});
