Object.assign(window.MATH_LESSONS, {
  "c:sets-functions-domain-and-range": {
    intro: "A set is a collection with no duplicates. A function is a rule that gives exactly one output for each allowed input. The domain is the set of allowed inputs; the range is the set of outputs actually produced. Different inputs are allowed to have the same output.",
    formula: String.raw`f:D\to C,\qquad \operatorname{range}(f)=\{f(x):x\in D\}\subseteq C`,
    visual: {kind:"plot", x:"input x", y:"output f(x)", series:[{label:"Allowed integer inputs only",mode:"points",points:[[-2,4],[-1,1],[0,0],[1,1],[2,4]]}], caption:"Squaring negative and positive inputs can give the same output. Only the five marked inputs belong to this example's domain."},
    example: "If the domain is the integers from -2 to 2 and $f(x)=x^2$, the outputs in order are 4, 1, 0, 1, 4. The range is the set {0, 1, 4}. If instead every real number is allowed, the range is every nonnegative real number.",
    takeaway: "The rule alone does not always state the domain. An application can restrict inputs further, such as a latency model that only accepts nonnegative times.",
    practice: [
      {title:"Spot the invalid input",question:String.raw`What real inputs are allowed for $f(x)=1/\sqrt{x-2}$?`,hint:"The square root must exist and the denominator cannot be zero.",answer:String.raw`The square root requires $x-2\ge 0$. Zero in the denominator rules out $x=2$, leaving $x>2$.`},
      {title:"Clipped risk scores",question:"A service clips every real-valued score below 0 to 0 and every score above 1 to 1. What is the range? Can a downstream service recover the original score exactly from a clipped 1?",hint:"Within 0 to 1 the service leaves scores alone. Think about which inputs map to the right endpoint.",answer:"The range is [0, 1]. A clipped 1 could have come from 1, 2, or any input above 1. Clipping kept the bound but lost information, so there is no unique inverse there."}
    ]
  },
  "c:summation-and-product-notation": {
    intro: "Sigma means add; capital pi means multiply. The letter under the symbol is a counting variable. Start at the lower bound, evaluate the expression once per index, and stop at the upper bound, including that last term.",
    formula: String.raw`\sum_{i=1}^{n}a_i=a_1+\cdots+a_n,\qquad \prod_{i=1}^{n}a_i=a_1\cdots a_n`,
    example:"For scores 2, 4, and 9, the sum is 15, the mean is $15/3=5$, and the product is $2(4)(9)=72$. A mean needs its factor of $1/n$; the sum symbol alone does not divide.",
    takeaway:"A zero term leaves the sum alone but makes a product zero. An empty sum is 0 and an empty product is 1, which makes both operations compose cleanly.",
    practice:[
      {title:"Read an indexed expression",question:String.raw`Evaluate $\sum_{i=2}^{4} (2i-1)$.`,hint:"Write one term for each index: 2, 3, 4.",answer:"The terms are 3, 5, and 7. Their sum is 15."},
      {title:"Reliability across stages",question:"A batch needs three independent stages to pass, with probabilities 0.9, 0.8, and 0.95. What is the probability the batch passes? Would adding the probabilities work?",hint:"All three events need to happen; independence lets you multiply.",answer:"The product is $0.9(0.8)(0.95)=0.684$, or 68.4%. Their sum is 2.65, not a probability of all three succeeding. Without independence you would need joint or conditional probabilities."}
    ]
  },
  "c:exponentials-and-logarithms": {
    intro:"An exponential repeats multiplication: $2^3=8$. A logarithm asks the inverse question: to what power must the base be raised to get this number? The natural logarithm uses base $e$, the same base as the function exp that appears throughout calculus.",
    formula:String.raw`\log_b(x)=y\ \Longleftrightarrow\ b^y=x,\qquad \ln(ab)=\ln a+\ln b\quad(a,b>0)`,
    visual:{kind:"plot",x:"input x",y:"output",series:[{label:"$2^x$",points:[[-3,.125],[-2,.25],[-1,.5],[0,1],[1,2],[2,4],[3,8]]},{label:String.raw`$\log_2 x$`,points:[[.125,-3],[.25,-2],[.5,-1],[1,0],[2,1],[4,2],[8,3]]}],caption:"Switching the input and output coordinates switches an exponential point to a point on its inverse logarithm."},
    example:"A quantity that doubles once per hour has value $5(2^t)$ after $t$ hours. To reach 40 you need $2^t=8$, so the time is $t=3$. Changing the initial amount changes the factor 5, not the doubling rate.",
    takeaway:"A real logarithm takes a positive input, and the base must be positive and not 1. The product rule does not turn the log of a sum into a sum of logs.",
    practice:[
      {title:"Invert an exponential",question:String.raw`Solve $3^x=27$ and explain $\log_3 27$.`,hint:"Write 27 as a power of 3.",answer:"Since $27=3^3$, the unknown exponent and the logarithm are both 3."},
      {title:"Compare tiny likelihoods",question:String.raw`Model A assigns independent observations probabilities $10^{-80}$ and $10^{-70}$; B assigns $10^{-81}$ and $10^{-68}$. Using base-10 logs, compare the joint likelihoods.`,hint:"Add the log scores and remember that the logarithm preserves order.",answer:"The log scores are -150 and -149. B has the larger joint likelihood, by a factor of 10. Logs let you compare without multiplying tiny values directly."},
      {title:"Estimate a telemetry retention window",question:"A cache rewrites and retains 75% of its entries each day. Starting with 1,000 entries and assuming no new entries, after how many whole days will the expected number first be below 100?",hint:"Write the expectation as an exponential; dividing by a negative logarithm reverses the inequality.",answer:String.raw`Solve $1000(0.75)^t<100$. This gives $t>\ln(0.1)/\ln(0.75)\approx8.004$. The first whole day is 9; after 8 days the expectation is still about 100.11.`}
    ]
  },
  "c:the-sigmoid-and-logistic-functions": {
    intro:"A model can produce any real score, called a logit. The logistic sigmoid turns it into a number strictly between 0 and 1. A zero score becomes one-half; larger scores approach 1 and smaller scores approach 0. Logistic regression interprets that output as a model probability for the positive class.",
    formula:String.raw`\sigma(z)=\frac{1}{1+e^{-z}},\qquad \ln\frac{p}{1-p}=z \quad\text{when }p=\sigma(z)`,
    visual:{kind:"plot",x:"logit z",y:"probability",series:[{label:"Logistic sigmoid",points:[[-6,.0025],[-4,.018],[-3,.047],[-2,.119],[-1,.269],[0,.5],[1,.731],[2,.881],[3,.953],[4,.982],[6,.9975]]}],caption:"The midpoint is 0.5 at a logit of zero. Changes near either end affect the probability less than the same changes near zero."},
    example:String.raw`If $z=\ln 3$, then $e^{-z}=1/3$, so $p=1/(1+1/3)=3/4$. The odds $p/(1-p)$ are three to one. The logit is the natural log of those odds.`,
    takeaway:"A probability estimate is not a class decision. Choose a threshold for the consequences of errors, and check calibration if the numeric probabilities matter.",
    practice:[
      {title:"Use the midpoint",question:"What probability does a logit of 0 produce? Which of -2 and 2 produces the larger probability?",hint:"The curve is increasing, and $e^0=1$.",answer:"Zero maps to 0.5. The logit 2 gives about 0.881; -2 gives about 0.119."},
      {title:"Threshold without evaluating exp",question:"A fraud rule flags predictions whose probability is at least 0.8. What logit threshold is equivalent? Would a logit of 1.2 trigger it?",hint:"Find the odds for probability 0.8 and take the natural log.",answer:String.raw`The odds are $0.8/0.2=4$. The logit threshold is $\ln 4\approx1.386$. A logit of 1.2 does not trigger it.`},
      {title:"Interpret a logistic regression coefficient",question:String.raw`A feature increases the logit by $\ln 2$ for every unit it rises. Does increasing the feature by one double the probability? If the initial probability is 0.2, what is the new probability?`,hint:"Additions in log-odds become multiplications in odds.",answer:"It doubles the odds, not the probability. The initial odds are $0.2/0.8=0.25$, new odds 0.5, and new probability $0.5/(1+0.5)=1/3$."}
    ]
  },
  "c:polynomials-and-function-composition": {
    intro:"A polynomial adds powers of its input weighted by constants. A quadratic has highest power 2, so it can bend rather than follow a straight line. Composition is a different idea: take one function's output and feed it into another function.",
    formula:String.raw`p(x)=a_0+a_1x+\cdots+a_dx^d,\qquad (g\circ f)(x)=g(f(x))`,
    visual:{kind:"flow",steps:["Start with the raw value $x$","Apply $f$ to make a feature","Feed that feature to $g$"],caption:"Read a composed expression from the inside out. The order determines which values each operation sees."},
    example:"Let $f(x)=x+1$ and $g(x)=x^2$. At $x=2$, applying $f$ then $g$ gives $g(3)=9$. Applying $g$ then $f$ gives $f(4)=5$. Even simple functions change meaning when swapped.",
    takeaway:"A regression can be linear in its fitted coefficients while nonlinear in its raw input, as in $w_0+w_1x+w_2x^2$.",
    practice:[
      {title:"Work from the inside out",question:"For $p(x)=1+2x+x^2$, what is $p(3)$? What is its degree?",hint:"Substitute first; the degree is the highest power with a nonzero coefficient.",answer:"The value is $1+6+9=16$. The degree is 2."},
      {title:"Debug a preprocessing order",question:"A sensor model first subtracts 10 from a reading and then squares the result. For reading 12, compare the intended feature with what a pipeline produces if it squares first.",hint:"Write the operations as $(x-10)^2$ and $x^2-10$.",answer:"The intended feature is $(12-10)^2=4$. Squaring first gives $144-10=134$. A feature mismatch of this kind can break inference even when the model weights are correct."}
    ]
  },
  "c:absolute-value-max-and-piecewise-functions": {
    intro:"Absolute value is distance from zero, so it never returns a negative number. A piecewise function uses different rules in different input regions. ReLU keeps positive inputs and replaces negative ones with zero. Hinge loss uses that same cutoff to penalize predictions whose signed margin, the product of label and score, falls short of one.",
    formula:String.raw`\begin{aligned}|x|&=\begin{cases}-x & x<0\\x & x\ge0\end{cases}\\ \operatorname{ReLU}(x)&=\max(0,x)\\ \ell_{\text{hinge}}(y,s)&=\max(0,1-ys),\qquad y\in\{-1,1\}\end{aligned}`,
    visual:{kind:"plot",x:"input x",y:"output",series:[{label:"Absolute value",points:[[-3,3],[0,0],[3,3]]},{label:"ReLU",points:[[-3,0],[0,0],[3,3]]}],caption:"Absolute value flips negatives upward. ReLU replaces them with zero. The two agree for positive inputs."},
    example:"A forecast of 8 for an actual value of 11 has signed error $8-11=-3$. Its absolute error is 3, but its positive over-forecast penalty $\\max(0,8-11)$ is 0. The correct function depends on which error you want to count.",
    takeaway:"Check the rule right at a boundary. The two pieces can meet at the same value without having the same slope, as ReLU shows at zero.",
    practice:[
      {title:"Solve a distance inequality",question:"Which real inputs satisfy $|x-5|<2$?",hint:"Translate it to a distance on the number line.",answer:"The input must be less than 2 units away from 5, so $3<x<7$. The endpoints are excluded because the inequality is strict."},
      {title:"Bill only excess usage",question:"A service charges 2 units for every request beyond 100. Give an expression for the extra charge and compute it for 90, 100, and 115 requests.",hint:"The charge must not go negative if usage is below the threshold.",answer:String.raw`The charge is $2\max(0,n-100)$. It gives 0, 0, and 30 for the three cases. At the threshold it is zero, and beyond it each extra request adds 2.`},
      {title:"Score a classifier's margin",question:"For a negative label $y=-1$, compare the hinge losses at scores $s=-2$, $s=-0.4$, and $s=0.2$. Why can a correct prediction still receive a penalty?",hint:"Compute the signed margin $ys$ before taking the maximum.",answer:"The margins are 2, 0.4, and -0.2, so the losses are 0, 0.6, and 1.2. The middle score predicts the correct sign, but its margin is less than 1. Hinge loss rewards a margin, not just a correct sign."}
    ]
  },
  "c:inequalities-and-the-triangle-inequality": {
    intro:"An inequality compares values instead of setting them equal. You can add the same quantity to both sides, but multiplying or dividing by a negative flips the direction. The triangle inequality says a direct distance cannot exceed the length of a route with an intermediate stop.",
    formula:String.raw`|a+b|\le |a|+|b|,\qquad d(x,z)\le d(x,y)+d(y,z)`,
    example:"If two signed corrections are +5 and -3, the net change has size 2 while the total individual sizes add to 8. The triangle inequality gives a safe upper bound even if you do not know whether the corrections reinforce or cancel.",
    takeaway:"An upper bound is not a prediction that the value will reach it. The distance version needs a distance with the triangle property; not every similarity score is one.",
    practice:[
      {title:"Divide by a negative",question:String.raw`Solve $-2x+1\le 7$.`,hint:"Subtract 1 first; dividing by -2 reverses the comparison.",answer:String.raw`This gives $-2x\le6$, then $x\ge-3$. Substituting $x=0$ checks which side of the cutoff belongs.`},
      {title:"Filter without computing a distance",question:"A query is 9 units from a cluster center. Every member is within 2 units of the center. Can any member be within 5 units of the query?",hint:"A route from the query to the center can go through the member.",answer:String.raw`If the query-to-member distance were $d$, then $9\le d+2$. Thus $d\ge7$, and no member qualifies. This is a safe way to skip a cluster when your distance obeys the triangle inequality.`},
      {title:"Bound a forecast under sensor error",question:String.raw`A forecast changes by $3e_1-2e_2$ when two sensors err by $e_1$ and $e_2$. If their magnitudes are at most 0.1 and 0.2, what is the worst-case change in magnitude? Can that bound be attained?`,hint:"Bound each signed contribution separately, then choose errors that reinforce each other.",answer:String.raw`The change is bounded by $3(0.1)+2(0.2)=0.7$. Taking $e_1=0.1$ and $e_2=-0.2$ gives $+0.7$, so the bound is tight if the two extremes can occur together.`}
    ]
  },
  "c:greek-letters-and-common-ml-notation": {
    intro:"Greek letters are labels, not special operations. Common choices are theta for model parameters, mu for a mean, sigma for standard deviation, and eta for a learning rate. Read definitions before you assume a meaning: the same sigma can label a sigmoid in another chapter.",
    formula:String.raw`\theta_{t+1}=\theta_t-\eta g_t,\qquad \hat y=f_\theta(x)`,
    example:"In the first expression, $t$ is the step number, $g_t$ is the gradient at the current step, and $\\eta$ controls step size. In the second expression, the hat distinguishes the predicted output from the observed $y$, and the subscript indicates which model parameters are being used.",
    takeaway:"Distinguish an index such as $x_i$ from a power such as $x^i$. Subscripts, hats, and bold type are conventions, not promises that authors all use the same notation.",
    practice:[
      {title:"Read an update aloud",question:String.raw`For $\theta_t=2$, $g_t=3$, and $\eta=0.1$, what is $\theta_{t+1}$?`,hint:"Multiply the gradient by the learning rate before subtracting.",answer:"The update subtracts $0.1(3)=0.3$ from 2, giving 1.7."},
      {title:"Audit a prediction table",question:String.raw`A batch has 3 observed labels $y_i$ and 3 predictions $\hat y_i$. Describe $\frac{1}{3}\sum_{i=1}^3(y_i-\hat y_i)^2$ and identify an indexing mistake that would invalidate it.`,hint:"The two indexed values in each term refer to the same observation.",answer:"Subtract matched labels and predictions, square each difference, then average. Pairing a prediction with a different row after shuffling changes the errors even if all values themselves are unchanged."}
    ]
  }
});
