Object.assign(window.MATH_LESSONS, {
  "c:sets-functions-domain-and-range": {
    intro: "A set is a collection with no duplicates. A function is a rule that gives exactly one output for each allowed input. The domain is the set of allowed inputs; the range is the set of outputs actually produced. Different inputs are allowed to have the same output.",
    formula: String.raw`f:D\to C,\qquad \operatorname{range}(f)=\{f(x):x\in D\}\subseteq C`,
    visual: {kind:"plot",x:"input x",y:"output f(x)",series:[{label:"Allowed integer inputs only",mode:"points",points:[[-2,4],[-1,1],[0,0],[1,1],[2,4]]}],caption:"Squaring negative and positive inputs can give the same output. Only the five marked inputs belong to this example's domain."},
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Count order routings, onto maps and the chance every exchange is used",
        problem: "An interviewer says: \"A smart order router sends each of 5 distinct orders to one of 3 exchanges, uniformly and independently. How many different routings exist, how many use all three exchanges, and what is the probability that a random routing touches every exchange?\"",
        steps: [
          "A routing gives every order exactly one exchange, so it is a function from the 5-element domain to the 3-element codomain. Each order has 3 independent choices, so there are $3^5=243$ functions.",
          String.raw`"Uses all three exchanges" means the range equals the whole codomain, that is, the function is onto. Count the complement by inclusion-exclusion. Let $A_j$ be the routings that never use exchange $j$. Then $|A_j|=2^5=32$, $|A_i\cap A_j|=1^5=1$, and $|A_1\cap A_2\cap A_3|=0$ because every order must go somewhere.`,
          String.raw`The union has size $3\cdot32-3\cdot1+0=93$, so the number of onto routings is $243-93=150$. In closed form this is $\sum_{j=0}^{3}(-1)^j\binom3j(3-j)^5=243-96+3-0=150$.`,
          String.raw`Cross-check with a different decomposition. The 5 orders split into 3 nonempty unlabeled groups in $S(5,3)=25$ ways, and the groups can be matched to the 3 exchanges in $3!=6$ ways, giving $25\times6=150$.`,
          String.raw`Cross-check by group sizes. Pattern $(3,1,1)$: choose the busy exchange (3 ways), choose its 3 orders ($\binom53=10$), and place the other 2 orders on the 2 remaining exchanges (2 ways): 60 routings. Pattern $(2,2,1)$: choose the exchange with a single order (3), choose that order (5), and split the other 4 orders into two pairs assigned to the other two exchanges ($\binom42=6$): 90 routings. Total $60+90=150$.`
        ],
        result: String.raw`There are 243 routings and 150 of them are onto, so the probability is $150/243=50/81\approx0.617$. About 38% of random routings leave at least one exchange idle. The skill being tested is to translate the words into function language (domain, codomain, range) and then count the right set with inclusion-exclusion.`
      },
      {
        tag: "Real world · portfolio risk",
        title: "Domain and range of a volatility-targeting position rule",
        problem: String.raw`A risk team sizes each position as $w(\sigma)=\min\!\big(3,\;0.10/\sigma\big)$, where $\sigma$ is the annualized volatility estimated from a rolling window of returns and $w$ is leverage. They ask: which inputs are legal, which outputs can occur, and can we recover $\sigma$ from a logged position?`,
        steps: [
          String.raw`The formula divides by $\sigma$, and a volatility is nonnegative, so the domain is $\sigma>0$. Zero is excluded. A stale price feed produces a window of identical prices and $\sigma=0$. In NumPy, $0.10/0$ returns infinity, and $\min(3,\infty)=3$ silently gives the largest position exactly when the data is broken, so the code must treat $\sigma=0$ as missing data.`,
          String.raw`Evaluate three legal inputs: $\sigma=0.02$ gives $0.10/0.02=5$, capped to 3. $\sigma=0.05$ gives 2. $\sigma=0.20$ gives 0.5. The cap binds when $0.10/\sigma\ge3$, that is, when $\sigma\le0.10/3\approx0.0333$.`,
          String.raw`Find the range by pieces. For $\sigma>0.0333$ the output $0.10/\sigma$ is strictly decreasing and takes every value in $(0,3)$ but never reaches 0. For $\sigma\le0.0333$ the output is exactly 3. Together, $\operatorname{range}(w)=(0,3]$.`,
          String.raw`The function is one-to-one on $\sigma>0.0333$, where $\sigma=0.10/w$ recovers the input. It is many-to-one on $(0,0.0333]$, where every input maps to 3. A logged position of exactly 3 therefore tells you only that volatility was at most 3.33%, not its value.`,
          String.raw`Compose the rule with the estimator: $w\circ\hat\sigma$ is defined only on windows where $\hat\sigma>0$. A common repair is to floor the estimate, $\hat\sigma\leftarrow\max(\hat\sigma,\sigma_{\min})$, which makes the domain every nonnegative estimate and also keeps the cap from being triggered by bad data.`
        ],
        result: String.raw`The domain is $\sigma>0$, the range is $(0,3]$, and the rule cannot be inverted where the cap binds. Practical decisions: store $\sigma$ alongside the position so the log is lossless, and handle $\sigma=0$ explicitly (floor it or go flat) rather than letting floating-point infinity trigger maximum leverage.`
      }
    ],
    takeaway: "The rule alone does not always state the domain. An application can restrict inputs further, such as a latency model that only accepts nonnegative times.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Domain of a composite expression",
        question: String.raw`Find the domain of $h(x)=\dfrac{\sqrt{\ln(x-1)}}{x-3}$, and find the range of the numerator $g(x)=\sqrt{\ln(x-1)}$ on its domain. State which condition each layer of the formula imposes.`,
        hint: "Work from the inside out. The argument of ln must be positive, the argument of the square root must be nonnegative, and the denominator must be nonzero.",
        answer: [
          String.raw`Innermost layer: $\ln(x-1)$ needs $x-1>0$, so $x>1$.`,
          String.raw`Middle layer: $\sqrt{\ln(x-1)}$ needs $\ln(x-1)\ge0$. Since $\ln$ is increasing and $\ln1=0$, this means $x-1\ge1$, so $x\ge2$. The endpoint $x=2$ is allowed because the square root of 0 exists.`,
          String.raw`Outer layer: the denominator $x-3$ must be nonzero, so $x\ne3$. At $x=3$ the numerator is $\sqrt{\ln2}\approx0.833$, which is fine, but the division is not. The domain is $[2,3)\cup(3,\infty)$.`,
          String.raw`Range of the numerator: on $[2,\infty)$ the quantity $x-1$ covers $[1,\infty)$, so $\ln(x-1)$ covers $[0,\infty)$, and the square root covers $[0,\infty)$. The range is $[0,\infty)$.`,
          String.raw`Common traps: stopping at $x>1$ (only the first condition), writing $x>2$ instead of $x\ge2$, and forgetting that the numerator's domain and the full function's domain differ by the single point $x=3$.`
        ]
      },
      {
        tag: "Real world · data engineering",
        title: "A lookup table that is not a function",
        question: "A feature store maps each user_id to a segment label, and a join attaches that label to every event row. One user_id appears twice in the lookup table with two different segments, and that user has 40 events. How many rows does the join return for this user, why does it mean the lookup is not a function, and which checks would you add?",
        hint: "A function gives exactly one output for each allowed input. Count how many output rows each event produces when its key matches twice.",
        answer: [
          "A function must assign exactly one output to each input in its domain. Two lookup rows with the same key and different segments assign two outputs to one input, so the table is a relation but not a function.",
          String.raw`A join pairs every event with every matching lookup row, so this user's 40 events become $40\times2=80$ rows. Nothing errors. Row counts grow, and any sum over the joined table (revenue, clicks) counts this user twice. If that user generated 200,000 USD of revenue, the report shows 400,000 USD.`,
          "The bug is silent and shows up only as slightly inflated metrics, so add guards: assert that the number of lookup rows equals the number of distinct keys before joining, and assert that the row count after the join equals the row count of the event table. In pandas, merge(..., validate=\"m:1\") enforces that each event matches at most one lookup row.",
          "Repair the data by making the mapping a function with an explicit rule, for example keep the row with the latest effective date. If the segment legitimately changes over time, make the domain the pair (user_id, date) with non-overlapping validity intervals so that each pair still has exactly one output."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Injective and onto: what a composition tells you about its parts",
        question: String.raw`Let $f:A\to B$ and $g:B\to C$. Prove that if $g\circ f$ is injective then $f$ is injective, and give an example where $g\circ f$ is injective but $g$ is not. State and justify the matching result for surjectivity, and explain what it says about an autoencoder that reconstructs its training data exactly.`,
        hint: "Assume $f(a_1)=f(a_2)$ and apply $g$ to both sides. For the counterexamples, let $B$ be bigger than the part of it that $f$ actually reaches.",
        answer: [
          String.raw`Suppose $f(a_1)=f(a_2)$. Applying $g$ gives $(g\circ f)(a_1)=(g\circ f)(a_2)$. Injectivity of $g\circ f$ forces $a_1=a_2$, so $f$ is injective.`,
          String.raw`$g$ need not be injective. Take $f:\mathbb R\to\mathbb R^2$, $f(x)=(x,0)$ and $g:\mathbb R^2\to\mathbb R$, $g(x,y)=x$. Then $g\circ f$ is the identity, which is injective, but $g(1,0)=g(1,5)=1$. The map $g$ is allowed to collapse points that $f$ never reaches.`,
          String.raw`Surjective analogue: if $g\circ f$ is onto $C$, then $g$ is onto. Any $c\in C$ equals $g(f(a))$ for some $a$, so $c=g(b)$ with $b=f(a)$. Again $f$ need not be onto: in the same example $g\circ f$ is onto $\mathbb R$, yet $f$ misses every point of $\mathbb R^2$ with $y\ne0$.`,
          String.raw`Autoencoder reading: if decoder-after-encoder reproduces every training input, $g\circ f=\mathrm{id}$, then the encoder $f$ is injective on that data, so the bottleneck lost no information about it, and the decoder $g$ is onto the data space. The decoder may still be many-to-one on codes that no training example produces. A perfect training reconstruction does not mean the decoder is invertible everywhere.`
        ]
      }
    ]
  },
  "c:summation-and-product-notation": {
    intro: "Sigma means add; capital pi means multiply. The letter under the symbol is a counting variable. Start at the lower bound, evaluate the expression once per index, and stop at the upper bound, including that last term.",
    formula: String.raw`\sum_{i=1}^{n}a_i=a_1+\cdots+a_n,\qquad \prod_{i=1}^{n}a_i=a_1\cdots a_n`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Prove the variance shortcut and know when it fails",
        problem: String.raw`An interviewer asks: "Show that $\sum_{i=1}^{n}(x_i-\bar x)^2=\sum_{i=1}^{n}x_i^2-n\bar x^2$. Use it to get the sample variance of five daily returns, in percent: 2, -1, 4, 3 and 0. Then tell me when this shortcut is dangerous in floating point."`,
        steps: [
          String.raw`Expand the square inside the sum: $\sum(x_i-\bar x)^2=\sum x_i^2-2\bar x\sum x_i+\sum\bar x^2$. This uses linearity of $\sum$. The mean $\bar x$ does not depend on $i$, so it comes out of the sum, and a sum of the constant $\bar x^2$ over $n$ indices is $n\bar x^2$.`,
          String.raw`Substitute $\sum x_i=n\bar x$. The middle term becomes $-2n\bar x^2$, so the total is $\sum x_i^2-2n\bar x^2+n\bar x^2=\sum x_i^2-n\bar x^2$.`,
          String.raw`Data: $n=5$, $\sum x_i=8$ so $\bar x=1.6$, and $\sum x_i^2=4+1+16+9+0=30$. The shortcut gives $30-5(1.6)^2=30-12.8=17.2$.`,
          String.raw`Direct check: the deviations are $0.4,-2.6,2.4,1.4,-1.6$, with squares $0.16,6.76,5.76,1.96,2.56$, which add to 17.2. The sample variance divides by $n-1=4$: $s^2=17.2/4=4.3$ and $s=\sqrt{4.3}\approx2.074$ percent.`,
          String.raw`Numerical danger: when the mean is large compared with the spread, $\sum x_i^2$ and $n\bar x^2$ are huge and nearly equal, so subtracting them cancels almost every significant digit. Shift the same five returns by $10^9$ (for example, price-like values near a billion): the true sum of squared deviations is still 17.2, but the shortcut in float64 returns 0.0, and with a shift of $10^8$ it returns 24. Production code uses a two-pass formula or Welford's online update instead.`
        ],
        result: String.raw`The identity is exact, and $s^2=4.3$ (percent squared), $s\approx2.07$ percent. The same algebra underlies streaming variance and the $\mathbb E[X^2]-\mathbb E[X]^2$ formula, but in floating point you should center the data (or use Welford) before squaring when the mean dominates the spread.`
      },
      {
        tag: "Real world · fund performance",
        title: "Why the average yearly return overstates what an investor earned",
        problem: "A fund reports yearly returns of +20%, -15% and +10%, and its marketing sheet says \"average return 5% per year\". An investor put in 1,000,000 USD at the start. What is the ending value, what constant yearly return would have produced it, and why do the two averages differ?",
        steps: [
          String.raw`The sheet's number is the arithmetic mean, a sum: $\frac13\sum_{i=1}^{3}r_i=\frac{0.20-0.15+0.10}{3}=0.05$. Sums describe the average of the yearly numbers, but wealth compounds by multiplication, so a sum is the wrong operator for ending value.`,
          String.raw`Ending wealth is a product: $V_3=V_0\prod_{i=1}^{3}(1+r_i)=1{,}000{,}000\times1.20\times0.85\times1.10=1{,}122{,}000$ USD.`,
          String.raw`The constant yearly return $g$ with the same result solves $(1+g)^3=1.122$, so $1+g=1.122^{1/3}\approx1.0391$ and $g\approx3.91\%$. That is the geometric mean.`,
          String.raw`If the fund had really earned a constant 5%, the ending value would be $1.05^3\times1{,}000{,}000=1{,}157{,}625$ USD. The marketing figure overstates the outcome by 35,625 USD.`,
          String.raw`Logs turn the product into a sum: $\sum\ln(1+r_i)=0.1823-0.1625+0.0953=0.1151$. Dividing by 3 gives 0.03837, and $e^{0.03837}=1.0391$, matching the geometric mean. This is why systems store log returns: they add across time and can be averaged.`,
          String.raw`Sanity check: the arithmetic mean must be at least the geometric mean ($5\%\ge3.91\%$). The gap is close to half the variance of the returns: the deviations from 5% are $0.15,-0.20,0.05$, so the variance is $0.065/3\approx0.0217$ and half of it is $0.0108$, versus an observed gap of $0.0109$.`
        ],
        result: String.raw`The investor ends with 1,122,000 USD, equivalent to 3.91% per year, not 5%. The difference grows with volatility (the "volatility drag" is about $\sigma^2/2$). When reading a performance claim, check whether it is an arithmetic mean (a sum) or a compounded rate (a product).`
      }
    ],
    takeaway: "A zero term leaves the sum alone but makes a product zero. An empty sum is 0 and an empty product is 1, which makes both operations compose cleanly.",
    practice: [
      {
        tag: "Interview · quant research",
        title: "Telescoping sums and a bound without a formula",
        question: String.raw`Evaluate $\sum_{k=1}^{n}\frac{1}{k(k+1)}$ in closed form and compute it for $n=99$. Then use the same idea to show that $\sum_{k=1}^{\infty}\frac{1}{k^2}$ is finite, and explain why "the terms go to zero" would not have been enough.`,
        hint: String.raw`Split $\frac{1}{k(k+1)}$ into a difference of two simple fractions so that neighboring terms cancel. For the second part compare $\frac1{k^2}$ with $\frac{1}{k(k-1)}$ for $k\ge2$.`,
        answer: [
          String.raw`Partial fractions: $\frac1k-\frac1{k+1}=\frac{(k+1)-k}{k(k+1)}=\frac{1}{k(k+1)}$.`,
          String.raw`The sum telescopes: $(1-\tfrac12)+(\tfrac12-\tfrac13)+\cdots+(\tfrac1n-\tfrac1{n+1})=1-\frac1{n+1}=\frac{n}{n+1}$. For $n=99$ the value is $99/100=0.99$. Sanity checks: $n=1$ gives $1/2$, and $n=2$ gives $1/2+1/6=2/3$.`,
          String.raw`For $k\ge2$, $k^2>k(k-1)$, so $\frac1{k^2}<\frac1{k(k-1)}=\frac1{k-1}-\frac1k$. Summing from $k=2$ to $n$ gives at most $1-\frac1n<1$, so every partial sum of $\sum1/k^2$ is below $2$. The partial sums increase and are bounded, so the series converges (its value is $\pi^2/6\approx1.645$).`,
          String.raw`Trap: terms tending to zero is necessary but not sufficient. The harmonic series $\sum1/k$ has terms going to zero yet diverges. The telescoping comparison is what separates the two cases.`
        ]
      },
      {
        tag: "Real world · data engineering",
        title: "Average pairwise squared difference without the quadratic loop",
        question: String.raw`A monitoring job must report the average squared difference between all pairs of latencies from 200,000 requests, about $2\times10^{10}$ pairs. Show that $\sum_{i<j}(a_i-a_j)^2=n\sum_i a_i^2-\big(\sum_i a_i\big)^2$, verify it on the latencies 1, 3, 4 and 8 ms, and state the cost of the fast method.`,
        hint: "Start with the double sum over all ordered pairs (i, j), expand the square, and notice that a double sum of a product of separate factors splits into a product of two sums.",
        answer: [
          String.raw`Over all ordered pairs, $\sum_i\sum_j(a_i-a_j)^2=\sum_i\sum_j a_i^2-2\sum_i\sum_j a_ia_j+\sum_i\sum_j a_j^2=n\sum a^2-2\big(\sum a\big)^2+n\sum a^2$. The cross term factorizes because $\sum_i\sum_j a_ia_j=(\sum_i a_i)(\sum_j a_j)$.`,
          String.raw`This equals $2\big[n\sum a^2-(\sum a)^2\big]$. The ordered sum counts every unordered pair twice and the diagonal terms $i=j$ are zero, so $\sum_{i<j}(a_i-a_j)^2=n\sum a^2-(\sum a)^2$.`,
          String.raw`Check on 1, 3, 4, 8: $n=4$, $\sum a=16$, $\sum a^2=90$, so the formula gives $4\cdot90-256=104$. The six pairs give $4+9+49+1+25+16=104$.`,
          String.raw`The average over the $n(n-1)/2=6$ pairs is $104/6\approx17.33$. This equals twice the sample variance: $\sum(a-\bar a)^2=26$, so $s^2=26/3\approx8.667$ and $2s^2\approx17.33$.`,
          String.raw`Cost: one pass accumulating $\sum a$ and $\sum a^2$ is $O(n)$, so 200,000 requests need 200,000 updates instead of $200{,}000\times199{,}999/2\approx2.0\times10^{10}$ pair evaluations. Accumulate with a stable method (Welford) when latencies are large, for the cancellation reason in the variance shortcut.`
        ]
      },
      {
        tag: "Interview · quant trading",
        title: "Swap the order of a double sum",
        question: String.raw`A strategy adds a signal of $j$ units on day $j$, so its position on day $i$ is $p_i=\sum_{j=1}^{i}j$. Over the first $n=10$ days its total holding is $\sum_{i=1}^{n}p_i$. Compute it two ways: with closed forms, and by swapping the order of summation so that each signal is counted by the number of days it is held. What goes wrong with a naive swap?`,
        hint: String.raw`The pairs $(i,j)$ live in the triangle $1\le j\le i\le n$. Fix $j$ and ask which values of $i$ are included.`,
        answer: [
          String.raw`Closed form: $p_i=i(i+1)/2$, so $T=\frac12\big(\sum i^2+\sum i\big)=\frac12(385+55)=220$ for $n=10$.`,
          String.raw`Swap: the same pairs satisfy, for fixed $j$, $i=j,\ldots,n$, which is $n-j+1$ values. So $T=\sum_{j=1}^{n}j\,(n-j+1)$. This is valid because both double sums add the same finite set of terms.`,
          String.raw`Evaluate for $n=10$: $\sum_j j(11-j)=11\cdot55-385=605-385=220$, matching the first method.`,
          String.raw`Interpretation: signal $j$ is held for $n-j+1$ days, so the first signal counts 10 times and the last only once. In general $T=n(n+1)(n+2)/6$, which is $10\cdot11\cdot12/6=220$.`,
          String.raw`Trap: swapping the symbols without changing the limits, $\sum_{j=1}^{n}\sum_{i=1}^{n}j$, sums over the full square and gives $10\times55=550$, not 220. When the inner limit depends on the outer index, the region is a triangle and the new limits must describe the same triangle.`
        ]
      }
    ]
  },
  "c:exponentials-and-logarithms": {
    intro: "An exponential repeats multiplication: $2^3=8$. A logarithm asks the inverse question: to what power must the base be raised to get this number? The natural logarithm uses base $e$, the same base as the function exp that appears throughout calculus.",
    formula: String.raw`\log_b(x)=y\ \Longleftrightarrow\ b^y=x,\qquad \ln(ab)=\ln a+\ln b\quad(a,b>0)`,
    visual: {kind:"plot",x:"input x",y:"output",series:[{label:"$2^x$",points:[[-3,0.125],[-2,0.25],[-1,0.5],[0,1],[1,2],[2,4],[3,8]]},{label:String.raw`$\log_2 x$`,points:[[0.125,-3],[0.25,-2],[0.5,-1],[1,0],[2,1],[4,2],[8,3]]}],caption:"Switching the input and output coordinates switches an exponential point to a point on its inverse logarithm."},
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Derive the rule of 72 and say when it breaks",
        problem: "An interviewer asks: \"Money grows at 8% a year, compounded annually. Roughly how long to double? Why is 72 used rather than 69.3, and when would you stop trusting the rule?\"",
        steps: [
          String.raw`Doubling means $(1.08)^t=2$. Take natural logs of both sides: $t\ln1.08=\ln2$, so $t=\ln2/\ln1.08\approx0.6931/0.07696\approx9.006$ years. Check: $1.08^9\approx1.999$.`,
          String.raw`To see where 72 comes from, expand $\ln(1+r)=r-\tfrac{r^2}{2}+\tfrac{r^3}{3}-\cdots\approx r\big(1-\tfrac r2\big)$. Then $t\approx\dfrac{0.6931}{r}\Big(1+\dfrac r2\Big)=\dfrac{0.6931}{r}+0.3466$. With the rate written as a percentage $R=100r$, this is $t\approx69.3/R+0.35$.`,
          "At $R=8$ the approximation gives $8.66+0.35=9.01$, very close to the exact 9.006. The number 72 is just a convenient constant near $69.3+0.35R$ for rates around 8 to 10, and it has many divisors (2, 3, 4, 6, 8, 9, 12) so mental division works.",
          "Check where it fails: at $R=1$ the exact answer is 69.66 years but $72/1=72$ (3% too high). At $R=20$ the exact answer is 3.80 years but $72/20=3.6$ (5% too low). At $R=50$ the exact value is 1.71 years against $72/50=1.44$.",
          String.raw`For continuous compounding the doubling time is exactly $\ln2/r=69.3/R$, so 69 or 70 is the right numerator there. For very high rates use $\ln2/\ln(1+r)$ directly.`
        ],
        result: String.raw`Doubling takes about 9.0 years at 8%. The rule of 72 is a good mental shortcut for roughly 6% to 10% annual compounding, and its error comes from the second-order term of $\ln(1+r)$. The deeper point is that logarithms turn "how long until growth by a factor" into division.`
      },
      {
        tag: "Real world · LLM evaluation",
        title: "Score a passage and combine two candidates without underflow",
        problem: "An evaluation harness scores a 1,000-token passage. The model's per-token probabilities have a geometric mean of 0.02. Multiplying the probabilities in float64 returns 0. The team needs the passage log-likelihood, the per-token loss, the perplexity, and the combined log-likelihood of an equal-weight mixture of two candidates whose log-likelihoods are -3912.0 and -3913.0.",
        steps: [
          String.raw`The joint probability is $\prod_t p_t\approx0.02^{1000}=10^{1000\log_{10}0.02}=10^{-1699}$. The smallest positive normal float64 is about $2.2\times10^{-308}$, so the product underflows to 0, which cannot be logged or compared.`,
          String.raw`Work in logs: $\ln L=\sum_t\ln p_t=1000\ln0.02\approx-3912.02$. A number of this size is no problem for a float.`,
          "Per-token loss (cross-entropy in nats) is $3912.02/1000=3.912$. Perplexity is $e^{3.912}=50$, which equals $1/0.02$: the model is as uncertain as a uniform choice among 50 tokens.",
          String.raw`Mixture: we need $\ln\!\big(\tfrac12e^{a}+\tfrac12e^{b}\big)$ with $a=-3912.0$ and $b=-3913.0$. Directly exponentiating underflows. Factor out the larger term, the log-sum-exp trick: $=a+\ln\!\big(\tfrac12(1+e^{b-a})\big)=-3912+\ln(0.6839)=-3912-0.3799=-3912.380$.`,
          String.raw`Sanity check: the mixture lies between $\tfrac12e^{a}$ and $e^{a}$, so its log must be between $a-\ln2=-3912.693$ and $a=-3912.0$. The value $-3912.380$ is inside that interval.`
        ],
        result: String.raw`Log-likelihood $\approx-3912.02$, loss $\approx3.912$ nats per token, perplexity $\approx50$, and mixture log-likelihood $\approx-3912.380$. Never multiply many probabilities: add logs, and use log-sum-exp whenever you must add probabilities.`
      }
    ],
    takeaway: "A real logarithm takes a positive input, and the base must be positive and not 1. The product rule does not turn the log of a sum into a sum of logs.",
    practice: [
      {
        tag: "Real world · operations telemetry",
        title: "Retention window with an inequality flip",
        question: "A cache keeps 75% of its entries each day, starting with 1,000 entries and no new arrivals. After how many whole days is the expected number of entries first below 100? Give the exact condition, the real-valued threshold to three decimals, and explain why the answer is not 8 even though it looks like 8.",
        hint: String.raw`Write $1000(0.75)^n<100$, take logs, and watch the sign of $\ln0.75$ when you divide.`,
        answer: [
          String.raw`The condition is $1000(0.75)^n<100$, so $0.75^n<0.1$. Taking natural logs gives $n\ln0.75<\ln0.1$.`,
          String.raw`$\ln0.75\approx-0.28768$ is negative, so dividing by it flips the inequality: $n>\ln0.1/\ln0.75=(-2.3026)/(-0.28768)\approx8.004$. The base of the log does not matter: with base 10, $-1/-0.12494=8.004$.`,
          String.raw`The threshold is just above 8, so 8 days is not enough. Check: $1000\times0.75^8\approx100.11$, which is still above 100, and $1000\times0.75^9\approx75.08$. The first whole day is $n=9$.`,
          String.raw`Traps: forgetting to flip the inequality (which gives $n<8.004$) and rounding 8.004 down to 8. As a reference, the half-life is $\ln2/\ln(4/3)\approx2.41$ days.`
        ]
      },
      {
        tag: "Interview · quant research",
        title: "A 10% gain followed by a 10% loss",
        question: "A stock rises 10% on Monday and falls 10% on Tuesday. What is the two-day return? What Tuesday drop would exactly undo the Monday gain? Use log returns to explain why equal and opposite simple returns do not cancel, and find the general gap for a rise of $r$ followed by a drop of $r$.",
        hint: "Wealth multiplies by (1 + return) each day. Log returns add.",
        answer: [
          String.raw`Multiply the growth factors: $1.10\times0.90=0.99$, so the two-day return is $-1\%$.`,
          String.raw`To get back to 1 we need $1.10x=1$, so $x=1/1.1\approx0.9091$: a drop of 9.09%, not 10%.`,
          String.raw`In log space $\ln1.1\approx0.09531$ and $\ln0.9\approx-0.10536$, so the sum is $-0.01005$ and $e^{-0.01005}=0.99$. Log returns cancel exactly only when they are opposite in size ($+0.09531$ and $-0.09531$), which corresponds to a 9.09% drop.`,
          String.raw`General case: $(1+r)(1-r)=1-r^2$. A $\pm10\%$ pair costs 1%, and a $\pm50\%$ pair costs 25% (up to 1.5, then down to 0.75). A loss of $x$ needs a gain of $x/(1-x)$ to recover: down 50% needs up 100%. This asymmetry is the "volatility drag".`
        ]
      },
      {
        tag: "Real world · LLM training",
        title: "Bits, nats, perplexity and compressed size",
        question: "A language model reaches a held-out cross-entropy of 2.0 nats per token. Convert it to bits per token, compute the perplexity, and estimate the size in megabytes of a 1-billion-token corpus when encoded with an arithmetic coder driven by this model. What happens to the size and the perplexity if the loss improves to 1.9 nats?",
        hint: String.raw`Divide by $\ln2$ to convert nats to bits. Perplexity is the exponential of the loss in matching units.`,
        answer: [
          String.raw`Bits per token $=2.0/\ln2\approx2.885$.`,
          String.raw`Perplexity is $e^{2.0}\approx7.389$, and the same number comes out in base 2: $2^{2.885}\approx7.389$. Perplexity does not depend on the log base as long as the base of the exponent matches.`,
          String.raw`Size: $10^9\times2.885$ bits $=2.885\times10^9$ bits $=3.606\times10^8$ bytes $\approx360.7$ MB.`,
          String.raw`At 1.9 nats the rate is $1.9/\ln2\approx2.741$ bits and the size is about 342.6 MB, a saving of roughly 18 MB or 5%. Perplexity falls to $e^{1.9}\approx6.686$, down 9.5% because perplexity is exponential in the loss, so a 0.1 nat gain gives a $1-e^{-0.1}\approx9.5\%$ cut.`,
          "Trap: perplexities and losses are only comparable on the same tokenization. A model with a larger vocabulary has a larger per-token loss but fewer tokens per document, so compare bits per byte or per character across tokenizers."
        ]
      },
      {
        tag: "Interview · AI research",
        title: String.raw`Prove $\ln x\le x-1$ and derive Gibbs' inequality`,
        question: String.raw`Prove that $\ln x\le x-1$ for all $x>0$ with equality only at $x=1$. Use it to prove $\sum_i p_i\ln(p_i/q_i)\ge0$ for probability vectors $p,q$ with all $q_i>0$. Check it for $p=(0.5,0.5)$ and $q=(0.9,0.1)$, and say why it implies cross-entropy training recovers the true distribution.`,
        hint: String.raw`Study $g(x)=x-1-\ln x$ through its derivative. Then apply the inequality with $x=q_i/p_i$.`,
        answer: [
          String.raw`Let $g(x)=x-1-\ln x$. Then $g'(x)=1-1/x$, which is negative for $x<1$ and positive for $x>1$, so $g$ has its minimum at $x=1$, where $g(1)=0$. Hence $g\ge0$, which is $\ln x\le x-1$, with equality only at $x=1$.`,
          String.raw`For each $i$ with $p_i>0$ apply it with $x=q_i/p_i$: $\ln(q_i/p_i)\le q_i/p_i-1$. Negating gives $\ln(p_i/q_i)\ge1-q_i/p_i$.`,
          String.raw`Multiply by $p_i\ge0$ and sum: $\mathrm{KL}(p\|q)=\sum_ip_i\ln\frac{p_i}{q_i}\ge\sum_i(p_i-q_i)=1-\sum_{p_i>0}q_i\ge0$. Equality needs $q_i=p_i$ for every $i$.`,
          String.raw`Numbers: $0.5\ln(0.5/0.9)+0.5\ln(0.5/0.1)=0.5(-0.5878)+0.5(1.6094)\approx0.5108\ge0$. The reverse direction is different: $\mathrm{KL}(q\|p)=0.9\ln1.8+0.1\ln0.2\approx0.368$, so KL is not symmetric.`,
          String.raw`Consequence: cross-entropy $H(p,q)=H(p)+\mathrm{KL}(p\|q)\ge H(p)$ with equality only at $q=p$. Minimizing expected log loss over all models therefore returns the true distribution, which is why log loss is a proper scoring rule.`
        ]
      }
    ]
  },
  "c:the-sigmoid-and-logistic-functions": {
    intro: "A model can produce any real score, called a logit. The logistic sigmoid turns it into a number strictly between 0 and 1. A zero score becomes one-half; larger scores approach 1 and smaller scores approach 0. Logistic regression interprets that output as a model probability for the positive class.",
    formula: String.raw`\sigma(z)=\frac{1}{1+e^{-z}},\qquad \ln\frac{p}{1-p}=z \quad\text{when }p=\sigma(z)`,
    visual: {kind:"plot",x:"logit z",y:"probability",series:[{label:"Logistic sigmoid",points:[[-6,0.0025],[-4,0.018],[-3,0.047],[-2,0.119],[-1,0.269],[0,0.5],[1,0.731],[2,0.881],[3,0.953],[4,0.982],[6,0.9975]]}],caption:"The midpoint is 0.5 at a logit of zero. Changes near either end affect the probability less than the same changes near zero."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Derive the sigmoid's derivative and explain why deep sigmoid stacks train slowly",
        problem: String.raw`An interviewer asks: "Show that $\sigma'(z)=\sigma(z)\,(1-\sigma(z))$. What is the largest value the derivative can take, and what does that imply for backpropagation through 10 stacked sigmoid layers?"`,
        steps: [
          String.raw`Write the sigmoid as a power so the chain rule applies directly: $\sigma(z)=(1+e^{-z})^{-1}$. Differentiating the outer power and then the inner exponential gives $$\sigma'(z)=-(1+e^{-z})^{-2}\cdot(-e^{-z})=\frac{e^{-z}}{(1+e^{-z})^{2}}.$$`,
          String.raw`Split the fraction into two factors: $\dfrac{1}{1+e^{-z}}\cdot\dfrac{e^{-z}}{1+e^{-z}}$. The first factor is $\sigma(z)$. The second is $1-\sigma(z)$, because $1-\dfrac{1}{1+e^{-z}}=\dfrac{e^{-z}}{1+e^{-z}}$. So $\sigma'(z)=\sigma(z)(1-\sigma(z))$.`,
          String.raw`Write $p=\sigma(z)$. The derivative is $p(1-p)$, a downward parabola in $p$ that peaks at $p=1/2$, which happens at $z=0$. The maximum slope is therefore $\tfrac12\cdot\tfrac12=\tfrac14$.`,
          String.raw`Away from zero the slope collapses: at $z=4$, $\sigma(4)\approx0.982$ and $\sigma'(4)\approx0.982\times0.018\approx0.0177$, about 14 times smaller than the peak.`,
          String.raw`Backpropagation multiplies one local derivative per layer. Even in the best case, with every pre-activation at 0 and unit weights, 10 sigmoid layers scale the gradient by at most $(1/4)^{10}\approx9.5\times10^{-7}$. Early layers receive almost no signal.`
        ],
        result: String.raw`$\sigma'(z)=\sigma(z)(1-\sigma(z))\le 1/4$, with equality only at $z=0$. Repeated factors of at most 1/4 shrink gradients geometrically. This vanishing-gradient effect is why hidden layers moved to ReLU-family activations, careful initialization and residual connections. The sigmoid remains standard for output probabilities and gates.`
      },
      {
        tag: "Real world · ad click prediction",
        title: "Recalibrate a click model trained on downsampled negatives",
        problem: String.raw`An ads team trains a logistic click-through-rate model on a dataset that keeps every click but only $w=10\%$ of non-clicks, which makes training ten times cheaper. In production the model outputs $p_s=0.5$ for an ad. The auction needs a calibrated probability to compute expected revenue. What CTR should it use?`,
        steps: [
          String.raw`Downsampling negatives by $w$ multiplies the odds of a click in the training data by $1/w$. Every positive survives, but only a fraction $w$ of negatives do, so the sampled odds are $\dfrac{p}{(1-p)w}$.`,
          String.raw`Invert the change to recover the true odds: $\text{odds}_{\text{true}}=w\cdot\text{odds}_{\text{sampled}}$. In logit space this is the additive shift $z_{\text{true}}=z_s+\ln w$, here $\ln 0.1\approx-2.303$.`,
          String.raw`For $p_s=0.5$ the sampled odds are 1, so the true odds are $0.1$ and $p=0.1/1.1\approx0.0909$.`,
          String.raw`The same algebra gives the commonly used closed form $$p=\frac{p_s}{p_s+(1-p_s)/w}.$$ Checking it on our case gives $0.5/(0.5+5)=0.0909$. A sampled 0.8 becomes $0.8/(0.8+2)\approx0.286$.`,
          "The correction is monotone. It leaves rankings and the ROC AUC unchanged, but it fixes the scale. Bids and expected revenue use the scale directly, so this is the number that has to be right."
        ],
        result: String.raw`Use a CTR of about 9.1%, not 50%. Negative downsampling shifts every logit by $-\ln w$. Undoing it with the formula above, or with an equivalent intercept correction, restores calibration. Without the correction the auction would overestimate expected revenue by more than five times for this ad.`
      }
    ],
    takeaway: "A probability estimate is not a class decision. Choose a threshold for the consequences of errors, and check calibration if the numeric probabilities matter.",
    practice: [
      {
        tag: "Interview · quant / data science",
        title: "Combine independent evidence in log-odds",
        question: String.raw`Fraud is present in 1% of transactions. Detector A fires with likelihood ratio 20 ($P(\text{fire}\mid\text{fraud})/P(\text{fire}\mid\text{legit})=20$). Detector B fires independently given the class with likelihood ratio 5. Both fire. What is the probability of fraud, and why is logistic regression the natural model for this?`,
        hint: "Bayes' rule in odds form: posterior odds = prior odds × likelihood ratios. Take logs and the products become sums.",
        answer: [
          String.raw`Prior odds are $0.01/0.99=1/99$, a log-odds of $\ln(1/99)\approx-4.595$.`,
          String.raw`Conditional independence lets the likelihood ratios multiply, so the log-odds add: $-4.595+\ln 20+\ln 5=-4.595+2.996+1.609\approx0.010$.`,
          String.raw`Convert back with the sigmoid: $p=\sigma(0.010)\approx0.5025$. Equivalently, the posterior odds are $100/99$, so $p=100/199$.`,
          "Even two strong, agreeing detectors only bring fraud to a coin flip, because the 1% base rate is so low. That is the classic base-rate effect.",
          String.raw`Logistic regression has exactly this form: logit $=b+\sum_j w_j x_j$. The intercept plays the prior log-odds and each weight plays a log-likelihood ratio. Unlike naive Bayes, it fits the weights jointly, so correlated detectors are not double counted.`
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Why frameworks want logits, not probabilities, for binary cross-entropy",
        question: String.raw`A colleague computes binary cross-entropy as $-y\log\sigma(z)-(1-y)\log(1-\sigma(z))$ in float32. For a confidently wrong example with $z=-200$ and $y=1$, what does the code return? Derive a numerically stable expression in terms of $z$.`,
        hint: String.raw`Evaluate $\sigma(-200)$ in float32. Then rewrite $-\log\sigma(z)$ as $\log(1+e^{-z})$ and factor out the largest exponential.`,
        answer: [
          String.raw`$\sigma(-200)=1/(1+e^{200})\approx 10^{-87}$, far below float32's smallest positive value (about $1.4\times10^{-45}$), so it rounds to 0. Then $\log 0=-\infty$, so the loss is $+\infty$ and its gradient is NaN.`,
          String.raw`Algebra gives $-\log\sigma(z)=\log(1+e^{-z})$ and $-\log(1-\sigma(z))=z+\log(1+e^{-z})$, so the loss equals $(1-y)z+\log(1+e^{-z})$.`,
          String.raw`For large negative $z$, $e^{-z}$ overflows. Factor out the larger term using $\log(1+e^{-z})=\max(-z,0)+\log(1+e^{-|z|})$. That gives the stable form $$\ell=\max(z,0)-zy+\log\!\left(1+e^{-|z|}\right).$$`,
          String.raw`At $z=-200$ and $y=1$: $0+200+\log(1+e^{-200})\approx200$. This finite and correct loss gives a clean gradient $\sigma(z)-y\approx-1$.`,
          String.raw`This is why PyTorch offers BCEWithLogitsLoss and TensorFlow offers sigmoid_cross_entropy_with_logits: the fused version never forms $\sigma(z)$ explicitly.`
        ]
      },
      {
        tag: "Real world · risk decisioning",
        title: "Choose a threshold from error costs",
        question: "A loan-default model is well calibrated. Missing a default (false negative) costs 9 units; declining a good customer (false positive) costs 1 unit. At what predicted default probability should the bank decline, and what logit threshold does that correspond to? Why is 0.5 wrong here?",
        hint: "Decline when the expected cost of approving exceeds the expected cost of declining. Compare p × 9 with (1 − p) × 1.",
        answer: [
          String.raw`Approving costs $9p$ in expectation; declining costs $1\cdot(1-p)$. Decline when $9p>1-p$, that is when $p>1/10$.`,
          "In general $p^*=C_{FP}/(C_{FP}+C_{FN})$. A 0.5 threshold is only optimal when the two errors cost the same.",
          String.raw`The logit threshold is $\ln\frac{0.1}{0.9}=\ln(1/9)\approx-2.197$. The serving code can compare raw scores without evaluating exp.`,
          "The rule assumes calibration. If the model is overconfident, recalibrate first with Platt scaling or isotonic regression. Otherwise the cost-optimal threshold lands in the wrong place, even when the ranking quality (AUC) is excellent."
        ]
      }
    ]
  },
  "c:polynomials-and-function-composition": {
    intro: "A polynomial adds powers of its input weighted by constants. A quadratic has highest power 2, so it can bend rather than follow a straight line. Composition is a different idea: take one function's output and feed it into another function.",
    formula: String.raw`p(x)=a_0+a_1x+\cdots+a_dx^d,\qquad (g\circ f)(x)=g(f(x))`,
    visual: {kind:"flow",steps:["Start with the raw value $x$","Apply $f$ to make a feature","Feed that feature to $g$"],caption:"Read a composed expression from the inside out. The order determines which values each operation sees."},
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Count polynomial features and decide whether to expand",
        problem: "You have 10 raw features and 300 labeled rows. A teammate proposes a full degree-3 polynomial expansion (every monomial of total degree at most 3) fed to ordinary least squares. How many columns does that create, how do you derive the count, and can you trust the fit?",
        steps: [
          String.raw`A monomial is $x_1^{a_1}\cdots x_{10}^{a_{10}}$ with integer $a_i\ge0$ and $\sum a_i\le3$. Add a slack exponent $a_0=3-\sum a_i\ge0$ so that $a_0+a_1+\cdots+a_{10}=3$. By stars and bars the number of solutions is $\binom{3+10}{3}=\binom{13}{3}=286$, including the constant column.`,
          String.raw`Check by degree: degree 0 has 1 term, degree 1 has 10, degree 2 has $\binom{11}{2}=55$ (squares and pairs), and degree 3 has $\binom{12}{3}=220$. The total is $1+10+55+220=286$.`,
          String.raw`With 300 rows and 286 columns only $300-286=14$ degrees of freedom remain. Under the usual linear-model assumptions (the truth lies in the span, noise has variance $\sigma^2$), the expected training error is $\sigma^2(1-p/n)=\sigma^2(1-286/300)\approx0.047\sigma^2$, while the expected error on fresh noise at the same inputs is $\sigma^2(1+p/n)\approx1.95\sigma^2$, about 42 times larger.`,
          "So training error will look nearly perfect while real error is roughly double the noise floor, and that is before any model misspecification. The fit is not trustworthy without regularization or more data.",
          String.raw`Better options: degree 2 gives $\binom{12}{2}=66$ columns (comfortable for 300 rows), or use ridge/lasso with cross-validation, and standardize features before expanding because raw powers are highly collinear. For 1,000 raw features, degree 2 would have $\binom{1002}{2}=501{,}501$ columns, so one uses a polynomial kernel to compute the inner products $(x^\top y+1)^2$ in $O(d)$ time instead of materializing them.`
        ],
        result: String.raw`The expansion has 286 columns, nearly as many as the 300 rows, so the model would nearly interpolate noise. General count: $\binom{n+d}{d}$ monomials of degree at most $d$ in $n$ variables. Choose the degree by validation, not by what fits the training set.`
      },
      {
        tag: "Real world · low-latency pricing",
        title: "Evaluate a polynomial approximation of exp with Horner's rule",
        problem: String.raw`A latency-critical pricing service approximates $e^{x}$ by the degree-4 Taylor polynomial $p(x)=1+x+\tfrac{x^2}{2}+\tfrac{x^3}{6}+\tfrac{x^4}{24}$. An engineer wants the evaluation with the fewest multiplications, the error at $x=0.5$ and $x=2$, and a rule for when the approximation is safe.`,
        steps: [
          String.raw`Nest the polynomial (Horner's rule): $p(x)=1+x\Big(1+x\Big(\tfrac12+x\Big(\tfrac16+\tfrac{x}{24}\Big)\Big)\Big)$. This uses 4 multiplications and 4 additions, one multiplication per degree. Building each term $a_kx^k$ from scratch would take $1+2+3+4=10$ multiplications.`,
          String.raw`Evaluate at $x=0.5$ from the inside out: $\tfrac{0.5}{24}=0.020833$; add $\tfrac16$ to get $0.1875$; multiply by $0.5$ to get $0.09375$; add $0.5$ to get $0.59375$; multiply by $0.5$ to get $0.296875$; add 1 to get $1.296875$; multiply by $0.5$ to get $0.6484375$; add 1. So $p(0.5)=1.6484375$.`,
          String.raw`The exact value is $e^{0.5}=1.648721$, so the error is $2.84\times10^{-4}$ (relative $1.7\times10^{-4}$). It is slightly larger than the first omitted term $x^5/120=2.6\times10^{-4}$, as it should be, because later terms add a little more.`,
          String.raw`At $x=2$: $p(2)=1+2+2+\tfrac43+\tfrac23=7.000$, but $e^2=7.389$, a 5.3% error. A Taylor polynomial is accurate only near its center.`,
          String.raw`Range reduction fixes this. Write $x=k\ln2+r$ with $|r|\le\tfrac12\ln2\approx0.347$, so $e^{x}=2^k e^{r}$ and the polynomial only needs to work on $|r|\le0.347$, where its relative error is below about $6\times10^{-5}$. For $x=2$: $k=3$, $r=-0.0794$, and $8\,p(-0.0794)\approx7.38906$ against the exact 7.38906.`
        ],
        result: String.raw`Horner gives the 4-multiplication evaluation. The raw polynomial is good to about $10^{-4}$ near zero but 5% off at $x=2$; with range reduction to $|r|\le0.347$ it is accurate to about $6\times10^{-5}$ for every input. Real math libraries combine range reduction with a low-degree polynomial in exactly this way.`
      }
    ],
    takeaway: "A regression can be linear in its fitted coefficients while nonlinear in its raw input, as in $w_0+w_1x+w_2x^2$.",
    practice: [
      {
        tag: "Interview · data science",
        title: "When do two orders of composition agree?",
        question: "Let $f(x)=2x+3$ and $g(x)=x^2$. Find every $x$ with $g(f(x))=f(g(x))$, then explain what this says about the order of operations in a preprocessing pipeline.",
        hint: "Write both compositions as explicit polynomials, set them equal, and solve the resulting quadratic.",
        answer: [
          "$g(f(x))=(2x+3)^2=4x^2+12x+9$, while $f(g(x))=2x^2+3$.",
          String.raw`Setting them equal: $4x^2+12x+9=2x^2+3$, so $2x^2+12x+6=0$, that is $x^2+6x+3=0$. The quadratic formula gives $x=-3\pm\sqrt6\approx-0.551$ or $-5.449$.`,
          String.raw`Check $x\approx-0.5505$: $f(x)=1.899$ and $g(f(x))=3.606$; also $g(x)=0.3031$ and $f(g(x))=3.606$. They agree.`,
          "Only these two inputs agree. For every other input the two pipelines produce different features, so composition is not commutative in general. Scaling then squaring is not squaring then scaling, so a train and serve pipeline that reorders steps changes the model's inputs even though both steps are individually correct."
        ]
      },
      {
        tag: "Real world · demand forecasting",
        title: "A degree-5 fit through six noisy points",
        question: "An analyst has six monthly sales readings at months 1 to 6: 2.1, 3.9, 6.2, 7.8, 10.1, 11.9 (thousand units, roughly 2 per month). She fits a degree-5 polynomial and reports zero training error. Explain why that is guaranteed, and compare its forecast for month 7 (and for month 6.5) with a straight-line fit.",
        hint: "A polynomial of degree at most n through n+1 points with distinct x-values exists and is unique. Think about whether low training error says anything about extrapolation.",
        answer: [
          String.raw`Six points with distinct $x$-values determine a unique polynomial of degree at most 5, because the $6\times6$ Vandermonde system is invertible. So the degree-5 fit interpolates the data, with zero training error whatever the noise is.`,
          String.raw`The least-squares line is $y\approx1.977x+0.08$, which predicts $13.92$ at month 7 and $12.93$ at month 6.5.`,
          "The degree-5 interpolant predicts $4.2$ at month 7 and $10.25$ at month 6.5. It forecasts a collapse (from 11.9 to 4.2) when the data suggests about 14, and it dips below the last observed point between months 6 and 7.",
          "The polynomial has used all 6 degrees of freedom to chase noise of size about 0.1 to 0.2 and amplifies it when extrapolating. Zero training error is a warning here, not a quality signal. Use cross-validation, a low degree, or regularization, and never extrapolate a high-degree fit."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Degree explosion in a stack of squaring layers",
        question: String.raw`Suppose each layer of a toy network applies $x\mapsto x^2$ to a scalar. (a) What is the degree of the $L$-layer composition as a polynomial in the input, and how deep must it be to exceed degree one million? (b) For input $1.1$, after how many layers does float64 overflow? (c) What does this say about activations with unbounded growth?`,
        hint: String.raw`When you compose polynomials of degrees $a$ and $b$, the leading terms multiply. For overflow, write $1.1^{2^L}$ as $\exp(2^L\ln1.1)$ and compare with the largest float64 exponent.`,
        answer: [
          "The composition of polynomials of degrees $a$ and $b$ has degree $ab$ (the leading coefficients multiply and stay nonzero). Each layer doubles the degree, so $L$ layers give $x^{2^L}$.",
          "$2^{19}=524{,}288$ and $2^{20}=1{,}048{,}576$, so 20 layers exceed one million. Ten layers already give degree 1024 from a function with no parameters at all. Depth buys degree exponentially.",
          String.raw`For input 1.1 the output is $\exp(2^L\ln1.1)=\exp(0.09531\cdot2^L)$. The largest float64 is about $1.8\times10^{308}=e^{709.78}$. At $L=12$ the exponent is $390.4$ (fine), at $L=13$ it is $780.8$, so overflow happens at layer 13.`,
          String.raw`For input $0.9$ the same chain underflows to 0, and the local gradient $2^Lx^{2^L-1}$ also explodes or vanishes. The condition number of the map is $2^L$: a relative input change $\delta$ becomes $2^L\delta$, which at $L=20$ is a factor of about $10^6$.`,
          "Lesson: only inputs with magnitude near 1 survive, which is the same mechanism as exploding and vanishing gradients. Activations with slope near 1 over a wide range (ReLU) and normalization layers keep the composition from compounding like this. High degree alone is not expressiveness; it can be extreme ill-conditioning."
        ]
      }
    ]
  },
  "c:absolute-value-max-and-piecewise-functions": {
    intro: "Absolute value is distance from zero, so it never returns a negative number. A piecewise function uses different rules in different input regions. ReLU keeps positive inputs and replaces negative ones with zero. Hinge loss uses that same cutoff to penalize predictions whose signed margin, the product of label and score, falls short of one.",
    formula: String.raw`\begin{aligned}|x|&=\begin{cases}-x & x<0\\x & x\ge0\end{cases}\\ \operatorname{ReLU}(x)&=\max(0,x)\\ \ell_{\text{hinge}}(y,s)&=\max(0,1-ys),\qquad y\in\{-1,1\}\end{aligned}`,
    visual: {kind:"plot",x:"input x",y:"output",series:[{label:"Absolute value",points:[[-3,3],[0,0],[3,3]]},{label:"ReLU",points:[[-3,0],[0,0],[3,3]]}],caption:"Absolute value flips negatives upward. ReLU replaces them with zero. The two agree for positive inputs."},
    examples: [
      {
        tag: "Interview · quant trading",
        title: "Straddle payoff: max, absolute value and break-evens",
        problem: "An options interviewer asks: \"A straddle is one call and one put, both struck at 100, for a total premium of 8 points. Write its expiry payoff with max and absolute value, find the break-even prices, and say what you are betting on.\"",
        steps: [
          String.raw`The call pays $\max(S-100,0)$ and the put pays $\max(100-S,0)$. For any $S$ at most one of these is positive. If $S\ge100$ the sum is $S-100$, and if $S<100$ it is $100-S$. So the combined payoff is $|S-100|$.`,
          String.raw`Net profit and loss is $\text{P\&L}(S)=|S-100|-8$.`,
          String.raw`Break-evens solve $|S-100|=8$, so $S=92$ or $S=108$. The maximum loss is 8 and occurs at $S=100$. On the downside the profit is capped by $S\ge0$ at $100-8=92$, while the upside is unlimited.`,
          "Spot checks: $S=95$ gives $5-8=-3$; $S=115$ gives $15-8=+7$; $S=92$ gives 0; $S=100$ gives $-8$.",
          String.raw`The payoff is piecewise linear with a kink at the strike and convex, so the position profits from movement in either direction. The identity $\max(x,0)-\max(-x,0)=x$ gives the related put-call parity at expiry: call minus put pays $S-100$.`
        ],
        result: "Payoff $|S-100|$, P&L $|S-100|-8$, break-evens at 92 and 108. You are long volatility: the position wins if the stock finishes more than 8 points (8% of the strike) away from 100 in either direction, and loses otherwise. The decision question is whether you expect realized moves to exceed what the 8-point premium already implies."
      },
      {
        tag: "Real world · retail inventory",
        title: "Pinball loss and the cost-optimal stock level",
        problem: String.raw`A retailer stocks a perishable item with uniform demand between 50 and 150 units. Each unit of unmet demand costs 9 cost units and each unsold unit costs 1. What stock level minimizes expected cost, and how does this connect to the pinball (quantile) loss with $\tau=0.9$?`,
        steps: [
          String.raw`For stock $q$ and demand $y$ the cost is $9\max(y-q,0)+1\cdot\max(q-y,0)$. Dividing by 10 gives the pinball loss with $\tau=9/(9+1)=0.9$: $\ell_\tau(y,q)=\tau\max(y-q,0)+(1-\tau)\max(q-y,0)$, the same as $\max\big(\tau(y-q),(\tau-1)(y-q)\big)$.`,
          String.raw`Example errors of the same size: $y=100$, $q=80$ gives $0.9\times20=18$, while $q=120$ gives $0.1\times20=2$. Under-stocking is nine times as costly as over-stocking.`,
          String.raw`Differentiate the expected loss: $\frac{d}{dq}\mathbb E\,\ell_\tau=-\tau P(y>q)+(1-\tau)P(y<q)=F(q)-\tau$, where $F$ is the demand CDF. Setting it to zero says that the best $q$ is the $\tau$-quantile. For uniform demand on $[50,150]$, $F(q)=(q-50)/100=0.9$ gives $q=140$.`,
          String.raw`Compute expected loss with $\mathbb E(y-q)^+=\frac{(150-q)^2}{200}$ and $\mathbb E(q-y)^+=\frac{(q-50)^2}{200}$. At $q=140$: $0.9(0.5)+0.1(40.5)=4.5$. At $q=100$: $0.9(12.5)+0.1(12.5)=12.5$. At $q=120$: $0.9(4.5)+0.1(24.5)=6.5$.`,
          "Multiply back by 10 to return to cost units: 45 at $q=140$ versus 125 at the median stock 100, which is $2.8$ times more expensive. The minimum is flat enough that small errors near 140 matter little, but a symmetric rule (stock the mean or median) is far from optimal."
        ],
        result: String.raw`Stock 140 units, the 90th percentile of demand, for an expected cost of 45 units, versus 125 when stocking the median. Training a forecast with the pinball loss at $\tau=0.9$ produces exactly this quantile, which is why quantile regression is the right tool when the costs of the two errors differ.`
      }
    ],
    takeaway: "Check the rule right at a boundary. The two pieces can meet at the same value without having the same slope, as ReLU shows at zero.",
    practice: [
      {
        tag: "Interview · data science",
        title: "Which constant minimizes the sum of absolute errors?",
        question: String.raw`For the data 1, 2, 4, 9 and 100, find the constant $c$ that minimizes $\sum_i|x_i-c|$ and compare its total absolute error with that of the mean. Explain why the minimizer is the median, and what changes with an even number of points.`,
        hint: "The function is piecewise linear in c. Compute its slope on each stretch between data points: the number of points below c minus the number above c.",
        answer: [
          String.raw`For $c$ not equal to a data point, $f(c)=\sum|x_i-c|$ has slope $\#\{x_i<c\}-\#\{x_i>c\}$. It decreases while more points lie above $c$ and increases once more lie below, so the minimum is where these counts balance: the median.`,
          "Here the slope on $(2,4)$ is $2-3=-1$ and on $(4,9)$ it is $3-2=+1$, so the minimum is at $c=4$ with $f(4)=3+2+0+5+96=106$.",
          "The mean is $23.2$ and gives $f(23.2)=22.2+21.2+19.2+14.2+76.8=153.6$, about 45% worse. The outlier 100 drags the mean but barely moves the median.",
          "With an even number of points the slope is zero between the two middle values, so every point in that interval is optimal (the minimizer is not unique). Models trained with mean absolute error predict conditional medians and are robust to outliers, while squared error predicts conditional means."
        ]
      },
      {
        tag: "Real world · brokerage fees",
        title: "Tiered commissions as one max expression",
        question: "A broker charges 5 USD per million of notional on the first 1 million, 3 USD per million on the next 4 million (up to 5 million total), and 2 USD per million beyond 5 million. Write the fee as a single expression with max, compute it for 0.5, 1, 5 and 8 million, and check continuity at the breakpoints. Why is this different from a schedule where the whole amount is repriced at the higher volume tier?",
        hint: "Start with the highest rate on every dollar and subtract the rebate on the portion above each breakpoint.",
        answer: [
          String.raw`With $N$ in millions, $\text{fee}(N)=5N-2\max(0,N-1)-1\cdot\max(0,N-5)$. The slope is 5 below 1, $5-2=3$ between 1 and 5, and $3-1=2$ above 5, matching the schedule.`,
          String.raw`Values: $N=0.5$ gives $2.5$. $N=1$ gives 5. $N=5$ gives $25-8-0=17$, which equals $5+3\times4$. $N=8$ gives $40-14-3=23$, which equals $5+12+6$.`,
          String.raw`Continuity: each $\max(0,N-b)$ term is continuous and equals zero at its own breakpoint $b$, so the sum is continuous and the fee does not jump when crossing 1 or 5 million.`,
          "If the whole 8 million were repriced at the 2 USD tier the fee would be 16 USD, and the fee as a function of $N$ would drop discontinuously at each breakpoint, which rewards splitting or batching trades. The marginal (tiered) scheme has no such cliff. The average rate falls gradually, $23/8=2.875$ USD per million at 8 million, while the marginal rate is 2."
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Build a hat function from ReLUs",
        question: String.raw`Show that a one-hidden-layer ReLU network with three hidden units can build the hat function that rises from 0 at $x=0$ to 1 at $x=1$, falls back to 0 at $x=2$, and is 0 elsewhere. Then show $\max(a,b)=a+\operatorname{ReLU}(b-a)$ and use it to write $|x|$ with ReLUs. What happens to the gradient at the kinks, and why does the construction matter?`,
        hint: String.raw`Each term $\operatorname{ReLU}(x-c)$ adds slope $+1$ starting at $c$. Choose coefficients that produce the right slope change at $0$, $1$ and $2$.`,
        answer: [
          String.raw`The hat has slope 0, then $+1$ on $[0,1]$, then $-1$ on $[1,2]$, then 0. The slope changes by $+1$ at $x=0$, by $-2$ at $x=1$, and by $+1$ at $x=2$. Hence $\text{hat}(x)=\operatorname{ReLU}(x)-2\operatorname{ReLU}(x-1)+\operatorname{ReLU}(x-2)$.`,
          "Check: $x=0.5$ gives $0.5$; $x=1$ gives $1$; $x=1.5$ gives $1.5-1=0.5$; $x=2$ gives $2-2+0=0$; $x=3$ gives $3-4+1=0$; $x=-1$ gives 0.",
          String.raw`If $b\le a$ then $\operatorname{ReLU}(b-a)=0$ and the expression is $a$. If $b>a$ it is $a+(b-a)=b$. With $a=x$ and $b=-x$, $|x|=\max(x,-x)=x+\operatorname{ReLU}(-2x)=\operatorname{ReLU}(x)+\operatorname{ReLU}(-x)$. Check at $x=-3$: $-3+6=3$.`,
          "Gradient at a kink: ReLU is not differentiable at 0, but any value in $[0,1]$ is a valid subgradient and frameworks pick one (PyTorch uses 0). The event has probability zero for continuous inputs, but it is common when inputs are exactly zero, such as padding or zero-initialized biases.",
          String.raw`Why it matters: sums of such hats are piecewise-linear interpolants, and with grid spacing $h$ the error is at most $\tfrac{h^2}{8}\max|f''|$ for a twice-differentiable $f$. This is the constructive picture behind universal approximation by ReLU networks.`
        ]
      }
    ]
  },
  "c:inequalities-and-the-triangle-inequality": {
    intro: "An inequality compares values instead of setting them equal. You can add the same quantity to both sides, but multiplying or dividing by a negative flips the direction. The triangle inequality says a direct distance cannot exceed the length of a route with an intermediate stop.",
    formula: String.raw`|a+b|\le |a|+|b|,\qquad d(x,z)\le d(x,y)+d(y,z)`,
    examples: [
      {
        tag: "Interview · quant research",
        title: "Bound portfolio volatility with the triangle inequality",
        problem: "A portfolio holds two positions with weights 0.6 and 0.4 and annual volatilities 20% and 10%. An interviewer asks: \"What is the largest the portfolio volatility can be, what is the smallest, which inequality gives those bounds, and what is the volatility if the correlation is 0.3?\"",
        steps: [
          String.raw`The portfolio return is $R=0.6X+0.4Y$. Its variance is $0.36\sigma_X^2+0.16\sigma_Y^2+2(0.6)(0.4)\rho\,\sigma_X\sigma_Y$, where $\rho$ is the correlation between $X$ and $Y$.`,
          String.raw`Volatility is the $L^2$ norm of the centered random variable, $\sigma(Z)=\|Z-\mathbb E Z\|_2$. The triangle (Minkowski) inequality for a norm gives $\sigma(0.6X+0.4Y)\le0.6\sigma_X+0.4\sigma_Y=0.12+0.04=0.16$. Algebraically this is the same as using $\rho\le1$ in the variance formula.`,
          String.raw`The reverse triangle inequality $\big|\|a\|-\|b\|\big|\le\|a-b\|$ gives the lower bound. Taking $a=0.6X$ and $b=-0.4Y$ gives $\sigma\ge|0.6\cdot0.20-0.4\cdot0.10|=0.08$, reached when $\rho=-1$.`,
          String.raw`At $\rho=0.3$: variance $=0.0144+0.0016+2(0.6)(0.4)(0.3)(0.2)(0.1)=0.0144+0.0016+0.00288=0.01888$, so $\sigma=\sqrt{0.01888}\approx0.1374$, which lies between 0.08 and 0.16.`,
          String.raw`Equality conditions: the upper bound holds only when the two positions move in perfect lockstep ($\rho=1$), the lower bound only when they offset perfectly ($\rho=-1$). The diversification benefit at $\rho=0.3$ is $0.16-0.1374\approx0.0226$, or about 2.3 volatility points.`
        ],
        result: "Portfolio volatility is always between 8% and 16% here, and about 13.7% at correlation 0.3. The triangle inequality is the reason that diversification can only help: the weighted average of volatilities is an upper bound that you reach only with no diversification at all."
      },
      {
        tag: "Real world · vector search",
        title: "Prune index buckets with the triangle inequality",
        problem: "A vector index stores, for every item $x$ in a bucket, its precomputed distance to a pivot $p$. A query $q$ is at distance 7.0 from the pivot and the best neighbor found so far is at distance 2.0. The bucket has five items whose pivot distances are 1.0, 3.5, 6.0, 8.0 and 12.5. Which items can be skipped without computing their distance to $q$?",
        steps: [
          String.raw`The triangle inequality gives $d(q,p)\le d(q,x)+d(x,p)$, so $d(q,x)\ge d(q,p)-d(x,p)$. Swapping the roles of $q$ and $x$ gives $d(q,x)\ge d(x,p)-d(q,p)$. Together, $d(q,x)\ge\big|d(q,p)-d(x,p)\big|$.`,
          "Lower bounds with $d(q,p)=7.0$: $|7-1.0|=6.0$, $|7-3.5|=3.5$, $|7-6.0|=1.0$, $|7-8.0|=1.0$ and $|7-12.5|=5.5$.",
          "Skip any item whose lower bound already exceeds the current best distance 2.0. That removes the first, second and fifth items (bounds 6.0, 3.5, 5.5). The third and fourth items have lower bounds of 1.0, which is below 2.0, so their true distances must be computed because they might be closer.",
          "The bound only says an item is at least that far away. A pruned item is certainly worse than the current best, but an unpruned item is not certainly better. Here 3 of 5 distance computations are saved at the cost of one pivot distance and five subtractions.",
          String.raw`This is valid only for a true metric. Cosine distance $1-\cos\theta$ breaks the triangle inequality (see the practice problem), and pruning with it can discard real neighbors. Use L2 on normalized vectors or angular distance.`
        ],
        result: "Skip items 1, 2 and 5, and compute exact distances for items 3 and 4. Metric pruning gives exact answers (no accuracy loss) while saving 60% of the distance evaluations in this toy bucket, which is why pivot-based and ball-tree indexes depend on the triangle inequality."
      }
    ],
    takeaway: "An upper bound is not a prediction that the value will reach it. The distance version needs a distance with the triangle property; not every similarity score is one.",
    practice: [
      {
        tag: "Real world · supply chain",
        title: "Order quantity from the AM-GM inequality",
        question: String.raw`A warehouse reorders $Q$ units at a time. Yearly demand is 1,200 units, placing an order costs 50 USD, and holding one unit costs 6 USD per year, charged on average stock $Q/2$. The yearly cost is $C(Q)=\frac{50\cdot1200}{Q}+\frac{6Q}{2}$. Use the AM-GM inequality to find the cheapest $Q$ and cost, and explain why the optimum makes the two cost terms equal.`,
        hint: String.raw`For positive $a$ and $b$, $\frac{a+b}{2}\ge\sqrt{ab}$, with equality exactly when $a=b$. Check that the product of your two terms does not depend on $Q$.`,
        answer: [
          String.raw`Write $C(Q)=\dfrac{60{,}000}{Q}+3Q$. The product of the two terms is $\frac{60000}{Q}\cdot3Q=180{,}000$, independent of $Q$. That is exactly the situation where AM-GM gives a bound that does not depend on $Q$.`,
          String.raw`AM-GM: $\frac{60000}{Q}+3Q\ge2\sqrt{180000}\approx2(424.26)=848.53$, with equality when $\frac{60000}{Q}=3Q$, that is $Q^2=20000$ and $Q^*=\sqrt{20000}\approx141.4$.`,
          String.raw`At the optimum the ordering cost and holding cost are both 424.26 USD per year. The classical formula is $Q^*=\sqrt{2DS/h}=\sqrt{2\cdot1200\cdot50/6}$, which gives the same value.`,
          "The cost is flat near the minimum: $Q=100$ costs $600+300=900$ USD and $Q=200$ costs $300+600=900$ USD, only 6% more for errors of 30% to 40% in order size. Round to 141 units, which costs 848.53 USD."
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "How much can an update change a weight norm?",
        question: String.raw`Prove the reverse triangle inequality $\big|\|a\|-\|b\|\big|\le\|a-b\|$ in any norm. A weight vector has norm 5 and an optimizer step has norm 0.3. What range can the new norm take, can both ends be attained, and how large is the change when the step is orthogonal to the weights?`,
        hint: "Write $a=(a-b)+b$ and apply the ordinary triangle inequality twice, once for each ordering.",
        answer: [
          String.raw`From $a=(a-b)+b$ we get $\|a\|\le\|a-b\|+\|b\|$, so $\|a\|-\|b\|\le\|a-b\|$. Swapping $a$ and $b$ gives $\|b\|-\|a\|\le\|a-b\|$. Together they say $\big|\|a\|-\|b\|\big|\le\|a-b\|$.`,
          String.raw`With $w'=w+\Delta$ and $\|\Delta\|=0.3$, the new norm satisfies $4.7\le\|w'\|\le5.3$.`,
          String.raw`Both ends are attained. A step parallel to $w$ in the same direction, $\Delta=0.3\,w/\|w\|$, gives 5.3. The opposite direction gives 4.7. These are the equality cases of the triangle inequality (vectors aligned).`,
          String.raw`For an orthogonal step the Pythagorean theorem gives $\|w'\|=\sqrt{25+0.09}\approx5.009$. The norm changes by only about $\|\Delta\|^2/(2\|w\|)=0.009$, a second-order effect. Typical updates are close to orthogonal to the weights in high dimension, so norms drift slowly.`,
          String.raw`Takeaway: the norm is a 1-Lipschitz function. If embeddings drift by at most $\varepsilon$ in L2, their norms change by at most $\varepsilon$.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Cosine distance is not a metric: a counterexample and the fix",
        question: String.raw`Let $d(u,v)=1-\cos\theta_{uv}$. Show with an explicit example in $\mathbb R^2$ that $d$ violates the triangle inequality. Explain two ways to repair it so that metric-based pruning, as in a pivot index, stays exact, and say what relation links $1-\cos$ to Euclidean distance on normalized vectors.`,
        hint: "Try three directions at 0, 45 and 90 degrees. For the repair, consider the angle itself, or Euclidean distance after normalizing.",
        answer: [
          String.raw`Take $a=(1,0)$, $b=(1,1)$, $c=(0,1)$. Then $\cos(a,b)=\cos(b,c)=0.7071$ and $\cos(a,c)=0$. So $d(a,b)=d(b,c)=0.2929$ while $d(a,c)=1$. We get $d(a,b)+d(b,c)=0.5858<1=d(a,c)$, a violation.`,
          String.raw`Repair 1: use the angular distance $\theta=\arccos(\cos\theta_{uv})$, the geodesic distance on the unit sphere, which is a metric. Here $\pi/4+\pi/4=\pi/2$, so the inequality holds (with equality) for this triple.`,
          String.raw`Repair 2: normalize the vectors and use Euclidean distance. For unit vectors $\|\hat u-\hat v\|^2=2-2\cos\theta$, so $\|\hat u-\hat v\|=\sqrt{2-2\cos\theta}$ is a genuine metric and is monotone in the cosine. For the triple above, $0.7654+0.7654=1.531\ge1.414=\|\hat a-\hat c\|$.`,
          String.raw`The relation also explains the failure: $1-\cos\theta=\tfrac12\|\hat u-\hat v\|^2$. The square of a metric need not satisfy the triangle inequality, since $(x+y)^2\ge x^2+y^2$ for nonnegative $x,y$ goes the wrong way.`,
          "In practice an index built on L2 distance over normalized vectors returns exactly the cosine nearest neighbors and keeps metric pruning valid."
        ]
      }
    ]
  },
  "c:greek-letters-and-common-ml-notation": {
    intro: "Greek letters are labels, not special operations. Common choices are theta for model parameters, mu for a mean, sigma for standard deviation, and eta for a learning rate. Read definitions before you assume a meaning: the same sigma can label a sigmoid in another chapter.",
    formula: String.raw`\theta_{t+1}=\theta_t-\eta g_t,\qquad \hat y=f_\theta(x)`,
    examples: [
      {
        tag: "Interview · ML engineering",
        title: "Read the update rule and find the learning rates that converge",
        problem: String.raw`An interviewer writes $\theta_{t+1}=\theta_t-\eta g_t$ and says: "The loss is $L(\theta)=2(\theta-3)^2$ and you start at $\theta_0=0$. Say what each symbol means, run the iteration for $\eta=0.4$ and for $\eta=0.6$, and tell me exactly which $\eta$ converge."`,
        steps: [
          String.raw`Reading the symbols: $\theta$ is the parameter, $t$ is the step counter, $g_t=\nabla L(\theta_t)$ is the gradient at the current parameter, and $\eta$ is the learning rate. Here $L'(\theta)=4(\theta-3)$, so $g_t=4(\theta_t-3)$.`,
          String.raw`Substitute and subtract the optimum 3 from both sides: $\theta_{t+1}-3=(\theta_t-3)-4\eta(\theta_t-3)=(1-4\eta)(\theta_t-3)$. The error $e_t=\theta_t-3$ therefore obeys $e_{t+1}=(1-4\eta)e_t$ and $e_t=(1-4\eta)^te_0$ with $e_0=-3$.`,
          String.raw`For $\eta=0.4$ the factor is $1-1.6=-0.6$. The iterates are $0,\,4.8,\,1.92,\,3.648,\,2.611,\,3.233,\,2.86,\dots$ They overshoot and oscillate around 3 but converge because $|-0.6|<1$.`,
          String.raw`For $\eta=0.6$ the factor is $1-2.4=-1.4$ and the iterates are $0,\,7.2,\,-2.88,\,11.23,\,-8.52,\,19.13,\dots$ The error grows by 1.4 times per step, so it diverges.`,
          String.raw`The iteration converges exactly when $|1-4\eta|<1$, that is $0<\eta<0.5$. The value $\eta=0.25$ makes the factor 0 and lands on the minimum in one step. In general for curvature $h$ the stable range is $0<\eta<2/h$, and the best step is $1/h$, which is Newton's step.`
        ],
        result: String.raw`Converges for $0<\eta<0.5$ (here $2/h$ with curvature $h=4$), diverges beyond that. In deep networks the largest eigenvalue of the Hessian plays the role of $h$, which is why the stable learning rate shrinks when the loss landscape gets sharper.`
      },
      {
        tag: "Real world · LLM training",
        title: "Trace one Adam update and see its scale invariance",
        problem: String.raw`A training engineer reads the Adam update $\theta_{t+1}=\theta_t-\eta\,\hat m_t/(\sqrt{\hat v_t}+\epsilon)$ with $\beta_1=0.9$, $\beta_2=0.999$, $\eta=0.001$, $\epsilon=10^{-8}$. One parameter sees gradient 0.5 on steps 1 and 2. A second parameter sees gradient 500 on both steps. How far does each move compared with plain SGD at the same $\eta$?`,
        steps: [
          String.raw`Symbols: $m_t=\beta_1m_{t-1}+(1-\beta_1)g_t$ is a moving average of gradients and $v_t=\beta_2v_{t-1}+(1-\beta_2)g_t^2$ a moving average of squared gradients. The hats are bias corrections, $\hat m_t=m_t/(1-\beta_1^t)$ and $\hat v_t=v_t/(1-\beta_2^t)$, needed because $m_0=v_0=0$ pulls the early averages toward 0.`,
          String.raw`Step 1 with $g=0.5$: $m_1=0.05$ and $v_1=0.001\times0.25=0.00025$. The corrections give $\hat m_1=0.05/0.1=0.5$ and $\hat v_1=0.00025/0.001=0.25$, so $\sqrt{\hat v_1}=0.5$. The update size is $0.001\times0.5/(0.5+10^{-8})\approx0.0010$.`,
          String.raw`Step 2 with the same gradient: $m_2=0.095$, $v_2=0.00049975$, $\hat m_2=0.095/0.19=0.5$ and $\hat v_2=0.25$, so the step is again about 0.0010.`,
          String.raw`For gradient 500: $\hat m=500$ and $\hat v=250{,}000$, so $\sqrt{\hat v}=500$ and the step is $0.001\times500/500=0.0010$ again. A gradient 1,000 times larger gives the same step: Adam's early update is approximately $\eta\,\mathrm{sign}(g)$.`,
          String.raw`Plain SGD moves $\eta g$: 0.0005 for $g=0.5$ and 0.5 for $g=500$, a difference of 1,000 times. This is why Adam suits models where embeddings, attention weights and layer norms have wildly different gradient scales. The $\epsilon$ term matters only when $\sqrt{\hat v}$ is comparable to $10^{-8}$.`
        ],
        result: String.raw`Both parameters move about 0.001 per step under Adam, while SGD would move them 0.0005 and 0.5. Reading the notation carefully (hats, subscripts, moving averages) tells you that Adam normalizes each parameter's step by its own gradient scale, so $\eta$ is roughly the per-step movement budget.`
      }
    ],
    takeaway: "Distinguish an index such as $x_i$ from a power such as $x^i$. Subscripts, hats, and bold type are conventions, not promises that authors all use the same notation.",
    practice: [
      {
        tag: "Real world · model monitoring",
        title: "Audit a mean squared error calculation",
        question: String.raw`A batch has labels $y=(3,5,2)$ and predictions $\hat y=(2.5,5,4)$. Compute $\frac1n\sum_{i=1}^{n}(y_i-\hat y_i)^2$ and the RMSE. A teammate's code compares $y_i$ with $\hat y_{i+1}$ for the first two rows and divides by 2. What does it report, and what other indexing or normalization mistakes make such a number meaningless?`,
        hint: "Pair each label with its own prediction first. Then compute what the shifted pairing and the different divisor would give.",
        answer: [
          String.raw`The squared errors are $0.25,\,0,\,4$, which add to 4.25. So MSE $=4.25/3\approx1.417$ and RMSE $=\sqrt{1.417}\approx1.190$ (in label units).`,
          "The shifted code gives $(3-5)^2+(5-4)^2=4+1=5$, divided by 2 gives 2.5. It compares each label with a neighbor's prediction, so it measures nothing about the model, and it also drops a row.",
          String.raw`In the correct calculation the third example contributes $4/4.25\approx94\%$ of the total squared error. MSE is dominated by large errors, so inspect the per-row residuals before summarizing.`,
          "Other mistakes: dividing by $n-1=2$ gives $2.125$, which is correct for an unbiased variance estimate but not for a mean error. Predictions sorted in a different order than the labels, mixing training rows with held-out rows, and comparing errors computed on different transforms of the label (log versus raw) all invalidate the comparison. Always assert that ids line up before computing metrics."
        ]
      },
      {
        tag: "Interview · ML engineering",
        title: "Weight decay as a multiplicative shrink",
        question: String.raw`L2 regularization adds $\frac{\lambda}{2}\|\theta\|^2$ to the loss. Write the gradient-descent update with learning rate $\eta$, show that it multiplies the weights by $(1-\eta\lambda)$ at every step, and compute the total shrinkage after 1000 steps with $\eta=0.1$ and $\lambda=0.01$ if the data gradient were zero. Why does AdamW decouple the decay from the gradient?`,
        hint: String.raw`The gradient of $\frac\lambda2\|\theta\|^2$ is $\lambda\theta$. Then repeat the multiplication $t$ times.`,
        answer: [
          String.raw`The total gradient is $g_t+\lambda\theta_t$, so $\theta_{t+1}=\theta_t-\eta(g_t+\lambda\theta_t)=(1-\eta\lambda)\theta_t-\eta g_t$. The weights are shrunk by the factor $1-\eta\lambda$ before the data gradient is applied.`,
          String.raw`With $g_t=0$ the weights after $t$ steps are $(1-\eta\lambda)^t\theta_0$. For $\eta\lambda=0.001$ and $t=1000$: $0.999^{1000}\approx0.3677$, close to $e^{-1}\approx0.3679$ since $\eta\lambda t=1$.`,
          String.raw`The time constant of the decay is $1/(\eta\lambda)=1000$ steps. If you double the learning rate you halve the number of steps over which weights shrink by a factor of $e$.`,
          String.raw`With Adam, an L2 term is added to $g_t$ and then divided by $\sqrt{\hat v_t}$, so weights with large gradient history are decayed less than weights with small gradient history, and the effective decay depends on the optimizer state. AdamW applies $\theta\leftarrow\theta-\eta\big(\hat m_t/(\sqrt{\hat v_t}+\epsilon)+\lambda\theta\big)$, so every weight decays at the same rate $\eta\lambda$. For plain SGD the two views are identical; for adaptive methods they are not.`
        ]
      },
      {
        tag: "Interview · AI research",
        title: "Why attention divides by the square root of the key dimension",
        question: String.raw`In attention the score is $s=q^\top k/\sqrt{d_k}$. Suppose the entries of $q$ and $k$ are independent with mean 0 and variance 1. Show that $\operatorname{Var}(q^\top k)=d_k$, give the standard deviation for $d_k=64$, and explain what goes wrong in the softmax without the scaling.`,
        hint: String.raw`Write $q^\top k=\sum_iq_ik_i$ and compute the variance of one term and then of the sum.`,
        answer: [
          String.raw`Each term $q_ik_i$ has mean $\mathbb E[q_i]\mathbb E[k_i]=0$ and second moment $\mathbb E[q_i^2]\,\mathbb E[k_i^2]=1$, so its variance is 1.`,
          String.raw`The $d_k$ terms are uncorrelated (independence across coordinates), so variances add: $\operatorname{Var}(q^\top k)=d_k$. For $d_k=64$ the standard deviation is $\sqrt{64}=8$. A simulation with 200,000 random pairs gives a variance of 63.8, matching.`,
          String.raw`Dividing by $\sqrt{d_k}$ gives variance exactly 1 for every $d_k$, so the softmax inputs have the same scale no matter how wide the head is.`,
          String.raw`Without it, a score gap of one standard deviation is 8, so two keys would receive probabilities $e^8/(1+e^8)\approx0.99966$ and $0.00034$. The softmax gradient $p(1-p)\approx3.4\times10^{-4}$ is nearly zero (saturation). With scaling the gap is 1, giving $0.731$ and gradient $0.197$, about 600 times larger.`,
          "Trap: the argument assumes independent, zero-mean, unit-variance coordinates. Real queries and keys are correlated, but the scaling still keeps the logit scale from growing with the head dimension, and the same reasoning shows why initialization and normalization matter."
        ]
      }
    ]
  }
});
