Object.assign(window.MATH_LESSONS, {
  "c:sample-spaces-events-and-the-axioms": {
    intro: "A sample space Ω lists all possible outcomes of an experiment. An event is a set of outcomes, such as all even die rolls. A probability measure assigns nonnegative weights to events, gives the whole space weight one, and adds weights of mutually exclusive events (events with no shared outcome).",
    formula: String.raw`P(A)\ge 0,\quad P(\Omega)=1,\quad P\Bigl(\bigcup_i A_i\Bigr)=\sum_i P(A_i)\quad(A_i\text{ pairwise disjoint})`,
    example: String.raw`Roll a fair die. Event A, an even roll, contains 2, 4 and 6. Event B, a roll above four, contains 5 and 6. The union contains four outcomes, so $P(A\cup B)=4/6$. Adding $3/6+2/6$ alone would count 6 twice.`,
    takeaway: "Counting favorable outcomes and dividing by the total works only when the individual outcomes are equally likely.",
    practice: [
      {title: "Take the complement", question: "A fair die is rolled. What is the probability it does not show 1 or 2?", hint: "Subtract the two excluded outcomes from the whole space.", answer: "The excluded event has probability 2/6, so its complement has probability 1 − 2/6 = 2/3."},
      {title: "Overlapping incidents", question: "On a given day a service has a 12% chance of slow uploads, an 8% chance of slow downloads and a 3% chance of both. What is the chance of neither?", hint: "Find the union before taking its complement.", answer: "At least one slowdown has probability 0.12 + 0.08 − 0.03 = 0.17. Neither has probability 0.83."}
    ]
  },
  "c:counting-permutations-and-combinations": {
    intro: "If a choice can be made in stages, multiply the number of available options at each stage when those counts are fixed. A permutation counts ordered selections without repeats. A combination counts unordered selections, so divide by the number of orders of each selection. The factorial n! is the product of integers from 1 to n, with 0! = 1.",
    formula: String.raw`P(n,k)=\frac{n!}{(n-k)!},\qquad \binom nk=\frac{P(n,k)}{k!},\qquad 0\le k\le n`,
    example: "Six people can fill chair and secretary roles in 6 × 5 = 30 ways. If the task is simply to send two delegates, each pair was counted twice, so there are 15 choices.",
    takeaway: "Ask whether swapping two chosen items changes the outcome, and whether reuse is allowed, before choosing a formula.",
    practice: [
      {title: "Podium order", question: "How many first-, second- and third-place podiums are possible among five runners with no ties?", hint: "Remove each winner before choosing the next.", answer: "The positions are different roles, so there are 5 × 4 × 3 = 60 podiums."},
      {title: "Audit sample", question: "An auditor samples three distinct accounts uniformly from ten. Four are flagged. What is the probability of exactly two flags?", hint: "Choose two from the flagged group and one from the others.", answer: String.raw`There are $\binom42\binom61=6\cdot6=36$ favorable samples out of $\binom{10}3=120$, so the probability is 0.30.`}
    ]
  },
  "c:conditional-probability": {
    intro: "Conditioning means calculating inside a smaller sample space. Once you know B occurred, keep only outcomes in B and rescale their probabilities so they sum to one. The vertical bar in P(A | B) reads given B.",
    formula: String.raw`P(A\mid B)=\frac{P(A\cap B)}{P(B)}\quad(P(B)>0),\qquad P(A\cap B)=P(B)P(A\mid B)`,
    example: "Of 100 orders, 40 shipped express, and 10 were both express and late. The late rate among express orders is 10/40 = 25%; the fraction of all orders that were express and late is 10/100 = 10%.",
    takeaway: "The event after the bar determines the denominator; swapping the two events usually changes the answer.",
    visual: {kind: "flow", steps: ["All 100 orders", "Keep 40 express orders", "Count 10 late: 10/40"], caption: "Conditioning changes the reference group before the probability is calculated."},
    practice: [
      {title: "Restricted die", question: "A fair die rolled an odd number. What is the probability it rolled higher than 2?", hint: "List the three remaining outcomes.", answer: "The possibilities are 1, 3 and 5. Two exceed 2, so the conditional probability is 2/3."},
      {title: "Sequential inventory", question: "A crate contains three faulty and seven sound parts. Two are chosen without replacement. What is the chance both are faulty?", hint: "The second draw is made from the reduced crate.", answer: "The first faulty draw has probability 3/10. Then two of nine remaining parts are faulty, giving (3/10)(2/9) = 1/15."}
    ]
  },
  "c:bayes-rule": {
    intro: "Bayes’ rule reverses the direction of a conditional probability. The prior is the probability of the hypothesis before observing data, the likelihood is the probability of the observation under that hypothesis, and the posterior is the updated probability after observing it. The denominator is the overall probability of the observation.",
    formula: String.raw`P(H\mid E)=\frac{P(E\mid H)P(H)}{P(E\mid H)P(H)+P(E\mid H^c)P(H^c)}`,
    example: "Imagine 1,000 transactions, 10 of which are fraudulent. An alert catches 80% of fraud and flags 10% of legitimate transactions. The expected alert counts are 8 true alerts and 99 false alerts. Among alerts, the fraud probability is 8/107, about 7.5%.",
    takeaway: "A high detection rate does not imply a high probability that an alert is correct, particularly when the underlying event is rare.",
    visual: {kind: "flow", steps: ["Split into fraud and legitimate", "Apply each group’s alert rate", "Compare 8 true alerts with all 107"], caption: "Natural frequencies make the denominator and the base rate visible."},
    practice: [
      {title: "Reverse a conditional", question: "Half of queries use a cache. A query times out with probability 0.02 with a cache and 0.08 without one. Given a timeout, what is the chance it used the cache?", hint: "Calculate timeout probability mass from each group.", answer: "The two masses are 0.5 × 0.02 = 0.01 and 0.5 × 0.08 = 0.04. The posterior cache probability is 0.01/0.05 = 0.20."},
      {title: "Second independent signal", question: "An issue has prior probability 10%. Each of two alerts has a true-positive rate of 0.9 and a false-positive rate of 0.1, and their results are independent given issue status. What is the probability of an issue after two positive alerts?", hint: "Square both likelihoods, but apply the prior only once.", answer: "The masses are 0.1 × 0.9² = 0.081 and 0.9 × 0.1² = 0.009. The normalized issue probability is 0.081/0.09 = 0.90."}
    ]
  },
  "c:the-law-of-total-probability": {
    intro: "A partition divides all outcomes into nonoverlapping groups. To find the overall event rate, multiply each group’s event rate by the probability of being in that group and add. This is a weighted average, not an average across group names.",
    formula: String.raw`P(A)=\sum_i P(A\mid B_i)P(B_i),\qquad \bigcup_i B_i=\Omega,\quad B_i\cap B_j=\varnothing\ (i\ne j)`,
    example: "A help desk receives 60% of its requests by chat and 40% by email. If 5% of chat requests and 20% of email requests escalate, the overall rate is 0.60 × 0.05 + 0.40 × 0.20 = 0.11.",
    takeaway: "Stable subgroup rates can hide a changing overall rate if the subgroup proportions shift.",
    practice: [
      {title: "Weighted failure rate", question: "One route carries 75% of deliveries and loses 2%; the other loses 6%. What fraction of all deliveries are lost?", hint: "The second route carries the remaining 25%.", answer: "The weighted rate is 0.75 × 0.02 + 0.25 × 0.06 = 0.03."},
      {title: "Traffic mix shift", question: "Mobile and desktop error rates remain at 4% and 1%. Mobile traffic rises from 25% to 75%. How much does the overall error rate change?", hint: "Calculate two weighted rates with the same subgroup error rates.", answer: "The old rate is 0.25 × 0.04 + 0.75 × 0.01 = 1.75%; the new rate is 0.75 × 0.04 + 0.25 × 0.01 = 3.25%. The increase is 1.5 percentage points."}
    ]
  },
  "c:independence-and-conditional-independence": {
    intro: "Two events are independent if knowing one occurred does not change the probability of the other. Conditional independence asks the same question after restricting to a known group. For random variables, independence means the product rule holds for every choice of events defined by the variables.",
    formula: String.raw`P(A\cap B)=P(A)P(B),\qquad P(A\cap B\mid C)=P(A\mid C)P(B\mid C)\quad(P(C)>0)`,
    example: "Pick a fair coin with probability 1/2 or a double-headed coin otherwise, then toss that coin twice independently given its type. Each toss has marginal head probability 3/4. Both heads have probability 1/2 × 1/4 + 1/2 × 1 = 5/8, not (3/4)². The tosses are independent given the coin type, but dependent without it.",
    takeaway: "Disjoint events of positive probability cannot be independent. Grouping or conditioning can also change whether events are independent.",
    practice: [
      {title: "Check the product", question: "Events A and B have probabilities 0.4 and 0.5, and their intersection has probability 0.18. Are they independent?", hint: "Compare the intersection with the product.", answer: "Independence would require 0.4 × 0.5 = 0.20. The actual 0.18 is different; the events are dependent."},
      {title: "Shared weather risk", question: "A day is wet with probability 1/4. Two routes have independent delays given weather, each with probability 0.6 on wet days and 0.2 otherwise. What is the chance both are delayed, and are they marginally independent?", hint: "Average the conditional products, then compare with the product of marginal rates.", answer: "Both are delayed with probability 0.25 × 0.36 + 0.75 × 0.04 = 0.12. Each marginal delay rate is 0.30, whose squared value is 0.09. Shared weather makes the delays marginally dependent."}
    ]
  },
  "c:probability-by-simulation-monte-carlo": {
    intro: "Monte Carlo estimates a probability by simulating many trials of a model and counting how often the event occurs. An indicator is 1 for a hit and 0 otherwise. The simulation estimates the probability under the model you programmed, not necessarily the real-world probability.",
    formula: String.raw`\hat p=\frac1n\sum_{i=1}^n \mathbf 1\{A_i\},\qquad \widehat{\operatorname{SE}}(\hat p)=\sqrt{\frac{\hat p(1-\hat p)}{n}}\quad\text{for independent trials}`,
    example: "Simulate 10,000 independent pairs of fair dice. If 1,677 sums equal seven, the estimate is 0.1677, with estimated standard error about 0.0037. The exact probability from counting the six successful pairs out of 36 is about 0.1667.",
    takeaway: "More trials reduce random simulation error, not modeling errors. For rare events, zero hits do not prove probability zero.",
    visual: {kind: "flow", steps: ["Simulate one trial", "Record event as 0 or 1", "Repeat independently", "Average indicators"], caption: "The same event check is applied to every trial before the proportion is calculated."},
    practice: [
      {title: "Count simulation hits", question: "A simulation of 2,000 independent requests yields 82 timeouts. What is the estimated timeout probability and its standard error?", hint: "Use the observed rate in the Bernoulli variance formula.", answer: "The rate is 82/2,000 = 0.041. Its estimated standard error is the square root of 0.041 × 0.959/2,000, about 0.00443."},
      {title: "Rare-event budget", question: "A failure has probability about 0.001 per independent trial. Roughly how many trials would give a standard error around 10% of that probability?", hint: "Set the target absolute error to 0.0001 and solve for n.", answer: "Solve 0.001 × 0.999/n = 0.0001². This gives n ≈ 99,900, or about 100,000 trials, rather than merely enough trials to see one failure."}
    ]
  },
  "c:naive-bayes-as-an-application": {
    intro: "Naive Bayes scores each class using its prior times the likelihood of the observed features. The naive assumption is that features are independent once the class is fixed. This lets the classifier multiply simple feature likelihoods instead of estimating a large joint table.",
    formula: String.raw`\hat c=\arg\max_c\left[\log P(c)+\sum_j\log P(X_j=x_j\mid c)\right]`,
    example: "A support ticket is billing-related with prior 0.2. In billing tickets, the observed words refund and fee have probabilities 0.6 and 0.5; in other tickets they have probabilities 0.1 and 0.2. The scores are 0.2 × 0.6 × 0.5 = 0.06 and 0.8 × 0.1 × 0.2 = 0.016. Predict billing; normalizing the scores gives about 0.789 under the model.",
    takeaway: "Logs turn products into sums and help avoid underflow. Smoothing prevents an unseen feature from giving a whole class an automatic zero score.",
    practice: [
      {title: "Rank two classes", question: "Class priors for A and B are 0.6 and 0.4. Two observed features have likelihoods 0.2 and 0.5 under A, and 0.5 and 0.4 under B. Which class wins?", hint: "Multiply each prior by the two likelihoods for that class.", answer: "A scores 0.06 and B scores 0.08, so choose B. Its normalized probability under the model is 0.08/0.14 ≈ 0.571."},
      {title: "Duplicate evidence", question: "With equal priors a binary feature is present with probability 0.8 under A and 0.2 under B. What posterior for A does naive Bayes report if an exact copy of the present feature is added as a second column? What should the answer be?", hint: "Distinguish two copies of one observation from two independent observations.", answer: "The naive score ratio changes from 4 to 16, giving 16/17 ≈ 0.941. The correct posterior is still 0.8 because the copied column provides no new information."}
    ]
  },

  "c:discrete-random-variables-and-pmfs": {
    intro: "A random variable assigns a number to each outcome. A discrete random variable has a finite or countable set of values, called its support. A probability mass function (PMF) gives the probability of each value; to get a range probability, add the masses in that range.",
    formula: String.raw`p_X(x)=P(X=x),\qquad \sum_x p_X(x)=1,\qquad P(X\in S)=\sum_{x\in S}p_X(x)`,
    example: "Let X be the number of heads in two fair independent tosses. Neither and both each happen for one of four equally likely sequences; one head happens for two sequences. The masses at 0, 1 and 2 are 1/4, 1/2 and 1/4, so at least one head has probability 3/4.",
    takeaway: "The distinct numeric values need not be equally likely even when the underlying outcomes are.",
    visual: {kind: "plot", x: "Number of heads", y: "Probability mass", series: [{label: "Two fair tosses", points: [[0, 0.25], [1, 0.5], [2, 0.25]]}], caption: "Only the integer coordinates carry probability; the middle value has twice the mass of each endpoint."},
    practice: [
      {title: "Fill a missing mass", question: "A count takes values 0, 1 and 2 with probabilities 0.2, 0.3 and q. Find q and the probability that the count is at least one.", hint: "All masses must sum to 1.", answer: "The missing mass is 1 − 0.2 − 0.3 = 0.5. At least one has probability 0.3 + 0.5 = 0.8."},
      {title: "Aggregate outcome scores", question: "Two independent tickets are each urgent with probability 0.3. Score zero if neither is urgent, 5 if exactly one is urgent, and 12 if both are urgent. Find the score PMF.", hint: "There are two disjoint ways to have exactly one urgent ticket.", answer: "The masses are 0.7² = 0.49 at 0, 2 × 0.3 × 0.7 = 0.42 at 5, and 0.3² = 0.09 at 12. They sum to one."}
    ]
  },
  "c:continuous-random-variables-pdfs-and-cdfs": {
    intro: "For a continuous model with a probability density function (PDF), probability comes from area under the density, not from its height at a point. The cumulative distribution function (CDF) records the probability of being at or below a threshold and applies to discrete variables too.",
    formula: String.raw`F_X(x)=P(X\le x),\qquad P(a<X\le b)=F_X(b)-F_X(a)=\int_a^b f_X(t)\,dt`,
    example: String.raw`A delay is uniform between zero and four seconds, so its density is $1/4$ there. Between one and three seconds the area is $(3-1)/4=1/2$. At exactly two seconds the interval has zero width and the probability is zero.`,
    takeaway: "A density can exceed one: it is probability per unit of the measurement scale. Its total area, not its peak height, must equal one.",
    visual: {kind: "plot", x: "Delay (seconds)", y: "Cumulative probability", series: [{label: "Uniform delay from 0 to 4", points: [[-1, 0], [0, 0], [1, 0.25], [2, 0.5], [3, 0.75], [4, 1], [5, 1]]}], caption: "The CDF is flat outside the possible delays; an interval probability is the vertical rise between its endpoints."},
    practice: [
      {title: "Read the CDF", question: "A latency CDF gives values 0.35 at 200 ms and 0.90 at 500 ms. What is the probability latency is above 200 ms and at most 500 ms?", hint: "Use the difference of the two accumulated probabilities.", answer: "The probability is 0.90 − 0.35 = 0.55."},
      {title: "Normalize a ramp", question: String.raw`A fraction X has density $f(x)=cx$ for $0\le x\le1$ and zero elsewhere. Find c and the probability X exceeds 0.8.`, hint: "Integrate over the whole support first.", answer: String.raw`Normalizing gives $\int_0^1 cx\,dx=c/2=1$, so $c=2$. The tail area is $\int_{0.8}^1 2x\,dx=1-0.8^2=0.36$.`}
    ]
  },
  "c:expectation-and-its-linearity": {
    intro: "Expectation is the probability-weighted average of a random variable, when the average exists. For a discrete variable sum value times mass; for a variable with a density integrate value times density. Linearity lets you add expectations even when the variables are dependent.",
    formula: String.raw`\mathbb E[X]=\sum_x x p_X(x)\ \text{or}\ \int x f_X(x)\,dx,\qquad \mathbb E[aX+bY+c]=a\mathbb E[X]+b\mathbb E[Y]+c`,
    example: "A delivery costs 8 USD normally and 18 USD if expedited, and 30% are expedited. The expected cost is 0.7 × 8 + 0.3 × 18 = 11 USD. The same result comes from an 8 USD base cost plus a 10 USD surcharge paid 30% of the time.",
    takeaway: "The expected value may never occur on a single trial, and linearity does not extend to products or nonlinear functions in general.",
    practice: [
      {title: "Weighted test score", question: "A random check scores 0, 2 or 5 with probabilities 0.2, 0.5 and 0.3. Find its expectation.", hint: "Multiply each score by its probability.", answer: "The weighted mean is 0 × 0.2 + 2 × 0.5 + 5 × 0.3 = 2.5."},
      {title: "Expected rollout failures", question: "Four services each have a 5% chance to fail a rollout, possibly due to a shared dependency. What is the expected failure count, and do you need independence?", hint: "Write the total as the sum of four failure indicators.", answer: "Each indicator has expectation 0.05, so the total expectation is 0.20. Dependence affects the distribution of the total but not this average."}
    ]
  },
  "c:variance-and-standard-deviation": {
    intro: "Variance is the average squared distance from the mean. Standard deviation is its square root, so it uses the same units as the original variable. A shift moves the mean without changing the spread; scaling by a multiplies standard deviation by the magnitude of a.",
    formula: String.raw`\operatorname{Var}(X)=\mathbb E[(X-\mu)^2]=\mathbb E[X^2]-\mu^2,\quad \mu=\mathbb E[X],\quad \operatorname{SD}(aX+b)=|a|\sqrt{\operatorname{Var}(X)}`,
    example: "A wait is 2 or 6 minutes with equal probabilities. The mean is 4 minutes, so both squared deviations are 4 square minutes. Variance is 4 square minutes and standard deviation is 2 minutes. Adding a fixed 3 minutes changes neither measure of spread.",
    takeaway: "Variances of sums need covariance terms unless the variables are uncorrelated; standard deviations do not generally add.",
    practice: [
      {title: "Indicator spread", question: "A variable is 1 with probability 0.2 and 0 otherwise. Find its variance and standard deviation.", hint: "Squaring a zero-one variable leaves it unchanged.", answer: "Its mean and second moment are each 0.2. Variance is 0.2 − 0.2² = 0.16, so standard deviation is 0.4."},
      {title: "Combined latency", question: "Two independent stages have standard deviations of 3 ms and 4 ms. What is the standard deviation of their total latency in seconds?", hint: "Add variances, take the square root, and convert units.", answer: "The total variance is 3² + 4² = 25 square ms. Its standard deviation is 5 ms, or 0.005 seconds."}
    ]
  },
  "c:bernoulli-binomial-and-categorical": {
    intro: "Bernoulli models one zero-or-one trial, and binomial counts successes in a fixed number of independent Bernoulli trials with the same success probability. A categorical variable models one draw from a list of mutually exclusive labels, which need not be ordered.",
    formula: String.raw`\begin{aligned}P(B=1)&=p,\quad P(B=0)=1-p,\\ P(X=k)&=\binom nk p^k(1-p)^{n-k}\quad(X\sim\operatorname{Bin}(n,p)),\\ P(Y=j)&=p_j,\quad \sum_jp_j=1.\end{aligned}`,
    example: "Three independent devices each connect on their first attempt with probability 0.8. There are three locations for the single failure in a two-success outcome, giving 3 × 0.8² × 0.2 = 0.384. If you record each device as fast, slow or failed, the individual outcome instead calls for a categorical model.",
    takeaway: "A varying success probability or dependence between trials generally invalidates the binomial PMF.",
    practice: [
      {title: "No successes", question: "Five independent visitors each subscribe with probability 0.1. What is the probability that none subscribe?", hint: "Multiply five failure probabilities.", answer: "The no-subscription probability is 0.9⁵ = 0.59049."},
      {title: "Translate class probabilities", question: "Messages are independently labeled bug, feature or other with probabilities 0.2, 0.3 and 0.5. What is the chance at least two of four messages are bugs?", hint: "Turn each categorical draw into a bug indicator, and subtract counts 0 and 1.", answer: "The bug count is binomial with n = 4 and p = 0.2. The probability is 1 − 0.8⁴ − 4 × 0.2 × 0.8³ = 0.1808."}
    ]
  },
  "c:poisson-and-exponential": {
    intro: "A homogeneous Poisson process models events at a constant rate λ per time unit, with independent counts in disjoint time intervals. The event count in a fixed interval is Poisson, while the waiting time to the next event is exponential. The probability of waiting past t equals the probability of zero events before t.",
    formula: String.raw`P(N_t=k)=e^{-\lambda t}\frac{(\lambda t)^k}{k!},\qquad P(T>t)=e^{-\lambda t},\qquad \mathbb E[T]=1/\lambda`,
    example: String.raw`Jobs arrive at rate 2 per minute. In half a minute the expected count is 1. The probability of exactly one arrival is $e^{-1}$, and the probability of waiting more than half a minute for the first arrival is also $e^{-1}$, because that is the probability of zero arrivals in the interval.`,
    takeaway: "Match rate and time units. Bursty traffic or a time-varying rate need not satisfy this homogeneous process model.",
    visual: {kind: "plot", x: "Minutes", y: "Chance of no arrival yet", series: [{label: "Rate 2 per minute", points: [[0, 1], [0.25, 0.6065], [0.5, 0.3679], [0.75, 0.2231], [1, 0.1353], [1.5, 0.0498], [2, 0.0183]]}], caption: "The survival function falls by the same ratio over every equal time increment."},
    practice: [
      {title: "Convert the rate", question: "Requests follow a Poisson process at six per hour. What is the chance of no requests in ten minutes?", hint: "Ten minutes is one sixth of an hour.", answer: String.raw`The expected count is $6/6=1$, so the probability of zero requests is $e^{-1}\approx0.368$.`},
      {title: "Waiting after a quiet period", question: "Calls follow a Poisson process at three per hour. Given that no call arrived in the first 20 minutes, what is the probability of a call in the next 10 minutes?", hint: "Disjoint Poisson intervals have independent counts.", answer: String.raw`The next ten minutes have mean count $3/6=0.5$, unaffected by the quiet period. At least one call has probability $1-e^{-0.5}\approx0.393$.`}
    ]
  },
  "c:uniform-normal-and-beta": {
    intro: "A continuous uniform distribution gives equal density everywhere on a bounded interval. A normal distribution is symmetric around its mean and uses variance to set its spread. A beta distribution has support between zero and one and two positive shape parameters, making it useful for representing uncertainty about proportions.",
    formula: String.raw`\begin{aligned}f_{\rm Unif}(x)&=\frac1{b-a}\quad(a\le x\le b),\\ f_{\rm Normal}(x)&=\frac{e^{-(x-\mu)^2/(2\sigma^2)}}{\sqrt{2\pi}\sigma},\\ f_{\rm Beta}(x)&=\frac{x^{\alpha-1}(1-x)^{\beta-1}}{B(\alpha,\beta)}\quad(0<x<1).\end{aligned}`,
    example: String.raw`For an unknown probability p, a $\operatorname{Beta}(2,3)$ density is proportional to $p(1-p)^2$, favoring lower over higher probabilities. Its mean is $2/(2+3)=0.4$. The special case $\operatorname{Beta}(1,1)$ is uniform on the unit interval. Here $B(\alpha,\beta)$ is the integral that makes the beta density's area one.`,
    takeaway: "Choose a support first: a normal variable can go outside the unit interval even when its mean lies inside it.",
    practice: [
      {title: "Uniform interval", question: "A monitoring poll arrives uniformly between 4 and 10 seconds after a trigger. What is the chance it arrives before 7 seconds?", hint: "Compare the lengths of the favorable interval and the full interval.", answer: "The favorable length is 7 − 4 = 3 seconds out of 10 − 4 = 6, giving probability 1/2."},
      {title: "Choose a model for a proportion", question: "An engineer considers a normal distribution with mean 0.4 and positive variance, or a Beta(4,6), for an unknown defective fraction. Which respects the support, and what is its mean?", hint: "A fraction cannot be below zero or above one; the beta mean is first shape divided by the sum.", answer: "Beta(4,6) assigns no probability outside the unit interval and has mean 4/(4 + 6) = 0.4. The nondegenerate normal assigns some probability to impossible values."}
    ]
  },
  "c:functions-of-random-variables": {
    intro: "Applying a function g to a variable X creates another variable Y. To get its distribution, collect all inputs that map to the output event. In the discrete case add their probabilities; in the continuous case a cumulative probability can be easier to compute than the density directly.",
    formula: String.raw`P(Y=y)=\sum_{x:g(x)=y}P(X=x)\ \text{(discrete)},\qquad F_Y(y)=P(g(X)\le y),\quad Y=g(X)`,
    example: String.raw`A signed error is −2, 0 or 2 with probabilities 0.2, 0.5 and 0.3. Its square is 0 with probability 0.5 and 4 with probability $0.2+0.3=0.5$. Thus $\mathbb E[X^2]=2$, while $\mathbb E[X]^2=0.2^2=0.04$.`,
    takeaway: "A non-injective function maps multiple inputs to one output. Do not drop one branch or apply a nonlinear function to the mean as a shortcut.",
    practice: [
      {title: "Threshold a measurement", question: "A score is 1, 2 or 3 with probabilities 0.1, 0.6 and 0.3. Define an alert as 1 for score at least 2 and 0 otherwise. Find its distribution.", hint: "Exactly two scores map to the alert value 1.", answer: "The alert is Bernoulli with probability 0.6 + 0.3 = 0.9 of value 1 and probability 0.1 of value 0."},
      {title: "Square a continuous error", question: String.raw`A signed error is uniform on $[-1,1]$. Find the CDF of its square Y on $0\le y\le1$ and the chance Y is at most 0.09.`, hint: "Rewrite the square inequality as an interval for the signed error.", answer: String.raw`The interval is $[-\sqrt y,\sqrt y]$, with length $2\sqrt y$ out of 2. Thus $F_Y(y)=\sqrt y$ on the given range and $F_Y(0.09)=0.3$.`}
    ]
  },
  "c:sums-of-random-variables-and-convolution": {
    intro: "A sum can reach the same value in many ways. Convolution builds the distribution of a sum of independent variables by pairing each possible first value with the second value needed to reach the target, then adding or integrating those contributions.",
    formula: String.raw`p_{X+Y}(s)=\sum_x p_X(x)p_Y(s-x),\qquad f_{X+Y}(s)=\int f_X(x)f_Y(s-x)\,dx\quad\text{under independence}`,
    example: "Two independent fair dice sum to four through (1,3), (2,2) or (3,1). Each ordered pair has probability 1/36, so the mass at four is 3/36 = 1/12.",
    takeaway: "For dependent variables, use their joint probabilities along the same sum constraint, not the product of their marginals.",
    practice: [
      {title: "Unequal Bernoulli rates", question: "One independent indicator succeeds with probability 0.7 and another with 0.4. Find the chance their sum is one.", hint: "One success can be on either indicator.", answer: "The probability is 0.7 × 0.6 + 0.3 × 0.4 = 0.54."},
      {title: "Two bounded waits", question: String.raw`Two independent waiting times are uniform on $[0,1]$ seconds. Find the chance their sum is at most 0.5 seconds.`, hint: "The joint density is one on the unit square. Sketch the region under the sum threshold.", answer: "The region is a right triangle with both legs 0.5, so its area and probability are 0.5 × 0.5 × 0.5 = 0.125."}
    ]
  },
  "c:conditional-expectation-and-the-law-of-total-exp": {
    intro: "Conditional expectation is the average inside a group specified by known information. As the group changes, that average is itself a random variable. The law of total expectation says that averaging the group means using the group probabilities recovers the overall mean.",
    formula: String.raw`\mathbb E[X]=\mathbb E[\mathbb E[X\mid G]]=\sum_g \mathbb E[X\mid G=g]P(G=g)\quad\text{for discrete }G`,
    example: "An order averages 4 USD in shipping if it is domestic and 14 USD if it is international. If 80% are domestic, the average is 0.8 × 4 + 0.2 × 14 = 6 USD. The high-cost group matters in proportion to its frequency.",
    takeaway: "The distribution of groups must match the population you are averaging over; an unweighted mean of subgroup means usually answers a different question.",
    practice: [
      {title: "Average shift output", question: "A shift is day with probability 0.75 and night otherwise. Mean output is 40 items on days and 28 on nights. Find overall expected output.", hint: "The night weight is 0.25.", answer: "The weighted mean is 0.75 × 40 + 0.25 × 28 = 37 items."},
      {title: "Recover a missing group mean", question: "A rollout’s overall mean latency is 160 ms. Three quarters of requests use cached data with mean latency 100 ms. What is the mean for uncached requests?", hint: "Set the weighted mean equal to 160 and solve for the unknown.", answer: "If the missing mean is m, then 160 = 0.75 × 100 + 0.25m. Therefore m = 340 ms."}
    ]
  },

  "c:joint-marginal-and-conditional-distributions": {
    intro: "A joint distribution describes variables together. A marginal describes one variable alone, found by summing or integrating away the other. A conditional distribution fixes the other value and divides by its marginal probability or density so the remaining distribution is normalized.",
    formula: String.raw`p_X(x)=\sum_y p_{X,Y}(x,y),\qquad p_{Y\mid X}(y\mid x)=p_{X,Y}(x,y)/p_X(x)\quad(p_X(x)>0)`,
    example: "Among 100 orders, express orders include 6 late and 24 on time, while standard orders include 14 late and 56 on time. The joint express-and-late probability is 6/100; the marginal express probability is 30/100; the late probability given express is 6/30.",
    takeaway: "A marginal adds over the other variable; a conditional normalizes a single row or column. The formulas for densities replace the sum with an integral.",
    visual: {kind: "flow", steps: ["Start with joint order counts", "Sum express row: 6 + 24 = 30", "Normalize late cell: 6/30"], caption: "Dividing a joint cell by its row total yields a conditional probability."},
    practice: [
      {title: "Read a joint table", question: "Joint masses for (X,Y) = (0,0), (0,1), (1,0), (1,1) are 0.1, 0.3, 0.4 and 0.2. Find P(Y = 1) and P(X = 1 given Y = 1).", hint: "Sum the two cells with Y = 1, then normalize the cell with X = 1.", answer: "The marginal is 0.3 + 0.2 = 0.5. The conditional probability is 0.2/0.5 = 0.4."},
      {title: "Slice a triangular population", question: String.raw`The joint density of X and Y is 2 on $0<y<x<1$ and zero elsewhere. Find the conditional density of Y given X = x there, and $P(Y<x/2\mid X=x)$.`, hint: "For fixed x the allowed y interval has length x.", answer: String.raw`Integrating the joint along the slice gives $f_X(x)=2x$. Divide to get $f_{Y\mid X}(y\mid x)=1/x$ for $0<y<x$. The first half of that interval has probability $1/2$.`}
    ]
  },
  "c:covariance-and-correlation": {
    intro: "Covariance averages the product of two variables’ deviations from their means. It is positive when deviations tend to share a sign and negative when they tend to oppose one another. Correlation divides by both standard deviations, yielding a unitless measure of linear association between −1 and 1.",
    formula: String.raw`\operatorname{Cov}(X,Y)=\mathbb E[(X-\mu_X)(Y-\mu_Y)],\qquad \rho_{X,Y}=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}\quad(\sigma_X,\sigma_Y>0)`,
    example: "If X is −1 or 1 with equal probabilities and Y = 5 − 2X, then Y’s mean is 5 and its centered value is −2X. Their covariance is −2, and the standard deviations are 1 and 2, so correlation is −1.",
    takeaway: "A correlation of zero means no linear association, not no relationship. Correlation is undefined for a constant variable.",
    practice: [
      {title: "Scale a covariance", question: "Covariance of X and Y is 6 and their standard deviations are 3 and 4. Find their correlation and the covariance of X with −2Y.", hint: "Normalize by the product of standard deviations; covariance is linear in each slot.", answer: "Correlation is 6/(3 × 4) = 0.5. Multiplying Y by −2 multiplies covariance by −2, giving −12."},
      {title: "Reveal hidden dependence", question: "A sensor error X takes −1, 0 and 1 equally often. Let Y be its squared error. Show covariance is zero and give a reason they are dependent.", hint: "The products X and X cubed both average to zero by symmetry.", answer: "The mean of X is zero and the mean of XY is zero, so covariance is zero. But given X = 0, Y = 0 with certainty, rather than its marginal probability of 1/3."}
    ]
  },
  "c:the-covariance-matrix-and-its-geometry": {
    intro: "A covariance matrix stores each feature’s variance on the diagonal and pairwise covariances off the diagonal. Projecting centered observations onto a unit direction v gives variance equal to the quadratic form in v. Eigenvectors are the main spread directions, and their eigenvalues are the variances along those directions.",
    formula: String.raw`\Sigma=\mathbb E[(X-\mu)(X-\mu)^\top],\qquad \operatorname{Var}(v^\top X)=v^\top\Sigma v\ge0,\qquad \Sigma v=\lambda v`,
    example: String.raw`For $\Sigma=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, the directions $(1,1)/\sqrt2$ and $(1,-1)/\sqrt2$ have variances 3 and 1. Multiplying the matrix by each vector gives that same vector scaled by its variance. Points spread more along the rising diagonal.`,
    takeaway: "An exactly zero eigenvalue means there is no variation along that direction; the matrix is then singular.",
    visual: {kind: "plot", x: "Centered feature 1", y: "Centered feature 2", series: [{label: "Unit Mahalanobis-distance contour", points: [[1.2247, 1.2247], [1.366, 0.366], [0.5, -0.5], [-0.366, -1.366], [-1.2247, -1.2247], [-1.366, -0.366], [-0.5, 0.5], [0.366, 1.366], [1.2247, 1.2247]]}], caption: "This covariance contour extends √3 units along the rising diagonal and 1 unit along the falling diagonal, measured from the center."},
    practice: [
      {title: "Read the principal axis", question: "A two-feature covariance matrix has diagonal entries 9 and 4 and off-diagonal entries zero. Which unit axis has the highest variance?", hint: "The coordinate axes are already eigenvectors.", answer: "The first coordinate axis has variance 9 versus 4 for the second. No direction can beat 9 because a unit direction’s squared coordinates are weights summing to one."},
      {title: "Spot a redundant feature", question: "Two channels record exactly the same zero-mean signal with variance 5. Find the matrix entries and one unit direction with zero variance.", hint: "The covariance of two identical copies equals the signal’s variance.", answer: String.raw`All four entries are 5. The contrast direction $(1,-1)/\sqrt2$ projects the channels to their difference divided by $\sqrt2$, which is always zero.`}
    ]
  },
  "c:the-multivariate-normal-distribution": {
    intro: "A multivariate normal describes a vector whose every linear combination is normal, allowing a zero-variance combination to be constant. Its mean vector gives the center and its covariance sets the orientation and spread. For positive definite covariance the density contours have equal Mahalanobis distance, a distance that scales deviations by covariance.",
    formula: String.raw`f(x)=\frac{\exp[-\tfrac12(x-\mu)^\top\Sigma^{-1}(x-\mu)]}{(2\pi)^{d/2}|\Sigma|^{1/2}},\qquad x\in\mathbb R^d`,
    example: "For a centered Gaussian with independent coordinates of standard deviations 2 and 1, compare (2,0) with (0,2). Their squared standardized distances are 1 and 4, so the first has greater density by a factor of exp(1.5), even though both have ordinary distance 2.",
    takeaway: "Normal marginals do not prove the joint distribution is normal. A singular covariance can still describe a Gaussian vector, but it has no full-dimensional density.",
    practice: [
      {title: "Equal density points", question: "A centered two-dimensional Gaussian has diagonal variances 4 and 9. Do (2,0) and (0,3) have equal density?", hint: "Standardize each coordinate by its standard deviation.", answer: "Both have squared standardized distance 1, so the exponential term and the shared normalization constant give equal density."},
      {title: "Test joint normality", question: "Let X be standard normal and S an independent fair sign. Set Y = SX. Both marginals are standard normal. Why is the joint not Gaussian?", hint: "Examine the distribution of the sum given S.", answer: "When S = −1 the sum is exactly zero, with probability 1/2; otherwise the sum is 2X and is continuous. A normal with positive variance has no point mass, and a constant normal cannot have a continuous part."}
    ]
  },
  "c:conditioning-and-marginalising-gaussians": {
    intro: "Marginalizing a jointly Gaussian vector retains the means and covariance entries for the variables kept. Conditioning on an observed block Y shifts the mean of X toward values predicted by Y and subtracts the variance explained by Y. The covariance block ΣXY contains cross-covariances between the two sets of variables.",
    formula: String.raw`\begin{aligned}X&\sim\mathcal N(\mu_X,\Sigma_{XX}),\\ \mathbb E[X\mid Y=y]&=\mu_X+\Sigma_{XY}\Sigma_{YY}^{-1}(y-\mu_Y),\\ \operatorname{Cov}(X\mid Y)&=\Sigma_{XX}-\Sigma_{XY}\Sigma_{YY}^{-1}\Sigma_{YX}.\end{aligned}`,
    example: "Let X and Y be jointly normal with means zero, variances 4 and 9, and covariance 3. Without Y, X has variance 4. After observing Y = 6, X’s mean moves to (3/9) × 6 = 2 and its variance falls to 4 − 3²/9 = 3.",
    takeaway: "Under the joint Gaussian model, the observed value affects the conditional mean but not the conditional covariance. Use linear solves rather than explicit matrix inversion in code.",
    visual: {kind: "flow", steps: ["Start: X mean 0, variance 4", "Observe Y = 6", "Update: X mean 2, variance 3"], caption: "A correlated Gaussian observation moves the best prediction and reduces remaining uncertainty."},
    practice: [
      {title: "Drop a channel", question: "Two jointly normal channels have means 2 and 7 and variances 5 and 9. What is the second channel’s marginal distribution?", hint: "A marginal simply keeps the second mean and its own variance.", answer: "It is normal with mean 7 and variance 9, regardless of the off-diagonal covariance."},
      {title: "Denoise a measurement", question: "A latent temperature X is normal with mean 20 and variance 4. The reading Y is X plus independent zero-mean Gaussian noise of variance 1. Given Y = 25, what is the conditional mean and variance of X?", hint: "The reading has variance 5 and shares covariance 4 with X.", answer: "The mean is 20 + (4/5)(25 − 20) = 24. The variance is 4 − 4²/5 = 0.8. The reading is informative but not exact."}
    ]
  },
  "c:linear-transformations-of-gaussians": {
    intro: "An affine transformation multiplies a vector by a matrix and then adds a fixed offset. It preserves Gaussianity because any linear combination of its outputs is a linear combination of the original variables plus a constant. Cross-covariances transform along with variances.",
    formula: String.raw`X\sim\mathcal N(\mu,\Sigma)\quad\Longrightarrow\quad AX+b\sim\mathcal N(A\mu+b,A\Sigma A^\top)`,
    example: "Let independent standard normals Z₁ and Z₂ generate X = 2Z₁ and Y = Z₁ + Z₂. Both outputs have mean zero. Their variances are 4 and 2, and their covariance is 2 because the shared Z₁ contributes 2 × 1 × its variance.",
    takeaway: "To simulate a correlated Gaussian, multiply independent standard normals by a factor L with LLᵀ = Σ, such as a Cholesky factor for positive definite Σ, then add the mean.",
    practice: [
      {title: "Convert a normal scale", question: "X is normal with mean 10 and variance 4. Find the distribution of 3X − 2.", hint: "The offset changes only the mean; the scale is squared for the variance.", answer: "The transformed variable is normal with mean 3 × 10 − 2 = 28 and variance 3² × 4 = 36."},
      {title: "Check a linear spread", question: "Two Gaussian measurements X and Y are jointly normal, with means 8 and 5, variances 4 and 9, and covariance 2. Find the distribution of X − Y.", hint: "The negative weight on Y makes the covariance term negative.", answer: "It is normal with mean 8 − 5 = 3 and variance 4 + 9 − 2 × 2 = 9."}
    ]
  },
  "c:mixture-models": {
    intro: "A mixture first draws a hidden component label with weights summing to one, then draws an observation from that component. The resulting density averages component densities at each point. A mixture of different Gaussians is generally not a single Gaussian and may have multiple peaks.",
    formula: String.raw`f(x)=\sum_k\pi_k f_k(x),\quad \sum_k\pi_k=1,\quad P(Z=k\mid x)=\frac{\pi_k f_k(x)}{\sum_j\pi_j f_j(x)}`,
    example: "Suppose 80% of jobs use a fast component with mean 2 seconds and 20% use a slow component with mean 12. Each job comes from one component; across jobs the mean is 0.8 × 2 + 0.2 × 12 = 4 seconds. The mean need not be typical for either component.",
    takeaway: "Mixture variance includes both spread within components and the spread of component means. Do not just average component variances.",
    practice: [
      {title: "Assign a component", question: "A mixture has weights 0.6 and 0.4. At the observed x, the two component densities are 0.1 and 0.3. Find the posterior probability of component two.", hint: "Normalize the weighted component densities at x.", answer: "The contributions are 0.06 and 0.12. The second component probability is 0.12/0.18 = 2/3."},
      {title: "Calculate mixture dispersion", question: "Two equally weighted Gaussian components have means −3 and 3 and each has variance 1. Find the mixture mean and variance.", hint: "Add average within-component variance and variance of the component means.", answer: "The mean is zero by symmetry. Within-component variance contributes 1; the two means are each 3 away from zero and contribute 9. Total variance is 10."}
    ]
  },
  "c:change-of-variables-for-densities": {
    intro: "Changing coordinates stretches or compresses small regions, but each region must keep its probability. For a smooth invertible transformation on the support, multiply the old density at the inverse point by the absolute determinant of the inverse Jacobian. A Jacobian is the matrix of first derivatives and its determinant measures local volume change.",
    formula: String.raw`Y=g(X),\qquad f_Y(y)=f_X(g^{-1}(y))\left|\det Dg^{-1}(y)\right|`,
    example: String.raw`Let X be uniform on $[0,1]$ and set $Y=2X+1$. The inverse is $(y-1)/2$ with derivative $1/2$. Density on $[1,3]$ is therefore $1/2$, so the total area stays one after stretching the interval by two.`,
    takeaway: "Use the inverse derivative and its absolute value; for several invertible branches add the contributions from all valid inverse points.",
    practice: [
      {title: "Reverse a measurement axis", question: String.raw`If X is uniform on $[0,2]$ and $Y=5-X$, find the density and support of Y.`, hint: "Map the endpoints and take the magnitude of the inverse derivative.", answer: String.raw`The support is $[3,5]$. The inverse $x=5-y$ has derivative −1, so its magnitude is 1. The density stays $1/2$ on that interval and is zero outside.`},
      {title: "Transform a log measurement", question: String.raw`Let X be standard normal and $Y=e^X$. Find the density of positive Y in terms of the standard normal density $\phi$.`, hint: "Use the inverse log and its derivative.", answer: String.raw`For $y>0$, the inverse is $\log y$ and the inverse derivative is $1/y$, so $f_Y(y)=\phi(\log y)/y$. It is zero for nonpositive y.`}
    ]
  },

  "c:sample-mean-and-sample-variance": {
    intro: "The sample mean summarizes a dataset’s center and the sample variance measures squared deviations from that center. When observations are independent draws from the same population, the variance with denominator n − 1 is unbiased. Once the sample mean is fitted, the n deviations must add to zero, leaving only n − 1 freely varying deviations.",
    formula: String.raw`\bar x=\frac1n\sum_{i=1}^n x_i,\qquad s^2=\frac1{n-1}\sum_{i=1}^n(x_i-\bar x)^2\quad(n>1)`,
    example: "For readings 2, 4 and 9, the mean is 5. The deviations are −3, −1 and 4, with squared sum 9 + 1 + 16 = 26. Dividing by two gives sample variance 13.",
    takeaway: "Dividing by n describes the average squared deviation of the observed list; dividing by n − 1 targets an unbiased population variance under independent identical sampling.",
    practice: [
      {title: "Compute a sample summary", question: "Find the mean and unbiased sample variance of 1, 3, 3 and 5.", hint: "Center all four observations at their mean before squaring.", answer: "The mean is 3 and the squared deviations sum to 4 + 0 + 0 + 4 = 8. The sample variance is 8/3."},
      {title: "Recalibrate measurements", question: "A batch has sample mean 7 and sample variance 2. An instrument correction doubles each observation and then adds 5. Find the new sample mean and variance.", hint: "The shift cancels from each centered deviation.", answer: "The new mean is 2 × 7 + 5 = 19. Each deviation doubles, so the sample variance is 4 × 2 = 8."}
    ]
  },
  "c:the-law-of-large-numbers": {
    intro: "The law of large numbers says the sample mean approaches the population mean as the number of independent, identically distributed observations with a finite mean grows. In the weak form, the chance of being farther from the mean than any fixed positive tolerance goes to zero.",
    formula: String.raw`P(|\bar X_n-\mu|>\varepsilon)\longrightarrow 0\quad(n\to\infty,\ \varepsilon>0)`,
    example: "For a fair coin the running head proportion approaches 0.5. If the first ten tosses gave seven heads, those first tosses contribute just 7/1,000 to the running proportion after 1,000 tosses; their unusual excess over five heads shifts the total rate by only 0.002 versus starting with five.",
    takeaway: "Convergence does not mean every larger sample is closer to the mean, or that an early run of heads makes tails more likely next.",
    visual: {kind: "plot", x: "Independent fair tosses", y: "Running heads fraction", series: [{label: "One possible running fraction", points: [[10, 0.7], [20, 0.65], [50, 0.54], [100, 0.56], [200, 0.515], [500, 0.496], [1000, 0.503]]}, {label: "True probability", points: [[10, 0.5], [1000, 0.5]]}], caption: "A running average can move away from its target for a while even when it tends toward that target over time."},
    practice: [
      {title: "Interpret long-run accuracy", question: "Independent, identically distributed classifier correctness indicators have mean 0.8. What happens to the chance that measured accuracy differs from 0.8 by more than 0.02 as test size grows?", hint: "Apply the law to a fixed tolerance.", answer: "That chance tends to zero. The result does not say a particular finite test set is within 0.02, or that its accuracy gets closer at every step."},
      {title: "Counterexample with dependent draws", question: "A coin is tossed once and its result, 0 or 1, is copied into every sample position. Does the average converge to the marginal mean 0.5?", hint: "What value does the mean take for every n in each possible run?", answer: "The mean is always the original bit, either 0 or 1. Its distance from 0.5 is always 0.5, so the probability of being farther than 0.1 stays one. Independence is absent."}
    ]
  },
  "c:the-central-limit-theorem": {
    intro: "For independent, identically distributed draws with finite positive variance, the central limit theorem (CLT) gives an approximately standard normal distribution for the centered and scaled sample mean at large sample sizes. It describes variation across repeated samples, not the shape of the raw observations.",
    formula: String.raw`\frac{\sqrt n(\bar X_n-\mu)}{\sigma}\xrightarrow{d}\mathcal N(0,1),\qquad \bar X_n\approx\mathcal N(\mu,\sigma^2/n)`,
    example: "Individual wait times may be skewed, but for 100 independent waits with mean 10 minutes and standard deviation 5 minutes the sample mean has standard deviation 0.5 minutes. Under a usable normal approximation, a mean above 11 is two standard errors above 10 and has probability about 0.023.",
    takeaway: "There is no universal sample-size cutoff where the approximation becomes accurate; strong skew, rare events and heavy tails can make convergence slow.",
    practice: [
      {title: "Standardize the mean", question: "The population mean is 50 and standard deviation is 12. With 36 independent draws, what z-score corresponds to a sample mean of 54?", hint: "Divide by the standard deviation of the mean, not of one data point.", answer: "The mean’s standard deviation is 12/√36 = 2. Its standardized value is (54 − 50)/2 = 2."},
      {title: "Plan a service-level estimate", question: "Independent daily counts have mean 100 and standard deviation 30. Roughly what is the chance the mean of 100 days is below 94 if the CLT approximation is adequate?", hint: "Compute the standard error, then use the lower standard normal tail at −2.", answer: "The standard error is 30/√100 = 3. A mean of 94 gives z = −2, and the lower tail is about 0.023."}
    ]
  },
  "c:standard-error-and-the-1-sqrt-n-rule": {
    intro: "Standard error is the standard deviation of an estimator over repeated samples. For the mean of independent, identically distributed draws with standard deviation σ, averaging reduces standard error by the square root of the sample size. If σ is unknown, the sample standard deviation can estimate it.",
    formula: String.raw`\operatorname{SE}(\bar X)=\sigma/\sqrt n,\qquad \widehat{\operatorname{SE}}(\bar X)=s/\sqrt n,\qquad \widehat{\operatorname{SE}}(\hat p)=\sqrt{\hat p(1-\hat p)/n}`,
    example: "With a population standard deviation of 20 ms, the mean of 25 independent latencies has standard error 4 ms. With 100 latencies it is 2 ms. The individual latencies spread just as much; only the average becomes more stable.",
    takeaway: "Four times as many independent observations halve the standard error; repeated or clustered readings can supply much less information than their count suggests.",
    visual: {kind: "plot", x: "Independent sample size", y: "Standard error (ms)", series: [{label: "Population SD 20 ms", points: [[4, 10], [9, 6.6667], [16, 5], [25, 4], [36, 3.3333], [64, 2.5], [100, 2], [144, 1.6667]]}], caption: "The curve flattens: halving the error from 4 to 2 takes an increase from 25 to 100 samples."},
    practice: [
      {title: "Estimate rate uncertainty", question: "A rate estimate from 400 independent examples is 0.75. What is its estimated standard error?", hint: "Use the Bernoulli variance 0.75 × 0.25.", answer: "The square root of 0.75 × 0.25/400 is about 0.02165, or 2.17 percentage points."},
      {title: "Design for a margin", question: "Independent response times have standard deviation 40 ms. How many observations give standard error at most 2 ms? Approximately how many give a 95% normal-approximation margin at most 2 ms?", hint: "The margin is 1.96 times the standard error.", answer: "For standard error alone, use (40/2)² = 400. For the margin, use (1.96 × 40/2)² = 1536.64, so round up to 1,537."}
    ]
  },
  "c:chebyshev-and-concentration-inequalities": {
    intro: "A concentration inequality bounds the probability that a random quantity strays far from its mean. Chebyshev’s inequality needs only a finite variance and applies to any such distribution. It follows by applying the nonnegative-variable bound P(Z ≥ a) ≤ E[Z]/a to the squared deviation.",
    formula: String.raw`P(|X-\mu|\ge t)\le \frac{\sigma^2}{t^2}\quad(t>0),\qquad P(|\bar X_n-\mu|\ge t)\le \frac{\sigma^2}{nt^2}\quad\text{for independent identical draws}`,
    example: "An unknown score distribution has mean 60 and standard deviation 8. At most 8²/24² = 1/9 of scores can be 24 or more points from the mean. This is a guarantee, not an estimate of the actual tail probability.",
    takeaway: "The bound can be loose or exceed one; assumptions like bounded independent observations allow sharper bounds such as Hoeffding’s inequality.",
    practice: [
      {title: "Bound a two-sided tail", question: "A measurement has standard deviation 3. Bound the probability it differs from its mean by at least 12.", hint: "Convert the distance to a multiple of the standard deviation.", answer: "Chebyshev gives at most 3²/12² = 1/16 = 6.25%."},
      {title: "Guarantee average accuracy", question: "Independent readings have population variance 100. How many readings suffice for Chebyshev to bound the chance the average differs from the mean by at least 2 to 0.05?", hint: "Require the variance of the average divided by the squared tolerance to be at most 0.05.", answer: "The bound is 100/(n × 4) = 25/n. Solving 25/n ≤ 0.05 gives n ≥ 500. This is sufficient, not necessarily minimal for the actual population."}
    ]
  },
  "c:minibatch-gradients-as-noisy-estimates": {
    intro: "A gradient lists the derivatives of a loss with respect to its parameters. At fixed parameters, the gradient of an average loss is the average of its per-example gradients. If a minibatch samples examples uniformly, its mean gradient is an unbiased estimate of that full gradient, but can vary between batches.",
    formula: String.raw`g=\frac1N\sum_{i=1}^N g_i,\qquad \hat g=\frac1b\sum_{j=1}^b g_{I_j},\qquad \mathbb E[\hat g]=g,\quad \operatorname{Cov}(\hat g)=\operatorname{Cov}(g_I)/b\quad\text{with replacement}`,
    example: "At one parameter value, three examples give scalar gradients −1, 2 and 5. The full gradient is 2. A one-example uniform minibatch might give −1 or 5, but over draws its expectation is (−1 + 2 + 5)/3 = 2.",
    takeaway: "Unbiased does not mean each step points downhill. Unequal sampling weights generally require correction if the original full-data gradient remains the target.",
    practice: [
      {title: "Compare batch noise", question: "One independently drawn per-example gradient component has variance 64. What is its estimated mean gradient’s standard deviation for batches of size 4 and 16, sampled with replacement?", hint: "Divide variance by batch size, then take square roots.", answer: "The standard deviations are √(64/4) = 4 and √(64/16) = 2."},
      {title: "Correct nonuniform sampling", question: "Two examples have gradient components 2 and 8. You draw the first with probability 0.75 and the second with probability 0.25. What is the naive expected gradient? Give weights that make one draw unbiased for the full-data mean.", hint: "Multiply each sampled gradient by its target probability 0.5 divided by its actual draw probability.", answer: "The naive expectation is 0.75 × 2 + 0.25 × 8 = 3.5 instead of 5. Weight the first by 2/3 and the second by 2. The weighted expectation is 0.5 × 2 + 0.5 × 8 = 5."}
    ]
  },

  "c:estimators-bias-and-variance": {
    intro: "An estimator is a rule that converts data into a guess for a fixed unknown parameter. Its bias is the difference between its average guess over repeated datasets and the truth. Its variance measures how much the guesses change across datasets. Mean squared error combines both.",
    formula: String.raw`\operatorname{Bias}(\hat\theta)=\mathbb E[\hat\theta]-\theta,\qquad \mathbb E[(\hat\theta-\theta)^2]=\operatorname{Var}(\hat\theta)+\operatorname{Bias}(\hat\theta)^2`,
    example: "A thermometer’s readings have mean 21 when the true temperature is 20, and each reading has variance 4. One reading estimates temperature with bias 1 and mean squared error 5. Averaging four independent readings keeps the bias at 1 but reduces variance to 1 and mean squared error to 2.",
    takeaway: "An unbiased estimator need not be accurate on one sample or have lower mean squared error than a biased alternative.",
    practice: [
      {title: "Break down squared error", question: "An estimator has expected value 8, true target 10 and variance 3. Find its bias and mean squared error.", hint: "Square the signed bias before adding variance.", answer: "Bias is 8 − 10 = −2. Mean squared error is 3 + (−2)² = 7."},
      {title: "Shrink a noisy estimate", question: "An unbiased mean estimator has variance 4 and the true mean is 2. What happens to bias, variance and mean squared error if the estimate is multiplied by 1/2?", hint: "A constant scale squares its effect on variance.", answer: "The estimated mean now averages 1, so bias is −1. Variance drops to 4/4 = 1 and mean squared error is 1 + 1 = 2, below the original 4."}
    ]
  },
  "c:likelihood-versus-probability": {
    intro: "Probability treats the model parameter as fixed and asks what data it might produce. Likelihood holds the observed data fixed and compares how well different parameter values predict it. The same mathematical expression may serve both roles, but likelihood need not sum or integrate to one over parameters.",
    formula: String.raw`L(\theta;x)=p_\theta(x),\qquad \ell(\theta;x)=\log L(\theta;x)=\sum_i\log p_\theta(x_i)\quad\text{for independent observations}`,
    example: "One head and two tails observed in that order have likelihood p(1 − p)² as a function of the head probability p. At p = 0.2 it is 0.128; at p = 0.5 it is 0.125. These numbers compare fits; they are not probabilities that the coin’s parameter has either value.",
    takeaway: "A continuous-data likelihood uses densities, not point probabilities. To assign probabilities to parameter ranges, a Bayesian calculation also needs a prior and normalization.",
    practice: [
      {title: "Compare two coin models", question: "Two independent tosses both give heads. What is the likelihood ratio of p = 0.8 versus p = 0.4?", hint: "Square each candidate head probability.", answer: "The likelihoods are 0.64 and 0.16, so the ratio is 4. This multiplies prior odds by 4 in a Bayesian comparison; it is not itself a probability."},
      {title: "Work in logs", question: "A model gives independent outcomes probabilities 0.1 and 0.2. Another gives 0.05 and 0.4. Compare their log-likelihoods and explain why this works for long logs of events.", hint: "The logarithm is increasing and turns products into sums.", answer: "Both products equal 0.02, so both natural log-likelihoods are about −3.912. Adding logs avoids first forming a product that may round to zero."}
    ]
  },
  "c:maximum-likelihood-estimation": {
    intro: "Maximum likelihood estimation (MLE) chooses the parameter giving the largest likelihood of the observed data. Taking a natural log preserves the maximizing value and makes independent contributions additive. If you differentiate, examine boundaries as well as interior stationary points.",
    formula: String.raw`\hat\theta_{\rm ML}=\arg\max_\theta\ell(\theta),\qquad \ell(p)=k\log p+(n-k)\log(1-p),\qquad \hat p_{\rm ML}=k/n`,
    example: "With three successes in eight independent trials at the same unknown probability, the log-likelihood slope is 3/p − 5/(1 − p). Setting it to zero gives 3(1 − p) = 5p, so p = 3/8. The log-likelihood is concave and the interior critical point is the maximum.",
    takeaway: "An MLE summarizes the best fit within a model. It can lie on a boundary and does not by itself measure uncertainty.",
    visual: {kind: "plot", x: "Success probability p", y: "Likelihood of the observed order", series: [{label: "One success and two failures", points: [[0, 0], [0.1, 0.081], [0.2, 0.128], [1 / 3, 4 / 27], [0.5, 0.125], [0.7, 0.063], [0.9, 0.009], [1, 0]]}], caption: "The observed sample has its highest likelihood at p = 1/3."},
    practice: [
      {title: "Check the boundary", question: "A device passes all six independent checks with a common unknown pass probability. What is the Bernoulli MLE?", hint: "The likelihood is the sixth power of p over the unit interval.", answer: "The likelihood increases with p, so its maximum is at p = 1. Six passes do not establish that the true pass probability is exactly one."},
      {title: "Estimate an event rate", question: String.raw`Independent hourly counts are 1, 4 and 7 from a Poisson model with a common rate $\lambda$ per hour. Find the MLE.`, hint: "Ignore the factorial terms because they do not depend on the rate.", answer: String.raw`The log-likelihood is $12\log\lambda-3\lambda$ plus a constant. Its slope vanishes at $12/\lambda=3$, giving $\hat\lambda=4$ per hour. The second derivative is negative.`}
    ]
  },
  "c:least-squares-as-gaussian-maximum-likelihood": {
    intro: "Suppose a model predicts the mean of each response and the observed responses differ from those means by independent Gaussian errors with a common fixed variance. Each log density contains a negative squared residual. Maximizing the joint likelihood over the mean model therefore minimizes the sum of squared residuals.",
    formula: String.raw`Y_i=f_\theta(x_i)+\varepsilon_i,\quad \varepsilon_i\sim\mathcal N(0,\sigma^2),\qquad -\ell(\theta)=\text{constant}+\frac1{2\sigma^2}\sum_i(y_i-f_\theta(x_i))^2`,
    example: "A constant prediction m for responses 1, 2 and 6 minimizes squared loss at their mean, 3. The sum of squares there is 4 + 1 + 9 = 14. Using m = 2 gives 1 + 0 + 16 = 17, so it has lower likelihood for the same Gaussian noise variance.",
    takeaway: "If independent Gaussian noise variances differ and are known, each squared residual gets weight equal to the inverse variance.",
    practice: [
      {title: "Compare candidate fits", question: "Two models produce residuals (2,2) and (0,3), respectively, on two observations with independent unit-variance Gaussian errors. Which has greater likelihood?", hint: "Compare sums of squared residuals.", answer: "The sums are 8 and 9, so the first has higher likelihood by a factor of exp((9 − 8)/2) ≈ 1.65."},
      {title: "Combine unequal sensors", question: "Two sensors independently read 10 and 14 with known Gaussian noise variances 1 and 3. Find the MLE of their shared true value m.", hint: "Minimize the squared errors with weights 1 and 1/3.", answer: "Setting the weighted sum of residuals to zero gives m = (10 + 14/3)/(1 + 1/3) = 11. The more precise reading has more influence."}
    ]
  },
  "c:cross-entropy-as-categorical-maximum-likelihood": {
    intro: "A categorical classifier gives one probability to each label. For an observed label the likelihood is its assigned probability. A one-hot label vector has one at the correct class and zero elsewhere, so cross-entropy with this vector is just the negative log of the correct class probability.",
    formula: String.raw`-\ell(\theta)=-\sum_i\log p_\theta(y_i\mid x_i)=-\sum_i\sum_k\mathbf 1\{y_i=k\}\log p_\theta(k\mid x_i)`,
    example: "A classifier assigns probabilities (0.1, 0.7, 0.2) and the true label is the second. The example’s loss is −log(0.7) ≈ 0.357. If it were instead labeled third, the loss would be −log(0.2) ≈ 1.609.",
    takeaway: "Equal classification accuracy can hide different confidence and cross-entropy; use stable log probabilities rather than taking logs of rounded softmax outputs.",
    practice: [
      {title: "Score one prediction", question: "For three labels a model outputs (0.5, 0.4, 0.1), and the first is correct. Find the cross-entropy using natural logs.", hint: "Only the true label’s term is nonzero.", answer: "The loss is −log(0.5) = log(2) ≈ 0.693."},
      {title: "Evaluate confident mistakes", question: "On two examples, model A assigns correct-label probabilities 0.99 and 0.10, while B assigns 0.6 and 0.6. Which has lower average cross-entropy?", hint: "For two examples compare the products before taking negative logs.", answer: "A’s product is 0.099 and B’s is 0.36. B’s mean loss is −log(0.36)/2 ≈ 0.511, versus about 1.156 for A."}
    ]
  },
  "c:maximum-a-posteriori-estimation-and-regularisati": {
    intro: "Maximum a posteriori (MAP) chooses the parameter maximizing posterior probability mass or density. The posterior is proportional to likelihood times prior. In a minimization objective, the negative log prior acts as a regularization penalty that favors some parameter values over others.",
    formula: String.raw`\hat\theta_{\rm MAP}=\arg\min_\theta[-\log p(D\mid\theta)-\log p(\theta)],\qquad -\log p(\theta)=\frac{\|\theta\|_2^2}{2\tau^2}+\text{constant}\quad(\theta\sim\mathcal N(0,\tau^2I))`,
    example: "A scalar reading of 6 has independent Gaussian noise of variance 1, and a Gaussian prior on the true value m has mean 0 and variance 1. The objective is proportional to (6 − m)² + m², which is minimized at 3. The prior shifts the estimate toward zero relative to the MLE of 6.",
    takeaway: "A Gaussian prior gives a squared L2 penalty, while independent Laplace priors give an L1 penalty. MAP is a point estimate and can change under nonlinear reparameterization.",
    practice: [
      {title: "Compare MLE and MAP", question: "After one success in two trials, compare the MLE and MAP for p under a uniform prior on the unit interval.", hint: "A constant prior multiplies all likelihood values equally.", answer: "The posterior density is proportional to p(1 − p), so both maxima occur at p = 1/2."},
      {title: "Weigh prior versus precision", question: "A reading of 10 has Gaussian noise variance 4. A parameter’s Gaussian prior has mean 0 and variance 1. Find its MAP estimate.", hint: "Minimize unscaled squared deviations with weights 1/4 and 1.", answer: "Set (m − 10)/4 + m = 0, giving m = 2. The prior has four times the precision of the reading and pulls the estimate toward zero."}
    ]
  },
  "c:the-bias-variance-trade-off": {
    intro: "At one input, prediction error on a new noisy label comes from systematic bias, sensitivity to the training sample, and irreducible noise in the new label. More flexible models may reduce systematic error but increase variability between training runs. Validation on held-out data helps choose flexibility.",
    formula: String.raw`\mathbb E_{D,Y}[(Y-\hat f_D(x))^2]=(\mathbb E_D[\hat f_D(x)]-f(x))^2+\operatorname{Var}_D(\hat f_D(x))+\sigma^2(x),\qquad f(x)=\mathbb E[Y\mid x]`,
    example: "At a fixed x with true mean 10 and label noise variance 1, a simpler model whose predictions average 8 with variance 1 has test mean squared error 4 + 1 + 1 = 6. A flexible model averaging 10 with variance 7 has error 0 + 7 + 1 = 8, despite its lower bias.",
    takeaway: "The irreducible noise term concerns an independent new label. Low training error does not mean low variance across possible training sets.",
    practice: [
      {title: "Compare error components", question: "Two predictors’ squared biases are 4 and 1 and their variances are 1 and 3. New-label noise variance is 2. Which predictor has lower expected squared error?", hint: "Add the three components for each predictor.", answer: "The first has error 4 + 1 + 2 = 7. The second has error 1 + 3 + 2 = 6, because its lower squared bias more than offsets extra variance."},
      {title: "Average independent fits", question: "Each fit has bias 2 and variance 9 at a fixed input. If three fits trained on independent datasets are averaged, what are the new bias, variance and squared prediction error against the noiseless target?", hint: "Averaging preserves a shared bias and divides independent variance by three.", answer: "Bias stays 2; variance becomes 9/3 = 3. Against the noiseless target, mean squared error falls from 13 to 4 + 3 = 7."}
    ]
  },
  "c:fisher-information-and-the-cram-r-rao-bound": {
    intro: "The score is the derivative of the log likelihood with respect to a parameter. Fisher information is the expected squared score and measures how sensitive the observations’ distribution is to parameter changes. For a scalar parameter under regularity conditions, the Cramér–Rao bound limits how small an unbiased estimator’s variance can be.",
    formula: String.raw`I_1(\theta)=\mathbb E_\theta[(\partial_\theta\log p_\theta(X))^2],\qquad I_n=nI_1,\qquad \operatorname{Var}_\theta(\hat\theta)\ge\frac1{I_n(\theta)}`,
    example: String.raw`For a single $\mathcal N(\mu,4)$ observation, the score for $\mu$ is $(X-\mu)/4$. Its expected square is $4/16=1/4$. With ten independent draws the variance bound is $1/(10/4)=0.4$, attained by their sample mean.`,
    takeaway: "The simple bound is for unbiased estimators and needs regularity, such as differentiating under the integral. It is not a lower bound on the variance of every biased estimator.",
    practice: [
      {title: "Combine independent information", question: "Each observation carries Fisher information 2 for a scalar parameter. What variance bound applies to an unbiased estimator from six independent observations under regularity?", hint: "Sum information first and take the reciprocal.", answer: "The six observations provide information 12. The variance is at least 1/12."},
      {title: "Check Bernoulli efficiency", question: String.raw`For one Bernoulli trial with $0<p<1$, the score is $1/p$ on success and $-1/(1-p)$ otherwise. Find information and compare the variance bound for n independent trials with the sample proportion's variance.`, hint: "Average the two squared scores with probabilities p and 1 − p.", answer: String.raw`Information is $p/p^2+(1-p)/(1-p)^2=1/[p(1-p)]$. The bound is $p(1-p)/n$, exactly the sample proportion’s variance.`}
    ]
  },
  "c:expectation-maximisation": {
    intro: "Expectation–maximisation (EM) fits models with unobserved variables. The E-step uses current parameters to compute probabilities for the unobserved quantities given each observation. The M-step updates parameters by maximizing the resulting expected complete-data log likelihood, as if each possible assignment counted fractionally.",
    formula: String.raw`Q(\theta\mid\theta_t)=\mathbb E_{Z\mid X,\theta_t}[\log p_\theta(X,Z)],\qquad \theta_{t+1}=\arg\max_\theta Q(\theta\mid\theta_t)`,
    example: "Two data values, 0 and 10, currently have probabilities 0.8 and 0.2 of belonging to Gaussian component A. With equal known variance across the observations, the new mean for A is its weighted average, (0.8 × 0 + 0.2 × 10)/(0.8 + 0.2) = 2.",
    takeaway: "Exact EM steps do not decrease observed-data likelihood, but convergence does not establish a global optimum. Different starting points may give different answers.",
    visual: {kind: "flow", steps: ["Initialize parameters", "E-step: update label probabilities", "M-step: refit with fractional weights", "Recompute and repeat"], caption: "Each iteration alternates between estimating hidden assignments and fitting the model to those soft assignments."},
    practice: [
      {title: "Update a component weight", question: "Three data points have responsibilities 0.2, 0.7 and 0.9 for component A, where a responsibility is its current probability of belonging to A. Find A’s new mixture weight.", hint: "Divide the expected number assigned to A by the total count.", answer: "The expected membership is 0.2 + 0.7 + 0.9 = 1.8, so the updated weight is 1.8/3 = 0.6."},
      {title: "Make one EM update", question: "Two Gaussian components with fixed unit variance, means 0 and 2, and equal weights observe x = 0. What is its responsibility for the first component? If that is the only point, what means does the M-step give?", hint: "The component densities at zero have ratio 1 to exp(−2); then compute each weighted average.", answer: "The first responsibility is 1/(1 + exp(−2)) ≈ 0.881. Each component has positive responsibility for its sole observation, so both weighted means become 0."}
    ]
  },

  "c:confidence-intervals": {
    intro: "A confidence interval is a range computed from data by a method designed to capture a fixed population parameter at a specified long-run rate. A 95% procedure captures the true value in about 95% of repeated samples when its assumptions hold. The estimate gives the center; the standard error and a critical value set the margin.",
    formula: String.raw`\bar x\pm z_{1-\alpha/2}\frac{\sigma}{\sqrt n},\qquad z_{0.975}\approx1.96`,
    example: "For an independent normal sample of 64 with known population standard deviation 8 and sample mean 40, standard error is 1. The 95% interval runs from 40 − 1.96 to 40 + 1.96, or 38.04 to 41.96.",
    takeaway: "The 95% refers to the procedure, not a probability that a fixed parameter lies in the already observed interval. For independent normal data with unknown variance, use the t critical value and sample standard deviation.",
    practice: [
      {title: "Construct the endpoints", question: "An approximately normal mean estimate is 120 with standard error 3. Give its approximate 95% confidence interval.", hint: "Multiply the standard error by 1.96.", answer: "The margin is 5.88, so the interval is 114.12 to 125.88."},
      {title: "Check practical relevance", question: "A 95% confidence interval for improvement is 0.2 to 1.8 percentage points. A change must improve the metric by at least 2 points to justify rollout. What does the interval support?", hint: "Compare both the null effect and the minimum useful effect with the endpoints.", answer: "Zero is below the interval, but even the upper limit is below 2 points. The data support a positive effect under this procedure, not one large enough to justify rollout."}
    ]
  },
  "c:hypothesis-tests-and-p-values": {
    intro: "A hypothesis test compares an observed statistic with what would happen under a null hypothesis, often no effect. The p-value is the probability under the null of a statistic at least as extreme as observed, using the prespecified tail or tails. The significance level α is the threshold for rejecting.",
    formula: String.raw`z_{\rm obs}=\frac{\hat\theta-\theta_0}{\operatorname{SE}_0(\hat\theta)},\qquad p_{\rm two-sided}=2[1-\Phi(|z_{\rm obs}|)]\quad\text{for a standard normal null statistic}`,
    example: "An estimate is 2.4 standard errors above the null value. The standard normal upper tail is about 0.0082, so the two-sided p-value is about 0.0164. This rejects at 0.05 but not at 0.01. The symbol Φ denotes the standard normal CDF.",
    takeaway: "A p-value is not the probability that the null is true. Failure to reject is not evidence of equivalence without an equivalence design.",
    practice: [
      {title: "Apply a threshold", question: "A fixed-design test reports p = 0.07 with a prespecified significance level 0.05. What decision follows?", hint: "Compare the p-value to the threshold without interpreting it as a truth probability.", answer: "Do not reject because 0.07 exceeds 0.05. This does not prove the null or say there is a 7% chance it is true."},
      {title: "Select the correct tail", question: "A prespecified two-sided normal test yields z = −2.1, with one standard normal tail beyond 2.1 equal to 0.0179. What p-value is appropriate and does it reject at 0.02?", hint: "Both ends of the null distribution count as extreme.", answer: "The p-value is 2 × 0.0179 = 0.0358, which exceeds 0.02. Reporting only the lower tail would change the prespecified test."}
    ]
  },
  "c:type-i-and-ii-errors-and-statistical-power": {
    intro: "A Type I error is rejecting a true null hypothesis; a Type II error is failing to reject at a particular alternative. Power is the probability of rejecting at that alternative, so it depends on the effect size, noise, sample size and rejection rule.",
    formula: String.raw`\alpha=P(\text{reject}\mid H_0),\qquad \beta(\theta)=P_\theta(\text{do not reject}),\qquad \operatorname{Power}(\theta)=1-\beta(\theta)`,
    example: "A test with size 0.05 and 80% power at a two-point improvement would produce about five false positives per 100 comparable runs under the null at which the size is attained. At a true two-point improvement, it would detect about 80 per 100 and miss about 20.",
    takeaway: "There is no single power value without specifying an alternative. Making the rejection rule stricter generally reduces power unless you collect more information.",
    visual: {kind: "plot", x: "True effect in standard-error units", y: "Rejection probability", series: [{label: "One-sided z-test, α = 0.05", points: [[0, 0.05], [0.5, 0.126], [1, 0.2595], [1.5, 0.4424], [2, 0.6388], [2.5, 0.8038], [3, 0.9123], [4, 0.9907]]}], caption: "With a fixed upper cutoff of 1.645, a larger true shift makes the statistic more likely to exceed the cutoff."},
    practice: [
      {title: "Recover the miss rate", question: "A test has 0.90 power at the effect you care about. What is its Type II error probability there?", hint: "Missing and detecting exhaust the outcomes at that alternative.", answer: "The Type II error probability is 1 − 0.90 = 0.10 at that effect."},
      {title: "Plan more informative sampling", question: "A fixed one-sided z-test rejects above 1.645. At a target effect the test statistic has unit variance and mean 1.25 with the current sample size. If sample size quadruples, what approximate power results?", hint: "Standard error halves, so the statistic’s mean doubles at the same effect.", answer: "The new null-standardized statistic has mean 2.5 under the alternative. Rejection probability is P(Z > 1.645 − 2.5) = P(Z > −0.855) ≈ 0.804."}
    ]
  },
  "c:the-bootstrap": {
    intro: "The nonparametric bootstrap treats the observed sample as a stand-in for the population. Repeatedly draw samples of the original size with replacement, calculate the statistic on each, and use the distribution of replicates to estimate uncertainty.",
    formula: String.raw`T_b^*=T(X_{b,1}^*,\ldots,X_{b,n}^*),\qquad \widehat{\operatorname{SE}}_{\rm boot}=\sqrt{\frac1{B-1}\sum_{b=1}^B(T_b^*-\bar T^*)^2}`,
    example: "From observed data (2, 5, 8), one resample could be (8, 8, 2), giving mean 6; another could be (2, 5, 5), giving mean 4. Many such means show how the statistic varies when the empirical population is sampled again.",
    takeaway: "Resample independent units, not arbitrary rows. For correlated observations within users, resample users as clusters; simple resampling can also be unreliable with tiny samples or extreme-value statistics.",
    visual: {kind: "flow", steps: ["Start from observed units", "Draw n units with replacement", "Recompute statistic", "Repeat and summarize spread"], caption: "Repeated units are intentional: they let resamples differ even though each one has the original sample size."},
    practice: [
      {title: "Enumerate a tiny bootstrap", question: "The observed sample is (0,2). What is the exact distribution of resampled means for size-two bootstrap draws?", hint: "The four ordered draw pairs are equally probable.", answer: "They give means 0, 1, 1 and 2, so the probabilities at 0, 1 and 2 are 1/4, 1/2 and 1/4."},
      {title: "Preserve within-customer links", question: "A test set has four equally sized customers whose per-customer mean paired accuracy gains are 0.00, 0.02, 0.04 and 0.10. A cluster bootstrap picks customers 4, 4, 1 and 2. Compute this replicate’s mean gain and identify the resampling unit.", hint: "Count customer 4 twice; retain all rows for each selected customer.", answer: "The replicate gain is (0.10 + 0.10 + 0.00 + 0.02)/4 = 0.055, or 5.5 points. The resampling unit is the customer, keeping both models’ results together and retaining within-customer dependence."}
    ]
  },
  "c:paired-tests-for-comparing-models": {
    intro: "When models are evaluated on the same examples, the scores are paired. Form a per-example difference and test its mean against zero. The comparison removes much of the variation from examples that are difficult or easy for both models. For binary correctness, a paired exact test can instead count the two kinds of disagreement.",
    formula: String.raw`d_i=s_{B,i}-s_{A,i},\qquad t=\frac{\bar d}{s_d/\sqrt n}\quad\text{under a zero-mean null with independent normal differences}`,
    example: "For per-example score differences 1, 1, 0 and 0, their mean is 0.5 and sample standard deviation is about 0.577. The paired t statistic is 0.5/(0.577/2) ≈ 1.73, with three degrees of freedom under the normal-differences model.",
    takeaway: "Analyzing models as if they ran on separate examples loses the pairing. If examples repeat users or share groups, account for that dependence as well.",
    practice: [
      {title: "Compute a paired estimate", question: "On three examples model A scores 4, 7 and 8 and model B scores 6, 8 and 7. What is the mean paired change B minus A?", hint: "Form differences before averaging.", answer: "The paired differences are 2, 1 and −1. Their mean is 2/3."},
      {title: "Focus on disagreements", question: "For a paired binary comparison on independent examples, A alone is correct once and B alone is correct seven times. If the direction of each disagreement is equally likely under the null, find the exact two-sided p-value.", hint: "Count 0 or 1 and 7 or 8 successes among eight fair directions.", answer: "The two extreme tails have probability 2 × (1 + 8)/256 = 18/256 ≈ 0.0703. Examples where both agree do not enter the conditional exact test."}
    ]
  },
  "c:multiple-comparisons": {
    intro: "If you test many hypotheses, you have more opportunities for a false alarm. The family-wise error rate is the probability of at least one false rejection in the family. Bonferroni controls it by dividing the allowed error by the number of tests, even when the tests are dependent.",
    formula: String.raw`P(\text{at least one false rejection})\le\sum_{i\in H_0}P(\text{reject }H_i)\le m(\alpha/m)=\alpha`,
    example: "Ten independent true nulls each tested at 0.05 have probability 1 − 0.95¹⁰ ≈ 0.401 of at least one false rejection. Testing each at 0.005 instead keeps that probability at or below 0.05.",
    takeaway: "False discovery rate instead concerns the expected fraction of false positives among discoveries. Choose the family and the error target before inspecting results.",
    practice: [
      {title: "Adjust the threshold", question: "An experiment tests five primary outcomes and targets family-wise error 0.05. What Bonferroni threshold should it use? Does p = 0.012 pass?", hint: "Divide the family budget equally over the five tests.", answer: "The threshold is 0.05/5 = 0.01. A p-value of 0.012 does not pass."},
      {title: "Quantify the dashboard fishing risk", question: "A dashboard reports only the smallest p-value among 20 independent metrics whose nulls are all true. What is the probability that it reports a p-value at most 0.05?", hint: "First find the chance that none of the 20 p-values is at most 0.05, assuming continuous exact tests.", answer: "The complement has probability 0.95²⁰ ≈ 0.3585, so the smallest p-value is at most 0.05 with probability about 0.6415."}
    ]
  },
  "c:a-b-testing-in-practice": {
    intro: "An A/B test randomly assigns units such as users to a control or treatment so differences in outcomes can be attributed to assignment under the design assumptions. Choose a primary metric, the smallest useful effect, a sample-size plan and the stopping rule before seeing results. Report both the effect size and uncertainty.",
    formula: String.raw`\widehat\Delta=\hat p_B-\hat p_A,\qquad \widehat{\operatorname{SE}}(\widehat\Delta)=\sqrt{\frac{\hat p_A(1-\hat p_A)}{n_A}+\frac{\hat p_B(1-\hat p_B)}{n_B}}\quad\text{for independent units}`,
    example: "With 1,000 users per group, 100 control users and 120 treatment users convert. The lift is 2 percentage points, and the estimated standard error is about 1.40 points. The approximate 95% interval is about −0.74 to 4.74 points, so the result does not establish an improvement.",
    takeaway: "An unplanned stop after seeing significance can inflate false positives. Analyze at the randomization unit or account for its clustering, and watch for interference between users.",
    visual: {kind: "flow", steps: ["Prespecify metric and stopping rule", "Randomize users", "Collect outcomes and check assignment counts", "Estimate lift and uncertainty"], caption: "Decisions made before assignment protect the interpretation of the final interval and test."},
    practice: [
      {title: "Absolute versus relative lift", question: "A control group converts at 8% and treatment converts at 10%. What are the absolute and relative lifts?", hint: "Divide the difference by the control rate only for relative lift.", answer: "The absolute lift is 10% − 8% = 2 percentage points. Relative lift is 0.02/0.08 = 25%."},
      {title: "Compare lift with a shipping bar", question: "In independent groups of 5,000 users, A has 500 conversions and B has 600. Give an approximate 95% interval for the difference and decide whether it establishes a lift above 1 percentage point.", hint: "Combine the two proportions’ variances, then compare the lower endpoint with one point.", answer: "Estimated lift is 0.02. The standard error is √(0.10 × 0.90/5,000 + 0.12 × 0.88/5,000) ≈ 0.00625. The interval is about 0.0077 to 0.0323, or 0.77 to 3.23 points. Its lower bound is below one point."}
    ]
  },
  "c:correlation-regression-and-causation": {
    intro: "Correlation describes linear association. Simple linear regression with an intercept predicts an outcome from a predictor by fitting a line. Neither establishes what would happen if you intervened on the predictor: a confounder, a factor influencing both variables, can create an association even with no causal effect.",
    formula: String.raw`\beta_1=\frac{\operatorname{Cov}(X,Y)}{\operatorname{Var}(X)}=\rho_{X,Y}\frac{\sigma_Y}{\sigma_X},\qquad \beta_0=\mathbb E[Y]-\beta_1\mathbb E[X]`,
    example: "In support data, chat length and refund amount may rise together because complex cases take longer and involve larger refunds. A positive regression slope would predict higher refunds for longer chats. It would not show that deliberately lengthening chats increases refunds.",
    takeaway: "Prediction asks what outcomes tend to accompany X; causation asks what outcomes change if you set X. Randomization can justify a causal comparison under design assumptions.",
    practice: [
      {title: "Recover a regression slope", question: "The correlation between X and Y is 0.5, with standard deviations 2 and 6. Find the slope for regressing Y on X with an intercept.", hint: "Multiply correlation by the outcome-to-predictor standard deviation ratio.", answer: "The slope is 0.5 × 6/2 = 1.5 expected fitted units of Y per unit of X. It is not necessarily a causal effect."},
      {title: "Separate targeting from effect", question: "In observational logs, tutored students average 72 and untutored students 80. In a randomized pilot, the group assigned tutoring averages 78 and the control group 74. What does each contrast estimate, and what could explain the sign flip?", hint: "Tutoring may have been targeted toward students with lower starting scores in the observational setting.", answer: "The logs give the association 72 − 80 = −8; selection by baseline skill can make the tutored group start lower. The pilot estimates an assignment effect of 78 − 74 = +4 points for its study population, with sampling uncertainty."}
    ]
  },

  "c:prior-likelihood-and-posterior": {
    intro: "Bayesian inference treats an unknown parameter as uncertain and represents that uncertainty by a distribution. The prior represents knowledge before these data, the likelihood compares how well parameters explain the data, and the posterior is the normalized result of multiplying them. The normalizer is called the evidence.",
    formula: String.raw`p(\theta\mid D)=\frac{p(D\mid\theta)p(\theta)}{\int p(D\mid u)p(u)\,du}\quad\text{for a continuous parameter; sum for discrete candidates}`,
    example: "A service is in normal or degraded mode with prior probabilities 0.9 and 0.1. A timeout has probability 0.01 or 0.20 respectively. The weighted likelihoods are 0.009 and 0.020; their sum is the evidence 0.029. The degraded posterior probability is 0.020/0.029 ≈ 0.690.",
    takeaway: "A posterior is conditional on the chosen model, prior and data. A Bayesian credible interval contains a stated amount of posterior probability under those choices.",
    visual: {kind: "flow", steps: ["Start with prior weights", "Multiply by data likelihoods", "Divide by total weight", "Read posterior probabilities"], caption: "Likelihood tilts prior weights toward parameters that better explain the observation; normalization makes them probabilities again."},
    practice: [
      {title: "Normalize two alternatives", question: "Two candidate models A and B have equal prior probability and observed-data likelihoods 0.12 and 0.36. Find the posterior probability of B.", hint: "Equal prior weights cancel in the ratio.", answer: "The unnormalized weights are 0.06 and 0.18. Divide B’s 0.18 by 0.24 to get 0.75."},
      {title: "Reuse a posterior sequentially", question: "Model B starts at prior probability 0.2 against A. The first observation has likelihood ratio 3 in favor of B, and the next independent observation conditional on model has ratio 2 in favor of B. Find B’s final probability.", hint: "Start from prior odds B to A and multiply the two ratios.", answer: "The prior odds are 0.2/0.8 = 0.25. Updated odds are 0.25 × 3 × 2 = 1.5. Convert back to probability: 1.5/(1 + 1.5) = 0.6."}
    ]
  },
  "c:conjugate-priors": {
    intro: "A prior is conjugate to a likelihood when the posterior stays in the same family. For an unknown success probability p, a beta prior has factors that are powers of p and 1 − p. The Bernoulli likelihood has the same form, so updating just adds observed successes and failures to the shape parameters.",
    formula: String.raw`p\sim\operatorname{Beta}(\alpha,\beta),\qquad p\mid D\sim\operatorname{Beta}(\alpha+k,\beta+n-k)\quad\text{after }k\text{ successes in }n\text{ trials}`,
    example: "Start with Beta(2,2) for a connection success rate. Observe six successes and two failures in independent trials given p. The posterior is Beta(8,4), whose mean is 8/(8 + 4) = 2/3, pulled toward the prior mean 1/2 relative to the observed fraction 3/4.",
    takeaway: "Conjugacy makes the update simple, but convenience is not a reason to choose a prior that gives implausible predictions.",
    visual: {kind: "plot", x: "Success probability p", y: "Density", series: [{label: "Beta(1,1) prior", points: [[0, 1], [0.25, 1], [0.5, 1], [0.75, 1], [1, 1]]}, {label: "Beta(3,2) after two successes and one failure", points: [[0, 0], [0.25, 0.5625], [0.5, 1.5], [2 / 3, 16 / 9], [0.75, 1.6875], [1, 0]]}], caption: "The posterior density peaks near two-thirds rather than treating all candidate probabilities equally."},
    practice: [
      {title: "Add successes and failures", question: "Update a Beta(1,1) prior after three successes in five independent trials at the same unknown probability. What is the posterior mean?", hint: "Add three to the first shape and two to the second.", answer: "The posterior is Beta(4,3), with mean 4/7 ≈ 0.571."},
      {title: "Check prior strength", question: "Two teams start from Beta(2,2) and Beta(20,20) priors. Both observe eight successes and two failures. Compare the posterior means.", hint: "The larger shape sum gives the prior mean more weight.", answer: "The posteriors are Beta(10,4) and Beta(28,22), with means 10/14 ≈ 0.714 and 28/50 = 0.56. The stronger prior stays much closer to 0.5."}
    ]
  },
  "c:the-posterior-predictive-distribution": {
    intro: "A posterior predictive distribution forecasts new data by averaging their sampling distribution over the posterior for the model parameter. It carries both uncertainty about the parameter and variation in new outcomes. A plug-in forecast uses only one parameter value and can miss that extra uncertainty.",
    formula: String.raw`p(y_{\rm new}\mid D)=\int p(y_{\rm new}\mid\theta)p(\theta\mid D)\,d\theta\quad\text{when new data and old data are independent given }\theta`,
    example: "Suppose a device’s success probability has a Beta(3,2) posterior. The next device succeeds with the posterior mean probability 3/5. To forecast two successes from trials sharing this parameter, average its square: 3 × 4/(5 × 6) = 0.4, not 0.6² = 0.36.",
    takeaway: "Future trials can be independent given the parameter but dependent in the predictive distribution because they share an uncertain parameter.",
    practice: [
      {title: "Predict one outcome", question: "After examining a sample, a defect probability has a Beta(2,8) posterior. What is the predictive chance of a defect in the next item?", hint: "A single binary outcome averages the posterior defect probability.", answer: "Its probability is the posterior mean 2/(2 + 8) = 0.2."},
      {title: "Predict clustered failures", question: "A posterior gives equal weight to failure probabilities 0.1 and 0.5. Two new units share the same unknown probability and fail independently given it. What is the chance both fail, and how does plugging in the posterior mean change it?", hint: "Average the conditional probability of two failures, not the probabilities before multiplying.", answer: "The predictive probability is (0.1² + 0.5²)/2 = 0.13. Squaring the posterior mean instead gives 0.3² = 0.09 and understates the joint risk."}
    ]
  },
  "c:markov-chain-monte-carlo": {
    intro: "Markov chain Monte Carlo (MCMC) makes a sequence of dependent draws whose long-run distribution is a target such as a posterior. A Markov chain chooses its next state using only its current state. Metropolis–Hastings proposes a move and accepts it with a probability that corrects for both target density and proposal asymmetry.",
    formula: String.raw`a(x,x')=\min\!\left(1,\frac{\pi(x')q(x\mid x')}{\pi(x)q(x'\mid x)}\right),\qquad \widehat{\mathbb E_\pi[h]}=\frac1m\sum_{t=1}^{m}h(X_t)`,
    example: "With a symmetric proposal, a move from a point with unnormalized posterior density 4 to a point with density 1 is accepted with probability 1/4. On rejection, record the current point again. Accepting some moves to lower-density points helps the chain explore beyond a peak.",
    takeaway: "Check several chains, including between-chain agreement, effective sample size and sampler warnings. Many recorded draws are not necessarily many effectively independent draws.",
    visual: {kind: "flow", steps: ["Begin at current state x", "Propose a candidate", "Accept or retain x", "Record the resulting state"], caption: "Rejected proposals still produce a recorded draw; skipping those repeats changes the distribution."},
    practice: [
      {title: "Accept a downhill move", question: "With a symmetric proposal, the current target weight is 10 and the candidate’s is 3. Is the candidate accepted if an independent uniform draw is 0.4?", hint: "Accept when the draw is below the ratio capped at one.", answer: "The acceptance probability is 3/10 = 0.3. Since 0.4 is larger, reject the candidate and record the current state again."},
      {title: "Correct an asymmetric proposal", question: "A chain proposes moving from x to y with probability 0.8 and from y to x with probability 0.2. Target weights are 1 and 2, respectively. What are the acceptance probabilities in both directions?", hint: "Multiply the target ratio by reverse proposal probability over forward probability.", answer: "From x to y the ratio is (2 × 0.2)/(1 × 0.8) = 0.5, so accept half the time. The reverse ratio is 2, capped at 1. Weighted accepted flows are both 0.4 in unnormalized units."}
    ]
  },
  "c:probabilistic-programming-with-pymc": {
    intro: "Probabilistic programming lets you write a generative model: describe uncertain parameters and then how observations would be generated from them. In PyMC you specify distributions in a model context, mark data as observed, use pm.sample to infer the posterior and use pm.sample_posterior_predictive to simulate outcomes from the fitted model.",
    formula: String.raw`p\sim\operatorname{Beta}(1,1),\qquad K\mid p\sim\operatorname{Binomial}(n,p),\qquad p\mid(K=k)\sim\operatorname{Beta}(1+k,1+n-k)`,
    example: "Inside pm.Model, define p with pm.Beta using alpha = 1 and beta = 1; then define pm.Binomial with n = 10, probability p and observed = 7. Posterior samples of p should approximate Beta(8,4), with mean 2/3. Posterior predictive count draws should average about 10 × 2/3 for the same batch size.",
    takeaway: "Validate the model with prior and posterior predictive checks, and inspect chain diagnostics. Correct code and a fitting routine do not guarantee a reasonable model or reliable sampling.",
    visual: {kind: "flow", steps: ["Define prior and observed likelihood", "Check prior predictions", "Sample and diagnose posterior", "Simulate posterior predictions"], caption: "Prior predictive checks probe assumptions before conditioning; posterior predictive checks probe fit after conditioning."},
    practice: [
      {title: "Find the observed node", question: "You model 4 successes out of 12 with an unknown rate and a Beta(1,1) prior. Which PyMC distribution receives observed = 4, and what result can check the sampler?", hint: "The observed quantity is the success count, not the rate.", answer: "Set observed = 4 on a binomial node with n = 12 and unknown p. The rate samples should approximate Beta(5,9), whose mean is 5/14 ≈ 0.357."},
      {title: "Debug overconfident predictions", question: "A fitted binomial PyMC model predicts one count for each of many equal-sized batches with a shared rate. Replicated batches vary much less than the observed batches, even when posterior sampling looks reliable. What model change could address that and how would you check it?", hint: "A single p may miss real variation in rates across batches.", answer: "Give batches their own rates drawn from a shared distribution, such as a beta distribution with unknown shapes. Compare the spread of replicated batch counts to the observed spread using posterior predictive draws; check that the added variation does not overshoot."}
    ]
  },
  "c:variational-inference-and-the-elbo": {
    intro: "Variational inference approximates a difficult posterior by a simpler family of distributions q. It chooses the member that minimizes a discrepancy called KL divergence from q to the posterior. Maximizing the evidence lower bound (ELBO) does this without needing the exact evidence.",
    formula: String.raw`\mathcal L(q)=\mathbb E_q[\log p(D,Z)-\log q(Z)],\qquad \log p(D)=\mathcal L(q)+D_{\rm KL}(q\|p(Z\mid D))`,
    example: "If the log evidence is −3 and one proposed q has ELBO −5, then its KL divergence from the posterior is 2. Another q with ELBO −3.5 has divergence 0.5 and is closer by this measure. In realistic problems the evidence is usually unknown, but comparing the ELBOs still compares the divergences.",
    takeaway: "A better ELBO only ranks candidates under this objective on the same model and data. A restrictive family can miss multiple modes, dependence or tail uncertainty.",
    practice: [
      {title: "Calculate the bound gap", question: "The log evidence is −8 and the ELBO is −9.3. What is the KL divergence from the approximation to the posterior?", hint: "Subtract the lower bound from the log evidence.", answer: "The gap is −8 − (−9.3) = 1.3. The ELBO reaches the evidence if the approximation matches the posterior."},
      {title: "Diagnose missing uncertainty", question: "A Gaussian posterior has unit marginal standard deviations and correlation 0.9. A mean-field approximation makes the coordinates independent, but suppose it matches those marginal standard deviations. Compare the two variances of their sum.", hint: "The mean-field approximation sets covariance to zero.", answer: "The posterior variance is 1 + 1 + 2 × 0.9 = 3.8; the independent approximation gives 1 + 1 = 2. Marginal checks alone can miss uncertainty in a combined quantity."}
    ]
  },
  "c:bayesian-a-b-testing": {
    intro: "A Bayesian A/B test starts with priors for each variant’s outcome rate, updates them with observed counts and compares the resulting posterior rates. You can estimate the probability that treatment beats control or exceeds a meaningful lift. A decision can also weigh the value of gains against the cost of deploying.",
    formula: String.raw`P(p_B-p_A>\delta\mid D)\approx\frac1S\sum_{s=1}^S\mathbf 1\{p_B^{(s)}-p_A^{(s)}>\delta\}`,
    example: "Suppose five illustrative paired posterior draws give lift values −0.01, 0.01, 0.03, 0.04 and 0.06. Four exceed zero, estimating an 80% chance of any lift. Three exceed a 0.02 practical bar, estimating 60% for that target. Many more draws would be used in practice.",
    takeaway: "Posterior improvement probability is not a p-value or a guarantee of practical impact. Check how the prior, experiment design and decision threshold affect the conclusion.",
    practice: [
      {title: "Update each arm", question: "Independent Beta(1,1) priors are used for two conversion rates. A has 2 of 10 conversions and B has 4 of 10. Give the two posteriors and mean lift.", hint: "The beta shapes get the successes and failures, separately for each variant.", answer: "A is Beta(3,9) and B is Beta(5,7). Mean lift is 5/12 − 3/12 = 1/6, about 16.7 percentage points."},
      {title: "Use the practical threshold", question: "Of 2,000 paired posterior draws, 1,800 favor B and 1,300 yield a lift above two points. A prespecified rule ships only if the probability of lift above two points is at least 0.8. Should it ship?", hint: "The rule uses the practically important lift, not the number merely above zero.", answer: "The estimated probability of any gain is 0.90, but the chance of clearing two points is 1,300/2,000 = 0.65. This does not meet the 0.8 shipping rule."}
    ]
  },
  "c:gaussian-processes-overview": {
    intro: "A Gaussian process is a distribution over functions, specified so the function values at any finite set of inputs have a joint Gaussian distribution. A mean function gives their baseline and a kernel gives the covariance between pairs of inputs. Conditioning on observations yields predictions and uncertainties for unobserved inputs.",
    formula: String.raw`f\sim\mathcal{GP}(m,k),\qquad (f(x_1),\ldots,f(x_n))^\top\sim\mathcal N(m_X,K),\quad K_{ij}=k(x_i,x_j)`,
    example: "Suppose two latent function values have zero means, unit variances and kernel covariance 0.8. Observing the first value exactly at 2 gives the second posterior mean 0.8 × 2 = 1.6 and variance 1 − 0.8² = 0.36. The shared covariance transfers information between inputs.",
    takeaway: "Kernel choice controls what structure transfers between inputs. Distinguish uncertainty about the latent function from the extra noise in a future observation.",
    practice: [
      {title: "Check an unconnected input", question: "Under a Gaussian process, two latent function values have zero covariance. If one value is observed exactly, what happens to the other value’s Gaussian marginal?", hint: "In a joint Gaussian, zero covariance implies independence.", answer: "Its mean and variance are unchanged because both Gaussian conditioning corrections contain the zero cross-covariance."},
      {title: "Add observation noise", question: "Two latent values have prior variance 1, mean zero and covariance 0.5. The first is measured as 2 with independent Gaussian noise of variance 1. Find the posterior mean and variance of the second latent value.", hint: "The first measurement has variance 2, but its covariance with the second latent value is still 0.5.", answer: "The conditional mean is (0.5/2) × 2 = 0.5. The latent variance becomes 1 − 0.5²/2 = 0.875. A future noisy measurement at the second location would have additional noise variance."}
    ]
  }
});
